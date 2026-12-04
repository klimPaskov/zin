"""ZIN bitmap font generator (owner decision K130: ZIN's own fonts).

Reads tools/content/data/ui/fonts.json and font files (TrueType or OpenType), and writes for every listed vanilla face:

  <out>/gfx/fonts/zin/<face>.fnt   BMFont text format, the vanilla face's name, line height and baseline
  <out>/gfx/fonts/zin/<face>.dds   uncompressed A8R8G8B8 atlas (white or ink fill with the face's effect)
  <out>/interface/zz_zin_fonts_preview.gfx   a bitmapfonts block pointing every face at its new files (preview only: the
                                             shipped wiring is interface/zz_zin_textcolors.gfx, written by the builder)
  <out>/fonts_manifest.json        inputs and outputs with sha256, the Pillow and FreeType versions and the invocation

Each face keeps the vanilla lineHeight and base, so text boxes laid out for it keep their geometry, and its glyphs are sized
so that the capital H has the vanilla face's height. The character set is the vanilla face's own characters plus the spec's
ranges, below the spec's maximum code point (CJK stays on the game's faces). Output is deterministic for one Pillow and
FreeType version: glyphs are rendered and packed in code-point order, and nothing depends on time or file order.

Usage (from the repository root):
  python -B tools/fonts/build_fonts.py --out <dir> --font text=<file> --font text_bold=<file> --font display=<file> --font map=<file>
      [--spec tools/content/data/ui/fonts.json] [--game <HOI4 folder>] [--only face,face] [--specimen <png>]

A role takes one file or a comma-separated list (each glyph from the first file that has it, sized to the same capital
height). Font files passed with --font override the spec's approved families; a stand-in font used for testing is never committed
or shipped (fonts.json 'families' stays empty until the owner approves a font).
"""
import argparse
import hashlib
import json
import os
import re
import struct
import sys

from PIL import Image, ImageChops, ImageFilter, ImageFont, __version__ as PIL_VERSION
from PIL import features

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
DEFAULT_SPEC = os.path.join(ROOT, 'tools', 'content', 'data', 'ui', 'fonts.json')
DEFAULT_GAME = os.environ.get('HOI4_GAME', 'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV')
PAD = 2          # pixels of padding around every glyph in the atlas (vanilla padding=2,2,2,2)
SPACING = 1      # pixels between glyphs in the atlas
KERN_SET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,'
# The type size (fonts.json 'size', the owner's choice of 21 November 2026, option A of docs/plans/ui_fixes/README.md section 4):
# every face measured from a vanilla face (or 'like' one) takes capScale times that face's capital and lineScale times its line height
# and baseline. A face with its own metrics ('own', the main menu name) keeps them. --cap-scale and --line-scale override the spec
# for previews.
CAP_SCALE = 1.0
LINE_SCALE = 1.0
BASE_SIZE = set()


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def read_vanilla_fnt(game, face):
    """The vanilla face's metrics and character ids (BMFont text format)."""
    path = os.path.join(game, 'gfx', 'fonts', face + '.fnt')
    text = open(path, encoding='latin-1').read()
    info = re.search(r'info face="([^"]*)" size=(-?\d+) bold=(\d).*?padding=(\d+),(\d+),(\d+),(\d+)', text)
    common = re.search(r'lineHeight=(\d+) base=(\d+)', text)
    chars = {}
    for m in re.finditer(r'char id=(\d+)\s+x=\d+\s+y=\d+\s+width=(\d+)\s+height=(\d+)\s+xoffset=(-?\d+)\s+yoffset=(-?\d+)\s+xadvance=(-?\d+)', text):
        chars[int(m.group(1))] = {'w': int(m.group(2)), 'h': int(m.group(3)), 'yoff': int(m.group(5)), 'adv': int(m.group(6))}
    pad_top, pad_bottom = (int(info.group(4)), int(info.group(6))) if info else (0, 0)
    base = int(common.group(2))
    cap = None
    if 72 in chars:   # H: its drawn height without the face's padding
        cap = chars[72]['h'] - pad_top - pad_bottom
        # A face with a baked glow (hoi_20, hoi_30) measures the glow with the letter; no plain face's capital reaches past
        # 0.78 of its baseline, so the capital is held to that.
        cap = min(cap, round(0.78 * base))
    return {'lineHeight': int(common.group(1)), 'base': int(common.group(2)), 'ids': sorted(chars), 'cap': cap, 'bold': info.group(3) == '1' if info else False}


def charset(spec, vanilla_ids):
    cs = spec['charset']
    ids = set(i for i in vanilla_ids if i <= cs['max'])
    for a, b in cs['ranges']:
        ids.update(range(a, b + 1))
    return sorted(ids)


def parse_source(src):
    """A font source: 'file[@axis=value,...][+feature...]'. Axes set a variable font's instance (wght=700); features are
    OpenType single substitutions applied to the character map in memory (lnum: lining figures, for faces whose default
    figures are old-style). Only the rendered bitmaps ship: no font file is modified on disk."""
    m = re.match(r'^(.*?\.(?:ttf|otf))((?:@[^+]*)?)((?:\+\w+)*)$', src, re.I)
    if not m:
        return src, {}, []
    axes = dict((k, float(v)) for k, v in (kv.split('=') for kv in m.group(2)[1:].split(',') if kv)) if m.group(2) else {}
    feats = [f for f in m.group(3).split('+') if f]
    return m.group(1), axes, feats


def font_bytes(path, feats, cache={}):
    """The font file with the features' single substitutions written into its character map (fontTools, in memory)."""
    key = (path, tuple(feats))
    if key not in cache:
        from io import BytesIO
        from fontTools.ttLib import TTFont
        f = TTFont(path)
        if feats and 'GSUB' in f:
            gsub = f['GSUB'].table
            subst = {}
            for rec in gsub.FeatureList.FeatureRecord:
                if rec.FeatureTag not in feats:
                    continue
                for li in rec.Feature.LookupListIndex:
                    lk = gsub.LookupList.Lookup[li]
                    for st in lk.SubTable:
                        st = st.ExtSubTable if lk.LookupType == 7 else st
                        if getattr(st, 'mapping', None):
                            subst.update(st.mapping)
            for table in f['cmap'].tables:
                if table.isUnicode():
                    table.cmap = {c: subst.get(g, g) for c, g in table.cmap.items()}
        buf = BytesIO()
        f.save(buf)
        cache[key] = buf.getvalue()
    return cache[key]


def font_for(src, size, cache={}):
    key = (src, size)
    if key not in cache:
        path, axes, feats = parse_source(src)
        if not axes and not feats:
            cache[key] = ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.BASIC)
        else:
            from io import BytesIO
            font = ImageFont.truetype(BytesIO(font_bytes(path, feats)), size, layout_engine=ImageFont.Layout.BASIC)
            if axes:
                names = [a['name'] if isinstance(a['name'], str) else a['name'].decode() for a in font.get_variation_axes()]
                tags = {'wght': 'Weight', 'wdth': 'Width', 'opsz': 'Optical size'}
                values = []
                for a, n in zip(font.get_variation_axes(), names):
                    tag = next((t for t, label in tags.items() if label == n), None)
                    values.append(axes.get(tag, a['default']))
                font.set_variation_by_axes(values)
            cache[key] = font
    return cache[key]


def cap_height(path, size):
    x0, y0, x1, y1 = font_for(path, size).getbbox('H', anchor='ls')
    return y1 - y0


def fit_size(path, target_cap, nominal):
    """The pixel size whose capital H is as tall as the vanilla face's (the nominal size when the vanilla face has no H)."""
    if not target_cap:
        return abs(nominal)
    best, best_d = None, None
    for s in range(6, 200):
        d = abs(cap_height(path, s) - target_cap)
        if best_d is None or d < best_d:
            best, best_d = s, d
        if cap_height(path, s) > target_cap + 2:
            break
    return best


def has_glyph(font, ch):
    """True when the font maps the character (Pillow draws a missing glyph as an empty box or nothing)."""
    try:
        mask = font.getmask(ch)
    except Exception:
        return False
    if ch.isspace():
        return True
    return mask.size[0] > 0 and mask.getbbox() is not None


def render_glyph(font, ch, effect):
    """An RGBA image of one glyph with its effect, and its placement relative to the pen at the baseline."""
    x0, y0, x1, y1 = font.getbbox(ch, anchor='ls')
    adv = font.getlength(ch)
    w, h = max(1, x1 - x0), max(1, y1 - y0)
    grow = 0
    if effect.get('mapStyle'):
        grow = effect.get('rim', 3)
    else:
        sh, ol = effect.get('shadow'), effect.get('outline')
        grow = (max(abs(sh['dx']), abs(sh['dy'])) if sh else 0) + (ol['radius'] if ol else 0)
    pad = PAD + grow
    W, H = w + 2 * pad, h + 2 * pad
    mask = Image.new('L', (W, H), 0)
    from PIL import ImageDraw
    d = ImageDraw.Draw(mask)
    d.text((pad - x0, pad - y0), ch, font=font, fill=255, anchor='ls')
    if effect.get('mapStyle'):
        r = effect.get('rim', 3)
        rim = mask.filter(ImageFilter.MaxFilter(2 * r + 1))
        alpha = rim.point(lambda v: v * 128 // 255)
        white = Image.new('L', (W, H), 255)
        # Black fill inside a white rim on a mid-grey ground, as vanilla hoi_mapfont4 draws its colour channels.
        grey = Image.new('L', (W, H), 128)
        rgb = Image.composite(white, grey, rim)
        rgb = Image.composite(Image.new('L', (W, H), 0), rgb, mask)
        img = Image.merge('RGBA', (rgb, rgb, rgb, alpha))
    else:
        fill = tuple(effect['fill'])
        img = Image.new('RGBA', (W, H), fill + (0,))
        if effect.get('shadow'):
            sh = effect['shadow']
            smask = ImageChops.offset(mask, sh['dx'], sh['dy']).point(lambda v: int(v * sh['alpha']))
            shadow = Image.new('RGBA', (W, H), tuple(sh['color']) + (0,))
            shadow.putalpha(smask)
            img = Image.alpha_composite(img, shadow)
        if effect.get('outline'):
            # A dark edge all round the letter (the dilated glyph, carried down with the shadow), under the fill: the letter keeps its
            # own shape and reads on a lit ground (the focus names on the laurel plaques).
            ol = effect['outline']
            omask = mask.filter(ImageFilter.MaxFilter(2 * ol['radius'] + 1))
            if effect.get('shadow'):
                omask = ImageChops.lighter(omask, ImageChops.offset(omask, sh['dx'], sh['dy']))
            omask = omask.point(lambda v: int(v * ol['alpha']))
            edge = Image.new('RGBA', (W, H), tuple(ol['color']) + (0,))
            edge.putalpha(omask)
            img = Image.alpha_composite(img, edge)
        glyph = Image.new('RGBA', (W, H), fill + (0,))
        glyph.putalpha(mask)
        img = Image.alpha_composite(img, glyph)
    # Trim empty borders but keep the padding, so the atlas stays small and placement exact.
    bbox = img.getchannel('A').getbbox()
    if bbox is None:
        return None, {'xoffset': 0, 'yoffset': 0, 'xadvance': round(adv)}
    l, t, r, b = bbox
    l, t, r, b = max(0, l - PAD), max(0, t - PAD), min(W, r + PAD), min(H, b + PAD)
    img = img.crop((l, t, r, b))
    # Pen at (0, baseline): the image's left edge is x0 - pad + l, its top is y0 - pad + t (y0 is negative above the baseline).
    return img, {'xoffset': x0 - pad + l, 'top': y0 - pad + t, 'xadvance': round(adv)}


def pack(sizes, start=(256, 256)):
    """Shelf packing in the given order; returns positions and the atlas size (powers of two, width first)."""
    w, h = start
    while True:
        x = y = shelf = 0
        pos, ok = [], True
        for gw, gh in sizes:
            if gw + SPACING > w:
                ok = False
                break
            if x + gw + SPACING > w:
                x, y, shelf = 0, y + shelf + SPACING, 0
            if y + gh > h:
                ok = False
                break
            pos.append((x, y))
            x += gw + SPACING
            shelf = max(shelf, gh)
        if ok:
            return pos, (w, h)
        if w <= h:
            w *= 2
        else:
            h *= 2


def write_dds(path, img):
    """Uncompressed A8R8G8B8 DDS, as tools/content/lib/raster.mjs writes."""
    w, h = img.size
    header = struct.pack('<4sIIIIIII44sIIIIIIIIIIIII', b'DDS ', 124, 0x1 | 0x2 | 0x4 | 0x1000 | 0x8, h, w, w * 4, 0, 1, b'\0' * 44,
                         32, 0x41, 0, 32, 0x00FF0000, 0x0000FF00, 0x000000FF, 0xFF000000, 0x1000, 0, 0, 0, 0)
    r, g, b, a = img.split()
    data = Image.merge('RGBA', (b, g, r, a)).tobytes()
    with open(path, 'wb') as f:
        f.write(header + data)


def own_metrics(face):
    """A face of ZIN's own, which no vanilla face sizes (the main menu's name): its capital, line height and baseline come from
    fonts.json ('own'), and it carries the charset ranges, or its own narrower 'ranges' when it sets only names."""
    o = face['own']
    return {'lineHeight': o['lineHeight'], 'base': o['base'], 'ids': [], 'cap': o['cap'], 'bold': False}


def build_face(face, spec, fonts, game, out_dir):
    # 'like': a face of ZIN's own that takes a vanilla face's metrics and characters (zin_focus_name takes hoi_16mbs's).
    v = own_metrics(face) if face.get('own') else read_vanilla_fnt(game, face.get('like', face['name']))
    # fonts.json size.exceptions: a face kept at the base size, each with its reason (the Host Designer's stat rows)
    scaled = not face.get('own') and face['name'] not in BASE_SIZE
    if CAP_SCALE != 1.0 and v['cap'] and scaled:
        v['cap'] = round(v['cap'] * CAP_SCALE)
    if LINE_SCALE != 1.0 and scaled:
        v['lineHeight'], v['base'] = round(v['lineHeight'] * LINE_SCALE), round(v['base'] * LINE_SCALE)
    role = face['role']
    paths = fonts[role]           # the role's files in order: a glyph comes from the first file that has it
    path = paths[0]
    effect = spec['effects'][face['effect']]
    size = fit_size(path, v['cap'], v['lineHeight'])
    font = font_for(path, size)
    chain = [font] + [font_for(p, fit_size(p, cap_height(path, size), v['lineHeight'])) for p in paths[1:]]
    ascent, descent = font.getmetrics()
    ids = charset({**spec, 'charset': {**spec['charset'], 'ranges': face['own']['ranges']}} if face.get('own', {}).get('ranges') else spec, v['ids'])
    glyphs, missing = [], []
    for cid in ids:
        ch = chr(cid)
        if cid < 32:   # the null and control glyphs vanilla lists draw nothing and advance nothing
            glyphs.append((cid, None, {'xoffset': 0, 'yoffset': 0, 'xadvance': 0}))
            continue
        source = next((f for f in chain if has_glyph(f, ch)), None)
        if source is None:
            missing.append(cid)
            continue
        img, m = render_glyph(source, ch, effect)
        glyphs.append((cid, img, m))
    drawn = [(cid, img, m) for cid, img, m in glyphs if img is not None]
    order = sorted(drawn, key=lambda g: (-g[1].size[1], g[0]))
    pos, (W, H) = pack([g[1].size for g in order])
    atlas = Image.new('RGBA', (W, H), (255, 255, 255, 0) if not effect.get('mapStyle') else (128, 128, 128, 0))
    where = {}
    for (cid, img, m), (x, y) in zip(order, pos):
        atlas.paste(img, (x, y))
        where[cid] = (x, y, img.size[0], img.size[1])
    base = v['base']
    lines = []
    for cid, img, m in glyphs:
        x, y, w, h = where.get(cid, (0, 0, 0, 0))
        yoff = base + m.get('top', 0) if img is not None else 0
        lines.append(f'char id={cid:<5d} x={x:<5d} y={y:<5d} width={w:<5d} height={h:<5d} xoffset={m["xoffset"]:<5d} yoffset={yoff:<5d} xadvance={m["xadvance"]:<5d} page=0  chnl=15')
    kerns = []
    have = set(c for c, _, _ in glyphs)
    for a in KERN_SET:
        for b in KERN_SET:
            if ord(a) in have and ord(b) in have:
                k = round(font.getlength(a + b) - font.getlength(a) - font.getlength(b))
                if k:
                    kerns.append(f'kerning first={ord(a):<3d} second={ord(b):<3d} amount={k}')
    family = re.sub(r'\[.*?\]', '', os.path.splitext(os.path.basename(parse_source(path)[0]))[0])
    fnt = [f'info face="{family}" size={size} bold={1 if role in ("text_bold",) else 0} italic=0 charset="" unicode=1 stretchH=100 smooth=1 aa=1 padding={PAD},{PAD},{PAD},{PAD} spacing={SPACING},{SPACING} outline=0',
           f'common lineHeight={v["lineHeight"]} base={base} scaleW={W} scaleH={H} pages=1 packed=0 alphaChnl=1 redChnl=0 greenChnl=0 blueChnl=0',
           f'page id=0 file="{face["name"]}.dds"',
           f'chars count={len(lines)}', *lines, f'kernings count={len(kerns)}', *kerns]
    zdir = os.path.join(out_dir, 'gfx', 'fonts', 'zin')
    os.makedirs(zdir, exist_ok=True)
    fnt_path, dds_path = os.path.join(zdir, face['name'] + '.fnt'), os.path.join(zdir, face['name'] + '.dds')
    with open(fnt_path, 'w', encoding='latin-1', newline='\n') as f:
        f.write('\n'.join(fnt) + '\n')
    write_dds(dds_path, atlas)
    return {'face': face['name'], 'role': role, 'effect': face['effect'], 'size': size, 'lineHeight': v['lineHeight'], 'base': base,
            'vanillaCap': v['cap'], 'cap': cap_height(path, size), 'ascent': ascent, 'descent': descent, 'glyphs': len(glyphs),
            'missing': len(missing), 'missingSample': [hex(c) for c in missing[:12]], 'atlas': [W, H], 'kernings': len(kerns),
            'fnt': os.path.relpath(fnt_path, out_dir).replace(os.sep, '/'), 'fntSha256': sha256_file(fnt_path),
            'dds': os.path.relpath(dds_path, out_dir).replace(os.sep, '/'), 'ddsSha256': sha256_file(dds_path)}


def preview_gfx(results):
    blocks = [f'\tbitmapfont = {{\n\t\tname = "{r["face"]}"\n\t\tfontfiles = {{\n\t\t\t"gfx/fonts/zin/{r["face"]}"\n\t\t}}\n\t\tcolor = 0xffffffff\n\t}}' for r in results if r['face'] != 'hoi_mapfont4']
    map_face = [r for r in results if r['face'] == 'hoi_mapfont4']
    if map_face:
        blocks.append('\tbitmapfont = {\n\t\tname = "tahoma_60"\n\t\tfontfiles = {\n\t\t\t"gfx/fonts/zin/hoi_mapfont4"\n\t\t}\n\t\tcolor = 0xffffffff\n\t}')
    return ('# Preview only (tools/fonts/build_fonts.py): every vanilla face pointed at its generated ZIN files.\n'
            '# The shipped wiring is interface/zz_zin_textcolors.gfx, which keeps the design-system text colours.\nbitmapfonts = {\n' + '\n'.join(blocks) + '\n}\n')


SAMPLE = 'Šodolôro of Aenor sends 1,250 spears to Parim — Ünalë, Đorđe; Москва, Ёлка. AVATAR Wy To'


def read_generated(out_dir, r):
    with open(os.path.join(out_dir, r['dds']), 'rb') as f:
        data = f.read()
    h, w = struct.unpack('<II', data[12:20])
    atlas = Image.frombytes('RGBA', (w, h), data[128:], 'raw', 'BGRA')
    text = open(os.path.join(out_dir, r['fnt']), encoding='latin-1').read()
    chars = {int(m[0]): tuple(int(v) for v in m[1:]) for m in re.findall(r'char id=(\d+)\s+x=(\d+)\s+y=(\d+)\s+width=(\d+)\s+height=(\d+)\s+xoffset=(-?\d+)\s+yoffset=(-?\d+)\s+xadvance=(-?\d+)', text)}
    kern = {(int(a), int(b)): int(k) for a, b, k in re.findall(r'kerning first=(\d+)\s+second=(\d+)\s+amount=(-?\d+)', text)}
    return atlas, chars, kern


def draw_line(canvas, xy, atlas, chars, kern, text, tint):
    """Draws a string from the generated .fnt the way a BMFont reader places glyphs: xoffset and yoffset from the pen at the
    top of the line, xadvance and kerning between pens. Checks the metrics, not only the atlas."""
    x, y = xy
    prev = None
    for ch in text:
        c = chars.get(ord(ch))
        if c is None:
            continue
        gx, gy, gw, gh, xo, yo, adv = c
        if prev is not None:
            x += kern.get((prev, ord(ch)), 0)
        if gw and gh:
            g = atlas.crop((gx, gy, gx + gw, gy + gh))
            if tint:   # the engine multiplies the glyph by the face colour
                g = ImageChops.multiply(g, Image.new('RGBA', g.size, tint + (255,)))
            canvas.alpha_composite(g, (x + xo, y + yo))
        x += adv
        prev = ord(ch)
    return x


def specimen(out_dir, results, path):
    """Every face drawing the sample line on the ground its windows use (the ink faces on vellum), at its own line height."""
    rows = [(r, *read_generated(out_dir, r)) for r in results if r['face'] != 'hoi_mapfont4']
    W, gap = 1400, 6
    H = sum(r['lineHeight'] + gap for r, *_ in rows) + 20
    sheet = Image.new('RGBA', (W, H), (20, 30, 37, 255))
    from PIL import ImageDraw
    d = ImageDraw.Draw(sheet)
    y = 10
    for r, atlas, chars, kern in rows:
        ink = r['effect'] == 'ink'
        if ink:
            d.rectangle((0, y - 2, W, y + r['lineHeight'] + 2), fill=(226, 209, 181, 255))
        d.line((260, y + r['base'], W, y + r['base']), fill=(60, 80, 90, 255) if not ink else (190, 170, 140, 255))
        draw_line(sheet, (10, y), *read_generated(out_dir, {'dds': r['dds'], 'fnt': r['fnt']}), r['face'], None)
        draw_line(sheet, (260, y), atlas, chars, kern, SAMPLE, (245, 234, 209) if not ink else None)
        y += r['lineHeight'] + gap
    sheet.save(path)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--out', required=True)
    ap.add_argument('--spec', default=DEFAULT_SPEC)
    ap.add_argument('--game', default=DEFAULT_GAME)
    ap.add_argument('--font', action='append', default=[], help='role=path[,fallback,...]; overrides the spec family for that role')
    ap.add_argument('--only', default='')
    ap.add_argument('--specimen', default='')
    ap.add_argument('--cap-scale', type=float, default=None, help='preview: enlarge every capital by this factor (default: fonts.json size.capScale)')
    ap.add_argument('--line-scale', type=float, default=None, help='preview: enlarge every line height and baseline by this factor (default: fonts.json size.lineScale)')
    args = ap.parse_args()
    spec = json.load(open(args.spec, encoding='utf-8'))
    global CAP_SCALE, LINE_SCALE, BASE_SIZE
    size = spec.get('size', {})
    BASE_SIZE = {e['face'] for e in size.get('exceptions', [])}
    CAP_SCALE = args.cap_scale if args.cap_scale is not None else float(size.get('capScale', 1.0))
    LINE_SCALE = args.line_scale if args.line_scale is not None else float(size.get('lineScale', 1.0))
    fonts = {k: ([os.path.join(ROOT, x) for x in (v if isinstance(v, list) else [v])] if v else None) for k, v in spec['families'].items() if k != 'about'}
    for kv in args.font:
        role, path = kv.split('=', 1)
        fonts[role] = [os.path.abspath(x) for x in path.split(',')]
    faces = [f for f in spec['faces'] if not args.only or f['name'] in args.only.split(',')]
    lacking = sorted(set(f['role'] for f in faces if not fonts.get(f['role'])))
    # A role whose family is not approved yet keeps its installed vanilla faces (fonts.json 'families' null).
    kept = [f['name'] for f in faces if not fonts.get(f['role'])]
    faces = [f for f in faces if fonts.get(f['role'])]
    if not faces:
        sys.exit(f'build_fonts: no font file for role(s) {", ".join(lacking)}: the families of fonts.json are not approved yet; pass --font role=<file>')
    need = sorted(set(f['role'] for f in faces))
    results = [build_face(f, spec, fonts, args.game, args.out) for f in faces]
    os.makedirs(os.path.join(args.out, 'interface'), exist_ok=True)
    with open(os.path.join(args.out, 'interface', 'zz_zin_fonts_preview.gfx'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(preview_gfx(results))
    manifest = {'generator': 'tools/fonts/build_fonts.py', 'invocation': ' '.join(['python', '-B', 'tools/fonts/build_fonts.py'] + sys.argv[1:]),
                'pillow': PIL_VERSION, 'freetype': features.version('freetype2'), 'spec': os.path.relpath(args.spec, ROOT).replace(os.sep, '/'),
                'fontTools': __import__('fontTools').version,
                'specSha256': sha256_file(args.spec), 'fonts': {r: [{'file': os.path.basename(parse_source(p)[0]), 'source': os.path.basename(p), 'sha256': sha256_file(parse_source(p)[0])} for p in ps] for r, ps in sorted(fonts.items()) if ps and r in need},
                'keptVanilla': kept, 'faces': results}
    with open(os.path.join(args.out, 'fonts_manifest.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(manifest, f, indent=1, ensure_ascii=False)
        f.write('\n')
    if args.specimen:
        specimen(args.out, results, args.specimen)
    worst = sorted(results, key=lambda r: -r['missing'])[:3]
    print(json.dumps({'faces': len(results), 'glyphs': sum(r['glyphs'] for r in results), 'mostMissing': [(r['face'], r['missing'], r['missingSample'][:5]) for r in worst]}))


if __name__ == '__main__':
    main()

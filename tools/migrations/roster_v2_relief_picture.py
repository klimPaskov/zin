"""The review picture of roster v2's realms over the land (the lead's ruling of 22 November 2026: the owner judges whether borders follow
the terrain). Shaded relief from the heightmap, the sea, the rivers, each realm's colour laid half-transparent over its land, the wild
land hatched, the realm borders dark, and each realm's name on the largest state of its largest piece. A review picture only.

    python tools/migrations/roster_v2_relief_picture.py OUT.jpg [--holders FILE.json] [--crop x0,y0,x1,y1] [--scale S]

FILE.json is ownership_v2.json (default) or {"holder": [[state, realm], ...]}.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
# the newest world map (tools/world/current_world.py): the map rebuild's terrain while it lives on a scratch root, never the mod's old map/
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/world'))
from current_world import world_path, world_label  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SEA_LEVEL = 95


def main():
    a = sys.argv[1:]
    out = Path(a[0])
    holders_file = Path(a[a.index('--holders') + 1]) if '--holders' in a else ROOT / 'tools/content/data/world/ownership_v2.json'
    crop = [int(v) for v in a[a.index('--crop') + 1].split(',')] if '--crop' in a else None
    scale = float(a[a.index('--scale') + 1]) if '--scale' in a else 1.0
    doc = json.loads(holders_file.read_text(encoding='utf8'))
    holder = {int(s['id']): s['holder'] for s in doc['states']} if 'states' in doc else {int(s): k for s, k in doc['holder']}
    own = json.loads((ROOT / 'tools/content/data/world/ownership_v2.json').read_text(encoding='utf8'))
    tag_of = {s['holder']: s['tag'] for s in own['states']}
    roster = json.loads((ROOT / 'docs/world/roster/roster_v2.json').read_text(encoding='utf8'))
    names = {r['key']: r['name'] for r in roster['realms'] if r.get('onMap')}
    # working names of realms not yet in the roster, or renames under review: {"names": {realm: name}} in FILE.json
    names.update(doc.get('names', {}))
    colours = {}
    for line in (ROOT / 'common/countries/colors.txt').read_text(encoding='utf8').splitlines():
        m = re.match(r'^([A-Z0-9]{3}) = \{ color = rgb \{ (\d+) (\d+) (\d+) \}', line)
        if m:
            colours[m.group(1)] = tuple(int(m.group(i)) for i in (2, 3, 4))

    def colour(k):
        t = tag_of.get(k)
        if t in colours:
            return colours[t]
        h = hashlib.sha256(k.encode()).digest()
        return (50 + h[0] % 180, 50 + h[1] % 180, 50 + h[2] % 180)

    # state of every pixel
    prov_of = {}
    for line in (world_path('map/definition.csv')).read_text(encoding='utf8', errors='replace').splitlines():
        f = line.split(';')
        if len(f) >= 5 and f[0].isdigit():
            prov_of[(int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3])] = int(f[0])
    prov_state = {}
    for f in sorted((world_path('history/states')).glob('*.txt')):
        t = f.read_text(encoding='utf8', errors='replace')
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        for p in re.search(r'\bprovinces\s*=\s*\{([^}]*)\}', t).group(1).split():
            prov_state[int(p)] = sid
    rgb = np.array(Image.open(world_path('map/provinces.bmp')).convert('RGB'), dtype=np.int32)
    packed = (rgb[:, :, 0] << 16) | (rgb[:, :, 1] << 8) | rgb[:, :, 2]
    cols, inv = np.unique(packed, return_inverse=True)
    S = np.array([prov_state.get(prov_of.get(int(c)), -1) for c in cols], dtype=np.int32)[inv.reshape(packed.shape)]
    Hh, W = S.shape
    # realm index per pixel
    keys = sorted({k for k in holder.values()})
    kidx = {k: i for i, k in enumerate(keys)}
    state_realm = np.full(int(S.max()) + 2, -1, dtype=np.int32)
    for s, k in holder.items():
        if s < len(state_realm):
            state_realm[s] = kidx[k]
    R = np.where(S >= 0, state_realm[np.maximum(S, 0)], -1)
    # relief: hillshade from the heightmap, light from the north-west
    Hm = np.array(Image.open(world_path('map/heightmap.bmp')), dtype=np.float32)
    gy, gx = np.gradient(Hm)
    shade = np.clip(0.5 + (-gx - gy) * 0.06, 0, 1)
    land = Hm >= SEA_LEVEL
    base = np.zeros((Hh, W, 3), dtype=np.float32)
    elev = np.clip((Hm - SEA_LEVEL) / 120, 0, 1)
    landc = np.stack([200 - 60 * elev, 190 - 70 * elev, 160 - 70 * elev], axis=-1)
    base[:] = np.array([96, 128, 150], dtype=np.float32)
    base[land] = landc[land]
    base *= (0.55 + 0.75 * shade)[:, :, None]
    # realm colours, half-transparent
    pal = np.array([colour(k) if k != 'wild' else (0, 0, 0) for k in keys], dtype=np.float32)
    held = (R >= 0) & np.array([k != 'wild' for k in keys] + [False])[np.where(R >= 0, R, len(keys))]
    out_img = base.copy()
    out_img[held] = out_img[held] * 0.5 + pal[R[held]] * 0.5
    # wild land: light hatching
    yy, xx = np.indices((Hh, W))
    wild_i = kidx.get('wild', -99)
    hatch = (R == wild_i) & (((xx + yy) % 12) < 2)
    out_img[hatch] = out_img[hatch] * 0.6 + np.array([230, 220, 190]) * 0.4
    # rivers
    riv = np.array(Image.open(world_path('map/rivers.bmp'))) < 12
    out_img[riv] = np.array([40, 90, 200], dtype=np.float32)
    # realm borders
    right = np.roll(R, -1, axis=1)
    down = np.vstack([R[1:], R[-1:]])
    edge = ((R != right) | (R != down)) & (R >= 0) & ((right >= 0) | (down >= 0))
    out_img[edge] = np.array([25, 20, 18], dtype=np.float32)
    img = Image.fromarray(np.clip(out_img, 0, 255).astype(np.uint8))
    # labels on the largest state of each realm's largest piece
    terrain = json.loads((ROOT / 'tools/content/data/world/roster_v2_terrain.json').read_text(encoding='utf8'))
    adj = {}
    for e in terrain['edges']:
        adj.setdefault(e[0], []).append(e[1]); adj.setdefault(e[1], []).append(e[0])
    area = {int(k): v['area'] for k, v in terrain['states'].items()}
    by = {}
    for s, k in holder.items():
        if k != 'wild':
            by.setdefault(k, []).append(s)
    flat = S.ravel()
    order = np.argsort(flat, kind='stable')
    sorted_s = flat[order]
    draw = ImageDraw.Draw(img)
    try:
        fonts = [ImageFont.truetype('arial.ttf', 14), ImageFont.truetype('arial.ttf', 11)]
    except OSError:
        fonts = [ImageFont.load_default()] * 2
    # labels: the largest realms first; each tries its largest piece's states, largest first, at full and then small size, and takes the
    # first place whose box overlaps no label placed before it (the lead's look of 22 November: no label over another)
    placed = []
    def free(box):
        return all(box[2] < q[0] or box[0] > q[2] or box[3] < q[1] or box[1] > q[3] for q in placed)
    jobs = []
    # {"pieceNames": {realm: name, {"name", "states"} or a list of them}} in FILE.json: the realm's other pieces of at least two states (those holding one of
    # "states", when given) get a label of their own (Zol's march)
    piece_names = doc.get('pieceNames', {})
    for k, ids in by.items():
        sset, seen, best_piece, pieces = set(ids), set(), [], []
        for s in ids:
            if s in seen:
                continue
            part, q = [], [s]
            seen.add(s)
            while q:
                x = q.pop()
                part.append(x)
                for y in adj.get(x, []):
                    if y in sset and y not in seen:
                        seen.add(y); q.append(y)
            pieces.append(part)
            if sum(area.get(p, 0) for p in part) > sum(area.get(p, 0) for p in best_piece):
                best_piece = part
        jobs.append((sum(area.get(p, 0) for p in ids), k, sorted(best_piece, key=lambda p: (-area.get(p, 0), p)), names.get(k, k)))
        if k in piece_names:
            # {"name": text, "states": [...]}: only the pieces that hold one of those states (the march, not the realm's isles)
            # a list of such entries labels several kinds of piece (Zol's march and his Hushed Cape)
            entries = piece_names[k] if isinstance(piece_names[k], list) else [piece_names[k]]
            for pn in (e if isinstance(e, dict) else {'name': e} for e in entries):
                for part in pieces:
                    if part is not best_piece and len(part) >= 2 and (not pn.get('states') or set(part) & set(pn['states'])):
                        jobs.append((sum(area.get(p, 0) for p in part), k, sorted(part, key=lambda p: (-area.get(p, 0), p)), pn['name']))
    for _, k, states, text in sorted(jobs, key=lambda j: (-j[0], j[1], j[3])):
        spots = []
        for st in states[:12]:
            lo, hi = np.searchsorted(sorted_s, st), np.searchsorted(sorted_s, st, side='right')
            if hi <= lo:
                continue
            pix = order[lo:hi]
            py, px = pix // W, pix % W
            c = terrain['states'][str(st)]['centroid']
            j = int(np.argmin((px - c[0]) ** 2 + (py - c[1]) ** 2))
            spots.append((int(px[j]), int(py[j])))
        done = False
        for font in fonts:
            h = font.size if hasattr(font, 'size') else 12
            for cx, cy in spots:
                for dy in (0, -h, h):
                    w = draw.textlength(text, font=font)
                    box = (cx - w / 2 - 2, cy + dy - h / 2 - 2, cx + w / 2 + 2, cy + dy + h / 2 + 2)
                    if free(box):
                        draw.text((cx - w / 2, cy + dy - h / 2 - 1), text, font=font, fill=(255, 255, 255), stroke_width=2, stroke_fill=(15, 12, 10))
                        placed.append(box)
                        done = True
                        break
                if done:
                    break
            if done:
                break
        if not done and spots:
            font = fonts[-1]; cx, cy = spots[0]; w = draw.textlength(text, font=font)
            draw.text((cx - w / 2, cy - 6), text, font=font, fill=(255, 255, 255), stroke_width=2, stroke_fill=(15, 12, 10))
            placed.append((cx - w / 2, cy - 6, cx + w / 2, cy + 6))
    if crop:
        img = img.crop(tuple(crop))
    if scale != 1.0:
        img = img.resize((int(img.width * scale), int(img.height * scale)), Image.LANCZOS)
    # {"captions": {picture file name: text}} in FILE.json: a caption bar under the picture
    # every picture names the terrain it shows (tools/world/current_world.py), after its own caption
    # and the realms it shows: the pointer's holders (holders_label) when FILE.json holds the same holders as that file
    realms = ''
    try:
        from current_world import world_holders, holders_label
        same = {int(k): v for k, v in world_holders().items()} == {s_: k for s_, k in holder.items()}
        realms = ' Realms: ' + holders_label() + '.' if same else ''
    except Exception:
        realms = ''
    caption = ' '.join(x for x in (doc.get('captions', {}).get(out.name), 'Terrain: ' + world_label() + '.' + realms) if x)
    if caption:
        try:
            cf = ImageFont.truetype('arial.ttf', 15)
        except OSError:
            cf = ImageFont.load_default()
        words, lines, line = caption.split(), [], ''
        probe = ImageDraw.Draw(img)
        for w_ in words:
            if probe.textlength((line + ' ' + w_).strip(), font=cf) > img.width - 24:
                lines.append(line); line = w_
            else:
                line = (line + ' ' + w_).strip()
        lines.append(line)
        bar = Image.new('RGB', (img.width, img.height + 10 + 20 * len(lines)), (24, 22, 20))
        bar.paste(img, (0, 0))
        d2 = ImageDraw.Draw(bar)
        for i, l in enumerate(lines):
            d2.text((12, img.height + 6 + 20 * i), l, font=cf, fill=(235, 230, 220))
        img = bar
    img.save(out, quality=88)
    print('wrote', out, img.size)


if __name__ == '__main__':
    main()

"""The review picture of roster v2's state ownership (docs/plans/roster_v2_build/plan.md, section 4 step 2).

Reads tools/content/data/world/ownership_v2.json and the map in the mod (map/provinces.bmp, map/definition.csv, history/states) and draws
each state in its holder's colour: a continued realm in today's map colour (common/countries/colors.txt), a new realm in a colour hashed
from its key, the wild land in pale parchment with hatching, the sea in grey-blue. Borders between holders are dark, and each realm's name
stands at the centroid of its largest body. A review picture only; nothing in the game reads it.

    python tools/migrations/roster_v2_ownership_picture.py OUT.jpg [--scale 0.5] [--crop x0,y0,x1,y1]
"""
import hashlib
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
# the newest world map (tools/world/current_world.py): the map rebuild's terrain while it lives on a scratch root, never the mod's old map/
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/world'))
from current_world import world_path, world_label  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]


def main():
    args = sys.argv[1:]
    out = Path(args[0])
    scale = float(args[args.index('--scale') + 1]) if '--scale' in args else 1.0
    crop = [int(v) for v in args[args.index('--crop') + 1].split(',')] if '--crop' in args else None
    doc = json.loads((ROOT / 'tools/content/data/world/ownership_v2.json').read_text(encoding='utf8'))
    roster = json.loads((ROOT / 'docs/world/roster/roster_v2.json').read_text(encoding='utf8'))
    names = {r['key']: r['name'] for r in roster['realms'] if r.get('onMap')}
    holder = {s['id']: s['holder'] for s in doc['states']}
    tag_of = {s['holder']: s['tag'] for s in doc['states']}
    colours = {}
    for line in (ROOT / 'common/countries/colors.txt').read_text(encoding='utf8').splitlines():
        m = re.match(r'^([A-Z0-9]{3}) = \{ color = rgb \{ (\d+) (\d+) (\d+) \}', line)
        if m:
            colours[m.group(1)] = tuple(int(m.group(i)) for i in (2, 3, 4))

    def colour(key):
        if key == 'wild':
            return (226, 214, 184)
        t = tag_of.get(key)
        if t in colours:
            return colours[t]
        h = hashlib.sha256(key.encode()).digest()
        return (60 + h[0] % 170, 60 + h[1] % 170, 60 + h[2] % 170)

    prov_state = {}
    for f in sorted((world_path('history/states')).glob('*.txt')):
        t = f.read_text(encoding='utf8', errors='replace')
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        for p in re.search(r'\bprovinces\s*=\s*\{([^}]*)\}', t).group(1).split():
            prov_state[int(p)] = sid
    col_prov = {}
    for line in (world_path('map/definition.csv')).read_text(encoding='utf8', errors='replace').splitlines():
        f = line.split(';')
        if len(f) >= 5 and f[0].isdigit():
            col_prov[(int(f[1]), int(f[2]), int(f[3]))] = int(f[0])
    src = Image.open(world_path('map/provinces.bmp')).convert('RGB')
    W, H = src.size
    # a palette image: one index per distinct province colour, then a lookup table to the holder colour
    quant = src.getcolors(W * H)
    lut = {}
    for _, c in quant:
        p = col_prov.get(c)
        s = prov_state.get(p) if p is not None else None
        k = holder.get(s) if s is not None else None
        lut[c] = colour(k) if k else (150, 168, 182)
    keyimg = {}
    px = src.load()
    out_img = Image.new('RGB', (W, H))
    op = out_img.load()
    hold = [[None] * W for _ in range(H)]
    for y in range(H):
        row = hold[y]
        for x in range(W):
            c = px[x, y]
            op[x, y] = lut[c]
            p = col_prov.get(c)
            s = prov_state.get(p) if p is not None else None
            row[x] = holder.get(s) if s is not None else None
    # hatching on the wild land, borders between holders
    for y in range(H):
        row = hold[y]
        nxt = hold[y + 1] if y + 1 < H else None
        for x in range(W):
            k = row[x]
            if k == 'wild' and (x + y) % 14 < 2:
                op[x, y] = (176, 160, 128)
            r = row[(x + 1) % W]
            d = nxt[x] if nxt else k
            if k is not None and ((r is not None and r != k) or (d is not None and d != k)):
                op[x, y] = (40, 32, 28)
    draw = ImageDraw.Draw(out_img)
    try:
        font = ImageFont.truetype('arial.ttf', 15)
    except OSError:
        font = ImageFont.load_default()
    # each realm's label stands on the largest state of its largest piece, at the pixel of that state nearest the state's own centre,
    # so it never falls into the sea or under a neighbour
    area, sx, sy = {}, {}, {}
    for y in range(H):
        for x in range(W):
            p = col_prov.get(px[x, y])
            s = prov_state.get(p) if p is not None else None
            if s is None:
                continue
            area[s] = area.get(s, 0) + 1
            sx[s] = sx.get(s, 0) + x
            sy[s] = sy.get(s, 0) + y
    smaller = {}
    for b in doc.get('multipleBodies', []):
        smaller[b['key']] = {i for piece in b.get('landExclaves', []) + b.get('seaPieces', []) for i in piece}
    label_state = {}
    for s in doc['states']:
        k = s['holder']
        if not k or k == 'wild' or s['id'] in smaller.get(k, set()) or s['id'] not in area:
            continue
        if k not in label_state or area[s['id']] > area[label_state[k]]:
            label_state[k] = s['id']
    want = {sid: (sx[sid] / area[sid], sy[sid] / area[sid]) for sid in label_state.values()}
    best = {}
    for y in range(H):
        for x in range(W):
            p = col_prov.get(px[x, y])
            s = prov_state.get(p) if p is not None else None
            if s in want:
                d = (x - want[s][0]) ** 2 + (y - want[s][1]) ** 2
                if s not in best or d < best[s][0]:
                    best[s] = (d, x, y)
    for k, sid in label_state.items():
        _, cx, cy = best[sid]
        text = names.get(k, k)
        w = draw.textlength(text, font=font)
        draw.text((cx - w / 2, cy - 8), text, font=font, fill=(255, 255, 255), stroke_width=2, stroke_fill=(20, 16, 14))
    if crop:
        out_img = out_img.crop(tuple(crop))
    if scale != 1.0:
        out_img = out_img.resize((int(out_img.width * scale), int(out_img.height * scale)), Image.LANCZOS)
    out_img.save(out, quality=88)
    print(f'wrote {out} {out_img.size}')


if __name__ == '__main__':
    main()

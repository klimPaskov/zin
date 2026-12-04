"""L6 of the long runs: can the four first-day wars be fought by land on the accepted ownership?

Reads the newest world through tools/world/current_world.py (the map root's provinces and states, the realm holders of the accepted
roster pass, never the mod's own map/ or history/states), the wars' roster v2 sides (tools/migrations/roster_v2_first_wars.mjs SIDES),
and the realm names of docs/world/roster/roster_v2.json. For every war it prints which attacker borders which defender, and, where no
pair meets, the shortest chain of neutral realms between the sides (the smallest military access that opens a front). It draws one
picture per war: side A red, side B blue, the neutral realms of the shortest chain gold, other realms grey.

    python docs/plans/longrun/l6/first_war_borders.py
"""
import collections, json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

REPO = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(REPO / 'tools/world'))
from current_world import world_path, world_holders, world_label, holders_label  # noqa: E402

OUT = Path(__file__).resolve().parent
src = (REPO / 'tools/migrations/roster_v2_first_wars.mjs').read_text(encoding='utf-8')
SIDES = {}
for key, a, b in re.findall(r"(\w+): \{ sideA: \[([^\]]*)\], sideB: \[([^\]]*)\] \}", src):
    SIDES[key] = ([x.strip(" '") for x in a.split(',')], [x.strip(" '") for x in b.split(',')])
NAMES = {'hearth_iron': 'the Hearth-Iron', 'grey_ford': 'the Grey Ford', 'seven_wells': 'the Seven Wells', 'runaways': 'the Runaways'}
v2 = json.loads((REPO / 'docs/world/roster/roster_v2.json').read_text(encoding='utf-8'))
key_of = {r['name']: r['key'] for r in v2['realms']}
name_of = {r['key']: r['name'] for r in v2['realms']}

# provinces -> states -> holders
rgb = np.asarray(Image.open(world_path('map/provinces.bmp')).convert('RGB')).astype(np.uint32)
code = (rgb[..., 0] << 16) | (rgb[..., 1] << 8) | rgb[..., 2]
lut = {}
for line in world_path('map/definition.csv').read_text(errors='replace').splitlines():
    p = line.split(';')
    if len(p) > 4 and p[0].isdigit():
        lut[(int(p[1]) << 16) | (int(p[2]) << 8) | int(p[3])] = int(p[0])
uniq, inv = np.unique(code, return_inverse=True)
prov = np.array([lut.get(int(u), 0) for u in uniq], dtype=np.int32)[inv].reshape(code.shape)
holders = world_holders()
realms = sorted(set(holders.values()))
ri = {k: i + 1 for i, k in enumerate(realms)}
p_realm = np.zeros(int(prov.max()) + 1, dtype=np.int32)
for f in world_path('history/states').glob('*.txt'):
    t = f.read_text(encoding='utf-8-sig', errors='replace')
    sid = re.search(r'\bid\s*=\s*(\d+)', t); pv = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
    if sid and pv and int(sid.group(1)) in holders:
        for p in pv.group(1).split():
            if int(p) < len(p_realm):
                p_realm[int(p)] = ri[holders[int(sid.group(1))]]
own = p_realm[prov]
adj = collections.defaultdict(set)
for a, b in ((own[:, 1:], own[:, :-1]), (own[1:, :], own[:-1, :])):
    m = (a != b) & (a > 0) & (b > 0)
    for x, y in set(zip(a[m].tolist(), b[m].tolist())):
        adj[realms[x - 1]].add(realms[y - 1]); adj[realms[y - 1]].add(realms[x - 1])

def chain(sa, sb):
    """Shortest chain of realms from side A to side B through realms of neither side (breadth-first)."""
    start = set(sa); goal = set(sb); prev = {s: None for s in start}; queue = list(start)
    while queue:
        x = queue.pop(0)
        for y in sorted(adj[x]):
            if y in prev or (y in start):
                continue
            prev[y] = x
            if y in goal:
                path = [y]
                while prev[path[-1]] is not None:
                    path.append(prev[path[-1]])
                return list(reversed(path))
            queue.append(y)
    return None

try:
    font = ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf', 18); small = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 14)
except OSError:
    font = small = ImageFont.load_default()
report = {}
for war, (a_names, b_names) in SIDES.items():
    sa = [key_of.get(n) or n.lower().replace(' ', '_') for n in a_names]
    sb = [key_of.get(n) or n.lower().replace(' ', '_') for n in b_names]
    missing = [k for k in sa + sb if k not in ri]
    meets = sorted((x, y) for x in sa for y in sb if y in adj.get(x, ()))
    lead = (sa[0], sb[0]) in meets
    path = None if meets else chain([k for k in sa if k in ri], [k for k in sb if k in ri])
    lead_path = None if lead else chain([sa[0]], [sb[0]])
    report[war] = {'sideA': sa, 'sideB': sb, 'missing': missing, 'meets': meets, 'leaders_meet': lead, 'chain': path, 'leader_chain': lead_path}
    print(f"{NAMES[war]}: A {sa}  B {sb}" + (f"  (not on the map: {missing})" if missing else ''))
    print('   pairs that meet:', meets or 'none', '| leaders meet:', lead)
    if not meets:
        print('   shortest chain between the sides:', path)
    if not lead:
        print('   shortest chain between the leaders:', lead_path)
    # picture: the box round both sides and the chain, with a margin
    keys = set(sa + sb + (path or []) + (lead_path or []))
    idx = [ri[k] for k in keys if k in ri]
    ys, xs = np.nonzero(np.isin(own, idx))
    x0, x1, y0, y1 = max(xs.min() - 120, 0), min(xs.max() + 120, own.shape[1]), max(ys.min() - 120, 0), min(ys.max() + 120, own.shape[0])
    crop = own[y0:y1, x0:x1]
    img = np.full(crop.shape + (3,), (40, 62, 84), dtype=np.uint8)           # sea and unheld
    img[crop > 0] = (205, 200, 188)
    for k in sb:
        if k in ri: img[crop == ri[k]] = (70, 110, 190)
    for k in sa:
        if k in ri: img[crop == ri[k]] = (190, 60, 50)
    for k in (path or []) + (lead_path or []):
        if k in ri and k not in sa and k not in sb: img[crop == ri[k]] = (220, 180, 60)
    edge = np.zeros(crop.shape, bool)
    edge[:, 1:] |= crop[:, 1:] != crop[:, :-1]; edge[1:, :] |= crop[1:, :] != crop[:-1, :]
    img[edge] = (25, 22, 20)
    im = Image.fromarray(img)
    scale = min(1.0, 1400 / im.width, 1000 / im.height) if max(im.width, im.height) > 0 else 1
    im = im.resize((max(1, int(im.width * scale * 2)), max(1, int(im.height * scale * 2))), Image.NEAREST) if scale * 2 < 4 else im
    f = im.width / crop.shape[1]
    d = ImageDraw.Draw(im)
    for k in keys:
        if k not in ri: continue
        yy, xx = np.nonzero(crop == ri[k])
        if len(xx):
            d.text((xx.mean() * f, yy.mean() * f), name_of.get(k, k), font=small, fill=(255, 255, 255), anchor='mm', stroke_width=2, stroke_fill=(0, 0, 0))
    d.text((10, 8), f"{NAMES[war]}: red attackers, blue defenders, gold the realms between", font=font, fill=(255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0))
    d.text((10, im.height - 24), f"{world_label()} | {holders_label()}", font=small, fill=(255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0))
    im.convert('RGB').save(OUT / f'{war}.jpg', quality=88)
(OUT / 'borders.json').write_text(json.dumps(report, indent=1), encoding='utf-8')
print('pictures and borders.json in', OUT)

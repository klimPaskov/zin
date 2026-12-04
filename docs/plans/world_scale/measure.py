"""World scale measurements (worker 6, 22 November 2026; README.md beside this file). Read-only: the newest world's (tools/world/current_world.py) map/provinces.bmp,
map/definition.csv, history/states (provinces only) and history/countries, the newest realm ownership (current_world.world_holders()) and roster v2's land for each realm.
python measure.py  ->  writes measure.json beside itself (land extent, region areas in map pixels, place positions, leg lengths)."""
import os, sys, re, json, glob, math
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'world'))
from current_world import world_path, world_label, world_holders, holders_label  # the newest world, and its newest realm ownership
print('terrain:', world_label())

defs = {}
for ln in open(world_path('map/definition.csv'), encoding='utf-8', errors='replace'):
    f = ln.rstrip('\r\n').split(';')
    if len(f) >= 8 and f[0].isdigit(): defs[int(f[0])] = ((int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3]), f[4])
prov = np.asarray(Image.open(world_path('map/provinces.bmp')).convert('RGB')).astype(np.int32)
H, W = prov.shape[:2]
key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
c2i = {c: i for i, (c, t) in defs.items()}
uk, inv = np.unique(key, return_inverse=True)
ids = np.array([c2i.get(int(k), -1) for k in uk], np.int32)[inv].reshape(H, W)
land_ids = np.array(sorted(i for i, (c, t) in defs.items() if t == 'land'))
land = np.isin(ids, land_ids)
np.save(os.path.join(os.environ.get('SCALE_WORK', HERE), 'land.npy'), land)

p2s, vps = {}, {}
for f in glob.glob(str(world_path('history/states') / '*.txt')):
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    m = re.search(r'\bid\s*=\s*(\d+)', t)
    if not m: continue
    s = int(m.group(1))
    pm = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
    for p in (pm.group(1).split() if pm else []): p2s[int(p)] = s
capital = {}
for f in glob.glob(str(world_path('history/countries') / '*.txt')):
    tag = os.path.basename(f)[:3]
    m = re.search(r'^\s*capital\s*=\s*(\d+)', open(f, encoding='utf-8-sig', errors='replace').read(), re.M)
    if m: capital[tag] = int(m.group(1))
# who holds each state: the newest ownership (current_world.world_holders(), never the world root's history/states owners, which are
# today's roster), and each realm's land from roster v2 (Maelwen's Isles and Umbravel under the sheet's older keys)
LAND_KEY = {'maelwens_isles': 'tritons_islands', 'umbravel': 'zols_mistake'}
v2 = {r['key']: r for r in json.load(open(os.path.join(ROOT, 'docs', 'world', 'roster', 'roster_v2.json'), encoding='utf-8'))['realms']}
owner = {s: k for s, k in world_holders().items() if k in v2}
region_of_tag = {k: LAND_KEY.get(r['land'], r['land']) for k, r in v2.items()}

# land pixels by state, then by region
cnt = np.bincount(ids[land].ravel(), minlength=max(defs) + 1)
reg = {}
for p in np.nonzero(cnt)[0]:
    s = p2s.get(int(p)); r = region_of_tag.get(owner.get(s), 'unowned')
    reg[r] = reg.get(r, 0) + int(cnt[p])
ys, xs = np.nonzero(land)
# a region index per pixel (0 sea, then REGIONS in order) for the sheet, into SCALE_WORK
REGIONS = sorted(reg, key=lambda r: -reg[r])
lut = np.zeros(max(defs) + 2, np.uint8)
for p, s in p2s.items():
    if p <= max(defs) and p in defs and defs[p][1] == 'land': lut[p] = 1 + REGIONS.index(region_of_tag.get(owner.get(s), 'unowned'))
for p, (c, t_) in defs.items():
    if t_ == 'land' and lut[p] == 0: lut[p] = 1 + REGIONS.index('unowned') if 'unowned' in REGIONS else 0
rmap = np.where(ids >= 0, lut[np.clip(ids, 0, None)], 0)
np.save(os.path.join(os.environ.get('SCALE_WORK', HERE), 'regions.npy'), rmap)
json.dump(REGIONS, open(os.path.join(os.environ.get('SCALE_WORK', HERE), 'regions.json'), 'w'))

def centroid_of_provinces(ps):
    m = np.isin(ids, ps); yy, xx = np.nonzero(m); return float(xx.mean()), float(yy.mean())
def state_centroid(s): return centroid_of_provinces([p for p, q in p2s.items() if q == s])
places = {
    # victory points named in localisation (province centroid)
    'Fentene': ('vp', 2470), 'Ollondo': ('vp', 1980), 'Arligon': ('vp', 5401), 'Cocanoor': ('vp', 5599), 'Parim': ('vp', 8577),
    'Fandanar': ('vp', 1285), 'Lyrion': ('vp', 8849), 'Straton': ('vp', 10598), 'Miherta': ('vp', 12163), 'Sodoli': ('vp', 14622),
    # realm seats (capital state centroid)
    'Kvittumm': ('seat', 'KVI'), 'Trowch-Stenn': ('seat', 'GNW'), 'Lambin': ('seat', 'LAB'), 'Lorvik': ('seat', 'LER'),
    'Blackton': ('seat', 'BLK'), 'Filion': ('seat', 'FIL'), 'Teste': ('seat', 'TES'), 'Herez': ('seat', 'HER'),
}
pos = {}
for n, (k, v) in places.items():
    if k == 'vp': pos[n] = centroid_of_provinces([v])
    elif v in capital: pos[n] = state_centroid(capital[v])
def d(a, b):
    (x1, y1), (x2, y2) = pos[a], pos[b]; dx = abs(x1 - x2); dx = min(dx, W - dx); return math.hypot(dx, y1 - y2)
legs = [(a, b) for a, b in (('Kvittumm', 'Fentene'), ('Fentene', 'Ollondo'), ('Fentene', 'Trowch-Stenn'), ('Trowch-Stenn', 'Arligon'),
                            ('Trowch-Stenn', 'Lambin'), ('Lorvik', 'Blackton'), ('Blackton', 'Cocanoor'), ('Filion', 'Teste'),
                            ('Herez', 'Miherta'), ('Miherta', 'Lyrion'), ('Fandanar', 'Fentene')) if a in pos and b in pos]
out = dict(frame_px=[W, H], land_px=int(land.sum()), land_extent_px=dict(x=[int(xs.min()), int(xs.max())], y=[int(ys.min()), int(ys.max())]),
           regions_px=dict(sorted(reg.items(), key=lambda kv: -kv[1])), places_px={k: [round(v[0]), round(v[1])] for k, v in pos.items()},
           legs_px={f'{a} - {b}': round(d(a, b), 1) for a, b in legs})
out['terrain'] = world_label()
out['realms'] = holders_label()
json.dump(out, open(os.path.join(HERE, 'measure.json'), 'w', encoding='utf-8'), indent=1)
print(json.dumps(out, indent=1))

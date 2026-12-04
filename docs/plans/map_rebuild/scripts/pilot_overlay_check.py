"""Offline repeat of the game's start-up map checks (worker 6, 22 November 2026), written after the Linux game crashed on the first
pilot overlay. Run it on the scratch root after the map tool's real write, and on any overlay, before any game run.
python pilot_overlay_check.py [TARGET]   (default C:\zpilot\mods\zinpilot)
  TARGET is a mod root (it has map/ itself: the scratch root of the write) or an overlay in the overlay-sync.sh format (files/ and an
  optional base.txt chain); either is read over the live mod for what it lacks.
Positions are read the way the game reads them: a buildings.txt or unitstacks.txt row (x, z) stands on picture column round(x) and
row H - 1 - round(z), counted from the top of provinces.bmp. Read that way the live mod and relief overlay_E4 have no row outside its
state; read at row H - z (the retired stand-in's way) they have 143, which is why the stand-in's own check missed what the game found.
Checks, each matched to the game's own log line (on the crashed overlay this script lists exactly the game's 103 coastal provinces):
  coastal_without_port   "Province N is setup as coastal but has no port building in the nudger. This will likely crash the game":
                         a land province beside the sea with no naval_base_spawn row standing in it within its own state;
  port_not_coastal       "Trying to set invalid province building naval_base": a history naval base on a province with no sea beside it;
  outside_state          "map building location is not within specified state";
  not_over_land          "map building location is not over the land" (land buildings only);
  port_row_wrong_sea     a naval_base_spawn row whose sea province is not beside the province it stands in;
  coastal_flag_wrong     definition.csv's coastal flag differs from the map;
  small_provinces        "Province N has only K pixels around" (the game warns at 8 px and fewer);
  one_pixel              "One-pixel province color found".
Prints counts and the first rows, writes overlay_check.json into PILOT_WORK (never into the target), and exits 1 if any check has rows."""
import os, sys, re, glob, json, collections
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
Image.MAX_IMAGE_PIXELS = None
ROOT = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
OV = sys.argv[1] if len(sys.argv) > 1 else r'C:\zpilot\mods\zinpilot'

def chain(ov):
    if os.path.isdir(os.path.join(ov, 'map')): return [ov]   # a mod root
    out = [os.path.join(ov, 'files')]
    b = os.path.join(ov, 'base.txt')
    if os.path.exists(b):
        nxt = os.path.normpath(os.path.join(os.path.dirname(ov), open(b, encoding='utf-8').read().strip()))
        out += chain(nxt)
    return out
ROOTS = chain(OV) + [ROOT]
def path(rel):
    for r in ROOTS:
        p = os.path.join(r, *rel.split('/'))
        if os.path.exists(p): return p
def folder(rel):
    """files of a folder, overlay first (same name wins)"""
    seen = {}
    for r in ROOTS:
        d = os.path.join(r, *rel.split('/'))
        if os.path.isdir(d):
            for f in os.listdir(d): seen.setdefault(f, os.path.join(d, f))
    return seen

defs = {}
for ln in open(path('map/definition.csv'), encoding='utf-8', errors='replace'):
    f = ln.rstrip('\r\n').split(';')
    if len(f) >= 8 and f[0].isdigit(): defs[int(f[0])] = dict(rgb=(int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3]), type=f[4], coastal=f[5])
prov = np.asarray(Image.open(path('map/provinces.bmp')).convert('RGB')).astype(np.int32)
H, W = prov.shape[:2]
key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
c2i = {d['rgb']: i for i, d in defs.items()}
uk, inv = np.unique(key, return_inverse=True)
ids = np.array([c2i.get(int(k), -1) for k in uk], np.int32)[inv].reshape(H, W)
sea = {i for i, d in defs.items() if d['type'] in ('sea', 'lake')}
ocean = {i for i, d in defs.items() if d['type'] == 'sea'}
land = {i for i, d in defs.items() if d['type'] == 'land'}

# province neighbours (4-way, with the x wrap)
pairs = set()
for a, b in ((ids, np.roll(ids, -1, axis=1)), (ids[:-1], ids[1:])):
    m = a != b
    pairs |= set(zip(a[m].tolist(), b[m].tolist()))
nb = collections.defaultdict(set)
for a, b in pairs: nb[a].add(b); nb[b].add(a)
beside_ocean = {p for p in land if nb[p] & ocean}

p2s, naval = {}, {}
for fn, f in folder('history/states').items():
    if not fn.endswith('.txt'): continue
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
    m = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
    for p in (m.group(1).split() if m else []): p2s[int(p)] = sid
    for m in re.finditer(r'\b(\d+)\s*=\s*\{[^{}]*\bnaval_base\s*=\s*\d+', t): naval[int(m.group(1))] = sid

rows = []
for n, ln in enumerate(open(path('map/buildings.txt'), encoding='utf-8-sig', errors='replace'), 1):
    f = ln.rstrip('\r\n').split(';')
    if len(f) >= 7 and f[0].isdigit():
        x, z = float(f[2]), float(f[4]); xi, yi = int(min(max(round(x), 0), W - 1)), int(min(max(H - 1 - round(z), 0), H - 1))   # the game's row is H - 1 - z (it gives 0 rows outside their state on the base)
        rows.append(dict(line=n, state=int(f[0]), kind=f[1], sea=int(f[6]) if f[6].lstrip('-').isdigit() else 0, prov=int(ids[yi, xi])))
ports = {r['prov'] for r in rows if r['kind'] == 'naval_base_spawn' and p2s.get(r['prov']) == r['state']}   # a row outside its state is ignored by the game
port_rows = collections.defaultdict(list)
for r in rows:
    if r['kind'] == 'naval_base_spawn': port_rows[r['prov']].append(r)

res = {}
res['coastal_without_port'] = sorted(p for p in land if (p in beside_ocean or defs[p]['coastal'] == 'true') and p not in ports)
res['port_not_coastal'] = sorted(p for p in naval if p not in beside_ocean)
res['outside_state'] = [dict(line=r['line'], kind=r['kind'], state=r['state'], prov=r['prov'], prov_state=p2s.get(r['prov']))
                        for r in rows if r['prov'] in land and p2s.get(r['prov']) != r['state']]
SEA_KINDS = {'naval_base_spawn', 'coastal_bunker', 'floating_harbor', 'dockyard', 'naval_headquarters', 'naval_supply_hub'}
res['not_over_land'] = [dict(line=r['line'], kind=r['kind'], state=r['state'], prov=r['prov']) for r in rows if r['prov'] not in land and r['kind'] not in SEA_KINDS]
res['outside_state'] = [r for r in res['outside_state']]
res['coastal_flag_wrong'] = sorted(p for p in land if (defs[p]['coastal'] == 'true') != (p in beside_ocean))
cnt = np.bincount(ids[ids >= 0].ravel(), minlength=max(defs) + 1)
res['small_provinces'] = [dict(prov=int(p), px=int(cnt[p])) for p in np.nonzero((cnt > 0) & (cnt < 9))[0]]
# one-pixel colour: a pixel whose 4 neighbours all differ from it
c = ids
iso = (c != np.roll(c, 1, 0)) & (c != np.roll(c, -1, 0)) & (c != np.roll(c, 1, 1)) & (c != np.roll(c, -1, 1))
iso[0, :] = iso[-1, :] = False
res['one_pixel'] = [dict(x=int(x), y=int(H - 1 - y), prov=int(ids[y, x])) for y, x in zip(*np.nonzero(iso))]
res['port_row_wrong_sea'] = [dict(line=r['line'], prov=p, sea=r['sea']) for p, rs in port_rows.items() for r in rs if r['sea'] not in nb[p]]
summary = {k: len(v) for k, v in res.items()}
print(json.dumps(summary))
for k, v in res.items():
    if v: print(k, v[:12])
json.dump(res, open(os.path.join(os.environ.get('PILOT_WORK', '.'), 'overlay_check.json'), 'w'), indent=1)   # never into the target
sys.exit(1 if any(res.values()) else 0)

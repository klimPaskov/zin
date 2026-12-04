"""Einar's journey maps, one per book (novel lane, 22 November 2026).

python make_maps.py            -> book_one.png, book_two.png, book_three.png, README.md and sources.json beside this file
python make_maps.py --check    -> exit 1 if any source is newer than the rendered maps (or changed since), naming it
python make_maps.py --auto     -> re-render only when --check finds a stale map

The maps are drawn from the newest world state, read at render time (never from a stored picture). SOURCES below lists what is
read; ZIN_WORLD_ROOT and ZIN_WORLD_HOLDERS (current_world.py) override the world and its ownership for one run.
All reads are read-only.
- The newest world (provinces.bmp, heightmap.bmp, rivers.bmp, definition.csv, adjacencies.csv and history/states) through the shared
  pointer tools/world/current_world.py (world_path, world_label), with no fallback to the mod's own map. When the map lane moves the
  pointer (the owner's V6 or V7), --check sees the change and --auto redraws the maps.
- The newest ownership (each state's realm) through the same pointer (holders_path, world_holders), for realm borders and names, and through each realm's region
  in roster.json (answer 133), the region tints.
- Seas: tools/content/data/geography/aoaz.json under their current names (name_table.json's renames).
- State names: localisation/replace/world_l_english.yml.
Routes follow the land and the sea: a least-cost path on a grid a quarter of the map's size, where mountains cost more, the
Great Wall's rows and impassable states cannot be crossed by land, and ship legs keep to water. Flights are drawn as arcs.
Cached arrays go to %TEMP%/zin_journey_maps_work, keyed by the sources' fingerprints (never committed).
"""
import os, sys, json, math, io, re, tempfile, glob, hashlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
from skimage.graph import MCP_Geometric

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
WORK = os.path.join(tempfile.gettempdir(), 'zin_journey_maps_work'); os.makedirs(WORK, exist_ok=True)
sys.path.insert(0, os.path.join(ROOT, 'docs', 'plans', 'world_regions'))
import regions as R  # noqa: E402  (palette and region names only)
sys.path.insert(0, HERE)
import journeys as J  # noqa: E402
Image.MAX_IMAGE_PIXELS = None
KM = 3.3
F = 4  # routing grid factor

sys.path.insert(0, os.path.join(ROOT, 'tools', 'world'))
from current_world import world_path, world_label, world_root, holders_path, world_holders, holders_label  # noqa: E402  (the one pointer to the newest world)
MAP_ROOT = str(world_root())
HOLDERS = str(holders_path())
SOURCES = {
    'provinces': str(world_path('map/provinces.bmp')),
    'definition': str(world_path('map/definition.csv')),
    'heightmap': str(world_path('map/heightmap.bmp')),
    'rivers': str(world_path('map/rivers.bmp')),
    'adjacencies': str(world_path('map/adjacencies.csv')),
    'states': str(world_path('history/states')),
    'holders': HOLDERS,
    'roster': os.path.join(ROOT, 'tools', 'content', 'data', 'world', 'roster.json'),
    'roster_v2': os.path.join(ROOT, 'docs', 'world', 'roster', 'roster_v2.json'),
    'seas': os.path.join(ROOT, 'tools', 'content', 'data', 'geography', 'aoaz.json'),
    'name_table': os.path.join(ROOT, 'tools', 'content', 'data', 'geography', 'name_table.json'),
    'state_names': os.path.join(ROOT, 'localisation', 'replace', 'world_l_english.yml'),
    'journeys': os.path.join(HERE, 'journeys.py'),
    'generator': os.path.abspath(__file__),
}

def fingerprint(path):
    if os.path.isdir(path):
        h = hashlib.sha256(); latest = 0.0
        for f in sorted(glob.glob(os.path.join(path, '*.txt'))):
            st = os.stat(f); latest = max(latest, st.st_mtime)
            h.update(('%s %d %d' % (os.path.basename(f), st.st_size, int(st.st_mtime))).encode())
        return h.hexdigest()[:16], latest
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1 << 22), b''): h.update(chunk)
    return h.hexdigest()[:16], os.stat(path).st_mtime

def fingerprints():
    return {k: fingerprint(v) for k, v in SOURCES.items()}

def check():
    """1 if a source changed since the last render or is newer than any map; prints each"""
    man = os.path.join(HERE, 'sources.json')
    if not os.path.exists(man):
        print('no sources.json: never rendered'); return 1
    old = json.load(open(man, encoding='utf-8'))['sources']
    pngs = [os.path.join(HERE, k + '.png') for k, _ in J.BOOKS]
    oldest = min(os.stat(p).st_mtime for p in pngs) if all(map(os.path.exists, pngs)) else 0
    bad = 0
    for k, p in SOURCES.items():
        fp, mt = fingerprint(p)
        o = old.get(k, {})
        if o.get('path') != p.replace('\\', '/') or o.get('hash') != fp:
            print('stale: %s changed since the maps were drawn (%s)' % (k, p)); bad = 1
        elif mt > oldest + 2 and k not in ('journeys', 'generator'):
            print('stale: %s is newer than the maps (%s)' % (k, p)); bad = 1
    if not bad: print('maps are current with every source')
    return bad

def write_manifest():
    out = {k: dict(path=p.replace('\\', '/'), hash=FP[k][0]) for k, p in SOURCES.items()}
    json.dump(dict(note='Sources of the journey maps, fingerprinted at render time; make_maps.py --check compares them.', sources=out),
              io.open(os.path.join(HERE, 'sources.json'), 'w', encoding='utf-8', newline='\n'), indent=1)

if __name__ == '__main__' and ('--check' in sys.argv or '--auto' in sys.argv):
    _st = check()
    if '--check' in sys.argv or _st == 0: sys.exit(_st)
    sys.argv = [sys.argv[0]]

FP = fingerprints()
TERRAIN = world_label()
OWNERSHIP = holders_label()
KEY = hashlib.sha256(json.dumps({k: v[0] for k, v in FP.items() if k not in ('journeys', 'generator')}, sort_keys=True).encode()).hexdigest()[:12]

def cached(name, fn):
    p = os.path.join(WORK, '%s_%s.npy' % (name, KEY))
    if os.path.exists(p): return np.load(p)
    a = fn(); np.save(p, a); return a

def font(n, bold=False, italic=False):
    name = 'arialbd.ttf' if bold else ('ariali.ttf' if italic else 'arial.ttf')
    return ImageFont.truetype('C:/Windows/Fonts/' + name, n)

# ------------------------------------------------------------------ base data (read live)
defs = {}
for ln in open(SOURCES['definition'], encoding='utf-8', errors='replace'):
    f_ = ln.rstrip('\r\n').split(';')
    if len(f_) >= 8 and f_[0].isdigit(): defs[int(f_[0])] = ((int(f_[1]) << 16) | (int(f_[2]) << 8) | int(f_[3]), f_[4])

def _ids():
    prov = np.asarray(Image.open(SOURCES['provinces']).convert('RGB')).astype(np.int32)
    key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
    c2i = {c: i for i, (c, t) in defs.items()}
    uk, inv = np.unique(key, return_inverse=True)
    return np.array([c2i.get(int(k), -1) for k in uk], np.int32)[inv].reshape(key.shape)
ids = cached('ids', _ids)
H, W = ids.shape
p2s, IMPASSABLE = {}, set()
for f_ in glob.glob(os.path.join(SOURCES['states'], '*.txt')):
    t = open(f_, encoding='utf-8-sig', errors='replace').read()
    m = re.search(r'\bid\s*=\s*(\d+)', t)
    if not m: continue
    s_ = int(m.group(1)); pm = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
    for p in (pm.group(1).split() if pm else []): p2s[int(p)] = s_
    if re.search(r'\bimpassable\s*=\s*yes', t): IMPASSABLE.add(s_)

def _smap():
    lut_ = np.zeros(int(ids.max()) + 2, np.int32)
    for p, s_ in p2s.items():
        if p < len(lut_) and defs.get(p, (0, ''))[1] == 'land': lut_[p] = s_
    return np.where(ids >= 0, lut_[np.clip(ids, 0, None)], 0)
smap = cached('smap', _smap)
land = smap > 0
hold = world_holders()
roster = {r_['key']: r_ for r_ in json.load(open(SOURCES['roster'], encoding='utf-8'))['realms'] if r_.get('key')}
rv2 = json.load(open(SOURCES['roster_v2'], encoding='utf-8'))['realms']
rv2 = rv2 if isinstance(rv2, dict) else {r_['key']: r_ for r_ in rv2}

def realm_region(k):
    r_ = roster.get(k, {}).get('region') or (rv2.get(k) or {}).get('land')
    return {'umbravel': 'zols_mistake', 'maelwens_isles': 'tritons_islands'}.get(r_, r_)

def realm_name(k):
    return roster.get(k, {}).get('name') or (rv2.get(k) or {}).get('name') or ('' if k == 'wild' else k.replace('_', ' ').title())
REALMS = sorted(set(hold.values()))
RIDX = {k: i + 1 for i, k in enumerate(REALMS)}
REGS = [None] + R.REGIONS
nS = int(smap.max()) + 1
lut = np.zeros(nS, np.int32); olut = np.zeros(nS, np.int32)
for s_, k in hold.items():
    if s_ < nS:
        r_ = realm_region(k); lut[s_] = REGS.index(r_) if r_ in REGS else 0; olut[s_] = RIDX[k]
rmap = np.where(land, lut[smap], -1)
omap = np.where(land, olut[smap], 0)

def _shade():
    h = np.asarray(Image.open(SOURCES['heightmap']).convert('L')).astype(np.float32)
    h = ndi.gaussian_filter(h, 1.2); gy, gx = np.gradient(h)
    return np.clip(0.72 + (gx - gy) * 0.05, 0.35, 1.1).astype(np.float32)
shade = cached('shade', _shade)

def _rivers():
    rvv = np.asarray(Image.open(SOURCES['rivers']))
    return (rvv < 254) if rvv.ndim == 2 else np.zeros(rvv.shape[:2], bool)
rv = cached('rivers', _rivers)

def _wall():
    pairs = []
    for ln in open(SOURCES['adjacencies'], encoding='utf-8', errors='replace'):
        f_ = ln.rstrip('\r\n').split(';')
        if len(f_) >= 9 and f_[0].isdigit() and 'Wall' in ln: pairs.append((int(f_[0]), int(f_[1])))
    pk = np.array(sorted(set(a_ * 100000 + b_ for a_, b_ in pairs) | set(b_ * 100000 + a_ for a_, b_ in pairs)), np.int64)
    m_ = np.zeros(ids.shape, bool)
    for a_, b_, sl in ((ids[:, :-1], ids[:, 1:], (slice(None), slice(1, None))), (ids[:-1], ids[1:], (slice(1, None), slice(None)))):
        k_ = a_.astype(np.int64) * 100000 + b_.astype(np.int64)
        m_[sl] |= (a_ != b_) & np.isin(k_, pk)
    return m_
wall = cached('wall', _wall)
SNAME = {}
for ln in io.open(SOURCES['state_names'], encoding='utf-8-sig'):
    m = re.match(r'\s*STATE_(\d+):\d*\s*"(.*)"', ln)
    if m: SNAME[int(m.group(1))] = m.group(2)
geo = json.load(open(SOURCES['seas'], encoding='utf-8'))
NT = json.load(open(SOURCES['name_table'], encoding='utf-8'))['entries']
RENAME_ID = {e['id']: e['newName'] for e in NT if e.get('newName')}
RENAME = {e['oldName']: e['newName'] for e in NT if e.get('oldName') and e.get('newName')}
# name_table.json's own decision of 24 October 2026 ("the sea of Zol's black islands is the Kusmeel; no water is an Ocean") has no entry for this sea
RENAME.setdefault('Ocean of Zol', 'Kusmeel')

def current_name(o):
    n = RENAME_ID.get(o.get('id'), o.get('name'))
    for _ in range(5):
        if n not in RENAME: break
        n = RENAME[n]
    return n
SEAS = []
for o in geo.get('seas', []):
    g = o.get('geometry') or {}; c = g.get('coordinates')
    if not c: continue
    if g.get('type') == 'Point': x, y = c
    else:
        pts = c
        while isinstance(pts[0][0], list): pts = pts[0]
        x = sum(p[0] for p in pts) / len(pts); y = sum(p[1] for p in pts) / len(pts)
    X, Y = int(x * W), int(y * H)
    if 0 <= X < W and 0 <= Y < H and not land[Y, X]: SEAS.append((current_name(o), X, Y))

def _realm_points():
    """each realm's deepest land point (newest ownership), with its area"""
    out = np.zeros((len(REALMS) + 1, 3), np.float32)
    small = omap[::4, ::4]
    for k, i in RIDX.items():
        m_ = small == i
        if m_.sum() < 6: continue
        lab_, n_ = ndi.label(m_); big = np.argmax(ndi.sum(m_, lab_, range(1, n_ + 1))) + 1
        dt = ndi.distance_transform_edt(np.pad(lab_ == big, 1))[1:-1, 1:-1]
        yy, xx = np.unravel_index(np.argmax(dt), dt.shape); out[i] = (xx * 4, yy * 4, (lab_ == big).sum())
    return out
RPTS = cached('realmpts', _realm_points)

def state_at(x, y):
    x, y = int(x), int(y)
    s = int(smap[y, x]) if 0 <= x < W and 0 <= y < H else 0
    if not s:
        ys, xs = np.nonzero(land[max(0, y - 40):y + 40, max(0, x - 40):x + 40])
        if len(xs):
            k = np.argmin((xs + max(0, x - 40) - x) ** 2 + (ys + max(0, y - 40) - y) ** 2)
            s = int(smap[ys[k] + max(0, y - 40), xs[k] + max(0, x - 40)])
    if not s: return 'at sea'
    return '%s (%d)' % (SNAME.get(s, '?'), s)

def base_rgb():
    def f():
        paper = np.array((238, 230, 208), np.float32)
        pal = np.array([(200, 200, 200)] + [R.COL[r] for r in R.REGIONS], np.float32)
        img = np.empty((H, W, 3), np.float32); img[:] = (198, 216, 230)
        a = 0.30
        tint = paper * (1 - a) + pal[np.clip(rmap, 0, None)] * a
        sh2 = 1 + (shade - 0.72) * 0.55
        img[land] = (tint * sh2[..., None])[land]
        coast = land & ~ndi.binary_erosion(land, iterations=2)
        img[coast] *= 0.55
        ob = np.zeros((H, W), bool); ob[:, 1:] |= omap[:, 1:] != omap[:, :-1]; ob[1:] |= omap[1:] != omap[:-1]
        ob &= land
        img[ob] *= 0.74
        rg = np.zeros((H, W), bool); rg[:, 1:] |= rmap[:, 1:] != rmap[:, :-1]; rg[1:] |= rmap[1:] != rmap[:-1]
        rg &= land
        img[ndi.binary_dilation(rg, iterations=2)] *= 0.62
        img[rv & land] = (85, 130, 205)
        img[ndi.binary_dilation(wall, iterations=2)] = (200, 40, 40)
        return np.clip(img, 0, 255).astype(np.uint8)
    return cached('base', f)
BASE = base_rgb()

# ------------------------------------------------------------------ routing
def grids():
    def f():
        h = np.asarray(Image.open(SOURCES['heightmap']).convert('L')).astype(np.float32)
        hs = h[::F, ::F]
        lf = land[::F, ::F]
        gy, gx = np.gradient(ndi.gaussian_filter(h, 2)[::F, ::F]); slope = np.hypot(gx, gy)
        sea_lvl = np.percentile(hs[lf], 5) if lf.any() else 0
        hn = np.clip((hs - sea_lvl) / max(1.0, hs.max() - sea_lvl), 0, 1)
        cost = 1 + 14 * hn ** 2.5 + np.clip(slope / 6, 0, 6)
        imp = np.zeros(int(smap.max()) + 1, bool)
        for s_ in IMPASSABLE:
            if s_ < len(imp): imp[s_] = True
        blk = imp[smap] & land
        blk |= ndi.binary_dilation(wall, iterations=3)
        blk_f = ndi.maximum_filter(blk.astype(np.uint8), size=F)[::F, ::F] > 0
        rv_f = ndi.maximum_filter(rv.astype(np.uint8), size=F)[::F, ::F] > 0
        return np.stack([cost, lf.astype(np.float32), blk_f.astype(np.float32), rv_f.astype(np.float32)])
    return cached('grid', f)
G = grids()
COST, LF, BLK, RVF = G[0], G[1] > 0.5, G[2] > 0.5, G[3] > 0.5
water = ~LF
BIG = 1e4

def cost_for(mode):
    if mode == 'ship':
        c = np.where(water, 1.0, BIG)
        near = ndi.binary_dilation(LF, iterations=2) & water
        c[near] = 1.6
        return c
    c = np.where(LF, COST, BIG)
    if mode == 'river':
        c = np.where(LF, COST, 1.5); c[RVF & LF] = 0.35
    c[BLK & LF] = BIG
    return c
COSTS = {m: cost_for(m) for m in ('ship', 'foot', 'river')}

def snap(x, y, want_water):
    gx, gy = int(round(x / F)), int(round(y / F))
    gx = min(max(gx, 0), LF.shape[1] - 1); gy = min(max(gy, 0), LF.shape[0] - 1)
    ok = water if want_water else LF
    if ok[gy, gx]: return gy, gx
    for r in range(1, 60):
        y0, y1, x0, x1 = max(0, gy - r), gy + r + 1, max(0, gx - r), gx + r + 1
        ys, xs = np.nonzero(ok[y0:y1, x0:x1])
        if len(xs):
            k = np.argmin((xs + x0 - gx) ** 2 + (ys + y0 - gy) ** 2)
            return ys[k] + y0, xs[k] + x0
    return gy, gx

def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = np.array(pts[0], float), np.array(pts[-1], float)
    d = b - a; n = np.hypot(*d) or 1.0
    dist = [abs(d[0] * (p[1] - a[1]) - d[1] * (p[0] - a[0])) / n for p in pts[1:-1]]
    i = int(np.argmax(dist)) + 1
    if dist[i - 1] > tol: return dp(pts[:i + 1], tol)[:-1] + dp(pts[i:], tol)
    return [pts[0], pts[-1]]

def route(a, b, mode):
    """polyline in map px from a to b (map px) by mode"""
    if mode == 'dragon' or mode is None:
        (x1, y1), (x2, y2) = a, b
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2; dx, dy = x2 - x1, y2 - y1
        bow = 0.12
        cx, cy = mx - dy * bow, my + dx * bow
        return [((1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2, (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2) for t in np.linspace(0, 1, 24)]
    key = 'ship' if mode == 'ship' else ('river' if mode == 'river' else 'foot')
    c = COSTS[key]
    s = snap(*a, key == 'ship'); e = snap(*b, key == 'ship')
    m = MCP_Geometric(c)
    m.find_costs([s], [e])
    path = m.traceback(e)
    pts = dp([(p[1], p[0]) for p in path], 1.2)
    out = [a] + [(x * F + F / 2, y * F + F / 2) for x, y in pts] + [b]
    return out

# ------------------------------------------------------------------ drawing
MODE_STYLE = {  # colour, width, dash, gap
    'foot': ((150, 25, 25), 3, 3, 5),
    'horse': ((120, 60, 15), 3, 12, 6),
    'sledge': ((120, 60, 15), 3, 12, 6),
    'ship': ((25, 55, 140), 3, 16, 8),
    'river': ((25, 55, 140), 3, 16, 8),
    'dragon': ((125, 40, 165), 4, 4, 6),
}
ENC_COL = {'fight': (200, 30, 30), 'ally': (30, 140, 60), 'wonder': (230, 175, 20), 'loss': (30, 30, 30)}

def dashed(d, pts, col, w, dash, gap):
    carry = 0.0; on = True; seg_left = dash
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        L = math.hypot(x2 - x1, y2 - y1); t = 0.0
        while t < L:
            step = min(seg_left, L - t)
            if on:
                d.line([(x1 + (x2 - x1) * t / L, y1 + (y2 - y1) * t / L), (x1 + (x2 - x1) * (t + step) / L, y1 + (y2 - y1) * (t + step) / L)], fill=col, width=w)
            t += step; seg_left -= step
            if seg_left <= 1e-6:
                on = not on; seg_left = dash if on else gap

def arrow(d, pts, col):
    L = [math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(pts, pts[1:])]
    tot = sum(L)
    if tot < 40: return
    half = tot / 2
    for (a, b), l in zip(zip(pts, pts[1:]), L):
        if half <= l and l > 0:
            t = half / l; x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
            ang = math.atan2(b[1] - a[1], b[0] - a[0]); s = 9
            p1 = (x + s * math.cos(ang), y + s * math.sin(ang))
            p2 = (x + s * math.cos(ang + 2.5), y + s * math.sin(ang + 2.5))
            p3 = (x + s * math.cos(ang - 2.5), y + s * math.sin(ang - 2.5))
            d.polygon([p1, p2, p3], fill=col, outline=(255, 255, 255))
            return
        half -= l

def symbol(d, x, y, kind, r=7):
    col = ENC_COL[kind]
    if kind == 'fight':
        d.rectangle([x - r, y - r, x + r, y + r], fill=(255, 255, 255), outline=col, width=2)
        d.line([x - r + 3, y - r + 3, x + r - 3, y + r - 3], fill=col, width=3); d.line([x - r + 3, y + r - 3, x + r - 3, y - r + 3], fill=col, width=3)
    elif kind == 'ally':
        d.ellipse([x - r, y - r, x + r, y + r], fill=col, outline=(255, 255, 255), width=2)
    elif kind == 'wonder':
        pts = []
        for i in range(10):
            rr = r + 2 if i % 2 == 0 else (r + 2) * 0.45
            a = -math.pi / 2 + i * math.pi / 5; pts.append((x + rr * math.cos(a), y + rr * math.sin(a)))
        d.polygon(pts, fill=col, outline=(90, 60, 0))
    else:
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255), outline=col, width=2)
        d.line([x, y - r + 2, x, y + r - 2], fill=col, width=3); d.line([x - r + 3, y - 2, x + r - 3, y - 2], fill=col, width=3)

class Placer:
    def __init__(self, w, h):
        self.boxes = []; self.w, self.h = w, h; self.misses = []
    def free(self, b):
        x0, y0, x1, y1 = b
        if x0 < 2 or y0 < 40 or x1 > self.w - 2 or y1 > self.h - 2: return False
        return all(x1 < c[0] or x0 > c[2] or y1 < c[1] or y0 > c[3] for c in self.boxes)
    def block(self, b): self.boxes.append(b)
    def place(self, x, y, tw, th, text):
        for r in (12, 20, 30, 44, 60, 80, 104, 132, 165, 200):
            for k in range(16):
                a = k * math.pi / 8
                ox, oy = x + r * math.cos(a), y + r * math.sin(a)
                bx0 = ox if math.cos(a) > 0.3 else (ox - tw if math.cos(a) < -0.3 else ox - tw / 2)
                by0 = oy if math.sin(a) > 0.3 else (oy - th if math.sin(a) < -0.3 else oy - th / 2)
                b = (bx0 - 2, by0 - 1, bx0 + tw + 2, by0 + th + 1)
                if self.free(b):
                    self.block(b); return (bx0, by0), (ox, oy), r
        self.misses.append(text)
        return None

def render(book, crop, scale, show_labels_in=None, frames=(), title=None, bar=False):
    x0, y0, x1, y1 = crop
    sub = BASE[y0:y1, x0:x1]
    im = Image.fromarray(sub).resize((int((x1 - x0) * scale), int((y1 - y0) * scale)), Image.LANCZOS).convert('RGB')
    d = ImageDraw.Draw(im)
    V = lambda x, y: ((x - x0) * scale, (y - y0) * scale)
    inside = lambda x, y: x0 <= x < x1 and y0 <= y < y1
    P = Placer(im.width, im.height)
    if bar: P.block((0, im.height - 56, 300, im.height))
    fs = 15 if scale < 0.9 else 16
    FN, FB, FI = font(fs), font(fs, bold=True), font(fs - 1, italic=True)
    for name, X, Y in SEAS:
        if not inside(X, Y): continue
        vx, vy = V(X, Y); tw = d.textlength(name, font=FI)
        b = (vx - tw / 2, vy - 9, vx + tw / 2, vy + 9)
        if P.free(b):
            d.text((vx, vy), name, font=FI, fill=(40, 80, 150), anchor='mm'); P.block(b)
    # routes
    st = book['stops']
    legs = []
    for i in range(len(st) - 1):
        k, ch, name, x, y, days, mode, wps, ap = st[i]
        nx, ny = st[i + 1][3], st[i + 1][4]
        if not mode: continue
        pts = [(x, y)] + list(wps) + [(nx, ny)]
        line = []
        for a, b in zip(pts, pts[1:]):
            seg = route(a, b, mode)
            line += seg if not line else seg[1:]
        legs.append((mode, line))
    for mode, line in legs:
        col, w, da, ga = MODE_STYLE[mode]
        vl = [V(*p) for p in line]
        w2 = max(2, int(w * min(1.3, scale * 1.5)))
        dashed(d, vl, (255, 255, 255), w2 + 3, da, ga)
        dashed(d, vl, col, w2, da, ga)
    for mode, line in legs:
        arrow(d, [V(*p) for p in line], MODE_STYLE[mode][0])
    # mentioned places
    labels = []
    for name, X, Y in book['mentioned']:
        if not inside(X, Y): continue
        vx, vy = V(X, Y)
        d.ellipse([vx - 3, vy - 3, vx + 3, vy + 3], fill=(120, 120, 120), outline=(255, 255, 255)); P.block((vx - 4, vy - 4, vx + 4, vy + 4))
        labels.append((3, vx, vy, name, FI, (95, 95, 95)))
    # stops: one circle per place; numbers joined where a place is revisited
    groups = {}
    for n, s in enumerate(st, 1):
        groups.setdefault((s[3], s[4]), []).append((n, s))
    stop_pos = []
    for (X, Y), items in groups.items():
        if not inside(X, Y): continue
        vx, vy = V(X, Y)
        num = ','.join(str(n) for n, _ in items)
        tw = d.textlength(num, font=font(12, bold=True)); r = max(9, tw / 2 + 4)
        d.ellipse([vx - r, vy - 9, vx + r, vy + 9], fill=(255, 255, 255), outline=(20, 20, 20), width=2)
        d.text((vx, vy), num, font=font(12, bold=True), fill=(0, 0, 0), anchor='mm')
        P.block((vx - r - 1, vy - 10, vx + r + 1, vy + 10)); stop_pos.append((vx, vy))
        chs = []
        for n, s in items:
            for c in s[1].split(', '):
                if c not in chs: chs.append(c)
        labels.append((0, vx, vy, '%s (ch %s)' % (items[0][1][2], ', '.join(chs)), FB, (15, 15, 15)))
    # encounters: fanned round their point
    eg = {}
    for e in book['enc']:
        eg.setdefault((e[3], e[4]), []).append(e)
    for (X, Y), es in eg.items():
        if not inside(X, Y): continue
        vx, vy = V(X, Y)
        for j, (ch, kind, lab, _, _) in enumerate(es):
            a = -math.pi / 2 + (j - (len(es) - 1) / 2) * 0.75 + 0.9
            sx, sy = vx + 22 * math.cos(a), vy + 22 * math.sin(a)
            d.line([vx, vy, sx, sy], fill=(80, 80, 80), width=1)
            symbol(d, sx, sy, kind); P.block((sx - 9, sy - 9, sx + 9, sy + 9))
            labels.append((1, sx, sy, lab, FN, (25, 25, 25)))
    # region names, placed where they clear the stops and symbols
    subr = rmap[y0:y1:8, x0:x1:8]
    for i, r in enumerate(R.REGIONS, 1):
        if r in ('edge',): continue
        m = subr == i
        if m.sum() < 40: continue
        lab, n = ndi.label(m); big = np.argmax(ndi.sum(m, lab, range(1, n + 1))) + 1
        dt = ndi.distance_transform_edt(np.pad(lab == big, 1))[1:-1, 1:-1]
        f = font(max(18, int(30 * min(1.2, scale * 1.6))), bold=True); t = R.NAMES[r].upper()
        tw = d.textlength(t, font=f); col = tuple(int(c * 0.55) for c in R.COL[r])
        for _ in range(12):
            yy, xx = np.unravel_index(np.argmax(dt), dt.shape)
            if dt[yy, xx] <= 0: break
            X, Y = (xx * 8) * scale, (yy * 8) * scale
            b = (X - tw / 2, Y - 15, X + tw / 2, Y + 15)
            if P.free(b):
                d.text((X, Y), t, font=f, fill=col, anchor='mm', stroke_width=2, stroke_fill=(250, 248, 240)); P.block(b); break
            dt[max(0, yy - 6):yy + 7, max(0, xx - 6):xx + 7] = 0
    # realm names of the newest ownership, small and light, placed last
    fr = font(12 if scale < 0.9 else 13, italic=True)
    for k, i in RIDX.items():
        nm = realm_name(k)
        if not nm: continue
        X, Y, area = RPTS[i]
        if area * 16 * scale * scale < 1800 or not inside(X, Y): continue
        labels.append((5, (X - x0) * scale, (Y - y0) * scale, nm, fr, (105, 95, 80)))
    # labels, stops first
    framed = [f for f in frames]
    for pri, lx, ly, text, f, col in sorted(labels, key=lambda t: t[0]):
        if show_labels_in is not None and any(fx0 <= lx <= fx1 and fy0 <= ly <= fy1 for fx0, fy0, fx1, fy1, _ in framed):
            continue
        tw = d.textlength(text, font=f); th = f.size + 3
        if pri == 5:
            b_ = (lx - tw / 2 - 2, ly - th / 2, lx + tw / 2 + 2, ly + th / 2)
            if P.free(b_):
                P.block(b_); d.text((lx, ly), text, font=f, fill=col, anchor='mm', stroke_width=2, stroke_fill=(250, 248, 240))
            continue
        res = P.place(lx, ly, tw, th, text)
        if not res: continue
        (bx, by), (ox, oy), r = res
        if r > 14: d.line([lx, ly, ox, oy], fill=(90, 90, 90), width=1)
        d.text((bx, by), text, font=f, fill=col, stroke_width=2, stroke_fill=(255, 255, 255))
    for fx0, fy0, fx1, fy1, letter in framed:
        d.rectangle([fx0, fy0, fx1, fy1], outline=(20, 20, 20), width=2)
        d.rectangle([fx0, fy0, fx0 + 22, fy0 + 22], fill=(20, 20, 20)); d.text((fx0 + 11, fy0 + 11), letter, font=font(15, bold=True), fill=(255, 255, 255), anchor='mm')
    if title:
        d.rectangle([0, 0, im.width, 34], fill=(250, 248, 242)); d.text((10, 7), title, font=font(19, bold=True), fill=(0, 0, 0))
    return im, P.misses

def scalebar(d, x, y, scale):
    for km in (1000, 500, 200, 100):
        px = km / KM * scale
        if px < 260: break
    d.rectangle([x - 6, y - 22, x + px + 70, y + 14], fill=(255, 255, 255), outline=(60, 60, 60))
    d.rectangle([x, y, x + px, y + 6], fill=(0, 0, 0))
    d.rectangle([x + px / 2, y, x + px, y + 6], fill=(255, 255, 255), outline=(0, 0, 0))
    d.text((x, y - 18), '0', font=font(13), fill=(0, 0, 0)); d.text((x + px, y - 18), '%d km' % km, font=font(13), fill=(0, 0, 0))
    d.text((x + px + 8, y - 4), '3.3 km a pixel', font=font(11), fill=(60, 60, 60))

def legend(im, x, y):
    d = ImageDraw.Draw(im)
    rows = [('line', 'foot', 'On foot'), ('line', 'horse', 'Horse, cart or sledge'), ('line', 'ship', 'Ship, canoe or riverboat'),
            ('line', 'dragon', 'On the dragon'), ('stop', None, 'Stop, numbered in order (chapters in its label)'),
            ('enc', 'fight', 'Fight, ambush or ordeal'), ('enc', 'ally', 'Meeting or ally won'), ('enc', 'wonder', 'Wonder or vision'),
            ('enc', 'loss', 'Loss or death'), ('dot', None, 'Named in the book, not visited'), ('realm', None, 'Realm (newest ownership)'), ('wall', None, 'The Great Wall'),
            ('river', None, 'Rivers')]
    h = 24 * len(rows) + 14
    d.rectangle([x, y, x + 400, y + h], fill=(255, 255, 255), outline=(40, 40, 40))
    yy = y + 10
    for kind, k, t in rows:
        if kind == 'line':
            col, w, da, ga = MODE_STYLE[k]; dashed(d, [(x + 12, yy + 8), (x + 62, yy + 8)], col, w, da, ga)
        elif kind == 'stop':
            d.ellipse([x + 28, yy - 1, x + 46, yy + 17], fill=(255, 255, 255), outline=(0, 0, 0), width=2); d.text((x + 37, yy + 8), '1', font=font(12, bold=True), fill=(0, 0, 0), anchor='mm')
        elif kind == 'enc':
            symbol(d, x + 37, yy + 8, k)
        elif kind == 'dot':
            d.ellipse([x + 34, yy + 5, x + 40, yy + 11], fill=(120, 120, 120))
        elif kind == 'realm':
            d.text((x + 37, yy + 8), 'Aenor', font=font(12, italic=True), fill=(105, 95, 80), anchor='mm')
        elif kind == 'wall':
            d.line([x + 12, yy + 8, x + 62, yy + 8], fill=(200, 40, 40), width=4)
        else:
            d.line([x + 12, yy + 8, x + 62, yy + 8], fill=(85, 130, 205), width=2)
        d.text((x + 72, yy), t, font=font(14), fill=(0, 0, 0)); yy += 24
    return h

def make(key, book):
    cx0, cy0, cx1, cy1 = book['crop']; sc = book['scale']
    frames = []
    for i, (t, (a, b, c, e), s) in enumerate(book['insets']):
        frames.append(((a - cx0) * sc, (b - cy0) * sc, (c - cx0) * sc, (e - cy0) * sc, 'ABCDEFG'[i]))
    main, miss = render(book, book['crop'], sc, show_labels_in=True, frames=frames, title=book['title'])
    insets = []
    for i, (t, cr, s) in enumerate(book['insets']):
        im, m2 = render(book, cr, s, title='%s  %s' % ('ABCDEFG'[i], t), bar=True)
        dd = ImageDraw.Draw(im); scalebar(dd, 14, im.height - 22, s)
        insets.append(im); miss += m2
    # compose: main, legend on the right, insets below in rows
    lw = 420
    width = max(main.width + lw, 1200)
    rows, row, rw = [], [], 0
    for im in insets:
        if row and rw + im.width + 10 > width:
            rows.append(row); row, rw = [], 0
        row.append(im); rw += im.width + 10
    if row: rows.append(row)
    height = main.height + sum(max(i.height for i in r) + 10 for r in rows) + 10
    out = Image.new('RGB', (width, height), (250, 248, 242))
    out.paste(main, (0, 0))
    d = ImageDraw.Draw(out)
    lh = legend(out, main.width + 10, 50)
    scalebar(d, main.width + 20, 50 + lh + 40, sc)
    import textwrap
    note = '\n'.join(textwrap.fill(t, 52) for t in ('Lettered frames: insets below.', 'Regions by answer 133.', 'Terrain: %s.' % TERRAIN,
                                                    'Realms: %s.' % OWNERSHIP, 'Routes follow land and sea.'))
    d.text((main.width + 10, 50 + lh + 70), note,
           font=font(13), fill=(40, 40, 40))
    y = main.height + 10
    for r in rows:
        x = 0
        for im in r:
            out.paste(im, (x, y)); d.rectangle([x, y, x + im.width - 1, y + im.height - 1], outline=(30, 30, 30), width=2); x += im.width + 10
        y += max(i.height for i in r) + 10
    path = os.path.join(HERE, key + '.png')
    out.save(path, optimize=True)
    return path, out.size, miss

def readme():
    L = ['# Einar\'s journeys, book by book', '',
         'Made by `make_maps.py` from `journeys.py` on the newest world map, read at render time (sources below). Stops are numbered in the order Einar reaches them; a place he comes back to keeps one circle with both numbers. Days are the days to the next stop as the chapters or the outline give them (Book Three\'s are the outline\'s estimates). Places marked *approx.* are the novel\'s own and are set by the chapters\' directions, not by a state on the map. The state is the map state the point falls in.', '',
         '**Sources, read at render time** (`make_maps.py`; fingerprints in `sources.json`): the newest world through `tools/world/current_world.py`, today the root `%s` (provinces, definition, heightmap, rivers, adjacencies and history/states: %s); realm borders and names from the newest ownership through the same pointer, today `%s`, with each realm\'s region from `tools/content/data/world/roster.json` (answer 133); seas from `tools/content/data/geography/aoaz.json` under `name_table.json`\'s current names; state names from `localisation/replace/world_l_english.yml`. `python make_maps.py --check` fails, naming the source, when any of them is newer than the maps or has changed since they were drawn; `python make_maps.py --auto` re-renders only then. When the map lane moves the pointer (the owner\'s relief V6 or V7), the check sees it and `--auto` redraws.' % (MAP_ROOT.replace('\\', '/'), TERRAIN, OWNERSHIP), '',
         'Book Two follows its re-plan of 22 November (after the Gates: Selen, then Parim, then south to Mirolon; Gektor in Braghratz and Lumorniel in Gaelyariel, the core of the Magical Lands), and is written to it. Books Three and Four follow the four-book outline (answer 175): Book Three ends with the host before the Waste, Book Four with the crown.', '']
    for key, b in J.BOOKS:
        L += ['## ' + b['title'], '', '![%s](%s.png)' % (key, key), '', '| No. | Chapters | Place | State | Days to next | Way to next |', '| ---: | --- | --- | --- | ---: | --- |']
        for n, s in enumerate(b['stops'], 1):
            k, ch, name, x, y, days, mode, wps, ap = s
            L.append('| %d | %s | %s%s | %s | %s | %s |' % (n, ch, name, ' *(approx.)*' if ap else '', state_at(x, y), days if mode else '', {'foot': 'on foot', 'horse': 'horse', 'sledge': 'sledge', 'ship': 'ship or canoe', 'river': 'riverboat', 'dragon': 'dragon', None: 'end'}[mode]))
        L += ['', '| Chapter | Kind | Encounter | State |', '| ---: | --- | --- | --- |']
        for ch, kind, lab, x, y in b['enc']:
            L.append('| %s | %s | %s | %s |' % (ch, {'fight': 'fight, ambush or ordeal', 'ally': 'meeting or ally', 'wonder': 'wonder or vision', 'loss': 'loss or death'}[kind], lab.split(' ', 2)[2] if lab.startswith('ch ') else lab, state_at(x, y)))
        L += ['', 'Named, not visited: ' + ', '.join(m[0] for m in b['mentioned']) + '.', '']
    L += ['## Einar\'s dated itinerary, Books One and Two', '',
          'The novel\'s own calendar (the lead\'s ruling of 22 November: the novel leads, the game\'s Einar watch follows), year.month.day in the game\'s reckoning. Fixed game dates it fits: the Waking\'s stage 1 (floor 1749.2.1) falls at the winter moot at Kaerila, where the clans first hear of him; the broken truce at the Grey Ford (floor 1750.4.1); Volgan retaking Mirolon in 1755, after Einar leaves it; the Return (floor 1757.3.1) is Book Five\'s.', '']
    for key, b in J.BOOKS[:2]:
        L += ['### ' + b['title'].split(' (')[0], '', '| No. | Place | State | Arrives | Leaves |', '| ---: | --- | --- | --- | --- |']
        for n, s_ in enumerate(b['stops'], 1):
            a_, l_ = J.DATES[key].get(s_[0], ('', ''))
            L.append('| %d | %s | %s | %s | %s |' % (n, s_[2], state_at(s_[3], s_[4]), a_, l_))
        L.append('')
    io.open(os.path.join(HERE, 'README.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(L))

if __name__ == '__main__':
    which = sys.argv[1:] or [k for k, _ in J.BOOKS]
    for key, b in J.BOOKS:
        if key in which:
            p, size, miss = make(key, b)
            print(p, size, 'unplaced labels:', len(miss), miss[:8])
    readme(); write_manifest(); print('README.md, sources.json')

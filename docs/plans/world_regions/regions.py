"""World regions: today's and proposed (worker 6, 22 November 2026; README.md beside this file). Read-only on the mod.
A realm's region is `region` in tools/content/data/world/roster.json (realms[]); a state's region is its owner's. The proposal is
proposal.json beside this file: {"realms": {TAG: region}, "states": {state id: region}} overriding today's (states win over realms).
python regions.py cent             -> WORK/cent.json, each state's centre, size, owner (propose.py reads it)
python regions.py today            -> WORK/today.png, the map of today's regions with realm names
python regions.py compare [opt]    -> pictures/today_vs_proposal.jpg (and pictures/south_east_<opt>.jpg with an option file)
WORK is SCALE_WORK or this folder's .work (never committed), in a subfolder named by the world's fingerprint, so arrays cached from one
terrain never reach a picture of another. The map, the states and the rivers come from the newest world (tools/world/current_world.py),
never the mod's own map/, and every picture's title names that terrain."""
import os, sys, re, glob, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'world'))
from current_world import world_path, world_label, world_fingerprint, world_holders, holders_label  # the newest world map and realm ownership
def _states_hash():
    import hashlib
    h = hashlib.sha256()
    for f in sorted(glob.glob(str(world_path('history/states') / '*.txt'))): h.update(open(f, 'rb').read())
    return h.hexdigest()[:8]
# the cache follows the world's map and its states (a province moved between states changes the state map, not the map's fingerprint);
# owners are read fresh every run, so a new holders candidate needs no new cache
WORK = os.path.join(os.environ.get('SCALE_WORK', os.path.join(HERE, '.work')), f'world_{world_fingerprint()}_{_states_hash()}'); os.makedirs(WORK, exist_ok=True)
FONT = lambda n: ImageFont.truetype(r'C:/Windows/Fonts/arial.ttf', n)
FONTB = lambda n: ImageFont.truetype(r'C:/Windows/Fonts/arialbd.ttf', n)

REGIONS = ['cold_lands', 'west_lands', 'tritons_islands', 'north_lands', 'dark_lands', 'middle_lands', 'magical_lands', 'ember_lands',
           'lands_of_the_sun', 'islands_of_the_south', 'south_lands', 'east_lands', 'zols_mistake', 'edge']
NAMES = {'cold_lands': 'Cold Lands', 'west_lands': 'West Lands', 'tritons_islands': "Maelwen's Isles", 'north_lands': 'North Lands',
         'dark_lands': 'Dark Lands', 'middle_lands': 'Middle Lands', 'magical_lands': 'Magical Lands', 'ember_lands': 'Ember Lands',
         'lands_of_the_sun': 'Lands of the Sun', 'islands_of_the_south': 'Islands of the South', 'south_lands': 'South Lands',
         'east_lands': 'East Lands', 'zols_mistake': 'Dead Lands', 'edge': 'Edge cliffs (no land)'}
COL = {'cold_lands': (120, 170, 215), 'west_lands': (45, 105, 170), 'tritons_islands': (40, 185, 195), 'north_lands': (110, 175, 140),
       'dark_lands': (125, 55, 55), 'middle_lands': (70, 160, 70), 'magical_lands': (155, 95, 200), 'ember_lands': (215, 75, 40),
       'lands_of_the_sun': (245, 205, 70), 'islands_of_the_south': (235, 115, 160), 'south_lands': (215, 165, 95),
       'east_lands': (225, 130, 50), 'zols_mistake': (80, 80, 90), 'edge': (235, 235, 235), None: (170, 170, 170)}

def cached(name, fn):
    p = os.path.join(WORK, name)
    if os.path.exists(p): return np.load(p)
    a = fn(); np.save(p, a); return a

IMPASSABLE = set()   # impassable states (the Wall's and the ranges' blocks), filled by load()
def load():
    defs = {}
    for ln in open(world_path('map/definition.csv'), encoding='utf-8', errors='replace'):
        f = ln.rstrip('\r\n').split(';')
        if len(f) >= 8 and f[0].isdigit(): defs[int(f[0])] = ((int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3]), f[4])
    def ids_():
        prov = np.asarray(Image.open(world_path('map/provinces.bmp')).convert('RGB')).astype(np.int32)
        key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
        c2i = {c: i for i, (c, t) in defs.items()}
        uk, inv = np.unique(key, return_inverse=True)
        return np.array([c2i.get(int(k), -1) for k in uk], np.int32)[inv].reshape(key.shape)
    ids = cached('ids.npy', ids_)
    p2s, sprov = {}, {}
    for f in glob.glob(str(world_path('history/states') / '*.txt')):
        t = open(f, encoding='utf-8-sig', errors='replace').read()
        m = re.search(r'\bid\s*=\s*(\d+)', t)
        if not m: continue
        s = int(m.group(1)); pm = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
        sprov[s] = [int(p) for p in (pm.group(1).split() if pm else [])]
        for p in sprov[s]: p2s[p] = s
        if re.search(r'\bimpassable\s*=\s*yes', t): IMPASSABLE.add(s)
    # Who holds each state: the newest realm ownership the pointer names (current_world.world_holders(), the roster lane's newest
    # candidate), keyed by roster v2 realm key; each realm's land from roster v2 (docs/world/roster/roster_v2.json `land`). Never the
    # world root's history/states owners, which are still today's roster (owner answer 154: the old 28-state Kingson drew its label
    # west of the Wall). A wild state has no owner and no region. history/states above gives the provinces and the impassable flags only.
    owner, realm = newest_holders()
    return defs, ids, p2s, owner, sprov, realm

ROSTER_V2 = os.path.join(ROOT, 'docs', 'world', 'roster', 'roster_v2.json')
# roster v2's land keys that these pictures name otherwise (Maelwen's Isles were Triton's Islands; Umbravel is the Dead Lands)
LAND_KEY = {'maelwens_isles': 'tritons_islands', 'umbravel': 'zols_mistake'}
def newest_holders():
    """owner {state id: realm key} from current_world.world_holders() and realm {key: {name, region}} from roster v2 (the region
    is the realm's land)."""
    v2 = {r['key']: r for r in json.load(open(ROSTER_V2, encoding='utf-8'))['realms']}
    owner = {s: k for s, k in world_holders().items() if k in v2}
    realm = {k: dict(name=v2[k]['name'], region=LAND_KEY.get(v2[k]['land'], v2[k]['land']))
             for k in set(owner.values())}
    return owner, realm

def state_map(ids, p2s, defs):
    lut = np.zeros(int(ids.max()) + 2, np.int32)
    for p, s in p2s.items():
        if p < len(lut) and defs.get(p, (0, ''))[1] == 'land': lut[p] = s
    return np.where(ids >= 0, lut[np.clip(ids, 0, None)], 0)

def region_of_states(owner, realm, proposal=None):
    out = {}
    for s, t in owner.items():
        r = realm.get(t, {}).get('region')
        if proposal:
            r = proposal.get('realms', {}).get(t, r)
            r = proposal.get('states', {}).get(str(s), r)
        out[s] = r
    return out

def relief():
    def f():
        h = np.asarray(Image.open(world_path('map/heightmap.bmp')).convert('L')).astype(np.float32)
        h = ndi.gaussian_filter(h, 1.2); gy, gx = np.gradient(h)
        return np.clip(0.72 + (gx - gy) * 0.05, 0.35, 1.1).astype(np.float32)
    return cached('shade.npy', f)

def rivers():
    def f():
        rv = np.asarray(Image.open(world_path('map/rivers.bmp')))
        return (rv < 254) if rv.ndim == 2 else np.zeros(rv.shape[:2], bool)
    return cached('rivers.npy', f)

def wall_pairs():
    pairs = []
    for ln in open(world_path('map/adjacencies.csv'), encoding='utf-8', errors='replace'):
        f = ln.rstrip('\r\n').split(';')
        if len(f) >= 9 and f[0].isdigit() and 'Wall' in ln: pairs.append((int(f[0]), int(f[1])))
    return pairs

def wall_mask(ids):
    def f():
        pk = set(a * 100000 + b for a, b in wall_pairs()) | set(b * 100000 + a for a, b in wall_pairs())
        pk = np.array(sorted(pk), np.int64); m = np.zeros(ids.shape, bool)
        for a_, b_, sl in ((ids[:, :-1], ids[:, 1:], (slice(None), slice(1, None))), (ids[:-1], ids[1:], (slice(1, None), slice(None)))):
            k = a_.astype(np.int64) * 100000 + b_.astype(np.int64)
            hit = (a_ != b_) & np.isin(k, pk); m[sl] |= hit
        return m
    return cached('wall.npy', f)

def render(ids, smap, sreg, realm, owner, shade, rv, scale=0.5, labels=True, title=None, focus=None, region_labels=False, lines=()):
    H, W = ids.shape
    regs = [None] + REGIONS
    lut = np.zeros(int(smap.max()) + 1, np.int32)
    for s, r in sreg.items():
        if s < len(lut): lut[s] = regs.index(r) if r in regs else 0
    rmap = np.where(smap > 0, lut[smap], -1)
    if focus:
        y0, y1, x0, x1 = focus
    else:
        y0, y1, x0, x1 = 0, H, 0, W
    sub = rmap[y0:y1, x0:x1]; sh = shade[y0:y1, x0:x1]
    pal = np.array([COL[None]] + [COL[r] for r in REGIONS], np.float32)
    img = np.zeros(sub.shape + (3,), np.float32); img[:] = (205, 222, 235)
    land = sub >= 0
    img[land] = pal[sub[land]] * sh[land][:, None]
    # realm borders (thin), region borders (thick)
    tm = np.zeros(int(smap.max()) + 1, np.int32); tags = sorted(set(owner.values()))
    for s, t in owner.items():
        if s < len(tm): tm[s] = tags.index(t) + 1
    om = np.where(smap[y0:y1, x0:x1] > 0, tm[smap[y0:y1, x0:x1]], 0)
    re_ = np.zeros(sub.shape, bool); re_[:, 1:] |= om[:, 1:] != om[:, :-1]; re_[1:] |= om[1:] != om[:-1]
    re_ &= land
    img[re_] = img[re_] * 0.55
    rg = np.zeros(sub.shape, bool); rg[:, 1:] |= (sub[:, 1:] != sub[:, :-1]); rg[1:] |= (sub[1:] != sub[:-1])
    rg &= land | np.roll(land, 1, 0) | np.roll(land, 1, 1)
    rg = ndi.binary_dilation(rg, iterations=max(1, int(1.5 / scale)))
    img[rg & land] = (15, 15, 15)
    coast = land & ~ndi.binary_erosion(land); img[coast] = img[coast] * 0.5
    # impassable states hatched dark
    im_lut = np.zeros(int(smap.max()) + 1, bool)
    for s in IMPASSABLE:
        if s < len(im_lut): im_lut[s] = True
    imp = im_lut[smap[y0:y1, x0:x1]] & land
    gy, gx = np.mgrid[y0:y1, x0:x1]; hatch = ((gx + gy) % 10) < 3
    img[imp & hatch] = img[imp & hatch] * 0.35
    rr = rv[y0:y1, x0:x1] & land; img[rr] = (40, 90, 200)
    # the Great Wall: borders between the provinces of its impassable rows (adjacencies.csv), drawn red
    wl = wall_mask(ids)[y0:y1, x0:x1]
    img[ndi.binary_dilation(wl, iterations=max(1, int(1.0 / scale)))] = (220, 30, 30)
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).resize((int((x1 - x0) * scale), int((y1 - y0) * scale)), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    if labels:
        # realm names at each realm's land centre (deepest point), regions in capitals at their deepest point
        for t in tags:
            m = (om == tags.index(t) + 1)
            if m.sum() < 400: continue
            dt = ndi.distance_transform_edt(np.pad(m[::2, ::2], 1))[1:-1, 1:-1]; yy, xx = np.unravel_index(np.argmax(dt), dt.shape)
            nm = realm.get(t, {}).get('name', t)
            d.text((xx * 2 * scale, yy * 2 * scale), nm, fill=(0, 0, 0), font=FONT(max(9, int(20 * scale))), anchor='mm', stroke_width=1, stroke_fill=(255, 255, 255))
    for pts, col, w in lines:
        d.line([((x - x0) * scale, (y - y0) * scale) for x, y in pts], fill=col, width=w)
    if region_labels:
        for i, r in enumerate(REGIONS, 1):
            if r == 'edge': continue
            m = sub[::4, ::4] == i
            if m.sum() < 30: continue
            lab_, n_ = ndi.label(m); big = np.argmax(ndi.sum(m, lab_, range(1, n_ + 1))) + 1
            dt = ndi.distance_transform_edt(np.pad(lab_ == big, 1))[1:-1, 1:-1]; yy, xx = np.unravel_index(np.argmax(dt), dt.shape)
            d.text((xx * 4 * scale, yy * 4 * scale), NAMES[r], fill=(0, 0, 0), font=FONTB(max(12, int(44 * scale))), anchor='mm', stroke_width=3, stroke_fill=(255, 255, 255))
    if title:
        d.rectangle([0, 0, im.width, 72], fill=(250, 248, 242)); d.text((10, 6), title, fill=(0, 0, 0), font=FONTB(20))
        d.text((10, 32), f'Terrain: {world_label()}', fill=(60, 60, 60), font=FONT(14))
        d.text((10, 50), f'Realms: {holders_label()}', fill=(60, 60, 60), font=FONT(14))
    return im, rmap

def legend(im, regs_present, x=10, y=None):
    d = ImageDraw.Draw(im); y = im.height - 24 * len(regs_present) - 10 if y is None else y
    d.rectangle([x - 4, y - 4, x + 220, y + 24 * len(regs_present) + 2], fill=(250, 248, 242))
    for r in regs_present:
        d.rectangle([x, y, x + 18, y + 16], fill=COL[r], outline=(0, 0, 0)); d.text((x + 26, y), NAMES[r], fill=(0, 0, 0), font=FONT(15)); y += 24

def centres(smap, owner):
    """WORK/cent.json: each state's land pixels, centre, owner and impassable flag"""
    n = int(smap.max()) + 1
    cnt = np.bincount(smap.ravel(), minlength=n); yy, xx = np.indices(smap.shape)
    sx = np.bincount(smap.ravel(), weights=xx.ravel(), minlength=n); sy = np.bincount(smap.ravel(), weights=yy.ravel(), minlength=n)
    states = {s: dict(px=int(cnt[s]), x=round(sx[s] / cnt[s]), y=round(sy[s] / cnt[s]), owner=owner.get(s), imp=s in IMPASSABLE)
              for s in range(1, n) if cnt[s]}
    json.dump(dict(states=states), open(os.path.join(WORK, 'cent.json'), 'w'))

if __name__ == '__main__':
    defs, ids, p2s, owner, sprov, realm = load()
    smap = cached('smap.npy', lambda: state_map(ids, p2s, defs))
    if sys.argv[1] == 'cent':
        centres(smap, owner); print('cent.json')
    shade, rv = relief(), rivers()
    if sys.argv[1] == 'today':
        sc = float(sys.argv[2]) if len(sys.argv) > 2 else 0.5
        fo = tuple(int(v) for v in sys.argv[3].split(',')) if len(sys.argv) > 3 else None
        im, _ = render(ids, smap, region_of_states(owner, realm), realm, owner, shade, rv, scale=sc, focus=fo)
        im.save(os.path.join(WORK, 'today.png' if not fo else 'today_%s.png' % sys.argv[3].replace(',', '_')))
        print(im.size)

"""Write A (K212): the Long Ice as water, the coasts' walls eased, and the terrain the game uses set to the terrain drawn.
python wa_build.py OUTDIR      (reads the mod's live map; writes OUTDIR/map/* planned rasters and OUTDIR/calls/*.json)

1. The Long Ice (docs: the notes' k212/part1_long_ice.md): li_plan.py's water along the drawn river, tapering at its west end,
   necks at the crossings. Here also:
   - the water starts at the first neck (x 775): west of it the river stays a river;
   - a province with a victory point keeps its land: the water through it narrows to a channel of CHANNEL px;
   - each water segment is one lake province. A segment takes the id of a province the water swallows inside it; segments
     with none take the ids of swallowed provinces left over elsewhere (an id is a label; its old land goes to neighbours);
   - every province the water cuts keeps its largest piece; other pieces and the old land of reused ids go to the
     neighbouring land province with the longest shared edge (grown in from the neighbours);
   - heightmap: li_plan's bed and eased banks; terrain: index 14 (lakes) on the water; rivers: the Long Ice's own line removed
     inside the water and the necks, and any river piece then left without a source removed.
2. Walls at the water, over the whole map (heightmap only): land within REACH px of the sea stands no higher than the sea line
   plus SLOPE per px of distance; the land keeps its own small relief. The Long Ice's band is left to step 1.
3. Terrain values: every land province whose definition terrain differs from its main drawn class (terrain.bmp through the
   types of common/terrain/00_terrain.txt) takes the drawn class, except changes to or from urban (cities the generator placed).
Calls: calls/wa_0.json (record adopt, the lakes, positions, adopt) and wa_1.. (terrain values, 100 per call)."""
import csv, json, os, re, struct, sys
from collections import Counter, defaultdict
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
OUT = os.path.abspath(sys.argv[1])
MODE = sys.argv[2] if len(sys.argv) > 2 else 'ice'      # ice: the Long Ice's rasters and calls; terrain: the terrain values on the live map, no rasters
os.makedirs(os.path.join(OUT, 'map'), exist_ok=True); os.makedirs(os.path.join(OUT, 'calls'), exist_ok=True)
X0, X1, Y0, Y1 = 560, 1480, 600, 860
WIDTH, WAVE, BED, BANK_SLOPE, BANK_REACH, NECK, TAPER, CHANNEL = 11.0, 3.0, 88, 1.5, 60, 6, 160, 4
WATER_FROM = 775
NO_WATER = {2702, 2703}             # Umhagarhu's seat (YEI, a victory point) and Nipblot's bank (GLI): water there cut each off from its realm
MOUTH_GAP = 4                       # px of land between the last lake and the central sea (K113: not open sea)
REACH, SLOPE = 20, 6.0              # walls at the water
WALLS = False                       # off in write A: it lowers 135,489 px along every coast, and building and unit positions hold
                                    # their own heights, so it needs positions regenerated for thousands of coastal provinces (queued)
LAKES_TERRAIN_INDEX = 15                 # lake pixels take the ocean's graphical terrain (index 15, texture 9): index 14 (lakes, texture 255) is the error MAP_LAKE_TEXTURE_UNRENDERED
PATH = [[664, 727], [700, 736], [760, 756], [800, 754], [860, 741], [940, 740], [1000, 718], [1060, 696], [1120, 690], [1180, 683], [1240, 702], [1300, 742], [1360, 742], [1404, 742], [1436, 748]]


def read_bmp(path):
    b = open(path, 'rb').read()
    off = struct.unpack_from('<I', b, 10)[0]; w, h = struct.unpack_from('<ii', b, 18); bpp = struct.unpack_from('<H', b, 28)[0]
    stride = ((w * bpp // 8) + 3) & ~3
    raw = np.frombuffer(b, np.uint8, abs(h) * stride, off).reshape(abs(h), stride)
    a = raw[:, :w * 3].reshape(abs(h), w, 3) if bpp == 24 else raw[:, :w]
    return b, off, w, h, stride, bpp, (a[::-1] if h > 0 else a).copy()


def write_bmp(src, path, arr):
    b, off, w, h, stride, bpp = src[:6]
    rows = arr[::-1] if h > 0 else arr
    buf = np.zeros((abs(h), stride), np.uint8)
    buf[:, :w * (bpp // 8)] = rows.reshape(abs(h), -1)
    out = bytearray(b); out[off:off + abs(h) * stride] = buf.tobytes(); open(path, 'wb').write(bytes(out))


P = read_bmp(os.path.join(ROOT, 'map', 'provinces.bmp')); prov = P[6]
Hm = read_bmp(os.path.join(ROOT, 'map', 'heightmap.bmp')); hm = Hm[6].astype(np.float32)
Rv = read_bmp(os.path.join(ROOT, 'map', 'rivers.bmp')); riv = Rv[6].copy()
Tr = read_bmp(os.path.join(ROOT, 'map', 'terrain.bmp')); ter = Tr[6].copy()
key = (prov[..., 2].astype(np.uint32) << 16) | (prov[..., 1].astype(np.uint32) << 8) | prov[..., 0]     # BMP holds B, G, R
cid, rgb, ptype, pterr = {}, {}, {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 6 and r[0].isdigit():
        p = int(r[0]); k = (int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3]); cid[k] = p; rgb[p] = (int(r[1]), int(r[2]), int(r[3])); ptype[p] = r[4]; pterr[p] = r[6]
ks = np.array(sorted(cid), np.uint32); vs = np.array([cid[k] for k in sorted(cid)], np.int32)
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
state_of, vps, owner = {}, set(), {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read()
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1)); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): state_of[int(p)] = sid; owner[int(p)] = o.group(1) if o else None
    for m in re.finditer(r'victory_points\s*=\s*\{\s*(\d+)', t): vps.add(int(m.group(1)))
sites = json.load(open(os.path.join(ROOT, 'tools', 'politics', 'data', 'long_ice_sites.json'), encoding='utf-8'))
report = {}

# ---------------------------------------------------------------- 1. the Long Ice
h = hm[Y0:Y1, X0:X1].copy(); idc = ids[Y0:Y1, X0:X1]; rv = riv[Y0:Y1, X0:X1] < 250
xb = 1436
px_ = np.arange(PATH[0][0], PATH[-1][0] + 1); py_ = np.interp(px_, [p[0] for p in PATH], [p[1] for p in PATH])
xa = min(s['x'] for s in sites['southBank'] + sites['northBank']) - 30
cy = {}
for x in range(xa, xb + 1):
    guide = float(np.interp(x, px_, py_)); ys_r = np.nonzero(rv[:, x - X0])[0] + Y0; ys_r = ys_r[np.abs(ys_r - guide) <= 28]
    if len(ys_r): cy[x] = float(np.median(ys_r))
xs = np.arange(xa, xb + 1); known = np.array(sorted(cy)); ys = ndimage.gaussian_filter1d(np.interp(xs, known, [cy[x] for x in known]) - Y0, 6, mode='nearest')
rng = np.random.default_rng(212)
wid = WIDTH + WAVE * np.sin(xs / 61.0 + rng.uniform(0, 6)) * np.sin(xs / 23.0 + rng.uniform(0, 6)) ** 2
ramp = np.clip((xs - xa) / TAPER, 0, 1); ramp = ramp * ramp * (3 - 2 * ramp); wid = 1.5 + (wid - 1.5) * ramp
yy = np.arange(h.shape[0]); water = np.zeros(h.shape, bool); centre = np.zeros(h.shape, np.float32) - 1
for x, y, w in zip(xs, ys, wid):
    water[np.abs(yy - y) <= max(w / 2, 0.75), x - X0] = True
    centre[:, x - X0] = y
water = ndimage.binary_closing(water, np.ones((3, 3))); thin = water.copy()
for r in json.load(open(os.path.join(HERE, 'slots.json'))):
    if r['depth'] < 30: continue
    n = r['length']; sx = np.linspace(r['x0'], r['x1'], n).round().astype(int) - X0; sy = np.linspace(r['y0'], r['y1'], n).round().astype(int) - Y0
    m = np.zeros(h.shape, bool); m[np.clip(sy, 0, h.shape[0] - 1), np.clip(sx, 0, h.shape[1] - 1)] = True
    water |= ndimage.binary_dilation(m, iterations=3)
water = ndimage.binary_closing(water, np.ones((11, 11)))
water = (ndimage.gaussian_filter(water.astype(np.float32), 6) > 0.42) | thin
sea = h < 95
water &= ~sea
water[:, :WATER_FROM - X0] = False
# a victory-point province keeps its land: only a channel through it
vpmask = np.isin(idc, list(vps))
chan = np.abs(yy[:, None] - centre) <= CHANNEL / 2
water &= ~vpmask | chan
water &= ~np.isin(idc, list(NO_WATER))           # the crossing at x 965 is a wider neck: these provinces stay whole land
cross_x = sorted({c['x'] for c in sites['crossings']})
neck = np.zeros(h.shape, bool)
for c in cross_x: neck[:, max(0, c - X0 - NECK // 2):c - X0 + NECK // 2 + 1] = True
lake = water & ~neck & (ndimage.distance_transform_edt(~sea) > MOUTH_GAP)   # a lake touching the sea would become sea: a land lip at the mouth
lake = ndimage.binary_opening(lake, np.ones((5, 5)))                     # no water strip under 5 px: no sliver beside the river (K198)
seg, nseg = ndimage.label(lake)
small = [i for i in range(1, nseg + 1) if (seg == i).sum() < 60]
for i in small: lake[seg == i] = False                                         # under the engine's 60-px lake floor: river, not lake
seg, nseg = ndimage.label(lake)
share = {int(p): float(((idc == p) & lake).sum() / (ids == p).sum()) for p in np.unique(idc[lake])}
swallowed = sorted(p for p, s in share.items() if s > 0.8 and p not in vps)
report['lake'] = dict(segments=nseg, sizes=[int((seg == i).sum()) for i in range(1, nseg + 1)], swallowed=swallowed, small_dropped=len(small))
# ids for the segments
free = list(swallowed); seg_id = {}
for i in sorted(range(1, nseg + 1), key=lambda i: -(seg == i).sum()):
    inside = [p for p in free if ((seg == i) & (idc == p)).sum() > 0]
    if inside:
        p = max(inside, key=lambda p: ((seg == i) & (idc == p)).sum())
        seg_id[i] = p; free.remove(p)
for i in range(1, nseg + 1):
    if i not in seg_id:
        if free: seg_id[i] = free.pop(0); continue
        # no swallowed id left: the province this segment takes most of lends its id (never a victory point); its leftover land goes to its neighbours
        used = set(seg_id.values())
        cand = sorted((p for p in np.unique(idc[seg == i]) if int(p) not in vps and int(p) not in used and int(p) not in NO_WATER and ptype.get(int(p)) == 'land'),
                      key=lambda p: -share.get(int(p), 0))
        if not cand: raise SystemExit(f'segment {i} has no id left: needs create_province')
        seg_id[i] = int(cand[0]); report['lake'].setdefault('lent_ids', []).append(int(cand[0]))
lake_ids = set(seg_id.values())
report['lake']['ids'] = {int(i): int(p) for i, p in seg_id.items()}; report['lake']['ids_unused'] = free
# the new id raster in the crop
new = idc.copy()
new[lake] = 0
for i, p in seg_id.items(): new[seg == i] = p
# old land of the lake ids (and of unused swallowed ids) is freed; every land province keeps its largest piece
freed = np.isin(idc, list(lake_ids)) & ~lake           # an unused swallowed id keeps its leftover land: no province is left empty
new[freed] = 0
changed = set(int(p) for p in np.unique(idc[lake | freed]))
for p in list(changed):
    if p in lake_ids: continue
    m = new == p
    lab, nn = ndimage.label(m)
    if nn > 1:
        sizes = ndimage.sum(m, lab, range(1, nn + 1)); keep = 1 + int(np.argmax(sizes))
        new[m & (lab != keep)] = 0
# grow the holes from neighbouring land provinces (never from a lake, never into the sea)
landish = ~sea
for _ in range(400):
    hole = (new == 0) & landish
    if not hole.any(): break
    best = np.zeros(new.shape, np.int32)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        nb = np.roll(np.roll(new, dy, 0), dx, 1)
        ok = hole & (best == 0) & (nb > 0) & ~np.isin(nb, list(lake_ids))
        best[ok] = nb[ok]
    if not best.any(): break
    new[best > 0] = best[best > 0]
left = (new == 0) & landish                        # specks of land shut in by the water: they become the lake round them
if left.any():
    _, (iy, ix) = ndimage.distance_transform_edt(~lake, return_indices=True)
    new[left] = new[iy[left], ix[left]]; lake |= left
    report['lake']['specks_to_water'] = int(left.sum())
if ((new == 0) & landish).any(): raise SystemExit(f'{int(((new == 0) & landish).sum())} land px left without a province')
changed |= set(int(p) for p in np.unique(new[new != idc]))
changed |= set(int(p) for p in np.unique(idc[new != idc]))
# heightmap of the crop: bed, eased banks, the land's own relief kept
filled = ndimage.median_filter(h, size=(9, 1)); h2 = np.where((filled - h) > 8, filled, h)
# the old ruled trench where the water does not take it (by the neck at x 965): filled to the ground round it
slotm = np.zeros(h.shape, bool)
for r in json.load(open(os.path.join(HERE, 'slots.json'))):
    if r['depth'] < 30: continue
    n = r['length']; sx = np.linspace(r['x0'], r['x1'], n).round().astype(int) - X0; sy = np.linspace(r['y0'], r['y1'], n).round().astype(int) - Y0
    slotm[np.clip(sy, 0, h.shape[0] - 1), np.clip(sx, 0, h.shape[1] - 1)] = True
slotm = ndimage.binary_dilation(slotm, iterations=4) & ~water & ~sea
h2 = np.where(slotm, np.maximum(h2, ndimage.grey_closing(h, size=(13, 13))), h2)
d = ndimage.distance_transform_edt(~water)
cap = 96 + BANK_SLOPE * d
h2 = np.where((d <= BANK_REACH) & ~water & ~sea, np.minimum(h2, np.maximum(cap, 96)), h2)
detail = h - ndimage.gaussian_filter(h, 4); eased = (d <= BANK_REACH) & ~water & ~sea
h2 = np.where(eased, np.maximum(h2 + 0.6 * detail * np.clip(d / 8, 0, 1), 96), h2)
h2 = np.where(lake, BED, h2)
h2 = np.where(water & ~lake & ~sea, np.maximum(h2, 97), h2)
h2 = ndimage.gaussian_filter(h2, 0.8) * (~lake) + h2 * lake
h2 = np.where(sea, h, h2)
# ---------------------------------------------------------------- 2. walls at the water (whole map; the crop keeps step 1)
land = hm >= 95
dist = ndimage.distance_transform_edt(land)
capw = 95 + SLOPE * dist
det = hm - ndimage.gaussian_filter(hm, 3)
hw = np.where(land & (dist <= REACH) & (hm > capw), np.maximum(capw + 0.5 * det * np.clip(dist / 6, 0, 1), 96), hm)
report['walls'] = dict(px_lowered=int((hw < hm - 0.5).sum()), mean_drop=round(float((hm - hw)[hw < hm - 0.5].mean()), 1))
if not WALLS: hw = hm.copy()
hfinal = hw.copy(); hfinal[Y0:Y1, X0:X1] = np.where(np.abs(h2 - h) > 0.5, h2, hw[Y0:Y1, X0:X1])
# positions stand on the heightmap: every province whose ground moved by more than a level gets new positions
moved_h = np.abs(hfinal - hm) > 1.0
changed |= set(int(p) for p in np.unique(ids[moved_h]) if ptype.get(int(p)) == 'land')
# ---------------------------------------------------------------- write the rasters
ids_new = ids.copy(); ids_new[Y0:Y1, X0:X1] = new
out = prov.copy()
for p in changed | lake_ids:
    m = ids_new == p
    if p in rgb: out[m] = (rgb[p][2], rgb[p][1], rgb[p][0])
write_bmp(P, os.path.join(OUT, 'map', 'provinces.bmp'), out)
write_bmp(Hm, os.path.join(OUT, 'map', 'heightmap.bmp'), np.clip(np.rint(hfinal), 0, 255).astype(np.uint8))
ter2 = ter.copy(); tl = ter2[Y0:Y1, X0:X1]; tl[lake] = LAKES_TERRAIN_INDEX; ter2[Y0:Y1, X0:X1] = tl
write_bmp(Tr, os.path.join(OUT, 'map', 'terrain.bmp'), ter2)
rv2 = riv[Y0:Y1, X0:X1].copy(); gone = ndimage.binary_dilation(lake, iterations=2) & (rv2 < 250); rv2[gone] = 255   # the river runs on where the water stops (necks, taper)
riv2 = riv.copy(); riv2[Y0:Y1, X0:X1] = rv2
lab, nn = ndimage.label(riv2 < 250, np.ones((3, 3)))
src = set(np.unique(lab[riv2 == 0]).tolist())
orphan = [i for i in range(1, nn + 1) if i not in src]
before_lab, bn = ndimage.label(riv < 250, np.ones((3, 3))); before_src = set(np.unique(before_lab[riv == 0]).tolist())
before_orphan = sum(1 for i in range(1, bn + 1) if i not in before_src)
newly = [i for i in orphan if not (lab == i)[Y0:Y1, X0:X1].sum() == 0]
water_full = np.zeros(riv2.shape, bool); water_full[Y0:Y1, X0:X1] = water
dw = ndimage.distance_transform_edt(~water_full)
marked = 0
for i in newly:                                    # a piece cut from the main line keeps flowing: a source marker at its end farthest from the water
    ys_, xs_ = np.nonzero(lab == i)
    pset = set(zip(ys_.tolist(), xs_.tolist()))
    ends = [(y, x) for y, x in pset if sum((y + dy, x + dx) in pset for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0))) <= 1]
    far = max(ends or list(pset), key=lambda q: dw[q])
    if len(pset) < 4: riv2[lab == i] = 255; continue        # a crumb under a neck: dropped
    riv2[far] = 0; marked += 1
report['rivers'] = dict(px_removed=int(gone.sum()), cut_pieces=len(newly), sources_marked=marked, pieces_without_source_before=before_orphan)
write_bmp(Rv, os.path.join(OUT, 'map', 'rivers.bmp'), riv2)
# ---------------------------------------------------------------- 3. terrain values
t = open(os.path.join(ROOT, 'common', 'terrain', '00_terrain.txt'), encoding='utf-8-sig').read(); body = t[t.index('terrain = {'):]
idx2type = {int(m.group(2)): m.group(1) for m in re.finditer(r'type\s*=\s*(\w+)\s+color\s*=\s*\{\s*(\d+)', body)}
TYPES = sorted(set(idx2type.values())); lut = np.full(256, -1, np.int16)
for i, n in idx2type.items(): lut[i] = TYPES.index(n)
cls = lut[ter2]; landpx = (hfinal >= 95) & (cls >= 0)
counts = np.zeros((ids_new.max() + 1, len(TYPES)), np.int64); np.add.at(counts, (ids_new[landpx], cls[landpx]), 1)
upd = []
for p, typ in ptype.items():
    if typ != 'land' or p in lake_ids or p >= counts.shape[0] or counts[p].sum() == 0: continue
    drawn = TYPES[int(np.argmax(counts[p]))]
    if drawn != pterr[p] and 'urban' not in (drawn, pterr[p]) and drawn not in ('lakes', 'ocean'):
        upd.append((p, drawn))
report['terrain'] = dict(changes=len(upd), pairs=Counter(f'{pterr[p]}->{d}' for p, d in upd).most_common(8))
# ---------------------------------------------------------------- calls
dist_full = {"stateValues": "retain-in-current-states", "strategicRegion": "retain-membership", "victoryPoints": "remove", "provinceBuildings": "remove", "ports": "remove",
             "supplyNodes": "remove", "railways": "remove-containing", "buildingPositions": "remove", "unitPositions": "remove", "entityLocators": "retain-at-coordinate", "adjacencies": "remove-referencing"}
ops = [{"id": "adopt_rasters", "kind": "record_world_outputs"}]
for i, p in sorted(seg_id.items()):
    ops.append({"id": f"lake_{p}", "kind": "update_province_definition", "provinceId": int(p), "changes": {"type": "lake", "terrain": "lakes", "coastal": False, "continent": 0},   # a lake needs lakes terrain and continent 0 (the tool's rule)
                "distribution": dict(dist_full, stateMembership={"method": "remove", "stateId": int(state_of[p])})})
land_changed = sorted(p for p in changed if p not in lake_ids and ptype.get(p) == 'land')
# write A of 19 November died in one call at the worker's 6144 MiB heap ("planning map operations and visual diff"): the calls are
# narrowed: the lakes and the positions in calls of their own. No diffScale: it MAGNIFIES the comparison render (8 asks for
# 40960 x 20480 px), which is what ran the worker out of heap (Agent Tools issue #260); the default (1) renders at the map's size
def call(name, part):
    json.dump({"tool": "hoi4.map_rewrite", "arguments": {"workspaceId": "zin", "preview": False, "operations": part}}, open(os.path.join(OUT, 'calls', f'{name}.json'), 'w'), indent=1)
# the second run died again at the same place with the render at an eighth, so the Long Ice goes one step a call (the record adopt
# alone, then each lake alone, then the positions, then the adopt), and the terrain values, which need no raster, are a write of
# their own computed on the live map
if MODE == 'ice':
    call('wa_0', ops[:1])
    for k, op in enumerate(ops[1:], 1): call(f'wa_{k}', [op])
    call(f'wa_{len(ops)}', [{"id": "positions", "kind": "regenerate_map_positions", "provinceIds": land_changed, "mode": "replace"}])
    call(f'wa_{len(ops) + 1}', [{"id": "adopt_after", "kind": "record_world_outputs"}])
    report['calls'] = len(ops) + 2
else:
    cls_l = lut[ter]; landpx_l = (hm >= 95) & (cls_l >= 0)
    counts_l = np.zeros((ids.max() + 1, len(TYPES)), np.int64); np.add.at(counts_l, (ids[landpx_l], cls_l[landpx_l]), 1)
    upd = []
    for p, typ in ptype.items():
        if typ != 'land' or p >= counts_l.shape[0] or counts_l[p].sum() == 0: continue
        drawn = TYPES[int(np.argmax(counts_l[p]))]
        if drawn != pterr[p] and 'urban' not in (drawn, pterr[p]) and drawn not in ('lakes', 'ocean'): upd.append((p, drawn))
    for c in range(0, len(upd), 100):
        call(f'wa_{c // 100}', [{"id": f"terrain_{p}", "kind": "update_province_definition", "provinceId": int(p), "changes": {"terrain": d}} for p, d in upd[c:c + 100]])
    report['terrain'] = dict(changes=len(upd), pairs=Counter(f'{pterr[p]}->{d}' for p, d in upd).most_common(8))
    report['calls'] = (len(upd) + 99) // 100
report['changed_land'] = land_changed
report['changed_provinces'] = len(land_changed)
json.dump({str(p): None for p in lake_ids}, open(os.path.join(OUT, 'owners_override.json'), 'w'))
json.dump(report, open(os.path.join(OUT, 'wa_report.json'), 'w'), indent=1, default=str)
print(json.dumps(report, default=str)[:3000])

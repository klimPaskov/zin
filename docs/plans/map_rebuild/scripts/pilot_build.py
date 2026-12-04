"""Map rebuild pilot (worker 6, 22 November 2026; plan: docs/plans/map_rebuild/plan.md). Offline and deterministic, seed 20261122.

Two areas on relief candidate E (C:\\zmap\\relief, read-only):
  isles  the Sun's cut coasts: the western isles cut along one line (coast audit finding 4) get whole tops, the mainland's north coast
         cut along row 2477 (finding 1) gets a natural shore; states and provinces regrown inside;
  wall   the Wall with Kingson: states regrown along crests, scarps and rivers with a compactness term; Kingson's realm confined to
         the inside of its ring of mountains (owner answers 116 and 117): the basin in the Wall's lee (the ring field wK) and its whole
         catchment up to the crests of the Wall and of the outer ring, every other state kept out of it.
Every state keeps its id, holder, provinces (by id) and province count, so history/states does not change; a state may change its
strategic region (to the region its new land mostly lies in). Province ids are matched to the new shapes by overlap.
Writes into WORK: ids_new.npy, height_new.npy, terrain_new.npy, rivers_new.npy, land_new.npy, pilot_result.json (carry table, region
moves, definition changes, checks)."""
import os, sys, json, math
import numpy as np
from scipy import ndimage as ndi
from scipy.optimize import linear_sum_assignment
from skimage.segmentation import watershed
from skimage.feature import hessian_matrix, hessian_matrix_eigvals
from PIL import Image
from pilot_common import *

RNG = np.random.default_rng(20261122)
R_STATE, R_PROV = 14, 3
from skimage.draw import line as _draw_line
CREST = np.zeros((H, W), bool)
_cp = [(int(round(x_)), int(round(y_))) for x_, y_, *_ in run_E()['wall']]
for (_xa, _ya), (_xb, _yb) in zip(_cp, _cp[1:]):
    _rr, _cc = _draw_line(_ya, _xa, _yb, _xb); CREST[_rr, _cc] = True
_cy = np.array([y_ for _, y_ in _cp], float); _cx = np.array([x_ for x_, _ in _cp], float); _o = np.argsort(_cy)
def east_of_crest(yy, xx): return xx > np.interp(yy, _cy[_o], _cx[_o])
RULED_PX = []
_fz = os.path.join(WORK, 'frozen_realms.json')
FROZEN_REALMS = set(json.load(open(_fz)) if os.path.exists(_fz) else [])
ids = province_ids().copy()
ids0 = ids.copy()
defs = {d['id']: d for d in definitions()}
LAND_IDS = np.array(sorted(i for i, d in defs.items() if d['type'] == 'land'))
land0 = np.isin(ids, LAND_IDS)
st = state_files(); p2s = {p: s for s, v in st.items() for p in v['provinces']}
rg = regions(); p2r = {p: r for r, v in rg.items() for p in v}
own = ownership()
MAXID = max(defs) + 2
P2S = np.full(MAXID, -1, np.int32); P2R = np.full(MAXID, -1, np.int32)
for _p, _s in p2s.items(): P2S[_p] = _s
for _p, _r in p2r.items(): P2R[_p] = _r
REALM_NO = {k: i + 1 for i, k in enumerate(sorted({h for h in own.values() if h}))}
hE = heightmap_E().astype(np.float32)
TE = np.array(Image.open(os.path.join(E_MAP, 'terrain.bmp')))
RV = rivers_E().copy()
RUN = run_E()
F = np.load(os.path.join(RELIEF, os.environ.get('PILOT_FIELDS', 'relief_fields_E.npz')))
result = dict(seed=20261122, areas={}, carry=[], region_moves=[], definition=[], checks={})

def vp_of_state():
    import re, glob
    out = {}
    for f in glob.glob(os.path.join(ROOT, 'history', 'states', '*.txt')):
        t = open(f, encoding='utf-8-sig', errors='replace').read()
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
        out[sid] = [int(a) for a, b in re.findall(r'victory_points\s*=\s*\{\s*(\d+)\s+([\d.]+)', t)]
    return out
VPS = vp_of_state()

def fbm1s(n, wavelengths, rng):
    v = fbm1(n, wavelengths, rng); return (v - v.mean()) / (v.std() + 1e-6)

def fbm2(shape, wavelengths, rng):
    out = np.zeros(shape, np.float32)
    for wl in wavelengths:
        out += math.sqrt(wl) * ndi.gaussian_filter(rng.normal(0, 1, shape).astype(np.float32), wl / 4.0) * (wl / 4.0)
    return (out - out.mean()) / (out.std() + 1e-6)

def fbm1(n, wavelengths, rng):
    x = np.arange(n, dtype=np.float32); out = np.zeros(n, np.float32)
    for wl in wavelengths:
        a = math.sqrt(wl); ph = rng.uniform(0, 2 * math.pi); ph2 = rng.uniform(0, 2 * math.pi)
        out += a * (np.sin(2 * math.pi * x / wl + ph) + 0.5 * np.sin(2 * math.pi * x / (wl * 0.61) + ph2))
    return out / max(1e-6, np.abs(out).max())

# ------------------------------------------------------------------ 1. coasts of the Sun
def regrow_coast():
    """Grow land outward from the two cut lines. Returns the mask of new land."""
    new = np.zeros_like(land0)
    water = ~land0
    lab, n = ndi.label(land0, structure=np.ones((3, 3)))
    # finding 4: the line from (330, 2198) to (498, 2191), extended over the isles it cuts (x 318..612); finding 1: row 2477, x 498..748
    lines = [dict(name='finding 4', xa=318, xb=612, ya=2198 + (318 - 330) * (2191 - 2198) / 168.0, yb=2198 + (612 - 330) * (2191 - 2198) / 168.0, kind='isles'),
             dict(name='finding 1', xa=496, xb=750, ya=2477.0, yb=2477.0, kind='mainland')]
    for L in lines:
        xs = np.arange(L['xa'], L['xb'] + 1)
        yl = L['ya'] + (xs - L['xa']) * (L['yb'] - L['ya']) / (L['xb'] - L['xa'])
        # the piece whose top lies on the line at each column: land within 3 px below the line with water just above
        top = {}
        for x, y in zip(xs, yl):
            yi = int(round(y))
            for dy in range(-2, 4):
                yy = yi + dy
                if land0[yy, x] and water[yy - 1, x]:
                    top[x] = (yy, lab[yy, x]); break
        pieces = {}
        for x, (yy, pid) in top.items(): pieces.setdefault(pid, []).append((x, yy))
        runs = []
        for pid, cols in pieces.items():
            cols.sort(); cur = [cols[0]]
            for c in cols[1:]:
                if c[0] - cur[-1][0] > 12: runs.append(cur); cur = [c]
                else: cur.append(c)
            runs.append(cur)
        for cols in runs:
            xa, xb = cols[0][0], cols[-1][0]; span = xb - xa + 1
            if span < 8: continue
            t = (np.arange(xa, xb + 1) - xa) / max(1, span - 1) * 2 - 1
            if L['kind'] == 'isles':
                A = float(np.clip(0.28 * span, 2, 24)) * RNG.uniform(0.8, 1.1)
                bell = np.clip(1 - t ** 2, 0, 1) ** RNG.uniform(1.2, 1.7)
                prof = A * bell + 0.18 * A * fbm1s(span, [max(10, span * 0.45), max(6, span * 0.2), 9], RNG) * bell
                prof = np.clip(prof, 0, None)
            else:
                taper = np.sin(np.clip((t + 1) / 2, 0, 1) * math.pi) ** 0.6
                prof = (10 + 6 * fbm1s(span, [160, 75, 36, 17, 8], RNG)) * taper * min(1.0, span / 60.0)
                prof = np.clip(prof, -4, None)
            ymap = dict(cols)
            for i, x in enumerate(range(xa, xb + 1)):
                if x not in ymap: continue
                y0 = ymap[x]; d = prof[i]
                if d > 0:
                    for y in range(int(round(y0 - d)), y0):
                        if water[y, x]: new[y, x] = True
        result['areas'].setdefault('coast_lines', []).append(dict(name=L['name'], pieces=len(pieces)))
    # keep channels: new land may not come within 3 px of another landmass than the one it grows from
    grown_lab = lab.copy()
    near_idx = ndi.distance_transform_edt(~land0, return_distances=False, return_indices=True)
    owner_piece = lab[near_idx[0], near_idx[1]]
    for pid in np.unique(owner_piece[new]):
        others = land0 & (lab != pid)
        d_other = ndi.distance_transform_edt(~others)
        new[(owner_piece == pid) & (d_other < 4)] = False
    # soften: close and open the new land with the old, then keep only pixels that touch the piece they grow from
    # roughen the new coast in two dimensions: threshold the signed distance of the grown land plus noise, near the new land only
    zone = ndi.binary_dilation(new, iterations=6)
    M = land0 | new
    sdf = ndi.distance_transform_edt(M) - ndi.distance_transform_edt(~M)
    nz = np.zeros(M.shape, np.float32)
    for (by0, by1, bx0, bx1) in ((2100, 2560, 260, 800),):
        nz[by0:by1, bx0:bx1] = fbm2((by1 - by0, bx1 - bx0), [24, 12, 6], RNG) * 1.2
    new = ((sdf + nz) > 0.5) & (sdf > -2.0) & zone & ~land0
    for pid in np.unique(owner_piece[new]):
        others = land0 & (lab != pid)
        new[(owner_piece == pid) & (ndi.distance_transform_edt(~others) < 4)] = False
    m = land0 | new
    m = ndi.binary_closing(m, np.ones((3, 3)), iterations=1)
    m = ndi.binary_opening(m | land0, np.ones((2, 2))) | land0
    new = m & ~land0 & zone
    lab2, _ = ndi.label(land0 | new, structure=np.ones((3, 3)))
    keep = np.isin(lab2, np.unique(lab2[land0 & ndi.binary_dilation(new)]))
    new &= keep
    # water the new coast would close off from the sea it belonged to: take the new land round it away until it is open again
    wat0 = ~land0
    l0, _ = ndi.label(wat0)
    for _ in range(8):
        wat = ~(land0 | new)
        wl, wn = ndi.label(wat)
        opened = False
        for j in np.unique(wl[ndi.binary_dilation(new, iterations=2) & wat]):
            if j == 0: continue
            comp = wl == j
            # a component is closed off when the old water it lies in also holds water outside it
            for k in np.unique(l0[comp]):
                if not k: continue
                inside = wl[(l0 == k) & wat]
                if len(np.unique(inside)) > 1 and comp.sum() < np.bincount(inside).max():
                    new &= ~ndi.binary_dilation(comp, iterations=7); opened = True; break
        if not opened: break
    return new

new_land = regrow_coast()
# ports keep their sea (the lead's ruling of 22 November): a province with a naval base in history that the new land would cut off
# from the sea gets a bay instead. The new land is first given to the nearest old province, as below; for every naval-base province
# with no sea beside it, the new land within its reach (as deep as the new land in front of it, at least 12 px) is taken away and the
# bay is widened by 3 px so it is not a slot. Other ports, and the coasts the lead accepted, keep the new land. A port that the
# province regrowth further down leaves without sea is listed by the build (naval_bases_off_coast) and run_loop.sh hands it back
# through WORK/port_bays.json, so the next round gives it its bay from the start.
NAVAL = naval_base_provinces()
_pb = os.path.join(WORK, 'port_bays.json')
_bay_ports = set(json.load(open(_pb))) if os.path.exists(_pb) else set()
_, (_niy, _nix) = ndi.distance_transform_edt(~land0, return_indices=True)
_near = ids0[_niy, _nix]
result['areas']['port_bays'] = {}
for _round in range(4):
    _prov = np.where(land0 | new_land, np.where(new_land, _near, ids0), -1)
    _sea = ~(land0 | new_land)
    _cut = []
    for _p, _s in sorted(NAVAL.items()):
        _m = _prov == _p
        if not _m.any() or not (land0 & (ids0 == _p) & ndi.binary_dilation(~land0)).any(): continue   # not a coast of today
        _y, _x = np.nonzero(_m); _y0, _y1, _x0, _x1 = max(_y.min() - 2, 0), _y.max() + 3, max(_x.min() - 2, 0), _x.max() + 3
        if not (ndi.binary_dilation(_m[_y0:_y1, _x0:_x1]) & _sea[_y0:_y1, _x0:_x1]).any(): _cut.append(_p)
    if _round == 0: _cut = sorted(set(_cut) | (_bay_ports & set(NAVAL)))
    if not _cut: break
    for _p in _cut:
        _old = land0 & (ids0 == _p)
        _d = ndi.distance_transform_edt(~_old)
        _depth = max(12.0, float(_d[new_land & (_near == _p)].max()) if (new_land & (_near == _p)).any() else 12.0)
        _bay = new_land & (_d <= _depth + 1)
        _bay = ndi.binary_dilation(_bay, iterations=3) & new_land
        result['areas']['port_bays'][str(_p)] = result['areas']['port_bays'].get(str(_p), 0) + int(_bay.sum())
        new_land &= ~_bay
land = land0 | new_land
# new land takes the province of the nearest old land pixel
_, (iy, ix) = ndi.distance_transform_edt(~land0, return_indices=True)
ids[new_land] = ids0[iy[new_land], ix[new_land]]
# heights of new land: rising from the water toward the height of the land it grows from, with a little roughness
d_water = ndi.distance_transform_edt(land)
h_src = ndi.grey_erosion(np.where(land0, hE, 0), size=5)
href = h_src[iy, ix]
rough = ndi.gaussian_filter(RNG.normal(0, 1, hE.shape).astype(np.float32), 2.0) * 6
hnew = hE.copy()
hn = np.minimum(96.5 + d_water * 2.6 + rough * np.minimum(1, d_water / 6), np.maximum(href, 100))
hnew[new_land] = np.clip(hn[new_land], 96, 250)
box = (slice(2100, 2560), slice(260, 800))
for _ in range(3):
    sm = ndi.gaussian_filter(hnew[box], 2.5)
    nl = new_land[box] | (ndi.binary_dilation(new_land, iterations=8)[box] & land[box])
    hb = hnew[box]; hb[nl] = np.maximum(96, sm[nl]); hnew[box] = hb
TE2 = TE.copy(); TE2[new_land] = TE[iy[new_land], ix[new_land]]
RV2 = RV.copy(); RV2[new_land] = 254
result['areas']['new_land_px'] = int(new_land.sum())

# ------------------------------------------------------------------ 2. the barrier image (crests, scarps, rivers)
def barrier(box):
    y0, y1, x0, x1 = box
    h = ndi.gaussian_filter(hnew[y0:y1, x0:x1], 3.0)
    Hrr, Hrc, Hcc = hessian_matrix(h, sigma=3, order='rc', use_gaussian_derivatives=False)
    l1, l2 = hessian_matrix_eigvals([Hrr, Hrc, Hcc])
    ridge = np.clip(-l2, 0, None); ridge = ridge / (np.percentile(ridge[ridge > 0], 99) + 1e-6)
    gy, gx = np.gradient(ndi.gaussian_filter(hnew[y0:y1, x0:x1], 2.0)); slope = np.hypot(gx, gy)
    scarp = np.clip((slope - 2.0) / 4.0, 0, 1)
    rv = (RV2[y0:y1, x0:x1] < 254).astype(np.float32); rv = ndi.gaussian_filter(ndi.binary_dilation(rv > 0, iterations=1).astype(np.float32), 0.8)
    hi = np.clip((h - 140) / 80, 0, 1)
    base = np.clip(ridge, 0, 1.5) * (0.6 + 0.6 * hi) + 0.7 * scarp + 0.9 * rv
    cr = CREST[y0:y1, x0:x1]
    if cr.any(): base = base + 3.0 * ndi.gaussian_filter(ndi.binary_dilation(cr, iterations=1).astype(np.float32), 1.0) / 0.4
    rng = np.random.default_rng(20261122 + y0 + x0)
    noise = fbm2(base.shape, [40, 20, 10], rng) * 0.08
    sub0 = ids0[y0:y1, x0:x1]
    out = {}
    def pull(lab, w, s=2.5):
        edge = np.zeros(lab.shape, bool); edge[:, 1:] |= lab[:, 1:] != lab[:, :-1]; edge[1:, :] |= lab[1:, :] != lab[:-1, :]
        d = ndi.distance_transform_edt(~edge)
        return w * np.exp(-d ** 2 / (2 * s ** 2))
    stl = P2S[sub0]
    realm = np.vectorize(lambda s: REALM_NO.get(own.get(int(s)), 0))(stl) if stl.size else stl
    # ruled stretches of today's state borders (straight lines of 40 px or more on the state-border mask) lose the pull and get
    # stronger noise, so the terrain redraws them instead of keeping the ruler line
    import cv2
    sedge = np.zeros(stl.shape, bool); sedge[:, 1:] |= stl[:, 1:] != stl[:, :-1]; sedge[1:, :] |= stl[1:, :] != stl[:-1, :]
    sedge &= land0[y0:y1, x0:x1]
    ruled = np.zeros(stl.shape, np.uint8)
    segs = cv2.HoughLinesP(sedge.astype(np.uint8) * 255, 1, np.pi / 360, threshold=30, minLineLength=40, maxLineGap=3)
    for x_a, y_a, x_b, y_b in (segs.reshape(-1, 4) if segs is not None else []):
        n_ = int(max(abs(x_b - x_a), abs(y_b - y_a))) + 1
        xs_ = np.round(np.linspace(x_a, x_b, n_)).astype(int); ys_ = np.round(np.linspace(y_a, y_b, n_)).astype(int)
        if sedge[ys_, xs_].mean() > 0.9: cv2.line(ruled, (int(x_a), int(y_a)), (int(x_b), int(y_b)), 1, 1)
    ruled_zone = ndi.binary_dilation(ruled > 0, iterations=10)
    RULED_PX.append(int((ruled > 0).sum()))
    keep_pull = ~ruled_zone
    loud = fbm2(base.shape, [30, 14], np.random.default_rng(20261123 + y0 + x0)) * 0.45
    out['state'] = base + noise + (pull(stl, 0.25) + pull(realm, 0.9, 3.5)) * keep_pull + np.where(ruled_zone, loud, 0)
    out['province'] = base + noise + pull(sub0, 0.35) * keep_pull + np.where(ruled_zone, loud, 0)
    return out

# ------------------------------------------------------------------ 3. regrow states and provinces inside an area
def lloyd(points, k, rng, iters=12):
    if k >= len(points): return points[:k].astype(np.float32)
    c = points[rng.choice(len(points), 1)].astype(np.float32)
    for _ in range(1, k):  # k-means++ seeding
        d = ((points[:, None, :] - c[None]) ** 2).sum(-1).min(1); c = np.vstack([c, points[rng.choice(len(points), 1, p=d / d.sum())]])
    for _ in range(iters):
        a = ((points[:, None, :] - c[None]) ** 2).sum(-1).argmin(1)
        for j in range(k):
            m = points[a == j]
            if len(m): c[j] = m.mean(0)
    return c

KINGSON_CAPITAL, KINGSON_CAPITAL_VP = 1413, 9578   # the state of Kingson's largest victory point (9578, value 25); the owner's wish (relief C): Kingson a half circle in the south

def regrow(name, states, bounds, zones=None, c_state=0.004, c_prov=0.012, compensate=()):
    """states: list of state ids whose land is re-cut (their union is the area); zones: optional {zone_name: (mask, [state ids])}."""
    y0, y1, x0, x1 = bounds
    sub = ids[y0:y1, x0:x1]; lsub = land[y0:y1, x0:x1]
    st_of = P2S[sub]
    frozen = [s for s in states if own.get(s) in FROZEN_REALMS]
    area = np.isin(st_of, states) & lsub
    held = np.isin(st_of, frozen) & lsub & land0[y0:y1, x0:x1]
    for zname_, (zmask_, zstates_) in (zones or {}).items():
        if any(own.get(s) == 'kingson' for s in zstates_): held &= ~zmask_
    BB = barrier(bounds); B = BB['state']
    S = np.zeros(sub.shape, np.int32)
    comp, nc = ndi.label(area, structure=np.ones((3, 3)))
    zone_masks = zones or {'all': (np.ones_like(area), list(states))}
    for zname, (zmask, zstates) in zone_masks.items():
        zstates = [s for s in zstates if s not in frozen]
        zarea = area & zmask & ~held
        zc, nzc = ndi.label(zarea, structure=np.ones((3, 3)))
        markers = np.zeros(sub.shape, np.int32)
        placed = set()
        old0 = land0[y0:y1, x0:x1]
        for s in zstates:
            own_old = zarea & (st_of == s) & old0
            if not own_old.any(): continue
            if own_old.sum() < 0.5 * ((st_of == s) & old0).sum(): continue
            dt = ndi.distance_transform_edt(np.pad(own_old, 1))[1:-1, 1:-1]
            core = dt > min(R_STATE, 0.5 * dt.max())
            if not core.any():
                yy, xx = np.unravel_index(np.argmax(dt), dt.shape); core = np.zeros_like(own_old); core[yy, xx] = True
            # one core per piece of the state's old land in this zone, so a state on several isles keeps them
            pl, pn = ndi.label(own_old, structure=np.ones((3, 3)))
            for j in range(1, pn + 1):
                piece = pl == j
                if (core & piece).any(): markers[core & piece] = s
                else:
                    dtj = ndi.distance_transform_edt(np.pad(piece, 1))[1:-1, 1:-1]
                    yy, xx = np.unravel_index(np.argmax(dtj), dtj.shape); markers[yy, xx] = s
            placed.add(s)
        # states of this zone with no land in it yet: spread by farthest point inside the zone, in north-south order of their old land
        if zname == 'kingson':
            markers[:] = 0; placed = set()
        missing = [s for s in zstates if s not in placed]
        if missing and not (markers > 0).any():
            # an empty zone (Kingson's basin): slices along its long axis, sized to the states' land today, in today's north-south order
            order = sorted(missing, key=lambda s: np.mean(np.nonzero(P2S[ids0[y0:y1, x0:x1]] == s)[0]) if (P2S[ids0[y0:y1, x0:x1]] == s).any() else 0)
            if KINGSON_CAPITAL in order:
                order.remove(KINGSON_CAPITAL); order.insert(len(order) // 2, KINGSON_CAPITAL)
            pts = np.argwhere(zarea).astype(np.float32)
            mu = pts.mean(0); u, sv, vt = np.linalg.svd(pts - mu, full_matrices=False); ax = vt[0] if vt[0][0] > 0 else -vt[0]
            proj = (pts - mu) @ ax; srt = np.argsort(proj)
            want = np.array([max(1, int(np.isin(ids0, st[s]['provinces']).sum())) for s in order], np.float64)
            cuts = np.concatenate([[0], np.cumsum(want / want.sum() * len(pts))]).astype(int)
            slab = np.zeros(zarea.shape, np.int32)
            for i, s in enumerate(order):
                sel = pts[srt[cuts[i]:cuts[i + 1]]].astype(int); slab[sel[:, 0], sel[:, 1]] = s
            for s in order:
                core = ndi.binary_erosion(slab == s, iterations=4)
                if not core.any(): core = slab == s
                markers[core] = s; placed.add(s)
            missing = []
        if missing:
            order = sorted(missing, key=lambda s: np.mean(np.nonzero(st_of == s)[0]) if (st_of == s).any() else 0)
            pts = np.argwhere(zarea)
            taken = np.argwhere(markers > 0)
            for s in order:
                oldm = (st_of == s) & lsub
                if oldm.any():
                    dz = ndi.distance_transform_edt(~oldm)
                    cand = zarea & (markers == 0)
                    if cand.any():
                        yy, xx = np.unravel_index(np.argmin(np.where(cand, dz, 1e9)), dz.shape)
                        rad = max(2.0, math.sqrt(0.4 * oldm.sum() / math.pi))
                        gy, gx = np.ogrid[:zarea.shape[0], :zarea.shape[1]]
                        disc = ((gy - yy) ** 2 + (gx - xx) ** 2 <= rad ** 2) & cand
                        markers[disc] = s
                        taken = np.vstack([taken, [[yy, xx]]]); placed.add(s); continue
                if len(taken):
                    d = ((pts[:, None, :] - taken[None, ::max(1, len(taken) // 400)]) ** 2).sum(-1).min(1)
                    y, x = pts[np.argmax(d)]
                else:
                    y, x = pts[len(pts) // 2]
                markers[max(0, y - 2):y + 3, max(0, x - 2):x + 3] = np.where(zarea[max(0, y - 2):y + 3, max(0, x - 2):x + 3], s, markers[max(0, y - 2):y + 3, max(0, x - 2):x + 3])
                taken = np.vstack([taken, [[y, x]]]); placed.add(s)
        lab = watershed(B, markers, mask=zarea, compactness=c_state)
        yy5, xx5 = np.mgrid[-5:6, -5:6]; disc5 = (yy5 ** 2 + xx5 ** 2) <= 25
        for _round in range(3):
            strips = []
            thin_land = area & ~ndi.binary_opening(area, disc5)
            for s in zstates:
                m_ = lab == s
                if m_.sum() < 150: continue
                lost = (m_ & ~ndi.binary_opening(m_, disc5) & ~thin_land).sum() / m_.sum()
                if lost >= 0.4: strips.append(s); continue
                # a long band (main axis over 3.5 times the minor), unless the land itself is that narrow there
                pts_ = np.argwhere(m_).astype(np.float64)
                if len(pts_) > 300:
                    ev = np.linalg.eigvalsh(np.cov(pts_.T))
                    ratio = math.sqrt(max(ev[1], 1e-6) / max(ev[0], 1e-6))
                    curved = m_.sum() / max(1.0, (ndi.binary_fill_holes(ndi.binary_closing(m_, np.ones((15, 15))))).sum())
                    land_ratio = (area & ndi.binary_dilation(m_, iterations=12)).sum() / max(1, ndi.binary_dilation(m_, iterations=12).sum())
                    if (ratio > 3.5 or curved < 0.6) and land_ratio > 0.85: strips.append(s)
            if not strips: break
            for s in strips:
                m_ = lab == s
                dt = ndi.distance_transform_edt(m_)
                yy_, xx_ = np.unravel_index(np.argmax(dt), dt.shape)
                rad = max(3.0, math.sqrt(0.45 * m_.sum() / math.pi))
                gy_, gx_ = np.ogrid[:m_.shape[0], :m_.shape[1]]
                markers[markers == s] = 0
                markers[((gy_ - yy_) ** 2 + (gx_ - xx_) ** 2 <= rad ** 2) & zarea & (markers == 0)] = s
            result.setdefault('strip_reseeds', []).append(dict(zone=zname, round=_round, states=strips))
            lab = watershed(B, markers, mask=zarea, compactness=c_state)
        S[zarea] = lab[zarea]
    S[held] = st_of[held]
    # unlabelled bits (pieces with no marker) go to the most common state around them
    for _ in range(4):
        hole = area & (S == 0)
        if not hole.any(): break
        dS = ndi.grey_dilation(S, size=3); S[hole] = dS[hole]
    for _ in range(3):
        for s in states:
            if s in frozen: continue
            m = S == s
            pl, pn = ndi.label(m, structure=np.ones((3, 3)))
            if pn <= 1: continue
            sizes = ndi.sum(m, pl, range(1, pn + 1))
            for j in range(1, pn + 1):
                if sizes[j - 1] == sizes.max(): continue
                piece = pl == j
                # an isle of its own keeps its state; a loose piece on land goes to its longest neighbour
                ring = ndi.binary_dilation(piece, np.ones((3, 3))) & ~piece & area
                nb = S[ring]; nb = nb[(nb != s) & (nb > 0)]
                if len(nb) and sizes[j - 1] < max(400, 0.4 * sizes.max()):
                    v, c = np.unique(nb, return_counts=True); S[piece] = v[c.argmax()]
    # a state that was small today (under 300 px) grows to at most three times its land; the rest goes to its neighbours
    old_land_ = land0[y0:y1, x0:x1]
    for s in states:
        if s in frozen: continue
        o_ = int(((st_of == s) & old_land_).sum()); m_ = S == s
        if 0 < o_ < 300 and m_.sum() > 3 * o_:
            # keep the land nearest the state's own land of today, so it stays where it was instead of reaching out
            oy_, ox_ = np.argwhere((st_of == s) & old_land_).mean(0)
            pts_ = np.argwhere(m_)
            cy_, cx_ = pts_[((pts_ - [oy_, ox_]) ** 2).sum(1).argmin()]
            # rank by the cost of reaching each pixel over the barrier from the state's heart, so the kept land follows the ground, not a circle
            # compact but irregular: distance from the heart, varied by smooth noise (a finger along a valley read as a strip)
            nz_ = fbm2(m_.shape, [24, 12], np.random.default_rng(20261124 + s))
            d2_ = np.hypot(pts_[:, 0] - cy_, pts_[:, 1] - cx_) * (1 + 0.18 * nz_[pts_[:, 0], pts_[:, 1]])
            drop = pts_[np.argsort(d2_)[3 * o_:]]
            S[drop[:, 0], drop[:, 1]] = 0
            others = (S > 0) & (S != s)
            _, (iy_, ix_) = ndi.distance_transform_edt(~others, return_indices=True)
            S[drop[:, 0], drop[:, 1]] = S[iy_[drop[:, 0], drop[:, 1]], ix_[drop[:, 0], drop[:, 1]]]
            result.setdefault('capped_small_states', []).append(dict(state=s, old=o_, capped_to=3 * o_))
    # a state crowded out to under CROWD_PX (or under its land today, if that was smaller) takes land back from its neighbours in its
    # own zone, nearest its heart first, and no neighbour goes under CROWD_PX (state 1338 at the gap in Kingson's outer ring)
    CROWD_PX = 30
    zone_of = {}
    for zname_, (zmask_, zstates_) in (zones or {'all': (np.ones_like(area), list(states))}).items():
        for s in zstates_: zone_of[s] = zmask_
    for s in states:
        if s in frozen or s not in zone_of: continue
        o_ = int(((st_of == s) & land0[y0:y1, x0:x1]).sum()); want = min(CROWD_PX, o_)
        if o_ == 0 or (S == s).sum() >= want: continue
        heart = np.argwhere(S == s).mean(0) if (S == s).any() else np.argwhere((st_of == s) & lsub).mean(0)
        for _ in range(60):
            m_ = S == s
            if m_.sum() >= want: break
            if m_.any(): ring_ = ndi.binary_dilation(m_) & ~m_
            else:
                ring_ = np.zeros_like(m_); ring_[int(heart[0]), int(heart[1])] = True
            ring_ &= area & zone_of[s] & (S > 0) & ~np.isin(S, frozen)
            sizes_ = {int(v): int(c) for v, c in zip(*np.unique(S[area], return_counts=True))}
            ok_ = ring_ & np.isin(S, [v for v, c in sizes_.items() if c > CROWD_PX + 4])
            if not ok_.any(): break
            c_ = np.argwhere(ok_); c_ = c_[np.argsort(((c_ - heart) ** 2).sum(1))][:max(1, min(4, want - int(m_.sum())))]
            S[c_[:, 0], c_[:, 1]] = s
        result.setdefault('crowded_states', []).append(dict(state=s, today=o_, now=int((S == s).sum())))
    # realms that lost land to another realm's zone win it back from adjoining wild land outside the zones (no wild state below 40%)
    if compensate:
        zone_any = np.zeros(area.shape, bool)
        for zname_, (zmask_, zstates_) in (zones or {}).items():
            if any(own.get(s) == 'kingson' for s in zstates_): zone_any |= zmask_
        wild_states = [s for s in states if own.get(s) == 'wild']
        old_land = land0[y0:y1, x0:x1]
        for k in compensate:
            ks = [s for s in states if own.get(s) == k]
            if not ks: continue
            old_k = int((np.isin(st_of, ks) & old_land).sum())
            # the lead's bar is a state's worth: regain to within half of the realm's mean state here, so the wild land keeps more
            deficit = old_k - int(np.isin(S, ks).sum()) - int(0.5 * old_k / max(1, len(ks)))
            got = 0
            floor = {w: 0.3 * int(((st_of == w) & old_land).sum()) for w in wild_states}
            for _ in range(200):
                if got >= deficit: break
                mk_ = np.isin(S, ks)
                ring_ = ndi.binary_dilation(mk_) & ~mk_ & np.isin(S, wild_states) & ~ndi.binary_dilation(zone_any, iterations=8) & area
                if not ring_.any(): break
                ok_ = np.zeros_like(ring_)
                for w in wild_states:
                    rw = ring_ & (S == w)
                    if rw.any() and (S == w).sum() - rw.sum() >= floor[w]: ok_ |= rw
                if not ok_.any(): break
                _, (iy_, ix_) = ndi.distance_transform_edt(~mk_, return_indices=True)
                # nearest the realm's heart first, so the regained land rounds the realm out instead of running along an edge
                hy_, hx_ = np.argwhere(mk_).mean(0)
                cand_ = np.argwhere(ok_)
                cand_ = cand_[np.argsort(((cand_ - [hy_, hx_]) ** 2).sum(1))]
                take_ = cand_[: max(1, min(deficit - got, max(8, len(cand_) // 3)))]
                for yy_, xx_ in take_: S[yy_, xx_] = S[iy_[yy_, xx_], ix_[yy_, xx_]]
                got += len(take_)
            result.setdefault('compensation', []).append(dict(realm=k, deficit=deficit, regained=got))
        # wild land left as thin arms after the compensation goes to the state it touches most (the wild state keeps its core)
        yy4, xx4 = np.mgrid[-4:5, -4:5]; disc4_ = (yy4 ** 2 + xx4 ** 2) <= 16
        for w in wild_states:
            m_ = S == w
            if m_.sum() < 60: continue
            core_ = ndi.binary_opening(m_, disc4_)
            if core_.sum() < 30: continue
            arm_ = m_ & ~core_
            al_, an_ = ndi.label(arm_, structure=np.ones((3, 3)))
            for j in range(1, an_ + 1):
                piece = al_ == j
                ringp = ndi.binary_dilation(piece, np.ones((3, 3))) & ~piece & area
                nb_ = S[ringp]; nb_ = nb_[(nb_ != w) & (nb_ > 0)]
                if len(nb_):
                    v_, c_ = np.unique(nb_, return_counts=True); S[piece] = v_[c_.argmax()]
            result.setdefault('wild_arms_given', []).append(int(w))
    # thin arms (the skill's measure: what an opening with a disc of radius 4 removes) go to the neighbour they touch most
    yy, xx = np.mgrid[-4:5, -4:5]; disc = (yy ** 2 + xx ** 2) <= 16
    for _ in range(3):
        moved = 0
        for s in states:
            if s in frozen: continue
            m = S == s
            if m.sum() < 60: continue
            r_ = 6 if m.sum() > 2000 else 4
            yy_, xx_ = np.mgrid[-r_:r_ + 1, -r_:r_ + 1]; disc = (yy_ ** 2 + xx_ ** 2) <= r_ * r_
            arm = m & ~ndi.binary_opening(m, disc)
            if arm.sum() > 0.5 * m.sum(): continue
            al, an = ndi.label(arm, structure=np.ones((3, 3)))
            budget = 0.3 * m.sum()
            for j in sorted(range(1, an + 1), key=lambda j: -(al == j).sum()):
                piece = al == j
                if piece.sum() < 25 or piece.sum() > budget: continue
                budget -= piece.sum()
                ring = ndi.binary_dilation(piece, np.ones((3, 3))) & ~piece & area
                nb = S[ring]; nb = nb[(nb != s) & (nb > 0)]
                if len(nb) >= 0.25 * ring.sum():
                    v, c = np.unique(nb, return_counts=True); S[piece] = v[c.argmax()]; moved += 1
        if not moved: break
    # provinces inside each state
    P = np.zeros(sub.shape, np.int32)
    report = []
    for s in states:
        m = S == s
        olds = [p for p in st[s]['provinces'] if defs.get(p, {}).get('type') == 'land']
        k = len(olds)
        if not m.any():
            report.append(dict(state=s, problem='state has no land after the regrowth')); continue
        old0 = land0[y0:y1, x0:x1]
        mk = np.zeros(sub.shape, np.int32); labs = []
        # old provinces that still have a core inside the new state keep it as their seed
        for pid in olds:
            om = (sub == pid) & m & old0
            if not om.any(): continue
            dt = ndi.distance_transform_edt(np.pad(om, 1))[1:-1, 1:-1]
            core = dt > R_PROV
            if not core.any():
                yy, xx = np.unravel_index(np.argmax(dt), dt.shape); core = np.zeros_like(om); core[yy, xx] = True
            mk[core] = pid; labs.append(pid)
        # the rest are seeded by k-means in the state's land farthest from the kept seeds
        rest = [pid for pid in olds if pid not in labs]
        if rest:
            pts = np.argwhere(m & (mk == 0))
            if len(pts):
                if labs:
                    dseed = ndi.distance_transform_edt(mk == 0)
                    far = pts[dseed[pts[:, 0], pts[:, 1]] > 6] if (dseed[pts[:, 0], pts[:, 1]] > 6).any() else pts
                else:
                    far = pts
                cents = lloyd(far, min(len(rest), len(far)), RNG)
                used = set()
                for pid, (cy, cx) in zip(rest, cents):
                    order = np.argsort(((far - [cy, cx]) ** 2).sum(1))
                    for qi in order:
                        q = tuple(far[qi])
                        if q not in used and mk[q] == 0: break
                    used.add(q); mk[q] = pid
        lab = watershed(BB['province'], mk, mask=m, compactness=c_prov)
        # pixels no seed reached take the nearest province of the state
        if (m & (lab == 0)).any() and (lab > 0).any():
            _, (iy2, ix2) = ndi.distance_transform_edt(lab == 0, return_indices=True)
            fill = m & (lab == 0); lab[fill] = lab[iy2[fill], ix2[fill]]
        # a province left with no land takes half of the state's largest province
        for pid in olds:
            if (lab == pid).any(): continue
            vals, cnt = np.unique(lab[m], return_counts=True)
            big = vals[np.argmax(cnt)]; pts = np.argwhere(lab == big)
            if len(pts) < 8: continue
            c2 = lloyd(pts, 2, RNG)
            half = ((pts - c2[0]) ** 2).sum(1) > ((pts - c2[1]) ** 2).sum(1)
            lab[pts[half, 0], pts[half, 1]] = pid
        if s == KINGSON_CAPITAL and KINGSON_CAPITAL_VP in olds and zones:
            zk = [zm for zn, (zm, zs) in zones.items() if s in zs]
            if zk:
                yy_, xx_ = np.argwhere(zk[0] & (S == s)).mean(0).round().astype(int)
                if not (lab[yy_, xx_] > 0):
                    pts_ = np.argwhere((lab > 0) & m); q_ = pts_[((pts_ - [yy_, xx_]) ** 2).sum(1).argmin()]; yy_, xx_ = q_
                heart = lab[yy_, xx_]
                if heart != KINGSON_CAPITAL_VP:
                    a_, b_ = lab == heart, lab == KINGSON_CAPITAL_VP
                    lab[a_] = KINGSON_CAPITAL_VP; lab[b_] = heart
                result['areas']['kingson_capital'] = dict(state=s, victory_point=KINGSON_CAPITAL_VP, at=[int(x0 + xx_), int(y0 + yy_)], why="the owner's wish on relief C: Kingson a half circle, further south; the lead's ruling of 22 November")
        P[m] = lab[m]
        report.append(dict(state=s, holder=own.get(s), provinces=k, px=int(m.sum())))
    # write back into the map
    outside = ~area
    newsub = np.where(area, P, sub)
    ids[y0:y1, x0:x1] = newsub
    result['areas'][name] = dict(bounds=[x0, y0, x1, y1], states=len(states), report=report, held_states=frozen)
    return area, S

def area_states(box_xyxy, share=0.5, extra=()):
    x0, y0, x1, y1 = box_xyxy
    sub = ids0[y0:y1, x0:x1]
    cnt_in = {}
    vals, cnt = np.unique(sub, return_counts=True)
    for v, c in zip(vals, cnt):
        s = p2s.get(int(v))
        if s is not None and defs[int(v)]['type'] == 'land': cnt_in[s] = cnt_in.get(s, 0) + c
    tot = {}
    for s in cnt_in:
        tot[s] = int(np.isin(ids0, [p for p in st[s]['provinces']]).sum())
    out = sorted(s for s in cnt_in if cnt_in[s] >= share * max(1, tot[s]) and not st[s]['impassable'])
    return sorted(set(out) | set(extra))

# isles: the states on the pieces the coast regrowth touched, and the mainland states along row 2477
touched = np.unique(ids[new_land])
isle_states = sorted({p2s[int(p)] for p in touched if int(p) in p2s})
isle_states = sorted(set(isle_states) | set(area_states((320, 2140, 640, 2280), 0.6)) | set(area_states((480, 2440, 780, 2530), 0.6)) | set(area_states((560, 2360, 800, 2480), 0.6)))
regrow('isles', isle_states, (2100, 2560, 260, 800))

# wall: the states mostly inside the Wall's Kingson section, and Kingson's own states wherever they are today
KINGSON = sorted(s for s, h in own.items() if h == 'kingson')
wall_states = area_states((3190, 1340, 3500, 1730), 0.6, KINGSON)
# the area must be closed: add every state that the Kingson states' old land touches
yb0, yb1, xb0, xb1 = 1280, 1800, 3120, 3560
wK = F['wK'][yb0:yb1, xb0:xb1].astype(np.float32) > 0.5
hb_s = ndi.gaussian_filter(hnew[yb0:yb1, xb0:xb1], 2.0)
mk_k = np.zeros(wK.shape, np.int32)
mk_k[ndi.binary_erosion(wK, iterations=10)] = 1
mk_k[~ndi.binary_dilation(wK, iterations=34)] = 2
basin = watershed(hb_s, mk_k, mask=land[yb0:yb1, xb0:xb1]) == 1
basin = ndi.binary_opening(basin, np.ones((5, 5))); basin = ndi.binary_fill_holes(basin)
bl, bn = ndi.label(basin); basin = bl == (np.argmax(ndi.sum(basin, bl, range(1, bn + 1))) + 1)
ring_floor = basin & land[yb0:yb1, xb0:xb1]
result['areas']['kingson_basin_px'] = int(ring_floor.sum())
RING_GAP = 36   # px: the widest break in Kingson's ring that its border closes over (the east gap is about 25 px)
def ring_catchment(h, lsub, basin):
    """The basin's whole catchment on h: the catchments that hold the basin, and every hollow that spills into them over its lowest
    saddle, unless its floor lies below the basin's (the lowland outside the ring). Its edge lies on the crests round the basin. Where
    the ring is broken (a gap or an outlet narrower than RING_GAP across), the edge closes over the gap in an arc instead of following
    the outside's catchment into the floor; a faint smooth noise splits flat ground along an irregular line instead of a ruled one."""
    nz = ndi.gaussian_filter(np.random.default_rng(20261122).standard_normal(h.shape), 5); h = h + nz / nz.std()
    cat = watershed(h, mask=lsub)
    n = int(cat.max()) + 1
    cmin = np.asarray(ndi.minimum(h, cat, np.arange(n))); cmin[0] = 1e9
    sad = {}
    for a_, b_, ha_, hb_ in ((cat[:, :-1], cat[:, 1:], h[:, :-1], h[:, 1:]), (cat[:-1], cat[1:], h[:-1], h[1:])):
        m_ = (a_ != b_) & (a_ > 0) & (b_ > 0)
        for u, v, s in zip(a_[m_].tolist(), b_[m_].tolist(), np.maximum(ha_[m_], hb_[m_]).tolist()):
            k_ = (u, v) if u < v else (v, u)
            if s < sad.get(k_, 1e9): sad[k_] = s
    pour = {}
    for (u, v), s in sad.items():
        for c_, d_ in ((u, v), (v, u)):
            if s < pour.get(c_, (1e9, 0))[0]: pour[c_] = (s, d_)
    K = set(np.unique(cat[ndi.binary_erosion(basin, iterations=3)]).tolist()) - {0}
    floor = float(h[basin].min()) - 2.0
    grew = True
    while grew:
        grew = False
        for c_, (s, d_) in pour.items():
            if c_ not in K and d_ in K and cmin[c_] > floor: K.add(c_); grew = True
    z = np.isin(cat, list(K)) & lsub
    rl, rn = ndi.label(z); z = rl == (np.argmax(ndi.sum(z, rl, range(1, rn + 1))) + 1)
    R = RING_GAP // 2; yy, xx = np.mgrid[-R:R + 1, -R:R + 1]
    z = ndi.binary_closing(np.pad(z | basin, R + 1), yy ** 2 + xx ** 2 <= R * R)[R + 1:-R - 1, R + 1:-R - 1]
    z = ndi.binary_fill_holes(z) & lsub
    z = ndi.binary_opening(z, np.ones((5, 5)))
    rl, rn = ndi.label(z); return rl == (np.argmax(ndi.sum(z, rl, range(1, rn + 1))) + 1)
if os.environ.get('KINGSON_MODE', 'C') == 'C':
    # owner answers 116 and 117: Kingson lies wholly inside its ring of mountains (the Wall and the outer smaller ring), with its
    # borders inside the ring only, and its west side follows the ridge instead of E's ruled crest line. Kingson's land is the basin's
    # whole catchment, so its border runs on the crest of the Wall (west) and of the outer ring (east) and closes where they meet.
    ring_zone = ring_catchment(ndi.gaussian_filter(hnew[yb0:yb1, xb0:xb1], 3.0), land[yb0:yb1, xb0:xb1], basin)
    result['areas']['kingson_ring_px'] = int((ring_zone & ~ring_floor).sum())
    result['areas']['kingson_catchment_px'] = int(ring_zone.sum())
    ring_floor = ring_zone
KMODE = os.environ.get('KINGSON_MODE', 'C')   # C: the lead's ruling of 22 November: Kingson is E's half-circle basin
result['areas']['kingson_mode'] = KMODE
if KMODE == 'A':
    # the half circle plus as much of Kingson's own old land beside it as keeps Kingson's area
    kst = P2S[ids0[yb0:yb1, xb0:xb1]]
    k_old = np.isin(kst, KINGSON) & land0[yb0:yb1, xb0:xb1]
    need = int(k_old.sum()) - int(ring_floor.sum())
    if need > 0:
        d_b = ndi.distance_transform_edt(~ring_floor)
        cand = k_old & ~ring_floor
        order = np.argsort(d_b[cand])
        take = np.zeros(cand.sum(), bool); take[order[:need]] = True
        extra = np.zeros_like(cand); extra[cand] = take
        ring_floor = ring_floor | extra
    result['areas']['kingson_zone_px'] = int(ring_floor.sum())
if KMODE in ('A', 'C'):
    regrow('wall', wall_states, (yb0, yb1, xb0, xb1),
           zones={'kingson': (ring_floor, [s for s in wall_states if own.get(s) == 'kingson']),
                  'rest': (~ring_floor, [s for s in wall_states if own.get(s) != 'kingson'])},
           compensate=('yavieth', 'skribik') if KMODE == 'C' else ())
else:
    regrow('wall', wall_states, (yb0, yb1, xb0, xb1))

# ------------------------------------------------------------------ 4. clean-up: one piece per province, no 2x2 crossings
def fix_pieces(bounds):
    y0, y1, x0, x1 = bounds
    sub = ids[y0:y1, x0:x1].copy(); lsub = land[y0:y1, x0:x1]
    changed = 0
    for _ in range(6):
        moved = 0
        for p in np.unique(sub[lsub]):
            m = sub == p
            lab, n = ndi.label(m)
            if n <= 1: continue
            sizes = ndi.sum(m, lab, range(1, n + 1)); keep = int(np.argmax(sizes)) + 1
            for j in range(1, n + 1):
                if j == keep: continue
                piece = lab == j
                ring = ndi.binary_dilation(piece) & ~piece & lsub
                nb = sub[ring]; nb = nb[nb != p]
                same_state = [q for q in nb if p2s.get(int(q)) == p2s.get(int(p))]
                pool = same_state or list(nb)
                if pool:
                    vals, cnts = np.unique(np.array(pool), return_counts=True)
                    sub[piece] = vals[cnts.argmax()]; moved += 1
        # 2x2 blocks of four different provinces
        a, b, c, d = sub[:-1, :-1], sub[:-1, 1:], sub[1:, :-1], sub[1:, 1:]
        x4 = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
        for yy, xx in np.argwhere(x4):
            sub[yy, xx] = sub[yy, xx + 1]; moved += 1
        changed += moved
        if moved == 0: break
    ids[y0:y1, x0:x1] = sub
    return changed
def grow_small(bounds, min_px=30):
    y0, y1, x0, x1 = bounds
    sub = ids[y0:y1, x0:x1].copy(); lsub = land[y0:y1, x0:x1]; old = ids0[y0:y1, x0:x1]
    grown = 0
    for p in np.unique(sub[lsub]):
        p = int(p)
        if defs.get(p, {}).get('type') != 'land': continue
        if (sub == p).sum() >= min_px or (ids0 == p).sum() < min_px: continue
        s = p2s.get(p)
        for _ in range(12):
            m = sub == p
            if m.sum() >= min_px: break
            ring = ndi.binary_dilation(m) & ~m & lsub
            cand = [(int(q), int(c)) for q, c in zip(*np.unique(sub[ring], return_counts=True)) if p2s.get(int(q)) == s and (sub == q).sum() > 2 * min_px]
            if not cand: break
            q = max(cand, key=lambda kv: kv[1])[0]
            take = ring & (sub == q)
            trial = sub.copy(); trial[take] = p
            if ndi.label(trial == q)[1] == 1: sub = trial; grown += 1
            else: break
        m = sub == p
        if m.sum() < 10 and s is not None:
            # last resort: the province takes half of the largest province of its state; its own scraps join that province
            sp = [q for q in st[s]['provinces'] if q != p and (sub == q).sum() > 3 * min_px]
            if sp:
                q = max(sp, key=lambda q: (sub == q).sum())
                sub[m] = q
                pts = np.argwhere(sub == q)
                c2 = lloyd(pts, 2, RNG)
                half = ((pts - c2[0]) ** 2).sum(1) < ((pts - c2[1]) ** 2).sum(1)
                sub[pts[half, 0], pts[half, 1]] = p; grown += 1
                for who, other in ((p, q), (q, p)):
                    lab_, n_ = ndi.label(sub == who)
                    if n_ > 1:
                        szs = ndi.sum(sub == who, lab_, range(1, n_ + 1)); keep_ = int(np.argmax(szs)) + 1
                        sub[(lab_ > 0) & (lab_ != keep_)] = other
    ids[y0:y1, x0:x1] = sub
    return grown
result['checks']['cleanup_isles'] = fix_pieces((2100, 2560, 260, 800))
result['checks']['grown_small_isles'] = grow_small((2100, 2560, 260, 800))
result['checks']['grown_small_wall'] = grow_small((1280, 1800, 3120, 3560))
result['checks']['cleanup_isles'] += fix_pieces((2100, 2560, 260, 800))
result['checks']['cleanup_wall'] = result['checks'].get('cleanup_wall', 0) + fix_pieces((1280, 1800, 3120, 3560))
result['checks']['cleanup_wall'] = fix_pieces((1280, 1800, 3120, 3560))

# the game's own floor (the Linux run of 22 November): it logs "only 8 pixels around" for a province of 8 px and crashes on a one-pixel
# colour. A land province under MIN_GAME_PX that was larger today gets its share back: its state's provinces split the state's land
# again as a power diagram seeded at their present centres, where only the small provinces' weights grow, so the larger ones keep
# their shape. A sea province's stray piece under MIN_GAME_PX joins the sea beside it.
MIN_GAME_PX = 12
def even_states(bounds):
    y0, y1, x0, x1 = bounds
    out = []
    for s in sorted({p2s.get(int(q)) for q in np.unique(ids[y0:y1, x0:x1][land[y0:y1, x0:x1]])} - {None}):
        provs = [q for q in st[s]['provinces'] if defs.get(q, {}).get('type') == 'land']
        sizes = {q: int((ids == q).sum()) for q in provs}
        live = [q for q in provs if sizes[q] > 0]
        if not [q for q in live if sizes[q] < MIN_GAME_PX and (ids0 == q).sum() >= MIN_GAME_PX]: continue
        pts = np.argwhere(np.isin(ids, live))
        if len(pts) < MIN_GAME_PX * len(live):
            out.append(dict(state=s, px=len(pts), provinces=len(live), done=False)); continue
        c = np.array([np.argwhere(ids == q).mean(0) for q in live], np.float32)
        d2 = ((pts[:, None, :] - c[None]) ** 2).sum(-1)
        w = np.zeros(len(live), np.float32)
        a = np.array([live.index(int(q)) for q in ids[pts[:, 0], pts[:, 1]]])
        floor = int(MIN_GAME_PX * 1.5)
        for _ in range(400):
            n = np.bincount(a, minlength=len(live))
            if n.min() >= floor: break
            w += np.where(n < floor, 4.0, 0.0)
            a = (d2 - w[None]).argmin(1)
        ids[pts[:, 0], pts[:, 1]] = np.array(live)[a]
        out.append(dict(state=s, px=len(pts), before={str(q): sizes[q] for q in live}, after={str(q): int((ids == q).sum()) for q in live}, done=True))
    return out
def sea_strays(bounds):
    y0, y1, x0, x1 = bounds
    sub = ids[y0:y1, x0:x1]; ls = land[y0:y1, x0:x1]; moved = 0
    for q in np.unique(sub[~ls]):
        m = (sub == q) & ~ls; lab, n = ndi.label(m)
        if n <= 1: continue
        sizes = ndi.sum(m, lab, range(1, n + 1)); keep = int(np.argmax(sizes)) + 1
        for j in range(1, n + 1):
            piece = lab == j
            if j == keep or piece.sum() >= MIN_GAME_PX: continue
            ring = ndi.binary_dilation(piece) & ~piece
            nb = sub[ring & ~ls]; nb = nb[nb != q]
            if len(nb):
                vals, cnts = np.unique(nb, return_counts=True); sub[piece] = vals[cnts.argmax()]
            else:
                nb = sub[ring & ls]; vals, cnts = np.unique(nb, return_counts=True); sub[piece] = vals[cnts.argmax()]; ls[piece] = True
            moved += 1
    return moved
for _name, _b in (('isles', (2100, 2560, 260, 800)), ('wall', (1280, 1800, 3120, 3560))):
    result['checks']['evened_states_' + _name] = even_states(_b)
    result['checks']['cleanup_' + _name] += fix_pieces(_b)
    result['checks']['sea_strays_' + _name] = sea_strays(_b)

# ------------------------------------------------------------------ 5. regions, definitions, carry table, checks
LAND_REGIONS = {r for r, pr in rg.items() if pr and defs.get(pr[0], {}).get('type') == 'land'}
changed_prov = np.unique(np.concatenate([ids[ids != ids0], ids0[ids != ids0]]))
changed_states = sorted({p2s[int(p)] for p in changed_prov if int(p) in p2s})
for s in changed_states:
    m = np.isin(ids, st[s]['provinces'])
    if not m.any():
        result['checks'].setdefault('states_without_land', []).append(s); continue
    oldr = sorted({p2r.get(p) for p in st[s]['provinces']})
    vals, cnt = np.unique(P2R[ids0[m & land0]], return_counts=True)
    if len(vals) == 0: continue
    best = int(vals[np.argmax(cnt)])
    if oldr != [best]:
        result['region_moves'].append(dict(state=s, provinces=st[s]['provinces'], from_regions=oldr, to_region=best))
    # carry: shares of the new state's land by old holder
    oldst = P2S[ids0[m & land0]]
    vs, cs = np.unique(oldst, return_counts=True)
    byh = {}
    for v, c in zip(vs, cs): byh[own.get(int(v), 'none')] = byh.get(own.get(int(v), 'none'), 0) + int(c)
    tot = max(1, sum(byh.values()))
    top = max(byh, key=byh.get) if byh else None
    result['carry'].append(dict(state=s, holder=own.get(s), px=int(m.sum()), old_px=int(np.isin(ids0, st[s]['provinces']).sum()),
                                shares={k: round(v / tot, 3) for k, v in sorted(byh.items(), key=lambda kv: -kv[1])},
                                largest_share_holder=top, kept_by_identity=top != own.get(s)))
def region_after(r):
    pr = set(rg[r])
    for mv in result['region_moves']:
        if r in mv['from_regions']: pr -= set(mv['provinces'])
        if r == mv['to_region']: pr |= set(mv['provinces'])
    return sorted(pr)
for _ in range(3):
    touched_r = sorted({r for mv in result['region_moves'] for r in mv['from_regions'] + [mv['to_region']]} | {p2r[int(p)] for p in changed_prov if int(p) in p2r})
    fixes = 0
    for r in touched_r:
        pr = region_after(r)
        mreg = np.isin(ids, pr)
        lb, nb = ndi.label(mreg, structure=np.ones((3, 3)))
        before_n = ndi.label(np.isin(ids0, rg[r]), structure=np.ones((3, 3)))[1]
        if nb <= before_n: continue
        sizes = ndi.sum(mreg, lb, range(1, nb + 1))
        for j in np.argsort(sizes)[: nb - before_n]:
            piece = lb == (j + 1)
            for s in sorted({int(P2S[int(p)]) for p in np.unique(ids[piece])}):
                if s < 0: continue
                sm_ = np.isin(ids, st[s]['provinces'])
                if (sm_ & ~piece).sum() > 0.1 * sm_.sum(): continue
                ring = ndi.binary_dilation(sm_, np.ones((3, 3))) & ~sm_
                around = P2R[ids[ring]]; around = around[(around >= 0) & (around != r)]
                land_around = [a for a in around if a in LAND_REGIONS]
                if not land_around: continue
                v, c = np.unique(land_around, return_counts=True); to = int(v[c.argmax()])
                result['region_moves'] = [mv for mv in result['region_moves'] if mv['state'] != s]
                result['region_moves'].append(dict(state=s, provinces=st[s]['provinces'], from_regions=sorted({p2r.get(p) for p in st[s]['provinces']}), to_region=to, why='cut off inside another region'))
                fixes += 1
    if not fixes: break

# terrain of changed land provinces: majority of E's terrain index, mapped to E's definition names by vote
E_defs = {}
for line in open(os.path.join(E_MAP, 'definition.csv'), encoding='utf-8', errors='replace'):
    p = line.rstrip('\r\n').split(';')
    if len(p) >= 8 and p[0].isdigit(): E_defs[int(p[0])] = p
idx_name = {}
vote = {}
sample = np.unique(ids0[2000:2200, 2000:3600])
for p in np.unique(ids0[::4, ::4]):
    p = int(p)
    if p not in E_defs or E_defs[p][4] != 'land': continue
    m = ids0[::4, ::4] == p
    v = np.bincount(TE[::4, ::4][m]).argmax()
    vote.setdefault(int(v), {}).setdefault(E_defs[p][6], 0); vote[int(v)][E_defs[p][6]] += 1
idx_name = {k: max(v, key=v.get) for k, v in vote.items()}
sea_ids = np.array(sorted(i for i, d in defs.items() if d['type'] == 'sea'))
seamask = np.isin(ids, sea_ids)
near_sea = ndi.binary_dilation(seamask)
for p in changed_prov:
    p = int(p); d = defs.get(p)
    if not d or d['type'] != 'land': continue
    m = ids == p
    if not m.any():
        result['checks'].setdefault('vanished', []).append(p); continue
    t = idx_name.get(int(np.bincount(TE2[m]).argmax()), E_defs.get(p, [None] * 8)[6])
    if E_defs.get(p, [None] * 8)[6] in ('urban',): t = 'urban'
    coastal = 'true' if (near_sea & m).any() else 'false'
    if t != E_defs.get(p, [None] * 8)[6] or coastal != d['coastal']:
        result['definition'].append(dict(id=p, terrain=t, coastal=coastal, was=[E_defs.get(p, [None] * 8)[6], d['coastal']]))

# checks
def comps_of(mask): return ndi.label(mask, structure=np.ones((3, 3)))[1]
reg_before, reg_after = {}, {}
for r in sorted({m['to_region'] for m in result['region_moves']} | {r for m in result['region_moves'] for r in m['from_regions']} | {p2r.get(int(p)) for p in changed_prov if int(p) in p2r}):
    if r is None: continue
    pr = rg[r]
    after_pr = set(pr)
    for mv in result['region_moves']:
        if r in mv['from_regions']: after_pr -= set(mv['provinces'])
        if r == mv['to_region']: after_pr |= set(mv['provinces'])
    reg_before[r] = comps_of(np.isin(ids0, pr)); reg_after[r] = comps_of(np.isin(ids, sorted(after_pr)))
result['checks']['region_pieces'] = {str(r): [reg_before[r], reg_after[r]] for r in reg_before}
result['checks']['regions_split_more'] = [r for r in reg_before if reg_after[r] > reg_before[r]]
# provinces: one piece, size
small, split = [], []
for p in changed_prov:
    p = int(p); m = ids == p
    if not m.any() or defs[p]['type'] != 'land': continue
    n = ndi.label(m)[1]
    if n > 1: split.append(p)
    if m.sum() < 30: small.append((p, int(m.sum())))
result['checks']['provinces_in_pieces'] = split
result['checks']['provinces_under_30px'] = small
result['checks']['provinces_under_30px_new'] = [(p, n) for p, n in small if (ids0 == p).sum() >= 30]
result['checks']['provinces_under_game_floor'] = [(p, n) for p, n in small if n < MIN_GAME_PX]
_iso = (ids != np.roll(ids, 1, 0)) & (ids != np.roll(ids, -1, 0)) & (ids != np.roll(ids, 1, 1)) & (ids != np.roll(ids, -1, 1))
_iso[0] = _iso[-1] = False
result['checks']['one_pixel_provinces'] = [dict(x=int(x), y=int(y), province=int(ids[y, x])) for y, x in zip(*np.nonzero(_iso))]
a, b, c, d = ids[:-1, :-1], ids[:-1, 1:], ids[1:, :-1], ids[1:, 1:]
x4 = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
result['checks']['x_crossings_in_areas'] = int(x4[2100:2559, 260:800].sum() + x4[1280:1800, 3120:3560].sum())
# realms one body on land inside the areas (before and after)
def realm_pieces(idarr, keys):
    out = {}
    sarr = None
    for k in keys:
        ss = [s for s, h in own.items() if h == k]
        pv = [p for s in ss for p in st.get(s, {}).get('provinces', [])]
        out[k] = comps_of(np.isin(idarr, pv) & np.isin(idarr, LAND_IDS))
    return out
keys = sorted({own.get(s) for s in changed_states if own.get(s) not in (None, 'wild')})
rb, ra = realm_pieces(ids0, keys), realm_pieces(ids, keys)
result['checks']['realm_pieces'] = {k: [rb[k], ra[k]] for k in keys}
result['checks']['realms_more_pieces'] = [k for k in keys if ra[k] > rb[k]]
# rails: consecutive provinces must touch
adj_pairs = set()
for arr in (ids,):
    for (u, v) in ((arr[:, :-1], arr[:, 1:]), (arr[:-1, :], arr[1:, :])):
        m = u != v
        pr = np.unique(np.stack([np.minimum(u[m], v[m]), np.maximum(u[m], v[m])], 1), axis=0)
        adj_pairs |= set(map(tuple, pr.tolist()))
broken = []
for i, line in enumerate(open(os.path.join(ROOT, 'map', 'railways.txt'), encoding='utf-8')):
    f = [int(x) for x in line.split()]
    if len(f) < 3: continue
    pv = f[2:]
    for u, v in zip(pv, pv[1:]):
        if (min(u, v), max(u, v)) not in adj_pairs and (u in changed_prov or v in changed_prov):
            broken.append(dict(line=i + 1, pair=[u, v]))
result['checks']['rail_steps_not_touching'] = broken
adj_broken = []
for i, line in enumerate(open(os.path.join(ROOT, 'map', 'adjacencies.csv'), encoding='utf-8', errors='replace')):
    f = line.strip().split(';')
    if i == 0 or len(f) < 3 or not f[0].lstrip('-').isdigit(): continue
    u, v = int(f[0]), int(f[1])
    if (u in changed_prov or v in changed_prov) and f[2] in ('', 'impassable') and (min(u, v), max(u, v)) not in adj_pairs:
        adj_broken.append(dict(line=i + 1, pair=[u, v], type=f[2]))
result['checks']['adjacency_rows_not_touching'] = adj_broken
# naval bases: the state must still have a province beside the named sea province
nav = []
for line in open(os.path.join(ROOT, 'map', 'buildings.txt'), encoding='utf-8', errors='replace'):
    f = line.strip().split(';')
    if len(f) >= 7 and f[1] == 'naval_base_spawn' and int(f[0]) in changed_states and int(f[6]) > 0:
        s, seap = int(f[0]), int(f[6])
        ok = any((min(p, seap), max(p, seap)) in adj_pairs for p in st[s]['provinces'])
        if not ok: nav.append(dict(state=s, sea=seap))
result['checks']['naval_base_without_sea_neighbour'] = nav
# every naval base of history/states stands on a province that is still on the map and touches a sea province
_sea = set(sea_ids.tolist()); _present = set(np.unique(ids).tolist())
result['checks']['naval_bases_off_coast'] = [dict(province=p, state=s) for p, s in sorted(NAVAL.items())
                                             if p not in _present or not any((min(p, q), max(p, q)) in adj_pairs for q in _sea)]

np.save(os.path.join(WORK, 'ids_new.npy'), ids); np.save(os.path.join(WORK, 'height_new.npy'), hnew)
np.save(os.path.join(WORK, 'terrain_new.npy'), TE2); np.save(os.path.join(WORK, 'rivers_new.npy'), RV2); np.save(os.path.join(WORK, 'land_new.npy'), land)
json.dump(result, open(os.path.join(WORK, 'pilot_result.json'), 'w', encoding='utf-8'), indent=1, default=int)
print('new land px', result['areas']['new_land_px'], '| changed provinces', len(changed_prov), '| states', len(changed_states))
print('checks:', {k: (v if not isinstance(v, (list, dict)) or len(v) < 12 else f'{len(v)} items') for k, v in result['checks'].items()})
print('region moves', len(result['region_moves']), '| definition changes', len(result['definition']))
result['checks']['held_realms'] = sorted(FROZEN_REALMS)
realm_area = {}
for (by0, by1, bx0, bx1) in ((2100, 2560, 260, 800), (1280, 1800, 3120, 3560)):
    s0 = P2S[ids0[by0:by1, bx0:bx1]]; s1 = P2S[ids[by0:by1, bx0:bx1]]
    l0 = land0[by0:by1, bx0:bx1]; l1 = land[by0:by1, bx0:bx1]
    for s in np.unique(np.concatenate([s0[l0], s1[l1]])):
        if s < 0: continue
        k = own.get(int(s), 'none'); e = realm_area.setdefault(k, [0, 0, set()])
        e[0] += int(((s0 == s) & l0).sum()); e[1] += int(((s1 == s) & l1).sum()); e[2].add(int(s))
rows = []
for k, (a0, a1, ss) in sorted(realm_area.items()):
    mean_state = max(1, a0 / max(1, len(ss)))
    rows.append(dict(realm=k, before=a0, after=a1, change=a1 - a0, states_worth=round((a1 - a0) / mean_state, 2)))
result['checks']['realm_areas'] = rows
result['checks']['ruled_border_px'] = RULED_PX
json.dump(result, open(os.path.join(WORK, 'pilot_result.json'), 'w', encoding='utf-8'), indent=1, default=int)
print('carry where identity differs from the largest share:', [c['state'] for c in result['carry'] if c['kept_by_identity']])

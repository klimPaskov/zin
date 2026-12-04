"""World build: states and provinces regrown along the land over the whole map (world-build lane, 27 November 2026).

The map rebuild pilot's method (docs/plans/map_rebuild/pilot.md, worker 6's pilot_build.py) run map-wide on relief E4: a barrier image
from crests, scarps and E4's rivers; every state keeps the core of its land and the band round it is redrawn by a watershed with a
compactness term, pulled toward roster v2 pass 13e's realm borders (wb_common.ownership); no strips, rings or thin arms; provinces
regrown inside each state on the same barrier; the game's province floor. The map is cut into square tiles in two passes, the second
offset by half a tile, so every border between two states that fit in one tile is redrawn at least once.

Base: WB_ROOT (default the pilot's written root, C:\\zpilot\\mods\\zinpilot, which already holds the pilot's two regrown boxes; their
states are held). Every state keeps its id, holder, provinces (by id) and province count; a state may change its strategic region to
the one its new land mostly lies in. Writes into WORK: ids_new.npy, height_new.npy, terrain_new.npy, rivers_new.npy, land_new.npy,
pilot_result.json (the pilot's file names, so the pilot's files and checks scripts read it). Deterministic, seed 20261122.

    WB_TILE=640 python -B world_regrow.py
"""
import os, sys, json, math
import numpy as np
from scipy import ndimage as ndi
from scipy.optimize import linear_sum_assignment
from skimage.segmentation import watershed
from skimage.feature import hessian_matrix, hessian_matrix_eigvals
from PIL import Image
from wb_common import *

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
OLD_PX = np.bincount(np.clip(ids0, 0, None).ravel(), minlength=MAXID)   # each province's pixels on the base map
P2S = np.full(MAXID, -1, np.int32); P2R = np.full(MAXID, -1, np.int32)
for _p, _s in p2s.items(): P2S[_p] = _s
for _p, _r in p2r.items(): P2R[_p] = _r
REALM_NO = {k: i + 1 for i, k in enumerate(sorted({h for h in own.values() if h}))}
hE = heightmap_E().astype(np.float32)
TE = np.array(Image.open(os.path.join(E_MAP, 'terrain.bmp')))
RV = rivers_E().copy()
RUN = run_E()
result = dict(seed=20261122, areas={}, carry=[], region_moves=[], definition=[], checks={})
result['base_root'] = ROOT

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


# ------------------------------------------------------------------ 1. no coast change in this pass (the pilot's coasts are in the base)
new_land = np.zeros_like(land0)
land = land0.copy()
hnew = hE.copy()
TE2 = TE.copy()
RV2 = RV.copy()
NAVAL = naval_base_provinces()
result['areas']['new_land_px'] = 0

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
# ------------------------------------------------------------------ 4. clean-up: one piece per province, no 2x2 crossings
def fix_pieces(bounds, only=None):
    # map-wide: only the provinces of states regrown wholly inside the tile (only), each worked in its own bounding box; a stray piece
    # goes to a province of its own state, and a 2x2 crossing is mended only inside one regrown state
    y0, y1, x0, x1 = bounds
    sub = ids[y0:y1, x0:x1].copy(); lsub = land[y0:y1, x0:x1]
    keep_states = None if only is None else set(only)
    changed = 0
    for _ in range(6):
        moved = 0
        objs = ndi.find_objects(np.clip(sub, 0, None) + 1)
        for p in np.unique(sub[lsub]):
            p = int(p)
            if keep_states is not None and p2s.get(p) not in keep_states: continue
            o = objs[p] if p < len(objs) else None
            if o is None: continue
            by0, by1 = max(0, o[0].start - 1), min(sub.shape[0], o[0].stop + 1)
            bx0, bx1 = max(0, o[1].start - 1), min(sub.shape[1], o[1].stop + 1)
            sb = sub[by0:by1, bx0:bx1]; lb = lsub[by0:by1, bx0:bx1]
            m = sb == p
            lab, n = ndi.label(m)
            if n <= 1: continue
            sizes = ndi.sum(m, lab, range(1, n + 1)); keepj = int(np.argmax(sizes)) + 1
            for j in range(1, n + 1):
                if j == keepj: continue
                piece = lab == j
                ring = ndi.binary_dilation(piece) & ~piece & lb
                nb = sb[ring]; nb = nb[nb != p]
                same_state = [q for q in nb if p2s.get(int(q)) == p2s.get(p)]
                pool = same_state or ([] if keep_states is not None else list(nb))
                if pool:
                    vals, cnts = np.unique(np.array(pool), return_counts=True)
                    sb[piece] = vals[cnts.argmax()]; moved += 1
        # 2x2 blocks of four different provinces
        a, b, c, d = sub[:-1, :-1], sub[:-1, 1:], sub[1:, :-1], sub[1:, 1:]
        x4 = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
        for yy, xx in np.argwhere(x4):
            u, v = int(sub[yy, xx]), int(sub[yy, xx + 1])
            if keep_states is not None and not (p2s.get(u) in keep_states and p2s.get(u) == p2s.get(v)): continue
            sub[yy, xx] = v; moved += 1
        changed += moved
        if moved == 0: break
    ids[y0:y1, x0:x1] = sub
    return changed
def grow_small(bounds, min_px=30, only=None):
    # map-wide: only the provinces of states regrown wholly inside the tile (only), so a province cut by the tile's edge is never
    # mistaken for a small one
    y0, y1, x0, x1 = bounds
    sub = ids[y0:y1, x0:x1].copy(); lsub = land[y0:y1, x0:x1]; old = ids0[y0:y1, x0:x1]
    grown = 0
    cnt = np.bincount(np.clip(sub, 0, None).ravel(), minlength=MAXID)
    keep = None if only is None else set(only)
    for p in np.unique(sub[lsub]):
        p = int(p)
        if defs.get(p, {}).get('type') != 'land': continue
        if keep is not None and p2s.get(p) not in keep: continue
        if cnt[p] >= min_px or OLD_PX[p] < min_px: continue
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
# the game's own floor (the Linux run of 22 November): it logs "only 8 pixels around" for a province of 8 px and crashes on a one-pixel
# colour. A land province under MIN_GAME_PX that was larger today gets its share back: its state's provinces split the state's land
# again as a power diagram seeded at their present centres, where only the small provinces' weights grow, so the larger ones keep
# their shape. A sea province's stray piece under MIN_GAME_PX joins the sea beside it.
MIN_GAME_PX = 12
def even_states(bounds, only=None):
    # map-wide: works inside the tile (a view of ids), on the states regrown wholly inside it (only); province sizes by bincount
    y0, y1, x0, x1 = bounds
    out = []
    sub = ids[y0:y1, x0:x1]
    cnt = np.bincount(np.clip(sub, 0, None).ravel(), minlength=MAXID)
    cand = sorted({p2s.get(int(q)) for q in np.unique(sub[land[y0:y1, x0:x1]])} - {None})
    if only is not None: cand = [s for s in cand if s in set(only)]
    for s in cand:
        provs = [q for q in st[s]['provinces'] if defs.get(q, {}).get('type') == 'land']
        sizes = {q: int(cnt[q]) for q in provs}
        live = [q for q in provs if sizes[q] > 0]
        if not [q for q in live if sizes[q] < MIN_GAME_PX and OLD_PX[q] >= MIN_GAME_PX]: continue
        pts = np.argwhere(np.isin(sub, live))
        if len(pts) < MIN_GAME_PX * len(live):
            out.append(dict(state=s, px=len(pts), provinces=len(live), done=False)); continue
        c = np.array([np.argwhere(sub == q).mean(0) for q in live], np.float32)
        d2 = ((pts[:, None, :] - c[None]) ** 2).sum(-1)
        w = np.zeros(len(live), np.float32)
        a = np.array([live.index(int(q)) for q in sub[pts[:, 0], pts[:, 1]]])
        floor = int(MIN_GAME_PX * 1.5)
        for _ in range(400):
            n = np.bincount(a, minlength=len(live))
            if n.min() >= floor: break
            w += np.where(n < floor, 4.0, 0.0)
            a = (d2 - w[None]).argmin(1)
        sub[pts[:, 0], pts[:, 1]] = np.array(live)[a]
        out.append(dict(state=s, px=len(pts), before={str(q): sizes[q] for q in live}, after={str(q): int((sub == q).sum()) for q in live}, done=True))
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

# ------------------------------------------------------------------ 3b. the map-wide tiles
# held: the pilot's two boxes (already regrown and accepted), impassable states, and realms a run_loop round found split
_ps = os.path.join(WORK, 'pilot_states.json')
PILOT_STATES = set(json.load(open(_ps))) if os.path.exists(_ps) else set()
IMPASSABLE = {s for s, v in st.items() if v['impassable']}
TILE = int(os.environ.get('WB_TILE', '640'))
ONLY = os.environ.get('WB_ONLY')   # x0,y0,x1,y1: limit the tiles to a box (trial runs)
ONLY = [int(v) for v in ONLY.split(',')] if ONLY else None
result['tiles'] = []
for _pass, (_oy, _ox) in enumerate(((0, 0), (TILE // 2, TILE // 2))):
    SF = np.where(land, P2S[np.clip(ids, 0, MAXID - 1)], -1)
    objs = ndi.find_objects(SF + 1)
    bbox = {i: o for i, o in enumerate(objs) if o is not None}   # label s + 1 sits at index s
    for ty in range(-_oy, H, TILE):
        for tx in range(-_ox, W, TILE):
            y0, y1, x0, x1 = max(0, ty), min(H, ty + TILE), max(0, tx), min(W, tx + TILE)
            if ONLY and (x1 <= ONLY[0] or x0 >= ONLY[2] or y1 <= ONLY[1] or y0 >= ONLY[3]): continue
            if y1 - y0 < 40 or x1 - x0 < 40: continue
            states = []
            for s, (sy, sx) in bbox.items():
                if s in PILOT_STATES or s in IMPASSABLE or s not in st: continue
                if sy.start >= y0 + 2 and sy.stop <= y1 - 2 and sx.start >= x0 + 2 and sx.stop <= x1 - 2:
                    states.append(int(s))
            if len(states) < 2: continue
            name = f'p{_pass}_{x0}_{y0}'
            regrow(name, sorted(states), (y0, y1, x0, x1))
            b = (y0, y1, x0, x1)
            rec = dict(name=name, bounds=[x0, y0, x1, y1], states=len(states))
            rec['cleanup'] = fix_pieces(b, states)
            rec['grown_small'] = grow_small(b, only=states)
            rec['evened'] = len(even_states(b, states))
            rec['cleanup'] += fix_pieces(b, states)
            # no sea_strays: this pass moves no coast, so no sea province changes (and a sea province cut by the tile's edge is not a stray)
            result['tiles'].append(rec)
            print(name, len(states), 'states', flush=True)
result['checks']['cleanup_isles'] = 0

# ------------------------------------------------------------------ 5. regions, definitions, carry table, checks
LAND_REGIONS = {r for r, pr in rg.items() if pr and defs.get(pr[0], {}).get('type') == 'land'}
changed_prov = np.unique(np.concatenate([ids[ids != ids0], ids0[ids != ids0]]))
# bounding boxes of every province before and after, so each mask below is worked in its own box, not over the whole map
OBJ0 = ndi.find_objects(np.clip(ids0, 0, None) + 1); OBJ1 = ndi.find_objects(np.clip(ids, 0, None) + 1)
def box(provs, pad=1):
    ys0 = xs0 = 10 ** 9; ys1 = xs1 = -1
    for objs in (OBJ0, OBJ1):
        for p in provs:
            p = int(p)
            o = objs[p] if 0 <= p < len(objs) else None
            if o is None: continue
            ys0 = min(ys0, o[0].start); ys1 = max(ys1, o[0].stop); xs0 = min(xs0, o[1].start); xs1 = max(xs1, o[1].stop)
    if ys1 < 0: return (slice(0, 0), slice(0, 0))
    return (slice(max(0, ys0 - pad), min(H, ys1 + pad)), slice(max(0, xs0 - pad), min(W, xs1 + pad)))
changed_states = sorted({p2s[int(p)] for p in changed_prov if int(p) in p2s})
for s in changed_states:
    sl = box(st[s]['provinces'])
    m = np.isin(ids[sl], st[s]['provinces'])
    if not m.any():
        result['checks'].setdefault('states_without_land', []).append(s); continue
    oldr = sorted({p2r.get(p) for p in st[s]['provinces']})
    vals, cnt = np.unique(P2R[ids0[sl][m & land0[sl]]], return_counts=True)
    if len(vals) == 0: continue
    best = int(vals[np.argmax(cnt)])
    if oldr != [best]:
        result['region_moves'].append(dict(state=s, provinces=st[s]['provinces'], from_regions=oldr, to_region=best))
    # carry: shares of the new state's land by old holder
    oldst = P2S[ids0[sl][m & land0[sl]]]
    vs, cs = np.unique(oldst, return_counts=True)
    byh = {}
    for v, c in zip(vs, cs): byh[own.get(int(v), 'none')] = byh.get(own.get(int(v), 'none'), 0) + int(c)
    tot = max(1, sum(byh.values()))
    top = max(byh, key=byh.get) if byh else None
    result['carry'].append(dict(state=s, holder=own.get(s), px=int(m.sum()), old_px=int(sum(OLD_PX[p] for p in st[s]['provinces'])),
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
        slr = box(list(pr) + list(rg[r]))
        mreg = np.isin(ids[slr], pr)
        lb, nb = ndi.label(mreg, structure=np.ones((3, 3)))
        before_n = ndi.label(np.isin(ids0[slr], rg[r]), structure=np.ones((3, 3)))[1]
        if nb <= before_n: continue
        # a region now in more pieces: work on the whole map for this rare case
        mreg = np.isin(ids, pr); lb, nb = ndi.label(mreg, structure=np.ones((3, 3)))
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
    slp = box([p])
    m = ids[slp] == p
    if not m.any():
        result['checks'].setdefault('vanished', []).append(p); continue
    t = idx_name.get(int(np.bincount(TE2[slp][m]).argmax()), E_defs.get(p, [None] * 8)[6])
    if E_defs.get(p, [None] * 8)[6] in ('urban',): t = 'urban'
    coastal = 'true' if (near_sea[slp] & m).any() else 'false'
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
    slr = box(list(pr) + list(after_pr))
    reg_before[r] = comps_of(np.isin(ids0[slr], pr)); reg_after[r] = comps_of(np.isin(ids[slr], sorted(after_pr)))
result['checks']['region_pieces'] = {str(r): [reg_before[r], reg_after[r]] for r in reg_before}
result['checks']['regions_split_more'] = [r for r in reg_before if reg_after[r] > reg_before[r]]
# provinces: one piece, size
small, split = [], []
for p in changed_prov:
    p = int(p); m = ids[box([p])] == p
    if not m.any() or defs[p]['type'] != 'land': continue
    n = ndi.label(m)[1]
    if n > 1: split.append(p)
    if m.sum() < 30: small.append((p, int(m.sum())))
result['checks']['provinces_in_pieces'] = split
result['checks']['provinces_under_30px'] = small
result['checks']['provinces_under_30px_new'] = [(p, n) for p, n in small if OLD_PX[p] >= 30]
result['checks']['provinces_under_game_floor'] = [(p, n) for p, n in small if n < MIN_GAME_PX]
_iso = (ids != np.roll(ids, 1, 0)) & (ids != np.roll(ids, -1, 0)) & (ids != np.roll(ids, 1, 1)) & (ids != np.roll(ids, -1, 1))
_iso[0] = _iso[-1] = False
result['checks']['one_pixel_provinces'] = [dict(x=int(x), y=int(y), province=int(ids[y, x])) for y, x in zip(*np.nonzero(_iso))]
a, b, c, d = ids[:-1, :-1], ids[:-1, 1:], ids[1:, :-1], ids[1:, 1:]
x4 = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
result['checks']['x_crossings_in_areas'] = int((x4 & land[:-1, :-1]).sum())
# realms one body on land inside the areas (before and after)
def realm_pieces(idarr, keys):
    out = {}
    sarr = None
    for k in keys:
        ss = [s for s, h in own.items() if h == k]
        pv = [p for s in ss for p in st.get(s, {}).get('provinces', [])]
        slk = box(pv)
        out[k] = comps_of(np.isin(idarr[slk], pv) & np.isin(idarr[slk], LAND_IDS))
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
_s0 = np.where(land0, P2S[np.clip(ids0, 0, MAXID - 1)], -1); _s1 = np.where(land, P2S[np.clip(ids, 0, MAXID - 1)], -1)
_c0 = np.bincount(_s0[_s0 >= 0], minlength=MAXID); _c1 = np.bincount(_s1[_s1 >= 0], minlength=MAXID)
for s in set(np.nonzero(_c0)[0].tolist()) | set(np.nonzero(_c1)[0].tolist()):
    k = own.get(int(s), 'none'); e = realm_area.setdefault(k, [0, 0, set()])
    e[0] += int(_c0[s]); e[1] += int(_c1[s]); e[2].add(int(s))
rows = []
for k, (a0, a1, ss) in sorted(realm_area.items()):
    mean_state = max(1, a0 / max(1, len(ss)))
    rows.append(dict(realm=k, before=a0, after=a1, change=a1 - a0, states_worth=round((a1 - a0) / mean_state, 2)))
result['checks']['realm_areas'] = rows
result['checks']['ruled_border_px'] = RULED_PX
json.dump(result, open(os.path.join(WORK, 'pilot_result.json'), 'w', encoding='utf-8'), indent=1, default=int)
print('carry where identity differs from the largest share:', [c['state'] for c in result['carry'] if c['kept_by_identity']])

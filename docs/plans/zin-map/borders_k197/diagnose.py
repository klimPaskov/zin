"""K197: every land border between two realms, measured on the game's own map. python diagnose.py [root] [--maps DIR] [--owners FILE] [--out DIR] [--show TAG] -> report.json, report.md
(beside this script, or in --out). Read-only: map/provinces.bmp, map/definition.csv, history/states.

For each pair of realms that share a land border (owners from the state files):
  straight  the longest run of the border within STRAIGHT_TOL px of one straight line (a cut of the province raster along a
            ruled line), its length in px and how many province-pair edges it runs along; flagged at >= STRAIGHT_EDGES edges
  stairs    the length of the border made of axis-aligned steps: alternating horizontal and vertical pieces, each 3 to 24 px,
            at least STAIR_STEPS in a row (a raster cut that follows a grid rather than the land)
  arms      for each realm, the land it holds in parts thinner than 2 * ARM_R + 1 px (lost to an opening with a disk of radius
            ARM_R), as pieces of at least ARM_MIN px, with their neighbouring realm; and the realm's necks (articulation provinces)
The worst twenty are ranked by a score that adds the flagged straight length, the stair length and the arm area / 10.
"""
import csv, json, os, re, sys
from collections import defaultdict
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
ROOT = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))
HERE = os.path.dirname(os.path.abspath(__file__))
OPT = {sys.argv[i]: sys.argv[i + 1] for i in range(1, len(sys.argv) - 1) if sys.argv[i] in ('--maps', '--owners', '--out', '--show')}
MAPS = OPT.get('--maps', os.path.join(ROOT, 'map'))     # a planned redraw's provinces.bmp instead of the mod's
OUTD = OPT.get('--out', HERE)                          # where report.json and report.md go
STRAIGHT_TOL, STRAIGHT_MIN_PX, STRAIGHT_EDGES, GAP = 2.0, 60, 12, 6
STAIR_STEPS, STAIR_MIN, STAIR_MAX = 4, 3, 24
ARM_R, ARM_MIN = 4, 60

# provinces, land, owners
im = np.asarray(Image.open(os.path.join(MAPS, 'provinces.bmp')).convert('RGB'))
H, W = im.shape[:2]
key = (im[:, :, 0].astype(np.uint32) << 16) | (im[:, :, 1].astype(np.uint32) << 8) | im[:, :, 2]
del im
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid), np.uint32); vs = np.array([cid[k] for k in sorted(cid)], np.int32)
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(H, W)
del key
owner_of, tags = {}, {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read()
    o = re.search(r'\bowner\s*=\s*(\w+)', t)
    if not o: continue
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): owner_of[int(p)] = o.group(1)
if '--owners' in OPT:                                   # a planned reassignment laid over the state files
    for p, t in json.load(open(OPT['--owners'], encoding='utf-8')).items(): owner_of[int(p)] = t
names = sorted(set(owner_of.values())); code = {n: i + 1 for i, n in enumerate(names)}
lut = np.zeros(int(ids.max()) + 1, np.uint16)
for p, o in owner_of.items():
    if p < len(lut) and ptype.get(p) == 'land': lut[p] = code[o]
own = lut[ids]
name_of = {v: k for k, v in code.items()}

# border cells: the edge between two horizontally or vertically adjacent pixels of different realms (both land)
pairs = defaultdict(list)       # (a, b) -> list of (x2, y2, provinces) with x2, y2 the edge midpoint doubled
for axis in (0, 1):
    A = own[:, :-1] if axis == 0 else own[:-1, :]
    B = own[:, 1:] if axis == 0 else own[1:, :]
    PA = ids[:, :-1] if axis == 0 else ids[:-1, :]
    PB = ids[:, 1:] if axis == 0 else ids[1:, :]
    m = (A != B) & (A > 0) & (B > 0)
    ys, xs = np.nonzero(m)
    a, b = A[m], B[m]; pa, pb = PA[m], PB[m]
    lo, hi = np.minimum(a, b), np.maximum(a, b)
    x2 = 2 * xs + (1 if axis == 0 else 0); y2 = 2 * ys + (0 if axis == 0 else 1)
    pl, ph = np.minimum(pa, pb), np.maximum(pa, pb)
    order = np.lexsort((hi, lo))
    for i in order: pairs[(int(lo[i]), int(hi[i]))].append((int(x2[i]), int(y2[i]), int(axis), int(pl[i]), int(ph[i])))


def straight_runs(pts):
    """Greedy RANSAC: the longest run of points within STRAIGHT_TOL of one line, gaps under GAP px; repeated on what is left."""
    P = np.array([(x / 2, y / 2) for x, y, *_ in pts]); prov = [(pl, ph) for *_, pl, ph in pts]
    rng = np.random.default_rng(len(P)); alive = np.ones(len(P), bool); runs = []
    for _ in range(6):
        idx = np.nonzero(alive)[0]
        if len(idx) < STRAIGHT_MIN_PX: break
        best = None
        for _ in range(min(400, 4 * len(idx))):
            i, j = rng.choice(idx, 2, replace=False)
            d = P[j] - P[i]; L = np.hypot(*d)
            if L < 20: continue
            n = np.array([-d[1], d[0]]) / L
            dist = np.abs((P[idx] - P[i]) @ n)
            inl = idx[dist <= STRAIGHT_TOL]
            if best is None or len(inl) > len(best[0]): best = (inl, d / L, P[i])
        if best is None: break
        inl, u, p0 = best
        tpos = (P[inl] - p0) @ u; o = np.argsort(tpos); tpos = tpos[o]; inl = inl[o]
        # the longest stretch without a gap
        cut = np.nonzero(np.diff(tpos) > GAP)[0]
        starts = np.concatenate([[0], cut + 1]); ends = np.concatenate([cut, [len(tpos) - 1]])
        k = int(np.argmax(tpos[ends] - tpos[starts])); s, e = starts[k], ends[k]
        length = float(tpos[e] - tpos[s])
        if length < STRAIGHT_MIN_PX: alive[inl] = False; continue
        seg = inl[s:e + 1]
        runs.append(dict(length_px=round(length), province_edges=len({prov[q] for q in seg}),
                         start=[round(float(v)) for v in P[seg[0]]], end=[round(float(v)) for v in P[seg[-1]]],
                         angle_deg=round(float(np.degrees(np.arctan2(u[1], u[0]))) % 180)))
        alive[seg] = False
    return sorted(runs, key=lambda r: -r['length_px'])


def stair_length(pts):
    """Length in stair runs: order the edge cells into chains (8-connected on the doubled grid), split each chain into straight
    axis-aligned pieces, and count pieces that sit in a row of >= STAIR_STEPS alternating pieces of STAIR_MIN..STAIR_MAX px."""
    S = {(x, y) for x, y, *_ in pts}
    seen, total = set(), 0
    for start in S:
        if start in seen: continue
        chain = [start]; seen.add(start); cur = start
        while True:
            nxt = None
            for dx, dy in ((2, 0), (-2, 0), (0, 2), (0, -2), (1, 1), (1, -1), (-1, 1), (-1, -1)):
                q = (cur[0] + dx, cur[1] + dy)
                if q in S and q not in seen: nxt = q; break
            if nxt is None: break
            chain.append(nxt); seen.add(nxt); cur = nxt
        if len(chain) < 2 * STAIR_STEPS * STAIR_MIN: continue
        # direction of each cell: horizontal edge cells (axis 1) vs vertical (axis 0) alternate in a staircase
        dirs = [0 if (x % 2 == 1) else 1 for x, y in chain]    # x2 odd: an edge between columns (a vertical piece of border)
        runs, r = [], 1
        for i in range(1, len(dirs)):
            if dirs[i] == dirs[i - 1]: r += 1
            else: runs.append(r); r = 1
        runs.append(r)
        ok = [STAIR_MIN <= v <= STAIR_MAX for v in runs]
        i = 0
        while i < len(runs):
            j = i
            while j < len(runs) and ok[j]: j += 1
            if j - i >= STAIR_STEPS: total += sum(runs[i:j])
            i = j + 1
    return total


# arms: thin parts of each realm, and which neighbour they reach into
yy, xx = np.ogrid[-ARM_R:ARM_R + 1, -ARM_R:ARM_R + 1]
disk = xx * xx + yy * yy <= ARM_R * ARM_R
arms = defaultdict(list)
lab_all, _ = ndimage.label(own > 0)
objs = ndimage.find_objects(own.astype(np.int32))
for c, sl in enumerate(objs, 1):
    if sl is None: continue
    y0, y1 = max(0, sl[0].start - 8), min(H, sl[0].stop + 8); x0, x1 = max(0, sl[1].start - 8), min(W, sl[1].stop + 8)
    m = own[y0:y1, x0:x1] == c
    opened = ndimage.binary_opening(m, structure=disk)
    thin = m & ~opened
    lb, n = ndimage.label(thin)
    if not n: continue
    sizes = ndimage.sum(thin, lb, range(1, n + 1))
    for k in np.nonzero(sizes >= ARM_MIN)[0]:
        piece = lb == k + 1
        ring = ndimage.binary_dilation(piece, iterations=2) & ~m
        nb = own[y0:y1, x0:x1][ring]; nb = nb[nb > 0]
        cy, cx = ndimage.center_of_mass(piece)
        arms[name_of[c]].append(dict(area_px=int(sizes[k]), at=[int(cx + x0), int(cy + y0)], beside=name_of[int(np.bincount(nb).argmax())] if len(nb) else None))

if '--show' in sys.argv:      # print one realm's borders and stop
    tag = sys.argv[sys.argv.index('--show') + 1]
    for (a, b), pts in pairs.items():
        if tag in (name_of[a], name_of[b]):
            runs = straight_runs(pts)
            print(name_of[a], name_of[b], len(pts), [(r['length_px'], r['province_edges'], r['start'], r['end']) for r in runs[:3]], 'stairs', stair_length(pts))
    sys.exit(0)
# straight runs over the whole border raster, across realm pairs (a ruled line often separates several realms in turn):
# probabilistic Hough segments on the realm-border mask, kept where at least ON_SHARE of the segment lies on a border, joined
# when collinear and touching, then attributed to the pairs and province pairs they separate
from skimage.transform import probabilistic_hough_line
ON_SHARE, HOUGH_MIN = 0.93, 70
bm = np.zeros((H, W), bool)
bm[:, 1:] |= (own[:, 1:] != own[:, :-1]) & (own[:, 1:] > 0) & (own[:, :-1] > 0)
bm[1:, :] |= (own[1:, :] != own[:-1, :]) & (own[1:, :] > 0) & (own[:-1, :] > 0)
near = ndimage.binary_dilation(bm)
segs = probabilistic_hough_line(bm, threshold=30, line_length=HOUGH_MIN, line_gap=3, theta=np.linspace(-np.pi / 2, np.pi / 2, 720, endpoint=False), rng=1)


def seg_info(p, q):
    (xa, ya), (xb, yb) = p, q
    L = float(np.hypot(xb - xa, yb - ya)); n = max(2, int(L))
    xs = np.linspace(xa, xb, n); ys = np.linspace(ya, yb, n)
    on = near[np.clip(np.rint(ys).astype(int), 0, H - 1), np.clip(np.rint(xs).astype(int), 0, W - 1)].mean()
    u = np.array([xb - xa, yb - ya]) / L; nrm = np.array([-u[1], u[0]])
    sides = []
    for x, y in zip(xs, ys):
        a_ = (int(round(x + 2 * nrm[0])), int(round(y + 2 * nrm[1]))); b_ = (int(round(x - 2 * nrm[0])), int(round(y - 2 * nrm[1])))
        if all(0 <= v[0] < W and 0 <= v[1] < H for v in (a_, b_)): sides.append((own[a_[1], a_[0]], own[b_[1], b_[0]], ids[a_[1], a_[0]], ids[b_[1], b_[0]]))
    rp = defaultdict(float); pp = set()
    for oa, ob, pa, pb in sides:
        if oa and ob and oa != ob: rp[tuple(sorted((name_of[oa], name_of[ob])))] += L / max(1, len(sides)); pp.add((min(pa, pb), max(pa, pb)))
    return L, float(on), dict(rp), len(pp)


runs_all = []
for p, q in segs:
    L, on, rp, npp = seg_info(p, q)
    if on >= ON_SHARE: runs_all.append(dict(length_px=round(L), on_border=round(on, 2), province_edges=npp, start=list(map(int, p)), end=list(map(int, q)),
                                            pairs={'-'.join(k): round(v) for k, v in sorted(rp.items(), key=lambda kv: -kv[1])}))
# drop segments contained in a longer one (Hough returns overlapping pieces of one line)
runs_all.sort(key=lambda r: -r['length_px'])
kept = []
for r in runs_all:
    a_, b_ = np.array(r['start'], float), np.array(r['end'], float)
    dup = False
    for k in kept:
        c_, d_ = np.array(k['start'], float), np.array(k['end'], float); u = (d_ - c_) / max(1e-9, np.hypot(*(d_ - c_))); nrm = np.array([-u[1], u[0]])
        if abs((a_ - c_) @ nrm) < 3 and abs((b_ - c_) @ nrm) < 3: dup = True; break
    if not dup: kept.append(r)
straight_by_pair = defaultdict(float)
for r in kept:
    if r['province_edges'] >= STRAIGHT_EDGES:
        for k, v in r['pairs'].items(): straight_by_pair[k] += v
rows = []
for (a, b), pts in pairs.items():
    if len(pts) < 20: continue
    key_ = '-'.join(sorted((name_of[a], name_of[b])))
    st = stair_length(pts)
    arm_area = sum(x['area_px'] for x in arms[name_of[a]] if x['beside'] == name_of[b]) + sum(x['area_px'] for x in arms[name_of[b]] if x['beside'] == name_of[a])
    sp = straight_by_pair.get(key_, 0.0)
    score = sp + st + arm_area / 10
    rows.append(dict(pair=[name_of[a], name_of[b]], border_px=len(pts), straight_px=round(sp), stairs_px=st, arms_px=arm_area, score=round(score),
                     runs=[r for r in kept if key_ in r['pairs']][:3]))
rows.sort(key=lambda r: -r['score'])
rep = dict(params=dict(HOUGH_MIN=HOUGH_MIN, ON_SHARE=ON_SHARE, STRAIGHT_EDGES=STRAIGHT_EDGES, STAIR_STEPS=STAIR_STEPS, ARM_R=ARM_R, ARM_MIN=ARM_MIN),
           pairs=len(rows), straight_runs=kept[:60], straight_runs_flagged=sum(1 for r in kept if r['province_edges'] >= STRAIGHT_EDGES), worst=rows[:40],
           arms={k: v for k, v in sorted(arms.items(), key=lambda kv: -sum(x['area_px'] for x in kv[1]))[:40]})
json.dump(rep, open(os.path.join(OUTD, 'report.json'), 'w'), indent=1)
lines = ['| # | Realms | Border (px) | Straight (px, in runs of 12+ edges) | Longest run through this pair | Stair steps (px) | Arms (px) |', '| --- | --- | --- | --- | --- | --- | --- |']
for i, r in enumerate(rows[:20], 1):
    s = r['runs'][0] if r['runs'] else None
    lines.append(f"| {i} | {r['pair'][0]}–{r['pair'][1]} | {r['border_px']} | {r['straight_px']} | " + (f"{s['length_px']} px over {s['province_edges']} edges, {s['start']} to {s['end']}" if s else '-') + f" | {r['stairs_px']} | {r['arms_px']} |")
lines += ['', 'The longest straight runs on the whole map (any realm pairs):', '', '| Length (px) | Province edges | From | To | Realm pairs along it (px) |', '| --- | --- | --- | --- | --- |']
for r in kept[:15]: lines.append(f"| {r['length_px']} | {r['province_edges']} | {r['start']} | {r['end']} | " + ', '.join(f'{k} {v}' for k, v in list(r['pairs'].items())[:4]) + ' |')
open(os.path.join(OUTD, 'report.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
print('\n'.join(lines))

"""The re-cut's realm sizes by natural cells (world-build lane, 4 December 2026; round 14). Used by world_recut.py's stage A in place of
the pixel resize, whose shrinking realms dumped their surplus by distance into their smallest neighbours: in round 13 Coldor gave
124,000 px in one step, so Glimzit, Omar, Holomar, Ilsenlaon and Belor ended as round blobs of 4,000 to 40,000 px against targets of
one or two states, and 187 realms ended off their target. The owner's rules of 21 November: borders on ridges, rivers and coasts,
compact realms, no slivers, no drawn shapes.

The method:
  1. local_lines(): ridge and channel lines of the relief normalised by the local relief, so a plain's faint channels and low divides
     are lines a border can follow (the Cold Lands' interior plain is 98 to 106 high and the absolute Hessian finds nothing there);
     world_recut.py adds them to its barrier field (WB_W_LOCAL).
  2. cells(): the land of the pool cut into natural cells, a watershed of the barrier field from a grid of its lowest points (about
     CELL_FRAC of a state each), so every cell edge lies on the highest ground between two hollows: a ridge, a channel, a terrain
     change, or the ground noise where the land has nothing.
  3. fill(): the realms off their target (and every seeded realm, and the wild) give up their land to the pool; each keeps a heart
     round its seat (half its share, cheapest ground first), then all grow at once by whole cells across the cell graph, cheapest
     first, where crossing a cell edge costs its length times its height on the barrier, each until it holds its share of its land's
     pool (its target in states times the local state size, scaled per land so the land's realms and its wild fill it); the wild
     takes what is left. A realm's front advances in proportion to its size, so two neighbours meet on the line between them that
     the land offers, never on a circle round either heart.
  4. trim(): a realm that is a sliver or wraps another (an opening of a quarter of its radius removes more than TRIM_SHARE of it, or
     one other realm holds more than WRAP of its convex hull) gives the cells of its thin parts to the neighbour beside them.
Deterministic: no random numbers; ties go by cell number."""
import math, heapq, collections
import numpy as np
from scipy import ndimage as ndi
from skimage.feature import hessian_matrix, hessian_matrix_eigvals
from skimage.segmentation import watershed
from skimage.graph import MCP_Geometric

CELL_FRAC = 0.3      # a cell is about this share of the local state size
WRAP_STEPS = 40      # the trim gives a wrapping crescent at most this many horn cells
WRAP_KEEP = 0.5      # and keeps at least this share of it
WRAP_TRIM, WRAP_TO = 0.15, 0.12   # it starts below the check's WRAP_MAX (round 14's Tirlan passed at 0.186) and stops with a margin
CELL_SPLIT = 4.0     # a cell above this many times the median cell is cut again into compact pieces
CELL_COMPACT = 0.05  # the compactness of that cut (a priority of this per px of distance on the barrier field)
EDGE_W = 6.0         # crossing a cell edge costs (1 + EDGE_W x its mean barrier height) x the step
HEART = 0.5          # a realm keeps this share of its want round its seat before the growth
OVERSHOOT = 1.06     # a realm may take a cell that brings it to this much of its want
TRIM_SHARE, WRAP = 0.20, 0.20
WILD_SIZE = 1.8      # a wild state is this much larger than a realm's (world_recut.py's size field)
WILD_MIN = 0.8       # a scrap of wild under this many wild states joins its neighbour


def local_lines(Hm, land, scales=(5.0, 12.0)):
    """the ridge and channel strength of the relief over the local relief, at two scales, 0 to about 1.5 (a float field)"""
    out = np.zeros(Hm.shape, np.float32)
    for sg in scales:
        amp = ndi.gaussian_filter(np.abs(Hm - ndi.gaussian_filter(Hm, 3 * sg)), 3 * sg) + 0.6
        Hrr, Hrc, Hcc = hessian_matrix(Hm, sigma=sg, order='rc', use_gaussian_derivatives=False)
        l1, l2 = hessian_matrix_eigvals([Hrr, Hrc, Hcc]); del Hrr, Hrc, Hcc
        v = (np.clip(-l2, 0, None) + np.clip(l1, 0, None)) * sg * sg / amp
        del l1, l2, amp
        q = np.percentile(v[land & (v > 0)], 95) + 1e-6
        out = np.maximum(out, np.clip(v / q, 0, 1.5).astype(np.float32))
    return out


def cells(B, pool, Tloc):
    """natural cells over pool: a watershed of B from the lowest point of each grid block (the block about CELL_FRAC of the local
    state size); land no marker reached (a tiny isle) becomes cells of its own. Returns (labels, n)."""
    g = max(8, int(round(math.sqrt(CELL_FRAC * float(np.median(Tloc[pool]))))))
    Bs = ndi.gaussian_filter(B, 1.0)
    mk = np.zeros(pool.shape, np.int32); n = 0
    H, W = pool.shape
    big = np.where(pool, Bs, np.inf)
    for y0 in range(0, H, g):
        for x0 in range(0, W, g):
            blk = big[y0:y0 + g, x0:x0 + g]
            if not np.isfinite(blk).any(): continue
            yy, xx = np.unravel_index(int(np.argmin(blk)), blk.shape)
            n += 1; mk[y0 + yy, x0 + xx] = n
    lab = watershed(Bs, mk, mask=pool, compactness=0.0).astype(np.int32)
    rest = pool & (lab == 0)
    if rest.any():
        rl, rn = ndi.label(rest, structure=np.ones((3, 3)))
        lab[rest] = rl[rest] + n; n += rn
    # a cell far above the usual size (a ridge ring the flood reached last, round 13's rim round Hirolon's crater) is cut again into
    # compact pieces from grid points inside it, or one realm takes the whole ring as one crescent
    area = np.bincount(lab.ravel(), minlength=n + 1)
    med = float(np.median(area[1:])) if n else 0.0
    for c, sl in enumerate(ndi.find_objects(lab), start=1):
        if sl is None or area[c] <= CELL_SPLIT * med: continue
        m = lab[sl] == c
        mk2 = np.zeros(m.shape, np.int32); k2 = 0
        for yy in range(g // 2, m.shape[0], g):
            for xx in range(g // 2, m.shape[1], g):
                if m[yy, xx]: k2 += 1; mk2[yy, xx] = k2
        if k2 < 2: continue
        sub = watershed(Bs[sl], mk2, mask=m, compactness=CELL_COMPACT).astype(np.int32)
        sub[m & (sub == 0)] = 1
        piece = lab[sl]
        piece[m & (sub > 1)] = sub[m & (sub > 1)] - 1 + n
        n += k2 - 1
    return lab, n


def cell_graph(lab, n, B):
    """adjacent cell pairs with the length and mean barrier of their shared edge, and every cell's area and centroid"""
    a = np.concatenate([lab[:, :-1].ravel(), lab[:-1, :].ravel()])
    b = np.concatenate([lab[:, 1:].ravel(), lab[1:, :].ravel()])
    hb = np.concatenate([np.maximum(B[:, :-1], B[:, 1:]).ravel(), np.maximum(B[:-1, :], B[1:, :]).ravel()])
    k = (a != b) & (a > 0) & (b > 0)
    a, b, hb = a[k], b[k], hb[k]
    lo, hi = np.minimum(a, b).astype(np.int64), np.maximum(a, b).astype(np.int64)
    key = lo * (n + 1) + hi
    uk, inv, cnt = np.unique(key, return_inverse=True, return_counts=True)
    sumb = np.bincount(inv, weights=np.clip(hb, 0, 3).astype(np.float64))
    area = np.bincount(lab.ravel(), minlength=n + 1).astype(np.int64)
    ys, xs = np.nonzero(lab)
    cy = np.bincount(lab[ys, xs], weights=ys, minlength=n + 1) / np.maximum(1, area)
    cx = np.bincount(lab[ys, xs], weights=xs, minlength=n + 1) / np.maximum(1, area)
    adj = [[] for _ in range(n + 1)]
    for kk, c_, s_ in zip(uk.tolist(), cnt.tolist(), sumb.tolist()):
        i, j = divmod(kk, n + 1)
        step = math.hypot(cy[i] - cy[j], cx[i] - cx[j])
        w = step * (1.0 + EDGE_W * s_ / c_)
        adj[i].append((j, w)); adj[j].append((i, w))
    return adj, area, cy, cx


def choose_fixed(RA, work, Tfield, targets, land_of, wild_k, wild_targets, free=(), lo=0.8, hi=1.25, anchors=None):
    """the realms that keep their land as it is: those within lo to hi of their share, and those with no target; never one in free
    (the seeded). A realm's share is its target states x its local state size, scaled per land so that the land's realms and its
    wild (the chapters' wild_<land> target, in states WILD_SIZE x larger) share all of the land's work. Returns (fixed, {land: scale})."""
    m = work & (RA > 0)
    nk = int(RA.max()) + 2
    area = np.bincount(RA[m], minlength=nk).astype(np.float64)
    tsum = np.bincount(RA[m], weights=Tfield[m], minlength=nk)
    ks = [k for k in range(1, len(area)) if area[k] > 0]
    want = {k: targets[k] * tsum[k] / area[k] for k in ks if k in targets and targets[k] and k != wild_k}
    # the wild's land by the nearest realm with a land (on a quarter-size grid)
    q = 4
    Rq = RA[::q, ::q]; mq = m[::q, ::q]
    lands = sorted({v for v in land_of.values() if v})
    LI = np.zeros(nk, np.int32)
    for k, v in land_of.items():
        if v and k < nk: LI[k] = lands.index(v) + 1
    Lq = np.where(mq, LI[np.clip(Rq, 0, nk - 1)], 0)
    if 0 < wild_k < nk: Lq[mq & (Rq == wild_k)] = 0
    if (Lq > 0).any():
        _, (iy, ix) = ndi.distance_transform_edt(Lq == 0, return_indices=True)
        Lw = Lq[iy, ix]
    else: Lw = Lq
    wild_px = {lands[i - 1]: float(((Rq == wild_k) & mq & (Lw == i)).sum()) * q * q for i in range(1, len(lands) + 1)} if 0 < wild_k < nk else {}
    t_wild = tsum[wild_k] / area[wild_k] if 0 < wild_k < nk and area[wild_k] > 0 else float(np.median(Tfield[m]))
    have_L, want_L, tl = {}, {}, {}
    for k, v in want.items():
        ld = land_of.get(k); have_L[ld] = have_L.get(ld, 0.0) + area[k]; want_L[ld] = want_L.get(ld, 0.0) + v
        tl.setdefault(ld, []).append(tsum[k] / area[k])
    scale = {}
    for ld in want_L:
        ww = float(wild_targets.get(ld, 0)) * WILD_SIZE * float(np.median(tl[ld]))
        scale[ld] = (have_L[ld] + wild_px.get(ld, 0.0)) / max(1.0, want_L[ld] + ww)
    c = (sum(have_L.values()) + sum(wild_px.values())) / max(1.0, sum(want_L.values()))
    fixed = {k for k in ks if k != wild_k and k not in want}
    ratio = {k: area[k] / (v * scale.get(land_of.get(k), c)) for k, v in want.items()}
    fixed |= {k for k, r in ratio.items() if lo <= r <= hi and k not in free}
    # a kept realm above its share next to a realm that regrows below its share gives too (a new seed among realms at their share
    # would otherwise find no land to grow into)
    a = np.concatenate([RA[:, :-1][m[:, :-1] & m[:, 1:]], RA[:-1, :][m[:-1, :] & m[1:, :]]])
    b = np.concatenate([RA[:, 1:][m[:, :-1] & m[:, 1:]], RA[1:, :][m[:-1, :] & m[1:, :]]])
    d = a != b; a, b = a[d], b[d]
    nb = {}
    for x, y in set(zip(a.tolist(), b.tolist())): nb.setdefault(x, set()).add(y); nb.setdefault(y, set()).add(x)
    for _ in range(2):
        short = {k for k in ratio if k not in fixed and ratio[k] < 1.0} | (set(free) - fixed)
        give = {k for k in fixed if ratio.get(k, 0) > 1.0 and nb.get(k, set()) & short}
        if not give: break
        fixed -= give
    # a seeded realm's anchor inside a kept realm frees that realm, or the seed finds no land at all (answer 404: Essenus, Gaadon,
    # Ilvaro and Nimm sat inside Kvittumm, Tinton and their neighbours, all at their share)
    for k in free:
        if not anchors or k not in anchors: continue
        ay, ax = anchors[k]
        if not (0 <= ay < RA.shape[0] and 0 <= ax < RA.shape[1]): continue
        h = int(RA[ay, ax])
        if h and h != k and h != wild_k: fixed.discard(h)
    return fixed, scale


def land_factor(RA, work, land_of, wild_k, factor, q=4, sigma=15.0):
    """a smooth raster of each land's state-size factor over the work (the wild by its nearest realm's land; 1 elsewhere), so the
    states step cuts each land at the size its chapter targets ask for, blended over about 4 x sigma px where two lands meet"""
    nk = int(RA.max()) + 2
    lands = sorted({v for v in land_of.values() if v})
    LI = np.zeros(nk, np.int32)
    for k, v in land_of.items():
        if v and k < nk: LI[k] = lands.index(v) + 1
    Rq = RA[::q, ::q]; mq = work[::q, ::q]
    Lq = np.where(mq, LI[np.clip(Rq, 0, nk - 1)], 0)
    if 0 < wild_k < nk: Lq[Rq == wild_k] = 0
    if (Lq > 0).any():
        _, (iy, ix) = ndi.distance_transform_edt(Lq == 0, return_indices=True); Lq = Lq[iy, ix]
    fv = np.ones(len(lands) + 1, np.float32)
    for i, ld in enumerate(lands): fv[i + 1] = float(factor.get(ld, 1.0))
    Fq = ndi.gaussian_filter(fv[Lq], sigma)
    F = np.repeat(np.repeat(Fq, q, 0), q, 1)[:RA.shape[0], :RA.shape[1]]
    return F.astype(np.float32)


def fill(RA, work, B, Tfield, targets, land_of, anchors, wild_k, fixed, wild_targets=None, scale_by_land=None, seeded=(), log=print):
    """RA: realm labels (modified in place over the pool). work: the land being re-cut. targets: {k: states}. land_of: {k: land}.
    anchors: {k: (y, x)} (a seat or a seed point). fixed: realms that keep their land as it is. seeded: realms placed by a seed point,
    whose heart comes first and may take any cell of their land round the point (a realm the map lost has no cells of its own).
    wild_targets: {land: states} (the
    chapters' wild_<land> rows): the wild of a land shares its pool with its realms and takes the land they leave. Returns a log dict."""
    wild_targets = wild_targets or {}
    pool = work & ~np.isin(RA, list(fixed))
    lab, n = cells(B, pool, Tfield)
    adj, area, cy, cx = cell_graph(lab, n, B)
    # each cell's realm today (majority) and its local state size
    owner0 = np.zeros(n + 1, np.int64)
    ys, xs = np.nonzero(lab)
    L = lab[ys, xs]; Rv = RA[ys, xs].astype(np.int64)
    if len(L):
        key = L.astype(np.int64) * (int(RA.max()) + 2) + Rv
        uk, cnt = np.unique(key, return_counts=True)
        order = np.argsort(cnt, kind='stable')
        for kk in uk[order].tolist(): owner0[kk // (int(RA.max()) + 2)] = kk % (int(RA.max()) + 2)
    tloc = np.bincount(L, weights=Tfield[ys, xs], minlength=n + 1) / np.maximum(1, area)
    realms = sorted(set(owner0[1:].tolist()) | {k for k in anchors if k in targets} - {0} - set(fixed))
    realms = [k for k in realms if k == wild_k or k in targets]
    # wants: target states x the local state size over its cells today (or round its anchor), scaled per land over the pool
    want = {}
    for k in realms:
        if k == wild_k: continue
        mine = np.nonzero(owner0 == k)[0]
        if len(mine): ts = float((tloc[mine] * area[mine]).sum() / max(1, area[mine].sum()))
        elif k in anchors:
            ay, ax = anchors[k]; c0 = int(lab[ay, ax]); ts = float(tloc[c0]) if c0 else float(np.median(tloc[1:]))
        else: continue
        want[k] = max(1.0, float(targets[k])) * ts
    # each cell's land: its holder's; the wild's cells take their neighbours' land
    cell_land = [land_of.get(int(owner0[c])) if owner0[c] != wild_k else None for c in range(n + 1)]
    for _ in range(60):
        todo = [c for c in range(1, n + 1) if cell_land[c] is None]
        if not todo: break
        for c in todo:
            nl = [cell_land[j] for j, _ in adj[c] if cell_land[j] is not None]
            if nl: cell_land[c] = max(set(nl), key=nl.count)
    pool_by_land, want_by_land, t_by_land = {}, {}, {}
    for c in range(1, n + 1):
        pool_by_land[cell_land[c]] = pool_by_land.get(cell_land[c], 0) + int(area[c])
        t_by_land.setdefault(cell_land[c], []).append(float(tloc[c]))
    for k, v in want.items(): want_by_land[land_of.get(k)] = want_by_land.get(land_of.get(k), 0.0) + v
    # per land: its realms and its wild (the chapters' target, in wild states WILD_SIZE x the size) share its pool
    scale, wild_want = {}, {}
    for ld, w in want_by_land.items():
        wild_want[ld] = float(wild_targets.get(ld, 0)) * WILD_SIZE * float(np.median(t_by_land.get(ld, [1.0])))
        scale[ld] = pool_by_land.get(ld, 0) / max(1.0, w + wild_want[ld])
    gscale = sum(pool_by_land.values()) / max(1.0, sum(want.values()) + sum(wild_want.values()))
    if scale_by_land: scale = dict(scale_by_land)   # the whole land's scale (choose_fixed), not the pool's alone
    cap = {k: v * (scale.get(land_of.get(k)) or gscale) for k, v in want.items()}
    if wild_k in realms: cap[wild_k] = float('inf')
    # hearts: the cells of its own land round its anchor, cheapest first, up to HEART of its cap (seeds and anchors first)
    own = np.zeros(n + 1, np.int64); have = {k: 0 for k in cap}
    heap = []
    seeded = set(seeded)
    ordered = sorted(cap, key=lambda k: (k not in seeded, k not in anchors, k))
    for k in ordered:
        mine = set(np.nonzero(owner0 == k)[0].tolist())
        a0 = None
        if k in anchors:
            ay, ax = anchors[k]
            if 0 <= ay < lab.shape[0] and 0 <= ax < lab.shape[1] and lab[ay, ax] > 0: a0 = int(lab[ay, ax])
        if a0 is None and mine:
            mi = np.array(sorted(mine)); a0 = int(mi[np.argmax(area[mi])])
        if a0 is not None and own[a0] and mine:   # a seed's heart took its anchor cell: its largest free cell of its own instead
            mi = np.array([c for c in sorted(mine) if not own[c]], np.int64)
            a0 = int(mi[np.argmax(area[mi])]) if len(mi) else a0
        if a0 is not None and own[a0] and k in seeded:   # labels on sea snap to one shore (Elvini, Via and Sulestie; Sali on Flame's
            seen_ = {a0}; q_ = collections.deque([a0]); a0 = None   # point): the nearest free cell of its land, breadth first
            while q_:
                c_ = q_.popleft()
                if not own[c_] and cell_land[c_] in (land_of.get(k), None): a0 = c_; break
                for j, _ in adj[c_]:
                    if j not in seen_: seen_.add(j); q_.append(j)
        if a0 is None or own[a0]: continue
        # cheapest cells of its own land from the anchor (Dijkstra over the cell graph within its land)
        lim = HEART * cap[k] if cap[k] != float('inf') else float('inf')
        dist = {a0: 0.0}; h = [(0.0, a0)]; got = 0
        while h:
            d, c = heapq.heappop(h)
            if d > dist.get(c, 1e18) or own[c]: continue
            if c != a0 and c not in mine and not (k in seeded and cell_land[c] in (land_of.get(k), None)): continue
            if got + area[c] > lim and c != a0: continue
            own[c] = k; got += int(area[c])
            for j, w in adj[c]:
                if (j in mine or k in seeded) and not own[j] and d + w < dist.get(j, 1e18): dist[j] = d + w; heapq.heappush(h, (d + w, j))
        have[k] = got
        if k == wild_k:      # the wild keeps all of its own land as its heart
            for c in mine:
                if not own[c]: own[c] = k; have[k] += int(area[c])
    # the growth: every realm at once, by cost over its own size (a larger realm's front moves faster; the wild's as a middling realm's)
    finite = [v for v in cap.values() if v != float('inf')]
    sc_wild = math.sqrt(float(np.median(finite))) if finite else 1.0
    SC = {k: (math.sqrt(max(1.0, v)) if v != float('inf') else sc_wild) for k, v in cap.items()}
    for c in range(1, n + 1):
        k = int(own[c])
        if not k: continue
        for j, w in adj[c]:
            if not own[j]: heapq.heappush(heap, (w / SC[k], j, k))
    full = set()
    while heap:
        d, c, k = heapq.heappop(heap)
        if own[c] or k in full: continue
        if have[k] + area[c] > OVERSHOOT * cap[k]:
            if have[k] > 0.97 * cap[k]: full.add(k)
            continue
        own[c] = k; have[k] += int(area[c])
        for j, w in adj[c]:
            if not own[j]: heapq.heappush(heap, (d + w / SC[k], j, k))
    # cells left (enclosed by full realms, or the realm their land was gave up): to the neighbour least full, the wild first
    left = [c for c in range(1, n + 1) if not own[c]]
    for _ in range(50):
        if not left: break
        nxt = []
        for c in left:
            nb = [int(own[j]) for j, _ in adj[c] if own[j]]
            if not nb: nxt.append(c); continue
            if wild_targets.get(cell_land[c], 0) > 0: own[c] = wild_k   # a land with wild: what its realms leave is wild
            elif wild_k in nb: own[c] = wild_k
            else: own[c] = min(set(nb), key=lambda k: (have.get(k, 0) / max(1.0, cap.get(k, 1.0)), k))
            have[int(own[c])] = have.get(int(own[c]), 0) + int(area[c])
        if len(nxt) == len(left): break
        left = nxt
    for c in left: own[c] = owner0[c]     # an isle with no realm in reach keeps its holder
    # a scrap of wild smaller than WILD_MIN wild states (a gap between two realms) joins the realm that touches it most
    WL = np.zeros(n + 1, bool); WL[1:] = own[1:] == wild_k
    seen = set(); scraps = 0
    for c in range(1, n + 1):
        if not WL[c] or c in seen: continue
        comp = [c]; seen.add(c); q = [c]
        while q:
            a = q.pop()
            for j, _ in adj[a]:
                if WL[j] and j not in seen: seen.add(j); comp.append(j); q.append(j)
        size = int(area[comp].sum())
        if size >= WILD_MIN * WILD_SIZE * float(np.median(tloc[comp])): continue
        touch = {}
        for a in comp:
            for j, w in adj[a]:
                if own[j] and own[j] != wild_k: touch[int(own[j])] = touch.get(int(own[j]), 0) + 1
        if not touch: continue
        to = max(touch, key=lambda k: (touch[k], -k))
        for a in comp: own[a] = to
        have[to] = have.get(to, 0) + size; scraps += 1
    lut = own.copy(); lut[0] = 0
    sub = lut[lab]
    RA[pool] = sub[pool]
    res = dict(cells=int(n), cell_px=round(float(area[1:].mean()), 1), realms=len(cap), wild_scraps=scraps,
               scale={str(k): round(v, 2) for k, v in scale.items()},
               off=[dict(realm=k, cap=int(cap[k]), have=int(have.get(k, 0))) for k in cap if cap[k] != float('inf') and not (0.67 < have.get(k, 0) / max(1.0, cap[k]) < 1.5)])
    log('fill', res['cells'], 'cells of', res['cell_px'], 'px;', res['realms'], 'realms;', len(res['off']), 'off their share by more than half')
    return res, lab


def thin_wrap(m):
    """(the share of mask m an opening of a quarter of its radius removes, the largest share of its convex hull another label holds
    as a mask of that label's pixels' hull, None) for one realm window"""
    from skimage.morphology import disk
    import cv2
    A = float(m.sum())
    r = max(3, int(round(0.25 * math.sqrt(A / math.pi))))
    op = ndi.binary_opening(np.pad(m, r + 1), structure=disk(r))[r + 1:-r - 1, r + 1:-r - 1]
    cnts, _ = cv2.findContours(m.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    hull = cv2.convexHull(max(cnts, key=len)); hm = np.zeros(m.shape, np.uint8); cv2.fillPoly(hm, [hull], 1)
    return op, hm > 0


def shape_faults(RA, work, keys):
    """the realms among keys that are slivers or crescents (the trim's test), with the realm each one wraps most: both regrow"""
    out = set()
    OBJ = ndi.find_objects(RA)
    for k in keys:
        if k > len(OBJ) or OBJ[k - 1] is None: continue
        s0 = OBJ[k - 1]; pad = 4
        sl = np.s_[max(0, s0[0].start - pad):s0[0].stop + pad, max(0, s0[1].start - pad):s0[1].stop + pad]
        m = RA[sl] == k
        A = float(m.sum())
        if A < 200 or not (work[sl] & m).any(): continue
        op, hull = thin_wrap(m)
        ins = RA[sl][hull & ~m]; ins = ins[(ins > 0) & (ins != k)]
        wrap = float(np.bincount(ins).max()) / max(1.0, float(hull.sum())) if len(ins) else 0.0
        if (m & ~op).sum() / A > TRIM_SHARE or wrap > WRAP:
            out.add(int(k))
            if wrap > WRAP: out.add(int(np.bincount(ins).argmax()))
    return out


def trim(RA, lab, work, wild_k, keys, log=print):
    """give the cells of a realm's thin parts (a tail, a strip, a crescent's horns) to the realm beside them"""
    from skimage.morphology import disk
    import cv2
    moved = []
    OBJ = ndi.find_objects(RA)
    for k in keys:
        if k == wild_k or k > len(OBJ) or OBJ[k - 1] is None: continue
        s0 = OBJ[k - 1]; pad = 4
        sl = np.s_[max(0, s0[0].start - pad):s0[0].stop + pad, max(0, s0[1].start - pad):s0[1].stop + pad]
        m = RA[sl] == k
        A = float(m.sum())
        if A < 200: continue
        r = max(3, int(round(0.25 * math.sqrt(A / math.pi))))
        op = ndi.binary_opening(np.pad(m, r + 1), structure=disk(r))[r + 1:-r - 1, r + 1:-r - 1]
        thin = m & ~op
        cnts, _ = cv2.findContours(m.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        hull = cv2.convexHull(max(cnts, key=len)); hm = np.zeros(m.shape, np.uint8); cv2.fillPoly(hm, [hull], 1)
        ins = RA[sl][(hm > 0) & ~m]; ins = ins[(ins > 0) & (ins != k)]
        wrap = float(np.bincount(ins).max()) / max(1.0, float(hm.sum())) if len(ins) else 0.0
        if thin.sum() / A <= TRIM_SHARE and wrap <= WRAP_TRIM: continue
        if not op.any(): continue
        # the cells mostly in the thin part, never the realm's main body
        cl = lab[sl]; ids_ = np.unique(cl[thin & work[sl] & (cl > 0)])
        gave = 0
        for c in ids_.tolist():
            mc = (cl == c) & m
            if mc.sum() == 0 or (mc & thin).sum() < 0.6 * mc.sum(): continue
            ring = ndi.binary_dilation(mc, np.ones((3, 3))) & ~m & (RA[sl] > 0)
            nb = RA[sl][ring]
            if not len(nb): continue
            v, ct = np.unique(nb, return_counts=True); to = int(v[ct.argmax()])
            RA[sl][mc] = to; gave += int(mc.sum())
        # a crescent as thick as its body (round 13's Tirlan on Hirolon's crater rim) has no thin cells: its horns go, the cell
        # farthest from its thickest point first, to the realm they touch most, until it no longer wraps or keeps WRAP_KEEP of itself
        if wrap > WRAP_TRIM:
            for _ in range(WRAP_STEPS):
                m = RA[sl] == k
                if m.sum() < WRAP_KEEP * A: break
                dt = ndi.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1]
                cy0, cx0 = np.unravel_index(int(np.argmax(dt)), dt.shape)
                cl = lab[sl]; ids_ = np.unique(cl[m & work[sl] & (cl > 0)])
                best = None
                for c in ids_.tolist():
                    mc = (cl == c) & m
                    if mc.sum() < 0.6 * (cl == c).sum(): continue
                    if dt[mc].max() >= dt[cy0, cx0]: continue        # never the thickest point's own cell
                    yy, xx = np.nonzero(mc); d = float(np.hypot(yy.mean() - cy0, xx.mean() - cx0))
                    ring = ndi.binary_dilation(mc, np.ones((3, 3))) & ~m & (RA[sl] > 0) & (RA[sl] != wild_k)
                    if not ring.any(): continue
                    if best is None or d > best[0]: best = (d, mc, ring)
                if best is None: break
                _, mc, ring = best
                v, ct = np.unique(RA[sl][ring], return_counts=True); RA[sl][mc] = int(v[ct.argmax()]); gave += int(mc.sum())
                m = RA[sl] == k
                cnts, _ = cv2.findContours(m.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
                if not cnts: break
                hull = cv2.convexHull(max(cnts, key=len)); hm = np.zeros(m.shape, np.uint8); cv2.fillPoly(hm, [hull], 1)
                ins = RA[sl][(hm > 0) & ~m]; ins = ins[(ins > 0) & (ins != k)]
                wrap = float(np.bincount(ins).max()) / max(1.0, float(hm.sum())) if len(ins) else 0.0
                if wrap <= WRAP_TO: break
        if gave: moved.append(dict(realm=int(k), px=gave, thin=round(float(thin.sum() / A), 3), wrap=round(wrap, 3)))
    log('trim', len(moved), 'realms gave their thin parts')
    return moved

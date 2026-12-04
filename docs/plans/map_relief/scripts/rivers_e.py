"""Regenerate rivers.bmp from a relief candidate's own drainage (write plan step 3, on the scratch copy only).

python rivers_e.py E    -> SCR/edge_E/files/map/rivers.bmp (picked up by build_overlay.py) and SCR/rivers_E_report.json
Rules of the engine (hoi4_wiki/map_modding.md, Rivers): one pixel thick, orthogonal steps only, palette 0 source (one per
river), 1 flow-in (where a tributary meets its river), 3 to 11 width from narrow to wide, 254 sea and 255 land as comments.
Method: priority-flood the candidate's heightmap from the sea and lakes with 4-neighbour steps (so every path is orthogonal),
steepest-descent receivers on the filled surface, drainage area; river pixels are land with area over AREA px; each river is
one tree from its mouth: the source of its longest branch is green, every other branch ends one pixel before the river it
joins with a red flow-in pixel; branches that would touch another branch side by side without flowing into it are cut back.
No rivers in Umbravel (dead valleys stay dry, owner answer 7) or in the edge band; a river must end beside sea or lake water.
"""
import heapq, json, os, sys
import numpy as np
from numba import njit
from scipy import ndimage as ndi
from common import SCR, SEA, MOD, load_zin, read_bmp, write_bmp, tag_index

TAG = sys.argv[1] if len(sys.argv) > 1 else 'E'
AREA = 380           # drainage area (px) where a river begins (gives about as many river px as today)
MIN_LEN = 25         # shortest river kept (px)
WIDTHS = [(380, 3), (9000, 4), (25000, 5), (60000, 6), (140000, 7), (300000, 9), (700000, 11)]


@njit(cache=False)
def route4(h, outlet, ny, nx):
    n = ny * nx; hf = h.copy(); closed = np.zeros(n, np.bool_); order = np.empty(n, np.int64); k = 0
    heap = [(0.0, np.int64(0))]; heap.pop()
    for i in range(n):
        if outlet[i]:
            heapq.heappush(heap, (hf[i], np.int64(i))); closed[i] = True
    DY = (-1, 1, 0, 0); DX = (0, 0, -1, 1)
    while len(heap) > 0:
        hv, c = heapq.heappop(heap); order[k] = c; k += 1
        y = c // nx; x = c % nx
        for d in range(4):
            yy = y + DY[d]
            if yy < 0 or yy >= ny: continue
            j = yy * nx + (x + DX[d]) % nx
            if closed[j]: continue
            closed[j] = True
            if hf[j] <= hv: hf[j] = hv + 1e-4
            heapq.heappush(heap, (hf[j], j))
    rcv = np.arange(n)
    for i in range(n):
        if outlet[i]: continue
        y = i // nx; x = i % nx; best = 0.0; bj = i
        for d in range(4):
            yy = y + DY[d]
            if yy < 0 or yy >= ny: continue
            j = yy * nx + (x + DX[d]) % nx
            s = hf[i] - hf[j]
            if s > best: best = s; bj = j
        rcv[i] = bj
    return order[:k], rcv, hf


@njit(cache=False)
def accum(order, rcv, n):
    A = np.ones(n)
    for t in range(len(order) - 1, -1, -1):
        i = order[t]; r = rcv[i]
        if r != i: A[r] += A[i]
    return A


def main():
    a, meta = load_zin(); K = a['K']; land = K == 1; water = K >= 2; ny, nx = K.shape
    _, H = read_bmp(os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp')); H = H.astype(np.float64)
    # routing surface only (the heightmap is not changed): a smoothed float surface so the 8-bit flats get real slopes,
    # with gentle smooth noise for meanders; routing is 8-neighbour (natural directions) and every diagonal step is then
    # given a corner pixel, so the river is orthogonal as the engine requires
    from common import spectral_noise, gblur
    import spl
    g = np.random.default_rng(7)
    Hs = gblur(H, 2.0).astype(np.float64) + 1.2 * spectral_noise(H.shape, 30, g) + 0.15 * g.random(H.shape)
    order, rcv, _ = spl.route(Hs.ravel(), water.ravel(), ny, nx)
    A = accum(order, rcv, ny * nx)
    Z = land & (a['O'] == tag_index(meta, 'ZOL'))
    x = np.arange(nx); band = np.broadcast_to((np.minimum(x, nx - 1 - x) < 48)[None, :], (ny, nx))
    ok = (land & ~Z & ~band).ravel()
    riv = (A >= AREA) & ok
    isw = water.ravel(); hsf = Hs.ravel()
    r = rcv.copy(); keep = np.zeros(ny * nx, bool)

    def nb4(p):
        y, xx = divmod(p, nx)
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            yy = y + dy
            if 0 <= yy < ny: yield yy * nx + (xx + dx) % nx

    def clash(p, allowed):            # p would touch a river pixel side by side that it is not linked to
        return any(keep[q] and q not in allowed for q in nb4(p))

    for i in order:                       # downstream first; a branch that would touch another side by side stops there
        if not riv[i]: continue
        j = rcv[i]
        if not (isw[j] or keep[j]): continue
        yi, xi = divmod(i, nx); yj, xj = divmod(j, nx)
        if yi != yj and xi != xj:          # diagonal: insert a corner pixel
            cands = sorted((yi * nx + xj, yj * nx + xi), key=lambda c: hsf[c])
            done = False
            for c in cands:
                if isw[c]:
                    if not clash(i, (c, j)): r[i] = c; keep[i] = True; done = True; break
                elif ok[c] and keep[c]:
                    if not clash(i, (c, j)): r[i] = c; keep[i] = True; done = True; break
                elif ok[c] and not clash(c, (i, j)) and not clash(i, (c, j)):
                    keep[c] = True; r[c] = j; A[c] = max(A[c], A[i]); r[i] = c; keep[i] = True; done = True; break
            continue
        if not clash(i, (j,)):
            keep[i] = True
    # cut side-by-side contacts between pixels that do not flow into each other (the smaller branch is cut back upstream)
    donors = {}
    idx = np.nonzero(keep)[0]
    for i in idx:
        j = r[i]
        if keep[j]: donors.setdefault(j, []).append(i)
    Af = A
    good = keep
    def cut(i):
        st = [i]
        while st:
            p = st.pop()
            if keep[p]:
                keep[p] = False; st.extend(donors.get(p, []))
    changed = True; cuts = 0
    while changed:                        # one sweep per pass; repeat until a pass cuts nothing
        changed = False
        for i in np.nonzero(keep)[0]:
            if not keep[i]: continue
            y, xx = divmod(i, nx)
            for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                yy = y + dy
                if yy < 0 or yy >= ny: continue
                j = yy * nx + (xx + dx) % nx
                if keep[j] and keep[i] and r[i] != j and r[j] != i:
                    cut(i if Af[i] < Af[j] else j); cuts += 1; changed = True
    # build trees, mark sources and flow-ins, widths
    out = np.full(ny * nx, 255, np.uint8); out[isw] = 254
    keep_idx = np.nonzero(keep)[0]
    for i in keep_idx:
        w = 3
        for t, v in WIDTHS:
            if Af[i] >= t: w = v
        out[i] = w
    donors = {}
    for i in keep_idx:
        j = r[i]
        if keep[j]: donors.setdefault(j, []).append(i)
    mouths = [i for i in keep_idx if isw[r[i]]]
    nriv = 0; dropped = 0
    for m in mouths:
        # walk the tree; main stem = always the donor with the largest area
        tree = []; st = [m]
        while st:
            p = st.pop(); tree.append(p); st.extend(donors.get(p, []))
        if len(tree) < MIN_LEN:
            for p in tree: out[p] = 255
            dropped += 1; continue
        nriv += 1
        def stem(p):
            path = [p]
            while donors.get(p):
                p = max(donors[p], key=lambda q: Af[q]); path.append(p)
            return path
        main = stem(m); out[main[-1]] = 0
        onstem = set(main); queue = [main]
        while queue:
            path = queue.pop()
            for p in path:
                for q in donors.get(p, []):
                    if q in onstem: continue
                    br = stem(q); onstem.update(br)
                    out[q] = 1                       # the tributary's last pixel before the river it joins
                    queue.append(br)
    hdr, _ = read_bmp(os.path.join(MOD, 'map', 'rivers.bmp'))
    write_bmp(hdr, os.path.join(SCR, f'rivers_{TAG}.bmp'), out.reshape(ny, nx))
    rep = dict(area_threshold=AREA, rivers=nriv, short_dropped=dropped, river_px=int((out < 12).sum()), side_contacts_cut=cuts,
               sources=int((out == 0).sum()), flow_ins=int((out == 1).sum()))
    json.dump(rep, open(os.path.join(SCR, f'rivers_{TAG}_report.json'), 'w'), indent=1); print(rep)


if __name__ == '__main__':
    main()

"""Mountains grown by uplift and river incision (the stream-power law), for relief V2 (owner answer 270; the owner's word on the
method: "it has to be dynamic").

    from uplift_erosion import grow
    h = grow(base, uplift, sea, iters=160)

The land is lifted where the uplift field says (the owner's ranges) and rivers cut into it at the rate K * A^m * S (A the area
draining through a pixel, S its slope), solved with Braun and Willett's implicit scheme (2013): each step routes water by steepest
descent on a priority-flooded surface (every pit drains), orders the pixels from the outlets upstream, accumulates the drainage
area and updates each height from its receiver's. Valleys form where water gathers and join into dendritic networks; between
them the ridges stay sharp; a little hillslope diffusion rounds the smallest bumps. The sea and the crop's edges are the outlets
and never change. This is the method of Cordonnier et al. (2016) for large-scale terrain from tectonic uplift and fluvial
erosion, written here for the scratch relief only.
"""
import heapq
import numpy as np
from numba import njit


@njit(cache=True)
def _route(h, outlet, ny, nx):
    """Priority flood from the outlets: the order (outlets first, each pixel after its receiver), the receiver of each pixel on
    the filled surface, and the distance to it (1 or sqrt 2)."""
    n = ny * nx; filled = h.copy(); closed = np.zeros(n, np.bool_)
    rec = np.arange(n); dist = np.ones(n); order = np.empty(n, np.int64); k = 0
    heap = [(0.0, np.int64(0))]; heap.pop()
    for i in range(n):
        if outlet[i]:
            heapq.heappush(heap, (filled[i], np.int64(i))); closed[i] = True
    DY = (-1, -1, -1, 0, 0, 1, 1, 1); DX = (-1, 0, 1, -1, 1, -1, 0, 1)
    while len(heap) > 0:
        hv, c = heapq.heappop(heap); order[k] = c; k += 1
        y = c // nx; x = c % nx
        for d in range(8):
            yy = y + DY[d]; xx = x + DX[d]
            if yy < 0 or yy >= ny or xx < 0 or xx >= nx: continue
            j = yy * nx + xx
            if closed[j]: continue
            closed[j] = True
            if filled[j] <= hv: filled[j] = hv + 1e-4
            rec[j] = c; dist[j] = 1.4142 if DX[d] != 0 and DY[d] != 0 else 1.0
            heapq.heappush(heap, (filled[j], j))
    # steepest descent among lower neighbours on the filled surface where one exists (sharper valleys than the flood tree)
    for i in range(n):
        if outlet[i]: continue
        y = i // nx; x = i % nx; best = 0.0
        for d in range(8):
            yy = y + DY[d]; xx = x + DX[d]
            if yy < 0 or yy >= ny or xx < 0 or xx >= nx: continue
            j = yy * nx + xx; L = 1.4142 if DX[d] != 0 and DY[d] != 0 else 1.0
            s = (filled[i] - filled[j]) / L
            if s > best: best = s; rec[i] = j; dist[i] = L
    return order[:k], rec, dist, filled


@njit(cache=True)
def _order_from(rec, outlet, n):
    """A topological order (receivers before donors) for the final receivers."""
    nd = np.zeros(n, np.int64)
    for i in range(n):
        if not outlet[i] and rec[i] != i: nd[rec[i]] += 1
    start = np.zeros(n + 1, np.int64)
    for i in range(n): start[i + 1] = start[i] + nd[i]
    fill = start[:-1].copy(); donors = np.empty(start[n], np.int64)
    for i in range(n):
        if not outlet[i] and rec[i] != i:
            donors[fill[rec[i]]] = i; fill[rec[i]] += 1
    order = np.empty(n, np.int64); k = 0; stack = np.empty(n, np.int64)
    for i in range(n):
        if outlet[i] or rec[i] == i:
            sp = 0; stack[sp] = i; sp += 1
            while sp > 0:
                sp -= 1; c = stack[sp]; order[k] = c; k += 1
                for t in range(start[c], start[c + 1]):
                    stack[sp] = donors[t]; sp += 1
    return order[:k]


@njit(cache=True)
def _step(h, U, outlet, order, rec, dist, K, m, dt):
    n = h.size; A = np.ones(n)
    for t in range(len(order) - 1, -1, -1):
        i = order[t]
        if not outlet[i] and rec[i] != i: A[rec[i]] += A[i]
    for t in range(len(order)):
        i = order[t]
        if outlet[i] or rec[i] == i: continue
        r = rec[i]; F = K * dt * A[i] ** m / dist[i]
        h[i] = (h[i] + dt * U[i] + F * h[r]) / (1 + F)
    return A


@njit(cache=True)
def _diffuse(h, fixed, ny, nx, kd):
    out = h.copy()
    for y in range(1, ny - 1):
        for x in range(1, nx - 1):
            i = y * nx + x
            if fixed[i]: continue
            out[i] = h[i] + kd * (h[i - 1] + h[i + 1] + h[i - nx] + h[i + nx] - 4 * h[i])
    return out


def grow(base, uplift, sea, iters=160, K=0.0025, m=0.5, dt=1.0, kd=0.04, edge_outlets=True):
    """base: start heights (float, the lowland); uplift: uplift per step (float >= 0); sea: bool. Returns heights."""
    ny, nx = base.shape; n = ny * nx
    h = base.astype(np.float64).ravel().copy(); U = uplift.astype(np.float64).ravel()
    outlet = sea.ravel().copy()
    if edge_outlets:
        e = np.zeros((ny, nx), bool); e[0, :] = e[-1, :] = e[:, 0] = e[:, -1] = True; outlet |= e.ravel()
    U[outlet] = 0.0
    for it in range(iters):
        _, rec, dist, _ = _route(h, outlet, ny, nx)
        order = _order_from(rec, outlet, n)
        A = _step(h, U, outlet, order, rec, dist, K, m, dt)
        if kd > 0: h = _diffuse(h, outlet, ny, nx, kd)
    return h.reshape(ny, nx), A.reshape(ny, nx)

"""Uplift and stream-power erosion on a grid that wraps east-west (numba).

Each step: priority-flood from the outlets (sea and any basin floor declared an outlet), steepest-descent receivers on the
filled surface, drainage area, implicit stream-power incision (Braun and Willett 2013), uplift, hillslope diffusion.
Depressions fill as the implicit step pulls a cell toward a higher receiver, so every land cell drains to an outlet.
"""
import heapq
import numpy as np
from numba import njit

DY = np.array([-1, -1, -1, 0, 0, 1, 1, 1], np.int64)
DX = np.array([-1, 0, 1, -1, 1, -1, 0, 1], np.int64)
DD = np.array([1.41421356, 1.0, 1.41421356, 1.0, 1.0, 1.41421356, 1.0, 1.41421356])


@njit(cache=False)   # no on-disk cache: keeps the repository folder clean
def route(h, outlet, ny, nx):
    n = ny * nx
    hf = h.copy()
    closed = np.zeros(n, np.bool_)
    order = np.empty(n, np.int64); k = 0
    heap = [(0.0, np.int64(0))]; heap.pop()
    for i in range(n):
        if outlet[i]:
            heapq.heappush(heap, (hf[i], np.int64(i))); closed[i] = True
    while len(heap) > 0:
        hv, c = heapq.heappop(heap)
        order[k] = c; k += 1
        y = c // nx; x = c % nx
        for d in range(8):
            yy = y + DY[d]
            if yy < 0 or yy >= ny:
                continue
            xx = (x + DX[d]) % nx
            j = yy * nx + xx
            if closed[j]:
                continue
            closed[j] = True
            if hf[j] <= hv:
                hf[j] = hv + 1e-5
            heapq.heappush(heap, (hf[j], j))
    rcv = np.arange(n)
    dist = np.ones(n)
    for i in range(n):
        if outlet[i]:
            continue
        y = i // nx; x = i % nx
        best = 0.0; bj = i; bd = 1.0
        for d in range(8):
            yy = y + DY[d]
            if yy < 0 or yy >= ny:
                continue
            xx = (x + DX[d]) % nx
            j = yy * nx + xx
            s = (hf[i] - hf[j]) / DD[d]
            if s > best:
                best = s; bj = j; bd = DD[d]
        rcv[i] = bj; dist[i] = bd
    return order[:k], rcv, dist


@njit(cache=False)   # no on-disk cache: keeps the repository folder clean
def accumulate(order, rcv, w):
    A = w.copy()
    for t in range(len(order) - 1, -1, -1):
        i = order[t]; r = rcv[i]
        if r != i:
            A[r] += A[i]
    return A


@njit(cache=False)   # no on-disk cache: keeps the repository folder clean
def incise(order, rcv, dist, h, A, Kf, m, dt):
    for t in range(len(order)):
        i = order[t]; r = rcv[i]
        if r == i:
            continue
        F = Kf[i] * dt * A[i] ** m / dist[i]
        h[i] = (h[i] + F * h[r]) / (1.0 + F)
    return h


def diffuse(h2d, kd, dt, fixed):
    lap = (np.roll(h2d, 1, 1) + np.roll(h2d, -1, 1) - 2 * h2d)
    lap[1:-1] += h2d[2:] + h2d[:-2] - 2 * h2d[1:-1]
    out = h2d + kd * dt * lap
    out[fixed] = h2d[fixed]
    return out


def run(h0, uplift, outlet, Kf, steps, m=0.45, dt=1.0, kd=0.12, log=None):
    """h0, uplift, Kf: 2-D float arrays; outlet: 2-D bool. Returns eroded heights and the last drainage area (cells)."""
    ny, nx = h0.shape
    h = h0.astype(np.float64).ravel().copy(); U = uplift.astype(np.float64).ravel(); out = outlet.ravel()
    Kr = Kf.astype(np.float64).ravel(); w = np.ones(ny * nx)
    A = w
    for s in range(steps):
        order, rcv, dist = route(h, out, ny, nx)
        A = accumulate(order, rcv, w)
        h = incise(order, rcv, dist, h, A, Kr, m, dt)
        h[~out] += U[~out] * dt
        h = diffuse(h.reshape(ny, nx), kd, dt, outlet).ravel()
        if log and (s % 20 == 0 or s == steps - 1):
            log(f'  step {s}: land mean {h[~out].mean():.2f} max {h.max():.1f}')
    return h.reshape(ny, nx), A.reshape(ny, nx), rcv.reshape(ny, nx)

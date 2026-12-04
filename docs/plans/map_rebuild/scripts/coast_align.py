"""Aligned cuts: many short straight coast pieces on one row or column across a stretch of map (several isles sharing one
straight top edge). For each row (column), side and window of WIN pixels, count the coast pixels on that line and compare with
the lines around it; a cut stands out as a line with far more coast pixels than its neighbours."""
import json, os
import numpy as np
SCR = r'C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\f3ee90f4-d430-4b8c-a77f-6361c251e6b3\scratchpad'
L = np.load(os.path.join(SCR, 'landmask.npy')); Wt = ~L
H, W = L.shape
WIN, STEP, MINC, RATIO, NB = 320, 80, 40, 4.0, 8
out = []
def scan(name, M, horizontal):
    # M[y, x] True where a coast pixel faces water on this side; for columns pass the transpose
    n_lines, n_along = M.shape
    cs = np.concatenate([np.zeros((n_lines, 1), np.int32), np.cumsum(M, axis=1, dtype=np.int32)], axis=1)
    for a in range(0, n_along - WIN + 1, STEP):
        cnt = cs[:, a + WIN] - cs[:, a]
        for ln in np.where(cnt >= MINC)[0]:
            lo, hi = max(0, ln - NB), min(n_lines, ln + NB + 1)
            nb = np.concatenate([cnt[lo:max(lo, ln - 1)], cnt[min(hi, ln + 2):hi]])
            base = float(nb.mean()) if len(nb) else 0.0
            if cnt[ln] >= RATIO * max(base, 1.0) and cnt[ln] == cnt[max(0, ln - 1):ln + 2].max():
                seg = np.where(M[ln, a:a + WIN])[0] + a
                pieces = int((np.diff(seg) > 3).sum() + 1) if len(seg) else 0
                out.append(dict(kind=name, line=int(ln), from_=int(a), to=int(a + WIN - 1), coast_pixels=int(cnt[ln]), neighbour_mean=round(base, 1), pieces=pieces,
                                first=int(seg.min()), last=int(seg.max())))
top = np.zeros_like(L); top[1:] = L[1:] & Wt[:-1]
bot = np.zeros_like(L); bot[:-1] = L[:-1] & Wt[1:]
lef = L & np.roll(Wt, 1, axis=1); rig = L & np.roll(Wt, -1, axis=1)
scan('row, water above', top, True); scan('row, water below', bot, True)
scan('column, water left', lef.T, False); scan('column, water right', rig.T, False)
# merge overlapping windows of the same line and side
out.sort(key=lambda r: (r['kind'], r['line'], r['first']))
merged = []
for r in out:
    m = merged[-1] if merged else None
    if m and m['kind'] == r['kind'] and m['line'] == r['line'] and r['first'] <= m['last'] + 4:
        m['last'] = max(m['last'], r['last']); m['coast_pixels'] = max(m['coast_pixels'], r['coast_pixels']); m['pieces'] = max(m['pieces'], r['pieces'])
        m['neighbour_mean'] = min(m['neighbour_mean'], r['neighbour_mean'])
    else: merged.append(dict(r))
json.dump(merged, open(os.path.join(SCR, 'coast_aligned.json'), 'w'), indent=1)
print(len(merged))
for r in sorted(merged, key=lambda r: -r['coast_pixels']): print(r['kind'], 'line', r['line'], r['first'], '-', r['last'], 'px', r['coast_pixels'], 'nb', r['neighbour_mean'], 'pieces', r['pieces'])

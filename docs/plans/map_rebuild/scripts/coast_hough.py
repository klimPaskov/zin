"""Straight coast cuts at any angle: probabilistic Hough on the coast pixels of the province map, then each segment kept only
when the coast really follows it (most sample points within 1 px of a coast pixel, water on one side of the line)."""
import json, os, math
import numpy as np, cv2
SCR = r'C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\f3ee90f4-d430-4b8c-a77f-6361c251e6b3\scratchpad'
L = np.load(os.path.join(SCR, 'landmask.npy')); Wt = ~L
H, W = L.shape
coast = np.zeros_like(L)
coast[1:-1] = L[1:-1] & (Wt[:-2] | Wt[2:] | np.roll(Wt, 1, axis=1)[1:-1] | np.roll(Wt, -1, axis=1)[1:-1])
img = coast.astype(np.uint8) * 255
near = cv2.dilate(img, np.ones((3, 3), np.uint8)) > 0
MINLEN, COVER, SIDE = 60, 0.72, 0.85
segs = cv2.HoughLinesP(img, 1, np.pi / 720, threshold=45, minLineLength=MINLEN, maxLineGap=45)
keep = []
for x0, y0, x1, y1 in (segs.reshape(-1, 4) if segs is not None else []):
    n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
    xs = np.round(np.linspace(x0, x1, n)).astype(int); ys = np.round(np.linspace(y0, y1, n)).astype(int)
    cov = near[ys, xs].mean()
    if cov < COVER: continue
    # normal and water side: sample 3 px either side
    dx, dy = x1 - x0, y1 - y0; ln = math.hypot(dx, dy); nx, ny = -dy / ln, dx / ln
    a = Wt[np.clip(np.round(ys + 3 * ny).astype(int), 0, H - 1), np.round(xs + 3 * nx).astype(int) % W]
    b = Wt[np.clip(np.round(ys - 3 * ny).astype(int), 0, H - 1), np.round(xs - 3 * nx).astype(int) % W]
    on = near[ys, xs]
    side = max((a & ~b)[on].mean(), (b & ~a)[on].mean())
    if side < SIDE: continue
    keep.append(dict(x0=int(x0), y0=int(y0), x1=int(x1), y1=int(y1), length=round(ln, 1), angle=round(math.degrees(math.atan2(dy, dx)) % 180, 1), cover=round(float(cov), 2), side=round(float(side), 2)))
# merge near-duplicates (same angle within 3 degrees, midpoints within 25 px, overlapping)
keep.sort(key=lambda s: -s['length'])
final = []
for s in keep:
    mx, my = (s['x0'] + s['x1']) / 2, (s['y0'] + s['y1']) / 2
    dup = False
    for f in final:
        fx, fy = (f['x0'] + f['x1']) / 2, (f['y0'] + f['y1']) / 2
        if abs(((s['angle'] - f['angle'] + 90) % 180) - 90) < 4 and math.hypot(mx - fx, my - fy) < max(25, f['length'] / 2):
            dup = True; break
    if not dup: final.append(s)
json.dump(final, open(os.path.join(SCR, 'coast_hough.json'), 'w'), indent=1)
print(len(segs) if segs is not None else 0, 'raw;', len(keep), 'kept;', len(final), 'after merge')
for s in final[:60]: print(s)

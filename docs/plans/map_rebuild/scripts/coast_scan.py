"""Read-only scan of map/provinces.bmp and map/heightmap.bmp for unnatural coastlines (worker 6, 22 November 2026).
A coast run is a straight stretch of land-water boundary: horizontal, vertical or 45-degree diagonal, at least MIN pixels long.
Runs on the same line that nearly touch are joined. Output: JSON of runs with provinces, states, holders and heightmap readings."""
import json, sys, os
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
SCR = r'C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\f3ee90f4-d430-4b8c-a77f-6361c251e6b3\scratchpad'
MIN_HV, MIN_DIAG, GAP = 24, 20, 2
prov = np.asarray(Image.open(os.path.join(ROOT, 'map/provinces.bmp')).convert('RGB')).astype(np.int32)
H, W, _ = prov.shape
key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
color2id, idtype = {}, {}
for line in open(os.path.join(ROOT, 'map/definition.csv'), encoding='utf-8', errors='replace'):
    p = line.strip().split(';')
    if len(p) < 5 or not p[0].isdigit(): continue
    i, r, g, b, t = int(p[0]), int(p[1]), int(p[2]), int(p[3]), p[4]
    color2id[(r << 16) | (g << 8) | b] = i; idtype[i] = t
ukeys, inv = np.unique(key, return_inverse=True)
uid = np.array([color2id.get(int(k), -1) for k in ukeys])
L = np.array([idtype.get(int(i), '') == 'land' for i in uid])[inv].reshape(H, W)
ids = uid[inv].reshape(H, W)
Wt = ~L
hm = np.asarray(Image.open(os.path.join(ROOT, 'map/heightmap.bmp')).convert('L')).astype(np.int32)
ps = json.load(open(os.path.join(SCR, 'pstate.json'), encoding='utf-8'))
pstate = {int(k): v for k, v in ps['provinceState'].items()}
sinfo = ps['states']
own = json.load(open(os.path.join(ROOT, 'tools/content/data/world/ownership_v2.json'), encoding='utf-8'))
holder = {s['id']: s['holder'] for s in own['states']}

def runs_1d(mask):  # start, end (inclusive) of True runs in a 1-D bool array
    d = np.diff(np.concatenate([[0], mask.astype(np.int8), [0]]))
    return list(zip(np.where(d == 1)[0], np.where(d == -1)[0] - 1))

found = []
# horizontal: land pixel with water directly above (top coast) or below (bottom coast)
for side, dy in (('water above', -1), ('water below', 1)):
    for y in range(1, H - 1):
        m = L[y] & Wt[y + dy]
        for a, b in runs_1d(m):
            found.append(dict(kind='horizontal', side=side, y=int(y), x0=int(a), x1=int(b)))
for side, dx in (('water left', -1), ('water right', 1)):
    for x in range(W):
        m = L[:, x] & Wt[:, (x + dx) % W]
        m[0] = m[-1] = False
        for a, b in runs_1d(m):
            found.append(dict(kind='vertical', side=side, x=int(x), y0=int(a), y1=int(b)))
# join collinear runs separated by at most GAP pixels
def join(rs, axis_key, a, b):
    rs.sort(key=lambda r: (r['side'], r[axis_key], r[a]))
    out = []
    for r in rs:
        if out and out[-1]['side'] == r['side'] and out[-1][axis_key] == r[axis_key] and r[a] - out[-1][b] <= GAP + 1:
            out[-1][b] = max(out[-1][b], r[b])
        else: out.append(dict(r))
    return out
hz = join([r for r in found if r['kind'] == 'horizontal'], 'y', 'x0', 'x1')
vt = join([r for r in found if r['kind'] == 'vertical'], 'x', 'y0', 'y1')
runs = [r for r in hz if r['x1'] - r['x0'] + 1 >= MIN_HV] + [r for r in vt if r['y1'] - r['y0'] + 1 >= MIN_HV]
# diagonals: land pixel with water at the 45-degree outer neighbour, along (1,1) and (1,-1)
for dname, (sx, sy), outs in (('diagonal \\', (1, 1), ((1, -1), (-1, 1))), ('diagonal /', (1, -1), ((1, 1), (-1, -1)))):
    for ox, oy in outs:
        shifted = np.zeros_like(Wt)
        ys, ye = max(0, -oy), H - max(0, oy)
        shifted[ys:ye] = np.roll(Wt, -ox, axis=1)[ys + oy:ye + oy]
        C = L & shifted
        # walk each diagonal line
        for start in range(-(H - 1), W) if sy == 1 else range(0, W + H - 1):
            if sy == 1:
                xs = np.arange(max(0, start), min(W, start + H)); yy = xs - start
            else:
                xs = np.arange(max(0, start - (H - 1)), min(W, start + 1)); yy = start - xs
            if len(xs) < MIN_DIAG: continue
            line = C[yy, xs]
            for a, b in runs_1d(line):
                if b - a + 1 >= MIN_DIAG:
                    runs.append(dict(kind=dname, side=f'water at ({ox},{oy})', x0=int(xs[a]), y0=int(yy[a]), x1=int(xs[b]), y1=int(yy[b])))

def pts(r):
    if r['kind'] == 'horizontal': return [(x, r['y']) for x in range(r['x0'], r['x1'] + 1)]
    if r['kind'] == 'vertical': return [(r['x'], y) for y in range(r['y0'], r['y1'] + 1)]
    n = abs(r['x1'] - r['x0']) + 1; sx = 1; sy = 1 if r['y1'] > r['y0'] else -1
    return [(r['x0'] + k, r['y0'] + k * sy) for k in range(n)]
for r in runs:
    P = pts(r); r['length'] = len(P)
    pv = sorted({int(ids[y, x]) for x, y in P})
    r['provinces'] = pv
    st = sorted({pstate[p] for p in pv if p in pstate})
    r['states'] = [dict(id=s, name=sinfo.get(str(s), {}).get('name'), today=sinfo.get(str(s), {}).get('owner'), holder=holder.get(s)) for s in st]
    xs = [p[0] for p in P]; ys = [p[1] for p in P]
    r['mid'] = [int(np.median(xs)), int(np.median(ys))]
    r['frame_edge'] = min(ys) <= 1 or max(ys) >= H - 2
    # heightmap: land side vs water side, and how straight the heightmap's own edge is
    if r['kind'] == 'horizontal':
        dy = -1 if r['side'] == 'water above' else 1
        land_h = [hm[y, x] for x, y in P]; water_h = [hm[min(H - 1, max(0, y + dy * 2)), x] for x, y in P]
    elif r['kind'] == 'vertical':
        dx = -1 if r['side'] == 'water left' else 1
        land_h = [hm[y, x] for x, y in P]; water_h = [hm[y, (x + dx * 2) % W] for x, y in P]
    else:
        land_h = [hm[y, x] for x, y in P]; water_h = land_h
    r['height_land'] = round(float(np.mean(land_h)), 1); r['height_water_side'] = round(float(np.mean(water_h)), 1)
    r['height_step'] = round(r['height_land'] - r['height_water_side'], 1)
runs.sort(key=lambda r: -r['length'])
json.dump(dict(W=W, H=H, min_hv=MIN_HV, min_diag=MIN_DIAG, runs=runs), open(os.path.join(SCR, 'coast_runs.json'), 'w', encoding='utf-8'), indent=1)
np.save(os.path.join(SCR, 'landmask.npy'), L)
print(len(runs), 'runs;', sum(r['kind'] == 'horizontal' for r in runs), 'h', sum(r['kind'] == 'vertical' for r in runs), 'v', sum(r['kind'].startswith('diag') for r in runs), 'd')
for r in runs[:40]: print(r['kind'], r['length'], r['mid'], [s['name'] for s in r['states']][:4], r['height_step'], 'FRAME' if r['frame_edge'] else '')

"""Join the three scans (any-angle Hough segments, axis and 45-degree runs, aligned cuts), tie each finding to provinces, states and
holders, and draw a crop per finding plus an overview. Writes findings.json and the pictures into docs/plans/map_rebuild/coast_crops/."""
import json, os, math
import numpy as np, cv2
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ROOT = r'C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin'
SCR = r'C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\f3ee90f4-d430-4b8c-a77f-6361c251e6b3\scratchpad'
OUT = os.path.join(ROOT, 'docs', 'plans', 'map_rebuild', 'coast_crops'); os.makedirs(OUT, exist_ok=True)
L = np.load(os.path.join(SCR, 'landmask.npy')); H, W = L.shape
prov = np.asarray(Image.open(os.path.join(ROOT, 'map/provinces.bmp')).convert('RGB')).astype(np.int32)
key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
color2id = {}
for line in open(os.path.join(ROOT, 'map/definition.csv'), encoding='utf-8', errors='replace'):
    p = line.strip().split(';')
    if len(p) >= 5 and p[0].isdigit(): color2id[(int(p[1]) << 16) | (int(p[2]) << 8) | int(p[3])] = int(p[0])
uk, inv = np.unique(key, return_inverse=True); ids = np.array([color2id.get(int(k), -1) for k in uk])[inv].reshape(H, W)
hm = np.asarray(Image.open(os.path.join(ROOT, 'map/heightmap.bmp')).convert('L'))
ps = json.load(open(os.path.join(SCR, 'pstate.json'), encoding='utf-8'))
pstate = {int(k): v for k, v in ps['provinceState'].items()}; sinfo = ps['states']
own = json.load(open(os.path.join(ROOT, 'tools/content/data/world/ownership_v2.json'), encoding='utf-8'))
holder = {s['id']: s['holder'] for s in own['states']}

finds = []
for s in json.load(open(os.path.join(SCR, 'coast_hough.json'))):
    finds.append(dict(source='straight line', x0=s['x0'], y0=s['y0'], x1=s['x1'], y1=s['y1'], length=s['length'], angle=s['angle'], cover=s['cover']))
def on_hough(x0, y0, x1, y1):
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    for f in finds:
        if f['source'] != 'straight line': continue
        dx, dy = f['x1'] - f['x0'], f['y1'] - f['y0']; ln = math.hypot(dx, dy)
        t = ((mx - f['x0']) * dx + (my - f['y0']) * dy) / (ln * ln)
        d = abs((mx - f['x0']) * dy - (my - f['y0']) * dx) / ln
        if -0.1 <= t <= 1.1 and d < 4: return True
    return False
cr = json.load(open(os.path.join(SCR, 'coast_runs.json')))
for r in cr['runs']:
    if r['kind'] == 'horizontal': x0, y0, x1, y1 = r['x0'], r['y'], r['x1'], r['y']
    elif r['kind'] == 'vertical': x0, y0, x1, y1 = r['x'], r['y0'], r['x'], r['y1']
    else: x0, y0, x1, y1 = r['x0'], r['y0'], r['x1'], r['y1']
    if on_hough(x0, y0, x1, y1): continue
    finds.append(dict(source=f"{r['kind']} run", x0=x0, y0=y0, x1=x1, y1=y1, length=r['length'], angle=None, cover=1.0))
for a in json.load(open(os.path.join(SCR, 'coast_aligned.json'))):
    if a['kind'].startswith('row'): x0, y0, x1, y1 = a['first'], a['line'], a['last'], a['line']
    else: x0, y0, x1, y1 = a['line'], a['first'], a['line'], a['last']
    if on_hough(x0, y0, x1, y1): continue
    finds.append(dict(source=f"aligned cut ({a['kind']}, {a['pieces']} pieces, {a['coast_pixels']} coast px)", x0=x0, y0=y0, x1=x1, y1=y1, length=float(max(abs(x1 - x0), abs(y1 - y0))), angle=None, cover=None))
# tie to provinces and states: land pixels within 2 px of the line
for f in finds:
    n = int(max(abs(f['x1'] - f['x0']), abs(f['y1'] - f['y0']))) + 1
    xs = np.round(np.linspace(f['x0'], f['x1'], n)).astype(int); ys = np.round(np.linspace(f['y0'], f['y1'], n)).astype(int)
    pv = set()
    for ox in range(-2, 3):
        for oy in range(-2, 3):
            yy = np.clip(ys + oy, 0, H - 1); xx = (xs + ox) % W
            m = L[yy, xx]; pv |= set(ids[yy[m], xx[m]].tolist())
    f['provinces'] = sorted(pv)
    st = sorted({pstate[p] for p in pv if p in pstate})
    f['states'] = [dict(id=s, name=sinfo.get(str(s), {}).get('name'), today=sinfo.get(str(s), {}).get('owner'), holder=holder.get(s)) for s in st]
    f['wrap_seam'] = min(f['x0'], f['x1']) >= W - 60 or max(f['x0'], f['x1']) <= 60
    f['mid'] = [int((f['x0'] + f['x1']) / 2), int((f['y0'] + f['y1']) / 2)]
finds.sort(key=lambda f: (f['wrap_seam'], -f['length']))
for i, f in enumerate(finds, 1): f['n'] = i
# pictures: heightmap relief tinted by land, province borders, the finding in red
gray = hm.astype(np.float32)
base = np.stack([gray * 0.55 + 70, gray * 0.6 + 80, gray * 0.5 + 90], -1)
base[~L] = [92, 120, 150]
edge = np.zeros_like(L); edge[:, 1:] |= ids[:, 1:] != ids[:, :-1]; edge[1:, :] |= ids[1:, :] != ids[:-1, :]
base[edge & L] *= 0.55
base = np.clip(base, 0, 255).astype(np.uint8)
for f in finds:
    cx, cy = f['mid']; hw = int(max(110, f['length'] * 0.75)); hh = int(hw * 0.65)
    x0, x1 = cx - hw, cx + hw; y0, y1 = max(0, cy - hh), min(H, cy + hh)
    cols = np.arange(x0, x1) % W
    crop = base[y0:y1][:, cols].copy()
    crop = cv2.line(np.ascontiguousarray(crop), (f['x0'] - x0 if f['x0'] - x0 >= 0 else f['x0'] - x0 + W, f['y0'] - y0), (f['x1'] - x0 if f['x1'] - x0 >= 0 else f['x1'] - x0 + W, f['y1'] - y0), (230, 30, 30), 1)
    im = Image.fromarray(crop); sc = max(1, int(720 / im.width)) if im.width < 720 else 1
    im = im.resize((im.width * sc, im.height * sc), Image.NEAREST)
    f['crop'] = f'coast_crops/{f["n"]:03d}.jpg'
    im.save(os.path.join(OUT, f'{f["n"]:03d}.jpg'), quality=82)
ov = Image.fromarray(base).resize((2560, 1280), Image.BILINEAR)
ovc = np.array(ov, dtype=np.uint8, copy=True)
for f in finds:
    cv2.line(ovc, (f['x0'] // 2, f['y0'] // 2), (f['x1'] // 2, f['y1'] // 2), (230, 30, 30), 3)
    cv2.putText(ovc, str(f['n']), (f['mid'][0] // 2 + 4, f['mid'][1] // 2 - 4), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 0), 1, cv2.LINE_AA)
Image.fromarray(ovc).save(os.path.join(OUT, 'overview.jpg'), quality=80)
json.dump(finds, open(os.path.join(SCR, 'findings.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(finds), sum(f['wrap_seam'] for f in finds), 'on the wrap seam')

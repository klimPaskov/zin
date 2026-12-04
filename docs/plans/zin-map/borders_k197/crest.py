"""K197: the Great Wall's crest, found on the heightmap. python crest.py [--sigma S] [--lam L]
The Wall's geography polyline (range_great_wall) is smoothed into a centre curve, resampled every pixel of arc length, and the
crest is the path of greatest height across a band of +-BAND px about it, found by a Viterbi pass: at each step the offset may
move at most one pixel, and each change costs LAM (in height units), so the path follows ridges and knobs of the massif and not
pixel noise. Writes crest.json (the path as map pixel points, with its offset from the polyline per step) beside this file and
docs/assets/zin-map/borders_k197/crest.png (the relief with the polyline yellow and the crest cyan)."""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
args = sys.argv[1:]
opt = {args[i]: args[i + 1] for i in range(0, len(args) - 1, 2)}
SIGMA = float(opt.get('--sigma', 2.5)); LAM = float(opt.get('--lam', 0.6)); BAND = int(opt.get('--band', 45)); SMOOTH = 40
HM = opt.get('--heightmap', os.path.join(ROOT, 'map', 'heightmap.bmp'))
geo = json.load(open(os.path.join(ROOT, 'tools', 'content', 'data', 'geography', 'import', 'aoaz.geography.json'), encoding='utf-8'))
wall = [r for r in geo['ranges'] if r['id'] == 'range_great_wall'][0]
P = np.array([(x * 5120, y * 2560) for x, y in wall['path']])


def centre_curve(P, step=1.0, smooth=SMOOTH):
    """Dense resample of the polyline, then a Gaussian smoothing of the coordinates (ends held)."""
    seg = np.hypot(*np.diff(P, axis=0).T); s = np.concatenate([[0], np.cumsum(seg)])
    t = np.arange(0, s[-1], step)
    C = np.stack([np.interp(t, s, P[:, 0]), np.interp(t, s, P[:, 1])], 1)
    pad = int(3 * smooth)
    ext = np.concatenate([2 * C[:1] - C[pad:0:-1], C, 2 * C[-1:] - C[-2:-pad - 2:-1]])
    Cs = np.stack([ndimage.gaussian_filter1d(ext[:, i], smooth) for i in (0, 1)], 1)[pad:-pad]
    return Cs


C = centre_curve(P)
T = np.gradient(C, axis=0); T /= np.hypot(*T.T)[:, None]
N = np.stack([-T[:, 1], T[:, 0]], 1)               # normal pointing east of the line's southward run
hm = np.asarray(Image.open(HM).convert('L')).astype(np.float32)
pad = BAND + 20
xa, ya = int(C[:, 0].min()) - pad, int(C[:, 1].min()) - pad
xb, yb = int(C[:, 0].max()) + pad, int(C[:, 1].max()) + pad
sub = ndimage.gaussian_filter(hm[ya:yb, xa:xb], SIGMA)
offs = np.arange(-BAND, BAND + 1)
X = C[:, None, 0] + offs[None, :] * N[:, None, 0] - xa
Y = C[:, None, 1] + offs[None, :] * N[:, None, 1] - ya
Hs = ndimage.map_coordinates(sub, [Y.ravel(), X.ravel()], order=1).reshape(X.shape)
# Viterbi: maximise sum of height minus LAM per offset change, offset change at most 1 per step
n, m = Hs.shape
score = Hs[0].copy(); back = np.zeros((n, m), np.int8)
for i in range(1, n):
    cand = np.stack([np.r_[-1e9, score[:-1]] - LAM, score, np.r_[score[1:], -1e9] - LAM])  # from d-1, d, d+1
    k = np.argmax(cand, 0); score = cand[k, np.arange(m)] + Hs[i]; back[i] = k - 1
# back[i, j]: the step the path took into offset j at step i (-1 means it came from j-1)
d = np.zeros(n, int); d[-1] = int(np.argmax(score))
for i in range(n - 1, 0, -1): d[i - 1] = d[i] + back[i, d[i]]
off = offs[d].astype(float)
off_s = ndimage.gaussian_filter1d(off, 3, mode='nearest')
path = C + off_s[:, None] * N
# offset of the crest from the raw polyline (not the smoothed centre): distance to the polyline per step
def dist_to_poly(q):
    best = 1e9
    for a, b in zip(P[:-1], P[1:]):
        u = b - a; t = np.clip(((q - a) @ u) / (u @ u), 0, 1); best = min(best, np.hypot(*(a + t * u - q)))
    return best
dev = np.array([dist_to_poly(q) for q in path[::5]])
rep = dict(params=dict(SIGMA=SIGMA, LAM=LAM, BAND=BAND, SMOOTH=SMOOTH), steps=int(n), offset_from_centre=dict(min=float(off_s.min()), max=float(off_s.max())),
           deviation_from_polyline_px=dict(median=float(np.median(dev)), p90=float(np.percentile(dev, 90)), max=float(dev.max())),
           crest_height=dict(mean=float(Hs[np.arange(n), d].mean())), path=[[round(float(x), 1), round(float(y), 1)] for x, y in path[::2]])
json.dump(rep, open(os.path.join(HERE, 'crest.json'), 'w'))
# picture
bx0, by0, bx1, by1 = 3150, 1020, 3560, 1900
crop = ndimage.gaussian_filter(hm[by0:by1, bx0:bx1], 1.5)
lo, hi = np.percentile(crop, [2, 99.7]); g = np.clip((crop - lo) / (hi - lo), 0, 1) * 235 + 10
img = Image.fromarray(g.astype(np.uint8)).convert('RGB').resize(((bx1 - bx0) * 2, (by1 - by0) * 2), Image.BICUBIC)
dr = ImageDraw.Draw(img)
dr.line([((x - bx0) * 2, (y - by0) * 2) for x, y in P], fill=(255, 210, 0), width=2)
dr.line([((x - bx0) * 2, (y - by0) * 2) for x, y in path[::2]], fill=(0, 220, 255), width=2)
img.save(os.path.join(ROOT, 'docs', 'assets', 'zin-map', 'borders_k197', 'crest.png'))
print(json.dumps({k: v for k, v in rep.items() if k != 'path'}))

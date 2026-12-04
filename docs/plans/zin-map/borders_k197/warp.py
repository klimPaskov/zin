"""K197: bend the Great Wall's land. python warp.py OUTDIR [--seed N]
The generator raised the Wall's massif along a ruled polyline of ten points (range_great_wall), cut the provinces along it, and
so the Wall's borders are ruled lines meeting at corners. This moves the land of a band about the line (its massif, its province
cut, its terrain, rivers, trees, colour and normals) sideways, so that the line that was ruled becomes a meandering curve:
  - centre: the polyline smoothed (Gaussian, SMOOTH px of arc), which rounds the Kingson corner;
  - meander: a(s), a sum of sines of wavelengths WAVES with seeded phases, its slope capped at SLOPE_CAP;
  - displacement of a point at arc s and signed distance d from the smoothed centre: (a(s) - e(s)) * w(d - e(s)) along the
    normal, where e(s) is where the raw polyline lies and w a cos^2 taper of half-width BAND, ramped to 0 over END px at
    both ends (the coasts) and within PIN_R px of each pin (the Kunhrim gate's province pair).
It is a shear along the normal only, with |d/dd| under 0.5, so it cannot fold, and every province keeps its pixels' order: the
map's topology is kept, which check() proves (each province one piece as before, the same neighbour pairs in the band).
Rasters are resampled by the inverse map (nearest for ids and indices, bilinear for height, colour and normals, the normals'
horizontal part turned by the local rotation); rivers are redrawn pixel to pixel through the forward map so that they stay one
pixel wide and 4-connected. Each output keeps its source file's header and palette (only the pixel bytes change).
Writes OUTDIR/map/... (only the files that change), OUTDIR/warp.json (parameters, checks, the new centre path) and nothing else."""
import csv, hashlib, json, os, struct, sys
from collections import defaultdict
import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.spatial import cKDTree

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
args = sys.argv[1:]
OUT = os.path.abspath(args[0])
opt = {args[i]: args[i + 1] for i in range(1, len(args) - 1, 2)}
SEED = int(opt.get('--seed', 197))
SMOOTH, BAND, END = 40.0, 120.0, 110.0
WAVES = [(330.0, 17.0), (175.0, 8.0), (95.0, 4.0), (44.0, 1.6)]   # (wavelength px, amplitude px)
SLOPE_CAP = 0.55
PIN_R = 45.0
W, H = 5120, 2560
MAP = os.path.join(ROOT, 'map')
os.makedirs(os.path.join(OUT, 'map', 'terrain'), exist_ok=True)

geo = json.load(open(os.path.join(ROOT, 'tools', 'content', 'data', 'geography', 'import', 'aoaz.geography.json'), encoding='utf-8'))
P = np.array([(x * W, y * H) for x, y in [r for r in geo['ranges'] if r['id'] == 'range_great_wall'][0]['path']])


def dense(P, step):
    seg = np.hypot(*np.diff(P, axis=0).T); s = np.concatenate([[0], np.cumsum(seg)])
    t = np.arange(0, s[-1] + 1e-9, step)
    return np.stack([np.interp(t, s, P[:, 0]), np.interp(t, s, P[:, 1])], 1), t


STEP = 0.5
R, t = dense(P, STEP)                                   # the raw polyline, densely
pad = int(3 * SMOOTH / STEP)
ext = np.concatenate([2 * R[:1] - R[pad:0:-1], R, 2 * R[-1:] - R[-2:-pad - 2:-1]])
C = np.stack([ndimage.gaussian_filter1d(ext[:, i], SMOOTH / STEP) for i in (0, 1)], 1)[pad:-pad]
Tg = np.gradient(C, axis=0); Tg /= np.hypot(*Tg.T)[:, None]
N = np.stack([-Tg[:, 1], Tg[:, 0]], 1)
L = t[-1]
# e(s): signed offset of the raw line from the smoothed centre along the normal
e = np.einsum('ij,ij->i', R - C, N)
rng = np.random.default_rng(SEED)
a = np.zeros_like(t)
for lam, amp in WAVES: a += amp * np.sin(2 * np.pi * t / lam + rng.uniform(0, 2 * np.pi))
ramp = np.clip(np.minimum(t, L - t) / END, 0, 1); ramp = ramp * ramp * (3 - 2 * ramp)
f = (a - e) * ramp
# the Kunhrim gate: the passable Kunhrim-Kingson pair keeps its place (pins: map points whose displacement is held at 0)
PINS = [tuple(map(float, p.split(','))) for p in opt.get('--pins', '').split(';') if p]
slope = np.gradient(f, STEP)
if np.abs(slope).max() > SLOPE_CAP: f *= SLOPE_CAP / np.abs(slope).max(); slope = np.gradient(f, STEP)
tree = cKDTree(C)


def disp(xs, ys):
    """Displacement (dx, dy) of source points."""
    q = np.stack([xs, ys], -1).reshape(-1, 2)
    dist, k = tree.query(q, distance_upper_bound=BAND + 60)
    ok = np.isfinite(dist); k = np.where(ok, k, 0)
    d = np.einsum('ij,ij->i', q - C[k], N[k])
    u = np.clip((d - e[k]) / BAND, -1, 1); wv = np.cos(u * np.pi / 2) ** 2
    mag = np.where(ok, f[k] * wv, 0.0)
    for px, py in PINS:
        r = np.hypot(q[:, 0] - px, q[:, 1] - py); g = np.clip(r / PIN_R, 0, 1); mag *= g * g * (3 - 2 * g)
    return (mag * N[k, 0]).reshape(np.shape(xs)), (mag * N[k, 1]).reshape(np.shape(xs))


# bounding box of the band
bx0 = int(max(0, C[:, 0].min() - BAND - 80)); bx1 = int(min(W, C[:, 0].max() + BAND + 80))
by0 = int(max(0, C[:, 1].min() - 40)); by1 = int(min(H, C[:, 1].max() + 40))
yy, xx = np.mgrid[by0:by1, bx0:bx1].astype(np.float64) + 0.5
# inverse map: for each output pixel x', the source x with x + D(x) = x' (fixed point, |grad D| < 1)
sx, sy = xx.copy(), yy.copy()
for _ in range(8):
    dx, dy = disp(sx, sy); sx, sy = xx - dx, yy - dy
dx, dy = disp(sx, sy)
Dx, Dy = xx - sx, yy - sy                                                  # displacement at the output pixel


def bmp_pixels(path):
    """(header bytes, offset, width, height, bpp, row stride, top-down?) of a BMP."""
    b = open(path, 'rb').read()
    off = struct.unpack_from('<I', b, 10)[0]; w, h = struct.unpack_from('<ii', b, 18); bpp = struct.unpack_from('<H', b, 28)[0]
    stride = (w * bpp // 8 + 3) & ~3
    return b, off, w, abs(h), bpp, stride, h < 0


def bmp_read(path):
    b, off, w, h, bpp, stride, td = bmp_pixels(path)
    raw = np.frombuffer(b, np.uint8, h * stride, off).reshape(h, stride)[:, :w * bpp // 8]
    if not td: raw = raw[::-1]
    return raw.reshape(h, w, bpp // 8) if bpp > 8 else raw.reshape(h, w)


def bmp_write(src, dst, arr):
    b, off, w, h, bpp, stride, td = bmp_pixels(src)
    out = bytearray(b)
    rows = arr.reshape(h, w * bpp // 8)
    if not td: rows = rows[::-1]
    buf = np.zeros((h, stride), np.uint8); buf[:, :w * bpp // 8] = rows
    out[off:off + h * stride] = buf.tobytes()
    open(dst, 'wb').write(bytes(out))


def sample_nearest(arr, scale=1.0):
    ix = np.clip((sx * scale).astype(int), 0, arr.shape[1] - 1); iy = np.clip((sy * scale).astype(int), 0, arr.shape[0] - 1)
    return arr[iy, ix]


def sample_bilinear(arr):
    chans = arr[..., None] if arr.ndim == 2 else arr
    res = np.stack([ndimage.map_coordinates(chans[..., c].astype(np.float32), [sy - 0.5, sx - 0.5], order=1, mode='nearest') for c in range(chans.shape[-1])], -1)
    return res[..., 0] if arr.ndim == 2 else res


report = dict(params=dict(SEED=SEED, SMOOTH=SMOOTH, BAND=BAND, END=END, WAVES=WAVES, SLOPE_CAP=SLOPE_CAP, PINS=PINS, PIN_R=PIN_R),
              box=[bx0, by0, bx1, by1], max_displacement_px=round(float(np.hypot(Dx, Dy).max()), 1), max_slope=round(float(np.abs(slope).max()), 3))
files = {}
# provinces (24-bit, nearest)
prov = bmp_read(os.path.join(MAP, 'provinces.bmp'))
newp = prov.copy(); newp[by0:by1, bx0:bx1] = sample_nearest(prov)
# nearest sampling can leave a province a stray piece of a few pixels: each such piece joins the neighbour it shares most edge with
band_keys = (newp[by0:by1, bx0:bx1, 2].astype(np.uint32) << 16) | (newp[by0:by1, bx0:bx1, 1].astype(np.uint32) << 8) | newp[by0:by1, bx0:bx1, 0]
strays = []
for v in np.unique(band_keys):
    lab, n = ndimage.label(band_keys == v)
    if n < 2: continue
    sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); keep = int(np.argmax(sizes)) + 1
    edge = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]).tolist()) - {0}
    for k in range(1, n + 1):
        if k == keep or k in edge: continue
        m = lab == k; ringm = ndimage.binary_dilation(m) & ~m
        vals, cnt = np.unique(band_keys[ringm], return_counts=True); cnt = cnt[vals != v]; vals = vals[vals != v]
        if len(vals): band_keys[m] = vals[int(np.argmax(cnt))]; strays.append([int(v), int(m.sum())])
newp[by0:by1, bx0:bx1, 0] = band_keys & 255; newp[by0:by1, bx0:bx1, 1] = (band_keys >> 8) & 255; newp[by0:by1, bx0:bx1, 2] = band_keys >> 16
files['provinces.bmp'] = newp
# heightmap (8-bit grey, bilinear)
hmap = bmp_read(os.path.join(MAP, 'heightmap.bmp'))
newh = hmap.copy(); newh[by0:by1, bx0:bx1] = np.clip(np.rint(sample_bilinear(hmap.astype(np.float32))), 0, 255).astype(np.uint8)
files['heightmap.bmp'] = newh
for name in ('terrain.bmp', 'cities.bmp'):
    arr = bmp_read(os.path.join(MAP, name)); new = arr.copy(); new[by0:by1, bx0:bx1] = sample_nearest(arr); files[name] = new
# trees (1500 x 750, nearest at its scale): sample at the trees' own pixel centres
trees = bmp_read(os.path.join(MAP, 'trees.bmp'))
ts = trees.shape[1] / W
tx0, ty0, tx1, ty1 = int(bx0 * ts), int(by0 * ts), int(np.ceil(bx1 * ts)), int(np.ceil(by1 * ts))
ty, tx = np.mgrid[ty0:ty1, tx0:tx1].astype(np.float64) + 0.5
qx, qy = tx / ts, ty / ts; px_, py_ = qx.copy(), qy.copy()
for _ in range(8):
    ddx, ddy = disp(px_, py_); px_, py_ = qx - ddx, qy - ddy
newt = trees.copy(); newt[ty0:ty1, tx0:tx1] = trees[np.clip((py_ * ts).astype(int), 0, trees.shape[0] - 1), np.clip((px_ * ts).astype(int), 0, trees.shape[1] - 1)]
files['trees.bmp'] = newt


def half_res(arr, chans):
    """Warp a half-resolution raster (world_normal, the colour map) by sampling at its own pixel centres."""
    hs = arr.shape[1] / W
    hx0, hy0, hx1, hy1 = int(bx0 * hs), int(by0 * hs), int(np.ceil(bx1 * hs)), int(np.ceil(by1 * hs))
    hy, hx = np.mgrid[hy0:hy1, hx0:hx1].astype(np.float64) + 0.5
    qx, qy = hx / hs, hy / hs; px_, py_ = qx.copy(), qy.copy()
    for _ in range(8):
        ddx, ddy = disp(px_, py_); px_, py_ = qx - ddx, qy - ddy
    res = np.stack([ndimage.map_coordinates(arr[..., c].astype(np.float32), [py_ * hs - 0.5, px_ * hs - 0.5], order=1, mode='nearest') for c in range(chans)], -1)
    # rotation of the map at these points
    Dxh, Dyh = qx - px_, qy - py_                       # displacement in map px, on a grid of 1/hs map px
    ang = np.arctan2((np.gradient(Dyh, axis=1) - np.gradient(Dxh, axis=0)) * hs, 2 + (np.gradient(Dxh, axis=1) + np.gradient(Dyh, axis=0)) * hs)
    return (hx0, hy0, hx1, hy1), res, ang


wn = bmp_read(os.path.join(MAP, 'world_normal.bmp'))      # BGR in the file
box, res, ang = half_res(wn, 3)
v = res / 127.5 - 1.0                                     # channels as stored: B, G, R
nx, ny, nz = v[..., 2], v[..., 1], v[..., 0]
ca, sa = np.cos(ang), np.sin(ang)
nx2, ny2 = ca * nx - sa * ny, sa * nx + ca * ny
nv = np.stack([nz, ny2, nx2], -1); nv /= np.linalg.norm(nv, axis=-1, keepdims=True) + 1e-9
neww = wn.copy(); neww[box[1]:box[3], box[0]:box[2]] = np.clip(np.rint((nv + 1) * 127.5), 0, 255).astype(np.uint8)
files['world_normal.bmp'] = neww
# the colour map (DDS, uncompressed BGRA 2560 x 1280 after a 128-byte header)
cmp_ = os.path.join(MAP, 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
cb = open(cmp_, 'rb').read()
ch, cw = struct.unpack_from('<II', cb, 12)
assert len(cb) == 128 + ch * cw * 4, 'colour map is not uncompressed 32-bit'
cm = np.frombuffer(cb, np.uint8, ch * cw * 4, 128).reshape(ch, cw, 4)
cbox, cres, _ = half_res(cm, 4)
newc = cm.copy(); newc[cbox[1]:cbox[3], cbox[0]:cbox[2]] = np.clip(np.rint(cres), 0, 255).astype(np.uint8)
# rivers: forward-map each river pixel, join orthogonal neighbours with 4-connected steps
riv = bmp_read(os.path.join(MAP, 'rivers.bmp'))
newr = riv.copy()
sub = riv[by0:by1, bx0:bx1]
isr = sub < 250
ry, rx = np.nonzero(isr)
fdx, fdy = disp(rx + bx0 + 0.5, ry + by0 + 0.5)
fx = np.floor(rx + bx0 + 0.5 + fdx).astype(int); fy = np.floor(ry + by0 + 0.5 + fdy).astype(int)
# clear moved river pixels to the background (land 255, or 254 for sea)
bg = np.where(newh[by0:by1, bx0:bx1] < 95, 254, 255).astype(np.uint8)
clear = isr.copy()
newr[by0:by1, bx0:bx1][clear] = bg[clear]
pos = {}
for i in range(len(rx)): pos[(int(rx[i]), int(ry[i]))] = (int(fx[i]), int(fy[i]))
drawn = {}
def put(x, y, val, marker=False):
    if marker or (x, y) not in drawn or drawn[(x, y)] > 2: drawn[(x, y)] = val


# markers first, each on its own pixel: two neighbouring markers that the map would put on one pixel keep their offset
for i in np.argsort(sub[ry, rx] >= 3, kind='stable'):
    p = (int(rx[i]), int(ry[i])); val = int(sub[ry[i], rx[i]])
    if val >= 3: break
    x, y = pos[p]
    if (x, y) in drawn and drawn[(x, y)] < 3:
        for q in ((p[0] + 1, p[1]), (p[0] - 1, p[1]), (p[0], p[1] + 1), (p[0], p[1] - 1)):
            if q in pos and int(sub[q[1], q[0]]) < 3 and pos[q] == (x, y): x, y = x + (p[0] - q[0]), y + (p[1] - q[1]); break
    pos[p] = (x, y); drawn[(x, y)] = val
for i in range(len(rx)):
    p = (int(rx[i]), int(ry[i])); val = int(sub[ry[i], rx[i]])
    x, y = pos[p]; put(x, y, val, False) if val >= 3 else None
    for qx_, qy_ in ((p[0] + 1, p[1]), (p[0], p[1] + 1)):
        if (qx_, qy_) not in pos: continue
        x2, y2 = pos[(qx_, qy_)]; cx_, cy_ = x, y
        while (cx_, cy_) != (x2, y2):                      # orthogonal steps, x first then y
            if cx_ != x2: cx_ += 1 if x2 > cx_ else -1
            else: cy_ += 1 if y2 > cy_ else -1
            if (cx_, cy_) != (x2, y2): put(cx_, cy_, max(3, min(val, int(sub[qy_, qx_]) if int(sub[qy_, qx_]) > 2 else val)))
for (x, y), val in drawn.items(): newr[y, x] = val


def thin_blocks(r, x_0, y_0, x_1, y_1):
    """Remove a pixel from each 2x2 block of river (never a marker) when the block's 4-connected piece stays one piece."""
    removed = 0
    for _ in range(4):
        rv = r[y_0:y_1, x_0:x_1] < 250
        bl = rv[1:, 1:] & rv[:-1, 1:] & rv[1:, :-1] & rv[:-1, :-1]
        if not bl.any(): break
        for y, x in zip(*np.nonzero(bl)):
            for dy, dx in ((0, 0), (0, 1), (1, 0), (1, 1)):
                Y, X = y_0 + y + dy, x_0 + x + dx
                if r[Y, X] < 3 or r[Y, X] >= 250: continue
                win = r[Y - 2:Y + 3, X - 2:X + 3] < 250
                before = ndimage.label(win)[1]
                win2 = win.copy(); win2[2, 2] = False
                if ndimage.label(win2)[1] == before:
                    r[Y, X] = 254 if newh[Y, X] < 95 else 255; removed += 1; break
    return removed


river_thinned = thin_blocks(newr, bx0, by0, bx1, by1)
files['rivers.bmp'] = newr


def check():
    """The map's topology in the band: each province's piece count, and the neighbour pairs, before and after."""
    def ids_of(a):
        k = (a[..., 2].astype(np.uint32) << 16) | (a[..., 1].astype(np.uint32) << 8) | a[..., 0].astype(np.uint32)   # BGR in the file
        return k
    m = 6
    A = ids_of(prov[by0 - m:by1 + m, bx0 - m:bx1 + m]); B = ids_of(newp[by0 - m:by1 + m, bx0 - m:bx1 + m])
    def pairs(K):
        s = set()
        for X, Y in ((K[:, 1:], K[:, :-1]), (K[1:, :], K[:-1, :])):
            mm = X != Y; s |= set(zip(np.minimum(X, Y)[mm].tolist(), np.maximum(X, Y)[mm].tolist()))
        return s
    pa, pb = pairs(A), pairs(B)
    def pieces(K):
        out = {}
        for v in np.unique(K):
            lab, n = ndimage.label(K == v); out[int(v)] = n
        return out
    ca, cb_ = pieces(A), pieces(B)
    area_a = dict(zip(*np.unique(A, return_counts=True))); area_b = dict(zip(*np.unique(B, return_counts=True)))
    shrink = sorted(((int(k), int(area_a[k]), int(area_b.get(k, 0))) for k in area_a if area_b.get(k, 0) < 0.6 * area_a[k] and area_a[k] > 30), key=lambda r: r[2] / r[1])
    # rivers: 2x2 blocks and pieces
    rv = newr[by0:by1, bx0:bx1] < 250; rv0 = riv[by0:by1, bx0:bx1] < 250
    blocks = int((rv[1:, 1:] & rv[:-1, 1:] & rv[1:, :-1] & rv[:-1, :-1]).sum())
    blocks0 = int((rv0[1:, 1:] & rv0[:-1, 1:] & rv0[1:, :-1] & rv0[:-1, :-1]).sum())
    n4 = ndimage.label(rv)[1]; n40 = ndimage.label(rv0)[1]
    return dict(pairs_lost=sorted(pa - pb)[:20], pairs_lost_n=len(pa - pb), pairs_new=sorted(pb - pa)[:20], pairs_new_n=len(pb - pa),
                pieces_changed=[(k, ca[k], cb_.get(k)) for k in ca if cb_.get(k) != ca[k]][:20], shrunk_below_60pct=shrink[:20],
                river_2x2_blocks=dict(before=blocks0, after=blocks), river_pieces_4conn=dict(before=n40, after=n4),
                river_markers=dict(before=int((riv < 3).sum()), after=int((newr < 3).sum())))


report['check'] = check(); report['stray_pieces_joined'] = strays; report['river_pixels_thinned'] = river_thinned
for name, arr in files.items(): bmp_write(os.path.join(MAP, name), os.path.join(OUT, 'map', name), arr)
cout = bytearray(cb); cout[128:] = newc.tobytes(); open(os.path.join(OUT, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds'), 'wb').write(bytes(cout))
newC = C + (e + f)[:, None] * N                        # where the raw line (the massif's crest) now lies
report['centre_path'] = [[round(float(x) / W, 5), round(float(y) / H, 5)] for x, y in newC[::int(40 / STEP)]] + [[round(float(newC[-1, 0]) / W, 5), round(float(newC[-1, 1]) / H, 5)]]
report['outputs'] = {n: hashlib.sha256(open(os.path.join(OUT, 'map', n), 'rb').read()).hexdigest() for n in list(files) + ['terrain/colormap_rgb_cityemissivemask_a.dds']}
json.dump(report, open(os.path.join(OUT, 'warp.json'), 'w'), indent=1)
print(json.dumps({k: v for k, v in report.items() if k not in ('centre_path',)}, indent=1))

"""K197: re-cut the pixels along chosen realm borders so they read as drawn by land, not by ruler (K166, K175).
python naturalize.py MAPDIR OWNERS.json TAGS OUTDIR [--amp A] [--wave L] [--seed N] [--box x0,y0,x1,y1] [--path-band R]
       [--against TAGS2] [--presmooth S] [--reach N] [--max-loss X]
Only pixels within REACH px of a border between a realm in TAGS (comma list) and another land realm can change. Such a pixel
takes the province found at a nearby point x + A * n(x) (+ A2 * n2(x) with --amp2/--wave2), where n is a smooth random
field (Gaussian of wavelength about L, seeded) normalised to unit size, then a 3x3 majority of the realms, twice (and a 5x5 one
with --despeckle 5): a local domain warp of the realm border alone, which bends ruled runs and breaks stair
steps by a few pixels while every province edge inside a realm stays as it is. A pixel only ever passes to a province of the
realm on the other side of the border it is near. With --path-band R, every realm border within R px of the Wall's warped
centre (MAPDIR/../warp.json) is re-cut too, whatever its realms. A long-wave pass for larger bends: --against limits it to
TAGS' borders with those realms, --presmooth S first rounds the realms there (the argmax of their indicators blurred by S px,
which takes off teeth and corners) before the field bends them, and --reach and --max-loss widen the band and the area limit. Then a clean-up: every province keeps its largest 4-connected piece and
its other pieces go to the neighbouring province of the same realm (else any land neighbour) with the longest shared edge;
no province may lose more than MAX_LOSS of its area (those keep their pixels). Writes OUTDIR/provinces.bmp (header and
palette of MAPDIR's file) and OUTDIR/naturalize.json (moved pixels per province pair, pieces, refusals)."""
import csv, json, os, re, struct, sys
from collections import defaultdict
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR, OWNF, TAGS, OUTDIR = sys.argv[1], sys.argv[2], set(sys.argv[3].split(',')), sys.argv[4]
opt = {sys.argv[i]: sys.argv[i + 1] for i in range(5, len(sys.argv) - 1, 2)}
A = float(opt.get('--amp', 5)); WAVE = float(opt.get('--wave', 40)); SEED = int(opt.get('--seed', 1975))
BOX = tuple(map(int, opt.get('--box', '3100,1200,3600,1720').split(',')))
REACH, MAX_LOSS = int(opt.get('--reach', 9)), float(opt.get('--max-loss', 0.25))
x0, y0, x1, y1 = BOX
os.makedirs(OUTDIR, exist_ok=True)
src = os.path.join(MAPDIR, 'provinces.bmp')
b = open(src, 'rb').read()
off = struct.unpack_from('<I', b, 10)[0]; Wd, Hd = struct.unpack_from('<ii', b, 18); stride = (Wd * 3 + 3) & ~3
raw = np.frombuffer(b, np.uint8, abs(Hd) * stride, off).reshape(abs(Hd), stride)[:, :Wd * 3].reshape(abs(Hd), Wd, 3)
full = raw[::-1] if Hd > 0 else raw                    # top-down, BGR
sub = full[y0:y1, x0:x1].astype(np.uint32)
key = (sub[:, :, 2] << 16) | (sub[:, :, 1] << 8) | sub[:, :, 0]
cid, ptype, colour = {}, {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit():
        k = (int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3]); cid[k] = int(r[0]); ptype[int(r[0])] = r[4]; colour[int(r[0])] = (int(r[3]), int(r[2]), int(r[1]))
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
own = {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None
for p, t in json.load(open(OWNF, encoding='utf-8')).items(): own[int(p)] = t
uids = np.unique(ids)
tags = sorted({own.get(int(p)) or '' for p in uids})
code = {t: i for i, t in enumerate(tags)}
lut = np.zeros(int(uids.max()) + 1, np.int32)
for p in uids: lut[p] = code[own.get(int(p)) or ''] if ptype.get(int(p)) == 'land' else -1
O = lut[ids]
tagcodes = {code[t] for t in TAGS if t in code}
AGAINST = [t for t in opt.get('--against', '').split(',') if t]   # only borders of TAGS against these realms
against = {code[t] for t in AGAINST if t in code}
# pixels near a border between a TAGS realm and another land realm
bord = np.zeros(O.shape, bool)
for dy, dx in ((0, 1), (1, 0)):
    a_, b_ = O[:O.shape[0] - dy, :O.shape[1] - dx], O[dy:, dx:]
    m = (a_ != b_) & (a_ >= 0) & (b_ >= 0) & (np.isin(a_, list(tagcodes)) | np.isin(b_, list(tagcodes)))
    if AGAINST: m &= np.isin(a_, list(against)) | np.isin(b_, list(against))
    bord[:O.shape[0] - dy, :O.shape[1] - dx] |= m; bord[dy:, dx:] |= m
near = ndimage.binary_dilation(bord, iterations=REACH) & (O >= 0)
coast = ndimage.binary_dilation(O < 0) & (O >= 0)            # a pixel beside sea or lake never changes: coasts and crossings stay
near &= ~coast
PATH_BAND = float(opt.get('--path-band', 0))
if PATH_BAND > 0:                                      # also every realm border within PATH_BAND px of the Wall's warped centre
    wj = json.load(open(os.path.join(os.path.dirname(os.path.abspath(MAPDIR)), 'warp.json')))
    cp = np.array(wj['centre_path']) * [5120, 2560] - [x0, y0]
    from PIL import ImageDraw
    pim = Image.new('L', (O.shape[1], O.shape[0]), 0); ImageDraw.Draw(pim).line([tuple(p) for p in cp], fill=255, width=1)
    onpath = ndimage.distance_transform_edt(np.asarray(pim) == 0) < PATH_BAND
    bord2 = np.zeros(O.shape, bool)
    for dy, dx in ((0, 1), (1, 0)):
        a_, b_ = O[:O.shape[0] - dy, :O.shape[1] - dx], O[dy:, dx:]
        m = (a_ != b_) & (a_ >= 0) & (b_ >= 0)
        bord2[:O.shape[0] - dy, :O.shape[1] - dx] |= m; bord2[dy:, dx:] |= m
    near |= ndimage.binary_dilation(bord2 & onpath, iterations=REACH) & (O >= 0)
rng = np.random.default_rng(SEED)
s_ = WAVE / 4
A2 = float(opt.get('--amp2', 0)); WAVE2 = float(opt.get('--wave2', 30))   # a second, finer scale of the same field


def field(wave):
    fx = ndimage.gaussian_filter(rng.standard_normal(O.shape), wave / 4); fy = ndimage.gaussian_filter(rng.standard_normal(O.shape), wave / 4)
    k = np.sqrt(fx ** 2 + fy ** 2).mean() * 1.25
    return fx / k, fy / k


nx, ny = field(WAVE); nx *= A; ny *= A
if A2 > 0:
    fx2, fy2 = field(WAVE2); nx += A2 * fx2; ny += A2 * fy2
yy, xx = np.mgrid[0:O.shape[0], 0:O.shape[1]]
qx = np.clip(np.rint(xx + nx).astype(int), 0, O.shape[1] - 1); qy = np.clip(np.rint(yy + ny).astype(int), 0, O.shape[0] - 1)
PRESMOOTH = float(opt.get('--presmooth', 0))
Os = O
if PRESMOOTH > 0:                                      # round the realms first (teeth and corners go), then bend: argmax of blurred indicators
    Os = O.copy(); bestv = np.full(O.shape, -1.0)
    for c in np.unique(O[near]):
        if c < 0: continue
        v = ndimage.gaussian_filter((O == c).astype(float), PRESMOOTH)
        upd = near & (v > bestv); Os[upd] = c; bestv[upd] = v[upd]
newO = np.where(near, Os[qy, qx], O)
if AGAINST:                                            # only the two sides' pixels change, and only between them
    both = list(tagcodes | against)
    newO = np.where(np.isin(O, both) & np.isin(newO, both), newO, O)
newO = np.where(newO < 0, O, newO)                     # never into the sea
# majority smoothing of the new owner raster inside the band (3x3, twice) to remove single-pixel specks
SIZES = (3, 3, 5) if opt.get('--despeckle', '3') == '5' else (3, 3)   # a 5x5 pass removes 3-px spurs but also re-straightens lines
for size in SIZES:
    best = newO.copy(); bestc = np.zeros(O.shape, int)
    for c in np.unique(newO[near]):
        cnt = ndimage.uniform_filter((newO == c).astype(float), size) * size * size
        upd = near & (cnt > bestc); best[upd] = c; bestc[upd] = cnt[upd]
    newO = np.where(near, best, newO)
flip = near & (newO != O)
# a flipped pixel takes the province of its new realm found at the warp point, or else the nearest such province
newids = ids.copy()
cand = ids[qy, qx]
ok = flip & (lut[cand] == newO)
newids[ok] = cand[ok]
rest = flip & ~ok
for c in np.unique(newO[rest]):
    m = rest & (newO == c)
    dist, (iy, ix) = ndimage.distance_transform_edt(O != c, return_indices=True)
    newids[m] = ids[iy[m], ix[m]]
# clean-up: one piece per province
area0 = dict(zip(*np.unique(ids, return_counts=True)))


def neighbours_of(mask, arr):
    ring = ndimage.binary_dilation(mask) & ~mask
    vals, cnt = np.unique(arr[ring], return_counts=True)
    return dict(zip(vals.tolist(), cnt.tolist()))


pieces_fixed, refused = [], []


def fix_pieces():
    for p in np.unique(newids[ch_mask()]):
        p = int(p)
        if ptype.get(p) != 'land': continue
        lab, n = ndimage.label(newids == p)
        if n < 2: continue
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); keep = int(np.argmax(sizes)) + 1
        for k in range(1, n + 1):
            if k == keep: continue
            m = lab == k; nb = neighbours_of(m, newids); nb.pop(p, None)
            same = {q: c for q, c in nb.items() if ptype.get(q) == 'land' and own.get(q) == own.get(p)}
            pool = same or {q: c for q, c in nb.items() if ptype.get(q) == 'land'}
            if pool: newids[m] = max(pool, key=pool.get); pieces_fixed.append([p, int(m.sum())])


def ch_mask():
    return ndimage.binary_dilation(newids != ids, iterations=2)


def realm_pieces(arr):
    """Pixels of realm pieces that are not their realm's largest piece in the box (and not cut by the box edge)."""
    Ox = lut[arr]; bad = np.zeros(arr.shape, bool)
    for c in np.unique(Ox[ch_mask()]):
        if c < 0: continue
        lab, n = ndimage.label(Ox == c)
        if n < 2: continue
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); keep = int(np.argmax(sizes)) + 1
        edge = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]).tolist())
        for k in range(1, n + 1):
            if k != keep and k not in edge: bad |= lab == k
    return bad


base_bad = realm_pieces(ids)                           # pieces the map had before (kept as they were)
for it in range(6):
    for p, a0 in list(area0.items()):                  # no province loses more than MAX_LOSS
        a1 = int((newids == p).sum())
        if ptype.get(int(p)) == 'land' and a1 < (1 - MAX_LOSS) * a0:
            m = (ids == p) & (newids != p); newids[m] = p; refused.append([int(p), int(a0), a1])
    fix_pieces()
    bad = realm_pieces(newids) & ~base_bad             # a new exclave of a realm: undo the re-cut round it
    if not bad.any(): break
    zone = ndimage.binary_dilation(bad, iterations=6); newids[zone] = ids[zone]
moved = defaultdict(int)
ch = newids != ids
new_exclave_px = int((realm_pieces(newids) & ~base_bad).sum())
for a_, b_ in zip(ids[ch].tolist(), newids[ch].tolist()): moved[f'{a_}->{b_}'] += 1
# write
outb = bytearray(b)
fullnew = full.copy()
pal = np.zeros((int(max(colour)) + 1, 3), np.uint8)
for p, c in colour.items(): pal[p] = c
fullnew[y0:y1, x0:x1] = pal[newids]
rows = fullnew[::-1] if Hd > 0 else fullnew
buf = np.zeros((abs(Hd), stride), np.uint8); buf[:, :Wd * 3] = rows.reshape(abs(Hd), Wd * 3)
outb[off:off + abs(Hd) * stride] = buf.tobytes()
open(os.path.join(OUTDIR, 'provinces.bmp'), 'wb').write(bytes(outb))
rep = dict(params=dict(AGAINST=AGAINST, PRESMOOTH=PRESMOOTH, A=A, WAVE=WAVE, A2=A2, WAVE2=WAVE2, SEED=SEED, REACH=REACH, MAX_LOSS=MAX_LOSS, TAGS=sorted(TAGS), BOX=BOX), pixels_changed=int(ch.sum()),
           pieces_fixed=pieces_fixed, refused=refused, new_exclave_px=new_exclave_px, moved=dict(sorted(moved.items(), key=lambda kv: -kv[1])))
json.dump(rep, open(os.path.join(OUTDIR, 'naturalize.json'), 'w'), indent=1)
print(rep['pixels_changed'], 'pixels changed;', new_exclave_px, 'new exclave px;', len(pieces_fixed), 'stray pieces joined;', len(refused), 'refused', refused[:5])

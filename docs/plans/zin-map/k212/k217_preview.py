"""K217 preview (no write): the wrap line and the south edge as they are, and painted after the plan, from the rasters.
python k217_preview.py OUT.png
Before: colour map + realm fills (the game's gradient fill reduced to a flat 0.55 wash) for the outermost columns of both side edges
stitched as the game wraps them (east edge on the left, west edge on the right), and the south edge with the empty space under it.
After: the 83 impassable edge states (the approved layout's own side bands, 2339-2444) unowned, so no fill reaches the edge; inside
those states the colour map runs to one mist tone, weighted from the state's ragged inner edge (0) to the wrap line (1), so the two
sides meet in the same tone; the south edge without the empty space (the camera define) and its outer rows misted only where the
land is already unowned."""
import numpy as np, csv, os, re, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'map_style', 't0'))
import t0_lib as L
Image.MAX_IMAGE_PIXELS = None
Z = L.ZIN
OUT = sys.argv[1]
SIDE = 260                    # map px shown on each side of the wrap line
SEAM_Y = (300, 1500)          # the stretch of the wrap line seen at the right of b34 d4 (Cold Lands against the East Lands)
SOUTH_X, SOUTH_H = (3300, 5120), 220
FILL = 0.55
im = np.asarray(Image.open(os.path.join(Z, 'map', 'provinces.bmp')).convert('RGB')).astype(np.uint32)
k = (im[..., 0] << 16) | (im[..., 1] << 8) | im[..., 2]
H, W = k.shape
cm = L.dds_read_top(os.path.join(Z, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds'))[..., :3]
cm = np.asarray(Image.fromarray(cm.astype(np.uint8)).resize((W, H), Image.BILINEAR)).astype(float)
cid, pt = {}, {}
for r in csv.reader(open(os.path.join(Z, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 6 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); pt[int(r[0])] = r[4]
own, pst, imp = {}, {}, {}
for f in os.listdir(os.path.join(Z, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(Z, 'history', 'states', f), encoding='utf-8-sig').read()
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1)); o = re.search(r'\bowner\s*=\s*(\w+)', t); imp[sid] = bool(re.search(r'impassable\s*=\s*yes', t))
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None; pst[int(p)] = sid
col = {}
tags = {}
for f in os.listdir(os.path.join(Z, 'common', 'country_tags')):
    for m in re.finditer(r'^\s*(\w{3})\s*=\s*"([^"]+)"', open(os.path.join(Z, 'common', 'country_tags', f), encoding='utf-8-sig', errors='replace').read(), re.M): tags[m.group(1)] = m.group(2)
for tag, path in tags.items():
    p = os.path.join(Z, 'common', path)
    if os.path.exists(p):
        m = re.search(r'\bcolor\s*=\s*(rgb\s*)?\{\s*(\d+)\s+(\d+)\s+(\d+)', open(p, encoding='utf-8-sig', errors='replace').read())
        if m: col[tag] = np.array([int(m.group(2)), int(m.group(3)), int(m.group(4))], float)


def ids(a): return np.vectorize(lambda v: cid.get(int(v), -1), otypes=[np.int32])(a)


def band_states(edge):
    s = ids(k[:, :8] if edge == 'west' else k[:, -8:])
    return {pst[int(p)] for p in np.unique(s) if p > 0 and pt.get(int(p)) == 'land' and imp.get(pst.get(int(p)))}


BAND = band_states('west') | band_states('east')


def paint(P, C, after, unowned_rows=None):
    """P: province ids, C: colour map crop; returns RGB with fills and country lines."""
    st = np.vectorize(lambda p: pst.get(int(p), -1), otypes=[np.int32])(P)
    ow = np.vectorize(lambda p: own.get(int(p)) or '', otypes=[object])(P)
    land = np.vectorize(lambda p: pt.get(int(p)) == 'land', otypes=[bool])(P)
    if after: ow = np.where(np.isin(st, list(BAND)), '', ow)
    out = C.copy()
    for tag in set(ow.ravel()) - {''}:
        m = (ow == tag) & land
        if tag in col: out[m] = out[m] * (1 - FILL) + col[tag] * FILL
    edge = np.zeros(P.shape, bool)
    edge[:, 1:] |= (ow[:, 1:] != ow[:, :-1]) & ((ow[:, 1:] != '') | (ow[:, :-1] != ''))
    edge[1:, :] |= (ow[1:, :] != ow[:-1, :]) & ((ow[1:, :] != '') | (ow[:-1, :] != ''))
    out[edge] = out[edge] * 0.35
    return out, st, land


rng = np.random.default_rng(217)
# the wrap line: east edge then west edge
y0, y1 = SEAM_Y
P = np.concatenate([ids(k[y0:y1, W - SIDE:]), ids(k[y0:y1, :SIDE])], 1)
C = np.concatenate([cm[y0:y1, W - SIDE:], cm[y0:y1, :SIDE]], 1)
before, st, land = paint(P, C, False)
# after: mist inside the band states, weight 0 at the band's inner edge, 1 at the wrap line, ragged by the state edge itself
inb = np.isin(st, list(BAND))
mist = C[inb].mean(0); mist = mist * 0.55 + mist.mean() * 0.45 + 18          # one common tone, greyer and lighter
Cm = C.copy()
for y in range(P.shape[0]):
    row = inb[y]
    left = (int(np.nonzero(row[:SIDE])[0].min()) if row[:SIDE].any() else SIDE)          # inner edge of the east band
    right = (SIDE + int(np.nonzero(row[SIDE:])[0].max()) + 1 if row[SIDE:].any() else SIDE)                    # inner edge of the west band
    for x in range(left, right):
        d = (x - left) / max(SIDE - left, 1) if x < SIDE else (right - 1 - x) / max(right - SIDE, 1)
        w = 3 * d * d - 2 * d ** 3
        Cm[y, x] = C[y, x] * (1 - w) + mist * w
after, _, _ = paint(P, Cm, True)
# option B: where open sea lies 100 px inside a side edge, that side's band becomes sea, so the sea runs through the wrap; the land
# that stays ends in capes that taper towards the wrap line (smoothed over 80 rows, ragged by noise), never in a ruled end
hm = np.asarray(Image.open(os.path.join(Z, 'map', 'heightmap.bmp')).convert('L')).astype(int)
INNER, SEA = 100, 95
def smooth(v, n=80): return np.convolve(v.astype(float), np.ones(n) / n, mode='same')
Hc = np.concatenate([hm[y0:y1, W - SIDE:], hm[y0:y1, :SIDE]], 1)
STRIP = 90
stp = Hc >= SEA; stp[:, :SIDE - STRIP] = False; stp[:, SIDE + STRIP:] = False    # the whole land strip at the wrap, band states or not
be, bw = np.zeros(P.shape[0], bool), np.zeros(P.shape[0], bool)     # the band's inner edge meets sea (no land behind it)
for y in range(P.shape[0]):
    row = stp[y]
    left = (int(np.nonzero(row[:SIDE])[0].min()) if row[:SIDE].any() else SIDE)
    right = (SIDE + int(np.nonzero(row[SIDE:])[0].max()) + 1 if row[SIDE:].any() else SIDE)
    be[y] = Hc[y, max(left - 4, 0)] < SEA; bw[y] = Hc[y, min(right + 3, P.shape[1] - 1)] < SEA
sea_e, sea_w = smooth(be, 60), smooth(bw, 60)
noise = np.asarray(Image.fromarray((rng.random((P.shape[0] // 8 + 1, P.shape[1] // 8 + 1)) * 255).astype(np.uint8)).resize((P.shape[1], P.shape[0]), Image.BICUBIC)) / 255.0
B = after.copy()
for y in range(P.shape[0]):
    row = stp[y]
    left = (int(np.nonzero(row[:SIDE])[0].min()) if row[:SIDE].any() else SIDE)
    right = (SIDE + int(np.nonzero(row[SIDE:])[0].max()) + 1 if row[SIDE:].any() else SIDE)
    for x in range(left, right):
        d = (SIDE - x) / max(SIDE - left, 1) if x < SIDE else (x - SIDE + 1) / max(right - SIDE, 1)     # 0 at the wrap, 1 inland
        s = sea_e[y] if x < SIDE else sea_w[y]
        o = sea_w[y] if x < SIDE else sea_e[y]     # open sea across the wrap: the land kept here ends in a ragged cape short of the line
        if o > 0.5 and d < 0.55 + 0.5 * (noise[y, x] - 0.5): s = 1.0
        if s > 0.25 + 0.5 * (1 - d) + 0.25 * (noise[y, x] - 0.5):
            B[y, x] = C[y, max(left - 6, 0)] if x < SIDE else C[y, min(right + 6, P.shape[1] - 1)]
# the south edge, with the empty space as b34 d4 shows it (grey, 60 px) before; after: no empty space, outer rows misted on unowned land
x0, x1 = SOUTH_X
Ps = ids(k[H - SOUTH_H:, x0:x1]); Cs = cm[H - SOUTH_H:, x0:x1]
sb, sst, sland = paint(Ps, Cs, False)
own_s = np.vectorize(lambda p: bool(own.get(int(p))), otypes=[bool])(Ps)
Cs2 = Cs.copy(); rows = np.arange(SOUTH_H)[:, None]; wv = np.clip((rows - (SOUTH_H - 28)) / 28, 0, 1)
wv = wv * (~own_s) * sland
Cs2 = Cs * (1 - wv[..., None]) + mist * wv[..., None]
sa, _, _ = paint(Ps, Cs2, False)
void = np.full((60, x1 - x0, 3), (128, 132, 136), float)
sb = np.concatenate([sb, void], 0)
d4 = Image.open(os.path.join(Z, 'docs', 'plans', 'zin-lead', 'captures', 'f37fe9707', 'd4.png')).convert('RGB')
right_crop = d4.crop((1380, 140, 1600, 720)); bottom_crop = d4.crop((880, 640, 1600, 900))
S = 0.5
def img(a, s=S): a = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); return a.resize((int(a.width * s), int(a.height * s)), Image.LANCZOS)
tiles = [('b34 d4: the wrap line (right)', right_crop.resize((165, 435))), ('before: wrap line (east | west)', img(before, 0.36)), ('A: unowned, misted', img(after, 0.36)), ('B: A + sea through the wrap', img(B, 0.36)),
         ('b34 d4: the south edge', bottom_crop.resize((360, 130))), ('before: south edge', img(sb, 0.2)), ('after', img(sa, 0.2))]
pad, lab = 12, 18
w1 = sum(t[1].width for t in tiles[:4]) + pad * 4; w2 = sum(t[1].width for t in tiles[4:]) + pad * 4
h1 = max(t[1].height for t in tiles[:4]); h2 = max(t[1].height for t in tiles[4:])
canvas = Image.new('RGB', (max(w1, w2), h1 + h2 + 3 * pad + 2 * lab), (24, 26, 30)); dr = ImageDraw.Draw(canvas)
for row, (sub, ytop) in enumerate(((tiles[:4], pad), (tiles[4:], 2 * pad + lab + h1))):
    x = pad
    for name, t in sub:
        dr.text((x, ytop), name, fill=(230, 230, 230)); canvas.paste(t, (x, ytop + lab)); x += t.width + pad
canvas.save(OUT); print(OUT, canvas.size, 'band states', len(BAND), 'mist', mist.round().tolist())

"""Generated ink stamps placed by data (field variation V7; the lead's ruling: ink is generated art, code only places it).

The atlas is docs/assets/map_relief/source_png/ink_hachure_atlas_bold-v1.png (hoi4_imagegen, chatgpt_login, gpt-6-luna; candidate
map_relief.ink_hachure_atlas_bold-v1, drawn from the fine atlas ink_hachure_atlas-v1 as its geometry anchor, because hairline
marks vanish when a stamp is shrunk into the half-size colour map; INK_ATLAS picks another file in that folder): 4 x 4 cells, real alpha, every mark pointing down its cell. Row 1 single hachures (short to
long), row 2 hachure clusters, row 3 ridge crests, row 4 peak marks. Code here only slices the cells, crops each mark to its
alpha, rotates and scales it, and composites it; no line, dot or shape is drawn by code.

place(H, seed) -> (ink_rgb float32 [h, w, 3], alpha float32 [h, w]) at map resolution, built from the heightmap H:
  peaks     upright peak marks on true summits only: above PEAK_H, standing PEAK_PROM over the mean of the 81 px around them,
            at least PEAK_GAP map px apart (about 70 over the map), width PEAK_W scaled by height
  crests    upright crest marks on ridge lines (strongly negative Laplacian) above CREST_H, CREST_GAP apart, off the peaks
  hachures  single hachures and clusters down steep slopes (slope over HACH_SLOPE), rotated so the mark's down is downslope,
            on a jittered grid HACH_GAP apart, length growing with the slope, off the peaks and crests
Everything is deterministic for a seed. The map wraps east-west, so marks crossing column 0 or 5119 are folded across.
"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
ATLAS = os.path.abspath(os.path.join(HERE, '..', '..', '..', 'assets', 'map_relief', 'source_png', os.environ.get('INK_ATLAS', 'ink_hachure_atlas_bold-v1.png')))
PEAK_H, PEAK_GAP, PEAK_PROM, PEAK_W = 200, 100, 20, (30, 60)   # true summits only (lead, 22 Nov): high, apart, prominent       # sizes in map px; the colour map halves them, so a mark needs 8+ texels
CREST_H, CREST_GAP, CREST_W = 135, 28, (22, 36)
HACH_SLOPE, HACH_GAP, HACH_LEN = 2.0, 11, (9, 18)
ANGLES = 36


def stamps():
    im = Image.open(ATLAS).convert('RGBA'); W, H = im.size; out = {}
    for r in range(4):
        for c in range(4):
            cell = im.crop((c * W // 4, r * H // 4, (c + 1) * W // 4, (r + 1) * H // 4))
            a = np.asarray(cell)[..., 3]; ys, xs = np.nonzero(a > 24)
            out[(r, c)] = cell.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    return out


class Canvas:
    def __init__(self, h, w, pad=64):
        self.h, self.w, self.p = h, w, pad
        self.a = np.zeros((h + 2 * pad, w + 2 * pad), np.float32); self.rgb = np.zeros((h + 2 * pad, w + 2 * pad, 3), np.float32)

    def put(self, st, cx, cy):
        arr = np.asarray(st, np.float32) / 255; sh, sw = arr.shape[:2]
        x0, y0 = int(round(cx - sw / 2)) + self.p, int(round(cy - sh / 2)) + self.p
        if y0 < 0 or y0 + sh > self.a.shape[0]: return
        a = arr[..., 3]; ra = self.a[y0:y0 + sh, x0:x0 + sw]; rr = self.rgb[y0:y0 + sh, x0:x0 + sw]
        if ra.shape != a.shape: return
        rr[:] = rr * (1 - a[..., None]) + arr[..., :3] * a[..., None]   # "over" compositing
        ra[:] = ra + a * (1 - ra)

    def fold(self):
        p, w = self.p, self.w
        a, rgb = self.a[p:-p].copy(), self.rgb[p:-p].copy()
        core_a, core_rgb = a[:, p:p + w].copy(), rgb[:, p:p + w].copy()
        for src, dst in ((slice(0, p), slice(w - p, w)), (slice(p + w, p + w + p), slice(0, p))):   # wrap the margins across
            sa, srgb = a[:, src], rgb[:, src]
            core_rgb[:, dst] = core_rgb[:, dst] * (1 - sa[..., None]) + srgb * sa[..., None]
            core_a[:, dst] = core_a[:, dst] + sa * (1 - core_a[:, dst])
        return core_rgb, core_a


def scaled(st, size, by='w', angle=0.0):
    w, h = st.size; f = size / (w if by == 'w' else h)
    s = st.resize((max(1, round(w * f)), max(1, round(h * f))), Image.LANCZOS)
    return s.rotate(angle, resample=Image.BICUBIC, expand=True) if angle else s


def local_max_points(score, mask, gap):
    m = (score == ndi.maximum_filter(score, size=gap, mode=('nearest', 'wrap'))) & mask
    ys, xs = np.nonzero(m); order = np.argsort(-score[ys, xs]); return ys[order], xs[order]


def place(H, seed=2026):
    rng = np.random.default_rng(seed); S = stamps(); h, w = H.shape
    g = ndi.gaussian_filter(H.astype(np.float32), 2.0, mode=('nearest', 'wrap'))
    gy = np.gradient(g, axis=0); gx = (np.roll(g, -1, 1) - np.roll(g, 1, 1)) / 2; sl = np.hypot(gx, gy)
    lap = ndi.laplace(ndi.gaussian_filter(H.astype(np.float32), 3.0, mode=('nearest', 'wrap')))
    cv = Canvas(h, w); taken = np.zeros((h, w), bool); n = dict(peaks=0, crests=0, hachures=0)
    # peaks
    base = ndi.uniform_filter(g, 81, mode=('nearest', 'wrap')); kept = []
    ys, xs = local_max_points(g, (g > PEAK_H) & (g - base > PEAK_PROM), PEAK_GAP)
    for y, x in zip(ys, xs):
        if any(abs(y - a) <= PEAK_GAP // 2 and min(abs(x - b), w - abs(x - b)) <= PEAK_GAP // 2 for a, b in kept): continue
        kept.append((y, x))
        t = min(1.0, (g[y, x] - PEAK_H) / (250 - PEAK_H)); size = PEAK_W[0] + t * (PEAK_W[1] - PEAK_W[0])
        st = S[(3, int(rng.choice([0, 1, 3], p=[0.45, 0.25, 0.30])) if t > 0.25 else 2)]
        st = scaled(st, size); cv.put(st, x, y - st.size[1] * 0.35); n['peaks'] += 1
        r = int(size * 0.7); taken[max(0, y - r):y + r, max(0, x - r):x + r] = True
    # crests
    crest = (lap < -0.35) & (g > CREST_H) & (sl < 2.2) & ~taken
    ys, xs = local_max_points(-lap, crest, CREST_GAP)
    for y, x in zip(ys, xs):
        if taken[y, x]: continue
        size = CREST_W[0] + min(1.0, (g[y, x] - CREST_H) / 60) * (CREST_W[1] - CREST_W[0])
        st = scaled(S[(2, int(rng.integers(0, 4)))], size); cv.put(st, x, y); n['crests'] += 1
        r = int(size * 0.5); taken[max(0, y - r // 2):y + r // 2, max(0, x - r):x + r] = True
    # hachures: rotate the mark's down (+y) onto the downslope direction (-gradient)
    gg = np.mgrid[HACH_GAP // 2:h:HACH_GAP, HACH_GAP // 2:w:HACH_GAP].reshape(2, -1).T
    jit = rng.integers(-HACH_GAP // 3, HACH_GAP // 3 + 1, gg.shape)
    cache = {}
    for (y, x) in np.clip(gg + jit, 0, [h - 1, w - 1]):
        if taken[y, x] or sl[y, x] < HACH_SLOPE or H[y, x] < 98: continue
        dx, dy = -gx[y, x] / sl[y, x], -gy[y, x] / sl[y, x]
        ang = (np.degrees(np.arctan2(dx, dy)) + 360) % 360            # PIL rotates counter-clockwise; +y is the mark's down
        ab = int(round(ang / (360 / ANGLES))) % ANGLES
        t = min(1.0, (sl[y, x] - HACH_SLOPE) / 6); ln = HACH_LEN[0] + t * (HACH_LEN[1] - HACH_LEN[0])
        kind = (1, int(rng.integers(0, 4))) if sl[y, x] > HACH_SLOPE + 3 and rng.random() < 0.35 else (0, min(3, int(t * 4)))
        key = (kind, ab, int(round(ln)))
        if key not in cache: cache[key] = scaled(S[kind], key[2], by='h', angle=ab * 360 / ANGLES)
        cv.put(cache[key], x, y); n['hachures'] += 1
    rgb, a = cv.fold()
    return rgb, a, n

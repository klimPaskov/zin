"""T1, the reference weave: three generated candidates cut into tiles, and a preview at the 256-texel level beside the game.
python t1_ref.py  ->  docs/assets/map_style/t1/ (tiles, their 256 level, the preview sheet, ref_report.json)

Each picture (art/source/map_style/t1/ref_weave_<kind>-v1.png) is only cropped, resized and converted, as in T0:
  - its repeat in both directions comes from the picture's own 2D autocorrelation (the first strong peak along x and along y),
  - the crop is a whole number of repeats each way, about square: the most repeats (the finest weave on the map) whose edges
    wrap with a seam excess of at most SEAM_GOOD, at the place where they wrap best (5C.3 steps 1 and 2),
  - grey with mean 128 and a set spread, resized to 512 and box-filtered to 256 (the atlas1 level the Linux profile draws,
    texture_quality = 1),
  - normals from luminance at NORMAL_STRENGTH, half of T0's.
The preview is a stand-in: the tile at the 256 level times two flat field dyes of T0 (meadow, weld gold) through the shader's GetOverlay at 0.9, lit by its own
normal with a light gain fitted so the T0 tile's render matches the game's d1 picture, then the T0 day grade, sampled
at the mip level the shader asks for. It shows, at the
camera's floor (d1's scale) and at the start camera (d00's scale), the game's picture, the T0 tile so rendered (to show the
stand-in is near the game), and the three candidates. No engine light, relief or tilt beyond that.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 't0'))
import t0_lib as L

KINDS = ['tabby', 'couched_lattice', 'tent_stitch']
SRC = os.path.join(L.ZIN, 'art', 'source', 'map_style', 't1')
OUT = os.path.join(L.ZIN, 'docs', 'assets', 'map_style', 't1')
TILE, TARGET_STD, ASPECT_TOL, SEAM_GOOD = 512, 20.0, 0.06, 8.0
NORMAL_STRENGTH, T0_NORMAL_STRENGTH = 1.1, 2.2
SCALE = {'d1': 19.6, 'd00': 3.4}          # screen px per map px, measured on the T0 captures (ribs in d1, patches in d00)
CAP = {'d1': (60, 520, 560, 880), 'd00': (60, 280, 560, 480)}   # crops of the game pictures on fine-weave ground west of Parim
FREQ = 128.0
os.makedirs(OUT, exist_ok=True)


def excess_axis(a, axis):
    a = np.moveaxis(a, axis, 0)
    return float(np.abs(a[-1] - a[0]).mean() - np.abs(np.diff(a, axis=0)).mean())


def periods(g):
    """The repeat along x and along y: the first lag after the central peak where the 2D autocorrelation peaks."""
    f = np.fft.fft2(g - g.mean()); ac = np.real(np.fft.ifft2(np.abs(f) ** 2)); ac /= ac[0, 0]
    def first_peak(line):
        lo = 8
        while lo < len(line) // 2 and line[lo] > line[lo + 1]: lo += 1      # walk down the central peak
        k = lo + int(np.argmax(line[lo:len(line) // 3])); return k, float(line[k])
    px, cx = first_peak(ac[0, :]); py, cy = first_peak(ac[:, 0])
    return px, py, cx, cy


def best_crop(g, px, py):
    H, W = g.shape
    cand = []
    for ky in range(max(1, int(800 / py)), int(H / py) + 1):
        h = ky * py
        if h > H - 4: break
        for kx in range(1, int(W / px) + 1):
            w = kx * px
            if w > W - 4 or abs(w - h) > ASPECT_TOL * h: continue
            # top-bottom seam for every y0 (whole rows of the picture), then left-right for the best few bands
            rows_e = []
            for y0 in range(0, H - h, 2): rows_e.append((excess_axis(g[y0:y0 + h], 0), y0))
            rows_e.sort()
            for ev, y0 in rows_e[:6]:
                band = g[y0:y0 + h]
                cs = np.concatenate([[0.0], np.cumsum(np.abs(np.diff(band, axis=1)).mean(0))])
                n = W - w + 1
                eh_all = np.abs(band[:, w - 1:w - 1 + n] - band[:, :n]).mean(0) - (cs[w - 1:w - 1 + n] - cs[:n]) / (w - 1)
                x0 = int(eh_all.argmin()); eh = float(eh_all[x0])
                cand.append((max(ev, eh), ev, eh, x0, y0, w, h, kx, ky))
    # the most repeats (the finest weave on the map) whose seams stay under SEAM_GOOD; else the best seams
    good = [c_ for c_ in cand if c_[0] <= SEAM_GOOD]
    best = max(good, key=lambda c_: (c_[8], -c_[0])) if good else min(cand)
    _, ev, eh, x0, y0, w, h, kx, ky = best
    return dict(x0=x0, y0=y0, w=w, h=h, repeats=[kx, ky], seam_source=dict(top_bottom=round(ev, 2), left_right=round(eh, 2)))


def to_tile(g, c):
    im = Image.fromarray(np.clip(g[c['y0']:c['y0'] + c['h'], c['x0']:c['x0'] + c['w']], 0, 255).astype(np.uint8)).resize((TILE, TILE), Image.LANCZOS)
    a = np.asarray(im).astype(np.float64)
    a = np.clip((a - a.mean()) * (TARGET_STD / a.std()) + 128.0, 0, 255)
    c['seam_final'] = dict(top_bottom=round(excess_axis(a, 0), 2), left_right=round(excess_axis(a, 1), 2))
    cells = (16, max(4, int(round(c['repeats'][1]))))
    c['wallpaper_spread'] = round(float(np.asarray(Image.fromarray(a.astype(np.uint8)).resize(cells, Image.BOX)).std()), 2)
    c['mean'], c['std'] = round(float(a.mean()), 2), round(float(a.std()), 2)
    return a


def normals(height, strength, size):
    h = height / 255.0
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5; gz = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    k = strength * size / 64
    n = np.stack([-gx * k, -gz * k, np.ones_like(h)], 2); n /= np.linalg.norm(n, axis=2, keepdims=True)
    return n


half = lambda a: a.reshape(a.shape[0] // 2, 2, a.shape[1] // 2, 2).mean((1, 3))
FIELD_DYES = [np.array(json.load(open(os.path.join(L.WORK, 'dye_report.json')))['dyes'][k], np.float64) for k in ('meadow', 'weld_gold')]
lut = np.load(os.path.join(L.WORK, 'zin_weave_day.npy'))
LIGHT = np.array([0.55, 0.55, 0.63]); LIGHT /= np.linalg.norm(LIGHT)


def render(tile256, nrm256, key, gain, map_x, map_y, w, h):
    s = SCALE[key]
    X, Y = np.meshgrid(map_x + (np.arange(w) - w / 2) / s, map_y + (np.arange(h) - h / 2) / s)
    # the level the shader asks for (pdxmap.shader 244: log2 of texels per screen pixel, less 0.5, clamped to 0..6), on mips
    # that the engine builds for the 256 file (it has none of its own; the d00 picture shows the game does filter it)
    lod = float(np.clip(np.log2(256 * FREQ / L.MAP_H / s) - 0.5, 0, 6)); l0 = int(lod); f = lod - l0
    def level(a, lv):
        for _ in range(lv): a = a.reshape(a.shape[0] // 2, 2, a.shape[1] // 2, 2, *a.shape[2:]).mean((1, 3))
        return a
    def samp(a):
        out = 0
        for lv, wgt in ((l0, 1 - f), (l0 + 1, f)):
            if wgt <= 0: continue
            b_ = level(a, lv); n_ = b_.shape[0]
            u = (X * FREQ / L.MAP_H) % 1.0 * n_ - 0.5; v = (Y * FREQ / L.MAP_H) % 1.0 * n_ - 0.5
            out = out + wgt * ndimage.map_coordinates(b_, [v, u], order=1, mode='wrap')
        return out
    grey = samp(tile256) / 255.0
    lit = 1.0 + gain * (sum(samp(np.ascontiguousarray(nrm256[..., i])) * LIGHT[i] for i in range(3)) - LIGHT[2])
    # two flat field dyes side by side (meadow, weld gold: one under and one over mid-grey), so only the weave differs between columns
    d = np.where((np.arange(w) < w // 2)[None, :, None], FIELD_DYES[0], FIELD_DYES[1]) * np.ones((h, 1, 1)) / 255.0
    lin = L.overlay(L.to_linear(grey)[..., None], L.to_linear(d), 0.9) * lit[..., None]
    out = np.power(np.clip(lin, 0, 1), 0.45)
    q = np.clip(np.rint(out * 31).astype(int), 0, 31)
    return lut[q[..., 2], q[..., 1], q[..., 0]].astype(np.uint8)


def highpass_std(img):
    g = np.asarray(img, np.float64).mean(2) if np.ndim(img) == 3 else np.asarray(img, np.float64)
    return float((g - ndimage.gaussian_filter(g, 6)).std())


# the T0 tile, the reference for the calibration (its 256 level, its T0 normals)
t0 = np.load(os.path.join(L.WORK, 'tile_fine.npy')); t0_256 = half(t0); t0_n = normals(t0_256, T0_NORMAL_STRENGTH, 256)
caps = {k: np.asarray(Image.open(rf'C:\zr3\b27\{k}.png').convert('RGB'))[CAP[k][1]:CAP[k][3], CAP[k][0]:CAP[k][2]] for k in CAP}
# where the crops sit on the map: west of Parim, on the fine weave (d1 is centred near Parim, d00 has Parim at 800, 448)
POS = {'d1': (L.PARIM[0] - (800 - (CAP['d1'][0] + CAP['d1'][2]) / 2) / SCALE['d1'], L.PARIM[1] + ((CAP['d1'][1] + CAP['d1'][3]) / 2 - 450) / SCALE['d1']),
       'd00': (L.PARIM[0] - (800 - (CAP['d00'][0] + CAP['d00'][2]) / 2) / SCALE['d00'], L.PARIM[1] + ((CAP['d00'][1] + CAP['d00'][3]) / 2 - 448) / SCALE['d00'])}
target = highpass_std(caps['d1'])
w1, h1 = CAP['d1'][2] - CAP['d1'][0], CAP['d1'][3] - CAP['d1'][1]
gains = np.linspace(0.2, 4.0, 39)
fit = [abs(highpass_std(render(t0_256, t0_n, 'd1', g_, *POS['d1'], w1, h1)) - target) for g_ in gains]
GAIN = float(gains[int(np.argmin(fit))])

rep = dict(light_gain_fitted_on_d1=round(GAIN, 2), game_d1_highpass_std=round(target, 2), candidates={})
renders = {'t0': {k: render(t0_256, t0_n, k, GAIN, *POS[k], CAP[k][2] - CAP[k][0], CAP[k][3] - CAP[k][1]) for k in CAP}}
for kind in KINDS:
    g = np.asarray(Image.open(os.path.join(SRC, f'ref_weave_{kind}-v1.png')).convert('RGB')).astype(np.float64).mean(2)
    px, py, cx, cy = periods(g)
    c = best_crop(g, px, py)
    a = to_tile(g, c); a256 = half(a)
    c.update(period_px=[int(px), int(py)], period_correlation=[round(cx, 2), round(cy, 2)], repeats_per_512_tile=c['repeats'])
    np.save(os.path.join(OUT, f'tile_{kind}.npy'), a)
    Image.fromarray(a.astype(np.uint8)).save(os.path.join(OUT, f'tile_{kind}.png'))
    Image.fromarray(a256.astype(np.uint8)).save(os.path.join(OUT, f'tile_{kind}_256.png'))
    Image.fromarray(np.tile(a256.astype(np.uint8), (2, 2))).save(os.path.join(OUT, f'tile_{kind}_256_2x2.png'))
    n = normals(a256, NORMAL_STRENGTH, 256)
    renders[kind] = {k: render(a256, n, k, GAIN, *POS[k], CAP[k][2] - CAP[k][0], CAP[k][3] - CAP[k][1]) for k in CAP}
    c['preview_highpass_std'] = {k: round(highpass_std(renders[kind][k]), 2) for k in CAP}
    c['checks'] = dict(seam_source_ok=max(c['seam_source'].values()) <= 10, seam_final_ok=max(c['seam_final'].values()) <= 12, wallpaper_ok=c['wallpaper_spread'] <= 4)
    rep['candidates'][kind] = c
rep['t0_preview_highpass_std'] = {k: round(highpass_std(renders['t0'][k]), 2) for k in CAP}
rep['game_highpass_std'] = {k: round(highpass_std(caps[k]), 2) for k in CAP}

# the sheet: for each scale, the game, the T0 stand-in, the three candidates
cols = ['game (T0, b27)', 'T0 tile, stand-in', 'tabby', 'couched lattice', 'tent stitch']
pw, gap, head = 500, 8, 22
rows = []
for k in ('d1', 'd00'):
    ims = [caps[k], renders['t0'][k]] + [renders[kind][k] for kind in KINDS]
    hh = ims[0].shape[0]
    strip = Image.new('RGB', (len(ims) * (pw + gap), hh + head), (24, 24, 24)); dr = ImageDraw.Draw(strip)
    for i, (im, name) in enumerate(zip(ims, cols)):
        strip.paste(Image.fromarray(im[:, :pw]), (i * (pw + gap), head))
        dr.text((i * (pw + gap) + 4, 5), f'{name}, {"camera floor (d1)" if k == "d1" else "start camera (d00)"}', fill=(235, 235, 235))
    rows.append(strip)
tiles = Image.new('RGB', (len(cols) * (pw + gap), 256 + head), (24, 24, 24)); dr = ImageDraw.Draw(tiles)
for i, kind in enumerate(KINDS):
    tiles.paste(Image.open(os.path.join(OUT, f'tile_{kind}_256.png')).convert('RGB'), ((i + 2) * (pw + gap), head))
    dr.text(((i + 2) * (pw + gap) + 4, 5), f'{kind.replace("_", " ")}: the 256 level', fill=(235, 235, 235))
tiles.paste(Image.fromarray(t0_256.astype(np.uint8)).convert('RGB'), (pw + gap, head)); dr.text((pw + gap + 4, 5), 'T0 fine weave: the 256 level', fill=(235, 235, 235))
sheet = Image.new('RGB', (rows[0].width, sum(r.height for r in rows) + tiles.height + 2 * gap), (24, 24, 24)); y = 0
for r in [tiles] + rows: sheet.paste(r, (0, y)); y += r.height + gap
sheet.save(os.path.join(OUT, 'ref_weave_preview.png'))
json.dump(rep, open(os.path.join(OUT, 'ref_report.json'), 'w'), indent=1)
print(json.dumps(rep, indent=1))

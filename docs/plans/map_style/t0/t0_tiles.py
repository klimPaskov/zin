"""T0 ground tiles: the neutral weave at two scales, its normals, the probe tiles, and the six atlas files.
python t0_tiles.py [candidate number, default 2]

The weave picture (docs/assets/map_style/source_png/t0_weave_neutral-v<n>.png, generated) is only cropped, resized and
converted: a crop of a whole number of thread rows whose edges wrap (5C.3 steps 1 and 2), made grey, set to mid-grey on
average, and resized to 512. The coarse tile is a crop of about half as many rows at the same 512, so its threads are about
twice as large on the map: on screen that equals a lower TERRAIN_TILE_FREQ with the fine tile (128 times the ratio of the
row counts; 64 was aimed at), at twice the texel density, while the constant itself stays 128.
Normals are derived from the tile's luminance as height. Mips are built per tile (a 2 x 2 box, exact for the 4 x 4 atlas).

Atlas slots (texture index t at column t % 4, row t // 4, common/terrain/00_terrain.txt):
  every slot the fine weave, except
  slot 3  (terrain index 2)  the coarse weave
  slot 14 (terrain index 8)  probe P1 and P2: a flat colour per mip level, other colours in atlas1 and atlas2
  slot 12 (terrain index 7)  constant check, dark flat grey
  slot 13 (terrain index 10) constant check, light flat grey
"""
import json, os, sys
import numpy as np
from PIL import Image
import t0_lib as L

V = int(sys.argv[1]) if len(sys.argv) > 1 else 2
SRC = os.path.join(L.ZIN, 'docs', 'assets', 'map_style', 'source_png', f't0_weave_neutral-v{V}.png')
TILE = 512
ROWS_FINE, ROWS_COARSE = (25, 26, 27), (12, 13, 14, 15)   # thread rows per tile; the crop with the best seams of each is taken
ASPECT_TOL = 0.06          # a crop's width may differ from its height by this share (resized to a square)
TARGET_STD = 22.0          # tile luminance spread of 255 at full size (5C.4 asks at most 0.10 on screen at near zoom)
GLOSS, SPEC = 56, 40       # diffuse alpha (glossiness) and normal alpha (specular): matte wool, under vanilla's 89 and 70
NORMAL_STRENGTH = 2.2
SLOT_COARSE, SLOT_PROBE, SLOT_DARK, SLOT_LIGHT = 3, 14, 12, 13
CHECK_DARK, CHECK_LIGHT = 77, 179     # the two flat greys of the constant check (0.30 and 0.70)
# P1: the colour of each authored mip level of atlas0 (levels 0 to 9); the shader samples levels 0 to 6
PROBE0 = [(200, 40, 40), (220, 200, 40), (40, 180, 60), (40, 190, 200), (50, 70, 210), (200, 60, 200), (235, 235, 235), (120, 120, 120), (120, 120, 120), (120, 120, 120)]
PROBE1, PROBE2 = (230, 130, 30), (90, 40, 130)   # P2: atlas1 orange, atlas2 purple

os.makedirs(L.WORK, exist_ok=True)
g = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float64).mean(2)
H, W = g.shape


def excess(a, axis):
    a = np.moveaxis(a, axis, 0)
    return float(np.abs(a[-1] - a[0]).mean() - np.abs(np.diff(a, axis=0)).mean())


prof = g.mean(1) - g.mean()
ac = np.correlate(prof, prof, 'full')[H - 1:]
k = np.abs(np.fft.rfft(prof * np.hanning(H)))[5:200].argmax() + 5
p1 = int(H / k * 0.7) + ac[int(H / k * 0.7):int(H / k * 1.4)].argmax()
period = (int(20 * p1 * 0.97) + ac[int(20 * p1 * 0.97):int(20 * p1 * 1.03)].argmax()) / 20


def crop(rows):
    """The crop of `rows` thread rows with the smallest seam excess: height near rows * period, width within ASPECT_TOL of
    it. The eight bands with the best top-to-bottom seam (at least 20 px apart) are each searched for their best width."""
    h0 = round(rows * period)
    bands = []
    for hc in range(h0 - 3, h0 + 4):
        for y0 in range(0, H - hc, 2): bands.append((excess(g[y0:y0 + hc, :], 0), y0, hc))
    if not bands: return None      # the picture is shorter than this many rows
    picked = []
    for b in sorted(bands):
        if all(abs(b[1] - q[1]) >= 20 for q in picked): picked.append(b)
        if len(picked) == 8: break
    best = None
    for ev, y0, hc in picked:
        band = g[y0:y0 + hc]
        # the usual difference between neighbouring columns of any window, from running sums over the columns
        csum = np.concatenate([[0.0], np.cumsum(np.abs(np.diff(band, axis=1)).mean(0))])
        for wc in range(int(hc * (1 - ASPECT_TOL)), int(hc * (1 + ASPECT_TOL)) + 1):
            if wc >= W: break
            n = W - wc + 1                                           # windows start at x0 = 0 .. n - 1
            wrap = np.abs(band[:, wc - 1:wc - 1 + n] - band[:, :n]).mean(0)
            nb = (csum[wc - 1:wc - 1 + n] - csum[:n]) / (wc - 1)
            eh_all = wrap - nb
            x0 = int(eh_all.argmin()); eh = float(eh_all[x0])
            if best is None or max(ev, eh) < best[0]: best = (max(ev, eh), ev, eh, x0, y0, wc, hc)
    _, ev, eh, x0, y0, wc, hc = best
    assert abs(excess(g[y0:y0 + hc, x0:x0 + wc], 1) - eh) < 1e-6
    return dict(rows=rows, x0=x0, y0=y0, w=wc, h=hc, seam_source=dict(top_bottom=round(ev, 2), left_right=round(eh, 2)))


def tile(c):
    im = Image.fromarray(np.clip(g[c['y0']:c['y0'] + c['h'], c['x0']:c['x0'] + c['w']], 0, 255).astype(np.uint8)).resize((TILE, TILE), Image.LANCZOS)
    a = np.asarray(im).astype(np.float64)
    a = (a - a.mean()) * (TARGET_STD / a.std()) + 128.0     # conversion only: grey, mid-grey mean, the set spread
    a = np.clip(a, 0, 255)
    c['seam_final'] = dict(top_bottom=round(excess(a, 0), 2), left_right=round(excess(a, 1), 2))
    c['wallpaper_spread'] = round(float(np.asarray(Image.fromarray(a.astype(np.uint8)).resize((32, 32), Image.BOX)).std()), 2)
    # the same over whole thread rows: cells one row high and a sixteenth of the tile wide, so the rows themselves do not count
    c['wallpaper_spread_rows'] = round(float(np.asarray(Image.fromarray(a.astype(np.uint8)).resize((16, c['rows']), Image.BOX)).std()), 2)
    c['mean'], c['std'] = round(float(a.mean()), 2), round(float(a.std()), 2)
    return a


def normal_from(height):
    """Tangent normal from luminance as height (wrapping), packed as the shader reads it: R = x, G = z, B = up (.rbg - 0.5)."""
    h = height / 255.0
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5
    gz = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    n = np.stack([-gx * NORMAL_STRENGTH * TILE / 64, -gz * NORMAL_STRENGTH * TILE / 64, np.ones_like(h)], 2)
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    out = np.zeros(h.shape + (4,), np.uint8)
    out[..., 0] = np.rint((n[..., 0] * 0.5 + 0.5) * 255)
    out[..., 1] = np.rint((n[..., 1] * 0.5 + 0.5) * 255)
    out[..., 2] = np.rint((n[..., 2] * 0.5 + 0.5) * 255)
    out[..., 3] = SPEC
    return out


def grey_rgba(a):
    v = np.rint(a).astype(np.uint8)
    return np.stack([v, v, v, np.full_like(v, GLOSS)], 2)


def flat(rgb, size, alpha=GLOSS):
    t = np.zeros((size, size, 4), np.uint8); t[..., :3] = rgb; t[..., 3] = alpha
    return t


FLAT_NORMAL = (128, 128, 255)
def best_crop(options):
    cs = [c for c in (crop(r) for r in options) if c]
    return min(cs, key=lambda c: max(c['seam_source'].values()))


cf, cc = best_crop(ROWS_FINE), best_crop(ROWS_COARSE)
fine, coarse = tile(cf), tile(cc)
# mips per tile: grey heights are box-filtered, and each level's normal comes from that level's height
levels = 10
fine_m, coarse_m = [fine], [coarse]
for _ in range(levels - 1):
    for m in (fine_m, coarse_m):
        a = m[-1]
        m.append(a.reshape(a.shape[0] // 2, 2, a.shape[1] // 2, 2).mean((1, 3)) if a.shape[0] > 1 else a)


def atlas_level(lv, probe_rgb, with_normals):
    size = TILE >> lv
    at = np.zeros((size * 4, size * 4, 4), np.uint8)
    for t in range(16):
        r, c = t // 4, t % 4
        if t == SLOT_PROBE: px = flat(FLAT_NORMAL, size, SPEC) if with_normals else flat(probe_rgb, size)
        elif t == SLOT_DARK: px = flat(FLAT_NORMAL, size, SPEC) if with_normals else flat((CHECK_DARK,) * 3, size)
        elif t == SLOT_LIGHT: px = flat(FLAT_NORMAL, size, SPEC) if with_normals else flat((CHECK_LIGHT,) * 3, size)
        else:
            src = (coarse_m if t == SLOT_COARSE else fine_m)[lv]
            px = normal_from(src) if with_normals else grey_rgba(src)
        at[r * size:(r + 1) * size, c * size:(c + 1) * size] = px
    return at


T = L.GAME + r'\map\terrain'
out = {}
out['map/terrain/atlas0.dds'] = L.dds_like(T + r'\atlas0.dds', [atlas_level(l, PROBE0[l], False) for l in range(levels)])
out['map/terrain/atlas_normal0.dds'] = L.dds_like(T + r'\atlas_normal0.dds', [atlas_level(l, None, True) for l in range(levels)])
out['map/terrain/atlas1.dds'] = L.dds_like(T + r'\atlas1.dds', [atlas_level(1, PROBE1, False)])
out['map/terrain/atlas_normal1.dds'] = L.dds_like(T + r'\atlas_normal1.dds', [atlas_level(1, None, True)])
out['map/terrain/atlas2.dds'] = L.dds_like(T + r'\atlas2.dds', [atlas_level(2, PROBE2, False)])
out['map/terrain/atlas_normal2.dds'] = L.dds_like(T + r'\atlas_normal2.dds', [atlas_level(2, None, True)])
for rel, data in out.items(): L.stage_write(rel, data)

# pictures for review: each tile, and a 4 x 4 mosaic of each (5C.3 step 4) at native size and at a quarter
Image.fromarray(fine.astype(np.uint8)).save(os.path.join(L.WORK, 'tile_fine.png'))
Image.fromarray(coarse.astype(np.uint8)).save(os.path.join(L.WORK, 'tile_coarse.png'))
for name, a in (('fine', fine), ('coarse', coarse)):
    mos = np.tile(a.astype(np.uint8), (4, 4))
    Image.fromarray(mos).resize((1024, 1024), Image.BOX).save(os.path.join(L.WORK, f'mosaic_{name}_half.png'))
    Image.fromarray(mos[384:1152, 384:1152]).save(os.path.join(L.WORK, f'mosaic_{name}_seams_native.png'))
np.save(os.path.join(L.WORK, 'tile_fine.npy'), fine); np.save(os.path.join(L.WORK, 'tile_coarse.npy'), coarse)
rep = dict(source=os.path.relpath(SRC, L.ZIN).replace(os.sep, '/'), row_period_px=round(period, 2), fine=cf, coarse=cc,
           limits=dict(seam_source=10, seam_final=12, wallpaper_spread=4),
           params=dict(TARGET_STD=TARGET_STD, GLOSS=GLOSS, SPEC=SPEC, NORMAL_STRENGTH=NORMAL_STRENGTH),
           slots=dict(coarse=SLOT_COARSE, probe=SLOT_PROBE, check_dark=SLOT_DARK, check_light=SLOT_LIGHT),
           probe=dict(atlas0_levels=PROBE0, atlas1=PROBE1, atlas2=PROBE2), check=dict(dark=CHECK_DARK, light=CHECK_LIGHT),
           files={rel: len(d) for rel, d in out.items()})
json.dump(rep, open(os.path.join(L.WORK, 'tiles_report.json'), 'w'), indent=1)
ok = all(c['seam_source'][k] <= 10 and c['seam_final'][k] <= 12 for c in (cf, cc) for k in ('top_bottom', 'left_right')) and all(c['wallpaper_spread_rows'] <= 4 for c in (cf, cc))
print(json.dumps(dict(period=rep['row_period_px'], fine=cf, coarse=cc), indent=1))
print('CHECKS', 'pass' if ok else 'FAIL')

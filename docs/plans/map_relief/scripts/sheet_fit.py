"""Fit one of the owner's drawn sheets to today's game map, for the small-detail survey (owner answer 244, the lead's job of
27 November 2026): python sheet_fit.py <sheet> --tmp <dir> [--search 80] [--fit-only]

The drawing (docs/reference/originals/Erdae-working.jpg) is private and git-ignored: it is read into memory only, the warped
crops this script writes go to --tmp (a scratch folder outside the repository, deleted after the survey of the sheet), and the
only thing kept in the repository is the fit: docs/plans/map_relief/sheet_fits.json (transforms and scores, no pixels).

1. Transform: the sheet's registered transform from the geography model (tools/content/data/geography/aoaz.repaired.json,
   `sheets`: world = worldAnchor + scale * (drawing - drawingAnchor), or the `affine` form), world units 0 to 1 of the game
   map's 5120 x 2560. Registered to about 80 px against the reference layout of 18 October 2026, not today's coasts.
2. Refinement: today's land (the newest world, tools/world/current_world.py, heightmap above sea level) against the drawing's
   land (not blue pencil: the sea is coloured blue, everything else is land, labels and frame lines included) over the sheet's
   clip area; a grid search of shift (+-search px) and per-axis scale (+-6 %) on a 4 px grid, then a 1 px search round the best,
   maximising land IoU. The coast residual is the median distance from today's coast pixels to the nearest drawn coast pixel.
3. Output into --tmp: warped.png (the sheet in game pixels, a full-resolution crop of the game frame given by `box`), and
   overlay.jpg (the sheet with today's coast drawn over it and a labelled 100 px game grid) for reading features by eye.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
sys.path.insert(0, os.path.join(REPO, 'tools', 'world'))
from current_world import world_path, world_label   # noqa: E402

DRAWING = os.path.join(REPO, 'docs', 'reference', 'originals', 'Erdae-working.jpg')
MODEL = os.path.join(REPO, 'tools', 'content', 'data', 'geography', 'aoaz.repaired.json')
FITS = os.path.join(HERE, '..', 'sheet_fits.json')
GW, GH, SEA = 5120, 2560, 95
Image.MAX_IMAGE_PIXELS = None


def forward(s, d):
    """Drawing (0..1, x y arrays) to world (0..1)."""
    if 'affine' in s:
        a, b, c, dd, e, f = s['affine']; return a * d[0] + b * d[1] + c, dd * d[0] + e * d[1] + f
    wa, da, sc = s['worldAnchor'], s['drawingAnchor'], s['scaleWorldPerDrawing']
    return wa[0] + sc[0] * (d[0] - da[0]), wa[1] + sc[1] * (d[1] - da[1])


def inverse(s, w):
    """World (0..1) to drawing (0..1)."""
    if 'affine' in s:
        a, b, c, dd, e, f = s['affine']; det = a * e - b * dd
        x, y = w[0] - c, w[1] - f; return (e * x - b * y) / det, (-dd * x + a * y) / det
    wa, da, sc = s['worldAnchor'], s['drawingAnchor'], s['scaleWorldPerDrawing']
    return da[0] + (w[0] - wa[0]) / sc[0], da[1] + (w[1] - wa[1]) / sc[1]


def sheet_box(s):
    """The game-pixel box the sheet's clip box covers (unwrapped x)."""
    cb = s['clipBox']; xs, ys = [], []
    for dx in (cb[0], cb[2]):
        for dy in (cb[1], cb[3]):
            wx, wy = forward(s, (dx, dy)); xs.append(wx * GW); ys.append(wy * GH)
    return int(np.floor(min(xs))), int(np.floor(min(ys))), int(np.ceil(max(xs))), int(np.ceil(max(ys)))


def warp(D, s, box, fit=(0.0, 0.0, 1.0, 1.0)):
    """The drawing in game pixels over box, after the refinement fit (dx, dy, sx, sy about the box centre); NaN outside the clip."""
    x0, y0, x1, y1 = box; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    gx, gy = np.meshgrid(np.arange(x0, x1, dtype=np.float64), np.arange(y0, y1, dtype=np.float64))
    ux = cx + (gx - cx - fit[0]) / fit[2]; uy = cy + (gy - cy - fit[1]) / fit[3]   # undo the refinement
    dx, dy = inverse(s, (ux / GW, uy / GH))
    cb = s['clipBox']; inside = (dx >= cb[0]) & (dx < cb[2]) & (dy >= cb[1]) & (dy < cb[3])
    H, W = D.shape[:2]
    px = np.clip((dx * W).astype(int), 0, W - 1); py = np.clip((dy * H).astype(int), 0, H - 1)
    out = D[py, px].copy(); return out, inside


def drawn_land(rgb):
    r, g, b = [rgb[..., i].astype(np.int16) for i in range(3)]
    blue = (b > r + 25) & (b > g + 5)                     # blue pencil sea
    white = (r > 225) & (g > 225) & (b > 225)            # bare paper between strokes counts as neither: treated as sea
    return ~(blue | white)


def main():
    name = sys.argv[1]; tmp = sys.argv[sys.argv.index('--tmp') + 1]; os.makedirs(tmp, exist_ok=True)
    search = int(sys.argv[sys.argv.index('--search') + 1]) if '--search' in sys.argv else 80
    s = json.load(open(MODEL, encoding='utf-8'))['sheets'][name]
    D = np.asarray(Image.open(DRAWING).convert('RGB'))
    box = sheet_box(s); x0, y0, x1, y1 = box
    Hm = np.asarray(Image.open(world_path('map/heightmap.bmp')).convert('L'))
    cols = np.arange(x0, x1) % GW; rows = np.clip(np.arange(y0, y1), 0, GH - 1)
    game_land = Hm[np.ix_(rows, cols)] > SEA
    # coarse search on a 4x reduced grid
    def score(fit, step=4):
        rgb, inside = warp(D, s, (x0, y0, x1, y1), fit)
        dl = drawn_land(rgb) & inside; gl = game_land & inside
        dl, gl = dl[::step, ::step], gl[::step, ::step]
        return (dl & gl).sum() / max((dl | gl).sum(), 1)
    base = score((0, 0, 1, 1), 2); best = ((0, 0, 1, 1), base)
    for sx in (0.94, 0.97, 1.0, 1.03, 1.06):
        for sy in (0.94, 0.97, 1.0, 1.03, 1.06):
            for dx in range(-search, search + 1, 16):
                for dy in range(-search, search + 1, 16):
                    v = score((dx, dy, sx, sy), 8)
                    if v > best[1]: best = ((dx, dy, sx, sy), v)
    f = best[0]
    for step, rng in ((4, 12), (1, 3)):
        for sx in np.arange(f[2] - 0.02, f[2] + 0.021, 0.01):
            for sy in np.arange(f[3] - 0.02, f[3] + 0.021, 0.01):
                for dx in range(int(f[0]) - rng, int(f[0]) + rng + 1, max(1, step)):
                    for dy in range(int(f[1]) - rng, int(f[1]) + rng + 1, max(1, step)):
                        v = score((dx, dy, float(sx), float(sy)), 4)
                        if v > best[1]: best = ((dx, dy, float(sx), float(sy)), v)
        f = best[0]
    fit = best[0]
    rgb, inside = warp(D, s, box, fit)
    dl = drawn_land(rgb) & inside; gl = game_land & inside
    iou = (dl & gl).sum() / max((dl | gl).sum(), 1)
    coast_g = gl ^ ndi.binary_erosion(gl); coast_d = dl ^ ndi.binary_erosion(dl)
    dist = ndi.distance_transform_edt(~coast_d)
    resid = float(np.median(dist[coast_g & inside])) if (coast_g & inside).any() else None
    p90 = float(np.percentile(dist[coast_g & inside], 90)) if (coast_g & inside).any() else None
    rec = dict(sheet=name, box=list(box), fit=dict(dx=fit[0], dy=fit[1], sx=round(fit[2], 3), sy=round(fit[3], 3)),
               iou_registered=round(float(base), 3), iou_fitted=round(float(iou), 3), coast_residual_median_px=resid,
               coast_residual_p90_px=p90, terrain=world_label())
    fits = json.load(open(FITS, encoding='utf-8')) if os.path.exists(FITS) else {}
    fits[name] = rec; json.dump(fits, open(FITS, 'w', encoding='utf-8', newline='\n'), indent=1)
    print(json.dumps(rec))
    if '--fit-only' in sys.argv: return
    Image.fromarray(np.where(inside[..., None], rgb, 0).astype(np.uint8)).save(os.path.join(tmp, f'{name}_warped.png'))
    ov = Image.fromarray(np.where(inside[..., None], rgb, 40).astype(np.uint8)); dr = ImageDraw.Draw(ov)
    ys_, xs_ = np.nonzero(coast_g)
    for y, x in zip(ys_[::2], xs_[::2]): dr.point((x, y), fill=(255, 0, 255))
    for gx in range((x0 // 100 + 1) * 100, x1, 100):
        dr.line([(gx - x0, 0), (gx - x0, y1 - y0)], fill=(255, 255, 255), width=1); dr.text((gx - x0 + 2, 2), str(gx % GW), fill='white', stroke_width=2, stroke_fill='black')
    for gy in range((y0 // 100 + 1) * 100, y1, 100):
        dr.line([(0, gy - y0), (x1 - x0, gy - y0)], fill=(255, 255, 255), width=1); dr.text((2, gy - y0 + 2), str(gy), fill='white', stroke_width=2, stroke_fill='black')
    ov.save(os.path.join(tmp, f'{name}_overlay.jpg'), quality=88)


if __name__ == '__main__':
    main()

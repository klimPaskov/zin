"""Field of relief-strength variations on relief E4 (22 November 2026, owner answer 123 "Stronger relief").

python field.py  -> ../pictures/R_field_<window>.jpg, each under 600 KB.

An offline approximation of the engine's terrain lighting (gfx/FX/pdxmap.shader and standardfuncsgfx.fxh): the pixel normal is
map/world_normal.bmp (made from the heightmap with tilt factor s per height unit and pixel, as build_overlay.py writes it), lit
by a point sun at (camera x, SUN_HEIGHT, SUN_LATITUDE) with Lambert diffuse plus a six-direction ambient term, times an albedo
taken from the mod's colour map (map/terrain/colormap_rgb_cityemissivemask_a.dds). It leaves out the terrain atlas textures,
specular, shadows, tone mapping and the real camera tilt, so it ranks levers against each other; it does not show the game.

Levers, one per variation, every one of them in files a mod may ship (no shader change):
  s          world_normal tilt factor (today 0.08)                       -> map/world_normal.bmp
  sun, amb   SUN_HEIGHT (today 600) and the ambient value (today 0.924)   -> common/defines NDefines_Graphics
  amp        heightmap range: lowland pressed toward the sea, ranges lifted -> map/heightmap.bmp (and the normal)
  bake       hill shading baked into the colour map                       -> map/terrain/colormap_rgb_cityemissivemask_a.dds
  ink        ridge crests and hachures inked into the colour map (K201)   -> same file
"""
import os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from common import SCR, MOD, SEA, read_bmp, gblur, font, save_jpeg

MAPW, MAPH = 5120, 2560
_, H = read_bmp(os.path.join(SCR, 'heightmap_candidate_E4.bmp')); H = H.astype(np.float32)
LAND = H > SEA
CM = np.asarray(Image.open(os.path.join(MOD, 'map/terrain/colormap_rgb_cityemissivemask_a.dds')).convert('RGB'), np.float32) / 255
SUN_LAT = 848.0                                     # world z of the sun; world z = MAPH - row

WINDOWS = {'wall_kingson': (2950, 1000, 800, 900, 0.8),     # x, y, w, h, output px per map px
           'aenor_east': (2700, 900, 2000, 1300, 0.36),
           'north_cold': (2300, 150, 1800, 900, 0.5)}

VARIANTS = [
    ('V0 today: s 0.08, sun 600, ambient 0.92', dict()),
    ('V1 normal x2.5 (s 0.20)', dict(s=0.20)),
    ('V2 normal x4 (s 0.32), crisper', dict(s=0.32, blur=0.6)),
    ('V3 V1 + sun 300, ambient 0.55', dict(s=0.20, sun=300, amb=0.55)),
    ('V4 V3 + shading baked in colour map', dict(s=0.20, sun=300, amb=0.55, bake=0.45)),
    ('V5 V4 + inked crests and hachures', dict(s=0.20, sun=300, amb=0.55, bake=0.45, ink=1)),
    ('V6 range: lowland pressed, ranges lifted + V3', dict(s=0.20, sun=300, amb=0.55, amp=1)),
    ('V7 V6 + bake + ink', dict(s=0.20, sun=300, amb=0.55, amp=1, bake=0.45, ink=1)),
    ('V8 V3 + colour map without its old relief', dict(s=0.20, sun=300, amb=0.55, clean=1)),
    ('V9 V8 + E4 shading baked in colour map', dict(s=0.20, sun=300, amb=0.55, clean=1, bake=0.45)),
    ('V10 V9 + light ink', dict(s=0.20, sun=300, amb=0.55, clean=1, bake=0.45, ink=0.5)),
    ('V11 V10 + range (lowland pressed, ranges lifted)', dict(s=0.20, sun=300, amb=0.55, clean=1, bake=0.45, ink=0.5, amp=1)),
]
CM_CLEAN = None


def clean_cm():
    """The colour map is painted for today's relief: its shading of today's ridges shows as ghost ranges. Keep only its broad
    colour (climate, vegetation) by dividing out its luminance detail finer than about 40 map px."""
    global CM_CLEAN
    if CM_CLEAN is None:
        lum = CM.mean(-1); broad = ndi.gaussian_filter(lum, 10, mode='wrap')
        CM_CLEAN = np.clip(CM * (broad / np.maximum(lum, 0.02))[..., None], 0, 1)
    return CM_CLEAN


def amp_remap(h):
    """Lowland (sea level to 120) pressed into 96-108, ground above 120 stretched so the highest point reaches 250."""
    out = h.copy(); top = h.max(); L = h > SEA
    low = L & (h <= 120); out[low] = SEA + 1 + (h[low] - SEA - 1) * (12 / (120 - SEA - 1))
    hi = L & (h > 120); out[hi] = 108 + (h[hi] - 120) * ((250 - 108) / (top - 120))
    return out


def normals(h, s, blur):
    g = gblur(h, blur); gy, gx = np.gradient(g)
    nx, ny, nz = -gx * s, -gy * s, np.ones_like(g)          # x east, y south (image rows), z up
    l = np.sqrt(nx * nx + ny * ny + 1); return nx / l, ny / l, nz / l


def hsv_v(v): return v                                     # the ambient defines are HSV; only the value matters for a grey ramp


def light(n, rows, cx, sun=600.0, amb=0.924):
    nx, ny, nz = n
    wz = MAPH - rows[:, None]                                # world z per row
    lx = np.zeros_like(nx); ly = (wz - SUN_LAT) * np.ones_like(nx); lz = np.full_like(nx, sun)   # toward the sun, south is +row
    l = np.sqrt(lx * lx + ly * ly + lz * lz); lx, ly, lz = lx / l, ly / l, lz / l
    diff = np.clip(nx * lx + ny * ly + nz * lz, 0, None)
    ambient = hsv_v(amb) * nz * nz + 0.2 * (nx * nx + ny * ny)  # top dominates; sides 0.2
    return ambient + diff


def hillshade(h, az=315, alt=35, z=0.25):
    gy, gx = np.gradient(gblur(h, 1.2)); a, e = np.radians(az), np.radians(alt)
    sl = np.arctan(z * np.hypot(gx, gy)); asp = np.arctan2(-gx, gy)
    return np.clip(np.sin(e) * np.cos(sl) + np.cos(e) * np.sin(sl) * np.cos(a - asp), 0, 1)


def ink(img, h, x0, y0, sc, strength=1.0):
    """Ridge crests as dark lines and short downslope hachures on steep ground, drawn at output scale on a layer blended at
    strength (1 = solid ink)."""
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(layer); g = gblur(h, 2.0); gy, gx = np.gradient(g); sl = np.hypot(gx, gy)
    lap = ndi.laplace(gblur(h, 3.0))
    crest = (lap < -0.35) & (g > 125) & (sl < 2.2)
    crest = ndi.binary_opening(crest, np.ones((2, 2)))
    ys, xs = np.nonzero(crest[::2, ::2])
    for y, x in zip(ys * 2, xs * 2):
        d.point((x * sc, y * sc), fill=(58, 40, 26, 255))
    step = max(3, int(round(6 / sc)))
    for y in range(0, h.shape[0], step):
        for x in range(0, h.shape[1], step):
            if sl[y, x] < (1.6 if strength >= 1 else 2.4) or h[y, x] <= SEA + 3: continue
            ln = min(9, 2.5 + sl[y, x] * 1.4); ux, uy = gx[y, x] / sl[y, x], gy[y, x] / sl[y, x]   # uphill unit vector
            p = (x * sc, y * sc); q = ((x - ux * ln) * sc, (y - uy * ln) * sc)
            d.line([p, q], fill=(70, 52, 36, 255), width=1)
    a = np.asarray(layer).copy(); a[..., 3] = (a[..., 3] * strength).astype(np.uint8)
    img.paste(Image.fromarray(a), (0, 0), Image.fromarray(a))


def render(win, opt):
    x0, y0, w, h0, sc = WINDOWS[win]
    pad = 8; xs = np.arange(x0 - pad, x0 + w + pad) % MAPW; ys = np.arange(y0 - pad, y0 + h0 + pad)
    hh = H[np.ix_(ys, xs)]
    if opt.get('amp'): hh = amp_remap(hh)
    n = normals(hh, opt.get('s', 0.08), opt.get('blur', 1.0))
    lit = light(n, ys.astype(np.float32), x0 + w / 2, opt.get('sun', 600.0), opt.get('amb', 0.924))
    alb = (clean_cm() if opt.get('clean') else CM)[np.ix_(ys // 2, xs // 2)].copy()
    if opt.get('bake'):
        hs = hillshade(hh); flat = np.sin(np.radians(35))
        alb *= (1 - opt['bake'] + opt['bake'] * np.clip(hs / flat, 0, 1.6))[..., None]
    land = hh > SEA
    lit = np.where(land, lit, 1.6)
    lvl = np.percentile(lit[land], 60) if land.any() else 1
    rgb = np.clip(alb * (lit / lvl)[..., None] * 0.92, 0, 1)
    rgb = np.where(land[..., None], rgb, np.array([0.35, 0.47, 0.6]))
    rgb = rgb[pad:-pad, pad:-pad]; hh = hh[pad:-pad, pad:-pad]
    img = Image.fromarray((rgb * 255).astype(np.uint8)).resize((int(w * sc), int(h0 * sc)), Image.LANCZOS)
    if opt.get('ink'): ink(img, hh, x0, y0, sc, opt['ink'])
    return img


def main():
    for win in WINDOWS:
        tiles = [(name, render(win, opt)) for name, opt in VARIANTS]
        tw, th = tiles[0][1].size; cols = 4; cap = 24
        sheet = Image.new('RGB', (cols * (tw + 6) + 6, 3 * (th + cap + 6) + 6), (24, 24, 24)); d = ImageDraw.Draw(sheet); f = font(16)
        for i, (name, t) in enumerate(tiles):
            x, y = 6 + (i % cols) * (tw + 6), 6 + (i // cols) * (th + cap + 6)
            sheet.paste(t, (x, y + cap)); d.text((x + 3, y + 3), name, fill=(240, 230, 200), font=f)
        save_jpeg(sheet, f'R_field_{win}.jpg')
        print(win, sheet.size)


if __name__ == '__main__':
    main()

"""T0 offline composite: what the terrain shader's colour path makes of the staged tile, dye map and grade round Parim.
python t0_sim.py  ->  docs/assets/map_style/t0/sim_parim.png (near, mid and far, the tapestry grade), sim_parim_vanilla_grade.png

A stand-in for choosing the tile's contrast and the dyes before a game slot, not a picture of the game: a flat view from
straight above, the shader's tile repeat and mip level (pdxmap.shader 241 to 245, levels 0 to 6), GetOverlay at the patched
strength, a plain hillshade from the heightmap for the relief, then the look-up table. It has none of the engine's light,
3D relief, tile blending at terrain edges, borders, fog, names or water surface (water is flat woad here).
"""
import os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
import t0_lib as L

Image.MAX_IMAGE_PIXELS = None
STRENGTH, FREQ = 0.9, 128.0
SLOT = {0: 1, 1: 4, 2: 3, 3: 9, 4: 5, 6: 11, 7: 12, 8: 14, 9: 6, 10: 13, 13: 10, 15: 9, 16: 11, 17: 2, 19: 0}
PROBE0 = [(200, 40, 40), (220, 200, 40), (40, 180, 60), (40, 190, 200), (50, 70, 210), (200, 60, 200), (235, 235, 235)]
VIEW = (960, 540)
ZOOMS = [('near', 12.0), ('mid (the start camera)', 3.5), ('far', 0.9)]

fine, coarse = np.load(os.path.join(L.WORK, 'tile_fine.npy')), np.load(os.path.join(L.WORK, 'tile_coarse.npy'))


def pyramid(a):
    out = [a]
    for _ in range(6): out.append(out[-1].reshape(out[-1].shape[0] // 2, 2, out[-1].shape[1] // 2, 2).mean((1, 3)))
    return out


PF, PC = pyramid(fine), pyramid(coarse)
terr = np.load(os.path.join(L.WORK, 'terrain_t0.npy'))
dye = np.load(os.path.join(L.WORK, 'dye_half.npy'))[:, :, :3].astype(np.float32)
hm = np.asarray(Image.open(os.path.join(L.ZIN, 'map', 'heightmap.bmp'))).astype(np.float32)
gy, gx = np.gradient(ndimage.gaussian_filter(hm, 1.5))
shade = np.clip(1.0 + (-gx - gy) * 0.035, 0.7, 1.25)
slot_of = np.zeros(256, np.int32)
for k, v in SLOT.items(): slot_of[k] = v


def tile_sample(pyr, u, v, lod):
    """Trilinear sample of a grey tile pyramid at tile coordinates u, v in 0..1."""
    l0 = np.floor(lod).astype(int); f = lod - l0
    out = np.zeros(u.shape, np.float32)
    for lv in range(7):
        for w_, sel in ((1 - f, l0 == lv), (f, (l0 + 1) == lv)):
            m = sel & (w_ > 0)
            if not m.any(): continue
            a = pyr[lv]; n = a.shape[0]
            x = u[m] * n - 0.5; y = v[m] * n - 0.5
            x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); fx = x - x0; fy = y - y0
            g = lambda yy, xx: a[yy % n, xx % n]
            out[m] += w_[m] * ((g(y0, x0) * (1 - fx) + g(y0, x0 + 1) * fx) * (1 - fy) + (g(y0 + 1, x0) * (1 - fx) + g(y0 + 1, x0 + 1) * fx) * fy)
    return out


def render(scale, lut):
    w, h = VIEW
    xs = L.PARIM[0] + (np.arange(w) - w / 2) / scale
    ys = L.PARIM[1] + (np.arange(h) - h / 2) / scale
    X, Y = np.meshgrid(xs, ys)
    xi, yi = np.clip(X.astype(int), 0, L.MAP_W - 1), np.clip(Y.astype(int), 0, L.MAP_H - 1)
    idx = terr[yi, xi]; slot = slot_of[idx]
    u = (X * FREQ / L.MAP_H) % 1.0; v = (Y * FREQ / L.MAP_H) % 1.0
    texels_per_px = 512.0 * FREQ / L.MAP_H / scale
    lod = np.full(X.shape, np.clip(np.log2(texels_per_px) - 0.5, 0, 6), np.float32)
    grey = tile_sample(PF, u, v, lod)
    mc = slot == 3
    if mc.any(): grey[mc] = tile_sample(PC, u[mc], v[mc], lod[mc])
    tile = np.repeat(grey[:, :, None], 3, 2)
    tile[slot == 12] = 77; tile[slot == 13] = 179
    mp = slot == 14
    if mp.any():
        l0 = int(np.floor(lod[0, 0])); f = float(lod[0, 0] - l0)
        tile[mp] = np.array(PROBE0[l0]) * (1 - f) + np.array(PROBE0[min(6, l0 + 1)]) * f
    d = np.stack([ndimage.map_coordinates(dye[:, :, c], [Y / 2 - 0.25, X / 2 - 0.25], order=1, mode='nearest') for c in range(3)], 2)
    lin = L.overlay(L.to_linear(tile / 255.0), L.to_linear(d / 255.0), STRENGTH)
    lin = lin * shade[yi, xi][:, :, None]
    out = np.clip(np.power(np.clip(lin, 0, 1), 0.45), 0, 1)
    water = idx == 15
    out[water] = np.array([0x13, 0x28, 0x3F]) / 255.0
    q = np.clip(np.rint(out * 31).astype(int), 0, 31)
    return lut[q[:, :, 2], q[:, :, 1], q[:, :, 0]]


def vanilla_lut():
    a, _, _ = L.tga24_read(L.GAME + r'\gfx\world\colorcorrection_standard.tga')
    return a[::-1].reshape(32, 32, 32, 3).transpose(1, 0, 2, 3)


def sheet(luts, name, title):
    w, h = VIEW
    im = Image.new('RGB', (w, h * 3 + 3 * 26), (20, 20, 20)); dr = ImageDraw.Draw(im)
    for i, (label, scale) in enumerate(ZOOMS):
        px = render(scale, luts[i])
        im.paste(Image.fromarray(px.astype(np.uint8)), (0, i * (h + 26) + 26))
        dr.text((6, i * (h + 26) + 6), f'{title}: {label}, {scale:g} screen px per map px. West fine, east coarse; north strength 0.9, south 0.75 (emulated). Parim at the centre.', fill=(235, 235, 235))
    im.save(os.path.join(L.WORK, name))


weave = [np.load(os.path.join(L.WORK, f'zin_weave_{n}.npy')) for n in ('day', 'mid', 'far')]
sheet(weave, 'sim_parim.png', 'offline composite, tapestry grade')
sheet([vanilla_lut()] * 3, 'sim_parim_vanilla_grade.png', 'offline composite, the game\'s own day table')
print('written')

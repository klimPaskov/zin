"""Trial C1 offline composite: what the terrain shader's colour path makes of C1's staged tiles, colour map, water band and
grade. python c1_sim.py STAGE OUT.png [x,y]  (default the centre is Parim)
A stand-in to judge the ground before a game slot, never a picture of the game: a flat view from straight above, the shader's
tile repeat (TERRAIN_TILE_FREQ 128) and mip level, GetOverlay at the game's own strength 0.75 (C1 patches no constants.fxh),
a plain hillshade from the heightmap, the water colour map for the sea, then the day, mid and far tables. It has none of the
engine's light model, 3D relief, tile blending at terrain edges, trees, towns, borders, fog or names. Terrain index to atlas
slot is read from the mod's common/terrain/00_terrain.txt."""
import os, re, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 't0'))
import t0_lib as L

Image.MAX_IMAGE_PIXELS = None
STAGE, OUT = os.path.abspath(sys.argv[1]), sys.argv[2]
CX, CY = map(float, sys.argv[3].split(',')) if len(sys.argv) > 3 else L.PARIM
STRENGTH, FREQ = 0.75, 128.0
VIEW = (960, 540)
ZOOMS = [('near (about d1)', 12.0), ('middle (the start camera)', 3.5), ('far', 0.9)]
F = os.path.join(STAGE, 'files')
SLOT = {}
for m in re.finditer(r'color\s*=\s*\{\s*(\d+)\s*\}\s*texture\s*=\s*(\d+)', open(os.path.join(L.ZIN, 'common', 'terrain', '00_terrain.txt'), encoding='utf-8-sig', errors='replace').read()):
    if int(m.group(2)) < 16: SLOT[int(m.group(1))] = int(m.group(2))
slot_of = np.zeros(256, np.int32)
for k, v in SLOT.items(): slot_of[k] = v
tiles = [np.asarray(Image.open(os.path.join(STAGE, f'tile_{s:02d}.png')).convert('RGB')).astype(np.float32) for s in range(16)]


def pyramid(a):
    out = [a]
    for _ in range(6): out.append(out[-1].reshape(out[-1].shape[0] // 2, 2, out[-1].shape[1] // 2, 2, 3).mean((1, 3)))
    return out


PYR = [pyramid(t) for t in tiles]
terr, _ = L.bmp8_read(os.path.join(L.ZIN, 'map', 'terrain.bmp')) if False else (np.asarray(Image.open(os.path.join(L.ZIN, 'map', 'terrain.bmp'))), None)
dye = L.dds_read_top(os.path.join(F, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds'))[:, :, :3].astype(np.float32)
wat = L.dds_read_top(os.path.join(F, 'map', 'terrain', 'colormap_water_0.dds'))[:, :, :3].astype(np.float32)
hm = np.asarray(Image.open(os.path.join(L.ZIN, 'map', 'heightmap.bmp')).convert('L')).astype(np.float32)
gy, gx = np.gradient(ndimage.gaussian_filter(hm, 1.5))
shade = np.clip(1.0 + (-gx - gy) * 0.035, 0.7, 1.25)


def lut_of(name):
    a, _, _ = L.tga24_read(os.path.join(F, 'gfx', 'world', f'{name}.tga'))
    return a[::-1].reshape(32, 32, 32, 3).transpose(1, 0, 2, 3)


def sample(pyr, u, v, lod):
    lv = int(np.clip(round(lod), 0, 6)); a = pyr[lv]; n = a.shape[0]
    x = (u * n).astype(int) % n; y = (v * n).astype(int) % n
    return a[y, x]


def render(scale, lut):
    w, h = VIEW
    X, Y = np.meshgrid(CX + (np.arange(w) - w / 2) / scale, CY + (np.arange(h) - h / 2) / scale)
    xi, yi = np.clip(X.astype(int), 0, L.MAP_W - 1), np.clip(Y.astype(int), 0, L.MAP_H - 1)
    slot = slot_of[terr[yi, xi]]
    u = (X * FREQ / L.MAP_H) % 1.0; v = (Y * FREQ / L.MAP_H) % 1.0
    lod = np.log2(512.0 * FREQ / L.MAP_H / scale) - 0.5
    tile = np.zeros((h, w, 3), np.float32)
    for s in range(16):
        m = slot == s
        if m.any(): tile[m] = sample(PYR[s], u[m], v[m], lod)
    d = np.stack([ndimage.map_coordinates(dye[:, :, c], [Y / 2 - 0.25, X / 2 - 0.25], order=1, mode='nearest') for c in range(3)], 2)
    lin = L.overlay(L.to_linear(tile / 255.0), L.to_linear(d / 255.0), STRENGTH) * shade[yi, xi][:, :, None]
    out = np.clip(np.power(np.clip(lin, 0, 1), 0.45), 0, 1)
    water = hm[yi, xi] < 95
    ww = np.stack([ndimage.map_coordinates(wat[:, :, c], [Y * wat.shape[0] / L.MAP_H, X * wat.shape[1] / L.MAP_W], order=1, mode='nearest') for c in range(3)], 2) / 255.0
    out[water] = ww[water]
    q = np.clip(np.rint(out * 31).astype(int), 0, 31)
    return lut[q[:, :, 2], q[:, :, 1], q[:, :, 0]]


luts = [lut_of(n) for n in ('zin_c1_day', 'zin_c1_mid', 'zin_c1_far')]
w, h = VIEW
im = Image.new('RGB', (w, h * 3 + 3 * 26), (20, 20, 20)); dr = ImageDraw.Draw(im)
for i, (label, scale) in enumerate(ZOOMS):
    im.paste(Image.fromarray(render(scale, luts[i]).astype(np.uint8)), (0, i * (h + 26) + 26))
    dr.text((6, i * (h + 26) + 6), f'C1 offline composite (no trees, towns, borders, names or 3D light): {label}, {scale:g} screen px per map px, centre {int(CX)},{int(CY)}', fill=(235, 235, 235))
im.save(OUT); print(OUT)

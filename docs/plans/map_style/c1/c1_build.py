"""The map look, trial C1 (K201 direction C, the bright storybook map; the owner's choice of 18 November 2026).
python c1_build.py TILES.json STAGE
TILES.json maps each atlas slot (0..15) to a generated ground picture (docs/assets/map_look_k201/source_png/tile_*.png).
Writes into STAGE/files/<mod-relative path> only the files C1 changes, each with the header, size, format and mip count of the
file it replaces (the game's own atlases, the mod's own colour maps), and STAGE/c1_report.json:
  map/terrain/atlas0..2.dds, atlas_normal0..2.dds   the 16 tiles: a seamless square cut of each picture (the best-wrapping
                                                    crop, then its edges cross-faded with the picture rolled by half, which
                                                    moves the seam into the middle where it is hidden), 512 px, colour kept,
                                                    the luminance mean set to MID and the spread to SPREAD so the colour map
                                                    still leads; normals from luminance at NORMAL_STRENGTH; mips per tile
  map/terrain/colormap_rgb_cityemissivemask_a.dds   the colour map graded toward C: more saturation (SAT), a warm lift of the
                                                    mid-tones (WARM), alpha (the town lights mask) kept
  map/terrain/colormap_water_0..2.dds               a pale turquoise band (SHALLOW) along every coast, fading over BAND px of the
                                                    water map, from the heightmap's land mask
  gfx/world/zin_c1_day|mid|far.tga, gfx/posteffect_volumes.txt   three colour-grade tables by camera height (brighter, a
                                                    little more saturated near, calmer far), named in the mod's volumes file
  gfx/FX/standardfuncsgfx.fxh                       the night side (a): FEATHER +-0.25, NIGHT_OPACITY 0.6, NIGHT_DARKNESS 0.7,
                                                    GMT_OFFSET 2560 (by the content builder's constant patcher)
  common/defines/zin_c1_graphics.lua               BORDER_COLOR_DEMILITARIZED madder at 0.45
Nothing is written to the mod. Code here only crops, resizes, converts and grades generated or existing pictures."""
import json, os, re, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 't0'))
import t0_lib as L

Image.MAX_IMAGE_PIXELS = None
TILES_JSON, STAGE = sys.argv[1], os.path.abspath(sys.argv[2])
FILES = os.path.join(STAGE, "files"); os.makedirs(FILES, exist_ok=True)
TILE, FADE = 512, 0.18                 # tile size; the cross-fade margin as a share of the cut
MID, SPREAD = 0.50, 0.055              # tile luminance mean and spread (0..1, display values); C2: 0.11 to 0.08 (b31 d3-d5 grain)
# per slot: colour strength (1 = the picture's own, 0 = grey) and spread, read from the offline composite on 19 November:
# farmland covers most plains and its patchwork repeated as wallpaper at middle zoom; the deserts glared orange.
# C2, from run b31's pictures: the farmland's blots (d1, d18), the orange ring round towns (urban slot 10; d1, d16, d18), the
# mountains' white streaks (slot 11; d7, d16)
# C3b (from run b33 d24, near zoom): a tile repeats every 20 map px, about 52 screen px at near zoom, so any shape a sixth of a
# tile wide repeats visibly (slot 2's weave, 5's cell net, 8's ripples, 15's cells; K198), and a tile's own strong colour draws
# the terrain border as a hard loud edge (slots 0, 2, 3, 8, 14, 15). Every tile keeps only its fine grain and a little of its own
# colour; the colour map and its relief lead.
CHROMA = {3: 0.20, 4: 0.45, 5: 0.40, 6: 0.40, 8: 0.15, 10: 0.30, 11: 0.35, 13: 0.35, 14: 0.18, 15: 0.22}; CHROMA_DEFAULT = 0.30
SPREAD_SLOT = {1: 0.04, 4: 0.06, 5: 0.05, 10: 0.04, 11: 0.06}
LOWCUT = {}; LOWCUT_DEFAULT = 10           # every slot: shapes larger than about this sigma (px of 512) taken out, wrapping
HICLIP = {11: 0.90}                    # per slot: press the luminance above this quantile to a third of its height
FULL_MIPS = True                       # atlas1/2 with full mip chains (the game's own carry one level; b31 d3-d5 aliasing)
NORMAL_STRENGTH, GLOSS, SPEC = 1.1, 40, 28
SAT, WARM = 1.12, 0.030                # colour map: saturation gain; warm lift of the mid-tones
SHALLOW, BAND = np.array([104, 200, 196]), 8   # the shallow band's colour (display values) and width in water-map px
# C3 (round 3, from run b32's middle and far pictures): the land and sea must read as a drawn map where the eye is
ORANGE_DAMP = 0.60                     # oranges of the colour map damped (C2 0.35): b32 d21, Kingson's orange patch read as another realm
RELIEF, RELIEF_Z, RELIEF_LIGHT = 0.35, 3.0, (315, 40)   # hill shading from the heightmap laid into the land's colour (strength,
                                       # height exaggeration, light azimuth and altitude in degrees): relief under the realm tints
DEEP, DEEPEN = np.array([30, 96, 150]), 0.35   # the open sea pulled toward a clear storybook blue (display values, share)
PATCH_CALM, PATCH_SIGMA = 0.55, 20      # the land's colour patches (pale salt flats read as another realm, b32 d21) blended toward
                                       # their surroundings' colour at this share and Gaussian sigma (colour map px); brightness kept
MAP_FONT = 'gfx/fonts/zin_title'        # the realms' names on the map in the mod's Cormorant title face (the game's: Tahoma, hoi_mapfont4)
FILL = ['GB_OPACITY_NEAR=0.78', 'GB_OPACITY_FAR=0.62']   # constants.fxh: the realm colours as see-through tints (game 1.0 / 0.85)
GRADES = {'zin_c1_day': dict(gain=1.10, knee=0.78, sat=1.10, warm=(1.0, 0.99, 0.95)),
          'zin_c1_mid': dict(gain=1.08, knee=0.78, sat=1.06, warm=(1.0, 0.99, 0.96)),
          'zin_c1_far': dict(gain=1.06, knee=0.80, sat=1.02, warm=(1.0, 0.995, 0.97))}
BLOCKS = {'default': 'zin_c1_day', 'mid_distance': 'zin_c1_mid', 'max_distance': 'zin_c1_far'}
NIGHT = ['FEATHER_MIN=-0.25', 'FEATHER_MAX=0.25', 'NIGHT_OPACITY=0.6', 'NIGHT_DARKNESS=0.7', 'GMT_OFFSET=2560.0']
DMZ = (0.55, 0.16, 0.09, 0.45)
rep = dict(params=dict(TILE=TILE, FADE=FADE, MID=MID, SPREAD=SPREAD, NORMAL_STRENGTH=NORMAL_STRENGTH, SAT=SAT, WARM=WARM, SHALLOW=SHALLOW.tolist(), BAND=BAND), tiles={})


def write(rel, data):
    p = os.path.join(FILES, *rel.split('/')); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(data); return p


def lum(a): return (a[..., :3] * np.array([0.2126, 0.7152, 0.0722])).sum(-1)


def seam(a):
    """Mean wrap step against the mean neighbour step, both ways (0 = as smooth across the wrap as inside)."""
    g = lum(a)
    e = lambda x: float(np.abs(x[-1] - x[0]).mean() - np.abs(np.diff(x, axis=0)).mean())
    return max(e(g), e(g.T))


def dds_mips(model_path, levels):
    """A DXT5 DDS with the model file's header but `levels` as its mip chain (the mip count, the mipmap-count flag and the
    complex and mipmap caps set as the game's own atlas0 has them)."""
    hd = L.dds_header(model_path)
    assert hd['fourcc'] == b'DXT5' and levels[0].shape[:2] == (hd['h'], hd['w']), model_path
    raw = bytearray(hd['raw'])
    raw[28:32] = len(levels).to_bytes(4, 'little')
    raw[8:12] = (int.from_bytes(raw[8:12], 'little') | 0x20000).to_bytes(4, 'little')
    raw[108:112] = (int.from_bytes(raw[108:112], 'little') | 0x400008).to_bytes(4, 'little')
    return bytes(raw) + b''.join(L.dxt5_level(lv) for lv in levels)


def cut(src, chroma=CHROMA_DEFAULT, spread=SPREAD, lowcut=None, hiclip=None):
    """The seamless square: the best-wrapping square crop of 80 to 95% of the picture, then the edge cross-fade."""
    a = np.asarray(Image.open(src).convert('RGB')).astype(np.float64) / 255.0
    h, w = a.shape[:2]; best = None
    for frac in (0.95, 0.9, 0.85, 0.8):
        s = int(min(h, w) * frac)
        for y0 in range(0, h - s + 1, max(1, (h - s) // 6 or 1)):
            for x0 in range(0, w - s + 1, max(1, (w - s) // 6 or 1)):
                c = a[y0:y0 + s, x0:x0 + s]; sc = seam(c)
                if best is None or sc < best[0]: best = (sc, x0, y0, s)
    sc, x0, y0, s = best
    c = a[y0:y0 + s, x0:x0 + s]
    r = np.roll(np.roll(c, s // 2, 0), s // 2, 1)
    d = np.minimum.reduce(np.meshgrid(np.minimum(np.arange(s), s - 1 - np.arange(s)), np.minimum(np.arange(s), s - 1 - np.arange(s)), indexing='ij')) / (FADE * s)
    m = np.clip(1 - d, 0, 1)[..., None]; m = m * m * (3 - 2 * m)
    t = c * (1 - m) + r * m
    t = np.asarray(Image.fromarray(np.clip(t * 255, 0, 255).astype(np.uint8)).resize((TILE, TILE), Image.LANCZOS)).astype(np.float64) / 255.0
    if lowcut:                                                  # large blots out, the fine grain kept (the tile wraps)
        b = np.stack([ndimage.gaussian_filter(t[..., i], lowcut, mode='wrap') for i in range(3)], 2)
        t = t - b + b.mean((0, 1))
    if hiclip:                                                  # bright streaks pressed down
        g = lum(t); q = np.quantile(g, hiclip); over = np.clip(g - q, 0, None)
        t = t - (over * (2 / 3))[..., None]
    g = lum(t)[..., None]; t = g + (t - g) * chroma            # colour strength
    g = lum(t); k = spread / max(1e-6, g.std())
    t = np.clip((t - g.mean()) * k + MID, 0, 1)                 # luminance mean and spread set
    return t, dict(crop=[x0, y0, s], seam_crop=round(sc, 4), seam_tile=round(seam(t), 4), mean=round(float(lum(t).mean()), 3), spread=round(float(lum(t).std()), 3))


def normal(t):
    h = lum(t)
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5; gz = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5
    n = np.stack([-gx * NORMAL_STRENGTH * TILE / 64, -gz * NORMAL_STRENGTH * TILE / 64, np.ones_like(h)], 2); n /= np.linalg.norm(n, axis=2, keepdims=True)
    out = np.zeros(h.shape + (4,), np.uint8)
    for i in range(3): out[..., i] = np.rint((n[..., i] * 0.5 + 0.5) * 255)
    out[..., 3] = SPEC
    return out


# 1. the atlases
tiles = {int(k): v for k, v in json.load(open(TILES_JSON, encoding='utf-8')).items()}
assert sorted(tiles) == list(range(16)), sorted(tiles)
diff, nrm = {}, {}
for slot, src in tiles.items():
    t, info = cut(src, CHROMA.get(slot, CHROMA_DEFAULT), SPREAD_SLOT.get(slot, SPREAD), LOWCUT.get(slot, LOWCUT_DEFAULT), HICLIP.get(slot)); rep['tiles'][slot] = dict(src=src, chroma=CHROMA.get(slot, CHROMA_DEFAULT), lowcut=LOWCUT.get(slot, LOWCUT_DEFAULT), hiclip=HICLIP.get(slot), **info)
    d = np.zeros((TILE, TILE, 4), np.uint8); d[..., :3] = np.rint(t * 255); d[..., 3] = GLOSS
    diff[slot] = L.mips_box(d, 10); nrm[slot] = L.mips_box(normal(t), 10)
    Image.fromarray(d[..., :3]).save(os.path.join(STAGE, f'tile_{slot:02d}.png'))
for name, src, levels_of in (('atlas', diff, None), ('atlas_normal', nrm, None)):
    for q in (0, 1, 2):
        model = os.path.join(L.GAME, 'map', 'terrain', f'{name}{q}.dds'); hd = L.dds_header(model)
        levels = []
        nlev = hd['mips']
        if FULL_MIPS and q > 0: nlev = int(np.log2(hd['w'])) - 1          # down to a 4 x 4 level, as atlas0's chain ends
        for lv in range(nlev):
            ts = (TILE >> q) >> lv
            if ts < 1: ts = 1
            atl = np.zeros((ts * 4, ts * 4, 4), np.uint8)
            for slot in range(16):
                tl = src[slot][min(q + lv, 9)]
                atl[(slot // 4) * ts:(slot // 4 + 1) * ts, (slot % 4) * ts:(slot % 4 + 1) * ts] = tl[:ts, :ts]
            levels.append(atl)
        write(f'map/terrain/{name}{q}.dds', L.dds_like(model, levels) if nlev == hd['mips'] else dds_mips(model, levels))
# 2. the colour map, graded toward C
cmp_ = os.path.join(L.ZIN, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
# never grade twice: c2_colormap_put.sh lists here the colour maps (and water maps) it put into the mod already graded
import hashlib
GRADED = os.path.join(HERE, 'colormap_graded.json')
graded = json.load(open(GRADED, encoding='utf-8')) if os.path.exists(GRADED) else []
src_sha = hashlib.sha256(open(cmp_, 'rb').read()).hexdigest(); rep['colormap_source_sha256'] = src_sha
MAPS_GRADED = src_sha in graded    # then the mod's colour and water maps are C's already: the overlay leaves them as they are
if not MAPS_GRADED:
    cm = L.dds_read_top(cmp_).astype(np.float64)
    rgb = cm[..., :3] / 255.0; g = lum(rgb)[..., None]
    rgb = g + (rgb - g) * SAT
    # strong oranges (the deserts of the generated colour map) are damped so they read as warm sand, not neon
    mx, mn = rgb.max(-1), rgb.min(-1); sat_ = (mx - mn) / np.maximum(mx, 1e-6)
    hue = np.where(mx == rgb[..., 0], ((rgb[..., 1] - rgb[..., 2]) / np.maximum(mx - mn, 1e-6)) % 6, 0) * 60
    orange = ((hue > 15) & (hue < 50) & (sat_ > 0.45)).astype(np.float64) * np.clip((sat_ - 0.45) / 0.3, 0, 1)
    damp = 1 - ORANGE_DAMP * orange
    rgb = g + (rgb - g) * damp[..., None]
    rgb = rgb + WARM * np.array([1.0, 0.6, -0.4]) * (4 * g * (1 - g))          # warm the mid-tones, leave black and white
    # colour patches calmed: the colour part (rgb minus luminance) blended toward its wide blur, on land only
    hland = np.asarray(Image.open(os.path.join(L.ZIN, 'map', 'heightmap.bmp')).convert('L').resize((rgb.shape[1], rgb.shape[0]), Image.BILINEAR)) >= 95
    gl = lum(rgb)[..., None]; ch = rgb - gl
    wgt = ndimage.gaussian_filter(hland.astype(np.float64), PATCH_SIGMA)[..., None]
    chb = np.stack([ndimage.gaussian_filter(ch[..., i] * hland, PATCH_SIGMA) for i in range(3)], 2) / np.maximum(wgt, 1e-3)
    rgb = np.where(hland[..., None], gl + (ch * (1 - PATCH_CALM) + chb * PATCH_CALM) * 1.15, rgb)   # and the colour lifted back a little
    # relief: Lambert shading of the smoothed heightmap at the colour map's size, on land only, relative to flat ground
    hmap = np.asarray(Image.open(os.path.join(L.ZIN, 'map', 'heightmap.bmp')).convert('L').resize((rgb.shape[1], rgb.shape[0]), Image.BILINEAR)).astype(np.float64)
    hs_src = ndimage.gaussian_filter(hmap, 1.2) * RELIEF_Z / 255.0 * rgb.shape[0] / 64.0
    gy_, gx_ = np.gradient(hs_src)
    az, alt = np.radians(RELIEF_LIGHT[0]), np.radians(RELIEF_LIGHT[1])
    lx, ly, lz = np.cos(alt) * np.sin(az), -np.cos(alt) * np.cos(az), np.sin(alt)
    shade = (-gx_ * lx - gy_ * ly + lz) / np.sqrt(gx_ ** 2 + gy_ ** 2 + 1) - lz
    landm = (hmap >= 95)[..., None]
    rgb = np.where(landm, rgb * np.clip(1 + RELIEF * shade, 0.55, 1.35)[..., None], rgb)
    rep['relief'] = dict(strength=RELIEF, z=RELIEF_Z, p5=round(float(np.percentile(shade, 5)), 3), p95=round(float(np.percentile(shade, 95)), 3))
    cm[..., :3] = np.clip(rgb, 0, 1) * 255
    write('map/terrain/colormap_rgb_cityemissivemask_a.dds', L.dds_like(cmp_, [np.rint(cm).astype(np.uint8)]))
    # 3. the shallow band in the water colour maps (the mod's own files), from the heightmap's land mask
    hm = np.asarray(Image.open(os.path.join(L.ZIN, 'map', 'heightmap.bmp')).convert('L')).astype(np.float32)
    for q in (0, 1, 2):
        p = os.path.join(L.ZIN, 'map', 'terrain', f'colormap_water_{q}.dds'); hd = L.dds_header(p)
        wm = L.dds_read_top(p).astype(np.float64)
        land = np.asarray(Image.fromarray((hm >= 95).astype(np.uint8) * 255).resize((hd['w'], hd['h']), Image.BILINEAR)) > 127
        dist = ndimage.distance_transform_edt(~land)
        band = BAND * hd['w'] / 2560.0
        f = ndimage.gaussian_filter(np.clip(1 - dist / band, 0, 1) ** 1.4 * (~land), 1.2) * (~land)   # smooth, no steps
        wm[..., :3] = np.where((~land)[..., None], wm[..., :3] * (1 - DEEPEN) + DEEP * DEEPEN, wm[..., :3])   # the open sea
        wm[..., :3] = wm[..., :3] * (1 - 0.45 * f[..., None]) + SHALLOW * 0.45 * f[..., None]
        lv = L.mips_box(np.rint(wm).astype(np.uint8), hd['mips'])
        write(f'map/terrain/colormap_water_{q}.dds', L.dds_like(p, lv))
# 4. the colour-grade tables by height
neutral, head, tail = L.tga24_read(L.GAME + r'\gfx\world\colorcorrection_neutral.tga')
hh, ww, _ = neutral.shape
x, s_, y = np.arange(ww) % 32, np.arange(ww) // 32, 31 - np.arange(hh)
ident = np.stack([np.tile((x * 255 / 31)[None, :], (hh, 1)), np.tile((y * 255 / 31)[:, None], (1, ww)), np.tile((s_ * 255 / 31)[None, :], (hh, 1))], 2) / 255.0
for name, gr in GRADES.items():
    v = ident * gr['gain']; over = v > gr['knee']
    v = np.where(over, gr['knee'] + (1 - gr['knee']) * (1 - np.exp(-(v - gr['knee']) / (1 - gr['knee']))), v)
    gy = (v * np.array([0.2126, 0.7152, 0.0722])).sum(-1, keepdims=True); v = gy + (v - gy) * gr['sat']
    v = np.clip(v * np.array(gr['warm']), 0, 1)
    write(f'gfx/world/{name}.tga', L.tga24_write(np.rint(v * 255).astype(np.uint8), head, tail))
text = open(os.path.join(L.ZIN, 'gfx', 'posteffect_volumes.txt'), encoding='utf-8').read()
for block, table in BLOCKS.items():
    pat = re.compile(r'(posteffect_values = \{\s*name = ' + block + r'\s[^}]*?lut = ")[^"]+(")')
    text, n = pat.subn(lambda m: m.group(1) + f'gfx/world/{table}.tga' + m.group(2), text); assert n == 1, (block, n)
write('gfx/posteffect_volumes.txt', text.encode('utf-8'))
# 5. the night side, by the content builder's constant patcher (the installed game's include, named constants only)
out = os.path.join(FILES, 'gfx', 'FX', 'standardfuncsgfx.fxh'); os.makedirs(os.path.dirname(out), exist_ok=True)
r = subprocess.run(['node', os.path.join(L.ZIN, 'tools', 'content', 'modules', 'shader_constants.mjs'), out, 'gfx/FX/standardfuncsgfx.fxh', *NIGHT], capture_output=True, text=True, cwd=L.ZIN)
assert r.returncode == 0, r.stderr
rep['night'] = json.loads(r.stdout)
out = os.path.join(FILES, 'gfx', 'FX', 'constants.fxh')
r = subprocess.run(['node', os.path.join(L.ZIN, 'tools', 'content', 'modules', 'shader_constants.mjs'), out, 'gfx/FX/constants.fxh', *FILL], capture_output=True, text=True, cwd=L.ZIN)
assert r.returncode == 0, r.stderr
rep['fill'] = json.loads(r.stdout)
# 6. the demilitarized outline
NL = chr(10)
write('common/defines/zin_c1_graphics.lua', ('-- Trial C1 of the map look: the outline round demilitarized states as a dull madder wash.' + NL
                                             + ''.join(f'NDefines_Graphics.NGraphics.BORDER_COLOR_DEMILITARIZED_{c} = {v}' + NL for c, v in zip('RGBA', DMZ))).encode('utf-8'))
# 7. the realms' names on the map: the game draws them with the bitmap font tahoma_60 (interface/core.gfx, gfx/fonts/hoi_mapfont4);
# a later interface file of the same name overrides it, as interface/zz_zin_textcolors.gfx does for the interface faces
TAB = chr(9)
write('interface/zz_zin_map_names.gfx', NL.join(['# The map look (K201, round 3): the names on the map in the title face of the mod.', 'bitmapfonts = {',
      TAB + 'bitmapfont = {', TAB * 2 + 'name = "tahoma_60"', TAB * 2 + 'fontfiles = { "' + MAP_FONT + '" }', TAB * 2 + 'color = 0xffffffff',
      TAB + '}', '}', '']).encode('utf-8'))
json.dump(rep, open(os.path.join(STAGE, 'c1_report.json'), 'w'), indent=1)
print(json.dumps({k: v for k, v in rep['tiles'].items()}, indent=0)[:1500]); print('night', rep['night'].get('changed')); print('staged', FILES)

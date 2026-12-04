"""T0 dye map, test terrain bitmap, and trees and town sprawl taken off (probe P3). python t0_dye.py
Everything is derived from ZIN's own map files and goes into the test overlay only.

Dye map (map/terrain/colormap_rgb_cityemissivemask_a.dds, the mod file's own header: 2560 x 1280, A8R8G8B8, one mip):
  a dye by kind of land (map/terrain.bmp), mountains toned by height, a patchwork of four field dyes by state on the
  plains, a small lightness shift per province, a darker rim along coasts, and the Dark Lands and Ember Lands regions
  dyed black wool and madder. The alpha (town glints) is the mod's current one.
The four quadrants round Parim (the capital's town marker, 3057, 1460):
  west of it the fine weave, east of it the coarse weave (terrain index 2, atlas slot 3);
  north of it the patched constant as it is (COLORMAP_OVERLAY_STRENGTH 0.9); south of it the dye is changed so that the
  picture equals strength 0.75 (see `emulate`): solved on the shader's own GetOverlay at the tile's mean grey, with the
  largest error over the tile's grey range reported.
Probe patches on the flattest ground just north of Parim, each dyed neutral grey so the tile's own colour shows:
  P1/P2 probe (terrain index 8, slot 14), and the constant check pair (indices 7 and 10, slots 12 and 13): two flat greys
  whose dyes are chosen to give the same colour at strength 0.9 and different colours at 0.75.
P3: map/trees.bmp and map/cities.bmp are set to their 'none' index and the urban terrain index (spawn_city) to plains,
  except one stand of trees and one town far from Parim, so no tree or town buffer is empty.
"""
import csv, hashlib, json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
import t0_lib as L

Image.MAX_IMAGE_PIXELS = None
PLAIN = '--plain' in sys.argv      # the fallback overlay without the patched include: the game's own strength, 0.75
S_REAL, S_EMULATED = (0.75, 0.9) if PLAIN else (0.9, 0.75)
STAGE_OUT = L.STAGE_PLAIN if PLAIN else L.STAGE
SUFFIX = '_plain' if PLAIN else ''
hexrgb = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float64)
DYE = {  # starting values (proposal 3C); luminance kept inside 0.04 to 0.6 below
    'linen': '#CEBCA6', 'meadow': '#7F8B4B', 'pale_meadow': '#A3A566', 'weld_gold': '#C3A553',
    'forest': '#5C6B3A', 'deep_forest': '#47562F', 'hill': '#9C8A5E', 'rock_low': '#6A4A33', 'rock_high': '#3B231A',
    'snow': '#EFE8DA', 'sand': '#D2B77E', 'marsh': '#6E7B55', 'woad': '#13283F', 'black_wool': '#141E25', 'madder': '#811F14',
}
FIELDS = [('meadow', 0.35), ('pale_meadow', 0.25), ('weld_gold', 0.20), ('linen', 0.20)]
LUM_MIN, LUM_MAX = 0.04, 0.6
PROVINCE_SHIFT = 0.05        # lightness, plus or minus
COAST_RIM_PX, COAST_RIM = 3, 0.80
SNOW_HEIGHT = (205, 235)     # mountains turn to undyed wool between these heights
REGION_DYE = {'region_dark_lands': ('black_wool', 0.75), 'region_ember_lands': ('madder', 0.6)}
IDX_COARSE, IDX_PROBE, IDX_DARK, IDX_LIGHT = 2, 8, 7, 10
CHECK_DARK, CHECK_LIGHT = 77, 179
LAND_KINDS = (0, 1, 3, 4, 6, 9, 13, 17)   # indices sent to the coarse slot east of Parim (snow 16 and 19 and water 15 stay)

lum = lambda rgb: float((0.2126, 0.7152, 0.0722) @ L.to_linear(np.asarray(rgb) / 255.0))


def in_band(rgb):
    """Scale a dye's linear value so its relative luminance lies in the band (5C.4)."""
    lin = L.to_linear(np.asarray(rgb) / 255.0)
    y = float((0.2126, 0.7152, 0.0722) @ lin)
    if y > LUM_MAX: lin = lin * (LUM_MAX / y)
    if y < LUM_MIN: lin = lin * (LUM_MIN / max(y, 1e-6))
    return np.clip(np.power(lin, 1 / 2.2) * 255.0, 0, 255)


dye = {k: in_band(hexrgb(v)) for k, v in DYE.items()}
M = L.ZIN + '\\map\\'
terr, t_head, t_total = L.bmp8_read(M + 'terrain.bmp')
hm = np.asarray(Image.open(M + 'heightmap.bmp')).astype(np.float32)
H, W = terr.shape
pim = np.asarray(Image.open(M + 'provinces.bmp').convert('RGB')).astype(np.uint32)
key = (pim[:, :, 0] << 16) | (pim[:, :, 1] << 8) | pim[:, :, 2]
del pim
cid, ptype = {}, {}
for r in csv.reader(open(M + 'definition.csv', encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape).astype(np.int32)
del key
maxid = int(ids.max())
is_land = np.zeros(maxid + 1, bool)
for p, t in ptype.items():
    if p <= maxid and t == 'land': is_land[p] = True
land = is_land[ids]

# per-province numbers from a hash of the id: a field dye and a lightness shift
h8 = np.array([int(hashlib.sha256(f'zin-weave-{p}'.encode()).hexdigest()[:8], 16) for p in range(maxid + 1)], np.uint64)
u1 = (h8 & np.uint64(0xffff)).astype(np.float64) / 65535.0
u2 = ((h8 >> np.uint64(16)) & np.uint64(0xffff)).astype(np.float64) / 65535.0
# the field dye goes by state (panels of several provinces); a province outside every state keeps its own draw
import re
state_of = np.zeros(maxid + 1, np.int64)
SD = os.path.join(L.ZIN, 'history', 'states')
for f in os.listdir(SD):
    if not f[:1].isdigit(): continue
    tx = open(os.path.join(SD, f), encoding='utf-8-sig').read()
    sid = int(re.search(r'\bid\s*=\s*(\d+)', tx).group(1))
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', tx).group(1).split():
        if int(p) <= maxid: state_of[int(p)] = sid
hs = np.array([int(hashlib.sha256(f'zin-weave-state-{s}'.encode()).hexdigest()[:4], 16) / 65535.0 for s in range(int(state_of.max()) + 1)])
u1 = np.where(state_of > 0, hs[state_of], u1)
edges = np.cumsum([w for _, w in FIELDS])
field_of = np.searchsorted(edges, u1, side='right').clip(0, len(FIELDS) - 1)
field_rgb = np.stack([dye[n] for n, _ in FIELDS])

rgb = np.zeros((H, W, 3), np.float32)
rgb[:] = dye['woad']
plains = (terr == 0) | (terr == 13)
rgb[plains] = field_rgb[field_of[ids[plains]]]
rgb[terr == 1] = dye['forest']; rgb[terr == 4] = dye['deep_forest']; rgb[terr == 17] = dye['hill']
rgb[terr == 3] = dye['sand']; rgb[terr == 9] = dye['marsh']
m = terr == 6
t_ = np.clip((hm[m] - 125) / (SNOW_HEIGHT[0] - 125), 0, 1)[:, None]
rock = dye['rock_low'] * (1 - t_) + dye['rock_high'] * t_
s_ = np.clip((hm[m] - SNOW_HEIGHT[0]) / (SNOW_HEIGHT[1] - SNOW_HEIGHT[0]), 0, 1)[:, None]
rgb[m] = rock * (1 - s_) + dye['snow'] * s_
rgb[(terr == 16) | (terr == 19)] = dye['snow']
rgb[~land] = dye['woad']
# regions dyed whole (the Dark Lands black wool, the Ember Lands madder)
geo = json.load(open(L.ZIN + r'\tools\content\data\geography\import\aoaz.geography.json', encoding='utf-8'))
for r in geo['regions']:
    if r['id'] not in REGION_DYE: continue
    name, amount = REGION_DYE[r['id']]
    mask = Image.new('L', (W, H), 0)
    for poly in r['polygons']: ImageDraw.Draw(mask).polygon([(x * W, y * H) for x, y in poly], fill=255)
    mk = (np.asarray(mask) > 0) & land
    rgb[mk] = rgb[mk] * (1 - amount) + dye[name] * amount
# lightness shift per province, coast rim
shift = (1 + (u2 * 2 - 1) * PROVINCE_SHIFT).astype(np.float32)
rgb[land] *= shift[ids[land]][:, None]
dist = ndimage.distance_transform_edt(land)
rim = land & (dist <= COAST_RIM_PX)
rgb[rim] *= (COAST_RIM + (1 - COAST_RIM) * (dist[rim] - 1) / COAST_RIM_PX)[:, None].astype(np.float32)
rgb = np.clip(rgb, 0, 255)


def out_lin(o, c, s):
    """The shader's result (linear) for dye o and tile c, both as stored 0..1 values."""
    return L.overlay(L.to_linear(c), L.to_linear(o), s)


def emulate(c0=0.5):
    """For every stored dye value, the value that gives at S_REAL what the value itself gives at S_EMULATED (tile grey c0)."""
    o = np.arange(256) / 255.0
    want = out_lin(o, c0, S_EMULATED)
    lo, hi = np.zeros(256), np.ones(256)
    for _ in range(40):
        mid = (lo + hi) / 2
        low = out_lin(mid, c0, S_REAL) < want
        lo, hi = np.where(low, mid, lo), np.where(low, hi, mid)
    return (lo + hi) / 2


emu = emulate()
tile = np.load(os.path.join(L.WORK, 'tile_fine.npy')) / 255.0
c_lo, c_hi = np.percentile(tile, [5, 95])
o = np.arange(256) / 255.0
err = max(float(np.abs(np.power(out_lin(emu, c, S_REAL), 0.45) - np.power(out_lin(o, c, S_EMULATED), 0.45)).max()) for c in np.linspace(c_lo, c_hi, 9)) * 255
emu_lut = np.rint(emu * 255).astype(np.float32)

x0, y0 = L.PARIM
# the half whose dye is changed: the south (0.75) under the patched constant, the north (0.9) in the fallback
half_mask = np.zeros((H, W), bool)
if PLAIN: half_mask[:y0, :] = True
else: half_mask[y0:, :] = True
ri = np.rint(rgb).astype(np.int32)
# the error on the dyes this half really holds (a strong dye cannot be pushed further than 0 or 255: it clips)
used = np.bincount(ri[half_mask & land].ravel(), minlength=256).astype(np.float64)
err_by_value = np.max([np.abs(np.power(out_lin(emu, c, S_REAL), 0.45) - np.power(out_lin(o, c, S_EMULATED), 0.45)) for c in np.linspace(c_lo, c_hi, 9)], axis=0) * 255
err_used = dict(largest=round(float(err_by_value[used > 0].max()), 2), mean=round(float((err_by_value * used).sum() / used.sum()), 2), share_over_3_levels=round(float(used[err_by_value > 3].sum() / used.sum()), 4))
rgb[half_mask] = emu_lut[ri[half_mask]]

# probe patches: the flattest land window just north of Parim, clear of the town; three rectangles side by side
# (small and close, so they stay in the picture at the nearest zoom: the camera opens on Parim and cannot be moved surely)
PW, PH, GAP = 24, 20, 3
best = None
for cy in range(y0 - 62, y0 - 16 - PH, 2):
    for cx in range(x0 - 70, x0 + 70 - (3 * PW + 2 * GAP), 2):
        win = (slice(cy, cy + PH), slice(cx, cx + 3 * PW + 2 * GAP))
        if not land[win].all(): continue
        sd = float(hm[win].std())
        if best is None or sd < best[0]: best = (sd, cx, cy)
_, px, py = best
rects = {'probe': [px, py, PW, PH], 'check_dark': [px + PW + GAP, py, PW, PH], 'check_light': [px + 2 * (PW + GAP), py, PW, PH]}


def check_dyes():
    """Dyes o1, o2 for the flat tiles c1, c2 that give one colour at strength 0.9: o1 mid-grey, o2 solved; and the gap at 0.75."""
    c1, c2 = CHECK_DARK / 255.0, CHECK_LIGHT / 255.0
    o1 = 0.62
    want = out_lin(o1, c1, 0.9)
    lo, hi = 0.0, 1.0
    for _ in range(50):
        mid = (lo + hi) / 2
        if out_lin(mid, c2, 0.9) < want: lo = mid
        else: hi = mid
    o2 = (lo + hi) / 2
    g = lambda v: float(np.power(v, 0.45)) * 255
    return o1, o2, dict(at_0_9=[round(g(out_lin(o1, c1, 0.9)), 1), round(g(out_lin(o2, c2, 0.9)), 1)], at_0_75=[round(g(out_lin(o1, c1, 0.75)), 1), round(g(out_lin(o2, c2, 0.75)), 1)])


o1, o2, check = check_dyes()
terr2 = terr.copy()
terr2[terr2 == 13] = 0
east = np.zeros((H, W), bool); east[:, x0:] = True
terr2[east & np.isin(terr2, LAND_KINDS)] = IDX_COARSE
for name, idx, grey in (('probe', IDX_PROBE, 128), ('check_dark', IDX_DARK, o1 * 255), ('check_light', IDX_LIGHT, o2 * 255)):
    rx, ry, rw, rh = rects[name]
    terr2[ry:ry + rh, rx:rx + rw] = idx
    rgb[ry - 1:ry + rh + 1, rx - 1:rx + rw + 1] = grey      # one pixel wider than the patch, for the half-size map's edge texels

# P3: trees and sprawl off, but for one stand and one town far from Parim
trees, tr_head, tr_total = L.bmp8_read(M + 'trees.bmp')
cities, ci_head, ci_total = L.bmp8_read(M + 'cities.bmp')


def far_keep(a, value, scale):
    lab, n = ndimage.label(a == value)
    cm = ndimage.center_of_mass(a == value, lab, range(1, n + 1))
    sizes = ndimage.sum(a == value, lab, range(1, n + 1))
    d = [min(abs(c[1] * scale - x0), W - abs(c[1] * scale - x0)) + abs(c[0] * scale - y0) if s >= 12 else -1 for c, s in zip(cm, sizes)]
    k = int(np.argmax(d)) + 1
    return lab == k, [round(cm[k - 1][1] * scale), round(cm[k - 1][0] * scale)], int(sizes[k - 1])


keep_t, at_t, n_t = far_keep(trees, 6, W / trees.shape[1])
trees2 = np.where(keep_t, trees, 0).astype(np.uint8)
keep_c, at_c, n_c = far_keep(cities, 15, 1)
cities2 = np.where(keep_c, cities, 0).astype(np.uint8)
terr2[keep_c & (terr == 13)] = 13

half = rgb.reshape(H // 2, 2, W // 2, 2, 3).mean((1, 3))
cur = L.dds_read_top(M + r'terrain\colormap_rgb_cityemissivemask_a.dds')
rgba = np.concatenate([np.rint(half).astype(np.uint8), cur[:, :, 3:4]], 2)
L.stage_write('map/terrain/colormap_rgb_cityemissivemask_a.dds', L.dds_like(M + r'terrain\colormap_rgb_cityemissivemask_a.dds', [rgba]), STAGE_OUT)
L.stage_write('map/terrain.bmp', L.bmp8_write(terr2, t_head, t_total), STAGE_OUT)
L.stage_write('map/trees.bmp', L.bmp8_write(trees2, tr_head, tr_total), STAGE_OUT)
L.stage_write('map/cities.bmp', L.bmp8_write(cities2, ci_head, ci_total), STAGE_OUT)
np.save(os.path.join(L.WORK, f'dye_half{SUFFIX}.npy'), rgba)
np.save(os.path.join(L.WORK, 'terrain_t0.npy'), terr2)
cx0, cy0 = (x0 - 500) // 2, (y0 - 320) // 2
Image.fromarray(rgba[cy0:cy0 + 320, cx0:cx0 + 500, :3]).resize((1000, 640), Image.NEAREST).save(os.path.join(L.WORK, f'dye_parim{SUFFIX}.png'))
Image.fromarray(rgba[:, :, :3]).resize((1280, 640), Image.BOX).save(os.path.join(L.WORK, f'dye_world{SUFFIX}.png'))
rep = dict(parim=list(L.PARIM), quadrants=dict(west='fine weave', east='coarse weave (terrain index 2, slot 3)', north='strength 0.9, emulated in the dye' if PLAIN else 'strength 0.9 (the patched constant)', south='strength 0.75 (the constant as the game has it)' if PLAIN else 'strength 0.75, emulated in the dye'), variant='plain: no patched constants.fxh' if PLAIN else 'full: constants.fxh patched to 0.9',
           emulation=dict(max_error_levels_over_tile_p5_p95=round(err, 2), on_the_dyes_in_use=err_used, tile_grey_p5_p95=[round(float(c_lo) * 255, 1), round(float(c_hi) * 255, 1)]),
           patches_map_px_xywh=rects, check=dict(dark_tile=CHECK_DARK, light_tile=CHECK_LIGHT, dye_dark=round(o1 * 255, 1), dye_light=round(o2 * 255, 1), expected_gamma_levels=check),
           dyes={k: [round(float(v)) for v in dye[k]] for k in dye}, dye_luminance={k: round(lum(dye[k]), 3) for k in dye},
           p3=dict(trees_kept_at=at_t, trees_kept_px=n_t, trees_removed_px=int((trees == 6).sum()) - n_t, town_kept_at=at_c, town_kept_px=n_c, sprawl_removed_px=int((cities == 15).sum()) - n_c),
           terrain_index_counts={int(k): int(v) for k, v in zip(*np.unique(terr2, return_counts=True))})
json.dump(rep, open(os.path.join(L.WORK, f'dye_report{SUFFIX}.json'), 'w'), indent=1)
print(json.dumps(rep, indent=1))

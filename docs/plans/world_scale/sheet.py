"""Aoaz over the Earth at four scales (worker 6, 22 November 2026; README.md beside this file). Read-only on the mod and the game install.
python sheet.py   (after measure.py and earth_fit.py; SCALE_WORK names the folder of measure.py's regions.npy, default this folder)
  ->  aoaz_world_scale.jpg beside itself: four panels, A to D, one per scale of scales.py.
Panel A lays the two maps pixel on pixel, as the game measures them: one pixel is 7.114 km on both. Panels B to D are true areas: Aoaz
keeps its own flat map, and the Earth is redrawn round it in a sinusoidal projection centred on a chosen point (true areas, true
north-south distances, true east-west distances along every parallel); each point's place on the vanilla map comes from earth_fit.json,
blending the Americas', the Europe and Africa and the Asia and Oceania fits across 20 degrees of longitude."""
import os, re, glob, json, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
from scales import SCALES, M
import earth_fit
HERE = os.path.dirname(os.path.abspath(__file__))
import sys
sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'tools', 'world'))
from current_world import world_label, holders_label  # Aoaz comes from measure.py, which reads the newest world; the caption names that terrain
WORK = os.environ.get('SCALE_WORK', HERE)
V = earth_fit.V
FIT = json.load(open(os.path.join(HERE, 'earth_fit.json')))
RF = FIT['row']['europe_africa']; CA, CB = FIT['col']['a'], FIT['col']['b']
def fit_row(R, lat):
    return R['k'] * earth_fit.PROJ[R['projection']](np.radians(lat)) + R['c'] + np.polyval(R['poly'], lat)
def row_of(lat, lon):
    """the vanilla map's row of a latitude at a longitude: the three fits blended across 20 degrees"""
    lon = (np.asarray(lon) + 180) % 360 - 180
    w_am = np.clip((-20 - lon) / 20, 0, 1); w_as = np.clip((lon - 50) / 20, 0, 1); w_eu = 1 - w_am - w_as
    F = FIT['row']
    return w_am * fit_row(F['americas'], lat) + w_eu * fit_row(F['europe_africa'], lat) + w_as * fit_row(F['asia_oceania'], lat)
KM_DEG = 111.195
FONT = lambda n: ImageFont.truetype(r'C:/Windows/Fonts/arial.ttf', n)
FONTB = lambda n: ImageFont.truetype(r'C:/Windows/Fonts/arialbd.ttf', n)
OUT_W = 1600

REGION_NAMES = {'east_lands': 'East Lands', 'cold_lands': 'Cold Lands', 'zols_mistake': 'Dead Lands', 'south_lands': 'South Lands',
                'middle_lands': 'Middle Lands', 'magical_lands': 'Magical Lands', 'west_lands': 'West Lands', 'north_lands': 'North Lands',
                'dark_lands': 'Dark Lands', 'ember_lands': 'Ember Lands', 'lands_of_the_sun': 'Lands of the Sun',
                'tritons_islands': "Triton's Isl.", 'islands_of_the_south': 'Isl. of the South', 'unowned': ''}
REGION_COL = {'east_lands': (214, 120, 40), 'cold_lands': (90, 150, 200), 'zols_mistake': (70, 70, 80), 'south_lands': (220, 180, 60),
              'middle_lands': (60, 150, 70), 'magical_lands': (150, 90, 190), 'west_lands': (40, 110, 160), 'north_lands': (110, 170, 150),
              'dark_lands': (120, 50, 50), 'ember_lands': (200, 70, 40), 'lands_of_the_sun': (240, 200, 90), 'tritons_islands': (60, 170, 190),
              'islands_of_the_south': (230, 110, 150), 'unowned': (150, 150, 150)}
EARTH_LABELS = [('Britain', 53, -2), ('France', 46.5, 2.5), ('Spain', 40, -4), ('Germany', 51, 10), ('Italy', 43, 12.5), ('Poland', 52, 19.5),
                ('Turkey', 39, 34), ('Egypt', 26, 30), ('Sahara', 23, 5), ('Arabia', 23, 46), ('India', 22, 79), ('Congo', -2, 23),
                ('Iran', 32, 54), ('Scandinavia', 63, 15), ('Russia', 57, 45), ('Kazakhstan', 48, 67), ('South Africa', -29, 24),
                ('Brazil', -10, -52), ('Atlantic', 30, -40), ('Mediterranean', 35.5, 18), ('Black Sea', 43.2, 34.5), ('Caspian', 42, 50.5)]

def row_of_lat(lat):
    p = np.radians(lat); f = earth_fit.PROJ[RF['projection']]
    return RF['k'] * f(p) + RF['c'] + np.polyval(RF['poly'], lat)
LAT_T = np.linspace(-80, 82, 16201); ROW_T = row_of_lat(LAT_T)
def lat_of_row(r):
    o = np.argsort(ROW_T); return np.interp(r, ROW_T[o], LAT_T[o])
def col_of_lon(lon): return CA + CB * lon
def lon_of_col(c): return (c - CA) / CB

def earth():
    defs, ids = earth_fit.load()
    land = np.isin(ids, [i for i, (c, t) in defs.items() if t == 'land'])
    p2o = {}
    for f in glob.glob(os.path.join(V, 'history', 'states', '*.txt')):
        t = open(f, encoding='utf-8-sig', errors='replace').read()
        om = re.search(r'\bowner\s*=\s*([A-Z0-9]{3})', t); pm = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
        if om and pm:
            for p in pm.group(1).split(): p2o[int(p)] = om.group(1)
    tags = sorted(set(p2o.values())); lut = np.zeros(ids.max() + 2, np.int32)
    for p, o in p2o.items():
        if p < len(lut): lut[p] = 1 + tags.index(o)
    own = np.where(ids >= 0, lut[np.clip(ids, 0, None)], 0) * land
    edge = np.zeros(own.shape, bool)
    edge[:, 1:] |= (own[:, 1:] != own[:, :-1]) & land[:, 1:] & land[:, :-1]
    edge[1:, :] |= (own[1:, :] != own[:-1, :]) & land[1:, :] & land[:-1, :]
    return land, edge

def aoaz():
    rmap = np.load(os.path.join(WORK, 'regions.npy')); names = json.load(open(os.path.join(WORK, 'regions.json')))
    cents = {}
    for i, n in enumerate(names, 1):
        m = rmap[::4, ::4] == i
        if m.sum() > 200 and n != 'unowned':
            yy, xx = np.nonzero(m)
            # the region's deepest point, so the label sits on its land
            dt = ndi.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1]; y, x = np.unravel_index(np.argmax(dt), dt.shape); cents[n] = (x * 4.0, y * 4.0)
    return rmap, names, cents

def colour_layer(rmap, names, ax, ay, inside):
    """RGBA of Aoaz at float pixel coordinates ax, ay (nearest), transparent outside"""
    h, w = ax.shape
    xi = np.clip(ax.astype(int), 0, rmap.shape[1] - 1); yi = np.clip(ay.astype(int), 0, rmap.shape[0] - 1)
    r = np.where(inside, rmap[yi, xi], 0)
    pal = np.array([(0, 0, 0)] + [REGION_COL.get(n, (150, 150, 150)) for n in names], np.uint8)
    rgb = pal[r]; a = (r > 0)
    return rgb, a, r

def compose(base_rgb, rgb, a, r, inside):
    out = base_rgb.astype(np.float32)
    out[a] = out[a] * 0.35 + rgb[a].astype(np.float32) * 0.65
    coast = a & ~ndi.binary_erosion(a); out[coast] = (25, 25, 25)
    regedge = np.zeros_like(a); regedge[:, 1:] |= (r[:, 1:] != r[:, :-1]) & a[:, 1:] & a[:, :-1]; regedge[1:] |= (r[1:] != r[:-1]) & a[1:] & a[:-1]
    out[regedge] = out[regedge] * 0.4 + 255 * 0.6
    fr = inside & ~ndi.binary_erosion(inside, iterations=2); out[fr] = (200, 30, 30)
    return out.astype(np.uint8)

def base_colours(land, edge, vr, vc):
    H, W = land.shape
    ri = np.clip(np.round(vr).astype(int), 0, H - 1); ci = np.mod(np.round(vc).astype(int), W)
    valid = (vr >= 0) & (vr < H)
    l = land[ri, ci] & valid; e = edge[ri, ci] & valid
    out = np.zeros(vr.shape + (3,), np.uint8); out[:] = (236, 242, 246); out[~valid] = (255, 255, 255)
    out[l] = (214, 208, 194); out[e] = (150, 142, 128)
    lc = l & ~ndi.binary_erosion(l); out[lc] = (120, 116, 108)
    return out

def scale_bar(d, x, y, px_per_km, km, note, f):
    L = px_per_km * km
    d.rectangle([x, y, x + L, y + 7], fill=(30, 30, 30)); d.rectangle([x + L / 2, y, x + L, y + 7], fill=(255, 255, 255), outline=(30, 30, 30))
    d.text((x, y + 10), '0', fill=(30, 30, 30), font=f); d.text((x + L - 30, y + 10), f'{km:,} km', fill=(30, 30, 30), font=f)
    d.text((x, y - 20), note, fill=(30, 30, 30), font=f)

def panel_engine(land, edge, rmap, names, cents, s):
    W0, H0 = land.shape[1], land.shape[0]; AW, AH = rmap.shape[1], rmap.shape[0]
    z = OUT_W / W0; ch = int(round(max(H0, AH) * z)); cw = OUT_W
    yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32)
    vc = xx / z; vr = yy / z - (max(H0, AH) - H0) / 2
    base = base_colours(land, edge, vr, vc)
    ax = xx / z - (W0 - AW) / 2; ay = yy / z - (max(H0, AH) - AH) / 2
    inside = (ax >= 0) & (ax < AW) & (ay >= 0) & (ay < AH)
    rgb, a, r = colour_layer(rmap, names, ax, ay, inside)
    im = Image.fromarray(compose(base, rgb, a, r, inside)); d = ImageDraw.Draw(im)
    for n, (x, y) in cents.items():
        px, py = (x + (W0 - AW) / 2) * z, (y + (max(H0, AH) - AH) / 2) * z
        d.text((px, py), REGION_NAMES[n], fill=(10, 10, 10), font=FONTB(13), anchor='mm', stroke_width=2, stroke_fill=(255, 255, 255))
    d.rectangle([540, ch - 66, 580 + z / s * 5000, ch - 8], fill=(255, 255, 255))
    scale_bar(d, 550, ch - 40, z / s, 5000, 'one pixel = 7.114 km on both maps', FONT(13))
    return im

def panel_true(land, edge, rmap, names, cents, s, lat0, lon0, margin=0.22):
    AW, AH = rmap.shape[1], rmap.shape[0]
    # output pixels are Aoaz's own map, with a margin of Earth round it
    mx, my = margin * AW, margin * AH
    z = OUT_W / (AW + 2 * mx); ch = int(round((AH + 2 * my) * z))
    yy, xx = np.mgrid[0:ch, 0:OUT_W].astype(np.float64)
    ax = xx / z - mx; ay = yy / z - my
    lat = lat0 - (ay - AH / 2) * s / KM_DEG
    ok = np.abs(lat) < 80
    coslat = np.cos(np.radians(np.clip(lat, -89, 89)))
    lon = lon0 + (ax - AW / 2) * s / (KM_DEG * coslat)
    ok &= np.abs(lon - lon0) < 180
    vr = np.where(ok, row_of(lat, lon), -1e6); vc = col_of_lon((lon + 180) % 360 - 180)
    base = base_colours(land, edge, vr, vc)
    base[~ok] = (255, 255, 255)
    # parallels every 15 degrees, the equator stronger
    for la in range(-75, 90, 15):
        line = ok & (np.abs(lat - la) < (0.5 if la == 0 else 0.25) * s / KM_DEG * 1.5 / z)
        base[line] = (170, 190, 205) if la else (120, 150, 180)
    inside = (ax >= 0) & (ax < AW) & (ay >= 0) & (ay < AH)
    rgb, a, r = colour_layer(rmap, names, ax, ay, inside)
    im = Image.fromarray(compose(base, rgb, a, r, inside)); d = ImageDraw.Draw(im)
    def to_px(la, lo):
        dl = (lo - lon0 + 180) % 360 - 180
        return (AW / 2 + dl * KM_DEG * math.cos(math.radians(la)) / s + mx) * z, (AH / 2 + (lat0 - la) * KM_DEG / s + my) * z
    for la in range(-75, 90, 15):
        x, y = to_px(la, lon0)
        if 10 < y < ch - 10: d.text((4, y - 14), 'equator' if la == 0 else f'{abs(la)}° {"N" if la > 0 else "S"}', fill=(90, 120, 150), font=FONT(11))
    for n, la, lo in EARTH_LABELS:
        x, y = to_px(la, lo)
        if 20 < x < OUT_W - 20 and 20 < y < ch - 20:
            axp, ayp = int(x / z - mx), int(y / z - my)
            if 0 <= axp < AW and 0 <= ayp < AH and rmap[ayp, axp] > 0: continue   # under Aoaz's land
            d.text((x, y), n, fill=(90, 84, 72), font=FONT(12), anchor='mm', stroke_width=2, stroke_fill=(245, 245, 240))
    for n, (x, y) in cents.items():
        d.text(((x + mx) * z, (y + my) * z), REGION_NAMES[n], fill=(10, 10, 10), font=FONTB(13), anchor='mm', stroke_width=2, stroke_fill=(255, 255, 255))
    ppk = z / s
    km = 1000 if ppk * 1000 < 400 else 500
    d.rectangle([20, ch - 66, 60 + ppk * km, ch - 8], fill=(255, 255, 255))
    scale_bar(d, 30, ch - 40, ppk, km, 'true distance in any direction', FONT(13))
    return im

def header(im, title, lines):
    hh = 30 + 20 * len(lines)
    out = Image.new('RGB', (im.width, im.height + hh), (250, 248, 242)); out.paste(im, (0, hh)); d = ImageDraw.Draw(out)
    d.text((14, 8), title, fill=(20, 20, 20), font=FONTB(18))
    for i, ln in enumerate(lines): d.text((14, 32 + 20 * i), ln, fill=(50, 50, 50), font=FONT(14))
    return out

def main():
    land, edge = earth(); rmap, names, cents = aoaz()
    W, H = M['frame_px']; panels = []
    PLACE = {'B': (48, 15), 'C': (48, 15), 'D': (25, 5)}
    for k, n, s, why in SCALES:
        fr = f'frame {W * s:,.0f} x {H * s:,.0f} km, land {M["land_px"] * s * s / 1e6:,.1f} million km² (the Earth\'s land: 149 million)'
        if k == 'A':
            im = panel_engine(land, edge, rmap, names, cents, s)
            lines = [f'{s:.3f} km a pixel: {why}.', fr + '.',
                     'Laid pixel on pixel as the game measures both maps. The vanilla Earth is stretched toward the poles (Europe and Russia',
                     'look larger than they are), so at this scale Aoaz is in truth larger still: its land alone is nearly twice all the Earth\'s.']
        else:
            la0, lo0 = PLACE[k]
            im = panel_true(land, edge, rmap, names, cents, s, la0, lo0)
            lines = [f'{s:.2f} km a pixel: {why}.', fr + '.',
                     f'True areas: Aoaz as drawn, its centre on {la0}° N {lo0}° E; the Earth round it in true scale (sinusoidal), so the lands far',
                     'east and west of the centre lean outward; the red frame is the edge of the game map.']
        panels.append(header(im, f'{k}. {n}', lines))
    tot = Image.new('RGB', (OUT_W, sum(p.height for p in panels) + 12 * (len(panels) - 1) + 60), (255, 255, 255))
    d = ImageDraw.Draw(tot); d.text((14, 8), 'How big is Aoaz? The game map of Aoaz over the Earth at four scales (base: the installed Hearts of Iron IV map)', fill=(0, 0, 0), font=FONTB(20))
    d.text((14, 36), f'Terrain of Aoaz: {world_label()}  |  Realms: {holders_label()}', fill=(50, 50, 50), font=FONT(15))
    y = 60
    for p in panels: tot.paste(p, (0, y)); y += p.height + 12
    tot.save(os.path.join(HERE, 'aoaz_world_scale.jpg'), quality=90)
    for (k, *_), p in zip(SCALES, panels): p.save(os.path.join(WORK, f'panel_{k}.png'))
    print(tot.size)

if __name__ == '__main__':
    main()

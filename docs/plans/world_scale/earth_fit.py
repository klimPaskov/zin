"""Fit the installed vanilla HOI4 map's projection from 30 named victory-point cities of known latitude and longitude (worker 6,
22 November 2026). Read-only on the game install; writes earth_fit.json beside itself.
Columns: col = a + b * lon (with the wrap). Rows: the best of equirectangular, Mercator, Miller and Gall stereographic, each with a fitted
scale and offset, then a quadratic correction in latitude for what is left; the Old World and the Americas are fitted apart, because the vanilla
map draws the Americas about 200 rows north of the Old World's fit."""
import os, json, math
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
V = r'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV'
CITIES = {  # vanilla province id: (name, lat, lon)
    11805: ('Lisbon', 38.72, -9.14), 9904: ('Rome', 41.90, 12.50), 6115: ('Oslo', 59.91, 10.75), 6103: ('London', 51.51, -0.13),
    6380: ('Moscow', 55.76, 37.62), 3134: ('Murmansk', 68.97, 33.08), 7011: ('Cairo', 30.04, 31.24), 12299: ('Singapore', 1.29, 103.85),
    1182: ('Tokyo', 35.68, 139.69), 10265: ('Manila', 14.60, 120.98), 12406: ('Sydney', -33.87, 151.21), 1814: ('Wellington', -41.29, 174.78),
    1349: ('Bombay', 19.08, 72.88), 4245: ('Calcutta', 22.57, 88.36), 13091: ('Anchorage', 61.22, -149.90), 1965: ('Mexico City', 19.43, -99.13),
    12798: ('Quito', -0.18, -78.47), 12997: ('Lima', -12.05, -77.04), 10362: ('Montevideo', -34.90, -56.16), 12364: ('Buenos Aires', -34.60, -58.38),
    12589: ('Cape Town', -33.92, 18.42), 4948: ('Dakar', 14.72, -17.47), 4180: ('Honolulu', 21.31, -157.86), 5187: ('Hobart', -42.88, 147.33),
    12674: ('Reykjavik', 64.15, -21.94), 1939: ('Nairobi', -1.29, 36.82), 12683: ('Magadan', 59.56, 150.80), 5215: ('Punta Arenas', -53.16, -70.91),
    13300: ('Ushuaia', -54.80, -68.30), 7381: ('Batavia', -6.21, 106.85)}

def load():
    defs = {}
    for ln in open(os.path.join(V, 'map', 'definition.csv'), encoding='utf-8', errors='replace'):
        f = ln.rstrip('\r\n').split(';')
        if len(f) >= 8 and f[0].isdigit(): defs[int(f[0])] = ((int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3]), f[4])
    prov = np.asarray(Image.open(os.path.join(V, 'map', 'provinces.bmp')).convert('RGB')).astype(np.int32)
    key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
    c2i = {c: i for i, (c, t) in defs.items()}
    uk, inv = np.unique(key, return_inverse=True)
    return defs, np.array([c2i.get(int(k), -1) for k in uk], np.int32)[inv].reshape(key.shape)

PROJ = {'equirectangular': lambda p: p, 'mercator': lambda p: np.log(np.tan(np.pi / 4 + p / 2)),
        'miller': lambda p: 1.25 * np.log(np.tan(np.pi / 4 + 0.4 * p)), 'gall': lambda p: (1 + np.sqrt(2) / 2) * np.tan(p / 2)}

def fit(ids):
    H, W = ids.shape
    pts = []
    for pid, (n, la, lo) in CITIES.items():
        yy, xx = np.nonzero(ids == pid)
        if len(yy): pts.append((n, la, lo, xx.mean(), yy.mean()))
    la = np.array([p[1] for p in pts]); lo = np.array([p[2] for p in pts]); cx = np.array([p[3] for p in pts]); cy = np.array([p[4] for p in pts])
    # columns: unwrap against the first guess of W / 360 px per degree
    b0 = W / 360.0; a0 = np.median(cx - b0 * lo)
    lo_u = lo + 360 * np.round(((cx - a0) / b0 - lo) / 360)
    b, a = np.polyfit(lo_u, cx, 1)
    rows = {}
    # the vanilla map draws the Americas about 200 rows north of the Old World's fit: the two are fitted apart
    for part, sel in (('europe_africa', (lo > -30) & (lo < 60)), ('asia_oceania', lo >= 60), ('americas', lo <= -30)):
        best = None
        for name, f in PROJ.items():
            X = f(np.radians(la[sel])); k, c = np.polyfit(X, cy[sel], 1); r = cy[sel] - (k * X + c)
            if best is None or np.abs(r).max() < best[3]: best = (name, k, c, np.abs(r).max())
        name, k, c, _ = best
        X = PROJ[name](np.radians(la[sel])); res = cy[sel] - (k * X + c)
        corr = np.polyfit(la[sel], res, 2)
        resid = cy[sel] - (k * X + c + np.polyval(corr, la[sel]))
        rows[part] = dict(projection=name, k=float(k), c=float(c), poly=[float(v) for v in corr], row_resid_px=float(np.abs(resid).max()), cities=int(sel.sum()))
    return dict(W=W, H=H, col=dict(a=float(a), b=float(b), col_resid_px=float(np.abs(cx - (a + b * lo_u)).max())), row=rows,
                cities=[dict(name=p[0], lat=p[1], lon=p[2], col=round(p[3], 1), row=round(p[4], 1)) for p in pts])

if __name__ == '__main__':
    defs, ids = load()
    r = fit(ids)
    json.dump(r, open(os.path.join(HERE, 'earth_fit.json'), 'w'), indent=1)
    print(json.dumps({k: v for k, v in r.items() if k != 'cities'}, indent=1))

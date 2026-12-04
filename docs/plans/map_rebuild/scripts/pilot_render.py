"""Pictures for the pilot: relief shading of a heightmap, rivers, realm colours (roster v2 holders), state lines (dark) and province
lines (faint). render(box, ids, heights, holder_of_state, province_state, rivers, scale) returns a PIL image."""
import hashlib, colorsys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

def hillshade(h, az=315, alt=45, z=3.0):
    h = ndimage.gaussian_filter(h.astype(np.float32), 0.8)
    gy, gx = np.gradient(h * z)
    slope = np.pi / 2 - np.arctan(np.hypot(gx, gy))
    aspect = np.arctan2(-gx, gy)
    a, al = np.radians(az), np.radians(alt)
    s = np.sin(al) * np.sin(slope) + np.cos(al) * np.cos(slope) * np.cos(a - aspect)
    return np.clip(s, 0, 1)

def realm_colour(key):
    if key in (None, 'wild'): return (0.80, 0.78, 0.70)
    d = hashlib.md5(key.encode()).digest()
    hue = d[0] / 255.0; sat = 0.35 + d[1] / 255.0 * 0.3; val = 0.72 + d[2] / 255.0 * 0.2
    return colorsys.hsv_to_rgb(hue, sat, val)

def render(box, ids, heights, land, state_of_province, holder_of_state, rivers=None, scale=2, labels=None, title=None):
    x0, y0, x1, y1 = box
    sl = (slice(y0, y1), slice(x0, x1))
    idb, hb, lb = ids[sl], heights[sl].astype(np.float32), land[sl]
    shade = hillshade(hb)
    st = np.vectorize(lambda p: state_of_province.get(int(p), -1))(idb) if idb.size else idb
    img = np.zeros(idb.shape + (3,), np.float32)
    keys = {}
    for s in np.unique(st):
        k = holder_of_state.get(int(s)); keys[int(s)] = k
        img[st == s] = realm_colour(k)
    light = 0.55 + 0.6 * shade[..., None]
    img = img * light
    sea = ~lb
    img[sea] = np.array([0.36, 0.47, 0.60]) * (0.85 + 0.15 * shade[sea][..., None])
    # province lines faint, state lines dark, realm lines darker
    pe = np.zeros_like(lb); pe[:, 1:] |= idb[:, 1:] != idb[:, :-1]; pe[1:, :] |= idb[1:, :] != idb[:-1, :]
    se = np.zeros_like(lb); se[:, 1:] |= st[:, 1:] != st[:, :-1]; se[1:, :] |= st[1:, :] != st[:-1, :]
    hk = np.vectorize(lambda s: hash(keys.get(int(s))))(st)
    re = np.zeros_like(lb); re[:, 1:] |= hk[:, 1:] != hk[:, :-1]; re[1:, :] |= hk[1:, :] != hk[:-1, :]
    img[pe & lb] *= 0.82
    img[se & lb] *= 0.45
    img[re & lb] = [0.08, 0.06, 0.05]
    if rivers is not None:
        rv = rivers[sl]
        rmask = rv < 254
        img[rmask & lb] = [0.20, 0.42, 0.85]
    out = Image.fromarray(np.clip(img * 255, 0, 255).astype(np.uint8)).resize(((x1 - x0) * scale, (y1 - y0) * scale), Image.NEAREST)
    if labels or title:
        d = ImageDraw.Draw(out)
        try: f = ImageFont.truetype('arial.ttf', 13); ft = ImageFont.truetype('arialbd.ttf', 18)
        except Exception: f = ft = ImageFont.load_default()
        for (lx, ly, text) in labels or []:
            px, py = (lx - x0) * scale, (ly - y0) * scale
            d.text((px + 1, py + 1), text, fill=(255, 255, 255), font=f, anchor='mm'); d.text((px, py), text, fill=(20, 20, 20), font=f, anchor='mm')
        if title:
            d.rectangle((0, 0, out.width, 26), fill=(245, 240, 228)); d.text((8, 4), title, fill=(20, 20, 20), font=ft)
    return out

def realm_labels(box, ids, state_of_province, holder_of_state, min_px=250):
    x0, y0, x1, y1 = box
    idb = ids[y0:y1, x0:x1]
    st = np.vectorize(lambda p: state_of_province.get(int(p), -1))(idb)
    hk = {}
    for s in np.unique(st):
        k = holder_of_state.get(int(s))
        if k is None: continue
        hk.setdefault(k, []).append(int(s))
    out = []
    for k, ss in hk.items():
        m = np.isin(st, ss)
        lab, n = ndimage.label(m)
        if n == 0: continue
        sizes = ndimage.sum(m, lab, range(1, n + 1)); i = int(np.argmax(sizes)) + 1
        if sizes[i - 1] < min_px: continue
        dt = ndimage.distance_transform_edt(lab == i); yy, xx = np.unravel_index(np.argmax(dt), dt.shape)
        out.append((x0 + xx, y0 + yy, k.replace('_', ' ')))
    return out

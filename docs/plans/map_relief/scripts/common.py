"""Shared helpers for the relief and climate prototype (docs/plans/map_relief/).

Reads the mod's live map files read-only and caches arrays in the scratch folder (default C:\\zmap\\relief, override with
ZMAP_RELIEF). Nothing here writes into the repository except pictures saved by save_jpeg into docs/plans/map_relief/pictures.
"""
import glob, json, os, re, struct
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
MOD = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
VAN = r'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV'
SCR = os.environ.get('ZMAP_RELIEF', r'C:\zmap\relief')
PIC = os.path.join(HERE, '..', 'pictures')
SEA = 95
os.makedirs(SCR, exist_ok=True)


# ------------------------------------------------------------------ BMP io (keeps the original header and palette)
def read_bmp(path):
    b = open(path, 'rb').read()
    off = struct.unpack_from('<I', b, 10)[0]; w, h = struct.unpack_from('<ii', b, 18); bpp = struct.unpack_from('<H', b, 28)[0]
    stride = ((w * bpp // 8) + 3) & ~3
    raw = np.frombuffer(b, np.uint8, abs(h) * stride, off).reshape(abs(h), stride)
    a = raw[:, :w * 3].reshape(abs(h), w, 3) if bpp == 24 else raw[:, :w]
    return (b, off, w, h, stride, bpp), (a[::-1] if h > 0 else a).copy()


def write_bmp(hdr, path, arr):
    b, off, w, h, stride, bpp = hdr
    rows = arr[::-1] if h > 0 else arr
    buf = np.zeros((abs(h), stride), np.uint8)
    buf[:, :w * (bpp // 8)] = rows.reshape(abs(h), -1)
    out = bytearray(b); out[off:off + abs(h) * stride] = buf.tobytes()
    open(path, 'wb').write(bytes(out))


# ------------------------------------------------------------------ map loading
def _defs(path):
    d = {}
    for line in open(path, encoding='utf8', errors='replace'):
        f = line.strip().split(';')
        if len(f) < 8 or not f[0].isdigit():
            continue
        d[int(f[0])] = ((int(f[1]) << 16) | (int(f[2]) << 8) | int(f[3]), f[4], f[6], f[5])
    return d


def _ids(prov_rgb, defs):
    p = prov_rgb.astype(np.int64)
    key = (p[..., 0] << 16) | (p[..., 1] << 8) | p[..., 2]
    keys = np.array([v[0] for v in defs.values()]); ids = np.array(list(defs))
    o = np.argsort(keys); ix = np.clip(np.searchsorted(keys[o], key.ravel()), 0, len(o) - 1)
    return ids[o][ix].reshape(key.shape).astype(np.int32)


def load_zin(refresh=False):
    """H (uint8), P (province id), K (0 ?,1 land,2 sea,3 lake), O (owner tag index), G (region index), SR (strategic region id), T (terrain.bmp index), meta."""
    cache = os.path.join(SCR, 'zin_cache.npz'); mpath = os.path.join(SCR, 'zin_meta.json')
    if os.path.exists(cache) and not refresh:
        a = np.load(cache); return {k: a[k] for k in a.files}, json.load(open(mpath))
    H = np.array(Image.open(os.path.join(MOD, 'map', 'heightmap.bmp')))
    T = np.array(Image.open(os.path.join(MOD, 'map', 'terrain.bmp')))
    defs = _defs(os.path.join(MOD, 'map', 'definition.csv'))
    P = _ids(np.array(Image.open(os.path.join(MOD, 'map', 'provinces.bmp')).convert('RGB')), defs)
    maxid = max(defs) + 1
    kind = np.zeros(maxid, np.uint8); terr = [''] * maxid
    for k, v in defs.items():
        kind[k] = {'land': 1, 'sea': 2, 'lake': 3}.get(v[1], 0); terr[k] = v[2]
    K = kind[P]
    owner = {}; p2s = np.zeros(maxid, np.int32)
    for fn in glob.glob(os.path.join(MOD, 'history', 'states', '*.txt')):
        s = open(fn, encoding='utf-8-sig', errors='replace').read()
        sid = int(re.search(r'\bid\s*=\s*(\d+)', s).group(1)); o = re.search(r'\bowner\s*=\s*(\w+)', s)
        pr = re.search(r'provinces\s*=\s*\{([^}]*)\}', s)
        for q in (pr.group(1).split() if pr else []):
            p2s[int(q)] = sid; owner[int(q)] = o.group(1) if o else ''
    roster = json.load(open(os.path.join(MOD, 'tools', 'content', 'data', 'world', 'roster.json'), encoding='utf8'))
    tag2reg = {r['tag']: r['region'] for r in roster['realms'] if r.get('tag')}
    tags = sorted({t for t in owner.values() if t}); regs = sorted(set(tag2reg.values()))
    p2o = np.zeros(maxid, np.int32); p2g = np.zeros(maxid, np.int32)
    for p, t in owner.items():
        if t:
            p2o[p] = tags.index(t) + 1; p2g[p] = regs.index(tag2reg[t]) + 1 if t in tag2reg else 0
    p2sr = np.zeros(maxid, np.int32); srnames = {}
    for fn in glob.glob(os.path.join(MOD, 'map', 'strategicregions', '*.txt')):
        s = open(fn, encoding='utf-8-sig', errors='replace').read()
        sid = int(re.search(r'\bid\s*=\s*(\d+)', s).group(1)); pr = re.search(r'provinces\s*=\s*\{([^}]*)\}', s)
        srnames[sid] = os.path.basename(fn)
        for q in (pr.group(1).split() if pr else []):
            if int(q) < maxid: p2sr[int(q)] = sid
    O = p2o[P]; G = p2g[P]; O[K != 1] = 0; G[K != 1] = 0
    arr = dict(H=H, T=T, P=P, K=K, O=O, G=G, SR=p2sr[P])
    meta = dict(tags=tags, regs=regs, terr=terr, srfiles={str(k): v for k, v in srnames.items()}, p2s=p2s.tolist())
    np.savez_compressed(cache, **arr); json.dump(meta, open(mpath, 'w'))
    return arr, meta


def load_vanilla(refresh=False):
    cache = os.path.join(SCR, 'van_cache.npz'); mpath = os.path.join(SCR, 'van_meta.json')
    if os.path.exists(cache) and not refresh:
        a = np.load(cache); return {k: a[k] for k in a.files}, json.load(open(mpath))
    H = np.array(Image.open(os.path.join(VAN, 'map', 'heightmap.bmp')).convert('L'))
    defs = _defs(os.path.join(VAN, 'map', 'definition.csv'))
    P = _ids(np.array(Image.open(os.path.join(VAN, 'map', 'provinces.bmp')).convert('RGB')), defs)
    maxid = max(defs) + 1
    kind = np.zeros(maxid, np.uint8); terr = [''] * maxid
    for k, v in defs.items():
        kind[k] = {'land': 1, 'sea': 2, 'lake': 3}.get(v[1], 0); terr[k] = v[2]
    arr = dict(H=H, P=P, K=kind[P])
    meta = dict(terr=terr)
    np.savez_compressed(cache, **arr); json.dump(meta, open(mpath, 'w'))
    return arr, meta


def region_index(meta, name):
    return meta['regs'].index(name) + 1


def tag_index(meta, tag):
    return meta['tags'].index(tag) + 1


# ------------------------------------------------------------------ fields
def edt_wrap(mask_true_is_target, pad=600):
    """Distance (px) from every pixel to the nearest True pixel, wrapping in x (the map rolls east-west)."""
    m = np.concatenate([mask_true_is_target[:, -pad:], mask_true_is_target, mask_true_is_target[:, :pad]], 1)
    d = ndi.distance_transform_edt(~m)
    return d[:, pad:-pad].astype(np.float32)


def gblur(a, s):
    return ndi.gaussian_filter(a.astype(np.float32), s, mode=('nearest', 'wrap'))


def spectral_noise(shape, wavelength, rng, aniso=None):
    """Band-limited Gaussian noise, periodic in both axes (so the east and west edges meet), unit std."""
    ny, nx = shape
    w = rng.standard_normal(shape).astype(np.float32)
    F = np.fft.rfft2(w)
    ky = np.fft.fftfreq(ny)[:, None]; kx = np.fft.rfftfreq(nx)[None, :]
    k = np.sqrt(kx * kx + ky * ky)
    k0 = 1.0 / wavelength
    filt = np.exp(-0.5 * (np.log(np.maximum(k, 1e-9) / k0) / 0.45) ** 2)
    filt[0, 0] = 0
    n = np.fft.irfft2(F * filt, s=shape).astype(np.float32)
    return n / (n.std() + 1e-9)


def fbm(shape, wavelengths, weights, rng):
    out = np.zeros(shape, np.float32)
    for wl, wt in zip(wavelengths, weights):
        out += wt * spectral_noise(shape, wl, rng)
    return out


def ridged(shape, wavelengths, weights, rng, sharp=2.0):
    """Ridged multifractal-like field in 0..1: sharp crests where band noise crosses zero."""
    out = np.zeros(shape, np.float32); tot = 0
    for wl, wt in zip(wavelengths, weights):
        n = spectral_noise(shape, wl, rng)
        out += wt * (1.0 - np.minimum(np.abs(n) / 1.6, 1.0)) ** sharp; tot += wt
    return out / tot


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def slope_of(H, s=2.0):
    Hs = gblur(H, s); gy, gx = np.gradient(Hs)
    return np.hypot(gx, gy)


# ------------------------------------------------------------------ pictures
def hillshade(H, az=315, alt=40, z=3.0):
    gy, gx = np.gradient(H.astype(np.float32) * z)
    a = np.radians(az); e = np.radians(alt)
    sl = np.arctan(np.hypot(gx, gy)); asp = np.arctan2(-gx, gy)
    return np.clip(np.sin(e) * np.cos(sl) + np.cos(e) * np.sin(sl) * np.cos(a - asp), 0, 1)


def shade_rgb(H, land, z=3.0):
    hs = hillshade(H, z=z)
    t = np.clip((H.astype(np.float32) - SEA) / 150, 0, 1)
    landc = np.stack([0.45 + 0.4 * t, 0.55 + 0.2 * t, 0.35 + 0.25 * t], -1)
    sea = np.array([0.55, 0.68, 0.80], np.float32)
    rgb = np.where(land[..., None], landc * (0.35 + 0.75 * hs[..., None]), sea)
    return np.clip(rgb, 0, 1).astype(np.float32)


def edges(A):
    e = np.zeros(A.shape, bool); e[:, 1:] |= A[:, 1:] != A[:, :-1]; e[1:, :] |= A[1:, :] != A[:-1, :]
    return e


def font(size):
    try:
        return ImageFont.truetype('arial.ttf', size)
    except Exception:
        return ImageFont.load_default()


def save_jpeg(img, name, maxw=2560, limit=590_000):
    """Save a PIL image or float RGB array as a JPEG under limit bytes in pictures/."""
    if not isinstance(img, Image.Image):
        img = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8))
    if img.width > maxw:
        img = img.resize((maxw, round(img.height * maxw / img.width)), Image.LANCZOS)
    os.makedirs(PIC, exist_ok=True); p = os.path.join(PIC, name); q = 86
    while True:
        img.save(p, quality=q, optimize=True)
        if os.path.getsize(p) < limit or q < 35:
            break
        q -= 6
    if os.path.getsize(p) >= limit:
        img = img.resize((img.width * 3 // 4, img.height * 3 // 4), Image.LANCZOS); img.save(p, quality=70, optimize=True)
    print('picture', name, img.size, os.path.getsize(p) // 1024, 'KB')
    return p


def label(img, items, size=None):
    d = ImageDraw.Draw(img); f = font(size or max(14, img.width // 90))
    for x, y, t in items:
        d.text((x + 1, y + 1), t, fill=(0, 0, 0), font=f); d.text((x, y), t, fill=(255, 255, 255), font=f)
    return img

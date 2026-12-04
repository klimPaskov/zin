"""The relief colour map of a candidate (section R, variation V9; lead's answer: the colour map is map data the generator derives).

python relief_colormap.py E4                      -> SCR/colormap_E4.dds (V9: clean and bake), and SCR/colormap_E4.json
python relief_colormap.py E4B --no-clean --ink E4  -> V7: the present colour map, bake, and the generated ink stamps placed
                                                      by ink_stamps.py on the E4 heightmap (shapes the same as E4B's)

Input: the edge band's colour map (SCR/edge_TAG/files/map/terrain/colormap_rgb_cityemissivemask_a.dds, else the mod's), whose
colours come from the terrain sources and the generated terrain art; the candidate's heightmap (SCR/heightmap_candidate_TAG.bmp,
the edge band already in it). Two steps, colours untouched:
1. Today's relief is painted into the colour map as light and shade; it is divided out: each pixel's luminance is replaced by
   its broad luminance over land only (Gaussian sigma CLEAN_SIGMA half-size px, about 40 map px across), so climate, vegetation and coast
   colours stay and today's ridges go.
2. The candidate's own hill shading (light from the north-west, 315 degrees, 35 degrees high, height factor HS_Z) is multiplied
   in with strength BAKE, normalised so flat ground keeps its brightness.
3. (--ink TAG2) the generated ink stamps (ink_stamps.py) composited at map resolution, shrunk to the colour map's half size
   (alpha averaged, colour weighted by alpha) and laid over the colour with strength INK_K.
The alpha channel (city lights mask) is kept; the first and last columns stay identical (the map wraps).
Format kept: uncompressed BGRA, 128-byte header, half size (2560 x 1280).
"""
import hashlib, json, os, struct, sys
import numpy as np
from scipy import ndimage as ndi
from common import SCR, MOD, SEA, read_bmp

TAG = sys.argv[1] if len(sys.argv) > 1 else 'E4'
CLEAN_SIGMA, BAKE, HS_Z, AZ, ALT, INK_K = 10.0, 0.45, 0.25, 315.0, 35.0, 0.95
ARGS = sys.argv[2:]
CLEAN = '--no-clean' not in ARGS
INK = ARGS[ARGS.index('--ink') + 1] if '--ink' in ARGS else None


def hillshade(h):
    g = ndi.gaussian_filter(h, 1.2, mode=('nearest', 'wrap'))
    gy = np.gradient(g, axis=0); gx = (np.roll(g, -1, 1) - np.roll(g, 1, 1)) / 2
    a, e = np.radians(AZ), np.radians(ALT); sl = np.arctan(HS_Z * np.hypot(gx, gy)); asp = np.arctan2(-gx, gy)
    return np.clip(np.sin(e) * np.cos(sl) + np.cos(e) * np.sin(sl) * np.cos(a - asp), 0, 1)


def main():
    src = os.path.join(SCR, f'edge_{TAG}', 'files', 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
    if not os.path.exists(src): src = os.path.join(MOD, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
    raw = open(src, 'rb').read(); hh, ww = struct.unpack_from('<II', raw, 12)
    img = np.frombuffer(raw, np.uint8, hh * ww * 4, 128).reshape(hh, ww, 4).astype(np.float32).copy()
    bgr = img[..., :3] / 255
    _, H = read_bmp(os.path.join(SCR, f'heightmap_candidate_{TAG}.bmp')); H = H.astype(np.float32)
    land = (H > SEA).reshape(hh, H.shape[0] // hh, ww, H.shape[1] // ww).mean((1, 3)) > 0.5
    lum = bgr.mean(-1); m = land.astype(np.float32); f = lambda x: ndi.gaussian_filter(x, CLEAN_SIGMA, mode=('nearest', 'wrap'))
    broad = f(lum * m) / np.maximum(f(m), 1e-3)                 # land-only broad luminance: no sea halo along the coasts
    if CLEAN: bgr = np.where(land[..., None], np.clip(bgr * (broad / np.maximum(lum, 0.02))[..., None], 0, 1), bgr)
    hs = hillshade(H).reshape(hh, H.shape[0] // hh, ww, H.shape[1] // ww).mean((1, 3))
    flat = np.sin(np.radians(ALT))
    bgr = np.clip(bgr * (1 - BAKE + BAKE * np.clip(hs / flat, 0, 1.6))[..., None], 0, 1)
    ink = None
    if INK:
        import ink_stamps as IS
        Hi = read_bmp(os.path.join(SCR, f'heightmap_candidate_{INK}.bmp'))[1].astype(np.float32)
        rgb, a, ink = IS.place(Hi)
        a2 = a.reshape(hh, 2, ww, 2).mean((1, 3)); c2 = (rgb * a[..., None]).reshape(hh, 2, ww, 2, 3).sum((1, 3)) / np.maximum(a.reshape(hh, 2, ww, 2).sum((1, 3)), 1e-6)[..., None]
        k = (INK_K * a2)[..., None]; bgr = bgr * (1 - k) + c2[..., ::-1] * k                   # colour map bytes are B, G, R
        np.save(os.path.join(SCR, f'ink_{TAG}_alpha.npy'), a2.astype(np.float16))
    img[..., :3] = bgr * 255
    img[:, -1] = img[:, 0]
    out = bytearray(raw); out[128:128 + hh * ww * 4] = np.clip(np.round(img), 0, 255).astype(np.uint8).tobytes()
    p = os.path.join(SCR, f'colormap_{TAG}.dds'); open(p, 'wb').write(out)
    rec = dict(tag=TAG, clean=CLEAN, ink_heights=INK, ink_counts=ink, ink_atlas_sha256=(hashlib.sha256(open(IS.ATLAS, 'rb').read()).hexdigest() if INK else None), source=src, source_sha256=hashlib.sha256(raw).hexdigest(), clean_sigma=CLEAN_SIGMA, bake=BAKE, hs_z=HS_Z,
               azimuth=AZ, altitude=ALT, out=p, out_sha256=hashlib.sha256(out).hexdigest())
    json.dump(rec, open(os.path.join(SCR, f'colormap_{TAG}.json'), 'w'), indent=1); print(json.dumps(rec))


if __name__ == '__main__':
    main()

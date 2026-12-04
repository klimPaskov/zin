"""The realm border as a hand-inked cased line (K201 direction C, round 3): python c3_border.py SOURCE.png STAGE
SOURCE is a generated strip (docs/assets/map_look_k201/source_png/border_country_ink-v<n>.png: one horizontal cream line with
uneven sepia ink edges on real transparency). It is only cropped and resized: the crop holds the line at the share of the
strip's height the game's own line has (rows 40 to 88 of 128) and, along the line, the width whose ends join best, so the
strip repeats along a border; resized with premultiplied alpha to 256 x 128 (nine mips), 128 x 64 and 64 x 32, each with the
game's header (map/terrain/border_country_0..2.dds), into STAGE/files. Writes STAGE/c3_border.json and a preview."""
import json, os, sys
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 't0'))
import t0_lib as L

SRC, STAGE = sys.argv[1], os.path.abspath(sys.argv[2])
LINE_SHARE = 0.38                       # the line's share of the strip's height (the game's: 48 of 128)
a = np.asarray(Image.open(SRC).convert('RGBA')).astype(np.float64)
H, W = a.shape[:2]
rows = np.nonzero(a[:, :, 3].mean(1) > 128)[0]
top, bottom = int(rows.min()), int(rows.max()) + 1
hc = int(round((bottom - top) / LINE_SHARE)); y0 = max(0, min(H - hc, (top + bottom) // 2 - hc // 2))


def excess(b):
    b = b[top - y0:bottom - y0]
    return float(np.abs(b[:, -1] - b[:, 0]).mean() - np.abs(np.diff(b, axis=1)).mean())


best = None
for wc in range(int(W * 0.6), W, 4):           # a long crop keeps the hand-drawn wobble from repeating visibly
    for x0 in range(0, W - wc + 1, 8):
        e = excess(a[y0:y0 + hc, x0:x0 + wc])
        if best is None or e < best[0]: best = (e, x0, wc)
e_src, x0, wc = best
crop = a[y0:y0 + hc, x0:x0 + wc].copy()
# the light paper glow beside the ink faded to a hint (b33 d24: a bright cream beside the ink read as a cased ribbon); the strip's
# geometry is measured before this, so the line keeps the game's footprint
GLOW_ALPHA = 0.30
lum_ = (crop[:, :, :3] / 255.0) @ np.array([0.2126, 0.7152, 0.0722])
light = np.clip((lum_ - 0.40) / 0.25, 0, 1)
crop[:, :, 3] *= 1 - light * (1 - GLOW_ALPHA)


def resize(rgba, size):
    al = rgba[:, :, 3:4] / 255.0
    pm = np.concatenate([rgba[:, :, :3] * al, rgba[:, :, 3:4]], 2)
    out = np.stack([np.asarray(Image.fromarray(pm[:, :, c].astype(np.float32), 'F').resize(size, Image.LANCZOS)) for c in range(4)], 2)
    al2 = np.clip(out[:, :, 3:4], 0, 255) / 255.0
    rgb = np.where(al2 > 1e-3, out[:, :, :3] / np.maximum(al2, 1e-3), 0)
    return np.clip(np.concatenate([rgb, out[:, :, 3:4]], 2), 0, 255)


def mips(rgba, count):
    out = [rgba]
    for _ in range(count - 1):
        p = out[-1]; h, w = p.shape[:2]
        al = p[:, :, 3:4] / 255.0
        pm = np.concatenate([p[:, :, :3] * al, p[:, :, 3:4]], 2)
        if h > 1: pm = (pm[0:h - h % 2:2] + pm[1:h:2]) / 2
        if w > 1: pm = (pm[:, 0:w - w % 2:2] + pm[:, 1:w:2]) / 2
        al2 = pm[:, :, 3:4] / 255.0
        out.append(np.concatenate([np.where(al2 > 1e-3, pm[:, :, :3] / np.maximum(al2, 1e-3), 0), pm[:, :, 3:4]], 2))
    return [np.rint(np.clip(m, 0, 255)).astype(np.uint8) for m in out]


T = os.path.join(L.GAME, 'map', 'terrain')
s0 = resize(crop, (256, 128))
files = {f'map/terrain/border_country_{q}.dds': L.dds_like(os.path.join(T, f'border_country_{q}.dds'), m)
         for q, m in ((0, mips(s0, 9)), (1, mips(resize(crop, (128, 64)), 1)), (2, mips(resize(crop, (64, 32)), 1)))}
for rel, data in files.items():
    p = os.path.join(STAGE, 'files', *rel.split('/')); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(data)
u8 = np.rint(s0).astype(np.uint8)
Image.fromarray(u8, 'RGBA').save(os.path.join(STAGE, 'c3_border_strip.png'))   # the strip the build's module reads (art/source)
band = np.nonzero(u8[:, :, 3].mean(1) > 128)[0]
prev = Image.new('RGBA', (256 * 3, 128), (96, 128, 80, 255))
for i in range(3): prev.alpha_composite(Image.fromarray(u8, 'RGBA'), (256 * i, 0))
prev.resize((256 * 3, 128)).save(os.path.join(STAGE, 'c3_border_x3.png'))
rep = dict(source=os.path.relpath(SRC, L.ZIN).replace(os.sep, '/'), crop=dict(x0=x0, y0=y0, w=wc, h=hc), seam_excess=round(e_src, 2),
           line_rows_of_128=[int(band.min()), int(band.max())], vanilla_line_rows_of_128=[40, 88], files={k: len(v) for k, v in files.items()})
json.dump(rep, open(os.path.join(STAGE, 'c3_border.json'), 'w'), indent=1)
print(json.dumps(rep))

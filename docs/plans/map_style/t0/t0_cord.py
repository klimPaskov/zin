"""T0 country border strip for probe P4 (does a bright gold cord bloom?). python t0_cord.py [candidate, default 2]

The cord picture (docs/assets/map_style/source_png/t0_cord_country-v<n>.png, generated, with real transparency) is only
cropped and resized: a crop of a whole number of twists along the cord (so the strip repeats along the border) and of a
height that gives the cord the share of the strip's height the game's own line has, resized to 256 x 128, 128 x 64 and
64 x 32 with the game's headers (border_country_0 has nine mips). The game's strip runs along x; its line fills rows 40 to
88 of 128 (measured on the installed file), about 0.38 of the height.
"""
import json, os, sys
import numpy as np
from PIL import Image
import t0_lib as L

V = int(sys.argv[1]) if len(sys.argv) > 1 else 2
SRC = os.path.join(L.ZIN, 'docs', 'assets', 'map_style', 'source_png', f't0_cord_country-v{V}.png')
CORD_SHARE = 0.40
a = np.asarray(Image.open(SRC).convert('RGBA')).astype(np.float64)
H, W = a.shape[:2]
rows = np.nonzero(a[:, :, 3].mean(1) > 128)[0]
top, bottom = int(rows.min()), int(rows.max()) + 1
thick = bottom - top
lumrow = a[top:bottom, :, :3].mean((0, 2)); lumrow -= lumrow.mean()
ac = np.correlate(lumrow, lumrow, 'full')[W - 1:]
p1 = 40 + ac[40:400].argmax()
period = (int(8 * p1 * 0.97) + ac[int(8 * p1 * 0.97):int(8 * p1 * 1.03)].argmax()) / 8
hc = int(round(thick / CORD_SHARE))
y0 = max(0, min(H - hc, (top + bottom) // 2 - hc // 2))
n = max(1, round(2 * hc / period))


def excess(b):
    b = b[top - y0:bottom - y0]          # the cord's own rows
    return float(np.abs(b[:, -1] - b[:, 0]).mean() - np.abs(np.diff(b, axis=1)).mean())


best = None
for wc in range(int(n * period) - 3, int(n * period) + 4):
    for x0 in range(0, W - wc):
        e = excess(a[y0:y0 + hc, x0:x0 + wc])
        if best is None or e < best[0]: best = (e, x0, wc)
e_src, x0, wc = best
crop = a[y0:y0 + hc, x0:x0 + wc]


def resize(rgba, size):
    """Resize with premultiplied alpha, so no colour bleeds in from the transparent ground."""
    al = rgba[:, :, 3:4] / 255.0
    pm = np.concatenate([rgba[:, :, :3] * al, rgba[:, :, 3:4]], 2)
    out = np.stack([np.asarray(Image.fromarray(pm[:, :, c].astype(np.float32), 'F').resize(size, Image.LANCZOS)) for c in range(4)], 2)
    al2 = np.clip(out[:, :, 3:4], 0, 255) / 255.0
    rgb = np.where(al2 > 1e-3, out[:, :, :3] / np.maximum(al2, 1e-3), 0)
    return np.clip(np.concatenate([rgb, out[:, :, 3:4]], 2), 0, 255)


def mips(rgba, count):
    """Box mips on premultiplied colour."""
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


T = L.GAME + r'\map\terrain'
s0 = resize(crop, (256, 128))
files = {
    'map/terrain/border_country_0.dds': L.dds_like(T + r'\border_country_0.dds', mips(s0, 9)),
    'map/terrain/border_country_1.dds': L.dds_like(T + r'\border_country_1.dds', mips(resize(crop, (128, 64)), 1)),
    'map/terrain/border_country_2.dds': L.dds_like(T + r'\border_country_2.dds', mips(resize(crop, (64, 32)), 1)),
}
for rel, data in files.items(): L.stage_write(rel, data)
u8 = np.rint(s0).astype(np.uint8)
core = u8[:, :, 3] > 200
lin = L.to_linear(u8[:, :, :3] / 255.0) @ np.array([0.2126, 0.7152, 0.0722])
band = np.nonzero(u8[:, :, 3].mean(1) > 128)[0]
e_fin = float(np.abs(s0[band.min():band.max() + 1, -1] - s0[band.min():band.max() + 1, 0]).mean() - np.abs(np.diff(s0[band.min():band.max() + 1], axis=1)).mean())
os.makedirs(L.WORK, exist_ok=True)
prev = Image.new('RGBA', (256 * 3, 128), (206, 188, 166, 255))
for i in range(3): prev.alpha_composite(Image.fromarray(u8, 'RGBA'), (256 * i, 0))
prev.resize((256 * 6, 256), Image.NEAREST).save(os.path.join(L.WORK, 'cord_strip_x3_on_linen.png'))
rep = dict(source=os.path.relpath(SRC, L.ZIN).replace(os.sep, '/'), crop=dict(x0=x0, y0=y0, w=wc, h=hc), twists=n, twist_period_px=round(period, 2),
           seam_excess=dict(source=round(e_src, 2), final=round(e_fin, 2), limits=dict(source=10, final=12)),
           line_rows_of_128=[int(band.min()), int(band.max())], vanilla_line_rows_of_128=[40, 88],
           luminance=dict(core_highest=round(float(lin[core].max()), 3), core_p95=round(float(np.percentile(lin[core], 95)), 3), core_mean=round(float(lin[core].mean()), 3), darkest_edge=round(float(lin[core].min()), 3)),
           files={k: len(v) for k, v in files.items()})
json.dump(rep, open(os.path.join(L.WORK, 'cord_report.json'), 'w'), indent=1)
print(json.dumps(rep, indent=1))

"""Draw a relief_features list over the game map for review: python -B draw_features.py FEATURES.json OUT.jpg x0,y0,x1,y1 [scale]"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from wb_common import *
F = json.load(open(sys.argv[1], encoding='utf-8'))['features']; out = sys.argv[2]
x0, y0, x1, y1 = [int(v) for v in sys.argv[3].split(',')]; sc = int(sys.argv[4]) if len(sys.argv) > 4 else 3
H = np.asarray(Image.open(r'C:\zmap\relief\world\edge_clean_bays\heightmap.bmp').convert('L')).astype(np.float32)[y0:y1, x0:x1]
gy, gx = np.gradient(ndi.gaussian_filter(H, 1.0)); shade = np.clip(0.85 + (-gx - gy) * 0.05, 0.4, 1.3)
img = np.where((H >= 96)[..., None], np.stack([180 * shade, 170 * shade, 150 * shade], -1), np.array([60, 90, 140]))
im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).resize(((x1 - x0) * sc, (y1 - y0) * sc), Image.NEAREST)
d = ImageDraw.Draw(im)
P = lambda p: ((p[0] - x0) * sc, (p[1] - y0) * sc)
for f in F:
    if f['kind'] == 'isle': d.polygon([P(p) for p in f['polygon']], outline=(255, 140, 0), fill=(240, 160, 60))
    elif f['kind'] == 'isle_chain':
        pts = f['points']; d.line([P(p) for p in pts], fill=(255, 140, 0), width=1)
        for p in pts: q = P(p); r = f['radius'] * sc; d.ellipse((q[0] - r, q[1] - r, q[0] + r, q[1] + r), fill=(240, 160, 60), outline=(255, 140, 0))
    elif f['kind'] == 'ridge': d.line([P(p) for p in f['points']], fill=(255, 255, 255), width=max(1, f['width'] * sc // 3))
    elif f['kind'] == 'peak':
        q = P(f['at']); r = f['radius'] * sc; d.polygon([(q[0], q[1] - r), (q[0] - r, q[1] + r), (q[0] + r, q[1] + r)], outline=(255, 255, 255))
    if f['kind'] in ('isle', 'isle_chain') and not f['id'].startswith('death_islands_islet_') or f['id'] == 'death_islands_islet_1':
        q = P(f.get('polygon', f.get('points', [f.get('at')]))[0]); d.text((q[0] + 8, q[1] - 14), f['id'].replace('_', ' ').replace('islet 1', 'ring'), fill='white', stroke_width=2, stroke_fill='black')
im.save(out, quality=90); print(out, im.size)

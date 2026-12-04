"""The map's edge before and after the edge clean (the owner, 27 November; the lead's pick of map-relief's bays variant, 807a2d602): both side
edges of the map, today's E4A relief beside the clean edge, hill-shaded, with the land the clean turned to sea tinted.

    python -B edge_picture.py OUT.jpg [band_px]"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

BEFORE = r'C:\zmap\relief\world\heightmap_E4A_pilot.bmp'
AFTER = r'C:\zmap\relief\world\edge_clean_bays\heightmap.bmp'
REMOVED = r'C:\zmap\relief\world\edge_clean_bays\removed.png'
SEA = 96
out = sys.argv[1]; band = int(sys.argv[2]) if len(sys.argv) > 2 else 420

def shade(c, removed=None):
    c = c.astype(np.float32)
    gy, gx = np.gradient(ndi.gaussian_filter(c, 1.0)); hs = np.clip(0.9 + (-gx - gy) * 0.08, 0.45, 1.35)
    t = np.clip((c - SEA) / 90.0, 0, 1)[..., None]
    landc = (np.array([118, 122, 92]) * (1 - t) + np.array([176, 160, 132]) * t) * hs[..., None]
    img = np.where((c >= SEA)[..., None], landc, np.array([52, 86, 128]))
    if removed is not None: img = np.where(removed[..., None], np.array([200, 80, 70]), img)
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))

Hb = np.asarray(Image.open(BEFORE).convert('L')); Ha = np.asarray(Image.open(AFTER).convert('L'))
rem = np.asarray(Image.open(REMOVED).convert('L')) > 127
W = Hb.shape[1]
panels = []
for name, sl in (('west edge', np.s_[:, :band]), ('east edge', np.s_[:, W - band:])):
    b = shade(Hb[sl], rem[sl]); a = shade(Ha[sl])
    panels += [(f'{name}, today\n(red: turned to sea)', b), (f'{name}, clean\n(the bays variant)', a)]
sc = 0.5
ims = [(t, im.resize((int(im.width * sc), int(im.height * sc)), Image.LANCZOS)) for t, im in panels]
gap, top = 16, 40
Wt = sum(im.width for _, im in ims) + gap * (len(ims) - 1); Ht = ims[0][1].height + top
canvas = Image.new('RGB', (Wt, Ht), (24, 24, 28)); d = ImageDraw.Draw(canvas)
try: f = ImageFont.truetype('arial.ttf', 13)
except OSError: f = ImageFont.load_default()
x = 0
for t, im in ims:
    canvas.paste(im, (x, top)); d.text((x + 4, 6), t, fill='white', font=f); x += im.width + gap
canvas.save(out, quality=90); print(out, canvas.size)

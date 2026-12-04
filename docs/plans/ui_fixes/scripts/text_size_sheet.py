"""The larger-type options sheet (docs/plans/ui_fixes/README.md section 4): six windows rendered by hoi4.gui_render with today's faces
and with three larger builds of the same faces, side by side at native pixel size.

Inputs (made in a scratch folder, see the README for the exact steps): img_<tag>_<window>.png, the renderer's full picture of each window
for tag now, A, B, C; fonts_<tag>/fonts_manifest.json, the manifest of tools/fonts/build_fonts.py for each option.
Usage: python docs/plans/ui_fixes/scripts/text_size_sheet.py <scratch folder>
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

S = sys.argv[1]
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'docs', 'plans', 'ui_fixes', 'text_size_options.jpg')
WINDOWS = [('countrypoliticsview', 'Crown and Council'), ('countrytechnologyview', 'Study'), ('countryproductionlineview', 'Craft'),
           ('EventWindow', 'Event window'), ('zin_court_window', 'The Golden Court'), ('zin_chronicle_window', 'The Chronicle')]
OPTIONS = [('now', 'Today', None), ('A', 'A: capitals x1.2, lines kept', 'fonts_A'), ('B', 'B: capitals x1.4, lines x1.2', 'fonts_B'), ('C', 'C: capitals x1.6, lines x1.4', 'fonts_C')]
MAX_H = 640
font = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 26); small = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 18)


def bbox(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(int)
    m = np.abs(a - a[5, a.shape[1] - 5]).sum(-1) > 12
    ys, xs = np.nonzero(m)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


def caps(manifest_dir):
    base = json.load(open(os.path.join(ROOT, 'art', 'source', 'fonts', 'zin', 'fonts_manifest.json'), encoding='utf-8'))['faces']
    faces = base if manifest_dir is None else json.load(open(os.path.join(S, manifest_dir, 'fonts_manifest.json'), encoding='utf-8'))['faces']
    by = {f['face']: f for f in faces}
    return ', '.join(f'{n} {by[n]["cap"]}/{by[n]["lineHeight"]}' for n in ('hoi_16mbs', 'hoi_18mbs', 'hoi_24header') if n in by)


boxes = {w: bbox(os.path.join(S, f'img_now_{w}.png')) for w, _ in WINDOWS}
colw = max(b[2] - b[0] for b in boxes.values()) + 24
rowh = [min(MAX_H, b[3] - b[1]) + 40 for b in boxes.values()]
W, H = 230 + colw * len(OPTIONS), 150 + sum(rowh)
sheet = Image.new('RGB', (W, H), (22, 22, 26)); d = ImageDraw.Draw(sheet)
d.text((12, 10), 'Text size: today and three larger builds of the same faces (Alegreya and Cormorant), every window at native pixel size, 1600 x 900, UI scale 1', fill=(240, 240, 240), font=font)
d.text((12, 46), 'Offline renders (hoi4.gui_render): engine lists, portraits and engine strings are not drawn; the frames come from the 1920 x 1080 picture the renderer makes, cropped to each window (tall windows end at the screen foot in the game). Figures: capital / line height in px of hoi_16mbs, hoi_18mbs, hoi_24header.', fill=(190, 190, 190), font=small)
for j, (tag, label, mdir) in enumerate(OPTIONS):
    x = 230 + j * colw
    d.text((x, 84), label, fill=(240, 220, 160), font=font)
    d.text((x, 118), caps(mdir), fill=(200, 200, 200), font=small)
y = 150
for (w, name), rh in zip(WINDOWS, rowh):
    d.text((12, y + 10), name, fill=(240, 240, 240), font=font)
    for j, (tag, _, _) in enumerate(OPTIONS):
        im = Image.open(os.path.join(S, f'img_{tag}_{w}.png')).convert('RGB')
        b = boxes[w]
        sheet.paste(im.crop((b[0], b[1], b[2], min(b[3], b[1] + MAX_H))), (230 + j * colw, y))
    y += rh
sheet.save(OUT, quality=88)
print('wrote', OUT, sheet.size)

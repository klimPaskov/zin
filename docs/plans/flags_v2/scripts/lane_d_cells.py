"""Cut each review cell of a sheet from its own foreground box (slicing only, no drawing).

  python docs/plans/flags_v2/scripts/lane_d_cells.py <sources.json> <out dir> <out layout.json>

The sources layout is the one pilot2_sheet.py reads, with cells {"path": sheet, "row": r, "col": c, "rows": n, "cols": k}.
Each such cell is cut from its sheet: the sheet is split into rows x cols equal quadrants; inside the quadrant, everything that
differs from the sheet's ground colour (its top-left pixel) is the flag, and its bounding box is widened to 41 by 26 and saved as
a PNG. This matters where a flag's field is grey, close to the ground, which the sheet cutter (cut_flags) would drop.
The cell then points at the PNG as a whole file, and the output layout is written with those paths.
"""
import json
import os
import sys

from PIL import Image, ImageChops, ImageFilter, ImageStat

sources_path, out_dir, out_path = sys.argv[1:4]
layout = json.load(open(sources_path, encoding='utf-8'))
os.makedirs(out_dir, exist_ok=True)
ASPECT = 41 / 26
# The ground next to a flag carries a few pixels of anti-aliasing that differ from the ground colour by more than the threshold; they
# form a sliver along one edge and widen the box into a grey strip. A minimum filter drops slivers under 7 px, and the box is then
# widened back by the pad, so a real flag edge keeps its full extent.
SLIVER, PAD, MARGIN = 7, 3, 8


def cut(sheet, rows, cols, r, c, name):
    img = Image.open(sheet).convert('RGB')
    W, H = img.size
    ground = img.getpixel((4, 4))
    qw, qh = W // cols, H // rows
    q = img.crop((c * qw, r * qh, (c + 1) * qw, (r + 1) * qh))
    # The neighbouring flag's edge can reach into the quadrant's outer pixels; the flag is searched inside a border of MARGIN pixels.
    inner = q.crop((MARGIN, MARGIN, qw - MARGIN, qh - MARGIN))
    mask = ImageChops.difference(inner, Image.new('RGB', inner.size, ground)).convert('L').point(lambda v: 255 if v > 10 else 0)
    mask = mask.filter(ImageFilter.MinFilter(SLIVER))
    bb = mask.getbbox()
    if bb is None:
        raise SystemExit(f'{name}: no flag found in {sheet} r{r} c{c}')
    bb = (max(0, bb[0] + MARGIN - PAD), max(0, bb[1] + MARGIN - PAD), min(qw, bb[2] + MARGIN + PAD), min(qh, bb[3] + MARGIN + PAD))
    x0, y0, x1, y1 = bb[0] + c * qw, bb[1] + r * qh, bb[2] + c * qw, bb[3] + r * qh
    crop = trim_ground(img.crop((x0, y0, x1, y1)), ground)
    dest = os.path.join(out_dir, f"{name}.png")
    crop.resize((410, 260), Image.LANCZOS).save(dest)
    return dest.replace("\\", "/")


def trim_ground(crop, ground, tol=14):
    # A wide band of gutter ground that the box still takes in (its colour a few levels off the ground) is trimmed edge by edge: an edge
    # line whose average colour is within tol of the ground's is ground, not flag. A real grey field differs from the ground more.
    def near(line):
        mean = ImageStat.Stat(line).mean
        return max(abs(mean[i] - ground[i]) for i in range(3)) <= tol
    while crop.width > 4 and near(crop.crop((0, 0, 1, crop.height))):
        crop = crop.crop((1, 0, crop.width, crop.height))
    while crop.width > 4 and near(crop.crop((crop.width - 1, 0, crop.width, crop.height))):
        crop = crop.crop((0, 0, crop.width - 1, crop.height))
    while crop.height > 4 and near(crop.crop((0, 0, crop.width, 1))):
        crop = crop.crop((0, 1, crop.width, crop.height))
    while crop.height > 4 and near(crop.crop((0, crop.height - 1, crop.width, crop.height))):
        crop = crop.crop((0, 0, crop.width, crop.height - 1))
    return crop


done = {}
for row in layout['rows']:
    for g, src in row['cells'].items():
        if 'row' not in src:
            continue
        name = f"{row['tag']}_{g}"
        path = cut(src['path'], src['rows'], src['cols'], src['row'], src['col'], name)
        row['cells'][g] = {'path': path}
        done[name] = path
json.dump(layout, open(out_path, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print('cut', len(done), 'cells')

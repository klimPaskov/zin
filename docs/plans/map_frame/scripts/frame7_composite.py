"""Frame 7 (stone and bronze) with the owner's emblem plate, laid into a real far-zoom capture at the game's own scale (answer 113).

python frame7_composite.py BAND.png PLATE.png [X1 WIDTH COPIES] [KEEP_LEFT KEEP_RIGHT] -> docs/plans/map_frame/frame7_game_scale.jpg
  X1 WIDTH COPIES: the repeat is the slice [X1, X1+WIDTH) of the band picture taken COPIES times (default: the whole picture twice);
  a slice whose two ends meet is found by docs/plans/map_frame/scripts/band_slice.py; KEEP_*: share of the plate's width kept
Code here only slices, resizes and places generated pictures (the project's rule); it draws nothing.

The scale (README.md §4): at the farthest zoom of capture d1 the map shows at about 0.36 screen px per map unit; the border band at
scale 90.91 is about 190 units deep and its texture repeats every 1 280 units, so on screen the band is about 68 px deep and one
repeat about 458 px long; the camera shows 58 px past the edge (CAMERA_OUTSIDE_MAP_DISTANCE 200).
The repeat is the band picture twice side by side (its ends meet, checked before), cropped in height to 1 280 : 190, so nothing is
stretched: the picture keeps its own proportion and is only scaled uniformly.
The plate stands once on the band, as the base game's title object does (T1), cut to its centre plaque and PLATE_DEPTH_UNITS deep.
"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
D1 = os.path.join(ROOT, 'docs', 'plans', 'zin-lead', 'captures', '8781ec09c', 'd1.png')
OUT = os.path.join(HERE, '..', 'frame7_game_scale.jpg')
PX_PER_UNIT = 0.36
REPEAT_UNITS, DEPTH_UNITS = 1280, 190
EDGE_Y = 841                 # the map's south edge in d1
PLATE_DEPTH_UNITS = 160      # the plate's depth in map units, nearly the band's 190 (the base game's logo is 2 052 by 114; Old World Blues' 811 by 146)
PLATE_KEEP = (0.14, 0.86)    # the plate is cut to its centre plaque and scrolls, as a share of its width (slicing only)
PLATE_X = 800                # where the plate stands in the composite, px


def repeat_unit(band, x1=0, width=None, copies=2):
    piece = band.crop((x1, 0, x1 + (width or band.width), band.height))
    two = Image.new('RGB', (piece.width * copies, band.height))
    for k in range(copies): two.paste(piece, (k * piece.width, 0))
    h = min(two.height, round(two.width * DEPTH_UNITS / REPEAT_UNITS))   # crop height to the band's proportion, never stretch or pad
    top = (two.height - h) // 2
    return two.crop((0, top, two.width, top + h))


def cut_plate(plate):
    a = np.asarray(plate.convert('RGB')).astype(int)
    fg = a.max(2) > 40                                           # the plate stands on plain black
    ys, xs = np.nonzero(fg)
    box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    rgba = plate.convert('RGBA'); alpha = Image.fromarray((fg * 255).astype(np.uint8))
    rgba.putalpha(alpha)
    return rgba.crop(box)


def main():
    band = Image.open(sys.argv[1]).convert('RGB'); plate = cut_plate(Image.open(sys.argv[2]))
    sl = [int(x) for x in sys.argv[3:6]] if len(sys.argv) > 5 else [0, 0, 2]
    keep = (float(sys.argv[6]), float(sys.argv[7])) if len(sys.argv) > 7 else PLATE_KEEP
    unit = repeat_unit(band, sl[0], sl[1] or None, sl[2])
    depth = round(DEPTH_UNITS * PX_PER_UNIT); rep = round(REPEAT_UNITS * PX_PER_UNIT)
    tile = unit.resize((rep, depth), Image.LANCZOS)
    d1 = Image.open(D1).convert('RGB'); W = d1.width
    strip = Image.new('RGB', (W, depth))
    for x in range(0, W, rep): strip.paste(tile, (x, 0))
    plate = plate.crop((round(plate.width * keep[0]), 0, round(plate.width * keep[1]), plate.height))
    ph = round(PLATE_DEPTH_UNITS * PX_PER_UNIT); pw = round(plate.width * ph / plate.height)
    small = plate.resize((pw, ph), Image.LANCZOS)
    font = ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf', 24)
    rows = []
    for title, with_plate in (('South edge: frame 7 at game scale under d1 (68 px deep, 58 px seen past the edge)', False),
                              ('The ZIN title plate once on the band, which stands on the north edge (no far-zoom capture of it exists; shown here on d1)', True)):
        im = d1.copy(); im.paste(strip.crop((0, 0, W, im.height - EDGE_Y)), (0, EDGE_Y))
        if with_plate:
            im.paste(small, (PLATE_X - pw // 2, EDGE_Y + max(0, (900 - EDGE_Y - ph) // 2)), small)
        crop = im.crop((0, 600, W, 900))
        zx = PLATE_X - 270 if with_plate else 300
        zoom = im.crop((zx, 800, zx + 540, 900)).resize((1620, 300), Image.LANCZOS).crop((0, 0, W, 300))
        row = Image.new('RGB', (W, 40 + 300 + 300), (24, 18, 14))
        row.paste(crop, (0, 40)); row.paste(zoom, (0, 340))
        ImageDraw.Draw(row).text((14, 6), title + ', then 3x', fill=(232, 205, 140), font=font)
        rows.append(row)
    sheet = Image.new('RGB', (W, sum(r.height for r in rows)))
    y = 0
    for r in rows: sheet.paste(r, (0, y)); y += r.height
    sheet.save(OUT, quality=88)
    print('repeat', unit.size, '-> on screen', (rep, depth), 'plate', plate.size, '->', (pw, ph))


if __name__ == '__main__':
    main()

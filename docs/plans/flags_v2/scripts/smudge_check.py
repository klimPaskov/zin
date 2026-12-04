"""Smudge check for flag sheet cells (the lead's read of the answer-152 set: Klungori Guard's Light carries a dark smudge in the yellow
fly that no design lint can see).

  python docs/plans/flags_v2/scripts/smudge_check.py <sheet.png> <rows> <cols> [more sheet rows cols ...]

A flat-finish flag is made of solid areas, so a smudge shows as a wide faint patch inside one area. Each cell is cut with
review_sheets.cut_flags and reduced to 164x104; the cell is quantised to ten colours, each colour area is eroded 13 pixels away from its
edges (so charge outlines and antialiasing drop out), and the luminance inside it, median-filtered and blurred, should be even. A spread of
7 levels or more (1st to 99th percentile) inside one area is reported. Tuned on the Klungori Light cell (10) against clean cells (0 to 4);
it misses fainter patches, so every cell is still read by eye.
"""
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, os.path.dirname(__file__))
from review_sheets import cut_flags  # noqa: E402

LIMIT = 7


def spread(cell, colours=10, erode=13):
    small = cell.convert('RGB').resize((164, 104), Image.LANCZOS)
    q = np.asarray(small.quantize(colours), dtype=np.int16)
    lum = np.asarray(small.convert('L').filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(3)), dtype=np.int16)
    worst = (0, 0, 0)
    for c in np.unique(q):
        mask = np.asarray(Image.fromarray(((q == c) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(erode))) > 0
        if mask.sum() < 400:
            continue
        vals = lum[mask]
        s = int(np.percentile(vals, 99) - np.percentile(vals, 1))
        if s > worst[0]:
            ys, xs = np.nonzero(mask & (np.abs(lum - np.median(vals)) >= s // 2))
            worst = (s, int(xs.mean()) if len(xs) else 0, int(ys.mean()) if len(ys) else 0)
    return worst


if __name__ == '__main__':
    args = sys.argv[1:]
    bad = 0
    for i in range(0, len(args), 3):
        path, rows, cols = args[i], int(args[i + 1]), int(args[i + 2])
        for k, cell in enumerate(cut_flags(Image.open(path), rows, cols)):
            if cell is None:
                continue
            s, x, y = spread(cell)
            if s >= LIMIT:
                bad += 1
                print(f'{os.path.basename(path)} cell {k} (row {k // cols}, col {k % cols}): uneven patch, spread {s}, near x {x}, y {y} of 164x104')
    sys.exit(1 if bad else 0)

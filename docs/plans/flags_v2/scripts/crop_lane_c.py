"""Cuts each cell of a lane C review layout into its own PNG, trimmed to the flag's own rectangle, then writes the layout that pilot2_sheet.py reads.

  python docs/plans/flags_v2/scripts/crop_lane_c.py <layout.json> <cells dir> <out layout.json>

Why: review_sheets.cut_grid finds a flag by its non-ground pixels, and flags whose fields sit near the mid-grey ground were measured too small
and shown zoomed in. Each cell is first cut on an even grid with a small inset (INSET, kept under the sheet gutters), then trimmed to the
flag's own rectangle: the sheet ground and any gutter rows or columns are removed, and so is a thin dark hairline (at most HAIR lines) at an
edge, because owner answer 149 forbids edge lines and a hairline on the cell edge is not a flag border. A dark run deeper than HAIR lines is
kept, so a black field or pale survives. Rows and columns are measured against each other, so a flag shorter than its cell still trims.
Slicing only: nothing is redrawn. A source is {"path": sheet, "row", "col", "rows", "cols"}; a source with no "row" passes through unchanged.
"""
import json
import os
import sys

import numpy as np
from PIL import Image

layout_path, cells_dir, out_path = sys.argv[1:4]
INSET = 0.01  # share of the grid cell cropped off each side before the trim (sheet gutters are wider than this)
GROUND = 108  # mean level of the sheet ground (104 to 111 in the review copies and the raw sheets)
GTOL = 4  # a pixel is ground when its mean is within GTOL of GROUND and its channels differ by at most 6
DARK = 45  # a pixel is hairline-dark when its mean is below this level
HAIR = 4  # a dark run at an edge of at most this many lines is an edge hairline
NEAR = 12  # a gutter line within this many levels of GROUND (and grey) may be margin at a flag edge
NEAR_LINES = 3  # most lines stepped in per edge by the NEAR test
EDGE = 4  # fixed inset in pixels on every side: the sheet's 1 to 4 pixel outline and gutter lines sit on the cell edge (answer 149)
SPECK = 0.5  # a line belongs to the flag when at least this share of its pixels (within the other axis's box) is not ground


def bounds(flag, r0, r1, c0, c1):
    # rows and columns in turn, each measured inside the other's current range, so margins on one side do not hide the flag
    for _ in range(4):
        rows = np.where(flag[r0:r1, c0:c1].mean(axis=1) >= SPECK)[0]
        if rows.size == 0:
            return None
        r0, r1 = r0 + rows[0], r0 + rows[-1] + 1
        cols = np.where(flag[r0:r1, c0:c1].mean(axis=0) >= SPECK)[0]
        if cols.size == 0:
            return None
        c0, c1 = c0 + cols[0], c0 + cols[-1] + 1
    return r0, r1, c0, c1


def source_ground(img):
    # the sheet's own ground: median of its four corner blocks (each sheet's ground sits a few levels off GROUND)
    a = np.asarray(img).astype(np.int16)
    blocks = [a[:12, :12], a[:12, -12:], a[-12:, :12], a[-12:, -12:]]
    return float(np.median(np.concatenate([b.reshape(-1, 3) for b in blocks]).mean(axis=1)))


def tight_box(img, ground_level):
    a = np.asarray(img).astype(np.int16)
    mean = a.mean(axis=2)
    ground = (np.abs(mean - ground_level) <= GTOL) & ((a.max(axis=2) - a.min(axis=2)) <= 6)
    flag = ~ground
    dark = mean < DARK
    box = (0, flag.shape[0], 0, flag.shape[1])
    changed = True
    while changed:
        changed = False
        box = bounds(flag, *box) or box
        r0, r1, c0, c1 = box
        d = dark[r0:r1, c0:c1]
        # each edge: a run of at most HAIR nearly-dark lines is a hairline and leaves the flag
        for lines, setter in (
            (d.mean(axis=1) >= 0.9, lambda k: flag.__setitem__((slice(r0, r0 + k), slice(c0, c1)), False)),
            ((d.mean(axis=1) >= 0.9)[::-1], lambda k: flag.__setitem__((slice(r1 - k, r1), slice(c0, c1)), False)),
            (d.mean(axis=0) >= 0.9, lambda k: flag.__setitem__((slice(r0, r1), slice(c0, c0 + k)), False)),
            ((d.mean(axis=0) >= 0.9)[::-1], lambda k: flag.__setitem__((slice(r0, r1), slice(c1 - k, c1)), False)),
        ):
            k = 0
            while k < len(lines) and lines[k]:
                k += 1
            if 0 < k <= HAIR:
                setter(k)
                changed = True
    # last pass: a line that is a fifth or more ground is margin, so the box steps in until each edge is flag
    r0, r1, c0, c1 = box
    for _ in range(200):
        g = ground[r0:r1, c0:c1]
        if g.size == 0:
            break
        if g[0].mean() >= 0.2:
            r0 += 1
        elif g[-1].mean() >= 0.2:
            r1 -= 1
        elif g[:, 0].mean() >= 0.2:
            c0 += 1
        elif g[:, -1].mean() >= 0.2:
            c1 -= 1
        else:
            break
    # the sheet's grey gutter can sit a few levels off GROUND at a flag edge: up to NEAR_LINES lines per edge that are nearly all that grey go too
    near = (np.abs(mean - ground_level) <= NEAR) & ((a.max(axis=2) - a.min(axis=2)) <= 6)
    for _ in range(NEAR_LINES):
        if near[r0:r1, c0:c1][0].mean() >= 0.8:
            r0 += 1
    for _ in range(NEAR_LINES):
        if near[r0:r1, c0:c1][-1].mean() >= 0.8:
            r1 -= 1
    for _ in range(NEAR_LINES):
        if near[r0:r1, c0:c1][:, 0].mean() >= 0.8:
            c0 += 1
    for _ in range(NEAR_LINES):
        if near[r0:r1, c0:c1][:, -1].mean() >= 0.8:
            c1 -= 1
    c0, r0, c1, r1 = c0 + EDGE, r0 + EDGE, c1 - EDGE, r1 - EDGE
    return c0, r0, c1, r1


band_cache = {}


def _runs(v):
    out, start = [], None
    for i, x in enumerate(v):
        if x and start is None:
            start = i
        if not x and start is not None:
            out.append((start, i))
            start = None
    if start is not None:
        out.append((start, len(v)))
    return out


def flag_bands(img, key):
    # auto mode: the flags' own positions in a sheet, from the gutters of ground between them (rows first, then columns in each row)
    if key in band_cache:
        return band_cache[key]
    a = np.asarray(img).astype(np.int16)
    mean = a.mean(axis=2)
    g = source_ground(img)
    ground = (np.abs(mean - g) <= GTOL) & ((a.max(axis=2) - a.min(axis=2)) <= 6)
    mask = ~ground
    grid = []
    H, W = mask.shape
    for r0, r1 in _runs(mask.mean(axis=1) >= 0.03):
        if r1 - r0 < 0.1 * H:
            continue  # specks and edge noise are shorter than a flag
        cols = _runs(mask[r0:r1].mean(axis=0) >= 0.03)
        grid.append([(c0, r0, c1, r1) for c0, c1 in cols if c1 - c0 >= 0.1 * W])
    band_cache[key] = grid
    return grid



def component_box(img, key, row, col, rows, cols):
    # the flag's own edges: the connected region of non-ground pixels around its expected centre (2x downsampled), stopping at the ground gutters
    a = np.asarray(img).astype(np.int16)
    mean = a.mean(axis=2)
    g = source_ground(img)
    ground = (np.abs(mean - g) <= GTOL) & ((a.max(axis=2) - a.min(axis=2)) <= 6)
    s = 2
    m = (~ground)[::s, ::s]
    H2, W2 = m.shape
    W, H = img.size
    cx = int((col + 0.5) * W / cols / s)
    cy = int((row + 0.5) * H / rows / s)
    rad = int(0.25 * min(W / cols, H / rows) / s) + 1
    best = None
    for dy in range(-rad, rad + 1):
        for dx in range(-rad, rad + 1):
            x, y = cx + dx, cy + dy
            if 0 <= x < W2 and 0 <= y < H2 and m[y, x]:
                d = dx * dx + dy * dy
                if best is None or d < best[0]:
                    best = (d, x, y)
    if best is None:
        return None
    _, sx, sy = best
    seen = np.zeros(m.shape, dtype=bool)
    seen[sy, sx] = True
    stack = [(sx, sy)]
    minx = maxx = sx
    miny = maxy = sy
    count = 0
    while stack:
        x, y = stack.pop()
        count += 1
        if count > 0.6 * W2 * H2:
            return None  # leaked into the whole sheet
        minx, maxx, miny, maxy = min(minx, x), max(maxx, x), min(miny, y), max(maxy, y)
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < W2 and 0 <= ny < H2 and m[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                stack.append((nx, ny))
    return (max(0, minx * s), max(0, miny * s), min(W, (maxx + 1) * s), min(H, (maxy + 1) * s))


def auto_box(img, key, row, col, rows, cols):
    # the flag at (row, col) of a sheet with rows by cols flags; a band that finds fewer flags than the grid is split evenly across its extent
    box = component_box(img, key, row, col, rows, cols)
    if box is not None and 0.05 * img.size[0] < box[2] - box[0] < 1.5 * img.size[0] / cols and 0.05 * img.size[1] < box[3] - box[1] < 1.5 * img.size[1] / rows:
        return box
    bands = flag_bands(img, key)
    W, H = img.size
    if len(bands) != rows:
        y0, y1 = 0, H
        bands = [[(0, 0, W, H)] * cols]
        return (col * W // cols, y0, (col + 1) * W // cols, y1)
    band = bands[row]
    if len(band) == cols:
        return band[col]
    x0 = min(b[0] for b in band)
    x1 = max(b[2] for b in band)
    y0 = min(b[1] for b in band)
    y1 = max(b[3] for b in band)
    cw = (x1 - x0) / cols
    return (int(x0 + col * cw), y0, int(x0 + (col + 1) * cw), y1)

layout = json.load(open(layout_path, encoding='utf-8'))
os.makedirs(cells_dir, exist_ok=True)
cache = {}
ground_by_source = {}
for row in layout['rows']:
    for group, src in row['cells'].items():
        if 'row' not in src:
            continue
        if src['path'] not in cache:
            cache[src['path']] = Image.open(src['path']).convert('RGB')
        img = cache[src['path']]
        w, h = img.size
        x0, x1 = src['col'] * w / src['cols'], (src['col'] + 1) * w / src['cols']
        y0, y1 = src['row'] * h / src['rows'], (src['row'] + 1) * h / src['rows']
        dx, dy = (x1 - x0) * INSET, (y1 - y0) * INSET
        if src.get('auto'):
            cell = img.crop(auto_box(img, src['path'], src['row'], src['col'], src['rows'], src['cols']))
        else:
            cell = img.crop((int(x0 + dx), int(y0 + dy), int(x1 - dx), int(y1 - dy)))
        bx0, by0, bx1, by1 = tight_box(cell, ground_by_source.setdefault(src['path'], source_ground(img)))
        cell = cell.crop((bx0, by0, bx1, by1))
        out = os.path.join(cells_dir, f"{row['tag']}_{group}.png").replace('\\', '/')
        cell.save(out)
        row['cells'][group] = {'path': out}
        print(f"{row['tag']}_{group} {cell.size[0]}x{cell.size[1]}")
json.dump(layout, open(out_path, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print('ok', out_path)

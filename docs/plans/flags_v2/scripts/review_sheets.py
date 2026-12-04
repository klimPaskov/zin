"""Cut the flags out of a generated flags_v2 sheet and lay out the numbered review sheet.

Slicing and resizing only (no drawing on the flags): each flag is found in its cell of the 4 by 2 grid, cut a little inside its edge,
and shown at full size with its 41 by 26 and 10 by 7 versions beside it (enlarged by nearest neighbour so each game pixel is visible).
Labels are review text on the sheet, not part of any flag.

  python docs/plans/flags_v2/scripts/review_sheets.py <project root> <briefs.json> <sheet number> <raw png> <out jpg>
"""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

COLS = ['neutrality', 'democratic', 'fascism', 'communism']
NAMES = {'neutrality': 'Wild', 'democratic': 'Light', 'fascism': 'Dominion', 'communism': 'Shadow'}


def flag_mask(rgba):
    a = rgba[..., 3] > 200
    rgb = rgba[..., :3].astype(int)
    if a.mean() < 0.98:  # a transparent ground
        h, w = a.shape
        # The gutters between the cells: the middle line between the rows and the three lines between the columns.
        gut = np.concatenate([a[h // 2 - 2:h // 2 + 3, :].reshape(-1)] + [a[:, w * k // 4 - 2:w * k // 4 + 3].reshape(-1) for k in (1, 2, 3)])
        if gut.mean() < 0.5:  # the gutters are see-through: the alpha is the mask
            return a
        # a card with torn edges: the card's own colour, read in the gutters, is the ground inside it
        cols = np.concatenate([rgb[h // 2 - 2:h // 2 + 3, :].reshape(-1, 3)] + [rgb[:, w * k // 4 - 2:w * k // 4 + 3].reshape(-1, 3) for k in (1, 2, 3)])
        keep = np.concatenate([a[h // 2 - 2:h // 2 + 3, :].reshape(-1)] + [a[:, w * k // 4 - 2:w * k // 4 + 3].reshape(-1) for k in (1, 2, 3)])
        ground = np.median(cols[keep], axis=0)
        return a & (np.sqrt(((rgb - ground) ** 2).sum(axis=2)) > 18)
    corners = np.concatenate([rgb[:6, :6].reshape(-1, 3), rgb[:6, -6:].reshape(-1, 3), rgb[-6:, :6].reshape(-1, 3), rgb[-6:, -6:].reshape(-1, 3)])
    ground = np.median(corners, axis=0)
    return np.sqrt(((rgb - ground) ** 2).sum(axis=2)) > 18


def extent(frac, lo_thr=0.45):
    idx = np.where(frac > lo_thr)[0]
    if len(idx) == 0:
        return None
    # the longest run of rows/columns above the threshold
    runs, start = [], idx[0]
    for p, q in zip(idx, idx[1:]):
        if q != p + 1:
            runs.append((start, p)); start = q
    runs.append((start, idx[-1]))
    return max(runs, key=lambda r: r[1] - r[0])


def fill_spans(m):
    """Fill each row and column between its first and last flag pixel, and keep what both fills cover, so a field colour close
    to the ground (a grey pale) stays inside the flag."""
    def fill(mm):
        out = np.zeros_like(mm)
        for i, row in enumerate(mm):
            idx = np.where(row)[0]
            if len(idx) > row.size * 0.2:
                out[i, idx[0]:idx[-1] + 1] = True
        return out
    return fill(m) & fill(m.T).T


def runs(frac, thr, min_len):
    out, start = [], None
    for i, v in enumerate(list(frac) + [0]):
        if v > thr and start is None:
            start = i
        elif v <= thr and start is not None:
            if i - start >= min_len:
                out.append((start, i))
            start = None
    return out


def cut_by_outline(img, rows, cols):
    """On a see-through sheet, find each flag by its own outline: the bands of rows that hold cloth, then the runs of columns inside
    each band, so flags that are not on an even grid are still cut whole. Returns None when the count does not match."""
    rgba = np.asarray(img.convert('RGBA'))
    a = rgba[..., 3] > 200
    h, w = a.shape
    bands = runs(a.mean(axis=1), 0.04, h // (rows * 3))
    if len(bands) != rows:
        return None
    flags = []
    for y0, y1 in bands:
        segs = runs(a[y0:y1].mean(axis=0), 0.5, w // (cols * 3))
        if len(segs) != cols:
            return None
        for x0, x1 in segs:
            m = a[y0:y1, x0:x1]
            ry = runs(m.mean(axis=1), 0.5, (y1 - y0) // 3)
            fy0, fy1 = (y0 + ry[0][0], y0 + ry[-1][1]) if ry else (y0, y1)
            iy, ix = int((fy1 - fy0) * 0.015) + 2, int((x1 - x0) * 0.015) + 2
            flags.append(img.convert('RGB').crop((x0 + ix, fy0 + iy, x1 - ix, fy1 - iy)).resize((410, 260), Image.LANCZOS))
    return flags


def cut_flags(img, rows=2, cols=4):
    a = np.asarray(img.convert('RGBA'))[..., 3]
    if (a < 100).mean() > 0.05:
        found = cut_by_outline(img, rows, cols)
        if found is not None:
            return found
    return cut_grid(img, rows, cols)


def cut_grid(img, rows=2, cols=4):
    rgba = np.asarray(img.convert('RGBA'))
    h, w = rgba.shape[:2]
    mask = flag_mask(rgba)
    flags = []
    for r in range(rows):
        for c in range(cols):
            y0, y1, x0, x1 = r * h // rows, (r + 1) * h // rows, c * w // cols, (c + 1) * w // cols
            m = fill_spans(mask[y0:y1, x0:x1])
            ry = extent(m.mean(axis=1))
            rx = extent(m.mean(axis=0))
            if not ry or not rx:  # a flag that fills under half its cell (a one-row sheet on a tall canvas)
                ry = ry or extent(m.mean(axis=1), 0.2)
                rx = rx or extent(m.mean(axis=0), 0.2)
            if not ry or not rx:
                flags.append(None); continue
            fy0, fy1, fx0, fx1 = y0 + ry[0], y0 + ry[1], x0 + rx[0], x0 + rx[1]
            iy, ix = int((fy1 - fy0) * 0.015) + 2, int((fx1 - fx0) * 0.015) + 2
            box = (fx0 + ix, fy0 + iy, fx1 - ix, fy1 - iy)
            flags.append(img.convert('RGB').crop(box).resize((410, 260), Image.LANCZOS))
    return flags


def ladder(flag):
    large = flag.resize((82, 52), Image.LANCZOS)
    medium = flag.resize((41, 26), Image.LANCZOS)
    small = flag.resize((10, 7), Image.LANCZOS)
    return large, medium, small


def font(size):
    for name in ['arial.ttf', 'DejaVuSans.ttf']:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def build(sheet, raw_path, out_path):
    img = Image.open(raw_path)
    rows = len(sheet['realms'])
    flags = cut_flags(img, rows)
    cell_w, cell_h = 410, 260
    pad, label_h, lad_h = 18, 34, 62
    label_w = 230
    W = 4 * (cell_w + pad) + pad + label_w
    H = 70 + rows * (label_h + cell_h + lad_h + pad) + 40
    out = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(out)
    title = f"{sheet['number']:02d}  {sheet['family_name']}: treatment {sheet['treatment']}, {sheet['treatment_name']} ({sheet['method']})"
    d.text((pad, 18), title, fill=(235, 230, 215), font=font(26))
    for r, realm in enumerate(sheet['realms']):
        top = 70 + r * (label_h + cell_h + lad_h + pad)
        d.text((pad, top + label_h + 4), realm['name'], fill=(235, 230, 215), font=font(22))
        d.text((pad, top + label_h + 34), realm['tag'], fill=(160, 160, 160), font=font(18))
        for c, group in enumerate(COLS):
            x = pad + label_w + c * (cell_w + pad)
            base = ' (base: starting government)' if realm['start'] == group else ''
            d.text((x, top + 6), NAMES[group] + base, fill=(215, 190, 120) if base else (190, 190, 190), font=font(18))
            f = flags[r * 4 + c]
            if f is None:
                d.text((x, top + label_h + 100), 'not found in the sheet', fill=(220, 80, 80), font=font(18))
                continue
            out.paste(f, (x, top + label_h))
            large, medium, small = ladder(f)
            ly = top + label_h + cell_h + 6
            out.paste(medium.resize((82, 52), Image.NEAREST), (x, ly))
            out.paste(medium, (x + 92, ly + 13))
            out.paste(small.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
            out.paste(small, (x + 220, ly + 22))
            d.text((x + 245, ly + 18), '41x26 (x2, x1)  10x7 (x6, x1)', fill=(150, 150, 150), font=font(13))
    d.text((pad, H - 30), 'Each flag at full size, then its 41 by 26 and 10 by 7 versions enlarged and at their true size. Nothing installed.', fill=(150, 150, 150), font=font(14))
    out.save(out_path, quality=88)
    return [f is not None for f in flags]


if __name__ == '__main__':
    root, briefs_path, number, raw, out = sys.argv[1:6]
    sheets = json.load(open(briefs_path, encoding='utf-8'))
    s = next(x for x in sheets if x['number'] == int(number))
    print(build(s, raw, out))

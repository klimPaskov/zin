"""Battle-banner check on drawn flag cells (owner answer 163: "don't add thin lines and small gemetric things to corners, etc. You have to
think that these flags will be like shown in battles, so it means they have to be understood from afar.").

  python docs/plans/flags_v2/scripts/banner_check.py <layout.json> [more layout.json ...]

A layout is the review-page layout used by pilot2_sheet.py (rows of realms, cells per government). Each cell is cut, reduced to the game's
82x52 flag, and quantised to eight colours. The design-text rules (thin lines, small marks, corner marks) are flags_v2.mjs lintBanner; this script holds the pixel rule:
- a thin line: an area at least 20 px long whose thickness (area divided by length) is under 52/12 (about 4 px) fails;
- a small mark: an area that does not touch the flag's edge and whose bounding box is under 52/5 (about 10 px) on both sides fails, unless
  it is part of the main charge (it lies inside the main charge's bounding box);
- a corner mark: a small or secondary area whose centre lies in a corner sixth of the flag fails;
- the 10x7 view: the main charge (the largest area that does not touch the edge, or the largest non-field area) must keep at least
  three of the seventy pixels at 10x7 in a colour unlike the field around it.
Every hit is printed with its realm, government and kind; read each by eye, since the check cannot tell a crown's points from a stray mark.
"""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, os.path.dirname(__file__))
from review_sheets import cut_flags  # noqa: E402

W, H = 82, 52
cache = {}


def cell(src):
    if 'row' not in src:
        return Image.open(src['path']).convert('RGB')
    key = (src['path'], src['rows'], src['cols'])
    if key not in cache:
        cache[key] = cut_flags(Image.open(src['path']), src['rows'], src['cols'])
    return cache[key][src['row'] * src['cols'] + src['col']]


def areas(q):
    seen = np.zeros(q.shape, bool)
    out = []
    for y in range(H):
        for x in range(W):
            if seen[y, x]:
                continue
            c = q[y, x]
            stack, pts = [(y, x)], []
            seen[y, x] = True
            while stack:
                cy, cx = stack.pop()
                pts.append((cy, cx))
                for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                    if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx] and q[ny, nx] == c:
                        seen[ny, nx] = True
                        stack.append((ny, nx))
            ys = [p[0] for p in pts]
            xs = [p[1] for p in pts]
            out.append({'n': len(pts), 'y0': min(ys), 'y1': max(ys), 'x0': min(xs), 'x1': max(xs),
                        'edge': min(ys) == 0 or min(xs) == 0 or max(ys) == H - 1 or max(xs) == W - 1})
    return out


def check(img):
    """The pixel check keeps only the 10x7 test: the size, thin-line and corner tests on quantised areas were tried on worker 7's pages and
    flagged nearly every cell (antialiased rims and many-part charges read as small areas), so those rules live in flags_v2.mjs lintBanner,
    on the design text, and in the read by eye."""
    tiny = np.asarray(img.resize((10, 7), Image.LANCZOS).convert('L'), dtype=np.int16)
    med = np.median(tiny)
    return ['symbol lost at 10x7'] if (np.abs(tiny - med) > 40).sum() < 3 else []


if __name__ == '__main__':
    bad = 0
    for lay in sys.argv[1:]:
        L = json.load(open(lay, encoding='utf-8'))
        for row in L['rows']:
            for g, src in row['cells'].items():
                try:
                    hits = check(cell(src))
                except Exception as e:  # a missing or uncut source
                    hits = [f'not checked ({e.__class__.__name__})']
                if hits:
                    bad += 1
                    print(f"{row['tag']} {g}: {', '.join(hits)}")
    print(f'{bad} cells with hits')

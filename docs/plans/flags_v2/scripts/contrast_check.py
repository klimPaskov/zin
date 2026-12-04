"""Contrast gate for drawn flag cells (owner answer 171: "contrasts are weird on a lot of portraits, fix this and some still would look weird on
a battlefield", said of the flags). A flag must read as light on dark or dark on light from afar, never as mud.

  python docs/plans/flags_v2/scripts/contrast_check.py <cells.json | layout.json> [--json out.json] [--only TAG-gov,...]

cells.json maps tag -> government -> cell source ({path,row,col,rows,cols} or {path}); a review layout (pilot2_sheet.py) works too.
Each cell is cut with review_sheets.cut_flags, reduced to 164x104, median-filtered and quantised to eight colours. Contrast is the WCAG
ratio of relative luminances, (L1 + 0.05) / (L2 + 0.05), so white on black is 21 and equal colours are 1.
- charge: the main charge is the largest colour area that does not touch the flag's edge (at least 1.5% of the flag); its median colour
  against the median colour of a 3-pixel ring around it (the ground it sits on) must reach CHARGE_MIN (3.0);
- fields: every pair of touching edge areas of at least 6% of the flag must reach FIELD_MIN (1.8), so dark red on black or grey on grey fails;
  two saturated, bright colours whose hues lie HUE_APART (60 degrees) or more apart pass (a red and blue division reads at distance);
- grey: more than GREY_MAX (45%) of the flag in unsaturated mid-tones (saturation under 0.18, value between 0.18 and 0.74; a light silver above that is a metal) fails;
- colour (answer 178): the share of the flag in a real colour (saturation over 0.3, not near black); a cell under MONO_COLOUR (5%) is
  drawn in black, white and grey only, and a run over a whole roster fails when more than MONO_CAP (5) such cells are found;
- distance: the cell reduced to 10x7 and blurred (radius 0.7) must keep DISTANCE_MIN (3) pixels at least 45 levels of luminance away from
  the median, so the silhouette still stands out at battle distance.
The tincture rule itself (light on dark, never colour on colour or metal on metal) is a brief rule and a read by eye: the check measures the
result. A cell with no charge area found (a charge that touches the edges, or many small parts) is reported for a read by eye.
"""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, os.path.dirname(__file__))
from review_sheets import cut_flags  # noqa: E402

CHARGE_MIN, FIELD_MIN, GREY_MAX, DISTANCE_MIN = 3.0, 1.8, 0.45, 3
WHITE_MAX = 245  # a field whose mean is above this on all three channels is pure white (owner, with answer 215)
MONO_COLOUR, MONO_CAP = 0.05, 5  # under 5% real colour is a black, white and grey flag; at most five such cells roster-wide
HUE_APART = 60  # degrees of hue that set two saturated neighbouring fields apart
SAME = 1.12  # two edge areas closer than this in luminance are one tincture split by a charge
MERGE = 48  # palette colours closer than this (RGB distance) are one tincture
W, H = 164, 104
cache = {}


def cell(src):
    if 'row' not in src:
        return Image.open(src['path']).convert('RGB')
    key = (src['path'], src['rows'], src['cols'])
    if key not in cache:
        cache[key] = cut_flags(Image.open(src['path']), src['rows'], src['cols'])
    return cache[key][src['row'] * src['cols'] + src['col']]


def lum(rgb):
    c = np.asarray(rgb, dtype=np.float64) / 255
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]


def ratio(a, b):
    hi, lo = max(a, b), min(a, b)
    return (hi + 0.05) / (lo + 0.05)


def components(q):
    from scipy import ndimage  # noqa: PLC0415
    out = []
    for c in np.unique(q):
        lab, n = ndimage.label(q == c)
        for i in range(1, n + 1):
            m = lab == i
            ys, xs = np.nonzero(m)
            out.append({'mask': m, 'n': int(m.sum()), 'edge': bool(ys.min() == 0 or xs.min() == 0 or ys.max() == H - 1 or xs.max() == W - 1),
                        'span': bool(xs.max() - xs.min() > 0.95 * W or ys.max() - ys.min() > 0.95 * H)})
    return out


def dilate(m, r):
    return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2 * r + 1))) > 0


def measure(img):
    small = img.convert('RGB').resize((W, H), Image.LANCZOS).filter(ImageFilter.MedianFilter(3))
    rgb = np.asarray(small, dtype=np.float64)
    L = lum(rgb)
    q = np.asarray(small.quantize(8), dtype=np.int16)
    # One tincture is often split into two or three near-identical palette colours (antialiasing, a faint finish); merge them, or a
    # field would read as touching itself and a charge as standing on its own shade.
    labels = list(np.unique(q))
    mean = {c: rgb[q == c].mean(axis=0) for c in labels}
    parent = {c: c for c in labels}

    def root(c):
        while parent[c] != c:
            c = parent[c]
        return c
    for i, a in enumerate(labels):
        for b in labels[i + 1:]:
            if np.linalg.norm(mean[a] - mean[b]) < MERGE:
                parent[root(b)] = root(a)
    q = np.vectorize(root)(q)
    comps = components(q)
    res = {}
    inner = [c for c in comps if not c['edge'] and c['n'] > 0.015 * W * H]
    if not inner:
        # A charge that reaches an edge (a beast across a chief, a tall tower): the largest area that is neither a band nor a pale.
        inner = [c for c in comps if not c['span'] and 0.015 * W * H < c['n'] < 0.3 * W * H]
    if inner:
        ch = max(inner, key=lambda c: c['n'])
        ring = dilate(ch['mask'], 3) & ~ch['mask']
        res['charge'] = round(ratio(float(np.median(L[ch['mask']])), float(np.median(L[ring]))), 2)
    hsv = np.asarray(small.convert('HSV'), dtype=np.float64) / 255
    fields = [c for c in comps if c['edge'] and c['n'] > 0.06 * W * H]
    worst = None
    for i, a in enumerate(fields):
        da = dilate(a['mask'], 2)
        for b in fields[i + 1:]:
            if (da & b['mask']).any():
                r = ratio(float(np.median(L[a['mask']])), float(np.median(L[b['mask']])))
                # Two saturated colours of clearly different hue (red beside blue) read apart at distance; grey, black or a dulled colour
                # beside another dark one (dark red on black, grey on grey) does not.
                ha, hb = (np.median(hsv[..., k][x['mask']]) for x in (a, b) for k in (0,))
                sa, sb = (np.median(hsv[..., 1][x['mask']]) for x in (a, b))
                va, vb = (np.median(hsv[..., 2][x['mask']]) for x in (a, b))
                dh = min(abs(ha - hb), 1 - abs(ha - hb)) * 360
                if min(sa, sb) > 0.45 and min(va, vb) > 0.35 and dh >= HUE_APART:
                    r = max(r, FIELD_MIN)
                if r < SAME:  # one tincture cut in two by a charge or an ordinary is not two fields
                    continue
                worst = r if worst is None else min(worst, r)
    if worst is not None:
        res['fields'] = round(worst, 2)
    res['grey'] = round(float(((hsv[..., 1] < 0.18) & (hsv[..., 2] > 0.18) & (hsv[..., 2] < 0.74)).mean()), 2)
    # Answer 178 ("don't use this much white and black only flags"): the share of the flag in a real colour (saturation over 0.3, not near
    # black). A cell under MONO_COLOUR is drawn in black, white and grey only; the roster may hold MONO_CAP such cells at most.
    res['colour'] = round(float(((hsv[..., 1] > 0.3) & (hsv[..., 2] > 0.2)).mean()), 2)
    tiny = np.asarray(img.resize((10, 7), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.7)).convert('L'), dtype=np.int16)
    res['distance'] = int((np.abs(tiny - np.median(tiny)) > 45).sum())
    fails = []
    if 'charge' not in res:
        fails.append('no charge area found (read by eye)')
    elif res['charge'] < CHARGE_MIN:
        fails.append(f"charge {res['charge']}:1")
    if res.get('fields', 99) < FIELD_MIN:
        fails.append(f"fields {res['fields']}:1")
    if res['grey'] > GREY_MAX:
        fails.append(f"grey {int(res['grey'] * 100)}%")
    if res['distance'] < DISTANCE_MIN:
        fails.append(f"distance {res['distance']}px")
    # Owner, with answer 215: "avoid using pure white background." The field (the largest area touching the edge) may not be pure white:
    # a mean above WHITE_MAX on all three channels fails; use off-white, cream, undyed linen or the real flag's own colour.
    if fields:
        fld = max(fields, key=lambda c: c['n'])
        mean = rgb[fld['mask']].mean(axis=0)
        res['field_rgb'] = [int(v) for v in mean]
        if (mean > WHITE_MAX).all():
            fails.append('pure white field')
    return res, fails


def sources(path):
    d = json.load(open(path, encoding='utf-8'))
    if 'rows' in d:
        return {r['tag']: {g: s for g, s in r['cells'].items() if s} for r in d['rows']}
    return d


if __name__ == '__main__':
    args = sys.argv[1:]
    out = args[args.index('--json') + 1] if '--json' in args else None
    only = set(args[args.index('--only') + 1].split(',')) if '--only' in args else None
    report, bad = {}, 0
    for p in [a for i, a in enumerate(args) if not a.startswith('--') and (i == 0 or args[i - 1] not in ('--json', '--only'))]:
        for tag, cells in sources(p).items():
            for g, src in cells.items():
                if only and f'{tag}-{g}' not in only:
                    continue
                try:
                    res, fails = measure(cell(src))
                except Exception as e:  # noqa: BLE001
                    res, fails = {}, [f'not checked ({e.__class__.__name__})']
                report[f'{tag}-{g}'] = {**res, 'fails': fails}
                if fails:
                    bad += 1
                    print(f"{tag} {g}: {', '.join(fails)}  {res}")
    mono = sorted(k for k, v in report.items() if v.get('colour', 1) < MONO_COLOUR)
    print(f'black, white and grey only: {len(mono)} cells (roster cap {MONO_CAP}){": " + ", ".join(mono) if mono else ""}')
    if len(mono) > MONO_CAP:
        bad += 1
        print(f'FAIL: more than {MONO_CAP} cells in black, white and grey only (answer 178)')
    print(f'{bad} of {len(report)} cells fail')
    if out:
        json.dump(report, open(out, 'w', encoding='utf-8'), indent=0)

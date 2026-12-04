"""Automatic guide lines for the parallel-projection check of a ship input picture (owner answers 183 and 190; the 3D
guide's preflight, 3ea44b8f7). Reading edge points by eye is too coarse to judge a degree, so this finds the long straight
edges itself (Canny and probabilistic Hough on the picture flattened on light grey), keeps those in the hull band (the lower
part of the ship, below the sails) as lengthwise edges and the near-vertical ones anywhere as uprights, extends every one
across the picture in its group's colour, and reports each group's length-weighted angle spread (10th to 90th percentile).
In a parallel projection the lengthwise edges of the castles and decks share one angle and the uprights stay vertical; under
perspective they fan. A hull's sheer is curved by design, so lengthwise hull segments agree only approximately: the reviewer
reads the castle-box edges and the masts on the overlay as the strict test. tools/content/assets_bulk/guide_lines.py takes
hand-picked edges for a second opinion.

  python -B tools/content/assets_bulk/guide_lines_auto.py <picture.png> <overlay.png> [band_from=0.55]
"""
import json
import math
import sys

import cv2
import numpy as np
from PIL import Image

GROUND = (214, 214, 212)
SPREAD_MAX_LONG = 3.0   # degrees, 10th to 90th percentile, lengthwise edges in the hull band
OFF_VERTICAL_MAX = 1.5  # degrees, length-weighted mean of the uprights from vertical


def flatten(path):
    im = Image.open(path).convert("RGBA")
    ground = Image.new("RGBA", im.size, GROUND + (255,))
    return np.array(Image.alpha_composite(ground, im).convert("RGB")), np.array(im)[:, :, 3]


def wpercentile(vals, weights, q):
    order = np.argsort(vals)
    v, w = np.array(vals)[order], np.array(weights)[order]
    c = np.cumsum(w) / w.sum()
    return float(np.interp(q / 100, c, v))


def main():
    src, out = sys.argv[1], sys.argv[2]
    band_from = float(sys.argv[3]) if len(sys.argv) > 3 else 0.55
    rgb, alpha = flatten(src)
    H, W = alpha.shape
    ys, xs = np.where(alpha > 128) if alpha.max() > 0 and (alpha < 255).any() else np.where(np.abs(rgb.astype(int) - GROUND).sum(2) > 40)
    top, bottom, left, right = ys.min(), ys.max(), xs.min(), xs.max()
    band_top = int(top + (bottom - top) * band_from)
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
    edges = cv2.Canny(cv2.GaussianBlur(gray, (3, 3), 0), 60, 160)
    min_len = int(0.08 * (right - left))
    lines = cv2.HoughLinesP(edges, 1, np.pi / 720, threshold=80, minLineLength=min_len, maxLineGap=4)
    longs, ups = [], []
    for x1, y1, x2, y2 in (np.asarray(lines).reshape(-1, 4) if lines is not None else []):
        ang = math.degrees(math.atan2(y2 - y1, x2 - x1)) % 180
        length = math.hypot(x2 - x1, y2 - y1)
        if abs(ang - 90) < 5:
            ups.append((x1, y1, x2, y2, ang, length))
        elif (ang < 35 or ang > 145) and min(y1, y2) >= band_top:
            longs.append((x1, y1, x2, y2, ang if ang < 90 else ang - 180, length))
    over = rgb.copy()
    for group, col in ((longs, (220, 40, 40)), (ups, (20, 160, 60))):
        for x1, y1, x2, y2, ang, length in group:
            dx, dy = x2 - x1, y2 - y1
            n = math.hypot(dx, dy) or 1
            e = W + H
            cv2.line(over, (int(x1 - dx / n * e), int(y1 - dy / n * e)), (int(x1 + dx / n * e), int(y1 + dy / n * e)), col, 1, cv2.LINE_AA)
            cv2.line(over, (int(x1), int(y1)), (int(x2), int(y2)), col, 4, cv2.LINE_AA)
    cv2.line(over, (0, band_top), (W, band_top), (60, 60, 220), 1)
    rep = {}
    if longs:
        a, w = [l[4] for l in longs], [l[5] for l in longs]
        p10, p90 = wpercentile(a, w, 10), wpercentile(a, w, 90)
        rep["long"] = {"edges": len(longs), "p10": round(p10, 2), "p90": round(p90, 2), "spread": round(p90 - p10, 2), "pass": p90 - p10 <= SPREAD_MAX_LONG}
    if ups:
        a, w = [l[4] for l in ups], [l[5] for l in ups]
        mean = float(np.average(a, weights=w))
        sp = wpercentile(a, w, 90) - wpercentile(a, w, 10)
        rep["up"] = {"edges": len(ups), "off_vertical": round(abs(mean - 90), 2), "spread": round(sp, 2), "pass": abs(mean - 90) <= OFF_VERTICAL_MAX and sp <= 2 * OFF_VERTICAL_MAX}
    y = 30
    for g, r in rep.items():
        txt = f"{g}: {r['edges']} edges, spread {r['spread']} deg" + (f", off vertical {r['off_vertical']} deg" if g == 'up' else '') + f" -> {'PASS' if r['pass'] else 'FAIL'}"
        cv2.rectangle(over, (8, y - 24), (8 + 14 * len(txt), y + 8), (255, 255, 255), -1)
        cv2.putText(over, txt, (14, y), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (220, 40, 40) if g == 'long' else (20, 160, 60), 2, cv2.LINE_AA)
        y += 40
    Image.fromarray(over).save(out)
    rep["pass"] = all(r["pass"] for r in rep.values()) if rep else False
    print(json.dumps(rep))


if __name__ == "__main__":
    main()

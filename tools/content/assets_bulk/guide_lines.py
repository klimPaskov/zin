"""The parallel-projection check of a 3D input picture (owner answers 183 and 190; the 3D guide's preflight, 3ea44b8f7).

Every ship input is drawn in a parallel projection: edges that are parallel on the ship stay parallel in the picture. This
tool draws guide lines along edges the reviewer reads off the picture (rails, deck edges, castle tops, waterline, keel, masts),
each extended across the whole image and coloured by group, and reports each group's angles. A group of edges that are
parallel on the ship must agree within TOLERANCE degrees; the uprights group (masts, sternpost) must also stay within
TOLERANCE of vertical. The overlay is what the lead checks before the owner sees anything.

  python -B tools/content/assets_bulk/guide_lines.py <picture.png> <edges.json> <overlay.png>

edges.json: {"edges": [{"group": "long", "name": "near rail", "p1": [x, y], "p2": [x, y]}, ...]} in the picture's pixels.
Groups: "long" (lengthwise edges), "cross" (athwartship edges such as castle fronts), "up" (masts and other uprights).
"""
import json
import math
import sys

from PIL import Image, ImageDraw, ImageFont

TOLERANCE = 1.5
COLOURS = {"long": (230, 40, 40), "cross": (30, 120, 230), "up": (20, 170, 60)}


def angle(p1, p2):
    a = math.degrees(math.atan2(p2[1] - p1[1], p2[0] - p1[0]))
    return (a + 180) % 180


def spread(angles):
    # Angles live on a 180-degree circle; measure the spread about the circular mean.
    rad = [math.radians(2 * a) for a in angles]
    mean = math.degrees(math.atan2(sum(map(math.sin, rad)), sum(map(math.cos, rad)))) / 2 % 180
    dev = [min(abs(a - mean), 180 - abs(a - mean)) for a in angles]
    return mean, max(dev) * 2 if dev else 0.0


def main():
    src, edges_file, out = sys.argv[1:4]
    edges = json.load(open(edges_file, encoding="utf-8"))["edges"]
    im = Image.open(src).convert("RGB")
    W, H = im.size
    d = ImageDraw.Draw(im)
    try:
        f = ImageFont.truetype("arial.ttf", 22)
    except OSError:
        f = ImageFont.load_default()
    report, ok = {}, True
    for e in edges:
        (x1, y1), (x2, y2) = e["p1"], e["p2"]
        dx, dy = x2 - x1, y2 - y1
        n = math.hypot(dx, dy) or 1
        ext = (W + H) * 2
        a = (x1 - dx / n * ext, y1 - dy / n * ext)
        b = (x1 + dx / n * ext, y1 + dy / n * ext)
        col = COLOURS.get(e["group"], (200, 200, 0))
        d.line([a, b], fill=col, width=2)
        d.line([(x1, y1), (x2, y2)], fill=col, width=5)
        e["angle"] = round(angle(e["p1"], e["p2"]), 2)
    for g in sorted({e["group"] for e in edges}):
        angs = [e["angle"] for e in edges if e["group"] == g]
        mean, sp = spread(angs)
        res = {"edges": len(angs), "mean": round(mean, 2), "spread": round(sp, 2), "pass": sp <= TOLERANCE}
        if g == "up":
            off = min(abs(mean - 90), 180 - abs(mean - 90))
            res["off_vertical"] = round(off, 2)
            res["pass"] = res["pass"] and off <= TOLERANCE
        ok = ok and res["pass"]
        report[g] = res
    y = 10
    for g, r in report.items():
        d.rectangle([8, y - 2, 620, y + 26], fill=(255, 255, 255))
        d.text((12, y), f"{g}: {r['edges']} edges, spread {r['spread']} deg{', off vertical ' + str(r['off_vertical']) if 'off_vertical' in r else ''} -> {'PASS' if r['pass'] else 'FAIL'}", fill=COLOURS.get(g, (0, 0, 0)), font=f)
        y += 32
    im.save(out)
    print(json.dumps({"pass": ok, "groups": report, "edges": [{k: e[k] for k in ("group", "name", "angle")} for e in edges]}, indent=1))


if __name__ == "__main__":
    main()

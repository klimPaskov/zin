"""3D input pictures of ships (owner answers 183 and 184): the reference comparison sheet and the flat-ground input.

For one candidate, writes
  docs/assets/zin_ships/meshy_input/<asset>.png   the candidate flattened on the flat light grey ground the brief asks for
                                                  (alpha composite only; nothing is drawn)
  docs/assets/zin_ships/compare/<asset>.jpg       the candidate beside every reference of its ship in refs.json, at the same
                                                  height, each labelled with title, creator, date and licence
so the approver sees the research behind the picture (kit checklist, hoi4-feature-assets unit-visuals-and-3d-handoff.md).

  python -B tools/content/assets_bulk/ship_compare.py <candidate.png> <ship: warship|galley> [label] [--only=<reference file part>]
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
GROUND = (214, 214, 212)
H = 520          # height of every picture on the sheet
PAD = 16
CAPTION = 82


def font(size):
    for name in ("georgia.ttf", "DejaVuSerif.ttf", "arial.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def flatten(path):
    im = Image.open(path).convert("RGBA")
    ground = Image.new("RGBA", im.size, GROUND + (255,))
    return Image.alpha_composite(ground, im).convert("RGB")


def fit(im, h=H):
    return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)


def wrap(draw, text, f, width):
    words, lines, line = text.split(), [], ""
    for w in words:
        t = (line + " " + w).strip()
        if draw.textlength(t, font=f) <= width:
            line = t
        else:
            lines.append(line)
            line = w
    lines.append(line)
    return lines[:4]


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--only=")]
    only = next((a[7:] for a in sys.argv[1:] if a.startswith("--only=")), None)
    cand, ship = Path(args[0]), args[1]
    label = args[2] if len(args) > 2 else cand.stem
    # --only=<part of a file name>: the copied ship's own photograph alone (owner answer 196: copy one ship exactly).
    refs = [r for r in json.loads((ROOT / "docs/plans/assets_bulk/ships/refs.json").read_text(encoding="utf-8")) if r["ship"] == ship and (not only or only in r["file"])]
    flat = flatten(cand)
    out_in = ROOT / "docs/assets/zin_ships/meshy_input" / f"{cand.stem.rsplit('-v', 1)[0]}.png"
    out_in.parent.mkdir(parents=True, exist_ok=True)
    flat.save(out_in)
    panels = [(fit(flat), f"{label} (generated, for the 3D tool)")]
    for r in refs:
        panels.append((fit(Image.open(ROOT / r["file"]).convert("RGB")), f"{r['title']}. {r['creator']}, {r['date']}. {r['licence']}."))
    # Candidate on the first row, the references on the second, so each stays large.
    rows = [panels[:1], panels[1:]]
    small = lambda p: fit(p[0], H * 2 // 3)
    rows[1] = [(small(p), p[1]) for p in rows[1]]
    width = max(sum(p[0].width for p in row) + PAD * (len(row) + 1) for row in rows)
    height = sum(row[0][0].height + CAPTION + PAD for row in rows) + PAD + 40
    sheet = Image.new("RGB", (width, height), (34, 35, 38))
    d = ImageDraw.Draw(sheet)
    d.text((PAD, 10), f"{label}: the generated picture (top) beside its references (bottom)", fill=(235, 235, 235), font=font(22))
    y = 40 + PAD
    for row in rows:
        x = PAD
        for im, cap in row:
            sheet.paste(im, (x, y))
            for i, line in enumerate(wrap(d, cap, font(15), im.width)):
                d.text((x, y + im.height + 4 + i * 18), line, fill=(220, 220, 220), font=font(15))
            x += im.width + PAD
        y += row[0][0].height + CAPTION + PAD
    out = ROOT / "docs/assets/zin_ships/compare" / f"{cand.stem}.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out, quality=90)
    print(json.dumps({"compare": str(out.relative_to(ROOT)).replace("\\", "/"), "input": str(out_in.relative_to(ROOT)).replace("\\", "/")}))


if __name__ == "__main__":
    main()

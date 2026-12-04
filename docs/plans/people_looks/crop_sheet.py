"""The measured crop standard's two sheets (crop.py; .claude/skills/hoi4-character-art-direction section 7).

    python -B docs/plans/people_looks/crop_sheet.py overlay <out.jpg> <landmarks_out.json> <full.png> ...
        every figure with its landmarks drawn (eye line red, eye centre dot, chin blue, head top green) and the standard's crop box
        (yellow); landmarks_out.json records each figure's landmarks as fractions, so a reviewed detection can be kept in landmarks.json
    python -B docs/plans/people_looks/crop_sheet.py crops <out.jpg> <full.png> ...
        every crop at 156x210 and 65x67 in rows, labelled, with a second strip of the 156x210 crops carrying the eye line, which must
        form one straight row across the sheet
Code only slices and draws on copies; the pixels of the crops are the generated pictures'.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import crop  # noqa: E402


def font(size):
    for name in ("arial.ttf", "georgia.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def label(path):
    return os.path.splitext(os.path.basename(path))[0].replace("_look", "").replace("-v", " v")


def overlay(out, lm_out, files):
    cells, record = [], {}
    for p in files:
        im = Image.open(p).convert("RGB")
        w, h = im.size
        try:
            lm = crop.landmarks(p, (w, h))
            box, bent = crop.standard_box(lm, w, h)
        except RuntimeError as e:
            lm, box, bent = None, None, [str(e)]
        s = 300 / w
        v = im.resize((300, round(h * s)))
        d = ImageDraw.Draw(v)
        if lm:
            (ex, ey), chin, top = lm["eye"], lm["chin"], lm["top"]
            d.line([(0, ey * s), (300, ey * s)], fill=(255, 40, 40), width=1)
            d.ellipse([ex * s - 3, ey * s - 3, ex * s + 3, ey * s + 3], outline=(255, 40, 40), width=2)
            d.line([(ex * s - 40, chin * s), (ex * s + 40, chin * s)], fill=(60, 140, 255), width=2)
            d.line([(ex * s - 40, top * s), (ex * s + 40, top * s)], fill=(60, 220, 90), width=2)
            d.rectangle([box[0] * s, box[1] * s, box[2] * s, box[3] * s], outline=(255, 220, 0), width=2)
            record[os.path.splitext(os.path.basename(p))[0]] = {"eye": [round(ex / w, 4), round(ey / h, 4)], "chin": round(chin / h, 4), "top": round(top / h, 4), "source": lm["source"], "bent": bent}
        head = v.crop((0, max(0, round((lm["top"] if lm else 0) * s) - 40), 300, min(v.height, round((lm["chin"] if lm else h * 0.4) * s) + 60))) if lm else v.crop((0, 0, 300, 300))
        head = head.resize((300, round(head.height * 300 / head.width))) if head.width else head
        cells.append((p, v, head, lm, bent))
    cw, pad, top_h = 620, 10, 26
    rows = [cells[i:i + 4] for i in range(0, len(cells), 4)]
    row_h = [max(max(c[1].height, c[2].height) for c in r) + top_h + pad for r in rows]
    sheet = Image.new("RGB", (4 * cw + pad, sum(row_h) + pad), (24, 22, 26))
    d = ImageDraw.Draw(sheet)
    y = pad
    for r, rh in zip(rows, row_h):
        for i, (p, v, head, lm, bent) in enumerate(r):
            x = pad + i * cw
            d.text((x, y), f"{label(p)}  {lm['source'] if lm else 'NOT MEASURED'}{'  BENT' if bent else ''}", fill=(236, 230, 216), font=font(15))
            sheet.paste(v, (x, y + top_h))
            sheet.paste(head, (x + 305, y + top_h))
        y += rh
    sheet.save(out, quality=88)
    json.dump(record, open(lm_out, "w", encoding="utf-8"), indent=1)


def crops(out, files):
    tiles = []
    for p in files:
        im = Image.open(p).convert("RGB")
        try:
            box = crop.crop_box(p, im.size)
        except RuntimeError:
            continue
        tiles.append((p, im.crop(box)))
    per, pad, lab = 8, 12, 18
    rows = [tiles[i:i + per] for i in range(0, len(tiles), per)]
    cell_w = 156 + 8 + 65 + pad
    sheet = Image.new("RGB", (per * cell_w + pad, len(rows) * (210 + lab + pad) * 2 + pad), (24, 22, 26))
    d = ImageDraw.Draw(sheet)
    y = pad
    for r in rows:
        for i, (p, c) in enumerate(r):
            x = pad + i * cell_w
            d.text((x, y), label(p)[:28], fill=(236, 230, 216), font=font(12))
            sheet.paste(c.resize((156, 210), Image.LANCZOS), (x, y + lab))
            sheet.paste(c.resize((65, 67), Image.LANCZOS), (x + 164, y + lab))
        y += 210 + lab + pad
        # the same row with the standard's eye line drawn: one straight line across
        for i, (p, c) in enumerate(r):
            x = pad + i * cell_w
            t = c.resize((156, 210), Image.LANCZOS)
            ImageDraw.Draw(t).line([(0, round(crop.EYE_LINE * 210)), (156, round(crop.EYE_LINE * 210))], fill=(255, 40, 40), width=1)
            sheet.paste(t, (x, y + lab))
        d.text((pad, y), "eye line check", fill=(170, 160, 140), font=font(12))
        y += 210 + lab + pad
    sheet.save(out, quality=90)


def grid(out, files, region=None):
    """A measuring sheet: each figure's head region enlarged with a labelled grid in fractions of the whole picture (a line every 0.01 of
    the height, every 0.02 of the width), the detected marks drawn in (eye red, chin blue, top green), so the four landmarks are read off,
    not guessed. region: (y0, y1) fractions to show; by default from above the detected top to below the detected chin."""
    tiles = []
    for p in files:
        im = Image.open(p).convert("RGB")
        w, h = im.size
        try:
            lm = crop.landmarks(p, (w, h))
        except RuntimeError:
            lm = None
        if region:
            y0f, y1f = region
        elif lm:
            y0f, y1f = max(0.0, lm["top"] / h - 0.06), min(1.0, lm["chin"] / h + 0.06)
        else:
            y0f, y1f = 0.0, 0.45
        cx = lm["eye"][0] / w if lm else 0.5
        span = (y1f - y0f) * h
        x0f = max(0.0, cx - span * 0.6 / w)
        x1f = min(1.0, cx + span * 0.6 / w)
        c = im.crop((round(x0f * w), round(y0f * h), round(x1f * w), round(y1f * h)))
        s = 560 / c.height
        c = c.resize((round(c.width * s), 560))
        d = ImageDraw.Draw(c)
        f = font(11)
        for k in range(int(y0f * 100), int(y1f * 100) + 1):
            yy = (k / 100 * h - y0f * h) * s
            d.line([(0, yy), (c.width, yy)], fill=(255, 255, 255) if k % 5 == 0 else (120, 120, 120), width=1)
            if k % 2 == 0:
                d.text((2, yy - 12), f"{k / 100:.2f}", fill=(255, 255, 0), font=f)
        for k in range(int(x0f * 50), int(x1f * 50) + 1):
            xx = (k / 50 * w - x0f * w) * s
            d.line([(xx, 0), (xx, 8)], fill=(255, 255, 0), width=1)
            d.text((xx - 10, 10), f"{k / 50:.2f}", fill=(255, 255, 0), font=f)
        if lm:
            for (yv, col) in ((lm["eye"][1], (255, 40, 40)), (lm["chin"], (60, 140, 255)), (lm["top"], (60, 220, 90))):
                yy = (yv - y0f * h) * s
                d.line([(c.width - 30, yy), (c.width, yy)], fill=col, width=3)
            ex = (lm["eye"][0] - x0f * w) * s
            d.line([(ex, c.height - 20), (ex, c.height)], fill=(255, 40, 40), width=3)
        tiles.append((p, c))
    per, pad, lab = 4, 10, 20
    rows = [tiles[i:i + per] for i in range(0, len(tiles), per)]
    cw = max(t.width for _, t in tiles) + pad
    sheet = Image.new("RGB", (per * cw + pad, len(rows) * (560 + lab + pad) + pad), (24, 22, 26))
    d = ImageDraw.Draw(sheet)
    for ri, r in enumerate(rows):
        for i, (p, t) in enumerate(r):
            x, y = pad + i * cw, pad + ri * (560 + lab + pad)
            d.text((x, y), label(p), fill=(236, 230, 216), font=font(14))
            sheet.paste(t, (x, y + lab))
    sheet.save(out, quality=90)


if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "grid":
        grid(sys.argv[2], sys.argv[3:])
    elif mode == "overlay":
        overlay(sys.argv[2], sys.argv[3], sys.argv[4:])
    elif mode == "crops":
        crops(sys.argv[2], sys.argv[3:])

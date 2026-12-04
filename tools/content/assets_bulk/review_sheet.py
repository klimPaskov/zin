"""Bulk asset redraw (owner answer 169): review pages for the owner and the lead.

Lays the cut pictures of a family out at game size and enlarged, each with the name of the content it serves, on one JPEG
page. Labels are drawn only on these review pages, never on game art. Code here only places and scales the cut pictures.

    python -B tools/content/assets_bulk/review_sheet.py focus <out.jpg> <title> <label|png>...   (100x88 icons: 1x and 2x)
    python -B tools/content/assets_bulk/review_sheet.py idea  <out.jpg> <title> <label|png>...   (65x67 plates: 1x and 3x)
    python -B tools/content/assets_bulk/review_sheet.py event <out.jpg> <title> <label|png>...   (420x352 pictures at 1x)
    python -B tools/content/assets_bulk/review_sheet.py auto  <out.jpg> <title> <label|png>...   (any family: scaled to about 150 px tall)
"""
import sys
from PIL import Image, ImageDraw, ImageFont

BG, FG, DIM = (34, 34, 38), (236, 228, 210), (150, 146, 138)
SCALE = {'focus': 2, 'idea': 3, 'event': 1}
COLS = {'focus': 4, 'idea': 4, 'event': 3}


def font(size):
    for name in ('C:/Windows/Fonts/georgia.ttf', 'C:/Windows/Fonts/arial.ttf'):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def wrap(draw, text, f, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines[:3]


def page(kind, out, title, items):
    imgs = [(label, Image.open(p).convert('RGBA')) for label, p in items]
    w, h = imgs[0][1].size
    if kind == 'auto':  # any family: enlarge small art to about 150 px tall, at most 6 times, and lay out by width
        s = max(1, min(6, -(-140 // h)))
        cols = 4 if w * s < 300 else 3
    else:
        s, cols = SCALE[kind], COLS[kind]
    big_w, big_h = w * s, h * s
    small = s > 1
    cell_w = max(big_w + (w + 12 if small else 0), 230)
    label_h = 54
    cell_h = big_h + label_h
    pad = 24
    tf = font(22)
    probe = ImageDraw.Draw(Image.new('RGB', (10, 10)))
    tw = pad + cols * (cell_w + pad) - 2 * pad
    title_lines = wrap(probe, title, tf, tw)
    head = 30 + 28 * len(title_lines)
    rows = (len(imgs) + cols - 1) // cols
    W, H = pad + cols * (cell_w + pad), head + rows * (cell_h + pad) + pad
    sheet = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(sheet)
    for j, line in enumerate(title_lines):
        d.text((pad, 16 + 28 * j), line, font=tf, fill=FG)
    lf = font(15)
    for i, (label, im) in enumerate(imgs):
        x = pad + (i % cols) * (cell_w + pad)
        y = head + (i // cols) * (cell_h + pad)
        big = im.resize((big_w, big_h), Image.NEAREST if s > 1 else Image.LANCZOS)
        sheet.paste(big, (x, y), big)
        if small:  # the game size beside the enlarged copy
            sheet.paste(im, (x + big_w + 12, y + big_h - h), im)
        for j, line in enumerate(wrap(d, label, lf, cell_w)):
            d.text((x, y + big_h + 6 + j * 17), line, font=lf, fill=FG if j == 0 else DIM)
    sheet.save(out, quality=90)
    print(out, sheet.size)


if __name__ == '__main__':
    kind, out, title, *rest = sys.argv[1:]
    page(kind, out, title, [tuple(a.split('|', 1)) for a in rest])

"""People looks lane (owner answer 231): one review page per people.

A title line, a row of the people's accepted reference pictures, then the numbered full-body options in rows of four.
Usage: python -B docs/plans/people_looks/page.py <out.jpg> "<title>" [--reflabel=text] [--optlabel=text] [--withcrop] --refs label=path ... --opts path ...
Pages that show film stills stay out of git (docs/reference/originals/people_looks/pages/, ignored): the repository is public.
Never pass the owner's original drawings (docs/reference/originals/) as a reference: they stay private.
"""
import sys
from PIL import Image, ImageDraw, ImageFont

BG, INK, SUB = (24, 22, 26), (236, 230, 216), (170, 160, 140)


def font(size, bold=False):
    for name in (("georgiab.ttf" if bold else "georgia.ttf"), "arial.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def main(argv):
    out, title = argv[0], argv[1]
    refs, opts, mode, withcrop = [], [], None, False
    reflabel = "Reference (accepted ZIN pictures of this people)"
    optlabel = "Options: one full-body look each, drawn one per request"
    for a in argv[2:]:
        if a.startswith("--optlabel="):
            optlabel = a.split("=", 1)[1]
        elif a.startswith("--reflabel="):
            reflabel = a.split("=", 1)[1]
        elif a == "--withcrop":
            withcrop = True
        elif a in ("--refs", "--opts"):
            mode = a
        elif mode == "--refs":
            refs.append(a.split("=", 1))
        else:
            opts.append(a)
    cols, ow, oh, pad = (3, 400, 600, 18) if withcrop else (4, 480, 720, 18)
    cropw = 260 if withcrop else 0
    rh = 300
    rows = (len(opts) + cols - 1) // cols
    W = cols * (ow + cropw) + (cols + 1) * pad + (cols * 8 if withcrop else 0)
    tf = font(34, True)
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    lines, cur = [], ""
    for word in title.split(" "):
        test = (cur + " " + word).strip()
        if probe.textlength(test, font=tf) > W - 2 * pad and cur:
            lines.append(cur)
            cur = word
        else:
            cur = test
    lines.append(cur)
    top = 18 + 44 * len(lines) + 8
    H = top + (rh + 40 if refs else 0) + 40 + rows * (oh + 50) + pad
    page = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(page)
    for i, line in enumerate(lines):
        d.text((pad, 18 + 44 * i), line, fill=INK, font=tf)
    y = top
    if refs:
        d.text((pad, y), reflabel, fill=SUB, font=font(22))
        y += 32
        x = pad
        for label, p in refs:
            im = Image.open(p).convert("RGB")
            im.thumbnail((rh, rh), Image.LANCZOS)
            page.paste(im, (x, y))
            d.text((x, y + im.height + 2), label, fill=SUB, font=font(16))
            x += im.width + pad
        y += rh + 40
    d.text((pad, y), optlabel, fill=SUB, font=font(22))
    y += 36
    for i, p in enumerate(opts):
        im = Image.open(p).convert("RGB").resize((ow, oh), Image.LANCZOS)
        x = pad + (i % cols) * (ow + cropw + 8 * withcrop + pad)
        yy = y + (i // cols) * (oh + 50)
        page.paste(im, (x, yy))
        if withcrop:
            sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
            from crop import crop_box
            full = Image.open(p).convert("RGB")
            c = full.crop(crop_box(p, full.size)).resize((cropw, round(cropw * 210 / 156)), Image.LANCZOS)
            page.paste(c, (x + ow + 8, yy))
            g = full.crop(crop_box(p, full.size)).resize((156, 210), Image.LANCZOS)
            page.paste(g, (x + ow + 8, yy + c.height + 10))
        d.text((x + 4, yy + oh + 6), str(i + 1), fill=INK, font=font(30, True))
    page.save(out, quality=90)
    print(out, page.size)


if __name__ == "__main__":
    main(sys.argv[1:])

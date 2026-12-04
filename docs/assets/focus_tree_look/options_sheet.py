"""Render stage only, never shipped: the options sheet for the focus tree's backdrop and exclusive link (the lead, 4 December 2026).
Each backdrop is laid as the game lays the tree window's own sprite (one painting stretched over the window, which stays put while the
tree scrolls: 1920 x 1080 here), the lifted tree (tree_cutout.py) over it at native size, and the exclusive link (link_parts.py, cut
as the kit will cut it) over every exclusive pair, centred where the renderer put its mark and reaching the two focuses. The renderer
draws only the middle mark and never the line (hoi4-agent-tools 4.21.0), so the link on this sheet is a render-stage stand-in: its
parts are the game's, its placement follows the base game's item (the mark in the middle, the ends at the item's ends).

Usage: python options_sheet.py <tree_cutout.png> <link drawing.png> <out.jpg> <crop x,y,w,h> <mark x,y> [<mark x,y> ...] -- <backdrop.png> ...
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, __file__.rsplit("/", 1)[0].rsplit("\\", 1)[0])
from link_parts import textures, assemble  # noqa: E402

SCREEN = (1920, 1080)
OVERLAP = 4  # each end laps this far over its focus's plaque, as the base game's ends do


def pair_width(alpha, mx, my):
    """The gap between the two focuses on the mark's row: the nearest opaque tree pixels left and right of the mark's centre."""
    cx, cy = mx + 16, my + 16
    row = alpha[cy]
    l = cx - 17
    while l > 0 and row[l] < 128:
        l -= 1
    r = cx + 17
    while r < len(row) - 1 and row[r] < 128:
        r += 1
    half = min(cx - l, r - cx) + OVERLAP
    return cx - half, 2 * half


def main(args):
    i = args.index("--")
    tree_p, link_p, out, crop = args[0], args[1], args[2], [int(v) for v in args[3].split(",")]
    marks = [tuple(int(v) for v in m.split(",")) for m in args[4:i]]
    backs = args[i + 1:]
    tree = Image.open(tree_p).convert("RGBA")
    al = np.array(tree.split()[3])
    tex = textures(Image.open(link_p).convert("RGBA"))
    # the renderer's own middle mark is taken out of the lifted tree before the link is laid (it is the base game's glyph)
    for mx, my in marks:
        al[my:my + 32, mx:mx + 32] = 0
    tree.putalpha(Image.fromarray(al))
    links = Image.new("RGBA", tree.size, (0, 0, 0, 0))
    for mx, my in marks:
        x0, w = pair_width(al, mx, my)
        links.alpha_composite(assemble(tex, w), (x0, my))
    x, y, w, h = crop
    font = ImageFont.truetype("C:/Windows/Fonts/georgia.ttf", 22)
    cols = 2
    rows = (len(backs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * w + (cols + 1) * 16, rows * (h + 40) + 16), (16, 16, 18))
    d = ImageDraw.Draw(sheet)
    for k, bp in enumerate(backs):
        bg = Image.open(bp).convert("RGBA").resize(SCREEN, Image.LANCZOS)
        # the window does not scroll its ground: the crop's place on screen is its place in the window (the crop is laid at the screen's middle)
        sx, sy = (SCREEN[0] - w) // 2, (SCREEN[1] - h) // 2
        panel = bg.crop((sx, sy, sx + w, sy + h))
        panel.alpha_composite(tree.crop((x, y, x + w, y + h)))
        panel.alpha_composite(links.crop((x, y, x + w, y + h)))
        px, py = 16 + (k % cols) * (w + 16), 16 + (k // cols) * (h + 40)
        sheet.paste(panel.convert("RGB"), (px, py + 30))
        name = bp.replace("\\", "/").rsplit("/", 1)[-1].rsplit(".", 1)[0]
        d.text((px, py + 2), f"{k + 1}. {name}", font=font, fill=(230, 220, 200))
    sheet.save(out, quality=92)
    print("sheet", sheet.size, "->", out)


if __name__ == "__main__":
    main(sys.argv[1:])

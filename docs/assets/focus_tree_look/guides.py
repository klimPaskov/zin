"""Geometry guides for the focus tree's exclusive link set (owner, 4 December 2026: "the mutually exclusive focuses, the line
in-between is invisible"). Reference inputs only, never shipped. Usage: python guides.py <out_dir>

The game lays national_focus_exclusive_item (interface/nationalfocusview.gui) between two exclusive focuses: GFX_focus_link_exclusive
(three 32 x 32 frames: 1 the middle mark, 2 the left end, 3 the right end) and under it the line GFX_focus_exclusive_line1 or line2
(corneredTile, four 16 x 16 frames, stretched by the engine to the pair's width, at x 16 y 10 of the item). The guide draws the whole
assembly at 12 x game size in a 1536 x 384 canvas: the band (game 8 px thick, centred on the item's y 18) runs between the ends, the
mark stands in the middle, the ends point outward at the focuses.
"""
import sys
from PIL import Image, ImageDraw

S = 12


def link_guide(path):
    W, H = 1536, 384
    g = Image.new("RGB", (W, H), (24, 24, 28))
    d = ImageDraw.Draw(g)
    cy = H // 2
    band = 4 * S  # half of the band's 8 px
    d.rectangle([150, cy - band, W - 150, cy + band], fill=(150, 30, 30), outline=(205, 160, 70), width=6)
    # the ends: a finial pointing outward at each focus, inside a 32 x 32 frame (384 px)
    for x0, sgn in ((20, -1), (W - 20, 1)):
        tip = x0
        base = x0 - sgn * 170
        d.polygon([(tip, cy), (base, cy - 120), (base + sgn * 40, cy), (base, cy + 120)], fill=(205, 160, 70))
    # the middle mark: one 32 x 32 frame (384 px), drawn here as a lozenge to mark its place and size only
    m = 170
    d.polygon([(W // 2, cy - m), (W // 2 + m, cy), (W // 2, cy + m), (W // 2 - m, cy)], fill=(150, 30, 30), outline=(205, 160, 70), width=8)
    g.save(path)


if __name__ == "__main__":
    out = sys.argv[1]
    link_guide(f"{out}/exclusive_link_guide.png")

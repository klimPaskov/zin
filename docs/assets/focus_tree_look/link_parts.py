"""The focus tree's exclusive link set cut from one accepted drawing (1536 x 384 on transparency, laid out as
refs/exclusive_link_guide.png: 12 x game size). One layout serves both the kit engine entries (data/ui/kit.json, image layers:
box [x0, y0, x1, y1] of the drawing resized to fill at [x, y, w, h], lanczos3, alpha under 40 cleared) and this preview, so the
options sheet shows exactly what the game will get.

The game (interface/nationalfocusview.gui national_focus_exclusive_item): the line GFX_focus_exclusive_line1/2 (four 16 x 16 frames,
stretched to the pair's width) at x 16 y 10 of the item, under GFX_focus_link_exclusive (three 32 x 32 frames: 1 the middle mark,
2 the left end, 3 the right end) at y 0. The mark frame takes the drawing's full height (rows 0 to 384 = item rows 0 to 32); the line
frame takes rows 120 to 312 (= item rows 10 to 26), so the band lands on the same item rows in both wherever the drawing put it.
The line frame is cut from the plain band between the left end and the mark (x 420 to 540), never from an ornament.

Usage: python link_parts.py <drawing.png> <out_dir> [width ...]
writes <out_dir>/parts.png (the three textures at 1 x and 4 x) and one assembled link per width (link_<w>.png, game size).
"""
import sys
from PIL import Image

W, H = 1536, 384
MARK = [W // 2 - 192, 0, W // 2 + 192, H]
LEFT = [0, 0, 384, H]
RIGHT = [W - 384, 0, W, H]
LINE = [420, 120, 540, 312]
LAYERS = {
    "focus_link_exclusive": {"size": [32, 32], "frames": [[{"box": MARK, "at": [0, 0, 32, 32]}], [{"box": LEFT, "at": [0, 0, 32, 32]}],
                                                          [{"box": RIGHT, "at": [0, 0, 32, 32]}]]},
    "focus_exlusive_link_line": {"size": [16, 16], "frames": [[{"box": LINE, "at": [0, 0, 16, 16]}]] * 4},
}


def cut(img, layer):
    x0, y0, x1, y1 = layer["box"]
    _, _, w, h = layer["at"]
    p = img.crop((x0, y0, x1, y1)).resize((w, h), Image.LANCZOS)
    if layer.get("mirror"):
        p = p.transpose(Image.FLIP_LEFT_RIGHT)
    a = p.split()[3].point(lambda v: 0 if v < 40 else v)
    p.putalpha(a)
    return p


def textures(img):
    out = {}
    for name, e in LAYERS.items():
        fw, fh = e["size"]
        strip = Image.new("RGBA", (fw * len(e["frames"]), fh), (0, 0, 0, 0))
        for k, layers in enumerate(e["frames"]):
            for l in layers:
                strip.alpha_composite(cut(img, l), (k * fw + l["at"][0], l["at"][1]))
        out[name] = strip
    return out


def assemble(tex, width, line="focus_exlusive_link_line"):
    """The item as the engine lays it at a given width: the line stretched from x 16 to width - 16 at y 10, the ends at the item's ends,
    the mark in the middle (the engine sets the width and places left, right and mid; this follows the base game's frames)."""
    item = Image.new("RGBA", (width, 32), (0, 0, 0, 0))
    ln = tex[line].crop((0, 0, 16, 16)).resize((max(1, width - 32), 16), Image.LANCZOS)
    item.alpha_composite(ln, (16, 10))
    mk = tex["focus_link_exclusive"]
    item.alpha_composite(mk.crop((32, 0, 64, 32)), (0, 0))
    item.alpha_composite(mk.crop((64, 0, 96, 32)), (width - 32, 0))
    item.alpha_composite(mk.crop((0, 0, 32, 32)), ((width - 32) // 2, 0))
    return item


if __name__ == "__main__":
    img = Image.open(sys.argv[1]).convert("RGBA")
    assert img.size == (W, H), img.size
    out = sys.argv[2]
    tex = textures(img)
    sheet = Image.new("RGBA", (96 * 5 + 64 * 5 + 40, 32 * 4 + 20), (20, 24, 30, 255))
    sheet.alpha_composite(tex["focus_link_exclusive"], (10, 10))
    sheet.alpha_composite(tex["focus_exlusive_link_line"], (120, 10))
    sheet.alpha_composite(tex["focus_link_exclusive"].resize((384, 128), Image.NEAREST), (200, 10))
    sheet.alpha_composite(tex["focus_exlusive_link_line"].resize((256, 64), Image.NEAREST), (600, 10))
    sheet.save(f"{out}/parts.png")
    for w in [int(v) for v in sys.argv[3:]] or [180, 320]:
        assemble(tex, w).save(f"{out}/link_{w}.png")
    print("parts written to", out)

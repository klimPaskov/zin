"""Geometry guide for the game-setup family concept (Scenario, House Rules, Select Random Realm, Load).
Draws the four windows at their FE_* sizes from tools/content/modules/ui_frontend.mjs (ace33b417) on one sheet, 2 x 2,
as flat labelled boxes: the plate, its field, the title plate, wells, the band, the button row. A reference input only,
never shipped. Usage: python setup_guide.py <out.png>"""
import sys
from PIL import Image, ImageDraw, ImageFont

M, TOP, GAP, BTN, ROW, PAD = 40, 62, 12, (150, 36), 30, 8
FIELD = dict(left=26, right=26, top=34, bottom=40)
TITLE = (360, 40, 10)
try:
    F = ImageFont.truetype("C:/Windows/Fonts/georgia.ttf", 16)
    FT = ImageFont.truetype("C:/Windows/Fonts/georgiab.ttf", 20)
except OSError:
    F = FT = ImageFont.load_default()

WALNUT, FIELDC, WELL, BAND, TABLET, GILT, TXT = (92, 52, 28), (22, 36, 58), (12, 20, 34), (40, 62, 96), (150, 82, 30), (205, 160, 70), (235, 225, 200)


def window(d, ox, oy, w, h, title):
    d.rectangle([ox, oy, ox + w, oy + h], fill=WALNUT, outline=GILT, width=3)
    d.rectangle([ox + FIELD["left"], oy + FIELD["top"], ox + w - FIELD["right"], oy + h - FIELD["bottom"]], fill=FIELDC)
    tx = ox + (w - TITLE[0]) // 2
    d.rectangle([tx, oy + TITLE[2], tx + TITLE[0], oy + TITLE[2] + TITLE[1]], fill=BAND, outline=GILT, width=2)
    d.text((ox + w // 2, oy + TITLE[2] + TITLE[1] // 2), title, font=FT, fill=TXT, anchor="mm")


def box(d, ox, oy, r, fill, label=None, outline=None):
    x, y, w, h = r
    d.rectangle([ox + x, oy + y, ox + x + w, oy + y + h], fill=fill, outline=outline, width=1 if outline else 0)
    if label:
        d.text((ox + x + w // 2, oy + y + h // 2), label, font=F, fill=TXT, anchor="mm")


def buttons(d, ox, oy, w, h, labels, x0=M, span=None):
    y = h - FIELD["bottom"] - GAP - BTN[1]
    span = span or (w - 2 * M)
    step = BTN[0] + (span - len(labels) * BTN[0]) / max(1, len(labels) - 1)
    for i, t in enumerate(labels):
        box(d, ox, oy, (round(x0 + i * step), y, BTN[0], BTN[1]), TABLET, t, GILT)


def main(out):
    img = Image.new("RGB", (1704, 1160), (30, 36, 40))
    d = ImageDraw.Draw(img)
    # Scenario 800 x 428
    ox, oy, w, h = 40, 40, 800, 428
    window(d, ox, oy, w, h, "Scenario")
    listW = 232 + 2 * (PAD + 2)
    box(d, ox, oy, (M, TOP, listW, 266), WELL)
    box(d, ox, oy, (M + (listW - 232) // 2, TOP + (266 - 211) // 2, 232, 211), (70, 60, 44), "scenario card", GILT)
    rx = M + listW + GAP
    box(d, ox, oy, (rx, TOP, w - M - rx, 30), BAND, "Brief History", GILT)
    box(d, ox, oy, (rx, TOP + 34, w - M - rx, 232), WELL)
    d.text((ox + rx + 14, oy + TOP + 34 + PAD), "The Fourth Age", font=FT, fill=GILT)
    d.multiline_text((ox + rx + 14, oy + TOP + 34 + 40), "Aoaz has known peace for more than\nseventeen centuries. In Parim the Golden\nKing feasts while his offices are sold...", font=F, fill=TXT, spacing=6)
    buttons(d, ox, oy, w, h, ["Back", "Select"])
    # House Rules 764 x 540
    ox, oy, w, h = 900, 40, 764, 540
    window(d, ox, oy, w, h, "House Rules")
    bar = h - FIELD["bottom"] - GAP - BTN[1]
    box(d, ox, oy, (M, TOP, 684, bar - GAP - TOP), WELL)
    rules = [("Aoaz", None), ("The Stranger's Road", "As the Chronicle Tells It"), ("Passage of Hosts", "Allowed"), ("Palace Plots", "Allowed"), ("The Shape of the Age", "Close to the Chronicle")]
    y = TOP + 4
    for name, val in rules:
        if val is None:
            box(d, ox, oy, (M + 4, y, 676, 28), BAND, name, GILT)
        else:
            d.text((ox + M + 20, oy + y + 14), name, font=F, fill=TXT, anchor="lm")
            box(d, ox, oy, (M + 400, y + 2, 260, 26), (36, 48, 70), val, GILT)
            d.line([ox + M + 10, oy + y + 31, ox + M + 670, oy + y + 31], fill=(60, 70, 90))
        y += 36
    buttons(d, ox, oy, w, h, ["Load Preset", "Save Preset", "Reset", "Apply"], M, 684)
    # Select Random Realm 420 x 286
    ox, oy, w, h = 40, 620, 420, 286
    window(d, ox, oy, w, h, "Select Random Realm")
    box(d, ox, oy, (M, TOP, w - 2 * M, 2 * PAD + 3 * ROW), WELL)
    for i, t in enumerate(["Great realms", "Middle realms", "Small realms"]):
        yy = TOP + PAD + i * ROW
        box(d, ox, oy, (M + 2 * PAD, yy, 26, 24), (36, 48, 70), None, GILT)
        d.text((ox + M + 2 * PAD + 34 + 8, oy + yy + 12), t, font=F, fill=TXT, anchor="lm")
    d.text((ox + w // 2, oy + TOP + 2 * PAD + 3 * ROW + 6 + 9), "No valid realms", font=F, fill=(220, 120, 90), anchor="mm")
    buttons(d, ox, oy, w, h, ["Close", "Select Random"])
    # Load 420 x 500
    ox, oy, w, h = 520, 620, 420, 500
    window(d, ox, oy, w, h, "Load Game")
    box(d, ox, oy, (M, TOP, 123, 34), TABLET, "Local", GILT)
    box(d, ox, oy, (M + 131, TOP, 123, 34), (60, 44, 30), "Cloud", GILT)
    wy = TOP + 34 + GAP
    ly = h - FIELD["bottom"] - GAP - 16
    box(d, ox, oy, (M, wy, w - 2 * M, ly - GAP - wy), WELL)
    for i, t in enumerate(["Aenor_1749_06_12", "Lerendor_1752_01_03", "Mirolon_1748_11_20", "Iron Oath, Aenor", "Aenor_1748_03_01"]):
        d.text((ox + M + 14, oy + wy + 14 + i * 34), t, font=F, fill=TXT)
    d.text((ox + M, oy + ly), "save games", font=F, fill=GILT)
    img.save(out)


if __name__ == "__main__":
    main(sys.argv[1])

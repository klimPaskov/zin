# Scratch: the geometry diagram of the army card's real layout in the kit (army_badge_view, interface/unitview.gui; the lead, 18 November
# 2026: among the most seen things in the game, so composed from a reference of its own). The card is the base game's 437 x 109 (its ground,
# GFX_army_bg; the window says 97, and the leader's frame reaches 106). Drawn at three times its size: a labelled box diagram, the geometry
# anchor of one hoi4_imagegen request; never shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 3
W, H = 437, 109
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 22)
def box(x, y, w, h, label, col, fill=(14, 22, 34)):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=3)
    if label:
        d.text((x * S + 8, y * S + 6), label, font=F, fill=(236, 222, 190))
# the plaque: a thin carved walnut rim with small corners, a woad field
d.rectangle([0, 0, W * S - 1, H * S - 1], outline=(150, 110, 60), width=6 * S)
# the leader at the left: the portrait in its seat (the whole card's height), its two small buttons under it
box(6, 6, 56, 74, 'leader', (230, 120, 60))
box(6, 82, 26, 22, '', (230, 120, 60))
box(36, 82, 26, 22, '', (230, 120, 60))
# the top line: the army's shield with its number, the name plate, supply and fuel, the division count, the colour mark, close
box(68, 6, 30, 26, 'no.', (90, 160, 230))
box(102, 7, 150, 24, 'army name', (90, 160, 230), fill=(30, 40, 52))
box(258, 8, 22, 22, '', (90, 160, 230))
box(282, 8, 22, 22, '', (90, 160, 230))
box(310, 7, 46, 24, 'divs', (90, 160, 230), fill=(30, 40, 52))
box(362, 8, 22, 22, '', (90, 160, 230))
box(405, 6, 26, 26, 'x', (220, 80, 80))
# the middle line: the leader's title and name, the skill seal, four stat marks with figures, the traits
box(68, 38, 130, 34, 'title / name', (90, 200, 120), fill=(30, 40, 52))
box(204, 36, 30, 36, 'skill', (90, 200, 120))
for i in range(4):
    box(240 + i * 26, 38, 22, 32, '', (90, 200, 120))
box(348, 40, 83, 30, 'traits', (90, 200, 120))
# the foot: the organisation and strength bars, the divisions' summary, four small toggles
box(68, 80, 22, 24, '', (190, 110, 220))
box(94, 80, 180, 24, 'divisions summary', (190, 110, 220), fill=(30, 40, 52))
for i in range(4):
    box(280 + i * 38, 80, 34, 24, '', (60, 200, 210))
im.save(sys.argv[1])
print('ok')

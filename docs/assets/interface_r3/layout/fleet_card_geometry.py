# Scratch: the geometry diagram of the fleet card (fleet_view_header) and one task force row (taskforce_view_entry) of interface/naviesview.gui
# in the kit (the lead, 18 November 2026: order and grouping accepted in the army card's language, departures (a) to (f); the ships' row is
# the card's body, given the room, with pride, fuel and the air base kept off its right end, checked with twenty ships). Both 546 wide, the
# armies' column. The ship entries keep the base game's 46 x 34 (ship_entry_compact): 11 to a line, twenty ships on two lines. Drawn at
# twice the size: a labelled box diagram, the geometry anchor of one hoi4_imagegen request; never shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 2
W, FH, GAP, TH = 546, 256, 8, 158
H = FH + GAP + TH
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 18)
def box(x, y, w, h, label, col, fill=(14, 22, 34)):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=2)
    if label:
        d.text((x * S + 6, y * S + 4), label, font=F, fill=(236, 222, 190))
def card(y0, h):
    d.rectangle([0, y0 * S, W * S - 1, (y0 + h) * S - 1], fill=(20, 32, 52), outline=(70, 90, 120), width=2)
def ships(x, y, n, col):
    for i in range(n):
        box(x + (i % 11) * 46, y + (i // 11) * 38, 44, 34, '', col)
BLUE, GREEN, PINK, CYAN, RED, ORANGE = (90, 160, 230), (90, 200, 120), (190, 110, 220), (60, 200, 210), (220, 80, 80), (230, 120, 60)
# the fleet card
card(0, FH)
box(8, 4, 34, 34, 'no.', BLUE)
box(48, 8, 240, 28, 'fleet name', BLUE, fill=(30, 40, 52))
box(300, 10, 24, 24, '', BLUE); box(328, 12, 34, 20, '3/4', BLUE, fill=(30, 40, 52))
box(473, 10, 25, 25, '', BLUE)
box(506, 6, 32, 32, 'x', RED)
box(8, 46, 70, 88, 'admiral', ORANGE)
box(86, 48, 150, 40, 'title / name', GREEN, fill=(30, 40, 52))
box(244, 50, 26, 26, '', GREEN); box(274, 54, 18, 18, '', GREEN)
for i in range(4):
    box(300 + i * 48, 52, 22, 22, '', GREEN); box(326 + i * 48, 54, 18, 18, '', GREEN)
box(86, 96, 31, 31, '', ORANGE); box(125, 96, 31, 31, '', ORANGE)
box(164, 98, 200, 26, 'traits', GREEN, fill=(30, 40, 52))
box(440, 98, 24, 24, '', CYAN); box(472, 98, 24, 24, '', CYAN); box(504, 96, 32, 28, '', CYAN)
ships(10, 140, 20, PINK)
box(10, 222, 24, 24, '', BLUE); box(38, 224, 60, 20, 'regions', BLUE, fill=(30, 40, 52))
box(120, 220, 31, 31, '', CYAN); box(159, 220, 31, 31, '', CYAN); box(198, 224, 160, 24, 'home base', BLUE, fill=(30, 40, 52))
box(507, 220, 31, 31, '', CYAN)
# one task force, twenty ships
y = FH + GAP
card(y, TH)
box(8, y + 4, 30, 30, 'no.', BLUE)
box(44, y + 6, 200, 26, 'task force name', BLUE, fill=(30, 40, 52))
for i, x in enumerate([250, 280, 344]):
    box(x, y + 8, 24, 24, '', BLUE)
box(310, y + 6, 28, 28, '', BLUE)
box(428, y + 6, 70, 26, 'select', CYAN, fill=(30, 40, 52))
box(506, y + 4, 32, 32, 'x', RED)
box(8, y + 42, 31, 31, '', GREEN); box(44, y + 46, 220, 24, 'activity', GREEN, fill=(30, 40, 52))
for x in (270, 298, 326):
    box(x, y + 46, 24, 24, '', GREEN)
for x in (360, 399, 438, 477):
    box(x, y + 42, 31, 31, '', CYAN)
ships(10, y + 80, 20, PINK)
im.save(sys.argv[1])
print('ok')

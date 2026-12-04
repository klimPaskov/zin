# Scratch: the geometry diagram of the division list's real layout in the kit (army_division_list_view and its rows army_division_view,
# interface/unitview.gui; the lead, 18 November 2026: the rest of unitview.gui in the Unit Details kit, the division list with a thin rim).
# It stands in the armies list's column under the top bar, so it takes the army card's width (546) and the tray's scale for its rows
# (the base row's 33 px at 1.25: 40). Drawn at three times its size: a labelled box diagram, the geometry anchor of one hoi4_imagegen
# request; never shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 3
W, ROW, HEAD, COLS, N = 546, 40, 44, 24, 6
H = 8 + HEAD + 4 + COLS + 4 + N * ROW + 12
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 20)
def box(x, y, w, h, label, col, fill=(14, 22, 34)):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=3)
    if label:
        d.text((x * S + 6, y * S + 4), label, font=F, fill=(236, 222, 190))
# the window: a thin carved walnut rim, the woad field
d.rectangle([0, 0, W * S - 1, H * S - 1], outline=(150, 110, 60), width=4 * S)
# the header: delete, the template dropdown, the count, redeploy, consolidate, transport mark and figure, select half, hold, unassign, close
y = 8
box(10, y + 6, 31, 31, 'x', (230, 120, 60))
box(46, y + 6, 190, 31, 'template', (90, 160, 230), fill=(30, 40, 52))
box(242, y + 10, 36, 24, 'n', (90, 160, 230))
box(284, y + 6, 31, 31, '', (230, 120, 60))
box(320, y + 6, 31, 31, '', (230, 120, 60))
box(356, y + 10, 40, 24, 'wt', (90, 160, 230))
for i in range(4):
    box(402 + i * 34, y + 6, 31, 31, '', (230, 120, 60))
# the column heads: one quiet band, the sort heads in it
y += HEAD + 4
box(10, y, W - 20, COLS, '', (190, 110, 220), fill=(30, 40, 52))
for x, w, lab in [(10, 24, ''), (34, 24, ''), (58, 70, 'type'), (128, 32, 'xp'), (160, 26, ''), (186, 38, ''), (224, 240, 'name'), (464, 30, ''), (494, 42, '')]:
    box(x, y, w, COLS, lab, (190, 110, 220), fill=(30, 40, 52))
# the rows: the quiet kit row each; bars, info, the unit symbol, level, status marks, name, fuel, the army's shield
y += COLS + 4
for r in range(N):
    yy = y + r * ROW
    box(10, yy, W - 20, ROW - 2, '', (90, 200, 120), fill=(20, 32, 46))
    box(14, yy + 6, 14, 28, '', (90, 200, 120))
    box(32, yy + 6, 26, 26, 'i', (230, 120, 60))
    box(62, yy + 4, 60, 30, 'unit', (90, 200, 120))
    box(128, yy + 8, 28, 22, 'lv', (90, 200, 120))
    box(162, yy + 8, 56, 22, '', (90, 200, 120))
    box(224, yy + 9, 236, 20, 'division name', (90, 200, 120))
    box(466, yy + 8, 24, 24, '', (90, 200, 120))
    box(498, yy + 6, 30, 28, '', (90, 200, 120))
im.save(sys.argv[1])
print('ok', W, H)

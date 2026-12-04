# Scratch: the geometry diagram of the theatre cards' real layout in the kit (theater_group_item and theater_group_settings_view,
# interface/theatreselector.gui; the lead, 18 November 2026: the theatre windows after the division list). The theatre card stands in the
# list at the screen's right, one per theatre: its name, the combat marks, its armies' shields. Three cards (at rest, chosen, the
# assign state with its bar over the armies' row) over the settings card. Base sizes (305 x 77). Drawn at three times its size: a labelled
# box diagram, the geometry anchor of one hoi4_imagegen request; never shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 3
W, CH, GAP = 305, 77, 10
H = 4 * CH + 3 * GAP
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 20)
def box(x, y, w, h, label, col, fill=(14, 22, 34), width=3):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=width)
    if label:
        d.text((x * S + 6, y * S + 4), label, font=F, fill=(236, 222, 190))
def card(y, state):
    box(0, y, W, CH, '', (150, 110, 60), fill=(18, 30, 46), width=6 if state == 'chosen' else 2)
    box(8, y + 9, 23, 23, '', (230, 120, 60))                       # settings
    box(36, y + 8, 146, 26, 'theatre name', (90, 160, 230), fill=(30, 40, 52))
    box(186, y + 10, 18, 22, '', (90, 200, 120))                   # supply priority mark
    box(208, y + 8, 24, 24, '', (230, 120, 60))                    # combat log
    box(236, y + 8, 30, 24, 'atk', (90, 200, 120))
    box(270, y + 8, 30, 24, 'def', (90, 200, 120))
    if state == 'assign':
        box(4, y + 40, W - 8, 32, 'assign here', (230, 120, 60), fill=(40, 34, 20))
    else:
        for i in range(7):
            box(10 + i * 30, y + 44, 26, 26, '', (190, 110, 220))      # army shields
        box(258, y + 46, 40, 22, 'n', (90, 200, 120))
for i, st in enumerate(['rest', 'chosen', 'assign']):
    card(i * (CH + GAP), st)
# the settings card: delete, the name to edit, close; reinforcement priority with three toggles
y = 3 * (CH + GAP)
box(0, y, W, CH, '', (150, 110, 60), fill=(18, 30, 46), width=2)
box(6, y + 6, 31, 31, 'x', (230, 120, 60))
box(60, y + 9, 186, 26, 'name to edit', (90, 160, 230), fill=(30, 40, 52))
box(W - 37, y + 6, 31, 31, 'X', (230, 120, 60))
box(8, y + 44, 180, 22, 'reinforcement priority', (90, 200, 120))
for i in range(3):
    box(196 + i * 35, y + 40, 31, 31, '', (230, 120, 60))
im.save(sys.argv[1])
print('ok', W, H)

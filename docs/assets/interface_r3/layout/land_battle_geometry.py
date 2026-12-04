# Scratch: the geometry diagram of the land battle window (landcombatview, interface/landcombat.gui) in the kit: the kit frame 640 x 680 with
# the title plate and the kit close, everything inside the frame's gilt bead (40 px from the sides, 54 from the top and foot). The attacker
# on the left and the defender on the right in mirror, the battlefield in the middle: the terrain picture in a thin gilt rule, under it the
# battle's progress, under that the two tactics either side of the tactics list, then the two columns of divisions in the line, the
# reserves and the modifiers. Drawn at twice the size: a labelled box diagram, the geometry anchor of one hoi4_imagegen request; never
# shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 2
W, H = 640, 680
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 18)
def box(x, y, w, h, label, col, fill=(14, 22, 34)):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=2)
    if label: d.text((x * S + 6, y * S + 4), label, font=F, fill=(236, 222, 190))
GOLD, BLUE, GREEN, PINK, RED, ORANGE, CYAN = (200, 160, 80), (90, 160, 230), (90, 200, 120), (190, 110, 220), (220, 80, 80), (230, 120, 60), (60, 200, 210)
# the frame and its bead, the title, close
d.rectangle([0, 0, W * S - 1, H * S - 1], outline=(150, 110, 60), width=14)
d.rectangle([40 * S, 54 * S, 600 * S, 626 * S], outline=GOLD, width=2)
box(140, 10, 360, 40, 'title: the battle of ...', GOLD, fill=(40, 34, 24))
box(592, 12, 32, 32, 'x', RED)
# the leaders' seats at either side of the terrain, the flags under them
box(40, 60, 70, 88, 'attacker', ORANGE); box(530, 60, 70, 88, 'defender', ORANGE)
box(46, 152, 58, 36, 'flag', BLUE); box(536, 152, 58, 36, 'flag', BLUE)
# the battlefield: the terrain in its thin rule, the progress under it
box(113, 60, 413, 70, 'terrain', GOLD)
box(113, 136, 413, 14, 'progress', GREEN)
# the leaders' names and skill, the tactics either side of the tactics list
box(113, 156, 120, 34, 'name / skill', BLUE, fill=(30, 40, 52)); box(406, 156, 120, 34, 'name / skill', BLUE, fill=(30, 40, 52))
box(113, 196, 89, 47, 'tactic', CYAN); box(297, 196, 46, 46, 'list', CYAN); box(437, 196, 89, 47, 'tactic', CYAN)
# the widths: each side's army width, the battle's width in the middle
box(210, 206, 78, 24, 'width', GREEN); box(352, 206, 78, 24, 'width', GREEN)
box(290, 246, 60, 20, 'front', GREEN)
# the two columns: the line, the reserves, the modifiers
for x in (40, 324):
    box(x, 270, 276, 20, 'in the line: 4 divisions', BLUE, fill=(30, 40, 52))
    for i in range(4): box(x + 16, 294 + i * 47, 244, 43, '', PINK)
    box(x, 488, 276, 20, 'reserves: 4', BLUE, fill=(30, 40, 52))
    for i in range(4): box(x + 16 + (i % 2) * 123, 512 + (i // 2) * 33, 119, 29, '', PINK)
    box(x, 586, 276, 30, 'modifiers', GREEN)
im.save(sys.argv[1])
print('ok')

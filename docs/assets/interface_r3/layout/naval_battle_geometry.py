# Scratch: the geometry diagram of the naval battle window (navalcombatview, interface/navalcombat.gui) in the kit. The base window is a
# cross of code-placed parts: the header (800 wide at x 125), the plotting board (the six ship columns about the centre line, carriers,
# battle line and screens each side, and the sea strip of the submarines under them), the two side wings (ships out of the fight) and the
# air pane under the board (two lists of wings). Their places are the base game's (the engine places the ships by them); the kit draws them
# as one rectangle in the thin frame (the window is over 900 px wide), the header in the land battle's language (the seats, the weather
# picture in a thin gilt rule, the progress bar, the stats row), the board on the woad with thin gilt hairlines between the columns and a
# gilt centre rule, the sea strip, the wings and the air pane as kit wells. Drawn at the size the base texture has (1057 x 736) and twice
# that: a labelled box diagram, the geometry anchor of one hoi4_imagegen request; never shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 2
W, H = 1057, 736
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 18)
def box(x, y, w, h, label, col, fill=(14, 22, 34)):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=2)
    if label: d.text((x * S + 6, y * S + 4), label, font=F, fill=(236, 222, 190))
GOLD, BLUE, GREEN, PINK, RED, ORANGE, CYAN = (200, 160, 80), (90, 160, 230), (90, 200, 120), (190, 110, 220), (220, 80, 80), (230, 120, 60), (60, 200, 210)
# the thin frame and its bead, the title, close
d.rectangle([0, 0, W * S - 1, H * S - 1], outline=(150, 110, 60), width=10)
d.rectangle([24 * S, 24 * S, (W - 24) * S, (H - 24) * S], outline=GOLD, width=2)
box(348, 6, 360, 40, 'title: naval battle of ...', GOLD, fill=(40, 34, 24))
box(W - 56, 10, 32, 32, 'x', RED)
# the header: seats, flags, names, stats, weather, progress, disengage, the ships' stats rows
box(140, 53, 81, 107, 'attacker', ORANGE); box(836, 53, 81, 107, 'defender', ORANGE)
box(230, 56, 80, 40, 'stats', GREEN); box(747, 56, 80, 40, 'stats', GREEN)
box(323, 55, 411, 72, 'weather picture', GOLD)
box(352, 133, 352, 14, 'progress', GREEN)
box(512, 155, 32, 32, 'hold', CYAN)
box(225, 128, 118, 28, 'traits', BLUE, fill=(30, 40, 52)); box(714, 128, 118, 28, 'traits', BLUE, fill=(30, 40, 52))
box(344, 158, 46, 30, 'flag', BLUE); box(667, 158, 46, 30, 'flag', BLUE)
box(149, 166, 190, 22, 'name', BLUE, fill=(30, 40, 52)); box(718, 166, 190, 22, 'name', BLUE, fill=(30, 40, 52))
for x0 in (142, 590):
    for i in range(7): box(x0 + i * 46, 196, 40, 44, '', PINK)
# the board: woad, the column hairlines and the centre rule, the sea strip
box(132, 250, 792, 360, '', BLUE)
for x in (260, 406, 650, 796): d.line([x * S, 252 * S, x * S, 516 * S], fill=GOLD, width=1)
d.line([528 * S, 252 * S, 528 * S, 608 * S], fill=GOLD, width=4)
for x, lab in ((150, 'carriers'), (268, 'battle line'), (414, 'screens'), (536, 'screens'), (658, 'battle line'), (804, 'carriers')):
    d.text((x * S, 256 * S), lab, font=F, fill=(236, 222, 190))
box(142, 520, 772, 82, 'sea strip: submarines (hidden, seen)', CYAN, fill=(10, 18, 30))
# the side wings: ships out of the fight
box(34, 250, 94, 360, 'out', PINK); box(929, 250, 94, 360, 'out', PINK)
# the air pane: two lists of wings
box(185, 622, 340, 82, 'air wings', GREEN); box(529, 622, 340, 82, 'air wings', GREEN)
im.save(sys.argv[1])
print('ok')

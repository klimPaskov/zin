# Scratch: the geometry diagram of the diplomacy window's real layout in the kit (the lead, 18 November 2026: countrydiplomacyview, no
# lane, a reference picture first, as for the division designer). The window hangs at the screen's left edge under the 92 px top bar,
# 600 x 808 at 1600 x 900 (the base window is 550 wide and the screen's height less 78 px), in the kit frame. Drawn at twice the window's
# size: a labelled box diagram, the geometry anchor of one hoi4_imagegen request; never shipped art.
# The realm page on its Relations tab: the title band, the realm header, the two tabs, the ruler and party block, the national spirits,
# the relations and the diplomatic actions side by side, the foot with Country List and Logistics. The Info tab holds the economy lane's
# intel ledger (intel_ledger_container) and is not drawn here.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 2
W, H = 600, 808
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 26)
FB = ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf', 30)
def box(x, y, w, h, label, col, fill=(14, 22, 34), font=F, dy=6):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=3)
    if label:
        d.text((x * S + 12, y * S + dy * S), label, font=font, fill=(236, 222, 190))
# the frame: its bead about 40 px in at the sides and 54 at the top and foot; the title plate and close button in the top band
d.rectangle([0, 0, W * S - 1, H * S - 1], outline=(150, 110, 60), width=36 * S)
box(170, 12, 260, 40, 'A title: Diplomacy', (220, 80, 80), font=FB)
box(552, 14, 32, 32, '', (220, 80, 80))
L, R = 40, 560
CW = R - L
# B the realm header on a well: banner in its frame | name, league, leader | our and their opinion | stability, war support
y = 62
box(L, y, CW, 88, 'B realm header', (90, 160, 230))
box(L + 10, y + 18, 92, 58, '', (90, 160, 230))
for i in range(3):
    box(L + 116, y + 14 + i * 22, 190, 20, '', (90, 160, 230), fill=(30, 40, 52))
box(L + 318, y + 14, 92, 62, '', (90, 160, 230))
d.text(((L + 324) * S, (y + 18) * S), 'opinion', font=F, fill=(236, 222, 190))
box(L + 420, y + 14, 44, 62, '', (90, 160, 230))
box(L + 470, y + 14, 44, 62, '', (90, 160, 230))
# C the two tabs
y = 158
box(L, y, CW // 2 - 4, 32, 'C tab: Relations (open)', (230, 170, 60), fill=(60, 30, 30))
box(L + CW // 2 + 4, y, CW // 2 - 4, 32, 'tab: Info', (230, 170, 60))
# D the ruler and the party: leader in his frame | popularity chart | party, alignment, elections | the national focus with its bar
y = 198
box(L, y, CW, 128, 'D', (90, 200, 120))
box(L + 10, y + 14, 74, 100, '', (90, 200, 120))
d.text(((L + 18) * S, (y + 50) * S), 'ruler', font=F, fill=(236, 222, 190))
box(L + 96, y + 14, 70, 70, '', (90, 200, 120))
d.text(((L + 104) * S, (y + 36) * S), 'chart', font=F, fill=(236, 222, 190))
for i in range(3):
    box(L + 180, y + 14 + i * 22, 140, 20, '', (90, 200, 120), fill=(30, 40, 52))
box(L + 336, y + 14, 174, 100, 'focus', (90, 200, 120))
box(L + 346, y + 44, 60, 56, '', (90, 200, 120), fill=(30, 40, 52))
box(L + 414, y + 54, 88, 12, '', (90, 200, 120), fill=(30, 40, 52))
# E national spirits: the label and one row of spirits
y = 334
box(L, y, CW, 84, 'E national spirits', (190, 110, 220))
for i in range(6):
    box(L + 120 + i * 64, y + 8, 60, 68, '', (190, 110, 220), fill=(30, 40, 52))
# F the relations and the diplomatic actions, side by side
y = 426
CH = 270
box(L, y, CW // 2 - 6, CH, 'F1 relations', (230, 120, 60))
for i in range(5):
    box(L + 10, y + 34 + i * 46, CW // 2 - 26, 40, '', (230, 120, 60), fill=(30, 40, 52))
box(L + CW // 2 + 6, y, CW // 2 - 6, CH, 'F2 diplomatic actions', (60, 200, 210))
for i in range(8):
    box(L + CW // 2 + 16, y + 34 + i * 29, CW // 2 - 26, 26, '', (60, 200, 210), fill=(30, 40, 52))
# G the foot: Country List and Logistics
y = 704
box(L, y, CW, 44, '', (220, 220, 220))
for x in (L + 20, L + CW // 2 + 20):
    box(x, y + 6, CW // 2 - 40, 32, '', (220, 220, 220), fill=(30, 40, 52))
d.text(((L + 200) * S, (y + 8) * S), 'G foot', font=F, fill=(236, 222, 190))
d.text((10 * S, (H - 22) * S), 'window 600 x 808 under the top bar at 1600 x 900; frame bead 40 / 54 px; drawn at 2x', font=F, fill=(236, 222, 190))
im.save(sys.argv[1])
print('ok')

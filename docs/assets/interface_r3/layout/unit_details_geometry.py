# Scratch: the geometry diagram of the Unit Details window's real layout in the kit (army_division_stats_view, interface/unitview.gui;
# surfaces.md: seen in the first hours, no lane, only turned by rule). The base window is 856 x 522 with its tabs hanging under its foot;
# here it is 900 x 560 in the thin kit frame (its bead about 24 px in, the content 30 px in), centred under the top bar, so it fits a
# 1280 x 720 screen (628 px under the bar). Drawn at twice the window's size: a labelled box diagram, the geometry anchor of one
# hoi4_imagegen request; never shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
S = 2
W, H = 900, 560
im = Image.new('RGB', (W * S, H * S), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 26)
FB = ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf', 30)
def box(x, y, w, h, label, col, fill=(14, 22, 34), font=F, dy=6):
    d.rectangle([x * S, y * S, (x + w) * S - 1, (y + h) * S - 1], fill=fill, outline=col, width=3)
    if label:
        d.text((x * S + 12, y * S + dy * S), label, font=font, fill=(236, 222, 190))
def text(x, y, t):
    d.text((x * S, y * S), t, font=F, fill=(236, 222, 190))
# the thin frame: a band of about 24 px, the content 30 px in; the title plate in the top band, the close button and delete beside it
d.rectangle([0, 0, W * S - 1, H * S - 1], outline=(150, 110, 60), width=24 * S)
box(270, 8, 360, 36, 'A title: Unit Details', (220, 80, 80), font=FB)
box(W - 40, 10, 28, 28, '', (220, 80, 80))
box(W - 74, 10, 28, 28, '', (220, 80, 80))
L, R = 30, W - 30
# the readouts in the top band's left: the expeditionary mark and the flag, the manpower and the equipment ratio
box(L, 12, 220, 28, 'manpower | equipment', (220, 80, 80))
# B the identity row on a well: type icon, template dropdown, the division's name (editable), level, priority
y = 54
box(L, y, R - L, 52, 'B', (90, 160, 230))
box(L + 10, y + 8, 36, 36, '', (90, 160, 230))
box(L + 56, y + 11, 210, 30, 'template', (90, 160, 230), fill=(30, 40, 52))
box(L + 278, y + 11, 280, 30, 'name', (90, 160, 230), fill=(30, 40, 52))
box(L + 572, y + 8, 36, 36, '', (90, 160, 230))
text(L + 616, y + 16, 'experience')
box(R - 40, y + 8, 30, 36, '', (90, 160, 230))
# the left pane: the three tabs over a well (C), its content (D: the Stats tab: three stat tables, then the adjusters' strip)
LP = 560
y = 114
for i, t in enumerate(['C Stats (open)', 'History', 'Template']):
    box(L + i * 150, y, 144, 30, t, (230, 170, 60), fill=(60, 30, 30) if i == 0 else (14, 22, 34))
y = 148
PH = H - 30 - y
box(L, y, LP, PH, '', (90, 200, 120))
for i, t in enumerate(['D1 base stats', 'D2 combat stats', 'D3 more stats']):
    box(L + 8 + i * 182, y + 8, 174, 236, t, (90, 200, 120), fill=(20, 30, 42))
    for k in range(9):
        d.line([((L + 16 + i * 182) * S, (y + 44 + k * 21) * S), ((L + 174 + i * 182) * S, (y + 44 + k * 21) * S)], fill=(80, 90, 100), width=2)
box(L + 8, y + 252, LP - 16, PH - 260, 'D4 adjusters (terrain and conditions)', (190, 110, 220), fill=(20, 30, 42))
for i in range(6):
    box(L + 20 + i * 88, y + 284, 80, 58, '', (190, 110, 220), fill=(30, 40, 52))
# the right column: the commanding officer (E) and the equipment list (F)
RX = L + LP + 12
RW = R - RX
y = 114
box(RX, y, RW, 132, 'E commanding officer', (230, 120, 60))
box(RX + 10, y + 30, 70, 92, '', (230, 120, 60), fill=(30, 40, 52))
text(RX + 92, y + 36, 'name, traits')
box(RX + RW - 130, y + 92, 120, 30, 'Promote', (230, 120, 60), fill=(30, 40, 52))
y = 254
box(RX, y, RW, H - 30 - y, 'F equipment', (60, 200, 210))
for k in range(7):
    box(RX + 10, y + 34 + k * 32, RW - 36, 28, '', (60, 200, 210), fill=(30, 40, 52))
d.text((10 * S, (H - 20) * S), 'window 900 x 560, thin frame, content 30 px in; drawn at 2x', font=F, fill=(236, 222, 190))
im.save(sys.argv[1])
print('ok')

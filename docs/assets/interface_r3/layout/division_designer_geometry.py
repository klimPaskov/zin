# Scratch: the geometry diagram of the division designer's real layout in the kit (the lead, 17 November 2026: a reference picture first,
# then a real layout that compresses the base designer's regions). The framed window must fit under the top bar at 1600 x 900 (at most
# 816 px tall), so the base 1200 x 720 body plus a frame is redrawn as one 1200 x 800 window. A labelled box diagram, the geometry anchor
# of one hoi4_imagegen request (as docs/assets/interface_r3/layout/k156_event_layout_C_geometry.png was); never shipped art.
from PIL import Image, ImageDraw, ImageFont
import sys
W, H = 1200, 800
im = Image.new('RGB', (W, H), (24, 30, 38))
d = ImageDraw.Draw(im)
F = ImageFont.truetype('C:/Windows/Fonts/georgia.ttf', 15)
FB = ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf', 17)
def box(x, y, w, h, label, col, fill=(14, 22, 34), font=F):
    d.rectangle([x, y, x + w - 1, y + h - 1], fill=fill, outline=col, width=2)
    if label:
        d.text((x + 8, y + 5), label, font=font, fill=(236, 222, 190))
# the frame (32 px sides and foot, the title band 56 px) and the title plate
d.rectangle([0, 0, W - 1, H - 1], outline=(150, 110, 60), width=32)
box(420, 8, 360, 40, 'A title plate: Division Designer', (220, 80, 80), font=FB)
box(1136, 12, 36, 36, '', (220, 80, 80))
d.text((1146, 18), 'X', font=FB, fill=(236, 222, 190))
L, T = 40, 64
# left column, 600 wide
box(L, T, 600, 88, 'B identity: emblem | name plate | role | 3 priorities | equipment', (90, 160, 230))
box(L + 10, T + 26, 56, 56, '', (90, 160, 230))
box(L + 90, T + 34, 240, 30, '', (90, 160, 230))
for i in range(3):
    box(L + 420 + i * 36, T + 34, 30, 30, '', (90, 160, 230))
box(L + 540, T + 34, 50, 30, '', (90, 160, 230))
box(L, T + 100, 600, 36, 'C stat strip: hardness | organisation | strength | speed | combat width', (230, 170, 60))
cy = T + 148
box(L, cy, 600, 324, 'D composition well: 5 x 5 battalion slots | rule | 5 support slots', (90, 200, 120))
for c in range(5):
    for r in range(5):
        box(L + 16 + c * 84, cy + 34 + r * 57, 76, 53, '', (90, 200, 120), fill=(30, 40, 52))
d.line([L + 446, cy + 34, L + 446, cy + 34 + 5 * 57 - 4], fill=(200, 170, 90), width=2)
for r in range(5):
    box(L + 470, cy + 34 + r * 57, 64, 53, '', (90, 200, 120), fill=(30, 40, 52))
ty = cy + 336
box(L, ty, 600, 152, 'E terrain strip: 8 terrain cells in one row (movement, attack, defence)', (190, 110, 220))
for i in range(8):
    box(L + 12 + i * 72, ty + 30, 64, 70, '', (190, 110, 220), fill=(30, 40, 52))
# right column, 504 wide
R = 656
box(R, T, 249, 249, 'F model', (230, 120, 60))
box(R + 265, T, 239, 249, 'G1 base stats table', (60, 200, 210))
box(R, T + 265, 239, 371, 'G2 combat stats table', (60, 200, 210))
box(R + 255, T + 265, 249, 371, 'G3 equipment cost table', (60, 200, 210))
# the foot
fy = 712
box(L, fy, 1120, 56, '', (220, 220, 220))
d.text((L + 410, fy + 8), 'H foot: reset | duplicate | experience ...', font=F, fill=(236, 222, 190))
d.text((L + 410, fy + 28), '... cost and resources | save | save and deploy', font=F, fill=(236, 222, 190))
for i, (x, w) in enumerate([(L + 12, 120), (L + 144, 120), (L + 276, 120), (L + 772, 160), (L + 948, 160)]):
    box(x, fy + 8, w, 40, '', (220, 220, 220), fill=(30, 40, 52))
d.text((8, H - 24), 'window 1200 x 800 (fits under the top bar at 1600 x 900); frame 32 px, title band 56 px; columns 600 | 16 | 504; 4 px grid', font=F, fill=(236, 222, 190))
im.save(sys.argv[1])
print('ok')

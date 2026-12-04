"""K201: one sheet per zoom, the game's capture beside the three concept directions. python make_sheets.py"""
import os
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
F = ImageFont.truetype('arialbd.ttf', 30); f = ImageFont.truetype('arial.ttf', 22)
ZOOM = {'d1': 'close zoom (the camera floor)', 'd2': 'middle zoom', 'd3': 'far zoom'}
DIRS = [('a_realistic_ink', 'A  realistic painted land, inked ridges and coasts'), ('b_parchment_chart', 'B  hand-drawn parchment chart turning to paint'), ('c_storybook', 'C  bright storybook map, strong shapes')]
W, H = 1200, 630
for z, zname in ZOOM.items():
    tiles = [(Image.open(os.path.join(HERE, 'anchors', f'capture_b27_{z}.png')), f'the game now ({z}, the T0 run b27)')]
    for key, name in DIRS: tiles.append((Image.open(os.path.join(HERE, 'source_png', f'concept_{z}_{key}-v1.png')).convert('RGB'), name))
    sheet = Image.new('RGB', (2 * W + 30, 2 * (H + 50) + 90), (236, 230, 215))
    d = ImageDraw.Draw(sheet)
    d.text((14, 12), f'The map look (K201), {zname}: concept targets painted over the real capture; nothing built', fill=(25, 20, 15), font=F)
    for i, (im, label) in enumerate(tiles):
        x, y = 10 + (i % 2) * (W + 10), 60 + (i // 2) * (H + 50)
        sheet.paste(im.resize((W, H), Image.LANCZOS), (x, y))
        d.text((x + 4, y + H + 10), label, fill=(25, 20, 15), font=f)
    d.text((14, sheet.size[1] - 32), 'Generated with hoi4_imagegen (gpt-6-luna) as design targets, never assets. Names in the concepts are the model\'s; the game letters the real ones.', fill=(70, 55, 40), font=f)
    sheet.save(os.path.join(HERE, 'sheets', f'k201_sheet_{z}.png')); print(z, sheet.size)

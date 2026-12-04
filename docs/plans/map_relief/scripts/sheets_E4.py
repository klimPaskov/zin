"""Contact sheets of the E4-alone game look (22 November 2026): python sheets_E4.py
Each sheet puts the terrain-readable boot (drive_E4t) above the political daylight boot (drive_E4d) for the same steps,
each capture at 960x540 (0.6 of the game's 1600x900), written as JPEG under 600 KB to ../pictures/P_E4_*.jpg."""
import os
from PIL import Image, ImageDraw, ImageFont

R = 'C:/zmap/relief'; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pictures')
IDX = dict(l.split(' ', 1) for l in open(f'{R}/cmds_P/index.txt', encoding='utf8').read().splitlines() if l.strip())
SHEETS = [('far', ['d1', 'd2', 'd19']), ('wall', ['d4', 'd5']), ('kingson', ['d7', 'd8']), ('lowland', ['d10', 'd11']),
          ('south_east', ['d13', 'd14']), ('sun_isles', ['d16', 'd17'])]
W, H, PAD, CAP = 960, 540, 6, 26
font = ImageFont.truetype('arial.ttf', 17)
for name, steps in SHEETS:
    sheet = Image.new('RGB', (len(steps) * (W + PAD) + PAD, 2 * (H + CAP + PAD) + PAD), (24, 24, 24))
    d = ImageDraw.Draw(sheet)
    for row, (boot, label) in enumerate((('t', 'boot 1 terrain readable'), ('d', 'boot 2 political daylight'))):
        for col, s in enumerate(steps):
            f = f'{R}/drive_E4{boot}/{"d00" if s == "d0" else s}.png'
            x, y = PAD + col * (W + PAD), PAD + row * (H + CAP + PAD)
            sheet.paste(Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS), (x, y + CAP))
            d.text((x + 4, y + 4), f'E4 {label}, {s}: {IDX[s]}'[:95], fill=(240, 230, 200), font=font)
    p = os.path.join(OUT, f'P_E4_{name}.jpg')
    for q in (88, 82, 76, 70, 64):
        sheet.save(p, quality=q, optimize=True)
        if os.path.getsize(p) < 600_000: break
    print(p, os.path.getsize(p), q)

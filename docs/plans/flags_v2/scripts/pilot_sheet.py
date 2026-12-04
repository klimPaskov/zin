"""Review sheet for the reimagined ideology pilot (owner answer 134): each realm's Wild flag from where it was accepted, beside the three
new flags cut from a three-column sheet. Slicing and resizing only.

  python docs/plans/flags_v2/scripts/pilot_sheet.py <briefs.json> <sheet number> <raw png> <out jpg> <wild spec> [<wild spec>]

A wild spec is TAG=path (a flag file used whole, such as gfx/flags/AEN.tga) or TAG=path@row,col,rows (a cell of an earlier
four-column sheet).
"""
import json
import os
import sys

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from review_sheets import NAMES, cut_flags, font, ladder  # noqa: E402

briefs_path, number, raw, out_path, *specs = sys.argv[1:]
sheet = next(s for s in json.load(open(briefs_path, encoding='utf-8')) if s['number'] == int(number))
rows = len(sheet['realms'])
new = cut_flags(Image.open(raw), rows, 3)
wild = {}
for spec in specs:
    tag, src = spec.split('=', 1)
    if '@' in src:
        path, cell = src.split('@')
        r, c, n = (int(x) for x in cell.split(','))
        wild[tag] = cut_flags(Image.open(path), n, 4)[r * 4 + c]
    else:
        wild[tag] = Image.open(src).convert('RGB').resize((410, 260), Image.LANCZOS)

cell_w, cell_h, pad, label_h, lad_h, label_w = 410, 260, 18, 34, 62, 230
W = 4 * (cell_w + pad) + pad + label_w
H = 70 + rows * (label_h + cell_h + lad_h + pad) + 40
img = Image.new('RGB', (W, H), (38, 38, 40))
d = ImageDraw.Draw(img)
d.text((pad, 18), f"{sheet['number']}  Ideology pilot: the Wild flag kept, Light, Dominion and Shadow reimagined", fill=(235, 230, 215), font=font(26))
groups = ['neutrality', 'democratic', 'fascism', 'communism']
for r, realm in enumerate(sheet['realms']):
    top = 70 + r * (label_h + cell_h + lad_h + pad)
    d.text((pad, top + label_h + 4), realm['name'], fill=(235, 230, 215), font=font(22))
    d.text((pad, top + label_h + 34), realm['tag'], fill=(160, 160, 160), font=font(18))
    for c, group in enumerate(groups):
        x = pad + label_w + c * (cell_w + pad)
        base = ' (base: starting government)' if realm['start'] == group else ''
        kept = ' kept' if group == 'neutrality' else ''
        d.text((x, top + 6), NAMES[group] + kept + base, fill=(215, 190, 120) if base else (190, 190, 190), font=font(18))
        f = wild.get(realm['tag']) if group == 'neutrality' else new[r * 3 + c - 1]
        if f is None:
            d.text((x, top + label_h + 100), 'not found', fill=(220, 80, 80), font=font(18))
            continue
        img.paste(f, (x, top + label_h))
        _, medium, small = ladder(f)
        ly = top + label_h + cell_h + 6
        img.paste(medium.resize((82, 52), Image.NEAREST), (x, ly))
        img.paste(medium, (x + 92, ly + 13))
        img.paste(small.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
        img.paste(small, (x + 220, ly + 22))
d.text((pad, H - 30), 'Each flag at full size, then its 41 by 26 and 10 by 7 versions enlarged and at their true size. Nothing installed.', fill=(150, 150, 150), font=font(14))
img.save(out_path, quality=88)
print([f is not None for f in new])

"""Review sheet for the ideology pilot after answers 135 and 136: each realm as Wild, Light, Dominion and Shadow, the starting government's
flag taken from where the accepted arms were drawn, and an identity flag in a fifth column where one exists. Slicing and resizing only.

  python docs/plans/flags_v2/scripts/pilot2_sheet.py <layout.json> <out jpg>

layout.json: {"title": str, "rows": [{"name", "tag", "start", "cells": {group: source}, "identity": {"label", "source"}}]}
A source is {"path": file} for a whole flag file or {"path": sheet, "row": r, "col": c, "rows": n, "cols": k} for a cell of a sheet.
"""
import json
import os
import sys

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from review_sheets import NAMES, cut_flags, font, ladder  # noqa: E402

layout_path, out_path = sys.argv[1:3]
layout = json.load(open(layout_path, encoding='utf-8'))
cache = {}


def flag(src):
    if 'row' not in src:
        return Image.open(src['path']).convert('RGB').resize((410, 260), Image.LANCZOS)
    key = (src['path'], src['rows'], src['cols'])
    if key not in cache:
        cache[key] = cut_flags(Image.open(src['path']), src['rows'], src['cols'])
    return cache[key][src['row'] * src['cols'] + src['col']]


groups = ['neutrality', 'democratic', 'fascism', 'communism']
cols = 5 if any(r.get('identity') for r in layout['rows']) else 4
cell_w, cell_h, pad, label_h, lad_h, label_w = 410, 260, 18, 34, 62, 230
W = cols * (cell_w + pad) + pad + label_w
H = 70 + len(layout['rows']) * (label_h + cell_h + lad_h + pad) + 40
img = Image.new('RGB', (W, H), (38, 38, 40))
d = ImageDraw.Draw(img)
d.text((pad, 18), layout['title'], fill=(235, 230, 215), font=font(26))
for r, row in enumerate(layout['rows']):
    top = 70 + r * (label_h + cell_h + lad_h + pad)
    d.text((pad, top + label_h + 4), row['name'], fill=(235, 230, 215), font=font(22))
    d.text((pad, top + label_h + 34), row['tag'], fill=(160, 160, 160), font=font(18))
    items = [(NAMES[g] + (' (start: ' + row.get('start_label', 'accepted arms') + ')' if g == row['start'] else ''), row['cells'][g], g == row['start']) for g in groups]
    if row.get('identity'):
        items.append((row['identity']['label'], row['identity']['source'], False))
    for c, (label, src, start) in enumerate(items):
        x = pad + label_w + c * (cell_w + pad)
        d.text((x, top + 6), label, fill=(215, 190, 120) if start else (190, 190, 190), font=font(18))
        f = flag(src) if src else None
        if f is None:
            d.text((x, top + label_h + 100), 'not found' if src else 'not redrawn', fill=(220, 80, 80) if src else (120, 120, 120), font=font(18))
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
print('ok')

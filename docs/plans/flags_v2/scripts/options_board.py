"""Options board for answer 139: one page per realm, a row of base-arms options (its start flag) and a row of options for each other
government, every flag numbered for the owner to pick by number, each with its 41 by 26 and 10 by 7 versions. Slicing and resizing only.

  python docs/plans/flags_v2/scripts/options_board.py <options json> <briefs.json> <raw dir> <reuse.json> <out dir>

reuse.json maps an option number to a source already drawn: {"path": file} or {"path", "row", "col", "rows", "cols"}.
"""
import json
import os
import sys
import textwrap

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from review_sheets import NAMES, cut_flags, font, ladder  # noqa: E402

opt_path, briefs_path, raw_dir, reuse_path, out_dir = sys.argv[1:6]
options = json.load(open(opt_path, encoding='utf-8'))
briefs = json.load(open(briefs_path, encoding='utf-8'))
reuse = json.load(open(reuse_path, encoding='utf-8'))
src = dict(reuse)
for s in briefs:
    for k, c in enumerate(s['cells']):
        src[c['n']] = {'path': f"{raw_dir}/prod_{s['number']}-v1.png", 'row': k // s['cols'], 'col': k % s['cols'], 'rows': s['rows'], 'cols': s['cols']}
cache = {}


def flag(s):
    if 'row' not in s:
        return Image.open(s['path']).convert('RGB').resize((410, 260), Image.LANCZOS)
    key = (s['path'], s['rows'], s['cols'])
    if key not in cache:
        cache[key] = cut_flags(Image.open(s['path']), s['rows'], s['cols'])
    return cache[key][s['row'] * s['cols'] + s['col']]


os.makedirs(out_dir, exist_ok=True)
groups = ['neutrality', 'democratic', 'fascism', 'communism']
for tag, r in options['realms'].items():
    rows = []
    start = r['start']
    if 'base' in r:
        rows.append((f"{NAMES[start]}: the start flag (base arms)", r['base']))
    else:
        rows.append((f"{NAMES[start]}: the start flag, kept (K158)", [{'n': f'{tag}-start', 'why': r['base_note']}]))
        src[f'{tag}-start'] = {'path': f'gfx/flags/{tag}.tga'}
    for g in groups:
        if g != start and g in r:
            rows.append((NAMES[g], r[g]))
    cols = max(len(x[1]) for x in rows)
    cell_w, cell_h, pad, label_h, lad_h, label_w, cap_h = 410, 260, 18, 30, 62, 200, 62
    W = cols * (cell_w + pad) + pad + label_w
    H = 70 + len(rows) * (label_h + cell_h + lad_h + cap_h + pad) + 30
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), f"{r['name']} ({tag}): options to pick by number (answer 139)", fill=(235, 230, 215), font=font(26))
    for ri, (title, opts) in enumerate(rows):
        top = 70 + ri * (label_h + cell_h + lad_h + cap_h + pad)
        for li, line in enumerate(textwrap.wrap(title, 16)):
            d.text((pad, top + label_h + 4 + li * 22), line, fill=(215, 190, 120) if ri == 0 else (235, 230, 215), font=font(18))
        for c, o in enumerate(opts):
            x = pad + label_w + c * (cell_w + pad)
            d.text((x, top + 4), o['n'], fill=(235, 230, 215), font=font(20))
            f = flag(src[o['n']]) if o['n'] in src else None
            if f is None:
                d.text((x, top + label_h + 100), 'not drawn', fill=(220, 80, 80), font=font(18))
                continue
            img.paste(f, (x, top + label_h))
            _, medium, small = ladder(f)
            ly = top + label_h + cell_h + 6
            img.paste(medium.resize((82, 52), Image.NEAREST), (x, ly))
            img.paste(medium, (x + 92, ly + 13))
            img.paste(small.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
            img.paste(small, (x + 220, ly + 22))
            for li, line in enumerate(textwrap.wrap(o.get('why', ''), 58)[:4]):
                d.text((x, ly + lad_h - 4 + li * 15), line, fill=(175, 175, 175), font=font(13))
    img.save(os.path.join(out_dir, f'options_{tag}.jpg'), quality=86)
    print(tag, len(rows), 'rows')

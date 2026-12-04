"""One review page per family (owner answer 216): a row per realm with its four governments (Wild, Light, Dominion, Shadow; the start
marked), each flag at full size with its 41x26 and 10x7 versions, its contrast numbers and the gates' faults (pure white field among
them), beside the real flags the family follows.

  python docs/plans/flags_v2/scripts/families216_pages.py <briefs.json,...> <log.jsonl> <family_cells.json> <flag_sources.json> <out.jpg>

A realm's start flag already drawn by the answer-213 builder can be given as extra briefs (its cell tag is the realm tag alone). Sheets
are cut on an even grid and trimmed to content; transparency is laid on the grey ground first; a later sheet replaces an earlier cell.
Slicing and resizing only; nothing is installed.
"""
import json
import os
import sys
import time

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from contrast_check import measure  # noqa: E402
from review_sheets import font  # noqa: E402

briefs, logp, cp, srcp, out = sys.argv[1:6]
C = json.load(open(cp, encoding='utf-8'))
H = json.load(open(os.path.join(os.path.dirname(__file__), '../../../../tools/content/data/world/heraldry_v2.json'), encoding='utf-8'))['realms']
path = {}
for line in open(logp, encoding='utf-8'):
    e = json.loads(line)
    if e.get('ok'):
        path[e['sheet']] = e['path']


def grid_cut(im, rows, cols):
    im = im.convert('RGBA')
    g = Image.new('RGBA', im.size, (107, 107, 107, 255))
    g.alpha_composite(im)
    im = g.convert('RGB')
    W, H_ = im.size
    res = []
    for r in range(rows):
        for c in range(cols):
            cell = im.crop((c * W // cols, r * H_ // rows, (c + 1) * W // cols, (r + 1) * H_ // rows))
            a = np.asarray(cell, dtype=np.int16)
            mask = np.abs(a - np.array([107, 107, 107])).sum(axis=2) > 40
            xs = np.nonzero(mask.mean(axis=0) > 0.03)[0]
            ys = np.nonzero(mask.mean(axis=1) > 0.03)[0]
            res.append(cell.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)) if len(xs) and len(ys) else None)
    return res


cells = {}
for b in briefs.split(','):
    for s in json.load(open(b, encoding='utf-8')):
        if s['number'] not in path:
            continue
        flags = grid_cut(Image.open(path[s['number']]), s['rows'], s['cols'])
        for k, c in enumerate(s['cells']):
            key = c['tag'] if '-' in c['tag'] else f"{c['tag']}-{H[c['tag']]['start']}"
            cells[key] = (c, flags[k])
realms = []
for c in C['cells']:
    if c['tag'] not in realms:
        realms.append(c['tag'])
G = ['neutrality', 'democratic', 'fascism', 'communism']
NAME = {'neutrality': 'Wild', 'democratic': 'Light', 'fascism': 'Dominion', 'communism': 'Shadow'}
why = {f"{c['tag']}-{c['gov']}": c['why'] for c in C['cells']}
cw, ch, pad, side = 400, 254, 20, 220
row_h = 34 + ch + 120
W = pad + side + 4 * (cw + pad)
Hh = 70 + len(realms) * (row_h + pad) + 40
img = Image.new('RGB', (W, Hh), (38, 38, 40))
d = ImageDraw.Draw(img)
d.text((pad, 18), f"Flags v2, answer 216: {C['title']}", fill=(235, 230, 215), font=font(22))
faults = []
for r, t in enumerate(realms):
    top = 70 + r * (row_h + pad)
    d.text((pad, top + 30), H[t]['name'], fill=(215, 190, 120), font=font(20))
    d.text((pad, top + 56), t, fill=(160, 160, 160), font=font(16))
    for k, g in enumerate(G):
        x = pad + side + k * (cw + pad)
        start = g == H[t]['start']
        d.text((x, top), NAME[g] + (' (start)' if start else ''), fill=(215, 190, 120) if start else (190, 190, 190), font=font(17))
        c, f = cells.get(f'{t}-{g}', (None, None))
        if f is None:
            d.text((x, top + 120), 'not drawn', fill=(220, 80, 80), font=font(18))
            faults.append(f'{t} {g}: not drawn')
            continue
        img.paste(f.resize((cw, ch), Image.LANCZOS), (x, top + 26))
        m, s7 = f.resize((41, 26), Image.LANCZOS), f.resize((10, 7), Image.LANCZOS)
        ly = top + 26 + ch + 6
        img.paste(m.resize((82, 52), Image.NEAREST), (x, ly))
        img.paste(m, (x + 92, ly + 13))
        img.paste(s7.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
        img.paste(s7, (x + 220, ly + 22))
        res, fails = measure(f)
        d.text((x, ly + 58), ', '.join(f'{q} {res[q]}' for q in ('charge', 'fields', 'colour', 'distance') if q in res), fill=(200, 200, 200), font=font(13))
        if 'pure white field' in fails:
            d.text((x, ly + 76), 'PURE WHITE FIELD', fill=(230, 90, 80), font=font(14))
            faults.append(f'{t} {g}: pure white field')
        w = why.get(f'{t}-{g}') or (c or {}).get('why', '')
        d.text((x, ly + 94), ('why: ' + w)[:60], fill=(170, 210, 160), font=font(13))
d.text((pad, Hh - 30), 'Proposals for the owner, not canon. Nothing installed.', fill=(150, 150, 150), font=font(14))
# OneDrive can refuse a write for a moment (Errno 22); retry before giving up.
for attempt in range(30):
    try:
        img.save(out, quality=88)
        break
    except OSError:
        if attempt == 29:
            raise
        time.sleep(1)
print('ok', len(realms), 'realms;', 'faults:', faults)

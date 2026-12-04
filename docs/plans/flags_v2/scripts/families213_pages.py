"""Review pages for the answer-213 realm families: one realm per cell, its start flag at full size with its 41x26 and 10x7 versions, its
contrast numbers and the line on why it flies that charge, grouped under its people beside the real flag the family follows.

  python docs/plans/flags_v2/scripts/families213_pages.py <briefs.json,...> <log.jsonl> <families.json> <flag_sources.json> <out prefix>

Sheets are cut on an even grid and trimmed to their content (shaped flies leave grey that review_sheets.cut_flags misreads); a sheet that
came back with transparency is laid on the grey ground first. A later sheet for the same realm replaces the earlier one. Slicing and
resizing only; nothing is installed.
"""
import json
import os
import sys
import textwrap

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from contrast_check import measure  # noqa: E402
from review_sheets import font  # noqa: E402

briefs, logp, famp, srcp, prefix = sys.argv[1:6]
F = json.load(open(famp, encoding='utf-8'))
SRC = {e['id']: e for e in json.load(open(srcp, encoding='utf-8'))['people']}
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
    W, H = im.size
    out = []
    for r in range(rows):
        for c in range(cols):
            cell = im.crop((c * W // cols, r * H // rows, (c + 1) * W // cols, (r + 1) * H // rows))
            a = np.asarray(cell, dtype=np.int16)
            mask = np.abs(a - np.array([107, 107, 107])).sum(axis=2) > 40
            xs = np.nonzero(mask.mean(axis=0) > 0.03)[0]
            ys = np.nonzero(mask.mean(axis=1) > 0.03)[0]
            out.append(cell.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)) if len(xs) and len(ys) else None)
    return out


cells = {}
for b in briefs.split(','):
    for s in json.load(open(b, encoding='utf-8')):
        if s['number'] not in path:
            continue
        flags = grid_cut(Image.open(path[s['number']]), s['rows'], s['cols'])
        for k, c in enumerate(s['cells']):
            cells[c['tag']] = (c, flags[k])
peoples = []
# Concept rows (cells whose tag is no realm, such as answer 215's three new lake-crown concepts) come first, under their own group.
realm_tags = {r['tag'] for r in F['realms']}
extra = {}
for t, (c, f) in cells.items():
    if t not in realm_tags:
        extra.setdefault(c['group'], []).append(t)
for r in F['realms']:
    if r['tag'] in cells and r['people'] not in peoples:
        peoples.append(r['people'])
cw, ch, pad, side, ncol = 400, 254, 20, 300, 5
row_h = 40 + ch + 150
rows = [(g, sorted(ts), True) for g, ts in extra.items()]
for p in peoples:
    tags = [r['tag'] for r in F['realms'] if r['people'] == p and r['tag'] in cells]
    for i in range(0, len(tags), ncol):
        rows.append((p, tags[i:i + ncol], i == 0))
for pg in range(0, len(rows), 5):
    group = rows[pg:pg + 5]
    W, H = pad + side + ncol * (cw + pad), 70 + len(group) * (row_h + pad) + 40
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), 'Flags v2, answer 213: realm families on the accepted field, each realm its own charge and colours on its people\'s real flag', fill=(235, 230, 215), font=font(22))
    for r, (p, tags, head) in enumerate(group):
        top = 70 + r * (row_h + pad)
        if head and p not in F['families']:
            d.text((pad, top), 'new concepts (answer 215)', fill=(215, 190, 120), font=font(17))
        elif head:
            fam = F['families'][p]
            d.text((pad, top), f"{p}"[:28], fill=(215, 190, 120), font=font(17))
            d.text((pad, top + 20), f"main {fam['main']}"[:36], fill=(170, 170, 170), font=font(12))
            s = SRC.get(fam.get('ref_id', p))
            if s and os.path.exists(s['local']):
                im = Image.open(s['local']).convert('RGB')
                im.thumbnail((side - 20, ch))
                img.paste(im, (pad, top + 30))
                for i, ln in enumerate(textwrap.wrap('real flag: ' + s['file'].split(':', 1)[1], 40)[:3]):
                    d.text((pad, top + 36 + im.height + i * 15), ln, fill=(150, 150, 150), font=font(12))
        for k, t in enumerate(tags):
            c, f = cells[t]
            x = pad + side + k * (cw + pad)
            d.text((x, top), c['label'], fill=(215, 190, 120), font=font(17))
            if f is None:
                d.text((x, top + 120), 'not found', fill=(220, 80, 80), font=font(18))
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
            for i, ln in enumerate(textwrap.wrap('why: ' + c.get('why', ''), 56)[:3]):
                d.text((x, ly + 76 + i * 17), ln, fill=(170, 210, 160), font=font(13))
    d.text((pad, H - 30), 'Start flags; ideology variants follow once the families are accepted. Proposals for the owner, not canon. Nothing installed.', fill=(150, 150, 150), font=font(14))
    img.save(f'{prefix}_{pg // 5 + 1}.jpg', quality=88)
print('ok', len(cells))

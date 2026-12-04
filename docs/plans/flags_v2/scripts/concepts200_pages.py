"""Review pages for the answer-200 field: one row per people, the real flag it follows beside its concepts, each concept at full size with
its 41x26 and 10x7 versions, its contrast numbers and the line on why that people would fly it; five peoples to a page. The grave hosts' and
Netherborn's accepted concepts (80, 81, 82, 87, 88 of the c188 field) are carried over from their own sheets.

  python docs/plans/flags_v2/scripts/concepts200_pages.py <briefs.json[,redraws.json]> <log.jsonl> <banner_language.json> <flag_sources.json> <out prefix> <kept briefs.json,...> <kept concept numbers>

Slicing and resizing only; nothing is installed.
"""
import json
import os
import sys
import textwrap

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from contrast_check import measure  # noqa: E402
from review_sheets import cut_flags, font  # noqa: E402

briefs, logp, langp, srcp, prefix, kept_briefs, kept_n = sys.argv[1:8]
kept_n = {int(x) for x in kept_n.split(',')}
L = {p['id']: p for p in json.load(open(langp, encoding='utf-8'))['peoples']}
SRC = {e['id']: e for e in json.load(open(srcp, encoding='utf-8'))['people']}
path = {}
for line in open(logp, encoding='utf-8'):
    e = json.loads(line)
    if e.get('ok'):
        path[e['sheet']] = e['path']
rows = {}


GRID = {int(x) for x in os.environ.get('GRID_CUT', '').split(',') if x}


def grid_cut(im, rows, cols):
    # Shaped flags (pennants, a draco) leave grey around them, which review_sheets.cut_flags misreads; split the sheet evenly and trim each
    # cell to the pixels that differ from the grey ground.
    import numpy as np  # noqa: PLC0415
    im = im.convert('RGB')
    W, H = im.size
    out = []
    for r in range(rows):
        for c in range(cols):
            cell = im.crop((c * W // cols, r * H // rows, (c + 1) * W // cols, (r + 1) * H // rows))
            a = np.asarray(cell, dtype=np.int16)
            mask = np.abs(a - a[2, 2]).sum(axis=2) > 40
            # keep only rows and columns that are mostly flag, so a neighbour's spill at the slice edge is trimmed off
            xs = np.nonzero(mask.mean(axis=0) > 0.15)[0]
            ys = np.nonzero(mask.mean(axis=1) > 0.15)[0]
            out.append(cell.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)) if len(xs) and len(ys) else None)
    return out


def add(sheets, keep=None):
    for s in sheets:
        im = Image.open(path[s['number']])
        if s['number'] in GRID and im.mode in ('RGBA', 'LA', 'P'):  # a grid-cut sheet returned with transparency: lay it on the grey ground, or it turns black
            im = im.convert('RGBA')
            g = Image.new('RGBA', im.size, (107, 107, 107, 255))
            g.alpha_composite(im)
            im = g.convert('RGB')
        flags = grid_cut(im, s['rows'], s['cols']) if s['number'] in GRID else cut_flags(im, s['rows'], s['cols'])
        for k, c in enumerate(s['cells']):
            if keep is not None and c['n'] not in keep:
                continue
            c = dict(c, kept=keep is not None)
            row = rows.setdefault(c['group'], [])
            row[:] = [x for x in row if x[0]['n'] != c['n'] or x[0]['kept'] != c['kept']]  # a later sheet redraws the concept
            row.append((c, flags[k]))


for b in kept_briefs.split(','):
    add(json.load(open(b, encoding='utf-8')), kept_n)
for b in briefs.split(','):
    add(json.load(open(b, encoding='utf-8')))
order = [p for p in L if p in rows]
ncol = max(len(v) for v in rows.values())
cw, ch, pad, side = 400, 254, 20, 300
row_h = 40 + ch + 150
for pg in range(0, len(order), 5):
    group = order[pg:pg + 5]
    W, H = pad + side + ncol * (cw + pad), 70 + len(group) * (row_h + pad) + 40
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), 'Flags v2, answer 200: concepts by people, each built on the real flag beside it, only the charge changed', fill=(235, 230, 215), font=font(24))
    for r, pid in enumerate(group):
        top = 70 + r * (row_h + pad)
        d.text((pad, top), L[pid]['people'][:34], fill=(215, 190, 120), font=font(19))
        s = SRC.get(pid)
        if s and os.path.exists(s['local']):
            im = Image.open(s['local']).convert('RGB')
            im.thumbnail((side - 20, ch))
            img.paste(im, (pad, top + 30))
            for i, ln in enumerate(textwrap.wrap('real flag: ' + s['file'].split(':', 1)[1], 40)[:3]):
                d.text((pad, top + 36 + im.height + i * 15), ln, fill=(150, 150, 150), font=font(12))
            d.text((pad, top + 84 + im.height), s.get('licence', ''), fill=(130, 130, 130), font=font(12))
        elif pid == 'dark_orders':
            d.text((pad, top + 40), 'accepted by the owner (answer 200)', fill=(170, 210, 160), font=font(14))
        for k, (c, f) in enumerate(sorted(rows[pid], key=lambda x: x[0]['n'])):
            x = pad + side + k * (cw + pad)
            tag = f" (kept: c188 concept {c['n']})" if c.get('kept') else (f" (lettered: {c['realm']})" if c.get('text') else '')
            d.text((x, top), (f"G{sorted(kept_n).index(c['n']) + 1}" if c.get('kept') else f"concept {c['n']}") + tag, fill=(215, 190, 120), font=font(17))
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
    d.text((pad, H - 30), 'Proposals for the owner, not canon. Each concept at full size, then at 41 by 26 and 10 by 7; contrast_check.py numbers. Nothing installed.', fill=(150, 150, 150), font=font(14))
    img.save(f'{prefix}_{pg // 5 + 1}.jpg', quality=88)
print('ok', len(order))

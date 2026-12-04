"""Numbered option pages for the answer-186 field of flag concepts: sixteen concepts to a page, each with its number, its historical model and
its example realm, at full size with its 41x26 and 10x7 versions and the contrast gate's numbers.

  python docs/plans/flags_v2/scripts/concepts186_pages.py <briefs.json> <log.jsonl> <out prefix> [concepts.json]

With concepts.json, each concept shows a small crop of its period source (answer 187) and the rubric answer to 'would this pass for a
flag in a medieval manuscript?' recorded per cell.

Slicing and resizing only; nothing is installed.
"""
import json
import os
import sys

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from contrast_check import measure  # noqa: E402
from review_sheets import cut_flags, font  # noqa: E402

briefs, logp, prefix = sys.argv[1:4]
concepts = {c['n']: c for c in json.load(open(sys.argv[4], encoding='utf-8'))['concepts']} if len(sys.argv) > 4 else {}
anchors = json.load(open(sys.argv[4], encoding='utf-8')).get('anchors', {}) if len(sys.argv) > 4 else {}
sheets = json.load(open(briefs, encoding='utf-8'))
path = {}
for line in open(logp, encoding='utf-8'):
    e = json.loads(line)
    if e.get('ok'):
        path[e['sheet']] = e['path']
cells = []
for s in sheets:
    flags = cut_flags(Image.open(path[s['number']]), s['rows'], s['cols'])
    cells += [(c, flags[k]) for k, c in enumerate(s['cells'])]
cw, ch, pad, cols = 410, 260, 22, 4
cell_h = 54 + ch + 120
for p in range(0, len(cells), 16):
    group = cells[p:p + 16]
    rows = (len(group) + cols - 1) // cols
    W, H = pad + cols * (cw + pad), 70 + rows * (cell_h + pad) + 40
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), 'Flags v2, answers 186 and 187: numbered flag concepts in the manner of medieval armorials, each beside a period source (which does the owner like?)', fill=(235, 230, 215), font=font(24))
    for i, (c, f) in enumerate(group):
        x, y = pad + (i % cols) * (cw + pad), 70 + (i // cols) * (cell_h + pad)
        d.text((x, y), f"{c['n']}. {c['model']}"[:52], fill=(215, 190, 120), font=font(18))
        d.text((x, y + 24), f"e.g. {c['realm']}"[:58], fill=(170, 170, 170), font=font(15))
        if f is None:
            d.text((x, y + 150), 'not found', fill=(220, 80, 80), font=font(18))
            continue
        img.paste(f.resize((cw, ch), Image.LANCZOS), (x, y + 54))
        m, s7 = f.resize((41, 26), Image.LANCZOS), f.resize((10, 7), Image.LANCZOS)
        ly = y + 54 + ch + 6
        img.paste(m.resize((82, 52), Image.NEAREST), (x, ly))
        img.paste(m, (x + 92, ly + 13))
        img.paste(s7.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
        img.paste(s7, (x + 220, ly + 22))
        res, fails = measure(f)
        d.text((x, ly + 58), ', '.join(f'{a} {res[a]}' for a in ('charge', 'fields', 'colour', 'distance') if a in res), fill=(200, 200, 200), font=font(14))
        full = concepts.get(c['n'], {})
        a = anchors.get(full.get('anchor', ''), {})
        if a:
            src = Image.open(a['crop']).convert('RGB')
            src.thumbnail((112, 82))
            img.paste(src, (x + cw - src.width, ly))
        if full.get('manuscript_read'):
            d.text((x, ly + 78), ('manuscript? ' + full['manuscript_read'])[:62], fill=(170, 210, 160), font=font(14))
    d.text((pad, H - 30), 'Each concept at full size, then at 41 by 26 and 10 by 7; contrast_check.py numbers. The realms are examples only. Nothing installed.', fill=(150, 150, 150), font=font(14))
    img.save(f'{prefix}_{p // 16 + 1}.jpg', quality=88)
print('ok', len(cells))

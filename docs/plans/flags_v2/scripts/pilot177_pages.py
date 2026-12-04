"""Review pages for the answer-177 banner pilot: two realms to a page, each realm's six banners (four numbered start options, its Shadow and
one other government) at full size with their 41x26 and 10x7 versions and the contrast gate's numbers (contrast_check.py).

  python docs/plans/flags_v2/scripts/pilot177_pages.py <briefs.json> <log.jsonl> <out prefix> [--grid out.json]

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
sheets = json.load(open(briefs, encoding='utf-8'))
path = {}
for line in open(logp, encoding='utf-8'):
    e = json.loads(line)
    if e.get('ok'):
        path[e['sheet']] = e['path']
cw, ch, pad, label_w = 410, 260, 18, 150
rows_per_page = 2
grid = {}
for p in range(0, len(sheets), rows_per_page):
    group = sheets[p:p + rows_per_page]
    W = pad + label_w + 6 * (cw + pad)
    row_h = 34 + ch + 70 + 34 + pad
    H = 70 + len(group) * row_h + 40
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), 'Flags v2, answer 177 pilot: the banner style (numbered start options, then Shadow and one other government)', fill=(235, 230, 215), font=font(24))
    for r, s in enumerate(group):
        flags = cut_flags(Image.open(path[s['number']]), s['rows'], s['cols'])
        top = 70 + r * row_h
        tag = s['cells'][0]['tag']
        d.text((pad, top + 40), s['cells'][0]['label'].split(',')[0], fill=(235, 230, 215), font=font(22))
        d.text((pad, top + 70), tag, fill=(160, 160, 160), font=font(18))
        for k, c in enumerate(s['cells']):
            f = flags[k]
            x = pad + label_w + k * (cw + pad)
            opt = c['id'].split('-')[1]
            title = f'start option {opt}' if opt.isdigit() else c['label'].split(', ')[-1]
            d.text((x, top + 6), title, fill=(215, 190, 120) if opt.isdigit() else (190, 190, 190), font=font(18))
            if f is None:
                d.text((x, top + 120), 'not found', fill=(220, 80, 80), font=font(18))
                continue
            img.paste(f.resize((cw, ch), Image.LANCZOS), (x, top + 34))
            m, s7 = f.resize((41, 26), Image.LANCZOS), f.resize((10, 7), Image.LANCZOS)
            ly = top + 34 + ch + 6
            img.paste(m.resize((82, 52), Image.NEAREST), (x, ly))
            img.paste(m, (x + 92, ly + 13))
            img.paste(s7.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
            img.paste(s7, (x + 220, ly + 22))
            res, fails = measure(f)
            grid[c['id']] = {**res, 'fails': fails, 'sheet': s['number'], 'cell': k}
            txt = ', '.join(f'{a} {res[a]}' for a in ('charge', 'fields', 'grey', 'distance') if a in res)
            d.text((x, ly + 58), txt, fill=(200, 200, 200), font=font(14))
            if fails:
                d.text((x, ly + 76), '; '.join(fails)[:60], fill=(230, 120, 100), font=font(14))
    d.text((pad, H - 30), 'Each banner at full size, then at 41 by 26 and 10 by 7, enlarged and at true size; contrast_check.py numbers below. Nothing installed.', fill=(150, 150, 150), font=font(14))
    img.save(f'{prefix}_{p // rows_per_page + 1}.jpg', quality=88)
if '--grid' in sys.argv:
    json.dump(grid, open(sys.argv[sys.argv.index('--grid') + 1], 'w', encoding='utf-8'), indent=0)
print('ok', len(grid))

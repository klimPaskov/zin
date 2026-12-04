"""Review pages for the answer-188 concept field: one row per people, its period source beside its concepts, each concept at full size with its
41x26 and 10x7 versions, its contrast numbers and the line on why that people would fly it; five peoples to a page. Also writes the
banner-language table as Markdown.

  python docs/plans/flags_v2/scripts/concepts188_pages.py <briefs.json[,more.json]> <log.jsonl> <banner_language.json> <out prefix> <table.md>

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

briefs, logp, langp, prefix, table_md = sys.argv[1:6]
sheets = [s for b in briefs.split(',') for s in json.load(open(b, encoding='utf-8'))]
L = {p['id']: p for p in json.load(open(langp, encoding='utf-8'))['peoples']}
path = {}
for line in open(logp, encoding='utf-8'):
    e = json.loads(line)
    if e.get('ok'):
        path[e['sheet']] = e['path']
rows = {}
for s in sheets:
    flags = cut_flags(Image.open(path[s['number']]), s['rows'], s['cols'])
    for k, c in enumerate(s['cells']):
        row = rows.setdefault(c['group'], [])
        row[:] = [x for x in row if x[0]['n'] != c['n']]  # a later sheet redraws the concept
        row.append((c, flags[k]))
for g in rows:
    rows[g].sort(key=lambda x: x[0]['n'])
order = [p for p in L if p in rows]
cw, ch, pad, side = 400, 254, 20, 300
row_h = 40 + ch + 150
ncol = max(len(v) for v in rows.values())
for pg in range(0, len(order), 5):
    group = order[pg:pg + 5]
    W, H = pad + side + ncol * (cw + pad), 70 + len(group) * (row_h + pad) + 40
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), 'Flags v2, answer 188: concepts by people, each in its own period manner beside its source (no form repeats across peoples)', fill=(235, 230, 215), font=font(24))
    for r, pid in enumerate(group):
        p = L[pid]
        top = 70 + r * (row_h + pad)
        d.text((pad, top), p['people'][:34], fill=(215, 190, 120), font=font(19))
        for i, ln in enumerate(textwrap.wrap(p['period'], 34)[:3]):
            d.text((pad, top + 26 + i * 18), ln, fill=(170, 170, 170), font=font(14))
        a = p.get('anchor', {})
        if a.get('local') and os.path.exists(a['local']):
            src = Image.open(a['local']).convert('RGB')
            src.thumbnail((side - 20, ch))
            img.paste(src, (pad, top + 84))
            d.text((pad, top + 90 + src.height), ('source: ' + a['file'].split(':', 1)[1])[:44], fill=(140, 140, 140), font=font(12))
            if not a.get('sent_to_model', True):
                d.text((pad, top + 106 + src.height), 'shown only, not sent to the model', fill=(140, 140, 140), font=font(12))
        for k, (c, f) in enumerate(rows[pid]):
            x = pad + side + k * (cw + pad)
            d.text((x, top), f"concept {c['n']}" + (f" (lettered: {c['realm']})" if c.get('text') else ''), fill=(215, 190, 120), font=font(17))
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
            for i, ln in enumerate(textwrap.wrap('why: ' + c['why'], 56)[:3]):
                d.text((x, ly + 76 + i * 17), ln, fill=(170, 210, 160), font=font(13))
    d.text((pad, H - 30), 'Proposals for the owner, not canon. Each concept at full size, then at 41 by 26 and 10 by 7; contrast_check.py numbers. Nothing installed.', fill=(150, 150, 150), font=font(14))
    img.save(f'{prefix}_{pg // 5 + 1}.jpg', quality=88)
md = ['# Banner language by people (owner answer 188)', '',
      'Proposals for the owner, not canon: generated from `production/banner_language_188.json` by `scripts/concepts188_pages.py`. No form is used by two peoples. Text only where answer 180 allows it.', '',
      '| People | Realms | Forms | Field shape | Colours | Period source | Source image |', '|---|---|---|---|---|---|---|']
for p in L.values():
    a = p.get('anchor', {})
    md.append(f"| {p['people']} | {p['realms']} | {'; '.join(p['forms'])} | {p['shape']} | {p['colours']} | {p['period']} | {('[' + a['file'].split(':', 1)[1] + '](' + a['page'] + '), ' + a['licence']) if a.get('page') else ''} |")
T = json.load(open(langp, encoding='utf-8')).get('text_realms')
if T:
    md += ['', '## Realms that write on their banners (owner answer 191)', '', T['about'], '', '| Realm | People | Reason | Text |', '|---|---|---|---|']
    md += [f"| {k} | {L[v['people']]['people']} | {v['reason']} | {v['text']} |" for k, v in T['realms'].items()]
open(table_md, 'w', encoding='utf-8', newline='\n').write('\n'.join(md) + '\n')
print('ok', len(order))

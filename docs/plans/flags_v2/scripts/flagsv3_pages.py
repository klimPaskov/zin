"""Flags v3 review pages (owner answer 247): one row per realm with its four governments (Wild, Light, Dominion, Shadow; the start
marked), each drawn flag at full size beside its processed 41x26 and 10x7 sizes, its contrast numbers and two gates:

- rectangle: the drawn flag's outer edge band must belong to the flag (backing grey or a cut edge fails);
- the contrast gates of contrast_check.py (pure white field among them).

A start flag already installed (a c220 concept or a kept start) is shown from gfx/flags. Under each cell the real banners it was built
on (model outlined) and its library note. Prints the faults; a cell with a fault is never installed.

  python docs/plans/flags_v2/scripts/flagsv3_pages.py <jobs.json> <logs glob> <out prefix> [rows per page]
"""
import glob
import json
import os
import sys
import textwrap
import time

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from contrast_check import measure  # noqa: E402
from review_sheets import font  # noqa: E402

jobs_path, logs_glob, prefix = sys.argv[1:4]
per_page = int(sys.argv[4]) if len(sys.argv) > 4 else 8
jobs = json.load(open(jobs_path, encoding='utf-8'))
done = {}
for lp in glob.glob(logs_glob):
    for line in open(lp, encoding='utf-8'):
        e = json.loads(line)
        if e.get('ok') and e.get('raw'):
            done[e['asset']] = e
GREY = np.array([107, 107, 107])
GOVS = ['neutrality', 'democratic', 'fascism', 'communism']
NAME = {'neutrality': 'Wild', 'democratic': 'Light', 'fascism': 'Dominion', 'communism': 'Shadow'}


def to_41_26(im):
    w, h = im.size
    nh = min(h, round(w * 26 / 41))
    nw = min(w, round(h * 41 / 26))
    return im.crop(((w - nw) // 2, (h - nh) // 2, (w - nw) // 2 + nw, (h - nh) // 2 + nh))


def edge_gate(im):
    a = np.asarray(im.convert('RGB'), dtype=np.int16)
    h, w = a.shape[:2]
    d = max(2, int(min(h, w) * 0.03))
    bad = np.abs(a - GREY).sum(axis=2) < 30
    share = {'top': bad[:d].mean(), 'bottom': bad[-d:].mean(), 'hoist': bad[:, :d].mean(), 'fly': bad[:, -d:].mean()}
    return [f'{k} edge {v:.0%} grey' for k, v in share.items() if v > 0.15]


realms = []
for j in jobs:
    if j['tag'] not in [r[0] for r in realms]:
        realms.append((j['tag'], j['start']))
by = {(j['tag'], j['gov']): j for j in jobs}
cw, ch, pad, side = 360, 228, 18, 150
row_h = 30 + ch + 200
faults, page = [], 0
for pg in range(0, len(realms), per_page):
    group = realms[pg:pg + per_page]
    W, H = pad + side + 4 * (cw + pad), 70 + len(group) * (row_h + pad) + 40
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), f'Flags v3: {os.path.basename(jobs_path)[:-5]}: each realm\'s four governments, start marked; under each, the real banners it was built on (model outlined)', fill=(235, 230, 215), font=font(20))
    for r, (tag, start) in enumerate(group):
        top = 70 + r * (row_h + pad)
        any_job = next((by[(tag, g)] for g in GOVS if (tag, g) in by), {})
        d.text((pad, top + 20), tag, fill=(215, 190, 120), font=font(22))
        d.text((pad, top + 48), (any_job.get('people') or '')[:18], fill=(160, 160, 160), font=font(13))
        for k, g in enumerate(GOVS):
            x = pad + side + k * (cw + pad)
            d.text((x, top), NAME[g] + (' (start)' if g == start else ''), fill=(215, 190, 120) if g == start else (190, 190, 190), font=font(16))
            j = by.get((tag, g))
            if j is None:
                f = f'gfx/flags/{tag}.tga'
                if g == start and os.path.exists(f):
                    im = Image.open(f).convert('RGB')
                    img.paste(im.resize((cw, ch), Image.NEAREST), (x, top + 24))
                    d.text((x, top + 24 + ch + 6), 'installed start (c220 or kept)', fill=(170, 170, 170), font=font(13))
                else:
                    d.text((x, top + 100), 'no design', fill=(220, 80, 80), font=font(16))
                    faults.append(f'{tag} {g}: no design')
                continue
            e = done.get(j['asset'])
            if not e or not os.path.exists(e['raw']):
                d.text((x, top + 100), 'not drawn yet', fill=(220, 160, 80), font=font(16))
                faults.append(f'{tag} {g}: not drawn')
                continue
            raw = Image.open(e['raw']).convert('RGB')
            f = to_41_26(raw)
            img.paste(f.resize((cw, ch), Image.LANCZOS), (x, top + 24))
            ly = top + 24 + ch + 6
            med = f'docs/assets/flags_v3/processed_png/{e["artifact"]}_medium.png'
            sm = f'docs/assets/flags_v3/processed_png/{e["artifact"]}_small.png'
            m41 = Image.open(med).convert('RGB') if os.path.exists(med) else f.resize((41, 26), Image.LANCZOS)
            s10 = Image.open(sm).convert('RGB') if os.path.exists(sm) else f.resize((10, 7), Image.LANCZOS)
            img.paste(m41.resize((82, 52), Image.NEAREST), (x, ly))
            img.paste(m41, (x + 92, ly + 13))
            img.paste(s10.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
            img.paste(s10, (x + 220, ly + 22))
            res, fails = measure(f)
            flags = edge_gate(raw) + (['PURE WHITE FIELD'] if 'pure white field' in fails else []) + ([] if e.get('validated') else ['NOT VALIDATED'])
            d.text((x, ly + 58), ', '.join(f'{q} {res[q]}' for q in ('charge', 'fields', 'colour') if q in res), fill=(200, 200, 200), font=font(12))
            if flags:
                d.text((x, ly + 74), ' / '.join(flags)[:60], fill=(230, 90, 80), font=font(12))
                faults += [f'{tag} {g}: {t}' for t in flags]
            note = ('PROPOSED ' if j.get('proposed') else '') + (f"{j['dark_power']}: " if j.get('dark_power') and g == 'communism' else '') + (j.get('why') or '')
            for i, ln in enumerate(textwrap.wrap(note, 52)[:2]):
                d.text((x, ly + 90 + i * 15), ln, fill=(170, 210, 160), font=font(12))
            tx = x
            for n, rp in enumerate(j['references'][:7]):
                if os.path.exists(rp):
                    im = Image.open(rp).convert('RGB')
                    im.thumbnail((44, 40))
                    img.paste(im, (tx, ly + 124))
                    if n == 0:
                        d.rectangle([tx - 1, ly + 123, tx + im.width, ly + 124 + im.height], outline=(215, 190, 120))
                    tx += im.width + 3
            d.text((x, ly + 170), j['refs_note'][:62], fill=(150, 150, 150), font=font(11))
    page += 1
    for attempt in range(30):
        try:
            img.save(f'{prefix}_{page}.jpg', quality=86)
            break
        except OSError:
            time.sleep(1)
print('ok', len(realms), 'realms on', page, 'pages;', len(faults), 'faults')
for f in faults[:80]:
    print(' ', f)

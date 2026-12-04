"""Review pages for the answer-220 concept field: numbered concepts grouped by people, each beside crops of its real-flag model and its
people's period art source, at full size, 41x26 and 10x7, with the contrast numbers and two gates:

- rectangle (answer 220): the cell's outer edge band must belong to the flag; backing grey, page colour or transparency on any edge
  fails the cell (a cut fly, tails or a torn edge shows there);
- the contrast gates of contrast_check.py (pure white field among them).

  python docs/plans/flags_v2/scripts/concepts220_pages.py <briefs.json> <log.jsonl> <banner_language.json> <flag_sources.json> <out prefix>

Sheets are cut on an even grid and trimmed to their content after laying any transparency on the grey ground; a later sheet replaces an
earlier cell of the same number. Slicing and resizing only; nothing is installed.
"""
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

GREY = np.array([107, 107, 107])
briefs, logp, langp, srcp, prefix = sys.argv[1:6]
briefs = briefs.split(',')
LANG = {p['id']: p for p in json.load(open(langp, encoding='utf-8'))['peoples']}
SRC = {e['id']: e for e in json.load(open(srcp, encoding='utf-8'))['people']}
MANNER = {'dark_shadow': 'dark_orders'}
path = {}
for line in open(logp, encoding='utf-8'):
    e = json.loads(line)
    if e.get('ok'):
        path[e['sheet']] = e['path']


def grid_cut(im, rows, cols):
    """Each cell of an even grid, trimmed to content, with its own alpha kept so the rectangle gate can see transparency."""
    rgba = im.convert('RGBA')
    W, H = rgba.size
    out = []
    for r in range(rows):
        for c in range(cols):
            cell = rgba.crop((c * W // cols, r * H // rows, (c + 1) * W // cols, (r + 1) * H // rows))
            g = Image.new('RGBA', cell.size, (107, 107, 107, 255))
            g.alpha_composite(cell)
            a = np.asarray(g.convert('RGB'), dtype=np.int16)
            mask = np.abs(a - GREY).sum(axis=2) > 40
            xs = np.nonzero(mask.mean(axis=0) > 0.03)[0]
            ys = np.nonzero(mask.mean(axis=1) > 0.03)[0]
            if not (len(xs) and len(ys)):
                out.append((None, None))
                continue
            box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
            out.append((g.convert('RGB').crop(box), cell.crop(box)))
    return out


def rectangle_gate(rgb, rgba):
    """Share of each edge band (3 percent deep) that is backing grey or transparent; any edge above 15 percent fails (a grey border of
    the flag's own reaches about 10 percent; a cut fly or tails reach far more). The aspect must lie near 41:26."""
    a = np.asarray(rgb, dtype=np.int16)
    alpha = np.asarray(rgba)[..., 3]
    h, w = a.shape[:2]
    d = max(2, int(min(h, w) * 0.03))
    bad = (np.abs(a - GREY).sum(axis=2) < 30) | (alpha < 200)
    bands = {'top': bad[:d, :], 'bottom': bad[-d:, :], 'hoist': bad[:, :d], 'fly': bad[:, -d:]}
    share = {k: float(v.mean()) for k, v in bands.items()}
    return [f'{k} edge {v:.0%} backing' for k, v in share.items() if v > 0.15], (w / h)


cells = {}
for s in [s for b in briefs for s in json.load(open(b, encoding='utf-8'))]:
    if s['number'] not in path:
        continue
    flags = grid_cut(Image.open(path[s['number']]), s['rows'], s['cols'])
    if s.get('canvas') and s['rows'] == s['cols'] == 1 and flags[0][0] is not None:
        # A single flag drawn on its own canvas fills it: cut it to 41:26 about its centre (slicing only).
        f, fa = flags[0]
        w, h = f.size
        nh = min(h, round(w * 26 / 41))
        nw = min(w, round(h * 41 / 26))
        box = ((w - nw) // 2, (h - nh) // 2, (w - nw) // 2 + nw, (h - nh) // 2 + nh)
        flags = [(f.crop(box), fa.crop(box))]
    for k, c in enumerate(s['cells']):
        cells[c['n']] = (c, *flags[k], s.get('refs_used', []))
        c['model_note'] = s.get('model_note', '')

order = []
for n in sorted(cells):
    if cells[n][0]['group'] not in order:
        order.append(cells[n][0]['group'])
cw, ch, pad, side, ncol = 400, 254, 20, 300, 4
row_h = 40 + ch + 150 + 96
rows = []
for p in order:
    ns = [n for n in sorted(cells) if cells[n][0]['group'] == p]
    for i in range(0, len(ns), ncol):
        rows.append((p, ns[i:i + ncol], i == 0))
faults = []
page = 0
for pg in range(0, len(rows), 5):
    group = rows[pg:pg + 5]
    W, H = pad + side + ncol * (cw + pad), 70 + len(group) * (row_h + pad) + 40
    img = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(img)
    d.text((pad, 18), 'Flags v2, answer 220: numbered concepts by people, each a full rectangle in its people\'s period manner, under each, the real banners it was built from (model outlined)', fill=(235, 230, 215), font=font(22))
    for r, (p, ns, head) in enumerate(group):
        top = 70 + r * (row_h + pad)
        if head:
            L = LANG.get(MANNER.get(p, p), {})
            d.text((pad, top), (L.get('people', p) if p != 'dark_shadow' else 'Shadow flags (dark powers)')[:34], fill=(215, 190, 120), font=font(16))
            for i, ln in enumerate(textwrap.wrap(L.get('period', ''), 40)[:2]):
                d.text((pad, top + 20 + i * 14), ln, fill=(170, 170, 170), font=font(12))
            y = top + 52
            for label, loc in (('real model', SRC.get(p, {}).get('local')), ('art source', (L.get('anchor') or {}).get('local'))):
                if loc and os.path.exists(loc):
                    im = Image.open(loc).convert('RGB')
                    im.thumbnail((side - 30, 150))
                    img.paste(im, (pad, y))
                    d.text((pad, y + im.height + 2), label, fill=(150, 150, 150), font=font(12))
                    y += im.height + 22
        for k, n in enumerate(ns):
            c, f, fa, used = cells[n]
            x = pad + side + k * (cw + pad)
            d.text((x, top), f"concept {n}: {c['realm']}", fill=(215, 190, 120), font=font(17))
            if f is None:
                d.text((x, top + 120), 'not found', fill=(220, 80, 80), font=font(18))
                faults.append(f'{n}: not found')
                continue
            img.paste(f.resize((cw, ch), Image.LANCZOS), (x, top + 26))
            m, s7 = f.resize((41, 26), Image.LANCZOS), f.resize((10, 7), Image.LANCZOS)
            ly = top + 26 + ch + 6
            img.paste(m.resize((82, 52), Image.NEAREST), (x, ly))
            img.paste(m, (x + 92, ly + 13))
            img.paste(s7.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
            img.paste(s7, (x + 220, ly + 22))
            res, fails = measure(f)
            edge, aspect = rectangle_gate(f, fa)
            if not 1.45 < aspect < 1.72:
                edge.append(f'aspect {aspect:.2f}, not 41:26')
            d.text((x, ly + 58), ', '.join(f'{q} {res[q]}' for q in ('charge', 'fields', 'colour') if q in res) + f', aspect {aspect:.2f}', fill=(200, 200, 200), font=font(13))
            flags = (['NOT A FULL RECTANGLE: ' + '; '.join(edge)] if edge else []) + (['PURE WHITE FIELD'] if 'pure white field' in fails else [])
            if flags:
                d.text((x, ly + 76), ' / '.join(flags)[:64], fill=(230, 90, 80), font=font(13))
                faults += [f'{n}: {t}' for t in flags]
            for i, ln in enumerate(textwrap.wrap('why: ' + c.get('why', ''), 56)[:2]):
                d.text((x, ly + 94 + i * 17), ln, fill=(170, 210, 160), font=font(13))
            # The real references this concept was built from: the model first (outlined), then the manner references.
            tx = x
            for j, rp in enumerate(used[:7]):
                if os.path.exists(rp):
                    im = Image.open(rp).convert('RGB')
                    im.thumbnail((54, 50))
                    img.paste(im, (tx, ly + 134))
                    if j == 0:
                        d.rectangle([tx - 1, ly + 133, tx + im.width, ly + 134 + im.height], outline=(215, 190, 120))
                    tx += im.width + 3
            d.text((x, ly + 188), c.get('model_note', '')[:70], fill=(160, 160, 160), font=font(11))
            d.text((x, ly + 201), c.get('model_note', '')[70:140], fill=(160, 160, 160), font=font(11))
    d.text((pad, H - 30), 'Proposals for the owner, not canon. Nothing installed.', fill=(150, 150, 150), font=font(14))
    page += 1
    for attempt in range(30):
        try:
            img.save(f'{prefix}_{page}.jpg', quality=88)
            break
        except OSError:
            if attempt == 29:
                raise
            time.sleep(1)
print('ok', len(cells), 'concepts on', page, 'pages; faults:', faults)

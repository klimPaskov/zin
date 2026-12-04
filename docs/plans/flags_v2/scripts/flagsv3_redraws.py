"""Flags v3 redraw sheet: every flag in the given logs (a redraw round) at 41:26, with its 41x26 and 10x7 sizes and contrast numbers,
five to a row, so a round of redraws is checked on one page before the full family pages are rebuilt.

  python docs/plans/flags_v2/scripts/flagsv3_redraws.py "<logs glob>" <out.jpg>
"""
import glob
import json
import os
import sys
import time

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from contrast_check import measure  # noqa: E402
from review_sheets import font  # noqa: E402


def to_41_26(im):
    w, h = im.size
    nh = min(h, round(w * 26 / 41))
    nw = min(w, round(h * 41 / 26))
    return im.crop(((w - nw) // 2, (h - nh) // 2, (w - nw) // 2 + nw, (h - nh) // 2 + nh))


logs_glob, out = sys.argv[1:3]
items = []
for lp in sorted(glob.glob(logs_glob)):
    for line in open(lp, encoding='utf-8'):
        e = json.loads(line)
        if e.get('ok') and e.get('raw'):
            items.append(e)
cw, ch, pad, cols = 320, 203, 16, 5
rh = 22 + ch + 80
rows = (len(items) + cols - 1) // cols
img = Image.new('RGB', (pad + cols * (cw + pad), 50 + rows * (rh + pad)), (38, 38, 40))
d = ImageDraw.Draw(img)
d.text((pad, 14), f'Flags v3 redraws: {len(items)} flags', fill=(235, 230, 215), font=font(20))
for n, e in enumerate(items):
    x, y = pad + (n % cols) * (cw + pad), 50 + (n // cols) * (rh + pad)
    d.text((x, y), e['asset'] + ('' if e.get('validated') else '  NOT VALIDATED'), fill=(215, 190, 120), font=font(15))
    f = to_41_26(Image.open(e['raw']).convert('RGB'))
    img.paste(f.resize((cw, ch), Image.LANCZOS), (x, y + 22))
    ly = y + 22 + ch + 6
    m41 = f.resize((41, 26), Image.LANCZOS)
    s10 = f.resize((10, 7), Image.LANCZOS)
    med = f'docs/assets/flags_v3/processed_png/{e.get("artifact")}_medium.png'
    sm = f'docs/assets/flags_v3/processed_png/{e.get("artifact")}_small.png'
    if os.path.exists(med):
        m41 = Image.open(med).convert('RGB')
    if os.path.exists(sm):
        s10 = Image.open(sm).convert('RGB')
    img.paste(m41.resize((82, 52), Image.NEAREST), (x, ly))
    img.paste(m41, (x + 92, ly + 13))
    img.paste(s10.resize((60, 42), Image.NEAREST), (x + 150, ly + 5))
    img.paste(s10, (x + 220, ly + 22))
    res, fails = measure(f)
    d.text((x, ly + 58), ', '.join(f'{q} {res[q]}' for q in ('charge', 'fields', 'colour') if q in res) + ('  PURE WHITE' if 'pure white field' in fails else ''), fill=(200, 200, 200), font=font(12))
for _ in range(30):
    try:
        img.save(out, quality=86)
        break
    except OSError:
        time.sleep(1)
print('ok', len(items), out)

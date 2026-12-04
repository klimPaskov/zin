"""The page of the first ten per-form flags (answer 402) for the owner: each realm's start flag beside its new form flag, the raw
drawing, the 82 x 52 game flag at 3x (nearest), and the 41 x 26 and 10 x 7 sizes at their own pixels on a dark bar.

Run from the repository root:
  python docs/plans/flags_v2/production/v3/pages/forms_first10_page.py <out.jpg>
Reads docs/plans/flags_v2/production/v3/jobs/forms_first10.json (order, notes), gfx/flags/<TAG>.tga (start flags) and
docs/assets/flags_v3/{source_png,processed_png}/<TAG>_<form>-v1*.png. A flag not drawn yet shows as an empty cell.
"""
import json, os, re, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

JOBS = 'docs/plans/flags_v2/production/v3/jobs/forms_first10.json'
RAW = 'docs/assets/flags_v3/source_png/%s-v%d.png'
PRO = 'docs/assets/flags_v3/processed_png/%s-v%d-p1%s.png'


def latest(asset):
    """The highest drawn version of a flag (a redraw after a fault is v2 and onward), 1 when none is drawn yet."""
    vs = [int(m.group(1)) for n in os.listdir('docs/assets/flags_v3/source_png') for m in [re.match(r'%s-v(\d+)\.png$' % re.escape(asset), n)] if m]
    return max(vs, default=1)
ROW_H, PAD = 300, 16
FONT = 'C:/Windows/Fonts/georgia.ttf'


def font(size):
    try:
        return ImageFont.truetype(FONT, size)
    except OSError:
        return ImageFont.load_default()


def open_or_none(p):
    return Image.open(p).convert('RGB') if os.path.exists(p) else None


def fit_h(im, h):
    return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)


def main(out):
    jobs = json.load(open(JOBS, encoding='utf-8'))
    title, small, body = font(30), font(18), font(20)
    cols = [('start flag', 246), ('drawn', 390), ('82 x 52 (3x)', 246), ('41 x 26 and 10 x 7', 120)]
    W = PAD + sum(w + PAD for _, w in cols) + 560
    H = 90 + len(jobs) * (ROW_H + PAD)
    page = Image.new('RGB', (W, H), (34, 30, 26))
    d = ImageDraw.Draw(page)
    d.text((PAD, 20), 'The first ten per-form flags (answer 402): start flag, new form flag, game sizes', font=title, fill=(236, 226, 204))
    x = PAD
    for name, w in cols:
        d.text((x, 62), name, font=small, fill=(190, 178, 150))
        x += w + PAD
    y = 90
    for j in jobs:
        a, tag, form = j['asset'], j['tag'], j['gov']
        start = open_or_none('gfx/flags/%s.tga' % tag)
        v = latest(a)
        raw, big = open_or_none(RAW % (a, v)), open_or_none(PRO % (a, v, ''))
        med, sml = open_or_none(PRO % (a, v, '_medium')), open_or_none(PRO % (a, v, '_small'))
        x = PAD
        if start:
            s = start.resize((246, 156), Image.NEAREST)
            page.paste(s, (x, y + 40))
        x += 246 + PAD
        if raw:
            r = fit_h(raw, 260)
            if r.width > 390:
                r = r.resize((390, round(r.height * 390 / r.width)), Image.LANCZOS)
            page.paste(r, (x, y))
        x += 390 + PAD
        if big:
            page.paste(big.resize((246, 156), Image.NEAREST), (x, y + 40))
        x += 246 + PAD
        bar = Image.new('RGB', (120, 80), (20, 18, 16))
        if med:
            bar.paste(med, (8, 10))
        if sml:
            bar.paste(sml, (60, 20))
        page.paste(bar, (x, y + 40))
        x += 120 + PAD
        d.text((x, y + 4), '%s  %s  (start: %s)%s' % (tag, form.capitalize(), j.get('start', '?'), '  v%d' % v if v > 1 else ''), font=title, fill=(236, 226, 204))
        note = textwrap.fill(j.get('why', ''), 48)
        d.multiline_text((x, y + 50), note, font=body, fill=(205, 196, 176), spacing=4)
        if not raw:
            d.text((PAD + 246 + PAD, y + 120), 'not drawn yet', font=body, fill=(200, 120, 100))
        y += ROW_H + PAD
    page.save(out, quality=90)
    print(out, page.size)


if __name__ == '__main__':
    main(sys.argv[1])

"""Contact sheets of the political-daylight game looks of V6 and V7 (22 November 2026): python sheets_V.py V7d [V6d]
Each sheet puts E4's political daylight boot (drive_E4d, today's relief) in the top row and each named boot below it, the same
steps side by side, each capture at 960x540 (0.6 of the game's 1600x900), JPEG under 600 KB at ../pictures/V_<boots>_<place>.jpg.
--no-today leaves out the E4 row (V_<boots>_clean_<place>.jpg: the clean look of 23 November 2026, shown to the owner without today's map).
The E4 frames came from the earlier step list (capture_E/commands4.py before the single dismiss); the places match within a few
screen px, the framing of the far frames is named by half only."""
import os, sys
from PIL import Image, ImageDraw, ImageFont

R = 'C:/zmap/relief'; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pictures')
# each sheet's two frames by step name, looked up in each boot's own index.txt (the anchored step set of 23 November 2026 numbers
# its steps differently from cmds_Q, and E4d's frames came from cmds_Q)
SHEETS = [('far', ['far, from the start camera', 'far, the middle of the map']),
          ('wall', ['the Wall of Aenor, north of Kingson: mid', 'the Wall of Aenor, north of Kingson: near']),
          ('kingson', ['the Kingson ring: mid', 'the Kingson ring: near']),
          ('lowland', ["Parim's lowland and the Great Lake: mid", "Parim's lowland and the Great Lake: near"]),
          ('south_east', ['the south-east slope (Mount Ergo): mid', 'the south-east slope (Mount Ergo): near']),
          ('sun_isles', ['the Sun isles (x 560, eastward across the wrap line): mid', 'the Sun isles (x 560, eastward across the wrap line): near'])]


def index(boot):
    p = f'{R}/drive_{boot}/index.txt'
    if not os.path.exists(p): p = f'{R}/cmds_Q/index.txt'
    return dict(l.split(' ', 1) for l in open(p, encoding='utf8').read().splitlines() if l.strip())


def find(idx, name):
    hit = [k for k, v in idx.items() if v == name or v.startswith(name + ' (')]
    assert len(hit) == 1, (name, hit); return hit[0]


ONLY = [a.split('=', 1)[1] for a in sys.argv[1:] if a.startswith('--only=')]   # sheet names, e.g. --only=far
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
BASE = next((a.split('=', 1)[1] for a in sys.argv[1:] if a.startswith('--base=')), '')   # the applied build under the overlay
BOOTS = ([] if '--no-today' in sys.argv else ['E4d']) + ARGS
ALIGN = '--no-align' not in sys.argv
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'capture_E'))
import align_pair
W, H, PAD, CAP = 960, 540, 6, 26
font = ImageFont.truetype('arial.ttf', 15)
for name, steps in [x for x in SHEETS if not ONLY or x[0] in ONLY]:
    sheet = Image.new('RGB', (len(steps) * (W + PAD) + PAD, len(BOOTS) * (H + CAP + PAD) + PAD), (24, 24, 24))
    d = ImageDraw.Draw(sheet)
    # two boots without the E4 row (the lead, 24 November 2026): each column's pair is aligned (capture_E/align_pair.py: the first
    # boot's frame fitted by scale and shift onto the second's, both cropped to the overlap) and the first boot's caption states
    # the fit; a pair whose fit is worse than 1 px stops the sheet
    pair = ALIGN and len(BOOTS) == 2
    cells = {}
    for col, name_ in enumerate(steps):
        for row, boot in enumerate(BOOTS):
            idx = index(boot); s = find(idx, name_)
            cells[row, col] = [Image.open(f'{R}/drive_{boot}/{s}.png').convert('RGB'), f'{s}: {idx[s]}', '']
        if pair:
            fa, fb = (f'{R}/drive_{b}/{find(index(b), name_)}.png' for b in (BOOTS[1], BOOTS[0]))
            ac, bc, info = align_pair.align(fa, fb)
            assert info['fit'] <= 1, f'{name}, {name_}: pair fit {info["fit"]} px ({info["tiles_before"]})'
            cells[1, col][0], cells[0, col][0], cells[0, col][2] = ac, bc, align_pair.caption(info)
            print(f'  {name_}: {align_pair.caption(info)}, crop {info["box"]}')
    for (row, col), (im, text, note) in cells.items():
        boot = BOOTS[row]; label = 'E4, today' if boot == 'E4d' else boot[:2]
        x, y = PAD + col * (W + PAD), PAD + row * (H + CAP + PAD)
        w, h = im.size; f = min(W / w, H / h); im = im.resize((round(w * f), round(h * f)), Image.LANCZOS)
        sheet.paste(im, (x + (W - im.size[0]) // 2, y + CAP + (H - im.size[1]) // 2))
        d.text((x + 4, y + 4), ((f'{label} on {BASE}, ' if BASE else f'{label} political daylight, ') + text)[:100 - len(note) // 2]
               + (f' | {note}' if note else ''), fill=(240, 230, 200), font=font)
    p = os.path.join(OUT, f'V_{"_".join(b[:2] for b in ARGS)}{"_clean" if "--no-today" in sys.argv else ""}_{name}.jpg')
    for q in (88, 82, 76, 70, 64, 58):
        sheet.save(p, quality=q, optimize=True)
        if os.path.getsize(p) < 600_000: break
    print(p, os.path.getsize(p), q)

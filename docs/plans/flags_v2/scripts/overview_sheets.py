"""Family overviews and the Ghurgorak worked example for the flags_v2 field (review sheets; slicing and resizing only).

  python docs/plans/flags_v2/scripts/overview_sheets.py <briefs.json> <latest.json> <out dir>

latest.json maps each sheet number to the raw sheet image chosen for it. A family overview shows, for each treatment, the six realms'
base flags (the flag of each realm's starting government) at full size with their 41 by 26 and 10 by 7 versions, so the owner can
compare the treatments of one family on one page. The worked example puts Ghurgorak's installed flag beside the two new treatments.
"""
import json
import os
import sys

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(__file__))
from review_sheets import COLS, NAMES, cut_flags, font  # noqa: E402

briefs_path, latest_path, out_dir = sys.argv[1:4]
briefs = json.load(open(briefs_path, encoding='utf-8'))
latest = {int(k): v for k, v in json.load(open(latest_path, encoding='utf-8')).items()}
cache = {}


def flags_of(n):
    if n not in cache:
        cache[n] = cut_flags(Image.open(latest[n]))
    return cache[n]


def ladder_cell(out, d, f, x, y, w=246, h=156, label=None, gold=False):
    if label:
        d.text((x, y - 22), label, fill=(215, 190, 120) if gold else (200, 200, 200), font=font(16))
    out.paste(f.resize((w, h), Image.LANCZOS), (x, y))
    m = f.resize((41, 26), Image.LANCZOS)
    s = f.resize((10, 7), Image.LANCZOS)
    out.paste(m.resize((82, 52), Image.NEAREST), (x, y + h + 6))
    out.paste(m, (x + 90, y + h + 19))
    out.paste(s.resize((60, 42), Image.NEAREST), (x + 140, y + h + 11))
    out.paste(s, (x + 208, y + h + 28))


by_family = {}
for b in briefs:
    by_family.setdefault(b['family'], []).append(b)

os.makedirs(out_dir, exist_ok=True)
for fi, (fam, sheets) in enumerate(by_family.items(), start=1):
    treatments = {}
    for b in sheets:
        treatments.setdefault((b['treatment'], b['treatment_name'], b['method']), []).append(b)
    rows = len(treatments)
    W, H = 60 + 6 * 262 + 120, 90 + rows * 300 + 30
    out = Image.new('RGB', (W, H), (38, 38, 40))
    d = ImageDraw.Draw(out)
    d.text((24, 20), f"Family {fi}: {sheets[0]['family_name']}", fill=(235, 230, 215), font=font(26))
    d.text((24, 54), 'Each realm\'s base flag (its starting government) per treatment; the full ideology sets are on the numbered sheets.', fill=(160, 160, 160), font=font(15))
    for ti, ((tid, tname, method), bs) in enumerate(treatments.items()):
        top = 100 + ti * 300
        d.text((24, top), f"{tid}: {tname}", fill=(235, 230, 215), font=font(20))
        d.text((24, top + 26), f"sheets {', '.join(str(b['number']) for b in bs)}; ideology by {method}", fill=(160, 160, 160), font=font(14))
        i = 0
        for b in bs:
            fl = flags_of(b['number'])
            for r, realm in enumerate(b['realms']):
                f = fl[r * 4 + COLS.index(realm['start'])]
                if f is not None:
                    ladder_cell(out, d, f, 160 + i * 262 - 120 + 120, top + 72, label=f"{realm['name']} ({NAMES[realm['start']]})")
                i += 1
    out.save(os.path.join(out_dir, f"family_{fi:02d}_{fam}.jpg"), quality=88)

# Ghurgorak, the worked example.
root = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
old = Image.open(os.path.join(root, 'gfx/flags/GHU.tga')).convert('RGB')
ga = next(b for b in briefs if b['family'] == 'elzon_garrisons' and b['treatment'] == 'A' and any(r['tag'] == 'GHU' for r in b['realms']))
gb = next(b for b in briefs if b['family'] == 'elzon_garrisons' and b['treatment'] == 'B' and any(r['tag'] == 'GHU' for r in b['realms']))
W, H = 1700, 1110
out = Image.new('RGB', (W, H), (38, 38, 40))
d = ImageDraw.Draw(out)
d.text((24, 20), 'Ghurgorak (GHU): what was wrong and what is right', fill=(235, 230, 215), font=font(28))
d.text((24, 70), 'Before: the installed flag, a shaded knotted club with a lucky stone, brown on brown; one object, no history, a smear at 10 by 7.', fill=(200, 200, 200), font=font(16))
big = old.resize((410, 260), Image.LANCZOS)
ladder_cell(out, d, big, 24, 130, 410, 260, label='Installed flag (82 by 52, enlarged)')
for k, (b, label) in enumerate([(ga, 'After, treatment A: sea grey, the Order\'s black canton, a red fess with the galley\'s bank of oars'), (gb, 'After, treatment B: sea grey, a red stripe low across it, the black canton')]):
    top = 560 + k * 270
    d.text((24, top - 52), label, fill=(235, 230, 215), font=font(17))
    r = next(i for i, x in enumerate(b['realms']) if x['tag'] == 'GHU')
    fl = flags_of(b['number'])
    for c, g in enumerate(COLS):
        f = fl[r * 4 + c]
        if f is not None:
            ladder_cell(out, d, f, 24 + c * 420, top, 246, 156, label=NAMES[g] + (' (base)' if g == 'neutrality' else ''), gold=(g == 'neutrality'))
d.text((24, H - 34), 'Meaning: the sea orcs of the Long Assault rowed up the Mushroom Seas and choked in the spore-air; the oar-benches that survived dug in on the black heights (magical_lands.md 3.4, 4.4).', fill=(160, 160, 160), font=font(14))
out.save(os.path.join(out_dir, 'worked_example_ghurgorak.jpg'), quality=88)
print('ok')

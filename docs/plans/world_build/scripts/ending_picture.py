"""Review picture for ending_realms_review.md: today's land of the realms roster v2 ends, by group, over relief E4 (wb_common base).

    python -B ending_picture.py OUT.jpg [x0,y0,x1,y1] [scale]
Group 1 (ended by the owner) dark red, group 2 (cut under the owner's rules on peoples) orange, group 3 (cut by the lanes) green,
group 4 (unclear) violet; every other land grey; each ending realm's name on its largest state."""
import os, sys, json
import numpy as np
from scipy import ndimage as ndi
from PIL import Image, ImageDraw, ImageFont
from wb_common import *

G1 = 'UKA SMP'.split()
G2 = ('KRR KAU NLD NOH YAI VRD TRW VAE RFW STI VAT OTR VID NSH TRY YAS VNG MRW MSG AUO NGH KNO STO DNR SUK HRD BUU ESI HAP PLH ULV WUL '
      'ZIL SEU DLO DRN SAE ISD ISM HLG WEL BLU SUY SKU ZHA KHR TTH MUD YLK KHB SEB ALN NIM DNT').split()
G3 = ('KLU SRR DLD TLS MDH NUH VST TRR TIN HII ORN GLM NOQ KRT MOH MDK THY MIH ILA DAE LNW BUD MLM NUR KAA RAK NUA NUU BRZ SHH ZAA LIO SHC '
      'ATS LBS ASH FII LUN HLS ILM KOA NUW GLL').split()
G4 = 'SUL HRN'.split()
COL = {**{t: (150, 20, 20) for t in G1}, **{t: (235, 140, 30) for t in G2}, **{t: (60, 170, 70) for t in G3}, **{t: (150, 80, 200) for t in G4}}

a = sys.argv[1:]
out = a[0]
x0, y0, x1, y1 = [int(v) for v in a[1].split(',')] if len(a) > 1 else (0, 0, W, H)
sc = float(a[2]) if len(a) > 2 else 0.5
ids = np.load(os.path.join(WORK, 'ids.npy'))[y0:y1, x0:x1]
defs = {d['id']: d for d in definitions()}
st = state_files()
MAXID = max(defs) + 2
TAG = np.full(MAXID, '', object); SID = np.full(MAXID, -1, np.int32)
for s, v in st.items():
    for p in v['provinces']: TAG[p] = v['owner'] or ''; SID[p] = s
land = np.isin(ids, [i for i, d in defs.items() if d['type'] == 'land'])
tags = TAG[np.clip(ids, 0, MAXID - 1)]
Hh = heightmap_E().astype(np.float32)[y0:y1, x0:x1]
gy, gx = np.gradient(ndi.gaussian_filter(Hh, 1.0)); shade = np.clip(0.85 + (-gx - gy) * 0.05, 0.4, 1.25)
img = np.zeros(ids.shape + (3,), np.float32); img[:] = (55, 85, 130); img[land] = (175, 172, 165)
for t, c in COL.items():
    m = tags == t
    if m.any(): img[m] = c
img *= shade[..., None]
S = np.where(land, SID[np.clip(ids, 0, MAXID - 1)], -1)
e = np.zeros(S.shape, bool); e[:, 1:] |= S[:, 1:] != S[:, :-1]; e[1:, :] |= S[1:, :] != S[:-1, :]
img[e & land] *= 0.75
im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
im = im.resize((int((x1 - x0) * sc), int((y1 - y0) * sc)), Image.LANCZOS)
d = ImageDraw.Draw(im)
try: font = ImageFont.truetype('arial.ttf', 11 if sc < 1 else 13)
except Exception: font = None
PEOPLE = {r['tag']: r for r in json.load(open(os.path.join(REPO, 'docs/plans/world_build/returning_peoples.json'), encoding='utf-8'))['realms']} if os.environ.get('WB_PEOPLE') else {}
roster = {r['tag']: r['name'] for r in json.load(open(os.path.join(REPO, 'tools/content/data/world/roster.json'), encoding='utf-8'))['realms']}
for t in COL:
    m = tags == t
    if not m.any(): continue
    lab, n = ndi.label(m)
    big = np.argmax(ndi.sum(m, lab, range(1, n + 1))) + 1
    yy, xx = np.nonzero(lab == big)
    lab_txt = roster.get(t, t)
    if PEOPLE.get(t): lab_txt += ' -> ' + PEOPLE[t]['people'].split(',')[0]
    d.text((xx.mean() * sc - 18, yy.mean() * sc - 6), lab_txt, fill=('#ff8080' if PEOPLE.get(t, {}).get('animalHead') else 'white'), font=font, stroke_width=2, stroke_fill='black')
d.rectangle((6, 6, 430, 74), fill=(20, 20, 20))
for i, (c, txt) in enumerate((((150, 20, 20), '1 ended by the owner'), ((235, 140, 30), "2 cut under the owner's rules on peoples"), ((60, 170, 70), '3 cut by the lanes only: return'), ((150, 80, 200), '4 unclear'))):
    d.rectangle((12, 12 + i * 15, 24, 22 + i * 15), fill=c); d.text((30, 10 + i * 15), txt, fill='white', font=font)
im.save(out, quality=90)
print(out, im.size)

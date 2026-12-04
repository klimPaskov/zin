"""Review picture of the world build's re-cut (world_recut.py): realms over relief E4, realm borders black, state borders dark, each
realm's name on its largest state, and the state-size distribution of the box beside it (owner answer 250).

    python -B recut_picture.py OUT.jpg x0,y0,x1,y1 [scale] [--before]
--before draws today's states and the same holders instead, for the side-by-side."""
import os, sys, json, hashlib, re
import numpy as np
from scipy import ndimage as ndi
from PIL import Image, ImageDraw, ImageFont
from wb_common import *

a = sys.argv[1:]
out = a[0]; x0, y0, x1, y1 = [int(v) for v in a[1].split(',')]
sc = int(a[2]) if len(a) > 2 and a[2].isdigit() else 2
before = '--before' in a
R = os.path.join(WORK, 'recut')
defs = {d['id']: d for d in definitions()}
MAXID = max(defs) + 2
land_ids = np.array([i for i, d in defs.items() if d['type'] == 'land'])
if before:
    ids = np.load(os.path.join(WORK, 'ids.npy'))[y0:y1, x0:x1]
    st = state_files(); own = ownership()
    P2S = np.full(MAXID, -1, np.int32); HOLD = {}
    for s, v in st.items():
        for p in v['provinces']: P2S[p] = s
        HOLD[s] = own.get(s, 'wild') or 'wild'
else:
    ids = np.load(os.path.join(R, 'ids_new.npy'))[y0:y1, x0:x1]
    doc = json.load(open(os.path.join(R, 'states.json'), encoding='utf-8'))
    st0 = state_files(); own = ownership()
    P2S = np.full(MAXID + 5000, -1, np.int32); HOLD = {}
    for s, v in st0.items():
        for p in v['provinces']: P2S[p] = s
        HOLD[s] = own.get(s, 'wild') or 'wild'
    for s in doc['states']:
        for p in s['provinces']: P2S[p] = s['id']
        HOLD[s['id']] = s['holder'] or 'wild'
land = np.isin(ids, land_ids) | (ids > max(defs))
S = np.where(land, P2S[np.clip(ids, 0, len(P2S) - 1)], -1)
# the terrain the cut was made on (answer 286: every picture over the newest terrain): the re-cut's own heightmap (WB_EDGE folder or
# WB_PIC_HEIGHT) for the re-cut; today's E4A relief for --before
_hpath = r'C:\zmap\relief\world\heightmap_E4A_pilot.bmp' if before else os.environ.get('WB_PIC_HEIGHT') or os.path.join(os.environ.get('WB_EDGE', r'C:\zmap\relief\world\edge_clean_bays'), 'heightmap.bmp')
Hh = np.asarray(Image.open(_hpath).convert('L')).astype(np.float32)[y0:y1, x0:x1]
gy, gx = np.gradient(ndi.gaussian_filter(Hh, 1.0)); shade = np.clip(0.8 + (-gx - gy) * 0.05, 0.4, 1.3)
def colour(k):
    if k == 'wild': return np.array([205, 200, 188], float)
    h = hashlib.md5(k.encode()).digest(); return np.array([70 + h[0] % 160, 70 + h[1] % 160, 70 + h[2] % 160], float)
keys = {int(s): HOLD.get(int(s), 'wild') for s in np.unique(S[S >= 0])}
Rk = np.full(S.shape, '', object)
img = np.zeros(S.shape + (3,), float); img[:] = (60, 90, 140)
for s, k in keys.items(): img[S == s] = colour(k)
img *= shade[..., None]
def edges(A):
    e = np.zeros(A.shape, bool); e[:, 1:] |= A[:, 1:] != A[:, :-1]; e[1:, :] |= A[1:, :] != A[:-1, :]; return e
rid = {k: i + 1 for i, k in enumerate(sorted(set(keys.values())))}
RI = np.zeros(S.shape, np.int32)
for s, k in keys.items(): RI[S == s] = rid[k]
img[edges(S) & land] *= 0.55
img[edges(RI)] = (12, 12, 12)
W_, H_ = (x1 - x0) * sc, (y1 - y0) * sc
im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).resize((W_, H_), Image.NEAREST)
d = ImageDraw.Draw(im)
try: font = ImageFont.truetype('arial.ttf', 13)
except Exception: font = None
roster = {c['key']: c['name'] for c in json.load(open(os.path.join(REPO, 'docs/plans/world_build/label_realms.json'), encoding='utf-8'))['candidates']}
roster.update({r['key']: r['name'] for r in json.load(open(os.path.join(REPO, 'docs/world/roster/roster_v2.json'), encoding='utf-8'))['realms']})
for k, i in rid.items():
    m = RI == i
    lab, n = ndi.label(m)
    if n == 0: continue
    big = np.argmax(ndi.sum(m, lab, range(1, n + 1))) + 1
    yy, xx = np.nonzero(lab == big)
    if len(xx) < 40: continue
    nm = roster.get(k, k.replace('_', ' ').title()) if k != 'wild' else 'wild'
    d.text((xx.mean() * sc - 20, yy.mean() * sc - 7), nm, fill='white', font=font, stroke_width=2, stroke_fill='black')
# new land (the lead, 28 November: the owner passes every change to the geography one by one): every isle of the relief feature lists
# (this lane's features/ and map-relief's) lying in the box is drawn as land with a bright outline and its name, so he can see and pass
# each; a chain of small isles gets a dashed frame. A note beside an isle says what his sheet shows there when it shows no land.
NEW_LAND_NOTES = {'mencnon_isle': "his sheet: a yellow strip at the label;\ntoday's map: open sea"}
new_land = []
if not before and os.environ.get('WB_NEW_LAND', '1') != '0':
    import glob
    MAG = (255, 60, 220)
    for f in sorted(glob.glob(os.path.join(REPO, 'docs/plans/world_build/features/features_*.json'))) + sorted(glob.glob(os.path.join(REPO, 'docs/plans/map_relief/features/features_*.json'))):
        src = 'world lane' if 'world_build' in f else 'map-relief'
        for ft in json.load(open(f, encoding='utf-8')).get('features', []):
            P = lambda p: ((p[0] - x0) * sc, (p[1] - y0) * sc)
            if ft.get('kind') == 'isle' and ft.get('polygon'):
                pts = ft['polygon']; xs_ = [p[0] for p in pts]; ys_ = [p[1] for p in pts]
                if max(xs_) < x0 or min(xs_) > x1 or max(ys_) < y0 or min(ys_) > y1: continue
                d.polygon([P(p) for p in pts], fill=(150, 146, 112), outline=MAG)
                d.line([P(p) for p in pts] + [P(pts[0])], fill=MAG, width=2)
                new_land.append((ft.get('label') or ft['id'], src, (sum(xs_) / len(xs_), max(ys_)), NEW_LAND_NOTES.get(ft['id'])))
            elif ft.get('kind') == 'isle_chain' and ft.get('points'):
                pts = ft['points']; r = ft.get('radius', 4)
                xs_ = [p[0] for p in pts]; ys_ = [p[1] for p in pts]
                if max(xs_) < x0 or min(xs_) > x1 or max(ys_) < y0 or min(ys_) > y1: continue
                bx = (P((min(xs_) - r - 4, min(ys_) - r - 4)), P((max(xs_) + r + 4, max(ys_) + r + 4)))
                for i_ in range(int(bx[0][0]), int(bx[1][0]), 8): d.line([(i_, bx[0][1]), (i_ + 4, bx[0][1])], fill=MAG, width=2); d.line([(i_, bx[1][1]), (i_ + 4, bx[1][1])], fill=MAG, width=2)
                for j_ in range(int(bx[0][1]), int(bx[1][1]), 8): d.line([(bx[0][0], j_), (bx[0][0], j_ + 4)], fill=MAG, width=2); d.line([(bx[1][0], j_), (bx[1][0], j_ + 4)], fill=MAG, width=2)
                new_land.append((ft.get('label') or ft['id'], src + ', a chain of small isles', (sum(xs_) / len(xs_), max(ys_) + r), NEW_LAND_NOTES.get(ft['id'])))
    # one label per named group (the ring's islets and the Road's isles under one name)
    seen_ = set()
    for nm_, src, (lx, ly), note in new_land:
        GROUP = (('death_islands', 'the Death Islands'), ('netherrous', 'the Netherrous Island'), ('road_to_the_nether', 'the Road to the Nether'),
                 ('mencnon', "Mencnon's isle"))
        base = next((g for p_, g in GROUP if nm_.startswith(p_)), re.sub(r'_(\d+)$', '', nm_).replace('_', ' '))
        if base in seen_: continue
        seen_.add(base)
        q = ((lx - x0) * sc, (ly - y0) * sc + 4)
        d.text((q[0] - 30, q[1]), f'new: {base}', fill=MAG, font=font, stroke_width=2, stroke_fill='black')
        if note: d.text((q[0] - 30, q[1] + 15), note, fill=(255, 210, 245), font=font, stroke_width=2, stroke_fill='black')
# label collisions (the lead, 28 November: marked for the owner): a label candidate of label_realms.json that found no land because its
# seed lies on another label's spot (checks.json labels_unplaced) gets a cyan ring at its label and a line naming the label it sits on
collisions = []
if not before:
    _ck = os.path.join(R, 'checks.json')
    unplaced = json.load(open(_ck, encoding='utf-8')).get('labels_unplaced', []) if os.path.exists(_ck) else []
    labels = {c['key']: c for c in json.load(open(os.path.join(REPO, 'docs/plans/world_build/label_realms.json'), encoding='utf-8'))['candidates']}
    CY = (40, 230, 255)
    for u in unplaced:
        c = labels.get(u['realm']); at = u.get('at') or (c or {}).get('at')
        if not at or not (x0 <= at[0] < x1 and y0 <= at[1] < y1): continue
        # the label realm whose land the seed lies on: the nearest one that holds a state in this round
        holding = set(HOLD.values())
        on = min((o for o in labels.values() if o['key'] != u['realm'] and o['status'] in ('new', 'on_map', 'carried') and (o.get('v2key') or o['key']) in holding),
                 key=lambda o: (o['at'][0] - at[0]) ** 2 + (o['at'][1] - at[1]) ** 2, default=None)
        q = ((at[0] - x0) * sc, (at[1] - y0) * sc)
        d.ellipse((q[0] - 9, q[1] - 9, q[0] + 9, q[1] + 9), outline=CY, width=3)
        nm = (c or {}).get('name', u['realm'])
        txt = f"no land: {nm}" + (f" (on {on['name']}'s spot)" if on else '')
        d.text((q[0] + 11, q[1] - 7 + 15 * len([k for k in collisions if abs(k[0] - at[0]) < 25 and abs(k[1] - at[1]) < 25])), txt, fill=CY, font=font, stroke_width=2, stroke_fill='black')
        collisions.append((at[0], at[1], nm))
# the size distribution of the states wholly in the box
inner = [s for s in keys if s >= 0]
sizes = np.array([(S == s).sum() for s in inner])
panel = Image.new('RGB', (300, H_), (24, 24, 24)); pd = ImageDraw.Draw(panel)
pd.text((10, 8), ('today' if before else 're-cut') + f': {len(sizes)} states in the box', fill='white', font=font)
if len(sizes):
    qs = {q: int(np.percentile(sizes, q)) for q in (10, 25, 50, 75, 90)}
    pd.text((10, 28), 'px: ' + '  '.join(f'p{q} {v}' for q, v in qs.items()), fill='white', font=font)
    bins = np.logspace(1, 4.7, 24); hist, _ = np.histogram(sizes, bins)
    mx = max(1, hist.max())
    for i, hcount in enumerate(hist):
        y = 60 + i * 18; w = int(200 * hcount / mx)
        pd.rectangle((70, y, 70 + w, y + 12), fill=(200, 170, 90))
        pd.text((8, y - 1), f'{int(bins[i])}', fill='white', font=font)
    pd.text((10, 60 + 24 * 18 + 6), 'state area, px (log bins)', fill='white', font=font)
canvas = Image.new('RGB', (W_ + 300, H_ + 22), (16, 16, 16)); canvas.paste(im, (0, 22)); canvas.paste(panel, (W_, 22))
ImageDraw.Draw(canvas).text((6, 4), f"{'Today' if before else 'Re-cut'} | terrain: {'relief E4A' if before else 'E4A with the clean map edge (bays)'} | holders: {'roster v2 pass 13e' if before else 'the re-cut: roster v2, the label realms, the size targets'} | box {x0},{y0} to {x1},{y1}" + (' | magenta: new land to pass' if new_land else '') + (" | cyan: a label with no land, on another label's spot" if collisions else ''), fill='white', font=font)
canvas.save(out, quality=90)
print(out, canvas.size)

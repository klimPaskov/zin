"""K197: Kingson's ring on its own ridges. python ring.py MAPDIR OUT.json [--lam L]
Kingson is a basin ringed by a smaller range of its own (K165), with the Great Wall's massif on its east; the Wall's hard border
turns round its west and south with the Kunhrim gate on its west (K176). This finds the ring as the crest of that range: a
Viterbi path in polar form r(theta) about the basin's centre CENTRE, from the massif north of Kingson round the west and south to
the massif south of it, maximising the heightmap's height (Gaussian SIGMA) less MU per pixel of radius (the nearer ridge) and LAM per pixel of change in r, through the Kunhrim gate, with r within BAND_R px of
Kingson's present outline (closed over CLOSE px), never beyond the massif's crest (the warped Wall centre, from MAPDIR/../warp.json) and pinned to it at both ends. Kingson is then
everything inside the ring and west of the crest; each land province goes to Kingson when more than half of it lies inside, and
a province leaving Kingson goes to the realm beside it with the longest shared border. Kingson's victory-point provinces keep
their owner. The gate is the Kunhrim-Kingson pair whose shared border lies nearest the gate's place (GATE_AT); with --gate-pin 1
the ring is forced through GATE_AT and the old pair (GATE) keeps its owners. Writes OUT.json: the ring path, the owner changes
{province: [old, new]}, the province set of Kingson before and after, and a picture beside OUT.json (ring on the relief)."""
import csv, json, os, re, sys
from collections import defaultdict
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR, OUTF = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
opt = {sys.argv[i]: sys.argv[i + 1] for i in range(3, len(sys.argv) - 1, 2)}
LAM = float(opt.get('--lam', 0.8)); SIGMA = 3.0; MU = float(opt.get('--mu', 0.1))
CENTRE = np.array([3350.0, 1450.0]); RMIN, RMAX = 35, 175
GATE_AT = np.array([3281.0, 1395.0])                     # the Kunhrim gate: the ring passes through it
TH0, TH1 = np.deg2rad(-60.0), np.deg2rad(-330.0)        # from north-north-east, round by west, to east-south-east
GATE = (7280, 7411)
BOX = (3100, 1200, 3600, 1720)
x0, y0, x1, y1 = BOX
hm = np.asarray(Image.open(os.path.join(MAPDIR, 'heightmap.bmp')).convert('L')).astype(np.float32)
sm = ndimage.gaussian_filter(hm[y0:y1, x0:x1], SIGMA)
warp = json.load(open(os.path.join(os.path.dirname(MAPDIR), 'warp.json')))
crest = np.array(warp['centre_path']) * [5120, 2560]
# dense crest for ray intersection
seg = np.hypot(*np.diff(crest, axis=0).T); s = np.concatenate([[0], np.cumsum(seg)]); tt = np.arange(0, s[-1], 0.5)
cr = np.stack([np.interp(tt, s, crest[:, 0]), np.interp(tt, s, crest[:, 1])], 1)
rel = cr - CENTRE; cang = np.arctan2(rel[:, 1], rel[:, 0]); crad = np.hypot(*rel.T)


def r_crest(th):
    """Distance from the centre to the massif crest along a ray (nearest crest point within 0.6 degrees), or RMAX."""
    d = np.abs(np.angle(np.exp(1j * (cang - th))))
    k = d < np.deg2rad(0.6)
    return float(crad[k].min()) if k.any() else float(RMAX)


# provinces
im = np.asarray(Image.open(os.path.join(MAPDIR, 'provinces.bmp')).convert('RGB'))[y0:y1, x0:x1].astype(np.uint32)
key = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
own, vps = {}, set()
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None
    if o and o.group(1) == 'KIN': vps |= {int(v) for v in re.findall(r'victory_points\s*=\s*\{\s*(\d+)', t)}
# Kingson's present outline (its pixels closed over CLOSE px, holes filled) bounds the search to +-BAND_R px of it, so the ring
# straightens the outline onto the nearest ridge without moving the realms' extent
BAND_R = float(opt.get('--band', 30)); CLOSE = 8
kin_now = np.vectorize(lambda p: own.get(int(p)) == 'KIN')(ids)
disk = np.hypot(*np.mgrid[-CLOSE:CLOSE + 1, -CLOSE:CLOSE + 1]) <= CLOSE
kin_out = ndimage.binary_fill_holes(ndimage.binary_closing(kin_now, structure=disk))


def r_now(th):
    """The first exit of Kingson's closed outline along a ray from the centre."""
    rr = np.arange(0, RMAX + 60, 0.5); xs_ = (CENTRE[0] + np.cos(th) * rr - x0).astype(int); ys_ = (CENTRE[1] + np.sin(th) * rr - y0).astype(int)
    ok = (xs_ >= 0) & (xs_ < kin_out.shape[1]) & (ys_ >= 0) & (ys_ < kin_out.shape[0])
    inside = np.zeros(len(rr), bool); inside[ok] = kin_out[ys_[ok], xs_[ok]]
    out_ = np.nonzero(~inside)[0]
    return float(rr[out_[0]]) if len(out_) else float(rr[-1])


nst = int(abs(TH1 - TH0) * 130)                        # about one pixel of arc at r = 130
ths = np.linspace(TH0, TH1, nst)
rs = np.arange(RMIN, RMAX + 1)
rcap = np.array([min(RMAX, r_crest(th)) for th in ths])
X = CENTRE[0] + np.outer(np.cos(ths), rs) - x0; Y = CENTRE[1] + np.outer(np.sin(ths), rs) - y0
Hs = ndimage.map_coordinates(sm, [Y.ravel(), X.ravel()], order=1, mode='nearest').reshape(X.shape)
Hs = Hs - MU * rs[None, :]                              # a pull inward: the nearer ridge rings the basin
Hs[rs[None, :] > rcap[:, None]] = -1e6
if BAND_R > 0:
    rn = ndimage.gaussian_filter1d(np.array([r_now(th) for th in ths]), 6, mode='nearest')
    Hs[np.abs(rs[None, :] - rn[:, None]) > BAND_R] = -1e6
gth = np.arctan2(*(GATE_AT - CENTRE)[::-1]); gth = gth - 2 * np.pi if gth > TH0 else gth; gi = int(np.argmin(np.abs(ths - gth)))
gr = np.hypot(*(GATE_AT - CENTRE))
GATE_PIN = opt.get('--gate-pin', '0') == '1'
if GATE_PIN: Hs[gi, np.abs(rs - gr) > 2] = -1e6
for i in (0, nst - 1):                                  # the ends sit on the massif's crest
    j = int(np.clip(rcap[i] - RMIN, 0, len(rs) - 1)); keep = Hs[i, j]; Hs[i] = -1e6; Hs[i, j] = keep + 1e5
score = Hs[0].copy(); back = np.zeros(Hs.shape, np.int8)
for i in range(1, nst):
    cand = np.stack([np.r_[-1e9, score[:-1]] - LAM, score, np.r_[score[1:], -1e9] - LAM])
    k = np.argmax(cand, 0); score = cand[k, np.arange(len(rs))] + Hs[i]; back[i] = k - 1
j = np.zeros(nst, int); j[-1] = int(np.argmax(score))
for i in range(nst - 1, 0, -1): j[i - 1] = j[i] + back[i, j[i]]
r_ring = ndimage.gaussian_filter1d(rs[j].astype(float), 2, mode='nearest')
ring = CENTRE + np.stack([np.cos(ths), np.sin(ths)], 1) * r_ring[:, None]
# Kingson's region: inside the ring on the ring's angles, inside the crest on the others (the east sector)
yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float64) + 0.5
ang = np.arctan2(yy - CENTRE[1], xx - CENTRE[0]); rad = np.hypot(xx - CENTRE[0], yy - CENTRE[1])
# angle position along the ring's run (ths decreasing from TH0 to TH1): map each pixel's angle into [TH1, TH0]
a2 = ang.copy(); a2[a2 > TH0] -= 2 * np.pi
in_run = a2 >= TH1
ri = np.interp(-a2, -ths, r_ring)
east_cap = np.array([r_crest(th) for th in np.linspace(-np.pi, np.pi, 1441)])
rc = np.interp(ang, np.linspace(-np.pi, np.pi, 1441), east_cap)
region = np.where(in_run, rad < ri, rad < rc)
edges = defaultdict(int); emid = defaultdict(lambda: np.zeros(2))
for A, B, dx_, dy_ in ((ids[:, 1:], ids[:, :-1], 1, 0.5), (ids[1:, :], ids[:-1, :], 0.5, 1)):
    m = A != B; ys_, xs_ = np.nonzero(m)
    for a, b, x_, y_ in zip(A[m].ravel(), B[m].ravel(), xs_, ys_):
        k_ = (min(int(a), int(b)), max(int(a), int(b))); edges[k_] += 1; emid[k_] += (x_ + x0 + dx_, y_ + y0 + dy_)
inside = ndimage.mean(region, ids, index=np.unique(ids)); share = dict(zip(np.unique(ids).tolist(), inside.tolist()))
area = dict(zip(*[a.tolist() for a in np.unique(ids, return_counts=True)]))
# provinces cut by the box edge are left as they are
edge_ids = set(np.unique(np.r_[ids[0], ids[-1], ids[:, 0], ids[:, -1]]).tolist())
new = dict(own)
for p, sh in share.items():
    if ptype.get(p) != 'land' or p in edge_ids: continue
    if sh > 0.5 and own.get(p) != 'KIN': new[p] = 'KIN'
    elif sh <= 0.5 and own.get(p) == 'KIN': new[p] = None
for p in vps: new[p] = 'KIN'
if GATE_PIN: new[GATE[0]] = own[GATE[0]]; new[GATE[1]] = 'KIN'
# leavers go to the neighbour realm with the longest shared border (iterated: a leaver may border only other leavers at first)
for _ in range(6):
    for p in [p for p, t in new.items() if t is None]:
        nb = defaultdict(int)
        for (a, b), n in edges.items():
            if p in (a, b):
                q = b if a == p else a
                if new.get(q) and new.get(q) != 'KIN' and ptype.get(q) == 'land': nb[new[q]] += n
        if nb: new[p] = max(nb, key=nb.get)
# contiguity (K99: no realm has an exclave): on the province graph, a piece of a changed realm that is neither its largest
# piece nor cut by the box edge goes to the neighbour realm with the longest shared border (Kingson first, if it touches it)
adj = defaultdict(dict)
for (a, b), n in edges.items():
    if ptype.get(a) == 'land' and ptype.get(b) == 'land': adj[a][b] = n; adj[b][a] = n
for _ in range(4):
    moved_any = False
    realms = {new.get(p) for p in new if new.get(p) != own.get(p)} | {own.get(p) for p in new if new.get(p) != own.get(p)}
    for tag in sorted(t for t in realms if t):
        members = {p for p in adj if new.get(p) == tag}
        seen, comps = set(), []
        for p in members:
            if p in seen: continue
            comp, stack = set(), [p]
            while stack:
                q = stack.pop()
                if q in comp: continue
                comp.add(q); stack += [r for r in adj[q] if r in members and r not in comp]
            seen |= comp; comps.append(comp)
        if len(comps) < 2: continue
        comps.sort(key=lambda c: -sum(area.get(q, 0) for q in c))
        for comp in comps[1:]:
            if comp & edge_ids: continue
            if comp & vps:                              # a kept victory point cut off: Kingson keeps the leavers beside it
                back_ = {r for q in comp for r in adj[q] if own.get(r) == tag and new.get(r) != tag}
                for r in back_: new[r] = tag
                moved_any = moved_any or bool(back_)
                continue
            nb = defaultdict(int)
            for q in comp:
                for r, n in adj[q].items():
                    if r not in comp and new.get(r) and new.get(r) != tag: nb[new[r]] += n
            if not nb: continue
            to = 'KIN' if 'KIN' in nb and tag != 'KIN' else max(nb, key=nb.get)
            for q in comp: new[q] = to
            moved_any = True
    if not moved_any: break
changes = {p: [own.get(p), new[p]] for p in new if new[p] != own.get(p)}
# the gate: the Kunhrim-Kingson pair whose shared border lies nearest the gate's old place
cands = []
for (a, b), n in edges.items():
    ta, tb = new.get(a), new.get(b)
    if {ta, tb} == {'KUN', 'KIN'} and n >= 8:
        mid = emid[(a, b)] / n; cands.append((float(np.hypot(*(mid - GATE_AT))), (a, b) if ta == 'KUN' else (b, a), [round(float(mid[0])), round(float(mid[1]))], n))
cands.sort()
gate = dict(pair=list(cands[0][1]), at=cands[0][2], moved_px=round(cands[0][0], 1), edge_px=cands[0][3]) if cands else None
before = sorted(p for p, t in own.items() if t == 'KIN'); after = sorted(p for p, t in new.items() if t == 'KIN')
json.dump(dict(params=dict(LAM=LAM, MU=MU, BAND_R=BAND_R, SIGMA=SIGMA, CENTRE=CENTRE.tolist(), RMIN=RMIN, RMAX=RMAX, TH0=float(np.rad2deg(TH0)), TH1=float(np.rad2deg(TH1)), GATE=GATE),
               ring=[[round(float(x), 1), round(float(y), 1)] for x, y in ring[::3]], changes={str(k): v for k, v in sorted(changes.items())},
               kingson_before=before, kingson_after=after, gate=gate, gate_pinned=GATE_PIN, unresolved=[p for p, t in new.items() if t is None and own.get(p) == 'KIN']), open(OUTF, 'w'), indent=1)
lo, hi = np.percentile(sm, [2, 99.6]); g = np.clip((sm - lo) / (hi - lo), 0, 1) * 225 + 15
img = Image.fromarray(g.astype(np.uint8)).convert('RGB').resize(((x1 - x0) * 2, (y1 - y0) * 2), Image.BICUBIC)
dr = ImageDraw.Draw(img)
dr.line([((x - x0) * 2, (y - y0) * 2) for x, y in crest], fill=(255, 210, 0), width=2)
dr.line([((x - x0) * 2, (y - y0) * 2) for x, y in ring], fill=(0, 220, 255), width=2)
gx, gy = 3281, 1395; dr.ellipse([(gx - x0) * 2 - 7, (gy - y0) * 2 - 7, (gx - x0) * 2 + 7, (gy - y0) * 2 + 7], outline=(255, 60, 60), width=3)
img.save(os.path.splitext(OUTF)[0] + '.png')
print(len(changes), 'owner changes;', len(before), '->', len(after), 'Kingson provinces; unresolved', [p for p, t in new.items() if t is None and own.get(p) == 'KIN'])
print('gate', gate)
print({k: v for k, v in sorted(changes.items())})

"""The re-cut's shape check (world-build lane, 4 December 2026; the lead, after round 13's pictures were held: a known fault is fixed,
never shown to the owner with a question). It measures every realm of a re-cut against the owner's rules of 21 November (borders on
ridges, rivers and coasts; compact realms; no slivers; no straight-cut shapes) and flags the faults the eye caught in round 13: the
ellipses, near-circles and hexagons of the Cold Lands (Glimzit, Ilsenlaon, Holomar, Omar, Belor), Geelon's box, the straight fans of
state lines in Selmoth and the Nether, and Tirlan's crescent. Run it on every round before any picture is made; a round with flags
is not shown.

    python -B shape_check.py [OUT.json] [--before]     (WB_WORK and WB_EDGE as for world_recut.py)

Per realm (its largest body; isles and coasts are the coast's own shape, so the regularity measures read only its land borders):
  natural    share of its land border within NEAR px of a natural line: a ridge or valley line of the relief at three scales (the
             Hessian of the heightmap at sigma 3, 8 and 16), a river, a scarp, a terrain change; the coast is natural by itself
  chance     the share a border drawn anywhere on the same land would get (the land within NEAR px of a natural line round the
             realm): a border that follows the land scores well above it
  pp         Polsby-Popper compactness 4 pi A / P^2 of the body (1 for a disc)
  ellipse    share of its land border within 3 px of the ellipse fitted to the body's outline: a drawn shape (circle, ellipse) scores high
  straight   share of its land border on straight runs of STRAIGHT px or more (boxes, hexagons, ruler lines)
  thin       area over the area of the largest disc inside it, over the same for a disc: a sliver or crescent is very thin
  states_straight   share of the state lines inside the realm on straight runs (fans of states cut by straight lines)
Flags: regular (solidity > SOLID_MAX with a land border no more than NAT_MARGIN above chance: a drawn, near-convex shape), unnatural
(natural below chance - NAT_MARGIN), straight (straight > STR_MAX, runs of half the realm's width), sliver (thin > THIN_MAX, pp < PP_MIN
or an opening of 0.25 x its radius removing more than THIN_SHARE_MAX), crescent (one other realm holds more than WRAP_MAX of its convex hull), state_fan
(states_straight > SF_MAX), size (states held outside SIZE_LO to SIZE_HI x its realm_targets.json target, one state of slack). Thresholds are the module constants below, set on round 13 against the realms the eye flagged."""
import os, sys, json, math
import numpy as np
from scipy import ndimage as ndi
from skimage.feature import hessian_matrix, hessian_matrix_eigvals
from PIL import Image
import cv2
from skimage.morphology import disk as disk_
from wb_common import *

NEAR = 3           # px from a natural line that counts as on it
STRAIGHT = 36      # px: the shortest straight run counted
SOLID_MAX = 0.87       # solidity (area over convex hull) above which an outline is near-convex
THIN_SHARE_MAX = 0.20  # share of a realm an opening of 0.18 x its radius removes (tails, strips)
PP_MIN, THIN_MAX = 0.12, 9.0
STR_MAX, SF_MAX = 0.17, 0.25
WRAP_MAX = 0.20     # share of a realm's convex hull that one other realm holds: a crescent or a ring wrapped round it
NAT_MARGIN = 0.05
SIZE_LO, SIZE_HI = 0.67, 1.5   # states held against the realm's target (one state of slack either way)
MIN_LAND_BORDER = 120   # px: a realm with less land border (an isle) is judged by its coast only

args = [a for a in sys.argv[1:] if not a.startswith('--')]
OUT = args[0] if args else os.path.join(WORK, 'recut', 'shape_check.json')
before = '--before' in sys.argv
defs = {d['id']: d for d in definitions()}
MAXID = max(defs) + 2
land_ids = np.array([i for i, d in defs.items() if d['type'] == 'land'])
own = ownership(); st0 = state_files()
if before:
    ids = np.load(os.path.join(WORK, 'ids.npy'))
    P2S = np.full(MAXID, -1, np.int32); HOLD = {}
    for s, v in st0.items():
        for p in v['provinces']: P2S[p] = s
        HOLD[s] = own.get(s, 'wild') or 'wild'
    hpath = r'C:\zmap\relief\world\heightmap_E4A_pilot.bmp'
else:
    ids = np.load(os.path.join(WORK, 'recut', 'ids_new.npy'))
    doc = json.load(open(os.path.join(WORK, 'recut', 'states.json'), encoding='utf-8'))
    P2S = np.full(max(MAXID, int(ids.max()) + 2), -1, np.int32); HOLD = {}
    for s, v in st0.items():
        for p in v['provinces']: P2S[p] = s
        HOLD[s] = own.get(s, 'wild') or 'wild'
    for s in doc['states']:
        for p in s['provinces']: P2S[p] = s['id']
        HOLD[s['id']] = s['holder'] or 'wild'
    hpath = os.path.join(os.environ.get('WB_EDGE', r'C:\zmap\relief\world\edge_clean_bays'), 'heightmap.bmp')
land = np.isin(ids, land_ids) | (ids >= MAXID)
S = np.where(land, P2S[np.clip(ids, 0, len(P2S) - 1)], -1).astype(np.int32)
del ids
keys = sorted({HOLD.get(int(s), 'wild') for s in np.unique(S[S >= 0])})
KI = {k: i + 1 for i, k in enumerate(keys)}
S2K = np.zeros(int(S.max()) + 2, np.int32)
for s in np.unique(S[S >= 0]): S2K[s] = KI[HOLD.get(int(s), 'wild')]
R = np.where(S >= 0, S2K[np.clip(S, 0, len(S2K) - 1)], 0).astype(np.int32)

# ------------------------------------------------------------------ natural lines
def local_lines(Hm, land, scales=(5.0, 12.0)):
    """ridge and channel lines of the relief normalised by the local relief, so a plain's faint channels and low divides count as
    lines as a mountain's crests do (the Cold Lands' interior plain is 98 to 106 high); the same field as world_recut.py's
    WB_W_LOCAL barrier term"""
    out = np.zeros(land.shape, bool)
    for sg in scales:
        amp = ndi.gaussian_filter(np.abs(Hm - ndi.gaussian_filter(Hm, 3 * sg)), 3 * sg) + 0.6
        Hrr, Hrc, Hcc = hessian_matrix(Hm, sigma=sg, order='rc', use_gaussian_derivatives=False)
        l1, l2 = hessian_matrix_eigvals([Hrr, Hrc, Hcc]); del Hrr, Hrc, Hcc
        for v in (np.clip(-l2, 0, None), np.clip(l1, 0, None)):
            v = v * sg * sg / amp
            thr = np.percentile(v[land & (v > 0)], 88)
            out |= (v > thr) & (v >= ndi.maximum_filter(v, size=3)) & land
        del l1, l2, amp
    return out

Hm = np.asarray(Image.open(hpath).convert('L')).astype(np.float32)
nat = np.zeros(land.shape, bool)
for sg in (3.0, 8.0, 16.0):
    Hrr, Hrc, Hcc = hessian_matrix(Hm, sigma=sg, order='rc', use_gaussian_derivatives=False)
    l1, l2 = hessian_matrix_eigvals([Hrr, Hrc, Hcc]); del Hrr, Hrc, Hcc
    for v in (np.clip(-l2, 0, None), np.clip(l1, 0, None)):   # ridge lines and valley lines
        v = v * sg * sg                                          # scale-normalised
        thr = np.percentile(v[land & (v > 0)], 85)
        # the line itself: strong and a local maximum across the line (non-maximum over a 3 px window)
        mx = ndi.maximum_filter(v, size=3)
        nat |= (v > thr) & (v >= mx) & land
    del l1, l2
nat |= local_lines(Hm, land)
gy, gx = np.gradient(ndi.gaussian_filter(Hm, 2.0)); nat |= (np.hypot(gx, gy) > 4.0) & land; del gy, gx
RV = rivers_E(); nat |= (RV < 254) & land; del RV
TE = ndi.median_filter(np.asarray(Image.open(os.path.join(ROOT, 'map', 'terrain.bmp'))), 5)
tch = np.zeros(land.shape, bool); tch[:, 1:] |= TE[:, 1:] != TE[:, :-1]; tch[1:, :] |= TE[1:, :] != TE[:-1, :]
nat |= tch & land; del TE, tch
if os.environ.get('WB_RIDGES'):
    nat |= (np.asarray(Image.open(os.environ['WB_RIDGES']).convert('L')) > 127) & land
near_nat = ndi.distance_transform_edt(~nat) <= NEAR
del nat, Hm

def edges(A, mask):
    e = np.zeros(A.shape, bool)
    e[:, 1:] |= (A[:, 1:] != A[:, :-1]) & mask[:, 1:] & mask[:, :-1]
    e[1:, :] |= (A[1:, :] != A[:-1, :]) & mask[1:, :] & mask[:-1, :]
    return e
land_border = edges(R, land)                   # realm against realm on land
state_line = edges(S, land) & ~land_border     # state against state inside a realm

def straight_share(mask_w, length=STRAIGHT):
    if mask_w.sum() < length: return 0.0
    segs = cv2.HoughLinesP(mask_w.astype(np.uint8) * 255, 1, np.pi / 360, threshold=max(10, int(0.66 * length)), minLineLength=length, maxLineGap=2)
    if segs is None: return 0.0
    on = np.zeros(mask_w.shape, np.uint8)
    for xa, ya, xb, yb in segs.reshape(-1, 4):
        n_ = int(max(abs(xb - xa), abs(yb - ya))) + 1
        xs_ = np.round(np.linspace(xa, xb, n_)).astype(int); ys_ = np.round(np.linspace(ya, yb, n_)).astype(int)
        if mask_w[ys_, xs_].mean() > 0.9: cv2.line(on, (int(xa), int(ya)), (int(xb), int(yb)), 1, 2)
    return float((mask_w & (on > 0)).sum()) / float(mask_w.sum())

def poly_straight_states(Sw, m, on, length=24, eps=1.6):
    """share of the state lines `on` inside a realm on straight runs of the states' polygon outlines"""
    tot = int(on.sum())
    if tot < length: return 0.0
    hit = np.zeros(m.shape, np.uint8)
    for sid_ in np.unique(Sw[Sw >= 0]):
        cnts_, _ = cv2.findContours((Sw == sid_).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        for c_ in cnts_:
            if len(c_) < length: continue
            ap = cv2.approxPolyDP(c_, eps, True)[:, 0, :]
            for a_, b_ in zip(ap, np.roll(ap, -1, 0)):
                if math.hypot(*(b_ - a_)) >= length: cv2.line(hit, tuple(int(v) for v in a_), tuple(int(v) for v in b_), 1, 3)
    return float((on & (hit > 0)).sum()) / tot

def poly_straight(mask, on, length, eps=1.6):
    """share of the line pixels `on` that lie on straight runs of at least `length` px of the outlines of `mask`'s parts (a polygon
    fit with eps px; robust to the one-pixel wiggle the majority filter leaves on a ruled line, which the Hough test misses)"""
    tot = int(on.sum())
    if tot < length: return 0.0
    hit = np.zeros(mask.shape, np.uint8)
    lab_, n_ = ndi.label(mask)
    for j in range(1, n_ + 1):
        cnts_, _ = cv2.findContours((lab_ == j).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        for c_ in cnts_:
            if len(c_) < length: continue
            ap = cv2.approxPolyDP(c_, eps, True)[:, 0, :]
            for a_, b_ in zip(ap, np.roll(ap, -1, 0)):
                if math.hypot(*(b_ - a_)) >= length: cv2.line(hit, tuple(int(v) for v in a_), tuple(int(v) for v in b_), 1, 3)
    return float((on & (hit > 0)).sum()) / tot

v2 = {r['key']: r for r in json.load(open(os.path.join(REPO, 'docs/world/roster/roster_v2.json'), encoding='utf-8'))['realms']}
LAND_ALIAS = {'sun': 'lands_of_the_sun', 'mag': 'magical_lands', 'north': 'north_lands'}
lab_land = {c['key']: LAND_ALIAS.get(c.get('region'), c.get('region')) for c in json.load(open(os.path.join(REPO, 'docs/plans/world_build/label_realms.json'), encoding='utf-8'))['candidates']}
TGT = {r['key']: r['target'] for r in json.load(open(os.path.join(REPO, 'docs/plans/world_build/realm_targets.json'), encoding='utf-8'))['realms']}
NST = {}
for s_ in np.unique(S[S >= 0]): NST[HOLD.get(int(s_), 'wild')] = NST.get(HOLD.get(int(s_), 'wild'), 0) + 1
OBJ = ndi.find_objects(R)
rows = []
for k, i in KI.items():
    if k == 'wild' or i > len(OBJ) or OBJ[i - 1] is None: continue
    s0 = OBJ[i - 1]; pad = 6
    sl = np.s_[max(0, s0[0].start - pad):min(land.shape[0], s0[0].stop + pad), max(0, s0[1].start - pad):min(land.shape[1], s0[1].stop + pad)]
    m = R[sl] == i
    lab, n = ndi.label(m, structure=np.ones((3, 3)))
    sizes = ndi.sum(m, lab, range(1, n + 1)); body = lab == (int(np.argmax(sizes)) + 1)
    A = float(body.sum())
    if A < 30: continue
    ring = ndi.binary_dilation(body, np.ones((3, 3))) & ~body
    lb = ring & land[sl] & (R[sl] > 0) & ~m           # the neighbours' land along the body
    lb_in = ndi.binary_dilation(lb, np.ones((3, 3))) & body   # the body's own pixels on that border
    coast = ring & ~land[sl]
    nb = int(lb_in.sum())
    cnts, _ = cv2.findContours(body.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cnts, key=len); P = cv2.arcLength(c, True)
    pp = 4 * math.pi * A / (P * P) if P > 0 else 0.0
    dt = ndi.distance_transform_edt(np.pad(body, 1))[1:-1, 1:-1]
    thin = A / (math.pi * max(1.0, float(dt.max())) ** 2)
    hull = cv2.convexHull(c); solidity = A / max(1.0, cv2.contourArea(hull))
    cs = c[:, 0, :].astype(np.float32); kx = np.ones(15, np.float32) / 15
    sm = np.stack([np.convolve(np.r_[cs[-7:, j], cs[:, j], cs[:7, j]], kx, 'valid') for j in (0, 1)], 1)
    Ps = float(np.hypot(*np.diff(np.r_[sm, sm[:1]], axis=0).T).sum())
    rough = P / max(1.0, Ps)
    rr_ = max(3, int(round(0.25 * math.sqrt(A / math.pi))))
    opened = ndi.binary_opening(np.pad(body, rr_ + 1), structure=disk_(rr_))[rr_ + 1:-rr_ - 1, rr_ + 1:-rr_ - 1]
    thin_share = float((body & ~opened).sum()) / A
    row = dict(realm=k, land=(v2.get(k) or {}).get('land') or lab_land.get(k) or '?', area=int(A), pieces=int(n),
               land_border=nb, coast=int(coast.sum()), pp=round(pp, 3), thin=round(thin, 2), solidity=round(solidity, 3),
               rough=round(rough, 3), thin_share=round(thin_share, 3))
    if nb >= MIN_LAND_BORDER:
        row['natural'] = round(float((lb_in & near_nat[sl]).sum()) / nb, 3)
        zone = ndi.binary_dilation(body, iterations=25) & land[sl]
        row['chance'] = round(float((zone & near_nat[sl]).sum()) / max(1, int(zone.sum())), 3)
        # a run counts as straight from half the realm's width (a small realm's box has short sides), at least 16 px, at most STRAIGHT
        row['straight'] = round(poly_straight(body, lb_in, int(min(STRAIGHT, max(16, 0.45 * math.sqrt(A))))), 3)
        ell = 0.0
        if len(c) >= 20:
            (cx, cy), (ea, eb), ang = cv2.fitEllipse(c)
            if ea > 2 and eb > 2:
                e_img = np.zeros(body.shape, np.uint8)
                cv2.ellipse(e_img, ((cx, cy), (ea, eb), ang), 1, 1)
                tol = max(2.0, 0.06 * math.sqrt(A / math.pi))
                ell = float((lb_in & (ndi.distance_transform_edt(e_img == 0) <= tol)).sum()) / nb
        row['ellipse'] = round(ell, 3)
    sl_in = state_line[sl] & m
    # the state lines inside the realm: straight runs of the states' own outlines (Selmoth's and the Nether's fans)
    if sl_in.sum() >= 2 * STRAIGHT:
        Sw = np.where(m, S[sl], -1)
        row['states_straight'] = round(poly_straight_states(Sw, m, sl_in), 3)
    else: row['states_straight'] = 0.0
    f = []
    if 'natural' in row:
        # a drawn shape: a near-convex outline whose land border follows the land little better than chance (round 13's Glimzit,
        # Ilsenlaon, Holomar, Omar, Dountumm, Ulvark); a natural compact realm is just as convex but its border lies on the lines
        if solidity > SOLID_MAX and row['natural'] - row['chance'] < NAT_MARGIN: f.append('regular')
        if row['natural'] < row['chance'] - NAT_MARGIN: f.append('unnatural')
        if row['straight'] > STR_MAX: f.append('straight')
    if thin > THIN_MAX or pp < PP_MIN or thin_share > THIN_SHARE_MAX: f.append('sliver')
    if row['states_straight'] > SF_MAX: f.append('state_fan')
    # a crescent wraps another realm: one other realm holds much of its convex hull (Tirlan round Hirolon's crater floor)
    hm_ = np.zeros(body.shape, np.uint8); cv2.fillPoly(hm_, [hull], 1)
    inside_ = R[sl][(hm_ > 0) & ~body & land[sl]]; inside_ = inside_[(inside_ > 0) & (inside_ != i)]
    row['wrap'] = round(float(np.bincount(inside_).max()) / max(1.0, float(hm_.sum())), 3) if len(inside_) else 0.0
    if row['wrap'] > WRAP_MAX: f.append('crescent')
    row['states'] = NST.get(k, 0); row['target'] = TGT.get(k)
    if row['target'] and not (SIZE_LO * row['target'] - 1 <= row['states'] <= SIZE_HI * row['target'] + 1): f.append('size')
    row['flags'] = f
    rows.append(row)

# answer 404: every realm present. A realm the roster stands on the map (roster v2 on the map, his label realms, the lost realms' seeds)
# that holds no state is 'missing' (round 13 lost seven edge-strip realms, Lunifaen and six label realms without a word). Wardon and
# Sevaron do not exist at the start (answer 116).
_v2m = json.load(open(os.path.join(REPO, 'docs/world/roster/roster_v2.json'), encoding='utf-8'))['realms']
_LAm = {'sun': 'lands_of_the_sun', 'mag': 'magical_lands', 'north': 'north_lands', 'cold': 'cold_lands'}
_want = {x['key']: x.get('land') for x in _v2m if x.get('onMap') and x.get('kind') in ('ordinary realm', 'strange realm', 'wild realm') and not x['key'].startswith('wild_')}
for c in json.load(open(os.path.join(REPO, 'docs/plans/world_build/label_realms.json'), encoding='utf-8'))['candidates']:
    if c['status'] in ('new', 'on_map'): _want.setdefault(c['key'], _LAm.get(c.get('region'), c.get('region')))
for x in json.load(open(os.path.join(REPO, 'docs/plans/world_build/lost_realm_seeds.json'), encoding='utf-8'))['realms']: _want.setdefault(x['key'], None)
_have = {r['realm'] for r in rows}
for k, ld in sorted(_want.items()):
    if k in ('wardon', 'sevaron') or k in _have or NST.get(k, 0) > 0: continue
    rows.append(dict(realm=k, land=ld or 'unknown', states=0, target=TGT.get(k), flags=['missing']))
by_land = {}
for r in rows: by_land.setdefault(r['land'], []).append(r)
summary = {ld: dict(realms=len(rs), flagged=sum(1 for r in rs if r['flags']), flags={f: sum(1 for r in rs if f in r['flags']) for f in ('missing', 'regular', 'unnatural', 'straight', 'sliver', 'crescent', 'state_fan', 'size')}) for ld, rs in sorted(by_land.items())}
json.dump(dict(constants=dict(NEAR=NEAR, STRAIGHT=STRAIGHT, SOLID_MAX=SOLID_MAX, THIN_SHARE_MAX=THIN_SHARE_MAX, PP_MIN=PP_MIN, THIN_MAX=THIN_MAX, STR_MAX=STR_MAX, SF_MAX=SF_MAX, NAT_MARGIN=NAT_MARGIN),
               summary=summary, realms=sorted(rows, key=lambda r: (r['land'], r['realm']))), open(OUT, 'w', encoding='utf-8'), indent=1)
print(json.dumps(dict(realms=len(rows), flagged=sum(1 for r in rows if r['flags'])), indent=None))
for ld, s in summary.items(): print(ld, s)

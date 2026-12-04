"""World build: realms, states and provinces re-cut along the land at consistent sizes (world-build lane, 27 November 2026).

Owner answers 249 and 250: borders on natural lines (ridges, rivers, coasts), calm and never jagged; state sizes consistent within a
region, following terrain and settlement in smooth steps (denser lowland smaller, empty upland larger); small realms hold few
normal-sized states, never shrunk ones. The map rebuild plan's own method (docs/plans/map_rebuild/plan.md sections 4 to 7):

  A. realm borders: every realm keeps the heart of its land (deeper than BAND px inside its border) and the band round it is regrown
     by a watershed over the land's barrier (crests, scarps, rivers, the Wall's crest), then smoothed by a majority filter, so the
     border settles on the nearest natural line within BAND px; every realm stays one body per piece of land it held;
  B. states: inside each realm piece, as many states as its area over the local target size (at least one), seeded by k-means and
     grown by a watershed with a compactness term, then balanced (a state over SPLIT x the target splits, one under MERGE x merges
     into its longest neighbour of the same realm) and smoothed;
  C. provinces: inside each state, its share of today's land province count by area, grown the same way at a finer scale;
  D. ids: every new state and land province takes the id of the old one it overlaps most (greedy by overlap), the rest take the ids
     left free, then new ids appended, so no id is skipped; sea provinces, impassable states and held realms keep theirs.

Holders: roster v2 pass 13e and the rulings (wb_common.ownership(), plus WORK/overrides.json for a proposal's picture).
Writes WORK/recut/: ids_new.npy (province id raster), states.json (every state: id, holder, provinces, region, area, target), carry.json
(old state -> new states and back), checks.json. Deterministic (seed 20261127).

    WB_ONLY=x0,y0,x1,y1 python -B world_recut.py     a trial over the realms that lie wholly inside a box (the rest kept)
"""
import os, sys, json, math, time
import numpy as np
from scipy import ndimage as ndi
from skimage.segmentation import watershed
from skimage.feature import hessian_matrix, hessian_matrix_eigvals
from skimage.draw import line as draw_line
from skimage.graph import MCP_Geometric
from PIL import Image
from wb_common import *
from recut_fill import local_lines, choose_fixed, shape_faults, land_factor, fill as cell_fill, trim as cell_trim

T_START = time.time()
def log(*a): print(f'[{time.time() - T_START:6.0f}s]', *a, flush=True)
RNG = np.random.default_rng(20261127)
OUT = os.path.join(WORK, 'recut'); os.makedirs(OUT, exist_ok=True)
BAND = int(os.environ.get('WB_BAND', '14'))          # px a realm border may move to reach a natural line
SPLIT, MERGE = 1.6, 0.45                              # a state over SPLIT x or under MERGE x its local target is split or merged
PULL = float(os.environ.get('WB_PULL', '0.6'))        # how strongly a realm border keeps to today's line where no natural line is near
W_TERRAIN = float(os.environ.get('WB_W_TERRAIN', '0.5'))   # weight of terrain changes in the barrier
W_NOISE = float(os.environ.get('WB_W_NOISE', '0.25'))      # weight of the irregular ground noise
C_STATE = float(os.environ.get('WB_C_STATE', '0.004'))     # compactness of the state watershed (lower: the land decides more)
C_PROV = float(os.environ.get('WB_C_PROV', '0.01'))        # compactness of the province watershed
SMOOTH = int(os.environ.get('WB_SMOOTH', '3'))             # the majority filter's disc (px)
W_LOCAL = float(os.environ.get('WB_W_LOCAL', '1.0'))       # weight of the locally normalised ridge and channel lines (round 14)
FILL = os.environ.get('WB_FILL', '1') != '0'               # realm sizes by natural cells (recut_fill.py, round 14); 0: the pixel resize
LAND_DENSITY = os.environ.get('WB_LAND_DENSITY', '1') != '0'   # each land's state size from its chapter targets (with FILL)
DENS_LO, DENS_HI = [float(v) for v in os.environ.get('WB_DENSITY_CLAMP', '0.6,1.8').split(',')]
ONLY = [int(v) for v in os.environ['WB_ONLY'].split(',')] if os.environ.get('WB_ONLY') else None
HELD_REALMS = set(os.environ.get('WB_HELD', 'kingson').split(','))   # realms whose land and states are kept as they are (the pilot's Kingson)

# ------------------------------------------------------------------ inputs
ids0 = province_ids().astype(np.int32)
defs = {d['id']: d for d in definitions()}
MAXID = max(defs) + 2
LAND_IDS = np.array(sorted(i for i, d in defs.items() if d['type'] == 'land'))
land = np.isin(ids0, LAND_IDS)
st = state_files()
P2S = np.full(MAXID, -1, np.int32)
for s, v in st.items():
    for p in v['provinces']: P2S[p] = s
rg = regions(); P2R = np.full(MAXID, -1, np.int32)
for r, pv in rg.items():
    for p in pv: P2R[p] = r
own = ownership()
S0 = np.where(land, P2S[np.clip(ids0, 0, MAXID - 1)], -1)
# the map's edge (owner, 27 November; the lead's pick of map-relief's bays variant, 807a2d602): WB_EDGE names the folder of the clean
# edge. Its heightmap replaces the base one; the strip states down both side edges are no longer held; land the edge turned to sea
# (removed.png, and strip land left below sea height) joins the nearest sea province; strip land that stayed land joins the realms beside it
EDGE = os.environ.get('WB_EDGE')
STRIP = set()
if EDGE:
    STRIP = set(json.load(open(os.path.join(EDGE, 'report.json'), encoding='utf-8'))['strip_states'])
    H = np.asarray(Image.open(os.path.join(EDGE, 'heightmap.bmp')).convert('L')).astype(np.float32)
    removed = np.asarray(Image.open(os.path.join(EDGE, 'removed.png')).convert('L')) > 127
    strip_px = np.isin(S0, list(STRIP))
    to_sea = land & (removed | (strip_px & (H < 96)))
    sea_ids_ = np.array(sorted(i for i, d in defs.items() if d['type'] == 'sea'))
    seam = np.isin(ids0, sea_ids_)
    _, (iy_, ix_) = ndi.distance_transform_edt(~seam, return_indices=True)
    ids0 = ids0.copy(); ids0[to_sea] = ids0[iy_[to_sea], ix_[to_sea]]
    land = land & ~to_sea
    S0 = np.where(land, P2S[np.clip(ids0, 0, MAXID - 1)], -1)
else:
    H = np.asarray(Image.open(os.environ.get('WB_HEIGHT', r'C:\zmap\relief\world\heightmap_E4A_pilot.bmp')).convert('L')).astype(np.float32)
IMPASSABLE = {s for s, v in st.items() if v['impassable']} - STRIP
HELD_STATES = {s for s in st if s in IMPASSABLE or own.get(s) in HELD_REALMS}
# a held realm keeps as it is only the states of its main body (answer 251): its states cut off from that body join the re-cut
for hr in HELD_REALMS:
    hs_ = [s for s in st if own.get(s) == hr and s not in IMPASSABLE]
    if len(hs_) < 2: continue
    S_tmp = np.where(land, P2S[np.clip(ids0, 0, MAXID - 1)], -1)
    hm = np.isin(S_tmp, hs_); hl, hn = ndi.label(hm, structure=np.ones((3, 3)))
    if hn <= 1: continue
    hmain = int(np.argmax(ndi.sum(hm, hl, range(1, hn + 1)))) + 1
    body_states = set(np.unique(S_tmp[hl == hmain]).tolist())
    cut = [s for s in hs_ if s not in body_states]
    HELD_STATES -= set(cut)
    print('held realm', hr, 'states cut off from its body join the re-cut:', cut, flush=True)
realm_keys = sorted({own.get(s, 'wild') or 'wild' for s in st})
RK = {k: i + 1 for i, k in enumerate(realm_keys)}; RKINV = {v: k for k, v in RK.items()}
S2R = np.zeros(MAXID if MAXID > max(st) + 1 else max(st) + 2, np.int32)
for s in st: S2R[s] = RK[own.get(s, 'wild') or 'wild']
R0 = np.where(S0 >= 0, S2R[np.clip(S0, 0, len(S2R) - 1)], 0)
if EDGE: R0[np.isin(S0, list(STRIP))] = 0      # the strip's surviving land belongs to no realm: the realm step gives it to its neighbours
held = np.isin(S0, list(HELD_STATES))
RV = rivers_E()
log('inputs', 'land px', int(land.sum()), 'states', len(st), 'realms', len(realm_keys), 'held states', len(HELD_STATES))

# the area of work: everything, or the realms wholly inside WB_ONLY
if ONLY:
    x0, y0, x1, y1 = ONLY
    inbox = np.zeros(land.shape, bool); inbox[y0:y1, x0:x1] = True
    out_r = set(np.unique(R0[land & ~inbox]).tolist())
    work_realms = set(np.unique(R0[land & inbox]).tolist()) - out_r - {0}
else:
    work_realms = set(np.unique(R0[land]).tolist()) - {0}
work = land & np.isin(R0, list(work_realms)) & ~held
if EDGE and not ONLY: work |= land & np.isin(S0, list(STRIP))   # the strip's surviving land is re-cut with its neighbours
log('realms in work', len(work_realms), 'px', int(work.sum()))

# ------------------------------------------------------------------ the barrier: crests, scarps, rivers, the Wall's crest
def barrier_full():
    h = ndi.gaussian_filter(H, 3.0)
    Hrr, Hrc, Hcc = hessian_matrix(h, sigma=3, order='rc', use_gaussian_derivatives=False)
    l1, l2 = hessian_matrix_eigvals([Hrr, Hrc, Hcc])
    ridge = np.clip(-l2, 0, None); ridge = ridge / (np.percentile(ridge[ridge > 0], 99) + 1e-6)
    gy, gx = np.gradient(ndi.gaussian_filter(H, 2.0)); slope = np.hypot(gx, gy)
    scarp = np.clip((slope - 2.0) / 4.0, 0, 1)
    rv = ndi.gaussian_filter(ndi.binary_dilation(RV < 254, iterations=1).astype(np.float32), 0.8)
    hi = np.clip((h - 140) / 80, 0, 1)
    B = np.clip(ridge, 0, 1.5) * (0.6 + 0.6 * hi) + 0.7 * scarp + 0.9 * rv
    # terrain changes (forest edge, marsh edge, hills to plain) are natural lines too, as the map tool's border quality counts them
    TEf = np.asarray(Image.open(os.path.join(ROOT, 'map', 'terrain.bmp')))
    TEs = ndi.median_filter(TEf, 5)
    tch = np.zeros(TEs.shape, bool); tch[:, 1:] |= TEs[:, 1:] != TEs[:, :-1]; tch[1:, :] |= TEs[1:, :] != TEs[:-1, :]
    B += W_TERRAIN * ndi.gaussian_filter(tch.astype(np.float32), 1.0) / 0.4
    crest = np.zeros(H.shape, bool)
    pts = [(int(round(x_)), int(round(y_))) for x_, y_, *_ in run_E()['wall']]
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        rr, cc = draw_line(ya, xa, yb, xb); crest[rr, cc] = True
    B += 3.0 * ndi.gaussian_filter(ndi.binary_dilation(crest, iterations=1).astype(np.float32), 1.0) / 0.4
    # map-relief's crest lines (WB_RIDGES: a mask image, crest pixels bright), the owner's ranges and ridges as natural borders (answer 268)
    if os.environ.get('WB_RIDGES'):
        rm_ = np.asarray(Image.open(os.environ['WB_RIDGES']).convert('L')) > 127
        B += float(os.environ.get('WB_W_RIDGES', '2.0')) * ndi.gaussian_filter(ndi.binary_dilation(rm_, iterations=1).astype(np.float32), 1.0) / 0.4
    # round 14 (the lead, 4 Dec): ridge and channel lines normalised by the local relief, so a plain's faint channels and low divides
    # are lines a border settles on (the Cold Lands' interior plain is 98 to 106 high; round 13 drew rounded realms across it)
    if W_LOCAL > 0: B += W_LOCAL * local_lines(H, land)
    # irregular ground noise at 6 to 24 px, so a border on open flat ground wanders like a field line instead of running straight
    nz = sum(ndi.gaussian_filter(RNG.standard_normal(H.shape).astype(np.float32), s) * (s ** 0.5) for s in (2.0, 4.0, 8.0))
    B += W_NOISE * nz / (nz.std() + 1e-6)
    return B.astype(np.float32)
B = barrier_full()
log('barrier')

from skimage.filters.rank import modal
from skimage.morphology import disk
def majority(lab, mask, size=5, rounds=3, vote=None):
    """Smooth a label raster inside mask: each pixel takes the most common label of the disc round it (calm borders). Only pixels of
    vote (default: every labelled pixel) vote, so sea and other realms' land outside the work never pull a border. Labels are packed
    to a dense range first (the rank filter takes 12-bit values)."""
    vals = np.unique(lab[lab > 0])
    if len(vals) == 0 or not mask.any(): return lab
    if len(vals) > 4000: raise ValueError('too many labels for the modal filter')
    dense = np.zeros(lab.shape, np.uint16); pos = np.searchsorted(vals, lab[lab > 0]); dense[lab > 0] = (pos + 1).astype(np.uint16)
    vote = (lab > 0) if vote is None else vote
    ys, xs = np.nonzero(mask)
    y0, y1, x0, x1 = max(0, ys.min() - size), ys.max() + size + 1, max(0, xs.min() - size), xs.max() + size + 1
    d = dense[y0:y1, x0:x1]; mk = mask[y0:y1, x0:x1]; vt = vote[y0:y1, x0:x1]
    for _ in range(rounds):
        m = modal(d, disk(size // 2), mask=vt.astype(np.uint8))
        d = np.where(mk & (m > 0), m, d)
    out = lab.copy(); sub = out[y0:y1, x0:x1]
    sub[mk] = np.where(d[mk] > 0, vals[np.clip(d[mk].astype(np.int64) - 1, 0, len(vals) - 1)], sub[mk])
    return out

# ------------------------------------------------------------------ A. realm borders
edge = np.zeros(land.shape, bool)
edge[:, 1:] |= (R0[:, 1:] != R0[:, :-1]) & land[:, 1:] & land[:, :-1]
edge[1:, :] |= (R0[1:, :] != R0[:-1, :]) & land[1:, :] & land[:-1, :]
dist_edge = ndi.distance_transform_edt(~edge)
markers = np.where(land & ((dist_edge > BAND) | ~work), R0, 0)
# a realm whose whole land lies in the band keeps the heart of its land as its marker
for k in work_realms:
    m = (R0 == k) & land
    if not m.any() or (markers == k).any(): continue
    dt = ndi.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1]
    markers[m & (dt >= max(1.0, 0.5 * dt.max()))] = k
# answer 268: the realms of the owner's map labels (docs/plans/world_build/label_realms.json, status new or on_map; WB_SEEDS=0 leaves
# them out) are seeded at their label: the land round the seed loses its markers, so the realm grows from the seed along the barrier
# field (ridges, rivers, coasts, map-relief's ranges) until it meets its neighbours, about its own number of normal states wide
SEED_STATE_PX = float(land.sum()) / max(1, len(st))        # today's mean state, for the seed's reach
LANDMASS0 = ndi.label(land, structure=np.ones((3, 3)))[0]
seeds_log = []
if os.environ.get('WB_SEEDS', '1') != '0':
    LR = json.load(open(os.path.join(REPO, 'docs/plans/world_build/label_realms.json'), encoding='utf-8'))['candidates']
    _sp = os.path.join(WORK, 'seed_rulings.json')
    SEEDS = [dict(key=c['key'], name=c['name'], at=c['at'], states=int(c.get('states') or 1)) for c in LR if c['status'] in ('new', 'on_map')]
    SEEDS += json.load(open(_sp, encoding='utf-8')) if os.path.exists(_sp) else []
    # the label realms already in roster v2 (docs/world/roster/labelled.json: Mp'E, Mp'Eadomar, Perloja, Geelon) keep their seed at the
    # owner's label, so the realm stands where he drew it (Geelon's label lies south of the Brogmar state it holds on today's map)
    _lb = os.path.join(REPO, 'docs/world/roster/labelled.json')
    _seed_keys = {s['key'] for s in SEEDS}
    SEEDS += [dict(key=x['key'], name=x['name'], at=x['at'], states=int(x.get('target') or 1)) for x in (json.load(open(_lb, encoding='utf-8'))['realms'] if os.path.exists(_lb) else []) if x['key'] not in _seed_keys]
    # the rulings by point (Mohelin, Krittik, Noquis, the Hell; a proposal's Luminor in the work folder) are seeds too: the realm grows
    # from its point to about its number of normal states along the land, instead of taking whole re-cut states afterwards (a re-cut
    # state can be far larger than the owner's states: Noquis took Nazerun's whole south peninsula in round 5)
    _prs = json.load(open(os.path.join(REPO, 'tools/content/data/world/ownership_v2_point_rulings.json'), encoding='utf-8'))['rulings']
    _pw = os.path.join(WORK, 'point_rulings.json')
    _prs += json.load(open(_pw, encoding='utf-8')) if os.path.exists(_pw) else []
    SEEDS += [dict(key=r['realm'], name=r['realm'], at=r['at'], states=int(r.get('states', 1)), ruling=r.get('answer')) for r in _prs]
    # answer 404: roster v2 realms that held no state though they stand on the map (the edge strip's realms, Lunifaen), each at its place
    _ls = os.path.join(REPO, 'docs/plans/world_build/lost_realm_seeds.json')
    _seed_keys = {s['key'] for s in SEEDS}
    SEEDS += [dict(key=x['key'], name=x['name'], at=x['at'], states=int(x.get('states') or 1)) for x in (json.load(open(_ls, encoding='utf-8'))['realms'] if os.path.exists(_ls) else []) if x['key'] not in _seed_keys]
    yy_, xx_ = np.mgrid[-90:91, -90:91]
    for sd in SEEDS:
        x_, y_ = int(sd['at'][0]), int(sd['at'][1])
        if not (0 <= x_ < land.shape[1] and 0 <= y_ < land.shape[0]): seeds_log.append(dict(seed=sd['key'], placed=False, why='off the map')); continue
        y0s, x0s = max(0, y_ - 40), max(0, x_ - 40)
        win_ = land[y0s:y_ + 41, x0s:x_ + 41] & work[y0s:y_ + 41, x0s:x_ + 41]
        if not win_.any(): seeds_log.append(dict(seed=sd['key'], placed=False, why='no free land within 40 px')); continue
        d_ = ndi.distance_transform_edt(~win_, return_indices=True)[1]
        ly, lx = d_[0][y_ - y0s, x_ - x0s] + y0s, d_[1][y_ - y0s, x_ - x0s] + x0s
        k_ = RK.get(sd['key'])
        if k_ is None:
            k_ = len(RK) + 1; RK[sd['key']] = k_; RKINV[k_] = sd['key']
        work_realms.add(k_)
        r_free = 1.5 * math.sqrt(sd['states'] * SEED_STATE_PX / math.pi)
        ys0, ys1, xs0, xs1 = max(0, ly - 90), min(land.shape[0], ly + 91), max(0, lx - 90), min(land.shape[1], lx + 91)
        dd = np.hypot(yy_[ys0 - ly + 90:ys1 - ly + 90, xs0 - lx + 90:xs1 - lx + 90], xx_[ys0 - ly + 90:ys1 - ly + 90, xs0 - lx + 90:xs1 - lx + 90])
        same_mass = LANDMASS0[ys0:ys1, xs0:xs1] == LANDMASS0[ly, lx]
        free = (dd <= r_free) & work[ys0:ys1, xs0:xs1] & same_mass
        markers[ys0:ys1, xs0:xs1][free] = 0
        markers[ys0:ys1, xs0:xs1][(dd <= 3) & free] = k_
        seeds_log.append(dict(seed=sd['key'], placed=True, at=[int(lx), int(ly)], reach=round(r_free, 1)))
# a realm whose every marker a seed cleared (Gelon under Gerelon's seed, round 5) keeps the markers of its own land outside the seeds'
# cores, so no realm of the roster is lost to a label
_seed_pts = [(s['at'], s['reach']) for s in seeds_log if s.get('placed')]
if _seed_pts:
    _core = np.zeros(land.shape, bool)
    for (sx, sy), rr in _seed_pts:
        y0c, y1c, x0c, x1c = max(0, sy - 20), min(land.shape[0], sy + 21), max(0, sx - 20), min(land.shape[1], sx + 21)
        yy_c, xx_c = np.mgrid[y0c:y1c, x0c:x1c]
        _core[y0c:y1c, x0c:x1c] |= np.hypot(yy_c - sy, xx_c - sx) <= 0.55 * rr
    _had = set(np.unique(R0[land]).tolist()) - {0}
    _have = set(np.unique(markers).tolist()) - {0}
    for k in sorted(_had - _have):
        if k == RK.get('wild'): continue
        markers[(R0 == k) & land & ~_core] = k
log('A seeds', sum(1 for s in seeds_log if s['placed']), 'placed of', len(seeds_log))
# a pull toward today's realm border (the pilot's realm pull), so a border moves only where a natural line beats it nearby
# ruled stretches of today's realm borders (straight runs of 40 px or more, the pilot's Hough test) lose the pull and get stronger noise,
# so the land redraws them instead of keeping the ruler line (the map tool's straightness measure counts them)
import cv2
ruled = np.zeros(land.shape, np.uint8)
segs = cv2.HoughLinesP((edge & work).astype(np.uint8) * 255, 1, np.pi / 360, threshold=30, minLineLength=40, maxLineGap=3)
for xa, ya, xb, yb in (segs.reshape(-1, 4) if segs is not None else []):
    n_ = int(max(abs(xb - xa), abs(yb - ya))) + 1
    xs_ = np.round(np.linspace(xa, xb, n_)).astype(int); ys_ = np.round(np.linspace(ya, yb, n_)).astype(int)
    if edge[ys_, xs_].mean() > 0.9: cv2.line(ruled, (int(xa), int(ya)), (int(xb), int(yb)), 1, 1)
ruled_zone = ndi.binary_dilation(ruled > 0, iterations=10)
loud = sum(ndi.gaussian_filter(RNG.standard_normal(H.shape).astype(np.float32), s) * (s ** 0.5) for s in (3.0, 7.0))
loud = 0.6 * loud / (loud.std() + 1e-6)
BA = B + np.where(ruled_zone, loud, PULL * np.exp(-dist_edge ** 2 / (2 * 3.5 ** 2))).astype(np.float32)
RA = watershed(BA, markers, mask=land, compactness=0.0)
band = work & (markers == 0)
RA = majority(RA, band, SMOOTH, 2)
# each seeded label realm holds at least the core round its seed (about half its reach) on its own landmass, outside held land and
# outside another seed's core: the watershed or the smoothing can leave a seed in a gap of high barrier with almost nothing
# The core is the area of a disc of that radius taken cheapest ground first by a travel cost over the barrier field, as the small
# realms grow (answer 258: no circles; round 11 drew Kelvarn, Solenkovi, Nuatax, Luminor and Lonbo as perfect discs), so its edge
# settles on ridges, rivers and terrain changes.
for sd_ in [s for s in seeds_log if s.get('placed')]:
    sx, sy = sd_['at']; rr = 0.55 * sd_['reach']; k_ = RK[sd_['seed']]
    pad_ = int(2.5 * rr) + 2
    y0c, y1c, x0c, x1c = max(0, sy - pad_), min(land.shape[0], sy + pad_ + 1), max(0, sx - pad_), min(land.shape[1], sx + pad_ + 1)
    sub_ = RA[y0c:y1c, x0c:x1c]
    others_ = np.isin(sub_, [RK[s['seed']] for s in seeds_log if s.get('placed') and s['seed'] != sd_['seed']])
    ok_ = work[y0c:y1c, x0c:x1c] & (LANDMASS0[y0c:y1c, x0c:x1c] == LANDMASS0[sy, sx]) & ~others_
    if not ok_[sy - y0c, sx - x0c]: continue
    cost_ = np.where(ok_, 1.0 + 6.0 * np.clip(B[y0c:y1c, x0c:x1c], 0, 3), np.inf).astype(np.float64)
    dist_, _ = MCP_Geometric(cost_).find_costs([(sy - y0c, sx - x0c)])
    want_ = int(math.pi * rr * rr)
    cand_ = np.argwhere(ok_ & np.isfinite(dist_))
    cand_ = cand_[np.argsort(dist_[cand_[:, 0], cand_[:, 1]], kind='stable')][:want_]
    sub_[cand_[:, 0], cand_[:, 1]] = k_
# answer 251, no disconnected lands: "every realm's territory is one connected piece (islands joined only by short straits count as
# one)". Two passes, each decided on a snapshot so pieces are not handed back and forth:
#   1. on each landmass a realm keeps only its largest piece; every other piece there (cut off by another realm's land) goes to the
#      neighbour it touches most;
#   2. across water, the realm's pieces joined by straits of at most STRAIT px (isle to isle, an archipelago's chain) form one body;
#      the realm keeps its largest body. A far body goes to the realm whose land lies within STRAIT of it, nearest first; a far body
#      with no realm within STRAIT stays and is listed (far_isles) for the owner, since only he can say who holds a lone far isle.
STRAIT = int(os.environ.get('WB_STRAIT', '30'))
LANDMASS = ndi.label(land, structure=np.ones((3, 3)))[0]
detached, far_isles = [], []

def realm_problems(RX, k, sl, extra=None):
    """answer 251's faults of realm k inside the window sl (its bounding box with a STRAIT margin): pieces cut off on a shared
    landmass ('same_land') and bodies across more than STRAIT px of water ('far'), as window masks. extra: a mask of further land
    of the realm (held states) that counts toward its bodies but is never moved."""
    m = RX[sl] == k
    if extra is not None: m = m | extra[sl]
    phys, n = ndi.label(m, structure=np.ones((3, 3)))
    out = []
    if n <= 1: return out
    sizes = ndi.sum(m, phys, range(1, n + 1))
    lms = [int(np.bincount(LANDMASS[sl][phys == j]).argmax()) for j in range(1, n + 1)]
    best = {}
    for j in range(1, n + 1):
        if lms[j - 1] not in best or sizes[j - 1] > sizes[best[lms[j - 1]] - 1]: best[lms[j - 1]] = j
    for j in range(1, n + 1):
        if best[lms[j - 1]] != j: out.append((phys == j, 'same_land'))
    body = ndi.label(ndi.distance_transform_edt(~m) <= STRAIT / 2.0, structure=np.ones((3, 3)))[0] * m
    bl = [b for b in np.unique(body) if b > 0]
    if len(bl) > 1:
        bs = ndi.sum(m, body, bl); main = bl[int(np.argmax(bs))]
        for b in bl:
            if b != main: out.append((body == b, 'far'))
    return out

def detach_pass():
  RA_snap = RA.copy()
  OBJ = ndi.find_objects(RA_snap)
  moves = []
  for k in sorted(work_realms):
      if k == RK.get('wild') or k > len(OBJ) or OBJ[k - 1] is None: continue   # unheld land may lie anywhere
      s0 = OBJ[k - 1]; pad = STRAIT + 3
      sl = np.s_[max(0, s0[0].start - pad):min(land.shape[0], s0[0].stop + pad), max(0, s0[1].start - pad):min(land.shape[1], s0[1].stop + pad)]
      Rw = RA_snap[sl]; landw = land[sl]; workw = work[sl]
      for piece, kind in realm_problems(RA_snap, k, sl):
          piece = piece & workw & (Rw == k)
          if not piece.any(): continue
          ring = ndi.binary_dilation(piece, np.ones((3, 3))) & ~piece & landw
          nb = Rw[ring]; nb = nb[(nb != k) & (nb > 0)]
          to = None
          if len(nb):
              v, c = np.unique(nb, return_counts=True); to = int(v[c.argmax()])
          elif kind == 'far':
              d = ndi.distance_transform_edt(~piece)
              oth = (Rw > 0) & (Rw != k) & (d <= STRAIT) & ~piece
              if oth.any(): to = int(Rw[oth][d[oth].argmin()])
          if to is None:
              ys, xs = np.nonzero(piece)
              far_isles.append(dict(realm=RKINV[k], px=int(piece.sum()), at=[int(xs.mean() + sl[1].start), int(ys.mean() + sl[0].start)]))
              continue
          moves.append((sl, piece, to, k, kind))
  for sl, piece, to, k, kind in moves:
      sub = RA[sl]; sub[piece & (sub == k)] = to
      detached.append(dict(realm=RKINV[k], px=int(piece.sum()), to=RKINV.get(to), kind=kind))
detach_pass()
RA_before_sizes = RA.copy()   # every realm's land before the size steps: the guard after them gives a realm that ended with none its land back
# the target size field: lowland smaller, upland larger, wild and empty land larger still, in smooth steps
hs = ndi.gaussian_filter(H, 40)
terr = np.interp(hs, [96, 110, 130, 160, 200], [1.0, 1.15, 1.45, 1.9, 2.3]).astype(np.float32)
wild_k = RK.get('wild', -1)
T = terr * np.where(RA == wild_k, 1.8, 1.0)
T = ndi.gaussian_filter(T, 60)
target_states = int(os.environ.get('WB_STATES', str(len(st))))
# calibrate the base size over the whole land outside the held states (not only the work, so a trial box gets the map's own sizes):
# sum over the land of 1 / (T0 * T) = the states that land should hold
free_land = land & ~held
T0 = float((1.0 / T[free_land]).sum()) / max(1, target_states - len(HELD_STATES))
Tfield = T * T0

TGT = {r['key']: r['target'] for r in json.load(open(os.path.join(REPO, 'docs/plans/world_build/realm_targets.json'), encoding='utf-8'))['realms']}
if os.environ.get('WB_RESIZE'):
    for a_ in os.environ['WB_RESIZE'].split(','): TGT[a_.split(':')[0]] = float(a_.split(':')[1])
WILD = RK.get('wild', -1)
resized, balance_left = [], []
grown, fill_log, trim_log = [], {}, []
if FILL:
    # round 14 (the lead, 4 Dec, after round 13's pictures were held): the sizes by natural cells (recut_fill.py). The pixel resize below
    # (WB_FILL=0) let a shrinking realm dump its surplus by distance into its smallest neighbours, so round 13 drew Glimzit, Omar,
    # Holomar, Ilsenlaon and Belor as round blobs of 4,000 to 40,000 px against targets of one or two states, left 187 realms off their
    # target, and gave the Cold Lands' wild (91 states in its chapter) to its realms. Every realm off its share, every seed and the
    # wild give their land to a pool cut into natural cells; each grows back from its seat by whole cells to its share of its land,
    # the wild of each land takes the land its realms leave, and slivers and crescents give their thin parts away.
    _v2 = json.load(open(os.path.join(REPO, 'docs/world/roster/roster_v2.json'), encoding='utf-8'))['realms']
    _land = {r['key']: r.get('land') for r in _v2}
    LAND_ALIAS = {'sun': 'lands_of_the_sun', 'mag': 'magical_lands', 'north': 'north_lands'}
    for c_ in json.load(open(os.path.join(REPO, 'docs/plans/world_build/label_realms.json'), encoding='utf-8'))['candidates']:
        _land.setdefault(c_['key'], LAND_ALIAS.get(c_.get('region'), c_.get('region')))
    wild_targets = {r.get('land'): (r.get('states') or {}).get('target') or 0 for r in _v2 if r['key'].startswith('wild_')}
    targets_k = {RK[k]: v for k, v in TGT.items() if k in RK}
    land_of_k = {RK[k]: v for k, v in _land.items() if k in RK}
    # anchors: a seed's point first, else its seat (the seat state's centroid on today's map), else none (its largest cell)
    _own = json.load(open(os.path.join(REPO, 'tools/content/data/world/ownership_v2.json'), encoding='utf-8'))
    _cen = {s_['id']: s_['centroid'] for s_ in _own['states']}
    _seats = {k: v['state'] for k, v in _own['seats'].items() if v.get('state')}
    _seats.update(json.load(open(os.path.join(REPO, 'tools/content/data/world/ownership_v2_rulings.json'), encoding='utf-8')).get('seats', {}))
    anchors_k = {}
    for k_, sid_ in _seats.items():
        if k_ in RK and sid_ in _cen:
            ax_, ay_ = _cen[sid_]
            if 0 <= ay_ < land.shape[0] and 0 <= ax_ < land.shape[1] and work[int(ay_), int(ax_)]: anchors_k[RK[k_]] = (int(ay_), int(ax_))
    seeded_k = set()
    for s_ in seeds_log:
        if s_.get('placed'): anchors_k[RK[s_['seed']]] = (int(s_['at'][1]), int(s_['at'][0])); seeded_k.add(RK[s_['seed']])
    fixed_k, scale_L = choose_fixed(RA, work, Tfield, targets_k, land_of_k, WILD, wild_targets, free=seeded_k, anchors=anchors_k)
    # a sliver or crescent regrows with the realm it wraps (round 13's Tirlan round Hirolon's crater floor), even at its share
    faulty_k = shape_faults(RA, work, sorted(fixed_k - {WILD}))
    fixed_k -= faulty_k
    fixed_k |= {RK[r_] for r_ in HELD_REALMS if r_ in RK}
    log('A fill: slivers and crescents to regrow', sorted(RKINV.get(k_, k_) for k_ in faulty_k)[:40])
    log('A fill: realms kept as they are', len(fixed_k), 'scale by land', json.dumps({k_: round(v_, 2) for k_, v_ in scale_L.items()}), 'anchors', len(anchors_k))
    fill_log, cell_lab = cell_fill(RA, work, B, Tfield, targets_k, land_of_k, anchors_k, WILD, fixed_k, wild_targets=wild_targets, scale_by_land=scale_L, seeded=seeded_k, log=log)
    trim_log = cell_trim(RA, cell_lab, work, WILD, sorted(set(np.unique(RA[work]).tolist()) - {0} - fixed_k), log=log)
    del cell_lab
    # the state size per land (WB_LAND_DENSITY, the lead's question of 4 Dec): the chapters' targets and the land disagree land by land
    # (round 13: the Cold Lands 581 states for targets of 214 and 91 wild, the Middle Lands 197 for 487), so one size for the map
    # cannot bring a realm to its target (Tinton 37 against 7). Each land's states take its scale, clamped, so its realms and its wild
    # hold about their targets in states; the realms' land is as the fill drew it
    # the size field again over the fill's wild (a wild state is larger), then each land's factor
    T = ndi.gaussian_filter(terr * np.where(RA == wild_k, 1.8, 1.0), 60)
    Tfield = T * T0
    if LAND_DENSITY:
        dens_ = {ld: min(DENS_HI, max(DENS_LO, float(v))) for ld, v in scale_L.items() if ld}
        Tfield = Tfield * land_factor(RA, work, land_of_k, WILD, dens_)
        fill_log['density'] = {ld: round(v, 2) for ld, v in dens_.items()}
        log('A state size by land', json.dumps(fill_log['density']))
    for d_ in fill_log.get('off', []): d_['realm'] = RKINV.get(d_['realm'], d_['realm'])
    for d_ in trim_log: d_['realm'] = RKINV.get(d_['realm'], d_['realm'])
    _n_isles = len(far_isles)
    detach_pass()
    del far_isles[_n_isles:]       # the far isles were listed by the first pass
    balance_left = [dict(realm=d_['realm'], cap_px=d_['cap'], have_px=d_['have'], why='its share could not be reached by whole cells on its land') for d_ in fill_log.get('off', [])]
    log('A filled', json.dumps({k_: v_ for k_, v_ in fill_log.items() if k_ != 'off'}), 'off', len(balance_left))
else:
    # answer 250, small realms hold normal-sized states: a realm on a shared landmass smaller than MIN_REALM x the local target grows into
    # its larger neighbours (never into a held state or another small realm), along the land nearest its heart, up to that size; a realm
    # that is a whole small isle stays as its isle
    MIN_REALM = float(os.environ.get('WB_MIN_REALM', '0.6'))
    grown = []
    areaA = np.bincount(RA[land], minlength=len(RK) + 2)
    small = [k for k in work_realms if k != wild_k and 0 < areaA[k] < MIN_REALM * float(Tfield[RA == k].mean())]
    for k in small:
        ys, xs = np.nonzero(RA == k)
        y0w, y1w, x0w, x1w = max(0, ys.min() - 90), min(land.shape[0], ys.max() + 91), max(0, xs.min() - 90), min(land.shape[1], xs.max() + 91)
        RAw = RA[y0w:y1w, x0w:x1w]; workw = work[y0w:y1w, x0w:x1w]; Tw = Tfield[y0w:y1w, x0w:x1w]   # RAw is a view: writes reach RA
        m = RAw == k
        want = int(MIN_REALM * float(Tw[m].mean())) - int(m.sum())
        blocked = np.isin(RAw, small + [0])
        # the growth follows the land (answer 258, no simple shapes): the cheapest ground first by a travel cost over the barrier field
        # (ridges, scarps, rivers, terrain changes and the ground noise), so the new border settles on natural lines instead of a circle
        # round the realm's heart; a pixel is taken only from a realm well above the floor
        allowed = workw & ~blocked & (areaA[RAw] > 2 * MIN_REALM * Tw)
        cost = np.where(allowed | m, 1.0 + 6.0 * np.clip(B[y0w:y1w, x0w:x1w], 0, 3), np.inf).astype(np.float64)
        mcp = MCP_Geometric(cost)
        dist_, _ = mcp.find_costs(np.argwhere(m).tolist())
        cand = np.argwhere(allowed & ~m & np.isfinite(dist_))
        cand = cand[np.argsort(dist_[cand[:, 0], cand[:, 1]], kind='stable')][: max(0, want)]
        for yy, xx in cand: areaA[RAw[yy, xx]] -= 1; RAw[yy, xx] = k
        got = len(cand)
        areaA[k] += got
        grown.append(dict(realm=RKINV[k], grew_px=got, wanted=want))
    # the size of every realm (answer 271, "why is welce gwit so unproportianally large?"; answer 269's size rulings), from
    # docs/plans/world_build/realm_targets.json: each realm's wanted area is its target in states times the local state size, scaled so the
    # wanted areas of the realms in the work add up to their land. A realm more than a third too large gives its ground nearest its
    # neighbours by the travel cost over the barrier field, each piece to the neighbour nearest it, an undersized one first; a realm more than
    # a third too small takes the cheapest ground from oversized neighbours. Never from or to a held state, the wild, or past a strait.
    # Two rounds; the realms still off their target by more than a third are listed with the reason (balance_left).
    def win_k(k, pad=140):
        ys, xs = np.nonzero(RA == k)
        return np.s_[max(0, ys.min() - pad):min(land.shape[0], ys.max() + pad + 1), max(0, xs.min() - pad):min(land.shape[1], xs.max() + pad + 1)]
    def wanted_areas():
        area = np.bincount(RA[work], minlength=len(RK) + 2)
        tsum = np.bincount(RA[work], weights=Tfield[work], minlength=len(RK) + 2)
        want = {k: TGT[RKINV[k]] * (tsum[k] / area[k]) for k in work_realms if area[k] > 0 and RKINV.get(k) in TGT and k != WILD}
        have = {k: float(area[k]) for k in want}
        c = sum(have.values()) / max(1.0, sum(want.values()))
        return {k: v * c for k, v in want.items()}, have
    for rnd in range(2):
        want, have = wanted_areas()
        ratio = {k: have[k] / want[k] for k in want}
        # shrink the oversized first, the worst first
        for k in sorted([k for k in ratio if ratio[k] > 1.33], key=lambda k: -ratio[k]):
            sl = win_k(k); RAw = RA[sl]; workw = work[sl]; Bw = np.clip(B[sl], 0, 3)
            m = RAw == k; give = int(m.sum() - want[k])
            ring = ndi.binary_dilation(m, np.ones((3, 3))) & workw & (RAw > 0) & ~m & (RAw != WILD)
            if not ring.any(): ring = ndi.binary_dilation(m, np.ones((3, 3))) & workw & (RAw > 0) & ~m   # only the wild round it: back to the wild
            if give <= 0 or not ring.any(): balance_left.append(dict(realm=RKINV[k], why='no neighbour on its land to give to')); continue
            cost = np.where(m | ring, 1.0 + 6.0 * Bw, np.inf).astype(np.float64)
            dist_, _ = MCP_Geometric(cost).find_costs(np.argwhere(ring).tolist())
            cand = np.argwhere(m & np.isfinite(dist_)); cand = cand[np.argsort(dist_[cand[:, 0], cand[:, 1]], kind='stable')][:give]
            under = ring & np.isin(RAw, [j for j in ratio if ratio[j] < 1.0])
            lab_near = np.where(ring, RAw, 0)
            do, (iy_, ix_) = ndi.distance_transform_edt(lab_near == 0, return_indices=True)
            if under.any(): du, (uy_, ux_) = ndi.distance_transform_edt(~under, return_indices=True)
            for yy, xx in cand:
                if under.any() and du[yy, xx] <= 1.5 * do[yy, xx]: RAw[yy, xx] = RAw[uy_[yy, xx], ux_[yy, xx]]
                else: RAw[yy, xx] = lab_near[iy_[yy, xx], ix_[yy, xx]]
            resized.append(dict(round=rnd, realm=RKINV[k], target=TGT[RKINV[k]], from_px=int(m.sum()), to_px=int((RAw == k).sum()), wanted_px=int(want[k])))
        want, have = wanted_areas()
        ratio = {k: have[k] / want[k] for k in want}
        # then grow the undersized, the worst first, from oversized neighbours only
        for k in sorted([k for k in ratio if ratio[k] < 0.75], key=lambda k: ratio[k]):
            sl = win_k(k); RAw = RA[sl]; workw = work[sl]; Bw = np.clip(B[sl], 0, 3)
            m = RAw == k; take = int(want[k] - m.sum())
            donors = [j for j in ratio if ratio[j] > 1.0 and j != k]
            allowed = workw & np.isin(RAw, donors)
            if take <= 0 or not allowed.any(): balance_left.append(dict(realm=RKINV[k], why='no oversized neighbour within reach')); continue
            cost = np.where(allowed | m, 1.0 + 6.0 * Bw, np.inf).astype(np.float64)
            dist_, _ = MCP_Geometric(cost).find_costs(np.argwhere(m).tolist())
            cand = np.argwhere(allowed & np.isfinite(dist_))
            cand = cand[np.argsort(dist_[cand[:, 0], cand[:, 1]], kind='stable')]
            # each donor gives at most its surplus over its own wanted area (round 6 let a growing realm take a small oversized neighbour
            # whole: Dovhrim, Forbo and Canako ended with no land)
            budget = {j: int(have[j] - want[j]) for j in donors}
            keep_ = []
            for yy, xx in cand:
                j = int(RAw[yy, xx])
                if budget.get(j, 0) > 0:
                    budget[j] -= 1; keep_.append((yy, xx))
                    if len(keep_) >= take: break
            cand = np.array(keep_, dtype=np.int64).reshape(-1, 2)
            if not len(cand): balance_left.append(dict(realm=RKINV[k], why='its oversized neighbours lie past a strait or have no surplus')); continue
            for j in set(int(v) for v in RAw[cand[:, 0], cand[:, 1]]):
                have[j] = have.get(j, 0) - int((RAw[cand[:, 0], cand[:, 1]] == j).sum()); ratio[j] = have[j] / want[j] if j in want else 1.0
            RAw[cand[:, 0], cand[:, 1]] = k
            resized.append(dict(round=rnd, realm=RKINV[k], target=TGT[RKINV[k]], from_px=int(m.sum()), to_px=int((RAw == k).sum()), wanted_px=int(want[k])))
    want, have = wanted_areas()
    off = [dict(realm=RKINV[k], target=TGT[RKINV[k]], have_px=int(have[k]), wanted_px=int(want[k]), ratio=round(have[k] / want[k], 2)) for k in want if not 0.67 < have[k] / want[k] < 1.5]
    balance_left = [dict(d, why=next((b['why'] for b in balance_left if b['realm'] == d['realm']), 'its land is an isle or a held ring; the states step keeps it whole')) for d in off]
    log('A balanced', len(resized), 'moves;', len(balance_left), 'realms still off their target by more than half')
# hold points (docs/plans/world_build/hold_points.json): the land round each point stays with its named realm whatever the balance or a
# seed did (the Cairn foothills, the Lamp see Lumesul, Calaron and Suvaira stay Aenor's in 1748: the lore lane, K180 C1)
holds_log = []
_hp = os.path.join(REPO, 'docs/plans/world_build/hold_points.json')
for h_ in (json.load(open(_hp, encoding='utf-8'))['holds'] if os.path.exists(_hp) else []):
    k_ = RK.get(h_['realm']); hx, hy = h_['at']; rr = int(h_['radius'])
    if k_ is None or not land[hy, hx]: holds_log.append(dict(h_, done=False)); continue
    y0c, y1c, x0c, x1c = max(0, hy - rr), min(land.shape[0], hy + rr + 1), max(0, hx - rr), min(land.shape[1], hx + rr + 1)
    yy_c, xx_c = np.mgrid[y0c:y1c, x0c:x1c]
    disc = (np.hypot(yy_c - hy, xx_c - hx) <= rr) & work[y0c:y1c, x0c:x1c] & (LANDMASS0[y0c:y1c, x0c:x1c] == LANDMASS0[hy, hx])
    sub_ = RA[y0c:y1c, x0c:x1c]; moved_ = int((disc & (sub_ != k_)).sum()); sub_[disc] = k_
    holds_log.append(dict(realm=h_['realm'], at=h_['at'], px_moved=moved_))
log('A holds', json.dumps(holds_log))
# no realm ends the realm stage with no land: a realm that held land before the size steps and holds none now gets that land back
# (round 6 lost 69 realms to the growth of their neighbours, seeds among them)
_before = np.bincount(RA_before_sizes[land], minlength=len(RK) + 2); _now = np.bincount(RA[land], minlength=len(RK) + 2)
restored = [RKINV[k] for k in range(len(_before)) if _before[k] > 0 and _now[k] == 0 and k in RKINV and k != RK.get('wild')]
for k_ in [RK[r] for r in restored]:
    RA[(RA_before_sizes == k_) & work] = k_
log('A realms given back their land', len(restored), restored[:20])
RA_A = RA.copy()   # each realm's land at the end of the realm stage, for the last guard below
area0 = np.bincount(R0[land], minlength=len(RK) + 2); areaA = np.bincount(RA[land], minlength=len(RK) + 2)
drift =[(RKINV[k], int(area0[k]), int(areaA[k])) for k in work_realms if area0[k] and abs(areaA[k] - area0[k]) > 0.15 * area0[k]]
log('A realm borders', 'band px', int(band.sum()), 'realms drifting over 15%', len(drift), 'small realms grown', len(grown))

# ------------------------------------------------------------------ B. states at consistent sizes
log('B target', 'base', round(T0), 'median target px', round(float(np.median(Tfield[work]))))

def lloyd(points, k, iters=10):
    if k >= len(points): return points[:k].astype(np.float32)
    c = points[RNG.choice(len(points), 1)].astype(np.float32)
    for _ in range(1, k):
        d = ((points[:, None, :] - c[None]) ** 2).sum(-1).min(1); c = np.vstack([c, points[RNG.choice(len(points), 1, p=d / d.sum())]])
    for _ in range(iters):
        a = ((points[:, None, :] - c[None]) ** 2).sum(-1).argmin(1)
        for j in range(k):
            m = points[a == j]
            if len(m): c[j] = m.mean(0)
    return c

def split_half(p2, c2, Bw, off):
    """split the pixels p2 (rows, cols in a window at off) between the two centroids c2 along the land: a watershed of the barrier
    from the two pixels nearest the centroids (round 13 cut by the nearest centroid, a straight line: the fans of Selmoth's and the
    Nether's states). Returns the pixels that go to the second centroid."""
    y0_, x0_ = p2.min(0); y1_, x1_ = p2.max(0) + 1
    mk_ = np.zeros((y1_ - y0_, x1_ - x0_), np.int32); m_ = np.zeros_like(mk_, bool); m_[p2[:, 0] - y0_, p2[:, 1] - x0_] = True
    for i_, (cy_, cx_) in enumerate(c2):
        q_ = p2[((p2 - [cy_, cx_]) ** 2).sum(1).argmin()]; mk_[q_[0] - y0_, q_[1] - x0_] = i_ + 1
    if (mk_ > 0).sum() < 2: return ((p2 - c2[0]) ** 2).sum(1) > ((p2 - c2[1]) ** 2).sum(1)
    ws_ = watershed(Bw[y0_ + off[0]:y1_ + off[0], x0_ + off[1]:x1_ + off[1]], mk_, mask=m_, compactness=C_STATE)
    return ws_[p2[:, 0] - y0_, p2[:, 1] - x0_] == 2

SB = np.zeros(land.shape, np.int32)          # temporary state labels (positive), 0 outside the work
pinfo_t = {}                                  # label -> local target px
next_lab = 1
piece_info = []
realm_lab, nreal = ndi.label(work & (RA > 0), structure=np.ones((3, 3)))   # placeholder to iterate pieces per realm below
for k in sorted(work_realms):
    m_all = (RA == k) & work
    if not m_all.any(): continue
    lab, n = ndi.label(m_all, structure=np.ones((3, 3)))
    objs = ndi.find_objects(lab)
    for j in range(1, n + 1):
        sl = objs[j - 1]
        piece = lab[sl] == j
        area = int(piece.sum())
        if area < 8: continue
        tloc = float(Tfield[sl][piece].mean())
        kk = max(1, int(round(area / tloc)))
        pts = np.argwhere(piece)
        sub = pts[RNG.choice(len(pts), min(len(pts), 4000), replace=False)] if len(pts) > 4000 else pts
        cents = lloyd(sub.astype(np.float32), kk)
        mk = np.zeros(piece.shape, np.int32)
        for i, (cy, cx) in enumerate(cents):
            q = pts[((pts - [cy, cx]) ** 2).sum(1).argmin()]
            mk[max(0, q[0] - 1):q[0] + 2, max(0, q[1] - 1):q[1] + 2] = next_lab + i
        mk[~piece] = 0
        lab_s = watershed(B[sl], mk, mask=piece, compactness=C_STATE)
        # balance: split the oversized, merge the undersized into their longest neighbour of the same piece
        for _ in range(3):
            changed = False
            labs = [v for v in np.unique(lab_s) if v > 0]
            for v in labs:
                mv = lab_s == v; av = int(mv.sum())
                if av > SPLIT * tloc and av > 60:
                    p2 = np.argwhere(mv); c2 = lloyd(p2.astype(np.float32), 2)
                    half = split_half(p2, c2, B[sl], (0, 0))
                    newv = lab_s.max() + 1; lab_s[p2[half, 0], p2[half, 1]] = newv; changed = True
            labs = [v for v in np.unique(lab_s) if v > 0]
            if len(labs) > 1:
                for v in labs:
                    mv = lab_s == v; av = int(mv.sum())
                    if 0 < av < MERGE * tloc:
                        ring = ndi.binary_dilation(mv, np.ones((3, 3))) & ~mv & piece
                        nb = lab_s[ring]; nb = nb[(nb != v) & (nb > 0)]
                        if len(nb):
                            vv, cc = np.unique(nb, return_counts=True); lab_s[mv] = vv[cc.argmax()]; changed = True
            if not changed: break
        lab_s = majority(lab_s, piece, SMOOTH, 1)
        # one piece per state
        for v in [v for v in np.unique(lab_s) if v > 0]:
            mv = lab_s == v; ll, nn = ndi.label(mv)
            if nn > 1:
                sizes = ndi.sum(mv, ll, range(1, nn + 1)); keep = int(np.argmax(sizes)) + 1
                for jj in range(1, nn + 1):
                    if jj == keep: continue
                    pc = ll == jj; ring = ndi.binary_dilation(pc, np.ones((3, 3))) & ~pc & piece
                    nb = lab_s[ring]; nb = nb[(nb != v) & (nb > 0)]
                    if len(nb): vv, cc = np.unique(nb, return_counts=True); lab_s[pc] = vv[cc.argmax()]
        uniq = [v for v in np.unique(lab_s) if v > 0]
        remap = {v: next_lab + i for i, v in enumerate(uniq)}
        out = np.zeros(lab_s.shape, np.int32)
        for v, w in remap.items(): out[lab_s == v] = w
        SB[sl][piece] = out[piece]
        for v, w in remap.items(): piece_info.append(dict(lab=w, realm=RKINV[k], target=round(tloc))); pinfo_t[w] = tloc
        next_lab += len(uniq)
# scraps of the work no state took go to the state beside them
hole = work & (SB == 0)
if hole.any():
    _, (iy, ix) = ndi.distance_transform_edt(SB == 0, return_indices=True)
    SB[hole] = SB[iy[hole], ix[hole]]
# answer 250, no tiny states: a state under MIN_STATE x its local target (a sliver, a lone islet) joins the nearest state within
# STRAIT, its own realm's first; the realm of a state joined across a strait follows the state. A tiny state with no state in reach
# stays and is listed. Then the labels close up, so the count step below and the ids see no empty label.
MIN_STATE = float(os.environ.get('WB_MIN_STATE', '0.3'))
lab_realm = {d['lab']: d['realm'] for d in piece_info}
tiny_merged, tiny_left = [], []
merged_labs = set()   # labels already joined into another state; they no longer count as a state of their realm
for _ in range(3):
    areas_ = np.bincount(SB[SB > 0], minlength=next_lab)
    tiny = [l for l in range(1, next_lab) if 0 < areas_[l] < MIN_STATE * pinfo_t.get(l, 0)]
    if not tiny: break
    OBJS = ndi.find_objects(SB)
    for l in tiny:
        if l > len(OBJS) or OBJS[l - 1] is None: continue
        s0 = OBJS[l - 1]; pad = STRAIT + 3
        sl = np.s_[max(0, s0[0].start - pad):min(land.shape[0], s0[0].stop + pad), max(0, s0[1].start - pad):min(land.shape[1], s0[1].stop + pad)]
        SBw = SB[sl]; mw = SBw == l
        if not mw.any(): continue
        d = ndi.distance_transform_edt(~mw)
        oth = (SBw > 0) & ~mw & (d <= STRAIT)
        if not oth.any():
            if l not in [t['lab'] for t in tiny_left]: tiny_left.append(dict(lab=l, realm=lab_realm.get(l), px=int(mw.sum())))
            continue
        cand = SBw[oth]; dd = d[oth]
        same = np.array([lab_realm.get(int(v)) == lab_realm.get(l) for v in cand])
        live_own = sum(1 for v, r in lab_realm.items() if r == lab_realm.get(l) and v not in merged_labs and v < len(areas_) and areas_[v] > 0)
        if not same.any() and live_own <= 1:
            # the realm's only state: it stays, small, rather than the realm vanishing into a neighbour's state
            if l not in [t['lab'] for t in tiny_left]: tiny_left.append(dict(lab=l, realm=lab_realm.get(l), px=int(mw.sum()), why='the realm\'s only state'))
            continue
        pool = same if same.any() else np.ones(len(cand), bool)
        near = cand[pool][dd[pool] <= dd[pool].min() + 1.5]
        vv, cc = np.unique(near, return_counts=True); to = int(vv[cc.argmax()])
        SBw[mw] = to; merged_labs.add(l)
        if lab_realm.get(to) != lab_realm.get(l): RA[sl][mw] = RK[lab_realm[to]]
        tiny_merged.append(dict(realm=lab_realm.get(l), px=int(mw.sum()), into=lab_realm.get(to)))
used_labs = [l for l in np.unique(SB) if l > 0]
relab = np.zeros(max(next_lab, int(SB.max()) + 1), np.int32)
for i, l in enumerate(used_labs): relab[l] = i + 1
SB = relab[SB]
piece_info = [dict(d, lab=int(relab[d['lab']])) for d in piece_info if d['lab'] < len(relab) and relab[d['lab']] > 0]
pinfo_t = {int(relab[l]): t for l, t in pinfo_t.items() if l < len(relab) and relab[l] > 0}
next_lab = len(used_labs) + 1
log('B tiny states joined', len(tiny_merged), 'left alone', len(tiny_left))
if not ONLY:
    need = sum(1 for s in st if s not in HELD_STATES)
    while next_lab - 1 < need:
        areas_ = np.bincount(SB[SB > 0], minlength=next_lab)
        ratio = np.array([areas_[l] / max(1.0, pinfo_t.get(l, 1.0)) for l in range(next_lab)])
        l = int(np.argmax(ratio)); m = SB == l; p2 = np.argwhere(m); c2 = lloyd(p2.astype(np.float32), 2)
        half = split_half(p2, c2, B, (0, 0))
        SB[p2[half, 0], p2[half, 1]] = next_lab
        piece_info.append(dict(lab=next_lab, realm=next(d['realm'] for d in piece_info if d['lab'] == l), target=pinfo_t.get(l)))
        pinfo_t[next_lab] = pinfo_t.get(l, 1.0); next_lab += 1
log('B states', next_lab - 1)

# ------------------------------------------------------------------ C. provinces: today's land province count shared by area
held_prov = set(np.unique(ids0[land & (held | ~work)]).tolist())
free_land_ids = [p for p in LAND_IDS.tolist() if p not in held_prov]
n_prov = len(free_land_ids)
if next_lab - 1 > n_prov: raise SystemExit(f'{next_lab - 1} states for {n_prov} provinces: the state target is too small')
areas = np.bincount(SB[SB > 0], minlength=next_lab)
labs = np.arange(1, next_lab)
share = areas[1:] / max(1, areas[1:].sum()) * n_prov
base = np.maximum(1, np.floor(share).astype(int))
rest = n_prov - base.sum()
if rest > 0:
    order = np.argsort(-(share - np.floor(share)))
    for i in order[:rest]: base[i] += 1
elif rest < 0:
    order = np.argsort(share - np.floor(share))
    for i in order:
        if rest == 0: break
        if base[i] > 1: base[i] -= 1; rest += 1
PB = np.zeros(land.shape, np.int32); next_p = 1
objsS = ndi.find_objects(SB)
for i, v in enumerate(labs):
    sl = objsS[v - 1] if v - 1 < len(objsS) else None
    if sl is None: continue
    m = SB[sl] == v
    k = int(base[i]); pts = np.argwhere(m)
    sub = pts[RNG.choice(len(pts), min(len(pts), 3000), replace=False)] if len(pts) > 3000 else pts
    cents = lloyd(sub.astype(np.float32), min(k, len(pts)))
    mk = np.zeros(m.shape, np.int32)
    for j, (cy, cx) in enumerate(cents):
        q = pts[((pts - [cy, cx]) ** 2).sum(1).argmin()]; mk[q[0], q[1]] = next_p + j
    lab_p = watershed(B[sl], mk, mask=m, compactness=C_PROV)
    # pixels no seed reached (a part of the state cut off from every seed) take the nearest province of the state
    if (m & (lab_p == 0)).any() and (lab_p > 0).any():
        _, (iy2, ix2) = ndi.distance_transform_edt(lab_p == 0, return_indices=True)
        fill = m & (lab_p == 0); lab_p[fill] = lab_p[iy2[fill], ix2[fill]]
    PB[sl][m] = lab_p[m]
    next_p += len(cents)
log('C provinces', next_p - 1, 'of', n_prov)
unl = int(((SB > 0) & (PB == 0)).sum())
if unl: raise SystemExit(f'{unl} pixels of re-cut states have no province')

# ------------------------------------------------------------------ D. ids by overlap
def greedy_ids(new_lab, old_lab, mask, old_free, label_count, fresh_from):
    """new label -> old id: greedy by overlap; then the free old ids in order; then fresh ids above the old maximum."""
    a = new_lab[mask].astype(np.int64); b = old_lab[mask].astype(np.int64)
    pair = a * (MAXID + 10) + b
    u, c = np.unique(pair, return_counts=True)
    order = np.argsort(-c)
    got, used = {}, set()
    fset = set(old_free)
    for i in order:
        nl, ol = int(u[i] // (MAXID + 10)), int(u[i] % (MAXID + 10))
        if nl in got or ol in used or ol not in fset: continue
        got[nl] = ol; used.add(ol)
    left = [o for o in old_free if o not in used]
    fresh = fresh_from   # above every id of the map, held ones included, so a fresh id never meets a kept one
    for nl in range(1, label_count):
        if nl in got: continue
        if left: got[nl] = left.pop(0)
        else: got[nl] = fresh; fresh += 1
    return got, left
prov_map, prov_left = greedy_ids(PB, ids0, PB > 0, free_land_ids, next_p, max(defs) + 1)
ids_new = ids0.copy()
lut = np.zeros(next_p, np.int32)
for nl, ol in prov_map.items(): lut[nl] = ol
ids_new[PB > 0] = lut[PB[PB > 0]]

# ------------------------------------------------------------------ D2. province clean-up (the map tool's geometry checks)
# K: which pixels may share a province: the re-cut state for the work, today's state for land outside it, -1 for the sea
K = np.where(SB > 0, SB, np.where(land, -(np.maximum(S0, 0) + 2), -1)).astype(np.int64)
SEA_IDS = set(i for i, d in defs.items() if d['type'] != 'land')
st4 = np.array([[0, 1, 0], [1, 1, 1], [0, 1, 0]], bool)

def touch_most(ids_w, K_w, piece, pid):
    ring = ndi.binary_dilation(piece, st4) & ~piece
    ok = ring & (K_w == K_w[piece][0]) & (ids_w != pid)
    if not ok.any(): return None
    v, c = np.unique(ids_w[ok], return_counts=True); return int(v[c.argmax()])

def win_of(sl0, pad=2):
    return np.s_[max(0, sl0[0].start - pad):min(land.shape[0], sl0[0].stop + pad), max(0, sl0[1].start - pad):min(land.shape[1], sl0[1].stop + pad)]

touched = set(np.unique(ids_new[(PB > 0) | (ids_new != ids0)]).tolist())
fix_log = dict(pieces_joined=0, tiny_merged=0, splits=0, x_fixed=0)
# 1. one body per province (4-connected): a cut-off piece joins the province of its own state it touches most
OBJP = ndi.find_objects(ids_new)
for pid in sorted(touched):
    if pid <= 0 or pid > len(OBJP) or OBJP[pid - 1] is None: continue
    sl = win_of(OBJP[pid - 1]); w = ids_new[sl]; m = w == pid
    lab_, n_ = ndi.label(m, st4)
    if n_ <= 1: continue
    sz = ndi.sum(m, lab_, range(1, n_ + 1)); keep = int(np.argmax(sz)) + 1
    for j in range(1, n_ + 1):
        if j == keep: continue
        pc = lab_ == j; to = touch_most(w, K[sl], pc, pid)
        if to is not None: w[pc] = to; fix_log['pieces_joined'] += 1
# 2. no land province of 8 px or fewer: it joins the province of its own state it touches most, and the largest province of that
#    state splits in two under the freed id, so the count and the ids stay whole
OBJP = ndi.find_objects(ids_new)
areaP = np.bincount(ids_new.ravel(), minlength=len(OBJP) + 1)
for pid in sorted(touched):
    if pid in SEA_IDS or pid <= 0 or pid >= len(areaP) or not (0 < areaP[pid] <= 8): continue
    sl = win_of(OBJP[pid - 1]); w = ids_new[sl]; m = w == pid
    to = touch_most(w, K[sl], m, pid)
    if to is None: continue
    kkey = int(K[sl][m][0]); w[m] = to; areaP[to] += areaP[pid]; areaP[pid] = 0; fix_log['tiny_merged'] += 1
    # the largest province of the same state
    same = np.unique(ids_new[K == kkey]) if kkey > 0 else np.array([to])
    big = int(same[np.argmax(areaP[same])])
    mb = ids_new == big; pts = np.argwhere(mb); c2 = lloyd(pts.astype(np.float32), 2)
    half = ((pts - c2[0]) ** 2).sum(1) > ((pts - c2[1]) ** 2).sum(1)
    ids_new[pts[half, 0], pts[half, 1]] = pid; areaP[pid] = int(half.sum()); areaP[big] -= int(half.sum()); fix_log['splits'] += 1
# 3. no four provinces at one pixel corner, the east-west seam included (column W-1 meets column 0): one pixel of the block takes the
#    id of a block neighbour of the same state (or sea); where none is of the same state, of the same kind (land or sea), and the
#    pixel's re-cut state follows its new province, so a province stays in one state
WMAP = ids_new.shape[1]
def x_points():
    a, b, c, d = ids_new[:-1, :-1], ids_new[:-1, 1:], ids_new[1:, :-1], ids_new[1:, 1:]
    X = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
    a, b, c, d = ids_new[:-1, -1], ids_new[:-1, 0], ids_new[1:, -1], ids_new[1:, 0]
    S = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
    return [(int(y), int(x)) for y, x in np.argwhere(X)] + [(int(y), WMAP - 1) for y in np.nonzero(S)[0]]
for _ in range(6):
    pts = x_points()
    if not pts: break
    for y, x in pts:
        x1 = (x + 1) % WMAP
        cells = (((y + 1, x1), ((y, x1), (y + 1, x))), ((y, x), ((y, x1), (y + 1, x))),
                 ((y, x1), ((y, x), (y + 1, x1))), ((y + 1, x), ((y, x), (y + 1, x1))))
        done = False
        for strict in (True, False):
            for (py, px), nbs in cells:
                for ny, nx in nbs:
                    if (K[py, px] == K[ny, nx]) if strict else ((K[py, px] == -1) == (K[ny, nx] == -1)):
                        ids_new[py, px] = ids_new[ny, nx]
                        if not strict and SB[ny, nx] > 0 and SB[py, px] > 0: SB[py, px] = SB[ny, nx]; K[py, px] = K[ny, nx]
                        done = True; break
                if done: break
            if done: break
        fix_log['x_fixed'] += int(done)
fix_log['x_left'] = len(x_points())
log('D2 provinces cleaned', json.dumps(fix_log))
free_states = sorted(s for s in st if s not in HELD_STATES and (own.get(s, 'wild') in {RKINV[k] for k in work_realms} or s in STRIP))
state_map, state_left = greedy_ids(SB, np.where(S0 >= 0, S0, 0), SB > 0, free_states, next_lab, max(st) + 1)
log('D ids', 'provinces left unused', len(prov_left), 'states left unused', len(state_left))

# ------------------------------------------------------------------ outputs and checks
states_out = {}
pinfo = {d['lab']: d for d in piece_info}
# rulings by point (WORK/point_rulings.json, [{realm, at: [x, y], states: n, answer}]): a realm placed on the re-cut states takes the
# state at the point and the n - 1 states of the same holder nearest it (Luminor against Halia, The Hell on Nazerun's west coast)
_pr = os.path.join(WORK, 'point_rulings.json')
point_rulings = []   # placed as seeds in the realm stage (stage A) since round 6; WB_SEEDS=0 brings back the old placement
if os.environ.get('WB_SEEDS', '1') == '0':
    point_rulings = json.load(open(os.path.join(REPO, 'tools/content/data/world/ownership_v2_point_rulings.json'), encoding='utf-8'))['rulings']   # the owner's
    point_rulings += json.load(open(_pr, encoding='utf-8')) if os.path.exists(_pr) else []    # a proposal's, for its pictures (WORK)
# the label adjacency of the re-cut states, so a realm placed by point grows as one body from its point
lab_nb = {}
for u_, v_ in ((SB[:, :-1], SB[:, 1:]), (SB[:-1, :], SB[1:, :])):
    mm = (u_ != v_) & (u_ > 0) & (v_ > 0)
    for a_, b_ in np.unique(np.stack([u_[mm], v_[mm]], 1), axis=0).tolist(): lab_nb.setdefault(a_, set()).add(b_); lab_nb.setdefault(b_, set()).add(a_)
point_labels = set()
for pr_ in point_rulings:
    x_, y_ = pr_['at']; l0 = int(SB[y_, x_])
    if l0 <= 0: log('point ruling off the work', pr_); continue
    _seeded_keys = {s['seed'] for s in seeds_log if s.get('placed')}
    if pinfo[l0]['realm'] in _seeded_keys:
        _cand = [l for l, d_ in pinfo.items() if d_['realm'] not in _seeded_keys and d_['realm'] != 'wild']
        _cm = ndi.center_of_mass(np.ones(SB.shape, np.int8), SB, _cand)
        l0 = _cand[int(np.argmin([(c_[0] - y_) ** 2 + (c_[1] - x_) ** 2 for c_ in _cm]))]
    host = pinfo[l0]['realm']
    same = [l for l, d in pinfo.items() if d['realm'] == host]
    cm = ndi.center_of_mass(np.ones(SB.shape, np.int8), SB, same)
    cmd = {l: cm[i] for i, l in enumerate(same)}; cy0, cx0 = cmd[l0]
    near = [l0]
    while len(near) < int(pr_.get('states', 1)):
        front = sorted({n for l in near for n in lab_nb.get(l, ()) if n in cmd and n not in near},
                       key=lambda n: (cmd[n][0] - cy0) ** 2 + (cmd[n][1] - cx0) ** 2)
        if not front: break
        near.append(front[0])
    for l in near: pinfo[l]['realm'] = pr_['realm']; point_labels.add(l)
    log('point ruling', pr_['realm'], 'takes', len(near), 'states from', host)
for nl, sid in state_map.items():
    m = SB == nl
    if not m.any(): continue
    provs = sorted(set(np.unique(ids_new[m]).tolist()))
    regs, rc = np.unique(P2R[np.clip(ids0[m], 0, MAXID - 1)], return_counts=True)
    states_out[sid] = dict(id=sid, holder=pinfo.get(nl, {}).get('realm'), provinces=provs, area=int(m.sum()), target=pinfo.get(nl, {}).get('target'),
                           region=int(regs[rc.argmax()]))
# neighbours' median check (answer 250): every new state against the median area of its neighbours
SN = np.zeros(land.shape, np.int32)
for nl, sid in state_map.items(): pass
lut_s = np.zeros(next_lab, np.int32)
for nl, sid in state_map.items(): lut_s[nl] = sid
SN[SB > 0] = lut_s[SB[SB > 0]]
pairs = set()
for u_, v_ in ((SN[:, :-1], SN[:, 1:]), (SN[:-1, :], SN[1:, :])):
    mm = (u_ != v_) & (u_ > 0) & (v_ > 0)
    pairs |= set(map(tuple, np.unique(np.stack([u_[mm], v_[mm]], 1), axis=0).tolist()))
nbrs = {}
for a_, b_ in pairs: nbrs.setdefault(a_, set()).add(b_); nbrs.setdefault(b_, set()).add(a_)

def holder_raster():
    """the holders over the map: the re-cut states, and the held and untouched states as they were"""
    lutH = np.zeros(int(SN.max()) + 1, np.int32)
    for sid, d in states_out.items(): lutH[sid] = RK.get(d['holder'], 0)
    HRx = np.where(land & (SB == 0), R0, 0).astype(np.int32)
    HRx[SN > 0] = lutH[SN[SN > 0]]
    return HRx

def window_of(sl0):
    pad = STRAIT + 3
    return np.s_[max(0, sl0[0].start - pad):min(land.shape[0], sl0[0].stop + pad), max(0, sl0[1].start - pad):min(land.shape[1], sl0[1].stop + pad)]

# answer 251 again, over the states: a point ruling or a tiny state's merge can still cut a realm's land on one landmass; each state of
# a cut-off piece goes to the holder it touches most (a point-ruled state stays where the owner put it)
point_sids = {state_map[l] for l in point_labels if l in state_map}
state_repairs = []
PAREA = np.bincount(ids_new.ravel())
SLIVER_PX = int(os.environ.get('WB_SLIVER_PX', '300'))   # the largest cut-off piece the sliver step redraws pixel by pixel   # each province's pixels, so a province cut by a window is never moved in part
# PAREA follows every pixel the sliver step moves: a stale count made a whole province fail the whole-province test and the sliver
# step then took all its pixels (round 13: provinces 9934, 10986, 12949 and 12981 left with no pixels while their states listed them)
for _ in range(6):
    HR = holder_raster(); OBJH = ndi.find_objects(HR); changed = False
    for k in sorted(set(np.unique(HR).tolist()) - {0, RK.get('wild')}):
        if k > len(OBJH) or OBJH[k - 1] is None: continue
        sl = window_of(OBJH[k - 1])
        for pm, kind in realm_problems(HR, k, sl):
            if kind != 'same_land': continue
            for sid in sorted(set(int(v) for v in np.unique(SN[sl][pm])) - {0}):
                if sid in point_sids or sid not in states_out or states_out[sid]['holder'] != RKINV[k]: continue
                ms = SN[sl] == sid
                # a state joined across a strait (a tiny state's merge) can reach into the cut-off piece with a small part only; moving it
                # would move the realm's main body with it (round 7 lost Ashnuur, Gala and Kennhrim so): only a state mostly in the piece moves
                if int((ms & pm).sum()) * 2 < int(ms.sum()):
                    # its cut-off part goes instead, province by province, to the neighbouring state it touches most (round 12 left 148
                    # such pieces: Mirolon's strip west of Mohelin, Girdon's speck in Gunwyn); a province cut by the window stays
                    part = ms & pm
                    ring = ndi.binary_dilation(part, np.ones((3, 3))) & ~part & land[sl]
                    ns = SN[sl][ring]; ns = ns[(ns > 0) & (ns != sid)]
                    ns = np.array([v for v in ns.tolist() if v in states_out and states_out[v]['holder'] != RKINV[k] and v not in point_sids])
                    if not len(ns): continue
                    vv_, cc_ = np.unique(ns, return_counts=True)
                    tame_ = [(c2, v2) for v2, c2 in zip(vv_, cc_) if states_out[int(v2)]['holder'] != 'wild']
                    tsid = int(max(tame_)[1]) if tame_ else int(vv_[cc_.argmax()])
                    idw = ids_new[sl]; moved_ = []
                    for p in np.unique(idw[part]).tolist():
                        pm_ = idw == p
                        # a whole province only, cut by no window, and mostly in the piece (a province can straddle the cut: Mirolon's 11404)
                        if int(pm_.sum()) != int(PAREA[p]) or int((pm_ & part).sum()) * 10 < 6 * int(pm_.sum()): continue
                        SN[sl][pm_] = tsid; RA[sl][pm_] = RK.get(states_out[tsid]['holder'], 0)
                        states_out[sid]['provinces'].remove(p); states_out[tsid]['provinces'].append(p)
                        states_out[sid]['area'] -= int(pm_.sum()); states_out[tsid]['area'] += int(pm_.sum()); moved_.append(p)
                    # a small sliver still left (part of a province that straddles the cut, under SLIVER_PX) goes pixel by pixel to the
                    # nearest province of another realm, so no realm keeps a scrap cut off by a border on its own land (the lead, 29 Nov)
                    rest_ = part & (SN[sl] == sid)
                    # a province whose every pixel lies in the sliver is never redrawn away: it keeps its pixels and its state
                    if rest_.any():
                        rp_, rc_ = np.unique(idw[rest_], return_counts=True)
                        for p_, c_ in zip(rp_.tolist(), rc_.tolist()):
                            if c_ >= int(PAREA[p_]): rest_ &= idw != p_
                    sliver_ = 0
                    if rest_.any() and int(pm.sum()) <= SLIVER_PX:
                        other_ = (SN[sl] > 0) & (RA[sl] != k) & land[sl] & ~rest_
                        if other_.any():
                            _, (iy_, ix_) = ndi.distance_transform_edt(~other_, return_indices=True)
                            ry_, rx_ = np.nonzero(rest_)
                            old_ = idw[ry_, rx_].copy(); new_ = idw[iy_[ry_, rx_], ix_[ry_, rx_]]
                            np.subtract.at(PAREA, old_, 1); np.add.at(PAREA, new_, 1)
                            ids_new[sl][ry_, rx_] = new_
                            tgt_s = SN[sl][iy_[ry_, rx_], ix_[ry_, rx_]]
                            SN[sl][ry_, rx_] = tgt_s; RA[sl][ry_, rx_] = RA[sl][iy_[ry_, rx_], ix_[ry_, rx_]]
                            for s2, n2 in zip(*np.unique(tgt_s, return_counts=True)):
                                states_out[int(s2)]['area'] += int(n2)
                            states_out[sid]['area'] -= int(len(ry_)); sliver_ = int(len(ry_))
                    if moved_ or sliver_:
                        changed = True
                        state_repairs.append(dict(state=sid, realm=RKINV[k], provinces=moved_, sliver_px=sliver_, to_state=tsid, to=states_out[tsid]['holder']))
                    continue
                ring = ndi.binary_dilation(ms, np.ones((3, 3))) & ~ms & land[sl]
                hs = HR[sl][ring]; hs = hs[(hs != k) & (hs > 0)]
                if not len(hs): continue
                v, c = np.unique(hs, return_counts=True)
                tame = [(cc, vv) for vv, cc in zip(v, c) if vv != RK.get('wild')]
                to = int(max(tame)[1]) if tame else int(v[c.argmax()])
                states_out[sid]['holder'] = RKINV[to]; RA[sl][ms] = to; changed = True
                state_repairs.append(dict(state=sid, realm=RKINV[k], to=RKINV[to]))
    if not changed: break
log('states moved to join their realm to one body', len(state_repairs))
# the sliver step redraws pixels after the province clean-up (step 3 above), so four provinces can meet at one corner again (round 13:
# three): one pixel of the block takes the id of a block neighbour in the same state (land with land, sea with sea), never a
# province's last pixel; a corner with no such neighbour is counted
x_after = dict(fixed=0, left=0)
for _ in range(6):
    pts = x_points()
    if not pts: break
    for y, x in pts:
        x1 = (x + 1) % WMAP
        cells = (((y + 1, x1), ((y, x1), (y + 1, x))), ((y, x), ((y, x1), (y + 1, x))),
                 ((y, x1), ((y, x), (y + 1, x1))), ((y + 1, x), ((y, x), (y + 1, x1))))
        done = False
        for (py, px), nbs in cells:
            if PAREA[ids_new[py, px]] <= 1: continue
            for ny, nx in nbs:
                if SN[py, px] == SN[ny, nx] and land[py, px] == land[ny, nx]:
                    PAREA[ids_new[py, px]] -= 1; PAREA[ids_new[ny, nx]] += 1
                    ids_new[py, px] = ids_new[ny, nx]; done = True; break
            if done: break
        x_after['fixed'] += int(done)
x_after['left'] = len(x_points())
log('corners after the state repairs', json.dumps(x_after))
# the last guard (the lead's hard check, 28 November 2026): a realm of today's holders or a placed seed that holds no state now takes one
# back: the state over most of its land at the end of the realm stage (else before the size steps, else today's), or the state at its
# seed; never a point-ruled state, and never a holder's last state, so the guard cannot lose another realm.
from collections import Counter as _Counter
_count = _Counter(d['holder'] for d in states_out.values())
# the guard takes a state only from a realm that keeps another: his map's label realms are realms (answers 268 and 404, "where are
# realms on my original map"), so a roster realm no longer takes a label realm's only state (round 13 lost Sondor, Cheko, Gildur and
# Sali so to Hol, Kapovordai, Floodskar and Sunweli); a stateless realm takes the nearest spare state instead
_spare = lambda h, taker: _count[h] > 1
_want = sorted(({RKINV[k] for k in work_realms if k in RKINV} | {s['seed'] for s in seeds_log if s.get('placed')}) - set(_count) - {'wild'})
realms_given_state = []
NEAR_GIVE = float(os.environ.get('WB_NEAR_GIVE', '150')); _scm = None
for r_ in _want:
    k_ = RK.get(r_)
    if k_ is None: realms_given_state.append(dict(realm=r_, state=None, why='no realm index')); continue
    cands = []
    for src in (RA_A, RA_before_sizes, R0):
        mm = (src == k_) & (SN > 0)
        if mm.any():
            v_, c_ = np.unique(SN[mm], return_counts=True); cands = sorted(zip(c_.tolist(), v_.tolist()), reverse=True); break
    if not cands:
        s_ = next((s for s in seeds_log if s.get('seed') == r_ and s.get('placed')), None)
        if s_ and SN[s_['at'][1], s_['at'][0]] > 0: cands = [(0, int(SN[s_['at'][1], s_['at'][0]]))]
    cands = [(cc, vv) for cc, vv in cands if vv in states_out and vv not in point_sids and _spare(states_out[vv]['holder'], r_)]
    if not cands:
        # its land lies only in states whose holders have no other (a seed on another label's spot: Elvini and Sulestie on Via's, round
        # 8): the nearest state on the same landmass of a holder that keeps another, within NEAR_GIVE px of its seed or its land
        if _scm is None:
            _sids = sorted(states_out); _cm = ndi.center_of_mass(np.ones(SN.shape, np.int8), SN, _sids)
            _scm = {s: (int(round(c_[0])), int(round(c_[1]))) for s, c_ in zip(_sids, _cm)}
            _objs = ndi.find_objects(SN); _slm = {}
            for s in _sids:   # each state's landmass, from one of its pixels
                if s <= len(_objs) and _objs[s - 1] is not None:
                    o_ = _objs[s - 1]; yy_o, xx_o = np.nonzero(SN[o_] == s)
                    if len(yy_o): _slm[s] = int(LANDMASS0[o_[0].start + yy_o[0], o_[1].start + xx_o[0]])
        s_ = next((s for s in seeds_log if s.get('seed') == r_ and s.get('placed')), None)
        pt = None
        if s_: pt = (s_['at'][1], s_['at'][0])
        else:
            for src in (RA_A, RA_before_sizes, R0):
                yy_l, xx_l = np.nonzero((src == k_) & land)
                if len(yy_l): pt = (int(yy_l.mean()), int(xx_l.mean())); break
        if pt is not None:
            lm = LANDMASS0[pt]
            near_ = sorted((math.hypot(cy_ - pt[0], cx_ - pt[1]), s) for s, (cy_, cx_) in _scm.items()
                           if s not in point_sids and _spare(states_out[s]['holder'], r_) and math.hypot(cy_ - pt[0], cx_ - pt[1]) <= NEAR_GIVE
                           and (lm == 0 or _slm.get(s) == lm))
            if not near_:
                # an isle realm whose own isles went to one-state realms (Ihuj, round 9): the nearest such state across the water
                near_ = sorted((math.hypot(cy_ - pt[0], cx_ - pt[1]), s) for s, (cy_, cx_) in _scm.items()
                               if s not in point_sids and _spare(states_out[s]['holder'], r_) and math.hypot(cy_ - pt[0], cx_ - pt[1]) <= NEAR_GIVE)
            if near_: cands = [(0, near_[0][1])]
    if not cands: realms_given_state.append(dict(realm=r_, state=None, why='no state free to give')); continue
    px_, sid = cands[0]; old = states_out[sid]['holder']
    states_out[sid]['holder'] = r_; _count[old] -= 1; _count[r_] += 1
    RA[SN == sid] = k_
    realms_given_state.append(dict(realm=r_, state=sid, taken_from=old, own_px=px_))
log('realms given a state by the last guard', len(realms_given_state), [(g['realm'], g['state']) for g in realms_given_state][:20])
FACTOR = float(os.environ.get('WB_SIZE_FACTOR', '2.5'))
odd = []
for sid, d in states_out.items():
    nb = [states_out[n]['area'] for n in nbrs.get(sid, ()) if n in states_out]
    if not nb: continue
    med = float(np.median(nb)); r = d['area'] / med if med else 0
    if (r > FACTOR or r < 1 / FACTOR) and d['holder'] != 'wild':
        odd.append(dict(state=sid, holder=d['holder'], area=d['area'], neighbour_median=round(med), ratio=round(r, 2)))
# answer 251: every realm one body, its own isles across a short strait aside (over the re-cut states)
# the holders over the map: the re-cut states, and the held and untouched states as they were
HR = holder_raster()
OBJH = ndi.find_objects(HR)
in_pieces = []
for k in sorted(set(np.unique(HR).tolist()) - {0, RK.get('wild')}):
    if k > len(OBJH) or OBJH[k - 1] is None: continue
    s0 = OBJH[k - 1]; pad = STRAIT + 3
    sl = np.s_[max(0, s0[0].start - pad):min(land.shape[0], s0[0].stop + pad), max(0, s0[1].start - pad):min(land.shape[1], s0[1].stop + pad)]
    probs = realm_problems(HR, k, sl)
    if probs:
        bad = []
        for pm, kind in probs:
            ys, xs = np.nonzero(pm)
            bad.append(dict(kind=kind, px=int(pm.sum()), at=[int(xs.mean() + sl[1].start), int(ys.mean() + sl[0].start)],
                            states=sorted(set(int(v) for v in np.unique(SN[sl][pm]) if v > 0))))
        in_pieces.append(dict(realm=RKINV[k], pieces=bad))
sizes = np.array([d['area'] for d in states_out.values()])
# no realm of today's holders or of the placed seeds may end with no land (Gelon and Gerelon, round 5)
_held_now = {d['holder'] for d in states_out.values()} | {RKINV[k] for k in np.unique(HR).tolist() if k in RKINV}
_landless = sorted(({RKINV[k] for k in work_realms if k in RKINV} | {s['seed'] for s in seeds_log if s.get('placed')}) - _held_now - {'wild'})
# the hard check covers the roster (roster v2's realms, labelled and cut realms included); a label candidate the owner has not passed
# yet that finds no land, because its seed lies on another label's spot (Elvini and Sulestie on Via's, Sono on Sunny's: round 9), is
# listed for his ruling instead (labels_unplaced)
_roster_keys = {r['key'] for r in json.load(open(os.path.join(REPO, 'docs/world/roster/roster_v2.json'), encoding='utf-8'))['realms']}
realms_lost = [k for k in _landless if k in _roster_keys]
labels_unplaced = [dict(realm=k, at=next((s['at'] for s in seeds_log if s.get('seed') == k), None)) for k in _landless if k not in _roster_keys]
log('realms with no land at the end', len(realms_lost), realms_lost[:20], 'label candidates with no land', [x['realm'] for x in labels_unplaced])
checks = dict(states=len(states_out), realms_lost=realms_lost, labels_unplaced=labels_unplaced, realms_restored=restored, realms_given_state=realms_given_state, realms_in_pieces=in_pieces, far_isles=far_isles, realms_drifting=drift, detached_pieces=detached,
              tiny_states_joined=tiny_merged, tiny_states_left=tiny_left, state_repairs=state_repairs, seeds=seeds_log, resized=resized, balance_left=balance_left, holds=holds_log, small_realms_grown=grown, size_outliers=odd,
              size_quantiles={q: int(np.percentile(sizes, q)) for q in (5, 10, 25, 50, 75, 90, 95)} if len(sizes) else {},
              provinces_left_unused=len(prov_left), states_left_unused=state_left, corners_after_repairs=x_after)
np.save(os.path.join(OUT, 'ids_new.npy'), ids_new)
np.save(os.path.join(OUT, 'realms_new.npy'), RA.astype(np.int32))
json.dump(dict(realm_keys=RKINV, states=list(states_out.values())), open(os.path.join(OUT, 'states.json'), 'w', encoding='utf-8'), default=int)
checks['fill'] = {k_: v_ for k_, v_ in fill_log.items() if k_ != 'off'}; checks['trim'] = trim_log
json.dump(checks, open(os.path.join(OUT, 'checks.json'), 'w', encoding='utf-8'), indent=1, default=int)
log('done', json.dumps({k: (v if not isinstance(v, list) else len(v)) for k, v in checks.items()}, default=int))
# the hard check (the lead, 28 November 2026): no realm of the roster ends a round with no land. The round fails, and recut_files.py
# must not run on it.
if realms_lost:
    log('FAILED: realms with no land at the end of the round', realms_lost)
    sys.exit(2)

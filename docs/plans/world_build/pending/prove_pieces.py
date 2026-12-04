"""Offline proof of the re-cut's cut-off-provinces repair (world_recut.py, the state repairs before the last guard) on a finished round's
output (WORK/recut: ids_new.npy, states.json): count the realms' same-landmass pieces before and after the repair, and check that no
province is split, no state loses all its provinces and no realm loses all its land. The repair code is the round's own, copied here.
    python -B prove_pieces.py      (from docs/plans/world_build/scripts, with WB_WORK set)"""
import os, sys, json, collections
import numpy as np
from scipy import ndimage as ndi
sys.path.insert(0, os.getcwd())
from wb_common import WORK, definitions

R = os.path.join(WORK, 'recut')
ids_new = np.load(os.path.join(R, 'ids_new.npy'))
doc = json.load(open(os.path.join(R, 'states.json'), encoding='utf-8'))
defs = {d['id']: d for d in definitions()}
land_ids = np.array([i for i, d in defs.items() if d['type'] == 'land'])
land = np.isin(ids_new, land_ids) | (ids_new > max(defs))
states_out = {s['id']: dict(s, provinces=list(s['provinces'])) for s in doc['states']}
holders = sorted({s['holder'] for s in states_out.values() if s['holder']})
RK = {h: i + 1 for i, h in enumerate(holders)}; RKINV = {i: h for h, i in RK.items()}
lut = np.zeros(int(ids_new.max()) + 1, np.int32)
for sid, s in states_out.items():
    for p in s['provinces']: lut[p] = sid
SN = np.where(land, lut[ids_new], 0)
STRAIT = 30
LANDMASS = ndi.label(land, structure=np.ones((3, 3)))[0]
point_sids = set()

def holder_raster():
    lutH = np.zeros(int(SN.max()) + 1, np.int32)
    for sid, d in states_out.items(): lutH[sid] = RK.get(d['holder'], 0)
    return np.where(SN > 0, lutH[SN], 0).astype(np.int32)

def window_of(sl0):
    pad = STRAIT + 3
    return np.s_[max(0, sl0[0].start - pad):min(land.shape[0], sl0[0].stop + pad), max(0, sl0[1].start - pad):min(land.shape[1], sl0[1].stop + pad)]

def realm_problems(RX, k, sl):
    m = RX[sl] == k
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
    return out

def count_pieces():
    HR = holder_raster(); OBJH = ndi.find_objects(HR); n = 0; px = 0; worst = []
    for k in sorted(set(np.unique(HR).tolist()) - {0, RK.get('wild')}):
        if k > len(OBJH) or OBJH[k - 1] is None: continue
        sl = window_of(OBJH[k - 1])
        for pm, kind in realm_problems(HR, k, sl):
            n += 1; px += int(pm.sum()); ys_, xs_ = np.nonzero(pm); sids_ = sorted(set(int(v) for v in np.unique(SN[sl][pm]) if v > 0)); worst.append((int(pm.sum()), RKINV[k], int(xs_.mean() + sl[1].start), int(ys_.mean() + sl[0].start), sids_[:4], [len(states_out[x]['provinces']) for x in sids_[:4]], [int((SN[sl][pm] == x).sum() * 2 >= (SN == x).sum()) for x in sids_[:4]]))
    return n, px, sorted(worst, reverse=True)[:10]

before = count_pieces()
RA = holder_raster().copy()
# ---- the repair, as world_recut.py has it
state_repairs = []
PAREA = np.bincount(ids_new.ravel())
SLIVER_PX = int(os.environ.get('WB_SLIVER_PX', '300'))   # the largest cut-off piece the sliver step redraws pixel by pixel
for _ in range(4):
    HR = holder_raster(); OBJH = ndi.find_objects(HR); changed = False
    for k in sorted(set(np.unique(HR).tolist()) - {0, RK.get('wild')}):
        if k > len(OBJH) or OBJH[k - 1] is None: continue
        sl = window_of(OBJH[k - 1])
        for pm, kind in realm_problems(HR, k, sl):
            if kind != 'same_land': continue
            for sid in sorted(set(int(v) for v in np.unique(SN[sl][pm])) - {0}):
                if sid in point_sids or sid not in states_out or states_out[sid]['holder'] != RKINV[k]: continue
                ms = SN[sl] == sid
                if int((ms & pm).sum()) * 2 < int(ms.sum()):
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
                    sliver_ = 0
                    if rest_.any() and int(pm.sum()) <= SLIVER_PX:
                        other_ = (SN[sl] > 0) & (RA[sl] != k) & land[sl] & ~rest_
                        if other_.any():
                            _, (iy_, ix_) = ndi.distance_transform_edt(~other_, return_indices=True)
                            ry_, rx_ = np.nonzero(rest_)
                            ids_new[sl][ry_, rx_] = idw[iy_[ry_, rx_], ix_[ry_, rx_]]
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
after = count_pieces()
moved_provinces = sum(len(r.get('provinces', [])) for r in state_repairs)
empty_states = [sid for sid, s in states_out.items() if not s['provinces']]
lost = sorted(set(holders) - {s['holder'] for s in states_out.values()})
# every province still in exactly one state
seen = collections.Counter(p for s in states_out.values() for p in s['provinces'])
dup = [p for p, c in seen.items() if c > 1]
print(json.dumps(dict(pieces_before=before[:2], pieces_after=after[:2], worst_before=before[2], worst_after=after[2],
                      repairs=len(state_repairs), whole_states_moved=sum(1 for r in state_repairs if 'provinces' not in r),
                      provinces_moved=moved_provinces, states_left_empty=len(empty_states), realms_lost=lost, provinces_in_two_states=len(dup)), indent=1))

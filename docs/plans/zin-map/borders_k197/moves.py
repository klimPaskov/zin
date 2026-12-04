"""K197: the owner changes of ring.py as Agent Tools moves. python moves.py MAPDIR RING.json OUT.json
Each province that changes realm moves into the neighbouring state of its new realm (one in its own strategic region when there
is one, since a move into another region can split a region) with which it shares the longest border on
the redrawn provinces (MAPDIR/provinces.bmp), in the same form as write 4's calls (move_state_provinces, the province's
buildings, victory points, ports, supply, railways and positions following it, the state's values and ownership kept where
they are). Provinces bound for one state from one state go in one move. A state whose every province goes to one realm changes owner
whole instead (update_state: owner, controller and core), since the tool refuses a move that empties a state. A province with
no neighbouring state of its new realm is listed."""
import csv, json, os, re, sys
from collections import defaultdict
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR, RING, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
BOX = (0, 0, 5120, 2560)                               # the whole map: gives elsewhere move too
DIST = {"stateValues": "retain-in-current-states", "ownership": "retain-in-current-states", "provinceBuildings": "follow-province",
        "victoryPoints": "follow-province", "ports": "follow-province", "supplyNodes": "follow-province", "railways": "follow-province",
        "positions": "follow-province", "strategicRegion": "move-to-target-region"}
x0, y0, x1, y1 = BOX
im = np.asarray(Image.open(os.path.join(MAPDIR, 'provinces.bmp')).convert('RGB'))[y0:y1, x0:x1].astype(np.uint32)
key = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
cid = {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0])
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
state, sowner, sprov = {}, {}, defaultdict(set)
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read()
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1)); o = re.search(r'\bowner\s*=\s*(\w+)', t); sowner[sid] = o.group(1) if o else None
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): state[int(p)] = sid; sprov[sid].add(int(p))
changes = {int(p): v for p, v in json.load(open(RING, encoding='utf-8'))['changes'].items()}
preg = {}                                              # strategic regions: a move into another region can split one (a crash)
for f in os.listdir(os.path.join(ROOT, 'map', 'strategicregions')):
    t = open(os.path.join(ROOT, 'map', 'strategicregions', f), encoding='utf-8-sig', errors='replace').read()
    m_ = re.search(r'\bid\s*=\s*(\d+)', t); pm = re.search(r'provinces\s*=\s*\{([^}]*)\}', t)
    if m_ and pm:
        for q in pm.group(1).split(): preg[int(q)] = int(m_.group(1))
sreg = {sid: max({preg.get(q) for q in ps} - {None}, key=lambda r: sum(1 for q in ps if preg.get(q) == r)) for sid, ps in sprov.items() if ps and {preg.get(q) for q in ps} - {None}}
edges = defaultdict(int)                               # shared edge length of every pair that touches a changed province
chg = np.array(sorted(changes))
for A, B in ((ids[:, 1:], ids[:, :-1]), (ids[1:, :], ids[:-1, :])):
    m = (A != B) & (np.isin(A, chg) | np.isin(B, chg))
    lo, hi = np.minimum(A[m], B[m]).astype(np.int64), np.maximum(A[m], B[m]).astype(np.int64)
    u, c = np.unique(lo * 100000 + hi, return_counts=True)
    for k, n in zip(u.tolist(), c.tolist()): edges[(k // 100000, k % 100000)] += n
moving = set(changes)
target, homeless = {}, []
# provinces whose only neighbours of the new realm are other movers take their state after those are placed
for _ in range(5):
    for p, (old, new) in changes.items():
        if p in target: continue
        nb = defaultdict(int)
        for (a, b), n in edges.items():
            if p in (a, b):
                q = b if a == p else a
                sq = target.get(q) if q in moving else state.get(q)
                if sq is not None and sowner.get(sq) == new: nb[sq] += n
        same = {sq: n for sq, n in nb.items() if sreg.get(sq) == preg.get(p)}   # a state in the province's own strategic region first
        if same: nb = same
        if nb: target[p] = max(nb, key=nb.get)
homeless = sorted(p for p in changes if p not in target)
# a state whose every province goes to one realm changes owner whole (the tool refuses a move that empties a state:
# MAP_STATE_WOULD_BE_EMPTY): update_state with the new owner as owner, controller and only core
whole = {}
for sid in {state[p] for p in target}:
    if sprov[sid] <= set(target) and len({changes[p][1] for p in sprov[sid]}) == 1: whole[sid] = changes[next(iter(sprov[sid]))][1]
emptied = sorted(s for s in {state[p] for p in target} if sprov[s] <= set(target) and s not in whole)
groups = defaultdict(list)
for p, t in target.items():
    if state[p] not in whole: groups[(state[p], t)].append(p)
ops = [dict(id=f'k197_owner_{sid}', kind='update_state', stateId=sid, changes=dict(owner=tag, controller=tag, cores=[tag])) for sid, tag in sorted(whole.items())]
ops += [dict(id=f'k197_move_{s}_{t}', kind='move_state_provinces', sourceStateId=s, targetStateId=t, provinceIds=sorted(ps), distribution=DIST)
        for (s, t), ps in sorted(groups.items())]
json.dump(dict(tool='hoi4.map_rewrite', arguments=dict(workspaceId='zin', preview=True, operations=ops)), open(OUT, 'w', encoding='utf-8'), indent=1)
print(len(whole), 'whole states change owner;', len(ops) - len(whole), 'moves; states left empty', emptied, '; no state of the new realm beside', homeless)
for o in ops:
    if o['kind'] == 'update_state': print('state', o['stateId'], sowner[o['stateId']], '->', o['changes']['owner'], sorted(sprov[o['stateId']]))
    else: print(o['sourceStateId'], sowner[o['sourceStateId']], '->', o['targetStateId'], sowner[o['targetStateId']], o['provinceIds'])

"""K197, the rest of the worst twenty: which provinces make each thin arm, and what would cure it. python arms_plan.py -> arms_plan.json
For each arm of report.json named in ARMS (realm, its neighbour): the realm's land in a box of BOX_R px about the arm, opened
with the diagnosis' disk (radius ARM_R; the map wraps east to west, so the box is taken across the seam), the thin piece at
the arm, and every province of the realm with at least SHARE of its area in that piece. The cure proposed:
  give:  the arm's provinces go to the neighbour, when none holds a victory point, none is the realm's capital state's only
         link, and the realm stays one piece on the province graph without them;
  recut: otherwise the arm is widened by a pixel re-cut (naturalize.py --against the neighbour --presmooth), which rounds it
         without moving a province, and its width after is measured by the same opening.
Nothing is written but arms_plan.json; ownership changes become write-time moves like the ring's."""
import csv, json, os, re
from collections import defaultdict
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
ARMS = [('LIO', 'PLO'), ('STA', 'MIE'), ('LER', 'FOT'), ('OST', 'STA'), ('STA', 'OST'), ('KON', 'KAU'), ('CRG', 'MRW'), ('MRW', 'CRG'), ('PLO', 'STA'), ('VID', 'GHH')]
ARM_R, BOX_R, SHARE = 4, 90, 0.4
rep_d = json.load(open(os.path.join(HERE, 'report.json')))
im = np.asarray(Image.open(os.path.join(ROOT, 'map', 'provinces.bmp')).convert('RGB')).astype(np.uint32)
H, W = im.shape[:2]
key = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
del im
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid), np.uint32); vs = np.array([cid[k] for k in sorted(cid)], np.int32)
own, state, vps, caps, sprov = {}, {}, set(), {}, defaultdict(set)
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None; state[int(p)] = sid; sprov[sid].add(int(p))
    vps |= {int(v) for v in re.findall(r'victory_points\s*=\s*\{\s*(\d+)', t)}
for f in os.listdir(os.path.join(ROOT, 'history', 'countries')):
    m = re.search(r'\bcapital\s*=\s*(\d+)', open(os.path.join(ROOT, 'history', 'countries', f), encoding='utf-8-sig', errors='replace').read())
    if m: caps[f[:3]] = int(m.group(1))
yy, xx = np.ogrid[-ARM_R:ARM_R + 1, -ARM_R:ARM_R + 1]
disk = xx * xx + yy * yy <= ARM_R * ARM_R
out = []
for tag, beside in ARMS:
    for arm in [a for a in rep_d['arms'].get(tag, []) if a['beside'] == beside]:
        cx, cy = arm['at']
        xs = np.arange(cx - BOX_R, cx + BOX_R) % W; y0, y1 = max(0, cy - BOX_R), min(H, cy + BOX_R)
        sub = vs[np.clip(np.searchsorted(ks, key[y0:y1][:, xs].ravel()), 0, len(vs) - 1)].reshape(y1 - y0, len(xs))
        m = np.vectorize(lambda p: own.get(int(p)) == tag and ptype.get(int(p)) == 'land')(sub)
        thin = m & ~ndimage.binary_opening(m, structure=disk)
        lb, n = ndimage.label(thin)
        if not n: out.append(dict(realm=tag, beside=beside, at=arm['at'], area_px=arm['area_px'], note='no thin piece with the seam taken across: an artefact of the map edge in the diagnosis')); continue
        k = lb[BOX_R if cy - BOX_R >= 0 else cy, BOX_R] or int(np.argmax(ndimage.sum(thin, lb, range(1, n + 1)))) + 1
        piece = lb == k
        provs = []
        for p in np.unique(sub[piece]):
            p = int(p); a_all = int((sub == p).sum()); a_in = int((piece & (sub == p)).sum())
            if a_in / max(1, a_all) >= SHARE: provs.append(dict(province=p, state=state.get(p), area=a_all, in_arm=a_in, vp=p in vps))
        # can the realm give them away? no victory point, the capital state not emptied, and the realm stays one piece
        P = {d['province'] for d in provs}
        edges = defaultdict(set)
        for A, B in ((sub[:, 1:], sub[:, :-1]), (sub[1:, :], sub[:-1, :])):
            mm = A != B
            for a, b in set(zip(A[mm].tolist(), B[mm].tolist())): edges[a].add(b); edges[b].add(a)
        rest = {p for p in np.unique(sub).tolist() if own.get(p) == tag} - P
        seen, stack = set(), [next(iter(rest))] if rest else []
        while stack:
            q = stack.pop()
            if q in seen: continue
            seen.add(q); stack += [r for r in edges[q] if r in rest and r not in seen]
        one_piece = seen == rest
        touches_beside = any(own.get(r) == beside for p in P for r in edges[p])
        cap_ok = caps.get(tag) not in {d['state'] for d in provs} or not (sprov[caps.get(tag)] <= P)
        give = bool(provs) and not any(d['vp'] for d in provs) and one_piece and touches_beside and cap_ok
        out.append(dict(realm=tag, beside=beside, at=arm['at'], area_px=arm['area_px'], provinces=provs, cure='give' if give else 'recut',
                        why=dict(victory_point=any(d['vp'] for d in provs), realm_stays_one_piece=one_piece, touches_neighbour=touches_beside, capital_ok=cap_ok),
                        seam=bool(cx + BOX_R > W or cx - BOX_R < 0)))
json.dump(out, open(os.path.join(HERE, 'arms_plan.json'), 'w'), indent=1)
for o in out: print(o['realm'], '->', o['beside'], o['at'], o['area_px'], o.get('cure', o.get('note')), [(d['province'], d['state'], d['area'], d['in_arm'], 'VP' if d['vp'] else '') for d in o.get('provinces', [])], o.get('why'), 'seam' if o.get('seam') else '')

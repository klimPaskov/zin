"""K197: Kingson's ring as the game has it. python kingson_ring.py -> prints, and writes kingson_ring.json beside this file.
For every realm touching Kingson (KIN): the shared border length in pixel edges, how much of it is impassable, and the
province pairs that are passable (the gate or gates); for every province of the box: owner, state, area and whether it is a
thin piece (its largest inscribed disk under ARM_R px). Lists the pieces of other realms that reach into Kingson's ring
(a province of realm X whose border with Kingson is more than INTO of its whole outline)."""
import csv, json, os, re
from collections import defaultdict
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
BOX = (3150, 1250, 3520, 1680)
ARM_R, INTO = 4.0, 0.45
x0, y0, x1, y1 = BOX
im = np.asarray(Image.open(os.path.join(ROOT, 'map', 'provinces.bmp')).convert('RGB'))[y0:y1, x0:x1].astype(np.uint32)
key = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
own, state = {}, {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None; state[int(p)] = sid
imp = set()
for r in csv.reader(open(os.path.join(ROOT, 'map', 'adjacencies.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 2 and r[0].isdigit() and r[1].isdigit() and r[2] == 'impassable': imp.add((min(int(r[0]), int(r[1])), max(int(r[0]), int(r[1]))))
edges = defaultdict(int)
for A, B in ((ids[:, 1:], ids[:, :-1]), (ids[1:, :], ids[:-1, :])):
    m = A != B
    for a, b in zip(A[m].ravel(), B[m].ravel()): edges[(min(int(a), int(b)), max(int(a), int(b)))] += 1
outline = defaultdict(int)
for (a, b), n in edges.items(): outline[a] += n; outline[b] += n
nb = defaultdict(lambda: dict(edges=0, impassable=0, passable_pairs=[]))
for (a, b), n in edges.items():
    oa, ob = own.get(a), own.get(b)
    if 'KIN' not in (oa, ob) or oa == ob or ptype.get(a) != 'land' or ptype.get(b) != 'land': continue
    other = ob if oa == 'KIN' else oa
    nb[other]['edges'] += n
    if (a, b) in imp: nb[other]['impassable'] += n
    else: nb[other]['passable_pairs'].append([a, b, n])
provs = []
for p in np.unique(ids):
    p = int(p)
    if ptype.get(p) != 'land': continue
    m = ids == p
    r = float(ndimage.distance_transform_edt(np.pad(m, 1)).max())
    with_kin = sum(n for (a, b), n in edges.items() if p in (a, b) and own.get(b if a == p else a) == 'KIN') if own.get(p) != 'KIN' else 0
    provs.append(dict(id=p, owner=own.get(p), state=state.get(p), area=int(m.sum()), inscribed_r=round(r, 1), thin=r < ARM_R,
                      share_with_kin=round(with_kin / max(1, outline[p]), 2), centre=[int(np.mean(np.nonzero(m)[1])) + x0, int(np.mean(np.nonzero(m)[0])) + y0]))
into = [p for p in provs if p['owner'] != 'KIN' and p['share_with_kin'] > INTO]
rep = dict(box=BOX, neighbours=dict(sorted(nb.items(), key=lambda kv: -kv[1]['edges'])), into_kingson=into,
           kin_states=sorted({p['state'] for p in provs if p['owner'] == 'KIN'}), thin=[p for p in provs if p['thin']])
json.dump(rep, open(os.path.join(HERE, 'kingson_ring.json'), 'w'), indent=1)
for k, v in rep['neighbours'].items(): print(k, v['edges'], 'impassable', v['impassable'], 'passable pairs', v['passable_pairs'][:8])
print('reaching into Kingson:', [(p['id'], p['owner'], p['state'], p['area'], p['share_with_kin'], p['centre']) for p in into])
print('Kingson states:', rep['kin_states'])
print('thin provinces:', [(p['id'], p['owner'], p['inscribed_r'], p['centre']) for p in rep['thin']])

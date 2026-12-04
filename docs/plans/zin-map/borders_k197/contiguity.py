"""K197: no new exclave anywhere. python contiguity.py MAPDIR OWNERS.json
On the province graph of the whole map (land provinces that share a pixel edge), each realm's pieces, on the map as it is and
on the redrawn one (MAPDIR/provinces.bmp with OWNERS.json laid over the state owners). A realm is allowed the pieces it had
before (overseas holdings, islands); a realm with more pieces after than before is a new exclave, and the script exits 1
naming it. Sea crossings are not counted as links, so an island holding is a piece both before and after."""
import csv, json, os, re, sys
from collections import defaultdict
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR, OWNF = sys.argv[1], sys.argv[2]
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid), np.uint32); vs = np.array([cid[k] for k in sorted(cid)], np.int32)


def pairs(path):
    im = np.asarray(Image.open(path).convert('RGB')).astype(np.uint32)
    k = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
    ids = vs[np.clip(np.searchsorted(ks, k.ravel()), 0, len(vs) - 1)].reshape(k.shape)
    out = set()
    for A, B in ((ids[:, 1:], ids[:, :-1]), (ids[1:, :], ids[:-1, :])):
        m = A != B
        u = np.unique(np.minimum(A[m], B[m]).astype(np.int64) * 100000 + np.maximum(A[m], B[m]))
        out |= {(int(x // 100000), int(x % 100000)) for x in u}
    return out


own = {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None
new = dict(own)
for p, t in json.load(open(OWNF, encoding='utf-8')).items(): new[int(p)] = t


def pieces(prs, o):
    adj = defaultdict(set)
    for a, b in prs:
        if ptype.get(a) == 'land' and ptype.get(b) == 'land' and o.get(a) and o.get(a) == o.get(b): adj[a].add(b); adj[b].add(a)
    seen, count = set(), defaultdict(int)
    for p, t in o.items():
        if not t or ptype.get(p) != 'land' or p in seen: continue
        count[t] += 1; stack = [p]
        while stack:
            q = stack.pop()
            if q in seen: continue
            seen.add(q); stack += [r for r in adj[q] if r not in seen]
    return count


before = pieces(pairs(os.path.join(ROOT, 'map', 'provinces.bmp')), own)
after = pieces(pairs(os.path.join(MAPDIR, 'provinces.bmp')), new)
worse = {t: (before.get(t, 0), n) for t, n in after.items() if n > before.get(t, 0)}
print(f'{len(after)} realms; pieces changed: {dict((t, (before.get(t, 0), n)) for t, n in after.items() if n != before.get(t, 0))}')
if worse: print('NEW EXCLAVES:', worse); sys.exit(1)
print('no new exclave')

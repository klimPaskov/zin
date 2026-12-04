"""Checks of write A's planned files before any write: python wa_check.py OUTDIR  (exit 1 on any failure)
- every province one 4-connected piece and none empty (all ids of definition.csv still drawn);
- every lake segment at least 60 px and not touching a sea province;
- railway steps (map/railways.txt) whose two provinces no longer touch, or that run through a lake province;
- supply nodes and victory points standing on a lake province;
- X crossings and exclaves run separately (xfix.py, contiguity.py)."""
import csv, json, os, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
OUT = sys.argv[1]
rep = json.load(open(os.path.join(OUT, 'wa_report.json')))
lakes = set(int(v) for v in rep['lake']['ids'].values())
im = np.asarray(Image.open(os.path.join(OUT, 'map', 'provinces.bmp')).convert('RGB')).astype(np.uint32)
key = (im[..., 0] << 16) | (im[..., 1] << 8) | im[..., 2]
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 4 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid), np.uint32); vs = np.array([cid[k] for k in sorted(cid)], np.int32)
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
fail = []
drawn = set(np.unique(ids).tolist())
empty = [p for p in ptype if p not in drawn and p != 0]
if empty: fail.append(f'provinces with no pixels: {empty[:10]}')
changed = set(int(p) for p in rep['changed_land']) | lakes
for p in sorted(changed):
    m = ids == p
    n = ndimage.label(m)[1]
    if n != 1: fail.append(f'province {p} in {n} pieces')
sea_ids = set(p for p, t in ptype.items() if t == 'sea')
pairs = set()
for A, B in ((ids[:, 1:], ids[:, :-1]), (ids[1:, :], ids[:-1, :])):
    m = A != B
    u = np.unique(np.minimum(A[m], B[m]).astype(np.int64) * 100000 + np.maximum(A[m], B[m]))
    pairs |= {(int(x // 100000), int(x % 100000)) for x in u}
for p in lakes:
    sz = int((ids == p).sum())
    if sz < 60: fail.append(f'lake {p} has {sz} px')
    touch = [q for a, b in pairs if p in (a, b) for q in (a, b) if q != p and q in sea_ids]
    if touch: fail.append(f'lake {p} touches sea provinces {touch[:5]}')
old_im = np.asarray(Image.open(os.path.join(ROOT, 'map', 'provinces.bmp')).convert('RGB')).astype(np.uint32)
okey = (old_im[..., 0] << 16) | (old_im[..., 1] << 8) | old_im[..., 2]
oids = vs[np.clip(np.searchsorted(ks, okey.ravel()), 0, len(vs) - 1)].reshape(okey.shape)
old_pairs = set()
for A, B in ((oids[:, 1:], oids[:, :-1]), (oids[1:, :], oids[:-1, :])):
    m = A != B
    u = np.unique(np.minimum(A[m], B[m]).astype(np.int64) * 100000 + np.maximum(A[m], B[m]))
    old_pairs |= {(int(x // 100000), int(x % 100000)) for x in u}
bad = []
for i, line in enumerate(open(os.path.join(ROOT, 'map', 'railways.txt'), encoding='utf-8')):
    n = [int(v) for v in line.split() if v.isdigit()]
    if len(n) < 4: continue
    path = n[2:]
    for a, b in zip(path, path[1:]):
        k = (min(a, b), max(a, b))
        if (a in lakes or b in lakes or k not in pairs) and k in old_pairs: bad.append((i, a, b))   # only steps this write breaks
if bad: fail.append(f'railway steps across the water or between provinces that no longer touch: {bad[:10]} ({len(bad)})')
sn = [int(l.split()[1]) for l in open(os.path.join(ROOT, 'map', 'supply_nodes.txt'), encoding='utf-8') if len(l.split()) > 1]
on = [p for p in sn if p in lakes]
if on: fail.append(f'supply nodes on lakes: {on}')
vps = set()
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if f[:1].isdigit():
        for m in re.finditer(r'victory_points\s*=\s*\{\s*(\d+)', open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read()): vps.add(int(m.group(1)))
if vps & lakes: fail.append(f'victory points on lakes: {sorted(vps & lakes)}')
print('lakes', sorted(lakes), 'changed land provinces', len(changed) - len(lakes))
print('FAIL' if fail else 'checks pass', *fail, sep='\n  ')
sys.exit(1 if fail else 0)

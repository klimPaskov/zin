"""K197: the Great Wall's impassable pairs round Kingson after a redraw. python wall_pairs.py MAPDIR OWNERS.json GATE_A,GATE_B OUT.csv
The Wall's hard border turns round Kingson (K176): every pair of neighbouring land provinces with Kingson (KIN) on exactly one side
and a Middle Lands realm on the other is impassable, except the Kunhrim gate's pair. The Magical Lands realms beside Kingson
(MAGIC) share open borders with it. Rows of adjacencies.csv that touch a province which is or was Kingson's are recomputed by
that rule; every other row is kept byte for byte, in order, and new rows go after the last Great Wall row. Neighbour pairs are
read from MAPDIR/provinces.bmp. Prints what changed."""
import csv, json, os, re, sys
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR, OWN, GATE, OUT = sys.argv[1], sys.argv[2], tuple(sorted(map(int, sys.argv[3].split(',')))), sys.argv[4]
MAGIC = {'LVF', 'RIX', 'BRR'}
BOX = (3100, 1200, 3600, 1720)
COMMENT = 'Great Wall of Aenor'
x0, y0, x1, y1 = BOX
im = np.asarray(Image.open(os.path.join(MAPDIR, 'provinces.bmp')).convert('RGB'))[y0:y1, x0:x1].astype(np.uint32)
key = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
cid, ptype = {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid)); vs = np.array([cid[k] for k in ks])
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
own = {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own[int(p)] = o.group(1) if o else None
new = dict(own)
for p, t in json.load(open(OWN, encoding='utf-8')).items(): new[int(p)] = t
touch = {p for p in set(own) | set(new) if own.get(p) == 'KIN' or new.get(p) == 'KIN'}
pairs = set()
for A, B in ((ids[:, 1:], ids[:, :-1]), (ids[1:, :], ids[:-1, :])):
    m = A != B; pairs |= set(zip(np.minimum(A, B)[m].tolist(), np.maximum(A, B)[m].tolist()))
want = set()
for a, b in pairs:
    if ptype.get(a) != 'land' or ptype.get(b) != 'land' or (a not in touch and b not in touch): continue
    ta, tb = new.get(a), new.get(b)
    if (ta == 'KIN') == (tb == 'KIN'): continue
    other = tb if ta == 'KIN' else ta
    if other and other not in MAGIC and (a, b) != GATE: want.add((a, b))
lines = open(os.path.join(ROOT, 'map', 'adjacencies.csv'), encoding='utf-8', newline='').read().split('\n')
out, have, removed, last_wall = [], set(), [], -1
for l in lines:
    f = l.split(';')
    if len(f) > 2 and f[0].isdigit() and f[1].isdigit() and f[2] == 'impassable':
        k = (min(int(f[0]), int(f[1])), max(int(f[0]), int(f[1])))
        if k[0] in touch or k[1] in touch:
            if k not in want: removed.append(k); continue
            have.add(k)
        out.append(l)
        if COMMENT in l: last_wall = len(out) - 1
    else: out.append(l)
added = sorted(want - have)
eol = '\r' if lines and lines[0].endswith('\r') else ''      # the file's own line ends (CRLF)
rows = [f'{a};{b};impassable;-1;-1;-1;-1;-1;;{COMMENT}{eol}' for a, b in added]
out = out[:last_wall + 1] + rows + out[last_wall + 1:]
open(OUT, 'w', encoding='utf-8', newline='').write('\n'.join(out))
print(f'removed {len(removed)} impassable rows, added {len(added)}; gate {GATE} open')
print('removed', removed); print('added', added)

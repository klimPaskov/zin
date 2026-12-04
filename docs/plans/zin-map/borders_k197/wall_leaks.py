"""K197: does a redraw open the Great Wall? python wall_leaks.py MAPDIR [--fix OUT.csv] [--box x0,y0,x1,y1]
A pixel re-cut can make two provinces touch that did not before. When the two lay on opposite sides of the Wall, that new
pair is a gap in the Wall unless it is impassable. A new pair counts as across the Wall when, on the map before the redraw,
the shortest path between its provinces over open (non-impassable) neighbour pairs is longer than HOPS steps: neighbours
on one side of the Wall are a few steps apart, and across it the way runs round through a gate.
Also lists impassable rows whose two provinces no longer touch. With --fix, writes MAPDIR/adjacencies.csv plus an impassable
row (comment Great Wall of Aenor) for every new pair across the Wall, and without the rows of pairs that no longer touch, to
OUT.csv."""
import csv, os, sys
from collections import defaultdict, deque
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR = sys.argv[1]
FIX = sys.argv[sys.argv.index('--fix') + 1] if '--fix' in sys.argv else None
BOX = tuple(map(int, sys.argv[sys.argv.index('--box') + 1].split(','))) if '--box' in sys.argv else (3050, 1000, 3700, 1920)
HOPS = 6
x0, y0, x1, y1 = BOX


def pairs_of(path):
    im = np.asarray(Image.open(path).convert('RGB'))[y0:y1, x0:x1].astype(np.uint32)
    k = (im[:, :, 0] << 16) | (im[:, :, 1] << 8) | im[:, :, 2]
    s = set()
    for A, B in ((k[:, 1:], k[:, :-1]), (k[1:, :], k[:-1, :])):
        m = A != B; s |= set(zip(np.minimum(A, B)[m].tolist(), np.maximum(A, B)[m].tolist()))
    return s


cid = {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0])
P0 = {tuple(sorted((cid[a], cid[b]))) for a, b in pairs_of(os.path.join(ROOT, 'map', 'provinces.bmp'))}
P1 = {tuple(sorted((cid[a], cid[b]))) for a, b in pairs_of(os.path.join(MAPDIR, 'provinces.bmp'))}
src = os.path.join(MAPDIR, 'adjacencies.csv') if os.path.exists(os.path.join(MAPDIR, 'adjacencies.csv')) else os.path.join(ROOT, 'map', 'adjacencies.csv')
imp0 = set()
for r in csv.reader(open(os.path.join(ROOT, 'map', 'adjacencies.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 2 and r[0].isdigit() and r[1].isdigit() and r[2] == 'impassable': imp0.add(tuple(sorted((int(r[0]), int(r[1])))))
imp1 = set()
for r in csv.reader(open(src, encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 2 and r[0].isdigit() and r[1].isdigit() and r[2] == 'impassable': imp1.add(tuple(sorted((int(r[0]), int(r[1])))))
open_adj = defaultdict(set)
for a, b in P0 - imp0: open_adj[a].add(b); open_adj[b].add(a)


def hops(a, b, limit=HOPS + 1):
    seen, q = {a: 0}, deque([a])
    while q:
        u = q.popleft()
        if seen[u] >= limit: continue
        for v in open_adj[u]:
            if v not in seen:
                seen[v] = seen[u] + 1
                if v == b: return seen[v]
                q.append(v)
    return limit + 1


new = sorted(P1 - P0)
across = [(a, b) for a, b in new if (a, b) not in imp1 and hops(a, b) > HOPS]
gone = sorted(p for p in imp1 if p not in P1 and p[0] in {q for pr in P0 for q in pr})
print(f'{len(new)} new neighbour pairs; {len(across)} across the Wall and open: {across}')
print(f'{len(gone)} impassable rows whose provinces no longer touch (in the box): {gone[:20]}')
if FIX:
    lines = open(src, encoding='utf-8', newline='').read().split('\n')
    eol = '\r' if lines and lines[0].endswith('\r') else ''
    goneset = set(gone); out, last = [], -1
    for l in lines:
        f = l.split(';')
        if len(f) > 2 and f[0].isdigit() and f[1].isdigit() and f[2] == 'impassable' and tuple(sorted((int(f[0]), int(f[1])))) in goneset: continue
        out.append(l)
        if 'Great Wall of Aenor' in l: last = len(out) - 1
    rows = [f'{a};{b};impassable;-1;-1;-1;-1;-1;;Great Wall of Aenor{eol}' for a, b in across]
    out = out[:last + 1] + rows + out[last + 1:]
    open(FIX, 'w', encoding='utf-8', newline='').write('\n'.join(out))
    print('wrote', FIX, f'(+{len(rows)} rows, -{len(gone)} rows)')

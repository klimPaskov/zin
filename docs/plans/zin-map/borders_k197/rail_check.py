"""K197: no railway step may run between two provinces an impassable row separates (the map tool's MAP_RAILWAY_CROSSES_IMPASSABLE:
"a railway cannot cross a wall except at a gate"). python rail_check.py MAPDIR -> lists such steps; exits 1 when there are
any that the map as it is does not have. Railways are read from the mod's map/railways.txt (a write of borders does not change
them), impassable rows from MAPDIR/adjacencies.csv and, for the baseline, the mod's own."""
import csv, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPDIR = sys.argv[1]


def impassable(path):
    s = set()
    for r in csv.reader(open(path, encoding='utf-8', errors='replace'), delimiter=';'):
        if len(r) > 2 and r[0].isdigit() and r[1].isdigit() and r[2] == 'impassable': s.add((min(int(r[0]), int(r[1])), max(int(r[0]), int(r[1]))))
    return s


steps = []
for i, line in enumerate(open(os.path.join(ROOT, 'map', 'railways.txt'), encoding='utf-8')):
    n = [int(v) for v in line.split() if v.lstrip('-').isdigit()]
    if len(n) < 4: continue
    for a, b in zip(n[2:], n[3:]): steps.append((i, min(a, b), max(a, b)))
base, new = impassable(os.path.join(ROOT, 'map', 'adjacencies.csv')), impassable(os.path.join(MAPDIR, 'adjacencies.csv'))
was = {(a, b) for _, a, b in steps if (a, b) in base}
cross = sorted({(i, a, b) for i, a, b in steps if (a, b) in new and (a, b) not in was})
print(f'{len(steps)} railway steps; {len(was)} cross an impassable row on the map as it is; {len(cross)} new: {cross[:10]}')
sys.exit(1 if cross else 0)

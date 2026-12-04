"""The review picture set of a roster v2 pass: the whole map (rel_full.jpg, half size) and one picture per land (rel_<land>.jpg, full size,
cropped to the land's realms with a margin), all drawn by roster_v2_relief_picture.py with the realms' names; rel_full_large.jpg is the whole map at full size.

    python tools/migrations/roster_v2_picture_set.py HOLDERS.json OUT_DIR [--only full,LAND,...]

HOLDERS.json is {"holder": [[state, realm], ...], "names": {realm: name}, "lands": {realm: land}} (names and lands for realms not yet in
the roster). A land's picture spans the states of its realms; a land that crosses the map's east-west seam is cropped to the larger side.
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MARGIN = 40
MAX_SIDE = 2400


def main():
    holders, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    doc = json.loads(holders.read_text(encoding='utf8'))
    roster = json.loads((ROOT / 'docs/world/roster/roster_v2.json').read_text(encoding='utf8'))
    land = {r['key']: r['land'] for r in roster['realms']}
    land.update(doc.get('lands', {}))
    terrain = json.loads((ROOT / 'tools/content/data/world/roster_v2_terrain.json').read_text(encoding='utf8'))
    pic = str(ROOT / 'tools/migrations/roster_v2_relief_picture.py')
    # --only full,east_lands redraws just those pictures (after a rename)
    only = set(sys.argv[sys.argv.index('--only') + 1].split(',')) if '--only' in sys.argv else None
    if only is None or 'full' in only:
        subprocess.run([sys.executable, pic, str(out / 'rel_full.jpg'), '--holders', str(holders), '--scale', '0.5'], check=True)
        # the whole map at full size, where every name reads (the lead's look at pass 13c)
        subprocess.run([sys.executable, pic, str(out / 'rel_full_large.jpg'), '--holders', str(holders)], check=True)
    by_land = {}
    for s, k in doc['holder']:
        if k in (None, 'wild') or k not in land:
            continue
        by_land.setdefault(land[k], []).append(terrain['states'][str(s)]['centroid'])
    for l, pts in sorted(by_land.items()):
        if only is not None and l not in only:
            continue
        xs = sorted(p[0] for p in pts)
        # a land across the seam: keep the side with more states
        if xs[-1] - xs[0] > 2560:
            west = [p for p in pts if p[0] < 2560]
            pts = west if len(west) * 2 >= len(pts) else [p for p in pts if p[0] >= 2560]
        x0 = max(0, int(min(p[0] for p in pts)) - MARGIN - 30)
        x1 = min(5120, int(max(p[0] for p in pts)) + MARGIN + 30)
        y0 = max(0, int(min(p[1] for p in pts)) - MARGIN - 30)
        y1 = min(2560, int(max(p[1] for p in pts)) + MARGIN + 30)
        scale = min(1.0, MAX_SIDE / max(x1 - x0, y1 - y0))
        subprocess.run([sys.executable, pic, str(out / f'rel_{l}.jpg'), '--holders', str(holders), '--crop', f'{x0},{y0},{x1},{y1}', '--scale', f'{scale:.3f}'], check=True)


if __name__ == '__main__':
    main()

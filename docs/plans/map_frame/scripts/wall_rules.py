"""The impassable wall on the east-west wrap line (docs/plans/map_frame/no_wrap.md §5, the owner's fallback: cloud wall 22).

python wall_rules.py TAG     reads the live map (through map-relief's common.load_zin, read-only) and, where present, the band's
                             state files from map-relief's SCR/edge_TAG/files; writes only SCR/wall_TAG/files/ and SCR/wall_TAG.json.
Nothing in the repository is written. Exit code 2 on any breach of the wall's rules, 0 otherwise.

The rules (no_wrap.md §5, "Impassable"):
  1. wall states: every impassable state with a pixel within BAND px of the line; each is rewritten impassable, with no owner,
     controller, cores, claims, victory points, buildings or resources, state category wasteland, manpower 0
  2. the line is land on every row, and every pixel of the first and last columns belongs to a wall state
  3. nothing joins the two sides: no adjacency row and no strategic region across the seam; no railway step that enters a wall
     province or jumps the seam (removed here); no supply node in a wall province (removed here)
  4. no named place (a victory point of any state) lies in a wall province
The seam test: a province is on the west side when its centroid lies within SIDE px of x 0, on the east side within SIDE px of the
last column; a step or row joining one to the other crosses the seam.
"""
import glob, json, os, re, shutil, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'map_relief', 'scripts'))
from common import SCR, MOD, VAN, load_zin  # noqa: E402  (map-relief's helpers, read-only)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from state_files import check_state  # noqa: E402

TAG = sys.argv[1] if len(sys.argv) > 1 else 'E4'
BAND = 48            # px each side of the line that the wall's states reach into (candidate E's band)
SIDE = 400           # px from the line within which a province counts as on that side of the seam
OUT = os.path.join(SCR, f'wall_{TAG}')
EDGE = os.path.join(SCR, f'edge_{TAG}', 'files')
CATEGORY = 'wasteland' if os.path.exists(os.path.join(VAN, 'common', 'state_category', 'wasteland.txt')) else 'enclave'


def src(rel):
    """The band lane's version of a file when it wrote one, else the live mod's."""
    p = os.path.join(EDGE, rel)
    return p if os.path.exists(p) else os.path.join(MOD, rel)


def ids_in(text, key='provinces'):
    m = re.search(key + r'\s*=\s*\{([^}]*)\}', text)
    return [int(x) for x in m.group(1).split()] if m else []


def wall_state_text(sid, name, provinces):
    return ('state = {\n'
            f'\tid = {sid}\n'
            f'\tname = "{name}"\n'
            '\tmanpower = 0\n'
            '\timpassable = yes\n'
            f'\tstate_category = {CATEGORY}\n'
            '\thistory = {\n\t}\n'
            f'\tprovinces = {{ {" ".join(str(p) for p in provinces)} }}\n'
            '}\n')


def main():
    a, meta = load_zin(); P = a['P']; K = a['K']
    ny, nx = P.shape
    breaches = []
    # province centroids (x) and the two sides of the seam
    n = P.max() + 1
    cnt = np.bincount(P.ravel(), minlength=n).astype(np.float64)
    cx = np.bincount(P.ravel(), weights=np.tile(np.arange(nx), ny), minlength=n) / np.maximum(cnt, 1)
    west = set(np.nonzero((cnt > 0) & (cx < SIDE))[0].tolist())
    east = set(np.nonzero((cnt > 0) & (cx > nx - 1 - SIDE))[0].tolist())
    crosses = lambda p, q: (p in west and q in east) or (p in east and q in west)
    near = np.zeros(nx, bool); near[:BAND] = True; near[-BAND:] = True
    in_band = set(np.unique(P[:, near]).tolist())

    # 1. wall states
    states, vps, wall, wall_prov = {}, {}, {}, set()
    for fn in glob.glob(os.path.join(MOD, 'history', 'states', '*.txt')):
        rel = 'history/states/' + os.path.basename(fn)
        t = open(src(rel), encoding='utf-8-sig').read()
        sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1)); pl = ids_in(t)
        states[sid] = (rel, t, pl)
        for m in re.finditer(r'victory_points\s*=\s*\{\s*(\d+)', t): vps[int(m.group(1))] = sid
        if re.search(r'\bimpassable\s*=\s*yes', t) and in_band.intersection(pl):
            wall[sid] = rel; wall_prov.update(pl)
    files = {}
    for sid, rel in wall.items():
        _, t, pl = states[sid]
        name = re.search(r'\bname\s*=\s*"([^"]*)"', t).group(1)
        files[rel] = wall_state_text(sid, name, pl).encode('utf-8')   # no BOM: the game's history/states parser rejects one

    # 2. the line: land of wall states on every row of both columns
    for col in (0, nx - 1):
        bad_sea = int((K[:, col] != 1).sum())
        bad_state = sorted({int(p) for p in P[:, col] if int(p) not in wall_prov})
        if bad_sea: breaches.append(f'column {col}: {bad_sea} rows are not land')
        if bad_state: breaches.append(f'column {col}: provinces outside the wall {bad_state[:20]}')

    # 3a. adjacency rows across the seam
    adj = []
    for line in open(os.path.join(MOD, 'map', 'adjacencies.csv'), encoding='utf-8', errors='replace'):
        f = line.strip().split(';')
        if len(f) > 2 and f[0].lstrip('-').isdigit() and f[1].lstrip('-').isdigit():
            p, q = int(f[0]), int(f[1])
            if p >= 0 and q >= 0 and crosses(p, q): adj.append(line.strip())
    if adj: breaches.append(f'{len(adj)} adjacency rows cross the seam: {adj[:5]}')
    # 3b. strategic regions across the seam
    regions = []
    for fn in glob.glob(os.path.join(MOD, 'map', 'strategicregions', '*.txt')):
        pl = set(ids_in(open(src('map/strategicregions/' + os.path.basename(fn)), encoding='utf-8-sig', errors='replace').read()))
        if pl & west and pl & east: regions.append(os.path.basename(fn))
    if regions: breaches.append(f'{len(regions)} strategic regions hold provinces on both sides: {regions[:5]}')
    # 3c. railways: cut every step that enters the wall or jumps the seam
    rails_in = open(src('map/railways.txt'), encoding='utf-8', newline='').read()
    nl = '\r\n' if '\r\n' in rails_in else '\n'
    rails_out, cut_seam, cut_wall = [], 0, 0
    for line in rails_in.splitlines():
        f = line.split()
        if len(f) < 3:
            rails_out.append(line); continue
        level, pl = f[0], [int(x) for x in f[2:]]
        piece = []
        def flush():
            if len(piece) > 1: rails_out.append(f'{level} {len(piece)} ' + ' '.join(map(str, piece)))
        for p in pl:
            if p in wall_prov:
                cut_wall += 1; flush(); piece = []; continue
            if piece and crosses(piece[-1], p):
                cut_seam += 1; flush(); piece = []
            piece.append(p)
        flush()
    files['map/railways.txt'] = (nl.join(rails_out) + nl).encode('utf-8')
    # 3d. supply nodes
    sn_in = open(src('map/supply_nodes.txt'), encoding='utf-8', newline='').read()
    keep, dropped, near_kept = [], [], []
    for line in sn_in.splitlines():
        f = line.split()
        if len(f) == 2 and f[1].isdigit():
            p = int(f[1])
            if p in wall_prov: dropped.append(p); continue
            if p in in_band: near_kept.append(p)
        keep.append(line)
    files['map/supply_nodes.txt'] = (nl.join(keep) + nl).encode('utf-8')

    # 4. named places in the wall
    named = sorted(p for p, s in vps.items() if p in wall_prov and s not in wall)
    if named: breaches.append(f'victory points of other states in wall provinces: {named}')

    # every written file must be plain UTF-8 without a BOM, as the tree's own state, railway and supply files are (a BOM in a state
    # file gives "Unexpected token" and a missing state id, and the game crashes while executing history)
    bom = sorted(rel for rel, b in files.items() if b.startswith(b'\xef\xbb\xbf'))
    if bom: breaches.append(f'{len(bom)} files would be written with a BOM: {bom[:3]}')
    # every state file must also meet what the mod's own state files meet (state_files.py), with its source state's provinces
    for rel, b in files.items():
        if rel.startswith('history/states/'):
            sid = int(re.match(r'(\d+)-', os.path.basename(rel)).group(1))
            for problem in check_state(rel, b, states[sid][2]): breaches.append(f'{rel}: {problem}')
    # the railway and supply files: no BOM (above), LF as the tree's, every row whole
    for rel in ('map/railways.txt', 'map/supply_nodes.txt'):
        t = files[rel].decode('utf-8')
        bad = [l for l in t.splitlines() if l.strip() and not re.fullmatch(r'\d+( \d+)+', l.strip())]
        if bad: breaches.append(f'{rel}: {len(bad)} rows are not whole numbers: {bad[:2]}')
        for l in t.splitlines():
            f = l.split()
            if rel == 'map/railways.txt' and len(f) > 2 and int(f[1]) != len(f) - 2: breaches.append(f'{rel}: a row counts {f[1]} provinces but lists {len(f) - 2}'); break
    if os.path.isdir(os.path.join(OUT, 'files')): shutil.rmtree(os.path.join(OUT, 'files'))   # no file of an earlier run survives
    for rel, b in files.items():
        if rel in bom: continue
        q = os.path.join(OUT, 'files', rel); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(b)
    rep = dict(tag=TAG, band_px=BAND, side_px=SIDE, state_category=CATEGORY, wall_states=len(wall), wall_provinces=len(wall_prov),
               rail_steps_cut_at_the_wall=cut_wall, rail_steps_cut_at_the_seam=cut_seam, supply_nodes_dropped=len(dropped),
               supply_nodes_kept_in_band_outside_the_wall=sorted(set(near_kept)), adjacency_rows_across=len(adj),
               regions_across=regions, breaches=breaches, files=len(files),
               wall_state_ids=sorted(wall), wall_province_ids=sorted(wall_prov))
    json.dump(rep, open(os.path.join(SCR, f'wall_{TAG}.json'), 'w'), indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k not in ('supply_nodes_kept_in_band_outside_the_wall', 'wall_state_ids', 'wall_province_ids')}),
          len(set(near_kept)), 'supply nodes kept in the band outside the wall')
    sys.exit(2 if breaches else 0)


if __name__ == '__main__':
    main()

"""K197: build the Wall and Kingson redraw from the live map and put its files in place. Two modes:
  python apply.py build BUILD      runs warp -> ring -> naturalize -> wall_pairs -> moves into BUILD (a scratch folder), from the
                                   map as it is now, and writes BUILD/manifest.json: every output with the sha256 of the live
                                   file it replaces (taken before the build) and of the new file
  python apply.py put BUILD        refuses unless every live file still has the hash the manifest took (nothing changed them
                                   since the build), then replaces each one atomically (a temporary file beside it, then
                                   os.replace), and the Wall's path in the geography model with the bent one
The ownership moves (BUILD/k197_moves.json) are an Agent Tools call made by the run script, before the files are put; the
record adopt (record_world_outputs) and regenerate_map_positions follow them. Parameters are the ones the owner's picture
was made with (K197); change them here, never in the outputs."""
import hashlib, json, os, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
MAPFILES = ['provinces.bmp', 'heightmap.bmp', 'terrain.bmp', 'cities.bmp', 'trees.bmp', 'world_normal.bmp', 'rivers.bmp',
            'terrain/colormap_rgb_cityemissivemask_a.dds', 'adjacencies.csv']
GEO = os.path.join(ROOT, 'tools', 'content', 'data', 'geography', 'import', 'aoaz.geography.json')
WARP = ['--pins', '3281,1395']
RING = ['--lam', '6', '--mu', '0.03', '--band', '25']
NAT = ['--amp', '6', '--wave', '50', '--amp2', '2.5', '--wave2', '25', '--seed', '2024', '--box', '3100,1020,3620,1900']
# no re-cut along the Wall's legs: the warp alone leaves no straight run there, and a re-cut of the legs made thin arms
# (Hornan's Kos, Kaurnolk) and opened three pairs across the Wall (measured 18 November)
# the long wave (the K197 concept's larger bends): Kingson's west edge against Hunhun and its south edge, rounded, then bent
NAT2 = ['--against', 'HNH,FRE,YAV,SKB,SKO', '--amp', '13', '--wave', '130', '--amp2', '2.5', '--wave2', '25', '--presmooth', '5', '--reach', '18', '--max-loss', '0.45', '--seed', '3']
GATE = '7280,7411'
# the rest of the worst twenty (worst20_plan.md): gives of whole arm provinces (no victory point, the realm stays one piece,
# arms_plan.py), then one re-cut job per fault in its own box: the long wave for ruled lines, rounding for arms and stairs
# provinces that keep their owners: their railway lines would otherwise cross the Wall's new hard border round Kingson (the map
# tool's MAP_RAILWAY_CROSSES_IMPASSABLE refused the write of 18 November 23:28): Dunelaeth's 7086, 7314, 7344 and 6988, Skribik's
# 9129, Yavieth's 9511 and Kingson's 8243
KEEP = {7086, 7314, 7344, 6988, 9129, 9511, 8243}
GIVES = {13602: 'PLO', 13633: 'PLO', 13704: 'PLO', 13840: 'PLO', 14053: 'PLO', 12635: 'STA'}   # Stabilo's 15503 and 15504 stay: no Miaed state of their region 652 borders them, and moving them out splits 652
LONG = ['--amp', '11', '--wave', '120', '--amp2', '2.5', '--wave2', '25', '--presmooth', '3', '--reach', '16', '--max-loss', '0.45']
ROUND = ['--amp', '5', '--wave', '60', '--amp2', '2', '--wave2', '25', '--presmooth', '5', '--reach', '12', '--max-loss', '0.45']
JOBS = [('2', 'ALR', 'AZA,KRS,NRS', '4000,1900,4210,2140', LONG), ('3+7', 'OLE', 'WAH', '3480,1900,3780,2200', LONG),
        ('10', 'CLD', 'GLM', '760,440,960,580', LONG), ('12', 'NAA', 'ZOL', '4470,830,4660,950', LONG),
        ('15', 'LER', 'FOT', '2940,1030,3140,1230', ROUND), ('17', 'KON', 'KAU', '3250,1130,3460,1340', ROUND),
        ('18', 'CRG', 'MRW', '1100,1280,1350,1480', ROUND), ('20', 'VID', 'GHH', '1560,170,1760,370', ROUND),
        ('19b', 'PLO', 'STA', '4740,2010,4920,2190', ROUND)]
# Stabilo's arms beside Miaed (#14) stay: they run along the map's bottom edge, where the re-cut cut one off as an exclave
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()
py = lambda *a: subprocess.run([sys.executable, *a], check=True)
mode, B = sys.argv[1], os.path.abspath(sys.argv[2])
if mode == 'build':
    before = {f: sha(os.path.join(ROOT, 'map', f)) for f in MAPFILES}
    before['geography'] = sha(GEO)
    A = os.path.join(B, 'warp'); N = os.path.join(B, 'map')
    os.makedirs(A, exist_ok=True); os.makedirs(os.path.join(N, 'terrain'), exist_ok=True)
    py(os.path.join(HERE, 'warp.py'), A, *WARP)
    py(os.path.join(HERE, 'ring.py'), os.path.join(A, 'map'), os.path.join(B, 'ring.json'), *RING)
    ring = json.load(open(os.path.join(B, 'ring.json')))
    json.dump({k: v[1] for k, v in ring['changes'].items()}, open(os.path.join(B, 'owners.json'), 'w'))
    for f in MAPFILES[1:-1]: shutil.copyfile(os.path.join(A, 'map', f), os.path.join(N, f))
    shutil.copyfile(os.path.join(A, 'warp.json'), os.path.join(B, 'warp.json'))
    py(os.path.join(HERE, 'naturalize.py'), os.path.join(A, 'map'), os.path.join(B, 'owners.json'), 'KIN', N, *NAT)
    os.replace(os.path.join(N, 'naturalize.json'), os.path.join(B, 'naturalize.json'))
    P2 = os.path.join(B, 'pass1'); os.makedirs(P2, exist_ok=True)
    shutil.copyfile(os.path.join(N, 'provinces.bmp'), os.path.join(P2, 'provinces.bmp'))
    py(os.path.join(HERE, 'naturalize.py'), P2, os.path.join(B, 'owners.json'), 'KIN', N, *NAT2)
    os.replace(os.path.join(N, 'naturalize.json'), os.path.join(B, 'naturalize_long_wave.json'))
    # the gives join the ring's changes (one set of owner changes, one set of moves)
    import re as _re
    own0 = {}
    for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
        if not f[:1].isdigit(): continue
        t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read(); o = _re.search(r'\bowner\s*=\s*(\w+)', t)
        for p_ in _re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): own0[int(p_)] = o.group(1) if o else None
    for p_ in KEEP: ring['changes'].pop(str(p_), None)
    for p_, t in GIVES.items(): ring['changes'][str(p_)] = [own0[p_], t]
    json.dump(ring, open(os.path.join(B, 'ring.json'), 'w'), indent=1)
    json.dump({k: v[1] for k, v in ring['changes'].items()}, open(os.path.join(B, 'owners.json'), 'w'))
    for name, tag, against, box, prm in JOBS:
        shutil.copyfile(os.path.join(N, 'provinces.bmp'), os.path.join(P2, 'provinces.bmp'))
        py(os.path.join(HERE, 'naturalize.py'), P2, os.path.join(B, 'owners.json'), tag, N, '--against', against, '--box', box, '--seed', str(sum(map(ord, name))), *prm)
        os.replace(os.path.join(N, 'naturalize.json'), os.path.join(B, f'naturalize_job_{name}.json'))
    py(os.path.join(HERE, 'xfix.py'), N)                                                      # no four provinces at one corner (exits 1)
    py(os.path.join(HERE, 'wall_pairs.py'), N, os.path.join(B, 'owners.json'), GATE, os.path.join(N, 'adjacencies.csv'))
    py(os.path.join(HERE, 'wall_leaks.py'), N, '--fix', os.path.join(N, 'adjacencies.csv'))   # no new pair across the Wall left open
    py(os.path.join(HERE, 'wall_leaks.py'), N)
    py(os.path.join(HERE, 'wall_leaks.py'), N, '--box', '0,0,5120,2560')                       # and nowhere else either
    py(os.path.join(HERE, 'contiguity.py'), N, os.path.join(B, 'owners.json'))                 # no new exclave (exits 1)
    py(os.path.join(HERE, 'rail_check.py'), N)                                                # no railway across a new impassable row (exits 1)
    py(os.path.join(HERE, 'moves.py'), N, os.path.join(B, 'ring.json'), os.path.join(B, 'k197_moves.json'))
    after = {f: sha(os.path.join(N, f)) for f in MAPFILES}
    # the tool call that follows the put: adopt the new map bytes, the ownership changes, new positions for every province whose
    # pixels changed (buildings, units, weather, mode replace), and adopt again
    import numpy as np
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None
    old = np.asarray(Image.open(os.path.join(ROOT, 'map', 'provinces.bmp')).convert('RGB')).astype(np.uint32)
    new = np.asarray(Image.open(os.path.join(N, 'provinces.bmp')).convert('RGB')).astype(np.uint32)
    k = lambda a_: (a_[..., 0] << 16) | (a_[..., 1] << 8) | a_[..., 2]
    ko, kn = k(old), k(new); ch = ko != kn
    import csv
    cid = {}
    for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
        if len(r) >= 5 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0])
    touched = sorted({cid[int(v)] for v in np.unique(np.r_[ko[ch], kn[ch]])})
    mv = json.load(open(os.path.join(B, 'k197_moves.json')))['arguments']['operations']
    ops = [dict(id='k197_adopt_map', kind='record_world_outputs')] + mv + [
        dict(id='k197_positions', kind='regenerate_map_positions', positions=['buildings', 'units', 'weather'], provinceIds=touched, mode='replace'),
        dict(id='k197_adopt_end', kind='record_world_outputs')]
    for pv in (True, False):
        json.dump(dict(tool='hoi4.map_rewrite', arguments=dict(workspaceId='zin', preview=pv, operations=ops)),
                  open(os.path.join(B, 'k197_call_preview.json' if pv else 'k197_call.json'), 'w', encoding='utf-8'), indent=1)
    print(len(touched), 'provinces change pixels;', len(ops), 'operations in the call')
    json.dump(dict(before=before, after=after, params=dict(WARP=WARP, RING=RING, NAT=NAT, NAT2=NAT2, GATE=GATE, KEEP=sorted(KEEP), GIVES=GIVES, JOBS=JOBS)), open(os.path.join(B, 'manifest.json'), 'w'), indent=1)
    print('built', B)
elif mode == 'put':
    m = json.load(open(os.path.join(B, 'manifest.json')))
    bad = [f for f in MAPFILES if sha(os.path.join(ROOT, 'map', f)) != m['before'][f]] + (['geography'] if sha(GEO) != m['before']['geography'] else [])
    if bad: sys.exit(f'REFUSED: changed since the build: {bad}; nothing put')
    for f in MAPFILES:
        src, dst = os.path.join(B, 'map', f), os.path.join(ROOT, 'map', f)
        assert sha(src) == m['after'][f], f'{f}: the built file is not the one the manifest names'
        tmp = dst + '.k197tmp'; shutil.copyfile(src, tmp); os.replace(tmp, dst)
    # the Wall's path in the geography model follows the bent land (text replaced in place, the rest of the file byte for byte)
    g = open(GEO, encoding='utf-8', newline='').read(); geo = json.loads(g)
    wall = [r for r in geo['ranges'] if r['id'] == 'range_great_wall'][0]
    old = json.dumps(wall['path']); new_path = json.load(open(os.path.join(B, 'warp.json')))['centre_path']
    i = g.index('"range_great_wall"'); j = g.index('"path"', i); k0 = g.index('[', j); depth = 0
    for k in range(k0, len(g)):
        depth += {'[': 1, ']': -1}.get(g[k], 0)
        if depth == 0: break
    g2 = g[:k0] + json.dumps(new_path) + g[k + 1:]
    json.loads(g2)
    tmp = GEO + '.k197tmp'; open(tmp, 'w', encoding='utf-8', newline='').write(g2); os.replace(tmp, GEO)
    print('put', len(MAPFILES), 'map files and the Wall path (', len(new_path), 'points )')

"""RETIRED (the lead's ruling of 22 November 2026: no more stand-in overlays; positions are the map tool's regenerate_map_positions).
The one overlay it built crashed the Linux game: it read and wrote positions at picture row H - z where the game reads H - 1 - z, so its
own check found no building outside its state while the game found 135; and it gave the 103 newly coastal provinces no naval_base_spawn
row. pilot_overlay_check.py reads positions the way the game does. Kept as a record only; do not run it.

A test-only Linux overlay of the pilot WITHOUT the map tool's write (worker 6, 22 November 2026; the lead's word of the same day).
The map tool (Agent Tools 4.18) refuses the pilot's calls with REWRITE_STRUCTURE_LIMIT (tool_fault_structure_limit.md), so this
script does the three jobs of those calls itself, as STAND-INS, for a game look only:
  - the 103 province definition rows (terrain, coastal) of pilot_result.json "definition";
  - the six strategic-region moves of pilot_result.json "region_moves";
  - unit and building positions of the changed provinces: a position that no longer falls in its province is moved by the
    province's centroid shift, then onto the province's nearest pixel; its height comes from the pilot heightmap; a coastal
    building (naval base, coastal bunker, floating harbour) is put on its province's pixel nearest its sea province.
None of this is the tool's regenerate_map_positions or its definition writer, and nothing here may reach the mod or the tree.

python pilot_overlay_standin.py [SCRATCH] [OUT]   (defaults C:\\zpilot and C:\\zpilot\\overlay)
  Reads SCRATCH\\mods\\zinpilot (pilot_files.py's root: the live mod, relief E4's map files, the pilot's planned files) and
  the relief overlay named by PILOT_OVERLAY (overlay_E4). Writes OUT in the overlay-sync.sh format with a base.txt pointing at the
  relief overlay: OUT/files holds only the files whose bytes differ from the relief overlay's (or the live mod's where the relief
  overlay has none), world.json and content.json are the relief overlay's records with those files' hashes, README.md says what
  is a stand-in. The pilot changes no history file, so OUT carries none and the relief overlay's history stands."""
import os, sys, re, json, hashlib, shutil, collections
import numpy as np
from scipy import ndimage as ndi
from pilot_common import *

SCR = sys.argv[1] if len(sys.argv) > 1 else r'C:\zpilot'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(SCR, 'overlay')
SRC = os.path.join(SCR, 'mods', 'zinpilot')
BASE = os.path.join(RELIEF, os.environ.get('PILOT_OVERLAY', 'overlay_E4'))
sha = lambda b: hashlib.sha256(b).hexdigest()
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(os.path.join(OUT, 'files'))
R = json.load(open(os.path.join(WORK, 'pilot_result.json'), encoding='utf-8'))
ids0 = province_ids(); ids = np.load(os.path.join(WORK, 'ids_new.npy')); hnew = np.load(os.path.join(WORK, 'height_new.npy'))
defs = {d['id']: d for d in definitions()}
st = state_files(); p2s = {p: s for s, v in st.items() for p in v['provinces']}
changed = set(np.unique(ids[ids != ids0]).tolist()) | set(np.unique(ids0[ids != ids0]).tolist())
staged = {}   # relative path -> bytes for OUT/files
log = {}

def rd(rel):
    return open(os.path.join(SRC, *rel.split('/')), 'rb').read()

# ---- 1. definition rows (stand-in for update_province_definition)
dsrc = rd('map/definition.csv').decode('utf-8'); dnl = '\r\n' if '\r\n' in dsrc else '\n'
want = {d['id']: d for d in R['definition']}
lines, nd = dsrc.split(dnl), 0
for i, ln in enumerate(lines):
    f = ln.split(';')
    if len(f) >= 8 and f[0].isdigit() and int(f[0]) in want:
        d = want[int(f[0])]; f[5] = d['coastal']; f[6] = d['terrain']; lines[i] = ';'.join(f); nd += 1
staged['map/definition.csv'] = dnl.join(lines).encode('utf-8')
log['definition_rows'] = nd

# ---- 2. strategic-region moves (stand-in for move_region_provinces)
rdir = os.path.join(SRC, 'map', 'strategicregions')
rfile = {}
for fn in os.listdir(rdir):
    if not fn.endswith('.txt'): continue
    t = open(os.path.join(rdir, fn), 'rb').read().decode('utf-8-sig')
    rfile[int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))] = fn
rtext = {}
def region_text(r):
    if r not in rtext: rtext[r] = open(os.path.join(rdir, rfile[r]), 'rb').read()
    return rtext[r]
def edit_provinces(r, fn_):
    b = region_text(r); bom = b.startswith(b'\xef\xbb\xbf'); t = b.decode('utf-8-sig')
    m = re.search(r'(provinces\s*=\s*\{)([^}]*)(\})', t)
    pv = fn_([int(x) for x in m.group(2).split()])
    nl = '\r\n' if '\r\n' in t else '\n'
    t = t[:m.start(2)] + nl + '\t\t' + ' '.join(map(str, pv)) + nl + '\t' + t[m.end(2):]
    rtext[r] = (b'\xef\xbb\xbf' if bom else b'') + t.encode('utf-8')
p2r = {p: r for r, v in regions().items() for p in v}
moves = 0
for mv in R['region_moves']:
    for p in mv['provinces']:
        src = p2r.get(p)
        if src is None or src == mv['to_region']: continue
        edit_provinces(src, lambda pv, p=p: [x for x in pv if x != p])
        edit_provinces(mv['to_region'], lambda pv, p=p: pv + [p])
        moves += 1
for r, b in rtext.items(): staged['map/strategicregions/' + rfile[r]] = b
log['region_province_moves'] = moves

# ---- 3. positions (stand-in for regenerate_map_positions)
pix = {}
def pixels(p):
    if p not in pix:
        yy, xx = np.nonzero(ids == p); pix[p] = (yy, xx)
    return pix[p]
cent0 = {}
def centroid0(p):
    if p not in cent0:
        yy, xx = np.nonzero(ids0 == p); cent0[p] = (xx.mean(), yy.mean()) if len(yy) else None
    return cent0[p]
def at(x, z):
    xi, yi = int(np.clip(round(x), 0, W - 1)), int(np.clip(round(H - z), 0, H - 1)); return xi, yi
# height scale from the relief overlay's own rows outside the pilot: y = a * heightmap + b
us_src = rd('map/unitstacks.txt').decode('utf-8'); unl = '\r\n' if '\r\n' in us_src else '\n'
sample = []
for ln in us_src.split(unl)[::97]:
    f = ln.split(';')
    if len(f) >= 7 and f[0].isdigit() and int(f[0]) not in changed:
        xi, yi = at(float(f[2]), float(f[4])); sample.append((hnew[yi, xi], float(f[3])))
sa = np.array(sample, float); A = np.vstack([sa[:, 0], np.ones(len(sa))]).T
(a_h, b_h), *_ = np.linalg.lstsq(A, sa[:, 1], rcond=None)
log['height_fit'] = [round(float(a_h), 5), round(float(b_h), 4), len(sa)]
sea_ids = {i for i, d in defs.items() if d['type'] == 'sea'}
_seam = {}
def sea_touch(sea):
    if sea not in _seam:
        ys, xs = np.nonzero(ids == sea); m = np.zeros(ids.shape, bool)
        if len(ys):
            y0, y1, x0, x1 = max(ys.min() - 1, 0), min(ys.max() + 2, H), max(xs.min() - 1, 0), min(xs.max() + 2, W)
            m[y0:y1, x0:x1] = ndi.binary_dilation(ids[y0:y1, x0:x1] == sea)
        _seam[sea] = m
    return _seam[sea]
def place(p, x, z, sea=None):
    """a point inside province p's new land for an old point (x, z) that no longer falls in it"""
    yy, xx = pixels(p)
    if len(yy) == 0: return None
    c0 = centroid0(p); c1 = (xx.mean(), yy.mean())
    tx, ty = (x + c1[0] - c0[0], (H - z) + c1[1] - c0[1]) if c0 else (c1[0], c1[1])
    if sea is not None and sea > 0:
        sm = sea_touch(sea)
        k = sm[yy, xx]
        if k.any(): yy, xx = yy[k], xx[k]
    j = int(np.argmin((xx - tx) ** 2 + (yy - ty) ** 2)); return float(xx[j]), float(H - yy[j]), float(a_h * hnew[yy[j], xx[j]] + b_h)
def fmt(v): return f'{v:.2f}'

out, moved_u, bad_u_before, bad_u_after = [], 0, 0, 0
for ln in us_src.split(unl):
    f = ln.split(';')
    if len(f) >= 7 and f[0].isdigit() and int(f[0]) in changed:
        p = int(f[0]); x, z = float(f[2]), float(f[4]); xi, yi = at(x, z)
        if ids[yi, xi] != p:
            bad_u_before += 1
            q = place(p, x, z)
            if q: f[2], f[3], f[4] = fmt(q[0]), fmt(q[2]), fmt(q[1]); moved_u += 1; ln = ';'.join(f)
        xi, yi = at(float(f[2]), float(f[4])); bad_u_after += int(ids[yi, xi] != p)
    out.append(ln)
staged['map/unitstacks.txt'] = unl.join(out).encode('utf-8')
log['unitstacks'] = dict(rows_off_province=bad_u_before, moved=moved_u, still_off=bad_u_after)

b_src = rd('map/buildings.txt').decode('utf-8'); bnl = '\r\n' if '\r\n' in b_src else '\n'
COASTAL = {'naval_base_spawn', 'coastal_bunker', 'floating_harbor'}
changed_states = {p2s[p] for p in changed if p in p2s}
out, moved_b, bad_b_before, bad_b_after = [], 0, 0, 0
for ln in b_src.split(bnl):
    f = ln.split(';')
    if len(f) >= 7 and f[0].isdigit() and int(f[0]) in changed_states:
        s = int(f[0]); x, z = float(f[2]), float(f[4]); xi, yi = at(x, z)
        p0 = int(ids0[yi, xi]); sprov = set(st[s]['provinces'])
        target = p0 if p0 in sprov else None
        if target is None:
            # an old position outside its state: the state's province nearest the old point
            cand = [p for p in sprov if len(pixels(p)[0])]
            target = min(cand, key=lambda p: ((pixels(p)[1] - x) ** 2 + (pixels(p)[0] - (H - z)) ** 2).min()) if cand else None
        sea = int(f[6]) if f[1] in COASTAL and f[6].lstrip('-').isdigit() else None
        off = int(ids[yi, xi]) != target
        if target is not None and (off or (sea and sea > 0 and not sea_touch(sea)[yi, xi])):
            bad_b_before += int(off)
            q = place(target, x, z, sea)
            if q: f[2], f[3], f[4] = fmt(q[0]), fmt(q[2]), fmt(q[1]); moved_b += 1; ln = ';'.join(f)
        xi, yi = at(float(f[2]), float(f[4])); bad_b_after += int(int(ids[yi, xi]) not in sprov)
    out.append(ln)
staged['map/buildings.txt'] = bnl.join(out).encode('utf-8')
log['buildings'] = dict(rows_off_province=bad_b_before, moved=moved_b, rows_outside_state_after=bad_b_after)

# ---- 4. every other file of the scratch root's map/ that differs from the relief overlay (or the live mod)
def base_bytes(rel):
    for root in (os.path.join(BASE, 'files'), ROOT):
        p = os.path.join(root, *rel.split('/'))
        if os.path.exists(p): return open(p, 'rb').read()
    return None
for dp, dn, fn in os.walk(os.path.join(SRC, 'map')):
    for f in fn:
        rel = os.path.relpath(os.path.join(dp, f), SRC).replace('\\', '/')
        if rel in staged: continue
        b = open(os.path.join(dp, f), 'rb').read()
        if b != base_bytes(rel): staged[rel] = b
hist_diff = []
for dp, dn, fn in os.walk(os.path.join(SRC, 'history')):
    for f in fn:
        rel = os.path.relpath(os.path.join(dp, f), SRC).replace('\\', '/')
        if open(os.path.join(dp, f), 'rb').read() != open(os.path.join(ROOT, *rel.split('/')), 'rb').read(): hist_diff.append(rel)
assert not hist_diff, ('the pilot changed history files', hist_diff[:5])
staged = {k: v for k, v in staged.items() if v != base_bytes(k)}

# ---- 5. records and base
world = json.load(open(os.path.join(BASE, 'world.json'), encoding='utf-8'))
content = json.load(open(os.path.join(BASE, 'content.json'), encoding='utf-8'))
wf = {f['relativePath']: f for f in world['files']}; cf = {f['relativePath']: f for f in content['files']}
for rel, b in sorted(staged.items()):
    q = os.path.join(OUT, 'files', *rel.split('/')); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(b)
    if rel in cf and rel not in wf: cf[rel]['sha256'] = sha(b)
    elif rel in wf: wf[rel]['sha256'] = sha(b)
    else: world['files'].append({'relativePath': rel, 'sha256': sha(b)})
json.dump(world, open(os.path.join(OUT, 'world.json'), 'w', encoding='utf-8', newline='\n'), indent=2)
json.dump(content, open(os.path.join(OUT, 'content.json'), 'w', encoding='utf-8', newline='\n'), indent=2)
open(os.path.join(OUT, 'base.txt'), 'w', encoding='utf-8', newline='\n').write(os.path.relpath(BASE, os.path.dirname(OUT)).replace('\\', '/') + '\n')
log['files'] = sorted(staged)
json.dump(log, open(os.path.join(OUT, 'standin_log.json'), 'w', encoding='utf-8', newline='\n'), indent=1)
print(json.dumps({k: (v if not isinstance(v, list) or len(v) < 8 else f'{len(v)} files') for k, v in log.items()}))

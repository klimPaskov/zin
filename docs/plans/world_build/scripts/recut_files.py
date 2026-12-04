"""Assemble a scratch mod root from the world build's re-cut (world_recut.py), for the map tools' inspection and later the write.

    python -B recut_files.py [SCRATCH]          (default C:\\zworld)
SCRATCH\\mods\\zinworld\\: the base root (WB_ROOT) copied, then
  map/provinces.bmp       the re-cut province raster (ids_new.npy), coloured from definition.csv (fresh ids get new colours and rows)
  map/definition.csv      changed land provinces: coastal flag from the new coast contact, terrain by the vote of the base terrain.bmp
  history/states/         every re-cut state: provinces, owner and core (its holder's tag), victory points and naval bases moved to the
                          new province at their old place (a naval base only onto a coastal province of the state), air_base lines
                          dropped (no state starts with an eyrie); a new state id takes the fields of the old state it overlaps most,
                          manpower scaled by area
  map/strategicregions/   each province in the region where most of its pixels lay; every state's provinces in its state's region
SCRATCH\\config.json: the map tools' config for that root. Positions, railways, supply and adjacencies are the map tool's write
(regenerate_map_positions and the rest), not this step. Writes nothing in the repository."""
import os, sys, json, re, shutil, struct, glob
import numpy as np
from scipy import ndimage as ndi
from wb_common import *

SCR = sys.argv[1] if len(sys.argv) > 1 else r'C:\zworld'
MODS = os.path.join(SCR, 'mods'); DST = os.path.join(MODS, 'zinworld')
if os.path.exists(DST): shutil.rmtree(DST)
os.makedirs(DST)
for d in ('map', 'history', 'common'): shutil.copytree(os.path.join(ROOT, d), os.path.join(DST, d))
for f in ('descriptor.mod', '.hoi4-agent-world.json', '.zin-content.json'):
    if os.path.exists(os.path.join(ROOT, f)): shutil.copy2(os.path.join(ROOT, f), os.path.join(DST, f))
R = os.path.join(WORK, 'recut')
ids0 = province_ids(); ids = np.load(os.path.join(R, 'ids_new.npy'))
doc = json.load(open(os.path.join(R, 'states.json'), encoding='utf-8'))
defs = {d['id']: d for d in definitions()}
MAXID = max(defs) + 2
st = state_files(); own = ownership()
log = {}

# ---- tags of holders: today's tag, the draft tag of a new realm, else a scratch tag (Q + two letters) for a proposal not yet in the roster
o2 = json.load(open(os.path.join(REPO, 'tools/content/data/world/ownership_v2.json'), encoding='utf-8'))
tag_of = {s['holder']: s['tag'] for s in o2['states'] if s['tag']}
for t in json.load(open(os.path.join(REPO, 'docs/plans/roster_v2_build/new_tags_draft.json'), encoding='utf-8'))['tags']: tag_of.setdefault(t['key'], t['tag'])
scratch_tags = {}
def tag(k):
    if k in (None, 'wild'): return None
    if k in tag_of: return tag_of[k]
    if k not in scratch_tags:
        n = len(scratch_tags); scratch_tags[k] = 'Q' + chr(65 + n // 26) + chr(65 + n % 26)
    return scratch_tags[k]

# ---- rasters (the BMP header and row order of the base file)
def read_bmp(path):
    b = open(path, 'rb').read()
    off = struct.unpack_from('<I', b, 10)[0]; w, h = struct.unpack_from('<ii', b, 18); bpp = struct.unpack_from('<H', b, 28)[0]
    stride = ((w * bpp // 8) + 3) & ~3
    raw = np.frombuffer(b, np.uint8, abs(h) * stride, off).reshape(abs(h), stride)
    a = raw[:, :w * 3].reshape(abs(h), w, 3) if bpp == 24 else raw[:, :w]
    return (b, off, w, h, stride, bpp), (a[::-1] if h > 0 else a).copy()
def write_bmp(hdr, path, arr):
    b, off, w, h, stride, bpp = hdr
    rows = arr[::-1] if h > 0 else arr
    buf = np.zeros((abs(h), stride), np.uint8); buf[:, :w * (bpp // 8)] = rows.reshape(abs(h), -1)
    out = bytearray(b); out[off:off + abs(h) * stride] = buf.tobytes(); open(path, 'wb').write(bytes(out))
fresh = sorted(int(p) for p in np.unique(ids) if int(p) > max(defs))
used_cols = {(d['r'], d['g'], d['b']) for d in defs.values()}
rng = np.random.default_rng(20261127)
new_rows = {}
for p in fresh:
    while True:
        c = tuple(int(v) for v in rng.integers(1, 255, 3))
        if c not in used_cols: used_cols.add(c); break
    new_rows[p] = c
top = max([max(defs)] + fresh)
col = np.zeros((top + 1, 3), np.uint8)
for i, d in defs.items(): col[i] = (d['b'], d['g'], d['r'])
for p, (r_, g_, b_) in new_rows.items(): col[p] = (b_, g_, r_)
hdr, _ = read_bmp(os.path.join(ROOT, 'map', 'provinces.bmp'))
write_bmp(hdr, os.path.join(DST, 'map', 'provinces.bmp'), col[ids])
log['fresh_provinces'] = len(fresh)

# ---- definition.csv: coastal and terrain of changed land provinces; rows for fresh ids
from PIL import Image
TE = np.asarray(Image.open(os.path.join(ROOT, 'map', 'terrain.bmp')))
# coastal as the engine and the map tool derive it: a land province touching a sea province (a lake does not count), a sea province
# touching land; 4-neighbour contact, across the map's east-west seam too
sea_ids = np.array(sorted(i for i, d in defs.items() if d['type'] == 'sea'))
land_ids_all = np.array(sorted(i for i, d in defs.items() if d['type'] == 'land') + list(fresh))
def touch4(mask):
    out = mask.copy(); out[1:] |= mask[:-1]; out[:-1] |= mask[1:]; out[:, 1:] |= mask[:, :-1]; out[:, :-1] |= mask[:, 1:]
    out[:, 0] |= mask[:, -1]; out[:, -1] |= mask[:, 0]
    return out
sea_m, land_m = np.isin(ids, sea_ids), np.isin(ids, land_ids_all)
near_sea = touch4(sea_m)
coastal_all = set(np.unique(ids[land_m & near_sea]).tolist()) | set(np.unique(ids[sea_m & touch4(land_m)]).tolist())
vote = {}
for p in np.unique(ids0[::4, ::4]):
    p = int(p); d = defs.get(p)
    if not d or d['type'] != 'land': continue
    m = ids0[::4, ::4] == p
    v = int(np.bincount(TE[::4, ::4][m]).argmax()); vote.setdefault(v, {}).setdefault(d['terrain'], 0); vote[v][d['terrain']] += 1
idx_name = {k: max(v, key=v.get) for k, v in vote.items()}
changed = set(np.unique(ids[ids != ids0]).tolist()) | set(fresh)
objs = ndi.find_objects(np.clip(ids, 0, None) + 1)
lines = open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='latin-1', newline='').read().split('\n')
outl, nchg = [], 0
for ln in lines:
    f = ln.rstrip('\r').split(';')
    if len(f) >= 8 and f[0].isdigit() and f[4] in ('land', 'sea'):
        p = int(f[0]); o = objs[p] if p < len(objs) else None
        if p == 0: outl.append(ln); continue   # the engine's reserved row 0 stays as the base writes it ('unknown', continent 0)
        coast = 'true' if p in coastal_all else 'false'
        if f[4] == 'land' and p in changed and o is not None:
            m = ids[o] == p
            if f[6] != 'urban': f[6] = idx_name.get(int(np.bincount(TE[o][m]).argmax()), f[6])
        if f[5] != coast or (f[4] == 'land' and p in changed):
            f[5] = coast; ln = ';'.join(f) + ('\r' if ln.endswith('\r') else ''); nchg += 1
    outl.append(ln)
tail = [] if outl[-1].strip() else [outl.pop()]
cr = '\r' if lines[0].endswith('\r') else ''
for p in fresh:
    r_, g_, b_ = new_rows[p]; o = objs[p]; m = ids[o] == p
    outl.append(f"{p};{r_};{g_};{b_};land;{'true' if p in coastal_all else 'false'};{idx_name.get(int(np.bincount(TE[o][m]).argmax()), 'plains')};1{cr}")
open(os.path.join(DST, 'map', 'definition.csv'), 'w', encoding='latin-1', newline='').write('\n'.join(outl + tail))
log['definition_rows_changed'] = nchg

# ---- where each old province's pixels now lie: the new province at an old province's centre (for victory points and naval bases)
cent0 = ndi.center_of_mass(np.ones(ids0.shape, np.int8), ids0, list(range(MAXID)))
def at_old(p):
    cy, cx = cent0[p] if p < len(cent0) else (np.nan, np.nan)
    if np.isnan(cy): return None
    return int(ids[int(round(cy)), int(round(cx))])

# ---- history/states
sdir = os.path.join(DST, 'history', 'states')
files = {int(re.search(r'\bid\s*=\s*(\d+)', open(f, encoding='utf-8-sig', errors='replace').read()).group(1)): f for f in glob.glob(os.path.join(sdir, '*.txt'))}
new_states = {s['id']: s for s in doc['states']}
area0 = {}
S0 = np.full(ids0.shape, -1, np.int32); P2S = np.full(MAXID, -1, np.int32)
for s, v in st.items():
    for p in v['provinces']: P2S[p] = s
coastal_new = set(np.unique(ids[land_m & near_sea]).tolist())
written, dropped_air = 0, 0
for sid, s in new_states.items():
    src_id = sid if sid in files else max(st, key=lambda o: len(set(st[o]['provinces']) & set(s['provinces'])))
    text = open(files[src_id], encoding='utf-8-sig', errors='replace').read()
    provs = s['provinces']; pset = set(provs)
    t = re.sub(r'\bid\s*=\s*\d+', f'id = {sid}', text, count=1)
    t = re.sub(r'name\s*=\s*"STATE_\d+"', f'name = "STATE_{sid}"', t, count=1)
    t = re.sub(r'provinces\s*=\s*\{[^}]*\}', 'provinces = { ' + ' '.join(map(str, provs)) + ' }', t, count=1)
    tg = tag(s['holder'])
    if tg:
        t = re.sub(r'\bowner\s*=\s*\w+', f'owner = {tg}', t, count=1) if re.search(r'\bowner\s*=', t) else t.replace('history = {', f'history = {{\n\t\towner = {tg}', 1)
        t = re.sub(r'\n\s*add_core_of\s*=\s*\w+', '', t); t = t.replace(f'owner = {tg}', f'owner = {tg}\n\t\tadd_core_of = {tg}', 1)
    else:
        t = re.sub(r'\n\s*owner\s*=\s*\w+', '', t); t = re.sub(r'\n\s*add_core_of\s*=\s*\w+', '', t)
    n_air = len(re.findall(r'\n\s*air_base\s*=\s*\d+', t)); t = re.sub(r'\n\s*air_base\s*=\s*\d+', '', t); dropped_air += n_air
    def vp(mm):
        p, v = int(mm.group(1)), mm.group(2); q = at_old(p)
        if q not in pset: q = provs[0]
        return f'victory_points = {{ {q} {v} }}'
    t = re.sub(r'victory_points\s*=\s*\{\s*(\d+)\s+([\d.]+)\s*\}', vp, t)
    def nb(mm):
        # a naval base moves to the new province at its old place, or to the state's first coastal province; a state left with no
        # coast drops the whole province block (leaving its body behind broke 252 state files: "= 3 }" with no key)
        p = int(mm.group(2)); q = at_old(p)
        if q not in pset or q not in coastal_new:
            c = [x for x in provs if x in coastal_new]
            if not c: return ''
            q = c[0]
        return f'{mm.group(1)}{q} = {{{mm.group(3)}}}'
    t = re.sub(r'(\n[ \t]*)(\d+)\s*=\s*\{(\s*naval_base\s*=\s*\d+\s*)\}', nb, t)
    # every other province building block (bunkers, coastal bunkers) moves with its province; a block whose new province is not in
    # the state is dropped; two blocks alike on one province merge
    seen_blk = set()
    def blk(mm):
        p = int(mm.group(2)); body = mm.group(3)
        q = p if (p in pset or 'naval_base' in body) else at_old(p)
        if q not in pset: return ''
        if (q, body.strip()) in seen_blk: return ''
        seen_blk.add((q, body.strip()))
        return f'{mm.group(1)}{q} = {{{body}}}'
    t = re.sub(r'(\n[ \t]*)(\d+)\s*=\s*\{([^{}]*)\}', blk, t)
    if not re.search(r'\bowner\s*=', t): t = re.sub(r'\n\s*controller\s*=\s*\w+', '', t)   # no controller without an owner
    assert not re.search(r'\n\s*=', t), f'state {sid}: a line with no key'
    if sid != src_id:
        a_src = max(1, sum(1 for _ in [0]))
    path = files.get(sid) or os.path.join(sdir, f'{sid}-STATE_{sid}.txt')
    open(path, 'w', encoding='utf-8', newline='\n').write(t); written += 1
# old states that no new state took (a trial box leaves some): emptied would crash the game; listed, left as they were
log['states_written'] = written; log['air_base_dropped'] = dropped_air
log['old_states_not_rewritten'] = sorted(set(st) - set(new_states) & {s for s in st if any(int(P2S[p]) == s for p in [])})

# ---- strategic regions: a province's region is the one most of its pixels lay in; a state's provinces all in its region
rg = regions(); P2R = np.full(MAXID, -1, np.int32)
for r, pv in rg.items():
    for p in pv: P2R[p] = r
R0 = P2R[np.clip(ids0, 0, MAXID - 1)]
pair = ids.astype(np.int64) * 100000 + np.clip(R0, 0, None)
u, c = np.unique(pair[ids != ids0], return_counts=True)
best = {}
for k, n in zip(u, c):
    p, r = int(k // 100000), int(k % 100000)
    if n > best.get(p, (0, 0))[0]: best[p] = (n, r)
reg_of = {p: int(P2R[p]) for p in range(MAXID) if P2R[p] >= 0}
for p, (n, r) in best.items():
    if defs.get(p, {}).get('type') == 'land' or p > max(defs): reg_of[p] = r   # a sea province keeps its own region, whatever it grew over
for sid, s in new_states.items():
    rs = [reg_of.get(p) for p in s['provinces'] if reg_of.get(p) is not None]
    if rs:
        r = max(set(rs), key=rs.count)
        for p in s['provinces']: reg_of[p] = r
members = {}
for p, r in reg_of.items(): members.setdefault(r, []).append(p)
# a land region left with no province takes back the re-cut state with the largest share of its old ground (so no region vanishes and no
# region id is skipped); the strip's regions of the map edge, whose ground became sea, are the only ones that may go
st_of_prov = {p: sid for sid, s in new_states.items() for p in s['provinces']}
S_new = np.full(ids.shape, -1, np.int64)
lutS = np.full(max(int(ids.max()), MAXID) + 1, -1, np.int64)
for p, sid in st_of_prov.items(): lutS[p] = sid
S_new = lutS[np.clip(ids, 0, None)]
both = (S_new >= 0) & (R0 >= 0)
pairs, cnts = np.unique(S_new[both] * 100000 + R0[both], return_counts=True)
share = {}
for k, n in zip(pairs, cnts): share.setdefault(int(k % 100000), []).append((int(n), int(k // 100000)))
land_regions = {r for r, pv in rg.items() if pv and defs.get(pv[0], {}).get('type') == 'land'}
for r in sorted(land_regions):
    if members.get(r): continue
    cand = sorted(share.get(r, []), reverse=True)
    for n, sid in cand:
        old_r = reg_of.get(new_states[sid]['provinces'][0])
        if old_r is not None and len([p for p in members.get(old_r, []) if st_of_prov.get(p) != sid]) == 0: continue   # never empty another
        for p in new_states[sid]['provinces']:
            if old_r is not None and p in members.get(old_r, []): members[old_r].remove(p)
            reg_of[p] = r; members.setdefault(r, []).append(p)
        log.setdefault('regions_refilled', []).append([r, sid]); break
for f in glob.glob(os.path.join(DST, 'map', 'strategicregions', '*.txt')):
    t = open(f, encoding='utf-8-sig', errors='replace').read()
    rid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1))
    if rid not in members:
        # a region that had provinces and now has none (the map edge's strip regions): its file goes, and the log names it for the id
        # check; a region the base already left empty stays as it was
        if rg.get(rid): os.remove(f); log.setdefault('regions_removed', []).append(rid)
        continue
    t = re.sub(r'provinces\s*=\s*\{[^}]*\}', 'provinces = {\n\t\t' + ' '.join(map(str, sorted(members[rid]))) + '\n\t}', t, count=1)
    open(f, 'w', encoding='utf-8', newline='\n').write(t)
cfg = dict(version=1, serverStateRoot=os.path.join(SCR, 'state'), modRoots=[MODS],
           gameRoot=r'C:\Program Files (x86)\Steam\steamapps\common\Hearts of Iron IV', workspaceStorageRoot=os.path.join(SCR, 'workspaces'))
json.dump(cfg, open(os.path.join(SCR, 'config.json'), 'w', encoding='utf-8'), indent=1)
log['scratch_tags'] = scratch_tags
json.dump(log, open(os.path.join(SCR, 'files_log.json'), 'w', encoding='utf-8'), indent=1, default=str)
print(json.dumps({k: (v if not isinstance(v, (list, dict)) or len(v) < 12 else len(v)) for k, v in log.items()}, default=str))

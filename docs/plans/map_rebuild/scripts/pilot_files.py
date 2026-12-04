"""Assemble the pilot's scratch mod root and the map tool calls (worker 6, 22 November 2026).

python pilot_files.py [SCRATCH]   (default C:\\zpilot)
  SCRATCH\\mods\\zinpilot\\   a copy of the live mod's map/, history/, common/, descriptor.mod and the two records, with relief E's map
                             files (C:\\zmap\\relief\\overlay_E\\files\\map) laid over it and then the pilot's planned files:
      map/provinces.bmp, heightmap.bmp, terrain.bmp, rivers.bmp, world_normal.bmp (E's formula: gradient of a sigma 1 blur, strength
      0.08), terrain/colormap_rgb_cityemissivemask_a.dds (new land takes the nearest land colour), railways.txt (rail steps between
      provinces that no longer touch re-routed over the new province graph), adjacencies.csv (impassable rows whose provinces no
      longer touch dropped; a new province pair that was more than 6 open steps apart before gets an impassable row, the skill's
      rule), buildings.txt (a naval base's sea province re-pointed to a sea province its state touches, nearest the base)
  SCRATCH\\calls\\pilot_1.json .. : hoi4.map_rewrite calls on workspace "zinpilot": record_world_outputs, the region moves, the
      definition changes, regenerate_map_positions (replace) for every changed province and state, record_world_outputs.
  SCRATCH\\config.json: the tool config for that root.
Reads the pilot's WORK outputs (pilot_build.py). Writes nothing in the repository."""
import os, sys, json, shutil, struct, collections, hashlib
import numpy as np
from scipy import ndimage as ndi
from pilot_common import *

SCR = sys.argv[1] if len(sys.argv) > 1 else r'C:\zpilot'
MODS = os.path.join(SCR, 'mods'); DST = os.path.join(MODS, 'zinpilot'); CALLS = os.path.join(SCR, 'calls')
if os.path.exists(DST): shutil.rmtree(DST)
os.makedirs(DST); os.makedirs(CALLS, exist_ok=True)
for d in ('map', 'history', 'common'):
    shutil.copytree(os.path.join(ROOT, d), os.path.join(DST, d))
for f in ('descriptor.mod', '.hoi4-agent-world.json', '.zin-content.json'):
    shutil.copy2(os.path.join(ROOT, f), os.path.join(DST, f))
for dp, dn, fn in os.walk(E_MAP):
    for f in fn:
        src = os.path.join(dp, f); rel = os.path.relpath(src, E_MAP)
        os.makedirs(os.path.dirname(os.path.join(DST, 'map', rel)), exist_ok=True); shutil.copy2(src, os.path.join(DST, 'map', rel))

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

ids0 = province_ids(); ids = np.load(os.path.join(WORK, 'ids_new.npy'))
hnew = np.load(os.path.join(WORK, 'height_new.npy')); TE2 = np.load(os.path.join(WORK, 'terrain_new.npy'))
RV2 = np.load(os.path.join(WORK, 'rivers_new.npy')); land = np.load(os.path.join(WORK, 'land_new.npy'))
land0 = cached('land.npy', None) if os.path.exists(os.path.join(WORK, 'land.npy')) else None
R = json.load(open(os.path.join(WORK, 'pilot_result.json'), encoding='utf-8'))
defs = {d['id']: d for d in definitions()}
log = {}

# ---- rasters
hdr, P = read_bmp(os.path.join(ROOT, 'map', 'provinces.bmp'))
col = np.zeros((max(defs) + 1, 3), np.uint8)
for i, d in defs.items(): col[i] = (d['b'], d['g'], d['r'])          # 24-bit BMP bytes are B, G, R
write_bmp(hdr, os.path.join(DST, 'map', 'provinces.bmp'), col[ids])
hh, _ = read_bmp(os.path.join(RELIEF, os.environ.get('PILOT_HEIGHTMAP', 'heightmap_candidate_E.bmp')))
write_bmp(hh, os.path.join(DST, 'map', 'heightmap.bmp'), np.clip(np.round(hnew), 0, 255).astype(np.uint8))
ht, _ = read_bmp(os.path.join(E_MAP, 'terrain.bmp')); write_bmp(ht, os.path.join(DST, 'map', 'terrain.bmp'), TE2.astype(np.uint8))
hr, _ = read_bmp(os.path.join(RELIEF, os.environ.get('PILOT_RIVERS', 'rivers_E3.bmp'))); write_bmp(hr, os.path.join(DST, 'map', 'rivers.bmp'), RV2.astype(np.uint8))
hn, Nold = read_bmp(os.path.join(E_MAP, 'world_normal.bmp'))
g = ndi.gaussian_filter(hnew.astype(np.float32), 1.0); gy, gx = np.gradient(g)
ny2, nx2 = Nold.shape[:2]
gx = gx.reshape(ny2, 2, nx2, 2).mean((1, 3)); gy = gy.reshape(ny2, 2, nx2, 2).mean((1, 3))
s = 0.08; vx, vy = -gx * s, -gy * s; l = np.sqrt(vx * vx + vy * vy + 1)
N = np.stack([127.5 + 127.5 / l, 127.5 + 127.5 * vy / l, 127.5 + 127.5 * vx / l], -1)
write_bmp(hn, os.path.join(DST, 'map', 'world_normal.bmp'), np.clip(np.round(N), 0, 255).astype(np.uint8))
log['normal_mean_abs_diff_vs_E'] = float(np.abs(np.clip(np.round(N), 0, 255).astype(np.int16) - Nold.astype(np.int16)).mean())
cpath = os.path.join(DST, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
cb = bytearray(open(cpath, 'rb').read())
C = np.frombuffer(bytes(cb[128:]), np.uint8).reshape(1280, 2560, 4).copy()
L0 = np.isin(ids0, [i for i, d in defs.items() if d['type'] == 'land'])
newl = land & ~L0
half_new = newl.reshape(1280, 2, 2560, 2).any((1, 3)); half_old = L0.reshape(1280, 2, 2560, 2).mean((1, 3)) > 0.5
# the colour map is stored top row first in this file (checked on E's file against the land mask below)
_, (iy, ix) = ndi.distance_transform_edt(~half_old, return_indices=True)
C[half_new] = C[iy[half_new], ix[half_new]]
cb[128:] = C.tobytes(); open(cpath, 'wb').write(bytes(cb))
log['colormap_px'] = int(half_new.sum())

# ---- province graphs (pixel adjacency, wrapping east-west)
def pairs(a):
    out = set()
    for u, v in ((a[:, :-1], a[:, 1:]), (a[:-1, :], a[1:, :]), (a[:, -1:], a[:, :1])):
        m = u != v
        if m.any(): out |= set(map(tuple, np.unique(np.stack([np.minimum(u[m], v[m]), np.maximum(u[m], v[m])], 1), axis=0).tolist()))
    return out
old_pairs, new_pairs = pairs(ids0), pairs(ids)
adj_lines = open(os.path.join(ROOT, 'map', 'adjacencies.csv'), encoding='utf-8', errors='replace', newline='').read().split('\r\n')
imp_old = set()
for ln in adj_lines[1:]:
    f = ln.split(';')
    if len(f) > 2 and f[0].lstrip('-').isdigit() and f[2] == 'impassable': imp_old.add((min(int(f[0]), int(f[1])), max(int(f[0]), int(f[1]))))
landset = {i for i, d in defs.items() if d['type'] == 'land'}
def graph(prs, cut):
    gr = collections.defaultdict(set)
    for u, v in prs:
        if u in landset and v in landset and (u, v) not in cut: gr[u].add(v); gr[v].add(u)
    return gr
g_old = graph(old_pairs, imp_old)
changed = set(np.unique(ids[ids != ids0]).tolist()) | set(np.unique(ids0[ids != ids0]).tolist())
def dist_le(gr, a, b, k):
    seen = {a}; fr = [a]
    for d in range(k):
        nx_ = []
        for x in fr:
            for y in gr[x]:
                if y == b: return True
                if y not in seen: seen.add(y); nx_.append(y)
        fr = nx_
    return False
# impassable pairs by geometry: a pair is impassable where most of its shared border lies within 3 px of today's impassable lines
# (provinces moved bodily in the pilot, so their distance on today's graph says nothing)
def border_pairs(a):
    out = []
    for (u, v, sl) in ((a[:, :-1], a[:, 1:], (slice(None), slice(0, -1))), (a[:-1, :], a[1:, :], (slice(0, -1), slice(None)))):
        m = u != v
        yy, xx = np.nonzero(m)
        out.append((np.minimum(u[m], v[m]), np.maximum(u[m], v[m]), yy, xx))
    return out
# the Wall's impassable line inside the pilot follows relief E's crest (relief_run_E.json "wall"): every Great Wall row of a
# changed province is dropped, and a pair whose shared border lies mostly within 5 px of E's crest gets one
from skimage.draw import line as draw_line
crest = np.zeros(ids0.shape, bool)
pts = [(int(round(x_)), int(round(y_))) for x_, y_, *_ in run_E()['wall']]
for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
    rr, cc = draw_line(ya, xa, yb, xb); crest[rr, cc] = True
near_line = ndi.binary_dilation(crest, iterations=5)
tot, on = collections.Counter(), collections.Counter()
for lo, hi, yy, xx in border_pairs(ids):
    sel = np.isin(lo, list(changed)) | np.isin(hi, list(changed))
    for a_, b_, y_, x_ in zip(lo[sel], hi[sel], yy[sel], xx[sel]):
        tot[(int(a_), int(b_))] += 1; on[(int(a_), int(b_))] += int(near_line[y_, x_])
wall_rows = set()
for ln in adj_lines[1:]:
    f = ln.split(';')
    if len(f) > 2 and f[0].lstrip('-').isdigit() and f[2] == 'impassable' and 'Great Wall' in ln: wall_rows.add((min(int(f[0]), int(f[1])), max(int(f[0]), int(f[1]))))
# each province's side of the crest (the crest runs north to south: east or west of its x at that row, by most of its land)
cy = np.array([y_ for _, y_ in pts], float); cx = np.array([x_ for x_, _ in pts], float); o_ = np.argsort(cy)
side_of = {}
for p_ in changed:
    yy_, xx_ = np.nonzero(ids == p_)
    if len(yy_) == 0: continue
    if yy_.max() < cy.min() - 20 or yy_.min() > cy.max() + 20: continue
    side_of[p_] = int(np.sign(np.mean(xx_ - np.interp(yy_, cy[o_], cx[o_]))))
def across(pr): return pr[0] in side_of and pr[1] in side_of and side_of[pr[0]] != side_of[pr[1]]
new_imp = {pr for pr, n in tot.items() if pr[0] in landset and pr[1] in landset and pr not in imp_old and across(pr)}
imp_now = {p for p in imp_old if p in new_pairs and not (p in wall_rows and (p[0] in changed or p[1] in changed))}
imp_now |= {pr for pr in new_imp} | {pr for pr in tot if pr in wall_rows and across(pr)}
new_imp = imp_now - imp_old
# the gates of relief E stay open: a pair whose shared border passes within 8 px of a gate is not impassable
gates = [(float(gx_), float(gy_)) for _, gx_, gy_, *_ in run_E()['gates']]
gate_pairs = set()
for lo, hi, yy, xx in border_pairs(ids):
    for gx_, gy_ in gates:
        near = (xx - gx_) ** 2 + (yy - gy_) ** 2 < 64
        gate_pairs |= {(int(a_), int(b_)) for a_, b_ in zip(lo[near], hi[near])}
imp_now -= gate_pairs; new_imp -= gate_pairs
log['gate_pairs_opened'] = sorted(gate_pairs)
# no province walled in on every land side: open its longest border with its own realm (or its longest border at all)
own_ = ownership(); st_ = state_files(); p2s_ = {p: s for s, v in st_.items() for p in v['provinces']}
nbrs = collections.defaultdict(dict)
for pr, n in tot.items():
    nbrs[pr[0]][pr[1]] = n; nbrs[pr[1]][pr[0]] = n
opened_enclosed = []
for p_, nb in nbrs.items():
    if p_ not in landset: continue
    land_nb = {q: n for q, n in nb.items() if q in landset}
    if land_nb and all((min(p_, q), max(p_, q)) in imp_now for q in land_nb):
        same = {q: n for q, n in land_nb.items() if own_.get(p2s_.get(q)) == own_.get(p2s_.get(p_))}
        q = max(same or land_nb, key=(same or land_nb).get)
        imp_now.discard((min(p_, q), max(p_, q))); new_imp.discard((min(p_, q), max(p_, q))); opened_enclosed.append([p_, q])
log['enclosed_opened'] = opened_enclosed
log['wall_leaks'] = sorted(pr for pr in tot if across(pr) and pr not in imp_now and pr not in gate_pairs and pr[0] in landset and pr[1] in landset)
dropped = [p for p in imp_old if p not in imp_now]
out_lines = [adj_lines[0]]
for ln in adj_lines[1:]:
    f = ln.split(';')
    if len(f) > 2 and f[0].lstrip('-').isdigit() and f[2] == 'impassable' and (min(int(f[0]), int(f[1])), max(int(f[0]), int(f[1]))) in dropped: continue
    out_lines.append(ln)
tail = [] if out_lines[-1] != '' else [out_lines.pop()]
example = next((ln for ln in adj_lines if ';impassable;' in ln), None)
for u, v in sorted(new_imp):
    out_lines.append(f'{u};{v};impassable;-1;-1;-1;-1;-1;;Great Wall of Aenor')
open(os.path.join(DST, 'map', 'adjacencies.csv'), 'w', encoding='utf-8', newline='').write('\r\n'.join(out_lines + tail))
log['impassable_rows_dropped'] = len(dropped); log['impassable_rows_added'] = len(new_imp); log['impassable_example'] = example

# ---- railways: re-route steps whose provinces no longer touch, over land, never across an impassable pair
g_new = graph(new_pairs, imp_now)
def path(a, b):
    prev = {a: None}; fr = [a]
    while fr:
        nx_ = []
        for x in fr:
            for y in sorted(g_new[x]):
                if y in prev: continue
                prev[y] = x
                if y == b:
                    out = [b]
                    while prev[out[-1]] is not None: out.append(prev[out[-1]])
                    return out[::-1]
                nx_.append(y)
        fr = nx_
        if len(prev) > 40000: break
    return None
rail_src = open(os.path.join(DST, 'map', 'railways.txt'), encoding='utf-8', newline='').read()
nl = '\r\n' if '\r\n' in rail_src else '\n'
rails_out, rerouted, failed = [], 0, []
for ln in rail_src.split(nl):
    f = ln.split()
    if len(f) < 3: rails_out.append(ln); continue
    lvl, pv = f[0], [int(x) for x in f[2:]]
    seq = [pv[0]]; bad = False
    for a, b in zip(pv, pv[1:]):
        if (min(a, b), max(a, b)) in new_pairs and (min(a, b), max(a, b)) not in imp_now: seq.append(b); continue
        pth = path(a, b)
        if pth is None: failed.append([a, b]); bad = True; seq.append(b); continue
        seq += pth[1:]; rerouted += 1
    dedup = [seq[0]] + [x for i, x in enumerate(seq[1:], 1) if x != seq[i - 1]]
    rails_out.append(f'{lvl} {len(dedup)} ' + ' '.join(map(str, dedup)))
open(os.path.join(DST, 'map', 'railways.txt'), 'w', encoding='utf-8', newline='').write(nl.join(rails_out))
log['rail_steps_rerouted'] = rerouted; log['rail_steps_failed'] = failed

# ---- naval bases: the sea province the base opens onto must touch the state
st = state_files(); p2s = {p: s for s, v in st.items() for p in v['provinces']}
sea_ids = {i for i, d in defs.items() if d['type'] == 'sea'}
sea_cent = {}
ys, xs = np.nonzero(np.isin(ids, list(sea_ids)))
for i in sea_ids: pass
bpath = os.path.join(DST, 'map', 'buildings.txt')
bsrc = open(bpath, encoding='utf-8', newline='').read(); bnl = '\r\n' if '\r\n' in bsrc else '\n'
out, fixed = [], []
touch = collections.defaultdict(set)
for u, v in new_pairs:
    if u in sea_ids and v in landset: touch[v].add(u)
    if v in sea_ids and u in landset: touch[u].add(v)
cent_cache = {}
def centroid(p):
    if p not in cent_cache:
        yy, xx = np.nonzero(ids == p); cent_cache[p] = (xx.mean(), yy.mean()) if len(yy) else (0, 0)
    return cent_cache[p]
changed_states = {p2s[p] for p in changed if p in p2s}
for ln in bsrc.split(bnl):
    f = ln.split(';')
    if len(f) >= 7 and f[1] == 'naval_base_spawn' and f[0].isdigit() and int(f[0]) in changed_states and int(f[6]) > 0:
        sid, sea = int(f[0]), int(f[6])
        ok = any(sea in touch[p] for p in st[sid]['provinces'])
        if not ok:
            x, z = float(f[2]), float(f[4]); yb = H - z
            cand = sorted({q for p in st[sid]['provinces'] for q in touch[p]}, key=lambda q: (centroid(q)[0] - x) ** 2 + (centroid(q)[1] - yb) ** 2)
            if cand: fixed.append([sid, sea, cand[0]]); f[6] = str(cand[0]); ln = ';'.join(f)
            else: fixed.append([sid, sea, None])
    out.append(ln)
open(bpath, 'w', encoding='utf-8', newline='').write(bnl.join(out))
log['naval_rows_repointed'] = fixed

# ---- map tool calls
ops_head = [dict(id='pilot_adopt', kind='record_world_outputs', summary='adopt relief E and the pilot rasters and files')]
rops = []
p2r = {p: r for r, v in regions().items() for p in v}
for i, mv in enumerate(R['region_moves']):
    by_src = collections.defaultdict(list)
    for p in mv['provinces']: by_src[p2r[p]].append(p)
    for src, pv in by_src.items():
        if src == mv['to_region']: continue
        rops.append(dict(id=f'pilot_region_{mv["state"]}_{src}', kind='move_region_provinces', sourceRegionId=src, targetRegionId=mv['to_region'], provinceIds=pv, distribution='move-membership'))
dops = [dict(id=f'pilot_def_{d["id"]}', kind='update_province_definition', provinceId=d['id'], changes=dict(terrain=d['terrain'], coastal=d['coastal'] == 'true')) for d in R['definition']]
land_changed = sorted(p for p in changed if p in landset)
states_changed = sorted({p2s[p] for p in land_changed if p in p2s})
tail_ops = [dict(id='pilot_positions', kind='regenerate_map_positions', provinceIds=land_changed, stateIds=states_changed, mode='replace'),
            dict(id='pilot_adopt_end', kind='record_world_outputs')]
body = rops + dops
calls = []
chunk = ops_head + body[:97]
calls.append(chunk); body = body[97:]
while body: calls.append(body[:98]); body = body[98:]
calls.append(tail_ops)
for i, c in enumerate(calls, 1):
    json.dump(dict(tool='hoi4.map_rewrite', arguments=dict(workspaceId=os.environ.get('PILOT_WORKSPACE', 'mod_zinpilot_fd7152b10652'), preview=False, operations=c, requestKey=f'zinpilot-{i}-' + hashlib.sha256(json.dumps(c, sort_keys=True).encode()).hexdigest()[:16])),
              open(os.path.join(CALLS, f'pilot_{i}.json'), 'w', encoding='utf-8'), indent=1)
cfg = dict(version=1, serverStateRoot=os.path.join(SCR, 'state'), modRoots=[MODS],
           gameRoot=r'C:\Program Files (x86)\Steam\steamapps\common\Hearts of Iron IV', workspaceStorageRoot=os.path.join(SCR, 'workspaces'))
json.dump(cfg, open(os.path.join(SCR, 'config.json'), 'w', encoding='utf-8'), indent=1)
log['calls'] = [len(c) for c in calls]; log['land_changed'] = len(land_changed); log['states_changed'] = len(states_changed)
json.dump(log, open(os.path.join(SCR, 'files_log.json'), 'w', encoding='utf-8'), indent=1, default=str)
print(json.dumps({k: (v if not isinstance(v, list) or len(v) < 8 else f'{len(v)} items') for k, v in log.items()}, default=str))

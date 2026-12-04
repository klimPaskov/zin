"""Write K217 B: the side-edge strip becomes sea that runs through the wrap; the stretches with land behind stay as capes.
python k217_build.py OUTDIR          (reads the live mod; writes OUTDIR/stage_<n>/map/* rasters, OUTDIR/calls/wa_<n>.json, report)

The strip is the approved layout's side band: the impassable states touching the west or east edge (83), every province within
STRIP px of its edge. A strip province turns to sea unless at least half of its pixels lie within REACH px of land beyond the
strip (land behind it); the rest stay as capes. On the two edges stitched together (east edge, then west edge, as the game wraps
them) the cape land is smoothed with noise (GAUSS, NOISE), so a cape ends rounded and ragged short of the line where the other
side is sea, never in a ruled end; the cape pixels taken go to the nearest new sea province. New sea: heightmap from the nearest
old sea (at most SEA_MAX), terrain index 15 (ocean), no river. Capes: the colour map runs to one mist tone (0 at the band's
inner edge, 1 at the wrap line) and the outer half takes one common terrain index.
Calls: per call one raster stage (cumulative) adopted first, then the conversions of whole states (type sea, ocean, continent
0, state membership removed), the region moves into the nearest sea region, and for every state the call empties a new state
with that id split off a cape state (so no state id moves; K217, the lead's (a)). The last calls: the capes and the new states
unowned, positions regenerated, the record adopted."""
import csv, json, os, re, struct, sys
from collections import defaultdict
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'docs', 'plans', 'map_style', 't0'))
import t0_lib as L
OUT = os.path.abspath(sys.argv[1])
STRIP, REACH, EDGE_TOUCH = 90, 100, 8
GAUSS, NOISE, NOISE_SCALE = 5.0, 0.16, 6
SETBACK_MIN, SETBACK_MAX, SETBACK_WAVE, SETBACK_RAMP, SETBACK_JAG = 4, 30, 37, 61, 14   # px a cape stands back from the line where across is sea
KEEP_RIM = 9                          # px of cape kept along the band's inner edge
CAPE_MIN_PX = 20                     # a cape province left with fewer px goes under whole
SEA_LINE, SEA_MAX, OCEAN_INDEX = 95, 90, 15
OPS_PER_CALL = 90
CONV_STATES = 6                       # states turned to sea per call at most (fewer when the call would pass 100 operations)
rng = np.random.default_rng(217)


def read_bmp(path):
    b = open(path, 'rb').read()
    off = struct.unpack_from('<I', b, 10)[0]; w, h = struct.unpack_from('<ii', b, 18); bpp = struct.unpack_from('<H', b, 28)[0]
    stride = ((w * bpp // 8) + 3) & ~3
    raw = np.frombuffer(b, np.uint8, abs(h) * stride, off).reshape(abs(h), stride)
    a = raw[:, :w * 3].reshape(abs(h), w, 3) if bpp == 24 else raw[:, :w]
    return b, off, w, h, stride, bpp, (a[::-1] if h > 0 else a).copy()


def write_bmp(src, path, arr):
    b, off, w, h, stride, bpp = src[:6]
    rows = arr[::-1] if h > 0 else arr
    buf = np.zeros((abs(h), stride), np.uint8); buf[:, :w * (bpp // 8)] = rows.reshape(abs(h), -1)
    out = bytearray(b); out[off:off + abs(h) * stride] = buf.tobytes(); open(path, 'wb').write(bytes(out))


P = read_bmp(os.path.join(ROOT, 'map', 'provinces.bmp')); prov = P[6]
Hm = read_bmp(os.path.join(ROOT, 'map', 'heightmap.bmp')); hm = Hm[6].astype(np.int32)
Tr = read_bmp(os.path.join(ROOT, 'map', 'terrain.bmp')); ter = Tr[6]
Rv = read_bmp(os.path.join(ROOT, 'map', 'rivers.bmp')); riv = Rv[6]
H, W = hm.shape
key = (prov[..., 2].astype(np.uint32) << 16) | (prov[..., 1].astype(np.uint32) << 8) | prov[..., 0]
cid, rgb, ptype = {}, {}, {}
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 6 and r[0].isdigit():
        p = int(r[0]); cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = p; rgb[p] = (int(r[1]), int(r[2]), int(r[3])); ptype[p] = r[4]
ks = np.array(sorted(cid), np.uint32); vs = np.array([cid[k] for k in sorted(cid)], np.int32)
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
sp, pst, imp, vps, owner = {}, {}, {}, set(), {}
for f in os.listdir(os.path.join(ROOT, 'history', 'states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(ROOT, 'history', 'states', f), encoding='utf-8-sig').read()
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1)); imp[sid] = bool(re.search(r'impassable\s*=\s*yes', t))
    o = re.search(r'\bowner\s*=\s*(\w+)', t); owner[sid] = o.group(1) if o else None
    sp[sid] = [int(p) for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split()]
    for p in sp[sid]: pst[p] = sid
    for m in re.finditer(r'victory_points\s*=\s*\{\s*(\d+)', t): vps.add(int(m.group(1)))
region_of = {}
for f in os.listdir(os.path.join(ROOT, 'map', 'strategicregions')):
    t = open(os.path.join(ROOT, 'map', 'strategicregions', f), encoding='utf-8-sig', errors='replace').read()
    m = re.search(r'\bid\s*=\s*(\d+)', t)
    if not m: continue
    rid = int(m.group(1))
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): region_of[int(p)] = rid
report = {}
# ---------------------------------------------------------------- the strip and its fate
xs = np.arange(W)[None, :]
in_strip = np.broadcast_to((xs < STRIP) | (xs >= W - STRIP), (H, W))
n_id = int(ids.max()) + 1
px_all = np.bincount(ids.ravel(), minlength=n_id); px_in = np.bincount(ids[in_strip], minlength=n_id)
band = {s for s in sp if imp.get(s) and all(px_all[p] and px_in[p] == px_all[p] for p in sp[s])}     # impassable, wholly in the strip
band_px = np.isin(ids, [p for s in band for p in sp[s]])
land = hm >= SEA_LINE
inland = land & ~in_strip
# backed: reached from land beyond the strip on its own side within REACH steps over land (land reached only across the wrap
# line would stand as islets once the other side's cape is set back from the line)
WIN = STRIP + REACH
reach = np.zeros((H, W), bool)
reach[:, :WIN] = ndimage.binary_dilation(inland[:, :WIN], iterations=REACH, mask=land[:, :WIN])
reach[:, W - WIN:] = ndimage.binary_dilation(inland[:, W - WIN:], iterations=REACH, mask=land[:, W - WIN:])
near = band_px & reach
cnt = np.bincount(ids[band_px], minlength=n_id); ncnt = np.bincount(ids[near], minlength=n_id)
band_provs = sorted({p for s in band for p in sp[s]})
to_sea = {p for p in band_provs if ncnt[p] < 0.5 * cnt[p]}
capes = set(band_provs) - to_sea
# ---------------------------------------------------------------- pixels, on the two edges stitched (east | west)
S2 = 2 * STRIP
def stitch(a): return np.concatenate([a[:, W - STRIP:], a[:, :STRIP]], 1)
def unstitch(full, s): full = full.copy(); full[:, W - STRIP:] = s[:, :STRIP]; full[:, :STRIP] = s[:, STRIP:]; return full
def full_x(x): return W - STRIP + x if x < STRIP else x - STRIP
def smooth_rows(v, n=SETBACK_RAMP): return np.convolve(v.astype(float), np.ones(n) / n, mode='same')
EIGHT = np.ones((3, 3))
def pieces(m): return ndimage.label(m, EIGHT)[1]
sid_ = stitch(ids); sland = stitch(land); scape = np.isin(sid_, list(capes))
other_land = sland & ~np.isin(sid_, band_provs)
noise = np.asarray(Image.fromarray((rng.random((H // NOISE_SCALE + 1, S2 // NOISE_SCALE + 1)) * 255).astype(np.uint8)).resize((S2, H), Image.BICUBIC)) / 255.0 - 0.5
field = ndimage.gaussian_filter((scape | other_land).astype(float), GAUSS, mode='nearest') + NOISE * noise
cape_land = scape & (field > 0.5)
# set back from the wrap line, by a ragged distance, wherever the other side of the line is sea
held = cape_land | other_land
opp_for_west, opp_for_east = smooth_rows(~held[:, STRIP - 1]), smooth_rows(~held[:, STRIP])
def wave(n):                                           # random values every n rows, eased between
    knots = np.arange(0, H + n, n); v = rng.random(len(knots)); return np.interp(np.arange(H), knots, v)
t1 = 0.25 * wave(SETBACK_WAVE // 4) + 0.35 * wave(SETBACK_WAVE) + 0.40 * wave(SETBACK_WAVE * 3)     # a coast's mix of small and large bays
T = SETBACK_MIN + (SETBACK_MAX - SETBACK_MIN) * np.clip((t1 - 0.2) / 0.6, 0, 1)
col = np.arange(S2)[None, :]
jag = SETBACK_JAG * noise                              # the same 2-D noise as the smoothing: the coast frays, it never runs ruled
# never so deep that the band's own inner edge (straight in places) becomes the coast: at least KEEP_RIM px of cape stay
dseam = np.where(col >= STRIP, col - STRIP, STRIP - 1 - col) + np.zeros((H, 1), int)
inner_w = np.where(scape & (col >= STRIP), dseam, 0).max(1); inner_e = np.where(scape & (col < STRIP), dseam, 0).max(1)
lim_w = np.maximum(inner_w - KEEP_RIM, 0)[:, None] + 3 * noise; lim_e = np.maximum(inner_e - KEEP_RIM, 0)[:, None] + 3 * noise
cut = ((col >= STRIP) & (dseam < np.minimum((T * opp_for_west)[:, None] + jag * opp_for_west[:, None], lim_w))) | \
      ((col < STRIP) & (dseam < np.minimum((T * opp_for_east)[:, None] + jag * opp_for_east[:, None], lim_e)))
cape_land &= ~cut
# a cape province left with under CAPE_MIN_PX goes under whole; one cut in pieces keeps its largest piece
went = set()
for p in capes:
    m = sid_ == p; r = cape_land & m
    if r.sum() < CAPE_MIN_PX: went.add(p); cape_land[m] = False; continue      # drowning whole provinces would bare their straight edges
    lab, nl = ndimage.label(r, EIGHT)
    if nl > 1:
        big = 1 + int(np.argmax(np.bincount(lab.ravel())[1:])); cape_land[m & (lab != big)] = False
to_sea |= went; capes -= went
assert not (to_sea & vps), 'a victory point would go under the sea'
ssea = np.isin(sid_, list(to_sea))
taken = scape & ~cape_land & ~ssea                     # cape pixels taken by the sea: to the nearest new sea province
new_sid = sid_.copy()
SIDE_OF = np.broadcast_to(np.arange(S2)[None, :] >= STRIP, (H, S2))
for lo, hi in ((0, STRIP), (STRIP, S2)):              # each side of the wrap line on its own: no province may cross it
    _, (iy, ix) = ndimage.distance_transform_edt(~ssea[:, lo:hi], return_indices=True); t = taken[:, lo:hi]; ns = new_sid[:, lo:hi]; ns[t] = sid_[:, lo:hi][iy[t], ix[t]]
for p in np.unique(new_sid[taken]):                    # a sea province in pieces: its stray pieces go to the sea province round them
    lab, nl = ndimage.label(new_sid == p, EIGHT)
    if nl < 2: continue
    big = 1 + int(np.argmax(np.bincount(lab.ravel())[1:]))
    for i in range(1, nl + 1):
        if i == big: continue
        piece = lab == i; ring = ndimage.binary_dilation(piece, EIGHT) & ~piece & np.isin(new_sid, list(to_sea)) & (new_sid != p) & (SIDE_OF == SIDE_OF[piece][0])
        if ring.any(): new_sid[piece] = np.bincount(new_sid[ring]).argmax()
        else: new_sid[piece] = sid_[piece]           # a pocket inside the cape's land: it stays land
for p in set(np.unique(new_sid[new_sid != sid_]).tolist()) | set(np.unique(sid_[new_sid != sid_]).tolist()):
    lab, nl = ndimage.label(new_sid == p, EIGHT)         # anything still in pieces: the stray taken pixels go back to their land
    if nl < 2: continue
    big = 1 + int(np.argmax(np.bincount(lab.ravel())[1:]))
    stray = (lab > 0) & (lab != big) & (new_sid != sid_); new_sid[stray] = sid_[stray]
for p in [int(q) for q in np.unique(new_sid[ssea | scape]) if q in to_sea]:   # last pass: a sea province's small pieces join the sea round them
    lab, nl = ndimage.label(new_sid == p, EIGHT)
    if nl < 2: continue
    big = 1 + int(np.argmax(np.bincount(lab.ravel())[1:]))
    for i in range(1, nl + 1):
        if i == big: continue
        piece = lab == i; ring = ndimage.binary_dilation(piece, EIGHT) & ~piece & (new_sid != p) & (SIDE_OF == SIDE_OF[piece][0])
        sea_ring = ring & np.isin(new_sid, list(to_sea))
        new_sid[piece] = np.bincount(new_sid[sea_ring if sea_ring.any() else ring]).argmax()
# railways: every step between two provinces that stay land must keep its contact (MAP_RAILWAY_DISJOINT); the lines through the
# new sea go whole and their land runs come back (below), so their steps count too
def adj_pairs(idn):
    out = set()
    for a, b in ((idn, np.roll(idn, -1, 1)), (idn[:-1], idn[1:])):
        m = a != b; lo = np.minimum(a[m], b[m]).astype(np.int64); hi = np.maximum(a[m], b[m]).astype(np.int64)
        out |= set(np.unique(lo * 100000 + hi).tolist())
    return out
rail_lines = [[int(x) for x in l.split()[2:]] for l in open(os.path.join(ROOT, 'map', 'railways.txt'), encoding='utf-8-sig') if len(l.split()) > 3]
def live_steps(conv_set):
    st = set()
    for v in rail_lines:
        runs = [v] if not any(p in conv_set for p in v) else []
        for r in runs: st |= {min(a, b) * 100000 + max(a, b) for a, b in zip(r, r[1:])}
    return st
def kept_steps():                 # every step whose two ends stay land: a line lives on until the call that turns one of its provinces
    st = set()                    # to sea, so its steps must hold in every stage before that, not only at the end
    for v in rail_lines:
        st |= {min(a, b) * 100000 + max(a, b) for a, b in zip(v, v[1:]) if a not in to_sea and b not in to_sea}
    return st
need = kept_steps()
ends = sorted({c // 100000 for c in need} | {c % 100000 for c in need})       # a province on a kept railway step keeps every pixel
back = (new_sid != sid_) & np.isin(sid_, ends); rail_reverts = int(back.sum()); new_sid[back] = sid_[back]
for p in [int(q) for q in np.unique(new_sid[ssea | scape]) if q in to_sea]:   # the pieces that leaves: the sea round them, else back to land
    lab, nl = ndimage.label(new_sid == p, EIGHT)
    if nl < 2: continue
    big = 1 + int(np.argmax(np.bincount(lab.ravel())[1:]))
    for i in range(1, nl + 1):
        if i == big: continue
        piece = lab == i; ring = ndimage.binary_dilation(piece, EIGHT) & ~piece & (new_sid != p) & (SIDE_OF == SIDE_OF[piece][0])
        sea_ring = ring & np.isin(new_sid, list(to_sea))
        if sea_ring.any(): new_sid[piece] = np.bincount(new_sid[sea_ring]).argmax()
        else: new_sid[piece & (new_sid != sid_)] = sid_[piece & (new_sid != sid_)]
lost = need - adj_pairs(unstitch(ids, new_sid))
assert not lost, f'railway steps without contact: {sorted(divmod(c, 100000) for c in lost)[:10]}'
report['rail_contact_px_kept'] = rail_reverts
taken = new_sid != sid_
emptied = sorted(s for s in band if all(p in to_sea for p in sp[s]))
report.update(band_states=len(band), band_provinces=len(band_provs), to_sea=len(to_sea), capes=len(capes), capes_gone_under=len(went),
              emptied_states=len(emptied), cape_px_taken=int(taken.sum()))
ids_new = unstitch(ids, new_sid)
s_sea = np.isin(new_sid, list(to_sea)); s_cape = np.isin(new_sid, list(capes))
sea_new = unstitch(np.zeros((H, W), bool), s_sea); cape_full = unstitch(np.zeros((H, W), bool), s_cape)
# heights: the nearest old sea, kept under the sea line
old_sea = hm < SEA_LINE
_, (sy, sx) = ndimage.distance_transform_edt(~old_sea, return_indices=True)
hm_new = hm.copy(); hm_new[sea_new] = np.minimum(hm[sy[sea_new], sx[sea_new]], SEA_MAX)
ter_new = ter.copy(); ter_new[sea_new] = OCEAN_INDEX
riv_new = riv.copy(); report['river_px_in_new_sea'] = int((riv[sea_new] < 250).sum()); riv_new[sea_new] = 255
# the capes' mist: weight 0 at the band's inner edge (per row), 1 at the wrap line; colour map (half size) and terrain index
dseam_s = np.abs(np.arange(S2) - (STRIP - 0.5))[None, :] - 0.5 + np.zeros((H, 1))
depth = np.where(s_cape, dseam_s, 0).max(1, keepdims=True) + 1
w_s = np.where(s_cape, np.clip(1 - dseam_s / depth, 0, 1), 0); w_s = 3 * w_s ** 2 - 2 * w_s ** 3
wmist = unstitch(np.zeros((H, W)), w_s)
cm_path = os.path.join(ROOT, 'map', 'terrain', 'colormap_rgb_cityemissivemask_a.dds')
cm = L.dds_read_top(cm_path).astype(float); ch, cw = cm.shape[:2]
wm = np.asarray(Image.fromarray((wmist * 255).astype(np.uint8)).resize((cw, ch), Image.BILINEAR)) / 255.0
cmask = wm > 0.01
mist = cm[cmask][:, :3].mean(0); mist = mist * 0.55 + mist.mean() * 0.45 + 18
cm2 = cm.copy(); cm2[..., :3] = cm[..., :3] * (1 - wm[..., None]) + mist * wm[..., None]
report['mist_rgb'] = mist.round().tolist()
tvals, tcnt = np.unique(ter[cape_full], return_counts=True); common = int(tvals[np.argmax(tcnt)])
tnoise = np.asarray(Image.fromarray((rng.random((H // 8 + 1, W // 8 + 1)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)) / 255.0 - 0.5
ter_mist = cape_full & (wmist > 0.5 + 0.3 * tnoise)
report['cape_terrain_index'] = common
wpath = os.path.join(ROOT, 'map', 'terrain', 'colormap_water_0.dds'); wh = L.dds_header(wpath)
report['water_colormap'] = [wh['fourcc'].decode('latin1', 'replace'), wh['w'], wh['h']]
# ---------------------------------------------------------------- checks
chk = {}
touched = set(np.unique(sid_[taken]).tolist()) | set(np.unique(new_sid[taken]).tolist())
chk['provinces_not_one_piece'] = [(int(p), 'sea' if p in to_sea else 'cape' if p in capes else 'other', pieces(sid_ == p), pieces(new_sid == p),
                                    sorted(np.bincount(ndimage.label(new_sid == p, EIGHT)[0].ravel())[1:].tolist())) for p in touched if pieces(new_sid == p) != 1]
both = set(np.unique(new_sid[:, :STRIP]).tolist()) & set(np.unique(new_sid[:, STRIP:]).tolist())
both_before = set(np.unique(sid_[:, :STRIP]).tolist()) & set(np.unique(sid_[:, STRIP:]).tolist())
chk['provinces_across_the_wrap_line'] = sorted(both - both_before)
assert not chk['provinces_across_the_wrap_line'], chk['provinces_across_the_wrap_line']
chk['sea_on_land_heights'] = int((sea_new & (hm_new >= SEA_LINE)).sum())
chk['cape_px'] = int(cape_full.sum()); chk['new_sea_px'] = int(sea_new.sum())
t = open(os.path.join(ROOT, 'map', 'supply_nodes.txt'), encoding='utf-8-sig').read().split('\n')
chk['supply_nodes_in_new_sea'] = [l for l in t if len(l.split()) > 1 and int(l.split()[1]) in to_sea]
t = open(os.path.join(ROOT, 'map', 'railways.txt'), encoding='utf-8-sig').read().split('\n')
chk['railways_through_new_sea'] = sum(1 for l in t if any(int(v) in to_sea for v in l.split()[2:] if v.isdigit()))
ports = [l for l in open(os.path.join(ROOT, 'map', 'buildings.txt'), encoding='utf-8-sig').read().split('\n') if 'naval_base' in l]
chk['naval_bases_of_new_sea_states'] = sum(1 for l in ports if l.split(';')[0].isdigit() and int(l.split(';')[0]) in emptied)
chk['naval_base_sea_refs_into_new_sea'] = sum(1 for l in ports if l.split(';')[-1].strip().isdigit() and int(l.split(';')[-1]) in to_sea)
adj = list(csv.reader(open(os.path.join(ROOT, 'map', 'adjacencies.csv'), encoding='utf-8-sig', errors='replace'), delimiter=';'))
chk['adjacency_rows_on_new_sea'] = sum(1 for r in adj[1:] if len(r) > 1 and r[0].lstrip('-').isdigit() and r[1].lstrip('-').isdigit() and (int(r[0]) in to_sea or int(r[1]) in to_sea))
report['checks'] = chk
# ---------------------------------------------------------------- per province: centre (stitched), target sea region
n_id = int(ids.max()) + 1
yy, xx = np.indices(new_sid.shape)
cnt_s = np.bincount(new_sid.ravel(), minlength=n_id)
cy_s = np.bincount(new_sid.ravel(), yy.ravel(), minlength=n_id) / np.maximum(cnt_s, 1)
cy_old = np.bincount(sid_.ravel(), yy.ravel(), minlength=n_id) / np.maximum(np.bincount(sid_.ravel(), minlength=n_id), 1)
target = {}
for p in to_sea:
    py, px = np.nonzero(new_sid == p); k = len(py) // 2
    y, x = int(py[k]), full_x(int(px[k]))
    target[p] = region_of[int(ids[sy[y, x], sx[y, x]])]
report['target_regions'] = sorted(set(target.values()))
# ---------------------------------------------------------------- fills for the emptied state ids
kept_band = [s for s in band if s not in emptied]
avail = {s: sorted([p for p in sp[s] if p in capes], key=lambda p: cy_s[p]) for s in kept_band}
cy_state = {s: float(np.mean([cy_s[p] for p in avail[s]])) for s in kept_band}
# when the capes run short: unowned impassable states elsewhere (wild land: one more state line inside it), split the same way
cy_full = np.bincount(ids.ravel(), np.indices(ids.shape)[0].ravel(), minlength=n_id) / np.maximum(px_all, 1)
wild = [s for s in sp if s not in band and owner.get(s) is None and len(sp[s]) > 1]      # the unowned lands (none of them is impassable)
for s in wild: avail[s] = sorted(sp[s], key=lambda p: cy_full[p]); cy_state[s] = float(np.mean([cy_full[p] for p in sp[s]]))
# The tool refuses to turn a state's last land province to sea (MAP_PROVINCE_TYPE_DISTRIBUTION_INCONSISTENT) and keeps the state,
# so a state the sea would empty first takes one cape province from a donor (move_state_provinces), in the same call: no state
# id is freed or moved. The donor is a cape state of the same strategic region where one exists (else the province moves region).
fills = {}
for e in emptied:
    ey = float(np.mean([cy_old[p] for p in sp[e]]))
    reg = max(set(region_of[p] for p in sp[e]), key=lambda r: sum(region_of[p] == r for p in sp[e]))
    same = [(s, p) for s in kept_band if len(avail[s]) > 1 for p in avail[s] if region_of.get(p) == reg]
    if same:
        s, p = min(same, key=lambda sp_: abs(cy_s[sp_[1]] - ey)); how = 'require-same'
    else:
        cands = sorted((s for s in kept_band if len(avail[s]) > 1), key=lambda s: abs(cy_state[s] - ey)) or \
                sorted((s for s in wild if len(avail[s]) > 1), key=lambda s: -len(avail[s]))
        if not cands: raise SystemExit(f'no cape or wild state left to fill state {e}')
        s = cands[0]; p = min(avail[s], key=lambda q: abs(cy_s[q] - ey)); how = 'move-to-target-region'
    fills[e] = (s, [p], how, reg); avail[s] = [q for q in avail[s] if q != p]
report['fills'] = {str(e): [s, ps[0], how] for e, (s, ps, how, _) in fills.items()}
report['fills_moving_region'] = sum(1 for v in fills.values() if v[2] != 'require-same')
final_region = dict(region_of)
for p in to_sea: final_region[p] = target[p]
for s, ps, how, reg in fills.values():
    if how != 'require-same': final_region[ps[0]] = reg
left = defaultdict(int)
for p, r in final_region.items(): left[r] += 1
report['land_regions_emptied'] = sorted(r for r in set(region_of.values()) if left[r] == 0)
assert not report['land_regions_emptied'], f"regions left empty: {report['land_regions_emptied']}"
# ---------------------------------------------------------------- stages and calls
os.makedirs(os.path.join(OUT, 'calls'), exist_ok=True)
dist = {"stateValues": "retain-in-current-states", "strategicRegion": "retain-membership", "victoryPoints": "remove", "provinceBuildings": "remove", "ports": "remove",
        "supplyNodes": "remove", "railways": "remove-containing", "buildingPositions": "remove", "unitPositions": "remove", "entityLocators": "retain-at-coordinate", "adjacencies": "remove-referencing"}
# every call must leave the map valid by itself (the tool blocks on errors it cannot attribute to the call's operations), so each
# stage: four-province corners undone (MAP_INVALID_X_CROSSING), coastal flags set to the bitmap's land-sea contacts
# (MAP_COASTAL_MISMATCH), positions regenerated for the provinces whose pixels moved (MAP_UNIT_POSITION_INVALID)
coastal_decl, TYPE = {}, np.zeros(n_id, np.int8)
for r in csv.reader(open(os.path.join(ROOT, 'map', 'definition.csv'), encoding='utf-8', errors='replace'), delimiter=';'):
    if len(r) > 6 and r[0].isdigit():
        p = int(r[0]); coastal_decl[p] = r[5].strip().lower() == 'true'
        if p < n_id: TYPE[p] = {'land': 0, 'sea': 1, 'lake': 2}.get(r[4], 0)
WINDOW = np.zeros(W, bool); WINDOW[:STRIP + 2] = True; WINDOW[W - STRIP - 2:] = True
window_provs = set(np.unique(ids[:, WINDOW]).tolist())
def fix_x(idn, m):
    for _ in range(50):
        e = np.concatenate([idn[:, -1:], idn, idn[:, :1]], 1)             # the wrap: x -1 and x W
        a, b, c, d = e[:-1, :-1], e[:-1, 1:], e[1:, :-1], e[1:, 1:]
        hit = (a != b) & (a != c) & (a != d) & (b != c) & (b != d) & (c != d)
        if not hit.any(): return idn, m
        for y, x in zip(*np.nonzero(hit)):
            for yy, xx in ((y, x - 1), (y, x), (y + 1, x - 1), (y + 1, x)):
                xx %= W
                if m[yy, xx]: m[yy, xx] = False; idn[yy, xx] = ids[yy, xx]; break
    raise SystemExit('four-province corners left after 50 rounds')
def coastal_of(idn, tp):
    t = tp[idn]; out = set()
    for a, b, ta, tb in ((idn, np.roll(idn, -1, 1), t, np.roll(t, -1, 1)), (idn[:-1], idn[1:], t[:-1], t[1:])):
        m = ((ta == 0) & (tb == 1)) | ((ta == 1) & (tb == 0))
        out |= set(np.unique(a[m]).tolist()) | set(np.unique(b[m]).tolist())
    return out
lut = np.zeros((n_id, 3), np.uint8)
for p, (r, g, b) in rgb.items():
    if p < n_id: lut[p] = (b, g, r)
def compose(conv_set):
    m = np.isin(ids_new, list(conv_set)); idn = np.where(m, ids_new, ids)
    return fix_x(idn, m)
def write_stage(n, idn, m):
    d = os.path.join(OUT, f'stage_{n}', 'map'); os.makedirs(os.path.join(d, 'terrain'), exist_ok=True)
    out = prov.copy(); out[m] = lut[idn[m]]
    write_bmp(P, os.path.join(d, 'provinces.bmp'), out)
    write_bmp(Hm, os.path.join(d, 'heightmap.bmp'), np.where(m, hm_new, hm).astype(np.uint8))
    t2 = np.where(m, ter_new, ter); t2 = np.where(ter_mist & ~m, common, t2)
    write_bmp(Tr, os.path.join(d, 'terrain.bmp'), t2.astype(np.uint8))
    write_bmp(Rv, os.path.join(d, 'rivers.bmp'), np.where(m, riv_new, riv).astype(np.uint8))
    if n == 0:
        levels = L.mips_box(np.clip(np.rint(cm2), 0, 255).astype(np.uint8), L.dds_header(cm_path)['mips'])
        open(os.path.join(d, 'terrain', 'colormap_rgb_cityemissivemask_a.dds'), 'wb').write(L.dds_like(cm_path, levels))
def call(n, ops):
    json.dump({"tool": "hoi4.map_rewrite", "arguments": {"workspaceId": "zin", "preview": False, "operations": ops}}, open(os.path.join(OUT, 'calls', f'wa_{n}.json'), 'w'), indent=1)
keep_dist = {"stateValues": "retain-in-current-states", "ownership": "retain-in-current-states", "provinceBuildings": "follow-province", "victoryPoints": "follow-province",
             "ports": "follow-province", "supplyNodes": "follow-province", "railways": "follow-province", "positions": "follow-province"}
order = [s for s in sorted(band) if any(p in to_sea for p in sp[s])]
decl = dict(coastal_decl); tp = TYPE.copy(); prev = ids.copy(); done = set(); n = 0; i = 0; x_fixed = 0
while i < len(order):
    take = len(order) - i
    while True:                                          # the most states whose call stays within 100 operations
        g = order[i:i + min(take, CONV_STATES)]
        conv = [p for s in g for p in sp[s] if p in to_sea]
        idn, m = compose(done | set(conv))
        tp2 = tp.copy(); tp2[conv] = 1
        coast = coastal_of(idn, tp2)
        cand = window_provs | set(conv)
        flips = {p: (p in coast) for p in cand if TYPE[p] != 2 and (p in coast) != decl.get(p, False) and p not in conv}
        moves = defaultdict(list)
        for p in conv: moves[(region_of[p], target[p])].append(int(p))
        changed = set(np.unique(prev[idn != prev]).tolist()) | set(np.unique(idn[idn != prev]).tolist())
        n_ops = 1 + sum(1 for s in g if s in fills) + len(conv) + len(moves) + len(flips) + 1
        if n_ops <= 100 or len(g) == 1: break
        take = max(1, len(g) // 2)
    assert n_ops <= 100, (n, n_ops)
    lost = live_steps(done | set(conv)) - adj_pairs(idn)
    assert not lost, (n, sorted(divmod(c, 100000) for c in lost)[:10])
    write_stage(n, idn, m); x_fixed += int((np.isin(ids_new, list(done | set(conv))) & ~m).sum())
    ops = [{"id": f"adopt_{n}", "kind": "record_world_outputs"}]
    for s in g:
        if s in fills:
            src, ps, how, _ = fills[s]
            ops.append({"id": f"keep_{s}", "kind": "move_state_provinces", "sourceStateId": int(src), "targetStateId": int(s), "provinceIds": [int(q) for q in ps],
                        "distribution": dict(keep_dist, strategicRegion=how)})
    for p in conv:
        ops.append({"id": f"sea_{p}", "kind": "update_province_definition", "provinceId": int(p), "changes": {"type": "sea", "terrain": "ocean", "coastal": p in coast, "continent": 0},
                    "distribution": dict(dist, stateMembership={"method": "remove", "stateId": int(pst[p])})})
    for (a, b), ps in sorted(moves.items()):
        ops.append({"id": f"region_{a}_{b}_{n}", "kind": "move_region_provinces", "sourceRegionId": a, "targetRegionId": b, "provinceIds": ps, "distribution": "move-membership"})
    for p, v in sorted(flips.items()):
        ops.append({"id": f"coast_{p}_{n}", "kind": "update_province_definition", "provinceId": int(p), "changes": {"coastal": v}})
    ops.append({"id": f"positions_{n}", "kind": "regenerate_map_positions", "provinceIds": sorted(int(p) for p in changed | set(conv) if p > 0), "mode": "replace"})
    call(n, ops)
    for p in conv: decl[p] = p in coast
    decl.update(flips); tp = tp2; prev = idn; done |= set(conv); i += len(g); n += 1
groups = [None] * n
report['x_crossing_pixels_kept_old'] = x_fixed
ids_final = prev
n = len(groups)
upd = [{"stateId": int(s), "changes": {"owner": None, "controller": None, "cores": [], "claims": []}} for s in sorted(set(kept_band) | set(fills))]
# railways: a line through the new sea is removed whole (remove-containing); the part of it before the first new-sea province
# goes back, so the lines that reach inland keep their inland run (K197: no inland railway step lost)
rails_back = []
for l in open(os.path.join(ROOT, 'map', 'railways.txt'), encoding='utf-8-sig'):
    v = [int(x) for x in l.split()[2:]]
    if not any(p in to_sea for p in v): continue
    for run in (v, v[::-1]):
        k = next(i for i, p in enumerate(run) if p in to_sea)
        if k > 1 and any(pst.get(p) not in band for p in run[:k]): rails_back.append((int(l.split()[0]), run[:k]))
report['railways_put_back'] = [(lv, len(r)) for lv, r in rails_back]
call(n, [{"id": "capes_unowned", "kind": "update_states", "updates": upd}] +
     [{"id": f"rail_back_{i}", "kind": "add_railway", "level": lv, "provinces": r} for i, (lv, r) in enumerate(rails_back)])
moved = sorted(int(p) for p in (set(to_sea) | touched))
call(n + 1, [{"id": "positions", "kind": "regenerate_map_positions", "provinceIds": moved, "mode": "replace"}])
call(n + 2, [{"id": "adopt_after", "kind": "record_world_outputs"}])
report['calls'] = n + 3; report['positions_provinces'] = len(moved)
json.dump(report, open(os.path.join(OUT, 'k217_report.json'), 'w'), indent=1, default=str)
# a look at the result: the stitched strip before and after (provinces' land and sea)
pv = np.zeros((H, S2, 3), np.uint8); pv[sland] = (120, 110, 80); pv[~sland] = (50, 80, 120)
pa = np.zeros((H, S2, 3), np.uint8); pa[:] = (50, 80, 120); pa[(sland & ~s_sea)] = (120, 110, 80); pa[s_cape] = (150, 150, 140)
Image.fromarray(np.concatenate([pv, np.full((H, 8, 3), 255, np.uint8), pa], 1)).save(os.path.join(OUT, 'k217_strip.png'))
print(json.dumps(report, default=str)[:4000])

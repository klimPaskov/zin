"""Write B (K213), a proposal: the niche realms that are too big cut back to their own place. python niche_cut.py OUTDIR
Niche realms: the roster's additions (niche.py's set). Too big: more than KEEP states. Each keeps its seat (the capital state of
history/countries) and the states nearest it that hold together with it, KEEP in all; an isle realm keeps the states of its
seat's island (land joined to the seat without crossing the sea), at most KEEP. Every other state goes to a receiver:
- by the lead's rule, the realm that held it before the additions: none exists on this map (the additions of 8 November came
  before the M12 rebuild of 9 November, which drew every border with them), so
- by K122, the neighbouring realm the state borders most among the realms that are not niche realms, else the one it borders
  most; the culture of each receiver is shown so a reader can see where people and land fit.
Exceptions from the lore: realms of the regions the owner approved on 13 November in K128 (border revision 3 of the Middle Lands
and the eastern Magical Lands: "Yes, write it") keep their size; they are listed, not cut.
Writes OUTDIR/niche_cut.json, niche_cut.md (the table) and niche_cut_map.png (before and after)."""
import json, os, re, sys
from collections import Counter, defaultdict
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__)); Z = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
KEEP = 5
K128_REGIONS = {'middle_lands', 'magical_lands'}       # roster region keys of the K128 approval (checked below against the roster)
ros = json.load(open(os.path.join(Z, 'tools/content/data/world/roster.json'), encoding='utf-8'))
realm = {r['tag']: r for r in ros['realms']}
add = {a['tag']: a for a in json.load(open(os.path.join(Z, 'tools/content/data/world/additions_content.json'), encoding='utf-8'))['realms']}
regions_seen = Counter(realm[t].get('region') for t in add if t in realm)
prov = np.asarray(Image.open(os.path.join(Z, 'map/provinces.bmp')).convert('RGB')).astype(np.uint32)
key = (prov[..., 0] << 16) | (prov[..., 1] << 8) | prov[..., 2]
cid, ptype = {}, {}
for l in open(os.path.join(Z, 'map/definition.csv'), encoding='utf-8', errors='replace'):
    r = l.split(';')
    if len(r) > 4 and r[0].isdigit(): cid[(int(r[1]) << 16) | (int(r[2]) << 8) | int(r[3])] = int(r[0]); ptype[int(r[0])] = r[4]
ks = np.array(sorted(cid), np.uint32); vs = np.array([cid[k] for k in sorted(cid)], np.int32)
ids = vs[np.clip(np.searchsorted(ks, key.ravel()), 0, len(vs) - 1)].reshape(key.shape)
state_of, owner_of, sname = {}, {}, {}
for f in os.listdir(os.path.join(Z, 'history/states')):
    if not f[:1].isdigit(): continue
    t = open(os.path.join(Z, 'history/states', f), encoding='utf-8-sig').read()
    sid = int(re.search(r'\bid\s*=\s*(\d+)', t).group(1)); o = re.search(r'\bowner\s*=\s*(\w+)', t)
    owner_of[sid] = o.group(1) if o else None; sname[sid] = f[:-4].split('-', 1)[1]
    for p in re.search(r'provinces\s*=\s*\{([^}]*)\}', t).group(1).split(): state_of[int(p)] = sid
capital = {}
for f in os.listdir(os.path.join(Z, 'history/countries')):
    m = re.search(r'\bcapital\s*=\s*(\d+)', open(os.path.join(Z, 'history/countries', f), encoding='utf-8-sig', errors='replace').read())
    if m: capital[f[:3]] = int(m.group(1))
lut = np.zeros(ids.max() + 1, np.int32)
for p, s in state_of.items():
    if p <= ids.max(): lut[p] = s
S = lut[ids]
# state adjacency (land, shared edge length) and centroids
edge = Counter()
for A, B in ((S[:, 1:], S[:, :-1]), (S[1:, :], S[:-1, :])):
    m = (A != B) & (A > 0) & (B > 0)
    for a, b in zip(A[m].tolist(), B[m].tolist()): edge[(a, b)] += 1
nbr = defaultdict(Counter)
for (a, b), n in edge.items(): nbr[a][b] += n
ys, xs = np.indices(S.shape); flat = S.ravel()
cnt = np.bincount(flat); cx = np.bincount(flat, xs.ravel()) / np.maximum(cnt, 1); cy = np.bincount(flat, ys.ravel()) / np.maximum(cnt, 1)
states_of = defaultdict(list)
for s, o in owner_of.items(): states_of[o].append(s)
niche = set(add)
rows, moves, exceptions = [], [], []
for t in sorted(add):
    ss = states_of.get(t, [])
    if len(ss) <= KEEP: continue
    reg = realm.get(t, {}).get('region')
    if add[t].get('kind') == 'men':
        exceptions.append(dict(tag=t, name=realm[t]['name'], states=len(ss), region=reg, why="a realm of men from the owner's drawn regions (the 17 'realms of the drawn regions' of cb2573ce5), not a single-idea realm")); continue
    if reg in K128_REGIONS:
        exceptions.append(dict(tag=t, name=realm[t]['name'], states=len(ss), region=reg, why='K128: the owner approved this region\'s realms on 13 November 2026 ("Yes, write it")')); continue
    seat = capital.get(t)
    if seat not in ss: seat = max(ss, key=lambda s: cnt[s])
    # keep: grow from the seat through own states, nearest first, KEEP in all (an isle realm cannot grow across the sea anyway)
    keep, front = [seat], [seat]
    mine = set(ss)
    while len(keep) < KEEP:
        cand = sorted({b for a in keep for b in nbr[a] if b in mine and b not in keep}, key=lambda b: np.hypot(cx[b] - cx[seat], cy[b] - cy[seat]))
        if not cand: break
        keep.append(cand[0])
    give = [s for s in ss if s not in keep]
    for s in give:
        outside = {b: n for b, n in nbr[s].items() if owner_of.get(b) and owner_of[b] != t}
        pick = None
        if outside:
            non_niche = {b: n for b, n in outside.items() if owner_of[b] not in niche}
            pool = non_niche or outside
            byo = Counter()
            for b, n in pool.items(): byo[owner_of[b]] += n
            pick = byo.most_common(1)[0][0]
        moves.append(dict(state=s, name=sname.get(s), from_=t, to=pick, to_name=realm.get(pick, {}).get('name', pick) if pick else None,
                          to_culture=realm.get(pick, {}).get('culture') if pick else None, basis='K122: longest border with a realm that is not a niche realm' if pick and owner_of.get(next(iter(outside))) else 'inland: goes with its neighbours\' choice'))
    rows.append(dict(tag=t, name=realm.get(t, {}).get('name', t), kind=add[t].get('kind'), culture=realm.get(t, {}).get('culture'), region=reg, states=len(ss),
                     keep=keep, give=len(give), seat=seat))
# inland states (no foreign neighbour) take the receiver of a given neighbour, repeated until settled
to = {m['state']: m['to'] for m in moves}
for _ in range(20):
    changed = False
    for m in moves:
        if to[m['state']] is None:
            cands = Counter()
            for b, n in nbr[m['state']].items():
                if b in to and to[b]: cands[to[b]] += n
            if cands: to[m['state']] = cands.most_common(1)[0][0]; changed = True
    if not changed: break
for m in moves:
    m['to'] = to[m['state']]
    if not m['to']: m['basis'] = 'an island with no land neighbour: proposed unowned (a wild isle few have seen, K125)'
    m['to_name'] = realm.get(m['to'], {}).get('name', m['to']) if m['to'] else None; m['to_culture'] = realm.get(m['to'], {}).get('culture') if m['to'] else None
json.dump(dict(rows=rows, moves=moves, exceptions=exceptions, regions_seen=regions_seen), open(os.path.join(OUT, 'niche_cut.json'), 'w'), indent=0, ensure_ascii=False, default=str)
recv = defaultdict(Counter)
for m in moves: recv[m['from_']][f"{m['to_name']} ({m['to']})" if m['to'] else 'unowned wild isles'] += 1
L = [f'| Realm | Kind | Region | States now | Keeps | Gives | Receivers (states) |', '| --- | --- | --- | --- | --- | --- | --- |']
for r in sorted(rows, key=lambda r: -r['states']):
    L.append(f"| {r['name']} ({r['tag']}) | {r['kind']} | {r['region']} | {r['states']} | {len(r['keep'])} | {r['give']} | {', '.join(f'{k}: {v}' for k, v in recv[r['tag']].most_common())} |")
L += ['', '**Exceptions (they keep their size):**', ''] + [f"- {e['name']} ({e['tag']}), {e['states']} states, {e['region']}: {e['why']}" for e in exceptions]
open(os.path.join(OUT, 'niche_cut.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
# picture: before (left) and after (right) at a quarter: kept niche land yellow, given states red (before) / receiver's grey (after)
H, W = S.shape
give_set = {m['state'] for m in moves}; keep_set = {s for r in rows for s in r['keep']}
col = np.zeros((S.max() + 1, 3), np.uint8); col[:] = [150, 150, 150]
for s in keep_set: col[s] = [230, 200, 60]
before = col.copy()
for s in give_set: before[s] = [220, 50, 50]
after = col.copy()
for s in give_set: after[s] = [110, 160, 110]
sea = S == 0
def img(c):
    a = c[S].astype(np.uint8); a[sea] = [30, 50, 90]; return Image.fromarray(a).resize((W // 4, H // 4), Image.NEAREST)
pic = Image.new('RGB', (W // 4, H // 2)); pic.paste(img(before), (0, 0)); pic.paste(img(after), (0, H // 4))
d = ImageDraw.Draw(pic); d.text((6, 4), 'before: kept niche land yellow, states to give red', fill=(255, 255, 255)); d.text((6, H // 4 + 4), 'after: given states green (to their receivers)', fill=(255, 255, 255))
pic.save(os.path.join(OUT, 'niche_cut_map.png'))
print('regions of the additions', dict(regions_seen))
print('realms cut', len(rows), 'states given', len(moves), 'without receiver', sum(1 for m in moves if not m['to']), 'exceptions', len(exceptions))

"""Every realm's size target in normal states (owner answer 271: "why is welce gwit so unproportianally large?"; the lead: every realm needs
a target, and the re-cut meets it or says why not). Deterministic:

    python -B realm_targets.py      writes ../realm_targets.json and ../realm_targets.md

Where each target comes from, first that applies:
  1. an owner ruling on the realm's size: a count (Olen's two bay states, answer 246; Mohelin two, answer 252; Luminor one, answer 249;
     the label realms of answer 268, one each) or a factor on today's size (answer 269: Corogon, Lerendor and Eekedor bigger, Forbo smaller);
  2. the chapter's target (roster_v2.json states.target);
  3. reckoned: the median target of the realms it borders, times 0.7 for a subject, never above its size today, at least 1.
The list of moves by more than half of today's size goes to the lead, one line each."""
import os, json, math, statistics, collections
import numpy as np
from wb_common import *

v2 = {r['key']: r for r in json.load(open(os.path.join(REPO, 'docs/world/roster/roster_v2.json'), encoding='utf-8'))['realms']}
own = ownership()                                      # state id -> holder key (ownership_v2 with the rulings)
today = collections.Counter(h for h in own.values() if h and h != 'wild')
LR = json.load(open(os.path.join(REPO, 'docs/plans/world_build/label_realms.json'), encoding='utf-8'))['candidates']
labelled = {c['key']: c for c in LR if c['status'] in ('new', 'on_map')}

# who borders whom on today's map (state pixels, 4-neighbour)
ids = province_ids().astype(np.int64); st = state_files()
P2S = np.zeros(int(ids.max()) + 2, np.int64)
for s, v in st.items():
    for p in v['provinces']: P2S[p] = s
S = P2S[ids]
keys = sorted(set(own.values()) - {None}); KI = {k: i + 1 for i, k in enumerate(keys)}
S2H = np.zeros(int(S.max()) + 2, np.int64)
for s, h in own.items():
    if h: S2H[s] = KI[h]
Hr = S2H[S]
nbr = collections.defaultdict(collections.Counter)
for a, b in ((Hr[:, :-1], Hr[:, 1:]), (Hr[:-1, :], Hr[1:, :])):
    m = (a != b) & (a > 0) & (b > 0)
    for x, y in zip(a[m].tolist(), b[m].tolist()): nbr[x][y] += 1; nbr[y][x] += 1
KINV = {i: k for k, i in KI.items()}
neighbours = {KINV[i]: [KINV[j] for j, _ in c.most_common()] for i, c in nbr.items()}

RULED = {'olen': (2, 'answer 246: Olen holds the small bay isle, two states'), 'mohelin': (2, 'answer 252: two normal states of the swamp edge'),
         'luminor': (1, 'answer 249: Luminor is small'), 'krittik': (1, 'answer 246: one state of the Mirolon Mountains'),
         # answer 299: each strange people's one realm is remote, small and insignificant (state counts from the lore lane's realm files)
         'nuwanuwa': (1, "answer 299: the reed-serpents' one realm, small"), 'korasuna': (1, "answer 299: the shell-folk's one realm, small"),
         'ashnuur': (1, "answer 299: the salamander folk's one realm, small"), 'atssuun': (2, "answer 299: the scorpion folk's one realm, small"),
         'lebshiin': (1, "answer 299: the glass-born's one realm, small"), 'the_bloodsap_wood': (2, "answer 299: the moth-folk's one realm, two states"),
         'nurolena': (18, 'answer 299: men of the canopy clans, 18 of the old 20 states')}
FACTOR = {'corogon': (1.35, 'answer 269: Corogon bigger'), 'lerendor': (1.3, 'answer 269: Lerendor bigger'),
          'eekedor': (1.3, 'answer 269: Eekedor bigger'), 'forbo': (0.7, 'answer 269: Forbo smaller')}
# the realms the owner placed state by state (ownership_v2_rulings.json, every group but the returning one: Nereras, Dolsul, the Ember
# Lands as he passed them in answers 251 and 253): their ruled count is the target
_rul = json.load(open(os.path.join(REPO, 'tools/content/data/world/ownership_v2_rulings.json'), encoding='utf-8'))['states']
OWNER_PLACED = collections.Counter(r['holder'] for r in _rul if r.get('group') != 'returning' and r['holder'] != 'wild')
for k_, n_ in OWNER_PLACED.items():   # only a realm placed whole (a ruling on one of its states, Mirolon's strait, sets no size)
    if k_ not in RULED and n_ == today.get(k_): RULED[k_] = (n_, f'placed state by state by the owner\'s rulings (answer {next(r["answer"] for r in _rul if r["holder"] == k_)})')
# the Ember Lands proposal's holders as the owner passed it (v4, answer 253; the overrides of the world-build work folder)
_ov = os.path.join(WORK, 'overrides.json')
for k_ in (set(json.load(open(_ov, encoding='utf-8')).values()) if os.path.exists(_ov) else set()):
    if k_ not in RULED and k_ != 'mirolon' and today.get(k_): RULED[k_] = (today[k_], 'the Ember Lands as the owner passed them (v4, answer 253)')
out = {}
for k, n in today.items():
    r = v2.get(k, {})
    tgt = (r.get('states') or {}).get('target') if isinstance(r.get('states'), dict) else None
    if k in RULED: out[k] = dict(target=RULED[k][0], why=RULED[k][1])
    elif k in FACTOR: out[k] = dict(target=max(1, round(n * FACTOR[k][0])), why=FACTOR[k][1])
    elif k in labelled: out[k] = dict(target=int(labelled[k].get('states') or 1), why="answer 268: a realm of his map's labels")
    elif tgt: out[k] = dict(target=int(tgt), why='the chapter\'s target')
for c in labelled.values():
    if c['key'] not in out: out[c['key']] = dict(target=int(c.get('states') or 1), why="answer 268: a realm of his map's labels")
for k in RULED:
    if k not in out: out[k] = dict(target=RULED[k][0], why=RULED[k][1])
# reckoned targets, after the ruled and the chapters' (two passes, so a reckoned realm can lean on another reckoned one)
for _ in range(2):
    for k, n in today.items():
        if k in out and out[k]['why'] != 'reckoned': continue
        nb = [out[j]['target'] for j in neighbours.get(k, []) if j in out and (out[j]['why'] != 'reckoned' or _ == 1)]
        med = statistics.median(nb) if nb else n
        sub = 'subject' in (v2.get(k, {}).get('standing') or '') or 'vassal' in (v2.get(k, {}).get('standing') or '')
        t = max(1, min(n, round(med * (0.7 if sub else 1.0))))
        out[k] = dict(target=t, why='reckoned', basis=f"median {med:g} of its neighbours ({', '.join(v2.get(j, {}).get('name', j) for j in neighbours.get(k, [])[:6])})" + (', a subject' if sub else ''))
# for this round no realm grows past about double its roster v2 size (the lead, on answer 271: he judges size by eye, region by region)
for k, d in out.items():
    n = today.get(k, 0)
    if n and d['target'] > 2 * n:
        d['chapterTarget'] = d['target']; d['target'] = 2 * n; d['why'] += f" {d.get('chapterTarget')}, capped at double its size this round"
# answer 404: a realm the roster stands on the map but that holds no state today (lost_realm_seeds.json: Lunifaen) takes its realm
# file's count
for x in json.load(open(os.path.join(REPO, 'docs/plans/world_build/lost_realm_seeds.json'), encoding='utf-8'))['realms']:
    if x['key'] not in out: out[x['key']] = dict(target=int(x['states']), why='answer 404: its realm file\'s count (it held no state today)')
# answer 404, size by standing: "coldor ... should be the largest realm in the cold lands"; every land the same way. The majors (the tier A
# trees, answer 317) are the largest realms of their land, in this order where a land has two (Noris over its rival Stabilo, answer 116;
# Mirolon "relatively a large realm", answer 249, over the Magical Forest). The first major takes at least MAJOR_LEAD times the largest
# other realm's target, a second at least MAJOR_NEXT times; the double-size cap does not hold them back. The Worshipdom keeps its lore size:
# a temple-state of the Zilin valleys whose power is hidden (magical_lands.md, 4 to 6 states).
MAJORS = {'middle_lands': ['aenor'], 'cold_lands': ['coldor'], 'north_lands': ['lerendor'], 'dark_lands': ['goldoroth'],
          'umbravel': ['umbravel'], 'east_lands': ['noris', 'stabilo'], 'magical_lands': ['mirolon', 'lyralora'],
          'lands_of_the_sun': ['gala'], 'west_lands': ['gunwyn'], 'ember_lands': ['nazerun']}
MAJOR_LEAD, MAJOR_NEXT = 1.25, 1.05
_LA = {'sun': 'lands_of_the_sun', 'mag': 'magical_lands', 'north': 'north_lands', 'cold': 'cold_lands'}
land_of = {k: (v2.get(k) or {}).get('land') or _LA.get(labelled.get(k, {}).get('region'), labelled.get(k, {}).get('region')) for k in out}
_all_majors = {m for ms in MAJORS.values() for m in ms}
for ld, ms in MAJORS.items():
    others = [d['target'] for k, d in out.items() if land_of.get(k) == ld and k not in _all_majors and not k.startswith('wild')]
    top = max(others) if others else 0
    for i, m in enumerate(ms):
        if m not in out: continue
        need = math.ceil(top * (MAJOR_LEAD if i == 0 else MAJOR_NEXT))
        if i > 0: need = min(need, out[ms[0]]['target'] - 1)
        if out[m]['target'] < need:
            out[m].update(target=need, why=f"answer 404: the {'largest' if i == 0 else 'second'} realm of its land ({MAJOR_LEAD if i == 0 else MAJOR_NEXT} x the largest other target, {top}); was {out[m]['target']} ({out[m]['why']})")
rows = []
for k, d in sorted(out.items()):
    n = today.get(k, 0)
    rows.append(dict(key=k, name=v2.get(k, {}).get('name') or labelled.get(k, {}).get('name') or k, today=n, **d))
json.dump(dict(schema=1, owner='docs/plans/world_build/scripts/realm_targets.py; regenerate, never by hand',
               note='Every realm\'s size target in normal states (answer 271); the re-cut balances each realm toward it.', realms=rows),
          open(os.path.join(REPO, 'docs/plans/world_build/realm_targets.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
moves = [r for r in rows if r['today'] and abs(r['target'] - r['today']) > 0.5 * r['today']]
md = ['# Realm size targets (owner answer 271)', '', 'Generated by `scripts/realm_targets.py`; regenerate, never edit.',
      f"{len(rows)} realms; {len(moves)} move by more than half of their size today (states on today's map).", '',
      '| Realm | Today | Target | From |', '| --- | ---: | ---: | --- |']
for r in sorted(moves, key=lambda r: -abs(r['target'] - r['today'])):
    md.append(f"| {r['name']} | {r['today']} | {r['target']} | {r['why']}{': ' + r['basis'] if r.get('basis') else ''} |")
open(os.path.join(REPO, 'docs/plans/world_build/realm_targets.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(md) + '\n')
print(len(rows), 'realms;', len(moves), 'move by more than half')

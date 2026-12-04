"""The roster reconciled with the owner's realm answers and his original map (answer 404, 4 December 2026). Deterministic, read only:

    python -B roster_reconcile.py [STATES_JSON]     writes ../roster_reconcile_20261204.md

STATES_JSON is a re-cut's states.json (default: WB_WORK/recut/states.json); the table counts each realm's states in it. Sources:
  - his original map's realm labels as the survey read them (survey/labels.csv: region, land_region, island, islands, island_group and
    forest labels the survey counted as a realm, inside a realm, or carried by none); the drawing itself stays private and is not read here;
  - label_realms.json (what became of every label no realm carried: a new realm, a place name, off the map, ruled out, folded);
  - roster_v2.json (names after the four restorations of answer 404), realm_targets.json and lost_realm_seeds.json.
A label is resolved when it names a realm of the roster that stands on the map, or a ruling says why it is no realm. Every unresolved label
and every realm of the roster on the map with no state is listed as a fault."""
import os, sys, csv, json, re, collections
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
WB = os.path.join(REPO, 'docs', 'plans', 'world_build')
states_path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get('WB_WORK', ''), 'recut', 'states.json')
SD = json.load(open(states_path, encoding='utf-8'))
CNT = collections.Counter(s['holder'] for s in SD['states'])
R = {x['key']: x for x in json.load(open(os.path.join(REPO, 'docs/world/roster/roster_v2.json'), encoding='utf-8'))['realms']}
TG = {r['key']: r for r in json.load(open(os.path.join(WB, 'realm_targets.json'), encoding='utf-8'))['realms']}
LR = json.load(open(os.path.join(WB, 'label_realms.json'), encoding='utf-8'))['candidates']
LOST = {x['key']: x for x in json.load(open(os.path.join(WB, 'lost_realm_seeds.json'), encoding='utf-8'))['realms']}
LA = {'sun': 'lands_of_the_sun', 'mag': 'magical_lands', 'north': 'north_lands', 'cold': 'cold_lands', 'dead': 'umbravel', 'tritons': 'islands_of_the_south'}
LBY = {}
for c in LR:
    for n in re.split(r' \(also |\)', c['name']):
        if n.strip(): LBY.setdefault(n.strip().lower(), c)
NAME = {k: x['name'] for k, x in R.items()}
NAME.update({c['key']: c['name'].split(' (also')[0] for c in LR if c['key'] not in NAME})
def land_of(k):
    if k in R: return R[k].get('land')
    c = next((c for c in LR if c['key'] == k), None)
    return LA.get(c.get('region'), c.get('region')) if c else None
# rulings on labels that label_realms.json does not carry (the survey's spelling differs, or a ruling came later)
EXTRA = {'lerenwaith': ('kelvarn', 'answer 296: Lerenwaith becomes Kelvarn'),
         'fargur': (None, 'a place name: the survey reads it inside Hirolon\'s ring with no realm text (answer 278: places, not realms)'),
         'huno': (None, 'a place name: the Huno coast, Corogon\'s shipwrights\' coast (west_lands.md; answer 278)'),
         'belonton border': (None, 'a place name: a border label beside Belonton (answer 278: descriptive labels are places)'),
         'bold borders': (None, 'a place name: a border label (answer 278: descriptive labels are places)'),
         'bredo': ('gredon', 'a realm of his labels, read as Gredon (also Bredo; answer 268)'),
         'south goldor': ('south_goldoor', 'a realm of his labels, read as South Goldoor (answer 268)'),
         'haclton fable': ('halmon_eagle', 'a realm of his labels, read as Halmon Eagle (also Haclton Fable; answer 268)')}
# survey keys of an older roster: the Ember Lands as the owner placed them state by state (answers 251, 253)
OLDKEY = {'nan': ('gialven', 'Nan is Gialven (answers 240 and 246: "Keep it as Gialven"; 251: "no vez or nan please")'),
          'nezerun': ('nezer', "the survey's old key; the label lies on Nezer's coast as the owner placed the Ember Lands (answers 251, 253)")}

def realm_cell(k):
    if not k: return '', '', ''
    n = CNT.get(k, 0); t = (TG.get(k) or {}).get('target')
    return f"{NAME.get(k, k)} (`{k}`)", str(n), '' if t is None else str(t)

rows, faults = [], []
for x in csv.DictReader(open(os.path.join(WB, 'survey', 'labels.csv'), encoding='utf-8-sig')):
    if x['type'] not in ('region', 'land_region', 'island', 'islands', 'island_group', 'forest'): continue
    if x['carried'] not in ('realm', 'inside', 'uncarried'): continue
    name, scan = x['name'], x['scan']
    key, how = None, ''
    m = re.search(r'realm_key=([a-z0-9_]+)', x['note'])
    if x['carried'] == 'realm' and m:
        key = m.group(1); how = 'his label names the realm'
        if key in OLDKEY: key, how = OLDKEY[key][0], OLDKEY[key][1]
    else:
        c = LBY.get(name.lower())
        if c:
            st = c['status']
            if st in ('new', 'on_map'): key, how = c['key'], f"a realm of his labels (answer 268{'; ' + c['why'] if c.get('why') else ''})"
            elif st == 'carried':
                key = (re.search(r'roster v2 realm ([a-z0-9_]+)', c.get('why') or '') or [None, None])[1] or c.get('key')
                hk = {'Portogalor': 'zhagrask', 'Fearno': 'naepu'}.get(c['name'])
                key = hk or (key if key in R else None) or next((k for k, r in R.items() if r['name'] == c.get('holder_name')), None)
                how = f"carried: {c.get('why') or 'a roster v2 realm'}"
                if c['name'] == 'Portogalor': how = 'carried: today\'s Portogalor (POT), its name restored (answers 116, 404)'
            elif st == 'folded': key, how = None, f"folded: {c.get('why')}"
            elif st == 'place': key, how = None, f"a place name, not a realm: {c.get('why')}"
            elif st == 'off_map': key, how = None, f"off today's map: {c.get('why')}"
            elif st == 'ruled_out': key, how = None, f"ruled out: {c.get('why')}"
        elif name.lower() in EXTRA:
            key, how = EXTRA[name.lower()]
        else:
            how = 'UNRESOLVED'
    if key and key not in R and key not in TG and key not in LOST:
        how += f' (key {key} is in no roster table)'
    rc = realm_cell(key)
    ok = (not key and how and not how.startswith('UNRESOLVED')) or (key and CNT.get(key, 0) > 0) or (key in LOST)
    if not ok: faults.append((scan, name, rc[0], how))
    rows.append((scan, name, x['type'].replace('_', ' '), rc[0], rc[1], rc[2], how + (' (seeded for round 14: lost_realm_seeds.json)' if key in LOST else '')))

ONMAP = [k for k, x in R.items() if x.get('onMap') and x.get('kind') in ('ordinary realm', 'strange realm', 'wild realm') and not k.startswith('wild_')]
LATER = {'wardon': 'answer 116: Wardon and Sevaron do not exist at the start (they arise later or stand elsewhere, never as Aenor\'s enclaves)',
         'sevaron': 'answer 116: Wardon and Sevaron do not exist at the start (they arise later or stand elsewhere, never as Aenor\'s enclaves)'}
NEW14 = {'seyrun': 'answer 398: placed by its point ruling in round 14', 'the_unrelieved': 'answer 398: placed by its point ruling in round 14'}
NEW14['mencnon'] = "his label lies on sea west of Mirolon's peninsula; the isle-lordship has land only when the relief features add its isle (label_realms.json)"
LABEL_REALMS = [c['key'] for c in LR if c['status'] in ('new', 'on_map') and c['key'] not in R]
empty = [k for k in ONMAP + LABEL_REALMS if CNT.get(k, 0) == 0]
NAME_LAND = {c['key']: LA.get(c.get('region'), c.get('region')) for c in LR}

# size by standing (answer 404)
sys.path.insert(0, HERE)
MAJ = {'middle_lands': ['aenor'], 'cold_lands': ['coldor'], 'north_lands': ['lerendor'], 'dark_lands': ['goldoroth'], 'umbravel': ['umbravel'],
       'east_lands': ['noris', 'stabilo'], 'magical_lands': ['mirolon', 'lyralora', 'worshipdom'], 'lands_of_the_sun': ['gala'],
       'west_lands': ['gunwyn'], 'ember_lands': ['nazerun']}
allm = {m for v in MAJ.values() for m in v}
stand = []
for ld, ms in MAJ.items():
    others = sorted(((d['target'], k) for k, d in TG.items() if land_of(k) == ld and k not in allm and not k.startswith('wild')), reverse=True)[:3]
    for m in ms:
        t = TG.get(m, {}).get('target'); top = others[0][0] if others else 0
        verdict = 'largest' if t and t > top else ('the Worshipdom\'s lore size (a temple-state whose power is hidden)' if m == 'worshipdom' else 'NOT THE LARGEST')
        if m in ('stabilo', 'lyralora') and t and t > top: verdict = 'second, above every other realm'
        stand.append((ld, NAME.get(m, m), t, CNT.get(m, 0), ', '.join(f"{NAME.get(k, k)} {n}" for n, k in others), verdict))

md = ['# The roster reconciled with the owner\'s realm answers and his original map (answer 404)', '',
      'Generated by `scripts/roster_reconcile.py` (world-build lane, 4 December 2026); regenerate, never edit.',
      f'States counted in `{os.path.relpath(states_path, REPO) if states_path.startswith(REPO) else os.path.basename(os.path.dirname(os.path.dirname(states_path))) + "/recut/states.json"}`.', '',
      '## 1. What the owner said, and where it stands', '',
      '| Answer | His words, in short | State |', '| --- | --- | --- |',
      '| 116, 158, 294, 404 | Austklev and Ghaahu are bad names, he liked the earlier ones; Portogalor and Titanos, the land of titans in the far north, come back; "Keep Wonderland" | Fixed at the source: the Cold Lands chapter\'s tables now write Wonderland, the North Yeti Lands, Portogalor and Titanos (they were to be rewritten with pass 13 and never were); roster v2 and the overlay rebuilt with the keys unchanged (`austklev`, `ghaahu`, `zhagrask`, `nivaros`), so ownership, targets and courts follow; the migration renames AUT, GHH and NIV and keeps POT as Portogalor. |',
      '| 404 | Coldor is the largest realm of the Cold Lands; the majors largest in their lands | Fixed in the size targets (section 4): Coldor 15 to 30, Noris 33 to 43, Stabilo 22 to 36, Gunwyn 12 to 24, Mirolon 21 to 24, the Magical Forest 19 to 20, Gala 8 to 13, Goldoroth 8 to 10. |',
      '| 404, 244, 247 | Where are the old realms and the smaller realms; every realm on his map; small realms are valid detail; the cut realms return | Section 3: eight realms of the roster held no state in round 13 (seven in the map\'s edge strip, which the edge clean drops; Lunifaen displaced by Thylumi\'s return). Each is seeded for round 14. Section 2 lists every realm label of his map. |',
      '| 116 | Smaller realms along the Wall, mostly outside it: dwarves, goblins, the winged mountain kind, other mountain creatures | Present since pass 13: Gromost and Kennhrim (dwarves of the east face), Glimrik and Zikkrit (goblins), the Mukrom Galleries (the winged mountain kind, renamed), with Dovhrim, Brekund, Dolmahrim, Hrodost and Burrikkrit; their states are counted in section 2 where his map labels them and in the check of section 3. |',
      '| 116 | Wardon and Sevaron should not exist at the beginning, or stand elsewhere | They hold no state at the start (section 3). |',
      '| 237 | The Nether holds the whole Nether Isle; the Horn is Volgan\'s | Owner-placed state by state (answers 251, 253); unchanged. |',
      '| 278, 296 | Renamed label realms keep the new names; descriptive labels are places; off-map labels are only mentioned; Morodor stays, Lerenwaith is Kelvarn, Cream and Tritons Purasula no realm | Read in section 2 through label_realms.json. Answer 404 is newer than 278 for Portogalor and the three Cold Lands names, so those four take his labels. |',
      '| 299 | Yeti may have many realms, each distinct; every other strange people one small remote realm | Unchanged (realm_targets.py RULED). |',
      '| 398 | Seyrun and the Unrelieved are small realms | Placed by their point rulings in round 14. |', '',
      '## 2. Every realm label of his original map', '',
      'The survey of his map (`survey/labels.csv`, 711 labels) read here for names and places only; the drawing stays private.',
      'Realm: the roster realm the label names or lies in, with its key; States: its states in the counted re-cut; Target: its size target.', '',
      '| Sheet | Label | Kind | Realm | States | Target | How |', '| --- | --- | --- | --- | ---: | ---: | --- |']
for r in sorted(rows, key=lambda r: (r[0], r[1])):
    md.append('| ' + ' | '.join(str(c).replace('|', '/') for c in r) + ' |')
md += ['', f'Labels: {len(rows)}; resolved {len(rows) - len(faults)}; faults {len(faults)}.', '']
if faults:
    md += ['Faults (a label with a realm that holds no state, or no resolution):', '']
    md += [f'- {s}: {n}: {rc or "no realm"}; {h}' for s, n, rc, h in faults]
md += ['', '## 3. Realms of the roster on the map that hold no state in the counted re-cut', '']
for k in sorted(empty):
    why = LATER.get(k) or NEW14.get(k) or (f"seeded for round 14 at {LOST[k]['at']}, {LOST[k]['states']} states: {LOST[k]['why']}" if k in LOST else ('a label realm seeded at his label that kept no state (round 13 labels_unplaced); round 14 must place it, the shape check flags it as missing' if k in LABEL_REALMS else 'FAULT: no state and no seed'))
    md.append(f"- {NAME.get(k, k)} (`{k}`, {(R.get(k) or {}).get('land') or NAME_LAND.get(k)}): {why}")
md += ['', '## 4. Size by standing (answer 404)', '',
       'The majors are the realms with a tier A tree (answer 317). Target is the size target the re-cut grows each realm toward (per land, answer 271 and the lead\'s (a)); States is the counted re-cut.', '',
       '| Land | Major | Target | States | The largest others by target | Verdict |', '| --- | --- | ---: | ---: | --- | --- |']
for ld, n, t, c, o, v in stand: md.append(f'| {ld} | {n} | {t} | {c} | {o} | {v} |')
out = '\n'.join(md) + '\n'
p = os.path.join(WB, 'roster_reconcile_20261204.md')
for i in range(20):
    try:
        open(p, 'w', encoding='utf-8', newline='\n').write(out); break
    except OSError:
        import time; time.sleep(2)
print('labels', len(rows), 'faults', len(faults), 'empty on-map realms', len(empty), [k for k in empty if k not in LOST and k not in LATER and k not in NEW14])
for f in faults: print('  FAULT', f)
for s in stand:
    if s[-1] == 'NOT THE LARGEST': print('  STANDING', s)

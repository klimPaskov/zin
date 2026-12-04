"""The realms of the owner's map labels (owner answers 268 and 269, the lead's rule of 27 November 2026): every region or land_region label
of his map that no realm carries becomes a realm unless an answer rules it out, with map-relief's small-realm proposals and the East
Lands nine. Deterministic; run from anywhere:

    python -B label_realms.py      writes ../label_realms.json and ../label_realms.md

Sources, in order of trust for the place: map-relief's labels_<sheet>.json (whole-sheet fits) when present, its proposals_<region>.json
or .md tables, then the survey's labels.csv (nominal, off by 90 to 160 px on the cold, west and east sheets).
Each candidate: name, key, sources, place, today's holder there, the region, what encloses it (map-relief), people and standing (from
the holder's chapter row: the people of the land it is cut from; free), status: new, folded (a variant of another label or of a realm's
own name), carried (a realm of roster v2 already bears the name), ruled_out (an answer rules it out, with the answer) or needs_place."""
import os, re, csv, json, glob, difflib, unicodedata, math

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
WB = os.path.join(REPO, 'docs', 'plans', 'world_build')
MR = os.path.join(REPO, 'docs', 'plans', 'map_relief', 'features')
rd = lambda p: json.load(open(p, encoding='utf-8'))

def norm(n):
    n = unicodedata.normalize('NFKD', n).encode('ascii', 'ignore').decode().lower()
    n = re.sub(r"^(the|lands? of|deadlands of|beforelands of|frozen lands of|cold lands of)\s+", '', n.strip())
    return re.sub(r"[^a-z]", '', n)
key_of = lambda name: re.sub(r'[^a-z0-9]+', '_', unicodedata.normalize('NFKD', name).encode('ascii', 'ignore').decode().lower().replace("'", '')).strip('_')

v2 = rd(os.path.join(REPO, 'docs', 'world', 'roster', 'roster_v2.json'))['realms']
roster = rd(os.path.join(REPO, 'tools', 'content', 'data', 'world', 'roster.json'))['realms']
by_key = {r['key']: r for r in v2}
names = {}
for r in v2:
    names[norm(r['name'])] = r['key']
    for f in (r.get('formerLabels') or []): names[norm(f if isinstance(f, str) else f.get('name', ''))] = r['key']
for r in roster:
    for f in (r.get('formerLabels') or []):
        if isinstance(f, str) and norm(f) not in names: names[norm(f)] = 'today:' + r['key']

# rulings on names (the answers): never a realm by these
RULED = [(r'\bvez\b', 251), (r'\bnan\b', 251), (r'holy breeze', 251), (r'nazerch', 251), (r'modhi rod', 252), (r"hornan'?s kos", 252),
         (r'\.\.\.', None)]
# labels that are the descriptive name of a realm's own land, folded into that realm (its name in them)
def own_variant(name, holder_name):
    if not holder_name or holder_name == 'wild': return False
    h = norm(holder_name)
    return len(h) > 3 and h in norm(name)

cands = []
def add(name, at, src, holder=None, holder_name=None, conf=None, enclosed=None, note=None, sheet=None):
    cands.append(dict(name=name.strip(), at=at, sources=[src], holder=holder, holder_name=holder_name, conf=conf, enclosed_by=enclosed, note=note, sheet=sheet))

# 1. the survey's labels (places nominal unless map-relief's labels_<sheet>.json gives the fitted place)
fitted = {}
for f in glob.glob(os.path.join(MR, 'labels_*.json')):
    d = rd(f); rows = d if isinstance(d, list) else d.get('labels', [])
    for r in rows:
        if r.get('at'): fitted[norm(r['name'])] = r
for r in csv.DictReader(open(os.path.join(WB, 'survey', 'labels.csv'), encoding='utf-8-sig')):
    if r['type'] not in ('region', 'land_region') or r['carried'] not in ('inside', 'uncarried'): continue
    fx = fitted.get(norm(r['name']))
    # a label on the sea takes the nearest land map-relief found within 80 px (its land_at), when there is one
    at = (fx.get('land_at') or fx['at']) if fx and not fx.get('on_land', True) else fx['at'] if fx else [int(r['px']), int(r['py'])]
    add(r['name'], at, 'labels.csv' + (' (fitted by map-relief)' if fx else ' (nominal)'), r['holder'], r['holder_name'],
        (fx or {}).get('conf') or r['confidence'], note=r['note'], sheet=r['sheet'])
# 2. map-relief's proposals (json, or the md tables of the regions without json)
for f in sorted(glob.glob(os.path.join(MR, 'proposals_*.json'))):
    d = rd(f); rows = d.get('proposals') or d.get('realms') or (d if isinstance(d, list) else [])
    if isinstance(d, dict) and not rows: rows = next((v for v in d.values() if isinstance(v, list)), [])
    reg = re.search(r'proposals_(.+)\.json', f).group(1)
    for p in rows: add(p['name'], p['at'], f'map-relief proposals_{reg}', None, p.get('holder_today'), p.get('conf'), p.get('enclosed_by'), p.get('note'), reg)
for f in sorted(glob.glob(os.path.join(MR, 'proposals_*.md'))):
    reg = re.search(r'proposals_(.+)\.md', f).group(1)
    if os.path.exists(f[:-3] + '.json'): continue
    for ln in open(f, encoding='utf-8'):
        m = re.match(r'\|\s*([^|]+?)\s*\|\s*(\d+),\s*(\d+)\s*\|(.*)', ln)
        if m and m.group(1) not in ('Drawn label',):
            cells = [c.strip() for c in m.group(4).split('|')]
            add(m.group(1), [int(m.group(2)), int(m.group(3))], f'map-relief proposals_{reg} (nominal)', conf=cells[0] if cells else None, note=cells[1] if len(cells) > 1 else None, sheet=reg)
# 3. the owner's own words: Gerelon beside Gelon (answer 269), Gil'dul on its isle (answer 268)
add('Mencnon', [3296, 1986], 'the lore lane (7428ceee7): the owner\'s label west of Mirolon\'s peninsula', None, 'wild', 'uncertain', note='an isle-lordship of the western sound; the label lies on sea')
add("Gil'dul", [2852, 924], 'answer 268 (Gildur; today Floodskar and Tolvael hold its isle)', 'floodskar', 'Floodskar', 'confirmed', note='the isle that Floodskar and Tolvael hold today')

# fold: one candidate per label (the best-placed source first). Two readings of one label fold: the same name, a near name, or a
# near place with a like name (Gredon and Bredo, Halmon Eagle and Haclton Fable, Lccimio and Lucimio, Mp'E and Mp'Eadomar)
# the reading first from map-relief's proposals (read on its fitted sheet), then its fitted labels, the owner's words, the nominal rest
rank = lambda c: (0 if c['sources'][0].startswith('map-relief') and 'nominal' not in c['sources'][0] else 1 if 'fitted' in c['sources'][0] else 2 if c['sources'][0].startswith('answer') else 3)
NEVER_FOLD = {frozenset(('gerelon', 'geelon'))}   # answer 269: two realms
DIRS = {'north', 'south', 'east', 'west', 'upper', 'lower'}
def same_label(a, b):
    na, nb = norm(a['name']), norm(b['name'])
    if na == nb: return True
    if frozenset((na, nb)) in NEVER_FOLD: return False
    wa = set(re.findall(r'[a-z]+', a['name'].lower())) & DIRS; wb = set(re.findall(r'[a-z]+', b['name'].lower())) & DIRS
    if wa != wb: return False                                  # West Goldoor and South Goldoor are two
    if na in v2_names_n or nb in v2_names_n: return False      # a realm's own name never folds into another label
    r = difflib.SequenceMatcher(None, na, nb).ratio()
    d = math.hypot(a['at'][0] - b['at'][0], a['at'][1] - b['at'][1])
    if len(na) > 4 and len(nb) > 4 and r > 0.86: return True
    if d <= 12 and r >= 0.55: return True                      # two readings of one label (Gredon and Bredo, Halmon Eagle and Haclton Fable)
    if d <= 60 and r >= 0.75 and na[0] == nb[0]: return True   # a near reading close by (Fargur and Forgur)
    return False
v2_names_n = {norm(r['name']) for r in v2}
out = []
for c in sorted(cands, key=rank):
    hit = next((o for o in out if same_label(o, c)), None)
    if hit is not None:
        hit['sources'] += c['sources']
        if c['name'] != hit['name'] and c['name'] not in hit.setdefault('variants', []): hit['variants'].append(c['name'])
        continue
    out.append(c)
today_by_name = {norm(r['name']): r for r in roster}
v2_by_today = {(r.get('today') or {}).get('name'): r for r in v2 if isinstance(r.get('today'), dict)}
v2_names = {norm(r['name']): r['key'] for r in v2}
DUMORO = (2900, 2080, 3300, 2350)   # settled by the owner (answers 251 and 253)
ISDUN = {'eagleforest': 'isdun'}     # Isdun's land, behind the map with its way back (returning.json)
# answer 276: descriptive labels ("Lands of Burning Men", "Unforgivable Lands", "The Borderline of Giants", "Swamp Forest", "Cold Lands")
# are places, not realms; Retribution and Mine Den stay realms (answer 269)
DESCRIPTIVE = re.compile(r'\b(lands?|forest|grasslands?|uplands?|shallows|place|borderline|path|wides|mistake|gate|wastes?|coast|pass)\b')
REALM_WORDS = {'retribution', 'mineden'}
# answer 278: the ten labels that lie off today's map on the cold and east sheets are not on the map ("Not everything needs to be on
# the map"); the lore may mention them as place names
OFF_MAP = {'ardfast', 'bicland', 'biclands', 'azlen', 'silland', 'sillands', 'hipolomo', 'prorough', 'luriaiceland', 'luriaicelands',
           'coldlandsoferdae', 'erdae', 'alteringlandsofdeath', 'alteringlandsofdeath', 'devilsplace', 'thedevilsplace'}
# the names he chose among the offered ones (answer 278), and his renames of returning labels (answer 296)
RENAME = {'steadtler': ('Steldar', 278), 'lerenwaith': ('Kelvarn', 296), 'gildul': ('Gildur', 298)}
# rulings by hand, each with its reason (the name tests above cannot tell these)
OVERRIDE = {
    'holod': ('ruled_out', "answer 12: his labels inside Aenor are places in Aenor's crowns, not realms (Holod is not The Hold)"),
    # the lore lane (7428ceee7): folded crowns inside Aenor in 1748, places on the map, released at Aenor's fall
    'leimon': ('ruled_out', "the lore lane (7428ceee7): a folded crown inside Aenor in 1748, a place; it comes out at Aenor's fall"),
    'arcedor': ('ruled_out', "the lore lane (7428ceee7): a folded crown inside Aenor in 1748, a place; it comes out at Aenor's fall"),
    'eronola': ('ruled_out', "the lore lane (7428ceee7): a folded crown inside Aenor in 1748, a place; it comes out at Aenor's fall"),
    'mencnon': ('new', "the lore lane (7428ceee7; answers 240, 246): an isle-lordship of the western sound at its label west of Mirolon's peninsula, where the map has sea; its isle comes with the relief features"),
    'geelon': ('new', "answer 269: Gerelon and Geelon are two realms; his Geelon stands by the Mushroom Forest, apart from roster v2's Gelon on the isle south of Mirolon"),
    # the name test above matches Gerelon to roster v2's Geelon (30a84a6ea) by spelling; they are two realms
    'gerelon': ('new', "answer 269: Gerelon and Geelon are two realms; Gerelon holds the salt freeholds by the Velimti and Mirolon mountains"),
    'shachihata': ('ruled_out',"answer 8: the burning lands stay off the map; Shachihata comes back by its event chain (returning.json)"),
    # answer 296: the retired names that came back as label realms
    'cream': ('ruled_out', "answer 296: Cream has no realm"),
    'tritonspurasula': ('ruled_out', "answer 296: Tritons Purasula has no realm"),
    'morodor': ('new', "answer 296: Morodor stays a realm of his labels under that name"),
}
for c in out:
    n = norm(c['name']); low = c['name'].lower()
    parts = [norm(p) for p in re.split(r'\s*/\s*', c['name'])]
    rule = next(((pat, a) for pat, a in RULED if re.search(pat, low)), None)
    carried = next((names[p] for p in parts if p in names and not names[p].startswith('today:')), None) or next(
        (v2_names[k] for p in parts for k in v2_names if len(p) > 4 and difflib.SequenceMatcher(None, p, k).ratio() >= 0.88), None)
    today = next((today_by_name[p] for p in parts if p in today_by_name), None)
    # a realm's name as a whole word of the label ("Goldoroth Dead Lands", "Poolho Cold Lands"): that realm's own land
    inside_realm = next((r['name'] for r in v2 if len(r['name']) > 3 and norm(r['name']) != n
                         and re.search(r'(?<![a-z])' + re.escape(r['name'].lower()) + r'(?![a-z])', low)), None)
    drawn = any(s.startswith('map-relief') or s.startswith('answer') for s in c['sources'])
    behind = carried and by_key.get(carried) is not None and not by_key[carried].get('onMap')
    if n in OFF_MAP or norm(c['name']) in OFF_MAP or re.sub(r'[^a-z]', '', low) in OFF_MAP:
        c['status'] = 'off_map'; c['why'] = "his label lies off today's map: not on the map, a place name the lore may mention (answer 278)"
    elif n in OVERRIDE:
        c['status'], c['why'] = OVERRIDE[n]
    elif rule:
        c['status'] = 'ruled_out'; c['why'] = f'answer {rule[1]}' if rule[1] else 'illegible label'
    elif n in ISDUN:
        c['status'] = 'carried'; c['why'] = "Isdun's land: Isdun stands behind the map and comes back by a release decision there (returning.json)"
    elif behind:
        c['status'] = 'on_map'; c['v2key'] = carried; c['why'] = f"roster v2 keeps {by_key[carried]['name']} behind the map ({carried}); his label puts it on the map (answer 268)"
    elif carried:
        c['status'] = 'carried'; c['why'] = f'roster v2 realm {carried}'
    elif today and today['name'] in v2_by_today and v2_by_today[today['name']]['name'] != today['name']:
        r2 = v2_by_today[today['name']]
        c['status'] = 'carried'; c['why'] = f"today's {today['name']} ({today['tag']}), which roster v2 renamed {r2['name']}; the owner keeps the new name (answer 276)"
    elif DUMORO[0] <= c['at'][0] <= DUMORO[2] and DUMORO[1] <= c['at'][1] <= DUMORO[3]:
        c['status'] = 'ruled_out'; c['why'] = 'Dumoro as the owner settled it (answers 251, 253)'
    elif own_variant(c['name'], c.get('holder_name')) or inside_realm:
        c['status'] = 'folded'; c['why'] = f"a name of {inside_realm or c['holder_name']}'s own land"
    elif (c.get('holder') == 'aenor' or (c.get('holder_name') or '').startswith('Aenor')) and not drawn:
        c['status'] = 'ruled_out'; c['why'] = "answer 12: his labels inside Aenor are places in Aenor's crowns, not realms"
    elif c['at'][0] < 0 or c['at'][1] < 0 or c['at'][0] >= 5120 or c['at'][1] >= 2560:
        c['status'] = 'off_map'; c['why'] = 'his label lies off today\'s map: not on the map, a place name the lore may mention (answer 278)'
    elif DESCRIPTIVE.search(low) and n not in REALM_WORDS:
        c['status'] = 'place'; c['why'] = 'a descriptive label: a place name on the map, not a realm (answer 276)'
    else:
        c['status'] = 'new'
        if today: c['why'] = f"today's {today['name']} ({today['tag']}) returns under his label"
    if n in RENAME:
        c.setdefault('variants', []).append(c['name']); c['name'], ans = RENAME[n]
        c['why'] = ((c.get('why') or '') + '; ' if c.get('why') else '') + f"named {c['name']} by the owner (answer {ans})"
    c['key'] = c.get('v2key') or key_of(c['name'])
    h = by_key.get(c.get('holder') or '')
    if h is None and c.get('holder_name'):
        h = next((r for r in v2 if r['name'] == c['holder_name'].split(' and ')[0]), None)
    c['region'] = (h or {}).get('land') or c.get('sheet')
    c['people'] = (h or {}).get('people'); c['cut_from'] = (h or {}).get('key')
    c['standing'] = 'free'
out.sort(key=lambda c: (c['status'] != 'new', c['region'] or '', c['name']))
json.dump(dict(schema=1, owner='docs/plans/world_build/scripts/label_realms.py; regenerate, never by hand',
               note="The owner's map labels and map-relief's proposals as realms (answers 268, 269): status new, carried, folded, ruled_out or needs_place.",
               candidates=out), open(os.path.join(WB, 'label_realms.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
from collections import Counter
cnt = Counter(c['status'] for c in out)
md = ['# The realms of the owner\'s map labels (answers 268 and 269)', '',
      'Generated by `scripts/label_realms.py` from the survey\'s `labels.csv`, map-relief\'s proposals and the owner\'s words; regenerate, never edit.',
      'Every region or land_region label that no realm carries becomes a realm unless an answer rules it out (the lead, 27 November 2026).', '',
      'Counts: ' + ', '.join(f'{k} {v}' for k, v in sorted(cnt.items())) + '.', '',
      '| Status | Name | Region | Place | Cut from | People | Encloses it | Sources | Why |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- |']
for c in out:
    md.append(f"| {c['status']} | {c['name']}{' (also ' + ', '.join(c['variants']) + ')' if c.get('variants') else ''} | {c['region'] or ''} | {c['at'][0]}, {c['at'][1]} | {c.get('holder_name') or ''} | {c.get('people') or ''} | {c.get('enclosed_by') or ''} | {'; '.join(c['sources'])} | {c.get('why', '')} |")
open(os.path.join(WB, 'label_realms.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(md) + '\n')
print(dict(cnt), len(out))

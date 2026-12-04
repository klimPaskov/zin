"""The region proposal (worker 6, 22 November 2026; README.md beside this file). Read-only on the mod; writes proposal_<option>.json and
changes.json beside itself. Run after `python regions.py today` has cached the map arrays in WORK.
Rules, from the owner's words of 22 November ("why are the regions so weirdly mapped? ..."):
  - the Lands of the Sun are only the Sunhot lands: the island realms there go to the Islands of the South (SUN_TO_ISLES);
  - Maelwen's Isles are only the tornado isles (the drawing sheet "Tornado Islands"): the cold north isle, drawn "Poolho Cold Lands",
    goes to the Cold Lands; Sang Tilu, a Sunhot realm on a tornado isle, comes in (MAELWEN_MOVES);
  - the Cold Lands and the West Lands are divided by the Long Ice (LONG_ICE, traced on the map along its lake chain): each state of
    the two lands goes to the side of the river its land lies on, and a realm to the side most of its land lies on;
  - the Middle Lands and the Magical Lands are divided by the Wall: Kingson (the owner, owner_answers_20261121.md line 93), Skribik
    (the chapters) and Ghurgorak (on the central landmass east of the Wall) go to the Magical Lands, and so does the Mirolon peninsula
    east of the Wall's south end (WALL_MOVES);
  - the Ember Lands are only Volgan's isle (Vez) and the Nether: every state on their landmasses is Ember Lands (Khrazael's isle is the
    Nether island; the islets of Nan and Noquis are joined to Vez), the peninsula goes with Mirolon (WALL_MOVES), Olen to the southern
    landmass, where most of its land lies;
  - states follow their land: a state in the tornado isles is Maelwen's (Poolho's cold north isle the Cold Lands'), a state of a
    tornado realm elsewhere goes to the land it lies in (TORNADO_BOX, ISLAND_STRAYS);
  - the impassable strips along the map's east and west edges that are owned by realms from across the map (East and Maelwen realms
    on the west edge, Cold Lands realms on the east edge) belong to no land; a land's own edge cliff keeps its region (EDGE_X);
  - the South Lands and the East Lands: three options on natural lines (OPTIONS)."""
import os, sys, json
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import regions as R
TARGETS = os.path.join(R.ROOT, 'tools', 'content', 'data', 'world', 'population_targets.json')

SUN_TO_ISLES = {'ELV': 'Elvana: its land is two island groups off the north coast (the cape is not on the map)',
                'SOY': 'Soyano: the white-ship isles of the north-west',
                'LUN': 'The Lunts: Hol\'s Great Volcano, an isle',
                'IHU': 'Ihuy: the Ihuy (Hol) islands',
                'TRY': 'Tariyyan: Tariyyan isle'}
MAELWEN_MOVES = {'PLH': ('cold_lands', 'Poolho: the cold north isle, drawn "Poolho Cold Lands" on the Tornado Islands sheet; the chapter gives its yeti to the Cold Lands'),
                 'STI': ('tritons_islands', 'Sang Tilu: a Sunhot realm whose isle lies inside the eastern arc of the tornado isles')}
WALL_MOVES = {'KIN': ('magical_lands', 'Kingson: inside its ring east of the Wall\'s crest; the owner: "Kingson is not part of the middle lands, it is part of the magical lands" (still in the Oath)'),
              'SKB': ('magical_lands', 'Skribik: the Wall\'s outer, eastern slope (magical_lands.md, middle_lands.md)'),
              'GHU': ('magical_lands', 'Ghurgorak: on the central landmass east of the Wall, on the Mushroom Forest\'s coast; the only East Lands realm on that landmass'),
              'MIR': ('magical_lands', 'Mirolon: the peninsula lies east of the Wall\'s south end, under the Nolorim heights (Kingson\'s precedent: region by land, the Oath kept)'),
              'HAL': ('magical_lands', 'Halia: the peninsula\'s salt coast, with Mirolon'),
              'KRT': ('magical_lands', 'Krittik: the east end of the Mirolon Mountains, with Mirolon'),
              'MOH': ('magical_lands', 'Mohelin: the east edge of the Great Swamp on the peninsula, with Mirolon'),
              'VNG': ('magical_lands', 'Vengaron: Dolgarunon isle in Mirolon\'s gulf, with Mirolon')}
# Realms the chapters place on one side of the Wall (magical_lands.md 774, 420, 425; middle_lands.md 635, 636, 638, 1087): they keep
# that region whatever today's realm borders do; pass 13 draws them on their side of the crest.
CHAPTER_SIDE = {'BEK': 'middle_lands', 'BRR': 'middle_lands', 'SKO': 'middle_lands', 'KUN': 'middle_lands', 'DNL': 'middle_lands',
                'WOR': 'magical_lands', 'LVF': 'magical_lands', 'UNS': 'magical_lands', 'ZRG': 'magical_lands', 'RIX': 'magical_lands', 'YAV': 'magical_lands'}
EMBER_MOVES = {}
EMBER_SEATS = ('PUV', 'NET')          # Volgan's realm on Vez and the Nether: their landmasses are the Ember Lands
TORNADO_BOX = (60, 560, 1150, 1760)   # x0, x1, y0, y1 of the tornado isles on the map
ISLAND_STRAYS = {1561: 'west_lands', 2100: 'islands_of_the_south'}   # Benan's islet on the West Lands coast; Santon's islet by the Sun isles
# The Long Ice on the map, west to east (map pixels): the line through its lakes and the river between them, from the west coast to
# its mouth on the central sea.
LONG_ICE = [(470, 742), (560, 736), (797, 746), (901, 739), (997, 725), (1041, 729), (1104, 689), (1160, 679), (1194, 680),
            (1247, 711), (1372, 758), (1400, 768)]
EDGE_X = (45, 5075)
# The Wall's crest, north to south: relief E4's (C:\zmap\relief\relief_run_E4.json, the crest the map rebuild draws; the lead
# accepted Kingson on it), closed to the north and south coasts.
WALL = [(3280, 1030)] + [(x, y) for x, y, *_ in json.load(open(r'C:\zmap\relief\relief_run_E4.json', encoding='utf-8'))['wall']] + [(3326, 1830)]
def wall_x(y):
    ys, xs = zip(*sorted((b, a) for a, b in WALL)); return float(np.interp(y, ys, xs))
WALL_BOX = (3150, 3720, 1000, 1880)   # x0, x1, y0, y1: the states the Wall divides
# South and East: the realms of the south-east that each option puts in the South Lands (all others there go to the East Lands)
SOUTH_WEST_LOBE = ['WAH', 'SHN', 'TUO', 'SHC', 'FII', 'LBS', 'ASH', 'SEB', 'ATS', 'OLE']
OPTIONS = {
    'hardtmuth': dict(title='Option 1: the Hardtmuth line',
                      line='the crest of the Reeto Heights and the Hardtmuth Mountains, from the rift coast at Atssuun to the Line of Sun; the geography model\'s own border ("the Hardtmuth chain on the east")',
                      south=SOUTH_WEST_LOBE + ['LUT'],
                      path=[(3970, 1600)] + [tuple(q) for q in json.load(open(os.path.join(HERE, 'hardtmuth_crest_today.json')))]),   # crest.py, today's relief (answer 133); hardtmuth_crest.json is E4's for the rebuild
    'massif': dict(title='Option 2: the foot of the great massif',
                   line='the western and southern foot of the central massif (Noris, Azano, Pornivior) and the Kersian valley: the desert corridor of the Hardtmuth passes with Miaed, and the Alerhia valley, go to the South',
                   south=SOUTH_WEST_LOBE + ['LUT', 'HRD', 'MIE', 'ALR'],
                   path=[(4080, 1660), (4110, 1800), (4115, 1960), (4092, 2060), (4105, 2160), (4150, 2230), (4230, 2330), (4300, 2560)]),
    'south_belt': dict(title='Option 3: the southern belt',
                       line='option 2, then east along the great valley under the Hellfire range to the east edge: the South Lands become the whole southern edge of Aoaz, with the Hellfire and Pego mountains',
                       south=SOUTH_WEST_LOBE + ['LUT', 'HRD', 'MIE', 'ALR', 'LIO', 'ERG', 'RHA', 'NUA', 'PON'],
                       path=[(4080, 1660), (4110, 1800), (4115, 1960), (4092, 2060), (4105, 2160), (4150, 2230), (4230, 2280), (4450, 2300), (4700, 2290), (4900, 2300), (5120, 2300)]),
}
NORIS_ENCLAVES = {'ZAA': 'Zaahduum: caves of the southern Noris Desert, inside the East', 'YLK': 'Yaalkhoor: the Noris Wadi gorges, inside the East',
                  'DWA': 'Dwaarqaad: a tomb plateau in the Noris massif, inside the East'}

def ice_y(x):
    xs, ys = zip(*LONG_ICE); return float(np.interp(x, xs, ys))

def build(option):
    defs, ids, p2s, owner, sprov, realm = R.load()
    C = json.load(open(os.path.join(R.WORK, 'cent.json')))
    today = {int(s): realm.get(v['owner'], {}).get('region') for s, v in C['states'].items()}
    rmove = {}
    why = {}
    for t, w in SUN_TO_ISLES.items(): rmove[t] = 'islands_of_the_south'; why[t] = w
    for d in (MAELWEN_MOVES, WALL_MOVES, EMBER_MOVES):
        for t, (r, w) in d.items(): rmove[t] = r; why[t] = w
    for t, w in NORIS_ENCLAVES.items(): why['_' + t] = w
    O = OPTIONS[option]
    from skimage.measure import points_in_poly
    pth = O['path']
    _poly = np.array(pth + ([(5120, 2560)] if pth[-1][0] >= 5120 else []) + [(3200, 2560), (3200, 1600)], float)
    class south_poly:
        contains_point = staticmethod(lambda p: bool(points_in_poly(np.array([p], float), _poly)[0]))
    # states: the realm's region, then the Long Ice and the edge strips by the land itself
    sreg, note = {}, {}
    for s, v in C['states'].items():
        s = int(s); t = v['owner']; r = rmove.get(t, realm.get(t, {}).get('region'))
        if v['imp'] and (v['x'] < EDGE_X[0] and r != 'cold_lands' or v['x'] > EDGE_X[1] and r != 'east_lands'):
            r = 'edge'; note[s] = 'edge strip owned from across the map'
        elif r in ('cold_lands', 'west_lands') and 450 < v['x'] < 1420:
            r = 'cold_lands' if v['y'] < ice_y(v['x']) else 'west_lands'
        elif r in ('middle_lands', 'magical_lands') and WALL_BOX[0] < v['x'] < WALL_BOX[1] and WALL_BOX[2] < v['y'] < WALL_BOX[3]:
            r = 'middle_lands' if v['x'] < wall_x(v['y']) else 'magical_lands'
        elif r in ('south_lands', 'east_lands') or t == 'OLE':
            r = 'south_lands' if south_poly.contains_point((v['x'], v['y'])) else 'east_lands'
        sreg[s] = r
    # islands by their land
    from scipy import ndimage as ndi
    smap = np.load(os.path.join(R.WORK, 'smap.npy')); lab, _ = ndi.label(smap > 0)
    mass = {int(s): int(lab[v['y'], v['x']]) if smap[v['y'], v['x']] == int(s) else int(np.bincount(lab[smap == int(s)]).argmax()) for s, v in C['states'].items()}
    ember_mass = {mass[int(s)] for s, v in C['states'].items() if v['owner'] in EMBER_SEATS}
    for s, v in C['states'].items():
        s = int(s)
        if sreg[s] == 'edge': continue
        if mass[s] in ember_mass: sreg[s] = 'ember_lands'
        elif TORNADO_BOX[0] < v['x'] < TORNADO_BOX[1] and TORNADO_BOX[2] < v['y'] < TORNADO_BOX[3] and sreg[s] not in ('west_lands', 'cold_lands') or (v['owner'] in MAELWEN_MOVES and False):
            sreg[s] = 'cold_lands' if v['owner'] == 'PLH' else 'tritons_islands'
        if s in ISLAND_STRAYS: sreg[s] = ISLAND_STRAYS[s]
        if v['owner'] == 'PLH': sreg[s] = 'cold_lands'
    # a state's region follows its land (the river's bank, the Wall's side); a realm's region is where most of its land lies, and a
    # realm with land on both sides is listed for pass 13, which draws the realm borders on the river and the crest
    split = {}
    for t in sorted(set(v['owner'] for v in C['states'].values() if v['owner'])):
        for pair, name, box in ((('cold_lands', 'west_lands'), 'the Long Ice', lambda v: 450 < v['x'] < 1420),
                                (('middle_lands', 'magical_lands'), 'the Wall', lambda v: WALL_BOX[0] < v['x'] < WALL_BOX[1] and WALL_BOX[2] < v['y'] < WALL_BOX[3]),
                                (('south_lands', 'east_lands'), O['title'], None)):
            if rmove.get(t, realm.get(t, {}).get('region')) not in pair and not (t == 'OLE' and pair[0] == 'south_lands'): continue   # only realms of the two lands the line divides
            sts = [int(s) for s, v in C['states'].items() if v['owner'] == t and sreg[int(s)] in pair]
            if not sts: continue
            px = {}
            for s in sts: px[sreg[s]] = px.get(sreg[s], 0) + C['states'][str(s)]['px']
            best = max(px, key=px.get)
            if t in WALL_MOVES or t in MAELWEN_MOVES: best = rmove[t]   # an owner's or a chapter's word stands
            if t in CHAPTER_SIDE: best = CHAPTER_SIDE[t]
            side = {'west_lands': 'south of the Long Ice', 'cold_lands': 'north of the Long Ice', 'middle_lands': 'west of the Wall',
                    'magical_lands': 'east of the Wall', 'south_lands': 'on the South side of the line', 'east_lands': 'on the East side of the line'}[best]
            if best != realm.get(t, {}).get('region') and (t not in rmove or pair[0] == 'south_lands'):
                rmove[t] = best; why[t] = f'{realm[t]["name"]}: most of its land lies {side} ({px[best]:,} of {sum(px.values()):,} px)'
            elif pair[0] == 'south_lands' and t in rmove and rmove[t] != best and t != 'OLE':
                rmove.pop(t); why.pop(t, None)
            if len(px) > 1:
                split[t] = dict(name=realm[t]['name'], line=name, realm_region=rmove.get(t, realm.get(t, {}).get('region')), px=px,
                                states_other_side=sorted(s for s in sts if sreg[s] != rmove.get(t, realm.get(t, {}).get('region'))))
    return dict(option=option, realms=rmove, why=why, states=sreg, today=today, notes=note, split=split)

def totals(P):
    T = json.load(open(TARGETS, encoding='utf-8'))
    old, new = {}, {}
    for t, r in T['realms'].items():
        old[r['region']] = old.get(r['region'], 0) + r['total']
        n = P['realms'].get(t, r['region']); new[n] = new.get(n, 0) + r['total']
    return old, new

if __name__ == '__main__':
    out = {}
    for o in OPTIONS:
        P = build(o); old, new = totals(P)
        P['population_old'], P['population_new'] = old, new
        json.dump(P, open(os.path.join(R.WORK, f'proposal_{o}.json'), 'w'), indent=1)
        out[o] = dict(realms=P['realms'], population_new=new)
        print(o, len(P['realms']), {k: round(v / 1e6, 2) for k, v in sorted(new.items(), key=lambda kv: -kv[1])})
    print('old', {k: round(v / 1e6, 2) for k, v in sorted(old.items(), key=lambda kv: -kv[1])})
    P = build('hardtmuth')
    for k, v in P['why'].items(): print(k, '|', v)

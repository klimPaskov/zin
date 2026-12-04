"""Forces and manpower plan: the researched law ladder plus each realm's lore case, measured against the starting armies.
Inputs: w5table.json (roster, divisions, men today), gamepeople.txt, the draft assignment below. Writes sim_out.json and prints a summary."""
import json, collections, math, os
S = os.path.dirname(os.path.abspath(__file__))
ROWS = {o['tag']: o for o in json.load(open(os.path.join(S, 'w5table.json'), encoding='utf-8'))['rows']}
GP = dict(l.split() for l in open(os.path.join(S, 'gamepeople.txt')))
RPF = dict(men=0.1, elves=-0.35, sun_elves=-0.5, giants=-0.5, ents=-0.6, yeti=-0.25, trolls=-0.2, orcs=0.25, the_dead=0.4, demons=-0.4)
# The researched ladder (share of the whole population that may be recruited over a war; research_manpower.md section 10 and the verdict).
LAW = dict(disarmed=0.01, volunteers=0.015, lords_levy=0.03, great_levy=0.05, writ=0.10, every_hand=0.15, last_levy=0.20)
K = 0.2                     # land battalion scale (200-man companies)
FLOOR = 20000               # no standing division below this many people
REINF = dict(peace=0.10, war=0.25)   # a year of replacement: peacetime 5-10%, wartime 20-25% (section 8)
GARRISON_SHARE = 0.5        # Army of Flanders 1639: just under half in garrisons (section 6)
HIRED_SHARE = dict(default=1/3, OST=0.5)  # foreigners a third to over a half of 18th-century armies (section 3)

WAR_DAY_ONE = 'GNW THN PEK GIR SAO WER STA DRA NRS MOS RHM CLD HOR MLK DND BLN BLK DRK BAU GOL DNT POT'.split()
BASIS = {}
def put(basis, tags, law=None):
    for t in tags.split(): BASIS[t] = (basis, law)
put('war_footing', 'GNW THN PEK GIR SAO WER STA DRA NRS MOS RHM CLD HOR DND BLN BLK DRK BAU', 'great_levy')
put('war_footing', 'GOL MLK', 'writ')                         # the conqueror's press; "every runaway is a spear"
put('martial_frontier', 'KON ELR KRA GOO TUM HRR VDN ENH DAE OMR CUR TRW', 'great_levy')
put('lords_levy', 'MAG', 'great_levy')                      # lead's ruling: the wardens of the Sung Ground
put('martial_frontier', 'MIR HER', 'writ')                    # a year on the beacons for every free man and woman; every second son
put('steppe_host', 'HNH NOH YAI RAK ATS', 'writ')             # Mongols 1206: 10-14% of the people in the saddle
put('clan_militia', 'WAH RHA WOQ BUD SDE SEL NOL NGI LUN WEL ESI DUL SKB DAK KRR BLU WIL FEA SEI DRE GLI HAL NUR SHH ULW MUD ORH', 'great_levy')
put('peace_bound', 'WEN FRE PAZ NAA LEN LIG ELV IHU OLE KEA MOA', 'volunteers')
put('own_mechanic', 'ZOL PUV VRH OXU', None)
OVER = collections.defaultdict(list)
def over(name, tags):
    for t in tags.split(): OVER[t].append(name)
over('host_beyond_means', 'AEN GOL KLU STA')
over('hired_companies', 'OST SAO STA BLK LUT CRG')
over('sellswords', 'BLD DSK SEB KHB BUN SKO RAK ATS DLN RAE SNT GHU KLU')
over('sworn_order', 'NRS MLK ERC GOO WOR TLS RNB NGH DND YAV ELD KNO STO SEB LEN')
over('garrison_line', 'MAG ERC MIE KIN PRL HER DND BUU KLU WRL REN KUN TUO BOR XIS BEK HOT GRO GIR CLD MLK LUT NOL YLK MIR')
over('contingent', 'DRK BAU CRG ORH DRA MOS NEZ KHO DLN NAN')
over('navy_first', 'LER NAA BLN RAE GHU BEN SNT NND DUN SOY TAM VRN SHN WND')

out = []
for t, o in ROWS.items():
    basis, law = BASIS.get(t, ('lords_levy', 'lords_levy'))
    people = GP.get(t, 'men'); pop = o.get('pop_states') or o['pop_roster']
    divs, men = o.get('div', 0) or 0, o.get('men', 0) or 0
    per = men / divs * K if divs else 0
    r = dict(tag=t, name=o['name'], people=people, pop=pop, basis=basis, overlays=OVER.get(t, []), divs_today=divs, men_today=men)
    if basis == 'own_mechanic' or not divs:
        r.update(law=law, keep=divs, case='own' if basis == 'own_mechanic' else 'no army'); out.append(r); continue
    if pop < FLOOR:
        r.update(basis='levy_only', law='lords_levy', keep=0, case='levy_only'); out.append(r); continue
    share = LAW[law]
    hired = 0
    if 'hired_companies' in r['overlays']:
        hired = round(divs * HIRED_SHARE.get(t, HIRED_SHARE['default']))
    pool = pop * share * (1 + RPF[people])
    need_k = 1 + (REINF['war'] if t in WAR_DAY_ONE else REINF['peace'])
    own = divs - hired
    keep = own
    crisis = 'host_beyond_means' in r['overlays']
    if pool < need_k * own * per and not crisis:
        keep = max(1, min(own, int(pool / need_k // per)))
    ratio = pool / (need_k * keep * per) if keep else None
    r.update(law=law, share=share, pool=int(pool), need_factor=need_k, hired=hired, own=keep, keep=keep + hired, men_after=int((keep + hired) * per),
             ratio=round(ratio, 2) if ratio else None, case='crisis' if crisis and ratio and ratio < 1 else ('trim' if keep < own else 'ok'))
    out.append(r)
json.dump(out, open(os.path.join(S, 'sim_out.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
c = collections.Counter(r['case'] for r in out); print('cases', dict(c))
print('basis', dict(collections.Counter(r['basis'] for r in out)))
print('overlays', dict(collections.Counter(x for r in out for x in r['overlays'])))
print('trimmed:', [(r['name'], r['divs_today'], r['keep'], r['law']) for r in out if r['case'] == 'trim'])
print('crisis:', [(r['name'], r['divs_today'], r['ratio']) for r in out if 'host_beyond_means' in r['overlays']])
print('divisions cut', sum(r['divs_today'] - r['keep'] for r in out if r['case'] == 'trim'), 'peace-bound cut', sum(r['divs_today'] - r['keep'] for r in out if r['basis'] == 'peace_bound'))
by = {r['name']: r for r in out}
wars = json.load(open(os.path.join(S, '..', '..', '..', 'tools', 'content', 'data', 'first_wars.json'), encoding='utf-8'))['wars']
for w in wars:
    s = lambda names, k: sum(by[n].get(k) or 0 for n in names if n in by)
    print(w['name'], 'divisions', s(w['sideA'], 'divs_today'), 'v', s(w['sideB'], 'divs_today'), '->', s(w['sideA'], 'keep'), 'v', s(w['sideB'], 'keep'),
          '| men today', s(w['sideA'], 'men_today'), 'v', s(w['sideB'], 'men_today'), '-> after', s(w['sideA'], 'men_after'), 'v', s(w['sideB'], 'men_after'))
    for n in w['sideA'] + w['sideB']:
        r = by[n]; print('    ', n, r['basis'], r.get('law'), r['divs_today'], '->', r['keep'], 'ratio', r.get('ratio'), r['overlays'])
for n in ['Lerendor', 'Aenor', 'Eekedor', 'Coldor', 'Goldoroth', 'Melkgard', 'Ostoroth', 'Puvulan', 'Magical Forest', 'Wennarith', 'Naamis', 'Olen', 'Freshon']:
    r = by[n]; print(n, r['basis'], r.get('law'), r['divs_today'], '->', r['keep'], 'hired', r.get('hired'), 'ratio', r.get('ratio'), r['case'])

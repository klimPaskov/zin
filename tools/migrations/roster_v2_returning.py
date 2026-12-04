"""Roster v2: the realms of today that return (owner answers 240, 247 and 252), written as the world bible's returning list and as the
owner's rulings on their states. Deterministic; run from the repository root:

    python -B tools/migrations/roster_v2_returning.py            dry run: the summary
    python -B tools/migrations/roster_v2_returning.py --apply    writes docs/world/roster/returning.json, the returning entries of
                                                                 tools/content/data/world/ownership_v2_rulings.json and the returning
                                                                 point rulings of tools/content/data/world/ownership_v2_point_rulings.json

The list (docs/plans/world_build/ending_realms_review.md and returning_peoples.json, as the owner answered them):
  - the lane cuts return as they were (answer 247);
  - the realms cut under the owner's rules on peoples return with an allowed people in place of the barred one, and no animal-headed
    realm returns as such (answer 247 and its addition);
  - Sulbael returns; Modhi Rodrik does not exist and Hornan's Kos stays off (answer 252); Ukhazorr and Sempos stay ended;
  - Mohelin returns small, two normal states of the swamp edge (answer 252), and Krittik on one state of the Mirolon Mountains, the
    bay isle that was Krittik's being Olen's (answer 246): both placed by point on the re-cut states;
  - Shachihata returns behind the map (answer 8 keeps the far south off it), and Dransel and Isdun, landless today, stay landless.
Land: each returning realm takes back its states of today. Where roster v2 gave them to a new realm, the two share them: the
returning realm takes the half nearest its own capital of today, the new realm keeps the rest and at least one; land that went wild
or to a continued realm comes back whole. States the owner has ruled on since (the Ember Lands, Nereras and Dolsul) keep his ruling."""
import json, os, sys, math, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
rd = lambda p: json.load(open(os.path.join(ROOT, p), encoding='utf-8'))
key_of = lambda name: re.sub(r'[^a-z0-9]+', '_', name.lower().replace("'", '')).strip('_')

AS_WERE = {  # tag: chapter land (answer 247: the lane cuts return as they were; answer 252: Sulbael)
    'KLU': 'middle_lands', 'SRR': 'middle_lands', 'DLD': 'middle_lands', 'TLS': 'middle_lands', 'SUL': 'middle_lands',
    'NUH': 'north_lands', 'VST': 'cold_lands', 'TRR': 'cold_lands', 'TIN': 'cold_lands', 'HII': 'cold_lands', 'ORN': 'cold_lands', 'GLM': 'cold_lands',
    'NOQ': 'ember_lands', 'KRT': 'ember_lands',
    'MDK': 'magical_lands', 'LNW': 'magical_lands',
    'BUD': 'east_lands', 'KAA': 'east_lands', 'LIO': 'east_lands',   # Barzoth (BRZ) waits for a name: its own is a gated deep-past name (modules/chronicle.mjs DEEP_NAMES, kalioth)
    'SHC': 'south_lands', 'ATS': 'south_lands', 'LBS': 'south_lands', 'ASH': 'south_lands',
    'LUN': 'lands_of_the_sun',
    'NUW': 'islands_of_the_south',
}
ALLOWED_LAND = {  # tag: chapter land for the realms that return with an allowed people (returning_peoples.json gives the people)
    'KRR': 'middle_lands', 'KAU': 'middle_lands', 'NOH': 'middle_lands', 'VRD': 'middle_lands', 'VAE': 'middle_lands', 'OTR': 'middle_lands',
    'NLD': 'dark_lands', 'MSG': 'dark_lands', 'NGH': 'dark_lands', 'WUL': 'dark_lands', 'SKU': 'dark_lands',
    'YAI': 'lands_of_the_sun', 'STI': 'lands_of_the_sun', 'TRY': 'lands_of_the_sun', 'SUK': 'lands_of_the_sun', 'ALN': 'lands_of_the_sun',
    'TRW': 'west_lands', 'MRW': 'west_lands', 'WEL': 'west_lands', 'BLU': 'west_lands', 'MUD': 'west_lands',
    'RFW': 'maelwens_isles', 'AUO': 'maelwens_isles', 'STO': 'maelwens_isles', 'HAP': 'maelwens_isles', 'PLH': 'maelwens_isles', 'TTH': 'maelwens_isles',
    'VAT': 'cold_lands', 'VID': 'cold_lands', 'ULV': 'cold_lands', 'SAE': 'cold_lands', 'HLG': 'cold_lands', 'DNT': 'cold_lands',
    'NSH': 'magical_lands', 'ZIL': 'magical_lands', 'DLO': 'magical_lands', 'ISM': 'magical_lands',
    'KNO': 'north_lands', 'SEU': 'north_lands', 'DRN': 'north_lands', 'ISD': 'north_lands', 'NIM': 'north_lands',
    'YAS': 'islands_of_the_south', 'SUY': 'islands_of_the_south',
    'VNG': 'ember_lands', 'KHR': 'ember_lands',   # Zhavokh returns as Bazgor, which stands on its land on its tag ZHA (owner answers 247, 253)
    'DNR': 'east_lands', 'BUU': 'east_lands', 'ESI': 'east_lands', 'YLK': 'east_lands', 'KHB': 'east_lands',
    # answer 299: every strange people but the yeti keeps one realm, remote, small and insignificant; these brought a kind a second time and
    # return as men of their land (the lore lane's realm files, 572239a17)
    'MOH': 'ember_lands', 'MLM': 'east_lands', 'NUU': 'east_lands', 'NUA': 'east_lands', 'RAK': 'east_lands', 'SHH': 'east_lands', 'NUR': 'east_lands',
    'HLS': 'lands_of_the_sun', 'ILM': 'lands_of_the_sun',
    # and the six the realm files already wrote as men or elves (the lore lane's check, 28 November 2026)
    'GLL': 'dark_lands', 'DAE': 'magical_lands', 'ILA': 'magical_lands', 'MIH': 'magical_lands', 'THY': 'magical_lands', 'FII': 'south_lands',
    # answers 338 (the Meqqar retired) and 346 (the Kaar are works, not a people): men, as the realm files have them (4322ee398)
    'KOA': 'islands_of_the_south', 'ZAA': 'east_lands',
    'HRD': 'south_lands', 'SEB': 'south_lands',
}
BEHIND = {'SHC', 'DRN', 'ISD'}                     # behind the map: answer 8 (Shachihata); landless today (Dransel, Isdun)
# the way back for the realms behind the map (the lead, 27 November): the cores they are given and the route that brings them on the map.
# Cores are by point, resolved on the re-cut states at the joint apply (the state at the point and the n - 1 of the same holder nearest
# it), because the re-cut renumbers the states. The decision and event work is routed by the lead.
WAY_BACK = {
    'SHC': dict(route='event', how='a South Lands event chain: the burning lands of the far south break through on the Burning Rim, and '
                'Shachihata takes the rim states as its march (answer 8 keeps the lands themselves off the map)',
                cores=dict(at=[3902, 2508], states=2), releasedFrom='the holders of the Burning Rim at the time (the wild rim, Ibbaru, Tumo)'),
    'DRN': dict(route='decision', how='a release decision of the holder of the Koursel in the east Swy Forest (Lerendor at the start): '
                'Dransel, of men of the forest, is set up as its subject or freed', cores=dict(at=[2878, 910], states=1), releasedFrom='lerendor'),
    'ISD': dict(route='decision', how='a release decision of the holder of the Eagle Forest (Lerendor at the start): Isdun, of men, is '
                'set up as its subject or freed', cores=dict(at=[2929, 997], states=1), releasedFrom='lerendor'),
}
BY_POINT = {'MOH': dict(at=[3395, 1863], states=2), 'KRT': dict(at=[3398, 1942], states=1),
            'NOQ': dict(at=[3085, 2300], states=1)}   # Noquis on one state of Dumoro's coast, its old isle Unlo Taloro's (the lore lane, 7428ceee7)   # Mirolon's west edge and its south-west mountains, so Mirolon keeps one large body (answer 249)   # placed on the re-cut states
# a returning realm's bond where an answer or its approved realm file sets it (otherwise it keeps today's): Khrazael, a demon court of
# the Nether among the devils (answer 247); Isemkei, Mishaleth, Dountumm and Zilmora free, as their realm files have them (the lead,
# 28 November 2026: answer 247's "return as they were" is their name, people and land, not today's bond; Coldor's approved plan has
# Dountumm free)
BOND = {'KHR': 'vassal of The Nether', 'ISM': 'free', 'MIH': 'free', 'DNT': 'free', 'ZIL': 'free'}
# a returning realm the owner renamed (its key and tag stay): the isle realm on Braenndor is Skeirn, Melkgard's seat keeps Vindklev
# (answers 310, 318)
NAMES = {'VID': ('Skeirn', 318)}
OWN_LAND = {'KHR': [2242, 2266]}                   # Khrazael on the Death Islands as the Nether's subject (answer 247): the Nether keeps its isle
PEOPLE_KIT = {'men': 'men', 'island men': 'men', 'isle men': 'men', 'orcs': 'orcs', 'gnomes': 'gnomes', 'elves': 'elves', 'demons': 'demons'}

def main():
    apply_ = '--apply' in sys.argv
    roster = {r['tag']: r for r in rd('tools/content/data/world/roster.json')['realms']}
    peoples = {r['tag']: r for r in rd('docs/plans/world_build/returning_peoples.json')['realms']}
    v2 = rd('docs/world/roster/roster_v2.json')
    newkeys = {r['key'] for r in v2['realms'] if r.get('onMap') and r.get('today') == 'new'}
    own = rd('tools/content/data/world/ownership_v2.json')
    sts = {s['id']: s for s in own['states']}
    rul = rd('tools/content/data/world/ownership_v2_rulings.json')
    ruled_by_owner = {r['id'] for r in rul['states'] if r.get('group') != 'returning'}
    # states an answer cuts out as a new realm (docs/plans/world_build/split_realms.json; answer 299: the Bloodsap Wood from Nurolena)
    ruled_by_owner |= {sid for a in rd('docs/plans/world_build/split_realms.json')['realms'] for sid in a['states']}
    caps = {c['tag']: c['state'] for c in rd('tools/content/data/world/state_assignment.json')['capitals']}
    pre = lambda s: s.get('ruledOver', s['holder']) if s.get('rule') == 'ruling' and s['id'] not in ruled_by_owner else s['holder']
    realms, rulings, problems = [], [], []
    for tag in sorted(set(AS_WERE) | set(ALLOWED_LAND)):
        o = roster.get(tag)
        if not o: problems.append(f'{tag}: not in today\'s roster'); continue
        land = AS_WERE.get(tag) or ALLOWED_LAND[tag]
        p = peoples.get(tag)
        allowed = p['people'] if p and tag in ALLOWED_LAND else None
        kit = None
        if allowed:
            head = allowed.split(',')[0].strip()
            kit = next((v for k, v in PEOPLE_KIT.items() if head.startswith(k)), 'men')
        rec = dict(tag=tag, key=key_of(o['name']), name=NAMES[tag][0] if tag in NAMES else o['name'], land=land, onMap=tag not in BEHIND,
                   group='rules on peoples' if tag in ALLOWED_LAND else 'lane cut',
                   people=allowed or 'as today', peopleKit=kit or o.get('people'), barred=(p or {}).get('barred') if allowed else None,
                   animalHeadBefore=bool((p or {}).get('animalHead')), answer=(p or {}).get('answer') or (252 if tag in ('SUL', 'MOH') else 247),
                   placedByPoint=BY_POINT.get(tag), wayBack=WAY_BACK.get(tag), **({'standing': BOND[tag]} if tag in BOND else {}), source='docs/plans/world_build/ending_realms_review.md; returning_peoples.json')
        realms.append(rec)
        if not rec['onMap'] or tag in BY_POINT: continue
        mine = [s for s in sts.values() if s['today'] == tag] if tag not in OWN_LAND else [sts[i] for i in OWN_LAND[tag]]
        cap = caps.get(tag)
        cx, cy = (sts[cap]['centroid'] if cap in sts else (sum(s['centroid'][0] for s in mine) / max(1, len(mine)), sum(s['centroid'][1] for s in mine) / max(1, len(mine))))
        by_holder = {}
        for s in mine:
            if s['id'] in ruled_by_owner: continue
            # the holder before the returning rulings (ruledOver), so a second run reads the same land as the first and changes nothing
            by_holder.setdefault(pre(s), []).append(s)
        for h, ss in by_holder.items():
            if h in newkeys:
                ss = sorted(ss, key=lambda s: (s['centroid'][0] - cx) ** 2 + (s['centroid'][1] - cy) ** 2)
                total_h = sum(1 for s in sts.values() if pre(s) == h)
                take = len(ss) // 2 if len(ss) > 1 else (1 if total_h > len(ss) else 0)
                take = min(take, total_h - 1)
                ss = ss[:max(0, take)]
            for s in ss:
                rulings.append(dict(id=s['id'], holder=rec['key'], answer=rec['answer'], group='returning', why=f"{o['name']} returns on its land of today ({rec['group']})"))
        if not any(r['holder'] == rec['key'] for r in rulings): problems.append(f'{o["name"]} ({tag}): no state came back')
    print(f'returning realms {len(realms)} (on the map {sum(1 for r in realms if r["onMap"])}), state rulings {len(rulings)}, problems {len(problems)}')
    for p in problems: print('  ' + p)
    if apply_:
        doc = dict(schema=1, owner='tools/migrations/roster_v2_returning.py; regenerate, never by hand',
                   note="Today's realms that return (owner answers 240, 247, 252, 299), read by docs/world/roster/tools/build.py; people is the allowed people in place of the barred one, or 'as today'.",
                   realms=realms)
        json.dump(doc, open(os.path.join(ROOT, 'docs/world/roster/returning.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
        rul['states'] = [r for r in rul['states'] if r.get('group') != 'returning'] + rulings
        json.dump(rul, open(os.path.join(ROOT, 'tools/content/data/world/ownership_v2_rulings.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
        pp = os.path.join(ROOT, 'tools/content/data/world/ownership_v2_point_rulings.json')
        pts = json.load(open(pp, encoding='utf-8')) if os.path.exists(pp) else dict(schema=1, note='Rulings by point on the re-cut states (docs/plans/world_build/scripts/world_recut.py): a realm takes the re-cut state at the point and the states of the same holder nearest it.', rulings=[])
        pts['rulings'] = [r for r in pts['rulings'] if r.get('group') != 'returning'] + [
            dict(realm=key_of(roster[t]['name']), at=v['at'], states=v['states'], answer=252 if t == 'MOH' else 247, group='returning') for t, v in BY_POINT.items()]
        json.dump(pts, open(pp, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
        print('written')

if __name__ == '__main__':
    main()

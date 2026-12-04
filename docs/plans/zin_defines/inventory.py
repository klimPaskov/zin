"""Inventory of every base-game define for ZIN (docs/plans/zin_defines/inventory.md).

Reads the installed 1.20 common/defines/00_defines.lua and tools/content/data/defines.json and writes inventory.tsv:
one line per define with its class and a one-line reason.
  a  must change for Aoaz (scale, era, army sizes, the 1748-1800 span, no modern warfare)
  b  worth tuning (a measured or owner decision first)
  c  leave at the base value
  hold  an AI define: changed only with a resume test on Linux through zin-longrun
Explicit picks (PICKS) come first; then family rules (RULES) by key pattern; then the category's default reason.
Rows already in defines.json are reported with the table's value. Run: python -B docs/plans/zin_defines/inventory.py
"""
import json, re, os, collections

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
GAME = 'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV'


def parse(path):
    lines = open(path, encoding='utf-8-sig', errors='replace').read().split('\n')
    cat, rows, pend, i = None, [], [], 0
    while i < len(lines):
        ln = lines[i]
        m = re.match(r'^(N[A-Z][A-Za-z]+)\s*=\s*\{', ln)
        if m:
            cat, pend = m.group(1), []
            i += 1
            continue
        s = ln.strip()
        if s.startswith('--'):
            pend.append(s.lstrip('-').strip())
            i += 1
            continue
        m = re.match(r'^\s*([A-Z][A-Z0-9_]*)\s*=\s*(.*)$', ln)
        if m and cat:
            key, rest, com = m.group(1), m.group(2), ''
            if rest.strip().startswith('{') and rest.count('{') > rest.count('}'):
                buf, depth = [rest], rest.count('{') - rest.count('}')
                while depth > 0 and i + 1 < len(lines):
                    i += 1
                    buf.append(lines[i])
                    code = lines[i].split('--')[0]
                    depth += code.count('{') - code.count('}')
                rest = ' '.join(x.split('--')[0].strip() for x in buf)
            elif '--' in rest:
                rest, com = rest.split('--', 1)
            rows.append((cat, key, ' '.join(rest.strip().rstrip(',').split())[:60]))
            pend = []
        elif s == '' or s.startswith('}'):
            pend = []
        i += 1
    return rows


# Explicit picks: (category, key) -> (class, proposed value or '', reason). Measurements: docs/plans/zin_defines/tranche_1.md.
PICKS = {
    # tranche 2 proposals (class a): scale mismatches the measurements show
    ('NResistance', 'RESISTANCE_POP_LOW_CUTOFF'): ('a', '2000', '43% of Aoaz states hold under 10,000 people (4% in the base game), so most of the map counts as empty: the cutoff moves to the quarter of states that are wilderness'),
    ('NResistance', 'RESISTANCE_POP_VERY_LOW_CUTOFF'): ('a', '100', '18.5% of Aoaz states hold under 1,000 (1.3% in the base game): 100 keeps the same 4% share'),
    ('NDoctrines', 'BASE_MASTERY_GAIN_TARGET_MANPOWER'): ('c', '', 'below the target mastery grows with the men in the field; ZIN doctrine tracks set their own multipliers (0.7 to 25), so a lower target would only slow the largest realms'),
    ('NMilitary', 'SUPPLY_GRACE'): ('c', '', 'owner answer 229: back to the base game\'s 3 days'),
    ('NMilitary', 'WAR_SCORE_LOSSES_RATIO'): ('a', '1.0', 'war score per 1,000 casualties: hosts are half the size, so battles kill half as many men for the same result'),
    ('NDiplomacy', 'VOLUNTEERS_TRANSFER_SPEED'): ('a', '30', 'days to send volunteers: no trains or steamers; a host marches or sails a month'),
    ('NDiplomacy', 'VOLUNTEERS_PER_COUNTRY_ARMY'): ('a', '0.1', 'each own host adds this to the volunteer limit: with armies a tenth of 1936 size, 0.05 lets an eight-host realm send none'),
    ('NSupply', 'RAILWAY_DISTANCE_FACTOR_FOR_REINFORCEMENT_SPEED'): ('a', '0.6', 'reinforcements travel the High Roads on foot and by wagon, not by train: twice the time per road distance'),
    ('NSupply', 'SUPPLY_HUB_FULL_MOTORIZATION_TRUCK_COST'): ('b', '', 'motorisation is the wagon train (motorized_equipment kept): cost and bonus to be read against the wagon equipment cost in the supply pass'),
    ('NGame', 'HANDS_OFF_START_TAG'): ('a', 'Verde (builder)', 'HAI does not exist in Aoaz: the defines module writes the tag of Verde, resolved by name at build time'),
    ('NGeography', 'MEDITERRANEAN_SEA_REGIONS'): ('a', '{ 690, 692 }', 'names six Earth sea regions; in Aoaz ids 29, 68, 69, 168, 169 and 202 are land regions. The world-build lane chose the Gulf of Minnolomak (690, 692) as the enclosed inner sea; held for the hist-2 Linux run because the engine consumer is unknown'),
    # class b: worth tuning after a measurement or the owner's word
    ('NGame', 'MAP_SCALE_PIXEL_TO_KM'): ('b', '7.114 (owner)', 'the lore scale is 3.3 km a pixel (answer 130); changing it makes every move 2.16 times faster and every range 2.16 times longer, so it goes with a speed and range pass, on the owner\'s word'),
    ('NGame', 'GAME_SPEED_SECONDS'): ('b', '', 'the game runs 52 years, four times the base span: faster top speeds may help; the owner\'s preference'),
    ('NFocus', 'FOCUS_POINT_DAYS'): ('c', '', 'ZIN focuses cost 5 or 10 (35 or 70 days); the trees were sized against 7-day points over 52 years'),
    ('NMilitary', 'RIVER_CROSSING_PENALTY'): ('b', '-0.4', 'pontoon trains were few and slow: rivers stopped armies more than in 1936; measure in a war run'),
    ('NMilitary', 'RIVER_CROSSING_PENALTY_LARGE'): ('b', '-0.75', 'same, for great rivers'),
    ('NMilitary', 'LAND_COMBAT_STR_DAMAGE_MODIFIER'): ('b', '', 'battles of the age were decided in a day but bled armies: the tempo needs a war run before any change'),
    ('NMilitary', 'LAND_COMBAT_ORG_DAMAGE_MODIFIER'): ('b', '', 'same: morale broke faster than in 1936; measure first'),
    ('NMilitary', 'BASE_FORT_PENALTY'): ('b', '-0.2', 'castles and walled towns decided campaigns of the age: stronger forts, with siege engines as the counter (beyond_defines.md section 2)'),
    ('NMilitary', 'COMBAT_STACKING_START'): ('b', '', 'tied to terrain combat width (beyond_defines.md): revisit with it'),
    ('NMilitary', 'MAX_DIVISION_SUPPORT_HEIGHT'): ('b', '4', 'hosts carry 0 to 2 support companies; four slots fit the age (scouts, sappers, engines, surgeons)'),
    ('NMilitary', 'MAX_DIVISION_BRIGADE_WIDTH'): ('c', '', 'the designer grid also feeds AI_BATTALION_BUILD_ORDER (25 positions); ZIN hosts use three columns, so a smaller grid gains little and risks the AI placement'),
    ('NMilitary', 'MAX_DIVISION_BRIGADE_HEIGHT'): ('c', '', 'same'),
    ('NMilitary', 'GARRISON_ORDER_ARMY_CAP_FACTOR'): ('c', '', 'garrison armies hold three times the cap: 36 hosts, fitting a realm\'s whole garrison'),
    ('NMilitary', 'CORPS_COMMANDER_ARMIES_CAP'): ('c', '', 'generals lead one army; unchanged'),
    ('NMilitary', 'LAND_SPEED_MODIFIER'): ('c', '', 'global speed scale; unit speeds are ZIN\'s own (4 km/h for foot) and the pace goes with MAP_SCALE_PIXEL_TO_KM'),
    ('NMilitary', 'UNIT_LEADER_MODIFIER_COOLDOWN_REFERENCE_MANPOWER'): ('c', '', 'army HQ templates are small in ZIN too; 2,000 men keeps the base deploy delay'),
    ('NNavy', 'NAVAL_TRANSFER_BASE_SPEED'): ('b', '', 'sailing transports: tune with naval speeds and MAP_SCALE_PIXEL_TO_KM'),
    ('NNavy', 'ADMIRAL_TASKFORCE_CAP'): ('c', '', 'the largest Aoaz navy is 20 ships, so ten task forces never bind'),
    ('NProduction', 'MAX_CIV_FACTORIES_PER_LINE'): ('b', '10', 'one building site of the age took the labour of fewer workshops; only Aenor (116) and a few realms reach 15 per project'),
    ('NOperatives', 'AGENCY_CREATION_FACTORIES'): ('b', '3', 'the median realm has four workshops, so founding an agency of spies costs more than it owns; the intelligence lane decides'),
    ('NSupply', 'AVAILABLE_MANPOWER_STATE_SUPPLY'): ('b', '', 'armies of the age foraged, but Aoaz states hold a fiftieth of base-game populations: measure state supply in a war run before raising it'),
    ('NCountry', 'FEMALE_UNIT_LEADER_BASE_CHANCE'): ('b', '', 'per ideology chance of generated women commanders: a lore question for the peoples\' spec, not a number to guess'),
    ('NCountry', 'MAJOR_MIN_FACTORIES'): ('c', '', 'the ninth-largest Aoaz realm has 38 workshops, so 35 still marks great powers'),
    ('NCountry', 'STATE_VALUE_MANPOWER_FACTOR'): ('c', '', 'Aoaz populations are far more uneven (10 to 21 million a state): small states rightly cost little and the largest match the base game'),
    ('NCountry', 'BASE_RESEARCH_SLOTS'): ('c', '', 'history sets slots per class (defines spec)'),
    ('NCountry', 'BASE_MAX_COMMAND_POWER'): ('c', '', 'command power buys traits, promotions and generals: with fewer leaders it already goes further'),
    ('NPolitics', 'BASE_POLITICAL_POWER_INCREASE'): ('c', '', 'defines spec: unchanged'),
    ('NPolitics', 'MAX_RANDOM_LEADERS'): ('c', '', 'defines spec: unchanged'),
    ('NGame', 'MAJOR_PARTICIPANTS_FOR_MAJOR_WAR'): ('c', '', 'defines spec: a great war keeps the game running past the end date'),
    ('NDiplomacy', 'TENSION_TIME_SCALE_MIN'): ('c', '', 'defines spec: unchanged'),
    ('NDiplomacy', 'TENSION_CB_WAR'): ('c', '', 'defines spec: unchanged'),
    ('NDiplomacy', 'TENSION_GUARANTEE'): ('c', '', 'defines spec: unchanged'),
    ('NDiplomacy', 'PEACE_SCORE_SCALE_FACTOR'): ('c', '', 'defines spec: unchanged'),
    ('NCountry', 'BASE_TENSION_MAJOR_COUNTRY_INDEX'): ('c', '', 'defines spec: must stay below MIN_MAJOR_COUNTRIES'),
    ('NAir', 'AIR_WING_MAX_SIZE'): ('c', '', 'an upper bound; dragon flights are small and no realm starts with one'),
}

# Family rules, first match wins: (regex on CATEGORY.KEY, class, reason)
RULES = [
    (r'^NAI', 'hold', 'AI define: left at the base value; any change needs a resume test on Linux through zin-longrun (the long-run crash L8 was the AI templates, not a define)'),
    (r'^NFactions\.AI_', 'hold', 'AI define (faction AI): held with the NAI defines'),
    (r'\.(?:AI_|\w*_AI_|\w*_AI$)|^NResistance\.(?:FOREIGN_MANPOWER|MANPOWER_BUFFER_TO_NOT_GIVE)', 'hold', 'AI behaviour outside NAI (named for the AI, or the AI manpower gifts): any change needs a resume test on Linux through zin-longrun'),
    (r'NUCLEAR|THERMONUCLEAR|NUKE', 'c', 'nuclear weapons are removed from Aoaz; the table already makes production inert'),
    (r'FUEL|_OIL|OIL_', 'c', 'inert: no Aoaz equipment burns fuel (fuel_consumption 0); oil is Essence and no state starts with any'),
    (r'^NRailwayGun|RAILWAY_GUN|ROCKET|MISSILE|RADAR|SAM_|CARRIER|SUBMARINE|SUB_|_SUBS|PARACHUTE|PARADROP|FLOATING_HARBOR|NAVAL_MINE|MINES_|STRATEGIC_BOMBING|NAVAL_BOMBER|CAS_|_CAS', 'c', 'the unit, building or mission does not exist in Aoaz, so the define is inert'),
    (r'GFX|ICON|MAPICON|_GUI|GUI_|_UI|UI_|TOOLTIP|ANIMATION|DISPLAY|SHOW|SFX|MUSIC|COLOR|COLOUR|LABEL|_TEXT|MESSAGE|ALERT|LOG_|_LOG|NOTIFICATION|POPUP|ITEM_POOL|_PER_FRAME|_PER_HOUR$', 'c', 'interface, logging or engine pacing: no era or scale meaning'),
    (r'^NGame\.(SAVE_VERSION|MINOR_SAVE_VERSION|CHECKSUM_SALT|LAG_|MAX_EFFECT_ITERATION|MAX_SCRIPTED_LOC_RECURSION|TRADE_ROUTE|COMBAT_LOG|AIR_LOG|EVENT_TIMEOUT|MISSION_REMOVE|DECISION_ALERT|OIL_RESOURCE|ENERGY_RESOURCE|ALERT|MUSIC)', 'c', 'engine internal or a name the economy spec keeps'),
    (r'GIE_', 'c', 'governments in exile: an exiled court fits the age as well as 1940'),
    (r'LEND_LEASE|LICENSE|LICENCE', 'c', 'lending arms and licences between crowns: relative values, era-neutral'),
    (r'^NIntel|^NOperatives|CRYPTO|INTEL', 'c', 'spies, envoys and estimates exist in the age; the intelligence system is relative and ZIN re-themes it in text'),
    (r'\.PLAN_|PLANNING|BATTLE_PLAN', 'c', 'battle-plan internals: relative'),
    (r'EXPERIENCE|_XP|XP_', 'c', 'experience curves: relative'),
    (r'^NMarket|^NTrade|^NIndustrialOrganisation|^NProject', 'c', 'market, trade, design-bureau and project mechanics: relative; their owners re-theme them in text'),
    (r'^NFactions', 'c', 'faction mechanics: relative values'),
    (r'^NResistance|COMPLIANCE|GARRISON', 'c', 'occupation mechanics: relative rates; only the population cutoffs carry a scale'),
    (r'TRUCK|TRAIN|MOTORIZ', 'c', 'the kept engine trains and trucks are the road convoys and wagons of Aoaz; tuned with the supply pass if a war run shows a gap'),
    (r'WAR_SUPPORT|STABILITY|BOMBING', 'c', 'stability and war support rates: relative'),
    (r'^NNavy', 'c', 'naval combat internal: relative to ZIN\'s own ship stats'),
    (r'^NAir', 'c', 'air combat internal: relative to ZIN\'s own beast stats; no realm starts with fliers'),
    (r'^NSupply', 'c', 'supply flow internal: relative; ZIN keeps the base supply model'),
]
DEFAULT = 'relative balance value: no 1936 scale or era assumption found in its name, value or comment'


def main():
    rows = parse(f'{GAME}/common/defines/00_defines.lua')
    table = json.load(open(os.path.join(ROOT, 'tools/content/data/defines.json'), encoding='utf-8'))['rows']
    in_table = {}
    for r in table:
        in_table.setdefault((r['category'], r['key']), r)
    out, counts = [], collections.Counter()
    for cat, key, val in rows:
        full = f'{cat}.{key}'
        if (cat, key) in in_table:
            r = in_table[(cat, key)]
            v = r['value']
            v = '{ ' + ', '.join(str(x) for x in v) + ' }' if isinstance(v, list) else str(v)
            note = f"in defines.json ({'tranche ' + str(r['tranche']) if r.get('tranche') else r['owner']}, from stage {r['fromStage']}): {r['why']}"
            out.append((cat, key, val, 'a', v, note))
        elif (cat, key) in PICKS:
            cls, prop, why = PICKS[(cat, key)]
            out.append((cat, key, val, cls, prop, why))
        else:
            for rx, cls, why in RULES:
                if re.search(rx, full):
                    out.append((cat, key, val, cls, '', why))
                    break
            else:
                out.append((cat, key, val, 'c', '', DEFAULT))
        counts[out[-1][3]] += 1
    with open(os.path.join(HERE, 'inventory.tsv'), 'w', encoding='utf-8', newline='') as f:
        f.write('category\tkey\tvanilla\tclass\tzin\treason\n')
        for o in out:
            f.write('\t'.join(str(x).replace('\t', ' ') for x in o) + '\n')
    missing = [k for k in list(PICKS) + list(in_table) if k not in {(c, k2) for c, k2, _ in rows}]
    print(len(out), dict(counts), 'picks or rows not in the game:', missing)


if __name__ == '__main__':
    main()

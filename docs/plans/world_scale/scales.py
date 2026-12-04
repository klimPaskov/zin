"""The scales compared in README.md (worker 6, 22 November 2026). Read-only; imported by sheet.py, and `python scales.py` prints the tables.
A scale is kilometres per map pixel, the same along both axes (the engine's own metric)."""
import os, json, math, statistics
HERE = os.path.dirname(os.path.abspath(__file__))
M = json.load(open(os.path.join(HERE, 'measure.json'), encoding='utf-8'))
TRAVEL_PASS_KM_PER_PX = 3.3   # docs/novel/travel_pass.md measured its legs at this scale; its km over 3.3 give back the map's pixels

# Journeys of the novel with written days (docs/novel/story_bible.md 5.4) and a straight-line length on the map in pixels: from
# measure.json where both ends are placed (a named victory point or a realm's seat), else from travel_pass.md's kilometres over 3.3.
# rate: kilometres a day for the means written, low and high. route: the road or sea route over the straight line (1.25 on land,
# 1.3 at sea, 1.0 where the length is already along the route).
L = M['legs_px']
LEGS = [
    dict(leg='Book One: the household (Kvittumm) to the snowline fair at Fentene', days=9, means='on foot with pack reindeer', rate=(25, 30), px=L['Kvittumm - Fentene'], route=1.25, kind='land'),
    dict(leg='Book One: Fentene over the Neck Road to Trowch-Stenn', days=26, means='traders\' pony train, then on foot', rate=(20, 30), px=L['Fentene - Trowch-Stenn'], route=1.25, kind='land'),
    dict(leg='Book One: Trowch-Stenn to the Grey Ford (Arligon)', days=4, means='horse', rate=(40, 60), px=L['Trowch-Stenn - Arligon'], route=1.25, kind='land'),
    dict(leg='Book One: Trowch-Stenn to Calro', days=16, means='the Western Road and river boats', rate=(40, 80), px=2120 / TRAVEL_PASS_KM_PER_PX, route=1.25, kind='land'),
    dict(leg='Book Two: Blackton to Kerath\'s hall (Cocanoor)', days=15, means='horse', rate=(40, 60), px=L['Blackton - Cocanoor'], route=1.25, kind='land'),
    dict(leg='Book Two: Filion to Teste', days=5, means='on foot', rate=(25, 30), px=L['Filion - Teste'], route=1.25, kind='land'),
    dict(leg='Book Two: the coast below the Vale to Tannak', days=15, means='alone on foot in snow', rate=(15, 25), px=1400 / TRAVEL_PASS_KM_PER_PX, route=1.25, kind='land'),
    dict(leg='Book Two: Tannak down to the coast', days=10, means='herders\' sledges', rate=(50, 80), px=1400 / TRAVEL_PASS_KM_PER_PX, route=1.25, kind='land'),
    dict(leg='Outline: Herez to Miherta', days=10, means='horse', rate=(40, 60), px=L['Herez - Miherta'], route=1.25, kind='land'),
    dict(leg='Book One: Calro into the storm to Oyo Tawa', days=23, means='ship, then wreck', rate=(100, 200), px=1860 / TRAVEL_PASS_KM_PER_PX, route=1.3, kind='sea'),
    dict(leg='Book One: the islands to Godrela, then Sodoli', days=18, means='voyaging canoe 12 days, on foot 6', rate=((12 * 150 + 6 * 25) / 18, (12 * 200 + 6 * 30) / 18), px=2060 / TRAVEL_PASS_KM_PER_PX, route=1.3, kind='sea'),
    dict(leg='Book Two: Sodoli to Straton', days=28, means='Seon Vean (a Gala ship)', rate=(150, 250), px=2780 / TRAVEL_PASS_KM_PER_PX, route=1.3, kind='sea'),
    dict(leg='Book Two: the north coast round to Lorvik', days=9, means='Leren fur-ship', rate=(100, 200), px=6500 / TRAVEL_PASS_KM_PER_PX, route=1.0, kind='sea'),
    dict(leg='Book Two: Lorvik to Blackton', days=4, means='storm-driven ship', rate=(100, 200), px=L['Lorvik - Blackton'], route=1.3, kind='sea'),
    dict(leg='Book Two: Goldoroth\'s coast to Zol\'s shore', days=8, means='Hennek\'s ship', rate=(100, 200), px=2300 / TRAVEL_PASS_KM_PER_PX, route=1.3, kind='sea'),
]
for g in LEGS:
    lo, hi = g['rate']
    g['implied'] = (g['days'] * lo / (g['px'] * g['route']), g['days'] * hi / (g['px'] * g['route']))
    g['mid'] = math.sqrt(g['implied'][0] * g['implied'][1])
NOVEL_LAND = statistics.median(g['mid'] for g in LEGS if g['kind'] == 'land')
NOVEL_SEA = statistics.median(g['mid'] for g in LEGS if g['kind'] == 'sea')

# The demography (docs/specs/02_lore/07_demography_and_settlement.md): people per pixel of each region (regions table, M12 map) over
# the density its land is given in section 2 (people per km2): scale = sqrt(people per pixel / people per km2).
DEMOGRAPHY = [
    ('Middle Lands', 80, 40, 'farmland (40), the class of open farmland'),
    ('West Lands', 71, 25, 'downs (25)'),
    ('East Lands', 336, 55, 'rich plain (55): the Hot Lake shore and the rift valleys'),
    ('Islands of the South', 1056, 150, 'Indonesia today, about 150 (the owner\'s "like populated indonesia")'),
]
DEMO = [(n, pp, d, w, math.sqrt(pp / d)) for n, pp, d, w in DEMOGRAPHY]
DEMOGRAPHY_SCALE = DEMO[0][4]   # the Middle Lands, the land the spec's classes are written for

# The owner (docs/novel/OWNER_NOTES.md, the travel pass): "The world is roughly the size of our own earth, a little smaller. So the west
# and cold lands is like north america". By width (travel_pass.md): about 2,000 px against North America's 6,500 km; by area: the West
# and the Cold Lands' land against North America's 24.7 million km2.
WC_PX = M['regions_px']['west_lands'] + M['regions_px']['cold_lands']
OWNER_BY_AREA = math.sqrt(24.7e6 / WC_PX)
OWNER_SCALE = TRAVEL_PASS_KM_PER_PX

ENGINE = 7.114   # vanilla common/defines/00_defines.lua line 6, NDefines.NMap.MAP_SCALE_PIXEL_TO_KM; ZIN does not override it

SCALES = [
    ('A', 'The engine', ENGINE, 'NMap.MAP_SCALE_PIXEL_TO_KM, which the game uses for movement, ranges and supply'),
    ('B', 'The demography', DEMOGRAPHY_SCALE, 'the Middle Lands\' 80 people a pixel at the farmland class of 40 a km2'),
    ('C', 'The novel as written', NOVEL_LAND, 'the median of its overland journeys at sensible speeds'),
    ('D', 'The owner\'s words', OWNER_SCALE, '"the west and cold lands is like north america" (about 2,000 px to 6,500 km)'),
]

if __name__ == '__main__':
    W, H = M['frame_px']
    for k, n, s, why in SCALES:
        print(f'{k} {n}: {s:.2f} km/px; frame {W * s:,.0f} x {H * s:,.0f} km; land {M["land_px"] * s * s / 1e6:,.1f} M km2')
    for g in LEGS: print(f"{g['leg']}: {g['px']:.0f} px, {g['days']} d, {g['implied'][0]:.2f}-{g['implied'][1]:.2f}")
    print('novel land', NOVEL_LAND, 'sea', NOVEL_SEA, 'owner by area', OWNER_BY_AREA)
    for d in DEMO: print(d)

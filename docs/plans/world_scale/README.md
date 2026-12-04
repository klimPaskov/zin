# How big is Aoaz: the game map against the Earth

**Status:** worker 6, 22 November 2026, for the lead and the owner; the recommendation (3.3 km a pixel) accepted in owner answer 130 ("how big exactly is aoaz compared to the real world? I want a size comparison, so that novel writing would be consistent").
Read-only and offline: nothing in the mod's game files changed, and nothing was downloaded.
The real world is the installed vanilla Hearts of Iron IV map (`map/provinces.bmp`, `map/definition.csv`, `history/states`), which the engine measures at the same 7.114 km a pixel.

**The sheet:** [`aoaz_world_scale.jpg`](aoaz_world_scale.jpg), four panels, one per scale below.

## The answer in short

The game map can be read at four scales, and they disagree by a factor of six.
The owner's own words ("The world is roughly the size of our own earth, a little smaller. So the west and cold lands is like north america", `docs/novel/OWNER_NOTES.md`) give about **3.3 km a pixel**.
At that scale the game map is 16,900 by 8,450 km, two-fifths of the way round the equator, and its land is 59 million km², two-fifths of all the Earth's land.
The map then shows about a quarter of an Earth-sized globe (143 million km² of its 510), which fits the owner's words: the world is Earth-sized and the map is a part of it (the Cold Lands run off its north and west edges).
The recommendation below is to make 3.3 km a pixel the one scale of Aoaz.

## The four scales

| Panel | Scale | km a pixel | Where it comes from | The game map's frame | Its land |
| --- | --- | ---: | --- | --- | ---: |
| A | The engine | 7.114 | `NDefines.NMap.MAP_SCALE_PIXEL_TO_KM` (vanilla `common/defines/00_defines.lua` line 6, "Yes, we did the math"); ZIN does not override it; the game uses it for unit speed, air and naval ranges and supply | 36,400 x 18,200 km | 276 million km², nearly twice all the Earth's land (149 million) |
| B | The demography | 1.41 | `docs/specs/02_lore/07_demography_and_settlement.md`: the Middle Lands hold 80 people a pixel (regions table), and section 2 gives open farmland 40 people a km² | 7,240 x 3,620 km | 10.8 million km², about Europe |
| C | The novel as written | 1.14 | the median of its overland journeys at sensible speeds (table below) | 5,840 x 2,920 km | 7.1 million km², a little less than Australia |
| D | The owner's words | 3.30 | the West and the Cold Lands span about 2,000 px east to west against North America's 6,500 km or so (`docs/novel/travel_pass.md`); by area the two lands' 1.68 million px against North America's 24.7 million km² give 3.8 | 16,900 x 8,450 km | 59 million km², two-fifths of the Earth's land |

The demography does not give one scale: each region read against the density its land is written for gives another.

| Region | People a pixel (regions table) | Density its land is written for (people a km²) | Implied km a pixel |
| --- | ---: | --- | ---: |
| Middle Lands | 80 | farmland, 40 | 1.41 |
| West Lands | 71 | downs, 25 | 1.69 |
| East Lands | 336 | rich plain, 55 | 2.47 |
| Islands of the South | 1,056 | Indonesia today, about 150 (the owner's "like populated indonesia") | 2.65 |

## Aoaz's lands beside real ones

Land pixels of each region on the mod's current map (states by their holder's region in `tools/content/data/world/population_targets.json`), in million km², beside a real land of about the same area.

| Region | Land (px) | At D, 3.3 km a pixel | Like | At B, 1.41 | Like | At A, 7.114 | Like |
| --- | ---: | ---: | --- | ---: | --- | ---: | --- |
| East Lands | 1,531,848 | 16.7 | Russia (17.1) | 3.05 | India (3.3) | 77.5 | Asia and Africa together |
| Cold Lands | 1,377,123 | 15.0 | Russia (17.1); Antarctica (14) | 2.74 | Kazakhstan (2.7) | 69.7 | Asia and Africa together |
| Dead Lands (Umbravel, Zol's land) | 622,745 | 6.8 | Australia (7.7) | 1.24 | South Africa (1.2) | 31.5 | Africa (30.4) |
| South Lands | 391,276 | 4.3 | the European Union (4.2) | 0.78 | Turkey (0.78) | 19.8 | South America (17.8) |
| Middle Lands | 388,015 | 4.2 | the European Union (4.2) | 0.77 | Turkey (0.78) | 19.6 | South America (17.8) |
| Magical Lands | 376,564 | 4.1 | the European Union (4.2) | 0.75 | Turkey (0.78) | 19.1 | South America (17.8) |
| West Lands | 304,579 | 3.3 | India (3.3) | 0.61 | France (0.55) | 15.4 | Russia (17.1) |
| North Lands | 128,569 | 1.4 | Peru (1.3) | 0.26 | the United Kingdom (0.24) | 6.5 | Australia (7.7) |
| Dark Lands | 81,823 | 0.89 | Egypt (1.0) | 0.16 | Greece (0.13) | 4.1 | India (3.3) |
| Ember Lands | 78,544 | 0.86 | Turkey (0.78) | 0.16 | Greece (0.13) | 4.0 | India (3.3) |
| Lands of the Sun | 55,502 | 0.60 | France (0.55) | 0.11 | Greece (0.13) | 2.8 | Argentina (2.8) |
| Triton's Islands | 50,375 | 0.55 | France (0.55) | 0.10 | Portugal (0.09) | 2.5 | Kazakhstan (2.7) |
| Islands of the South | 28,416 | 0.31 | Italy (0.30) | 0.06 | Ireland (0.07) | 1.4 | Mongolia (1.6) |
| All land | 5,448,816 | 59.3 | two-fifths of the Earth's land | 10.8 | Europe (10.2) | 276 | 1.85 times the Earth's land |

33,437 px of land belong to no region's realm (unowned states) and are counted only in the total.
At D the West and the Cold Lands together are 18.3 million km², three-quarters of North America; matching them to North America by area instead of by width would give 3.8 km a pixel.

## The novel's journeys at each scale

Journeys with written days (`docs/novel/story_bible.md` section 5.4), measured as straight lines on the map between the places' victory points or their realms' seats (`measure.json`), or taken from the travel pass's kilometres over its 3.3 where an end cannot be placed (Calro, Oyo Tawa, Godrela, Straton's route, Tannak and the Vale's coast).
A road or sea route is taken as a quarter (land) or 30% (sea) longer than the straight line; "km a day" is that route over the written days.
Sensible rates are those of the travel pass: on foot 25 to 30 km a day, a pony train 20 to 30, a horse 40 to 60, a sledge 50 to 80, a sailing ship 100 to 200 (a Gala ship 250), a voyaging canoe 150 to 200.

| Journey | Written | Means | Straight line (px) | km a day at A 7.11 | B 1.41 | C 1.14 | D 3.30 | Sensible | Scale it implies |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| Book One: the household (Kvittumm) to the snowline fair at Fentene | 9 days | on foot with pack reindeer | 619 | 612 | 122 | 98 | 284 | 25 to 30 | 0.29 to 0.35 |
| Book One: Fentene over the Neck Road to Trowch-Stenn | 26 days | traders' pony train, then on foot | 448 | 153 | 30 | 24 | 71 | 20 to 30 | 0.93 to 1.39 |
| Book One: Trowch-Stenn to the Grey Ford (Arligon) | 4 days | horse | 136 | 303 | 60 | 48 | 140 | 40 to 60 | 0.94 to 1.41 |
| Book One: Trowch-Stenn to Calro | 16 days | the Western Road and river boats | 642 | 357 | 71 | 57 | 166 | 40 to 80 | 0.80 to 1.59 |
| Book Two: Blackton to Kerath's hall (Cocanoor) | 15 days | horse | 302 | 179 | 36 | 29 | 83 | 40 to 60 | 1.59 to 2.38 |
| Book Two: Filion to Teste | 5 days | on foot | 208 | 369 | 73 | 59 | 171 | 25 to 30 | 0.48 to 0.58 |
| Book Two: the coast below the Vale to Tannak | 15 days | alone on foot in snow | 424 | 252 | 50 | 40 | 117 | 15 to 25 | 0.42 to 0.71 |
| Book Two: Tannak down to the coast | 10 days | herders' sledges | 424 | 377 | 75 | 60 | 175 | 50 to 80 | 0.94 to 1.51 |
| Outline: Herez to Miherta | 10 days | horse | 174 | 155 | 31 | 25 | 72 | 40 to 60 | 1.84 to 2.76 |
| Book One: Calro into the storm to Oyo Tawa | 23 days | ship, then wreck | 564 | 227 | 45 | 36 | 105 | 100 to 200 | 3.14 to 6.28 |
| Book One: the islands to Godrela, then Sodoli | 18 days | voyaging canoe 12 days, on foot 6 | 624 | 321 | 64 | 51 | 149 | 108 to 143 | 2.40 to 3.18 |
| Book Two: Sodoli to Straton | 28 days | Seon Vean (a Gala ship) | 842 | 278 | 55 | 45 | 129 | 150 to 250 | 3.84 to 6.39 |
| Book Two: the north coast round to Lorvik | 9 days | Leren fur-ship | 1970 (along the sea route) | 1,557 | 310 | 249 | 722 | 100 to 200 | 0.46 to 0.91 |
| Book Two: Lorvik to Blackton | 4 days | storm-driven ship | 236 | 545 | 108 | 87 | 253 | 100 to 200 | 1.31 to 2.61 |
| Book Two: Goldoroth's coast to Zol's shore | 8 days | Hennek's ship | 697 | 806 | 160 | 129 | 374 | 100 to 200 | 0.88 to 1.77 |

What the table says:

- The novel's overland days fit a small world, about 1.1 km a pixel (median 1.14; most land legs between 0.9 and 1.6), and its sea days fit a larger one, about 2.3 km a pixel (median), with ships slow and the land quick.
- At the owner's 3.3, the sea voyages are right or a little slow, and most overland legs are two to three times too fast for their means: the walk to the snowline fair (284 km a day on foot), Filion to Teste (171 on foot), Trowch-Stenn to the Grey Ford (140 on horseback). The travel pass (`docs/novel/travel_pass.md`) already measures these at 3.3 and proposes the fixes.
- At the engine's 7.114 no leg of the novel is possible, overland or at sea.

## The recommendation: 3.3 km a pixel (accepted)

**Accepted:** owner answer 130, "D: North America scale": one scale for all lore and the novel, 3.3 km a map pixel. The demography's density classes are restated at that scale with the reviewed totals kept (`docs/specs/02_lore/07_demography_and_settlement.md`, sections World scale and 2), and the geography model names the scale (`docs/specs/01_map/05_geography_model.md`, section 1). The game's define `NMap.MAP_SCALE_PIXEL_TO_KM` stays 7.114, the game's own convention, until the owner asks for a balance pass; the novel's lane has the journey table.

One scale for Aoaz, **3.3 km a pixel**, the owner's own: an Earth-sized world of which the game map shows about a quarter, with lands the size of real countries and continents (the Middle Lands as large as the European Union, the East Lands as Russia, the West Lands as India).
It is the only scale that keeps the owner's words, and the other two lore scales can be brought to it without changing anything the owner has accepted: the novel's days are already being revised on it (the travel pass), and the demography's totals stand.

What each part would need:

- **The novel:** the travel pass at 3.3, as begun: overland legs get about two to three times the days, or a faster means (horse, sledge, riverboat) where the owner's rule allows ("only geniunenly where walking is better or using a ride is impossible is where walking would remain"). Sea legs mostly stand; the run round the north to Lorvik (9 days for about 6,500 km) and Goldoroth to Zol's shore (8 days) need about 45 and 15 days.
- **The demography:** keep the region and realm totals the owner reviewed (K116); they are relative weights per pixel in the code (`population_targets.json` `design.density`), which never uses a km². At 3.3 they mean 7.8 people a km² in the Middle Lands, 31 in the East Lands, 97 in the Islands of the South and 11 over all of Aoaz's land: a thinly settled world: the Middle Lands a little thicker with people than Europe around 1000 AD (about five a km²), the East four times the Middle Lands. Only the prose of section 2 changes: its density classes (rich plain 55 a km², farmland 40) are about five times what the totals give at 3.3, so either the classes are restated at about a fifth (rich plain 10, farmland 7, downs 4.5, woodland 1.6, pasture 1.1, marsh 0.7, mountain 0.5) or the totals rise about fivefold to keep them. The first keeps every accepted number.
- **The game:** two choices, for the owner.
  - Keep `MAP_SCALE_PIXEL_TO_KM` at 7.114: nothing changes in play, but every distance the game shows (air range, naval range, the km of a province crossing) is 2.16 times the lore's.
  - Set it to 3.3 in a ZIN defines file: the game's kilometres then match the lore, but every unit moves 2.16 times as many pixels a day, and aircraft and ships reach 2.16 times as far across the map. That shortens wars and widens air cover, so it needs a balance pass on unit speeds, air and naval ranges and supply before it ships.
  - My recommendation is the first for now, with the game's km read as the game's own convention (vanilla's map does the same, stretching Europe and the north), and the second only if the owner wants the game's numbers to match the novel.

## How it was made

- `measure.py` reads the newest world's map, states and country histories and the newest realm ownership with roster v2's lands (`tools/world/current_world.py`; relief E4 with the rebuild pilot's coasts and states on 22 November 2026, named in `measure.json` `terrain` and in the sheet's header): land pixels, each region's land, the places' positions (victory points named in localisation, or a realm's capital state) and the journeys' straight lines; writes `measure.json`.
- `earth_fit.py` fits the installed vanilla map's projection from 30 victory-point cities of known latitude and longitude: columns are linear in longitude (15.54 px a degree, within 31 px); rows are best fitted by a Mercator curve with a small correction, separately for the Americas, for Europe and Africa (within 33 px) and for Asia and Oceania (within 55 px), because the vanilla map draws the Americas about 200 rows north of the Old World's curve; writes `earth_fit.json`.
- `scales.py` holds the four scales, the journeys and the demography readings.
- `sheet.py` draws the sheet. Panel A lays the two maps pixel on pixel, as the game measures them. Panels B to D keep Aoaz as drawn and redraw the Earth round it at true scale in a sinusoidal projection centred on a chosen point (true areas and true north-south distances), sampling the vanilla map through the fitted projection with the three fits blended across 20 degrees of longitude.
- Run: `python measure.py`, `python earth_fit.py`, `python sheet.py` in this folder, with `SCALE_WORK` set to a scratch folder for the large intermediate arrays (`land.npy`, `regions.npy`); they are not kept here.

## Limits

- The vanilla map is not a true projection: the fitted rows miss its cities by up to 33 px (about 230 km) in Europe and Africa, 55 px in Asia and Oceania and 103 px in the Americas, so outlines far from Europe sit a little out of place on the sheet; areas are unaffected.
- Panels B to D centre Aoaz on a chosen point (48° N 15° E for B and C, 25° N 5° E for D); at D the frame spans 76 degrees of latitude, so the Earth's lands far east and west of the centre lean outward, as a sinusoidal map draws them. Comparing areas, not shapes, is honest everywhere on the sheet.
- Journeys whose ends cannot be placed on the map use the travel pass's kilometres (over 3.3) and inherit its choices of place.
- Region areas are on the mod's current map, so they move with the map rebuild and pass 13's borders.

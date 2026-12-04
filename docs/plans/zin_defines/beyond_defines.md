# Base-game numbers outside the defines

**Status:** recommendations from the defines lane for the lead, 24 November 2026; nothing here is changed by this lane.
The defines are in `tools/content/data/defines.json` and the full inventory is [inventory.md](inventory.md).
Several other files still carry the base game's 1936 numbers, even where the names are Aoaz's.
Each section says where the numbers live, what Aoaz's content measures against them, a recommendation, and the lane that owns the file.

## 1. Combat width (terrain): done in tranche 2

**Done:** the owner chose "Cut to suit hosts" (answer 229). The frontages below are in `tools/content/data/terrain_widths.json`, and the terrain step writes them ([tranche_2.md](tranche_2.md)).

**Where:** `common/terrain/00_terrain.txt`. It is the base game's file: only the naval unit keys are renamed (33 lines differ). Land frontages are still 1936's: plains 70 wide with 35 for flanks, forest and hills 60/30, mountains and marsh 50/25, urban 80/40, and the other terrains in between.
**Measured:** Aoaz hosts are a median 12 wide (the middle half 8 to 16, at most 20). A base-game division is 18 to 20 wide in 1936, and 40 by the endgame.
At 70, about six Aoaz hosts fight in one plain battle, where the base game fits three or four divisions. The realm with the median army, two hosts, can never fill a frontage.
**Recommendation:** scale the land frontages by about two thirds, so a plain takes four hosts as the base game takes three and a half divisions: plains 48 with 24 for flanks, forest and hills 40/20, mountains and marsh 32/16, urban 56/28, and the rest in proportion.
Revisit `NMilitary.COMBAT_STACKING_START` (5 hosts) with it.
**Why it matters:** frontage is what makes a host's width a decision. Without the change every Aoaz battle is under-filled, and template width barely matters.
**Owner:** the warfare spec (`docs/specs/03_gameplay/01_warfare.md`), through the vanilla-removal step that writes the terrain file. Check it in a Linux war run.

## 2. Forts and siege: done in tranche 3

**Done:** land forts cost 1,000 a level plus 1,000 a level deeper (`data/building_costs.json`), and `BASE_FORT_PENALTY` is -20%. The siege sub-units already carried fort attack of +30% to +100%, so no siege number changed ([tranche_3.md](tranche_3.md)).

**Where:** `common/buildings/00_buildings.txt`, also the base game's values: a land fort costs 500 a level and a coastal fort 500. `NMilitary.BASE_FORT_PENALTY` is -15% attack per level.
**Measured:** in 1936 forts are cheap lines a field army walks round. In Aoaz the castle and the walled town decide campaigns, the Great Wall forts exist, and siege engines are a unit family (`common/units/zin_siege.txt`).
**Recommendation:** make forts dearer and stronger, and give siege engines the counter.
- Land forts cost about 1,500 a level.
- `BASE_FORT_PENALTY` becomes -20% per level (inventory class b).
- The siege sub-units carry a large `fort` attack bonus, so a host with engines takes a castle a host without engines cannot.
**Owner:** the economy spec for building costs, and the warfare spec for siege stats and the define. Check it in a war run.

## 3. Weather and winter: approved, with the map-relief lane

**Approved:** by the lead on 27 November 2026. It carries out the world bible's own line ("light frost except on the downs and under the Wall"), so it needs no new owner word. The map-relief lane applies it in climate.py and hands the code to the world-build lane, which reruns the climate on its new regions for the apply. The measured weather above is map-relief's prototype on the old regions and was never written to the mod. The method (map-relief, 27 November 2026): a continentality term that lowers the winter half of the seasonal curve inland in the middle rows, by about 6 to 9 °C at the far interior and fading to 0 on the coast. April to October is unchanged, the existing rule decides snow, and height gives the downs and the Wall their extra cold. map-relief reports the before-and-after rows for the Middle Lands, Central Mainland and Western Mainland.

**Done (map-relief commit 1b23c57a6, 27 November 2026; `scripts/climate_winter.py`, record in `docs/plans/map_relief/prototype.md` section W).** The cold half of the year is widened for the 23 Middle Lands regions; April to October are unchanged byte for byte.
- **December to February midpoints** run from -5.0 °C (255, Northeastern II) in the north to +9.0 °C (491, Southern V) in the south. The mean is +0.3 °C, and 13 of 23 regions are below zero.
- **Lowland snow** is capped at 0.08 with no blizzard. The one fully upland region, 412 Southwestern, gets 0.18 snow and 0.02 blizzard. Light rain is about 0.25.
- **November and March** run -1..+13 °C.

map-relief read "-5..+9" as the spread of midpoints across the regions, where the proposal meant a typical region's daily range (a midpoint of about +2). The result is about 1.7 °C colder on average. The defines lane accepted it, because it fits the owner's "German and Burgundian lands": the north is like the base game's Germany, the south frost-free, and the snow stays light. The lead is told.
**The downs:** height on relief E4A does not single out the downs, so the defines lane named them from the world bible by realm ownership. Konori holds 76% of region 267 and 84% of 290; Hunhun holds 51% of 398 and 39% of 386. map-relief is asked to mark these regions as upland, and the Wall's western flank (336 and its neighbours) if height does not already catch it.

**Where:** the weather periods of `map/strategicregions/*.txt`. The map-relief lane's `docs/plans/map_relief/scripts/climate.py` writes them (its output is `C:\zmap\relief\weather\`, 844 region files). The world-build lane carries them into the apply without rewriting them.
**Canon:** the owner's frame says the Middle Lands are "temperate, fertile" (`docs/world/FRAME.md`). The world bible says "wet westerly winters, long warm summers, light frost except on the downs and under the Wall" (`docs/world/regions/middle_lands.md`).
**Measured (27 November 2026, climate on relief D):**

| Region group | December to February, low..high | Snow | Blizzard | July |
| --- | --- | --- | --- | --- |
| Middle Lands (23 regions) | +0.8..+18.5 to +1.5..+19.3 °C | 0 | 0 | +12.4..+30.1 °C |
| Central Mainland (14) | +4.2..+20.6 °C | 0 to 0.01 | 0 | +13.4..+29.8 °C |
| Western Mainland (36) | -9.2..+6.9 °C | 0.18 | 0.06 | +2.4..+18.5 °C |
| Cold Lands (45) | -21.6..-4.8 °C | 0.35 | 0.11 | -7.3..+9.5 °C |
| Base game: Germany, Poland, northern France | -14.4..+8.0 °C | 0.25 | 0.04 | +10.6..+26.4 °C |

The Cold Lands and the Western Mainland already have hard winters. The Middle Lands have no frost and no snow in any month: January lows average +0.8 °C with highs up to +18.5 °C, and the swing from January to July is 12° against the base game's 25° for the same kind of land. Canon asks for light frost in the lowlands and snow on the downs and under the Wall.

**Proposal for the Middle Lands, sent to map-relief on 27 November 2026:**
- From December to February, temperature about -5..+9 °C, with snow 0.05 to 0.08 in lowland regions. Regions that are mostly hills or mountains, the downs and the Wall's flanks, get 0.15 to 0.25 snow and blizzard up to 0.02. Light rain rises to about 0.25 for the wet westerly winters.
- November and March: about -1..+13 °C, with snow 0.02 in the lowlands and 0.08 on the high ground.
- April to October stays as climate.py writes it ("long warm summers").
- The cleanest way is to widen the seasonal swing for these regions rather than hand-set months, so the script's own rule (no snow above +2 °C) still decides snow.

This gives the age's winter quarters a reason in the Middle Lands without the Cold Lands' severity, and stays within canon's "light frost".
**Owner:** the map-relief lane (climate.py); the world-build lane takes the region files it writes.

## 4. State categories and building slots: worth tuning

**Where:** the base game's `common/state_category/*.txt`. ZIN states use the base names: 1,231 rural, 594 pastoral, 339 town, 117 enclave, 111 large town, 108 wasteland, 38 city, 31 large city and 29 metropolis.
The slots are the base game's: wasteland 0, pastoral 1, rural 2, town 4, city 6, up to metropolis 10.
**Recommendation:**
- Keep the slot counts. The economy spec sized the workshops on them: the median realm has 4 workshops and Aenor 116.
- Check whether 29 metropolises fit a world whose largest cities are pre-modern.
- Give the categories Aoaz names in localisation if the economy spec has not.
**Owner:** the economy spec.

## 5. Combat tactics: worth tuning

**Where:** `common/combat_tactics.txt`. It is generated with Aoaz names, but every tactic keeps the base game's numbers and the 1936 phases (blitz, breakthrough, tactical withdrawal, shock and awe).
**Recommendation:** review the set for the age.
- A blitz phase without engines or cavalry should be rare.
- Shield-wall, charge, skirmish and rout-pursuit tactics fit better.
- Weight cavalry and archer tactics by the units present.
- Numbers change only with a war run.
**Owner:** the warfare spec.

## 6. Sub-unit and equipment stats: leave, already Aoaz's

**Where:** `common/units/zin_*.txt` and `common/units/equipment/zin_*.txt`, written by the warfare spec.
**Measured:**
- Foot moves at 4 km/h, the base game's foot speed, which fits marching men.
- Regiments hold 200 to 1,000 men, and support companies 50 to 300.
- Supply use is 0.02 to 0.25 a regiment.
- Fuel use is 0 throughout.
**Recommendation:** leave them. The one open question is speed against the map scale (`NGame.MAP_SCALE_PIXEL_TO_KM`, the owner's call): if the game's kilometres move to the lore's 3.3, foot must slow to about 2 km/h to keep the same days per province.

## 7. Static modifiers: worth tuning

**Where:** the base game's `common/modifiers/00_static_modifiers.txt`. ZIN overrides only the balance-of-power modifier files.
It carries the difficulty, war, neutrality, occupation and great-power modifiers of 1936, including the AI difficulty bonuses.
**Recommendation:** read it with the politics and diplomacy specs, and replace the modifiers that name 1936 ideas (for example the bonuses tied to the base game's ideologies) with ZIN's own.
The numbers can stay.
**Owner:** the politics spec.

## 8. Laws and mobilisation: check

**Where:** ZIN's conscription laws (economy spec: Peacetime Levies and onward).
**Measured:** the realms' populations total 646 million. Their armies total about 6.4 million men in hosts, about 1% of all people, which fits the age.
**Recommendation:** check that the law steps keep a realm at war below about 3% of its people under arms. Pre-modern states rarely kept more without ruin.
**Owner:** the economy spec.

## 9. Things this lane checked and found already Aoaz's

These need nothing:
- AI templates (`common/ai_templates/zin_ai_templates.txt`)
- resources (`00_resources.txt`: oil is Essence, coal is Grain, and so on)
- unit-leader traits (`00_traits.txt` is Aoaz's; the four base-game country files are comment-only overrides)
- occupation laws and resistance modifiers (generated by `diplomacy.mjs`)
- the High Roads (railway graphics; supply rules kept by owner decision K100)

One file there is still the base game's: `compliance_modifiers.txt`, which the diplomacy module leaves as it is.

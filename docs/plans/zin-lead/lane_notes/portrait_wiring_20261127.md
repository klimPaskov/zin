# Portrait wiring, 27 November 2026 (sprites lane)

Commit e41952de8: modules/portrait_wiring.mjs, run in build.mjs after the late characters.

## Result on the current tree
- 17 stale characters (20 portrait lines) move to their plan sprite.
- 210 chiefs get portrait blocks: 54 from their culture pool, 156 from the generic portraits of their people (92 men, 64 women).
- Why generic: the pool is full for the realm under the serving cap (a portrait serves at most ceil(characters / portraits) + 1 and never twice in one realm), or the culture has no portraits of that sex (the women's pools are empty by K54: a woman's portrait serves only a canon woman; writeChiefs draws 30 % of the chiefs as women).
- Art demand if the chiefs are to wear culture faces: pictures for the pools below (key, portraits now, chiefs on generic faces).

| pool key | portraits now | chiefs on generic faces |
|---|---|---|
| zilin_pilgrims.men.male | 8 | 6 |
| leren_sea_kings.men.male | 11 | 5 |
| caravan_princes.men.male | 12 | 5 |
| mirolon_wardens.men.male | 11 | 5 |
| chart_islanders.men.female | 0 | 5 |
| lake_aenoran.men.female | 0 | 4 |
| gunwyn_clans.men.male | 11 | 4 |
| march_folk.men.male | 7 | 4 |
| ember_freeholds.men.male | 7 | 4 |
| grave_hosts.the_dead.male | 6 | 3 |
| grave_hosts.the_dead.female | 0 | 3 |
| forest_council_elves.elves.female | 0 | 3 |
| gala_court.elves.female | 0 | 3 |
| gala_court.elves.male | 9 | 3 |
| winter_crown.men.female | 0 | 3 |
| winter_crown.men.male | 11 | 3 |
| noris_riders.men.female | 0 | 3 |
| noris_riders.men.male | 11 | 3 |
| dondor_brutes.men.female | 0 | 3 |
| free_crowns_north.men.female | 0 | 3 |
| western_guilds.men.male | 7 | 3 |
| forest_council_elves.elves.male | 11 | 2 |
| gunwyn_clans.men.female | 0 | 2 |
| selen_ranger.men.male | 8 | 2 |
| steppe_rider.men.male | 7 | 2 |
| steppe_rider.men.female | 0 | 2 |
| redbark_tribes.men.male | 7 | 2 |
| veiled_folk.men.male | 6 | 2 |
| ice_clans.men.female | 0 | 2 |
| yeti_clans.yeti.male | 7 | 2 |
| vindael_seafarers.men.male | 7 | 2 |
| buldor_companies.men.male | 7 | 2 |
| corsair_lords.men.male | 7 | 2 |
| iron_clans.orcs.female | 0 | 2 |
| rift_coast_elves.elves.male | 7 | 2 |
| pass_wardens.elves.female | 0 | 2 |
| netherborn.demons.female | 1 | 2 |
| netherborn.demons.male | 6 | 2 |
| lake_road_cities.men.female | 0 | 2 |
| naamis_sea_crown.men.male | 6 | 2 |
| lake_road_cities.men.male | 7 | 2 |
| red_lands_tribunes.men.male | 8 | 2 |
| sunhot_light.sun_elves.male | 4 | 2 |
| sunhot_western.sun_elves.female | 0 | 2 |
| leren_sea_kings.men.female | 0 | 1 |
| mirolon_wardens.men.female | 1 | 1 |
| kilinti_ents.ents.female | 0 | 1 |
| kilinti_ents.ents.male | 0 | 1 |
| vale_folk.men.female | 0 | 1 |
| vale_folk.men.male | 8 | 1 |
| hill_giants.giants.female | 0 | 1 |
| hill_giants.giants.male | 5 | 1 |
| isle_houses.men.male | 7 | 1 |
| isle_houses.men.female | 0 | 1 |
| melkgard_warlords.men.male | 7 | 1 |
| melkgard_warlords.men.female | 0 | 1 |
| ice_giants.giants.male | 7 | 1 |
| ice_giants.giants.female | 0 | 1 |
| western_guilds.men.female | 0 | 1 |
| girdon_wardens.men.male | 7 | 1 |
| girdon_wardens.men.female | 0 | 1 |
| dondor_brutes.men.male | 11 | 1 |
| iron_clans.orcs.male | 10 | 1 |
| troll_tribes.trolls.female | 0 | 1 |
| troll_tribes.trolls.male | 6 | 1 |
| hill_kingdom_elves.elves.female | 0 | 1 |
| hill_kingdom_elves.elves.male | 6 | 1 |
| lake_elves.elves.male | 6 | 1 |
| lake_elves.elves.female | 0 | 1 |
| miaed_pass_lords.men.female | 0 | 1 |
| miaed_pass_lords.men.male | 7 | 1 |
| river_kings.men.female | 0 | 1 |
| southern_islanders.men.female | 0 | 1 |
| sunhot_isles.sun_elves.female | 0 | 1 |
| goodin_sunfolk.men.female | 0 | 1 |
| goodin_sunfolk.men.male | 7 | 1 |

## The 36 "accepted but unwired" pictures: none wired, by evidence
- 5 unknown_*_k136 are wired already, as the engine's unknown-leader defaults (tools/content/data/ui/portrait_defaults.json: leader_unknown, leader_unknown_female, leader_marshal_unknown, operative_unknown); they belong to no character.
- named/zin_aurevan_k126.png was withdrawn by the owner (provenance line k129_withdrawn, 13 November: "We do not have to follow the hoi4 style of portraits"); the audit read the earlier accepting line. Aurevan stays on design_refs/aurevan_a.png until the owner picks.
- named/zin_einar_companion_1/2, zin_einar_crowned, zin_einar_maimed are the K126 originals; the plan wires their K129 redraws (the _k129 files).
- 20 held_n124/*: held on purpose (docs/plans/portraits_sun_elves/n124_wiring.json): women's portraits that under K54 serve only a canon woman (none of these peoples in the build), five angels (no angel character or realm), the hill-elf queen and Velaeth (roster v2 only), and sun_m_scholar (the Lands of Light pool has no free character).
- 4 elves_living_forest / elves_lozo_loremasters k118: pictures of the K128 new realms; they join the plan when those realms enter roster.json (mergeAdditionPortraits).
- 2 men_lake_aenoran_female k118: lake_aenoran.men.female has no characters (no Lake Aenoran woman in the build).
Wiring any of these needs a character that does not exist yet, or an owner pick.

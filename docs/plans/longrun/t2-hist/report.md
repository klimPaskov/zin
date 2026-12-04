# Long run `t2-hist`: historical AI

Run result: **STOP-DATE-REACHED 1748.6.1.2**. Saves read: 4, 1748.4.1.2 to 1748.6.8.5. Repository head at the start: `c6e6ddbcf903e3f47d48d5856663e40161ee003e`. Game setting in the save: historical=1, difficulty normal.

## Realms and the map by decade

| Date | Realms with land | Of them subjects | Wars on | Largest (states) | Map |
| --- | --- | --- | --- | --- | --- |
| 1748.4.1 | 303 | 23 | 4 | Aenor 124, Umbravel 119, Ostoroth 85, Stabilo 53, Vindael 52 | ![map](maps/map_1748_4.jpg) |
| 1748.6.8 | 302 | 23 | 4 | Aenor 124, Umbravel 119, Ostoroth 85, Stabilo 53, Vindael 52 | ![map](maps/map_1748_6.jpg) |

## The great powers' rise and fall

Strength is states held, factories (civilian + military + dockyards) and divisions in the field, at each decade save.

| Realm | 1748 | 1748 |
| --- | --- | --- |
| Aenor (AEN) | 124 / 129 / 36 | 124 / 129 / 39 |
| Ostoroth (OST) | 85 / 83 / 18 | 85 / 83 / 22 |
| Umbravel (ZOL) | 119 / 35 / 0 | 119 / 35 / 0 |
| Vindael (VND) | 52 / 67 / 3 | 52 / 68 / 3 |
| Elvana (ELV) | 36 / 51 / 1 | 36 / 51 / 1 |
| Delbiz (DLB) | 41 / 39 / 18 | 41 / 39 / 18 |
| Woqood (WOQ) | 36 / 38 / 18 | 36 / 39 / 19 |
| Selen (SEL) | 37 / 30 / 3 | 37 / 31 / 3 |
| Gunwyn (GNW) | 20 / 45 / 8 | 22 / 47 / 14 |
| Lerendor (LER) | 28 / 42 / 16 | 28 / 42 / 16 |
| Olen (OLE) | 30 / 35 / 23 | 30 / 35 / 23 |
| Ngiruwa (NGI) | 27 / 38 / 6 | 27 / 38 / 6 |
| Stabilo (STA) | 53 / 10 / 13 | 53 / 10 / 23 |
| Vatolt (VAT) | 27 / 36 / 1 | 27 / 36 / 1 |

## Wars

| Began | Attackers | Defenders | Ended by | Outcome (from the saves around its end) |
| --- | --- | --- | --- | --- |
| 1748.3.1 | Brakurg, Dark Gate, Goldoroth | Blackton, Belonton, Dondor | still on |  |
| 1748.3.1 | Coldor, Dountumm, Horidor | Melkgard, Portogalor | still on |  |
| 1748.3.1 | Drak, Stabilo | Mostok, Noris, Rhumarae | still on |  |
| 1748.3.1 | Gunwyn, Pellkith, Thenon | Girdon, Saopon, Werlendor | still on |  |

## Realms that ended or appeared, capitals taken

| By | Realm | What | Detail |
| --- | --- | --- | --- |
| 1748.5.1 | Werlendor | ended | Gunwyn 2 |

## The scripted arcs

First date each marker flag was set (global flags, or country flags shown as TAG:flag), from the flag dates the saves carry.

| Arc | Expected | Started | Milestones | Ended | Failed or skipped |
| --- | --- | --- | --- | --- | --- |
| The Waking (Umbravel's count of the dead) | count from the start; stages at 1000, 3000, 7000, 15000 thousand dead | **not fired** |  |  |  |
| Aenor's fall | begins at the start; breaks from 1749; quarrels 1751-1752; Pretender 1752.8; Captains 1753.3; the King dies about 1755 | 1748.3.1 (AEN:zin_fall_begun) |  | **no ending** |  |
| The four wars of the first day | day one; Seven Wells 1-3 years, Grey Ford about 2 (1750), Runaways 1.5-4, Hearth-Iron 3-5 (1751-1753) | 1748.3.1 (zin_first_wars_begun) | 1748.3.1 zin_first_war_grey_ford; 1748.3.1 zin_first_war_hearth_iron; 1748.3.1 zin_first_war_runaways; 1748.3.1 zin_first_war_seven_wells; 1748.3.1 zin_west_truce_broken | **no ending** |  |
| Zol and Umbravel (the Mistake) | Zol rises about 1755, Kusven withdraws about 1757 (proposed) | **not fired** |  |  |  |
| Volgan's Southern Dominion | no war before 1750.1; marches about 1755; retakes Mirolon on the historical path | **not fired** |  |  |  |
| The Man in the Ice (Einar's journey) | wakes 1749.2; War-King 1750; Gala 1752; Yeldenne 1753; return 1757; crowned 1760 (proposed) | **not fired** |  |  |  |
| The Long Ice and the holds | every season from the start | **not fired** | 1748.4.5 HOR:zin_long_ice_oath; 1748.5.4 PLT:zin_long_ice_oath |  |  |
| The West (the Crossing and Parim) | crossing about 1755, Parim about 1756 (proposed); the West crosses within seven years | 1748.3.1 (zin_west_truce_broken) |  | **no ending** |  |
| The Lands of the Sun | Noon Council at the start | 1748.3.1 (zin_sun_started) | 1748.3.1 zin_sun_noon_council | **no ending** |  |
| The Tritons | from 1748 | 1748.4.4 (zin_tritons_seas_init) |  | **no ending** |  |
| The Red Wake of Oxur | first Wake 275 days after the start, then yearly while Oxur stands | **not fired** |  |  |  |
| The War of the Last Crowns | historical: 1755.4.1 (standard pace) | **not fired** |  |  |  |
| Afrit and the Name of the Deliverer |  | **not fired** |  |  |  |
| The Deep |  | 1748.3.31 (zin_deep_tide_broken) |  | **no ending** |  |
| The historical path (checkpoints) | checkpoint 1 on the first month; 27 checkpoints | 1748.3.31 (zin_path_cp01_done) | 1748.3.31 zin_path_cp01_done; 1748.3.31 zin_path_cp03_done | **no ending** | 1748.3.2 zin_path_stalled; 1748.3.2 zin_path_start_failed |
| The ending (the Age's judgement) | judgement 1762.1.1, deferred 1764.1.1, unfinished 1770.1.1 (standard pace) | **not fired** |  |  |  |

The arcs' global variables at each decade save (blank: not set):

| Variable | 1748 | 1748 |
| --- | --- | --- |
| zin_waking_dead | 7.249 | 82.274 |
| zin_waking_stage | 0 | 0 |
| zin_world_dead_k | 7.249 | 52.274 |
| zin_fall_stage | 1 | 1 |
| zin_fall_breakaways | 0 | 0 |
| zin_fall_grudge_wars | 0 | 0 |
| zin_einar_stage | 0 | 0 |
| zin_einar_renown | 0 | 0 |
| zin_world_last_threat | 0 | 0 |
| zin_world_ending |  |  |
| zin_story_pace | 1 | 1 |

## Every global flag by the year it was first set

| Year | Count | Flags |
| --- | --- | --- |
| 1748 | 38 | zin_fall_begun, zin_in_play_ilvane, zin_in_play_corvel, zin_in_play_kessarion, zin_in_play_ossar, zin_in_play_goldoroth_bredo, zin_in_play_goldoroth_sungor, zin_in_play_goldoroth_bord, zin_in_play_goldoroth_britag, zin_in_play_goldoroth_snikkit, zin_first_wars_begun, zin_first_war_hearth_iron, zin_west_truce_broken, zin_west_grey_ford_war, zin_first_war_grey_ford, zin_east_caravan_war, zin_first_war_seven_wells, zin_first_war_runaways, zin_lore_started, zin_sun_started, zin_sun_noon_council, zin_wall_accord, zin_long_ice_sung_home, zin_path_start_failed, zin_path_stalled, zin_east_started, zin_in_play_mirolon_maeric, zin_world_tick_week, zin_world_tick_month, zin_path_cp01_done, zin_path_cp03_done, zin_story_tick_guard, zin_story_done_reign_10, zin_deep_tide_broken, zin_cold_month_ran, zin_long_ice_month_ran, zin_tritons_seas_init, zin_dark_free_moot |

## AI stalls

At each save, every realm at war: divisions, how many fought in the year before the save, task forces and how many hold (mission 0), and the manpower its states hold unused.

| Save | Realm | Divisions | Fought this year | Idle fleets | Manpower unused | Stall |
| --- | --- | --- | --- | --- | --- | --- |
| 1748.4.1 | Blackton | 9 | 0 | 0/1 | 0 | no division fought this year |
| 1748.4.1 | Coldor | 16 | 0 | 0/1 | 227 | no division fought this year |
| 1748.4.1 | Dondor | 10 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.4.1 | Dountumm | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Dark Gate | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Goldoroth | 14 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.4.1 | Horidor | 6 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.4.1 | Melkgard | 10 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Mostok | 2 | 0 | 0/0 | 211724 | no division fought this year |
| 1748.4.1 | Pellkith | 3 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.4.1 | Portogalor | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Rhumarae | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Saopon | 9 | 0 | 0/2 | 0 | no division fought this year |
| 1748.4.1 | Thenon | 4 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.5.1 | Blackton | 9 | 0 | 0/1 | 0 | no division fought this year |
| 1748.5.1 | Coldor | 16 | 0 | 0/1 | 0 | no division fought this year |
| 1748.5.1 | Dondor | 10 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.5.1 | Dountumm | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.5.1 | Dark Gate | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.5.1 | Goldoroth | 14 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.5.1 | Horidor | 6 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.5.1 | Melkgard | 10 | 0 | 0/0 | 0 | no division fought this year |
| 1748.5.1 | Mostok | 2 | 0 | 0/0 | 211866 | no division fought this year |
| 1748.5.1 | Pellkith | 3 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.5.1 | Portogalor | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.5.1 | Rhumarae | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.5.1 | Saopon | 9 | 0 | 0/2 | 0 | no division fought this year |
| 1748.5.1 | Thenon | 4 | 2 | 1/1 | 0 | every fleet idle |
| 1748.6.1 | Blackton | 9 | 0 | 0/1 | 0 | no division fought this year |
| 1748.6.1 | Dondor | 10 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.1 | Dountumm | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.1 | Dark Gate | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.1 | Goldoroth | 14 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.1 | Horidor | 6 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.1 | Melkgard | 10 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.1 | Mostok | 2 | 0 | 0/0 | 212008 | no division fought this year |
| 1748.6.1 | Pellkith | 3 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.1 | Rhumarae | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.1 | Saopon | 9 | 0 | 0/2 | 0 | no division fought this year |
| 1748.6.1 | Thenon | 4 | 2 | 1/1 | 0 | every fleet idle |
| 1748.6.8 | Blackton | 9 | 0 | 0/1 | 0 | no division fought this year |
| 1748.6.8 | Dondor | 10 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.8 | Dountumm | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.8 | Dark Gate | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.8 | Goldoroth | 14 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.8 | Horidor | 6 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.8 | Melkgard | 10 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.8 | Mostok | 2 | 0 | 0/0 | 212008 | no division fought this year |
| 1748.6.8 | Pellkith | 3 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.6.8 | Rhumarae | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.6.8 | Saopon | 9 | 0 | 0/2 | 0 | no division fought this year |
| 1748.6.8 | Thenon | 4 | 2 | 1/1 | 0 | every fleet idle |

## Events

Events queued between saves (the save's `pending_event_counter`, every event fired in the world):

| Between | Events | Per year |
| --- | --- | --- |
| 1748.4.1 to 1748.5.1 | 69 | 828 |
| 1748.5.1 to 1748.6.1 | 110 | 1319 |
| 1748.6.1 to 1748.6.8 | 237 | 12357 |

Event counts from `debug_dumpevents` at the end (top 40), counted since the start; a hidden scheduler that runs once per realm counts each realm:

| Event | Count |
| --- | --- |
| zin_lore.100 | 303 |
| zin_lore.300 | 212 |
| zin_elves.55 | 63 |
| zin_first_wars.7 | 52 |
| zin_first_wars.6 | 38 |
| zin_first_wars.8 | 37 |
| zin_dark.70 | 36 |
| zin_first_wars.5 | 28 |
| zin_west.1 | 27 |
| zin_lore.301 | 17 |
| zin_lore.313 | 14 |
| zin_world.30 | 14 |
| zin_einar.2 | 13 |
| zin_glo.2 | 13 |
| zin_shared_magical_lands.1 | 13 |
| zin_west.2 | 13 |
| zin_elves.40 | 12 |
| zin_lore.106 | 10 |
| zin_lore.141 | 10 |
| zin_lore.211 | 9 |
| zin_shared_dark_lands.1 | 8 |
| zin_lore.314 | 7 |
| zin_realm.1 | 7 |
| zin_afrit.90 | 6 |
| zin_first_wars.1 | 6 |
| zin_first_wars.2 | 6 |
| zin_lore.180 | 6 |
| zin_lore.323 | 6 |
| zin_first_wars.3 | 5 |
| zin_first_wars.4 | 5 |
| zin_lore.131 | 5 |
| zin_lore.161 | 5 |
| zin_lore.200 | 5 |
| zin_lore.111 | 4 |
| zin_lore.150 | 4 |
| zin_lore.325 | 4 |
| zin_aenor.2 | 3 |
| zin_afrit.2 | 3 |
| zin_east.2 | 3 |
| zin_lore.315 | 3 |

## error.log growth and run speed

| Save | New error.log lines | Save size MB | Real minutes since last | Game days per real minute |
| --- | --- | --- | --- | --- |
| 1748.5.1 | 5 | 67.7 | 7.5 | 4.1 |
| 1748.6.1 | 11 | 68.2 | 7.7 | 4.0 |
| 1748.6.8 | 7 | 68.2 | 1.9 | 3.8 |

Most frequent error.log lines over the run (numbers folded to N):

| Count | Line |
| --- | --- |
| 36 | Dropped command: naval_mission_move_command, tick: N |
| 14 | common/scripted_triggers/zin_sites.txt:N: state: Invalid Scope, supported: State, provided: Country |
| 4 | Missing ship entity 'Verdizedun' deploying placeholder box! |
| 4 | Dropped command: diplomatic_action_command, tick: N |
| 3 | Missing ship entity 'Vuletur' deploying placeholder box! |
| 3 | Missing ship entity 'Izetumim' deploying placeholder box! |
| 1 | Duplicate of building_supply_node added to entity system |
| 1 | Dropped command: build_railway_command, tick: N |
| 1 | common/national_focus/zin_shared_zhavesh.txt:N: add_equipment_to_stockpile: adding an archetype equipment without equipment existing in country |
| 1 | Missing ship entity 'Otebaeletume' deploying placeholder box! |

Game memory (resident): first 4492 MB, highest 4492 MB, last 4326 MB.


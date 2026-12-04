# Long run `hist-1`: historical AI

Run result: **GAME-DIED at log date 1748.5.30.10, last save 1748.8.1.2**. Saves read: 3, 1748.4.1.2 to 1748.8.1.2. Repository head at the start: `036e6c6ccc9d2371767d1a1337389447a960c3ee`. Game build: 1.20.0.0. Game setting in the save: historical=1, difficulty normal.

Chunks (each its own game session and slot take):

- chunk 1: GAME-DIED at log date 1748.5.30.10, last save 1748.8.1.2; peak 5653 MB of 6000M

## Realms and the map by decade

| Date | Realms with land | Of them subjects | Wars on | Largest (states) | Map |
| --- | --- | --- | --- | --- | --- |
| 1748.4.1 | 303 | 22 | 4 | Aenor 124, Umbravel 119, Ostoroth 85, Stabilo 53, Vindael 52 | ![map](maps/map_1748_4.jpg) |
| 1748.8.1 | 300 | 22 | 3 | Aenor 124, Umbravel 119, Ostoroth 85, Stabilo 53, Vindael 52 | ![map](maps/map_1748_8.jpg) |

## The great powers' rise and fall

Strength is states held, factories (civilian + military + dockyards) and divisions in the field, at each decade save.

| Realm | 1748 | 1748 |
| --- | --- | --- |
| Aenor (AEN) | 124 / 129 / 36 | 124 / 132 / 48 |
| Ostoroth (OST) | 85 / 83 / 18 | 85 / 84 / 28 |
| Umbravel (ZOL) | 119 / 35 / 0 | 119 / 36 / 0 |
| Vindael (VND) | 52 / 67 / 3 | 52 / 69 / 3 |
| Elvana (ELV) | 36 / 51 / 1 | 36 / 51 / 1 |
| Gunwyn (GNW) | 20 / 45 / 8 | 26 / 59 / 12 |
| Delbiz (DLB) | 41 / 39 / 18 | 41 / 40 / 18 |
| Woqood (WOQ) | 36 / 38 / 18 | 36 / 39 / 21 |
| Selen (SEL) | 37 / 30 / 3 | 37 / 31 / 7 |
| Ngiruwa (NGI) | 27 / 38 / 6 | 27 / 40 / 6 |
| Lerendor (LER) | 28 / 42 / 16 | 28 / 42 / 16 |
| Olen (OLE) | 30 / 35 / 23 | 30 / 35 / 23 |
| Stabilo (STA) | 53 / 10 / 13 | 53 / 10 / 24 |
| Vatolt (VAT) | 27 / 36 / 1 | 27 / 37 / 1 |

## Wars

| Began | Attackers | Defenders | Ended by | Outcome (from the saves around its end) |
| --- | --- | --- | --- | --- |
| 1748.3.1 | Brakurg, Dark Gate, Goldoroth | Aenor, Brekund, Blackton, Belonton, Corogon, Dondor, Freshon, Herez, Hunhun, Kingson, Klungori Guard, Kunhrim, Aenoro, Pazoma, Talsel | still on |  |
| 1748.3.1 | Coldor, Dountumm, Horidor | Melkgard, Portogalor | still on |  |
| 1748.3.1 | Drak, Stabilo | Mostok, Noris, Rhumarae | still on |  |
| 1748.3.1 | Gunwyn, Pellkith, Thenon | Girdon, Saopon, Werlendor | 1748.7.1 | attackers won 6 states; ended: Werlendor, Girdon |

## The first-day wars (L6)

Sides as the applied tree's start effects make them. Fought: realms of the side with divisions whose divisions fought in the year before the save. Passage: the military access the neutral realm gives each named belligerent, as the save holds it.

Game build: 1.20.0.0. Fronts form under that build's AI defaults, which ZIN's defines do not set: from 1.20.0.0 a realm deploys at most four army headquarters (five before), keeps its armies in one theatre far more (same-theatre score 1.0, 0.25 before) and holds fronts longer (freshness 55, 45 before), so a war that fought on 1.19 (the `t2-hist` harness run) may form its first fronts differently here (`docs/plans/interface_r3/07_game_update_1_20_0_0.md`).

| Save | War | State | Sides in it | Casualties | Fought | Passage |
| --- | --- | --- | --- | --- | --- | --- |
| 1748.4.1 | grey_ford | on | 3/3 against 3/3 | 4291 | 1/3 against 2/3 |  |
| 1748.4.1 | hearth_iron | on | 3/3 against 3/3 | 100 | 2/3 against 2/3 |  |
| 1748.4.1 | runaways | on | 3/3 against 2/2 | 0 | 0/3 against 0/2 | Pertolor to Coldor: granted since 1748.3.1 / Pertolor to Horidor: granted since 1748.3.1 |
| 1748.4.1 | seven_wells | on | 2/2 against 3/3 | 4071 | 2/2 against 1/3 |  |
| 1748.8.1 | grey_ford | off | 0/3 against 0/3 |  | 2/3 against 0/1 |  |
| 1748.8.1 | hearth_iron | on | 3/3 against 3/3 | 100 | 2/3 against 2/3 |  |
| 1748.8.1 | runaways | on | 3/3 against 1/2 | 0 | 1/3 against 0/1 | Pertolor to Coldor: granted since 1748.3.1 / Pertolor to Horidor: granted since 1748.3.1 |
| 1748.8.1 | seven_wells | on | 2/2 against 3/3 | 84582 | 2/2 against 2/3 |  |

## Realms that ended or appeared, capitals taken

| By | Realm | What | Detail |
| --- | --- | --- | --- |
| 1748.7.1 | Girdon | ended | Gunwyn 4 |
| 1748.7.1 | Werlendor | ended | Gunwyn 2 |
| 1748.7.1 | Portogalor | capital moved | Fellodor to Nurgdumb |
| 1748.8.1 | Portogalor | ended | Coldor 6 |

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
| The Long Ice and the holds | every season from the start | **not fired** |  |  |  |
| The West (the Crossing and Parim) | crossing about 1755, Parim about 1756 (proposed); the West crosses within seven years | 1748.3.1 (zin_west_truce_broken) |  | **no ending** |  |
| The Lands of the Sun | Noon Council at the start | 1748.3.1 (zin_sun_started) | 1748.3.1 zin_sun_noon_council | **no ending** |  |
| The Tritons | from 1748 | 1748.5.9 (zin_tritons_seas_init) |  | **no ending** |  |
| The Red Wake of Oxur | first Wake 275 days after the start, then yearly while Oxur stands | **not fired** |  |  |  |
| The War of the Last Crowns | historical: 1755.4.1 (standard pace) | **not fired** |  |  |  |
| Afrit and the Name of the Deliverer |  | **not fired** |  |  |  |
| The Deep |  | 1748.3.31 (zin_deep_tide_broken) |  | **no ending** |  |
| The historical path (checkpoints) | checkpoint 1 on the first month; 27 checkpoints | 1748.3.31 (zin_path_cp01_done) | 1748.3.31 zin_path_cp01_done; 1748.3.31 zin_path_cp03_done | **no ending** |  |
| The ending (the Age's judgement) | judgement 1762.1.1, deferred 1764.1.1, unfinished 1770.1.1 (standard pace) | **not fired** |  |  |  |

The arcs' global variables at each decade save (blank: not set):

| Variable | 1748 | 1748 |
| --- | --- | --- |
| zin_waking_dead | 8.462 | 191.4535 |
| zin_waking_stage | 0 | 0 |
| zin_world_dead_k | 8.462 | 98.747 |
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
| 1748 | 43 | zin_fall_begun, zin_in_play_ilvane, zin_in_play_corvel, zin_in_play_kessarion, zin_in_play_ossar, zin_in_play_goldoroth_bredo, zin_in_play_goldoroth_sungor, zin_in_play_goldoroth_bord, zin_in_play_goldoroth_britag, zin_in_play_goldoroth_snikkit, zin_first_wars_begun, zin_first_war_hearth_iron, zin_west_truce_broken, zin_west_grey_ford_war, zin_first_war_grey_ford, zin_east_caravan_war, zin_first_war_seven_wells, zin_first_war_runaways, zin_lore_started, zin_sun_started, zin_sun_noon_council, zin_wall_accord, zin_long_ice_sung_home, zin_east_started, zin_in_play_mirolon_maeric, zin_world_tick_week, zin_world_tick_month, zin_path_cp01_done, zin_path_cp03_done, zin_story_tick_guard, zin_story_done_reign_10, zin_deep_tide_broken, zin_cold_month_ran, zin_long_ice_month_ran, zin_dark_free_moot, zin_tritons_seas_init, zin_leren_withdrawal, zin_in_play_volgan_grave_warden, zin_in_play_volgan_ember_herald, zin_in_play_volgan_ghorvak, zin_in_play_regional_horidor_tarvo, zin_in_play_regional_windwaith_tamsin, zin_story_done_reign_11 |

## AI stalls

At each save, every realm at war: divisions, how many fought in the year before the save, task forces and how many hold (mission 0), and the manpower its states hold unused.

| Save | Realm | Divisions | Fought this year | Idle fleets | Manpower unused | Stall |
| --- | --- | --- | --- | --- | --- | --- |
| 1748.4.1 | Blackton | 9 | 0 | 0/1 | 0 | no division fought this year |
| 1748.4.1 | Coldor | 16 | 0 | 1/2 | 227 | no division fought this year |
| 1748.4.1 | Dondor | 10 | 1 | 1/1 | 0 | every fleet idle |
| 1748.4.1 | Dountumm | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Dark Gate | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Goldoroth | 14 | 1 | 1/1 | 0 | every fleet idle |
| 1748.4.1 | Horidor | 6 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.4.1 | Melkgard | 10 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Mostok | 2 | 0 | 0/0 | 211524 | no division fought this year |
| 1748.4.1 | Pellkith | 3 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.4.1 | Portogalor | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Rhumarae | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.4.1 | Saopon | 9 | 0 | 0/2 | 0 | no division fought this year |
| 1748.4.1 | Thenon | 4 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.7.1 | Aenor | 44 | 0 | 0/3 | 296 | no division fought this year |
| 1748.7.1 | Brekund | 1 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.7.1 | Blackton | 9 | 0 | 0/1 | 86 | no division fought this year |
| 1748.7.1 | Coldor | 16 | 3 | 2/2 | 282 | every fleet idle |
| 1748.7.1 | Corogon | 17 | 0 | 0/2 | 8921 | no division fought this year |
| 1748.7.1 | Dondor | 10 | 1 | 1/1 | 0 | every fleet idle |
| 1748.7.1 | Dountumm | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.7.1 | Dark Gate | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.7.1 | Freshon | 14 | 0 | 1/1 | 163 | no division fought this year; every fleet idle |
| 1748.7.1 | Goldoroth | 14 | 1 | 1/1 | 0 | every fleet idle |
| 1748.7.1 | Herez | 3 | 0 | 1/1 | 191 | no division fought this year; every fleet idle |
| 1748.7.1 | Hunhun | 4 | 0 | 0/0 | 0 | no division fought this year |
| 1748.7.1 | Horidor | 6 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.7.1 | Kingson | 4 | 0 | 0/0 | 6511 | no division fought this year |
| 1748.7.1 | Klungori Guard | 5 | 0 | 0/0 | 49 | no division fought this year |
| 1748.7.1 | Kunhrim | 4 | 0 | 0/0 | 0 | no division fought this year |
| 1748.7.1 | Melkgard | 10 | 0 | 0/0 | 0 | no division fought this year |
| 1748.7.1 | Aenoro | 6 | 0 | 0/1 | 52 | no division fought this year |
| 1748.7.1 | Pazoma | 3 | 0 | 0/0 | 16315 | no division fought this year |
| 1748.7.1 | Portogalor | 0 | 0 | 0/0 | 29 | no divisions |
| 1748.7.1 | Rhumarae | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.7.1 | Talsel | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.8.1 | Aenor | 48 | 0 | 0/3 | 292 | no division fought this year |
| 1748.8.1 | Brekund | 1 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.8.1 | Blackton | 9 | 0 | 0/1 | 91 | no division fought this year |
| 1748.8.1 | Coldor | 16 | 3 | 2/2 | 0 | every fleet idle |
| 1748.8.1 | Corogon | 19 | 0 | 0/2 | 22132 | no division fought this year |
| 1748.8.1 | Dondor | 10 | 1 | 1/1 | 0 | every fleet idle |
| 1748.8.1 | Dountumm | 1 | 0 | 0/0 | 0 | no division fought this year |
| 1748.8.1 | Dark Gate | 3 | 0 | 0/0 | 0 | no division fought this year |
| 1748.8.1 | Freshon | 14 | 0 | 1/1 | 193 | no division fought this year; every fleet idle |
| 1748.8.1 | Goldoroth | 14 | 1 | 1/1 | 0 | every fleet idle |
| 1748.8.1 | Herez | 3 | 0 | 1/1 | 200 | no division fought this year; every fleet idle |
| 1748.8.1 | Hunhun | 4 | 0 | 0/0 | 0 | no division fought this year |
| 1748.8.1 | Horidor | 6 | 0 | 1/1 | 0 | no division fought this year; every fleet idle |
| 1748.8.1 | Kingson | 4 | 0 | 0/0 | 6548 | no division fought this year |
| 1748.8.1 | Klungori Guard | 5 | 0 | 0/0 | 57 | no division fought this year |
| 1748.8.1 | Kunhrim | 4 | 0 | 0/0 | 0 | no division fought this year |
| 1748.8.1 | Melkgard | 10 | 0 | 0/0 | 0 | no division fought this year |
| 1748.8.1 | Aenoro | 6 | 0 | 0/1 | 56 | no division fought this year |
| 1748.8.1 | Pazoma | 3 | 0 | 0/0 | 21257 | no division fought this year |
| 1748.8.1 | Rhumarae | 3 | 0 | 0/0 | 12 | no division fought this year |
| 1748.8.1 | Talsel | 1 | 0 | 0/0 | 0 | no division fought this year |

## Events

Events queued between saves (the save's `pending_event_counter`, every event fired in the world):

| Between | Events | Per year |
| --- | --- | --- |
| 1748.4.1 to 1748.7.1 | 481 | 1924 |
| 1748.7.1 to 1748.8.1 | 79 | 948 |

No `debug_dumpevents` output was found in the final game.log (the closing console run did not take).

## error.log growth and run speed

| Save | New error.log lines | Save size MB | Real minutes since last | Game days per real minute |
| --- | --- | --- | --- | --- |
| 1748.5.1 | 5 | 67.7 | 5.3 | 5.7 |
| 1748.6.1 | 0 | 68.0 | 5.3 | 5.7 |
| 1748.7.1 | 18 | 68.3 | 5.3 | 5.7 |
| 1748.8.1 | 34 | 68.6 | 5.5 | 5.6 |

Most frequent error.log lines over the run (numbers folded to N):

| Count | Line |
| --- | --- |
| 51 | Dropped command: diplomatic_action_command, tick: N |
| 43 | Dropped command: naval_mission_move_command, tick: N |
| 2 |  |
| 1 | Duplicate of building_supply_node added to entity system |
| 1 | Parent window for zin_empty_hosts is not found. |
| 1 | Parent window for zin_empty_fleets is not found. |
| 1 | Dropped command: build_railway_command, tick: N |

Game memory (resident): first 5616 MB, highest 5653 MB, last 5653 MB.


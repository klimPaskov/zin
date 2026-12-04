# Long run `hist-2`: historical AI

Run result: **STOP-DATE-REACHED 1748.3.2.12**. Saves read: 1, 1748.3.9.20 to 1748.3.9.20. Repository head at the start: `35acf79aac9b42ee67555dbc3f9a559d18f25c9e`. Game build: 1.20.1.0. Game setting in the save: historical=1, difficulty normal.

Chunks (each its own game session and slot take):

- chunk 1: STOP-DATE-REACHED 1748.3.2.12; peak 0 MB of 6000M

## Realms and the map by decade

| Date | Realms with land | Of them subjects | Wars on | Largest (states) | Map |
| --- | --- | --- | --- | --- | --- |
| 1748.3.9 | 303 | 22 | 4 | Aenor 124, Umbravel 119, Ostoroth 85, Stabilo 53, Vindael 52 | ![map](maps/map_1748_3.jpg) |

## The great powers' rise and fall

Strength is states held, factories (civilian + military + dockyards) and divisions in the field, at each decade save.

| Realm | 1748 |
| --- | --- |
| Aenor (AEN) | 124 / 129 / 36 |
| Ostoroth (OST) | 85 / 83 / 18 |
| Umbravel (ZOL) | 119 / 35 / 0 |
| Vindael (VND) | 52 / 67 / 2 |
| Elvana (ELV) | 36 / 51 / 1 |
| Delbiz (DLB) | 41 / 39 / 18 |
| Woqood (WOQ) | 36 / 38 / 18 |
| Selen (SEL) | 37 / 30 / 3 |
| Lerendor (LER) | 28 / 42 / 16 |
| Olen (OLE) | 30 / 35 / 2 |
| Ngiruwa (NGI) | 27 / 38 / 6 |
| Stabilo (STA) | 53 / 10 / 12 |
| Gunwyn (GNW) | 20 / 45 / 8 |
| Vatolt (VAT) | 27 / 36 / 0 |

## Wars

| Began | Attackers | Defenders | Ended by | Outcome (from the saves around its end) |
| --- | --- | --- | --- | --- |
| 1748.3.1 | Brakurg, Dark Gate, Goldoroth | Blackton, Belonton, Dondor | still on |  |
| 1748.3.1 | Coldor, Dountumm, Horidor | Melkgard, Portogalor | still on |  |
| 1748.3.1 | Drak, Stabilo | Mostok, Noris, Rhumarae | still on |  |
| 1748.3.1 | Gunwyn, Pellkith, Thenon | Girdon, Saopon, Werlendor | still on |  |

## The first-day wars (L6)

Sides as the applied tree's start effects make them. Fought: realms of the side with divisions whose divisions fought in the year before the save. Passage: the military access the neutral realm gives each named belligerent, as the save holds it.

Game build: 1.20.1.0. Fronts form under that build's AI defaults, which ZIN's defines do not set: from 1.20.0.0 a realm deploys at most four army headquarters (five before), keeps its armies in one theatre far more (same-theatre score 1.0, 0.25 before) and holds fronts longer (freshness 55, 45 before), so a war that fought on 1.19 (the `t2-hist` harness run) may form its first fronts differently here (`docs/plans/interface_r3/07_game_update_1_20_0_0.md`).

| Save | War | State | Sides in it | Casualties | Fought | Passage |
| --- | --- | --- | --- | --- | --- | --- |
| 1748.3.9 | grey_ford | on | 3/3 against 3/3 | 17 | 1/3 against 1/3 |  |
| 1748.3.9 | hearth_iron | on | 3/3 against 3/3 | 41 | 1/3 against 1/3 |  |
| 1748.3.9 | runaways | on | 3/3 against 2/2 | 0 | 0/2 against 0/1 | Pertolor to Coldor: granted since 1748.3.1 / Pertolor to Horidor: granted since 1748.3.1 |
| 1748.3.9 | seven_wells | on | 2/2 against 3/3 | 0 | 0/2 against 0/3 |  |

Every side keeps land (fault L9): yes, every side of a first-day war held land while its war ran (the Grey Ford's sides until CP 18).

## Realms that ended or appeared, capitals taken

None between saves.

## The historical path, as designed and as played

To 1748.3.9. Design: `docs/design/alternate_history.json` (beats) and `tools/content/data/path_checkpoints.json` (dates), moved by the story pace 1. Played: the save's `global.zin_path_cpNN` (historical, diverged, skipped; pending while 0) and the save that first holds `zin_path_cpNN_done`. Path divergence ?, departure ?.

| Checkpoint | Beats (design) | Target | Latest | As played | Resolved by save |
| --- | --- | --- | --- | --- | --- |
| CP01 | B01 The seeming peace | 1748.3.1 |  | pending |  |
| CP02 | B03 Einar wakes | 1749.2.1 | 1752.1.1 | pending |  |
| CP03 | B05 The Grey Ford truce breaks | 1750.4.1 | 1750.10.1 | pending |  |
| CP04 | B04 The road south (Three Oaths, Winter Ford, Gunwaith)<br>B06 Einar, war-king of the West, makes peace | 1749.10.1 | 1751.3.1 | pending |  |
| CP05 | B02 The Council's verdict and the regicide plot<br>B07 The Golden King dies | 1755.3.1 | 1756.3.1 | pending |  |
| CP06 | B08 The Thirty Days: four camps contend<br>B09 The Kingdom of Light is proclaimed<br>B10 The god-king's first year | 1755.3.15 | 1756.5.1 | pending |  |
| CP07 | B11 The storm and the Islands of the South | 1751.3.1 | 1752.3.1 | pending |  |
| CP08 | B12 Lerion names the Man from the Ice | 1752.1.15 | 1753.1.1 | pending |  |
| CP09 | B13 The voyage north; Afrit learns and sails<br>B14 The ambush on the shore<br>B15 The hall of Horos: Horos dies, Glo and the blue sword pass to Einar | 1753.1.1 | 1754.6.1 | pending |  |
| CP10 | B16 The warnings; Aenor denounces the impostor; Luisa protects him | 1754.5.1 | 1755.3.1 | pending |  |
| CP11 | B18 The War of the Last Crowns begins | 1755.4.1 | 1756.3.1 | pending |  |
| CP12 | B19 Lerendor leaves the Treaty of the Narrow Strait | 1755.5.1 | 1755.10.1 | pending |  |
| CP13 | B20 The Western Crossing | 1755.5.15 | 1756.4.1 | pending |  |
| CP14 | B21 The eastern invasion of the Magical Lands | 1755.6.1 | 1756.4.1 | pending |  |
| CP15 | B22 Volgan retakes Mirolon<br>B23 Volgan marches north | 1755.11.1 | 1756.9.1 | pending |  |
| CP16 | B24 Zol's dead rise | 1755.7.1 | 1756.3.1 | pending |  |
| CP17 | B25 Afrit abandons Aenor; the name is known<br>B26 Afrit is proclaimed King of the East | 1756.3.1 | 1757.3.1 | pending |  |
| CP18 | B27 Western armies take Parim<br>B28 Crushed between two darks; the West evacuates | 1756.6.1 | 1757.6.1 | pending |  |
| CP19 | B17 The forest, Varner and Golbran, the dragon<br>B29 Einar returns on a dragon; the Host of Einar<br>B30 The wave of Glo; the coalition of the living | 1756.6.1 | 1758.6.1 | pending |  |
| CP20 | B31 The Black Compact<br>B32 Varner dies shielding the living | 1757.4.1 | 1758.3.1 | pending |  |
| CP21 | B33 Volgan casts Einar down; the New Gods restore him | 1757.7.1 | 1758.3.1 | pending |  |
| CP22 | B34 Volgan's manifested body is destroyed | 1757.8.1 | 1758.6.1 | pending |  |
| CP23 | B35 Kusven, Zol's most loyal servant, comes forth and breaks the blue sword<br>B36 Lerion and the ancient spirits die; Kusven withdraws | 1757.8.8 | 1758.9.1 | pending |  |
| CP24 | B38 Afrit returns from the East<br>B39 The cliff: Einar cast down; Afrit claims all Aoaz<br>B40 Below the cliff: Luisa's rescue | 1758.2.1 | 1759.6.1 | pending |  |
| CP25 | B41 The palace: the artifacts stripped; Afrit and Golbran die | 1759.3.1 | 1760.3.1 | pending |  |
| CP26 | B37 Hailed as king on the field<br>B42 Einar is crowned King of Aenor | 1757.10.1 | 1761.3.1 | pending |  |
| CP27 | B46 The Hollow Oath: the eight towns leave<br>B47 Crowns for Calm<br>B48 The Breaking | 1749.9.1 | 1752.9.1 | pending |  |

Faults: none (no checkpoint is past its latest date unresolved).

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
| The Tritons | from 1748 | **not fired** |  |  |  |
| The Red Wake of Oxur | first Wake 275 days after the start, then yearly while Oxur stands | **not fired** |  |  |  |
| The War of the Last Crowns | historical: 1755.4.1 (standard pace) | **not fired** |  |  |  |
| Afrit and the Name of the Deliverer |  | **not fired** |  |  |  |
| The Deep |  | **not fired** |  |  |  |
| The historical path (checkpoints) | checkpoint 1 on the first month; 27 checkpoints | **not fired** |  |  |  |
| The ending (the Age's judgement) | judgement 1762.1.1, deferred 1764.1.1, unfinished 1770.1.1 (standard pace) | **not fired** |  |  |  |

The arcs' global variables at each decade save (blank: not set):

| Variable | 1748 |
| --- | --- |
| zin_waking_dead | 0 |
| zin_waking_stage | 0 |
| zin_world_dead_k |  |
| zin_fall_stage | 1 |
| zin_fall_breakaways | 0 |
| zin_fall_grudge_wars | 0 |
| zin_einar_stage | 0 |
| zin_einar_renown | 0 |
| zin_world_last_threat |  |
| zin_world_ending |  |
| zin_story_pace | 1 |

## Every global flag by the year it was first set

| Year | Count | Flags |
| --- | --- | --- |
| 1748 | 25 | zin_fall_begun, zin_in_play_ilvane, zin_in_play_corvel, zin_in_play_kessarion, zin_in_play_ossar, zin_in_play_goldoroth_bredo, zin_in_play_goldoroth_sungor, zin_in_play_goldoroth_bord, zin_in_play_goldoroth_britag, zin_in_play_goldoroth_snikkit, zin_first_wars_begun, zin_first_war_hearth_iron, zin_west_truce_broken, zin_west_grey_ford_war, zin_first_war_grey_ford, zin_first_war_seven_wells, zin_first_war_runaways, zin_lore_started, zin_sun_started, zin_sun_noon_council, zin_wall_accord, zin_long_ice_sung_home, zin_east_started, zin_in_play_mirolon_maeric, zin_world_tick_week |

## AI stalls

At each save, every realm at war: divisions, how many fought in the year before the save, task forces and how many hold (mission 0), and the manpower its states hold unused.

| Save | Realm | Divisions | Fought this year | Idle fleets | Manpower unused | Stall |
| --- | --- | --- | --- | --- | --- | --- |
| 1748.3.9 | Blackton | 9 | 0 | 0/1 | 16901 | no division fought this year |
| 1748.3.9 | Coldor | 16 | 0 | 0/1 | 2952 | no division fought this year |
| 1748.3.9 | Dondor | 10 | 0 | 1/1 | 3290 | no division fought this year; every fleet idle |
| 1748.3.9 | Dountumm | 0 | 0 | 0/0 | 42 | no divisions |
| 1748.3.9 | Drak | 3 | 0 | 0/0 | 449155 | no division fought this year |
| 1748.3.9 | Dark Gate | 3 | 0 | 0/0 | 4025 | no division fought this year |
| 1748.3.9 | Girdon | 8 | 0 | 0/0 | 23160 | no division fought this year |
| 1748.3.9 | Gunwyn | 8 | 0 | 0/1 | 190156 | no division fought this year |
| 1748.3.9 | Goldoroth | 14 | 0 | 1/1 | 29114 | no division fought this year; every fleet idle |
| 1748.3.9 | Horidor | 6 | 0 | 1/1 | 2352 | no division fought this year; every fleet idle |
| 1748.3.9 | Melkgard | 10 | 0 | 0/0 | 7393 | no division fought this year |
| 1748.3.9 | Mostok | 2 | 0 | 0/0 | 442505 | no division fought this year |
| 1748.3.9 | Noris | 14 | 0 | 0/0 | 2195722 | no division fought this year |
| 1748.3.9 | Pellkith | 3 | 0 | 1/1 | 1926 | no division fought this year; every fleet idle |
| 1748.3.9 | Portogalor | 0 | 0 | 0/0 | 656 | no divisions |
| 1748.3.9 | Rhumarae | 3 | 0 | 0/0 | 30661 | no division fought this year |
| 1748.3.9 | Saopon | 9 | 0 | 0/2 | 38943 | no division fought this year |
| 1748.3.9 | Stabilo | 12 | 0 | 0/0 | 4153773 | no division fought this year |
| 1748.3.9 | Thenon | 4 | 1 | 1/1 | 21242 | every fleet idle |

## Events

Events queued between saves (the save's `pending_event_counter`, every event fired in the world):



Event counts from `debug_dumpevents` at the end (top 40), counted since the start; a hidden scheduler that runs once per realm counts each realm:

| Event | Count |
| --- | --- |
| zin_lore.100 | 303 |
| zin_elves.55 | 63 |
| zin_first_wars.7 | 52 |
| zin_first_wars.6 | 38 |
| zin_first_wars.8 | 37 |
| zin_first_wars.5 | 28 |
| zin_west.1 | 27 |
| zin_lore.141 | 11 |
| zin_lore.200 | 9 |
| zin_lore.211 | 8 |
| zin_first_wars.1 | 6 |
| zin_first_wars.2 | 6 |
| zin_lore.180 | 6 |
| zin_first_wars.3 | 5 |
| zin_first_wars.4 | 5 |
| zin_lore.106 | 5 |
| zin_lore.131 | 5 |
| zin_lore.161 | 5 |
| zin_lore.111 | 4 |
| zin_lore.150 | 4 |
| zin_lore.160 | 2 |
| zin_lore.190 | 2 |
| zin_dominion.1 | 1 |
| zin_east.1 | 1 |
| zin_einar.1 | 1 |
| zin_elves.1 | 1 |
| zin_glo.1 | 1 |
| zin_leren.1 | 1 |
| zin_lore.102 | 1 |
| zin_lore.104 | 1 |
| zin_lore.105 | 1 |
| zin_lore.107 | 1 |
| zin_lore.110 | 1 |
| zin_lore.112 | 1 |
| zin_lore.142 | 1 |
| zin_lore.170 | 1 |
| zin_lore.171 | 1 |
| zin_lore.201 | 1 |
| zin_lore.210 | 1 |
| zin_lore.220 | 1 |

## error.log growth and run speed



Most frequent error.log lines over the run (numbers folded to N):

| Count | Line |
| --- | --- |
| 158 | common/raids/zin_aenor_raids.txt:N: owner: invalid event target: owner |
| 37 | Dropped command: naval_mission_move_command, tick: N |
| 34 | common/military_industrial_organization/organizations/zin_workshops.txt:N: has_country_flag: Invalid Scope, supported: Country, provided: Military Industrial Or |
| 26 | Error: "Unexpected token: picture, near line: N" in file: "events/zin_einar.txt" near line: N |
| 4 | Error: "Unexpected token: picture, near line: N" in file: "common/scripted_effects/zin_super_events.txt" near line: N |
| 3 | Invalid scope type for trigger has_country_flag in common/military_industrial_organization/organizations/zin_workshops.txt line : N |
| 3 | invalid focus for ai strategy zin_coldor_hunt_the_unchained |
| 2 | Invalid scope type for effect set_country_flag in common/raids/zin_aenor_raids.txt line : N |
| 2 | in file common/ai_strategy_plans/zin_coldor_plausible.txt line: N |
| 1 | invalid database object for effect/trigger:  file: common/decisions/zin_coldor_rework.txt line: N light. use var:var_name to explicitly use variables in effects |
| 1 | Error: "Unexpected token: org, near line: N |
| 1 | Unexpected token: str, near line: N" in file: "common/decisions/zin_mirolon_rework.txt" near line: N |
| 1 | in file common/ai_strategy_plans/zin_coldor_historical.txt line: N |
| 1 | invalid focus for ai strategy zin_coldor_the_unchained_steadings |
| 1 | Error: "Unexpected token: picture, near line: N" in file: "events/zin_lore.txt" near line: N |
| 1 | N errors. |
| 1 | ============================= |
| 1 | The game has loc key collisions. Check logs/text.log for more details |

Game memory (resident): first 5763 MB, highest 5763 MB, last 5753 MB.


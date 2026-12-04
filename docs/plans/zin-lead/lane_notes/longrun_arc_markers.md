# ZIN long-run arc markers for the observer report

Read-only exploration of the ZIN repository (branch zin/integration-r3). Paths are relative to the repository root `mod/zin/`. Line numbers are from the working tree as read. Nothing in the repository was edited.

## How to read the save

- Global flags: `flags = { name = { value = 1 date = "..." } }` at the top level of the save. A flag removed by `clr_global_flag` disappears, so an absent flag is not proof that an arc never ran.
- Country flags: the same shape under each country's `flags` block (`set_country_flag`).
- Variables: `global.<name>` values sit under the top-level `variables` block. Arc stage numbers are variables, not flags.
- Dated gates in `common/scripted_triggers/zin_world_dates.txt` are written for the standard pace (`global.zin_story_pace` between 0.9 and 1.25). Outside that band the gates move (for example the Last Crowns gate moves to 1758.10.15 when the pace is above 1.25). Dates below are at the standard pace.

## Event spam index (events that can repeat)

I parsed every top-level event block in `events/*.txt` with a brace-matching script (scratch: `scratchpad/ev.py`, output `scratchpad/events.json`).

- 1673 event blocks in total.
- 1653 are `is_triggered_only = yes`.
- 5 are `fire_only_once = yes`.
- 19 are neither. All 19 carry `mean_time_to_happen`, so they are the MTTH-polled events.

The 19 repeatable events:

| Event | File:line | Note |
| --- | --- | --- |
| zin_aenor.101 | events/zin_aenor_mechanic.txt:360 | MTTH |
| zin_aenor.460 | events/zin_aenor_story.txt:578 | MTTH |
| zin_afrit.90 | events/zin_afrit_mechanic.txt:471 | MTTH |
| zin_afrit.91 | events/zin_afrit_mechanic.txt:496 | MTTH |
| zin_afrit.92 | events/zin_afrit_mechanic.txt:520 | MTTH |
| zin_cold.12 | events/zin_cold.txt:58 | MTTH |
| zin_cold.31 | events/zin_cold.txt:225 | MTTH |
| zin_east.15 | events/zin_east.txt:132 | MTTH |
| zin_east.30 | events/zin_east.txt:431 | MTTH |
| zin_east.36 | events/zin_east.txt:549 | MTTH |
| zin_elves.7 | events/zin_elves.txt:136 | MTTH |
| zin_elves.20 | events/zin_elves.txt:229 | MTTH |
| zin_elves.21 | events/zin_elves.txt:267 | MTTH |
| zin_elves.22 | events/zin_elves.txt:306 | MTTH |
| zin_elves.73 | events/zin_elves.txt:722 | MTTH |
| zin_leren.15 | events/zin_leren.txt:221 | MTTH |
| zin_leren.50 | events/zin_leren.txt:376 | MTTH |
| zin_leren.80 | events/zin_leren.txt:523 | MTTH |
| zin_mistake.4 | events/zin_mistake_mechanic.txt:608 | MTTH; Umbravel-side repeatable |

None of these 19 is in an arc table below. The parser does not evaluate the MTTH value, so their weights and limits must be read in their own files.

Triggered-only events can still repeat when their caller runs again. The loops verified:

- `zin_einar.2` (the journey pulse) re-arms itself every 7 days while a host exists: `common/scripted_effects/zin_einar.txt:120-126` (`zin_einar_arm_pulse`, `days = 7`).
- `zin_world.1` (the world tick) is rescheduled every 30 days: `common/scripted_effects/zin_world_tension.txt:757-838` (`zin_world_schedule_tick`; `days = 30` at line 820).
- `zin_west.1` is queued two days after startup for twelve runner countries: `common/on_actions/zin_west.txt:16-27`.
- `zin_red_wake.1` schedules the next Wake a year later (`wake_year_days` = 365 in `common/script_constants/zin_red_wake.txt`); `docs/zin_red_necromancers.md` says the chain stops when Oxur is gone.
- The beast nights of the Waking (`zin_waking.20`) repeat but are "rested so they never pile up" (`docs/the_waking.md`, step 6). The rest flag name was not located.
- The Einar tidings (`zin_watch.1`) are sent on each move and each pulse (`docs/einar_watch.md`, steps 2 to 4).

## Arc tables

Flags are global unless marked (country). Each arc gives: description; timing; start marker; milestones; terminal markers; failure or skip markers; design limits.

### 1. The Waking (Umbravel's dead count)

- Description: Umbravel's count of the world's dead unbinds the Presence, the Servant's Hour, the Long Stillness and the Last Stirring. Sources: `docs/the_waking.md`, spec `docs/specs/04_mechanics/the_waking.md`.
- Timing: `on_startup` in `common/on_actions/zin_waking.txt:4-8` (`zin_waking_startup` on a random country). The count is the variable `global.zin_waking_dead`; the first threshold is `global.zin_waking_need_1` (set at `common/scripted_effects/zin_waking.txt:246`). The monthly count runs from Umbravel's `on_monthly_ZOL` hook (`common/on_actions/zin_mistake.txt:9-11`) into `zin_waking_monthly` (`common/scripted_effects/zin_waking.txt:197`).
- Start marker: variable `global.zin_waking_dead` is set and the flag `zin_waking_1` is absent (the floor is set at `zin_waking.txt:169-170`).
- Milestones (global flags, one-shot; each also sets `global.zin_waking_stage` 1 to 4):
  - `zin_waking_1`, the Waking, at 1000 thousand dead: `common/scripted_effects/zin_waking.txt:268`.
  - `zin_waking_2`, the Servant's Hour, at 3000: `zin_waking.txt:291`.
  - `zin_waking_3`, the Long Stillness, at 7000: `zin_waking.txt:302`.
  - `zin_waking_4`, the Last Stirring, at 15000: `zin_waking.txt:313`.
  - Thresholds: `common/script_constants/zin_waking.txt` (`need_waking = 1000`, `need_servant = 3000`, `need_stillness = 7000`, `need_silent = 15000`).
- Terminal markers: the Silent World. `zin_waking_silent_world_ready` (`common/scripted_triggers/zin_waking.txt:22`) feeds ending 9 (section 15); the global `zin_ending_silent_world` is set at `common/scripted_effects/zin_world_tension.txt:673`. No super event goes with it.
- Failure or skip: none modelled as a flag. The Kusven withdrawal is `zin_kusven_withdrawn` (global, `common/scripted_effects/zin_mistake.txt:42`), set from `on_capitulation_immediate` (`common/on_actions/zin_mistake.txt:19-24`, `zin_kusven_withdraw`).
- Deeds that add dead: `on_declare_war` (`common/on_actions/zin_waking.txt:13`, reads the country flag `zin_waking_dishonoured`), `on_capitulation` (`zin_waking.txt:31`), `on_annex`, `on_civil_war_end`.
- Design limits: each stage is a one-shot flag under `NOT = { has_global_flag = ... }`. The beast nights repeat but are rested (see the spam index).

### 2. Aenor's fall (the Oath breaks)

- Description: Aenor's dominions drift out of the Oath of Parim as the Gilt falls; the Pretender, the Marcher Captains and the grudge wars follow. Sources: `docs/aenor_fall.md`, `events/zin_fall.txt`, `common/scripted_effects/zin_aenor_court.txt`.
- Timing: the fall's start block sets the global and country flag `zin_fall_begun` (`common/scripted_effects/zin_aenor_court.txt:3005` and `:3007`) and `global.zin_fall_stage` to 1 (`:3008`). Stage dates are the triggers `zin_fall_date_stage_3`, `_4`, `_5` (stage II at 1749.9.1 per the doc). Breaks are allowed from 1 Lumae 4A 1749 (`zin_fall_date_breaks_allowed`, per the doc).
- Start marker: global `zin_fall_begun`.
- Milestones:
  - Scheduled quarrels, each a global flag set in its effect: `zin_fall_eight_towns` (`zin_aenor_court.txt:3266`), `zin_fall_konori_titles` (:3287, Konori, target 1751.4.1), `zin_fall_downs_undefended` (:3308, Hunhun, 1751.5.1), `zin_fall_roll_quarrel` (:3329, Selen, 1751.10.1), `zin_fall_pilgrim_fee` (:3350, Klungori Guard, 1752.3.1), `zin_fall_pazoma_presses` (:3371, Pazoma, 1752.9.1). The events are `zin_fall.2` to `zin_fall.7`.
  - Realms breaking: country flag `zin_fall_broke` (:2921); country flag `zin_fall_realm_of_men` (:2057) on realms of men.
  - Claimant side: country flag `zin_fall_claimant` (:2055); global `zin_fall_pretender` (:3693, Arcedor rises from 1752.8.1).
  - Marcher Captains: global `zin_fall_captains` (:3722, from 1753.3.1). Old line: global `zin_fall_old_line_joined` (:3731). Great crack: global `zin_fall_great_crack` (:3740).
  - Grudge wars: globals `zin_fall_grudge_active_konori_hunhun` (:2687), `_noleksun_klungori` (:2727), `_pazoma_freshon` (:2767), `_safeton_freshon` (:2807), `_selen_bloody_forest` (:2847).
  - Seizures: global `zin_fall_seizure_done` (:2083). The doc says this fires only once the map lane lists states; the list was empty when the doc was written, so it may never fire.
  - Einar crowned, an Aenor-side marker: global `zin_einar_crowned`, set in `zin_aenor_crown_einar` (`zin_aenor_court.txt:476-479`).
- Terminal markers: no single "fall ended" flag was found. The observable ends:
  - Aenor capitulates: `on_capitulation` with `tag = AEN` runs `zin_fall_lose_war` (`common/on_actions/zin_aenor_court.txt:29-33`; the effect is at `zin_aenor_court.txt:2868`).
  - Einar crowned (above).
  - The Golden King's death: global `zin_golden_king_dead` (`zin_aenor_court.txt:912`; also `common/scripted_effects/zin_afrit.txt:2307`). Super event 2 is `zin_se_done_golden_king_dead`.
- Failure or skip: a quarrel whose realm is no longer held sets no flag. A human realm is asked in `zin_fall.10` and keeps the Oath if it chooses. The doc says the King's death is "not fixed" and falls in 1755 on the historical path (K143).
- Design limits: each quarrel flag is set once by its guard. Grudge wars run 365 days (`zin_fall_grudge_war_<pair>`). `zin_fall_crowned` is in the save-visible flag list, but its setter was not located.

### 3. The four wars of the first day (First Wars)

- Description: four small wars on day one: the War of the Hearth-Iron (Goldoroth against Dondor), the War of the Grey Ford (Gunwyn against Girdon), the War of the Seven Wells (Stabilo against Noris) and the War of the Runaways (Coldor against Melkgard). Sources: `docs/first_day_wars.md`; `docs/specs/02_lore/01_start_situation.md` section "The four wars of the first day"; `events/zin_first_wars.txt`.
- Timing: `on_startup` (`common/on_actions/zin_first_wars.txt:4-8`) runs `zin_first_wars_start` once. Spans are in `common/script_constants/zin_first_wars.txt`: refusal rest 180 days; Hearth-Iron 24 to 60 months; Grey Ford 18 to 48; Seven Wells 12 to 36; Runaways 18 to 48. Monthly hooks `on_monthly_GOL`, `_GNW`, `_STA`, `_CLD` (`on_actions/zin_first_wars.txt:12-29`).
- Start marker: global `zin_first_wars_begun` (`common/scripted_effects/zin_first_wars.txt:428`).
- Per-war start flags (global): `zin_first_war_grey_ford` (:508), with `zin_west_truce_broken` (:506) and `zin_west_grey_ford_war` (:507); `zin_first_war_hearth_iron` (:588); `zin_first_war_runaways` (:659); `zin_first_war_seven_wells` (:739).
- Milestones: the terms events 11 to 14 set no flag I located. The Grey Ford peace is `zin_west_end_ford_war`, which calls `zin_first_wars_end_grey_ford` (per the doc; the call line was not located).
- Terminal markers: each end effect clears its war flag, so "ended" looks like "begun present, war flag gone". Clears at `zin_first_wars.txt:7` (Grey Ford), `:96` (the West's grey ford war flag), `:107` (Hearth-Iron), `:190` (Runaways), `:253` (Seven Wells). Ends are white peace between the sides (events 21 to 24).
- Goldoroth freed: global `zin_goldoroth_freed` (`zin_first_wars.txt:776`, in `zin_goldoroth_free_the_king`) and country `zin_einar_aligned` (`:779`). I found no caller in `events/` or `common/` (a grep for `zin_goldoroth_free_the_king = yes` was empty); the spec says "nothing fires it yet".
- Failure or skip: the attacker's offer can be refused and rests 180 days. A capitulation ends a war through the engine's peace conference (doc).
- Design limits: each war's end effect runs once (its flag is cleared). AI strategies in `common/ai_strategy/zin_first_wars.txt` last only while the war burns.

### 4. Umbravel and Zol (the Mistake: rising and Kusven)

- Description: Zol's rising beyond the Dead Lands, and Kusven's coming forth and withdrawal. Sources: `docs/specs/04_mechanics/zols_mistake.md` (rising 4A 1755 and withdrawal 4A 1757, both "proposed", line 39); `common/scripted_effects/zin_mistake.txt`.
- Start: Umbravel's monthly hook `on_monthly_ZOL` (`common/on_actions/zin_mistake.txt:9-11`) and weekly hook (`:14-16`, `zin_zol_weekly_manifest`).
- Milestones:
  - `zin_kusven_wounded` (global, `zin_mistake.txt:12`).
  - `zin_zol_rising` (global, `zin_mistake.txt:611`, in `zin_zol_rise`). The same block calls `zin_super_event_black_north_marches` (`:612`), which sets `zin_se_done_black_north_marches` (super 7).
  - `zin_kusven_forth` (global, `zin_mistake.txt:694`), with super 15 at `:695`.
- Terminal markers: `zin_kusven_withdrawn` (global, `zin_mistake.txt:42`).
- Failure or skip: none found as flags.
- Design limits: `zin_zol_rise` is guarded by `NOT = { has_global_flag = zin_zol_rising }`. The Umbravel MTTH event `zin_mistake.4` is in the spam index.
- Note: many `zin_zol_*` flags exist (for example `zin_zol_first_province`, set many times). They are the realm's internal state; only `zin_zol_rising` is an arc marker here.

### 5. Volgan's Southern Dominion (march, broken)

- Description: Volgan's hidden rebuilding, his oath, the march on Mirolon, and his fall. Sources: `docs/specs/04_mechanics/volgan_southern_dominion.md`, `common/scripted_effects/zin_dominion.txt`, `events/zin_volgan.txt`.
- Timing: no war can start before 1 Deepwinter 4A 1750 (spec line 57). Date floors 1750.1.1, 1753.3.1, 1754.1.1, 1755.4.1 and 1765.3.1 (spec line 59). The march is historically 4A 1755 (spec table; `docs/specs/02_lore/01_start_situation.md` Volgan row).
- Start marker: no single global. Early country flags: `zin_volgan_gate_pact` (`zin_dominion.txt:119`), `zin_volgan_veil_70` (:60), `zin_volgan_veil_50` (:79), `zin_volgan_veil_30` (:88).
- Milestones: `zin_volgan_marches` (global, `zin_dominion.txt:682`; super 8 at `:683`); `zin_volgan_struck_down_einar` (global, :828); `zin_volgan_silent_throne` (country, :900); `zin_volgan_body_destroyed` (global, :913); `zin_volgan_withdrawn_south` (global, :1042); `zin_volgan_zol_clash` (global, `common/scripted_effects/zin_dominion_pulse.txt:277`).
- Terminal markers: `zin_se_done_volgan_broken` (super 14, set at `common/scripted_effects/zin_super_events.txt:236`, called from `zin_dominion.txt:914`). Ending markers are in section 15.
- Failure or skip: none found.
- Design limits: veil and gate flags are country flags set once.

### 6. The Man in the Ice: Einar's journey and the crowning

- Description: Einar wakes, journeys south, is named, falls, returns and is crowned. Sources: `docs/einar_watch.md`; `docs/specs/04_mechanics/einar_journey.md` (stage table, lines 52 to 64); `events/zin_einar.txt`; `events/zin_einar_mech.txt`; `common/scripted_effects/zin_einar.txt`; `common/scripted_triggers/zin_einar.txt`.
- Start: `on_startup` in `common/on_actions/zin_einar.txt:3-17` sets `global.zin_einar_stage` to 0 (line 6) and the journey variables, then `GAA = { country_event = { id = zin_einar.1 days = 2 } }` (line 17). `zin_einar.1` (`events/zin_einar_mech.txt:3`) runs `zin_einar_setup` and `zin_einar_arm_pulse`.
- Start marker: variable `global.zin_einar_stage` present at 0. The flag `zin_watch_heir_lives` (`common/on_actions/zin_watch.txt:9`) means an heir lives, not his name.
- Stage ladder (variable `global.zin_einar_stage`; ready triggers in `common/scripted_triggers/zin_einar.txt`):

| Stage | Ready trigger (file:line) | Spec date | Stage-end marker |
| --- | --- | --- | --- |
| 1 The Man in the Ice | `zin_einar_ready_1` (:596) | 1749.2.1 plus 0 to 20 days (EARLY 1748.6.1, LATE 1751.2.1) | `zin_einar_awake` (global, `zin_einar.txt:485`) |
| 2 The Road South | `zin_einar_ready_2` (:600) | 1749.10.1; 150 days | none located |
| 3 The War-King | `zin_einar_ready_3` (:606), `ready_4` (:612) | 1750.4.1 or 1750.9.1 | `zin_einar_war_king` (global, `events/zin_einar.txt:913`, event zin_einar.32); `zin_einar_stage_3_done` (`events/zin_einar.txt:908`; `scripted_effects/zin_einar.txt:165`) |
| 4 The Storm | `zin_einar_ready_5` (:622) | 1751.3.1; stage 3 resolved | none located |
| 5 Gala | `zin_einar_ready_6` (:628) | 1752.1.15; 270 days | `zin_einar_named` (global, `zin_einar.txt:400`) |
| 6 The Voyage North | `zin_einar_ready_7` (:636) | 1753.1.1 | none located |
| 7 Yeldenne | `zin_einar_ready_8` (:648) | 1753.5.1 | `zin_horos_dead` (global, `common/scripted_effects/zin_glo.txt:378`), `zin_glo_with_einar` |
| 8 The Warnings | `zin_einar_ready_9` (:657) | 1754.1.1 | `zin_einar_dragon_pact` (global, `zin_einar.txt:1174`) |
| 9 The Return | (see `zin_einar_ready_10` and 11 below) | 1757.3.1 | `zin_einar_stage_9_done` (`zin_einar.txt:1457`); `zin_einar_returned` (`zin_einar.txt:842`); `zin_varner_dead` (`events/zin_einar.txt:4601`); `zin_einar_restored` (`events/zin_einar.txt:4704`, option of zin_einar.98) |
| 10 The Cliff | `zin_einar_ready_10` (:669) needs `zin_einar_cast_down` | none; started by Afrit | `zin_einar_cast_down` (`events/zin_einar.txt:4892`, zin_einar.110) |
| 11 The Palace | `zin_einar_ready_11` (:673) | 1759.3.1 | `zin_einar_recovered` (`zin_einar.txt:880`); `zin_einar_wears_necklace` (`events/zin_einar.txt:5212`) |
| 12 Crowned | `zin_einar_ready_12` (:695) | 1760.3.1 | `zin_einar_crowned` (`common/scripted_effects/zin_aenor_court.txt:479`) |

- Other milestones: `zin_einar_s1_road_fired` (`scripted_effects/zin_einar.txt:1700`), `zin_einar_s2_end_fired` (:1713), `zin_einar_s4_end_fired` (:1722), `zin_einar_s8_forest_fired` (:1161), `zin_einar_s8_mirolon_fired` (:1190), `zin_einar_s3_fired` (:1011), `zin_einar_coalition_founded` (:1270), `zin_einar_host_raised` (:1289), `zin_einar_aftermath_done` (:1791), `zin_einar_palace_open` (:894).
- Terminal markers: `zin_einar_crowned` (above; the crown is offered at `zin_einar.txt:1620`).
- Failure or skip markers: `zin_einar_lost` (global, `zin_einar.txt:464`); `zin_einar_refused_crown` (`events/zin_einar.txt:879`); `zin_einar_gala_turned_away` (:1719); `zin_einar_ambush_failed` (:2441); `zin_einar_port_betrayed` (:2187); `zin_einar_denounced_him` (:3486); `zin_einar_hunted` (:1653); `zin_einar_road_skip` (`scripted_effects/zin_einar.txt:1959`); `zin_einar_road_skip_cowl` (events :6823); `zin_einar_road_skip_fens` (events :7476); `zin_watch_captive` (`scripted_effects/zin_watch.txt:1312`).
- Design limits: stage advance is one per pulse and only while the road is open (`zin_watch_road_open`). The journey pulse `zin_einar.2` re-arms every 7 days (see the spam index). Hold-over gates count days in `global.zin_einar_stage_age`.

### 7. Einar's Watch (the tidings web)

- Description: each realm's picture of Einar's whereabouts, fed by threads. Source: `docs/einar_watch.md`.
- Start: `common/on_actions/zin_watch.txt:3-9` (`on_startup`, `zin_watch_heir_lives`).
- Markers (country flags unless noted): thread flags `zin_watch_thread_hearth` (`common/scripted_effects/zin_watch.txt:54`), `zin_watch_thread_envoy` (:67), `zin_watch_thread_net` (:80), `zin_watch_thread_house` (:93), `zin_watch_thread_border` (:119), `zin_watch_thread_listeners` (:106). Others: `zin_watch_seekers_came` (:1351), `zin_watch_knows_name` (:479), `zin_watch_naming_told` (:744), `zin_watch_house_open` (:774), `zin_watch_struck` (:1132), `zin_watch_wounded` (:1276), `zin_watch_captive` (:1312).
- Design limits: the watch is recomputed on each pulse. Tidings are hidden deliveries (`zin_watch.1`). The watch has no terminal flag of its own; it ends with the journey.

### 8. The Long Ice and the holds of Coldor

- Description: Coldor's holds, the Exile Compact, the Long Ice's freezes and the Thaw. Sources: `docs/long_ice_and_holds.md`; `events/zin_holds.txt`; `common/scripted_effects/zin_long_ice.txt`; `common/on_actions/zin_long_ice.txt`.
- Start: `on_startup` in `common/on_actions/zin_long_ice.txt:5-6` runs `zin_holds.1` on Coldor. Monthly runner on `on_monthly_CLD`, `_MLK`, `_HOR`, `_FEA` (`zin_long_ice.txt:10-35`).
- Start marker: country flag `zin_holds_rights` (`common/scripted_effects/zin_long_ice.txt:579`) and country flag `zin_holds_compact` (`events/zin_holds.txt:172`, when the Compact is offered).
- Milestones:
  - Freezes (global): `zin_long_ice_frozen_w` (`zin_long_ice.txt:1769`), `zin_long_ice_frozen_m` (:1772), `zin_long_ice_frozen_e` (:1773).
  - `zin_long_ice_great_crossing` (global, :2177); `zin_long_ice_rotten` (global, :2185).
  - `zin_long_ice_oath` (country, :2331, `zin_long_ice_swear`).
  - Dams: `zin_long_ice_dammed_w` (:2340), `zin_long_ice_dammed_m` (:2362), `zin_long_ice_dammed_e` (:2384).
  - `zin_holds_free_holds_risen` (global, :438); `zin_holds_necromancer_came` (country, `events/zin_holds.txt:239`); `zin_holds_buyers_came` (country, `zin_long_ice.txt:954`).
  - `zin_long_ice_sung_home` and `zin_long_ice_punished_w/m/e` are in the save-visible list; their setters were not located.
- Terminal markers: none found; the holds run every season.
- Failure or skip: none modelled as flags.
- Design limits: the perils and the troll winter are not built (doc).

### 9. The West (Western Crossing, Parim taken, the Grey Ford)

- Description: the West's relief, its crossing, and the taking of Parim. Sources: `docs/specs/04_mechanics/western_crossing.md` (line 36 gives proposed dates: crossing 4A 1755, Parim 4A 1756); `common/scripted_effects/zin_west.txt`; `common/on_actions/zin_west.txt`.
- Start: `on_startup` (`common/on_actions/zin_west.txt:3-27`) sets `global.zin_west_truce`, `_unity`, `_fleet`, `_resolve`, and queues `zin_west.1` on twelve runners (GNW, GIR, WER, LAB, THN, DOB, BRU, GRO, SAO, BLD, KRA, CRG), each with `zin_west_grudge` as a variable.
- Start marker: global `zin_west_truce_broken` (`common/scripted_effects/zin_first_wars.txt:506`) when the Grey Ford war begins.
- Milestones: `zin_west_feud_girdon_attacked` (global, `zin_west.txt:54`); `zin_west_remembers_war_king` (global, :271); `zin_west_council` (global, :284); route flags `zin_west_route_divided` (:299), `zin_west_route_crossing` (:303), `zin_west_route_relief` (:307), `zin_west_route_hold` (:311); `zin_west_evacuation` (:1227); `zin_western_relief_sailed` (global, :2948); `zin_west_relief_granted` (global, `events/zin_west.txt:474`); `zin_west_landing_isle` (global, `events/zin_west.txt:390`); `zin_west_ford_commission` (global, `events/zin_regional_girdon.txt:24`).
- Terminal markers: `zin_western_crossing` (global, `zin_west.txt:1136`; super 6 at `common/scripted_effects/zin_super_events.txt:96`); `zin_west_parim_taken` (global, `zin_west.txt:1182`; super 11 at `zin_super_events.txt:184`); `zin_west_throne_claimed` (global, :1197); `zin_west_parim_pledge` (global, :1207); `zin_west_evacuated` (global, :2212).
- Failure or skip: `zin_west_stranded` (country, `zin_west.txt:2215`).
- Grey Ford end: `zin_west_end_ford_war` calls the First Wars end (section 3); the flag `zin_west_grey_ford_war` is cleared at `zin_first_wars.txt:96`.
- Design limits: `zin_west_15_fired` (:3157) and `zin_west_keys_fired` (:3208) are one-shot.

### 10. The Lands of the Sun (Noon League, Lorien)

- Description: the Gala court, the Noon Council, and Lorien's fall. Sources: `docs/specs/04_mechanics/lands_of_the_sun.md`; `common/scripted_effects/zin_sun.txt`; `common/on_actions/zin_sun.txt`.
- Start: `common/on_actions/zin_sun.txt:3-8` sets global `zin_sun_started` (line 7) and runs `zin_sun_startup`.
- Milestones: `zin_sun_noon_council` (global, `zin_sun.txt:45`); `zin_sun_council_president` (country, :54); `zin_sun_warned_aenor` (country, :273); `zin_sun_noon_league` (global, :338); `zin_sun_foreign_hold` (global, :498); `zin_sun_concord_rallied` (global, :714).
- Terminal markers: `zin_lerion_dead` (global, `zin_sun.txt:451`, in `zin_sun_lorien_falls`), with super 16 `zin_se_done_lorien_falls` (`zin_super_events.txt:272`).
- Failure or skip: none found.
- Design limits: the monthly hook runs only for the runner (`zin_sun_is_runner`).

### 11. The Tritons (sea charter and bank accord)

- Description: the charter of the Tritons' islands and the banks accord. Sources: `docs/specs/02_lore/realm_roots/tritons_islands.md` (not read in full); `common/scripted_effects/zin_shared_tritons_islands.txt`.
- Start: global `zin_tritons_seas_init` (`zin_shared_tritons_islands.txt:6`).
- Milestones: charter founded, global `zin_tritons_charter_founded` (:89), with country `zin_tritons_charter_leader` (:90); chart house, country `zin_tritons_chart_house` (:60); corsair haven, country (:66); banks accord, global `zin_tritons_banks_accord` (:166); banks yielded, global (`events/zin_regional_nondondor.txt:20`); mediation accepted, country (`zin_shared_tritons_islands.txt:147`); with the crossing, country (:210); charter invited, country (`events/zin_regional_adel.txt:47`).
- Terminal markers: `zin_tritons_charter_founded`.
- Failure or skip: none found.
- Design limits: not traced beyond the flag setters.

### 12. The red necromancers and the Red Wake (Oxur)

- Description: the red robe and the Red Wake of Oxur. Sources: `docs/zin_red_necromancers.md`; `common/on_actions/zin_red_wake.txt`; `events/zin_red_wake.txt`; `common/decisions/zin_red_wake.txt`.
- Start: `on_startup` in `common/on_actions/zin_red_wake.txt:4-34` gives the robes (`add_equipment_to_stockpile`; Oxur 6 robes) and calls `zin_red_wake_start` for Oxur (line 34). The first Wake comes 275 days after start (`common/script_constants/zin_red_wake.txt`, `first_wake_days`).
- Start marker: the event `zin_red_wake.1` (`events/zin_red_wake.txt:5`); the Oxur focus sets the flag `zin_oxur_robing_opened` (`common/national_focus/zin_regional_oxur.txt:333`).
- Milestones: the Robing decision (`common/decisions/zin_red_wake.txt`, `zin_red_wake_robe_next`). The Kept Wake is a timed spirit (`zin_red_wake_kept_in_full`, 365 days), not a flag.
- Terminal markers: none; the chain stops when Oxur is gone (doc).
- Failure or skip: the lesser rite (`zin_red_wake_cannot_keep_wake` trigger; timed spirit `zin_red_wake_lesser_rite`, 365 days; report `zin_red_wake.3`).
- Design limits: the Wake is yearly (365 days); Robings are capped by a pool of six characters.

### 13. The Last Crowns (War of the Last Crowns)

- Description: the war for the crowns after the Golden King's death. Sources: `events/zin_lastwar.txt`; `common/scripted_effects/zin_world_tension.txt:525-545`; `common/scripted_effects/zin_lastwar_story.txt`; `common/scripted_triggers/zin_world_dates.txt`.
- Timing: `zin_world_check_last_crowns` (`zin_world_tension.txt:535`). Under the historical rule, the start is `zin_world_date_last_crowns` (`zin_world_dates.txt:4`; standard pace 1755.4.1, the `date > 1755.3.31` gate at line 9). Under the plausible rule, the start is the first of the meter at 65 after its date, a dark war, or the latest date (`zin_world_date_plausible_latest`, 1756.3.1 standard).
- Start marker: global `zin_war_of_last_crowns` (`zin_world_tension.txt:529`, in `zin_world_start_last_crowns`). The same effect fires super 5 (`zin_se_done_last_crowns`, `zin_super_events.txt:78`) and news `zin_world.20`.
- Milestones: `zin_lastwar_four_fronts` (global, `common/scripted_effects/zin_lastwar_story.txt:88`). The event ids `zin_lastwar.10` to `zin_lastwar.113` are in `events/zin_lastwar.txt` (lines 7 to 1077). The trigger that fires each lastwar event was not located.
- Terminal markers: no single "war ended" flag found. The endings (section 15) and the war's own wars in the save are the observable state.
- Failure or skip: none found.
- Design limits: the start is one-shot (`NOT = { has_global_flag = zin_war_of_last_crowns }`). `zin_path` checkpoint 11 reads it (`common/scripted_triggers/zin_path.txt:757-761`).

### 14. The historical path checkpoints (zin_path)

- Description: the historical-path tracker (file `events/zin_path.txt`; spec `docs/specs/03_gameplay/06_historical_path_and_ai.md`).
- Start: `zin_path.1` (`events/zin_path.txt:4`) is fired from the world runner on startup, one day later (`common/on_actions/zin_world.txt:20-23`, `event_target:zin_world_runner`).
- Start check: if a war runs or any story flag is already set (list at `events/zin_path.txt:17` to 40), it logs `zin_path_start_failed` (events/zin_path.txt:44) and sets `zin_path_stalled` (:45).
- Checkpoints (global, one per checkpoint): `zin_path_cp01_done` (`common/scripted_effects/zin_path.txt:32`) through `zin_path_cp27_done` (:370).
- Terminal markers: `zin_path_closed` (`common/scripted_effects/zin_path.txt:421`, `zin_path_close`).
- Design limits: each checkpoint is one-shot.

### 15. The endings (the Age's judgement)

- Description: exactly one ending per game. Sources: `events/zin_ending.txt`; `common/scripted_effects/zin_world_tension.txt` (`zin_world_reach_ending` from line 600; `zin_world_check_endings` at 681); `common/scripted_triggers/zin_world_dates.txt`; `common/scripted_triggers/zin_world_tension.txt` (judgement holds at 102 to 170).
- Once: global `zin_ending_reached` (`zin_world_tension.txt:617`). The ending number is `global.zin_world_ending` (variable, 1 to 9).

| Ending (value) | Ending flag (global) | Set at (zin_world_tension.txt) | Super event (zin_super_events.txt, done flag) | News |
| --- | --- | --- | --- | --- |
| 1 lost cause | zin_ending_lost_cause | 621 | super 18, zin_se_done_ending_lost_cause (:304) | zin_world.100 |
| 2 children of Volgan | zin_ending_children_of_volgan | 631 | super 19 (:322) | zin_world.101 |
| 3 ashen throne | zin_ending_ashen_throne | 637 | super 20 (:340) | zin_world.102 |
| 4 golden court | zin_ending_golden_court | 643 | super 21 (:358) | zin_world.103 |
| 5 western crown | zin_ending_western_crown | 649 | super 22 (:376) | zin_world.104 |
| 6 strait master | zin_ending_strait_master | 655 | super 23 (:394) | zin_world.105 |
| 7 eastern king | zin_ending_eastern_king | 661 | super 24 (:412) | zin_world.106 |
| 8 unfinished | zin_ending_unfinished | 667 | super 25 (:430) | zin_world.107 |
| 9 silent world | zin_ending_silent_world | 673 | none | zin_world.108 |

- Conditions in `zin_world_check_endings` (`zin_world_tension.txt:681`), evaluated in this order, the first match wins:
  - 1: `has_global_flag = zin_einar_crowned`. As coded, Einar's crowning yields ending 1, which the code comment calls "lost_cause". This is a surprising mapping and should be checked against the design.
  - 2: `zin_world_date_children` (standard 1756.3.1) and `zin_volgan_children_ready` (`common/scripted_triggers/zin_dominion.txt:297`).
  - 3: `zin_afrit_ashen_throne_ready` (`common/scripted_triggers/zin_afrit.txt:3`).
  - 9: `zin_waking_silent_world_ready` (see the Waking).
  - Judgement, once, when `zin_world_judgement_open` (`common/scripted_triggers/zin_world_tension.txt:102`) and the global `zin_world_judged` is absent: 4 if `zin_world_golden_court_holds` (:116); else 5 if `zin_world_western_crown_holds` (:133); else 6 if `zin_world_strait_master_holds` (:153); else 7 if `zin_world_eastern_king_holds` (:161). The judgement date is `zin_world_date_judgement` (standard 1762.1.1); the deferred flag `zin_world_judgement_deferred` is set after `zin_world_date_judgement_deferred` (standard 1764.1.1).
  - 8: `zin_world_date_unfinished` (standard 1770.1.1).
- Epilogue: `zin_ending_start_epilogue` runs after the ending (it fires the Chronicle, per the code comment).
- Limit: the ending runs once; later calls do nothing.

### 16. Goldoroth's dark king (side arc)

- Description: the dark king's conquest and his freeing by Einar and Glo. Sources: `docs/specs/02_lore/01_start_situation.md` section "Goldoroth's dark king"; `common/scripted_effects/zin_first_wars.txt:770-779`.
- Start: the Hearth-Iron start flag `zin_first_war_hearth_iron` (section 3).
- Milestone: `zin_goldoroth_freed` (global, `zin_first_wars.txt:776`). No caller exists yet (section 3).
- Country flags (`common/scripted_effects/zin_dark.txt`): `zin_goldoroth_temper_70` (:72), `zin_goldoroth_temper_90` (:84), `zin_goldoroth_unity_50` (:386), `zin_goldoroth_warking_volcano` (:434), `_iron` (:439), `_war` (:444), `_warrens` (:449), `zin_goldoroth_one_kingdom` (:536), `zin_goldoroth_kneeled` (:551), `zin_goldoroth_envoy_heard` (:1463). Heir flags `zin_goldoroth_heir_volcano`, `_iron`, `_war`, `_warrens` (`events/zin_goldoroth.txt:29, 48, 67, 86`) and `zin_goldoroth_no_masters` (:484).

### 17. The Deep (Deep Past, the Mothers and the doors)

- Description: the old barrows, the doors and the deep kingdom. Sources: `docs/specs/04_mechanics/deep_past.md` (tech dates at lines 105 to 109); `common/scripted_effects/zin_deep_past.txt`; `common/decisions/zin_deep_past.txt`; `events/zin_deep.txt` (2067 lines).
- Start: `common/on_actions/zin_deep_past.txt:3-66` sets `global.zin_deep_site_*` (eldest barrow, eldest cairn, tide chambers, mothers' mound shore, gate west) and the Nimlan banks states array.
- Milestones (global unless marked): `zin_deep_door_open` (`scripted_effects/zin_deep_past.txt:664`) and `zin_deep_door_ever_opened` (:665); `zin_deep_moot_formed` (:731); `zin_deep_hearth_found` (:788); `zin_deep_silence_kept` (:876); `zin_deep_square_relit` (:1158); `zin_deep_resealed` (:1297); `zin_deep_sea_sealed` (:1435); `zin_deep_tide_broken` (:1893); `zin_deep_oath_proven` (:1938); `zin_deep_treaty_closed` (:2037 and :2076); `zin_deep_kalioth_fallen` (:2223); `zin_deep_deep_awake` (:1577, in `zin_deep_wake`); `zin_deep_deep_king_chosen` (:349); `zin_deep_bridge_kingdom_formed` (`common/decisions/zin_deep_past.txt:1114`); `zin_deep_sun_crown_formed` (decisions :2752); `zin_deep_deep_crisis` (decisions :1856).
- Country markers: `zin_deep_oath_broken` (:1914), `zin_deep_deep_king` (:351), `zin_deep_diadem_worn` (:483), `zin_deep_ice_open` (:763), `zin_deep_low_country_open` (:953), `zin_deep_two_shores_open` (:976), `zin_deep_sea_doors_open` (:1011), `zin_deep_crisis_told` (:1519), `zin_deep_shafts_digging` (decisions :1207), `zin_deep_deep_reached` (:2290).
- Terminal markers: none single; `zin_deep_deep_awake` is the most terminal global.
- Failure or skip: `zin_deep_oath_broken` (country) is a failure marker; player-choice flags such as `zin_deep_resealed_by_me` and `zin_deep_melted_by_me` record the route taken.

### 18. Other arcs with flag families (not analysed in depth)

- Dark Lands (`zin_dark_*`, `common/scripted_effects/zin_dark.txt`): country flags such as `zin_dark_was_sworn`, `zin_dark_oath_sworn`, `zin_dark_refused_yoke`, `zin_dark_sea_master`, `zin_dark_south_silent`. Not traced to start and end.
- Elves (`zin_elves_*`): five MTTH events (spam index), plus `zin_elves_moot_open`, `zin_elves_wall_roads_closed`, `zin_elves_feud`. Not traced in full.
- Afrit (`zin_afrit_*`): global `zin_afrit_revealed` (`common/scripted_effects/zin_afrit.txt:1772`; `zin_world_reach_ending` reveals Afrit first when the Ashen Throne comes while the secret is kept), global `zin_afrit_dead` (:307), country `zin_afrit_death_told` and `zin_afrit_refused_east`. The Afrit spec was not read.
- Glo (`zin_glo_*`): `zin_glo_with_einar`, `zin_glo_dimmed`, `zin_glo_sealed`, and others. Not traced in full. Global `zin_horos_dead` is at `common/scripted_effects/zin_glo.txt:378`.
- Noris (`zin_noris_*`): country `zin_noris_accord_set` (`common/scripted_effects/zin_noris.txt:6`), `zin_noris_accord_high_seen` (:80), `zin_noris_watching_north` (`events/zin_noris.txt:441`).
- Lerendor (`zin_leren_*`): five MTTH events (spam index) and `zin_leren_withdrawal`, which the path start check reads. Not traced further.

### Super-event done flags (all)

Each flag is global, set once by the super event's effect in `common/scripted_effects/zin_super_events.txt`. The shown flags `zin_se_saw_<key>` are country flags on each player who saw the event. Super 1 is the console preview (`events/zin_super_events.txt`) and sets no done flag.

| Super event | Done flag (global) | Set at | Caller (file:line) |
| --- | --- | --- | --- |
| 2 Golden King dead | zin_se_done_golden_king_dead | :20 | aenor_court.txt:913; afrit.txt:2308 |
| 3 Deliverer crowned | zin_se_done_deliverer_crowned | :36 | afrit.txt:2233 |
| 4 Heir of Aen | zin_se_done_heir_of_aen | :54 | einar.txt:401 |
| 5 Last Crowns | zin_se_done_last_crowns | :78 | world_tension.txt:530 |
| 6 Western Crossing | zin_se_done_western_crossing | :96 | west.txt:1137 |
| 7 Black North marches | zin_se_done_black_north_marches | :114 | mistake.txt:612 |
| 8 Volgan marches | zin_se_done_volgan_marches | :132 | dominion.txt:683 |
| 9 Name of the Deliverer | zin_se_done_name_of_the_deliverer | :150 | afrit.txt:1773 |
| 10 King of the East | zin_se_done_king_of_the_east | :168 | afrit.txt:1356 |
| 11 Parim taken | zin_se_done_parim_taken | :184 | west.txt:1183 |
| 12 Heir returns | zin_se_done_heir_returns | :202 | einar.txt:843 |
| 13 Varner falls | zin_se_done_varner_falls | :220 | einar.txt:4602 |
| 14 Volgan broken | zin_se_done_volgan_broken | :236 | dominion.txt:914 |
| 15 Kusven forth | zin_se_done_kusven_forth | :254 | mistake.txt:695 |
| 16 Lorien falls | zin_se_done_lorien_falls | :272 | sun.txt:452 |
| 17 Afrit dead | zin_se_done_afrit_dead | :288 | afrit.txt:308 |
| 18 to 25 Endings | zin_se_done_ending_<name> | :304 to :430 | world_tension.txt:622 to 668 |
| 26 Nafeher falls | zin_se_done_nafeher_falls | :448 | dominion.txt:1043 |
| 27 Hall of Horos | zin_se_done_hall_of_horos | :466 | glo.txt:379 |
| 28 Mirolon falls | zin_se_done_mirolon_falls | :492 | dominion.txt:588 |
| 29 East crosses the rift | zin_se_done_east_crosses_the_rift | :518 | east.txt:1555 |
| 30 Black Compact | zin_se_done_black_compact | :544 | mistake_war.txt:151 |
| 31 The Cliff | zin_se_done_the_cliff | :560 | einar.txt:4893 |
| 32 Without the Heir | zin_se_done_without_the_heir | :576 | einar.txt:465 |

The caller column gives where the super event is called, not where the arc starts. Super 18 to 25 are the endings (section 15, where the caller lines are in `zin_world_tension.txt:622` to `:668`).

## Great powers and expected wars

### Expected great powers

- `docs/specs/02_lore/01_start_situation.md:97`: "Thirteen tier A powers, plus Dondor and Yeldenne for their story weight." The table at lines 99 to 115 has fifteen rows. The thirteen tier A powers are Aenor, Worshipdom, Lerendor, Volgan, Zol, Magical Forest, Gala Elves, Coldor, Noris, Stabilo, Gunwaith, Goldoroth and Mirolon. Dondor and Yeldenne are the two extra rows.
- `docs/specs/02_lore/02_characters.md:7` and `:62`: the rulers of "the 13 tier A powers" and "the great powers' courts (tier A)".
- `docs/lore/vault/06 - Politics/Great Powers and Relations.md` (a working design table; its header says it is "not fully fixed narrative canon"): the leading powers are Aenor (Parim), Zol (Umbravel, Šodolôrō, Furviatlon), Volgan (Nafeher), Lerendor (Lorvik), Coldor (Fandanar), Noris (Furvior), Stabilo (Postondoroth), Goldoroth (Cocanoor) and Dondor (Notbuton).

### Expected wars and winners

- The four first-day wars have no stated winner. `docs/specs/02_lore/01_start_situation.md:278` gives the course and the terms.
  - Hearth-Iron: "should run about three to five years (to 4A 1751 to 1753) unless Einar frees the King first." Terms come from month 24. No winner named.
  - Grey Ford: "the war-king's peace ends it in 4A 1750, about two years in." Ended by Einar's peace. No winner named.
  - Seven Wells: "peace on the wells in one to three years." No winner named.
  - Runaways: "Melkgard kneels or the oath is let stand in one and a half to four years." Two outcomes are named; no winner.
- Aenor: `docs/aenor_fall.md` (opening): the Golden King "is his vain, weak puppet who can hold on but never into a strong Aenor." The design expects Aenor to break, with the realms scattered by Aurevan's design.
- The succession: `docs/lore/vault/06 - Politics/Kingdoms Factions and Conflicts.md` (lines 18 to 22): "The victor is a possible game ending, not a settled historical outcome." Volgan's possible victory is Children of Volgan; Afrit's is the Ashen Throne.
- The West: `docs/specs/04_mechanics/western_crossing.md:38`: "a western crown holds Parim" is a play outcome, "proposed (play choices, not history)". Line 36 gives the proposed dates (crossing 4A 1755, Parim 4A 1756).
- Gunwaith (row in `docs/specs/02_lore/01_start_situation.md`): "The West will cross the sea together within seven years (E outcome, P timing)."
- Volgan (row in the same table): his aims are "to retake Mirolon, march north, and possess Glo". Mirolon's row says Volgan retakes Mirolon on the historical path.
- Einar's coronation: 4A 1760 on the historical path (`docs/specs/04_mechanics/einar_journey.md:32`, a proposed date).
- Zol's rising 4A 1755 and withdrawal 4A 1757 (`docs/specs/04_mechanics/zols_mistake.md:39`, proposed).

No winner statement was found in `docs/specs/owner_brief_20261121.md`, `docs/design/overhaul.md` or `docs/specs/owner_answers_20261121.md` (keyword sweep for win, winner, victor, outcome and great power).

## Gaps and uncertainty

- The trigger that fires each `zin_lastwar.*` event was not located. The start marker is known (global `zin_war_of_last_crowns`).
- The Tritons, Deep, Sun, Dark, Elves, Afrit and Glo arcs are listed from flag setters. Their start and end logic was not read in full.
- The Waking's beast-night rest flag was not located.
- The Einar stage table is the spec's (`docs/specs/04_mechanics/einar_journey.md`); the code triggers were checked for the stage numbers. Stage 4, 6 and 9 end markers come from the spec table and the code, not from one named flag.
- `zin_fall_crowned` and `zin_long_ice_sung_home` appear in the flag list, but their setters were not located.
- Some line citations for nested blocks are approximate (the start check's OR list in `events/zin_path.txt`). Setter lines are exact to the tool output.
- Historical dates for the stories are mostly "proposed" in their own spec tables, not "owner-fixed". Treat them as design targets.
- World-date gates are standard-pace. A story pace outside 0.9 to 1.25 moves the Last Crowns, children, judgement and unfinished dates.
- The MTTH-only list (19 events) came from a regex-based brace parser, not the game's own script validator. Check the 19 by hand before using them as the spam list.

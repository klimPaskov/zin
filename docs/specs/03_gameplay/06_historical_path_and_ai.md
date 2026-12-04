# Historical path and AI

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026. **Priority:** 3. **Phase:** 3 (frame), 5 (full chain).

**Amendment A1, proposed 27 November 2026:** the Golden King dies in 4A 1755 (owner K143), the start keeps the four first-day wars (answer 26), and Kusven, not Zol, comes forth at CP 23 (canon of 24 October 2026). It replaces rows 01, 05, 06 and 23 of the checkpoint table and the order of the lore basis; see the section "Amendment A1" at the end. The lead accepted the K143 dates on 27 November, and A1 is applied in the data on 28 November (`docs/design/alternate_history.json`, `path_checkpoints.json`, `mech_aenor.json`, `mech_afrit.json`, CP 01 and CP 06's names in `historical_path.mjs`); the rows below keep their old text and are superseded by the section "Amendment A1".

## Purpose

The established story of the end of the Fourth Age must be able to play out from 1 Thaw 4A 1748 to Einar's coronation in 4A 1760 with no player, and every step must still be something a player can change. Each mechanic spec already owns its own moments, dates and catch-ups. This spec puts them in one timed sequence of **checkpoints**, defines what the game rule `zin_rule_historical_path` means for the AI, tracks how far a game has left history, and sets the fail-safes that keep the story from stalling.

The checkpoints use the story flags of the [shared contract](../04_mechanics/00_shared_contract.md) and the flags the mechanic specs define. Owners keep their events; this spec owns the order, the windows, the AI policy, the checkpoint states and the watchdog.

## Lore basis

**Established** (*Fourth Age Canon Register*, *The Fourth Age of Aoaz*, owner 18 October 2026): the order of events. At the start the Golden King reigns, Einar has not appeared, Afrit is unrevealed and the world seems at peace. Then: Einar wakes in the Cold Lands, is helped by tribes and West Lands travellers, does deeds, briefly serves as a western king and makes peace; Afrit murders the Golden King and takes the throne openly; Einar's crossing fails and he reaches the Islands of the South, then Lerion, who names him; Afrit ambushes his crew, reaches Horos first, wounds him mortally and is wounded by Einar; Horos gives Glo and his sword to Einar; Einar warns Aenor and is not believed; the West crosses and takes the capital, the North leaves the old alliance, the East threatens the Magical Lands, Volgan retakes Mirolon and marches, Zol's dead rise; Afrit abandons Aenor and becomes King of the East; Einar returns on a dragon with Varner and Golbran; Varner dies; Volgan casts Einar down and the New Gods restore him; Einar destroys Volgan's body; Kusven comes forth, breaks the sword and is forced back as Lerion dies; Afrit returns, casts Einar from a cliff and claims all Aoaz; in the palace Luisa and Golbran help strip his artifacts, Einar kills him, Golbran dies; Einar is crowned.

**Proposed** (*Fourth Age Chronology*): every date, from the start on 1 Thaw 4A 1748 to the coronation in 4A 1760; the Truce of the Grey Ford; Chancellor Merovan; the western episodes; Luisa's earlier protection of Einar.

**Proposed in this spec:** the checkpoint list and windows, the checkpoint states and divergence, the watchdog, the meaning of each rule option for the AI.

**Decisions applied** ([INTEGRATION_DECISIONS.md](../INTEGRATION_DECISIONS.md)): D3 (the world learns the name Afrit at his flight east, historically 4A 1756, or earlier only when a player exposes the plot), D8 (*Pacify the Bloody Forest* has AI weight 0 before the Golden King's death), N4 (`zin_rule_golden_king_death`), N12 (one exposure flag, `zin_golden_king_plot_exposed`), N15 (the King dies only when the Council and Aenor's clock both allow), V3 (the sandbox runs to 4A 1800), V4 and R2 (every fixed date reads `zin_story_pace`), R1 (per-power rules start with `DEFAULT`), R6 (an actor's owning spec sets its timing and AI weights), E2 (timeouts take the first option), S2 (the Host of Einar is Selen on the historical path).

## Design

### The game rule

`zin_rule_historical_path` is defined in the foundation's rules file ([00_foundation/05_defines_and_rules.md](../00_foundation/05_defines_and_rules.md)) with the options below; scripts read it through the foundation's triggers `zin_rules_is_historical` and `zin_rules_is_free` (PLAUSIBLE is neither). A per-power rule set to `DEFAULT` follows it; any other option forces that branch for the AI. Rules never act on a player's country.

| Option | Default | AI behaviour | What the path forces |
| --- | --- | --- | --- |
| `HISTORICAL` | yes | AI takes the historical choice every time, inside the chronology's windows | The owners' catch-ups (each spec lists its own) and this spec's War of the Last Crowns date |
| `PLAUSIBLE` | | AI weights favour history (historical option weight ×3) but other routes stay possible. Once `zin_path_divergence` ≥ 50, the favour drops to ×1.5 | The War of the Last Crowns by 1 Thaw 4A 1756 at the latest; owners' catch-ups only where they say so |
| `FREE` | | AI weighs every choice by its own situation | Nothing. Checkpoints still resolve (diverged or skipped) by their deadlines |

Story events outside any country's choice (Einar's waking and journey floors, the Council's plot clock) run under every option unless their own rule changes them (`zin_rule_einar_waking`, `zin_rule_golden_king_death` (N4) and the rest).

**Story pace.** `zin_rule_story_pace` (foundation) stretches dates by `zin_story_pace` (1.0, 1.5 or 0.75): a checkpoint date *d* becomes start + (*d* − start) × pace. The builder writes the three shifted date sets into the checkpoint triggers and the tick uses the set that matches the rule. Every owner spec's fixed floor date (Einar's stages, Zol's forced rising, Afrit's flight, the Aenor clock) reads the same pace (V4): owners take their shifted dates from the one helper `paceDate()` in `tools/content/lib/story_dates.mjs` (new), which this spec's module also uses.

### Checkpoint states

Each checkpoint has a global variable `zin_path_cpNN`:

| Value | State | Meaning |
| ---: | --- | --- |
| 0 | pending | Not yet resolved |
| 1 | historical | Happened as in the chronicle |
| 2 | diverged | Happened another way, or a deadline passed without it |
| 3 | skipped | Can no longer happen (an actor is gone or a precondition is impossible) |

`zin_path_divergence` (0–100) rises by the checkpoint's weight × 10 when it diverges and × 5 when it is skipped. The Chronicle of the Age reads the states (its lines `zin_loc_chronicle_cp<NN>` belong to the [endings spec](../06_events/04_endings.md)).

**The rule against deadlock:** a checkpoint waits only for its predecessors to be **resolved** (1, 2 or 3), never for them to be historical, and every checkpoint has a latest date after which it resolves.

### The checkpoints

Dates are engine dates at the standard pace (month 2 is Ironfrost, 3 Thaw, 4 Rainwake, 5 Sowing, 6 Highsun, 7 Goldfield, 9 Fallowing, 10 Emberleaf, 11 Mistfall). "Historical when" is what makes the state 1; "Diverged when" makes it 2; "Skipped when" makes it 3. The latest date is when a still-pending checkpoint is marked diverged.

| CP | Moment | Owner | Historical when | Target | Latest | Diverged when | Skipped when | Weight |
| ---: | --- | --- | --- | --- | --- | --- | --- | ---: |
| 01 | The seeming peace | world | Only the four designed first-day wars run, with their sides (answer 26); no great war exists; no story flag set | 1748.3.1 | — | — | — | 0 |
| 02 | Einar wakes | [Einar's journey](../04_mechanics/einar_journey.md) | `zin_einar_awake` (stage 1) | 1749.2.1 | 1752.1.1 | woken under `zin_rule_einar_waking` EARLY or LATE | — | 2 |
| 03 | The Grey Ford truce breaks | [Western Crossing](../04_mechanics/western_crossing.md) | `zin_west_truce_broken` | 1750.4.1 | 1750.10.1 | `zin_west_truce_permanent`, or still unbroken | Gunwyn or Girdon gone | 1 |
| 04 | Einar, war-king of the West, makes peace | Einar's journey, West | `zin_einar_war_king` (stage 3) | 1750.8.1 | 1751.3.1 | named by another confederation, or the fallback | `zin_einar_lost` | 2 |
| 05 | The Golden King dies | [Aenor](../04_mechanics/aenor_court_and_succession.md), [Afrit](../04_mechanics/afrit_hidden_council.md) | `zin_golden_king_dead` after `zin_afrit_regicide_ready` and Aenor's clock (N15) | 1750.11.10 | 1753.1.1 | `zin_golden_king_plot_exposed` (N12), `zin_golden_king_survives`, or the King alive at the latest date | — | 5 |
| 06 | Aurevan is crowned | Afrit, Aenor | `zin_aurevan_crowned` | 05 + 14 days | 05 + 90 days | `zin_afrit_kingdom_behind_throne`, or another camp rules | 05 diverged | 5 |
| 07 | The storm; the Islands of the South | Einar's journey | stage 4 | 1751.3.1 | 1752.3.1 | — | `zin_einar_lost` | 1 |
| 08 | Lerion names Einar | Einar's journey | `zin_einar_named` (stage 5) | 1752.1.15 | 1753.1.1 | named by another route of the journey spec | Gala Elves gone or `zin_lerion_dead` | 3 |
| 09 | Yeldenne: the ambush, Horos dies, Glo to Einar | [Yeldenne and Glo](../04_mechanics/yeldenne_and_glo.md), Afrit, Einar's journey | `zin_horos_dead`, `zin_glo_with_einar` and `zin_afrit_wounded` (hall case A) | 1753.7.1 | 1754.6.1 | any other hall case (B1, B2, C, D), or Horos alive at the latest date | Mp'E already lost with Glo sealed or dimmed before the heir sails | 5 |
| 10 | Einar warns Aenor and is denounced | Einar's journey, Aenor | `zin_aenor_einar_denounced` | 1754.5.1 | 1755.3.1 | the Aenor realm heeds him | `zin_einar_lost` | 3 |
| 11 | The War of the Last Crowns | world ([05_world_tension_and_endings.md](05_world_tension_and_endings.md)) | `zin_war_of_last_crowns` on the HISTORICAL date | 1755.4.1 | 1756.3.1 | set on another date or by a dark war | — | 5 |
| 12 | Lerendor leaves the treaty | [Lerendor](../04_mechanics/lerendor_narrow_strait.md) | `zin_leren_withdrawal` within 60 days of 11 | 11 + 30 | 11 + 180 | `zin_leren_treaty_honoured`, `zin_leren_strait_supremacy`, or still in force | Lerendor or Aenor gone | 3 |
| 13 | The Western Crossing | West | `zin_western_crossing` within 60 days of 11 | 11 + 45 | 11 + 365 | the divided or relief route, or no crossing | — | 4 |
| 14 | The eastern invasion | [Eastern kings](../04_mechanics/eastern_kings.md) | `zin_eastern_invasion` within 90 days of 11 | 11 + 60 | 11 + 365 | no coalition forms | — | 3 |
| 15 | Volgan retakes Mirolon and marches | [Volgan](../04_mechanics/volgan_southern_dominion.md) | `zin_mirolon_fallen` then `zin_volgan_marches` | 1755.11.1 | 1756.9.1 | Mirolon holds at the latest date | Volgan gone | 5 |
| 16 | Zol's dead rise | [Umbravel](../04_mechanics/zols_mistake.md) | `zin_zol_rising` | 1755.7.1 | 1756.3.1 | risen on another date, or not by the latest date | `zin_zol_presence_lapsed` | 4 |
| 17 | Afrit abandons Aenor; King of the East; the name is known | Afrit, eastern kings | `zin_afrit_abandoned_aenor`, `zin_afrit_king_of_east`, `zin_afrit_revealed` | 1756.3.1 | 1757.3.1 | `zin_afrit_stand_in_parim`, or no eastern throne | 06 skipped and no Afrit realm | 4 |
| 18 | Western armies take Parim | West | `zin_west_parim_taken` | 1756.6.1 | 1757.3.1 | not taken (battle result; never forced) | 13 diverged | 2 |
| 19 | Einar returns on a dragon with Varner and Golbran | Einar's journey, magic | `zin_einar_returned` with the war running | 1757.3.1 | 1758.6.1 | the quiet return (no war) | `zin_einar_lost` | 5 |
| 20 | Varner's wards; Varner dies | Einar's journey, [magic](04_magic_and_world_systems.md) | `zin_varner_dead` | 1757.6.1 | 1758.3.1 | — | Zol never at war with Einar's host | 3 |
| 21 | Volgan casts Einar down; the New Gods restore him | Einar's journey, magic, Volgan | `zin_einar_restored` | 1757.7.1 | 1758.3.1 | — | Volgan's body already destroyed or Volgan gone; or no Glo (`zin_einar_lost`) | 4 |
| 22 | Volgan's manifested body is destroyed | Volgan | `zin_volgan_body_destroyed` | 1757.8.1 | 1758.6.1 | not achieved (battle result) | Volgan gone | 5 |
| 23 | Kusven, Zol's most loyal servant, comes forth and is forced back; Lerion dies | Umbravel | `zin_kusven_forth`, `zin_kusven_withdrawn`, `zin_lerion_dead` | 22 + 7 days | 1758.9.1 | withdrawn without Lerion's death, or come forth but not withdrawn at the latest date | 16 skipped and Kusven never came forth | 5 |
| 24 | Afrit returns and casts Einar from the cliff | Afrit, Einar's journey | `zin_afrit_returned`, `zin_einar_cast_down`, `zin_afrit_claims_aoaz` | 1758.3.1 | 1759.3.1 | any of the three missing at the latest date | `zin_afrit_dead` earlier, or no Afrit realm | 4 |
| 25 | The palace: the artifacts stripped, Afrit and Golbran die | Einar's journey, Afrit | `zin_afrit_dead`, `zin_golbran_dead`, `zin_afrit_artifacts` = 0 | 1759.3.1 | 1760.3.1 | `zin_afrit_palace_held` | `zin_einar_lost` | 5 |
| 26 | Einar is crowned | Aenor | `zin_einar_crowned` (then the Golden Cause ending) | 1760.3.1 | 1761.3.1 | — | 25 not historical and Einar cannot be crowned | 5 |

The two contract flags without a clear single setter are now placed: `zin_war_of_last_crowns` is set by world systems (CP 11); `zin_eastern_invasion` by the eastern kings spec (CP 14).

### What the fail-safes may and may not do

- **May force** (under the options above): story events of the world or of AI countries; declarations of war by AI under HISTORICAL, made by the owner's event with `create_wargoal` and `declare_war_on`; the War of the Last Crowns flag.
- **May never force:** a battle result, a state's control, a capitulation, or any choice a human makes for their own country. Every event carries `timeout_days = 30`, and a timed-out event takes its **first** option (decision E2). A human-facing event that decides a checkpoint therefore puts the non-committal option first and the historical option second, so a timeout never accepts history for the player; the checkpoint then resolves by its own diverged or latest-date rule.
- **Never early:** no fail-safe reveals Afrit before checkpoint 17 (his flight east, target 1756.3.1; D3), shows Einar before checkpoint 02, or starts a great war before checkpoint 11. Only a player's exposure of the plot reveals Afrit earlier. The Grey Ford feud (CP 03) is a border war (`start_border_war`) between Gunwyn and Girdon, so no major takes part.

### The path tick

Runs monthly from the world tick, after the ending checks:

1. For each pending checkpoint whose predecessors are resolved:
   - if its skip condition holds, resolve it as skipped;
   - if its historical condition holds, resolve it as historical;
   - if its diverged condition holds, or the date passes its latest date, resolve it as diverged.
2. **Watchdog.** Every checkpoint must be resolved by its latest date + 30 days. If one is not (a predecessor stuck, a missing owner hook), it is resolved as skipped, `log = "ZIN path: checkpoint NN stalled"` is written, and the global flag `zin_path_stalled` is set. Acceptance runs fail on this flag.
3. After each resolution, add the checkpoint's weight to `zin_path_divergence` as above.

The tick never runs an owner's event itself. Owners fire their moments; the tick only records and resolves. The War of the Last Crowns (CP 11) is fired by the world tick of the tension spec.

### How the AI follows or diverges

- **Focus trees.** Every major tree marks its historical branch. Historical focuses carry `ai.modifiers` `{ "factor": 10, "if": [ { "check": "zin_rules_is_historical" } ] }`; alternative branches `{ "factor": 0, … }` under HISTORICAL. Under PLAUSIBLE the factors are 3 and 1 (1.5 and 1 once `zin_path_divergence` ≥ 50). Under FREE no path factor applies.
- **Events.** Every choice that matters to the path marks its historical option (`hist`); for human-facing checkpoint events it is the second option (E2). `ai_chance` follows the mark, not the position: historical option / the others, HISTORICAL 100/0; PLAUSIBLE 75/25, then 60/40 once divergence ≥ 50; FREE uses the owner's situational weights.
- **Situational weights** are each owner's (for example Lerendor's standing, the West's resolve, the East's footholds, Volgan's strength, Zol's power). This spec requires every owner to list them so FREE play is predictable. Where an owner and this spec give an actor different timing or weights, the owner wins (R6): for example the Western route's AI weights are the Western Crossing spec's, and Afrit's voyage north and his 180-day restart after a failed palace attempt are the Afrit spec's.
- **AI strategy plans.** `common/ai_strategy_plans/zin_<tree>_historical.txt` for each tier A country, enabled by `zin_rules_is_historical`, listing focus order, laws and research weights; a `zin_<tree>_plausible.txt` variant enabled under PLAUSIBLE, for every tier A tree including the Worshipdom and Coldor (owner answer Q-95, K59: they lean to history like the others; their events still read the free branch for their situational weights, and their historical options weigh x3 under PLAUSIBLE through `zin_rules_ai_plausible_<power>`).
- **War direction.** When a war checkpoint fires, its owner's event adds AI strategies with `add_ai_strategy`. The table lists the owners' values (R6); an owner may extend them, and where an owner's spec changes a value, the owner's value is used:

| CP | Who | Strategy |
| --- | --- | --- |
| 03 | Gunwyn, Girdon | border war only; no `conquer` |
| 13 | The Western Crossing faction | every member `invade` the foe 200 and `conquer` the foe 150; the leader `area_priority` `zin_area_middle_lands` 100 (Western Crossing spec) |
| 14 | The eastern coalition | `conquer` the Magical Lands realms on the rift 80 (eastern kings spec) |
| 15 | Volgan | `conquer` Mirolon 150; after `zin_volgan_marches`, `conquer` 200 and `front_unit_request` 50 on the Parim holder and on Herez (Volgan spec) |
| 16 | Zol | `conquer` Aenor 200, `antagonize` and `invade` Aenor, `area_priority` `zin_area_middle_lands`; avoids potent-magic armies (Zol spec) |
| 19–26 | Einar's host and the Golden Cause | `area_priority` and `front_unit_request` against Zol, then Volgan, then Afrit's realm |
| 24 | Afrit's realm | `conquer` the controller of Parim 150 |

- **Peace.** Wars started by the path end through the engine's peace conferences or the owners' scripted peaces (the West's "Terms on the Shore", Zol's withdrawal, the Steward's peace with Mirolon). This spec adds one rule: after `zin_afrit_dead`, every AI country still at war only because of Afrit's realm accepts white peace.

### The player in the path

- A player's country is never driven by the fail-safes. Its choices resolve checkpoints as historical or diverged.
- World moments (Einar's waking, the journey's floors, the Council's plot) still happen around the player, who can change them through mechanics: an Aenor player can expose the plot; a Yeldenne player can raise the wards; a Gala player can turn Einar away; a Lerendor player can honour the treaty.
- After a divergence the next checkpoints use their "diverged" and "skipped" columns; the owners' alternative routes take over.

## Implementation

### What is in the game today (commit `ca01fa3`)

The vanilla removal module already replaced the AI folders this spec owns and keeps them non-empty with stubs: `common/ai_strategy/zin_interim_ai_strategy.txt`, `common/ai_strategy_plans/zin_interim_plan.txt`, `common/ai_focuses/zin_ai_focuses.txt`, `common/ai_faction_theaters/zin_theaters.txt` (one theater per Aoaz region), `common/ai_areas` (Aoaz areas from the politics step) and `common/mtth/zin_mtth.txt` (`zin_story_mean_time`, base 365). No checkpoint, plan or strategy of this spec exists yet.

### Builder module and data

A new content-builder module, `tools/content/modules/historical_path.mjs`, writes every file below and removes the interim AI stubs it supersedes (check C4). It runs after every owner module, because its build checks read their flags.

| Path | Kind | Content |
| --- | --- | --- |
| `tools/content/data/path_checkpoints.json` (new) | builder data | The checkpoint table: id, owner spec, flags for historical, diverged and skipped, target and latest dates, weight, predecessors |
| `tools/content/lib/story_dates.mjs` (new) | builder library | `paceDate(date, pace)`: the shifted engine date for each `zin_story_pace` (1.0, 1.5, 0.75); used by this module and by every owner module with floor dates |
| `common/scripted_triggers/zin_path.txt` | generated | `zin_path_cpNN_historical`, `zin_path_cpNN_diverged`, `zin_path_cpNN_skipped`, `zin_path_cpNN_due` (one date set per pace, chosen by `check_variable = { zin_story_pace = … }`) |
| `common/scripted_effects/zin_path.txt` | generated | `zin_path_tick`, `zin_path_resolve` (args `cp`, `state`) |
| `events/zin_path.txt` | generated | Namespace `zin_path`: `zin_path.1` hidden startup check (no war, no story flag, `zin_einar` unrecruited; writes a `log` line and sets `zin_path_stalled` on failure) |
| `common/ai_strategy_plans/zin_<tree>_historical.txt`, `zin_<tree>_plausible.txt` | generated | AI plans for each tier A country (`<tree>` from [tiers and coverage](../05_focus_trees/01_tiers_and_coverage.md)): `ai_national_focuses`, `focus_factors` and `research` weights, enabled by `zin_rules_is_historical` or PLAUSIBLE |
| `common/ai_strategy/zin_path.txt` | generated | Standing strategies enabled by the war checkpoints' flags |
| `common/mtth/zin_mtth.txt` | generated | `zin_story_mean_time` scaled by `zin_story_pace` (one entry per pace) |
| `localisation/english/zin_path_l_english.yml` | generated | Checkpoint names for logs and tooltips. The Chronicle lines for each checkpoint and state (`zin_loc_chronicle_cp<NN>`) are written by the endings spec's module into `zin_ending_l_english.yml` and `common/scripted_localisation/zin_ending.txt`; this module writes none |

The interim tree's AI weights and the major trees' `ai.modifiers` are written by the focus compiler ([00_format_and_compiler.md](../05_focus_trees/00_format_and_compiler.md)) from each tree's data; this spec only fixes the factors below.

### Variables and flags

| Name | Kind | Meaning |
| --- | --- | --- |
| `zin_path_cp01` … `zin_path_cp26` | global variables, 0–3 | Checkpoint states |
| `zin_path_divergence` | global variable, 0–100 | How far the world has left history |
| `zin_path_stalled` | global flag | The watchdog had to skip a checkpoint (test failure marker) |

### Build checks

1. Every flag named in the checkpoint table is defined in the contract or in the owner spec named; none is a retired name of the contract register (for example the old exposure flag, N12).
2. Every checkpoint has a latest date and a skip condition, except 01 and 11, which cannot be skipped.
3. No checkpoint's latest date is before a predecessor's target date.

## AI

The whole spec is AI policy. In short:

- Under HISTORICAL, a 12-year observer run reaches checkpoint 26 and the Golden Cause ending.
- Under PLAUSIBLE, the AI leans to history until the world has clearly drifted, then plays its situation.
- Under FREE, the AI never favours history; the world systems and the endings still work.
- No AI strategy targets a country before the checkpoint that justifies it; tier 1 of the Gathering Dark keeps `prepare_for_war` negative.

## Acceptance

1. **Observer, HISTORICAL, 3 seeds**, 1 Thaw 4A 1748 to 1 Deepwinter 4A 1761: every checkpoint resolves; 02, 05, 06, 08, 09, 11, 16, 17, 19, 25 and 26 are historical in every seed; `zin_ending_lost_cause` is set; `zin_path_stalled` is never set; the contract flags appear in the contract's historical order.
2. **Observer, FREE, 3 seeds:** every checkpoint resolves by its latest date + 30 days; `zin_path_stalled` is never set; an ending or `zin_ending_unfinished` is reached by 4A 1770.
3. **Start check:** on 1 Thaw 4A 1748 no war exists but the four wars of the first day (`docs/first_day_wars.md`; a realm outside their sides at war fails the check), `zin_einar` is recruited by nobody, no contract story flag is set, and no reachable text names Afrit.
4. **No early great war:** under any option, no war with a major on each side exists before `zin_war_of_last_crowns` unless a cause of the diplomacy spec was used.
5. **Player protection:** as Lerendor under HISTORICAL, honouring the treaty leaves `zin_leren_withdrawal` unset, marks CP 12 diverged, and the war still begins.
6. **Skip test:** annexing Yeldenne by console in 4A 1750 resolves CP 09 as diverged or skipped (per the hall rules), and checkpoints 10 to 26 still resolve.
7. **Lost heir test:** setting `zin_einar_lost` by console in 4A 1756 skips 19, 21 and 25 (and 26 resolves diverged); the endings spec reaches another ending or the fallback; no stall.
8. **Pace test:** under `zin_rule_story_pace` SLOW, CP 11 resolves historical on the shifted date (1 Rainwake 4A 1755 moved by half the days since the start).
9. **The name stays hidden:** in the HISTORICAL observer runs, `zin_afrit_revealed` is first set on or after the day CP 17 resolves, never earlier.
10. **Build checks** 1–3 below pass, and every owner module's floor dates come from `paceDate()` (builder test).
11. **Timeouts:** every event of a checkpoint owner sets `timeout_days = 30`; in a scenario where a human Lerendor lets `zin_leren.20` time out, the first (non-committal) option is taken, `zin_leren_withdrawal` is not set by the timeout, and CP 12 resolves by its own rule; `zin_path_l_english.yml` holds no `zin_loc_chronicle_cp` key (builder test).

Observer, scenario and console tests run in the isolated Linux run with the clock unpaused (at least one in-game year from phase 3 on). The Windows game is never launched.

## Amendment A1: the Golden King dies in 4A 1755 (proposed)

**Status:** proposed 27 November 2026 by the long-run lane, at the lead's request. Implementation waits for the lead's acceptance.

**Basis:** owner decision K143 (14 November 2026, [INTEGRATION_DECISIONS.md](../INTEGRATION_DECISIONS.md)): "not fixed, but historically yes, he would die in 1755". On the historical path Aurevan has him killed in 1755, when he proclaims the Kingdom of Light; other paths may keep him alive or kill him at another time. The 1750 murder, and Aurevan crowned King of Aenor in 1750, leave the canon. The vault agrees: the Golden King page ("Historically he dies in 4A 1755") and the *Fourth Age Chronology*, row 4A 1755: the King dies, the Council and the temples proclaim Aurevan, and then the War of the Last Crowns begins.

### What the implementation already follows

The design data and the path module took K143 on before this spec did:

- **CP 05:** `tools/content/data/path_checkpoints.json` (generated from `docs/design/alternate_history.json`) holds the target 1755.4.15 and the latest date 1756.3.1. It has no predecessor.
- **CP 06:** "The Kingdom of Light is proclaimed" (beats B08 to B10). It sets `zin_kingdom_of_light` and comes at CP 05 + 14 to 90 days.
- **B09:** says the 1750 crowning left the canon.

What remains stale is this spec's table and lore basis, plus three spots in the design and the module:

- **B07's trigger text:** it still names the target 1750.11.10.
- **B02's fallback:** it still readies the plot by Irumas 4A 1750.
- **CP 06's name in `historical_path.mjs`:** "The Deliverer is crowned".

### The order, reconciled

Both the chronology and K143 put the death first, then the proclamation, then the war. Today's data puts the war first: CP 11 targets 1755.4.1, and CP 05 targets 1755.4.15 (its HISTORICAL death rule, B07, at 2617 + 0 to 20 days from the start, falls on 1755.5.2 to 1755.5.22 at the standard pace). The amendment moves the death and the proclamation ahead of the war, without new predecessors, so the rule against deadlock still holds for paths where the King survives.

| CP | Moment | Target | Latest | Change |
| ---: | --- | --- | --- | --- |
| 10 | Einar warns Aenor and is denounced | 1754.5.1 | 1755.3.1 | The text changes: Einar warns that the Deliverer is a demon and the King is in danger, and the court of the living King denounces him. Luisa protects him |
| 05 | The Golden King dies | 1755.3.1 | 1756.3.1 | Moved before the war. The HISTORICAL death rule falls on 1755.3.2 to 1755.3.11: the clock starts at 2520 + 0 to 10 days × pace (instead of 2617 + 0 to 20), drains by 30 at each monthly tick, and the death is scheduled at the 1755.3.1 tick; the death floor moves from 1755.4.1 to 1755.2.15 (`mech_aenor.json`). N15 still holds: the regicide plot must be ready, and so must Aenor's clock. B02's fallback readies the plot by 1755.1.1 instead of 1750 |
| 06 | The Kingdom of Light is proclaimed | 05 + 14 days | 05 + 90 days | Renamed from "Aurevan is crowned". Historical when `zin_kingdom_of_light`. Diverged when `zin_afrit_kingdom_behind_throne` or the regency endures. Skipped when 05 is skipped or the King survives (already so in the module) |
| 11 | The War of the Last Crowns | 1755.4.1 | 1756.3.1 | Unchanged. It now follows the proclamation (about 1755.3.25 at the latest on the historical path), as the chronology orders it |
| 17 | Afrit abandons Aenor; King of the East; the name is known | 1756.3.1 | 1757.3.1 | Unchanged. Its predecessor is 06, the reveal stays at the flight (D3), and so no text names Afrit before 1756 |

Unchanged:

- **D8:** *Pacify the Bloody Forest* keeps AI weight 0 until the King's death, which now holds to 1755.
- **N12:** the single exposure flag.
- **N15:** both conditions for the death.
- **E2:** timeouts take the first option.
- **The "never early" rules.**

### The lore basis order, amended

The established sequence in "Lore basis" reads, after this amendment:

1. Einar wakes; tribes and West Lands travellers help him; his deeds; western war-king; the peace.
2. Einar's crossing fails, and he reaches the Islands of the South, then Lerion, who names him.
3. Afrit ambushes his crew at Horos, wounds him mortally and is wounded by Einar.
4. Horos gives Glo and his sword to Einar.
5. Einar warns Aenor and is not believed.
6. **Afrit has the Golden King killed and takes the throne openly as Aurevan, proclaiming the Kingdom of Light (4A 1755, K143).**
7. The West crosses; the North leaves the old alliance; the East threatens the Magical Lands; Volgan retakes Mirolon; Zol's dead rise.
8. Afrit abandons Aenor and becomes King of the East.
9. From there on, the sequence is as before.

The proposed chronology dates move with it: the King's death is in 4A 1755, not 1750.

### Two further corrections (from the lore lane's review)

**CP 01, the start (applied 28 November 2026).** The table row ("No war exists") contradicts owner answer 26: the four wars of the first day run at load and override the earlier ruling that no country is at war at the start. The wars are Goldoroth against Dondor, Gunwyn against Girdon, Noris against Stabilo, and Coldor against Melkgard (`docs/first_day_wars.md`).

The row reads:

- **Moment:** the seeming peace.
- **Historical when:** only the four designed first-day wars run, with their sides; no great war exists; no story flag is set.

The module already resolves CP 01 so: it is historical unless the start check fails (`zin_path_start_failed`, way B01.D2). Acceptance 3 already says the same. The lore basis's "the world seems at peace" stands: the four wars are border and regional quarrels, not a war of the great powers.

**CP 23, the servant, not Zol (applied 28 November 2026).** The table row once read "Kusven comes forth and is forced back; Lerion dies" with `zin_kusven_forth`, against canon. The *Fourth Age Canon Register* (corrected 24 October 2026) and the vault's Kusven page give it to Zol's most loyal servant, the Great Spirit Kusven:

- Kusven appears and overwhelms Einar.
- The shard of the sword wounds it.
- Lerion and other great beings sacrifice themselves.
- The servant withdraws.

**Zol himself does not appear in the war.** The table row now reads as below (the lead's correction of `docs/world/realms/questions.md`, item 1).

The row now reads:

- **Moment:** Kusven, Zol's most loyal servant, comes forth and is forced back; Lerion dies.
- **Historical when:** `zin_kusven_forth`, `zin_kusven_withdrawn` and `zin_lerion_dead`, as the module already has them, along with `zin_horos_sword_broken` and `zin_kusven_wounded`.
- **Diverged when:** withdrawn without Lerion's death, or come forth but not withdrawn at the latest date.
- **Skipped when:** 16 skipped and Kusven never came forth.

The lore basis's "Kusven comes forth, breaks the sword and is forced back as Lerion dies" reads instead: "Kusven, Zol's most loyal servant, comes forth, breaks the sword and is wounded by its shard, and withdraws as Lerion and other great beings give their lives; Zol himself does not appear." The spec's acceptance and AI table take the same names wherever they say Kusven comes forth.

### Left for the owner

These are the owner's canon texts, not this spec's to change; the lead takes them to him. I report them and do not edit them:

- **The vault's *The Fourth Age of Aoaz*** still tells Horos's hall (4A 1753) and Einar's warning (4A 1754) as if the King were already dead. One passage names "Aurevan, Aenor's adored king". Another says that few would believe "their protector had murdered their king". Under K143 both moments come before the death.
- **The chronology row for 4A 1755** gives the proclamation as "King of Aenor, First of His Name". The design's B09 and K143 call what he proclaims the Kingdom of Light. The two can stand together (the title and the realm's name), but the lore lane should confirm the wording.

### Implementation and acceptance

**Implementation:** the design rows B02, B07 and B09 in `docs/design/alternate_history.json`, then:

```
node tools/content/modules/historical_path.mjs --write
```

That regenerates `path_checkpoints.json`; `alternate_history.test.mjs` compares it with the design. Also rename CP 06 in `historical_path.mjs`, and set the HISTORICAL death rule's day count in its owner module. Every date passes through `paceDate()` as before (V4).

**Acceptance:** add to acceptance 1, in the HISTORICAL observer runs:

- `zin_golden_king_dead` is first set in 4A 1755, before `zin_war_of_last_crowns`;
- `zin_kingdom_of_light` is set 14 to 30 days later, also before the war;
- neither is set before 1755.1.1.

## Open questions

All proceed on the labelled proposal; the owner's answers go to [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md).

1. Are the windows right? In particular, how late may the Golden King's death come before the path counts it as diverged? **Proposal, in use:** the table above (latest 1 Deepwinter 4A 1753).
2. Should PLAUSIBLE stop favouring history once the world has drifted far, or keep favouring it to the end? **Proposal, in use:** the favour drops to ×1.5 at divergence 50.
3. If Lerion cannot name Einar, may another route name him? **Proposal, in use:** the Einar's journey spec's other routes (CP 08 "diverged when").
4. Which western crown leads the Western Crossing on the historical path? **Proposal, in use:** Gunwyn, as convener of the Ford Council (owner short list 9).

Settled: the world learns the name Afrit at his flight east (D3), so CP 17 carries `zin_afrit_revealed` on the historical path.

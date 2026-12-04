# Noris rework AI weight and probability audit

This audit is read-only and was run against the scratch mod root `C:/Users/klimp/AppData/Local/Temp/claude/s/695347421159/scratchpad/mcp/mods/zin` without patching any source file or launching the game.
The intended balance target is not chosen here; the parent owns that decision.

## Audited surfaces

- `common/national_focus/zin_noris.txt` (tree `zin_noris`, original tag NRS, 238 focus blocks), adapter `national_focus_ai_will_do`.
- `common/decisions/zin_noris_rework.txt` (44 candidates parsed by the adapter, 45 declared in the brief), adapter `decision_ai_will_do`, score-only.
- `events/zin_noris.txt` (90 events, 168 options) and `events/zin_noris_rework.txt` (15 events, 21 options), adapters `event_option_ai_chance` and `event_mean_time_to_happen`; normalized probabilities were withheld because the per-event pools are incomplete.
- Gating helpers the scenarios depend on: `common/scripted_triggers/zin_noris.txt` (`zin_noris_sides_opposed`, `zin_noris_at_war_with_magical_middle`, `zin_noris_fifth_age_open`), `common/scripted_triggers/zin_east.txt` (`zin_east_question_open`), `common/scripted_triggers/zin_noris_rework.txt`, `common/scripted_effects/zin_noris_rework.txt`, and `common/game_rules/zin_game_rules.txt` (`zin_rule_historical_path`).

## Source hashes (SHA-256 of audited scratch files)

- `common/national_focus/zin_noris.txt`: 47e76212c5c8de58eedcb2fca47ba99d9393ad576f3ca96b0f4a73193eb41487
- `common/decisions/zin_noris_rework.txt`: ac95cd0a953dfd392eee45eb3bbc5c6abb9f028ef60ac39538d1912ef1801669
- `events/zin_noris.txt`: 2d8f8e53213c01cc36a1f45d90193bff93d6d4c22d0041a018b7ef3689869877
- `events/zin_noris_rework.txt`: 61869898e602e970b08a53607c96df52162515d71d0f944e44df1e08861161bc
- `common/scripted_triggers/zin_noris_rework.txt`: 5e431c47ee2806a97a770b77de85f8243a89541c37a569631261d2b59a58adc8
- `common/scripted_effects/zin_noris_rework.txt`: 000c03d5fc3d73c0a54a5f588d291abc65bf2e5314129ebc96608ee1e3bdc29c
- `common/scripted_triggers/zin_noris.txt`: 6f08196386dc615ee687c74cc84ba3c1549ea7415444380e03d411a9fad1c41b
- `common/scripted_triggers/zin_east.txt`: 3b5bef260ce571055db9c2fc0fee94548b5910070f8fd9b3186a742bee601ed5
- `common/game_rules/zin_game_rules.txt`: 1ffe17fb6d1c6b770a926fcf967df9b29e01c2c20ee1227dd15fd2a828f640a7

## Scenario fixture hashes

- Focus full scenario set (S0 and S1 to S7): scenarioset_focus.json, SHA-256 7228404163de10a0825b8e30a9d34096f28997e8d3cd70a2e010e0ee18f8023f
- Focus bounded scenario set: scenarioset_focus_bounded.json, SHA-256 da27d116aaab4be8ed299fc5d1769c54f8a954e1d1cbecbf8a08acdce600aaaf
- Decision scenario set (S8a to S8d): scenarioset_dec.json, SHA-256 e2d128b6f1446c550e3494d408f9c3a083c940e64c32b6cfa8bc2f4f049b2c89
- S4b bounded fixture: p7_S4b_bounded.json, SHA-256 9c693945fc2d2664d7c6444df5bd37766f57c9ed248facb2836ad501e565549a
- S4c bounded fixture: p8B_S4c_bounded.json, SHA-256 add5e6995b05ff618f9ae94bdf7f9b85d9419749a8d69afacfd08cef2534a381

All fixtures live in `C:/Users/klimp/AppData/Local/Temp/claude/s/695347421159/scratchpad/noris_audit/`.

## MCP route and tools used

- Route: `hoi4.probability_inspect` through the stdio client against workspace `mod_zin_93652fab75a4`, with `evaluate` true for scenario evaluation; inventory inspection (`evaluate` false) was run first for the focus, decision and event surfaces.
- The `hoi4.probability_analyze` route was not reached through the scratch client in this pass because the tool name was rejected; sweep, compare, simulate, sequence and render were therefore not run, and every conclusion below rests on inspect output only.
- Artifact references for the recorded results:
  - S0 day-one: `C:/Users/klimp/AppData/Local/Temp/claude/s/695347421159/scratchpad/noris_audit/out6_S0/` (result.json, res0.txt).
  - S1 to S7 bounded focus runs: `out4_S1_historical_path` through `out4_S7_lance_side` in the same folder.
  - S4b bounded: `out7_S4b`, artifact URI `hoi4-agent://workspace/mod_zin_93652fab75a4/artifact/fe18c4f497f57008fbd306336a10423257a848a898e182ecd2835dee1023bba8/02fed088be37e74ee9b16ccba90cbdefaf18d0c7645eb94888ebb22ec146a4fc/probability-6bb5ae42705325ed2d8e4ded.json`.
  - S4c first pass (no overrides, probabilities null): `out8A_S4c`, artifact URI `hoi4-agent://workspace/mod_zin_93652fab75a4/artifact/849d5f27bea1cb8f5b396aea00e18df23ad1e16ed4f04c46ef3cf08c2b704dd7/7ccf386a09c45dc8e64be947d93856a897799bbe25ef62762d82b563ae54293d/probability-5f4998b4c5be8c3a82a33f5c.json`.
  - S4c bounded: `out8B_S4c_bounded`, artifact URI `hoi4-agent://workspace/mod_zin_93652fab75a4/artifact/41943ae9a826a981591c698f331babc366815f92688bcece7badf0a0387cc18c/9788e50cb19945441a914206d102975efb26740483c3bcdf84719a1b72a18d39/probability-11611bdeef69996a440653ba.json`.
  - Decisions S8a to S8d: `out_dec_S8`. Events: `out_ev_rework` and `out_ev_base`.
- No rendered images were produced because the render route was not reached.

## Scenarios

- S0 day-one exact: date 1748.3.1, `focus.external_factors_complete` true, no flags, no route variables. Only `zin_noris_desert_throne` is reachable; only two focuses have no prerequisite block (`desert_throne` and `the_age_after_the_lamp`).
- S1 historical path: `zin_rule_historical_path` set to HISTORICAL; no other flags. Prerequisites are not supplied, so the result is prerequisite-blind.
- S2 non-historical peace on day one: non-historical game rule, no war.
- S3 war with Stabilo on day one: `has_war_with` STA true.
- S4 Question of the East open: `global_flag.zin_eastern_invasion` true, which opens `zin_east_question_open`.
- S4b Question of the East with route prerequisites: adds `has_completed_focus` = `zin_noris_the_keepers_weigh_the_king`, `variable.zin_east_dominance` 12 (High King OR branch) and `variable.zin_footholds` 3 (Sword branch).
- S4c Afrit king of the East: `global_flag.zin_afrit_king_of_east` true, which opens the Upturned Diadem (factor 500); prerequisites assumed complete.
- S5 Fifth Age open: `global_flag.zin_ending_lost_cause` true (one of the four OR branches of `zin_noris_fifth_age_open`).
- S6 Gourd side and S7 Lance side: `zin_gourd_lance` power-balance boolean set toward each side; power balance is binary in the adapter, so these are approximations.
- S8a to S8d decisions: rich or poor manpower and peace or war with Stabilo, scored through `decision_ai_will_do`.

## Candidate-pool and external-factor completeness

- S0 and S1 to S7 (focus): the adapter reported unresolved trigger inputs not declared by the scenario, including `scope.any_country` for `zin_noris_close_the_roads_to_stabilo` through `zin_noris_sides_opposed`, and `scope.any_enemy_country` for `zin_noris_bring_the_riders_home` through `zin_noris_at_war_with_magical_middle`.
- The adapter does not enforce focus prerequisites unless `focus.external_factors_complete` is asserted with the prerequisite state declared; the S1 to S7 results are therefore prerequisite-blind.
- S4b and S4c: unresolved and raw-zero candidates were set to `candidateOverrides` false for the bounded runs (56 overrides in the S4c bounded fixture); the overrides are declared eligibility assumptions, not live state.
- S4c first pass (no overrides): the pool is incomplete and all probabilities are null, so only raw scores are usable.
- S8 decisions: `zin_noris_charter_oasis`, `zin_noris_cut_channel` and `zin_noris_raid_gold_heap` were unresolved (scope items not declared); decisions are score-only and carry no normalized probability.
- Events: per-event pools are incomplete, so normalized probabilities were withheld.

## Base values and results

Each probability is a conditional share from the focus race (a maximum-score race over the declared pool; the bounded runs exclude unresolved and zero-weight candidates).
Classification: exact for S0 day-one (single reachable focus); bounded for S1 to S7 and the S4b and S4c bounded runs; score-only for decisions; unresolved for events.

Per exclusive choice, percent share and raw score in each scenario (S1 historical, S2 non-historical peace day one, S3 war with Stabilo day one, S4 Question of the East open, S5 Fifth Age open, S6 Gourd side, S7 Lance side):

- `zin_noris_desert_throne` (factor 100): S1 0.15%, S2 22.89%, S3 7.31%, S4 19.52%, S5 22.23%, S6 22.89%, S7 22.88%.
- `zin_noris_question_of_the_east`: 0.00% in S1 to S3 and S5 to S7; 19.52% in S4 only (raw 100).
- `zin_noris_the_war_of_the_seven_wells` and `zin_noris_the_refusers_last_stand` (factor 100): same split as `desert_throne` in each scenario.
- `zin_noris_the_keepers_weigh_the_king` (factor 80): S1 0.01%, S2 6.62%, S3 1.16%, S4 4.76%, S5 5.96%, S6 6.62%, S7 6.61%.
- `zin_noris_claim_the_rift_road` (factor 80): same split as `the_keepers_weigh_the_king`.
- `zin_noris_shield_of_the_east` (factor 30, historical add 1000): S1 84.89% (raw 1030); S2 to S7 0.00% (raw 50).
- `zin_noris_the_deliverers_sword` (factor 30): 0.00% in S1 to S7, because footholds and the High King prerequisite are absent in those sets.
- `zin_noris_high_king_of_the_sands` (factor 10): 0.00% in S1 to S7.
- `zin_noris_first_of_the_free_crowns` (Upturned Diadem, factor 500): 0.00% in S1 to S7, because `zin_afrit_king_of_east` is not set in those sets.
- S4b bounded (route prerequisites): `desert_throne` and the factor-100 family 19.52% (raw 100); `keepers_weigh_the_king` and `claim_the_rift_road` 4.76% (raw 80); `zin_noris_the_deliverers_sword` raw 30 at share 2.98e-25; `zin_noris_shield_of_the_east` raw 30 at 2.98e-25; `zin_noris_high_king_of_the_sands` raw 10 at 2.30e-108. Sword, Shield and High King are effectively unreachable while any factor-100 candidate is eligible; classified bounded.
- S4c bounded (Afrit king of the East, prerequisites assumed): `zin_noris_first_of_the_free_crowns` raw 500 share 48.47%; `zin_noris_kneel_to_the_king` raw 500 share 48.47% (tied); each factor-100 candidate (`desert_throne`, `against_the_eastern_throne`, `no_god_king_in_the_east`, `question_of_the_east`, `the_refusers_last_stand`, `the_war_of_the_seven_wells`) 0.47%; `zin_noris_shield_of_the_east` raw 50 share 6.96e-9; `zin_noris_high_king_of_the_sands` raw 0 (not eligible). Classified bounded.
- S4c first pass (no overrides): raw scores only (Diadem 500, desert_throne 100); probabilities null because the pool is unresolved.
- S0 day-one: `zin_noris_desert_throne` 100 percent; classified exact.

Decisions (score-only, S8a to S8d; the raw value is the adapter score, not a click probability):

- `zin_noris_call_tent_moot` scores 10 in all four scenarios (base 2 plus factor 5 under clan accord below 60), the top raw score; `zin_noris_mend_channel` scores 5; many decisions score 1 to 3.
- In war scenarios `zin_noris_decree_levies`, `zin_noris_fill_cisterns`, `zin_noris_guard_channels`, `zin_noris_muster_tents` and `zin_noris_desert_raids` rise to 5 or 10, and `zin_noris_lid_our_well` drops to 0.
- `zin_noris_take_governorate`, `zin_noris_lid_our_well` and `zin_noris_water_judges` are the bottom eligible outcomes in the war scenarios.
- Closest rank reversal: `call_tent_moot` against `mend_channel` (gap 5) in peace; `call_tent_moot` against `decree_levies` (gap 0) in war.

Events: no normalized probabilities; the MTTH and `ai_chance` values were recorded in `out_ev_rework` and `out_ev_base` as score-only, and per-event pools must be completed before any split can be claimed.

## AI validity, dominance, starvation, rank reversal, repetition and exploit risk

- Historical rule (S1): the Shield of the East receives a 1000 add when `zin_rules_is_historical` holds and `zin_afrit_eastern_client` is not set, so it takes 84.89% in S1; this is single-modifier dominance and it is prerequisite-blind.
- Historical-rule failure: the bonus applies to a candidate whose prerequisite `zin_noris_the_keepers_weigh_the_king` is not satisfied in S1, so the rule outcome depends on the prerequisite-blind pool; the rule is not observed as reachable on day one.
- Starvation: Sword, High King and Shield (outside S1) are starved by the factor-100 family in S2 to S7 and by factor-100 candidates in S4b; the 100 and 80 ladder leaves the 30, 10 and 20 routes with shares below 1e-20.
- Dominance: the factor-100 family (`desert_throne`, `the_war_of_the_seven_wells`, `the_refusers_last_stand`, `question_of_the_east`) holds the largest share in every scenario where it is eligible.
- Rank reversal: `desert_throne` and `question_of_the_east` tie at 19.52% in S4 (zero gap); Diadem and Kneel to the King tie at 48.47% in S4c (zero gap).
- Repetition: `zin_noris_call_tent_moot` holds the top score in every decision scenario, so it would be chosen repeatedly if the decision AI selects by score; the analyzer does not model the 365-day re-enable.
- Exploit risk: the Diadem (factor 500) is the largest single score in S4c and dominates the factor-100 family; any route that reaches `zin_afrit_king_of_east` with prerequisites complete makes the Diadem the most likely pick by a wide margin.
- Unsafe snowball: Shield's historical bonus (1000) exceeds every other candidate, so under S1 it can snowball without a counter-score.

## Suggested weight changes (not applied; balance target left to the parent)

- Review `zin_noris_shield_of_the_east` (`common/national_focus/zin_noris.txt`, line 3829): the 1000 historical add gives 84.89% in S1; confirm the prerequisite chain is enforced and rerun S1 with the prerequisite state declared before accepting it.
- Review `zin_noris_the_deliverers_sword` and `zin_noris_high_king_of_the_sands` (`zin_noris.txt`, lines 3495 and 4184): raw 30 and 10 leave shares near zero while factor-100 candidates are eligible; decide whether these routes are meant to be reachable and, if so, raise the factor or lower the competing factor-100 family.
- Review `zin_noris_first_of_the_free_crowns` (`zin_noris.txt`, line 3994, factor 500) against `zin_noris_kneel_to_the_king` (factor 500): the two tie at 48.47% in S4c; a mutually exclusive relation or a distinct factor would break the tie.
- Review `zin_noris_call_tent_moot` (`common/decisions/zin_noris_rework.txt`, line 62): base 2 with factor 5 under clan accord below 60 gives the top score in every decision scenario; confirm the intended frequency before tuning.
- Declare `scope.any_country` and `scope.any_enemy_country` in the scenario set for the unresolved triggers (`zin_noris_close_the_roads_to_stabilo`, `zin_noris_bring_the_riders_home`) so the next pass is exact rather than bounded.
- Declare prerequisite state for the full S1 to S7 set and rerun, because the current S1 to S7 numbers are prerequisite-blind.

## Ranked summary

1. Upturned Diadem tie: `zin_noris_first_of_the_free_crowns` and `zin_noris_kneel_to_the_king` both at 500, 48.47% each in the S4c bounded run (bounded).
2. Shield of the East: `zin_noris_shield_of_the_east` 84.89% in S1 (historical), prerequisite-blind (bounded, rule-dependent).
3. Sword, High King and Shield under factor-100 competition: shares near zero in the S4b bounded run (bounded, starved).
4. Factor-100 family: `zin_noris_desert_throne` and siblings 19.52% to 22.89% across S2 to S7 (bounded).
5. Decision `zin_noris_call_tent_moot`: score 10, top in all S8 scenarios (score-only).
6. Events: normalized probabilities unresolved because the pools are incomplete.

## Skipped analyses, blockers and remaining uncertainty

- `hoi4.probability_analyze` (sweep, compare, simulate, sequence, render) was not reached through the scratch client because the tool name was rejected; threshold, rank-reversal, before-and-after and rendered evidence remain unresolved.
- S4c bounded is the only run with the Diadem eligible and overrides declared; the first pass without overrides produced null probabilities.
- S1 to S7 are prerequisite-blind; they show the scoring surface rather than day-one reachability, except S0.
- Game build mismatch: the analyzer verified build 1.19.5.0, and the installed build observed for events is 1.20.1.0; results may differ.
- Game rule leakage: `has_game_rule` is a shared boolean, so `zin_east_rule_unite` branches may leak into scenarios that set `zin_rule_historical_path`.
- AI strategy plans `zin_noris_historical` and `zin_noris_plausible` can override focus selection; they were not modeled.
- Power balance is binary in the adapter, so the S6 and S7 Gourd and Lance results are approximations.
- No source file was patched and the game was not launched.

## Disposition (focus lane, 4 December 2026)

No weight was changed, so no compare pass is owed. The findings and why each weight stands:
- Diadem tie: `zin_noris_kneel_to_the_king` and `zin_noris_first_of_the_free_crowns` cannot both be open in play. Kneel needs the Sword route (`captains_of_the_temple` or `envoys_to_zilin`) and the Diadem needs the Shield route (`letters_to_the_eastern_kings` or `the_oath_before_the_king`), and the Sword, the Shield and the High King exclude each other at `the_keepers_weigh_the_king`. The S4c bounded run assumed both routes' prerequisites, which no game reaches.
- The 500 bases (`kneel_to_the_king`, `first_of_the_free_crowns`, `when_the_king_falls`, `one_east_under_ushqaar`) are answers to a world event (the King crowned, the King dead, half the East held). Each is gated by its `available` and by its route, and the AI is meant to answer at once when the gate opens. They stand.
- Shield of the East: the 1000 add under the historical rule is the historical path's choice at the Keepers' three-way turn, and it applies only once `the_keepers_weigh_the_king` is done. It stands.
- Sword, Shield and High King starvation: the race model compares them with every open focus in the tree. In play the AI draws focuses by weight, so a 30 among open focuses near 100 is still taken within a few picks. The three-way choice itself is Sword 30, Shield 30 (1030 historical), High King 10 (open only above dominance 12), which is the intended order. It stands.
- `zin_noris_call_tent_moot`: its 365-day re-enable bounds repetition; the score only orders it first when it is open. It stands.
- Unresolved scopes and prerequisite-blind sets: queued for the next audit pass, which should declare `scope.any_country`, `scope.any_enemy_country` and the route prerequisites so the S1 to S7 numbers become exact.

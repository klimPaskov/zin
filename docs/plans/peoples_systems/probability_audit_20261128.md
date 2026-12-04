# Peoples' systems: probability audit of 28 November 2026

**Disposition:** implemented with evidence (the shared AI leans, `aiLeans` in `tools/content/modules/peoples_systems.mjs`, commit 9b7c7bee2); the strength and tier A leans remain unverified by the analyzer (an exact tool limitation, below) and wait for the Linux long run.

## Route

- Auditor: `hoi4_ai_probability_auditor`, read-only, on the module staged alone into scratch mod roots (the live mod was never read or written).
- Before: `C:/zr3/pp_audit/before/mods/zin_pp` (immutable copy, 112 files, SHA-256 in `C:/zr3/pp_audit/before/SHA256SUMS`). After: `C:/zr3/pp_after/mods/zin_pp` (SHA-256 in `C:/zr3/pp_after/SHA256SUMS`). Both matched their lists at the compare.
- Fixture: `C:/zr3/pp_audit/audit/scenarios.json`: six named scenarios (peace_equal_neighbour, peace_stronger, peace_weaker with a tier A neighbour, at_war, raider_hungry, fifth_age), each in a country and a state variant of FROM; assumptions are listed in the file (divisions 40/120/20 against 40/40/60, values 50/70/20, authority 100).
- Tools: `hoi4.probability_inspect` with `decision_ai_will_do`, `mission_ai_will_do` and `event_option_ai_chance` adapters and `evaluate: true`; the compare is `hoi4.probability_analyze` with `analysis: "compare"` (the installed server has no `hoi4.probability_compare`), the before side as the workspace and the after side as inline text. Every run carries `PROBABILITY_GAME_BUILD_UNVERIFIED` (installed 1.20.1, adapter rules of 1.19.5).

## Baseline findings

- 137 of 161 decision candidates had the same weight in all six scenarios.
- Verbs that take land, raid or bind a realm kept their weight at war (76 of 83 rows above zero) and against a stronger or tier A neighbour (77 of 83).
- Orc raid and tribute were only reduced (factors 0.2 and 0.3) against tier A.
- 105 of 185 event options have no `ai_chance`: all single-option events (the default weight applies); not a finding.

## The patch

Appended to every non-mission, non-answer decision. An aggressive verb (its effect has a border war, raid, cession ask, claim, `set_autonomy`, annexation, transfer, the grievance modifier, a league invite or a sworn-realm offer, and it reaches another realm) gets factor 0 at war unless its own conditions ask for a war, factor 0 against a tier A realm, 0.2 against a realm with more hosts and 2 against one with half as many. Any other verb gets 0.33 at war unless it is a verb of war. Every verb is halved below 50 authority. Tuning: `COMMON.ai_*`.

## Compare (all 104 calls, `C:/zr3/pp_audit/audit/cmp_out0` to `cmp_out2`, rows in `cmp_extract.json`)

- At war: every resolved row of the 74 aggressive non-war decisions is 0 (63 of 63); every resolved peaceful verb is exactly 0.33 of its earlier weight (161 rows).
- Other scenarios: weights unchanged where the leans do not apply (ratio 1.0), as intended for peace with an equal neighbour.
- Not verified by the analyzer: the tier A zero and the strength factors. The analyzer resolves neither ZIN's scripted trigger `zin_realm_tier_a` (an `original_tag` list) through FROM's owner nor the temp variable `zin_t_theirs` set inside FROM's scope (732 unresolved instances), so the peace_weaker and peace_stronger rows read as unchanged. The modifiers are present in all 74 aggressive decisions (source check of the after tree).
- Fifth Age decisions: 226 of 408 rows unresolved (collection counts and temp-variable limits).
- Remaining `UNRESOLVED_ANALYSIS_INTRODUCED`: 642, all from fixture-undeclared scope facts (`state`, `scope.any_country`, `scope.OWNER`, `impassable`, `scope.collection_size`).

## Open

- The long run (lead, 28 November): zin-longrun runs `ZIN_PEOPLES=1` after L8 and hist-2 and reads the AI use counters of commit 91051c57a (`global.zin_pp_use_*`, `global.zin_pp_agg_tier_a/b/c`, `_weaker/_even/_stronger`, `_at_war`, `use_fifth`) at each yearly snapshot. The gate stays off until it confirms the tier A and strength leans and the Fifth Age verbs.

- The strength and tier A leans: a Linux long run with the systems on (`ZIN_PEOPLES=1`) counting each verb's use by target tier and host ratio (framework acceptance 4).
- Category shares were not computed (the compare reports weight deltas only).

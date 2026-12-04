# Aenor's fall, tranche T3: handoff

**Disposition:** implemented in source on 14 November 2026, on the lead's request ("T3's data where it needs no map change ... with the auditor's baseline first; stop before T4"). Not yet built or run: the lead's content build applies it and the isolated Linux run accepts it. The mechanic is described in `docs/aenor_fall.md`, section *The many-sided war (T3)*.

## Changed files

- `tools/content/data/mech_aenor.json`:
  - the `fall` block gains `grudges`, `pretender`, `captains`, `lostCause`, `costs.claimant` and AI weights `grudge`, `appeal`, `pretender` and `lostCause`;
  - side 3 gets its spirit (*Claimant to Parim*);
  - `external.effects` lists `zin_following_add_turned_cloaks`.
- `tools/content/lib/mech_aenor_fall.mjs`: `fallT3`, merged into the constants, the date triggers, the effects, the startup, the tick, the events and the localisation of `aenorFall`.
- `tools/content/mech_court.test.mjs`: one T3 test, and `keep_political_leader` as a known argument key of `start_civil_war`.
- `docs/aenor_fall.md`: the T3 section, files, art and future work.

## New identifiers

- **Effects:** `zin_fall_grudge_declare`, `zin_fall_pretender_rise`, `zin_fall_captains_rise`, `zin_fall_captains_setup`.
- **Date triggers:** `zin_fall_date_grudge_<pair>` (five), `zin_fall_date_pretender`, `zin_fall_date_captains`.
- **Events:** `zin_fall.20` to `.25`.
- **Idea:** `zin_fall_side_claimant`. **Cosmetic tag:** `zin_cosmetic_aenor_captains`, with its name, definite name and adjective.
- **Constants:** `cost_claimant`, `grudge_heat_rate`, `grudge_gathering`, `lost_cause_stay`.
- **Global flags:**
  - `zin_fall_grudge_war_<pair>` (a 365-day timer) and `zin_fall_grudge_active_<pair>`;
  - `zin_fall_pretender`, `zin_fall_captains`;
  - `zin_lost_cause_old_line`, `zin_fall_old_line_joined`.
- **Global variables:** `zin_fall_grudge_heat_<pair>`, `zin_fall_grudge_wars`, `zin_fall_breakaways`.
- **Country flag:** `zin_fall_claimant`. **Country variable:** `zin_fall_grudge_pair` on an attacker.

## Evidence

- **Tests**, one file at a time:
  - `mech_court.test.mjs`: 44 of 44 pass, including the new T3 test.
  - `events_mech`: 21; `alternate_history`: 22; `realm_life`: 20; `roster`: 11. All pass.
- **Event lint.** `hoi4.event_inspect` lint ran on the generated `events/zin_fall.txt` in a scratch mod copy. It returned design warnings only: `EVENT_OPTION_DANGLING` on the single-option notice events, `.2` to `.7`, `.11` to `.13`, `.22` and `.24`.
- **Script validation.** `hoi4.script_validate` ran on the grudge, white-peace and civil-war bodies in country scope.
  - Every command matches its documented kind and scope.
  - The argument blocks are unchecked by the tool, so the documented syntax was read instead: `start_civil_war` (effects documentation lines 8030 to 8062, including the effect list run on the new country), `white_peace`, `set_global_flag` with `days` (the vanilla `HOL.txt` line 484 form), `leave_faction` and `is_in_faction_with`.
- **Weighted logic.**
  - Baseline: `hoi4.probability_inspect` (`event_option_ai_chance`) on the committed `events/zin_fall.txt` (source hash `cddae987…`). It has ten options, all from T1, and no T3 surface.
  - After: the same tool on the generated file, under the scenarios `hist`, `open` and `open_poor`.
  - Compare: `hoi4.probability_analyze` compare, from the frozen copy of the committed file (SHA-256 `a4669aa1…`) to the generated file. `zin_fall.10` is unchanged; the new options are as tabled in `docs/aenor_fall.md`.
  - Limits:
    - `zin_fall.25.b` is never eligible in those scenarios, because they carry no `zin_fall_captains` target.
    - Normalized probabilities are withheld, since the candidate pool is not proven complete.
    - The run was done by this lane on the scratch workspace, as for T1. The project auditor cannot bind files outside the workspace.

## Acceptance still owed (Linux run, the lead)

- Grudge wars end within 365 days. The timer flag and the white peace in the tick should do it; it needs a run past 1753.
- The Pretender and the Captains rise on the historical path, with no more than two dynamic breakaways from Aenor.
- The old-line choice feeds band 8 at the Return.

## Simplifications, omissions and blockers

- **Grudge stakes:** none are listed yet. The K128 disputed pieces are not written down anywhere the builder can read, so `stakes` is empty and the attacker takes a defender state on its border. The map lane can fill the list.
- **Eronel:** he is not made the Pretender's leader. `zin_afrit.23` and the reign chain crown him at Parim, and one character cannot lead both sides; the owner or the Afrit lane should decide which story keeps him.
- ***Proof of Blood*:** the old-line choice does not open it yet. The focus's `available` lives in `docs/design/focus/aenor.json`, which is T6 work.
- **The Captains' flag:** there is no flag art for `zin_cosmetic_aenor_captains`. The other Aenor breakaway cosmetics have none either, and their names are not localised (`mech_aenor.mjs` line 378 builds them and voids them). That is an older gap, not part of this change.
- **Not built:**
  - the plan's cap of four new countries a year (the fall makes at most two);
  - (built later the same day: Aenor losing a war or a state is a crack, from on_state_control_changed and on_capitulation; see docs/aenor_fall.md).
- **Done after the T3 commit:** the category text counts the claimants too, and reads the Gilt from Aenor rather than from the viewer (the member realms saw 0).
- **Pictures:** the events use the existing `concord_council` and `generic_court` pictures; T7 lists the new art.

## Art for T7 (no generation in this tranche)

- Event pictures: an old quarrel at the border stones; the Prince of Arcedor; the Marcher Captains taking the forts.
- The Claimant allegiance icon.
- The Marcher Captains' flag, in three sizes.

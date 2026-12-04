# Handoff: the Red Wake mechanic (K107, K109)

Lane: the red necromancers' lane of perils of Aoaz part 5, section 8 (the commander traits, the battalion grant, the Wake of section 5.1 and Hold a Robing of section 5.2). Written 9 November 2026. Nothing was staged, committed or applied to the checkout.

Disposition: implemented, with the evidence below. It is not accepted in game: the Linux live run was not part of this task, and the full build could not finish for the reasons in "Build".

## Files

| File | Change |
| --- | --- |
| `tools/content/modules/mech_red_wake.mjs` | new: the module (`buildRedWake`, `redNecromancersAtStart`, `loadRedWakeData`) |
| `tools/content/data/mech_red_wake.json` | new: every number and text choice, with the approximations |
| `tools/content/mech_red_wake.test.mjs` | new: 8 tests |
| `tools/content/build.mjs` | one import and one call (`buildRedWake`, just before `buildCharacters`, after warfare) |
| `tools/package.json` | one entry, `content/mech_red_wake.test.mjs`, appended to the `test` list (another session's unstaged `realm_contiguity` entry in the same line was left as it was) |
| `docs/zin_red_necromancers.md` | new section "The Red Wake mechanic" |

The module stages `common/unit_leader/zin_red_wake_traits.txt`, `common/ideas/zin_red_wake.txt`, `common/scripted_triggers/zin_red_wake.txt`, `common/scripted_effects/zin_red_wake.txt`, `common/script_constants/zin_red_wake.txt`, `events/zin_red_wake.txt`, `common/decisions/categories/zin_red_wake.txt`, `common/decisions/zin_red_wake.txt`, `common/on_actions/zin_red_wake.txt`, `interface/zz_zin_red_wake.gfx` and `localisation/english/zin_red_wake_l_english.yml`.

## Ids

- Traits: `zin_trait_robed_in_red`, `zin_trait_green_fire`, `zin_trait_purple_smoke`, `zin_trait_robe_stands_empty`, `zin_trait_wake_keeper` (land, personality traits, each with a name and a `_desc`).
- Ideas: `zin_red_wake_kept_in_full` (The Wake at Nazerun), `zin_red_wake_lesser_rite` (A Lesser Rite).
- Events: `zin_red_wake.1` (the Wake, Oxur), `zin_red_wake.2` (Word from Nazerun, Puvulan), `zin_red_wake.3` (A Thin Wake, Puvulan).
- Decision category `zin_red_wake` (The Red Wake) and decision `zin_red_wake_hold_a_robing` (Hold a Robing).
- Scripted triggers: `zin_red_wake_cannot_keep_wake`, `zin_red_wake_has_novices`, `zin_red_wake_short_of_captains`. Scripted effects: `zin_red_wake_start`, `zin_red_wake_refresh_room`, `zin_red_wake_robe_next`.
- Variables (Oxur): `zin_red_wake_robings`, `zin_red_wake_captains`, `zin_red_wake_host_room`. Flag read: `zin_oxur_robing_opened` (set by the Oxur tree; read only in `visible`).
- Sprites: `GFX_decision_category_zin_red_wake` (`empty_throne`), `GFX_decision_cat_picture_zin_red_wake` (`grave_field`), `GFX_decision_zin_red_wake_grave_host` (`grave_host`). Event picture `GFX_zin_evt_grave_muster`; idea pictures `zin_grave_host`, `zin_grave_field`.

## Trait values

| Trait | Values |
| --- | --- |
| Robed in Red | army morale +0.2, organisation +0.1, casualty trickleback +0.15, attrition −0.15 |
| Green Fire | attack skill +1; morale +0.3, organisation +0.2, casualty trickleback +0.3, attack +0.2, defence +0.15 |
| Purple Smoke | defence skill +1; morale +0.3, organisation +0.2, casualty trickleback +0.3, attack +0.15, defence +0.2 |
| The Robe Stands Empty | defence skill +1; morale +0.35, organisation +0.25, defence +0.1, wounded chance −1 |
| Wake-Keeper | organisation +0.15, morale +0.15 |

Every modifier is in the installed `modifiers_documentation.md` (army category, or `unit_leader` for `wounded_chance_factor`), and `assertModifiers` checks it at build time. `army_morale_factor`, `army_strength_factor`, `attrition` and `wounded_chance_factor` all appear in vanilla `common/unit_leader/00_traits.txt`. `army_org_factor`, `army_attack_factor` and `army_defence_factor` are used in ZIN's own unit-leader traits (Kusven, the Dominion). `casualty_trickleback` has no vanilla unit-leader precedent (see the risks).

## Constants (`common/script_constants/zin_red_wake.txt`, category `zin_red_wake`, int)

`first_wake_days` 275, `wake_year_days` 365, `pool_size` 6, `start_captains` 2, `hosts_per_captain` 6. They are read through `constant:` in `country_event days` (vanilla-confirmed per the wiki's script constant page, SIA), `set_variable`, `multiply_variable` and `check_variable` inside a scripted trigger. The idea length (365), the Robing costs (75 political power, 1,000 manpower) and the AI reserves (50 and 2,000) are literal values from the data file, because `add_timed_idea days`, decision `cost`, `has_manpower` and `add_manpower` have no documented `constant:` support.

## Behaviour

- **Robes at the start** (`on_startup`): Puvulan 2, Khorvrath 1, Dolon 1, Nezer 1, Oxur 6 (11 in all). The module recounts the courts: the ruler with `zin_trait_master_of_the_wake`, advisors with `zin_adv_red_necromancer` and commanders with `zin_trait_robed_in_red`, without heirs and without characters that have a `recruit` note. The counts matched the brief, so no count was changed. A mismatch, or a court with red necromancers that the data gives no robes, stops the build.
- **The Wake**: `on_startup` → Oxur `zin_red_wake_start` → `zin_red_wake.1` after 275 days (1 Naisa). Event 1's immediate block schedules the next Wake 365 days later, inside `if = { limit = { exists = yes } }`, in Oxur's own scope. A dead country's queued event does not fire, so the chain stops with Oxur. There is no daily, weekly or monthly hook. Option a (when the Wake can be kept) gives the full spirit to Oxur and to Puvulan if Puvulan exists, plus report event 2. Option b (when `zin_red_wake_cannot_keep_wake`, meaning at war with any owned state controlled by another) gives the lesser spirit to Oxur and report event 3 to Puvulan. Exactly one option is visible.
- **Hold a Robing**: visible with `zin_oxur_robing_opened`. Available while `zin_red_wake_robings < pool_size` (behind the custom tooltip "A novice of the tower is still waiting to be robed") and with `has_manpower > 999`. Costs 75 political power and `add_manpower = -1000`. There is no `days_re_enable`. The effect adds one `zin_red_wake_robe_equipment_0` and recruits pool character number `robings`, with a tooltip naming them, in this order: Ruvex, Nolqex, Dumarix, Tavex, Pemox, Halvex. It then increments the counter and refreshes the host room. The `recruit_character` lines are rewritten by `modules/late_characters.mjs` into the move-and-role pattern: the pool characters wait without a role in Oxur's history.
- **AI**: Robing base weight 5, factor 0 unless `num_divisions > zin_red_wake_host_room` (robed commanders × 6), factor 0 below 125 political power, factor 0 below 3,000 manpower. The Wake's options have ai_chance 100 each, and only one is ever open.

## Tests and build

- `node --test content/mech_red_wake.test.mjs`: 8 of 8 pass. The tests cover the traits (defined, localised and strong), the court traits defined, the start counts against the courts and the on_startup amounts, mutated counts stopping the build, the self-scheduling Wake in Oxur's scope with the existence guard, the exclusive options, the Robing order, the robe and the absence of a timer, bad pool ids stopping the build, no world pulse, no `<=`/`>=`, and the BOM.
- `node --test content/mech_powers.test.mjs content/warfare.test.mjs`: `mech_powers` passes. `warfare.test.mjs` fails, and the failure is not this module's: `modules/equipment_art.mjs` throws "equipment art is marked complete but 2 sprite(s) still use the frame: zin_red_robe_equipment, zin_red_robe_equipment_0", because `art/source/equipment/equipment-a-k107.png` and `equipment-t-k107.png` have no review line yet (the robe's equipment art, in progress in another worker of this lane). The test does not load `mech_red_wake.mjs`.
- Full build (`node content/build.mjs <scratch>/k107/build_rw`): it fails, and none of the failures is this module's. They were taken one at a time, with scratch-only Node load hooks that changed nothing on disk:
  1. `modules/equipment_art.mjs` (inside warfare, before this module): "equipment art is marked complete but 2 sprite(s) still use the frame: zin_red_robe_equipment, zin_red_robe_equipment_0". The robe's equipment sheets have no review line yet.
  2. `modules/forces.mjs`: "o.support is not iterable". The uncommitted edit to `tools/content/data/forces_templates.json` removed the `"support"` key from the first option of `barrow_host` and both options of `velkhar_grave_host`, instead of writing `"support": []`; `forces_ai.json` drops it from two AI targets in the same way. That is the owner of the battalion-grant data edit; this lane does not own the file. The fix is `"support": []` in those three template options (`forces.mjs` reads `t.support` of the AI entries too, so give those two targets `"support": {}`).
  3. `modules/forces.mjs`: "production: unknown archetype zin_red_robe_equipment in never". The same uncommitted `forces_ai.json` edit adds the robe to `production.never`, and the forces archetype check does not know a granted archetype. The same owner must fix it: drop the entry, or make the check accept granted archetypes.
  4. With those three bypassed in memory, the build ran `buildRedWake` (`red wake: {"traits":5,"ideas":2,"triggers":3,"effects":3,"events":3,"decisions":1,"categories":1,"robes":11,"pool":6}`), and `buildCharacters` accepted every court's red necromancer commander traits. It then stopped in `modules/countries.mjs` with "Oxur has no capital state" (expected until the map session seats Oxur). The passes after the country package therefore did not run on this module's files: late characters, the C3 reference scan, the duplicate-definition check, story wiring and the text scan. In their place, the builder's own `unknownCommands` vocabulary check (`lib/mech_court_lib.mjs`) found no unknown command in the staged effects, triggers, on_actions, events or decisions. The module's `wordProblems` and cp1252 checks passed at build time.
  No build tree was written (every run stopped before `staged.write`), and the scratch logs and hooks were deleted.

## MCP evidence

- `hoi4.reference_search` / `hoi4.reference_read`: the wiki's character modding page, which lists the unit leader trait arguments (`modifier`, `sub_unit_modifiers`), and the script constant page "In script values" (`constant:` in `country_event days`, `check_variable` in scripted triggers, set and multiply variable). The installed `common/script_constants/documentation.md` was read directly, as were the vanilla `common/unit_leader/00_traits.txt` header and its modifiers.
- `hoi4.script_validate`: the effect bodies (robe, recruit chain, variables, constants, timed ideas, Puvulan scope, scheduling) and the trigger bodies (`has_war`, `any_owned_state`/`is_controlled_by`, `check_variable` with a constant and with `num_divisions`, `has_manpower`, `has_political_power`, `has_country_flag`, `original_tag`, `custom_trigger_tooltip`) in country scope. Every command resolved with kind and scope supported. The result was `valid = null`: 13 effect and 3 trigger argument blocks are unchecked by design ("native argument block is not validated from prose documentation"). The event and idea ids were reported unknown only because the checkout holds no copy of the scratch output.
- `hoi4.decision_inspect` (mode compare, with the proposed decision, category, triggers and constants): the category is visible for OXU. Scenario `opened_first_robing` gives visible true, the novice check passing and cost 75 affordable. Scenario `not_opened` gives visible false. Scenario `pool_exhausted` (robings 6) gives available false. `has_manpower` stays unresolved, because the tool takes no scenario input for it, so the result is `DECISION_ANALYZED_PARTIAL`. The report hash is `55ee278d…`.
- `hoi4.event_inspect` (mode compare, namespace `zin_red_wake`, with the proposed events, on_actions and effects): 12 nodes and 12 edges were added and nothing was unresolved. Localisation was reported missing because the yml was not in the overlay (the test covers it). The report events 2 and 3 have plain ok options, which the tool calls dangling, as the precedent report events do. "No statically discovered caller" was reported for events 1 to 3: in a namespace selection the tool does not link the on_startup → scripted effect → `country_event` path, which the unit test asserts instead.
- Not used: `hoi4.probability_inspect` and the probability audit for the Robing weight (not requested; see the risks). Mode `lint` and mode `inspect` do not accept proposed sources, so mode `compare` was used.

## Approximations

- **Robed in Red**: "recover organisation and strength faster" is morale and organisation for organisation, and casualty trickleback for strength. "The fading far from the Ember Lands is halved" is attrition −15%, because the part 2 fading does not exist yet.
- **Green Fire and Purple Smoke**: "the slain of each battle he wins partly rise into his own divisions" is casualty trickleback +30%. No unit leader modifier adds the enemy's dead to a division. The two traits are mirror images, so neither colour is ranked above the other.
- **The Robe Stands Empty**: "cannot be killed in battle, only banished" is wounded chance −100%. Banishment (lairs, respawn) belongs to the perils build. "The army he leads does not break" is very high organisation and morale; no modifier forbids retreat.
- **Wake-Keeper**: "on the anniversary season" holds all year, because a trait modifier cannot follow the calendar. The Wake's spirit gives the seasonal strength on top.
- The traits and the Wake's spirits apply to the whole army a commander or realm fields, not to grave battalions alone. Land `sub_unit_modifiers` have no vanilla precedent and were not used.
- **The Wake's season** is Naisa (proposed; the day of Elzon's death is not established). "Cannot be kept" is "at war and an enemy controls one of Oxur's states" (the spec says "the Nezer hills occupied"). The Wake that cannot be kept does not yet shake the loyalty of red necromancers abroad, because that needs the perils build's minibosses.
- **The Robing** costs political power and manpower only. Section 5.2's essence and grave-field harvest wait for the perils build. Its result is always a character for Oxur, never for another Dominion realm, and the pool is fixed in order rather than created from a people.

## Open risks

- `casualty_trickleback` in a unit leader trait has no vanilla precedent (it is an army modifier, documented, and used as a sub-unit stat). If the game ignores it in a leader trait, Robed in Red, Green Fire and Purple Smoke lose the strength part silently. Check the trait tooltip in the Linux run.
- The trait icons are not made: the five traits use the engine's default trait art. This is art work for `hoi4_icon_artist`.
- The Robing AI weight has had no probability audit (part 8). `num_divisions` compared with a variable through `check_variable` relies on the dynamic variable that the installed documentation lists, "auto generated using the trigger".
- The localisation is written by the shared `yml` writer of `lib/core.mjs`, which emits `key:0`, as every module does; the project rule against `:0` is not applied by that writer.
- The robe equipment art blocks every full build until its review lines land (another worker of this lane).
- Oxur has no state on the map yet. Until the map session seats it, `country_exists = OXU` is false at the start, and neither the Wake nor Oxur's robes happen.

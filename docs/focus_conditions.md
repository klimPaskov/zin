# Focus and decision requirements the player can read

**Status:** the owner's ruling of 21 November 2026 ("Unavailable focuses should explain why they cannot be selected", `docs/specs/owner_brief_20261121.md`) and CLAUDE.md section 2 rule 7, carried to decisions and missions by the interface audit's fault 2 (`docs/plans/audit_20261121/interface.md`, 23 November 2026).
The focus sentences are the lead's (21 November 2026); the decision sentences were written by a localisation subagent for interface lane A and reviewed by it (23 November 2026).
Both are checked on generator output only, not yet in a running game.

## What it does

Before the focus change, 1,804 conditions in the `available` and `bypass` blocks of 111 focus files showed the player a raw identifier: 967 flags (for example `zin_golden_king_dead`), 362 variables and 475 scripted triggers.
Before the decision change, 276 conditions in the `available` blocks of 18 decision files did the same (104 flags, 86 variables, 86 scripted triggers), and more stood inside scope blocks such as `any_owned_state` and `FROM`.
Every one of them now reads as a sentence in the world's words, for example "The Golden King is dead", "The court's corruption is below 51", "Temple Favour at court is below 70", "The Kindred of the Woods has been formed", "A charter was reissued too recently", "Noris holds the Rift Road" or "From 1 Glernaen 4A 1750 (at the standard story pace)".
The later shared trees of `modules/focus_kinds_a.mjs`, `_b` and `_c`, which already wrote their own tooltips, are unchanged.

## How it works

1. **The focus table** `tools/content/data/focus_conditions.json` holds one pair of sentences for each country flag (58), global flag (67), scripted trigger (244) and raw snippet (10) that a design tree tests in a visible block, and a noun for each of the 65 variables. The second sentence of a pair is the negation and is written only where a tree negates the condition. A sentence names no secret before its reveal (`SECRET_WORDS` of `lib/mech_court_lib.mjs`), no superseded faction name (`data/banned_words.json`; the factions are the Oath of Parim, the Sounding Whale, the Kept Fire, the Eighth Well, the Bronze Ox, the Hearth-Iron, the Shadowless Noon, the Pine Crowns, the Upturned Diadem, the Bound Spears and the Kindred of the Woods), and a state by its name (`[192.GetName]`). A noun listed in `plural` takes "are" ("Our stores are above 50").
2. **Voices.** `voices` in the same file replaces words that some tree families never say: a regional tree speaks of the temple lord, never the Deliverer (K56); the Cold Lands tree speaks of the southern wanderer, never the stranger.
3. **The compiler** (`tools/content/modules/focus_compiler.mjs`, `visibleConditionLines`) writes each such condition of `available` and `bypass` as `custom_trigger_tooltip = { tooltip = <tree prefix>cond_<kind>_<name>[_not] <the real test> }` and puts the sentence in the tree's localisation file. Engine-worded conditions (a completed focus, a spirit, a war, a country, a government, a subject, a stability level) stay plain, and `or`, `and` and `not` keep their shape around tooltipped children. A condition with no sentence stops the build with a list. `allow_branch`, which the game never shows, keeps plain conditions.
4. **Decisions and missions.** Eighteen modules write decision files as text, so one pass, `tools/content/modules/decision_conditions.mjs`, runs in `build.mjs` after every module has staged its files and before the text sweep. It reads each staged `common/decisions/*.txt`, and in every decision's `available` block wraps each has_country_flag or has_global_flag of an unlocalised flag, each check_variable or has_variable, and each call of a staged scripted trigger as `custom_trigger_tooltip = { tooltip = zin_dcond_<kind>_<name>[_not] <the condition as written> }`. Its sentences come from `tools/content/data/decision_conditions.json` (37 flags, 11 global flags, 38 triggers, 11 variable nouns, 34 raw conditions), then from the focus table. The decision table words every condition so it reads right in any scope ("The realm is the crown of Aenor"), because a scripted trigger may stand inside `any_country` or `FROM`. A `NOT` round one condition takes the negated sentence, `AND`, `OR`, `NOT` and scope blocks keep their shape, and a scripted trigger whose whole body is `custom_trigger_tooltip` or `hidden_trigger` speaks for itself. A threshold written a hair off a whole number (`> 19.99`) reads as the number it means ("is at least 20"). The sentences are staged as `localisation/english/zin_decision_conditions_l_english.yml`. A condition with no sentence stops the build with the list. `visible` and `allowed`, which the game never shows, are untouched.
5. **The build checks** in `tools/content/checks/focus_tooltips.mjs` are late gates of `build.mjs`. `checkFocusTooltips` fails on a has_country_flag or has_global_flag without a localisation key, a check_variable or has_variable, or a call of a staged scripted trigger in any focus's `available` or `bypass` outside `custom_trigger_tooltip` or `hidden_trigger`, whichever module wrote the file; `checkDecisionTooltips` applies the same rule to every decision's `available`. On the applied tree of 22 November the focus gate reports none in 1,685 blocks, and the decision gate 276 before the pass and none in 493 blocks after it.

## Evidence

- Partial scratch build of the focus compiler: 111 trees, 5,471 focuses, every condition has its sentence.
- `hoi4.focus_inspect` on scratch roots, before and after, for `zin_aenor` and `zin_regional_dondor`: the same diagnostics and the same layout verdicts (pass, review) before and after; the reference errors both report are icons and ideas the slim scratch roots do not carry.
- The decision pass run over the applied tree's 18 decision files: 271 conditions wrapped, 187 sentences, none missing, and the decision gate clean afterwards. `hoi4.script_validate` could not be run on the result: the HOI4 agent tools server failed to list its tools in that session.
- Tests: `tools/content/focus_tooltips.test.mjs`, `tools/content/decision_conditions.test.mjs`, the synthetic trees of `focus.test.mjs` (their sentences in `fixtures/focus/conditions.json`), and the text rules of the focus test files.

## Icons

None.

## Future plans

- The sentences of a meter could show its current value (`[?zin_court_corruption]`) beside the threshold.
- A tree spec could carry its own sentences next to its triggers, so a new tree brings its words with it instead of the shared table.
- Ideas with an `available` block (laws, advisers) and the `bypass` of decisions could take the same pass; neither has been surveyed.

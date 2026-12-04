# Creature realm behaviour

The AI behaviour of the creature realms (decision K94, wave W5 of [additions_content_plan.md](plans/owner_review_20261105/additions_content_plan.md)). Source of the codes: [creature_realms.md](plans/owner_review_20261105/creature_realms.md). Builder: `tools/content/modules/behaviour.mjs`, data `tools/content/data/behaviour.json`, tests `tools/content/behaviour.test.mjs`. Helpers are listed in [zin_dynamic_effects.md](zin_dynamic_effects.md).

## What it does

Every realm of a creature kind (and every subject realm with an overlord) has one **behaviour code** from its roster row. The code decides how the AI treats alliances, war, raids, courting and expansion. The layer steers posture, timing and diplomacy. It never names a war target: a realm's wars come from its own focus tree and decisions, whose `conquer`, `declare_war` and wargoal values climb over the layer's brakes.

| Code | Name | The AI |
| --- | --- | --- |
| H | Isolated and hostile | seeks no alliance and answers no call to arms, defends home, starts a war only for states it claims (brake -120) |
| R | Raider | raids only while its season or timing window is open (brake -200 outside it), seeks no alliance, never annexes |
| T | Trader or guide | courts the nearest great realm, sells it access and docking, starts no war (brake -150) |
| V | Vassal of a great realm | stays friendly to its overlord and does not man the overlord's border with the overlord's enemies: it joins the overlord's wars only in its own region |
| X | Grows through the story | acts as H (V when it has an overlord) until the story flag, then presses on the realms of its own kind to a cap of states |

## How a realm gets its code

`resolveRealm` reads the raw roster row (`tools/content/data/world/roster.json`), in this order:

1. The `behaviour` string: `H`, `R`, `T`, `X`, or `V <overlord tag> [then X]`. The tag must be the row's overlord.
2. Else an `overlord` with a subject type of `behaviour.json` `subjectTypes` that is automatic (chartered dominion, tributary, protectorate, vassal): V. A sworn realm is not automatic, because the Southern Dominion's own mechanic (`zin_dominion.txt`) owns its wars; only an explicit V code gives it the rule.
3. Else the code of its `kind` (`kinds` in the data file, with `kindAlias` for variants such as "Kaar (iron)").
4. Otherwise the realm has no behaviour and keeps the ordinary layers (`zin_default_*`, the path and the mechanics).

X is held to its base until the story flag: V when the row has an overlord, otherwise H. Only realms the builder makes (`countries`) get a line; a row still in `additions` is picked up when it moves to `realms`.

## Step by step

1. **Build.** `buildBehaviour` resolves the built realms and writes the files below. It fails on an unknown kind, a malformed code, a V code that names another realm's tag, or a patron that is not a built realm.
2. **Start.** `on_startup` (`common/on_actions/zin_behaviour.txt`) runs one country scope per realm: it sets the flags, adds the hidden idea of the code and seats the habitat.
3. **Daily.** The engine evaluates the plans (`enable`/`abort`) and the strategy blocks (`enable`, `abort_when_not_enabled`) on the flags. No `on_daily`, `on_weekly` or world iteration is added.
4. **Story.** A focus or event calls `zin_behaviour_x_awaken = yes` for an X realm; the base plan drops out and the X plan, chain and cap take over.

## Flags, ideas, plans and strategies

Country flags set at start: `zin_behaviour_h|r|t|v` (current code), `zin_behaviour_x` (an X realm) and `zin_behaviour_x_awake`, `zin_timing_night|winter|full_moon|covert`, `zin_homebound`, `zin_patron_<realm key>` (the patron of a T realm, the overlord of a V realm), `zin_chain_<key>` (an X realm's own chain flag), `zin_kind_<kind>`.

Hidden ideas (`common/ideas/zin_behaviour.txt`): one per code plus `zin_behaviour_idea_covert`. They carry only AI modifiers, the one tag-free way to steer alliance desire: `ai_get_ally_desire_factor`, `ai_join_ally_desire_factor`, `ai_call_ally_desire_factor` (vanilla precedent: the Danish, Czechoslovak and Australian ideas), `ai_badass_factor`, `ai_desired_divisions_factor` and the `ai_focus_*_factor` postures.

Plans (`common/ai_strategy_plans/zin_behaviour.txt`): `zin_behaviour_plan_h|r|t|v|x`, chosen by the flag of the code. Each carries a research bias and the code's standing strategies. H and V abort on `zin_behaviour_x_awake`.

Conditional strategies (`common/ai_strategy/zin_behaviour.txt`):

| Block | Enabled by | Strategy |
| --- | --- | --- |
| `zin_behaviour_raid_closed` | R and `zin_behaviour_raid_open` false | `avoid_starting_wars` -200 |
| `zin_behaviour_covert` | `zin_timing_covert` | `avoid_starting_wars` -400 |
| `zin_behaviour_homebound` | `zin_homebound` | `avoid_starting_wars` -1000, `force_concentration_factor` -100 |
| `zin_behaviour_x_cap` | awake and `num_of_controlled_states` at or above `zin_behaviour_x_cap` | `avoid_starting_wars` -300 |
| `zin_behaviour_court_<key>` | T, `zin_patron_<key>`, the patron exists | `befriend` 100, `diplo_action_desire` improve_relation 100, `diplo_action_acceptance` military_access and docking_rights 100, each toward the patron |
| `zin_behaviour_bond_<key>` | V, `zin_patron_<key>`, the overlord exists | `befriend` 100, `dont_defend_ally_borders` 100 toward the overlord |
| `zin_behaviour_x_chain_<realm>` | awake, the realm's chain flag, below the cap | `conquer` 60 on the adjacent realm of its kind in the chain, 30 on the others |

The ids are the roster's own data (patrons, overlords, kin). No trigger names a tag.

## Timing variants

| Variant | Kinds | Window | Clock |
| --- | --- | --- | --- |
| night | trolls | the dark of the moon | `global.zin_world_magic_week` = 0 |
| winter | Koldrok (ice trolls) | the deep winter | `zin_cold_winter_season` (the Cold Lands season clock) |
| full moon | Ulvkarn (wolf-cursed clans) | the full moon | `global.zin_world_magic_week` = 2 |
| covert | Rudthel (blood nobles) | always | they never declare a war and draw almost no threat (`ai_badass_factor` 0.01) |
| default raider | every other R realm | every season but the deep winter | the same winter flag |
| homebound | Kuthar | never | never leave home (no war, no push) |

The weekly magic tick (`zin_world.30`, `modules/world_magic.mjs`) keeps the counter at 1, 2, 3, 0 over its four-week month, so no new clock or hook exists. HOI4 has no hour of the day; "night" is therefore the dark of the moon, a decision recorded here. `zin_behaviour_raid_open` is the single reader: the kind focus trees give raids, wars and border focuses weight 0 unless it is true for an R realm.

## Dominions and overlord rules

Rows with an overlord and an automatic subject type (the thirteen chartered dominions of Aenor, Dark Gate, Teste, Tirlan, and the additions Arcedor, Leimon, Infous, Eronola, Perlona and Brakurg) are V realms. The V rule: friendship toward the overlord, `dont_defend_ally_borders` against it (the subject does not man the overlord's border with the overlord's enemies, so it fights where its own borders meet the enemy), a standing brake of -100, and a defensive posture. The autonomy rules (`can_decline_call_to_war = no`) are unchanged: the subject is still at war with its overlord's enemies, but the AI keeps its levies in its own region.

## Habitat (`zin_hab_*`)

Every kind has a home bonus and an attrition penalty outside its habitat. Data: `habitat` in the data file (a default, overrides for Kuthar, Nyelith, trolls, Koldrok, Nurioth, Zhavesh, Hoolshiin and Kaar); script constants `zin_behaviour_hab.<kind>_out_attr|speed|supply|enemy`.

- The **habitat** is the states a realm of the kind owns at start: `zin_hab_seat_realm_<kind>` calls `zin_hab_seat_<kind>` on each, which sets the state flag `zin_hab_<kind>` and adds the state modifier `zin_hab_home_<kind>`.
- **Home bonus** (`zin_hab_home_<kind>`, acts only while the controller carries `zin_kind_<kind>`): `army_speed_factor_for_controller`, `local_supplies_for_controller`, `enemy_attrition` (intruders suffer).
- **Outside:** the realm carries the country modifier `zin_hab_outside` (`attrition` from the variable `zin_hab_out_attr`). The home modifier's `attrition_for_controller` is the negated value, so the penalty applies everywhere except in the habitat.
- All values are variables read by the dynamic modifiers; `force_update_dynamic_modifier` refreshes them at seating.

The bestiary's habitats beyond a realm's own states (Troll Forest, Umbravel, the glaciers) set the same state flags later.

## Interaction with other systems

- **Peoples (W1).** The layer reads a row's `kind`, never the people. A kind that W1 adds to a row (Tinton, Esiurth, Shindor, Hardfich, Tumo, Finingrenros, Modhi Rodirik) takes its code from the kind table with no further change.
- **Focus trees (W4).** The trees read `zin_behaviour_raid_open`, the code readers and call `zin_behaviour_x_awaken`; the hand-over names are in the session notes `w5-ai-behaviour-hooks.md`.
- **Story AI.** The path's tier rules (`zin_path_peace_<tag>` prepare_for_war -50), Grey Ford and Parim blocks and the plans `zin_<tree>_historical` stay as they are; they name tags of realms that are not creature realms. The layer's brakes are below the story's values (150 to 800).
- **Generic layer.** `zin_default_*` give role ratios per people; the layer adds none of those. Research multipliers of the layer and of `zin_default_plan_*` multiply.

## Audit

Run of 8 November 2026 (subagent `hoi4-ai-probability-auditor`, scenarios at 1748.3.1, a realm with the stated flags; the before state is the mod tree without the layer, which edits no existing weight, so no pre-edit copy of a weight file was needed). The staged files audited were the all-realms fixture build of the generator.

**Tool limits.** `hoi4.probability_inspect` with `ai_strategy_factor` found no weighted surface in flat `ai_strategy` values behind an `enable` (code `no_weighted_surfaces`, on the layer's and on an existing file), and the staged files outside the workspace could not be read. Every number below is therefore a hand calculation of the additive score from source, not a probability or a draw chance, and no tool compare was possible. Hidden-idea `ai_*` modifiers and `avoid_starting_wars` have no adapter.

| Scenario | Pair | Before | After |
| --- | --- | ---: | ---: |
| H | `avoid_starting_wars` | 0 | -120 (a focus `conquer` of 150 nets +30, 100 nets -20) |
| H covert | `avoid_starting_wars` | 0 | -520 |
| H homebound | `avoid_starting_wars`, `force_concentration_factor` | 0, 0 | -1120, -115 (a story `conquer` of 800 nets -320) |
| R summer / deep winter | `avoid_starting_wars` | 0 | 0 / -200 |
| R night, weeks 0 to 3 | `avoid_starting_wars` | 0 | 0 / -200 / -200 / -200 |
| R full moon, weeks 0 to 3 | `avoid_starting_wars` | 0 | -200 / -200 / 0 / -200 |
| R winter, flag off / on | `avoid_starting_wars` | 0 | -200 / 0 |
| T of Aenor | `befriend` AEN, `diplo_action_desire` improve_relation, `diplo_action_acceptance` military_access and docking_rights, `avoid_starting_wars` | 0 | 100 each, -150 |
| V of Aenor | `befriend` AEN, `dont_defend_ally_borders` AEN, `avoid_starting_wars` | 0 | 100, 100 (binary), -100 |
| X asleep (H base) | `avoid_starting_wars` | 0 | -120 |
| X awake below the cap | `avoid_starting_wars`, `force_concentration_factor`, `conquer` | 0 | 0, +20, 60 on the adjacent kin and 30 on the others |
| X awake at the cap | `avoid_starting_wars` | 0 | -300 (the chain is off) |

`force_concentration_factor` before is 0 to +35 from the doctrine blocks of `zin_default_doctrines.txt`. Same-pair stacks with existing blocks: Kunhrim `befriend` AEN 130, Tirlan `befriend` HIR 140, Cold Lands clan realms up to 125 toward CLD, Sun-elf realms up to 120 toward GAA, a stranded realm of Aenor up to 200. All pair totals stay under the cap of 1,000 (highest: `befriend` MAG 440). The layer overlaps no `zin_default_*` block, and a realm has exactly one code, so a court and a bond never sum.

**Findings and what was done.**

1. *Error, fixture only:* the all-realms fixture names tags the tree does not hold yet. The shipped build resolves only the built realms (today the 16 subject realms), and the layer ships with the build that makes the additions.
2. *Decided (lead, 9 November 2026):* a targetless brake may exceed the limit, and spec 02_ai_defaults 2.1 now says so, with the reason that it gates no target. `avoid_starting_wars` at -120, -150, -200, -300 and -400 and -1000 sits outside the 100 limit of the magnitude rule, and a conservative ledger that sums every block of the pair reads -2270 (the flags are exclusive: one code per realm, the covert and homebound marks only on H realms, the raid brake only on R). The spec's AIC10 check is not built; when it is, it skips the magnitude rule for a targetless `avoid_starting_wars` or `force_concentration_factor` and still counts it in the ledger.
3. *Warning:* `zin_behaviour_x_awaken` has no caller until the Nurioth and Taxum trees (W4) call it (named in the hand-over note).
4. *Note:* waking an X realm clears its H or V flag by design, so a V-based X realm (Talsel, Noquis) leaves its overlord bond and brake; the doc says so.
5. *Fixed:* the cap block fired on an unset cap variable (0); it now requires `zin_behaviour_x_cap` above 0.
6. *Fixed:* the chain blocks carry the peace-era gate (`NOT = { zin_ai_era_peace = yes }`), as spec 2.1 rule 2 asks.
7. *Fixed:* `dont_defend_ally_borders` is binary and covers the overlord's border with the overlord's enemies; the wording says so.
8. *Note:* the covert brake (-520) is beaten by a story `conquer` of 520 or more and the raid brake (-200) by 200 or more; the homebound brake is not. This is the intended order: only Kuthar can never be sent to war.

Unresolved: how the engine turns a net `conquer` and `avoid_starting_wars` score into a declared war (per target or overall), whether a plan's `weight` scales its embedded strategies (it is 1 everywhere), and the effect size of the hidden-idea modifiers; probes 3 to 5 below check them in a window.

## Icons

Two modifier pictures are registered in `interface/zz_zin_behaviour.gfx`: `GFX_modifiers_zin_hab_home` (art `hermitage_hills`) and `GFX_modifiers_zin_hab_outside` (art `footprints_snow`), both from the icon catalog (`gfx/interface/ideas/zin/`). Dedicated pictures per kind (the bestiary's `GFX_modifiers_zin_hab_<id>`) belong to the icon lanes; the sprite names stay.

## Probes for the Linux window (not run: the window belongs to another lane)

1. Do `attrition` (country) and `attrition_for_controller` (state) add in one percentage, so that the relief cancels the penalty at home?
2. Does a plan with `enable` on a flag set by `on_startup` become active on day 1?
3. Do `ai_get_ally_desire_factor` -100 and `ai_join_ally_desire_factor` -100 keep an H realm out of every faction in an observer run?
4. Does `dont_defend_ally_borders` keep a chartered dominion's divisions off Aenor's fronts?
5. Does `avoid_starting_wars` -120 plus a focus `conquer` of 150 produce a war, and 100 not?
6. Does a variable-driven state dynamic modifier update after `force_update_dynamic_modifier` in an `every_owned_state` loop at startup?

## Future plans and suggestions

- **Nearest great realm by distance.** The T patron is the great realm of the region (`court` in the data). When the seated map is final, compute it from capital positions and keep `override` for exceptions.
- **War targets.** Raiders and awake X realms could take targets from a monthly pass over flagged realms only (`zin_story_ai_month`), once the owner allows a world iteration; until then targets come from the kind trees.
- **Habitat beyond the realm.** Mark the bestiary's habitats (Troll Forest, glaciers, the dead wood) with the same state flag and let the AI avoid them through `front_unit_request` state triggers.
- **Hosted kinds.** Halgairi, Hiravorn, Thyliel and the krors have no realm; their host realms could carry a flag-gated block that uses the same readers.
- **Raid peace terms.** A raider's peace desires could prefer tribute over states (`ai_peace`), so "never annexes" holds in the peace conference too.
- **Per-kind icons.** One picture per kind for the home ground.

## Simplifications and open items

- No war target is named by the layer (see above).
- The attrition relief and the AI modifiers are unverified in a live window (probes 1 to 6).
- "Night" is the dark of the moon.
- The two modifier pictures reuse catalog art.
- The kind and chain data cover the kinds of the 8 November roster; a new kind needs a row in `behaviour.json` (the build fails otherwise).

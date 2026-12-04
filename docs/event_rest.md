# Events that do not interrupt: the court session and event rests

**Status:** the owner's ruling of 21 November 2026 ("Fix spammy events, including A Feast of the Golden Court and the Seal Keeper's Council ... Events should be meaningful and should not repeatedly interrupt gameplay without purpose", `docs/specs/owner_brief_20261121.md`).
The mechanism below is the lead's design of 21 November 2026, proposed.
It is checked on generator output and with the offline probability tools only; nothing here was seen in a running game.

## What it does

Before this change Aenor's seven court events each fired by their own mean time while the Golden King lived, about 5 to 12 pop-ups a year by the offline model (more while the court was gilded and the Council dominant), for five to ten years, and 21 of the mod's repeatable mean-time events had no guard.
Now Aenor meets at most about three court scenes a year, each a choice whose effect on the court's hidden values its tooltip states, and no scene comes back before the others have had their turn.
Every other event that fires by its own mean time rests after it fires.

## How it works

1. **The court session** (`tools/content/modules/mech_aenor.mjs` `courtSession`, data `tools/content/data/mech_aenor.json` "court").
   - The court scenes `zin_aenor.10`, `.11`, `.12`, `.20`, `.21`, `.151`, `.152` are triggered only.
   - The hidden monthly pulse `zin_aenor.2` runs `zin_aenor_court_session` when the timed flag `zin_aenor_court_rest` is gone, the Golden King lives and the plot is hidden.
   - The session picks one open scene by weight through a `random_list` (an option is zeroed by `modifier = { factor = 0 ... }` when its scene is seen or its gate fails), sets the seen flag `zin_aenor_court_seen_<id>`, fires the scene and rests `constant:zin_aenor_court.rest_days` (120) days. The first session waits `first_days` (60), set by the startup event.
   - A scene is open while it is unseen and its gate holds (`zin_aenor_court_scene_<id>`). The scandal needs the gilded court, the Seal-Keeper's Counsel needs the dominant Council and counts twice while it is so, the two warnings have their dates.
   - When no scene is open the round starts over by clearing the seen flags; Warnings from Mirolon and Tales of Black Ships are once scenes and are never cleared.
2. **Event rests** (`tools/content/lib/event_rest.mjs`, data `tools/content/data/event_rest.json`, constants `common/script_constants/zin_event_rest.txt`).
   - `restGuard(id)` adds `NOT = { has_country_flag = <key>_rest }` to the trigger; `restSet(id)` sets that timed flag in the immediate for `constant:zin_event_rest.<key>` days through the temporary variable `zin_rest_days` (a timed flag's `days` takes no constant).
   - Used by `zin_aenor.101` (365 days), `zin_leren.15` (730), `zin_leren.50` (1095), `zin_leren.80` (365), `zin_east.15` (365), `zin_east.36` (730), `zin_elves.20`, `.21`, `.22` (1095 each), `zin_afrit.90`, `.91`, `.92` (730), `zin_cold.31` (730), `zin_mistake.4` (365). The reason of each is written beside its value.
3. **The build check** `tools/content/checks/event_guards.mjs` (run by `build.mjs` among the late gates) fails on a visible event with a `mean_time_to_happen` and none of `fire_only_once`, a seen flag or a rest (a flag its trigger requires absent that the event itself sets in its immediate or in every option). On the applied tree before this change it reports exactly the audit's 21 events; on a partial scratch build of the seven touched modules it reports none of the 20 repeatable events left.

## The triggers the audit left unverified

- Lerendor: `zin_leren.15` holds for as long as the strait treaty is in force with tolls at level 2 or more, `.50` inside its tale dates once the fishermen were heard, `.80` while the union's cohesion is 25 or less. Each could hold for years.
- East: `zin_east.15` alternates between Noris and Stabilo by `global.zin_east_wells_turn` while the rivalry is 60 or more; `zin_east.36` needs only the south court, so it held for the whole game.
- Elves: `zin_elves.20` and `.21` hold whenever Herrodon and Andos Enda are both at peace, `.22` whenever the dragon keeper is a magical realm and both are at peace: for most of a game.

## Repeatable decisions that fire events (the audit's 44 without `days_re_enable`)

Read one by one on the applied tree.
- 31 set, in their own effect, a flag that their `visible` or `available` rejects: they are taken once or behind their own cooldown flag (for example the five charter reissues set `zin_aenor_charter_cd`).
- 10 are limited by what their event or scripted effect does: `zin_dark_one_fire` and `_hard` annex their target, `zin_deep_yield_the_old_blame` sets `zin_deep_blame_answered` through `zin_deep_blame_answered`, `zin_dominion_descend_again` sets `zin_volgan_abyss_wait`, `zin_east_concord_of_the_roads` signs the concord its `available` rejects, `zin_kind_kuthar_send_the_herald` needs the herald's idea gone, `zin_kind_kuthar_wake_the_king` counts kings to three, `zin_kind_kuthar_recall_the_host` needs the host recallable, `zin_west_choose_course` sets a route flag its `visible` rejects, `zin_world_corrupt_dragon` counts bound dragons to its maximum.
- 2 are the player's own repeated choices with a price and an active period (`days_remove`): `zin_kind_giant_holds_keep_the_high_ground` (365 days), `zin_kind_baazir_send_the_scouts` (70 days); they fire no event to another country.
- `zin_east_report`, the Afrit hub's report for the player (cost 0, AI weight 0), now rests 30 days (`days_re_enable`, data `mech_regions_east.json` `report_cooldown`).

## Probability evidence (audit-patch-compare)

Run by the read-only probability auditor on 21 November 2026 with `hoi4.probability_inspect` and `hoi4.probability_analyze` on two scratch roots (before: the applied tree; after: the partial build), event-file hashes verified.
- Court, before: about 5.2 scenes a year at the start and 12.0 with a gilded court and a dominant Council (the seven mean times summed while their triggers hold). After: at most 365/120, about 3 a year.
- First session, by the random list: at the start Feast, Offices for Sale and Gifts from the Houses one in three each; with a gilded court and a dominant Council the Seal-Keeper and the Mirolon warning 22 % each, the others 11 %.
- The other events keep their mean times; the rests cut their repeats, by the auditor's derived bound from about 0.35 to 2.1 a year to about 0.19 to 0.68 a year (`zin_aenor.101` stays the most frequent).
- Unresolved in the offline model: timed flags and rests (it cannot model them, so the repeat reduction is derived, not measured), several helper triggers (`zin_leren_treaty_in_force`, the tale dates, `owns_state`, `any_subject_country`, a foothold actor for `zin_afrit.90`, sub-terms of `zin_cold.31`).
- The after root also differed in lines that later build modules add or rewrite (the news reach `show_major` blocks, late characters' `has_global_flag = zin_in_play_*` gates, super-event lines, icon remaps). Those come from the partial build stopping before those modules, not from this change.
No AI weight, option chance or decision weight was changed.

## Icons

None. The court scenes keep their pictures.

## Future plans

- The rests could shorten under a fast story pace and lengthen under a slow one (`global.zin_story_pace`).
- Other courts (Lerendor's estates, the Dark Lands' moot) could take the same session form, one scene a season drawn from their own pool.

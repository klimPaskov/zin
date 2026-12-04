# Noris focus tree audit (report only)

Date: 4 December 2026.
Scope: the reworked Noris tree as compiled into the scratch build, `common/national_focus/zin_noris.txt` (238 focuses, tree `zin_noris`), with its decisions, events, scripted effects and localisation.
No repository file was edited, the game was not launched, and the compiled files were not changed.

## Evidence and limits

- The compiled focus file was parsed into 238 focus records (prerequisites, mutual exclusions, allow_branch, available, bypass, AI, rewards, flags, events and calls).
- Structural checks run on that parse: prerequisite targets, duplicate ids, icon definitions, focus localisation keys, custom tooltip keys, mutual-exclusion symmetry, every reward call against its definition.
- Flag readers were searched across every compiled text and localisation file in the scratch build.
- Decision references were checked against the 45 decisions in `common/decisions/zin_noris_rework.txt`.
- MCP `hoi4.focus_inspect` (treeId `zin_noris`) was run as required. It read a different tree: the applied repository tree, with 112 focuses, 31 columns by 14 rows, verdict `pass`, and exclusive-reconvergence metric D3 = 0. That is not the 238-focus scratch build described in the brief, so its pass does not cover this build, and the parent's earlier figures (52 by 28, verdict `review`) were not reproduced. The inspector therefore does not confirm the layout of the build audited here.
- `hoi4.focus_render` was not run on the scratch build. The layout of this build is unverified by MCP and needs a render of the scratch build by the parent.
- The probability route (`hoi4.probability_inspect` and `analyze`) was not run. The AI findings below are source-level only and need `hoi4_ai_probability_auditor` baselines before any weight changes.
- Readers were counted by `has_*flag` text. A flag read only through a variable or a dynamic name would be missed, so the "no reader" list is a strong signal, not proof.

## Blockers

No blocker was found by the structural checks on the 238-focus build.
Checked and clean: no dangling prerequisite; no duplicate focus id; every focus has a name, a description, and every custom tooltip key; every icon has a `.gfx` definition; mutual exclusions are symmetric in all 24 pairs; every reward call resolves to a definition; every "Opens the decision" tooltip names a real decision (decision titles carry a suffix, see section 4); the 10 pending rows are not referenced by any compiled focus, decision or event.

## Route coverage (spec R1 to R13 against the compiled build)

| Route | Compiled | Status | Notes |
| --- | --- | --- | --- |
| Trunk (8) | desert_throne, the_war_of_the_seven_wells, wells_of_the_south, gathering_of_the_clans, salt_road, noris_treaty, riders_of_the_sand, temples_and_gold | present | No issue. |
| R1 War of the Seven Wells | the_war_of_the_seven_wells to the_peace_of_the_seven_wells | present, with reconvergence | Treaty and Axe turns both reach the_peace_of_the_seven_wells (`zin_noris_the_peace_of_the_seven_wells`). See Important 2. |
| R2 Hall of Running Water | the_well_keepers_seal / tent_moot to the_hall_without_walls | present, with reconvergence | Seal and Moot rejoin through OR joins at one_crown_many_tents, the_succession_of_the_wells and the_hall_without_walls. |
| R3 Seven Tribes | tribe_ushqaar to tribe_dhuraq, the_seven_channels_sworn, the_tribes_ride_as_one | present, event-only tribe focuses | Each tribe focus only calls `ROOT = { country_event }`; the `tribes_heard` variable is read by the AVAIL of the_seven_channels_sworn but its setter was not verified. |
| R4 Caravan Roads | salt_road to ushqaar_queen_of_roads, the_great_caravan, the_road_moot | present, with reconvergence | Road-Oath and Toll War rejoin at ushqaar_queen_of_roads. |
| R5 Oath of the Wells | carry_the_oath_east, keep_the_oath_at_home and their children | present, with reconvergence and dead flags | Both turns rejoin at the_poisoned_well and the_oath_sworn_again. Flags oath_carried and oath_home have no reader. |
| R6 Under-Channels | the_under_channels to the_caves_sealed (chain) | present | Saltpetre and thunder branches exist. |
| R7 Strange Neighbours | the_strange_neighbours and its turn children | present for Yaalkhoor, Nuurkhaar, Zaahduum; pending for Rakhud and Shaarud | Rakhool (safe_passage_by_night and passage_paid) present. Pending rows absent as designed. |
| R8 Oases | oasis_keepers to the_charter_courts and baarzuun | present | Fine. |
| R9 Eighth Well | open_the_treaty, the_open_league or a_league_of_seven_wells, the_eighth_well_crowned | present, with reconvergence and dead flags | Both league turns rejoin at treaty_levies. league_open and league_closed have no reader. |
| R10 Riders | the_camel_corps, the_lance_schools or the_gourds_host, the_indigo_guard | present, with reconvergence | Lance and Gourd arms rejoin at the_long_ride. |
| R11 Temples and Gold | welcome_the_generous_friends or count_the_temple_gold, the_deeds_of_stravio, faith_and_treasury | present | deeds_known and houses_sworn have no reader. |
| R12 Question of the East | question_of_the_east to one_east_under_ushqaar, the_free_east, the_satrapy_ends | present | Three mutually exclusive lines plus a shared hub. |
| R13 Wars of the Roads | close_the_roads_to_stabilo to bring_the_riders_home | present | Gated by has_war_with STA. |
| Fifth Age band | the_age_after_the_lamp (root) and 36 children | 37 of the 40 planned | Three planned rows (the_red_well, the_red_well_holds_the_crossing, the_warm_decade) are pending. |

## Important findings

1. Dead turn flags. The following flags are set by focuses but no decision, event, scripted trigger or other focus reads them. Each turn therefore changes nothing beyond its one-time reward and the mutual exclusion. Each needs a consumer or a documented reason.
   - `zin_noris_league_open` (`the_open_league`) and `zin_noris_league_closed` (`a_league_of_seven_wells`).
   - `zin_noris_oath_carried` (`carry_the_oath_east`) and `zin_noris_oath_home` (`keep_the_oath_at_home`).
   - `zin_noris_road_lords` (`the_road_lords`) and `zin_noris_charter_masters` (`masters_of_the_charters`).
   - `zin_noris_heaps_law` (`the_heaps_untouched`).
   - `zin_noris_deeds_known` (`the_deeds_of_stravio`) and `zin_noris_houses_sworn` (`the_houses_under_the_oath`).
   - `zin_noris_route_deliverer` (`the_deliverers_sword`) and `zin_noris_free_east_first` (`the_free_east`).
   - `zin_noris_levies_doubled` (`oaths_of_the_tents`) and `zin_noris_protectorate` (`protectorate_of_the_sands`).
   - `zin_noris_scorched_wells` (`the_wells_behind_us`), `zin_noris_northern_watch` (`gondolins_watch`), `zin_noris_harbour_oath` (`the_harbour_mothers_oath`), `zin_noris_moon_truce_known` (`the_full_moon_truce`).
   - Focus-file-only readers: `zin_noris_saltpetre_found` and `zin_noris_client_road` (the latter gates `the_clients_road` and is acceptable).
   - Fix: give each listed flag a decision visibility, a scripted effect, or a timed modifier, or remove the flag. For the league and oath turns, add the faction or Eighth Well consequence the spec names.

2. Exclusive turns that fully reconverge (the skill's route standard). The reconvergence is an OR join onto one node with the same successor, so a player who takes either branch arrives at the same place.
   - R1: the_treaty_on_the_wells and by_the_axe rejoin at the_peace_of_the_seven_wells (`zin_noris_the_peace_of_the_seven_wells`, event zin_noris.15).
   - R2: the_keepers_decree and the_moot_of_seven rejoin at one_crown_many_tents and the_succession_of_the_wells; the_indigo_court and the_gourd_council rejoin at the_lie_goes_north and the_caravan_broker.
   - R4: offer_the_road_oath and the_toll_war rejoin at ushqaar_queen_of_roads (`add_ideas = queen_of_roads`).
   - R5: carry_the_oath_east and keep_the_oath_at_home rejoin at the_poisoned_well and the_oath_sworn_again.
   - R9: the_open_league and a_league_of_seven_wells rejoin at treaty_levies.
   - R10: the_lance_schools and the_gourds_host rejoin at the_long_ride.
   - Fix: keep each join only where the successor carries a distinct consequence, or give each arm its own successor and let the shared capstone carry the convergence. Reconvergence after the turn is the defect; the mutual exclusion itself is fine.

3. AI base weights that override the route. These need the probability auditor before change.
   - `zin_noris_kneel_to_the_king` base 500, `zin_noris_first_of_the_free_crowns` base 500, `zin_noris_when_the_king_falls` base 500, `zin_noris_one_east_under_ushqaar` base 500. These fire at once when available and skip the rest of the route.
   - `zin_noris_answer_the_coalition` base 300; `zin_noris_the_host_of_noris`, `zin_noris_march_west_with_the_king`, `zin_noris_free_riders_for_the_coalition`, `zin_noris_the_caravan_peace` base 200.
   - Fix: bring these to the 40 to 80 band used elsewhere, and add campaign-state modifiers (war state, footholds, dominance) so AI picks them only when they fit.
   - Unreachable routes: `zin_noris_raid_the_heaps` (base 5 and 0 under historical) and `zin_noris_undercut_the_gold_road` (base 8) are intentionally low, but no other route reads the lost turn, so the AI never takes the route's second half. Fix: record this as intended, or give the alternative route a campaign-state reason.

4. Repeated equipment dumps (skill 5.11). The mount stockpile is granted in three separate focuses: `zin_noris_the_camel_corps` (500 zin_mounts_equipment), `zin_noris_the_drovers_return` (400), and `zin_noris_the_camel_fairs` (300). Siege trains grant 100 catapults (`zin_noris_siege_trains`), and tech bonuses repeat in `the_saddlers_of_ushqaar`, `the_camel_lances`, `siege_trains` and `the_first_thunder_of_the_east`. Fix: convert the mount grants to one repeatable decision with a cooldown, or cap the total in a scripted effect.

5. Event-only tribe focuses (R3). `zin_noris_tribe_ushqaar` through `zin_noris_tribe_dhuraq` each call one event and set no flag. Verify that the events set the `tribes_heard` or `tribes_overruled` variable read by `zin_noris_the_seven_channels_sworn`; without a setter the AVAIL is always false. This check was not completed.

6. Localisation tooltips paraphrase decision titles. The focus tooltips say "Opens the decision Cut the Channel." but the decision's localised name is "Cut the Channel under [FROM.GetName]". The same applies to "Dig a Well in the Sand" (is "Dig a Well in [FROM.GetName]"), "Charter an Oasis" (is "Charter an Oasis in [FROM.GetName]"), "Court the Governors" (is "Court the Governor of [FROM.GetName]"), "Take a Governorate" (is "Take the Governorate of [FROM.GetName]"), "Send the Water-Judges" (is "Send the Water-Judges to [FROM.GetName]"), and "Open the Channel" (is "Open the Channel under [FROM.GetName]"). Fix: write the tooltip from the decision's own loc key, or drop the trailing name.

## Minor findings

1. Localisation key form. `localisation/english/zin_noris_rework_l_english.yml` writes every key as `key:0 "Text"`, which CLAUDE.md forbids (section 2, rule 5). Fix in the generator, not by hand.
2. Icon repetition. Distinct icons: 157, all defined. Repeats: `GFX_focus_zin_rune_stone` on 7 focuses (keep_the_oath_at_home, the_wells_of_the_basin, no_man_owns_the_water, the_heaps_untouched, the_oath_before_the_king, the_wells_after_the_lamp, the_caves_sealed); `GFX_focus_zin_chain_broken` on 6; `handshake_oath`, `alms_bread` and `concord_circle` on 5 each. Fix: reassign a few to route-specific icons.
3. Near-duplicate rewards. `the_wells_of_the_basin` and `the_wells_after_the_lamp` both open own wells and add accord 5; `the_channel_tithe` and `the_long_channel` both add accord 3; `the_keepers_renewed` and `the_oath_sworn_again` both add accord 10. Fix: differentiate the second grant or drop it.
4. Idea-only focuses. `the_wells_council` (treaty_council), `the_long_ride` (long_ride), `the_houses_of_healing` (temple_mending_halls), `eyes_on_the_priests` (watchful_court), `the_water_carriers` (water_carriers_spirit). Their ideas were not inspected; if they carry only stat percentages, add a mechanical hook.
5. Fourth Age count. The compiled Fourth Age runs ids 0 to 200 (201 focuses) against the addendum's 200. Check whether the trunk is counted once.
6. Band size. 37 of 40 planned focuses compile; the three pending band rows are `the_red_well`, `the_red_well_holds_the_crossing` and `the_warm_decade`.

## Localisation voice and banned terms

- No player-visible text names Afrit, the Hidden Council or Einar; those strings appear only in condition keys such as `zin_noris_cond_global_zin_afrit_king_of_east`, which are not shown.
- The phrase "Opens the mission The Treaty Kept" is correct; the mission `zin_noris_treaty_kept` exists.
- No implementation-history wording was found in focus or decision text.
- Each route's description voice reads as period-appropriate in the sampled lines; a full voice read was not done.

## Fifth Age gating

- The root `zin_noris_the_age_after_the_lamp` has `allow_branch = { zin_noris_fifth_age_open = yes }` and an `available` on the same trigger.
- Six band focuses repeat the allow_branch (the_lamps_heirs, the_high_kings_moot, the_clients_road, the_lamps_eastern_war, the_thunder_salt, the_roads_rebuilt chain children carry prerequisites only).
- `zin_noris_fifth_age_open` is defined in `common/scripted_triggers/zin_noris_rework.txt` and reads endings and the 1 March 1760 date.
- Recommendation: rely on the root allow_branch for the whole band and keep the repeated copies, since they are harmless.

## Pending rows

- The ten pending rows (`rakhuds_guides`, `shaaruds_melt`, `never_an_eighth_tribe`, `the_red_well`, `the_snow_sheds`, `ice_for_the_saraun`, `guides_of_both_sides`, `the_warm_decade`, `the_red_well_holds_the_crossing`, `take_the_deeds`) are absent from every compiled file, and no non-pending design row references them.
- No orphaned focus was found. A pending row that drops would strand a successor only if the successor's prerequisite list named it, and none does.

## High-priority fixes, in order

1. Give each dead turn flag in section Important 1 a reader, or remove it, starting with the league, oath and Deliverer routes.
2. Reconverging turns (Important 2): decide per join whether the convergence is intended and give the arms distinct successors where it is not.
3. Lower the 500 and 300 AI bases (Important 3) after a `hoi4_ai_probability_auditor` baseline, and add campaign-state modifiers.
4. Replace the three mount dumps and the repeated tech grants with one capped, repeatable decision (Important 4).
5. Confirm the tribe focuses set `tribes_heard` (Important 5).
6. Align the decision tooltips with the decision titles (Important 6).
7. Run `hoi4.focus_render` on the scratch build and rerun `hoi4.focus_inspect` against it, since the repository tree was inspected instead.

## Route risks and open items

- The MCP layout and D3 reconvergence evidence does not cover this build (section Evidence and limits).
- The probability route is required before any AI change; no baseline exists yet.
- Icon and wording items are low risk and can follow the high-priority fixes.

## Disposition (focus lane, 4 December 2026)

- Evidence and limits: the inspector and the renderer were run by the lane on the scratch build (238 focuses), not the applied tree; see `build_notes.md`, Layout.
- Important 1, dead turn flags: implemented. Each turn flag now has a reader in the rework, and the focus tooltip says what it changes.
  - `league_open`: a court at lean 40 may be invited into the Eighth Well (`zin_east_invite_to_league`, `invite_lean_open` in `data/mech_regions_east.json`).
  - `league_closed`: only courts of the South Lands may be invited.
  - `oath_carried`: a court the Water-Judges judge gains a goodwill opinion of Noris.
  - `oath_home`: while the tribes quarrel, the Accord falls half as fast.
  - `road_lords`: Escort a Caravan strengthens the Salt Road twice.
  - `charter_masters`: a chartered oasis gains infrastructure.
  - `heaps_law`: Buy the Cone's Sulphur gives back half its price.
  - `deeds_known`: Eyes on the Priests gives back half its cost.
  - `route_deliverer`: Strike the Caravans gives the army experience twice.
  - `levies_doubled`: the Muster of the Tents raises a second company, as its tooltip promised.
  - `scorched_wells`: the monthly tick dries an open well of Noris that an enemy holds, as its tooltip promised.
  - The harbour-mothers' oath tooltip now states what it does (the five-year gate on the crowning).
  - `free_east_first`, `protectorate`, `northern_watch` and `moon_truce_known` were removed; their focuses are read through `has_completed_focus` or open a decision.
- Important 2, reconverging turns: kept as designed. The inspector's D3 reads 0 on the scratch build. Every turn now leaves a lasting difference through its flag (above) or its idea, so the shared successor no longer erases the choice.
- Important 3, AI weights: routed to `hoi4_ai_probability_auditor` (`ai_audit.md`); no weight changed before its baseline.
- Important 4, mount dumps: The Drovers Return gives 3000 manpower instead of 400 mounts. The Camel Companies and the Camel Fairs keep their grants, which feed Raise Camel Companies.
- Important 5, tribe focuses: verified. The tribe events add to `zin_noris_tribes_heard`.
- Important 6, decision tooltips: the seven targeted decisions are named in plain words ("Opens the decision to cut the channel under a neighbouring state.").
- Minor 1, `key:0`: the shared builder writes every rework file in this form (Aenor, Coldor and Mirolon too); not a Noris defect, left to the builder's owner.
- Minor 2, icons: handed to the assets lead with the badge set in Aenor's cut-out style.
- Minor 3 to 6: queued; the near-duplicate accord grants and the idea-only focuses stay as they are until the next pass.

# Major reworks: old-tree flags that other systems read (lore lane, 28 November 2026)

From a scan of each major's compiled tree (common/national_focus/zin_<id>.txt): every set_country_flag or set_global_flag, and the files outside the tree (common, events, interface, docs/specs/04_mechanics) that name it. The builder keeps each flag, set by the reworked focus that carries the old one's meaning, or changes its readers in the same change. 'named' means the plan already names the flag. Readers are cut to three per flag.


## lerendor

34 flags set, 29 read elsewhere, 28 not named in the plan

- `zin_leren_compact_open`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_companies_with_einar`: common\achievements\zin_achievements.txt, common\scripted_triggers\zin_achievements.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_dark_protection`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_envoys`: common\opinion_modifiers\zin_leren.txt, common\scripted_effects\zin_leren.txt, common\scripted_triggers\zin_leren.txt
- `zin_leren_full_dues`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_heard_fishermen`: events\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_heard_whispers`: docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_iron_toll`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_marriages`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_one_banner`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_open_compact`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_route_break`: common\decisions\zin_leren.txt, common\scripted_effects\zin_leren.txt, common\scripted_localisation\zin_mech_powers.txt
- `zin_leren_route_honour`: common\decisions\zin_leren.txt, common\scripted_effects\zin_leren.txt, common\scripted_localisation\zin_mech_powers.txt
- `zin_leren_route_supremacy`: common\achievements\zin_achievements.txt, common\decisions\zin_leren.txt, common\scripted_effects\zin_leren.txt
- `zin_leren_seas_closed`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_seeks_wards`: docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_leren_tariff`: common\scripted_triggers\zin_leren.txt, docs\specs\04_mechanics\lerendor_narrow_strait.md
- `zin_lerendor_compact_open`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_dark_protection`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_dark_shore`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_envoys`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_full_dues`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_iron_toll`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_marriages`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_one_banner`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_open_compact`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_seas_closed`: common\scripted_triggers\zin_leren.txt
- `zin_lerendor_tariff`: common\scripted_triggers\zin_leren.txt

## gunwyn

5 flags set, 4 read elsewhere, 0 not named in the plan


## goldoroth

29 flags set, 28 read elsewhere, 27 not named in the plan

- `zin_goldoroth_ally_south`: docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_ash_rites`: common\scripted_effects\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_blood_price`: common\scripted_effects\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_centralised`: common\decisions\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_clash_open`: common\decisions\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_contests`: common\decisions\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_corsairs`: common\decisions\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_hard_yoke`: common\decisions\zin_dark.txt, common\ideas\zin_focus_goldoroth.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_hunt_open`: common\decisions\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_light_yoke`: common\ideas\zin_focus_goldoroth.txt, common\scripted_effects\zin_dark.txt, events\zin_dark.txt
- `zin_goldoroth_master_of_clans`: common\achievements\zin_achievements.txt, common\scripted_effects\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_mercy`: common\scripted_effects\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_moot_open`: common\decisions\categories\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_no_masters`: common\ai_strategy\zin_dark.txt, common\decisions\zin_dark.txt, common\ideas\zin_focus_goldoroth.txt
- `zin_goldoroth_no_shadow_drift`: docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_omens_south`: docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_raids_open`: common\decisions\categories\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_southern_bargain`: common\scripted_triggers\zin_dark.txt, common\scripted_triggers\zin_shared_dark_lands.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_goldoroth_southern_question`: docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_spoils_promised`: docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_strait_wardens`: common\decisions\zin_dark.txt, common\decisions\categories\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_sway_open`: common\decisions\categories\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_swift_raids`: common\decisions\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_tallymen`: common\decisions\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_tolls_open`: common\decisions\zin_dark.txt, common\decisions\categories\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_watching_south`: docs\specs\04_mechanics\dark_lands.md
- `zin_goldoroth_yoke_cheap`: common\decisions\zin_dark.txt, common\scripted_effects\zin_dark.txt, docs\specs\04_mechanics\dark_lands.md

## worshipdom

40 flags set, 37 read elsewhere, 32 not named in the plan

- `zin_afrit_kingdom_behind_throne`: common\decisions\zin_afrit.txt, common\scripted_effects\zin_aenor_court.txt, common\scripted_effects\zin_afrit.txt
- `zin_worshipdom_cap4`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_cap5`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_cold_maps`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_commit_crown`: events\zin_afrit_story.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_commit_heir`: events\zin_afrit_story.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_confessors`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_debts`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_early_warning`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_eastern_chapter`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_eastern_reserve`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_edicts_of_arms`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_edicts_unc`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_faithful_rise`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_famine_stores`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_houses_fortified`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_houses_open`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_hunters`: common\scripted_effects\zin_einar.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_merovan`: common\decisions\zin_afrit.txt, common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_worshipdom_merovan_charge`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_oaths_renewed`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_palace_wards`: common\ideas\zin_focus_worshipdom.txt, common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_palace_wards_2`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_proclamation_ready`: docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_quiet_hands`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_roads_east`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_seals_counsel`: events\zin_aenor_story.txt
- `zin_worshipdom_ships_ready`: common\scripted_effects\zin_einar.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_stay_hand`: common\scripted_effects\zin_afrit.txt, events\zin_afrit_story.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_thief`: common\decisions\zin_afrit.txt, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_western_ears`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\afrit_hidden_council.md
- `zin_worshipdom_whispers_open`: common\decisions\zin_afrit.txt

## mirolon

8 flags set, 3 read elsewhere, 2 not named in the plan

- `zin_mirolon_north_listens`: events\zin_dominion.txt
- `zin_mirolon_watch_open`: common\decisions\categories\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md

## coldor

34 flags set, 30 read elsewhere, 17 not named in the plan

- `zin_cold_conquest`: docs\specs\04_mechanics\cold_lands.md
- `zin_cold_iron_hand`: common\scripted_effects\zin_cold.txt, docs\specs\04_mechanics\cold_lands.md
- `zin_cold_open_hand`: common\decisions\zin_cold.txt, docs\specs\04_mechanics\cold_lands.md
- `zin_cold_timber_market`: common\decisions\zin_cold.txt, docs\specs\04_mechanics\cold_lands.md
- `zin_coldor_accord_decisions`: common\decisions\zin_cold.txt, common\decisions\categories\zin_cold.txt
- `zin_coldor_accord_open`: common\decisions\zin_cold.txt
- `zin_coldor_cheap_envoys`: common\decisions\zin_cold.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\cold_lands.md
- `zin_deep_kin_neck`: common\decisions\zin_deep_past.txt
- `zin_deep_kin_sea`: common\decisions\zin_deep_past.txt
- `zin_deep_walkers_trained`: common\scripted_effects\zin_deep_past.txt
- `zin_holds_free_men`: common\scripted_effects\zin_long_ice.txt
- `zin_holds_labour_trade`: common\scripted_effects\zin_long_ice.txt
- `zin_holds_mines_open`: common\decisions\zin_long_ice.txt
- `zin_holds_north_watch`: common\scripted_effects\zin_long_ice.txt
- `zin_holds_roads_open`: common\decisions\zin_long_ice.txt
- `zin_holds_timber_open`: common\decisions\zin_long_ice.txt
- `zin_lost_cause_member`: common\decisions\zin_aenor_court.txt, common\decisions\zin_afrit.txt, common\factions\rules\zin_factions.txt

## noris

15 flags set, 12 read elsewhere, 12 not named in the plan

- `zin_afrit_refused_east`: common\achievements\zin_achievements.txt, common\national_focus\zin_regional_alerhia.txt, common\national_focus\zin_regional_avalon.txt
- `zin_east_companies_with_einar`: common\achievements\zin_achievements.txt, common\decisions\zin_einar.txt, common\factions\rules\zin_factions.txt
- `zin_east_courts_noris`: common\decisions\zin_east.txt, common\decisions\categories\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_east_pledged`: common\national_focus\zin_regional_alerhia.txt, common\national_focus\zin_regional_avalon.txt, common\national_focus\zin_regional_drak.txt
- `zin_east_wells_unlocked`: common\decisions\zin_east.txt, common\decisions\categories\zin_east.txt, common\national_focus\zin_regional_alerhia.txt
- `zin_noris_audit`: events\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_noris_banner`: common\decisions\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_noris_envoys`: common\decisions\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_noris_open_treaty`: common\decisions\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_noris_riders_for_host`: common\scripted_effects\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_noris_route_high_king`: common\decisions\zin_east.txt, common\scripted_effects\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_noris_route_shield`: common\scripted_effects\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md

## magical_forest

21 flags set, 15 read elsewhere, 11 not named in the plan

- `zin_elves_roosts_guarded`: common\scripted_effects\zin_elves.txt, common\scripted_effects\zin_shared_magical_lands.txt, common\scripted_triggers\zin_world_magic.txt
- `zin_elves_roosts_sealed`: docs\specs\04_mechanics\elves_wall_and_dragons.md
- `zin_elves_varner_sought`: common\decisions\zin_elves.txt, docs\specs\04_mechanics\elves_wall_and_dragons.md
- `zin_elves_wanderers_extra`: common\national_focus\zin_regional_andos_enda.txt, common\national_focus\zin_regional_herrodon.txt, common\national_focus\zin_regional_lccimio.txt
- `zin_magical_forest_carry_war`: events\zin_elves.txt
- `zin_magical_forest_free_wanderers`: common\scripted_effects\zin_elves.txt, docs\specs\04_mechanics\elves_wall_and_dragons.md
- `zin_magical_forest_healers`: common\scripted_effects\zin_elves.txt, common\scripted_triggers\zin_elves.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_magical_forest_mediator`: common\decisions\zin_elves.txt, docs\specs\04_mechanics\elves_wall_and_dragons.md
- `zin_magical_forest_wall_gates`: common\decisions\zin_elves.txt, docs\specs\04_mechanics\elves_wall_and_dragons.md
- `zin_magical_forest_wall_moot`: common\scripted_effects\zin_elves.txt
- `zin_magical_forest_wyrm_guard`: events\zin_elves.txt, docs\specs\04_mechanics\elves_wall_and_dragons.md

## gala

21 flags set, 16 read elsewhere, 11 not named in the plan

- `zin_gala_audiences`: common\decisions\zin_sun.txt, docs\specs\04_mechanics\lands_of_the_sun.md
- `zin_gala_crew_chosen`: events\zin_einar.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_gala_friends_not_allies`: common\scripted_effects\zin_elves.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\elves_wall_and_dragons.md
- `zin_gala_gift_armour`: events\zin_einar.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_gala_great_ship`: common\scripted_triggers\zin_einar.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\einar_journey.md
- `zin_gala_healers`: common\decisions\zin_elves.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\elves_wall_and_dragons.md
- `zin_gala_kings_warning`: common\decisions\zin_sun.txt, docs\specs\04_mechanics\lands_of_the_sun.md
- `zin_gala_mirror_open`: common\decisions\zin_sun.txt, docs\specs\04_mechanics\lands_of_the_sun.md
- `zin_gala_ready_to_ride`: common\scripted_effects\zin_sun.txt, docs\specs\04_mechanics\lands_of_the_sun.md
- `zin_gala_word_from_the_north`: events\zin_einar.txt
- `zin_gala_word_kept`: common\scripted_effects\zin_afrit.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\afrit_hidden_council.md

## zol

22 flags set, 22 read elsewhere, 20 not named in the plan

- `zin_zol_accord_sought`: common\scripted_triggers\zin_volgan.txt, events\zin_mistake_war.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_zol_bonds_steadfast`: common\scripted_effects\zin_mistake.txt, events\zin_mistake_mechanic.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_breaking_attuned`: docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_calls_open`: common\decisions\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_cost_of_form`: common\scripted_effects\zin_mistake.txt
- `zin_zol_expressions_open`: common\decisions\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_greater_hour`: common\decisions\zin_mistake.txt, common\scripted_effects\zin_mistake.txt, common\scripted_triggers\zin_mistake.txt
- `zin_zol_hosts_open`: common\decisions\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_isles_dark`: common\scripted_effects\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_isles_loud`: common\scripted_effects\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_knows_bane`: common\scripted_effects\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_manifest_open`: common\decisions\zin_mistake.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_route_appointed`: common\decisions\zin_mistake.txt, common\scripted_triggers\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_route_hastened`: common\decisions\zin_mistake.txt, common\scripted_triggers\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_route_patience`: common\scripted_triggers\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_second_stirring_open`: common\decisions\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_tending`: common\decisions\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_unending`: docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_unwatched`: common\scripted_effects\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md
- `zin_zol_veiled`: common\ideas\zin_focus_zol.txt, common\scripted_effects\zin_mistake.txt, docs\specs\04_mechanics\zols_mistake.md

## stabilo

17 flags set, 15 read elsewhere, 13 not named in the plan

- `zin_afrit_refused_east`: common\achievements\zin_achievements.txt, common\national_focus\zin_noris.txt, common\national_focus\zin_regional_alerhia.txt
- `zin_east_companies_with_einar`: common\achievements\zin_achievements.txt, common\decisions\zin_einar.txt, common\factions\rules\zin_factions.txt
- `zin_east_courts_stabilo`: common\decisions\zin_east.txt, common\decisions\categories\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_east_pledged`: common\national_focus\zin_noris.txt, common\national_focus\zin_regional_alerhia.txt, common\national_focus\zin_regional_avalon.txt
- `zin_east_wells_unlocked`: common\decisions\zin_east.txt, common\decisions\categories\zin_east.txt, common\national_focus\zin_noris.txt
- `zin_stabilo_audit`: events\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_stabilo_envoys`: common\decisions\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_stabilo_ledger_open`: common\decisions\zin_east.txt, common\decisions\categories\zin_east.txt, common\scripted_triggers\zin_shared_east_lands.txt
- `zin_stabilo_open_pact`: common\decisions\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_stabilo_pact_under_prince`: common\decisions\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_stabilo_rival_banks`: common\scripted_effects\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_stabilo_route_empire`: common\decisions\zin_east.txt, common\scripted_effects\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md
- `zin_stabilo_route_free`: common\scripted_effects\zin_east.txt, docs\specs\04_mechanics\eastern_kings.md

## volgan

17 flags set, 17 read elsewhere, 14 not named in the plan

- `zin_volgan_abyss_march`: common\scripted_effects\zin_dominion.txt, common\scripted_effects\zin_dominion_pulse.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_battlefields_open`: common\decisions\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_bind_open`: common\decisions\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_client_crowns`: common\decisions\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_court_open`: common\decisions\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_envoys_cheap`: common\scripted_effects\zin_dominion_pulse.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_envoys_open`: common\decisions\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_free_gates`: common\decisions\zin_dominion.txt, common\scripted_effects\zin_dominion_pulse.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_musters_open`: common\decisions\zin_dominion.txt, common\decisions\categories\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_nether_bargain`: common\ideas\zin_focus_volgan.txt, common\scripted_triggers\zin_regional_demon.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_volgan_nether_bent`: common\scripted_effects\zin_dominion.txt, common\scripted_triggers\zin_regional_demon.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_volgan_pact_of_spoils`: docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_silence_open`: common\decisions\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md
- `zin_volgan_spoils_promised`: common\decisions\zin_dominion.txt, docs\specs\04_mechanics\volgan_southern_dominion.md

## aenor

20 flags set, 10 read elsewhere, 8 not named in the plan

- `zin_aenor_charters_open`: docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\aenor_court_and_succession.md
- `zin_aenor_common_cause`: common\ideas\zin_focus_aenor.txt
- `zin_aenor_concord_of_equals`: docs\specs\04_mechanics\aenor_court_and_succession.md
- `zin_aenor_envoys`: docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\aenor_court_and_succession.md
- `zin_aenor_free_charters_open`: common\scripted_triggers\zin_shared_concord_dominions.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_aenor_golden_charters_open`: common\scripted_triggers\zin_shared_concord_dominions.txt, docs\specs\04_mechanics\00_contract_additions.md
- `zin_aenor_hidden_hand_seen`: common\scripted_guis\zin_aoaz_bar.txt, docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\aenor_court_and_succession.md
- `zin_aenor_restore_by_force`: docs\specs\04_mechanics\00_contract_additions.md, docs\specs\04_mechanics\aenor_court_and_succession.md

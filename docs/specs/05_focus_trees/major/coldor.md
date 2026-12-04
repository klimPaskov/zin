# Coldor focus tree

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026. **Priority:** 4. **Phase:** 4.

## Purpose

Coldor is the great crown of the frozen interior and the western ports of the Cold Lands. Its tree plays the Cold Lands as their own world: a queen's court pulled between the harbours and the steadings, iron and furs, the Kept Fire and its pull on two dozen clans, the old rivalry with Melkgard, the yeti and the giants who answer to no crown, the silent castle in the frozen north, and the far north-west beyond the last steading. When the War of the Last Crowns breaks out far to the south, Coldor chooses whether the Cold Lands stand apart, sell their timber to the West, or send their White Companies to the living.

Coldor is also the north of exile (owner, K115): the holds where the south's condemned labour, played in branch K.

Tree id `coldor`; country Coldor (tier A, [01_tiers_and_coverage.md](../01_tiers_and_coverage.md)). 133 focuses. Mechanic: [The Cold Lands](../../04_mechanics/cold_lands.md); it touches [Einar's journey](../../04_mechanics/einar_journey.md), [Yeldenne and Glo](../../04_mechanics/yeldenne_and_glo.md) and [the Western Crossing](../../04_mechanics/western_crossing.md) only through their flags and effects. Data format: [00_format_and_compiler.md](../00_format_and_compiler.md).

## Lore basis

**Established:** the Cold Lands are the largest landmass, in the north-west, reaching off the map; Coldor is their great power, seat Fandanar, leader of the Kept Fire with Horidor, rival of Melkgard (working table); the Yeti Lands and the Titanos ice giants live there, and their place in the order of beings is open; Einar wakes in the Cold Lands without memory, is nursed by tribes and taken south by western travellers; Horos keeps the Castle of Yeldenne in the Cold Lands, where Afrit and Einar come in the late Fourth Age.

**Proposed:** the uniting of the interior in 4A 850 and Melkgard's refusal (vault proposal); Queen Vaestia, Chancellor Essen Hendair, Harbour-Master Alorio Siul and Marshal Grindok Azlen ([characters](../../02_lore/02_characters.md)); in this spec, every focus, spirit, event and number, the Winter Moot, the March Forts, the Neck Road, the White Companies, and Warden Ysolde of the Far Ice.

**Kept open:** the exact place of Einar's ice and of the castle; what yeti and giants are; the Cold Lands' part in the final war (the vault is silent, so every route here is play). Before `zin_einar_awake` no visible focus mentions the stranger; his focuses are hidden by `allow_branch`. No text names Afrit before `zin_afrit_revealed`; the party camped near the castle is "temple pilgrims with too many swords".

## Design

### The peaceful start

Every focus available in 4A 1748 is court, industry, ports, envoys, pacts or watch-fires. The March Forts border war needs 1 Thaw 1751 and a reason (`zin_cold_march_war_allowed`; under the historical rule, 1 Thaw 1752). The only full war, *Melkgard Must Kneel*, needs the March Forts fought, Melkgard still defiant, and the War of the Last Crowns or a Gathering Dark of 30. Coldor's war routes abroad open only with the War of the Last Crowns or the Western Crossing.

### Layout

| Rows | Columns | Route | Focuses |
| --- | --- | --- | ---: |
| 0–2 | 6–42 | The trunk | 8 |
| 3–6 | 0–7 | The War of the Runaways | 14 |
| 9–15 | 8–15 | The Frost-Hall | 15 |
| 3–8 | 16–20 | The Relighting | 12 |
| 9–15 | 16–21 | The Open Hand | 12 |
| 3–9 | 22–26 | The Iron Hand | 12 |
| 8–17 | 22–27 | The Kept Fire | 17 |
| 3–11 | 36–43 | The Last Bridge | 24 |
| 3–7 | 44–52 | The Holds' Neighbours | 12 |
| 3–7 | 28–34 | The Old Peoples | 16 |
| 8–12 | 44–53 | The Ports and the Forges | 17 |
| 3–7 | 8–14 | The Long Winters | 11 |
| 6–12 | 28–35 | The Far Ice and the Silent Castle | 12 |
| 8–13 | 0–7 | The World Beyond the Ice | 14 |
| 16–19 | 8–12 | What the Ice Gives Back | 6 |
| 21–23 | 0–6 | Fifth Age: the settlement | 6 |
| 21–26 | 14–18 | Fifth Age I: The Hungry Compact | 12 |
| 21–24 | 26–32 | Fifth Age II: The Giving Ice | 10 |
| 21–24 | 38–38 | Fifth Age III: The steersmen and the far ships | 4 |
| 24–28 | 42–44 | Fifth Age IV: The Sun Crown | 6 |
| 21–21 | 50–52 | Fifth Age: the dark endings | 2 |
| | | **Total** (Fourth Age 202, Fifth Age band 40) | **242** |

Width: columns 0–53 (54, the lead's ruling of 28 November 2026: about 50); depth: rows 0–28 (29). Each route keeps a column group; the Fifth Age band sits below behind `allow_branch` (`zin_coldor_fifth_age_open`). The layout is a layered pass tuned against the focus inspector's connector metrics (`docs/plans/coldor_rework/build_notes.md`). Rows marked pending wait on `tools/content/data/coldor_places.json` and are left out of the compiled game. What each focus does and why is in `docs/plans/coldor_rework/plan.md` section 13 and `restructure_addendum.md`; the tables below are the design file's.

### The trunk

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_war_of_the_runaways | The War of the Runaways | — (available: winter_crown) | — | 55,0 | 14 | event three_holds_ran; flag zin_coldor_open_ride_vale | — |
| winter_crown | The Winter Crown | — | — | 18,0 | 35 | zin_frost_hall_open; flag zin_coldor_open_frost_hall; add_spirit winter_crown_spirit | — |
| the_relighting | The Relighting | the_frost_hall | — | 89,1 | 35 | zin_coldor_relighting_open; flag zin_coldor_open_relighting | — |
| the_last_bridge | The Last Bridge | winter_crown | — | 18,1 | 35 | flag zin_holds_open; zin_holds_raise_free(3) | — |
| melkgard_question | The Melkgard Question | the_war_of_the_runaways | — | 50,1 | 35 | event forty_winters; flag zin_coldor_open_march_forts | — |
| northern_accord | The Kept Fire | the_war_of_the_runaways | — | 64,1 | 35 | flag zin_coldor_accord_decisions; Horidor: zin_cold_add_lean(5) | — |
| the_old_peoples | The Old Peoples of the Ice | the_frost_hall | — | 112,1 | 35 | flag zin_coldor_open_old_peoples | — |
| the_frost_hall | The Frost-Hall Convened | — (available: winter_crown) | — | 96,0 | 35 | event split_fire; zin_frost_hall_centre_focus_small | — |

### The War of the Runaways

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| pertolors_passage | Pertolor's Passage | the_war_of_the_runaways | — | 41,1 | 35 | event pertolors_match to Pertolor | — |
| the_beacon_line | Grindok's Beacon Line | the_war_of_the_runaways | — | 39,1 | 35 | flag zin_coldor_open_beacons | realm:grindok |
| terms_at_the_thaw | Terms at the Thaw | the_war_of_the_runaways | carry_the_fandan | 43,1 | 14 | event terms_at_the_thaw to Melkgard | — |
| carry_the_fandan | Carry the Fandan | the_war_of_the_runaways | terms_at_the_thaw | 71,1 | 35 | raw every_state = { limit = { OR = { zin_is_site_whitemere = yes zin_is_site_tawrahuz = yes zin_is_site_melkmargtolv = yes } NOT = { is_owned_by = ROOT } } add_claim_by = ROOT OWNER = { ROOT = { create_wargoal = { type = take_claimed_state target = PREV } } } } | place:melkmargtolv |
| the_count_of_the_runaways | The Count of the Runaways | the_war_of_the_runaways | — | 69,1 | 35 | event runaways_counted | — |
| the_winter_campaign | The Winter Campaign | the_count_of_the_runaways | — | 69,2 | 70 | zin_coldor_raise_steading_spears; army_experience 15; war_support 0.05; zin_cold_add_lean_all(2) | — |
| the_vale_bound | The Vale Bound to the Crown | pertolors_passage | — | 41,2 | 70 | Pertolor: zin_cold_add_lean(15); building infrastructure 1 random_owned | — |
| portogalors_raiders | Portogalor's Raiders | the_beacon_line | — | 39,2 | 70 | event portogalor_raiders | — |
| melkgards_silver_exposed | Melkgard's Silver Exposed | portogalors_raiders (available: the_count_of_the_runaways) | — | 39,3 | 70 | zin_cold_add_defiance(-5); zin_cold_add_lean_all(3) | — |
| the_iron_paid | The Runaways Paid in Iron | terms_at_the_thaw | — | 43,2 | 70 | zin_holds_add_temper(-5); zin_frost_hall_centre_focus_small; stability 0.05 | — |
| the_thaw_peace_kept | The Thaw Peace Kept | the_iron_paid, melkgards_silver_exposed or the_vale_bound | — | 42,4 | 70 | zin_cold_add_defiance(-10); zin_cold_add_lean_all(5) | — |
| the_plains_old_line | The Plain's Old Line | carry_the_fandan | — | 71,2 | 70 | claims_on realm:faaennar [pending]; war_support 0.05 | — |
| the_plain_settled | The Plain Settled | the_plains_old_line | — | 71,3 | 70 | building infrastructure 1 random_owned; zin_cold_add_lean_all(-3); manpower 3000 | — |
| the_plain_is_the_crowns | The Plain Is the Crown's | the_plain_settled | — | 71,4 | 105 | cores_on realm:faaennar [pending]; zin_cold_add_defiance(10); add_spirit plain_of_the_crown | — |

### The Frost-Hall

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| queens_council | The Hearth-Council | the_frost_hall | — | 79,1 | 35 | event three_voices | — |
| the_guest_fires_question | A Fed Slave Is a Guest | queens_council | — | 79,2 | 70 | event guest_fire | — |
| the_iron_box | The Hall's Own Fire | crown_of_850 | — | 58,3 | 35 | event iron_box to realm:hendair | realm:hendair |
| favour_the_ports | Favour the Ports | queens_council | favour_the_steadings | 75,2 | 70 | flag zin_coldor_ports_course; flag zin_coldor_open_protect_poloto; swap_spirit ports_against_interior ports_ascendant | — |
| favour_the_steadings | Favour the Steadings | queens_council | favour_the_ports | 77,2 | 70 | flag zin_coldor_open_call_steadings; zin_cold_add_lean_all(10); swap_spirit ports_against_interior steadings_ascendant | — |
| high_crown_of_the_north | High Crown of the North | the_three_voices_heard (available: favour_the_ports or favour_the_steadings; the_relighting) | — | 81,6 | 70 | flag zin_coldor_high_crown; swap_spirit winter_crown_spirit high_crown_of_the_north_spirit; zin_cold_add_lean_all(3) | — |
| the_bread_right_written | The Bread-Right Written | queens_council | — | 81,2 | 70 | zin_cold_add_lean_all(5); zin_frost_hall_centre_focus_small | — |
| the_granary_rolls | The Granary Rolls | the_bread_right_written | — | 81,3 | 70 | event granary_rolls | — |
| the_tally_guards_forts | The Tally-Guards' Forts | queens_council | — | 83,2 | 70 | zin_holds_add_guard(1); zin_frost_hall_tally_focus_small; building bunker 1 isengard_march | — |
| the_guard_doubled | The Guard Doubled | the_tally_guards_forts | — | 83,3 | 70 | zin_holds_add_guard(2); zin_holds_add_temper(5); zin_frost_hall_tally_focus_small | — |
| the_guest_fire_kept | The Guest-Fire Kept | the_guest_fires_question | — | 79,3 | 70 | zin_frost_hall_guest_focus_small; zin_holds_add_temper(-8) | — |
| the_keepers_coal | Belor's Ember | the_guest_fire_kept | — | 79,4 | 70 | realm:belor: zin_cold_add_lean(20) [pending]; zin_frost_hall_guest_focus_small; zin_holds_add_temper(-3) | — |
| the_box_respected | The Iron Box Respected | the_iron_box | the_box_broken | 57,4 | 70 | zin_frost_hall_centre_focus_small; stability 0.05; realm:hendair: zin_cold_add_lean(10) [pending] | — |
| the_box_broken | The Iron Box Broken | the_iron_box | the_box_respected | 59,4 | 70 | zin_frost_hall_tally_focus_small; event box_broken to realm:hendair [pending] | — |
| the_three_voices_heard | The Three Voices Heard | the_granary_rolls or the_guard_doubled or the_keepers_coal | — | 81,5 | 70 | zin_frost_hall_centre_focus_large; political_power 60 | — |

### The Relighting

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_crowns_ember | The Crown's Ember | the_relighting | the_free_fires | 85,2 | 70 | flag zin_coldor_ember_crown; zin_frost_hall_tally_focus_small; zin_cold_update_reach | — |
| the_free_fires | The Free Fires | the_relighting | the_crowns_ember | 88,2 | 70 | flag zin_coldor_ember_free; zin_frost_hall_guest_focus_small; zin_cold_add_lean_all(3) | — |
| the_great_thaw | The Great Thaw | the_relighting (available: the_crowns_ember or the_free_fires) | — | 93,2 | 70 | event great_thaw; flag zin_coldor_open_great_thaw | — |
| the_withheld_ember | The Withheld Ember | the_crowns_ember | — | 85,3 | 70 | zin_cold_add_defiance(-5); zin_frost_hall_tally_focus_small; zin_cold_add_lean_all(-2); Horidor: zin_cold_add_lean(3) | — |
| the_ember_bearers | The Ember-Bearers | the_great_thaw | — | 91,3 | 70 | Horidor: zin_cold_add_lean(5); Fearno: zin_cold_add_lean(5); zin_cold_add_lean_all(2) | — |
| the_ember_roads | The Ember Roads | the_great_thaw | — | 93,3 | 70 | building infrastructure 1 random_owned; building infrastructure 1 capital; zin_cold_add_lean_all(2); flag zin_coldor_open_ember_road | — |
| ember_to_vindklev | The Ember to Vindklev | the_great_thaw | — | 95,3 | 70 | zin_cold_add_defiance(-10); zin_frost_hall_guest_focus_small | — |
| the_moot_of_embers | The Moot of Embers | the_ember_bearers or ember_to_vindklev | — | 93,4 | 70 | event moot_of_embers; flag zin_coldor_open_moot_of_embers | — |
| the_hearth_kept_ember | Embers from the Hearth Kept | the_free_fires | — | 87,4 | 70 | zin_frost_hall_centre_focus_large; zin_cold_add_lean_all(4) | — |
| the_clans_relight | The Clans Relight Freely | the_free_fires | — | 89,4 | 70 | opinion Horidor opinion_friendship true; opinion Fearno opinion_friendship true; zin_cold_add_lean_all(2) | — |
| the_embers_counted | The Embers Counted | the_moot_of_embers or the_hearth_kept_ember or the_clans_relight | — | 90,5 | 70 | zin_cold_update_reach; zin_cold_add_lean_all(3); add_spirit ember_keepers | — |
| the_suns_measure | The Sun Crown's Measure | the_embers_counted | — | 90,6 | 105 | flag zin_coldor_suns_measure; zin_cold_update_reach; stability 0.05 | — |

### The Open Hand

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| marriage_across_the_march | A Marriage Across the March | melkgard_question | — | 45,2 | 35 | event zin_cold.33 to Melkgard | — |
| the_open_hand | The Open Hand | marriage_across_the_march | the_iron_hand | 45,3 | 35 | flag zin_cold_open_hand; zin_frost_hall_guest_focus_small | — |
| charter_for_melkgard | The Winter Charter | melkgard_question (available: the_open_hand or the_march_forts) | — | 55,2 | 35 | event zin_cold.30 to Melkgard | — |
| the_sky_iron | The Sky-Iron Contract | melkgard_question | — | 53,2 | 35 | event sky_iron to Orewele | — |
| the_wedding_at_vindklev | The Wedding at Vindklev | the_open_hand | — | 44,4 | 70 | zin_cold_add_defiance(-10); opinion Melkgard opinion_friendship true; flag zin_coldor_open_vindklev_gifts | — |
| bread_for_melkgard | Bread for Melkgard | the_open_hand | — | 46,4 | 70 | zin_cold_add_defiance(-8); political_power -25; stability 0.02 | — |
| the_runaways_forgiven | The Runaways Forgiven | the_wedding_at_vindklev | — | 44,5 | 70 | zin_holds_add_temper(-5); zin_frost_hall_guest_focus_small; zin_cold_add_defiance(-5) | — |
| the_march_opened | The March Opened | the_wedding_at_vindklev or bread_for_melkgard | — | 46,5 | 70 | building infrastructure 1 isengard_march; zin_cold_add_defiance(-5); zin_cold_add_lean_all(2) | — |
| the_sky_iron_bought | The Sky-Iron Bought | the_sky_iron | — | 53,3 | 70 | building arms_factory 1 capital; opinion Orewele opinion_friendship true; zin_cold_add_defiance(5) | — |
| the_gauntlets_law | The Gauntlet's Law Written In | charter_for_melkgard | — | 55,3 | 70 | zin_cold_add_defiance(-10); zin_frost_hall_guest_focus_small | — |
| kin_of_the_north | Kin of the North | the_gauntlets_law (available: the_runaways_forgiven or the_march_opened or the_sky_iron_bought) | — | 55,4 | 70 | opinion Melkgard opinion_friendship true; stability 0.05; add_spirit northern_kin; zin_cold_add_defiance(-10) | — |
| the_forty_winters_end | The Forty Winters End | kin_of_the_north | — | 55,5 | 105 | zin_cold_add_lean_all(5); zin_cold_update_reach; war_support -0.05; political_power 75 | — |

### The Iron Hand

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| border_forts_of_coldor | The March Forts Manned | melkgard_question | — | 51,2 | 35 | zin_coldor_seat_stenald; flag zin_coldor_open_winter_host; building bunker 1 isengard_march | — |
| the_iron_hand | The Iron Hand | border_forts_of_coldor | the_open_hand | 51,3 | 35 | flag zin_cold_iron_hand; zin_frost_hall_tally_focus_small | — |
| the_march_forts | The March Forts | the_iron_hand | — | 49,4 | 35 | zin_cold_start_march_war | — |
| melkgard_must_kneel | Melkgard Must Kneel | the_march_forts | — | 48,5 | 70 | flag zin_cold_conquest; flag zin_glo_conqueror; wargoal Melkgard puppet_wargoal_focus | — |
| walls_of_melkgard | The Walls of Melkgard | melkgard_must_kneel | — | 48,6 | 35 | global_flag zin_coldor_march_kneels; zin_coldor_march_sworn; event free_plain to realm:faaennar [pending] | — |
| the_winter_host_raised | The Winter Host Raised | the_iron_hand | — | 52,4 | 70 | zin_coldor_raise_winter_host; army_experience 10; zin_cold_add_defiance(5) | — |
| the_snow_runners | The Snow-Runners | the_winter_host_raised | — | 52,5 | 70 | add_spirit snow_runners; army_experience 10; Pertolor: zin_cold_add_lean(5) | — |
| the_fort_line | The Fort Line Held | the_march_forts | — | 50,5 | 70 | building bunker 2 isengard_march; war_support 0.05; zin_holds_add_guard(1); flag zin_coldor_open_march_patrol | — |
| the_march_war_won | The March War Won | the_fort_line, the_snow_runners | — | 51,6 | 70 | zin_cold_add_defiance(-15); war_support 0.05; zin_cold_add_lean_all(3) | — |
| the_runaways_returned | The Runaways Returned | walls_of_melkgard | — | 47,7 | 70 | zin_holds_add_given(5); zin_holds_add_temper(10); zin_frost_hall_tally_focus_small | — |
| the_march_captains | The March Captains | walls_of_melkgard | — | 49,7 | 70 | zin_holds_add_guard(1); building bunker 1 isengard_march; stability 0.03 | — |
| the_iron_march | The Iron March | the_runaways_returned or the_march_captains | — | 48,8 | 105 | add_spirit iron_march; zin_cold_update_reach | — |

### The Kept Fire

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| crown_of_850 | The Oath at the Neridor Gap | northern_accord | — | 61,2 | 35 | Horidor: zin_cold_add_lean(5) | — |
| kinship_with_horidor | Kinship with Horidor | northern_accord | — | 64,2 | 35 | zin_cold_open_neck_road; Horidor: zin_cold_add_lean(15) | — |
| envoys_to_the_steadings | Envoys to the Steadings | northern_accord | — | 67,2 | 35 | flag zin_coldor_accord_decisions; flag zin_coldor_cheap_envoys | — |
| open_the_accord | Open the Kept Fire | envoys_to_the_steadings (available: kinship_with_horidor) | — | 66,3 | 35 | flag zin_coldor_accord_open | — |
| the_naepu_question | The Hall of Many Lords | open_the_accord | — | 65,4 | 35 | flag zin_coldor_open_buy_lord | — |
| the_coast_towns | The Coast Towns | open_the_accord | — | 67,4 | 35 | Holdon: zin_cold_add_lean(15); zin_long_ice_lean_oath_clans(15) | — |
| the_frozen_crown | The Frozen Crown | the_naepu_question or the_coast_towns | — | 69,5 | 70 | flag zin_coldor_frozen_crown; zin_cold_update_reach | — |
| one_banner_of_the_ice | One Banner of the Ice | the_protection_offered | — | 69,7 | 70 | flag zin_coldor_one_banner; zin_coldor_raise_one_banner; add_spirit one_banner | — |
| a_league_of_equals | A League of Equals | crown_of_850 | the_crowns_league | 60,3 | 70 | flag zin_coldor_league_equals; Horidor: zin_cold_add_lean(15); non_aggression Horidor; zin_frost_hall_guest_focus_small | — |
| the_crowns_league | The Crown's League | crown_of_850 | a_league_of_equals | 62,3 | 70 | flag zin_coldor_league_crown; war_support 0.05; Horidor: zin_cold_add_lean(-5); zin_cold_update_reach | — |
| the_horidor_kin_sworn | Horidor's Kin Sworn | kinship_with_horidor | — | 64,3 | 70 | guarantee Horidor; opinion Horidor opinion_friendship true; Horidor: zin_cold_add_lean(5) | — |
| the_winter_gifts | The Winter Gifts | envoys_to_the_steadings | — | 68,3 | 70 | zin_cold_add_lean_all(4); political_power -25 | — |
| the_lords_courted | The Lords of the Hall Courted | the_naepu_question | — | 65,5 | 70 | Fearno: zin_cold_add_lean(10); political_power -20; flag zin_coldor_open_feast_lords | — |
| the_lords_bought | The Lords Bought | the_lords_courted | — | 65,6 | 70 | Fearno: zin_cold_add_lean(10); variable zin_coldor_lords_bought 1; flag zin_coldor_open_swear_lords; flag zin_coldor_open_hall_vote | — |
| the_seventh_lord | The Seventh Lord | the_lords_bought | — | 65,7 | 70 | zin_coldor_naepu_splits | — |
| the_coast_league | The Coast Towns' League | the_coast_towns | — | 67,5 | 70 | Vindael: zin_cold_add_lean(10); Holdon: zin_cold_add_lean(10); building naval_base 1 random_coastal | — |
| the_protection_offered | The Crown's Protection Offered | the_frozen_crown (available: a_league_of_equals or the_crowns_league) | — | 69,6 | 70 | zin_cold_update_reach; zin_cold_add_lean_all(3) | — |

### The Last Bridge

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_tally_masters_office | The Tally-Master's Office | the_last_bridge | — | 5,2 | 35 | flag zin_holds_office; zin_holds_add_guard(0.2); add_spirit tally_office | — |
| the_mine_holds | The Three Holds | the_tally_masters_office | — | 4,3 | 70 | flag zin_holds_mines_open; flag zin_holds_timber_open; flag zin_holds_roads_open; zin_holds_raise_free(1) | — |
| compact_with_the_south | Compact with the South | the_last_bridge | — | 16,2 | 35 | zin_holds_offer_compacts; flag zin_coldor_open_bread_on_time | — |
| tally_guard_companies | Tally-Guard Companies | the_tally_masters_office | — | 6,3 | 35 | zin_holds_add_guard(0.3); flag zin_holds_north_watch | — |
| the_holds_at_court | What Are the Holds For? | compact_with_the_south (available: the_mine_holds) | — | 15,3 | 35 | event holds_at_court | — |
| the_iron_tally | The Iron Tally | the_holds_at_court | the_right_of_the_fire, the_hold_market | 15,4 | 70 | flag zin_holds_way_iron; zin_holds_add_temper(5); zin_frost_hall_tally_focus_large | — |
| chains_for_the_white_host | Chains for the White Host | the_iron_tally | — | 14,5 | 35 | flag zin_holds_penal_levies | — |
| the_right_of_the_fire | The Right of the Fire | the_holds_at_court | the_iron_tally, the_hold_market | 19,4 | 70 | flag zin_holds_way_fire; zin_holds_add_temper(-10); popularity light 0.03; zin_frost_hall_guest_focus_large | — |
| free_men_of_the_north | Free Men of the North | the_right_of_the_fire | — | 18,5 | 70 | flag zin_holds_free_men; zin_holds_release(20); zin_holds_add_temper(-15); zin_pp_men_settle_open [pending]; add_spirit free_men_spirit | — |
| the_hold_market | The Hold Market | the_holds_at_court | the_iron_tally, the_right_of_the_fire | 12,4 | 70 | flag zin_holds_way_market; flag zin_holds_labour_trade; flag zin_holds_penal_hire | — |
| masters_of_the_chain_trade | The Bread Debt | the_holds_at_court (available: the_hold_market or the_iron_tally) | — | 10,4 | 35 | flag zin_coldor_open_bread_debt | — |
| the_price_of_the_dead | The Price of the Dead | compact_with_the_south | — | 17,3 | 35 | event red_visitor | — |
| the_deep_shafts | The Deep Shafts | the_iron_tally | — | 16,5 | 70 | zin_holds_raise_free(1); zin_holds_add_temper(5) | — |
| the_iron_quota | The Iron Quota | the_deep_shafts | — | 16,6 | 70 | add_spirit iron_quota; zin_holds_add_temper(5); zin_frost_hall_tally_focus_small | — |
| the_white_hosts_iron | The White Host's Iron | chains_for_the_white_host | — | 14,6 | 70 | building arms_factory 1 capital; zin_holds_add_guard(1) | — |
| the_holds_made_iron | The Holds Become Iron | the_iron_quota or the_white_hosts_iron | — | 15,7 | 105 | zin_holds_raise_free(1); building industrial_complex 1 capital; zin_frost_hall_tally_focus_large | — |
| holomars_charter | Holomar's Charter | the_right_of_the_fire | — | 20,6 | 70 | realm:holomar: zin_cold_add_lean(20) [pending]; zin_frost_hall_guest_focus_small; zin_holds_add_temper(-3) | — |
| the_settlers_charter | The Settlers' Charter | free_men_of_the_north | — | 18,6 | 70 | zin_holds_release(10); zin_holds_add_temper(-5) | — |
| the_freed_steadings | The Freed Steadings | the_settlers_charter | — | 18,7 | 70 | building infrastructure 1 random_owned; manpower 5000; zin_cold_add_lean_all(3) | — |
| a_free_people | A Free People of the North | the_freed_steadings or holomars_charter | — | 20,8 | 105 | add_spirit free_people; zin_frost_hall_guest_focus_large; zin_holds_add_temper(-10) | — |
| the_labour_contracts | The Labour Contracts | the_hold_market | — | 12,5 | 70 | zin_holds_rights_income; political_power 25; zin_holds_add_temper(5) | — |
| the_southern_buyers | The Southern Buyers | the_labour_contracts | — | 12,6 | 70 | zin_holds_assign_rights; political_power 25 | — |
| the_bread_debt_ledger | The Bread Debt Ledger | masters_of_the_chain_trade | — | 10,5 | 70 | political_power 50; zin_holds_rights_income; zin_holds_add_temper(-3) | — |
| the_trade_binds | A Trade That Binds the South | the_southern_buyers or the_bread_debt_ledger | — | 10,7 | 105 | add_spirit south_in_debt; zin_holds_rights_income; zin_holds_add_temper(3) | — |

### The Holds' Neighbours

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_unchained_steadings | The Unchained Steadings | the_holds_neighbours | — | 1,5 | 35 | flag zin_coldor_open_find_steadings | realm:udrav |
| the_split_tally | The Split Tally | the_holds_neighbours (available: compact_with_the_south) | — | 7,5 | 35 | event split_tally | realm:holomar |
| the_holds_neighbours | The Holds' Neighbours | the_mine_holds (available: the_last_bridge) | — | 4,4 | 35 | event neighbours_counted | — |
| hunt_the_unchained | Hunt the Unchained | the_unchained_steadings | treat_with_the_unchained | 0,6 | 70 | flag zin_coldor_udrav_hunt; zin_holds_add_guard(1); zin_frost_hall_tally_focus_small | — |
| treat_with_the_unchained | Treat with the Unchained | the_unchained_steadings | hunt_the_unchained | 2,6 | 70 | flag zin_coldor_udrav_treat; zin_holds_add_temper(-5); zin_frost_hall_guest_focus_small | — |
| udrav_found | Udrav Found | hunt_the_unchained or treat_with_the_unchained | — | 1,7 | 70 | event udrav_found to realm:udrav [pending] | — |
| udrav_broken | Udrav Broken | udrav_found, hunt_the_unchained | — | 1,8 | 70 | zin_holds_add_given(3); zin_holds_add_temper(10); zin_holds_add_guard(1) | — |
| udrav_tributary | Udrav's Tribute | udrav_found, treat_with_the_unchained | — | 3,8 | 70 | zin_holds_add_temper(-5); realm:udrav: zin_cold_add_lean(20) [pending]; political_power 25 | — |
| holomars_buy_outs | Holomar's Buy-Outs | the_split_tally | — | 6,6 | 70 | zin_holds_release(3); realm:holomar: zin_cold_add_lean(10) [pending]; political_power 15; flag zin_coldor_open_buy_out_given | — |
| the_southern_crowns | The Southern Crowns One by One | the_split_tally | — | 8,6 | 70 | event southern_crowns | — |
| belors_keepers | Belor's Keepers | the_holds_neighbours | — | 4,5 | 70 | event belors_spring to realm:belor [pending]; zin_frost_hall_guest_focus_small | — |
| belors_spring | Belor's Spring | belors_keepers | — | 4,6 | 70 | zin_frost_hall_guest_focus_small; zin_holds_add_temper(-5); realm:belor: zin_cold_add_lean(10) [pending] | — |

### The Old Peoples

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_hunting_grounds | Envoys to the Hunting Grounds | the_old_peoples | — | 107,2 | 35 | event zin_cold.51 to Yeti Lands | — |
| the_frost_kings_hall | Envoys to the Frost-King's Hall | the_old_peoples | — | 109,2 | 35 | event zin_cold.52 to Nivaros | — |
| trackers_in_the_snow | Trackers in the Snow | the_hunting_grounds | — | 107,3 | 35 | zin_cold_add_yeti_pact(1); add_spirit yeti_trackers;  [pending] | — |
| giants_on_the_passes | Giants on the Passes | the_frost_kings_hall | — | 109,3 | 35 | zin_cold_add_giant_pact(1); flag zin_coldor_open_hire_giants | — |
| hearth_and_height | Hearth and Height | trackers_in_the_snow or giants_on_the_passes | — | 109,4 | 70 | if: zin_cold_add_yeti_pact(1); if: zin_cold_add_giant_pact(1) | — |
| the_herd_road_toll | The Herd-Road Toll | the_frost_kings_hall | — | 111,3 | 35 | zin_pp_giants_contest_open; realm:essenus: zin_cold_add_lean(15); Kvittumm: zin_cold_add_lean(15) | hook:giants |
| the_trolls_bargain | The Troll's Bargain | the_old_peoples | — | 125,2 | 35 | event troll_watch to realm:olsuaon | realm:olsuaon |
| the_keel_halls | The Keel-Halls | the_old_peoples | — | 121,2 | 35 | flag zin_coldor_open_tusk_tribute; flag zin_coldor_open_raid_keel_halls | realm:grindok |
| the_long_truce | The Long Truce | trackers_in_the_snow | — | 107,4 | 70 | zin_cold_add_yeti_pact(1); Yeti Lands: zin_cold_add_lean(10) | — |
| the_contest_of_stones | The Contest of Stones | the_herd_road_toll | — | 111,4 | 70 | zin_cold_add_giant_pact(1); Nivaros: zin_cold_add_lean(10); zin_pp_giants_stone_set [pending] | — |
| the_troll_watch_paid | The Troll-Watch Paid | the_trolls_bargain | the_troll_feud | 124,3 | 70 | realm:olsuaon: zin_cold_add_lean(15) [pending]; political_power -25 | — |
| the_troll_feud | The Troll Feud | the_trolls_bargain | the_troll_watch_paid | 126,3 | 70 | army_experience 10; war_support 0.05; realm:olsuaon: zin_cold_add_lean(-20) [pending] | — |
| the_massif_quiet | The Massif Quiet | the_troll_watch_paid or the_troll_feud | — | 125,4 | 70 | building infrastructure 1 random_owned; stability 0.03 | — |
| the_keel_halls_bought | The Keel-Halls Bought Off | the_keel_halls | the_keel_halls_raided | 120,3 | 70 | political_power -40; opinion Portogalor opinion_friendship true; non_aggression Portogalor | — |
| the_keel_halls_raided | The Keel-Halls Raided | the_keel_halls | the_keel_halls_bought | 122,3 | 70 | army_experience 10; navy_experience 10; war_support 0.03 | — |
| the_old_pacts_kept | The Old Pacts Kept | hearth_and_height, the_massif_quiet or the_keel_halls_bought or the_keel_halls_raided | — | 121,5 | 105 | add_spirit old_pacts; zin_cold_add_yeti_pact(1); zin_cold_add_giant_pact(1) | — |

### The Ports and the Forges

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_western_ports | The Western Ports | the_last_bridge | — | 30,2 | 35 | event carriers_trade | — |
| harbour_masters_charter | The Harbour-Master's Charter | the_western_ports | — | 29,3 | 35 | zin_coldor_seat_alorio; flag zin_coldor_open_protect_poloto; add_spirit harbour_charter | — |
| the_vindael_question | The Vindael Question | the_western_ports | — | 27,3 | 35 | event zin_cold.71 to Vindael | — |
| timber_for_the_west | Timber for the West | harbour_masters_charter or the_vindael_question | — | 31,4 | 35 | flag zin_cold_timber_market | — |
| the_western_dam | The Western Dam | the_western_ports | — | 35,3 | 35 | event western_dam to realm:veheland | realm:veheland |
| greefes_pilots | Greefe's Pilots | the_vindael_question | — | 25,4 | 35 | flag zin_coldor_open_greefe_pilots; Vindael: zin_cold_add_lean(10) | realm:greefe |
| northern_squadrons | The Shipwrights of Alorio | timber_for_the_west | — | 31,5 | 35 | flag zin_coldor_open_alorio; zin_coldor_recruit(harl); building dockyard 1 random_coastal; Vindael: zin_cold_add_lean(5) | — |
| iron_and_furs | Iron and Furs | the_last_bridge | — | 23,2 | 35 | flag zin_coldor_open_forges; building arms_factory 1 capital; zin_frost_hall_tally_focus_small | — |
| the_under_roads | The Under-Roads | iron_and_furs | — | 22,3 | 35 | event under_roads to Dountumm | — |
| sledge_roads | The Sledge Roads | the_under_roads | — | 21,4 | 35 | flag zin_coldor_open_sledge_road; building infrastructure 1 capital | — |
| the_coasting_trade | The Coasting Trade | the_western_ports | the_western_dam_taken | 31,3 | 70 | Vindael: zin_cold_add_lean(10); building naval_base 1 random_coastal; political_power 25 | — |
| the_western_dam_taken | The Western Dam Taken | the_western_ports | the_coasting_trade | 33,3 | 70 | claims_on realm:veheland [pending]; war_support 0.05; zin_frost_hall_tally_focus_small | — |
| polotos_charter | Poloto's Charter | harbour_masters_charter | — | 29,4 | 70 | opinion Poloto opinion_friendship true; building naval_base 1 random_coastal; zin_frost_hall_centre_focus_small | — |
| vindaels_compact | Vindael's Compact | the_vindael_question | — | 27,4 | 70 | Vindael: zin_cold_add_lean(10); opinion Vindael opinion_friendship true | — |
| the_under_roads_opened | The Under-Roads Opened | the_under_roads | — | 23,4 | 70 | building infrastructure 1 random_owned; opinion Dountumm opinion_friendship true; zin_cold_add_lean_all(2) | — |
| the_forges_lit | The Forges of Fandanar Lit | iron_and_furs | — | 24,3 | 70 | building industrial_complex 1 capital; zin_frost_hall_tally_focus_small | — |
| the_fandan_mouth | The Fandan Mouth Under the Crown | the_coasting_trade or the_western_dam_taken (available: polotos_charter or vindaels_compact) | — | 33,4 | 105 | building dockyard 1 random_coastal; add_spirit fandan_mouth; Vindael: zin_cold_add_lean(5) | — |

### The Long Winters

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| law_of_the_long_winter | Law of the Long Winter | the_long_winters | — | 97,2 | 70 | flag zin_cold_winter_stores; flag zin_coldor_long_winter_law; add_spirit law_of_the_long_winter_spirit | — |
| winter_stores | Winter Stores | every_steading_its_stores or the_crowns_granaries | — | 105,3 | 35 | flag zin_cold_winter_stores | — |
| the_long_winters | The Long Winters | the_frost_hall | — | 100,1 | 35 | event winter_count; flag zin_coldor_open_stock_stores | — |
| the_crowns_granaries | The Crown's Granaries | the_long_winters | every_steading_its_stores | 100,2 | 70 | zin_frost_hall_tally_focus_small; zin_cold_add_lean_all(3); building infrastructure 1 capital; flag zin_coldor_open_open_granaries | — |
| every_steading_its_stores | Every Steading Its Stores | the_long_winters | the_crowns_granaries | 103,2 | 70 | zin_frost_hall_guest_focus_small; stability 0.05; flag zin_coldor_open_ration_winter | — |
| the_fed_clans | The Fed Clans | the_crowns_granaries | — | 99,3 | 70 | zin_cold_add_lean_all(5); political_power -30 | — |
| bread_for_an_oath | Bread for an Oath | the_crowns_granaries | — | 101,3 | 70 | Pertolor: zin_cold_add_lean(10); Fearno: zin_cold_add_lean(10); zin_cold_update_reach; flag zin_coldor_open_bread_for_oath | — |
| the_hard_winter_eased | The Hard Winter Eased | law_of_the_long_winter | — | 97,3 | 70 | zin_cold_add_lean_all(4); stability 0.03; zin_holds_add_temper(-3) | — |
| the_steading_granaries | The Steading Granaries | every_steading_its_stores | — | 103,3 | 70 | building infrastructure 1 random_owned; stability 0.03; political_power -20; zin_cold_add_lean_all(2) | — |
| the_winter_is_the_crowns | The Winter Is the Crown's | the_fed_clans or bread_for_an_oath (available: the_hard_winter_eased or winter_stores) | — | 100,4 | 105 | add_spirit winter_crown_bread; zin_cold_update_reach | — |
| the_steadings_endure | The Steadings Endure | the_steading_granaries (available: the_hard_winter_eased or winter_stores) | — | 103,4 | 105 | add_spirit steadings_endure; zin_frost_hall_guest_focus_small | — |

### The Far Ice and the Silent Castle

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| beyond_the_last_steading | Beyond the Last Steading | the_old_peoples | — | 114,2 | 35 | zin_cold_chart_far_ice; zin_coldor_recruit(ysolde) | — |
| wardens_of_the_far_ice | Wardens of the Far Ice | beyond_the_last_steading | — | 114,3 | 35 | flag zin_coldor_far_wardens; add_spirit far_ice_wardens; Kvittumm: zin_cold_add_lean(5) | — |
| word_from_the_far_ice | Word from the Far Ice | wardens_of_the_far_ice | — | 113,4 | 35 | event word_far_ice | — |
| provisions_for_the_stranger | Provisions for the Stranger | word_from_the_far_ice | — | 112,5 | 35 | zin_einar_add_regard(10); zin_cold_reward_ice_host(10) | — |
| the_houseless_king | The King Without a House | word_from_the_far_ice | — | 114,5 | 35 | zin_einar_add_renown(3); zin_coldor_tale_at_moot | — |
| the_silent_castle | Legends of the Silent Castle | the_old_peoples | — | 117,2 | 35 | flag zin_cold_hall_respected; non_aggression Pertolor | — |
| guides_of_the_snow | Guides of the Snow | the_silent_castle | — | 116,3 | 35 | flag zin_cold_guides_north; zin_coldor_pertolor_guides | — |
| watch_fires_of_the_north | Watch-Fires of the North | the_silent_castle | — | 118,3 | 35 | flag zin_cold_watch_fires | — |
| guard_outside_the_hall | Stand Guard Outside the Hall | guides_of_the_snow or watch_fires_of_the_north | — | 117,4 | 35 | event zin_cold.61 to Pertolor | — |
| the_empty_hall | The Empty Hall | guides_of_the_snow or watch_fires_of_the_north | — | 119,4 | 35 | event empty_hall; guarantee Pertolor | — |
| the_far_ice_charted | The Far Ice Charted | wardens_of_the_far_ice | — | 115,4 | 70 | Kvittumm: zin_cold_add_lean(10); army_experience 5; stability 0.02 | — |
| the_vale_kept | The Vale Kept | guard_outside_the_hall or the_empty_hall | — | 116,5 | 70 | Pertolor: zin_cold_add_lean(5); stability 0.03; zin_holds_add_guard(1) | — |

### The World Beyond the Ice

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_world_beyond_the_ice | The World Beyond the Ice | — | — | 52,10 | 14 | event grain_stops | — |
| stand_apart | The Cold Lands Stand Apart | the_world_beyond_the_ice | timber_and_ships, the_white_companies | 46,11 | 14 | flag zin_cold_route_apart; zin_coldor_guard_the_league | — |
| the_winter_wall | The Winter Wall | stand_apart | — | 45,12 | 35 | zin_coldor_close_crossings; add_spirit winter_wall | — |
| timber_and_ships | Timber and Ships for the West | the_world_beyond_the_ice | stand_apart, the_white_companies | 50,11 | 14 | flag zin_cold_route_crossing | — |
| a_share_of_the_plunder | A Share of the Plunder | timber_and_ships | — | 49,12 | 35 | zin_cold_join_crossing | — |
| the_white_companies | The White Companies | the_world_beyond_the_ice | stand_apart, timber_and_ships | 54,11 | 14 | flag zin_cold_route_companies; zin_coldor_join_golden_cause | — |
| answer_the_heirs_call | Answer the Heir's Call | the_white_companies | — | 53,12 | 35 | zin_cold_sail_white_companies; zin_einar_join_coalition | — |
| the_north_remembers | The North Remembers | the_world_beyond_the_ice (available: the_ships_sold or the_winter_wall or a_share_of_the_plunder or answer_the_heirs_call) | — | 56,11 | 35 | global_flag zin_coldor_north_remembers; event peace_of_orsevel | — |
| the_grain_from_the_west | Grain from the West | stand_apart | — | 47,12 | 70 | political_power -40; stability 0.05; zin_holds_add_temper(-5) | — |
| the_cold_peace | The Cold Peace | the_winter_wall | — | 45,13 | 70 | stability 0.05; zin_cold_add_lean_all(3) | — |
| the_western_yards | The Western Yards | timber_and_ships | — | 51,12 | 70 | building dockyard 1 random_coastal; zin_holds_add_temper(3) | — |
| the_ships_sold | Ships Sold to the West | the_western_yards | — | 51,13 | 70 | political_power 75; navy_experience 15; zin_cold_sell_timber | — |
| the_companies_mustered | The White Companies Mustered | the_white_companies | — | 55,12 | 70 | zin_coldor_raise_steading_spears; army_experience 10; zin_cold_add_lean_all(2) | — |
| the_heirs_banner | Under the Heir's Banner | answer_the_heirs_call | — | 53,13 | 70 | war_support 0.05; army_experience 15; zin_cold_add_lean_all(3) | — |

### What the Ice Gives Back

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| songs_of_the_long_dark | Songs of the Long Dark | high_crown_of_the_north | — | 81,7 | 70 | zin_deep_open_ice; stability 0.03 | — |
| ice_walkers | Ice-Walkers | songs_of_the_long_dark | — | 81,8 | 70 | flag zin_deep_walkers_trained; army_experience 15 | — |
| kin_over_the_neck | Kin over the Neck | ice_walkers | — | 79,9 | 70 | flag zin_deep_kin_neck; opinion Gunwyn kin_neck_opinion true | — |
| kin_over_the_sea | Kin over the Sea | ice_walkers | — | 81,9 | 70 | flag zin_deep_kin_sea; opinion Adel kin_sea_opinion true | — |
| the_sun_crown | The Sun Crown | kin_over_the_neck, kin_over_the_sea | — | 80,10 | 105 | flag zin_deep_sun_crown_route; political_power 50 | — |
| the_old_hearths | The Old Hearths Found | ice_walkers | — | 83,9 | 70 | zin_cold_add_lean_all(3); political_power 40; stability 0.02 | — |

### Fifth Age: the settlement

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_moot_tree_settlement | The Moot Tree Settlement | — | — | 70,10 | 35 | event moot_tree | — |
| hendairs_wedding | Hendair's Wedding | the_moot_tree_settlement | — | 64,11 | 70 | event hendair_wedding to realm:hendair [pending]; zin_frost_hall_centre_focus_small | — |
| the_black_winds_due | The Black Wind's Due | the_moot_tree_settlement | — | 66,11 | 70 | event black_winds_due | — |
| the_one_oath | One Oath for Hearth and Wind | the_black_winds_due | — | 66,12 | 70 | zin_cold_add_defiance(-20); zin_frost_hall_guest_focus_small; stability 0.03 | — |
| the_empty_hall_sealed | The Empty Hall Sealed | the_moot_tree_settlement | — | 72,11 | 70 | event hall_sealed | — |
| the_northern_crowns | The Northern Crowns | the_moot_tree_settlement | — | 74,11 | 70 | event northern_crowns | — |

### Fifth Age I: The Hungry Compact

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_hungry_compact | The Hungry Compact | the_world_beyond_the_ice | — | 58,11 | 35 | event holds_starve | — |
| the_holds_answer | The Holds Answer | the_hungry_compact | — | 58,12 | 35 | zin_holds_add_temper(10); realm:holomar: zin_cold_add_lean(-10) [pending] | — |
| break_the_holds_open | Break the Holds Open | the_holds_answer | hold_by_the_sword, a_new_compact | 56,13 | 70 | zin_holds_release(30); zin_holds_add_temper(-30); zin_frost_hall_guest_focus_large; realm:holomar: zin_cold_add_lean(20) [pending]; realm:udrav: zin_cold_add_lean(20) [pending]; realm:belor: zin_cold_add_lean(20) [pending] | — |
| the_crown_of_the_free_holds | The Crown of the Free Holds | break_the_holds_open | — | 56,14 | 105 | add_spirit crown_of_free_holds; remove_spirit tally_office; zin_frost_hall_guest_focus_large | — |
| the_freedmens_moot | The Freedmen's Moot | the_crown_of_the_free_holds | — | 56,15 | 70 | zin_cold_add_lean_all(5); stability 0.05; manpower 10000 | — |
| hold_by_the_sword | Hold Them by the Sword | the_holds_answer | break_the_holds_open, a_new_compact | 58,13 | 70 | zin_holds_add_guard(3); zin_holds_add_temper(10); zin_frost_hall_tally_focus_large | — |
| the_iron_winter | The Iron Winter | hold_by_the_sword | — | 58,14 | 105 | add_spirit iron_winter; zin_cold_add_lean_all(-10); realm:belor: zin_cold_add_lean(-30) [pending] | — |
| udrav_hunted_down | Udrav Hunted Down | the_iron_winter | — | 58,15 | 70 | zin_holds_add_given(5); zin_holds_add_guard(1); realm:udrav: zin_cold_add_lean(-40) [pending] | — |
| a_new_compact | A New Compact | the_holds_answer | break_the_holds_open, hold_by_the_sword | 60,13 | 70 | zin_holds_offer_compacts; zin_holds_add_temper(-15); zin_frost_hall_centre_focus_large | — |
| the_grain_ships | The Grain Ships | a_new_compact | — | 60,14 | 70 | Vindael: zin_cold_add_lean(20); building naval_base 1 random_coastal | — |
| the_compact_rewritten | The Compact Kept | the_grain_ships | — | 60,15 | 105 | zin_holds_add_temper(-10); stability 0.05; political_power 50 | — |
| the_hunger_remembered | The Hunger Remembered | the_freedmens_moot or udrav_hunted_down or the_compact_rewritten | — | 58,16 | 35 | zin_cold_add_lean_all(3); stability 0.02 | — |

### Fifth Age II: The Giving Ice

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_giving_ice | The Giving Ice | the_moot_tree_settlement | — | 76,11 | 35 | event mild_summers | — |
| the_mild_summers | The Mild Summers | the_giving_ice | — | 73,12 | 70 | stability 0.03; manpower 5000; building infrastructure 1 random_owned; zin_holds_add_temper(-3) | — |
| settle_the_wild_ice | Settle the Wild Ice | the_mild_summers | — | 73,13 | 70 | building infrastructure 1 random_owned; zin_pp_men_settle_open [pending]; zin_cold_add_lean_all(2) | — |
| the_ice_road_fails | The Ice Road Fails | the_giving_ice | — | 75,12 | 70 | navy_experience 10; zin_cold_add_lean_all(2) | — |
| the_north_shore | The North Shore | the_ice_road_fails | — | 75,13 | 105 | wargoal Portogalor take_state_focus; realm:grindok: zin_cold_add_lean(20) [pending] | — |
| the_thaw_finds | The Thaw Finds | the_giving_ice | — | 77,12 | 70 | event thaw_finds | — |
| tawrhalwes_hall | Tawrhalwe's Hall | the_thaw_finds | — | 77,13 | 105 | flag zin_coldor_tawrhalwe_held; stability 0.03; zin_cold_add_lean_all(3) | — |
| the_white_dead_walk | The White Dead Walk | the_giving_ice | — | 79,12 | 70 | zin_coldor_raise_steading_spears; war_support 0.05; zin_cold_add_lean_all(3) | — |
| olsuaon_asks_back | Olsuaon Asks the Crown Back | the_white_dead_walk | — | 79,13 | 70 | realm:olsuaon: zin_cold_add_lean(20) [pending]; army_experience 5; zin_cold_add_lean_all(2) | — |
| the_gift_kept | The Ice's Gift Kept | settle_the_wild_ice or tawrhalwes_hall, olsuaon_asks_back or the_north_shore | — | 75,14 | 105 | add_spirit giving_ice; zin_cold_update_reach | — |

### Fifth Age III: The steersmen and the far ships

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| erdaes_ships | Ships from Beyond the Sea | the_moot_tree_settlement | — | 81,11 | 35 | event far_ships | realm:greefe |
| the_reef_licence | The Reef Warrant | erdaes_ships | — | 81,12 | 70 | realm:greefe: zin_cold_add_lean(15) [pending]; political_power 40 | — |
| a_harbour_at_alorio | A Harbour at Alorio | the_reef_licence | — | 81,13 | 70 | building dockyard 1 random_coastal; building naval_base 1 random_coastal | — |
| the_wider_sea | The Wider Sea | a_harbour_at_alorio | — | 81,14 | 105 | navy_experience 15; add_spirit wider_sea | — |

### Fifth Age IV: The Sun Crown

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_sun_crown_of_heulufaenn | The Sun Crown of Heulufaenn | tawrhalwes_hall | — | 77,14 | 105 | flag zin_coldor_sun_crown_open; zin_cold_update_reach | — |
| horidors_blessing | Horidor's Blessing | the_sun_crown_of_heulufaenn | — | 77,15 | 70 | Horidor: zin_cold_add_lean(20); opinion Horidor opinion_friendship true; flag zin_coldor_horidor_blessing | — |
| the_walkers_road | The Walkers' Road | horidors_blessing | — | 77,16 | 70 | zin_cold_add_lean_all(5); building infrastructure 1 random_owned | — |
| the_refusal_moot | The Refusal Moot | the_walkers_road | — | 77,17 | 35 | event refusal_moot | — |
| a_crown_of_all | A Crown of All | the_refusal_moot | a_crown_of_the_willing | 76,18 | 105 | zin_coldor_naepu_splits; add_spirit sun_crown; zin_cold_update_reach | — |
| a_crown_of_the_willing | A Crown of the Willing | the_refusal_moot | a_crown_of_all | 78,18 | 105 | add_spirit sun_crown; zin_cold_add_lean_all(3) | — |

### Fifth Age: the dark endings

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| close_the_last_bridge | Close the Last Bridge | the_moot_tree_settlement | the_dark_compact | 70,11 | 70 | zin_holds_end_rights; building bunker 2 capital; war_support 0.1; zin_holds_add_temper(-10); zin_frost_hall_guest_focus_small | — |
| the_dark_compact | The Dark Compact | the_moot_tree_settlement | close_the_last_bridge | 68,11 | 70 | political_power 100; zin_holds_add_temper(15); zin_cold_add_lean_all(-10) | — |

## Implementation

### Files

| File | Written by | Content |
| --- | --- | --- |
| `docs/design/focus/coldor.json` | hand-authored data | The tree (id `coldor`, tier `major`, countries `["Coldor"]`) |
| `common/national_focus/zin_coldor.txt` | `tools/content/modules/focus_compiler.mjs` | The 133 focuses |
| `common/ideas/zin_focus_coldor.txt` | same | The 32 spirits (`zin_coldor_<key>`) |
| `events/zin_coldor.txt` | same | Events `zin_coldor.1`–`.3` |
| `common/scripted_effects/zin_coldor.txt` | same | `zin_coldor_recruit` |
| `common/opinion_modifiers/zin_coldor.txt` | same | `zin_coldor_opinion_friendship` (+20, no decay), by the tree-declared opinion pattern of [00_contract_additions.md](../../04_mechanics/00_contract_additions.md) |
| `localisation/english/zin_focus_coldor_l_english.yml` | same | All the tree's text |

The compiler writes them in the builder's one transaction through the shared rewrite engine. Compiled, the tree replaces the interim Long Peace tree (`zin_long_peace_*`, written today by `tools/content/modules/vanilla_removal.mjs`) for Coldor. Every `call` and `check` named `zin_cold_*` is defined by the Cold Lands mechanic ([cold_lands.md](../../04_mechanics/cold_lands.md)) in `common/scripted_effects/zin_cold.txt` and `common/scripted_triggers/zin_cold.txt`; `zin_einar_add_regard` and `zin_einar_add_renown` by [Einar's journey](../../04_mechanics/einar_journey.md); `zin_lost_cause_add_strength` by the contract additions (Aenor's Golden Cause entry point).

- **Start spirit.** `zin_coldor_ports_against_interior` is added to Coldor at game start by the mechanic's hidden setup event `zin_cold.1` (requested from the Cold Lands spec); country histories come from the politics step and are not edited by the builder.
- **`raw` blocks:** four. *The Deep Iron Mines* puts steel 8 in a state with the mechanic's state flag `zin_holds_mine` when Coldor has one and otherwise in a random inland state (Iron is the engine resource `steel`, economy spec). *The Deep Shafts* puts steel 6 in a mine-hold state. *The Price of the Dead* reads Shadow popularity (`communism > 0.29`) and *The Right of the Fire*'s AI reads Light popularity (`democratic > 0.29`). The limit is ten.
- **`allow_branch`:** only `the_empty_hall` (`zin_horos_dead`) and `word_from_the_far_ice` (`zin_einar_awake`), each repeated in that focus's `available` (E4; compiler check 8). Both are refresh points E4 names: the journey's `zin_einar_advance_stage` refreshes layouts when it sets `zin_einar_awake`, and the Cold Lands region runner `zin_cold_monthly` marks every Cold Lands layout dirty each month, which covers `zin_horos_dead`. Every other changing condition of this tree is in `available` only.
- **Flags the tree sets:** `zin_coldor_accord_decisions` (*Envoys to the Steadings*; the mechanic's Accord decisions are visible with it), `zin_coldor_cheap_envoys` (*Steading Charters*; the mechanic's `zin_cold_send_envoys` costs 15 PP with it, requested from the Cold Lands spec), `zin_coldor_accord_open` (*Open the Accord*; the mechanic's `zin_cold_invite_to_accord` reads the focus, and this flag is the same fact), `zin_coldor_forts_counted` (record only). The mechanic's own flags the tree sets are `zin_cold_winter_stores`, `zin_cold_timber_market`, `zin_cold_iron_hand`, `zin_cold_open_hand`, `zin_cold_conquest`, `zin_cold_hall_respected`, `zin_cold_guides_north`, `zin_cold_watch_fires`, `zin_cold_route_apart`, `zin_cold_route_crossing`, `zin_cold_route_companies`, and the contract's `zin_lost_cause_member`.

### Icons

Every key is from the icon catalog ([../02_icon_catalog.md](../02_icon_catalog.md)); no new key is needed. Spirits use the icon of the focus that adds them; the start spirit `ports_against_interior` uses `harbour_lake`. No icon shows the stranger, Horos or Glo.

| Branch | Focus → icon |
| --- | --- |
| A | winter_crown `crown_iron`; queens_council `council_table`; crown_of_850 `charter_old`; chancellors_ledgers `ledger_coins`; ports_and_steadings `seal_royal`; marshals_counsel `war_council_map`; favour_the_ports `harbour_lake`; favour_the_steadings `farm_sowing`; one_crown_of_ice `crown_iron`; queens_progress `banner_plain`; law_of_the_long_winter `scroll_sealed`; high_crown_of_the_north `snow_peak` |
| B | iron_and_furs `mine_cart`; deep_iron_mines `mine_cart`; the_fur_trade `market_stalls`; winter_stores `granary`; sledge_roads `roads_paved`; forges_of_fandanar `forge_anvil`; halls_of_stone `quarry_stone`; hide_and_wool `workshop_tools`; fires_through_the_long_night `foundry_fire`; northern_workshops `guild_hall` |
| C | the_western_ports `harbour_lake`; harbour_masters_charter `seal_wax`; shipwrights_of_the_cold_coast `shipwright_yard`; grain_from_the_west `granary`; the_windwaith_question `toll_house`; timber_for_the_west `timber_mill`; long_sea_road `ship_voyage`; coastal_watch `lighthouse`; northern_squadrons `warship_sail`; masters_of_the_cold_seas `great_warship` |
| D | northern_accord `alliance_rings`; kinship_with_horidor `handshake_oath`; envoys_to_the_steadings `envoy`; highland_roads `mountain_pass`; winter_moot_gifts `tribute_chest`; steading_charters `charter_free`; open_the_accord `banner_league`; the_fearno_question `scroll_treaty`; the_coast_towns `fishing_boats`; the_frozen_crown `ice_field`; one_banner_of_the_ice `banner_plain` |
| E | isengard_question `war_council_map`; count_isengards_forts `scout_lantern`; envoys_to_isengard `envoy`; border_forts_of_coldor `fort_wall`; marriage_across_the_march `two_crowns`; the_iron_hand `sword_shield`; the_open_hand `olive_branch`; the_march_forts `pass_fort`; charter_for_isengard `charter_shield`; isengard_swears `handshake_oath`; isengard_must_kneel `siege_trebuchet`; kin_of_the_north `alliance_rings`; walls_of_isengard `fort_wall`; the_cold_lands_at_peace `olive_branch` |
| F | the_old_peoples `rune_stone`; the_hunting_grounds `yeti_claw`; the_frost_kings_hall `giant_hammer`; gifts_of_salt_and_iron `tribute_chest`; the_giants_toll `toll_house`; the_old_pacts `handshake_oath`; trackers_in_the_snow `footprints_snow`; giants_on_the_passes `mountain_pass`; hearth_and_height `snow_peak` |
| G | the_silent_castle `castle_ice`; leave_the_hall_in_peace `olive_branch`; northern_coast_watch `lighthouse`; guides_of_the_snow `scout_lantern`; watch_fires_of_the_north `beacon`; guard_outside_the_hall `frozen_gate`; the_empty_hall `empty_throne`; a_watch_on_mpe `eye_watchful` |
| H | the_winter_army `sword_shield`; snow_runners `footprints_snow`; grindoks_drill `spear_levy`; wardens_of_the_peaks `snow_peak`; frost_hardened `ice_field`; the_iron_levy `levy_muster`; war_sledges `caravan`; the_winter_host `war_drums`; the_white_host `banner_plain` |
| I | beyond_the_last_steading `compass_rose`; wardens_of_the_far_ice `scout_lantern`; the_hunters_trade `wild_hunt`; the_white_road `traders_road`; word_from_the_far_ice `ice_cavern`; provisions_for_the_stranger `granary`; the_houseless_king `crown_hailed` |
| J | the_world_beyond_the_ice `map_unrolled`; stand_apart `frozen_gate`; timber_and_ships `timber_mill`; the_white_companies `banner_league`; close_the_ports_to_war `anchor_rope`; the_winter_wall `fort_wall`; the_cold_endures `snow_peak`; the_western_contracts `scroll_treaty`; a_share_of_the_plunder `coin_chest`; answer_the_heirs_call `ship_voyage`; the_white_companies_hold `sword_shield`; the_north_remembers `book_lore` |
| K | the_last_bridge `bridge_oaths`; the_tally_masters_office `seal_chancellor`; count_the_given `birth_rolls`; the_mine_holds `lantern_chain`; the_timber_holds `tree_silver`; the_road_of_the_given `roads_paved`; compact_with_the_south `charter_wall`; tally_guard_companies `spear_levy`; the_price_of_the_dead `grave_field`; a_watch_on_the_north_bank `river_ford`; the_holds_at_court `council_table`; the_iron_tally `forge_anvil`; longer_terms `scroll_sealed`; the_deep_shafts `abyss_stair`; chains_for_the_white_host `levy_muster`; the_tally_unending `grave_host`; the_right_of_the_fire `beacon`; shorter_terms `regency_seals`; settlers_of_the_north `lake_town`; the_given_are_guests `alms_bread`; free_men_of_the_north `charter_golden`; the_hold_market `market_stalls`; labour_contracts `black_compact`; penal_companies_for_hire `potent_blade`; the_bread_price_doubled `bracelet_seal`; masters_of_the_chain_trade `coin_chest` |

### Tree-declared scripted effects

`common/scripted_effects/zin_coldor.txt`:

| Name | Does |
| --- | --- |
| `zin_coldor_recruit` (`character`) | `recruit_character` for the named proposed character; no-op if already recruited |

### Characters (proposed)

| Id | Name | Role | Recruited by |
| --- | --- | --- | --- |
| `zin_coldor_harl` | Captain Harl of the Cold Coast | Navy leader, skill 3, trait `blue_water_expert` | *The Northern Squadrons* |
| `zin_coldor_ysolde` | Warden Ysolde of the Far Ice | Corps commander, skill 3, traits `winter_specialist`, `trickster` | *Beyond the Last Steading* |

Both use the game's own unit-leader traits, as the characters spec does. The starting court (Queen Vaestia, Chancellor Essen Hendair, Harbour-Master Alorio Siul, Marshal Grindok Azlen) comes from the characters spec ([02_lore/02_characters.md](../../02_lore/02_characters.md)).

## AI

- Base weights are in the tables; "hist" factors apply under the historical rule.
- Peace-time branches first; the war focuses (`the_march_forts`, `walls_of_isengard`, `the_world_beyond_the_ice`, `answer_the_heirs_call`) have weights of 100 to 200 so the AI takes them when they open.
- Accord decisions, feeding and timber sales follow the mechanic's AI section.
- On `free`, the three final-war routes are weighted: stand apart 40; timber and ships 30, ×2 if Coldor favoured the ports; White Companies 30, ×2 at regard ≥ 25, ×2 in the Golden Cause.

## Acceptance

1. The compiler builds `coldor.json` with no errors: 133 focuses, unique keys and positions, every prerequisite above its focus, the exclusives (*Favour the Ports* / *Favour the Steadings*, *The Iron Hand* / *The Open Hand*, the three final-war routes and the three ways of branch K) symmetric, every cost 35 or 70 days, four `raw` blocks; compiler checks 1–7 pass.
2. Every focus icon is a catalog key and every event picture a picture key with the standard crop; every modifier in the spirits table exists in the game's `modifiers_documentation.md`; every `zin_cold_*` call, check and event exists in the mechanic's files.
3. The HOI4 Agent Tools focus inspector reports no errors; `hoi4_focus_render` draws the tree within 39 columns (x 0 to 38) and 14 rows (y 0 to 13).
4. On 1 Thaw 4A 1748: no war focus is available; no visible focus mentions the stranger, the ice or the war-king (branch I's lower half is hidden); no text names Afrit.
5. Isolated Linux run, one in-game year under the historical rule: AI Coldor takes *The Winter Crown of Fandanar*, *The Kept Fire*, *The Queen's Council*, *Iron and Furs*, *The Melkgard Question* and *The Western Ports* by Longnight 4A 1748 (±120 days) and declares no war.
6. Long historical observer run: `the_iron_hand` by 4A 1751; `the_march_forts` in 4A 1752; `timber_for_the_west` before 4A 1753; `stand_apart` within 120 days of `zin_war_of_last_crowns`; Coldor never declares a full war.
7. With `zin_rule_cold_isengard = open_hand`: `the_open_hand`, `charter_for_isengard` and, in at least one of three seeds, `isengard_swears` by 4A 1760.
8. Under the historical rule AI Coldor takes *The Last Bridge* and *The Tally-Master's Office* in 4A 1748 and *The Iron Tally* in 4A 1751 or later, and never *The Right of the Fire*, *The Hold Market* or *The Price of the Dead*.
9. Every `zin_holds_*` and `zin_long_ice_*` call and flag the tree reads exists in the mechanic's files once the holds module is built, and until then they are listed in `tools/content/data/focus_registry_major_a.json`.

## Open questions

Settled here (proposed): *Favour the Ports* stays the historical choice, because the timber sales to the West need the ports; "the White Companies" stays the name of the Cold Lands expedition.

Owner questions still open ([OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md)); the work proceeds on each proposal:

1. Coldor in the final war (owner short list 10): the Cold Lands stand apart and sell timber to the West; the other two routes are play, not history.
2. Are Captain Harl and Warden Ysolde welcome as proposed characters? Proposal: yes, recruited only by their focuses.
3. Should a human crown be able to court the Yeti Lands and Titanos at all? Proposal: yes, through the pacts, which never make them subjects or faction members.
4. Queen or king in Fandanar? Proposal: Queen Vaestia, from the characters spec. The country history now recruits King Aldor as ruler, so the tree's Queen texts and the court disagree, which is left to the characters lane.
5. Branch K's characters, the Tally-Master (advisor) and a camp-born captain of the trusties (corps commander), are not recruited yet: their names are left to the owner's taste and their portraits to the portrait lane. The office's effect is the spirit `tally_office` until then.

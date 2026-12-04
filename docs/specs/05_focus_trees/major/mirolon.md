# Mirolon focus tree

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026. **Priority:** 4. **Phase:** 4.

**Superseded in part (28 November 2026):** the tree's rework (`docs/plans/mirolon_rework/plan.md`, approved by the lead under owner answer 286) replaces the Design sections below: 84 focuses in twelve blocks, the Long Fire, the Warden's Council, the Watch-Year, the March of the Watch and the rework's decisions and missions. Its build departures are in `docs/plans/mirolon_rework/build_notes.md`, and its positions in `docs/design/focus/mirolon.json`. The Purpose, Lore basis and Implementation sections still stand where the plan does not change them. Merging the plan into this spec is queued for the documentation pass after the Fifth Age tree.

## Purpose

Mirolon is the free human realm of lakes, forests and coast that stands between Volgan's Ember Lands and the Middle Lands. Volgan conquered it in the First Age; it is free again, and it is the only power in 4A 1748 that takes his return seriously. Its tree is about watching, proving and preparing: scouting the Ember Lands, building the forts on the passes, warning courts that laugh, and finding friends. When the storm comes, Mirolon chooses between a last stand and a court in exile, and after Volgan's body breaks it can rise again.

Tree id `mirolon`; country Mirolon (tier A, [01_tiers_and_coverage.md](../01_tiers_and_coverage.md)). 83 focuses. Mechanic: [Volgan and the Southern Dominion](../../04_mechanics/volgan_southern_dominion.md) (Mirolon's proof and passes). Data format: [00_format_and_compiler.md](../00_format_and_compiler.md).

## Lore basis

**Established:** Mirolon lies in the Ember Lands and opposes Volgan (working table). Volgan invaded Mirolon in the latter First Age and made it the opening of his campaign against Aenor. In the Fourth Age he retakes Mirolon and marches north. Mirolon's political status differs between ages. The Grand Alliance of King Edran defeated Volgan at Dardan; its follow-up invasion of the Ember Lands failed against Elzon, and the elves blamed Aenor's king for their dead. The Elven Refusal still stands.

**Proposed (vault, *Fourth Age Chronology*):** Mirolon fortified its passes about 4A 1650; its envoy was laughed out of Parim in 4A 1736; at the start only Mirolon's scouts take the signs seriously; "if Mirolon holds the passes, Volgan's march north is delayed or broken" is one of the places where history can turn.

**Proposed (this spec):** every focus, spirit, event and number; Mirolon as an elective warden-realm whose High Warden is chosen for life by the pass-lords and the lake towns (it fits the map's Light ideology and `zin_light_wardens` stance and the vault's "human kingdom"); High Warden Maeric, Captain Ranic Varrow and Scout-Master Hadric Thorne; the Heron Watch; the exile court; Mirolon's return after the body breaks.

**Kept open:** the place of Dardan, the King of Demons, what remains of Volgan. Mirolon's texts speak of "the fields where the First Age died" and never place Dardan. "Mirolon Rises Again" says the master of Nafeher has fallen, not that he is dead. No Mirolon text names Afrit, and none names Einar: "Hope from the North" speaks only of "news from the north".

## Design

### The peaceful start

Nothing in rows 0 to 6 is a war. Mirolon scouts, builds, argues in the Wardens' Hall and sends envoys. Only "The Storm Comes" branch is military in the strict sense, and it needs Volgan to be at war with Mirolon. "Carry the War South" is the only focus that can make Mirolon the attacker in a war, and it needs Volgan's body to be destroyed first; the Pass-Lords' Hunt opens only a border war against the warrens under the passes, a conflict short of war.

### Layout

| Rows | Columns | Route | Focuses |
| --- | --- | --- | ---: |
| 0–2 | 1–50 | The trunk | 7 |
| 2–9 | 8–13 | The Long Fire | 18 |
| 2–9 | 14–18 | The Herons and the Veil | 14 |
| 1–7 | 0–7 | The Warden's Council | 18 |
| 3–8 | 20–25 | Stone on the Passes | 16 |
| 3–9 | 34–39 | The Outer March | 14 |
| 3–6 | 40–46 | The Granaries and the Crown-Lords | 12 |
| 8–14 | 40–47 | The Old Price | 18 |
| 3–8 | 48–53 | Voices to the North | 16 |
| 10–15 | 14–19 | Lake and Coast | 12 |
| 3–7 | 26–33 | The Storm Comes (the war band) | 16 |
| 9–15 | 26–33 | The Hidden Mirolon | 12 |
| 9–17 | 0–6 | The Bent Crown | 17 |
| 17–21 | 26–33 | Mirolon Rises Again | 12 |
| 23–28 | 2–6 | Fifth Age: the shared age | 8 |
| 23–27 | 11–16 | Fifth Age I: Mirolon Comes Home | 8 |
| 23–28 | 22–28 | Fifth Age II: The Ember Hunt | 12 |
| 23–25 | 34–36 | Fifth Age III: The Unbroken Watch | 4 |
| 23–25 | 40–42 | Fifth Age IV: The Long Night | 4 |
| 23–24 | 48–50 | Fifth Age V and VI | 4 |
| | | **Total** (Fourth Age 202, Fifth Age band 40) | **242** |

Width: columns 0–53 (54, the lead's ruling of 28 November 2026: about 50); depth: rows 0–28 (29). Each route keeps a column group; the Fifth Age band sits below behind `allow_branch` (`zin_mirolon_fifth_age_open`). The layout is a layered pass tuned against the focus inspector's connector metrics (`docs/plans/mirolon_rework/build_notes.md`). Rows marked pending wait on `tools/content/data/mirolon_places.json` and are left out of the compiled game. What each focus does and why is in `docs/plans/mirolon_rework/plan.md` section 13 and `restructure_addendum.md`; the tables below are the design file's.

### The trunk

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| wardens_hall | The Wardens' Hall | — | — | 29,0 | 35 | zin_warden_council_open; flag zin_mirolon_open_council; event wardens_council | — |
| memory_of_the_first_conquest | The Memory of the First Conquest | wardens_hall | — | 23,1 | 35 | event archives | — |
| stone_on_the_passes | Stone on the Passes | watch_on_the_passes | — | 59,1 | 70 | flag zin_mirolon_open_pass_forts; zin_mirolon_add_passes(10) | — |
| the_march_of_the_watch | The March of the Watch | wardens_hall (available: memory_of_the_first_conquest) | — | 12,1 | 35 | flag zin_mirolon_open_march; event march_luminor [pending] | — |
| voices_to_the_north | Voices to the North | counting_the_fires | — | 85,3 | 35 | flag zin_mirolon_open_send_envoy; political_power 25 | — |
| watch_on_the_passes | The Watch on the Passes | — (available: wardens_hall) | — | 72,0 | 35 | flag zin_mirolon_watch_open; zin_mirolon_fire_open; zin_mirolon_add_proof(3) | — |
| counting_the_fires | The Count of Lamps | the_long_fire (available: wardens_hall) | — | 91,2 | 35 | event count_of_lamps | — |

### The Long Fire

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| signs_at_the_grave_fields | Signs at the Grave-Fields | counting_the_fires | — | 96,3 | 35 | event grave_signs | — |
| ledger_of_warnings | The Ledger of Warnings | scout_masters_school (available: signs_at_the_grave_fields) | — | 67,3 | 70 | zin_mirolon_tree_warn_parim; flag zin_mirolon_open_send_ledger; zin_mirolon_add_proof(10) | — |
| proof_no_court_can_laugh_at | Proof No Court Can Laugh At | ledger_of_warnings | — | 68,4 | 70 | zin_mirolon_belief_floor(60); global_flag zin_mirolon_proof_shown; remove_spirit unheeded_warnings; zin_mirolon_tree_warn_parim | — |
| watch_never_sleeps | The Watch Never Sleeps | deep_patrols or proof_no_court_can_laugh_at | — | 70,5 | 35 | flag zin_mirolon_never_sleeps; add_spirit watch_never_sleeps_spirit; zin_mirolon_add_belief(5) | — |
| a_stranger_at_the_beacons | A Stranger at the Beacons | watch_on_the_passes | — | 73,1 | 35 | event stranger_at_beacons | — |
| the_long_fire | The Long Fire | watch_on_the_passes | — | 84,1 | 35 | event beacon_line; flag zin_mirolon_open_light_fire; flag zin_mirolon_open_relight | — |
| signal_towers | Two Lamps to Every Tower | the_long_fire | — | 77,2 | 35 | flag zin_mirolon_fire_fast | — |
| two_lamps | The Beacon-Silver | the_long_fire | — | 93,2 | 35 | flag zin_mirolon_open_beacon_silver | realm:luminor |
| the_east_pass_tower | The East Pass Tower | the_long_fire | — | 79,2 | 35 | event east_pass_tower to Nolorim | — |
| light_it_early | Light It Early | the_long_fire | keep_the_fire_dark | 81,2 | 70 | flag zin_mirolon_light_early; zin_mirolon_add_belief(-5); zin_mirolon_tower_set(2, 2) | — |
| keep_the_fire_dark | Keep the Fire Dark | the_long_fire | light_it_early | 83,2 | 70 | flag zin_mirolon_fire_dark; zin_mirolon_add_belief(5); zin_warden_council_hall_focus_small | — |
| the_early_lamp | The Early Lamp | light_it_early | — | 81,3 | 70 | zin_mirolon_fire_light | — |
| the_dark_ledger | The Ledger in the Dark | keep_the_fire_dark | — | 83,3 | 70 | zin_mirolon_add_belief(5); zin_mirolon_tree_warn_parim | — |
| the_keepers_paid | The Keepers Paid | the_long_fire | — | 85,2 | 70 | zin_mirolon_fire_refresh; zin_mirolon_tower_set(3, 2); political_power -25; flag zin_mirolon_open_pay_keepers | — |
| the_hill_towers | The Hill Towers Relit | signal_towers | — | 76,3 | 70 | zin_mirolon_tower_set(2, 2); zin_mirolon_tower_set(5, 2); flag zin_mirolon_open_keep_hill_towers | — |
| the_herez_tower | Herez's Tower Relit | signal_towers | — | 78,3 | 70 | zin_mirolon_tower_set(4, 2); opinion Herez opinion_lamps_paid true | — |
| the_count_made_true | The Count Made True | proof_no_court_can_laugh_at | — | 68,5 | 70 | zin_mirolon_add_belief(10); zin_warden_council_hall_focus_small; flag zin_mirolon_open_drill_lighting | — |
| the_fire_believed | The Fire Believed | the_count_made_true (available: watch_never_sleeps or the_herez_tower) | — | 68,6 | 105 | zin_mirolon_belief_floor(50); opinion Aenor opinion_lamps_paid true; opinion Herez opinion_lamps_paid true; opinion Nolorim opinion_lamps_paid true | — |

### The Herons and the Veil

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| scouts_beyond_the_heat | Scouts Beyond the Heat | watch_on_the_passes | — | 71,1 | 35 | flag zin_mirolon_open_season_veil; zin_mirolon_add_proof(5); Puvulan: zin_volgan_add_veil(-3) | — |
| scout_masters_school | The Herons | scouts_beyond_the_heat | — | 71,2 | 70 | zin_mirolon_found_herons; zin_mirolon_add_proof(3) | — |
| deep_patrols | Deep Patrols | ledger_of_warnings | — | 65,4 | 35 | flag zin_mirolon_herons_ops; Puvulan: zin_volgan_add_veil(-5) | — |
| kin_across_the_sound | Kin Across the Sound | scout_masters_school | — | 72,3 | 35 | event knights_families | — |
| plots_in_the_swamp_towns | Plots in the Swamp Towns | kin_across_the_sound | — | 72,4 | 35 | flag zin_mirolon_open_root_out | — |
| the_fire_on_the_horn | Fire on the Horn | kin_across_the_sound | — | 74,4 | 70 | flag zin_mirolon_open_horn_raid | place:the_horn |
| the_heron_masters | The Heron-Masters | scout_masters_school | — | 74,3 | 70 | army_experience 5; zin_mirolon_add_belief(3) | — |
| pierce_the_veil | Pierce the Veil | deep_patrols | count_the_musters | 64,5 | 70 | event veil_pierced | — |
| count_the_musters | Count the Musters | deep_patrols | pierce_the_veil | 66,5 | 70 | zin_mirolon_add_belief(5); zin_mirolon_tree_warn_parim | — |
| the_veil_thinned | The Veil Thinned | pierce_the_veil | — | 64,6 | 105 | zin_mirolon_add_belief(10); opinion Aenor opinion_lamps_paid true | — |
| the_swamp_eyes | Eyes in the Swamp Towns | plots_in_the_swamp_towns | — | 72,5 | 70 | zin_warden_council_lake_focus_small; zin_mirolon_add_belief(2) | — |
| the_knight_turned | A Knight of Gornlur Turned | kin_across_the_sound | — | 76,4 | 70 | event knight_turned to realm:gornlur; zin_mirolon_add_belief(3) | realm:gornlur |
| gornlur_divided | Gornlur Divided | count_the_musters, the_knight_turned or the_swamp_eyes | — | 70,6 | 105 | zin_mirolon_add_passes(10); zin_mirolon_add_belief(5) | — |
| the_horn_watched | The Horn Watched | the_fire_on_the_horn | — | 74,5 | 70 | building coastal_bunker 1 random_coastal; zin_mirolon_add_belief(3) | — |

### The Warden's Council

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| high_wardens_council | The Candidates of the Hall | wardens_hall | — | 26,1 | 35 | event candidates | — |
| seats_for_pass_lords | Seats for the Pass-Lords | wardens_hall | — | 28,1 | 35 | flag zin_mirolon_open_pass_seat; zin_warden_council_pass_tool | — |
| charter_of_the_lake_towns | Charter of the Lake Towns | wardens_hall | — | 40,1 | 35 | flag zin_mirolon_open_lake_charter; zin_warden_council_lake_tool | — |
| the_watch_year | The Watch-Year | wardens_hall (available: seats_for_pass_lords or charter_of_the_lake_towns) | — | 34,1 | 70 | zin_mirolon_watch_year_law; flag zin_mirolon_open_watch_year | — |
| elective_crown | The High Warden's Seal | the_watch_year (available: seats_for_pass_lords) | warden_assembly | 36,2 | 70 | flag zin_mirolon_warden_seal; zin_warden_council_pass_focus_small; add_spirit warden_kingship | — |
| warden_assembly | The Assembly of Wardens | the_watch_year (available: charter_of_the_lake_towns) | elective_crown | 38,2 | 70 | flag zin_mirolon_assembly; zin_warden_council_lake_focus_small; add_spirit warden_assembly_spirit | — |
| the_unbending | The Unbending | memory_of_the_first_conquest | the_bent_years_remembered | 22,2 | 35 | global_flag zin_mirolon_never_bent; zin_warden_council_pass_focus_large; add_spirit unbending_oath | — |
| the_bent_years_remembered | The Quiet of the Bent Years | memory_of_the_first_conquest | the_unbending | 24,2 | 35 | zin_warden_council_lake_focus_large; flag zin_mirolon_open_silent_toll; flag zin_mirolon_bent_remembered | — |
| the_candidates_named | The Candidates Named | high_wardens_council | — | 26,2 | 70 | zin_mirolon_name_candidates; zin_warden_council_hall_focus_small | — |
| the_watch_kept | The Watch-Year Kept | the_watch_year | the_watch_shortened, the_watch_doubled | 30,2 | 70 | zin_mirolon_watch_set_kept; zin_warden_council_hall_focus_small | — |
| the_watch_shortened | The Watch-Year Shortened | the_watch_year | the_watch_kept, the_watch_doubled | 32,2 | 70 | zin_mirolon_watch_set_shortened; zin_warden_council_lake_focus_small | — |
| the_watch_doubled | The Watch-Year Doubled | the_watch_year | the_watch_kept, the_watch_shortened | 34,2 | 70 | zin_mirolon_watch_set_doubled; zin_warden_council_pass_focus_small | — |
| the_march_lords_seated | The March Lords Seated | seats_for_pass_lords | — | 28,2 | 70 | zin_warden_council_pass_focus_small; stability 0.03 | — |
| the_lake_towns_heard | The Lake Towns Heard | charter_of_the_lake_towns | — | 40,2 | 70 | zin_warden_council_lake_focus_small; stability 0.03 | — |
| the_hall_agreed | The Hall Agreed | elective_crown or warden_assembly (available: the_march_lords_seated or the_lake_towns_heard) | — | 37,3 | 70 | zin_warden_council_hall_focus_large | — |
| the_successor_sworn | The Successor Sworn | the_hall_agreed (available: the_candidates_named) | — | 37,4 | 105 | stability 0.05; zin_warden_council_hall_focus_small | — |
| the_unbent_law | The Unbent Law | the_unbending | — | 22,3 | 70 | zin_warden_council_pass_focus_large; zin_mirolon_belief_floor(30) | — |
| the_bent_years_taught | The Bent Years Taught | the_bent_years_remembered | — | 24,3 | 70 | zin_warden_council_lake_focus_small; stability 0.03 | — |

### Stone on the Passes

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_second_gate | The Gates of the Ash Stair | stone_on_the_passes | — | 56,2 | 70 | flag zin_mirolon_open_ready_storm; zin_mirolon_start_ready_storm; zin_mirolon_add_passes(20) | — |
| the_iron_gate | The Iron Gate | the_second_gate | — | 53,3 | 70 | event iron_gate to Puvulan; zin_mirolon_add_passes(15) | — |
| fallback_lines | Sunken Roads and Fallback Lines | the_second_gate | — | 55,3 | 35 | flag zin_mirolon_open_prepare_bridges | — |
| passes_are_shut | The Passes Are Shut | the_iron_gate, fallback_lines | — | 51,4 | 35 | flag zin_mirolon_passes_shut; add_spirit passes_shut; zin_warden_council_pass_focus_small | — |
| captain_of_the_passes | The Captain of the Passes | the_second_gate | — | 57,3 | 35 | raw recruit_character = zin_mirolon_almon; flag zin_mirolon_open_pass_companies | — |
| under_the_passes | Under the Passes | stone_on_the_passes | — | 62,2 | 35 | event warrens_found | — |
| the_warren_charter | The Warren Charter | under_the_passes | the_pass_lords_hunt | 61,3 | 35 | event warren_charter to Krittik; zin_warden_council_lake_tool | — |
| the_pass_lords_hunt | The Pass-Lords' Hunt | under_the_passes | the_warren_charter | 63,3 | 35 | zin_mirolon_claim_krittik; flag zin_mirolon_open_hunt_warrens; zin_warden_council_pass_focus_small | — |
| the_ash_stair_gates | The Gates of the Ash Stair | the_second_gate | — | 59,3 | 70 | zin_mirolon_add_passes(10); building bunker 1 mirolon_passes | — |
| the_sunken_roads | The Sunken Roads | fallback_lines | — | 55,4 | 70 | zin_mirolon_add_passes(5); army_experience 5 | — |
| the_gate_wardens | The Gate-Wardens | the_iron_gate | — | 53,4 | 70 | zin_mirolon_add_passes(5); zin_warden_council_pass_focus_small | — |
| the_pass_companies | The Pass Companies Raised | captain_of_the_passes | — | 57,4 | 70 | zin_mirolon_raise_pass_companies; army_experience 5; zin_warden_council_pass_focus_small | — |
| the_warren_diggers | The Warren-Diggers | the_warren_charter | — | 61,4 | 70 | building bunker 1 mirolon_passes; zin_mirolon_add_passes(5) | — |
| the_warrens_cleared | The Warrens Cleared | the_pass_lords_hunt | — | 63,4 | 70 | zin_mirolon_add_passes(5); army_experience 5; zin_warden_council_pass_focus_small | — |
| the_passes_proven | The Passes Proven | the_ash_stair_gates or the_sunken_roads (available: the_gate_wardens or the_pass_companies) | — | 59,5 | 70 | zin_mirolon_add_passes(10); zin_warden_council_pass_focus_small | — |
| another_road_sought | Volgan Seeks Another Road | passes_are_shut | — | 51,5 | 105 | zin_mirolon_add_belief(5); zin_mirolon_tree_warn_parim | — |

### The Outer March

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| one_realm_one_watch | One Realm, One Watch | the_march_of_the_watch | the_free_march | 10,2 | 35 | zin_mirolon_swear_march; flag zin_mirolon_open_call_march | — |
| the_outer_watch_sworn | The Outer Watch Sworn | the_march_of_the_watch | — | 5,2 | 35 | event outer_watch to realm:fornoro | realm:fornoro |
| valimons_wall | Valimon's Wall | the_outer_watch_sworn | — | 4,3 | 35 | flag zin_mirolon_open_valimon | realm:fornoro, place:valimon |
| the_petrel_routes | The Petrel Routes | the_march_of_the_watch | — | 8,2 | 35 | flag zin_mirolon_open_petrel_fleet; flag zin_mirolon_gialven_price | — |
| the_free_march | The Free March | the_march_of_the_watch | one_realm_one_watch | 12,2 | 70 | flag zin_mirolon_free_march; zin_warden_council_lake_focus_small; guarantee realm:luminor [pending] | — |
| the_march_bound | The March Bound to the Hall | one_realm_one_watch | — | 10,3 | 70 | zin_mirolon_add_passes(5); zin_warden_council_pass_focus_small; flag zin_mirolon_open_march_levies | — |
| the_marchs_own_law | The March's Own Law | the_free_march | — | 12,3 | 70 | zin_warden_council_lake_focus_small; stability 0.03 | — |
| luminors_quarrel | Luminor's Beacon-Silver | the_march_bound or the_marchs_own_law | — | 11,4 | 70 | event beacon_quarrel to realm:luminor; zin_mirolon_tower_set(1, 2) | realm:luminor |
| gialvens_wayfinders | Gialven's Wayfinders | the_petrel_routes | — | 8,3 | 70 | navy_experience 10; building naval_base 1 random_coastal; zin_mirolon_add_belief(2) | — |
| the_petrel_fleet | The Petrel Fleet | gialvens_wayfinders | — | 8,4 | 70 | building dockyard 1 random_coastal; zin_mirolon_add_belief(3) | — |
| fornoro_by_consent | Fornoro Sworn by Consent | the_outer_watch_sworn | — | 6,3 | 70 | zin_warden_council_hall_focus_small; stability 0.03 | realm:fornoro |
| the_valimon_garrison | Valimon's Garrison | valimons_wall | — | 4,4 | 70 | zin_mirolon_add_passes(5); building bunker 1 random_owned | realm:fornoro |
| the_outer_lamps | The Outer Lamps Lit | fornoro_by_consent or the_valimon_garrison or the_petrel_fleet | — | 8,5 | 70 | zin_mirolon_tower_set(1, 2); zin_mirolon_add_belief(3) | — |
| the_outer_watch_complete | The Outer Watch Sworn | the_outer_lamps (available: the_march_bound or the_marchs_own_law) | — | 8,6 | 105 | zin_mirolon_add_belief(5); add_spirit outer_watch | — |

### The Granaries and the Crown-Lords

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_watch_levies | The Watch's Levies | the_march_of_the_watch | — | 1,2 | 35 | flag zin_mirolon_open_levy_green; flag zin_mirolon_open_gelon_sworn | realm:gelon |
| the_grain_seized | Gelon's Granaries | the_watch_levies | bread_for_the_watch | 0,3 | 35 | zin_mirolon_claim_granaries; flag zin_mirolon_open_seize_granaries; zin_warden_council_pass_focus_small | realm:gelon, place:gelon_granaries |
| bread_for_the_watch | Bread for the Watch | the_watch_levies | the_grain_seized | 2,3 | 35 | event bread_treaty to realm:gelon; zin_warden_council_lake_focus_small | realm:gelon |
| the_crown_lords | The Crown-Lords | the_march_of_the_watch | — | 19,2 | 35 | event mirodor_claim | realm:mirodor |
| the_silent_tolls_broken | The Silent Tolls | the_march_of_the_watch | — | 15,2 | 70 | event silent_tolls to Halia | — |
| mirodors_homage | Mirodor's Homage | the_crown_lords | a_mirodor_match | 18,3 | 70 | event mirodor_homage to realm:mirodor [pending]; zin_warden_council_pass_focus_small | — |
| a_mirodor_match | A Match with Mirodor | the_crown_lords | mirodors_homage | 20,3 | 70 | zin_warden_council_lake_focus_small; stability 0.03 | — |
| the_hung_crown_settled | The Hung Crown Settled | mirodors_homage or a_mirodor_match | — | 19,4 | 70 | zin_warden_council_hall_focus_large | — |
| halias_tolls_ended | Halia's Tolls Ended | the_silent_tolls_broken | — | 14,3 | 70 | zin_mirolon_add_belief(3); building infrastructure 1 random_owned | — |
| the_galleys_answered | The Galleys Answered | the_silent_tolls_broken | — | 16,3 | 70 | navy_experience 10; building coastal_bunker 1 random_coastal; zin_mirolon_add_belief(2) | — |
| gelons_granaries_filled | Gelon's Granaries Filled | the_grain_seized or bread_for_the_watch | — | 1,4 | 70 | zin_warden_council_hall_focus_small; stability 0.03 | — |
| the_grain_and_crown | The Grain and the Crown Settled | gelons_granaries_filled or halias_tolls_ended, the_hung_crown_settled or the_galleys_answered | — | 15,5 | 105 | add_spirit granary_march; zin_warden_council_hall_focus_small | — |

### The Old Price

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_old_bargain | The Old Bargain | wardens_hall (available: the_march_of_the_watch) | — | 46,1 | 35 | event old_bargain to Mohelin | — |
| ask_the_price | Ask the Price | the_old_bargain | never_again | 43,2 | 70 | event price_asked | — |
| never_again | Never Again | the_old_bargain | ask_the_price | 47,3 | 70 | flag zin_mirolon_never_swamp; zin_warden_council_pass_focus_small; zin_mirolon_add_passes(5) | — |
| the_old_chronicle | The Chronicle That Names Nothing | the_old_bargain | — | 49,2 | 70 | event old_chronicle | — |
| the_price_named | The Price Named | ask_the_price | — | 41,3 | 70 | event price_named | — |
| the_reed_paths | The Reed Paths Learned | ask_the_price | — | 45,3 | 70 | army_experience 5; zin_warden_council_lake_focus_small; flag zin_mirolon_open_walk_reed_paths | — |
| the_serpent_envoys | The Serpent-Envoys | the_price_named | — | 39,4 | 70 | opinion Mohelin opinion_lamps_paid true; non_aggression Mohelin; flag zin_mirolon_open_swamp_gifts | — |
| the_price_paid | The Price Paid | the_price_named | the_price_withheld | 41,4 | 70 | political_power -75; flag zin_mirolon_old_bargain; opinion Mohelin opinion_lamps_paid true; zin_warden_council_hall_focus_small | — |
| the_price_withheld | The Price Withheld | the_price_named | the_price_paid | 43,4 | 70 | war_support 0.05; zin_warden_council_pass_focus_small | — |
| the_serpents_tithe | The Serpents' Tithe | the_price_paid | — | 40,5 | 70 | stability -0.03; opinion Mohelin opinion_lamps_paid true; zin_warden_council_hall_focus_small | — |
| the_swamp_refuge | The Swamp Refuge Promised | the_price_paid | — | 42,5 | 70 | Mohelin: guarantee Mirolon; flag zin_mirolon_refuge_promised | — |
| the_swamp_maps | The Swamp Maps | the_reed_paths | — | 45,4 | 70 | building infrastructure 1 random_owned; zin_mirolon_add_belief(2) | — |
| the_hidden_roads_south | The Hidden Roads South | the_swamp_maps | — | 45,5 | 70 | army_experience 5; zin_warden_council_lake_focus_small | — |
| the_refuge_stores | Stores in the Swamp | the_swamp_refuge or the_hidden_roads_south | — | 44,6 | 70 | building infrastructure 1 random_owned; zin_warden_council_lake_focus_small | — |
| the_bargain_kept | The Bargain Kept | the_swamp_refuge, the_refuge_stores or the_serpents_tithe | — | 41,7 | 105 | add_spirit bargain_kept; zin_mirolon_add_belief(5) | — |
| the_swamp_closed | The Swamp Closed | never_again or the_price_withheld | — | 47,5 | 70 | building bunker 1 random_owned; zin_mirolon_add_passes(5); zin_warden_council_pass_focus_small | — |
| the_reed_watch | The Reed Watch | the_swamp_closed | — | 47,6 | 70 | building bunker 1 random_owned; zin_mirolon_add_belief(2) | — |
| mirolon_stands_alone | Mirolon Stands Alone | the_reed_watch | — | 47,7 | 105 | add_spirit no_refuge; zin_mirolon_add_passes(10) | — |

### Voices to the North

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| envoy_to_parim | An Envoy to Parim | voices_to_the_north | — | 81,4 | 35 | zin_mirolon_tree_warn_parim; flag zin_mirolon_offers_silver | — |
| friendship_with_herez | Friendship with Herez | voices_to_the_north | — | 88,4 | 35 | event herez_friendship to Herez | — |
| southern_marches_pact | The Southern Marches Pact | friendship_with_herez | — | 87,5 | 35 | event marches_pact to Herez | — |
| free_realms_of_the_ember_lands | The Free Realms of the South | voices_to_the_north | — | 83,4 | 35 | zin_mirolon_invite_south | — |
| ask_the_lost_cause | Ask the Golden Cause | envoy_to_parim | warden_league | 81,5 | 35 | event lost_cause_request to Aenor | — |
| warden_league | The Heron Watch | free_realms_of_the_ember_lands | ask_the_lost_cause | 83,5 | 35 | zin_mirolon_leave_oath; faction warden_league; zin_mirolon_tree_invite_league | — |
| a_wall_of_realms | A Wall of Realms | ask_the_lost_cause or warden_league | — | 85,6 | 35 | zin_mirolon_wall_of_realms | — |
| appeal_to_gala | An Appeal to Gala | southern_marches_pact | — | 87,6 | 35 | Gala: flag zin_mirolon_elves_remember; event appeal_to_gala to Gala | — |
| the_north_listens | The North Listens | a_wall_of_realms | — | 85,7 | 35 | flag zin_mirolon_north_listens; zin_world_add_gathering_dark(3); zin_mirolon_tree_warn_parim | — |
| herezs_heron_watch | Herez's Heron Watch | friendship_with_herez | — | 89,5 | 70 | opinion Herez opinion_lamps_paid true; zin_mirolon_add_belief(3) | — |
| galas_rangers | Gala's Rangers | appeal_to_gala | — | 87,7 | 70 | opinion Gala opinion_lamps_paid true; army_experience 5; zin_mirolon_add_belief(3) | — |
| the_oath_renewed_at_parim | The Oath Renewed at Parim | ask_the_lost_cause | — | 81,6 | 70 | opinion Aenor opinion_lamps_paid true; zin_mirolon_add_belief(5) | — |
| the_league_banners | The League's Banners | warden_league | — | 83,6 | 70 | invite Herez; zin_mirolon_add_belief(3) | — |
| bennen_invited | Bennen Invited | free_realms_of_the_ember_lands | — | 85,5 | 70 | opinion realm:bennen opinion_lamps_paid true; zin_mirolon_add_belief(2) | realm:bennen |
| the_south_answers_the_watch | The South Answers the Watch | southern_marches_pact or the_league_banners | — | 89,7 | 70 | guarantee Herez; zin_mirolon_add_belief(3) | — |
| the_north_will_come | The North Will Come | the_north_listens (available: the_oath_renewed_at_parim or the_south_answers_the_watch) | — | 85,8 | 105 | zin_mirolon_belief_floor(40); add_spirit friends_in_the_north | — |

### Lake and Coast

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| lake_and_coast | Lake and Coast | counting_the_fires | — | 94,3 | 35 | flag zin_mirolon_open_lake_forges; building industrial_complex 1 capital; zin_warden_council_lake_focus_small | — |
| parim_bankers | Loans from Parim's Bankers | lake_and_coast | own_coin | 91,4 | 35 | building industrial_complex 1 random_owned; building industrial_complex 1 random_owned; zin_mirolon_borrow_parim | — |
| own_coin | Mirolon's Own Coin | lake_and_coast | parim_bankers | 93,4 | 35 | flag zin_mirolon_open_strike_silver; add_spirit own_coin_spirit | — |
| siege_granaries | Granaries Against the Siege | parim_bankers or own_coin | — | 95,5 | 35 | flag zin_mirolon_open_fill_granaries; zin_mirolon_start_granaries | — |
| mencnons_charts | Mencnon's Charts | lake_and_coast | — | 99,4 | 35 | event mencnon_charts to realm:mencnon | realm:mencnon |
| the_lake_forges_lit | The Lake Forges Lit | lake_and_coast | — | 95,4 | 70 | building arms_factory 1 capital; zin_warden_council_lake_focus_small | — |
| the_salt_bargain | The Salt Coast's Bargain | lake_and_coast | — | 97,4 | 70 | opinion Halia opinion_lamps_paid true; building infrastructure 1 random_owned; zin_warden_council_lake_focus_small | — |
| the_lake_fleets | The Lake Fleets | the_salt_bargain | — | 97,5 | 70 | building naval_base 1 random_coastal; zin_warden_council_lake_focus_small | — |
| the_beacon_silver_struck | The Beacon-Silver Struck | own_coin | — | 93,5 | 70 | zin_mirolon_tower_set(5, 2); political_power 40 | — |
| the_houses_repaid | The Houses Repaid | parim_bankers | — | 91,5 | 70 | political_power -50; stability 0.05; zin_warden_council_hall_focus_small | — |
| the_sea_of_deaths_charted | The Sea of Deaths Charted | mencnons_charts | — | 99,5 | 70 | navy_experience 10; zin_mirolon_add_belief(2) | realm:mencnon |
| the_watch_paid_for | The Watch Paid For | the_beacon_silver_struck or the_houses_repaid (available: the_lake_forges_lit or the_lake_fleets) | — | 92,6 | 105 | add_spirit paid_watch; zin_mirolon_fire_refresh | — |

### The Storm Comes (the war band)

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_storm_comes | The Storm Comes | — | — | 29,9 | 14 | zin_mirolon_fire_true; event storm_comes; war_support 0.1 | — |
| last_stand_at_the_passes | The Last Stand at the Passes | the_storm_comes | into_the_swamp, the_exile_court | 25,10 | 14 | flag zin_mirolon_last_stand; add_spirit last_stand; zin_warden_council_pass_focus_small | — |
| into_the_swamp | Into the Swamp | the_storm_comes | last_stand_at_the_passes, the_exile_court | 28,10 | 14 | flag zin_mirolon_swamp_exile; flag zin_mirolon_exile_ready | — |
| the_exile_court | The Exile Court | the_storm_comes | last_stand_at_the_passes, into_the_swamp | 31,10 | 14 | flag zin_mirolon_exile_ready; manpower 5000 | — |
| burn_the_bridges | Burn the Bridges | last_stand_at_the_passes or into_the_swamp | — | 18,11 | 14 | zin_mirolon_scorch; flag zin_mirolon_bridges_ready | — |
| hold_every_stone | Hold Every Stone | the_storm_comes | — | 22,10 | 21 | zin_mirolon_start_hold_stone | — |
| evacuate_the_lake_towns | Evacuate the Lake Towns | the_storm_comes (available: into_the_swamp or the_exile_court) | — | 33,10 | 21 | flag zin_mirolon_evacuated; manpower 10000; zin_warden_council_lake_focus_small | — |
| the_passes_held | The Passes Held | burn_the_bridges (available: hold_every_stone) | — | 18,12 | 35 | event passes_held; Puvulan: flag zin_volgan_seeks_another_road; zin_mirolon_belief_all(30); add_spirit pride_of_the_passes | — |
| the_court_abroad | The Court Abroad | evacuate_the_lake_towns | — | 33,11 | 35 | flag zin_mirolon_open_petition_host; raw add_legitimacy = 10 | — |
| the_swamp_government | The Reed Hall | into_the_swamp | — | 27,11 | 35 | flag zin_mirolon_open_herons_night; flag zin_mirolon_open_keep_beacon; flag zin_mirolon_mohelin_tie | — |
| the_last_lines | The Last Lines | last_stand_at_the_passes | — | 25,11 | 70 | zin_mirolon_add_passes(10); building bunker 1 mirolon_passes | — |
| every_company_stands | Every Pass Company Stands | the_last_lines | — | 25,12 | 70 | zin_mirolon_raise_pass_companies; war_support 0.05; zin_warden_council_pass_focus_small | — |
| the_swamp_roads | The Swamp Roads | into_the_swamp | — | 29,11 | 70 | building infrastructure 1 random_owned; zin_warden_council_lake_focus_small | — |
| the_reed_hall | The Reed Hall | the_swamp_government | — | 27,12 | 70 | stability 0.05; zin_mirolon_add_belief(3) | — |
| the_hosts_abroad | The Court's Hosts Abroad | the_exile_court | — | 31,11 | 70 | army_experience 10; zin_mirolon_add_belief(3) | — |
| the_court_petitions | Petitions in Every Court | the_court_abroad | — | 33,12 | 70 | opinion Aenor opinion_lamps_paid true; opinion Gala opinion_lamps_paid true; zin_mirolon_add_belief(3) | — |

### The Hidden Mirolon

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| hope_from_the_north | Hope from the North | the_storm_comes (available: the_passes_held or the_hidden_mirolon or the_rising_ready) | — | 20,10 | 35 | zin_mirolon_call_answerers; war_support 0.1 | — |
| the_hidden_mirolon | The Hidden Mirolon | the_storm_comes (available: hold_every_stone or the_court_abroad or the_swamp_government) | — | 38,10 | 35 | flag zin_mirolon_open_hidden; zin_mirolon_raise_resistance | — |
| the_salt_graves | The Salt Graves | the_hidden_mirolon | — | 35,11 | 35 | flag zin_mirolon_salt_graves; zin_mirolon_add_belief(3) | — |
| the_herons_raids | The Herons' Raids | the_hidden_mirolon | — | 37,11 | 70 | army_experience 5; zin_mirolon_add_belief(3) | — |
| the_lake_towns_resist | The Lake Towns Resist | the_hidden_mirolon | — | 39,11 | 70 | zin_warden_council_lake_focus_small; zin_mirolon_add_belief(3) | — |
| the_shaded_lamps | The Shaded Lamps | the_hidden_mirolon | — | 41,11 | 70 | zin_mirolon_tower_set(2, 1); zin_mirolon_add_belief(2) | — |
| the_bread_wrappers | Letters on Bread-Wrappers | the_lake_towns_resist | — | 39,12 | 70 | zin_mirolon_add_belief(3); stability 0.03 | — |
| the_supply_barges_burned | The Supply Barges Burned | the_herons_raids | — | 37,12 | 70 | army_experience 5; war_support 0.05; zin_mirolon_add_belief(2) | — |
| the_quiet_count | The Quiet Count | the_bread_wrappers | — | 39,13 | 70 | zin_mirolon_add_belief(5) | — |
| the_dead_not_raised | The Dead Not Raised | the_salt_graves | — | 35,12 | 70 | zin_mirolon_add_belief(5); stability 0.03 | — |
| the_hidden_muster | The Hidden Muster | the_supply_barges_burned or the_quiet_count | — | 37,14 | 70 | zin_mirolon_raise_pass_companies; zin_mirolon_add_belief(3) | — |
| the_rising_ready | The Rising Ready | the_hidden_muster (available: the_dead_not_raised or the_shaded_lamps) | — | 37,15 | 70 | zin_mirolon_add_belief(5); zin_warden_council_hall_focus_small | — |

### The Bent Crown

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| envoys_from_nafeher | Envoys from Nafeher | — | — | 51,9 | 14 | event terms_from_nafeher | — |
| the_bent_crown | The Bent Crown | envoys_from_nafeher | — | 49,10 | 35 | zin_mirolon_bent_crown; add_spirit bent_tolls | — |
| the_second_unbending | The Second Unbending | the_unbending_prepared or the_bent_lords_counted | — | 46,15 | 35 | zin_mirolon_unbend; global_flag zin_mirolon_never_bent; remove_spirit bent_tolls | — |
| refuse_the_envoys | Refuse the Envoys | envoys_from_nafeher | — | 52,10 | 70 | war_support 0.05; zin_warden_council_pass_focus_small | — |
| the_envoys_sent_home | The Envoys Sent Home | refuse_the_envoys | — | 52,11 | 70 | zin_mirolon_add_passes(5); zin_mirolon_add_belief(3) | — |
| the_refusal_remembered | The Refusal Remembered | the_envoys_sent_home | — | 52,12 | 105 | zin_mirolon_add_belief(5); stability 0.03 | — |
| the_toll_gate_kept | The Toll-Gate Kept | the_bent_crown | — | 47,11 | 70 | zin_warden_council_lake_focus_small; political_power 25 | — |
| the_grave_tithe | The Grave-Tithe Paid | the_bent_crown | — | 50,11 | 70 | manpower -2000; stability -0.03; zin_warden_council_lake_focus_small | — |
| the_quiet_years | The Quiet Years Kept | the_toll_gate_kept | — | 47,12 | 70 | stability 0.05; zin_warden_council_hall_focus_small | — |
| the_tithe_rolls_hidden | The Tithe-Rolls Hidden | the_grave_tithe | — | 50,12 | 70 | zin_mirolon_add_belief(3) | — |
| the_young_hidden | The Young Hidden | the_tithe_rolls_hidden | — | 50,13 | 70 | manpower 2000; zin_mirolon_add_belief(3) | — |
| a_heron_in_nafeher | A Heron in Nafeher | the_quiet_years | — | 48,13 | 70 | zin_mirolon_add_belief(3); army_experience 5; flag zin_mirolon_open_heron_to_nafeher | — |
| the_bent_lords_counted | The Bent Lords Counted | the_quiet_years | — | 46,13 | 70 | zin_warden_council_pass_focus_small; flag zin_mirolon_open_count_bent_lords | — |
| the_unbending_prepared | The Unbending Prepared | a_heron_in_nafeher or the_young_hidden | — | 49,14 | 70 | zin_mirolon_add_belief(5); zin_mirolon_add_passes(5) | — |
| the_tithe_rolls_burned | The Tithe-Rolls Burned | the_second_unbending | — | 45,16 | 70 | zin_mirolon_add_belief(10); stability 0.05 | — |
| the_toll_gate_broken | The Toll-Gate Broken | the_second_unbending | — | 47,16 | 70 | zin_mirolon_add_passes(10); war_support 0.05 | — |
| the_unbent_south | The Unbent South | the_tithe_rolls_burned or the_toll_gate_broken | — | 46,17 | 105 | add_spirit twice_unbent; opinion Herez opinion_lamps_paid true; zin_mirolon_add_belief(5) | — |

### Mirolon Rises Again

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| mirolon_rises_again | Mirolon Rises Again | hope_from_the_north | — | 20,11 | 35 | zin_mirolon_restore; event mirolon_rises | — |
| bury_the_dead_of_two_ages | Bury the Dead of Two Ages | mirolon_rises_again | — | 16,12 | 35 | stability 0.1; zin_mirolon_bury_the_dead; zin_mirolon_add_belief(10) | — |
| the_free_south | The Free South | carry_the_war_south or a_watch_for_the_ages | — | 17,14 | 70 | political_power 100; flag zin_mirolon_free_south; zin_mirolon_free_south | — |
| a_watch_for_the_ages | A Watch for the Ages | bury_the_dead_of_two_ages | carry_the_war_south | 15,13 | 35 | add_spirit watch_for_ages; zin_mirolon_belief_floor(60) | — |
| rebuild_the_gates | Rebuild the Gates | mirolon_rises_again | — | 20,12 | 35 | zin_mirolon_add_passes(20); building bunker 2 mirolon_passes | — |
| carry_the_war_south | Carry the War South | rebuild_the_gates | a_watch_for_the_ages | 19,13 | 35 | event carry_war_south | — |
| the_exiles_return | The Exiles Return | mirolon_rises_again | — | 23,12 | 70 | manpower 10000; zin_warden_council_lake_focus_small | — |
| the_lake_towns_rebuilt | The Lake Towns Rebuilt | the_exiles_return | — | 23,13 | 70 | building industrial_complex 1 random_owned; stability 0.05; zin_warden_council_lake_focus_small | — |
| every_lamp_relit | Every Lamp Relit | rebuild_the_gates | — | 21,13 | 70 | zin_mirolon_tower_set(1, 2); zin_mirolon_tower_set(2, 2); zin_mirolon_tower_set(3, 2); zin_mirolon_tower_set(4, 2); zin_mirolon_tower_set(5, 2) | — |
| the_swamp_thanked | The Swamp Thanked | bury_the_dead_of_two_ages | — | 17,13 | 70 | opinion Mohelin opinion_lamps_paid true; zin_mirolon_add_belief(3) | — |
| the_south_marches_with_us | The South Marches with Us | carry_the_war_south | — | 19,14 | 70 | opinion Herez opinion_lamps_paid true; army_experience 10; zin_mirolon_add_belief(3) | — |
| the_hall_restored | The Hall Restored | the_lake_towns_rebuilt or every_lamp_relit | — | 22,14 | 105 | zin_warden_council_hall_focus_large; stability 0.05 | — |

### Fifth Age: the shared age

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_watch_after_the_storm | The Watch After the Storm | — | — | 70,9 | 35 | event watch_after | — |
| the_beacon_silver_question | The Beacon-Silver Question | the_watch_after_the_storm | — | 56,10 | 70 | event beacon_quarrel to realm:luminor [pending]; zin_warden_council_hall_focus_small | — |
| the_salt_coast | The Salt Coast | the_watch_after_the_storm | — | 58,10 | 70 | opinion Halia opinion_lamps_paid true; building infrastructure 1 random_owned; zin_warden_council_lake_focus_small | — |
| the_thunder_salt | The Thunder Salt | the_salt_coast | — | 58,11 | 70 | building arms_factory 1 capital; zin_warden_council_lake_focus_small | — |
| the_watch_laws_renewed | The Watch Laws Renewed | the_watch_after_the_storm | — | 60,10 | 70 | zin_mirolon_watch_set_kept; zin_warden_council_hall_focus_small | — |
| the_last_lighting | The Last Lighting | the_watch_laws_renewed or the_thunder_salt | — | 56,12 | 70 | zin_mirolon_tower_set(2, 2); zin_mirolon_tower_set(3, 2); zin_mirolon_add_belief(10) | — |
| the_watch_remembered | The Watch Remembered | the_last_lighting | — | 56,13 | 70 | stability 0.05; zin_mirolon_belief_floor(50) | — |
| the_watch_for_the_new_age | A Watch for the New Age | the_watch_remembered (available: the_beacon_silver_question or the_salt_coast) | — | 56,14 | 105 | add_spirit new_age_watch; zin_warden_council_hall_focus_small | — |

### Fifth Age I: Mirolon Comes Home

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_road_to_miherta | The Road to Miherta | the_watch_after_the_storm | — | 62,10 | 35 | zin_warden_council_lake_focus_small; zin_mirolon_add_belief(5) | — |
| mohelins_price_paid | Mohelin's Price Paid | the_road_to_miherta | — | 61,11 | 70 | political_power -50; opinion Mohelin opinion_lamps_paid true; zin_warden_council_hall_focus_small | — |
| miherta_retaken | Miherta Retaken | the_road_to_miherta | — | 63,11 | 70 | stability 0.1; zin_mirolon_add_belief(10); zin_warden_council_hall_focus_small | — |
| the_crown_question | The Crown Question | miherta_retaken | — | 63,12 | 70 | event crown_question | — |
| mirodors_dispute | Mirodor's Crown Dispute | the_crown_question | — | 61,13 | 70 | zin_warden_council_pass_focus_small; political_power 25 | — |
| the_lake_kingdom | The Lake-Kingdom | the_crown_question | the_crown_stays_hung | 63,13 | 70 | add_spirit lake_kingdom; zin_warden_council_lake_focus_large | — |
| the_crown_stays_hung | The Crown Stays Hung | the_crown_question | the_lake_kingdom | 65,13 | 70 | zin_warden_council_pass_focus_large; stability 0.05 | — |
| the_lake_march | The Lake-March | the_lake_kingdom or the_crown_stays_hung (available: mirodors_dispute or mohelins_price_paid) | — | 64,14 | 105 | add_spirit lake_march; zin_mirolon_add_belief(5) | — |

### Fifth Age II: The Ember Hunt

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_ember_hunt | The Ember Hunt | the_watch_after_the_storm | — | 68,10 | 35 | event ember_hunt | — |
| valimon_relieved | Valimon Relieved | the_ember_hunt | — | 65,11 | 70 | zin_mirolon_add_passes(5); army_experience 5 | — |
| the_horn_cleared | The Horn Cleared | the_ember_hunt | — | 67,11 | 70 | building coastal_bunker 1 random_coastal; navy_experience 10; zin_mirolon_tower_set(3, 2) | — |
| gornlur_falls | The Fall of Gornlur | valimon_relieved | — | 65,12 | 105 | wargoal realm:gornlur take_state_focus [pending]; war_support 0.05; zin_mirolon_add_belief(5) | — |
| oxurs_tower | Oxur's Tower | the_ember_hunt | — | 69,11 | 105 | wargoal Oxur take_state_focus | — |
| the_book_of_names | The Book of Names | oxurs_tower | — | 69,12 | 70 | zin_mirolon_add_belief(10); stability 0.03 | — |
| the_siege_of_nafeher | The Siege of Nafeher | gornlur_falls or the_book_of_names | — | 67,13 | 105 | wargoal Puvulan take_state_focus; army_experience 10 | — |
| the_gate_broken | The Gate Broken | the_siege_of_nafeher | — | 67,14 | 105 | global_flag zin_mirolon_gate_broken; zin_mirolon_add_belief(15) | — |
| the_hunt_supplied | The Hunt Supplied | the_ember_hunt | — | 71,11 | 70 | building arms_factory 1 random_owned; zin_warden_council_lake_focus_small | — |
| the_hunts_allies | The Hunt's Sworn Friends | the_hunt_supplied | — | 71,12 | 70 | opinion Herez opinion_lamps_paid true; opinion Nolorim opinion_lamps_paid true; opinion Aenor opinion_lamps_paid true; zin_mirolon_add_belief(3) | — |
| the_watch_kept_on | The Watch Kept On | the_gate_broken | the_watch_laid_down | 66,15 | 70 | add_spirit watch_kept_on; zin_warden_council_pass_focus_small | — |
| the_watch_laid_down | The Watch Laid Down | the_gate_broken | the_watch_kept_on | 68,15 | 70 | manpower 10000; stability 0.05; zin_warden_council_lake_focus_large | — |

### Fifth Age III: The Unbroken Watch

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_unbroken_watch | The Unbroken Watch | the_watch_after_the_storm | — | 74,10 | 35 | zin_mirolon_add_belief(10); zin_mirolon_add_passes(10) | — |
| the_hunt_sails_early | The Hunt Sails Early | the_unbroken_watch | — | 73,11 | 70 | army_experience 10; war_support 0.05; zin_mirolon_add_belief(3) | — |
| no_debt_to_mohelin | No Debt to Mohelin | the_unbroken_watch | — | 75,11 | 70 | political_power 50; zin_warden_council_pass_focus_small | — |
| pride_unbroken | The Pride of the Unbroken | the_hunt_sails_early or no_debt_to_mohelin | — | 74,12 | 105 | add_spirit unbroken_pride; zin_mirolon_belief_floor(70) | — |

### Fifth Age IV: The Long Night

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_long_night | The Long Night | the_watch_after_the_storm | — | 79,10 | 35 | war_support 0.1; zin_mirolon_add_belief(5) | — |
| the_swamp_holds | The Swamp Holds | the_long_night | — | 77,11 | 70 | opinion Mohelin opinion_lamps_paid true; stability 0.03; zin_warden_council_lake_focus_small | — |
| the_unbowed | The Unbowed | the_long_night | — | 79,11 | 70 | zin_mirolon_add_passes(15); zin_warden_council_pass_focus_large | — |
| a_lamp_in_the_dark | A Lamp in the Dark | the_swamp_holds or the_unbowed | — | 78,12 | 105 | add_spirit lamp_in_dark; zin_mirolon_belief_floor(60) | — |

### Fifth Age V and VI

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_tithe_rolls_question | The Tithe-Rolls Question | the_watch_after_the_storm | — | 84,10 | 35 | zin_warden_council_hall_focus_small | — |
| the_rolls_burned_at_last | The Rolls Burned at Last | the_tithe_rolls_question | the_toll_gate_kept_on | 83,11 | 70 | zin_mirolon_add_belief(10); stability 0.05 | — |
| the_toll_gate_kept_on | The Toll-Gate Kept On | the_tithe_rolls_question | the_rolls_burned_at_last | 85,11 | 70 | political_power 75; zin_warden_council_lake_focus_small | — |
| the_fire_kept_mirolons | The Fire Kept Mirolon's Own | the_long_night | — | 81,11 | 35 | zin_mirolon_add_belief(10); zin_mirolon_tower_set(2, 2); war_support 0.05 | — |

## Implementation

### Files and builder

| Path | Written by | Content |
| --- | --- | --- |
| `docs/design/focus/mirolon.json` | authored data (source of truth) | id `mirolon`, tier `major`, countries `["Mirolon"]`, in the format of [00_format_and_compiler.md](../00_format_and_compiler.md) |
| `common/national_focus/zin_mirolon.txt` | `tools/content/modules/focus_compiler.mjs` (new) | The compiled tree; `country` weight on Mirolon's tag, resolved from the name at build time |
| `common/ideas/zin_focus_mirolon.txt` | focus compiler | The spirits above (`zin_mirolon_<key>`) |
| `events/zin_mirolon.txt` | focus compiler | Namespace `zin_mirolon`, the 12 events above |
| `common/scripted_effects/zin_mirolon.txt` | focus compiler | The tree-declared effects below |
| `localisation/english/zin_focus_mirolon_l_english.yml` | focus compiler | All text (UTF-8 with BOM, Windows-1252 characters only) |

The compiled tree replaces the interim "Long Peace" tree (`zin_long_peace_*`, written today by `tools/content/modules/vanilla_removal.mjs`) for Mirolon. The mechanic's files (`zin_dominion.*`) come from the mechanic's module (proposed `tools/content/modules/mech_volgan_dominion.mjs`, [volgan_southern_dominion.md](../../04_mechanics/volgan_southern_dominion.md)), including the characters `zin_mirolon_maeric` (leader), `zin_mirolon_almon` and `zin_mirolon_hadric`. The tree adds no character; it recruits the last two.

**Start state.** Country history comes from the politics step, so the mechanic's startup event `zin_dominion.1` adds the start spirits `zin_mirolon_long_watch` and `zin_mirolon_unheeded_warnings`, sets `zin_mirolon_proof` 15 and `zin_mirolon_passes` 30, and makes `zin_mirolon_maeric` the leader in place of the generated ruler (stance `zin_light_wardens`).

### Tree-declared scripted effects

| Effect | Does |
| --- | --- |
| `zin_mirolon_tree_warn_parim` | Calls the Aenor mechanic's `zin_aenor_event_for_parim` with `zin_dominion.5` (Mirolon's Warning): the Aenor realm that holds Parim, else Aenor (decision F7) |
| `zin_mirolon_tree_invite_league` | `every_country` with flag `zin_mirolon_league_friend` that is in no faction: `add_to_faction` into Mirolon's Heron Watch |

### Flags and names

| Name | Kind | Set by | Read by |
| --- | --- | --- | --- |
| `zin_mirolon_watch_open`, `zin_mirolon_exile_ready`, `zin_mirolon_holds`, `zin_mirolon_parim_laughed` | Mirolon flags | this tree; the mechanic | the mechanic's decisions and events |
| `zin_mirolon_elves_remember`, `zin_mirolon_herez_friend`, `zin_mirolon_lost_cause_friend`, `zin_mirolon_evacuated`, `zin_mirolon_declined_south`, `zin_mirolon_free_south`, `zin_mirolon_north_listens` | Mirolon flags | this tree | this tree (AI and availability); `zin_mirolon_north_listens` also by the AI of `zin_dominion.5` |
| `zin_mirolon_league_friend` | flag on invitees | event 4 | `zin_mirolon_tree_invite_league` |
| `zin_herez_marches_pact`, `zin_herez_heard_mirolon` | Herez flags | events 5 and 3 | Herez's tree and AI |
| `zin_gala_rangers_mirolon` | Mirolon flag | event 7 | this tree |
| `zin_lost_cause_member` | country flag (Aenor mechanic) | event 6 | Aenor's Golden Cause |
| `zin_mirolon_add_proof` ("proof"), `zin_mirolon_add_passes` ("passes"), `zin_mirolon_scorch`, `zin_mirolon_raise_resistance`, `zin_mirolon_restore`, `zin_volgan_add_veil`, `zin_world_add_gathering_dark` | scripted effects | the mechanic; world systems | — |
| `zin_mirolon_occupied`, `zin_is_site_mirolon_passes` | scripted triggers | the mechanic; key sites | — |
| `zin_mirolon_proof`, `zin_mirolon_passes`, `zin_court_corruption` | variables (conditions) | the mechanic; Aenor | — |

The faction "The Heron Watch" (proposed) is created by `warden_league` with Mirolon as leader through `create_faction_from_template` (decision E3). Its template `zin_faction_warden_league` and joining rule `zin_faction_rule_join_warden_league` (members: countries with `zin_mirolon_league_friend`; rules `war_declaration_rule_faction_leader_only`, `call_to_war_rule_faction_leader_only`, `change_leader_rule_never`) are requested from the diplomacy spec's list of factions formed in play. The road is exclusive with the Golden Cause road.

### Compiler notes

- "variable zin_mirolon_proof above 59" compiles to the variable condition; "at_war_with Volgan or variable …" to an `or`.
- `raw` blocks: three (two `recruit_character`, one `is_government_in_exile = yes` condition, which have no compiler form). Limit ten.

### Icons

Every key is from the icon catalog ([02_icon_catalog.md](../02_icon_catalog.md)); the sprites `GFX_focus_zin_<key>` and `GFX_idea_zin_<key>` exist in game today. Spirits use the icon of the focus that adds them; the start spirits use `pass_fort` (`long_watch`) and `seal_royal` (`unheeded_warnings`).

| Branch | Focus → icon |
| --- | --- |
| 1 | lake_and_coast `harbour_lake`; lake_fisheries `fishing_boats`; coast_harbours `harbour_lake`; storm_pilots `storm_sea`; trade_with_the_north `market_stalls`; coastal_watch_towers `lighthouse`; forest_timber `timber_mill`; arms_of_the_lake `forge_anvil`; siege_granaries `granary`; parim_bankers `ledger_coins`; own_coin `coin_chest`; war_footing `levy_muster` |
| 2 | watch_on_the_passes `pass_fort`; scouts_beyond_the_heat `scout_lantern`; counting_the_fires `beacon`; scout_masters_school `scout_lantern`; signs_at_the_grave_fields `grave_field`; ledger_of_warnings `scroll_sealed`; deep_patrols `ranger_cloak`; proof_no_court_can_laugh_at `seal_royal`; watch_never_sleeps `eye_watchful` |
| 3 | memory_of_the_first_conquest `book_lore`; chronicles_of_the_alliance `banner_league`; songs_of_the_occupied_years `hymn_choir`; never_again `lone_sword`; what_the_elves_remember `tree_silver` |
| 4 | wardens_hall `warden_crown`; high_wardens_council `council_table`; charter_of_the_lake_towns `charter_old`; seats_for_pass_lords `mountain_pass`; the_wardens_law `scroll_treaty`; open_the_muster_rolls `levy_muster`; elective_crown `warden_crown`; warden_assembly `council_table`; one_realm_one_watch `banner_plain`; mirolon_forests `forest_ancient`; last_free_realm `chain_broken` |
| 5 | stone_on_the_passes `quarry_stone`; quarry_roads `roads_paved`; masons_guild `guild_hall`; the_first_gate `pass_fort`; signal_towers `beacon`; the_second_gate `fort_wall`; fallback_lines `fort_wall`; the_iron_gate `pass_fort`; passes_are_shut `mountain_pass` |
| 6 | voices_to_the_north `envoy`; envoy_to_parim `palace_parim`; friendship_with_herez `handshake_oath`; free_realms_of_the_ember_lands `banner_league`; ask_the_lost_cause `concord_circle`; southern_marches_pact `scroll_treaty`; warden_league `alliance_rings`; through_the_concord_doors `charter_shield`; appeal_to_gala `gala_sun`; league_musters `levy_muster`; a_wall_of_realms `fort_wall`; the_north_listens `beacon` |
| 7 | army_of_the_passes `sword_shield`; pass_warden_companies `spear_levy`; levies_of_the_lake_towns `levy_muster`; doctrine_of_the_narrows `war_council_map`; rangers_of_the_forests `ranger_cloak`; fire_against_the_dead `siege_trebuchet`; captain_of_the_passes `pass_fort`; arms_from_the_lake_forges `forge_anvil`; every_hand_a_warden `spear_levy` |
| 8 | the_storm_comes `ember_desert`; last_stand_at_the_passes `pass_fort`; the_exile_court `exile_court`; burn_the_bridges `river_ford`; hold_every_stone `fort_wall`; evacuate_the_lake_towns `lake_town`; the_passes_held `mountain_pass`; the_court_abroad `exile_court`; the_hidden_mirolon `scout_lantern`; hope_from_the_north `beacon` |
| 9 | mirolon_rises_again `warden_crown`; rebuild_the_gates `quarry_stone`; bury_the_dead_of_two_ages `grave_field`; carry_the_war_south `banner_plain`; a_watch_for_the_ages `eye_watchful`; the_free_south `chain_broken` |

## AI

- Base weights are in the tables. Under `zin_rule_historical_path`: `proof_no_court_can_laugh_at` gets ×0 (the world is not convinced before the war); `ask_the_lost_cause` gets ×0.1 once Parim has laughed; `the_exile_court` 100 and `last_stand_at_the_passes` 0; `carry_the_war_south` 0.
- Mirolon's AI is defensive: it never declares war on Volgan before the body breaks. AI strategies and decision use are in the mechanic spec.
- Watch and Stone branches have the highest peace-time weights so proof and passes grow before 1755.

## Acceptance

Build checks (focus compiler and `npm test` in `tools/`):

1. `mirolon.json` compiles: 83 focuses, unique keys and positions in columns 0–20 and rows 0–16, every prerequisite and exclusive exists, every focus sits below its prerequisites, the five exclusive pairs (Parim's Bankers / Own Coin, Elective Crown / Assembly, Ask the Golden Cause / Heron Watch, Last Stand / Exile Court, Carry the War South / A Watch for the Ages) are symmetric, every `days` is a multiple of 7, exactly three `raw` blocks.
2. Every icon is a catalog key and every event picture a picture key; event 9 uses a news key.
3. Every spirit modifier is in the 1.19.3 modifier documentation; every `call` and `check` resolves to the mechanic's, world systems' or this tree's effects and triggers; every research category is a warfare `zin_cat_*` key or its stated vanilla fallback.
4. Offline scan: no focus reachable on 1 Thaw 4A 1748 has a war goal or war effect; "The Storm Comes" needs war with Volgan; "Carry the War South" can only follow `zin_volgan_body_destroyed`.
5. Text scan: no Mirolon text places Dardan, names Afrit or Einar, or states Volgan's fate (compiler secret check plus a read of event 11).
6. HOI4 Agent Tools focus inspector reports no errors; the renderer shows the tree within 21 columns.

Isolated Linux run:

7. One in-game year from 1 Thaw 4A 1748: Mirolon uses this tree (not `zin_long_peace_*`), has High Warden Maeric as leader, `zin_mirolon_long_watch` and `zin_mirolon_unheeded_warnings`, takes `wardens_hall`, `watch_on_the_passes` and `stone_on_the_passes` first, declares no war; `error.log` has no line from `zin_mirolon` files.
8. Historical observer run to 4A 1760 (PROGRAM observer run): passes reach at least 80 and proof between 50 and 74 before 1 Rainwake 1755, the Golden Court laughs at the envoy (`zin_mirolon_parim_laughed`), Mirolon takes the Exile Court, falls in 1755, and returns after `zin_volgan_body_destroyed`.
9. A console test where Mirolon holds every pass state for 365 days of war sets `zin_mirolon_holds` and makes "The Passes Held" available.

## Open questions

Each proceeds on the proposal written into the design; the owner's questions are in [../../OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md).

1. Kingdom, republic or elective warden-realm, and a named ruler? **Proceeds on:** the elective warden-realm under High Warden Maeric (owner short list 7; "volgan and mirolon" 2).
2. Can Mirolon join Aenor's Golden Cause at all? **Proceeds on:** yes, as an honorary member through event 6, rarely on the historical path because Parim laughed ("volgan and mirolon" 10; "aenor" 3).
3. Does Mirolon hold lands on the Magical Lands sheet, as a refuge for the exile court? **Proceeds on:** the tree uses no such land; the exile court goes to Herez, Aenor or Gala through the mechanic's event 24. Listed for the integrator as a new owner question.
4. Can the Gala Elves ever answer Mirolon's appeal despite the Refusal? **Proceeds on:** yes, rarely (AI 15, ×2), as rangers sent by individuals' choice, never an army ("volgan and mirolon" 10).

# Shared focus trees of the creature kinds, set C (wave W4c)

Thirteen trees, one per kind of K94 (decision of 8 November 2026: every kind with a realm gets its own tree): Selaar, Ushkaal, Rundhrem, Lumwen, Tzurkan, Esiroth, Dunorar, Chorwyn, Ulvkarn, Rudthel, Tzorrin, the Kaar and Shemaar. 546 focuses, 117 national spirits, 39 events, 53 decisions. The branch names and the AI codes come from [creature_realms.md](../../../plans/owner_review_20261105/creature_realms.md) (section Kinds). The hosted kinds (Halgairi, Hiravorn, Thyliel, krors) have no tree. Every kind here is proposed lore, written as the old folk say it, and nothing in it is canon until the owner adopts it; the Classical kinds of K91 use no real-world creature name in any text a player reads.

## How the trees load

- The trees are `docs/design/focus_kinds_c/shared_<kind>.json`, tier `shared`, `"countries": []` and `"kinds": ["<kind>"]` (compiler seam of commit 41b7e44c). A kind is the roster people id of a realm, so a tree serves every realm of its kind from the moment the realm exists in `roster.json` (`additions` or `realms`) and keeps serving it when the realm moves; W1 changed the people of Hardfich (Dunorar) and Tumo (Shemaar), and the trees took them without an edit.
- `tools/content/modules/focus_kinds_c.mjs` compiles them with the focus compiler's own analysis and writer, and writes their decisions (`tools/content/data/decisions_kinds_c/<kind>.json`, one category per kind, ids `zin_kind_<kind>_<name>`). `build.mjs` calls it after the regional decisions and before the idea and decision art passes.
- Once every realm of a kind has moved from `additions` to `realms`, `git mv docs/design/focus_kinds_c/shared_<kind>.json docs/design/focus/` and nothing else changes.
- Tests: `node --test tools/content/focus_kinds_c.test.mjs` (counts, realms, skeleton, spirit slots, reachability of every gate, decision flags, banned words, creature names, art handoff, module output). Layout: `hoi4.focus_inspect` verdict pass, score 100, 0 diagnostics on all thirteen; `hoi4.script_validate` accepts every decision fragment and focus reward (all commands supported; argument blocks are not validated from prose documentation).

## The shared skeleton

Every tree is built on one grid so that a player can read any of them at a glance, and every tree fills it with its own kind.

- **Root** (row 0): the kind's premise; sets the standing value and one flag.
- **Four route families** (rows 1 to 6, columns 2, 6, 10, 14) from creature_realms.md, each nine focuses: an opening that sets a flag a decision reads, a fork of two mutually exclusive focuses (each adds a national spirit), a deepening step on each side, an event focus that joins the sides, two follow-ups, and a capstone that needs both and swaps the fork spirit into one shared capstone spirit. The capstone and the gates read the standing value, so a route cannot be finished by clicking.
- **Two ambitions** (row 8) that exclude each other: the first needs the capstones of the first two families, the second those of the last two; they are the kind's two answers to what to be.
- **A convergence** (row 9) that needs one ambition, and **two exclusive endings** (row 10) with realm-specific consequences (non-aggression pacts and opinions toward each realm's own neighbour).
- **Spirit slots.** Three fork spirits at most are held at once: a pair per family of the first three families, swapped into one capstone spirit each; the fourth family sets flags and opens decisions instead. Tests assert the count.
- **Standing value.** One country variable per tree (`zin_<kind>_<value>`), set by the root, raised by focuses (5 on each follow-up, 10 on each capstone), by event options and by decisions, read by the gates of the event focuses, capstones, ambitions and convergence (`available`). Every gate shows a tooltip that names what it asks (the module wraps it in `custom_trigger_tooltip`), and the test proves every gate is met by the cheapest route to its focus (the root plus the focuses on the way, with the cheaper side of every fork and no help from events or decisions), so a route cannot be stranded. The value has no cap and no decay (see below).
- **Decisions.** Each family opens one decision through a flag its first focus sets (`zin_shared_<kind>_<family>_open`); the decision category appears with the root and each decision shows only when its flag is set. Economy rules, one for all fifty-three: a cost of at least 50 authority; a cooldown flag of at least 180 days with a `custom_trigger_tooltip`; authority is never granted; manpower at most 1,000, equipment at most 50, buildings queued and never instant; an AI weight. The decision of a family reads the fork spirit of that family (side one: calm +5 percent; side two: 10 army experience) and its capstone spirit (+5 standing), so the fork is felt after the spirit itself.

Values: authored gameplay numbers are multiples of 5 (percent modifiers in 0.05 steps, authority 25 and up, durations 35 and 70 days). Text: whole sentences, plain period words, British spelling, no banned word of `data/banned_words.json` (checked by the text scan and by the test), `[ROOT.GetName]` and `[ROOT.GetAdjective]` where the tree serves several realms.

## Kinds

### Selaar (Ossaruun, bone-folk) — `shared_selaar`

Realms: Dransel (H, east Swy Forest); Saenntarv (H, Austklev's coast forest); Mishaleth (V MAG, the Fallen Forest's south edge, vassal of magical_forest); Tathai (H, Tath Forests on Adel). Forest herds whose crowns of bone fall each winter; they meet at the shed to settle what the rut has broken. Hostile and isolated, wars only for their own pastures; Mishaleth is a vassal of the Magical Forest.

**Standing value.** `zin_selaar_tines`, the standing of the herds, counted in points. The moot, the duels and the peace raise it; two lost-fight events lower it; the moot and the crown unlock at 15, 20 and 25 and the ambitions at 40. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_selaar.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 5 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Moot Ring | Speak in Turn against The Loudest Crowns | The Moot Decides | The Great Moot |
| 2 | The Rut Season | Ritual Duels against The Charging Herd | The First-Snow Muster | When the Crowns Come Down |
| 3 | The Herd Peace | The Birch Branch Goes Out against The Closed Forest | The Green Truce | The Peace of the Shed |
| 4 | The Shed-Crown | The Crown of the Eldest against The Crown of the Victor | The Crown Is Laid Down | The Crown That Is Remembered |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The Shedding (`the_shedding`) | 35 | - | - | value set 10; flag zin_shared_selaar_shed_held; tooltip |
| 1 | The Moot Ring (`the_moot_ring`) | 35 | the_shedding | - | 25 authority; flag zin_shared_selaar_moot_open; tooltip |
| 2 | Speak in Turn (`speak_in_turn`) | 35 | the_moot_ring | the_loudest_antlers | spirit speaking_stones |
| 2 | The Loudest Crowns (`the_loudest_antlers`) | 35 | the_moot_ring | speak_in_turn | spirit loud_moot |
| 3 | The Elders' Tally (`the_elders_tally`) | 35 | speak_in_turn | - | value +5; 25 authority |
| 3 | Challenge at the Stones (`challenge_at_the_stones`) | 35 | the_loudest_antlers | - | 10 army experience; value +5 |
| 4 | The Moot Decides (`the_moot_decides`) | 70 | the_elders_tally or challenge_at_the_stones | - | event quarrel_at_the_moot |
| 5 | Seats for the Yearlings (`seats_for_the_yearlings`) | 35 | the_moot_decides | - | calm +0.05; value +5; 1000 levies |
| 5 | The Keepers' Bench (`the_does_bench`) | 35 | the_moot_decides | - | 50 authority; flag zin_shared_selaar_does_bench; value +5 |
| 6 | The Great Moot (`the_great_moot`) | 70 | seats_for_the_yearlings and the_does_bench; value above 20 | - | if: swap speaking_stones for great_moot; if: swap loud_moot for great_moot; value +10; 50 authority |
| 1 | The Rut Season (`the_rut_season`) | 35 | the_shedding | - | 10 army experience; flag zin_shared_selaar_rut_open; tooltip |
| 2 | Ritual Duels (`ritual_duels`) | 35 | the_rut_season | the_charging_herd | spirit duel_law |
| 2 | The Charging Herd (`the_charging_herd`) | 35 | the_rut_season | ritual_duels | spirit charging_herd |
| 3 | Bronze for the Points (`bronze_for_the_tines`) | 35 | ritual_duels | - | 100 zin_arms_equipment; value +5 |
| 3 | The Stampede Drill (`the_stampede_drill`) | 35 | the_charging_herd | - | 15 army experience; research zin_cat_arms; value +5 |
| 4 | The First-Snow Muster (`the_first_snow_muster`) | 70 | bronze_for_the_tines or the_stampede_drill; value above 10 | - | 2000 levies; bunker (random_owned); tooltip |
| 5 | Ambush in the Bone Groves (`ambush_in_the_antler_trees`) | 35 | the_first_snow_muster | - | bunker (random_owned); research zin_cat_beacons; flag zin_shared_selaar_ambush_craft; value +5 |
| 5 | The Long Chase (`the_long_chase`) | 35 | the_first_snow_muster | - | will to war +0.05; value +5; flag zin_shared_selaar_chase_open; tooltip |
| 6 | When the Crowns Come Down (`when_the_horns_come_down`) | 70 | ambush_in_the_antler_trees and the_long_chase; value above 20 | - | if: swap duel_law for veterans_of_the_rut; if: swap charging_herd for veterans_of_the_rut; value +10; will to war +0.05; flag zin_shared_selaar_rut_won |
| 1 | The Herd Peace (`the_herd_peace`) | 35 | the_shedding | - | 25 authority; flag zin_shared_selaar_peace_open; tooltip |
| 2 | The Birch Branch Goes Out (`the_birch_branch_goes_out`) | 35 | the_herd_peace | the_closed_forest | spirit birch_branch |
| 2 | The Closed Forest (`the_closed_forest`) | 35 | the_herd_peace | the_birch_branch_goes_out | spirit closed_forest |
| 3 | Guest-Rights at the Fire (`guest_rights_at_the_fire`) | 35 | the_birch_branch_goes_out | - | event a_stranger_at_the_fire; value +5 |
| 3 | Crowns on the Poles (`antlers_on_the_poles`) | 35 | the_closed_forest | - | bunker (random_owned); value +5 |
| 4 | The Green Truce (`the_green_truce`) | 70 | guest_rights_at_the_fire or antlers_on_the_poles; value above 10 | - | value +5; calm +0.05; 50 authority |
| 5 | Shared Wintering Grounds (`shared_wintering_grounds`) | 35 | the_green_truce | - | infrastructure (random_owned); 1000 levies; value +5 |
| 5 | The Keepers' Peace (`the_does_peace`) | 35 | the_green_truce | - | 50 authority; flag zin_shared_selaar_does_peace; value +5 |
| 6 | The Peace of the Shed (`the_peace_of_the_shed`) | 70 | shared_wintering_grounds and the_does_peace; value above 25 | - | if: swap birch_branch for peace_of_the_shed; if: swap closed_forest for peace_of_the_shed; value +10; flag zin_shared_selaar_peace_sealed |
| 1 | The Shed-Crown (`the_shed_crown`) | 35 | the_shedding | - | 25 authority; flag zin_shared_selaar_crown_open; tooltip |
| 2 | The Crown of the Eldest (`the_crown_of_the_eldest`) | 35 | the_shed_crown | the_crown_of_the_victor | calm +0.05; 25 authority; flag zin_shared_selaar_crown_eldest |
| 2 | The Crown of the Victor (`the_crown_of_the_victor`) | 35 | the_shed_crown | the_crown_of_the_eldest | will to war +0.05; 10 army experience; flag zin_shared_selaar_crown_victor |
| 3 | A Year of Careful Counsel (`a_year_of_careful_counsel`) | 35 | the_crown_of_the_eldest | - | research zin_cat_scholarship; 25 authority; value +5 |
| 3 | A Year of Open Crowns (`a_year_of_open_antlers`) | 35 | the_crown_of_the_victor | - | will to war +0.05; 10 army experience; value +5 |
| 4 | The Crown Is Laid Down (`the_crown_is_laid_down`) | 70 | a_year_of_careful_counsel or a_year_of_open_antlers | - | event a_crown_laid_down |
| 5 | A Young Heir for the Hall (`a_fawn_for_the_hall`) | 35 | the_crown_is_laid_down | - | 50 authority; flag zin_shared_selaar_fawn_heir; value +5 |
| 5 | The Bone Hall (`the_antler_hall`) | 35 | the_crown_is_laid_down | - | infrastructure (capital); calm +0.05; value +5 |
| 6 | The Crown That Is Remembered (`the_crown_that_is_remembered`) | 70 | a_fawn_for_the_hall and the_antler_hall; value above 15 | - | 100 authority; value +10; flag zin_shared_selaar_crown_remembered; tooltip |
| 8 | The Standing Herd (`the_standing_herd`) | 70 | the_great_moot and when_the_horns_come_down; value above 40 | the_antler_road | 25 army experience; 3000 levies; bunker (capital); value +10 |
| 8 | The Bone Road (`the_antler_road`) | 70 | the_peace_of_the_shed and the_crown_that_is_remembered; value above 40 | the_standing_herd | 100 authority; infrastructure (random_owned); flag zin_shared_selaar_road_open; value +10 |
| 9 | The Count of Points (`the_count_of_tines`) | 70 | the_standing_herd or the_antler_road; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | Shed and Keep (`shed_and_keep`) | 70 | the_count_of_tines | shed_and_send | calm +0.1; bunker (random_owned); flag zin_shared_selaar_ending_closed; tooltip |
| 10 | Shed and Send (`shed_and_send`) | 70 | the_count_of_tines | shed_and_keep | 150 authority; flag zin_shared_selaar_ending_open; if: no-attack pact Lerendor; opinion Lerendor; if: no-attack pact Coldor; opinion Coldor; if: no-attack pact Adel; opinion Adel; if: opinion Magical Forest |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `speaking_stones` | The Speaking Stones | stability_factor 0.1 |
| `loud_moot` | The Loud Moot | political_power_gain 0.1, stability_factor -0.05 |
| `great_moot` | The Great Moot | stability_factor 0.1, political_power_gain 0.1 |
| `duel_law` | The Law of the Duel | army_morale_factor 0.05, army_org_factor 0.05, stability_factor 0.05 |
| `charging_herd` | Crowns Down | army_attack_factor 0.1, army_defence_factor -0.05 |
| `veterans_of_the_rut` | Veterans of the Rut | army_attack_factor 0.05, army_defence_factor 0.05, army_org_factor 0.05 |
| `birch_branch` | The Birch Branch | trade_opinion_factor 0.1, stability_factor 0.05 |
| `closed_forest` | The Closed Forest | army_defence_factor 0.1, trade_opinion_factor -0.1 |
| `peace_of_the_shed` | The Shed Peace Kept | stability_factor 0.1, army_defence_factor 0.05, political_power_gain 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `quarrel_at_the_moot` | A Quarrel at the Ring | Let it run until the candles burn down. / Send the oldest keeper to settle it. / Let the champions of each herd decide it. |
| `a_stranger_at_the_fire` | A Stranger at the Edge Fire | Feed him and ask nothing until morning. / Hear his news before anything else. / Send him on at dawn with a day of bread. |
| `a_crown_laid_down` | The Crown on the Cairn | Let the eldest wear them again. / Offer them to the victor of the autumn. / Leave them on the cairn for a year. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_selaar_call_the_moot` | `zin_shared_selaar_moot_open` | 50 | 180 days | add_to_variable = { zin_selaar_tines = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_selaar_speaking_stones }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_selaar_loud_moot }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_selaar_great_moot }
	add_to_variable = { zin_selaar_tines = 5 }
} |
| `zin_kind_selaar_hold_a_rut_duel` | `zin_shared_selaar_rut_open` | 50 | 180 days | army_experience = 10; add_to_variable = { zin_selaar_tines = 5 }; add_manpower = -500; if = {
	limit = { has_idea = zin_shared_selaar_duel_law }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_selaar_charging_herd }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_selaar_veterans_of_the_rut }
	add_to_variable = { zin_selaar_tines = 5 }
} |
| `zin_kind_selaar_hunt_the_raiders` | `zin_shared_selaar_chase_open` | 50 | 180 days | add_war_support = 0.05; army_experience = 15; add_manpower = -1000 |
| `zin_kind_selaar_bind_a_herd_peace` | `zin_shared_selaar_peace_open` | 50 | 180 days | add_stability = 0.05; add_war_support = -0.05; add_to_variable = { zin_selaar_tines = 5 }; if = {
	limit = { has_idea = zin_shared_selaar_birch_branch }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_selaar_closed_forest }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_selaar_peace_of_the_shed }
	add_to_variable = { zin_selaar_tines = 5 }
} |
| `zin_kind_selaar_wear_the_shed_crown` | `zin_shared_selaar_crown_open` | 75 | 365 days | add_stability = 0.1; add_war_support = 0.05; add_to_variable = { zin_selaar_tines = 5 } |

Category `zin_kind_selaar_deeds` (The Moot and the Shed), shown with `zin_shared_selaar_shed_held`.

### Ushkaal (Kaathrel, the unbroken thread) — `shared_ushkaal`

Realms: Kaaloor (H, deep Obmi Jungle). A brood of faceless threaded folk in the deep Obmi jungle, ruled by brood-mothers, who live in webs and harvest venom. Hostile and isolated.

**Standing value.** `zin_ushkaal_threads`, the reach of the web, counted in strands. Clutches, roads, nests and venom raise it; gates open at 15 to 30 and the ambitions at 40. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_ushkaal.json`): 42 focuses, 9 spirits, 3 events, 0 opinion modifiers, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Mother in the Web | One Mother, One Web against A Mother for Each Web | The Clutch Is Counted | The Brood in Order |
| 2 | The First Strand | Roads in the Canopy against Snares on the Floor | A Traveller on the Strand | The Web Roads |
| 3 | The First Harvest | Venom for the Sick against Venom for the Spear | The Buyer by Night | The Venom Masters |
| 4 | The Web Widens | Quiet Threads against Spreading Season | The Web Is Measured | The Web Over the Jungle |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The Hatching (`the_hatching`) | 35 | - | - | value set 10; flag zin_shared_ushkaal_hatched; tooltip |
| 1 | The Mother in the Web (`the_mother_in_the_web`) | 35 | the_hatching | - | 25 authority; flag zin_shared_ushkaal_brood_open; tooltip |
| 2 | One Mother, One Web (`one_mother`) | 35 | the_mother_in_the_web | a_mother_for_each_web | spirit one_mother_spirit |
| 2 | A Mother for Each Web (`a_mother_for_each_web`) | 35 | the_mother_in_the_web | one_mother | spirit many_mothers |
| 3 | The Knotted Roll (`the_knotted_roll`) | 35 | one_mother | - | value +5; 25 authority |
| 3 | The Neighbouring Webs (`the_neighbouring_webs`) | 35 | a_mother_for_each_web | - | 50 authority; value +5 |
| 4 | The Clutch Is Counted (`the_clutch_is_counted`) | 70 | the_knotted_roll or the_neighbouring_webs | - | event a_clutch_hatches_wrong |
| 5 | Nurseries in the Deep Web (`nurseries_in_the_deep_web`) | 35 | the_clutch_is_counted | - | 2000 levies; infrastructure (capital); value +5 |
| 5 | The Hunter Brood (`the_hunter_brood`) | 35 | the_clutch_is_counted | - | 15 army experience; flag zin_shared_ushkaal_hunter_caste; value +5 |
| 6 | The Brood in Order (`the_brood_in_order`) | 70 | nurseries_in_the_deep_web and the_hunter_brood; value above 20 | - | if: swap one_mother_spirit for brood_in_order; if: swap many_mothers for brood_in_order; value +10; 50 authority |
| 1 | The First Strand (`the_first_strand`) | 35 | the_hatching | - | infrastructure (capital); flag zin_shared_ushkaal_roads_open; tooltip |
| 2 | Roads in the Canopy (`roads_in_the_canopy`) | 35 | the_first_strand | snares_on_the_floor | spirit canopy_roads |
| 2 | Snares on the Floor (`snares_on_the_floor`) | 35 | the_first_strand | roads_in_the_canopy | spirit floor_snares |
| 3 | The Strand Toll (`the_strand_toll`) | 35 | roads_in_the_canopy | - | 50 authority; value +5 |
| 3 | The Trap Lines (`the_trap_lines`) | 35 | snares_on_the_floor | - | bunker (random_owned); value +5 |
| 4 | A Traveller on the Strand (`a_traveller_on_the_strand`) | 70 | the_strand_toll or the_trap_lines; value above 10 | - | event a_traveller_on_the_strand |
| 5 | Bridges of Silk (`bridges_of_silk`) | 35 | a_traveller_on_the_strand | - | infrastructure (random_owned); research zin_cat_yards; value +5 |
| 5 | The Signal Strands (`the_signal_strands`) | 35 | a_traveller_on_the_strand | - | research zin_cat_beacons; 10 army experience; flag zin_shared_ushkaal_signals; value +5 |
| 6 | The Web Roads (`the_web_roads`) | 70 | bridges_of_silk and the_signal_strands; value above 20 | - | if: swap canopy_roads for web_roads_spirit; if: swap floor_snares for web_roads_spirit; value +10; infrastructure (random_owned) |
| 1 | The First Harvest (`the_first_milking`) | 35 | the_hatching | - | research zin_cat_arms; flag zin_shared_ushkaal_venom_open; tooltip |
| 2 | Venom for the Sick (`venom_for_the_sick`) | 35 | the_first_milking | venom_for_the_spear | spirit venom_physicians |
| 2 | Venom for the Spear (`venom_for_the_spear`) | 35 | the_first_milking | venom_for_the_sick | spirit poisoned_tips |
| 3 | The Physicians of the Web (`the_physicians_of_the_web`) | 35 | venom_for_the_sick | - | research zin_cat_scholarship; calm +0.05; value +5 |
| 3 | Spears of the Third Harvest (`spears_of_the_third_milking`) | 35 | venom_for_the_spear | - | 150 zin_arms_equipment; 10 army experience; value +5 |
| 4 | The Buyer by Night (`the_buyer_by_night`) | 70 | the_physicians_of_the_web or spears_of_the_third_milking; value above 10 | - | event the_buyer_by_night |
| 5 | The Harvest Halls (`the_milking_halls`) | 35 | the_buyer_by_night | - | industrial_complex (capital); 25 authority; value +5 |
| 5 | The Antidote Rule (`the_antidote_rule`) | 35 | the_buyer_by_night | - | calm +0.05; will to war +0.05; flag zin_shared_ushkaal_antidote_rule; value +5 |
| 6 | The Venom Masters (`the_venom_masters`) | 70 | the_milking_halls and the_antidote_rule; value above 20 | - | if: swap venom_physicians for venom_masters; if: swap poisoned_tips for venom_masters; value +10; 10 army experience |
| 1 | The Web Widens (`the_web_widens`) | 35 | the_hatching | - | 25 authority; flag zin_shared_ushkaal_web_open; tooltip |
| 2 | Quiet Threads (`quiet_threads`) | 35 | the_web_widens | swarm_season | 50 authority; flag zin_shared_ushkaal_quiet_threads |
| 2 | Spreading Season (`swarm_season`) | 35 | the_web_widens | quiet_threads | will to war +0.05; 1500 levies; flag zin_shared_ushkaal_swarm_season |
| 3 | Threads under the Border (`threads_under_the_border`) | 35 | quiet_threads | - | value +5; 25 authority; 5 army experience |
| 3 | The Spreading Drill (`the_swarm_drill`) | 35 | swarm_season | - | 15 army experience; value +5 |
| 4 | The Web Is Measured (`the_web_is_measured`) | 70 | threads_under_the_border or the_swarm_drill; value above 10 | - | 50 authority; calm +0.05; tooltip |
| 5 | The Outer Strands (`the_outer_strands`) | 35 | the_web_is_measured | - | bunker (random_owned); infrastructure (random_owned); value +5 |
| 5 | A Hundred Nests (`a_hundred_nests`) | 35 | the_web_is_measured | - | 3000 levies; calm -0.05; value +5 |
| 6 | The Web Over the Jungle (`the_web_over_the_jungle`) | 70 | the_outer_strands and a_hundred_nests; value above 20 | - | 100 authority; value +10; flag zin_shared_ushkaal_web_complete |
| 8 | The Silk Throne (`the_silk_throne`) | 70 | the_brood_in_order and the_web_roads; value above 40 | the_venom_host | 100 authority; industrial_complex (capital); infrastructure (random_owned); value +10 |
| 8 | The Venom Host (`the_venom_host`) | 70 | the_venom_masters and the_web_over_the_jungle; value above 40 | the_silk_throne | 25 army experience; 3000 levies; bunker (capital); value +10 |
| 9 | The Web Is Whole (`the_web_is_whole`) | 70 | the_silk_throne or the_venom_host; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Last Great Clutch (`the_last_great_clutch`) | 70 | the_web_is_whole | the_quiet_web | 5000 levies; 20 army experience; flag zin_shared_ushkaal_ending_clutch; tooltip |
| 10 | The Quiet Web (`the_quiet_web`) | 70 | the_web_is_whole | the_last_great_clutch | calm +0.1; 150 authority; flag zin_shared_ushkaal_ending_quiet |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `one_mother_spirit` | One Mother, One Web | stability_factor 0.1 |
| `many_mothers` | A Mother for Each Web | political_power_gain 0.1, stability_factor -0.05 |
| `brood_in_order` | The Brood in Order | stability_factor 0.1, recruitable_population_factor 0.05 |
| `canopy_roads` | Roads in the Canopy | army_speed_factor 0.1, supply_consumption_factor -0.05 |
| `floor_snares` | Snares on the Floor | army_defence_factor 0.1, supply_consumption_factor 0.05 |
| `web_roads_spirit` | The Web Roads | army_speed_factor 0.05, army_defence_factor 0.05, production_speed_buildings_factor 0.05 |
| `venom_physicians` | Physicians of the Web | stability_factor 0.05, research_speed_factor 0.05 |
| `poisoned_tips` | Poisoned Tips | army_attack_factor 0.1, army_morale_factor -0.05 |
| `venom_masters` | The Venom Masters | army_attack_factor 0.05, research_speed_factor 0.05, stability_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_clutch_hatches_wrong` | A Clutch Hatches Wrong | Keep them in the nursery and say nothing. / Give them to the hunters to be raised hard. / Carry them to the centre of the web to be seen. |
| `a_traveller_on_the_strand` | A Traveller on the Strand | Let him go through, and take his lantern. / Let him go through, and walk him to the border. / Keep him in the web until someone asks after him. |
| `the_buyer_by_night` | A Buyer by Night | Sell him nothing, and send him back with his mule. / Sell him the slow venoms and keep the quick ones. / Ask him who he buys for, and sell for the answer. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_ushkaal_lay_a_clutch` | `zin_shared_ushkaal_brood_open` | 50 | 180 days | add_manpower = 1000; add_stability = -0.05; add_to_variable = { zin_ushkaal_threads = 5 }; if = {
	limit = { has_idea = zin_shared_ushkaal_one_mother_spirit }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_ushkaal_many_mothers }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_ushkaal_brood_in_order }
	add_to_variable = { zin_ushkaal_threads = 5 }
} |
| `zin_kind_ushkaal_string_a_strand` | `zin_shared_ushkaal_roads_open` | 50 | 180 days | random_owned_state = {
	add_building_construction = {
		type = infrastructure
		level = 1
		instant_build = no
	}
}; add_to_variable = { zin_ushkaal_threads = 5 }; if = {
	limit = { has_idea = zin_shared_ushkaal_canopy_roads }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_ushkaal_floor_snares }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_ushkaal_web_roads_spirit }
	add_to_variable = { zin_ushkaal_threads = 5 }
} |
| `zin_kind_ushkaal_milk_the_halls` | `zin_shared_ushkaal_venom_open` | 50 | 180 days | add_equipment_to_stockpile = {
	type = zin_arms_equipment
	amount = 50
}; army_experience = 5; if = {
	limit = { has_idea = zin_shared_ushkaal_venom_physicians }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_ushkaal_poisoned_tips }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_ushkaal_venom_masters }
	add_to_variable = { zin_ushkaal_threads = 5 }
} |
| `zin_kind_ushkaal_cast_the_web_wide` | `zin_shared_ushkaal_web_open` | 50 | 180 days | add_war_support = 0.05; add_to_variable = { zin_ushkaal_threads = 5 } |

Category `zin_kind_ushkaal_web` (The Brood and the Web), shown with `zin_shared_ushkaal_hatched`.

### Rundhrem (deep-moles) — `shared_rundhrem`

Realms: Nimdol (T, Mina's ore hills); Dountumm (V CLD, Hendair Hills, vassal of coldor); Tumm-Melk (T, Black Hills). Velvet-furred, light-blind miners and merchants of the ore hills who sell access to the under-roads. Traders; Dountumm is a vassal of Coldor.

**Standing value.** `zin_rundhrem_depth`, the depth of the roads. Galleries, scales and sap raise it; the choice between a lamp and the dark court decides how the realm meets the day. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_rundhrem.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The First Tunnel | Chalk on the Walls against Blind Turnings | A Wrong Turning in the Dark | The Under-Roads |
| 2 | The Great Scale | Ore by the Load against Ore by the Bargain | A Buyer from Above | The Ore Market |
| 3 | The Sappers' Guild | Tunnels to the Gate against Walls That Settle | The Wall That Fell | Masters of the Sap |
| 4 | Eyes for the Dark | The Lamp-Bearers against The Dark Court | The Day Walk | The Sun Reckoned With |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The First Turning (`the_first_turning`) | 35 | - | - | value set 10; flag zin_shared_rundhrem_dug; tooltip |
| 1 | The First Tunnel (`the_first_tunnel`) | 35 | the_first_turning | - | infrastructure (capital); flag zin_shared_rundhrem_roads_open; tooltip |
| 2 | Chalk on the Walls (`chalk_on_the_walls`) | 35 | the_first_tunnel | blind_turnings | spirit chalk_roads |
| 2 | Blind Turnings (`blind_turnings`) | 35 | the_first_tunnel | chalk_on_the_walls | spirit blind_roads |
| 3 | The Tunnel Wardens (`the_tunnel_wardens`) | 35 | chalk_on_the_walls | - | 50 authority; value +5 |
| 3 | The False Turnings (`the_false_turnings`) | 35 | blind_turnings | - | bunker (random_owned); value +5 |
| 4 | A Wrong Turning in the Dark (`a_wrong_turning_in_the_dark`) | 70 | the_tunnel_wardens or the_false_turnings; value above 10 | - | event a_wrong_turning_in_the_dark |
| 5 | The Deep Stations (`the_deep_stations`) | 35 | a_wrong_turning_in_the_dark | - | infrastructure (random_owned); 25 authority; value +5 |
| 5 | The Air Shafts (`the_air_shafts`) | 35 | a_wrong_turning_in_the_dark | - | research zin_cat_beacons; calm +0.05; value +5 |
| 6 | The Under-Roads (`the_under_roads_complete`) | 70 | the_deep_stations and the_air_shafts; value above 15 | - | if: swap chalk_roads for under_roads; if: swap blind_roads for under_roads; value +10; infrastructure (random_owned) |
| 1 | The Great Scale (`the_great_scale`) | 35 | the_first_turning | - | 25 authority; flag zin_shared_rundhrem_ore_open; tooltip |
| 2 | Ore by the Load (`ore_by_the_load`) | 35 | the_great_scale | ore_by_the_bargain | spirit ore_by_weight |
| 2 | Ore by the Bargain (`ore_by_the_bargain`) | 35 | the_great_scale | ore_by_the_load | spirit ore_by_bargain |
| 3 | The Assay House (`the_assay_house`) | 35 | ore_by_the_load | - | research zin_cat_arms; 25 authority; value +5 |
| 3 | The Haggling Hall (`the_haggling_hall`) | 35 | ore_by_the_bargain | - | 50 authority; value +5 |
| 4 | A Buyer from Above (`a_buyer_above_ground`) | 70 | the_assay_house or the_haggling_hall; value above 10 | - | event a_buyer_above_ground |
| 5 | The Hoist Works (`the_hoist_works`) | 35 | a_buyer_above_ground | - | industrial_complex (capital); research zin_cat_yards; value +5 |
| 5 | The Ore Charter (`the_ore_charter`) | 35 | a_buyer_above_ground | - | 50 authority; flag zin_shared_rundhrem_ore_charter; if: opinion Coldor; value +5 |
| 6 | The Ore Market (`the_ore_market`) | 70 | the_hoist_works and the_ore_charter; value above 20 | - | if: swap ore_by_weight for ore_market; if: swap ore_by_bargain for ore_market; value +10; 50 authority |
| 1 | The Sappers' Guild (`the_sappers_guild`) | 35 | the_first_turning | - | 10 army experience; flag zin_shared_rundhrem_sappers_open; tooltip |
| 2 | Tunnels to the Gate (`tunnels_to_the_gate_focus`) | 35 | the_sappers_guild | walls_that_settle_focus | spirit tunnels_to_the_gate |
| 2 | Walls That Settle (`walls_that_settle_focus`) | 35 | the_sappers_guild | tunnels_to_the_gate_focus | spirit walls_that_settle |
| 3 | The Mining Gallery (`the_mining_gallery`) | 35 | tunnels_to_the_gate_focus | - | 15 army experience; 100 zin_arms_equipment; value +5 |
| 3 | The Rigged Ceiling (`the_rigged_ceiling`) | 35 | walls_that_settle_focus | - | bunker (random_owned); value +5 |
| 4 | The Wall That Fell (`the_wall_that_fell`) | 70 | the_mining_gallery or the_rigged_ceiling; value above 10 | - | event the_wall_that_fell |
| 5 | The Counter-Mine (`the_counter_mine`) | 35 | the_wall_that_fell | - | bunker (capital); 10 army experience; value +5 |
| 5 | The Sapper Company (`the_sapper_company`) | 35 | the_wall_that_fell | - | 2000 levies; 15 army experience; flag zin_shared_rundhrem_sapper_company; value +5 |
| 6 | Masters of the Sap (`masters_of_the_sap`) | 70 | the_counter_mine and the_sapper_company; value above 20 | - | if: swap tunnels_to_the_gate for sap_masters; if: swap walls_that_settle for sap_masters; value +10; 10 army experience |
| 1 | Eyes for the Dark (`eyes_for_the_dark`) | 35 | the_first_turning | - | 25 authority; flag zin_shared_rundhrem_dark_open; tooltip |
| 2 | The Lamp-Bearers (`the_lamp_bearers`) | 35 | eyes_for_the_dark | the_dark_court | 50 authority; flag zin_shared_rundhrem_lamp_bearers |
| 2 | The Dark Court (`the_dark_court`) | 35 | eyes_for_the_dark | the_lamp_bearers | calm +0.05; 10 army experience; flag zin_shared_rundhrem_dark_court |
| 3 | Dusk Markets (`dusk_markets`) | 35 | the_lamp_bearers | - | 25 authority; value +5; infrastructure (random_owned) |
| 3 | Night Marches (`night_marches`) | 35 | the_dark_court | - | 15 army experience; value +5 |
| 4 | The Day Walk (`the_day_walk`) | 70 | dusk_markets or night_marches; value above 10 | - | 50 authority; calm +0.05; tooltip |
| 5 | Spectacles of Smoked Glass (`spectacles_of_smoked_glass`) | 35 | the_day_walk | - | research zin_cat_scholarship; 25 authority; value +5 |
| 5 | The Night Guard (`the_night_guard`) | 35 | the_day_walk | - | will to war +0.05; 10 army experience; flag zin_shared_rundhrem_night_guard; value +5 |
| 6 | The Sun Reckoned With (`the_sun_reckoned_with`) | 70 | spectacles_of_smoked_glass and the_night_guard; value above 20 | - | 100 authority; value +10; flag zin_shared_rundhrem_sun_reckoned |
| 8 | The Deep Exchange (`the_deep_exchange`) | 70 | the_under_roads_complete and the_ore_market; value above 40 | the_sapper_host | 100 authority; industrial_complex (capital); infrastructure (random_owned); value +10 |
| 8 | The Sapper Host (`the_sapper_host`) | 70 | masters_of_the_sap and the_sun_reckoned_with; value above 40 | the_deep_exchange | 25 army experience; 3000 levies; bunker (capital); value +10 |
| 9 | The Hollow Reckoning (`the_hollow_reckoning`) | 70 | the_deep_exchange or the_sapper_host; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Unlit Hall (`the_unlit_hall`) | 70 | the_hollow_reckoning | the_open_stair | calm +0.1; bunker (random_owned); flag zin_shared_rundhrem_ending_deep; tooltip |
| 10 | The Open Stair (`the_open_stair`) | 70 | the_hollow_reckoning | the_unlit_hall | 150 authority; flag zin_shared_rundhrem_ending_open; if: no-attack pact Mina; opinion Mina; if: opinion Coldor; if: no-attack pact Gunwyn; opinion Gunwyn |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `chalk_roads` | The Chalk-Marked Roads | trade_opinion_factor 0.1, stability_factor 0.05 |
| `blind_roads` | The Blind Roads | army_defence_factor 0.1, trade_opinion_factor -0.05 |
| `under_roads` | The Under-Roads | army_speed_factor 0.1, production_speed_buildings_factor 0.05, stability_factor 0.05 |
| `ore_by_weight` | Ore by Weight | trade_opinion_factor 0.1, political_power_gain 0.05 |
| `ore_by_bargain` | Ore by Bargain | political_power_gain 0.1, stability_factor -0.05 |
| `ore_market` | The Ore Market | political_power_gain 0.1, trade_opinion_factor 0.1 |
| `tunnels_to_the_gate` | Tunnels to the Gate | army_attack_factor 0.1, army_org_factor -0.05 |
| `walls_that_settle` | Walls That Settle | army_defence_factor 0.1, army_attack_factor -0.05 |
| `sap_masters` | Masters of the Sap | army_attack_factor 0.05, army_defence_factor 0.05, army_org_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_wrong_turning_in_the_dark` | A Wrong Turning in the Dark | Find them, feed them and show them the nearest exit. / Find them and let them see the whole network, for a fee. / Find them in the morning, blindfolded, in another valley. |
| `a_buyer_above_ground` | A Buyer from Above | Sell him a quarter and see what he does. / Sell him the lot at a price that will teach him manners. / Send him home with a sample and an invitation to learn the scale. |
| `the_wall_that_fell` | The Wall That Fell | Pay for the street, and keep the wall as it was. / Rebuild the wall with a better hollow in it. / Say nothing and let the street think it was the raiders. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_rundhrem_dig_a_gallery` | `zin_shared_rundhrem_roads_open` | 50 | 180 days | random_owned_state = {
	add_building_construction = {
		type = infrastructure
		level = 1
		instant_build = no
	}
}; add_to_variable = { zin_rundhrem_depth = 5 }; if = {
	limit = { has_idea = zin_shared_rundhrem_chalk_roads }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_rundhrem_blind_roads }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_rundhrem_under_roads }
	add_to_variable = { zin_rundhrem_depth = 5 }
} |
| `zin_kind_rundhrem_sell_a_cart_of_ore` | `zin_shared_rundhrem_ore_open` | 50 | 180 days | add_equipment_to_stockpile = {
	type = zin_arms_equipment
	amount = 50
}; add_to_variable = { zin_rundhrem_depth = 5 }; if = {
	limit = { has_idea = zin_shared_rundhrem_ore_by_weight }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_rundhrem_ore_by_bargain }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_rundhrem_ore_market }
	add_to_variable = { zin_rundhrem_depth = 5 }
} |
| `zin_kind_rundhrem_spring_a_collapse` | `zin_shared_rundhrem_sappers_open` | 50 | 180 days | army_experience = 10; add_war_support = 0.05; if = {
	limit = { has_idea = zin_shared_rundhrem_tunnels_to_the_gate }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_rundhrem_walls_that_settle }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_rundhrem_sap_masters }
	add_to_variable = { zin_rundhrem_depth = 5 }
} |
| `zin_kind_rundhrem_walk_in_the_day` | `zin_shared_rundhrem_dark_open` | 50 | 365 days | add_stability = 0.05; add_to_variable = { zin_rundhrem_depth = 5 } |

Category `zin_kind_rundhrem_deeds` (Under the Hill), shown with `zin_shared_rundhrem_dug`.

### Lumwen (lantern-bug hive) — `shared_lumwen`

Realms: Thylumi (T, Mushroom Head). A hive of glowing insect-folk on the Mushroom Head who sell light to ferrymen and live in a bond with the spore gardens. Traders.

**Standing value.** `zin_lumwen_glow`, the brightness of the hive. Combs, gardens, lamps and swarm nights raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_lumwen.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Lamp-Masters | The Amber Rule against Every Comb Its Colour | A Comb Goes Dark | The Hill Alight |
| 2 | The First Spore | The Gardeners against The Wild Bloom | The Forest Calls | The Bond of Cap and Comb |
| 3 | The First Lantern | Lamps to Hire against A Lamp at Every Ford | A Ferryman Asks | The Lamp Roads |
| 4 | The Swarm Calendar | The Dazzle against The Dark Before | The First Swarm-Night | The Night the Hill Lit |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The First Glow (`the_first_glow`) | 35 | - | - | value set 10; flag zin_shared_lumwen_lit; tooltip |
| 1 | The Lamp-Masters (`the_lamp_masters`) | 35 | the_first_glow | - | 25 authority; flag zin_shared_lumwen_glow_open; tooltip |
| 2 | The Amber Rule (`the_amber_rule`) | 35 | the_lamp_masters | every_comb_its_colour | spirit one_colour |
| 2 | Every Comb Its Colour (`every_comb_its_colour`) | 35 | the_lamp_masters | the_amber_rule | spirit many_colours |
| 3 | The Honey Roll (`the_honey_roll`) | 35 | the_amber_rule | - | value +5; 25 authority |
| 3 | The Colour Guilds (`the_colour_guilds`) | 35 | every_comb_its_colour | - | research zin_cat_scholarship; 25 authority; value +5 |
| 4 | A Comb Goes Dark (`a_comb_goes_dark`) | 70 | the_honey_roll or the_colour_guilds; value above 10 | - | event a_comb_goes_dark |
| 5 | The Young Lamps (`the_young_lamps`) | 35 | a_comb_goes_dark | - | 2000 levies; value +5 |
| 5 | The Comb-Halls (`the_comb_halls`) | 35 | a_comb_goes_dark | - | infrastructure (capital); calm +0.05; value +5 |
| 6 | The Hill Alight (`the_hill_alight`) | 70 | the_young_lamps and the_comb_halls; value above 20 | - | if: swap one_colour for hill_alight; if: swap many_colours for hill_alight; value +10; 50 authority |
| 1 | The First Spore (`the_first_spore`) | 35 | the_first_glow | - | research zin_cat_scholarship; flag zin_shared_lumwen_spore_open; tooltip |
| 2 | The Gardeners (`the_gardeners`) | 35 | the_first_spore | the_wild_bloom | spirit spore_gardens |
| 2 | The Wild Bloom (`the_wild_bloom`) | 35 | the_first_spore | the_gardeners | spirit wild_bloom |
| 3 | The Garden Stewards (`the_garden_stewards`) | 35 | the_gardeners | - | industrial_complex (capital); value +5 |
| 3 | The Bloom Wardens (`the_bloom_wardens`) | 35 | the_wild_bloom | - | 1500 levies; 10 army experience; value +5 |
| 4 | The Forest Calls (`the_forest_calls`) | 70 | the_garden_stewards or the_bloom_wardens; value above 10 | - | event the_forest_calls |
| 5 | Glow-Cap Flour (`glow_cap_flour`) | 35 | the_forest_calls | - | infrastructure (random_owned); 50 authority; value +5 |
| 5 | The Spore Wards (`the_spore_wards`) | 35 | the_forest_calls | - | research zin_cat_wards; bunker (random_owned); value +5 |
| 6 | The Bond of Cap and Comb (`the_bond_of_cap_and_comb`) | 70 | glow_cap_flour and the_spore_wards; value above 20 | - | if: swap spore_gardens for cap_and_comb; if: swap wild_bloom for cap_and_comb; value +10; calm +0.05 |
| 1 | The First Lantern (`the_first_lantern`) | 35 | the_first_glow | - | 25 authority; flag zin_shared_lumwen_lantern_open; tooltip |
| 2 | Lamps to Hire (`lamps_to_hire_focus`) | 35 | the_first_lantern | a_lamp_at_every_ford | spirit lamps_to_hire |
| 2 | A Lamp at Every Ford (`a_lamp_at_every_ford`) | 35 | the_first_lantern | lamps_to_hire_focus | spirit lamps_for_all |
| 3 | The Lamp Toll (`the_lamp_toll`) | 35 | lamps_to_hire_focus | - | 50 authority; value +5 |
| 3 | The Ford Posts (`the_ford_posts`) | 35 | a_lamp_at_every_ford | - | calm +0.05; value +5 |
| 4 | A Ferryman Asks (`a_ferryman_asks`) | 70 | the_lamp_toll or the_ford_posts; value above 10 | - | event a_ferryman_asks |
| 5 | The Harbour of Lamps (`the_harbour_of_lamps`) | 35 | a_ferryman_asks | - | infrastructure (capital); 25 authority; value +5 |
| 5 | The Night Ferries (`the_night_ferries`) | 35 | a_ferryman_asks | - | 50 authority; flag zin_shared_lumwen_night_ferries; value +5 |
| 6 | The Lamp Roads (`the_lamp_roads`) | 70 | the_harbour_of_lamps and the_night_ferries; value above 20 | - | if: swap lamps_to_hire for lamp_roads; if: swap lamps_for_all for lamp_roads; value +10; infrastructure (random_owned) |
| 1 | The Swarm Calendar (`the_swarm_calendar`) | 35 | the_first_glow | - | 10 army experience; flag zin_shared_lumwen_swarm_open; tooltip |
| 2 | The Dazzle (`the_dazzle`) | 35 | the_swarm_calendar | the_dark_before | 10 army experience; flag zin_shared_lumwen_dazzle |
| 2 | The Dark Before (`the_dark_before`) | 35 | the_swarm_calendar | the_dazzle | calm +0.05; 5 army experience; flag zin_shared_lumwen_dark_before |
| 3 | Mirror Shields (`mirror_shields`) | 35 | the_dazzle | - | 100 zin_arms_equipment; value +5 |
| 3 | The Dark Watch (`the_dark_watch`) | 35 | the_dark_before | - | bunker (random_owned); value +5 |
| 4 | The First Swarm-Night (`the_first_swarm_night`) | 70 | mirror_shields or the_dark_watch; value above 10 | - | will to war +0.05; 15 army experience; tooltip |
| 5 | The Beacon Hills (`the_beacon_hills`) | 35 | the_first_swarm_night | - | research zin_cat_beacons; bunker (random_owned); value +5 |
| 5 | The Rising Drill (`the_swarm_drill_lumwen`) | 35 | the_first_swarm_night | - | 15 army experience; 1500 levies; value +5 |
| 6 | The Night the Hill Lit (`the_night_the_hill_lit`) | 70 | the_beacon_hills and the_swarm_drill_lumwen; value above 20 | - | 100 authority; value +10; flag zin_shared_lumwen_night_lit |
| 8 | The Living Hill (`the_living_hill`) | 70 | the_hill_alight and the_bond_of_cap_and_comb; value above 40 | the_night_crossing | 100 authority; industrial_complex (capital); calm +0.05; value +10 |
| 8 | The Night Crossing (`the_night_crossing`) | 70 | the_lamp_roads and the_night_the_hill_lit; value above 40 | the_living_hill | 20 army experience; 75 authority; infrastructure (random_owned); value +10 |
| 9 | The Hill at Midnight (`the_hill_at_midnight`) | 70 | the_living_hill or the_night_crossing; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Warm Dark (`the_warm_dark`) | 70 | the_hill_at_midnight | the_bright_hill | calm +0.1; bunker (random_owned); flag zin_shared_lumwen_ending_dark; tooltip |
| 10 | The Bright Hill (`the_bright_hill`) | 70 | the_hill_at_midnight | the_warm_dark | 150 authority; infrastructure (random_owned); flag zin_shared_lumwen_ending_bright; if: opinion Magical Forest |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `one_colour` | One Colour | stability_factor 0.1 |
| `many_colours` | Every Comb Its Colour | political_power_gain 0.1, stability_factor -0.05 |
| `hill_alight` | The Hill Alight | stability_factor 0.1, political_power_gain 0.05 |
| `spore_gardens` | The Spore Gardens | research_speed_factor 0.1, production_speed_buildings_factor 0.05 |
| `wild_bloom` | The Wild Bloom | recruitable_population_factor 0.1, stability_factor -0.05 |
| `cap_and_comb` | Cap and Comb | research_speed_factor 0.05, recruitable_population_factor 0.05, stability_factor 0.05 |
| `lamps_to_hire` | Lamps to Hire | political_power_gain 0.1, trade_opinion_factor -0.05 |
| `lamps_for_all` | A Lamp at Every Ford | trade_opinion_factor 0.1, stability_factor 0.05 |
| `lamp_roads` | The Lamp Roads | trade_opinion_factor 0.1, political_power_gain 0.05, production_speed_buildings_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_comb_goes_dark` | A Comb Goes Dark | Feed it honey and wait for the spring. / Light it again from a healthy comb, with a ceremony. / Seal it off and let the tenders move out. |
| `the_forest_calls` | The Mushroom Forest Calls | Light a lamp at the last cap and wait. / Send a tender with honey and an apology for the delay. / Say nothing, and keep the road clear. |
| `a_ferryman_asks` | A Ferryman Asks | Name the usual price and stick to it. / Give him a lantern for the apples. / Ask what is wrong with the ford. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_lumwen_light_the_combs` | `zin_shared_lumwen_glow_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_lumwen_glow = 5 }; if = {
	limit = { has_idea = zin_shared_lumwen_one_colour }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_lumwen_many_colours }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_lumwen_hill_alight }
	add_to_variable = { zin_lumwen_glow = 5 }
} |
| `zin_kind_lumwen_feed_the_spore_beds` | `zin_shared_lumwen_spore_open` | 50 | 180 days | add_manpower = 1000; add_to_variable = { zin_lumwen_glow = 5 }; if = {
	limit = { has_idea = zin_shared_lumwen_spore_gardens }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_lumwen_wild_bloom }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_lumwen_cap_and_comb }
	add_to_variable = { zin_lumwen_glow = 5 }
} |
| `zin_kind_lumwen_light_a_crossing` | `zin_shared_lumwen_lantern_open` | 50 | 180 days | random_owned_state = {
	add_building_construction = {
		type = infrastructure
		level = 1
		instant_build = no
	}
}; add_to_variable = { zin_lumwen_glow = 5 }; if = {
	limit = { has_idea = zin_shared_lumwen_lamps_to_hire }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_lumwen_lamps_for_all }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_lumwen_lamp_roads }
	add_to_variable = { zin_lumwen_glow = 5 }
} |
| `zin_kind_lumwen_call_the_swarm_night` | `zin_shared_lumwen_swarm_open` | 50 | 180 days | add_war_support = 0.05; army_experience = 10; add_to_variable = { zin_lumwen_glow = 5 } |

Category `zin_kind_lumwen_lamps` (The Hive Lamps), shown with `zin_shared_lumwen_lit`.

### Tzurkan (bull-headed maze folk) — `shared_tzurkan`

Realms: Korrazek (H, Cursed Lands gullies by the South Pass); Murth-Doun (H, Erg Mountains); Yaalkhoor (H, gorge-maze of the Noris Wadi). Horned builders of gorge and hedge mazes who sit in a horn court, take a toll of the lost and keep three sealed gates. Hostile and isolated. The text never uses the real-world names of the type (K91).

**Standing value.** `zin_tzurkan_turnings`, the size of the maze, counted in turnings. Walls, courts, tolls and gates raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_tzurkan.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Builders' Yard | Walls of Living Stone against Walls of Thorn | The Builder Who Would Not Stop | The Maze Complete |
| 2 | The Horn Hall | The Longest Horn against The Broken Horn | A Challenge in the Horn Hall | The Court of Horns |
| 3 | The Lost Are Counted | A Fair Toll against A Heavy Toll | A Party Comes Out the Wrong Side | The Toll Roads |
| 4 | The Gate Stones | A Gate for Guests against A Gate Sworn Shut | The First Guest | The Gates Are Known |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The First Wall (`the_first_wall`) | 35 | - | - | value set 10; flag zin_shared_tzurkan_walled; tooltip |
| 1 | The Builders' Yard (`the_builders_yard`) | 35 | the_first_wall | - | infrastructure (capital); flag zin_shared_tzurkan_maze_open; tooltip |
| 2 | Walls of Living Stone (`walls_of_living_stone`) | 35 | the_builders_yard | walls_of_thorn | spirit stone_turnings |
| 2 | Walls of Thorn (`walls_of_thorn`) | 35 | the_builders_yard | walls_of_living_stone | spirit thorn_turnings |
| 3 | The Quarry Gangs (`the_quarry_gangs`) | 35 | walls_of_living_stone | - | industrial_complex (random_owned); value +5 |
| 3 | The Hedge Wardens (`the_hedge_wardens`) | 35 | walls_of_thorn | - | 1500 levies; value +5 |
| 4 | The Builder Who Would Not Stop (`a_builder_who_would_not_stop`) | 70 | the_quarry_gangs or the_hedge_wardens; value above 10 | - | event a_builder_who_would_not_stop |
| 5 | The Marked Stones (`the_marked_stones`) | 35 | a_builder_who_would_not_stop | - | research zin_cat_walls; 25 authority; value +5 |
| 5 | The Hidden Doors (`the_hidden_doors`) | 35 | a_builder_who_would_not_stop | - | bunker (random_owned); 10 army experience; value +5 |
| 6 | The Maze Complete (`the_maze_complete`) | 70 | the_marked_stones and the_hidden_doors; value above 20 | - | if: swap stone_turnings for maze_of_the_horned; if: swap thorn_turnings for maze_of_the_horned; value +10; bunker (capital) |
| 1 | The Horn Hall (`the_horn_hall`) | 35 | the_first_wall | - | 25 authority; flag zin_shared_tzurkan_court_open; tooltip |
| 2 | The Longest Horn (`the_longest_horn`) | 35 | the_horn_hall | the_broken_horn | spirit rule_of_the_long_horn |
| 2 | The Broken Horn (`the_broken_horn`) | 35 | the_horn_hall | the_longest_horn | spirit rule_of_the_broken_horn |
| 3 | The Horn Roll (`the_horn_roll`) | 35 | the_longest_horn | - | 50 authority; value +5 |
| 3 | The Scar Ledger (`the_scar_ledger`) | 35 | the_broken_horn | - | 10 army experience; value +5 |
| 4 | A Challenge in the Horn Hall (`a_challenge_in_the_hall`) | 70 | the_horn_roll or the_scar_ledger; value above 10 | - | event a_challenge_in_the_hall |
| 5 | The Bronze Caps (`the_bronze_caps`) | 35 | a_challenge_in_the_hall | - | 150 zin_arms_equipment; 5 army experience; value +5 |
| 5 | The Herd of the Hall (`the_herd_of_the_hall`) | 35 | a_challenge_in_the_hall | - | 2000 levies; 10 army experience; value +5 |
| 6 | The Court of Horns (`the_court_of_horns`) | 70 | the_bronze_caps and the_herd_of_the_hall; value above 20 | - | if: swap rule_of_the_long_horn for court_of_horns; if: swap rule_of_the_broken_horn for court_of_horns; value +10; 50 authority |
| 1 | The Lost Are Counted (`the_lost_are_counted`) | 35 | the_first_wall | - | 25 authority; flag zin_shared_tzurkan_toll_open; tooltip |
| 2 | A Fair Toll (`the_fair_toll_focus`) | 35 | the_lost_are_counted | the_heavy_toll_focus | spirit fair_toll |
| 2 | A Heavy Toll (`the_heavy_toll_focus`) | 35 | the_lost_are_counted | the_fair_toll_focus | spirit heavy_toll |
| 3 | The Lost Ledger (`the_lost_ledger`) | 35 | the_fair_toll_focus | - | calm +0.05; value +5 |
| 3 | The Keepers of the Lost (`the_keepers_of_the_lost`) | 35 | the_heavy_toll_focus | - | 1500 levies; 25 authority; value +5 |
| 4 | A Party Comes Out the Wrong Side (`a_party_comes_out_wrong`) | 70 | the_lost_ledger or the_keepers_of_the_lost; value above 10 | - | event a_party_comes_out_wrong |
| 5 | The Guided Ways (`the_guided_ways`) | 35 | a_party_comes_out_wrong | - | infrastructure (random_owned); 25 authority; value +5 |
| 5 | Dead Ends for Sale (`dead_ends_for_sale`) | 35 | a_party_comes_out_wrong | - | 50 authority; value +5 |
| 6 | The Toll Roads (`the_toll_roads`) | 70 | the_guided_ways and dead_ends_for_sale; value above 20 | - | if: swap fair_toll for toll_roads; if: swap heavy_toll for toll_roads; value +10; infrastructure (random_owned) |
| 1 | The Gate Stones (`the_gate_stones`) | 35 | the_first_wall | - | 25 authority; flag zin_shared_tzurkan_gates_open; tooltip |
| 2 | A Gate for Guests (`a_gate_for_guests`) | 35 | the_gate_stones | a_gate_sworn_shut | 50 authority; flag zin_shared_tzurkan_guest_gate |
| 2 | A Gate Sworn Shut (`a_gate_sworn_shut`) | 35 | the_gate_stones | a_gate_for_guests | calm +0.05; bunker (random_owned); flag zin_shared_tzurkan_sealed_gates |
| 3 | The Guide-Horns (`the_guide_horns`) | 35 | a_gate_for_guests | - | 25 authority; value +5 |
| 3 | The Gate Watch (`the_gate_watch`) | 35 | a_gate_sworn_shut | - | 10 army experience; value +5 |
| 4 | The First Guest (`the_first_guest`) | 70 | the_guide_horns or the_gate_watch; value above 10 | - | 50 authority; calm +0.05; tooltip |
| 5 | The Guest Halls (`the_guest_halls`) | 35 | the_first_guest | - | infrastructure (capital); 25 authority; value +5 |
| 5 | The Gate-Keepers' Oath (`the_gate_keepers_oath`) | 35 | the_first_guest | - | will to war +0.05; 10 army experience; flag zin_shared_tzurkan_gate_oath; value +5 |
| 6 | The Gates Are Known (`the_gates_are_known`) | 70 | the_guest_halls and the_gate_keepers_oath; value above 20 | - | 100 authority; value +10; flag zin_shared_tzurkan_gates_known |
| 8 | The High Walls (`the_high_walls`) | 70 | the_maze_complete and the_court_of_horns; value above 40 | the_open_maze | 20 army experience; 75 authority; bunker (capital); value +10 |
| 8 | The Open Maze (`the_open_maze`) | 70 | the_toll_roads and the_gates_are_known; value above 40 | the_high_walls | 100 authority; infrastructure (random_owned); industrial_complex (capital); value +10 |
| 9 | The Last Turning (`the_last_turning`) | 70 | the_high_walls or the_open_maze; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Unfinished Wall (`the_unfinished_wall`) | 70 | the_last_turning | the_guest_right | calm +0.1; infrastructure (random_owned); industrial_complex (capital); flag zin_shared_tzurkan_ending_wall |
| 10 | The Guest-Right (`the_guest_right`) | 70 | the_last_turning | the_unfinished_wall | 150 authority; flag zin_shared_tzurkan_ending_guest; if: no-attack pact Cursed Lands; opinion Cursed Lands; if: no-attack pact Gunwyn; opinion Gunwyn; if: no-attack pact Noris; opinion Noris |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `stone_turnings` | The Stone Turnings | army_defence_factor 0.1, production_speed_buildings_factor -0.05 |
| `thorn_turnings` | The Thorn Turnings | production_speed_buildings_factor 0.1, army_defence_factor 0.05, stability_factor -0.05 |
| `maze_of_the_horned` | The Maze of the Horned | army_defence_factor 0.1, production_speed_buildings_factor 0.05, stability_factor 0.05 |
| `rule_of_the_long_horn` | The Rule of the Long Horn | stability_factor 0.1 |
| `rule_of_the_broken_horn` | The Rule of the Broken Horn | political_power_gain 0.1, war_support_factor 0.05, stability_factor -0.05 |
| `court_of_horns` | The Court of Horns | stability_factor 0.1, political_power_gain 0.1 |
| `fair_toll` | The Fair Toll | trade_opinion_factor 0.1, stability_factor 0.05 |
| `heavy_toll` | The Heavy Toll | political_power_gain 0.15, trade_opinion_factor -0.1 |
| `toll_roads` | The Toll Roads | political_power_gain 0.1, trade_opinion_factor 0.05, production_speed_buildings_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_builder_who_would_not_stop` | The Builder Who Would Not Stop | Let him finish the second wall, and then ask. / Send him a new apprentice and a mapmaker. / Pull down the second wall in the night. |
| `a_challenge_in_the_hall` | A Challenge in the Horn Hall | Hear his grievance in full before anyone moves. / Let the two horns settle it in the yard. / Name him a gate-warden and send him a long way off. |
| `a_party_comes_out_wrong` | A Party Comes Out the Wrong Side | Charge the usual toll and say nothing about the goat. / Waive the toll and send them home with a guide. / Keep the goat, and the toll as well. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_tzurkan_raise_a_wall` | `zin_shared_tzurkan_maze_open` | 50 | 180 days | random_owned_state = {
	add_building_construction = {
		type = bunker
		level = 1
		instant_build = no
		province = {
			all_provinces = yes
			limit_to_victory_point = yes
		}
	}
}; add_to_variable = { zin_tzurkan_turnings = 5 }; if = {
	limit = { has_idea = zin_shared_tzurkan_stone_turnings }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_tzurkan_thorn_turnings }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_tzurkan_maze_of_the_horned }
	add_to_variable = { zin_tzurkan_turnings = 5 }
} |
| `zin_kind_tzurkan_sit_the_horn_court` | `zin_shared_tzurkan_court_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_tzurkan_turnings = 5 }; if = {
	limit = { has_idea = zin_shared_tzurkan_rule_of_the_long_horn }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_tzurkan_rule_of_the_broken_horn }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_tzurkan_court_of_horns }
	add_to_variable = { zin_tzurkan_turnings = 5 }
} |
| `zin_kind_tzurkan_take_the_toll` | `zin_shared_tzurkan_toll_open` | 50 | 180 days | add_equipment_to_stockpile = {
	type = zin_arms_equipment
	amount = 50
}; add_to_variable = { zin_tzurkan_turnings = 5 }; if = {
	limit = { has_idea = zin_shared_tzurkan_fair_toll }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_tzurkan_heavy_toll }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_tzurkan_toll_roads }
	add_to_variable = { zin_tzurkan_turnings = 5 }
} |
| `zin_kind_tzurkan_open_a_gate` | `zin_shared_tzurkan_gates_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_tzurkan_turnings = 5 } |

Category `zin_kind_tzurkan_maze` (The Maze and the Horns), shown with `zin_shared_tzurkan_walled`.

### Esiroth (horse-bodied plains riders) — `shared_esiroth`

Realms: Noloreh (R, the Noloreh march south-east of the Hunhun Downs, 2 states); Rhumarae (V NRS, southern Delbiz Grasslands, vassal of noris, 2 states); Yailanga (R, western Sun Grasslands, 2 states). Plains riders of the great grasslands who hire their bands out, ride the grazing round and keep a kin of herds. Raiders; Rhumarae is a vassal of Noris.

**Standing value.** `zin_esiroth_mares`, the wealth of the herds, counted in mares. Kin, speed, hire and grazing raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_esiroth.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Kin Herds | The Mare Line against The Stallion Line | Two Herds, One Spring | The Great Herd |
| 2 | The Swift Herd | Light Riders against The Lancer Herds | Dust on the Horizon | The Wind-Riders |
| 3 | The Hiring Fires | Sworn for a Season against Sworn for a Cause | An Employer Cheats | The Hired Host |
| 4 | The Spring Grazing | The Raid Season against Herd Pacts | The First Grazing Round | The Grass Is Ours |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The First Herd (`the_first_herd`) | 35 | - | - | value set 10; flag zin_shared_esiroth_herded; tooltip |
| 1 | The Kin Herds (`the_kin_herds`) | 35 | the_first_herd | - | 25 authority; flag zin_shared_esiroth_kin_open; tooltip |
| 2 | The Mare Line (`the_mare_line_focus`) | 35 | the_kin_herds | the_stallion_line_focus | spirit mare_line |
| 2 | The Stallion Line (`the_stallion_line_focus`) | 35 | the_kin_herds | the_mare_line_focus | spirit stallion_line |
| 3 | The Foal Roll (`the_foal_roll`) | 35 | the_mare_line_focus | - | value +5; 25 authority |
| 3 | The Bonded Riders (`the_bonded_riders`) | 35 | the_stallion_line_focus | - | 10 army experience; value +5 |
| 4 | Two Herds, One Spring (`two_herds_one_spring`) | 70 | the_foal_roll or the_bonded_riders; value above 10 | - | event two_herds_one_spring |
| 5 | The Kin Oath (`the_kin_oath`) | 35 | two_herds_one_spring | - | calm +0.05; 25 authority; flag zin_shared_esiroth_kin_oath; value +5 |
| 5 | The Grazing Law (`the_grazing_law`) | 35 | two_herds_one_spring | - | infrastructure (random_owned); 25 authority; value +5 |
| 6 | The Great Herd (`the_great_herd`) | 70 | the_kin_oath and the_grazing_law; value above 20 | - | if: swap mare_line for herd_kin; if: swap stallion_line for herd_kin; value +10; 50 authority |
| 1 | The Swift Herd (`the_swift_herd`) | 35 | the_first_herd | - | 10 army experience; flag zin_shared_esiroth_speed_open; tooltip |
| 2 | Light Riders (`light_riders_focus`) | 35 | the_swift_herd | lancer_herds_focus | spirit light_riders |
| 2 | The Lancer Herds (`lancer_herds_focus`) | 35 | the_swift_herd | light_riders_focus | spirit lancer_herds |
| 3 | The Relay Posts (`the_relay_posts`) | 35 | light_riders_focus | - | infrastructure (random_owned); value +5 |
| 3 | The Long Lances (`the_long_lances`) | 35 | lancer_herds_focus | - | 150 zin_arms_equipment; 5 army experience; value +5 |
| 4 | Dust on the Horizon (`dust_on_the_horizon`) | 70 | the_relay_posts or the_long_lances; value above 10 | - | event dust_on_the_horizon |
| 5 | The Horse Fair (`the_horse_fair`) | 35 | dust_on_the_horizon | - | research zin_cat_mounts; 25 authority; value +5 |
| 5 | The Remount Herds (`the_remount_herds`) | 35 | dust_on_the_horizon | - | 2000 levies; 10 army experience; value +5 |
| 6 | The Wind-Riders (`the_wind_riders`) | 70 | the_horse_fair and the_remount_herds; value above 20 | - | if: swap light_riders for steppe_speed; if: swap lancer_herds for steppe_speed; value +10; 10 army experience |
| 1 | The Hiring Fires (`the_hiring_fires`) | 35 | the_first_herd | - | 25 authority; flag zin_shared_esiroth_spears_open; tooltip |
| 2 | Sworn for a Season (`sworn_for_a_season_focus`) | 35 | the_hiring_fires | sworn_for_a_cause_focus | spirit sworn_for_a_season |
| 2 | Sworn for a Cause (`sworn_for_a_cause_focus`) | 35 | the_hiring_fires | sworn_for_a_season_focus | spirit sworn_for_a_cause |
| 3 | The Contract Stick (`the_contract_stick`) | 35 | sworn_for_a_season_focus | - | 50 authority; value +5 |
| 3 | The Oath-Stones (`the_oath_stones`) | 35 | sworn_for_a_cause_focus | - | calm +0.05; 10 army experience; value +5 |
| 4 | An Employer Cheats (`an_employer_cheats`) | 70 | the_contract_stick or the_oath_stones; value above 10 | - | event an_employer_cheats |
| 5 | The Hire Roll (`the_hire_roll`) | 35 | an_employer_cheats | - | 50 authority; infrastructure (capital); value +5 |
| 5 | The Riders Return (`the_riders_return`) | 35 | an_employer_cheats | - | 20 army experience; 1000 levies; flag zin_shared_esiroth_veterans; value +5 |
| 6 | The Hired Host (`the_hired_host`) | 70 | the_hire_roll and the_riders_return; value above 20 | - | if: swap sworn_for_a_season for hired_host; if: swap sworn_for_a_cause for hired_host; value +10; 50 authority |
| 1 | The Spring Grazing (`the_spring_grazing`) | 35 | the_first_herd | - | 25 authority; flag zin_shared_esiroth_grazing_open; tooltip |
| 2 | The Raid Season (`the_raid_season`) | 35 | the_spring_grazing | herd_pacts | will to war +0.05; 10 army experience; flag zin_shared_esiroth_raid_season |
| 2 | Herd Pacts (`herd_pacts`) | 35 | the_spring_grazing | the_raid_season | 50 authority; calm +0.05; flag zin_shared_esiroth_herd_pacts |
| 3 | The Raid Lists (`the_raid_lists`) | 35 | the_raid_season | - | 10 army experience; value +5 |
| 3 | The Pasture Markers (`the_pasture_markers`) | 35 | herd_pacts | - | calm +0.05; value +5 |
| 4 | The First Grazing Round (`the_first_grazing_round`) | 70 | the_raid_lists or the_pasture_markers; value above 10 | - | 15 army experience; 50 authority; tooltip |
| 5 | The Borderlands Known (`the_borderlands_known`) | 35 | the_first_grazing_round | - | research zin_cat_beacons; 10 army experience; value +5 |
| 5 | The Herd Scouts (`the_herd_scouts`) | 35 | the_first_grazing_round | - | 1500 levies; 10 army experience; flag zin_shared_esiroth_scouts; value +5 |
| 6 | The Grass Is Ours (`the_grass_is_ours`) | 70 | the_borderlands_known and the_herd_scouts; value above 20 | - | 100 authority; value +10; flag zin_shared_esiroth_grass_claimed |
| 8 | The Great Circuit (`the_great_circuit`) | 70 | the_great_herd and the_wind_riders; value above 40 | the_open_market_of_spears | 25 army experience; 3000 levies; infrastructure (random_owned); value +10 |
| 8 | The Open Market of Spears (`the_open_market_of_spears`) | 70 | the_hired_host and the_grass_is_ours; value above 40 | the_great_circuit | 100 authority; industrial_complex (capital); infrastructure (random_owned); value +10 |
| 9 | The Long Summer (`the_long_summer`) | 70 | the_great_circuit or the_open_market_of_spears; value above 55 | - | value +10; 100 authority; will to war +0.05 |
| 10 | The Green Peace (`the_green_peace`) | 70 | the_long_summer | the_wide_grass | calm +0.1; 100 authority; flag zin_shared_esiroth_ending_peace; if: no-attack pact Hunhun; opinion Hunhun; if: no-attack pact Gala; opinion Gala; if: opinion OVERLORD |
| 10 | The Wide Grass (`the_wide_grass`) | 70 | the_long_summer | the_green_peace | 4000 levies; 20 army experience; will to war +0.05; flag zin_shared_esiroth_ending_wide |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `mare_line` | The Mare Line | stability_factor 0.1 |
| `stallion_line` | The Stallion Line | war_support_factor 0.1, political_power_gain 0.05, stability_factor -0.05 |
| `herd_kin` | The Great Herd | stability_factor 0.1, recruitable_population_factor 0.05 |
| `light_riders` | The Light Riders | army_speed_factor 0.15, army_defence_factor -0.05 |
| `lancer_herds` | The Lancer Herds | army_attack_factor 0.1, army_org_factor -0.05 |
| `steppe_speed` | Steppe Speed | army_speed_factor 0.1, army_attack_factor 0.05, army_org_factor 0.05 |
| `sworn_for_a_season` | Sworn for a Season | political_power_gain 0.1, trade_opinion_factor -0.05 |
| `sworn_for_a_cause` | Sworn for a Cause | army_morale_factor 0.1, trade_opinion_factor 0.05 |
| `hired_host` | The Hired Host | political_power_gain 0.1, army_morale_factor 0.05, stability_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `two_herds_one_spring` | Two Herds at One Spring | Let the foals drink and the elders talk. / Split the spring by the length of the dry season. / Let the lances settle it, and count the foals afterwards. |
| `dust_on_the_horizon` | Dust on the Horizon | Send a second pair of scouts to see it from the side. / Gather the near herds and meet it at a ford. / Ride out and ask what they want. |
| `an_employer_cheats` | An Employer Cheats | Take the coin and ride home without a word. / Take the coin and keep the employer's horses as well. / Send the paymaster home with the coin and a written complaint. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_esiroth_count_the_herds` | `zin_shared_esiroth_kin_open` | 50 | 180 days | add_manpower = 1000; add_to_variable = { zin_esiroth_mares = 5 }; if = {
	limit = { has_idea = zin_shared_esiroth_mare_line }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_esiroth_stallion_line }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_esiroth_herd_kin }
	add_to_variable = { zin_esiroth_mares = 5 }
} |
| `zin_kind_esiroth_ride_the_long_circuit` | `zin_shared_esiroth_speed_open` | 50 | 180 days | army_experience = 10; add_war_support = 0.05; add_to_variable = { zin_esiroth_mares = 5 }; if = {
	limit = { has_idea = zin_shared_esiroth_light_riders }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_esiroth_lancer_herds }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_esiroth_steppe_speed }
	add_to_variable = { zin_esiroth_mares = 5 }
} |
| `zin_kind_esiroth_hire_out_a_band` | `zin_shared_esiroth_spears_open` | 50 | 180 days | army_experience = 10; add_manpower = -1000; add_to_variable = { zin_esiroth_mares = 5 }; if = {
	limit = { has_idea = zin_shared_esiroth_sworn_for_a_season }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_esiroth_sworn_for_a_cause }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_esiroth_hired_host }
	add_to_variable = { zin_esiroth_mares = 5 }
} |
| `zin_kind_esiroth_ride_the_grazing_round` | `zin_shared_esiroth_grazing_open` | 50 | 180 days | add_war_support = 0.05; army_experience = 15; add_stability = -0.05; add_to_variable = { zin_esiroth_mares = 5 } |

Category `zin_kind_esiroth_herds` (The Herds and the Grass), shown with `zin_shared_esiroth_herded`.

### Dunorar (one-eyed forge giants) — `shared_dunorar`

Realms: Dunorum (T, Drak Furnace); Sukro (T, Sukro Mountains); Hardfich (no code, Hardfich, 6 states). Giants with one great eye who forge giant iron, take commissions and keep a pact with the fire under the mountain. Traders.

**Standing value.** `zin_dunorar_heat`, the heat of the forges. Smiths, orders and the pact raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_dunorar.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The One Eye | The Eye That Sees against The Eye That Burns | The Eye Dims | The Great Eye |
| 2 | The First Pour | Slow Iron against Quick Iron | The Blade That Sang | The Giant Smiths |
| 3 | The Commission Hall | Open Commissions against Sworn Commissions | A Client Asks the Impossible | The House of Commissions |
| 4 | The Hot Spring Below | The Slow Flow against The Wild Flow | The First Rite of the Heat | The Pact Is Sealed |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The Banked Fire (`the_banked_fire`) | 35 | - | - | value set 10; flag zin_shared_dunorar_banked; tooltip |
| 1 | The One Eye (`the_one_eye`) | 35 | the_banked_fire | - | research zin_cat_arms; flag zin_shared_dunorar_eye_open; tooltip |
| 2 | The Eye That Sees (`the_eye_that_sees`) | 35 | the_one_eye | the_eye_that_burns | spirit seers_of_the_eye |
| 2 | The Eye That Burns (`the_eye_that_burns`) | 35 | the_one_eye | the_eye_that_sees | spirit burning_eye |
| 3 | The Seeing Guild (`the_seeing_guild`) | 35 | the_eye_that_sees | - | research zin_cat_scholarship; value +5 |
| 3 | The Eye-Oath (`the_eye_oath`) | 35 | the_eye_that_burns | - | calm +0.05; 10 army experience; value +5 |
| 4 | The Eye Dims (`the_eye_dims`) | 70 | the_seeing_guild or the_eye_oath; value above 10 | - | event the_eye_dims |
| 5 | The Eye-Choosers (`the_eye_choosers`) | 35 | the_eye_dims | - | 1500 levies; research zin_cat_arms; value +5 |
| 5 | The Forge-Gaze (`the_forge_gaze`) | 35 | the_eye_dims | - | research zin_cat_beacons; 10 army experience; value +5 |
| 6 | The Great Eye (`the_great_eye`) | 70 | the_eye_choosers and the_forge_gaze; value above 20 | - | if: swap seers_of_the_eye for great_eye; if: swap burning_eye for great_eye; value +10; 50 authority |
| 1 | The First Pour (`the_first_pour`) | 35 | the_banked_fire | - | industrial_complex (capital); flag zin_shared_dunorar_iron_open; tooltip |
| 2 | Slow Iron (`slow_iron`) | 35 | the_first_pour | quick_iron | spirit folded_iron |
| 2 | Quick Iron (`quick_iron`) | 35 | the_first_pour | slow_iron | spirit bulk_iron |
| 3 | The Folding Hall (`the_folding_hall`) | 35 | slow_iron | - | 100 zin_giant_gear_equipment; value +5 |
| 3 | The Bellows Gangs (`the_bellows_gangs`) | 35 | quick_iron | - | arms_factory (capital); 1000 levies; value +5 |
| 4 | The Blade That Sang (`the_blade_that_sang`) | 70 | the_folding_hall or the_bellows_gangs; value above 10 | - | event the_blade_that_sang |
| 5 | The Great Anvil (`the_great_anvil`) | 35 | the_blade_that_sang | - | industrial_complex (random_owned); 25 authority; value +5 |
| 5 | The Iron Roads (`the_iron_roads`) | 35 | the_blade_that_sang | - | infrastructure (random_owned); 25 authority; value +5 |
| 6 | The Giant Smiths (`the_giant_smiths`) | 70 | the_great_anvil and the_iron_roads; value above 20 | - | if: swap folded_iron for giant_smiths; if: swap bulk_iron for giant_smiths; value +10; arms_factory (capital) |
| 1 | The Commission Hall (`the_commission_hall`) | 35 | the_banked_fire | - | 25 authority; flag zin_shared_dunorar_commission_open; tooltip |
| 2 | Open Commissions (`open_commissions_focus`) | 35 | the_commission_hall | sworn_commissions_focus | spirit open_commissions |
| 2 | Sworn Commissions (`sworn_commissions_focus`) | 35 | the_commission_hall | open_commissions_focus | spirit sworn_commissions |
| 3 | The Price List (`the_price_list`) | 35 | open_commissions_focus | - | 50 authority; value +5 |
| 3 | The Sworn Clients (`the_sworn_clients`) | 35 | sworn_commissions_focus | - | calm +0.05; value +5 |
| 4 | A Client Asks the Impossible (`a_client_asks_the_impossible`) | 70 | the_price_list or the_sworn_clients; value above 10 | - | event a_client_asks_the_impossible |
| 5 | The Commission Roll (`the_commission_roll`) | 35 | a_client_asks_the_impossible | - | 50 authority; flag zin_shared_dunorar_roll; value +5 |
| 5 | The Giants at the Gate (`the_giants_at_the_gate`) | 35 | a_client_asks_the_impossible | - | 1500 levies; 10 army experience; value +5 |
| 6 | The House of Commissions (`the_house_of_commissions`) | 70 | the_commission_roll and the_giants_at_the_gate; value above 20 | - | if: swap open_commissions for house_of_commissions; if: swap sworn_commissions for house_of_commissions; value +10; 50 authority |
| 1 | The Hot Spring Below (`the_hot_spring_below`) | 35 | the_banked_fire | - | 25 authority; flag zin_shared_dunorar_lava_open; tooltip |
| 2 | The Slow Flow (`the_slow_flow`) | 35 | the_hot_spring_below | the_wild_flow | infrastructure (random_owned); flag zin_shared_dunorar_slow_flow |
| 2 | The Wild Flow (`the_wild_flow`) | 35 | the_hot_spring_below | the_slow_flow | 10 army experience; arms_factory (random_owned); flag zin_shared_dunorar_wild_flow |
| 3 | The Lava Channels (`the_lava_channels`) | 35 | the_slow_flow | - | industrial_complex (random_owned); value +5 |
| 3 | The Cinder Guard (`the_cinder_guard`) | 35 | the_wild_flow | - | 15 army experience; value +5 |
| 4 | The First Rite of the Heat (`the_first_rite_of_heat`) | 70 | the_lava_channels or the_cinder_guard; value above 10 | - | 50 authority; calm +0.05; tooltip |
| 5 | The Lava Gates (`the_lava_gates`) | 35 | the_first_rite_of_heat | - | bunker (random_owned); bunker (capital); value +5 |
| 5 | The Ash Runners (`the_ash_runners`) | 35 | the_first_rite_of_heat | - | research zin_cat_beacons; 10 army experience; flag zin_shared_dunorar_ash_runners; value +5 |
| 6 | The Pact Is Sealed (`the_pact_is_sealed`) | 70 | the_lava_gates and the_ash_runners; value above 20 | - | 100 authority; value +10; flag zin_shared_dunorar_pact_sealed |
| 8 | The Master Forge (`the_master_forge`) | 70 | the_great_eye and the_giant_smiths; value above 40 | the_furnace_court | 300 zin_giant_gear_equipment; arms_factory (capital); 50 authority; value +10 |
| 8 | The Furnace Court (`the_furnace_court`) | 70 | the_house_of_commissions and the_pact_is_sealed; value above 40 | the_master_forge | 100 authority; industrial_complex (capital); infrastructure (random_owned); value +10 |
| 9 | The Forge at Full Heat (`the_forge_at_full_heat`) | 70 | the_master_forge or the_furnace_court; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Cold Anvil (`the_cold_anvil`) | 70 | the_forge_at_full_heat | the_unbanked_fire | calm +0.1; 100 authority; flag zin_shared_dunorar_ending_cold; tooltip |
| 10 | The Unbanked Fire (`the_unbanked_fire`) | 70 | the_forge_at_full_heat | the_cold_anvil | arms_factory (capital); industrial_complex (random_owned); 200 zin_giant_gear_equipment; flag zin_shared_dunorar_ending_fire; if: opinion Drak; if: opinion Miaed |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `seers_of_the_eye` | Seers of the Eye | research_speed_factor 0.1 |
| `burning_eye` | The Burning Eye | army_attack_factor 0.1, stability_factor -0.05 |
| `great_eye` | The Great Eye | research_speed_factor 0.05, army_attack_factor 0.05, stability_factor 0.05 |
| `folded_iron` | Folded Iron | army_defence_factor 0.1, production_speed_buildings_factor -0.05 |
| `bulk_iron` | Iron by the Cart | production_speed_buildings_factor 0.1, army_defence_factor 0.05, stability_factor -0.05 |
| `giant_smiths` | The Giant Smiths | production_speed_buildings_factor 0.05, army_defence_factor 0.05, political_power_gain 0.05 |
| `open_commissions` | Open Commissions | political_power_gain 0.1, trade_opinion_factor 0.05 |
| `sworn_commissions` | Sworn Commissions | trade_opinion_factor 0.1, stability_factor 0.05 |
| `house_of_commissions` | The House of Commissions | political_power_gain 0.1, trade_opinion_factor 0.05, stability_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `the_eye_dims` | The Eye Dims | Let him finish the pour and say nothing yet. / Name his best apprentice to stand at his shoulder. / Hold a contest for the eye's place. |
| `the_blade_that_sang` | The Blade That Sang | Keep it locked until the master decides. / Show it to the guild, and let the guild vote. / Sell it to the first buyer who will not ask what it is. |
| `a_client_asks_the_impossible` | A Client Asks the Impossible | Take half the order, and take it slowly. / Take the whole order and hire every apprentice in the hills. / Refuse the order and show the client the door and the smoke. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_dunorar_open_the_eye` | `zin_shared_dunorar_eye_open` | 50 | 180 days | add_to_variable = { zin_dunorar_heat = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_dunorar_seers_of_the_eye }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_dunorar_burning_eye }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_dunorar_great_eye }
	add_to_variable = { zin_dunorar_heat = 5 }
} |
| `zin_kind_dunorar_pour_an_ingot` | `zin_shared_dunorar_iron_open` | 50 | 180 days | add_equipment_to_stockpile = {
	type = zin_giant_gear_equipment
	amount = 50
}; add_to_variable = { zin_dunorar_heat = 5 }; if = {
	limit = { has_idea = zin_shared_dunorar_folded_iron }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_dunorar_bulk_iron }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_dunorar_giant_smiths }
	add_to_variable = { zin_dunorar_heat = 5 }
} |
| `zin_kind_dunorar_take_a_commission` | `zin_shared_dunorar_commission_open` | 50 | 180 days | add_to_variable = { zin_dunorar_heat = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_dunorar_open_commissions }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_dunorar_sworn_commissions }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_dunorar_house_of_commissions }
	add_to_variable = { zin_dunorar_heat = 5 }
} |
| `zin_kind_dunorar_feed_the_pact` | `zin_shared_dunorar_lava_open` | 50 | 180 days | add_stability = 0.05; army_experience = 10; add_to_variable = { zin_dunorar_heat = 5 } |

Category `zin_kind_dunorar_forge` (The Banked Fire), shown with `zin_shared_dunorar_banked`.

### Chorwyn (goat-legged wild folk) — `shared_chorwyn`

Realms: Verdahil (R, Konori Heights); Tarwe-Ligh (R, North Forests); Laisura (R, Hot Forest). Goat-legged hill folk whose revels are their moots, whose pipes are their diplomacy and whose raids are for wine. Raiders.

**Standing value.** `zin_chorwyn_revel`, the fervour of the revel, counted in cups. Revels, raids, songs and groves raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_chorwyn.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The First Revel | The Ordered Revel against The Wild Revel | A Stranger at the Revel | The Grand Revel |
| 2 | The Vintage Raids | The Quiet Raid against The Loud Raid | The Vintner Fights Back | The Vintage Host |
| 3 | The First Pipe | Songs for the Beasts against Songs for the Settled | The Song That Stopped a War | The Great Song |
| 4 | The Marked Groves | Groves for the Folk against Groves for the Wild | The Oak Moot | The Sanctuary Law |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The First Cup (`the_first_cup`) | 35 | - | - | value set 10; flag zin_shared_chorwyn_poured; tooltip |
| 1 | The First Revel (`the_first_revel`) | 35 | the_first_cup | - | 25 authority; flag zin_shared_chorwyn_revel_open; tooltip |
| 2 | The Ordered Revel (`the_ordered_revel_focus`) | 35 | the_first_revel | the_wild_revel_focus | spirit ordered_revel |
| 2 | The Wild Revel (`the_wild_revel_focus`) | 35 | the_first_revel | the_ordered_revel_focus | spirit wild_revel |
| 3 | The Revel-Master (`the_revel_master`) | 35 | the_ordered_revel_focus | - | 50 authority; value +5 |
| 3 | The Night Without End (`the_night_without_end`) | 35 | the_wild_revel_focus | - | will to war +0.05; value +5 |
| 4 | A Stranger at the Revel (`a_stranger_at_the_revel`) | 70 | the_revel_master or the_night_without_end; value above 10 | - | event a_stranger_at_the_revel |
| 5 | The Vine Halls (`the_vine_halls`) | 35 | a_stranger_at_the_revel | - | infrastructure (capital); calm +0.05; value +5 |
| 5 | The Revel Roads (`the_revel_roads`) | 35 | a_stranger_at_the_revel | - | infrastructure (random_owned); 25 authority; value +5 |
| 6 | The Grand Revel (`the_grand_revel`) | 70 | the_vine_halls and the_revel_roads; value above 20 | - | if: swap ordered_revel for grand_revel; if: swap wild_revel for grand_revel; value +10; 50 authority |
| 1 | The Vintage Raids (`the_vintage_raids`) | 35 | the_first_cup | - | 10 army experience; flag zin_shared_chorwyn_raids_open; tooltip |
| 2 | The Quiet Raid (`the_quiet_raid_focus`) | 35 | the_vintage_raids | the_loud_raid_focus | spirit quiet_raiders |
| 2 | The Loud Raid (`the_loud_raid_focus`) | 35 | the_vintage_raids | the_quiet_raid_focus | spirit loud_raiders |
| 3 | The Cellar Maps (`the_cellar_maps`) | 35 | the_quiet_raid_focus | - | research zin_cat_beacons; value +5 |
| 3 | The Horn-Riders (`the_horn_riders`) | 35 | the_loud_raid_focus | - | 1500 levies; 10 army experience; value +5 |
| 4 | The Vintner Fights Back (`the_vintner_fights_back`) | 70 | the_cellar_maps or the_horn_riders; value above 10 | - | event the_vintner_fights_back |
| 5 | The Stolen Casks (`the_stolen_casks`) | 35 | the_vintner_fights_back | - | 50 authority; 100 zin_arms_equipment; value +5 |
| 5 | The Goat-Paths (`the_goat_paths`) | 35 | the_vintner_fights_back | - | infrastructure (random_owned); 10 army experience; value +5 |
| 6 | The Vintage Host (`the_vintage_host`) | 70 | the_stolen_casks and the_goat_paths; value above 20 | - | if: swap quiet_raiders for vintage_host; if: swap loud_raiders for vintage_host; value +10; 10 army experience |
| 1 | The First Pipe (`the_first_pipe`) | 35 | the_first_cup | - | research zin_cat_scholarship; flag zin_shared_chorwyn_pipe_open; tooltip |
| 2 | Songs for the Beasts (`songs_for_the_beasts`) | 35 | the_first_pipe | songs_for_the_settled | spirit beast_songs |
| 2 | Songs for the Settled (`songs_for_the_settled`) | 35 | the_first_pipe | songs_for_the_beasts | spirit men_songs |
| 3 | The Pipe School (`the_pipe_school`) | 35 | songs_for_the_beasts | - | research zin_cat_scholarship; value +5 |
| 3 | The Travelling Pipers (`the_travelling_pipers`) | 35 | songs_for_the_settled | - | 50 authority; value +5 |
| 4 | The Song That Stopped a War (`a_song_that_stopped_a_war`) | 70 | the_pipe_school or the_travelling_pipers; value above 10 | - | event a_song_that_stopped_a_war |
| 5 | The Pipe Roll (`the_pipe_roll`) | 35 | a_song_that_stopped_a_war | - | research zin_cat_kin; 25 authority; value +5 |
| 5 | The Bell-Songs (`the_bell_songs`) | 35 | a_song_that_stopped_a_war | - | 1000 levies; infrastructure (random_owned); value +5 |
| 6 | The Great Song (`the_great_song`) | 70 | the_pipe_roll and the_bell_songs; value above 20 | - | if: swap beast_songs for great_song; if: swap men_songs for great_song; value +10; 50 authority |
| 1 | The Marked Groves (`the_marked_groves`) | 35 | the_first_cup | - | 25 authority; flag zin_shared_chorwyn_groves_open; tooltip |
| 2 | Groves for the Folk (`groves_for_the_folk`) | 35 | the_marked_groves | groves_for_the_wild | calm +0.05; 25 authority; flag zin_shared_chorwyn_groves_shared |
| 2 | Groves for the Wild (`groves_for_the_wild`) | 35 | the_marked_groves | groves_for_the_folk | bunker (random_owned); calm +0.05; flag zin_shared_chorwyn_groves_closed |
| 3 | The Grove-Wardens (`the_grove_wardens`) | 35 | groves_for_the_folk | - | 1500 levies; value +5 |
| 3 | The Hallowed Ring (`the_hallowed_ring`) | 35 | groves_for_the_wild | - | calm +0.05; bunker (random_owned); value +5 |
| 4 | The Oak Moot (`the_oak_moot`) | 70 | the_grove_wardens or the_hallowed_ring; value above 10 | - | 50 authority; calm +0.05; tooltip |
| 5 | The Wild Stair (`the_wild_stair`) | 35 | the_oak_moot | - | infrastructure (capital); 25 authority; value +5 |
| 5 | The Shepherd Watch (`the_shepherd_watch`) | 35 | the_oak_moot | - | will to war +0.05; 10 army experience; flag zin_shared_chorwyn_shepherd_watch; value +5 |
| 6 | The Sanctuary Law (`the_sanctuary_law`) | 70 | the_wild_stair and the_shepherd_watch; value above 20 | - | 100 authority; value +10; flag zin_shared_chorwyn_sanctuary_law |
| 8 | The Green Court (`the_green_court`) | 70 | the_grand_revel and the_vintage_host; value above 40 | the_hill_of_songs | 75 authority; 15 army experience; infrastructure (random_owned); value +10 |
| 8 | The Hill of Songs (`the_hill_of_songs`) | 70 | the_great_song and the_sanctuary_law; value above 40 | the_green_court | 100 authority; calm +0.05; infrastructure (capital); value +10 |
| 9 | The Longest Night (`the_longest_night`) | 70 | the_green_court or the_hill_of_songs; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Vine Crown (`the_vine_crown`) | 70 | the_longest_night | the_long_ride | calm +0.1; 100 authority; flag zin_shared_chorwyn_ending_crown; if: opinion Konori; if: opinion Girdon; if: opinion Gala |
| 10 | The Long Ride (`the_long_ride`) | 70 | the_longest_night | the_vine_crown | 20 army experience; will to war +0.1; 3000 levies; flag zin_shared_chorwyn_ending_ride |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `ordered_revel` | The Ordered Revel | stability_factor 0.1 |
| `wild_revel` | The Wild Revel | political_power_gain 0.1, war_support_factor 0.05, stability_factor -0.1 |
| `grand_revel` | The Grand Revel | stability_factor 0.1, political_power_gain 0.1 |
| `quiet_raiders` | The Quiet Raid | army_speed_factor 0.1, army_org_factor 0.05 |
| `loud_raiders` | The Loud Raid | army_attack_factor 0.1, army_defence_factor -0.05 |
| `vintage_host` | The Vintage Host | army_attack_factor 0.05, army_speed_factor 0.05, army_org_factor 0.05 |
| `beast_songs` | Songs for the Beasts | supply_consumption_factor -0.05, recruitable_population_factor 0.05 |
| `men_songs` | Songs for the Settled | trade_opinion_factor 0.1, political_power_gain 0.05 |
| `great_song` | The Great Song | trade_opinion_factor 0.05, political_power_gain 0.05, stability_factor 0.05, supply_consumption_factor -0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_stranger_at_the_revel` | A Stranger at the Revel | Hand him a cup and ask him to sit. / Listen to what the scroll says and answer in the morning. / Dance him to the edge of the revel and dance him out. |
| `the_vintner_fights_back` | The Vintner Fights Back | Go round by the river and leave him to his dog. / Meet the pikemen on the slope and see how the dog likes pipes. / Send a piper down to ask what price he would take for the lot. |
| `a_song_that_stopped_a_war` | The Song That Stopped a War | Let him play on and see who blinks first. / Send a second piper and a keg to speed the thing along. / Charge each side a small fee for the entertainment. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_chorwyn_hold_a_revel` | `zin_shared_chorwyn_revel_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_chorwyn_revel = 5 }; if = {
	limit = { has_idea = zin_shared_chorwyn_ordered_revel }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_chorwyn_wild_revel }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_chorwyn_grand_revel }
	add_to_variable = { zin_chorwyn_revel = 5 }
} |
| `zin_kind_chorwyn_ride_for_the_vintage` | `zin_shared_chorwyn_raids_open` | 50 | 180 days | add_equipment_to_stockpile = {
	type = zin_arms_equipment
	amount = 50
}; army_experience = 10; add_manpower = -500; add_to_variable = { zin_chorwyn_revel = 5 }; if = {
	limit = { has_idea = zin_shared_chorwyn_quiet_raiders }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_chorwyn_loud_raiders }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_chorwyn_vintage_host }
	add_to_variable = { zin_chorwyn_revel = 5 }
} |
| `zin_kind_chorwyn_play_the_long_song` | `zin_shared_chorwyn_pipe_open` | 50 | 180 days | add_to_variable = { zin_chorwyn_revel = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_chorwyn_beast_songs }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_chorwyn_men_songs }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_chorwyn_great_song }
	add_to_variable = { zin_chorwyn_revel = 5 }
} |
| `zin_kind_chorwyn_hallow_a_grove` | `zin_shared_chorwyn_groves_open` | 50 | 180 days | add_stability = 0.05; add_war_support = 0.05; add_to_variable = { zin_chorwyn_revel = 5 } |

Category `zin_kind_chorwyn_revel` (The Revel and the Hills), shown with `zin_shared_chorwyn_poured`.

### Ulvkarn (wolf-cursed clans) — `shared_ulvkarn`

Realms: Ulvark (R, east Worlond Forest); Ulw-Moruk (R, West Wood); Wulgruk (R, Dark Forests); Darkhere (R, Forests of Darkhere). Clans whose members change on the third night of the full moon; they keep chain-halls, bring in newcomers, fear silver and seek a cure. Raiders; the text never uses the real-world name of the type.

**Standing value.** `zin_ulvkarn_bond`, the hold of the moon, the bond. Nights kept, lodges and cures move it; the cure and the pact are the two ways out. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_ulvkarn.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Moon Lodges | The Bond Embraced against The Bond Ruled | The First Night Unchained | The Moon-Bond Kept |
| 2 | The Bite-Rite | The Willing Bitten against The Taken Bitten | A Neighbour Is Bitten | The Pack Grown |
| 3 | The Silver Scare | A Fearful Name against A Gentle Name | Silver on the Door | The Name That Was Made |
| 4 | The Old Cure Rumour | The Physicians' Road against The Bargain with the Moon | The First Cure Tried | The Cure Is Known |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The First Howl (`the_first_howl`) | 35 | - | - | value set 10; flag zin_shared_ulvkarn_howled; tooltip |
| 1 | The Moon Lodges (`the_moon_lodges`) | 35 | the_first_howl | - | infrastructure (capital); flag zin_shared_ulvkarn_moon_open; tooltip |
| 2 | The Bond Embraced (`the_bond_embraced_focus`) | 35 | the_moon_lodges | the_bond_ruled_focus | spirit embraced_bond |
| 2 | The Bond Ruled (`the_bond_ruled_focus`) | 35 | the_moon_lodges | the_bond_embraced_focus | spirit ruled_bond |
| 3 | The Pack-Leaders (`the_pack_leaders`) | 35 | the_bond_embraced_focus | - | 10 army experience; value +5 |
| 3 | The Chain-Halls (`the_chain_halls`) | 35 | the_bond_ruled_focus | - | bunker (random_owned); calm +0.05; value +5 |
| 4 | The First Night Unchained (`the_first_night_unchained`) | 70 | the_pack_leaders or the_chain_halls; value above 10 | - | event the_first_night_unchained |
| 5 | The Moon Calendar (`the_moon_calendar`) | 35 | the_first_night_unchained | - | research zin_cat_scholarship; calm +0.05; value +5 |
| 5 | The Hunting Horns (`the_hunting_horns`) | 35 | the_first_night_unchained | - | 1500 levies; 10 army experience; value +5 |
| 6 | The Moon-Bond Kept (`the_bond_kept`) | 70 | the_moon_calendar and the_hunting_horns; value above 20 | - | if: swap embraced_bond for moon_bond; if: swap ruled_bond for moon_bond; value +10; 10 army experience |
| 1 | The Bite-Rite (`the_bite_rite`) | 35 | the_first_howl | - | 1000 levies; flag zin_shared_ulvkarn_curse_open; tooltip |
| 2 | The Willing Bitten (`the_willing_bitten_focus`) | 35 | the_bite_rite | the_taken_bitten_focus | spirit willing_bitten |
| 2 | The Taken Bitten (`the_taken_bitten_focus`) | 35 | the_bite_rite | the_willing_bitten_focus | spirit taken_bitten |
| 3 | The Welcome Lodges (`the_welcome_lodges`) | 35 | the_willing_bitten_focus | - | calm +0.05; 1000 levies; value +5 |
| 3 | The Night Hunts (`the_night_hunts`) | 35 | the_taken_bitten_focus | - | 15 army experience; value +5 |
| 4 | A Neighbour Is Bitten (`a_neighbour_is_bitten`) | 70 | the_welcome_lodges or the_night_hunts; value above 10 | - | event a_neighbour_is_bitten |
| 5 | The New Blood (`the_new_blood`) | 35 | a_neighbour_is_bitten | - | 2000 levies; industrial_complex (random_owned); value +5 |
| 5 | The Hidden Bitten (`the_hidden_bitten`) | 35 | a_neighbour_is_bitten | - | 50 authority; value +5; flag zin_shared_ulvkarn_hidden_bitten |
| 6 | The Pack Grown (`the_pack_grown`) | 70 | the_new_blood and the_hidden_bitten; value above 20 | - | if: swap willing_bitten for pack_grown; if: swap taken_bitten for pack_grown; value +10; 2000 levies |
| 1 | The Silver Scare (`the_silver_scare`) | 35 | the_first_howl | - | 25 authority; flag zin_shared_ulvkarn_silver_open; tooltip |
| 2 | A Fearful Name (`a_fearful_name_focus`) | 35 | the_silver_scare | a_gentle_name_focus | spirit fearful_name |
| 2 | A Gentle Name (`a_gentle_name_focus`) | 35 | the_silver_scare | a_fearful_name_focus | spirit gentle_name |
| 3 | The Story-Tellers (`the_story_tellers`) | 35 | a_fearful_name_focus | - | 50 authority; value +5 |
| 3 | The Silver Wardens (`the_silver_wardens`) | 35 | a_gentle_name_focus | - | research zin_cat_armour; 10 army experience; value +5 |
| 4 | Silver on the Door (`silver_on_the_door`) | 70 | the_story_tellers or the_silver_wardens; value above 10 | - | event silver_on_the_door |
| 5 | The Masked Clans (`the_masked_clans`) | 35 | silver_on_the_door | - | 50 authority; infrastructure (random_owned); value +5 |
| 5 | The Dread Roads (`the_dread_roads`) | 35 | silver_on_the_door | - | infrastructure (capital); 10 army experience; flag zin_shared_ulvkarn_dread_roads; value +5 |
| 6 | The Name That Was Made (`the_name_that_was_made`) | 70 | the_masked_clans and the_dread_roads; value above 20 | - | if: swap fearful_name for name_that_was_made; if: swap gentle_name for name_that_was_made; value +10; 50 authority |
| 1 | The Old Cure Rumour (`the_old_cure_rumour`) | 35 | the_first_howl | - | research zin_cat_scholarship; flag zin_shared_ulvkarn_cure_open; tooltip |
| 2 | The Physicians' Road (`the_physicians_road`) | 35 | the_old_cure_rumour | the_bargain_with_the_moon | research zin_cat_scholarship; flag zin_shared_ulvkarn_physicians |
| 2 | The Bargain with the Moon (`the_bargain_with_the_moon`) | 35 | the_old_cure_rumour | the_physicians_road | 75 authority; flag zin_shared_ulvkarn_bargain |
| 3 | The Herb-Gardens (`the_herb_gardens`) | 35 | the_physicians_road | - | calm +0.05; research zin_cat_kin; value +5 |
| 3 | The Moon Vigil (`the_moon_vigil`) | 35 | the_bargain_with_the_moon | - | 10 army experience; value +5 |
| 4 | The First Cure Tried (`the_first_cure_tried`) | 70 | the_herb_gardens or the_moon_vigil; value above 10 | - | 50 authority; calm +0.05; tooltip |
| 5 | The Cured Few (`the_cured_few`) | 35 | the_first_cure_tried | - | calm +0.05; 1000 levies; flag zin_shared_ulvkarn_cured_few; value +5 |
| 5 | The Keepers of the Cure (`the_keepers_of_the_cure`) | 35 | the_first_cure_tried | - | research zin_cat_wards; 25 authority; value +5 |
| 6 | The Cure Is Known (`the_cure_is_known`) | 70 | the_cured_few and the_keepers_of_the_cure; value above 20 | - | 100 authority; value +10; flag zin_shared_ulvkarn_cure_known |
| 8 | The Moon Pact (`the_moon_pact`) | 70 | the_bond_kept and the_pack_grown; value above 40 | the_quiet_clans | 25 army experience; 3000 levies; bunker (capital); value +10 |
| 8 | The Quiet Clans (`the_quiet_clans`) | 70 | the_name_that_was_made and the_cure_is_known; value above 40 | the_moon_pact | 100 authority; calm +0.05; infrastructure (random_owned); value +10 |
| 9 | The Full-Moon Moot (`the_full_moon_moot`) | 70 | the_moon_pact or the_quiet_clans; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Unbound Pack (`the_unbound_pack`) | 70 | the_full_moon_moot | the_clean_dawn | 25 army experience; 5000 levies; will to war +0.1; flag zin_shared_ulvkarn_ending_pack |
| 10 | The Clean Dawn (`the_clean_dawn`) | 70 | the_full_moon_moot | the_unbound_pack | calm +0.1; 150 authority; flag zin_shared_ulvkarn_ending_dawn; if: opinion Coldor; if: opinion Girdon; if: opinion Dondor; if: opinion Magical Forest |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `embraced_bond` | The Bond Embraced | army_attack_factor 0.1, stability_factor -0.05 |
| `ruled_bond` | The Bond Ruled | army_org_factor 0.05, stability_factor 0.1 |
| `moon_bond` | The Moon-Bond Kept | army_attack_factor 0.05, army_org_factor 0.05, stability_factor 0.05 |
| `willing_bitten` | The Willing Bitten | recruitable_population_factor 0.1, stability_factor 0.05 |
| `taken_bitten` | The Taken Bitten | recruitable_population_factor 0.2, stability_factor -0.1 |
| `pack_grown` | The Pack Grown | recruitable_population_factor 0.1, army_attack_factor 0.05, stability_factor -0.05 |
| `fearful_name` | A Fearful Name | army_defence_factor 0.1, trade_opinion_factor -0.1 |
| `gentle_name` | A Gentle Name | trade_opinion_factor 0.1, stability_factor 0.05 |
| `name_that_was_made` | The Name That Was Made | army_defence_factor 0.05, trade_opinion_factor 0.05, political_power_gain 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `the_first_night_unchained` | The First Night Unchained | Keep the chains on and the doors barred. / Take the chains off and go with them. / Take the chains off, and tell them where the road ends. |
| `a_neighbour_is_bitten` | A Neighbour Is Bitten | Take him in, and send word to the family at noon. / Send him home with a clan-warden and a chain. / Say that the clans know nothing of the matter. |
| `silver_on_the_door` | Silver on the Door | Pull them out, and send the nails back with thanks. / Leave them and find out who put them there. / Ask the nailer to dinner. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_ulvkarn_answer_the_moon` | `zin_shared_ulvkarn_moon_open` | 50 | 180 days | army_experience = 10; add_to_variable = { zin_ulvkarn_bond = 5 }; if = {
	limit = { has_idea = zin_shared_ulvkarn_embraced_bond }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_ulvkarn_ruled_bond }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_ulvkarn_moon_bond }
	add_to_variable = { zin_ulvkarn_bond = 5 }
} |
| `zin_kind_ulvkarn_take_in_a_newcomer` | `zin_shared_ulvkarn_curse_open` | 50 | 180 days | add_manpower = 1000; add_to_variable = { zin_ulvkarn_bond = 5 }; if = {
	limit = { has_idea = zin_shared_ulvkarn_willing_bitten }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_ulvkarn_taken_bitten }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_ulvkarn_pack_grown }
	add_to_variable = { zin_ulvkarn_bond = 5 }
} |
| `zin_kind_ulvkarn_face_the_silver` | `zin_shared_ulvkarn_silver_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_ulvkarn_bond = 5 }; if = {
	limit = { has_idea = zin_shared_ulvkarn_fearful_name }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_ulvkarn_gentle_name }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_ulvkarn_name_that_was_made }
	add_to_variable = { zin_ulvkarn_bond = 5 }
} |
| `zin_kind_ulvkarn_try_a_dose_of_the_cure` | `zin_shared_ulvkarn_cure_open` | 50 | 180 days | add_stability = 0.05; add_manpower = -500; add_to_variable = { zin_ulvkarn_bond = -5 } |

Category `zin_kind_ulvkarn_moon` (The Moon and the Clans), shown with `zin_shared_ulvkarn_howled`.

### Rudthel (blood nobles) — `shared_rudthel`

Realms: Kaurnolk (H, Semi Sea under the Organ foothills); Neelkarun (H, Etonia ridge above R'en); Noaldel (H, inland of the Blackton coast). Pale noble houses who keep a midnight court, sworn households and masks among men. Hostile and covert; the text never uses the real-world name of the type.

**Standing value.** `zin_rudthel_veil`, the veil over the houses' nature. Careful houses, masks and ledgers keep it thick, slips thin it; the ending of the open house sets it to 5. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_rudthel.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Court of Candles | The Court in the Dark against The Court in the Open | A Guest Who Does Not Eat | The Night Court Seated |
| 2 | The Pledged Households | The Willing Pledge against The Bound Households | A Household Runs | The Household Host |
| 3 | The First Mask | The Merchant's Mask against The Physician's Mask | The Mask Slips | The Masks Hold |
| 4 | The Old Names | The Houses United against The Houses in Rivalry | The Oldest House Speaks | The Houses Remembered |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The Drawn Curtains (`the_drawn_curtains`) | 35 | - | - | value set 20; flag zin_shared_rudthel_curtained; tooltip |
| 1 | The Court of Candles (`the_court_of_candles`) | 35 | the_drawn_curtains | - | 25 authority; flag zin_shared_rudthel_court_open; tooltip |
| 2 | The Court in the Dark (`the_court_in_the_dark`) | 35 | the_court_of_candles | the_court_in_the_open | spirit midnight_court |
| 2 | The Court in the Open (`the_court_in_the_open`) | 35 | the_court_of_candles | the_court_in_the_dark | spirit daylight_facade |
| 3 | The House Stewards (`the_house_stewards`) | 35 | the_court_in_the_dark | - | 25 authority; calm +0.05; value +5 |
| 3 | The Public Face (`the_public_face`) | 35 | the_court_in_the_open | - | 25 authority; infrastructure (random_owned); value +5 |
| 4 | A Guest Who Does Not Eat (`a_guest_who_does_not_eat`) | 70 | the_house_stewards or the_public_face; value above 20 | - | event a_guest_who_does_not_eat |
| 5 | The Table Laid for All (`the_table_laid_for_all`) | 35 | a_guest_who_does_not_eat | - | calm +0.05; 25 authority; value +5 |
| 5 | The Inner Chambers (`the_inner_chambers`) | 35 | a_guest_who_does_not_eat | - | bunker (capital); value +5 |
| 6 | The Night Court Seated (`the_night_court_seated`) | 70 | the_table_laid_for_all and the_inner_chambers; value above 25 | - | if: swap midnight_court for night_court_seated; if: swap daylight_facade for night_court_seated; value +10; 50 authority |
| 1 | The Pledged Households (`the_pledged_households`) | 35 | the_drawn_curtains | - | 1000 levies; flag zin_shared_rudthel_thralls_open; tooltip |
| 2 | The Willing Pledge (`the_willing_pledge_focus`) | 35 | the_pledged_households | the_bound_households_focus | spirit willing_pledge |
| 2 | The Bound Households (`the_bound_households_focus`) | 35 | the_pledged_households | the_willing_pledge_focus | spirit bound_households |
| 3 | The Pledge Roll (`the_pledge_roll`) | 35 | the_willing_pledge_focus | - | 1500 levies; value +5 |
| 3 | The Ring Guard (`the_ring_guard`) | 35 | the_bound_households_focus | - | 10 army experience; 1500 levies; value +5 |
| 4 | A Household Runs (`a_household_runs`) | 70 | the_pledge_roll or the_ring_guard; value above 20 | - | event a_thrall_runs |
| 5 | The Pale Guard (`the_pale_guard`) | 35 | a_household_runs | - | 150 zin_arms_equipment; 10 army experience; value +5 |
| 5 | The Stewards of the Pledge (`the_stewards_of_the_pledge`) | 35 | a_household_runs | - | 50 authority; infrastructure (random_owned); value +5 |
| 6 | The Household Host (`the_household_host`) | 70 | the_pale_guard and the_stewards_of_the_pledge; value above 25 | - | if: swap willing_pledge for household_host; if: swap bound_households for household_host; value +10; 10 army experience |
| 1 | The First Mask (`the_first_mask`) | 35 | the_drawn_curtains | - | 25 authority; flag zin_shared_rudthel_masks_open; tooltip |
| 2 | The Merchant's Mask (`the_merchants_mask`) | 35 | the_first_mask | the_physicians_mask | spirit merchant_masks |
| 2 | The Physician's Mask (`the_physicians_mask`) | 35 | the_first_mask | the_merchants_mask | spirit healer_masks |
| 3 | The Letters of Credit (`the_letters_of_credit`) | 35 | the_merchants_mask | - | 25 authority; infrastructure (capital); value +5 |
| 3 | The Night Clinics (`the_night_clinics`) | 35 | the_physicians_mask | - | calm +0.05; research zin_cat_scholarship; value +5 |
| 4 | The Mask Slips (`the_mask_slips`) | 70 | the_letters_of_credit or the_night_clinics; value above 20 | - | event the_mask_slips |
| 5 | The Listening House (`the_listening_house`) | 35 | the_mask_slips | - | research zin_cat_beacons; 25 authority; value +5 |
| 5 | The Quiet Purchases (`the_quiet_purchases`) | 35 | the_mask_slips | - | industrial_complex (random_owned); 25 authority; value +5 |
| 6 | The Masks Hold (`the_masks_hold`) | 70 | the_listening_house and the_quiet_purchases; value above 25 | - | if: swap merchant_masks for masks_hold; if: swap healer_masks for masks_hold; value +10; 50 authority |
| 1 | The Old Names (`the_old_names`) | 35 | the_drawn_curtains | - | 25 authority; flag zin_shared_rudthel_houses_open; tooltip |
| 2 | The Houses United (`the_houses_united`) | 35 | the_old_names | the_houses_in_rivalry | calm +0.05; 50 authority; flag zin_shared_rudthel_houses_united |
| 2 | The Houses in Rivalry (`the_houses_in_rivalry`) | 35 | the_old_names | the_houses_united | will to war +0.05; 25 authority; flag zin_shared_rudthel_houses_rival |
| 3 | The House Charter (`the_house_charter`) | 35 | the_houses_united | - | 25 authority; flag zin_shared_rudthel_charter; value +5 |
| 3 | The Feud Book (`the_feud_book`) | 35 | the_houses_in_rivalry | - | 10 army experience; value +5 |
| 4 | The Oldest House Speaks (`the_oldest_house_speaks`) | 70 | the_house_charter or the_feud_book; value above 20 | - | 75 authority; calm +0.05; tooltip |
| 5 | The Hidden Vaults (`the_hidden_vaults`) | 35 | the_oldest_house_speaks | - | 50 authority; 100 zin_arms_equipment; value +5 |
| 5 | The Heirs of the Night (`the_heirs_of_the_night`) | 35 | the_oldest_house_speaks | - | 1000 levies; 10 army experience; flag zin_shared_rudthel_heirs; value +5 |
| 6 | The Houses Remembered (`the_houses_remembered`) | 70 | the_hidden_vaults and the_heirs_of_the_night; value above 25 | - | 100 authority; value +10; flag zin_shared_rudthel_houses_remembered |
| 8 | The Veiled Realm (`the_veiled_realm`) | 70 | the_night_court_seated and the_household_host; value above 40 | the_masked_web | 75 authority; 15 army experience; bunker (capital); value +10 |
| 8 | The Masked Web (`the_masked_web`) | 70 | the_masks_hold and the_houses_remembered; value above 40 | the_veiled_realm | 125 authority; industrial_complex (capital); value +10 |
| 9 | The Long Night Settles (`the_long_night_settles`) | 70 | the_veiled_realm or the_masked_web; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Closed House (`the_closed_house`) | 70 | the_long_night_settles | the_unmasked_house | calm +0.1; bunker (random_owned); flag zin_shared_rudthel_ending_closed; tooltip |
| 10 | The Unmasked House (`the_unmasked_house`) | 70 | the_long_night_settles | the_closed_house | 150 authority; value set 5; flag zin_shared_rudthel_ending_open; if: opinion Herez; if: opinion R'en; if: opinion Blackton |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `midnight_court` | The Midnight Court | stability_factor 0.1 |
| `daylight_facade` | The Daylight Facade | trade_opinion_factor 0.1, stability_factor -0.05 |
| `night_court_seated` | The Night Court Seated | stability_factor 0.1, political_power_gain 0.1 |
| `willing_pledge` | The Willing Pledge | recruitable_population_factor 0.1, stability_factor 0.05 |
| `bound_households` | The Bound Households | recruitable_population_factor 0.2, stability_factor -0.1 |
| `household_host` | The Household Host | army_attack_factor 0.05, army_org_factor 0.05, recruitable_population_factor 0.05 |
| `merchant_masks` | The Merchant Masks | political_power_gain 0.1, trade_opinion_factor 0.05 |
| `healer_masks` | The Healer Masks | trade_opinion_factor 0.1, stability_factor 0.05 |
| `masks_hold` | The Masks Hold | political_power_gain 0.1, trade_opinion_factor 0.05, stability_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_guest_who_does_not_eat` | A Guest Who Does Not Eat | Say that the nobles keep a fast, and pass the bread. / Say nothing, and have him taken home early by a very good coachman. / Invite him to see the house in the morning. |
| `a_thrall_runs` | A Household Runs | Let them go, and strike their name from the roll. / Send a rider with a letter and an offer of a better house. / Send the pale guard, and say it was a misunderstanding. |
| `the_mask_slips` | The Mask Slips | Recall him quietly, and send a different physician. / Let him stay, and see what the surgeon does. / Send a gift to the surgeon, with a letter of friendship. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_rudthel_hold_the_night_court` | `zin_shared_rudthel_court_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_rudthel_veil = 5 }; if = {
	limit = { has_idea = zin_shared_rudthel_midnight_court }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_rudthel_daylight_facade }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_rudthel_night_court_seated }
	add_to_variable = { zin_rudthel_veil = 5 }
} |
| `zin_kind_rudthel_take_the_pledge` | `zin_shared_rudthel_thralls_open` | 50 | 180 days | add_manpower = 1000; add_to_variable = { zin_rudthel_veil = 5 }; if = {
	limit = { has_idea = zin_shared_rudthel_willing_pledge }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_rudthel_bound_households }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_rudthel_household_host }
	add_to_variable = { zin_rudthel_veil = 5 }
} |
| `zin_kind_rudthel_send_a_mask` | `zin_shared_rudthel_masks_open` | 50 | 180 days | add_to_variable = { zin_rudthel_veil = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_rudthel_merchant_masks }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_rudthel_healer_masks }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_rudthel_masks_hold }
	add_to_variable = { zin_rudthel_veil = 5 }
} |
| `zin_kind_rudthel_call_the_elder_house` | `zin_shared_rudthel_houses_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_rudthel_veil = 5 } |

Category `zin_kind_rudthel_court` (The Court of Candles), shown with `zin_shared_rudthel_curtained`.

### Tzorrin (stone-gaze matriarchs) — `shared_tzorrin`

Realms: Ukhazorr (H, Tinta Hills on Aenor Isle). Veiled mothers on the Tinta Hills, daughters of the Low Country's Moot of Mothers, whose gaze is a weapon and whose gardens are a memorial. Hostile and isolated.

**Standing value.** `zin_tzorrin_gaze`, the mastery of the gaze. Schools, gardens, veils and memory raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_tzorrin.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Mothers' Eyes | The Gaze Withheld against The Gaze Loosed | A Daughter Looks Too Long | The Gaze Mastered |
| 2 | The First Garden | Gardens of Warning against Gardens of Remembrance | A Statue That Was a Man | The Gardens Walled |
| 3 | The First Veil | Veils Always Worn against Veils by Rank | A Veil Slips at the Feast | The Veils Known |
| 4 | The Mothers' Roll | The Return Road against The Home Here | The Answer That Came | The Low Country Kept |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The Still Hour (`the_still_hour`) | 35 | - | - | value set 10; flag zin_shared_tzorrin_still; tooltip |
| 1 | The Mothers' Eyes (`the_mothers_eyes`) | 35 | the_still_hour | - | 10 army experience; flag zin_shared_tzorrin_gaze_open; tooltip |
| 2 | The Gaze Withheld (`the_gaze_withheld_focus`) | 35 | the_mothers_eyes | the_gaze_loosed_focus | spirit withheld_gaze |
| 2 | The Gaze Loosed (`the_gaze_loosed_focus`) | 35 | the_mothers_eyes | the_gaze_withheld_focus | spirit loosed_gaze |
| 3 | The Gaze School (`the_gaze_school`) | 35 | the_gaze_withheld_focus | - | research zin_cat_scholarship; value +5 |
| 3 | The Sentinel Mothers (`the_sentinel_mothers`) | 35 | the_gaze_loosed_focus | - | bunker (random_owned); value +5 |
| 4 | A Daughter Looks Too Long (`a_daughter_looks_too_long`) | 70 | the_gaze_school or the_sentinel_mothers; value above 10 | - | event a_daughter_looks_too_long |
| 5 | The Stone Line (`the_stone_line`) | 35 | a_daughter_looks_too_long | - | 1500 levies; 10 army experience; value +5 |
| 5 | The Gaze Watch (`the_gaze_watch`) | 35 | a_daughter_looks_too_long | - | research zin_cat_beacons; 10 army experience; value +5 |
| 6 | The Gaze Mastered (`the_gaze_mastered_focus`) | 70 | the_stone_line and the_gaze_watch; value above 20 | - | if: swap withheld_gaze for gaze_mastered; if: swap loosed_gaze for gaze_mastered; value +10; 10 army experience |
| 1 | The First Garden (`the_first_garden`) | 35 | the_still_hour | - | 25 authority; flag zin_shared_tzorrin_gardens_open; tooltip |
| 2 | Gardens of Warning (`gardens_of_warning_focus`) | 35 | the_first_garden | gardens_of_remembrance_focus | spirit warning_gardens |
| 2 | Gardens of Remembrance (`gardens_of_remembrance_focus`) | 35 | the_first_garden | gardens_of_warning_focus | spirit remembrance_gardens |
| 3 | The Statue-Wardens (`the_statue_wardens`) | 35 | gardens_of_warning_focus | - | 50 authority; value +5 |
| 3 | The Name-Stones (`the_name_stones`) | 35 | gardens_of_remembrance_focus | - | calm +0.05; research zin_cat_kin; value +5 |
| 4 | A Statue That Was a Man (`a_statue_that_was_a_man`) | 70 | the_statue_wardens or the_name_stones; value above 10 | - | event a_statue_that_was_a_man |
| 5 | The Quarry of the Still (`the_quarry_of_the_still`) | 35 | a_statue_that_was_a_man | - | industrial_complex (capital); 25 authority; value +5 |
| 5 | The Garden Paths (`the_garden_paths`) | 35 | a_statue_that_was_a_man | - | infrastructure (random_owned); 10 army experience; value +5 |
| 6 | The Gardens Walled (`the_gardens_walled`) | 70 | the_quarry_of_the_still and the_garden_paths; value above 20 | - | if: swap warning_gardens for walled_gardens; if: swap remembrance_gardens for walled_gardens; value +10; bunker (random_owned) |
| 1 | The First Veil (`the_first_veil`) | 35 | the_still_hour | - | 25 authority; flag zin_shared_tzorrin_veils_open; tooltip |
| 2 | Veils Always Worn (`veils_always_worn`) | 35 | the_first_veil | veils_by_rank_focus | spirit veils_always |
| 2 | Veils by Rank (`veils_by_rank_focus`) | 35 | the_first_veil | veils_always_worn | spirit veils_by_rank |
| 3 | The Veil-Makers (`the_veil_makers`) | 35 | veils_always_worn | - | industrial_complex (random_owned); value +5 |
| 3 | The Rank-Beads (`the_rank_beads`) | 35 | veils_by_rank_focus | - | 50 authority; calm +0.05; value +5 |
| 4 | A Veil Slips at the Feast (`a_veil_slips_at_the_feast`) | 70 | the_veil_makers or the_rank_beads; value above 10 | - | event a_veil_slips_at_the_feast |
| 5 | The Veiled Envoys (`the_veiled_envoys`) | 35 | a_veil_slips_at_the_feast | - | 50 authority; if: opinion Orohaf; value +5 |
| 5 | The Veil Market (`the_veil_market`) | 35 | a_veil_slips_at_the_feast | - | 50 authority; infrastructure (capital); value +5 |
| 6 | The Veils Known (`the_veils_known`) | 70 | the_veiled_envoys and the_veil_market; value above 20 | - | if: swap veils_always for veils_known; if: swap veils_by_rank for veils_known; value +10; 50 authority |
| 1 | The Mothers' Roll (`the_mothers_roll`) | 35 | the_still_hour | - | 25 authority; flag zin_shared_tzorrin_memory_open; tooltip |
| 2 | The Return Road (`the_return_road`) | 35 | the_mothers_roll | the_home_here | 50 authority; flag zin_shared_tzorrin_return_road |
| 2 | The Home Here (`the_home_here`) | 35 | the_mothers_roll | the_return_road | calm +0.05; 25 authority; flag zin_shared_tzorrin_home_here |
| 3 | The Letters to the Moot (`the_letters_to_the_moot`) | 35 | the_return_road | - | research zin_cat_scholarship; value +5 |
| 3 | The Tinta Hearths (`the_tinta_hearths`) | 35 | the_home_here | - | calm +0.05; 1000 levies; value +5 |
| 4 | The Answer That Came (`the_answer_that_came`) | 70 | the_letters_to_the_moot or the_tinta_hearths; value above 10 | - | 75 authority; calm +0.05; tooltip |
| 5 | The Daughters' School (`the_daughters_school`) | 35 | the_answer_that_came | - | research zin_cat_kin; calm +0.05; value +5 |
| 5 | The Mothers' Feast (`the_mothers_feast`) | 35 | the_answer_that_came | - | 50 authority; flag zin_shared_tzorrin_feast; value +5 |
| 6 | The Low Country Kept (`the_low_country_kept`) | 70 | the_daughters_school and the_mothers_feast; value above 20 | - | 100 authority; value +10; flag zin_shared_tzorrin_low_country_kept |
| 8 | The Still Hills (`the_still_hills`) | 70 | the_gaze_mastered_focus and the_gardens_walled; value above 40 | the_veiled_court | 20 army experience; bunker (capital); calm +0.05; value +10 |
| 8 | The Veiled Court (`the_veiled_court`) | 70 | the_veils_known and the_low_country_kept; value above 40 | the_still_hills | 100 authority; infrastructure (capital); value +10 |
| 9 | The Moot Is Heard (`the_moot_is_heard`) | 70 | the_still_hills or the_veiled_court; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Garden Entire (`the_stone_garden_entire`) | 70 | the_moot_is_heard | the_mothers_return | calm +0.1; bunker (random_owned); flag zin_shared_tzorrin_ending_garden; tooltip |
| 10 | The Mothers' Return (`the_mothers_return`) | 70 | the_moot_is_heard | the_stone_garden_entire | 150 authority; flag zin_shared_tzorrin_ending_moot; if: no-attack pact Orohaf; opinion Orohaf |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `withheld_gaze` | The Gaze Withheld | stability_factor 0.1 |
| `loosed_gaze` | The Gaze Loosed | army_attack_factor 0.1, stability_factor -0.05 |
| `gaze_mastered` | The Gaze Mastered | army_attack_factor 0.05, stability_factor 0.1 |
| `warning_gardens` | The Gardens of Warning | army_defence_factor 0.1, trade_opinion_factor -0.05 |
| `remembrance_gardens` | The Gardens of Remembrance | stability_factor 0.05, political_power_gain 0.1 |
| `walled_gardens` | The Gardens Walled | army_defence_factor 0.05, stability_factor 0.05, political_power_gain 0.05 |
| `veils_always` | Veils Always Worn | trade_opinion_factor 0.1, stability_factor 0.05 |
| `veils_by_rank` | Veils by Rank | political_power_gain 0.1, trade_opinion_factor -0.05 |
| `veils_known` | The Veils Known | trade_opinion_factor 0.05, political_power_gain 0.05, stability_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_daughter_looks_too_long` | A Daughter Looks Too Long | Draw the veil quickly and say nothing. / Take her aside after the moot and begin her real lessons. / Let the speaker bear it, and call it a lesson. |
| `a_statue_that_was_a_man` | A Statue That Was a Man | Let him look, and let him leave. / Tell him what became of the man, in full, with the date. / Tell him the statue is a very old one, and carry him back to the road. |
| `a_veil_slips_at_the_feast` | A Veil Slips at the Feast | Say nothing, and have the plate cleared. / Apologise warmly, and give the guest a stone bead. / Ask the servant to leave the island by the evening boat. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_tzorrin_turn_the_gaze` | `zin_shared_tzorrin_gaze_open` | 50 | 180 days | army_experience = 10; add_war_support = 0.05; add_to_variable = { zin_tzorrin_gaze = 5 }; if = {
	limit = { has_idea = zin_shared_tzorrin_withheld_gaze }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_tzorrin_loosed_gaze }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_tzorrin_gaze_mastered }
	add_to_variable = { zin_tzorrin_gaze = 5 }
} |
| `zin_kind_tzorrin_plant_a_garden` | `zin_shared_tzorrin_gardens_open` | 50 | 180 days | random_owned_state = {
	add_building_construction = {
		type = infrastructure
		level = 1
		instant_build = no
	}
}; add_stability = 0.05; add_to_variable = { zin_tzorrin_gaze = 5 }; if = {
	limit = { has_idea = zin_shared_tzorrin_warning_gardens }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_tzorrin_remembrance_gardens }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_tzorrin_walled_gardens }
	add_to_variable = { zin_tzorrin_gaze = 5 }
} |
| `zin_kind_tzorrin_send_a_veiled_envoy` | `zin_shared_tzorrin_veils_open` | 50 | 180 days | add_to_variable = { zin_tzorrin_gaze = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_tzorrin_veils_always }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_tzorrin_veils_by_rank }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_tzorrin_veils_known }
	add_to_variable = { zin_tzorrin_gaze = 5 }
} |
| `zin_kind_tzorrin_read_the_roll` | `zin_shared_tzorrin_memory_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_tzorrin_gaze = 5 } |

Category `zin_kind_tzorrin_hill` (The Hill of the Mothers), shown with `zin_shared_tzorrin_still`.

### Kaar (wrought guardians of clay, sand and iron) — `shared_kaar`

Realms: Barzoth (H, the Barzoth ruin by Erco's Kalioth); Zaahduum (H, caves of the southern Noris Desert belt, 2 states). The Kaar of Barzoth (iron) and Zaahduum (sand), wrought things that keep an order given by makers who are gone. Hostile and isolated; the text never uses the real-world name of the type.

**Standing value.** `zin_kaar_waking`, how many of the Kaar are awake. Words, hoards, wakings and choices raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_kaar.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Last Word Spoken | Obey the Letter against Obey the Meaning | The Order Misread | The Order Kept |
| 2 | The First Hoard | The Hoard Guarded against The Hoard Spent | A Thief in the Vault | The Hoard Set to Work |
| 3 | The Sleeping Ranks | Wake the Few against Wake the Many | One Wakes Wrong | The Host Awake |
| 4 | The Question Asked | A Keeper Is Chosen against No Keeper at All | The First Choice | The Masterless Court |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The Standing Ranks (`the_standing_ranks`) | 35 | - | - | value set 10; flag zin_shared_kaar_standing; tooltip |
| 1 | The Last Word Spoken (`the_last_word_spoken`) | 35 | the_standing_ranks | - | 25 authority; flag zin_shared_kaar_order_open; tooltip |
| 2 | Obey the Letter (`obey_the_letter`) | 35 | the_last_word_spoken | obey_the_meaning | spirit letter_of_the_order |
| 2 | Obey the Meaning (`obey_the_meaning`) | 35 | the_last_word_spoken | obey_the_letter | spirit meaning_of_the_order |
| 3 | The Order Wall (`the_order_wall`) | 35 | obey_the_letter | - | bunker (random_owned); value +5 |
| 3 | The Order-Readers (`the_order_readers`) | 35 | obey_the_meaning | - | research zin_cat_scholarship; value +5 |
| 4 | The Order Misread (`the_order_misread`) | 70 | the_order_wall or the_order_readers; value above 10 | - | event the_order_misread |
| 5 | The Sentries Set (`the_sentries_set`) | 35 | the_order_misread | - | 10 army experience; bunker (capital); value +5 |
| 5 | The Standing Watch (`the_standing_watch`) | 35 | the_order_misread | - | research zin_cat_beacons; 10 army experience; value +5 |
| 6 | The Order Kept (`the_order_kept`) | 70 | the_sentries_set and the_standing_watch; value above 20 | - | if: swap letter_of_the_order for order_kept; if: swap meaning_of_the_order for order_kept; value +10; calm +0.05 |
| 1 | The First Hoard (`the_first_hoard`) | 35 | the_standing_ranks | - | 25 authority; flag zin_shared_kaar_hoard_open; tooltip |
| 2 | The Hoard Guarded (`the_hoard_guarded_focus`) | 35 | the_first_hoard | the_hoard_spent_focus | spirit guarded_hoard |
| 2 | The Hoard Spent (`the_hoard_spent_focus`) | 35 | the_first_hoard | the_hoard_guarded_focus | spirit spent_hoard |
| 3 | The Hoard Ledger (`the_hoard_ledger`) | 35 | the_hoard_guarded_focus | - | 50 authority; value +5 |
| 3 | Gold for Iron (`gold_for_iron`) | 35 | the_hoard_spent_focus | - | 150 zin_arms_equipment; 25 authority; value +5 |
| 4 | A Thief in the Vault (`a_thief_in_the_vault`) | 70 | the_hoard_ledger or gold_for_iron; value above 10 | - | event a_thief_in_the_vault |
| 5 | The Vault Doors (`the_vault_doors`) | 35 | a_thief_in_the_vault | - | bunker (random_owned); 5 army experience; value +5 |
| 5 | The Hoard Roads (`the_hoard_roads`) | 35 | a_thief_in_the_vault | - | infrastructure (random_owned); 25 authority; value +5 |
| 6 | The Hoard Set to Work (`the_hoard_set_to_work`) | 70 | the_vault_doors and the_hoard_roads; value above 20 | - | if: swap guarded_hoard for hoard_at_work; if: swap spent_hoard for hoard_at_work; value +10; industrial_complex (capital) |
| 1 | The Sleeping Ranks (`the_sleeping_ranks`) | 35 | the_standing_ranks | - | research zin_cat_arms; flag zin_shared_kaar_waking_open; tooltip |
| 2 | Wake the Few (`wake_the_few`) | 35 | the_sleeping_ranks | wake_the_many | spirit few_awake |
| 2 | Wake the Many (`wake_the_many`) | 35 | the_sleeping_ranks | wake_the_few | spirit many_awake |
| 3 | The Wake-Words (`the_wake_words`) | 35 | wake_the_few | - | research zin_cat_scholarship; value +5 |
| 3 | The Waking Halls (`the_waking_halls`) | 35 | wake_the_many | - | 1500 levies; arms_factory (capital); value +5 |
| 4 | One Wakes Wrong (`one_wakes_wrong`) | 70 | the_wake_words or the_waking_halls; value above 10 | - | event one_wakes_wrong |
| 5 | The Word-Smiths (`the_word_smiths`) | 35 | one_wakes_wrong | - | research zin_cat_arms; industrial_complex (random_owned); value +5 |
| 5 | The Marching Words (`the_marching_words`) | 35 | one_wakes_wrong | - | 1000 levies; 15 army experience; flag zin_shared_kaar_marching_words; value +5 |
| 6 | The Host Awake (`the_host_awake`) | 70 | the_word_smiths and the_marching_words; value above 15 | - | if: swap few_awake for host_awake; if: swap many_awake for host_awake; value +10; 10 army experience |
| 1 | The Question Asked (`the_question_asked`) | 35 | the_standing_ranks | - | 25 authority; flag zin_shared_kaar_masterless_open; tooltip |
| 2 | A Keeper Is Chosen (`a_keeper_is_chosen`) | 35 | the_question_asked | no_keeper_at_all | calm +0.05; 50 authority; flag zin_shared_kaar_keeper_chosen |
| 2 | No Keeper at All (`no_keeper_at_all`) | 35 | the_question_asked | a_keeper_is_chosen | 10 army experience; 25 authority; flag zin_shared_kaar_no_keeper |
| 3 | The Keepers Sworn (`the_keepers_sworn`) | 35 | a_keeper_is_chosen | - | 50 authority; value +5 |
| 3 | The Free Words (`the_free_words`) | 35 | no_keeper_at_all | - | research zin_cat_scholarship; value +5 |
| 4 | The First Choice (`the_first_choice`) | 70 | the_keepers_sworn or the_free_words; value above 10 | - | 50 authority; calm +0.05; tooltip |
| 5 | The Kaar That Chose (`the_kaar_that_chose`) | 35 | the_first_choice | - | infrastructure (random_owned); 1000 levies; value +5 |
| 5 | The Makers' Tongue (`the_makers_tongue`) | 35 | the_first_choice | - | research zin_cat_kin; 25 authority; value +5 |
| 6 | The Masterless Court (`the_masterless_court`) | 70 | the_kaar_that_chose and the_makers_tongue; value above 20 | - | 100 authority; value +10; flag zin_shared_kaar_masterless_court |
| 8 | The Standing Hold (`the_standing_hold`) | 70 | the_order_kept and the_hoard_set_to_work; value above 40 | the_awake_realm | calm +0.05; bunker (capital); bunker (random_owned); value +10 |
| 8 | The Awake Realm (`the_awake_realm`) | 70 | the_host_awake and the_masterless_court; value above 40 | the_standing_hold | 100 authority; 15 army experience; infrastructure (random_owned); value +10 |
| 9 | The Word Unsealed (`the_word_unsealed`) | 70 | the_standing_hold or the_awake_realm; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Long Watch (`the_long_watch`) | 70 | the_word_unsealed | the_first_free_word | calm +0.1; bunker (random_owned); flag zin_shared_kaar_ending_watch; tooltip |
| 10 | The First Free Word (`the_first_free_word`) | 70 | the_word_unsealed | the_long_watch | 150 authority; flag zin_shared_kaar_ending_free; if: no-attack pact Erco; opinion Erco; if: no-attack pact Noris; opinion Noris |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `letter_of_the_order` | The Letter of the Order | army_org_factor 0.1, stability_factor 0.05 |
| `meaning_of_the_order` | The Meaning of the Order | research_speed_factor 0.1, army_attack_factor 0.05, stability_factor -0.05 |
| `order_kept` | The Order Kept | army_org_factor 0.05, army_defence_factor 0.05, stability_factor 0.05 |
| `guarded_hoard` | The Hoard Guarded | army_defence_factor 0.1, political_power_gain -0.05 |
| `spent_hoard` | The Hoard Spent | political_power_gain 0.1, trade_opinion_factor 0.05, stability_factor -0.05 |
| `hoard_at_work` | The Hoard at Work | political_power_gain 0.1, army_defence_factor 0.05, stability_factor 0.05 |
| `few_awake` | The Few Awake | army_defence_factor 0.1, army_org_factor 0.05 |
| `many_awake` | The Many Awake | recruitable_population_factor 0.15, stability_factor -0.05 |
| `host_awake` | The Host Awake | army_attack_factor 0.05, army_defence_factor 0.05, army_org_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `the_order_misread` | The Order Misread | Let the Kaar keep the gate, and send the delegation round. / Read the order aloud again and ask the Kaar to consider the clause about visitors. / Let the delegation in by the postern, and say nothing. |
| `a_thief_in_the_vault` | A Thief in the Vault | Take him out by the back door, and give him a coin for his trouble. / Question him in the vault until he has told us who sent him. / Leave him to the Kaar, and say it was a matter of the order. |
| `one_wakes_wrong` | One Wakes Wrong | Let it walk, and send two Kaar to follow at a distance. / Call it back with the third word, and re-seal it. / Ask it where it is going. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_kaar_read_the_last_order` | `zin_shared_kaar_order_open` | 50 | 180 days | add_stability = 0.05; army_experience = 5; add_to_variable = { zin_kaar_waking = 5 }; if = {
	limit = { has_idea = zin_shared_kaar_letter_of_the_order }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_kaar_meaning_of_the_order }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_kaar_order_kept }
	add_to_variable = { zin_kaar_waking = 5 }
} |
| `zin_kind_kaar_count_the_hoard` | `zin_shared_kaar_hoard_open` | 50 | 180 days | add_to_variable = { zin_kaar_waking = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_kaar_guarded_hoard }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_kaar_spent_hoard }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_kaar_hoard_at_work }
	add_to_variable = { zin_kaar_waking = 5 }
} |
| `zin_kind_kaar_wake_a_kaar` | `zin_shared_kaar_waking_open` | 50 | 180 days | add_manpower = 1000; army_experience = 10; add_to_variable = { zin_kaar_waking = 5 }; if = {
	limit = { has_idea = zin_shared_kaar_few_awake }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_kaar_many_awake }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_kaar_host_awake }
	add_to_variable = { zin_kaar_waking = 5 }
} |
| `zin_kind_kaar_answer_the_question` | `zin_shared_kaar_masterless_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_kaar_waking = 5 } |

Category `zin_kind_kaar_order` (The Last Order), shown with `zin_shared_kaar_standing`.

### Shemaar (winged lion-guardians) — `shared_shemaar`

Realms: Dwaarqaad (H, the sealed tomb plateau); Tumo (no code, Tumo, 3 states). Winged guardians of a sealed tomb on a desert plateau, who ask a riddle of every climber and keep the seal. Hostile and isolated.

**Standing value.** `zin_shemaar_pride`, the standing of the pride, counted in manes. Watches, riddles, wings and the opening raise it. It starts at 10 in the root.

**Tree as written** (`docs/design/focus_kinds_c/shared_shemaar.json`): 42 focuses, 9 spirits, 3 events, 1 opinion modifier, 4 decisions.

| Family | Opening | Fork | Event focus | Capstone |
| --- | --- | --- | --- | --- |
| 1 | The Seal on the Door | The Seal Kept Whole against The Seal Read Again | A Knock on the Door | The Tomb Secure |
| 2 | The First Riddle | Fair Riddles against Hard Riddles | A Traveller Answers | The Riddle Court |
| 3 | The Pride Gathers | The High Patrol against The Diving Pride | A Wing Torn | The Pride in the Air |
| 4 | The Door Question | Open by Degrees against Open by the Answer | The Threshold | The Tomb Open to the Pride |

| Row | Focus | Days | Needs | Excludes | Gives |
| --- | --- | ---: | --- | --- | --- |
| 0 | The Pride at the Door (`the_pride_at_the_door`) | 35 | - | - | value set 10; flag zin_shared_shemaar_at_the_door; tooltip |
| 1 | The Seal on the Door (`the_seal_on_the_door`) | 35 | the_pride_at_the_door | - | 25 authority; flag zin_shared_shemaar_seal_open; tooltip |
| 2 | The Seal Kept Whole (`the_seal_kept_whole_focus`) | 35 | the_seal_on_the_door | the_seal_read_again_focus | spirit whole_seal |
| 2 | The Seal Read Again (`the_seal_read_again_focus`) | 35 | the_seal_on_the_door | the_seal_kept_whole_focus | spirit read_seal |
| 3 | The Door-Wardens (`the_door_wardens`) | 35 | the_seal_kept_whole_focus | - | bunker (capital); value +5 |
| 3 | The Seal-Scholars (`the_seal_scholars`) | 35 | the_seal_read_again_focus | - | research zin_cat_scholarship; value +5 |
| 4 | A Knock on the Door (`a_knock_on_the_door`) | 70 | the_door_wardens or the_seal_scholars; value above 10 | - | event a_knock_on_the_door |
| 5 | The Plateau Walls (`the_plateau_walls`) | 35 | a_knock_on_the_door | - | bunker (random_owned); infrastructure (random_owned); value +5 |
| 5 | The Stone Stair (`the_stone_stair`) | 35 | a_knock_on_the_door | - | infrastructure (capital); 10 army experience; value +5 |
| 6 | The Tomb Secure (`the_tomb_secure`) | 70 | the_plateau_walls and the_stone_stair; value above 20 | - | if: swap whole_seal for tomb_secure; if: swap read_seal for tomb_secure; value +10; calm +0.05 |
| 1 | The First Riddle (`the_first_riddle`) | 35 | the_pride_at_the_door | - | 25 authority; flag zin_shared_shemaar_riddle_open; tooltip |
| 2 | Fair Riddles (`fair_riddles_focus`) | 35 | the_first_riddle | hard_riddles_focus | spirit fair_riddles |
| 2 | Hard Riddles (`hard_riddles_focus`) | 35 | the_first_riddle | fair_riddles_focus | spirit hard_riddles |
| 3 | The Riddle-Stones (`the_riddle_stones`) | 35 | fair_riddles_focus | - | research zin_cat_scholarship; value +5 |
| 3 | The Answer Ledger (`the_answer_ledger`) | 35 | hard_riddles_focus | - | 50 authority; value +5 |
| 4 | A Traveller Answers (`a_traveller_answers`) | 70 | the_riddle_stones or the_answer_ledger; value above 10 | - | event a_traveller_answers |
| 5 | The Toll of Answers (`the_toll_of_answers`) | 35 | a_traveller_answers | - | 50 authority; 100 zin_arms_equipment; value +5 |
| 5 | The Riddle Roads (`the_riddle_roads`) | 35 | a_traveller_answers | - | infrastructure (random_owned); 25 authority; value +5 |
| 6 | The Riddle Court (`the_riddle_court`) | 70 | the_toll_of_answers and the_riddle_roads; value above 20 | - | if: swap fair_riddles for riddle_court; if: swap hard_riddles for riddle_court; value +10; 50 authority |
| 1 | The Pride Gathers (`the_pride_gathers`) | 35 | the_pride_at_the_door | - | 10 army experience; flag zin_shared_shemaar_pride_open; tooltip |
| 2 | The High Patrol (`the_high_patrol_focus`) | 35 | the_pride_gathers | the_diving_pride_focus | spirit high_patrol |
| 2 | The Diving Pride (`the_diving_pride_focus`) | 35 | the_pride_gathers | the_high_patrol_focus | spirit diving_pride |
| 3 | The Wing-Posts (`the_wing_posts`) | 35 | the_high_patrol_focus | - | air_base (capital); value +5 |
| 3 | The Wing-Drill (`the_wing_drill`) | 35 | the_diving_pride_focus | - | 15 army experience; 1000 levies; value +5 |
| 4 | A Wing Torn (`a_wing_torn`) | 70 | the_wing_posts or the_wing_drill; value above 10 | - | event a_wing_torn |
| 5 | The Roost Hills (`the_roost_hills`) | 35 | a_wing_torn | - | 1500 levies; calm +0.05; value +5 |
| 5 | The Feather-Ledger (`the_feather_ledger`) | 35 | a_wing_torn | - | 50 authority; research zin_cat_skies; value +5 |
| 6 | The Pride in the Air (`the_pride_in_the_air`) | 70 | the_roost_hills and the_feather_ledger; value above 20 | - | if: swap high_patrol for pride_in_the_air; if: swap diving_pride for pride_in_the_air; value +10; 10 army experience |
| 1 | The Door Question (`the_door_question`) | 35 | the_pride_at_the_door | - | 25 authority; flag zin_shared_shemaar_opening_open; tooltip |
| 2 | Open by Degrees (`open_by_degrees`) | 35 | the_door_question | open_by_the_answer | calm +0.05; 50 authority; flag zin_shared_shemaar_by_degrees |
| 2 | Open by the Answer (`open_by_the_answer`) | 35 | the_door_question | open_by_degrees | research zin_cat_scholarship; flag zin_shared_shemaar_by_answer |
| 3 | The Keys Gathered (`the_keys_gathered`) | 35 | open_by_degrees | - | 50 authority; value +5 |
| 3 | The Great Riddle (`the_great_riddle`) | 35 | open_by_the_answer | - | research zin_cat_seals; value +5 |
| 4 | The Threshold (`the_threshold`) | 70 | the_keys_gathered or the_great_riddle; value above 10 | - | 75 authority; calm +0.05; tooltip |
| 5 | The Inner Hall Mapped (`the_inner_hall_mapped`) | 35 | the_threshold | - | research zin_cat_scholarship; 10 army experience; value +5 |
| 5 | The Guests of the Threshold (`the_guests_of_the_threshold`) | 35 | the_threshold | - | 50 authority; flag zin_shared_shemaar_threshold_guests; value +5 |
| 6 | The Tomb Open to the Pride (`the_tomb_open_to_the_pride`) | 70 | the_inner_hall_mapped and the_guests_of_the_threshold; value above 20 | - | 100 authority; value +10; flag zin_shared_shemaar_tomb_read |
| 8 | The Toll-Gate of the Pride (`the_toll_gate_of_the_pride`) | 70 | the_tomb_secure and the_riddle_court; value above 40 | the_wings_over_the_threshold | 100 authority; infrastructure (capital); bunker (capital); value +10 |
| 8 | The Wings over the Threshold (`the_wings_over_the_threshold`) | 70 | the_pride_in_the_air and the_tomb_open_to_the_pride; value above 40 | the_toll_gate_of_the_pride | 20 army experience; 75 authority; air_base (capital); value +10 |
| 9 | The Last Question Set (`the_last_question_set`) | 70 | the_toll_gate_of_the_pride or the_wings_over_the_threshold; value above 55 | - | value +10; 100 authority; calm +0.05 |
| 10 | The Seal for Ever (`the_seal_for_ever`) | 70 | the_last_question_set | the_tomb_opened | calm +0.1; bunker (random_owned); flag zin_shared_shemaar_ending_sealed; tooltip |
| 10 | The Tomb Opened (`the_tomb_opened`) | 70 | the_last_question_set | the_seal_for_ever | 150 authority; research zin_cat_seals; flag zin_shared_shemaar_ending_open; if: opinion Miaed |

| Spirit | Name | Modifiers |
| --- | --- | --- |
| `whole_seal` | The Seal Kept Whole | army_defence_factor 0.1, stability_factor 0.05 |
| `read_seal` | The Seal Read Again | research_speed_factor 0.1, stability_factor -0.05 |
| `tomb_secure` | The Tomb Secure | army_defence_factor 0.05, research_speed_factor 0.05, stability_factor 0.05 |
| `fair_riddles` | Fair Riddles | trade_opinion_factor 0.1, stability_factor 0.05 |
| `hard_riddles` | Hard Riddles | political_power_gain 0.1, trade_opinion_factor -0.05 |
| `riddle_court` | The Riddle Court | political_power_gain 0.1, trade_opinion_factor 0.05, stability_factor 0.05 |
| `high_patrol` | The High Patrol | army_speed_factor 0.05, supply_consumption_factor -0.05, army_defence_factor 0.05 |
| `diving_pride` | The Diving Pride | army_attack_factor 0.1, army_defence_factor -0.05 |
| `pride_in_the_air` | The Pride in the Air | army_attack_factor 0.05, army_defence_factor 0.05, army_speed_factor 0.05 |

| Event | Title | Options (first is the timeout default) |
| --- | --- | --- |
| `a_knock_on_the_door` | A Knock on the Door | Post a second watch, and say nothing to anybody. / Knock back, in the old pattern, and wait. / Read the seal aloud, and see what the door has to say. |
| `a_traveller_answers` | A Traveller Answers | Ask the fourth, and let the pride listen. / Change the fourth to a gentler one, and say nothing. / Send for the oldest guardian and have the whole thing begun again. |
| `a_wing_torn` | A Wing Torn | Tend the wing, and send her up again in a week. / Hold a council on the thorn-ridge and the wind. / Cut the thorns and burn the ridge. |

| Decision | Opens with | Cost | Cooldown | Effect |
| --- | --- | ---: | --- | --- |
| `zin_kind_shemaar_walk_the_seal` | `zin_shared_shemaar_seal_open` | 50 | 180 days | add_stability = 0.05; army_experience = 5; add_to_variable = { zin_shemaar_pride = 5 }; if = {
	limit = { has_idea = zin_shared_shemaar_whole_seal }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_shemaar_read_seal }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_shemaar_tomb_secure }
	add_to_variable = { zin_shemaar_pride = 5 }
} |
| `zin_kind_shemaar_set_a_riddle` | `zin_shared_shemaar_riddle_open` | 50 | 180 days | add_to_variable = { zin_shemaar_pride = 5 }; add_stability = 0.05; if = {
	limit = { has_idea = zin_shared_shemaar_fair_riddles }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_shemaar_hard_riddles }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_shemaar_riddle_court }
	add_to_variable = { zin_shemaar_pride = 5 }
} |
| `zin_kind_shemaar_take_wing` | `zin_shared_shemaar_pride_open` | 50 | 180 days | army_experience = 10; add_war_support = 0.05; add_to_variable = { zin_shemaar_pride = 5 }; if = {
	limit = { has_idea = zin_shared_shemaar_high_patrol }
	add_stability = 0.05
}; if = {
	limit = { has_idea = zin_shared_shemaar_diving_pride }
	army_experience = 10
}; if = {
	limit = { has_idea = zin_shared_shemaar_pride_in_the_air }
	add_to_variable = { zin_shemaar_pride = 5 }
} |
| `zin_kind_shemaar_ask_the_door` | `zin_shared_shemaar_opening_open` | 50 | 180 days | add_stability = 0.05; add_to_variable = { zin_shemaar_pride = 5 } |

Category `zin_kind_shemaar_door` (The Pride at the Door), shown with `zin_shared_shemaar_at_the_door`.

## Route coverage

| Required route (K94 branch) | Implemented | Status |
| --- | --- | --- |
| Selaar: Bone Moot | The Moot Ring and the eight focuses below it (columns 1 to 3) | Implemented |
| Selaar: Rut Wars | The Rut Season and the eight focuses below it (columns 5 to 7) | Implemented |
| Selaar: Herd Peace | The Herd Peace and the eight focuses below it (columns 9 to 11) | Implemented |
| Selaar: Shed-Crown | The Shed-Crown and the eight focuses below it (columns 13 to 15) | Implemented |
| Ushkaal: Brood-Mother | The Mother in the Web and the eight focuses below it (columns 1 to 3) | Implemented |
| Ushkaal: Web Roads | The First Strand and the eight focuses below it (columns 5 to 7) | Implemented |
| Ushkaal: Venom Harvest | The First Harvest and the eight focuses below it (columns 9 to 11) | Implemented |
| Ushkaal: The Spreading Web | The Web Widens and the eight focuses below it (columns 13 to 15) | Implemented |
| Rundhrem: Under-Roads | The First Tunnel and the eight focuses below it (columns 1 to 3) | Implemented |
| Rundhrem: Ore Trade | The Great Scale and the eight focuses below it (columns 5 to 7) | Implemented |
| Rundhrem: Undermining | The Sappers' Guild and the eight focuses below it (columns 9 to 11) | Implemented |
| Rundhrem: Light-Blindness | Eyes for the Dark and the eight focuses below it (columns 13 to 15) | Implemented |
| Lumwen: Hive Glow | The Lamp-Masters and the eight focuses below it (columns 1 to 3) | Implemented |
| Lumwen: Spore Bond | The First Spore and the eight focuses below it (columns 5 to 7) | Implemented |
| Lumwen: Light for Ferrymen | The First Lantern and the eight focuses below it (columns 9 to 11) | Implemented |
| Lumwen: Swarm-Night | The Swarm Calendar and the eight focuses below it (columns 13 to 15) | Implemented |
| Tzurkan: Maze-Builders | The Builders' Yard and the eight focuses below it (columns 1 to 3) | Implemented |
| Tzurkan: Horn Court | The Horn Hall and the eight focuses below it (columns 5 to 7) | Implemented |
| Tzurkan: Toll of the Lost | The Lost Are Counted and the eight focuses below it (columns 9 to 11) | Implemented |
| Tzurkan: Open the Gates | The Gate Stones and the eight focuses below it (columns 13 to 15) | Implemented |
| Esiroth: Herd-Kin | The Kin Herds and the eight focuses below it (columns 1 to 3) | Implemented |
| Esiroth: Steppe Speed | The Swift Herd and the eight focuses below it (columns 5 to 7) | Implemented |
| Esiroth: Hired Spears | The Hiring Fires and the eight focuses below it (columns 9 to 11) | Implemented |
| Esiroth: Grazing Wars | The Spring Grazing and the eight focuses below it (columns 13 to 15) | Implemented |
| Dunorar: Eye of the Forge | The One Eye and the eight focuses below it (columns 1 to 3) | Implemented |
| Dunorar: Giant Steel | The First Pour and the eight focuses below it (columns 5 to 7) | Implemented |
| Dunorar: Commissions | The Commission Hall and the eight focuses below it (columns 9 to 11) | Implemented |
| Dunorar: Lava Pact | The Hot Spring Below and the eight focuses below it (columns 13 to 15) | Implemented |
| Chorwyn: The Revel | The First Revel and the eight focuses below it (columns 1 to 3) | Implemented |
| Chorwyn: Wine Raids | The Vintage Raids and the eight focuses below it (columns 5 to 7) | Implemented |
| Chorwyn: Pipe-Song | The First Pipe and the eight focuses below it (columns 9 to 11) | Implemented |
| Chorwyn: Wild Sanctuaries | The Marked Groves and the eight focuses below it (columns 13 to 15) | Implemented |
| Ulvkarn: Moon-Bond | The Moon Lodges and the eight focuses below it (columns 1 to 3) | Implemented |
| Ulvkarn: The Curse Spreads | The Bite-Rite and the eight focuses below it (columns 5 to 7) | Implemented |
| Ulvkarn: Silver Fear | The Silver Scare and the eight focuses below it (columns 9 to 11) | Implemented |
| Ulvkarn: Lift the Curse | The Old Cure Rumour and the eight focuses below it (columns 13 to 15) | Implemented |
| Rudthel: Night Court | The Court of Candles and the eight focuses below it (columns 1 to 3) | Implemented |
| Rudthel: Blood-Thralls | The Pledged Households and the eight focuses below it (columns 5 to 7) | Implemented |
| Rudthel: Masks among Men | The First Mask and the eight focuses below it (columns 9 to 11) | Implemented |
| Rudthel: Ancient Houses | The Old Names and the eight focuses below it (columns 13 to 15) | Implemented |
| Tzorrin: Mothers' Gaze | The Mothers' Eyes and the eight focuses below it (columns 1 to 3) | Implemented |
| Tzorrin: Statue Gardens | The First Garden and the eight focuses below it (columns 5 to 7) | Implemented |
| Tzorrin: Veils | The First Veil and the eight focuses below it (columns 9 to 11) | Implemented |
| Tzorrin: Memory of the Low Country | The Mothers' Roll and the eight focuses below it (columns 13 to 15) | Implemented |
| Kaar: Last Order | The Last Word Spoken and the eight focuses below it (columns 1 to 3) | Implemented |
| Kaar: Gold-Hoards | The First Hoard and the eight focuses below it (columns 5 to 7) | Implemented |
| Kaar: Waking the Kaar | The Sleeping Ranks and the eight focuses below it (columns 9 to 11) | Implemented |
| Kaar: Masterless | The Question Asked and the eight focuses below it (columns 13 to 15) | Implemented |
| Shemaar: Sealed Tomb | The Seal on the Door and the eight focuses below it (columns 1 to 3) | Implemented |
| Shemaar: Riddle-Toll | The First Riddle and the eight focuses below it (columns 5 to 7) | Implemented |
| Shemaar: Pride Wings | The Pride Gathers and the eight focuses below it (columns 9 to 11) | Implemented |
| Shemaar: The Opening | The Door Question and the eight focuses below it (columns 13 to 15) | Implemented |

## Simplifications, omissions and blockers

- **No claims or wars are written for the hostile kinds.** K94 lets an H realm make war only for its claimed states; the claims belong to the map and politics step (realm seats are still being placed by M11), so the trees give no `claims_on` or `wargoal`, and the texts promise none. The ambitions of row 8 are about defence, trade and standing; the skill's expansion branch is replaced by them, for single-state realms, and this is recorded as a simplification.
- **One grid for all thirteen.** The trees share one 42-position skeleton; the audit calls this a template clone. What differs is the kind: branch families, fork choices, spirits, events, decisions, endings and realm lines. Re-topologising each tree (and each realm) is a rewrite, planned in [docs/plans/kinds_c/improvement_plan.md](../../../plans/kinds_c/improvement_plan.md).
- **Forks re-merge** at the next row of their route (the capstone needs both sides of the fork family). The fork shows afterwards through its spirit, the capstone swap, the decision of the family and the ending flags; deeper divergence is in the plan.
- **The standing value has no cap and no decay.** It rises through focuses, events and decisions and falls only through event options (one to three per tree) and one decision (the Ulvkarn cure). Decay would need `on_daily_<TAG>` actions per realm, and the realm tags are not final; a spend-and-band design is in the plan.
- **Decisions are data of this lane**, not of the decisions lane: four per kind (five for Selaar), under the economy rules above; no scripted GUI, no scripted localisation, no achievement hooks.
- **Hooks nobody reads yet.** The ending flags (`zin_shared_<kind>_ending_*`) and some route flags are set for the hosted decisions (K92), the AI lane and the achievements to read; none is read inside this lane.
- **Not here:** the hosted decisions, events and units of Esiroth, Dunorar, Ulvkarn, Rudthel and the Kaar (the hosting realms, K92), and the home bonus and attrition `zin_hab_*` (units and map lane).
- **Motifs.** The kinds are drawn from the K91 and K90 lists; a few motifs are heavy in player text (silver and the full moon for the Ulvkarn, riddles for the Shemaar, one eye for the Dunorar, mazes and horns for the Tzurkan). They belong to the kinds and are listed for the judgement of the owner; the only borrowed phrase found was removed.
- **The probability audit of the AI weights** was started (`hoi4.probability_inspect` reads the trees on 1.19.4.1: 42 candidates per tree, `partial` until the scenario inputs are declared) but no scenario set is declared; weights are authored in bands and use only `at_war`, `is_subject` and flags.
- **Icons are catalogue keys** under the asset checks (at most 2 uses per tree, none shared with a prerequisite, the game cap of 40 per icon where it still holds, none of the secret-hint or misleading keys) until the art lane accepts a plate per focus; the handoff lists a painted subject for each of the 546 focuses. No catalogue key was added and no art generated. The icon pool is a shared resource: several keys have no headroom left once the three kind lanes are in.
- **Not tested in game.** Compile, layout inspector, script validator, text scan, a full private build (asset checks included) and unit tests only.

## Names coined

All kind and realm names are those of K94 and roster.json. The trees coin only common nouns and titles in the voice of each kind (tines, strands, depth, glow, turnings, mares, heat, cups, bond, veil, gaze, waking, manes; the Moot Ring, the Horn Hall, the Night Court, the Banked Fire, the Still Hour, the Standing Ranks, the Pride at the Door). None is a proper noun that another work uses, and none was found in `docs/design/world_names.json` or the vault by the text scan.

## Audit of 9 November 2026 and what it changed

The `hoi4-focus-tree-auditor` read all thirteen trees, their decisions and the module (read-only). Its blockers and majors, and what was done:

| Finding | Disposition |
| --- | --- |
| Decisions that grant manpower, equipment, authority, buildings or war support every 60 to 90 days at a cost below the grant (farms) | Fixed for all 53: cost at least 50, cooldown at least 180 days, no authority granted, manpower at most 1,000, equipment at most 50, buildings queued |
| Standing gates show no tooltip on the focus | Fixed: the module wraps every gate in a `custom_trigger_tooltip` with a text in the voice of the kind |
| Gates that the cheapest route cannot meet (found by the check of this lane: `above N` compiles to a strict `>`) | Fixed: each route follow-up gives 5 and each capstone 10, and gates the route cannot meet were lowered; a test proves every gate reachable |
| Standing value unbounded, no way down | Not fixed; accepted and planned (band and spend, decay) |
| Ending flags and some route flags never read | Not fixed; they are hooks for the hosted decisions, the AI lane and achievements (planned) |
| Forks re-merge, one grid for all thirteen trees | Not fixed; accepted and planned. Decisions now read the fork spirit and the capstone spirit of their family |
| Texts promise territory that no effect gives | Fixed: the texts no longer promise territory (the claims belong to the map step) |
| Hosted decisions and units (K92) and `zin_hab_*` absent | Other lanes; recorded in the plan |
| No spec, route coverage table or per-tree documentation | Fixed: this file, the integration note and the icon handoff |
| Realm list: Hardfich and Tumo | Served without content of their own; for the owner (see the plan) |
| Motifs heavy in player text; a borrowed phrase ("good Common speech") | The phrase was replaced; the motifs are for the owner |
| Misleading icons (gala_sun, great_warship, troll_club, orc_axe, elven_council, griffin_rider, dragon_wing, shipwreck, sea_charts) | Fixed: none is used |
| Ushkaal `the_buyer_by_night` committal default; "newly" in two descriptions; spirit and focus names that coincide; "The Swarm Drill" twice | Fixed |
| Selaar has five decisions | Kept: the second rut deed (hunting raiders) is the only decision of the fork-free half of its family |

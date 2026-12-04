# Noris Focus Tree

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026; reworked 4 December 2026 by the rework plan (`docs/plans/noris_rework/plan.md`, approved by the lead under owner answer 286) and its restructure (`docs/plans/noris_rework/restructure_addendum.md`, under owner answers 316, 323 and 401). **Priority:** 4. **Phase:** 4.

## Purpose

The major focus tree for **Noris**, the well-lords of the East Lands (tree id `noris`, focus ids `zin_noris_<key>`, data file `docs/design/focus/noris.json`). Noris is the Hall of Running Water at Ushqaar and its seven tribes, bound by the Oath of the Wells: water belongs to no man. On the first day it is at war with Stabilo and Drak over the Seven Wells; it rides five caravan roads against Stabilo's houses; it leads the Eighth Well with Naamis, who has just left it; and at the end of the age it must answer the King of the East: ride for him, shield the East against him, or make the East one realm under Ushqaar. The eastern kings mechanic ([../../04_mechanics/eastern_kings.md](../../04_mechanics/eastern_kings.md)) supplies the roads, the lean and the Question.

The tree has 248 focuses: a trunk of 8, thirteen Fourth Age routes and a Fifth Age band of 40 behind `allow_branch`. The Fourth Age alone holds 208 (owner answer 323: at least 200 for a major). 10 focuses of the Fourth Age and band wait for Rakhud, Shaarud and Stravio (`tools/content/data/noris_places.json`) and compile in when roster v2 gives them tags; until then the game holds 238, 201 of them in the Fourth Age. The canvas is 110 columns by 19 rows; the Fourth Age runs to row 18 and the band lies below it.

## Lore basis

**Established** (vault): Noris is an eastern great power whose realm includes the Noris desert; it leads the Eighth Well with Naamis and its rival is Stabilo; Noris camel warriors are a tradition of men; the South Lands are the great desert of the East Lands; the Hidden Council builds ties in eastern courts; Afrit is proclaimed King of the East while states of the East still resist him.

**Proposed** (the rework plan, sections 2 to 4): the seat Ushqaar and the Hall of Running Water; the Well-Keeper and the seven tribes with their channels; the Oath of the Wells and the Gourd-Bearers; the War of the Seven Wells over the Saab-Biir; the Under-Channels and the siege of 2A 1188; the basin's strange neighbours; the Thunder Salt of the Fifth Age. Every focus, spirit, event and number here is proposed.

**Secrecy.** Before `zin_afrit_revealed` no text names Afrit or the Hidden Council; the King of the East is "the Deliverer". Before `zin_einar_named` no text names Einar. Which eastern courts kneel is open in the vault: the tree offers every answer and states none as history.

## Design

### The peaceful start and the first-day war

On 1 Thaw 4A 1748 Noris is already at war with Stabilo and Drak over the Seven Wells (`zin_first_wars_end_seven_wells` ends it). The trunk and R1 play that war; no other focus before the Question of the East creates a war goal, a claim or a war except through story flags and the mechanic's gates. By the Axe needs the war still burning.

### The Gourd and the Lance (balance of power)

`zin_gourd_and_lance` in the category `zin_noris_cat_gourd`, opened by the root at 0.2. The Gourd-Bearers (left) keep the oath and fill the gourd only for a just war; the riders (right) press for the roads and the wells. Focuses push it by 0.1, 0.15 or 0.2; decisions by 0.05.

| Range | Side | Value | Modifiers |
| --- | --- | --- | --- |
| The Gourd Withheld (`zin_gourd_withheld`) | left | -1 to -0.6 | justify_war_goal_time 0.5, stability_factor 0.05, war_support_factor -0.1 |
| The Bearers' Word (`zin_gourd_bearers_word`) | left | -0.6 to -0.2 | stability_factor 0.05, war_support_factor -0.05 |
| The Gourd Filled (`zin_gourd_filled`) | centre | -0.2 to 0.2 | stability_factor 0.02, war_support_factor 0.02 |
| The Riders' Roads (`zin_gourd_riders_roads`) | right | 0.2 to 0.6 | justify_war_goal_time -0.15, war_support_factor 0.05 |
| The Lance Unsheathed (`zin_gourd_unsheathed`) | right | 0.6 to 1 | justify_war_goal_time -0.3, war_support_factor 0.1, stability_factor -0.05 |

- **The Gourd Withheld:** the Bearers rule the wells (event 1): every road loses 10 influence, or the hall pays 50 to call them back toward the centre.
- **The Lance Unsheathed:** the tribes quarrel (event 2): pay 75 to settle it (accord +5), or the accord falls by 1 a month while the quarrel runs.
- **A war without the gourd** (`on_declare_war`): unless Fill the Gourd was taken in the last year, No Lid Unanswered makes the war just (the enemy holds a lidded well), or the Keeper's Seal rules, the accord falls by 15 and stability by 0.05 (event 3).

### The Oath of the Wells

The Oath of the Wells (`zin_noris_wells_survey`) writes down every well of the East: the states with dug wells (`zin_east_wells`) and the road states, marked `zin_well_open`, `zin_well_lidded` or `zin_well_dry`. The Saab-Biir (`zin_noris_saab_biir`) are the border states of the war; those Stabilo and Drak hold carry bronze lids from the first day. An open well gives local supplies +0.2; a lidded well −0.3. Each month Noris opens every lidded well it controls (its own and the Saab-Biir) and the accord rises by 3 for each. A lid Noris sets on its own well breaks the oath (event 4): the accord falls by 40, the Gourd jumps, and for 365 days no well is opened by the monthly tick. After No Lid Unanswered every lid any court sets in the East is claimed.

### The Under-Channels

Cut the Channel lays **Thirst** on an enemy-held state beside our lines for 120 days (local_supplies_for_controller -0.5, attrition_for_controller 0.3, local_org_regain -0.5, army_speed_factor_for_controller -0.1) and dries its well. Guarded channels (local_supplies 0.1, local_intel_to_enemies -0.5) cannot thirst. The Thirst of Forts halves the cost and reaches two states from our lines; the Channel Maps refill our dried wells in the month we hold them.

### Clan accord

`zin_noris_clan_accord` (0–100, start 45) measures how willingly the seven tribes ride for Ushqaar; the dynamic modifier `zin_noris_clans` turns it into stability and conscription (−0.10 to +0.10 and −0.05 to +0.05). Its monthly drift is `zin_noris_monthly` (+0.2 under the Tent Moot, −0.1 under the Keeper's Seal). At 20 or below Unrest in the Tents (`zin_noris.20`) may fire; at 80 the first time, The Clans Ride as One (`zin_noris.21`).

### The Fifth Age band

`zin_noris_fifth_age_open` opens with `zin_pp_fifth_age`, any of the three dark endings, or from 1 March 1760. Each band root carries it as its only `allow_branch` condition and repeats it in `available`; the monthly tick marks the layout dirty once in the month it opens (`zin_noris_band_refresh`, registered in `tools/content/data/focus_registry_major_c.json`).

### Layout

| Group | Focuses | Span |
| --- | ---: | --- |
| The trunk | 8 | x 13–103, y 0–2 |
| R1. The War of the Seven Wells | 16 | x 82–92, y 2–8 |
| R2. The Hall of Running Water | 17 | x 0–8, y 1–7 |
| R3. The Seven Tribes | 10 | x 101–109, y 2–5 |
| R4. The Caravan Roads | 16 | x 92–100, y 3–9 |
| R5. The Oath of the Wells | 14 | x 27–36, y 2–7 |
| R6. The Under-Channels | 13 | x 38–46, y 2–6 |
| R7. The Strange Neighbours | 16 | x 48–62, y 2–6 |
| R8. The Oases of the South | 12 | x 63–73, y 2–6 |
| R9. The Eighth Well | 16 | x 9–19, y 3–11 |
| R10. The Riders | 15 | x 73–83, y 3–10 |
| R11. Temples and Gold | 12 | x 21–25, y 3–9 |
| R12. The Question of the East | 33 | x 82–109, y 11–18 |
| R13. Wars of the Roads | 10 | x 71–77, y 11–15 |
| Fifth Age: the Age after the Lamp | 10 | x 32–49, y 10–13 |
| Fifth Age I: the Lamp's Heirs | 10 | x 39–49, y 11–15 |
| Fifth Age II: One King in the East | 6 | x 51–55, y 11–15 |
| Fifth Age III: the Client's Road | 5 | x 57–61, y 11–14 |
| Fifth Age IV: the Lamp's Eastern War | 3 | x 63–63, y 11–13 |
| Fifth Age: the Thunder Salt | 6 | x 65–67, y 11–14 |

### Notation used in the tables

- **Prerequisites:** `a + b` means a and b; `a / b` means a or b.
- **Effects:** **Accord ±n** = `call zin_noris_add_accord(n)`; **Inf ±n road** = `call zin_east_add_road_influence(road, n)`; **Lean ±n on X** = `for_country X: call zin_east_add_lean(n)`; **Rivalry ±n** = `call zin_east_add_rivalry(n)`; **Footholds ±n** = `call zin_afrit_add_footholds(n)`; **Gourd / Lance / Centre small, large or jump** = a push of the Gourd and the Lance; **event .n** = `zin_noris.n`. Tooltips are left out of the tables.
- **AI** is `ai.base` and its modifiers; "hist" is the historical path (`zin_rule_historical_path` HISTORICAL).

### The trunk

Every play meets the first day: a war over water, a hall that answers to seven tribes, an oath it cannot break, and roads, a league, riders and temple gold already moving. The Hall of Running Water opens the Gourd and the Lance; the War of the Seven Wells, the Oath of the Wells and the Gathering at the Seven Wells follow; the Salt Road, the Eighth Well, Riders of the Sand and Temples and Gold open the routes.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `desert_throne` | The Hall of Running Water | — | – | 16,0 | 35 | call zin_gourd_open; event .1; Accord +5 | 100 |
| `the_war_of_the_seven_wells` | The War of the Seven Wells | — (available: desert_throne) | – | 87,0 | 14 | event .2; flag zin_noris_open_strike_caravans | 100 |
| `wells_of_the_south` | The Oath of the Wells | — (available: desert_throne) | – | 56,0 | 35 | flag zin_east_wells_unlocked; call zin_noris_wells_survey; flag zin_noris_open_break_lid; flag zin_noris_open_open_well | 80 |
| `gathering_of_the_clans` | The Gathering at the Seven Wells | desert_throne | – | 27,1 | 35 | event .3; flag zin_noris_open_tent_moot | 80 |
| `salt_road` | The Salt Road | gathering_of_the_clans | – | 28,2 | 35 | Inf +10 salt; event .4 | 60 |
| `noris_treaty` | The Eighth Well | the_war_of_the_seven_wells (available: wells_of_the_south) | – | 78,1 | 35 | flag zin_east_courts_noris; Lean +10 on Naamis; event .5 | 60 |
| `riders_of_the_sand` | Riders of the Sand | the_war_of_the_seven_wells | – | 90,1 | 35 | flag zin_noris_open_camels; call zin_noris_honour_tumo_now | 60 |
| `temples_and_gold` | Temples and Gold | noris_treaty (available: wells_of_the_south) | – | 74,2 | 35 | event .113 | 40 |

### R1. The War of the Seven Wells

The first-day war with Stabilo and Drak over the Saab-Biir, the border wells Stabilo lidded with bronze. Raids, the thirst siege and Drak's separate peace lead to the turn: **The Treaty on the Wells** (the wells opened by treaty, Stabilo pays the water-money for a year, and the mission The Treaty Kept binds the Gold Road for five years) or **By the Axe** (a war goal on every Saab-Biir state Stabilo holds; the Saab-Biir taken and cored; Drak brought low). By the Axe needs the war still burning and is never the historical choice.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `strike_the_caravans` | Strike the Caravans | the_war_of_the_seven_wells | – | 94,1 | 35 | Lance small; flag zin_noris_open_desert_raids | 50; ×2 at war with Stabilo |
| `mostoks_scales` | Mostok's Scales | the_war_of_the_seven_wells | – | 96,1 | 35 | event_for Mostok .6 | 50 |
| `drak_separate_peace` | A Word to Drak | mostoks_scales | – | 96,2 | 35 | event_for Drak .7 | 40; ×0 not (at war with Drak) |
| `the_thirst_siege` | The Siege by Thirst | strike_the_caravans | – | 94,2 | 35 | flag zin_noris_open_cut_channel; event .8 | 40 |
| `rakhuds_guides` | Rakhud's Guides | mostoks_scales | – | 98,2 | 35 | event_for realm:rakhud .9 Waits for realm:rakhud. | 50 |
| `shaaruds_melt` | The Melt of the Sheds | drak_separate_peace | – | 96,3 | 35 | event_for realm:shaarud .10 Waits for realm:shaarud. | 30 |
| `the_bronze_lids` | The Bronze Lids | the_thirst_siege or drak_separate_peace | – | 98,3 | 35 | call zin_noris_saab_biir_claims; Lance small | 60 |
| `the_treaty_on_the_wells` | The Treaty on the Wells | the_bronze_lids | by_the_axe | 96,4 | 35 | event_for Stabilo .11; Gourd small | 60; +200 hist |
| `by_the_axe` | By the Axe, Not by Contract | the_bronze_lids | the_treaty_on_the_wells | 100,4 | 35 | Avail: at war with Stabilo. call zin_noris_axe_wargoals; Lance large | 20; ×0 hist; ×2 check zin_gourd_lance |
| `the_wells_opened` | The Wells Opened | the_treaty_on_the_wells | – | 95,5 | 35 | call zin_noris_open_saab_biir; flag zin_noris_open_treaty_kept | 60 |
| `water_money` | The Water-Money | the_treaty_on_the_wells | – | 97,5 | 35 | event_for Stabilo .12 | 50 |
| `the_well_road_charter` | The Well Road's Charter | the_wells_opened or water_money | – | 96,6 | 35 | Inf +20 salt; Rivalry -10; event .13 | 50 |
| `the_saab_biir_taken` | The Saab-Biir Taken | by_the_axe | – | 99,5 | 35 | Avail: check zin_noris_holds_saab_biir. call zin_noris_saab_biir_cores; call zin_noris_open_saab_biir | 80 |
| `drak_brought_low` | Drak Brought Low | by_the_axe | – | 101,5 | 35 | Avail: exists Drak. wargoal puppet_wargoal_focus on Drak; Lance small | 30; ×0 hist |
| `the_spoils_of_bronze` | The Spoils of Bronze | the_saab_biir_taken or drak_brought_low | – | 100,6 | 35 | equipment zin_arms_equipment 1000; event .14 | 40 |
| `the_peace_of_the_seven_wells` | The Peace of the Seven Wells | the_well_road_charter or the_spoils_of_bronze | – | 98,7 | 70 | event .15; call zin_noris_seven_wells_peace | 60 |

### R2. The Hall of Running Water

The Well-Keeper's court and the Gourd-Bearers. The turn is **The Keeper's Seal** or **The Tent Moot**; the advisors take their seats (Khadiq the treasurer, Melud the elder, Alodar Kersi the caravan broker, Nurqas the star-reader); the Well-Keepers' Ear is founded (an intelligence agency). The Bearers' Book halves the accord Fill the Gourd costs.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_seven_keepers` | The Seven Keepers | desert_throne | – | 5,1 | 35 | event .16 | 60 |
| `the_gourd_bearers` | The Gourd-Bearers | the_seven_keepers | – | 4,2 | 35 | flag zin_noris_open_fill_gourd; flag zin_noris_open_bearers_ride; Gourd small | 60 |
| `the_bearers_book` | The Bearers' Book | the_gourd_bearers | – | 0,3 | 35 | flag zin_noris_bearers_book; Gourd small | 30 |
| `bride_from_the_tents` | A Bride from the Tents | the_seven_keepers | – | 6,2 | 35 | event .17 | 40 |
| `the_well_keepers_seal` | The Keeper's Seal | the_gourd_bearers | tent_moot | 2,3 | 70 | flag zin_noris_rule_seal; add_spirit keepers_seal_spirit; flag zin_noris_open_decree_levies; Lance small | 30; ×2 check zin_gourd_lance |
| `tent_moot` | The Tent Moot | the_gourd_bearers | the_well_keepers_seal | 6,3 | 70 | flag zin_noris_rule_moot; add_spirit tent_moot_spirit; flag zin_noris_open_moot_vote; Gourd small | 50; +100 hist |
| `the_keepers_decree` | The Keeper's Decree | the_well_keepers_seal | – | 1,4 | 35 | event .18 | 40 |
| `the_indigo_court` | The Indigo Court | the_well_keepers_seal | – | 3,4 | 35 | call zin_noris_seat_khadiq; flag zin_noris_open_indigo_audit | 40 |
| `the_moot_of_seven` | The Moot of Seven | tent_moot | – | 5,4 | 35 | event .19 | 50 |
| `the_gourd_council` | The Gourd Council | tent_moot | – | 7,4 | 35 | call zin_noris_seat_melud; flag zin_noris_open_gourd_council | 40 |
| `the_lie_goes_north` | A Lie Goes North | one_crown_many_tents | – | 1,6 | 70 | call zin_noris_found_ear | 40 |
| `the_caravan_broker` | The Caravan Broker | one_crown_many_tents | – | 3,6 | 35 | call zin_noris_seat_alodar; Inf +5 salt | 40 |
| `one_crown_many_tents` | One Gourd, Seven Tribes | the_keepers_decree or the_indigo_court or the_moot_of_seven or the_gourd_council | – | 4,5 | 35 | flag zin_noris_open_muster; event .23 | 50 |
| `council_of_the_sands` | The Council of the Sands | one_crown_many_tents | – | 5,6 | 35 | flag zin_noris_open_taqqal; Lean +15 on Mostok | 50 |
| `the_succession_of_the_wells` | The Succession of the Wells | one_crown_many_tents | – | 7,6 | 35 | event .110 | 30 |
| `the_bearers_refusal` | The Bearers' Refusal | the_gourd_bearers | – | 8,3 | 35 | event .111 | 30 |
| `the_hall_without_walls` | The Hall Without Walls | the_succession_of_the_wells | – | 7,7 | 70 | event .22; Centre large | 40 |

### R3. The Seven Tribes

Each tribe keeps a channel and a grievance: Ushqaar, Qadim, Saab-Raah, Tuuliq, Khazzaan, Biir-Nahal and Dhuraq. Each is heard (a concrete grant) or overruled; the route ends in the seven channels sworn as one or the tribes' levies under the Seal, and the tribes' host rides as one.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `tribe_ushqaar` | The Tribe of Ushqaar | gathering_of_the_clans | – | 32,2 | 35 | event_for ROOT .30 | 30 |
| `tribe_qadim` | The Tribe of Qadim | gathering_of_the_clans | – | 34,2 | 35 | event_for ROOT .31 | 30 |
| `tribe_saabraah` | The Tribe of Saab-Raah | gathering_of_the_clans | – | 36,2 | 35 | event_for ROOT .32 | 30 |
| `tribe_tuuliq` | The Tribe of Tuuliq | gathering_of_the_clans | – | 38,2 | 35 | event_for ROOT .33 | 30 |
| `tribe_khazzaan` | The Tribe of Khazzaan | tribe_ushqaar | – | 32,3 | 35 | event_for ROOT .34 | 30 |
| `tribe_biirnahal` | The Tribe of Biir-Nahal | tribe_qadim | – | 34,3 | 35 | event_for ROOT .35 | 30 |
| `tribe_dhuraq` | The Tribe of Dhuraq | tribe_saabraah | – | 36,3 | 35 | event_for ROOT .36 | 30 |
| `the_seven_channels_sworn` | The Seven Channels Sworn | tribe_khazzaan or tribe_biirnahal or tribe_dhuraq or tribe_tuuliq | – | 38,4 | 70 | Avail: zin_noris_tribes_heard > 4. event .24 | 40 |
| `never_an_eighth_tribe` | Never an Eighth Tribe | the_seven_channels_sworn | – | 36,5 | 35 | event_for realm:shaarud .26 Waits for realm:shaarud. | 30 |
| `the_tribes_ride_as_one` | The Tribes Ride as One | the_seven_channels_sworn | – | 38,5 | 35 | event .25 | 40 |

### R4. The Caravan Roads

The five roads and the rivalry with Stabilo. The Master of Caravans, the caravanserais and the Great Caravan lead to the turn: **Offer the Road-Oath** or **The Toll War**; the end is Ushqaar, Queen of Roads.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `master_of_caravans` | The Master of Caravans | salt_road | – | 26,3 | 35 | flag zin_noris_open_great_caravan; zin_east_caravan_bonus add 0.25 | 50 |
| `claim_the_rift_road` | Claim the Rift Road | salt_road | – | 30,3 | 35 | Inf +15 rift; Lean +10 on Delbiz; event .40 | 40; ×2 zin_noris_rift_holder |
| `down_the_lake_road` | Down the Lake Road | claim_the_rift_road | – | 29,4 | 35 | event_for Ostoroth .41 | 40 |
| `harbours_of_naamis` | The Harbours of Naamis | master_of_caravans | – | 25,4 | 35 | Inf +10 salt; Lean +15 on Naamis; call zin_noris_naamis_harbour_access | 40 |
| `the_sand_road` | The Sand Road | master_of_caravans | – | 27,4 | 35 | Inf +15 sand; flag zin_noris_open_caravan_escort | 40 |
| `the_road_lords` | The Road Lords | harbours_of_naamis or the_sand_road | – | 26,5 | 35 | flag zin_noris_road_lords; event .42 | 40 |
| `undercut_the_gold_road` | Undercut the Gold Road | down_the_lake_road | – | 29,5 | 35 | Inf +10 gold; Rivalry +5; flag zin_noris_open_undercut | 8; ×0.5 hist |
| `masters_of_the_charters` | Masters of the Charters | the_road_lords or undercut_the_gold_road | – | 28,6 | 70 | flag zin_noris_charter_masters; zin_east_caravan_bonus add 0.5; event .43 | 40 |
| `offer_the_road_oath` | Offer the Road-Oath | masters_of_the_charters | the_toll_war | 26,7 | 35 | flag zin_noris_open_road_oath; Gourd small | 40; +60 hist |
| `the_toll_war` | The Toll War | masters_of_the_charters | offer_the_road_oath | 28,7 | 35 | flag zin_noris_open_toll_war; Lance small; Rivalry +10 | 20; ×0 hist |
| `ushqaar_queen_of_roads` | Ushqaar, Queen of Roads | offer_the_road_oath or the_toll_war | – | 27,8 | 70 | add_spirit queen_of_roads; event .44 | 50 |
| `the_caravanserais` | The Caravanserais | the_road_lords | – | 26,6 | 35 | call zin_noris_build_caravanserais; flag zin_noris_open_dig_road_wells | 30 |
| `the_pilgrims_ports` | The Pilgrims' Ports | claim_the_rift_road | – | 31,4 | 35 | event .45 | 30 |
| `the_great_caravan` | The Great Caravan | masters_of_the_charters | – | 30,7 | 70 | event .46 | 30 |
| `the_road_wardens` | The Road Wardens | the_great_caravan | – | 30,8 | 35 | call zin_noris_road_wardens; Gourd small | 30 |
| `the_road_moot` | The Moot of the Roads | ushqaar_queen_of_roads or the_road_wardens | – | 29,9 | 70 | call zin_noris_road_moot | 30 |

### R5. The Oath of the Wells

Water belongs to no man. The well register, the wells of the basin opened, and the turn: **Carry the Oath East** (the water-judges ride; every lid in the East is a cause) or **Keep the Oath at Home**; the end is No Man Owns the Water and the Eighth Well's faction goal.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_well_register` | The Register of Wells | wells_of_the_south | – | 46,1 | 35 | event .47; call zin_noris_wells_survey | 50 |
| `carry_the_oath_east` | Carry the Oath East | the_well_register | keep_the_oath_at_home | 43,2 | 35 | flag zin_noris_oath_carried; flag zin_noris_open_water_judges; Lance small | 30; ×0.5 hist |
| `keep_the_oath_at_home` | Keep the Oath at Home | the_well_register | carry_the_oath_east | 46,2 | 35 | flag zin_noris_oath_home; Accord +10; event .48 | 40; +40 hist |
| `the_water_judges` | The Water-Judges | carry_the_oath_east | – | 44,3 | 35 | call zin_noris_treaty_lean(value 10); event .49 | 40 |
| `no_lid_unanswered` | No Lid Unanswered | carry_the_oath_east | – | 42,3 | 35 | flag zin_noris_lids_just; call zin_noris_lid_claims | 40 |
| `the_wells_of_the_basin` | The Wells of the Basin | keep_the_oath_at_home | – | 46,3 | 35 | call zin_noris_open_own_wells; Accord +5 | 40 |
| `the_poisoned_well` | The Poisoned Well | the_wells_of_the_basin or the_water_judges | – | 44,4 | 35 | event .50 | 30 |
| `the_oath_sworn_again` | The Oath Sworn Again | the_poisoned_well | – | 44,5 | 35 | Accord +10; Gourd small; event .51 | 40 |
| `ostoroths_surveyors` | Ostoroth's Surveyors | the_well_register | – | 48,2 | 35 | event_for Ostoroth .52 | 30 |
| `the_bitterwells` | The Bitterwells | ostoroths_surveyors | – | 48,3 | 35 | Avail: exists Yaalkhoor. event_for Yaalkhoor .53 | 30 |
| `the_dry_years` | The Dry Years | the_wells_of_the_basin | – | 46,4 | 35 | call zin_noris_seat_nurqas; flag zin_noris_open_fill_cisterns | 30 |
| `the_gourd_and_the_well` | The Gourd and the Well | the_oath_sworn_again | – | 44,6 | 35 | Gourd large; event .54 | 30 |
| `the_red_well` | The Red Well | the_bitterwells | – | 48,4 | 35 | guarantee realm:rakhud; event_for realm:rakhud .55 Waits for realm:rakhud. | 40 |
| `no_man_owns_the_water` | No Man Owns the Water | the_gourd_and_the_well | – | 44,7 | 70 | call zin_noris_league_goal_wells; event .56 | 40 |

### R6. The Under-Channels

The channels under the basin, older than any wall: guarded, mapped, cut under an enemy fort (Thirst) and mended. The Shaft-Wardens guard them for two years; the Cisterns of the March keep the Saab-Biir watered; the saltpetre seams are the Thunder Salt's first step.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_under_channels` | The Under-Channels | wells_of_the_south | – | 55,1 | 35 | flag zin_noris_open_guard_channels; flag zin_noris_open_mend_channel; flag zin_noris_open_cut_channel | 50 |
| `the_channel_diggers` | The Channel-Diggers | the_under_channels | – | 53,2 | 35 | flag zin_noris_open_map_channels; event .57 | 40 |
| `the_lids_of_old` | The Lids of Old | the_under_channels | – | 57,2 | 35 | event_for Ostoroth .58 | 30 |
| `sappers_in_the_shafts` | Sappers in the Shafts | the_channel_diggers | – | 51,3 | 35 | call zin_noris_guard_all_channels; event .59 | 40 |
| `the_thirst_of_forts` | The Thirst of Forts | the_channel_diggers | – | 55,3 | 35 | flag zin_noris_thirst_cheap | 30 |
| `the_channel_tithe` | The Channel Tithe | sappers_in_the_shafts | – | 50,4 | 35 | call zin_noris_channel_tithe; Accord +3 | 30 |
| `the_saltpetre_seams` | The Saltpetre Seams | the_thirst_of_forts | – | 54,4 | 35 | flag zin_noris_saltpetre_found; event .60 | 30 |
| `the_channel_maps` | The Channel Maps | the_channel_tithe | – | 49,5 | 35 | flag zin_noris_channels_hidden; event .61 | 30 |
| `the_war_of_the_lids_remembered` | The War of the Lids Remembered | the_lids_of_old | – | 57,3 | 35 | event .62 | 25 |
| `the_drowned_shaft` | The Drowned Shaft | the_saltpetre_seams | – | 54,5 | 70 | event .63 | 25 |
| `the_shaft_wardens` | The Shaft-Wardens | sappers_in_the_shafts | – | 52,4 | 35 | add_spirit shaft_wardens_spirit; flag zin_noris_shaft_wardens | 30 |
| `the_cisterns_of_the_march` | The Cisterns of the March | the_thirst_of_forts | – | 56,4 | 35 | call zin_noris_march_cisterns | 30 |
| `the_long_channel` | The Long Channel | the_channel_tithe | – | 51,5 | 35 | call zin_noris_long_channel; Accord +3 | 30 |

### R7. The Strange Neighbours

The basin's peoples who sell their secrets, each bought, sworn or fought: Yaalkhoor's Turns, Rakhool's night passage or the Night War, Nuurkhaar's lava paths and sulphur, Zaahduum's gold heaps left asleep or raided, Shaarud's snow-sheds and Rakhud's guides (the last two wait for roster v2). The end binds the neighbours to Ushqaar.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_strange_neighbours` | The Strange Neighbours | gathering_of_the_clans (available: wells_of_the_south) | – | 15,2 | 35 | event .64 | 40 |
| `the_turns` | The Turns | the_strange_neighbours | – | 10,3 | 35 | Avail: exists Yaalkhoor. event_for Yaalkhoor .65 | 40 |
| `the_turns_sworn` | The Turns Sworn | the_turns | – | 10,4 | 35 | Avail: exists Yaalkhoor, flag zin_noris_turns_sworn_offer. call zin_noris_yaalkhoor_tributary | 40 |
| `safe_passage_by_night` | Safe Passage by Night | the_strange_neighbours | – | 13,3 | 35 | Avail: exists Rakhool. event_for Rakhool .66 | 40 |
| `the_full_moon_truce` | The Full Moon's Truce | safe_passage_by_night | – | 12,4 | 35 | flag zin_noris_open_night_war | 30 |
| `the_night_war` | The Night War | the_full_moon_truce | the_passage_paid | 12,5 | 35 | Avail: exists Rakhool. wargoal puppet_wargoal_focus on Rakhool; Lance small | 15; ×0 hist |
| `the_passage_paid` | The Passage Paid | safe_passage_by_night | the_night_war | 14,4 | 35 | flag zin_noris_open_night_passage; Lean +15 on Rakhool | 40; +40 hist |
| `the_lava_paths` | The Lava Paths | the_strange_neighbours | – | 16,3 | 35 | Avail: exists Nuurkhaar. event_for Nuurkhaar .67 | 30 |
| `the_sulphur_contract` | The Sulphur Contract | the_lava_paths | – | 16,4 | 35 | Avail: exists Nuurkhaar. flag zin_noris_open_sulphur; flag zin_noris_sulphur_contract | 30 |
| `the_gold_heaps` | The Law of the Gold Heaps | the_strange_neighbours | – | 19,3 | 35 | event .68 | 30 |
| `the_heaps_untouched` | The Heaps Untouched | the_gold_heaps | raid_the_heaps | 18,4 | 35 | flag zin_noris_heaps_law; Accord +8; event .69 | 60; +100 hist |
| `raid_the_heaps` | Raid the Heaps | the_gold_heaps | the_heaps_untouched | 20,4 | 35 | flag zin_noris_open_gold_heap; Lance small | 5; ×0 hist |
| `the_snow_sheds` | The Snow-Sheds | the_strange_neighbours | – | 22,3 | 35 | event_for realm:shaarud .70 Waits for realm:shaarud. | 40 |
| `ice_for_the_saraun` | Ice for the Saraun | the_snow_sheds | – | 22,4 | 35 | event_for realm:shaarud .71 Waits for realm:shaarud. | 30 |
| `guides_of_both_sides` | Guides of Both Sides | the_strange_neighbours | – | 24,3 | 35 | event_for realm:rakhud .72 Waits for realm:rakhud. | 30 |
| `the_neighbours_bound` | The Neighbours Bound | the_turns_sworn or the_passage_paid or the_night_war, the_sulphur_contract or the_heaps_untouched or raid_the_heaps | – | 15,6 | 70 | call zin_noris_neighbours_bound | 30 |

### R8. The Oases of the South

The settlement line: wild oases chartered and cored after five years, the deep sand behind the Rise settled, the salt pans cut, and a garden grown in the sands. The Charter Courts spare the men a charter costs; the Diggers' Sons lay a road to every new well.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `oasis_keepers` | The Oasis-Keepers | wells_of_the_south | – | 66,1 | 35 | flag zin_noris_open_charter_oasis; event .73 | 40 |
| `into_the_deep_sand` | Into the Deep Sand | oasis_keepers | – | 62,2 | 70 | flag zin_noris_deep_sand; call zin_noris_tree_deep_sand | 30 |
| `the_well_diggers_guild` | The Well-Diggers | oasis_keepers | – | 67,2 | 35 | flag zin_noris_open_dig_well | 30 |
| `the_drovers_return` | The Drovers Return | the_well_diggers_guild | – | 65,3 | 35 | manpower 3000; call zin_noris_oases_grazing | 30 |
| `the_oasis_charters` | The Oasis Charters | into_the_deep_sand or the_drovers_return | – | 59,4 | 35 | flag zin_noris_oasis_cores; call zin_noris_core_old_oases | 30 |
| `the_salt_pans` | The Salt Pans of the Deep Sand | into_the_deep_sand | – | 61,3 | 35 | building industrial_complex 1 @region:south_lands; Inf +5 salt | 30 |
| `the_south_lands_courts` | The South Lands' Courts | the_well_diggers_guild | – | 67,3 | 35 | call zin_noris_south_lean(value 15); event .74 | 30 |
| `baarzuun` | Baarzuun | into_the_deep_sand | – | 63,3 | 35 | call zin_noris_settle_baarzuun | 25 |
| `the_oasis_road` | The Oasis Road | oasis_keepers (available: the_oasis_charters or the_south_lands_courts) | – | 69,2 | 35 | Inf +15 sand; event .75 | 30 |
| `the_garden_in_the_sands` | A Garden in the Sands | baarzuun | – | 63,4 | 70 | add_spirit garden_in_the_sands_spirit; call zin_noris_garden_states | 30 |
| `the_charter_courts` | The Charter Courts | the_oasis_charters | – | 59,5 | 35 | flag zin_noris_charter_courts; Accord +2 | 30 |
| `the_diggers_sons` | The Diggers' Sons | the_well_diggers_guild | – | 69,3 | 35 | flag zin_noris_diggers_sons | 30 |

### R9. The Eighth Well

The league of wells and harbours that Naamis left on the first day. The turn is **Open the Eighth Well** or **A League of Seven Wells** (closed to the basin's courts); the end is The Eighth Well Crowned with Naamis (a formable, Crown the Eighth Well).

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `naamis_returns` | The Harbour-Mothers' Vote | noris_treaty | – | 78,2 | 35 | Avail: exists Naamis. event_for Naamis .80 | 60; +40 hist |
| `envoys_to_the_eastern_courts` | Envoys to the Eastern Courts | noris_treaty | – | 82,2 | 35 | flag zin_noris_envoys; political power 25 | 50 |
| `the_harbour_mothers_oath` | The Harbour-Mothers' Oath | naamis_returns | – | 78,3 | 35 | flag zin_noris_harbour_oath; Lean +15 on Naamis; Gourd small | 50 |
| `embassy_to_alerhia` | An Embassy to Alerhia | envoys_to_the_eastern_courts | – | 80,3 | 35 | Avail: exists Alerhia. event_for Alerhia .81 | 40 |
| `passes_of_miaed` | The Passes of Miaed | envoys_to_the_eastern_courts | – | 82,3 | 35 | Avail: exists Miaed. event_for Miaed .82 | 40 |
| `mora_and_the_lake_towns` | Mora and the Lake Towns | envoys_to_the_eastern_courts | – | 84,3 | 35 | Avail: exists Mora. Lean +15 on Mora; call zin_noris_treaty_lean(value 5) | 30 |
| `the_wells_council` | The Council of the Eighth Well | the_harbour_mothers_oath | – | 77,4 | 35 | add_spirit treaty_council | 40 |
| `letters_to_erco_and_plutondo` | The Granary Match | embassy_to_alerhia or passes_of_miaed | – | 81,4 | 35 | Avail: exists Plutondo. event_for Plutondo .83; Lean +10 on Erco | 30; ×0.5 check zin_rules_is_historical |
| `open_the_treaty` | Open the Eighth Well | the_wells_council or embassy_to_alerhia | – | 83,5 | 35 | flag zin_noris_open_treaty; political power 50 | 50 |
| `the_open_league` | A League Open to All | open_the_treaty | a_league_of_seven_wells | 82,6 | 35 | flag zin_noris_league_open; call zin_noris_treaty_lean(value 10); Gourd small | 50; +50 hist |
| `a_league_of_seven_wells` | A League of Seven Wells | open_the_treaty | the_open_league | 84,6 | 35 | flag zin_noris_league_closed; call zin_noris_league_closed; Lance small | 25; ×0 hist |
| `gondolins_watch` | The Harbour Watch | the_harbour_mothers_oath | – | 79,4 | 35 | Avail: exists Naamis. if (global flag zin_zol_rising): event_for Naamis .28; else event_for Naamis .114 | 15; ×3 global flag zin_zol_rising |
| `treaty_levies` | The League's Levies | the_open_league or a_league_of_seven_wells | – | 83,7 | 35 | add_spirit treaty_levies_spirit | 40 |
| `first_among_the_eastern_crowns` | First Among the Eastern Crowns | treaty_levies | – | 83,8 | 70 | call zin_noris_treaty_lean(value 10); call zin_noris_league_goal_wells; political power 50 | 30; ×3 check zin_rules_is_historical; ×2 flag zin_afrit_refused_east |
| `banner_over_the_sands` | The Banner over the Sands | first_among_the_eastern_crowns | – | 83,9 | 35 | flag zin_noris_banner; war support 0.05 | 30; ×3 check zin_east_rule_unite |
| `the_eighth_well_crowned` | The Eighth Well Crowned | banner_over_the_sands (available: gondolins_watch) | – | 83,10 | 105 | Avail: focus done gondolins_watch, exists Naamis, check zin_noris_naamis_ready. flag zin_noris_open_crown_eighth_well | 40 |

### R10. The Riders

The camel host: the Camel Companies and the Saddlers of Ushqaar (a workshop), the turn **The Lance Schools** or **The Gourd's Host**, the Indigo Guard under Zarim ben Qasud, the Ride behind the wells, the Camel Fairs and the Host of Noris.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_camel_corps` | The Camel Companies | riders_of_the_sand | – | 88,2 | 35 | call zin_noris_found_saddlers; equipment zin_mounts_equipment 500 | 60 |
| `rider_general_tumo` | Rider-General Tumo | riders_of_the_sand | – | 90,2 | 35 | call zin_noris_honour_tumo; army experience 10 | 40 |
| `forts_on_the_stabilo_march` | Forts on the Stabilo March | riders_of_the_sand | – | 92,2 | 35 | call zin_noris_fortify_march; flag zin_noris_open_march_wells | 25; ×2 zin_noris_rivalry > 60 |
| `the_saddlers_of_ushqaar` | The Saddlers of Ushqaar | the_camel_corps | – | 88,3 | 35 | call zin_noris_saddlers_grow; research zin_cat_arms | 40 |
| `the_lance_schools` | The Lance Schools | the_saddlers_of_ushqaar or rider_general_tumo | the_gourds_host | 90,4 | 70 | add_spirit lance_schools_spirit; Lance large; Accord -5 | 25; ×0 hist |
| `the_gourds_host` | The Gourd's Host | the_saddlers_of_ushqaar or rider_general_tumo | the_lance_schools | 86,4 | 70 | add_spirit gourds_host_spirit; Gourd large; Accord +5 | 40; +40 hist |
| `the_camel_lances` | The Camel Lances | the_lance_schools | – | 90,5 | 35 | army experience 25; research zin_cat_arms | 40 |
| `the_water_carriers` | The Water-Bearers | the_gourds_host | – | 86,5 | 35 | add_spirit water_carriers_spirit | 40 |
| `the_long_ride` | The Long Ride | the_camel_lances or the_water_carriers | – | 88,6 | 35 | add_spirit long_ride | 30 |
| `siege_trains` | The Siege Caravans | forts_on_the_stabilo_march | – | 92,3 | 35 | research zin_cat_siege; equipment zin_catapult_equipment 100 | 25 |
| `the_indigo_guard` | The Indigo Guard | the_long_ride | – | 87,7 | 35 | call zin_noris_raise_indigo_guard; add_spirit indigo_guard | 40 |
| `the_ride_of_the_tribes` | The Ride | the_long_ride | – | 89,7 | 35 | flag zin_noris_open_ride | 30 |
| `the_camel_fairs` | The Camel Fairs | the_ride_of_the_tribes | – | 89,8 | 35 | equipment zin_mounts_equipment 300; flag zin_noris_camel_fairs | 30 |
| `masters_of_the_desert_war` | Masters of the Sand War | the_indigo_guard or the_ride_of_the_tribes | – | 87,8 | 70 | army experience 25; add_spirit desert_war_masters | 30 |
| `the_host_of_noris` | The Host of Noris | masters_of_the_desert_war | – | 87,9 | 35 | Avail: (at war true or global flag zin_war_of_last_crowns). call zin_noris_host_musters | 200 |

### R11. Temples and Gold

The Deliverer's temples and their generous friends. The turn is **Welcome** or **Count**; the end learns the deeds of Stravio and keeps the temple houses under the oath or closes them.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `welcome_the_generous_friends` | Welcome the Generous Friends | temples_and_gold | count_the_temple_gold | 73,3 | 35 | Footholds +1; add_spirit temple_charity; flag zin_noris_open_borrow_temples; Lance small | 30; ×2 flag zin_east_in_crisis |
| `count_the_temple_gold` | Count the Temple Gold | temples_and_gold | welcome_the_generous_friends | 75,3 | 35 | Footholds -1; flag zin_noris_audit; flag zin_noris_open_watch_priests; Gourd small | 30; ×2 zin_noris_clan_accord > 59; +30 hist |
| `houses_of_healing` | The Mending Halls | welcome_the_generous_friends | – | 73,4 | 35 | add_spirit temple_mending_halls | 30 |
| `the_kings_own_coffers` | The Keeper's Own Coffers | count_the_temple_gold | – | 75,4 | 35 | building industrial_complex 1 @capital; political power 25 | 30 |
| `the_temples_loans` | The Temples' Loans | houses_of_healing | – | 73,5 | 35 | call zin_noris_tree_temple_loan | 25 |
| `eyes_on_the_priests` | Eyes on the Priests | the_kings_own_coffers | – | 75,5 | 35 | add_spirit watchful_court | 30 |
| `the_deeds_of_stravio` | The Deeds of Stravio | the_temples_loans or eyes_on_the_priests | – | 74,6 | 35 | event .84; flag zin_noris_deeds_known | 30 |
| `the_debtors_counted` | The Debtors Counted | the_deeds_of_stravio | – | 73,7 | 35 | call zin_noris_debtors_counted | 30 |
| `the_priests_ear` | The Priests' Ear | the_deeds_of_stravio | – | 75,7 | 35 | event .85 | 25 |
| `faith_and_treasury` | Faith and Treasury | the_debtors_counted or the_priests_ear | – | 74,8 | 35 | event .86 | 30 |
| `the_wells_owe_no_temple` | The Wells Owe No Temple | faith_and_treasury | – | 73,9 | 35 | call zin_noris_repay_temples; Accord +5 | 30 |
| `the_houses_under_the_oath` | The Houses under the Oath | faith_and_treasury | – | 75,9 | 35 | flag zin_noris_houses_sworn | 30 |

### R12. The Question of the East

The King of the East. After the Keepers weigh the King, three exclusive routes: **The Deliverer's Sword** (the satrapy), **The Shield of the East** (the historical answer: the first of the Upturned Diadem) and **High King of the Sands** (One East under Ushqaar). The Sword and the High King are never historical.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `question_of_the_east` | The Question of the East | — (available: council_of_the_sands or first_among_the_eastern_crowns or ushqaar_queen_of_roads) | – | 66,11 | 35 | Avail: (focus done council_of_the_sands or focus done first_among_the_eastern_crowns or focus done ushqaar_queen_of_roads), check zin_east_question_open. event .115 | 100; ×0 check zin_rules_is_historical, not (global flag zin_afrit_king_of_east); ×5 check zin_rules_is_historical, global flag zin_afrit_king_of_east |
| `the_keepers_weigh_the_king` | The Keepers Weigh the King | question_of_the_east | – | 66,12 | 35 | event .90 | 80 |
| `the_deliverers_sword` | The Deliverer's Sword | the_keepers_weigh_the_king | shield_of_the_east, high_king_of_the_sands | 67,13 | 70 | Avail: zin_footholds > 2, not flag zin_afrit_refused_east. flag zin_east_pledged; flag zin_noris_route_deliverer; Footholds +1; political power 50; Lance jump | 15; ×0 check zin_rules_is_historical, not flag zin_afrit_eastern_client; +1000 check zin_rules_is_historical, flag zin_afrit_eastern_client; +15 not (check zin_rules_is_historical), zin_footholds > 2; +15 not (check zin_rules_is_historical), zin_footholds > 4; +15 zin_east_kneel_bias > 29 |
| `captains_of_the_temple` | Captains of the Temple | the_deliverers_sword | – | 66,14 | 35 | army experience 15; political power 25 | 50 |
| `envoys_to_zilin` | Envoys to the King | the_deliverers_sword | – | 68,14 | 35 | event .116 | 50 |
| `kneel_to_the_king` | Kneel to the King of the East | captains_of_the_temple or envoys_to_zilin | – | 67,15 | 35 | Avail: global flag zin_afrit_king_of_east, not (global flag zin_afrit_dead), not flag zin_afrit_refused_east. if (not flag zin_afrit_eastern_client): call zin_noris_tree_kneel_offer; add_spirit sword_of_the_east | 500 |
| `the_wells_under_the_king` | The Wells under the King | kneel_to_the_king | – | 64,16 | 35 | Avail: flag zin_afrit_eastern_client. event .91 | 60 |
| `riders_for_the_host` | Riders for the Eastern Host | kneel_to_the_king | – | 66,16 | 35 | Avail: flag zin_afrit_eastern_client. flag zin_noris_riders_for_host; army experience 20; Accord -5 | 60 |
| `promised_spoils` | Promised Spoils | kneel_to_the_king | – | 68,16 | 35 | Avail: flag zin_afrit_eastern_client, global flag zin_eastern_invasion. call zin_east_claim_rift; war support 0.05 | 40 |
| `tribute_of_the_free_crowns` | Tribute of the Free Courts | kneel_to_the_king | – | 70,16 | 35 | Avail: flag zin_afrit_eastern_client, at war true, check zin_noris_at_war_with_free_crown. call zin_noris_claim_free_crown | 60 |
| `march_west_with_the_king` | March West with the King | riders_for_the_host or promised_spoils | – | 67,17 | 70 | Avail: global flag zin_afrit_returned. add_spirit marching_west | 200 |
| `satrap_of_the_sands` | Satrap of the Sands | promised_spoils or tribute_of_the_free_crowns | – | 69,17 | 70 | Avail: global flag zin_afrit_claims_aoaz. call zin_noris_become_satrap; political power 100 | 100 |
| `when_the_king_falls` | When the King Falls | march_west_with_the_king or satrap_of_the_sands | – | 68,18 | 35 | Avail: global flag zin_afrit_dead. remove_spirit sword_of_the_east; remove_spirit marching_west; political power 50; Accord +10; flag zin_noris_client_road | 500 |
| `shield_of_the_east` | The Shield of the East | the_keepers_weigh_the_king | the_deliverers_sword, high_king_of_the_sands | 59,13 | 70 | flag zin_noris_route_shield; Footholds -1; stability 0.03; Gourd jump | 30; +1000 check zin_rules_is_historical, not flag zin_afrit_eastern_client; ×0 check zin_rules_is_historical, flag zin_afrit_eastern_client; +20 not (check zin_rules_is_historical), zin_footholds < 3; +-20 not (check zin_rules_is_historical), zin_footholds > 3 |
| `the_oath_before_the_king` | The Oath before the King | shield_of_the_east | – | 58,14 | 35 | Accord +10; war support 0.05; event .92 | 60 |
| `close_the_temple_houses` | Close the Temple Houses | shield_of_the_east | – | 56,14 | 35 | Avail: (global flag zin_afrit_revealed or flag zin_afrit_suspicious). call zin_afrit_purge_houses; remove_spirit temple_charity | 100 |
| `letters_to_the_eastern_kings` | Letters to the Eastern Kings | shield_of_the_east | – | 60,14 | 35 | call zin_noris_treaty_lean(value 15); political power 25 | 50 |
| `guard_the_rift_ports` | Guard the Rift Ports | shield_of_the_east | – | 62,14 | 35 | building bunker 1 @road_rift; building bunker 1 @road_rift | 30 |
| `first_of_the_free_crowns` | First of the Upturned Diadem | letters_to_the_eastern_kings or the_oath_before_the_king | – | 59,15 | 35 | Avail: global flag zin_afrit_king_of_east, not flag zin_afrit_eastern_client. if (not flag zin_afrit_refused_east): flag zin_afrit_refused_east; call zin_noris_tree_lead_free_crowns; add_spirit free_crowns_banner | 500 |
| `aid_to_the_elder_groves` | Aid to the Elder Groves | guard_the_rift_ports | – | 62,15 | 35 | Avail: global flag zin_eastern_invasion, not flag zin_east_coalition_member. call zin_noris_guarantee_rift; political power -25 | 60 |
| `against_the_eastern_throne` | Against the Eastern Throne | first_of_the_free_crowns | – | 58,16 | 35 | Avail: global flag zin_afrit_king_of_east, not (global flag zin_afrit_dead). call zin_east_grant_free_cb; war support 0.1 | 100 |
| `break_the_coalition` | Break the Coalition | first_of_the_free_crowns | – | 60,16 | 35 | Avail: global flag zin_eastern_invasion, not flag zin_east_coalition_member. call zin_east_offer_coalition_peace; political power -50 | 60 |
| `free_riders_for_the_coalition` | Free Riders for the Stranger | aid_to_the_elder_groves | – | 62,16 | 35 | Avail: global flag zin_einar_returned. flag zin_east_companies_with_einar; army experience 15 | 200 |
| `the_free_east` | The Free East | against_the_eastern_throne (available: break_the_coalition or free_riders_for_the_coalition) | – | 58,17 | 70 | Avail: (global flag zin_afrit_dead or check zin_noris_no_eastern_client). add_spirit free_east; remove_spirit free_crowns_banner | 100 |
| `high_king_of_the_sands` | High King of the Sands | the_keepers_weigh_the_king | the_deliverers_sword, shield_of_the_east | 72,13 | 70 | Avail: (zin_east_dominance > 11 or focus done first_among_the_eastern_crowns). flag zin_noris_route_high_king; add_spirit high_kings_ambition; Lance jump | 10; ×0 check zin_rules_is_historical; +1000 check zin_east_rule_unite; +20 zin_east_dominance > 20; +20 zin_east_dominance > 40 |
| `claim_every_road` | Claim Every Road | high_king_of_the_sands | – | 71,14 | 70 | call zin_east_add_all_roads(value 10); Rivalry +10; call zin_noris_claim_road_states | 50 |
| `oaths_of_the_tents` | Oaths of the Tents | high_king_of_the_sands | – | 73,14 | 35 | call zin_noris_accord_floor(value 70); flag zin_noris_levies_doubled | 50; ×3 zin_noris_clan_accord < 30 |
| `protectorate_of_the_sands` | The Shelter of the Sands | claim_every_road | – | 71,15 | 70 | political power 50 | 40 |
| `the_high_kings_due` | The High King's Due | oaths_of_the_tents | – | 73,15 | 35 | Avail: (global flag zin_war_of_last_crowns or global flag zin_afrit_king_of_east). call zin_east_grant_high_king_cb; war support 0.05 | 80 |
| `crown_of_the_high_king` | The Crown of the High King | protectorate_of_the_sands or the_high_kings_due | – | 72,16 | 70 | event .117; call zin_noris_crown_high_king; political power 100 | 50 |
| `the_great_kingdoms_bend` | The Great Kingdoms Bend | crown_of_the_high_king | – | 71,17 | 35 | call zin_noris_ask_homage | 60 |
| `no_god_king_in_the_east` | No God-King in the East | crown_of_the_high_king | – | 73,17 | 35 | Avail: global flag zin_afrit_king_of_east, not (global flag zin_afrit_dead). call zin_east_grant_free_cb; war support 0.05 | 100 |
| `one_east_under_ushqaar` | One East under Ushqaar | the_great_kingdoms_bend or no_god_king_in_the_east | – | 72,18 | 105 | Avail: zin_east_dominance > 49, not flag zin_afrit_eastern_client. call zin_east_declare_united; remove_spirit high_kings_ambition | 500 |

### R13. Wars of the Roads

The war band: the Caravan War and the rift coalition, the Gold Road seized and the Caravan Peace weighed at Taqqal; the riders come home.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_war_council` | The War Council | the_host_of_noris | – | 85,10 | 35 | Avail: (global flag zin_golden_king_dead or after 1752.3.1). war support 0.05; political power 25 | 10; ×0 check zin_rules_is_historical, before 1754.3.1 |
| `close_the_roads_to_stabilo` | Close the Roads to Stabilo | the_war_council | – | 85,11 | 35 | Avail: check zin_east_caravan_war_open. call zin_diplo_grant_cb(cb 3, target Stabilo, days 365); Rivalry +5 | 20; ×3 not (check zin_rules_is_historical), zin_noris_rivalry > 89; ×0 check zin_rules_is_historical, not (global flag zin_war_of_last_crowns); ×0 check zin_rules_is_historical, not (check zin_noris_sides_opposed); +30 check zin_rules_is_historical, global flag zin_war_of_last_crowns, check zin_noris_sides_opposed |
| `seize_the_gold_road` | Seize the Gold Road | close_the_roads_to_stabilo | – | 84,12 | 35 | Avail: at war with Stabilo. call zin_east_claim_road(road gold) | 100 |
| `the_coalition_of_the_roads` | The Coalition of the Roads | close_the_roads_to_stabilo | – | 86,12 | 35 | Avail: at war with Stabilo. call zin_noris_road_coalition | 80 |
| `the_scales_at_taqqal` | The Scales at Taqqal | seize_the_gold_road or the_coalition_of_the_roads | – | 85,13 | 35 | Avail: at war with Stabilo. event .93 | 60 |
| `the_caravan_peace` | The Caravan Peace | the_scales_at_taqqal | – | 85,14 | 35 | Avail: at war with Stabilo, check zin_noris_holds_gold_road. call zin_noris_tree_caravan_peace | 200 |
| `answer_the_coalition` | Answer the Eastern Coalition | the_host_of_noris | – | 88,10 | 35 | Avail: flag zin_east_coalition_member. war support 0.05; army experience 10 | 300 |
| `spoils_of_the_elder_groves` | Spoils of the Elder Groves | answer_the_coalition | – | 87,11 | 35 | Avail: at war true, check zin_noris_at_war_with_magical. call zin_east_claim_rift | 80 |
| `the_road_to_parim` | The Road to Parim | answer_the_coalition or spoils_of_the_elder_groves | – | 89,12 | 70 | Avail: global flag zin_east_turns_west. war support 0.05; army experience 15 | 80 |
| `bring_the_riders_home` | Bring the Riders Home | the_road_to_parim | – | 89,13 | 35 | Avail: at war true, check zin_noris_at_war_with_magical_middle. call zin_noris_withdraw_from_rift; Accord +10; manpower 10000 | 0; +30 global flag zin_zol_rising; +30 global flag zin_volgan_marches; ×3 flag zin_afrit_refused_east |

### Fifth Age: the Age after the Lamp

The shared band: the knelt courts' refugees, the Weighed Peace as the age's rule, the night raids, the wells after the Lamp, the roads rebuilt and the keepers renewed by the side the hall leans to.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_age_after_the_lamp` | The Age after the Lamp | — | – | 40,11 | 35 | Avail: check zin_noris_fifth_age_open. event .100; flag zin_noris_open_wells_after_lamp | 80 |
| `the_refugees_at_the_wells` | The Refugees at the Wells | the_lamps_heirs (available: the_age_after_the_lamp) | – | 35,13 | 35 | event .101 | 50 |
| `the_weighed_peace` | The Weighed Peace | the_high_kings_moot (available: the_age_after_the_lamp) | – | 44,13 | 35 | global flag zin_east_weighed_peace_rule; Lean +15 on Mostok | 50; +30 hist |
| `the_night_raids` | The Night Raids | the_age_after_the_lamp | – | 29,12 | 35 | Avail: exists Rakhool. event .102 | 40 |
| `the_warm_decade` | The Warm Decade | the_age_after_the_lamp | – | 52,12 | 35 | Avail: after 1772.1.1. event_for realm:shaarud .103 Waits for realm:shaarud. | 40 |
| `foreign_sails_at_naamis` | Foreign Sails at Naamis | the_age_after_the_lamp | – | 50,12 | 35 | Avail: exists Naamis, after 1765.1.1. event .104 | 40 |
| `the_wells_after_the_lamp` | The Wells after the Lamp | the_refugees_at_the_wells | – | 35,14 | 70 | call zin_noris_open_own_wells; call zin_noris_reopen_ruined_wells; Accord +5 | 50 |
| `the_roads_rebuilt` | The Roads Rebuilt | the_weighed_peace | – | 44,14 | 70 | call zin_east_add_all_roads(value 10); call zin_noris_build_caravanserais | 50 |
| `the_keepers_renewed` | The Keepers Renewed | — (available: the_wells_after_the_lamp or the_roads_rebuilt) | – | 43,15 | 35 | Accord +10; call zin_noris_name_heir_by_balance | 50 |
| `the_new_caravans` | The Caravans of a New Age | the_roads_rebuilt | – | 45,15 | 35 | zin_east_caravan_bonus add 0.25; Inf +10 salt; Inf +10 sand | 40 |

### Fifth Age I: the Lamp's Heirs

The governorates raced against Stabilo, the Red Well, the deeds of Stravio, the knelt courts sheltered or freed, and Ostoroth outbid.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_lamps_heirs` | The Lamp's Heirs | the_age_after_the_lamp | – | 35,12 | 35 | Avail: check zin_noris_fifth_age_open, not flag zin_afrit_eastern_client, (focus done the_free_east or global flag zin_afrit_dead). flag zin_noris_open_lamps_heirs | 80 |
| `the_governorates_raced` | The Race for the Governorates | the_lamps_heirs | – | 31,13 | 35 | flag zin_noris_open_take_governorate; Rivalry +5 | 60 |
| `the_red_well_holds_the_crossing` | The Red Well Holds the Crossing | the_lamps_heirs | – | 40,13 | 35 | event_for realm:rakhud .112 Waits for realm:rakhud. | 40 |
| `take_the_deeds` | Take the Deeds | the_lamps_heirs | – | 42,13 | 70 | Avail: flag zin_noris_deeds_known. wargoal take_state_focus on realm:stravio Waits for realm:stravio. | 40 |
| `the_knelt_courts` | The Knelt Courts | the_lamps_heirs | – | 33,13 | 70 | call zin_noris_shelter_knelt | 50 |
| `ostoroth_buys` | Ostoroth Buys the Pieces | the_governorates_raced | – | 31,14 | 35 | Avail: exists Ostoroth. event .105 | 40 |
| `the_heirs_council` | The Heirs' Council | the_governorates_raced or the_knelt_courts | – | 33,14 | 35 | call zin_noris_treaty_lean(value 10); political power 50 | 40 |
| `the_refusers_reward` | The Refusers' Reward | the_heirs_council | – | 33,15 | 35 | call zin_noris_reward_refusers | 40 |
| `the_rift_wells_kept` | The Rift Wells Kept | the_heirs_council or ostoroth_buys | – | 31,15 | 35 | Inf +15 rift; call zin_noris_open_rift_wells | 40 |
| `the_diadem_unbroken` | The Diadem Unbroken | the_refusers_reward or the_rift_wells_kept | – | 33,16 | 70 | add_spirit diadem_unbroken_spirit; call zin_noris_league_goal_wells | 40 |

### Fifth Age II: One King in the East

The High King's Moot when a third of the East is ours, half the East, and the crown.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_high_kings_moot` | The High King's Moot | the_age_after_the_lamp | – | 46,12 | 70 | Avail: check zin_noris_fifth_age_open, not flag zin_afrit_eastern_client, (focus done one_east_under_ushqaar or check zin_noris_third_of_east). event .106 | 80 |
| `half_the_east` | Half the East | the_high_kings_moot | – | 46,13 | 105 | call zin_noris_half_the_east | 60 |
| `the_kings_roads` | The King's Roads | the_high_kings_moot | – | 48,13 | 70 | call zin_east_add_all_roads(value 15); building infrastructure 1 @road_salt; building infrastructure 1 @road_gold | 50 |
| `the_crown_of_wells` | The Crown of Wells | half_the_east or the_kings_roads | – | 47,14 | 35 | Accord +10; political power 100 | 50 |
| `one_king_in_the_east` | One King in the East | the_crown_of_wells | – | 47,15 | 105 | Avail: check zin_noris_half_of_east. call zin_noris_one_king | 80 |
| `the_east_presses_the_rift` | The East Presses on the Rift | one_king_in_the_east | – | 47,16 | 70 | call zin_east_claim_rift; war support 0.1 | 30; ×0 hist |

### Fifth Age III: the Client's Road

After the Sword: break free of the governor, or bid for the Kingdom's eastern crown with the governors' votes.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_clients_road` | The Client's Road | the_lamps_heirs (available: the_age_after_the_lamp) | – | 38,13 | 35 | Avail: check zin_noris_fifth_age_open, flag zin_noris_client_road. event .107 | 80 |
| `break_free_of_the_governor` | Break Free of the Governor | the_clients_road | bid_for_the_eastern_crown | 37,14 | 70 | call zin_noris_break_free; Lance large | 50 |
| `bid_for_the_eastern_crown` | Bid for the Eastern Crown | the_clients_road | break_free_of_the_governor | 39,14 | 70 | flag zin_noris_open_governors_votes | 30 |
| `the_governors_votes` | The Governors' Votes | bid_for_the_eastern_crown | – | 39,15 | 35 | Avail: zin_noris_governors > 2. event .108 | 50 |
| `the_satrapy_ends` | The Satrapy Ends | break_free_of_the_governor or the_governors_votes | – | 37,16 | 35 | clear zin_noris_client_road; Accord +15; remove_spirit sword_of_the_east | 60 |

### Fifth Age IV: the Lamp's Eastern War

After a dark ending: the refusers' reward, their last stand and the Diadem unbroken.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_lamps_eastern_war` | The Lamp's Eastern War | the_night_raids (available: the_age_after_the_lamp) | – | 29,13 | 35 | Avail: check zin_noris_fifth_age_open, global flag zin_ending_ashen_throne, not flag zin_afrit_eastern_client. call zin_noris_refusers_goal | 100 |
| `the_refusers_last_stand` | The Refusers' Last Stand | the_lamps_eastern_war | – | 29,14 | 35 | call zin_noris_guarantee_refusers; war support 0.1 | 100 |
| `the_wells_behind_us` | The Wells Behind Us | the_refusers_last_stand | – | 29,15 | 35 | flag zin_noris_scorched_wells; Accord -10 | 50 |

### Fifth Age: the Thunder Salt

The star-reader's Thunder Salt from the channels' saltpetre and the cone's sulphur: kept, sold or shared; the first thunder of the East; the Kaar walk north if anyone blasts the caves of the gold heaps, or the caves are sealed.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `the_thunder_salt` | The Thunder Salt | foreign_sails_at_naamis (available: the_age_after_the_lamp) | – | 50,13 | 70 | Avail: check zin_noris_fifth_age_open, after 1790.1.1, (flag zin_noris_sulphur_contract or flag zin_noris_saltpetre_found). flag zin_noris_open_work_thunder_salt | 80 |
| `the_powder_secret` | The Thunder Salt's Secret | the_thunder_salt | – | 50,14 | 35 | Avail: flag zin_noris_thunder_salt_made. flag zin_noris_open_keep_salt; flag zin_noris_open_sell_salt; flag zin_noris_open_share_salt | 80 |
| `the_salt_masters` | The Salt-Masters | the_powder_secret | – | 49,15 | 35 | add_spirit salt_masters_spirit | 50 |
| `the_first_thunder_of_the_east` | The First Thunder of the East | the_salt_masters | – | 49,16 | 70 | flag zin_gunpowder; research zin_cat_siege | 50 |
| `the_kaar_walk` | The Kaar Walk North | the_powder_secret | – | 51,15 | 35 | Avail: global flag zin_kaar_caves_blasted. event .109 | 80 |
| `the_caves_sealed` | The Caves Sealed | the_kaar_walk | – | 51,16 | 35 | Accord +10; global flag zin_kaar_caves_sealed | 60 |

## Implementation

### Files

| Path | Content |
| --- | --- |
| `docs/design/focus/noris.json` | Tree data (source of truth), compiled by `tools/content/modules/focus_compiler.mjs` |
| `common/national_focus/zin_noris.txt`, `common/ideas/zin_focus_noris.txt`, `events/zin_noris.txt`, `common/scripted_effects/zin_noris.txt`, `common/scripted_triggers/zin_noris.txt`, `common/dynamic_modifiers/zin_noris.txt` | The compiled tree, its spirits, events, helpers and `zin_noris_clans` |
| `tools/content/modules/noris_rework.mjs` with `lib/noris_rework_mech.mjs` and `lib/noris_rework_decisions.mjs` | The rework's mechanics and decisions, tuned in `tools/content/data/noris_rework.json` |
| `common/bop/zin_gourd_and_lance.txt` | The Gourd and the Lance |
| `common/scripted_effects/zin_noris_rework.txt`, `common/scripted_triggers/zin_noris_rework.txt` | The wells, the channels, the Gourd's crises and the tree's helpers |
| `common/on_actions/zin_noris_rework.txt` | `on_monthly_NRS` (the rework's monthly tick) and `on_declare_war` (the war without the gourd) |
| `common/decisions/zin_noris_rework.txt`, `common/decisions/categories/zin_noris_rework.txt` | The decisions and missions below |
| `events/zin_noris_rework.txt` | Namespace `zin_noris_rework`: the Gourd's crises, the oath, the treaty, the decisions' events |
| `common/dynamic_modifiers/zin_noris_rework.txt` | An Open Well, A Lidded Well, Thirst, The Channels Guarded, The Cisterns Full, The March Wells Manned |
| `common/opinion_modifiers/zin_noris_rework.txt`, `common/factions/goals/zin_noris_rework.txt` | The rework's opinions and the Eighth Well's goal The Wells Opened |
| `tools/content/data/institutions_craft.json` | The workshop The Saddlers of Ushqaar (opened by `zin_noris_open_saddlers`) |

### Decisions and missions

Each opens on the flag its focus sets.

| Category | Decision | Opened by |
| --- | --- | --- |
| The Gourd and the Lance | `zin_noris_fill_gourd` Fill the Gourd | `zin_noris_open_fill_gourd` |
| The Gourd and the Lance | `zin_noris_bearers_ride` Ask the Bearers to Ride | `zin_noris_open_bearers_ride` |
| The Gourd and the Lance | `zin_noris_call_tent_moot` Call the Tent Moot | `zin_noris_open_tent_moot` |
| The Gourd and the Lance | `zin_noris_muster_tents` Muster of the Tents | `zin_noris_open_muster` |
| The Gourd and the Lance | `zin_noris_decree_levies` The Levies by Decree | `zin_noris_open_decree_levies` |
| The Gourd and the Lance | `zin_noris_moot_vote` Put It to the Moot | `zin_noris_open_moot_vote` |
| The Gourd and the Lance | `zin_noris_indigo_audit` Audit the Tribes' Channels | `zin_noris_open_indigo_audit` |
| The Gourd and the Lance | `zin_noris_gourd_council` Hear the Gourd Council | `zin_noris_open_gourd_council` |
| The Oath of the Wells | `zin_noris_open_the_well` Open the Well | `zin_noris_open_the_well` |
| The Oath of the Wells | `zin_noris_break_the_lid` Break the Lid | `zin_noris_open_break_lid` |
| The Oath of the Wells | `zin_noris_lid_our_well` Lid Our Own Well | `zin_noris_open_water_judges` |
| The Oath of the Wells | `zin_noris_water_judges` Send the Water-Judges to [FROM.GetName] | `zin_noris_open_water_judges` |
| The Oath of the Wells | `zin_noris_strike_caravans` Strike the Caravans | `zin_noris_open_strike_caravans` |
| The Oath of the Wells | `zin_noris_desert_raids` Raid Stabilo's Caravan Wells | `zin_noris_open_desert_raids` |
| The Oath of the Wells | `zin_noris_treaty_kept` The Treaty Kept | `zin_noris_open_treaty_kept` |
| The Oath of the Wells | `zin_noris_dig_well` Dig a Well in [FROM.GetName] | `zin_noris_open_dig_well` |
| The Oath of the Wells | `zin_noris_fill_cisterns` Fill the Cisterns | `zin_noris_open_fill_cisterns` |
| The Oath of the Wells | `zin_noris_man_march_wells` Man the March Wells | `zin_noris_open_march_wells` |
| The Oath of the Wells | `zin_noris_crown_eighth_well` Crown the Eighth Well | `zin_noris_open_crown_eighth_well` |
| The Under-Channels | `zin_noris_cut_channel` Cut the Channel under [FROM.GetName] | `zin_noris_open_cut_channel` |
| The Under-Channels | `zin_noris_mend_channel` Open the Channel under [FROM.GetName] | `zin_noris_open_mend_channel` |
| The Under-Channels | `zin_noris_guard_channels` Guard the Channels | `zin_noris_open_guard_channels` |
| The Under-Channels | `zin_noris_map_channels` Map the Channels | `zin_noris_open_map_channels` |
| The Caravan Roads | `zin_noris_send_great_caravan` Send a Great Caravan | `zin_noris_open_great_caravan` |
| The Caravan Roads | `zin_noris_escort_caravan` Escort a Caravan | `zin_noris_open_caravan_escort` |
| The Caravan Roads | `zin_noris_undercut` Undercut a Caravan on the Gold Road | `zin_noris_open_undercut` |
| The Caravan Roads | `zin_noris_road_oath` Offer the Road-Oath | `zin_noris_open_road_oath` |
| The Caravan Roads | `zin_noris_double_tolls` Double the Tolls | `zin_noris_open_toll_war` |
| The Caravan Roads | `zin_noris_quarrel_to_taqqal` Carry the Quarrel to Taqqal | `zin_noris_open_taqqal` |
| The Caravan Roads | `zin_noris_dig_road_wells` Dig Wells on the Roads | `zin_noris_open_dig_road_wells` |
| The Deep Sand | `zin_noris_charter_oasis` Charter an Oasis in [FROM.GetName] | `zin_noris_open_charter_oasis` |
| The Deep Sand | `zin_noris_night_passage` Pay the Night Passage | `zin_noris_open_night_passage` |
| The Deep Sand | `zin_noris_ride_red_sand` Ride into the Red Sand | `zin_noris_open_night_war` |
| The Deep Sand | `zin_noris_buy_sulphur` Buy the Cone's Sulphur | `zin_noris_open_sulphur` |
| The Deep Sand | `zin_noris_raid_gold_heap` Raid a Gold Heap | `zin_noris_open_gold_heap` |
| The Deep Sand | `zin_noris_ride_behind_wells` Ride Behind the Wells | `zin_noris_open_ride` |
| The Deep Sand | `zin_noris_raise_camel_companies` Raise Camel Companies | `zin_noris_open_camels` |
| The Temples' Gold | `zin_noris_borrow_temples` Borrow from the Temples | `zin_noris_open_borrow_temples` |
| The Temples' Gold | `zin_noris_watch_priests` Eyes on the Priests | `zin_noris_open_watch_priests` |
| The Lamp's Heirs | `zin_noris_court_governors` Court the Governor of [FROM.GetName] | `zin_noris_open_governors_votes` |
| The Lamp's Heirs | `zin_noris_take_governorate` Take the Governorate of [FROM.GetName] | `zin_noris_open_take_governorate` |
| The Wells after the Lamp | `zin_noris_work_thunder_salt` Work the Thunder Salt | `zin_noris_open_work_thunder_salt` |
| The Wells after the Lamp | `zin_noris_keep_salt` Keep the Salt Secret | `zin_noris_open_keep_salt` |
| The Wells after the Lamp | `zin_noris_sell_salt` Sell the Salt | `zin_noris_open_sell_salt` |
| The Wells after the Lamp | `zin_noris_share_salt` Share the Salt with the Diadem | `zin_noris_open_share_salt` |

### Flags other systems read

`zin_noris_route_deliverer`, `zin_noris_route_shield`, `zin_noris_route_high_king`, `zin_noris_audit`, `zin_noris_envoys`, `zin_noris_open_treaty`, `zin_noris_banner`, `zin_noris_riders_for_host` (the eastern kings mechanic); `zin_noris_rule_moot` and `zin_noris_rule_seal` (the accord's drift); `zin_kaar_caves_blasted` and `zin_kaar_caves_sealed` (global, the Thunder Salt's end).

### Icons

Every icon is a key of the icon catalog ([../02_icon_catalog.md](../02_icon_catalog.md)); sprites `GFX_focus_zin_<key>` exist today. New art for the rework's own focuses goes to the assets lead as briefs in Aenor's cut-out style.

| Group | Focus → icon |
| --- | --- |
| The trunk | desert_throne `council_table`; the_war_of_the_seven_wells `war_council_map`; wells_of_the_south `rune_stone`; gathering_of_the_clans `feast_table`; salt_road `traders_road`; noris_treaty `alliance_rings`; riders_of_the_sand `camel_rider`; temples_and_gold `censer` |
| R1. The War of the Seven Wells | strike_the_caravans `corsair_raider`; mostoks_scales `two_crowns`; drak_separate_peace `envoy`; the_thirst_siege `canal_lock`; rakhuds_guides `compass_rose`; shaaruds_melt `ice_field`; the_bronze_lids `chain_broken`; the_treaty_on_the_wells `scroll_treaty`; by_the_axe `orc_axe`; the_wells_opened `olive_branch`; water_money `coin_chest`; the_well_road_charter `charter_old`; the_saab_biir_taken `grey_ford`; drak_brought_low `tribute_chest`; the_spoils_of_bronze `forge_anvil`; the_peace_of_the_seven_wells `handshake_oath` |
| R2. The Hall of Running Water | the_seven_keepers `heir_rolls`; the_gourd_bearers `alms_bread`; the_bearers_book `book_lore`; bride_from_the_tents `feast_table`; the_well_keepers_seal `seal_royal`; tent_moot `council_table`; the_keepers_decree `regency_seals`; the_indigo_court `mask_veiled`; the_moot_of_seven `concord_circle`; the_gourd_council `alms_bread`; the_lie_goes_north `eye_watchful`; the_caravan_broker `ledger_coins`; one_crown_many_tents `levy_muster`; council_of_the_sands `scroll_treaty`; the_succession_of_the_wells `crown_hailed`; the_bearers_refusal `banner_laid_down`; the_hall_without_walls `palace_wards` |
| R3. The Seven Tribes | tribe_ushqaar `palace_parim`; tribe_qadim `canal_lock`; tribe_saabraah `caravan`; tribe_tuuliq `scout_lantern`; tribe_khazzaan `market_stalls`; tribe_biirnahal `farm_sowing`; tribe_dhuraq `fort_wall`; the_seven_channels_sworn `bridge_oaths`; never_an_eighth_tribe `ice_cavern`; the_tribes_ride_as_one `banner_league` |
| R4. The Caravan Roads | master_of_caravans `caravan`; claim_the_rift_road `roads_paved`; down_the_lake_road `lake_town`; harbours_of_naamis `harbour_lake`; the_sand_road `ember_desert`; the_road_lords `ledger_coins`; undercut_the_gold_road `coin_chest`; masters_of_the_charters `charter_golden`; offer_the_road_oath `handshake_oath`; the_toll_war `toll_house`; ushqaar_queen_of_roads `traders_road`; the_caravanserais `guild_hall`; the_pilgrims_ports `courier_pilgrim`; the_great_caravan `caravan`; the_road_wardens `warden_crown`; the_road_moot `concord_circle` |
| R5. The Oath of the Wells | the_well_register `scroll_sealed`; carry_the_oath_east `banner_plain`; keep_the_oath_at_home `rune_stone`; the_water_judges `book_lore`; no_lid_unanswered `chain_broken`; the_wells_of_the_basin `rune_stone`; the_poisoned_well `bones_risen`; the_oath_sworn_again `handshake_oath`; ostoroths_surveyors `map_unrolled`; the_bitterwells `mushroom_grove`; the_dry_years `granary`; the_gourd_and_the_well `alms_bread`; the_red_well `beacon`; no_man_owns_the_water `rune_stone` |
| R6. The Under-Channels | the_under_channels `canal_lock`; the_channel_diggers `quarry_stone`; the_lids_of_old `chain_broken`; sappers_in_the_shafts `scout_lantern`; the_thirst_of_forts `fort_wall`; the_channel_tithe `workshop_tools`; the_saltpetre_seams `crystal_green`; the_channel_maps `map_unrolled`; the_war_of_the_lids_remembered `book_lore`; the_drowned_shaft `abyss_stair`; the_shaft_wardens `eye_watchful`; the_cisterns_of_the_march `granary`; the_long_channel `canal_lock` |
| R7. The Strange Neighbours | the_strange_neighbours `compass_rose`; the_turns `ring_doors`; the_turns_sworn `bracelet_seal`; safe_passage_by_night `scout_lantern`; the_full_moon_truce `sun_veiled`; the_night_war `war_drums`; the_passage_paid `coin_chest`; the_lava_paths `ember_desert`; the_sulphur_contract `mine_cart`; the_gold_heaps `coin_chest`; the_heaps_untouched `rune_stone`; raid_the_heaps `goblin_raiders`; the_snow_sheds `snow_peak`; ice_for_the_saraun `ice_field`; guides_of_both_sides `compass_rose`; the_neighbours_bound `bridge_oaths` |
| R8. The Oases of the South | oasis_keepers `farm_sowing`; into_the_deep_sand `ember_desert`; the_well_diggers_guild `workshop_tools`; the_drovers_return `herds`; the_oasis_charters `charter_free`; the_salt_pans `mine_cart`; the_south_lands_courts `envoy`; baarzuun `ember_desert`; the_oasis_road `traders_road`; the_garden_in_the_sands `sun_flowers`; the_charter_courts `charter_old`; the_diggers_sons `roads_paved` |
| R9. The Eighth Well | naamis_returns `harbour_lake`; envoys_to_the_eastern_courts `envoy`; the_harbour_mothers_oath `handshake_oath`; embassy_to_alerhia `scroll_treaty`; passes_of_miaed `pass_fort`; mora_and_the_lake_towns `lake_town`; the_wells_council `council_table`; letters_to_erco_and_plutondo `feast_table`; open_the_treaty `alliance_rings`; the_open_league `concord_circle`; a_league_of_seven_wells `banner_league`; gondolins_watch `sea_charts`; treaty_levies `levy_muster`; first_among_the_eastern_crowns `crown_hailed`; banner_over_the_sands `banner_plain`; the_eighth_well_crowned `two_crowns` |
| R10. The Riders | the_camel_corps `camel_rider`; rider_general_tumo `war_council_map`; forts_on_the_stabilo_march `fort_wall`; the_saddlers_of_ushqaar `workshop_tools`; the_lance_schools `horse_cavalry`; the_gourds_host `levy_muster`; the_camel_lances `camel_rider`; the_water_carriers `alms_bread`; the_long_ride `compass_rose`; siege_trains `siege_trebuchet`; the_indigo_guard `palace_wards`; the_ride_of_the_tribes `goblin_raiders`; the_camel_fairs `herds`; masters_of_the_desert_war `war_council_map`; the_host_of_noris `levy_muster` |
| R11. Temples and Gold | welcome_the_generous_friends `alms_bread`; count_the_temple_gold `coin_chest`; houses_of_healing `alms_bread`; the_kings_own_coffers `coin_chest`; the_temples_loans `ledger_coins`; eyes_on_the_priests `eye_watchful`; the_deeds_of_stravio `charter_old`; the_debtors_counted `scroll_sealed`; the_priests_ear `mask_veiled`; faith_and_treasury `rune_stone`; the_wells_owe_no_temple `chain_broken`; the_houses_under_the_oath `censer` |
| R12. The Question of the East | question_of_the_east `eastern_throne`; the_keepers_weigh_the_king `council_table`; the_deliverers_sword `sun_veiled`; captains_of_the_temple `banner_plain`; envoys_to_zilin `envoy`; kneel_to_the_king `crown_gold`; the_wells_under_the_king `scroll_sealed`; riders_for_the_host `camel_rider`; promised_spoils `tribute_chest`; tribute_of_the_free_crowns `goblin_raiders`; march_west_with_the_king `war_drums`; satrap_of_the_sands `crown_hailed`; when_the_king_falls `banner_laid_down`; shield_of_the_east `pass_fort`; the_oath_before_the_king `rune_stone`; close_the_temple_houses `chain_broken`; letters_to_the_eastern_kings `scroll_treaty`; guard_the_rift_ports `fort_wall`; first_of_the_free_crowns `banner_league`; aid_to_the_elder_groves `olive_branch`; against_the_eastern_throne `war_drums`; break_the_coalition `olive_branch`; free_riders_for_the_coalition `camel_rider`; the_free_east `crown_hailed`; high_king_of_the_sands `crown_gold`; claim_every_road `traders_road`; oaths_of_the_tents `handshake_oath`; protectorate_of_the_sands `palace_wards`; the_high_kings_due `tribute_chest`; crown_of_the_high_king `crown_hailed`; the_great_kingdoms_bend `two_crowns`; no_god_king_in_the_east `war_drums`; one_east_under_ushqaar `eastern_throne` |
| R13. Wars of the Roads | the_war_council `war_council_map`; close_the_roads_to_stabilo `toll_house`; seize_the_gold_road `coin_chest`; the_coalition_of_the_roads `alliance_rings`; the_scales_at_taqqal `seal_wax`; the_caravan_peace `olive_branch`; answer_the_coalition `war_council_map`; spoils_of_the_elder_groves `goblin_raiders`; the_road_to_parim `traders_road`; bring_the_riders_home `banner_laid_down` |
| Fifth Age: the Age after the Lamp | the_age_after_the_lamp `sun_veiled`; the_refugees_at_the_wells `alms_bread`; the_weighed_peace `concord_circle`; the_night_raids `scout_lantern`; the_warm_decade `snow_peak`; foreign_sails_at_naamis `sea_charts`; the_wells_after_the_lamp `rune_stone`; the_roads_rebuilt `guild_hall`; the_keepers_renewed `handshake_oath`; the_new_caravans `caravan` |
| Fifth Age I: the Lamp's Heirs | the_lamps_heirs `eastern_throne`; the_governorates_raced `camel_rider`; the_red_well_holds_the_crossing `beacon`; take_the_deeds `charter_old`; the_knelt_courts `banner_laid_down`; ostoroth_buys `ledger_coins`; the_heirs_council `council_table`; the_refusers_reward `tribute_chest`; the_rift_wells_kept `chain_broken`; the_diadem_unbroken `banner_league` |
| Fifth Age II: One King in the East | the_high_kings_moot `concord_circle`; half_the_east `map_unrolled`; the_kings_roads `roads_paved`; the_crown_of_wells `crown_gold`; one_king_in_the_east `eastern_throne`; the_east_presses_the_rift `war_drums` |
| Fifth Age III: the Client's Road | the_clients_road `chain_broken`; break_free_of_the_governor `banner_plain`; bid_for_the_eastern_crown `crown_hailed`; the_governors_votes `scroll_sealed`; the_satrapy_ends `banner_laid_down` |
| Fifth Age IV: the Lamp's Eastern War | the_lamps_eastern_war `war_drums`; the_refusers_last_stand `pass_fort`; the_wells_behind_us `ember_desert` |
| Fifth Age: the Thunder Salt | the_thunder_salt `crystal_green`; the_powder_secret `mask_veiled`; the_salt_masters `workshop_tools`; the_first_thunder_of_the_east `siege_trebuchet`; the_kaar_walk `bones_risen`; the_caves_sealed `rune_stone` |

### Data checks for this tree

- 248 focuses (Fourth Age 208); unique keys; unique positions; every focus below each of its prerequisites; days are multiples of 7.
- Exclusive pairs are listed on both sides; the compiler checks every call, check, flag, icon and picture.
- `tools/content/focus_major_c.test.mjs` compiles the tree with the rework's module staged; `tools/content/noris_rework.test.mjs` checks the mechanics and decisions.

## AI

The historical AI keeps the Treaty Keeper's play: the Treaty on the Wells, the Tent Moot, the Shield of the East and the Upturned Diadem. By the Axe, the Toll War, the Deliverer's Sword, High King of the Sands and the gold heaps raid carry a factor of 0 under the historical path. The weights are audited with the HOI4 probability tools; the audit's scenarios and results are recorded in `docs/plans/noris_rework/build_notes.md`.

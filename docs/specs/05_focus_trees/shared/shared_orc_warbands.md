# Shared tree: the orc warbands

**Status:** Proposed. Written on 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, Kinds row "Orc warbands") and K96 (wave W4a), under `docs/design/stage2/focus_kinds_a.md`. Every focus, spirit, event, name and number below that is not cited to the vault, the roster, an owner decision or the creature-realms plan is proposed lore and design; nothing here is canon until the owner adopts it. **Phase:** W4a (tier shared, kind trees).

## Purpose

One focus tree for the small orc realms that are not great powers: **Brakurg**, the Volcano Clans on the Fire-Mountain above Cocanoor, sworn to Goldoroth (a tributary subject, behaviour R with V under Goldoroth), and **Ghurgorak**, the wild holds of the western Reeto Heights, free, with hired ogres (behaviour R). The great orc realms keep their own trees (`goldoroth`, `shared_dark_lands`, `regional_bordon`, `regional_dreson`, `regional_dulundur`); this tree is their small sibling and repeats none of their focuses, names or events.

The tree is about what holds a warband realm together, which is not a throne but a fire. The chiefs of the bands sit at a moot, the moot's goodwill is counted as **Loyalty**, the raids fill a store of **Spoils**, and the spoils buy the moot's feasts, the ogres' meat and the smiths' iron. A realm that spends them well roars; a realm that spends them badly sulks, and a sulking moot sends a challenger into the ring. Brakurg plays it as a mountain people with a master who counts the iron and may be argued with, paid or one day told to go. Ghurgorak plays it as a hill people with luck-stones, ogres and a road of caravans below the heights.

| Item | Value |
| --- | --- |
| Tree id | `shared_orc_warbands` (focus ids `zin_shared_orc_warbands_<key>`) |
| Tier | shared (40 to 70 focuses); 51 focuses |
| Kinds | `orcs` (`countries` is empty) |
| Realms served | Brakurg (BAU, 1 state, subject of Goldoroth, tributary) and Ghurgorak (GHU, 2 states, free) |
| What one realm sees | the 4 trunk focuses, 8 + 8 + 7 + 8 shared branch focuses and 2 shared closing focuses (37 shared), plus its own variants: Brakurg 8 (45 in all), Ghurgorak 6 (43 in all) |
| Rows and columns | rows 0 to 12, columns 0 to 25 |
| Events | namespace `zin_shared_orc_warbands`, ids 1 to 6 |
| Spirits | 17 (three slots at most at once: camp, forge and timed; the lent banners go to the overlord) |
| Data | `docs/design/focus/shared_orc_warbands.json` |
| Plate subjects | `tools/content/data/focus_art_subjects_kinds_a/orc_warbands.json` |

## Lore basis

- **Established:** the Dark Lands have independent orcs, ogres and goblins under separate rulers, and none is Volgan's by nature (vault, Kingdoms Factions and Conflicts, Roots of the Dark Lands). The Volcano Clans of the Fire-Mountain are a realm sworn to Goldoroth, and Ghurgorak is a free orc realm with hired ogres on the western Reeto Heights (K94; roster additions BAU and GHU). The ogre is a half-again-man-high meat-eater with a club and a thrown stone, poor sight, unharmed by the sun and "hired for meat and fought off with fire" (bestiary 1.10). The speech of the Volcano Clans is slow and deep Orcish, and the holds' script is scar-marks cut with a blade, a tally of kills and debts (languages 3.18).
- **Established, and why the tree never names a ruler:** the Dark Lands were once ruled by men, dark magic took their king, and Goldoroth is his realm (K79). Where the Volcano Clans stand is answered by K94 (a realm sworn to Goldoroth); the reason for the oath, the king's name and the nature of the mountain stay open (Open Questions; faith "Skull and Fire": "Orcs do not say what lives in the mountain"). The text therefore speaks of "the throne at Cocanoor" and "the tally-man", never of a Warking, and never of what the mountain is.
- **Used from the culture and faith data:** the Volcano Clans keep skull-cairns, Fire-Speakers, the Ember-Night and the Tithe of Iron; the wild holds trust charms, bones and lucky stones, keep charm-wives, and suspect every priest (cultures `volcano_clans`, `wild_holds`, `ogre_clans`).
- **Proposed here:** the moot-fire and the scar-post customs, the ring, the meat-price, the Gulmogh, the Skargnagh, the pits and their names, the Rift Road tolls, the tally-man, and every focus, spirit, event and number.

## The mechanic: Loyalty, Spoils and Hire

All three values are country variables set by the root through `zin_shared_orc_warbands_set_up`, moved only through the declared effects (so every change is capped and refreshes the spirits), and read by `available`, `ai`, spirits and the tally.

| Variable | Range | Start | Meaning | Raised by | Lowered by |
| --- | --- | ---: | --- | --- | --- |
| `zin_shared_orc_warbands_loyalty` | 0 to 100 (85 with the old banners) | 50 | the war-chiefs' standing with the moot | feasts, won raids, refusals of strangers' coin, the moot's own focuses | defeat, strangers' coin, a short tally, the ogres at the fire, the Gulmogh |
| `zin_shared_orc_warbands_spoils` | 0 to 100 | 20 | the take of the raids | raids, tolls, iron sold, the tally's bonuses | feasts, hires, casts, the meat-price, the throne's share, a failed raid |
| `zin_shared_orc_warbands_hired` | 0 to the cap | 0 | ogre bands under contract | the hire effect, event options | the tally (seasonal contracts), the ogres walking off |
| `zin_shared_orc_warbands_hire_cap` | 0 to 8 | 0 | bands the contracts allow | the Ogre Hire focuses, the iron for the big folk, the ogre court | nothing |
| `zin_shared_orc_warbands_seasons` | 0 up | 0 | raid seasons closed by a tally | `zin_shared_orc_warbands_settle_tally` | nothing |

Thresholds are written as "above N" in the data (`above 29` means 30 or more); the spoken values are 30 (the moot sulks below it), 70 (the moot roars from it) and 25 (a challenger may stand below it). Gameplay amounts are multiples of 5; the hire cap and the counts of bands are counts, not tuning values, which is the one documented exception.

**Loyalty tiers and ogres** share one staged slot, the camp. `zin_shared_orc_warbands_refresh` removes all nine camp spirits and adds the one that fits the Loyalty (`moot_sullen` below 30, `moot_steady`, `moot_roaring` from 70) and the ogres at the fire: none, `_ogres` (one or two bands; with the oath of the big folk one band) or `_host` (three or more; with the oath, two). A camp spirit carries the mood's modifiers and the ogres' together, so three moods by three states of the ogres give nine forms. The refresh effect is the only place the slot changes.

### Declared effects and triggers

| Effect | Arguments | What it does |
| --- | --- | --- |
| `zin_shared_orc_warbands_set_up` | none | Sets the five variables and refreshes the spirits. Called by the root. |
| `zin_shared_orc_warbands_refresh` | none | Removes the nine camp spirits and adds the one that fits the Loyalty and the hired bands. |
| `zin_shared_orc_warbands_loyalty_up` | `amount` | Adds `amount` (5 more with `open_seats`), caps at 100 (85 with `old_banners`), refreshes. |
| `zin_shared_orc_warbands_loyalty_down` | `amount` | Subtracts `amount` (5 more with `open_seats`; 5 less each for `guest_right` with a band hired, `oath_kept` while subject, `fire_kept`; never below zero), floors at 0 (25 with `old_banners`), and when Loyalty is below 25 with no `challenge_pending` sets that flag for 180 days and fires event 1 after 3 days. |
| `zin_shared_orc_warbands_spoils_up` / `_spoils_down` | `amount` | Adds (cap 100) or subtracts (floor 0). |
| `zin_shared_orc_warbands_raise_cap` | `amount` | Raises the hire cap (cap 8). |
| `zin_shared_orc_warbands_hire_band` | none | When `can_hire` holds: hired +1, the contract's cost in Spoils (15 seasonal, 25 guest-right, 20 otherwise), 50 ogre gear, refresh. |
| `zin_shared_orc_warbands_dismiss_band` | none | Hired -1 and refresh. |
| `zin_shared_orc_warbands_feast` | none | With 20 Spoils or more: spends 20 and raises Loyalty by 20 under the tally, 10 under the ring, 15 under neither. |
| `zin_shared_orc_warbands_raid_won` | none | Spoils +20 (+25 in the long season); Loyalty +5, +5 more under the ring, +5 more with `own_fire`, +5 more while `rival_leads`; 5 fewer Spoils while `banner_away`. |
| `zin_shared_orc_warbands_raid_failed` | none | Loyalty -10 (-15 in the long season, -5 in the home season, 5 less with `luck_stones`, never below 5), Spoils -5. |
| `zin_shared_orc_warbands_fire_the_pits` | none | With `can_cast`: spends 20 Spoils; casts 200 arms and raises Loyalty by 5 (10 with the banner armouries) under `cast_blades`; 100 ogre gear (+50 while a band is hired) under `cast_big_iron`; 100 arms before the fork; +100 of its kind with `deep_cast`; +100 arms with `ogre_hauled` and two bands. |
| `zin_shared_orc_warbands_open_season` | none | Sets `season_unsettled`, a timed `season_on` and the timed spirit `raid_season` for 90 days (120 long; the near season holds `home_fires` for 60 days instead, and it carries the raid bonus too); the other season spirit is removed first, and nothing is added while the Gulmogh holds the timed slot; costs 50 authority, or with `moot_votes` 5 Loyalty (nothing in a roaring moot); with `season_sung` adds 10 Loyalty and 10 Spoils. |
| `zin_shared_orc_warbands_settle_tally` | none | Closes a season: the meat-price is 5 Spoils per hired band (5 less with `ogre_seated`); a short tally with the Meat-Ledger and no `meat_owed` sets `meat_owed` for 180 days and costs 10 Loyalty, otherwise it fires event 3 (the ogres walk off) and empties the Spoils; then the throne's share (10 Spoils, only with `oath_kept`, subject, and `share_paid` unset), and the bonuses of `banners_lent` (+10 Spoils), `road_peace_sold` (+5), `ogre_van` and `ogre_court` (+10 with two bands), `ogre_clan_settled` and `ogre_court` (+5 Loyalty with two bands), `road_lords` (+15), `home_beacons` (+5 Loyalty), `feast_at_tally` (20 Spoils for 10 Loyalty with 40 or more); seasons +1; seasonal contracts send every band home; clears `season_unsettled`; refreshes. |

| Trigger | True when |
| --- | --- |
| `zin_shared_orc_warbands_moot_sullen` / `_moot_roaring` | Loyalty below 30 / 70 or more |
| `zin_shared_orc_warbands_ogre_host_held` / `_ogres_held` | three bands hired, or two with `ogre_host_sworn` / at least one band hired (they choose the camp form) |
| `zin_shared_orc_warbands_can_hire` | hired is below the cap, Spoils cover the contract (15, 25 or 20), and `ogres_remember` is not set |
| `zin_shared_orc_warbands_can_cast` | `pits_open` and 20 Spoils |
| `zin_shared_orc_warbands_can_feast` | `moot_open` and 20 Spoils |
| `zin_shared_orc_warbands_season_ready` | `raid_open`, no unsettled season, Loyalty 30 or more |
| `zin_shared_orc_warbands_tally_ready` | an unsettled season whose `season_on` has run out |

### Flags

All country flags carry the prefix `zin_shared_orc_warbands_`. Set by focuses: `rule_ring`, `rule_tally`, `moot_open`, `old_banners`, `open_seats`, `moot_hall`, `no_coin`, `coin_taken`, `oath_kept`, `own_fire`, `luck_stones`, `moot_votes`, `hire_open`, `contracts_seasonal`, `guest_right`, `ogre_van`, `ogre_clan_settled`, `meat_ledger`, `ogre_host_sworn`, `pits_open`, `ogre_hauled`, `cast_blades`, `cast_big_iron`, `banner_armouries`, `share_paid`, `deep_cast`, `raid_open`, `season_long`, `season_near`, `far_targets`, `home_beacons`, `feast_at_tally`, `banners_lent`, `rift_tolls`, `season_sung`, `gulmogh`, `oath_cut`, `mountain_ours`, `road_lords`, `ogre_court`, `fire_kept`. Set by events or effects: `challenge_pending` (180 days), `rival_leads` (180), `banner_away` (120), `ogres_remember` (180), `meat_owed` (180), `season_on` (60, 90 or 120), `season_unsettled`, `ogre_seated`, `road_peace_sold`. The flags `far_targets`, `rift_tolls`, `moot_hall`, `no_coin`, `coin_taken`, `oath_cut`, `mountain_ours`, `gulmogh` are read by the decisions and the AI lanes (below), not by the tree's own effects.

## Branches

| Br. | Branch | Rows | Focuses | Role |
| --- | --- | --- | ---: | --- |
| T | The Fire and the Banners | 0 to 2 | 4 | the root, the first fork (the ring or the tally) and the oath at the fire |
| A | Warband Moot | 3 to 8 | 11 | politics: who sits, strangers' gold, the realm's own relation to the throne, the moot that names the season |
| B | Ogre Hire | 3 to 9 | 10 | the ogre bargain: seasonal contracts or the guest-right, the ledger, the realm's own ogres |
| C | Forge-Pits | 3 to 9 | 10 | industry: the pits, what they cast, the iron trade, the deep cast |
| D | Raid Season | 3 to 9 | 10 | war and spoils: the long or the home season, the tally, the song |
| Z | The Gulmogh and its aftermath | 11 to 13 | 6 | convergence: the great muster, each realm's last choice, the fire that is kept |

### Route plans

**T. The Fire and the Banners.** *The Fire and the Banners* sets the values and shows the three counts in tooltips. *The Ring Decides* (Ghurgorak's lean) or *The Tally Decides* (Brakurg's lean) is the first fork: under the ring every won raid and a feast raise Loyalty by more (a hard chief is made by victories), under the tally a feast raises it by 20 (a clever chief is made by spoils). *Banners Sworn at the Fire* opens the four branches.

**A. Warband Moot.** *The Moot Fire* opens the family Call the Moot. The fork is *The Old Banners Keep Their Seats* (Loyalty never below 25 and never above 85: no challenger, no great swings) against *A Seat for Every Deed* (every change of Loyalty is 5 greater, and a challenger may stand): stability bought with a ceiling, or a loud moot that rewards the bold. *The Hall of Black Timber* builds the moot's roof and opens the summons. *A Purse Comes Up the Slope* fires event 2 and leads to the second fork: *No Coin for the Banners* (Loyalty +15, banners can never be hired out) or *Coin Shared at the Fire* (Spoils +30, Loyalty -10, opens Hire Out a Banner). The realm's own focus follows the hall: Brakurg chooses between *The Fire Kept for the Throne* (the oath: the throne's tally-man and 10 Spoils at every tally, in return for a warrant that softens every fall of Loyalty) and *A Fire of Our Own* (no share, +5 Loyalty on every won raid, and a throne that notices); Ghurgorak holds *The Moot of the Heights* (luck-stones: failed raids cost 5 less Loyalty). *The Moot Names the Season* (the capstone) lets the moot, not the chief, open the raid season, which makes it cost Loyalty instead of authority and nothing at all in a roaring moot: the hook that ties politics to the raids.

**B. Ogre Hire.** *A Bargain in Meat* opens the family Hire Ogres and brings the first band; *A Pen Below the Camp* raises the cap. The fork is *Meat by the Season* (a band costs 15 Spoils, the cap is 5, and every band goes home at the tally) against *The Guest-Right of the Caves* (a band costs 25, stays, the cap is 4, Loyalty -10 once, falls of Loyalty are 5 shallower with a band at the fire, and event 4 seats the clan-head). The seasonal side adds *Ogres in the Van* (+10 Spoils per tally with two bands); the guest side adds *The Whole Clan Comes Down* (cap +1, levies, +5 Loyalty per tally with two bands). *The Meat-Ledger* lets a short tally wait a season instead of losing a band. The realm's own focus: Ghurgorak lends bands to caravans (*Guards for the Rift Road*, event 5), Brakurg buys bands from the Darks' ogre moot (*Ogres from the Dark Forests*, an opinion modifier with The Darks). *The Big Folk Keep Faith* (the capstone, needs two bands under contract) lowers the thresholds of the ogre spirit and raises the cap.

**C. Forge-Pits.** *The First Pit* builds a pit and opens the family Fire the Pits. Each realm's own pit follows: *The Pits of Brakghum* (Brakurg: the mountain's warm rock) or *The Pits of Urgratz* (Ghurgorak: ore hauled by ogres, so two bands add 100 arms to every cast). The fork is what the pits cast: *Blades for Every Banner* (spirit `banner_blades`, 200 arms a cast and +5 Loyalty) against *Iron for the Big Folk* (spirit `big_iron`, ogre gear a cast, and the cap +1). *The Banner Armouries* doubles the Loyalty a cast gives; *The Big Castings* is a siege research and a second pit. *Iron by the Load* sells the surplus (Spoils, and an opinion modifier with Mostok for Ghurgorak or the Dark Gate for Brakurg); Brakurg may instead pay *Cocanoor's Share* (200 arms once, which ends the throne's share at the tally). *The Deep Cast* swaps the cast spirit for its deep form and gives every cast +100.

**D. Raid Season.** *The Season Horn* opens the family Open the Raid Season. *Wurgh Kennels* arms and mounts the raiders. The fork is the shape of the season: *The Long Season* (120 days, a won raid takes 25 Spoils, a failed one costs 5 more Loyalty, and far targets open through *Past the Last Smoke*) against *The Home Season* (60 days, a failed raid costs 5 less, the home slopes are guarded by `home_fires`, and *Fires on the Home Slope* builds forts and gives +5 Loyalty a tally). *The Feast After the Tally* turns surplus Spoils into Loyalty. The realm's own focus: Brakurg lends its bands to Cocanoor (*Banners Lent to Cocanoor*: the throne gets a timed spirit, Brakurg +10 Spoils a tally), Ghurgorak lights *The Toll-Fires of the Rift Road* (Spoils, an opinion penalty with Mostok and Stabilo, and the Take the Road Toll decision). *The Season That Is Sung* (the capstone, after three closed seasons) opens every season with +10 Loyalty and +10 Spoils.

**Z. The Gulmogh and its aftermath.** *The Gulmogh* needs a roaring moot and 30 Spoils and one capstone of each pair (the moot or the ogres; the pits or the raids): a timed host spirit, levies and experience, and a fall of 30 Loyalty when the banners go home. Then each realm chooses: Brakurg between *The Oath Cut into the Mountain* (the throne guarantees the clans, and the oath is permanent) and *The Mountain Is Ours* (the oath ends if it stands, the throne's opinion collapses, and a roaring moot is the price of the nerve); Ghurgorak between *Lords of the Rift Road* (+15 Spoils a tally from the road) and *The Ogre Court of the Heights* (the cap +1, levies, ogre gear, and two bands bring +5 Loyalty and +10 Spoils a tally). *The Fire That Is Kept* closes the tree: every fall of Loyalty is 5 shallower for good.

### Focuses

| Key | Name | Prerequisites | Excl. | x,y | Days | Icon | Gate | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `fire_and_banners` | The Fire and the Banners | - | - | 13,0 | 35 | `beacon` | - | set_up() | 100 |
| `the_ring_decides` | The Ring Decides | `fire_and_banners` | `the_tally_decides` | 12,1 | 35 | `lone_sword` | - | flag rule_ring; loyalty_up(10); pp 25 | 30; x2 if country Ghurgorak |
| `the_tally_decides` | The Tally Decides | `fire_and_banners` | `the_ring_decides` | 14,1 | 35 | `ledger_coins` | - | flag rule_tally; spoils_up(20); pp 25 | 30; x2 if country Brakurg |
| `banners_sworn_at_the_fire` | Banners Sworn at the Fire | `the_ring_decides` / `the_tally_decides` | - | 13,2 | 35 | `banner_league` | - | loyalty_up(5); xp 10; pp 25 | 100 |
| `the_moot_fire` | The Moot Fire | `banners_sworn_at_the_fire` | - | 4,4 | 35 | `council_table` | - | flag moot_open; pp 25 | 60 |
| `old_banners_keep_their_seats` | The Old Banners Keep Their Seats | `the_moot_fire` | `a_seat_for_every_deed` | 3,5 | 70 | `charter_old` | - | flag old_banners; pp 50; calm 0.05 | 30; x2 if country Brakurg; x2 if check zin_rules_is_historical |
| `a_seat_for_every_deed` | A Seat for Every Deed | `the_moot_fire` | `old_banners_keep_their_seats` | 5,5 | 70 | `levy_muster` | - | flag open_seats; levies 5000; pp 25 | 25; x2 if country Ghurgorak |
| `the_hall_of_black_timber` | The Hall of Black Timber | `old_banners_keep_their_seats` / `a_seat_for_every_deed` | - | 4,6 | 70 | `guild_hall` | - | bld infrastructure @capital; bld bunker @capital; flag moot_hall; loyalty_up(5); pp 50 | 30 |
| `a_purse_comes_up_the_slope` | A Purse Comes Up the Slope | `the_hall_of_black_timber` | - | 1,7 | 35 | `coin_chest` | - | event stranger_with_a_purse | 50 |
| `no_coin_for_the_banners` | No Coin for the Banners | `a_purse_comes_up_the_slope` | `coin_shared_at_the_fire` | 0,8 | 35 | `chain_broken` | - | flag no_coin; loyalty_up(15); pp 25 | 25; x2 if loyalty < 40 |
| `coin_shared_at_the_fire` | Coin Shared at the Fire | `a_purse_comes_up_the_slope` | `no_coin_for_the_banners` | 2,8 | 35 | `market_stalls` | - | flag coin_taken; spoils_up(30); loyalty_down(10) | 25; x0 if loyalty < 40 |
| `the_fire_kept_for_the_throne` | The Fire Kept for the Throne | `the_hall_of_black_timber` | `a_fire_of_our_own` | 5,7 | 35 | `seal_royal` | shown to country Brakurg; avail is_subject | flag oath_kept; opinion OVERLORD oath_kept; event tally_man_from_cocanoor | 40; x2 if check zin_rules_is_historical |
| `a_fire_of_our_own` | A Fire of Our Own | `the_hall_of_black_timber` | `the_fire_kept_for_the_throne` | 7,7 | 35 | `banner_plain` | shown to country Brakurg | flag own_fire; loyalty_up(10); if is_subject: opinion OVERLORD oath_slighted | 10; x0 if check zin_rules_is_historical |
| `the_moot_of_the_heights` | The Moot of the Heights | `the_hall_of_black_timber` | - | 3,7 | 35 | `rune_stone` | shown to country Ghurgorak | flag luck_stones; loyalty_up(10); spoils_up(10) | 40 |
| `the_moot_names_the_season` | The Moot Names the Season | `no_coin_for_the_banners` / `coin_shared_at_the_fire` + `the_fire_kept_for_the_throne` / `a_fire_of_our_own` / `the_moot_of_the_heights` | - | 4,9 | 70 | `crown_iron` | - | flag moot_votes; loyalty_up(10); pp 75 | 40 |
| `a_bargain_in_meat` | A Bargain in Meat | `banners_sworn_at_the_fire` | - | 11,3 | 35 | `feast_table` | - | flag hire_open; raise_cap(2); hired +1; eq ogre_gear 50; refresh() | 40 |
| `a_pen_below_the_camp` | A Pen Below the Camp | `a_bargain_in_meat` | - | 11,4 | 70 | `quarry_stone` | - | bld bunker @capital; raise_cap(1); res kin 0.5x1 | 30 |
| `meat_by_the_season` | Meat by the Season | `a_pen_below_the_camp` | `the_guest_right_of_the_caves` | 10,5 | 35 | `herds` | - | flag contracts_seasonal; raise_cap(2) | 25; x2 if country Ghurgorak |
| `the_guest_right_of_the_caves` | The Guest-Right of the Caves | `a_pen_below_the_camp` | `meat_by_the_season` | 12,5 | 35 | `handshake_oath` | - | flag guest_right; raise_cap(1); loyalty_down(10); event ogre_at_the_fire | 20; x2 if country Brakurg |
| `ogres_in_the_van` | Ogres in the Van | `meat_by_the_season` | - | 10,6 | 35 | `giant_hammer` | - | flag ogre_van; res siege 0.5x1; xp 15 | 25 |
| `the_whole_clan_comes_down` | The Whole Clan Comes Down | `the_guest_right_of_the_caves` | - | 12,6 | 35 | `troll_club` | - | flag ogre_clan_settled; raise_cap(1); levies 5000; eq ogre_gear 100 | 25 |
| `the_meat_ledger` | The Meat-Ledger | `ogres_in_the_van` / `the_whole_clan_comes_down` | - | 11,7 | 35 | `scroll_treaty` | - | flag meat_ledger; pp 25 | 25 |
| `guards_for_the_rift_road` | Guards for the Rift Road | `the_meat_ledger` | - | 9,8 | 35 | `traders_road` | shown to country Ghurgorak | event caravan_wants_big_folk | 30 |
| `ogres_from_the_dark_forests` | Ogres from the Dark Forests | `the_meat_ledger` | - | 13,8 | 35 | `mountain_pass` | shown to country Brakurg | if exists The Darks: opinion The Darks meat_bargain; raise_cap(1); eq ogre_gear 100; spoils_down(15) | 30 |
| `the_big_folk_keep_faith` | The Big Folk Keep Faith | `the_meat_ledger` + `guards_for_the_rift_road` / `ogres_from_the_dark_forests` | - | 11,9 | 70 | `banner_black` | avail hired > 1 | flag ogre_host_sworn; raise_cap(1); eq ogre_gear 200; xp 20; refresh() | 40 |
| `the_first_pit` | The First Pit | `banners_sworn_at_the_fire` | - | 16,4 | 70 | `foundry_fire` | - | bld arms_factory @capital; flag pits_open | 40 |
| `the_pits_of_brakghum` | The Pits of Brakghum | `the_first_pit` | - | 15,5 | 35 | `ashen_waste` | shown to country Brakurg | bld arms_factory @random_owned; res arms 0.5x1; spoils_up(10) | 40 |
| `the_pits_of_urgratz` | The Pits of Urgratz | `the_first_pit` | - | 17,5 | 35 | `mine_cart` | shown to country Ghurgorak | bld arms_factory @random_owned; res arms 0.5x1; spoils_up(10); flag ogre_hauled | 40 |
| `blades_for_every_banner` | Blades for Every Banner | `the_pits_of_brakghum` / `the_pits_of_urgratz` | `iron_for_the_big_folk` | 15,6 | 70 | `orc_axe` | - | flag cast_blades; spirit banner_blades; eq arms 300 | 25; x0.5 if hired > 1 |
| `iron_for_the_big_folk` | Iron for the Big Folk | `the_pits_of_brakghum` / `the_pits_of_urgratz` | `blades_for_every_banner` | 17,6 | 70 | `giant_hammer` | - | flag cast_big_iron; spirit big_iron; eq ogre_gear 150; raise_cap(1) | 25; x2 if hired > 1 |
| `the_banner_armouries` | The Banner Armouries | `blades_for_every_banner` | - | 15,7 | 70 | `workshop_tools` | - | flag banner_armouries; bld industrial_complex @random_owned; loyalty_up(5) | 20 |
| `the_big_castings` | The Big Castings | `iron_for_the_big_folk` | - | 17,7 | 70 | `forge_anvil` | - | res siege 1x1; bld arms_factory @random_owned; eq ogre_gear 100 | 20 |
| `iron_by_the_load` | Iron by the Load | `the_banner_armouries` / `the_big_castings` | - | 16,8 | 35 | `roads_paved` | - | spoils_up(30); if country Ghurgorak & exists Mostok: opinion Mostok iron_buyers; if country Brakurg & exists Dark Gate: opinion Dark Gate iron_buyers | 25 |
| `cocanoors_share` | Cocanoor's Share | `blades_for_every_banner` / `iron_for_the_big_folk` | - | 19,7 | 35 | `seal_wax` | shown to country Brakurg; avail is_subject; avail raw: has_equipment = { zin_arms_equipment > 199 } | raw: add_equipment_to_stockpile = { type = zin_arms_equipment amo; OVERLORD: eq arms 200; opinion OVERLORD oath_kept; pp 50; flag share_paid | 30 |
| `the_deep_cast` | The Deep Cast | `the_banner_armouries` / `the_big_castings` + `iron_by_the_load` / `cocanoors_share` | - | 18,9 | 70 | `foundry_fire` | - | flag deep_cast; if spirit banner_blades: swap banner_blades>banner_blades_deep; if spirit big_iron: swap big_iron>big_iron_deep; bld arms_factory @capital; pp 50 | 30 |
| `the_season_horn` | The Season Horn | `banners_sworn_at_the_fire` | - | 23,4 | 35 | `war_drums` | - | flag raid_open | 50 |
| `wurgh_kennels` | Wurgh Kennels | `the_season_horn` | - | 23,5 | 70 | `horse_cavalry` | - | bld infrastructure @random_owned; eq mounts 200; res mounts 0.5x1 | 30 |
| `the_long_season` | The Long Season | `wurgh_kennels` | `the_home_season` | 22,6 | 35 | `compass_rose` | - | flag season_long | 25; x2 if country Ghurgorak |
| `the_home_season` | The Home Season | `wurgh_kennels` | `the_long_season` | 24,6 | 35 | `lantern_chain` | - | flag season_near | 25; x2 if country Brakurg |
| `past_the_last_smoke` | Past the Last Smoke | `the_long_season` | - | 22,7 | 35 | `scout_lantern` | - | flag far_targets; xp 20 | 25 |
| `fires_on_the_home_slope` | Fires on the Home Slope | `the_home_season` | - | 24,7 | 35 | `beacon` | - | flag home_beacons; bld bunker @random_owned; bld bunker @capital | 25 |
| `the_feast_after_the_tally` | The Feast After the Tally | `past_the_last_smoke` / `fires_on_the_home_slope` | - | 23,8 | 35 | `feast_table` | - | flag feast_at_tally; pp 25 | 30 |
| `banners_lent_to_cocanoor` | Banners Lent to Cocanoor | `past_the_last_smoke` / `fires_on_the_home_slope` | - | 21,8 | 35 | `alliance_rings` | shown to country Brakurg; avail is_subject | OVERLORD: timed lent_banners 180d; opinion OVERLORD banners_lent; spoils_up(15); loyalty_down(5); flag banners_lent | 30 |
| `the_toll_fires_of_the_rift` | The Toll-Fires of the Rift Road | `past_the_last_smoke` / `fires_on_the_home_slope` | - | 25,8 | 35 | `toll_house` | shown to country Ghurgorak | spoils_up(25); loyalty_up(5); if exists Mostok: opinion Mostok road_robbed; if exists Stabilo: opinion Stabilo road_robbed; flag rift_tolls | 30 |
| `the_season_that_is_sung` | The Season That Is Sung | `the_feast_after_the_tally` + `banners_lent_to_cocanoor` / `the_toll_fires_of_the_rift` | - | 23,9 | 70 | `hymn_choir` | avail seasons > 2 | flag season_sung; loyalty_up(10); spoils_up(20) | 30 |
| `the_gulmogh` | The Gulmogh | `the_moot_names_the_season` / `the_big_folk_keep_faith` + `the_deep_cast` / `the_season_that_is_sung` | - | 13,10 | 70 | `banner_league` | avail check moot_roaring; avail spoils > 29 | spoils_down(30); removes raid_season and home_fires, timed gulmogh 180d; levies 10000; xp 25; loyalty_down(30); flag gulmogh | 60 |
| `the_oath_cut_into_the_mountain` | The Oath Cut into the Mountain | `the_gulmogh` | `the_mountain_is_ours` | 10,11 | 105 | `rune_stone` | shown to country Brakurg; avail is_subject | OVERLORD: guarantee ROOT; flag oath_cut; bld bunker @capital; bld bunker @random_owned; opinion OVERLORD oath_kept; pp 100 | 40; x3 if check zin_rules_is_historical |
| `the_mountain_is_ours` | The Mountain Is Ours | `the_gulmogh` | `the_oath_cut_into_the_mountain` | 12,11 | 105 | `crown_broken` | shown to country Brakurg; avail check moot_roaring | if is_subject: opinion OVERLORD oath_broken; raw: OVERLORD = { end_puppet = ROOT }; flag mountain_ours; loyalty_up(15); bld bunker @capital; pp 100 | 5; x0 if check zin_rules_is_historical; x0 if not own_fire |
| `lords_of_the_rift_road` | Lords of the Rift Road | `the_gulmogh` | `the_ogre_court_of_the_heights` | 14,11 | 70 | `toll_house` | shown to country Ghurgorak | flag road_lords; spoils_up(30); pp 50; if exists Mostok: opinion Mostok road_guards | 30 |
| `the_ogre_court_of_the_heights` | The Ogre Court of the Heights | `the_gulmogh` | `lords_of_the_rift_road` | 16,11 | 70 | `giant_hammer` | shown to country Ghurgorak | flag ogre_court; raise_cap(1); levies 10000; eq ogre_gear 200; res kin 1x1 | 30; x2 if guest_right |
| `the_fire_that_is_kept` | The Fire That Is Kept | `the_oath_cut_into_the_mountain` / `the_mountain_is_ours` / `lords_of_the_rift_road` / `the_ogre_court_of_the_heights` | - | 13,12 | 70 | `beacon` | - | flag fire_kept; pp 100; calm 0.05; loyalty_up(10) | 40 |

## Spirits and lifecycle

Three slots hold every spirit of the tree, one spirit each, on both realms: the **camp** (the moot's mood and the ogres at the fire, nine forms), the **forge** (the cast fork and its deep form) and the **timed slot** (the season, the home fires or the Gulmogh, one at a time). A realm therefore never holds more than three focus-created spirits at once, lasting and timed counted together while a timed one runs.

| Slot | Key | Name | Modifiers | Held when |
| --- | --- | --- | --- | --- |
| Camp | `moot_sullen` | A Sullen Moot | stability -10%, army organisation -5% | no band hired; Loyalty below 30 |
| Camp | `moot_steady` | The Moot Holds | stability +5%, authority gain +5% | no band hired; Loyalty 30 to 69 |
| Camp | `moot_roaring` | A Roaring Moot | attack +10%, morale +10%, stability -5% | no band hired; Loyalty 70 or more |
| Camp | `moot_sullen_ogres` | A Sullen Moot and Ogres in the Camp | stability -10%, army organisation -5%, attack +5%, breakthrough +10%, supply use +5% | one or two bands (one with the oath); Loyalty below 30 |
| Camp | `moot_steady_ogres` | The Moot Holds and Ogres in the Camp | stability +5%, authority gain +5%, attack +5%, breakthrough +10%, supply use +5% | one or two bands (one with the oath); Loyalty 30 to 69 |
| Camp | `moot_roaring_ogres` | A Roaring Moot and Ogres in the Camp | attack +15%, morale +10%, stability -5%, breakthrough +10%, supply use +5% | one or two bands (one with the oath); Loyalty 70 or more |
| Camp | `moot_sullen_host` | A Sullen Moot and the Ogre Host | stability -10%, army organisation -10%, attack +10%, breakthrough +15%, supply use +10% | three or more bands (two with the oath); Loyalty below 30 |
| Camp | `moot_steady_host` | The Moot Holds and the Ogre Host | stability +5%, authority gain +5%, attack +10%, breakthrough +15%, supply use +10%, army organisation -5% | three or more bands (two with the oath); Loyalty 30 to 69 |
| Camp | `moot_roaring_host` | A Roaring Moot and the Ogre Host | attack +20%, morale +10%, stability -5%, breakthrough +15%, supply use +10%, army organisation -5% | three or more bands (two with the oath); Loyalty 70 or more |
| Forge | `banner_blades` / `banner_blades_deep` | Blades for Every Banner / Iron Under Every Banner | morale +5%, recruits +5% / morale +10%, recruits +5%, arms output +10% | after the cast fork; the deep form after *The Deep Cast* |
| Forge | `big_iron` / `big_iron_deep` | Iron for the Big Folk / The Deep-Cast Clubs | attack +5%, breakthrough +10% / attack +10%, breakthrough +10%, arms output +5% | the other side of the fork |
| Timed | `raid_season` | The Raiding Season | speed +10%, attack +5% | 90 or 120 days from the season's opening |
| Timed | `home_fires` | Fires on the Home Slope | speed +10%, attack +5%, core defence +10%, drift defence +10% | 60 days, in the home season (it carries the raid bonus too) |
| Timed | `gulmogh` | The Gulmogh | attack +10%, morale +10%, recruits +10%, will to war +5% | 180 days; it removes the season spirit, and the season gives none while it lasts |
| Timed modifier (given to the overlord) | `zin_kind_orc_warbands_lent_banners` (a dynamic modifier, not a spirit) | Banners of the Volcano Clans | attack +5%, army organisation +5% | 180 days, to Goldoroth's side; the realm itself never holds it, and it takes no idea slot there |

**Worst case, by realm** (from the focus, event and decision data, over every legal completion; the slots are checked by the scripts of the balance pass: every stage effect removes its whole slot and adds one spirit, the forge is one swap chain whose exclusive pair never coexists, and the timed slot is cleared by each starter):

| Realm | Camp (one of) | Forge (one of) | Timed slot (one of) | Held at most |
| --- | --- | --- | --- | ---: |
| Brakurg (BAU) | the nine `moot_*` forms | `banner_blades`, `banner_blades_deep`, `big_iron`, `big_iron_deep` | `raid_season`, `home_fires`, `gulmogh` | 3 |
| Ghurgorak (GHU) | the nine `moot_*` forms | the same four | the same three | 3 |

The lent banners stand on Goldoroth's side of the oath and are not Brakurg's. They are one timed spirit of this tree on the overlord's own count, which this file cannot see (open point below).

## Events

| n | Key | Title | Picture | Fired by | Options (effects) |
| ---: | --- | --- | --- | --- | --- |
| 1 | `challenger_in_the_ring` | A Challenger in the Ring | `generic_war` | `loyalty_down` when Loyalty falls below 25 | **Hear him out and name no day** (Loyalty -5). **Meet him in the ring tonight** (under the ring: Loyalty +25, authority +25; otherwise Loyalty +10, authority -25). **Buy his banners with spoils** (30 Spoils for Loyalty +15; with fewer, Loyalty -10). **Give him the lead of the next season** (`rival_leads` for 180 days, Loyalty +15, Spoils -10: every won raid then adds 5 Loyalty). |
| 2 | `stranger_with_a_purse` | A Stranger with a Purse | `generic_court` | *A Purse Comes Up the Slope* | **Feed him and send him down the slope** (Loyalty +5). **Take the purse for one banner** (Spoils +20, Loyalty -5, `banner_away` for 120 days: won raids take 5 less). **Take the purse and keep the stranger for questioning** (Spoils +40, Loyalty -15). |
| 3 | `ogres_walk_off` | The Ogres Are Not Content | `generic_wilds` | a short tally without the ledger | **Let them go home and say nothing** (a band leaves, Loyalty -5). **Feed them from the chiefs' own pots** (Loyalty -10, the bands stay). **Show them the fire-pots** (a band leaves, Loyalty +5, no hiring for 180 days). |
| 4 | `ogre_at_the_fire` | An Ogre at the Fire | `court_feast` | *The Guest-Right of the Caves* | **Let him sit and say nothing** (Loyalty -5). **Give him the oldest chief's seat** (Loyalty -15, cap +1, experience, `ogre_seated`: the meat-price is 5 less). **Feed him outside and call it a feast** (Spoils -10, one more band when the cap allows). |
| 5 | `caravan_wants_big_folk` | Guards for a Caravan | `strait_toll` | *Guards for the Rift Road* (Ghurgorak) | **Send him down with a promise to think about it** (nothing). **Lend him a band for a season** (a band goes, Spoils +25, Loyalty +5, opinion with Mostok). **Sell him the road-peace itself** (Spoils +35, Loyalty -10, `road_peace_sold`: +5 Spoils a tally, opinion with Mostok). |
| 6 | `tally_man_from_cocanoor` | The Tally-Man from Cocanoor | `generic_court` | *The Fire Kept for the Throne* (Brakurg) | **Argue the ledger down, line by line** (Loyalty +5, authority -25). **Pay the arrears in spoils** (Spoils -25, Loyalty -5, opinion). **Pay in iron** (200 arms, opinion). **Send him down the mountain with a boot behind him** (Loyalty +15, the throne's opinion falls). |

Every event's first option is the timeout default and the non-committal one. Every option has `ai_chance`.

## Opinion modifiers

`oath_kept` (+20, Cocanoor), `oath_slighted` (-20, 24 months), `oath_broken` (-50, 60 months), `banners_lent` (+25), `meat_bargain` (+15, with The Darks), `iron_buyers` (+15, Mostok or the Dark Gate), `road_robbed` (-30, 36 months, Mostok and Stabilo), `road_guards` (+20, Mostok).

## Decision families (for the decisions lane)

The tree writes no decisions. Each family opens with a flag; a later focus sharpens it with a second flag. Costs are in Spoils (S), authority (pp) or arms; the cooldowns are proposals. The effect named is the tree's declared effect, called with `call` and no arguments unless stated.

| Family (opens with) | Decision | Visible / available | What it does | Cost | Cooldown | AI use |
| --- | --- | --- | --- | --- | ---: | --- |
| Call the Moot (`moot_open`) | Feast at the Moot Fire | `moot_open`; `check can_feast` | `call zin_shared_orc_warbands_feast` | 20 S (spent by the effect) | 60 | when Loyalty is below 50 and S above 39; times 3 when Loyalty is below 30 |
| Call the Moot | Summon the Banners to the Hall | `moot_hall`; Loyalty below 70 and S above 9 | `call loyalty_up(15)`, 5 experience | 50 pp and 10 S | 120 | when Loyalty is below 40 and pp above 100 |
| Hire Ogres (`hire_open`) | Hire an Ogre Band | `hire_open`; `check can_hire` | `call zin_shared_orc_warbands_hire_band` | 15, 20 or 25 S by contract (spent by the effect) | 30 | when hired is below 2 and S above 39, then when a season is open; never above the cap |
| Hire Ogres | Send a Band Home | hired above 0 | `call dismiss_band` | none | 0 | when `tally_ready` and S is below 5 per hired band |
| Hire Ogres | Meat for the Pen | `meat_owed` | clears `meat_owed` | 20 S | 0 | whenever available and S above 24 |
| Fire the Pits (`pits_open`) | Fire the Pits | `check can_cast` | `call zin_shared_orc_warbands_fire_the_pits` | 20 S | 60 | when S is above 39 and a season is open or the realm is at war |
| Fire the Pits | Sell Iron by the Load | *Iron by the Load* done; 300 arms in stock | `call spoils_up(10)` and the loss of 300 arms | 300 arms | 90 | when arms above 600 and S below 40 |
| Open the Raid Season (`raid_open`) | Open the Raid Season | `check season_ready` | `call zin_shared_orc_warbands_open_season` | 50 pp, or 5 Loyalty (none in a roaring moot) with `moot_votes` | a month between a tally and the next opening (timed flag `turn_rest`, 30 days); otherwise gated by the unsettled flag | R: whenever available; Brakurg: when Cocanoor is at war or Loyalty is above 49 |
| Open the Raid Season | Raid a Near Target | `season_on`; a border state of a realm not allied with the overlord (Brakurg) or any neighbour (Ghurgorak) | outcome roll: 60 percent success, +20 in a roaring moot, -20 in a sullen one, +5 per hired band up to 15, +5 with `luck_stones`; success `call raid_won`, failure `call raid_failed` | none (a failure costs 5 S) | 30, three per season | R: whenever available |
| Open the Raid Season | Raid Beyond the Border | `far_targets`; `season_on`; a target two states away | as above with a 40 percent base and 20 more S on success | none | 45 | R: after a first near raid in the season |
| Open the Raid Season | Hire Out a Banner | `coin_taken`, `season_on`, not `no_coin` | `call spoils_up(20)`, `call loyalty_down(5)` | none | 60, once per season | R: when S is below 20 |
| Open the Raid Season | Take the Road Toll | `rift_tolls` (Ghurgorak); `season_on` | `call spoils_up(15)`, `road_robbed` on the caravan realm | none | 45 | R: whenever available |
| Open the Raid Season | Settle the Tally | `check tally_ready` | `call zin_shared_orc_warbands_settle_tally` | the meat-price and the throne's share (spent by the effect) | none | at once when available |

The season is therefore a loop: open it, raid inside its timer, settle the tally when the timer has run out, and only then open the next. The decisions lane may build the raids as native raids (`hoi4-native-raids`) if the live schema allows it; every outcome must end in `raid_won` or `raid_failed` so the three variables stay the single source of truth. Raid targets of Brakurg stay inside its own region (V behaviour).

## AI notes

- **Raiders (R, both realms).** The tree has no claim, core, war goal or annexation effect anywhere; the raid decisions are the only road to expansion. Focus weights favour the season (*The Season Horn* 50, the fork by realm: Ghurgorak ×2 for the long season, the ring and the open seats, Brakurg ×2 for the home season, the tally and the old banners). The pits and the ogres start at 40 and the branch heads at 40 to 60, so the season, the moot and the oath come first. The AI must hire two bands for *The Big Folk Keep Faith* and close three seasons for *The Season That Is Sung* (decision AI above); a focus whose gate cannot yet be met is not stranded, because every gate is reachable through a decision the R behaviour already takes.
- **Vassal (V, Brakurg under Goldoroth).** Under the oath the AI answers its overlord in its own region only: *The Fire Kept for the Throne* 40 (×2 historical), *A Fire of Our Own* 10 (0 historical), *Banners Lent to Cocanoor* 30, *The Oath Cut into the Mountain* 40 (×3 historical), *The Mountain Is Ours* 5 (0 under the historical rule, and 0 without `own_fire`: the AI never breaks the oath on a whim). Season opening in Brakurg waits for the overlord's war or a Loyalty above 49.
- **Free hold (Ghurgorak).** Loyalty matters more because there is no throne's warrant; the AI answers a sullen moot with a feast, then with the hall's summons, and meets a challenger in the ring when it rules by the ring (×2) and buys him when it has the spoils.
- The weights are a first proposal. The probability auditor's audit-patch-compare cycle has not run (handoff).

## Reward variety

| Kind | Where |
| --- | --- |
| Staged and swapped spirits | the three slots (camp, forge, timed) and the deep forms (*The Deep Cast*) |
| Timed spirits | `raid_season`, `home_fires`, `gulmogh` (one timed slot); the overlord receives the dynamic modifier `lent_banners`, which is no spirit |
| Buildings in named places | hall at the capital (*The Hall of Black Timber*), pens (bunker), the first pit (arms workshop at the capital), a second and a third pit at random owned states, an armoury, forts on the slopes, kennels (high road) |
| Research | `zin_cat_kin` (*A Pen Below the Camp*, the ogre court), `zin_cat_siege` (*Ogres in the Van*, *The Big Castings*), `zin_cat_arms` (the two pits), `zin_cat_mounts` (*Wurgh Kennels*) |
| Equipment | ogre gear (hires, the big iron, the clan, the court), arms (casts, the blades), mounts (kennels) |
| Opinion modifiers | eight, with Cocanoor, The Darks, Mostok, Stabilo and the Dark Gate |
| Variable moves | Loyalty, Spoils, hired, cap and seasons, all through declared effects |
| Flags that open decisions | `moot_open`, `hire_open`, `pits_open`, `raid_open`, and the sharpening flags of the table above |
| Events with different consequences | six, each with different costs and a different lasting flag |
| Diplomacy and politics | the overlord's guarantee (*The Oath Cut into the Mountain*), the end of the oath (*The Mountain Is Ours*), lent banners, the road's caravan princes |
| Levies and experience | the open seats, the clan, the Gulmogh, the court |

## Exploit review

- **Spoils loops.** Spoils come from raids (cooldown 30, three a season), tolls, sales and focuses; every sink (casts, hires, feasts) costs at least as much as it returns. A cast gives 10 arms per Spoil (15 after the deep cast, up to 20 with the ogres' hauling) and the iron sale pays 10 Spoils for 300 arms, which is 30 arms per Spoil, so casting and selling is always a loss and never a profit.
- **Loyalty farming.** A feast converts 20 Spoils into 10, 15 or 20 Loyalty and has a 60 day cooldown; Loyalty is capped at 100 (85 with the old banners) and a roaring moot has no reward beyond its spirit and the Gulmogh's gate, which then costs 30 Loyalty.
- **Hire loops.** A band is bought with Spoils and never refunded; seasonal contracts reset at the tally, and the meat-price is paid at the tally whether or not the bands fought; a band that cannot be paid for leaves.
- **Season loops.** A season cannot be opened while one is unsettled, and settling needs the timer to have run out, so the tally is paid once a season; the Meat-Ledger delays one short tally by a season, then the band leaves.
- **Route switching.** Every fork is mutually exclusive on both sides; the three spirit slots (camp, forge, timed) never exceed three, timed spirits included; the capstone rewards are one-time (flags and one-shot effects), and the realm focuses are hidden from the other realm.
- **Oath and equipment.** *Cocanoor's Share* is gated by 200 arms in stock (a requirement, not a debt); the oath's recurring share and its one-off payment cannot both be paid (`share_paid` ends the share).
- **Subject abuse.** *The Mountain Is Ours* needs a roaring moot, is exclusive with the oath's guarantee, and sets the overlord's opinion to a long -50.

## Route coverage

| Required route (brief) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Branch Warband Moot | A, 11 focuses, forks A3/A4, A7a/A7b, A8a/A8b | complete | realm variants Brakurg (2) and Ghurgorak (1) |
| Branch Ogre Hire | B, 10 focuses, fork B3a/B3b | complete | realm variants Ghurgorak (1) and Brakurg (1) |
| Branch Forge-Pits | C, 10 focuses, fork C3a/C3b | complete | pits of each realm, the oath's share for Brakurg |
| Branch Raid Season | D, 10 focuses, fork D3a/D3b | complete | Brakurg lends bands, Ghurgorak lights toll-fires |
| Mechanic: Loyalty of the Bands | `zin_shared_orc_warbands_loyalty`, tiers, challenger event | complete | |
| Mechanic: Hire | `zin_shared_orc_warbands_hired` and `hire_cap`, spoils cost, battle bonus by spirit | complete | the meat-price is paid at the tally |
| Subject against free | `is_subject` in `available` of A8a, C6, D6, Z2a; none in `allow_branch` | complete | Brakurg's free route is A8b and Z2b |
| Four decision families | `moot_open`, `hire_open`, `pits_open`, `raid_open` and the table above | specified | the decisions are not written here |
| R behaviour; V for Brakurg | AI notes; no claims, cores or wargoals | complete | |
| One real fork, a lasting flag or spirit and a capstone per branch | see the route plans | complete | |

## Balance pass of 9 November 2026

**Spirit cap.** The rule is three focus-created national spirits at once on any route, lasting and timed together.

| | Before | After |
| --- | --- | --- |
| Brakurg | 6: the moot, the ogres, the forge spirit, `raid_season`, `home_fires`, `gulmogh` (and `lent_banners` on the overlord) | 3: camp, forge, timed slot |
| Ghurgorak | 6: the same six | 3: camp, forge, timed slot |

Changes: the mood slot and the ogre slot became one camp slot of nine forms (the mood's modifiers and the ogres' added together, so the sum of the old pair is kept); the near season holds `home_fires` alone, which now carries the raid bonus of `raid_season` as well (the old pair ran together for the same 60 days); `open_season` and *The Gulmogh* clear the other season spirit before they add theirs, and the Gulmogh keeps the slot against a season that opens during it (the season's flags and raids run as before, it only gives no spirit meanwhile). The choice at every fork and every mechanic is unchanged.

**Decisions.**

| Decision | Before | After |
| --- | --- | --- |
| Sell Iron by the Load | 300 arms for 20 Spoils per 90 days (a profit once the casts gave 300 arms or more for 20 Spoils) | 300 arms for 10 Spoils per 90 days |
| Turn the Season | no cooldown | a month (flag `turn_rest`) between a tally and the next opening; the tally itself is never held back |

The other seven decisions keep their numbers: each has a cooldown or a rest flag and pays in the tree's own Spoils and Loyalty (the pits spend 20 Spoils for the arms, a hire spends 15 to 25 Spoils for 50 ogre gear and is capped by the contracts), none gives authority or levies (opening a season spends 50 authority or Loyalty), and arms and ogre gear are always bought with Spoils. No AI weight was touched; the weight of *Turn the Season* reads `season_ready`, which the new rest does not change.

### Grants to another country

*Banners Lent to Cocanoor* gave the overlord the timed spirit `lent_banners`. The overlord is whoever holds Brakurg at the time (Goldoroth by default), and Goldoroth's own tree (`docs/design/focus/goldoroth.json`) creates 35 spirits, so no count of this tree can show that the overlord stays at three. The grant is therefore a timed dynamic modifier, `zin_kind_orc_warbands_lent_banners` (attack +5%, army organisation +5%, 180 days; `common/dynamic_modifiers/zin_kinds_a.txt`), with the numbers the spirit had. A dynamic modifier holds no idea slot, so the overlord never holds a fourth spirit however many it already has. The focus effect is one `raw` block, `add_dynamic_modifier = { modifier = zin_kind_orc_warbands_lent_banners days = 180 }`, under `OVERLORD`.

| | Before | After |
| --- | --- | --- |
| Overlord, route with three spirits | 4 for 180 days | 3 |
| Overlord, tooltip | a national spirit | a timed modifier of the same size |

### Equipment pace

Vanilla reference (`common/decisions`, measured on the 136 vanilla decisions that add equipment): the repeating purchases grant about ten vanilla battalions' worth (a vanilla infantry battalion needs 100 infantry equipment) per grant: CHL 1000 infantry equipment per 56 days at 50 authority, ETH 2000 per 30 days at 50, BUL five purchases at 90 days, POR 100 per 90 days at no price, DEN 2500 per 180 days at 25. ZIN battalions need less (arms 50, grave arms 60, troll and ogre gear 40, mounts 80 on average of `common/units`), so a grant is counted in battalions' worth (BE) and held to the rule of `data/focus_kinds_a_equipment.json`: at most 10 BE per grant, a cooldown of at least 56 days, a price of at least 5 authority per BE (never under 25). Every amount below is a script constant of the set `zin_kind_equipment` (`common/script_constants/zin_kind_equipment.txt`); `checkEquipment` in `tools/content/modules/focus_kinds_a.mjs` fails the build when a grant breaks the rule.

| Decision | Before | After |
| --- | --- | --- |
| Fire the Pits | 0 authority and 20 Spoils per 60 days; 200 arms (+100 deep cast, +100 hauling) = at most 8.0 BE, or 100 ogre gear (+50 hired, +100 deep cast) and the 100 hauling arms = 8.25 BE | 50 authority and 20 Spoils per 60 days; the same amounts, now the constants `orc_blades`, `orc_blades_deep`, `orc_big_iron`, `orc_big_iron_hired`, `orc_big_iron_deep`, `orc_plain_cast`, `orc_ogre_hauled` |
| Hire an Ogre Band | 50 ogre gear per hire (1.25 BE), capped by the contracts | the same, constant `orc_hire_gear` |

Fire the Pits sat under the vanilla amount per grant (8 to 8.25 BE against 10) and on its cooldown (60 against 56) but was the one repeating grant that cost no authority at all; it now costs 50 (5 per BE at 10 BE), as CHL does for 10 BE. Amounts and cooldown are unchanged, so six casts a year give at most 50 BE, under the 65 BE a year of CHL's decision. No AI weight was changed.

## Names coined

New proper nouns, coined in the Orcish of `docs/specs/02_lore/06_languages.md` (the word *ghash* is not used in any name): **Zhagruk** (the ogre clan-head of event 4; *zhag* tusk, *ruk* blood), **Nugdurg** (the ogres' cave-hold; *nug* low, *durg* hold), **Brakghum** (the great pit on the Fire-Mountain's flank; *brak* forge, *ghum* smoke), **Urgratz** (the pit-hold in the Reeto caves; *urg* pit, *ratz* ford), **Gulmogh** (the great gathering of the clans; *gul* clan, *mogh* great) and **Skargnagh** (the song of the three seasons; *skarg* sword, *nagh* night). None is in `docs/design/world_names.json` or the vault. The scar-post, the ring, the moot-fire, the meat-price and the tally-man are plain English compounds; Ember-Night, Fire-Speakers, charm-wives and the Rift Road are the lore's own words.

## Simplifications, omissions and open points

- *Banners Lent to Cocanoor* gives the overlord a timed dynamic modifier of 180 days (see the balance pass, grants to another country), so the overlord's own spirits are not touched.
- A cast of the pits is paid in Spoils (20) and, since the equipment pass, 50 authority (see the balance pass, equipment pace); Spoils come cheap from raids, so arms stay a paid but not a scarce good.
- The decisions are specified, not written (K94 sets them for the decisions lane); the raids' outcome rolls and targets are specified there.
- The values have no scripted GUI readout; the focuses' tooltips explain every move, the spirit's name shows the tier, and the focuses show the raw variable test in their requirements where they read one (as the small-folk tree does). A readout is a task for the interface lane.
- *The Mountain Is Ours* ends the oath with one `raw` effect (`OVERLORD = { end_puppet = ROOT }`, as the Goldoroth tree's own break does); 14 raw blocks stand in the declared effects and the focuses (arithmetic on temporary variables, one equipment loss, one condition on stockpiles); the shared tier has no raw limit.
- The tree names no ruler of Goldoroth; it follows K79 by speaking of the throne at Cocanoor and the tally-man.
- Icons are all catalogue keys; the per-focus plates are the subjects of the icon file.
- The layout tool relocates the coordinates; the long connectors into *The Gulmogh* are real convergences of four capstones. The focus renderer and the probability analyser were not run for this tree.
- The ogre gear and the siege and kin research categories are the ones the Goldoroth and Dark Lands trees already use.

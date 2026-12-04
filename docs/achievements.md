# The achievements of Aoaz

ZIN has 177 achievements: the deep past's nine and 168 more, across every great realm, many smaller realms, the peoples, the great mechanics, the first wars and feats of map and war.
The owner asked for them on 27 November 2026 (answer 230 in `docs/specs/owner_answers_20261121.md`): "This is a total conversion mod, it should have tons of achievements."
He set two rules on the first page (answer 241): "achievements should be meaningful and not that you get tons of them by not doing anything. And you shouldn't get einar achievements if you don't even know about him in a campaign."

## What the player sees

Each achievement has a name of Aoaz's own, a one-sentence description of what to do, and a 64 × 64 icon in three states (earned, not yet earned, and not possible in this game).
The engine lists mod achievements in the career profile.
The interface currently hides that list: the main-menu achievement corner, the career profile entry and the pause-menu achievement button are parked off-screen under `docs/specs/07_interface/06_career_honours.md` (its open question 1), so the achievements are tracked and earned but cannot be seen until an interface lane shows them again.

## The two rules (answer 241)

1. **A deed of the player's own.** Every achievement asks for at least one thing only the player's realm can do, so a hands-off run (no focus taken, no decision, every event left to its first option, no war declared) earns none. A deed is one of: a completed focus; a country flag or cosmetic tag set in a focus, a decision, a scripted effect such a block calls (three calls deep), an event option that is not the first, or the realm's own war declaration; a place taken that the realm did not hold at the start (the `possible` block guards it with `NOT = { any_controlled_state = { <site> = yes } }`) or another realm's seat; growth from a small start (`possible` caps the start size); or being the realm whose hunters slay the Deliverer. Endings, world flags and dates only ever join a deed, never stand for one. `deedIndex` and `isDeedLine` in the module decide it, and the build and the test both refuse an achievement without one.
2. **Knowing the figure.** An achievement that reads Einar, his company or the watch also asks `zin_ach_knows_einar`, a scripted trigger generated from `knowledge` in the data (`common/scripted_triggers/zin_achievements.txt`). It is true when the realm has met him, heard his tale or dealt with him: a flag of the journey, the watch (`zin_watch_heard_tale`, `zin_watch_knows_name`) or a court that took him in, a regard he holds for the realm (`zin_einar_regard`), or a place in the watch. A truth once learned stays learned. The deep past's nine already ask for the realm's own discoveries (`zin_deep_*` country flags).

## How it works

1. **One registry.** `common/achievements/zin_achievements.txt` holds every achievement under one `unique_id`, `zin_aoaz`, as the skill `hoi4-feature-assets` (references/achievement-icons.md) asks. The deep past's module (`modules/deep_past.mjs`) still writes its nine into its own staged file; `modules/achievements.mjs` merges them unchanged into the registry and drops the separate file.
2. **Data.** `tools/content/data/achievements.json` is the only source: sections, and for each achievement its id (`zin_ach_<key>`), name, description, difficulty (`easy`, `medium`, `hard`, `very_hard`, `legendary`), the realm or people it belongs to, the eligible realms (`for`), optional extra `possible` lines, the `happened` condition as script lines, an optional `hidden` mark, and the icon subject.
3. **Who may earn it.** Every achievement is possible only from the 4A 1748 start (`has_start_date < 1748.3.2`, like the deep past's). `for` is `"any"`, a list of tags, or `{ "people": [...] }`, which the builder turns into every realm of those peoples on the roster at build time, so a realm added to a people later is eligible with no edit here. Extra `possible` lines can ask for the start (for example a realm of one state).
4. **When it is earned.** `happened` is checked by the engine in the player's country scope. Conditions read only what the mod's script sets: global and country flags, completed focuses, cosmetic tags, global variables, event targets, site triggers (`zin_is_site_*`, `zin_is_region_*`, `zin_controls_sea_central`) and documented engine triggers. No state id is ever written, because the map import renumbers states; places are read through the site triggers and realm capitals.
5. **Text.** `localisation/english/zin_achievements_l_english.yml` holds `<id>_NAME` and `<id>_DESC` for the 168 (the deep past's nine keep theirs in `zin_deep_past_l_english.yml`).
6. **Checks.** The build (`build.mjs`, after the decision conditions) stops when an achievement has no deed, reads Einar without the knowledge trigger, or reads a flag, focus, decision, idea, tag, scripted trigger, variable or event target that nothing in the finished tree sets or defines, so a renamed hook can never leave an achievement unearnable in silence. `tools/content/achievements.test.mjs` runs the same check on the applied tree, checks every trigger against the installed `documentation/triggers_documentation.md` and every `check_variable` value against `dynamic_variables_documentation.md`, and checks the data, the registry, the text and this page.

## How it meets other systems

- **Endings** (`common/scripted_effects/zin_world_tension.txt`, `zin_world_reach_ending`): one achievement per ending reads its `zin_ending_*` flag, tied to the realm that brings it (for the Lost Cause, the realm whose court crowns Einar, `zin_aenor_einar_crowned_here`).
- **The fall of Aenor and the Oak Oath** (`mech_aenor`, `zin_oak`): `global.zin_oak_sworn`, `zin_oak_oath_sworn`, `zin_oak_chartered_by_sword`, the Kingdom of Light's cosmetic tag, the Golden King's flags.
- **Einar, the watch and Afrit** (`mech_einar*`, `mech_afrit`): the coronation, the company, the Banner, the four stolen things, the hunter's event target `zin_afrit_slayer`.
- **The dark powers** (`mech_volgan`, `mech_zol`, `mech_waking`, `mech_yeldenne`): Volgan's body, Nafeher, Kusven, the rising, Horos and Glo.
- **The first wars** (`modules/first_wars.mjs`): each war's `zin_first_war_*` flag and the enemy seat taken through its site trigger before a date.
- **Focus trees**: capstones of the thirteen great trees, the regional trees and the shared trees of the peoples; the thirteen creature kinds read their `zin_shared_<kind>_ending_*` flags, which those trees set for this purpose.
- **Icons** (`modules/achievement_art.mjs`): the importer accepts every id of the registry; the art manifest lists the drawn ones.

## Icons

The engine reads three DDS files per achievement by its id; no `spriteType` is registered (vanilla registers none either).

| File | State |
| --- | --- |
| `gfx/achievements/<id>.dds` | earned (colour) |
| `gfx/achievements/<id>_grey.dds` | possible, not yet earned |
| `gfx/achievements/<id>_not_eligible.dds` | not possible in this game |

All are 64 × 64, made through `hoi4-imagegen` (family `achievement`, gpt-6-luna on the owner's ChatGPT sign-in, one icon per request), processed by the tool with the supplied template backgrounds and overlay, imported with `node tools/content/modules/achievement_art.mjs import <selection.json>` (which writes `art/source/achievement/imagegen/` and `art/source/achievement_art_manifest.json`), and recorded in `art/source/provenance.jsonl`.
The subject of every icon is the `icon` field of the data; the assets lead's list is `docs/plans/achievements/icon_subjects.json`.
The deep past's 27 files are drawn; the 504 files of the other 168 are pending until the first ten are accepted. Each icon is drawn one per request (answer 232).

## Future plans

- Show the achievements in the interface (career profile and the two buttons), which is an interface lane's work.
- Add achievements for the Einar's Watch roles once the watch records which realm turned, sold or freed him (its spec lists eight that need a country-level record).
- Add the Aenor plans' *Every Bell Still Rings*, *The Gilt Holds* and *The Lamp's Shore* when the old temples and ring B are named in script.
- Use the epilogue's winner markers (`common/scripted_effects/zin_ending.txt`) to give the judged endings a stricter holder.
- Add the roster-v2 realms when the new map ships; the build's check will name any tag or flag the new roster drops.

## The catalogue

Generated from `tools/content/data/achievements.json`; the test checks that every id is listed here.

### The Ends of the Age (9)

One for each ending of the age, earned by the realm that brings it.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_the_heir_comes_home` | The Heir Comes Home | any realm that crowns Einar | hard | Swear to Einar yourself, crown him King of Aenor in your own court, and let the age end with the Lost Cause. |
| `zin_ach_ash_over_parim` | Ash Over Parim | Puvulan | very hard | As Volgan's Puvulan, raise a host greater than the First Age and end the age as the Children of Volgan: Parim in your hand or a client's, the body unbroken, the heir uncrowned. |
| `zin_ach_ashes_make_a_throne` | Ashes Make a Throne | the Worshipdom | very hard | As the Worshipdom, proclaim the Deliverer chosen of the One God and see him rule Aoaz from the Ashen Throne. |
| `zin_ach_not_one_bell_rings` | Not One Bell Rings | Umbravel | legendary | As Umbravel, march death south and let the dead hold the world until the Silent World falls on Aoaz. |
| `zin_ach_the_gilt_never_fades` | The Gilt Never Fades | Aenor | very hard | As Aenor, make the Golden King reborn in glory, keep him alive and on his throne, and see the age judged for the Golden Court. |
| `zin_ach_both_shores_of_the_strait` | Both Shores of the Strait | Lerendor | hard | As Lerendor, choose supremacy over the Treaty of the Narrow Strait, build the Leren hegemony, and end the age as master of both shores. |
| `zin_ach_a_western_hand_on_parim` | A Western Hand on Parim | Gunwyn | hard | As Gunwyn, cross the sea, rule Parim as the Western Regency, and end the age with a western crown over the lake. |
| `zin_ach_one_east_no_false_god` | One East, No False God | Noris or Stabilo | hard | As Noris or Stabilo, unite the East under your own seat with the Deliverer dead or never its king. |
| `zin_ach_the_long_summer_of_parim` | The Long Summer of Parim | Aenor | hard | As Aenor, make the kingdom of plenty, let no power end the age before its time runs out, and hold Parim and eighty states when it does. |

### The Fall of Aenor (13)

The crowns, the Oak Oath, the Lamp and the court.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_one_oak_many_crowns` | One Oak, Many Crowns | any realm of the fall | very hard | Swear to Einar, then take the Oak Oath while twelve crowns stand sworn under the Moot Tree, and not one of them brought in by the sword. |
| `zin_ach_the_lamp_over_the_lake` | The Lamp Over the Lake | the Worshipdom | very hard | As the Worshipdom, proclaim the Kingdom of Light before 4A 1757 and hold Parim and Selen with eight sworn realms beneath you. |
| `zin_ach_the_mask_before_the_feast` | The Mask Before the Feast | Aenor | very hard | As Aenor, find the hidden hand and tear the Deliverer's mask off before the Kingdom of Light is proclaimed, keep the Golden King alive, and still hold Parim in 4A 1756. |
| `zin_ach_parim_alone` | Parim Alone | Aenor | very hard | As Aenor, keep a crown for no king, come through the War of the Last Crowns with five states or fewer and without the Lamp, and crown Einar in Parim yourself. |
| `zin_ach_no_crack_in_the_gilt` | No Crack in the Gilt | Aenor | hard | As Aenor, make the Oath reborn and reach 4A 1758 with forty states or more and the union never broken by the Great Crack. |
| `zin_ach_the_king_who_lived` | The King Who Lived | Aenor | very hard | As Aenor, find the poison in the cup, expose the plot against the Golden King, and keep him alive past the last day of 4A 1759. |
| `zin_ach_died_in_his_bed` | Died in His Bed | Aenor | hard | As Aenor, set the King's tasters at his table and keep the Council from him until he dies of old age. |
| `zin_ach_the_remount_paid` | The Remount Paid | Konori | hard | As Konori, wear the crown of grass and iron, win the old grudge with Hunhun by bringing it under you or ending it, and swear the Oak Oath. |
| `zin_ach_the_prince_who_waited` | The Prince Who Waited | Arcedor | very hard | As Arcedor, take Parim after the Kingdom of Light is proclaimed and kneel to no lamp. |
| `zin_ach_two_fields_and_a_crown` | Two Fields and a Crown | an Oath dominion of two states | very hard | Start as an Oath dominion of two states or fewer, swear the Oak Oath before 4A 1758, and hold six states of your own. |
| `zin_ach_kneeling_without_a_blow` | Kneeling Without a Blow | the Worshipdom | hard | As the Worshipdom, have the King kneel to the Deliverer before 4A 1755, before a single sword is drawn in the Middle Lands. |
| `zin_ach_the_free_dominions` | The Free Dominions | Noleksun | hard | As Noleksun, raise the league of the free dominions and stand free of every crown at the coronation. |
| `zin_ach_a_voice_for_the_oath` | A Voice for the Oath | Selen | hard | As Selen, speak for the Oath's realms, keep Harion's heirs, and hide the stranger until his name is known. |

### The Great Realms (19)

One road for each great power off the beaten path.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_not_a_step_north` | Not a Step North | Mirolon | very hard | As Mirolon, never let the Ember host take the realm, see Volgan's body broken, and stand free in 4A 1758 as the Free South. |
| `zin_ach_out_of_the_shadow` | Out of the Shadow | Goldoroth | hard | As Goldoroth, be freed from Zol's shadow and make the King's Peace instead of the endless horde. |
| `zin_ach_every_bar_at_its_hearth` | Every Bar at Its Hearth | Dondor | hard | As Dondor, answer the War of the Hearth-Iron by taking Cocanoor, the dark king's own seat, before 4A 1752. |
| `zin_ach_the_runaways_come_home` | The Runaways Come Home | Coldor | hard | As Coldor, raise One Banner of the Ice and bring Melkgard to heel, as a subject or gone, before 4A 1754. |
| `zin_ach_under_one_bough` | Under One Bough | the Magical Forest | hard | As the Magical Forest, raise the Kindred of the Woods, lead it, and see the woods endure with no feud between Herrodon and Andos Enda. |
| `zin_ach_lerion_sees_the_crowning` | Lerion Sees the Crowning | Gala | very hard | As Gala, keep High Lord Lerion alive until Einar is crowned. |
| `zin_ach_the_servant_stays` | The Servant Stays | Umbravel | very hard | As Umbravel, set your servants to war, send Kusven forth, and never let him be forced back, to the last day of 4A 1759. |
| `zin_ach_the_old_alliance_kept` | The Old Alliance Kept | Lerendor | hard | As Lerendor, honour the Treaty of the Narrow Strait when Aenor calls, and never withdraw from it. |
| `zin_ach_ships_for_the_old_enemy` | Ships for the Old Enemy | Gunwyn | hard | As Gunwyn, weigh the warning from the east, choose the relief, and sail to the defence of Aenor, the realm the West hated longest. |
| `zin_ach_the_plain_goes_dark` | The Plain Goes Dark | Goldoroth | very hard | As Goldoroth, raise a horde without end and hold the Dondor plain and its seat in 4A 1755. |
| `zin_ach_master_of_the_clans` | Master of the Clans | Goldoroth | hard | As Goldoroth, become master of every orc clan of the Fire-Mountain and make Goldoroth one kingdom. |
| `zin_ach_the_houseless_king` | The King Without a House | Coldor | very hard | As Coldor, give the stranger from the ice provisions and a guard, and see him crowned in the south. |
| `zin_ach_fire_and_charter` | Fire and Charter | Coldor | hard | As Coldor, bring Melkgard to swear to the Kept Fire and leave the Cold Lands at peace. |
| `zin_ach_the_road_oath` | The Road-Oath | Noris or Stabilo | medium | As Noris or Stabilo, make the caravan peace or free the roads, end the rivalry with the Road-Oath, and keep it until the coalition forms. |
| `zin_ach_the_east_turns_west` | The East Turns West | any eastern realm | very hard | Lead the eastern coalition and turn it west across the Rift. |
| `zin_ach_the_mirror_still_speaks` | The Mirror Still Speaks | Gala | hard | As Gala, guard the Courtyard of Rain so well that the Mirror of First Rain is never stilled, to 4A 1758. |
| `zin_ach_the_shadowless_noon` | The Shadowless Noon | the Lands of Light | medium | As the Lands of Light, raise the Shadowless Noon and be first among the sun realms. |
| `zin_ach_kingson_never_falls` | Kingson Never Falls | Kingson | very hard | As Kingson, hold the gate on your plateau beyond the Wall, never bow, and stand free on the last day of 4A 1759. |
| `zin_ach_shield_of_the_fallen_south` | Shield of the Fallen South | Herez | very hard | As Herez, shelter Mirolon after it falls, and stand as the southern shield of the Oath when the age ends. |

### Feats of Map and War (11)

Challenges any realm may try.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_from_one_hearth` | From One Hearth | any realm of one state | very hard | Start with a single state and rule twenty before the age ends. |
| `zin_ach_four_seats_in_one_hand` | Four Seats in One Hand | any realm | legendary | Hold Parim, Nafeher, Šodolôro and Furvior at the same time. |
| `zin_ach_master_of_the_crown_sea` | Master of the Crown Sea | any realm | hard | Hold naval control of the central sea while you hold Parim. |
| `zin_ach_every_road_pays_toll` | Every Road Pays Toll | any realm | very hard | Hold a state on each of the five great roads: the salt road, the gold road, the rift road, the lake road and the sand road. |
| `zin_ach_the_great_wall_walker` | Walker on the Wall | any realm | very hard | Start without a foot on the Great Wall of Aenor, then hold every state of it at once. |
| `zin_ach_both_shores_of_the_rift` | Both Shores of the Rift | any realm | hard | Hold land on both shores of the Rift Sea at once. |
| `zin_ach_every_lake_port` | Every Lake Port | any realm without a lake port | very hard | Start without a single port of the Great Lake, then hold every one of them at once. |
| `zin_ach_the_dragon_mountain` | The Dragon Mountain | any realm | very hard | Hold Dragon Mountain, the roost the elves alone may command. |
| `zin_ach_a_hundred_states` | A Hundred Holds | any realm of fewer than thirty states | very hard | Start with fewer than thirty states and rule a hundred before the age ends. |
| `zin_ach_a_small_realm_to_the_end` | Small and Unbowed | any realm of three states or fewer | hard | Start with three states or fewer and stand free, with ten states of your own, when the age ends. |
| `zin_ach_the_seats_of_the_great` | Seats of the Great | any realm | legendary | Hold Parim, Lorvik, Fandanar, Furvior and Postondoroth at once. |

### The Heir and the False God (13)

Einar, his company, the watch, Afrit and his stolen things.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_none_left_on_the_road` | None Left on the Road | any realm that crowns Einar | legendary | Swear to Einar, crown him in your own court with his company living, and Golbran and Varner both alive to see it. |
| `zin_ach_the_cliff_never_came` | The Cliff Never Came | any realm that crowns Einar | very hard | Swear to Einar and crown him in your own court without his ever being cast down or lost. |
| `zin_ach_the_banner_without_a_king` | The Banner Without a King | any realm | legendary | After the heir falls and the Banner is raised, be the realm whose hunters slay the Deliverer. |
| `zin_ach_the_false_god_falls` | The False God Falls | any realm | very hard | Hunt the Deliverer down outside the palace and be the realm that ends him. |
| `zin_ach_four_stolen_things` | Four Stolen Things | any realm sworn to Einar | very hard | Stand in Einar's coalition while the Deliverer loses all four of his stolen things: the ring, the crown, the bracelet and the necklace. |
| `zin_ach_the_giants_stood_with_him` | The Giants Stood With Him | Hirolon | hard | As Hirolon, stand with Einar when it matters and see him crowned with your host unbroken. |
| `zin_ach_a_harbour_in_the_storm` | A Harbour in the Storm | Adel | medium | As Adel, give the stranger a safe harbour from the storm and live to hear him crowned. |
| `zin_ach_the_door_of_rain_stays_shut` | The Door of Rain Stays Shut | Gala | very hard | As Gala, let no word leave Gala, turn the stranger away from the Courtyard of Rain, and see the age end on any road but the Lost Cause. |
| `zin_ach_leren_steel_for_the_heir` | Leren Steel for the Heir | Lerendor | hard | As Lerendor, send your companies to the heir, restore the old alliance, and see him crowned. |
| `zin_ach_caravans_for_the_heir` | Caravans for the Heir | any eastern realm | medium | Send eastern companies to fight under Einar and see him crowned. |
| `zin_ach_the_war_king_lays_it_down` | The War-King Lays It Down | Gunwyn | medium | As Gunwyn, follow the stranger as war-king, make the Grey Ford truce lasting, and build the Western Peace. |
| `zin_ach_the_seat_stays_empty` | The Seat Stays Empty | Oxur | hard | As Oxur, teach that Elzon will not rise, raise the Red Host, and owe Puvulan nothing. |
| `zin_ach_not_his_seat` | Not His Seat | Noris | medium | As Noris, refuse the Deliverer's eastern crown and close the temple houses. |

### The Dark Powers (17)

Volgan, Umbravel, Glo and the things that wake.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_nafeher_never_burns` | Nafeher Never Burns | Puvulan | very hard | As Puvulan, keep Volgan's body whole and Nafeher in your hand through 4A 1759, and make the Dominion endure. |
| `zin_ach_the_ember_shields_the_living` | The Ember Shields the Living | Puvulan | very hard | As Puvulan, take the champion's road and stand at war against Umbravel's dead. |
| `zin_ach_the_dead_reach_lorvik` | The Dead Reach Lorvik | Umbravel | very hard | As Umbravel, march death south and take Lerendor's seat. |
| `zin_ach_nothing_lands_at_lorvik` | Nothing Lands at Lorvik | Lerendor | hard | As Lerendor, keep the watch on the black sea so well that Zol's dead never rise beyond the Dead Lands before 4A 1760. |
| `zin_ach_two_foes_one_wall` | Two Foes, One Wall | Goldoroth | hard | As Goldoroth, face the dead on the dark shore and make a truce with Dondor against them while both crowns still stand. |
| `zin_ach_the_hall_unbroken` | The Hall Unbroken | Pertolor | very hard | As Pertolor, keep the unyielding hall, and see Horos endure every attack upon it. |
| `zin_ach_the_green_heart_sleeps` | The Green Heart Sleeps | Coldor | hard | As Coldor, keep watch on Mp'E and see Glo sealed away from every hand. |
| `zin_ach_a_stolen_heart` | A Stolen Heart | any realm | very hard | Go to war for Glo, see Horos fall, and hold the castle's hall yourself. |
| `zin_ach_varner_walks_home` | Varner Walks Home | the Magical Forest | very hard | As the Magical Forest, seek the wizard, raise the old wards, and keep Varner alive until Einar is crowned. |
| `zin_ach_the_refusal_broken` | The Refusal Broken | the Magical Forest | hard | As the Magical Forest, march the Kindred out of the woods and see Volgan's body broken. |
| `zin_ach_the_dead_north_taken` | The Dead North Taken | any living realm | legendary | Take Šodolôro, the seat of Zol's most loyal servant. |
| `zin_ach_nafeher_burns` | Nafeher Burns | any realm but Puvulan | very hard | Take Nafeher, Volgan's seat, before the War of the Last Crowns begins. |
| `zin_ach_cinders_owe_no_one` | Cinders Owe No One | Khorvrath | hard | As Khorvrath, hold a court of your own outside the Southern Dominion. |
| `zin_ach_dolon_for_dolon` | Dolon for Dolon | Dolon | hard | As Dolon, put Dolon first, leave the Dominion, and still stand in 4A 1758. |
| `zin_ach_a_crown_not_a_chain` | A Crown, Not a Chain | Nezer | hard | As Nezer, wear a crown and not a chain: stand outside the Dominion with the Ember Coast enduring. |
| `zin_ach_every_bargain_kept` | Every Bargain Kept | the Nether | medium | As the Nether, keep every bargain and make the halls answer to one throne. |
| `zin_ach_the_forest_follows_the_heir` | The Forest Follows the Heir | the Bloody Forest | very hard | As the Bloody Forest, Zol's beasts, turn to the heir's side and see him crowned. |

### The First Wars (7)

The four wars that burn on the first day.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_the_iron_road_ends_at_notbuton` | The Iron Road Ends at Notbuton | Goldoroth | hard | As Goldoroth, win the War of the Hearth-Iron by taking Notbuton before 4A 1751. |
| `zin_ach_the_grey_ford_is_ours` | The Grey Ford Is Ours | Gunwyn | hard | As Gunwyn, answer the War of the Grey Ford by taking Girdon's own seat before 4A 1752. |
| `zin_ach_the_river_will_not_bend` | The River Will Not Bend | Girdon | hard | As Girdon, answer the War of the Grey Ford by taking Gunwyn's own seat before 4A 1752. |
| `zin_ach_the_eighth_well_runs_dry` | The Eighth Well Runs Dry | Stabilo | very hard | As Stabilo, win the War of the Seven Wells by taking Furvior before 4A 1753. |
| `zin_ach_the_bronze_ox_falls` | The Bronze Ox Falls | Noris | very hard | As Noris, win the War of the Seven Wells by taking Postondoroth before 4A 1753. |
| `zin_ach_the_runaway_crown` | The Runaway Crown | Melkgard | very hard | As Melkgard, win the War of the Runaways by taking Fandanar, the seat of the Kept Fire, before 4A 1752. |
| `zin_ach_the_iron_hall_rules_the_ice` | The Iron Hall Rules the Ice | Melkgard | very hard | As Melkgard, rise as the heirs of Isenmar and bring Coldor under you, or end it. |

### Realms of the Lands (41)

One for many of the smaller realms, each on its own road.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_the_forges_of_kradlon` | Arms for the West | Kradlon | easy | As Kradlon, charter the guilds and arm the West before 4A 1752. |
| `zin_ach_bread_for_the_host` | Bread for the Host | Lambin | medium | As Lambin, feed the war-king's host and keep the Downs your own. |
| `zin_ach_the_highest_bidder` | The Highest Bidder | Buldor | medium | As Buldor, sell your companies to the highest bidder and bring them all home again. |
| `zin_ach_under_parims_charter` | Under Parim's Charter | Corogon | hard | As Corogon, the one loyal settlement, keep Parim's charter and send relief from the south sea. |
| `zin_ach_the_five_towns_stand` | The Five Towns Stand | Blackton | medium | As Blackton, owe neither master nor tribute and keep the five towns standing to 4A 1755. |
| `zin_ach_the_silver_hoard` | The Silver Hoard | the Troll Forest | easy | As the Troll Forest, gather the silver hoard and answer to no one. |
| `zin_ach_bordags_feast` | Bordag's Feast | Bordon | easy | As Bordon, hold Bordag's feast and lay the milestones of iron. |
| `zin_ach_the_strait_watch` | One Shore, One Watch | Dondor | hard | As Dondor, hold the Dark Strait watch and the shield of the plain, and see Goldoroth freed. |
| `zin_ach_the_court_of_the_north` | The Court of the North | Eekedor | medium | As Eekedor, seal the partnership with Lerendor and make the court of the north. |
| `zin_ach_the_gateway_endures` | The Gateway Endures | R'en | medium | As R'en, keep the gateway waters and the gateway standing to 4A 1758. |
| `zin_ach_tolvael_answers_to_no_crown` | Tolvael Answers to No Crown | Tolvael | medium | As Tolvael, answer to no crown and stand free on the last day of 4A 1759. |
| `zin_ach_no_crown_above_the_snow` | No Crown Above the Snow | Nivaros | medium | As Nivaros, the giants of the ice, set no crown above the snow and send giants down the southern road. |
| `zin_ach_the_free_harbours` | The Free Harbours Endure | Vindael | medium | As Vindael, keep the free harbours and send ships to the heir's host. |
| `zin_ach_neither_crown_nor_iron` | Neither Crown nor Iron | Fearno | medium | As Fearno, bow to neither the Kept Fire nor Melkgard, and stand free in 4A 1756. |
| `zin_ach_the_cairn_crown` | The Cairn Crown | Horidor | hard | As Horidor, raise the cairn crown and leave the Kept Fire to stand alone. |
| `zin_ach_one_crown_of_the_woods` | One Crown of the Woods | Herrodon | hard | As Herrodon, end the old rivalry by wearing one crown over the woods of Herrodon and Andos Enda. |
| `zin_ach_the_groves_shared` | The Groves Shared | Andos Enda | medium | As Andos Enda, share the groves with Herrodon and keep the federation whole. |
| `zin_ach_hold_every_pass` | Hold Every Pass | Nolorim | medium | As Nolorim, hide the guest and hold every pass of the southern frontier. |
| `zin_ach_the_forest_heals` | The Forest Heals | Kilinti | medium | As Kilinti, let the moot of the ents decide, and see the forest heal. |
| `zin_ach_lord_of_the_rift_shores` | Lord of the Rift Shores | Alerhia | hard | As Alerhia, master the Rift Sea and hold its shores on both sides. |
| `zin_ach_the_southern_passes` | Hold the Southern Passes | Miaed | medium | As Miaed, hold the southern passes and ride the dunes. |
| `zin_ach_the_richest_lake` | The Richest Lake in the East | Mora | easy | As Mora, make the richest lake in the East and keep your own counsel. |
| `zin_ach_free_of_the_ledger` | Free of the Ledger | Drak | hard | As Drak, get free of Stabilo's ledger and stand alone in 4A 1756. |
| `zin_ach_ships_against_the_black_sails` | Ships Against the Black Sails | Naamis | hard | As Naamis, master the northern sea and turn your ships against the black sails of the dead. |
| `zin_ach_the_great_levy` | The Great Levy | Plutondo | easy | As Plutondo, raise the great levy and the caravan porters. |
| `zin_ach_masters_of_the_heights` | Masters of the Heights | Ostoroth | easy | As Ostoroth, master the heights and open the mines of the crags. |
| `zin_ach_the_union_endures` | The Union Endures | Elvana | easy | As Elvana, keep the union and the first market of the sun. |
| `zin_ach_the_long_sight` | The Long Sight | Yeni Alang | medium | As Yeni Alang, keep the long sight and learn what the sky cannot show. |
| `zin_ach_masters_of_the_sun_sea` | Masters of the Sun-Sea | Soyano | medium | As Soyano, master the Sun-Sea and sail with the Shadowless Noon. |
| `zin_ach_the_tall_folks_trust` | The Tall Folk's Trust | Goodin | medium | As Goodin, earn the tall folk's trust and keep the steadings. |
| `zin_ach_a_crown_over_the_isles` | A Crown Over the Isles | Halenor | hard | As Halenor, take the isles by the sword and wear a crown over them with twelve states. |
| `zin_ach_corsair_kings` | Corsair Kings | Nondondor | medium | As Nondondor, take the banks by force and crown the corsairs. |
| `zin_ach_the_neutral_market` | The Neutral Market | Pollos | medium | As Pollos, keep the neutral market and stay out of every war to 4A 1756. |
| `zin_ach_the_name_is_answered` | The Name Is Answered | Enhis Is Rond | hard | As Enhis Is Rond, whose shrine repeats Aen's name, see the name answered and the heir crowned. |
| `zin_ach_the_silent_reef` | The Silent Reef | Nara | medium | As Nara, let the eldest speak and keep the silent reef. |
| `zin_ach_the_road_to_gala` | The Road to Gala | Howan | medium | As Howan, open the sea road to Gala and become a commonwealth. |
| `zin_ach_the_mound_at_low_water` | The Mound at Low Water | Aenoro | medium | As Aenoro, rebuild the isle and walk to the mound at low water. |
| `zin_ach_the_great_ride` | The Great Ride | Hunhun | medium | As Hunhun, ride the great ride and bring the riders home to the grass. |
| `zin_ach_the_veil_mended` | The Veil Mended | the Cursed Lands | hard | As the Cursed Lands, quiet the mounds and mend the veil. |
| `zin_ach_the_end_keeps_the_refusal` | The End Keeps the Refusal | Eldafaen | medium | As Eldafaen at the edge of the world, keep the Refusal and the great watch. |
| `zin_ach_the_man_who_walked_from_the_ice` | The Man Who Walked from the Ice | the Yeti Lands | hard | As the Yeti Lands, meet the man who walked from the ice, muster the great hunt, and see him crowned. |

### The Peoples (38)

One for each strange people and each kind that shares a tree.

| Id | Name | Realm | Difficulty | Description |
| --- | --- | --- | --- | --- |
| `zin_ach_no_masters_in_the_hills` | No Masters in the Hills | any orc realm | hard | As any orc realm, sit in the Free Moot of the Dark Lands and hold eight states of your own. |
| `zin_ach_sung_home_across_the_ice` | Sung Home Across the Ice | the Yeti Lands | medium | As the Yeti Lands, gather the clans of the deep snow and sing the herds home across the Long Ice. |
| `zin_ach_shed_and_send` | Shed and Send | any Selaar realm | medium | As the Selaar bone-folk, count the tines and send what you shed out into the world. |
| `zin_ach_the_quiet_web` | The Quiet Web | any Ushkaal realm | medium | As the Ushkaal, make the web whole and let it go quiet. |
| `zin_ach_the_open_stair` | The Open Stair | any Rundhrem realm | medium | As the Rundhrem deep-moles, finish the hollow reckoning and open the stair to the surface. |
| `zin_ach_the_bright_hill` | The Bright Hill | any Lumwen realm | medium | As the Lumwen hive, keep the hill bright at midnight. |
| `zin_ach_the_guest_right` | The Guest-Right | any Tzurkan realm | medium | As the Tzurkan of the maze, give the guest-right instead of finishing the wall. |
| `zin_ach_the_green_peace` | The Green Peace | any Esiroth realm | medium | As the Esiroth of the plains, choose the green peace over the wide grass. |
| `zin_ach_the_unbanked_fire` | The Unbanked Fire | any Dunorar realm | medium | As the one-eyed forge giants, bring the forge to full heat and never bank the fire. |
| `zin_ach_the_vine_crown` | The Vine Crown | any Chorwyn realm | medium | As the Chorwyn wild folk, outlast the longest night and wear the vine crown. |
| `zin_ach_the_clean_dawn` | The Clean Dawn | any Ulvkarn realm | hard | As the wolf-cursed clans, hold the full moon moot and walk into a clean dawn, no pack unbound. |
| `zin_ach_the_unmasked_house` | The Unmasked House | any Rudthel realm | hard | As the blood nobles, take off the mask and open the house to the day. |
| `zin_ach_the_mothers_return` | The Mothers' Return | any Tzorrin realm | medium | As the stone-gaze mothers, let the moot be heard and bring the mothers home. |
| `zin_ach_the_first_free_word` | The First Free Word | any Kaar realm | hard | As the Kaar, the wrought guardians, unseal the word and speak the first free word. |
| `zin_ach_the_tomb_opened` | The Tomb Opened | any Shemaar realm | hard | As the winged lion-guardians, set the last question and open the tomb you guarded. |
| `zin_ach_the_long_count` | The Long Count | any troll realm | hard | As a troll realm, finish all three counts of the hold and begin the Long Count. |
| `zin_ach_the_last_stone_of_the_age` | The Last Stone of the Age | any giant realm | hard | As a giant realm, lay the last stone of the age. |
| `zin_ach_what_the_song_is_for` | What the Song Is For | any yeti realm | medium | As a yeti clan, learn what the song is for. |
| `zin_ach_the_luckiest_warren` | The Luckiest Warren in Aoaz | any goblin realm | medium | As a goblin warren, become the luckiest warren in Aoaz. |
| `zin_ach_the_fire_that_is_kept` | The Fire That Is Kept | any orc warband | medium | As an orc warband, keep the fire. |
| `zin_ach_one_voice_at_the_gate` | One Voice at the Gate | any dwarven hold | medium | As a dwarven hold, speak with one voice at the gate. |
| `zin_ach_come_home_safe` | Come Home Safe | any small folk realm | easy | As the small folk, bring everyone home safe. |
| `zin_ach_the_name_on_the_kerb` | The Name on the Kerb | any Kuthar realm | medium | As the Kuthar, cut the name on the kerb. |
| `zin_ach_the_year_entire` | The Year Entire | any Nuurlen realm | medium | As the Nuurlen, keep the year entire. |
| `zin_ach_the_shore_that_does_not_end` | The Shore That Does Not End | any Nyelith realm | medium | As the Nyelith, find the shore that does not end. |
| `zin_ach_the_last_stroke` | The Last Stroke | any Hoolshiin realm | medium | As the Hoolshiin, make the last stroke. |
| `zin_ach_the_quenching` | The Quenching | any Zhavesh realm | medium | As the Zhavesh, choose the quenching over the long burning. |
| `zin_ach_the_last_binding` | The Last Binding | any Ulazek realm | hard | As the Ulazek of the bogs, close the ring and make the last binding. |
| `zin_ach_the_unbroken_belt` | The Unbroken Belt | any Nurioth realm | medium | As the Nurioth, keep the belt road unbroken. |
| `zin_ach_the_house_of_many_doors` | The House of Many Doors | any Meqqar realm | medium | As the Meqqar, build the house of many doors. |
| `zin_ach_the_last_night_road` | The Last Night Road | any Suunaq realm | medium | As the Suunaq, walk the last night road. |
| `zin_ach_the_hatching_halls` | The Hatching Halls | any Venkir realm | medium | As the Venkir, build the hatching halls. |
| `zin_ach_the_undertow_charter` | The Undertow Charter | any Streimai realm | medium | As the Streimai, write the undertow charter. |
| `zin_ach_the_full_register` | The Full Register | any Taxum realm | medium | As the Taxum, fill the register. |
| `zin_ach_the_year_book` | The Year Book | any Iselwen realm | medium | As the Iselwen readers, write the year book. |
| `zin_ach_the_great_brood` | The Great Brood | any Baazir realm | medium | As the Baazir, raise the great brood. |
| `zin_ach_the_unbroken_roads` | The Unbroken Roads | any Gwyrrith realm | medium | As the Gwyrrith of the fens, keep the reed roads unbroken. |
| `zin_ach_the_power_stands` | The Power Stands | any lone power | hard | As one of the lone powers, stand alone and stand to the end. |

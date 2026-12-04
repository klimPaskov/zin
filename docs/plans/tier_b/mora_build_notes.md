# Mora: build notes (tier B batch 15)

Plan: [mora.md](mora.md). Built on 4 December 2026 by the tier B lane. Data: `docs/design/focus/regional_mora.json` (compiled by `tools/content/modules/focus_compiler.mjs`) and the group `regional_mora` of `tools/content/data/decisions_regional.json`. The mechanics are the plan's proposals; nothing here is owner lore beyond K64 and K68.

## What it does, step by step

1. *The Singers' House* sets the singers' standing (`zin_mora_song`, 60 of 100) and the lake's breath (`zin_mora_breath`, 20). *The Low Song* opens the category that shows both and holds *Sing the Litany Low* and *The Long Song*.
2. The monthly effect (`zin_regional_mora_monthly`, on `on_monthly_MOA`) raises the breath while the great powers are at war, Drak digs its furnace or Mora keeps a lake fleet, and lowers it in peace and through the treaties, the marks, the song-law and the song taught.
3. At 80 breath a Year of Steam breaks (event 1): stability, people and roads are lost unless the eel stores and reed quays are built; the breath falls back to 30. *The Song Holds* keeps the breath under 80 while the standing is above 70.
4. Below 30 standing the houses choose again (event 3), unless a war-elder rules.
5. The shores: Melmeq is guarded, sworn as a subject and bound by one song-law, which opens *The Singers' Shore* (a faction of that name and a spirit).
6. The Fifth Age band appears behind `zin_regional_mora_fifth_open` (the Fifth Age flag, a dark ending or 1760.3.1), refreshed monthly: Mora keeps the lake (*The Lake's Due*) or leaves the shore.

## Interactions

The East's temple question (`zin_afrit_add_footholds`, `zin_afrit_add_veil`, flags `zin_east_pledged`, `zin_east_route_resist`, `zin_east_court_audit`), the King's Debt idea `zin_east_kings_debt`, the Lake Road (`zin_east_add_lean`, `global.zin_east_road_lake`), Drak's furnace heat (`zin_drak_furnace_heat`), the achievement The Song Holds (`zin_ach_the_richest_lake`), and the realms Ostoroth, Melmeq, Kersian, Drak, Plutondo, Noris and Alerhia (Kethria after roster v2).

## Deviations from the plan

- The tree keeps the id `regional_mora` (the plan says `zin_mora`); the shared East copies E5 and E9 are dropped and the native focuses set the same East flags.
- The map gives the Hot Lake no coast, so no naval base or dockyard can be built there: the Quiet-Lake Law forbids war boats, and the Lake Fleet is an arms works, army spirits and a claim on the Saraunate's border states. Steam-Shallow Galleys is a spirit and the decision *Raid from the Shallows*, not naval bonuses.
- The breath is a local variable (`zin_mora_breath`), not the proposed global East breath, which is not accepted.
- *The Singers' Shore* is a faction and a spirit, not a cosmetic identity: no flag art exists for it.
- *A Truce on the Water* is a season of stronger defence, not a forced peace (the engine has none).
- The Elder is not a game character: *The Deepest Song* fires the contest of voices and no leader changes.
- The King's Shield is a non-aggression pact with Ostoroth; temple loans at half cost become political power.
- *A Quiet Decade* is the plan's mission *A Quiet Year*, counted by months under 40 breath.
- The texts name no ruler, season of the lake or side of the shore on which the live lore (Speaker, east shore) and the world bible (Steam-Elder, south shore) differ.
- *The Pieces Refused* hangs from Three Harvests Remembered (the plan gave it no parent).
- Saelia, Aiseth, Hesilek and Esiorath are not on the map: their effects wait in `tier_b_east_places.json`; no whole Fourth Age focus waits.
- *The Second Cut Answered* waits on `hook:second_cut` (the Ostoroth tree).
- The achievement is rewired as The Song Holds (id and picture kept). The plan's A Quiet Year and The Lake Moot achievements are not made: they need new pictures.
- The achievement keeps its tier (easy; the plan says medium).
- "Steam" is allowed in Mora's own texts (`al_lake_steam` in `banned_words.json`): the lake's steam is canon, not the platform.

Counts: 71 focuses in the design, 70 compiled (60 Fourth Age, 10 Fifth Age, 1 pending).

## Icons

Every focus, spirit and decision uses a catalog key or an existing sprite, so nothing is missing in the build. Per-focus badges are wanted in the Aenor cut-out style (K195). Frame families by branch for `data/focus_badges.json`, men's metals:

| Branch head | Family | Branch |
| --- | --- | --- |
| `the_singers_house` | court | the opening and the singers' house |
| `the_low_song` | faith | the Low Song |
| `three_harvests_remembered` | court | the Saraunate's shadow |
| `faith_in_the_deliverers_friends` | faith | the temple question |
| `the_moult_guarded` | court | the Singers' Shore |
| `the_steam_eels` | craft | the eel guilds and the Lake Road |
| `the_lake_fleet` | war | the lake fleet |
| `the_reed_houses` | war | the reed houses |
| `the_shore_militia` | war | the song in the great war (war only) |
| `the_memory_of_the_breaking` | lore | the lake's memory |
| `the_breath_below` | old | the Fifth Age |

Per-focus picture keys are `regional_mora__<key>` (sprite `GFX_focus_zin_regional_mora__<key>`); subjects for each:

| Key | Name | Subject from the description |
| --- | --- | --- |
| `the_singers_house` | The Singers' House | In the singers' house at Gonnois the oldest voices count who sings well and who has only a loud throat |
| `the_low_song` | The Low Song | The Litany is sung low, so that the water does not hear it as a challenge |
| `three_harvests_remembered` | Three Harvests Remembered | The price of the lake's freedom was paid in grain, and the fish-hall keeps the count |
| `the_quiet_lake_law` | The Quiet-Lake Law | No drum, no bell and no war-keel on the water |
| `the_steam_eels` | The Steam-Eels | The smoking-houses along the shore keep enough eel for a hard year |
| `the_year_of_steam_remembered` | The Year of Steam Remembered | The singers read the chronicle of the year the lake turned over in its sleep |
| `a_choir_in_every_town` | A Choir in Every Town | Each town of the shore sends its best voices to learn the Litany at Gonnois, and takes them home again to teach the rest |
| `the_song_to_the_far_shore` | The Song to the Far Shore | The singers put out in flat boats and sing across the water to the far shore, where the Saraunate's diggers work |
| `the_singers_warning` | The Singers' Warning | A house that can read the lake owes its neighbours the reading |
| `the_furnace_protested` | The Furnace Protested | Letters go to Drak and to Plutondo before every city of the road, naming the furnaces and the vents by which the lake is woken |
| `the_long_song_kept` | The Long Song Kept | The long singing no longer stops the smoking-houses and the looms |
| `the_quiet_lake_kept` | The Quiet Lake Kept | The law is sworn again on the water, each town with its own words |
| `the_song_holds` | The Song Holds | For a long age the lake has not been sung to with such skill |
| `the_deepest_song` | The Deepest Song | The head of the house is chosen for the depth of the song, and for nothing else |
| `the_shores_vote` | The Shore's Vote | The houses and boat-holders of the shore choose the head of the singers by painted tokens |
| `the_elders_robe` | The Elder's Robe | The robe of the Elder is set apart from other cloth, and no foreign envoy is let into the house while it is worn |
| `the_lake_republic` | The Council of Boats | A council of the shore's houses sits in the fish-hall and answers to the boats that sent it |
| `ledgers_of_the_temples` | The Temples' Ledgers | The temples lend freely and ask for little |
| `a_shield_from_porrenva` | A Shield from Porrenva | The Saraunate is large and the lake is small |
| `a_shield_from_ushqaar` | A Shield from the Camel Lords | The riders of Noris are as far from the Saraunate's mind as any friend could be |
| `hesilek_paid` | The Riders Paid | The Hesmar riders who graze the lake's grass are paid to graze somewhere else |
| `friends_on_the_rim` | Friends on the Rim | The old realm of the lake has fallen away by sale and by pay, piece after piece |
| `the_freedom_unsold` | The Freedom Unsold | Let the Saraunate offer any price |
| `faith_in_the_deliverers_friends` | Faith in the Deliverer's Friends | A king in the East offers the lake his protection |
| `the_kings_shield` | The King's Shield | While the King lives the Saraunate may not touch the lake |
| `carry_the_kings_debt` | Carry the King's Debt | The King is gone and his tallies are not |
| `our_court_kneels_to_no_god` | Our Court Kneels to No God | The lake has sung to no god and will not start |
| `the_song_alone` | The Song Alone | Refusal is sung as a vow along the whole shore |
| `the_moult_guarded` | The Moult Guarded | In the crabs' moult year the reed shore is crowded and open to raiders |
| `the_reed_oath` | The Reed Oath | The Reed-Eldest comes to the fish-hall with a bundle of cut reeds, and asks whether the singers will take the reed shore under their law |
| `esiorath_marks` | The Steam-Marks | The keepers of the north-west shallows cut a mark on a stone post each year at the height the steam reaches |
| `one_song_law` | One Song-Law | The reed shore swears the same quiet as the singers' shore |
| `the_singers_shore` | The Singers' Shore | The towns and the reeds hang the same lamp over their doors |
| `the_lake_roads_share` | The Lake Road's Share | The Lake Road runs past Mora's quays |
| `eel_for_the_caravans` | Eel for the Caravans | A bale of smoked eel keeps a month on the road |
| `salt_by_the_reeds` | Salt by the Reeds | The salt the hot water leaves in the pans is rich and plentiful |
| `the_reed_builders` | The Reed-Builders | Quays on reed rafts ride the water up and down |
| `the_lake_fleet` | The Lake Fleet | The law is broken in the open |
| `the_war_elder` | The War-Elder | A captain of boats takes the Elder's place until the war is done, or longer |
| `masters_of_the_lake` | Masters of the Lake | The war boats take their toll of every keel on the water |
| `steam_shallow_galleys` | Steam-Shallow Galleys | Boats built low and flat go where no deep keel can, over the steaming shallows and into the reed channels |
| `the_eel_guilds` | The Eel Guilds | The fishers charter their own guilds, and seat a guild council beside the singers |
| `the_warm_catch` | The Warm Catch | A lake that is a little warm fills the nets; a lake that is cold or boiling empties them |
| `the_eel_famine_stores` | The Eel-Famine Stores | Stores of smoked eel are laid up in dry vaults, enough for the whole shore through a bad year |
| `the_guilds_and_the_song` | The Guilds and the Song | The guilds take on the cost of the litany |
| `the_reed_houses` | The Reed Houses | The reed-builders' houses are given a voice of their own |
| `the_floating_villages` | The Floating Villages | Whole villages can be cut loose from their moorings and poled away in the night |
| `the_reed_maze` | The Reed Maze | The channels of the reeds are known to those born in them and to nobody else |
| `the_reed_paths_shared` | The Reed Paths Shared | A friend of the shore is led through the channels by night and shown where the water is deep enough to stand in |
| `kersians_jar` | Kersian's Jar | The Aenoran exiles of Osrale are made welcome at Gonnois |
| `the_drak_letter` | The Letter to Castronuro | A letter goes to the forge-houses asking that the furnace be sunk no deeper |
| `plutondos_vents` | Plutondo's Vents | The same letter is sent to the granary kings whose ploughs turn over the vents |
| `the_lake_moot` | The Lake Moot | Once in a decade the realms of the lake are asked to Gonnois to renew what they have promised the water |
| `the_shore_militia` | The Shore Militia | Every boat-holder keeps a spear by the tiller |
| `the_singers_at_war` | The Singers at War | The Litany is sung for the dead before the living |
| `boats_for_the_wounded` | Boats for the Wounded | The reed boats carry the wounded home by water, where the road would kill them |
| `a_truce_on_the_water` | A Truce on the Water | The singers offer both sides a season's quiet on the lake |
| `the_steam_unleashed` | The Steam Unleashed | The singers stop in the middle of the verse and do not take it up again |
| `the_memory_of_the_breaking` | The Memory of the Breaking | The oldest verses of the Litany tell how the cool water grew hot |
| `the_drowned_road_sung` | The Drowned Road Sung | One verse names a road beneath the water and the lords who walked it |
| `the_breath_below` | The Breath Below | The lake stirs as no living singer has felt it stir |
| `the_lake_keepers` | The Lake-Keepers | Mora will sing for the whole of the lake and every shore of it, and ask the shores to pay for the singing |
| `the_due_paid` | The Due Paid | Those who pay are named as friends of the song, and their envoys are given seats in the fish-hall |
| `the_keepers_seat` | The Keepers' Seat | No lake court sits without a seat for a singer, and no war on the lake begins without one asking for quiet |
| `the_shore_left` | The Shore Left | The singers climb into the hills with the old books and leave the quays to the reeds |
| `a_new_gonnois` | A New Gonnois | A new hall of singers is raised on dry ground, and the people who followed are given houses round it |
| `the_kings_debt_ended` | The King's Debt Ended | The last verse of the debt is sung, and the temples' clerks close the book without a word |
| `the_pieces_refused` | The Pieces Refused | The Saraunate is buying back what was lost, a piece at a time |
| `the_second_cut_answered` | The Second Cut Answered | The Saraunate's second cut is dug toward the lake |
| `the_song_taught` | The Song Taught | The singers of the reed shore and the north-west shallows are taught the Litany, so that the song does not end if the shore is left |
| `the_waking_outlived` | The Waking Outlived | The water boiled and the voice did not stop |

Decision and category sprites in use (defined in the mod's existing `.gfx` files): `GFX_idea_zin_banner_league`, `GFX_idea_zin_canal_lock`, `GFX_idea_zin_caravan`, `GFX_idea_zin_censer`, `GFX_idea_zin_council_table`, `GFX_idea_zin_eye_watchful`, `GFX_idea_zin_fishing_boats`, `GFX_idea_zin_hymn_choir`, `GFX_idea_zin_lantern_chain`, `GFX_idea_zin_levy_muster`, `GFX_idea_zin_olive_branch`, `GFX_idea_zin_tribute_chest`.

## Future work and ideas

- Build the Ostoroth tree's Second Cut, then mark `hooks.second_cut` ready.
- Fill Saelia, Aiseth, Hesilek and Esiorath in the pending table when roster v2 adds them.
- Raise the breath from Ostoroth's cut and from other realms' lake works, if the East breath is accepted.
- A leader change for the contest of voices once the singers' characters exist.

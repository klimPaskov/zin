# Mora: icon queue for the idea and decision batches

The focus badges are planned apart, in batch b284 (single badges in Aenor's cut-out style, K195).
This queue holds the spirit, decision and decision-category pictures of Mora's rebuilt tree (commit 12513da62, `docs/plans/tier_b/mora_build_notes.md`, section "Icons"), so they can join the idea and decision batches.
Every one of them uses a shared catalog sprite today (`GFX_idea_zin_*`), so nothing is missing in the build.
The sprite names below are proposed: the parent wires them in the idea, decision and category `.gfx` files and the tree's design file when the art lands.
Subjects follow the subject rules (no writing, no firearms, no lone hands or eyes, no censer, no bare lamp, no purple, no faces) and each stands as one object on its own.

## Spirits (family idea)

Source: `spirits` of `docs/design/focus/regional_mora.json`, which carries no picture field; the proposed sprite takes the spirit id.

| Spirit id | Name | Sprite (proposed) | Subject |
| --- | --- | --- | --- |
| `elders_robe` | The Elder's Robe | `GFX_idea_zin_regional_mora_elders_robe` | a long robe of deep blue-green cloth with a fringe of silver fish-scales, hung on a carved wooden stand |
| `lake_republic` | The Council of the Shore | `GFX_idea_zin_regional_mora_lake_republic` | a round oak council table set on a reed raft, a carved boat-prow rising at its centre |
| `salt_pact` | Salt of the Pans | `GFX_idea_zin_regional_mora_salt_pact` | a wooden salt rake and a heaped white pile of salt on a woven reed mat |
| `war_boats` | War Boats on the Lake | `GFX_idea_zin_regional_mora_war_boats` | a low flat war-boat with a painted prow and a spear-rack, riding calm water |
| `lake_toll` | Masters of the Lake | `GFX_idea_zin_regional_mora_lake_toll` | a heavy iron-bound toll-chest on the deck of a carved-prow boat |
| `shallow_galleys` | Shallow Galleys | `GFX_idea_zin_regional_mora_shallow_galleys` | a very low flat galley skimming over steaming shallows among reeds |
| `eel_guilds` | The Eel Guilds | `GFX_idea_zin_regional_mora_eel_guilds` | a heavy woven eel-trap basket with a carved guild seat beside it |
| `full_stores` | Full Eel Stores | `GFX_idea_zin_regional_mora_full_stores` | a dry stone vault with shelves of smoked eel bales and clay jars, its door open |
| `floating_villages` | Floating Villages | `GFX_idea_zin_regional_mora_floating_villages` | a cluster of reed huts on rafts poled away on dark water |
| `reed_maze` | The Reed Maze | `GFX_idea_zin_regional_mora_reed_maze` | a single narrow lane of water winding through tall dense green reeds |
| `boats_for_wounded` | Boats for the Wounded | `GFX_idea_zin_regional_mora_boats_for_wounded` | a wide flat reed boat piled with clean blankets and straw |
| `one_shore` | The Singers' Shore | `GFX_idea_zin_regional_mora_one_shore` | two reed boats, one of grey timber and one of pale reeds, tied bow to bow on calm water |
| `keepers_seat` | The Keepers' Seat | `GFX_idea_zin_regional_mora_keepers_seat` | a carved wooden seat with a boat-shaped back on a bare plank dais |
| `new_gonnois` | A New Gonnois | `GFX_idea_zin_regional_mora_new_gonnois` | a new long hall of pale fresh timber half built on dry ground, cut planks stacked beside it |
| `kept_the_lake` | The Singers Who Kept the Lake | `GFX_idea_zin_regional_mora_kept_the_lake` | a small whole reed flute standing unbroken on a rock as a calm lake steams behind it |
| `long_singing` | The Long Singing | `GFX_idea_zin_regional_mora_long_singing` | a loom with half-woven reed cloth beside a reed flute on a wooden bench |
| `water_truce` | A Truce on the Water | `GFX_idea_zin_regional_mora_water_truce` | a green branch laid across the bow of a boat tied at the shore, still white water behind |

## Decisions (family decision)

Source: `tools/content/data/decisions_regional.json`, the Mora groups.
`sing_low` and `sing_low_guilds` share one picture; `truce_on_the_water` and `keepers_truce` share one.

| Decision id | Name | Current sprite | Sprite (proposed) | Subject |
| --- | --- | --- | --- | --- |
| `zin_regional_mora_sing_low` (and `_guilds`) | Sing the Litany Low | `GFX_idea_zin_censer` | `GFX_decision_zin_regional_mora_sing_low` | a slim reed flute laid on a flat stone at the edge of a still pool, rings spreading from one drop |
| `zin_regional_mora_long_song` | The Long Song | `GFX_idea_zin_hymn_choir` | `GFX_decision_zin_regional_mora_long_song` | a long reed organ-flute of dark wood with tapering reed pipes, on a stone base |
| `zin_regional_mora_warn_the_lake` | Warn the Lake | `GFX_idea_zin_eye_watchful` | `GFX_decision_zin_regional_mora_warn_the_lake` | a tall driftwood beacon of stacked wood on a rocky headland, its flame bright over still water |
| `zin_regional_mora_truce_on_the_water` (and `keepers_truce`) | A Truce on the Water | `GFX_idea_zin_olive_branch` | `GFX_decision_zin_regional_mora_truce_on_the_water` | a green branch laid across a boat's bow, the boat tied to a shoreward post |
| `zin_regional_mora_send_boats` | Send Boats round the Rim | `GFX_idea_zin_fishing_boats` | `GFX_decision_zin_regional_mora_send_boats` | three flat reed boats poled in a file along a curved shore |
| `zin_regional_mora_sell_eel` | Sell Smoked Eel | `GFX_idea_zin_caravan` | `GFX_decision_zin_regional_mora_sell_eel` | a tied bale of dark smoked eels in reed matting beside a camel's pack-saddle |
| `zin_regional_mora_call_the_moot` | Call the Lake Moot | `GFX_idea_zin_banner_league` | `GFX_decision_zin_regional_mora_call_the_moot` | flat boats drawn up in a wide circle on the water, bows together, a carved prow at the centre |
| `zin_regional_mora_lakes_due` | Ask the Lake's Due | `GFX_idea_zin_tribute_chest` | `GFX_decision_zin_regional_mora_lakes_due` | an iron-bound chest with its lid open, spilling silver coins onto the floor of a boat |
| `zin_regional_mora_shore_council` | A Council of the Shore | `GFX_idea_zin_council_table` | `GFX_decision_zin_regional_mora_shore_council` | a round oak table on a reed raft with a carved boat-prow rising at its centre |
| `zin_regional_mora_shallow_raid` | Raid from the Shallows | `GFX_idea_zin_fishing_boats` | `GFX_decision_zin_regional_mora_shallow_raid` | a very low flat galley with a spear-rack, bursting out of tall reeds across steaming shallows |
| `zin_regional_mora_into_the_reeds` | Draw Them into the Reeds | `GFX_idea_zin_canal_lock` | `GFX_decision_zin_regional_mora_into_the_reeds` | a narrow lane of water winding into dense tall reeds, a flat boat at its mouth |
| `zin_regional_mora_boat_holders` | Call the Boat-Holders | `GFX_idea_zin_levy_muster` | `GFX_decision_zin_regional_mora_boat_holders` | a plain ash spear leaning inside a flat boat beside the steering oar |
| `zin_regional_mora_a_quiet_year` | A Quiet Decade | `GFX_idea_zin_censer` | `GFX_decision_zin_regional_mora_a_quiet_year` | a boat's oar dipped into glassy water, a ring of calm ripples spreading around it |
| `zin_regional_mora_the_song_holds_mission` | The Song Holds | `GFX_idea_zin_lantern_chain` | `GFX_decision_zin_regional_mora_the_song_holds` | a perfectly still blue lake under mountains with one small boat and a ribbon of steam on its far side |

## Decision categories (family decision_category)

| Category id | Name | Current sprite | Sprite (proposed) | Subject |
| --- | --- | --- | --- | --- |
| `zin_regional_mora_song` | The Low Song | `GFX_idea_zin_censer` | `GFX_decision_category_zin_regional_mora_song` | a slim reed flute resting on a flat stone beside a still pool under a pale mountain |
| `zin_regional_mora_shore` | The Shores of the Lake | `GFX_idea_zin_banner_league` | `GFX_decision_category_zin_regional_mora_shore` | a row of small reed-thatched houses along a calm curved shore, a boat at each step |

## Notes

- Three of the current sprites (`GFX_idea_zin_censer`, `GFX_idea_zin_eye_watchful`, `GFX_idea_zin_lantern_chain`) are catalog art other realms use as well; the new pictures replace them for Mora only.
- The brief names twelve catalog sprites in use: `banner_league`, `canal_lock`, `caravan`, `censer`, `council_table`, `eye_watchful`, `fishing_boats`, `hymn_choir`, `lantern_chain`, `levy_muster`, `olive_branch`, `tribute_chest`; each appears above.

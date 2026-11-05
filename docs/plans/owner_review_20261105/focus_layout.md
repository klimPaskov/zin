# Focus tree layout pass (owner review, 5 November 2026)

Status: partial. Seven major trees have a layout pass in source JSON, with matching spec tables and tests green. The after-change MCP verdicts are pending a staged build that the lead applies. Regional and shared trees are not patched. Puvulan has no focus file.

## Method

- Source of truth: `docs/design/focus/<tree>.json`. Compiled `common/national_focus/*.txt` were not edited, and `tools/content/apply.mts` was not run.
- Layout pass: each focus keeps its row (`y`). Within a row, focuses move right only as far as needed to leave two columns between plaques (minimal displacement from the original `x`). Only the `x` values of the seven trees changed, through `"x":N,"y":M` edits on the focus lines.
- Cross-branch prerequisites were added only from a higher row to a lower one, as OR groups, and only in Aenor. Rewards, effects, AI weights and availability conditions were not touched.
- Spec tables (`docs/specs/05_focus_trees/major/`) were synced to the new coordinates, and Aenor's prerequisite column was updated for the eight new links. Test grid constants (`tools/content/focus_major_a.test.mjs`, `focus_major_b.test.mjs`) were raised to the new maxima for Aenor (42), Goldoroth (36), Lerendor (30), Magical Forest (33) and Mirolon (26).
- The two-column rule widens the trees: a row of 21 plaques needs about 42 columns. Widths are a layout decision for the owner and lead to accept or reject.

## Verified in this pass

- `node --test` on `focus_major_a`, `focus_major_b` and `focus_major_c`: exit 0.
- Source checks on the seven trees: no duplicate coordinates, every prerequisite key exists, every prerequisite parent sits on a higher row than its child.
- Same-row pairs closer than two columns (proxy for H3): Aenor 31 -> 0, Lerendor 5 -> 0, Magical Forest 11 -> 0, Worshipdom 16 -> 0, Mirolon 3 -> 0, Goldoroth 25 -> 0, Zol 2 -> 0.

## Not verified

- MCP `hoi4.focus_inspect` and `hoi4.focus_render` after the change. They read the compiled `.txt` in the repository, which is not regenerated here. The full build run in this pass wrote no focus output to its staging folder, and the default staging folder holds an 18:56 build from before these edits.
- The full content build (`node tools/content/build.mjs`) did not produce a focus output in this pass. Its exit code was 0, but no `common/national_focus` files appeared in the chosen staging folder.
- Visual review through `hoi4.focus_render`.

## Great realms

| Tree | Focuses | Components before -> after | Close same-row pairs before -> after | Max column before -> after | MCP verdict | Notes |
| --- | ---: | --- | --- | --- | --- | --- |
| aenor | 140 | 14 -> 7 | 31 -> 0 | 28 -> 42 | before: blocked (H3 31, S6 3.59); after: not run | Layout pass, plus eight OR prerequisites: poison_in_the_cup and regency_of_gold (crown_purse); first_of_his_name (tribute_roads or peoples_of_the_concord); concord_of_equals (rangers_of_selen or watchers_on_the_wall); king_without_a_house (one_faith_one_realm or feast_of_the_deliverer); abandoned_throne (kings_host or mobilise_the_realm); a_kingdom_of_ruins (last_stand); treaties_not_conquest (a_common_cause). Six opening roots still have no link to each other. |
| lerendor | 127 | 6 -> 6 | 5 -> 0 | 29 -> 30 | not run | Layout only. Six root clusters remain: strait_treasury, fleets_of_the_strait, two_crowns, the_leren_compact, across_the_dark_straits, the_long_watch. |
| magical_forest | 121 | 8 -> 8 | 11 -> 0 | 29 -> 33 | not run | Layout only. Nine root focuses across eight clusters remain. |
| worshipdom | 116 | 5 -> 5 | 16 -> 0 | 34 -> 34 | not run | Layout only. Six root focuses. |
| mirolon | 83 | 6 -> 6 | 3 -> 0 | 25 -> 26 | not run | Layout only. |
| goldoroth | 110 | 8 -> 8 | 25 -> 0 | 29 -> 36 | not run | Layout only. Nine root focuses. |
| zol | 97 | 4 -> 4 | 2 -> 0 | 27 -> 27 | not run | Layout only. |
| puvulan | - | - | - | - | - | No focus file under this name in `docs/design/focus/`, and no tier-A entry in `docs/specs/05_focus_trees/01_tiers_and_coverage.md`. The owner needs to confirm the tree id. |

## Regional, shared and other major trees

Not patched in this pass. Proxy metrics (same-row close pairs, prerequisite components, column count) were computed for all 99 trees and are recorded below. Most regional trees have zero to six close pairs, so they need the same layout pass.

| Tree | Focuses | Components | Close pairs | Width |
| --- | ---: | ---: | ---: | ---: |
| coldor | 107 | 10 | 3 | 30 |
| gala | 82 | 4 | 4 | 26 |
| gunwaith | 117 | 9 | 4 | 30 |
| noris | 112 | 4 | 5 | 29 |
| regional_adel | 34 | 7 | 3 | 19 |
| regional_alerhia | 28 | 1 | 0 | 28 |
| regional_andos_enda | 36 | 8 | 5 | 22 |
| regional_asgard | 38 | 5 | 3 | 16 |
| regional_avalon | 23 | 1 | 1 | 23 |
| regional_blackton | 39 | 8 | 1 | 24 |
| regional_bloody_forest | 36 | 5 | 0 | 15 |
| regional_bordon | 31 | 8 | 1 | 23 |
| regional_buldor | 32 | 6 | 1 | 20 |
| regional_burrikkrit | 50 | 6 | 0 | 25 |
| regional_corogon | 32 | 6 | 3 | 20 |
| regional_cursed_lands | 36 | 5 | 3 | 14 |
| regional_demon | 30 | 7 | 0 | 19 |
| regional_dolon | 30 | 6 | 0 | 15 |
| regional_dondor | 49 | 8 | 0 | 22 |
| regional_drak | 23 | 1 | 0 | 22 |
| regional_dreson | 31 | 7 | 0 | 23 |
| regional_dulundur | 36 | 7 | 1 | 23 |
| regional_eekedor | 33 | 5 | 2 | 16 |
| regional_elvana | 14 | 1 | 0 | 11 |
| regional_enhis_is_rond | 18 | 1 | 0 | 13 |
| regional_erco | 30 | 1 | 0 | 25 |
| regional_fearno | 37 | 6 | 1 | 20 |
| regional_girdon | 37 | 6 | 1 | 21 |
| regional_godland | 17 | 1 | 0 | 12 |
| regional_gondolin | 24 | 1 | 1 | 23 |
| regional_goodin | 18 | 1 | 0 | 13 |
| regional_halenor | 33 | 7 | 4 | 20 |
| regional_heaven | 17 | 1 | 0 | 13 |
| regional_hengyang | 18 | 1 | 0 | 12 |
| regional_herez | 33 | 5 | 0 | 17 |
| regional_herrodon | 34 | 7 | 6 | 19 |
| regional_hiloron | 36 | 6 | 2 | 17 |
| regional_horidor | 32 | 6 | 1 | 19 |
| regional_howan | 21 | 1 | 1 | 15 |
| regional_hunhun | 31 | 5 | 1 | 16 |
| regional_isengard | 45 | 7 | 3 | 23 |
| regional_kilinti | 32 | 5 | 0 | 16 |
| regional_kingson | 33 | 5 | 2 | 17 |
| regional_konori | 31 | 5 | 0 | 16 |
| regional_kradlon | 32 | 6 | 2 | 21 |
| regional_lambin | 33 | 6 | 0 | 20 |
| regional_lccimio | 40 | 8 | 5 | 22 |
| regional_miaed | 20 | 1 | 0 | 23 |
| regional_mina | 32 | 5 | 2 | 17 |
| regional_molot | 33 | 5 | 3 | 17 |
| regional_mora | 23 | 1 | 0 | 23 |
| regional_nan | 30 | 6 | 0 | 21 |
| regional_nara | 14 | 1 | 0 | 12 |
| regional_nether | 46 | 7 | 0 | 26 |
| regional_nezer | 32 | 7 | 0 | 19 |
| regional_noleksun | 33 | 5 | 0 | 17 |
| regional_nolorim | 32 | 7 | 4 | 19 |
| regional_nondondor | 34 | 7 | 2 | 18 |
| regional_olen | 32 | 6 | 0 | 21 |
| regional_ostoroth | 23 | 1 | 0 | 23 |
| regional_pertolor | 32 | 3 | 10 | 10 |
| regional_plutondo | 24 | 1 | 1 | 22 |
| regional_pollos | 31 | 7 | 5 | 19 |
| regional_r_en | 36 | 5 | 3 | 18 |
| regional_raerby | 32 | 7 | 6 | 18 |
| regional_seite_islands | 32 | 7 | 2 | 19 |
| regional_selen | 47 | 6 | 2 | 22 |
| regional_the_end | 42 | 8 | 4 | 21 |
| regional_the_lands_of_light | 26 | 1 | 0 | 19 |
| regional_titanos | 31 | 6 | 1 | 19 |
| regional_tolvael | 36 | 5 | 1 | 18 |
| regional_troll_forest | 30 | 6 | 0 | 22 |
| regional_varnondor | 32 | 6 | 2 | 20 |
| regional_verde | 17 | 1 | 0 | 13 |
| regional_windwaith | 34 | 6 | 0 | 20 |
| regional_yeti_lands | 30 | 6 | 1 | 19 |
| shared_cold_lands | 70 | 14 | 4 | 30 |
| shared_concord_dominions | 66 | 3 | 1 | 30 |
| shared_dark_lands | 57 | 8 | 4 | 32 |
| shared_delving_holds | 70 | 5 | 0 | 26 |
| shared_east_lands | 70 | 2 | 5 | 30 |
| shared_ember_lands | 47 | 6 | 0 | 30 |
| shared_islands_of_the_south | 46 | 1 | 4 | 25 |
| shared_lands_of_the_sun | 44 | 1 | 4 | 28 |
| shared_magical_lands | 56 | 7 | 6 | 32 |
| shared_middle_free | 58 | 4 | 0 | 22 |
| shared_north_lands | 55 | 2 | 7 | 25 |
| shared_small_folk | 42 | 3 | 0 | 20 |
| shared_tritons_islands | 54 | 12 | 7 | 26 |
| shared_west_lands | 65 | 13 | 3 | 30 |
| stabilo | 111 | 3 | 7 | 30 |
| velkhar | 114 | 8 | 9 | 30 |

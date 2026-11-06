# Focus tree layout pass (owner review, 5 November 2026)

The owner found the focus trees cramped and messy. All 99 trees were laid out again in clean lanes, built, applied, inspected with `hoi4.focus_inspect` and checked in the isolated Linux game; the per-tree verdicts are at the end.

## Method

- Source of truth: `docs/design/focus/<tree>.json`. The positions were computed by `tools/focus_layout/` (README there) from the compiled trees of commit 918e94a8 and written into the JSON; the content builder compiled them. No compiled file was edited.
- Route gap: `hoi4.focus_rewrite` fails on every ZIN tree with `INTERNAL_ERROR Unexpected ZodError ... path data` (compact and engine mode, whole tree or one branch, 4.8.0), after writing a `.focus-plan.json` sidecar and the compiled file. Both were reverted. The layout tools instead import the quality report of the installed package, the code behind `hoi4.focus_inspect`, and use it as their score; the package's own compact planner (`compactFocusTreePlanAsync`) was also run on all 99 trees (49 pass, 46 review, 3 revise, 1 blocked, against the tidy layouter's 80 pass and no revise or blocked in the same evaluation), so its output was not used.
- Layout rules: plaques two columns apart (vanilla's spacing); each focus under its nearest parent, the parent centred over its children; mutually exclusive focuses side by side on one row; a focus without a prerequisite keeps its authored row (the war and crisis heads of the regional trees sit at rows 5 to 8 by design, and the tests hold them there); the root of a copied shared module keeps its authored row 6; other focuses keep their authored row up to three rows under the nearest parent. Local search then removes crossings, stems through plaques, off-centre fan-outs and sideways jogs and keeps the canvas small.
- Copied modules: a regional tree now places the focuses of a module it copies with the new `positions` field of its `copy` entry (compiler `tools/content/lib/focus_model.mjs`, schema `focus_schema.mjs`, documented in `docs/design/focus/README.md` and `docs/specs/05_focus_trees/00_format_and_compiler.md`, test in `focus_regional_b.test.mjs`).
- One hand correction: Goldoroth's `the_dark_lands_are_one` moved to column 22 so the connector from `overlord_of_the_holds` no longer runs through two plaques.
- Not changed: rewards, effects, AI weights, availability, prerequisites, exclusions, rows of focuses without a prerequisite.
- Spec tables: `node tools/focus_layout/sync.mjs` wrote every focus position into `docs/specs/05_focus_trees/` and the grid constants of the focus tests; the branch column and row ranges and the grid statements of the specs were recomputed from the data (documentation curator pass).

## Verified

- `hoi4.focus_inspect` on all 99 applied trees through the hoi4-agent-tools 4.9.0 server: 70 pass and 29 review (before the pass: 15 pass, 27 review, 5 revise, 52 blocked); no tree is revise or blocked; no tree has an overlapping plaque (H3), a duplicate position or a prerequisite below its focus; unrelated connector crossings (H5) and stems through plaques (H4) are within the vanilla range on every tree. The 29 review verdicts are advisory metrics only: fill ratio (S4) on 17 small regional trees and Velkhar, vertical slack (S10) on the 10 Islands and Sun trees whose copied crisis module sits at row 6 by spec, empty space (S1) on Varnondor, and merged connector bars (S9) on Aenor. All 13 S4 and S10 cases come from the authored low rows of late branches.
- Mutual exclusions side by side: every exclusive pair sits next to its partner on one row except two cross-branch pairs whose focuses belong to different branches at different depths (Bloody Forest `a_truce_with_parim` and `river_names_spoken`, Worshipdom `parim_shall_not_fall` and `roads_to_the_dawn`).
- `hoi4.focus_render` (game view) of the eight great-realm and featured majors looked at: lanes readable, no overlaps.
- Linux game (6 November 2026, `tools/acceptance/drive.sh`, realm switched with the console `tag` command, focus window by alt+q): the trees of Aenor, Lerendor, the Magical Forest, Worshipdom, Mirolon, Goldoroth, Zol's Mistake and Puvulan and the regional trees of Selen, Erco and Adel open and draw as laid out, with exclusion markers between the paired focuses and no overlapping plaques. Captures kept in `screens/`: `focus_aenor_west.webp`, `focus_aenor_east.webp`, `focus_lerendor.webp`, `focus_magical_forest.webp`, `focus_goldoroth.webp`, `focus_zol.webp`, `focus_puvulan.webp`, `focus_regional_selen.webp`, `focus_regional_erco.webp` (two copied modules placed through `positions`) and `focus_regional_adel.webp`. The game's smallest zoom does not fit a great-realm tree on one screen, so those were taken in parts; Elvana was captured only at the smallest zoom, where its lanes show but its labels cannot be read. The run's `error.log` has 125 error lines and none names a focus file; the stage-1 error budget of 20 fails on other lanes' files (special-project rewards, buildings, music, doctrines).
- Focus test suites (`focus*.test.mjs`, 438 tests): pass. Full suite `npm test` in `tools/`: 1,883 of 1,887 pass; the two failures lie outside this lane (the determinism test's own full build exits 1 while other lanes change files; `realm-flags-one-DND.png` in the shared default staging folder has no provenance record).

## Not verified

- A few spec ranges whose branch membership the spec does not state: the flat tables of `shared_delving_holds.md`, `shared_middle_free.md` and `shared_small_folk.md`, the root rows of `shared_north_lands.md:87` and `shared_concord_dominions.md:113`, and the K64 deep-past and war-years rows of `middle_lands.md` (938, 1187, 1452). `yeldenne.md` and Poyang have no tree data.

## Puvulan

Puvulan's tree is `docs/design/focus/velkhar.json` (`countries: ["Puvulan"]`, 114 focuses, tier major, spec `docs/specs/05_focus_trees/major/velkhar.md`); the tree is named after its ruler. No new tree is needed and none was written. Of the great realms of K83, Buldor alone has only a regional tree (`regional_buldor`, 32 focuses); that is a content gap for the lead, not a layout one.

## Per tree

### Major trees

| Tree | Focuses | Before: verdict (metrics not ok) | After: verdict (metrics not ok) | Grid before (columns x rows) | Grid after |
| --- | ---: | --- | --- | --- | --- |
| aenor | 140 | revise (S6 revise, S8 revise, H4 review, H5 review, S9 review) | review (S9 review) | 43 x 22 | 42 x 22 |
| lerendor | 127 | review (H4 review, H5 review, S6 review, S9 review) | pass | 31 x 16 | 38 x 16 |
| magical_forest | 121 | revise (S6 revise, H4 review, H5 review, S8 review, S9 review) | pass | 34 x 15 | 36 x 15 |
| worshipdom | 116 | review (S8 revise, S6 review) | pass | 35 x 17 | 32 x 17 |
| mirolon | 83 | revise (S6 revise) | pass | 27 x 17 | 25 x 17 |
| goldoroth | 110 | revise (S6 revise, S8 revise, H4 review, S9 review) | pass | 37 x 15 | 36 x 15 |
| zol | 97 | review (H4 review, H5 review, S6 review) | pass | 28 x 16 | 24 x 16 |
| velkhar | 114 | blocked (H3 blocked, H4 review, S4 review) | review (S4 review) | 30 x 23 | 33 x 23 |
| coldor | 107 | blocked (H3 blocked) | pass | 30 x 13 | 29 x 13 |
| gala | 82 | blocked (H3 blocked, H4 review, H5 review) | pass | 26 x 14 | 27 x 14 |
| gunwaith | 117 | blocked (H3 blocked, H4 review) | pass | 30 x 20 | 30 x 20 |
| noris | 112 | blocked (H3 blocked, S8 revise, S5 review) | pass | 29 x 14 | 33 x 14 |
| stabilo | 111 | blocked (H3 blocked, S8 revise, S5 review) | pass | 30 x 14 | 33 x 15 |

### Shared trees

| Tree | Focuses | Before: verdict (metrics not ok) | After: verdict (metrics not ok) | Grid before (columns x rows) | Grid after |
| --- | ---: | --- | --- | --- | --- |
| shared_cold_lands | 70 | blocked (H3 blocked) | pass | 30 x 9 | 34 x 9 |
| shared_concord_dominions | 66 | review (H4 review, H5 review, S10 review) | pass | 30 x 10 | 28 x 10 |
| shared_dark_lands | 57 | pass | pass | 32 x 9 | 27 x 9 |
| shared_delving_holds | 70 | pass | pass | 26 x 11 | 24 x 11 |
| shared_east_lands | 70 | blocked (H3 blocked, H4 review, H5 review, S10 review) | pass | 30 x 10 | 30 x 10 |
| shared_ember_lands | 47 | pass | pass | 30 x 9 | 23 x 9 |
| shared_islands_of_the_south | 46 | blocked (H3 blocked, H4 review, H5 review, S10 review) | pass | 25 x 9 | 24 x 9 |
| shared_lands_of_the_sun | 44 | blocked (H3 blocked, H4 review, H5 review, S10 review) | pass | 28 x 9 | 24 x 9 |
| shared_magical_lands | 56 | review (S5 review) | pass | 32 x 10 | 29 x 10 |
| shared_middle_free | 58 | pass | pass | 22 x 13 | 19 x 13 |
| shared_north_lands | 55 | review (H4 review, H5 review, S10 review, S11 review) | pass | 25 x 10 | 31 x 9 |
| shared_small_folk | 42 | pass | pass | 20 x 11 | 13 x 11 |
| shared_tritons_islands | 54 | blocked (H3 blocked, H5 review) | pass | 26 x 9 | 30 x 9 |
| shared_west_lands | 65 | blocked (H3 blocked, H4 review) | pass | 30 x 11 | 29 x 11 |

### Regional trees

| Tree | Focuses | Before: verdict (metrics not ok) | After: verdict (metrics not ok) | Grid before (columns x rows) | Grid after |
| --- | ---: | --- | --- | --- | --- |
| regional_adel | 34 | blocked (H3 blocked) | pass | 19 x 8 | 19 x 8 |
| regional_alerhia | 50 | blocked (H3 blocked, S8 revise, H4 review) | pass | 28 x 10 | 23 x 10 |
| regional_andos_enda | 36 | blocked (H3 blocked) | review (S4 review) | 22 x 9 | 27 x 9 |
| regional_asgard | 38 | blocked (H3 blocked, S6 review) | pass | 16 x 10 | 17 x 10 |
| regional_avalon | 40 | blocked (H3 blocked, S8 revise, H4 review, H5 review, S4 review) | review (S4 review) | 23 x 10 | 26 x 10 |
| regional_blackton | 39 | blocked (H3 blocked) | pass | 24 x 8 | 22 x 8 |
| regional_bloody_forest | 36 | pass | pass | 15 x 9 | 15 x 9 |
| regional_bordon | 31 | blocked (H3 blocked) | pass | 23 x 7 | 21 x 7 |
| regional_buldor | 32 | blocked (H3 blocked) | pass | 20 x 8 | 21 x 8 |
| regional_burrikkrit | 50 | pass | pass | 25 x 10 | 21 x 10 |
| regional_corogon | 32 | blocked (H3 blocked, H4 review) | pass | 20 x 8 | 19 x 8 |
| regional_cursed_lands | 36 | blocked (H3 blocked) | pass | 14 x 10 | 15 x 10 |
| regional_demon | 30 | review (S4 review) | review (S4 review) | 19 x 9 | 19 x 9 |
| regional_dolon | 30 | pass | pass | 15 x 9 | 15 x 9 |
| regional_dondor | 49 | pass | pass | 22 x 10 | 19 x 10 |
| regional_drak | 40 | blocked (H3 blocked, S8 revise, H4 review) | pass | 22 x 10 | 20 x 10 |
| regional_dreson | 31 | review (S1 review, S4 review) | review (S4 review) | 23 x 9 | 23 x 9 |
| regional_dulundur | 36 | blocked (H3 blocked, S4 review) | review (S4 review) | 23 x 10 | 23 x 10 |
| regional_eekedor | 33 | blocked (H3 blocked) | pass | 16 x 9 | 17 x 9 |
| regional_elvana | 33 | review (H4 review, S10 review, S4 review) | review (S10 review) | 22 x 9 | 15 x 9 |
| regional_enhis_is_rond | 33 | review (S10 review, S4 review) | review (S10 review) | 21 x 9 | 15 x 9 |
| regional_erco | 47 | revise (S5 revise, S8 revise, H4 review) | pass | 25 x 10 | 24 x 10 |
| regional_fearno | 37 | blocked (H3 blocked) | pass | 20 x 9 | 21 x 9 |
| regional_girdon | 37 | blocked (H3 blocked, H4 review, S1 review, S4 review) | review (S4 review) | 21 x 10 | 21 x 10 |
| regional_godland | 32 | review (S10 review, S4 review) | review (S10 review) | 21 x 9 | 15 x 9 |
| regional_gondolin | 41 | review (S8 revise, H4 review, S4 review, S5 review) | pass | 23 x 10 | 19 x 10 |
| regional_goodin | 32 | review (H4 review, S10 review, S4 review) | review (S10 review) | 21 x 9 | 15 x 9 |
| regional_halenor | 33 | blocked (H3 blocked) | pass | 20 x 8 | 22 x 8 |
| regional_heaven | 32 | review (H4 review, S10 review, S4 review) | review (S10 review) | 21 x 9 | 15 x 9 |
| regional_hengyang | 33 | review (S10 review, S4 review) | review (S10 review) | 21 x 9 | 15 x 9 |
| regional_herez | 33 | pass | pass | 17 x 10 | 15 x 10 |
| regional_herrodon | 34 | blocked (H3 blocked, S1 review) | review (S4 review) | 19 x 9 | 25 x 9 |
| regional_hiloron | 36 | blocked (H3 blocked) | pass | 17 x 9 | 18 x 9 |
| regional_horidor | 32 | blocked (H3 blocked, S1 review) | pass | 19 x 9 | 19 x 9 |
| regional_howan | 34 | blocked (H3 blocked, H4 review, H5 review, S10 review, S4 review) | review (S10 review) | 23 x 9 | 19 x 9 |
| regional_hunhun | 31 | blocked (H3 blocked) | pass | 16 x 8 | 17 x 8 |
| regional_isengard | 45 | blocked (H3 blocked, H4 review) | pass | 23 x 9 | 22 x 9 |
| regional_kilinti | 32 | pass | pass | 16 x 9 | 15 x 9 |
| regional_kingson | 33 | blocked (H3 blocked, S6 review) | pass | 17 x 9 | 15 x 9 |
| regional_konori | 31 | pass | pass | 16 x 9 | 15 x 9 |
| regional_kradlon | 32 | blocked (H3 blocked) | pass | 21 x 5 | 20 x 5 |
| regional_lambin | 33 | review (S4 review) | review (S4 review) | 20 x 10 | 19 x 10 |
| regional_lccimio | 40 | blocked (H3 blocked, S1 review) | review (S4 review) | 22 x 10 | 27 x 10 |
| regional_miaed | 42 | review (S8 revise, H4 review) | pass | 23 x 10 | 19 x 10 |
| regional_mina | 32 | blocked (H3 blocked) | pass | 17 x 8 | 19 x 8 |
| regional_molot | 33 | blocked (H3 blocked) | pass | 17 x 8 | 19 x 8 |
| regional_mora | 40 | review (S8 revise, H4 review, H5 review, S4 review) | pass | 23 x 10 | 21 x 10 |
| regional_nan | 30 | review (S1 review, S4 review) | review (S4 review) | 21 x 9 | 21 x 9 |
| regional_nara | 35 | review (H4 review, S10 review, S4 review) | review (S10 review) | 24 x 9 | 19 x 9 |
| regional_nether | 46 | pass | pass | 26 x 10 | 20 x 10 |
| regional_nezer | 32 | pass | pass | 19 x 9 | 19 x 9 |
| regional_noleksun | 33 | pass | pass | 17 x 9 | 15 x 9 |
| regional_nolorim | 32 | blocked (H3 blocked, S1 review) | review (S4 review) | 19 x 9 | 23 x 9 |
| regional_nondondor | 34 | blocked (H3 blocked, S2 review) | pass | 18 x 8 | 19 x 8 |
| regional_olen | 32 | review (S1 review, S4 review) | pass | 21 x 9 | 20 x 9 |
| regional_ostoroth | 40 | review (S8 revise, H4 review, S4 review) | pass | 23 x 10 | 20 x 10 |
| regional_pertolor | 32 | review (S4 review, S6 review) | pass | 13 x 8 | 13 x 8 |
| regional_plutondo | 41 | blocked (H3 blocked, S8 revise, H4 review) | pass | 22 x 10 | 19 x 10 |
| regional_pollos | 31 | blocked (H3 blocked, S4 review) | review (S4 review) | 19 x 9 | 20 x 9 |
| regional_r_en | 36 | blocked (H3 blocked) | pass | 18 x 9 | 19 x 9 |
| regional_raerby | 32 | blocked (H3 blocked) | pass | 18 x 8 | 20 x 8 |
| regional_seite_islands | 32 | blocked (H3 blocked) | pass | 19 x 8 | 19 x 8 |
| regional_selen | 47 | blocked (H3 blocked, H5 review) | pass | 22 x 10 | 23 x 10 |
| regional_the_end | 42 | blocked (H3 blocked) | pass | 21 x 10 | 23 x 10 |
| regional_the_lands_of_light | 40 | review (H4 review, S10 review, S4 review) | review (S10 review) | 27 x 9 | 22 x 9 |
| regional_titanos | 31 | blocked (H3 blocked, S4 review) | review (S4 review) | 19 x 9 | 19 x 9 |
| regional_tolvael | 36 | blocked (H3 blocked) | pass | 18 x 9 | 18 x 9 |
| regional_troll_forest | 30 | review (S4 review) | review (S4 review) | 22 x 9 | 21 x 9 |
| regional_varnondor | 32 | blocked (H3 blocked) | review (S1 review) | 20 x 9 | 20 x 9 |
| regional_verde | 32 | review (S10 review, S4 review) | review (S10 review) | 21 x 9 | 15 x 9 |
| regional_windwaith | 34 | review (S1 review, S4 review) | review (S4 review) | 20 x 10 | 19 x 10 |
| regional_yeti_lands | 30 | blocked (H3 blocked, S4 review) | review (S4 review) | 19 x 9 | 19 x 9 |


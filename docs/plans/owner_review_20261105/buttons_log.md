# Neutral button redesign: proposal for review

Status: proposal only. Nothing has been generated, installed or wired. The owner asked to review this before any generation.

## Owner complaint

"The yellow knobs are too prominent, the buttons look ugly." The complaint covers the neutral buttons (for example Back to Menu, Load and Options on the setup screen) that carry gold rivets on every corner.

## What the current sheet is

- Sheet: `tools/content/data/ui/sheets/ui-buttons-neutral.json`, id `ui-buttons-neutral`, family `chrome_controls`, theme `neutral`.
- Grid 5 columns by 3 rows, 3:2 cells, black ground, `cellBorder` 0.16, tranche 3.
- Fifteen cells in three families, five states each, in this order: `iron_normal`, `iron_hover`, `iron_pressed`, `iron_disabled`, `iron_selected`; then `bronze_*` with the same five states; then `pale_*` with the same five states.
- Every plate has four corner studs and a muted bronze rim (#CAB289). The `selected` state adds a two-pixel gilt rim (#EBCA80) on top of that.
- The sheet's `tail` text says the corners hold only black ground, but the plates themselves carry the studs. The preamble and every cell `subject` repeat "four tiny corner studs" and "gilt rim".
- Luma of the cells (from `tools/content/data/ui/cell_luma.json`): iron normal 46.2, hover 59.8, pressed 41.2, disabled 83.2, selected 54.3; bronze normal 91.8, hover 105.7, pressed 71.8, disabled 94.9, selected 103.8; pale normal 177.9, hover 180.1, pressed 144.1, disabled 105.5, selected 182.3.

## Where it is used

- `tools/content/data/ui/reskin.json` has 153 rows that draw from `ui-buttons-neutral`.
- Cell use in those rows: `iron_normal` 141 times, `iron_hover` 58, `iron_pressed` 13, `iron_disabled` 8, `bronze_*` 8 in total, `pale_*` 15 in total (the `iron_selected`, `bronze_selected` and `pale_selected` cells are not drawn by any row).
- Rows include lobby, select-group, save/load file, agency upgrade, chart and checkbox buttons, plus the chancery lore button and the trade resource button.
- `ui-frontend` also carries a separate button family: `menu_button_normal`, `menu_button_hover`, `menu_button_pressed` (described as gilded iron with a bronze rim). Rows that draw it are `GFX_main_lobby_button` and `GFX_conference_country_bidding_header`. Whether the setup screen's Back to Menu, Load and Options use `ui-frontend` or `ui-buttons-neutral` is not confirmed by the data I read. This is an open question below.
- Render check: the W6 setup-view captures in `docs/plans/ui_overhaul/renders/W6/after/png/` show only a top strip with the buttons cropped out, so they cannot confirm the look. A capture of the full setup screen is needed before the final sign-off.

## Proposed redesign

Principles:

1. No corner studs, rivets or knobs on any plate.
2. At most a thin edge: one pixel of muted bronze (#8C7A5C) on the iron and bronze families, and none on the pale family.
3. No gilt and no gold anywhere on the neutral sheet, including the selected state.
4. Flat matte face with a faint top-edge highlight only. No glare, no vignette, no wear, no stains, as the existing preamble already requires.
5. Text readability: iron and bronze faces keep a dark luma band so light text reads; pale faces keep a light band for dark ink.

Per family (targets for luma; the values are the cell luma as measured after regeneration):

| Family | Face | Normal | Hover | Pressed | Disabled | Selected |
| --- | --- | --- | --- | --- | --- | --- |
| iron | blackened iron #2A2D2E, no studs | 44 to 50 | 56 to 62 | 36 to 42 | flat dull grey, desaturated, 78 to 86 | normal face with a one-pixel bronze edge at about 60% (#CAB289), no gilt frame |
| bronze | matte muted bronze #8C7A5C, no studs | 88 to 96 | 102 to 108 | 68 to 76 | flat dull grey, desaturated, 92 to 98 | normal face with a one-pixel pale-bronze edge |
| pale | stone-grey enamel #D3CCC0, no studs | 174 to 180 | 180 to 186 | 140 to 148 | flat grey, desaturated, 102 to 110 | normal face with a one-pixel dark bronze edge |

Hover is one step lighter; pressed is one step darker with a soft inner shadow along the top edge; disabled is desaturated and has no edge. Every state differs by at least the `button.states` thresholds (`STATE_DIFF_MIN` 0.03 for normal against hover and pressed, `DISABLED_SAT_MAX` 0.15 for disabled saturation), both defined in `tools/content/checks/ui_checks.mjs`.

Structure stays the same, so there is no wiring change:

- Same sheet id, grid [5, 3], aspect 3:2, `cellBorder` 0.16, and the same fifteen keys in the same positions.
- The cutter (`tools/content/lib/fit.mjs`, `nineSlice` and `frame_tile`) slices the cells as it does now.
- The 153 reskin rows keep their cell names. Nothing in `reskin.json` changes.
- After regeneration the builder refreshes `cell_luma.json` for this sheet, because the luma values change.

Proposed text changes in the sheet JSON (applied only when the sheet is generated):

- `preamble`: replace the "four tiny corner studs" description with "a flat matte plate, one thin bronze edge at most, no studs, rivets or knobs".
- `cells[].subject`: remove "four tiny corner studs" and "bright two-pixel gilt rim (#EBCA80)".
- `tail`: add "no gold, no gilt, no rivets, no studs".

## Questions for the owner

1. Keep the bronze and pale families? They are used by 8 and 15 rows; the iron family carries most of the load. The proposal keeps all three so no row changes.
2. Selected state: should it stay a visible frame, or be a thin edge only? The proposal uses a one-pixel edge, which may be too subtle on the bronze family.
3. Setup-screen buttons: do Back to Menu, Load and Options use `ui-buttons-neutral` or the `ui-frontend` `menu_button` family? If the second, that family (gilded iron, bronze rim) needs the same redesign and I would propose it as a separate sheet.
4. Is any gold allowed on the neutral family, or should gold be reserved for the capital crown and the pictograms only?

## Generation plan (after approval only)

1. Regenerate `ui-buttons-neutral` as one 5 by 3 sheet through the existing chrome route (the `hoi4_imagegen` `gui_texture` family, one request, with explicit style anchors from the ZIN accepted interface images).
2. Process to the sheet's native canvas with the same cell layout, then run the cutter so the same fifteen cells are produced.
3. Run checks 16 (no enlarged fit) and 17 (state differences and disabled saturation) on the new sheet, and refresh `cell_luma.json`.
4. Compare the new cells against the current ones at native size, and against the full setup screen capture once the owner's live capture is available.
5. Record the generation (request id, anchors, verdict) in `pictograms_log.md` or a new section here.

Nothing above has been generated.

## Generation (approved, owner review K93): candidate v2, for lead review

Nothing is installed and no `.gfx` or `.gui` file was touched. The raw sheet `art/source/ui/reskin/ui-buttons-neutral.png` and `art/source/ui/reskin/ui-frontend.png` are unchanged. The lead installs the candidates below in the next build.

### Neutral sheet (`ui-buttons-neutral`)

- Spec: `tools/content/lib/ui_chrome_sheets.mjs` (`buttonSheet`, `BUTTON_ROWS`, `STATE_TEXT`, `BUTTON_PREAMBLE`, `BUTTON_TAIL`); `tools/content/data/ui/sheets/ui-buttons-neutral.json` synced with the same subjects, preamble and tail.
- v1 (`buttons-neutral-quiet-v1`, request `resp_001600c5d4599e99016aeced444ebc87d2b411d0cd98a6963b`): plates were quiet, but the faces drifted from the brief, and two bronze and iron states failed the contrast check. Not used.
- v2 (`buttons-neutral-quiet-v2-hex`, request `resp_02aee6608934c0b6016aecee0966dc87d2b191f665f5655494`, one slot, no retry needed): face colours named per state in the brief. Anchor: `docs/plans/ui_overhaul/directions/direction_c_components.png` (style only).
- Processing: the model returned an opaque black ground, so a pure-black chroma key (`key [0,0,0]`, tolerance 6) was applied first, then the family's fit. The fit scaled the plate block to the full canvas, which left the 15 plates unevenly spaced, so the plates were detected (15 components) and placed onto an exact 5 by 3 grid with black ground: `docs/assets/interface_pictograms/processed_png/ui_buttons_neutral-grid-v2.png` (1536x1024, RGB). The pre-grid file is `ui_buttons_neutral-v2-p1.png` in the same folder.
- The real cutter reader (`readSheetCells` in `tools/content/modules/ui_reskin.mjs`) finds all 15 cells on the grid file, with cell sizes 276 to 280 by 98 to 102.

Contrast (WCAG ratio, label token against the measured plate interior, centre 60%):

| Family | normal | hover | pressed | disabled | selected |
| --- | --- | --- | --- | --- | --- |
| iron (label `#FCF9E3`, hover `#FAE993`, disabled `#AFA89E`) | 15.18 | 11.19 | 16.05 | 5.36 | 15.01 |
| bronze (same label tokens) | 8.54 | 5.89 | 10.52 | 5.28 | 8.65 |
| pale (ink `#190D07`, disabled `#100D0B`) | 10.25 | 11.33 | 6.04 | 4.72 | 10.39 |

Every state is at least 4.5:1. The pale family has no label token in the design system; `#190D07` (dark ink, as the `text.ink` token of the chancery theme) and `#100D0B` for the disabled pale label are assumptions, and the lead should confirm them.

Luma (mean, measured by the real reader; refreshed in `tools/content/data/ui/cell_luma.json`, `ui-buttons-neutral` sha `23ff0197ac340c37`, the grid file): iron 33.5, 45.9, 26.8, 51.0, 34.8; bronze 72.2, 87.4, 57.0, 51.8, 73.0; pale 189.4, 199.3, 138.6, 125.3, 191.2 (normal, hover, pressed, disabled, selected).

### Frontend menu buttons (`ui-frontend`, found to have studs and gold flecks)

- The `menu_button_normal`, `menu_button_hover`, `menu_button_pressed` and `play_button` cells had two corner knobs and gold flecks.
- Generated as `ui_frontend_menu_buttons` (request `resp_0810c8f45280d090016aeceeb9e56487d2bc480d5049e808e9`, key `ui-frontend-menu-buttons-quiet-v1`), processed to 1536x1024, and placed into the existing `ui-frontend.png` cells: the three menu plates at cells (0,0), (0,1), (0,2) and the play plate at (2,1). Every other cell is pixel-identical.
- Candidate: `docs/assets/interface_pictograms/processed_png/ui-frontend-menu-v2.png`. The composition is by plate detection and placement only (no recolouring).
- Spec text in `tools/content/lib/ui_sheets.mjs` updated for these four cells. Luma (`cell_luma.json`, `ui-frontend` sha `03f595994cab50f7`): menu normal 32.6, hover 42.9, pressed 23.0, play 32.6 (previously 45.5, 72.5, 33.8, 54.8).
- The play plate is placed at 520 px wide to stay inside its neighbours. The original play button overflowed its cell, so the clear area was widened before placement.

### A/B

- Neutral, old (left in each pair) and new, at native button sizes 148x34 and 200x34 on the real label colours: `docs/plans/owner_review_20261105/buttons_ab_v2.png`. Rows are iron, bronze, pale; each row is normal, hover, pressed, disabled, selected. The two left columns are the old and new 148-wide buttons, the two right columns are the old and new 200-wide. The plates are resized from the cells (a direct scale, so the rim proportions are approximate; the engine uses the cutter's frame tile).
- The old cells show the gold corner studs and the gilt selected frame; the new cells carry no studs and a single thin edge.

### Open points for the lead

1. Install step: place `ui_buttons_neutral-grid-v2.png` (sha256 prefix `23ff0197ac340c37`) as the raw neutral sheet, and `ui-frontend-menu-v2.png` (sha256 prefix `03f595994cab50f7`) as the raw frontend sheet, with the accepted review lines. Both `cell_luma.json` entries already carry these hashes.
2. The selected edge `#B39A6E` reads slightly golden at native size. Confirm it, or choose a less saturated bronze.
3. Hover label `#FAE993` is the design token; it passes (11.19 and 5.89). Keep it, or change it to the cream label if "no gold anywhere" extends to text.
4. Pale family label colours are assumptions (see the table).
5. The generator drifted the iron and bronze faces by a few luma steps even with explicit hex values; the reader values above are what the cutter will see.

## Lead decisions applied and installed (5 November 2026)

1. Selected edge: regenerated only the three selected plates (`buttons-neutral-selected-a39678-v1`, edge `#A39678`), placed into the selected cells of the neutral grid. No recolouring in code and no hand painting.
2. Hover label: `button.label.hover` in `tools/content/data/ui/design_system.json` is now `#FCF9E3` (the cream label). Contrast on the hover faces: 12.9 on iron, 6.8 on bronze. The spec table in `docs/specs/07_interface/07_design_system.md` matches.
3. Pale labels: dark ink `#190D07` and disabled `#100D0B`, confirmed by the lead. Nothing wired.
4. Install: both candidates are in the raw store and the repo copies. The neutral sheet is now `ui_buttons_neutral-grid-v3.png` (sha256 prefix `9d6bb1e627aa4562`). The frontend sheet is `ui-frontend-menu-v2.png` (sha256 prefix `03f595994cab50f7`).
5. `cell_luma.json` refreshed to match: the neutral sheet entry carries the v3 hash and the selected luma (iron 36.2, bronze 70.8, pale 180.6); the frontend entry carries the v2 hash.
6. Provenance: five lines appended to the art store's `jobs/provenance.jsonl` (append-only): the neutral generation and accepted review, the selected-plate source strip (generation only), and the frontend generation and accepted review. The review lines carry the installed sha256 values.
7. Verification (read-only): the real `measureSheets` path accepts both raw sheets with no warnings, 15 neutral cells and 9 frontend cells, and the luma values match `cell_luma.json`. The builder's apply was not run.

Backups of the previous files: `C:\Users\klimp\AppData\Local\Temp\claude\C--Users-klimp-OneDrive-Documents-Paradox-Interactive-Hearts-of-Iron-IV-mod-zin\6d26876d-fb43-42f0-9f17-1cf27cba23b2\scratchpad\install_backup\`.

Files changed: see the list in the report to the lead; nothing else is wired.

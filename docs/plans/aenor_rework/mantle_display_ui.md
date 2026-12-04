# The Mantle of Aen display: the interface build (lane D)

This is the UI lane's page for the display the focus lane described in `mantle_display.md`. The design is `plan.md` section 5.2. The lead picked concept A on 27 November 2026 and answered the three questions below.

## Decisions

- **Concept:** A, a three-column, three-row grid, 500 x 256 px, attached to the decision category (`docs/assets/mantle_display/contact_sheets/concepts_round1_2.jpg`; the finished state: `source_png/concept_mantle_grid_final_1-v1.png`). The ring, cloak and seat-row concepts came out about 400 px tall and were rejected; the grid on a cloth ground read worse.
- **Marks:** seven generated badges, one per crown law, each a cartouche of its own outline (no round frames, no shared frame). Not flags: a folded crown has no tag, and Merandor and Avenora have none yet.
- **Standing frames:** seven plaque forms, one per standing, drawn alone. Not one frame recoloured.
- **Finished state:** when `zin_mantle_proclaimed` holds, all gauges show gilt, every plaque takes the Mantled frame, the threads shine, a closed gilt ring wraps the grid and a banner reads *The Second Mantling*.

## Files (all in the lane's own names; nothing of the focus lane's is edited)

| File | What |
| --- | --- |
| `tools/content/modules/ui_mantle.mjs` | the generator: window, sprites, scripted GUI, scripted localisation, text, art cutter |
| `tools/content/modules/ui_mantle.test.mjs` | geometry, names, contract with the focus lane, the art cutter |
| `interface/zin_mantle_display.gui`, `interface/zin_mantle_display.gfx` | window `zin_mantle_display_window` and 23 sprites (generated) |
| `common/scripted_guis/zin_mantle_display.txt` | scripted GUI `zin_mantle_display` (generated) |
| `common/scripted_localisation/zin_mantle_display.txt` | `zin_mantle_plaque_sprite_<n>` and `zin_mantle_standing_word_<n>` (generated) |
| `localisation/english/zin_mantle_display_l_english.yml` | the display's own keys, all `zin_mantle_ui_*` (generated) |
| `gfx/interface/zin/mantle/*.dds`, `art/source/ui/mantle/*.png`, `art/source/mantle_display_manifest.json` | the art, cut by resize from its accepted generated sources |

The files are written by `buildMantleDisplay(staged)`. The module is **not yet called from `tools/content/build.mjs`**, so nothing reaches the game until the lead's apply (not before 06:15, the lead's rule). The line to add after `buildEmptyLists`: `await (await import('./modules/ui_mantle.mjs')).buildMantleDisplay(staged);`. The preview stage has its own step: `node tools/ui_preview/stage.mjs --root C:/zpv/ui-d --steps kit,mantle`.

## What the focus lane has to give the category

The category `zin_aenor_cat_mantle` needs the line `scripted_gui = zin_mantle_display` (vanilla precedent: `MTG_naval_treaties_ui`, `sov_paranoia_system_ui`). Its helper `zin_mantle_refresh` adds 1 to `global.zin_mantle_ui_version` when it finishes, so the display refreshes (the display uses `dirty = global.zin_mantle_ui_version`: without the bump it draws once and never again).

## What the display reads

Only globals and flags, written by the focus lane (`mantle_display.md`): `global.zin_mantle_right_<n>` (0 to 100), `global.zin_mantle_standing_<n>` (0 folded, 1 crowned, 2 free, 3 sworn to the Lamp, 4 sworn to the Heir, 5 claimant, 6 Mantled), `global.zin_mantle_count`, `global.zin_mantle_needed`, global flags `zin_mantle_open`, `zin_mantle_proclaimed`, country flag `zin_mantle_holder`. It computes no game state. The text keys it embeds are the lane's: `zin_mantle_crown_<n>`, `zin_mantle_law_<n>`, `zin_mantle_seat_<n>`, `zin_mantle_standing_name_<k>`.

## The concept mapped to native elements

| Concept region | Native element | Driven by |
| --- | --- | --- |
| window ground | container background `GFX_zin_kit_well` (kit nine-slice, sized by the container) | static |
| plaque frame | `iconType zin_mantle_p<n>_frame`, sprite `GFX_zin_mantle_plaque_<k>` | property `image = "[zin_mantle_plaque_sprite_<n>]"` (scripted localisation over the standing) |
| tooltip of the plaque | `pdx_tooltip zin_mantle_ui_tt_<n>` on the frame icon | crown, law, seat, standing, Mantle-right, the two thresholds |
| mark | `iconType zin_mantle_p<n>_mark`, `GFX_zin_mantle_mark_<n>` (48 x 40) | static, one per crown |
| name | text box in `hoi_18mbs`, the lane's `zin_mantle_crown_<n>` | static |
| standing word | text box, `zin_mantle_ui_word_<n>` = the scripted localisation over `zin_mantle_standing_name_<k>` | the standing |
| gauge | groove icon, a clipping well of 100 x 8 px, a strip, a blue fill and a gilt fill, two tick icons at 50 and 100 | property `x = global.zin_mantle_right_<n>` moves the blue fill; the gilt fill shows whole while the standing is 6 |
| number | text box `zin_mantle_ui_value_<n>` = `[?global.zin_mantle_right_<n>|0]`, at the end of the standing word's row | the right |
| clasp | the Mantled frame carries its own clasp pin; no separate icon | standing |
| arch | `zin_mantle_arch`: arch icon with its seat seal, *Parim*, the count line `N of 7 mantled`, the needed line `N needed` | `zin_mantle_count`, `zin_mantle_needed`; the needed line hides once proclaimed |
| six threads | two icons each (faint, bright), in the 16 px gap, under the plaques | the outer crown's standing is 6 |
| ring and banner | icons, the banner's text box | `zin_mantle_proclaimed` |

Aenoro (the centre column, third row) has no thread of its own: it touches the arch (6 px apart).

## Content and action budget

One primary mechanic value per plaque (Mantle-right) with its standing as a word, seven plaques; the display has no buttons (the decisions stay in the category). The count line is the second value. Every value has a tooltip (the plaque's and the arch's). No colour carries meaning alone: the standing is a word and a frame form, the gauge a number and ticks.

## Engine facts the build follows

- Triggers sit on leaves (icons, text boxes), never containers (kit.md, build 14).
- The well is exactly 100 px so the fill offset and the share are one number (the court meters' technique, `lib/mech_court_gui.mjs`).
- A container clips only with a background: the well takes `GFX_blank_leader_portrait`.
- The iconType takes no size; every sprite is cut at its final size.
- Zero-slack text: every box has 2 px over the widest real text (tested with the real faces).

## Unproven until a game capture (record, do not assume)

1. `x = global.zin_mantle_right_<n>` in a decision-category scripted GUI: vanilla shows `frame` with a country variable and an array element, and `dirty` with a `global.` name; a `global.` name in a property is not shown anywhere. If the game refuses it, the properties take a temporary variable set in a trigger block (the wiki's temp-variable technique) instead.
2. `image = "[scripted loc]"` for a plaque frame: vanilla has 13 `image` properties; the renderer may not evaluate it, so the preview shows the default (free) frame on every plaque. The seven forms are reviewed beside each other on a contact sheet.
3. `visible = { has_country_flag ... }` on a decision-category GUI (vanilla uses none there; the documentation lists it for every context).
4. The 30-day refresh the lane's note describes bumps the version counter.

## Art (generated; one request each; nothing drawn in code)

23 sprites, cut by resize (the gauge fills by a crop of a band, then resize) from the accepted sources. The ledger is `.hoi4-imagegen/ledger.jsonl`; the accepted sources and their provenance rows are in `art/source/ui/mantle/` and `art/source/provenance.jsonl`.

| Sprite | Size | Source file |
| --- | --- | --- |
| `GFX_zin_mantle_mark_1` to `_7` | 48 x 40 | `mantle_mark_<n>_<crown>.png` (Leimon, Arcedor, Merandor, Eronola, Avenora, Torenor, Aenoro) |
| `GFX_zin_mantle_plaque_0` to `_6` | 148 x 76 | `plaque_<k>_<standing>.png` (folded, crowned, free, lamp, heir, claimant, mantled) |
| `GFX_zin_mantle_arch` | 148 x 158 | `arch_parim.png` |
| `GFX_zin_mantle_ring` | 500 x 256 | `ring_closed.png` |
| `GFX_zin_mantle_banner` | 200 x 26 | `banner_proclaimed.png` |
| `GFX_zin_mantle_thread_faint`, `_bright` | 32 x 24 | `thread_faint.png`, `thread_bright.png` |
| `GFX_zin_mantle_groove` | 112 x 16 | `gauge_groove.png` |
| `GFX_zin_mantle_fill_blue`, `_gilt` | 100 x 8 | `gauge_fill_blue.png`, `gauge_fill_gilt.png` (the raw 2172 x 724 strips; a band of 2172 x 174 from y 120 is cut and resized) |
| `GFX_zin_mantle_tick` | 8 x 24 | `gauge_tick.png` |

## Next round (the lead's note of 28 November 2026; the lane is paused, a new lane takes it up when usage allows)

The display is wired into the build (082d3c075) and its offline renders are clean in both states, but beside concept A it is plainer. Four points, in the order to take them:

1. **The standing word on a vellum plate.** In the concept each crown's word (Free, Claimant, Heir, Folded, Crowned, Mantled) stands on its own small vellum plate under the name; the build prints it bare on the frame. The kit's `vellum_plate` piece (data/ui/kit.json) is the ground; the word moves to the ink face (`zin_ink_16mbs`, lib/ink_faces.mjs) and its box keeps 2 px of slack (the tested widths: Claimant 56 px in `hoi_16mbs`).
2. **Parim's arch with its seal and laurels.** The concept's arch carries a red seal with a crown between two laurel sprays, and the count line below it; the build's arch has only the throne seal at its top. Draw the seal and the laurels (generated, one request each, one picture per piece, hoi4_imagegen), and lay them as icons in `zin_mantle_arch` (the count lines stay engine text).
3. **Larger crown marks.** The marks are 48 x 40 beside the name; the concept draws them about 56 x 56 at the plaque's left. The marks are 96 x 80 sources (art/source/ui/mantle), so a larger size is a resize in the cutter, but the plaque is 148 x 76: widen the plaques or move the name and word right of a bigger mark (the plaque, the gauge and the number must keep their 2 px slack: the Mantle tests hold them).
4. **Thicker gauges.** The groove is 112 x 16 with an 8 px well; the concept's bar is about twice as tall. The cut art (`gauge_groove`, the two fills) is a crop and resize of the accepted strips, so the well can grow to 12 px (the court meters' technique, lib/mech_court_gui.mjs); the number then needs the room the gauge takes.

Order matters because 3 and 4 change the plaque's geometry, and 1 adds a plate: take them as one round with a new concept check beside A, render after each change, then a game capture (the open items under "Unproven until a game capture"). The faint threads between the plaques are also very pale (the accepted `thread_faint` has little alpha); a redraw belongs to this round.

### Round 2 as built (29 November 2026)

All four points are in source and applied: the standing word on a vellum plate (`GFX_zin_mantle_word_plate`, the ink face, 2 px slack), the crown seal between two laurel sprays in Parim's arch (`arch_plain`, `arch_seal`, `arch_laurels`, one request each), the marks at 50 x 42 beside a 78 px name, and a 12 px gauge well (the window is 500 x 264, the plaques 148 x 80). The faint thread is a brighter redraw. Both offline renders are clean (`docs/assets/mantle_display/contact_sheets/mantle_round2_concept_vs_render.png` holds concept A beside them). Two tight spots are left for the game capture, where real glyph widths show: the "N of 7 mantled" line against the arch pillars, and the gauge's figure against the plaque's right edge. The remaining art redraws (a duller gilt thread, a cream-and-gold Lamp frame) wait in the assets lead's queue.

## Future

- An animated glow on the closed ring and the Mantled clasps (a frame strip with a static fallback), once the first capture shows the static display.
- A second window of the same pieces for the Mantled realm's later state (its new title), when the focus lane names it.

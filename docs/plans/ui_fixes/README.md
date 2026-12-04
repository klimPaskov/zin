# Interface fixes of 21 November 2026: window order, the red border, text contrast, text size

**Disposition (23 November 2026):** implemented in the sources (window order, the red border, contrast and text size x1.2, b1ca38e0a and earlier commits) and applied with the builds of 22 November 2026; lane B carries on from sections 5 and 6 (`docs/plans/ui_lane_b/README.md`).

The owner's brief of 21 November 2026, section 11 (`docs/specs/owner_brief_20261121.md`): "Some windows open behind larger windows that are already active", "Red borders indicating prohibited military access should be much more visible", "Improve the readability of values, statuses, tooltips, and other indicators".
The faults are the interface audit's (`docs/plans/audit_20261121/interface.md` sections 3, 5 and 7).
Worker 8 for the lead; every change is in the generator sources and data, nothing generated was edited, and **nothing below has been seen in the game**.

## 1. Window order (commit a04e74e90)

**Engine facts.**
A scripted GUI with no parent is its own container and draws on top of most other interface (installed `common/scripted_guis/_documentation.md` lines 24 to 36; `hoi4_wiki/scripted_gui_modding.md`, Parent window).
`parent_window_token = top_bar` draws the window directly above the top bar's own elements, which sit lower than the base game's screens and popups, so anything opened later draws over it; the top bar container covers the whole screen, so nothing is clipped.
No effect closes a base screen and no trigger reads whether one is open, so "the newest window on top" can only be reached by putting ZIN's panels in the base screens' layer and out of their way.
The base screens open from the left edge, 548 to 840 px wide (politics 840; decisions, research, production, deployment, logistics, League and the Court of Whispers 548 to 556).
The base game anchors its own floating hint windows `center_right` with negative offsets (`interface/tutorialscreen.gui`, `international_market/markettutorialhint.gui`).

**The rule** (`tools/content/lib/ui_layers.mjs`, used by every panel builder):

1. Every ZIN panel is parented to `top_bar`, the layer of the Aoaz bar that opens it: a base screen, popup, event or state view opened while a panel is open now draws over it, never under it.
2. Every panel stands at the right edge under the Aoaz bar (`upper_right`, the bar's own anchor, x = -(width + 8), y 136 on every screen, under the bar's 95 to 133; section 5 moved it from `center_right`, which put a tall panel over the top bar at 720 px): at 1600 px a 704 px panel and the widest base screen stand side by side, so a panel opened while a base screen is open is not hidden either.
3. The panels are mutually exclusive: every opener (the Aoaz bar's buttons, the Chronicle's effect `zin_chr_open`, the Road's decision `zin_watch_open_road`) closes every other panel; before, the bar left the Road open, and the Road and the Chronicle left each other open.
4. The super-event window stays independent and on top: it fills the screen and closes with its own button.
5. The realm part of politics keeps `politics_tab` and lives and dies with that screen.

| Panel | Window | Before | Now |
|---|---|---|---|
| Realm page | `zin_realm_window` | independent, centred | top bar layer, right edge |
| Golden Court | `zin_court_window` | independent, centred | top bar layer, right edge |
| Hidden Council | `zin_council_window` | independent, centred | top bar layer, right edge |
| Presence (Zol) | `zin_mistake_window` | independent, centred | top bar layer, right edge |
| Southern Dominion, Watch, Strait | `zin_dominion_window`, `zin_watch_window`, `zin_strait_window` | independent, centred | top bar layer, right edge |
| Horde, Hearth-Iron | `zin_horde_window`, `zin_accord_window` | independent, centred | top bar layer, right edge |
| Chronicle | `zin_chronicle_window` 1068 x 584 (section 5) | independent, centred under the bar | top bar layer, right edge; closes the Road |
| Stranger's Road | `zin_road_window` 1120 x 584 | independent, centred under the bar; left the Chronicle open | top bar layer, right edge; closes every panel |
| Super-event | `zin_super_event_window` | independent, full screen | unchanged (rule 4) |
| Realm part of politics | `zin_politics_realm_window`, `_page_window` | with politics | unchanged (rule 5) |

What the rule cannot do: the Chronicle (1068 px) and the Road (1120 px) are wider than the room right of a base screen, so at 1600 px a base screen opened over them covers their left 22 to 312 px, and opening them while politics is open leaves their left edge under politics; at 1280 px politics also covers the left of a 704 px panel.
The tallest panels overran a 720 px screen (audit finding 27); section 5 gives the fix and what is left.
Whether `moveable = yes` still drags a window parented to the top bar is unverified.

Check: `tools/content/ui_layers.test.mjs` (the built Golden Court, Chronicle and Road, and negatives) and a line in `aoaz_bar.test.mjs` (every bar opener closes every other panel).

## 2. The red border (commit 2f7a73927)

**Cause** (corrects the audit).
The game adds the selection colour to the border strip (installed `gfx/FX/border.shader`, pixel shader): `rgb = saturate(tex.rgb + sel.rgb * saturate(pulse - tex.a * 0.35)) * max(1, pulse)`, `alpha = max(tex.a, pulse - 0.2)`, `pulse = saturate(smoothstep(0, 1, (0.8 - |u - 0.5|) + sin(t * 2.5) * 0.15)) * sel.a`.
So the colour can only lighten the strip, and its alpha decides how much of the mesh width it fills.
ZIN's c3 country strip has a pale halo (253, 246, 227) beside its dark core, so the base game's red turns pink there: this is what "no access" (`BORDER_COLOR_CUSTOM_HIGHLIGHTS` entry 1) and every red highlight look like on ZIN's realm borders.
The audit's 1.05:1 picture (run 17fc500b3) was taken before ZIN set its own red: it shows the base game's value. ZIN's c3 value (0.55, 0.16, 0.09, alpha 0.45), seen in run 8781ec09c, leaves only a thin rust line.

**Change** (`tools/content/data/map_look.json`, look c3, written to `common/defines/zin_map_look_defines.lua`):
- `BORDER_COLOR_DEMILITARIZED` is the base game's (1.0, 0.06, 0.0, 0.9) again: the owner's playtest (answer 230, 27 November 2026) found ZIN's (1.0, -1.0, -1.0, 1.6), which cancelled the halo and filled about 60 % of the mesh, "weird" and asked to reuse vanilla. No ZIN define, texture or shader overrides the demilitarised line any more (ZIN's shaders change only the night side; the realm border strip is the same strip every border uses).
- `BORDER_COLOR_CUSTOM_HIGHLIGHTS`: entries 1 and 8 (bad while active, invalid build target) = (1.0, -1.6, -1.6, 1.3), entries 3 and 11 (bad while passive, invalid secondary target) = (0.8, -0.75, -1.6, 1.3), an orange; the other eleven entries are the base game's values.
- Ordinary realm, state and province borders are untouched (no texture or width change).

**Measured offline** (`docs/plans/ui_fixes/red_border.jpg`, script `scripts/red_border.py`): the shader modelled on the shipped strips, a lift for fog and grade fitted on run 17fc500b3, checked against run 8781ec09c (model 129, 104, 63 against the seen 130, 98, 45), composited on run 8781ec09c d00 and over 13 grounds (12 clusters of the newest map pictures plus the old tan).
At the dimmest moment the line's colour difference against the ground (CIEDE2000) rises from at least 4 (ZIN now) and 12 (base game) to at least 31; its luminance ratio rises from a median 1.29 to 2.15; the "no access" halo goes from pale pink (colour difference 4) to red (at least 26).
Limits: luminance contrast stays near 1:1 on grounds as bright as the red (ochre realm tints), so for red-green colour weakness the line still depends on its width and pulse there (deuteranope colour difference at least 2); a two-tone line would need a border texture or shader change, which also changes every ordinary border, so it was not done.
Whether the engine passes negative colour values to the shader is **unverified**: if it clamps them to 0 the line is the base game's red at alpha 1.6, still wider and stronger than now.

Check: `tools/content/map_red_border.test.mjs` (the shader on the strip the build ships; negatives with the base game's red).

## 3. Text contrast (commit 2ce2bc265)

**Engine fact.** Text colour codes are set per font face, not per ground: a face's own `textcolors` block overrides the global one (wiki Font modding; installed `interface/core.gfx`).
So the fix is two sets of colours: light forms for faces on dark grounds, and ink faces for light plates.

- Dark grounds: G, R and O draw new tokens `text.good` #84C46C, `text.danger` #FF8870, `text.warning` #F09C40 (design system `semantic`), at least 5.3:1 on every dark surface of the three themes and on the navy measured in the captures. The chrome's `state.*` colours (and the glow art painted from them) stay.
- Light grounds: the typewriter faces and two new ink faces `zin_ink_18mbs` and `zin_ink_24header` (the same glyphs, colour ink) map every code to ink tokens (`ink.good` #124814, `ink.danger` #7C160C, `ink.warning` #623204, `ink.highlight` #563A06, `ink.secondary` #543E28, `ink.info` #0E3E6E, `ink.text` #190D07), at least 5.1:1 on every reading surface. The Study header's four texts use the ink faces, so the engine-coloured "0" and "+24%" read on the vellum.

| Audit pair | Measured before | Now (flat colours) |
|---|---|---|
| Study, "Limited bonuses 0" (Y on vellum) | 1.55 | 7.4 |
| Study, "+24%" (G on vellum) | 2.29 | 7.6 |
| Craft, "-33" (R on navy) | 3.48 | 7.5 |
| Aoaz bar, "Defiant" (R on navy) | 3.85 | 6.9 |
| Decisions, "25 or 50" (R on navy) | 4.23 | 7.6 |

Check: `tools/content/data/ui/text_contrast_pairs.json` (the audit's pairs and a matrix of codes, faces and grounds) and `tools/content/text_contrast.test.mjs` (minimum 5.0:1 on flat colours, because glyph edges come out about a fifth lower in a capture; hues kept; negatives with the old colours).
Not covered: text on the other 22 light-ground elements the reskin marks as ink (`text_color_code = "b"` in the peace conference, popups, the event description in `vic_22`, the Court of Whispers' empty notes, the realm text in politics) keeps its faces; none carries a colour code in today's text (ZIN's event descriptions use none), but an engine value there would be light on light.

## 4. Text size: option A, chosen by the owner

**The faces in use** (capital height / line height in px, `art/source/fonts/zin/fonts_manifest.json`; uses in ZIN's `.gui` files from the audit): `hoi_18mbs` 10/18 (1,293 uses), `hoi_16mbs` 9/16 (704), `hoi_24header` 12/24 (166), `hoi_20bs` 10/20 (84), `hoi4_typewriter16` 10/16 (62), `hoi_20b` 10/20 (59), `hoi_18b` 9/18 (52).
Each face keeps the base game's capital height by design (`tools/fonts/build_fonts.py`), so ZIN's text is the base game's size in a finer serif.

**Options** (`docs/plans/ui_fixes/text_size_options.jpg`: Crown and Council, Study, Craft, the event window, the Golden Court and the Chronicle, today and each option, at native pixel size):

| Option | Build | hoi_16mbs | hoi_18mbs | hoi_24header | What the renders show |
|---|---|---|---|---|---|
| Today | | 9/16 | 10/18 | 12/24 | |
| A | capitals x1.2, line heights kept | 11/16 | 12/18 | 14/24 | No layout changes; every label fits; the step most labels need to reach the 11 px rule of the interface lane |
| B | capitals x1.4, line heights x1.2 | 13/19 | 14/22 | 17/29 | Craft's labels and the Chronicle's categories are cut ("Reinforcin", "The Order of"), Study's second tab wraps: the narrow windows need their columns widened |
| C | capitals x1.6, line heights x1.4 | 14/22 | 16/25 | 19/34 | Most labels in Craft and the Chronicle are cut and the Golden Court's body runs past its well: every window would need re-laying |

**The owner's choice (21 November 2026): option A, "x1.2 now".**
`tools/content/data/ui/fonts.json` holds it as `size` (capScale 1.2, lineScale 1.0) and `tools/fonts/build_fonts.py` reads it (the flags still override for previews); every face measured from a vanilla face, `zin_focus_name` included (its capital 9 to 11, like `hoi_16mbs`), is rebuilt into `art/source/fonts/zin/`; `zin_title` keeps its own metrics.
The renders of the six windows at 1600 x 900 and 1280 x 720 with the rebuilt faces (scratch copy, `hoi4.gui_render`) showed three cuts the half-scale sheet hid, now fixed at the sources: Craft's "Great warships" and "Short of stores" (labels 92 px wide, every filter label 6 px left, every count box 6 px narrower on its right edge; the economy layout lint passes) and the Chronicle's page counter (60 px). Study's "Experimental Facilities" tab and the Golden Court's "The Empty Throne" tab are tight but whole. With engine strings the renderer showed "Military" for the header the game names "Armouries" (ZIN's replace text, which fits).
Focus names: with 147 px a line, 971 of 6,553 names take two lines (146 before) and none takes three, so all fit the plaque's two-line box.

The lead's reading: A is the safe step, buildable at once by rebuilding the faces; B is the step that matches the concept pictures, but it needs the narrow windows (Craft, the Chronicle's lists, the Golden Court's tabs) re-laid in the same change.
Decisions and Commerce were rendered too but show no text offline (their rows are engine lists), so the Chronicle and the Golden Court replace them on the sheet; the Works window could not be rendered (the renderer refused it: `ARTIFACT_LOGICAL_BATCH_LIMIT`, 555 MiB of SVG artifacts, a tool limit).
The renderer draws its full picture at 1920 x 1080 whatever resolution is asked; the windows are fixed pixel sizes, so the crops are the size they have at 1600 x 900, but tall windows end at the screen foot in the game.

**How the options were made** (to repeat): `tools/fonts/build_fonts.py` takes two preview flags, `--cap-scale` and `--line-scale` (default 1: the shipped faces stay byte for byte); `python -B tools/fonts/build_fonts.py --out <scratch>/fonts_A --only hoi_16mbs,hoi_18mbs,hoi_18,hoi_18b,hoi_20b,hoi_20bs,hoi_22tech,hoi_24header,hoi_30header,hoi_36header,vic_22,vic_18,hoi4_typewriter16,hoi4_typewriter22,cg_16b,cg_18b,hoi_16tooltip3,Arial12,standard,garamond_16 --cap-scale 1.2` (B: 1.4 and `--line-scale 1.2`; C: 1.6 and 1.4); a scratch mod root outside the tree with `descriptor.mod`, `interface/`, `gfx/fonts/`, `gfx/interface/`, `localisation/english/` and `common/scripted_guis/` copied (no junctions); each option's faces copied over `gfx/fonts/<face>.fnt|dds|tga`; `hoi4.gui_render` through a separate stdio server whose config's `modRoots` is the scratch root; artifacts over 1 MiB read from the tool's workspace storage because the resource read stops at 1 MiB; `python docs/plans/ui_fixes/scripts/text_size_sheet.py <scratch>` writes the sheet.

## 5. Plain faults of the audit's ranked list (worker 8, 21 November 2026)

The lead's list: the audit's (`docs/plans/audit_20261121/interface.md`, "The 25 most visible faults" and section 2) faults that are defects rather than design choices.
The renders are offline (`hoi4.gui_render` on a scratch copy with the built files and the 1.2 faces); the renderer draws at 1920 x 1080, and since the panels anchor to the top right at a fixed y, the 1600 x 900 and 1280 x 720 views are exact crops of it.

**Fixed.**

| Fault (audit rank) | Cause | Fix at the source | Check |
|---|---|---|---|
| Centred ZIN panels over the top bar at 1280 x 720 (19, finding 27) | Section 1's `center_right` placement counts from the screen's middle, so at 720 px the top of a 664 px panel came to y 48, over the top bar; the Chronicle's 720 check passed only because it read the offset as a y. | `lib/ui_layers.mjs`: `upper_right`, top y 136 on every screen (under the Aoaz bar, which is `upper_right` at y 95, 38 tall); `MAX_PANEL_H` = 720 - 136 = 584 and `PANEL_FOOT` 68 (the frame's band under the last content). `lib/mech_court_gui.mjs`: lists page at 6 rows (`ROWS`, was 10; the Hidden Council's house list keeps its cap of 10 as `LIST_CAP`), and a paged tab's page buttons sit under its own list instead of under the tallest tab, so no list makes a panel taller; heights on the 4 px grid. `modules/chronicle.mjs`: the columns 452 high (was 464), so the Chronicle is 1068 x 584 and ends at 720. | `ui_layers.test.mjs`: the fixed place, the list arithmetic, and `layerProblems` now fails a panel whose content runs past the foot of a 720 px screen; `chronicle.test.mjs`'s "fits 720 px" is meaningful again. |
| "Name PlaceHolder" in `countryofficercorpview.gui`, and two more of the kind: "Allocated: Placeholder 999", "Bank: Placeholder 999" and "Contract efficiency: TODO" in the Great Fairs (`countryinternationalmarketview.gui`) | The base files carry stand-in strings the engine overwrites; the writer emptied only exact `"PlaceHolder"` and `"Placeholder"`. | `data/ui/court_windows.json` `placeholderTexts` of both files. | `ui_military.test.mjs`: no written window keeps a placeholder, TODO or test string. |

Panel heights after the first fix: Realm 504, Watch and Strait 556, Accord 584, Road 584, Chronicle 584, Council 588, Dominion 600, Horde 608, Golden Court 616, Presence 640 (were 504, 560, 680, 584, 596, 664, 600, 664, 664, 640).

**The five tall panels re-laid (the lead's ruling, 21 November 2026: every line kept, each frame inside 720 px).**
`Panel.gaugeRows` (`lib/mech_court_gui.mjs`) lays gauges, or a gauge and a value line, two to a row in half the body's width (`HALF_W`, 276 px; the longest of these lines at the 1.2 size is "Unity: 100 of 100 of the Dark Lands held", 208 px in `hoi_18mbs`).

| Panel | Change | Height |
|---|---|---|
| Golden Court | The Court: the two 8 px spacer rows go; the Empty Throne: the four camps two to a row | 616 to 580 |
| Hidden Council | The Four Seats: the 4 px spacer under each seat goes | 588 to 572 |
| Presence | the three bonds two to a row, the spacer under them goes | 640 to 580 |
| Horde | the Horde tab: Unity and the border side by side, the spacer goes | 608 to 576 |
| Southern Dominion | the Sworn tab: the 8 px spacer goes, "Envoys received" and "Pact of Spoils" side by side | 600 to 572 |

Every panel is now at most `MAX_PANEL_H` (584) tall, so its whole frame stands on a 1280 x 720 screen under the Aoaz bar; `layerProblems` fails a taller one, and `ui_layers.test.mjs` builds all eight mechanic panels and checks them.
Renders at 1280 x 720 and 1600 x 900 (offline, the 1.2 faces) of the Court's two re-laid tabs, the Council's seats, the Presence, the Horde tab and the Sworn tab: every line in place, nothing cut, the frames end above the screen's foot.
Seen in the renders and not mine: the Horde's heir and Warking marks draw over each other offline, because the renderer ignores their flag triggers.

**Not fixed: a design decision or a game check is needed.**

- **Economy windows to the screen foot (10, finding 21).** The economy lane's accepted rule, held by its tests, is that these windows follow the screen ("the queue shows ten at 900 high and six at 720, and the window follows the screen" and seven more tests in `economy_windows.test.mjs`). Giving every window under the bar its 1280 x 720 height at every resolution is one rule in `modules/ui_layout.mjs` (`underTopBar`) and I had it working, but it fails those eight tests, so I took it out: shorter windows with fewer rows on tall screens, or the current full-height windows, is the lead's call.
- **Host Designer stat labels (12, finding 23).** The stat rows are 130 px in 160 px panes with a scrollbar (`designer_stat_entry`, three panes side by side). At the chosen type size "Stored Essence Carried: " is 131 px, "Wounded Returning and Will to War Shield: " 240 px, and "Max Speed: " with "4.0 miles a day" 150 px, against at most 140 px of row: no row width fits them. The fix is wider panes (a re-lay of the designer's lower half) or shorter wording (the text lane's). The 1.2 type size (section 4) made these rows tighter; I did not render the designer in section 4. Resolved below (Designer stat panes).
  The lead's ruling (21 November 2026): widen the panes so the labels fit at the 1.2 size, never shorten the wording, and show the render first if widening breaks the window's composition. The three panes need about 310, 180 and 200 px (label, figure and scrollbar), 690 px with gaps, where the window gives them 528 (x 630 to 1158 of 1188), so they cannot widen in place: a re-lay of the designer's right column is drawn and sent to the lead before anything is committed (below, Designer stat panes).
- **Host Designer's doubled "Equipment" (12).** Not found in the source: `non_hq_view` and `hq_view` each carry `division_equipment_btn` at the same place (483, 104) with the same text and sprite, the offline render draws one label, and the template symbol of `hq_view` is not visible in the game picture, so `hq_view` itself is hidden. The two copies in `17fc500b3/d35` sit about 3 px apart vertically. A game picture with the designer on an HQ and a non-HQ template would settle it.
  **Game-look check (the lead: next Linux run).** Window: the Host Designer (`countrydivisiondesignerview`), opened by the capture's designer step (`cmd-designer.txt`: Raise & Muster, then the Edit of the first host roll, Wall Garrison, at 814, 291), at 1600 x 900.
  1. With the mouse on the designer's frame band (1173, 412, as the step leaves it), capture; crop 440, 190 to 640, 260 (the Equipment button) at 4x.
  2. Move the mouse onto the button (about 547, 213), capture the same crop: if the doubling changes with hover, the cause is the button's state frames.
  3. Click the button (it opens `division_equipment_view`), capture the whole window, close it with its close button, capture the crop again.
  4. If the run can reach an HQ template (a template whose first regiment is a command unit), open it and capture the crop: the HQ view carries the same button at the same place.
  What to report: the four crops side by side; whether one or two labels show in each.
- **"Other countries" (22).** The hooded figure is ZIN's own unknown-leader portrait (`gfx/leaders/leader_unknown.dds`, used for every leader the engine does not know) and the empty banner is the flag frame's default, which the engine shows for the "other countries" entry. What that entry should show is new art. Recorded in the art debt below.
- **Tooltip over the Aoaz bar (24).** The engine places a tooltip at the cursor; no element key moves it. The global defines `TOOLTIP_SCREEN_TOP_OFFSET_Y` and its siblings (base `00_graphics.lua` lines 1346 to 1349) may keep tooltips off the screen's top band, but would move every tooltip and are untested; a game check first.
  **Game-look check (the lead: next Linux run).** The define goes into a test overlay only (a `common/defines/zz_test_tooltip.lua` with `NDefines_Graphics.NInterface.TOOLTIP_SCREEN_TOP_OFFSET_Y = 134` laid over the run's copy, never into the tree), at 1600 x 900:
  1. Without the overlay: the mouse on the Aoaz bar's Golden Court button (`zin_aoaz_panel_court`: the bar at x 1064, y 95 on a 1600 px screen, the button at 504, 7 in it, so about 1580, 114), wait one second, capture the top 300 px of the screen.
  2. The same with the overlay.
  3. With the overlay, the mouse on a top-bar button (politics, about 199, 63) and on a map province just under the bar (about 800, 160), one capture each.
  What to report: where each tooltip's top edge stands in each capture; whether the define moves tooltips below y 134, only clamps those that would rise above it, or does nothing.
- **Town labels overprint (18).** ZIN keeps the base game's victory-point label (`mapicons.gui` `victory_point_mapicon`, `hoi_20bs`) and label defines (`VICTORY_POINT_MAP_ICON_TEXT_CUTOFF`); the overlap comes from two towns standing close (map data, the map lane's). The 1.2 type size makes map labels larger too, so overprints grow.

**Art debt.**

| Picture | Sprite | Texture and size | Where it shows | Note |
|---|---|---|---|---|
| "Other countries" entry of country selection (audit 22) | `GFX_leader_unknown` | `gfx/leaders/leader_unknown.dds`, 156 x 210 | the portrait of the "Other countries" tile (`frontendgamesetupview.gui` `country_entry`, `country_leader`, scale 0.72) and every other unknown-leader slot (30 uses in ZIN's windows) | a generated picture through `hoi4_imagegen` (portrait family, 156 x 210) that reads as "the many other realms" and still suits an unknown leader; the empty banner under it is the tile's flag slot (`country_flag`, `GFX_shield_medium`, the base game's masked flag), which the engine leaves without a flag for this entry and ZIN cannot set, so the banner stays empty unless the picture is drawn to carry the meaning alone |

**Designer stat panes: done (the owner, 21 November 2026, answers 107 and 108).**
The three panes share one row template (`designer_stat_entry`), and the engine draws the 3D model into a fixed 249 px view beside them in a window that must end 8 px before the map-mode column at 1280 x 720 (at most 1190 px, it is 1188), so no pane can widen and no stacking keeps the model's size.
The face of these rows is `hoi4_typewriter16_inverted`, which draws `gfx/fonts/garamond_16` (data/ui/textcolors.json aliases); my earlier figures measured the file named after the face instead, and before an apply the old size, so they were wrong twice.
- The rows draw in `zin_designer_stats`, ZIN's own face like `garamond_16` at the base size: the one exception to the 1.2 type size, named in `data/ui/fonts.json` `size.exceptions` with its reason, kept unscaled by `tools/fonts/build_fonts.py`, defined by its alias in `textcolors.json` with `hoi4_typewriter16_inverted`'s colour and codes, and explained in the designer's note in `data/ui/military_ui.json`.
- The row is 136 px (was 130), its label box 112 (was 106), its figure box 86 ending at the row's end; the three grids' slots follow; the panes, wells and every other element stay where they were.
- `STAT_ARMY_CASUALTY_TRICKLEBACK` reads "Field Healing: " (was "Wounded Returning and Will to War Shield: "), changed at its source `data/text/ledger.r3.json`, from which every language file is written. Its tooltip `STAT_ARMY_CASUALTY_TRICKLEBACK_DESC` already says both parts: losses saved and returned to the pool of levies, and saved casualties not costing Will to War, so it is unchanged.
- Check: `ui_military.test.mjs` "the Host Designer stat rows fit 136 px in the base-size face named as the type size exception" measures every real row with its widest figure in the face's own glyph table as built; the Unit Details test now names the longest labels left.
- Seen: the offline render does not draw engine rows, so the rows were drawn into the 1280 x 720 and 1600 x 900 renders with the face's own glyph table and atlas at the built geometry: all 31 rows whole, the tightest "Stored Essence Carried: 0.0" (132 of 136 px). Not covered: equipment names in the Gear Cost pane longer than "Bows and Crossbows"; the game draws its own.

**The 1.2 sweep of the generated engine windows (the lead, 21 November 2026).**

Two measuring faults, fixed first in this repository (`tools/content/lib/`), each with a test in `gui_lint.test.mjs`:
- `fontmetrics.loadFont` cached fonts by face name, so a second font root gave the first root's metrics; it now caches by the glyph table's path (`loadFontFile`).
- The layout lint measured the glyph table named after the face, not the table the face's definition names, and only the applied tables; `faceFont` now resolves a face through its fontfiles (data/ui/textcolors.json aliases, or a staged .gfx) and looks first in the faces the build ships (`art/source/fonts/zin`), so `hoi4_typewriter16_inverted` measures as `garamond_16` at the shipped size. A hidden text box (`hide = yes`) is not checked.

The check, `text_size.test.mjs`: the lint's text rule over every window ZIN writes from the base game's (military, court and economy windows, the dialogs, the opening screens) fails on any cut label; a waiver names its element and reason and fails when stale.

| Window | Label | Fix at the source |
|---|---|---|
| Commerce | Guild Workshops, Folk Wares, Hired Workshops, Trade Steward | the names 120, 78 and 122 px with their counts moved after them inside the dividers; the steward label 100 (`economy_windows.json`) |
| Carriage | Standing, Needed, Balance, In arsenal; Great Rituals | the headings keep their columns' right edges: Standing 56 px a little left, Needed and Balance grow left, In arsenal on two lines in the heading band; the ritual label 100 |
| Intel ledger | Workshops, Armouries, Shipwrights | names 86 px; the estimates right-aligned 30 px after them; the damage marks 2 px right |
| Craft | the empty-list line | two lines in its well |
| Wings overview, Host tray | the unassigned-hosts line (already cut at 1.0) | two lines in its bar, centred where the one line was |
| Diplomacy | "No gear to send in this category" (both lend-lease panes) | 220 px, centred as before |
| Decisions | Small Tidings | 96 px |
| League | the tab notes (already cut at 1.0); the counsellor lines | the notes three lines of 440 px in the dark layer; the counsellor lines 260 and 300 px |
| League | the slider's current figure (already "cut" at 1.0) | the base game's stand-in key emptied: the engine writes the figure there, as max_amount's "0" beside it |
| Court of Whispers | the three notes (already cut at 1.0) | two lines each in the room under them |
| Peace council | the instructions (already cut at 1.0) | two lines |
| Options, Game tab | "Open the offline Chronicle of Aoaz first" (already cut at 1.0) | two lines of 160 px inside the tab's 240 px body (`ui_dialogs.mjs` SETTINGS_PATCHES) |
| Country selection | Alignment | the first column's label 78 px (`ui_frontend.mjs`; the value keeps 124 px) |
| Court of Whispers | the branch count | hidden in the base game too: not drawn |

The lead's choices (21 November 2026), now built, with no waiver left in `text_size.test.mjs`:
- League, the Intrigue tab: the lead chose wider tabs into their gaps if the tab art scales cleanly; it does not (GFX_zin_court_league_tab is a plain two-frame sprite, 192 x 40, not a nine-slice), so his fallback is built: only the Intrigue emblem at 0.8 (424, 17), its label at 451 and 56 px wide; the other four tabs unchanged. Seen in the 1600 x 900 render: "Intrigue" whole, the five emblems in place.
- Court of Whispers, the spymaster tablet: "Seek the Post of" / "Master of Whispers" on two lines (150 px box, 36 tall, y 58) on the kit tablet at 214 x 44 (`kitSwaps` GFX_spymaster_button; the tablet's sized copy is drawn at that size), its cost right-aligned beside them at y 67; the tablet runs to y 98 of the agency header's 120. Not seen: the renderer does not draw the spymaster block.
Gear Cost: the longest archetype name of the mod's equipment is "Bows and Crossbows" (92 px in the designer's face), which fits with a five-figure cost; the designer test measures every archetype.

**For the next Linux game look (the renderer cannot draw these):**
1. The Intel ledger (`country_intel_ledger_view`; the renderer stops at its artifact limit, as with Works): open a realm's intel ledger on its economy tab and capture the works block (Workshops, Armouries, Shipwrights with their estimates and damage marks).
2. Options, Game tab (`menu_settings_ingame`; the renderer draws the four tabs over each other): open Options from the pause menu, the Game tab, and capture its last rows ("Open the offline Chronicle of Aoaz first" on two lines beside its checkbox).
3. Court of Whispers before a spymaster is chosen in the League: capture the spymaster tablet (two lines and the cost).

**Left alone as design (the lead's list and the same kind):** the top bar (K218), the focus screen's ground and plaques (K205), the state view's layout, the Golden Court's meters and empty half, the event window, map unit counters, mixed icon forms (politics, country selection), the alert row and the army tray, the minimap and map-mode column, round technology and doctrine icons.

## 6. The audit's remaining faults: triage (worker 8, night of 21 November 2026)

Method: every finding of the interface report and its ranked list was sorted into done, needs a game look, needs a design decision, or another lane's; then the layout lint (every rule, `lib/gui_lint.mjs`) ran over all generated engine windows, and over each base-game original the same way, keeping only the findings ZIN's versions add.

**Done** (sections 1 to 5): window order (4), the red border (5), text contrast (7, 18, 20, 24, Aoaz bar 'Defiant'), text size (6, 8, 10, 14, 26 small type), the panels at 720 (19, 27), the placeholders (gameplay report), the designer's stat rows (12), every cut label of the generated windows at 1.2 (the sweep, 32 labels), the Gear Cost names.

**The lint, ZIN's own findings.** 944 findings over 61 windows; 88 that the base-game originals do not have. Of those, 28 are in the economy windows and carry their reasons in `economy_windows.test.mjs`; one is the map icons (map lanes). The other 59, read against the source:
- Not faults (the lint cannot see the engine's states): the League's scroll sections and sizers leaving their windows (scrolling content), the tray's 21 px stat buttons drawing the blank template (`GFX_zin_technology_blank`, the engine's own picture goes there), decision rows' cost line (centred at the same height as the name, which is vertically centred in a taller box), the occupied-territories icon (drawn only while the realm occupies land), text drawn on its own button or band (the League goal header, the goal cost, the fleet's assign button).
- Small alignment differences of 1 to 8 px in rows the engine fills (army card buttons, fleet header, task force row, officer corps spirit switch, research slot designer mark): not visible without the engine's rows; listed for the game look rather than moved blind.

**Needs a game look** (state the renderer cannot draw), in capture order: the Intel ledger works block; the Options Game tab's last rows; the spymaster tablet; the doubled 'Equipment' (section 5); the tooltip define (section 5); the politics occupied-territories row while occupying land; the designer's equipment sub-view ('Allow new equipment' text against the foreign-equipment button, 680 px² by the lint); the new-league window's 'invite all' title against the window's foot.

**The design decisions, the lead's rulings** (22 November 2026, made under the owner's standing rules so they do not take his time):
1. Economy windows held to the screen's height or ended under their content (audit 10, 21): they keep the screen's height, like the base game's right-side panels. The empty well gets a real empty state, a generated picture and a line of ZIN text, never a bare navy field. To carry out.
2. Host Designer opened over Raise & Muster shows that window's lower half below it (audit 22): follow what the base game does with its own designer over the recruitment panel; if it has no rule, close Raise & Muster's panels while the designer is open. To carry out.
3. The Golden Court's selected and unselected tabs differ in hue only (audit 25): the selected tab gets the kit's lit tab art, as ZIN's other tab sets do. To carry out.
4. Empty Study slots show black squares with only a label (audit 19): a slot picture per slot kind, new generated art. Queued as art.
5. 'Other countries' (audit 22, art debt in section 5): its picture is drawn. Queued as art.
6. Icon forms mixed in one grid (audit 11, 35), round technology and doctrine icons (20), base-game commander traits, medals and MIO icons (21): each family keeps its own form (K152, K156, K195), no round roundels, and the base game's commander traits, medals and MIO icons are replaced (K130). Queued as art, one family at a time.
7. Idea pictures 64 x 64 in 65 x 67 slots, 1 to 4 px short (audit section 6): the family is re-cut to the 65 x 67 slot; the slot frames stay as they are. To carry out.

**The rulings carried out (worker 8, 22 November 2026; built in the generator, not yet applied):**
- Ruling 1, the empty wells. Eight generated pictures in the Great Fairs panel's own painted style and gold cord rule (gpt-6-luna, `art/source/ui/windows/empty_<list>.png`, records in `art/source/provenance.jsonl`), each a window picture of `data/ui/military_ui.json` (`GFX_zin_empty_<list>`, `gfx/interface/zin/windows/`), laid under the list's grid beside its own line of ZIN text, so the list's rows cover both once it fills: Craft's work lines (180 x 120, the list shows 190 px at 720), Raise & Muster's lines, the Hosts, Fleets and Wings overviews (288 x 192), Commerce's trade list (120 x 80, centred with its notice as one group in the list's middle), the Great Fairs' contracts (288 x 192, its notice moved to the well's top; `data/ui/court_windows.json`) and Works' list, which had no notice: `ECON_WORKS_LINES_EMPTY` "Nothing is being built. Choose a work on the right to begin one." The windows keep the screen's height.
- Ruling 7, the idea pictures. Every ZIN idea picture is cut to the base game's 65 x 67 slot, the slot frames unchanged: the national spirits of `modules/idea_art.mjs` (the plate cut to 65 : 67 about its centre, never stretched), the catalog medallions of `modules/presentation.mjs` (a 65 : 67 rectangle of the same area and diagonal as the old square in the enamel field) and emblems (fitted in 61 x 63), and the peoples' emblems (`art.ideaEmblems`, 65 x 67; the people strip keeps its 64 x 64 copy). Laws' round cuts (`gfx/interface/zin/round`) are not ideas' pictures and keep 64 x 64.
- Ruling 2, the designer over Raise & Muster (the lead's pick A of 22 November 2026). Neither branch of the first ruling could be built. The base game has no rule to follow: it leaves its recruitment panel (`countrydeploymentview`, full height, slid in at the upper left) open and centres its 1200 x 720 designer over it, so the panel shows beside and below the designer at 1600 x 900 and 1920 x 1080, which is the fault itself. Closing Raise & Muster while the designer is open cannot be scripted: both are engine windows, and no GUI property, trigger or effect hides one engine window while another is open. Built instead: the designer runs from the bar to the screen's foot (`height = 100%%`, which fills from the window's own place to the screen's edge; `toFoot` in `modules/ui_layout.mjs` keeps it, where every other window under the bar gets `height = -92`), so it covers Raise & Muster's whole column at every height, and is 628 px tall at 720, as it was 624. The button row was already anchored to the foot. The composition pane and the three stat panes grow downward (each a gap above the foot: the wells 78 px, the stat lists 82 px; negative sizes count from the element's own place), the regimental support row stands at the composition's foot so the growth opens between the battalions and their support, and the stat lists show more rows. The 3D view and the terrain pane keep their engine size. The views that open over the composition (battalion picker, equipment, emblem picker, model picker) grow with it.
- Ruling 3, the lit selected tab (the lead's pick A): an imagegen edit of the tab sheet (`kit_tabs_rows`, candidate -v2, the lit tablet as style anchor) with the selected tab's gilded edge in bright polished gold and its crimson field warmer and raised, the other three tabs and the rows asked to stay. Only the selected cell is taken from the edit (with the sheet's own alpha), so every other frame is unchanged. Not installed: the lead checks the sheet first, because the whole tab family changes with it (15 textures: the kit tab, engine tab, ledger tabs, diplomacy and unit tabs, the court's league, market and peace-conference tabs, and the base-game tab textures cut from the same cell).
- Rulings 4, 5 and 6 are queued as art: the Study slot pictures per slot kind, the 'Other countries' picture, and the icon families one at a time (commander traits, medals and MIO icons replaced; technology and doctrine icons without roundels).

- Windows under the bar reach the screen's foot (the lead, 22 November 2026, after ruling 2). The generator (`modules/ui_layout.mjs`) turned every under-bar root's `height = 100%%` into `height = -92`, reading a negative size as "the parent's height less so much". The engine reads it as the gap alone, counted from the element's own place (`.claude/skills/hoi4-scripted-gui/references/engine-behaviour.md` section 1; the Great Fairs captures b27 d59 and d64 showed it), so every one of those windows ended 92 px over the foot (536 px tall at 720), where the base game's full-height panels (`height = 100%%` from y 78) run to the foot. The conversion is gone and the comment states the engine's reading; `toFoot` (the designer's exception) is gone with it. Windows changed, each now from the bar to the foot as its base-game counterpart: Craft (`countryproductionlineview`) and its two gear lists (`production_equipment_window`, `production_equipment_window_military`), Works (`countryconstructionsview`), Raise & Muster (`countrydeploymentview`) and its Host Rolls (`templatedeploymentwindow`), the Host Overview (`countryarmyview`), Commerce (`countrytradeview`), Carriage (`countrylogisticsview`), the Great Fairs (`countryinternationalmarketview`), the decisions (`countrydecisionview`), the officer corps (`countryofficercorpview`), diplomacy (`countrydiplomacyview`), the new league (`faction_setup_window`), the army list (`unitview.gui` `armies_view`) and the Host Designer. Kept as they are, because they have fixed heights by design: politics (626), research (616), the League (596), the Court of Whispers (618), the market access overview, the air selection, the subsidies overview (its own `-92`, a popup with a 590 px base) and the home base selection (70%%). Every list inside them keeps its gap above the foot, so each list gains 92 px of rows. Renders at 1920 x 1080 before and after: `under_bar_windows_before_after_1920x1080.png` in the lead's notes folder.

**For the next game look (ruling 1):** the offline renderer draws no engine list and overlays every tab, so it showed Raise & Muster, the Wings overview and Commerce's picture in place, cut Craft's picture under another state's box, and drew no Great Fairs contract well and no Works window (its render passes the artifact limit). In the game, with every window under the bar now reaching the foot: each window's foot clear of the bottom tray and the alert row as the base game's panels are, and each picture under its notice with the list empty, the first rows covering it as lines are added, and Craft's picture whole at 1280 x 720.

**The army card's name** (found while testing ruling 1, fixed 22 November 2026): "12th Host of the Lake Marches" measured 253 px in hoi_24header at the shipped 1.2 size against the card's 218 px name box (`unitview.gui` army_badge_view group_name), and the card's three rows are full. The owner chose the old size for the name (answer 129, 'Old size for the name'), as for the designer's stat rows (answer 107): the name draws in `zin_army_name`, hoi_24header at the base size, the second face in `data/ui/fonts.json` size.exceptions; nothing else on the card moves. At the base size the long name takes about 211 px and the engine's own names ('Army Group 999', 'Army 999') far less; `ui_military.test.mjs` measures them in the face as built, and `text_size.test.mjs` holds the list of base-size faces to the owner's two answers.

**Another lane's, not touched:** the top bar, the alert row and the army tray buttons (K218 lane); the map look, town labels, unit counters and realm names (map lanes); the focus screen's ground, plaques and states (K205); the state view; the event window; the minimap and map-mode column.

**Two large plain faults outside the window layouts**, waiting for the lead to assign:
- 71 % of focus `available` blocks (1,162 of 1,646) test a flag, variable or scripted trigger with no tooltip, so the player reads the raw identifier (audit rank 2, CLAUDE.md section 2 rule 7). The fix is at the focus compiler (`tools/content/modules/focus_compiler.mjs`): every condition wrapped in a localised `custom_trigger_tooltip`, as the later shared trees do, with ZIN wording for 114 flags and the variables.
- Base-game wording still reachable in the text sweep's families whose gate is off (diplomacy, unit, ledger, factions, technology and more; `docs/plans/interface_r3/vanilla_remnants_interface.md` row 10): ZIN wording per family, then the family's gate on.
  Done (worker 8, 21 November 2026): the record of 13 November was stale; every family but six already had its gate on. Of the six, battle, naval and air held no base-game wording; trade's 78 and supply's 26 keys are all worded by the economy module (`data/economy_text_ui.json`), which only the full build sees, so they join the sweep test's full-build families; intelligence's last 6 keys (the informer web, agents among the wings) are worded in `data/text/intelligence.night.json`. All six gates are on (`data/text/families.json`); achievements stays off, its screens hidden by design. The focus tooltips (item above) were already done in 89e87088d: the compiler words every shown condition and `checks/focus_tooltips.mjs` gates the build.

## What only a game run can show, and the capture steps the lead needs

Nothing here was built or seen in the game; the lead builds and applies.
Steps for the next run (they extend the audit's section 8):

1. **Window order**: open the Chronicle from the Aoaz bar, then press the politics, decisions and focus keys one after another with a picture after each (each base screen must draw over the Chronicle); close them; open the Golden Court with politics open (the Court must stand clear at the right edge); open the Chronicle with the Court open (the Court must close); open the Road's decision with the Chronicle open (the Chronicle must close); drag the Court by its frame (does a top-bar child still move?); an event by console with the Court open (the event must be on top).
2. **Red border**: Aenor's demilitarised state (241) at three zooms, and at night; select a host and drag it over a realm with no access (the "no access" outline on ZIN's realm border), at the default zoom and zoomed out; one picture in the strategic map mode. Compare with `red_border.jpg`; if the line is the base game's red, the engine clamps negative colours.
3. **Text contrast**: Study (the "0" and "+24%" on the vellum), Craft's header, the Aoaz bar of a realm whose meter reads Defiant, Decisions with an unaffordable cost, one tooltip with red and green figures; measure them with the audit's `contrast.py`.
4. **Resolution**: the map with the Golden Court open at 1280 x 720 and 1920 x 1080 (rule 2's place and the 720 overrun).
5. **A wild state gains an owner**: with roster v2's map, give one wild Ember Lands, far north-west or South Lands state to a realm by console (`transfer_state`), then check that `on_state_control_changed` fired: the state shows its heat, far ice or dry land (`zin_world_apply_heat`, `zin_cold_apply_far_ice`, `zin_east_apply_dry_land`, `docs/zin_dynamic_effects.md`); if it shows none, the hook does not fire for a state with no former controller and the transfer paths must call the three effects themselves.

## Simplifications, omissions and blockers

- The text-colour fix covers the audit's measured pairs and the matrix in `text_contrast_pairs.json`; the 22 other ink-text elements keep their faces (section 3).
- The red border keeps a single-colour line; a two-tone line would need a border texture or shader change and was not done (section 2).
- The Chronicle and the Road cannot clear a base screen at 1600 px (section 1); centred placement for them was not kept, because it hid more of both.
- Text size: no font changed (the owner chooses first); the Works window was not rendered (tool limit) and Decisions and Commerce show no rows offline.
- Section 5: the economy windows stay held to the screen height (the lead's ruling); the designer's doubled label and the tooltip define wait for the game look; "Other countries" waits for its picture; the town labels are the map lane's.
- Pre-existing test failures met and not touched: `chronicle.test.mjs` (four vault sections neither cited nor excluded, the lore lane's) and three `high_roads.test.mjs` tests that need a staged build.

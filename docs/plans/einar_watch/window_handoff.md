# The Stranger's Road: window handoff (K133, map window)

**Status:** the window builds on the accepted background, its 8 tests pass, and the map, company row, action row and right column now sit on the painted regions of `bg-v2-p1.png`. The visual gate is still open for four items: the renderer does not evaluate the temporary-variable ages; the interim family faces are not final art; the Captive face is drawn for a non-captor in the render; and the resolution and naming states are not verified by this tool. Nothing is installed in the repo tree and no content build was run.

## Files changed (this worker)

- `tools/content/modules/mech_einar_watch_gui.mjs` (untracked until the lead commits it).
- `tools/content/mech_einar_watch_gui.test.mjs` (new; 8 tests).
- `docs/plans/einar_watch/window_handoff.md` (this file).

No other repo file was written. Previews and scratch mod roots live under the session scratchpad (`road2/`).

## Hook the lead adds

In `tools/content/build.mjs`, after `buildEinarWatch` (the window reads the watch's categories `data.t3` and `data.t4`):

```js
import { buildEinarWatchGui } from './modules/mech_einar_watch_gui.mjs';
// ...
await buildEinarWatchGui(staged, { data: watchData });   // watchData = mech_watch.json
```

`rawPath` defaults to `rawFile` from `lib/paths.mjs`, so the accepted pictures are read from `ZIN_ART/raw/ui/road/` first and `art/source/ui/road/` second. The build also reads `mech_company.json` and `mech_journey_einar.json`.

## Painted regions of the accepted background (measured)

Measured on `docs/assets/zin_einar_watch/processed_png/bg-v2-p1.png` (1120 x 584) with a pixel-profile scan, not estimated. The window's background is this picture at the window origin, so window and picture coordinates are the same.

| Region | Painted edge (x, y) | Used for |
| --- | --- | --- |
| Title band | y 0 to 50, then the frost strip at y 51 to 56 | title, close button (the bg paints the frost strip, so the window draws none) |
| Map socket | bronze frame x 6 to 673, y 66 to 410; dark interior x 21 to 664, y 73 to 400 | the map |
| Divider | x 683 to 690 | not drawn over |
| Company band | y 420 to 501 (bronze lines 420 to 422 and 499 to 501); x 16 to 676 | the company plate (x 20, y 425, 652 x 72) |
| Action band | y 511 to 559 (lines 512 to 513 and 557 to 559); x 16 to 676 | the four action faces (y 513, 44 px tall) |
| Right column, top panel | vellum x 703 to 1100, y 68 to 224 | the stranger (x 712, y 70, 380 x 152) |
| Right column, middle panel | vellum x 703 to 1100, y 240 to 418 | his deeds (x 708, y 240, 388 x 178) |
| Right column, bottom panel | vellum x 703 to 1100, y 433 to 556 | the thread lamps and other eyes (x 708, y 436, 388 x 122) |

## Where the accepted background disagrees with the plan

1. **The map socket is smaller than the plan's.** The painted interior is 643 x 327, so the map is 600 x 300 (2:1), centred at (43, 87). The plan's 688 x 344 cannot fit the painted socket. `INSET` is now 600 x 300, the base DDS is derived at that size, and the stop positions follow it.
2. **The frame and edge sprites are not drawn.** `map_frame` has its opening at about 720 x 332 and `map_edge` at about 710 x 317, both wider than the painted socket, so their opaque rings would sit over the divider and the bg's own bronze. Both sprites remain registered (their accepted DDS is staged) but unused. The lead decides whether to drop them or to re-make them for the bg's socket.
3. **The accepted panel is 160 px high, but the silhouette is 176 px.** The silhouette is drawn in a 132 x 146 box and clipped at its bottom (about 30 px of the hood and cloak are cut). A 146 px portrait is the honest fit; a taller portrait needs a taller panel.
4. **Four action faces of 168 px do not fit the band.** Four 168 px faces need 672 px and the band's inner width is 652. The faces are 156 x 40 (the family art's size is changed to 156 x 40 in `ART`), spread at a pitch of 161 from x 6 to 646. The accepted family art must be re-made at 156 x 40.
5. **The bg paints the frost accent** under the title, so the window's own accent strip is removed.

## Placement

- Map: 600 x 300 at (43, 87), inside the painted socket (`MAPBOX.map`).
- Company plate: 652 x 72 at (20, 425). Nine sockets at a pitch of 47 from x 4 (the ninth ends at 428). "With him" and the total at x 436 (56 wide). The Following seal at x 498 (48 px); its heading and line at x 552, 98 wide, inside the plate (x 650 of 652). The line is two lines at most ("Bands pledged to him." / "No band pledged yet.").
- Action row: 652 x 44 at (20, 513). Three slots of 156 px at x 6, 248 and 490, y 2: Aid (slot 1), Bend (slot 2), and Strike (slot 3). The Captive shares slot 3 with Strike: a captor sees The Captive there and no Strike; every other realm sees Strike. The fourth slot is removed.
- Stranger (top right): 380 x 152 at (712, 70). Portrait box 132 x 146 at (4, 4). Name at x 144 (232 wide). Seal at (144, 26). Clarity label and value at x 216. Legend at y 90. Renown, Regard and Delay on their own rows (y 106, 120, 134; 14 px each). Each line has its own row inside the vellum.
- Deeds (middle right): 388 x 178 at (708, 240). Heading at y 6. Three rows at y 32, 78 and 124; each row has the source and place in a 276 px box (two lines, 40 px tall) and the age in a 96 px column at x 288 (right aligned).
- Threads (bottom right): 388 x 122 at (708, 436). Lamps at y 8. "Other eyes" at y 52, the grid at y 74.

## Pending interim sprites and art decisions

- `GFX_zin_road_family` and `GFX_zin_road_family_locked` (156 x 40 action faces): interim chrome until the family art is accepted at 156 x 40.
- `GFX_decision_zin_road_open` (the opener icon): the interim scroll.
- `GFX_zin_road_map_frame` and `GFX_zin_road_map_edge`: accepted, registered, not drawn (see disagreement 2).
- `GFX_zin_road_map` (the map base): derived by code, not pending.

## Accepted sprites: raw path mapping (drawn sprites only)

The lead places each source under `art/source/ui/road/<name>.png`, mirrors to ZIN_ART and writes provenance.

| Final raw path | Source PNG (`docs/assets/zin_einar_watch/processed_png/`) | Size, frames | Sprite | Drawn |
| --- | --- | --- | --- | --- |
| `ui/road/bg.png` | `bg-v2-p1.png` | 1120x584, 1 | `GFX_zin_road_bg` | yes |
| `ui/road/socket.png` | `socket-v1-p1.png` | 48x48, 1 | `GFX_zin_road_socket` | yes |
| `ui/road/seal.png` | `seal-v1-p1.png` | 320x64, 5 | `GFX_zin_road_seal` | yes |
| `ui/road/lamp.png` | `lamp-v1-p1.png` | 72x32, 3 | `GFX_zin_road_lamp` | yes |
| `ui/road/silhouette.png` | `silhouette-v1-p1.png` | 132x176, 1 | `GFX_zin_road_silhouette` | yes (clipped to 146) |
| `ui/road/mark.png` | `mark-v2-p1.png` | 72x24, 3 | `GFX_zin_road_mark` | yes |
| `ui/road/dot.png` | `dot-v4-p1.png` | 16x8, 2 | `GFX_zin_road_dot` | yes |
| `ui/road/marker.png` | `marker-v3-p1.png` | 96x40, 3 | `GFX_zin_road_marker` | yes |
| `ui/road/fog.png` | `fog-v4-p1.png` | 384x64, 4 | `GFX_zin_road_fog` | yes |
| `ui/road/map_frame.png` | `map_frame-v1-p1.png` | 736x376, 1 | `GFX_zin_road_map_frame` | no (registered only) |
| `ui/road/map_edge.png` | `map_edge-v1-p1.png` | 720x360, 1 | `GFX_zin_road_map_edge` | no (registered only) |

The module checks each strip's pixel size against size times frames and stops the build on a mismatch. Multi-frame sprites are `spriteType` with `noOfFrames`, as vanilla `acesview.gfx` does, and the GUI selects a frame with `frame`.

## Layout changes this pass

- The frame and edge sprites are no longer placed; the window's accent strip is removed; the map sits in the painted socket.
- The company row is one plate on the band (sockets pitch 47). The Following seal and text are inside the band's right end.
- The action faces are 156 x 40 on the band; each has an overlay label (Aid, Bend, Strike, The Captive), and each face's click is bound by `effectname` (the close button too).
- The right column is three plates on the three painted panels. Each stranger line has its own row. The deed rows are two lines each with the age in its own column.
- Stops are clamped to a half mark box inside the map, so a rim stop's mark is never cut.
- The legend is shortened to "Heard [age]." (the clarity word is already on its own line).
- The Following count is read through literal cases from the band cap (10 in the company data), since text cannot read an array index in this renderer.
- Companion labels show only while the company holds that companion (their visibility is gated on `global.zin_company^num`).

## Round 3: action row, z-order, the Following line

- **The squares.** The small squares at the seams were the action faces' interim textures, drawn by the renderer at the texture's own size rather than at the declared 156 x 40, with their corner pieces showing between neighbours. The chrome texture (`chrome/button.dds`, 396 x 30) drew them; `chancery/inset_small.dds` (48 x 48) drew 48 px squares; `chancery/plate.dds` (97 x 97) draws about 92 x 68 with no seams. The plate is the interim now. A 156 x 40 texture is needed for the faces to be exact: no accepted 156 x 40 art exists yet, and I did not crop or process a picture to make one (the freeze). The faces therefore overflow the 44 px band in the render (about 24 px below its bottom edge). **This row is not signed off until the family art is accepted at 156 x 40.**
- **Captive and Strike.** The Captive shares Strike's slot. A captor sees The Captive and no Strike; the rest see Strike. The fourth slot is gone. The locked faces are icons placed at each button's own x and y, and the labels are overlays with the same bounds.
- **Z-order.** The fog clouds are drawn first, then the dots, marks and marker. In the Trail stage 8 render the marker stands clear of the clouds beside it.
- **The Following line.** The total moved left (x 436, 56 wide), the seal to x 498, and the text box to x 552, 98 wide. "Bands pledged to him." and "No band pledged yet." now take two lines, inside the band.
- **The accepted `map_frame` and `map_edge` are unused.** Their openings (about 720 x 332 and 710 x 317) are wider than the painted socket of the accepted background (643 x 327), so drawing them would put their opaque rings over the divider and the bg's own bronze. They stay registered and their DDS is staged, but nothing draws them. The lead decides whether they are dropped, or re-made for this background.

Evidence this round (1920 x 1080, UI scale 1): `prev/ghost8_1920-full.png` with crops `prev/ghost8_crop_map_company.png` and `prev/ghost8_crop_right.png`; `prev/captor_1920-full.png` with crop `prev/captor_crop_map_company.png`.

## Tests

`node --test --test-concurrency=2 tools/content/mech_einar_watch_gui.test.mjs`: 8 of 8 pass. The tests cover: every stop on its pixel kind, no two marks overlapping after fanning, every mark inside the socket, the 30-stop capacity (31 throws), the legs following the route, every sprite the GUI names being registered, every road loc key the GUI uses being defined, the window changing nothing but the open flag and the dirty variable, and (new) the map and every plate sitting inside the painted regions measured above.

## Preview evidence

All renders are of the staged scratch mod through `hoi4.gui_render` (installed server, scratch modRoot). Files are in `road2/prev/` under the session scratchpad.

- `ghost8_1920-full.png` (Trail at stage 8, swallowed lie, ghost flag): re-rendered after the last layout change, except the 12 px age-column widening, which is covered by the test and the 1920 re-render. Crops at native size: `ghost8_crop_map_company.png` (map, company row, Following, action row) and `ghost8_crop_right.png` (the three right-column panels). Checked: the map sits inside the painted socket, with no vellum strip and nothing across the divider; the nine sockets, the total and the Following sit inside the company band; the three right panels hold their rows; the deed rows are two lines each; Aid, Bend and Strike show labels; the Captive face shows (see below).
- `trail3_1920-full.png` (Trail at stage 3): re-rendered after the layout change. Checked: the trail marks at the waking and the Ford, the Clear clarity seal, the three deed rows, the lamps. Company and Following read zero.
- `whisper_1920-full.png` (Whisper): re-rendered. Checked: fog everywhere but the believed stop, the Faint seal, the "No band has pledged to him yet." line, "We know of no one else who watches him."
- `captor_1920-full.png` (captor, lost): rendered before the age-column change. Checked: The Captive shows its label and the other faces are locked; the Faint seal; the empty-company line.
- `naming_1920-full.png` (after the naming): rendered. **Not verified:** the title still reads "the Man from the Ice". The preview stub defines only that byname, and the naming's own text comes from the journey's scripted localisation, which the stub does not reproduce.
- `ghost8_1280-full.png`, `ghost8_2560-full.png`: **not a resolution check.** The renderer returns a 1920 by 1080 canvas for every requested size, and its resolution matrix (`ghost8_2560-resscale.png`) shows the label "2560x1440" over the same canvas. The fit at 1280 by 720 is arithmetic only: the window is 1120 by 584 at x 80 and y 128, so it ends at x 1200 and y 712.
- UI scale 1.25: not rendered.

## Not yet verified (blockers and gaps)

- **Renderer cannot evaluate temporary variables or array indexes in some defined texts.** The tidings ages ("today", "a day ago", "N days ago") use `set_temp_variable` in the defined-text triggers, following the vanilla pattern; the render shows them as `[dynamic_loc]`. The age column is 96 px, which holds the longest resolved case ("N days ago", about 80 px at this font for three digits). The game may resolve the ages; the renderer owner or the lead must confirm.
- **The family faces.** Until the family art is accepted at 156 x 40, the faces draw at the interim plate's size (about 92 x 68), overflowing the band (see Round 3).
- **Resolution and UI scale** (see Preview evidence): not verified by this tool.
- **Naming**: not verified (the stub).
- **Companion names**: the labels show only with a populated company. The scenario cannot set array elements, so no render shows names.
- **Ghost mark**: at the believed stop the struck mark sits under the marker; not confirmed at native size.
- The Loc library writes `key:0` in its YAML; that is the shared library's behaviour.

## Simplifications

- The ninth company socket shows "+" with no count (the count is in the total beside the row, which counts envoys).
- Deeds show three rows (the watch keeps three tidings).
- Companion names are first names; the full name is not shown in the window.
- The frame and edge sprites are not drawn; the bg's painted socket serves.
- The map is 600 x 300 (the painted socket), not 688 x 344.
- The silhouette is clipped to 146 px.
- The family faces and the opener icon are interim art, and the family faces are 156 x 40 rather than 168 x 40.

## Remaining risks

- The temporary-variable ages may need another text form if the game does not resolve them as the vanilla precedent does.
- Array-indexed triggers (`global.zin_company^N`, `global.zin_following_bands^num`) are used in visibility; they are supported by the scripted-GUI trigger path, and the renderer shows the company labels only when the array is empty.
- The window needs the lead's build hook before it is in a game build; until then the file is untracked and unbuilt.
- `hoi4.gui_inspect` has not been re-run since the layout changes; the lead should run it after the hook.

## Placed and hooked (parent, 15 November)

The eleven accepted pictures are under `art/source/ui/road/<name>.png`, mirrored byte for byte to the art working copy (`raw/ui/road/`), copied from the reviewed processed artifacts (`mark_v2-v1-p1`, `dot_v4-v1-p1`, `marker_v3-v1-p1` and `fog_v4-v1-p1` are the approved files; the dashed names in the table above are pixel-identical copies made for the contact sheet). Provenance: one line for each of the 21 sprite generations and one for each of the 11 installs, appended to both provenance files. The build calls `buildEinarWatchGui` after the Company (`tools/content/build.mjs`), and the window's test reads the placed art and runs in the suite (`tools/package.json`). The Aoaz bar entry (`BAR_ENTRY`) is still for the interface lane's `AOAZ_PANELS`.

## Round 4 art (parent, 15 November)

The action faces (`family`, `family_locked`, 156 x 40) and a new `map_edge` (643 x 327, opening 600 x 300 at 22, 14, cut exactly by code from the generation) are approved and installed under `art/source/ui/road/`, mirrored to the art working copy, with provenance. The window draws the map edge at (21, 73) under the map. `map_frame` is dropped from the window and from `art/source/ui/road/`: the round-4 frame's opening missed the spec, and the edge's burned rim already frames the map.

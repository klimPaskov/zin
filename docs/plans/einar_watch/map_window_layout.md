# The Stranger's Road: the map window's layout plan (K133)

**Status:** Plan, 13 November 2026, for the lead's acceptance before the mock-up; revised the same night for the 1280 × 720 fit and the frame check. **Basis:** K133 lead decision 1 (the window is built around a map of Aoaz; the ribbon is dropped), the spec's K133 section (`docs/specs/04_mechanics/einar_watch.md`, the stop table) and the design system (`docs/specs/07_interface/07_design_system.md`: the Chancery theme, §1.3, and the journey's frost accent). It replaces the ribbon mock-up's layout (notes folder `einar_watch_mockup.png`), which stays only as a style reference for the Chancery materials.

## The rules it keeps

- **Nothing is drawn by code.** The map base is ZIN's own map picture: the same land and water colour composite the minimap is made from (`tools/content/modules/ui_minimap.mjs`, commit `b9117deeb`), resized and cropped by code only. Every mark, marker, dot, fog piece and frame is a generated sprite placed by the layout.
- **Positions come from the builder.** For each stop the builder reads the stop's state (or sea zone) from the map files, takes the mean of its province pixels in `map/provinces.bmp`, scales it to the map panel, and writes that position into the `.gui`. Moving a state on the map moves its mark at the next build.
- **The window shows this realm's picture.** It shows what the realm has heard and believes, never the truth. Every element is shown or hidden by the realm's own variables through the scripted GUI's visibility triggers.
- **The window displays and links.** Actions stay decisions, with their own costs, tooltips and AI.

## The panel

**Fit.** The design system's smallest supported screen is 1280 × 720 at UI scale 1, and windows must fit below the top bar (`07_design_system.md` §3.3, check row "fits 1280×720"). The Aoaz bar ends at y 120 (`interface/zin_aoaz_bar.gui`: y 88, height 32), which leaves 1280 × 600 below it. The panel is therefore **1120 × 584**: it opens at y 128, 80 px from each side at 1280 wide, and leaves 8 px at the bottom. It is checked at 1280 × 720, 1920 × 1080 and 2560 × 1440 at UI scale 1, and at 1920 × 1080 at UI scale 1.25. The theme is the Chancery: walnut body, bronze moulding, vellum reading panels, round bronze bezels, and the frost accent strip under the title.

| Region | Position and size | Shows |
| --- | --- | --- |
| **Title band** | 0, 0; 1120 × 48 | "The Road of [byname]" (the Man from the Ice until a deed gives a byname; his Name only for a realm that holds it after the naming), the close button. Frost accent strip 4 px under it |
| **The map socket** | 24, 60; 720 × 360, inside an 8 px bronze frame that lies outside the socket (736 × 376 at 16, 52) | A vellum margin and, inset in it, the map base: **688 × 344 at 16, 8 within the socket**. Aoaz is 5120 × 2560, so 688 × 344 keeps its 2:1 aspect exactly (one panel pixel is 7.44 world pixels). The trail, marks, marker, fog and ghost marks are drawn over it (below) |
| **The Company row** | 24, 436; 720 × 72 | Room for up to 7 companion tokens of 64 × 64 on the left (filled when the addendum is built; until then, empty sockets) and **the Following** on the right: a 64 × 64 count seal and one line ("12 bands, 3 towns and 2 realms have pledged to him"), also room only until the addendum |
| **Actions** | 24, 524; 720 × 44 | Aid, Bend, Strike, and the Captive for a captor, each 168 × 40, opening its decision family. Blocked buttons carry the reason in their tooltip |
| **The stranger** | 768, 60; 328 × 176 | His picture as this realm knows it (a hooded silhouette at Whisper, his stage portrait at Trail) in a 132 × 176 frame. Beside it: the byname, the Clarity seal (five frames), Renown, the realm's own Regard, and Delay at Trail only. Under the byname, the legend: the age of the newest tidings ("heard 40 days ago") and the layer in words |
| **His deeds, as heard** | 768, 248; 328 × 184 | The deeds this realm has heard of, newest first. Each row has the deed's byname or title, the place, the age and the source thread icon. There are 4 rows; the list scrolls. Until deeds are built (the addendum), the rows are the last tidings |
| **Threads and other eyes** | 768, 444; 328 × 124 | The thread lamps (lit, flickering, dark) in one row; "other eyes" as a scrolling row of small flags |

**Stops and the frame (checked 13 November against today's map).** The mean province pixel of each land stop's state, scaled to the full 720 × 360 world, puts the waking at y 13 (Einar's Ice lies near the north rim of Aoaz) and Gala at y 339. With the world inset to 688 × 344 within an 8 px vellum margin, the nearest stop is 20 px from the socket edge and 28 px from the frame. Every 24 × 24 mark lies wholly on the map, and nothing is under the frame. The "he is here" marker (32 × 40) stands on its stop. When a stop is within 48 px of the top of the socket, the builder hangs the marker below the stop instead, so it never meets the frame. The positions measured, in the full 720 × 360 world before the inset:

| Stop | x | y |
| --- | --- | --- |
| The waking | 28 | 13 |
| The Bridge, the Winter Ford, the Grey Ford, Bulligon | 137 to 140 | 144 to 164 |
| Gala | 93 | 339 |
| The landing; Yeldenne | 185, 129 | 23, 32 |
| The landfall at Selen | 424 | 172 |
| The Magical Lands | 512 | 206 |
| Mirolon | 480 | 272 |
| The Return, the cliff, Parim | 428 to 432 | 204 to 208 |

**Clusters.** Two groups of stops fall within a few pixels of each other: the four West stops of stages 2 and 3, and the Return, the cliff and Parim. Stops closer than 20 px are fanned out on a ring of radius 14 px around their mean, in journey order, and a small cluster ring sprite marks the true spot. The builder records the offsets, and a test checks that no two marks overlap. The sea stops (the storm, the voyage north) and the wreck island are placed by the builder from their sea zone or state, and are checked the same way.

## What the map holds

The stop table in the spec has **17 stops**. Stages 11 and 12 share Parim, so there are 17 marks.

| Element | Instances | Sprite and frames | Shown when |
| --- | --- | --- | --- |
| **Stop mark** | 17, one per stop | `GFX_zin_road_mark`, 24 × 24, frames: 1 heard (a small bronze waystone), 2 at sea (a buoy), 3 ghost (the same stone, pale and struck through) | Frame 1 or 2: the realm has heard of a stop at or before its believed stop. Frame 3: the realm's believed stop is a false one it swallowed (one instance at most) |
| **Trail dot** | 17 legs × at most 4 dots, so at most 68. The builder places one dot every 28 pixels along each leg's straight line, and at least one | `GFX_zin_road_dot`, 8 × 8, frames: 1 land (a footprint), 2 sea (a ripple) | The leg's far stop is shown |
| **He is here** | 17, one per stop | `GFX_zin_road_marker`, 32 × 40, frames: 1 fresh, 2 old tidings (faded), 3 Whisper (a blurred hood, meaning only "somewhere in this land") | At the realm's believed stop; frame by the age of its tidings and its layer |
| **Fog** | 17, one per stop | `GFX_zin_road_fog`, 96 × 64, 4 cloud shapes as frames (the builder cycles them so neighbours differ) | The realm has not heard of the stop. Unknown stops are never shown, only covered |
| **Map vignette** | 1 | `GFX_zin_road_map_edge`, 720 × 360, the vellum margin, burned only at its outer 8 px and never over the inset map | Always |
| **The map base** | 1 | `GFX_zin_road_map`, 688 × 344, the derived map picture (code: resize only) at 16, 8 in the socket | Always |

That is at most 121 placed icons, each a plain `iconType` with its own visibility trigger, and all of them refresh through the window's dirty variable only. They never refresh every frame.

**What a realm sees, by layer:**
- **No knowledge:** the realm is not in the watch and the window does not open.
- **Whisper:** the map is all fog except the land of the believed stop. The marker shows frame 3 at that stop. There are no trail marks.
- **Trail:** every stop up to the believed one is marked, with the dots between them. The marker shows frame 1 or 2. Stops after the believed one are fogged.
- **A swallowed lie:** the believed stop shows the ghost frame of the mark and the marker stands on it. The realm cannot tell the difference until the lie is caught; after that, the ghost mark shows struck through.
- **Name (after the naming only):** the title carries his Name. The map is unchanged.

**What this needs from the watch** (built with point 6, the stage 8 legs): a global stop index `global.zin_watch_stop` (1 to 17) set by the journey at each stop, and per realm `zin_watch_seen_stop` beside the existing `zin_watch_seen_leg`. The marks read the stop. The strike and the Fair keep reading the leg and place as now.

## The art to generate (one image turn)

1. **One mock-up of the whole window**, 1120 × 584. It is a picture for review, not shipped art, made from the Chancery style anchor and this plan. The real map base goes in the mock-up as a reference image, so the trail sits on Aoaz's real shape.
2. Then the sprites, each a generated asset:
   - the panel background (1120 × 584, with the map socket, the Company sockets and the reading panels empty);
   - the map frame;
   - the vignette;
   - the mark sheet (3 frames);
   - the dot sheet (2 frames);
   - the marker sheet (3 frames);
   - the fog sheet (4 frames);
   - the seal (5 frames);
   - the thread lamps (3 frames);
   - the stranger's silhouette;
   - the companion socket.

   The map base itself is derived, not generated.

## Checks for the build

- `hoi4.gui_inspect` and `hoi4.gui_render` at every layout step under `hoi4-scripted-gui`, at 1280 × 720, 1920 × 1080 and 2560 × 1440 (UI scale 1) and 1920 × 1080 at UI scale 1.25, in these states: Whisper, Trail at stage 3, Trail at stage 8 with a swallowed lie, a captor, and after the naming.
- A test that every stop's position falls on the inset map and on the right kind of pixel: a land stop on land, a sea stop on water.
- A test that no two marks overlap, after the clusters are fanned out (above); and that every mark and marker lies inside the socket, clear of the frame.

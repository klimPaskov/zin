# Border redraws and the map's look

Steps and checks for two map jobs that are easy to get wrong: redrawing realm borders so they read as natural, and changing what the map looks like (ground, colour, light). Each step names what to measure and the check that must pass before the next step. All of it is offline work on copies; a write to the mod is a separate, guarded step at the end.

## 1. Measure borders before redrawing them

Work on the game's own files: `map/provinces.bmp` with `map/definition.csv`, and the owners from `history/states`. Build an owner raster, one value per land pixel. Three faults make a border read as unnatural, and each has a measure.

| Fault | How to measure | Flag when |
| --- | --- | --- |
| Straight run | Probabilistic Hough segments on the realm-border mask (`skimage.transform.probabilistic_hough_line`, line length 70 px, gap 3), kept when at least 93% of the segment lies on a border pixel. Duplicates are collinear segments within 3 px. | A run of 70 px or more that crosses about 12 or more province edges. |
| Stair steps | Order each border's edge cells into chains and count alternating horizontal and vertical pieces of 3 to 24 px. | At least 4 such pieces in a row. |
| Thin arm | Open each realm's mask with a disk of radius 4 px; the land the opening removes is the arm. | Pieces of 60 px or more; name the neighbour it reaches into. |

- **Measure across realm pairs, not one pair at a time.** A ruled line that separates several realms in turn is cut into short pieces when each pair is measured alone, and every piece passes. The Hough pass over the whole border mask finds it.
- **Measure arms on the province graph as well.** An arm only one province wide (about 10 px) can slip under the disk; list the provinces of a realm that share more than about 45% of their outline with one neighbour.
- **Watch the map's edges.** The opening treats the outside of the crop as empty, so land along the map's edge or seam can show as a false arm. Re-measure such an arm across the seam (the map wraps east to west) before planning a cure.
- **Look at the map's edges as a seam of their own.** The game wraps the map east to west; no define stops it.
  - Stitch the outermost columns of both sides together, east edge first, and compare them: owners, terrain index, colour map and height. Also check whether land runs along the edge with open sea behind it, which across the wrap reads as a straight wall of land.
  - Realm fills and country lines run to the edge wherever the edge provinces are owned, even inside impassable states.
  - The empty space past the north and south edges comes from `NGraphics.CAMERA_OUTSIDE_MAP_DISTANCE_TOP` and `CAMERA_OUTSIDE_MAP_DISTANCE_BOTTOM` (vanilla 200), not from `CAMERA_MAX_HEIGHT`.
- **Rank the worst twenty and keep the report.** Re-run the same measure after every change; a cure is a measured result, not a look.

## 2. Find out what made each bad border

Before redrawing, write down for each bad border whether it comes from:
- the generator's geography (a range or wall drawn as a polyline: the provinces are cut along it, so the border is ruled);
- ownership (states given to a realm that reach into another);
- an earlier write.

Ownership faults are cured by moving provinces. Geometry faults need the province pixels to change.

**Look for ruled carves and closed water.** Search the heightmap for straight slots: pixels at most 4 px wide and 8 or more levels below both sides, joined into straight runs of 50 px or more (Hough). A river the map tool carved along a polyline leaves one where the river raster runs elsewhere. A sea strip closed into land keeps its old shore relief, so ranges fall sheer to a narrow floor (a gorge). A great river shown as water is a chain of narrow lake provinces (type `lake`, terrain `lakes`, bed below the sea line). Follow the drawn river's course and ease the banks: no land within about 60 px higher than the shore plus 1.5 per px. Reuse the ids of provinces the water swallows as the lakes, and leave land necks where railways cross.

Before such a write, check the planned files:
- **The mouth:** a lake touching a sea province becomes sea, so leave a land lip of a few px at the mouth.
- **Lake size:** a lake under 60 px becomes land.
- **No slivers:** open the water mask (5 × 5) so no strip remains beside the river.
- **Rivers:** cut the river only where the final lake lies, and the river runs on through the necks. A tributary in a generated river raster may have no source of its own: give each cut piece a source marker at its end farthest from the water instead of deleting it.
- **Victory points and realms:** keep victory-point provinces as land, and keep any province whose cut would part it from its realm.
- **The lake conversion:** `update_province_definition` to `type: lake` needs `terrain: lakes` and `continent: 0`, and a distribution that removes the province from its state. Lake pixels in `terrain.bmp` take the ocean's index; the `lakes` index (`texture = 255`) is the error `MAP_LAKE_TEXTURE_UNRENDERED`.
- **One call for the whole change:** after a raster put that re-cuts provinces, adopt, convert and regenerate positions in one call, then adopt again. The adopt alone is refused (`REWRITE_STRUCTURE_LIMIT`: the review counts the stale positions of every re-cut province).
- **Downstream tools:** anything that finds a river by its pixels (bank and crossing finders) must read lake water as the river and step over the short land at a crossing. Re-run the records' tests after the write, and give new shore provinces their forts.
- **Heights and positions:** any height change moves the ground under building and unit positions. Regenerate the positions of every province whose ground moved by more than a level. A map-wide easing of coastal walls is therefore a write of its own.

**Check the terrain the game uses.** Compare each land province's terrain in `definition.csv` with the main class drawn in `terrain.bmp` (read through the `type` of `00_terrain.txt`). Where they differ, the game fights and names the province by a terrain the map does not show (on 19 November 2026, 765 provinces were defined plains but drawn mountain). Setting the defined terrain from the drawing changes no pixel and no id. Measure as well how much of the terrain edges and crests the province borders follow, before redrawing any shape.

**Check the coasts.** Measure, over the whole shore (the heightmap's sea line):
- walls at the water: land 40 or more above the sea within 3 px, where a range keeps its full height to the shore;
- stair runs: axis-aligned shore runs of 6 px or more, which are straight polygon edges at a shallow angle;
- relief stamped in stripes: blocks whose second derivative across one axis is three times the other.

Walls and stamps are heightmap-only fixes. Stair shores need a coordinated re-cut of provinces and heightmap.

**Check the land first.** Measure the heightmap's crest along a ruled range: the strongest crest within about 70 px of the line, sampled every 10 px. If the crest lies within a few pixels of the line, the land itself is ruled, and no change of owners can make the border follow the land. Bend the land first.

## 3. Bend ruled land: a sideways warp of a band

The method: move a band about the ruled line sideways, so that everything in it bends together. That means the heightmap, provinces, terrain, cities, trees, rivers, the colour map and the normals.
- **Centre:** the polyline smoothed by a Gaussian of about 40 px of arc. This rounds its corners.
- **Displacement:** along the normal only, `(meander(s) - offset_of_raw_line(s)) * taper(d)`.
  - The meander is a seeded sum of sines (wavelengths about 330, 175, 95 and 44 px).
  - The taper is a cos² over a half-width of about 120 px.
  - Ramp it to nothing over about 110 px at the line's ends (coasts), and hold it at 0 near any point that must not move (a gate).
- **Fold check:** cap the slope along the line at about 0.55, and keep the across-line derivative under 0.5. A pure shear with these limits cannot fold, so the map's topology is kept.
- **Resampling:** sample by the inverse map, solved by fixed-point iteration, about 8 rounds.
  - Use nearest for ids and palette indices (provinces, terrain, cities, trees).
  - Use bilinear for height, colour and normals; turn the normals' horizontal part by the local rotation of the warp.
- **Rivers:** redraw them pixel to pixel through the forward map:
  - place the source and merge markers first, each on its own pixel;
  - join orthogonal neighbours with 4-connected steps;
  - then remove pixels from any 2×2 block where that keeps the piece connected.
- **Checks, all must pass:**
  - the same province neighbour pairs in the band (none lost, none new);
  - each province one 4-connected piece (join stray single pixels to their main neighbour);
  - river 4-connected pieces as before, no 2×2 blocks, every marker kept.

Each output file keeps its source file's header and palette; only the pixel bytes change.

## 4. Redraw a border along the land

1. **Ownership along a crest:** a Viterbi path in polar form round a basin (or along a line) that maximises the smoothed height.
   - **Smoothness:** a cost per pixel of change, LAM about 6, and a light pull toward the nearer ridge, about 0.03 height units per pixel of radius.
   - **Bound it:** keep the search within about 25 px of the present outline. Unbounded, it seeks the highest ridge in range and takes most of a neighbour.
   - **Assignment:** a province goes to the side where more than half of it lies. A province that leaves goes to the neighbour with the longest shared border.
   - **Keep:** victory points and any gate province pair stay where they are.
2. **Pixel re-cut of the border itself:** this bends inherited straight province edges by a few pixels. Only pixels within about 9 px of the chosen border may change.
   - Each pixel takes the province found at a point moved by a smooth seeded field: 6 px at about 50 px wavelength, plus 2.5 px at about 25 px. Then apply a 3×3 majority twice.
   - **For larger bends** (a long wave), first round the two realms there (the argmax of their indicators blurred by about 5 px, which takes off teeth), then bend by about 13 px at 130 px.
   - **Allow the area limit to rise** to 45% of a province's area for the long wave.
   - **Rules:**
     - a pixel passes only between the two realms of the border it is near;
     - pixels beside water never change (coasts and sea crossings stay);
     - no province loses more than its limit of area (those keep their pixels);
     - a 5×5 majority straightens lines again, so leave it off.
3. **After every pass**, check all of these:
   - no new exclave of any realm, on the province graph of the whole map;
   - no straight run left in the box;
   - no new arm in the box.

## 5. Keep an impassable line closed

A pixel re-cut can make two provinces touch that did not before.
- **The rule:** a new pair whose provinces were more than about 6 steps apart over open (non-impassable) pairs on the map before lay across the impassable line, and must get an impassable adjacency row.
- **Clean up:** drop impassable rows whose provinces no longer touch.
- **Ring-shaped hard borders** (a wall round a realm): recompute every pair with the walled realm on exactly one side from the owners after the redraw, except the gate pair.
- **Keep the file's own line ends** (adjacencies.csv is CRLF).

Re-cutting along an impassable line that a warp has already bent added gaps and arms and no benefit. Re-cut only where a measure still shows a fault.

## 6. Checks on the planned call, before any write

Run them on the planned files and the planned tool call, never only after the write:

| Check | What it catches |
| --- | --- |
| Strategic region membership after every move | **A region split into more pieces than before crashes the game.** Each moved province should join a state in its own strategic region. If no such state borders it, drop the move. A region that shrinks only needs one game start before it is committed. |
| A land region of exactly two provinces that do not touch | The same crash shape ("isolated pair"). |
| Every dockyard or naval base on a coastal province | A moved coast pixel can leave a port inland. |
| No `start_resistance` before its tag's core | History order. |
| A move that would empty a state | The map tool refuses it (`MAP_STATE_WOULD_BE_EMPTY`). Change the whole state's owner, controller and core with `update_state` instead. |
| No new exclave (province graph, whole map) | Ownership moves and pixel re-cuts both cause these. |
| No 2×2 pixel block of four different provinces | The map tool blocks the write (`MAP_INVALID_X_CROSSING`). A pixel re-cut makes them. Fix each new one by giving one pixel of the block its orthogonal neighbour's province, without breaking that province into pieces. |
| No railway step between two provinces that an impassable row now separates | The map tool blocks the write (`MAP_RAILWAY_CROSSES_IMPASSABLE`: a railway crosses a wall only at a gate). Moving a province across a walled border can put a railway through the wall. Either keep that province's owner or re-route the railway in the same write. |

## 7. The write

- **Snapshot first:** every scope file, including any data file the write changes (a geography model).
- **Order:**
  1. put the rasters;
  2. one map tool call: `record_world_outputs` (adopt the new bytes), the ownership operations, `regenerate_map_positions` with mode `replace` for every province whose pixels changed, then `record_world_outputs` again;
  3. people and state values;
  4. the record chain.
- **Undo:** any refusal or memory-guard trip undoes everything from the snapshot.
- **Never pass `diffScale` above 1 to `hoi4.map_rewrite`.** It magnifies the comparison render: on a 5120 × 2560 map, 8 asks for 40960 × 20480 px and runs the job worker out of heap (Agent Tools issue #260, 19 November 2026). Without it, 100 province definitions wrote in 261 s with the worker at about 690 MiB.
- **The scratch-root route,** when a write on the live workspace outgrows the job worker's heap while the call itself is small:
  1. Copy `map/`, `history/`, `common/`, the two records and the descriptor into a mod folder of its own under a scratch mod root, with a tool config for that root (same runtime and heap cap). Use the call's `workspaceId` for that folder.
  2. Run the calls there under the memory guard. A missing `localisation/` gives `MAP_STATE_LOCALISATION_MISSING`, which says nothing about the write.
  3. List the files whose bytes differ from the live mod, snapshot them, copy exactly those into the mod, and prove it read-only: every entry of the record (`relativePath`, `sha256`) matches the bytes on disk.
  4. Then the records chain and the commit.

  On 19 November 2026 a call of 100 province definitions died at 6144 MiB on the live workspace and applied in 261 s on the scratch copy (192 MB), with the largest tool process at about 3.4 GB.
- **Memory:** the map tool's record adopt (`record_world_outputs`) after a change of the colour maps needs about 6.5 GB free for about 3 minutes. On a machine that has run long, plan it after a restart, and let its guard undo it rather than lowering the guard.
- **Build in the slot:** build the planned files from the live map inside the write script, with each live file's hash taken before the build, and refuse the put if any live file changed since.
- **A pass planned before another write:** rebuild it on the live map. Leave out every province the other write touched (a changed state or changed pixels, from a diff against that write's parent commit), so it is not undone. Leaving provinces out applies the pass only in part, so repair it: drop the moves that give a realm or a strategic region a piece more than it had, until none is left. Then check the calls as one combined call, not one at a time: a check that applies each call to the map as it is misses what the earlier calls changed.

## 8. Changing the map's look: the overlay route

What the engine draws, and so what a look can change:
- **Ground:** the terrain shader draws the ground as atlas tiles (`map/terrain/atlas0..2.dds`, a 4×4 grid of 512 px tiles, slot = row × 4 + column, with normals in `atlas_normal0..2.dds`). A tile repeats `TERRAIN_TILE_FREQ` (128) times over the map's height, so every map height ÷ 128 px: 20 px on a 2,560-px map. A tile with bold shapes therefore shows as wallpaper at middle zoom.
- **Colour map:** `colormap_rgb_cityemissivemask_a.dds` (half the map's size) is laid over the tiles with `GetOverlay` at `COLORMAP_OVERLAY_STRENGTH` (0.75). The tiles carry the close texture, the colour map everything seen from afar.
- **Terrain table:** terrain index to atlas slot is the `texture` of each entry in `common/terrain/00_terrain.txt`.
- **What does not change with height:** nothing in the shader swaps one painting for another by height. Only trees (`TREE_FADE_NEAR`, `TREE_FADE_FAR`), borders and names fade.
- **What does change with height:** the colour grading in `gfx/posteffect_volumes.txt` sets a look-up table (`gfx/world/*.tga`, a 1024×32 cube) per camera height block (`default`, `mid_distance`, `max_distance`).
- **Texture quality:** the three atlas files are the texture-quality setting, not zoom levels. A profile at Medium draws `atlas1.dds` at every zoom, so build all three as finished art and test at the quality the players use.
- **Mips:** the game's `atlas1.dds` and `atlas2.dds` carry one level. Tiles with any contrast then alias into grain at far zoom. Give all three atlases the full chain down to 4 × 4 (set the mip count, the mipmap-count flag `0x20000` and the caps `0x400008`), and make a size check that compares against the game's file accept the longer chain.
- **Shader values:** a mod changes them only by shipping a copy of the include. Never hand-edit it: patch named constants of the installed game's include with a patcher that records the installed file's hash. Night is drawn by `FEATHER_MIN`, `FEATHER_MAX`, `NIGHT_OPACITY`, `NIGHT_DARKNESS` and `GMT_OFFSET` in `standardfuncsgfx.fxh`; the `DAY_NIGHT_FEATHER` define does not draw the band.
- **Graphics defines** go in `NDefines_Graphics.NGraphics`, not `NDefines.NGraphics`. For example, `BORDER_COLOR_DEMILITARIZED` draws the outline round demilitarized states.
- **Realm colours and borders:** the country fill is the gradient-border colour. `GB_OPACITY_NEAR` and `GB_OPACITY_FAR` in `constants.fxh` make it a see-through tint. The country border strip (`border_country_0..2.dds`, the line in rows 40 to 88 of 128) draws in its own colours. Draw a dark ink line with at most a faint light beside it, of even width, so nothing repeats along the border.
- **Every border has its own strip:** `border_country`, `border_state`, `border_province`, `border_sea`, `border_sea_region` and `border_impassable` (each `_0.._2`). The game's impassable strip is a pink band with saw teeth, drawn on every impassable adjacency row (a wall, a range). A look that replaces only the country strip leaves it standing out. Before blaming a strip, find which border a line lies on (realm, state or impassable row).
- **Map names** use the bitmap font `tahoma_60` (`gfx/fonts/hoi_mapfont4`). A later interface file with a `bitmapfont` of the same name and other `fontfiles` changes the face; the map shader draws the texture's own colours.

Steps:
1. **Concepts first.** Draw concepts painted over real captures of the game at close, middle and far zoom. Read them critically: list what each invented (names, towns, coasts, mountains, landmarks) and what the engine cannot draw. Take only the manner from them, never the geography.
2. **Tiles.** Generate one ground picture per atlas slot in the chosen manner. Seen straight down, even density, no objects, no perspective, and no parallel lines (rows, furrows, weave).
   - **Cut:** the best-wrapping square crop, then cross-fade its edges with the picture rolled by half, which moves the seam to the middle.
   - **Levels:** set each tile's luminance mean to about 0.50 and its spread to about 0.11 so the colour map still leads. Use a quieter colour strength for tiles that cover most of the land (plains) or that glare (deserts).
   - **Normals and mips:** normals from luminance; mips per tile.
3. **Composite offline before any boot.** Composite the tiles, colour map, water and grade at three zooms, with the shader's tile repeat and `GetOverlay`. It shows wallpaper repeats and glaring colours before a slot is spent; it is not a picture of the game.
4. **Overlay.** Pack only the changed files, each with the header and size of the file it replaces, and the mod's manifests with their new hashes.
   - **Rebuild the manifests just before the run:** a sync refuses a manifest that has gone stale.
   - **Order:** a look that grades the colour map must be built after any map write that changes the colour map.
5. **Read the game's pictures.** Read them at full size beside the capture of the same zoom, then correct and run again. Move the look into the build's sources only after the game has shown it.
   - Write one line per fault with the pictures that show it, then the cure per atlas slot. Typical cures: a tile that covers most land (farmland) or carries roofs (towns) wants less colour and spread and its large shapes taken out (subtract a wrapping Gaussian blur of about 20 to 40 px); bright streaks (snow) want their top luminance pressed down.
   - Look at each changed tile tiled 2 × 2 beside the previous version before the next run.
   - **Check the repeat at near zoom.** Render every tile repeated at the size it repeats on screen at near zoom (map height ÷ 128 map px times the near zoom's screen px per map px, about 52 px on a 2,560-px map). Any shape about a sixth of a tile wide shows as a regular pattern there: keep only fine grain, by subtracting a wrapping blur of about 10 px of 512. A tile with strong colour of its own draws hard terrain edges: keep tile colour low and let the colour map lead.
6. **Capture steps that move the camera.** Steps that only zoom see one place. To look at another, drag with the middle button: the ground follows the pointer exactly.
   - **Drag at the middle zoom**, three wheel steps out from the floor (about 1.3 screen px to a map px on a 5,120 × 2,560 map). At the ceiling a drag is clamped and falls short.
   - **Measure the scale** on a picture of that zoom: fit a few town markers against their provinces' centres in `provinces.bmp`. Long moves go in strokes of at most about 420 px, so every stroke starts and ends on the map.
   - **Name zooms by what they show,** not by wheel counts: one step out from the floor is near, three is middle.
   - Every step states what it assumes and leaves, and the step after a drag shows whether the game panned.
7. **Into the build's sources.** Ship the look behind a switch that stays off until the game has shown that version, so one build brings it in.
   - Cut tiles go to `art/source/` with a provenance line for each source picture's generation and each derived tile.
   - Code-made textures (grade tables) need a `derived` rule in the asset families, or the asset check reads them as unsourced art.
   - Files the engine finds only through `gfx/posteffect_volumes.txt` (the grade tables) are unbound for the asset check: put them on its bound list. Redefining an engine font name (`tahoma_60`) needs that redefinition accepted in the check's baseline.
   - A module that edits a file another module staged must replace that entry; adding it again is a duplicate-file error.
   - **Never grade a map output twice.** A grade applied to the colour map through the map tool's record changes the file the next overlay starts from. List each graded file's hash, and have the overlay builder leave a listed file alone.

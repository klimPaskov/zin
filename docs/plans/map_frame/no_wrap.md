# How the Lord of the Rings mods and Old World Blues keep the map from reading as a globe (answer 114)

**Status:** research for design only; nothing was copied from any mod, and nothing is built.
**Basis:** the owner's answer 114 ("look at how lotr or owb make it so that the map isn't like a globe"), given while answering 113 on the map frame field (`README.md` in this folder).
**Sources read:** the installed Workshop copies of the Lord of the Rings Mod (1314446921), Lord of the Rings: Expanded (3103846888) and Old World Blues (2265420196), the installed game 1.19.5.0, its `documentation/` folder and the offline wiki (`hoi4_wiki/map_modding.md`); all figures below were measured from the files by script, not taken from memory.
**Earlier research:** `docs/plans/map_edge/wrap_research.md`.

## 1. The short answer

- Neither mod stops the map wrapping east to west, and no mod can: the wrap is fixed in the engine.
  - The base game's defines have no wrap setting; the only camera limits past the map are `CAMERA_OUTSIDE_MAP_DISTANCE_TOP` and `_BOTTOM` (`common/defines/00_graphics.lua`, lines 1184–1185), for north and south only.
  - `map/default.map` has no such key; Old World Blues ships a `default.map` identical to the base game's (a diff shows no change), and the Lord of the Rings Mod ships none.
  - Neither mod overrides a camera define (no `CAMERA_` or map define in `00_lotr_graphics.lua` or OWB's `01_graphics.lua` touches the camera's travel).
  - The game's executable holds no wrap setting a mod could reach: a search of `hoi4.exe` for "wrap" finds only two internal camera quad names (`camera_quad_wrap_top`, `camera_quad_wrap_bottom`).
  - No mod overrides a shader to hide the line: the Lord of the Rings Mod's `pdxmap.shader`, `pdxwater.shader` and `pdxmesh.shader` add snow and terrain blending only, and Old World Blues' shaders keep the base game's map maths; neither shader set contains anything about the map's sides.
- What they do instead is make the line meaningless and invisible:
  - **The seam runs through open water**, far from any land, so scrolling across it shows sea meeting sea.
  - **Old World Blues also walls the seam** with a strip of impassable land sunk below the water, so nothing can cross it, yet it still looks like sea.
  - **Both frame only the north and south**, like the base game.
- So "not like a globe" in those mods means: you cannot sail or march round the world, and you never see land cut by the line. The camera still scrolls round.

## 2. Lord of the Rings Mod (1314446921) and Lord of the Rings: Expanded (3103846888)

- Expanded depends on the Lord of the Rings Mod (`descriptor.mod`, `dependencies = { "Lord of the Rings Mod" }`) and ships no `ambient_object.txt` and no shaders, so it inherits all of the below; its map files have the same edges (measured).
- **Map size:** 5 632 x 2 048, the base game's size (`map/provinces.bmp`).
- **The seam:** both outer columns are sea on every row (x 0: 20 sea provinces; x 5 631: 19 sea provinces; definition type `sea`, terrain `ocean`).
  - The heightmap is 52 there (deep water), against a land level of 95 and up.
  - Middle-earth sits in the west and centre; east of x 4 806 there is no ground above the water at all, so about 825 px of open ocean separate the last land from the line, and the line meets the far-western sea.
  - The colour map paints everything outside Middle-earth one flat dark olive (`map/terrain/colormap_rgb_cityemissivemask_a.dds`), which the water covers.
- **Nothing blocks crossing:** the edge provinces belong to ordinary sea regions (for example `strategicregions/111-Far Pellardur Sea.txt` and `139-Northern Far Sea.txt`, both `water_deep_ocean`), so a fleet can sail across the line.
  - The mod relies on there being nothing to reach.
- **The frame:** `map/ambient_object.txt` lines 146–175 place the base game's own `frame_border_entity` and `frame_border_bottom_entity` at scale 100, raised to y 20, at z 2 170 (top) and z 30 (bottom).
  - The base game's meshes and textures are used unchanged (the mod's `gfx/` holds no frame file).
  - The bottom band at z 30 overlaps the map's southern 170 units, so it covers part of the map.
  - The base game's logo object is commented out (lines 176–190): no title.
- **Costs:** none beyond the map's own layout; the price is a huge empty ocean.
- **Faults:** ships can cross the line; the base game's frame stays as it is, with no title and no identity of its own.

## 3. Old World Blues (2265420196)

- **Map size:** 5 632 x 2 304 (`map/provinces.bmp`; its own `default.map` keeps the base game's settings).
- **The seam:** North America sits in the middle, with open ocean on both sides (the last ground above the water is at x 5 549; the east edge column is 12 sea provinces).
- **The wall:** the west edge, x 0 to 3, is a strip 4 px wide made of nine land provinces, each 256 rows tall, stacked down the whole height (461, 9 063, 9 062, 9 061, 9 060, 9 059, 9 057, 9 056, 9 058).
  - All nine form one state, `history/states/701-State.txt`, with `impassable = yes` (line 10).
  - Their heightmap is 89, below the water level (95), so the engine draws water over them: on screen the strip is sea.
  - Land between two seas blocks fleets, and impassable land blocks armies, so nothing can cross the line.
  - The mod also replaces `map/terrain/border_impassable_0.dds` to `_2.dds` (the hatched edge the engine draws round impassable land) with a much darker version (mean colour 30, 19, 12 against the base game's 90, 54, 47); whether that is to hide the strip's edge was not established.
- **The frame:** its own meshes, not the base game's (`gfx/models/owbentity/map_border_asset.asset` lines 1–18; `gfx/models/owbentity/map_objects/map_border.gfx` lines 4, 34 and 64):
  - `top_mesh.mesh` and `low_mesh.mesh`, 56.32 long (5 632 at scale 100) and about 5.85 deep (585 units at scale 100), almost three times the base game's band; each carries small props at its ends.
  - Their UVs run once from 0 to 1 along the whole length, and the textures are 1 024 x 1 024, so one texel spans about 5.5 map units along the band: **the picture is stretched**, the fault the owner names in answer 113.
  - A separate title, `logo.mesh` (about 811 x 146 units at its scale of 0.95 x 100), on its own entity, placed once at x 3 000 past the north edge (`map/ambient_object.txt` lines 30–44).
  - All three use the effect `PdxMeshAdvancedLogo` (`gfx/FX/pdxmesh.shader` line 771), the base game's standard pixel shader under a new name.
  - Placement: top at z 2 496, bottom at z −136.8 (lines 45–74).
- **Costs:** a single impassable state; a map with a sea margin on both sides; three new meshes.
- **Faults:** the camera still scrolls round, and the strip's own impassable edge drawing may show at close zoom (not seen; no capture); the frame texture is stretched.

## 4. What this means for ZIN

- ZIN's map (5 120 x 2 560) is land on every row of both edge columns (measured on the live `map/provinces.bmp`): its geography runs across the line, which is why the wrap is visible as land cut in two.
- Candidate E (`docs/plans/map_relief/scripts/edge_band.py`) already walls the seam with impassable unowned land, as Old World Blues does; its fault is that the wall is pale ground the full height of the map (the stripe of `README.md` §3).
- Old World Blues shows the cheap cure: **sink the wall below the water.**
  - Keep E's closed impassable band, but lower its heightmap below the water level, so the engine draws sea over it.
  - The band then reads as a narrow strait of open sea between two coasts, the same on both sides of the line, with no pale stripe; fleets and armies still cannot cross it, because it is impassable land.
  - The mist of wrap design 25 can lie on that water (the water colour map and the colour map under it), so the strait reads as the edge of the known world rather than a channel.
  - Cost: heightmap and water colour work in the map lane's band; no new geography, no new states beyond E's.
  - Unknowns to settle in one Linux capture: how the engine draws the impassable edge and the coast along a sunk band, whether the lands each side then show beaches against it, and whether E's 48 px is wide enough to read as sea at far zoom.
- The fuller cure, as in both mods, is a **sea margin**: move or shrink the lands so the line runs through open ocean on every row.
  - That changes the geography, which changes only on the owner's request (`docs/generation/assumptions.md`); answer 114 may be that request, but it is the lead's and the owner's call, not this field's.
  - It costs a re-cut of every land that crosses the line, with its states, provinces and names.
- **Frames on all four edges:** the engine gives a camera limit and a frame place only at the north and south.
  - East and west there is no edge on screen, because the camera scrolls round; a side frame could only be one upright object standing on the seam.
  - Whether an object straddling x 0 draws on both sides of the wrap is unknown (`wrap_research.md` §1); it would also hide any unit on the line, which a sunk band makes empty anyway.
  - So frame 7 is planned for the north and south; a side piece on the seam stays an experiment for one Linux capture, if the lead wants it.
- **Not stretching:** the base game's frame repeats its texture four times along the band (u −1 to 3), and Old World Blues' does not (u 0 to 1); ZIN keeps the base game's meshes and repeats, and draws one repeat at the band's own proportion (about 1 280 x 190 units at scale 90.91), with the logo on its own title object once (T1), as Old World Blues places its logo.

## 5. The fallback the owner chose: wrap design 22, the wall of cloud

The owner (relayed by the lead, 22 November 2026): "if its not possible still after thorough investigation and research, then lets do the 22 cloud wall and make sure that it would be impassable and seamless."

### Is a map that does not wrap possible? The evidence

- **Not possible.** Every route a mod has was checked, and none reaches the wrap:
  - defines: the base game's `00_graphics.lua` limits the camera past the map at the top and bottom only (lines 1184–1185); there is no left or right counterpart, and no define mentions wrapping;
  - `map/default.map`: no wrap key; OWB's copy is identical to the base game's, and LOTR ships none;
  - shaders: the three mods' shader overrides add snow, terrain blending and a renamed logo effect, nothing at the map's sides;
  - the executable: a search of `hoi4.exe` for "wrap" finds only two internal camera quad names, nothing a mod can set;
  - the two mods the owner named do not stop it either (sections 2 and 3);
  - the offline wiki and the installed `documentation/` mention no way to stop it;
  - a web search found a player asking for exactly this with no answer ([Steam discussion](https://steamcommunity.com/app/394360/discussions/0/3057363335745037727/)), and a world-map modder's notes that the seam must stay continuous: naval regions are joined across it and adjacency rows across it break the game ([Hoi4_world_map](https://github.com/derprito64bit/Hoi4_world_map)), which matches PR 138 of the owner's own map tool (`docs/plans/map_edge/wrap_research.md` §1).
- So the line stays, and the fallback applies: a wall of cloud on the line, impassable and seamless.

### ZIN's seam today (live `map/`, measured)

- 379 provinces touch x 0 and 221 touch x 5 119; none is on both, and all are impassable, but all are owned.
- No row of `map/adjacencies.csv` joins the two sides.
- No strategic region holds provinces on both sides.
- **31 railway segments in `map/railways.txt` jump the seam** (for example 10528 at x 5 111 to 10478 at x 8, and 6769 at x 9 to 6707 at x 5 111).
- **116 supply nodes in `map/supply_nodes.txt`** lie within 48 px of the line.
- 61 sea provinces on the west side and 46 on the east lie within 48 px of the line, but none touches it: the line itself is land on every row.
- Candidate E (map-relief, `edge_band_list_E.json`) already makes the band's 117 impassable states unowned.
  - These live figures are from the last applied map (`map/provinces.bmp`, commit 565f84afe).
  - They must be measured again on whatever map carries the wall.

### Impassable: the exact map changes

All are made in the map lane's generator (`docs/plans/map_relief/scripts/edge_band.py` and the map generator that owns `.hoi4-agent-world.json`), never in the generated files by hand.

1. **The wall's provinces.** Every province with a pixel within the wall's width of the line (E's 48 px each side, or wider if the cloud needs it) belongs to a wall state:
   - `impassable = yes`, no `owner`, no `controller`, no cores or claims, `state_category = wasteland`, manpower 0, no buildings, no resources, no victory points;
   - E's 11 victory-point provinces (2475, 3446, 1037, 10965, 11532, 12735, 13851, 14519, 14962, 15158, 1090) stay outside the wall: the wall's width bends round them.
2. **The line is land on every row**, as E already ensures, so no sea pixel on one side touches sea on the other.
   - No fleet can sail across.
   - The engine's own joins across the wrap only ever join wall provinces to wall provinces.
3. **No join across the seam:**
   - `map/adjacencies.csv`: no row between a province within the wall's width on one side and one on the other (none today; the generator checks it);
   - `map/railways.txt`: remove every segment that crosses the seam (31 today) and every railway that enters a wall province;
   - `map/supply_nodes.txt`: no node in a wall province (116 today within 48 px);
   - `map/strategicregions/`: no region holds provinces on both sides, and the wall's provinces join the land region of their own side.
4. **Checks before a build:** the generator fails if any of 1–3 is broken. In one Linux game run:
   - order a division and a fleet towards the line;
   - look at the supply map mode beside it;
   - all must stop at the wall.
5. **What map data cannot stop: aircraft.**
   - Air missions are given per strategic region, and the regions on the two sides touch at the line.
   - A wing based near the line on one side may reach the region on the other, unless the wall's own regions are made wide enough to put the far side out of range.
   - How the engine measures air range across the wrap is not known; the Linux run should test it.

### Seamless: how the cloud meets the map

The cloud is painted into the map's own ground (heightmap, colour map, terrain atlas, normals, water colour), as E's band is, not drawn as an object.

1. **One shape through the line.**
   - The billows come from a noise field that repeats across the map's width, so column 0 and column 5 119 have the same height, colour and terrain.
   - Every billow therefore runs through the seam unbroken; E's band already makes the first and last columns equal.
2. **No straight side.**
   - The cloud's edge is lobed: rounded cumulus lobes bulge out and draw back, so the wall is 40 to 100 px wide by row, never one width.
   - Its thickest, brightest mass sits at the line and thins outwards.
   - The lobes stay inside the wall's impassable provinces, so no playable province is covered.
3. **It dissolves at the edge.**
   - A skirt of thin mist, 8 to 16 px, lightens the colour map over the playable land and the water colour map over the sea along the wall's outer edge.
   - So the wall fades into the map instead of ending at a border, as the lower half of design 22 does.
   - The skirt is colour only; it changes no province.
4. **It reads as cloud, not pale ground** (the fault of candidate E and of design 21):
   - height in billows: raised and rounded, so the engine's light and shadow model each lobe;
   - colour from design 22: warm white crowns, cool blue-grey undersides, a little gold where the light catches;
   - a cloud tile in the terrain atlas (a new generated tile; the snow tile is the stand-in);
   - no trees, rivers or cities.
5. **Risks only a capture settles:**
   - the engine's tint over unowned land, which turned E's band cyan, may tint the cloud; if it does, the cloud's colours are set against the tint;
   - the hatched edge the engine draws round impassable land may outline the wall; ZIN's own `border_impassable` textures can soften it, as OWB's darker ones are meant to (section 3);
   - at the floor zoom, the province borders inside the wall show; the wall can be cut into fewer, larger provinces to keep them few.
6. **Not proposed:** a 3D cloud object standing on the seam.
   - Whether an object across x 0 draws on both sides is unknown.
   - It would need a new mesh.
   - The ground-painted wall gives the same picture without that risk.

## 6. The two steps, as written (22 November 2026, on the lead's word)

Both are deterministic scripts in `docs/plans/map_frame/scripts/` that write only into map-relief's scratch folder (`SCR`, default `C:\zmap
elief`), never into the repository's game files; they import map-relief's `common.py` read-only.
The run order agreed with map-relief, per candidate TAG: relief, `edge_band.py`, map-relief's colour map step (`SCR/colormap_TAG.dds`), `wall_rules.py TAG`, `cloud_wall.py TAG`, then `build_overlay.py` (map-relief commit fc9c7b983), which layers `SCR/edge_TAG/files`, `SCR/colormap_TAG.dds`, `SCR/wall_TAG/files` and `SCR/cloud_TAG/files` (later wins), takes `SCR/cloud_TAG/heightmap.bmp`, sets the snow index (16, a test stand-in) where `SCR/cloud_TAG/terrain_cloud.npy` is true, and regenerates the normal map with its gradient wrapped across the seam.

### `wall_rules.py TAG`: impassable

- Writes the wall states (impassable, no owner, controller, cores, claims, victory points, buildings or resources, `wasteland`, manpower 0), `map/railways.txt` and `map/supply_nodes.txt` into `SCR/wall_TAG/files/`, and `SCR/wall_TAG.json` (the counts, the wall's state and province ids, any breach).
- Exits 2 on a breach: a province outside the wall or a row of sea on column 0 or 5 119, an adjacency row or a strategic region across the seam, a victory point of another state in a wall province.
- On E4: 105 wall states and 1 268 wall provinces, no breach; 565 railway steps that ran into wall provinces are cut (the 31 that jumped the seam ran through them), and 105 supply nodes in wall provinces are dropped.
- 11 supply nodes stay within 48 px of the line, in playable provinces outside the wall; they are listed in the report, not removed.
- The live map has 117 impassable states; the 12 that reach no closer than 48 px to the line are not wall states.

### `cloud_wall.py TAG`: seamless

- Works on one strip of 320 columns that runs straight through the seam (the last 160 columns, then the first 160), so the cloud is one shape across the line.
- Two lobed outlines from noise that repeats down the map:
  - the haze, 40 to 100 px from the line by row;
  - the thick cloud, about two fifths as wide, with its own lobes.
- The thick cloud is raised into rounded billows (height 108 rising up to 30 more; sea level 95; kept low because map-relief's normal map may tilt slopes up to 2.5 times) and coloured from design 22: undersides 115, 143, 186; crowns 253, 243, 218; gold where the light catches, 242, 215, 187.
  - These colours were sampled from the concept's cloud body.
- **The wall's own straight edge is hidden as Old World Blues hides its wall.** Wall land that faces the sea and lies outside the thick cloud is sunk 6 under the sea level, so the coast follows the cloud's lobes.
  - The provinces stay impassable land, so nothing crosses.
  - Wall land facing playable land is never sunk.
  - Pieces under 120 px are merged away, so no specks stand alone.
- Beyond the thick cloud, haze carries the outer outline on in colour only: up to 0.55 over water and 0.35 over land.
  - A skirt of thin mist, 8 to 16 px, follows it.
  - The water colour over sunk land is taken from the nearest open sea.
- Checks (exit 2 on failure): no cloud outside the wall, and the height step across the seam no larger than between neighbouring columns.
  - On E4, over map-relief's V9 colour map (`SCR/colormap_E4.dds`), the seam step is 0.69 against 0.96 between neighbours in height, and 8.4 against 7.2 in colour.
  - So the seam cannot be told from any other column.
- Check pictures from `preview_cloud.py`, rows 900 to 1 600 with the seam in the middle:
  - `cloud_wall_E4_before.jpg`: E4's band today, a straight parchment strip;
  - `cloud_wall_E4_preview.jpg`: the wall of cloud.
  - The preview's light is a stand-in; the engine lights the billows with its own normals and the terrain tile.
- Still to come:
  - the cloud tile for the terrain atlas, generated through `hoi4_imagegen`; the snow index stands in for tests only;
  - the Linux run, with map-relief's next run under the slot when the lead gives the word: a division, a fleet and an air mission at the wall, the supply map, and how the engine tints the unowned wall and draws the sunk coast.

### Checks before the wall's own boot (22 November 2026)

- The first boot with the wall (map-relief's V6d) crashed: `wall_rules.py` had written the 105 wall state files with a UTF-8 BOM.
  - The game's `history/states` parser read it as part of the first token (`Unexpected token` on the first word, the BOM read as part of `state`), the states went missing, and the game died with SIGSEGV while executing history.
- Fixed in c62ef177a and after:
  - every file is written without a BOM;
  - a breach refuses any file with one;
  - each run clears its output first;
  - every state file must pass `scripts/state_files.py`, which holds it to what the tree's 2 620 state files meet.
- `scripts/test_wall_rules.py` passes all the tree's state files, refuses five broken cases (BOM, CR, brace, id, category) and passes every file written for E4, E4A and E4B (107 each, 0 with a BOM).
- Worker 6's game-way start-up checks (`docs/plans/map_rebuild/scripts/pilot_overlay_check.py`) on the wall overlays `C:/zmap/wall/overlay_wall_E4A` (over map-relief's `overlay_V6`) and `overlay_wall_E4B` (over `overlay_V7`): 0 rows in all eight.
  - The eight: coastal without port, port not coastal, outside state, not over land, port row's wrong sea, coastal flag wrong, small provinces, one-pixel.
- **Left for the boot:** the sunk part of the wall puts about 4 300 building positions and 8 900 unit positions of the wall's impassable provinces under the sea level.
  - The game's own check judges "over the land" by province, not height (worker 6 matched it line for line against the game's log), and the live map already has 3 154 and 69 007 such positions.
  - So no error is expected, but only the boot shows it.
- The wall now gets its own boot, after map-relief's relief verdict.


# High Roads: no railways and no trains on the map or in the interface (owner decision K100)

Owner, 9 November 2026: "i still see railway graphics. there are no trains in zin." The engine's railways are the High Roads of the glossary (`rail_way`, `railway_map`); supply, movement, construction and damage rules stay as they are. Only what the player sees changes. The mechanic document is [docs/design/high_roads.md](../../design/high_roads.md).

Disposition of this plan: implemented in `tools/content/modules/high_roads.mjs` with its test `high_roads.test.mjs`, except the open items of section 3.

## 1. Inventory

Measured on the installed 1.19.4.1 game (`C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV`) and on the mod at `bcb007f8` plus the working tree of 9 November 2026. "ZIN before" is what the mod shipped before this task.

### 1.1 What the map draws

| Surface | Vanilla files | ZIN before | What ZIN does now |
| --- | --- | --- | --- |
| Railway line, one picture per level | `gfx/models/supply/railroad.dds` (64 × 320, uncompressed A8R8G8B8, nine mips): five 64 × 64 bands, level 1 at the top, sleepers and two rails each; `railroad_damaged.dds` (the same, broken). The V of the line mesh picks the band; the shader `gfx/models/supply/railroad.shader` binds it and is never shipped or edited (a wrong shader crashes the main menu, spec 05 §6). | vanilla rails | Both files are stacked from ten generated road tiles (`art/source/high_roads/`): a packed-earth footpath at level 1 to a paved stone road at level 5 (a beaten cart track, a gravelled road and a cobbled road between), and the same five broken by war, no rails, sleepers or stations. Written at the vanilla size and mip count. |
| Railway route data | `map/railways.txt` (909 lines in vanilla) | ZIN's own 1,952 lines, written by the map step | Unchanged: the supply rules stay. |
| Line height, fade and bridge spacing | `common/defines/00_graphics.lua`: `RAILWAY_Y_OFFSET`, `RAILWAY_CAMERA_CUTOFF` (300), `RAILWAY_CAMERA_CUTOFF_SPEED`, `RAILWAY_BRIDGE_*_WIDTH`, `RAILWAY_BRIDGE_GAP_*` | vanilla | Unchanged. A road still fades out above the cutoff height as the railway did. |
| Junction and station models | The engine has no rail-junction or station entity. A railway junction is a supply node: `map/buildings.txt` names it `supply_node`, and the engine draws the entity `building_<type>` = `building_supply_node` (`gfx/entities/buildings.asset`) on `supply_station_mesh` (`gfx/models/buildings/supply_station.mesh` and the three `supply_depot_*` textures). `supply_station_entity` (`gfx/models/buildings/supply_station.asset`) is the bare twin. | vanilla station | `building_supply_node` is redefined on the engine's empty mesh in `gfx/entities/zin_high_roads.asset`: nothing is drawn at the hub. The hub's map icon and its supply lines stay. |
| Railway bridges | `gfx/models/buildings/bridge_railway.*` and `bridge_railway_large.*`, named by the defines `RAILWAY_BRIDGE_ENTITY` and `RAILWAY_BRIDGE_LARGE_ENTITY` | vanilla bridge with rails | `common/defines/zin_graphics_defines.lua` names the unseen entity for both, so the road runs over a river with no model on it (the line keeps its short gap at the crossing: see open item 1). |
| Animated trains | `gfx/train_gfx_database/generic.txt` (wagon data and a `default` list per vanilla train type), `NSB_generic.txt` (seven vanilla tags); entities and meshes `gfx/models/units/trains/*` (`train_locomotive_equipment_1_entity` and others) and `gfx/models/supply/trains/*` (`european_train_*`); defines `MIN_TRAIN_WAGON_COUNT`, `MAX_TRAIN_WAGON_COUNT`, `TRAIN_MAP_SPEED`, `TUNNELBANA_TIMETABLE`; sound events `GEN_train_equipment_*` and `train_horn_*` on the locomotive entity | `generic.txt` listed the vanilla locomotive and coal wagons for every ZIN train archetype (`train_equipment_0` to `_3`): a steam locomotive ran on every road | `generic.txt` has one wagon, the unseen entity, and every ZIN train archetype draws only it. `NSB_generic.txt` stays comment-only. The locomotive entities and their sounds are never reached. Written by `modules/warfare.mjs`. |
| Supply-map railway lines | `gfx/maparrows/maparrows.txt` types `railway_map_arrow`, `railway_map_arrow_flowing` and `_reverse`; the pattern pictures `railway_pattern.dds`, `_thin`, `_thick`, `_damaged`, `_damaged_thin`, `_damaged_thick` (128 × 128, 24-bit, nine mips: a schematic of rails and one sleeper) and six masks | vanilla | The six patterns are the luminance of the thin (level 1), normal (3) and thick (5) bands, intact and broken, over black, at 128 × 128 with eight mips, brightened by a gain of 2.4 because the map shader tints the pattern and the road tiles are dark; the masks are engine-generic shapes and stay. |
| Build-railway cursors | `gfx/cursors/build_railway_line.cur` and `.png`, `paint_railway.cur` and `.png` (32 × 32; a trowel and a rail brush in vanilla) | vanilla | Replaced by `modules/high_roads.mjs` with two approved K82 pictograms resized to 32 × 32, each with the vanilla hotspot: `road_up` (lay a road) and `garrison_high_road` (paint a route). |

### 1.2 What the interface draws

| Surface | Texture | ZIN before | What ZIN does now |
| --- | --- | --- | --- |
| Railway map icon background | `gfx/interface/mapicons/supply/railway_mapicon_bg.dds` | ZIN frame strip, no rails | Unchanged |
| Destroy-railway button | `gfx/interface/stateview/destroy_railway.dds` | ZIN: a stone road struck through | Unchanged |
| Garrison railway toggle | `gfx/interface/unitcontrol/garr_rail.dds` | ZIN: plate and `garrison_high_road` | Unchanged |
| Railway text icon `£railways_texticon` | `gfx/texticons/railways_texticon.dds` (17 × 20) | **a sleeper track** (sheet cell `tx_railways_texticon`) | `garrison_high_road` pictogram |
| Train text icon `£train_texticon` | `gfx/texticons/train_texticon.dds` (20 × 20) | **a steam locomotive** (cell `tx_train_texticon`) | `supply_wagons` pictogram |
| Intelligence ledger train tab | `gfx/interface/intel_ledger/train_icon.dds` (39 × 39) | **a steam locomotive** (the same cell) | `supply_wagons` pictogram |
| Wagon train archetype pictures | `gfx/interface/archetypes/zin/train_equipment.dds`, `gfx/interface/equipment/zin/train_equipment_0.dds` and `_1` | ZIN: covered wagons | Unchanged (wagon trains are the equipment key `train_equipment`; they are wagons, not locomotives) |
| Railway-gun pictures | `gfx/interface/buildings/building_railway_gun.dds`, `assign_railway_gun_to_army.dds`, `unitcontrol/army_railway_gun_toggles_button.dds` | ZIN: a siege engine (K82 pictograms `railgun`, `railgun_assign`) | Unchanged: Aoaz has no railway-gun equipment; the names file `zin_names_railway_guns.txt` can never be used. The pictograms show a siege ballista on a wooden sledge. |
| Alert 56 | `alert_56` "a laden cart on a wooden rail bursting into flame" | ZIN | Unchanged (a wooden-railed cart, not a railway) |
| Vanilla sprites that name rails or trains (focus, idea, event, decision, state-modifier icons such as `GFX_modifiers_generic_railways`, `GFX_report_event_generic_train`, `GFX_idea_generic_train_tracks`) | various | defined by the vanilla `.gfx` files the mod still loads | Not referenced: no ZIN focus, idea, event, decision or modifier names one (searched `common/`, `events/`, `interface/`, `history/`). They cannot appear. |
| Text | `localisation/` | the glossary already says High Road, wagon train, pack train; "train" in ZIN strings means a column of carts | Unchanged |

### 1.3 What is not a railway

`naval_supply_hub.mesh` (a harbour), the supply-hub icon strips, the supply-map lines drawn by the convoy and river arrows (`river_supply_*`, `supply_to_consumers`), and the strategic-redeployment defines `STRATEGIC_SPEED_RAIL_*` (numbers, not pictures) stay as they are.

## 2. Art route, checks and evidence

### Route

`hoi4.image_families` lists no family for a map texture (request R7 in [mcp_requests.md](../ui_overhaul/mcp_requests.md)). On the lead's decision of 9 November 2026 the tiles were made with `hoi4_image_interface`, family `gui_texture`, canvas 64 × 64, provider `chatgpt_login`, model `gpt-6-luna`, one request per tile (ten tiles, twelve generations). The family's prompt form (an interface material on a transparent ground) does not fit a road, so each brief asks for a flat orthographic road strip on a flat magenta ground, and the raw 1254 × 1254 candidates are used unchanged as the sources; `hoi4.image_process` and `hoi4.image_install` are not used (they would fit the picture into a 64 × 64 icon and install one mip). Code only keys, cuts, resizes, stacks and writes the mip chain (`modules/high_roads.mjs`); it blends nothing. No seam is joined by code: the prompt asks for a tile that repeats along the road and the pixels decide whether it does.

The generations are recorded in `docs/plans/high_roads/provenance_pending.jsonl` (26 records: each generation, its acceptance or the reason it was superseded, and the two stacking records) and in `art/source/high_roads_manifest.json` (the sha256 of each accepted tile, checked by the build). The records were appended to `art/source/provenance.jsonl` (and to the art working copy's `jobs/provenance.jsonl`, which the build stages) on 13 November 2026. The build writes `art/source/high_roads_files_manifest.json`: one line per shipped file (the two road textures name all five tiles in `sources`, each arrow pattern its level's tile, each cursor its pictogram), and the asset check links every source to its generation and review records. The ledger entries are in `.hoi4-imagegen/` (plan ids in the records).

### Thresholds (tools/content/data/high_roads.json, `acceptance`; checked at every build, a failing tile stops it)

| Check | How it is measured | Limit |
| --- | --- | --- |
| Seam at source size | Mean absolute RGB difference between the last and the first column of the road rows over the rows opaque in both, minus the mean difference between neighbouring columns of the same tile | at most 10 levels of 255 |
| Seam at final size | The same on the 64-pixel-wide tile | at most 12 |
| Mask across the joint | Rows whose opacity differs between the last and the first column | at most 3 percent of the rows at source, at most 1 row at final size |
| Transparent surround | Pixels outside the road rows that are not the key colour (distance over 100) | at most 0.2 percent of the road area; the rows above and below the road in the final band are alpha 0, so the corners are clear |
| No magenta in the road | Opaque pixels within 60 of the key | at most 0.2 percent |
| Centred | Road centre against the image centre, at final scale | within 2 px |
| Width by level | Road height at 64 px wide | level 1: 10 to 24, 2: 16 to 32, 3: 22 to 40, 4: 30 to 44, 5: 38 to 54, strictly growing with the level |

### Generations

| Tile | Attempts | Result |
| --- | --- | --- |
| intact 1, 2, 4, 5 and broken 1 to 5 | 1 each | passed every check at the first try |
| intact 3 | 3 | v1 (32 px) was too close to level 2 (20 px), v2 (41 px) was wider than level 4 (36 px); v3 (30 px) fits. No attempt failed a seam check. |

No level needed more than one try against the seam threshold.

### Measured (the build's own numbers, final 64 px tiles)

| Level | Intact road (px) | Intact seam excess (source, final) | Broken road (px) | Broken seam excess (source, final) |
| --- | --- | --- | --- | --- |
| 1 | 14 | 3.3, -0.2 | 15 | 4.8, 1.8 |
| 2 | 21 | 5.0, 0.0 | 26 | 4.5, -2.4 |
| 3 | 30 | 5.9, -2.7 | 30 | 3.7, -2.7 |
| 4 | 37 | 0.8, -3.2 | 36 | 4.4, -5.4 |
| 5 | 45 | 6.5, -0.4 | 45 | 6.8, -2.1 |

### Tests and build

- Full build (`node content/build.mjs <staged dir>`, scratchpad staged tree, deleted after use): exit 0.
- `high_roads.test.mjs` 13 of 13, `warfare.test.mjs`, `vanilla.test.mjs`, `assets.test.mjs`, `ui_reskin.test.mjs`, `ui_pictograms.test.mjs`: all pass against the staged build.
- Full `npm test` against the staged build: 1,972 of 1,983 pass at the first run; the failures that were this task's (the reskin table's header counts) are fixed. The other seven (state table and state assignment, two migration dry runs, realm bodies, K101 holders, shore realms) are map-lane tests that touch nothing this task changed; the checkout holds that lane's uncommitted map work.
- Build gates this task met: UI checks 3 and 7 (the six patterns are 24-bit with mips and carry the writer `high_roads`, so they are judged by this module's test), the asset check (`gfx/models/supply/railroad*.dds` is exempt from the power-of-two rule because the installed file is 64 × 320; the roads, patterns and cursors resolve through the manifest lines of `art/source/high_roads_files_manifest.json`; the rules `high_road_texture` and `high_road_cursor` of `data/assets/families.json` are no longer `derived`, and a tile without its records fails the check).

### Offline evidence

- [renders/road_levels_contact_sheet.png](renders/road_levels_contact_sheet.png): the installed rails and the ZIN road for each of the five levels, intact and broken, each band repeated three times on a map-green ground so the joints show.
- [renders/arrow_patterns_and_cursors.png](renders/arrow_patterns_and_cursors.png): the six supply-map patterns and the two cursors, installed beside ZIN.

## 3. Open items

1. **Bridges.** The unseen bridge entity leaves a 2.4-unit gap in the road at each river crossing. A stone bridge model would be new 3D, which is paused except the owner's D-29 static models: reported to the lead, not made.
2. **In-game check** (the lead's Linux capture): that the engine takes the redefined `building_supply_node` over the vanilla entity; that the unseen train entity logs nothing; how the five levels and the broken road read on the map; whether the supply-map arrows read as roads.
3. **Other cursors.** The 58 other cursors are still the installed ones (the cursor writer of the reskin plan does not exist yet); only the two railway cursors are replaced.

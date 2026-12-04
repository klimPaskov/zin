# A new map style for Aoaz: proposal for the owner

**Status: proposed, 13 November 2026.** Nothing here is built, generated or written to the mod.
**Basis:** owner decision K130 ("you must change the font, the map colour, etc. We are talking about total overhaul here. I still see vanilla features") and the owner's follow-up on the map: "complete new map style, etc.".
**Disposition:** queued for the owner's choice of direction (section 6); the lead records the answers as a K row, and the chosen direction is then built by a map-style lane.
**Sources read:** the offline wiki (`hoi4_wiki/map_modding.md`, `map_mode_modding.md`, `font_modding.md`, with their kit blocks), the installed game 1.19.4 (`map/`, `map/terrain/`, `gfx/FX/`, `gfx/world/`, `gfx/posteffect_volumes.txt`, `common/defines/00_graphics.lua`, `interface/core.gfx`), ZIN's tree at `zin/integration-r3`, and the existing inventory `docs/specs/inventory/map_assets_sound.csv` (rows MA-022 to MA-056, cited below).

## Summary for the owner

- The map still looks like vanilla because almost everything that draws it is vanilla: the ground textures, the borders, the fog, the light, the colour grade, the lettering, the trees and the minimap. Only the colour map, the water tint and the country colours are ZIN's, and the colour map is one flat tint per kind of land.
- Some vanilla pieces are worse than plain: the game's regional colour boxes sit at Earth's coordinates and tint unrelated parts of Aoaz, the fog and sea-sparkle map is Earth-shaped and stretched over Aoaz, and the minimap is a picture of Earth.
- Three directions are proposed: **A, The Long Light** (a cinematic painted world, each land with its own light), **B, The Illuminated Chart** (a scribe's map of vellum, ink and gold that turns into painted ground as you descend) and **C, The Woven World** (the world as the great tapestry of the Banner Hall).
- The recommendation is **A**, with B's chart look as an option for the farthest zoom only.
- Three concept pictures of the same piece of Aoaz are briefed and ready to generate, so the three can be compared side by side before anything is built.

## 1. How Hearts of Iron IV draws the map

Each row says where the piece lives in the installed game, how a mod changes it, and the risk.
"File" means the mod ships a file of the same name; "define" means a value in a `common/defines` Lua file; "shader constant" means a named constant in a shader include, which a mod can only change by shipping its own copy of that include.

| Piece | Where and what (installed game) | How a mod changes it | Risk |
| --- | --- | --- | --- |
| Which ground texture each pixel shows | `map/terrain.bmp`, 8-bit palette; `common/terrain/00_terrain.txt` `terrain = { }` maps each palette index to an atlas tile (25 entries, tiles 0 to 15, `perm_snow` twice, `spawn_city` once) | File. In ZIN the map tool owns `terrain.bmp`. | Low. |
| Ground textures | `map/terrain/atlas0.dds` 2048 x 2048 DXT5 with 10 mip levels, `atlas1.dds` 1024 x 1024, `atlas2.dds` 512 x 512, and `atlas_normal0..2.dds` the same: a 4 x 4 grid of 512 x 512 tiles (wiki "Graphical terrain" and its kit note; `MAP_NUM_TILES = 4`, `TEXELS_PER_TILE = 512` in `gfx/FX/constants.fxh`) | File. The grid layout is fixed by the shader. | Low. |
| The land's overall colour and the night lights | `map/terrain/colormap_rgb_cityemissivemask_a.dds`, half the map's size, uncompressed 32-bit, one mip level; RGB is laid over the ground textures at `COLORMAP_OVERLAY_STRENGTH = 0.75` (`constants.fxh`, used in `pdxmap.shader`), alpha is the glow at night | File for the picture; shader constant for the strength. | Low for the file. |
| Relief | `map/heightmap.bmp` (8-bit, sea level 95) and `map/world_normal.bmp` (24-bit, half size) | File. The map tool owns both. | Low. |
| Sea colour | `map/terrain/colormap_water_0..2.dds` (half, quarter and eighth size; DXT5 in vanilla), drawn by `gfx/FX/pdxwater.shader` with `reflection.dds`, `underwater_terrain_0..2.dds` and the constants `WATER_COLOR_LIGHTNESS`, `WATER_RIPPLE_EFFECT` | File for the tint and textures; shader constant for the rest. | Low for files. |
| Fog tint and sea sparkle | `map/terrain/fow_rgb_waterspec_a.dds`, a map-sized picture (2816 x 1024 for Earth, DXT5, 12 mips): RGB tints the fog, alpha is the sparkle on water | File, at the mod's own map size. | Low. |
| Rivers | `map/rivers.bmp`; `gfx/FX/river.shader`; `RiverSurface_diffuse_0..2.dds` (512 x 64 and down), `RiverSurface_normal_0..2.dds`, `RiverSurface_masks.dds` | File for the surface art. | Low. |
| Trees | `map/trees.bmp` (palette id to `mapobject_<id>` in `gfx/entities/trees.gfx`), tree meshes in `gfx/models/mapitems/trees`, `map/terrain/Tree_tint.bmp` 16 x 16 and `Tree_season.bmp` 8 x 16, `map/seasons.txt`, `gfx/FX/tree.shader`, fades `TREE_FADE_NEAR = 250`, `TREE_FADE_FAR = 350` | File for tints and seasons; new tree shapes need 3D models. | Low for tints; models are 3D work. |
| City sprawl and night lights | `map/cities.bmp`, `map/cities.txt` (city mesh groups: "Western cities" and so on), `citylights_rgb_snowmask_a_0..2.dds`, `CITY_LIGHTS_INTENSITY` and friends in `constants.fxh` | File; new city shapes need 3D models. | Low for tints; models are 3D work. |
| Border lines | `map/terrain/border_country_0..2.dds` (256 x 128, 128 x 64, 64 x 32), `border_state_0..2` (128 x 64 down), `border_province_0..2` and `border_sea_0..2` and `border_sea_region_0..2` (64 x 32 down), `border_impassable_0..2` (128 x 64 down); `gfx/FX/border.shader`; defines `BORDER_WIDTH = 1.5`, `PROVINCE_BORDER_FADE_NEAR/FAR`, `STATE_BORDER_FADE_NEAR/FAR`, `BORDER_COLOR_SELECTION_*` | File for the line art; define for width, fades and selection colours. | Low. |
| The political colours | `common/countries/colors.txt` (`color`, `color_ui`); defines `COUNTRY_COLOR_HUE_MODIFIER = 0.0`, `COUNTRY_COLOR_SATURATION_MODIFIER = 0.6`, `COUNTRY_COLOR_BRIGHTNESS_MODIFIER = 0.8`; the soft edge fill is the "gradient borders" (`GRADIENT_BORDERS_*` defines; `GB_OPACITY_NEAR = 1.0`, `GB_OPACITY_FAR = 0.85`, `GB_CAM_MIN/MAX` in `constants.fxh`) | File and define; shader constant for the opacity by zoom. | Low for file and define. |
| Map lettering | The bitmap font named `tahoma_60` in `interface/core.gfx` (line 1687), which points at `gfx/fonts/hoi_mapfont4` (Tahoma bold at 84 px, a 2048 x 1024 sheet, 575 glyphs); drawn by `gfx/FX/mapname.shader` (names dim by 35 percent at night); `DRAW_COUNTRY_NAMES_CUTOFF = 260`; the wiki's kit note says the lookup of `tahoma_60` happens inside the engine | Redefine the `tahoma_60` bitmap font in a ZIN `.gfx` with ZIN's own face. | Low; the engine's lookup must be confirmed in a capture. |
| Fog of war | `gfx/FX/fow.fxh` (`BRIGHT_FOW_COLOR`, `DARK_FOW_COLOR`, `FOW_TRANSPARENCY_MIN/MAX`, noise speed), `fow_noise_0..2.dds`, defines `DRAW_FOW_CUTOFF = 400`, `DRAW_FOW_FADE_LENGTH = 350` | Shader constant for the colours; file for the noise. | Medium (a shader include). |
| Sun, ambient light, shadows | Defines `LIGHT_DIRECTION_X/Y/Z`, `SUN_DIFFUSE_COLOR`, `SUN_INTENSITY`, `AMBIENT_LIGHT_POS/NEG_X/Y/Z`, `MOON_DIFFUSE_COLOR`, `MOON_INTENSITY`, `SUN_HEIGHT`, `LIGHT_SHADOW_DIRECTION_*`, `DRAW_SHADOWS_CUTOFF`; map ambient tables `DayAmbientMap*` and `NightAmbientMap*` in `constants.fxh` | Define for most; shader constant for the map ambient tables. | Low for defines. |
| Distance haze | `FOG_COLOR = (0.12, 0.28, 0.6)`, `FOG_BEGIN`, `FOG_END`, `FOG_MAX` in `constants.fxh` | Shader constant. | Medium. |
| Colour grade by zoom, time and place | `gfx/posteffect_volumes.txt`: 22 value blocks (each names a look-up table, bloom and tone-map values), three camera-height volumes ("Base" at 0, "Base Medium", "Base Highest" at 1600) and 27 boxes at fixed world coordinates; the tables are `gfx/world/*.tga`, 26 files of 1024 x 32, 24-bit | File. This is the cheapest strong lever on the whole look. | Low; the blocks `standard`, `default`, `mid_distance` and `max_distance` must stay (MA-055). |
| Day and night | `standardfuncsgfx.fxh` day-night functions; defines `GMT_OFFSET = 2793` (an x position on the Earth map), `DAY_NIGHT_FEATHER`, `SOUTH_POLE_OFFSET`; night look-up tables | Define. | Low. |
| Snow, mud and ice | `snow_normal_rgb_diffuse_a.dds`, `ice_diffuse.dds`, `ice_noise_0..2`, `mud_*`; `SNOW_COLOR = (0.46, 0.48, 0.69)`, `ICE_COLOR` and the snow heights in `constants.fxh`; weather by strategic region and `map/weatherpositions.txt` | File for the textures; shader constant for the colours. | Medium for colours. |
| Map modes | Built-in modes plus scripted ones in `common/map_modes` (wiki `map_mode_modding.md`); `MAP_MODE_TERRAIN_TRANSPARENCY = 0.5`, `MAP_MODE_NAVAL_TERRAIN_TRANSPARENCY = 0.8` | Define and script. | Low. |
| Minimap | `gfx/minimap/minimap.dds`, 268 x 97, 32-bit, plus frame and ping sprites | File. | Low. |
| Things standing on the map | `map/ambient_object.txt` (map frame, logo, ambient sea and wind sound entities), `map/buildings.txt` and building models, unit models, `gfx/mapitems` (arrows, capital marker), `gfx/maparrows` | File; models are 3D work. | Low for sprites. |
| Zoom | `CAMERA_MIN_HEIGHT = 50`, `CAMERA_MAX_HEIGHT = 3000`; three texture levels (`_0`, `_1`, `_2`); cut-offs by camera height: trees 250 to 350, shadows 400, fog 400, country names 260, map objects 1100; the height volumes above | Define and file. | Low. |

**On shader constants.** Fog colours, the haze colour, the snow colour, the overlay strength and the opacity of the country fill are constants inside `gfx/FX/constants.fxh` and `gfx/FX/fow.fxh`.
A mod changes them only by shipping its own copy of the include, which a game update can silently outdate.
The safe way is a build step that reads the installed game's include, patches the named constants from ZIN's style data, records the hash of the vanilla file it patched, and fails loudly when a named constant is missing.
No other mod's shader is read or copied; the patch is ZIN's own code over the installed game's file.
The shaders themselves (`pdxmap.shader`, `pdxwater.shader` and the rest) stay untouched in every direction below.

## 2. What ZIN ships today

| Piece | Today | Evidence |
| --- | --- | --- |
| Province, terrain, height, normal, river, tree and city bitmaps | ZIN's own, 5120 x 2560, written by the map tool | `map/*.bmp`; `map/trees.bmp` is 1500 x 750 |
| Terrain definitions | ZIN's file with 25 texture entries; only tiles 0, 1, 2, 4, 9 and 11 are used | `common/terrain/00_terrain.txt`; MA-029 |
| Land colour map | ZIN's own (2560 x 1280, uncompressed), but one flat tint per kind of land, scaled by moisture; no painted detail, no coast, no mountain colour | MA-026 |
| Sea colour maps | ZIN's own (three levels, uncompressed, 17 MB together), one depth ramp for every sea | MA-027 |
| Ground textures and their normals | Vanilla: Earth grass, sand and rock | no `atlas*.dds` in `map/terrain`; MA-029 |
| Fog tint and sea sparkle map | Vanilla, Earth-shaped, stretched over Aoaz | MA-028 |
| Border lines | Vanilla | no `border_*.dds` in the mod; MA-030 |
| River surface, sea floor, reflection, ice, snow, mud, fog noise, city lights, tree tint and season | Vanilla | `map/terrain` holds only the four colour maps |
| `map/seasons.txt`, `map/cities.txt`, `map/colors.txt` | Vanilla (Earth's seasons and "Western" and "Asian" city groups) | absent from the mod |
| Trees and city sprawl models | Vanilla meshes | `gfx/entities` has no tree or city entries |
| Colour look-up tables and the colour boxes | Vanilla; the 27 boxes sit at Earth's coordinates and tint unrelated parts of Aoaz | no `gfx/world`, no `gfx/posteffect_volumes.txt`; MA-054, MA-055 |
| Shaders | Vanilla | no `gfx/FX` in the mod |
| Light, haze, country-colour modifiers, day-night offset | Vanilla: ZIN's graphics defines set only the two bridge entities of the High Roads | `common/defines/zin_graphics_defines.lua` |
| Country colours | ZIN's own, 295 realms | `common/countries/colors.txt` |
| Map lettering | Vanilla Tahoma (`tahoma_60`) | no font files in the mod |
| Minimap | The frame and pings are ZIN's, but the mod ships no `gfx/minimap/minimap.dds`, so the vanilla picture of Earth shows | file list of `gfx/minimap`; MA-053 |
| Map frame and ambient sound entities | Emptied: no HOI4 logo frame, and also no sea or wind ambience | `map/ambient_object.txt`; MA-022 |
| Roads | ZIN's own (K100) | `gfx/models/supply`, `high_roads` |
| Arrows and capital marker | ZIN ships files of these names in `gfx/mapitems`; whether each is redrawn was not checked here | `gfx/mapitems` |

The inventory marked the water surface, snow, ice, mud, fog noise and all shaders as "engine: vanilla stays" (MA-031, MA-032, MA-056).
K130 changes that: they count as debt until they are ZIN's or the owner accepts them as invisible engine inputs.

## 3. Three directions

All three keep the same geography, the same borders (K122, K128) and the same map modes; they differ in how the world is painted, lit and lettered.
Colours are given as starting points for the concept pictures, not as final values.

### A. The Long Light (recommended)

**Idea.** Aoaz is a real land under a low golden sun, painted like the matte paintings of a film and lit the way the owner's cinematic portraits are lit.
Every land has its own light, so you know where you are before you read a name.

| Aspect | Treatment |
| --- | --- |
| Ground by kind | Meadow and field `#6E7F3B`, deep forest `#34502B`, heath and hill `#8A8756`, bare rock `#77716A`, high snow `#E6ECF1`, marsh `#4E5A3C`, steppe `#9C955A` |
| The lands | Cold Lands ice `#DCE6EE` over tundra `#8C9388`; Magical Lands teal forest `#1F5A4E` with luminous moss `#4FA08A`, the Mushroom Forest violet-umber `#6A4A6E`; Lands of the Sun gold sand `#D9B36A` and white stone `#EADFC8`; East Lands ochre `#B98E4E` with green river land `#5E7A3C`; Islands of the South jungle `#2E6B3A` |
| The dead north | Black ash `#1B1D21`, bone-grey ridges `#8A8F96`, hoar frost; no green at all |
| The ember south | Basalt `#2A2422`, ash `#5A504A`, lava seams `#E2571E` that glow at night through the colour map's light channel |
| Water | Deep sea `#123247`, shelf `#1F5A6B`, pale shoals `#5FA7A0` hugging every coast; Kusmeel black-green `#0B1A1C`; the Ember coast dark with a rust reflection; the Sea of Gods lighter, with gold in the light |
| Terrain treatment | Painted realism: brushwork shows at the closest zoom, stronger relief shading, long shadows thrown by the ranges, haze pooled in the valleys |
| Coasts | A pale shoal band and a dark wet line, no drawn outline |
| Borders | Country borders as a thin gold cord (`#B28339`, highlight `#FAEC98`, the design system's `border.frame`); state borders an ink-brown hairline; province borders barely there |
| Country colours | Mineral pigments laid as a thin wash, so the painted land shows through; stronger at far zoom, fading as you descend |
| Lettering | The display face of the fonts lane in wide-spaced capitals, warm ivory `#F5EAD1` with a soft dark edge; sea names in italic |
| Light and haze | A low warm sun, cool shadows, a pale warm distance haze in place of the vanilla blue; fog of war as drifting grey-violet mist, not a black-out |
| Night | Deep blue; hearth-amber town lights, lava glow in the Ember Lands, pale corpse-lights in the Dead Lands |
| Map modes | The political mode is the pigment wash; the terrain, supply and air modes keep the same wash language with the design system's semantic colours |
| Far and near | Far: realms as washes, ranges as dark relief, big names. Near: painted ground, trees, towns, roads and rivers |
| Unmistakably ZIN | Each land carries its own light: colour boxes placed on Aoaz's own regions give the ember south its red heat, the dead north its cold grey, the Magical Lands a teal shimmer and the Lands of the Sun their gold |

**Why this one.** It matches the owner's stated taste ("cinematic", "our own style", K129), it makes the new natural borders and mountain rings of K122 read at a glance, and every part of it is reachable by replacing files, setting defines, new look-up tables and a small patch of named constants.

### B. The Illuminated Chart

**Idea.** The map is a chart drawn by Aoaz's own scribes: vellum, ink, rubric red and gold leaf.
From high up you read a manuscript map; as you descend, the page comes alive as painted ground.

| Aspect | Treatment |
| --- | --- |
| Ground by kind | Vellum `#E2D1B5` everywhere, tinted lightly: forest a grey-green wash `#8FA07A`, mountains sepia hachure `#6B4A2E`, desert pale ochre `#D8C08A`, snow bare vellum-white `#F1EADB` |
| The dead north | Ink-stained grey-black `#3A3632`, as if the page were scorched |
| The ember south | A rubric red-brown wash `#7A2E1E` with burnt edges |
| Water | A blue-grey wash `#6F8FA0`, deeper `#4E6E84`, with ink wave lines; sea-serpents and a compass rose painted into the empty oceans |
| Terrain treatment | Engraved and washed at far zoom; gouache-like painted ground at near zoom |
| Coasts | A firm ink line with hatching on the sea side |
| Borders | Country borders as dashed rubric red (`#811F14`); state borders dotted brown |
| Country colours | Flat watercolour washes, clearest at far zoom |
| Lettering | Black and rubric capitals with gold initials for the great realms; sea names in blue italic |
| Light and haze | Flat and soft, almost no shadow at far zoom; fog of war as unpainted bare vellum |
| Night | A candle-lit page: warm and dim at the edges, not blue |
| Map modes | Each mode is an ink overlay on the same page |
| Far and near | The strongest contrast of the three: a chart above, a painted land below |
| Unmistakably ZIN | The world looks like a leaf from the Chronicle of Aoaz |

**Cost and risk.** The far-zoom page can be approached with the "Base Highest" height volume's look-up table and a chart-like colour map, but real ink lines and flat light at far zoom only would need shader work, which this proposal avoids.
Far-zoom "paper maps" also exist in other strategy games, so the look must be made ZIN's own through its lettering and drawn details.

### C. The Woven World

**Idea.** The world is the great tapestry that hangs in the Banner Hall: woad sea, wool land, gold cord.
The map and the interface become one object.

| Aspect | Treatment |
| --- | --- |
| Ground by kind | Linen `#CEBCA6` with dyed wools: weld green `#5C6B3A` forest, walnut `#3B231A` mountains, undyed white `#EFE8DA` snow |
| The dead north | Black wool `#141E25` |
| The ember south | Madder `#811F14` and `#6B0C0D` |
| Water | Woad `#102134` and `#13283F`, with lighter thread waves `#176C9C` |
| Terrain treatment | Every ground tile is a stitched pattern (tree motifs, wave motifs, peak motifs); a weave runs through the whole map's surface |
| Coasts | A couched cord outline |
| Borders | Country borders as gold cord (`#B28339`, `#FAEC98`); state borders a madder thread |
| Country colours | Dyed panels, strong and flat |
| Lettering | Embroidered capitals on stitched banners |
| Light and haze | Flat, with only the weave catching light; fog of war as an unbleached veil |
| Night | The hall dims; gold thread still glints |
| Map modes | Coloured threads over the same cloth |
| Far and near | The least change between zooms; the weave is always there |
| Unmistakably ZIN | Nothing else looks like it, and it matches the Banner Hall interface exactly |

**Cost and risk.** It is the most stylised and the hardest to read for terrain at near zoom, and 3D units, towns and trees would sit oddly on cloth.

### Recommendation

Build **A, The Long Light**.
If the owner likes the chart, take B's look for the farthest zoom only (its look-up table and lettering), as question 1 offers.

## 4. Concept pictures (ready to generate, not run)

One picture per direction of the same piece of Aoaz, for a side-by-side comparison.
Route: `hoi4_imagegen`, provider `chatgpt_login`, model gpt-6-luna, the wide picture family the loading screens use (16:9), in the image lane's turn; saved as design concepts under `docs/assets/map_style/concepts/`, never installed, each generation recorded in `art/source/provenance.jsonl`.
The pictures are concepts of a style, not a promise of the engine's exact output.

**Shared scene (all three).**
"A strategy-game world map seen from high above at a steep downward angle, looking east. In the foreground left lies a great inland lake; on its eastern shore stands a walled lake city, the capital, with a small crown marker. East of the lake a wide fertile vale stretches away, crossed by one large river that flows into the lake and by a pale road. In the middle distance on the right a ring of mountains encloses a hidden basin. Along the whole far horizon runs one immense natural mountain range, snow-capped, a wall of peaks from left to right (a natural range, not a built wall, no masonry, no towers). North of the vale a dark old forest begins. Three realm borders cross the scene and follow the river, the forest edge and the mountain crest. Three realm names are lettered on the land in capitals, spelled exactly: AENOR across the vale, KILINTI on the forest, KINGSON inside the mountain ring. No other text, no interface, no icons, no real-world geography, no people. A fantasy world of the late middle ages."

**A, The Long Light (style block).**
"Painted like a film matte painting in oils. A low golden sun from the south-west throws long cool shadows from the ranges; pale warm haze pools in the valleys. Meadow green-gold vale, deep green forest, grey rock, bright snow; the lake dark teal with pale shoals along the shore. Borders are thin glowing gold cords; each realm lies under a thin wash of mineral colour that lets the land show through. Lettering in wide-spaced engraved capitals, warm ivory with a soft dark edge. Rich, cinematic, natural."

**B, The Illuminated Chart (style block).**
"Drawn as a medieval illuminated chart on vellum. Land is warm vellum with light watercolour washes; mountains are sepia ink hachures drawn in profile; the forest is small inked tree signs under a grey-green wash; the lake is a blue-grey wash with fine ink wave lines and an ink shoreline with hatching. Borders are dashed lines in rubric red; each realm has a flat pale watercolour wash. Lettering in black capitals with red initials touched with gold leaf. Flat soft light, no cast shadows, visible vellum grain."

**C, The Woven World (style block).**
"Made as a great embroidered wool tapestry. The lake is woad blue with lighter stitched waves; the land is linen with dyed wool fields in weld green; mountains are rows of stitched walnut-brown peaks with undyed white wool snow; the forest is a pattern of stitched trees. Borders are couched gold cord; each realm is a dyed panel. Lettering is embroidered capitals on small stitched banners. A visible weave across the whole surface, flat light with gold thread glinting."

After the owner picks, two more concepts of the chosen direction are worth making before building: the same scene at night, and a second scene (the ember south against the sea, or the dead north).

### Concepts generated (14 November 2026)

The three concept pictures were generated by the lead on 14 November 2026 through `hoi4_imagegen` (`hoi4.image_interface`, family `gui_texture`, kind `background`, provider `chatgpt_login`, gpt-6-luna at high effort, canvas 1536 x 864, one request each, no retry).
The side-by-side sheet for the owner is `docs/plans/map_style/concepts/map_style_concepts_abc.png` (resized only).

| Direction | Candidate | Idempotency key | Raw file |
| --- | --- | --- | --- |
| A, The Long Light | `map_style.concept_a_long_light-v1` | `map-style-concept-a-v1` | `docs/assets/map_style/source_png/concept_a_long_light-v1.png` |
| B, The Illuminated Chart | `map_style.concept_b_illuminated_chart-v1` | `map-style-concept-b-v1` | `docs/assets/map_style/source_png/concept_b_illuminated_chart-v1.png` |
| C, The Woven World | `map_style.concept_c_woven_world-v1` | `map-style-concept-c-v1` | `docs/assets/map_style/source_png/concept_c_woven_world-v1.png` |

B and C took concept A as their geometry reference, so the three show the same scene.
The tool also sent four of the mod's own window backgrounds as automatic style references, which it does for this family; the brief's style block governed the result.
The generations are recorded in the tool's ledger (`.hoi4-imagegen/ledger.jsonl`); they are not in `art/source/provenance.jsonl`, because they are design concepts that never ship and their reference lies under `docs/assets/`, which the shipped-art provenance rule does not allow.
Concept B came out more richly painted than the brief's plain ink and wash; a built chart style would be flatter.

## 5. What building direction A takes

Everything is driven from one style file, `tools/content/data/map_style.json` (palette by kind of land and by region, look-up table curves, defines, shader constants), so tuning happens in one place.
A builder module writes all outputs through the shared atomic rewrite engine; nothing is hand-edited.

### 5.1 Files to make

| Output | Size and format (from the vanilla file) | Made how |
| --- | --- | --- |
| `gfx/posteffect_volumes.txt` | text | By code: the required value blocks, the three height volumes, and region boxes computed from Aoaz's region bounds in the geography model (rebuilt after each map write). Replaces the 27 Earth boxes. |
| `gfx/world/zin_*.tga` look-up tables | 1024 x 32, 24-bit TGA; about 15: day, mid, far, night, far night, winter, ember day and night, dead north day and night, magical, sun, cold, water day and night | By code: each is a colour curve applied to the neutral cube. No painting. |
| `common/defines/zin_graphics_defines.lua` additions | Lua | By code from the style file: light direction and colour, ambient light, moon, country-colour saturation and brightness, gradient-border thickness, border width and fades, the name cut-off, and `GMT_OFFSET` for a 5120-wide map. |
| `gfx/minimap/minimap.dds` | 268 x 97, 32-bit | By code: resized from the new colour map (MA-053). |
| `map/terrain/fow_rgb_waterspec_a.dds` | half the map's size (2560 x 1280), DXT5 with a full mip chain | By code from the coastline and sea mask: fog tint in RGB, sparkle on water in alpha (MA-028). |
| `map/terrain/colormap_rgb_cityemissivemask_a.dds` | 2560 x 1280, uncompressed 32-bit, one mip | By code from the geography model with the new palette: kind of land, height, moisture, latitude and region, coast shoals, snow line; the alpha channel carries town lights, the lava seams of the Ember Lands and the corpse-lights of the Dead Lands. Painting route is question 2. |
| `map/terrain/colormap_water_0..2.dds` | 2560 x 1280, 1280 x 640, 640 x 320; DXT5 like vanilla (saves about 14 MB against today's uncompressed files) | By code: depth ramp plus shoal bands, and a tint per named sea (Kusmeel, the Ember coast, the Sea of Gods). |
| `map/terrain/atlas0..2.dds` and `atlas_normal0..2.dds` | 2048 x 2048 DXT5 with 10 mips, 1024 x 1024, 512 x 512; 16 tiles of 512 x 512 | Image-generated: 16 seamless painted ground tiles (meadow, field, forest floor, heath, rock, high rock and snow, marsh, steppe, sand, jungle floor, town ground, ice, black ash, basalt with lava seams, luminous moss, mushroom loam). Code slices, resizes and packs them. Normals are derived by code from each tile. |
| `common/terrain/00_terrain.txt` and `map/terrain.bmp` palette | text; 8-bit | The new region tiles (ash, basalt, moss, loam, ice) need their own palette indices; the map lane assigns them through the map tool. |
| `map/terrain/border_*_0..2.dds` | 18 files in the vanilla sizes (country 256 x 128, 128 x 64, 64 x 32; state and impassable 128 x 64 down; province, sea and sea region 64 x 32 down), same mip chains and alpha layout | Image-generated line art, one sheet per style (gold cord, ink hairline, faint province line, sea line, sea-region line, impassable ridge line); code resizes. |
| `tahoma_60` redefinition and its `.fnt` and sheet | 84 px on a 2048 x 1024 sheet, the glyph set of the fonts lane (Latin with ZIN's diacritics, Cyrillic) | From the fonts lane's pipeline (`docs/plans/interface_r3/fonts_proposal.md`), with the display face. `AnimatedMapText` follows. |
| `gfx/FX/constants.fxh` and `gfx/FX/fow.fxh` (patched copies) | text | By code, as section 1 describes: haze colour, fog-of-war colours, snow and ice colour, overlay strength, country-fill opacity by zoom, map ambient tables. Only named constants change. |
| Second stage: `RiverSurface_*`, `underwater_terrain_*`, `snow_normal_rgb_diffuse_a.dds`, `ice_*`, `fow_noise_*`, `citylights_*`, `Tree_tint.bmp`, `Tree_season.bmp`, `map/seasons.txt` | the vanilla sizes listed in section 1 | Image-generated seamless tiles for river, sea floor, snow, ice and fog noise; tints and Aoaz's seasons by code. |
| `map/ambient_object.txt` | text | By code: sea and wind ambience entities at Aoaz positions (MA-022). |

The image tool has no map-tile family yet (request R7 in `docs/plans/ui_overhaul/mcp_requests.md`); until it does, seamless tiles go through the interface texture family the High Roads used, with seam checks by pixels at build time.

### 5.2 Not covered by files and defines

Tree shapes and town sprawl are vanilla 3D meshes (`gfx/models/mapitems/trees`, the city groups of `map/cities.txt`).
Direction A can tint them to fit, but their shapes change only with new models through the 3D pipeline, which is paused (question 5).

### 5.3 Order of work

1. **By code, no art, immediate effect:** the colour boxes moved onto Aoaz with a first set of look-up tables, the graphics defines, the minimap, and the fog and sparkle map. This alone removes the Earth-shaped artefacts and changes the mood of the whole map.
2. The land colour map and the sea colour maps with the new palette.
3. Border lines and map lettering (with the fonts lane).
4. The 16 ground tiles, their normals, and the new palette indices with the map lane.
5. The patched shader constants (haze, fog of war, snow, fill opacity).
6. The second-stage tiles, tree tints and seasons, ambience.
7. Later, with the 3D pipeline: trees and towns.

Steps 1 and 2 need the geography model and must be rerun after every map write, so they belong in the build, after the map lane's border work (K128) has landed.

### 5.4 Checks

- Format tests for every output: size, pixel format, mip count and alpha layout equal to the vanilla file it replaces.
- The shader patch test: every named constant found in the installed include, the vanilla hash recorded, no other line changed.
- The colour boxes test: every box lies inside the map and over the region it names.
- `hoi4.asset_inspect` and `hoi4.map_inspect` on the staged build; `error.log` free of texture and shader lines.
- A note of the frame rate before and after at far zoom.

### 5.5 Captures for acceptance (Linux run)

The owner accepts only what they see in the real game, each capture beside its concept picture:

1. All of Aoaz at the farthest zoom, by day and by night.
2. The Middle Lands at mid zoom in the political mode, with names and the gold borders.
3. Parim's lake land at near zoom (the concept scene), default and terrain modes.
4. The Ember Lands by day and by night (the lava glow).
5. The Dead Lands and Kusmeel.
6. The Magical Lands and the Lands of the Sun (their own light).
7. A coast with shoals, a great river, and a snow land in winter.
8. The edge of the fog of war.
9. Every map mode once: political, terrain, naval, air, supply, resistance, states, strategic regions, diplomacy, factions.
10. The minimap, and borders at three zoom levels.

## 5C. What building direction C takes

**Status: planned, 14 November 2026.** Nothing is built, generated or written.
**Basis:** K136 (the owner chose direction C, the Woven World, on 14 November 2026) under K130. The reference picture is `docs/assets/map_style/source_png/concept_c_woven_world-v1.png`.
**Read for it:** sections 1, 2, 3C and 5 of this proposal; rows 4 to 10, 19 and 22 of `docs/plans/vanilla_remnants/audit_2026-11-13.md`; `tools/content/data/map_derived.json`; `tools/content/lib/map_raster.mjs`; the headers of the installed game's `map/terrain` files (read 14 November); `gfx/FX/constants.fxh`, `pdxmap.shader`, `standardfuncsgfx.fxh`, `border.shader`, `mapname.shader`, `fow.fxh` and `river.shader`; and `hoi4_wiki/map_modding.md`.
**Already built and style-neutral:** step 1 of direction A delivered the minimap (b9117deeb), the fog and sea-sparkle map (00179c24f) and the colour boxes on Aoaz (1f0651bdf). C keeps them and only retunes their values. The graphics-defines module that `map_derived.json` names (`modules/map_graphics_defines.mjs`, with `GMT_OFFSET`) has not been written yet.

### 5C.1 The tapestry in engine terms

The working principle is that **the stitch lives in the ground tiles and the dye lives in the colour map**.
The terrain shader lays the colour map over each atlas tile with an overlay blend at `COLORMAP_OVERLAY_STRENGTH = 0.75` (`pdxmap.shader` 317, `standardfuncsgfx.fxh` 159).
Tiles that are close to neutral grey therefore take all their colour from the code-made colour map. The 16 tile slots can then be spent on kinds of stitch instead of colour variants, and the dyes follow every map write.
Atlas tiles repeat `TERRAIN_TILE_FREQ = 128` times over the map's height (`constants.fxh` 53, `pdxmap.shader` 241 to 245). One 512-texel tile therefore covers about 20 x 20 map pixels, which is roughly one province (an estimate from 12,144 land provinces on a 5120 x 2560 map).
The shader chooses the atlas mip level itself and clamps it to levels 0 to 6 (`pdxmap.shader` 244).

| Layer | What files, defines and named constants can do | What needs a shader change | What the engine keeps |
| --- | --- | --- | --- |
| Colour map and seasons | A dye palette by kind of land and by region. A small dye shift per province, taken from data, gives field patchwork at province scale. Coast and snow-line tones. The alpha channel carries town glints and the Ember lava seams. | Nothing | Seasons only tint trees (`map/seasons.txt`); winter ground comes from the weather's snow and mud |
| Terrain atlas and normals | 16 stitched tiles. Stitch relief comes from the normals and gold-thread sheen from the normal alpha (specular). `TERRAIN_TILE_FREQ` sets the weave scale. | A second, coarser weave sample, needed only if the engine ignores authored mips (probe P1) | Where two terrains meet, they blend softly over one map pixel (`pdxmap.shader` 262 to 287); there is no stitched seam line. The atlas stays a 4 x 4 grid of 16 tiles. |
| Relief and light | Sun and ambient defines, the ambient tables (named constants), and a flattened `world_normal.bmp` from the map lane | Nothing for flat shading | The ground is a lit 3D mesh. Mountains keep their 3D rise and silhouette under the tilted camera whatever texture they wear; flattening them changes the heightmap (question 2). |
| Water | Woad water colour maps made by code, stitched wave normals (`lean1`, `lean2`), a flat reflection cube, low sparkle in the fog map's alpha, and `WATER_COLOR_LIGHTNESS`, `WATER_TIME_SCALE` and the specular constants | Larger stitched wave motifs: the wave texture repeats 300 to 1000 times across the map, set inline in `SampleWater` (`standardfuncsgfx.fxh` 1226 to 1240). A fully matte surface without reflection and refraction also needs a change. | A transparent 3D surface over a sea floor |
| Rivers | The river strip drawn as a couched woad cord (`RiverSurface_*`) | Stopping the flow animation, which is set inline (`river.shader` 294 to 299) | The ribbon mesh and its width for each river class |
| Trees | Either hidden (an empty `trees.bmp` from the map lane, with forests shown as stitched tree motifs) or tinted (`Tree_tint.bmp`, `Tree_season.bmp`, `seasons.txt`) | Nothing | 3D meshes wherever trees are kept (question 5) |
| Towns, buildings, units | Town sprawl either hidden (the map lane changes `cities.bmp` and `spawn_city`) and replaced by a stitched town tile, or kept | Nothing | The `map/buildings.txt` entities (audit row 8) and unit models stay as 3D figures standing on the cloth until 3D work resumes; counters remain a player setting |
| Borders | All six line kinds as cord and thread strips; `BORDER_WIDTH`, fades and selection colours by define | A glint that moves on the cord: `border.shader` (127 to 146) draws the strip's own colour with only shadow, fog and night applied, and has no specular | The line geometry and how its width changes with zoom |
| Country fill and map modes | Country colours; the saturation, brightness and gradient-border thickness defines; the `GB_OPACITY_*` and `GB_CAM_*` constants; `MAP_MODE_TERRAIN_TRANSPARENCY` | A fill that keeps the weave visible under the dye. Today the fill is a straight mix over the ground (`gradient_border_apply`); vanilla keeps an overlay version commented out at `standardfuncsgfx.fxh` 921. | Map-mode colours come from the engine and from scripted modes. The fill is drawn up to 80 percent unlit (`BORDER_LIGHT_REMOVAL_FACTOR`, `pdxmap.shader` 378). |
| Map lettering | The glyph sheet's own colours are drawn unchanged (`mapname.shader` 77), so embroidered capitals are simply a sheet the fonts lane makes | Removing the fixed 35 percent dimming of names at night (`mapname.shader` 79) | Where names sit and how they curve. **A stitched banner behind each realm name cannot be built:** the engine draws names as bare glyphs with no backing sprite. |
| Fog of war | An unbleached veil: `BRIGHT_FOW_COLOR`, `DARK_FOW_COLOR`, transparency and noise speed (`fow.fxh` 11 to 21), gauze noise tiles (their `a` and `g` channels are read at `fow.fxh` 47 to 59), and the code-made tint map | Nothing | The rules for what the fog covers |
| Day and night | Night look-up tables and volumes, the night ambient tables, a city-lights tile of gold knots, a lower `CITY_LIGHTS_INTENSITY`, and `GMT_OFFSET` for a 5120-wide map | The blue-grey night colour is a literal inside `DayNightWithBlend` (`standardfuncsgfx.fxh`, near line 376). A night look-up table may warm it on screen; how the engine blends day and night tables is not documented here. | The moving day-night band. Whether any setting turns night off is not documented. |
| Snow, mud, ice, weather | Undyed-wool snow, felted mud and pale ice tiles; `SNOW_COLOR` and `ICE_COLOR`. Height-based snow already caps the ridges, so the concept's white crests come free. | Nothing | Weather particles (audit row 23) |
| Post-effects and haze | Look-up tables for each volume (the code exists), bloom values, and `FOG_COLOR` and `FOG_MAX` (warm, or none) | Nothing | Tone mapping and the bloom model |

In short, most of concept C can be reached with files, defines and named constants: the dyes, the stitched ground at near and mid zoom, the cord borders, the veil, the snow caps and the grade.
Four things need small shader patches: keeping the weave under country colours, larger wave motifs, a still river, and an exact candle-lit night.
Three things stay the engine's whatever is done: the 3D relief, the 3D figures, and names without banners.

### 5C.2 Files to make

The size and format column comes from the installed file headers, read on 14 November.

| File or family | Vanilla size and format | How it is made | Pictures | Accepted when |
| --- | --- | --- | --- | --- |
| `map/terrain/atlas0..2.dds` | 2048² DXT5 with 10 mips; 1024² and 512² DXT5 with no mips in the file | Generated stitched tiles. Code crops each one to a whole number of weave periods, resizes it to 512, builds mips for each tile separately, packs the 4 x 4 grid and compresses it. | 16 (1 in T0) | Headers match vanilla; the seam and phase checks of 5C.3 pass |
| `atlas_normal0..2.dds` | Same as the atlas | Derived by code from each tile: height from luminance, and specular in the alpha only where there is gold thread | 0 | Headers match; no sheen outside gold thread |
| `common/terrain/00_terrain.txt` and the `terrain.bmp` palette | Text; 8-bit bitmap | The map lane, through the map tool | 0 | Every palette index in use points at a C tile |
| `colormap_rgb_cityemissivemask_a.dds` | ZIN's file: 2560 x 1280 uncompressed 32-bit, one mip | By code from the geography, with C's dyes and a dye shift per province; the alpha carries town glints and lava seams. The map tool writes this file today (MA-026), so the lead must choose one owner. | 0 | Every land dye has relative luminance between 0.04 and 0.6; each region is dyed as named |
| `colormap_water_0..2.dds` | ZIN's files: 2560 x 1280, 1280 x 640 and 640 x 320 (DXT5 in vanilla) | By code: a woad depth ramp, a shoal band, and a dye for each named sea (Kusmeel, the Ember coast, the Sea of Gods) | 0 (1 wave tile if question 6 is answered yes) | As in direction A |
| `border_country`, `_state`, `_province`, `_sea`, `_sea_region`, `_impassable`, each `_0..2` | 18 files. Country: 256 x 128 uncompressed 32-bit, 9 mips. State: 128 x 64 DXT5, 8 mips. Province and sea region: 64 x 32 DXT5, 7 mips. Sea: 64 x 32 uncompressed, 7 mips. Impassable: 128 x 64 uncompressed, 8 mips. Levels 1 and 2 are half and quarter size, uncompressed, and have no mips except for impassable. | Generated strips: a couched gold cord with a dark couching edge (country), a madder thread (state), a fine running stitch (province), a woad thread (sea), a faint thread (sea region), and a raised braid for impassable lines (the crests of K99 and K122). Code crops to whole repeats along the line, then resizes. | 6 | Each file matches its own vanilla header; the seam along the line passes; the alpha across the line has vanilla's profile; the contrast rule of 5C.4 holds |
| `RiverSurface_diffuse_0..2`, `_normal_0..2`, `_masks` | 512 x 64 DXT5 with 10 mips, then 256 x 32 and 128 x 16. Normals: 1024 x 128 DXT5 with 11 mips, then down. Masks: 128 x 16 DXT5 with 8 mips. | A generated couched woad cord strip; normals and masks by code | 1 | The seam along the river passes; a capture of a great river |
| `snow_normal_rgb_diffuse_a`, `mud_*_0..2`, `ice_diffuse`, `ice_noise_0..2` | 512² DXT5 with 10 mips. Mud: 1024² DXT5 with 11 mips, then down. Ice noise: 512² DXT1 with 10 mips, then down. | Generated undyed wool, felted wet wool and pale woad ice; normals and noise by code | 3 | Seams pass; a winter capture |
| `citylights_rgb_snowmask_a_0..2` | 512² DXT5 with 10 mips, then 256² and 128² | A generated tile of gold knots in RGB; the snow noise in the alpha comes from the felt tile | 1 | At night the towns glint rather than glow electrically |
| `fow_noise_0..2` | 1024² DXT5 with 11 mips, then 512² and 256² | A generated gauze veil; code fills its `a` and `g` channels | 1 | A capture of the fog's edge |
| `lean1.dds`, `lean2.dds`, `underwater_terrain_0..2` | 512² uncompressed with 10 mips; 512² DXT1 with 10 mips, then down | A generated stitched-wave height tile, converted by code into the LEAN channels once `SampleLEAN` (`standardfuncsgfx.fxh` 1179) has been read; a generated dark woad sea floor | 2 | A sea capture shows matte woad with a stitched ripple |
| `reflection.dds`, `strait.dds` | A 256² cube, uncompressed, 9 mips; 64² DXT5, 7 mips | The cube by code as a flat, dim, warm tint (no picture); the strait as a generated knotted-cord tile | 1 | A capture of a strait |
| Tree and town files | `Tree_tint.bmp` 16 x 16 and `Tree_season.bmp` 8 x 16, both 24-bit; `trees.bmp` and the town sprawl are owned by the map lane | Values by code if trees are kept; an empty `trees.bmp` and no sprawl if they are not (question 5) | 0 | Probe P3 is clean |
| `gfx/posteffect_volumes.txt` and `gfx/world/zin_*.tga` | 1024 x 32 24-bit | By code (the module exists), with C's curves for day, mid zoom, far zoom, candle night, winter and each region's light | 0 | The neutral table reproduces the input; the required blocks are present |
| `zin_graphics_defines.lua` additions | Lua | By code from `map_style.json` | 0 | Covered by A's tests |
| Patched copies of `gfx/FX/constants.fxh` and `fow.fxh` | Text | A's named-constant patcher with C's list: `COLORMAP_OVERLAY_STRENGTH`, `TERRAIN_TILE_FREQ`, `SNOW_COLOR`, `ICE_COLOR`, `WATER_COLOR_LIGHTNESS`, `WATER_TIME_SCALE`, the specular widths, `FOG_COLOR`, `FOG_MAX`, the fog-of-war colours and speeds, `GB_OPACITY_*`, `GB_CAM_*`, `BORDER_NIGHT_DESATURATION_MAX`, `CITY_LIGHTS_INTENSITY` and the ambient tables | 0 | A's patch test (5.4) passes |
| Function patches (T6, only with the owner's agreement): `standardfuncsgfx.fxh` (fill as overlay, night colour), `pdxmap.shader` (a second weave scale), `river.shader`, `border.shader` | Text | Patched copies made by code: exact-line replacements against the hashed installed file, failing on any mismatch | 0 | Before-and-after captures |
| The `tahoma_60` sheet and its `.fnt` | 2048 x 1024 uncompressed 32-bit, 4 mips | Made by the fonts lane, either as Cormorant capitals (K136) drawn as ivory or gold thread with a dark couched outline, or as its generated alphabet sheet (`fonts_proposal.md`, "A generated title lettering"), sliced into cells | 0, or about 4 sheets | Every glyph used in a realm name is present; names are readable at the name cut-off |
| `gfx/maparrows` (83 of 89 files are vanilla, audit row 22) and the capital marker | Each file's own header | Generated appliqué arrows and patterns, in a few families | About 4 | Headers match; arrows read on both linen and woad |
| `gfx/minimap/minimap.dds` and `fow_rgb_waterspec_a.dds` | Already built | Rerun from the new colour maps; the fog tint is retuned to a linen grey | 0 | |
| `map/seasons.txt`, `common/weather.txt`, `common/region_colors.txt` (audit row 19) and `map/ambient_object.txt` | Text | By code from Aoaz's lands, as in direction A | 0 | |

**C's 16 kinds of stitch** are A's 16 grounds translated into needlework:
- plain linen ground; meadow (a millefleur-like seed stitch); field strips (laid work); heath and hill;
- forest (verdure tree motifs); dense forest and jungle; marsh (reed stitch); steppe (long straight stitch);
- sand (dune lines in stem stitch); rock (walnut chevron peaks); high rock with wool crests; town (stitched roofs and walls);
- ice; black wool for the dead north; madder basalt with couched gold lava thread; and moss and loam with a glint thread for the Magical Lands.

The final list is fixed with the map lane after it re-reads the palette indices actually in use. The two documents disagree: section 2 says six tiles are used, and audit row 4 says eleven indices.

**Picture count and route.** About 35 generations at one accepted picture each, plus up to 5 more depending on the owner's answers, before any retries.
- **Tool.** `hoi4_imagegen` with `chatgpt_login` on gpt-6-luna, in the image lane's turn. The tool's family list has no `map_tile` family yet (checked 14 November; R7 is still open), so pictures go through `gui_texture` with seam checks by pixels until one exists.
- **Records.** Every generation goes into `art/source/provenance.jsonl`, and nothing is taken from other mods.
- **Style anchors.** Concept C and the Banner Hall sheets (design system section 1.2).
- **Prompt vocabulary.** The craft terms below come from general knowledge; no source was opened in this pass:
  - laid-and-couched wool on linen with stem-stitch outlines, as in the Bayeux embroidery;
  - the medieval dyes woad, weld and madder, with green from woad dyed over weld;
  - gold thread couched onto the surface;
  - raised work (stumpwork) for padded relief;
  - verdure and millefleur tapestry grounds for forest and meadow.

### 5C.3 The seam problem

**Tiles that repeat in both directions:** the 16 atlas tiles and their normals; the snow, mud, ice and ice-noise tiles; city lights; fog noise; and the wave and sea-floor tiles.
**Strips that repeat in one direction:** the six border kinds, the river surface and the arrow patterns. The border strip repeats along its width, sampled at `uv.y * BORDER_TILE` (`border.shader` 127).
**Not tiles:** the land and water colour maps, the fog map and the minimap. They are map-sized and made by code. They only need to match at the left and right edges if Aoaz wraps east to west, which this plan did not check.

The checks run in this order:
1. **Crop to whole weave periods.** Code measures each raw picture's weave period by autocorrelation and crops a whole number of periods before resizing, so threads continue across the edge. This is cropping and resizing only.
2. **Edge seam.** Use the High Roads measure (`docs/plans/high_roads/plan.md` section 2): compare the last column with the first, minus the usual difference between neighbouring columns. The limit is 10 of 255 at source size and 12 at final size. For tiles, the same check runs on the last and first rows.
3. **Phase across tiles.** Every atlas tile is sampled at the same coordinates, and the shader blends tiles where terrains meet. Weaves that are out of step would show a doubled weave (moire) there. So all tiles share one thread count, and each crop offset is chosen so its weave lines up with tile 0 within one texel (cross-correlation at the weave period).
4. **No wallpaper effect.** A tile covers about one province, so any motif larger than a quarter tile repeats as a visible grid. With the tile's luminance blurred to 1/16 size, the variation must stay within 4 of 255 (a starting value). A 4 x 4 mosaic is also reviewed at native size and at mid-zoom size.
5. **Mips per tile.** Each tile's mip chain is built on its own and only then packed, so no mip level bleeds colour from a neighbouring tile.
6. **In game.** A wide stretch of one terrain shows no grid at near or mid zoom. The test areas are the steppe of the Lands of the Sun and the linen plains of the Middle Lands.

### 5C.4 Readability

- **Contrast of the cord.** Relative luminance is computed on the unlit dyes:
  - Plain gold `#B28339` is about 0.26. Against linen `#CEBCA6` (0.52) that is 1.8:1, and against weld `#5C6B3A` (0.13) it is 1.7:1, so a plain gold cord disappears on the light lands.
  - The country cord is therefore two-tone: a core with luminance of at least 0.70 (the highlight `#FAEC98` is 0.83) and a couching edge of at most 0.03.
  - With that pair, every ground dye reaches 3:1 against either the core or the edge; the two ranges meet near a ground luminance of 0.2.
  - The captures are measured again, because light, grade and fog all shift the colours.
- **Selection.** `BORDER_COLOR_SELECTION_*` uses a hue that no cord uses (neither gold nor madder), checked on linen and on woad.
- **Weave by zoom.** "Spread" here means the standard deviation of the ground's luminance on a 0 to 1 scale. All values are starting points, tuned in captures.
  - Near zoom (camera below about 250): stitches 4 to 12 screen pixels, spread at most 0.10.
  - Mid zoom (up to the "Base Medium" volume at 900): the weave reads as texture, spread at most 0.05.
  - Far zoom ("Base Highest"): no shimmer; the dyes, cords and names carry the map. Question 1 decides whether a coarse weave stays at far zoom.
- **Map modes.** In the political mode, the dyed panels show the weave at no more than half its near-zoom spread. In data modes (supply, air, resistance, intelligence, factions) the mode colours win: `MAP_MODE_TERRAIN_TRANSPARENCY` and its naval counterpart keep the ground's spread at 0.03 or less.
- **Dyes.** Land dyes stay between luminance 0.04 and 0.6, because outside that band the overlay flattens the stitch. The dead north's black wool and the woad sea sit at the bottom of the band, and their stitches come from the normals.
- **Names.** Glyphs keep a dark outline of at least 2 pixels on the 84-pixel sheet, and a gold fill never sits on linen without it. Names are also checked at night, when the engine dims them by 35 percent.
- **Units.** Wherever counters appear, the ground is already within its mid-zoom spread, and no ground dye matches the counters' green at the same luminance.

### 5C.5 Order of work

Each tranche ends with a capture set from the isolated Linux run under the shared WSL lock. The owner sees each capture beside concept C, using A's capture list (5.5).
Probes and trial art run from a private test overlay, never from the mod tree.

1. **T0, a first look at the weave (the least work).**
   - **Build:** one generated neutral weave tile in every atlas slot with its derived normal, and a first C dye map made by code in the overlay only. The current colour map stays in the mod.
   - **Grade and constants:** a first tapestry grade on the three height volumes; `COLORMAP_OVERLAY_STRENGTH` at 0.75 and 0.9 and `TERRAIN_TILE_FREQ` at 128 and 64, applied by A's constant patcher, which is built here.
   - **Probes:**
     - P1: does the engine use authored atlas mips, or replace them at load? Each level is marked differently to tell.
     - P2: are the `_1` and `_2` files zoom levels or a texture-quality setting? The wiki allows either; vanilla ships `_1` and `_2` without mips, which suggests a setting.
     - P3: do an empty `trees.bmp` and removing the town sprawl cause errors or side effects?
     - P4: does a bright gold strip bloom, giving a cheap glint?
   - **Owner sees:** the concept scene (Parim's lake land) at near, mid and far zoom in both weave scales, and answers question 1.
2. **T1, the cloth.**
   - **Build:** the 16 stitch tiles and their normals, the palette indices with the map lane, the full dye colour map with its per-province shifts, and the first full constants patch.
   - **Owner sees:** A's captures 3 to 7.
3. **T2, cord, thread and lettering.**
   - **Build:** the 18 border files, the selection and width defines, the river cord, and the map face with the fonts lane.
   - **Owner sees:** captures 2 and 10, plus names at three zooms and at night.
4. **T3, water and veil.**
   - **Build:** the woad water maps, the wave and sea-floor tiles, the flat reflection, the water constants according to question 3, the gauze fog of war and its colours, the haze, and ice.
   - **Owner sees:** captures 5, 7 and 8.
5. **T4, light, night and seasons.**
   - **Build:** the lighting defines and ambient tables; relief according to question 2 (the map lane); night tables and gold-knot lights; snow and mud; seasons, weather and region colours; and trees and towns according to question 5.
   - **Owner sees:** captures 1, 4 and 6, and capture 7 in winter.
6. **T5, map modes and arrows.**
   - **Build:** mode transparency, the country-colour defines, panel opacity and the arrow families. The minimap and fog map are rerun.
   - **Owner sees:** capture 9.
7. **T6, shader function patches.**
   - **Build:** only where the captures from T1 to T5 show a need and the owner agrees: the fill as overlay, the exact night colour, a second weave scale (if P1 fails), a still river, and a glint on the cord.
   - **Owner sees:** before-and-after pairs.
8. **Later:** trees, towns and buildings as new models, once the paused 3D pipeline resumes.

### 5C.6 Risks and questions for the owner

**Risks:**
- Until question 2 is settled in a capture, the cloth and the 3D relief may disagree: a lit mountain wearing cloth.
- Moire can appear where terrains meet and between mip levels (5C.3).
- Names and borders may be hard to read on a busy ground (5C.4).
- A game update can silently outdate the patched shader copies; the hash check stops the build but does not repair it.
- About 35 generations have to share the image turn with other lanes.
- The empty `trees.bmp` and the removal of town sprawl have not been probed yet.

The banners behind realm names cannot be built (5C.1). That is reported here, not asked.

1. **How strong is the weave?**
   - (a) Bold up close and fading by mid zoom, the way the Banner Hall windows show their weave only at close view. **Recommended.**
   - (b) A coarse weave at every zoom, using authored mips if probe P1 allows it. Busier, and needs more tiles.
   - (c) Only a faint cloth grain.
2. **What happens to the mountains?**
   - (a) Keep the 3D relief and stitch it, like raised needlework. **Recommended:** the K122 mountain rings and crest borders stay readable, with no map work.
   - (b) Halve the relief so the land reads as a padded quilt. Needs the map lane, and the snow line and coasts must be rechecked.
   - (c) Nearly flat cloth, with mountains shown only by stitches. The ridges stop reading as ridges.
3. **What does the water do?**
   - (a) Matte woad that moves slowly, like cloth in a draught. **Recommended.**
   - (b) Still cloth: the waves stop, and stopping the rivers too needs a shader patch.
   - (c) Live water in woad colours.
4. **What does night look like?**
   - (a) The hall dims by candlelight: a warm dark grade, with gold cords and town knots glinting and lava glowing in the Ember Lands. **Recommended.** The exact amber needs one shader patch in T6.
   - (b) Keep the engine's blue night, in C's colours.
   - (c) Always day. Probably needs a shader patch, and is not yet confirmed possible.
5. **Trees and towns?** Buildings and units stay 3D in every case.
   - (a) Remove the 3D trees and town sprawl, and show forests and towns as stitches. **Recommended:** it fits the cloth and removes two vanilla remnants now.
   - (b) Keep them, tinted, until new models exist.
   - (c) Reopen 3D work now for wool-like models.
6. **May code repeat a generated seamless texture inside shapes taken from the map?** This means only repeating, masking by map data and tinting, with each output recorded. Examples are stitched waves in the sea colour, thread inside the letters, and field strips in the dye map.
   - (a) Yes, for map textures only. **Recommended:** the motifs then follow every border change.
   - (b) No: only the engine repeats tiles, and large motifs are left out.
   - (c) Generate whole regional panels and slice them, repainting whenever coasts or borders move.

### 5C.7 What direction A's section 5 already covers

These carry over unchanged and are not planned twice:
- One style file, `tools/content/data/map_style.json`, with builder modules writing through the shared atomic rewrite engine (A, section 5 introduction).
- The colour boxes, the look-up tables made by curve, the minimap and the fog map (A 5.1, built in step 1); C only retunes their values.
- The graphics-defines module and `GMT_OFFSET` for a 5120-wide map (A 5.1; not written yet).
- The named-constant patcher for `constants.fxh` and `fow.fxh`, which records the vanilla hash (section 1 and A 5.1); C only lengthens its list.
- New palette indices assigned through the map lane and rerun after every map write (A 5.1 and 5.3).
- Sea and wind ambience in `map/ambient_object.txt` (A 5.1).
- The `tahoma_60` redefinition through the fonts lane's pipeline (A 5.1).
- The interim tile route through `gui_texture`, with seam checks by pixels, until R7 is built (A 5.1).
- The checks in 5.4 (format tests, the patch test, the boxes test, `hoi4.asset_inspect` and `hoi4.map_inspect`, an `error.log` free of texture and shader lines, and a frame-rate note) and the capture list in 5.5, with concept C as the reference picture.
- Trees and towns as new models with the 3D pipeline (A 5.2, step 7).

**Lead's note (14 November 2026):** the owner chose direction C on 14 November 2026 (K136), so this section replaces section 5 as the build plan; section 5 stays as the record of direction A and of what carries over (5C.7). The section was written by the plan-only improvement-loop agent and is accepted by the lead as the plan; nothing in it is built. The six questions of 5C.6 go to the owner before T1; T0 (one weave tile in every slot, tried from a private overlay on the Linux copy) may start without them, because its purpose is to let the owner answer question 1 from a capture. Open points the lead settles with the map lane before T1: which of the builder or the map tool owns the land and water colour maps, and how many terrain palette indices are in use (section 2 says six tiles, the remnant audit says eleven indices). The stitched banner behind each realm name in the concept picture cannot be built, because the engine draws map names as bare glyphs; the owner is told so.

## 6. Questions for the owner

1. **Which direction?**
   - A, The Long Light (recommended).
   - B, The Illuminated Chart.
   - C, The Woven World.
   - A, with B's chart look at the farthest zoom only.
2. **How is the land's colour map painted?**
   - By code from the geography with the new palette (recommended: it follows every map change by itself).
   - As image-generated paintings of each region, sliced and fitted (richer, but repainted whenever borders or coasts move).
3. **Night on the map?**
   - Keep day and night, with the lava glow and the lights (recommended).
   - Always day.
4. **How strong are the country colours?**
   - A thin wash that lets the painted land show (recommended for A).
   - Strong flat colours, as in vanilla.
5. **Trees and towns are still vanilla shapes. When do they change?**
   - Tint them now, new models when 3D work resumes (recommended).
   - Reopen 3D work for trees and towns now.

## Limits of this proposal

- No picture was generated and no file outside this folder was written.
- The colour values are starting points; the final palette is tuned in captures.
- `SUN_DIFFUSE_COLOR` and the ambient defines are three numbers that read as hue, saturation and value; that reading must be confirmed in a capture before tuning.
- Whether each sprite in `gfx/mapitems` is ZIN's own art was not checked.
- The map lettering depends on the fonts lane's typeface, which the owner has not chosen yet.

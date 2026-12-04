# The edge of the known world: map frame, title and wrap band (field, 21 November 2026)

**Status:** concept pictures and engine notes only; nothing is built and nothing in the mod uses them.
**Basis:** K219 (the owner: "you didn't add art for the top and bottom edges of the map. Like ZIN or something there"), K217 (the map does not end in a cut), K201 (Tolkien-like inked map mixed with realistic terrain; the map lane's chosen direction C, the bright storybook map), the kit (`docs/plans/interface_r3/kit.md`), K202, K204 and K205 (neutral ornament, majestic, no added symbols, concepts read critically and never the source of truth), and the lead's addition of the same evening: the east-west wrap band belongs in the same idea.
**Wrap research:** `docs/plans/map_edge/wrap_research.md`.

## 1. What the base game's frame is

All figures were read from the installed game (1.19.5.0) by parsing the files; nothing was taken from memory.

### Entities and placement

- `gfx/entities/mapitems.asset` defines three entities: `frame_border_entity`, `frame_border_bottom_entity` and `frame_border_logo_entity`.
- `gfx/entities/mapitems.gfx` gives their meshes, each with `scale = 1.0` and `cull_distance = 99999.0`:
  - `frame_border_mesh` is `gfx/models/border_mesh.mesh`;
  - `frame_border_bottom_mesh` is `gfx/models/border_bottom_mesh.mesh`;
  - `frame_border_logo_mesh` is `gfx/models/hoi4_logo.mesh`.
- The base game's `map/ambient_object.txt` (lines 146–190) places one object of each, all `always_visible = yes`, `use_animation = no`:

| Object | Scale | Position (x, y, z) |
| --- | --- | --- |
| `frame_border_entity_top` | 100 | 0, 0, 2190 |
| `frame_border_bottom_entity_bottom` | 100 | 0, 0, -140 |
| `frame_border_logo_entity_top` | 300 | 3000, -1, 2130 |

### The meshes (bounds read from the files)

| Mesh | Vertices | x | y (height) | z (depth) | UV |
| --- | --- | --- | --- | --- | --- |
| `border_mesh.mesh` | 4 994 | 0 to 56.32 | -0.32 to 0.15 | -1.39 to 0.70 | u -1 to 3, v 0 to 1 |
| `border_bottom_mesh.mesh` | 4 994 | 0 to 56.32 | -0.24 to 0.22 | -0.70 to 1.40 | u -1 to 3, v 0 to 1 |
| `hoi4_logo.mesh` | 6 570 | -3.05 to 3.79 | 0.08 to 0.11 | -0.19 to 0.19 | u 0 to 1, v 0.02 to 0.73 |

- At scale 100 a border mesh is 5 632 units long, exactly the base map's width, and about 210 units deep.
  - The top one, placed at z 2190, covers z 2051 to 2260: it starts three units past the base map's north edge (2048).
  - The bottom one, at z -140, covers z -210 to 0.
- The border's texture repeats every 3.0 mesh units along its length (300 units of the base map at scale 100), not four times along the whole band.
  - Measured from the mesh's own triangles: the band is cut into panels about 8.6 mesh units long, and across each panel u runs from -0.86 to 2.0, one texture width per 3.0 units (the texture wraps).
  - The face takes v 0.085 to 0.736 over the full depth, 1.9 mesh units (190 at scale 100), with the map side at v 0.736.
  - So an unstretched picture on the face must be 3.0 : 1.9, about 1.58 : 1.
  - An earlier version of this file read "u from -1 to 3" as four repeats along the band and gave 1 280 units a repeat at scale 90.91; that was wrong (corrected 22 November 2026).
- The border texture is an atlas, not one picture of the band:
  - a broad panel region (about v 0.09 to 0.75) for the band's face;
  - a rail strip with bolt bosses (about v 0.75 to 0.86) for the raised lip at the map side;
  - a lower plate (about v 0.86 to 1.0) for the outer step;
  - a small disc and strip at the top for the bolts.
- **The logo mesh is the words themselves.**
  - Drawn from above, its triangles spell "HEARTS of IRON IV" in slab letters, 2 052 units long and 114 deep at scale 300.
  - Its texture maps those letters (two lines in the texture, one line on the mesh).
  - So a new texture on `hoi4_logo.mesh` can never read "ZIN": the letter shapes are geometry.

### The textures

| File | Size | Format | Role |
| --- | --- | --- | --- |
| `gfx/models/map_border_d.dds` | 1024 x 1024 | DXT1, 11 mips | border colour (alpha all opaque) |
| `gfx/models/map_border_n.dds` | 1024 x 1024 | DXT5, 11 mips | border normal |
| `gfx/models/map_border_s.dds` | 1024 x 1024 | DXT5, 11 mips | border specular (alpha is glossiness) |
| `gfx/models/map_hoi4_logo_diffuse.dds` | 1024 x 512 | DXT1, 11 mips | logo colour |
| `gfx/models/map_hoi4_logo_normal.dds` | 1024 x 512 | DXT5, 11 mips | logo normal |
| `gfx/models/map_hoi4_logo_specular.dds` | 1024 x 512 | DXT5, 11 mips | logo specular |

- All three meshes use the shader effect `PdxMeshBorder` (`gfx/FX/pdxmesh.shader`, lines 596 and 927).
- That effect is compiled with `ALPHA_TEST`, and its pixel shader starts with `clip(vDiffuse.a - 1.0)`.
  - So any texel whose diffuse alpha is below full is cut away.
  - A new border texture can therefore give the band an irregular, carved or torn outer edge, or holes, by alpha alone, with no new mesh.
  - That needs a diffuse with alpha (DXT5 or uncompressed), not DXT1.
- The shader lights the band with the normal map (`UnpackRRxGNormal`) and the specular alpha as glossiness, so a carved look comes from the normal map, not from painted shading alone.

### The camera

- `NGraphics.CAMERA_OUTSIDE_MAP_DISTANCE_TOP` and `_BOTTOM` are 200.0 (`common/defines/00_graphics.lua`, lines 1184–1185).
- ZIN does not override them (no match in `common/defines/`).
- 200 units is just less than the border's depth, so at the camera's limit the band fills the view past the edge, as in the base game.
- There is no left or right counterpart (see the wrap research).

### What ZIN has today

- `map/ambient_object.txt` holds only the line "# No ambient objects: the base-game map frame does not fit this map."
- So nothing is drawn past the north and south edges.
- The grey under the south edge in the captures, and the bright cloud-like space past Umbravel's north edge in d53, are the empty space beyond the map, not the base game's frame.
- K219's sentence that the base game's frame shows does not hold for today's files.
- No script in this repository writes that line: a search of the repository's sources found it nowhere, so it comes from the map generator's output.

## 2. What ZIN may replace and what it must keep

- **May replace, at the same paths, with the base meshes kept:** the three border textures (`map_border_d`, `_n`, `_s`).
  - A new `map_border_d.dds` must follow the atlas layout of section 1 (face, lip, outer step, bolt disc).
  - Its face region repeats every 3.0 mesh units, so one design repeat is 1.58 : 1 (section 1).
- **Must write:** the placement in `map/ambient_object.txt`, for ZIN's 5 120 x 2 560 map.
  - The mesh scale is one number, so length and depth scale together.
  - At scale 100 the mesh is 5 632 long, 512 units longer than ZIN's map.
  - At scale 90.91 (5 120 / 56.32) it fits the map's width exactly and is about 190 deep, still less than the camera's 200.
  - At that scale one texture repeat is about 273 units.
  - Top: position 0, 0, about 2 687 (the mesh's inner side at the map's north edge, 2 560).
  - Bottom: position 0, 0, about -64 (its inner side at 0).
  - Which of the two (exact fit, or 100 with overhang) behaves better at the wrap line must be seen in the game: the frame is one object and is not itself wrapped.
  - Two objects per edge, the second farther out, would double the band's depth if 190 units prove too shallow; that too is a placement, not a new mesh.
- **Cannot keep, if the title is to read ZIN:** `hoi4_logo.mesh`.
  - Option T1: ZIN ships its own title mesh, one flat quad (or a few) with a ZIN title texture whose outline is cut by alpha, at the same path or a new entity.
    - That needs a `.mesh` export (the 3D pipeline's `io_pdx_mesh`); it is a trivial mesh, but it is a new mesh.
  - Option T2: no title object; the title is painted into the border texture's face.
    - It then repeats with the face, every 273 units, many times in every view.
  - Option T3: leave the logo object out entirely (no title).
- The designs below mark which title option each needs.

## 3. The east-west wrap band, as built by candidate E

From the map-relief lane's handover (21 November 2026), the band of `docs/plans/map_relief/scripts/edge_band.py` (commit 6d34119ff; list `docs/plans/map_relief/edge_band_list_E.json`):

- 48 px of map on each side of the line (96 across): constant over the outer 24 px, fading by smoothstep into the relief from 24 to 48 px.
- Flat at height 101 (sea 95); the first and last columns are equal.
- Plains texture (terrain index 0) over the outer half; colour map fading to RGB 176 166 138, alpha 0; no trees and no rivers.
- The closed land is today's 31–43 px of 117 impassable enclave states, made unowned; sea within 48 px stays sea, and the line itself is land on every row; 11 victory-point provinces are kept out of the fade.
- In the game it shows no ridge and no seam, but at far and mid zoom it reads as a pale cyan straight stripe the full height of the map (the parchment colour under the unowned-land tint), and at the floor zoom as pale blue-grey ground with province borders (`docs/plans/map_relief/game_look_E.jpg`, d51, d61, d62, d63).
- That stripe is what the wrap designs answer.
- What the wrap band is built from: the map's own ground (colour map, terrain atlas, heightmap and normals), not a mesh.
  - A design for it is a recipe for those files over a strip a few dozen map pixels wide on each side, plus the province tint the engine lays over unowned land, which a picture cannot change.
  - A mesh could in principle be laid over the line (the border mesh rotated a quarter turn and placed along x 0), but it would cover the wrap line's own land and every unit on it; this field does not propose it.

## 4. How big the frame is on screen

- Fitted against the far-zoom capture d1 (`docs/plans/zin-lead/captures/8781ec09c/d1.png`), the map shows at about 0.36 screen pixels per map unit.
- The map's south edge is at screen y 841 there, and the camera shows 58 px past it.
- So a band 190 units deep (scale 90.91) is about 68 px on screen, and the camera's limit of 200 units is about 72 px: at far zoom the frame is a thin strip, never the broad band the concepts paint.
- One texture repeat of the base mesh (273 units at scale 90.91) is about 98 px, so a title painted into its face (T2) would show many times across the screen.
- `map_frame_game_scale.jpg` lays the three best frame bands into d1 at that true size (squashed from the concept's 210 px to 68 px), with a 3x enlargement beneath each.
  - The squash flattens the ornament about three times; the built band keeps the picture's own proportion (section 8), so the carving keeps its depth.
  - It is a picture laid into a capture, not the game: the engine's lighting, normal map and the camera's tilt are not in it.

## 5. The field

All pictures were made through `hoi4_imagegen` (provider `chatgpt_login`, model `gpt-6-luna`), from the briefs in `designs.json`; each was checked at full size.
On every frame concept the map above y 690 was replaced by the true capture, so only the band is the model's.
Concept pictures are read critically and are never the source of truth (K202): any lettering, island, coast or interface the model drew outside its zone is its own invention and is dropped.

### Frame and title (north and south edges)

| n | Design | Title | Option | Fault |
| --- | --- | --- | --- | --- |
| 1 | walnut cornice: a woad face with a small inked landscape, ZIN on a carved walnut plate | ZIN | T1 or T2 | none |
| 2 | vellum margin: pale vellum with acanthus vines in a gilt walnut frame | ZIN | T2 | corners drawn at the screen ends |
| 3 | chart neatline: a woad and vellum chequered chart rule over a vellum frieze of gilt acanthus | ZIN | T1 or T2 | none |
| 4 | unknown lands: a painted landscape fading into the unknown | ZIN | T2 | corners drawn; painted as a framed panel |
| 5 | woad embroidery | ZIN | T2 | none |
| 6 | vellum scroll cartouche | ZIN | T1 | none |
| 7 | stone and bronze | ZIN | T2 | mild panel ends, kept |
| 8 | cloud sea | ZIN | T1 | corners drawn |
| 9 | gilt frieze: a deep woad frieze of carved gilt acanthus, ZIN on a walnut plate | ZIN | T1 or T2 | none |
| 10 | ink sea margin | ZIN | T2 | corners drawn |
| 11 | picture frame plate | ZIN | T1 | ends drawn |
| 12 | torn vellum table | ZIN | T2 | mild strip ends, kept |
| 13 | brass rule | ZIN | T2 | corners drawn |
| 16 | walnut, vellum and coordinates | Aoaz | T2 | corners drawn |
| 17 | woad and gilt | Aoaz | T2 | corners drawn |
| 18 | ZIN over Aoaz | ZIN, Aoaz | T1 | corners drawn |

- "Corners drawn" means the model closed the band at the screen's ends.
  - The real band has no ends (the texture repeats along the whole edge), so a texture made from these designs would take only their face, rail and title, and the fault does not reach the game.
  - Redraws without ends were prepared but not drawn, to save the account's weekly use (the lead's pacing note of 21 November).
- Designs 14 (rope twist in woad) and 15 (rim mountains, Aoaz) were not drawn: the image route was busy, and the field already had 16 frames.
- Best three, by the full-size check: 1, 3 and 9 (`map_frame_game_scale.jpg`).

### The east-west wrap band

Each repaints only the zone over candidate E's stripe (d63; about x 700–880 of the picture) as the edge of the known world, never black and never a strip.

| n | Design | Verdict |
| --- | --- | --- |
| 20 | a sea of fog drifting over the line | soft, but still reads as a column from top to bottom |
| 21 | unmapped vellum | fails: a pale strip, the same fault as today |
| 22 | a wall of cloud | fails: a white column; the model also removed the interface |
| 24 | the outer sea's waves | the sea's own colour, a band of white-capped waves; still a column; the map was redrawn |
| 25 | mist among isles | best: thin mist threads over the sea with no edge on either side; the map was redrawn |

- Not drawn, to save use: 23 (luminous haze), 26 (survey grid), 27 (frost haze).
- What the pictures teach: any treatment the full height of the map reads as a column unless it keeps the sea's own colour and breaks into threads; pale ground under the unowned tint (today's stripe, and 21) cannot work.
- How 25 could be built: the band is the map's own ground (section 3), so its sea colour comes from keeping the wrap line as sea or deep water where it can be, and its mist from the colour map's own light threads over that water; the 117 closed land strips would need the same sea-coloured ground, which the map-relief lane would have to judge against the engine's unowned tint.

### North edge (past Umbravel, d53)

| n | Design | Title | Verdict |
| --- | --- | --- | --- |
| 30 | a sea of fog beyond the edge | none | clean; pairs with wrap 25 and frame T3 |
| 34 | the outer sea's waves, ZIN inked over them in the chart's manner | ZIN | clean; pairs with wrap 24; the title would be T1 |
| 35 | a walnut, gilt and woad frame rising out of the fog | ZIN | the frame idea over fog; the map below was redrawn |

- Not drawn, to save use: 31 (unmapped vellum), 32 (cloud wall), 33 (luminous haze).
- Fog and waves past the edge are not a frame mesh: in the engine they would be the border texture itself (a sea or fog face on the border mesh, alpha-cut along its outer side), so they cost the same as a carved frame.

### Pairings for the owner

- **A. The carved frame:** frame 1, 3 or 9 at both edges, with the title as T1 or T2, and wrap 25.
- **B. The edge of the known world:** north 30 or 34 at both edges (fog or waves as the border texture), the title inked over it (T1) or none (T3), and wrap 25.
- **C. Both:** frame 35, a thin carved rail rising out of fog.

## 6. Files

- Sheets:
  - `map_frame_field_01.jpg` to `_04.jpg`: frames 1–13 and 16–18, four to a sheet, each band under the true capture;
  - `map_frame_field_05_wrap.jpg`: the wrap band, today's stripe first;
  - `map_frame_field_06_north.jpg`: the north edge, today first;
  - `map_frame_game_scale.jpg`: the best three at true size;
  - `map_frame_field_index.jpg`: the frames in small.
- Full concepts: `concepts/` (frames with the capture restored; wrap and north as drawn).
- Originals: `docs/assets/map_frame/source_png/`.
- Anchors: `anchors/` (the south-edge canvas cut from d1, and crops of `docs/plans/map_relief/game_look_E.jpg`, which are low resolution because the full captures d51–d63 are not in the repository).
- Briefs: `designs.json`.
- Provenance: `art/source/provenance.jsonl`, ids `concept-map-frame-field-NN-v1` (24 lines, with plan, request id, prompt and references).
- Nothing is built.

## 7. Frame 7 with its lettered ZIN title (answers 113 and 128)

The owner (answer 113): "i like 7, however, instead of writing ZIN, put the logo there. And also, in game size make sure it doesn't stretch".
Then, shown the emblem at game scale (answer 128): "you know what, doesn't matter, don't add the logo, text is fine. So keep it as it was".
So frame 7 keeps its lettered ZIN title, and the emblem plate (`frame7_logo_plate-v1.png`) stays unused.
Frame 7 stands on the north and south edges only; the east-west line is the wall of cloud (`no_wrap.md` §5–6).

- **The band:** the slice x 429 to 2 056 (1 627 px wide, full height 724) of `frame7_band_repeat-v1.png`, frame 7's courses with no plaque and no lettering.
  - Its two ends meet where a break would show: `scripts/band_slice.py` finds the pair of columns where the carved leaf row matches (`python band_slice.py <band> 1620 1630`), and code only slices.
  - Its seam excess is 8.1, under the High Roads limit of 10. A faint step of tone remains in the random stone grain.
  - The model's own attempts to close the join failed: v2 (excess 9.7, a break in the leaf row) and v3 (11.2, a cut in the leaf row) are not used.
  - Built (section 8), one repeat of the slice is 426.7 x 189.9 units, its own proportion.
  - The composite below laid three copies at the proportion this file then gave (1 280 x 190, section 2 before its correction); that was the same picture at the same scale, only three repeats at a time.
- **The title:** `frame7_zin_plate-v1.png`, design 7's centre plaque redrawn on its own from the field concept: ZIN in roman capitals cut into weathered stone and filled with aged bronze, between gilt bronze scrolls.
  - It stands once, on its own title object (T1: a new flat quad mesh, alpha-cut), 160 units deep, nearly the band's 190.
  - At the farthest zoom the plate is 195 x 58 px and the word reads.
- **At game scale:** `frame7_game_scale.jpg` (made by `scripts/frame7_composite.py`), at 0.36 screen px per map unit:
  - the band is 68 px deep (58 px seen past the edge) and repeats every 461 px;
  - the plate is shown on d1's south edge, because no far-zoom capture of the north edge exists;
  - on the north edge the band is turned so its carved lip faces the map.
- **Built:** section 8.

## 8. The built frame (22 November 2026; the lead's choice A)

The base game's border mesh repeats its texture every 3.0 mesh units (section 1), so the accepted band slice (2.25 : 1) cannot lie on it without stretching, and the base game has no clean flat quad for a title.
The lead chose ZIN's own flat meshes from one deterministic writer, with the base game's three frame entities left unplaced (`map/ambient_object.txt` places none of them).

- **The writer:** `scripts/pdx_mesh.py` reads and writes the game's binary `.mesh` container token for token.
  - `scripts/test_pdx_mesh.py` checks that five base game meshes (both borders, the logo, a ship and the nuke) come back byte for byte, and that a flat mesh it writes reads back unchanged.
  - The build stops if that test fails.
  - See `scripts/README.md`.
- **The builder:** `scripts/frame_build.py`, deterministic, writes only to `C:/zmap/frame/frame7` and to `art/source/map_frame_manifest.json`.
  - **Strips:** `zin_map_frame_north.mesh` and `zin_map_frame_south.mesh` are flat strips 5 120 units long, in 48 quads, facing up at height 11, just above the sea (9.5).
    - The south strip lies at z -189.9 to 0, the north at 2 560 to 2 749.9, so each starts exactly at its map edge and reaches past the camera's 200-unit limit.
    - The UVs make one repeat the accepted slice at its own proportion: twelve whole repeats of 426.7 x 189.9 units along each edge, so the strips meet themselves across the wrap line and nothing stretches.
    - The carved ledge (the picture's top) lies along the map on both edges; the north strip is the picture turned half round, so each strip's ornament faces the map as a picture frame's does.
  - **Title:** `zin_map_frame_title.mesh` is one flat quad 538 x 160 units, the plate's own proportion, centred at x 2 560 on the north strip, 0.4 above it.
    - It reads upright with north up.
    - Its outline is cut by the diffuse alpha, which the `PdxMeshBorder` shader tests.
  - **Textures:** uncompressed A8R8G8B8 DDS with full mip chains. Code only slices, resizes and converts the two accepted pictures.
    - Band 2 048 x 1 024 and title 1 024 x 512.
    - Normal maps come from each picture's luminance, packed as `UnpackRRxGNormal` reads them (x in G, -y in A), as `tools/content/modules/map_look.mjs` does for the ground tiles.
    - Specular maps make bronze and gilt metallic and glossy, and stone matte.
  - **Entities:** `gfx/entities/zin_map_frame.gfx` (one `pdxmesh` per mesh, with `meshsettings` naming the shader and the three textures, `cull_distance` 99 999) and `gfx/entities/zin_map_frame.asset`.
  - **Placement:** `map/ambient_object.txt`, the world's own file plus three objects at scale 1, `always_visible`.
    - The file belongs to the map generator, so a build must stage it as a shared world file, as `map/buildings.txt` is for the landmarks (`tools/content/apply.mts`, `SHARED_WORLD_FILES`).
- **Provenance:**
  - The two accepted pictures are tracked at `art/source/map_frame/` (the same bytes as `docs/assets/map_frame/source_png/`).
  - Review lines record the lead's acceptance.
  - `art/source/map_frame_manifest.json` gives each texture its source, the source's hash, the operations and its own hash.
  - Both pictures' generation records named their style reference at `docs/plans/map_frame/concepts/frame_07.jpg`. The asset gate allows no reference there, so the same bytes are tracked at `docs/assets/map_frame/concepts/frame_07.jpg`, and corrected lines (`*.refpath`) were appended; nothing earlier was rewritten.
- **Checks outside the slot:**
  - the writer's round trip;
  - the asset gate (`node tools/content/checks/assets.mjs --staged <the files with the provenance log, the manifest and the sources>`): 0 new errors against the baseline.
- **The first proof is a game boot.**
  - `python frame_build.py --merge <overlay>` copies the files into an acceptance overlay and sets their manifest entries; map-relief's next run carries it.
  - Nothing is called done before that capture is seen.
  - What it must show:
    - both strips at the edges at far and middle zoom, and across the wrap line;
    - the title on the north edge;
    - the alpha cut of the plate;
    - the lighting of the normal maps.
- **Not yet in the content builder.** After the capture, a module stages the same files from the same sources, and `apply.mts` lists `map/ambient_object.txt` as a shared world file.

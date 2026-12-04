# The map's side edges: can the wrap stop, and what the game draws there

**Status:** research and a proposal by a worker lane, 21 November 2026, for the lead; nothing in `map/`, `common/` or `gfx/` was changed, the game was not started.
**The owner's words (21 November 2026), on a game picture of the east edge (sea, a thin strip of land, then black):** "these still haven't been fixed and the map must not act as a globe, is it possible?"

## 1. Can Hearts of Iron IV 1.19.5 stop the wrap or the camera at the side edges?

**Short answer.** No: the engine always wraps the map east to west, and nothing in the defines, the map files or the documentation stops the wrap or the camera at the side edges.
What a mod can do is make the wrap impossible to cross and impossible to see: closed impassable land on both sides of the line, painted and shaped the same on both sides so no seam shows.

### Evidence

- The installed game is 1.19.5.0 (`launcher-settings.json`, "Operation Postern v1.19.5.0.7c6c").
- The only camera limits in the base defines are `NGraphics.CAMERA_OUTSIDE_MAP_DISTANCE_TOP = 200.0` and `CAMERA_OUTSIDE_MAP_DISTANCE_BOTTOM = 200.0` (`common/defines/00_graphics.lua` lines 1184 to 1185); there is no left, right, wrap or border key in `00_defines.lua` or `00_graphics.lua` (searched for wrap, OUTSIDE_MAP, CAMERA_, EDGE, map_border).
- The game reads its defines through a registry compiled into `hoi4.exe`, one `DefineRegistryHelper` symbol per key; the executable holds `NGraphicsCAMERA_OUTSIDE_MAP_DISTANCE_TOP` and `_BOTTOM` and no left or right counterpart, so an added `CAMERA_OUTSIDE_MAP_DISTANCE_LEFT` would not be read.
- The same executable holds `camera_quad_wrap`, `camera_quad_wrap_top`, `camera_quad_wrap_bottom`, `WrapWorldShadowMap` and `CheckWrappedProvincesThreaded`: the renderer, the shadows and the province checks are built to wrap, not switched to by a setting (symbol names only; what each does is not verified).
- `map/default.map` lists only file names and the tree indices; it has no size, wrap or border key (base game and ZIN alike).
- The local wiki says so in plain words: "Note that the map loops horizontally" (`hoi4_wiki/map_modding.md` line 193), and warns that an X crossing "may be right at the edge of the province bitmap" (line 310); the defines table lists only the two camera keys above (`hoi4_wiki/defines.md` lines 3981 to 3982).
- No file under the game's `documentation/` describes a wrap or edge setting (searched; the only match is an unrelated word in `effects_documentation.md`).
- Web research found no Hearts of Iron IV mod that turned the wrap off, and no Paradox statement that it can be.
  The Paradox wiki's map page states the loop ([Map modding](https://hoi4.paradoxwikis.com/Map_modding)).
  The one engine with such a switch that came up is another studio's game (Humankind's `UseMapCycling` flag, [Amplitude forum](https://community.amplitude-studios.com/amplitude-studios/humankind/forums/214-maps/threads/42349-world-wrap-and-custom-map-size-how-to)), which is no evidence for Clausewitz.
  The fullest written treatment found is the owner's own map tool, whose merged changes close the seam with an impassable wall: [hoi4-agent-tools PR 96](https://github.com/klimPaskov/hoi4-agent-tools/pull/96) ("a rim edge ... leaves the sea there sailable, so a player sailed from the far west ... to its far east") and [PR 138](https://github.com/klimPaskov/hoi4-agent-tools/pull/138) (adjacency rows across the seam draw as lines across the whole map, so the wall uses impassable states and no seam rows).

### The options and what each costs

| Option | Possible? | What it does | Cost and risk |
| --- | --- | --- | --- |
| A camera limit at the side edges | No | — | No define, map key or documented setting exists; the engine reads only the top and bottom limits. |
| A larger or smaller map | Yes, but useless here | Changes nothing about the wrap: every width loops. | The map already sits at the engine's pixel ceiling (`docs/generation/assumptions.md`); a rebuild of every map file. |
| A closed impassable band on both sides (today's wall) | Yes, built | Armies and fleets cannot cross: the band is land over the full height, impassable states, no sea across the line, no seam adjacency rows. | Already in the files (117 impassable `enclave` states); its look is the fault (section 2). |
| The same band, made to read as "beyond the map" | Yes | Ground, colour, height and terrain run to one common tone and level that is identical on both sides of the line, so the seam is never seen and the band reads as the unknown. | Map lane work in the heightmap, colour map, terrain, trees and rivers, plus making the band unowned; needs one game capture to confirm the look. |
| The sea opened through the wrap (K217 B) | Yes, written, not applied | Water runs through the line; capes end short of it. | Fleets sail round the world, which is exactly the globe the owner rejects; the reason PR 96 closed the sea. |
| A frame or mist entity standing on the seam | Possible, unverified | An ambient object rotated to run north to south across x 0, like the base game's top frame but upright, covering the line. | `map/ambient_object.txt` takes position and rotation per object (base game file, lines 146 to 190); whether an object straddling x 0 draws on both sides of the wrap is not known and needs a capture; a new mesh about 2,560 units long. |
| The top and bottom frame (K219) | Yes, but not on the sides | Covers the empty space past the north and south edges. | ZIN places no frame at all today (section 2), so K219 needs the objects placed as well as the textures replaced. |

## 2. Why the picture shows black past a thin strip of land

What the files hold at the side edges (read with Python on 21 November 2026):

- **The wall band.** Every row has land at both side edges, a band 31 to 43 px wide (the audit, `docs/plans/audit_20261121/map_terrain.md` §7); it is the generator's `edge.mode: "wall"` (PR 96): 117 states with `impassable = yes`, `state_category = enclave` and `force_link_ownership_to` the nearest realm state (for example state 2339, owner VND, linked to 73).
- **The colour map paints it almost black.** In `map/terrain/colormap_rgb_cityemissivemask_a.dds` (2560 × 1280, half the province size) the column means are RGB 25 to 38 over columns 0 to 16 and 41 to 57 over columns 2551 to 2559, against about 80 to 100 inland; across the line that is about 50 map pixels of near-black olive with no light edge between.
  This is the generator's "darker colours" for the wall (PR 96), and it is the black in the picture.
- **The heightmap makes it a ridge.** `map/heightmap.bmp` climbs to 230 at both edge columns (206 at 10 px in, 161 at 20, 124 at 30, about 90 at 40), a wall standing in the ocean; the shading of that slope darkens the band further, and from the sea side the lighter foot of the ridge is the "thin strip of land".
- **The terrain index changes at the line.** `map/terrain.bmp` is index 0 in the west band's columns and index 6 in the east band's, so the ground texture differs on the two sides of the line.
- **The realm colour reaches the line.** `force_link_ownership_to` gives each band state its neighbour's owner, so in the political map the band carries realm colours, and 798 rows show different realms meeting at the line (audit §7).
- **The camera is not past the map.** The map wraps, so at the east edge the camera shows the west edge's band, not empty space; the black is painted, not void.
- **Past the north and south edges there is void.** ZIN's `map/ambient_object.txt` holds only the line "No ambient objects: the base-game map frame does not fit this map", so the base game's `frame_border_entity`, `frame_border_bottom_entity` and `frame_border_logo_entity` (base game `map/ambient_object.txt` lines 146 to 190) are not placed at all; with the camera allowed 200 units past those edges, empty space shows there.
  K219's record that "the base game's frame and title show" does not match this file and should be checked against its capture.

**What K217 B changes.** Its builder (`docs/plans/zin-map/k212/k217_build.py`) turns the strip to sea wherever open sea lies behind it, keeps ragged unowned capes where land lies behind, and runs the colour map of the capes to one mist tone at the line; that removes the black and the realm colours, but opens the sea through the wrap, so fleets cross it.
**What K219 changes.** It replaces the frame's six textures with ZIN's art for the top and bottom; it does nothing at the side edges, and with today's empty `ambient_object.txt` nothing would show until the three objects are placed again.

## 3. Proposal: a closed band that reads as the edge of the known world

The engine cannot stop the camera, so the edge must stop the eye and the units instead.

1. **Keep the band closed, both sides, full height.** Land on every row at x 0 and x 5119, impassable states, no sea province touching the line, no adjacency row across it (PR 96 and 138); armies and fleets reach the edge and stop, so the map does not act as a globe in play.
2. **Make the band unowned.** Drop `force_link_ownership_to` and the owner from the band states (ZIN already has unowned land), so no realm colour reaches the line; one game check is needed that an unowned impassable state draws plainly and the political map shows no stripe.
3. **Make it wider and calm.** About 96 px each side (the audit's 31 to 43 px is too thin to read at far zoom), cutting only open sea and the outermost waste, never a seat or a named place (K217); where real land runs off the edge (the Cold Lands west, the East Lands east), the band takes the outermost strip of it.
4. **One look on both sides of the line.** Over the outer half of the band, height, colour, terrain and normals run to one common value, and the first and last columns are identical, so the line cannot be found; the look is the map style's "unknown" (K201's inked Tolkien map: the land fades to bare parchment or low mist, with a drawn edge line on the band's inner side), never black.
5. **The top and bottom.** Place the three frame objects again in `map/ambient_object.txt` at this map's edges and give them K219's art, and keep the camera's 200 units past the edges only if the frame fills them; otherwise set both to 0 (e2fa2cda6's way).
6. **Optional, after a test.** One upright mist or frame object on the seam, if a capture shows it draws on both sides of the wrap.

### What the relief lane (`map-relief`, candidate E) must build in

`docs/plans/map_relief/scripts/relief_e.py` §2e makes the band "low waste" only in rows where the interior next to the edge is not mostly land (`band[~westland, :48]`); rows where land runs off the edge keep full relief, so two different lands' heights still meet at the line.

- Build the band on every row, both sides, at the width chosen in point 3, as one mask shared by the heightmap, the colour map, `terrain.bmp`, `trees.bmp` and `rivers.bmp`.
- Heights: blend from the relief to one low common level (above sea, below any hill) over the band, wrap-aware (`mode='wrap'`, as the script's erosion already is), and write the first and last columns equal; no ridge.
- Colour map (half size) and water colour map: fade to one tone over the band's outer half, equal at columns 0 and 2559.
- Terrain: one index over the outer half (a dedicated "unknown" ground in the atlas, if the style lane makes one); no trees, no rivers, no cities in the band.
- Normals (`world_normal.bmp`) from the wrapped heightmap, so no shading step at the line.
- Leave the province and state changes (unowned, wider band) to the map lane's write on a scratch root, with the K217 picture before any write; the relief lane changes rasters only.

## Sources

- Base game 1.19.5: `common/defines/00_graphics.lua` lines 1184 to 1185 and 1493 to 1505; `common/defines/00_defines.lua`; `map/default.map`; `map/ambient_object.txt` lines 146 to 190; `gfx/entities/mapitems.asset` lines 24 to 37 and `mapitems.gfx` lines 1 to 23; `hoi4.exe` symbol strings; `documentation/`.
- Local wiki: `hoi4_wiki/map_modding.md` lines 193 and 310; `hoi4_wiki/defines.md` lines 3981 to 3982.
- ZIN: `map/heightmap.bmp`, `map/terrain.bmp`, `map/terrain/colormap_rgb_cityemissivemask_a.dds`, `colormap_water_0.dds`, `map/ambient_object.txt`, `history/states/` (117 impassable states), `docs/specs/INTEGRATION_DECISIONS.md` K217 and K219, `docs/plans/audit_20261121/map_terrain.md` §7, `docs/plans/zin-map/k212/k217_build.py`, commits c8f0c1d4b, e2fa2cda6 and 8c08a0dc6, `docs/plans/map_relief/scripts/relief_e.py` §2e.
- Web: [Map modding, Hearts of Iron 4 Wiki](https://hoi4.paradoxwikis.com/Map_modding); [hoi4-agent-tools PR 96](https://github.com/klimPaskov/hoi4-agent-tools/pull/96); [hoi4-agent-tools PR 138](https://github.com/klimPaskov/hoi4-agent-tools/pull/138); [Humankind world wrap thread](https://community.amplitude-studios.com/amplitude-studios/humankind/forums/214-maps/threads/42349-world-wrap-and-custom-map-size-how-to) (another engine, for contrast only).

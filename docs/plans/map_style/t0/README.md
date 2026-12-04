# The Woven World, tranche T0: a first look at the weave

**Status: built offline on 18 November 2026; not yet seen in the game.**
**Basis:** K136 (the owner chose direction C) under K130; `docs/plans/map_style/proposal.md`, section 5C.5, tranche T0. The six questions of 5C.6 are unanswered, so T0 takes the recommended answer (a) of each as its default.
**Disposition:** queued for one game slot, which the lead runs. Nothing here is in the mod: every file T0 makes lies in a private test overlay.

## What T0 is

One generated neutral weave tile in every ground slot, its normals, a first dye map, a first tapestry grade, one patched shader constant, and probes P1 to P4, laid out so that one boot of the game answers question 1 and all four probes.

| Piece | File in the overlay | Made by |
| --- | --- | --- |
| The weave, fine and coarse, and the probe tiles | `map/terrain/atlas0..2.dds`, `atlas_normal0..2.dds` | `t0_tiles.py` from the generated picture `docs/assets/map_style/source_png/t0_weave_neutral-v2.png` |
| The dye map | `map/terrain/colormap_rgb_cityemissivemask_a.dds` | `t0_dye.py`, by code from the mod's own map files |
| The test terrain bitmap | `map/terrain.bmp` | `t0_dye.py` |
| Trees and town sprawl off (P3) | `map/trees.bmp`, `map/cities.bmp` | `t0_dye.py` |
| The first tapestry grade | `gfx/world/zin_weave_day.tga`, `_mid`, `_far`; `gfx/posteffect_volumes.txt` | `t0_grade.py`, curves on the game's neutral table |
| The country border as a gold cord (P4) | `map/terrain/border_country_0..2.dds` | `t0_cord.py` from the generated picture `t0_cord_country-v2.png` |
| Overlay strength 0.9 | `gfx/FX/constants.fxh` | `tools/content/modules/shader_constants.mjs`, called by `t0_overlay.py` |
| The manifests | `world.json`, `content.json` | `t0_overlay.py` |

There are two overlay folders under `tools/acceptance/work` (ignored by git), each in the form `tools/acceptance/overlay-sync.sh` reads:
- `map-style-t0`, the full one, with the patched `constants.fxh`;
- `map-style-t0-plain`, the fallback, should the game crash on or refuse the patched include. It has no `constants.fxh`, so the game keeps its own strength of 0.75, and its dye map reproduces 0.9 in the north half instead (`t0_dye.py --plain`). Every other file is the same.

Processed pictures and the reports of each step are in `docs/assets/map_style/t0/`.
The whole footprint is about 175 MB: 56 MB for each overlay and 61 MB under `docs/assets/map_style/`.

## The layout round Parim

The camera opens on the capital and cannot be moved surely, so everything is laid out round Parim's town marker (map pixel 3057, 1460).

- **West of Parim** the fine weave (27 thread rows to a tile); **east of it** the coarse weave (12 rows), through terrain index 2 and atlas slot 3.
  - `TERRAIN_TILE_FREQ` stays 128 in the game. On screen the coarse tile is what frequency 57 would show with the fine tile, at twice the texel density. The plan's second frequency of 64 was aimed at; whole rows with clean seams gave 12 rows, not 13.5.
- **North of Parim** the overlay strength is the patched constant, 0.9; **south of it** the dye is changed so the picture equals strength 0.75.
  - The change is solved on the shader's own `GetOverlay` at the tile's mean grey. Over the tile's grey range (5th to 95th percentile) the largest error is 2 levels of 255.
  - In the fallback it is the other way round: the south is the game's own 0.75 and the north reproduces 0.9. A strong dye cannot be pushed that far, so 3.6% of the north half's land is off by more than 3 levels (16 at most; the mean error is 0.8).
- **Three flat patches** in a row, 42 to 62 map pixels north of Parim, from west to east:
  1. **P1 and P2:** one flat colour per authored mip level of `atlas0.dds`, and other colours in `atlas1.dds` and `atlas2.dds`.
  2. and 3. **The constant check:** two flat greys whose dyes give one colour at strength 0.9 and colours 18 levels apart at 0.75. They show whether the game took the patched include.

`docs/plans/map_style/capture_t0/index.txt` says how each picture is read.

## Checks passed offline

- **Formats:** every file carries the header of the file it replaces, byte for byte (the game's own for the atlases, borders and tables; the mod's own for the dye map and the three bitmaps), and has that file's size.
- **Atlas slots:** slot 0 is the top-left tile, row by row. This is read off the game's own atlas against its own terrain table (town grid in slot 10, marsh in 6, forest in 4 and 5, sand in 9 and 12).
- **Weave tiles** (limits of 5C.3): seam excess at source size 9.3 at most (limit 10) and at 512 px 7.2 at most (limit 12); spread over whole thread rows 2.1 at most (limit 4).
  - The plan's wallpaper measure blurs to a sixteenth of the tile, which is smaller than one row of the coarse tile, so the spread is measured over cells one row high.
- **Cord strip:** seam excess along the border −1.5 at source size and 1.1 at 256 px. The line fills rows 38 to 89 of 128, against 40 to 88 in the game's own.
- **Grade:** the neutral table is the identity within 2 levels, and the identity curve gives it back exactly.
- **Constants:** the patched include differs from the installed one in one line. `tools/content/shader_constants.test.mjs` passes.
- **Manifests:** all 19,459 entries resolve to their hashes, from the overlay or else the live mod, which is the sync's own rule (`t0_overlay.py --full`).
- **Offline composite:** `docs/assets/map_style/t0/sim_parim.png` shows the staged tile, dye and grade round Parim at three zooms. It is a stand-in for choosing values, not a picture of the game.

## Not proved offline

- P1 to P4 themselves.
- Whether the Linux game takes a mod's `gfx/FX/constants.fxh` (the constant check patches answer it).
- Bloom, the engine's light on the normals, and how the weave reads on 3D relief under the tilted camera.
- A strictly empty `trees.bmp`: one stand of trees and one town are kept far from Parim so no buffer is empty and a crash cannot cost the slot.

## Running it

1. Rebuild the manifests of both overlays just before the slot: `python docs/plans/map_style/t0/t0_overlay.py` (a few seconds; `--full` also hashes the live mod, about a minute).
   - The manifests copy the live ones, so the sync refuses with "Stale overlay source" if a managed file of the mod changed after they were written.
2. Drive with `DRIVE_OVERLAY` set to the full overlay's WSL path, and a copy of `docs/plans/map_style/capture_t0/cmd-*.txt` as the drive folder (18 steps, about 5 minutes after `d00`).
3. Read the first picture as `capture_t0/index.txt` says. If the game crashed or drew no ground, start the fallback overlay in the same slot with the same step files.
4. Rebuilding everything from the pictures: `t0_tiles.py 2`, `t0_dye.py`, `t0_dye.py --plain`, `t0_grade.py`, `t0_cord.py 2`, `t0_overlay.py`, then `t0_sim.py` for the composite.

## Images

Generated through `hoi4_imagegen` (`hoi4.image_interface`, family `gui_texture`, kind `background`, provider `chatgpt_login`, gpt-6-luna at high effort, concept C as the only style anchor). They are candidates under `docs/assets/map_style/source_png/` and are recorded in the tool's ledger; none is in `art/source`, so none is in `art/source/provenance.jsonl` yet.

| Asset | Idempotency key | Candidates | Used |
| --- | --- | --- | --- |
| `map_style.t0_weave_neutral` | `map-style-t0-weave-neutral-v1` | v1, v2, v3 (1254 x 1254) | v2 |
| `map_style.t0_cord_country` | `map-style-t0-cord-country-v1` | v1 (on blue), v2 (transparent) (1774 x 887) | v2 |

Code only crops, resizes and converts them: grey with a set mean and spread for the weave, normals from its luminance, and mips.

## What the run showed (18 November 2026, the lead's run over the 26th build, `C:\zr3\b27`)

The lead ran the full overlay with these 18 steps as d1 to d18; the interface lane's steps followed from d19. There was no crash and no black ground. `error.log` has one line, the High Roads supply-node entity, which is not T0's.

- **The patched include took effect: the game ran at strength 0.9.** It was read in the air map mode (d6, F3), where there is no country colour.
  - The middle and east check patches came out (152, 142, 127) and (158, 146, 130), about 5 levels apart. My calibration predicts 0 at 0.9 and about 20 at 0.75 after the grade.
  - Reading the textures raw instead of as sRGB would give 26 even at 0.9, so the sRGB reading the dye and the emulation assume is also confirmed.
  - The patches cannot be compared in the default map mode. There the engine lays the country colour over the ground after the overlay, in a gradient towards country borders, and the east patch lies beside the Kilinti border at Ollolor. In d00 it is also under Ollolor's unit counters.
- **P1 and P2:** the probe patch is orange at every zoom it was seen (d00, d2, the camera's ceiling in d3, and the F2 and F3 modes). Orange is the colour of `atlas1.dds`; no per-mip colour of `atlas0.dds` and no purple of `atlas2.dds` appeared.
  - So this profile draws the `_1` atlas at every zoom, and the three files are a texture-quality setting, not zoom levels (P2).
  - P1 (whether the authored mips of `atlas0.dds` are used) cannot be answered in this profile. It needs a run with high texture quality. At close zoom the probe was off the top of the screen.
  - Everything seen in this run is the 256-texel level of the tiles, which the offline composite (made at 512) did not show.
- **P3:** no tree or town sprawl in view, and no error line about them.
- **P4:** the cord shows no bloom halo at close zoom (d1), so a cheap glint by bloom does not come at these settings.
- **The cord:** it draws as a twisted gold cord on Aenor's country borders at close zoom (d1: along the Hunhun border and down the river), and as a thin gold line with a dark edge at mid zoom (d00).
- **The broad red-orange bands are not the cord.** They are the engine's outline of demilitarized zones, coloured by `BORDER_COLOR_DEMILITARIZED` (1.0, 0.06, 0.0 at 0.9) and drawn as the border shader's selection pulse across the whole strip.
  - Mapped onto the map from d00, 82% of the band's pixels lie on a state border (37% by chance) and 10% on an owner border.
  - The five states that carry most of it are the five K180 states with `set_demilitarized_zone` (939, 449, 241, 1122, 2603), which touch Parim's state. The same outlines are in the 15th build's start picture, before T0.
  - Where an outline runs over a country border, the cord takes its red.
- **The vertical bands over the sea at far zoom are the night side.**
  - At the camera's ceiling the screen spans about 4,300 of the map's 5,120 pixels.
  - The lighter middle is about 2,450 map pixels wide, half the world, with night on both sides. The tooltip at the right reads 20:00 while Parim reads 12:00.
  - The edges are narrow because `DAY_NIGHT_FEATHER` is 0.024 of the map's width. `GMT_OFFSET` is still vanilla's 2793, set in the defines and in `standardfuncsgfx.fxh`.
- **The flat grey strip at the bottom of the far view** is the void beyond the map's south edge. ZIN emptied the map frame (`map/ambient_object.txt`, MA-022), so nothing covers it.
- **The weave at close zoom reads as ploughed corduroy.** The fine tile's ribs are 12 to 17 px at the camera's floor (d1, d18); the coarse one is heavier still.
  - The causes are 27 rows to a tile seen at 256 texels, a normal strength that turns each row into a deep furrow, and threads that all run one way.
  - At mid zoom (d00) the same tile reads as cloth, and at the ceiling (d3) the world reads as a tapestry.

## What changes before T1

1. **A new reference weave, tried before the 16 tiles:**
   - finer ribs: about 50 rows to a tile, or `TERRAIN_TILE_FREQ` 192 to 256 with the present rows (one constant, through the patcher);
   - about half the normal strength;
   - threads that cross (split stitch or a woven ground) rather than only parallel laid rows.
   - It is judged at the 256-texel level, the one this profile draws.
2. **All three atlas files are built and reviewed as finished art,** since medium texture quality shows `atlas1.dds`.
3. **Probes are placed where they can be read:** compared in a map mode without the country fill, away from towns and their counters, and in view at close zoom. P1 needs a run at high texture quality.
4. **Noted for later tranches, not T1:**
   - the demilitarized-zone outline restyled as a madder thread by its define (T2);
   - the night side, `GMT_OFFSET` for a 5,120-wide map and a wider feather (T4);
   - the void beyond the south edge, by a map frame or the camera's limits (T5).

## Next (after the captures)

- The owner's answer to question 1, from the four quadrants.
- A third weave variant with mips that keep their contrast (answer (b), a weave at every zoom), if P1 shows authored mips are used.
- T1, the 16 kinds of stitch, on the scale and strength chosen.

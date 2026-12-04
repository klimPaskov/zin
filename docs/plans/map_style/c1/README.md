# The map look, trial C1: the bright storybook map

**Basis:**
- K201 direction C, the owner's choice ("i like the c best", 18 November 2026);
- his word of the same night: the map is to be changed and final by morning, and the lane makes the design choices;
- K198: no visible parallel lines, ever;
- K202: concepts are targets, read critically, never the source of truth; the geography is the game map's;
- K208: keep iterating until something can truly be built.

**What C1 is:** the first overlay of the chosen look, built the T0 way (a private test overlay, one boot). It is then corrected from the game's own pictures and moved into the mod's sources.

## What C1 changes, and the choices made

| File | Choice |
| --- | --- |
| `map/terrain/atlas0..2.dds`, `atlas_normal0..2.dds` | 16 ground tiles generated after C's close-zoom concept (manner only), one per atlas slot. Each tile is a seamless cut with its colour kept: the luminance mean is set to 0.50 and its spread to 0.11, so the colour map still leads. Normals come from luminance at 1.1, matte. |
| `map/terrain/colormap_rgb_cityemissivemask_a.dds` | The colour map after the borders write, graded toward C: saturation × 1.28 and a warm lift of the mid-tones. The town-lights mask is kept. |
| `map/terrain/colormap_water_0..2.dds` | A pale turquoise shallow band (104, 200, 196) along every coast, 12 water-map px wide, smoothed, at 55%. |
| `gfx/world/zin_c1_day/mid/far.tga`, `gfx/posteffect_volumes.txt` | Three colour-grade tables by camera height: brighter and a little more saturated close up, calmer far away. The highlights roll off instead of clipping. |
| `gfx/FX/standardfuncsgfx.fxh` | The night side (a): a wide dusk (feather ±0.25), night opacity 0.6, darkness 0.7, and the meridian at half the map (2560). It is patched by the content builder's constant patcher. |
| `common/defines/zin_c1_graphics.lua` | The demilitarized outline as a dull madder wash: (0.55, 0.16, 0.09) at 0.45. |

**Not changed in C1:**
- the terrain shader itself;
- the colour map strength: the game's own 0.75 is kept, because the tiles now carry colour;
- the border textures (their look is C2);
- trees, towns and fonts.

## How to build and run it

The borders write changes the colour map, so C1 is built after that write, in the same slot:

```
python docs/plans/map_style/c1/c1_build.py <tiles.json> <stage>
python docs/plans/map_style/c1/c1_overlay.py <stage> tools/acceptance/work/map-style-c1
```

- **Time:** about 90 s and 10 s.
- **The overlay folder:** touched only when no Linux run is on.
- **Steps:** `DRIVE_OVERLAY=/mnt/c/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin/tools/acceptance/work/map-style-c1` with the 18 capture steps of `docs/plans/map_style/capture_t0/` (d00 at the start camera, the floor, near, middle and far, and the F2 and F3 modes).
- **Checking it offline:** `c1_sim.py <stage> <out.png> [x,y]` draws a flat composite of the ground (tiles, colour map, water band and grades, without trees, towns, borders, names or 3D light). It is for judging the ground before a boot; it is not a picture of the game.

## Reading the pictures (to do after each run)

The pictures are read at full size beside the capture of the same zoom, not beside the concept:
- **No parallel lines anywhere,** at the floor or in a map mode.
- **Close:** the ground reads as clean, bright land. The tiles do not show their repeat; the seams do not show.
- **Middle and far:** the colour map leads and the realms still read.
- **The water band:** a clean pale rim, not a halo.
- **Night and the demilitarized outline:** as intended.

## C2: the correction from run b31 (19 November 2026)

Run b31 showed C1 in the game over the written borders (pictures `C:\zr3\b31\`, kept in `docs/plans/zin-lead/captures/21bf6c3ed_c1/`). The faults, one line each with the pictures that show them, are in the lead's notes (`map_b31_faults.md`). C2 corrects them in `c1_build.py` (data at the top); the overlay keeps its path.

| Fault in b31 | Pictures | C2 |
| --- | --- | --- |
| Farmland as large green and ochre blots | d1, d18 | slot 1: colour 0.40, spread 0.04, shapes larger than sigma 18 px taken out |
| An orange speckle ring round towns | d1, d16, d18 | slot 10: colour 0.35, spread 0.05, large shapes out |
| Grain in every fill at far zoom | d3, d4, d5 | full mip chains in atlas1 and atlas2 (the game's carry one level and a Medium profile draws atlas1 at every zoom); spread 0.11 to 0.08 |
| White streaks of the high mountains | d7, d16 | slot 11: spread 0.07, luminance above the 90th percentile pressed to a third |

Left as they are: the middle zoom (d00) and the water band. The tree models' square edge (d16, d18) comes from the tree map, not from the look.

**Capture:** `docs/plans/map_style/capture_c2` (40 steps: T0's 18, then Kingson, the Great Wall's south leg, the East Lands and Aenor's west coast at near and mid, default and F2; the camera moves by a middle drag at the ceiling).

**Into the build's sources (prepared, off):**
- the 16 cut tiles are in `art/source/map_look/c2/tiles/` with their provenance lines (`c2_sources.py`: the generation line of each source picture from the image tool's ledger, and the derived tile's line);
- `tools/content/modules/map_look.mjs` runs in `build.mjs` after the post-effect volumes and stages nothing while `tools/content/data/map_look.json` says `"enabled": false`;
- the grade tables are a derived asset rule (`map_look_grade` in `data/assets/families.json`); the atlases fall under `map_file`;
- the colour map's grade and the water band are map outputs: `ready_calls/c2/c2_colormap_put.sh` puts them and has the record adopt them, and lists the graded colour map in `colormap_graded.json` so `c1_build.py` never grades it twice.

After the game has shown C2: run the put, set `"enabled": true`, build.

## C3: round 3, where the eye is (19 November 2026, from run b32)

Run b32 showed C2 working at the floor (no far grain, calm farmland). At the zooms a player uses most (b32 d21 to d23), though, the map still read as the base game's with calmer ground. Round 3 works there, from the C concept at middle zoom (`concept_d2_c_storybook-v1.png`): see-through realm tints over the land, fine light borders with a dark edge, a clear sea with a turquoise coast, and serif lettering. All of it is in `c1_build.py` (data at the top), plus `c3_border.py`.

| Change | How the engine draws it | C3 |
| --- | --- | --- |
| Realm colours as tints, the land seen through them | the gradient-border fill, `gfx/FX/constants.fxh` | `GB_OPACITY_NEAR` 1.0 to 0.78, `GB_OPACITY_FAR` 0.85 to 0.62 (the shader-constant patcher) |
| Relief under the tints | the colour map | Lambert shading of the smoothed heightmap (light from the north-west at 40°), strength 0.35, land only |
| Kingson's orange patch and the salt flats reading as other realms (b32 d21) | the colour map | oranges damped 0.60 (C2 0.35); every colour patch blended 55% toward its surroundings' colour (sigma 20 px), brightness kept, colour lifted 1.15 |
| A clear storybook sea | the water colour maps | the open sea pulled 35% toward (30, 96, 150) before the turquoise band |
| Realm borders as inked lines | `map/terrain/border_country_0..2.dds` | a generated cream line with uneven sepia ink edges (`border_country_ink-v1`), cut to the game's strip (line rows 40 to 87 of 128, ends joined) |
| The realms' names in a serif face | the bitmap font `tahoma_60` (`gfx/fonts/hoi_mapfont4`, Tahoma) | `interface/zz_zin_map_names.gfx` points it at the mod's Cormorant title face `gfx/fonts/zin_title` |

Not in C3: state and province borders keep the game's strips; a dark brown map lettering with a light halo (as the concept has it) needs its own font atlas from the kit lane.

**Slot:** `ready_calls/c3/c3_slot.sh` (build, border strips, overlay at the same path). The colour-map put for C3 is `ready_calls/c3/c3_colormap_put.sh`.

## C3b: the near-zoom faults of run b33, and the look in the build (19 November 2026)

Run b33 (C3 over write 4) showed round 3 working at middle and far zoom (d21, d32, d4). Three faults at near zoom (d24) are corrected:

| Fault | Cause | C3b |
| --- | --- | --- |
| A regular diagonal weave on bright green ground (K198) | A tile repeats every 20 map px, about 52 screen px at near zoom, so any shape about a sixth of a tile wide repeats visibly. Rendered all 16 tiles at that repeat: slots 2 (the weave), 5, 7, 8 (ripples that read as parallel lines) and 15 showed it. | Every tile keeps only its fine grain: shapes larger than sigma 10 px of 512 are taken out, spread 0.055. |
| Loud orange ground with hard edges (the salt flats at near zoom) | A tile's own strong colour draws the terrain border as an edge. | Every tile keeps little colour of its own (0.30, the oranges 0.15 to 0.22), so the colour map and its relief lead and the terrain borders no longer show. |
| A pink scalloped ribbon and a cream band as the realm border | Two strips. The cream band was C3's realm-border strip (its wobble repeated along the line). The pink saw-toothed ribbon is the game's own impassable-border strip (`border_impassable_0..2.dds`) on the Wall's impassable rows round Kingson; run b34 shows it unchanged, while the realm borders draw the ink strip in its own colour. | The realm border: a new generated strip (`border_country_ink-v2`), one dark sepia ink line of even width, its light glow faded to 0.30 alpha after the strip's geometry is measured. The impassable strip still needs a strip of its own (open). |

**In the build:** `tools/content/data/map_look.json` is `"enabled": true` with look `c3`. `modules/map_look.mjs` writes:
- the tiles from `art/source/map_look/c3/tiles`;
- full mips, the grade tables and the night patch;
- the fill constants (`constants.fxh`);
- the border strips from `art/source/map_look/c3/border_country.png` (A8R8G8B8, the game's format);
- `interface/zz_zin_map_names.gfx`.

The colour map's relief, calmed patches and clear sea go in through `ready_calls/c3/c3_colormap_put.sh`.

**The night (b33 d4):** the night side is drawn by `NIGHT_OPACITY` in `standardfuncsgfx.fxh` (the look sets 0.6; the game's is 0.85, and the owner's night ruling (a) stands). Lifting it further is one constant. It is left as it is until the owner says.

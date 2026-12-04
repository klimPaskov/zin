# The Woven World, tranche T1: the 16 stitch tiles, on paper

**Status: proposed, 18 November 2026. Nothing is generated or built.**
**Basis:** K136 (direction C) under K130; `docs/plans/map_style/proposal.md` 5C.2 and 5C.5, tranche T1; what tranche T0 measured (`docs/plans/map_style/t0/README.md`).
**Disposition:** queued until the T0 captures answer question 1 of 5C.6 (how strong the weave is), because that answer sets the thread count, the contrast and the mips of every tile below. No image is requested before it.

## What the map uses today (measured on `map/terrain.bmp`, 18 November)

The proposal's two sources disagreed (section 2 says six tiles, the remnant audit eleven indices). Measured: **eleven palette indices are in use, on nine atlas slots**; seven slots are free.

| Palette index | Kind (`00_terrain.txt`) | Atlas slot | Share of the land |
| --- | --- | --- | --- |
| 0 | plains | 1 | 42.3% |
| 6 | mountain | 11 | 22.3% |
| 3 | desert | 9 | 12.8% |
| 17 | hills | 2 | 9.6% |
| 1 | forest | 4 | 8.3% |
| 4 | forest (dense) | 5 | 1.4% |
| 13 | urban, spawns town sprawl | 10 | 1.0% |
| 16 | mountain, permanent snow | 11 | 0.8% |
| 19 | plains, permanent snow | 0 | 0.8% |
| 9 | marsh | 6 | 0.7% |
| 15 | ocean | 9 | (water) |

Free slots: 3, 7, 8, 12, 13, 14 and 15, reached by the indices 2, 18 (or 20, 27), 12, 7, 10, 8 and 31, which no pixel uses today.
Plains are over half the land in eight of the sixteen regions, so one plains tile would carry most of the map; that is why the plains get three stitches below.

## The 16 tiles

Slots already in use keep their kind, so the map needs no change for them. A tile marked "new index" needs pixels of `map/terrain.bmp` moved to an index that is unused today; that is a map-lane write through the map tool, by rules taken from the map's own data, rerun after every map write.

| Slot | Stitch (5C.2) | Carries | Map change |
| --- | --- | --- | --- |
| 1 | Meadow: laid work with a seed-stitch scatter. **The reference tile:** every other tile takes its thread count and phase from it. | plains (index 0) | none |
| 3 | Field strips: laid work in short blocks at right angles, the patchwork of the concept's vale | plains near towns and along great rivers | new index 2 |
| 7 | Steppe: long straight stitch, sparse couching | plains of the Lands of the Sun, Vindael and the South Lands' rim | new index 18 |
| 0 | Plain linen ground: the bare weave, few stitches | snow plains (index 19), where the engine lays its snow over it | none |
| 4 | Forest: verdure, small stitched tree motifs | forest (index 1) | none |
| 5 | Dense forest and jungle: the same motifs, closer and overlapping | dense forest (index 4) | none |
| 2 | Heath and hill: rows that bend over padded humps | hills (index 17) | none |
| 11 | Rock: walnut chevron peaks in rows | mountain (indices 6 and 16) | none |
| 13 | High rock with wool crests: larger chevrons, an undyed crest stitch | mountain above the snow line's lower edge | new index 10 |
| 9 | Sand: dune lines in stem stitch | desert (index 3); the sea floor under index 15 is not seen | none |
| 6 | Marsh: upright reed stitch over open linen | marsh (index 9) | none |
| 10 | Town: stitched roofs and a wall line | urban (index 13), if question 5 removes the 3D sprawl; otherwise plain meadow | none |
| 12 | Ice: pale, close satin stitch with a glint thread | the Long Ice and the Cold Lands' ice fields | new index 7 |
| 14 | Black wool: dense dark laid work, almost no linen | the Dark Lands and the Nether | new index 8 |
| 15 | Madder basalt with a couched gold lava thread | the Ember Lands' mountains | new index 31 |
| 8 | Moss and loam with a glint thread | the Magical Lands' forest floor | new index 12 |

Gold thread appears in three tiles only (ice glint, lava, moss glint); their normal maps carry specular in the alpha there and nowhere else (5C.2).

## Order of generation

By how much of the map and of the acceptance captures each tile carries, so that a stop after any step leaves a usable atlas (unfinished slots keep the T0 weave):

1. **Meadow (slot 1).** The reference: its row period and phase are measured first, and every later crop is aligned to it (5C.3 step 3).
2. Rock (11), then forest (4), hill (2) and sand (9): with meadow these five cover 96% of the land.
3. Field strips (3), dense forest (5), marsh (6), plain linen (0), high rock (13): the concept scene round Parim is then complete.
4. Town (10), once question 5 is answered.
5. Steppe (7), then the four regional tiles: black wool (14), madder basalt (15), moss and loam (8), ice (12). These wait for the map-lane index write.

Sixteen pictures if each is accepted at the first try; T0 took three candidates for the weave to get one that passed the seam limits, so plan on about 30 requests, three at a time.

## What tranche T0 fixed for all of them

- **Route:** `hoi4_imagegen`, `hoi4.image_interface`, family `gui_texture`, kind `background`, `chatgpt_login`, gpt-6-luna, concept C as the only style anchor (`style_mode` replace, `style_pack` none), canvas 1024 x 1024. The tool returns 1254 x 1254, opaque.
- **Brief form that worked:** a seamless swatch seen from straight above, filling the image, "pure greyscale, average brightness middle grey", "about N rows from top to bottom", flat shadowless light, and "take only the needlework technique from the style anchor".
- **Neutral grey:** the dye comes from the colour map, so every tile is grey with a mean of 128. A motif is drawn in relief and thread direction, never in colour.
- **Code only crops, resizes and converts:** a crop of whole thread rows with the best seams (`t0_tiles.py`, about 45 seconds), grey with a set mean and spread, normals from luminance, mips per tile.
- **Limits met by T0's tile:** seam excess 10 at source size and 12 at 512 px; spread over whole thread rows at most 4. A motif tile adds: no motif larger than a quarter of the tile (5C.3 step 4).
- **Headers** are taken verbatim from the game's own atlas files.

## What question 1's answer changes

| Answer | Thread rows per tile | Contrast (spread of 255) | Mips | Motifs |
| --- | --- | --- | --- | --- |
| (a) bold up close, fading by mid zoom (the default) | 27, T0's fine weave | 22, T0's value, or as the near capture reads | plain box mips: the weave fades by itself | small, a sixth of the tile or less |
| (b) a coarse weave at every zoom | 12, T0's coarse weave | 22 at level 0 and held in the lower levels | authored mips that keep their contrast, only if P1 shows the engine uses them | fewer and larger, up to a quarter of the tile |
| (c) only a faint cloth grain | 27 | about 10 | plain box mips | none in the tiles; forests and peaks are carried by the dye map alone |

The overlay strength (0.75 or 0.9, the north and south halves of the T0 pictures) is settled in the same look and is one constant, not a property of the tiles.

## Open before T1 starts

- **The owner's answers** to questions 1 and 5 of 5C.6, from the T0 pictures.
- **Probe P1** (authored mips), which decides whether answer (b) can be built without a shader patch.
- **The rules for the seven new indices** (which pixels become field strips, steppe, high rock, ice, black wool, madder basalt and moss). They are proposed to the lead with a picture before any map write; the regional ones follow the geography model's regions, the others the map's own rivers, towns and heights.
- **Who owns the land colour map** (the map tool writes it today, the dye map is builder code): the lead's open point from 5C.7, unchanged.

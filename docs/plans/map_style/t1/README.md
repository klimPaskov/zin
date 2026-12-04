# The Woven World, tranche T1: the reference weave, and two proposals

**Status: three candidates generated and cut on 18 November 2026; not yet seen in the game.**
**Basis:** K136 under K130; `docs/plans/map_style/proposal.md` 5C; what the T0 run showed (`docs/plans/map_style/t0/README.md`, "What the run showed"); the lead's go of 18 November 2026 for three reference-weave requests and a short look before the other 15 tiles.
**Disposition:** the choice of reference is the lead's and the owner's. The three pictures and their provenance lines are ready, and are committed to `art/source` on the lead's OK (the lead-hold rule).

## Why a new reference

In the T0 run the weave read as ploughed corduroy at close zoom: 12 to 17 px ribs, all running one way, with each row a deep furrow. Three causes:
- 27 rows to a tile;
- a normal strength of 2.2;
- the Linux profile draws the `_1` atlas (texture quality Medium), so every picture showed the 256-texel level.

The new references ask for crossing threads, about 50 rows, and low relief. They are cut with half T0's normal strength.

## The three candidates

All three were generated through `hoi4_imagegen` (`gui_texture`, kind `background`, `chatgpt_login`, gpt-6-luna at high effort), with concept C (now `art/source/design_refs/map_style_concept_c_woven_world-v1.png`) as the only style anchor. There was no warning from the sign-in or the rate.

`t1_ref.py` cuts each one: its repeat from the picture's own 2D autocorrelation, then the most whole repeats each way whose edges wrap with a seam excess of at most 8, then grey at mean 128 with a spread of 20, the 512 and 256 levels, and normals at strength 1.1.

| Candidate | What it is | Repeat (px) | Repeats in a 512 tile | Seam excess, source and 512 (limit 10, 12) | Spread over whole repeats (limit 4) |
| --- | --- | --- | --- | --- | --- |
| `ref_weave_tabby` | plain tabby weave, over one and under one | 52 x 52 (two threads) | 22 x 23 (about 45 threads) | 4.2 and 1.0 | 1.3 |
| `ref_weave_couched_lattice` | laid wool rows held by a diagonal couching lattice | 126 x 122 (one diamond) | 9 x 9 diamonds over about 45 rows | 7.9 and 2.8 | 0.6 |
| `ref_weave_tent_stitch` | slanted tent stitch in offset rows, a fine twill | 209 x 35 | 5 x 31 rows | 3.5 and 0.1 | 1.1 |

All pass the seam and wallpaper checks of 5C.3.

## The preview at the 256-texel level

`docs/assets/map_style/t1/ref_weave_preview.png` shows, at the camera's floor (d1's scale, about 19.6 screen px to a map px) and at the start camera (d00's scale, about 3.4):
- the game's own picture from the T0 run;
- the T0 tile rendered by the stand-in;
- the three candidates.

**How the stand-in works:**
- the tile's 256 level times two flat field dyes (meadow on the left, weld gold on the right), through the shader's `GetOverlay` at 0.9;
- lit by the tile's own normal, then the T0 day grade, at the mip level the shader asks for;
- the light's gain is fitted so the T0 tile's render matches the game's d1 (high-pass spread 24.7 against the game's 24.9).

At mid zoom it shows about a third less texture than the game (13.6 against 20.2 for T0). It has no relief, tilt, fog or country colour.

**Reading:**
- **Camera floor:** all three lose the corduroy, and the ribs are about half T0's size.
  - The tabby reads as a fine canvas.
  - The couched lattice reads most like the concept's laid-and-couched fields: fine rows under a quiet diamond lattice.
  - The tent stitch is a plump diagonal twill, the busiest of the three.
- **Start camera:** all three fade to a faint grain, which is answer (a) of question 1 ("bold up close, fading by mid zoom").
  - High-pass spread: tabby 7.5, lattice 6.0, tent stitch 9.2, against T0's 13.6 in the stand-in.

**Recommendation:** the **couched lattice** as the reference (meadow, slot 1), because it is the concept's own technique and the calmest at mid zoom. The **tabby** is the plain linen ground (slot 0) and the fallback if the lattice reads as quilting in the game. The **tent stitch** is kept for heath and hill (slot 2), where a diagonal suggests slope.

Every other tile of T1 takes its row count from the chosen reference (5C.3 step 3).

## The short look before the other 15

One boot, built the T0 way, with no other change. The overlay is built once the reference is chosen:
- the three candidates in three atlas slots;
- terrain indices that put each round Parim: lattice west, tabby east, tent stitch south of the lake;
- the T0 dye, grade and cord;
- the probes moved where they can be read at close zoom.

It can also carry P1 (below).

## Proposal 1: the night side's hard edge

The shader draws night with named constants in `gfx/FX/standardfuncsgfx.fxh`, which the T0 patcher already handles:
- `FEATHER_MIN` and `FEATHER_MAX` (−0.01 and 0.01 on the sun's dot product: a twilight band about 16 map px wide, hard on a 5,120-px map);
- `NIGHT_OPACITY` 0.85 and `NIGHT_DARKNESS` 0.5 (the darkest night is about 0.58 of the day's brightness, desaturated);
- `GMT_OFFSET` 2793, vanilla's meridian for a 5,632-wide map.

The `DAY_NIGHT_FEATHER` define is not what draws the band.

**(a) A wide candle-lit dusk** (recommended, matching question 4's answer (a)):
- `FEATHER_MIN` and `FEATHER_MAX` at −0.25 and 0.25, a twilight band about 410 map px wide;
- `NIGHT_OPACITY` 0.6 and `NIGHT_DARKNESS` 0.7, so the darkest night keeps about 0.82 of the day's brightness;
- `GMT_OFFSET` 2560 in the shader and the define, half the map's width as `map_derived.json` already decided.

The night grade stays the job of T4's warm tables.
- **Cost:** a second include patched by the same patcher (one file, five named lines, hash recorded), no art, one look to judge.

**(b) No night:** `NIGHT_OPACITY` 0, and `CITY_LIGHTS_INTENSITY` 0 in `constants.fxh`, because town lights follow the night factor and would glow on a lit map.
- **Cost:** the same patch. It loses the candle-lit night and the town glints, and needs no function patch.

Both are single constants and can be undone with one line.

## Proposal 2: the demilitarized outline

The engine draws the outline round demilitarized states as the border shader's selection pulse, across the whole width of the state-border strip.
- **Its colour:** the define `BORDER_COLOR_DEMILITARIZED` (1.0, 0.06, 0.0, 0.9).
- **Its width** comes from the pulse's formula in `border.shader` (`0.8 - abs(uv.x - 0.5)`, which covers the whole strip), so no define narrows it.

**Proposed:**
- **Colour:** madder `(0.55, 0.16, 0.09)` at opacity **0.45**, in `zin_graphics_defines.lua`.
  - The pulse adds its colour to the strip, and its alpha is the pulse less 0.2, so the outline becomes a faint dull madder wash at about a quarter of today's strength.
  - The gold cord keeps its colour where the two meet, and the outline still says "a treaty state".
- **Width:** later, a T6 function patch of the pulse's 0.8 to about 0.3, which keeps it to the strip's middle (about 7 px at close zoom instead of 20). Only with the owner's agreement, like every function patch.
- **Cost:** one define line now; the width waits for T6.

## P1 at high texture quality

`docs/plans/map_style/capture_p1/` (index.txt, cmd-1 to cmd-14, written by `commands.py`) uses the full T0 overlay, with the profile set to High texture quality for the run:
- eight single wheel steps in with the pointer on the probe (the engine zooms towards the pointer, so the probe stays in view);
- back out, four steps out, and the air mode.

About 4 minutes after `d00`. Each picture's probe colour names the level sampled.

## Files

- `t1_ref.py`: the cut and the preview.
- `provenance_lines.py`: the provenance lines for every map-style generation (T0, T1 and the concept), from the image tool's ledger.
- Pictures:
  - the raw candidates in `art/source/map_style/t1/` and `art/source/map_style/t0/`;
  - the concept in `art/source/design_refs/`;
  - tiles, their 256 level and the preview in `docs/assets/map_style/t1/`.

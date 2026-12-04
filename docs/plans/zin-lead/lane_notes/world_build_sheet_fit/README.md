# World-build's sheet fit, handed to map-relief (27 Nov)

Text outputs only: no pixels of the owner's original are in this folder, and none may be put here. The original is read only through temporary crops that are deleted at once.

## Coordinates

- The original is one mosaic, 17520 x 12720 px. The game map is 5120 x 2560.
- `tools/content/data/geography/import/aoaz.sheets.json` holds 12 sheets: box, anchor, target and scale, all normalised.
- `docs/generation/name_assignments.json` gives each label's `sourcePosition` in normalised mosaic coordinates. Ignore its state and province ids: they come from an older map.
- The nominal transform is `map = target + (mosaic - anchor) * scale`, in normalised map coordinates. `fit.py` implements it as `apply`, and the sun sheet carries its own affine.

## Two fits

1. **The survey's tile registration** (`tiles.py`, `register.cs`, `registration.tsv`).
   - Each sheet is cut into about 2500 px tiles: 44 in all, listed in `tiles.json`.
   - Each tile is placed by the nominal transform, then searched over shift, scale (0.8 to 1.2) and rotation (-8 to 8 degrees) against the game's land and sea.
   - The score is balanced accuracy (the mean of land recall and sea recall), so 0.5 is chance. The `nominal_iou` and `final_iou` headers are misnamed: both hold this score.
   - The transform is `Fwd()` in `register.cs`. It turns the tile by `rot_deg` round its own centre `oc`, scales by `scale` (game px per mosaic px), and shifts it to the nominal centre `c` plus (`dx`, `dy`) game px.
   - 17 tiles registered at 0.75 or above, and these are the ones to trust:

     | Sheet | Tile: score |
     | --- | --- |
     | middle | 0_0: 0.90, 0_1: 0.88, 1_0: 0.82, 1_1: 0.87 |
     | dark | 0_1: 0.77 |
     | mag | 0_1: 0.83, 1_0: 0.84, 2_0: 0.79 |
     | edv | 0_0: 0.76 |
     | north | 0_1: 0.83, 1_1: 0.75 |
     | tritons | 0_1: 0.80, 1_1: 0.83 |
     | sun | 0_1: 0.91, 1_0: 0.85, 1_1: 0.84 |
     | east | 1_2: 0.75 |

     Even these rose from about 0.5 to 0.8 through a search over thousands of placements, so part of the gain may be fitting noise. None was checked against an independent landmark: check each against two or three coast landmarks before use.
   - These 27 failed or were rejected, and have only nominal positions:
     - every cold and west tile
     - most east tiles
     - dead_0_0, risle_0_0, dark_0_0, mag_1_1, mag_2_1
     - edv_0_1, edv_1_0, edv_1_1
     - north_1_0, tritons_0_0, tritons_1_0, sun_0_0
     - mag_0_0 and cold_0_1, rejected as one-sided
   - Nominal positions on the east, cold, west and sun sheets may be off by 90 to 160 px. A per-sheet least-squares affine from hand-matched points is in `affine_fits.json` (`lsq.py`, `fit2.py`). `med` and `mx` are its residuals in game px. Dead's affine is 41/90 px; dark's 415/698 px is useless.
2. **My own Dead Lands fit**, which gave about 25 px against the coast.
   - I fitted a single crop by hand-matched coast points, not by the tile search.
   - The crop was the box [0.800, 0.805, 0.942, 0.995] of the mosaic, read at 1400 px wide.
   - Crop pixel to game pixel: `x = 2849.3 + 0.2597 * cx`, `y = 2038.0 + 0.2594 * cy`.
   - Over labels, `map = target + (mosaic - anchor) * scale` with the dead sheet's own values agreed with that crop to about 25 px once the crop was used. The tile search failed on this sheet (dead_0_0 scored 0.73), so for small isles, fit by hand per crop rather than trusting a tile score.

## Other files

- `relief_features.json`: the survey's 47 features in your format: 38 ridges, 4 peaks (`purple_mountain_peak` near 3216, 1225), 4 isles and 1 chain. Isle outlines are a convex hull of a star outline, so their coasts are too simple.
- `small_realms.json` and `realms_reg.tsv`: 75 small realms drawn on the original, with registered or nominal positions and the holding state at that point. 44 of them are nominal.
- `relief_lines.tsv`, `isle_check.tsv`, `skipped.tsv`: lines, isle presence, and the features skipped by kind.
- The Dead Lands features are in the repo: `docs/plans/world_build/features/features_dead_lands.json` (Netherrous Island, the Road to the Nether chain, the seven Death Islands).
  - Answer 258 rejects their simple shapes: no hexagons or circles. Every isle needs a natural, irregular coast and varied sizes.
  - Answer 259 moves the Netherrous Island far south-west of the Nether. I am redrawing both.
- `register.cs` hard-codes my scratch folder as `D`. Point it at your own folder and your own temporary crops.

# Map relief: state and files for the world-build lane (27 November 2026)

Written by the map-relief lane. Full record: `docs/plans/map_relief/prototype.md` (sections E4, R, P2 to P6).
Nothing here is in the repository's `map/`; every relief file lives on the scratch copy `C:\zmap\relief\` (about 2.4 GB) and was only ever booted as an overlay on the Linux copy.

## What the owner has chosen and what is still open

- E4 is the accepted relief shape: Kingson rebuilt with an irregular rim, saddles, a tilted floor and streams (`scripts/relief_e4.py`, `wall_d.KINGSON_V2`).
- The owner chose "Stronger relief" (answer 123): E4's land shapes stay, and the mountains and valleys must read much more strongly at mid and near zoom (toward K201).
- Two stronger-relief candidates were built on E4, V6 and V7. Their game look comparison is what my reshoot is finishing; the owner has not picked one yet. V6d frames are shot; V7d needs one more boot.
- V6 and V7 share one heightmap (E4A, which is the same bytes as E4B). They differ only in the colour map: V6 keeps the edge band's colour map, while V7 has E4's own hill shading baked into it.

## Files

| What | File on C:\zmap\relief\ | sha256 (first 8) | Made by |
|---|---|---|---|
| E4 heightmap | `heightmap_candidate_E4.bmp` | 65e7d50b | `scripts/relief_e4.py` |
| E4 rivers (both V6 and V7 use them) | `rivers_E4.bmp` | 44b55f57 | `scripts/rivers_e.py` |
| V6/V7 heightmap (amplified E4) | `heightmap_candidate_E4A.bmp` (= E4B) | f018c6eb | `scripts/amp_relief.py E4 E4A E4B` |
| V7 colour map (E4 shading baked in) | `colormap_E4B.dds` | 929f5104 | `scripts/relief_colormap.py E4B` |
| V6 colour map (edge band's) | `overlay_V6/files/map/terrain/colormap_rgb_cityemissivemask_a.dds` | 0749e8fe | edge band |
| Complete V6 / V7 map sets | `overlay_V6/files/map/`, `overlay_V7/files/map/` | — | `scripts/build_overlay.py` (`GROUND_FROM=overlay_E4 TERRAIN_TAG=E4 RELIEF_S=0.20`) |

Each complete set holds heightmap, world_normal, rivers, terrain.bmp, trees.bmp, definition.csv, buildings.txt, unitstacks.txt, strategicregions and the colour map. In those overlays, terrain.bmp, definition.csv, the province map and the states are still E's (the edge band's 117 states), not the regrown states. So the world-build lane should take the relief layers (heightmap, normal map, rivers, colour map) and regenerate everything that depends on provinces and states from its own map.
The unit and building heights in `buildings.txt` and `unitstacks.txt` were recomputed for the amplified heightmap; with new provinces they must be recomputed again.

## Not to carry over

- The overlays' TEST ONLY render settings (`gfx/FX` NO_NIGHT, GB_OPACITY 0 and the SUN_HEIGHT and AMBIENT defines) are look aids, not proposals for the mod.
- Code-drawn ink is forbidden (K152). V7's colour map does carry ink: generated hachure stamps (`docs/assets/map_relief/source_png/ink_hachure_atlas_bold-v1.png`, sha256 46b02cb5…) placed by `ink_stamps.py` on E4's heights (`relief_colormap.py E4B --no-clean --ink E4`). V6 has no ink. (Corrected 27 November: an earlier version of this note said neither had ink.)

## Contact

Ask the map-relief lane (the lead knows it) for any file, hash or script detail; I can also copy files into a folder you name.

## Pilot-root versions (27 November 2026, for the world-build lane)

`scripts/pilot_relief.py` built the relief layers on the pilot root's heightmap (C:/zpilot/mods/zinpilot/map/heightmap.bmp, E4 plus 1,727 px of new land in x 328 to 752, y 2174 to 2486) into `C:\zmap\relief\world\`; record `world\pilot_relief.json`.
elief\world\`; record `world\pilot_relief.json`.
- `heightmap_E4A_pilot.bmp` (2f4657c5…): equal to E4A outside the new land.
- `world_normal_E4A_pilot.bmp` (65a902bd…): build_overlay.py's code (checked: it reproduces V6's normal map from E4A exactly); 1,590 half-size px changed, all in the box.
- `colormap_V6_pilot.dds` (6082d5f8…): V6's colour map with 432 half-size px of new land filled from the nearest old land colour; equal to V6's elsewhere.
- `colormap_E4B_pilot.dds` (b179ed18…): V7's recipe on the filled V6 map and the amplified pilot heightmap, ink on E4's heights (no stamp moves; the new land gets none); 1,383 half-size px differ from V7's, all in the box.
The fill is a flat nearest colour, so a few new isles read slightly brighter yellow than their neighbours; the ground classes of the new land are the world build's.

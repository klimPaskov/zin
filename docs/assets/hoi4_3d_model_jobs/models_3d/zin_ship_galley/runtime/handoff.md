# Runtime handoff: zin_ship_galley

Nothing from this job is installed in the mod yet. The ZIN lead installs it, with its manifest lines, in one apply.

## Consumers

- Files: `gfx/models/units/zin/zin_ship_galley/` (mesh, three DDS textures, `zin_ship_galley_idle.anim`, `zin_ship_galley.asset` with the animation block).
- pdxmesh `zin_ship_galley_mesh`, meshsettings `zin_ship_galleyShape`, animation id `idle` of type `zin_ship_galley_idle_animation` in `gfx/entities/zin_ship_galley.gfx`.
- Entities `zin_ship_galley_entity` (sub-unit sprite `zin_ship_galley` of `common/units/zin_ships.txt`, `active = no`) and `zin_hull_galley_entity` (hull `zin_hull_galley_1`), scale 1.3, in `gfx/entities/zin_ship_galley.asset`; the states follow vanilla's destroyer_entity.
- Skeleton: bones root and ship, locators front/back_moving_water_effect, miss_effect_locator1..6, hit_effect_locator1..2, collision box pCubeShape1.
- Aenor's start fleet (`history/units/AEN_world.txt`) holds two galleys.

## Evidence state

- Kit checks: `validation/` (unit file checks, registration checks against a copy of the mod, culled-pixel hole verdict).
- Reviews: fresh image-only reviews of the build renders; no in-game evidence yet. `job.yaml` keeps `runtime.in_game_evidence = null` until the isolated Linux capture.
- Not in this job: sounds, bespoke counter icons, any wiring of the galley entities to a live unit beyond the existing inactive sub-unit.

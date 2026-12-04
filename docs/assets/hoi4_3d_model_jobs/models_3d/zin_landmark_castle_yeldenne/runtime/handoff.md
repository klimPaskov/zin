# Runtime handoff: zin_landmark_castle_yeldenne

Nothing from this job is installed in the mod yet. The ZIN lead installs it, with its manifest lines, in one apply.

## Consumers

- Files: `gfx/models/buildings/zin_landmarks/zin_landmark_castle_yeldenne/` (mesh, three DDS textures, `zin_landmark_castle_yeldenne_idle.anim`, `zin_landmark_castle_yeldenne.asset` with the animation block).
- pdxmesh `zin_landmark_castle_yeldenne_mesh` and meshsettings `zin_landmark_castle_yeldenneShape` in `gfx/entities/zin_landmarks.gfx` (shader PdxMeshAdvancedSnow), animation id `idle` of type `zin_landmark_castle_yeldenne_idle_animation`.
- Entity `building_zin_landmark_castle_yeldenne` in `gfx/entities/zin_landmarks.asset`, scale 0.29, state `idle` with `animation = "idle"`.
- Building `zin_landmark_castle_yeldenne` in `common/buildings/02_zin_landmarks.txt` on spawn point `zin_landmark_spawn`; raised once by `common/on_actions/zin_landmarks.txt` (on_startup) in state 315 (history/states/315-Castle of Yeldenne.txt), province 1010, the state's victory-point province; the map row is x 962, y 11.0, z 2317.
- Site rule (tools/zin3d_surfaces/install_landmarks.py `resolve_site`): the state is the one `history/states/<id>-Castle of Yeldenne.txt` listed in `.hoi4-agent-world.json`; the province is its first victory point; the position is the land pixel of that province farthest from its border in `map/provinces.bmp`, z = map height minus pixel row, y = `map/heightmap.bmp` value / 10. Resolved again whenever the map is rewritten; the resolved values are recorded in `docs/plans/zin-3d-surfaces/sites_resolved.json`.
- Localisation `localisation/english/zin_landmarks_l_english.yml`.

## Evidence state

- Kit checks: `validation/` (unit file checks, registration checks against a copy of the mod, culled-pixel hole verdict).
- Reviews: fresh image-only reviews of the build renders; no in-game evidence yet. `job.yaml` keeps `runtime.in_game_evidence = null` until the isolated Linux capture.
- Not in this job: sounds, counter icons, any wiring of the galley entities to a live unit beyond the existing inactive sub-unit.

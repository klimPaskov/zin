# Runtime handoff: zin_landmark_castle_yeldenne

Nothing from this job is installed in the mod yet. The ZIN lead installs it, with its manifest lines, in one apply.

## Consumers

- Files: `gfx/models/buildings/zin_landmarks/zin_landmark_castle_yeldenne/` (mesh, three DDS textures, `zin_landmark_castle_yeldenne_idle.anim`, `zin_landmark_castle_yeldenne.asset` with the animation block).
- pdxmesh `zin_landmark_castle_yeldenne_mesh` and meshsettings `zin_landmark_castle_yeldenneShape` in `gfx/entities/zin_landmarks.gfx` (shader PdxMeshAdvancedSnow), animation id `idle` of type `zin_landmark_castle_yeldenne_idle_animation`.
- Entity `building_zin_landmark_castle_yeldenne` in `gfx/entities/zin_landmarks.asset`, scale 0.29, state `idle` with `animation = "idle"`.
- Building `zin_landmark_castle_yeldenne` in `common/buildings/02_zin_landmarks.txt` on spawn point `zin_landmark_spawn`; raised once by `common/on_actions/zin_landmarks.txt` (on_startup) in state 375 (province 1023).
- Localisation `localisation/english/zin_landmarks_l_english.yml`.

## Evidence state

- Kit checks: `validation/` (unit file checks, registration checks against a copy of the mod, culled-pixel hole verdict).
- Reviews: fresh image-only reviews of the build renders; no in-game evidence yet. `job.yaml` keeps `runtime.in_game_evidence = null` until the isolated Linux capture.
- Not in this job: sounds, bespoke counter icons, any wiring of the galley entities to a live unit beyond the existing inactive sub-unit.

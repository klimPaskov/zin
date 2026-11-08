# Runtime handoff: zin_landmark_parim_palace

Nothing from this job is installed in the mod yet. The ZIN lead installs it, with its manifest lines, in one apply.

## Consumers

- Files: `gfx/models/buildings/zin_landmarks/zin_landmark_parim_palace/` (mesh, three DDS textures, `zin_landmark_parim_palace_idle.anim`, `zin_landmark_parim_palace.asset` with the animation block).
- pdxmesh `zin_landmark_parim_palace_mesh` and meshsettings `zin_landmark_parim_palaceShape` in `gfx/entities/zin_landmarks.gfx` (shader PdxMeshAdvanced), animation id `idle` of type `zin_landmark_parim_palace_idle_animation`.
- Entity `building_zin_landmark_parim_palace` in `gfx/entities/zin_landmarks.asset`, scale 0.27, state `idle` with `animation = "idle"`.
- Building `zin_landmark_parim_palace` in `common/buildings/02_zin_landmarks.txt` on spawn point `zin_landmark_spawn`; raised once by `common/on_actions/zin_landmarks.txt` (on_startup) in state 1060 (province 8584).
- Localisation `localisation/english/zin_landmarks_l_english.yml`.

## Evidence state

- Kit checks: `validation/` (unit file checks, registration checks against a copy of the mod, culled-pixel hole verdict).
- Reviews: fresh image-only reviews of the build renders; no in-game evidence yet. `job.yaml` keeps `runtime.in_game_evidence = null` until the isolated Linux capture.
- Not in this job: sounds, bespoke counter icons, any wiring of the galley entities to a live unit beyond the existing inactive sub-unit.

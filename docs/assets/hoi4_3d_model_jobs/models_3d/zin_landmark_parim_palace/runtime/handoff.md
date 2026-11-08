# Runtime handoff: zin_landmark_parim_palace

Nothing from this job is installed in the mod yet. The ZIN lead installs it, with its manifest lines, in one apply.

## Consumers

- Files: `gfx/models/buildings/zin_landmarks/zin_landmark_parim_palace/` (mesh, three DDS textures, `zin_landmark_parim_palace_idle.anim`, `zin_landmark_parim_palace.asset` with the animation block).
- pdxmesh `zin_landmark_parim_palace_mesh` and meshsettings `zin_landmark_parim_palaceShape` in `gfx/entities/zin_landmarks.gfx` (shader PdxMeshAdvanced), animation id `idle` of type `zin_landmark_parim_palace_idle_animation`.
- Entity `building_zin_landmark_parim_palace` in `gfx/entities/zin_landmarks.asset`, scale 0.27, state `idle` with `animation = "idle"`.
- Building `zin_landmark_parim_palace` in `common/buildings/02_zin_landmarks.txt` on spawn point `zin_landmark_spawn`; raised once by `common/on_actions/zin_landmarks.txt` (on_startup) in state 1034 (history/states/1034-Parim.txt), province 8570, the state's victory-point province; the map row is x 3060, y 11.7, z 1099.
- Site rule (tools/zin3d_surfaces/install_landmarks.py `resolve_site`): the state is the one `history/states/<id>-Parim.txt` listed in `.hoi4-agent-world.json`; the province is its first victory point; the position is the land pixel of that province farthest from its border in `map/provinces.bmp`, z = map height minus pixel row, y = `map/heightmap.bmp` value / 10. Resolved again whenever the map is rewritten; the resolved values are recorded in `docs/plans/zin-3d-surfaces/sites_resolved.json`.
- Localisation `localisation/english/zin_landmarks_l_english.yml`.

## Evidence state

- Kit checks: `validation/` (unit file checks, registration checks against a copy of the mod, culled-pixel hole verdict).
- Reviews: fresh image-only reviews of the build renders; no in-game evidence yet. `job.yaml` keeps `runtime.in_game_evidence = null` until the isolated Linux capture.
- Not in this job: sounds, counter icons, any wiring of the galley entities to a live unit beyond the existing inactive sub-unit.

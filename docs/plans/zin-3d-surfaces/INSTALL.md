# Installing the surface models (Castle of Yeldenne, Golden Court of Parim, Galley of Aenor)

The files are built and staged outside the mod; nothing is installed.
The ZIN lead installs them in one apply, then runs the content build, which classifies `gfx/models/buildings/zin_landmarks/<id>/*` by the `landmark_model` rule in `tools/content/data/assets/families.json` and finds the job roots `docs/assets/hoi4_3d_model_jobs/models_3d/<id>/` (tracked).

## Where the ready tree is

`C:\Users\klimp\zin-3d-surfaces-staging\files\` holds the exact mod-file layout (gfx/models, gfx/entities, common/buildings/02_zin_landmarks.txt, common/on_actions/zin_landmarks.txt, localisation, docs/plans/zin-3d-surfaces/buildings_rows.txt).
It is made by `ZIN_STAGE_ROOT=<folder> py -3.13 tools/zin3d_surfaces/install_landmarks.py <build dir>` and `install_surfaces.py <build dir>`; the build folders are castle_v14, palace_v18 and galley_v10 in `C:\Users\klimp\zin-3d-surfaces-staging\build\`.
The SHA-256 of every file is in `docs/assets/hoi4_3d_model_jobs/models_3d/<id>/export/export.json` and `manifest.md`; compare before copying.

## What the apply must do

1. Copy `files\` over the mod (every file is new; none replaces an existing one).
2. Add manifest lines the content build requires for the new files (the job roots are the provenance for the models; the mod's manifests need entries only where the build asks for them).
3. `common/buildings/02_zin_landmarks.txt` adds a spawn point `zin_landmark_spawn`; `buildings_rows.txt` holds the optional `map/buildings.txt` rows for the map generator (the on_startup effect raises the buildings once with automatic nudging until then).
4. The galley entities `zin_ship_galley_entity` and `zin_hull_galley_entity` belong to the inactive sub-unit `zin_ship_galley`; installing them wires nothing to a live unit.
5. Missing, not made here: the sub-unit counter `GFX_unit_zin_ship_galley_icon_medium` (the registration audit lists it).

## Checks already run on the staged files

Run against a minimal copy of the mod (`modcopy`), not against the live mod: the kit's `check_unit_files.py` with `--mod-root` per model (registration rules clean; the unit-animation rules UNIT-ANIM-STATIC and UNIT-ANIM-STILL fire on the static landmark clip and on the in-place ship bob, by design), the culled-pixel hole check (0 pixels, all three), a ray-cast back-face check from the map-camera angles (at most 30 of 82944 pixels on the palace close-up, 7 on the castle, 1 on the galley), and `.tools/audits/audit_asset_wiring_static.py` (no finding names a landmark mesh, entity, animation or texture; the galley sub-unit counter is the only galley finding).

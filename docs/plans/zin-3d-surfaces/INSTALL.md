# Installing the surface models (Castle of Yeldenne, Golden Court of Parim, Galley of Aenor)

The content builder ships the models: `tools/content/modules/landmarks3d.mjs` (wired in `build.mjs` after `buildUnits3d`) stages their files, entities, buildings, on_actions and localisation, and the apply writes them.
Nothing under `gfx/` is ever copied in by hand: files the builder does not stage are orphans for the asset gate.

## Where the files live

- The runtime files of each model (mesh, idle clip, three DDS textures) are tracked in its kit job root, `docs/assets/hoi4_3d_model_jobs/models_3d/<id>/runtime/shipped/` as `<name>.shipped` files (the suffix keeps their names from shadowing the staged `gfx/` files, which the asset check finds by file name), beside `files.json`, which records the size and SHA-256 of every file the model stages.
  The module stages them to `gfx/models/buildings/zin_landmarks/<id>/` (landmarks) and `gfx/models/units/zin/zin_ship_galley/` (the galley), refuses any file whose hash differs from `files.json`, and writes the clip `.asset` itself.
  The `landmark_model` rule in `tools/content/data/assets/families.json` classifies the staged landmark files and finds the same job roots as their provenance.
- `tools/zin3d_surfaces/ship_models.py <staged root>` fills the job roots from a staged tree.
  The staged tree is made outside the mod by `ZIN_STAGE_ROOT=<folder> py -3.13 tools/zin3d_surfaces/install_landmarks.py <build dir>` and `install_surfaces.py <build dir>` (the build folders hold the repacked meshes and PNGs); it is a development aid and the builder never reads it.

## Sites

The sites are not data: the module resolves them inside every build from the written map.
The state is the one `history/states/<id>-<name>.txt` for "Castle of Yeldenne" and for "Parim" (interim rule, see below); the province is that state's first victory point; the position is the land pixel of that province farthest from its border in `map/provinces.bmp` (the height above the sea is checked), so a new map write moves them with it.
The resolved sites and their `map/buildings.txt` rows are staged as `docs/design/landmarks/sites_resolved.json`; the module also stages `map/buildings.txt` itself (the written map's file without any earlier `zin_landmark_spawn` row, plus one row per landmark), because a building stands where that file puts its spawn point.
apply.mts lists `map/buildings.txt` among the shared world files, so the apply re-hashes it in the world manifest in the same transaction.
Interim rule and why: the key-sites trigger `zin_is_site_parim` (common/scripted_triggers/zin_aenor_court.txt) is still a pending stub (`always = no`, waiting for the key-sites table in modules/sites.mjs), so it names no state, and a rule that names nothing would be worse than the state file called "Parim".
Once the key-sites table lands it drives both landmark sites, so the castle and the palace read the same table as `zin_is_site_*` and there is one source; `resolveSite` then takes the state from the table and keeps the province and position rules.

## Notes

1. `common/buildings/02_zin_landmarks.txt` adds the spawn point `zin_landmark_spawn` (auto-nudging off, so the building keeps the resolved pixel), and `gfx/entities/zin_landmarks.gfx|asset` give it the entity `building_zin_landmark_spawn` on vanilla's placeholder spawn mesh, as vanilla's `building_landmark_spawn` has; the `on_startup` effect in `common/on_actions/zin_landmarks.txt` raises the buildings once, at the resolved province.
2. The galley entities `zin_ship_galley_entity` and `zin_hull_galley_entity` belong to the inactive sub-unit `zin_ship_galley`; staging them wires nothing to a live unit.
3. The galley's sub-unit counter `GFX_unit_zin_ship_galley_icon_medium` is already defined in `interface/zin_units.gfx`.
4. Test: `node --test tools/content/landmarks3d.test.mjs` after a build (hashes against the job records, unique textures, name wiring, sites on dry land away from the border, a brute-force check of the border-farthest pixel).

## Checks already run on the staged files

Run against a minimal copy of the mod (`modcopy`), not against the live mod: the kit's `check_unit_files.py` with `--mod-root` per model (registration rules clean; the unit-animation rules UNIT-ANIM-STATIC and UNIT-ANIM-STILL fire on the static landmark clip and on the in-place ship bob, by design), the culled-pixel hole check (0 pixels, all three), a ray-cast back-face check from the map-camera angles (at most 30 of 82944 pixels on the palace close-up, 7 on the castle, 1 on the galley), and `.tools/audits/audit_asset_wiring_static.py` (no finding names a landmark mesh, entity, animation or texture).

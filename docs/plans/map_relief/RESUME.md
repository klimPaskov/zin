# Map relief lane: resume note (29 November 2026, paused for essentials only until 5 December, owner answer 354)

Everything below is committed or in the scratch folder `C:\zmap\relief\`; nothing of this lane is running.
Take every heavy step only on the lead's "released" (one ZIN heavy job at a time), through `heavy-slot.sh` with an EXIT-trap release, and pass "released" to the lane the lead names.

## Open work, in order

1. **Playtest F10, the white water glare** (owner answer 277 does not apply; this is the playtest report's F10).
   - The glare reproduces on Linux only with the Windows game's map render (water reflections, bloom, shadows, `high_gfx_shaders`): `docs/plans/map_relief/scripts/winrender.py`, copied to `C:\zmap\relief\winrender.py` for the run script. The baseline capture `C:\zmap\relief\drive_F10base_wr\f4.png` shows the spot south of Daldar exactly as playtest 04.
   - Still to run: the F10a and F10b boots with that render. `cd /c/zmap/relief && WINRENDER=1 DSUF=_wr SKIP_V2=1 BOOTS="F10a F10b" MAXWAIT=3600 sh run_f10.sh` (about 1 hour; it takes the slot, sets and restores the profile settings, restores the Linux copy).
   - Before it: rebuild the overlays if the applied build changed (`python docs/plans/map_relief/scripts/f10_overlays.py`, then the stale-bytes fill; a `.zin-content.json` that differs from `C:\zmap\relief\overlay_F10base\content.json` means rebuild).
   - Then: side-by-side sheets of f3, f4 and d00 for the three (`f10_side_*.jpg` pattern), to the lead. F10a (spec-alpha floor 40) ships as one change, `seaAlphaCoast` 14 to 40 in `tools/content/data/map_derived.json` (the build writes the same DXT5 file); F10b (water colours toward vanilla) goes to the owner first because it changes the look.
2. **Relief V2 round 5** (owner answers 270 and 277: generated, sharp, real-looking).
   - Committed in 7b4beffbc: no short-wave uplift grain (round 3), light diffusion kd 0.01 with K 0.008, along-range troughs at 90 px that fade out 60 px inside a range, Magic Mountains rim 25 px.
   - Run the region test: `TAKEWAIT=3600 sh /c/zmap/relief/run_v2_test.sh` (about 10 minutes, no game). Judge `C:\zmap\relief\world\terrain_v2_test\v2_*_3x.jpg` against `round3\` (good dendritic interior, smooth flank band) and `round4\` (Hirolon's broken ring right, the Magic Mountains a hummock field).
   - Light parameter sweeps (no slot) are in the scratchpad pattern `v2_sweep*.py`; their sheets are in `C:\zmap\relief\world\terrain_v2_test\sweep\`.
   - When the 3x pictures are clean: a game capture of the test area, then the whole map with V2.
3. **Whole map with V2**, coasts, provinces and states unchanged; then `relief_features.py` with world-build's `docs/plans/world_build/features/features_dead_lands.json` and this lane's `features/features_*.json`; then `rivers_e.py`; then the ridge mask for world-build (`WB_RIDGES`: 8-bit, 5120 x 2560, crests above 127) with the heightmap path and sha256.
4. **The Magic Mountains decision** on the V2 terrain (`features_magical_lands_magic_mountains.json` holds the outline).
5. **Region pictures** redone on V2 terrain with the settled names (Skelthar Isles, Steldar, Retribution, Mine Den; Gerelon and Geelon two realms; Death Islands), no question lines.
6. **Place names**: world-build's `docs/plans/world_build/place_names/batch1.json` plus the 21 owner places, each an outline on the V2 relief, added to the geography model through its own pipeline (`name_table.mjs`, `repair_model.mjs`, `convert_for_import.mjs`, keeping `convert_for_import.test.mjs` green), then a check of the state names `tools/content/modules/world_names.mjs` makes.
7. **Climate** final rerun (`climate.py`) on the final heightmap and world-build's final regions and states.

## Facts learned this round

- `drive.sh`, `sweep.sh` and `run.sh` menu clicks follow build 07cd1de1e's menu (f985e010e, 918074124); recompute from `interface/frontendmainview.gui` after a menu change (README).
- WSL's `/mnt/c` can die mid-run (Input/output error); the remount and cleanup are in `tools/acceptance/README.md`, Troubleshooting.

## Where things are

Feature and proposal lists, label files and sheet fits: `docs/plans/map_relief/features/`, `docs/plans/map_relief/sheet_fits.json`. Scripts: `docs/plans/map_relief/scripts/`. Scratch: `C:\zmap\relief\` (run scripts `run_f10.sh`, `run_v2_test.sh`; overlays `overlay_F10base`, `overlay_F10a`, `overlay_F10b`; drives `drive_F10*`; `world\` with the pilot, clean-edge, weather_model and terrain_v2_test). The private drawing is read only into memory and deleted scratch crops; nothing derived from its pixels is in the repository.

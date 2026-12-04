# ZIN 3D units: quality rebuild brief (6 November 2026)

Status: brief for a new ZIN 3D session, requested by the owner through the coordinator session (`local_865279d6-c688-42ee-b393-30f05690ae1b`) after the owner rejected the first cut of the 3D units trailer for holes in the meshes and deformed animations. The previous 3D session (`local_b0af07f6-e263-4e71-ab75-37ab927f2f36`) stopped all paid Meshy steps and is writing a handover; it no longer fixes units.

## Read first

- The notes folder `C:\Users\klimp\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_865279d6-c688-42ee-b393-30f05690ae1b\`: `meshy-3d-handover.md`, `meshy-3d-units-workflow.md`, `meshy-credit-ledger.md` and `3d-route-changes.md`.
- The kit's `docs/3d-units.md` and the skill `hoi4-3d-model-pipeline`.
- The job folders `docs/assets/hoi4_3d_model_jobs/models_3d/*` and the shipped models in `gfx/models/units/zin/*`.

## Units in scope

Men infantry, elves warden, orcs warrior, dead revenant, troll brute, knights (horse and rider), elven archers, elven riders (steed and rider), grave riders (horse and rider), giant, yeti, ent.

## Quality bar

- Every unit looks as clean as a vanilla HOI4 unit, both at in-game zoom and in close-up.
- No holes, including flipped or one-sided faces.
- In no clip does anything stretch or collapse. Weights do not leak across body parts, nothing floats or clips, and the feet meet the ground.
- The rig fits each body type: rider and mount, giant, quadruped, ent.

## Owner rulings

- Every unit holds a weapon in hand. The giant's maul is in his hand.
- Every unit has its own animation clips, never shared with another unit in any state. Library presets are fine.
- The horses get three distinct Blender-authored gait sets.
- The approved per-unit clip table and weapon sheets A (Aenor) and B (elves) are in the previous session's notes. Sheet C has not been reviewed.

## Method

1. **Audit.** Audit every unit with contact sheets of every clip from several angles. Find the root cause of each kind of defect before fixing it, and use free Blender repairs first. Never lower a threshold to make a check pass. Look again at the raised open-edge limits for the yeti (895) and the ent (1,144; tree_creature limit 1,250).
2. **Independent review.** Each unit's contact sheets go to a fresh-context reviewer that sees only the images and the quality bar. A unit is done only when that reviewer finds no defect.
3. **Kit route.** Improve the kit's 3D route as you go:
   - rigs and clips that follow the body type;
   - limits taken from measurements;
   - automatic repairs before the checks;
   - new checks for holes and deformation, with regression tests;
   - the visual review as a required step;
   - a check that refuses a library clip another unit of the same mod already uses.

   Each change is a small kit PR off the latest main, merged once every required check passes. A Chaos Redux 3D session works on the same route at the same time. Before changing part of the route, read the other session's lines in `3d-route-changes.md`, then add yours.
4. **Meshy credits.** The 880-credit stop is shared until 2026-12-05. Log every paid step in `meshy-credit-ledger.md` before running it. Make no paid step, re-arming included, until the improved route has produced a clean unit from inputs already in hand. Since 28 November 2026 (D-172 in hoi4-factory `docs/decisions/3d.md`) Meshy is no longer really used, so the 5 December reset no longer holds back Tripo or Blender work on the giant, the ent, the riders, the horses and the big beasts; that work runs within the week's usage pacing (owner answer 321) and the lanes' credit caps.
5. **In-game proof.** Use only ZIN's isolated Linux run (`tools/acceptance/drive.sh`, with `DRIVE_OVERLAY` for staged divisions and a war at start; the overlay is built from a staged tree with one test division per unit added to a realm's `history/units` file, defending divisions across the border and a `declare_war_on` in its country history, through `overlay-build.mjs`; remove the staged tree afterwards). Shots show the units on the map (owner, 6 November 2026: "The map must be in shot, just fix the map already"); the map itself is being rebuilt by the map session. Use no owner drawings, and clean up after.

## Wiring

Models go to `gfx/models/units/zin/<unit>/`, and evidence goes to the job folders. The wiring lives in `tools/content/modules/units3d.mjs` (`UNITS`, `RIDERS`) and `tools/content/data/warfare_models.json` (native height, rider node and scale). Entity scale is 0.8 × height / native. The lead session (`local_13fb8c0c-5dba-4941-aa5d-046e6bc3bfe6`) wires, builds and films a finished unit when asked.

## Reporting and done

After the audit, send the defect list and root causes to the coordinator and the lead, then the results.

Done means:
- every unit passes the independent review and the in-game check, armed and with unique clips;
- the kit PRs are merged;
- the ledger is up to date;
- commits contain only this session's paths.

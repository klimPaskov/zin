# Peoples' systems lane (answers 273 to 275, 284)

State, 27 November 2026.

- Specs: `docs/specs/04_mechanics/peoples/` (framework `00_framework.md`, index with one line per people `README.md`, one spec per roster people: 53). All marked proposed.
- Each system is the people's dealings with land and neighbours (claims, cessions, subjects, ties, border wars, raids, spreads, settling wild land); the creature-kind shared trees (`shared_<kind>`, data/decisions_kinds_*) keep each kind's inner economy and are read, never duplicated.
- Pulse: realm life's weekly batch calls `zin_pp_pulse` (one line in realm_life.mjs); people-wide layers run in story block `peoples`. No every-country on_monthly.
- Build: `tools/content/modules/peoples_systems.mjs`, data `tools/content/data/peoples_systems/<people>.json`. Tranche 1: frame + men, elves, orcs, goblins, dwarves, demons, the dead.
- Hooks for the focus lane: each spec's "Realm trees: hooks" section (`zin_pp_<people>_*`).

## 27 November, late evening

- 8c7f8b7ce: all 53 systems built (frame, kit, one module per people, test, docs/peoples_systems.md, docs/plans/peoples_systems/STATUS.md), wired into build.mjs and realm life's batch.
- Late gates pass on the module's staged files; the full build of 23:21 stopped before it in art.mjs (portrait slicing `extract_area: bad extract area`, another lane's art).
- Open: a whole build, the AI probability audit, the People's Ways GUI, Fifth Age stages, sigils and event art, hooks to zin-focus.

## 28 November 2026, resumed lane

- 15a453b7a: the panel's scripted GUI comma bug (blk joined an array with commas) fixed, with a test.
- 57bc8c702: nine cosmetic names (`tools/content/modules/peoples/cosmetic.mjs`) set by the eight Fifth Age verbs and the men's brand at 70. Worker 7's e43df302c adds their government flags.
- 0abc5a4dd: panel round 15. The Ways list runs to the foot, What it brings is measured in hoi4_18mbs, and one-land wording is fixed. The picture family request is `docs/plans/peoples_systems/panel/picture_family.md`, queued with the assets lead (`docs/plans/assets_bulk/pp_pictures_queue.json`).
- Renders: own stdio client, `C:/zr3/pp_panel` (stage with `C:/zr3/pp_audit/stage.mjs`, `stage_render.mjs`, `ONLY=a,b node mk_all.mjs`, then `K_CONFIG=C:/zr3/pp_panel/render/config.json node C:/zr3/k189b/client.mjs --batch some.jsonl out/<round>`, `python extract.py out/<round>`). mk_all is updated for round 15 (backup mk_all.r14.bak).
- The lead role passed to local_2a7f7ac2 (ZIN lead, fresh, 28 Nov).
- Powder sales (lead, 28 Nov): built, NOT committed (freeze until zin-build's "applied"). Files: tools/content/modules/peoples/dwarves.mjs (decision zin_pp_dwarves_powder, event zin_pp_dwarves.12), docs/specs/04_mechanics/peoples/dwarves.md, docs/peoples_systems.md, docs/plans/peoples_systems/STATUS.md, docs/black_powder.md. Module check, start_powder check on staged output and 11 tests pass. Commit with a temp index after "applied".
- dwarves.mjs (and other peoples modules) carry the forces lane's uncommitted withSoldiers hunks: commit only the powder hunks (HEAD blob + my hunks). Lead is local_53707d90 again (fresh lead crashed). Powder probability audit due before the gate opens.
- Lead settled 28 Nov: local_2a7f7ac2 (ZIN lead, fresh) leads; report to it only. Lane paused (answer 321); commit the powder hunks after 'applied', then idle.
- 54a50953d: powder verb committed (own hunks only) after zin-build applied 07cd1de1e. Lane paused and idle; probability audit of the powder weights is due before the gate opens.

# Suite tests left failing on purpose

Worker 3, 22 November 2026, for the lead's suite at 4a256c422 (the build applied as 41321a9d6), with the lead's rulings of the same day.
Each test was run alone in `tools/` (`node --test --test-name-pattern=...`).
The tests under "Waits for" still fail; their data is not changed to make them pass.
Disposition of this note: queued; each entry closes when its named step lands.

## Fixed at their source

- `The migration is applied: a dry run over the repository finds nothing left to change` (tools/migrations/roster_migration.test.mjs), a77a6385c.
  The old roster migration read the roster v2 files and rewrote names that the new roster takes again from retired rows (Furro, Olor, Gord, Grova, Belor and others in roster_v2_overlay.json; Toples and Flame in ownership_v2.json).
  It also rewrote a chronicle source's vault heading "Zol" (the person) to Umbravel.
  The breaks came from the roster v2 overlay and ownership commits and from the chronicle commit d1ed005f4.
  `roster_migration.mjs` now skips `roster_v2*` and `ownership_v2*`, and counts `section` among the prose keys.
- `the memorable cities of men take the largest free town of their realm, each with a reason` (tools/content/world_names.test.mjs), a77a6385c.
  The module places a city only on a town under 25 points; the test also counted the former seats of the members inside Aenor (Leimon 745, Arcedor 892, Infous 656, Eronola 939: 25 points each, Aenor's since f5d6fd106).
  The test now leaves a 25-point seat out, as the module does.
- `Portrait plan: every portrait has a source sheet under art/source/ and a valid cell; pool sizes match their members` (tools/content/assets.test.mjs).
  It broke at 6c3d94248: King Smash (TRO_zin_ruler) left `troll_tribes.trolls.male` for his own portrait (answer 33), leaving 7 portraits for 6 trolls.
  By the lead's ruling the cell that served him leaves the pool: member 1, `art/source/portraits/v2/v2_trolls_001.png` cell 0 (GFX_zin_portrait_trolls_troll_tribes_male_1), the portrait the assignment gave him before 6c3d94248.
  The picture stays in art/source; the other six trolls wear again the portraits they wore before he left.
- `The state assignment is applied: a dry run writes the same file` (tools/migrations/roster_migration.test.mjs).
  `node tools/migrations/roster_state_assignment.mjs --apply` changed only tools/content/data/world/state_assignment.json, and in it only the state and seat names (they follow the names the build of 41321a9d6 wrote); owners, realms, rules, reasons and capitals are unchanged.

## Waits for the map rebuild (it regenerates the realm seeds and the capitals over the new map)

- `the committed realm seeds cover the roster and its additions once` (tools/politics/realm_seeds.test.mjs): 311 against 312.
- `the roster's subject relations are in the report and valid`: the report's relations predate Aenor's fall and Lerendor's releasable realms (K178, K180).
- `the realms hold their named drawn regions (map rebuild M11, K95 and K96)`: ELR Eilaar is not placed.
- These three broke at 524e6e67e (K178: Eilaar in the roster); tools/politics/data/realm_seeds.json and its report were last written at a6d8197b8.
  A `realm_seeds.mjs --write` now would also redraw 29 other realms' claims and rewrite create_world_call.json, so none is made before the rebuild (the lead's ruling).
- `the roster capital names the seat of every realm, and Šodolôro is written without a macron` (tools/content/world_names.test.mjs): 300 seats named against 302.
  It broke at 21bf6c3ed (K197, the Kingson redraw), which the state assignment followed.
  Cursed Lands (CUR): its capital point (3290, 1773) lies in state 1673, which has no victory point; the 25-point seat Morluma (province 11325) stays in 1570, which CUR still holds.
  Skribik (SKB): its seat province 9578 (K128) lies in state 1413; its capital falls to 909, and none of its three states (909, 1152, 1338) has a 25-point seat.

- `determinism: converting the tracked model again writes the tracked import files byte for byte` (tools/content/geography/convert_for_import.test.mjs), worker 1.
  It broke at a5d5b5cea: three commits edited the import's output directly while the model the converter reads (`aoaz.repaired.json`, written by `repair_model.mjs` from `aoaz.json`) did not follow.
  The lead's ruling is not to regenerate now; `docs/plans/map_rebuild/plan.md` section 1 makes the model take in those edits before the rebuild regenerates the import.

## Waits for flags v2

- `The realm flag cell map covers every realm once, matches its heraldry design, and accepts whole sheets only` (tools/content/build.test.mjs), worker 1.
  Nine accepted flags predate their heraldry: FRE, PAZ, SEL, HER, NOL and HNH still show the charter border dropped in cd9a2881a; KON (1281c1783), BEK (f515391d1) and SMP (6a68a1286) changed their design.
  By the lead's ruling they are drawn first in the flags v2 round (`docs/plans/flags_v2/README.md`, Open items), not edited in the old style.
  Safeton's cell was brought up to date in 621cbd57c: its picture never carried the border.

## Waits for the joint apply (answer 96)

- `Portrait plan: every roster character is named, pooled or held exactly once` (tools/content/assets.test.mjs).
  It broke at 524e6e67e: Eilaar's ruler and six courtiers are in no pool (`ELR_zin_ruler`, `zin_eilaar_ingrith`, `_haldur`, `_sigrun`, `_torvik`, `_brannar`, `_hrafna`).
  Three of them become men in the K54 apply (roster_v2_k54_characters.json: Ingvar for Ingrith, Sigvald for Sigrun, Hrafn for Hrafna), so their pools' sex is settled only at the joint apply.
  docs/plans/audit_20261121/portraits_flags.md already lists Eilaar's portraits as owed.

## A note for the portrait lanes

portrait_pools.json is edited directly by the art lanes.
`tools/content/art/portrait_reassign.mjs` no longer reproduces it (its operations name a pool, ice_clans.spirits.male, that the base table lacks), so a rerun of it is no fix for any of the above.

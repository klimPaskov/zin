# Defines lane: hand-over (24 November 2026)

Commits on zin/integration-r3:
- 6a20611f8: tranche 1, 22 defines.
- a3ba46cb9: the inventory, beyond_defines and the docs page.

Where things stand:
- Tranche 1 is in `tools/content/data/defines.json` (`"tranche": 1`). It is not applied yet; it reaches the game with the next full build, which should follow the owner's look at `docs/plans/zin_defines/tranche_1.md`.
- Tranche 2 holds 9 class (a) rows, proposed in `docs/plans/zin_defines/inventory.md` and not written to the table: it waits for the owner's word on tranche 1.
- AI defines: none changed. zin-longrun reported that L8 is not a defines matter: Umbravel has only role-level AI template entries with upgrade_prio 0. Any NAI change still needs a resume test on Linux through zin-longrun, and `defines.test.mjs` refuses an NAI row without a `linuxRun` record.
- The army caps don't touch the L8 path. hist-1's next run includes tranche 1 only if the lead puts it in that build. Its chunk 1 ran without it, so a clean read needs the free run or a fresh run.
- `NGeography.MEDITERRANEAN_SEA_REGIONS` still names Earth sea ids, which are land regions in Aoaz (29, 68, 69, 168, 169, 202). Its consumer is unknown, possibly the naval AI. Worth a look in the crash triage.
- Owner calls: the map km scale (7.114 vs 3.3) and the game speeds.
- Biggest fix outside the defines: terrain combat width, still 70 for 12-wide hosts (`docs/plans/zin_defines/beyond_defines.md`).

Tests: `node --test tools/content/defines.test.mjs` (6 pass, no build needed). The calendar test's staged-file checks need a full build.
To regenerate the inventory: `python -B docs/plans/zin_defines/inventory.py`.

## Update, 27 November 2026 (owner answer 229)

- Tranche 1 was accepted without SUPPLY_GRACE, which stays at 72 hours.
- Tranche 2 is in 2f86fe8e0. It cuts the land frontages to about 0.69 of the base (plains 48/24), via data/terrain_widths.json and modules/terrain_widths.mjs, called from warfare.mjs writeTerrain. It also adds six defines.
- zin-build was asked to take both tranches into the next apply.
- Next: tranche 3 proposals (forts and siege, rivers, support limit, workshops per project). These touch the economy and warfare lanes' files.

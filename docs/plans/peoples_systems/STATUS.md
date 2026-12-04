# Peoples' systems lane: status

28 November 2026 (zin-peoples).

## Done

- Specs: `docs/specs/04_mechanics/peoples/` (frame, index, 53 people specs), all proposed.
- The lead had the per-people summary (index README) before building.
- All 53 systems built in the generator: `tools/content/modules/peoples_systems.mjs` (frame), `tools/content/modules/peoples/kit.mjs` (the People kit), one module per people. Wired into `build.mjs` (after start variety; story block `peoples`) and realm life's weekly batch (`zin_pp_pulse`).
- The switch: off unless `ZIN_PEOPLES=1` (lead, 28 November); off, no module files, no pulse line in realm life's batch, no story block. Test: the gate test in `peoples_systems.test.mjs`.
- The Fifth Age stage of every system (lead, 28 November): `tools/content/modules/peoples/fifth.mjs`, 59 decisions and 6 events behind `zin_pp_fifth_age`; the frame's old fronts (`zin_pp_war_field`), league invite and sworn-realm offer (`zin_pp_common.40`, `.41`). Gates clean; MCP script_validate resolves every native command.
- Docs: `docs/peoples_systems.md` (what, how, tranche 2 in brief, interactions, icons, simplifications), `docs/zin_dynamic_effects.md` (the common effects).
- Tests: `node --test tools/content/peoples_systems.test.mjs`, `node --test tools/content/realm_life.test.mjs`.
- Gates over the module's staged files: engine forms, unowned states, event guards, decision tooltips, retired names and the text scan pass. MCP `hoi4.script_validate`: no command or scope errors.

## Not done

1. A whole content build: the 23:21 build stopped in `art.mjs` (portrait slicing, another lane's art) before the module. Rerun when the art is fixed.
2. The probability audit: done to the analyzer's limit (`probability_audit_20261128.md`); the at-war leans are confirmed, the tier A and strength leans wait for a Linux long run. Then the decision auditor's pass. The dwarves' Sell the Powder (decision `zin_pp_dwarves_powder`, event `zin_pp_dwarves.12`) has new weights that have had no audit: the audit-patch-compare cycle runs before the powder verb leaves the `ZIN_PEOPLES` gate (lead, 28 November 2026).
4. Simplifications still open: the government flags of the nine cosmetic names (`ZIN_PP_<NAME>_<ideology>`: byte copies withdrawn in e8a7019f2 by owner answer 31, four drawn flags per name come from worker 7 when the image route reopens; until then a realm under a ZIN_PP name with its own government flag shows that flag), harpies' native raid (no harpy sub-unit), the men's named lords (a character per lord needs portraits: the men's portrait pools).
3. The People's Ways panel (`zin_pp_panel`, `tools/content/modules/peoples_panel.mjs`): built to concept A2, round 12 adds What it brings, the one-line empty ties and Ways open to us (`docs/plans/peoples_systems/panel_design.md`); the picture family (option c) is a request for the lead's list, not drawn. Behind ZIN_PEOPLES.
5. Art requests: one sigil per people and the people's event pictures (first ten to the owner first).
6. The hooks to zin-focus (each spec's "Realm trees: hooks"; `out.hooks` of the module).
7. A Linux long run counting each people's verbs (frame acceptance 4).

## How to resume

- Module alone: `node tools/content/modules/peoples_systems.mjs check <outDir>` (a few minutes); the late gates: the gate script pattern in the lane's notes (engine forms, unowned states, event guards, decision tooltips, retired names, text scan over the module's staged files with `history/states` added).
- Gotchas: decisions, ideas, modifiers and opinions share one key space (the frame refuses a clash); player text uses ZIN's glossary (authority, calm, levies, hosts, obedience, will to war), no ore names (iron, stone, gold, timber), no "country"; the singular word for a fallen spirit trips the Deliverer's secrecy check; event pictures must be ungated catalog keys; raw flags and value checks in `available` are worded by `explainAvailable` (kit.mjs) or need a custom_trigger_tooltip; a regular event target saved in a pulse can be stale from another realm's pulse in the same batch (use a temp variable to mark "found"); write script fragments with backslashes through files or the Edit tool, not shell heredocs with Python strings.

## 4 December 2026 (playtest-readiness lane)

- Retired (14b3ab06e): the nine peoples of answers 338 and 346 (Ulazek, Meqqar, Tzurkan, Rundhrem, Groonar, Zhavesh, Lumwen, the Orveil, the Kaar) leave `BUILT` for `RETIRED`, with their Fifth Age stages, panel marks and the Great Maze name; 44 systems are built. The Ulvkarn stay (answer 347) as werewolves (answers 361, 382): their envoy is wolf-headed. The Arcanists stay as men of a craft guild (answer 343); their system makes no claim about their bodies.
- The panel pictures: the 15 passed pictures are wired (`panel/picture_family.md`, "Wired"; render round 16 in `panel_design.md`).
- Left to the world lane: the roster still maps realms to the nine retired peoples (they keep their folk flag and play as their game people, with no system), and maps four realms (ULV, ULW, WUL, DAE) to the Ulvkarn, where answer 347 gives them Ulw-Moruk alone.

### What turning ZIN_PEOPLES on needs

The switch is the environment variable of the build (`build.mjs`, `peoplesOn`); nothing else gates the module. Before it is on for the playtest:

1. A whole content build with `ZIN_PEOPLES=1` by the build lane, and a read of its overlay diff (the module's script, the panel, and about 7 MB of panel pictures).
2. The probability audit to its end: the tier A and strength leans wait for a Linux long run, and the dwarves' Sell the Powder (`zin_pp_dwarves_powder`, event `zin_pp_dwarves.12`) needs its audit-patch-compare cycle before it leaves the gate (lead, 28 November).
3. The decision auditor's pass over the 44 systems' decisions and missions.
4. A Linux long run with the systems on (`peoples-1`): no crash, the pulse within realm life's weekly batch, each people's verbs counted (frame acceptance 4), no absurd outcome (a realm eaten by cessions, a tie that never ends).
5. The owner's review (the lead's condition of 28 November). The art still standing in does not block the switch: the sigils are catalog icons, six peoples with room for a panel picture have none yet (the forge giants, the arcanists, the Ulvkarn, the stone-gaze mothers, the Nyelith and the scorpion nomads: their Ways plate runs to the foot), and the cosmetic names keep the realm's government flag.

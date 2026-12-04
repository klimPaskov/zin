# K107 red necromancers: unit art handoff

Status: two raw sheets (version 2) installed in `art/source/units/` and checked with the real cutter. The first version (v1) is superseded because its hood interior keyed to transparent. Provenance is pending in `provenance_pending.jsonl`; `art/source/provenance.jsonl` was not written.

## Sheets (current, version 2)

| Sheet | Repository file | sha256 | Raw size | Grid |
| --- | --- | --- | --- | --- |
| unit-large-k107 | `art/source/units/unit-large-k107.png` | `8b3edd09f0f9b8e16a0a8e36952c76f097f399e2be0d7037861946c56dfa156e` | 1774 x 887 | 1 row x 2 columns; cell 1 (left) bare symbol, cell 2 (right) plate |
| unit-mapl-k107 | `art/source/units/unit-mapl-k107.png` | `ac09621ad547e795b724b4570c9cbde63bd3b1a4ed2b81ef3d299b33b9a2aaa9` | 2172 x 724 | 1 row x 2 columns; cell 1 (left) bare symbol, cell 2 (right) plate |

Copies are also in the ZIN art store at `raw/units/` under `C:/Users/klimp/Documents/Projects/hoi4-agent-tools/.tmp/zin-art/`.

Superseded (v1, accepted:false in the provenance file): large `fbb151f896de620fa9ccdeb09e8270380a5727c33ec886af535d9c86ad015d38`, map `5bb68e53e121da67899ec716828d43afd26a71a9b7407def4463a1a197585b49`.

## Symbol

A tall hooded sorcerer in a long robe, holding a staff with a pale bone top. The symbol differs from the Grave Host (a grave skull) and the Grave Riders (a skeletal horse head).

The v2 large figure is a different drawing from v1: it has an outstretched hand and a forked staff top, while v1 had the staff raised and gripped. The layout (two cells, bare symbol then plate, on black) is the same. The owner should confirm the v2 figure is acceptable.

The staff is pale bone, not sage green, because the design says the staff is never a gem; the rest of the symbol is sage green on the grey plate. No red is used.

The hood interior and robe shadows are dark green (#2b3d2b and #2a2e33), not black. Only the ground outside the symbols is pure black.

## Cut check

The real cutter (`cutUnitSheet`, kind `large` and `map`, 2 cols x 1 row, unit `zin_dead_necromancers`) was run on both sheets with the verification script `scratchpad/k107/cut.mjs`. Each returned one picture, and the 4x previews were written to `scratchpad/k107/out/`.

- The large preview shows the hood as opaque green over the plate and the white preview background. Alpha histogram: 62,512 fully transparent, 16,688 partial, 22,944 opaque (the transparent pixels are the frame outside the symbol).
- The map preview at 4x shows the figure opaque on the plate and the hood not a hole. Alpha histogram: 8,208 transparent, 1,568 partial, 1,744 opaque. The figure is narrow in the 30 x 12 frame because the symbol is tall.

## Vanilla counters inspected

- Installed folders: `gfx/interface/counters/divisions_large/` and `divisions_small/` (listed, including `support_unit_*` and `unit_*`, and `onmap_*` respectively).
- Installed `.gfx` definitions: `GFX_unit_infantry_icon_medium`, `GFX_unit_infantry_icon_medium_white` and the other infantry and HQ sprite names in `interface/subunitcategories.gfx` and the `*_counters.gfx` files were located by grep.
- The skill-local contact sheets in `.claude/skills/hoi4-feature-assets/assets/vanilla_reference/units/land/counters_large/contact_sheet.png` and `map_counters/contact_sheet.png` were viewed. The palette is muted green on grey.
- The installed DDS files were not decoded byte by byte. The contact sheets were used as the shelf reference.

## Route and MCP plans

- Provider `chatgpt_login`, model gpt-6-luna. `hoi4.image_status` reported signed in.
- v1 large: plan `plan-7cc4bbc4f6c5f077`, candidate `k107_red_necromancers.unit_large_k107-v1` (superseded).
- v1 map: plan `plan-0c6a7124f86cdeea`, candidate `k107_red_necromancers.unit_mapl_k107-v1` (superseded).
- v2 large: plan `plan-26e0c9032a0ba006` (family `counter_large`), candidate `k107_red_necromancers.unit_large_k107-v2`, one call.
- v2 map: plan `plan-3316b9de9c182268` (family `counter_small`), candidate `k107_red_necromancers.unit_mapl_k107-v2`, one call.
- Quality: `quality: high` was requested and accepted by the plan. The candidates report image quality `low` (tool model `gpt-image-2-codex`) and backend reasoning medium, because the backend refused high, medium and low efforts and used its default. Quality high was therefore not delivered by the backend.
- The family wrappers ask for a single black silhouette on white. The raw outputs followed the sheet brief, though the v2 revised prompts contain a stray note about vehicle silhouettes which the output did not follow.

## Processing and validation

- Neither sheet was processed by `hoi4.image_process`, validated or installed as a DDS. The counter recipe would reshape the sheet into one frame, which the cutter in `tools/content/modules/unit_art.mjs` does instead.
- Review was by viewing the raw candidates at full size on black, plus the cut previews above, not by the family rubric questions.

## Remaining risks

- The v2 large raw has a faint pale glow around the staff and figure on the black ground. The cutter keeps it only where it is above the opaque threshold, but a light rim may show at game size. Check it in the cut previews at native size before shipping.
- The v2 map figure is narrow and tall in its 30 x 12 frame, so it reads as a figure rather than a wide counter symbol. This is a readability risk at 12 px.
- The provenance chain in `.hoi4-imagegen/ledger.jsonl` reports `chain_ok: false` (first bad entry 3763). This predates this work.
- The game in the `.gfx` check reports 1.19.4.2 while the family was measured on 1.19.4.1. Only the vanilla-match check depends on it.
- In-game acceptance at the real map size belongs to the owner (the parent owns in-game acceptance).

## Files

- `docs/plans/k107_red_necromancers/provenance_pending.jsonl` (10 lines: v1 generation and review, v2 generation and review for each sheet, and accepted:false reviews for the superseded v1 hashes)
- `docs/assets/k107_red_necromancers/source_png/unit_large_k107-v1.png`, `unit_large_k107-v2.png`, `unit_mapl_k107-v1.png` and `unit_mapl_k107-v2.png` (raw candidates)
- `C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\e7d8b279-23b8-4964-8f82-8ef4d837cc78\scratchpad\k107\out\unit-large-k107.png` and `unit-mapl-k107.png` (cut previews, 4x)

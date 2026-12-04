# K107 equipment pictures: handoff

Status: both equipment sheets are generated, reviewed at full size, and cut with the real cutter. The sheets are accepted for the ZIN equipment builder; the cell map was not edited.

## Files

- `art/source/equipment/equipment-a-k107.png` (sha256 `60c537a35e8eba0906236d0737fdfbcfd62200b0cdf364d3b6926b37770d58a4`), sheet `equipment-a-k107`, key `zin_red_robe_equipment`, kind archetype.
- `art/source/equipment/equipment-t-k107.png` (sha256 `33c0020330a1ecc50b5486c049d761a762d907e946ed37a45183a8d0e5ca3499`), sheet `equipment-t-k107`, key `zin_red_robe_equipment_0`, kind type.
- Copies in the art store: `C:/Users/klimp/Documents/Projects/hoi4-agent-tools/.tmp/zin-art/raw/equipment/equipment-a-k107.png` and `.../equipment-t-k107.png` (ZIN_ART was unset, so `tools/content/lib/paths.mjs` resolved to this default).
- The art folder is `art/source/equipment/`, where the precedent sheets live.
- Candidate records from the picture route: `docs/assets/k107_red_necromancers/source_png/equipment_a_k107-v1.png` and `equipment_t_k107-v1.png`.

## Route

- Provider `chatgpt_login`, model `gpt-6-luna`, plan ids `plan-ed1a02e797bc6e97` (archetype) and `plan-aa4da129f43f8b4b` (type).
- No hoi4 family fits a multi-picture equipment sheet. The raw call used the `decision_category_picture` family only to reach the route. That family's canvas (114x101), its processing, and its orange-brown shelf references were not used. The request sent one style anchor, `art/source/equipment/equipment-t10.png`, with `style_mode: replace`.
- The backend ran at reported medium effort because high, medium and low are refused until 2026-11-10. The raw output is 1536x1024 opaque black, matching the precedent sheets.
- Attempts: one per sheet. Both raw sheets were accepted on the first attempt.
- The hoi4 `process`, `validate`, `review` and `install` chain was not run. It applies to single-asset DDS output and would crop a sheet; the ZIN cutter is the processing step for these sheets.

## Cut check

- Run with the real `cutEquipmentSheet` from `tools/content/modules/equipment_art.mjs` on the 1x1 cells. The scratch script is `scratchpad/k107/cut_equip.mjs`.
- Each picture is fitted by height to 50 px, giving a 33x50 px object in the 146x54 canvas. This is the same height as a precedent picture, because the cutter fits every picture by height.
- Dark robe folds keep their red shading on both grey and black previews. No grid change is needed for 1x1 sheets.

## Provenance

- `docs/plans/k107_red_necromancers/provenance_pending.jsonl` has two generation lines and two review lines, with `reviewer: hoi4_icon_artist`, `kind: sheet`, `accepted: true`.
- `art/source/provenance.jsonl` was not written.

## Notes for the parent

- `hoi4.image_ledger` reports `chain_ok: false` at entry 3763 (a hash mismatch). Install and ledger verification may be affected. This was not investigated.
- The picture tool created the workspace `docs/assets/k107_red_necromancers/`. Remove it when the feature closes, per the feature-workspace rule.
- The raw candidates were not processed, so `gfx_handoff.md` was not written. The equipment sprites are wired by the ZIN builder through `tools/content/data/equipment_art_cells.json`.
- The in-game preview has not been checked in game. The owner's visual acceptance is still required.

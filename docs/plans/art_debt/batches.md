# Art-debt batches

One row per batch. Specs are `batches/<batch>.json`; a worker writes `<batch>.result.json`, `<batch>.provenance.jsonl` and the native-size sheet `<batch>_sheet.png`; `node tools/content/art/sprite_art_merge.mjs <batch>` folds the accepted rows into `tools/content/data/sprite_art.json` and `art/source/provenance.jsonl`; `tools/content/modules/sprite_art.mjs` wires them in the build.

| Batch | Sprites | Family | Status | Commit |
| --- | --- | --- | --- | --- |
| b01_placeholders | 9 (6 technologies, the Learning modifier, category icon and picture) | technology, state_modifier, decision_category_icon, decision_category_picture | 7 shipped; the Learning category icon (candidate made, vanilla span check short) and picture planned | 6bd17a484 |
| b02_category_icons | 33 | decision_category_icon | 9 shipped; King's Health held back (its goblet reads as a communion chalice, K126: redraw as a healer's vial and herbs); 23 planned | 730c77ebd |
| b03_category_pictures | 15 | decision_category_picture | 8 shipped; 7 planned | 8db428d9c |
| b04_modifiers | 26 | state_modifier | 26 planned (not started) | |
| b05_operations | 40 (20 icons 85x85, 20 map icons 48x48) | operation_icon | spec written; waits for a profile override: hoi4-imagegen makes operation_icon only at 59x58 | |
| b06_phase_pictures | 60 | operation_picture | spec written | |
| b07_phase_icons | 60 | operation_icon | spec written | |
| b08_special_projects | 43 | special_project_icon | spec written | |

Not yet specified: agency upgrades (21) and logos (15), MIO (26) and workshops (9), officer corps spirits (27), abilities (13), scholar traits (9), raids (8), the Afrit council pieces (4), the 33 archetype pictures that double as MIO icons, the 10 doctrine track icons drawing their background. Unused and left alone: `GFX_zin_mistake_divine`, `_great`, `_lesser` and the 33 `GFX_decision_<catalogue key>` sprites (no script names them).

On 13 November 2026 at 18:46 UTC the server revoked the ChatGPT-login token (`hoi4.image_status`: token_revoked). Every planned row resumes with its idempotency key after the owner signs in again (`hoi4-imagegen login`); a finished generation replays instead of being paid again. All shipped rows pass the family's validation; the category icons and pictures carry a recorded vanilla-match override (their opaque full-bleed canvas and the family's 3 px margin fall outside the measured vanilla span), which the parent accepted on review of the native-size sheets.

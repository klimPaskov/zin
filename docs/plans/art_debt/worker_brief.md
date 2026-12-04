# Art-debt worker brief

Read by every art-debt batch worker. The parent session owns wiring, the shared provenance log, the data table and commits.

## What a batch is

`docs/plans/art_debt/batches/<batch>.json` lists rows: `sprite` (the sprite name, kept stable), `family` (the hoi4-imagegen family), and context (`name`, `desc`, `uses`, `where`: the in-game name and text of what the sprite stands for and where it is used).
Every row gets its own new picture. No two rows may look alike, and no row may reuse an existing picture.

## Route (one asset per call, never anything else)

- Tools: the `hoi4_imagegen` MCP only (`hoi4.image_icon` or `hoi4.image_picture` by family, then `hoi4.image_process`, `hoi4.image_validate`, `hoi4.image_preview`, `hoi4.image_review`, and `hoi4.image_edit` for a correction). Provider `chatgpt_login`, model `gpt-6-luna` (the defaults; never gpt-6-astra, never a paid API provider).
- `feature_slug`: `zin_art_debt`. `asset`: the sprite name without `GFX_`, lowercase. `idempotency_key`: `artdebt-<asset>-v<n>`.
- Technology pictures: `canvas: [64, 64]` (ZIN technology icons are 64 x 64; look at a few files in `gfx/interface/technologies/zin/` with the preview tool or by reading them, and send one or two of the source sheets in `art/source/technologies/` as `style_anchor` with `style_mode: "add"` so the new icons match the shipped ones).
- Do the free plan (no `approve`) for the first asset of the batch and read its prompt and references; then generate with `approve: true`.
- Process with the family's own processing (no pre-steps unless the source has a flat background that needs `chroma_key`), validate (the full set must pass), preview and look at the native-size panels beside the vanilla sheet, then review honestly against every rubric question. Approve only a picture that reads at native size and fits; otherwise `changes_requested`, then edit or regenerate (at most two more tries per asset; after that leave the row as not done and say why).
- Do **not** call `hoi4.image_install`: the ZIN builder converts the processed PNG and wires the sprite. Do not edit `interface/`, `gfx/`, `common/`, `art/source/provenance.jsonl` or `tools/content/data/`; do not commit.

## Brief writing (what to depict)

- Read the row's `name`, `desc` and `where`; open the named file at that line when the subject is unclear. Pick one bold, specific subject that shows that thing, readable at native size.
- The setting is Aoaz, ZIN's own medieval-fantasy world: kingdoms of men, elves, dwarves, giants, orcs and goblins, dragons, griffins, the dead raised by sorcery, sea-faring isles, black-powder arms in some realms. Painted HOI4 interface finish in the family's vanilla form.
- Canon, always: the Great Wall of Aenor is a natural mountain range, never a built wall; no railways, rails, trains or stations; no real-world church objects (no crosses, church buildings, bishops, mitres, rosaries, haloed saints, monstrances); elves are never dark-skinned; giants are craggy, stone-like, mossy and primeval, not big hairy men; no text, letters, numbers, flags of real countries or modern objects.
- Never name another game, film or book in a brief.

## Output (per approved asset)

1. Copy the processed PNG byte for byte to `art/source/sprite_art/<family>/<asset>.png` (create the folder) and compute its SHA-256.
2. Append one row to `docs/plans/art_debt/batches/<batch>.result.json` (a JSON object `{ "batch": ..., "rows": [...] }`, rewrite the whole file each time): `{ "sprite", "family", "status": "accepted", "source", "sha256", "subject" (your one-line brief), "approval" (the approval_id), "artifact", "candidate", "plan_id" }`. A row you could not finish gets `"status": "planned"` and a `"note"` saying why.
3. Append two lines to `docs/plans/art_debt/batches/<batch>.provenance.jsonl`, one JSON object per line:
   - generation: `{ "id": "gen-artdebt-<asset>", "out": <source>, "sha256", "prompt": <the plan's full prompt>, "kind": "single", "family", "tool": "hoi4-imagegen 0.3.6", "model": "gpt-6-luna", "provider": "chatgpt_login", "plan_id", "candidate", "artifact", "ledger": ".hoi4-imagegen/ledger.jsonl", "note": "art-debt lane: the processed picture of the hoi4-imagegen artifact <artifact>, copied unchanged to <source>" }`
   - review: `{ "id": "review-artdebt-<asset>", "out": <source>, "sha256", "accepted": true, "reviewer": "agent", "kind": "single", "approval": <approval_id>, "derivedFrom": { "artifact", "sha256", "op": "hoi4.image_process (<family> recipe) and hoi4.image_review (approved)" }, "note": <one line on what you checked at native size> }`
4. When the batch is done, write a native-size contact sheet of every approved picture of the batch (paste the processed PNGs side by side on a mid-grey ground with a small gap, no scaling; slicing and pasting only) to `docs/plans/art_debt/batches/<batch>_sheet.png`, and a 3x enlarged copy beside it as `<batch>_sheet_3x.png`.

## Report

Return: approved count, not-done rows with reasons, the sheet paths, and any canon or subject doubt (for example a category whose meaning you had to guess).

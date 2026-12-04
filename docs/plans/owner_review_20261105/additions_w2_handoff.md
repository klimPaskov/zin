# W2 handoff: the flags of the roster additions

Wave W2 of [additions_content_plan.md](additions_content_plan.md): one flag for each of the 139 rows of `roster.json` `additions`, drawn from the row's `sign.device` (W1). Nothing is applied to the mod; the rows stay in `additions`.

## Where it is

| What | Where |
| --- | --- |
| Design of every flag (device, field, hand, hem, brief, hash, flag-only adaptation and its reason) | `tools/content/data/world/heraldry_additions.json`, written by `tools/content/heraldry/additions_designs.mjs` (tests: `additions_designs.test.mjs`) |
| Tracked flag previews, 492x312 | `art/source/flags/additions/realm-flags-add-<TAG>.png` |
| Cell map (same shape as `realm-flags-cells.json`, sheet `additions/realm-flags-add-<TAG>`, `accepted` false for the 12 flags marked for review) | `tools/content/data/additions-flags-cells.json` |
| `heraldry` of each row (the culture id, as realms name their grammar) | `roster.json` `additions` |
| Provenance (generation and review lines) | `art/source/provenance.jsonl` and the art store `jobs/provenance.jsonl`; the MCP's own records in `.hoi4-imagegen/` |
| Finish script (slices, cell map, provenance, roster field, removes the loose TGAs that `hoi4_image_install` writes) | `tools/content/art/additions-flags-finish.mjs [--apply] [--sheets <dir>]` |
| Batch routine and per-batch results | `docs/plans/owner_review_20261105/additions_w2/` |
| Untracked generated sources (1619x971, about 3.4 MB each, not committed) | `docs/assets/additions_flags/source_png/<TAG>-v<n>.png` |

All images: `hoi4_imagegen` on `chatgpt_login`, gpt-6-luna, family `flag`, style references chosen from the mod's own flags; each went through process, validate, review and install (the install writes `gfx/flags/<TAG>.tga` files for tags that are not realms; the finish script removes them, the builder makes the TGAs from the previews once a row is a realm).

## For W5 (when a row moves to `realms`)

- Merge that row's cell from `additions-flags-cells.json` into `realm-flags-cells.json` (sheet path `additions/...` resolves under `art/source/flags/`; check that `modules/art.mjs` `realmFlagsDir` slices it like a `k68/...` sheet).
- The roster realms' `heraldry` is a grammar id of `heraldry.json`. The additions' `heraldry` is a culture id without a grammar there; the culture's hand and hem are in `heraldry_additions.json` `styles`. The build of `heraldry.json` does not read the additions.
- A change to a sign or a culture needs `node tools/content/heraldry/additions_designs.mjs --write` and the flag generated again (design hash).

## Flag-only adaptations (the sign is unchanged)

Recorded in each design's `adapted` field: stars became gold lights (Sterrchalwe) or radiating cracks (Lebshiin); open lamps (the god Lumae's device) became closed lanterns (Krittik, Burndrik, Lunts) or a glow (Korasuna); two round-door devices became an arched opening (Daldar) and a stone slab (Dwaarqaad); the eagle wing (Tumo) a plain wing; Baurkurg's fire-basket a flat flame on a pole; Sorrolo's scales a pair of hanging pans (the image still reads as scales); Seleebaaz's open eye a gold disc; a letter (Kaurnolk), a white horse (Noloreh), a figure (Zhen) and a wall (Esiurth) were reworded. Round 2: the interlaced hand drew knotwork (forbidden since K53), so six cultures (ash wraiths, glacier trolls, march folk, road warrens, Sun Rim march, yeti clans) take other hands, and Rakhool, Alangsol and Finingrenros changed their devices (a roundel with a bar, the letter T, the letter Y).

## For the owner and the lead

- **Hands and a fist** stay as the signs say, against the K68 rule of no hands or fists outside the Worshipdom's loaf: Ukhazorr (stone hand), Skurmash (smoke hand), Rifaiwe (webbed hands), Sheekhadar (fist), Poolho (handprint on the ox).
- **Twelve flags are marked for review** (`accepted: false` in the cell map; each is the best of three images): Rhavoth (stake to the top edge), Korrazek (rust-orange ground), Melmeq (device too large), Lunts (thin lines), Rongayaso (black islet on black), Hapos (cairn large), Esiurth (device about 80% of the height), Yailanga (bell large) and four that round 2 replaced and approved (Rakhool, Alangsol, Finingrenros, the others). The final list is in the cell map.
- **Weak at 10x7:** Finingrenros, Alangsol, Skurmash, Vestmurt (outline only) and Torrum (a thin lid) read faintly.
- Many devices fill 65 to 80 percent of the height where the design asks for half, and several hems run round all four edges; both were judged acceptable as the house style, not as defects.
- The image route could only make 1619x971 pictures (about 5:3); the preview is trimmed to 41:26 at the sides, or resized when the picture was square.

# W2 flag routine (one agent, one batch of about 14 flags)

Project root: `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin`. Work only on the tags of your batch (`batches.json`, index given in your task). Do not touch git, the roster, `gfx/`, or any file except the result file named below. Never stage, commit, stash or revert.

Designs: `tools/content/data/world/heraldry_additions.json`, `designs[]` (find your tags). Each design has `brief` (the exact text to pass), `device`, `field`, `adapted`, `name`.

## For each tag, in order, one at a time (the image route is shared; never run two generations at once)

1. `hoi4_image_flag` with `family: "flag"`, `feature_slug: "additions_flags"`, `asset: "<TAG>"`, `brief: <the design's brief, verbatim>`, `provider: "chatgpt_login"`, `model: "gpt-6-luna"`, `approve: true`, `idempotency_key: "w2-flag-<TAG>-<attempt>"` (attempt 1, 2, 3). Never another provider or model. The reply is long; keep only `candidate_id` (`additions_flags.<TAG>-v1`), `path`, `sha256`.
   If a call fails with a rate or route error, wait a little and retry the same call once; if it still fails, record `blocked` with the error text and go to the next tag.
2. Look at the candidate: `Read` its `path` (a 1619x971 PNG under `docs/assets/additions_flags/source_png/`). Judge it against the design (device, field colour, hem) and the rules below. Reject and regenerate (next attempt number, same brief; you may add one short sentence to the brief naming exactly what was wrong) at most twice; after the third image keep the best one and mark it `needs_user_review`.
3. `hoi4_image_process { candidate_id }` (artifact `additions_flags.<TAG>-v1-p1`; for attempt n the candidate is `...-v<n>` and the artifact `...-v<n>-p1`).
4. `hoi4_image_validate { targets: ["<artifact id>"] }`. It must pass.
5. `hoi4_image_preview { target: "<artifact id>", include_image: false }` (only use the image when you doubt the small-size reading; then look at the native panels).
6. `hoi4_image_review { target, verdict: "approved", reviewer: "zin-additions-w2", answers: {vanilla_style:true, readable_at_normal_size:true, readable_at_small_size:true, distinct_from_other_flags:true, no_text_or_watermark:true}, notes: "<one line>" }`. Answer true only if it is true; otherwise use `changes_requested` and regenerate. Keep the `approval_id`.
7. `hoi4_image_install { target, approval_id }` (default mode; it writes `gfx/flags/<TAG>.tga` files, which the lead of the wave removes later; ignore them).
8. After each tag append one object to your result file and save it (so a crash loses nothing).

## Rules to judge a flag by

Must: show the design's device as written (the brief), on the named field colour, one bold centred device about half the height, a plain undivided cloth, a hem along the bottom edge only, readable when small.
Reject for: any letters, numbers or runes; a cross of any kind; a star; a crescent; a crenellated, stepped or toothed band or edge; stripes or bands across the cloth; a device sitting on stripes; a ring with a bar (roundel look); a real-world flag or its look-alike; a black ground or border around the cloth; the wrong field colour; a missing or wrong device; a device cut by the edge; an open eye, an open flame in a lamp, a fist; a scene or landscape instead of a flat emblem; more than one small accent. The Shachihata flag (SHC) may carry its pentagram.
Do not reject for painterly stitch texture, couched outlines or a plain hem: those are the house style.

## Result file

`docs/plans/owner_review_20261105/additions_w2/results_<batch>.json`, a JSON array, one object per tag:
`{"tag","status":"approved|needs_user_review|blocked","attempts":n,"candidate_id","artifact_id","approval_id","sha256_candidate","note":"what the flag shows and any doubt, one line"}`.

Final message: a plain list `TAG status attempts` and any tag you doubt, nothing else.

# Portrait redraw worker brief

Working brief for the `hoi4_portrait_creator` tranches of the portrait redraws (`portraits_plan.md`). The parent session owns wiring, builds, commits and the game check; a worker only generates, reviews and records.

## Inputs

- Jobs: `docs/plans/owner_review_20261105/portrait_jobs.json`, written by `tools/content/art/portrait-redraw-jobs.mjs`; for the roster additions (rulers and pools of the new peoples) `portrait_jobs_additions.json`, written by `portrait-additions-jobs.mjs`, in the tranches of `portrait_tranches_additions.json`. Each job has `id`, `brief`, `references`, `idempotency_key`, `out`, `people`, `pool`.
- The tranche is named in the worker's prompt: a receipt name and the list of job ids.

## Per job, one at a time

Never run two image requests at once: the image route has three slots shared by every session.

1. Call `hoi4.image_portrait` (MCP `hoi4_imagegen`) with `family: "leader_portrait"`, `feature_slug: "owner_review_portraits"`, `asset: <id>`, `brief: <brief>` exactly as in the job, `provider: "chatgpt_login"`, `model: "gpt-6-luna"`, `approve: true`, `idempotency_key: <idempotency_key>`. Pass `references: [...style_refs, ...references]` as `{ path, role }` pairs (the job's `style_refs` are vanilla style anchors chosen for the region, `references` the owner drawings when there are any) and set `style_mode: "replace"`, so the tool sends exactly these and no random shelf pick. Never another provider, never `gpt-6-astra`.
2. Take the candidate `path`, `candidate_id`, `plan_id` and `prompt.sha256` from the result. Look at the picture through a 360-pixel-wide copy written to your scratchpad (`node -e "require('sharp')('<path>').resize(360).toFile('<scratch>/x.png')"` run from `tools/`), never at full size.
3. Accept only when every point holds:
   - one figure, no text, no frame, no border, no second figure (the scale cue figure of giants, trolls, ents, Coniferons and demons is allowed);
   - the whole head is inside the picture with some air above it, nothing defining (ears, horns, tusks, crown, helm) is cut by the top or side edges, and the face is the subject (head-and-shoulders, not a full figure or a scene);
   - a non-human being shows its people's anatomy from the brief and is not a human face with recoloured skin; the dead are skeletons, spirits have no human face, Coniferons and walking trees are trees;
   - a man looks like a man and a woman like a woman; the face is individual and imperfect, with the age, nose, mark and beard of the brief, not a model face;
   - nothing reads as a real-world religious figure, a Tolkien figure or a figure from another game or film.
   Lessons of the first tranche: first attempts tend to come out smooth and handsome; when they do, the retry sentence names the plain features directly (for example "short wide face, broad flat nose, visible pockmarks"). Marks smaller than a scar (moles, ear notches) cannot be judged at game size and are not grounds to reject.
4. If it fails, regenerate once with `idempotency_key` + `-b` (then `-c`), adding one plain sentence at the end of the brief that names the fault to avoid. After three failed attempts, record the job under `failed` with the reason and move on.
5. Copy the accepted candidate to the job's `out` (create the folder) and compute its SHA-256 of the copied file.
6. Add the entry to `docs/plans/owner_review_20261105/portrait_receipts/<receipt>.json` after each accepted job (rewrite the whole file each time), shape `{ "tranche": <receipt>, "worker": "hoi4_portrait_creator", "accepted": [{ "id", "out", "candidate_id", "plan_id", "prompt_sha256", "sha256", "attempts", "reviewer": "hoi4_portrait_creator", "note", "at" }], "failed": [{ "id", "reason" }], "remaining": [ids] }`. `note` is one short line on what the portrait shows.

## When the route refuses

If a call reports a rate limit, a refusal or a revoked login, stop the tranche, write the remaining ids under `remaining`, and report. Do not wait in a loop.

## At the end of the tranche

Run `node tools/content/art/portrait-redraw-sheet.mjs <scratch>/sheet.png <every accepted out>` from the repository root and look at the sheet: it shows each portrait framed exactly as the game frames it (156 x 210) beside vanilla portraits, and prints the measured headroom, face share and eye line. Replace any portrait the sheet shows cut badly or looking like another member of the same pool, through the retry rule above. Then free the disk (the owner's drive is nearly full): delete this tranche's candidates `docs/assets/owner_review_portraits/source_png/<id>-v*.png` once each job's accepted copy is at its `out` with the hash in the receipt, and delete your scratchpad pictures.

## Never

- Edit any file other than the receipt and the `out` pictures; no git, no builds, no game.
- Use the Windows game, Steam, ComfyUI or a paid API.

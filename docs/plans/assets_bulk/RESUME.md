# Assets lead: resume

Next command, from the repository root, once `docs/plans/assets_bulk/HOLD.json` is absent and the image route is clear:

```sh
sh docs/plans/assets_bulk/resume_draw.sh
```

It draws the badge queue in two lanes of three. The job lists are `resume_jobs_1.txt` and `resume_jobs_2.txt` beside this file, made of `batch:sheet:version` tokens in `lane_queue.md` order. A token that was already drawn and passed is skipped, so remove the drawn tokens from the front of each list first.

## State (4 December 2026)

- **Order:** teaser plates (D-223), the 30 v2, the 21 v2, the 15 v2, b289, b288, then the badge batches (answer 408 order). `lane_queue.md` has the details and `STATE-FOR-OWNER.md` lists what the owner can open.
- **Before a batch draws:** run `node tools/content/assets_bulk/batch.mjs lint <batch>`; it must print "lint pass".
- **After a chunk:**
  1. Read each cut badge in `docs/assets/assets_bulk/batches/<batch>/<sheet>/` at 3x and at 100 x 88 on the tree ground. A page for that is `python -B tools/content/assets_bulk/review_sheet.py focus <out.jpg> <title> <label> <png> ...`.
  2. Write each verdict into the sheet's entry in `docs/plans/assets_bulk/batches/<batch>.status.json`: `"reviewed": {"by": "assets-lead", "form": "focus badge (one per request)", "result": "pass" or "fail", "note": ...}`.
  3. Run `node tools/content/assets_bulk/accept_pieces.mjs focus`. It copies the passed cuts to `art/source/focus/pieces/`, appends the acceptance lines to `art/source/provenance.jsonl`, and marks the sheets accepted.
  4. Commit only your own paths with `git -c core.autocrlf=false commit --only`. For the shared provenance file use `hoi4-shared-git-commit`.
- **Held:**
  - Lerendor waits for its rework.
  - The Worshipdom's Auric flag is the owner's choice (K160).
  - The first ten of Mirolon (b290) and of Coldor (b291) go to the owner before the rest.

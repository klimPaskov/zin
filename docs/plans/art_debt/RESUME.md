# Art debt: resume note (13 November 2026, paused by the lead)

Paused at a safe point: no worker, build or generation is running. Wait for the lead's message before starting builds or generations again (this lane is fifth in the image queue).

## Done

- Audit and prioritised list: `README.md` (about 7,600 pictures of debt; the shared `frame.dds` placeholder is gone).
- Wiring: `tools/content/modules/sprite_art.mjs` (called in `build.mjs` after the decision art), rows in `tools/content/data/sprite_art.json`, merge script `tools/content/art/sprite_art_merge.mjs`, tests `tools/content/sprite_art.test.mjs`.
- 24 sprites shipped: 6bd17a484 (b01: six placeholder technologies, the Learning modifier), 730c77ebd (b02: nine category icons), 8db428d9c (b03: eight category pictures), de7cbc33f (duplicate provenance lines removed), 600707c3c (batch log). High Roads provenance and manifest lines: a026e787c.
- Verified only on an overlay of the applied tree (module plus asset check); the lead's integration build should log "sprite art: 24 sprites on their own pictures".

## In flight (nothing running; state on disk)

- 33 planned rows in `batches/b01`–`b04` `.result.json`, each with a note. The b01 Learning category icon has a candidate (`zin_art_debt.decision_category_zin_dev_learning-v1`) whose vanilla span check fell short; resume from it with one edit. King's Health (b02) is held back as a K126 chalice: redraw it as a healer's vial and herbs. Its rejected PNG stays untracked in `art/source/sprite_art/decision_category_icon/`.
- Candidates and processed files: `docs/assets/zin_art_debt/`. Resume each row with its `artdebt-<asset>-v<n>` idempotency key, so a finished generation replays without a charge.

## Next (in order, once the image route allows several requests at a time)

1. Finish b01–b04 (the workers' transcripts can be resumed, or start fresh ones from `worker_brief.md`), merge with `node tools/content/art/sprite_art_merge.mjs <batch>`, review the native-size sheet, and commit per batch through a temporary index.
2. b06 phase pictures (60), b07 phase icons (60), b08 special projects (43): the specs are written.
3. b05 operations (40): needs an `operation_icon` canvas override (hoi4-imagegen makes only 59x58; the game uses 85x85 icons and 48x48 map icons).
4. Specify the rest of the institutions: agency upgrades and logos (logos are 2-frame strips, so `sprite_art.mjs` must allow frames), MIO and workshops, officer corps, abilities, scholar traits, raids, the Afrit council.
5. Then the large surfaces, tree by tree: focus plates (4,028 planned), event pictures (1,334 reuses), national spirits (1,489 planned).

## Hazards

- The build stages `art/source/provenance.jsonl` from `ZIN_ART/jobs/provenance.jsonl` when that file exists, and that copy has drifted from HEAD. The merge script appends there too.
- The shared index holds another lane's staged 123-line provenance deletion. Commit only through a temporary index, then set the shared index back for your own paths.

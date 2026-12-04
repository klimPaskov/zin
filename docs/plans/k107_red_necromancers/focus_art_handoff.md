---
title: K107 regional_oxur focus plates handoff
status: all three sheets accepted by review and passing the cut; ready to mark accepted in the cell map
---

# regional_oxur focus plates: handoff

## Route

Provider chatgpt_login, model gpt-6-luna, route hoi4_imagegen, as approved by the coordinator. Each sheet prompt was sent at 1536 x 1024 through the decision_category_picture family, used only to reach the route. Its canvas, processing and shelf references were not used. The one style anchor is `art/source/focus/focus-aenor-01.png` with `style_mode: replace`. The backend ran at reported medium effort, because high, medium and low are refused until 2026-11-10. The ZIN cutter is the processing step. The hoi4 process, validate, review and install chain was not run.

Prompts come from the coordinator's `scratchpad/k107/focus_jobs_cli.json`. Two edits were made on the coordinator's instructions. Sheet 01 plate 7 is a ring of plain short straight notches, with no other subject changed. Sheet 01 also has a gutter sentence insisting on wide pure-black gutters, medallions that do not touch, and rings inside their cells.

## Sheets

| Sheet | Plates | Accepted sha256 | Candidate | Cut | Review |
|---|---|---|---|---|---|
| focus-regional_oxur-01 | 12 | 91bf814be842103e395eba8b9a4d3942512536f022ff6b1d55b54fffdaf41bdb | v4 (plan-1deea3b0b104a636) | passes, reading order | accepted: true |
| focus-regional_oxur-02 | 12 | ad6fc121c35aeef75aff4fb97803154c599f636e7dee1ebe4c4d2d41409c2229 | v2 (plan-eff2177a0e8979c1) | passes, reading order | accepted: true |
| focus-regional_oxur-03 | 9 | 16ac14f7ec6725e294fd24f15f83da8d30ff33804ccd47899b10d7322ca1aff8 | v1 (plan-b785d0098bf7f7d0) | passes, reading order | accepted: true (coordinator decision on skulls) |

The tracked copies are in `art/source/focus/focus-regional_oxur-0N.png`. The raw copies are in `C:/Users/klimp/Documents/Projects/hoi4-agent-tools/.tmp/zin-art/raw/focus/`. The cell map (`tools/content/data/focus_art_cells.json`) was not changed, so every sheet is still "planned". Marking them accepted is the coordinator's step.

## Sheet 01 history

| Candidate | sha256 | Cut | Result |
|---|---|---|---|
| v1 | 092b91977ff987e774e78aa71d29cbed7911d92d2ad7a139c15322e3a3656d6b | passes | rejected: plate 7 arch marks read as letters ("IVPETILIII") |
| v2 | 744492454a1633b03448c7bbc11da8028471b5872bfcb9ada7c360b5038108ac | fails: 0 found | not installed |
| v3 | 387532717aa106c580d0991cd842c05530c1e40d5fb117cdca86cdf92ec06a31 | fails: 2 found | not installed |
| v4 | 91bf814be842103e395eba8b9a4d3942512536f022ff6b1d55b54fffdaf41bdb | passes, 12 found | accepted |

v2 and v3 failed because neighbouring medallions merged through grey gutters. v4 added the gutter sentence and passed.

Review of v4: plate 7 is a plain notched arch with no letters, and there is no readable text or runes. Plate 12 (second robe) shows a small cross-like stitch, which the brief excludes. The coordinator's criterion is no letters, so v4 is accepted. The owner may ask for a re-cut of that robe.

## Cut check

The cut is the same as the module's `cutFocusSheet`, run from a scratch script because the function is not exported. It uses `findRegionsAdaptive` with 4 x 3 columns and rows, then the same extract, contain-fit, round alpha and 100 x 88 padding. All three sheets found their medallions in reading order at about 310 to 330 px each. The native-size previews read clearly.

## Ledger

`hoi4.image_status` reported `ledger.chain_ok: false` at entry 3763 before any call in this task. This is not caused by this work and needs the ledger owner.

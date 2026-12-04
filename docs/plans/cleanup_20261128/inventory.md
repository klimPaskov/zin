# Cleanup inventory (phase 1, 28 November 2026)

Nothing has been deleted.
Built from `git status`, `git branch`, `git worktree list`, `du` and the last commit date of each path.
"Live" means a running lane's STATUS, README or last commit points at it; where I could not confirm, the row says "unverified" and the action is "ask owner lane".
C: had 29 GB free at the time of the scan, below the 30 GB floor.

## 1. Untracked clutter in the checkout

8,039 untracked entries outside `.hoi4-imagegen/` (`git status --porcelain --untracked-files=normal`).

| Path | Size | What it is | Owner lane | Live use | Proposed action |
| --- | ---: | --- | --- | --- | --- |
| `tools/_gridtest.json` | 4 KB | grid test output | unknown | no reference found | delete untracked |
| `tools/ab_log.txt` | 4 KB | A/B test log | unknown | no | delete untracked |
| `tools/content/_dds2png.tmp.mjs` | 4 KB | temp converter | content builder | no (name says tmp) | delete untracked |
| `tools/content/k188_textures.png` | 248 KB | loose capture | K188 lane | unverified | ask owner lane |
| `overlay_check.json` | 1 KB | overlay check output in repo root | acceptance | unverified | delete untracked |
| `tools/world/__pycache__`, `tools/longrun/__pycache__` | small | Python bytecode | none | no | delete untracked (or add to `.gitignore`) |
| `gfx/fonts/zin_vic_22_bl.dds`, `zin_vic_22.dds`, `zin_vic_18s.dds`, `zin_vic_18.dds`, `zin_standard_18.dds`, `zin_hoi_20bs.dds`, `zin_hoi_18mbs.dds` | about 1 MB each | generated font sheets with no tracked `.fnt` of the same name | UI/fonts lane | unverified: must check whether a tracked `.fnt` points at them before any action | keep until the font owner confirms |
| `art/source/design_refs/map_style_concept_c_woven_world-v1.png`, `art/source/map_style/` (24 MB) | 24 MB | map style concepts; `art/source/` is off limits | map-style | yes (provenance) | keep, not mine to judge |
| `docs/assets/flags_v3/` (6,532 files) | 2.8 GB | flag generation outputs (processed PNGs, contact sheets) | worker 7 flag runs | yes, flag runs | keep, off limits |
| `docs/assets/people_looks/` | 1.6 GB | peoples' look concepts | people_looks lane | yes (commits 28 Nov) | keep |
| `docs/assets/interface_r3/` (536 files) | 703 MB | interface round 3 concepts | interface_r3 lane | yes | keep |
| `docs/assets/zin_einar_watch/` (264 files) | 170 MB | Einar watch art | unverified | last plan commit 22 Nov | ask owner lane |
| `docs/assets/zin_art_debt/` (80 files) | 114 MB | art debt workspace | art_debt | plan folder last touched 23 Nov | ask owner lane |
| `docs/assets/economy_windows/` (82 files) | 128 MB | economy window sheets and prompts | UI lane | unverified | ask owner lane |
| `docs/assets/mantle_display/` | 83 MB | mantle display art | unverified | unverified | ask owner lane |
| about 60 further untracked `docs/assets/<feature>/` folders (k158_flag_test, k158_flag_test2, k162_lake, k170_creature_test, k285_*, k266_*, k260_men, k247_elves, k233_ice_clans, and others) | small each | feature art workspaces | various | unverified | per "Specs and Plans": remove only for finished features with no runtime reference; ask each lane |
| `docs/plans/flags_v2/`, `docs/plans/zin-lead/` (70), `docs/plans/assets_bulk/` (28), `docs/plans/portraits_new_realms/` (17), `docs/plans/aenor_rework/`, `coldor_rework/`, `interface_r3/` and others | mixed | untracked plan and log files | lanes | yes | keep; `assets_bulk` is the assets lanes' queue (off limits) |

### `.hoi4-imagegen/` (for the assets lead, not deletable by this lane)

| Path | Count | Size | What writes it | Proposed action |
| --- | ---: | ---: | --- | --- |
| `.hoi4-imagegen/plans/` | 10,185 files | 261 MB | the `hoi4_imagegen` MCP: one free plan per generation request | assets lead judges; a plan not referenced by the ledger is likely stale |
| `.hoi4-imagegen/records/` | 470 files | 18 MB | the same MCP: per-asset records (`additions_flags.<TAG>.json` and others) | assets lead; tracked `ledger.jsonl` is modified and in use |

Together they are most of the 18,436 untracked entries.

### `docs/plans/zin-lead/captures/` (2.7 GB, owned by the lead, only 27 files tracked)

Capture runs named by the commit they tested, newest file date in brackets.
Largest: `c5ad9ec2c_t0` 174 MB (18 Nov), `b2_lane_bcd` 171 MB (23 Nov), `b1_lane_ab` 149 MB (23 Nov), `23e6f414a` 127 MB, `84f592c0b` 126 MB, `17fc500b3` 121 MB, `68d749273` 103 MB, `9d3debe43` 102 MB, `w4_c3_x10` 100 MB, `f37fe9707` 97 MB.
Fourteen more hash-named runs are 68 to 87 MB each (14 to 19 Nov), then `21bf6c3ed_c2` 74 MB, `ui` 69 MB, `21bf6c3ed_c1` 42 MB, `8781ec09c_wa2` 34 MB, `8781ec09c` 33 MB, `focus` 26 MB, `road` 16 MB, `map` 8 MB, `concepts` 8 MB.
Nearly all are 14 to 19 November runs; the two newest (23 Nov) are `b1_lane_ab` and `b2_lane_bcd`.
Proposed: the lead puts these to the owner as their own group.

## 2. Scratch roots outside the repo

| Path | Size | Owner and state | Live | Proposed action |
| --- | ---: | --- | --- | --- |
| `C:/zr3` | 25 GB | rework worktree `wt` (zin-focus-2), `land` (detached worktree), `k189b`, `pp_panel`, many older roots and loose files | `wt`, `k189b`, `pp_panel` live | break down below; delete only the old subfolders after the lane confirms |
| `C:/zp` | 13 GB | zin-build's pin worktree | live | keep |
| `C:/zpv` | 5.1 GB | ui-d's preview root | unverified | ask ui-d |
| `C:/zmap` | 2.0 GB | map-relief; `relief` live | partly live | keep `relief`, ask map-relief about the rest |
| `C:/zpilot` | 867 MB | units pilot (3D) | unverified | ask units_pilot owner |
| `C:/zworld` | 679 MB | zin-world-2 | live | keep |
| `C:/zui` | 369 MB | ui-b; `stage2` live | partly live | keep `stage2` |
| `C:/zlog` | 335 MB | logs | unverified | ask the lead; likely old run logs |
| `C:/zuic` | 296 MB | UI capture root | unverified | ask the UI lanes |
| `C:/zrv2own` | 309 MB | review root | unverified | ask the lead |
| `C:/zlongrun` | 259 MB | zin-longrun; `hist-2` live | live | keep |
| `C:/zint` | 4 KB | empty | none | delete (empty) |

Where `C:/zr3` subfolders are listed in the appendix below they were measured separately.

`tools/acceptance/work/` (278 MB, untracked, no commits): `b28-topbar` 14 MB, `live-base` 3.2 MB, `map-c3-topbar` 57 MB, `map-style-c1` 47 MB, `map-style-t0` 56 MB, `map-style-t0-plain` 56 MB, `models-ov` 2.2 MB, `portraits-drive` empty, `road-capture-trail` 16 MB, `road-capture-whisper` 16 MB, `topbar-x10` 14 MB.
These are scratch overlays.
I must not touch them while a Linux run may be on; ask the lead first.
Proposed: delete the overlays whose lanes (topbar, map style, road capture) have landed, after the lead's go.

Disk: C: 29 GB free of 931 GB at the scan.
The two largest wins that need no judgement of content are old `C:/zr3` subfolders and `docs/plans/zin-lead/captures`.

## 3. Backups

| Item | Size | What it is | Proposed action |
| --- | ---: | --- | --- |
| branch `backup/pre-publish-20261018` | 2 commits | state before publishing, 18 Oct | keep until the owner says; two commits are not on `master` |
| branch `k189-rework-backup` | 3,623 commits ahead of `master` | backup of the K189 rework, tip 28 Nov | keep: not merged, and fresh |
| `*.bak` files in tracked tree | none found | | none |
| `mk_all.r14.bak` | in `C:/zr3/pp_panel` (or `pp_audit`), peoples lane's backup | peoples lane (paused) | asked-later |

## 4. Docs: plan folders under `docs/plans/`

Dispositions use the CLAUDE.md categories.
I have only git dates and file names as evidence, so every disposition is "proposed" and the lane that owns the folder should confirm it before any merge or removal.
Folders with a commit on 27 or 28 November are treated as active and not touched.

Active, last commit 27 or 28 November (keep): `achievements`, `aenor_fall`, `aenor_rework`, `assets_bulk`, `cleanup_20261128`, `coldor_rework`, `focus_k189`, `focus_layout`, `forces_manpower`, `flags_v2`, `gala_rework`, `goldoroth_rework`, `gunwyn_rework`, `interface_r3`, `lerendor_rework`, `longrun`, `magical_forest_rework`, `major_rework`, `map_relief`, `mirolon_rework`, `noris_rework`, `owner_review_20261105`, `people_looks`, `peoples_systems`, `playtest_20261128`, `realm_tree_seeds`, `roster_v2_build`, `stabilo_rework`, `tier_b`, `ui_fixes`, `ui_lane_b`, `volgan_rework`, `world_build`, `worshipdom_rework`, `zin-build`, `zin-lead`, `zin-start-state`, `zin_defines`, `zol_rework`.

Older folders (last commit 21 November or earlier, or 22 to 23 November with a handoff):

| Folder | Files | Last commit | Evidence | Proposed disposition |
| --- | ---: | --- | --- | --- |
| `audit_20261121` | 135 | 2026-11-21 | audit round, pictures in `map_pictures/` | implemented or superseded by the 21 Nov brief; confirm, then merge to one summary |
| `map_rebuild` | 159 | 2026-11-22 | old map rebuild | superseded by `map_relief` and `world_build`; confirm |
| `map_style` | 134 | 2026-11-19 | style round before K201 | superseded (K201 dropped woven cloth); confirm |
| `map_frame` | 55 | 2026-11-22 | README | confirm with map lane |
| `world_regions`, `world_scale` | 18, 8 | 2026-11-22 | READMEs | promoted to `docs/world/`? confirm |
| `ui_overhaul` | 509 | 2026-11-23 | handoffs | superseded by `interface_r3`; largest old folder, confirm |
| `zin-art` | 67 | 2026-11-22 | flags and portraits handoffs | superseded by `flags_v2` and `people_looks`; confirm |
| `zin-map` | 32 | 2026-11-23 | rekey handoff | implemented? confirm |
| `art_debt`, `art_first`, `canon_art_fixes` | 25, 10, 21 | 2026-11-23 | READMEs | implemented; confirm and fold into one note |
| `einar_watch` | 30 | 2026-11-22 | window handoff | implemented? confirm |
| `portraits_sun_elves`, `portraits_new_realms` | 21, 7 | 2026-11-23, 22 | | confirm with portraits lane |
| `units_pilot`, `zin-3d-surfaces` | 6, 4 | 2026-11-23 | `3d_status.md` | queued (3D batch priority); keep |
| `trailers`, `loading_screens_k105`, `great_wall`, `high_roads`, `tutorial`, `super_events`, `story`, `technology`, `deep_history`, `map-import`, `new_peoples`, `focus_new_trees` | 1 to 8 each | 5 to 23 Nov | handoffs only | most likely implemented or queued; one-line check per folder needed |
| single-file folders (`canon_art_audit`, `canon_story_art`, `chronicle`, `chronicle_v2`, `coldor_long_ice`, `earthly_names`, `east_west_depth`, `event_text_budget`, `gektor_k214`, `goldoroth_k79`, `isles_of_myth`, `k101_colonies`, `k106_original_beings`, `k107_red_necromancers`, `k215_rare_peoples`, `kinds_c`, `map_edge`, `peoples_of_the_realm`, `perils_of_aoaz`, `roster_integration`, `the_waking`, `vanilla_remnants`, `volgan_look`, `zin-characters`, `zin-errors`, `flags_k154`) | 1 to 7 | 5 to 23 Nov | one document each | candidates to merge into a single `docs/plans/archive_index.md` after each is classified |

I did not read these folders' contents; this table is a triage, not a verdict.
Phase 2 should classify the single-file folders with a short reading pass, one at a time.

`docs/assets/<feature>/` workspaces: none can be called finished from here.
Every one I list as untracked is a work product with no tracked copy, so deleting it is permanent.

## 5. Branches and worktrees

| Item | Evidence | Proposed action |
| --- | --- | --- |
| `master`, `origin/master` | | keep |
| `zin/integration-r3` (current) | 3,779 commits ahead of `master` | keep |
| `zin/additions-move-r1` | 199 ahead of `master`, tip 9 Nov | not merged; ask whether the additions moved into integration-r3, then delete the branch (recoverable from reflog only) |
| `backup/pre-publish-20261018`, `k189-rework-backup` | see group 3 | keep |
| worktree `C:/zp` (detached `69b731539`) | zin-build's pin | live, keep |
| worktree `C:/zr3/wt` (detached `bd2e6d788`) | focus reworks | live, keep |
| worktree `C:/zr3/land` | removed by the lead on 28 November | done |

Compare against `zin/integration-r3`, not `master` (master stays behind until the owner's publish); that comparison is still to be run in phase 2.

## Appendix: `C:/zr3` breakdown

| Subfolder | Size | State | Proposed action |
| --- | ---: | --- | --- |
| `C:/zr3/wt` | 9.6 GB | live (focus reworks) | keep |
| `C:/zr3/land` | 9.6 GB | removed by the lead on 28 November (clean, its commit is on the branch) | done, nothing left to do |
| `C:/zr3/pp_panel` | 2.1 GB | live | keep |
| `C:/zr3/b1_pv` | 1.3 GB | old preview root | ask owner lane, likely delete |
| `C:/zr3/k189b` | 713 MB | live | keep |
| `C:/zr3/pp_audit` | 492 MB | audit scratch | ask, likely delete |
| `C:/zr3/k194`, `art`, `b28`, `b33`, `b34`, `rv`, `b32`, `x`, `frame_pv`, `b31`, `b37`, `b36`, `first_pass`, `road_whisper`, `road_trail` | 290, 229, 121, 107, 104, 91, 81, 68, 49, 49, 41, 40, 27, 7, 7 MB | older staged builds and previews | ask each lane, likely delete (about 1.3 GB together) |

Other roots, measured by subfolder: `C:/zmap/relief` 1.8 GB (live), `frame` 101 MB, `wall` 84 MB; `C:/zpv/ui-a`, `ui-b`, `ui-c`, `ui-d`, `shared` 1.1 to 1.2 GB each (714 MB for `ui-d`; ui-d's root is live, the others unverified); `C:/zpilot/workspaces` 501 MB, `mods` 193 MB, `base` 173 MB; `C:/zworld/workspaces` 488 MB, `mods` 192 MB; `C:/zui/b2` 171 MB, `b3_save` 68 MB, `cas_append.tmp` 30 MB (`stage2` live); `C:/zlongrun/l8f` 106 MB, `_cache` 51 MB, `hist-1` 44 MB, `hist-1-tri` 31 MB, `ov-l8-zol2` 26 MB (`hist-2` live, not touched).
`C:/zr3/land` is already gone, which freed 9.6 GB; the old `C:/zr3` previews are the next largest safe space.

## Owner-lane answers

- ui-b (28 Nov): keep `C:/zpv/ui-b`, `C:/zui/b2`, `C:/zui/b3_save`; `C:/zui/cas_append.tmp` (30 MB, its commit helper's temp file) is ok to delete; `C:/zr3/b1_pv` is not ui-b's (looks like another lane's bar previews, perhaps ui-a); `C:/zpv/ui-a`, `ui-c`, `shared` are not ui-b's.
- ui-d (28 Nov): `C:/zpv/ui-d` is keep for now (pending Mantle, province and sea renders; ok-to-delete once its `out/` renders are sent); `C:/zui/stage2_d` is keep until ui-b's capture runs; `ui-a`, `ui-c`, `shared` and `C:/zuic` are not ui-d's.
- assets lead (28 Nov): keep `.hoi4-imagegen/plans` and `records` (the tool's own state: plan ids, approvals, review records the ledger and paused lanes point to; never hand-edit; ask the imagegen worker for the tool's route if space matters). `C:/zpilot` is the playtest lane's and `C:/zworld` the world-build or map lane's, not the assets lane's.
- map-relief (28 Nov): `C:/zmap/wall` (84 MB, worker 10's superseded cloud-wall overlays) is ok-to-delete; keep `C:/zmap/relief`; `C:/zmap/frame` (101 MB, frame7 art staging and UI frame reports, 22 Nov) is not theirs, ask the UI lanes; `C:/zrv2own` (309 MB, roster_v2 ownership-write migration, `tools/migrations/roster_v2_ownership_write.md`) is not theirs, ask world-build.
- zin-longrun (28 Nov): in `C:/zlongrun` keep `hist-1` (44 MB), `_cache` (51 MB, read by hist-2), `ov-l8-zol2` (26 MB), the small `l8-preedit`, `wer-preedit`, `wer-after`, `l8-audit`, `wer-audit` evidence folders and `l8-pick.cmds`; ok to delete `l8f` (106 MB, log and summary kept in `docs/plans/longrun/l8`), `hist-1-tri` (31 MB, findings in faults.md L8), `ov-l8-zol1` (2.9 MB), `l8f-bootfail1` and the loose `*.console.log`, `t_*.log`, `forces_test.log`, `realm_life_test.log`, `l8_runlog_start.txt`. `C:/zlog` and the 11 overlays in `tools/acceptance/work` are not theirs; no long run uses them.

## Phase 2 log (28 Nov, after the owner's answers 325 to 328 relayed by the lead)

Deleted (C: went from 36 GB to 40 GB free, plus the captures below):
- G8: all 934 untracked files under `docs/plans/zin-lead/captures` (`git clean`); the 27 tracked pictures stay.
- `C:/zlongrun`: `l8f`, `hist-1-tri`, `ov-l8-zol1`, `l8f-bootfail1`, `hist-1-tri.*.console.log`, `l8f.console.log`, `forces_test.log`, `realm_life_test.log`, `l8_runlog_start.txt`, `t_*.log`.
- `C:/zmap/wall`, `C:/zui/cas_append.tmp`.
- `C:/zr3`: the old lead's `b28` to `b37`, `k194`, `art`, `rv`, `x`, `frame_pv`, `first_pass`, `road_trail`, `road_whisper`, `court_ck`, `extra`, `at_flag_case`, `agent_tools_cases` and every loose file in the root.
- G1: `tools/_gridtest.json`, `tools/ab_log.txt`, `tools/content/_dds2png.tmp.mjs`, `overlay_check.json`, the two `__pycache__` folders.

Kept or held:
- Lane asked to keep: `hist-1`, `_cache`, `ov-l8-zol2` and the L8/WER evidence folders (zin-longrun); `C:/zpv/ui-b`, `C:/zui/b2`, `b3_save` (ui-b); `C:/zpv/ui-d`, `C:/zui/stage2_d` (ui-d).
- Held, no owner answer yet: `C:/zr3/b1_pv`, `C:/zpv/ui-a`, `ui-c`, `shared`, `C:/zuic`, `C:/zmap/frame`, `C:/zrv2own`, `C:/zlog`, `tools/acceptance/work` (zin-longrun says not theirs and I do not touch it while a run may be on), `C:/zr3/pv`, the empty shell `C:/zr3/land`, `tools/content/k188_textures.png`, the seven untracked `gfx/fonts/zin_*.dds`.
- `pp_*` folders (`pp_after` 2.6 MB, `pp_fifth` 4.3 MB, `pp_raid` 2.8 MB, `pp_audit`, `pp_panel`): wait for the peoples lane.
- Branches: `git branch -d` refused all three (`zin/additions-move-r1`, `backup/pre-publish-20261018`, `k189-rework-backup`), so they hold work not in `zin/integration-r3` and stay.
- G10 (114 art sources) waits for zin-build's "applied".
- Lead ruling (28 Nov): `C:/zlog` entries dated before 25 Nov and named by no script or plan are deleted (402 of 447; 335 MB down to 102 MB). Kept: the 45 newer entries and `__pycache__`, `hyb`, `k147_int-*.png`, `linux_error_diag.log`, `restore`, `topbar_loop_best.png`, `weave_preview.png`, `zin_capture_events.txt` (named elsewhere).
- `tools/acceptance/work` (11 overlays, all dated 6 to 19 Nov) held: `heavy-slot.sh` was not found, so I could not confirm no WSL game run, and `topbar-x10`, `map-c3-topbar` and the map-style overlays are named by `tools/acceptance/overlay-run.sh`, `docs/plans/interface_r3/topbar_design_loop.md` and `docs/plans/map_style/*`.
- ui-a (28 Nov): keep `C:/zpv/ui-a`; `C:/zr3/b1_pv` (1.3 GB) ok-to-delete; `C:/zpv/shared` is the default root of `tools/ui_preview` for any lane without `--root`, keep.
- ui-c (28 Nov): keep `C:/zpv/ui-c` and `C:/zuic` (now 193 MB; the lane removes the rest itself); `C:/zmap/frame` is not theirs.
- zin-world-2 (28 Nov): keep `C:/zworld/workspaces` and `C:/zworld/mods`; `C:/zrv2own` (309 MB, stale ownership-write preview) ok-to-delete.
- The removal of `C:/zr3/b1_pv` and `C:/zrv2own` was refused by the harness's safety check, so both still exist; they need a person to remove them.
- Still open: `C:/zmap/frame` and `C:/zr3/pv` (ui-a asked once more, unclaimed so far), `tools/acceptance/work` (waits for the lead's "applied").
- ui-a, second answer (28 Nov): no claim on `C:/zr3/pv` or `C:/zmap/frame`. Warning: `C:/zr3/pv` holds junctions (`common`, `gfx`, `localisation`) into the live mod checkout; remove those three links themselves first (non-recursive), then the rest. I did not touch either folder. After my earlier deletions `git status` shows no deleted tracked files in the checkout.
- Done by the lead on the owner's word (28 Nov): `C:/zr3/b1_pv`, `C:/zrv2own`, `C:/zmap/frame` and `C:/zr3/pv` removed (the three junctions of `pv` unlinked alone first; no tracked file deleted). C: at 42 GB free.
- After "applied" (07cd1de1e): `tools/acceptance/work` unnamed overlays `b28-topbar`, `live-base`, `portraits-drive`, `road-capture-trail` deleted (slot status showed no WSL game run); kept `map-c3-topbar`, `map-style-*`, `models-ov`, `road-capture-whisper`, `topbar-x10`, which scripts or docs name. C: at 60 GB free.

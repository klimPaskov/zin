# ZIN lead: resume (4 December 2026, 23:00)

Run this first: it shows what landed last and where the focus lane stands.

```
cd "C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"; git log --oneline -15; sed -n '/^## State/,/^## How the lane works/p' docs/plans/major_rework/RESUME.md
```

The lead is `local_2a7f7ac2-e94d-4f17-817e-903439928bd9`, and the coordinator is `local_9f68f2a4-13f5-4a79-9202-599a6ab87ed7`.
The longer state is in `STATUS.md` (resume packet at the top), `HANDOVER_20261204.md` and `findings_register.md` beside this file; the owner's own page is `STATE-FOR-OWNER.md`.
The subscription ends at the start of 5 December; until then the coordinator's last-hour rules hold for every lane (`C:/Users/klimp/Documents/Projects/hoi4-factory/.work/coordinator-notes/broadcast-2026-12-04-limit.md`).

## Next steps, in order

1. The focus lane (`zin-focus-3`, `local_c9c264cf-40c7-4756-bf8e-45610daea070`) has joined the four majors into connected blocks under answer 410. The renders are in the lead's notes folder under `major_renders_r5`.

   | Tree | Commit | Blocks |
   | --- | --- | --- |
   | Noris | `e39811d6a` | 18 to 5 |
   | Mirolon | `c789df0eb` | 20 to 5 |
   | Coldor | `596c3469d` | 15 to 5 |
   | Aenor | `ba57f7764` | 33 to 19 |

   None passes the lead's eye check yet. The fix pass runs in this order, one tree per step:
   - Noris: the dotted join to The Covenant of a New Age crosses about 9 columns;
   - Mirolon: a 17-column bare run on the Wardens' Hall bar, and the chain at The Bargain Kept that seems to touch the Storm Comes bar;
   - Coldor: bare runs of about 20, 16 and 14 columns on the Frost-Hall, Winter Crown and War of the Runaways bars;
   - Aenor: the lead's story call places the 6 event-opened chapters, the 5 Fifth Age chapters and the 4 joins under their trunks.

   **Answer 412 (23:05) replaces those limits.** The owner saw Mirolon (`458e01a9a`) and said it was much better, but rejected two things: "still random long connectors and unnatural layout", and the painted exclusive line ("looks fake").

   The new rules:
   - no bar wider than about 10 columns in total;
   - a trunk's big routes stand side by side as packed top-row roots, connected by short joins between neighbouring blocks;
   - no chain deeper than about 5 focuses without a branch or a join;
   - no holes in the layout.

   Fixes made under the old canopy rule (Noris `b252d562f`, Mirolon `458e01a9a`, Coldor `67747f0c8`) are superseded. Re-lay Mirolon first.

   Nothing may be painted into a render. No tree goes to the owner until Agent Tools 4.22.1, from the branch `fix-focus-exclusive-lines` in `C:/Users/klimp/Documents/Projects/hoi4-agent-tools-wt-exline` (not built or released; the runtime is still 4.21.0), draws the game's own exclusive link, or until a game capture exists.
2. Answered (answer 411, "Yes, show it"): the trailer may show Worshipdom's Auric star flag as drawn, and `docs/plans/trailers/captures_20261204/d2_great_realms_row.png` is released to the coordinator. The open question to the owner is whether to push this branch to the public GitHub repository; until he answers, it stays local.
3. The next build runs only on the owner's word (answer 409). It carries:
   - tier B `5cd55ac00`, Noris and the majors once they pass;
   - forms of rule `29a8d1c5f` and emblems `9a28ec064`;
   - zin-ui's `d9758525a`, `aa21ec390`, `569115e9f`, `8fc33ea40` and `2c33e05d9`;
   - the asset checks on the new `small_*.dds`.

   Restore the 229 `art/source` pieces the apply plan deletes from HEAD, and never commit their removal. The build lane's note is `docs/plans/zin-build/RESUME.md`.
4. After that build, check in the game whether Crown and Council still shows base-game law and designer icons, then capture again for the trailer.

## Open faults (not being fixed tonight)

- **The Mac's first start (D-232)** ran the applied build `6eb06749b` at about 22:40 on 4 Dec. It reached the main menu in 48 s with 15,567 provinces and a memory peak of 3.78 GB, and Live Tools attached. Its `error.log` has 62 lines:
  - `has_country_flag` and `set_country_flag` in an invalid scope, five times;
  - an unexpected token near line 1155;
  - "Cost for normal missions not implemented", sixteen times (a decision with a mission timeout that carries a cost).

  The file names are in the Mac lead's run log; ask the coordinator for them.
- **The devil's sounds** are wired by the kit branch `3d-unit-sounds` (`5a732618`, no full Validate yet) with `wire_unit.py` on the devil job root. Wiring stops on a missing sub-unit sprite `zin_devil` and two counter icons. The devil model is held and never shown.
- **Crown and Council** showed base-game law and production icons in tonight's capture. `569115e9f` is meant to fix this in source; it is not built or seen in the game yet.
- **Badges:** of tonight's 162 badges in `e10c252d9`, the lead fails 4 and 23 wait for a second review. The list is in the lead's shared notes folder, `C:/Users/klimp/AppData/Local/Claude-Data/claude_pzs8sxrjxfjjc/side-session-notes/local_2a7f7ac2-e94d-4f17-817e-903439928bd9/badge_review_unsure_20261204.md`.
- **3D:** `demon_n` is held (tongue, neck). The dragon and the horse are cleared as labelled renders only.
- **Focus renders:** the renderer draws exclusive marks but not the line. The fix (Agent Tools 4.22.1, issue 355) is not installed (findings register row 18).
- **Provenance:** a lane emptied and rewrote `art/source/provenance.jsonl` on 4 Dec. Which lane it was is still unknown.
- **Not pushed:** `zin/integration-r3` is 4,240 commits past `origin/master` (8 Nov). The GitHub repository is public and the branch holds unreleased lore and plans, so it is pushed only on the owner's word. Everything is committed locally.

## Lanes

Only the focus lane and the assets lead (`local_87bd5843-bd6b-42d6-b517-dfbdfd4688a0`) work under answer 409. The others are idle, never archived:

| Lane | Session | Its own note |
| --- | --- | --- |
| zin-build | `local_c6b3aaf5-1399-4edd-9a8e-8214b680b56d` | `docs/plans/zin-build/RESUME.md` |
| zin-capture | `local_32f8cb6c-a469-4ead-92a9-968ea3aa2d0f` | `docs/plans/trailers/captures_20261204/README.md` |
| zin-ui | `local_b45d52f0-913b-4281-a35f-a19a6141c03b` | its interface lane C notes (`3e57e9643`) |
| zin-ui-design | `local_ca2ae1c8-aca6-4455-a712-6be22807f20f` | none |
| zin-playtest | `local_52c3a83c-aa2a-4405-8bff-c5aa2e5df13b` | none |
| zin-world | `local_a7d61257-554a-4be5-81aa-823e4cefb5ca` | none |
| zin-tierb | `local_3370c3a8-c16d-433d-97b0-769aa9711abf` | none |

No heavy slot, game or container was left running when this note was written.

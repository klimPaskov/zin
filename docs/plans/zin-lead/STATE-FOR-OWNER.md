# ZIN: what you can open now (4 December 2026, 23:00)

Every path is a full path on this PC. Nothing here needs a session to open.

## The game

| What | Where | State |
| --- | --- | --- |
| Applied build `6eb06749b` (tonight, 22:05) | The mod folder `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin` | It runs on the Linux copy, and a scratch copy on the Mac reached the main menu. The Mac's error log has 62 lines (faults below). ZIN stays disabled in the Windows launcher until you enable it. |

## Pictures to look at

| What | Where | State |
| --- | --- | --- |
| Game captures for the trailer | `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\plans\trailers\captures_20261204\` (its `README.md` lists every file and fault) | A fresh reviewer judged every file. Two pass: `f1_aenor_idea_pictures.png`, and `d2_great_realms_row.png` (released for the trailer with Worshipdom's Auric star as drawn, your answer 411). The rest show window faults, and the trailer does not use them. |
| The four majors' focus trees (the renders you answered tonight) | `C:\Users\klimp\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_2a7f7ac2-e94d-4f17-817e-903439928bd9\major_renders_r2\` (Noris, Mirolon) and `...\major_renders_r4\` (Aenor, Coldor) | You rejected these in answer 410 (too many separate branches). The focus lane is joining each tree into a few connected branches, Noris first. |
| Trailer inventory and canon sheet | `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\plans\zin-lead\trailer\` | Checked by the lead. No fresh reviewer has read them. |
| Badge review of tonight's 162 focus badges | `C:\Users\klimp\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_2a7f7ac2-e94d-4f17-817e-903439928bd9\badge_review_unsure_20261204.md` | The lead fails 4 as modern reads (red flags, a prohibition sign), and 23 wait for a second review. |
| Teaser plates for the trailer (2048 x 768) | `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\plans\assets_bulk\teaser_plates\out\`; the art lane's own page is `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\plans\assets_bulk\STATE-FOR-OWNER.md` | Four are released to the trailer after a fresh reviewer and the lead's modern-read check passed them: `great_wall`, `aenor_isle`, `western_crossing` and `four_camps-v2`. Three are redrawn at v3 and wait for their own fresh review:
<br>• `concord_council`: a red diamond on white read as the Red Crystal emblem.
<br>• `open_gates`: a swirling fire portal read as a game portal.
<br>• `black_north_marches`: a veiled mother and child read as a Madonna, and the banners as plain black flags. |
| Your answers, all of them | `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\specs\owner_answers_20261121.md` | Up to date through answer 411. |

## Known faults

- **The Mac's error log:**
  - five flag checks in a wrong scope;
  - one unexpected token near line 1155;
  - sixteen missions that carry a cost the engine does not support.

  Recorded, not fixed tonight.
- **Window faults from tonight's captures:**
  - three are fixed in source but not built yet: the decision cost text, the decision icon size and the event picture's seat;
  - Crown and Council's base-game icons are also fixed in source, but only the next build will show whether the game takes the change.
- **The devil unit's sounds** stop on a missing unit sprite and two counter icons. The devil model itself is held.

## Missing

- No focus tree is in the game yet. It needs a tree that passes your layout answers, the new focus backdrop, ZIN's own exclusive-link art, and badges in Aenor's style.
- The new map (round 14), the roster v2 apply and the tag-ceiling proof wait under "essentials only" (answer 409).
- The next build waits for your word.
- The work since 8 November is committed on this PC (branch `zin/integration-r3`) but not pushed. The GitHub repository is public and the branch holds unreleased lore, so it waits for your word.

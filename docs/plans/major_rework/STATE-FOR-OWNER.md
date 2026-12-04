# The four reworked major trees: what you can open now

Owner answer 410 (4 Dec): too many separate branches; the routes are being hung from a few shared trunks, one tree at a time (Noris, Mirolon, Coldor and Aenor are done; Aenor's lower bands are only partly connected).

## What you can open

- Noris, connected (answer 410): `C:\Users\klimp\AppData\Local\Claude-Data\claude_pzs8sxrjxfjjc\side-session-notes\local_2a7f7ac2-e94d-4f17-817e-903439928bd9\major_renders_r5\noris_full.jpg`, with close-ups `noris_closeup1.jpg` and `noris_closeup2.jpg` in the same folder.
- Mirolon, connected (answer 410): `mirolon_full.jpg`, `mirolon_closeup1.jpg` and `mirolon_closeup2.jpg` in the same `major_renders_r5` folder.
- Coldor, connected (answer 410): `coldor_full.jpg`, `coldor_closeup1.jpg` and `coldor_closeup2.jpg` in the same folder.
- Aenor, partly connected (answer 410): `aenor_full.jpg`, `aenor_closeup1.jpg` and `aenor_closeup2.jpg` in the same folder.
- The earlier layouts you rejected in answer 410: `...\major_renders_r4\` (Aenor, Coldor) and `...\major_renders_r2\` (all four), same parent folder.
- Each tree's build notes, with its numbers: `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\plans\<realm>_rework\build_notes.md` (noris, mirolon, coldor, aenor).

## State of each tree

| Tree | State | Looked at by | Known faults |
| --- | --- | --- | --- |
| Noris | Connected (b252d562f): 18 root blocks to 5; widest solid bar 23 columns; longest bare run 12; longest line 2 rows; every parent within 1 column of its children | Lead: passed after one fix (the Keepers Renewed's dotted join) | The Question of the East stands beside the Fifth Age block and is not hung from a focus, because any of three focuses in different routes opens it. |
| Mirolon | Connected (458e01a9a): 20 root blocks to 5; widest solid bar 34 columns (the Wardens' Hall canopy, children spread along it); longest bare run 12; longest line 2 rows; every parent within 0.5 columns of its children | Lead: looked at c789df0eb, sent back for the Hall's 17-column run; fixed, waiting on the lead's second look | Envoys from Nafeher stands alone, because only a condition opens it. |
| Coldor | Connected (see the latest Coldor commit in git log): 15 root blocks to 5; widest solid bar 33 columns (the Frost-Hall canopy, children spread along it); longest bare run 12; longest line 2 rows; every parent within 0.5 columns of its children | Lead: looked at 596c3469d, sent back for three bare runs; fixed, waiting on the lead's second look | None known |
| Aenor | Partly connected (ba57f7764): 33 root blocks to 19; five trunks on the top row; widest solid bar 29 columns; longest line 2 rows; every parent within 0.5 columns of its children | Not yet: waiting on the lead's eye check | Still too many separate blocks below the top row: six event-opened chapters, the Fifth Age's five, and four single joins with no common step. These need a story decision (which trunk each event chapter belongs to) before they can hang. |

## What is missing in every render

- The icons are catalog icons or accepted badges standing in until each tree's set is installed.
- The backdrop is being redrawn (answer 408).
- The renderer draws the exclusive marks but not the line between them; the line is drawn in the render stage only.

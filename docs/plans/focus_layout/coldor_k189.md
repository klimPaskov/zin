# Coldor's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the next major's tree to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite as blocks of their own under the short routes; no connector longer than three rows through empty space; short cross-links; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/coldor.json` and in the spec table `docs/specs/05_focus_trees/major/coldor.md`, which `focus_major_a.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/coldor_layout.mjs`.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| The Isengard Question | 0 to 2 | 0 to 7 | the open hand's lane and the iron hand's lane side by side; the Cold Lands at Peace under both |
| Iron and Furs | 4 to 6 | 0 to 6 | mines and furs meeting in the Forges, the halls and wool meeting in the Fires |
| The Western Ports | 8 to 10 | 0 to 6 | the harbour and the shipwrights meeting in Timber for the West, the sea road and the watch meeting in the Northern Fleet |
| The Kept Fire | 12 to 16 | 0 to 6 | Horidor and the steadings, their two leaves either side of the Winter Moot |
| The Old Peoples of the Ice | 18 to 20 | 0 to 5 | the hunters and the Frost-King's hall meeting in the Old Pacts |
| The Winter Crown | 22 to 26 | 0 to 10 | the council and the crown of 850 either side; Ports and Steadings between them; the two favours under both; the crown chain straight down to the Sun Crown |
| The Last Bridge | 28 to 38 | 0 to 7 | the tally's three holds and the count's three answers on one row; the Holds at Court under both; the three exclusive ways side by side, each a block of its own |
| The Winter Army | 4 to 8 | 8 to 12 | no prerequisite: under Iron and Furs |
| The World Beyond the Ice | 10 to 16 | 8 to 12 | opened by the war: under the Ports and the Kept Fire; its three exclusive answers side by side, the North Remembers under them |
| Beyond the Last Steading | 18 to 20 | 7 to 11 | no prerequisite: under the Old Peoples |
| The Silent Castle | 30 to 32 | 9 to 13 | no prerequisite: under the Last Bridge, between its ways |

## Inspect

- **Before:** verdict pass, score 100, 42 by 13. One connector ran through an unrelated plaque (the Crown of 850 to Ports and Steadings past the Marshal's Counsel) and one pair crossed. The render showed the faults the score did not: the court's root mid-canvas with a four-row drop, a three-row line down the iron hand's lane, Kin of the North dropping a dotted line two rows to the Cold Lands, four blocks floating as islands, and a 16 by 5 empty field at the bottom right.
- **After:** verdict pass, score 100, 39 by 14. No connector runs through a plaque. One pair still crosses (below). The longest connector through empty space is two rows, and the largest empty field is 6 by 6 cells.
- **Width:** 39 columns render 3939 px, about 2.5 screens at 1600 x 900, against 4227 px (about 2.6 screens) for the old 42. It is one row taller (1944 px against 1814 px).

## Links I would question (not changed)

- `guard_outside_the_hall` and `the_empty_hall` each take `guides_of_the_snow` or `watch_fires_of_the_north`. Two focuses that both take the same two parents as alternatives cross whatever their order. Putting the guard a row lower runs its line through the Empty Hall. Giving each focus one parent would remove the crossing.
- `isengard_swears` takes `charter_for_isengard` or `the_march_forts`, a dotted link from the iron hand's lane into the open hand's. This is intended (Isengard swears after either hand), but it is the only link between the two lanes.
- `the_holds_at_court` takes one of three holds and `compact_with_the_south`, so dotted bars run from the Mine Holds and the Timber Holds four and two columns across.
- `the_north_remembers` takes one of three ends, one from each exclusive answer of the World Beyond the Ice.
- The Winter Army, Beyond the Last Steading and the Silent Castle have no prerequisite, so no layout can tie them to a parent. Focus Navigation shortcuts to them would help.

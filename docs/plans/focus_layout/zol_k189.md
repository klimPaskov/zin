# Zol's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/zol.json` and in the spec tables `docs/specs/05_focus_trees/major/zol.md`, which `focus_major_c.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/zol_layout.mjs`.

## Why this tree is one row deeper

Zol's tree is the densest of the majors: 97 focuses filled half of the old 24 by 16 canvas, with no free column between the five start blocks. Blocks with a free column between them need more room. The width was the fixed limit, so the tree grew by one row, to 24 by 17.

Two things take the room:

- **The Servants need nine columns.** The Reluctance of Gods feeds the exclusive pair and the Divine Keep Their Silence, Orders Apart feeds the same pair, and the Whole Service joins three lanes. In the old six columns four of those lines ran through plaques.
- **The Dead cannot stand in the top band.** The Servants, the Presence, the Black Islands and the seat fill all 24 columns. The Dead is nine rows deep and ends in no other route, so it stands under the Servants on rows 8 to 16.

## How the bands were chosen

The three routes of Older Than Kings stand four columns apart, so their row is nine columns wide under the Presence's three. The Presence's trunk is therefore stretched: Older Than Kings stands on row 7, below the Servants' right-hand side, and the routes fan out on row 8 under the Servants and the Black Islands.

The Dead Rise follows the Hastened or the Appointed Hour, so those two routes stand side by side with the Rising between them, and the Long Patience stands on the left. This removes the old crossing of the Hastened Hour's line with the Long Patience's.

A Road Toward the South needs the Old Roads of Power (the seat) and the Routes Beneath the Isles (the islands). The islands and the seat therefore stand side by side at the right, the Routes Beneath the Isles on the islands' right, and the Convergence hangs between the two. The islands stand next to the Presence so that the Convergence is four columns clear of the route row.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| A. The Servants | 0 to 8 | 0 to 7 | the great (the Tending, the Great Bear the Weight), the lesser, the gods; Orders Apart between the great and the lesser; the exclusive pair under the Reluctance of Gods; the Great Bear the Weight, Service Without End and the Divine Keep Their Silence on one row, joined in the Whole Service |
| B. The Presence | 10 to 12 | 0 to 7 | a trunk in two-row steps to Older Than Kings |
| The routes | 7 to 15 | 8 | the Long Patience, the Hastened Hour, the Appointed Hour |
| G. The Long Patience | 6 to 8 | 9 to 13 | straight under its route |
| F. The Rising | 9 to 15 | 9 to 14 | Strike While They Sleep and the Dead Rise under the Hastened Hour; three landings on one row; Two Darknesses Meet and the Land Made Waste; the exclusive pair and the Isles Hold; What the War Leaves |
| D. The Black Islands | 15 to 19 | 0 to 7 | the hulls' lane on the left; the exclusive Let Them Talk and Keep the Isles Dark; the arc, the straits and the island hosts; the fleet and the Routes Beneath the Isles |
| C. Furviatlon and Šodolôrō | 21 to 23 | 0 to 6 | the seat and Šodolôrō, the wastes and the wandering dead, the long reach, the Seat Endures, the Old Roads of Power |
| H. The Convergence | 19 to 21 | 7 to 13 | between the Routes Beneath the Isles and the Old Roads of Power |
| E. The Dead | 0 to 4 | 8 to 16 | opens at the start: under the Servants |

## Inspect

- **Before:** verdict pass, score 100, 24 by 16. The inspector found:
  - six connectors through plaques, four of them in the Servants (the Reluctance of Gods' lines through Orders Apart and the Divine Keep Their Silence, the Great Bear the Weight's line through Service Without End), one in the Dead and one under the Dead Rise;
  - two shared bars;
  - the crossing of the Hastened Hour's and the Long Patience's lines;
  - three needless detours.

  The render showed more: the Dead Rise's three landings on two rows, the hulls' lane dropping three rows, and a 9 by 6 empty field at the bottom right.
- **After:** verdict pass, score 100, 24 by 17. No connector runs through a plaque and no bar is shared. Every route is a block with a free column beside it. The largest empty field is 21 by 2 cells, along the bottom.
- **The one crossing that stays:** Orders Apart and the Reluctance of Gods are both parents of both A Concealed Allegiance and Service Without Shame. Their lines must meet however the four are placed. The pair now stands centred under the Reluctance of Gods, and Orders Apart's bar joins both from the left.
- **Five two-row steps, kept on purpose:** the inspector notes them as detours.
  - Three are in the Presence's trunk, which must reach row 7.
  - The Tending to the Great Bear the Weight: this puts the three parents of the Whole Service on one row.
  - Black Hulls to Hulls Without Living Crews: on the row above, its bar would run under Keep the Isles Dark.
- **Size:** the game-style render is 2499 by 2334 px against 2499 by 2204 px: about 1.6 screens wide at 1600 by 900, as before, and one row deeper.

## Links I would question (not changed)

- The canvas is one row deeper than before. The alternative is to keep 24 by 16 and the old interleaved blocks, and only untangle the Servants; that leaves no free columns between the blocks.
- The Presence's trunk is stretched over eight rows for five focuses. It is the tree's spine and the routes hang from it, but it is not compact.
- The Dead opens at the start but stands in the lower band; a Focus Navigation shortcut would help.
- The Divine Keep Their Silence stands three rows under the Reluctance of Gods, at the Servants' right edge.

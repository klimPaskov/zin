# Gala's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the next major's tree to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes; no connector longer than three rows through empty space; short cross-links; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/gala.json` and in the spec table `docs/specs/05_focus_trees/major/gala.md`, which `focus_major_a.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/gala_layout.mjs`.

## How the game draws an OR link

The renderer and the game draw each parent's line down to just below that parent, across at that height, and down the child's column. A child with parents on different rows therefore hangs from a vertical that starts under its highest parent. The Stranger from the Islands (parents on rows 2, 2 and 3) and the Old Lords (rows 4, 5 and 6) were placed so that this vertical is under three rows and runs in a free column between two blocks.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| Strangers at the Quays | 0 to 2 | 0 to 4 | the wardens and the priests, the exclusive welcome under both, Quiet Questions centred under it |
| The Mirror of First Rain | 4 to 6 | 0 to 5 | the keeper's lane and the courtyard's lane, Still Water centred under both, the visions under it |
| The King's Ships | 9 to 11 | 0 to 5 | the shipwrights and the hulls, the islands centred, the warships and the great ship meeting in the Fleet of the Sun |
| What Lerion Remembers | 13 to 15 | 0 to 6 | the audiences and the songs meeting in the Eldest Court; the exclusive patience and warning centred over A King Beyond the Ages |
| The Sunward Guard | 17 to 19 | 0 to 4 | the Wardsong on the block's right edge, the Old Lords straight under it |
| Among the Sun Realms | 21 to 24 | 0 to 6 | the guest and the sea of gods meeting in Honour the Sunhot Elves; the Voice of Memory centred |
| The Stranger from the Islands | 7 to 9 | 5 to 10 | between the Mirror and the Ships, under Still Water and the Sun Harbour; its chain straight down |
| The Long Estrangement | 11 to 13 | 7 to 10 | a short route with its own root, under the Ships |
| The King Has Fallen | 0 to 2 | 6 to 9 | no prerequisite: under the Quays |
| The Old Lords | 17 to 20 | 7 to 10 | straight under the Wardsong (the lead's review); the Voice of Memory's and the King Beyond the Ages' lines reach it along the empty rows under the Guard |

## Inspect

- **Before:** verdict pass, score 100, 27 by 14. The render showed what the score did not: the Stranger from the Islands hung from a six-row dotted line that seemed to come out of Welcome the Healing Houses; one dotted bar ran from A Courteous Distance to the Records of the First Men; the Old Lords dropped four rows from a bar across the Sun Realms; an 8 by 7 empty field sat under the Mirror.
- **After:** verdict pass, score 100, 25 by 11. No connector runs through a plaque and none cross. The Stranger hangs 2.7 rows in a free column and the Old Lords straight under the Wardsong; the largest empty field is 4 by 4 cells.
- **Size:** the game-style render is 2595 by 1554 px against 2787 by 1944 px, about 1.6 screens wide at 1600 by 900 against 1.75, and three rows shorter.
- **The lead's review:** the Old Lords were moved from between the Guard and the Sun Realms to straight under the Wardsong, which also took a column off. The Stranger was not moved under the Eldest Court: that column is full down to row 6, and any column beside it would hang the Stranger 4.7 rows from row 2 and send Still Water's line across the Ships, so its place between the Mirror and the Ships stays the shortest.

## Links I would question (not changed)

- `stranger_from_islands` takes `eldest_court`, `still_water` or `sun_harbour`, one parent in each of three routes. The Eldest Court's dotted line runs left along row 2 across the Ships' own dotted bar to reach it; no order of the three blocks avoids one such pass. Fewer parents would remove it.
- `old_lords` takes `voice_of_memory`, `wardsong_of_gala` or `king_beyond_ages`, again one in each of three routes. Its lines are clean in this layout, but they tie the layout's right half together: moving any of the three blocks reopens a crossing.
- The King Has Fallen and the Long Estrangement have no prerequisite, so no layout can tie them to a parent. Focus Navigation shortcuts to them would help.

## Second pass (27 November 2026, the focus lane)

The lead's ruling: an OR join of three routes is fine by design, so the Stranger from the Islands keeps its three parents and stands centred under its middle parent, the Sun Harbour, so the three lines meet cleanly. The tree is 27 columns wide again, its width before the 18 November pass.

- The Stranger and its chain stand one column right, straight under the Sun Harbour (9,5); the harbour's line drops down a clear column.
- The Ships' lower half: the Voyage to the Islands stands under the Southern Charts (11,3), its two works at 11 and 13 on row 4, the Fleet of the Sun between them (12,5). This leaves the columns beside the Stranger's line empty.
- The Lorien memory, the guard and the sun realms stand two columns right, and the Old Lords' block below them too. The Long Estrangement's block stands one column right, so its bar keeps two columns from the Stranger's chain.

After: hoi4.focus_inspect gives pass 100, and the game-routing check finds one crossing, the Eldest Court's dotted bar across the Southern Charts' line on row 2. Three routes meeting in one focus force it. The inspector's three notes of a line through a plaque read the multi-row links down the parent's column, where the game does not draw them. Prerequisites, exclusions, rewards, AI and text are unchanged.


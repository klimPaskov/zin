# Mirolon's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the next major's tree to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes; no connector longer than three rows through empty space; short cross-links; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/mirolon.json` and in the spec table `docs/specs/05_focus_trees/major/mirolon.md`, which `focus_major_b.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/mirolon_layout.mjs`.

## How the lower band was chosen

Six routes open at the start, and side by side as compact blocks they need 27 columns against the 25 of the old canvas. Lake and Coast is the deepest of them (seven rows) and ends in no other route, so it moved under Voices to the North, as the Forge-Pits did on Goldoroth. The Memory of the First Conquest moved next to the Wardens' Hall, so that the Army of the Passes, which takes one parent from each, hangs centred between One Realm, One Watch and Never Again on one bar. The Storm Comes, which has no prerequisite, stands under the Watch and Stone on the Passes, whose passes it fights for, with Mirolon Rises Again straight under it.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| The Wardens' Hall | 0 to 4 | 0 to 5 | the council's and the charter's lanes, the Wardens' Law centred under both, the exclusive crown and assembly over One Realm, One Watch; its two leaves and the Army fanned under it |
| The Memory of the First Conquest | 6 | 0 to 4 | one straight column; Never Again on row 3 beside One Realm, One Watch |
| The Watch on the Passes | 8 to 10 | 0 to 5 | the scouts and the fires, the Ledger of Warnings centred under both, the patrols and the proof meeting in the Watch That Never Sleeps |
| Stone on the Passes | 12 to 14 | 0 to 5 | the quarry and the masons, the Second Gate centred, the fallback lines and the Iron Gate meeting in the Passes Are Shut |
| Voices to the North | 16 to 20 | 0 to 5 | three lanes (Parim, the free realms, Herez), A Wall of Realms between the first two, the North Listens under it |
| The Army of the Passes | 2 to 6 | 5 to 9 | centred under One Realm, One Watch and Never Again; the companies and the levies, the rangers centred, the captain and the forges meeting in Every Hand a Warden |
| The Storm Comes | 8 to 12 | 7 to 12 | no prerequisite (opens with Volgan's war): under the Watch and Stone; the exclusive stand and exile, Hold Every Stone centred, Hope from the North at the foot |
| Mirolon Rises Again | 9 to 11 | 13 to 16 | straight under Hope from the North |
| Lake and Coast | 16 to 20 | 7 to 13 | opens at the start: under Voices; the fisheries and the harbours, the trade centred, the granaries over the exclusive bankers and coin, War Footing at the foot |

## Inspect

- **Before:** verdict pass, score 100, 25 by 17. One shared bar (the High Wardens' Council's line to the Seats for Pass Lords overlaps the Charter's); an 8 by 11 empty field at the bottom right. The render showed what the score did not: the Memory's column hung from long drops (two rows to the Chronicles, two to Never Again); One Realm, One Watch hung 2.5 rows under the crown and the assembly; the Army of the Passes took a dotted bar four columns long from One Realm and another five columns long from Never Again; the Watch's fan and Proof sat off centre; the Storm floated at the right of an empty lower half.
- **After:** verdict pass, score 100, 21 by 17. No connector runs through a plaque, none cross and no bar is shared; no focus waits under an empty row; every route a compact block, every fan centred; the longest drop through empty space is under two rows (Never Again's dotted line to the Army). The largest empty field is 9 by 7 cells, under the Army at the bottom left.
- **Size:** the game-style render is 2211 by 2334 px against 2595 by 2334 px, about 1.4 screens wide at 1600 by 900 against 1.6, the same 17 rows.

## Links I would question (not changed)

- Lake and Coast opens at the start but stands in the lower band. A Focus Navigation shortcut to it, and to the Storm, would help.
- Row 6 holds only the Army's companies and levies, between the top band and the lower blocks, so the row centres wander 11.3 columns (the inspector's review limit is 11.5).

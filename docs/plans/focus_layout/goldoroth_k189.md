# Goldoroth's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the next major's tree to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes; no connector longer than three rows through empty space; short cross-links; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/goldoroth.json` and in the spec table `docs/specs/05_focus_trees/major/goldoroth.md`, which `focus_major_a.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/goldoroth_layout.mjs`.

## How the lower band was chosen

Eight routes open at the start, and side by side they need 47 columns. Three of them are short blocks with no prerequisite, so they moved under the short routes, as the Winter Army did on Coldor: the Sea of Darkness under the Warbands, the Fire-Mountain under the King's Moot and the Forge-Pits under the Court of Men. The Dead on the Dark Shore, which opens only with Zol's rising, stands under the Southern Question. The Armed Peace moved left of the Holds so that the War for the Dark Lands, which takes a parent from both, hangs centred under them on one bar, and One Kingdom of the Dark hangs straight under the Overlord of the Holds.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| The Warbands | 0 to 4 | 0 to 6 | three lanes; Blood and Warband centred under the drill and the warrens, the Great Warband under it and the ogre pacts |
| The Southern Question | 6 to 12 | 0 to 7 | its root on row 0; the Black Iron Crown's lane and the Southern Bargain's lane either side of Weigh the South |
| The Armed Peace | 14 to 16 | 0 to 5 | the raiders and the blood-price meeting in the forts; the Long Grudge and the clashes on the right, towards the war |
| The Holds of the Inner Dark | 18 to 24 | 0 to 7 | the four questions on one row, the Iron Yoke centred under three of them, the tribute on the left above the Lord of the Inner Dark, the Men of Blackton on the right |
| The King's Moot | 26 to 30 | 0 to 6 | three clan lanes, the Law of the Moot centred, the exclusive pair and the heirs under it |
| The Court of Men | 32 to 34 | 1 to 4 | the lords and the levies, the King's Peace centred |
| The War for the Dark Lands | 15 to 21 | 6 to 9 | the Hour under one bar from the Lord, the Long Grudge and the clashes; the Accord's half under the Armed Peace, the Holds' half under the Holds |
| One Kingdom of the Dark | 22 to 24 | 10 to 12 | straight under the Overlord; the Holds Are One and the Dark Sea Is Ours meet it on one dotted bar |
| The Sea of Darkness | 1 to 3 | 8 to 13 | no prerequisite: under the Warbands |
| The Dead on the Dark Shore | 8 to 10 | 9 to 11 | no prerequisite (opens with Zol's rising): under the Southern Question |
| The Fire-Mountain | 27 to 29 | 8 to 12 | no prerequisite: under the Moot, whose Volcano Clans it serves |
| The Forge-Pits of Cocanoor | 32 to 34 | 6 to 12 | no prerequisite: under the Court of Men |

## Inspect

- **Before:** verdict pass, score 100, 40 by 15. The render showed what the score did not: the Southern Question's root sat on row 1 inside the Warbands, and Weigh the South's bar ran under Blood and Warband; the Bordon Question dropped four rows to the Iron Yoke; the Dreson Question hung from a long dotted bar out of Gifts of Black Iron; One Kingdom of the Dark hung from a four-row drop with its dotted bar from the Dark Sea Is Ours running back across the war block; a 16 by 6 empty field sat at the bottom left.
- **After:** verdict pass, score 100, 35 by 14. No connector runs through a plaque and none cross. The longest drop through empty space is 2.5 rows (the Overlord to One Kingdom of the Dark), and the largest empty field is 9 by 4 cells.
- **Size:** the game-style render is 3555 by 1944 px against 4035 by 2074 px, about 2.2 screens wide at 1600 by 900 against 2.5, and one row shorter.

## Links I would question (not changed)

- `the_dark_lands_are_one` takes `overlord_of_the_holds` and one of `the_holds_are_one` or `the_dark_sea_is_ours`. The Dark Sea Is Ours' dotted line runs six columns along row 9 under the Holds Are One to reach it; with the Overlord's line straight down, no order of the war's two halves avoids one such run.
- `hour_of_the_black_iron` takes `lord_of_the_inner_dark`, `the_long_grudge` or `clashes_on_the_march`. The Lord's dotted line to the Hour and its solid line to the Overlord leave on one bar, which the line styles tell apart.
- `dreson_question` takes `gifts_of_black_iron` or `chiefs_at_cocanoor`, so the two fans under them meet in one bar.
- The Forge-Pits and the Sea of Darkness open at the start but stand in the lower band. Focus Navigation shortcuts to them, and to the Fire-Mountain and the Dead on the Dark Shore, would help.

## The Overlord's column (the lead's review, 18 November 2026)

The lead found that the line from Lord of the Inner Dark to the Dark Lands Are One ran about five rows through the middle of the Hour of the Black Iron's block, one column from Fire Through the Holds. The Overlord of the Holds and One Kingdom of the Dark moved one column right, to columns 22 to 24, without widening the canvas. The Overlord's column now stands two columns clear of the Hour's fans. The Lord's line to the Overlord is two rows and the Overlord's line to the Dark Lands Are One three, both through empty space beside the block. The Dark Lands Are One cannot stand higher: it also needs the Holds Are One or the Dark Sea Is Ours, which stand on row 9.

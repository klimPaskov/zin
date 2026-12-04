# Volgan's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/volgan.json` and in the spec table `docs/specs/05_focus_trees/major/volgan.md`, which `focus_major_c.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/volgan_layout.mjs`.

## How the bands were chosen

Eight routes open at the start. Side by side as compact blocks they need 35 columns against the 33 of the old canvas.

The Old Conquest needs both the Old Claim on Mirolon, at the foot of the Court of Nafeher, and the Storm Breaks, at the foot of the Veil of Storms. The Court and the Veil therefore stand side by side in the middle of the top band, with the Old Claim on the Court's right. The Old Conquest sits on row 7 between its two parents, and the war runs straight down from it: the passes, Mirolon retaken, the March North, then the march's three branches.

The tree cannot be shallower than 22 rows. The Old Claim cannot stand above row 6, and fourteen rows of war follow the Old Conquest.

The Abyss and the Nether are the two start routes that end in no other route and are short enough to stand beside the war's narrow upper half. They moved to the lower band, the Abyss under the Grave-Fields and the Nether under the Southern Dominion. The Silent Throne, which has no prerequisite, stands under Voices to the Dark Lands. The canvas is 27 columns.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| The Grave-Fields | 0 to 2 | 0 to 6 | the old and the deep barrows, the road and the order meeting in the Drowned Musters, the tireless dead and the hosts meeting in the Great Muster, its two leaves |
| The Southern Dominion | 4 to 8 | 0 to 5 | three oaths, the tribute and the court at Nafeher between them, the levies, the forges and the war-bands, One Dominion Under Nafeher, its two leaves |
| The Court of Nafeher | 10 to 14 | 0 to 6 | the voice and the patient lord, the captains, the ledger and the hidden century, the exclusive Orders and Warlords, One Will, the Dread Doctrine, the Dominion Endures and the Old Claim |
| The Veil of Storms | 16 to 18 | 0 to 5 | the wardens and the false quiet, the watchers silenced and the whispers, the rites, the exclusive Break the Veil and Wait for the Storm, the Storm Breaks |
| Forges in the Heat | 20 to 22 | 0 to 7 | the mines and the kilns, the roads and the war-forges, the heat-hardened iron, labour and harbours, iron for the host, the siege engines and the dominion at war, the Forges That Never Cool |
| Voices to the Dark Lands | 24 to 26 | 0 to 5 | the orc holds and the troll forest, the Goldoroth question and the monster clans, Not All Will Answer and the Pact of Spoils, Sworn to Nafeher, the Second Front |
| The Old Conquest | 14 to 16 | 7 to 12 | between the Old Claim and the Storm Breaks: the storms and the passes, the gates and the lake towns, Mirolon Retaken, the exclusive garrison and client crown, the Passes Are Ours |
| The March North | 11 to 15 | 13 to 21 | straight under the passes: Volgan takes the field (terror, the road to Parim, the Oath's south broken, the old battlefields, the siege, the throne), the southern marches (the Green Crystal, the Champion of Men), the client crowns, the Children of Volgan, Rule by Monster and Grave |
| The Two Darks | 17 to 19 | 14 to 17 | the Dead of the North, the exclusive Dead Against the Dead and Leave the North, the Black Compact, Two Darks, One Field |
| The Abyss | 0 to 2 | 8 to 12 | opens at the start: under the Grave-Fields |
| The Nether | 5 to 7 | 7 to 12 | opens at the start: under the Southern Dominion |
| The Silent Throne | 24 to 26 | 7 to 11 | no prerequisite: under Voices to the Dark Lands |

## Inspect

- **Before:** verdict review, score 90, 33 by 23. The inspector marked the fill for review (0.29) and found:
  - the Storm Breaks' line to the Old Conquest ran nine columns;
  - the Green Crystal's line to the Champion of Men took a needless detour;
  - a 19 by 10 empty field in the middle right.

  The render showed more:
  - the Veil's root fanned two rows down past empty cells;
  - the Southern Dominion's levies and war-bands hung on long lines;
  - the Silent Throne floated alone at the bottom right.
- **After:** verdict pass, score 100, 27 by 22. The inspector reports no layout diagnostic. Every route is a compact block and every fan is centred. The Old Conquest's two parents stand two columns to each side of it. The largest empty field is 11 by 9 cells, at the bottom left beside the march. The row centres wander 9.4 columns.
- **The one long drop that stays:** Client Crowns stands on row 16 and the Children of Volgan on row 20. The old battlefields, the siege and the throne must all stand between them, so the line cannot be shorter than four rows. It runs beside those three plaques and not through empty space.
- **Size:** the game-style render is 2787 by 2984 px against 3363 by 3114 px: about 1.7 screens wide at 1600 by 900 against 2.1, and one row shorter.

## Links I would question (not changed)

- The Abyss and the Nether open at the start but stand in the lower band; a Focus Navigation shortcut to each, and to the Silent Throne, would help.
- The bottom third of the canvas holds only the March North, with empty fields on both sides. The tree is 22 rows deep because of the war's single spine; only fewer focuses in that chain would shorten it.

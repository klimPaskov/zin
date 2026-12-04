# Worshipdom's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/worshipdom.json` and in the spec tables `docs/specs/05_focus_trees/major/worshipdom.md`, which `focus_major_c.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/worshipdom_layout.mjs`.

## How the bands were chosen

Six roots open at the start. As compact blocks side by side they need 41 columns against the 32 of the old canvas, which fitted them only by interleaving lanes.

Light Over All Aoaz, the capstone, follows either Brother Against Brother, at the foot of the Dominion of the East under the Seat of Whispers, or Parim Shall Not Fall, at the foot of the Kingdom of Light under the Seat of Seals. Those two seats therefore stand side by side. The Dominion hangs straight under the confessors' lane, the Kingdom of Light under the Keepers of the Seals, and the Ashen Throne sits between the two feet.

The Hermitage and the Seat of Censers are the two shortest blocks. They close the top band, and the Seat of Relics, which also opens at the start and ends in no other route, stands under them. The canvas keeps its 32 columns and 17 rows.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| B. The Houses of the First Light | 0 to 4 | 0 to 6 | three lanes of houses, the debts and the almonry, Houses Without Number |
| U. Unmasked | 1 to 3 | 7 to 10 | straight under Houses Without Number |
| C. The Seat of Whispers | 6 to 10 | 0 to 6 | the couriers' block (the ears, the watchers, the ledger, the gossip and the quiet hands) and the confessors' lane on the right; Every Road Has Ears between the gossip and the courtship |
| H. The Dominion of the East | 7 to 13 | 5 to 11 | straight under the confessors' lane: the roads to the dawn, the court, the king, his four works on one row, the host, the woods and the return, Brother Against Brother |
| D. The Seat of Seals | 13 to 21 | 0 to 7 | the counsel and the offices, the ministers, the verdict and the appetite, the exclusive Vigil and Pray for Patience, the remedies and the steady hand, the blessing and the hymns meeting in the Mistfall Vigil, the exclusive Seals Will Pass and Pliant Heir |
| G. The Kingdom of Light | 13 to 17 | 8 to 11 | under the Seals Will Pass: First of His Name, three lanes, Chosen of the One God and Parim Shall Not Fall |
| K. The Gilded Viceroy | 19 | 8 to 11 | one column under Long Live the Golden King, joined by the Pliant Heir |
| I. The Ashen Throne | 12 to 14 | 12 to 14 | between Brother Against Brother and Parim Shall Not Fall |
| A. The Hermitage | 23 to 27 | 0 to 6 | the roads and the alms, three lanes, the Deliverer's Peace |
| E. The Seat of Censers | 29 to 31 | 0 to 6 | the hymns and the miracles, the oaths renewed, the genealogists and the doctrine, the Radiant Face, a god for an empty throne |
| F. The Seat of Relics | 25 to 31 | 8 to 16 | opens at the start: under the Hermitage and the Censers; the vaults and the guest, four works on one row, the Lamps in the Deep Vault centred under three of them, the green light, the ships and the maps, the hunters, the rest, the wards |

## Inspect

- **Before:** verdict pass, score 100, 32 by 17. The inspector found:
  - Buy the Offices' line to the Council's Verdict ran through Feed the King's Appetite;
  - three needless detours (the healers to the Open Door, the confessors to the Eastern Chapter, Houses Without Number to Cast Off the Mask);
  - Brother Against Brother's line to the capstone ran fifteen columns.

  The render showed more:
  - the Relics' and the Seals' roots fanned to two rows on long bent lines;
  - three lanes joined the Lamps in the Deep Vault from three heights;
  - Long Live the Golden King dropped four rows to the Gilded Viceroy;
  - the Ashen Throne stood alone at the bottom right under a 24 by 3 empty strip.
- **After:** verdict pass, score 100, 32 by 17. No connector runs through a plaque, none cross and no bar is shared. Every route is a compact block. The capstone's two dotted lines run two and three columns. The largest empty field is 11 by 6 cells, at the bottom left.
- **Two one-row steps kept on purpose:** the inspector notes them as detours. Letters to Every Court stands a row below the Scriptorium's next row, so that neither its line nor its line on to the Deliverer's Peace is longer than two rows. Long Live the Golden King stands a row below Pray for Patience, so that its line to the Gilded Viceroy is three rows and not four.
- **Size:** the game-style render is 3267 by 2334 px, as before: about 2.0 screens wide at 1600 by 900.

## The renders

The offline renderer cannot resolve two things in this tree, so the scratch copy it draws (never the mod's files) carries stand-ins:

- 62 focus names are scripted (`[zin_wsd_<key>_name]`, a public and a true face). The render shows the public face from `zin_afrit_l_english.yml`.
- 20 focuses use the two-face icon block (`icon = { GFX_a = { trigger } GFX_b = yes }`, the form vanilla uses for Afghanistan and Chile). The renderer draws no icon for it. The render shows the default, start-of-game sprite.

Both are gaps in the renderer and are worth reporting to the tools worker.

## Links I would question (not changed)

- The Seat of Relics opens at the start but stands in the lower band; a Focus Navigation shortcut would help.
- The Seat of Whispers' root is half a column off the centre of its fan (the couriers at column 7, the confessors at column 10).
- The King of the East's four works and First of His Name stand on one row, two columns apart; they read as two groups only by their lines.
- The spec's acceptance point 5 asked for 30 columns or fewer; the tree was 32 before and is 32 now. Shifting the King of the East's four works one column left of centre would give 31, but it leaves his fan lopsided (three works to the left of his line and one to the right), which reads worse than the column is worth. By the lead's word of 18 November 2026 the tree stays at 32 and the acceptance point now says 32, with the reason.

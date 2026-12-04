# The Magical Forest's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/magical_forest.json` and in the spec table `docs/specs/05_focus_trees/major/magical_forest.md`, which `focus_major_b.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/magical_forest_layout.mjs`.

## How the bands were chosen

Nine routes open at the start. Side by side as compact blocks they need 44 columns against the 36 of the old canvas.

The Question of the Refusal follows either the Elder Kinship's First Among Kin or the Council of Houses' Counsel of the Ancients. Those two blocks therefore stand side by side, with the Question between them on row 8. Its three exclusive routes stand four columns apart on row 9 in a 12-column band, centred under the Question and opening under the Kinship, the Council and the Accord of the Wall, which all end by row 7.

The three shortest start routes end in no other route, so they moved to the lower band, each under a block that ends by row 7:

- Keepers of the Roosts went under the Wardens of the Woods, since Wings Over the Woods marches with the Host of the Woods.
- Pilgrims on the Elven Roads went under the Old Groves.
- Varner's Trail went under the Rift Sea.

The Old Groves' three lanes are ordered archive, timber, wellsprings. This lets the Harvest Moots (songs or workshops) and the Mushroom Trade (workshops or wellsprings) each join neighbouring lanes, so the old crossing is gone. The canvas is 32 columns.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| 7. Wardens of the Woods | 0 to 4 | 0 to 6 | the rangers and the steeds, the wardsong, the archers and the patrols, Leaf-Iron, the old ways and the captains meeting in Every House a Muster, the Host of the Woods |
| 2. The Old Groves | 6 to 10 | 0 to 6 | the archive's lane (loremasters, songs), the timber's lane (workshops), the wellsprings; the moots and the mushroom trade meeting in the Living Halls, the Forest Provides |
| 9. The Rift Sea | 12 to 16 | 0 to 7 | the sails and the beacons, the merchants and the shore levies, Sails on the Rift Sea centred, the kindred, the passes and the wall, Into the Sea, the exclusive No Elf Pursues and War Across the Rift, the Woods Stand |
| 4. The Elder Kinship | 18 to 22 | 0 to 7 | the envoys' lane (gifts, the moot, the shared songs) and the rivalry's lane (mediation, the boundary groves, the old rivals bound), the pass wardens between them, the Kindred and First Among Kin on the centre line |
| 10. The Question of the Refusal | 23 | 8 | between First Among Kin and the Counsel of the Ancients |
| 1. The Council of Houses | 24 to 26 | 0 to 7 | the chair and the roll, the election, the exclusive Old and Open Houses, the Speakers of Peace, the exclusive Edran's Folly and Aoaz Is Shared, Houses in Harmony, the Counsel of the Ancients |
| 3. The Accord of the Wall | 28 to 31 | 0 to 6 | the customs and the traders, the friends at Kingson and the watch from our side, the moot and the guard, the fair tolls, the exclusive Renew and Close the Wall Roads, Gates in Time of War |
| 13. The Hidden Woods | 18 to 20 | 9 to 13 | the left route |
| 11. The Refusal Stands | 22 to 24 | 9 to 14 | straight under the Question |
| 12. The Kindred Marches | 25 to 29 | 9 to 14 | the right route; the host and the kin beside us over three lanes, the Grand Alliance and No Crown from Victory |
| 5. Keepers of the Roosts | 1 to 3 | 8 to 14 | opens at the start: under the Wardens of the Woods |
| 6. Pilgrims on the Elven Roads | 7 to 9 | 8 to 13 | opens at the start: under the Old Groves |
| 8. Varner's Trail | 14 to 16 | 9 to 13 | opens at the start: under the Rift Sea |

## Inspect

- **Before:** verdict pass, score 100, 36 by 15. The inspector found:
  - four connectors through plaques: Old Groves to Deep Timber through the Elder Archive, Envoys to the Pass Wardens through the Gifts, Boundary Groves to Bind the Rivals through Stone in the High Passes, and Forest Rangers to the Archers through the Wardsong;
  - one crossing in the Old Groves;
  - one shared bar;
  - two long connectors: Merchants to Sails on the Rift Sea spanned five rows, and First Among Kin to the Question twelve columns.

  The render also showed the Rift Sea's war half hanging five rows under its watch, and Varner's Trail and the Kinship fanning to different rows.
- **After:** verdict pass, score 100, 32 by 15. The inspector reports no layout diagnostic at all: no connector through a plaque, no crossing, no shared bar and no long connector. Every route is a compact block and every fan is centred. The longest drop through empty space is under three rows: the wellsprings' line to the Mushroom Trade and Watch from Our Side's line to Close the Wall Roads. The largest empty field is 3 by 10 cells, between the Pilgrims and Varner's Trail.
- **Size:** the game-style render is 3267 by 2074 px against 3651 by 2074 px: about 2.0 screens wide at 1600 by 900 against 2.3, with the same 15 rows.

## Links I would question (not changed)

- Keepers of the Roosts, the Pilgrims and Varner's Trail open at the start but stand in the lower band. Focus Navigation shortcuts would help.
- The Boundary Groves' line to Bind the Rivals and the Elder Moot's bar to the same focus both pass close to Stone in the High Passes, a leaf. They clear it, but the corner is dense.

## Second pass (27 November 2026, the focus lane)

The game-routing checker of the K189 pass still found four pairs of bars ending one column apart and ten lines one column from a plaque, though the inspector read the tree clean. The tree grew three columns, to 35 by 15, still within the 36 of the old canvas. Prerequisites, exclusions, rewards, AI and text are unchanged.

- **The Old Groves:** the Harvest Moots stand straight under the Grove Workshops (8,4) and the Mushroom Trade straight under the Wellsprings (10,4), so neither join runs one column from a plaque.
- **The Elder Kinship:** the Old Rivalry and the Mediation of Rivals stand at 22 and the Boundary Groves at 24. The Pass Wardens stand at 20,3 between the Envoys and the Mediation, with Stone in the High Passes straight under them. The Elder Moot and the Shared Songs stand straight under the Gifts (18), and Bind the Rivals at 22,5 under the Boundary Groves' column. No line passes a plaque, and the Gifts' and the Mediation's bars no longer end one column apart.
- **The Council of Houses and the Accord of the Wall** stand two columns right (26 to 34). In the Wall's corner, Watch from Our Side and Close the Wall Roads stand at 34, Renew the Accord straight under the Guard against Wyrms (32,5), and Gates in Time of War between them (33,6).
- **The Wardens of the Woods:** the Old Ways stand straight under the Wardsong (0,4) and the Captains of the Houses under the Long Patrols (4,4), with Every House a Muster centred under both.
- **The lower band under the Question of the Refusal** stands one column right. The Kindred Marches are re-laid (29,9): the Host of the Woods and the Kin Beside Us at 27 and 31, their three works on row 11 with Against the Dark between them, the Grand Alliance at 28,12, and No Crown from Victory and Home to the Woods straight under the Dragons of the March (31). Their bars keep two columns from the Refusal's.
- **Varner's Trail:** the Wizard Falls straight under the Wards against Death (14,13).

After: the checker finds nothing (no crossing, no line through or one column from a plaque, no bars ending one column apart). The inspector's verdict and the render are in `docs/plans/focus_k189/status.md`.

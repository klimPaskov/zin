# Noris's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/noris.json` and in the spec table `docs/specs/05_focus_trees/major/noris.md`, which `focus_major_c.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/noris_layout.mjs`.

## How the bands were chosen

The Question of the East needs the Council of the Sands, the Greater Eighth Well or Furvior, Queen of Roads, the foot focuses of three start routes. Those three blocks stand side by side, so the Question sits on row 7 centred under all three and straight under Furvior. The Desert Throne is mirrored so that its Council of the Sands stands two columns closer.

The Question's three exclusive routes are five-column blocks. They stand six columns apart on row 8 and open under the same three blocks. The High King of the Sands is on the left and the Deliverer's Sword, the deepest route, on the right, which keeps the row centres balanced.

The Wells and the Riders follow in the top band, with the Wars of the Roads straight under the Riders. Temples and Gold is the shortest start route and ends in no other route, so it moved under the Wells. The canvas is 31 columns.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| 1. The Desert Throne | 0 to 6 | 0 to 6 | mirrored: the gathering's lane (Kersi, the Furan, the bride) and the house's lane (the bride, the Indigo Court), the exclusive Tent Moot and Throne of Furvior, the moot, the law and the tax farms, One Crown, Many Tents and the Council of the Sands on the right-hand spine |
| 2. The Salt Road | 8 to 12 | 0 to 6 | a diamond: the caravans and Mylunur, three roads, the markets and the lake road, the guilds, ports and undercutting, the gold and the charters, Furvior, Queen of Roads |
| The Question of the East | 10 | 7 | centred under the Council of the Sands, Furvior and the Greater Eighth Well |
| 4. The Eighth Well | 14 to 18 | 0 to 6 | a diamond: Gondolin and the eastern courts, the council, Alerhia and Mora, the opening and the passes, the levies, the letters and Gondolin's watch, the exclusive First Among the Crowns and Banner Over the Sands, the Greater Eighth Well |
| 3. Wells of the South Lands | 20 to 23 | 0 to 5 | the survey and the oasis keepers, the cisterns and the sand road, the wardens and the deep sand, the water rights and the salt pans, the Garden |
| 5. Riders of the Sand | 25 to 29 | 0 to 5 | a diamond: the camel corps and Tumo, the fox doctrine, the forges and the forts, the long ride and the muster, sun and iron, the Indigo Guard and the siege columns, the Masters of the Desert War and the War Council |
| 10. Wars of the Roads | 26 to 30 | 6 to 9 | straight under the Riders: the Host, the Coalition and the Stabilo roads on one row, the spoils, the road to Parim and the gold road |
| 9. High King of the Sands | 2 to 6 | 8 to 12 | the left route |
| 8. The Shield of the East | 8 to 12 | 8 to 12 | straight under the Question |
| 7. The Deliverer's Sword | 14 to 18 | 8 to 13 | the right route |
| 6. Temples and Gold | 20 to 22 | 7 to 11 | opens at the start: under the Wells |

## Inspect

- **Before:** verdict pass, score 100, 33 by 14. The inspector found:
  - Tumo's line to the Forges of Furvior ran through the Forts on the Stabilo March;
  - the Masters' and the War Council's lines to the Host and the Coalition crossed;
  - the Greater Eighth Well's line to the Question ran eleven columns.

  The render showed more: the Riders' root fanned to two rows with a long left-hand bar; the Council of the Sands hung in a separate column at the far left; the Question stood seven columns off the Eighth Well.
- **After:** verdict pass, score 100, 31 by 14. No connector runs through a plaque. Every route is a compact block, and every fan, the Question's three-parent join among them, is centred. The longest cross-link is six columns, from the Council of the Sands or the Greater Eighth Well to the Question. The largest empty field is 8 by 4 cells, at the bottom right. The row centres wander 10.8 columns.
- **The one link that stays:** the Masters of the Desert War and the War Council are both parents of both the Host of Noris and Answer the Coalition. Their bars must overlap however the four are placed. They now run as one bar over the Host, the Coalition and the Stabilo roads, which reads as both feeding all three. The inspector still lists it as an unsatisfiable crossing.
- **Size:** the game-style render is 3171 by 1944 px against 3363 by 1944 px: about 2.0 screens wide at 1600 by 900 against 2.1, with the same 14 rows.

## Links I would question (not changed)

- Temples and Gold opens at the start but stands in the lower band; a Focus Navigation shortcut would help.
- The Desert Throne is mirrored, so the House of Esiur, the royal lane, is now on the right.
- The High King of the Sands, which stood on the right before, now stands on the left.

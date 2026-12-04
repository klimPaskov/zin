# Stabilo's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/stabilo.json` and in the spec table `docs/specs/05_focus_trees/major/stabilo.md`, which `focus_major_c.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/stabilo_layout.mjs`.

## How the bands were chosen

The Reckoning of the East needs the Prince and the Houses, Creditor of Kings, Prince of the Caravans or the Greater Bronze Ox, the foot focuses of four start routes. Those four blocks stand side by side, and the Reckoning sits on row 7 in the gap between the Ledger and the Southern Roads, the middle of the four.

Its three exclusive routes stand five columns apart on row 8. The Paymaster is straight under the Reckoning, the Prince of All Roads is on the left, and the Treasurer, the deepest route, is on the right.

The Shield-Companies close the top band, with the Wars of the Roads straight under them. The Temple Accounts is the shortest start route and ends in no other route, so it moved under the Bronze Ox. The canvas keeps its 33 columns, which five compact blocks side by side need, and loses a row.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| 1. The Merchant Houses | 0 to 6 | 0 to 6 | Azano's lane (Shindor, the scales, the courts) and the Prince's lane (the courts, the seat), the exclusive Council of Houses and Prince's Purse, the vote, the law and the minted crowns, the council and the hall meeting in the Prince and the Houses |
| 2. The Ledger of the East | 8 to 12 | 0 to 6 | a diamond: the bankers and the letters, the loans, the counting houses and the insurance, the debts and the interest, three leaves meeting in the Great Ledger, Creditor of Kings |
| The Reckoning of the East | 13 | 7 | in the middle of the four blocks it joins |
| 3. The Southern Roads | 14 to 18 | 0 to 5 | a diamond: the gold road and the sand road, Alerhia, Obmi and the patrols, the markets and the trade, three leaves meeting in the Prince of the Caravans |
| 4. The Bronze Ox | 20 to 25 | 0 to 6 | Drak and the envoys, the council, Blozan and Erco, the opening, Oreton and Miaed, the garrisons, the marriage and the mountain road, the exclusive Pact of Equals and Pact Under the Prince, the Greater Bronze Ox |
| 5. The Shield-Companies | 27 to 31 | 0 to 5 | a diamond: the sellswords and Shindor, the contracts, the arsenal and the forts, Paid in Full and the pikes, the captains, the engineers and the desert shield, the Standing Companies and the War Chest |
| 10. Wars of the Roads | 28 to 32 | 6 to 9 | straight under the Shield-Companies: the Army, the Coalition and the Noris roads on one row, the spoils, the road to Parim and the salt road |
| 9. The Prince of All Roads | 6 to 10 | 8 to 12 | the left route |
| 8. Paymaster of the Upturned Diadem | 11 to 15 | 8 to 12 | straight under the Reckoning |
| 7. Treasurer of the East | 17 to 19 | 8 to 13 | the right route |
| 6. The Temple Accounts | 23 to 25 | 8 to 12 | opens at the start: under the Bronze Ox |

## Inspect

- **Before:** verdict pass, score 100, 33 by 15. The inspector found:
  - two crossings and two shared bars in the Merchant Houses (Azano's and the Prince's lanes, the Contract Courts and the Guild of Scales);
  - four connectors through plaques: Collect the Debts to the Rivals through Debts Paid in Iron, Prince of the Caravans to the Reckoning through Creditor of Kings, the War Chest to the Coalition through the Army of the Pact, and Protection Contracts to the Crowned Ledger through the Prince's Due;
  - the Greater Pact's line to the Reckoning ran eleven columns;
  - the Prince of All Roads fanned to two rows;
  - a 20 by 4 empty field filled the bottom right.
- **After:** verdict pass, score 100, 33 by 14. No connector runs through a plaque and no bar is shared. Every route is a compact block and every fan is centred. The largest empty field is 6 by 7 cells, at the bottom left under the Merchant Houses. The row centres wander 10.2 columns.
- **The two long links that stay:** the Reckoning joins four blocks 26 columns wide, so its dotted bar on row 7 runs ten columns to the Prince and the Houses and nine to the Greater Bronze Ox. The inspector notes both as long connectors. Before, the bar ran eleven columns and through a plaque.
- **The one crossing that stays:** the Standing Companies and the War Chest are both parents of the Coalition, and both are needed for the Army of the Pact. Their bars must overlap however the four are placed. They now run as one bar over the Army, the Coalition and the Noris roads. The inspector lists it as unsatisfiable.
- **Size:** the game-style render is 3363 by 1944 px against 3363 by 2074 px: about 2.1 screens wide at 1600 by 900, as before, and one row shorter.

## Links I would question (not changed)

- The Temple Accounts opens at the start but stands in the lower band; a Focus Navigation shortcut would help.
- The Reckoning's four-parent bar is the widest line in the tree. Moving the Reckoning under one block would shorten nothing: the outer two blocks stay as far apart.
- The spec's acceptance text said rows 0–13 while the tree used row 14; the tree now fits it.

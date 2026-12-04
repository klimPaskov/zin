# Lerendor's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/lerendor.json` and in the spec table `docs/specs/05_focus_trees/major/lerendor.md`, which `focus_major_b.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/lerendor_layout.mjs`.

## How the bands were chosen

Six routes open at the start. Side by side as compact blocks they need 41 columns, against the 38 of the old canvas. Across the Dark Straits ends in no other route, so it moved under the Fleets of the Strait, the route it shares the sea with.

The Question of the Strait fans into three exclusive routes, and their blocks need a band 15 columns wide under the 9 columns of the Two Crowns. On the left the band reaches into the Strait Treasury's right-hand columns, which are free from row 5. On the right it reaches into the Sounding Whale's left-hand columns, which are free from row 4. There the Mastery of the Strait stands under the Whale's Eekedor lane. The canvas is 33 columns.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| 2. Fleets of the Strait | 0 to 4 | 0 to 6 | a diamond: the sea lords and the dockyards, the pilots, galleys and great ships, the exclusive Strait Watch and Beyond the Strait, the chain, marines and admiral, meeting in the Masters of the Strait Waters |
| 1. The Strait Treasury | 6 to 12 | 0 to 6 | the wharves' lane (timber, forges) and the toll rolls' lane (the quarrel over the exclusive Treaty Toll and Full Dues, the toll houses), the guilds, fairs and bankers between them, meeting in A Northern Craft |
| 3. The Two Crowns | 14 to 22 | 0 to 7 | the household and the estates, the progress, the marriage and the council, the exclusive temples and altar, the exclusive Crown, Estates and Admiralty Ascendant over their three rewards, the Charter of the Hall, the Question of the Strait between the common law and the hall |
| 4. The Sounding Whale | 24 to 28 | 0 to 6 | the council and the envoys, three lanes (Eekedor, the tariff, Tolvael), the compact and the gateway talks, the fleet and the levies, the exclusive First Among Equals and One Banner |
| 6. The Long Watch | 30 to 32 | 0 to 9 | the fishermen and the army, the keeps, the scholars and the shieldwall, the patrol, the Dead Walk, the two war lanes meeting in the Watch Holds |
| 7. Honour the Treaty | 11 to 15 | 8 to 14 | the oaths and the embassy, the exclusive Crown and Realm, When Aenor Calls under the coast, the relief, the crown's fleet and the companies meeting in the Old Alliance |
| 8. The North Stands Apart | 17 to 21 | 8 to 14 | straight under the Question; the grievances and the neutral north, the withdrawal, three lanes meeting in the Free North |
| 9. Mastery of the Strait | 23 to 25 | 8 to 15 | the claim and the toll, the treaty torn up, R'en and the fleet, the Crown of the Strait, the far shore and the tribute, the sovereign and the hegemony |
| 5. Across the Dark Straits | 0 to 6 | 8 to 13 | opens at the start: under the Fleets; the charts and the friends, the Watch on Goldoroth centred, Blackton, the Whispers, the exclusive Bargain and Shield, the Close and the Protectorate meeting in the Wardens |

## Inspect

- **Before:** verdict pass, score 100, 38 by 16. The inspector found four defects:
  - the Dark Straits' two top lanes crossed and shared a bar (the charts' line to the Watch on Goldoroth, the friends' line to the Shield of Dondor);
  - the line from Faithful to the Crown to the Crown's Fleet ran through When Aenor Calls;
  - Timber to Forges took a needless detour;
  - Faithful to the Realm to the Northern Companies took a needless detour.

  The render showed more:
  - the Fleets' root fanned to two rows;
  - the Royal Dockyards hung far right;
  - the Galley Fleets and Beyond the Strait took long dotted bars;
  - the Two Crowns' household and estates lines ran four columns across;
  - a 15 by 6 empty field filled the bottom right.
- **After:** verdict pass, score 100, 33 by 16. No connector runs through a plaque and no bar is shared. Every fan is centred and every route is a compact block. The largest empty field is 7 by 6 cells, at the bottom right under the Long Watch.
- **The one crossing:** Blackton's solid line to the Dark Shore Protectorate crosses the Whispers' line to Close the Dark Straits. It cannot be avoided in any order. The Protectorate needs Blackton and one of the exclusive Bargain and Shield, while the Whispers and the Bargain share the Watch on Goldoroth as their parent, so either the Whispers' lane or one of the top lanes must cross another. The inspector reports it as unsatisfiable, the same as the old top crossing.
- **The detour that stays:** the Northern Companies keeps row 13 beside the Relief of Parim and the Crown's Fleet. Pulling it up a row ran the line to the Old Alliance through the Crown's Fleet.
- **Size:** the game-style render is 3363 by 2204 px against 3843 by 2204 px: about 2.1 screens wide at 1600 by 900 against 2.4, with the same 16 rows.

## Links I would question (not changed)

- Across the Dark Straits opens at the start but stands in the lower band; a Focus Navigation shortcut would help.
- The three exclusive Ascendants stand two columns apart, so their exclusion markers are tight; the Two Crowns block would need two more columns to space them out.
- The Treasury's and the Fleets' roots are half a column off the centre of their fans (their two lanes are three columns apart), as are the Two Crowns' household and the Dark Straits' charts and friends.

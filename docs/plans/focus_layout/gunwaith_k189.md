# Gunwyn's focus tree: the layout pass (the K189 method, 18 November 2026)

The lead asked for the majors' trees to be laid out by the rule worked out on Aenor (`aenor_k189.md`): every route a compact block under its root; blocks with no prerequisite under the short routes, with a one-row gap; no connector longer than three rows through empty space; at least two columns between plaques on one row; fans centred; the canvas no wider than before. This is a layout pass only. Prerequisites, exclusions, rewards, AI and text are unchanged, and icons were not touched (the frame rule is with the owner).

The positions are in `docs/design/focus/gunwaith.json` and in the spec table `docs/specs/05_focus_trees/major/gunwaith.md`, which `focus_major_b.test.mjs` checks against each other. The scratch script that wrote them is `C:/zr3/court_ck/gunwaith_layout.mjs`.

## How the bands were chosen

Seven routes open at the start, and side by side as compact blocks they need 31 columns against the 30 of the old canvas. The Question of the Sea fans into three exclusive routes on one row, four columns apart, so the band under it is eleven columns wide against the Ford Council's five. That band can only open under a short block, and the Lawspeaker's Rock (three rows) is the only one, so it stands beside the Council and the Crossing opens under it.

The Clans in Arms and Ships for a Long Voyage are the two start routes that end in no other route and are taken late (4A 1751 and 1755 in the historical timeline). They moved to the lower band: the Clans in Arms under the Clan Halls, and the ships under the Western Relief, close to the routes their fleet serves. The parentless blocks went under the short routes: A Judgment Remembered (the Rock's hidden half) under Horses and Timber, and Beside Former Foes beside the Crossing. The canvas is 23 columns.

## Blocks

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| A. The Clan Halls | 0 to 2 | 0 to 6 | the truce-makers' and the thanes' lanes, the exclusive peace and war-thanes, One Law, One Crown centred, the levies and the banner meeting in the Clans as One |
| B. Horses and Timber | 4 to 6 | 0 to 6 | the studs and the timber, the Neck Road centred, the forges and the tariff meeting in the War Chest; Kin in the Ice straight under the Western Forges |
| C. The Grey Ford | 8 to 10 | 0 to 7 | the commission and the garrisons, the exclusive Ford Holds and Blood at the Ford, Peace at the Ford centred, the exclusive brothers and Girdon over their two leaves |
| D. The Lawspeaker's Rock | 12 to 14 | 0 to 2 | the law rolls and the judges meeting in No Man Above the Law |
| F. The Ford Council | 16 to 20 | 0 to 5 | the envoys' lane (the free towns and the old crowns, the Council, the grievances and the god on the throne) over the Question of the Sea; the Aenoran gold's lane (the Buldor contracts, the purse) beside it |
| H. The Western Crossing | 11 to 14 | 6 to 15 | under the Rock; the call, the oaths and the plan, the launch, the isle and the wide sea, the ports, the march and the keys, the exclusive throne and pledge, the governors |
| I. The Shore | 13 to 15 | 16 to 19 | straight under the Crossing; the exclusive Sail Home and Hold What We Took over their two lanes |
| L. Our Own Shore | 16 to 18 | 6 to 10 | straight under the Question of the Sea |
| K. The Western Relief | 20 to 22 | 6 to 11 | the letters, the Lost Cause and the relief fleet, Land as Friends centred, its two leaves meeting in the Wardens Beyond the Sea |
| E. The Clans in Arms | 0 to 2 | 8 to 13 | opens at the start: under the Clan Halls |
| D, lower half: A Judgment Remembered | 4 to 6 | 8 to 10 | no prerequisite (hidden until `zin_einar_awake`): under Horses and Timber |
| J. Beside Former Foes | 8 to 10 | 9 to 13 | no prerequisite (hidden until `zin_einar_returned`): under the Grey Ford, beside the Crossing |
| G. Ships for a Long Voyage | 18 to 22 | 13 to 19 | opens at the start: under the Western Relief; the fleets and harbours, the charts, timber and galleys, the guild and yards, the long voyage centred, the transports and escorts meeting in the Crossing Fleet |

## Inspect

- **Before:** verdict pass, score 100, 30 by 20. One connector ran through a plaque: Harbours of Gunwyn to Timber from the North passed through War Galleys. The render showed what the score did not. Kin in the Ice hung off a bent line under the War Chest. A Judgment Remembered stood loose under No Man Above the Law. Accept the Surrenders dropped four rows through empty space to Death from the North. Beside Former Foes floated alone at the bottom right. An empty 8 by 12 field filled the bottom left.
- **After:** verdict pass, score 100, 23 by 20. No connector runs through a plaque, none cross and no bar is shared. Every route is a compact block and every fan is centred except the Voices of the West's (its two lanes are three columns apart). The longest drop through empty space is under three rows, from Accept the Surrenders to Death from the North. The largest empty field is 11 by 6 cells, at the bottom left under the Clans in Arms.
- **Size:** the game-style render is 2403 by 2724 px against 3075 by 2724 px: about 1.5 screens wide at 1600 by 900 against 1.9, with the same 20 rows.

## Links I would question (not changed)

- The Clans in Arms and Ships for a Long Voyage open at the start but stand in the lower band. A Focus Navigation shortcut to each would help.
- There are three empty rows between No Man Above the Law and Cross for the Old Claims. The Crossing's line comes from the Question of the Sea's bar, but a quick look could read the Crossing as the Rock's child.
- Accept the Surrenders sits one row below March on Parim so that its line to Death from the North stays under three rows. This makes Seize the Western Ports' fan uneven in height.
- The row centres wander 12.3 columns, against the inspector's review limit of about 12.7.

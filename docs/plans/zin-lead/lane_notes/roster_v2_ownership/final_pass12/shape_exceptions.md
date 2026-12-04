# Roster v2 borders: what the tests accept and what the map rebuild fixes

The realm borders of roster v2 (`tools/content/data/world/ownership_v2_shape.json`, pass 12 of 22 November 2026) pass two tests.
The shape test (`tools/migrations/roster_v2_shape.mjs`) fails long arms behind one state, low fill of a realm's outline, and realms that close in inland land.
The corridor check (`tools/migrations/roster_v2_corridors.py`) fails, on the map's pixels, any lobe joined by a corridor one or two states wide.
Both fail the borders the owner rejected on 22 November (Aenor, Konori and Noris of pass 3).
They accept the cases below, each with its reason; every entry is listed in the code (`EXCEPTIONS`) and goes when its cause goes.

## Shapes the states force: the map rebuild fixes these

The map rebuild (`docs/plans/map_rebuild/plan.md`) regrows the states along crests and rivers; these realms take better shapes when it lands.

| Realm | What the owner sees | Why the realm level cannot fix it |
| --- | --- | --- |
| Brundahrim | a thin strip of coast | its states are a thin strip of coast under the hills |
| Burrikkrit | a thin strip by the lake | its states are a thin strip along the lake shore |
| Hendair | a thin north-south strip | its states are thin |
| Tolmaruk | a thin band | its states are a thin band along a ridge |
| Xison | a thin coastal strip | its states are thin |
| Gunwyn and Brenn-Dorth | a ruler-straight border | one state line is drawn straight |
| Yawadhat and Wahatud | a ruler-straight border | one state line is drawn straight |
| Pertolor | an hourglass | its two lobes meet in one narrow state on the castle path to the Castle of Yeldenne (an owner fact) |
| Ombarat | a narrow tongue to the north | the tongue is one long state; the realm otherwise keeps the Iddun valley |
| Umbravel | a ruled inner rectangle in the relief | the coast audit's "ruled sides" of the mainland |

## Land the coast draws: kept as it is

| Realm | What the owner sees | Why it stays |
| --- | --- | --- |
| Canako | a tail down the bay shore | peninsula land |
| Saopon | a long coastal strip | peninsula land |
| Amvel | a crescent on the north-east coast | the far-coast harbour along a curving coast, one or two states deep, where its chapter puts it |
| Aenor | Aenoro touches the mainland | Aenor's one isle (the lead's ruling) touches across a strait a few pixels wide |
| Mirolon | its isle touches the mainland | the isle off its own coast (the coastal-isle ruling) touches across a strait a few pixels wide |

## Sizes

Shapes came before chapter sizes where the owner named a fault; every size change is in `docs/plans/roster_v2_build/compact_candidate.json` (`sizeChanges`, against the chapters' holders), and the chapter owners have them.
The largest: Noris 33 → 15 (the Noris Rise itself), Ostoroth 58 → 28 (the lake and the Ithar), Aenor 176 → 151 (one compact block), Ambareth 8 → 23 and Amvel 4 → 14 (the far coast beyond the Melty range), Konori 35 → 42, Rakhud 5 → 12 (the Salt Road's lake shore), Kilinti 10 → 16.

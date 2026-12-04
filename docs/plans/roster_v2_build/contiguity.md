# Roster v2: one body for every realm (the contiguity pass)

**Status:** worker 4, 22 November 2026, for the chapters' owners and the lead; the map write waits for the lead's go.
**Rules:** the owner's K98 (Aenor one body with its shore) and K150 ("don't please add exclaves"); the lead, 22 November: every realm is one connected body on land, sea crossings only for island realms and their own isles, unless a chapter records a reason.
**Tool:** `tools/migrations/roster_v2_ownership.mjs` grows every realm as one body on land from its seat (section "How each state gets its holder" in the script); it keeps the chapters' own state-id choices fixed, so the pieces they cut off are listed here for their owners. The Cold, North and Dark Lands' lists were this lane's own and are regrown and written back into those chapters (cold 16.10, north 13.9, dark 15.9).

## Counts

- Today's map: 50 realms in more than one piece, 4 of them with a piece cut off on land.
- The first table (T1a): 105 realms in more than one piece, 69 with a piece cut off on land.
- Now: 52 realms in more than one piece (the rest across the sea: island realms, Umbravel's isles), 12 with a piece cut off on land, every one of those by a chapter's own state ids; 279 states wild.
- 17 realms of the other lanes' chapters are short of their size (in this lane's lands the sizes were rewritten instead); the leftover states of their lands wait for the chapters' answers (they count as wild until then).

## Middle Lands (worker 3)

- **Aenor** is one body on the mainland with Aenoro's isle (the lead's ruling), 174 states. The other isles the chapter's count rows give it (Vaemur's 1001, 1002, 1053; Otkrag's 821) cannot be Aenor's under K150. Proposal: Aenor 177 → 174, and those isles become wild or go to an island realm the chapter names.
- **Herez** is boxed in by its neighbours' seats (Noleksun, Corduma, Rhavoth), and Klungori Guard's land, which the chapter gives it, does not touch it. Proposal: Herez stays at its two states, or its seat moves into Klungori Guard's land (the chapter's choice).
- **Brekund, Doravel, Pazoma, Valdaren, the Bloody Forest** are one to two states short. The Noloreh and Nerivaellora shore states (1383, 1387, 1389, 1390, 1391), the Burrikkrit states 831 and 1235, and the Bloody Forest isles 364, 366, 373 are left over. Proposal: state ids for each of these realms, or the realm shrinks and the chapter says where each leftover goes.
- **Dolmahrim**'s Kaurebaresul (995) and Dumizekarun (1339) are cut off by its own id list. Proposal: each goes to the realm around it (Aenor or Dreniel), and Dolmahrim takes one state from that neighbour on its own border in exchange.

Pieces cut off on land:

- **Dolmahrim** (6 states, 3 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 995 Kaurebaresul; around it: Aenor 1, Dreniel 1, Dovhrim 1
- **Dolmahrim** (6 states, 3 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 1339 Dumizekarun; around it: Aenor 2, Dreniel 1, Kingson 1, wild 1

Realms short of their size:

- **Aenor**: 3 short of 177; it holds its states in ownership_v2.json
- **Bloody Forest**: 1 short of 16; it holds 444, 445, 446, 447, 448, 450, 451, 452, 453, 454, 455, 456, 457, 543, 2547; seat today's capital
- **Brekund**: 2 short of 4; it holds 1666, 1803; seat today's capital
- **Doravel**: 1 short of 4; it holds 1511, 1512, 1713; seat near The Grey Hills (range), named in the chapter
- **Herez**: 5 short of 7; it holds 747, 1712; seat today's capital
- **Pazoma**: 1 short of 5; it holds 1363, 1510, 1519, 1521; seat today's capital
- **Valdaren**: 2 short of 6; it holds 579, 587, 589, 590; seat near Aenor Forest (forests), named in the chapter

## West Lands (worker 3)

- The West's table counts second-pass realms by their first-pass holders, which are not today's states, so the allocator cannot place Kradlon (4 of 16), Werlendor (3 of 7), Thenon (8 of 10), Sarudon (1 of 3), Lambin (5 of 6) or Dolw-Heith (3 of 4) truly. Proposal: a state-id list per realm, as the Cold, North and Dark chapters have.

Realms short of their size:

- **Dolw-Heith**: 1 short of 4; it holds 956, 1277, 1378; seat near Brundahrim (realm), named in the chapter
- **Kradlon**: 12 short of 16; it holds 1274, 1283, 1284, 1529; seat near Bolbin (site), named in the chapter
- **Lambin**: 1 short of 6; it holds 433, 434, 623, 629, 632; seat no place named in the chapter matches the map: the free state of its sources farthest from the others
- **Sarudon**: 2 short of 3; it holds 958; seat near Thenon (realm), named in the chapter
- **Thenon**: 2 short of 10; it holds 298, 300, 301, 302, 310, 436, 560, 668; seat today's capital
- **Werlendor**: 4 short of 7; it holds 308, 424, 432; seat today's capital

## Maelwen's Isles (worker 3)

- No exclave on land and no realm short; the arcs hold their isles across the sea as island realms. Nothing is asked.

## Magical Lands (worker 5)

- Eight realms have a piece cut off by their own id list (below). Proposal: each cut-off state goes to the realm around it, and the realm takes one state from that neighbour on its own border in exchange, so no size changes; or the chapter records a reason for the piece.

Pieces cut off on land:

- **Skribik** (5 states, 3 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 1342 Rusozutume; around it: Burrikkrit 2, Irukir 1
- **Skribik** (5 states, 3 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 1343 Gaelizeham; around it: Aelisiel 1, Burrikkrit 1, Irukir 1
- **Aurawelo** (11 states, 2 pieces): 4 state(s) cut off on land, placed by the chapter's own state ids: 474 Yavakranwen; 856 Lunifaeniel; 984 Kaeralond; 2583 Drensarn; around it: Lebsahia 5, The Pale Ring 5, Lunigala 3
- **Herrodon** (4 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 212 Velmalorvai; around it: Teste 1, Umbravel 1
- **Kaeraleth** (7 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 1480 Mokatokk; around it: Zhen 2
- **Ondelor** (3 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 826 Drendorn; around it: Lyralora 4, Rikskrit 3, Ruthiana 2
- **Vardorn** (10 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 732 Torravoorsa; around it: Skurmdurg 3, Naelmora 3, Lunigala 3, Aurawelo 1
- **Zarghoroth** (8 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 531 Faaennbraenn; around it: Konori 3, Kvitloch 2, wild 1

## Ember Lands (worker 5)

- Four realms have a piece cut off by their own id list (below). Proposal: as for the Magical Lands.

Pieces cut off on land:

- **Ardiru** (2 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 2223 Stride Floor; around it: Roka's Domain 1, Nezer 1
- **Gelon** (2 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 1847 Garunegrag; around it: Halia 1
- **Puvulan** (10 states, 3 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 2026 Dolgiar; around it: Dolon 1, Olen 1
- **Taloro** (2 states, 2 pieces): 1 state(s) cut off on land, placed by the chapter's own state ids: 2243 Naixol; around it: Puvulan 1

## East Lands (worker 6)

- **Saelia** (1 of 8) has no seat the map can find ("the coast Ostoroth sold to its terrace-lords"), and its neighbours fill the coast first. Proposal: Saelia's seat state, or its eight state ids.

Realms short of their size:

- **Saelia**: 7 short of 8; it holds 918; seat near Ostoroth (sites), named in the chapter

## South Lands (worker 6)

- **Ussat** (1 of 3) and **Yawadhat** (1 of 4) are placed only by a neighbour's name. Proposal: their seat states, or their state ids.

Realms short of their size:

- **Ussat**: 2 short of 3; it holds 2322; seat near Shindor (realm), named in the chapter
- **Yawadhat**: 3 short of 4; it holds 2099; seat near Wahatud (realm), named in the chapter

## Lands of the Sun (worker 6)

- **Hol** (6 of 9) cannot reach the three states its chapter gives it. Proposal: Hol's state ids, or Hol shrinks to 6.

Realms short of their size:

- **Hol**: 3 short of 9; it holds 1402, 1405, 1409, 1410, 1527, 1546; seat today's capital

## Islands of the South (worker 6)

- No exclave on land and no realm short. Nothing is asked.

## The lane's own lands

Cold, North and Dark Lands: no piece cut off on land; the size changes and Omar's new seat are recorded in the chapters (cold 16.10, north 13.9, dark 15.9).
Pertolor holds the Castle of Yeldenne through Vaesdeon (owner K56), and Omar's seat moves to Velkrawd.

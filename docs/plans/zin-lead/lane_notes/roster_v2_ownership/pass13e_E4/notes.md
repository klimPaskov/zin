# Roster v2 pass 13e on relief E4 (worker 4, 22 November 2026)

The owner saw the old terrain under pass 13's pictures ("why are you still using old map terrain?").
Every reader of mine now takes its map from `tools/world/current_world.py` (the lead's 0531b7f41): relief E4 with the map rebuild pilot's coasts and states; `current_world.py --lint` shows no finding for them, and every picture's caption names its terrain.
Candidate: `docs/plans/roster_v2_build/compact_candidate_pass13.json` (commit 2281bf1ba); sizes in `pass13_size_changes.md`. Not folded into `ownership_v2.json`; no ownership patch.

## What E4 changed

- The terrain graph (`roster_v2_terrain.json`) and the mountain-line stretches (`roster_v2_crests.json`) are rebuilt on E4: the same 2,620 states, 59 of them changed in area by more than a fifth, 5,957 land borders (4 fewer).
- The Hardtmuth line now comes from E4's crest (`hardtmuth_crest.json`): Kethria's 1682 to 1684 and Semmat's two states lie across it and stay with their realms (no South realm borders Kethria's; moving Semmat's would end it).
- Crest check: **Aenor and Miaed no longer cross a line** on E4. Tessaroth still does; Wonderland (Austklev), Furro, North Yeti Lands (Ghaahu), Konori and Ostoroth now do.
- Pins I had set by eye on the old terrain were revised: Rhumarae's dropped (they made a corridor on E4), Tessaroth's made firm, Ambareth's east-coast tail on a corridor to Ostoroth, Saopon's two-state lobe back to Canako, Plutondo seated at Postondoroth; a final repair runs after the lobes and splits.
- The Teste coast (wild) and Zol's march (the low north beyond the Wall, one piece) stand as in 13e.

## The checks on E4

Corridor check and split check: no failures.
Shape test: Coldor (an arm of 8 states) and Ushsheek (hull fill 0.64): open.
Crest check: the six below, for the owner's ruling.

## The Hushed Cape

"the Hushed Cape (Zol)" is labelled on `rel_umbravel.jpg`, `rel_full.jpg` and `rel_full_large.jpg` (owner fact, `east_lands.md` §1.7).

## Crossings for the owner's ruling (each picture: the realm, the mountains' centre line in red, its states across it numbered)

`crest_wonderland.jpg`: 1 Morvosoolden and 2 Vaestia lie across a ridge from the rest of Wonderland; both are its own in the chapters, Vaestia its east-coast forest town; I would keep them.

`crest_furro.jpg`: 1 Rhachiselia and 2 Dolenolkedor came to Furro in the repair (the chapters gave them to Sorkethia and Plutondo); I would hand them back to Sorkethia and Plutondo.

`crest_north_yeti_lands.jpg`: 1 Huummal and 2 Mhoruu are the yeti's own in the chapters, on both sides of their mountains; I would keep them.

`crest_konori.jpg`: 1 the Konorar Ford and 2 Izesiron are Konori's own in the chapters, inside the Wall; I would keep them.

`crest_ostoroth.jpg`: 1 Saelhilaul and 2 Zemselia are Ostoroth's own in the chapters, on the ridge by its east coast; I would keep them.

`crest_tessaroth.jpg`: 1 Karunisim, 3 Gamlivikia and 4 Maresaledor came from Plutondo's and Furro's land in earlier hand-ons, 2 Castrargio is Stabilo's old far-east land, and 5 Rhemathia, 6 Namkasis and 7 Tharkichadar are Tessaroth's own at the map's east edge; I would keep 1 to 4 as Tessaroth's (the volcano mass) and make the edge states 5 to 7 wall behind the cloud wall, as with Plutondo's seam states.

`crest_burrikkrit.jpg` (the lead's question 1): Burrikkrit's eight states, 1 to 8, all lie east of the Wall's crest along the lake, outside Kingson's pocket, while the roster puts the realm in the Middle Lands "as its chapter places it"; no state of it lies west of the crest, so its land cannot move into the Middle Lands; I would make its region the Magical Lands (answer 133: realms follow the land), as for the other goblin realms on the Wall's east face (Glimrik, Zikkrit). Glimzig (6) lies across the crest itself (30 px), for the map rebuild.

`crest_yavieth.jpg` (the lead's question 2): Yavieth's two states, 1 Tholorniel and 2 Thoriveniel, each lie across the south crest themselves (40 and 30 px); the realm does not cross between states, so no border can fix it; I would keep Yavieth as it is and list both states for the map rebuild, which regrows states along the crest.

The earlier pictures of Aenor and Miaed are not redrawn: on E4 neither crosses a line any more.

Worker 6's Kingson fix (province 7887 from state 410 to Dreniel's 991 on the pilot root) changed the terrain graph and the crest data, not pass 13e's holders; Kingson's pocket test passes (3 of 3).

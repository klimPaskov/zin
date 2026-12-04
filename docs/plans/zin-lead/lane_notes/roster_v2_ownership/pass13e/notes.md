# Roster v2 pass 13e (worker 4, 22 November 2026)

Owner answer 150 on Zol's march: "All zol's territory must be connected."
Candidate: `docs/plans/roster_v2_build/compact_candidate_pass13.json` (commit 9e10f7f2a); sizes in `pass13_size_changes.md`.
Not folded into `ownership_v2.json`; no ownership patch.

## The new check

`tools/migrations/roster_v2_split.py`: a realm fails when two of its pieces lie on the same landmass, so another realm's land (or the wild) lies between them. Pieces on different landmasses, joined across the water, pass: Zol's plateau, his dead isles and his march are one realm across the sea, as an isle realm is.
The run hands such pieces to their neighbours, keeping the piece with the realm's seat or pins.
On pass 13d it fails Zol (the low north beyond the Wall, the Teste coast with Zol's Sleetslade, and Kurst by Filion), Raggar (its lone 210) and Semmat (split by the Hardtmuth step); the test keeps pass 13d's Zol as its fixture.

## What changed

- **Zol's march** is the low north beyond the Wall alone (Konori's 238, 242, 243, 414, 438), one piece, across the water from his isles and plateau. The Bloody Forest stays his subject.
- **The Lost Lands coast** north of Teste's vale (212, 233, 234, and Zol's 247 Sleetslade) is left wild, not given to Teste: the chapters make it the empty coast where only Zol's dead walk and say Teste "never held the coast" (`pass13_realms.md` section 5), and given to Teste it crossed the Herrodon crest from its vale (the crest check failed Teste at 60 px). If you want it given to its neighbours instead, Teste takes it.
- **Kurst** (289) goes to Ghrimdurg, which it borders most.
- **Raggar's** lone 210 goes to Tolvael (its pass 12 pin lifted).
- **Semmat** stays whole, all three states across the Hardtmuth crest.

## The checks

Shape test, corridor check, split check: no failures.
Crest check: Aenor, Miaed and Tessaroth, not covered by a ruling, as in 13d.

## The Hushed Cape

Zol's two states at the East's northern horn (201 Shade Reach, 207 Pyreshelf) are labelled "the Hushed Cape (Zol)" on `rel_umbravel.jpg`, `rel_full.jpg` and `rel_full_large.jpg`: the owner gave Zol that land himself (`east_lands.md` §1.7).

## Three crossings for the owner's ruling

Each picture shows the realm over the relief, the mountains' centre line in red, and the realm's states across it outlined in yellow and numbered.

`crest_aenor.jpg`: 1 Flintfell (1133) and 2 Verdizeham (1134) lie across a short spur ridge in the middle of Aenor's own heartland; 2 was Aenor's in the chapters, 1 was Wardon's and became Aenor's when Wardon left the map (answer 116); Aenor's land lies on both sides, so I would keep both as Aenor's (handing them away would leave an enclave inside Aenor).

`crest_miaed.jpg`: 1 Maritharia (2159) lies across a low ridge (16% mountain) from Miaed's other states; it is Miaed's own in the chapters; I would keep it as Miaed's, one of the large desert realms the owner named.

`crest_tessaroth_east_edge.jpg` and `crest_tessaroth_west_edge.jpg` (the map wraps there): 1 Castrargio (1869, Stabilo's old far-east land, mostly mountain) and 2 Talbur (2444, Tessaroth's own, almost all mountain) lie at the map's east edge, 3 Sirathur (2378, one of Liotus's edge strips in worker 6's table) at the west edge across the seam; they were given by the chapters and by Plutondo's hand-on; I would make 2 and 3 wall behind the cloud wall, as with Plutondo's seam states, and keep 1 as Tessaroth's.

## For the novel lane

Zol's march changed: re-render the maps that show it (inset C round Filion and Teste).

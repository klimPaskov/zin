# The top bar K218 "stepped": layout and art list (the kit lane, 20 November 2026)

The owner chose this design (K218), the first of the three from-scratch concepts of K216: `docs/assets/interface_r3/source_png/topbar_k215_fresh_1_stepped-v1.png`. It is read by K202: the layout comes from the concept, the style from the kit, and the concept's own flag and small signs are placeholders, not art. x10 is refused (K209) and is not built further; this bar is built new for its own layout, behind its own switch, which is off (`tools/content/data/ui/topbar_k218.json` `on: false`). This tranche is the layout and its stand-in render only. Nothing reaches the game yet, and the owner accepts the bar himself from a real game capture.

- Layout data: `tools/content/data/ui/topbar_k218.json`.
- Module: `tools/content/modules/ui_topbar_k218.mjs`. `k218Places(W)` gives every part's box at a screen width, `k218Overlaps(W)` the parts that overlap (none at 1280, 1600 or 1920), and `k218StandinGui(W)` a render-only window of kit pieces.
- Sheet: `docs/assets/interface_r3/contact_sheets/topbar_k218_layout_standin.png` (the concept, then the layout at 1600 x 900 and 1280 x 720 in kit stand-ins).

## Layout at 1600 x 900

The concept is drawn 1672 wide: every measure below is the concept's times 1600/1672, then held to what the engine can carry.

| Part | Place and size (1600 x 900) | From the concept, and what changed |
| --- | --- | --- |
| Flag housing | x 0, y 0, 140 x 92; the engine's flat flag at its own 82 x 52 in an opening at 29, 20 | The concept's housing runs to y 118. It is held within the bar's 92 so no window moves; it is still taller than the beam. |
| Beam | x 132 to the corner (300 px from the right), y 0 to 46 | The concept's beam is 54 deep, held to 46 so beam and tier together make 92. |
| Seven watched values | Each a 28 px sign at y 9 over the left end of a 30 px pale label at y 8, the figure in dark ink (`zin_ink_30`, 21 px digits). Box centres at 1600: 200, 322, 604, 726, 848, 1130, 1252 | The concept spaces them evenly (about 170 apart). The engine anchors an element only at the left edge, the centre or the right edge, so each value is anchored on its own: political power and stability from the left; war support, manpower and factories from the centre; fuel and supply from the right. At 1280 they then stand evenly 122 apart. At 1600 the two gaps between the clusters open to 282 and the rest stay 122. |
| Tier | Under the beam from x 140, y 46 to 92: fourteen seats of 33 x 38 at a 35 px pitch in the mod's four groups (realm: League, decisions, intelligence; study and envoys: research, diplomacy, trade; craft: construction, production, deployment, logistics; host: officer corps, army, navy, air), 10 px between groups, a 30 px carved scroll at the end (x 668 to 698). Open map to its right | The concept's seats are about 46 px, its groups 4, 3, 2 and 5 (placeholders), and its tier ends at about x 905. At 46 px the tier would run into the hanging plate at 1280. At 35 px it ends 8 px before it. |
| Hanging plate | Right-anchored, its right end 308 px from the screen's right; at 1600 x 1026 to 1292, y 50 to 78. The five lesser values (convoys, command power, army, navy and air experience), each an 18 px sign beside a 20 px pale label with its figure in dark ink (`zin_ink_18`, 14 px digits) | The concept's plate is 183 x 26 at x 1048 with bare figures. The signs are the mod's (each value must show what it counts), so it is 266 wide. |
| Corner | Right edge, 300 x 172 (deepest at its right) | As in the concept: the lantern, date, candles, age and mood. |
| In the corner (x from its left edge) | Lantern niche 30, 12, 52 x 88 (the engine's tension button; the lantern at about 48 x 67); the lantern's figure on a plate at 34, 104, 44 x 20; date plate 94, 12, 190 x 28 (a woad well with the light date face, the pause band behind); speed (down, five candles, up) 94, 48, 190 x 40; age plate 94, 100, 82 x 24 (the Chronicle's button, the realm sign over its left end and drawn after it); mood plate 184, 100, 100 x 24 | As in the concept. |
| Added to the corner (the concept leaves them out; the mod needs them) | The first and second meters at 94, 132 and 192, 132 (92 x 20 each); the panel key at 262, 104 (22 x 22); the five small buttons (menu, help, dismissed alerts, music, deeds) in a row at 150, 152, 134 x 18 | Named here as additions to be drawn with the corner. |
| Windows | Open at y 92 as today | No window moves. |
| Alerts | Under the bar from x 172, y 95, ending 316 px from the right (8 px before the corner) | An open window covers them, as in the base game. |

At 1280 x 720 the values stand 122 apart, centre to centre (the clusters' gaps shrink first). The tier ends at 698 and the plate starts at 706; the corner starts at 980 and the last value ends at 974. At 1920 the clusters' gaps grow to 442, and nothing else moves.

## Open points for the lead

- **Even spacing of the values at every width:** possible only by putting the values into containers sized in percent (a container 50 % wide whose child is centred anchors at a quarter of the screen). That would mean moving engine elements into new containers in the overrides; it is untried, and the game must show that the engine still finds them by name there.
- **Concept-sized seats (about 46 px):** possible only if the hanging plate hangs below the tier (y 94 to 122) instead of beside it, at every width. Then the alert row ends before the plate.

## Art pieces to generate after the reset

Each piece is generated through `hoi4_imagegen` (luna) at about 4 to 5 times its size and cut to it. Every seat and plate is drawn where its button or figure sits (K209: the background is made for its buttons, never a plain strip).

| Piece | Size in the game | What it is |
| --- | --- | --- |
| Beam | 1600 wide x 46, made to repeat across its length (a tile about 300 x 46 with carved ends) | The slim carved walnut beam with a woad band, no seats of its own |
| Flag housing | 140 x 92 around an 82 x 52 opening | Carved housing, taller than the beam, joining the beam at its right |
| Tier | 558 x 46 (x 140 to 698), with fourteen seats of 33 x 38 in four groups and its scroll end of 30 x 46 | The shorter tier under the beam's left part, each button in a carved seat, ending in a scroll over open map |
| Hanging plate | 266 x 28 with two short hangers to the beam | The slim plate under the beam beside the corner, seats for five signs and labels |
| Corner | 300 x 172, its left edge stepping down from the beam | The rich corner: lantern niche 52 x 88, date plate 190 x 28, candle shelf 190 x 40, the age and mood plates, the meters' row and the small buttons' row along its foot |
| Pale labels | 30 tall (the values; widths from 77 to 109), 20 tall (the plate and the meters), 24 tall (the age and the mood) | A pale vellum label in a thin rim, cut in nine for every size |
| The five small buttons | 22 x 18 each, two frames (at rest, lit) | Small carved tablets with the mod's signs |
| Window buttons | 33 x 38 seats, the emblem about 26 px | The seat at rest and lit, the bar's emblems laid in |

The lantern stays the accepted lantern art, fitted to its niche. The value signs and window emblems stay the bar's own icons, which the owner has not criticised (K210).

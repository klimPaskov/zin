# K197: the Great Wall and Kingson, redrawn to follow the land

**Status: built and checked offline on 18 November 2026; nothing written to the mod.** The write is a heavy job in a machine slot on the lead's word, after the owner has seen the picture.
**Basis:** K197 (the owner: "still the borders are weird, especially kingson"); K166 and K175 (borders follow rivers, ridges and coasts; compact shapes; provinces may be re-cut along the map's own crests); K165 and K176 (Kingson lies beyond the Wall, ringed by a range of its own, with the Wall round its west and south and the Kunhrim gate on its west).

## 1. The diagnosis, on the game's own map

`diagnose.py` measures every land border between two realms on `map/provinces.bmp` with the owners of `history/states` (532 realm pairs). It finds:
- **straight runs:** Hough segments of at least 70 px on the realm-border raster, at least 93% of their length on a border, across realm pairs, attributed to the pairs and province pairs along them;
- **stair steps:** alternating axis-aligned pieces of 3 to 24 px, at least four in a row;
- **thin arms:** land lost to an opening with a disk of radius 4, in pieces of at least 60 px.

Results are in `report.md` and `report.json`.

**The worst twenty:**

| # | Kind | Realm pairs | Size | Where (map px) |
| --- | --- | --- | --- | --- |
| 1 | straight | Burrikkrit–Yavieth, Burrikkrit–Skribik, Darkhere–Yavieth | 136 px over 13 province edges | (3368,1692) to (3442,1578), the Wall's south leg |
| 2 | straight | Alerhia–Azano, Alerhia–Kersian, Alerhia–Noris | 127 px over 7 | x 4104, y 1959 to 2086 (a vertical) |
| 3 | straight | Olen–Wahatud | 123 px over 10 | x 3692, y 1958 to 2081 (a vertical) |
| 4 | straight | **Kingson–Living Forest**, Dunelaeth–Living Forest | 114 px over 11 | (3395,1300) to (3433,1408), the Wall's middle |
| 5 | straight | Liotus–Plutondo | 107 px over 7 | x 5116, 4 px from the map's east edge |
| 6 | straight | Cursed Lands–Korrazek, Herez–Rhavoth, Cursed Lands–Nolorim, Korrazek–Perlona | 104 px over 11 | (3314,1841) to (3338,1740), the Wall's south end |
| 7 | straight | Olen–Wahatud | 96 px over 9 | y 2128, x 3513 to 3609 (a horizontal) |
| 8 | straight | Kaurnolk–Modhi Rodirik, Dunelaeth–Living Forest | 85 px over 8 | (3347,1177) to (3382,1254), the Wall's north leg |
| 9 | straight | Hornan's Kos–Modhi Rodirik | 79 px over 8 | (3318,1101) to (3346,1175), the Wall's north leg |
| 10 | straight | Coldor–Glimzit | 79 px over 2 | (826,493) to (900,521), one long province edge |
| 11 | straight | **Kingson–Rikskrit**, Burrikkrit–Kingson | 73 px over 7 | (3440,1429) to (3461,1499), the Wall's middle |
| 12 | straight | Naamis–Umbravel | 70 px over 8 | y 892, x 4530 to 4600 (a horizontal) |
| 13 | arm | Liotus beside Plutondo | 438 px | |
| 14 | arm | Miaed beside Stabilo | 322 px | |
| 15 | arm | Fotan beside Lerendor | 274 px | |
| 16 | arm | Ostoroth beside Stabilo | 261 px | |
| 17 | arm | Kaurnolk beside Konori | 253 px | |
| 18 | arm | Corogon beside Morwelc | 241 px | |
| 19 | arm | Plutondo beside Stabilo | 223 px | |
| 20 | stairs | Ghaahu–Vindklev | 27 px | (the most stair-stepped pair; only four pairs have any) |

Realm names are the countries' file names (`common/country_tags`); the tags are in `report.md`.

**Reading the list:**
- **The Wall:** seven of the twelve longest straight runs on the whole map are the Great Wall: #1, #4, #6, #8, #9, #11, and #4 and #11 again on Kingson's east side.
- **The other ruled lines** (#2, #3, #7, #12) are axis-aligned province cuts in the south and east of the Magical Lands. They come after the Wall.
- **Stair steps** are rare by this measure.
- **Kingson's south-west notches** are not grid stairs. They are other realms' pieces reaching into Kingson:
  - Kunhrim's four-province finger (state 2601) and its two provinces of state 418, which share 66 to 93% of their outline with Kingson;
  - Dunelaeth's wedge (states 2545 and 2602);
  - Skribik's arm along the Wall (states 909, 1338 and 1152).

  They are about 10 px wide, under the arm test's disk, so `kingson_ring.py` lists them.

## 2. What made each of Kingson's borders

| Border | Edges (px) | What made it | My writes |
| --- | --- | --- | --- |
| **East:** Living Forest 142, Rikskrit 74, Burrikkrit 34 (open) | 250 | The generator, rebuilds M9 to M12 (`7507bc8cb` to `945879676`, the last change to `provinces.bmp`). It raised the Wall's massif along the ten-point polyline `range_great_wall` in `aoaz.geography.json` and cut the provinces along it, so this side is the polyline itself: two ruled lines meeting at the corner (3461,1498). Write 1 (`f5d6fd106`) made it an open border when the Wall's hard border moved to the ring (K176). | Write 1 changed which side is impassable, not the line. No write of mine has changed a province's shape. |
| **North:** Dunelaeth 213 (impassable) | 213 | Ownership from K128 border revision 3 (`b6f1b1537`): Dunelaeth's states 2545 and 2602 reach into the basin. The Wall's pairs here are write 1's. | Write 1 drew the impassable pairs; the owners are K128's. |
| **West:** Kunhrim 596 (536 impassable, one gate pair 7280–7411 of 60 px) | 596 | Kunhrim's finger (2601) and state 418, given by writes 1 and 2 (`f5d6fd106`, `a5d5b5cea`, region one's borders) and kept by K178 (`fdad3583e`). The gate is the K165 re-read of `897443cb4`'s Kingson Pass, set in write 1. | Writes 1 and 2 made the finger. K178 touched these states and kept it. |
| **South-west and south:** Hunhun 249, Freshon 236, Yavieth 218, Skribik 170, Skurmoroth 27, Perlona 13 (all impassable) | 913 | Owners from K128 revision 3 and the K128 renumber (`a61a53ff0`). The province edges are the generator's. The pairs are write 1's. | Write 1 drew the pairs; the owners are K128's. |

Write 3, K178 and the resistance order changed owners or history only, never `map/provinces.bmp`.

## 3. The redraw

The cause is the land itself. Along the Wall the heightmap's crest lies within 2 px of the polyline (median; 90th percentile 6 px; `crest.py`), so the crest is ruled. No ownership change can make the Wall follow a natural crest until the land bends. The redraw has four steps, each a script here, run in this order by `apply.py build`.

1. **`warp.py`: the Wall's land bends.**
   - A band 120 px either side of the polyline moves sideways: the massif, the province cut, terrain, cities, trees, rivers, the colour map and the normals.
   - The line that was ruled becomes a meandering curve. It is the polyline smoothed over 40 px (which rounds the Kingson corner) plus a seeded sum of sines (wavelengths 330, 175, 95 and 44 px, its slope capped at 0.55), ramped to nothing over 110 px at both coasts and pinned at the Kunhrim gate.
   - It is a shear along the normal with a slope under 0.5, so it cannot fold.
   - **Proof:** the same province neighbour pairs in the band (none lost, none new), each province one piece (five one-pixel strays rejoined), rivers 4-connected and one pixel wide (no 2×2 blocks, 21 pieces before and after, all 958 markers kept). The largest move is 23.6 px.
2. **`ring.py`: Kingson's ring on its own ridges.**
   - A Viterbi path round Kingson's west and south, held within 25 px of its present outline, follows the crest of its north-western ridge and its southern ridge.
   - Kingson is what lies inside the ring and west of the massif's crest. A province goes to Kingson when more than half of it lies inside, and a leaver goes to the neighbour with the longest shared border.
   - Kingson's victory points stay with it, and no realm is left with an exclave.
   - The Kunhrim gate stays on its pair 7280–7411, at the same place (1 px).
   - **21 owner changes:**
     - Kingson takes Kunhrim's finger (2601's four provinces and state 418), Dunelaeth's wedge (states 2545 and 2602), Skribik's arm (4 provinces) and Yavieth's 9511;
     - it gives back 8027 and 8243 to Kunhrim, 9156 to Hunhun, 9641 and 9847 to Freshon, and 9996 to Yavieth;
     - Kingson goes from 112 to 121 provinces.
   - Unbounded, the crest search took 25 to 81 provinces and most of Kunhrim, so the search is bounded.
3. **`naturalize.py`: Kingson's borders lose their ruler, in two passes.**
   - **Pass 1:** only pixels within 9 px of a Kingson border may change. Each takes the province found at a point moved by a smooth seeded field (6 px at about 50 px wavelength, plus 2.5 px at about 25 px), then a 3×3 majority twice.
   - **Pass 2, the long wave** (the concept's larger bends, asked for on 18 November): Kingson's west edge against Hunhun and its south edge against Freshon, Yavieth, Skribik and Skurmoroth.
     - The two realms there are first rounded (the argmax of their indicators blurred by 5 px, which takes off the teeth), then bent by 13 px at about 130 px plus 2.5 px at 25 px.
     - Only the two sides' pixels change, and only between them.
     - It also took off Yavieth's 94 px arm beside Freshon.
   - **Limits:** a pixel only passes to the realm across the border it is near; province edges inside a realm are untouched. No province loses more than a quarter of its area in pass 1, or 45% in pass 2; those over the limit keep their pixels (9 and 10). No new exclave.
   - **The Wall's legs are not re-cut.** The warp alone leaves no straight run there. A trial re-cut of the legs made thin arms (Hornan's Kos beside Modhi Rodirik, Kaurnolk beside Dunelaeth, Brekund beside Rhavoth) and opened three pairs across the Wall.
4. **`wall_pairs.py` and `wall_leaks.py`: the Wall's hard border, recomputed and proven closed.**
   - **Round Kingson:** every pair with Kingson on one side and a Middle Lands realm on the other is impassable, except the gate. Kingson's borders with the Living Forest, Rikskrit and Burrikkrit stay open. 76 rows out and 29 in, in the file's own CRLF.
   - **Anywhere else:** any pair that touches only after the re-cut and lay across the Wall before is made impassable. A pair counts as across when the way between its provinces over open pairs was longer than 6 steps on the map before. One such pair (6779–6890, Dunelaeth–Living Forest at Kingson's north-east corner) gets its row.
   - Impassable rows whose provinces no longer touch are dropped; there are none in this build.
   - Pairs elsewhere on the Wall are kept, because the warp keeps their topology.

**Measured after** (`diagnose.py --maps --owners` on the built files):
- no straight run of 70 px or more is left anywhere in the Wall's box (3150 to 3560, 1040 to 1880); before, there were six: 136, 114, 104, 85, 79 and 73 px;
- no stair steps on Kingson's borders;
- the arms left in the box were all there before: Konori's 252 px on the north leg, Korrazek's 106 px (93 before the warp) and Darkhere's 83 px on the south leg (`worst20_plan.md`).

**Pictures** (`political.py`: realm colours multiplied into a hillshade of the heightmap, the Wall's impassable pairs brown-red, made from the planned files):
- `docs/assets/zin-map/borders_k197/kingson_before_after.png`: Kingson and its neighbours, 2.5 screen px to a map px, with the Kunhrim gate marked.
- `docs/assets/zin-map/borders_k197/kingson_east_before_after.png`: Kingson's east side at 6 screen px to a map px, about d2's close zoom.
- `docs/assets/zin-map/borders_k197/wall_terrain.png` and `crest.png`: the heightmap under the Wall, with the polyline and its crest.

## 3a. The target concept (K198: draw the target, then build)

The redraw was built before the lead's word to draw the target first arrived, so the concept came second. Two concept pictures were made through `hoi4_imagegen` (`gui_texture` background, `chatgpt_login`, gpt-6-luna at high effort, idempotency key `k197-concept-kingson-wall-a-1`). Their references were:
- concept C of the Woven World, as the style anchor;
- `docs/assets/zin-map/borders_k197/ref_kingson_after.png` (the planned owners and cut, without labels), as the geometry anchor.

The candidates and their prompts are in `docs/assets/map_borders_k197/`. They are targets, never assets.

`docs/assets/zin-map/borders_k197/kingson_now_redrawn_concept.png` sets them side by side: now, redrawn, and concept v2.

**What the concepts show against the redraw:**
- **The same:** the same compact basin, the Wall riding the range and bending with it, and the gate on the west.
- **Where the concept is wrong:** it also walls Kingson's east side. Under K176 the Wall turns round Kingson's west and south and the east stays open, so the build keeps the east open.
- **Where the redraw falls short of it:**
  - Its borders curve at a larger scale (whole bends of 100 px or more) than the redraw's re-cut, which only moves pixels by a few px.
  - Kingson's west edge against Hunhun and the teeth of Skribik's piece on the south edge still read as drawn by province edges.
- **Done:** the next step toward the concept was the long-wave pass on those two edges; it is pass 2 of step 3, and the sheet's middle panel shows it.

## 4. The write (a heavy job, on the lead's word)

`apply.py build DIR` remakes everything from the map as it is at that moment, in about 30 s, deterministically: the sheet's files are its output. It writes:
- `DIR/manifest.json`: every output with the live hash it replaces and its own hash;
- `DIR/k197_call_preview.json` and `DIR/k197_call.json`: one `hoi4.map_rewrite` call of 18 operations:
  - `record_world_outputs` (adopt the new map bytes);
  - 5 `update_state` (whole states change owner: 418, 2544, 2545, 2590, 2602; a move that empties a state is refused with `MAP_STATE_WOULD_BE_EMPTY`);
  - 10 `move_state_provinces` (write 4's distribution);
  - `regenerate_map_positions` (buildings, units, weather, mode replace) for the 411 provinces whose pixels change;
  - `record_world_outputs` again.

`apply.py put DIR` refuses unless every live file still has the manifest's hash. It then replaces the eight map files and `adjacencies.csv` atomically, and the Wall's path in `aoaz.geography.json` with the bent one.

**Run order in the slot** (the write-4 frame, `k190_real.sh`: memory guard, HEAD check, snapshot, undo on any refusal):
1. snapshot;
2. `apply.py build`;
3. the preview call;
4. `apply.py put`;
5. the real call;
6. people: realm totals change for Kingson, Kunhrim, Dunelaeth, Skribik, Yavieth, Hunhun and Freshon, so the population spread is rerun for those realms;
7. `region_check`, `coast_check` and `resist_check`;
8. the records chain (`k190_records.sh`);
9. the lead's Linux start.

**Timing, estimated from write 4's runs:**
- build 30 s;
- each tool run about 12 min (the whole-map pass dominates, not the number of operations), so preview and real call about 25 min;
- put 10 s;
- people about 1.5 min;
- checks and records about 2 min;
- **about 30 min in all.**

**Write 4 in the same slot:** its 95 moves touch none of the provinces or states of this redraw (checked against `k190_E_all.json`). It changes no map raster.
- **Order:** write 4 first (about 40 min: three calls of 11 to 13 min, people 1.5, adopt 1.5, records 40 s), then K197 built on top, then one Linux start for both.
- **Together:** about 70 to 75 min with one snapshot.

## 5. Open points

- The gate is kept at its pair. Freed from it, the crest search would move the gate 50 px west onto the ridge's crest, at the same latitude, which reads more naturally as a pass. That is the lead's or the owner's call.
- The rest of the worst twenty is planned on paper in `worst20_plan.md`, for the same write.
- A run in the game is the only real proof of the warped normals, colour map and rivers. Offline, the rivers pass the 4-connection, width and marker checks, and the normals are turned by the warp's local rotation.

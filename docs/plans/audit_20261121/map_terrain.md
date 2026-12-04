# Audit of 21 November 2026: the map and its terrain

Phase 1 of the owner's brief (`docs/specs/owner_brief_20261121.md`, sections 2, 3 and 13).
This report is factual: it measures the map as the files stand on branch `zin/integration-r3` (map files last written by commit `565f84afe`, the K212 Long Ice write, and the integration apply `8781ec09c`).
Proposals are left to the lead; each finding ends with at most one line naming the fix direction.

## Method and sources

- Files read: `map/heightmap.bmp`, `terrain.bmp`, `provinces.bmp`, `definition.csv`, `rivers.bmp`, `map/strategicregions/*.txt`, `map/terrain/*.dds`, `history/states/*.txt`, `gfx/posteffect_volumes.txt`, `gfx/FX/*.fxh`, `common/terrain/00_terrain.txt`, `tools/content/data/world/roster.json`, the generator request `docs/generation/request.json` and the K212 builder `docs/plans/zin-map/k212/wa_build.py`.
- Calibration: the same measures run on the installed base game's `map/` (5632 × 2048).
- Sea level: the local wiki (`hoi4_wiki/map_modding.md`, Height map section) puts water at 9.5 on a 0–25.5 scale, so height value 95 of 255 is the shore; ZIN follows it (215 land pixels lie below 95, 12 water pixels above).
- Slope is the gradient of the heightmap after a Gaussian blur of σ 2 px, in height units per pixel; curvature uses the Hessian of a σ 4 px blur (ridge: smallest eigenvalue below −0.08; valley: largest above +0.08).
- "Region" means the roster region of the realm that owns the land (`roster.json` `region`); the roster labels Umbravel's region `zols_mistake` as "Dead Lands", so it is written "Umbravel" here.
- Helper scripts and cached arrays: `C:\Users\klimp\AppData\Local\Temp\claude\6d30a855a50fb574\1208b0d9-4a75-43c3-8907-74505c20f36a\scratchpad\audit_map\` (`load.py`, `derive.py`, `plateau2.py`, `sec1b.py`, `sec2.py`, `sec3.py`, `sec3b.py`, `sec4.py`, `sec5.py`, `sec6a.py` to `sec6d.py`, `sec7.py`, `r_*.py`); the interrupted run's `load.py`, `derive.py`, `mountains.py` and `vanilla.py` were checked line by line and reused, and the arrays were rebuilt from the current files.
- Pictures are hillshades (light from the north-west, heights exaggerated three times), sea in grey-blue, coast in dark blue, realm borders in dark red, region borders in yellow.
- Not verified: anything about how the engine draws these files; see "What the files cannot tell".

## Summary of the main numbers

| Measure | ZIN | Base game | Ratio |
| --- | --- | --- | --- |
| Land above height 150 | 30.1% of land | 5.7% | 5.3× |
| Flat high tables (height 150+, relief in a 31 px window under 20) | 343,269 px, 6.3% of land | 26,342 px, 0.65% | 9.7× |
| Largest single table | 209,654 px (Umbravel) | 20,817 px (the Tibetan plateau) | 10× |
| Mountain-typed land that is a flat table | 25.8% | 1.1% | 23× |
| Wall faces (slope over 6 with flat ground on both sides 9 px away and a drop of 30+) | 2,292 px per million land px | 81 | 28× |
| Land slope, 99th percentile | 9.4 | 5.1 | 1.8× |
| Shore with a height jump of 30+ within 4 px | 33.1% | 4.4% | 7.6× |
| Land provinces spanning 60+ height units (p95 − p5) | 10.3% | 0.9% | 11× |
| Land provinces 3 px wide or less | 1,175 | 46 | 26× |
| Annual mean temperature, southernmost 160 rows of land | −10.5 °C | | |

## 1. Mountains

Pictures: `map_pictures/01_overview_hillshade_realms.jpg`, `02_mountains_tables_walls.jpg` (tables red, wall faces magenta, numbers = the list below), `03_umbravel_plateau.jpg`, `04_liotus_table_east_lands_se.jpg`, `05_vanilla_range_same_scale.jpg` (base game's densest high mountains, the Tibetan plateau, same pixel scale), `06_vanilla_europe_range_same_scale.jpg`, `07_zin_cold_lands_ranges.jpg`.

### Heights overall

- ZIN land heights: median 115, 90th percentile 222, 95th 233, maximum 252; base game: median 107, 90th 138, 95th 153.
- The land height histogram has a spike at 229–239: 438,037 px, 8.0% of all land, sit in those eleven values; the base game has no such ceiling.
- The spike is the shared top of Umbravel's table, the Liotus table and the edge band (section 7).
- Mountain-typed land: median height 201 (base game 129); hills-typed: 134 (base game 115).

### Flat high surfaces

Method: a pixel is a "table" pixel when it is land, height 150 or more, and the height range in the 31 × 31 window around it is under 20; tables are 8-connected areas of such pixels.
For the list below the height floor is 140 and areas from 150 px count.

- ZIN has 28 such areas of 150+ px totalling 341,709 px (6.3% of land); the base game has two of 500+ px.
- Two areas make up 94% of the total: Umbravel's (209,654 px) and Liotus's (113,105 px).

The 20 largest:

| # | Centre (x, y) | Area px | Height p5–p95 | Relief med | Realms | Region | States |
|---|---|---|---|---|---|---|---|
| 1 | 4020, 201 | 209,654 | 229–239 | 12 | ZOL Umbravel 100% | Umbravel (zols_mistake) | 11 |
| 2 | 4785, 2447 | 113,105 | 230–237 | 9 | LIO Liotus 88%; STA Stabilo 7%; ERG Ergos 2% | East Lands | 29 |
| 3 | 4303, 1939 | 6,334 | 190–207 | 17 | NRS Noris 78%; MOS Mostok 22% | East Lands | 8 |
| 4 | 4891, 1304 | 1,587 | 175–191 | 17 | ESI Esiurth 100% | East Lands | 2 |
| 5 | 4977, 1342 | 991 | 182–192 | 15 | ESI Esiurth 100% | East Lands | 1 |
| 6 | 3093, 1012 | 975 | 175–192 | 17 | NLK Neelkarun 57%; REN R'en 31%; LER Lerendor 12% | North Lands | 4 |
| 7 | 4627, 2154 | 798 | 231–237 | 10 | STA Stabilo 100% | East Lands | 2 |
| 8 | 4960, 2026 | 790 | 194–206 | 18 | PLO Plutondo 78%; STA Stabilo 22% | East Lands | 2 |
| 9 | 4237, 1839 | 705 | 204–212 | 17 | YLK Yaalkhoor 99% | South Lands | 3 |
| 10 | 3602, 28 | 668 | 140–142 | 7 | ZOL Umbravel 100% | Umbravel (zols_mistake) | 1 |
| 11 | 5108, 2419 | 578 | 212–229 | 17 | LIO Liotus 100% | East Lands | 4 |
| 12 | 4247, 2374 | 570 | 179–192 | 19 | STA Stabilo 86%; PON Pornivior 14% | East Lands | 2 |
| 13 | 4392, 2304 | 475 | 200–214 | 18 | STA Stabilo 100% | East Lands | 2 |
| 14 | 4144, 2168 | 474 | 180–189 | 17 | AZA Azano 100% | East Lands | 1 |
| 15 | 4264, 2011 | 394 | 183–193 | 17 | NRS Noris 100% | East Lands | 2 |
| 16 | 4469, 2302 | 386 | 171–180 | 18 | STA Stabilo 97% | East Lands | 4 |
| 17 | 2865, 1253 | 363 | 177–187 | 17 | SEL Selen 100% | Middle Lands | 4 |
| 18 | 3271, 1379 | 362 | 187–199 | 17 | KUN Kunhrim 100% | Middle Lands | 3 |
| 19 | 718, 224 | 361 | 198–205 | 17 | POT Portogalor 100% | Cold Lands | 1 |
| 20 | 4550, 2281 | 290 | 179–189 | 16 | STA Stabilo 100% | East Lands | 1 |

### Umbravel's plateau

- Umbravel (tag ZOL, roster region `zols_mistake`) owns 622,745 px of land in x 2992–4744, y 0–964: the whole black north and its isles.
- Its heights by percentile: 5th 124, 25th 134, 50th 224, 75th 234, 95th 238.
- Its land is two flat levels: a hills-typed shelf at 124–140 round the coast (280,690 px) and a mountain-typed table at 225–246 (337,515 px), joined by one continuous scarp.
- The table is a near-rectangle about 1,280 px wide and 290 px deep (x 3356–4632, y 86–379) with a ruler-straight northern edge; 33.7% of Umbravel's land is table by the measure above, and the median 31 px relief on the table is 12 (base game mountain land: 45).
- The north–south profile at x 4020 (picture 03) rises from 140 to 230 in about 12 px, stays between 228 and 240 for some 300 px, and drops back to 140 in about 15 px; the shelf then drops to the sea in a second cliff.
- Umbravel holds the highest density of wall faces on the map: 12,178 per million land px, 150 times the base game's average; its longest walls run 205 px (x 3248–3298, y 2–207) and 147 px (x 3615–3761, y 391–412).
- The table's surface carries only fine noise (ridge share 31%, valley share 10% against the base game's mountain 58% and 43%), so it reads as a textured slab, not as peaks and valleys.
- 40 of Umbravel's 139 mountain provinces and 172 of its hills provinces are flat by the section 2 test; its twelve worst flat mountain provinces (785, 912, 550, 647, 472, 947, 957, 929, 770, 1016, 901, 725) are each 3,500–4,500 px with a height range of 9–13.
- The base game's own Tibetan plateau is also a high table (picture 05), but it is a tenth of the size, its rim is ragged, and its surface carries valleys; Umbravel's is rectangular and level.
- One line: rebuild Umbravel's relief as broken mountain country with its own drainage, without a level top or a straight rim.

### The Liotus table (East Lands, south-east corner)

- A second table of 113,105 px at heights 230–237 fills the south-east corner (x 4409–5076, y 2252–2560), 88% Liotus, the rest Stabilo and Ergos; 29 states lie on it, and its median relief is 9 (picture 04).
- The east–west profile at y 2420 runs level at about 233 for some 650 px.
- One line: same rebuild as Umbravel, and the far south's climate (section 5) decides whether this is mountain at all.

### Wall-like scarps

Method: a wall pixel has slope over 6, ground with slope under 0.5 at 9 px on both sides along the gradient, and a height difference of 30 or more between those two points.

| Region | Wall px per million land px |
| --- | --- |
| Umbravel | 12,178 |
| Dark Lands | 9,765 |
| Ember Lands | 4,800 |
| North Lands | 2,753 |
| Lands of the Sun | 1,676 |
| Middle Lands | 1,379 |
| Triton's Islands | 1,251 |
| South Lands | 1,071 |
| Magical Lands | 874 |
| West Lands | 837 |
| East Lands | 639 |
| Cold Lands | 487 |
| Islands of the South | 317 |
| Base game, whole map | 81 |

- Outside Umbravel the longest walls are in the Cold Lands (Vindael: x 319–422, y 973–993, 103 px; x 338–411, y 1122–1145) and the far south (Shindor, x 3202–3230, y 2435–2527).
- Most of the remaining "wall" length is coastal (section 3) or belongs to the edge band (section 7).

### Do mountains have peaks, ridges and valleys?

| Mountain-typed land | ZIN | Base game |
| --- | --- | --- |
| Flat share (slope under 0.25) | 11.2% | 3.3% |
| Steep share (slope over 4) | 13.4% | 9.3% |
| Ridge share | 50.0% | 57.8% |
| Valley share | 23.4% | 43.2% |
| Median slope | 0.99 | 1.50 |
| Median 31 px relief | 57 | 45 |
| 10th percentile of 31 px relief | 10 | 23 |

- ZIN's ranges are steeper at the flanks and flatter on top and between: fewer valleys, more flat ground, and a long tail of near-zero relief (the tables).
- Outside the two tables, the ranges (picture 07, Cold Lands) are single smooth humps: the profile at x 1350 shows isolated ridges rising from a flat plain at about 108 to 170–220 with smooth, unbroken flanks and no side valleys; the plain between them is level to within a few units.
- In the base game at the same scale (picture 06) relief is spread over the whole land in many small ridges and valleys, and plains are rarely level.
- The mountain areas with most relief inside them are Herrodon's (Magical Lands, 28,839 px, median 31 px relief 96), Burnikit's in the Dark Lands (100), Mohelin's in the Ember Lands (83) and the Cold Lands ranges (61–87); the least are the two tables (13 and 10).
- Flank width (distance from the 200 contour down to the nearest ground under 130): median 20 px in ZIN, 25 px in the base game; the flanks are only a little steeper, but ZIN has 15 times as much rim (42,386 px against 2,888).
- One line: give the ranges branching ridges, side valleys and foothills, and break up the level plains between them.

## 2. Terrain type against relief

Picture: `08_terrain_vs_relief_mismatch.jpg` (red: flat mountain provinces; blue: steep lowland provinces; orange: flat hills provinces).

Method: per land province, the mean slope and the height range (95th minus 5th percentile of its pixels).
"Flat" = mean slope under 0.6 and range under 15 (below the base game's 10th percentile for mountain provinces: slope 1.03, range 19).
"Steep" = mean slope over 2.0 or range over 45 (well above the base game's 90th percentile for plains provinces: slope 1.58, range 22).

| Type (definition.csv) | Provinces | Median mean slope | Median range | Flat | Steep |
| --- | --- | --- | --- | --- | --- |
| mountain | 2,138 | 2.92 | 42 | 174 | 1,460 |
| hills | 1,067 | 1.59 | 18 | 306 | 453 |
| plains | 5,481 | 1.06 | 7 | 2,206 | 1,724 |
| forest | 2,112 | 0.24 | 3 | 1,279 | 384 |
| desert | 735 | 0.30 | 5 | 450 | 128 |
| marsh | 297 | 1.18 | 5 | 70 | 83 |
| urban | 309 | 1.76 | 24 | 89 | 149 |

- 174 mountain provinces are flat (8.1%): 122 in the East Lands (the Liotus table), 40 in Umbravel, the rest single cases.
- 306 hills provinces are flat, 172 of them Umbravel's coastal shelf.
- 2,319 plains, forest, desert and marsh provinces are steep (26.9% of them); the base game's plains median mean slope is 0.51 against ZIN's 1.06.
- Many steep lowland provinces are small shore provinces whose steepness is the coast cliff of section 3; the split between coastal and inland cases was not measured (not verified).
- The worst are tiny plains provinces on cliff coasts in the Ember Lands (12228, 12169, 12227, 13770, 12105: mean slope 12–15) and a 546 px marsh province in the Lands of the Sun (13695, range 126).
- `definition.csv` and the majority class drawn in `terrain.bmp` disagree in 193 land provinces, nearly all involving urban (urban against plains 82, against mountain 49).
- Urban provinces sit high and steep: median height 146 and mean slope 1.76 (base game urban: 101 and 0.83).
- One line: derive mountain and hills from the relief after it is rebuilt, and keep cities off the scarps.

## 3. Coasts

Pictures: `09_coast_cliffs_stairs_ruled.jpg` (red: cliff shore; orange: stair windows, almost none; cyan: ruled straight pieces), `10_middle_lands_west_coast.jpg` (magenta: outlines of mountain-typed provinces), `11_dark_lands_coast_cliffs_x3.jpg`.

### Cliffs

Method: for each land pixel touching sea (8-neighbourhood), the highest land within 4 px (9 × 9 window) minus 95.

| Jump threshold | ZIN shore share | Base game |
| --- | --- | --- |
| 20+ | 43.8% | 12.5% |
| 30+ | 33.1% | 4.4% |
| 40+ | 23.6% | 1.3% |
| 60+ | 15.0% | 0.15% |

The earlier figure of 15.5% matches this measure at a threshold of 60, which suggests that run used a higher threshold; its method was not recorded.

| Region | Shore px | Share with jump 30+ |
| --- | --- | --- |
| Dark Lands | 3,870 | 68.3% |
| Umbravel | 7,690 | 67.0% |
| Ember Lands | 4,336 | 58.8% |
| Middle Lands | 3,045 | 55.6% |
| Magical Lands | 2,830 | 45.0% |
| Lands of the Sun | 5,170 | 28.5% |
| West Lands | 7,470 | 27.2% |
| North Lands | 3,427 | 25.9% |
| East Lands | 5,949 | 25.8% |
| South Lands | 1,169 | 25.8% |
| Triton's Islands | 4,900 | 17.3% |
| Cold Lands | 13,954 | 10.2% |
| Islands of the South | 3,647 | 3.8% |

The longest cliff runs (cliff shore pixels joined within 3 px):

- x 2384–2633, y 1031–1315: 1,100 shore px, median jump 81, Dark Lands, Dark Gate (DRK).
- x 3363–3657, y 862–1068: 1,064 shore px, median jump 91, Magical Lands, Herrodon (HRR).
- x 3244–3604, y 0–405: 880 shore px, median jump 39, Umbravel.
- x 3373–3671, y 702–820: 866 shore px, median jump 38, Umbravel.
- x 2737–2945, y 1175–1596: 826 shore px, median jump 81, Middle Lands, Aenor (AEN).
- x 4472–4745, y 0–361: 774 shore px, median jump 39, Umbravel.
- x 2615–2799, y 1155–1312: 519 shore px, median jump 51, Dark Lands, Dun (DUN).
- x 3827–4170, y 433–489: 495 shore px, median jump 40, Umbravel.
- x 2497–2628, y 1147–1218: 495 shore px, median jump 90, Dark Lands, Goldoroth (GOL).
- x 2844–3002, y 2409–2470: 479 shore px, median jump 81, Ember Lands, Khrazael (KHR).

The Dark Lands islands (picture 11) rise from the sea to 185–225 within 3–5 px and then slope down across the island as tilted slabs, with no beach or foreshore.

### Stair steps and ruled straight shores

Method for stair steps: a "blocky corner" is a corner of the land–sea pixel boundary where both the horizontal and the vertical run meeting there are 2 px or longer; a stair window is an 11 × 11 window with at least three blocky corners and at least 80% of its corners blocky.

| Coast line measure | ZIN | Base game |
| --- | --- | --- |
| Blocky corners among all corners | 3.2% | 8.9% |
| Shore in stair windows | 0.02% | 0.5% |
| One-pixel teeth per 1,000 boundary edges | 6.2 | 54.9 |
| Boundary edges in axis-aligned runs of 20+ px | 1.9% | 0.07% |
| Ruled pieces of 40+ px (Douglas–Peucker, 1 px tolerance) | 18 pieces, 857 px | 3 pieces, 139 px |

- By these measures ZIN's shores are not stair-stepped at the pixel scale; they are smoother than the base game's; the earlier figure of 23.6% stair steps could not be reproduced and its method was not recorded.
- What they do have is ruled straight pieces: 26 times the base game's share of long axis-aligned runs, and 18 ruled pieces of 40 px or more.
- The longest ruled shore pieces: x 5068–5072, y 1514–1586 (72 px, the east edge band); x 4170–4214, y 1239–1283 (62 px, diagonal, East Lands); x 73–133 at y 288 (60 px, Cold Lands); x 1254–1263, y 73–123 (51 px); x 4429–4507, y 887–939 (two pieces of 48 and 46 px, East Lands); x 427, y 1534–1581 (47 px); x 1772–1818 at y 303 (46 px); x 2734–2779 at y 720 (45 px, Lerendor's coast).
- The jagged look the owner describes in K211 may come from the cliffs and terrain textures at close zoom rather than from the outline; that is a matter for a look in the game (not verified).

### The west coast of the Middle Lands

Method: on the Middle Lands' mainland (largest land piece owned by Middle Lands realms), for each row the westernmost pixel with open sea within 6 px to its west; the band is the first 40 px of land east of it (765 rows, y 1001–1885).

- Terrain in the band: mountain 14,360 px (50.5%), plains 7,776, forest 3,562, desert 1,291, urban 1,200, hills 264.
- Of the 204 provinces touching the band, 53 are mountain.
- 39% of the band is above height 150; median height 132; median slope 1.6.
- 69.8% of the west shore has a jump of 30+ within 4 px.
- Picture 10 shows the form: a continuous coastal ridge about 180 high runs along the shore from Selen to Aenor, with a ring-shaped ridge round a basin near x 2860, y 1500; inland of the ridge the land is level at about 105.
- The owners along the band: Aenor 6,140 px, Selen 5,031, Noloreh 2,540, Bloody Forest 2,245, Ukhazorr 2,207, Freshon 2,014, Noleksun 1,393, Modhi Rodirik 1,331.
- This breaks the owner's rule that the west coast is not mountainous.
- One line: lower the coastal rim to plain and low hills, and move the mountain types inland where the relief belongs.

## 4. The Long Ice

Picture: `12_long_ice.jpg` (blue lines: rivers; profiles A–E cut north to south through each lake).

Built by commit `565f84afe` (K212 write A) with `docs/plans/zin-map/k212/wa_build.py`: water width 11 with a wave of 3, bed height 88, bank slope 1.5 per px over 60 px, necks of 6 px at the crossings, water only east of x 775, a 4 px land gap at the mouth, and lake pixels given the ocean's terrain index.

- The Long Ice is five lake provinces (2736, 2759, 2760, 2778, 2794) between x 798 and x 1380, 5,614 px of water in all.
- Lake by lake from the west: x 798–899 (1,617 px, widest 22 px, median column width 16); x 995–1033 (500 px, 15); x 1041–1127 (1,064 px, 13); x 1158–1190 (283 px, 8); x 1198–1380 (2,150 px, 12).
- Land between them: 96 px, 8 px, 31 px and 8 px; the 96 px gap between the first two lakes is dry land with the river line running through it.
- West of x 798 the Long Ice is still an ordinary river line (1,214 river pixels in the box west of the first lake).
- The east end stops 4 px short of the central sea (`MOUTH_GAP`), so the water does not reach the sea.
- The lake ends are cut square (vertical ends at x 1127, 1158 and 1190 are visible in picture 12).
- Banks: the highest land within 10 px of the water stands a median 21 above sea level (90th percentile 33); 15.5% of the shore has a rise of 30 or more, none 60 or more; the north bank is steeper (median 23) than the south (17).
- The easternmost and longest lake lies in a trough between two ridges of 165 and 175 (profile E), so it reads as water in a gorge; the middle lakes lie under the dark south-facing flank of the Cold Lands range (profile B: a ridge of 215 about 40 px north of the water).
- A separate river line runs beside the first lake along its north shore.
- At 6–22 px the water is two to four times the width of the base game's thickest river lines but far below a broad river at the strategic zoom (not verified in game).
- One line: one continuous water body from the source to the sea with widths that grow downstream, and the ridges set back from its banks.

## 5. Climate

Pictures: `13_climate_annual_mean_temperature.jpg` (land coloured by the strategic region's annual mean temperature, blue cold to red hot, numbers in °C; white: permanent snow terrain).

Method: annual mean = mean of the twelve monthly midpoints of `temperature` in each strategic region's `weather`; cold months = months with a midpoint below 0; snow = mean monthly `snow` chance; permanent snow = terrain indices 16 and 19 (`perm_snow = yes` in `common/terrain/00_terrain.txt`).

### By latitude (rows of 160 px, land only)

| Rows | Land px | Mean °C | Lowest region mean | Highest region mean | Cold months | Snow chance | Permanent snow |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0–160 | 445,857 | −9.3 | −15.0 | −1.5 | 8.0 | 0.35 | 12.1% |
| 160–320 | 487,593 | −6.7 | −10.8 | 0.0 | 7.6 | 0.32 | 1.3% |
| 320–480 | 408,464 | −2.9 | −10.8 | 6.0 | 6.5 | 0.28 | 1.5% |
| 480–640 | 274,643 | −0.5 | −2.3 | 8.0 | 5.8 | 0.25 | 0.5% |
| 640–800 | 240,076 | 2.9 | −1.5 | 14.0 | 4.5 | 0.19 | 0 |
| 800–960 | 230,325 | 9.3 | −1.5 | 21.5 | 2.4 | 0.11 | 0 |
| 960–1120 | 309,076 | 14.3 | −1.5 | 29.3 | 2.0 | 0.09 | 0 |
| 1120–1280 | 394,920 | 21.7 | −1.5 | 29.8 | 1.1 | 0.05 | 0 |
| 1280–1440 | 437,022 | 23.2 | −1.5 | 29.8 | 0.7 | 0.03 | 0 |
| 1440–1600 | 403,676 | 19.4 | −1.5 | 28.2 | 0.5 | 0.02 | 0 |
| 1600–1760 | 328,123 | 16.2 | −1.5 | 22.5 | 0.3 | 0.01 | 0.1% |
| 1760–1920 | 259,404 | 9.4 | 3.2 | 20.3 | 2.7 | 0.08 | 0 |
| 1920–2080 | 272,236 | 4.9 | −3.3 | 12.5 | 4.8 | 0.17 | 0.4% |
| 2080–2240 | 289,813 | 0.4 | −11.0 | 7.7 | 5.9 | 0.24 | 2.1% |
| 2240–2400 | 315,846 | −7.5 | −12.0 | 7.0 | 7.3 | 0.33 | 2.0% |
| 2400–2560 | 351,742 | −10.5 | −15.0 | −5.0 | 8.0 | 0.36 | 1.8% |

- The climate is an Earth-like equator: across all 844 strategic regions the annual mean fits 26.1 − 0.0314 × |y − 1320| (correlation −0.89), symmetric about row 1320, just below the map's middle row of 1280.
- The southernmost rows are as cold as the northernmost (−10.5 against −9.3 °C) and have the same snow chance (0.36 against 0.35); permanent snow lies along the south edge too (its lowest 1% of rows reach y 2537).
- This breaks the owner's rule that the south grows warmer all the way.

### By region (land owned by the region's realms)

| Region | Mean °C | North third | South third | Cold months | Snow | Permanent snow | Coldest month min | Breaks the rule? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Umbravel | −5.9 | −9.7 | −0.5 | 7.3 | 0.31 | 0 | −46 | no (north) |
| Cold Lands | −2.2 | −7.6 | 2.9 | 6.1 | 0.27 | 4.9% | −46 | no |
| North Lands | 10.6 | 2.7 | 18.3 | 2.1 | 0.10 | 0 | −27 | no |
| Dark Lands | 25.5 | 22.8 | 27.8 | 0 | 0 | 0.1% | 4 | warmest region of the map though north of the Middle Lands |
| West Lands | 15.7 | 1.2 | 23.0 | 2.1 | 0.09 | 0 | −27 | north third near freezing; a −2 region borders a +26 region across one line |
| Magical Lands | 22.4 | 24.9 | 16.7 | 0.2 | 0 | 0 | −27 | cooler in the south than the north |
| Middle Lands | 23.6 | 27.1 | 18.0 | 0 | 0 | 0 | −14 | cooler in the south than the north |
| Triton's Islands | 21.5 | 25.7 | 16.9 | 0 | 0 | 0 | −29 | cooler in the south |
| East Lands | 6.6 | 15.9 | −5.1 | 3.8 | 0.16 | 1.3% | −46 | yes: cold south, permanent snow in the south |
| Ember Lands | 1.8 | 8.2 | −5.1 | 5.1 | 0.21 | 0 | −41 | yes: cold south (the Nether) |
| Islands of the South | 0.4 | 5.9 | −5.7 | 5.9 | 0.24 | 0 | −36 | yes |
| South Lands | −5.5 | 2.9 | −10.1 | 7.1 | 0.30 | 0 | −46 | yes: a desert with seven cold months |
| Lands of the Sun | −8.1 | 0.4 | −13.5 | 7.1 | 0.33 | 0 | −46 | yes: the coldest region after Umbravel |

- The Far Southern Lands (the South Lands, the Lands of the Sun, the Islands of the South) are all cold: the owner says they must not be.
- The East Lands by rows of 320: y 640–960 18.2 °C, 960–1280 14.9, 1280–1600 16.1, 1600–1920 12.2, 1920–2240 3.5, 2240–2560 −8.6; the north is mild, as the owner wants, but the south is cold, with 19,902 px of permanent snow (picture 13).
- In the north of the East Lands two strategic regions near x 4400, y 1250 and x 4940, y 1450 have annual means of about −2 °C (read from picture 13; not tabulated), colder than everything round them.
- Nothing in the map files ties cold to Zol; the cold north is Umbravel's own latitude.
- Strategic regions are blocky: 16.6% of their land borders lie in axis-aligned runs of 15+ px (base game 6.7%), so weather and snow change along straight lines (visible in picture 13).
- One line: re-author every land region's weather from a monotonic north-to-south ramp with local adjustment for height and sea, and redraw the strategic regions along the land.

## 6. Provinces and borders

Pictures: `16_realm_borders_straight_top30.jpg` (cyan: ruled pieces of the 30 worst realm borders, numbered as in the table), `17_neck_gunwyn_borders.jpg` (the Cold Lands–West Lands neck), `18_provinces_spanning_scarps_and_thin.jpg` (red: land provinces spanning 60+ height units; magenta: provinces 3 px wide or less).

### Province shapes

Width = largest inscribed square side (twice the deepest interior distance plus one).

| Measure | ZIN land | Base land | ZIN sea | Base sea |
| --- | --- | --- | --- | --- |
| Count | 12,139 | 10,154 | 3,407 | 3,133 |
| Area p1 / p10 / p50 / p90 / p99 (px) | 21 / 37 / 193 / 1,169 / 3,855 | 51 / 77 / 160 / 846 / 3,656 | 247 / 805 / 1,579 / 5,071 / 8,095 | 488 / 1,436 / 2,330 / 3,340 / 4,669 |
| Under 30 px | 731 | 16 | 4 | 0 |
| Over five times the median | 1,520 | 1,121 | 44 | 1 |
| Width 3 px or less | 1,175 | 46 | 7 | 0 |
| Width 5 px or less | 2,403 | 300 | 17 | 0 |
| Bounding box over 1/8 of the map | 0 | 0 | 0 | 0 |

- Land provinces are far more uneven than the base game's: 46 times as many under 30 px and 26 times as many 3 px wide or less, with more very large ones too.
- 10.3% of land provinces span 60+ height units and 2.9% span 90+ (base game 0.9% and 0.1%); 21.7% span 40+ (base 4.8%): provinces straddle the scarps instead of ending at them (picture 18).
- 9.2% of land provinces have under 60% of their pixels in one drawn terrain class (base game 5.5%).

### Do borders follow ridges and rivers?

Method: ridge crest lines are the skeleton of land pixels at height 130+ with Hessian ridge curvature, keeping lines of 30+ px; a line pixel "lies on a border" when it is within 2 px of a border between two different labels on land; the baseline is the share of all land within 2 px of such a border.

| Border level | Crest px on a border | Baseline (land at height 130+) | Ratio | River px on a border |
| --- | --- | --- | --- | --- |
| ZIN provinces | 32.9% | 36.0% | 0.91 | 92.2% |
| ZIN states | 16.0% | 17.7% | 0.90 | 66.6% |
| ZIN realms | 7.8% | 7.2% | 1.08 | 19.9% |
| Base game provinces | 41.7% | 41.3% | 1.01 | 98.6% |

- Province, state and realm borders lie on ridge crests no more often than chance; the base game is also at chance by this measure, so it does not single ZIN out, and a better crest test would be needed (not verified further).
- Rivers mostly run on province borders (92%, base game 99%); 80% of river length runs inside realms rather than between them.
- The section 6 province-range figures are the clearer sign that province borders ignore the land.

### Straight and stair-stepped borders

Method: the stair-window measure of section 3 applied to land borders between different labels; axis-aligned runs of 15 and 40 px; ruled pieces by Douglas–Peucker (1 px tolerance).

| Border level | Blocky corners | Stair windows | Edges in axis runs 15+ | Edges in axis runs 40+ |
| --- | --- | --- | --- | --- |
| ZIN provinces | 3.7% | 0.01% | 6.8% | 1.9% |
| Base game provinces | 7.3% | 0.02% | 2.5% | 1.45% |
| ZIN states | 3.6% | 0.01% | 8.0% | 3.7% |
| ZIN realms | 4.0% | 0.01% | 3.6% | 0.58% |
| ZIN strategic regions | | | 16.6% | 9.9% |
| Base game strategic regions | | | 6.7% | 4.4% |

- No border level has pixel stair steps by this measure; what remains are straight runs, most of them axis-aligned.
- Realm borders: 573 realm pairs share 83,550 boundary edges; 103 pairs have ruled pieces of 25+ px, 3,211 px in all.
- Kingson (K197) now follows the Great Wall's ridge on its east side; its west side still has a near-straight north–south run of roughly 60–100 px near x 3200, y 1470–1570 (read from a crop, not measured or pictured).

The 30 worst realm borders, scored by ruled length plus edges in axis-aligned runs of 12+ px:

| # | Realm A | Realm B | Regions | Border edges | Ruled px (25+ px pieces) | Edges in axis runs of 12+ px | Longest ruled piece (x1,y1 to x2,y2, length) |
|---|---|---|---|---|---|---|---|
| 1 | Ulw-Moruk (ULW) | Worlond (WRL) | West Lands / Cold Lands | 264 | 82 | 125 | 1157,964 to 1225,964, 68 px |
| 2 | Olen (OLE) | Wahatud (WAH) | Ember Lands / South Lands | 553 | 0 | 153 | none (axis runs only) |
| 3 | Coldor (CLD) | Glimkit (GLI) | Cold Lands / Cold Lands | 379 | 56 | 81 | 551,578 to 578,594, 31 px |
| 4 | Esiurth (ESI) | Fineger (FNG) | East Lands / Triton's Islands | 180 | 45 | 91 | 20,1298 to 18,1349, 51 px |
| 5 | Liotus (LIO) | Plutondo (PLO) | East Lands / East Lands | 697 | 72 | 58 | 5086,2257 to 5062,2234, 33 px |
| 6 | Portogalor (POT) | Vorheul (VRH) | Cold Lands / Cold Lands | 337 | 49 | 76 | 602,37 to 601,4, 34 px |
| 7 | Tinton (TIN) | Xison (XIS) | Cold Lands / Cold Lands | 80 | 48 | 67 | 269,548 to 332,548, 63 px |
| 8 | Miaed (MIE) | Stabilo (STA) | South Lands / East Lands | 417 | 51 | 63 | 4156,2555 to 4106,2556, 51 px |
| 9 | Naamis (NAA) | Woqood (WOQ) | East Lands / East Lands | 1662 | 26 | 85 | 4448,1252 to 4426,1264, 26 px |
| 10 | Nivaros (NIV) | Vorheul (VRH) | Cold Lands / Cold Lands | 621 | 74 | 37 | 400,21 to 414,60, 41 px |
| 11 | Fearno (FEA) | Ghaahu (GHH) | Cold Lands / Cold Lands | 569 | 53 | 54 | 1364,410 to 1338,400, 29 px |
| 12 | Horidor (HOR) | Poloto (PLT) | Cold Lands / Cold Lands | 503 | 99 | 0 | 1395,660 to 1357,678, 42 px |
| 13 | Darkhere (DAE) | Korrazek (KRR) | Magical Lands / Middle Lands | 158 | 33 | 65 | 3346,1722 to 3382,1722, 36 px |
| 14 | Coldor (CLD) | Yeti Lands (YEI) | Cold Lands / Cold Lands | 450 | 57 | 40 | 751,520 to 720,520, 31 px |
| 15 | Lambin (LAB) | Saopon (SAO) | West Lands / West Lands | 57 | 48 | 46 | 1066,1234 to 1116,1232, 50 px |
| 16 | Liotus (LIO) | Stabilo (STA) | East Lands / East Lands | 353 | 46 | 47 | 4508,2451 to 4508,2405, 46 px |
| 17 | Pazoma (PAZ) | Perlona (PRL) | Middle Lands / Middle Lands | 51 | 47 | 45 | 3208,1690 to 3208,1641, 49 px |
| 18 | Corogon (CRG) | Morwelc (MRW) | West Lands / West Lands | 317 | 55 | 33 | 1223,1420 to 1256,1438, 37 px |
| 19 | Bordon (BOR) | Dreson (DRE) | Dark Lands / Dark Lands | 97 | 42 | 43 | 2445,1092 to 2403,1092, 42 px |
| 20 | Erco (ERC) | Stabilo (STA) | East Lands / East Lands | 304 | 42 | 43 | 4659,2168 to 4701,2168, 42 px |
| 21 | Ghaahu (GHH) | Halgloch (HLG) | Cold Lands / Cold Lands | 244 | 44 | 38 | 1398,331 to 1380,306, 30 px |
| 22 | Portogalor (POT) | Pertolor (PRT) | Cold Lands / Cold Lands | 336 | 28 | 53 | 850,145 to 852,173, 28 px |
| 23 | Selbaaz (SEB) | Wahatud (WAH) | South Lands / South Lands | 581 | 50 | 29 | 3768,2120 to 3793,2092, 38 px |
| 24 | Blackton (BLK) | Noaldel (NLD) | Dark Lands / Dark Lands | 60 | 44 | 34 | 2732,1091 to 2732,1060, 31 px |
| 25 | Esiurth (ESI) | Ostoroth (OST) | East Lands / East Lands | 535 | 53 | 25 | 4830,1271 to 4854,1256, 28 px |
| 26 | Alerhia (ALR) | Noris (NRS) | East Lands / East Lands | 320 | 25 | 52 | 4118,1872 to 4116,1897, 25 px |
| 27 | Glimkit (GLI) | Holdon (HLD) | Cold Lands / Cold Lands | 603 | 14 | 63 | 630,704 to 658,704, 28 px |
| 28 | Noris (NRS) | Zaahduum (ZAA) | East Lands / South Lands | 612 | 17 | 58 | 4526,1702 to 4528,1668, 34 px |
| 29 | Plutondo (PLO) | Stabilo (STA) | East Lands / East Lands | 596 | 42 | 31 | 4873,2116 to 4844,2112, 29 px |
| 30 | Dondor (DND) | Skragdurg (SKR) | Dark Lands / Dark Lands | 34 | 39 | 34 | 2519,1092 to 2563,1092, 44 px |

- Many of the worst pieces run exactly along rows y 964, 548, 520, 704, 1092, 1722, 1784 and 1796 or columns x 3208, 4508, 2732: lines of a grid, not of the land.
- Esiurth–Fineger (4) runs along x 18–20, in the edge band (section 7): an East Lands realm meets a Triton's Islands realm there because both own pieces of the band.
- Picture 17 shows Ulw-Moruk–Worlond (1): two straight pieces along y 964 crossing level ground, which is also where the colour-grading seam of section 8 falls.
- One line: redraw the listed realm borders along rivers, ridges and the edges of forest and marsh, then cut provinces at the scarps.

## 7. Sea regions and the wrap edge

Picture: `14_sea_regions_and_provinces.jpg` (each sea strategic region one colour, sea provinces outlined in white), `15_wrap_edge_band.jpg` (the map rolled so the wrap line is in the middle, realms tinted; height profile across the wrap at y 1200).

### Sea provinces and sea regions

- 3,407 sea provinces; they are smaller in the middle and much larger at the top than the base game's (table in section 6): 44 exceed five times the median against one in the base game, and 7 are 3 px wide or less.
- 164 sea strategic regions, none mixed with land, none in several pieces.
- Their sizes range from 21 px to 256,530 px (median 34,666): the largest are 749 Northeastern Crown Sea (256,530 px, 45 provinces), 780 Eastern Crown Sea (210,931), 744 Northern The Blue Sea (206,601), 685 Northern Londolo (190,830), 795 Nesmael (186,784) and 820 Southern Sharp Seas (186,407).
- 13 regions are single sea provinces of under 100 px; 8 sea regions carry no name, only a number (698, 726, 746, 747, 757, 774, 796, 842; for example "Region 747", 21 px at x 3395, y 945).
- 18 regions fill less than a quarter of their bounding box (thin bands following coasts), among them 785 Bay of Kradlon (fill 0.08), 760 Bay of Arligon (0.12), 821 Northwestern Zavrekir (0.10) and 756 Southeastern Kusmeel II (50,174 px, fill 0.17); 6 have a length-to-width ratio over 4.
- Sea names are for the naming audit; the generated pattern ("Northern The Blue Sea", "Southeastern Kusmeel II") shows they were cut and named by compass from larger seas.
- One line: redraw the sea regions as whole seas, straits and gulfs, and merge the tiny single-province regions.

### The wrap edge (K217)

- Every one of the 2,560 rows is land at both side edges: a band of land 31–43 px wide (median 39–40) runs the full height of the map at the west edge and at the east edge, through open sea as well as land.
- The band is a ridge: across the wrap at y 1200 the height climbs from the sea to 230 at the edge and falls back on the other side within about 40 px (picture 15), a 230-high wall standing in the ocean along both edges; it accounts for part of the wall and ruled-shore counts above.
- Heights match across the wrap (median difference 0, 99th percentile 4), so the ground meets without a step.
- No province crosses the wrap (0 rows share a province), and 382 provinces touch the west edge.
- The band is owned: every edge row belongs to a realm, and 798 rows have different realms on the two sides of the wrap line; the owners on the west edge are Vindael, Kvittumm, Liotus, Stabilo, Ostoroth, Plutondo, Esiurth, Benan, Santon and the Triton's Islands realm Fineger; on the east edge Vindael, Kvittumm, Ostoroth, Stabilo, Liotus, Plutondo, Xison and Tinton.
- K217 asked that no realm's colour reach the edge and that the outermost provinces be unowned impassable land; in the files the band is realm land, so realm colours still meet at the wrap line (the K217 B write is recorded as not applied in commit `c8f0c1d4b`).
- The only unowned land on the map is 60 provinces (33,437 px) between x 2788 and 4839, not at the edges.
- The top and bottom rows hold 2,765 and 2,344 land pixels: the north and south edges are land too.
- Terrain at the edges: mountain and permanent-snow mountain indices on about half the rows, plains on the rest.
- One line: make the band unowned wasteland at a common low level that fades to the edge, instead of a 230-high owned ridge.

## 8. The night colour fault and the grading seam (static files only)

Pictures: `19_colour_grading_boxes_gunwyn.jpg` (red: the region colour-grading boxes of `gfx/posteffect_volumes.txt`; yellow: Gunwyn's extent); the game captures `docs/plans/zin-lead/captures/8781ec09c/d6.png` to `d17.png` (d12 shows the seam: a horizontal line through Gunwyn's north with sea-blue land south of it).

What the files show:

- `gfx/posteffect_volumes.txt` (generated by `tools/content/modules/posteffect_volumes.mjs`) defines 48 region boxes; every one is an axis-aligned rectangle with a fade distance of 75.
- Two box edges cross Gunwyn (realm land x 707–1159, y 806–1183): the Cold Lands box ends at map y 980 and the first West Lands box begins at map y 956 (box positions converted from world z with y = 2560 − z); the seam in d12 runs horizontally through the north of Gunwyn, consistent with one of these edges, but the exact row in the capture was not measured.
- The colour map (`map/terrain/colormap_rgb_cityemissivemask_a.dds`) has no step at rows 940–996 over Gunwyn (row means change by under 4 units), so the seam is not painted into the colour map.
- Every region value set inherits `default` or `default_night`, which themselves inherit `standard`: a two-step chain; in the base game every value set inherits `standard` directly (19 of 19). Whether the engine resolves a two-step chain is not verified.
- The region values change nothing yet (each is a bare `inherit`), so if the boxes cause the seam it would be through how the engine blends boxes against the three height volumes (`Base`, `Base Medium`, `Base Highest`, whose day LUTs are ZIN's `zin_c1_day/mid/far.tga`), not through different settings (not verified).
- All night value sets use the base game's `gfx/world/colorcorrection_farrange_night.tga`.
- `gfx/FX/standardfuncsgfx.fxh` overrides the base game's night: `NIGHT_OPACITY` 0.85 → 0.6, `NIGHT_DARKNESS` 0.5 → 0.7, `FEATHER_MIN/MAX` ±0.01 → ±0.25, `GMT_OFFSET` 2793 → 2560; the night shader (`NightifyColor`) mixes land toward grey × (0.2, 0.7, 1.2), a blue tint, and with a lighter night that tint stays bright instead of going dark. That would make night land look blue wherever it is night; which lands are in night depends on the hour and `GMT_OFFSET`, which would explain why the western lands (Cold Lands, West Lands) turn blue at the hour of the captures (12:00) rather than a region-specific cause (not verified).
- `gfx/FX/constants.fxh` changes only the border opacity (`GB_OPACITY_NEAR/FAR`).
- `colormap_water_0.dds` holds water colour under land (RGB about 60, 103, 140) as the base game does; its alpha is 255 everywhere in both; nothing found there points at the night fault.
- One line: test the night constants and the box edges one at a time in the Linux run; replace the rectangles with blended regions or drop them while they change nothing.

## 8a. The owner's remarks of 21 November on the Middle Lands and Kingson

Picture: `map_pictures/20_owner_remarks_middle_lands_kingson.jpg` (his three circles redrawn on the map as A, B and C, read from his marked copy of picture 01; Kingson outlined yellow, Kunhrim cyan, region borders orange; profile west to east at y 1480).

His words: "these mountains shouldn't be there. And the mountain range i have circled on the right should be more on the right and so that kingson would have also the outer mountain range, that is thinner. So right now kingson would be too huge if it were placed between the mountain ranges. And kingson sits high on platoo btw. But the main mountains left of kingson would be the wall of aenor. So kingson outer mountains would be smaller, like they currently are on the map."

The places, as read from his circles (positions are approximate, ±30 px):

- A, remove: the coastal ridges along the Middle Lands' north-west shore, from about x 2800, y 1330 north-east to about x 3170, y 1080 (Selen's and Aenor's coast; the Selen mountain area of section 1, about 8,500 px, heights up to about 195).
- B, remove: the ridges round the bay on the west coast, about x 2860–3140, y 1360–1730, including the ring-shaped ridge round a basin near x 2860, y 1500 (section 3).
- C, move east: the main north-east to south-west range west of Kingson, about x 3080–3450, y 1190–1760, which today carries Kunhrim's two states (roster: "The Great Wall range").

Kingson as it stands:

- Kingson (KIN, an Aenor subject, roster sub-region "The ringed vale", 3 states) holds 41,376 px between the crest of range C and the outer eastern ridge on the Middle Lands–Magical Lands border.
- Crest to crest the gap is about 220 px at y 1420 (C's crest near x 3220, the outer ridge near x 3440), and Kingson fills it: at y 1480 it runs from x 3200 to x 3424.
- Kingson's ground is low, not a plateau: its heights are 107 at the 5th percentile, 112 at the median and 147 at the 75th; 59% of it is plains-typed.
- The outer eastern ridge stands 227–236 high and is the thinner range he wants to keep as it is; range C stands about 160–230 high.

The reading, to be confirmed by him: range C moves east toward the outer ridge so the vale between them shrinks to a size fitting Kingson; Kingson's floor is raised into a high plateau between the two; C becomes the main and larger range, which he names the Wall of Aenor; the outer ridge stays thinner and lower than C.
His remark that Kingson sits on a plateau is an exception to the section 1 finding: a plateau is intended there, bounded by ranges, unlike Umbravel's.
The generation notes (`docs/generation/assumptions.md`) put the Great Wall of Aenor on the outer ridge, as the hard border between Middle Lands and Magical Lands realms, "around Kingson".
The owner settled it when asked on 21 November: "yes, west range is the wall. Kingson is not part of the middle lands, it is part of the magical lands. But kingson still is in the oath."
So the Great Wall of Aenor is range C, west of Kingson; Kingson lies east of the Wall, on its plateau inside its own thinner outer ridge, and belongs to the Magical Lands while staying in the Oath of Parim.
In the files today Kingson's roster region is `middle_lands`, it is an Aenor subject (`overlord: aenor`), and the region border runs on the outer eastern ridge; all three differ from his word, and the region, the Wall's hard border and any lore that places Kingson in the Middle Lands follow from it (not checked beyond `roster.json` and `assumptions.md`).

## 9. Scale and proportion

- Map: 5,120 × 2,560 = 13,107,200 px (engine limit 13,238,272); land 5,448,816 px (41.6%), sea 7,599,499, lakes 58,885.
- Provinces: 12,140 land, 3,407 sea, 20 lake; states 2,620 (2,598 owned); strategic regions 844 (164 sea, 680 land); 294 realms own land.
- `docs/generation/assumptions.md` still says 305 countries and 1,332 states: it describes the October map, not this one.

| Region | Land px | Share of land | Realms |
| --- | --- | --- | --- |
| East Lands | 1,531,848 | 28.1% | 37 |
| Cold Lands | 1,377,123 | 25.3% | 33 |
| Umbravel (zols_mistake) | 622,745 | 11.4% | 1 |
| South Lands | 391,276 | 7.2% | 13 |
| Middle Lands | 388,015 | 7.1% | 43 |
| Magical Lands | 376,564 | 6.9% | 36 |
| West Lands | 304,579 | 5.6% | 26 |
| North Lands | 128,569 | 2.4% | 18 |
| Dark Lands | 81,823 | 1.5% | 26 |
| Ember Lands | 78,544 | 1.4% | 17 |
| Lands of the Sun | 55,502 | 1.0% | 19 |
| Triton's Islands | 50,375 | 0.9% | 18 |
| Islands of the South | 28,416 | 0.5% | 16 |

Against the approved layout, in words:

- The layout calls the Cold Lands the largest landmass; by the realms' regions the East Lands now hold more land (28.1% against 25.3%); joined to the West Lands by their neck, the Cold Lands landmass is about 30.9%; the East Lands landmass with the South Lands is about 35% (landmass-level areas were not computed separately).
- The black north (Umbravel) is one realm holding a ninth of all land, most of it the plateau of section 1.
- The Middle Lands, the centre of the story, are 7.1% of the land and hold 43 realms; the Dark Lands, the Ember Lands and the southern islands are each under 2% of the land with 16–26 realms each, so realms there are small; the Ember Lands (Volgan's domain, the Nether) are 1.4%.
- The wide central sea of 18 October is there: the West Lands and the Middle Lands are separated by open sea of roughly 1,100 px (read from picture 01).
- Both side edges now carry the 40 px edge band, which the layout does not have.

## Systemic causes

- Relief from the drawing, not from landforms: the map was written by the agent tools' `create_world` in `illustrated` reference mode (seed 73, `coastDetail` 0.65, `docs/generation/request.json`) and rebuilt on Agent Tools 4.11–4.18 (map commits M9, M11, M12, K197, K212). The measured signature (a shared ceiling at 229–239, level tables, steep rims, isolated smooth humps, level plains) fits drawn mountain areas raised to a common height with low-amplitude noise and no erosion or drainage; the generator's code was not read, so the mechanism is inferred, not verified.
- Umbravel's rectangle: `assumptions.md` records the black north as "a generated wasteland landmass"; its table follows the generated outline.
- Coast cliffs: land starts at its drawn height right at the shore; the K212 step that would have eased walls at the water (`wa_build.py`, `WALLS = False`) was switched off because it needed building positions regenerated for thousands of coastal provinces.
- Terrain types against relief: K212 write A set each province's terrain value to the class drawn in `terrain.bmp`, not to its measured relief, so flat tables stay "mountain" and cliffed shores stay "plains".
- Provinces across scarps: provinces were seeded by area (`landProvincePixels` 1,400) without regard to relief, and later border writes moved realm borders, not province borders.
- Climate: the weather of all 844 strategic regions is a symmetric function of distance from row 1320, an Earth latitude model from the generator that no later step re-authored; strategic regions themselves were cut as blocks (`landProvincesPerRegion` 40), giving the straight weather lines.
- Straight borders: the remaining ruled realm and state borders lie on grid rows and columns from the generator's region cutting; the K197 pass redrew only Kingson, the Great Wall and the worst borders of that day.
- Edge band: an earlier K217 write built an owned 230-high band; the corrected write (K217 B) is built but not applied.
- Sea regions: cut from larger seas by size and named by compass, leaving thin bands and single-province regions.
- Colour grading: `posteffect_volumes.mjs` writes one axis-aligned box per region from bounding boxes; the night look changed with the shader constants of the map look work.

## What the files cannot tell

- Whether the tables, walls and coast cliffs look as harsh in the game as in a hillshade, at each zoom level, once `world_normal.bmp`, the terrain atlases and the map look's colour map are laid over them.
- Whether the flat lowlands show 8-bit terracing (visible as contour bands in the hillshades) under the game's lighting.
- How wide the Long Ice reads at strategic and close zoom, and whether its banks read as cliffs.
- Which file causes the night blue and the Gunwyn seam: posteffect volumes, the night shader constants, or something else; that needs a run that changes one at a time.
- Whether the engine applies posteffect boxes per pixel or per camera position, and how it resolves the two-step `inherit` chain.
- How the edge band and the realm colours look at the wrap line and at the farthest zoom, and what the frame of K219 will cover.
- Whether units, supply and movement are hindered by the walls (only gameplay shows it).
- What the owner's "jagged" coasts look like on screen, since the outlines themselves measure smooth.

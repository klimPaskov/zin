# Coast audit: straight and cut coastlines on today's map

**Status:** worker 6, 22 November 2026, for the lead; read-only scan of the live `map/provinces.bmp`, `map/definition.csv` and `map/heightmap.bmp` (5120 × 2560), nothing in `map/` was changed.
**Why:** the owner on the realm-placement picture (pass 3): "this islands look unnatural on the top, its as if they are cut off". The isles he meant are finding 4 below: a straight line from (330, 2198) to (498, 2191) along which seven isles of the Sun's western group end.
**Pictures:** `coast_crops/overview.jpg` (the whole map at half size, every finding drawn in red with its number) and one crop per finding, `coast_crops/NNN.jpg` (relief from the heightmap, land tinted, province borders dark, the finding in red).

## How the scan works

Land is every province whose `definition.csv` type is `land`; sea and lake are water. Three scans, joined and de-duplicated:

1. **Straight lines at any angle:** a probabilistic Hough transform (OpenCV, 0.25° steps, at least 60 px, gaps up to 45 px) on the coast pixels (land with water beside it), kept only where at least 72% of the line lies within 1 px of a coast pixel and the water is on the same side for at least 85% of it. This finds a cut that runs across several isles, as in finding 4, as well as long ruler-straight shores.
2. **Axis and 45° runs:** unbroken land-water boundaries of 24 px or more running exactly horizontal or vertical, or 20 px or more at 45°, which the first scan missed.
3. **Aligned cuts:** rows or columns where, within 320 px, at least 40 coast pixels face the water on the same side and the row has four times as many as its neighbours within 8 px (several separate pieces cut on one line).

Each finding lists the land provinces within 2 px of the line, their states and their holders in the roster v2 ownership table (`tools/content/data/world/ownership_v2.json`). **Water** is the type of the water beside the line. **Height follows** is the share of the line where the heightmap also drops below the sea line (95) on the water side: near 1 means the heightmap carries the same cut, so the province map and the heightmap must both be reshaped.

## Summary

- 129 findings: 98 straight sea coasts, 4 aligned cuts across several pieces, 14 straight lake shores, 13 on the wrap seam.
- 27 of them are 100 px or longer away from the seam; the longest is 241 px.
- The heightmap carries the same cut on all 129 findings (height follows 1.0): the heightmap's sea line was written from the same land mask, so every reshaped coast needs the province map and the heightmap changed together.
- **Groups that read as one made line:**
  - the Sun's western isles (finding 4, seven pieces on one line) and a group of isles near the map's south edge cut along row 2477 (finding 1, nine pieces);
  - the coast of the South Lands' deserts facing the central sea, a chain of straight pieces from (3344, 2365) to (3857, 1882) (findings 35, 17, 63, 44, 79, 36 and 8): the whole shore runs as six or seven ruled segments;
  - the East's north-west coast round Naamis and Halqud, from (4134, 1325) to (4565, 860) (findings 13, 28, 29, 32, 22), and its turn south from (4592, 879) to (4648, 1133) (findings 54, 26, 20);
  - the West Lands' south coast at Toples, ruled along row 1424 (finding 2, seven pieces), and the West's western coasts (findings 3, 14, 15, 59);
  - Umbravel's land in the far north, whose west and east sides (findings 74, 84, 39) and south shore (findings 55, 27, 57, 11) are drawn with a ruler;
  - the wrap seam: the impassable band of 31 to 43 px on both sides is land on every row with open sea behind it, so its inner edge is a straight north-south coast the whole height of the map (findings 117 to 129; `docs/plans/map_edge/wrap_research.md`).
- Not every finding is a fault: a long straight beach or a fault-line shore exists in nature, and some findings are 60 to 70 px on a ragged coast; the crops show each one. The groups above are the ones that read as made at the game's far zoom.

## Other generator artefacts seen in the crops

- **Square corners:** findings that meet another at about 90° on the same piece of land (Umbravel's corners at findings 74 and 84 with its south shore, the Sun isle cut at 4 meeting the isles' straight sides) read as a ruler box.
- **Seam strip of thin provinces:** at the seam (finding 122 and the others there) the band is cut into narrow horizontal slices one above the other, each a province, so the band shows as a ladder.
- **Straight lake shores** inside the East (findings 30, 38, 45 at the Hot Lake) are the same kind of cut on lake water.

## Straight sea coasts (98)

| # | From and to (pixel x, y) | Length px | Angle | Found by | Water | Height follows | Provinces | States (holder in roster v2) | Picture |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 | (636, 1145) to (825, 1187) | 194 | 12.5° | straight line | sea | 1.0 | 4991, 5181, 5234, 5248, 5575, 5606, 5618 | 298 Burg-Ligh (thenon); 302 Erg Mountains Foothills (thenon); 310 Iatt-Gwit (thenon); 668 Garth-Tanu (thenon) | [crop](coast_crops/003.jpg) |
| 4 | (330, 2198) to (498, 2191) | 168 | 177.6° | straight line | sea | 1.0 | 13490, 13491, 13492, 13501, 13502, 13507, 13508, 13515 (+8) | 2085 Drikhatik (guuden); 2086 Bliknub (guuden); 2088 Upitritplick (wild); 2089 Snikblot (wild); and 1 more | [crop](coast_crops/004.jpg) |
| 6 | (1395, 718) to (1540, 667) | 154 | 160.6° | straight line | sea | 1.0 | 2192, 2358, 2380, 2400, 2426, 2461 | 20 Fandan River Valley (poloto); 60 Albetumedor (poloto); 191 Ollondo (horidor); 2499 Silfburg (austklev) | [crop](coast_crops/006.jpg) |
| 7 | (4721, 1200) to (4871, 1222) | 152 | 8.3° | straight line | sea | 1.0 | 5733, 5810, 5855, 5878, 5886, 5962, 5974 | 488 Tuul-Sheek (ostoroth); 489 Wahsakaris (ostoroth); 719 Otekragedor (ostoroth); 722 Bekidwaria (ostoroth); and 1 more | [crop](coast_crops/007.jpg) |
| 8 | (3723, 1941) to (3857, 1882) | 146 | 156.2° | straight line | sea | 1.0 | 11882, 11951, 12000, 12007, 12101, 12170 | 1686 Urum-Zaaf (wild); 1748 Nimemuredor (wild) | [crop](coast_crops/008.jpg) |
| 9 | (3411, 807) to (3553, 817) | 142 | 4.0° | straight line | sea | 1.0 | 2971, 2999, 3019, 3037, 3109, 3111, 3114, 3130 (+2) | 134 Šodolôro (umbravel); 135 Mist Mere (umbravel); 149 Wolfslade (umbravel); 181 Iron Ridge (umbravel) | [crop](coast_crops/009.jpg) |
| 10 | (3515, 704) to (3641, 735) | 130 | 13.8° | straight line | sea | 1.0 | 2611, 2627, 2650, 2658, 2687, 2715, 2791 | 113 Tarfell (umbravel); 134 Šodolôro (umbravel) | [crop](coast_crops/010.jpg) |
| 11 | (4235, 454) to (4357, 427) | 125 | 167.5° | straight line | sea | 1.0 | 1523, 1568, 1601, 1630, 1727 | 2471 Slatefen (umbravel); 2473 Wan Flat (umbravel); 2527 Ruemount (umbravel) | [crop](coast_crops/011.jpg) |
| 12 | (2872, 1200) to (2988, 1157) | 124 | 159.7° | straight line | sea | 1.0 | 5392, 5458, 5529, 5580, 5609, 5653, 5722, 5752 | 641 Nailith (selen); 642 Lorekarun (selen); 643 Clayhill (selen) | [crop](coast_crops/012.jpg) |
| 13 | (4134, 1325) to (4217, 1235) | 122 | 132.7° | straight line | sea | 1.0 | 5745, 6211, 6602, 6896, 6953 | 347 Isathol (halqud); 815 Verdasiror (naamis); 985 Poor-Kaal-Saah (naamis) | [crop](coast_crops/013.jpg) |
| 14 | (199, 1384) to (310, 1435) | 122 | 24.7° | straight line | sea | 1.0 | 7604, 7615, 7657, 7658, 7659, 7701, 7769, 7792 (+7) | 1101 Umbhuhhor (wild); 1103 Sanderz (adel); 1110 Adel Burn Valley (lyktovordai); 1117 Drankaer (hiohon); and 5 more | [crop](coast_crops/014.jpg) |
| 15 | (263, 964) to (378, 977) | 116 | 6.4° | straight line | sea | 1.0 | 3893, 3901, 3951, 3956, 3970, 3982, 3986 | 139 Porideon (vindael); 326 Lithatalot (wild); 327 Klevhuz (wild); 351 Vaittolvak (wild) | [crop](coast_crops/015.jpg) |
| 16 | (2741, 1363) to (2825, 1284) | 115 | 136.8° | straight line | sea | 1.0 | 6534, 6761, 6985, 7005, 7164, 7326, 7343 | 943 Saelulandun (aenor); 944 Saelozumur (aenor); 946 Tzurkar Orrun (aenor); 1065 Korrak Rokhez (aenor); and 1 more | [crop](coast_crops/016.jpg) |
| 17 | (3402, 2266) to (3486, 2188) | 115 | 137.1° | straight line | sea | 1.0 | 13295, 13475, 13538, 13754, 13762, 13808, 13884, 13954 | 2040 Sun Desert (wahatud); 2099 Duum-Es (wahatud); 2123 Khoor-Biir (wahatud); 2138 Kaarud-Raab (wahatud) | [crop](coast_crops/017.jpg) |
| 18 | (50, 715) to (149, 768) | 112 | 28.2° | straight line | sea | 1.0 | 2428, 2582, 2776, 2777, 2825, 2868, 2939, 2944 | 73 Vaitmurt (wild); 137 Mawrfaaenn (wild); 143 Vaitgast (wild); 2341 Vaennarrawd (wild) | [crop](coast_crops/018.jpg) |
| 20 | (4606, 1031) to (4648, 1133) | 110 | 67.6° | straight line | sea | 1.0 | 4286, 4293, 4390, 4461, 4490, 4627, 4773, 4827 (+3) | 260 Luum-Amq (ostoroth); 314 Yaal-Sen (ostoroth); 337 Ooris-Rem (ostoroth); 401 Barud-Daam (ostoroth); and 2 more | [crop](coast_crops/020.jpg) |
| 21 | (3120, 1755) to (3224, 1785) | 108 | 16.1° | straight line | sea | 1.0 | 11180, 11222, 11245, 11255, 11312, 11319, 11323 | 1511 Naikarunim (doravel); 1512 Naidarim (doravel); 1514 Lotrenri (noleksun); 1713 Albetalar (doravel) | [crop](coast_crops/021.jpg) |
| 22 | (4469, 910) to (4565, 860) | 108 | 152.5° | straight line | sea | 1.0 | 3303, 3368, 3425, 3505, 3506, 3541, 3612, 3613 (+1) | 207 Pyreshelf (umbravel); 248 Saah-Sharq (halqud); 249 Tarq-Oor (ostoroth); 252 Iim-Zaaf (halqud) | [crop](coast_crops/022.jpg) |
| 24 | (61, 893) to (130, 974) | 106 | 49.6° | straight line | sea | 1.0 | 3382, 3586, 3622, 3838, 3839, 3900, 3969 | 137 Mawrfaaenn (wild); 138 Tarvdolv (wild); 325 Novvelkvait (wild) | [crop](coast_crops/024.jpg) |
| 25 | (4024, 1663) to (4045, 1560) | 105 | 101.5° | straight line | sea | 1.0 | 9555, 9689, 9746, 9880, 10023, 10033, 10243, 10272 (+3) | 1080 Nekimis (saelia); 1081 Makrisahia (saelia); 1549 Tarkisahia (saelia); 1553 Thinbetia (saelia); and 2 more | [crop](coast_crops/025.jpg) |
| 26 | (4592, 962) to (4618, 1063) | 104 | 75.6° | straight line | sea | 1.0 | 3596, 3870, 4010, 4016, 4071, 4093, 4126, 4163 (+5) | 250 Biir-Rakh (ostoroth); 258 Poor-Duun (ostoroth); 260 Luum-Amq (ostoroth); 314 Yaal-Sen (ostoroth); and 1 more | [crop](coast_crops/026.jpg) |
| 27 | (3722, 403) to (3816, 446) | 103 | 24.6° | straight line | sea | 1.0 | 1470, 1572, 1590 | 31 Flinttarn (umbravel); 2472 Furviatlon (umbravel); 2506 Blackholm (umbravel) | [crop](coast_crops/027.jpg) |
| 28 | (4212, 1242) to (4266, 1158) | 100 | 122.7° | straight line | sea | 1.0 | 5080, 5381, 5745, 6211 | 347 Isathol (halqud); 815 Verdasiror (naamis) | [crop](coast_crops/028.jpg) |
| 29 | (4261, 1144) to (4310, 1057) | 100 | 119.4° | straight line | sea | 1.0 | 4405, 4686, 4846, 5065, 5080 | 344 Pehami (halqud); 347 Isathol (halqud); 596 Khadar-Shiin (halqud) | [crop](coast_crops/029.jpg) |
| 31 | (4873, 1223) to (4955, 1275) | 97 | 32.4° | straight line | sea | 1.0 | 5962, 5974, 6067, 6512 | 489 Wahsakaris (ostoroth); 727 Chorichadar (ostoroth); 774 Oruunogorun (amvel); 776 Tanuumorunar (amvel) | [crop](coast_crops/031.jpg) |
| 32 | (4391, 969) to (4468, 910) | 97 | 142.5° | straight line | sea | 1.0 | 3612, 3646, 3668, 3729, 3730, 3739, 3806, 3812 (+4) | 248 Saah-Sharq (halqud); 252 Iim-Zaaf (halqud); 253 Kaurard (halqud); 257 Qaasdor-Shiin (halqud); and 1 more | [crop](coast_crops/032.jpg) |
| 33 | (2969, 2071) to (3005, 2161) | 97 | 68.2° | straight line | sea | 1.0 | 12876, 12935, 12975, 13019, 13058, 13109, 13132, 13145 (+5) | 2006 Ozmath-Vokh (dolon); 2007 Hialgarunon (olen); 2019 Unzeky (dolon); 2025 Mahparia (olen) | [crop](coast_crops/033.jpg) |
| 34 | (1540, 1432) to (1573, 1522) | 96 | 69.9° | straight line | sea | 1.0 | 8162, 8177, 8382, 8590, 8742, 8861, 8926, 8942 (+2) | 1177 Tunn-Brenn (wennarith); 1178 Tarwe-Cheulu (wennarith); 1180 Lochon-Melk (wennarith) | [crop](coast_crops/034.jpg) |
| 35 | (3344, 2365) to (3390, 2281) | 96 | 118.7° | straight line | sea | 1.0 | 13985, 14161, 14194, 14231, 14411, 14502 | 2123 Khoor-Biir (wahatud); 2227 Yaal-Raab (yawadhat); 2265 Iim-Saah (yawadhat) | [crop](coast_crops/035.jpg) |
| 36 | (3665, 1957) to (3755, 1929) | 94 | 162.7° | straight line | sea | 1.0 | 12101, 12170, 12173, 12177, 12217, 12229 | 1748 Nimemuredor (wild); 1750 Poor-Barz (wahatud); 1824 Lorrahon (selmoth) | [crop](coast_crops/036.jpg) |
| 37 | (2703, 850) to (2797, 845) | 94 | 177.0° | straight line | sea | 1.0 | 3082, 3139, 3149, 3150, 3263, 3299, 3300 | 98 Dumart (eilaar); 100 Eilvikvik (eilaar); 108 Parart (tolvael); 205 Skarvas (eilaar) | [crop](coast_crops/037.jpg) |
| 39 | (4698, 133) to (4711, 225) | 93 | 82.0° | straight line | sea | 1.0 | 541, 680, 948 | 44 Sunken Down (umbravel); 45 Greyrig (umbravel) | [crop](coast_crops/039.jpg) |
| 40 | (3263, 1806) to (3339, 1859) | 93 | 34.9° | straight line | sea | 1.0 | 11392, 11455, 11461, 11535, 11567, 11593, 11604, 11618 (+4) | 747 The Barrow Fields (herez); 1566 Saelori (lirena); 1666 Ondakreg (brekund); 1674 Rhachichoria (rhavoth); and 1 more | [crop](coast_crops/040.jpg) |
| 41 | (3734, 1778) to (3817, 1740) | 91 | 155.4° | straight line | sea | 1.0 | 11054, 11145, 11182, 11190, 11247, 11291, 11366 | 1158 Pale Den (the_heart_ring); 1160 Ghashbrakuk (ghurgorak); 1433 Mushroom Forest (the_heart_ring); 1711 Ghumdurg (ghurgorak); and 1 more | [crop](coast_crops/041.jpg) |
| 42 | (1951, 302) to (1960, 212) | 90 | 95.7° | straight line | sea | 1.0 | 775, 923, 1225 | 562 Tumedor (wild); 563 Malaardra (austklev) | [crop](coast_crops/042.jpg) |
| 43 | (1828, 604) to (1897, 550) | 88 | 142.0° | straight line | sea | 1.0 | 1973, 2013, 2050, 2084, 2107 | 2498 Essavom (austklev); 2533 Melkhavn (austklev) | [crop](coast_crops/043.jpg) |
| 44 | (3543, 2056) to (3592, 1984) | 87 | 124.2° | straight line | sea | 1.0 | 12336, 12366, 12369, 12420, 12429, 12450, 12494, 12549 (+7) | 1826 Flaxhaven (ilkenis); 1827 Ruhhelia (ilkenis); 1841 Lildaren (selmoth); 1842 Borot (selmoth); and 4 more | [crop](coast_crops/044.jpg) |
| 46 | (627, 808) to (705, 837) | 83 | 20.4° | straight line | sea | 1.0 | 2993, 3042, 3058, 3094, 3229 | 70 Riktwikkit (glimkit); 187 Plickskivix (glimkit) | [crop](coast_crops/046.jpg) |
| 47 | (1384, 1416) to (1465, 1398) | 83 | 167.5° | straight line | sea | 1.0 | 7825, 7838, 7863, 7864, 7907, 7908, 7916, 7922 (+2) | 1169 Skarr-Welce (pernogon); 1173 Chavn-Blodd (varnondor); 1174 Faenn-Grei (pernogon); 1216 Naikragedor (varnondor) | [crop](coast_crops/047.jpg) |
| 49 | (2865, 2462) to (2947, 2468) | 82 | 4.2° | straight line | sea | 1.0 | 14791, 14798, 14842, 14863, 14871, 14909, 14915, 14950 | 2280 Shelooshil (zarrgon); 2282 Torshiin (wild) | [crop](coast_crops/049.jpg) |
| 50 | (127, 972) to (203, 998) | 80 | 18.9° | straight line | sea | 1.0 | 3586, 3838, 3864, 3900, 3969, 4003, 4029 | 138 Tarvdolv (wild); 325 Novvelkvait (wild) | [crop](coast_crops/050.jpg) |
| 52 | (710, 836) to (776, 879) | 79 | 33.1° | straight line | sea | 1.0 | 3220, 3229, 3247, 3287, 3347, 3402, 3407 | 52 Skribblot (glimkit); 68 Riktwikik (glimkit); 186 Kritstikik (glimkit); 187 Plickskivix (glimkit) | [crop](coast_crops/052.jpg) |
| 53 | (214, 1570) to (229, 1647) | 78 | 79.0° | straight line | sea | 1.0 | 9801, 9837, 9909, 9989, 10027, 10066, 10128, 10149 (+4) | 1503 Koldodor (nondondor); 1528 Kaurselor (nondondor); 1602 Kudaini (nondondor) | [crop](coast_crops/053.jpg) |
| 54 | (4592, 954) to (4601, 879) | 76 | 96.8° | straight line | sea | 1.0 | 3359, 3536, 3548, 3562, 3596, 3705, 3870 | 207 Pyreshelf (umbravel); 249 Tarq-Oor (ostoroth); 250 Biir-Rakh (ostoroth); 314 Yaal-Sen (ostoroth) | [crop](coast_crops/054.jpg) |
| 55 | (3643, 394) to (3718, 402) | 75 | 6.1° | straight line | sea | 1.0 | 1441, 1461, 1470, 1513 | 31 Flinttarn (umbravel); 2504 Mistmount (umbravel) | [crop](coast_crops/055.jpg) |
| 57 | (4158, 433) to (4227, 454) | 72 | 16.9° | straight line | sea | 1.0 | 1509, 1604, 1616, 1630, 1657, 1671, 1727 | 2473 Wan Flat (umbravel); 2475 Sunken Crag (umbravel); 2508 Duskheath (umbravel); 2527 Ruemount (umbravel) | [crop](coast_crops/057.jpg) |
| 58 | (821, 1332) to (884, 1299) | 71 | 152.4° | straight line | sea | 1.0 | 6597, 6697, 6717, 6797, 6900, 6943 | 787 Tuppotommel (brundahrim); 788 Lumbelappel (dobbum); 952 Nibbedobbum (dobbum); 954 Luddum (dobbum) | [crop](coast_crops/058.jpg) |
| 59 | (361, 974) to (429, 993) | 71 | 15.6° | straight line | sea | 1.0 | 3982, 3986, 4039, 4096 | 139 Porideon (vindael); 140 Vordyaett (wild); 351 Vaittolvak (wild) | [crop](coast_crops/059.jpg) |
| 60 | (2663, 1187) to (2733, 1182) | 70 | 175.9° | straight line | sea | 1.0 | 5358, 5456, 5483, 5504, 5521, 5544, 5682 | 511 Duskikhatik (duskit); 525 Zhalgorakuk (skragdurg); 526 Nothingness Peninsula (dun); 671 Naghgrask (dun) | [crop](coast_crops/060.jpg) |
| 62 | (183, 882) to (192, 813) | 70 | 97.4° | straight line | sea | 1.0 | 2950, 3093, 3219, 3254, 3265 | 137 Mawrfaaenn (wild); 143 Vaitgast (wild) | [crop](coast_crops/062.jpg) |
| 63 | (3486, 2187) to (3515, 2124) | 69 | 114.7° | straight line | sea | 1.0 | 13165, 13175, 13235, 13295, 13367, 13425, 13475 | 1835 Siradun (ilkenis); 2040 Sun Desert (wahatud); 2073 Kersdor (wahatud) | [crop](coast_crops/063.jpg) |
| 64 | (1612, 96) to (1615, 28) | 68 | 92.5° | straight line | sea | 1.0 | 310, 332, 378, 415, 502 | 92 Melwawenroi (wild); 1270 Salmevelmai (wild) | [crop](coast_crops/064.jpg) |
| 65 | (1511, 664) to (1578, 676) | 68 | 10.2° | straight line | sea | 1.0 | 2192, 2400 | 191 Ollondo (horidor); 2499 Silfburg (austklev) | [crop](coast_crops/065.jpg) |
| 66 | (1818, 2245) to (1883, 2234) | 66 | 170.4° | straight line | sea | 1.0 | 13675, 13717, 13719, 13736, 13753, 13782, 13793, 13806 (+1) | 2106 Lastrewenroi (nipalawun); 2107 Sternavorlai (tawa_ruwa); 2108 Tarvei (nipalawun); 2109 Lowestrovan (nipalawun); and 2 more | [crop](coast_crops/066.jpg) |
| 67 | (3145, 990) to (3210, 989) | 65 | 179.1° | straight line | sea | 1.0 | 4047, 4085, 4086, 4101, 4110 | 168 Eshkeer (ren_north_lands); 169 Geelsolmur (ren_north_lands); 354 Branvik (ren_north_lands) | [crop](coast_crops/067.jpg) |
| 68 | (558, 798) to (621, 805) | 63 | 6.3° | straight line | sea | 1.0 | 2922, 3008, 3042, 3074 | 70 Riktwikkit (glimkit); 154 Gribplickik (glimkit) | [crop](coast_crops/068.jpg) |
| 69 | (1231, 1518) to (1291, 1538) | 63 | 18.4° | straight line | sea | 1.0 | 9185, 9200, 9289, 9379, 9411 | 1035 Doletoledor (corogon); 1058 Gildanedor (wild); 1064 Gwilon (corogon) | [crop](coast_crops/069.jpg) |
| 70 | (3151, 804) to (3154, 867) | 63 | 87.3° | straight line | sea | 1.0 | 3027, 3129, 3199, 3213, 3270, 3291, 3387 | 129 Aarnamur (silgour); 174 Aarnahav (mina); 175 Gilvian (mina); 185 Eilvas (mina) | [crop](coast_crops/070.jpg) |
| 71 | (1941, 368) to (1945, 305) | 63 | 93.6° | straight line | sea | 1.0 | 1225, 1371 | 563 Malaardra (austklev); 2495 Urmaarodorun (austklev) | [crop](coast_crops/071.jpg) |
| 72 | (798, 1414) to (808, 1352) | 63 | 99.2° | straight line | sea | 1.0 | 6943, 7311, 7498, 7509, 7967 | 950 Arvaud (dobbum); 954 Luddum (dobbum) | [crop](coast_crops/072.jpg) |
| 73 | (409, 1479) to (427, 1539) | 63 | 73.3° | straight line | sea | 1.0 | 8637, 8858, 8920, 9052, 9222, 9398, 9420 | 1104 Kuzruz (seitai); 1108 Vesko (seitai); 1114 Velzukulz (kapovordai); 1116 Nirraverrash (iskaklevo) | [crop](coast_crops/073.jpg) |
| 74 | (3252, 13) to (3266, 73) | 62 | 76.9° | straight line | sea | 1.0 | 252, 333, 353 | 27 Paleslade (umbravel) | [crop](coast_crops/074.jpg) |
| 75 | (1605, 75) to (1605, 113) | 39 | 90° | vertical run | sea | 1.0 | 460 | 148 Vestfaaenn (wild) | [crop](coast_crops/075.jpg) |
| 76 | (1947, 398) to (1947, 432) | 35 | 90° | vertical run | sea | 1.0 | 1518, 1589 | 2495 Urmaarodorun (austklev); 2505 Ornorunar (austklev) | [crop](coast_crops/076.jpg) |
| 77 | (1061, 1424) to (1093, 1424) | 33 | 0° | horizontal run | sea | 1.0 | 7951, 7959 | 687 Shaewahae (wild) | [crop](coast_crops/077.jpg) |
| 78 | (2563, 1358) to (2594, 1358) | 32 | 0° | horizontal run | sea | 1.0 | 7036, 7079, 7212 | 1001 Mortalastrei (wild); 1002 Dumgil (wild); 1053 Loimasarnoi (wild) | [crop](coast_crops/078.jpg) |
| 79 | (3596, 1983) to (3626, 1983) | 31 | 0° | horizontal run | sea | 1.0 | 12313, 12336, 12337, 12338 | 1840 Naigulia (selmoth); 1873 Darkuthim (wild) | [crop](coast_crops/079.jpg) |
| 81 | (131, 1350) to (131, 1379) | 30 | 90° | vertical run | sea | 1.0 | 7185, 7265, 7321, 7390, 7456, 7536, 7603, 7614 | 1021 Betutumai (fineger) | [crop](coast_crops/081.jpg) |
| 82 | (2978, 2057) to (2978, 2086) | 30 | 90° | vertical run | sea | 1.0 | 12795, 12868, 12927, 12975, 13019 | 2007 Hialgarunon (olen) | [crop](coast_crops/082.jpg) |
| 83 | (1898, 550) to (1926, 522) | 29 | 45° | diagonal / run | sea | 1.0 | 1940, 2013 | 2533 Melkhavn (austklev) | [crop](coast_crops/083.jpg) |
| 84 | (3295, 200) to (3295, 227) | 28 | 90° | vertical run | sea | 1.0 | 776, 838, 882, 1001 | 27 Paleslade (umbravel); 1161 Sootbarrow (umbravel) | [crop](coast_crops/084.jpg) |
| 85 | (1966, 160) to (1966, 187) | 28 | 90° | vertical run | sea | 1.0 | 683, 775 | 562 Tumedor (wild) | [crop](coast_crops/085.jpg) |
| 88 | (2389, 1246) to (2414, 1246) | 26 | 0° | horizontal run | sea | 1.0 | 6129, 6177, 6202 | 504 Dulggor (belonton); 802 Moghzurk (gord) | [crop](coast_crops/088.jpg) |
| 89 | (1488, 2327) to (1488, 2352) | 26 | 90° | vertical run | sea | 1.0 | 14276, 14337, 14349, 14400, 14473 | 2213 Pelo Bukon (nara); 2219 Ormekk (yongyong); 2261 Riwa Tipa (nara) | [crop](coast_crops/089.jpg) |
| 91 | (1772, 304) to (1796, 304) | 25 | 0° | horizontal run | sea | 1.0 | 1138, 1244 | 565 Verrash (wild) | [crop](coast_crops/091.jpg) |
| 93 | (221, 1027) to (245, 1027) | 25 | 0° | horizontal run | sea | 1.0 | 4081 | 139 Porideon (vindael) | [crop](coast_crops/093.jpg) |
| 94 | (3202, 2501) to (3202, 2525) | 25 | 90° | vertical run | sea | 1.0 | 15036, 15103, 15170, 15179 | 2126 Hesakhoss (shindor); 2322 Khotensalaat (shindor) | [crop](coast_crops/094.jpg) |
| 95 | (3306, 1072) to (3306, 1096) | 25 | 90° | vertical run | sea | 1.0 | 4466, 4655, 4740, 4766 | 411 Organ Wall Fortress (konori); 460 Ekhatz Kotz (konori) | [crop](coast_crops/095.jpg) |
| 96 | (1495, 106) to (1495, 130) | 25 | 90° | vertical run | sea | 1.0 | 251, 552 | 2535 Streimamai (wild) | [crop](coast_crops/096.jpg) |
| 97 | (1579, 1550) to (1579, 1574) | 25 | 90° | vertical run | sea | 1.0 | 9441, 9630, 9790 | 1181 Gast-Aust (wennarith); 1182 Garth-Lun (wennarith) | [crop](coast_crops/097.jpg) |
| 98 | (3209, 876) to (3209, 900) | 25 | 90° | vertical run | sea | 1.0 | 3437, 3469, 3582 | 163 Eillisvaith (eekedor) | [crop](coast_crops/098.jpg) |
| 99 | (3755, 960) to (3755, 984) | 25 | 90° | vertical run | sea | 1.0 | 3879, 3887 | 286 Enliras (andos_enda) | [crop](coast_crops/099.jpg) |
| 100 | (4236, 1079) to (4236, 1103) | 25 | 90° | vertical run | sea | 1.0 | 4578, 4722, 4854 | 331 Qaasar-Leb (fladev) | [crop](coast_crops/100.jpg) |
| 102 | (2743, 720) to (2766, 720) | 24 | 0° | horizontal run | sea | 1.0 | 2710, 2711 | 136 Viklis (eilaar) | [crop](coast_crops/102.jpg) |
| 103 | (3852, 853) to (3875, 853) | 24 | 0° | horizontal run | sea | 1.0 | 3285, 3334 | 204 Gauntsands (umbravel) | [crop](coast_crops/103.jpg) |
| 104 | (803, 2094) to (826, 2094) | 24 | 0° | horizontal run | sea | 1.0 | 13006, 13034, 13041 | 1979 Rontastreima (wild); 1980 Hran Dreng (nolalia) | [crop](coast_crops/104.jpg) |
| 105 | (647, 2377) to (647, 2400) | 24 | 90° | vertical run | sea | 1.0 | 14579, 14622 | 2267 Sodoli (gala) | [crop](coast_crops/105.jpg) |
| 106 | (1901, 548) to (1924, 525) | 24 | 45° | diagonal / run | sea | 1.0 | 1940, 2013 | 2533 Melkhavn (austklev) | [crop](coast_crops/106.jpg) |
| 107 | (809, 1116) to (832, 1093) | 24 | 45° | diagonal / run | sea | 1.0 | 4688, 4702, 4868, 4992 | 298 Burg-Ligh (thenon); 300 Garth-Nidd (thenon); 301 Cheuluin-Eil (thenon) | [crop](coast_crops/107.jpg) |
| 108 | (694, 2481) to (716, 2503) | 23 | 45° | diagonal \ run | sea | 1.0 | 15051, 15066, 15083, 15117, 15146, 15194 | 2305 Teqotaqar (igara); 2306 Kettara (igara) | [crop](coast_crops/108.jpg) |
| 109 | (347, 1489) to (368, 1510) | 22 | 45° | diagonal \ run | sea | 1.0 | 8857, 8895, 8938, 9029, 9212 | 1105 Vezuluzhem (kim); 1106 Waitogardai (seitai); 1115 Kuzelkulz (surla) | [crop](coast_crops/109.jpg) |
| 110 | (242, 529) to (263, 550) | 22 | 45° | diagonal \ run | sea | 1.0 | 1878, 1881, 1952 | 1329 Oomatum (xison); 2532 Torrbrakoom (xison) | [crop](coast_crops/110.jpg) |
| 111 | (3501, 1887) to (3522, 1908) | 22 | 45° | diagonal \ run | sea | 1.0 | 11823, 11934 | 1809 Halon (halia) | [crop](coast_crops/111.jpg) |
| 112 | (1189, 1225) to (1210, 1204) | 22 | 45° | diagonal / run | sea | 1.0 | 5598, 5737, 5821, 5861 | 599 Charot-Toroch (grewnith); 602 Hrunost (gromkerm) | [crop](coast_crops/112.jpg) |
| 113 | (814, 1112) to (835, 1091) | 22 | 45° | diagonal / run | sea | 1.0 | 4688, 4702, 4868 | 300 Garth-Nidd (thenon); 301 Cheuluin-Eil (thenon) | [crop](coast_crops/113.jpg) |
| 114 | (1111, 1437) to (1131, 1457) | 21 | 45° | diagonal \ run | sea | 1.0 | 8260, 8279, 8548 | 1059 Chalwe-Isen (wild); 1236 Tumalith (wild) | [crop](coast_crops/114.jpg) |
| 115 | (1164, 1252) to (1184, 1232) | 21 | 45° | diagonal / run | sea | 1.0 | 5861, 6137 | 602 Hrunost (gromkerm); 794 Ondek (gromkerm) | [crop](coast_crops/115.jpg) |
| 116 | (3153, 1109) to (3172, 1090) | 20 | 45° | diagonal / run | sea | 1.0 | 4747, 4803, 4841, 4887 | 448 Korrak Ekhatz (bloody_forest); 451 Ekhatz Omak (bloody_forest); 453 Ekhatz Orrun (bloody_forest) | [crop](coast_crops/116.jpg) |

## Aligned cuts across several pieces (4)

| # | From and to (pixel x, y) | Length px | Angle | Found by | Water | Height follows | Provinces | States (holder in roster v2) | Picture |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | (502, 2477) to (743, 2477) | 241 | 0° | aligned cut (row, water above, 9 pieces, 53 coast px) | sea | 1.0 | 14964, 14980, 14984, 14994, 14995, 15003, 15004, 15005 (+20) | 2289 Liizanbardul (wild); 2290 Ooloram (wild); 2291 Elithiresi (the_lands_of_light); 2292 Lathero (the_lands_of_light); and 6 more | [crop](coast_crops/001.jpg) |
| 2 | (919, 1424) to (1130, 1424) | 211 | 0° | aligned cut (row, water below, 7 pieces, 45 coast px) | sea | 1.0 | 7877, 7951, 7952, 7959, 7968, 8010, 8050, 8060 (+10) | 687 Shaewahae (wild); 791 Rawd-Ruv (buldor); 792 Wesathol (buldor); 959 Toples (buldor); and 5 more | [crop](coast_crops/002.jpg) |
| 5 | (2880, 1003) to (3038, 1003) | 158 | 0° | aligned cut (row, water above, 4 pieces, 46 coast px) | lake | 1.0 | 4007, 4044, 4051, 4076, 4084, 4122, 4123, 4136 (+6) | 158 Estatuma (lerendor); 316 Sonargur (lerendor); 318 Verdekutedor (lerendor); 320 Albakrag (lerendor); and 3 more | [crop](coast_crops/005.jpg) |
| 19 | (1605, 25) to (1605, 136) | 111 | 90° | aligned cut (column, water left, 4 pieces, 43 coast px) | sea | 1.0 | 318, 332, 378, 460, 574 | 92 Melwawenroi (wild); 148 Vestfaaenn (wild); 1270 Salmevelmai (wild) | [crop](coast_crops/019.jpg) |

## Straight lake shores (14)

| # | From and to (pixel x, y) | Length px | Angle | Found by | Water | Height follows | Provinces | States (holder in roster v2) | Picture |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 23 | (3537, 1631) to (3546, 1525) | 106 | 94.9° | straight line | lake | 1.0 | 9204, 9394, 9563, 9688, 9772, 9903, 10031, 10193 (+1) | 1234 Duskikpipik (rikskrit); 1475 Nethatham (kaeraleth); 1477 Thamlaeth (kaeraleth); 1481 Nimetume (zhen) | [crop](coast_crops/023.jpg) |
| 30 | (4408, 1406) to (4490, 1459) | 98 | 32.9° | straight line | lake | 1.0 | 7399, 7643, 8046, 8069, 8247, 8453 | 797 Mequm-Tarq (naamis); 801 Applehill (ostoroth) | [crop](coast_crops/030.jpg) |
| 38 | (4561, 1464) to (4599, 1550) | 94 | 66.2° | straight line | lake | 1.0 | 8600, 8780, 8914, 9065, 9146, 9366, 9434, 9582 | 1299 Lumoris (grova); 1300 Saelelanedor (grova) | [crop](coast_crops/038.jpg) |
| 45 | (4495, 1552) to (4568, 1597) | 86 | 31.7° | straight line | lake | 1.0 | 9622, 9705, 9716, 9806, 9860, 9932, 10014 | 1443 Hot Lake (wild); 1450 Murparim (hesmar) | [crop](coast_crops/045.jpg) |
| 48 | (3505, 1710) to (3510, 1628) | 82 | 93.5° | straight line | lake | 1.0 | 10104, 10368, 10544, 10812, 10872, 10892 | 1340 Fensaelo (aelisiel); 1341 Olhae (aelisiel); 1343 Gaelizeham (burrikkrit); 1345 Blikkrit (burrikkrit); and 1 more | [crop](coast_crops/048.jpg) |
| 51 | (3509, 1633) to (3526, 1556) | 79 | 102.4° | straight line | lake | 1.0 | 9579, 9713, 9902, 10073, 10104, 10368 | 1345 Blikkrit (burrikkrit); 1348 Blikzitblot (burrikkrit) | [crop](coast_crops/051.jpg) |
| 56 | (1040, 727) to (1105, 690) | 75 | 150.4° | straight line | lake | 0.95 | 2535, 2555, 2570, 2585, 2647, 2653, 2691 | 13 Ruvpelzar (horidor); 80 Kvitvindgard (worlond); 81 Novslakom (worlond) | [crop](coast_crops/056.jpg) |
| 61 | (2966, 1651) to (2968, 1581) | 70 | 91.6° | straight line | lake | 1.0 | 9845, 9929, 9961, 10084, 10186, 10290, 10421, 10529 | 1382 Norethilen (safeton); 1384 Soreroth (safeton); 1387 Hithesireth (olodor); 1389 Saelhaf (olodor) | [crop](coast_crops/061.jpg) |
| 80 | (809, 734) to (839, 734) | 31 | 0° | horizontal run | lake | 1.0 | 2554, 2560, 2790 | 71 Mumulhu (ghaumbhu) | [crop](coast_crops/080.jpg) |
| 86 | (3016, 1666) to (3043, 1639) | 28 | 45° | diagonal / run | lake | 1.0 | 10444, 10491, 10520, 10592, 10642, 10667 | 1590 Bazullekaz (etzurrin); 1591 Hilathol (etzurrin); 1592 Tireparetur (safeton); 1594 Nimerudetume (safeton) | [crop](coast_crops/086.jpg) |
| 87 | (2990, 1003) to (3016, 1003) | 27 | 0° | horizontal run | lake | 1.0 | 4122, 4174, 4185, 4188 | 316 Sonargur (lerendor); 318 Verdekutedor (lerendor) | [crop](coast_crops/087.jpg) |
| 90 | (3013, 1668) to (3038, 1643) | 26 | 45° | diagonal / run | lake | 1.0 | 10444, 10491, 10520, 10592, 10642, 10667 | 1590 Bazullekaz (etzurrin); 1591 Hilathol (etzurrin); 1592 Tireparetur (safeton); 1594 Nimerudetume (safeton) | [crop](coast_crops/090.jpg) |
| 92 | (868, 745) to (892, 745) | 25 | 0° | horizontal run | lake | 1.0 | 2819 | 52 Skribblot (glimkit) | [crop](coast_crops/092.jpg) |
| 101 | (1227, 707) to (1251, 731) | 25 | 45° | diagonal \ run | lake | 1.0 | 2607, 2610 | 17 Saennpelzak (worlond) | [crop](coast_crops/101.jpg) |

## The wrap seam (13)

| # | From and to (pixel x, y) | Length px | Angle | Found by | Water | Height follows | Provinces | States (holder in roster v2) | Picture |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 117 | (5081, 1041) to (5081, 1675) | 634 | 90° | aligned cut (column, water left, 20 pieces, 71 coast px) | sea | 1.0 | 4383, 4430, 4501, 4513, 4564, 4609, 4610, 4672 (+80) | 2397 Suddjokul (ilvaro); 2398 Murtbraenn (wild); 2399 Blodgard (ilvaro); 2400 Orbetia (wild); and 10 more | [crop](coast_crops/117.jpg) |
| 118 | (38, 1041) to (38, 1675) | 634 | 90° | aligned cut (column, water right, 20 pieces, 71 coast px) | sea | 1.0 | 4407, 4432, 4462, 4502, 4569, 4603, 4629, 4658 (+87) | 2348 Dolekragedor (wild); 2349 Norrmurt (wild); 2350 Arnogardai (wild); 2351 Lorlithathur (wild); and 10 more | [crop](coast_crops/118.jpg) |
| 119 | (5083, 83) to (5083, 635) | 552 | 90° | aligned cut (column, water left, 17 pieces, 57 coast px) | sea | 1.0 | 493, 511, 514, 543, 559, 565, 578, 587 (+79) | 2405 Austbraenn (wild); 2406 Stagcrag (wild); 2407 Jokulbraenn (wild); 2413 Wummbrak (gaadon); and 6 more | [crop](coast_crops/119.jpg) |
| 120 | (37, 1608) to (37, 2148) | 540 | 90° | aligned cut (column, water right, 21 pieces, 68 coast px) | sea | 1.0 | 10183, 10215, 10259, 10348, 10363, 10420, 10423, 10460 (+80) | 2350 Arnogardai (wild); 2351 Lorlithathur (wild); 2352 Kadurum (ithmeroth); 2353 Kokdor (stabilo); and 9 more | [crop](coast_crops/120.jpg) |
| 121 | (5082, 729) to (5082, 1109) | 380 | 90° | aligned cut (column, water left, 16 pieces, 59 coast px) | sea | 1.0 | 2726, 2745, 2774, 2969, 2998, 3022, 3041, 3086 (+47) | 2417 Ruvvaithuz (gaadon); 2431 Saennklevdor (wild); 2432 Velkbraenn (wild); 2434 Lorathol (wild); and 4 more | [crop](coast_crops/121.jpg) |
| 122 | (36, 267) to (36, 635) | 368 | 90° | aligned cut (column, water right, 15 pieces, 53 coast px) | sea | 1.0 | 1048, 1130, 1146, 1179, 1200, 1207, 1241, 1253 (+56) | 2339 Klevloch (wild); 2340 Stenvait (wild); 2386 Lanoro (etoses); 2387 Jokulvait (etoses); and 4 more | [crop](coast_crops/122.jpg) |
| 123 | (5082, 400) to (5082, 712) | 312 | 90° | aligned cut (column, water left, 18 pieces, 54 coast px) | sea | 1.0 | 1549, 1564, 1595, 1611, 1619, 1620, 1686, 1710 (+39) | 2413 Wummbrak (gaadon); 2414 Vestbraenn (gaadon); 2415 Vestpellk (gaadon); 2416 Graearyaett (gaadon); and 2 more | [crop](coast_crops/123.jpg) |
| 124 | (5082, 5) to (5082, 286) | 281 | 90° | aligned cut (column, water left, 15 pieces, 54 coast px) | sea | 1.0 | 230, 299, 316, 337, 347, 381, 389, 400 (+38) | 2403 Novtolvar (wild); 2404 Russet Hills (wild); 2405 Austbraenn (wild); 2406 Stagcrag (wild); and 3 more | [crop](coast_crops/124.jpg) |
| 125 | (37, 881) to (37, 1109) | 228 | 90° | aligned cut (column, water right, 11 pieces, 44 coast px) | sea | 1.0 | 3414, 3446, 3485, 3507, 3516, 3627, 3654, 3683 (+29) | 231 Gastvait (wild); 2346 Naiparedor (wild); 2347 Hiltuma (wild); 2348 Dolekragedor (wild); and 2 more | [crop](coast_crops/125.jpg) |
| 126 | (5083, 169) to (5083, 284) | 115 | 90.0° | straight line | sea | 1.0 | 771, 802, 848, 867, 884, 918, 919, 954 (+10) | 2406 Stagcrag (wild); 2407 Jokulbraenn (wild); 2424 Novheulvait (wild); 2425 Dounhuz (wild) | [crop](coast_crops/126.jpg) |
| 127 | (42, 1074) to (42, 998) | 76 | 90.0° | straight line | sea | 1.0 | 4080, 4200, 4210, 4255, 4301, 4370, 4502, 4569 (+2) | 2347 Hiltuma (wild); 2348 Dolekragedor (wild) | [crop](coast_crops/127.jpg) |
| 128 | (5077, 1074) to (5077, 998) | 76 | 90.0° | straight line | sea | 1.0 | 4087, 4139, 4182, 4215, 4247, 4294, 4323, 4501 (+4) | 2432 Velkbraenn (wild); 2434 Lorathol (wild) | [crop](coast_crops/128.jpg) |
| 129 | (5071, 1523) to (5071, 1548) | 26 | 90° | vertical run | sea | 1.0 | 9251, 9353, 9504 | 1455 Rhemyalia (ostoroth) | [crop](coast_crops/129.jpg) |

## Limits

- Only the province map's land and water were scanned; a coast that is curved but too smooth (an arc drawn by a compass) is not found by these scans.
- The thresholds are mine (60 px and 72% cover for lines, 24 px for axis runs, 40 coast pixels and four times the neighbours for aligned cuts); lowering them finds more short straight pieces, most of them natural-looking.
- Nothing was seen in the game; the crops are offline renders of the files.
- Scripts: `docs/plans/map_rebuild/scripts/` (`coast_scan.py`, `coast_align.py`, `coast_hough.py`, `coast_report.py`, `coast_md.py`), run in that order; each names its scratch folder at the top (`SCR`), reads the map read-only and writes the crops, the findings and this file's tables. The summary's groups were checked against the coordinates and written by hand, so a re-run of `coast_md.py` needs them carried over.

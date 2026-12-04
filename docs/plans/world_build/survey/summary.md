# Label inventory: the owner's original map against today's game map

Scope: 711 labels from docs/generation/name_assignments.json, placed on the scratch root C:/zpilot/mods/zinpilot. Files: labels.csv (one row per label), labels_map.jpg (whole map at 2560 x 1280), ember_lands_crop.jpg and middle_lands_crop.jpg (full scale), outputs.py and pipeline.py (the scripts).

## Counts by type and carried

| type | realm | inside | uncarried | isle_present | isle_missing | place | total |
|---|---|---|---|---|---|---|---|
| region | 129 | 73 | 21 | 0 | 0 | 0 | 223 |
| land_region | 90 | 40 | 6 | 0 | 0 | 0 | 136 |
| island | 24 | 0 | 0 | 27 | 22 | 0 | 73 |
| sea | 0 | 0 | 0 | 0 | 0 | 56 | 56 |
| forest | 3 | 0 | 0 | 0 | 0 | 40 | 43 |
| mountains | 0 | 0 | 0 | 0 | 0 | 40 | 40 |
| mountain_range | 0 | 0 | 0 | 0 | 0 | 32 | 32 |
| city_or_locality | 0 | 0 | 0 | 0 | 0 | 29 | 29 |
| islands | 2 | 0 | 0 | 5 | 8 | 0 | 15 |
| ocean | 0 | 0 | 0 | 0 | 0 | 11 | 11 |
| island_group | 3 | 0 | 0 | 4 | 3 | 0 | 10 |
| region_title | 0 | 0 | 0 | 0 | 0 | 8 | 8 |
| map_heading | 0 | 0 | 0 | 0 | 0 | 5 | 5 |
| lake | 0 | 0 | 0 | 0 | 0 | 5 | 5 |
| desert | 0 | 0 | 0 | 0 | 0 | 4 | 4 |
| swamp | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| river | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| hills | 0 | 0 | 0 | 0 | 0 | 3 | 3 |
| city | 0 | 0 | 0 | 0 | 0 | 2 | 2 |
| mountain | 0 | 0 | 0 | 0 | 0 | 2 | 2 |
| sea_or_land_annotation | 0 | 0 | 0 | 0 | 0 | 2 | 2 |
| volcano | 0 | 0 | 0 | 0 | 0 | 2 | 2 |
| volcanoes | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| uplands | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| grassland | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| route_annotation | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| **total** | 251 | 113 | 27 | 36 | 33 | 251 | 711 |

Carried values beyond the four in the brief: uncarried (a region or land_region label that no realm carries, lying in wild land or on sea) and place (every non-island, non-region label, including seas and mountains). Labels of region type that match a realm name are counted realm even when they lie in sea, because the name is carried.

## Region and land_region labels not carried by their own realm, by holder

| holder | holder states | labels | list (conf: c=confirmed u=uncertain; c/i = carried)|
|---|---|---|---|
| wild (wild) | wild (no realm) | 27 | Cold Lands of Erdae (c, unc), Uplands of Ice (c, unc), Yeti Shallows (c, unc), Mustnom (c, unc), Poolho Cold Lands (c, unc), Tritons Purasula (u, unc), Tei (c, unc), Ofos (c, unc), The Lunts (u, unc), Lands of Elvana (c, unc), Elvini (c, unc), Beforelands of Gulia (c, unc), Menga (c, unc), Sunhot Grasslands (c, unc), Sono (c, unc), Sunny (c, unc), Via (c, unc), Lands of Igara (c, unc), Sulestie (u, unc), Flame (c, unc), Sali (c, unc), Sunhot Gate (u, unc), Him (c, unc), Dein Lands (c, unc), Deadlands of Vez (c, unc), Lengoli (u, unc), Modhi Rodirik (u, unc) |
| Aenor (aenor) | 155 | 9 | Asgard (c, ins), Rish (c, ins), Tinta (c, ins), Holod (c, ins), Faber (c, ins), Arcedor (c, ins), Leimon (c, ins), Daldar (u, ins), Deodolor (u, ins) |
| Belonton (belonton) | 5 | 7 | Dark Gate (c, ins), Bold (c, ins), Bold Border (c, ins), Belonton Borderlands (c, ins), Dark Gate (c, ins), Belonton Border (c, ins), Bold Borders (c, ins) |
| Kvittumm (kvittumm) | 12 | 4 | Azlen (u, ins), Prorough (c, ins), Sil Lands (u, ins), Hipolomo (u, ins) |
| Tessaroth (tessaroth) | 34 | 4 | Morodor (c, ins), Blozan Lands (u, ins), Lands of Burning Men (c, ins), The Devil's Place (c, ins) |
| Coldor (coldor) | 17 | 3 | Olsuaon (u, ins), Mp'E (u, ins), Frozen Lands of Coldor (c, ins) |
| Lerendor (lerendor) | 20 | 3 | The Mulchy Lands (u, ins), Cinargo (u, ins), The Hold (c, ins) |
| Hol (hol) | 6 | 3 | Arpos (c, ins), Sondor (c, ins), Cheko (c, ins) |
| Essenus (essenus) | 4 | 2 | Ard Fast (u, ins), Bic Lands (c, ins) |
| Ghrimdurg (ghrimdurg) | 5 | 2 | L... (u, ins), Lost Lands (c, ins) |
| Kapovordai (kapovordai) | 7 | 2 | Amarelo (c, ins), Windy Lands (c, ins) |
| Burnikit (burnikit) | 2 | 2 | The Brooms (u, ins), The Doltu (u, ins) |
| Goldoroth (goldoroth) | 8 | 2 | South Goldor (c, ins), West Goldor (c, ins) |
| Maruunos (maruunos) | 1 | 2 | The Darks (c, ins), Haclton Fable (u, ins) |
| Dovhrim (dovhrim) | 9 | 2 | Infous (u, ins), Kunhrim (u, ins) |
| Gerimon (gerimon) | 9 | 2 | Klungori Guard (u, ins), Angsutz (u, ins) |
| Lirena (lirena) | 4 | 2 | Cursed Lands (c, ins), Heron (c, ins) |
| Zaunoth (zaunoth) | 10 | 2 | Lands of Liotus (u, ins), Altering Lands of Death (c, ins) |
| Kethria (kethria) | 13 | 2 | Hardfich (u, ins), Alerhia (u, ins) |
| The Lands of Light (the_lands_of_light) | 13 | 2 | Lovis (c, ins), Helen (c, ins) |
| Roka's Domain (rokas_domain) | 3 | 2 | Nimlol (c, ins), Abyss (c, ins) |
| Puvulan (puvulan) | 8 | 2 | The Hell (c, ins), Neferun (u, ins) |
| Vorheul (vorheul) | 4 | 1 | Luria Ice Lands (u, ins) |
| Grindok (grindok) | 3 | 1 | Portogalor (u, ins) |
| Xison (xison) | 4 | 1 | Tinton (u, ins) |
| Hozoson (hozoson) | 5 | 1 | Yeti Lands (c, ins) |
| Ghaahu (ghaahu) | 12 | 1 | Fearno (u, ins) |
| Ulw-Moruk (ulw_moruk) | 6 | 1 | Cold Lands (c, ins) |
| Varnondor (varnondor) | 17 | 1 | Tsh (u, ins) |
| Eilaar (eilaar) | 11 | 1 | Lerenwaith (c, ins) |
| Moggrum (moggrum) | 2 | 1 | Keredor-Hellekton (u, ins) |
| Raggar (raggar) | 6 | 1 | Heodwa Lands (c, ins) |
| Heodwa (heodwa) | 7 | 1 | Agniy (u, ins) |
| Horrost (horrost) | 1 | 1 | Nuatax (u, ins) |
| Belg (belg) | 2 | 1 | Solenkovi (u, ins) |
| Lomkerm (lomkerm) | 1 | 1 | Stork (u, ins) |
| Silgour (silgour) | 5 | 1 | Fargur (u, ins) |
| Teste (teste) | 2 | 1 | Edvoid's Mistake (c, ins) |
| Eekedor (eekedor) | 9 | 1 | Nordwind (c, ins) |
| Bordon (bordon) | 4 | 1 | Bredo (u, ins) |
| Naghesh (naghesh) | 1 | 1 | Wild Lands (c, ins) |
| Veshazel (veshazel) | 1 | 1 | Goldoroth Dead Lands (c, ins) |
| Hoorunoron (hoorunoron) | 4 | 1 | The Borderline of Giants (c, ins) |
| Duskit (duskit) | 2 | 1 | Path of Dark (c, ins) |
| Konori (konori) | 26 | 1 | Hornan's Kos (u, ins) |
| Nereras (nereras) | 3 | 1 | Huno (c, ins) |
| Hirolon (hirolon) | 9 | 1 | Eronola (c, ins) |
| Hunhun (hunhun) | 20 | 1 | Klinti (c, ins) |
| Ushsheek (ushsheek) | 12 | 1 | Woqood (u, ins) |
| Amvel (amvel) | 12 | 1 | Esiurth (u, ins) |
| Imrethoth (imrethoth) | 6 | 1 | Lands of Ostoroth (c, ins) |
| Grova (grova) | 13 | 1 | The Burning Lands of Ocellios (u, ins) |
| Aiseth (aiseth) | 6 | 1 | Cream (c, ins) |
| Chaelis (chaelis) | 7 | 1 | Lorvens (u, ins) |
| Noris (noris) | 37 | 1 | Delbiz Grasslands (u, ins) |
| Erco (erco) | 8 | 1 | Avalon / The Red Lands (c, ins) |
| Tolmaruk (tolmaruk) | 3 | 1 | Unforgivable Lands (c, ins) |
| Nerhuus (nerhuus) | 13 | 1 | Pornivior (u, ins) |
| Rhachia (rhachia) | 6 | 1 | Upland of Lava (c, ins) |
| Ibbaru (ibbaru) | 3 | 1 | Shachihata (c, ins) |
| Ombarat (ombarat) | 4 | 1 | Luthuus (u, ins) |
| Wadduma (wadduma) | 3 | 1 | Finingrenros (u, ins) |
| Dolmahrim (dolmahrim) | 8 | 1 | Enhis Is Rond (u, ins) |
| Olen (olen) | 2 | 1 | Holy Breeze (u, ins) |
| Gornlur (gornlur) | 2 | 1 | Dum (u, ins) |
| Khorvrath (khorvrath) | 3 | 1 | Demonwig (u, ins) |
| Nezerun (nezerun) | 4 | 1 | Tinta Rocky Lands (c, ins) |
| Herrodon (herrodon) | 3 | 1 | Edvoid's Mistake (c, ins) |
| Umbravel (umbravel) | 130 | 1 | Sacomananos (c, ins) |
| Lunigala (lunigala) | 19 | 1 | Lccimio (u, ins) |
| Vardorn (vardorn) | 10 | 1 | Luv-zhise (u, ins) |
| Selmoth (selmoth) | 13 | 1 | Lusteli (u, ins) |
| Corduma (corduma) | 4 | 1 | Cursed Lands (c, ins) |
| Kennhrim (kennhrim) | 1 | 1 | Dulo-Dulo (c, ins) |

## Island labels not carried (isle_missing)

| name | type | conf | map_x | map_y | px | py | holder |
|---|---|---|---|---|---|---|---|
| Crepon Islands | island_group | confirmed | 0.36364 | 0.29031 | 1862 | 743 | wild |
| Peledor | island | confirmed | 0.68793 | 0.20799 | 3522 | 532 | wild |
| Seite Islands | island_group | confirmed | 0.09834 | 0.57592 | 503 | 1474 | wild |
| ... island | island | uncertain | 0.03513 | 0.616 | 180 | 1577 | wild |
| Tined | island | uncertain | 0.04507 | 0.67414 | 231 | 1726 | wild |
| Halenor | island | uncertain | 0.05028 | 0.6702 | 257 | 1716 | wild |
| Surla Islands | island_group | confirmed | 0.07586 | 0.68573 | 388 | 1755 | wild |
| Li | island | confirmed | 0.08406 | 0.66928 | 430 | 1713 | wild |
| ... red island | island | uncertain | 0.05617 | 0.58843 | 288 | 1506 | wild |
| Belonton Islands | islands | confirmed | 0.46821 | 0.50762 | 2397 | 1299 | wild |
| Goldoroth Islands | islands | confirmed | 0.51096 | 0.52506 | 2616 | 1344 | wild |
| Ancha | island | confirmed | 0.42249 | 0.36029 | 2163 | 922 | wild |
| Long Islands | islands | confirmed | 0.45547 | 0.39178 | 2332 | 1003 | wild |
| The Rice Islands | islands | confirmed | 0.08414 | 0.62652 | 431 | 1604 | wild |
| Ihuy Islands | islands | uncertain | 0.07715 | 0.75089 | 395 | 1922 | wild |
| Soyano Islands | islands | confirmed | 0.07587 | 0.7123 | 388 | 1823 | wild |
| Sepsei | island | uncertain | 0.08906 | 0.69991 | 456 | 1792 | wild |
| Iui | island | uncertain | 0.0964 | 0.70743 | 494 | 1811 | wild |
| Hu | island | confirmed | 0.09607 | 0.7164 | 492 | 1834 | wild |
| Le | island | uncertain | 0.09195 | 0.72092 | 471 | 1846 | wild |
| C | island | confirmed | 0.09379 | 0.73119 | 480 | 1872 | wild |
| Ri | island | confirmed | 0.09808 | 0.73787 | 502 | 1889 | wild |
| Sus | island | confirmed | 0.09271 | 0.74473 | 475 | 1906 | wild |
| Heuj | island | uncertain | 0.08435 | 0.73357 | 432 | 1878 | wild |
| South Ihuy | island | uncertain | 0.08724 | 0.76767 | 447 | 1965 | wild |
| Armic | island | confirmed | 0.09268 | 0.76928 | 475 | 1969 | wild |
| Reppe | island | uncertain | 0.09731 | 0.7719 | 498 | 1976 | wild |
| Hel | island | confirmed | 0.10477 | 0.76824 | 536 | 1967 | wild |
| Goldoroth Islands | islands | confirmed | 0.49354 | 0.52265 | 2527 | 1338 | wild |
| Land of the Sun | island | confirmed | 0.13759 | 0.89602 | 704 | 2294 | wild |
| Nether | island | confirmed | 0.60898 | 0.9263 | 3118 | 2371 | wild |
| Netherbus Island | island | uncertain | 0.57101 | 0.9317 | 2924 | 2385 | wild |
| Tonda Rand Islands | islands | uncertain | 0.62394 | 0.91849 | 3195 | 2351 | wild |

## Mountain and volcano labels with positions

| name | type | conf | map_x | map_y | px | py | nearest holder |
|---|---|---|---|---|---|---|---|
| Huk | mountain_range | uncertain | 0.06187 | 0.16647 | 317 | 426 | Coldor |
| Frozen Mountains | mountain_range | uncertain | 0.14604 | 0.013 | 748 | 33 | Zhagrask |
| Seteno Mountains | mountain_range | confirmed | 0.19131 | -0.03709 | 980 | -95 | Zhagrask |
| Isengar Mountains | mountain_range | uncertain | 0.19994 | 0.1205 | 1024 | 308 | Pertolor |
| Icy Mountains | mountain_range | confirmed | 0.07886 | 0.21079 | 404 | 540 | Coldor |
| Coldor Mountains | mountain_range | confirmed | 0.19861 | 0.30732 | 1017 | 787 | Worlond |
| Cold Mountains | mountain_range | confirmed | 0.3499 | 0.15102 | 1791 | 387 | Ghaahu |
| Erg | mountain_range | confirmed | 0.14854 | 0.45208 | 761 | 1157 | Thenon |
| North Mountain | mountain | uncertain | 0.18713 | 0.46265 | 958 | 1184 | Lothoro |
| South Mountain | mountain | confirmed | 0.18692 | 0.47205 | 957 | 1208 | Lothoro |
| Herlitz Mountains | mountain_range | confirmed | 0.183 | 0.49201 | 937 | 1260 | Brundahrim |
| Dusty Mountains | mountain_range | confirmed | 0.17619 | 0.53508 | 902 | 1370 | Sarudon |
| Soot Hills | hills | uncertain | 0.18424 | 0.5386 | 943 | 1379 | Buldor |
| Black Hills | hills | confirmed | 0.14275 | 0.6216 | 731 | 1591 | Tumm-Melk |
| Fog Mountains | mountain_range | confirmed | 0.21045 | 0.49279 | 1078 | 1262 | Canako |
| Eye Mountains | mountain_range | confirmed | 0.20591 | 0.50101 | 1054 | 1283 | Canako |
| Ergo | mountain_range | confirmed | 0.22593 | 0.44816 | 1157 | 1147 | Gromkerm |
| Bolpor Mountains | mountain_range | confirmed | 0.24409 | 0.4693 | 1250 | 1201 | Saopon |
| Boldor Mountains | mountain_range | confirmed | 0.23522 | 0.51393 | 1204 | 1316 | Saopon |
| ... Mountains | mountain_range | uncertain | 0.29072 | 0.61843 | 1488 | 1583 | Varnondor |
| Relendion | mountain_range | uncertain | 0.54453 | 0.24377 | 2788 | 624 | wild |
| Loron | mountain_range | confirmed | 0.56552 | 0.31547 | 2895 | 808 | Heodwa |
| Green Hills | hills | uncertain | 0.56042 | 0.34475 | 2869 | 883 | Raggar |
| Wokla | mountain_range | uncertain | 0.55566 | 0.41837 | 2845 | 1071 | wild |
| High Mountains | mountain_range | confirmed | 0.57008 | 0.37891 | 2919 | 970 | Lerendor |
| Loso Mountains | mountain_range | uncertain | 0.57291 | 0.3468 | 2933 | 888 | Heodwa |
| Wely Mountains | mountain_range | confirmed | 0.58176 | 0.35588 | 2979 | 911 | Lomkerm |
| Fair Mountains | mountain_range | confirmed | 0.59014 | 0.36704 | 3022 | 940 | Lerendor |
| Solondor Mountains | mountain_range | confirmed | 0.5816 | 0.42242 | 2978 | 1081 | wild |
| Etonia Mountains | mountain_range | confirmed | 0.60123 | 0.34211 | 3078 | 876 | Pertawn |
| Renann Mountains | mountain_range | uncertain | 0.59638 | 0.39409 | 3053 | 1009 | R'en |
| ... Mountains | mountain_range | uncertain | 0.61592 | 0.38968 | 3154 | 998 | R'en |
| Panasa | mountain_range | confirmed | 0.0635 | 0.53399 | 325 | 1367 | wild |
| Adel Mountains | mountain_range | confirmed | 0.0634 | 0.55924 | 325 | 1432 | Lyktovordai |
| Zuman Uplands | uplands | confirmed | 0.07228 | 0.57546 | 370 | 1473 | Kapovordai |
| Benan Mountains | mountain_range | confirmed | 0.05231 | 0.60349 | 268 | 1545 | wild |
| Hapos Mountains | mountain_range | confirmed | 0.10056 | 0.61137 | 515 | 1565 | Raerby |
| Raerby Mountains | mountain_range | confirmed | 0.09515 | 0.62295 | 487 | 1595 | Urbolon |
| Goldoroth Volcano | volcano | confirmed | 0.48053 | 0.44657 | 2460 | 1143 | Burnikit |
| Goldoroth Mountains | mountains | confirmed | 0.47666 | 0.49165 | 2441 | 1259 | Belonton |
| Hills of Dark | mountains | confirmed | 0.52216 | 0.45987 | 2673 | 1177 | Skragdurg |
| Crown Mountains | mountains | confirmed | 0.62434 | 0.48594 | 3197 | 1244 | Aenor |
| Morgan Mountains | mountains | confirmed | 0.64811 | 0.44551 | 3318 | 1140 | Glimrik |
| Seco Mountains | mountains | uncertain | 0.65435 | 0.45467 | 3350 | 1164 | Glimrik |
| Hiloff Rim | mountains | uncertain | 0.54144 | 0.54181 | 2772 | 1387 | Aenor |
| Grano | mountains | confirmed | 0.5741 | 0.60367 | 2939 | 1545 | Olodor |
| Gigantic Mountains | mountains | confirmed | 0.6299 | 0.62844 | 3225 | 1609 | Dolmahrim |
| Crown Mountains | mountains | confirmed | 0.65093 | 0.62201 | 3333 | 1592 | wild |
| Dragon Mountain | mountains | confirmed | 0.66066 | 0.66459 | 3383 | 1701 | Kennhrim |
| Magic Mountains | mountains | confirmed | 0.66638 | 0.61534 | 3412 | 1575 | Kingson |
| The Grey Hills | mountains | confirmed | 0.60043 | 0.66683 | 3074 | 1707 | Tazon |
| Militiv Mountains | mountains | uncertain | 0.96253 | 0.63231 | 4928 | 1619 | Ostoroth |
| Pego Mountains | mountains | confirmed | 0.90184 | 0.90547 | 4617 | 2318 | Rhachia |
| Furanow Hills | mountains | confirmed | 0.77774 | 0.83647 | 3982 | 2141 | Kethria |
| Wide Mountains | mountains | confirmed | 0.62136 | 0.5896 | 3181 | 1509 | Hunhun |
| Great Volcano | volcano | confirmed | 0.10866 | 0.72796 | 556 | 1864 | wild |
| Goldoroth Mountains | mountains | confirmed | 0.47633 | 0.49117 | 2439 | 1257 | Belonton |
| Good Volcanoes | volcanoes | confirmed | 0.13169 | 0.85454 | 674 | 2188 | wild |
| Sun Mountains | mountains | confirmed | 0.10137 | 0.91058 | 519 | 2331 | wild |
| Sukro Mountains | mountains | uncertain | 0.11524 | 0.93208 | 590 | 2386 | wild |
| Hotstar | mountains | uncertain | 0.09041 | 0.92536 | 463 | 2369 | wild |
| Mirolon Mountains | mountains | confirmed | 0.65591 | 0.78109 | 3358 | 2000 | wild |
| Nan Mountains | mountains | confirmed | 0.60361 | 0.79991 | 3090 | 2048 | wild |
| Gelcon Mountains | mountains | uncertain | 0.67247 | 0.81094 | 3443 | 2076 | Mirolon |
| Demonic Mountains | mountains | confirmed | 0.58844 | 0.8763 | 3013 | 2243 | Puvulan |
| Hill of Wo | mountains | uncertain | 0.58945 | 0.8715 | 3018 | 2231 | Puvulan |
| Nether Mountains | mountains | confirmed | 0.61363 | 0.8863 | 3142 | 2269 | Nezer |
| Mountains | mountains | confirmed | 0.6132 | 0.8955 | 3140 | 2292 | Nezer |
| Nether Mountains | mountains | confirmed | 0.6251 | 0.9063 | 3201 | 2320 | Roka's Domain |
| Herrodon Mountains | mountains | confirmed | 0.68686 | 0.3587 | 3517 | 918 | Teste |
| Lustras Hills | mountains | confirmed | 0.68777 | 0.38571 | 3521 | 987 | Teste |
| Magic Mountains | mountains | confirmed | 0.67556 | 0.49503 | 3459 | 1267 | The Mukrom Galleries |
| Hiloron Mountains | mountains | uncertain | 0.67324 | 0.38456 | 3447 | 984 | Herrodon |
| Dragon's Mountain | mountains | confirmed | 0.66069 | 0.56684 | 3383 | 1451 | Rikskrit |
| Cursed Mountains | mountains | confirmed | 0.66238 | 0.63364 | 3391 | 1622 | Burrikkrit |
| Giant Mountains | mountains | confirmed | 0.66938 | 0.61547 | 3427 | 1576 | Skribik |
| Herez Hills | mountains | uncertain | 0.64462 | 0.64835 | 3300 | 1660 | Yavieth |
| Zilin Hills | mountains | confirmed | 0.69172 | 0.72132 | 3542 | 1847 | Brogmar |
| Nerdol Mountains | mountains | uncertain | 0.78941 | 0.82295 | 4042 | 2107 | Kethria |
| Mountains of Fire | mountains | confirmed | 0.77463 | 0.79094 | 3966 | 2025 | Kethria |
| Sedo Mountain | mountains | confirmed | 0.77618 | 0.73759 | 3974 | 1888 | Kethria |

## Transform quality

Sheet transforms were fitted from name-matched pairs: labels whose names match a point entry (sites, places, volcanoes, passes, or names.json entries with at) in aoaz.geography.json or aoaz.names.json. Sea, river, forest and similar labels were excluded from the pairs because their named points are not reliable anchors. Residuals are in game pixels on 5120 x 2560.

| sheet | method | pairs | inliers | median px | formula median px | rms px |
|---|---|---|---|---|---|---|
| risle | formula | 1 | 1 | 25.7 | 25.7 | n/a |
| dead | formula | 8 | 8 | 25.7 | 25.7 | n/a |
| dark | formula | 5 | 5 | 38.6 | 38.6 | n/a |
| tritons | formula | 13 | 13 | 42.5 | 42.5 | n/a |
| sun | affine_fit | 7 | 7 | 37.1 | n/a | 47.9 |
| edv | formula | 2 | 2 | 42.6 | 42.6 | n/a |
| north | affine_fit | 6 | 6 | 12.7 | 43.1 | 14.8 |
| middle | affine_fit | 11 | 9 | 48.6 | 121.9 | 61.4 |
| mag | affine_fit | 10 | 10 | 47.0 | 129.4 | 55.4 |
| west | formula | 4 | 4 | 105.2 | 105.2 | n/a |
| cold | affine_fit | 10 | 10 | 103.8 | 213.9 | 103.7 |
| east | formula | 14 | 14 | 157.0 | 157.0 | n/a |

Quality: north, middle, mag and dead are good (median under 50 px). Tritons, dark, edv, risle and west are fair to weak (median 40 to 105 px; dark and west rely on few pairs). Cold (104 px) and east (157 px) are weak: a label there can sit one or two states away from the drawn spot. The sun sheet has only an affine in sheets.json with no anchor; its fitted affine has a median of 89.5 px on 7 inliers. Treat isle_missing and inside results on cold, east, west and sun as provisional. Plausibility checks: the 15-pixel land test uses the bitmap, and state centroids in ownership_v2.json lie in their own state for 374 of 400 sampled states, which confirms the bitmap row order.

## Top 40 notable uncarried labels

| # | name | type | conf | px, py | today holder |
|---|---|---|---|---|---|
| 1 | Cold Lands of Erdae | land_region | confirmed | 1269, -226 | wild |
| 2 | Uplands of Ice | land_region | confirmed | 1345, -4 | wild |
| 3 | Yeti Shallows | land_region | confirmed | 1590, 838 | wild |
| 4 | Mustnom | land_region | confirmed | 2973, 1123 | wild |
| 5 | Poolho Cold Lands | land_region | confirmed | 296, 1332 | wild |
| 6 | Tritons Purasula | land_region | uncertain | 136, 1562 | wild |
| 7 | Tei | region | confirmed | 448, 1911 | wild |
| 8 | Ofos | region | confirmed | 540, 1934 | wild |
| 9 | The Lunts | region | uncertain | 526, 1910 | wild |
| 10 | Lands of Elvana | region | confirmed | 654, 2242 | wild |
| 11 | Elvini | region | confirmed | 685, 2268 | wild |
| 12 | Beforelands of Gulia | region | confirmed | 500, 2340 | wild |
| 13 | Menga | region | confirmed | 543, 2314 | wild |
| 14 | Sunhot Grasslands | region | confirmed | 550, 2366 | wild |
| 15 | Sono | region | confirmed | 583, 2308 | wild |
| 16 | Sunny | region | confirmed | 630, 2323 | wild |
| 17 | Via | region | confirmed | 671, 2323 | wild |
| 18 | Lands of Igara | region | confirmed | 669, 2342 | wild |
| 19 | Sulestie | region | uncertain | 698, 2361 | wild |
| 20 | Flame | region | confirmed | 517, 2428 | wild |
| 21 | Sali | region | confirmed | 499, 2403 | wild |
| 22 | Sunhot Gate | region | uncertain | 564, 2430 | wild |
| 23 | Him | region | confirmed | 429, 2392 | wild |
| 24 | Dein Lands | region | confirmed | 475, 2426 | wild |
| 25 | Deadlands of Vez | region | confirmed | 3078, 2231 | wild |
| 26 | Lengoli | region | uncertain | 3754, 1804 | wild |
| 27 | Modhi Rodirik | region | uncertain | 3335, 1001 | wild |
| 28 | Crepon Islands | island_group | confirmed | 1862, 743 | wild |
| 29 | Peledor | island | confirmed | 3522, 532 | wild |
| 30 | Seite Islands | island_group | confirmed | 503, 1474 | wild |
| 31 | Surla Islands | island_group | confirmed | 388, 1755 | wild |
| 32 | Li | island | confirmed | 430, 1713 | wild |
| 33 | Belonton Islands | islands | confirmed | 2397, 1299 | wild |
| 34 | Goldoroth Islands | islands | confirmed | 2616, 1344 | wild |
| 35 | Ancha | island | confirmed | 2163, 922 | wild |
| 36 | Long Islands | islands | confirmed | 2332, 1003 | wild |
| 37 | The Rice Islands | islands | confirmed | 431, 1604 | wild |
| 38 | Soyano Islands | islands | confirmed | 388, 1823 | wild |
| 39 | Hu | island | confirmed | 492, 1834 | wild |
| 40 | C | island | confirmed | 480, 1872 | wild |

## Seen on the original map but not on today's map

Read-only look at docs/lore/vault/Maps/Fourth Age - Erdae (reference).png, which is private; nothing was copied or drawn from it. Coordinates are my estimates by eye: the original is taken to span the whole game map (scale 2.55 from the displayed picture to 5120 x 2560 pixels), the error is roughly ±40 px, and the alignment against the scan was not verified. Sizes are approximate.

| feature | kind | approx px, py | approx size px | note |
|---|---|---|---|---|
| Road to the Nether: chain of small isles north-east of the North Lands, running toward Zol's Mistake | isle chain | 2750-4600, 400-840 | 50-120 each | about a dozen isles in a broken line; Volgan's isle at the start of the chain is the dark patch below |
| Volgan's isle (dark brown isle, the start of the Road to the Nether) | isle | 3162-3519, 650-765 | 360 x 115 | the owner calls this isle Volgan's; the data name Vez belongs to a different isle |
| Small isle west of the Middle Lands, near the Dark Lands | single isle | 2341, 1466 | 50 x 25 | not labelled in the scan |
| Small isle group south of the Dark Lands grey patch (north-east of Middle Lands) | isle group | 3170-3450, 1000-1040 | 100-200 x 40 | small grey isles, possibly the north-east realm outline |
| Isle chain in the Islands of the South, north-west part | isle chain | 1836-2091, 1874-2244 | 40-90 each | several small isles in a loose line |
| Isle chain in the Islands of the South, south-east part | isle chain | 969-1530, 2384-2448 | 40-120 each | small isles south-west of Sunhot |
| Single grey isle south of the Dead Lands strip | single isle | 2907, 2180 | 60 x 40 | small grey isle |
| Ridge line enclosing the small realm north of the Middle Lands | hill line | 2990-3290, 780-890 | 300 x 40 | grey hill line, a candidate outline for a small realm |
| Purple Mountain | named peak | not identifiable | n/a | no purple peak is visible on the original picture at this scale; check the scan crop before placing |
| Netherrous Isle, isles in the Rift, isles of the Dark Lands | named isles | not identifiable | n/a | these names are not readable on the picture; check the owner's scan crop before placing |

Caveats: the owner's scan has the full set of isles; this list is the first pass by eye and misses many of the smallest. The Nether isle labelled in the data sits near (3118, 2371); I did not verify the chain against it.

# Roster additions (map rebuild M11, K94 and K96)

Written by `tools/migrations/roster_additions.mjs`. The rows are in `tools/content/data/world/roster.json` under `additions`, not `realms`: the builder makes a full country package for every realm, and these have no flag, culture, faith, history or focus tree yet. Each moves to `realms` once its content exists, and M11 places it on the map then. Tags avoid vanilla tags and script words, ZIN's own, and every tag of the sibling local mods and installed Workshop mods; names pass the names generator's banned-word filter. Seats are world pixels on the 5,120 x 2,560 frame.

Counts: 122 realms of K94 and 17 of the drawn regions (K96), 139 in all; the roster grows from 155 to 294 realms, 369 tags with the dynamic ones (the engine's limit is 439).

## K94 realms

| Tag | Name | Kind | Region | Place | Seat | States | Behaviour | Overlord |
| --- | --- | --- | --- | --- | --- | ---: | --- | --- |
| SRR | Sorrolo | gnomes | middle_lands | Stone Forest by Deodolor | Stone Forest (3005, 1489) | 1 | T |  |
| BEK | Brekund | dwarves | middle_lands | Giant Mountains' west face above Herez | Herez (3326, 1829) | 1 | V AEN | aenor |
| RHV | Rhavoth | Kuthar | middle_lands | Grey Hills barrow-field (claims Herez; a lesser Kalioth crown) | Herez (3326, 1829) | 1 | H |  |
| TLS | Talsel | Taxum | middle_lands | the Stone Forest (crown scholars, secretly Elzon's remnant) | Stone Forest (3005, 1489) | 1 | V AEN then X | aenor |
| ETZ | Etzurrin | Ulazek | middle_lands | Saeton Swamp | Saeton Swamp (3069, 1647) | 1 | T |  |
| OTR | Otkrag | Venkir | middle_lands | outer Hiloff Rim cliffs | to seat in M11 | 1 | R |  |
| KRR | Korrazek | Tzurkan | middle_lands | Cursed Lands gullies by the South Pass | Cursed Lands (3336, 1774) | 1 | H |  |
| KAU | Kaurnolk | Rudthel | middle_lands | Semi Sea under the Organ foothills | to seat in M11 | 1 | H |  |
| UKA | Ukhazorr | Tzorrin | middle_lands | Tinta Hills on Aenor Isle | Tinta (2719, 1444) | 1 | H |  |
| NOH | Noloreh | Esiroth | middle_lands | the Noloreh march south-east of the Hunhun Downs | Noloreh (2945, 1593) | 2 | R |  |
| VRD | Verdahil | Chorwyn | middle_lands | Konori Heights | Konori (3183, 1252) | 1 | R |  |
| SUL | Sulbael | Chalgwyn | middle_lands | Safeton Wood | Safeton (3006, 1686) | 1 | V AEN | aenor |
| VAE | Vaemur | Streimai | middle_lands | Dumgil isle | to seat in M11 | 1 | R |  |
| LMK | Lomkerm | dwarves | north_lands | Wely and Fair ring | to seat in M11 | 2 | V LER | lerendor |
| HOT | Horrost | dwarves | north_lands | Loron Mountains | to seat in M11 | 1 | H |  |
| MGG | Moggrum | trolls | north_lands | Dwarc Forest | Dwarc Forest (3003, 837) | 1 | R |  |
| NUH | Nuhihal | yeti | north_lands | snows of Lerendor's North | to seat in M11 | 1 | H |  |
| SEU | Sessur | Gwyrrith | north_lands | Eekedor Reeds | Eekedor (3103, 922) | 1 | T |  |
| NLK | Neelkarun | Rudthel | north_lands | Etonia ridge above R'en | R'en (3100, 1006) | 1 | H |  |
| NIM | Nimdol | Rundhrem | north_lands | Mina's ore hills | to seat in M11 | 1 | T |  |
| DRN | Dransel | Selaar | north_lands | east Swy Forest | Swy Forest (2878, 910) | 1 | H |  |
| ISD | Isdun | Iselwen | north_lands | Eagle Forest | Eagle Forest (2929, 997) | 1 | T |  |
| KNO | Knorskar | Kuthar | north_lands | Deelor isle | to seat in M11 | 1 | H |  |
| HLL | Hullbrum | trolls | cold_lands | Olsuaon Massif | Olsuaon (707, 219) | 2 | R |  |
| VST | Vestmurt | Koldrok | cold_lands | glacier valleys below the Icy crest | to seat in M11 | 2 | R |  |
| VRH | Vorheul | Kuthar | cold_lands | the north snowfields toward the Roof Cliffs (the K87 wasteland realm: the oldest Sunfields barrows) | to seat in M11 | 3 | H |  |
| TRR | Torrum | Koldrok | cold_lands | below the Fearno crest | Fearno (1608, 459) | 1 | R |  |
| HII | Hiimarhu | yeti | cold_lands | the Cold Mountains' north arc | to seat in M11 | 1 | H |  |
| ORN | Oraunos | Tiruun | cold_lands | above Austklev | to seat in M11 | 1 | T |  |
| DNT | Dountumm | Rundhrem | cold_lands | Hendair Hills | Hendair (723, 601) | 1 | V CLD | coldor |
| SAE | Saenntarv | Selaar | cold_lands | Austklev's coast forest | ... Forest (415, 1564) | 1 | H |  |
| ULV | Ulvark | Ulvkarn | cold_lands | east Worlond Forest | Worlond Forest (1092, 846) | 1 | R |  |
| GLM | Glimzit | goblins | cold_lands | western Coldor glens | Coldor (840, 558) | 1 | T |  |
| HLG | Halgloch | Chalgwyn | cold_lands | the Cold Tarn | to seat in M11 | 1 | H |  |
| VID | Vindklev | Venkir | cold_lands | Braenndor isle | to seat in M11 | 1 | R |  |
| VAT | Vatolt | Streimai | cold_lands | Lochvait isle | to seat in M11 | 1 | T |  |
| SMP | Sempos | Gektor | west_lands | Corogon Highlands | Corogon (1235, 1460) | 1 | T |  |
| DSK | Daskund | dwarves | west_lands | Fog and Eye western peaks | to seat in M11 | 1 | V BLD | buldor |
| PEK | Pellkith | Gwyrrith | west_lands | Kulolo Fen | to seat in M11 | 1 | R |  |
| MRW | Morwelc | Ulazek | west_lands | Papz Swamp | Papz Swamp (1267, 1416) | 1 | T |  |
| WEL | Welce-Gwit | Chalgwyn | west_lands | Swamp Forests by the Herlitz | Swamp Forests (931, 1266) | 1 | T |  |
| BLU | Bethu-Lun | Chalgwyn | west_lands | Cologon Forest | Cologon Forest (1127, 1384) | 1 | H |  |
| ULW | Ulw-Moruk | Ulvkarn | west_lands | West Wood | to seat in M11 | 1 | R |  |
| TRW | Tarwe-Ligh | Chorwyn | west_lands | North Forests | North Forests (1190, 1170) | 1 | R |  |
| TUM | Tumm-Melk | Rundhrem | west_lands | Black Hills | Black Hills (751, 1590) | 1 | T |  |
| STE | Sterr-Chalwe | Iselwen | west_lands | Ergo highlands | to seat in M11 | 1 | T |  |
| MUD | Murth-Doun | Tzurkan | west_lands | Erg Mountains | to seat in M11 | 1 | H |  |
| MAS | Maruunos | Groonar | dark_lands | Giant Forest on the Giant River (the K66 giants) | Giant Forest (2661, 1115) | 2 | H |  |
| BAU | Brakurg | orcs | dark_lands | the Volcano Clans on the Fire-Mountain above Cocanoor, sworn to Goldoroth | Goldoroth (2444, 1209) | 1 |  | goldoroth |
| MSG | Mosgul | Ulazek | dark_lands | Dondor Fen | Dondor (2545, 1059) | 1 | T |  |
| WUL | Wulgruk | Ulvkarn | dark_lands | Dark Forests | Dark Forests (2672, 1055) | 1 | R |  |
| DUS | Duskit | goblins | dark_lands | by the Path of Dark | Path of Dark (2741, 1171) | 1 | R |  |
| SKU | Skurmash | Zhavesh | dark_lands | north rim of the Goldoroth Ash Fields | Goldoroth (2444, 1209) | 1 | H |  |
| NGH | Naghkrum | Kuthar | dark_lands | Nothingness Peninsula | to seat in M11 | 1 | H |  |
| NLD | Noaldel | Rudthel | dark_lands | inland of the Blackton coast | Blackton (2716, 1105) | 1 | H |  |
| GLL | The Gull Kingdom | Venkir | dark_lands | its drawn cliffs in Belonton's isles | Gull Kingdom (2564, 1278) | 1 | R |  |
| ABY | The Abyss | Roka's people | ember_lands | the Abyss floor | Abyss (3189, 2290) | 2 | H |  |
| NOQ | Noquis | Taxum | ember_lands | Unlo isle (Elzon's book of names) | Unlo (2953, 2306) | 1 | V PUV then X | puvulan |
| ZHA | Zhavokh | Zhavesh | ember_lands | Vokh-Gul and Vokh-Ashkar | to seat in M11 | 2 | V PUV | puvulan |
| KHR | Khrazael | Hoolshiin | ember_lands | Fornia isle | to seat in M11 | 1 | H |  |
| KRT | Krittik | goblins | ember_lands | east end of the Mirolon Mountains | The End (3876, 1197) | 1 | R |  |
| VNG | Vengaron | Venkir | ember_lands | Dolgarunon isle | to seat in M11 | 1 | R |  |
| MOH | Mohelin | Gwyrrith | ember_lands | east edge of the Great Swamp (Hiravorn's keepers) | to seat in M11 | 1 | T |  |
| ZHN | Zhen | arcanists | magical_lands | north foot of the Lozo Heights | to seat in M11 | 1 | T |  |
| MDK | Medek | dwarf goblins | magical_lands | Medek isle | Medek (3784, 777) | 1 | T |  |
| FIL | Filion | Nyelith | magical_lands | the Lost Lands under the Herrodon crest | Herrodon (3483, 1052) | 3 | H |  |
| ISM | Isemkei | Iselwen | magical_lands | the Magic Islands | Magic Islands (3844, 1316) | 1 | V MAG | magical_forest |
| THY | Thylumi | Lumwen | magical_lands | Mushroom Head | to seat in M11 | 1 | T |  |
| ZIL | Zilmora | Gwyrrith | magical_lands | Zilin Fens | to seat in M11 | 1 | V WOR | worshipdom |
| MIH | Mishaleth | Selaar | magical_lands | the Fallen Forest's south edge | to seat in M11 | 1 | V MAG | magical_forest |
| ILA | Ilathel | Meqqar | magical_lands | Lake Lozo | to seat in M11 | 1 | T |  |
| DLO | Dlomntod | Streimai | magical_lands | Dlomntod isle | Dlomntod (3603, 762) | 1 | R |  |
| AEL | Aelisiel | Chalgwyn | magical_lands | Zilin Forests | Zilin Forests (3501, 1749) | 1 | V WOR | worshipdom |
| NSH | Neshil | Venkir | magical_lands | Neshil isle | to seat in M11 | 1 | R |  |
| DAE | Darkhere | Ulvkarn | magical_lands | Forests of Darkhere | Forests of Darkhere (3423, 1715) | 1 | R |  |
| GHU | Ghurgorak | orcs with hired ogres | east_lands | western Reeto Heights | to seat in M11 | 2 | R |  |
| ERG | Ergos | devil | east_lands | Ergos caldera (holds the Ergos Throat) | to seat in M11 | 1 | H |  |
| BUU | Bruunar | Tiruun | east_lands | the Melty pocket (holds the Melty Pass) | to seat in M11 | 1 | T |  |
| BUD | Burndrik | goblins | east_lands | hot springs above the Hot Lake | to seat in M11 | 1 | T |  |
| MLM | Melmeq | Meqqar | east_lands | Hot Lake Reeds | to seat in M11 | 1 | T |  |
| NUR | Nurolena | Nuurlen | east_lands | Flaming Forests | Flaming Forests (4700, 1839) | 1 | T |  |
| KAA | Kaaloor | Ushkaal | east_lands | deep Obmi Jungle | Obmi Jungle (4305, 2107) | 1 | H |  |
| RAK | Rakhool | Suunaq | east_lands | Alodale Desert | Alodale Desert (4184, 1642) | 1 | R |  |
| NUA | Nurathis | Nurioth | east_lands | Rhachia Fires | to seat in M11 | 1 | X |  |
| DNR | Dunorum | Dunorar | east_lands | Drak Furnace | Drak (4920, 1827) | 1 | T |  |
| KHB | Khaarbaaz | Baazir | east_lands | Ernois Mountains | Ernois (4876, 1615) | 1 | R |  |
| RHM | Rhumarae | Esiroth | east_lands | southern Delbiz Grasslands | Delbiz Grasslands (4203, 1449) | 2 | V NRS | noris |
| BRZ | Barzoth | Kaar (iron) | east_lands | the Barzoth ruin by Erco's Kalioth | to seat in M11 | 1 | H |  |
| SHH | Sheekhadar | Koldrok | east_lands | Woqood Spires | Woqood (4616, 1292) | 1 | R |  |
| NUU | Nuurkhaar | Nurioth | east_lands | Reeto Fire spur | to seat in M11 | 1 | X |  |
| ZAA | Zaahduum | Kaar (sand) | south_lands | caves of the southern Noris Desert belt | Noris Desert (4461, 1682) | 2 | H |  |
| SHC | Shachihata | demon march | south_lands | the Line of Sun rim | Shachihata (3902, 2508) | 2 | H |  |
| ATS | Atssuun | Suunaq | south_lands | north margin of the dune sea | to seat in M11 | 1 | R |  |
| LBS | Lebshiin | Hoolshiin | south_lands | white dunes at the Hardtmuth foot | to seat in M11 | 1 | H |  |
| DWA | Dwaarqaad | Shemaar | south_lands | the sealed tomb plateau | to seat in M11 | 1 | H |  |
| ASH | Ashnuur | Nurioth | south_lands | vent valley under the Fire Mountain | to seat in M11 | 1 | R |  |
| YLK | Yaalkhoor | Tzurkan | south_lands | gorge-maze of the Noris Wadi | Noris (4246, 1849) | 1 | H |  |
| SEB | Selbaaz | Baazir | south_lands | Hardtmuth western foothills | to seat in M11 | 1 | T |  |
| LUN | The Lunts | goblins | lands_of_the_sun | Hol's Great Volcano | The Lunts (470, 2255) | 1 | R |  |
| HLS | Hailasang | Nurioth | lands_of_the_sun | the Good Volcanoes | to seat in M11 | 1 | T |  |
| ALN | Alangsol | Baazir | lands_of_the_sun | Sun Mountains | to seat in M11 | 1 | V GAA | gala |
| YAI | Yailanga | Esiroth | lands_of_the_sun | western Sun Grasslands | Sunhot Grasslands (551, 2514) | 2 | R |  |
| LAI | Laisura | Chorwyn | lands_of_the_sun | Hot Forest | ... Forest (415, 1564) | 1 | R |  |
| ILM | Ilamola | Meqqar | lands_of_the_sun | Sun Lake Shallows | to seat in M11 | 1 | T |  |
| STI | Sang Tilu | Streimai | lands_of_the_sun | Sang Tilu isle | to seat in M11 | 1 | T |  |
| SUK | Sukro | Dunorar | lands_of_the_sun | Sukro Mountains | to seat in M11 | 1 | T |  |
| TRY | Tariyyan | Venkir | lands_of_the_sun | Tariyyan isle | to seat in M11 | 1 | R |  |
| TAM | Tamoyyan | Streimai | islands_of_the_south |  | to seat in M11 | 1 | T |  |
| NIP | Nipalawun | Streimai | islands_of_the_south | Kamu Kolan isle | to seat in M11 | 1 | R |  |
| NGI | Ngiruwa | Nuurlen | islands_of_the_south | Light Forests of Yang | Light Forests of Yang (1640, 1950) | 1 | T |  |
| KOA | Korasuna | Meqqar | islands_of_the_south | Bukonyan lagoon | to seat in M11 | 1 | T |  |
| YAS | Yasohata | Venkir | islands_of_the_south | Yongka Sinya isle | to seat in M11 | 1 | R |  |
| NUW | Nuwanuwa | Gwyrrith | islands_of_the_south | Verde Mangroves | Verde (1281, 2022) | 1 | T |  |
| SUY | Suyotamo | Chalgwyn | islands_of_the_south | rain-grove of the Wide Mountains | to seat in M11 | 1 | T |  |
| RON | Rongayaso | Nurioth | islands_of_the_south | Lua the waking islet | to seat in M11 | 1 | H |  |
| PLH | Poolho | yeti | tritons_islands | a northern isle for the drawn Poolho | to seat in M11 | 1 | T |  |
| KTD | Kitodolwai | Venkir | tritons_islands |  | to seat in M11 | 1 | R |  |
| RFW | Rifaiwe | Streimai | tritons_islands | Margolohu isle | to seat in M11 | 1 | T |  |
| HAP | Hapos | Groonar | tritons_islands | Hapos Mountains on Raerby | Raerby (486, 1557) | 1 | H |  |
| STO | Sterrotumai | Kuthar | tritons_islands | Sterrotumai isle | to seat in M11 | 1 | H |  |
| AUO | Austoklevo | Ulazek | tritons_islands | Austoklevo isle | to seat in M11 | 1 | H |  |
| TTH | Tathai | Selaar | tritons_islands | Tath Forests on Adel | Adel (286, 1413) | 1 | H |  |

## Realms of the drawn regions (K96)

| Tag | Name | Drawn region | People (from) | Region | Overlord | States | Basis |
| --- | --- | --- | --- | --- | --- | ---: | --- |
| TIN | Tinton | Tinton | men (Kvittumm (KVI), which holds the land now) | cold_lands |  | 9 | Unplaced drawn label of the Cold Lands (cold_lands.md 2 names it only as the coast below the Icy Mountains). |
| RNB | Ronbo | Ronbo Grasslands | dwarves (Brundahrim (BRU), which holds the land now) | west_lands |  | 2 | The drawn Ronbo Grasslands below the Herlitz (west_lands.md 2), no realm. |
| HRN | Hornan's Kos | Hornan's Kos | men (Bloody Forest (BLO), which holds the land now) | middle_lands |  | 4 | Drawn label with no place yet (middle_lands.md 2.8). |
| ARO | Arcedor | Arcedor | men (Aenor (AEN), which holds the land now) | middle_lands | aenor | 3 | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead, 8 November). |
| LEI | Leimon | Leimon | men (Aenor (AEN), which holds the land now) | middle_lands | aenor | 4 | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead). |
| IFO | Infous | Infous | men (Klungori Guard (KLU), which holds the land now) | middle_lands | aenor | 3 | Drawn label with no place yet (middle_lands.md 2.8). |
| ERO | Eronola | Eronola | men (Aenor (AEN), which holds the land now) | middle_lands | aenor | 4 | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead). |
| DLD | Daldar | Daldar | gnomes (Olodor (OLO), which holds the land now) | middle_lands |  | 2 | Drawn region inside Aenor (middle_lands.md open question 7: related to Dardan?). |
| PRL | Perlona | Perlona | men (Noleksun (NOL), which holds the land now) | middle_lands | aenor | 2 | The lead's reading of 8 November (uncertain), the grey-green land between the Dragon Mountain and Noleksun. |
| ESI | Esiurth | Esiurth | men (Ostoroth (OST), which holds the land now) | east_lands |  | 9 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| LIO | Liotus | Lands of Liotus | men (Erco (ERC), which holds the land now) | east_lands |  | 32 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| SHN | Shindor | Shindor | men (Wahatud (WAH), which holds the land now) | south_lands |  | 12 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| HRD | Hardfich | Hardfich | men (Alerhia (ALR), which holds the land now) | east_lands |  | 6 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| TUO | Tumo | Tumo | men (Miaed (MIE), which holds the land now) | south_lands |  | 3 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| LUT | Luthuus | Luthuus | men (Alerhia (ALR), which holds the land now) | east_lands |  | 18 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| FII | Finingrenros | Finingrenros | men (Wahatud (WAH), which holds the land now) | south_lands |  | 8 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| MDH | Modhi Rodirik | Modhi Rodirik | elves (Dunelaeth (DNL), which holds the land now) | middle_lands |  | 5 | Unplaced drawn label of the Magical Lands (magical_lands.md open question 7). |

## Every named drawn region of 1500 px or more with no realm of its name

| Region | Kind | Sheet | Area px | Holder now | Outcome | Realm | Basis |
| --- | --- | --- | ---: | --- | --- | --- | --- |
| Olsuaon | land_region | cold | 7402 | POT | realm keeps it | POT | Portogalor's roster text names it. |
| Mp'E | land_region | cold | 53845 | PRT | realm keeps it | OMR | Omar's roster text names it. |
| Tinton | land_region | cold | 20414 | KVI | new realm | TIN | Unplaced drawn label of the Cold Lands (cold_lands.md 2 names it only as the coast below the Icy Mountains). |
| Frozen Lands of Coldor | land_region | cold | 55673 | CLD | realm keeps it | CLD | Coldor's roster text names it. |
| Worlond Forest | forest | cold | 7565 | WRL | realm keeps it | WRL | Worlond's roster text names it. |
| Yeti Shallows | land_region | cold | 34207 | WRL | realm keeps it | YEI | Yeti Lands's roster text names it. |
| Swamp Forests | forest | west | 6113 | THN | K94 realm | WEL | A K94 realm's place names it. |
| Ronbo Grasslands | grassland | west | 4626 | BRU | new realm | RNB | The drawn Ronbo Grasslands below the Herlitz (west_lands.md 2), no realm. |
| Black Hills | hills | west | 8824 | KRA | K94 realm | TUM | A K94 realm's place names it. |
| Cold Lands | land_region | west | 19898 | LAB | realm keeps it | FEA | Fearno's roster text names it. |
| North Forests | forest | west | 5990 | GRO | K94 realm | TRW | A K94 realm's place names it. |
| ... Island | island | west | 3802 | CRG | reading |  | The label is only partly read; the owner reads it first. |
| Tsh | land_region | west | 3019 | WEN | reading |  | The label is only partly read; the owner reads it first. |
| Agniy | land_region | north | 1793 | HEO | realm keeps it | HEO | Heodwa Lands's roster text names it. |
| Šodolôrō | island | edv | 16160 | ZOL | realm keeps it | ZOL | Zol's Mistake's roster text names it. |
| D...kth | island | edv | 2339 | ZOL | reading |  | The label is only partly read; the owner reads it first. |
| ... island | island | edv | 3650 | HRR | reading |  | The label is only partly read; the owner reads it first. |
| B...ntōo | island | edv | 4800 | ZOL | reading |  | The label is only partly read; the owner reads it first. |
| L... | land_region | edv | 14436 | ANE | reading |  | The label is only partly read; the owner reads it first. |
| Zuman Uplands | uplands | tritons | 2197 | LEN | realm keeps it | ADE | Adel's roster text names it. |
| Bredo | region | dark | 1669 | DRE | realm keeps it | DRE | Dreson's roster text names it. |
| Goldoroth Dead Lands | region | dark | 2280 | VES | realm keeps it | GOL | Goldoroth's own drawn land. |
| Dough Forest | forest | dark | 1661 | TRO | holder keeps it | TRO | A forest inside a realm stays its provinces and state names (lead rule 2). |
| Dark Forests | forest | dark | 3459 | DAK | realm keeps it | DAK | The Darks's roster text names it. |
| Dondor Forest | forest | dark | 2048 | BLK | realm keeps it | DND | Dondor's roster text names it. |
| Forest of Nothingness | forest | dark | 2201 | BLK | holder keeps it | BLK | A forest inside a realm (lead rule 2). |
| The Borderline of Giants | region | dark | 2331 | HOO | realm keeps it | HOO | Hoorunoron's roster text names it. |
| Giant Forest | forest | dark | 2640 | HOO | realm keeps it | HOO | Hoorunoron's roster text names it. |
| Fonoor Forest | forest | dark | 2720 | SKR | realm keeps it | SKR | Skragdurg's roster text names it. |
| Path of Dark | region | dark | 1604 | DUN | K94 realm | DUS | A K94 realm's place names it. |
| Hornan's Kos | region | middle | 9842 | BLO | new realm | HRN | Drawn label with no place yet (middle_lands.md 2.8). |
| Dewon Wood | forest | middle | 3434 | DNL | holder keeps it | DNL | A forest inside a realm (lead rule 2). |
| Kingdom Forests | forest | middle | 21074 | DNL | realm keeps it | DNL | Dunelaeth's roster text names it. |
| Arcedor | region | middle | 7573 | AEN | new realm | ARO | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead, 8 November). |
| Leimon | region | middle | 9469 | AEN | new realm | LEI | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead). |
| Infous | region | middle | 5698 | KLU | new realm | IFO | Drawn label with no place yet (middle_lands.md 2.8). |
| Eronola | region | middle | 8069 | AEN | new realm | ERO | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead). |
| Daldar | region | middle | 3393 | OLO | new realm | DLD | Drawn region inside Aenor (middle_lands.md open question 7: related to Dardan?). |
| Deodolor | region | middle | 5639 | KIL | realm keeps it | OLO | Olodor's roster text names it. |
| Stone Forest | forest | middle | 3838 | AEN | realm keeps it | OLO | Olodor's roster text names it. |
| Klinti Forests | forest | middle | 5247 | KIL | realm keeps it | KIL | Part of Kilinti (middle_lands.md 2). |
| Klinti | region | middle | 7396 | AEN | realm keeps it | KIL | Kilinti and the Kilinti Forests are one country (middle_lands.md 2; the roster realm Kilinti, a chartered dominion of Aenor). |
| Saeton Swamp | swamp | middle | 2483 | AEN | K94 realm | ETZ | A K94 realm's place names it. |
| Perlona | region | middle | 4530 | NOL | new realm | PRL | The lead's reading of 8 November (uncertain), the grey-green land between the Dragon Mountain and Noleksun. |
| Esiurth | region | east | 20641 | OST | new realm | ESI | Unused drawn label of the East Lands (east_lands.md open question 4). |
| Lands of Ostoroth | region | east | 2248 | OST | realm keeps it | OST | Ostoroth's roster text names it. |
| The Burning Lands of Ocellios | region | east | 14806 | OST | holder keeps it | OST | A reference name (east_lands.md 13). |
| Alodale Desert | desert | east | 19382 | DLB | K94 realm | RAK | A K94 realm's place names it. |
| Noris Desert | desert | east | 100483 | DLB | K94 realm | ZAA | A K94 realm's place names it. |
| Flaming Forests | forest | east | 36767 | STA | K94 realm | NUR | A K94 realm's place names it. |
| Morodor | region | east | 47899 | DRA | realm keeps it | ERC | Erco's roster text names it. |
| Avalon / The Red Lands | region | east | 4895 | ERC | holder keeps it | ERC | The vent field of the Red Lands (`volcano_avalon`, east_lands.md), a feature of its holder. |
| Unforgivable Lands | region | east | 21630 | MOS | holder keeps it | MOS | A name of belief and dread over the land of the realm holding it (east_lands.md 13). |
| Obmi Jungle | forest | east | 5192 | MOS | realm keeps it | OBM | Obmi's roster text names it. |
| Vodohool Forests | forest | east | 10019 | OBM | holder keeps it | OBM | A forest inside a realm (lead rule 2). |
| Upland of Lava | region | east | 7062 | RHA | holder keeps it | RHA | A reference name (east_lands.md 13). |
| Blozan Lands | region | east | 15608 | STA | realm keeps it | PLO | Plutondo's roster text names it. |
| Lands of Burning Men | region | east | 47853 | STA | holder keeps it | STA | A reference name (east_lands.md 13). |
| The Devil's Place | region | east | 35614 | STA | holder keeps it | STA | A reference name (east_lands.md 13). |
| Lands of Liotus | region | east | 71209 | ERC | new realm | LIO | Unused drawn label of the East Lands (east_lands.md open question 4). |
| Sunhot Desert | desert | east | 144629 | WAH | holder keeps it | WAH | The Sun Desert dune sea (south_lands.md; renamed by the owner on 19 October); its margins go to the Suunaq of K94. |
| Shindor | region | east | 26801 | WAH | new realm | SHN | Unused drawn label of the East Lands (east_lands.md open question 4). |
| Hardfich | region | east | 12771 | ALR | new realm | HRD | Unused drawn label of the East Lands (east_lands.md open question 4). |
| Tumo | region | east | 6325 | MIE | new realm | TUO | Unused drawn label of the East Lands (east_lands.md open question 4). |
| Shachihata | region | east | 13699 | MIE | K94 realm | SHC | A K94 realm's place names it. |
| Luthuus | region | east | 38720 | ALR | new realm | LUT | Unused drawn label of the East Lands (east_lands.md open question 4). |
| Finingrenros | region | east | 16651 | WAH | new realm | FII | Unused drawn label of the East Lands (east_lands.md open question 4). |
| Sunhot Grasslands | region | sun | 1974 | LIG | K94 realm | YAI | A K94 realm's place names it. |
| Nimlol | region | dead | 1635 | NEZ | no realm |  | Dead Lands: no realm (K89, K94). |
| Dlomntod | island | mag | 7399 | ZOL | K94 realm | DLO | A K94 realm's place names it. |
| Medek | island | mag | 2414 | ZOL | K94 realm | MDK | A K94 realm's place names it. |
| Sacomananos | region | mag | 9840 | ZOL | wild land |  | The krors' Lustras Hills, unowned (K94 hosted beings; magical_lands.md 9). |
| Fallen Forest | forest | mag | 15043 | LCC | realm keeps it | MAG | Magical Forest's roster text names it. |
| Living Forest | forest | mag | 18984 | MAG | realm keeps it | MAG | Magical Forest's roster text names it. |
| Magic Islands | islands | mag | 18782 | LCC | K94 realm | ISM | A K94 realm's place names it. |
| Forests of Darkhere | forest | mag | 3341 | YAV | realm keeps it | BRR | Burrikkrit's roster text names it. |
| Zilin Forests | forest | mag | 2171 | WOR | K94 realm | AEL | A K94 realm's place names it. |
| Modhi Rodirik | region | mag | 10785 | DNL | new realm | MDH | Unplaced drawn label of the Magical Lands (magical_lands.md open question 7). |

## Content each new realm still needs (follow-ups)

Every row above needs all of these before it moves to `realms`; the lead schedules them.

1. People and culture: a game people for each new people id (`GAME_PEOPLE` in `tools/content/lib/roster.mjs`), a culture, a language for its names, a faith and a calendar.
2. Flag: heraldry and the three generated flags (`hoi4_imagegen`, family flag).
3. Ruler and characters: a leader, a portrait pool for its people, names.
4. History: the country file, colours (the map-colour rule), the start setup, the order of battle by its kind and behaviour.
5. Focus tree: the K94 kind's shared tree (creature_realms.md, Kinds) or the region's tree for a realm of men or elves.
6. AI: the behaviour code (H, R, T, V, X) as an AI strategy plan; the overlord's subject rules for a dominion.
7. Localisation: name, adjective, the people and kind names, the state and province names of its drawn region.
8. Map (M11): its drawn region as its land; a K94 realm marked "to seat" is placed by its place text.

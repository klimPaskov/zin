# Roster additions (map rebuild M11, K94 and K96)

Written by `tools/migrations/roster_additions.mjs`. All 139 rows have moved from `additions` to `realms` in `tools/content/data/world/roster.json` (`tools/migrations/promote_additions.mjs`), so the builder makes a full country package for each; M11 places them on the map. The table below lists the rows as they were decided. Tags avoid vanilla tags and script words, ZIN's own, and every tag of the sibling local mods and installed Workshop mods; names pass the names generator's banned-word filter. Seats are world pixels on the 5,120 x 2,560 frame.

Counts: 122 realms of K94 and 17 of the drawn regions (K96), 139 in all; the roster has 294 realms.

## K94 realms

| Tag | Name | Kind | Region | Place | Seat | States | Behaviour | Overlord | Culture, tongue, faith (W1) | Roots and sign |
| --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| SRR | Sorrolo | gnomes | middle_lands | Stone Forest by Deodolor | Stone Forest (3005, 1489) | 1 | T |  | holt_gnomes, gnomish, full_pot | proposed |
| BEK | Brekund | dwarves | middle_lands | Giant Mountains' west face above Herez | Herez (3326, 1829) | 1 | V AEN | aenor | wall_delvers, dwarvish, deep_reckoning | proposed |
| RHV | Rhavoth | Kuthar | middle_lands | Grey Hills barrow-field (claims Herez; a lesser Kalioth crown) | Herez (3326, 1829) | 1 | H |  | barrow_kings, alerhic, barrow_oath | proposed |
| TLS | Talsel | Taxum | middle_lands | the Stone Forest (crown scholars, secretly Elzon's remnant) | Stone Forest (3005, 1489) | 1 | V AEN then X | aenor | quiet_school, aenoran, quiet_office | proposed |
| ETZ | Etzurrin | Ulazek | middle_lands | Saeton Swamp | Saeton Swamp (3069, 1647) | 1 | T |  | bog_covens, ulazek, bog_due | proposed |
| OTR | Otkrag | Venkir | middle_lands | outer Hiloff Rim cliffs | to seat in M11 | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| KRR | Korrazek | Tzurkan | middle_lands | Cursed Lands gullies by the South Pass | Cursed Lands (3336, 1774) | 1 | H |  | maze_folk, tzurkan, the_centre | proposed |
| KAU | Kaurnolk | Rudthel | middle_lands | Semi Sea under the Organ foothills | to seat in M11 | 1 | H |  | blood_houses, aenoran, night_court | proposed |
| UKA | Ukhazorr | Tzorrin | middle_lands | Tinta Hills on Aenor Isle | Tinta (2719, 1444) | 1 | H |  | stone_gaze_mothers, orran, mothers_memory | proposed |
| NOH | Noloreh | Esiroth | middle_lands | the Noloreh march south-east of the Hunhun Downs | Noloreh (2945, 1593) | 2 | R |  | horse_folk, esiroth, open_grass | proposed |
| VRD | Verdahil | Chorwyn | middle_lands | Konori Heights | Konori (3183, 1252) | 1 | R |  | wild_revellers, chorwyn, wild_sanctuary | proposed |
| SUL | Sulbael | Chalgwyn | middle_lands | Safeton Wood | Safeton (3006, 1686) | 1 | V AEN | aenor | grove_keepers, chalgwyn, spring_keeping | proposed |
| VAE | Vaemur | Streimai | middle_lands | Dumgil isle | to seat in M11 | 1 | R |  | tide_dwellers, streimai, deep_kinship | proposed |
| LMK | Lomkerm | dwarves | north_lands | Wely and Fair ring | to seat in M11 | 2 | V LER | lerendor | north_delvers, dwarvish, deep_reckoning | proposed |
| HOT | Horrost | dwarves | north_lands | Loron Mountains | to seat in M11 | 1 | H |  | north_delvers, dwarvish, deep_reckoning | proposed |
| MGG | Moggrum | trolls | north_lands | Dwarc Forest | Dwarc Forest (3003, 837) | 1 | R |  | troll_tribes, trollish, stone_hunger | proposed |
| NUH | Nuhihal | yeti | north_lands | snows of Lerendor's North | to seat in M11 | 1 | H |  | yeti_clans, yetic, yeti_hum | proposed |
| SEU | Sessur | Gwyrrith | north_lands | Eekedor Reeds | Eekedor (3103, 922) | 1 | T |  | reed_serpents, gwyrrith, shed_skin | proposed |
| NLK | Neelkarun | Rudthel | north_lands | Etonia ridge above R'en | R'en (3100, 1006) | 1 | H |  | blood_houses, leren, night_court | proposed |
| NIM | Nimdol | Rundhrem | north_lands | Mina's ore hills | to seat in M11 | 1 | T |  | deep_moles, rundhrem, kind_dark | proposed |
| DRN | Dransel | Selaar | north_lands | east Swy Forest | Swy Forest (2878, 910) | 1 | H |  | antler_folk, selaar, the_shedding | proposed |
| ISD | Isdun | Iselwen | north_lands | Eagle Forest | Eagle Forest (2929, 997) | 1 | T |  | owl_sages, iselwen, kept_silence | proposed |
| KNO | Knorskar | Kuthar | north_lands | Deelor isle | to seat in M11 | 1 | H |  | barrow_kings, leren, barrow_oath | proposed |
| HLL | Hullbrum | trolls | cold_lands | Olsuaon Massif | Olsuaon (707, 219) | 2 | R |  | troll_tribes, trollish, stone_hunger | proposed |
| VST | Vestmurt | Koldrok | cold_lands | glacier valleys below the Icy crest | to seat in M11 | 2 | R |  | glacier_trolls, trollish, stone_hunger | proposed |
| VRH | Vorheul | Kuthar | cold_lands | the north snowfields toward the Roof Cliffs (the K87 wasteland realm: the oldest Sunfields barrows) | to seat in M11 | 3 | H |  | barrow_kings, coldic, barrow_oath | proposed |
| TRR | Torrum | Koldrok | cold_lands | below the Fearno crest | Fearno (1608, 459) | 1 | R |  | glacier_trolls, trollish, stone_hunger | proposed |
| HII | Hiimarhu | yeti | cold_lands | the Cold Mountains' north arc | to seat in M11 | 1 | H |  | height_yeti, yetic, yeti_hum | proposed |
| ORN | Oraunos | Tiruun | cold_lands | above Austklev | to seat in M11 | 1 | T |  | frost_giants, gigantic, giant_cairn | proposed |
| DNT | Dountumm | Rundhrem | cold_lands | Hendair Hills | Hendair (723, 601) | 1 | V CLD | coldor | deep_moles, rundhrem, kind_dark | proposed |
| SAE | Saenntarv | Selaar | cold_lands | Austklev's coast forest | to seat in M11 | 1 | H |  | antler_folk, selaar, the_shedding | proposed |
| ULV | Ulvark | Ulvkarn | cold_lands | east Worlond Forest | Worlond Forest (1092, 846) | 1 | R |  | moon_clans, coldic, moon_claim | proposed |
| GLM | Glimzit | goblins | cold_lands | western Coldor glens | Coldor (840, 558) | 1 | T |  | spring_warrens, goblin, warren_luck | proposed |
| HLG | Halgloch | Chalgwyn | cold_lands | the Cold Tarn | to seat in M11 | 1 | H |  | grove_keepers, chalgwyn, spring_keeping | proposed |
| VID | Vindklev | Venkir | cold_lands | Braenndor isle | to seat in M11 | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| VAT | Vatolt | Streimai | cold_lands | Lochvait isle | to seat in M11 | 1 | T |  | tide_dwellers, streimai, deep_kinship | proposed |
| SMP | Sempos | Gektor | west_lands | Corogon Highlands | Corogon (1235, 1460) | 1 | T |  | gektor_household, gunwaithic, none | proposed |
| DSK | Daskund | dwarves | west_lands | Fog and Eye western peaks | to seat in M11 | 1 | V BLD | buldor | west_delvers, dwarvish, deep_reckoning | proposed |
| PEK | Pellkith | Gwyrrith | west_lands | Kulolo Fen | to seat in M11 | 1 | R |  | reed_serpents, gwyrrith, shed_skin | proposed |
| MRW | Morwelc | Ulazek | west_lands | Papz Swamp | Papz Swamp (1267, 1416) | 1 | T |  | bog_covens, ulazek, bog_due | proposed |
| WEL | Welce-Gwit | Chalgwyn | west_lands | Swamp Forests by the Herlitz | Swamp Forests (931, 1266) | 1 | T |  | grove_keepers, chalgwyn, spring_keeping | proposed |
| BLU | Bethu-Lun | Chalgwyn | west_lands | Cologon Forest | Cologon Forest (1127, 1384) | 1 | H |  | grove_keepers, chalgwyn, spring_keeping | proposed |
| ULW | Ulw-Moruk | Ulvkarn | west_lands | West Wood | to seat in M11 | 1 | R |  | moon_clans, gunwaithic, moon_claim | proposed |
| TRW | Tarwe-Ligh | Chorwyn | west_lands | North Forests | North Forests (1190, 1170) | 1 | R |  | wild_revellers, chorwyn, wild_sanctuary | proposed |
| TUM | Tumm-Melk | Rundhrem | west_lands | Black Hills | Black Hills (751, 1590) | 1 | T |  | deep_moles, rundhrem, kind_dark | proposed |
| STE | Sterr-Chalwe | Iselwen | west_lands | Ergo highlands | to seat in M11 | 1 | T |  | owl_sages, iselwen, kept_silence | proposed |
| MUD | Murth-Doun | Tzurkan | west_lands | Erg Mountains | to seat in M11 | 1 | H |  | maze_folk, tzurkan, the_centre | proposed |
| MAS | Maruunos | Groonar | dark_lands | Giant Forest on the Giant River (the K66 giants) | Giant Forest (2661, 1115) | 2 | H |  | stone_giants, gigantic, giant_cairn | proposed |
| BAU | Brakurg | orcs | dark_lands | the Volcano Clans on the Fire-Mountain above Cocanoor, sworn to Goldoroth | Goldoroth (2444, 1209) | 1 |  | goldoroth | volcano_clans, orcish, skull_fire | proposed |
| MSG | Mosgul | Ulazek | dark_lands | Dondor Fen | Dondor (2545, 1059) | 1 | T |  | bog_covens, ulazek, bog_due | proposed |
| WUL | Wulgruk | Ulvkarn | dark_lands | Dark Forests | Dark Forests (2672, 1055) | 1 | R |  | moon_clans, dondric, moon_claim | proposed |
| DUS | Duskit | goblins | dark_lands | by the Path of Dark | Path of Dark (2741, 1171) | 1 | R |  | goblin_warrens, goblin, warren_luck | proposed |
| SKU | Skurmash | Zhavesh | dark_lands | north rim of the Goldoroth Ash Fields | Goldoroth (2444, 1209) | 1 | H |  | ash_wraiths, orcish, binding_fire | proposed |
| NGH | Naghkrum | Kuthar | dark_lands | Nothingness Peninsula | to seat in M11 | 1 | H |  | barrow_kings, dondric, barrow_oath | proposed |
| NLD | Noaldel | Rudthel | dark_lands | inland of the Blackton coast | Blackton (2716, 1105) | 1 | H |  | blood_houses, dondric, night_court | proposed |
| GLL | The Gull Kingdom | Venkir | dark_lands | its drawn cliffs in Belonton's isles | Gull Kingdom (2564, 1278) | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| ABY | The Abyss | Roka's people | ember_lands | the Abyss floor | Abyss (3189, 2290) | 2 | H |  | abyss_folk, no tongue, none | proposed |
| NOQ | Noquis | Taxum | ember_lands | Unlo isle (Elzon's book of names) | Unlo (2953, 2306) | 1 | V PUV then X | puvulan | quiet_school, grave_rite, quiet_office | proposed |
| ZHA | Zhavokh | Zhavesh | ember_lands | Vokh-Gul and Vokh-Ashkar | to seat in M11 | 2 | V PUV | puvulan | ash_wraiths, infernal, binding_fire | proposed |
| KHR | Khrazael | Hoolshiin | ember_lands | Fornia isle | to seat in M11 | 1 | H |  | glass_born, hoolshiin, mirror_ward | proposed |
| KRT | Krittik | goblins | ember_lands | east end of the Mirolon Mountains | Mirolon (3452, 2025) | 1 | R |  | goblin_warrens, goblin, warren_luck | proposed |
| VNG | Vengaron | Venkir | ember_lands | Dolgarunon isle | to seat in M11 | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| MOH | Mohelin | Gwyrrith | ember_lands | east edge of the Great Swamp (Hiravorn's keepers) | to seat in M11 | 1 | T |  | reed_serpents, gwyrrith, shed_skin | proposed |
| ZHN | Zhen | arcanists | magical_lands | north foot of the Lozo Heights | to seat in M11 | 1 | T |  | zhen_arcanists, aenoran, none | proposed |
| MDK | Medek | dwarf goblins | magical_lands | Medek isle | Medek (3784, 777) | 1 | T |  | road_warrens, pack_tongue, road_due | proposed |
| FIL | Filion | Nyelith | magical_lands | the Lost Lands under the Herrodon crest | Herrodon (3483, 1052) | 3 | H |  | shore_ghosts, sylvan, held_breath | proposed |
| ISM | Isemkei | Iselwen | magical_lands | the Magic Islands | Magic Islands (3844, 1316) | 1 | V MAG | magical_forest | owl_sages, iselwen, kept_silence | proposed |
| THY | Thylumi | Lumwen | magical_lands | Mushroom Head | to seat in M11 | 1 | T |  | lantern_hive, lumwen, spore_bond | proposed |
| ZIL | Zilmora | Gwyrrith | magical_lands | Zilin Fens | to seat in M11 | 1 | V WOR | worshipdom | reed_serpents, gwyrrith, shed_skin | proposed |
| MIH | Mishaleth | Selaar | magical_lands | the Fallen Forest's south edge | to seat in M11 | 1 | V MAG | magical_forest | antler_folk, selaar, the_shedding | proposed |
| ILA | Ilathel | Meqqar | magical_lands | Lake Lozo | to seat in M11 | 1 | T |  | shell_folk, meqqar, empty_shell | proposed |
| DLO | Dlomntod | Streimai | magical_lands | Dlomntod isle | Dlomntod (3603, 762) | 1 | R |  | tide_dwellers, streimai, deep_kinship | proposed |
| AEL | Aelisiel | Chalgwyn | magical_lands | Zilin Forests | Zilin Forests (3501, 1749) | 1 | V WOR | worshipdom | grove_keepers, chalgwyn, spring_keeping | proposed |
| NSH | Neshil | Venkir | magical_lands | Neshil isle | to seat in M11 | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| DAE | Darkhere | Ulvkarn | magical_lands | Forests of Darkhere | Forests of Darkhere (3423, 1715) | 1 | R |  | moon_clans, aenoran, moon_claim | proposed |
| GHU | Ghurgorak | orcs with hired ogres | east_lands | western Reeto Heights | to seat in M11 | 2 | R |  | wild_holds + ogre_clans, orcish, hold_luck | proposed |
| ERG | Ergos | devil | east_lands | Ergos caldera (holds the Ergos Throat) | to seat in M11 | 1 | H |  | devil_bound, stabilic, none | proposed |
| BUU | Bruunar | Tiruun | east_lands | the Melty pocket (holds the Melty Pass) | to seat in M11 | 1 | T |  | frost_giants, gigantic, giant_cairn | proposed |
| BUD | Burndrik | goblins | east_lands | hot springs above the Hot Lake | to seat in M11 | 1 | T |  | spring_warrens, goblin, warren_luck | proposed |
| MLM | Melmeq | Meqqar | east_lands | Hot Lake Reeds | to seat in M11 | 1 | T |  | shell_folk, meqqar, empty_shell | proposed |
| NUR | Nurolena | Nuurlen | east_lands | Flaming Forests | Flaming Forests (4700, 1839) | 1 | T |  | moth_folk, nuurlen, flame_dance | proposed |
| KAA | Kaaloor | Ushkaal | east_lands | deep Obmi Jungle | Obmi Jungle (4305, 2107) | 1 | H |  | spider_brood, ushkaal, brood_due | proposed |
| RAK | Rakhool | Suunaq | east_lands | Alodale Desert | Alodale Desert (4184, 1642) | 1 | R |  | scorpion_nomads, suunaq, cold_moon | proposed |
| NUA | Nurathis | Nurioth | east_lands | Rhachia Fires | to seat in M11 | 1 | X |  | salamander_folk, nurioth, kindling | proposed |
| DNR | Dunorum | Dunorar | east_lands | Drak Furnace | Drak (4920, 1827) | 1 | T |  | forge_giants, gigantic, eye_fire | proposed |
| KHB | Khaarbaaz | Baazir | east_lands | Ernois Mountains | Ernois (4876, 1615) | 1 | R |  | roc_riders, baazir, egg_oath | proposed |
| RHM | Rhumarae | Esiroth | east_lands | southern Delbiz Grasslands | Delbiz Grasslands (4203, 1449) | 2 | V NRS | noris | horse_folk, esiroth, open_grass | proposed |
| BRZ | Barzoth | Kaar (iron) | east_lands | the Barzoth ruin by Erco's Kalioth | to seat in M11 | 1 | H |  | the_kaar, alerhic, none | proposed |
| SHH | Sheekhadar | Koldrok | east_lands | Woqood Spires | Woqood (4616, 1292) | 1 | R |  | glacier_trolls, trollish, stone_hunger | proposed |
| NUU | Nuurkhaar | Nurioth | east_lands | Reeto Fire spur | to seat in M11 | 1 | X |  | salamander_folk, nurioth, kindling | proposed |
| ZAA | Zaahduum | Kaar (sand) | south_lands | caves of the southern Noris Desert belt | Noris Desert (4461, 1682) | 2 | H |  | the_kaar, noric, none | proposed |
| SHC | Shachihata | demon march | south_lands | the Line of Sun rim | Shachihata (3902, 2508) | 2 | H |  | sun_rim_march, infernal, pact_rite | proposed |
| ATS | Atssuun | Suunaq | south_lands | north margin of the dune sea | to seat in M11 | 1 | R |  | scorpion_nomads, suunaq, cold_moon | proposed |
| LBS | Lebshiin | Hoolshiin | south_lands | white dunes at the Hardtmuth foot | to seat in M11 | 1 | H |  | glass_born, hoolshiin, mirror_ward | proposed |
| DWA | Dwaarqaad | Shemaar | south_lands | the sealed tomb plateau | to seat in M11 | 1 | H |  | lion_guardians, shemaar, sealed_word | proposed |
| ASH | Ashnuur | Nurioth | south_lands | vent valley under the Fire Mountain | to seat in M11 | 1 | R |  | salamander_folk, nurioth, kindling | proposed |
| YLK | Yaalkhoor | Tzurkan | south_lands | gorge-maze of the Noris Wadi | Noris (4246, 1849) | 1 | H |  | maze_folk, tzurkan, the_centre | proposed |
| SEB | Selbaaz | Baazir | south_lands | Hardtmuth western foothills | to seat in M11 | 1 | T |  | roc_riders, baazir, egg_oath | proposed |
| LUN | The Lunts | goblins | lands_of_the_sun | Hol's Great Volcano | The Lunts (470, 2255) | 1 | R |  | goblin_warrens, goblin, warren_luck | proposed |
| HLS | Hailasang | Nurioth | lands_of_the_sun | the Good Volcanoes | to seat in M11 | 1 | T |  | salamander_folk, nurioth, kindling | proposed |
| ALN | Alangsol | Baazir | lands_of_the_sun | Sun Mountains | to seat in M11 | 1 | V GAA | gala | roc_riders, baazir, egg_oath | proposed |
| YAI | Yailanga | Esiroth | lands_of_the_sun | western Sun Grasslands | Sunhot Grasslands (551, 2514) | 2 | R |  | horse_folk, esiroth, open_grass | proposed |
| LAI | Laisura | Chorwyn | lands_of_the_sun | Hot Forest | Hot Forest (469, 2523) | 1 | R |  | wild_revellers, chorwyn, wild_sanctuary | proposed |
| ILM | Ilamola | Meqqar | lands_of_the_sun | Sun Lake Shallows | to seat in M11 | 1 | T |  | shell_folk, meqqar, empty_shell | proposed |
| STI | Sang Tilu | Streimai | lands_of_the_sun | Sang Tilu isle | to seat in M11 | 1 | T |  | tide_dwellers, streimai, deep_kinship | proposed |
| SUK | Sukro | Dunorar | lands_of_the_sun | Sukro Mountains | to seat in M11 | 1 | T |  | forge_giants, gigantic, eye_fire | proposed |
| TRY | Tariyyan | Venkir | lands_of_the_sun | Tariyyan isle | to seat in M11 | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| TAM | Tamoyyan | Streimai | islands_of_the_south |  | to seat in M11 | 1 | T |  | tide_dwellers, streimai, deep_kinship | proposed |
| NIP | Nipalawun | Streimai | islands_of_the_south | Kamu Kolan isle | to seat in M11 | 1 | R |  | tide_dwellers, streimai, deep_kinship | proposed |
| NGI | Ngiruwa | Nuurlen | islands_of_the_south | Light Forests of Yang | Light Forests of Yang (1640, 1950) | 1 | T |  | moth_folk, nuurlen, flame_dance | proposed |
| KOA | Korasuna | Meqqar | islands_of_the_south | Bukonyan lagoon | to seat in M11 | 1 | T |  | shell_folk, meqqar, empty_shell | proposed |
| YAS | Yasohata | Venkir | islands_of_the_south | Yongka Sinya isle | to seat in M11 | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| NUW | Nuwanuwa | Gwyrrith | islands_of_the_south | Verde Mangroves | Verde (1281, 2022) | 1 | T |  | reed_serpents, gwyrrith, shed_skin | proposed |
| SUY | Suyotamo | Chalgwyn | islands_of_the_south | rain-grove of the Wide Mountains | to seat in M11 | 1 | T |  | grove_keepers, chalgwyn, spring_keeping | proposed |
| RON | Rongayaso | Nurioth | islands_of_the_south | Lua the waking islet | to seat in M11 | 1 | H |  | salamander_folk, nurioth, kindling | proposed |
| PLH | Poolho | yeti | tritons_islands | a northern isle for the drawn Poolho | to seat in M11 | 1 | T |  | yeti_clans, yetic, yeti_hum | proposed |
| KTD | Kitodolwai | Venkir | tritons_islands |  | to seat in M11 | 1 | R |  | cliff_harpies, venkir, storm_wing | proposed |
| RFW | Rifaiwe | Streimai | tritons_islands | Margolohu isle | to seat in M11 | 1 | T |  | tide_dwellers, streimai, deep_kinship | proposed |
| HAP | Hapos | Groonar | tritons_islands | Hapos Mountains on Raerby | Raerby (486, 1557) | 1 | H |  | stone_giants, gigantic, giant_cairn | proposed |
| STO | Sterrotumai | Kuthar | tritons_islands | Sterrotumai isle | to seat in M11 | 1 | H |  | barrow_kings, tritonic, barrow_oath | proposed |
| AUO | Austoklevo | Ulazek | tritons_islands | Austoklevo isle | to seat in M11 | 1 | H |  | bog_covens, ulazek, bog_due | proposed |
| TTH | Tathai | Selaar | tritons_islands | Tath Forests on Adel | Adel (286, 1413) | 1 | H |  | antler_folk, selaar, the_shedding | proposed |

## Realms of the drawn regions (K96)

| Tag | Name | Drawn region | People (holder now) | Culture, tongue, faith (W1) | Roots and sign | Region | Overlord | States | Basis |
| --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| TIN | Tinton | Tinton | koldrok (Kvittumm (KVI), which holds the land now) | glacier_trolls, trollish, stone_hunger | proposed | cold_lands |  | 9 | Unplaced drawn label of the Cold Lands (cold_lands.md 2 names it only as the coast below the Icy Mountains). |
| RNB | Ronbo | Ronbo Grasslands | dwarves (Brundahrim (BRU), which holds the land now) | west_delvers, dwarvish, deep_reckoning | proposed | west_lands |  | 2 | The drawn Ronbo Grasslands below the Herlitz (west_lands.md 2), no realm. |
| HRN | Hornan's Kos | Hornan's Kos | men (Bloody Forest (BLO), which holds the land now) | redbark_tribes, orran, old_knots | proposed | middle_lands |  | 4 | Drawn label with no place yet (middle_lands.md 2.8). |
| ARO | Arcedor | Arcedor | men (Aenor (AEN), which holds the land now) | lake_aenoran, aenoran, deliverer | proposed | middle_lands | aenor | 3 | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead, 8 November). |
| LEI | Leimon | Leimon | men (Aenor (AEN), which holds the land now) | lake_aenoran, aenoran, deliverer | proposed | middle_lands | aenor | 4 | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead). |
| IFO | Infous | Infous | men (Klungori Guard (KLU), which holds the land now) | vale_folk, aenoran, pass_vigil | proposed | middle_lands | aenor | 3 | Drawn label with no place yet (middle_lands.md 2.8). |
| ERO | Eronola | Eronola | men (Aenor (AEN), which holds the land now) | lake_aenoran, aenoran, deliverer | proposed | middle_lands | aenor | 4 | Drawn label with no place yet (middle_lands.md 2.8); in Aenor's sphere of chartered dominions (lead). |
| DLD | Daldar | Daldar | gnomes (Olodor (OLO), which holds the land now) | holt_gnomes, gnomish, full_pot | proposed | middle_lands |  | 2 | Drawn region inside Aenor (middle_lands.md open question 7: related to Dardan?). |
| PRL | Perlona | Perlona | men (Noleksun (NOL), which holds the land now) | march_folk, aenoran, lamp_furrow | proposed | middle_lands | aenor | 2 | The lead's reading of 8 November (uncertain), the grey-green land between the Dragon Mountain and Noleksun. |
| ESI | Esiurth | Esiurth | tiruun (Ostoroth (OST), which holds the land now) | frost_giants, gigantic, giant_cairn | proposed | east_lands |  | 9 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| LIO | Liotus | Lands of Liotus | men (Erco (ERC), which holds the land now) | river_kings, alerhic, flood_stair | proposed | east_lands |  | 32 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| SHN | Shindor | Shindor | suunaq (Wahatud (WAH), which holds the land now) | scorpion_nomads, suunaq, cold_moon | proposed | south_lands |  | 12 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| HRD | Hardfich | Hardfich | dunorar (Alerhia (ALR), which holds the land now) | forge_giants, gigantic, eye_fire | proposed | east_lands |  | 6 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| TUO | Tumo | Tumo | shemaar (Miaed (MIE), which holds the land now) | lion_guardians, shemaar, sealed_word | proposed | south_lands |  | 3 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| LUT | Luthuus | Luthuus | men (Alerhia (ALR), which holds the land now) | river_kings, alerhic, flood_stair | proposed | east_lands |  | 18 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| FII | Finingrenros | Finingrenros | hoolshiin (Wahatud (WAH), which holds the land now) | glass_born, hoolshiin, mirror_ward | proposed | south_lands |  | 8 | Unused drawn label of the East Lands (east_lands.md open question 4). |
| MDH | Modhi Rodirik | Modhi Rodirik | iselwen (Dunelaeth (DNL), which holds the land now) | owl_sages, iselwen, kept_silence | proposed | middle_lands |  | 5 | Unplaced drawn label of the Magical Lands (magical_lands.md open question 7). |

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

Every row above needed all of these before it moved to `realms`; this is the list the move checked.

1. People and culture: a game people for each new people id (`GAME_PEOPLE` in `tools/content/lib/roster.mjs`), a culture, a language for its names, a faith and a calendar.
2. Flag: heraldry and the three generated flags (`hoi4_imagegen`, family flag).
3. Ruler and characters: a leader, a portrait pool for its people, names.
4. History: the country file, colours (the map-colour rule), the start setup, the order of battle by its kind and behaviour.
5. Focus tree: the K94 kind's shared tree (creature_realms.md, Kinds) or the region's tree for a realm of men or elves.
6. AI: the behaviour code (H, R, T, V, X) as an AI strategy plan; the overlord's subject rules for a dominion.
7. Localisation: name, adjective, the people and kind names, the state and province names of its drawn region.
8. Map (M11): its drawn region as its land; a K94 realm marked "to seat" is placed by its place text.

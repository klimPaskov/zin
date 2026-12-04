# Features the original shows that today's game map or roster lacks

Positions are game-map pixels (5120 x 2560), placed by eye from each tile crop against the game tile at the same transformed place. Each tile maps the 1000-px display width to the tile's game-rectangle width, so position error is roughly one tile (about 250 to 600 px) for features on warped sheets. Confidence is my reading of the drawing and the mapping. "roster" is yes when the name matches a realm on today's map or a former label in roster_v2 or roster.json.

Total: 220 rows. Lakes, forests and label-only entries are listed here but not drawn on the map.


## Middle Lands (sheet middle)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Purple Mountain | ridge | high | 3216, 1225 | 90 | no | purple-brown ridge labelled PURPLE MOUNTAIN, NE-SW, between Rush Forest and Kon'o'ri |
|  | ridge | medium | 3151, 1257 | 33 | no | short parallel ridge |
|  | ridge | medium | 3176, 1378 | 90 | no | short brown ridge south of Kon'o'ri |
| unreadable green islet label | small_realm | low | 3116, 1383 | 12 | no | small green patch inside the land with an unreadable label |
| Ar Mountains | ridge | high | 2854, 1313 | 66 | no | grey-brown mountain band along the north-east coast |
| Wall of Rush | ridge | medium | 2762, 1398 | 86 | no | brown hill line enclosing small realms Tirea and Ordor |
| Steadtler | small_realm | high | 2910, 1312 | 37 | no | small red-outlined realm |
| Novhkim | small_realm | medium | 2913, 1263 | 41 | no | small label on the coast |
| Urgus | ridge | medium | 2983, 1225 | 127 | no | brown coastal ridge with label URGUS |
| Skull Island | isle | high | 2925, 1660 | 33 | no | small isle labelled SKULL ISLAND off the Novez coast |
| Holo | small_realm | high | 2919, 1625 | 45 | no | small green realm inside the Hiloron ridge |
| Dara | small_realm | high | 3007, 1604 | 49 | no | small green realm labelled DARAP |
| Nordhau | ridge | medium | 2970, 1613 | 25 | no | brown ridge labelled NORDHAU between Hiloron and Dara |
| Night Forest | region_purple_forest | high | 2999, 1570 | 25 | no | purple patch labelled NIGHT FOREST; a forest, not a mountain |
| Hiloron north ridge | ridge | medium | 2909, 1521 | 132 | no | brown ridge arc north of Hiloron with label HILORIM |
| Hiloron west ridge | ridge | medium | 2875, 1617 | 78 | no | brown ridge enclosing Holo on the west |
| Drodolb | ridge | medium | 3085, 1485 | 45 | no | brown ridge with label DRODOLB |
|  | ridge | medium | 2802, 1512 | 70 | no | brown ridge on the Rush Ocean coast, label cut at the tile edge |
| Gigantic Mountains | ridge | high | 3249, 1576 | 140 | no | labelled range |
| Rush Mountains | ridge | high | 3340, 1585 | 185 | no | labelled range south of Kingson |
| Magic Mountains | ridge | high | 3439, 1593 | 4 | no | grey range along the east edge |
| Dragon Mountain | ridge | high | 3395, 1717 | 115 | no | pale labelled range |
|  | ridge | medium | 3318, 1658 | 37 | no | dark brown ridge inside the yellow realm |
| Pikloha | small_realm | high | 3352, 1733 | 66 | no | small green realm labelled PIKLOHA |
| Noleksun | small_realm | high | 3315, 1760 | 58 | yes | small realm labelled NOLEKSUN |
| Retribution | small_realm | medium | 3233, 1743 | 74 | no | green strip labelled RETRIBUTION; check the roster |
| unreadable label | small_realm | low | 3286, 1708 | 16 | no | tiny pale green patch with an unreadable label |

## Dark Lands (sheet dark)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Lestern Isles | isle_group | high | 2570, 1310 | 37 | yes | grey isle group labelled LESTERN ISLES off Gorodorod coast |
| Bena | isle | high | 2404, 1262 | 11 | no | small green isle labelled BENA |
| Gredon | small_realm | high | 2416, 1075 | 35 | no | dark brown mountain realm labelled GREDON |
| The Doin | small_realm | medium | 2427, 1113 | 24 | no | grey mountain area labelled THE DOIN |
| Trout Forest | small_realm | medium | 2455, 1098 | 16 | no | small green forest realm |
| South Goldoor | small_realm | high | 2474, 1165 | 21 | no | small green realm labelled SOUTH GOLDOOR |
| West Goldoor | small_realm | high | 2495, 1207 | 27 | no | small green realm labelled WEST GOLDOOR |
| Islands of Death | isle_chain | high | 2735, 1237 | 8 | no | chain of about six dots labelled ISLANDS OF DEATH |
| Dun | small_realm | high | 2780, 1181 | 19 | yes | small grey circular realm labelled DUN |
| Dunelucinoor | small_realm | high | 2786, 1167 | 21 | no | small grey circular realm labelled DUNELUCINOOR |
| Halmon Eagle | small_realm | high | 2734, 1137 | 35 | no | small realm labelled HALMON EAGLE |
| The Dark Ridges | ridge | high | 2699, 1152 | 131 | no | grey-black ridge labelled THE DARK RIDGES |
| Path of Dark | ridge | medium | 2721, 1185 | 40 | no | dark red strip labelled PATH OF DARK |
| Cord Wides | small_region | low | 2649, 1255 | 19 | no | small area labelled CORD WIDES, at the tile edge |

## Magical Lands (sheet mag)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Sacomananos | ridge | high | 3462, 808 | 114 | no | grey range labelled SACOMANANOS along the north edge |
| Eustras Hills | ridge | medium | 3514, 958 | 33 | no | pale ridge labelled EUSTRAS HILLS |
| Heidolon Mountains | ridge | medium | 3481, 884 | 81 | no | ridge labelled HEIDOLON MOUNTAINS on the olive realm's edge |
| Heidolon | small_realm | medium | 3465, 899 | 93 | no | olive realm labelled HEIDOLON; check the roster spelling |
| Oleyahleks (label OLLEMEIS) | small_realm | medium | 3438, 983 | 54 | no | small green realm labelled OLLEMEIS (partly legible) |
| Endos-enda | ridge | high | 3676, 943 | 27 | no | pale ridge labelled ENDOS-ENDA |
| Filion | ridge | medium | 3749, 891 | 24 | yes | pale ridge labelled FILION |
| Endelend | small_realm | medium | 3792, 1113 | 51 | no | coastal realm labelled ENDELEND |
| Magical Islands | isle_group | high | 3815, 1251 | 48 | no | grey isle group labelled MAGICAL ISLANDS at the south-east edge |
| Dragons Mountain | ridge | high | 3357, 1451 | 78 | no | pale range labelled DRAGONS MOUNTAIN |
| Giant Mountains | ridge | high | 3442, 1557 | 33 | no | pale range labelled GIANT MOUNTAINS |
| Cursed Mountains | ridge | high | 3383, 1594 | 54 | no | black ridge labelled CURSED MOUNTAINS |
| Perloya | small_realm | high | 3333, 1495 | 48 | no | small pale green realm labelled PERLOJA |
| Greenland | small_realm | high | 3392, 1513 | 63 | yes | small green realm labelled GREENLAND |
| Lozo | region_purple | medium | 3484, 1458 | 33 | no | blue-purple region labelled LOZO; may be a river or lake |
| Magical isles (unlabelled grey isles) | isle_group | medium | 3786, 1276 | 48 | no | two or three grey isles off the Magical Ocean at the top edge |
| Lucimio | small_realm | high | 3764, 1338 | 69 | no | small purple realm labelled LUCIMIO |
| Lun-Theist | region_purple | high | 3752, 1427 | 93 | no | purple forest labelled LUN-THEIST |
| Mirodor | small_realm | high | 3301, 1957 | 66 | yes | grey realm labelled MIRODOR; the roster carries it through a former label |
| Mernon | small_realm | high | 3284, 1997 | 51 | no | yellow-green realm labelled MERNON (the owner writes Mernon); carried by Halia through a former label |
| Mirolon Mountains | ridge | high | 3360, 1998 | 159 | no | white range labelled MIROLON MOUNTAINS between Mirodor and the Mirolon Forests |
| Velimti Mountains | ridge | medium | 3421, 2029 | 123 | no | grey range labelled VELIMTI MOUNTAINS |
| Ouri/Ouer Mountains | ridge | low | 3481, 2069 | 18 | no | grey range along the south-east edge, label partly legible |
| Bennen | small_realm | high | 3524, 1979 | 51 | yes | yellow-green realm labelled BRENNEN at the tile edge |
| Gerelon | small_realm | high | 3504, 2033 | 93 | no | olive realm labelled GERELON |
| Herez | small_realm | high | 3292, 1810 | 72 | yes | olive-green realm labelled HEREZ |
| Nolorim | small_realm | medium | 3350, 1775 | 135 | yes | pale orange band labelled NOLORIM |
| Lake of Mirolon | lake | high | 3430, 1793 | 84 | no | blue lake labelled LAKE OF MIROLON |
| Oulo-Oulo mountains | ridge | medium | 3422, 1682 | 69 | no | grey range labelled OULO-OULO |
| Cursed Lands | ridge | high | 3392, 1716 | 159 | yes | grey region labelled CURSED LANDS |
| Mountains of the Magic (Mushroom) | ridge | medium | 3574, 1989 | 60 | no | small ridge labelled MOUNTAINS OF THE MAGIC |
| O'Len | isle | high | 3586, 2082 | 36 | yes | green isle labelled O'LEN; in the roster it is the Ember Lands realm |
| Mushroom Mountains | ridge | high | 3676, 1824 | 66 | no | violet range labelled MUSHROOM MOUNTAINS |
| Gerelon (east edge) | small_realm | medium | 3622, 1989 | 78 | no | pale green realm labelled GEELON |
| Gurodin/Furan Mountains | ridge | low | 3541, 2055 | 48 | no | ridge label partly legible near the west edge |

## North Lands (sheet north)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Belg | isle | medium | 2987, 774 | 50 | yes | grey isle labelled BELG off the Yacot island |
| Quri Island | isle | medium | 2749, 998 | 32 | no | small isle labelled QURI ISLAND |
| unlabelled grey isle | isle | medium | 2801, 1134 | 27 | no | small grey isle west of the Gul'dul island |
| Sensai (Gil'dul isle) | isle | high | 2955, 957 | 54 | yes | green isle labelled SENSAI and GIL'DUL at the east edge |
| High Mountains (Hedowa) | ridge | high | 2869, 838 | 68 | no | white range labelled HIGH MOUNTAINS |
| Wely Mountains | ridge | high | 3012, 866 | 99 | no | grey ridge labelled WELY MOUNTAINS around Sior |
| Fair Mountains | ridge | medium | 3035, 933 | 32 | no | ridge labelled FAIR MOUNTAINS |
| Ren Mountains | ridge | medium | 3028, 1056 | 18 | no | ridge labelled REN MOUNTAINS |
| Solondor Mountains | ridge | high | 2904, 1048 | 149 | no | white range labelled SOLONDOR MOUNTAINS |
| Tona Mountains | ridge | high | 3164, 878 | 59 | no | ridge labelled TONA MOUNTAINS |
| Forgur | small_realm | medium | 3191, 843 | 45 | no | small grey realm labelled FORGUR |
| Mine Den | small_realm | medium | 3214, 810 | 63 | no | small realm labelled MINE DEN |
| Mush | small_realm | medium | 2857, 1072 | 36 | no | small realm labelled MUSH |
| Eagle Forest | small_realm | high | 2904, 1072 | 50 | no | small realm labelled EAGLE FOREST |
| Foxan | small_realm | high | 3004, 1113 | 32 | no | small realm labelled FOXAN |
| The Hills (Hedowa) | small_realm | medium | 2839, 777 | 27 | no | brown realm labelled HILLS |

## East-Earth (sheet east)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Esiorath | small_realm | medium | 4594, 1314 | 60 | no | grey realm labelled ESIORATH |
| unlabelled dark-red ridge (north) | ridge | medium | 4981, 1265 | 60 | no | short dark-red strip east of Greah |
| unlabelled dark-red ridge (south) | ridge | medium | 4893, 1332 | 30 | no | short dark-red strip south of Greah |
| Filadeu | isle | high | 3927, 923 | 66 | no | green isle labelled FILADEU |
| unlabelled small isle | isle | medium | 3993, 1008 | 18 | no | tiny green isle with no label |
| Crabtov | isle | high | 4078, 1054 | 115 | no | large green-yellow isle labelled CRABTOV |
| Woqood | small_realm | high | 3966, 1124 | 205 | yes | grey realm labelled WOQOOD (partly legible) |
| Dunn | isle | high | 3775, 1271 | 54 | yes | small isle labelled DUNN at the tile edge |
| Melty Mountains | ridge | high | 4588, 1582 | 97 | no | white range labelled MELTY MOUNTAINS |
| The Burning Lands | ridge | high | 4778, 1471 | 79 | no | orange ridge labelled THE BURNING LANDS OF |
| Grona | small_realm | medium | 4869, 1444 | 54 | no | small green realm labelled GRONA |
| Ekaver | small_realm | high | 4751, 1637 | 85 | no | grey realm labelled EKAVER |
| The Moco (label THE MOCO) | small_realm | medium | 4691, 1753 | 121 | yes | grey region labelled THE MOCO |
| Ojk (label O-K) | small_realm | low | 4627, 1728 | 42 | no | small dark brown patch with partly legible label |
| Ekiamora | small_realm | medium | 4606, 1918 | 60 | no | grey small realm labelled EKIAMORA |
| unlabelled brown ridge at the south-west | ridge | low | 4576, 1958 | 48 | no | dark red strip under Ekiamora |
| Sedu/Tor mountains (unreadable label) | ridge | low | 4280, 1887 | 181 | no | partly legible label above Alephia |
| Pego Mountains | ridge | high | 4863, 2285 | 163 | no | grey range labelled PEGO MOUNTAINS |
| Uplands of Lava | ridge | medium | 4754, 2276 | 127 | no | grey upland labelled UPLANDS OF LAVA |
| Llefra | ridge | medium | 4615, 2083 | 91 | no | brown ridge labelled LLEFRA |
| Dreton | small_realm | high | 4799, 2120 | 97 | no | small red-brown realm labelled DRETON |
| Avalon / Red Lands | ridge | high | 4890, 2145 | 242 | no | red ridge labelled AVALON and THE RED LANDS |
| Afar | small_realm | medium | 4993, 2304 | 36 | no | small dark-red realm labelled AFAR |
| unlabelled dark-red patch (Ergo's north-east) | small_realm | medium | 4941, 2209 | 42 | no | small dark-red patch with a partly legible label |
| Verde | isle_group | high | 3711, 1490 | 85 | yes | green isle labelled VERDE |
| Enhi Isles (Enhiu) | isle_group | high | 3784, 1530 | 85 | no | large green isle group labelled ENHI and several names along the river |
| Lohoi-Noor | isle | high | 3729, 1582 | 48 | no | green isle labelled LOHOI-NOOR |
| Howan | isle | high | 3802, 1606 | 48 | yes | green isle labelled HOWAN |
| Sidea Islands | isle_group | high | 3781, 1718 | 66 | yes | small label SIDEA ISLANDS with a tiny isle beside it; the isles are not drawn |
| Mountains of the Satan (Shachihata area) | ridge | medium | 4259, 2411 | 223 | no | grey range labelled MOUNTAINS OF THE SATAN |
| Furalow Hills | ridge | medium | 4292, 2151 | 48 | no | grey hill line labelled FURALOW HILLS |
| Melmu/Dibelot mountains | ridge | medium | 4223, 2157 | 54 | no | grey range labelled MELDUL MOUNTAINS |
| Tunlo | small_realm | medium | 4386, 2411 | 91 | no | olive-green realm labelled TUNLO |
| Miaed (label MIAED) | small_realm | medium | 4214, 2282 | 145 | yes | large orange realm labelled MIAED |
| Furro | small_realm | medium | 3899, 2322 | 145 | yes | grey realm labelled FURRO |
| Oren | small_realm | low | 3996, 2325 | 24 | no | small orange patch labelled OREN |

## Tritons Islands (sheet tritons)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Zia | isle | medium | 191, 1357 | 22 | no | grey isle labelled ZIA |
| The Lens | isle | medium | 222, 1379 | 10 | yes | small grey isle labelled THE LENS |
| Kiue Islands | isle_group | high | 180, 1467 | 44 | no | two small green isles labelled KIUE ISLANDS |
| Kusto | isle | high | 180, 1532 | 24 | no | grey isle labelled KUSTU |
| unlabelled red isle | isle | low | 287, 1506 | 19 | no | small red patch with a label that reads NDC; could be a realm |
| Mondelnz | isle | high | 477, 1471 | 19 | no | olive isle labelled MONDELNZ in the Seite Islands |
| Fundainoar | label_only | medium | 564, 1454 | 34 | no | label on open sea with no land drawn; a sunk or unshown isle |
| Seite Islands | isle_group | high | 501, 1472 | 68 | yes | island group label; Mondelnz is the one drawn isle |
| Crboln (label CRBOLLOW) | small_realm | medium | 477, 1516 | 49 | no | small green realm labelled CRBOLLOW |
| Lemo (grey, label OWLLEMO) | small_realm | low | 513, 1534 | 24 | yes | small grey realm with a partly legible label |
| Kum | isle | high | 230, 1688 | 27 | no | small green isle labelled KUM |
| Tinzo | isle | high | 230, 1725 | 12 | no | small olive isle labelled TINZO |
| Baxo | isle | high | 307, 1598 | 39 | no | green isle labelled BAXO |
| Halenoed (label HALENOED) | isle | medium | 259, 1715 | 12 | no | small red isle with a label HALENOED |
| Nondondor (island) | isle_group | high | 274, 1641 | 80 | yes | orange island labelled NONDONDOR, the Previous Dark |
| Raebav Mountains | ridge | high | 496, 1591 | 49 | no | ridge labelled RAEBAV MOUNTAINS |
| Arbos (label ARBOS) | small_realm | medium | 455, 1619 | 15 | no | small green realm labelled ARBOS |
| Windy Lands | small_realm | high | 434, 1681 | 22 | yes | small realm labelled WINDY LANDS |
| unlabelled green isle | isle | low | 435, 1710 | 5 | no | tiny green isle with a partly legible label |

## Sunhot (sheet sun)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Ihuj Islands | isle_chain | high | 481, 1874 | 109 | no | cluster of about 15 named and unnamed isles: Ihuj, Tei, Suj, Ri, Hu, Iui, Lu, Gi, Yangste, Pon, Sepsei, Jumbo, Agua, Soyano, South Ihuj, Apmic, Repre |
| Yangste | isle | high | 471, 1800 | 57 | no | long isle labelled YANGSTE |
| Apmic | isle | high | 485, 1966 | 19 | no | grey-green isle labelled APMIC |
| Repre | isle | high | 512, 1971 | 19 | no | grey isle labelled REPRE |
| South Ihuj | isle | high | 452, 1966 | 35 | no | grey isle labelled SOUTH IHUJ |
| Bena | isle | high | 648, 1829 | 16 | no | green isle labelled BENA (the same isle as the Dark Lands tile) |
| GO GY | isle | high | 770, 1987 | 22 | no | small grey isle labelled GO GY |
| Great Volcano | volcano | high | 532, 1885 | 24 | no | grey volcano cone labelled GREAT VOLCANO |
| Silimidor (Sunhot) | ridge | high | 285, 2260 | 52 | no | dark red ridge strip labelled SILIMIDOR |
| Dreamland | isle | high | 388, 2426 | 19 | yes | small yellow isle labelled DREAMLAND |
| unlabelled green specks by Hot Forest | isle_group | low | 489, 2324 | 24 | no | two or three tiny green isles |
| North Gala | isle | high | 546, 2273 | 14 | yes | small green isle labelled NORTH GALA |
| Gala | isle | high | 739, 2324 | 27 | yes | small isle labelled GALA |
| Land of the Sun | isle | high | 708, 2286 | 46 | yes | elongated pale isle labelled LAND OF THE SUN |
| Elvana | isle | medium | 659, 2257 | 14 | yes | small isle labelled ELVANA |
| Good Volcanos | volcano | high | 669, 2183 | 30 | no | grey volcanic patch labelled GOOD VOLCANOS |
| Sun Mountains | ridge | high | 528, 2312 | 71 | no | orange ridge labelled SUN MOUNTAINS |
| Goddo Mountains | ridge | medium | 595, 2381 | 16 | no | ridge labelled GODDO MOUNTAINS |
| Eagle | peak | medium | 640, 2430 | 14 | no | grey peak labelled EAGLE |

## Ocean of Edvoid (sheet edv)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| unreadable isle label (top) | isle | medium | 3409, 527 | 21 | no | dark isle near the top edge, label partly legible |
| Eanidor (label EANIDOR) | isle | high | 3420, 583 | 37 | no | dark isle labelled EANIDOR |
| unlabelled isle west | isle | medium | 3267, 626 | 37 | no | dark isle at the west edge with a partial label |
| small isles south-east (2) | isle | medium | 3447, 717 | 50 | no | two small dark isles near the lower edge |
| Peledor | isle | high | 3533, 521 | 58 | no | elongated isle labelled PELEDOR |
| Brolkot | isle | high | 3642, 554 | 24 | no | small isle labelled BROLKOT |
| Duckbeat (unreadable label) | isle | medium | 3691, 658 | 58 | no | large dark isle labelled in pen, partly legible |
| unlabelled isle chain | isle_chain | medium | 3374, 916 | 34 | no | chain of dark isles running south from the north tip |
| unlabelled isle cluster | isle_chain | medium | 3369, 986 | 45 | no | cluster of dark isles with an oval isle |
| isle labelled at the bottom edge | isle | low | 3370, 1033 | 37 | no | isle with partly legible label near the bottom edge |
| Blontoo (label) | isle | medium | 3614, 900 | 74 | no | elongated isle labelled with a short name ending TOO |
| unlabelled isle top | isle | medium | 3638, 808 | 21 | no | small dark isle |

## Cold Lands (sheet cold)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Ioy Mountains | ridge | high | 321, 603 | 48 | no | labelled range IOY MOUNTAINS |
| Gaadon | small_realm | high | 597, 343 | 135 | yes | small grey realm labelled GAADON |
| Goerlon | small_realm | medium | 433, 385 | 77 | no | small realm labelled GOERLON |
| Greefe | small_realm | medium | 524, 701 | 125 | no | small grey realm labelled GREEFE |
| unlabelled brown patch (north) | peak | medium | 438, 271 | 67 | no | brown patch, a small mountain or realm, unlabelled |
| unlabelled brown patch (north-east) | peak | medium | 693, 326 | 58 | no | brown patch, a small mountain or realm, unlabelled |
| Veheland | small_realm | medium | 611, 710 | 48 | no | small pink realm labelled VEHELAND at the tile edge |
| Pertolor (mountain realm) | small_realm | high | 1134, 449 | 125 | yes | brown mountain realm labelled PERTOLOR |
| Londor | small_realm | high | 1269, 419 | 202 | yes | grey realm labelled LONDOR |
| Mp'Eadomar | small_realm | medium | 928, 259 | 77 | no | small grey realm labelled MP'EADOMAR |
| Holomar | small_realm | medium | 956, 318 | 135 | no | small realm labelled HOLOMAR |
| Ilsenlaon | small_realm | medium | 1024, 242 | 96 | no | grey realm labelled ILSENLAON |
| Naepu | ridge | high | 1372, 359 | 461 | yes | brown ridge labelled NAEPU |
| Fearno | ridge | high | 1586, 373 | 288 | yes | dark ridge labelled FEARNO |
| Agoron | small_realm | high | 1073, 895 | 135 | yes | grey realm labelled AGORON |
| Belor | small_realm | high | 1130, 933 | 115 | yes | small green realm labelled BELOR |
| Xison | ridge | medium | 842, 705 | 269 | yes | brown ridge labelled XISON |
| Andgas | ridge | medium | 981, 810 | 125 | no | pale ridge labelled ANDGAS |

## West-Earth (sheet west)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Erg | peak | medium | 728, 1150 | 46 | no | grey mountain patch labelled ERG on the Triton's Ocean coast |
| Herlitz Mountains | ridge | high | 947, 1252 | 76 | no | ridge labelled HERLITZ MOUNTAINS |
| Dusty Mountains | ridge | high | 896, 1382 | 97 | no | white ridge labelled DUSTY MOUNTAINS |
| Blackthorn? (label BLACKTHS) | ridge | medium | 728, 1583 | 56 | no | dark ridge labelled BLACKTHS on the Kradlon coast |
| Kuldor ridge | ridge | medium | 1115, 1331 | 15 | no | brown ridge labelled KULDOR |
| Eye and Fog Mountains | ridge | high | 1064, 1272 | 148 | no | labelled ridges east of Girdon |
| Toples | small_realm | medium | 978, 1389 | 66 | yes | small green realm labelled TOPLES |
| Sarudon | small_realm | medium | 1044, 1402 | 66 | yes | small green realm labelled SARUDON |
| Swamp Forest | small_realm | low | 901, 1278 | 25 | no | small forest patch labelled SWAMP FOREST |
| Boldor Mountains | ridge | high | 1209, 1306 | 132 | no | grey range labelled BOLDOR MOUNTAINS |
| Kanako | small_realm | high | 1176, 1478 | 36 | no | small green realm labelled KANAKO |
| Forbo | small_realm | high | 1296, 1514 | 61 | yes | small green realm labelled FORBO |
| Bobre | small_realm | medium | 1224, 1392 | 41 | no | small realm labelled BOBRE |
| Dutip | small_realm | low | 1428, 1440 | 41 | no | small realm with a partly legible label |
| Osminc (label OSMINCOS) | small_realm | medium | 1459, 1542 | 61 | no | small green realm labelled OSMINCOS |
| Trilino | small_realm | high | 1487, 1634 | 56 | yes | small realm labelled TRILINO |
| Dune Island | isle | low | 1171, 1344 | 25 | no | small isle labelled DUNE ISLAND at the west edge; partly legible |

## Dead Lands (sheet dead)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Vez | isle | high | 3147, 2118 | 51 | no | grey isle labelled VEZ with the realm Dolon on its south-east |
| Dolon (on Vez) | small_realm | medium | 3151, 2138 | 22 | yes | small realm labelled DOLON on the Vez isle |
| Death Islands | isle_group | high | 3013, 2340 | 51 | no | grey isle with a dotted chain labelled DEATH ISLANDS |
| Tumo (label TUMO) | isle | medium | 2955, 2306 | 24 | yes | small green and yellow isle labelled TUMO |
| Nether | isle | high | 3118, 2357 | 160 | no | large red isle labelled NETHER in the south; the data places it as isle_missing |
| Road to the Nether (chain) | isle_chain | medium | 3200, 2344 | 25 | no | dotted line of small isles on the east edge, running from the Nezer coast toward the Nether; the chain continues into the next sheet |

## Aenor Isle (sheet risle)

| name | kind | conf | game px (x, y) | size px | roster | note |
|---|---|---|---|---|---|---|
| Rush Islands | isle_group | high | 2681, 1454 | 110 | no | single isle with the realms Asgard, Rish, Tinta, Holod and Faber; already carried by Aenor |

# States that lie across a mountain line (for the map rebuild)

The crest check (`tools/migrations/roster_v2_crests.py`, the owner's answer 116) finds, on the current world (relief E4 with the map rebuild pilot's states, tools/world/current_world.py), the states that hold land on both sides of the same stretch of mountain line.
A realm cannot keep such a state off the far side of the line, so the borders of roster v2 do not bend round them; the map rebuild (`docs/plans/map_rebuild/plan.md`) regrows these states along the crest.
Listed: every state across 20 px of mountain line or more, by land, longest first (px of line; 147 states).
Regenerate with `python tools/migrations/roster_v2_crests.py tools/content/data/world/ownership_v2.json OUT.json` (the `states` of OUT.json).

## cold_lands

1324 Morukhuz (170), 198 Albekutedor (100), 196 Novdervvait (90), 1048 Drikzig (90), 2514 Yeldenne Heights Foothills (90), 13 Halgtarv (80), 2483 Karunathur (80), 2497 Vaestia (80), 568 Mhoruhhoruhu (70), 190 Minnolomak (60), 570 Nimuhhor (60), 2521 Vaesdeon (60), 2524 Huummal (60), 14 Askdor (50), 1036 Staennheim (50), 1326 Vaennarskarr (50), 195 Aldeparedor (40), 2496 Morvosoolden (40), 5 Albakragot (30), 6 Mooggroot (30), 197 Ruseshedor (30), 199 Minsentia (30), 1042 Fandanar (30), 2518 Halgmurt (30), 192 Sorrel Heath (20), 194 Gaelsalard (20), 566 Naepu River Valley (20), 1049 Novsnevvait (20), 1330 Hilfas (20), 1332 Hillith (20), 2481 Nivaros Heights Foothills (20), 2498 Essavom (20), 2499 Silfburg (20), 2519 Castle of Yeldenne (20).

## dark_lands

497 Durg (50), 500 Cocanoor (40), 510 Zudertu (30).

## east_lands

1542 Tumbichadar (110), 776 Tanuumorunar (80), 1728 Zafichoria (80), 338 Tarqis-Rakh (70), 768 Lorwendor (70), 2056 Dranbaeltuma (70), 2150 Rhaborbiria (70), 2166 Tlolumo (70), 767 Mekichoria (60), 1293 Hoorunogorun (60), 1742 Kadholon (60), 1861 Karunisim (60), 1864 Rhachikaria (60), 2082 Makrimis (60), 1694 Lendorremo (50), 1744 Porrenva (50), 1863 Rhemkokia (50), 2064 Hesunrusk (50), 2136 Dwarzemo (50), 1723 Mecnuvo (40), 1741 Betsino (40), 1862 Goose Heath (40), 1888 Tlonuvo (40), 2078 Garedaeledor (40), 2141 Nuvyalporia (40), 344 Pehami (30), 816 Yaal-Wahat (30), 1682 Chadarkasis (30), 1865 Maaq-Kook (30), 1866 Tarkitirakon (30), 1889 Postondoroth (30), 2066 Hawkpike (30), 2076 Vobibiz (30), 2144 Moirdor (30), 2152 Nurichadar (30), 2159 Maritharia (30), 2161 Nolirshiin (30), 2162 Tarkirhuhia (30), 343 Ilandor (20), 771 Thinidwaria (20), 1295 Faazenaadin (20), 1629 Luzanuzaan (20), 1703 Saah-Qaad (20), 1730 Nuvselia (20), 1738 Marraco (20), 1743 Birmakia (20), 2052 Pordoce (20), 2057 Yartulia (20), 2063 Meldorocloro (20), 2079 Merulanedor (20), 2092 Castrocado (20), 2094 Nerhuus (20), 2097 Dunocloro (20), 2128 Sacarocloro (20), 2133 Daredaredor (20), 2137 Dumzaho (20), 2146 Namoris (20), 2151 Rhemnuryalia (20), 2167 Betsarc (20), 2419 Gaelmuror (20).

## magical_lands

988 Krageham (90), 236 Verozo (70), 909 Skribik's Hollows (50), 545 The Kingson Road Wood (40), 1018 The Kingson Gate East Forts (40), 1416 Tholorniel (40), 874 Albetalefas (30), 998 Naitaledun (30), 1347 Glimzig (30), 1417 Thoriveniel (30), 240 Testebur (20), 1413 Siretol (20).

## middle_lands

413 Saelaul (50), 991 Tirbaelor (50), 420 Aelnaeliana (40), 575 The Kingson Pass Wood (40), 1350 Ornotarmonos (30), 1570 Kotz Nekhi (20).

## south_lands

1754 Razhintarun (90), 1752 Tumbot (40), 2164 Tumasul (30), 2044 Faspael (20), 2046 Lebporia (20).

## umbravel

2449 Greytarn (190), 2188 Lichsands (160), 2454 Hollow Ridge (150), 2446 Dourcleft (140), 42 Shadeshelf (100), 43 Charheath (100), 2190 Lichdale (90), 2453 Bonerig (90), 2189 Sleet Wold (80), 2448 Cowlheath (70), 28 Gibbet Dale (60), 2447 Fell Mount (50), 2450 Hush Fell (50), 2191 Mist Shelf (40), 1777 Hollow Tor (30), 1775 Tarbarrow (20), 2452 Dirgewold (20), 2455 Slateshelf (20).

## west_lands

426 Tunn-Ulw (30), 428 Tanuith-Ruv (20).

## wild land

562 Tumedor (150), 347 Isathol (90), 2149 Thinmarae (70), 346 Karunlith (60), 2148 Chadaroris (60), 411 Organ Wall Fortress (40), 349 Viik-Tumb (20).

## Ruled by the owner

Yavieth's two states, 1416 Tholorniel and 1417 Thoriveniel, each lie across the south crest of the Wall (40 and 30 px); the owner kept the realm as it is and the states go to the map rebuild (answer 158).
Glimzig (1347), Burrikkrit's, lies across the Wall's crest (30 px), for the map rebuild with them.

# Einar's journeys, book by book

Made by `make_maps.py` from `journeys.py` on the newest world map, read at render time (sources below). Stops are numbered in the order Einar reaches them; a place he comes back to keeps one circle with both numbers. Days are the days to the next stop as the chapters or the outline give them (Book Three's are the outline's estimates). Places marked *approx.* are the novel's own and are set by the chapters' directions, not by a state on the map. The state is the map state the point falls in.

**Sources, read at render time** (`make_maps.py`; fingerprints in `sources.json`): the newest world through `tools/world/current_world.py`, today the root `C:/zpilot/mods/zinpilot` (provinces, definition, heightmap, rivers, adjacencies and history/states: relief E4 with the map rebuild pilot's coasts and states (7303d1cc71)); realm borders and names from the newest ownership through the same pointer, today `roster v2 pass 13e, accepted (owner answer 158) (9a02dda7c3)`, with each realm's region from `tools/content/data/world/roster.json` (answer 133); seas from `tools/content/data/geography/aoaz.json` under `name_table.json`'s current names; state names from `localisation/replace/world_l_english.yml`. `python make_maps.py --check` fails, naming the source, when any of them is newer than the maps or has changed since they were drawn; `python make_maps.py --auto` re-renders only then. When the map lane moves the pointer (the owner's relief V6 or V7), the check sees it and `--auto` redraws.

Book Two follows its re-plan of 22 November (after the Gates: Selen, then Parim, then south to Mirolon; Gektor in Braghratz and Lumorniel in Gaelyariel, the core of the Magical Lands), and is written to it. Books Three and Four follow the four-book outline (answer 175): Book Three ends with the host before the Waste, Book Four with the crown.

## Book One: The Given Name (as written, with the island wandering of 22 November)

![book_one](book_one.png)

| No. | Chapters | Place | State | Days to next | Way to next |
| ---: | --- | --- | --- | ---: | --- |
| 1 | 1 | Einar's Ice | Einar's Ice (2485) | 19 | sledge |
| 2 | 1-5 | The household (Norrmurt) | Norrmurt (1331) | 2 | sledge |
| 3 | 6 | Kaerila, the winter moot | Esrom (2488) | 2 | sledge |
| 4 | 7-8 | The household (Norrmurt) | Norrmurt (1331) | 35 | sledge |
| 5 | 9 | Fentene, the snowline fair | Fentene (67) | 30 | horse |
| 6 | 10 | The Neck Road (Neridor Gap, Tarvak) *(approx.)* | Tarvak (82) | 6 | horse |
| 7 | 11 | The hollow hill, Ergo heights *(approx.)* | Klevhavn (86) | 8 | horse |
| 8 | 12 | The Gunwyn downs at war *(approx.)* | Chavn-Karne (294) | 2 | horse |
| 9 | 13-15 | Trowch-Stenn, the Oath-Ring | Bulligon (296) | 9 | horse |
| 10 | 16, 19 | The Grey Ford and Davro Ford *(approx.)* | Bridge of the Three Oaths (424) | 1 | horse |
| 11 | 17 | The companies' camp, Fog Gap road *(approx.)* | Bridge of the Three Oaths (424) | 1 | horse |
| 12 | 18 | Arligon, Girdon | Arligon (427) | 2 | horse |
| 13 | 20 | Lambin's peace-field | Faennon (630) | 3 | horse |
| 14 | 21-23 | The Grey Ford: the battle and the stone *(approx.)* | Bridge of the Three Oaths (424) | 20 | horse |
| 15 | 24 | Toples | Toples (959) | 9 | riverboat |
| 16 | 24 | Merzo | Lochon (929) | 12 | horse |
| 17 | 24 | Calro, winter 1750 to 1751 | Varlibo (1206) | 16 | ship or canoe |
| 18 | 26-27 | The Nipala's reef (the wreck; 61 days) | Tarvei (2108) | 10 | ship or canoe |
| 19 | 28 | Yongwa, the Yong lagoon | Yongwa (2217) | 12 | ship or canoe |
| 20 | 29 | Lua, the Moru forges *(approx.)* | Lethenth (1942) | 12 | ship or canoe |
| 21 | 30-32 | The whale coast: the Luma Maya (Lamowan) | Lamowan (1915) | 2 | ship or canoe |
| 22 | 33 | Suyowan: the divers' night | Suyowan (1899) | 2 | ship or canoe |
| 23 | 34 | Tawalan, the steersmen | Tolvelastrei (1994) | 12 | ship or canoe |
| 24 | 35 | Eldoga, Godrela | Eldoga (2271) | 6 | on foot |
| 25 | 36-37 | Sodoli, Lerion's hall | Sodoli (2267) | 1 | on foot |
| 26 | 38 | Mira Lior, the Mirror of First Rain *(approx.)* | Orni Neli (2297) | 1 | on foot |
| 27 | 39 | Sodoli, Lerion's hall | Sodoli (2267) |  | end |

| Chapter | Kind | Encounter | State |
| ---: | --- | --- | --- |
| 1 | wonder or vision | cut out of the ice | Einar's Ice (2485) |
| 2 | loss or death | fever: the body remembers | Norrmurt (1331) |
| 5 | fight, ambush or ordeal | the white wolves | Norrmurt (1331) |
| 6 | meeting or ally | Ennu stands as kin | Esrom (2488) |
| 9 | meeting or ally | Corwic; parting from Ennu | Fentene (67) |
| 11 | wonder or vision | the hollow hill | Klevhavn (86) |
| 12 | fight, ambush or ordeal | the downs at war | Chavn-Karne (294) |
| 14 | fight, ambush or ordeal | the trial at the stone | Bulligon (296) |
| 16 | loss or death | the cut rope; Tarec drowned | Bridge of the Three Oaths (424) |
| 17 | meeting or ally | the Sobre Company; Raffa | Bridge of the Three Oaths (424) |
| 18 | meeting or ally | Ardys at Arligon | Arligon (427) |
| 20 | meeting or ally | Lambin: the peace-field oath | Faennon (630) |
| 22 | fight, ambush or ordeal | the Battle of the Grey Ford | Bridge of the Three Oaths (424) |
| 23 | meeting or ally | the stone laid back | Bridge of the Three Oaths (424) |
| 26 | loss or death | the Grey Hind lost; the master, half the crew | Siraenuurel (1801) |
| 27 | wonder or vision | the Nipala pull them down | Tarvei (2108) |
| 28 | fight, ambush or ordeal | judged by the trap | Yongwa (2217) |
| 28 | meeting or ally | Mako joins | Yongwa (2217) |
| 29 | fight, ambush or ordeal | holding the Moru's iron | Lethenth (1942) |
| 30 | loss or death | Mako dies of thirst | Ruthilethi (1871) |
| 33 | wonder or vision | Aen's name from the shrine | Suyowan (1899) |
| 34 | meeting or ally | Tolu and the steersmen | Tolvelastrei (1994) |
| 36 | meeting or ally | Lerion speaks his tongue | Sodoli (2267) |
| 38 | wonder or vision | the Mirror: he is Einar | Orni Neli (2297) |

Named, not visited: First Age: he landed here, on the eastern shore, Fandanar (Coldor), Ollondo (Horidor), Oslodon (Corogon), Bolbin (Kradlon), Straton (Santon), Kamu Lamo, Verde, Nara, Elvana.

## Book Two: The Hunted Road (as re-planned, 22 November 2026)

![book_two](book_two.png)

| No. | Chapters | Place | State | Days to next | Way to next |
| ---: | --- | --- | --- | ---: | --- |
| 1 | 1 | Sodoli: Seon Vean sails | Sodoli (2267) | 12 | ship or canoe |
| 2 | 1 | The whale coast | Lamowan (1915) | 16 | ship or canoe |
| 3 | 1 | Calro (day 28) | Varlibo (1206) | 67 | ship or canoe |
| 4 | 3, 8 | The herders' cove (Seon Vean left) *(approx.)* | Rusetoledor (695) | 26 | sledge |
| 5 | 3-4 | The last camp under the Vale's pass *(approx.)* | Vaesdeon (2521) | 10 | on foot |
| 6 | 5-7 | Castle Yeldenne | Castle of Yeldenne (2519) | 30 | on foot |
| 7 | 8 | Tannak, the Vale of Yeldenne *(approx.)* | Castle of Yeldenne (2519) | 26 | sledge |
| 8 | 8 | The cove: Seon Vean burned *(approx.)* | Rusetoledor (695) | 40 | ship or canoe |
| 9 | 9-10 | Lorvik | Sonargur (316) | 4 | ship or canoe |
| 10 | 11 | Blackton (Dontadur) | Dontadur (515) | 15 | horse |
| 11 | 12 | The Black Road to the Dark Gate | Doldes (501) | 4 | horse |
| 12 | 13-14 | Kerath's hall, Goldoroth | Cocanoor (500) | 6 | horse |
| 13 | 14 | Ardun (Dondor) | Notbuton (379) | 3 | horse |
| 14 | 15 | Blackton: Hennek sails | Dontadur (515) | 8 | ship or canoe |
| 15 | 15 | A black isle off the Dead Lands *(approx.)* | at sea | 14 | ship or canoe |
| 16 | 16 | Filion | Nerilaethiel (288) | 12 | horse |
| 17 | 17 | Teste | Testebur (240) | 3 | horse |
| 18 | 18 | Nurlaeth, the Nuril's fen hall | Umbethaleth (393) | 17 | horse |
| 19 | 19 | Gektor's camp (Braghratz) | Braghratz (823) | 48 | horse |
| 20 | 20-21 | Lumorniel, Varner (Gaelyariel) | Gaelyariel (822) | 14 | horse |
| 21 | 22 | The Gates road; Kingson | The Kingson Gate East Forts (1018) | 3 | on foot |
| 22 | 23 | The Doren gorge; the Stair of Seven Lamps *(approx.)* | Otehaf (410) | 2 | on foot |
| 23 | 24 | Torenor, the Wall's west foot: Bastian *(approx.)* | Lorborkarun (997) | 14 | horse |
| 24 | 25-26 | The Weald of Selen; Orsevel | Hifeco (699) | 10 | horse |
| 25 | 27 | The Vale of the Aenar *(approx.)* | Loresirekaer (1136) | 3 | horse |
| 26 | 28-29 | Parim: the Golden Court; the Impostor | Parim (1011) | 40 | horse |
| 27 | 30 | Herez: bread and no road | The Barrow Fields (747) | 6 | on foot |
| 28 | 31 | The goblin road under the Wall *(approx.)* | Sarilhamiel (1669) | 6 | on foot |
| 29 | 32 | Mirolon: Nolorim, Miherta, the Beacon Hall | Miherta (1806) | 8 | horse |
| 30 | 33 | The Zilin valleys; Dragon Mountain | Thoriveniel (1417) | 1 | dragon |
| 31 | 34 | Over Herez | The Barrow Fields (747) | 1 | dragon |
| 32 | 34-35 | Dragon Mountain again | Thoriveniel (1417) | 3 | dragon |
| 33 | 35 | Lyrion, the Singing Grove | Lyrion (1226) | 4 | horse |
| 34 | 36 | Hisemrak: the Rift Narrows | Hisemrak (1428) | 2 | ship or canoe |
| 35 | 36 | Sailing east over the Rift *(approx.)* | Venikorin (1167) |  | end |

| Chapter | Kind | Encounter | State |
| ---: | --- | --- | --- |
| 2 | meeting or ally | the sea-orc galleys; Ewric and Riwa wed | Vaestia (2497) |
| 4 | fight, ambush or ordeal | the ambush at the last camp | Vaesdeon (2521) |
| 4 | loss or death | Tevro and the crew killed | Vaesdeon (2521) |
| 5 | loss or death | alone over the high snowfield | Castle of Yeldenne (2519) |
| 7 | wonder or vision | Horos gives Glo and the sword | Castle of Yeldenne (2519) |
| 7 | loss or death | Horos crumbles | Castle of Yeldenne (2519) |
| 8 | loss or death | Seon Vean burned; four Gala dead | Rusetoledor (695) |
| 9 | meeting or ally | Tibbik; the tale of Elzon and Varner | Sonargur (316) |
| 9 | fight, ambush or ordeal | the faithful with clubs; the south shut | Sonargur (316) |
| 10 | meeting or ally | Hennek | Geelordor (317) |
| 11 | meeting or ally | Haldmar: the relief | Dontadur (515) |
| 12 | meeting or ally | the Meat Moot under the Road-Peace | Dolgdoal (717) |
| 13 | fight, ambush or ordeal | at the King's door: Kerath freed | Cocanoor (500) |
| 14 | meeting or ally | Kerath swears; the iron given back | Notbuton (379) |
| 15 | loss or death | Torvin unmade on the black isle | at sea |
| 15 | fight, ambush or ordeal | the beasts of the ash | Wolfslade (149) |
| 16 | meeting or ally | the Lamplighter of Filion | Nerilaethiel (288) |
| 17 | meeting or ally | Gektor's factor; Sorneth | Testebur (240) |
| 18 | fight, ambush or ordeal | held as goods by the Nuril | Umbethaleth (393) |
| 19 | fight, ambush or ordeal | the Damned Spirit slain | Braghratz (823) |
| 19 | meeting or ally | Gektor's bargain: the way to Varner | Braghratz (823) |
| 20 | meeting or ally | Varner and Golbran | Gaelyariel (822) |
| 23 | wonder or vision | the thing from the deep road | Otehaf (410) |
| 24 | fight, ambush or ordeal | the ambush at the Wall's foot | Lorborkarun (997) |
| 24 | meeting or ally | Bastian | Lorborkarun (997) |
| 25 | meeting or ally | Luisa and the rangers | Hifeco (699) |
| 26 | meeting or ally | the Weald's autumn: love unsaid | Ryewood (576) |
| 28 | meeting or ally | Edranel's ring of friendship | Parim (1011) |
| 29 | fight, ambush or ordeal | Corran Velmar in the alley | Dumlithaul (1009) |
| 29 | wonder or vision | the water-gate open | Parim's Lake Bluff (449) |
| 31 | fight, ambush or ordeal | the spiders of the goblin road | Sarilhamiel (1669) |
| 32 | fight, ambush or ordeal | the demon off Fornoro's wall | Miherta (1806) |
| 32 | meeting or ally | made Mirolon's witness | Miherta (1806) |
| 33 | fight, ambush or ordeal | the dragon raid on Hurlen | Masetume (1667) |
| 33 | meeting or ally | Ruvaun chooses him | Thoriveniel (1417) |
| 34 | fight, ambush or ordeal | the Dark Knights broken over Herez | The Barrow Fields (747) |
| 35 | meeting or ally | Ithrane of Kaeraleth | Lyrion (1226) |
| 36 | meeting or ally | the fellowship gathers | Hisemrak (1428) |

Named, not visited: Fandanar (Coldor), Straton (Santon), Umbravel, Tavunel (Leimon), Kilinti, Safeton, Dragon Mountain, Nethisar (Ostoroth), Andos Enda.

## Book Three: The Union (working title; 1 to 3 written, the rest as outlined)

![book_three](book_three.png)

| No. | Chapters | Place | State | Days to next | Way to next |
| ---: | --- | --- | --- | ---: | --- |
| 1 | 1 | Across the Rift *(approx.)* | Venikorin (1167) | 18 | riverboat |
| 2 | 1-2 | Luin-eth at Nethisar, the Hot Lake | Murparim (1450) | 24 | horse |
| 3 | 2 | Plaventa, the Street of Scales | Postondoroth (1889) | 6 | horse |
| 4 | 3 | The Seven Wells *(approx.)* | Ruvelsiruu (1575) | 14 | horse |
| 5 | 3 | The Rift shore at the turn of the year *(approx.)* | Venikorin (1167) | 1 | ship or canoe |
| 6 | 4 | Hisemrak: back over the Rift | Hisemrak (1428) | 14 | horse |
| 7 | 4-5 | The South Pass road: the bell of Pazoma | Horlomon (1521) | 4 | horse |
| 8 | 6 | Herez believes | The Barrow Fields (747) | 4 | horse |
| 9 | 7-8 | Safeton's chains; the frontier companies | Nimehaf (1597) | 8 | horse |
| 10 | 9-10 | Calaron (Merandor), the west coast *(approx.)* | Humaeronon (1357) | 3 | ship or canoe |
| 11 | 11 | Suvaira on Aenor Isle | Borrak (1243) | 3 | ship or canoe |
| 12 | 12 | Eronola's hills: Alumaros *(approx.)* | Estahil (939) | 3 | horse |
| 13 | 13-14 | Rodenel, Arcedor's siege-town | Sheafhill (892) | 3 | horse |
| 14 | 15-16 | The Vale of the Aenar: the faithful *(approx.)* | Loresirekaer (1136) | 2 | horse |
| 15 | 17-19 | The lake ring; the parley on the lake *(approx.)* | Raseham (1013) | 1 | horse |
| 16 | 20 | Arriving at Parim | Parim (1011) | 8 | horse |
| 17 | 21-24 | Orsevel, the Oath-Oak | Hifeco (699) | 10 | horse |
| 18 | 25-26 | Calaron: the truth sails west *(approx.)* | Humaeronon (1357) | 8 | horse |
| 19 | 27-29 | Rodenel, the Union's winter seat | Sheafhill (892) | 18 | horse |
| 20 | 30-31 | The Herez road: the Long Fire *(approx.)* | Saelori (1566) | 12 | horse |
| 21 | 32-33 | The Organ coast road | Organ Wall Fortress (411) | 6 | on foot |
| 22 | 34 | Lumorniel again | Gaelyariel (822) | 6 | horse |
| 23 | 35 | Dragon Mountain: Ruvaun | Thoriveniel (1417) | 1 | dragon |
| 24 | 36 | Over the Wall to the host before the Waste *(approx.)* | Pael (949) |  | end |

| Chapter | Kind | Encounter | State |
| ---: | --- | --- | --- |
| 1 | meeting or ally | Luin-eth | Murparim (1450) |
| 2 | loss or death | Sevrin: Tevro's letter | Postondoroth (1889) |
| 3 | wonder or vision | the lamps lit across the Rift | Venikorin (1167) |
| 4 | wonder or vision | the bell of Pazoma | Horlomon (1521) |
| 11 | wonder or vision | Aen's voice at the shrine | Dranekarun (1242) |
| 14 | fight, ambush or ordeal | the breach at Rodenel | Sheafhill (892) |
| 18 | meeting or ally | the parley on the lake | Raseham (1013) |
| 19 | loss or death | a love that cannot be | Maplehill (1014) |
| 22 | meeting or ally | the Oath-Oak | Hifeco (699) |
| 27 | wonder or vision | the Waking | Sheafhill (892) |
| 31 | loss or death | Mirolon falls; Ardena | Saelori (1566) |
| 35 | meeting or ally | Ruvaun | Thoriveniel (1417) |

Named, not visited: Lyrion, Kingson, Hirolon, Miherta (Mirolon).

## Book Four: The Last Crowns (as outlined)

![book_four](book_four.png)

| No. | Chapters | Place | State | Days to next | Way to next |
| ---: | --- | --- | --- | ---: | --- |
| 1 | 1-15 | The Waste by the ruin of Dardan (Lororotume) *(approx.)* | Pael (949) | 30 | horse |
| 2 | 16-17 | Rodenel: the lamps relit | Sheafhill (892) | 3 | horse |
| 3 | 18-20 | A Lamp see on the lake shore *(approx.)* | Lithard (1132) | 3 | ship or canoe |
| 4 | 21-36 | Parim: the bluff, the ravine, Old Parim, the palace | Parim (1011) |  | end |

| Chapter | Kind | Encounter | State |
| ---: | --- | --- | --- |
| 6 | loss or death | Varner's shield | Pael (949) |
| 9 | loss or death | Kerath's line: Einar dies | Ruselit (936) |
| 11 | fight, ambush or ordeal | Volgan cast out | Tzurkar Orrun (946) |
| 13 | loss or death | Lerion | Tzurkar Orrun (946) |
| 22 | loss or death | the fall from the bluff | Parim's Lake Bluff (449) |
| 32 | fight, ambush or ordeal | brothers | Parim (1011) |
| 33 | loss or death | Golbran | Parim (1011) |
| 36 | wonder or vision | fire | Parim (1011) |

Named, not visited: Selen, Hirolon.

## Einar's dated itinerary, Books One and Two

The novel's own calendar (the lead's ruling of 22 November: the novel leads, the game's Einar watch follows), year.month.day in the game's reckoning. Fixed game dates it fits: the Waking's stage 1 (floor 1749.2.1) falls at the winter moot at Kaerila, where the clans first hear of him; the broken truce at the Grey Ford (floor 1750.4.1); Volgan retaking Mirolon in 1755, after Einar leaves it; the Return (floor 1757.3.1) is Book Five's.

### Book One: The Given Name

| No. | Place | State | Arrives | Leaves |
| ---: | --- | --- | --- | --- |
| 1 | Einar's Ice | Einar's Ice (2485) | 1748.8.20 | 1748.8.20 |
| 2 | The household (Norrmurt) | Norrmurt (1331) | 1748.9.8 | 1749.1.29 |
| 3 | Kaerila, the winter moot | Esrom (2488) | 1749.2.2 | 1749.2.9 |
| 4 | The household (Norrmurt) | Norrmurt (1331) | 1749.2.12 | 1749.3.10 |
| 5 | Fentene, the snowline fair | Fentene (67) | 1749.4.14 | 1749.5.20 |
| 6 | The Neck Road (Neridor Gap, Tarvak) | Tarvak (82) | 1749.6.10 | 1749.6.13 |
| 7 | The hollow hill, Ergo heights | Klevhavn (86) | 1749.6.21 | 1749.6.22 |
| 8 | The Gunwyn downs at war | Chavn-Karne (294) | 1749.7.10 | 1749.7.12 |
| 9 | Trowch-Stenn, the Oath-Ring | Bulligon (296) | 1749.7.20 | 1750.3.24 |
| 10 | The Grey Ford and Davro Ford | Bridge of the Three Oaths (424) | 1750.4.2 | 1750.4.4 |
| 11 | The companies' camp, Fog Gap road | Bridge of the Three Oaths (424) | 1750.4.5 | 1750.4.8 |
| 12 | Arligon, Girdon | Arligon (427) | 1750.4.10 | 1750.4.13 |
| 13 | Lambin's peace-field | Faennon (630) | 1750.4.18 | 1750.4.22 |
| 14 | The Grey Ford: the battle and the stone | Bridge of the Three Oaths (424) | 1750.5.1 | 1750.10.6 |
| 15 | Toples | Toples (959) | 1750.10.20 | 1750.10.22 |
| 16 | Merzo | Lochon (929) | 1750.10.31 | 1750.11.2 |
| 17 | Calro, winter 1750 to 1751 | Varlibo (1206) | 1750.11.14 | 1751.3.25 |
| 18 | The Nipala's reef (the wreck; 61 days) | Tarvei (2108) | 1751.4.10 | 1751.6.10 |
| 19 | Yongwa, the Yong lagoon | Yongwa (2217) | 1751.6.20 | 1751.6.23 |
| 20 | Lua, the Moru forges | Lethenth (1942) | 1751.7.5 | 1751.7.6 |
| 21 | The whale coast: the Luma Maya (Lamowan) | Lamowan (1915) | 1751.7.22 | 1752.3.10 |
| 22 | Suyowan: the divers' night | Suyowan (1899) | 1752.3.14 | 1752.3.28 |
| 23 | Tawalan, the steersmen | Tolvelastrei (1994) | 1752.4.1 | 1752.4.12 |
| 24 | Eldoga, Godrela | Eldoga (2271) | 1752.4.24 | 1752.4.25 |
| 25 | Sodoli, Lerion's hall | Sodoli (2267) | 1752.5.1 | 1752.7.19 |
| 26 | Mira Lior, the Mirror of First Rain | Orni Neli (2297) | 1752.7.20 | 1752.7.21 |
| 27 | Sodoli, Lerion's hall | Sodoli (2267) | 1752.7.22 | 1752.8.25 |

### Book Two: The Hunted Road

| No. | Place | State | Arrives | Leaves |
| ---: | --- | --- | --- | --- |
| 1 | Sodoli: Seon Vean sails | Sodoli (2267) | 1752.8.25 | 1752.8.25 |
| 2 | The whale coast | Lamowan (1915) | 1752.9.6 | 1752.9.7 |
| 3 | Calro (day 28) | Varlibo (1206) | 1752.9.22 | 1752.9.24 |
| 4 | The herders' cove (Seon Vean left) | Rusetoledor (695) | 1752.11.28 | 1752.11.30 |
| 5 | The last camp under the Vale's pass | Vaesdeon (2521) | 1752.12.24 | 1752.12.26 |
| 6 | Castle Yeldenne | Castle of Yeldenne (2519) | 1753.1.4 | 1753.1.6 |
| 7 | Tannak, the Vale of Yeldenne | Castle of Yeldenne (2519) | 1753.1.8 | 1753.2.20 |
| 8 | The cove: Seon Vean burned | Rusetoledor (695) | 1753.3.18 | 1753.3.29 |
| 9 | Lorvik | Sonargur (316) | 1753.5.8 | 1753.5.11 |
| 10 | Blackton (Dontadur) | Dontadur (515) | 1753.5.15 | 1753.5.20 |
| 11 | The Black Road to the Dark Gate | Doldes (501) | 1753.6.4 | 1753.6.5 |
| 12 | Kerath's hall, Goldoroth | Cocanoor (500) | 1753.6.9 | 1753.6.30 |
| 13 | Ardun (Dondor) | Notbuton (379) | 1753.7.6 | 1753.7.9 |
| 14 | Blackton: Hennek sails | Dontadur (515) | 1753.7.17 | 1753.7.20 |
| 15 | A black isle off the Dead Lands | at sea | 1753.7.27 | 1753.7.27 |
| 16 | Filion | Nerilaethiel (288) | 1753.8.24 | 1753.8.26 |
| 17 | Teste | Testebur (240) | 1753.9.8 | 1753.9.10 |
| 18 | Nurlaeth, the Nuril's fen hall | Umbethaleth (393) | 1753.9.13 | 1753.9.14 |
| 19 | Gektor's camp (Braghratz) | Braghratz (823) | 1753.9.26 | 1753.10.18 |
| 20 | Lumorniel, Varner (Gaelyariel) | Gaelyariel (822) | 1753.10.30 | 1754.3.10 |
| 21 | The Gates road; Kingson | The Kingson Gate East Forts (1018) | 1754.3.25 | 1754.3.26 |
| 22 | The Doren gorge; the Stair of Seven Lamps | Otehaf (410) | 1754.3.27 | 1754.3.28 |
| 23 | Torenor, the Wall's west foot: Bastian | Lorborkarun (997) | 1754.3.29 | 1754.4.2 |
| 24 | The Weald of Selen; Orsevel | Hifeco (699) | 1754.4.17 | 1754.9.30 |
| 25 | The Vale of the Aenar | Loresirekaer (1136) | 1754.10.6 | 1754.10.9 |
| 26 | Parim: the Golden Court; the Impostor | Parim (1011) | 1754.10.12 | 1754.10.13 |
| 27 | Herez: bread and no road | The Barrow Fields (747) | 1754.11.24 | 1754.11.26 |
| 28 | The goblin road under the Wall | Sarilhamiel (1669) | 1754.11.29 | 1754.12.8 |
| 29 | Mirolon: Nolorim, Miherta, the Beacon Hall | Miherta (1806) | 1754.12.14 | 1755.3.1 |
| 30 | The Zilin valleys; Dragon Mountain | Thoriveniel (1417) | 1755.3.12 | 1755.6.4 |
| 31 | Over Herez | The Barrow Fields (747) | 1755.6.5 | 1755.6.6 |
| 32 | Dragon Mountain again | Thoriveniel (1417) | 1755.6.6 | 1755.6.28 |
| 33 | Lyrion, the Singing Grove | Lyrion (1226) | 1755.6.29 | 1755.8.14 |
| 34 | Hisemrak: the Rift Narrows | Hisemrak (1428) | 1755.8.17 | 1755.8.22 |
| 35 | Sailing east over the Rift | Venikorin (1167) | 1755.8.22 | 1755.8.23 |

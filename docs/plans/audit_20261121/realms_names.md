# Audit of 21 November 2026: realms, peoples and names

Status: factual audit for the lead (Phase 1 of `docs/specs/owner_brief_20261121.md`).
It proposes nothing beyond one line per finding; the proposals and the owner's questions are the lead's.
Read-only: no file other than this report was changed.

## How this was measured

- World data: `tools/content/data/world/roster.json` (312 realms), `state_assignment.json`, `former_states.json`, `aenor_fall_realms.json`, `owner_drawings.json`, `portrait_kinds.json`, `population_targets.json`, `demography.json`, `map_tool_names.yml`, `hand_names.json`, `earthly_names.json`.
- Game files: `history/states/*.txt` (2,620 states: owner, `manpower`, category, provinces, victory points, cores, claims, naval bases), `history/countries/*.txt` (capital, factions, subjects), `map/definition.csv` (province type and coastal flag), `map/provinces.bmp` (province adjacency and centres, computed from the pixels, 5120 by 2560), `map/strategicregions/*.txt`, and every English localisation value (`localisation/english`, `localisation/replace`).
- Name origins: `docs/design/world_names.json` (written by `tools/content/modules/world_names.mjs`, it records a basis for every state, victory point and strategic region name).
- The owner's labels: `docs/name_table.md` (711 labels read from his thirteen regional drawings on 11 October 2026, 483 confirmed and 228 uncertain readings); the vault's `Sources/` folder (his own texts and the original compendium snapshot).
- Helper scripts and intermediate tables are in the scratch folder `C:\Users\klimp\AppData\Local\Temp\claude\6d30a855a50fb574\1208b0d9-4a75-43c3-8907-74505c20f36a\scratchpad\audit_realms\` (`load.py`, `geo.py`, `table.py`, `lib.py`, `a1.py` to `a9.py`, `b1.py`). The scripts of the interrupted earlier run were reused after reading them; all pickles were rebuilt from the current files on 21 November 2026.
- "Population" is the sum of the states' `manpower` values, which `population_targets.json` defines as the living people of a state.
- "Coast" means a province of the realm that touches a sea or lake province in the pixel map; "coastal flag" is the `true` in column 6 of `map/definition.csv`, which the engine sets only for sea coasts.
- The map tools of `hoi4_agent_tools` were not used.

Limits of the method, stated once:

- Name matching against the owner's labels is exact after removing case, accents, punctuation and a leading "The"; a realm whose name is only part of a label (Delbiz for "Delbiz Grasslands") counts as not matched, so the owner-established counts in section 5 are lower bounds.
- Positions are pixel centres of the game map. The owner's drawings were rearranged into the approved layout of 17 October 2026, so drawn coordinates cannot be overlaid on the game map; "where" is always the game map.
- Portrait looks are taken from `portrait_kinds.json` (the prompt nouns) and from the K215 table; no portrait picture was opened.

## 1. The roster as a whole

312 realms are in the roster and in `history/countries`; 303 hold land at the start and 9 are landless by decision K143 and K178 (Arcedor, Leimon, Infous, Eronola inside Aenor; Dolpar, Mustnom, Hrakbrund, Dransel, Isdun under Lerendor).
The map has 2,620 states: 2,598 owned, 22 unowned on purpose (`state_assignment.json` `unowned`).
The realms hold 12,079 provinces and 646,280,000 people.
Besides the 312 realm tags, `common/country_tags/zz_zin_dynamic_countries.txt` declares 75 generic dynamic tags (D01 to D75).

States per realm: 9 realms hold none, 34 hold 1, 88 hold 2 or 3, 48 hold 4 or 5, 74 hold 6 to 10, 34 hold 11 to 20, 20 hold 21 to 50 and 5 hold more than 50 (Aenor 124, Umbravel 119, Ostoroth 85, Stabilo 53, Vindael 52); the median is 5.
Population per realm: 9 hold none, 43 under 10,000, 106 from 10,000 to 99,999, 102 from 100,000 to 999,999, 38 from one to ten million and 14 above ten million.

Population by region is extremely uneven: the roster's own totals (`roster.json` `totals.populationByRegion`) put 515 million of 646 million people (80 per cent) in the East Lands and 33 million in the Middle Lands; Ostoroth alone (98.3 million) has five times Aenor's people (18.4 million).
K116 asked for the East's river and lake realms "at the scale of the world's greatest" and for Aenor "among the most populous realms of men"; Aenor is the 7th most populous realm.

### Realms per region

| Region (roster key) | Realms | Landless | States | Provinces | Population | Peoples (realms) |
|---|---|---|---|---|---|---|
| middle_lands | 47 | 4 | 465 | 1727 | 33,000,000 | men 21, gnomes 3, dwarves 2, goblins 2, elves 2, giants 1, ents 1, tree_people 1, small_folk 1, kuthar 1, taxum 1, ulazek 1, venkir 1, tzurkan 1, rudthel 1, tzorrin 1, esiroth 1, chorwyn 1, chalgwyn 1, streimai 1, iselwen 1, orcs 1 |
| east_lands | 37 | 0 | 517 | 3030 | 515,000,000 | men 20, tiruun 2, nurioth 2, dunorar 2, orcs 1, devils 1, goblins 1, meqqar 1, nuurlen 1, ushkaal 1, suunaq 1, baazir 1, esiroth 1, kaar 1, koldrok 1 |
| magical_lands | 36 | 0 | 239 | 1111 | 900,000 | elves 12, men 6, mycids 2, goblins 2, arcanists 1, dwarf_goblins 1, nyelith 1, iselwen 1, lumwen 1, gwyrrith 1, selaar 1, meqqar 1, streimai 1, chalgwyn 1, venkir 1, ulvkarn 1, orcs 1, dark_elves 1 |
| cold_lands | 33 | 0 | 286 | 1658 | 2,000,000 | men 13, yeti 3, koldrok 3, goblins 2, orcs 1, dwarf_goblins 1, giants 1, trolls 1, kuthar 1, tiruun 1, rundhrem 1, selaar 1, ulvkarn 1, chalgwyn 1, venkir 1, streimai 1 |
| dark_lands | 26 | 0 | 80 | 302 | 3,000,000 | orcs 11, men 3, goblins 2, demons 1, trolls 1, giants 1, groonar 1, ulazek 1, ulvkarn 1, zhavesh 1, kuthar 1, rudthel 1, venkir 1 |
| west_lands | 26 | 0 | 217 | 962 | 21,760,000 | men 12, dwarves 4, chalgwyn 2, small_folk 1, gwyrrith 1, ulazek 1, ulvkarn 1, chorwyn 1, rundhrem 1, iselwen 1, tzurkan 1 |
| north_lands | 23 | 5 | 105 | 400 | 3,000,000 | men 11, dwarves 3, dwarf_goblins 1, trolls 1, yeti 1, gwyrrith 1, rudthel 1, rundhrem 1, selaar 1, iselwen 1, kuthar 1 |
| lands_of_the_sun | 19 | 0 | 119 | 547 | 2,200,000 | sun_elves 7, elves 2, men 1, goblins 1, nurioth 1, baazir 1, esiroth 1, chorwyn 1, meqqar 1, streimai 1, dunorar 1, venkir 1 |
| tritons_islands | 18 | 0 | 119 | 454 | 1,400,000 | men 11, yeti 1, venkir 1, streimai 1, groonar 1, kuthar 1, ulazek 1, selaar 1 |
| ember_lands | 17 | 0 | 103 | 377 | 10,000,000 | men 4, demons 4, the_dead 2, rokas_people 1, taxum 1, zhavesh 1, hoolshiin 1, goblins 1, venkir 1, gwyrrith 1 |
| islands_of_the_south | 16 | 0 | 171 | 412 | 30,000,000 | men 6, streimai 2, goblins 1, small_folk 1, nuurlen 1, meqqar 1, venkir 1, gwyrrith 1, chalgwyn 1, nurioth 1 |
| south_lands | 13 | 0 | 58 | 366 | 24,000,000 | men 2, suunaq 2, hoolshiin 2, shemaar 2, kaar 1, demons 1, nurioth 1, tzurkan 1, baazir 1 |
| zols_mistake | 1 | 0 | 119 | 733 | 20,000 | the_dead 1 |

### Realms per people

| People | Realms | States | Population |
|---|---|---|---|
| men | 110 | 1457 | 604,816,940 |
| elves | 16 | 131 | 522,600 |
| orcs | 15 | 63 | 5,717,600 |
| goblins | 12 | 62 | 7,025,300 |
| dwarves | 9 | 28 | 1,541,620 |
| venkir | 8 | 39 | 529,900 |
| streimai | 7 | 64 | 1,514,000 |
| sun_elves | 7 | 69 | 777,000 |
| chalgwyn | 6 | 44 | 741,200 |
| demons | 6 | 18 | 1,543,100 |
| gwyrrith | 5 | 18 | 460,000 |
| kuthar | 5 | 12 | 53,700 |
| nurioth | 5 | 10 | 1,188,000 |
| yeti | 5 | 30 | 40,000 |
| iselwen | 4 | 28 | 284,200 |
| koldrok | 4 | 14 | 656,000 |
| meqqar | 4 | 9 | 716,000 |
| selaar | 4 | 12 | 18,200 |
| ulazek | 4 | 17 | 180,900 |
| ulvkarn | 4 | 17 | 444,000 |
| baazir | 3 | 11 | 744,000 |
| chorwyn | 3 | 14 | 204,000 |
| dunorar | 3 | 6 | 500,900 |
| dwarf_goblins | 3 | 4 | 123,900 |
| esiroth | 3 | 20 | 996,400 |
| giants | 3 | 16 | 162,600 |
| gnomes | 3 | 6 | 578,000 |
| hoolshiin | 3 | 5 | 72,000 |
| rudthel | 3 | 4 | 71,400 |
| rundhrem | 3 | 15 | 142,200 |
| small_folk | 3 | 20 | 3,626,000 |
| suunaq | 3 | 18 | 2,921,000 |
| the_dead | 3 | 130 | 1,536,000 |
| tiruun | 3 | 10 | 637,000 |
| trolls | 3 | 7 | 14,540 |
| tzurkan | 3 | 7 | 335,000 |
| groonar | 2 | 4 | 5,300 |
| kaar | 2 | 6 | 324,000 |
| mycids | 2 | 17 | 30,700 |
| nuurlen | 2 | 54 | 3,365,000 |
| shemaar | 2 | 6 | 159,000 |
| taxum | 2 | 5 | 63,000 |
| zhavesh | 2 | 6 | 21,400 |
| arcanists | 1 | 2 | 1,700 |
| dark_elves | 1 | 5 | 5,100 |
| devils | 1 | 1 | 218,000 |
| ents | 1 | 14 | 75,000 |
| lumwen | 1 | 6 | 67,600 |
| nyelith | 1 | 1 | 2,500 |
| rokas_people | 1 | 5 | 31,000 |
| tree_people | 1 | 21 | 1,500 |
| tzorrin | 1 | 5 | 11,000 |
| ushkaal | 1 | 5 | 463,000 |

### The 30 largest realms by states

| # | Tag | Realm | Region | People | States | Provinces | Population | Capital (state / seat) |
|---|---|---|---|---|---|---|---|---|
| 1 | AEN | Aenor | middle_lands | men | 124 | 494 | 18,423,880 | Parim / Parim |
| 2 | ZOL | Umbravel | zols_mistake | the_dead | 119 | 733 | 20,000 | Šodolôro / Šodolôro |
| 3 | OST | Ostoroth | east_lands | men | 85 | 568 | 98,341,000 | Ohitus / Ohitus |
| 4 | STA | Stabilo | east_lands | men | 53 | 423 | 84,426,000 | Postondoroth / Postondoroth |
| 5 | VND | Vindael | cold_lands | men | 52 | 418 | 123,000 | Porideon / Porideon |
| 6 | NRS | Noris | east_lands | men | 49 | 231 | 44,370,000 | Furvior / Furvior |
| 7 | DLB | Delbiz | east_lands | men | 41 | 221 | 50,459,000 | Furtonlin / Furtonlin |
| 8 | SEL | Selen | middle_lands | men | 37 | 128 | 2,019,300 | Hifeco / Hifeco |
| 9 | WOQ | Woqood | east_lands | men | 36 | 160 | 7,285,000 | Pehami / Pehami |
| 10 | ELV | Elvana | lands_of_the_sun | sun_elves | 36 | 94 | 158,000 | Googavis / Googavis |
| 11 | LIO | Liotus | east_lands | men | 35 | 280 | 15,114,000 | Rhemvikia / Rhemvikia |
| 12 | OLE | Olen | ember_lands | men | 30 | 146 | 2,656,000 | Gelbus / Gelbus |
| 13 | PLO | Plutondo | east_lands | men | 29 | 173 | 32,065,000 | Vobibiz / Vobibiz |
| 14 | NAA | Naamis | east_lands | men | 29 | 163 | 17,949,000 | Duum-Saah / Duum-Saah |
| 15 | KON | Konori | middle_lands | men | 29 | 119 | 994,660 | Arrovez / Arrovez |
| 16 | KVI | Kvittumm | cold_lands | men | 28 | 288 | 40,000 | Esrom / Esrom |
| 17 | KIN | Kingson | middle_lands | men | 28 | 116 | 1,083,500 | Deolofson / Deolofson |
| 18 | LER | Lerendor | north_lands | men | 28 | 105 | 715,740 | Sonargur / Sonargur |
| 19 | NUR | Nurolena | east_lands | nuurlen | 27 | 132 | 2,681,000 | Alfaeruvel / Alfaeruvel |
| 20 | VAT | Vatolt | cold_lands | streimai | 27 | 74 | 5,400 | Saelmur / Saelmur |
| 21 | NGI | Ngiruwa | islands_of_the_south | nuurlen | 27 | 70 | 684,000 | Silvualnuu / Silvualnuu |
| 22 | WEL | Welce-Gwit | west_lands | chalgwyn | 24 | 105 | 452,000 | Shaolhae / Shaolhae |
| 23 | CRG | Corogon | west_lands | men | 24 | 100 | 3,993,000 | Oslodon / Oslodon |
| 24 | ANR | Aenor Forest | middle_lands | tree_people | 21 | 78 | 1,500 | Baeldran / Baeldran |
| 25 | FRE | Freshon | middle_lands | men | 21 | 70 | 844,000 | Hordorton / Hordorton |
| 26 | FNG | Fineger | tritons_islands | men | 20 | 125 | 201,000 | Kapai / Kapai |
| 27 | GNW | Gunwyn | west_lands | men | 20 | 82 | 3,445,000 | Bulligon / Bulligon |
| 28 | ENH | Enhis Is Rond | islands_of_the_south | men | 20 | 44 | 6,419,000 | Suyowan / Suyowan |
| 29 | WAH | Wahatud | south_lands | men | 19 | 119 | 9,026,000 | Sun Desert / Biir-Raab |
| 30 | PRT | Pertolor | cold_lands | men | 18 | 98 | 87,000 | Minsentia / Minsentia |

### The 15 most populous realms

| # | Tag | Realm | Population | States |
|---|---|---|---|---|
| 1 | OST | Ostoroth | 98,341,000 | 85 |
| 2 | STA | Stabilo | 84,426,000 | 53 |
| 3 | DLB | Delbiz | 50,459,000 | 41 |
| 4 | NRS | Noris | 44,370,000 | 49 |
| 5 | ALR | Alerhia | 39,993,000 | 8 |
| 6 | PLO | Plutondo | 32,065,000 | 29 |
| 7 | AEN | Aenor | 18,423,880 | 124 |
| 8 | NAA | Naamis | 17,949,000 | 29 |
| 9 | ERC | Erco | 17,080,000 | 7 |
| 10 | MOA | Mora | 15,607,000 | 12 |
| 11 | LIO | Liotus | 15,114,000 | 35 |
| 12 | AZA | Azano | 14,222,000 | 4 |
| 13 | OBM | Obmi | 11,825,000 | 8 |
| 14 | MIE | Miaed | 11,192,000 | 9 |
| 15 | WAH | Wahatud | 9,026,000 | 19 |

## 2. Strange peoples: animal-shaped, hybrid and other invented peoples

108 realms (35 per cent of the roster) belong to 34 peoples outside the ordinary peoples; they hold 498 states (19 per cent of all owned states). 32 of these peoples were invented by agents (106 realms); Roka's people are the owner's (1 realm, the Abyss) and devils are an established kind (1 realm, Ergos, whose "devil-bound" realm is itself an agent proposal).
70 of them, of 20 peoples, are animal-shaped, animal-headed or hybrid (375 states); 38, of 14 peoples, are other invented beings (123 states).

What is established and what is not:

- Established in the vault (`04 - Peoples/Peoples of Aoaz.md`, owner statements dated 24 October to 19 November 2026): men, elves, sun elves, Gala elves, God Forest keepers, the dark elves (Nuril, K124), angels, demons (Shachihata, Netherborn), devils, dwarves, dwarf goblins, giants (Hirolon, Titanos ice giants, the Forgotten Giants), ents, the walking tree people of Aenor Forest, the small folk, yeti, mycids, the arcanists of the Zhen Hills, orcs, goblins, hobgoblins, trolls, ogres, grave hosts and undead.
- On the owner's own cards (`owner_drawings.json`): orcs, elves, sun elves, goblins, hobgoblins, dwarves, demons, the tree people (Coniferon), ogres, small folk, yeti, the spirits of Puvulan, gnomes, dwarf goblins, trolls and Smash; Roka, "a large rhinoceros-headed humanoid of the Abyss", is recorded in `09 - Development/Names and Retcons.md` and his people are the only animal-headed people of the owner's.
- Invented by agents: every people below except Roka's and the devils. Each is described in `04 - Peoples/Peoples of the New Realms (proposed).md` (36 entries, Roka's people and the devil-bound of Ergos among them), whose front matter is `status: proposed` and which says "Nothing here is adopted".
  The realms came in through K94 (lead decisions of 5 November 2026: "122 new realms take Aoaz to 277"), on the owner's general acceptance in K90 ("tons of smaller realms", "Invent freely", all sixteen proposed kinds accepted) and K91 (twelve classical kinds "made to our own world").
  The owner reversed this direction in K106 (9 November), K213 (19 November), K215 and K220; none of those rulings has been applied to the data (K220 itself records "nothing was fixed in the data").
- Gektor has a portrait kind (`portrait_kinds.json` `gektor`) but no realm; Sempos (SMP) keeps the internal culture key `gektor_household`, while its player text already reads "Sempos Hill-Folk" (K214).

The look given in the table is the noun of the portrait prompt in `portrait_kinds.json`; for Iselwen, Selaar, Meqqar and Ushkaal the shipped pictures still show owl, stag, hermit-crab and spider heads (K215 table), while the prompt noun is the K106 replacement being.

#### A. Animal-shaped, animal-headed or hybrid peoples

**venkir** (a Venkir, a cliff harpy): 8 realms, 39 states, 529,900 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| VID | Vindklev | cold_lands / Braenndor isle | 15 | 33 | 3,000 | Verrash |
| VNG | Vengaron | ember_lands / Dolgarunon isle | 12 | 43 | 338,000 | Kivensitre |
| YAS | Yasohata | islands_of_the_south / Yongka Sinya isle | 6 | 18 | 122,000 | Nekkterrek |
| TRY | Tariyyan | lands_of_the_sun / Tariyyan isle | 2 | 4 | 4,800 | Kishte |
| OTR | Otkrag | middle_lands / outer Hiloff Rim cliffs | 1 | 4 | 47,000 | Tekkaderik |
| GLL | The Gull Kingdom | dark_lands / its drawn cliffs in Belonton's isles | 1 | 3 | 7,300 | Tirenterrek |
| NSH | Neshil | magical_lands / Neshil isle | 1 | 1 | 1,200 | Tekkakishte |
| KTD | Kitodolwai | tritons_islands / None | 1 | 2 | 6,600 | Nirraverrash |

**baazir** (a Baazir, an eagle-headed roc rider): 3 realms, 11 states, 744,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| KHB | Khaarbaaz | east_lands / Ernois Mountains | 7 | 20 | 531,000 | Aviintiizar |
| SEB | Selbaaz | south_lands / Hardtmuth western foothills | 2 | 7 | 201,000 | Razhintarun |
| ALN | Alangsol | lands_of_the_sun / Sun Mountains | 2 | 14 | 12,000 | Baaladbardul |

**tzurkan** (a Tzurkan, a bull-headed labyrinth folk): 3 realms, 7 states, 335,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| MUD | Murth-Doun | west_lands / Erg Mountains | 4 | 8 | 65,000 | Erg Mountains Foothills |
| KRR | Korrazek | middle_lands / Cursed Lands gullies by the South Pass | 2 | 7 | 109,000 | The South Gate |
| YLK | Yaalkhoor | south_lands / gorge-maze of the Noris Wadi | 1 | 4 | 161,000 | Nomgar |

**esiroth** (an Esiroth, a horse-bodied plains rider): 3 realms, 20 states, 996,400 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| NOH | Noloreh | middle_lands / the Noloreh march south-east of the Hunhun Downs | 10 | 43 | 178,400 | Saelhaf |
| YAI | Yailanga | lands_of_the_sun / western Sun Grasslands | 7 | 54 | 136,000 | Lathero |
| RHM | Rhumarae | east_lands / southern Delbiz Grasslands | 3 | 14 | 682,000 | Rahelisiha |

**chorwyn** (a Chorwyn, a goat-legged wild folk): 3 realms, 14 states, 204,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| LAI | Laisura | lands_of_the_sun / Hot Forest | 8 | 34 | 91,000 | Siramur |
| TRW | Tarwe-Ligh | west_lands / North Forests | 4 | 32 | 46,000 | Charot-Toroch |
| VRD | Verdahil | middle_lands / Konori Heights | 2 | 4 | 67,000 | Chotar-Tolipi |

**shemaar** (a Shemaar, a winged lion-guardian): 2 realms, 6 states, 159,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| DWA | Dwaarqaad | south_lands / the sealed tomb plateau | 3 | 14 | 17,000 | Daqqaad |
| TUO | Tumo | south_lands / Tumo | 3 | 23 | 142,000 | Dweeqem Nesheem |

**ulvkarn** (an Ulvkarn, a wolf-cursed clansman): 4 realms, 17 states, 444,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| ULW | Ulw-Moruk | west_lands / West Wood | 7 | 28 | 389,000 | Chus-Faenn |
| DAE | Darkhere | magical_lands / Forests of Darkhere | 4 | 15 | 26,000 | Masetume |
| ULV | Ulvark | cold_lands / east Worlond Forest | 3 | 20 | 14,000 | Halv |
| WUL | Wulgruk | dark_lands / Dark Forests | 3 | 10 | 15,000 | Noalbur |

**streimai** (a Streimai, a tide-dweller): 7 realms, 64 states, 1,514,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| VAT | Vatolt | cold_lands / Lochvait isle | 27 | 74 | 5,400 | Saelmur |
| TAM | Tamoyyan | islands_of_the_south / None | 18 | 39 | 1,110,000 | Tolvelastrei |
| NIP | Nipalawun | islands_of_the_south / Kamu Kolan isle | 8 | 19 | 291,000 | Tarvei |
| STI | Sang Tilu | lands_of_the_sun / Sang Tilu isle | 5 | 7 | 61,000 | Dranaul |
| VAE | Vaemur | middle_lands / Dumgil isle | 3 | 4 | 27,000 | Mortalastrei |
| DLO | Dlomntod | magical_lands / Dlomntod isle | 2 | 3 | 8,600 | Velmalorvai |
| RFW | Rifaiwe | tritons_islands / Margolohu isle | 1 | 1 | 11,000 | Stemalorvai |

**gwyrrith** (a Gwyrrith, a reed-serpent): 5 realms, 18 states, 460,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| PEK | Pellkith | west_lands / Kulolo Fen | 5 | 20 | 107,000 | Yrrenkerrith |
| ZIL | Zilmora | magical_lands / Zilin Fens | 5 | 35 | 17,000 | Thelmekesseth |
| SEU | Sessur | north_lands / Eekedor Reeds | 4 | 6 | 37,000 | Ylissen |
| MOH | Mohelin | ember_lands / east edge of the Great Swamp (Hiravorn's keepers) | 3 | 17 | 94,000 | Siredor |
| NUW | Nuwanuwa | islands_of_the_south / Verde Mangroves | 1 | 1 | 205,000 | Ylwylissen |

**nurioth** (a Nurioth, a salamander folk): 5 realms, 10 states, 1,188,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| RON | Rongayaso | islands_of_the_south / Lua the waking islet | 5 | 21 | 422,000 | Oruthfosk |
| HLS | Hailasang | lands_of_the_sun / the Good Volcanoes | 2 | 7 | 20,000 | Tiskunthe |
| NUA | Nurathis | east_lands / Rhachia Fires | 1 | 4 | 241,000 | Hesunrusk |
| NUU | Nuurkhaar | east_lands / Reeto Fire spur | 1 | 4 | 244,000 | Ulanedor |
| ASH | Ashnuur | south_lands / vent valley under the Fire Mountain | 1 | 1 | 261,000 | Fesikothi |

**rundhrem** (a Rundhrem, a deep-mole): 3 realms, 15 states, 142,200 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| TUM | Tumm-Melk | west_lands / Black Hills | 10 | 37 | 113,000 | Belruldrem |
| NIM | Nimdol | north_lands / Mina's ore hills | 4 | 10 | 28,000 | Bedrem |
| DNT | Dountumm | cold_lands / Hendair Hills | 1 | 4 | 1,200 | Ludheludre |

**nuurlen** (a Nuurlen, a moth-folk): 2 realms, 54 states, 3,365,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| NUR | Nurolena | east_lands / Flaming Forests | 27 | 132 | 2,681,000 | Alfaeruvel |
| NGI | Ngiruwa | islands_of_the_south / Light Forests of Yang | 27 | 70 | 684,000 | Silvualnuu |

**suunaq** (a Suunaq, a scorpion dune nomad): 3 realms, 18 states, 2,921,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| RAK | Rakhool | east_lands / Alodale Desert | 9 | 33 | 1,416,000 | Rekhihuul |
| SHN | Shindor | south_lands / Shindor | 7 | 56 | 1,264,000 | Hesakhoss |
| ATS | Atssuun | south_lands / north margin of the dune sea | 2 | 8 | 241,000 | Kutsek |

**lumwen** (a Lumwen, a lantern-bug): 1 realms, 6 states, 67,600 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| THY | Thylumi | magical_lands / Mushroom Head | 6 | 21 | 67,600 | Mushroom Head |

**ulazek** (a bog witch of the Ulazek, a woman): 4 realms, 17 states, 180,900 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| AUO | Austoklevo | tritons_islands / Austoklevo isle | 7 | 26 | 30,000 | Velzukulz |
| MRW | Morwelc | west_lands / Papz Swamp | 5 | 18 | 119,000 | Bazulkulz |
| ETZ | Etzurrin | middle_lands / Saeton Swamp | 3 | 9 | 23,000 | Bazullekaz |
| MSG | Mosgul | dark_lands / Dondor Fen | 2 | 9 | 8,900 | Zelavlekaz |

**iselwen** (an Iselwen, an orveil: a hood of living night): 4 realms, 28 states, 284,200 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| MDH | Modhi Rodirik | middle_lands / Modhi Rodirik | 16 | 78 | 255,000 | Dolmu |
| ISM | Isemkei | magical_lands / the Magic Islands | 9 | 45 | 18,200 | Elhul |
| STE | Sterr-Chalwe | west_lands / Ergo highlands | 3 | 11 | 11,000 | Ergo Sea Landing |
| ISD | Isdun | north_lands / Eagle Forest | 0 | 0 | 0 | Albakrag |

**selaar** (a Selaar, an ossaruun: a thicket of white branching bone round a mossy core): 4 realms, 12 states, 18,200 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| MIH | Mishaleth | magical_lands / the Fallen Forest's south edge | 8 | 47 | 8,100 | Sooravelsaa |
| SAE | Saenntarv | cold_lands / Austklev's coast forest | 2 | 6 | 2,200 | Morvosoolden |
| TTH | Tathai | tritons_islands / Tath Forests on Adel | 2 | 3 | 7,900 | Dorratarrel |
| DRN | Dransel | north_lands / east Swy Forest | 0 | 0 | 0 | Albadaelor |

**meqqar** (a Meqqar, a sulvaith: living steam housed in a borrowed shell): 4 realms, 9 states, 716,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| ILA | Ilathel | magical_lands / Lake Lozo | 3 | 15 | 5,000 | Melqatarreq |
| ILM | Ilamola | lands_of_the_sun / Sun Lake Shallows | 3 | 35 | 69,000 | Teqotaqar |
| MLM | Melmeq | east_lands / Hot Lake Reeds | 2 | 8 | 401,000 | Hot Lake |
| KOA | Korasuna | islands_of_the_south / Bukonyan lagoon | 1 | 3 | 241,000 | Ormekk |

**ushkaal** (an Ushkaal, a kaathrel: a figure wound from one living thread): 1 realms, 5 states, 463,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| KAA | Kaaloor | east_lands / deep Obmi Jungle | 5 | 19 | 463,000 | Ushekshakku |

**rokas_people** (one of Roka's people, a rhino-headed folk): 1 realms, 5 states, 31,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| ABY | The Abyss | ember_lands / the Abyss floor | 5 | 13 | 31,000 | Roka's Hall |

#### B. Other invented strange peoples (not animal-headed)

**kuthar** (a barrow-king of the Kuthar, a skeleton in gold): 5 realms, 12 states, 53,700 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| VRH | Vorheul | cold_lands / the north snowfields toward the Roof Cliffs (the K87 wasteland realm: the oldest Sunfields barrows) | 4 | 21 | 1,400 | Karunathur |
| KNO | Knorskar | north_lands / Deelor isle | 3 | 13 | 13,000 | Deelvas |
| STO | Sterrotumai | tritons_islands / Sterrotumai isle | 3 | 9 | 12,000 | Melkogardai |
| RHV | Rhavoth | middle_lands / Grey Hills barrow-field (claims Herez; a lesser Kalioth crown) | 1 | 4 | 1,300 | Rhachichoria |
| NGH | Naghkrum | dark_lands / Nothingness Peninsula | 1 | 4 | 26,000 | Zoalbas |

**rudthel** (a Rudthel blood noble): 3 realms, 4 states, 71,400 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| NLD | Noaldel | dark_lands / inland of the Blackton coast | 2 | 3 | 5,200 | Kuthamur |
| KAU | Kaurnolk | middle_lands / Semi Sea under the Organ foothills | 1 | 2 | 58,000 | Saelaul |
| NLK | Neelkarun | north_lands / Etonia ridge above R'en | 1 | 10 | 8,200 | Wendaul |

**tzorrin** (a Tzorrin stone-gaze matriarch, a woman): 1 realms, 5 states, 11,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| UKA | Ukhazorr | middle_lands / Tinta Hills on Aenor Isle | 5 | 13 | 11,000 | Pael |

**chalgwyn** (a Chalgwyn, a spirit of the groves): 6 realms, 44 states, 741,200 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| WEL | Welce-Gwit | west_lands / Swamp Forests by the Herlitz | 24 | 105 | 452,000 | Shaolhae |
| SUY | Suyotamo | islands_of_the_south / rain-grove of the Wide Mountains | 9 | 19 | 166,000 | Henoch |
| BLU | Bethu-Lun | west_lands / Cologon Forest | 4 | 16 | 96,000 | Fochael |
| AEL | Aelisiel | magical_lands / Zilin Forests | 3 | 13 | 5,200 | Olhae |
| SUL | Sulbael | middle_lands / Safeton Wood | 2 | 5 | 21,000 | Dolepar |
| HLG | Halgloch | cold_lands / the Cold Tarn | 2 | 4 | 1,000 | Wefen |

**zhavesh** (a Zhavesh, an ash wraith): 2 realms, 6 states, 21,400 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| SKU | Skurmash | dark_lands / north rim of the Goldoroth Ash Fields | 3 | 8 | 5,400 | Naghdurg |
| ZHA | Zhavokh | ember_lands / Vokh-Gul and Vokh-Ashkar | 3 | 7 | 16,000 | Khazel-Khazu |

**hoolshiin** (a Hoolshiin, a glass-born): 3 realms, 5 states, 72,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| KHR | Khrazael | ember_lands / Fornia isle | 2 | 14 | 26,000 | Shelooshil |
| FII | Finingrenros | south_lands / Finingrenros | 2 | 17 | 27,000 | Faspael |
| LBS | Lebshiin | south_lands / white dunes at the Hardtmuth foot | 1 | 2 | 19,000 | Dusenkrooma |

**kaar** (a Kaar, a golem of sand, clay or iron): 2 realms, 6 states, 324,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| BRZ | Barzoth | east_lands / the Barzoth ruin by Erco's Kalioth | 3 | 13 | 227,000 | Litedor |
| ZAA | Zaahduum | south_lands / caves of the southern Noris Desert belt | 3 | 16 | 97,000 | Viik-Leb |

**dunorar** (a Dunorar, a one-eyed forge giant): 3 realms, 6 states, 500,900 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| DNR | Dunorum | east_lands / Drak Furnace | 3 | 7 | 77,000 | Urmaarobruun |
| SUK | Sukro | lands_of_the_sun / Sukro Mountains | 2 | 20 | 6,900 | Ooloram |
| HRD | Hardfich | east_lands / Hardfich | 1 | 9 | 417,000 | Lithathur |

**koldrok** (a Koldrok, an ice troll): 4 realms, 14 states, 656,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| TIN | Tinton | cold_lands / Tinton | 7 | 42 | 3,000 | Lyrim |
| VST | Vestmurt | cold_lands / glacier valleys below the Icy crest | 3 | 6 | 1,000 | Hilfas |
| SHH | Sheekhadar | east_lands / Woqood Spires | 3 | 9 | 651,000 | Kauraul |
| TRR | Torrum | cold_lands / below the Fearno crest | 1 | 2 | 1,000 | Blegrok |

**tiruun** (a Tiruun, a frost giant): 3 realms, 10 states, 637,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| ESI | Esiurth | east_lands / Esiurth | 5 | 42 | 364,000 | Oruunogorun |
| BUU | Bruunar | east_lands / the Melty pocket (holds the Melty Pass) | 3 | 16 | 272,000 | Hoorunogorun |
| ORN | Oraunos | cold_lands / above Austklev | 2 | 7 | 1,000 | Urmaarodorun |

**groonar** (a Groonar, a stone giant): 2 realms, 4 states, 5,300 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| HAP | Hapos | tritons_islands / Hapos Mountains on Raerby | 3 | 9 | 2,600 | Maranooloram |
| MAS | Maruunos | dark_lands / Giant Forest on the Giant River (the K66 giants) | 1 | 6 | 2,700 | Oruunotarmon |

**nyelith** (a Nyelith, a ghost of the drowned archive): 1 realms, 1 states, 2,500 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| FIL | Filion | magical_lands / the Lost Lands under the Herrodon crest | 1 | 4 | 2,500 | Nerilaethiel |

**taxum** (a Taxum scholar, the remnant of the necromancers): 2 realms, 5 states, 63,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| NOQ | Noquis | ember_lands / Unlo isle (Elzon's book of names) | 4 | 7 | 34,000 | Xulaul |
| TLS | Talsel | middle_lands / the Stone Forest (crown scholars, secretly Elzon's remnant) | 1 | 1 | 29,000 | Izetume |

**devils** (the devil of Ergos): 1 realms, 1 states, 218,000 people.

| Tag | Realm | Region / place | States | Provinces | Population | Capital state |
|---|---|---|---|---|---|---|
| ERG | Ergos | east_lands / Ergos caldera (holds the Ergos Throat) | 1 | 7 | 218,000 | Casnamo |

Repeated concepts the owner's rule of one small remote realm per people (K215) touches: Venkir 8 realms, Streimai 7, Chalgwyn 6, Kuthar 5, Gwyrrith 5, Nurioth 5, nine more peoples with 3 or 4 realms; goblins hold 12 realms in 8 regions (the vault places goblins in sheltered valleys of the southern Cold Lands and the realm of the hobgoblin king), yeti 5, small folk 3 (Kea in the Islands of the South holds 2.6 million small folk, more than Dobbum, which `owner_drawings.json` calls their homeland), trolls 3 plus 4 ice-troll realms, mycids 2 plus the Lumwen "Mushroom Head".
The largest strange realms are far from small: Vatolt 27 states, Nurolena 27, Ngiruwa 27, Welce-Gwit 24, Tamoyyan 18, Modhi Rodirik 16, Vindklev 15, Vengaron 12.

## 3. The realms the owner named

### "Roosts": Vengaron (VNG)

- Where: Dolgarunon isle, Ember Lands, centre (3445, 2024), directly south of Mirolon (MIR centre (3405, 1917)) across the Sea of Ikkaderik; the owner's "Roosts" matches its ruler "Roost-Mother Tirrekka Kirrashrai" (`VNG_zin_ruler`) and the harpies' "roosts" in its texts. No realm, state or town in the game is named "Roosts".
- Size: 12 states, 43 provinces (Mirolon has 9 states and 22 provinces), 338,000 people, an island realm; capital Kivensitre (state 1877).
- People: Venkir, cliff harpies ("a Venkir, a cliff harpy", raptor heads in the pictures), culture `cliff_harpies`.
- Neighbours: none by land; it shares the Sea of Ikkaderik with Mirolon, Krittik and Halia.
- How it got there: roster `source` `{decision: K94, plan: docs/plans/owner_review_20261105/creature_realms.md}`, `weight.targetStates` 1; the map write gave it the whole island (12 states, 12 times its target): see "Systemic causes", 2.
- The same fault: Krittik (KRT), goblins on the east end of the Mirolon Mountains with 600,000 people and a capital point whose basis is "The drawn Mirolon its place names", and Brekund (BEK), a 2-state dwarf realm on Mirolon's border with a sea coast, both sit on land next to Mirolon; Halia (HAL) holds the owner's drawn Mirolon neighbours Mirodor, Mencnon, Bennen, Gelon and Dra (its `formerLabels`).

### Ukhazorr (UKA)

- Where: "Tinta Hills on Aenor Isle", Middle Lands, centre (2770, 1379), on the Bay of Borrak and the Sea of Dolon; its only land neighbour is Aenor (16 shared province borders). The Middle Lands dossier records that "Rish and the Tinta Hills of Aenor Isle lie on the mainland in the model" (`docs/lore/regions/middle_lands.md` line 543), so on the game map the Tinta Hills are joined to Aenor's own coast, while Aenoro's 13 states form the isle with no land neighbour.
- Size: 5 states, 13 provinces, 11,000 people (Pael, the capital, a coastal `town` of 4,910); its states are plains and mountain, three coastal; Aenoro (ORH), the crown's own isle, has 13 states and 246,000 people.
- People: Tzorrin, "a Tzorrin stone-gaze matriarch" (a gorgon; ruler "Tzerra, Eldest Mother of the Tinta"), culture `stone_gaze_mothers`.
- Independent: no overlord in the roster or in `history/countries/UKA`; not in the Oath of Parim.
- How it got there: roster `source` `{decision: K94}`, `capital.basis` "The drawn Tinta its place names" (the owner's Aenor Isle sheet has a label "Tinta"; a second label "Tinta Rocky Lands" is on his Ember Lands sheet); `weight.targetStates` 1, written 5.
- The fault the owner names (an independent invented realm on Aenor's own fertile coast) also fits the other strange realms inside or against Aenor's land: Talsel (TLS, Taxum, 1 state inside Aenor, "secretly Elzon's remnant"), Etzurrin (ETZ, bog witches in the Saeton Swamp), Vaemur (VAE, fish-folk on Dumgil isle), Verdahil (VRD, satyrs on the Konori Heights, bordering Aenor), Noloreh (NOH, centaurs, 10 states on the Great Lake's south side), Sulbael (SUL, grove spirits in Safeton Wood), Otkrag (OTR, harpies on Selen's Hiloff Rim), Korrazek (KRR, minotaurs by the South Pass), Rhavoth (RHV, a barrow-king on the Grey Hills) and Kaurnolk (KAU, blood nobles on the Semi Sea).

### The Bloody Forest (BLO)

- Where: Middle Lands, north coast east of Aenor Forest, centre (3216, 1095).
- Size: 18 states, 62 provinces, 170,000 people; capital Giritren (state 450).
- People: men, culture `redbark_tribes` (the Wolf, Bear and Raven clans of cord-mothers in `07 - History/Roots of the Middle Lands.md`); ruler "Tzorek, son of Amaz".
- Neighbours: Konori, Aenor Forest, Hornan's Kos; coast on the Waters of Gaelselor.
- How it got there: one of the owner's original realms (former label "Bloody Forest (Y8E)", 3 states on the old map); its people "men" comes from the Middle Lands dossier, `docs/lore/regions/middle_lands.md` line 125, marked P (proposed); the vault establishes only that the Bloody Forest resists Aenor (`06 - Politics/Great Powers and Relations.md`). Nothing in the vault or the roster ties it to beasts; the "beast-clans" of `07 - History/Muzerar, the Low Country.md` line 67 are clans named after animals. Its extent is "3 states"; the map wrote 18.
- The same fault (a people that does not fit the realm's own concept): Hornan's Kos (HRN) took the Bloody Forest's people ("peopleFrom: Bloody Forest (BLO), which holds the land now", K96) and holds 10 more states of Redbark men; the Cursed Lands (CUR) are ordinary men (`veiled_folk`).

### Dlomntod (DLO)

- Where: a Magical Lands realm with two states: Velmalorvai (state 212, centre (3596, 879)) on the isle between Umbravel's south coast and the Gulf of Enliras, and Lowetarvei (state 58, centre (3723, 666)), north of Umbravel's capital Šodolôro (state 134, (3564, 765)) and inside the Dead Lands.
- Size: 2 states, 3 provinces, 8,600 people; capital Velmalorvai.
- People: Streimai, tide-dwellers (fish-folk), culture `tide_dwellers`; ruler "Tavortol of the Ebb".
- Neighbours: Umbravel and unowned land.
- How it got there: K94; the name is an uncertain reading of a label on the owner's Magical Lands sheet ("Small northern black island label", `docs/name_table.md`), listed as unplaced in `docs/lore/regions/magical_lands.md` open question 7; `capital.point` (3603, 762) with basis "The drawn Dlomntod its place names".
- Verified: one of its two states lies among Umbravel's states north of Umbravel's capital, in the Dead Lands, where K94 itself says there is "no realm in the Dead Lands". Not verified: which on-screen position the owner reads as "above Umbravel".

### Gunwyn (GNW)

- Where: West Lands, the Gunwyn Downs, centre (913, 1029).
- Size: 20 states, 82 provinces, 3,445,000 people; capital Bulligon (state 296).
- People: men, culture `gunwyn_clans`; ruler "King Herlic".
- Neighbours (eight realms): Glimkit, Thenon, Ulw-Moruk, Ulvark, Lambin, Werlendor, Girdon, Worlond; coasts on five sea regions.
- How it got there: the owner's Gunwaith (former label "Gunwaith (Y07)"), renamed Gunwyn under the owner's ruling against "-waith" names (Q-11, Q-14, `Names and Retcons.md`); the roster gives no extent in states, so its weight was its old-map count, 12 states (`former_states.json`), and the map wrote 20.
- The same fault (realms well above their stated extent): 74 realms hold at least twice their target and at least three states more. The worst are in the table below; among the owner's own realms: Selen 37 states for an extent of 9, Kingson 28 for 3, Konori 29 for 5, the Bloody Forest 18 for 3, Aenor Forest 21 for 3, Freshon 21 for 4, Elvana 36 for 2, Olen 30 for 3, Andos Enda 18 for 3, Aenor 124 for 22.

All 74 realms at twice their target or more (target from `roster.json` `weight.targetStates` for additions, else `state_assignment.json` `extentStates`):

| Tag | Realm | Region | People | States | Target | Basis | Ratio |
|---|---|---|---|---|---|---|---|
| VAT | Vatolt | cold_lands | streimai | 27 | 1 | addition | 27.0 |
| NUR | Nurolena | east_lands | nuurlen | 27 | 1 | addition | 27.0 |
| NGI | Ngiruwa | islands_of_the_south | nuurlen | 27 | 1 | addition | 27.0 |
| WEL | Welce-Gwit | west_lands | chalgwyn | 24 | 1 | addition | 24.0 |
| ELV | Elvana | lands_of_the_sun | sun_elves | 36 | 2 | extent | 18.0 |
| TAM | Tamoyyan | islands_of_the_south | streimai | 18 | 1 | addition | 18.0 |
| VID | Vindklev | cold_lands | venkir | 15 | 1 | addition | 15.0 |
| ELD | Eldafaen | magical_lands | elves | 12 | 1 | extent | 12.0 |
| VNG | Vengaron | ember_lands | venkir | 12 | 1 | addition | 12.0 |
| OLE | Olen | ember_lands | men | 30 | 3 | extent | 10.0 |
| TUM | Tumm-Melk | west_lands | rundhrem | 10 | 1 | addition | 10.0 |
| KIN | Kingson | middle_lands | men | 28 | 3 | extent | 9.3 |
| ISM | Isemkei | magical_lands | iselwen | 9 | 1 | addition | 9.0 |
| RAK | Rakhool | east_lands | suunaq | 9 | 1 | addition | 9.0 |
| LUN | The Lunts | lands_of_the_sun | goblins | 9 | 1 | addition | 9.0 |
| SUY | Suyotamo | islands_of_the_south | chalgwyn | 9 | 1 | addition | 9.0 |
| MIH | Mishaleth | magical_lands | selaar | 8 | 1 | addition | 8.0 |
| LAI | Laisura | lands_of_the_sun | chorwyn | 8 | 1 | addition | 8.0 |
| NIP | Nipalawun | islands_of_the_south | streimai | 8 | 1 | addition | 8.0 |
| PLH | Poolho | tritons_islands | yeti | 8 | 1 | addition | 8.0 |
| ANR | Aenor Forest | middle_lands | tree_people | 21 | 3 | extent | 7.0 |
| LUV | Luv-zhise | magical_lands | men | 7 | 1 | extent | 7.0 |
| ULW | Ulw-Moruk | west_lands | ulvkarn | 7 | 1 | addition | 7.0 |
| KHB | Khaarbaaz | east_lands | baazir | 7 | 1 | addition | 7.0 |
| AUO | Austoklevo | tritons_islands | ulazek | 7 | 1 | addition | 7.0 |
| ORH | Aenoro | middle_lands | men | 13 | 2 | extent | 6.5 |
| BLO | Bloody Forest | middle_lands | men | 18 | 3 | extent | 6.0 |
| ANE | Andos Enda | magical_lands | elves | 18 | 3 | extent | 6.0 |
| THY | Thylumi | magical_lands | lumwen | 6 | 1 | addition | 6.0 |
| YAS | Yasohata | islands_of_the_south | venkir | 6 | 1 | addition | 6.0 |
| KON | Konori | middle_lands | men | 29 | 5 | extent | 5.8 |
| AEN | Aenor | middle_lands | men | 124 | 22 | extent | 5.6 |
| FRE | Freshon | middle_lands | men | 21 | 4 | extent | 5.2 |
| YEN | Yeni Alang | lands_of_the_sun | sun_elves | 10 | 2 | extent | 5.0 |
| YAV | Yavieth | magical_lands | elves | 5 | 1 | extent | 5.0 |
| UKA | Ukhazorr | middle_lands | tzorrin | 5 | 1 | addition | 5.0 |
| NOH | Noloreh | middle_lands | esiroth | 10 | 2 | addition | 5.0 |
| HII | Hiimarhu | cold_lands | yeti | 5 | 1 | addition | 5.0 |
| PEK | Pellkith | west_lands | gwyrrith | 5 | 1 | addition | 5.0 |
| MRW | Morwelc | west_lands | ulazek | 5 | 1 | addition | 5.0 |
| ZIL | Zilmora | magical_lands | gwyrrith | 5 | 1 | addition | 5.0 |
| KAA | Kaaloor | east_lands | ushkaal | 5 | 1 | addition | 5.0 |
| STI | Sang Tilu | lands_of_the_sun | streimai | 5 | 1 | addition | 5.0 |
| RON | Rongayaso | islands_of_the_south | nurioth | 5 | 1 | addition | 5.0 |
| WAH | Wahatud | south_lands | men | 19 | 4 | extent | 4.8 |
| LCC | Lccimio | magical_lands | elves | 14 | 3 | extent | 4.7 |
| SEL | Selen | middle_lands | men | 37 | 9 | extent | 4.1 |
| KLU | Klungori Guard | middle_lands | men | 8 | 2 | extent | 4.0 |
| KUN | Kunhrim | middle_lands | dwarves | 8 | 2 | extent | 4.0 |
| BRR | Burrikkrit | middle_lands | goblins | 8 | 2 | extent | 4.0 |
| DNL | Dunelaeth | middle_lands | elves | 4 | 1 | extent | 4.0 |
| SEU | Sessur | north_lands | gwyrrith | 4 | 1 | addition | 4.0 |
| NIM | Nimdol | north_lands | rundhrem | 4 | 1 | addition | 4.0 |
| BLU | Bethu-Lun | west_lands | chalgwyn | 4 | 1 | addition | 4.0 |
| TRW | Tarwe-Ligh | west_lands | chorwyn | 4 | 1 | addition | 4.0 |
| MUD | Murth-Doun | west_lands | tzurkan | 4 | 1 | addition | 4.0 |
| NOQ | Noquis | ember_lands | taxum | 4 | 1 | addition | 4.0 |
| DAE | Darkhere | magical_lands | ulvkarn | 4 | 1 | addition | 4.0 |
| KIL | Kilinti | middle_lands | ents | 14 | 4 | extent | 3.5 |
| GHU | Ghurgorak | east_lands | orcs | 7 | 2 | addition | 3.5 |
| YAI | Yailanga | lands_of_the_sun | esiroth | 7 | 2 | addition | 3.5 |
| MDH | Modhi Rodirik | middle_lands | iselwen | 16 | 5 | addition | 3.2 |
| GAA | Gala | lands_of_the_sun | elves | 6 | 2 | extent | 3.0 |
| HNH | Hunhun | middle_lands | men | 15 | 5 | extent | 3.0 |
| NET | Nether | ember_lands | demons | 6 | 2 | extent | 3.0 |
| SOY | Soyano | lands_of_the_sun | sun_elves | 9 | 3 | extent | 3.0 |
| HIR | Hirolon | middle_lands | giants | 8 | 3 | extent | 2.7 |
| MSH | Mushroom Forest | magical_lands | mycids | 8 | 3 | extent | 2.7 |
| TOR | Tor Luni | lands_of_the_sun | sun_elves | 5 | 2 | extent | 2.5 |
| ABY | The Abyss | ember_lands | rokas_people | 5 | 2 | addition | 2.5 |
| SHC | Shachihata | south_lands | demons | 5 | 2 | addition | 2.5 |
| HRN | Hornan's Kos | middle_lands | men | 10 | 4 | addition | 2.5 |
| PRL | Perlona | middle_lands | men | 5 | 2 | addition | 2.5 |
| HAL | Halia | ember_lands | men | 7 | 3 | extent | 2.3 |

Scale: across the 209 realms with a target, the map wrote 1,385 states for 573 target states (2.4 times); for the 156 K94 to K128 additions it wrote 761 for 393 (1.9 times). The outliers (10 to 27 times) are realms alone on an island or in a region no other realm reached.

### King Smash: the Troll Forest (TRO)

- Where: Dark Lands, the Troll Forest (drawn "Troy's Forest"), centre (2581, 1083), between Mosgul, Skragdurg, Dondor and Hoorunoron; no coast.
- Size: 3 states, 15 provinces, 600 people; capital Holos (state 518), "The great cave of Smash".
- People and ruler: trolls (`troll_tribes`); `TRO_zin_ruler` "King Smash"; his portrait is the shared pool picture `GFX_zin_portrait_trolls_troll_tribes_male_1` (`common/characters/zin_realm_characters.txt` line 4777), not a portrait of him; the troll pool's prompts (`art/source/provenance.jsonl`, ids `v2_trolls_001`, `v4_trolls_001`) take his card `IMG_20261023_113634` as one of three references.
- How it got there: `owner_drawings.json` gives card 13 ("Smash, king of the trolls") to TRO; the roster entry comes from `docs/lore/regions/dark_lands.md` section 11 ("Smash's forest [OD; BC 13]"); `05 - Geography/Aoaz and Its Regions.md` line 19 lists the Troll Forest among the Dark Lands, from the original compendium.
- What the owner describes: a small realm near Hirolon enclosed by mountains, in the Middle Lands. Hirolon (HIR, giants, 8 states, centre (2884, 1522)) is landlocked inside its ring of stones (K89); inside the ring, Tirlan (TIR), a 1-state small-folk subject of Hirolon ("The three Hilorn valleys inside the ring of stones", former label "The Shire"), holds the kind of place he describes. TRO's centre is about 530 px from Hirolon's.
- The same fault (an owner's figure placed where the vault does not put him): Gektor was the ruler of Sempos (K214, fixed in text, culture key left).

## 4. Gnome, dwarf and dwarf-goblin realms and the water

9 of the 15 realms touch the sea or the Great Lake, 2 more (Kunhrim, Lomkerm) touch small inland lakes, and 4 touch no water (Horrost, Orewele, and the landless Hrakbrund and Mustnom).
The Great Lake is two lake provinces, 9166 and 9743 (6,345 and 7,859 px), in the strategic regions Masedael and Ammaroonoran; Parim (state 1011) stands on it.
Lake provinces carry no coastal flag, so the gnome realms show 0 coastal states in `definition.csv` while every one of them borders the Great Lake.
The record `.hoi4-agent-world.json` holds only file hashes (3,491 entries) and no coast data.

| Tag | Realm | People | Region / place | States | Capital state | States with coastal flag | Naval bases | States on the water (state: water) |
|---|---|---|---|---|---|---|---|---|
| DLD | Daldar | gnomes | middle_lands / Daldar | 1 | Lithard | 0 | 0 | 1132 Lithard: lake Masedael |
| OLO | Olodor | gnomes | middle_lands / The Deodolor Hills | 2 | Tovodor | 0 | 0 | 1394 Tovodor: lake Masedael; 2608 Sullotonnet: lake Masedael |
| SRR | Sorrolo | gnomes | middle_lands / Stone Forest by Deodolor | 3 | Grafas | 0 | 0 | 1380 Ubbommo: lake Masedael; 1381 Grafas: lake Masedael |
| BEK | Brekund | dwarves | middle_lands / Giant Mountains' west face above Herez | 2 | Thur | 2 | 2 | 1666 Ondakreg: sea Sea of Nexqarun; 1803 Thur: sea Sea of Nexqarun |
| BRU | Brundahrim | dwarves | west_lands / The Herlitz and Dusty Mountains | 6 | Hrennost | 4 | 4 | 1278 Grombul: sea Bay of Kradlon; 1296 Hrelbrokek: sea Bay of Kradlon; 1378 Trakek: sea Bay of Kradlon; 957 Hrennost: sea Bay of Kradlon |
| DSK | Daskund | dwarves | west_lands / Fog and Eye western peaks | 1 | Hrim | 1 | 1 | 425 Hrim: sea Waters of Garth-Tanu |
| GRO | Gromkerm | dwarves | west_lands / The Bolpor and Boldor Mountains | 4 | Hrunost | 2 | 2 | 601 Dovtorm: lake Pellk-Now; 602 Hrunost: sea Bay of Arligon; 633 Dundek: lake Pellk-Now; 794 Ondek: sea Bay of Arligon |
| HOT | Horrost | dwarves | north_lands / Loron Mountains | 1 | Dasktorund | 0 | 0 | none |
| HRA | Hrakbrund | dwarves | north_lands / The High Mountains | 0 | Lordarvaith | 0 | 0 | none |
| KUN | Kunhrim | dwarves | middle_lands / The Great Wall range | 8 | Hrakkerm | 0 | 0 | 861 Dovhrim: lake Hilekarun |
| LMK | Lomkerm | dwarves | north_lands / Wely and Fair ring | 2 | Siraham | 0 | 0 | 103 Horrabrund: lake Neikarun |
| RNB | Ronbo | dwarves | west_lands / Ronbo Grasslands | 4 | Ronbo Water Ford | 3 | 3 | 1273 Dusty Mountains Foothills: sea Waters of Ledmelehru; 950 Arvaud: sea Waters of Ledmelehru; 951 Ronbo Water Ford: sea Waters of Ledmelehru |
| MDK | Medek | dwarf_goblins | magical_lands / Medek isle | 2 | Kurst | 1 | 1 | 289 Kurst: sea Kurst Reach |
| MUS | Mustnom | dwarf_goblins | north_lands / The southern hills | 0 | Maslithim | 0 | 0 | none |
| ORW | Orewele | dwarf_goblins | cold_lands / The Orewell lowland | 2 | Guerlon | 0 | 0 | none |

Notes: Kunhrim's water is a one-province lake of 64 px (7773) and Lomkerm's a small lake in the Neikarun region (3641), neither a sea or the Great Lake; Medek is an island realm ("Medek isle"); Ronbo, a dwarf realm on the "Ronbo Grasslands", has three coastal states.

## 5. Names

### How names were classified

- (a) owner-established: the name equals a confirmed reading of one of his labels (`docs/name_table.md`), or appears in his own texts (`docs/lore/vault/Sources/`: the original compendium snapshot and the owner-lore files).
- (c) suspect, before (b): an uncertain label reading (OCR risk); an echo of other fiction or real myth; a generic English compound (basis `earthly` or `earthly-city`, or a map-tool word such as Foothills, Valley, Landing, Ford, Peninsula).
- (b) invented by agents: everything else, split into names an agent wrote into the vault or roster (realm names: `Peoples of the New Realms (proposed)`, `Roots of the New Realms (proposed)`, regional dossiers) and names the generator composed (`world_names.json` basis `current`, `holy`, `chart`, `substrate`, `hand`, `theme`, `roster`).
- "Meaningless syllable mix" cannot be decided by a script; every generator name is (b), and the sample below shows what they read like.
- `hand_names.json` is not the owner's: its note says "Hand-composed town names ... Each recipe is element keys of languages.json" (agent recipes such as "crown city", "grey harbour"); it yields 40 town names (basis `hand`).

### Counts

| Kind | Total | (a) label | (a) owner text | (c) uncertain reading | (c) echo | (c) English compound | (b) agent, in vault or roster | (b) agent, generated |
|---|---|---|---|---|---|---|---|---|
| Realm names | 312 | 103 | 10 | 28 | 1 | 0 | 170 | 0 |
| Seat names (largest victory point of the capital state) | 312 | 7 | 6 | 12 | 2 | 4 | 29 | 250 (2 seats have no name) |
| Victory-point names | 2,450 | 11 | 7 | 12 | 18 | 71 | 30 | 2,301 |
| State names | 2,620 | 12 | 7 | 12 | 17 | 116 | 39 | 2,417 |

Of the 170 realm names in the (b) "vault or roster" column, 37 are realms of the owner's original roster whose drawn name was replaced (see section 6), 94 are K94 creature realms, 15 are K128 realms, 19 came with K86 and K87.
Victory-point names by basis in `world_names.json`: `current` 1,729 (kept from an earlier generator run), `roster` 243, `holy` 160, `theme:ZOL` 105, none recorded 85, `hand` 40, `earthly` 33, `substrate` 18, `earthly-city` 11, `holding` 9, `theme:MSH` 7, `theme:GLR` 5, `theme:ABY` 4, `kept` 1.
No state or victory-point name repeats.

**Realm names (a) owner label, confirmed reading: 103.** ABY The Abyss; ADE Adel; AEN Aenor; ANE Andos Enda; ANR Aenor Forest; ARO Arcedor; AZA Azano; BEN Benan; BLD Buldor; BLK Blackton; BLO Bloody Forest; BOR Bordon; BRT Britadon; CLD Coldor; CRG Corogon; CUR Cursed Lands; DAK The Darks; DLN Dolon; DND Dondor; DRA Drak; DRK Dark Gate; DUL Dulundur; DUN Dun; EEK Eekedor; ERC Erco; ERO Eronola; FIL Filion; FNG Fineger; FOT Fotan; FRE Freshon; GAA Gala; GIR Girdon; GOF God Forest; GOL Goldoroth; GOO Goodin; HEO Heodwa Lands; HER Herez; HLD Holdon; HNH Hunhun; HOR Horidor; HRR Herrodon; HWN Howan; KEA Kea; KIN Kingson; KON Konori; KRA Kradlon; KRS Kersian; LAB Lambin; LEI Leimon; LEN The Lens; LER Lerendor; LIG The Lands of Light; LVF Living Forest; MAG Magical Forest; MIA Mina; MIE Miaed; MIR Mirolon; MOA Mora; MOO Molot; MOS Mostok; MSH Mushroom Forest; MUS Mustnom; NAN Nan; NAR Nara; NET Nether; NEZ Nezer; NLR Nolorim; NND Nondondor; NOL Noleksun; NRS Noris; OBM Obmi; OLE Olen; OMR Omar; ORW Orewele; PAZ Pazoma; PLL Pollos; PLO Plutondo; PLT Poloto; PRT Pertolor; RAE Raerby; REN R'en; SAO Saopon; SEI Seite Islands; SEL Selen; SFT Safeton; SHC Shachihata; SHN Shindor; SNT Santon; SOY Soyano; STA Stabilo; TES Teste; THN Thenon; TOL Tolhon; TUO Tumo; VER Verde; VRN Varnondor; WER Werlendor; WIL Wild Lands; WND Windy Lands; WRL Worlond; XIS Xison; YEI Yeti Lands; YON Yongyong

**Realm names (a) owner's own text (vault Sources): 10.** BLN Belonton; DRE Dreson; ELV Elvana; HIR Hirolon; IGA Igara; KIL Kilinti; OST Ostoroth; SUL Sulbael; TRO Troll Forest; WOR Worshipdom

**Realm names (c) uncertain label reading: 28.** ALR Alerhia (uncertain label South-Earth: Targeted crop appears ALERHIA; central letter could be T); DLD Daldar (uncertain label Middle Lands: Very small central label); DLO Dlomntod (uncertain label Magical Lands: Small northern black island label); ENH Enhis Is Rond (uncertain label Islands of The South: Written as ENHIS IS then ROND beneath; retain space separati); ESI Esiurth (uncertain label South-Earth: Small label within mountains); FEA Fearno (uncertain label Cold Lands: Final letters may be NO); FII Finingrenros (uncertain label South-Earth: Targeted crop small south edge of Miaed; letters remain ambi); GLL The Gull Kingdom (uncertain label Dark Lands: Diagonal text northwest of Britadon); HLN Halenor (uncertain label Tritons Islands: Circular label may read HALENOR or HALENOR); HRD Hardfich (uncertain label South-Earth: Targeted crop reveals longer vertical name; candidate HARDFI); HRN Hornan's Kos (uncertain label Middle Lands: Small label on eastern ridge); IFO Infous (uncertain label Middle Lands: Text on eastern edge of Aenor); KER Keredor-Hellekton (uncertain label East-Earth: Written KEREDOR-HELLEKTON; pale lower word could end KTON or); KLU Klungori Guard (uncertain label Middle Lands: Small northeastern label); KUN Kunhrim (uncertain label Middle Lands: Eastern green edge); LCC Lccimio (uncertain label Magical Lands: Small coastal label above Mushroom Forest); LUN The Lunts (uncertain label Sunhot: Southern tip of Hol); LUT Luthuus (uncertain label South-Earth: South edge of gray stripe); LUV Luv-zhise (uncertain label Magical Lands: Small text within Mushroom Forest); MDH Modhi Rodirik (uncertain label Magical Lands: Targeted crop far-west green strip; partial left-edge name r); MDK Medek (uncertain label Magical Lands: Small upper-right black island); NOH Noloreh (uncertain label Middle Lands: Vertical text beside lake); ORA Orato (uncertain label South-Earth: Northwestern island beside ocean); PON Pornivior (uncertain label South-Earth: Large gray center-south territory); POT Portogalor (uncertain label Cold Lands: Written PORTOGALOR; preserve possible word boundary ambiguit); PRL Perlona (uncertain label Middle Lands: Grey-green patch between the Dragon Mountain and Noleksun, d); TIN Tinton (uncertain label Cold Lands: Written TINTON or TINTON with large spacing); WOQ Woqood (uncertain label South-Earth: Large pale northern territory; letter Q uncertain)

**Realm names (c) echo: 1.** MLK Melkgard (-gard (Norse Asgard/Midgard))

**Realm names (b) agent name written into the vault or roster: 170.** AEL Aelisiel; ALN Alangsol; ASH Ashnuur; ATS Atssuun; AUO Austoklevo; AUT Austklev; BAU Brakurg; BEK Brekund; BLU Bethu-Lun; BRR Burrikkrit; BRU Brundahrim; BRZ Barzoth; BUD Burndrik; BUN Burnikit; BUU Bruunar; DAE Darkhere; DLB Delbiz; DNL Dunelaeth; DNR Dunorum; DNT Dountumm; DOB Dobbum; DOL Dolpar; DRN Dransel; DSK Daskund; DUS Duskit; DWA Dwaarqaad; ELD Eldafaen; ELL Eldalaeth; ELR Eilaar; ERG Ergos; ETZ Etzurrin; GHH Ghaahu; GHU Ghurgorak; GLI Glimkit; GLM Glimzit; GLR Gloam Rings; GLT Glitritik; GNW Gunwyn; GRO Gromkerm; HAL Halia; HAP Hapos; HII Hiimarhu; HLG Halgloch; HLL Hullbrum; HLS Hailasang; HOO Hoorunoron; HOT Horrost; HRA Hrakbrund; IHU Ihuy; ILA Ilathel; ILM Ilamola; ISD Isdun; ISM Isemkei; KAA Kaaloor; KAM Kamu Lamo; KAU Kaurnolk; KHB Khaarbaaz; KHO Khorvrath; KHR Khrazael; KNO Knorskar; KOA Korasuna; KRR Korrazek; KRT Krittik; KTD Kitodolwai; KVI Kvittumm; KVT Kvitloch; LAI Laisura; LBH Lebsahia; LBS Lebshiin; LIO Liotus; LMK Lomkerm; LNW Luniwelo; MAS Maruunos; MGG Moggrum; MIH Mishaleth; MLM Melmeq; MOH Mohelin; MRW Morwelc; MSG Mosgul; MUD Murth-Doun; NAA Naamis; NGH Naghkrum; NGI Ngiruwa; NIM Nimdol; NIP Nipalawun; NIV Nivaros; NLD Noaldel; NLK Neelkarun; NMR Naelmora; NOQ Noquis; NRV Nerivaellora; NSH Neshil; NTL Naitalor; NUA Nurathis; NUH Nuhihal; NUR Nurolena; NUU Nuurkhaar; NUW Nuwanuwa; OLO Olodor; ORH Aenoro; ORN Oraunos; OTR Otkrag; OXU Oxur; PEK Pellkith; PLH Poolho; PUV Puvulan; RAK Rakhool; RFW Rifaiwe; RHA Rhachia; RHM Rhumarae; RHV Rhavoth; RIX Rikskrit; RNB Ronbo; RON Rongayaso; SAE Saenntarv; SDE Sidea; SEB Selbaaz; SEU Sessur; SHH Sheekhadar; SKB Skribik; SKO Skurmoroth; SKR Skragdurg; SKU Skurmash; SMP Sempos; SRR Sorrolo; STE Sterr-Chalwe; STI Sang Tilu; STO Sterrotumai; SUK Sukro; SUY Suyotamo; TAM Tamoyyan; THY Thylumi; TIR Tirlan; TLS Talsel; TLV Tolvael; TOR Tor Luni; TRR Torrum; TRW Tarwe-Ligh; TRY Tariyyan; TTH Tathai; TUM Tumm-Melk; UKA Ukhazorr; ULV Ulvark; ULW Ulw-Moruk; UNS Nurlaeth; VAE Vaemur; VAT Vatolt; VDN Vardorn; VES Veshazel; VID Vindklev; VND Vindael; VNG Vengaron; VRD Verdahil; VRH Vorheul; VST Vestmurt; WAH Wahatud; WEL Welce-Gwit; WEN Wennarith; WUL Wulgruk; YAI Yailanga; YAS Yasohata; YAV Yavieth; YEN Yeni Alang; YLK Yaalkhoor; ZAA Zaahduum; ZHA Zhavokh; ZHN Zhen; ZIL Zilmora; ZOL Umbravel; ZRG Zarghoroth

**Seat names (a) owner label, confirmed reading: 7.** AUT Vaestia; BLD Toples; CLD Fandanar; HLD Fentene; HOR Ollondo; MSH Mushroom Forest; RAE Ese

**Seat names (a) owner's own text (vault Sources): 6.** AEN Parim; DND Notbuton; GOL Cocanoor; LER Sonargur; NRS Furvior; PUV Nafeher

**Seat names (c) uncertain label reading: 12.** ADE Sanderz (uncertain label Tritons Islands: Written SANDERZ; possible D or O in middle); EEK Viktara (uncertain label East-Earth: Pale label near blue inlet); FEA Azenoalion (uncertain label Cold Lands: Could read AZENOALION or AZENOLION); HEO Pand (uncertain label East-Earth: Small vertical bold letters; final character unresolved); KVI Esrom (uncertain label Cold Lands: Tiny label at seam); MLK Minnolomak (uncertain label Cold Lands: Pale final letters; possible MINNOLOMAK); MOS Cereosa (uncertain label South-Earth: Dot-prefixed label in Noris); ORW Guerlon (uncertain label Cold Lands: Small bold letters; could be GUERLON or GOERLON); STA Postondoroth (uncertain label South-Earth: Dot-prefixed label below forest); WEN Datidon (uncertain label West-Earth: Curved coastal label; could read DATIDON); XIS Akahew (uncertain label Cold Lands: Could read AKAHEW or AKAHEV); ZOL Šodolôro (uncertain label Ocean of Edvoid: Diacritics visible; last O appears macron; base letters SODO)

**Seat names (c) echo: 2.** KON Arrovez (Vez (Kingdom Rush Vez'nan; also the owner's drawn island Vez)); STO Melkogardai (-gard (Norse Asgard/Midgard))

**Seat names (c) generic English compound: 4.** ABY Roka's Hall; DOL Dolpar Landing; GLR the Heart Ring; GOF the Keepers' Glade

**Seat names no name: 2.** CUR Ekhatzoz Pelz; SKB Skribik's Hollows

**Seat names (b) agent name written into the vault or roster: 29.** ANE Enliras; CRG Oslodon; DLB Furtonlin; DRE Dolido; DUL Lesderle; ELD Lenkei; ELR Eilpeel; GIR Arligon; GLI Drikzig; GNW Bulligon; HER Hugomon; HLN Sonrale; HOO Maruunos; HRR Verozo; KRA Bolbin; LAB Faennon; LIG Eldoga; MAG Lyrion; NIV Xitore; NLR Ennaton; OXU Oxur; PON Nerhuus; SNT Straton; THN Tummin; TRO Holos; UNS Umbethaleth; VND Porideon; WER Caer-Erg; WRL Tarvak

**Seat names (b) agent-generated: 250**, by basis in docs/design/world_names.json: {'None': 31, 'roster': 211, 'current': 4, 'holy': 4}. Full list: AEL Olhae; ALN Baaladbardul; ALR Porrenva; ANR Baeldran; ARO Arakaer; ASH Fesikothi; ATS Kutsek; AUO Velzukulz; AZA Ceralon; BAU Durg; BEK Thur; BEN Torni; BLK Dontadur; BLN Notle; BLO Giritren; BLU Fochael; BOR Zubudor; BRR Glimzig; BRT Fontadon; BRU Hrennost; BRZ Litedor; BUD Murkaer; BUN Burnikzig; BUU Hoorunogorun; DAE Masetume; DAK Notdertu; DLD Lithard; DLN Unzeky; DLO Velmalorvai; DNL Thamiel; DNR Urmaarobruun; DNT Ludheludre; DOB Luddum; DRA Castronuro; DRK Doldes; DRN Masorodun; DSK Hrim; DUN Dobudo; DUS Duskikhatik; DWA Daqqaad; ELL Neriryniel; ELV Googavis; ENH Suyowan; ERC Atonto; ERG Casnamo; ERO Oltekoretume; ESI Oruunogorun; ETZ Bazullekaz; FII Faspael; FIL Nerilaethiel; FNG Kapai; FOT Deoreh; FRE Hordorton; GAA Sodoli; GHH Huummal; GHU Lithafas; GLL Tirenterrek; GLM Glintburrik; GLT Gribzwick; GOO Elgagen; GRO Hrunost; HAL Halon; HAP Maranooloram; HII Tumedor; HIR Torunalos; HLG Wefen; HLL Nuunrug; HLS Tiskunthe; HNH Ulrono; HOT Dasktorund; HRA Vikhav; HRD Lithathur; HRN Kharazt Tzalir; HWN Lamowan; IFO Nimozubur; IGA Repgin; IHU Holang; ILA Melqatarreq; ILM Teqotaqar; ISD Nimbaelpael; ISM Elhul; KAA Ushekshakku; KAM Bukonyo; KAU Saelaul; KEA Tuwang; KER Nuadoso; KHB Aviintiizar; KHO Khorvazel; KHR Shelooshil; KIL Ollolor; KIN Deolofson; KLU Hungohon; KNO Deelvas; KOA Ormekk; KRR Tzarokorm; KRS Osrale; KRT Izedor; KTD Nirraverrash; KUN Hrakkerm; KVT Jokulhalv; LAI Siramur; LBH Sendumis; LBS Dusenkrooma; LCC Hidirim; LEI Saelozufas; LEN Lighon; LIO Rhemvikia; LMK Siraham; LNW Kaeralond; LUN Drikhatik; LUT Lebporia; LUV Hisemrak; LVF Aelsarnion; MAS Oruunotarmon; MDH Dolmu; MDK Kurst; MGG Oomarok; MIA Gilvian; MIE Erdozan; MIH Sooravelsaa; MIR Miherta; MLM Qorakortek; MOA Gonnois; MOH Siredor; MOO Altovian; MRW Bazulkulz; MSG Zelavlekaz; MUD Datzdrog; MUS Rusatholaul; NAA Duum-Saah; NAN Larorun; NAR Riwang; NET Zarath-Nazur; NEZ Gelroze; NGH Zoalbas; NGI Silvualnuu; NIM Bedrem; NIP Tarvei; NLD Kuthamur; NLK Wendaul; NMR Lunithamion; NND Kudaini; NOH Saelhaf; NOL Saelori; NOQ Xulaul; NRV Nethaleth; NSH Tekkakishte; NTL Litemur; NUA Hesunrusk; NUH Paredor; NUR Alfaeruvel; NUU Ulanedor; NUW Ylwylissen; OBM Kerdoco; OLE Gelbus; OLO Tovodor; OMR Vaesdeon; ORA Nodoqood; ORH Borrak; ORN Urmaarodorun; OST Ohitus; OTR Tekkaderik; PAZ Horlomon; PEK Yrrenkerrith; PLH Drankaer; PLL Havnai; PLO Vobibiz; PLT Fandhavn; POT Fellodor; PRL Doletume; PRT Minsentia; RAK Rekhihuul; REN Farnardur; RFW Stemalorvai; RHA Pordoce; RHM Rahelisiha; RHV Rhachichoria; RIX Upitkrick; RNB Durmahruk; RON Oruthfosk; SAE Morvosoolden; SAO Lochon; SDE Ponwan; SEB Razhintarun; SEI Vesko; SEL Hifeco; SEU Ylissen; SFT Nimehaf; SHC Tumasul; SHH Kauraul; SHN Hesakhoss; SKO Ghorzurk; SKR Gollonlon; SKU Naghdurg; SMP Gildanedor; SOY Ileslia; SRR Tanoporret; STE Lomenmornis; STI Dranaul; SUK Ooloram; SUL Heshahenoch; SUY Henoch; TAM Tolvelastrei; TES Testebur; THY Liyelelim; TIN Lyrim; TIR Tirbur; TLS Izetume; TLV Agtosai; TOL Migur; TOR Wefolen; TRR Blegrok; TRW Charot-Toroch; TRY Kishte; TTH Dorratarrel; TUM Belruldrem; TUO Dweeqem Nesheem; UKA Pael; ULV Halv; ULW Chus-Faenn; VAE Mortalastrei; VAT Saelmur; VDN Ornilond; VER Pelo Tamo; VES Ozmath-Vesh; VID Verrash; VNG Kivensitre; VRD Chotar-Tolipi; VRH Karunathur; VRN Varlibo; VST Hilfas; WAH Biir-Raab; WEL Shaolhae; WIL Zudertu; WND Audailon; WOQ Pehami; WOR Lenlakron; WUL Noalbur; YAI Lathero; YAS Nekkterrek; YAV Thoriveniel; YEI Ghaumbhu; YEN Sudoni; YLK Nomgar; YON Yongwa; ZAA Viik-Leb; ZHA Khazel-Khazu; ZHN Nimetume; ZIL Thelmekesseth; ZRG Braghratz

### A sample of 100 victory points (seeded draw, seed 20261121)

| Name | Owner | Points | Basis | Basis note | Class |
|---|---|---|---|---|---|
| Agtosai | TLV | 25 | roster | the capital of the realm | b-agent |
| Albirutume | AEN | 3 | current | white fire bridge | b-agent |
| Austklev Point | ORN | 4 | None |  | b-agent |
| Barud-Khoor | WAH | 1 | current | wall fort | b-agent |
| Bekurum | OST | 3 | current | lord city | b-agent |
| Choenfen | WEL | 2 | current | bark -hearth | b-agent |
| Daaluntiizar | KHB | 2 | current | hill bridge | b-agent |
| Dontadur | BLK | 25 | roster | the capital of the realm | b-agent |
| Dreng Umbi | ELV | 3 | current | grave wall | b-agent |
| Duskikhatik | DUS | 25 | roster | the capital of the realm | b-agent |
| Eshabaelim | OST | 4 | holy | ash tree -folk of | b-agent |
| Faennon | LAB | 25 | roster | the capital of the realm | b-vault |
| Faruuree | NGI | 4 | current | mountain -light | b-agent |
| Gaelmurim | NAA | 3 | holy | grey wall -folk of | b-agent |
| Garth-Salt | KRA | 2 | current | salt fort | b-agent |
| Gastbraennar | ULV | 4 | current | pass mountain -place | b-agent |
| Gelbus | OLE | 25 | roster | the capital of the realm | b-agent |
| Geretur | SEL | 4 | hand | warden tower | b-agent |
| Ghaalamh | GHH | 4 | current | high ford | b-agent |
| Gorneranon | MIR | 1 | current | black named for Ran -place of | b-agent |
| Helung Tilu | ELV | 1 | current | small city | b-agent |
| Hithelathero | YAI | 4 | current | bridge ford | b-agent |
| Iatt-Ulw | ULW | 4 | current | wolf gate | b-agent |
| Iatt-Wennar | VRN | 4 | current | river gate | b-agent |
| Icegate | CLD | 4 | earthly-city | fortress: The gate-fort on the ice road of Coldor, | c-english |
| Ilakaeriel | ANE | 4 | current | lake fire -fair place | b-agent |
| Imporia | OST | 4 | current | island harbour | b-agent |
| Iselini Rana | ELV | 4 | current | bridge star -house of | b-agent |
| Kadortarkis | MOA | 3 | current | holy forest bridge | b-agent |
| Kaurozupael | SEL | 3 | current | black bone gate | b-agent |
| Kharazt Pazar | BLO | 3 | current | ford fort | b-agent |
| Kharrin | HRN | 3 | current | named for Kharr -place | b-agent |
| Kudaini | NND | 25 | None |  | b-agent |
| Lanternmouth | BEN | 4 | earthly-city | harbour city: The lantern-tower harbour of Benan,  | c-english |
| Lappeltommel | KEA | 3 | current | coast town | b-agent |
| Lavezvuzul | MRW | 4 | current | mist night -place | c-echo |
| Lesderle | DUL | 25 | None |  | b-vault |
| Lorelitetume | KON | 3 | current | bright coast bridge | b-agent |
| Lornolkim | VND | 4 | holy | bright moon -folk of | b-agent |
| Ludheludre | DNT | 25 | roster | the capital of the realm | b-agent |
| Ludhenurmbe | TUM | 2 | current | white bridge | b-agent |
| Maksakaris | OST | 4 | current | pass tower | b-agent |
| Melwei | None | 2 | current | river -shore | b-agent |
| Molayang Dola | SOY | 4 | current | deep marsh -place | b-agent |
| Murtotolwai | BEN | 4 | current | wall bridge | b-agent |
| Nahlal | GHH | 4 | current | lake -cave | b-agent |
| Naozaul | AEN | 4 | current | new bone hall | b-agent |
| Nerilaethiel | FIL | 25 | roster | the capital of the realm | b-agent |
| Nimeboretume | KIN | 3 | current | low north bridge | b-agent |
| Nimekragemur | AEN | 4 | current | low cliff wall | b-agent |
| Nimizesul | KON | 2 | current | low star spring | b-agent |
| Nimozupael | SEL | 3 | current | low bone gate | b-agent |
| Nirrakka | VID | 2 | current | coast -nest | b-agent |
| Nosenmornis | ISM | 3 | current | north fort | b-agent |
| Nuvtuldumis | OST | 4 | current | new hill hall | b-agent |
| Olhae | AEL | 25 | roster | the capital of the realm | b-agent |
| Oruunulmaros | HIR | 1 | current | holy named for Ulmar -seat | b-agent |
| Ozmath-Khazu | NET | 4 | current | hill hall | b-agent |
| Ozmath-Khorv | NET | 1 | current | horn hall | b-agent |
| Pale Cross | ZOL | 2 | theme:ZOL |  | b-agent |
| Parim | AEN | 25 | None |  | a-owner-text |
| Pellktunn | KVT | 4 | current | marsh town | b-agent |
| Qaas-Oor | NRS | 1 | current | forest ford | b-agent |
| Qaas-Tirak | NRS | 4 | current | road ford | b-agent |
| Qaasiq | ORA | 4 | current | ford -well-place | b-agent |
| Renhuldund | TUM | 2 | current | hill hall | b-agent |
| Rhachiwahae | MIE | 3 | current | red oasis | b-agent |
| Rhemmarkasis | OST | 4 | current | grey field ford | b-agent |
| Rime Hold | MSH | 3 | theme:MSH |  | b-agent |
| Ruanvaen | ELD | 2 | current | root gate | b-agent |
| Ruhunalnuu | NUR | 3 | current | dark hall | b-agent |
| Ruhunyavuu | NGI | 4 | current | dark bridge | b-agent |
| Rusozumur | SEL | 2 | current | red bone wall | b-agent |
| Ruvotunnai | SEI | 3 | current | red town | b-agent |
| Sacaraso | PON | 1 | current | ash tower | b-agent |
| Saelesilemur | FRE | 4 | current | holy silver wall | b-agent |
| Saelkirbur | None | 1 | holy | holy eagle town | b-agent |
| Saellithot | NAA | 4 | holy | holy coast -high place | b-agent |
| Saelronim | CRG | 2 | holy | holy named for Ron -folk of | b-agent |
| Sengwa Kolan | NAR | 3 | current | dark fort | b-agent |
| Sengwa Tonka | YON | 4 | current | stone fort | b-agent |
| Shemiq | NAA | 3 | current | sun -well-place | b-agent |
| Silfhavn | None | 1 | current | silver harbour | b-agent |
| Sooravelsaa | MIH | 25 | roster | the capital of the realm | b-agent |
| Suyowan | ENH | 25 | None |  | b-agent |
| Tarekverrash | VID | 2 | current | king hall | b-agent |
| Thur | BEK | 25 | roster | the capital of the realm | b-agent |
| Toples | BLD | 25 | roster | the capital of the realm | a-label |
| Tromdolm | RNB | 1 | current | great wall | b-agent |
| Urum-Barz | ORA | 4 | current | iron city | b-agent |
| Uumugarmu | HII | 2 | current | low fort | b-agent |
| Vasbur | LER | 3 | current | ford town | b-agent |
| Velmanesomai | TAM | 4 | current | valley star -landing | b-agent |
| Venihamiel | MAG | 2 | current | valley house | b-agent |
| Viiralkhazun | ALN | 4 | current | wind fort | b-agent |
| Wakan Nawa | ENH | 4 | current | forest town | b-agent |
| Zafbetia | LIO | 1 | current | north house | b-agent |
| Zafbiria | OST | 4 | current | north well | b-agent |
| Zurkbrak | GHU | 2 | current | wall forge | b-agent |
| the Heart Ring | GLR | 25 | roster | the capital of the realm | c-english |

### The owner's four examples

| His example | In the game | Where it came from |
|---|---|---|
| Honan's Kos | Hornan's Kos (HRN), a 10-state realm of Redbark men on the Organ Mountains' ridge, capital state "Organ Wall Fortress", seat Kharazt Tzalir | An uncertain reading of a small label on his Middle Lands sheet ("Small label on eastern ridge", `docs/name_table.md` line 386); made a realm by K96 ("Drawn label with no place yet (middle_lands.md 2.8)"), its people taken from the Bloody Forest. |
| Modhi Rodirik | Modhi Rodirik (MDH), a 16-state Iselwen (orveil, owl-headed in the pictures) realm of the Middle Lands, capital Dolmu | An uncertain reading on his Magical Lands sheet: "Targeted crop far-west green strip; partial left-edge name requires author review" (`docs/name_table.md` line 733). Never reviewed by him; made a realm by K96 ("Unplaced drawn label of the Magical Lands (magical_lands.md open question 7)"), its people chosen under W1 (K84). |
| Hifeco | The capital of Selen (state 699 and its seat) | Not in his labels or texts. The first map tool output wrote it (commit a8e4701e4, 18 October 2026: `STATE_666: "Hifeco"`, `VICTORY_POINTS_3382`), and the old politics table (`legacy_countries.json`: Selen, capital "Hifeco") carried it into the roster (`capital.name`, `siteId: site_selen`). |
| Sonargur | The capital of Lerendor (state 316) | In his original compendium snapshot (`Sources/ZIN Lore Compendium - original snapshot.md` line 87: "Lerendor, Sonargur, North Lands"); not on his drawings. It is the one of the four that comes from his own material. |

### Echoes of other fiction and real myth

- In map names (realms, states, towns, regions), checked word by word against a list of about 150 names from fiction and myth: no Gondolin, Isengard, Asgard, Avalon, Triton, Valhalla, Olympus or similar is left as a name.
  Left are the realm Melkgard (Isengard's replacement) and 28 distinct state and town names ending in "-gard" (21, Coldic: Novvaitgard, Vindgard, Austgard, Blodgard and others) or "-gardai" (7, of the chart islanders) and five "Vez" names (Arrovez, the seat of Konori; Novez Bay; Lavezvelzaz; Lavezvuzul; Vezuluzhem), "Vez" being Kingdom Rush's Vez'nan as well as the owner's drawn island Vez.
- In player text (English localisation values), the retired names are still written: Isengard in 89 lines (chronicle, Coldor's focus tree: "Bread for Isengard"), Gondolin 36, Asgard 19 (chronicle `zin_chr_1002_p1` and `_p2`: "Aenor Isle with Asgard", "Selen, Kilinti, Kingson, Konori, Hunhun, Asgard and Herez"), Godland 7 (`zin_focus_regional_godland_l_english.yml`), Avalon 3 (`zin_focus_regional_avalon_l_english.yml`), Wonderland 1 (`zin_coldor_the_coast_towns_desc`), the Shire 1, Heaven 14 (Einar's vision), Triton/Tritonic 30.
- The vault itself still says "Aenor Isle ... contains Asgard" (`05 - Geography/Middle Lands and Aenor.md`) and lists Asgard among the satellites.
- The classical beings carry myth names in text: harpies (18 lines), golems (15), griffins (29), ents (78); the people names themselves (Venkir, Tzurkan, Tzorrin and so on) are original.

## 6. The owner's geographic names that the game changed or omitted

Of the 712 rows of his label table (its header counts 711 anchors), 165 stand on the map as a realm, state, town or region name; 191 were labels of realms that now carry another name or were folded into another realm (`roster.json` `formerLabels`); 143 appear only in other text (chronicle, focus or decision text, dossiers); 213 appear nowhere in the game.
The sea and ocean labels fare worst: of 74 (with two sea-or-land annotations), one ("The Seas of Lusain") is a strategic region name and one ("Hot Lake") a state; the rest are only in text or nowhere (section 7).
Sheet names are the drawings' folder names: "Dead Lands" is the drawing of Volgan's land, today the Ember Lands (Mirolon, the Nether, Nan, Nezer); "West-Earth" is the West Lands (headed "North Earth"); "South-Earth" holds the East and South Lands; "East-Earth" the North Lands; "Sunhot" the Lands of the Sun.
"Renamed" includes the borrowed names the owner himself retired (Q-11, Q-14: Asgard, Isengard, Gondolin, Avalon, Wonderland, Gunwaith and the other "-waith" names, Heaven, Godland, the Shire); every other rename is an agent's choice under the same row's sentence "The owner's place names are not used word for word where they do not fit or repeat".

Realm names his labels gave and the game replaced (selection; the full mapping is the `formerLabels` field):

| His label | The game now | Region |
|---|---|---|
| Asgard, then Orohaf | Aenoro (ORH) | Middle Lands |
| Gunwaith | Gunwyn (GNW) | West Lands |
| Argo, Pernogon | Wennarith (WEN) | West Lands |
| Windwaith | Vindael (VND) | Cold Lands |
| Wonderland | Austklev (AUT) | Cold Lands |
| Celen, Radeon, Gaadon | Kvittumm (KVI) | Cold Lands |
| Titanos | Nivaros (NIV) | Cold Lands |
| Isengard | Melkgard (MLK) | Cold Lands |
| Agoron, Belor | Glimkit (GLI) | Cold Lands |
| North Yeti Lands | Ghaahu (GHH) | Cold Lands |
| Volgan (the realm) | Puvulan (PUV) | Ember Lands |
| Demon | Khorvrath (KHO) | Ember Lands |
| Mirodor, Mencnon, Bennen, Gelon, Dra | folded into Halia (HAL) | Ember Lands, Mirolon's neighbours |
| Luminor | folded into Olen (OLE) | Ember Lands |
| The Hell | folded into the Nether (NET) | Ember Lands |
| Nazerun | folded into Nezer (NEZ) | Ember Lands |
| Gondolin, Hacsen, Vigodor | Naamis (NAA) | East Lands |
| Avalon | Rhachia (RHA) | East Lands |
| Heaven | Yeni Alang (YEN) | Lands of the Sun |
| Godland, Godson, Godton | Tor Luni (TOR) | Lands of the Sun |
| Hol, Hel, Tei | Ihuy (IHU) | Lands of the Sun |
| Greenland | Yavieth (YAV) | Magical Lands |
| The End, Endelond | Eldafaen (ELD) | Magical Lands |
| Kingdom | Dunelaeth (DNL) | Middle Lands |
| Fondor, Colost | Skragdurg (SKR) | Dark Lands |
| The Hold, Stork, Cinargo | Dolpar (DOL) | North Lands |
| Sensai, Gil'dul, Goran | Tolvael (TLV) | North Lands |
| Finn, Dunn | Kamu Lamo (KAM) | Islands of the South |
| Hky | Dobbum (DOB) | West Lands |

The full table, sheet by sheet, of every label that is not on the map:

#### Sheet "Dead Lands": 52 labels; 7 on the map as a realm, state, town or region name; 10 renamed realms; 17 only in other text; 18 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Dead Lands | region_title | confirmed | only in text (chronicle, leagues, realm_characters) |
| Sea of Deaths | sea | confirmed | nowhere in the game |
| Demonic Sea | sea | confirmed | nowhere in the game |
| Veleeda / The Dead's Sea | sea | uncertain | nowhere in the game |
| Sea of Nanor | sea | uncertain | nowhere in the game |
| Mirodor | region | uncertain | renamed: HAL Halia |
| Mencnon | region | uncertain | renamed: HAL Halia |
| Mirolon Mountains | mountains | confirmed | only in text (focus_shared_warrens) |
| Mirolon Forests | forest | confirmed | only in text (focus_mirolon) |
| The Great Swamp of Mirolon | swamp | confirmed | nowhere in the game |
| Luminor | region | confirmed | renamed: OLE Olen |
| Bennen | region | uncertain | renamed: HAL Halia |
| Gelon | region | confirmed | renamed: HAL Halia |
| Nan Mountains | mountains | confirmed | only in text (bookmark, chronicle, politics_realm) |
| Gelcon Mountains | mountains | uncertain | nowhere in the game |
| Holy Breeze | region | uncertain | only in text (bookmark, chronicle, focus_regional_olen) |
| Vez | island | confirmed | only in text (realm_characters) |
| Dra | region | uncertain | renamed: HAL Halia |
| Dum | region | uncertain | only in text (focus_regional_nan, realm_characters, red_wake) |
| Demon | region | confirmed | renamed: KHO Khorvrath, KHO Khorvrath |
| Death Forest | forest | confirmed | only in text (realm_characters) |
| Deadlands of Vez | region | confirmed | nowhere in the game |
| Nimlol | region | confirmed | only in text (focus_regional_nan) |
| Demonwig | region | uncertain | nowhere in the game |
| Demonic Mountains | mountains | confirmed | only in text (bookmark, focus_shared_zhavesh) |
| The Hell | region | confirmed | renamed: NET Nether |
| Hill of Wo | mountains | uncertain | nowhere in the game |
| Neferun | region | uncertain | nowhere in the game |
| Hell Forest | forest | confirmed | only in text (realm_characters) |
| Black Forest of Nazerch | forest | uncertain | nowhere in the game |
| Nazerun | region | uncertain | renamed: NEZ Nezer |
| Forests of Nazerch | forest | uncertain | nowhere in the game |
| Tinta Rocky Lands | region | confirmed | nowhere in the game |
| Nezerun | region | confirmed | only in text (focus_regional_nezer) |
| Nether Mountains | mountains | confirmed | nowhere in the game |
| Mountains | mountains | confirmed | only in text (bookmark, chronicle, cultures) |
| Abyss | region | confirmed | only in text (aenor_court, afrit, bookmark) |
| Vez Forest | forest | confirmed | nowhere in the game |
| Nether Mountains | mountains | confirmed | nowhere in the game |
| Sea of Nazerch | sea | uncertain | only in text (bookmark, chronicle, politics_realm) |
| Sea of Lava | sea | confirmed | only in text (bookmark, chronicle, focus_regional_nether) |
| Death Islands | islands | confirmed | nowhere in the game |
| Unlo | island | confirmed | only in text (bookmark, cultures, focus_shared_baazir) |
| Netherbus Island | island | uncertain | renamed: NET Nether |
| Tonda Rand Islands | islands | uncertain | nowhere in the game |

#### Sheet "Magical Lands": 55 labels; 18 on the map as a realm, state, town or region name; 15 renamed realms; 11 only in other text; 11 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Magic Lands | region_title | confirmed | nowhere in the game |
| Edvoid's Mistake | region | confirmed | renamed: ZOL Umbravel |
| Edvoid Ocean | sea | confirmed | nowhere in the game |
| Lost Lands | region | confirmed | only in text (additions, cultures, focus_shared_nyelith) |
| Sacomananos | region | confirmed | only in text (focus_regional_herrodon) |
| Velakton | region | confirmed | renamed: HRR Herrodon |
| Herrodon Mountains | mountains | confirmed | nowhere in the game |
| Isemkei Sea | sea | uncertain | nowhere in the game |
| Cololab Sea | sea | uncertain | nowhere in the game |
| Lustras Hills | mountains | confirmed | nowhere in the game |
| Magic Mountains | mountains | confirmed | only in text (chronicle, focus_magical_forest, focus_regional_nolorim) |
| Hiloron Mountains | mountains | uncertain | nowhere in the game |
| Nolivorak | region | uncertain | renamed: NLR Nolorim |
| Kingdom | region | confirmed | renamed: DNL Dunelaeth, DNL Dunelaeth |
| Fallen Forest | forest | confirmed | only in text (cultures, realm_characters) |
| Endelond | region | uncertain | renamed: ELD Eldafaen |
| The End | region | confirmed | renamed: ELD Eldafaen, ELD Eldafaen |
| Magic Islands | islands | confirmed | only in text (realm_characters) |
| The Magical Ocean | sea | confirmed | nowhere in the game |
| Mushroom Seas | sea | confirmed | nowhere in the game |
| Lengoli | region | uncertain | renamed: LCC Lccimio |
| Lusteli | region | uncertain | renamed: LCC Lccimio |
| Dragon's Mountain | mountains | confirmed | nowhere in the game |
| Greenland | region | confirmed | renamed: YAV Yavieth, YAV Yavieth |
| Perloia | region | uncertain | renamed: ANE Andos Enda |
| Forests of Darkhere | forest | uncertain | only in text (cultures, focus_regional_burrikkrit) |
| Cursed Mountains | mountains | confirmed | only in text (chronicle, focus_regional_burrikkrit, politics_realm) |
| Giant Mountains | mountains | confirmed | only in text (cultures, focus_regional_burrikkrit, focus_regional_kingson) |
| Zilin Forests | forest | confirmed | only in text (realm_characters) |
| Lozo | sea | confirmed | only in text (cultures, focus_shared_arcanists, realm_characters) |
| Ossa | region | uncertain | renamed: ANE Andos Enda |
| Dulo-Dulo | region | confirmed | renamed: MAG Magical Forest |
| Herez Hills | mountains | uncertain | nowhere in the game |
| Heron | region | confirmed | renamed: MAG Magical Forest |
| Lake of Mirolon | lake | confirmed | only in text (bookmark, chronicle, politics_realm) |
| Luminor | region | confirmed | renamed: OLE Olen |
| Gelon | region | confirmed | renamed: HAL Halia |

#### Sheet "South-Earth": 73 labels; 25 on the map as a realm, state, town or region name; 18 renamed realms; 6 only in other text; 24 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| South Earth | region_title | confirmed | nowhere in the game |
| South Lands | region_title | confirmed | only in text (chronicle, focus_stabilo, politics_realm) |
| Hacsen | region | uncertain | renamed: NAA Naamis |
| Vigodor | region | uncertain | renamed: NAA Naamis |
| Fladev | island | confirmed | renamed: ORA Orato |
| Khadon Ocean | sea | uncertain | nowhere in the game |
| Flaming Ocean | sea | confirmed | nowhere in the game |
| Militiv Mountains | mountains | uncertain | nowhere in the game |
| Ernois | region | uncertain | renamed: OST Ostoroth |
| Lands of Ostoroth | region | confirmed | nowhere in the game |
| The Burning Lands of Ocellios | region | uncertain | nowhere in the game |
| Cream | region | confirmed | renamed: WOQ Woqood |
| Nethnu | region | uncertain | renamed: OST Ostoroth |
| Eraver | region | uncertain | renamed: MOA Mora |
| Grova | region | confirmed | renamed: OST Ostoroth |
| Lorvens | region | uncertain | renamed: WOQ Woqood |
| Mylunur | region | uncertain | renamed: NRS Noris |
| Gondolin | region | confirmed | renamed: NAA Naamis, NAA Naamis |
| Fosoco | region | confirmed | renamed: DLB Delbiz |
| Delbiz Grasslands | region | uncertain | renamed: DLB Delbiz, DLB Delbiz |
| Alodale Desert | desert | confirmed | only in text (realm_characters) |
| Noris Desert | desert | confirmed | only in text (cultures, focus_noris) |
| Flaming Forests | forest | confirmed | only in text (cultures, realm_characters) |
| Morodor | region | confirmed | nowhere in the game |
| The Moco | region | uncertain | renamed: NRS Noris |
| Avalon / The Red Lands | region | confirmed | nowhere in the game |
| Unforgivable Lands | region | confirmed | nowhere in the game |
| Oreton | region | confirmed | renamed: STA Stabilo |
| Arcon | region | uncertain | renamed: STA Stabilo |
| Obmi Jungle | forest | confirmed | only in text (realm_characters) |
| Vodohool Forests | forest | uncertain | nowhere in the game |
| Furro | region | confirmed | renamed: STA Stabilo |
| Olor | region | confirmed | renamed: STA Stabilo |
| Pego Mountains | mountains | confirmed | nowhere in the game |
| Upland of Lava | region | confirmed | nowhere in the game |
| Blozan Lands | region | uncertain | only in text (bookmark, realm_characters) |
| Ocean of the Hellfire | sea | confirmed | nowhere in the game |
| Lands of Burning Men | region | confirmed | nowhere in the game |
| The Devil's Place | region | confirmed | nowhere in the game |
| Lands of Liotus | region | uncertain | nowhere in the game |
| Altering Lands of Death | region | confirmed | nowhere in the game |
| Reeto Seas | sea | confirmed | nowhere in the game |
| Ocean of the Sun | sea | confirmed | nowhere in the game |
| Sunhot Desert | desert | confirmed | nowhere in the game |
| Furanow Hills | mountains | confirmed | nowhere in the game |
| Nerdol Mountains | mountains | uncertain | nowhere in the game |
| Mountains of Fire | mountains | confirmed | nowhere in the game |
| Sedo Mountain | mountains | confirmed | nowhere in the game |

#### Sheet "Islands of The South": 33 labels; 8 on the map as a realm, state, town or region name; 13 renamed realms; 9 only in other text; 3 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Islands of the South | region_title | confirmed | only in text (chronicle, einar_story, ending) |
| Forests of the South | forest | confirmed | nowhere in the game |
| Light Forests of Yang | forest | confirmed | only in text (cultures, realm_characters) |
| Dunn | island | confirmed | renamed: KAM Kamu Lamo |
| Finn | island | confirmed | renamed: KAM Kamu Lamo, KAM Kamu Lamo |
| The Long Sea | sea | confirmed | only in text (decisions_kinds_b, focus_coldor, focus_shared_orc_warbands) |
| Long Islands | islands | confirmed | nowhere in the game |
| Lua | island | confirmed | renamed: ENH Enhis Is Rond |
| Angsutz | region | uncertain | renamed: ENH Enhis Is Rond |
| Wide Mountains | mountains | confirmed | only in text (bookmark, focus_shared_chalgwyn, realm_characters) |
| Yowi-yoor | region | uncertain | renamed: HWN Howan |
| The River Tich | river | uncertain | only in text (bookmark, chronicle, politics_realm) |
| Far Islands | islands | confirmed | only in text (bookmark, realm_characters) |
| Enhis Forest | forest | uncertain | only in text (bookmark, realm_characters) |
| Jingar | region | uncertain | renamed: YON Yongyong |
| Torsor | region | uncertain | renamed: YON Yongyong |
| Yongrost | region | uncertain | renamed: YON Yongyong |
| Meng | island | confirmed | renamed: YON Yongyong |
| Sharp Seas | sea | confirmed | nowhere in the game |
| Sidea Islands | islands | confirmed | renamed: SDE Sidea, SDE Sidea |
| The Rice Islands | islands | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Ihuy Seas | sea | uncertain | only in text (chronicle, politics_realm) |
| Agla | island | uncertain | renamed: KEA Kea |
| Yumbo | island | confirmed | renamed: SDE Sidea |
| Pon | island | confirmed | renamed: SDE Sidea |

#### Sheet "West-Earth": 50 labels; 11 on the map as a realm, state, town or region name; 11 renamed realms; 14 only in other text; 14 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| North Earth | map_heading | confirmed | nowhere in the game |
| Triton's Ocean | ocean | confirmed | nowhere in the game |
| The Blue Sea | sea | confirmed | nowhere in the game |
| Gunwaith | land_region | confirmed | renamed: GNW Gunwyn, GNW Gunwyn |
| Erg | mountain_range | confirmed | only in text (chronicle, cultures, focus_shared_lone_powers) |
| North Mountain | mountain | uncertain | nowhere in the game |
| South Mountain | mountain | confirmed | nowhere in the game |
| Swamp Forests | forest | confirmed | only in text (realm_characters) |
| Herlitz Mountains | mountain_range | confirmed | only in text () |
| Hky | land_region | confirmed | renamed: DOB Dobbum, DOB Dobbum |
| Ronbo Grasslands | grassland | confirmed | nowhere in the game |
| Dusty Mountains | mountain_range | confirmed | only in text (chronicle, focus_shared_delving_holds, politics_realm) |
| Soot Hills | hills | uncertain | nowhere in the game |
| Black Hills | hills | confirmed | only in text (realm_characters) |
| Kradlon Ocean | ocean | confirmed | nowhere in the game |
| Lothoro | land_region | confirmed | renamed: GIR Girdon |
| Fog Mountains | mountain_range | confirmed | nowhere in the game |
| Eye Mountains | mountain_range | confirmed | nowhere in the game |
| Sarudon | land_region | confirmed | renamed: BLD Buldor |
| Kulolo River | river | confirmed | only in text () |
| Ilurdor Sea | sea | uncertain | only in text () |
| Cologon Forest | forest | uncertain | only in text (realm_characters) |
| Cold Lands | land_region | confirmed | only in text (chronicle, cold, cultures) |
| Ergo | mountain_range | confirmed | only in text (chronicle, cultures, focus_shared_lone_powers) |
| Ergo Sea | sea | confirmed | only in text () |
| North Forests | forest | confirmed | only in text (realm_characters) |
| Bolpor Mountains | mountain_range | confirmed | nowhere in the game |
| Boldor Mountains | mountain_range | confirmed | only in text (cultures) |
| ... Island | island | uncertain | nowhere in the game |
| Sobre | land_region | confirmed | renamed: CRG Corogon |
| Papz Swamp | swamp | uncertain | only in text (bookmark, realm_characters) |
| Canako | land_region | confirmed | renamed: SAO Saopon |
| Forbo | land_region | confirmed | renamed: CRG Corogon |
| Tsh | land_region | uncertain | nowhere in the game |
| Argo | land_region | confirmed | renamed: WEN Wennarith, WEN Wennarith |
| Pernogon | land_region | confirmed | renamed: WEN Wennarith |
| Oslinod | land_region | uncertain | renamed: VRN Varnondor |
| Trilino | land_region | confirmed | renamed: VRN Varnondor |
| ... Mountains | mountain_range | uncertain | nowhere in the game |

#### Sheet "Cold Lands": 93 labels; 22 on the map as a realm, state, town or region name; 19 renamed realms; 14 only in other text; 38 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Cold Lands | map_heading | confirmed | only in text (chronicle, cold, cultures) |
| Cold Lands of Aoaz | land_region | confirmed | nowhere in the game |
| Sea of Odor | sea | confirmed | nowhere in the game |
| Odor | island | confirmed | nowhere in the game |
| The Path to Erdae | route_annotation | confirmed | nowhere in the game |
| The Frozen Ocean | ocean | confirmed | only in text (chronicle, politics_realm) |
| Odeur Islands | island_group | confirmed | nowhere in the game |
| Parbralt | island | uncertain | nowhere in the game |
| Granfoulard | island | confirmed | nowhere in the game |
| Ard Fast | land_region | uncertain | nowhere in the game |
| Bic Lands | land_region | confirmed | nowhere in the game |
| Luivinen | city_or_locality | confirmed | nowhere in the game |
| Grindok | land_region | confirmed | only in text (focus_coldor, realm_characters) |
| Celen | land_region | uncertain | renamed: KVI Kvittumm, KVI Kvittumm |
| Essenus | land_region | confirmed | nowhere in the game |
| Azlen | land_region | uncertain | only in text (focus_coldor, realm_characters) |
| Ludghis | city_or_locality | uncertain | nowhere in the game |
| Siulas | city_or_locality | uncertain | nowhere in the game |
| Prorough | land_region | confirmed | nowhere in the game |
| Titanos | land_region | uncertain | renamed: NIV Nivaros, NIV Nivaros |
| Radeon | land_region | uncertain | renamed: KVI Kvittumm |
| Gaadon | land_region | confirmed | renamed: KVI Kvittumm |
| Ezhan | city_or_locality | uncertain | only in text (bookmark, focus_regional_isengard, realm_characters) |
| Huk | mountain_range | uncertain | only in text (focus_regional_titanos, realm_characters) |
| Sil Lands | land_region | uncertain | nowhere in the game |
| Hipolomo | land_region | uncertain | nowhere in the game |
| Eciele | city_or_locality | confirmed | nowhere in the game |
| Frozen Upsense | island | confirmed | nowhere in the game |
| Luria Ice Lands | land_region | uncertain | nowhere in the game |
| Setondse | city_or_locality | uncertain | nowhere in the game |
| Furlst | city_or_locality | uncertain | nowhere in the game |
| Hiteglsosn | city_or_locality | uncertain | nowhere in the game |
| Olsuaon | land_region | uncertain | only in text (chronicle, politics_realm, realm_characters) |
| Frozen Mountains | mountain_range | uncertain | nowhere in the game |
| Nimm Islands | island_group | confirmed | nowhere in the game |
| Seteno Mountains | mountain_range | confirmed | nowhere in the game |
| Etoses | land_region | confirmed | nowhere in the game |
| Uplands of Ice | land_region | confirmed | nowhere in the game |
| Isengard | land_region | confirmed | renamed: MLK Melkgard, MLK Melkgard |
| Isengar Mountains | mountain_range | uncertain | nowhere in the game |
| Mp'E | land_region | uncertain | only in text (bookmark, chronicle, focus_coldor) |
| Hul'... | city_or_locality | uncertain | nowhere in the game |
| Icy Mountains | mountain_range | confirmed | only in text (chronicle, realm_characters) |
| Pandar - The Frozen Seas | sea | confirmed | nowhere in the game |
| Alorio | city_or_locality | uncertain | only in text (bookmark, chronicle, focus_coldor) |
| Felkond | land_region | uncertain | renamed: CLD Coldor |
| Greenle | land_region | uncertain | renamed: CLD Coldor |
| Yeneldmore | land_region | uncertain | renamed: XIS Xison |
| Rion | land_region | confirmed | renamed: XIS Xison |
| Narnia | city_or_locality | confirmed | nowhere in the game |
| Andgas | city_or_locality | confirmed | nowhere in the game |
| Frozen Lands of Coldor | land_region | confirmed | nowhere in the game |
| Hendair | land_region | confirmed | renamed: CLD Coldor |
| Hodor | city_or_locality | uncertain | nowhere in the game |
| Coldor Mountains | mountain_range | confirmed | nowhere in the game |
| Agoron | land_region | confirmed | renamed: GLI Glimkit |
| Belor | land_region | confirmed | renamed: GLI Glimkit |
| Triton's Ocean | ocean | confirmed | nowhere in the game |
| Windwaith | land_region | confirmed | renamed: VND Vindael, VND Vindael |
| Londor | land_region | confirmed | renamed: PRT Pertolor |
| North Yeti Lands | land_region | confirmed | renamed: GHH Ghaahu |
| Naepu | land_region | confirmed | renamed: FEA Fearno |
| Cold Mountains | mountain_range | confirmed | only in text (chronicle, cultures, politics_realm) |
| Neridor | land_region | confirmed | renamed: HOR Horidor |
| Wonderland | land_region | confirmed | renamed: AUT Austklev, AUT Austklev |
| Worlond Forest | forest | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Hozoson | land_region | confirmed | renamed: WRL Worlond |
| Yeti Shallows | land_region | confirmed | only in text (bookmark, chronicle, politics_realm) |
| Crepon Islands | island_group | confirmed | nowhere in the game |
| Siroler Seas | sea | confirmed | nowhere in the game |
| Cold Ocean | ocean | confirmed | only in text (chronicle, politics_realm, realm_characters) |

#### Sheet "Middle Lands": 66 labels; 26 on the map as a realm, state, town or region name; 12 renamed realms; 15 only in other text; 13 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Middle Lands | region_title | confirmed | only in text (aenor_court, afrit, chronicle) |
| Ocean of Edvoid | sea | confirmed | nowhere in the game |
| Rim Ocean | sea | confirmed | nowhere in the game |
| Leren Ocean | sea | confirmed | only in text (focus_lerendor) |
| The Sea of Monsters | sea | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Lotloren Sea | sea | uncertain | nowhere in the game |
| Ulgus | region | uncertain | renamed: SEL Selen |
| Vothrim | region | confirmed | renamed: SEL Selen |
| Stendorler | region | uncertain | renamed: AEN Aenor |
| Olvinc-un | region | uncertain | renamed: KIN Kingson |
| Svenlor | region | uncertain | renamed: SEL Selen |
| Crown Mountains | mountains | confirmed | nowhere in the game |
| Morgan Mountains | mountains | confirmed | nowhere in the game |
| Seco Mountains | mountains | uncertain | nowhere in the game |
| Semi Sea | sea | uncertain | only in text () |
| Dewon Wood | forest | uncertain | nowhere in the game |
| Kingdom Forests | forest | confirmed | only in text (chronicle, cultures, focus_shared_middle_free) |
| Crown Sea | sea | confirmed | only in text (chronicle, politics_realm) |
| Hiloff Rim | mountains | uncertain | only in text (realm_characters) |
| Tieri | region | uncertain | renamed: AEN Aenor |
| Huno | region | confirmed | nowhere in the game |
| Hilofrim | region | uncertain | renamed: HIR Hirolon |
| Hiloron | region | confirmed | renamed: HIR Hirolon, HIR Hirolon |
| Grano | mountains | confirmed | only in text (bookmark, focus_regional_hiloron, focus_shared_small_folk) |
| Deodolor | region | uncertain | only in text (chronicle, cultures, focus_shared_middle_free) |
| Stone Forest | forest | confirmed | only in text (chronicle, cultures, focus_shared_taxum) |
| Klinti Forests | forest | confirmed | nowhere in the game |
| Klinti | region | confirmed | nowhere in the game |
| Gigantic Mountains | mountains | confirmed | nowhere in the game |
| Crown Mountains | mountains | confirmed | nowhere in the game |
| Dariap | region | uncertain | renamed: AEN Aenor |
| Great Lake | lake | confirmed | only in text (aenor_court, chronicle, cultures) |
| Novez | region | confirmed | renamed: SFT Safeton |
| Mondon | region | uncertain | renamed: AEN Aenor |
| The Ocean of Peace | sea | confirmed | only in text (focus_aenor) |
| Saeton Swamp | swamp | uncertain | nowhere in the game |
| Belurithon | region | uncertain | renamed: HER Herez |
| Dragon Mountain | mountains | confirmed | only in text (chronicle, company, cultures) |
| Magic Mountains | mountains | confirmed | only in text (chronicle, focus_magical_forest, focus_regional_nolorim) |
| The Grey Hills | mountains | confirmed | only in text (focus_shared_kuthar, realm_characters) |

#### Sheet "Aenor Isle": 7 labels; 0 on the map as a realm, state, town or region name; 1 renamed realms; 5 only in other text; 1 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Aenor Isle | map_heading | confirmed | only in text (bookmark, chronicle, deep_past) |
| Inner Seas | sea | confirmed | nowhere in the game |
| Asgard | land_region | confirmed | renamed: ORH Aenoro, ORH Aenoro |
| Rish | land_region | confirmed | only in text (chronicle, focus_regional_asgard, politics_realm) |
| Tinta | land_region | confirmed | only in text (chronicle, cultures, focus_regional_asgard) |
| Holod | land_region | confirmed | only in text (chronicle, focus_regional_asgard, politics_realm) |
| Faber | land_region | confirmed | only in text (chronicle, focus_regional_asgard, politics_realm) |

#### Sheet "Dark Lands": 55 labels; 12 on the map as a realm, state, town or region name; 12 renamed realms; 14 only in other text; 17 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Dark Lands | region_title | confirmed | only in text (aoaz_bar, bookmark, chronicle) |
| Dulundur / The Dark Sea | sea | uncertain | nowhere in the game |
| Soun Lake | lake | uncertain | only in text (chronicle, politics_realm) |
| Bredo | region | uncertain | only in text (dark, focus_goldoroth) |
| The Brooms | region | uncertain | nowhere in the game |
| Troy's Forest | forest | uncertain | renamed: TRO Troll Forest |
| The Doltu | region | uncertain | renamed: WIL Wild Lands |
| Goldoroth Volcano | volcano | confirmed | nowhere in the game |
| South Goldor | region | confirmed | nowhere in the game |
| West Goldor | region | confirmed | nowhere in the game |
| Sungodor | region | uncertain | renamed: GOL Goldoroth |
| Goldoroth Mountains | mountains | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Zuriath | region | uncertain | renamed: GOL Goldoroth |
| Goldoroth Dead Lands | region | confirmed | nowhere in the game |
| Bold | region | confirmed | renamed: DRK Dark Gate |
| Bold Border | region | confirmed | nowhere in the game |
| Belonton Borderlands | region | confirmed | nowhere in the game |
| Belonton Islands | islands | confirmed | nowhere in the game |
| Gord | region | confirmed | renamed: GOL Goldoroth |
| Beriath | region | uncertain | renamed: BRT Britadon |
| Gull Kingdom | region | uncertain | renamed: BLN Belonton |
| Gold Wides | sea | uncertain | nowhere in the game |
| Lestern Isles | islands | confirmed | renamed: BLN Belonton |
| Goldoroth Islands | islands | confirmed | nowhere in the game |
| Islands of Death | islands | confirmed | nowhere in the game |
| The Leat Sea of Dolon | sea | uncertain | nowhere in the game |
| Sea of Death | sea | confirmed | nowhere in the game |
| Sea of Darkness | sea | confirmed | only in text (chronicle, dark, focus_goldoroth) |
| Dough Forest | forest | uncertain | nowhere in the game |
| Dark Forests | forest | confirmed | only in text (chronicle, focus_shared_orc_warbands, politics_realm) |
| Dondor Forest | forest | confirmed | only in text (bookmark) |
| Forest of Nothingness | forest | confirmed | nowhere in the game |
| The Borderline of Giants | region | confirmed | only in text (chronicle, cultures, politics_realm) |
| Giant Forest | forest | confirmed | only in text (cultures, focus_shared_giant_holds, realm_characters) |
| The Giant River | river | confirmed | only in text (bookmark, chronicle, cultures) |
| Fonoor Forest | forest | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Colost | region | uncertain | renamed: SKR Skragdurg |
| Haclton Fable | region | uncertain | nowhere in the game |
| Dunbulinor | region | uncertain | renamed: DUN Dun |
| Dun Sea | sea | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Path of Dark | region | confirmed | only in text (einar_story, focus_shared_warrens, realm_characters) |
| Hills of Dark | mountains | confirmed | only in text (chronicle, politics_realm) |
| Fondor | region | uncertain | renamed: SKR Skragdurg, SKR Skragdurg |

#### Sheet "East-Earth": 60 labels; 13 on the map as a realm, state, town or region name; 19 renamed realms; 11 only in other text; 17 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| East Earth | map_heading | confirmed | nowhere in the game |
| Lerenwaith | land_region | confirmed | nowhere in the game |
| Londolo - The Great Sea of the Leviathan | sea | confirmed | nowhere in the game |
| Relendion | mountain_range | uncertain | only in text (realm_characters) |
| Allegro | land_region | confirmed | renamed: MOO Molot |
| Belg | land_region | confirmed | renamed: KER Keredor-Hellekton |
| Loron | mountain_range | confirmed | only in text (realm_characters) |
| Goran | land_region | confirmed | renamed: TLV Tolvael |
| Green Hills | hills | uncertain | nowhere in the game |
| Sensai | land_region | confirmed | renamed: TLV Tolvael |
| Gil'dul | land_region | confirmed | renamed: TLV Tolvael |
| Philippenia | island | uncertain | nowhere in the game |
| Onp Ocean | ocean | confirmed | nowhere in the game |
| Gaci Island | island | uncertain | nowhere in the game |
| Ashorn | land_region | uncertain | renamed: TOL Tolhon |
| Gul'dur | land_region | confirmed | renamed: TOL Tolhon |
| Wokla | mountain_range | uncertain | only in text (focus_regional_molot) |
| Low-ness Islands | island_group | confirmed | renamed: LER Lerendor |
| High Mountains | mountain_range | confirmed | only in text (chronicle, cultures, focus_shared_delving_holds) |
| Swy Forest | forest | uncertain | nowhere in the game |
| The Mulchy Lands | land_region | uncertain | only in text (chronicle, politics_realm, realm_characters) |
| Agniy | land_region | uncertain | only in text (chronicle, focus_regional_tolvael, politics_realm) |
| Dwarc Forest | forest | uncertain | only in text (realm_characters) |
| Nuatax | land_region | uncertain | renamed: HEO Heodwa Lands |
| Loso Mountains | mountain_range | uncertain | nowhere in the game |
| Solenkovi | land_region | uncertain | renamed: DOL Dolpar |
| Wely Mountains | mountain_range | confirmed | nowhere in the game |
| Stork | land_region | uncertain | renamed: DOL Dolpar |
| Evian Sea | sea | confirmed | nowhere in the game |
| Fair Mountains | mountain_range | confirmed | nowhere in the game |
| Cinargo | land_region | uncertain | renamed: DOL Dolpar |
| The Hold | land_region | confirmed | renamed: DOL Dolpar, DOL Dolpar |
| Solondor Mountains | mountain_range | confirmed | nowhere in the game |
| Eagle Forest | forest | confirmed | only in text (realm_characters) |
| Ferlinon | land_region | uncertain | renamed: LER Lerendor |
| Leren Ocean | ocean | confirmed | only in text (focus_lerendor) |
| Thowson | land_region | uncertain | renamed: MIA Mina |
| Mine Din | land_region | confirmed | renamed: MIA Mina |
| Fargur | land_region | uncertain | only in text (bookmark, inst) |
| Etonia Mountains | mountain_range | confirmed | nowhere in the game |
| Oirt | land_region | confirmed | renamed: EEK Eekedor |
| Pertawn | land_region | confirmed | renamed: EEK Eekedor |
| Filit | land_region | uncertain | renamed: EEK Eekedor |
| Renann Mountains | mountain_range | uncertain | nowhere in the game |
| Sea of R'en | sea | confirmed | only in text (bookmark) |
| R'en Ocean | ocean | confirmed | nowhere in the game |
| ... Mountains | mountain_range | uncertain | nowhere in the game |

#### Sheet "Sunhot": 90 labels; 9 on the map as a realm, state, town or region name; 38 renamed realms; 18 only in other text; 25 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Sunhot | region_title | confirmed | only in text (bookmark, chronicle, cultures) |
| Ihuy Islands | islands | uncertain | nowhere in the game |
| Ihuy Seas | sea | uncertain | only in text (chronicle, politics_realm) |
| The Seas of Light | sea | confirmed | nowhere in the game |
| The Sea of the Dreams | sea | confirmed | nowhere in the game |
| The Sea of Gods | sea | confirmed | only in text (bookmark, chronicle, focus_gala) |
| The Ling of Sun | sea | uncertain | nowhere in the game |
| Soyano Islands | islands | confirmed | nowhere in the game |
| Sepsei | island | uncertain | nowhere in the game |
| Tangsie | island | confirmed | renamed: SOY Soyano |
| Wenyene | region | confirmed | renamed: SOY Soyano |
| Pon | island | confirmed | renamed: SDE Sidea |
| Pinion | region | confirmed | renamed: SOY Soyano |
| Iui | island | uncertain | nowhere in the game |
| Hu | island | confirmed | only in text (bookmark, chronicle, cold) |
| Le | island | uncertain | only in text (aenor_court, afrit, aoaz_bar) |
| C | island | confirmed | only in text (additions, aenor_court, afrit) |
| Ri | island | confirmed | only in text (aenor_court, afrit, bookmark) |
| Sus | island | confirmed | renamed: IHU Ihuy |
| Tei | region | confirmed | renamed: IHU Ihuy |
| Heuj | island | uncertain | nowhere in the game |
| South Ihuy | island | uncertain | nowhere in the game |
| Armic | island | confirmed | renamed: IHU Ihuy |
| Reppe | island | uncertain | nowhere in the game |
| Hel | island | confirmed | renamed: IHU Ihuy |
| Ofos | region | confirmed | renamed: IHU Ihuy |
| Hol | island | confirmed | renamed: IHU Ihuy |
| Great Volcano | volcano | confirmed | only in text (chronicle, focus_shared_warrens, politics_realm) |
| Poyang | island | confirmed | renamed: SOY Soyano, SOY Soyano |
| Hengyang | region | confirmed | renamed: SOY Soyano, SOY Soyano |
| Heilmon | region | uncertain | renamed: SOY Soyano |
| Yungin | region | confirmed | renamed: SOY Soyano |
| Rana | island | confirmed | renamed: IHU Ihuy |
| Goldoroth Mountains | mountains | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Belonton Border | region | confirmed | nowhere in the game |
| Bold Borders | region | confirmed | nowhere in the game |
| Beriath | region | uncertain | renamed: BRT Britadon |
| Loyol | region | uncertain | renamed: SOY Soyano |
| Land of the Got | islands | uncertain | nowhere in the game |
| Biggen | island | confirmed | renamed: SOY Soyano |
| Goldoroth Islands | islands | confirmed | nowhere in the game |
| Sunhot Desert | desert | confirmed | nowhere in the game |
| North Gala | island | confirmed | renamed: GAA Gala, GAA Gala |
| Godrela | region | confirmed | renamed: TOR Tor Luni, TOR Tor Luni |
| Gala Elves | region | confirmed | renamed: GAA Gala, GAA Gala |
| Lands of Elvana | region | confirmed | nowhere in the game |
| The Yellow Sea | sea | confirmed | nowhere in the game |
| Good Volcanoes | volcanoes | confirmed | only in text (bookmark, focus_shared_nurioth, realm_characters) |
| Sunweli | region | confirmed | renamed: LIG The Lands of Light |
| Goodton | region | confirmed | renamed: GOO Goodin |
| Elvini | region | confirmed | only in text (bookmark, chronicle, focus_regional_elvana) |
| Guuden | region | confirmed | renamed: GOO Goodin |
| Land of the Sun | island | confirmed | renamed: LIG The Lands of Light |
| Godson | island | confirmed | renamed: TOR Tor Luni, TOR Tor Luni |
| The Sky of Aoaz | sea | confirmed | nowhere in the game |
| Heveneya | island | uncertain | only in text (events_mech_war, focus_gala) |
| Beforelands of Gulia | region | confirmed | renamed: LIG The Lands of Light |
| Hot Forest | forest | confirmed | only in text (realm_characters) |
| Sun Mountains | mountains | confirmed | nowhere in the game |
| Menga | region | confirmed | renamed: LIG The Lands of Light |
| Sunhot Grasslands | region | confirmed | nowhere in the game |
| Sono | region | confirmed | renamed: LIG The Lands of Light |
| Sukro Mountains | mountains | uncertain | only in text (realm_characters) |
| Sunny | region | confirmed | nowhere in the game |
| Via | region | confirmed | only in text (decisions_kinds_b, focus_shared_suunaq, technologies) |
| Lands of Igara | region | confirmed | nowhere in the game |
| Sulestie | region | uncertain | only in text (focus_gala, realm_characters) |
| Sun Lake | lake | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Lovis | region | confirmed | renamed: LIG The Lands of Light |
| Sensun | region | confirmed | renamed: LIG The Lands of Light |
| Sun God Land | region | confirmed | renamed: TOR Tor Luni, TOR Tor Luni |
| Godland | region | confirmed | renamed: TOR Tor Luni, TOR Tor Luni |
| Godton | region | confirmed | renamed: TOR Tor Luni, TOR Tor Luni |
| Sali | region | confirmed | renamed: LIG The Lands of Light |
| Sunhot Gate | region | uncertain | nowhere in the game |
| Helen | region | confirmed | renamed: LIG The Lands of Light |
| Heaven | region | confirmed | renamed: YEN Yeni Alang, YEN Yeni Alang |
| Him | region | confirmed | only in text (chronicle, company, einar_mech) |
| Dreamland | region | confirmed | nowhere in the game |
| Dein Lands | region | confirmed | renamed: LIG The Lands of Light |
| Hotstar | mountains | uncertain | nowhere in the game |

#### Sheet "Tritons Islands": 59 labels; 13 on the map as a realm, state, town or region name; 22 renamed realms; 6 only in other text; 18 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Tornado Islands | map_heading | confirmed | nowhere in the game |
| Poolho Cold Lands | land_region | confirmed | nowhere in the game |
| Panasa | mountain_range | confirmed | nowhere in the game |
| Ziza | island | uncertain | renamed: FNG Fineger |
| Fineger Islands | island_group | confirmed | only in text (chronicle, politics_realm) |
| Tritons Purasula | land_region | uncertain | nowhere in the game |
| Adel Mountains | mountain_range | confirmed | nowhere in the game |
| Tses - The Vestes | land_region | uncertain | renamed: ADE Adel |
| Beemste | land_region | uncertain | renamed: ADE Adel |
| Zuman Uplands | uplands | confirmed | nowhere in the game |
| Lusticos | city_or_locality | confirmed | only in text (realm_characters) |
| Hiohon | land_region | confirmed | renamed: ADE Adel |
| Anbei | land_region | confirmed | renamed: ADE Adel |
| ... Forest | forest | uncertain | nowhere in the game |
| Windy Seas | sea | confirmed | nowhere in the game |
| Mondeluz | island | uncertain | renamed: SEI Seite Islands |
| Eundainor | sea_or_land_annotation | uncertain | nowhere in the game |
| Kile Islands | island_group | confirmed | renamed: FNG Fineger |
| Hesos | land_region | uncertain | renamed: PLL Pollos |
| Aatah | land_region | confirmed | renamed: PLL Pollos |
| Taith Forests | forest | uncertain | nowhere in the game |
| Previous Dark | land_region | confirmed | renamed: NND Nondondor |
| Benan Mountains | mountain_range | confirmed | only in text (chronicle, politics_realm, realm_characters) |
| Bono | land_region | confirmed | renamed: BEN Benan |
| Aufoer Ocean | ocean | uncertain | nowhere in the game |
| The Cursed Square | island_group | confirmed | only in text (chronicle, deep_past, focus_regional_adel) |
| Kusu | island | confirmed | renamed: SNT Santon |
| ... island | island | uncertain | nowhere in the game |
| Dani | land_region | confirmed | renamed: SNT Santon |
| Santon Ocean | ocean | confirmed | nowhere in the game |
| Kim | island | confirmed | renamed: HLN Halenor |
| Tined | island | uncertain | renamed: HLN Halenor |
| Surla Islands | island_group | confirmed | only in text (bookmark, realm_characters) |
| Li | island | confirmed | renamed: HLN Halenor |
| Urbolon | land_region | confirmed | renamed: RAE Raerby |
| Lemo | land_region | confirmed | renamed: RAE Raerby |
| Hapos Mountains | mountain_range | confirmed | only in text (cultures, realm_characters) |
| Raerby Mountains | mountain_range | confirmed | nowhere in the game |
| Arpos | land_region | confirmed | renamed: WND Windy Lands |
| Sondor | land_region | confirmed | renamed: WND Windy Lands |
| Cheko | land_region | confirmed | renamed: WND Windy Lands |
| Amarelo | land_region | confirmed | renamed: WND Windy Lands |
| Koh... | city_or_locality | uncertain | nowhere in the game |
| Seas of Lemo | sea | confirmed | nowhere in the game |
| Amarelo Seas | sea | confirmed | nowhere in the game |
| ... red island | island | uncertain | nowhere in the game |

#### Sheet "Ocean of Edvoid": 19 labels; 1 on the map as a realm, state, town or region name; 1 renamed realms; 3 only in other text; 14 nowhere

| Owner's label | Type | Reading | What the game has now |
|---|---|---|---|
| Ocean of Edvoid | ocean | confirmed | nowhere in the game |
| Edvoid's Mistake | land_region | confirmed | renamed: ZOL Umbravel |
| Peledor | island | confirmed | only in text (chronicle, politics_realm) |
| Drolkot | island | uncertain | only in text (chronicle, politics_realm) |
| Erinlor | island | uncertain | only in text (chronicle, politics_realm) |
| Dabvi | island | uncertain | nowhere in the game |
| Aonuc | island | uncertain | nowhere in the game |
| D...kth | island | uncertain | nowhere in the game |
| Nordwind Sea | sea | uncertain | nowhere in the game |
| Nordwind | land_region | confirmed | nowhere in the game |
| ... island | island | uncertain | nowhere in the game |
| Li... | island | uncertain | nowhere in the game |
| ... island | island | uncertain | nowhere in the game |
| Bl... ... | island_group | uncertain | nowhere in the game |
| B...ntōo | island | uncertain | nowhere in the game |
| Lennn-Welao | sea_or_land_annotation | uncertain | nowhere in the game |
| L... | land_region | uncertain | nowhere in the game |
| Ned... | island | uncertain | nowhere in the game |

Region names: the game's regions are `common/` and localisation names; the thirteen roster regions keep his names (Cold Lands, West Lands, North Lands, Middle Lands, Magical Lands, Dark Lands, Ember Lands, South Lands, East Lands, Triton's Islands, Islands of the South, Lands of the Sun, Dead Lands).
The three engine continents carry agent names (`continent_names.json`: "Beyond the Rift", "The Cold West", "The Heartlands", "Proposed names").
Land strategic regions carry generated names (for example Masedael for the Great Lake's north shore); his labels "Great Lake", "Crown Sea", "The Sea of Monsters", "Rim Ocean", "Mirolon Mountains", "Mirolon Forests", "The Great Swamp of Mirolon", "Nether Mountains", "Demonic Mountains", "Death Forest" and "Hell Forest" are not map names.

## 7. Seas

The map has 164 sea strategic regions (regions whose provinces are mostly water); lakes sit inside land regions and have no name of their own.
Their names, by basis in `world_names.json`: 146 "coast" ("Bay of X", "X Deep", "Sea of X", "Waters of X", with X the nearest coastal state's or town's name), 1 "model" (Cape Tinton), 17 with no basis recorded, which are the geography model's own names kept: Bay of the Cold Lands, Bay of Arligon, Bay of Varlibo, Bay of Kradlon, Belonton Water, Sea of Dobudo, Seas of Lusain, Onp, Leren Sea, Bay of Borrak, Sea of Dolon, Nesmael, Sea of Mernon, Veshir, Vehmial, Isemkei Bay, The Rift Sea.
Only one sea name equals an owner label (Seas of Lusain); a few others are close to one (Onp from "Onp Ocean", Leren Sea from "Leren Ocean", Sea of Dolon from the uncertain "The Leat Sea of Dolon", Belonton Water from his "Belonton Border").
None of the owner's brief examples is in the game: "Dulundur / The Dark Sea" is his label on the Dark Lands sheet (uncertain first line), "Londolo - The Great Sea of the Leviathan" on the East-Earth sheet, "Demonic Sea" on the Ember Lands sheet; "Dulundur" is instead the name of an orc realm (DUL, 4 states) and of its capital region.

What the geography model called each water before the name pass, and what the game calls it now (from `map_tool_names.yml`, the map tool's names, with compass words and numerals removed):

| Model name of the water (map tool basis) | Regions | Owner label it rests on | Names in the game now |
|---|---|---|---|
| Kusmeel | 22 | - | Waters of Dimsands, Waters of Crowmoor, Sea of Stagcrag, Vestbraenn Deep, Charsands Sea, Sea of Vestpellk, Lowetarvei Sea, Waters of Duskheath, Ashridge Deep, Wolfsands Deep, Rimefell Deep, Waters of Paleridge, Gloamscar Deep, Waters of Pyreshelf, Sea of Velkbraenn, Šodolôro Bay, Lorathol Deep, Dimmount Bay, Sakar-Tumb Deep, Gulf of Poor-Sen, Sea of Wahsakaris, Nekbarudia Narrows |
| Londolo | 6 | Londolo - The Great Sea of the Leviathan (East-Earth, confirmed) | Sea of Nimughum, Waters of Gloamwold, Sea of Viklis, Paredor Deep, Neeldeel Deep, Sea of Dolido |
| Rim Sea | 6 | Rim Ocean (Middle Lands, confirmed) | Sea of Sootbarrow, Hildeel Sea, Blackridge Deep, Sea of Wolfslade, Waters of Gaelselor, Boamorv Sound |
| Pupor Sea | 6 | - | Havnai Sea, Raeko Sound, Adel Deep, Vesko Bay, Sonrale Bay, Bay of Audailon |
| The Long Sea | 6 | The Long Sea (Islands of The South, confirmed) | Sea of Chus-Eil, Sea of Ruulualnuu, Waters of Ruthilethi, Solmamai Deep, Hatayung Deep, Ormekk Sea |
| Zavrekir | 6 | - | Mahparia Roads, Bay of Larorun, Dolgiar Bay, Bay of Xirum, Bay of Albutumum, Bay of Luhaataqar |
| Norrai Sea | 5 | - | Vaittolvak Sea, Kritstikik Sea, Sea of Halghavn, Vordyaett Bay, Waters of Garth-Tanu |
| Gulf of Minnolomak | 4 | - | Sea of Lowevorlai, Waters of Meshanekk, Gulf of Klevmurt, Tishanekk Roads |
| Suddmarg | 4 | - | Norrjokul Deep, Oltbraenn Roads, Braenngast Narrows, Sea of Albalan |
| Windy Seas | 4 | - | Waters of Dolvklev, Haruhhor Deep, Vulugruv Deep, Velzukulz Sound |
| Crown Sea | 4 | Crown Sea (Middle Lands, confirmed) | Sea of Tunn-Brenn, Ruuviruvel Deep, Datidon Narrows, Waters of Garth-Lun |
| Gulf of Googavis | 4 | - | Bliknub Sea, Sea of Ruangiya, Eldoga Sea, Bay of Drikhatik |
| The Frozen Sea | 3 | The Frozen Ocean (Cold Lands, confirmed); Pandar - The Frozen Seas (Cold Lands, confirmed) | Whitemere Deep, Vestfaaenn Sea, Nirrasitre Sea |
| Siroler Seas | 3 | - | Garhugarmu Deep, Sea of Ornorunar, Melkhavn Deep |
| Pandar | 3 | Pandar - The Frozen Seas (Cold Lands, confirmed) | Cape Tinton, Sea of Vaitmurt, Akahew Narrows |
| Gorlab Sea | 3 | - | Sea of Eldatorion, Gulf of Enliras, Waters of Qaas-Khaar |
| Sala Aila | 3 | - | Snikblot Deep, Ileslia Deep, Zafimis Deep |
| Sea of Gods | 3 | The Sea of Gods (Sunhot, confirmed) | Sea of Kirinnirra, Oqakeroqqa Deep, Lyochyochi Deep |
| Dulundur Sea | 2 | Dulundur / The Dark Sea (Dark Lands, uncertain) | Liddor Deep, Zubudor Bay |
| Bay of Sonargur | 2 | - | Vikdun Deep, Vulpeel Sound |
| Bay of Enliras | 2 | - | Sea of Eldossiel, Kurst Reach |
| The Blue Sea | 2 | The Blue Sea (West-Earth, confirmed) | Waters of Tarwe-Doun, Kuthen Bay |
| Gulf of the West Lands | 2 | - | Waters of Brenn-Sudd, Bay of Eil-Gwit |
| Gaelmael | 2 | - | Rusdumdor Deep, Clayhill Bay |
| Gulf of Darkness | 2 | - | Grukbur Sea, Snagurg Sound |
| Bay of Bulligon | 2 | - | Gulf of Tumm-Tarwe, Bay of Garth-Nidd |
| The Sea of Monsters | 2 | The Sea of Monsters (Middle Lands, confirmed) | Dumboroth Sound, Bay of Gorakgor |
| The Goldoroth Wides | 2 | - | Tekkaderik Sound, Nailitim Narrows |
| Bay of the West Lands | 2 | - | Murth-Cold Reach, Lochdor Sound |
| Kradlon Sea | 2 | Kradlon Ocean (West-Earth, confirmed) | Naivenedor Sea, Gildanedor Sea |
| Seas of Lemo | 2 | Seas of Lemo (Tritons Islands, confirmed) | Waters of Ledmelehru, Bay of Rowandale |
| Santon Sea | 2 | Santon Ocean (Tritons Islands, confirmed) | Waters of Hotohusai, Cairino Deep |
| The Reeto Sea | 2 | Reeto Seas (South-Earth, confirmed) | Surzzurk Deep, Waters of Glimhollow |
| Amarelo Seas | 2 | - | Tumoko Sea, Saloyiya Bay |
| The Ihuy Sea | 2 | Ihuy Seas (Islands of The South, uncertain); Ihuy Seas (Sunhot, uncertain) | Snikskrib Deep, Upitnipik Deep |
| Naam-Maqr | 2 | - | Sea of Nexqarun, Sea of Ikkaderik |
| Veleeda | 2 | Veleeda / The Dead's Sea (Dead Lands, uncertain) | Palludun Deep, Torshiin Deep |
| Sharp Seas | 2 | - | Waters of Nirrakir, Lemostrai Deep |
| Sea of Nazerch | 2 | Sea of Nazerch (Dead Lands, uncertain) | Sea of Brinkshaft, Bay of Hesakhoss |
| Sea of Lava | 2 | Sea of Lava (Dead Lands, confirmed) | Shelooshil Deep, Zhorun Sea |
| Region 698 | 1 | - | Gulf of Tumedor |
| Bay of the Cold Lands | 1 | - | Bay of the Cold Lands (kept) |
| Region 726 | 1 | - | Eilpeel Narrows |
| Isemkei Bay | 1 | - | Isemkei Bay (kept) |
| Onp | 1 | Onp Ocean (East-Earth, confirmed) | Onp (kept) |
| Region 746 | 1 | - | Biir-Rakh Bay |
| Region 747 | 1 | - | Bay of Rynemora |
| Leren Sea | 1 | Leren Ocean (East-Earth, confirmed); Leren Ocean (Middle Lands, confirmed) | Leren Sea (kept) |
| Region 757 | 1 | - | Dolwon-Ligh Bay |
| Bay of Arligon | 1 | - | Bay of Arligon (kept) |
| Belonton Water | 1 | - | Belonton Water (kept) |
| The Rift Sea | 1 | - | The Rift Sea (kept) |
| Sea of Dolon | 1 | The Leat Sea of Dolon (Dark Lands, uncertain) | Sea of Dolon (kept) |
| Region 774 | 1 | - | Borlith Bay |
| Sea of Dobudo | 1 | - | Sea of Dobudo (kept) |
| Bay of Varlibo | 1 | - | Bay of Varlibo (kept) |
| Bay of Borrak | 1 | - | Bay of Borrak (kept) |
| Bay of Kradlon | 1 | - | Bay of Kradlon (kept) |
| Nesmael | 1 | - | Nesmael (kept) |
| Region 796 | 1 | - | Makrisahia Bay |
| Sea of Mernon | 1 | - | Sea of Mernon (kept) |
| Seas of Lusain | 1 | The Seas of Lusain (Islands of The South, confirmed) | Seas of Lusain (kept) |
| Vehmial | 1 | - | Vehmial (kept) |
| Veshir | 1 | - | Veshir (kept) |
| Region 842 | 1 | - | Ferodorien Narrows |

22 of these 65 model names rest on an owner label and covered 57 sea regions; all but the single "Seas of Lusain" were replaced by coast-derived names.

Every sea region, west to east:

| Id | Sea region | Provinces | Centre (x, y) | Regions it touches | Realms on its shores | Name basis (world_names.json) |
|---|---|---|---|---|---|---|
| 695 | Cape Tinton | 40 | 179, 506 | cold_lands | KVI Kvittumm; TIN Tinton; XIS Xison; VND Vindael | model: the model's name of a capital's site, kept for the water beside it |
| 713 | Akahew Narrows | 1 | 367, 644 | cold_lands | XIS Xison; CLD Coldor | coast: named for Akahew |
| 708 | Sea of Vaitmurt | 25 | 112, 653 | cold_lands | VND Vindael | coast: named for Vaitmurt |
| 720 | Bay of the Cold Lands | 3 | 551, 714 | cold_lands | GLI Glimkit; CLD Coldor | ? |
| 719 | Vaittolvak Sea | 38 | 382, 836 | cold_lands | VND Vindael; CLD Coldor; GLI Glimkit | coast: named for Vaittolvak |
| 748 | Vordyaett Bay | 1 | 403, 981 | cold_lands | VND Vindael | coast: named for Vordyaett |
| 737 | Sea of Halghavn | 43 | 546, 1083 | west_lands/cold_lands/tritons_islands | VND Vindael; MUD Murth-Doun; GNW Gunwyn; FNG Fineger | coast: named for Halghavn |
| 740 | Waters of Dolvklev | 48 | 179, 1106 | tritons_islands/cold_lands | VND Vindael; FNG Fineger; PLH Poolho | coast: named for Dolvklev |
| 764 | Haruhhor Deep | 41 | 180, 1309 | tritons_islands/cold_lands/east_lands | FNG Fineger; VND Vindael; PLH Poolho; ESI Esiurth | coast: named for Haruhhor |
| 768 | Vulugruv Deep | 29 | 483, 1348 | tritons_islands | AUO Austoklevo; HAP Hapos; FNG Fineger; STO Sterrotumai | coast: named for Vulugruv |
| 778 | Velzukulz Sound | 1 | 418, 1401 |  |  | coast: named for Velzukulz |
| 789 | Raeko Sound | 1 | 332, 1466 | tritons_islands | LEN The Lens; AUO Austoklevo | coast: named for Raeko |
| 784 | Havnai Sea | 30 | 198, 1489 | tritons_islands | FNG Fineger; PLL Pollos; NND Nondondor; PLH Poolho | coast: named for Havnai |
| 791 | Vesko Bay | 1 | 437, 1549 |  |  | coast: named for Vesko |
| 798 | Bay of Rowandale | 1 | 566, 1584 |  |  | coast: named for Rowandale |
| 790 | Adel Deep | 23 | 370, 1619 | tritons_islands/lands_of_the_sun | SEI Seite Islands; STI Sang Tilu; AUO Austoklevo; STO Sterrotumai | coast: named for Adel |
| 788 | Waters of Hotohusai | 41 | 127, 1646 | tritons_islands/east_lands | BEN Benan; SNT Santon; NND Nondondor; FNG Fineger | coast: named for Hotohusai |
| 799 | Sonrale Bay | 2 | 318, 1648 | tritons_islands | HLN Halenor | coast: named for Sonrale |
| 801 | Bay of Audailon | 1 | 444, 1655 | lands_of_the_sun/tritons_islands | STI Sang Tilu; WND Windy Lands | coast: named for Audailon |
| 802 | Tumoko Sea | 20 | 476, 1789 | tritons_islands/lands_of_the_sun | WND Windy Lands; RAE Raerby; IHU Ihuy | coast: named for Tumoko |
| 810 | Saloyiya Bay | 1 | 624, 1832 |  |  | coast: named for Saloyiya |
| 805 | Cairino Deep | 39 | 128, 1945 | east_lands | STA Stabilo; PLO Plutondo; OST Ostoroth | coast: named for Cairino |
| 822 | Bliknub Sea | 31 | 525, 2145 | lands_of_the_sun | LUN The Lunts; ELV Elvana; SOY Soyano | coast: named for Bliknub |
| 815 | Snikblot Deep | 29 | 273, 2245 |  |  | coast: named for Snikblot |
| 835 | Bay of Drikhatik | 1 | 507, 2251 | lands_of_the_sun | ELV Elvana; LUN The Lunts | coast: named for Drikhatik |
| 834 | Eldoga Sea | 47 | 577, 2338 | lands_of_the_sun | ELV Elvana; IHU Ihuy; GAA Gala; LUN The Lunts | coast: named for Eldoga |
| 827 | Ileslia Deep | 36 | 328, 2341 | lands_of_the_sun/tritons_islands | SOY Soyano; LUN The Lunts; LAI Laisura; SNT Santon | coast: named for Ileslia |
| 829 | Zafimis Deep | 23 | 78, 2350 | east_lands | LIO Liotus; PLO Plutondo | coast: named for Zafimis |
| 844 | Lyochyochi Deep | 14 | 454, 2488 | lands_of_the_sun | YEN Yeni Alang; YAI Yailanga; LAI Laisura; ALN Alangsol | coast: named for Lyochyochi |
| 729 | Kritstikik Sea | 28 | 696, 913 | cold_lands/west_lands | GLI Glimkit; GNW Gunwyn | coast: named for Kritstikik |
| 757 | Dolwon-Ligh Bay | 1 | 1265, 1070 | west_lands | ULW Ulw-Moruk | coast: named for Dolwon-Ligh |
| 755 | Gulf of Tumm-Tarwe | 5 | 796, 1083 | west_lands | GNW Gunwyn | coast: named for Tumm-Tarwe |
| 759 | Bay of Garth-Nidd | 1 | 826, 1096 | west_lands | GNW Gunwyn | coast: named for Garth-Nidd |
| 760 | Bay of Arligon | 6 | 1203, 1207 | west_lands | TRW Tarwe-Ligh; SAO Saopon; GRO Gromkerm; ULW Ulw-Moruk | ? |
| 765 | Waters of Garth-Tanu | 36 | 717, 1254 | west_lands | DOB Dobbum; MUD Murth-Doun; GNW Gunwyn; THN Thenon | coast: named for Garth-Tanu |
| 777 | Bay of Varlibo | 4 | 1191, 1346 | west_lands | SAO Saopon; CRG Corogon; MRW Morwelc | ? |
| 785 | Bay of Kradlon | 4 | 878, 1502 | west_lands | BRU Brundahrim; BLD Buldor; KRA Kradlon; TUM Tumm-Melk | ? |
| 781 | Naivenedor Sea | 31 | 940, 1537 | west_lands | CRG Corogon; WEL Welce-Gwit; TUM Tumm-Melk; PEK Pellkith | coast: named for Naivenedor |
| 783 | Waters of Ledmelehru | 37 | 649, 1557 | west_lands/tritons_islands | RAE Raerby; TUM Tumm-Melk; KRA Kradlon; RNB Ronbo | coast: named for Ledmelehru |
| 792 | Gildanedor Sea | 32 | 1054, 1641 | west_lands | CRG Corogon; SMP Sempos | coast: named for Gildanedor |
| 809 | Snikskrib Deep | 42 | 856, 1974 | islands_of_the_south/lands_of_the_sun | ELV Elvana; KAM Kamu Lamo; TAM Tamoyyan | coast: named for Snikskrib |
| 817 | Upitnipik Deep | 36 | 1020, 2085 | islands_of_the_south | KAM Kamu Lamo | coast: named for Upitnipik |
| 816 | Solmamai Deep | 29 | 1254, 2108 | islands_of_the_south/west_lands | TAM Tamoyyan; ENH Enhis Is Rond; VER Verde; HWN Howan | coast: named for Solmamai |
| 824 | Sea of Ruangiya | 21 | 793, 2216 | islands_of_the_south/lands_of_the_sun | ELV Elvana; SDE Sidea; KEA Kea | coast: named for Ruangiya |
| 831 | Sea of Kirinnirra | 48 | 1000, 2370 | islands_of_the_south/lands_of_the_sun | KEA Kea; SDE Sidea; TRY Tariyyan | coast: named for Kirinnirra |
| 842 | Ferodorien Narrows | 1 | 644, 2433 | lands_of_the_sun | GAA Gala; HLS Hailasang | coast: named for Ferodorien |
| 841 | Oqakeroqqa Deep | 16 | 748, 2494 | lands_of_the_sun | ILM Ilamola; TOR Tor Luni; GOO Goodin; LIG The Lands of Light | coast: named for Oqakeroqqa |
| 681 | Whitemere Deep | 18 | 1370, 49 | cold_lands | VAT Vatolt; PRT Pertolor | coast: named for Whitemere |
| 682 | Vestfaaenn Sea | 11 | 1549, 65 | cold_lands | VAT Vatolt | coast: named for Vestfaaenn |
| 683 | Nirrasitre Sea | 27 | 1800, 72 | cold_lands | VAT Vatolt | coast: named for Nirrasitre |
| 690 | Sea of Lowevorlai | 30 | 1448, 177 | cold_lands | VAT Vatolt; PRT Pertolor; GHH Ghaahu | coast: named for Lowevorlai |
| 692 | Waters of Meshanekk | 31 | 1757, 204 | cold_lands | VID Vindklev; VAT Vatolt; GHH Ghaahu; HII Hiimarhu | coast: named for Meshanekk |
| 694 | Gulf of Klevmurt | 1 | 1382, 258 | cold_lands | GHH Ghaahu; PRT Pertolor | coast: named for Klevmurt |
| 696 | Tishanekk Roads | 1 | 1709, 267 | cold_lands | VID Vindklev | coast: named for Tishanekk |
| 724 | Oltbraenn Roads | 1 | 1392, 745 | cold_lands | PLT Poloto | coast: named for Oltbraenn |
| 718 | Norrjokul Deep | 44 | 1587, 801 | cold_lands | AUT Austklev; PLT Poloto; WRL Worlond; HOR Horidor | coast: named for Norrjokul |
| 731 | Braenngast Narrows | 1 | 1407, 823 | cold_lands | WRL Worlond | coast: named for Braenngast |
| 732 | Sea of Albalan | 16 | 1313, 896 | cold_lands/west_lands | WRL Worlond; ULW Ulw-Moruk | coast: named for Albalan |
| 744 | Waters of Tarwe-Doun | 47 | 1572, 1183 | west_lands | WEN Wennarith; ULW Ulw-Moruk | coast: named for Tarwe-Doun |
| 751 | Waters of Brenn-Sudd | 34 | 1338, 1258 | west_lands | SAO Saopon; WEN Wennarith; ULW Ulw-Moruk; CRG Corogon | coast: named for Brenn-Sudd |
| 749 | Sea of Tunn-Brenn | 45 | 1897, 1406 |  |  | coast: named for Tunn-Brenn |
| 782 | Lochdor Sound | 1 | 1373, 1411 | west_lands | WEN Wennarith; CRG Corogon | coast: named for Lochdor |
| 776 | Murth-Cold Reach | 8 | 1356, 1445 | west_lands | CRG Corogon; VRN Varnondor; WEN Wennarith | coast: named for Murth-Cold |
| 786 | Datidon Narrows | 2 | 1438, 1459 | west_lands | WEN Wennarith; VRN Varnondor | coast: named for Datidon |
| 787 | Waters of Garth-Lun | 22 | 1556, 1554 | west_lands/middle_lands | WEN Wennarith; VRN Varnondor; AEN Aenor | coast: named for Garth-Lun |
| 793 | Bay of Eil-Gwit | 1 | 1351, 1554 | west_lands | CRG Corogon; VRN Varnondor | coast: named for Eil-Gwit |
| 794 | Kuthen Bay | 3 | 1332, 1564 |  |  | coast: named for Kuthen |
| 797 | Sea of Chus-Eil | 41 | 1416, 1755 | west_lands | VRN Varnondor | coast: named for Chus-Eil |
| 807 | Sea of Ruulualnuu | 33 | 1591, 1949 | islands_of_the_south/west_lands | NGI Ngiruwa; RON Rongayaso; CRG Corogon | coast: named for Ruulualnuu |
| 814 | Waters of Ruthilethi | 34 | 1484, 2060 | islands_of_the_south/west_lands | SUY Suyotamo; RON Rongayaso; HWN Howan; VER Verde | coast: named for Ruthilethi |
| 818 | Waters of Nirrakir | 37 | 1870, 2173 | islands_of_the_south | NIP Nipalawun; YAS Yasohata | coast: named for Nirrakir |
| 832 | Ormekk Sea | 31 | 1520, 2303 | islands_of_the_south | NAR Nara; YON Yongyong; ENH Enhis Is Rond; KOA Korasuna | coast: named for Ormekk |
| 820 | Lemostrai Deep | 42 | 1889, 2337 | islands_of_the_south | NAR Nara | coast: named for Lemostrai |
| 830 | Hatayung Deep | 42 | 1319, 2373 | islands_of_the_south | YON Yongyong; ENH Enhis Is Rond; KEA Kea | coast: named for Hatayung |
| 684 | Garhugarmu Deep | 26 | 2172, 222 |  |  | coast: named for Garhugarmu |
| 698 | Gulf of Tumedor | 1 | 1952, 305 | cold_lands | SAE Saenntarv; HII Hiimarhu | coast: named for Tumedor |
| 691 | Sea of Ornorunar | 24 | 1987, 329 | cold_lands | ORN Oraunos; HII Hiimarhu; SAE Saenntarv; AUT Austklev | coast: named for Ornorunar |
| 707 | Melkhavn Deep | 39 | 1962, 684 | cold_lands | AUT Austklev | coast: named for Melkhavn |
| 702 | Paredor Deep | 32 | 2402, 707 |  |  | coast: named for Paredor |
| 722 | Sea of Dolido | 19 | 2264, 972 | dark_lands | BOR Bordon | coast: named for Dolido |
| 758 | Zubudor Bay | 1 | 2380, 1090 | dark_lands | DRE Dreson; BOR Bordon; BUN Burnikit | coast: named for Zubudor |
| 762 | Belonton Water | 39 | 2401, 1317 | dark_lands | BLN Belonton; SKU Skurmash; BUN Burnikit; DRK Dark Gate | ? |
| 775 | Sea of Dobudo | 1 | 2551, 1328 | dark_lands/middle_lands | VAE Vaemur; DRK Dark Gate | ? |
| 780 | Ruuviruvel Deep | 47 | 2083, 1693 | islands_of_the_south | NGI Ngiruwa | coast: named for Ruuviruvel |
| 808 | Seas of Lusain | 27 | 2000, 1904 |  |  | ? |
| 813 | Palludun Deep | 28 | 2501, 2176 |  |  | coast: named for Palludun |
| 837 | Torshiin Deep | 32 | 2402, 2444 |  |  | coast: named for Torshiin |
| 685 | Sea of Nimughum | 30 | 2572, 188 |  |  | coast: named for Nimughum |
| 686 | Waters of Gloamwold | 35 | 3019, 253 | zols_mistake | ZOL Umbravel | coast: named for Gloamwold |
| 697 | Sea of Viklis | 23 | 2761, 506 |  |  | coast: named for Viklis |
| 706 | Hildeel Sea | 41 | 3110, 701 | north_lands/zols_mistake | ZOL Umbravel; KER Keredor-Hellekton; MIA Mina; EEK Eekedor | coast: named for Hildeel |
| 712 | Neeldeel Deep | 32 | 2750, 713 | north_lands | ELR Eilaar; NUH Nuhihal | coast: named for Neeldeel |
| 726 | Eilpeel Narrows | 1 | 2799, 735 | north_lands | ELR Eilaar | coast: named for Eilpeel |
| 734 | Vikdun Deep | 15 | 2768, 898 | north_lands | ELR Eilaar; TOL Tolhon; TLV Tolvael; LER Lerendor | coast: named for Vikdun |
| 733 | Liddor Deep | 23 | 2568, 971 | dark_lands/north_lands | ELR Eilaar; WUL Wulgruk; BOR Bordon; DND Dondor | coast: named for Liddor |
| 742 | Onp | 9 | 2759, 986 | north_lands/dark_lands | TOL Tolhon; BLK Blackton; LER Lerendor; KNO Knorskar | ? |
| 750 | Vulpeel Sound | 1 | 2870, 1003 | north_lands | LER Lerendor | coast: named for Vulpeel |
| 752 | Leren Sea | 15 | 2990, 1083 | middle_lands/north_lands | LER Lerendor; ANR Aenor Forest; FOT Fotan; SEL Selen | ? |
| 753 | Rusdumdor Deep | 13 | 2864, 1116 | dark_lands | BLK Blackton | coast: named for Rusdumdor |
| 763 | Boamorv Sound | 1 | 3146, 1120 | middle_lands | BLO Bloody Forest; ANR Aenor Forest | coast: named for Boamorv |
| 761 | Dumboroth Sound | 6 | 2800, 1178 | dark_lands/middle_lands | DUN Dun; BLK Blackton; DUS Duskit; NGH Naghkrum | coast: named for Dumboroth |
| 754 | Grukbur Sea | 26 | 2575, 1193 | dark_lands/middle_lands | GOL Goldoroth; SKR Skragdurg; DUN Dun; BRT Britadon | coast: named for Grukbur |
| 767 | Clayhill Bay | 2 | 2884, 1199 | middle_lands | SEL Selen | coast: named for Clayhill |
| 769 | Bay of Gorakgor | 1 | 2735, 1233 | dark_lands | DUN Dun | coast: named for Gorakgor |
| 772 | Nailitim Narrows | 1 | 2828, 1270 | middle_lands | SEL Selen; AEN Aenor | coast: named for Nailitim |
| 770 | Tekkaderik Sound | 4 | 2776, 1276 | middle_lands/dark_lands | OTR Otkrag; AEN Aenor; SEL Selen; DUN Dun | coast: named for Tekkaderik |
| 771 | Snagurg Sound | 2 | 2664, 1290 | dark_lands | DUN Dun | coast: named for Snagurg |
| 774 | Borlith Bay | 1 | 2813, 1295 | middle_lands | AEN Aenor | coast: named for Borlith |
| 779 | Bay of Borrak | 5 | 2740, 1425 | middle_lands | AEN Aenor; UKA Ukhazorr; ORH Aenoro | ? |
| 773 | Sea of Dolon | 32 | 2667, 1440 | middle_lands/dark_lands | ORH Aenoro; VAE Vaemur; UKA Ukhazorr; DUN Dun | ? |
| 795 | Nesmael | 41 | 2771, 1751 | middle_lands | NOH Noloreh; SFT Safeton; NRV Nerivaellora | ? |
| 804 | Sea of Mernon | 33 | 3105, 1853 | middle_lands | FRE Freshon; NOL Noleksun; SFT Safeton; SUL Sulbael | ? |
| 821 | Mahparia Roads | 3 | 3021, 2033 |  |  | coast: named for Mahparia |
| 825 | Bay of Larorun | 1 | 3163, 2103 | ember_lands | NAN Nan; PUV Puvulan | coast: named for Larorun |
| 826 | Dolgiar Bay | 1 | 2959, 2127 | ember_lands | OLE Olen; DLN Dolon | coast: named for Dolgiar |
| 823 | Veshir | 25 | 3078, 2130 | ember_lands | PUV Puvulan; KHO Khorvrath; OLE Olen; NAN Nan | ? |
| 819 | Vehmial | 32 | 2845, 2194 | ember_lands | PUV Puvulan; NOQ Noquis; DLN Dolon; ZHA Zhavokh | ? |
| 828 | Bay of Xirum | 2 | 3180, 2197 | ember_lands | ABY The Abyss | coast: named for Xirum |
| 833 | Bay of Albutumum | 1 | 3037, 2227 | ember_lands | PUV Puvulan | coast: named for Albutumum |
| 839 | Zhorun Sea | 20 | 3091, 2393 | ember_lands/south_lands | NET Nether; KHR Khrazael; SHN Shindor | coast: named for Zhorun |
| 838 | Shelooshil Deep | 39 | 2998, 2461 | ember_lands/south_lands | KHR Khrazael; SHN Shindor; NOQ Noquis; ZHA Zhavokh | coast: named for Shelooshil |
| 687 | Waters of Dimsands | 31 | 3355, 254 | zols_mistake | ZOL Umbravel | coast: named for Dimsands |
| 693 | Sea of Sootbarrow | 18 | 3206, 366 |  |  | coast: named for Sootbarrow |
| 703 | Lowetarvei Sea | 41 | 3680, 536 | zols_mistake/magical_lands | ZOL Umbravel; DLO Dlomntod | coast: named for Lowetarvei |
| 700 | Charsands Sea | 31 | 3468, 549 | zols_mistake | ZOL Umbravel | coast: named for Charsands |
| 709 | Blackridge Deep | 36 | 3256, 612 | zols_mistake/north_lands | ZOL Umbravel; MOO Molot | coast: named for Blackridge |
| 723 | Šodolôro Bay | 1 | 3611, 722 | zols_mistake | ZOL Umbravel | coast: named for Šodolôro |
| 727 | Dimmount Bay | 2 | 3667, 752 | zols_mistake | ZOL Umbravel | coast: named for Dimmount |
| 716 | Gloamscar Deep | 27 | 3766, 782 | magical_lands/zols_mistake | ZOL Umbravel; DLO Dlomntod | coast: named for Gloamscar |
| 714 | Sea of Wolfslade | 26 | 3378, 789 | zols_mistake/magical_lands | ZOL Umbravel; HRR Herrodon | coast: named for Wolfslade |
| 730 | Isemkei Bay | 8 | 3537, 844 | zols_mistake/magical_lands | ZOL Umbravel; DLO Dlomntod | ? |
| 736 | Gulf of Enliras | 6 | 3717, 884 | magical_lands/zols_mistake | DLO Dlomntod; ZOL Umbravel; FIL Filion | coast: named for Enliras |
| 747 | Bay of Rynemora | 1 | 3398, 947 | magical_lands | HRR Herrodon | coast: named for Rynemora |
| 741 | Kurst Reach | 8 | 3619, 951 | magical_lands | MDK Medek; TES Teste; FIL Filion | coast: named for Kurst |
| 739 | Sea of Eldossiel | 16 | 3784, 998 | magical_lands/zols_mistake | ANE Andos Enda; ZOL Umbravel; FIL Filion; NSH Neshil | coast: named for Eldossiel |
| 738 | Waters of Gaelselor | 33 | 3258, 1008 | north_lands/middle_lands/magical_lands | BLO Bloody Forest; REN R'en; HRN Hornan's Kos; EEK Eekedor | coast: named for Gaelselor |
| 806 | Waters of Glimhollow | 35 | 3718, 1868 | magical_lands/east_lands/south_lands | WAH Wahatud; HAL Halia; GLR Gloam Rings; MSH Mushroom Forest | coast: named for Glimhollow |
| 812 | Sea of Ikkaderik | 36 | 3466, 2033 | ember_lands/south_lands | VNG Vengaron; OLE Olen; HAL Halia; MIR Mirolon | coast: named for Ikkaderik |
| 811 | Sea of Nexqarun | 33 | 3301, 2105 | middle_lands/ember_lands/south_lands | WAH Wahatud; MIR Mirolon; HER Herez; RHV Rhavoth | coast: named for Nexqarun |
| 836 | Sea of Brinkshaft | 14 | 3244, 2320 | ember_lands/south_lands | ABY The Abyss; NET Nether; NEZ Nezer; WAH Wahatud | coast: named for Brinkshaft |
| 840 | Bay of Luhaataqar | 1 | 3295, 2392 | south_lands | SHN Shindor | coast: named for Luhaataqar |
| 843 | Bay of Hesakhoss | 1 | 3216, 2434 | south_lands | SHN Shindor | coast: named for Hesakhoss |
| 704 | Waters of Duskheath | 34 | 4126, 495 | zols_mistake | ZOL Umbravel | coast: named for Duskheath |
| 710 | Wolfsands Deep | 26 | 4062, 591 |  |  | coast: named for Wolfsands |
| 711 | Rimefell Deep | 46 | 4284, 730 | zols_mistake | ZOL Umbravel | coast: named for Rimefell |
| 715 | Waters of Paleridge | 28 | 4030, 779 | zols_mistake | ZOL Umbravel | coast: named for Paleridge |
| 728 | Sakar-Tumb Deep | 28 | 4323, 935 | east_lands/zols_mistake | WOQ Woqood; NAA Naamis; ORA Orato; ZOL Umbravel | coast: named for Sakar-Tumb |
| 745 | Gulf of Poor-Sen | 4 | 4225, 1016 | east_lands | ORA Orato | coast: named for Poor-Sen |
| 735 | Sea of Eldatorion | 33 | 3951, 1030 | magical_lands/zols_mistake | ANE Andos Enda; THY Thylumi; ZOL Umbravel | coast: named for Eldatorion |
| 743 | Waters of Qaas-Khaar | 20 | 4140, 1090 | east_lands | ORA Orato; WOQ Woqood | coast: named for Qaas-Khaar |
| 766 | The Rift Sea | 39 | 4055, 1410 | magical_lands/east_lands | DLB Delbiz; WOQ Woqood; ELD Eldafaen; LNW Luniwelo | ? |
| 796 | Makrisahia Bay | 1 | 4041, 1573 | east_lands | DLB Delbiz | coast: named for Makrisahia |
| 800 | Surzzurk Deep | 19 | 3910, 1720 | east_lands/magical_lands/south_lands | GHU Ghurgorak; DLB Delbiz; ELD Eldafaen; ATS Atssuun | coast: named for Surzzurk |
| 689 | Sea of Stagcrag | 39 | 4966, 166 | cold_lands | KVI Kvittumm | coast: named for Stagcrag |
| 688 | Waters of Crowmoor | 39 | 4666, 277 | zols_mistake | ZOL Umbravel | coast: named for Crowmoor |
| 699 | Vestbraenn Deep | 22 | 5043, 512 | cold_lands | KVI Kvittumm; XIS Xison; TIN Tinton | coast: named for Vestbraenn |
| 705 | Ashridge Deep | 38 | 4585, 577 | zols_mistake | ZOL Umbravel | coast: named for Ashridge |
| 701 | Sea of Vestpellk | 31 | 4832, 601 |  |  | coast: named for Vestpellk |
| 717 | Waters of Pyreshelf | 32 | 4577, 870 | zols_mistake/east_lands | NAA Naamis; ZOL Umbravel | coast: named for Pyreshelf |
| 746 | Biir-Rakh Bay | 1 | 4594, 935 | east_lands | NAA Naamis | coast: named for Biir-Rakh |
| 721 | Sea of Velkbraenn | 30 | 5044, 968 | cold_lands | VND Vindael; XIS Xison | coast: named for Velkbraenn |
| 725 | Lorathol Deep | 26 | 4862, 974 |  |  | coast: named for Lorathol |
| 756 | Sea of Wahsakaris | 39 | 4925, 1270 | east_lands/cold_lands | OST Ostoroth; VND Vindael; ESI Esiurth; NAA Naamis | coast: named for Wahsakaris |
| 803 | Nekbarudia Narrows | 1 | 5079, 1709 | east_lands | OST Ostoroth | coast: named for Nekbarudia |

### Triton's Islands

- The name comes from the owner's material: the drawing folder is named "Tritons Islands" (the drawing itself is headed "TORNADO ISLANDS", `docs/name_table.md` line 8), and two labels read "Triton's Ocean" (Cold Lands and West-Earth sheets).
- In the game: the roster region `tritons_islands` (18 realms); the region's player name "Triton's Islands" and the adjective and tongue "Tritonic"; 30 English lines of text, among them the chronicle (`zin_chr_508_p2` "the Triton islanders", `zin_chr_1206_x1_p1` "the Tritonic tongue"), the culture `chart_islanders` ("Chart Houses of the Triton's Islands"), the faith text, the technology "The Triton Charts" (`gfx/interface/technologies/zin/zin_tech_triton_charts.dds`) and the shared focus tree.
- Files and identifiers that carry the name: `common/national_focus/zin_shared_tritons_islands.txt`, `common/ideas/zin_focus_shared_tritons_islands.txt`, `common/scripted_effects/zin_shared_tritons_islands.txt`, `common/scripted_triggers/zin_shared_tritons_islands.txt`, `common/opinion_modifiers/zin_tritons_pupor.txt`, `events/zin_shared_tritons_islands.txt`, `localisation/english/zin_focus_shared_tritons_islands_l_english.yml`, `localisation/english/zin_tritons_pupor_l_english.yml` and their nine translated copies in `localisation/replace/`, 176 files in `history/countries`, and references in `common/ai_faction_theaters`, `common/bookmarks`, `common/collections`, `common/doctrines`, `common/factions/rules`, `common/on_actions`, `common/special_projects`, `common/technologies`, `interface` and 34 files under `tools/content/data` (among them `roster.json`, `geography/` and the chronicle entries).
- Docs: `docs/lore/regions/tritons_islands.md`, `docs/lore/vault/07 - History/Roots of Triton's Islands.md`, `docs/specs/02_lore/realm_roots/tritons_islands.md`, `docs/specs/05_focus_trees/regional/tritons_islands.md`, `docs/specs/05_focus_trees/shared/shared_tritons_islands.md`, `docs/design/focus/shared_tritons_islands.json`, and the vault's region tables.
- The vault has no sea god (no match for "sea god", "god of the sea" or "sea-god" in `docs/lore/vault`); a sea deity is not established.

## 8. Aenor

- Land: 124 states, 494 provinces, 18,423,880 people; capital Parim (state 1011, `metropolis`, 1,177,950 people, 25 victory points).
- The roster's extent is "about 22 states" (`roster.json` `extent`; `state_assignment.json` `extentStates` 22); the map wrote 124, because Aenor holds the land of its four folded member crowns and the K162 fall layout ("Aenor starts with 125 states").
- State categories: rural 94, pastoral 16, large_town 6, town 5, metropolis 2, wasteland 1; median state 118,460 people (smallest 1,650, largest 1,177,950).
- The coast: 6 of its 124 states carry a coastal flag, with 438,980 people (2.4 per cent) and 4 naval bases; its water is the Great Lake (8 provinces), the Bay of Borrak (7), Tekkaderik Sound (5) and four other sea regions with one or two provinces each. The fertile coasts of the Middle Lands are held by Aenoro (13 states, 246,000 people), Ukhazorr (5 states, 11,000), Safeton (9 states, 543,000), Freshon (21 states, 844,000), the Bloody Forest and Aenor Forest.
- Cities and victory points: 118 victory points worth 497; five of 25 (Parim, and the seats of the folded crowns: Arakaer in Sheafhill for Arcedor, Nimozubur in Naozukaer for Infous, Oltekoretume in Estahil for Eronola, Saelozufas in Dumizim for Leimon), 44 of 4, 61 of 3, 5 of 2, 3 of 1; the four largest states after Parim are those four folded seats (906,160 to 817,610 people).
  The 15 most populous states: Parim, Naozukaer, Sheafhill, Estahil, Dumizim, Thornfield, Maplehill, Tirizetume, Wrenridge, Masozumur, Rusetoletume, Izenolkon, Saelulandun (the only coastal one), Gaelizefas, Nailitaul; most of their towns are generated Aenoran compounds (Oltekoretume, Dranevesesul, Nimehunetume).
- Releasables and cores: only four other tags have cores in Aenor's states: Leimon (2 states), Arcedor (2), Eronola (2), Infous (1); claims on Aenor's states: Eronola 16, Arcedor 5, Infous 4, Leimon 4, Kilinti 3, Talsel 1, Konori 1; Aenor has cores in one Kunhrim and one Konori state.
- The fall: `aenor_fall_realms.json` (K162, "Numbers only; the peoples lane names and tags them") lays out 59 realms (58 of two states, one of one) breaking away from the outer ring inwards, with 7 states seized by Konori, Kilinti, Kunhrim and Talsel, until Aenor is Parim alone (`aenorEnd` state 1011). These 59 have no names and no tags of their own in `common/country_tags` (312 realm tags and 75 generic D01 to D75); how the fall effects in `common/scripted_effects/zin_aenor_court.txt` (`zin_fall_*`) release them was not checked here. The plans: `docs/plans/aenor_fall/plan.md` (proposed, queued for the owner's answers), `k162_many_crowns_addendum.md` (accepted as the working design by the lead), `k180_gradual_fall.md` (accepted as the working design: realm by realm lapse, pledged and demilitarised states).
- The subjects: Aenor makes 12 countries chartered dominions (`set_autonomy` in `history/countries/AEN - Aenor.txt` lines 132 to 179: SEL, KIN, KON, HNH, KLU, HER, NOL, SFT, FRE, PAZ, ORH, CRG; `docs/plans/aenor_fall/plan.md` still names 22) and puts 18 in its faction `zin_faction_concord`, "The Oath of Parim" (lines 180 to 197: SEL, KIN, KON, HNH, KLU, HER, NOL, SFT, FRE, PAZ, ORH, CRG, KUN, KIL, BEK, TLS, SUL, PRL).
- Corogon (CRG): a chartered dominion of Aenor in the Oath, the only West Lands realm with Aenor as overlord; 24 states, 100 provinces, 3,993,000 people, capital Oslodon; its culture is `western_guilds` and most of its state names are Gunwyn-style compounds (Faenn-Choth, Chus-Chalg, Burg-Senn, Chalwe-Isen), not Aenoran.
- Which realms hold land the vault calls Aenor's: the vault gives Aenor the Vale, the Great Lake's shores, Aenor Isle with "Asgard" and 26 satellites (Middle Lands and Aenor; Great Powers and Relations); the brief adds most of the West and Middle Lands at its height. On the map, the independent realms on that land are Ukhazorr (Aenor Isle), the strange realms of section 3, the Bloody Forest and Hornan's Kos (which resist by canon), Aenor Forest (21 states), Hirolon (sovereign by canon) and the three gnome realms on the Great Lake; the vault's "26 satellites" are 12 chartered dominions and 18 faction members in the game.

## 9. Mirolon

- Land: Ember Lands, the Mirolon peninsula, 9 states, 22 provinces, 2,912,000 people; capital Miherta (state 1806, `large_city`, 1,740,390 people); 8 of 9 states coastal.
- Neighbours by land: Mohelin (MOH, reed-serpent folk, 15 shared borders), Brekund (BEK, dwarves, 4), Nolorim (NLR, elves, 2); by sea Vengaron, Krittik and Halia.
- Faction: not in the Oath of Parim (it is not among the 18 `add_to_faction` lines in `history/countries/AEN - Aenor.txt`, and no file adds MIR to any faction); no overlord. The vault names it Volgan's rival in the working table (`Great Powers and Relations.md` line 15) and his First Age conquest (`Volgans Ember Lands.md`).
- Its drawn neighbours are elsewhere: Mirodor, Mencnon, Bennen, Gelon and Dra are inside Halia; Luminor inside Olen; the "Lake of Mirolon", "Mirolon Mountains", "Mirolon Forests" and "The Great Swamp of Mirolon" are not map names.

## 10. Other faults of the same kinds

- A realm of one region inside another: Dlomntod's state 58 inside the Dead Lands; Olen (OLE, Ember Lands) stands on the eastern mainland, open question Q-55 in `tools/politics/realm_seeds.mjs` line 470.
- Duplicates of one concept: two "Living Forest" realms (Living Forest, LVF, and the Magical Forest, MAG, whose `subRegion` is "The Living Forest"); two fungus realms (Mushroom Forest, Gloam Rings) beside a third fungal-named one (Thylumi, "Mushroom Head"); small folk in three regions; the twelve goblin realms; three yeti realms of the Cold Lands plus Poolho on a Triton isle; the Nurioth chain of five salamander realms (`behaviour.json` `chains.nurioth`, K215 table).
- Realms with no reason given in the world: the 59 unnamed fall realms are numbers only; the K94 rows carry `capital.basis` lines such as "No drawn name in its place; M11 seats it by its place text" (Vengaron), that is, a seat chosen by the dossier's text.
- Umbravel: 119 states, 733 provinces (the most provinces of any realm), 20,000 people.
- Sempos: culture key `gektor_household` and its portrait pool `GFX_zin_portrait_men_gektor_household_male_*` keep Gektor's name in identifiers after K214.
- Generic English compounds the map tool or the model left on states: 37 names such as "Fandan River Valley" (Poloto's capital state), "Erg Mountains Foothills" (Murth-Doun's), "Ergo Sea Landing" (Sterr-Chalwe's), "Ronbo Water Ford" (Ronbo's), "Nothingness Peninsula" (Dun's), "Adel Burn Valley" (the Lens'), "Kerhil Water Valley" (Tolvael's), "Mirolon Peninsula", "Great Wall of Aenor Foothills"; plus 129 K102 "earthly" names (Whitemere, Cobble Meadows, Thistle Vale).

## Systemic causes

1. **Too many strange realms.** K94 (lead, 5 November 2026) turned the owner's K90 and K91 acceptance of kinds into 122 realms, several per kind; the data is `tools/migrations/additions/peoples.mjs`, merged by `tools/migrations/additions_peoples.mjs` and `tools/migrations/roster_additions.mjs`. K106, K213, K215 and K220 reversed the direction, and no data change followed. One line: apply K215 and K220 to the roster before any other realm work.
2. **Oversized realms, above all niche and island realms.** `tools/politics/realm_seeds.mjs` `growRealmTerritory` (lines 1169 to 1400): `perState = free / sum(targets)` scales every target to all free land (2.4 times on average); `race` gives land no realm of its region reached to the realms around it; `onePiecePerLand` merges every other piece of a landmass into a neighbour, so a realm alone on an island or in an empty region takes all of it (Vatolt, Ngiruwa, Nurolena 27 states for a target of 1). The weight comes from `WEIGHT` (line 99) and lines 1008 to 1016: roster addition target, else extent, else the old map's state count (Gunwyn 12, 103 realms). One line: cap a realm at its target and leave the rest wild or to the fitting neighbour.
3. **Sea names lost.** `tools/content/modules/world_names.mjs` replaces any map-tool name that carries a compass word or numeral, and names every sea region "Bay of X", "X Deep" and the like after the nearest coastal state; the map tool had split the model's waters (Londolo, Pupor Sea, Crown Sea, Dulundur Sea, Sea of Gods, Windy Seas, Siroler Seas) into compass-prefixed parts, so all of them were renamed. One line: name seas from the model's water names and the owner's labels, never from the nearest town.
4. **Weak town and state names.** The same module composes almost every name from `languages.json` through `tools/content/lib/language_generator.mjs` (`composeRecipe`), keeping earlier runs' names (basis `current`: 1,791 states, 1,729 towns); `hand_names.json` is agent recipes; `earthly_names.json` (K102) adds plain English compounds; seat names come from the dossiers' proposals (`roster` basis). One line: give major cities hand-chosen names per culture and keep generated names for small places only.
5. **Uncertain readings promoted to realms.** `docs/name_table.md` (11 October 2026) marks 228 readings uncertain; K96 ("the missing realms come in") turned drawn labels with no realm into realms without the owner's review (Hornan's Kos, Modhi Rodirik, Perlona, Daldar and others; 28 realm names and 12 seats rest on uncertain readings). One line: put every uncertain reading that names a realm or capital to the owner.
6. **The owner's names renamed or folded.** The Q-11 and Q-14 row of `Names and Retcons.md` licensed replacing his names "where they do not fit or repeat"; the regional dossiers (`docs/lore/regions/*.md` section 11) merged several drawn realms into one (Halia, Olen, Naamis, Tor Luni) and renamed others; the roster keeps only `formerLabels`. One line: restore his labels as realm, state, region and sea names unless he retired them himself.
7. **Retired names still in text.** The chronicle (`localisation/english/zin_chronicle_l_english.yml`, built from `tools/content/data/chronicle/`), Coldor's focus text and the regional focus files named for Avalon, Godland and Windwaith were written before the renames and were not regenerated; the vault page `Middle Lands and Aenor.md` still says Asgard. One line: sweep text and identifiers for every former label.
8. **Peoples placed without geography.** Peoples and cultures were assigned by kind in `tools/migrations/additions/peoples.mjs` and the dossiers, and realms grown from seats to the shore (cause 2); no rule kept dwarves and gnomes inland (9 of 15 on the sea or the Great Lake), and K94 gave fish, sea and water kinds to coastal places (K215). One line: check every people against its land (inland, coast, forest, desert) in the roster validator.
9. **Owner figures in the wrong place.** `owner_drawings.json` (status "proposal for owner review", 5 November 2026) gives each card one realm; Smash's card went to the Dark Lands' Troll Forest of the dossier, and his portrait is a pool picture. One line: place each named card figure as the owner describes him and give him his own portrait.
10. **Population.** `population_targets.json` (K116) shares design region totals that put 80 per cent of the world in the East Lands; within Aenor the shares follow land capacity, and Aenor's coast is only 6 states, so its coastal population is small. One line: revisit the region totals and Aenor's coast with the map.

## Appendix: every realm

| Tag | Realm | Region | People | States | Prov. | Population | Capital state | Seat (largest VP) | Overlord |
|---|---|---|---|---|---|---|---|---|---|
| VND | Vindael | cold_lands | men | 52 | 418 | 123,000 | 139 Porideon | Porideon |  |
| KVI | Kvittumm | cold_lands | men | 28 | 288 | 40,000 | 2488 Esrom | Esrom |  |
| VAT | Vatolt | cold_lands | streimai | 27 | 74 | 5,400 | 1571 Saelmur | Saelmur |  |
| PRT | Pertolor | cold_lands | men | 18 | 98 | 87,000 | 199 Minsentia | Minsentia |  |
| CLD | Coldor | cold_lands | men | 17 | 105 | 481,800 | 1042 Fandanar | Fandanar |  |
| VID | Vindklev | cold_lands | venkir | 15 | 33 | 3,000 | 565 Verrash | Verrash |  |
| HOR | Horidor | cold_lands | men | 14 | 77 | 261,000 | 191 Ollondo | Ollondo |  |
| WRL | Worlond | cold_lands | men | 13 | 76 | 210,000 | 82 Tarvak | Tarvak |  |
| AUT | Austklev | cold_lands | men | 11 | 39 | 135,000 | 2497 Vaestia | Vaestia |  |
| GLI | Glimkit | cold_lands | goblins | 11 | 59 | 55,000 | 1048 Drikzig | Drikzig |  |
| GHH | Ghaahu | cold_lands | yeti | 10 | 54 | 9,000 | 2524 Huummal | Huummal |  |
| TIN | Tinton | cold_lands | koldrok | 7 | 42 | 3,000 | 1328 Lyrim | Lyrim |  |
| POT | Portogalor | cold_lands | orcs | 6 | 22 | 19,000 | 2523 Fellodor | Fellodor |  |
| XIS | Xison | cold_lands | men | 6 | 54 | 67,000 | 8 Akahew | Akahew |  |
| HII | Hiimarhu | cold_lands | yeti | 5 | 12 | 1,000 | 562 Tumedor | Tumedor |  |
| HLD | Holdon | cold_lands | men | 5 | 22 | 68,000 | 67 Fentene | Fentene |  |
| YEI | Yeti Lands | cold_lands | yeti | 5 | 21 | 17,000 | 11 Ghaumbhu | Ghaumbhu |  |
| NIV | Nivaros | cold_lands | giants | 4 | 22 | 3,000 | 2492 Xitore | Xitore |  |
| VRH | Vorheul | cold_lands | kuthar | 4 | 21 | 1,400 | 2483 Karunathur | Karunathur |  |
| FEA | Fearno | cold_lands | men | 3 | 27 | 79,000 | 567 Azenoalion | Azenoalion |  |
| PLT | Poloto | cold_lands | men | 3 | 12 | 29,000 | 20 Fandan River Valley | Fandhavn |  |
| ULV | Ulvark | cold_lands | ulvkarn | 3 | 20 | 14,000 | 78 Halv | Halv |  |
| VST | Vestmurt | cold_lands | koldrok | 3 | 6 | 1,000 | 1330 Hilfas | Hilfas |  |
| HLG | Halgloch | cold_lands | chalgwyn | 2 | 4 | 1,000 | 2511 Wefen | Wefen |  |
| HLL | Hullbrum | cold_lands | trolls | 2 | 3 | 1,000 | 2512 Nuunrug | Nuunrug |  |
| OMR | Omar | cold_lands | men | 2 | 9 | 34,000 | 2521 Vaesdeon | Vaesdeon |  |
| ORN | Oraunos | cold_lands | tiruun | 2 | 7 | 1,000 | 2495 Urmaarodorun | Urmaarodorun |  |
| ORW | Orewele | cold_lands | dwarf_goblins | 2 | 9 | 21,000 | 2489 Guerlon | Guerlon |  |
| SAE | Saenntarv | cold_lands | selaar | 2 | 6 | 2,200 | 2496 Morvosoolden | Morvosoolden |  |
| DNT | Dountumm | cold_lands | rundhrem | 1 | 4 | 1,200 | 9 Ludheludre | Ludheludre | coldor |
| GLM | Glimzit | cold_lands | goblins | 1 | 4 | 25,000 | 1038 Glintburrik | Glintburrik |  |
| MLK | Melkgard | cold_lands | men | 1 | 8 | 200,000 | 190 Minnolomak | Minnolomak |  |
| TRR | Torrum | cold_lands | koldrok | 1 | 2 | 1,000 | 564 Blegrok | Blegrok |  |
| BLK | Blackton | dark_lands | men | 9 | 42 | 402,000 | 515 Dontadur | Dontadur |  |
| DUN | Dun | dark_lands | orcs | 8 | 27 | 141,000 | 526 Nothingness Peninsula | Dobudo |  |
| GOL | Goldoroth | dark_lands | men | 6 | 15 | 483,200 | 500 Cocanoor | Cocanoor |  |
| BLN | Belonton | dark_lands | orcs | 5 | 22 | 227,000 | 505 Notle | Notle |  |
| SKR | Skragdurg | dark_lands | orcs | 5 | 30 | 167,000 | 522 Gollonlon | Gollonlon |  |
| BOR | Bordon | dark_lands | orcs | 4 | 4 | 103,000 | 403 Zubudor | Zubudor |  |
| DAK | The Darks | dark_lands | orcs | 4 | 18 | 146,000 | 362 Notdertu | Notdertu |  |
| DUL | Dulundur | dark_lands | orcs | 4 | 16 | 198,000 | 380 Lesderle | Lesderle |  |
| HOO | Hoorunoron | dark_lands | giants | 4 | 20 | 1,600 | 519 Maruunos | Maruunos |  |
| DND | Dondor | dark_lands | men | 3 | 14 | 321,000 | 379 Notbuton | Notbuton |  |
| SKU | Skurmash | dark_lands | zhavesh | 3 | 8 | 5,400 | 499 Naghdurg | Naghdurg |  |
| TRO | Troll Forest | dark_lands | trolls | 3 | 15 | 600 | 518 Holos | Holos |  |
| WUL | Wulgruk | dark_lands | ulvkarn | 3 | 10 | 15,000 | 357 Noalbur | Noalbur |  |
| BRT | Britadon | dark_lands | orcs | 2 | 6 | 99,000 | 508 Fontadon | Fontadon |  |
| BUN | Burnikit | dark_lands | goblins | 2 | 4 | 117,000 | 502 Burnikzig | Burnikzig |  |
| DRE | Dreson | dark_lands | orcs | 2 | 3 | 62,000 | 405 Dolido | Dolido |  |
| DUS | Duskit | dark_lands | goblins | 2 | 8 | 111,000 | 511 Duskikhatik | Duskikhatik |  |
| MSG | Mosgul | dark_lands | ulazek | 2 | 9 | 8,900 | 376 Zelavlekaz | Zelavlekaz |  |
| NLD | Noaldel | dark_lands | rudthel | 2 | 3 | 5,200 | 514 Kuthamur | Kuthamur |  |
| BAU | Brakurg | dark_lands | orcs | 1 | 2 | 158,000 | 497 Durg | Durg | goldoroth |
| DRK | Dark Gate | dark_lands | orcs | 1 | 7 | 104,000 | 501 Doldes | Doldes | goldoroth |
| GLL | The Gull Kingdom | dark_lands | venkir | 1 | 3 | 7,300 | 498 Tirenterrek | Tirenterrek |  |
| MAS | Maruunos | dark_lands | groonar | 1 | 6 | 2,700 | 512 Oruunotarmon | Oruunotarmon |  |
| NGH | Naghkrum | dark_lands | kuthar | 1 | 4 | 26,000 | 513 Zoalbas | Zoalbas |  |
| VES | Veshazel | dark_lands | demons | 1 | 2 | 7,100 | 503 Ozmath-Vesh | Ozmath-Vesh |  |
| WIL | Wild Lands | dark_lands | orcs | 1 | 4 | 81,000 | 510 Zudertu | Zudertu |  |
| OST | Ostoroth | east_lands | men | 85 | 568 | 98,341,000 | 766 Ohitus | Ohitus |  |
| STA | Stabilo | east_lands | men | 53 | 423 | 84,426,000 | 1889 Postondoroth | Postondoroth |  |
| NRS | Noris | east_lands | men | 49 | 231 | 44,370,000 | 1764 Furvior | Furvior |  |
| DLB | Delbiz | east_lands | men | 41 | 221 | 50,459,000 | 1074 Furtonlin | Furtonlin |  |
| WOQ | Woqood | east_lands | men | 36 | 160 | 7,285,000 | 344 Pehami | Pehami |  |
| LIO | Liotus | east_lands | men | 35 | 280 | 15,114,000 | 2256 Rhemvikia | Rhemvikia |  |
| NAA | Naamis | east_lands | men | 29 | 163 | 17,949,000 | 796 Duum-Saah | Duum-Saah |  |
| PLO | Plutondo | east_lands | men | 29 | 173 | 32,065,000 | 2076 Vobibiz | Vobibiz |  |
| NUR | Nurolena | east_lands | nuurlen | 27 | 132 | 2,681,000 | 1648 Alfaeruvel | Alfaeruvel |  |
| ORA | Orato | east_lands | men | 15 | 128 | 6,469,000 | 332 Nodoqood | Nodoqood |  |
| MOA | Mora | east_lands | men | 12 | 51 | 15,607,000 | 1304 Gonnois | Gonnois |  |
| RAK | Rakhool | east_lands | suunaq | 9 | 33 | 1,416,000 | 1465 Rekhihuul | Rekhihuul |  |
| ALR | Alerhia | east_lands | men | 8 | 70 | 39,993,000 | 1744 Porrenva | Porrenva |  |
| OBM | Obmi | east_lands | men | 8 | 32 | 11,825,000 | 1852 Kerdoco | Kerdoco |  |
| ERC | Erco | east_lands | men | 7 | 27 | 17,080,000 | 2055 Atonto | Atonto |  |
| GHU | Ghurgorak | east_lands | orcs | 7 | 30 | 3,765,000 | 1159 Lithafas | Lithafas |  |
| KHB | Khaarbaaz | east_lands | baazir | 7 | 20 | 531,000 | 1497 Aviintiizar | Aviintiizar |  |
| RHA | Rhachia | east_lands | men | 7 | 31 | 8,692,000 | 2052 Pordoce | Pordoce |  |
| ESI | Esiurth | east_lands | tiruun | 5 | 42 | 364,000 | 774 Oruunogorun | Oruunogorun |  |
| KAA | Kaaloor | east_lands | ushkaal | 5 | 19 | 463,000 | 1854 Ushekshakku | Ushekshakku |  |
| AZA | Azano | east_lands | men | 4 | 22 | 14,222,000 | 1692 Ceralon | Ceralon |  |
| LUT | Luthuus | east_lands | men | 4 | 12 | 5,257,000 | 2046 Lebporia | Lebporia |  |
| PON | Pornivior | east_lands | men | 4 | 25 | 7,714,000 | 2094 Nerhuus | Nerhuus |  |
| BRZ | Barzoth | east_lands | kaar | 3 | 13 | 227,000 | 1731 Litedor | Litedor |  |
| BUD | Burndrik | east_lands | goblins | 3 | 14 | 3,066,000 | 1442 Murkaer | Murkaer |  |
| BUU | Bruunar | east_lands | tiruun | 3 | 16 | 272,000 | 1293 Hoorunogorun | Hoorunogorun |  |
| DNR | Dunorum | east_lands | dunorar | 3 | 7 | 77,000 | 1628 Urmaarobruun | Urmaarobruun |  |
| KRS | Kersian | east_lands | men | 3 | 8 | 6,676,000 | 1756 Osrale | Osrale |  |
| RHM | Rhumarae | east_lands | esiroth | 3 | 14 | 682,000 | 817 Rahelisiha | Rahelisiha | noris |
| SHH | Sheekhadar | east_lands | koldrok | 3 | 9 | 651,000 | 853 Kauraul | Kauraul |  |
| DRA | Drak | east_lands | men | 2 | 14 | 7,884,000 | 1624 Castronuro | Castronuro |  |
| MLM | Melmeq | east_lands | meqqar | 2 | 8 | 401,000 | 1443 Hot Lake | Qorakortek |  |
| MOS | Mostok | east_lands | men | 2 | 10 | 7,856,000 | 1758 Cereosa | Cereosa |  |
| ERG | Ergos | east_lands | devils | 1 | 7 | 218,000 | 2253 Casnamo | Casnamo |  |
| HRD | Hardfich | east_lands | dunorar | 1 | 9 | 417,000 | 1751 Lithathur | Lithathur |  |
| NUA | Nurathis | east_lands | nurioth | 1 | 4 | 241,000 | 2064 Hesunrusk | Hesunrusk |  |
| NUU | Nuurkhaar | east_lands | nurioth | 1 | 4 | 244,000 | 1697 Ulanedor | Ulanedor |  |
| OLE | Olen | ember_lands | men | 30 | 146 | 2,656,000 | 1846 Gelbus | Gelbus |  |
| VNG | Vengaron | ember_lands | venkir | 12 | 43 | 338,000 | 1877 Kivensitre | Kivensitre |  |
| MIR | Mirolon | ember_lands | men | 9 | 22 | 2,912,000 | 1806 Miherta | Miherta |  |
| PUV | Puvulan | ember_lands | the_dead | 9 | 25 | 1,500,000 | 2015 Nafeher | Nafeher |  |
| HAL | Halia | ember_lands | men | 7 | 24 | 1,298,000 | 1809 Halon | Halon |  |
| NET | Nether | ember_lands | demons | 6 | 16 | 36,000 | 2024 Zarath-Nazur | Zarath-Nazur |  |
| ABY | The Abyss | ember_lands | rokas_people | 5 | 13 | 31,000 | 2010 Roka's Hall | Roka's Hall |  |
| NOQ | Noquis | ember_lands | taxum | 4 | 7 | 34,000 | 2011 Xulaul | Xulaul | puvulan |
| MOH | Mohelin | ember_lands | gwyrrith | 3 | 17 | 94,000 | 1804 Siredor | Siredor |  |
| NAN | Nan | ember_lands | men | 3 | 5 | 295,000 | 2033 Larorun | Larorun |  |
| ZHA | Zhavokh | ember_lands | zhavesh | 3 | 7 | 16,000 | 2013 Khazel-Khazu | Khazel-Khazu | puvulan |
| DLN | Dolon | ember_lands | demons | 2 | 4 | 37,000 | 2019 Unzeky | Unzeky | puvulan |
| KHO | Khorvrath | ember_lands | demons | 2 | 15 | 37,000 | 2090 Khorvazel | Khorvazel | puvulan |
| KHR | Khrazael | ember_lands | hoolshiin | 2 | 14 | 26,000 | 2280 Shelooshil | Shelooshil |  |
| KRT | Krittik | ember_lands | goblins | 2 | 8 | 600,000 | 1818 Izedor | Izedor |  |
| NEZ | Nezer | ember_lands | demons | 2 | 7 | 74,000 | 2021 Gelroze | Gelroze | puvulan |
| OXU | Oxur | ember_lands | the_dead | 2 | 4 | 16,000 | 2022 Oxur | Oxur | puvulan |
| NGI | Ngiruwa | islands_of_the_south | nuurlen | 27 | 70 | 684,000 | 1797 Silvualnuu | Silvualnuu |  |
| ENH | Enhis Is Rond | islands_of_the_south | men | 20 | 44 | 6,419,000 | 1899 Suyowan | Suyowan |  |
| HWN | Howan | islands_of_the_south | men | 18 | 34 | 4,847,000 | 1915 Lamowan | Lamowan |  |
| TAM | Tamoyyan | islands_of_the_south | streimai | 18 | 39 | 1,110,000 | 1994 Tolvelastrei | Tolvelastrei |  |
| SDE | Sidea | islands_of_the_south | men | 13 | 29 | 2,349,000 | 2181 Ponwan | Ponwan |  |
| KEA | Kea | islands_of_the_south | small_folk | 10 | 28 | 2,626,000 | 2120 Tuwang | Tuwang |  |
| VER | Verde | islands_of_the_south | men | 10 | 17 | 4,035,000 | 1923 Pelo Tamo | Pelo Tamo |  |
| KAM | Kamu Lamo | islands_of_the_south | goblins | 9 | 25 | 1,870,000 | 1998 Bukonyo | Bukonyo |  |
| SUY | Suyotamo | islands_of_the_south | chalgwyn | 9 | 19 | 166,000 | 1933 Henoch | Henoch |  |
| NAR | Nara | islands_of_the_south | men | 8 | 17 | 1,969,000 | 2212 Riwang | Riwang |  |
| NIP | Nipalawun | islands_of_the_south | streimai | 8 | 19 | 291,000 | 2108 Tarvei | Tarvei |  |
| YON | Yongyong | islands_of_the_south | men | 8 | 28 | 2,644,000 | 2217 Yongwa | Yongwa |  |
| YAS | Yasohata | islands_of_the_south | venkir | 6 | 18 | 122,000 | 2069 Nekkterrek | Nekkterrek |  |
| RON | Rongayaso | islands_of_the_south | nurioth | 5 | 21 | 422,000 | 1941 Oruthfosk | Oruthfosk |  |
| KOA | Korasuna | islands_of_the_south | meqqar | 1 | 3 | 241,000 | 2219 Ormekk | Ormekk |  |
| NUW | Nuwanuwa | islands_of_the_south | gwyrrith | 1 | 1 | 205,000 | 1931 Ylwylissen | Ylwylissen |  |
| ELV | Elvana | lands_of_the_sun | sun_elves | 36 | 94 | 158,000 | 2112 Googavis | Googavis |  |
| YEN | Yeni Alang | lands_of_the_sun | sun_elves | 10 | 34 | 122,000 | 2312 Sudoni | Sudoni |  |
| LUN | The Lunts | lands_of_the_sun | goblins | 9 | 66 | 589,300 | 2085 Drikhatik | Drikhatik |  |
| SOY | Soyano | lands_of_the_sun | sun_elves | 9 | 48 | 99,000 | 2202 Ileslia | Ileslia |  |
| LAI | Laisura | lands_of_the_sun | chorwyn | 8 | 34 | 91,000 | 2318 Siramur | Siramur |  |
| YAI | Yailanga | lands_of_the_sun | esiroth | 7 | 54 | 136,000 | 2292 Lathero | Lathero |  |
| GAA | Gala | lands_of_the_sun | elves | 6 | 14 | 135,000 | 2267 Sodoli | Sodoli |  |
| STI | Sang Tilu | lands_of_the_sun | streimai | 5 | 7 | 61,000 | 1410 Dranaul | Dranaul |  |
| TOR | Tor Luni | lands_of_the_sun | sun_elves | 5 | 52 | 84,000 | 2301 Wefolen | Wefolen |  |
| LIG | The Lands of Light | lands_of_the_sun | sun_elves | 4 | 22 | 169,000 | 2271 Eldoga | Eldoga |  |
| IHU | Ihuy | lands_of_the_sun | sun_elves | 3 | 10 | 115,000 | 1405 Holang | Holang |  |
| ILM | Ilamola | lands_of_the_sun | meqqar | 3 | 35 | 69,000 | 2305 Teqotaqar | Teqotaqar |  |
| ALN | Alangsol | lands_of_the_sun | baazir | 2 | 14 | 12,000 | 2315 Baaladbardul | Baaladbardul | gala |
| GOF | God Forest | lands_of_the_sun | elves | 2 | 7 | 11,000 | 2277 the Keepers' Glade | the Keepers' Glade |  |
| GOO | Goodin | lands_of_the_sun | men | 2 | 18 | 287,000 | 2275 Elgagen | Elgagen |  |
| HLS | Hailasang | lands_of_the_sun | nurioth | 2 | 7 | 20,000 | 2279 Tiskunthe | Tiskunthe |  |
| IGA | Igara | lands_of_the_sun | sun_elves | 2 | 7 | 30,000 | 2300 Sun Lake Landing | Repgin |  |
| SUK | Sukro | lands_of_the_sun | dunorar | 2 | 20 | 6,900 | 2290 Ooloram | Ooloram |  |
| TRY | Tariyyan | lands_of_the_sun | venkir | 2 | 4 | 4,800 | 2186 Kishte | Kishte |  |
| ANE | Andos Enda | magical_lands | elves | 18 | 59 | 19,700 | 286 Enliras | Enliras |  |
| LVF | Living Forest | magical_lands | elves | 17 | 79 | 36,000 | 964 Aelsarnion | Aelsarnion |  |
| LCC | Lccimio | magical_lands | elves | 14 | 66 | 33,100 | 969 Hidirim | Hidirim |  |
| LNW | Luniwelo | magical_lands | elves | 13 | 43 | 31,100 | 984 Kaeralond | Kaeralond |  |
| ELD | Eldafaen | magical_lands | elves | 12 | 45 | 10,000 | 1154 Lenkei | Lenkei |  |
| LBH | Lebsahia | magical_lands | men | 11 | 57 | 19,100 | 973 Sendumis | Sendumis |  |
| MAG | Magical Forest | magical_lands | elves | 10 | 64 | 70,600 | 1226 Lyrion | Lyrion |  |
| GLR | Gloam Rings | magical_lands | mycids | 9 | 34 | 18,100 | 1664 the Heart Ring | the Heart Ring |  |
| ISM | Isemkei | magical_lands | iselwen | 9 | 45 | 18,200 | 976 Elhul | Elhul | magical_forest |
| VDN | Vardorn | magical_lands | elves | 9 | 39 | 25,900 | 1092 Ornilond | Ornilond |  |
| MIH | Mishaleth | magical_lands | selaar | 8 | 47 | 8,100 | 737 Sooravelsaa | Sooravelsaa | magical_forest |
| MSH | Mushroom Forest | magical_lands | mycids | 8 | 42 | 12,600 | 1433 Mushroom Forest | Mushroom Forest |  |
| NTL | Naitalor | magical_lands | men | 8 | 47 | 11,800 | 608 Litemur | Litemur |  |
| KVT | Kvitloch | magical_lands | men | 7 | 30 | 8,500 | 392 Jokulhalv | Jokulhalv |  |
| LUV | Luv-zhise | magical_lands | men | 7 | 46 | 62,300 | 1428 Hisemrak | Hisemrak |  |
| RIX | Rikskrit | magical_lands | goblins | 7 | 30 | 13,800 | 828 Upitkrick | Upitkrick |  |
| ZRG | Zarghoroth | magical_lands | orcs | 7 | 31 | 9,500 | 823 Braghratz | Braghratz |  |
| ELL | Eldalaeth | magical_lands | elves | 6 | 34 | 30,400 | 1476 Neriryniel | Neriryniel |  |
| THY | Thylumi | magical_lands | lumwen | 6 | 21 | 67,600 | 472 Mushroom Head | Liyelelim |  |
| GLT | Glitritik | magical_lands | goblins | 5 | 23 | 24,700 | 1425 Gribzwick | Gribzwick |  |
| NMR | Naelmora | magical_lands | elves | 5 | 24 | 6,700 | 968 Lunithamion | Lunithamion |  |
| UNS | Nurlaeth | magical_lands | dark_elves | 5 | 24 | 5,100 | 393 Umbethaleth | Umbethaleth |  |
| YAV | Yavieth | magical_lands | elves | 5 | 25 | 10,000 | 1417 Thoriveniel | Thoriveniel |  |
| ZIL | Zilmora | magical_lands | gwyrrith | 5 | 35 | 17,000 | 1618 Thelmekesseth | Thelmekesseth | worshipdom |
| DAE | Darkhere | magical_lands | ulvkarn | 4 | 15 | 26,000 | 1667 Masetume | Masetume |  |
| WOR | Worshipdom | magical_lands | men | 4 | 10 | 99,000 | 1661 Lenlakron | Lenlakron |  |
| AEL | Aelisiel | magical_lands | chalgwyn | 3 | 13 | 5,200 | 1341 Olhae | Olhae | worshipdom |
| HRR | Herrodon | magical_lands | elves | 3 | 15 | 21,000 | 236 Verozo | Verozo |  |
| ILA | Ilathel | magical_lands | meqqar | 3 | 15 | 5,000 | 1614 Melqatarreq | Melqatarreq |  |
| DLO | Dlomntod | magical_lands | streimai | 2 | 3 | 8,600 | 212 Velmalorvai | Velmalorvai |  |
| MDK | Medek | magical_lands | dwarf_goblins | 2 | 13 | 102,900 | 289 Kurst | Kurst |  |
| NLR | Nolorim | magical_lands | elves | 2 | 10 | 14,000 | 1662 Ennaton | Ennaton |  |
| ZHN | Zhen | magical_lands | arcanists | 2 | 14 | 1,700 | 1481 Nimetume | Nimetume |  |
| FIL | Filion | magical_lands | nyelith | 1 | 4 | 2,500 | 288 Nerilaethiel | Nerilaethiel |  |
| NSH | Neshil | magical_lands | venkir | 1 | 1 | 1,200 | 291 Tekkakishte | Tekkakishte |  |
| TES | Teste | magical_lands | men | 1 | 8 | 43,000 | 240 Testebur | Testebur | herrodon |
| AEN | Aenor | middle_lands | men | 124 | 494 | 18,423,880 | 1011 Parim | Parim |  |
| SEL | Selen | middle_lands | men | 37 | 128 | 2,019,300 | 699 Hifeco | Hifeco | aenor |
| KON | Konori | middle_lands | men | 29 | 119 | 994,660 | 659 Arrovez | Arrovez | aenor |
| KIN | Kingson | middle_lands | men | 28 | 116 | 1,083,500 | 993 Deolofson | Deolofson | aenor |
| ANR | Aenor Forest | middle_lands | tree_people | 21 | 78 | 1,500 | 592 Baeldran | Baeldran |  |
| FRE | Freshon | middle_lands | men | 21 | 70 | 844,000 | 1520 Hordorton | Hordorton | aenor |
| BLO | Bloody Forest | middle_lands | men | 18 | 62 | 170,000 | 450 Giritren | Giritren |  |
| MDH | Modhi Rodirik | middle_lands | iselwen | 16 | 78 | 255,000 | 245 Dolmu | Dolmu |  |
| HNH | Hunhun | middle_lands | men | 15 | 68 | 758,390 | 1196 Ulrono | Ulrono | aenor |
| KIL | Kilinti | middle_lands | ents | 14 | 46 | 75,000 | 889 Ollolor | Ollolor |  |
| ORH | Aenoro | middle_lands | men | 13 | 36 | 246,000 | 1243 Borrak | Borrak | aenor |
| HRN | Hornan's Kos | middle_lands | men | 10 | 25 | 1,379,000 | 411 Organ Wall Fortress | Kharazt Tzalir |  |
| NOH | Noloreh | middle_lands | esiroth | 10 | 43 | 178,400 | 1389 Saelhaf | Saelhaf |  |
| SFT | Safeton | middle_lands | men | 9 | 34 | 543,000 | 1597 Nimehaf | Nimehaf | aenor |
| BRR | Burrikkrit | middle_lands | goblins | 8 | 35 | 392,000 | 1347 Glimzig | Glimzig |  |
| HIR | Hirolon | middle_lands | giants | 8 | 27 | 158,000 | 1361 Torunalos | Torunalos |  |
| KLU | Klungori Guard | middle_lands | men | 8 | 23 | 223,000 | 863 Hungohon | Hungohon | aenor |
| KUN | Kunhrim | middle_lands | dwarves | 8 | 21 | 156,620 | 865 Hrakkerm | Hrakkerm |  |
| NOL | Noleksun | middle_lands | men | 6 | 28 | 1,023,000 | 1566 Saelori | Saelori | aenor |
| SKO | Skurmoroth | middle_lands | orcs | 6 | 16 | 438,100 | 1265 Ghorzurk | Ghorzurk |  |
| NRV | Nerivaellora | middle_lands | elves | 5 | 26 | 47,600 | 1388 Nethaleth | Nethaleth |  |
| PRL | Perlona | middle_lands | men | 5 | 29 | 829,000 | 1567 Doletume | Doletume |  |
| UKA | Ukhazorr | middle_lands | tzorrin | 5 | 13 | 11,000 | 949 Pael | Pael |  |
| DNL | Dunelaeth | middle_lands | elves | 4 | 13 | 20,500 | 2543 Thamiel | Thamiel |  |
| ETZ | Etzurrin | middle_lands | ulazek | 3 | 9 | 23,000 | 1590 Bazullekaz | Bazullekaz |  |
| PAZ | Pazoma | middle_lands | men | 3 | 7 | 953,500 | 1521 Horlomon | Horlomon | aenor |
| SKB | Skribik | middle_lands | goblins | 3 | 4 | 161,500 | 909 Skribik's Hollows | None |  |
| SRR | Sorrolo | middle_lands | gnomes | 3 | 10 | 153,000 | 1381 Grafas | Tanoporret |  |
| VAE | Vaemur | middle_lands | streimai | 3 | 4 | 27,000 | 1001 Mortalastrei | Mortalastrei |  |
| BEK | Brekund | middle_lands | dwarves | 2 | 3 | 36,000 | 1803 Thur | Thur |  |
| CUR | Cursed Lands | middle_lands | men | 2 | 8 | 101,000 | 1673 Ekhatzoz Pelz | None |  |
| FOT | Fotan | middle_lands | men | 2 | 10 | 50,250 | 577 Deoreh | Deoreh |  |
| HER | Herez | middle_lands | men | 2 | 6 | 405,000 | 747 The Barrow Fields | Hugomon | aenor |
| KRR | Korrazek | middle_lands | tzurkan | 2 | 7 | 109,000 | 827 The South Gate | Tzarokorm |  |
| OLO | Olodor | middle_lands | gnomes | 2 | 3 | 56,000 | 1394 Tovodor | Tovodor |  |
| SUL | Sulbael | middle_lands | chalgwyn | 2 | 5 | 21,000 | 1267 Dolepar | Heshahenoch |  |
| VRD | Verdahil | middle_lands | chorwyn | 2 | 4 | 67,000 | 702 Chotar-Tolipi | Chotar-Tolipi |  |
| DLD | Daldar | middle_lands | gnomes | 1 | 2 | 369,000 | 1132 Lithard | Lithard |  |
| KAU | Kaurnolk | middle_lands | rudthel | 1 | 2 | 58,000 | 413 Saelaul | Saelaul |  |
| OTR | Otkrag | middle_lands | venkir | 1 | 4 | 47,000 | 821 Tekkaderik | Tekkaderik |  |
| RHV | Rhavoth | middle_lands | kuthar | 1 | 4 | 1,300 | 1674 Rhachichoria | Rhachichoria |  |
| TIR | Tirlan | middle_lands | small_folk | 1 | 6 | 62,000 | 1356 Tirbur | Tirbur | hirolon |
| TLS | Talsel | middle_lands | taxum | 1 | 1 | 29,000 | 2610 Izetume | Izetume |  |
| ARO | Arcedor | middle_lands | men | 0 | 0 | 0 | 892 Sheafhill | Arakaer | aenor |
| ERO | Eronola | middle_lands | men | 0 | 0 | 0 | 939 Estahil | Oltekoretume | aenor |
| IFO | Infous | middle_lands | men | 0 | 0 | 0 | 656 Naozukaer | Nimozubur | aenor |
| LEI | Leimon | middle_lands | men | 0 | 0 | 0 | 745 Dumizim | Saelozufas | aenor |
| LER | Lerendor | north_lands | men | 28 | 105 | 715,740 | 316 Sonargur | Sonargur |  |
| ELR | Eilaar | north_lands | men | 17 | 52 | 791,180 | 97 Eilpeel | Eilpeel |  |
| EEK | Eekedor | north_lands | men | 7 | 26 | 343,000 | 164 Viktara | Viktara |  |
| KER | Keredor-Hellekton | north_lands | men | 7 | 44 | 209,140 | 131 Nuadoso | Nuadoso |  |
| TOL | Tolhon | north_lands | men | 7 | 38 | 137,000 | 280 Migur | Migur |  |
| REN | R'en | north_lands | men | 6 | 21 | 162,000 | 170 Farnardur | Farnardur |  |
| TLV | Tolvael | north_lands | men | 6 | 15 | 237,000 | 107 Kerhil Water Valley | Agtosai |  |
| MIA | Mina | north_lands | men | 4 | 16 | 75,000 | 175 Gilvian | Gilvian |  |
| NIM | Nimdol | north_lands | rundhrem | 4 | 10 | 28,000 | 161 Bedrem | Bedrem |  |
| SEU | Sessur | north_lands | gwyrrith | 4 | 6 | 37,000 | 126 Ylissen | Ylissen |  |
| KNO | Knorskar | north_lands | kuthar | 3 | 13 | 13,000 | 275 Deelvas | Deelvas |  |
| HEO | Heodwa Lands | north_lands | men | 2 | 9 | 89,000 | 111 Pand | Pand |  |
| LMK | Lomkerm | north_lands | dwarves | 2 | 8 | 42,000 | 217 Siraham | Siraham | lerendor |
| MGG | Moggrum | north_lands | trolls | 2 | 5 | 12,940 | 123 Oomarok | Oomarok |  |
| MOO | Molot | north_lands | men | 2 | 12 | 73,000 | 127 Altovian | Altovian |  |
| NUH | Nuhihal | north_lands | yeti | 2 | 6 | 5,800 | 104 Paredor | Paredor |  |
| HOT | Horrost | north_lands | dwarves | 1 | 4 | 21,000 | 121 Dasktorund | Dasktorund |  |
| NLK | Neelkarun | north_lands | rudthel | 1 | 10 | 8,200 | 159 Wendaul | Wendaul |  |
| DOL | Dolpar | north_lands | men | 0 | 0 | 0 | 226 Saeletoledor | Dolpar Landing |  |
| DRN | Dransel | north_lands | selaar | 0 | 0 | 0 | 216 Albadaelor | Masorodun |  |
| HRA | Hrakbrund | north_lands | dwarves | 0 | 0 | 0 | 221 Lordarvaith | Vikhav |  |
| ISD | Isdun | north_lands | iselwen | 0 | 0 | 0 | 320 Albakrag | Nimbaelpael |  |
| MUS | Mustnom | north_lands | dwarf_goblins | 0 | 0 | 0 | 322 Maslithim | Rusatholaul |  |
| WAH | Wahatud | south_lands | men | 19 | 119 | 9,026,000 | 2040 Sun Desert | Biir-Raab |  |
| MIE | Miaed | south_lands | men | 9 | 60 | 11,192,000 | 2129 Erdozan | Erdozan |  |
| SHN | Shindor | south_lands | suunaq | 7 | 56 | 1,264,000 | 2126 Hesakhoss | Hesakhoss |  |
| SHC | Shachihata | south_lands | demons | 5 | 39 | 1,352,000 | 2164 Tumasul | Tumasul |  |
| DWA | Dwaarqaad | south_lands | shemaar | 3 | 14 | 17,000 | 1759 Daqqaad | Daqqaad |  |
| TUO | Tumo | south_lands | shemaar | 3 | 23 | 142,000 | 2049 Dweeqem Nesheem | Dweeqem Nesheem |  |
| ZAA | Zaahduum | south_lands | kaar | 3 | 16 | 97,000 | 1447 Viik-Leb | Viik-Leb |  |
| ATS | Atssuun | south_lands | suunaq | 2 | 8 | 241,000 | 1687 Kutsek | Kutsek |  |
| FII | Finingrenros | south_lands | hoolshiin | 2 | 17 | 27,000 | 2044 Faspael | Faspael |  |
| SEB | Selbaaz | south_lands | baazir | 2 | 7 | 201,000 | 1754 Razhintarun | Razhintarun |  |
| ASH | Ashnuur | south_lands | nurioth | 1 | 1 | 261,000 | 2160 Fesikothi | Fesikothi |  |
| LBS | Lebshiin | south_lands | hoolshiin | 1 | 2 | 19,000 | 2045 Dusenkrooma | Dusenkrooma |  |
| YLK | Yaalkhoor | south_lands | tzurkan | 1 | 4 | 161,000 | 1698 Nomgar | Nomgar |  |
| FNG | Fineger | tritons_islands | men | 20 | 125 | 201,000 | 1068 Kapai | Kapai |  |
| BEN | Benan | tritons_islands | men | 17 | 75 | 140,000 | 1320 Torni | Torni |  |
| SNT | Santon | tritons_islands | men | 12 | 42 | 114,000 | 1604 Straton | Straton |  |
| PLL | Pollos | tritons_islands | men | 10 | 34 | 88,000 | 1316 Havnai | Havnai |  |
| PLH | Poolho | tritons_islands | yeti | 8 | 37 | 7,200 | 1117 Drankaer | Drankaer |  |
| RAE | Raerby | tritons_islands | men | 8 | 15 | 246,700 | 1397 Ese | Ese |  |
| AUO | Austoklevo | tritons_islands | ulazek | 7 | 26 | 30,000 | 1114 Velzukulz | Velzukulz |  |
| LEN | The Lens | tritons_islands | men | 6 | 15 | 56,000 | 1110 Adel Burn Valley | Lighon |  |
| NND | Nondondor | tritons_islands | men | 6 | 26 | 79,000 | 1602 Kudaini | Kudaini |  |
| ADE | Adel | tritons_islands | men | 5 | 7 | 224,000 | 1103 Sanderz | Sanderz |  |
| SEI | Seite Islands | tritons_islands | men | 5 | 16 | 70,000 | 1108 Vesko | Vesko |  |
| HAP | Hapos | tritons_islands | groonar | 3 | 9 | 2,600 | 1406 Maranooloram | Maranooloram |  |
| STO | Sterrotumai | tritons_islands | kuthar | 3 | 9 | 12,000 | 1411 Melkogardai | Melkogardai |  |
| WND | Windy Lands | tritons_islands | men | 3 | 8 | 58,000 | 1403 Audailon | Audailon |  |
| HLN | Halenor | tritons_islands | men | 2 | 4 | 46,000 | 1603 Sonrale | Sonrale |  |
| TTH | Tathai | tritons_islands | selaar | 2 | 3 | 7,900 | 1120 Dorratarrel | Dorratarrel |  |
| KTD | Kitodolwai | tritons_islands | venkir | 1 | 2 | 6,600 | 1116 Nirraverrash | Nirraverrash |  |
| RFW | Rifaiwe | tritons_islands | streimai | 1 | 1 | 11,000 | 1407 Stemalorvai | Stemalorvai |  |
| CRG | Corogon | west_lands | men | 24 | 100 | 3,993,000 | 1031 Oslodon | Oslodon | aenor |
| WEL | Welce-Gwit | west_lands | chalgwyn | 24 | 105 | 452,000 | 782 Shaolhae | Shaolhae |  |
| GNW | Gunwyn | west_lands | men | 20 | 82 | 3,445,000 | 296 Bulligon | Bulligon |  |
| VRN | Varnondor | west_lands | men | 18 | 78 | 3,003,000 | 1206 Varlibo | Varlibo |  |
| SAO | Saopon | west_lands | men | 16 | 63 | 836,000 | 929 Lochon | Lochon |  |
| WEN | Wennarith | west_lands | men | 16 | 101 | 1,487,000 | 1175 Datidon | Datidon |  |
| TUM | Tumm-Melk | west_lands | rundhrem | 10 | 37 | 113,000 | 1276 Belruldrem | Belruldrem |  |
| DOB | Dobbum | west_lands | small_folk | 9 | 38 | 938,000 | 954 Luddum | Luddum |  |
| BLD | Buldor | west_lands | men | 8 | 35 | 1,765,000 | 959 Toples | Toples |  |
| KRA | Kradlon | west_lands | men | 7 | 42 | 1,512,000 | 1280 Bolbin | Bolbin |  |
| ULW | Ulw-Moruk | west_lands | ulvkarn | 7 | 28 | 389,000 | 304 Chus-Faenn | Chus-Faenn |  |
| BRU | Brundahrim | west_lands | dwarves | 6 | 29 | 262,000 | 957 Hrennost | Hrennost |  |
| LAB | Lambin | west_lands | men | 6 | 37 | 675,000 | 630 Faennon | Faennon |  |
| MRW | Morwelc | west_lands | ulazek | 5 | 18 | 119,000 | 1024 Bazulkulz | Bazulkulz |  |
| PEK | Pellkith | west_lands | gwyrrith | 5 | 20 | 107,000 | 779 Yrrenkerrith | Yrrenkerrith |  |
| BLU | Bethu-Lun | west_lands | chalgwyn | 4 | 16 | 96,000 | 1054 Fochael | Fochael |  |
| GIR | Girdon | west_lands | men | 4 | 21 | 560,000 | 427 Arligon | Arligon |  |
| GRO | Gromkerm | west_lands | dwarves | 4 | 17 | 82,000 | 602 Hrunost | Hrunost |  |
| MUD | Murth-Doun | west_lands | tzurkan | 4 | 8 | 65,000 | 302 Erg Mountains Foothills | Datzdrog |  |
| RNB | Ronbo | west_lands | dwarves | 4 | 14 | 760,000 | 951 Ronbo Water Ford | Durmahruk |  |
| THN | Thenon | west_lands | men | 4 | 11 | 479,000 | 436 Tummin | Tummin |  |
| TRW | Tarwe-Ligh | west_lands | chorwyn | 4 | 32 | 46,000 | 599 Charot-Toroch | Charot-Toroch |  |
| STE | Sterr-Chalwe | west_lands | iselwen | 3 | 11 | 11,000 | 429 Ergo Sea Landing | Lomenmornis |  |
| SMP | Sempos | west_lands | men | 2 | 10 | 23,000 | 1058 Gildanedor | Gildanedor |  |
| WER | Werlendor | west_lands | men | 2 | 7 | 360,000 | 432 Caer-Erg | Caer-Erg |  |
| DSK | Daskund | west_lands | dwarves | 1 | 2 | 182,000 | 425 Hrim | Hrim | buldor |
| ZOL | Umbravel | zols_mistake | the_dead | 119 | 733 | 20,000 | 134 Šodolôro | Šodolôro |  |

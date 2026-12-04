# Demography and settlement

**Status:** Draft. **Date:** 19 October 2026. **Priority:** 2. **Phase:** 2 (feeds the state pass of phase 1: population, categories, manpower, factories, victory points).
**Data:** [tools/content/data/world/demography.json](../../../tools/content/data/world/demography.json). **Companions:** [05_world_bible.md](05_world_bible.md), [06_languages.md](06_languages.md), [08_world_in_game.md](08_world_in_game.md). **Reads:** [05_geography_model.md](../01_map/05_geography_model.md) and its section 5 (fertility and population logic).

## Purpose

The map holds 624 million people today: Zol alone holds 37 million, the Cold Lands 200 million and the East Lands 185 million, while Aenor, the richest realm, holds 12.7 million [foundation spec 04, section 7]. That is a generator artefact. This spec says where Aoaz's people actually live, how many there are, how they sit in terrain and on rivers, which settlements stand where, and how the numbers become states, manpower, resources, infrastructure and factories. A country's strength follows its land, its rivers and its trade, not a table.

All numbers are **proposed (P)** design targets. They count the living. The dead of Volgan and Zol are raised by mechanics and are not part of the population.

## World scale

**Decision:** owner answer 130 ([owner_answers_20261121.md](../owner_answers_20261121.md)), "D: North America scale": all lore and the novel read the map at **3.3 km a map pixel**, so a pixel of land is 10.9 km² and the map frame about 16,900 by 8,450 km ([docs/plans/world_scale/README.md](../../plans/world_scale/README.md)).
Every people-per-km² figure in this spec is at that scale. The reviewed totals (section 11, the population of K116) stand; the density classes of section 2 are set so that they agree with them.
The game's own distance define, `NMap.MAP_SCALE_PIXEL_TO_KM` 7.114 (vanilla), stays the game's convention for movement, ranges and supply until the owner asks for a balance pass; the code of this spec works in people a pixel and reads no km².

Each region's people a pixel (section 11's regions table, M12 map) at 10.9 km² a pixel:

| Region | People a pixel | People a km² |
| --- | ---: | ---: |
| East Lands | 336 | 30.9 |
| Middle Lands | 80 | 7.3 |
| Islands of the South | 1,056 | 97.0 |
| South Lands | 61 | 5.6 |
| West Lands | 71 | 6.5 |
| Ember Lands | 127 | 11.7 |
| North Lands | 23 | 2.1 |
| Dark Lands | 37 | 3.4 |
| Lands of the Sun | 40 | 3.7 |
| Cold Lands | 1.5 | 0.14 |
| Triton's Islands | 28 | 2.6 |
| Magical Lands | 2.6 | 0.24 |
| The Dead Lands (Umbravel) | 0.03 | 0.003 |

So the Middle Lands are a little more thickly settled than Europe around 1000 AD, the East Lands four times the Middle Lands, and the Islands of the South the densest land of Aoaz.

## 1. How many people

| Item | Value |
| --- | --- |
| World total (playable lands) | **86.64 M** |
| Assumed range | 60 to 120 million |
| Reason | A pre-modern world after more than seventeen centuries of peace, better farming and medicine since the Second Age, and the richest river and lake basins in the world: a little above medieval Europe at its peak |
| Largest country | Aenor (9.80 M) |
| Largest city | Parim, 380 thousand (a pre-modern capital of a great kingdom) |
| Least peopled region | Umbravel, 0.14 M outside the dead |

### By region

| Region | Living people | Share | States | People per state | Urban share | Largest city | Character |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Middle Lands | 24.50 M | 28.3% | 96 | 255 k | 24% | 380 k | The most fertile and populous land by density; Aenor and the Oath dominions; many cities around the lake. |
| East Lands | 21.50 M | 24.8% | 337 | 64 k | 20% | 240 k | The richest and most divided land: river kingdoms, caravan cities, desert tribes. |
| Cold Lands | 10.50 M | 12.1% | 285 | 37 k | 8% | 85 k | Sparse but hardy; clans, herds, western ports; the far north holds the silent castle. |
| West Lands | 8.20 M | 9.5% | 86 | 95 k | 17% | 70 k | Clan hills, river towns, guild ports. |
| North Lands | 6.80 M | 7.8% | 60 | 113 k | 16% | 120 k | Sea-crowns on the strait and small hill kingdoms. |
| Lands of the Sun | 4.00 M | 4.6% | 87 | 46 k | 12% | 55 k | Sun-blessed fields; elves in sanctuaries; Gala; the three realms of Sunfolk. |
| Dark Lands | 3.40 M | 3.9% | 47 | 72 k | 7% | 55 k | Orc holds, Dondor, the troll forest, volcano country. |
| Magical Lands | 2.40 M | 2.8% | 131 | 18 k | 10% | 25 k | Elven realms in groves; the Wall; Dragon Mountain; the Worshipdom valleys. |
| Triton's Islands | 2.00 M | 2.3% | 45 | 44 k | 14% | 20 k | Chart-houses and corsair isles; harbour towns. |
| Ember Lands | 1.90 M | 2.2% | 30 | 63 k | 9% | 60 k | Thin: Mirolon's lake country, coast freeholds, the Nether realms and Volgan's hosts (the dead are not counted). |
| Islands of the South | 1.30 M | 1.5% | 24 | 54 k | 8% | 8 k | Small, poor and hospitable. |
| Umbravel | 0.14 M | 0.2% | 104 | 1 k | 10% | 12 k | Nearly empty; only the town of Furviatlon and a few fishers on the islands; the dead are not counted. |

The Middle Lands are the most fertile and populous land by density: the Great Lake basin and the Vale of Aenor, with Aenor itself two-fifths of the Middle Lands. The East Lands follow, in rivers and oases. The Cold Lands are the largest landmass and hold one person in eight. The Ember Lands are thin. Umbravel is nearly empty outside the town of Furviatlon.

### By people (primary people of each country, with minor-people carve-outs)

| People | Living | Share |
| --- | ---: | ---: |
| Men | 76.93 M | 88.80% |
| Sunhot elves | 3.56 M | 4.11% |
| Orcs | 2.60 M | 3.00% |
| Elves | 2.39 M | 2.76% |
| Living in Volgan's and Zol's realms | 0.28 M | 0.32% |
| Yeti | 0.27 M | 0.31% |
| Demons | 0.18 M | 0.21% |
| Giants | 0.12 M | 0.14% |
| Ents | 0.12 M | 0.14% |
| Goblins | 0.08 M | 0.10% |
| Trolls | 0.05 M | 0.05% |
| Ogres | 0.04 M | 0.05% |
| Mycids | 0.01 M | 0.01% |

Minor peoples carved out of their host country (proposed): goblins 12% of Goldoroth; goblins 8% of Dulundur; orcs 30% of Volgan; ogres 15% of Volgan; demons 10% of Volgan; men 35% of Kilinti; trolls 5% of Goldoroth; mycids 3% of Magical Forest; giants 4% of Hilofrim. The Mushroom Forest sits inside an elven realm and its mycids are a minor people there [O: the vault does not say whether it is a country].

## 2. Density by terrain, climate and fertility

People live where there is water, flat ground, a harbour or a pass ([geography model section 5](../01_map/05_geography_model.md)). The state pass reads the terrain shares of each state's provinces and gives each terrain a **density class** (people per square kilometre at the world scale of 3.3 km a pixel, before modifiers). The classes keep their ratios; region_calibration (below) still sets each region's total exactly.

| Class | People per km2 | Terrain | Where |
| --- | ---: | --- | --- |
| rich_plain | 10 | Alluvial or loess plain of high fertility | Vale of Aenor, Hunhun Downs, Novez Fields, Eekedor Vale, Teste Vale |
| farmland | 7 | Open farmland, orchard and fen-edge | Safeton coast, Lands of the Sun fields, Delbiz Grasslands edge |
| downs | 4.5 | Rolling hills and downs | Gunwyn Downs, North Lands coasts |
| woodland | 1.6 | Forest and managed woodland (dense forest counts half) | Selen Weald, West Wood, Magical Forest edges |
| pasture | 1.1 | Steppe, moor and upland pasture | Hunhun and Konori downs, Cold Lands moors |
| jungle | 1.1 | Warm jungle | Obmi Jungle |
| marsh | 0.7 | Marsh and fen | Great Swamp of Mirolon, Papz Swamp, Saeton Swamp |
| mountain | 0.5 | Mountains and high passes | Magic Mountains, Ormolak Mountains, Crown Mountains |
| tundra | 0.15 | Tundra and taiga | Far Cold Lands |
| desert_oasis | 6.5 | Oasis strip and wadi | Noris Wadi, Hot Lake, the Sand Road wells |
| desert | 0.05 | Open desert and dune sea | Noris Desert, Alodale Desert, Sun Desert, Plutondo Dunes |
| ice | 0.01 | Ice sheet and glacier | Mp'E, Titanos Heights |
| wasteland | 0.004 | Black wasteland | Umbravel outside Furviatlon |
| reef_island | 5.5 | Reef island with fishing coast | Triton's Islands, Islands of the South |

### Modifiers

| Modifier | Factor | Rule |
| --- | ---: | --- |
| River or lake within 40 pixels | x2 | River of width 2 or more, or any lake (geography model section 5) |
| Coast with a natural harbour | x1.15 | A port victory point every 150 to 250 pixels |
| Crossroads, mine, pass town | x1.1, x1.1, x1.05 | Settlement placement rules of section 4 |
| Fertility | x0.5 to x1.5 | From the geography model's fertility class (very high plains 1.5; poor soil 0.5) |
| History | x1.1 restored land, x1.15 core of the long peace, x0.8 orc-raided march, x0.5 ruined battlefield, x0.25 Black Roots scar | The Cursed Lands carry the scar; the Vale carries the long peace |
| People | men x1, orcs x0.9, goblins x0.9, trolls x0.15, elves x0.15, sun_elves x0.15, giants x0.05, yeti x0.08, ents x0.03, demons x0.1, the_dead x0 | Long-lived and giant peoples are few |

### The rule for a state's people

state_people = region_calibration × Σ over land provinces of (province_area × density_class(terrain) × river/lake/coast/crossroads modifiers × fertility × history × people_factor). region_calibration is chosen so that the region total equals the region target within 1%. Settlements of the settlement list are then added on top as their stated sizes minus the people already counted for their province.

The computed regional totals above must be reproduced by this rule within 1%. The model's **check** fails the build otherwise (section 9).

## 3. The settlement hierarchy

| Rank | Size | Rule for where it stands | Examples |
| --- | --- | --- | --- |
| **Capital of a great power** | 50,000 to 380,000 | At the heart of the realm's best land: a lake bluff, a river mouth, a hill of wells or a harbour | Parim, Furvior, Postondoroth, Sonargur |
| **Great city** | 100,000 and up | At a river mouth, a lake shore, a great harbour or the junction of two caravan roads | Porrenva, Erdozan, Vobibiz |
| **City** | 20,000 to 100,000 | At a ford, a bridge, a harbour, a mine or the junction of two roads | Hifeco, Freshon's Lotrenri, Arligon |
| **Market town** | 5,000 to 20,000 | A day's walk from the next market, at a ford, pass, lake bay or crossroads | Most dominion seats |
| **Village** | under 5,000 | Beside water, 3 to 6 km apart in rich land, 15 to 40 km in poor | Not placed individually |
| **Fort** | 200 to 3,000 | On passes, fords, the Great Wall, Mirolon's passes, the Melkgard march | Kingson's gate, Lunhrim |
| **Shrine and hostel** | 20 to 500 | On pilgrim roads, wells, reefs and holy hills | Zilin hostels, the Seven Wells |

### Counts by region (a city larger than s follows a Zipf law: n(s) = largest city / s)

| Region | Urban people | Cities of 100 k+ | Cities of 20 to 100 k | Market towns | Villages | Forts and shrines |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Middle Lands | 5.88 M | 3 | 16 | 501 | 44,333 | 681 |
| East Lands | 4.30 M | 2 | 10 | 377 | 40,952 | 597 |
| Cold Lands | 0.84 M | 0 | 4 | 72 | 23,000 | 292 |
| West Lands | 1.39 M | 0 | 3 | 135 | 16,205 | 228 |
| North Lands | 1.09 M | 1 | 5 | 77 | 13,600 | 189 |
| Lands of the Sun | 0.48 M | 0 | 2 | 43 | 8,381 | 111 |
| Dark Lands | 0.24 M | 0 | 2 | 17 | 7,529 | 94 |
| Magical Lands | 0.24 M | 0 | 1 | 21 | 5,143 | 67 |
| Triton's Islands | 0.28 M | 0 | 1 | 25 | 4,095 | 56 |
| Ember Lands | 0.17 M | 0 | 3 | 9 | 4,117 | 53 |
| Islands of the South | 0.10 M | 0 | 0 | 11 | 2,848 | 36 |
| Umbravel | 0.01 M | 0 | 0 | 2 | 300 | 4 |
| **World** | **15.03 M** | **6** | **47** | **1,290** | **170,503** | **2,408** |

Only cities and above are named in this spec (the 100 settlements of section 8). The generator names towns and villages at build time by the rules of [06_languages.md](06_languages.md).

### The greatest cities

| City | Country | People | Why it is big |
| --- | --- | ---: | --- |
| Parim | Aenor | 380 k | Crown city; seat of the Golden King, the Oath Moot and the University |
| Postondoroth | Stabilo | 240 k | Seat of the caravan princes; the Hall of Scales |
| Furvior | Noris | 210 k | Seat of the camel kings; city of the Seven Wells |
| Porrenva | Alerhia | 160 k | Stair-city of the river kings |
| Sonargur | Lerendor | 120 k | Seat of the united Leren crown; the Singing Quay |
| Erdozan | Miaed | 120 k | Desert-pass capital |
| Vobibiz | Plutondo | 110 k | Southern river capital |
| Atonto | Erco | 95 k | River kingdom capital |
| Fandanar | Coldor | 85 k | Seat of the Winter Crown; the Frost-Hall |
| Bulligon | Gunwyn | 70 k | Seat of the northern crown of the West Lands |
| Ohitus | Ostoroth | 70 k | Lake Road capital |
| Dolepar | Aenor | 62 k | Great Lake port and shipyard |
| Nafeher | Volgan | 60 k | Seat of Volgan; a great city at most [E working seat]; victory point Neleelon today |
| Gonnois | Mora | 60 k | Lake-city council town |
| Silesire | Aenor | 55 k | River-mouth grain port |
| Cocanoor | Goldoroth | 55 k | Seat of the Warking beneath the Fire-Mountain; victory point Fabdernor today |

## 4. Regions by population character

### Middle Lands

- **People:** 24.50 M (28.3% of the world) in 30 countries and 96 states; 255 thousand per state. Urban share 24%; largest city 380 thousand.
- **Density:** Great Lake basin and plains: the best fed land of Aoaz; about 40 to 55 people per square kilometre on the plains and up to 110 beside the Aenar, the Great River and the Great Lake shore.
- **Dominant cultures:** Lake Aenorans 68%, Selen Rangers 9%, March-Folk 8%.
- **Minorities and mixed lands:** Aenor holds many dominions of its own culture; the Selen, Kilinti and Hirolon border has men, ents and giants living side by side; the south marches mix march-folk with refugees from the Ember Lands coast; the Veiled and Redbark are enclaves inside Aenor's roads.

### East Lands

- **People:** 21.50 M (24.8% of the world) in 35 countries and 337 states; 64 thousand per state. Urban share 20%; largest city 240 thousand.
- **Density:** Rivers and oases carry the people; the deserts hold almost none. River valleys and lake shores run 70 to 110 per square kilometre; the open desert under one.
- **Dominant cultures:** River-Kings of the East 36%, Caravan Princes 29%, Lake Road Cities 19%.
- **Minorities and mixed lands:** Noric, Stabilic and Alerhic peoples mix at the crossroads; caravan towns host every tongue; the Hidden Council's eastern clients are present in every city. [secret]

### Cold Lands

- **People:** 10.50 M (12.1% of the world) in 31 countries and 285 states; 37 thousand per state. Urban share 8%; largest city 85 thousand.
- **Density:** The largest landmass but sparse: coastal and valley farms 12 to 20 per square kilometre, the interior under two, the far north-west almost none.
- **Dominant cultures:** Ice Clans 65%, Winter-Crown Folk 16%, Vindael Seafarers 9%.
- **Minorities and mixed lands:** Ice clans mix with yeti and giants at the high valleys; Vindael and the western ports have Gunwynic traders.

### West Lands

- **People:** 8.20 M (9.5% of the world) in 21 countries and 86 states; 95 thousand per state. Urban share 17%; largest city 70 thousand.
- **Density:** Temperate hills and river plains: 20 to 35 per square kilometre.
- **Dominant cultures:** Gunwyn Clans 51%, Western Guildmen 33%, Girdon Wardens 11%.
- **Minorities and mixed lands:** Gunwyn clans and Girdon wardens mix along the Grey Ford; guild towns have Aenoran merchants; Buldor companies recruit from every clan.

### North Lands

- **People:** 6.80 M (7.8% of the world) in 28 countries and 60 states; 113 thousand per state. Urban share 16%; largest city 120 thousand.
- **Density:** Coastal belts and fjord valleys: 15 to 30 per square kilometre.
- **Dominant cultures:** Pine Crowns 62%, Leren of the Strait 38%.
- **Minorities and mixed lands:** The strait coast is Leren; the inland crowns are Pine Crowns; Blackton on the Dark Lands coast is mixed Dondor and Leren; Leren sailors settle R'en.

### Lands of the Sun

- **People:** 4.00 M (4.6% of the world) in 47 countries and 87 states; 46 thousand per state. Urban share 12%; largest city 55 thousand.
- **Density:** Very fertile but thinly peopled: the Sunhot elves are few and long-lived; 10 to 20 per square kilometre.
- **Dominant cultures:** Western Sanctuary Sunhot 41%, Isle Sunhot 25%, Sunhot Elves of the Light 23%.
- **Minorities and mixed lands:** The Sunfolk of Goodin live among the Sunhot; the Gala court has a few men and Sunhot courtiers.

### Dark Lands

- **People:** 3.40 M (3.9% of the world) in 24 countries and 47 states; 72 thousand per state. Urban share 7%; largest city 55 thousand.
- **Density:** Hills, forest, marsh and volcano: 6 to 14 per square kilometre.
- **Dominant cultures:** Iron Clans 37%, Volcano Clans 32%, Dondor Brutes 22%.
- **Minorities and mixed lands:** Goblins live in orc holds, trolls in the Troll Forest; Dondor and Blackton hold human towns beside orc hills; Belonton and the sea orcs share islands with Leren fishers.

### Magical Lands

- **People:** 2.40 M (2.8% of the world) in 22 countries and 131 states; 18 thousand per state. Urban share 10%; largest city 25 thousand.
- **Density:** Rich forest land held by long-lived elves: 4 to 8 per square kilometre in the realms, near nothing in the black areas.
- **Dominant cultures:** Rift-Coast Elves 35%, Council Elves of the Magical Forest 28%, Hill-Kingdom Elves 15%.
- **Minorities and mixed lands:** Mushroom-forest mycids live inside an elven realm [O]; the Worshipdom valleys are men inside the elven region; the rift coast has Alerhic merchants.

### Triton's Islands

- **People:** 2.00 M (2.3% of the world) in 34 countries and 45 states; 44 thousand per state. Urban share 14%; largest city 20 thousand.
- **Density:** Small islands, fully used coasts: 25 to 40 per square kilometre on inhabited isles.
- **Dominant cultures:** Chart-Islanders 68%, Corsair Lords 32%.

### Ember Lands

- **People:** 1.90 M (2.2% of the world) in 13 countries and 30 states; 63 thousand per state. Urban share 9%; largest city 60 thousand.
- **Density:** Hot desert and hills, storm-girt coasts: lake country and the north coast 8 to 15, the interior under one.
- **Dominant cultures:** Wardens of Mirolon 42%, Ember Lands Freeholders 34%, Grave Hosts of Volgan 16%.
- **Minorities and mixed lands:** Mirolon's wardens, coast freeholders and the Nether realms; Volgan's Dominion holds orcs, ogres and demons beside the dead.

### Islands of the South

- **People:** 1.30 M (1.5% of the world) in 19 countries and 24 states; 54 thousand per state. Urban share 8%; largest city 8 thousand.
- **Density:** Reef islands with fishing coasts: 20 to 35 per square kilometre.
- **Dominant cultures:** Southern Islanders 100%.

### Umbravel

- **People:** 0.14 M (0.2% of the world) in 1 countries and 104 states; 1 thousand per state. Urban share 10%; largest city 12 thousand.
- **Density:** Black wasteland: 0.02 per square kilometre outside Furviatlon.
- **Dominant cultures:** Kusger 100%.

## 5. How people become game numbers

### State category

Category follows the settlement and the people (keys and slots are the engine's; names belong to the economy spec).

| Key | Rule |
| --- | --- |
| wasteland | state_people under 25,000 and no settlement of 5,000 |
| enclave | one-province hold with under 60,000 people |
| tiny_island | island of one province |
| small_island | island of two to four provinces |
| large_island | island of five or more provinces |
| pastoral | pasture, tundra or upland, under 90,000 |
| rural | 90,000 to 200,000 with no settlement of 20,000 |
| town | largest settlement 5,000 to 20,000, or 150,000 to 280,000 people |
| large_town | largest settlement 20,000 to 40,000 |
| city | largest settlement 40,000 to 100,000 |
| large_city | largest settlement 100,000 to 250,000, or a regional capital |
| metropolis | largest settlement 250,000 or more, or a great power capital with 100,000 or more |
| megalopolis | Parim only (380,000) |

### Manpower, factories, infrastructure

- **Manpower per state:** superseded by K116 (section 11): a state's manpower in history/states is its living people, and the conscription laws (1 to 25%) and the peoples' recruitable_population_factor give the recruitable share. The share by people below stays the forces formula for how many divisions a realm fields at the start.
- **Share by people:** men 0.11, orcs 0.14, goblins 0.12, trolls 0.09, elves 0.04, sun_elves 0.03, giants 0.05, yeti 0.08, ents 0.02, demons 0.05, the_dead 0.
- **Starting workshops, armouries, shipwrights:** workshops = urban_people ÷ 75,000 × (region_dev ÷ 0.60); armouries = workshops × 0.45 in Aenor and Lerendor, × 0.55 in orc and Volgan lands, × 0.5 elsewhere; shipwrights = coastal urban_people ÷ 400,000. Round to the nearest whole building; no factory in a state under 25,000 people.
- **Infrastructure:** infrastructure level = 1 + floor(density rank of the state in its region ÷ 0.25); roads follow settlement size (a settlement of 20,000 or more has level 3; of 100,000 or more level 4); the Restoration roads give the Middle Lands +1.
- **Resources:** Resources keep the economy spec's region weights; population does not change them. Essence and Gold stay scarce.
- **Per-people modifiers** stay as in [03_peoples.md](../00_foundation/03_peoples.md); the people factor above only scales how many there are.

### Targets by country class

| Class | People | Workshops | Armouries | Shipwrights | Divisions |
| --- | --- | ---: | ---: | ---: | --- |
| Great power of men (Aenor) | 8.5 to 9.5 million | 32 | 14 | 6 | 14 to 18 |
| Great power of men (Lerendor, Coldor, Noris, Stabilo, Gunwyn) | 1.2 to 3.5 million | 10 to 16 | 6 to 8 | 2 to 6 | 8 to 12 |
| Orc and dark great powers (Goldoroth, Volgan) | 0.5 to 0.9 million living | 5 to 6 | 7 to 14 | 0 to 1 | Goldoroth 8 to 10, Volgan 16 |
| Regional power (tier B) | 0.2 to 1.5 million | 2 to 8 | 1 to 4 | 0 to 3 | 2 to 6 |
| Oath dominion | 0.1 to 0.6 million | 1 to 5 | 0 to 2 | 0 to 2 | 1 to 3 |
| Minor realm (tier C) | 0.01 to 0.2 million | 0 to 2 | 0 to 1 | 0 to 1 | 1 to 3 |

A country's strength follows its land, its rivers and its trade. The class table gives the usual outcome of the formulas. It is never a target to be forced.

### Targets by region

Region development (share of building slots filled): Middle Lands 0.60, East Lands 0.50, Cold Lands 0.25, West Lands 0.40, North Lands 0.45, Lands of the Sun 0.40, Dark Lands 0.30, Magical Lands 0.35, Triton's Islands 0.30, Ember Lands 0.30, Islands of the South 0.25, Umbravel 0.00. The state pass multiplies workshops by development ÷ 0.60.

### The largest countries by people (all 305 are in the data file)

| Country | Region | Culture | States | People | Urban people |
| --- | --- | --- | ---: | ---: | ---: |
| Aenor | Middle Lands | Lake Aenorans | 18 | 9.80 M | 2.47 M |
| Alerhia | East Lands | River-Kings of the East | 26 | 2.40 M | 0.48 M |
| Coldor | Cold Lands | Winter-Crown Folk | 24 | 1.63 M | 0.13 M |
| Freshon | Middle Lands | Lake Aenorans | 4 | 1.42 M | 0.34 M |
| Pazoma | Middle Lands | Lake Aenorans | 4 | 1.42 M | 0.34 M |
| Delbiz Grasslands | East Lands | River-Kings of the East | 17 | 1.33 M | 0.27 M |
| Selen | Middle Lands | Selen Rangers | 7 | 1.33 M | 0.32 M |
| Erco | East Lands | River-Kings of the East | 16 | 1.25 M | 0.25 M |
| Plutondo | East Lands | River-Kings of the East | 16 | 1.25 M | 0.25 M |
| Lerendor | North Lands | Leren of the Strait | 6 | 1.24 M | 0.20 M |
| Stabilo | East Lands | Caravan Princes | 14 | 1.23 M | 0.25 M |
| Noris | East Lands | Noris Camel Warriors | 24 | 1.22 M | 0.24 M |
| Gunwyn | West Lands | Gunwyn Clans | 12 | 1.20 M | 0.20 M |
| Noleksun | Middle Lands | March-Folk | 8 | 1.04 M | 0.25 M |
| The Lands of Light | Lands of the Sun | Sunhot Elves of the Light | 15 | 0.93 M | 0.11 M |
| Lambin | West Lands | Gunwyn Clans | 10 | 0.85 M | 0.14 M |
| Mostok | East Lands | Caravan Princes | 12 | 0.83 M | 0.17 M |
| Mirolon | Ember Lands | Wardens of Mirolon | 6 | 0.80 M | 0.07 M |
| Miaed | East Lands | River-Kings of the East | 19 | 0.79 M | 0.16 M |
| Fosoco | East Lands | River-Kings of the East | 10 | 0.78 M | 0.16 M |
| Fearno | Cold Lands | Ice Clans | 25 | 0.77 M | 0.06 M |
| Drak | East Lands | Caravan Princes | 11 | 0.76 M | 0.15 M |
| Azano | East Lands | Caravan Princes | 11 | 0.76 M | 0.15 M |
| Kingson | Middle Lands | Wall-Folk | 4 | 0.76 M | 0.18 M |
| Safeton | Middle Lands | Lake Aenorans | 2 | 0.76 M | 0.18 M |
| Melkgard | Cold Lands | Melkgard Warlords | 12 | 0.74 M | 0.06 M |
| Vindael | Cold Lands | Vindael Seafarers | 12 | 0.74 M | 0.06 M |
| Tolvael | North Lands | Pine Crowns | 7 | 0.72 M | 0.12 M |
| Tieri | Middle Lands | Lake Aenorans | 2 | 0.71 M | 0.17 M |
| Mondon | Middle Lands | Lake Aenorans | 2 | 0.71 M | 0.17 M |

## 6. Population and culture together

### Cultural minorities and mixed lands

- **Middle Lands.** Aenor holds many dominions of its own culture; the Selen, Kilinti and Hirolon border has men, ents and giants living side by side; the south marches mix march-folk with refugees from the Ember Lands coast; the Veiled and Redbark are enclaves inside Aenor's roads.
- **North Lands.** The strait coast is Leren; the inland crowns are Pine Crowns; Blackton on the Dark Lands coast is mixed Dondor and Leren; Leren sailors settle R'en.
- **West Lands.** Gunwyn clans and Girdon wardens mix along the Grey Ford; guild towns have Aenoran merchants; Buldor companies recruit from every clan.
- **Cold Lands.** Ice clans mix with yeti and giants at the high valleys; Vindael and the western ports have Gunwynic traders.
- **Dark Lands.** Goblins live in orc holds, trolls in the Troll Forest; Dondor and Blackton hold human towns beside orc hills; Belonton and the sea orcs share islands with Leren fishers.
- **Magical Lands.** Mushroom-forest mycids live inside an elven realm [O]; the Worshipdom valleys are men inside the elven region; the rift coast has Alerhic merchants.
- **East Lands.** Noric, Stabilic and Alerhic peoples mix at the crossroads; caravan towns host every tongue; the Hidden Council's eastern clients are present in every city. [secret]
- **Lands of the Sun.** The Sunfolk of Goodin live among the Sunhot; the Gala court has a few men and Sunhot courtiers.
- **Ember Lands.** Mirolon's wardens, coast freeholders and the Nether realms; Volgan's Dominion holds orcs, ogres and demons beside the dead.

### Refugees and old migrations

The Second Age scattered the Aenorans into Selen, the steppe and Aenoro; the Third Age pushed some into the Magical Lands' borders as guests of the elves; the Fourth Age brought them home. The result is three Aenoran refuge cultures (Selen Rangers, Steppe Riders, Isle Houses) that are Aenoran in speech and not in habit, and a wall of watch-families along the Great Wall. After the Fall of Aenor the Mirolonese moved to the north coast of the Ember Lands and back. The marchers settled the empty southern ground after the Second Age famine. These histories are why a state's culture can differ from its owner's.

### Core and claim logic at the start

- Every country cores its own states at the start. No claims at the start (foundation spec).
- A people that lived in a state before a conquest keeps it as a cultural claim for play: the Gunwyn claim nothing from Aenor at the start but resent its old charts; the Veiled and Redbark never accept Aenor's authority; Leren crowns resist Lerendor's supremacy but accept its protection.
- Resistance follows culture: a state of a different culture than its ruler's adds +20% resistance target; a state of a people of Great Folk ruled by Common Folk adds +10%; a state whose faith differs from the ruler's adds +5%; the Wall-Folk and Lake Aenorans treat each other as one culture.

### Which states resist which rulers (starting values, proposed)

| Ruler | State of | Resistance | Why |
| --- | --- | --- | --- |
| Aenor | An Oath dominion of men | low | Chartered; keeps its own lord |
| Aenor | The West Lands | strong | Old settler wars; tariffs |
| Aenor | The Cursed Lands, the Bloody Forest | total | Old defeat; they refuse every charter |
| Aenor | A Magical Lands elven realm | strong | The Elven Refusal; elves will not be ruled by men |
| Lerendor | A Free Crown of the North | medium | Prides itself on independence, accepts protection |
| Coldor | Melkgard | strong | The refusal of 4A 850 |
| Coldor | An Ice Clan | low | Fed in hard winters |
| Goldoroth | A free orc hold | strong | Holds do not pay |
| Goldoroth | Dondor or Blackton | total | Human towns beside orc hills |
| Volgan | Mirolon | total | The Watchers of the Passes |
| Noris | A Stabilo-led trade city | strong | The caravan rivalry |
| Any outsider | A Sunhot realm | passive | The Sunhot are strong and unwarlike; they do not rise but they do not serve |
| Any man | Kilinti or Hirolon | strong | Ents and giants answer to protectors only |
| Any ruler | A culture whose faith differs | +5% resistance target | Per rule above |

## 7. Implementation

| Step | Change | Written by | File |
| --- | --- | --- | --- |
| State population | Region calibration and the state rule of section 2, from terrain shares and rivers | The politics step's state pass, reading `demography.json` and the geography model | `history/states/*` (manpower), `docs/design/state_population.json` (new, for review) |
| Categories | Section 5 rules | The state pass | `history/states/*` |
| Settlements | The 100 settlements of section 8 become victory points; their sizes set the category, the infrastructure and the victory-point value (capitals of great powers 30 to 50, Parim 50; regional capitals 10 to 20) | The state pass and the generator of [06_languages.md](06_languages.md) | `map/*`, `localisation/english/victory_points_l_english.yml` |
| Starting factories | The formulas of section 5 replace the category-driven counts | The state pass | `history/states/*` (buildings) |
| Data check | The population-versus-geography check of section 9 | `tools/content/checks/world_data.mjs` (the foundation spec's data check, extended) | build log |

This spec replaces the manpower base table of [04_countries_and_states.md](../00_foundation/04_countries_and_states.md) section 7 for the state pass: the category bases there become slot classes only, and manpower follows the population here. Until the state pass reads `demography.json`, the older table stays in force.

## 8. The 100 most important settlements

Placement uses countries, capital states and named features of the geography model, never pixel coordinates. If a named feature does not exist in the model at build time, the state pass falls back to the capital state of the country and the nearest feature of the kind named. Names marked as drawn or working-table are used as given; the rest are proposals produced by [06_languages.md](06_languages.md).

| # | Settlement | Country | People | Culture | Role | People (thousand) | Placement rule |
| ---: | --- | --- | --- | --- | --- | ---: | --- |
| 1 | Parim | Aenor | Men | Lake Aenorans | Crown city; seat of the Golden King, the Oath Moot and the University | 380 | In Aenor's capital state, on the Great Lake's north shore at the mouth of the largest river that enters it; palace on the headland, Golden Court north of the bridges. |
| 2 | Dolepar | Aenor | Men | Lake Aenorans | Great Lake port and shipyard | 62 | On the Great Lake's south shore at the best deep-water bay, in an Aenor state with a naval base. |
| 3 | Silesire | Aenor | Men | Lake Aenorans | River-mouth grain port | 55 | On the Great Lake's east shore where the largest eastern river enters it. |
| 4 | Kerepael | Aenor | Men | Lake Aenorans | Fortress town on the road to the Wall | 34 | In the Aenor state nearest Kingson, where the main east road leaves the plain for the foothills. |
| 5 | Hifeco | Selen | Men | Selen Rangers | Dominion capital; the University of Selen | 38 | In Selen's capital state, at the forest edge where the first road leaves the wood; the University stands on the hill above. |
| 6 | Arrovez | Konori | Men | Steppe Riders | Steppe royal seat | 22 | In Konori's capital state, at the river ford on the steppe edge. |
| 7 | Ollolor | Kilinti | Ents | Ents of Kilinti | Moot-grove of the ents | 4 | In Kilinti's capital state, inside the oldest grove; no walls. |
| 8 | Deolofson | Kingson | Men | Wall-Folk | Gate town of the Great Wall | 26 | In Kingson's capital state, where the main road crosses the Great Wall. |
| 9 | Lunhrim | Kingson | Men | Wall-Folk | Wall fort at one end of the Great Wall [E name; place O] | 8 | On the Great Wall line, at the end the owner has not placed; proceeds at the Wall's northern end near the foothills. |
| 10 | Bedogus | Hirolon | Giants | Hill Giants of Hirolon | Giants' hall above the cairn-fields | 5 | In Hirolon's capital state, on the highest hill. |
| 11 | Lotrenri | Freshon | Men | Lake Aenorans | Lake haven | 30 | At the Safen mouth, on a sheltered bay of the Great Lake west of Parim; Safeton's seat until the map write of 15 November 2026, now Freshon's town (Safeton's seat is Nimehaf, state 1597). |
| 12 | Saelori | Noleksun | Men | March-Folk | Frontier moot town | 18 | In Noleksun's capital state, at the crossing of the south-eastern roads. |
| 13 | Borrak | Aenoro | Men | Isle Houses of Aenoro | Harbour of Aenor Isle; shipwrights | 28 | In Aenoro's capital state, in the best natural harbour facing the central sea. |
| 14 | Ulrono | Hunhun | Men | Steppe Riders | Riders' gathering ground | 14 | In Hunhun's capital state, on the open plain at the permanent gathering ground; mostly tents. |
| 15 | Hugomon | Herez | Men | March-Folk | Southern march fort | 12 | In Herez's capital state, on the pass where the southern road enters the marches. |
| 16 | Hordorton | Freshon | Men | Lake Aenorans | Spring market | 40 | In Freshon's capital state, around the spring where the lake road meets the south road. |
| 17 | Horlomon | Pazoma | Men | Lake Aenorans | Rich lake town | 45 | In Pazoma's capital state, on a deep lake bay. |
| 18 | Morluma | Cursed Lands | Men | The Veiled | Hidden cord-hall | 3 | In the Cursed Lands' capital state, deep in the sour ground; no road leads to it. |
| 19 | Giritren | Bloody Forest | Men | Redbark Tribes | Tree-halls of the Redbark tribes | 6 | In the Bloody Forest's capital state, in the oldest stand of red oak. |
| 20 | Hungohon | Klungori Guard | Men | Wall-Folk | Garrison town of the Wall's southern flank | 9 | In Klungori Guard's capital state, on the Wall road south of Kingson. |
| 21 | Ulton | Belurithon | Men | March-Folk | March town | 7 | In Belurithon's capital state, on the southern frontier road. |
| 22 | Sonargur | Lerendor | Men | Leren of the Strait | Seat of the united Leren crown; the Singing Quay | 120 | In Lerendor's capital state, on the strait shore at the best natural harbour; naval base level 3 or more. |
| 23 | Perhy | Eekedor | Men | Leren of the Strait | Arbitration town of the North | 14 | In Eekedor's capital state, on the inlet that is its harbour. |
| 24 | Farnardur | R'en | Men | Leren of the Strait | Gateway of the strait | 18 | In R'en's capital state, at the narrowest point of the strait. |
| 25 | Altovian | Molot | Men | Pine Crowns | Marcher fortress | 12 | In Molot's capital state, behind the marsh line. |
| 26 | Agtosai | Tolvael | Men | Pine Crowns | Seat of the largest free crown | 16 | In Tolvael's capital state, in the long vale. |
| 27 | Gilvian | Mina | Men | Pine Crowns | Mining crown's town | 9 | In Mina's capital state, below the ore hills. |
| 28 | Fandanar | Coldor | Men | Winter-Crown Folk | Seat of the Winter Crown; the Frost-Hall | 85 | In Coldor's capital state, in the interior valley between the Frozen Mountains and the Cold Mountains. |
| 29 | Minnolomak | Melkgard | Men | Melkgard Warlords | Warlord's fort-city | 30 | In Melkgard's capital state, at the mouth of the main pass of the Ormolak Mountains. |
| 30 | Ollondo | Horidor | Men | Ice Clans | Clan-realm seat allied to Coldor | 14 | In Horidor's capital state, on the valley road to Fandanar. |
| 31 | Porideon | Vindael | Men | Vindael Seafarers | Council port of the wind-coast | 24 | In Vindael's capital state, on the westward headland. |
| 32 | Alorio | Greenle | Men | Vindael Seafarers | Western port; the Harbour-Master's seat | 22 | In Greenle's capital state, in the best harbour of the western coast. |
| 33 | Vaestia | Wonderland | Men | Ice Clans | Coast-and-forest seat | 11 | In Wonderland's capital state, where the forest meets the coast road. |
| 34 | Fentene | Yeti Lands | Yeti | Yeti Clans | The largest cave-gathering of the yeti | 4 | In the Yeti Lands' capital state, in the highest valley. |
| 35 | Xitore | Titanos | Giants | Ice Giants of Titanos | Ice-throne of the Frost-King | 3 | In Titanos's capital state, on the glacier plain. |
| 36 | Castle of Yeldenne | Yeldenne | Men | Ice Clans | Horos's castle, keeper of Glo [E]; victory point Simoto today | 2 | In the state named Mp'E, in the frozen north of the Cold Lands; exact place O. |
| 37 | Bulligon | Gunwyn | Men | Gunwyn Clans | Seat of the northern crown of the West Lands | 70 | In Gunwyn's capital state, near the neck road to the Cold Lands. |
| 38 | Arligon | Girdon | Men | Girdon Wardens | Warden-town of the river fords | 40 | In Girdon's capital state, at the main ford of the river that borders Gunwyn. |
| 39 | Bolbin | Kradlon | Men | Western Guildmen | Guild port | 38 | In Kradlon's capital state, on the western sea. |
| 40 | Oslodon | Corogon | Men | Western Guildmen | Trading port | 34 | In Corogon's capital state, on the bay facing the central sea. |
| 41 | Varlibo | Varnondor | Men | Gunwyn Clans | Lowland royal seat | 20 | In Varnondor's capital state, on the plain. |
| 42 | Toplipor | Buldor | Men | Buldor Companies | Barracks-town of the companies | 16 | In Buldor's capital state, at the crossroads of the southern roads. |
| 43 | Arropon | Lambin | Men | Gunwyn Clans | Farm-and-hill seat | 18 | In Lambin's capital state, below the hills. |
| 44 | Aunaza | Adel | Men | Chart-Islanders | Chart-house league seat | 20 | In Adel's capital state, in the best harbour of the Adel Mountains' island. |
| 45 | Montah | Pollos | Men | Chart-Islanders | Trading league harbour | 14 | In Pollos's capital state, on the harbour. |
| 46 | Seidailos | Raerby | Men | Chart-Islanders | Seafaring league harbour | 12 | In Raerby's capital state, below the Raerby Mountains. |
| 47 | Kudaini | Nondondor | Men | Corsair Lords | Sea-king's cliff harbour | 9 | In Nondondor's capital state, on the cliff harbour that holds the isles' naval frontier. |
| 48 | Cocanoor | Goldoroth | Orcs | Volcano Clans | Seat of the Warking beneath the Fire-Mountain; victory point Fabdernor today | 55 | In Goldoroth's capital state, at the foot of the Goldoroth Volcano. |
| 49 | Notbuton | Dondor | Men | Dondor Brutes | Seat of the Dondor kings; victory point Dunnoor today | 30 | In Dondor's capital state, on the forest edge facing the straits. |
| 50 | Dontadur | Blackton | Men | Dondor Brutes | Free human coast town | 14 | In Blackton's capital state, on the coast. |
| 51 | Lesderle | Dulundur | Orcs | Iron Clans | Largest free orc hold | 18 | In Dulundur's capital state, in the largest valley. |
| 52 | Notle | Belonton | Orcs | Sea Orcs | Sea-orc harbour | 7 | In Belonton's capital state, on the borderland coast. |
| 53 | Fablundor | Troll Forest | Trolls | Troll Tribes | Troll heap-hall | 3 | In the Troll Forest's capital state, in the heart of the forest. |
| 54 | Doldes | Dark Gate | Orcs | Volcano Clans | Gate hold on the road south | 6 | In Dark Gate's capital state, at the pass. |
| 55 | Gollonlon | Fondor | Orcs | Iron Clans | Hold town at the Fonoor Forest | 6 | In Fondor's capital state, at the forest edge. |
| 56 | Dobudo | Dunbulinor | Orcs | Iron Clans | Hold town | 6 | In Dunbulinor's capital state, in the hills. |
| 57 | Nafeher | Volgan | Living in Volgan's and Zol's realms | Grave Hosts of Volgan | Seat of Volgan; a great city at most [E working seat]; victory point Neleelon today | 60 | In Volgan's capital state, on the inland plateau behind the storms. |
| 58 | Miherta | Mirolon | Men | Wardens of Mirolon | Warden-town on the lake | 50 | In Mirolon's capital state, on the Lake of Mirolon. |
| 59 | Gelroze | Nezer | Demons | Netherborn | Hall of Queen Nazara | 22 | In Nezer's capital state, in the Nezerun hills. |
| 60 | Miherze | Demon | Demons | Netherborn | Hall of Hazarel the Horned | 20 | In Demon's capital state, in the Nether foothills. |
| 61 | Unzeky | Dolon | Demons | Netherborn | Salt-coast pact-hall | 12 | In Dolon's capital state, on the Dead Sea. |
| 62 | Larorun | Nan | Men | Ember Lands Freeholders | Hill warlord's fort | 10 | In Nan's capital state, in the Nan Mountains. |
| 63 | Memate | Magical Forest | Elves | Council Elves of the Magical Forest | Seat of the First Speaker; tree-city | 25 | In the Magical Forest's capital state, inside the Living Forest. |
| 64 | Ennaton | Nolorim | Elves | Pass-Warden Elves | Pass-warden hold | 6 | In Nolorim's capital state, on the high pass. |
| 65 | Verozo | Herrodon | Elves | Hill-Kingdom Elves | Hill-kingdom hall | 14 | In Herrodon's capital state, on the Herrodon Mountains' lower slope. |
| 66 | Enliras | Andos Enda | Elves | Lake Elves | Lake-realm water garden | 12 | In Andos Enda's capital state, on its main lake. |
| 67 | Lenlakron | Worshipdom | Men | Zilin Pilgrim-Folk | Pilgrim town of the Zilin Hills [secret hub] | 9 | In the Worshipdom's capital state, in the central of the three Zilin valleys. |
| 68 | Lenkei | The End | Elves | Rift-Coast Elves | Rift-coast lantern city | 15 | In The End's capital state, on the rift sea shore. |
| 69 | Hidirim | Lccimio | Elves | Rift-Coast Elves | Rift-coast realm seat | 14 | In Lccimio's capital state, on the rift sea shore. |
| 70 | Dragon Mountain Roost | Herrodon | Elves | Hill-Kingdom Elves | Roost-hold at Dragon Mountain [E feature] | 2 | In the Dragon Mountain state, held by the nearest elven realm. |
| 71 | Furvior | Noris | Men | Noris Camel Warriors | Seat of the camel kings; city of the Seven Wells | 210 | In Noris's capital state, on a hill of wells at the junction of the Salt Road and the Sand Road. |
| 72 | Postondoroth | Stabilo | Men | Caravan Princes | Seat of the caravan princes; the Hall of Scales | 240 | In Stabilo's capital state (the capital moves here [map S5]), at the Gold Road's great harbour-market. |
| 73 | Porrenva | Alerhia | Men | River-Kings of the East | Stair-city of the river kings | 160 | In Alerhia's capital state, on the river above the flood-line. |
| 74 | Erdozan | Miaed | Men | River-Kings of the East | Desert-pass capital | 120 | In Miaed's capital state, at the great pass. |
| 75 | Atonto | Erco | Men | River-Kings of the East | River kingdom capital | 95 | In Erco's capital state, on its river. |
| 76 | Vobibiz | Plutondo | Men | River-Kings of the East | Southern river capital | 110 | In Plutondo's capital state, on its river. |
| 77 | Ohitus | Ostoroth | Men | Lake Road Cities | Lake Road capital | 70 | In Ostoroth's capital state, on the Lake Road. |
| 78 | Gonnois | Mora | Men | Lake Road Cities | Lake-city council town | 60 | In Mora's capital state, on the Hot Lake. |
| 79 | Reerenta | Naamis | Men | Noris Camel Warriors | Ally of Noris | 45 | In Naamis's capital state, on the desert's northern edge. |
| 80 | Pordoce | Rhachia | Men | Red Lands Tribunes | Kiln-city of the Red Lands | 35 | In Rhachia's capital state, on the red clay. |
| 81 | Cereosa | Mostok | Men | Caravan Princes | Central trade city | 40 | In Mostok's capital state, at the central road junction. |
| 82 | Furtonlin | Delbiz Grasslands | Men | River-Kings of the East | Grassland kingdom capital | 28 | In Delbiz Grasslands' capital state, on the rift coast. |
| 83 | Kerdoco | Obmi | Men | Caravan Princes | Jungle-edge city | 30 | In Obmi's capital state, at the jungle edge. |
| 84 | Pehami | Woqood | Men | Noris Camel Warriors | North-coast desert capital | 25 | In Woqood's capital state, on the Kusmeel coast. |
| 85 | Delgidor | Arcon | Men | Caravan Princes | Southern city on the Gold Road | 24 | In Arcon's capital state, on the Gold Road. |
| 86 | Liohado | Lorvens | Men | Lake Road Cities | Northern coast city | 18 | In Lorvens's capital state, on the coast. |
| 87 | Torsain | Howan | Men | Southern Islanders | Island harbour | 8 | In Howan's capital state, in the lee of the reef. |
| 88 | Yumhuy | Nara | Men | Southern Islanders | Island harbour | 7 | In Nara's capital state, behind the reef. |
| 89 | Jinsain | Enhis Is Rond | Men | Southern Islanders | Harbour near the tide-shrine [P] | 5 | In Enhis Is Rond's capital state, near the southern shore where the shrine lies. |
| 90 | Eldoga | The Lands of Light | Sunhot elves | Sunhot Elves of the Light | Seat of the Radiant Speaker | 55 | In the Lands of Light's capital state, in the largest valley. |
| 91 | Sodoli | Gala Elves | Elves | Gala Elves | Court of High Lord Lerion; the Mirror's courtyard [P] | 12 | In the Gala Elves' capital state, in the old courtyard garden above the harbour. |
| 92 | Googavis | Elvana | Sunhot elves | Western Sanctuary Sunhot | Sanctuary town | 9 | In Elvana's capital state, in its sanctuary vale. |
| 93 | Repgin | Igara | Sunhot elves | Western Sanctuary Sunhot | Sanctuary town | 8 | In Igara's capital state, in its sanctuary vale. |
| 94 | Ileslia | Hengyang | Sunhot elves | Isle Sunhot | Isle sanctuary harbour | 12 | In Hengyang's capital state, on the island's main harbour. |
| 95 | Ilonlen | Poyang | Sunhot elves | Isle Sunhot | Isle realm harbour | 14 | In Poyang's capital state, on its main island. |
| 96 | Sudoni | Yeni Alang | Sunhot elves | Western Sanctuary Sunhot | Pilgrimage town | 6 | In Yeni Alang's capital state, on the shore. |
| 97 | Menmic | Flame | Sunhot elves | Western Sanctuary Sunhot | Pilgrimage town | 5 | In Flame's capital state, below the Great Volcano [E label]. |
| 98 | Wefolen | Tor Luni | Sunhot elves | Western Sanctuary Sunhot | Pilgrimage town on the Sea of Gods | 7 | In Tor Luni's capital state, on the shore of the Sea of Gods [E label]. |
| 99 | Furviatlon | Zol | Living in Volgan's and Zol's realms | Kusger | Harbour and muster point of Zol's realm (the seat is Šodolôrō, K114); at most a town; who governs it is open [O] | 12 | In Zol's capital state, inland on the black plain. |
| 100 | Sodoloro | Zol | Living in Volgan's and Zol's realms | Kusger | A named place in the Dead Lands [E]; written Sodolôrō in documents; the game font cannot draw ō | 1 | On the Šodolôrō label in the Dead Lands [E]. |

## 9. Acceptance

1. **Build:** `demography.json` parses; the 305 countries sum to 86.64 M (60 to 120 million) and each region sums to its target within 1%.
2. **Build:** population-versus-geography check: no state has more than 1.5 million people; no state of black waste, ice or open desert has more than 30,000 people unless it holds a listed settlement; every river-side or lake-side state has at least 1.4 times the density of its inland neighbours of the same terrain.
3. **Build:** Aenor ranks first in people and workshops and among the top three in manpower; Zol has under 150 thousand people and no workshops; Parim is the only megalopolis and the largest city; no city exceeds 400 thousand.
4. **Build:** every settlement of section 8 names a country in the roster and a placement rule that resolves to one state; none uses a pixel coordinate.
5. **Build:** culture coverage check: every country has exactly one dominant culture and every culture is used by at least one country, except the goblin warrens (a minor people).
6. **Linux run (start as Aenor):** the world population shown in the statistics matches the sum of state manpower divided by the manpower share, within 5%.

## 10. Open questions

All proceed on their proposals.

1. Is a world of about 87 million right, or should it be nearer 60 or 120? **Superseded by K116 (section 11):** about 646.3 million, four-fifths of them in the East Lands, after the owner's reviews of the first table; awaiting the owner's review of the revised table.
2. Should Parim be the only city above 300 thousand? **Proposal in use:** yes; Postondoroth (240 k) and Furvior (210 k) are the next.
3. Where do the dwarves live, and should they hold any settlement? **Proposal in use:** nowhere; no settlement is dwarven.
4. Should Zol's Mistake keep Furviatlon as a town of 12 thousand? **Superseded by K116 (section 11):** Furviatlon holds about 5,000 and the Mistake 20,000 in all; who lives there stays open.

## 11. The population of K116 (9 November 2026)

**Decision:** owner decision K116 ([INTEGRATION_DECISIONS.md](../INTEGRATION_DECISIONS.md)): the further north, the fewer people, above all where men live; Zol's northern landmass and the black islands are almost empty and some of their states hold no one; population follows geography and lore, so river plains and fertile lowlands are dense and the East's great realms may be very large. The owner reviewed the first table the same day: "bigger east, and also south, ember lands should have much more. And the south islands should be like populated indonesia." and then "west lands southern realms should also have more people." The East's largest realms are therefore at 50 to 100 million, the South Lands and the Ember Lands several times larger, the Islands of the South the densest land outside the East, and the southern West Lands three times their first share. **Status:** proposed, awaiting the owner's review of the revised table. It supersedes the totals of sections 1 and 5 and the regional dossiers' revised figures where they differ.

**Data and scripts:** [population_targets.json](../../../tools/content/data/world/population_targets.json) holds the design (region totals, densities, people factors, climate and lore overrides, the dossiers' figures), the realm totals of all 295 realms and the spreading rule. [population.mjs](../../../tools/content/lib/population.mjs) is the rule. `node tools/content/population_targets.mjs --write` writes the realm totals and the roster's `population` fields from the design and the written map; `node tools/content/population_targets.mjs --states <modRoot> --call <file>` writes the map session's `update_states` operation for the states of a written map. The test is `tools/content/population_targets.test.mjs`. The figures below are on the M12 map.

### What a state's manpower is

A state's manpower in history/states is its living people, as in vanilla, where the conscription laws turn it into recruitable manpower. At the default 1.5% law Aenor (13.9 million) can raise about 208,000 men, and Ostoroth (98 million) about 1.5 million. The dead of Volgan and Umbravel are raised by their mechanics and are not counted.

### The steps

1. **Region totals** are design (table below), set from the land, the dossiers, K116 and the owner's review.
2. **Realm totals** share each region. A realm fixed by lore keeps its number (Hirolon 158,000, Kilinti 75,000, Puvulan's living 1.5 million, the Nether 36,000, the demon lordships of Khorvrath and Dolon 37,000 each and Nezer 74,000, Nivaros 3,000, the Troll Forest 600, Aenor Forest 1,500, Umbravel 20,000) or its share (Aenor 42% of the Middle Lands). Three realms with named armies (forces_templates.json) keep a people their host needs: Melkgard 200,000, the Magical Forest 180,000 and Gala 135,000. The others share the rest by weight. A realm's weight is the capacity of its land (step 3) and, for the first 155 realms, the geometric blend of that capacity with the dossier's figure (dossier^0.55 × capacity^0.45, both in the region's units, converted by the median ratio among the region's realms of men). So every realm follows the written map's land and latitude, and the dossiers' reading of each realm is kept in part. No realm with land holds fewer than 1,000 people or 200 per state.
3. **Capacity** measures each state's land; it gives the rural part of a realm's people (step 4). A province's capacity is its area × the terrain density (plains 1, urban 2, hills 0.5, forest 0.22, marsh 0.15, mountains 0.08, desert 0.015) × the river factor (2 on a plain, 14 in a desert, where a river is a green valley in the sand, 1.6 elsewhere) × 1.6 on a lake shore or 1.25 on a sea coast × the latitude factor × (1 − 0.9 × its share of permanent snow) × the people's factor × the realm's climate (the Woqood snow coast 0.08, the Vindael arm 0.5, the Naamis coast 0.6). The latitude factor is 0 at map row 150 and 1 from row 1,300 (the Middle Lands' north shore), on a power curve of 1.6, never under 0.01: the North Lands (row 870) get 0.47, the Cold Lands (row 440) 0.11, the Dead Lands (row 250) 0.03.
   - Highland peoples (dwarves, gnomes, goblins, orcs, trolls, yeti, the giants of stone and frost) count mountains at 0.3 and hills at 0.6; woodland peoples (elves, ents, the Baelim, mycids and the grove folk) count forest at 0.7.
   - People factors, relative to men: orcs 0.9, goblins 1, dwarves 0.45, gnomes 0.35, small folk 0.7, trolls 0.15, demons with the thralls of their houses 0.15, sun elves 0.12, elves 0.08, yeti 0.06, giants 0.03, ents 0.02. The peoples of the roster additions take their kind's people per state (data/additions_content.json) over men's 120,000.
   - Every state outside the Dead Lands holds at least 200 people. In the Dead Lands Furviatlon holds 5,000 first, and a state whose share would be under 150 holds 0: 95 states on the M12 map. Vanilla never writes a state under 10, so the 0 is tested in game before it ships; if the engine refuses it, those states take 10.

4. **Settlement inside a realm** (owner, 9 November 2026: "i hope you didn't distribute populations randomly within a realm. Meaning that in aenor there are clearly states with more people and states with less"). Capacity alone made the land the only signal, so a large rural state could outweigh the capital. Each realm is therefore spread as a settled country (`spreading.settlement`):
   - Every state outside the Dead Lands holds at least 200 people first.
   - Of the rest, a **rural part** follows the states' capacity (step 3) and a **town part** follows the cities the written map marks with victory points. A victory point of 4 or less is a market town and stays with the land; the points above 4 (5, 8, 10 and the capital's 25) weigh one for one. So the capital carries 21, a city of 8 carries 4. The lore's named cities enter through the victory points the map places at the drawn sites; no state is given a hand-typed number.
   - The town part is the region's share of people in great towns and cities: the South Lands 25% (the desert leaves its people nowhere but the river towns), the Middle Lands 18%, the East and Triton's Islands 15%, the West 12%, the North, the Ember Lands and the Islands of the South 10%, the Lands of the Sun 8%, the Cold and Dark Lands 6%, the Magical Lands 5%.
   - A realm may keep a town share of its own (`spreading.settlement.urbanShareRealm`): Kingson and Mirolon, which answer 133 moved to the Magical Lands, keep the 18% and 10% of the lands they left, since the Magical Lands' 5% is for the elven groves.
   - The capital then holds at least 1.3 times the realm's next most populous state, the other states giving up people in proportion. Fertile lowland, coast and river land still hold more than hills, and mountain, waste, ice and desert states stay thin, because the rural part is the capacity of step 3.
   - On the M12 map: Aenor's Parim holds 2.15 million, Dolepar (a city of 8) 1.12 million, Borepar (8) 0.67 million, the median state 235,000 and the least 2,850. Ostoroth's capital Ohitus holds 16.1 million against 8.2 million in the next state. Corogon's capital holds 0.87 million against 0.44 million.
5. **Categories follow the people within the realm** (`spreading.categories`; the lead, 9 November 2026). The map tool set the state categories from its own population model, which K116 replaced, so a state of a million could be rural and a state of 8,000 a town (Dolepar, 1.1 million, was rural). Within each realm the realm's own categories go to its states by rank of people: the most populous state takes the highest, and every realm keeps exactly its count of each category, so its building slots and its economy do not change. Whether the populous East should hold more slots overall is an economy question outside this rule.
   - A state that falls a category can hold more slot buildings (industrial complexes, arms factories, dockyards and the other buildings that share slots) than its new category allows. It gives up the excess, and each building goes to a state of the same realm with a free slot: first the states that rose a category, then the most populous; a dockyard only to a state with a sea coast. Every realm keeps its building totals. On the M12 map 888 states change category; 248 of them would hold too many slot buildings, and 389 buildings move (341 industrial complexes, 38 arms factories, 10 dockyards), all inside their realms, none left without a slot.
   - The slots are the base game's (`local_building_slots` of common/state_category; the mod does not override them); state modifiers that add slots are not counted.
   - The map lane writes the categories and the moved buildings (`stateBuildings`) in a second write, after the manpower: `node tools/content/population_targets.mjs --states <modRoot> --categories --call <file>`.

### Regions (M12 map)

| Region | Living | Share | States | People per pixel | Dossiers | M12 tool |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| East Lands | 515.00 M | 79.7% | 517 | 336 | 19.80 M | 66.4 M |
| Middle Lands | 33.00 M | 5.1% | 426 | 80 | 21.89 M | 23.0 M |
| Islands of the South | 30.00 M | 4.6% | 171 | 1,056 | 1.00 M | 2.1 M |
| South Lands | 24.00 M | 3.7% | 58 | 61 | 0.67 M | 17.5 M |
| West Lands | 21.76 M | 3.4% | 217 | 71 | 8.11 M | 23.7 M |
| Ember Lands | 10.00 M | 1.5% | 103 | 127 | 1.95 M | 4.6 M |
| North Lands | 3.00 M | 0.5% | 105 | 23 | 3.91 M | 9.0 M |
| Dark Lands | 3.00 M | 0.5% | 80 | 37 | 1.62 M | 5.2 M |
| Lands of the Sun | 2.20 M | 0.3% | 119 | 40 | 1.96 M | 3.4 M |
| Cold Lands | 2.00 M | 0.3% | 286 | 1.5 | 2.51 M | 118.7 M |
| Triton's Islands | 1.40 M | 0.2% | 119 | 28 | 1.20 M | 3.7 M |
| Magical Lands | 0.90 M | 0.1% | 193 | 2.6 | 0.67 M | 22.3 M |
| The Dead Lands (Umbravel) | 0.02 M | 0.0% | 119 | 0.03 | 0.02 M | 17.1 M |
| **World** | **646.28 M** | | 2,513 | | 65.31 M | 316.7 M |

On the M12 map the people per pixel of land rise from the north edge southward: rows 0 to 400 hold 0.4, rows 400 to 700 hold 2.0, rows 700 to 1,000 hold 17, rows 1,000 to 1,300 hold 79, rows 1,300 to 1,700 hold 208. The map tool's own model had put 66.7 million people in the first band and 47.0 million in the second.

### The largest realms

| # | Realm | Region | Living | Dossier |
| ---: | --- | --- | ---: | ---: |
| 1 | Ostoroth | East Lands | 98.34 M | 1.92 M |
| 2 | Stabilo | East Lands | 84.43 M | 2.89 M |
| 3 | Delbiz | East Lands | 50.46 M | 2.12 M |
| 4 | Noris | East Lands | 44.37 M | 1.77 M |
| 5 | Alerhia | East Lands | 39.99 M | 2.40 M |
| 6 | Plutondo | East Lands | 32.06 M | 1.25 M |
| 7 | Naamis | East Lands | 17.95 M | 0.74 M |
| 8 | Erco | East Lands | 17.08 M | 1.25 M |
| 9 | Mora | East Lands | 15.61 M | 0.84 M |
| 10 | Liotus | East Lands | 15.11 M | none |
| 11 | Azano | East Lands | 14.22 M | 0.76 M |
| 12 | Aenor | Middle Lands | 13.86 M | 11.90 M |
| 13 | Obmi | East Lands | 11.82 M | 0.48 M |
| 14 | Miaed | South Lands | 11.19 M | 0.48 M |
| 15 | Wahatud | South Lands | 9.03 M | 0.19 M |

### Departures from the dossiers, and why

- **The East Lands, 19.8 to 515 million.** The owner asked for the East's largest realms at 50 to 100 million, the scale of the greatest empires. The East holds 28% of the land, the Hot Lake, the river valleys of the rift and the oasis strings, and its three great crowns (Ostoroth on the lake-road plain, Stabilo, Delbiz) hold 233 million between them. At 336 people per pixel it is four times as dense as the Middle Lands. Liotus, 35 states of mountain, holds 15 million but only about 100 per pixel; the Woqood snow coast holds 7.3 million over 36 states, a fifth of the East's density.
- **The Islands of the South, 1.0 to 30 million.** The owner asked for islands "like populated indonesia": warm volcanic islands with two rice harvests and rich fishing, terraced to the ridges, at about 1,000 people per pixel, by far the densest land outside the East. Enhis Is Rond holds 6.4 million, Howan 4.8 million, Verde 4.0 million.
- **The South Lands, 0.67 to 24 million.** The written map draws long rivers across the desert. A river in the desert carries fourteen times the dune sea, so Miaed (11.2 million) and Wahatud (9.0 million) are river kingdoms of the sand, and the open desert stays almost empty. Miaed stays under Aenor.
- **The Ember Lands, 1.9 to 10 million.** Weathered ash is the richest soil of the south: Mirolon's lake country (2.9 million) and Olen's fields (2.7 million) are thickly farmed, and Volgan keeps 1.5 million living thralls, orc broods and labourers for his hosts of orcs, goblins, trolls and ogres (K112).
- **The West Lands, 8.2 to 21.8 million.** The owner asked for more people in the West's southern realms: the warm, wet peninsulas of Corogon, Varnondor and Kradlon, the river country of Buldor and Dobbum and the guild ports of the Blue Sea and the Kradlon Ocean, with two harvests on the coast, olives and vines on the southern slopes and fishing in every bay. A West realm whose land lies on average at or south of map row 1,300 weighs three times more (`design.regions.west_lands.south`), and the realms north of it keep their numbers, so the West stays thin toward the Cold Lands neck: Corogon 4.0 million, Varnondor 3.0 million, Buldor 1.8 million, Kradlon 1.5 million, Wennarith 1.5 million; Gunwyn in the north 3.4 million.
- **The Middle Lands, 21.65 to 33 million; Aenor 11.9 to 13.9 million.** The Middle Lands keep the West's densest land and Aenor two-fifths of them: the largest realm outside the East and the largest of the Middle Lands. The lake city-states hold less than their dossier figures (Freshon 0.84 million, Pazoma 0.97 million, Safeton 0.54 million), because their land on the map is small and partly marsh and mountain.
- **The Cold Lands, 2.5 (the dossier's proposal) to 2.0 million; the North Lands, 3.9 to 3.0 million.** K116: the further north, the fewer. Coldor holds about 482,000; the yeti, ice trolls and the giants of the frost are counted in hundreds or a few thousands.
- **Melkgard, 0.30 to 0.20 million.** Its land in the far north would feed far fewer, but Coldor's rival keeps its forts manned and a named host of 10 divisions (55,700 men); with fewer people that host would be most of its people. The owner may prefer a smaller host instead.
- **The Dark Lands, 1.6 to 3.0 million.** Orcs and goblins are many where they live, and they live in the mountains men leave empty.
- **Elves stay few.** The Lands of the Sun hold 2.2 million, but its seven Sunhot realms only about 0.78 million together, and the Magical Forest 180,000.

### Fit with the game

The start armies come from forces.mjs, which caps a realm's divisions at its people × the people's share ÷ 5,000 and at 18 to 24 divisions by its states (section 5), so the larger peoples of the East, the south and the islands do not enlarge the start armies; a realm that loses people loses divisions with it. The named armies keep their numbers, so the realms that carry one were checked: start-army manpower over people stays at or under its level before K116 (Coldor 20%, the Magical Forest 28%, Melkgard 28%, Goldoroth 30%; Puvulan's host is the dead). The great eastern realms' pools are large: at the default 1.5% law Ostoroth can raise 1.5 million and Stabilo 1.3 million, at the 25% law 25 and 21 million, so their armies in war are bounded by equipment and industry, not men, as China's are in vanilla. Of 2,513 owned states on the M12 map the largest holds about 19 million people (an Alerhia river state) and the median about 21,000.

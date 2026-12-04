# K215: strange peoples are rare (table for the owner, 19 November 2026)

Status: a table of proposals, text only. No data and no picture is changed; the owner decides from it. Decision: K215 in `docs/specs/INTEGRATION_DECISIONS.md` (with K213 and K154). Contact sheet of the fish and sea peoples' realms: `docs/plans/k215_rare_peoples/fish_and_sea_realms.png` (ruler and two pool pictures of each realm; red is what it is now, green the proposal).
**Disposition (23 November 2026):** superseded by the world bible: one small, remote realm per strange people, catalogued in `docs/world/FRAME.md` section 5 and placed in the chapters under `docs/world/regions/` (owner answer 11 with K213 and K215).

How to read it:

- Sources: `tools/content/data/world/roster.json` (people, land), `state_assignment.json` (states, as last written; the map lane is reworking coasts and borders under K212, so state counts are a snapshot), `population_targets.json` (people), `portrait_pools.json` (pool sizes). Portraits come from `portrait_additions.json`.
- None of these peoples is an owner's card or established in the vault: the vault lists the K94 peoples as *proposed*, and K90 and K91 record that the owner accepted the kinds in general ("tons of smaller realms", all sixteen and all twelve kinds) before K213 and K215 limited them. The one exception is Roka's folk (the Abyss), an owner's card, which stays.
- "Becomes" always means an ordinary people of the realm's own region (men, or the elves, sun elves or dwarves that the neighbours are), taken from the culture of the nearest established realm. Every such culture already has a portrait pool of 6 to 19 pictures.
- What a change costs, for each changed realm: `people` (and the kind) in the roster, culture and language, realm and place names in the region's style, the characters' bios (the seven court characters keep their ids and become men; the portrait pictures are pool pictures), the focus tree (the region's shared tree instead of the creature kind's tree), the K154 banner (a new design from the region's culture and the realm's history), and the roots and sign texts.
- K92 allows the changed realms to keep the old people as a *minority or a hosted presence* (units, events, decisions) instead of losing them; that is a free option for any row.

## 1. Fish, sea and water-shaped peoples (17 realms of 4 peoples)

| Tag | Realm | Land | States | People in the roster | What it is now | Word on it | Proposal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VAE | Vaemur | middle lands, Dumgil isle | 3 | streimai (Streimai (tide-dwellers)) | scaled fish-folk with fin crests and gills | Vault: proposed (Peoples of the New Realms, "Tide-Dwellers"); K90 (owner accepted the sixteen kinds), K94 (lead list); no owner card | **men**, culture `isle_houses`, pool `isle_houses.men.male` (7) |
| VAT | Vatolt | cold lands, Lochvait isle | 27 | streimai (Streimai (tide-dwellers)) | scaled fish-folk with fin crests and gills | Vault: proposed (Peoples of the New Realms, "Tide-Dwellers"); K90 (owner accepted the sixteen kinds), K94 (lead list); no owner card | **men**, culture `vindael_seafarers`, pool `vindael_seafarers.men.male` (7) |
| DLO | Dlomntod | magical lands, Dlomntod isle | 2 | streimai (Streimai (tide-dwellers)) | scaled fish-folk with fin crests and gills | Vault: proposed (Peoples of the New Realms, "Tide-Dwellers"); K90 (owner accepted the sixteen kinds), K94 (lead list); no owner card | **men**, culture `quay_folk`, pool `quay_folk.men.male` (6) |
| STI | Sang Tilu | lands of the sun, Sang Tilu isle | 5 | streimai (Streimai (tide-dwellers)) | scaled fish-folk with fin crests and gills | Vault: proposed (Peoples of the New Realms, "Tide-Dwellers"); K90 (owner accepted the sixteen kinds), K94 (lead list); no owner card | **sun elves**, culture `sunhot_isles`, pool `sunhot_isles.sun_elves.male` (7) |
| TAM | Tamoyyan | islands of the south,  | 18 | streimai (Streimai (tide-dwellers)) | scaled fish-folk with fin crests and gills | Vault: proposed (Peoples of the New Realms, "Tide-Dwellers"); K90 (owner accepted the sixteen kinds), K94 (lead list); no owner card | **men**, culture `southern_islanders`, pool `southern_islanders.men.male` (15) |
| NIP | Nipalawun | islands of the south, Kamu Kolan isle | 8 | streimai (Streimai (tide-dwellers)) | scaled fish-folk with fin crests and gills | Vault: proposed (Peoples of the New Realms, "Tide-Dwellers"); K90 (owner accepted the sixteen kinds), K94 (lead list); no owner card | **men**, culture `southern_islanders`, pool `southern_islanders.men.male` (15) |
| RFW | Rifaiwe | tritons islands, Margolohu isle | 1 | streimai (Streimai (tide-dwellers)) | scaled fish-folk with fin crests and gills | Vault: proposed (Peoples of the New Realms, "Tide-Dwellers"); K90 (owner accepted the sixteen kinds), K94 (lead list); no owner card | **STAYS** (see 2) |
| ILA | Ilathel | magical lands, Lake Lozo | 3 | meqqar (Meqqar (shell-folk, K106: the Sulvaith)) | hermit-crab heads in the shipped pictures; the K106 being is living steam in a borrowed shell | Vault: proposed; K90, K94; K106 (owner replaced the crab-folk with an original being, the Sulvaith) | **STAYS** (see 2) |
| MLM | Melmeq | east lands, Hot Lake Reeds | 2 | meqqar (Meqqar (shell-folk, K106: the Sulvaith)) | hermit-crab heads in the shipped pictures; the K106 being is living steam in a borrowed shell | Vault: proposed; K90, K94; K106 (owner replaced the crab-folk with an original being, the Sulvaith) | **men**, culture `lake_road_cities`, pool `lake_road_cities.men.male` (7) |
| ILM | Ilamola | lands of the sun, Sun Lake Shallows | 3 | meqqar (Meqqar (shell-folk, K106: the Sulvaith)) | hermit-crab heads in the shipped pictures; the K106 being is living steam in a borrowed shell | Vault: proposed; K90, K94; K106 (owner replaced the crab-folk with an original being, the Sulvaith) | **sun elves**, culture `sunhot_western`, pool `sunhot_western.sun_elves.male` (6) |
| KOA | Korasuna | islands of the south, Bukonyan lagoon | 1 | meqqar (Meqqar (shell-folk, K106: the Sulvaith)) | hermit-crab heads in the shipped pictures; the K106 being is living steam in a borrowed shell | Vault: proposed; K90, K94; K106 (owner replaced the crab-folk with an original being, the Sulvaith) | **men**, culture `southern_islanders`, pool `southern_islanders.men.male` (15) |
| SEU | Sessur | north lands, Eekedor Reeds | 4 | gwyrrith (Gwyrrith (reed-serpent folk)) | snake heads on human bodies; marsh and fen folk | Vault: proposed; K90, K91, K94; K106 kept the serpent-bodied folk as a myth being; no owner card | **men**, culture `leren_sea_kings`, pool `leren_sea_kings.men.male` (11) |
| PEK | Pellkith | west lands, Kulolo Fen | 5 | gwyrrith (Gwyrrith (reed-serpent folk)) | snake heads on human bodies; marsh and fen folk | Vault: proposed; K90, K91, K94; K106 kept the serpent-bodied folk as a myth being; no owner card | **men**, culture `western_guilds`, pool `western_guilds.men.male` (7) |
| MOH | Mohelin | ember lands, east edge of the Great Swamp (Hiravorn's keepers) | 3 | gwyrrith (Gwyrrith (reed-serpent folk)) | snake heads on human bodies; marsh and fen folk | Vault: proposed; K90, K91, K94; K106 kept the serpent-bodied folk as a myth being; no owner card | **men**, culture `ember_freeholds`, pool `ember_freeholds.men.male` (7) |
| ZIL | Zilmora | magical lands, Zilin Fens | 5 | gwyrrith (Gwyrrith (reed-serpent folk)) | snake heads on human bodies; marsh and fen folk | Vault: proposed; K90, K91, K94; K106 kept the serpent-bodied folk as a myth being; no owner card | **men**, culture `zilin_pilgrims`, pool `zilin_pilgrims.men.male` (8) |
| NUW | Nuwanuwa | islands of the south, Verde Mangroves | 1 | gwyrrith (Gwyrrith (reed-serpent folk)) | snake heads on human bodies; marsh and fen folk | Vault: proposed; K90, K91, K94; K106 kept the serpent-bodied folk as a myth being; no owner card | **STAYS** (see 2) |
| FIL | Filion | magical lands, the Lost Lands under the Herrodon crest | 1 | nyelith (Nyelith (drowned-archive ghosts)) | a ghost realm of drowned water-shaped figures | K94 (the ghost realm of the Lost Lands, lead decision); vault: ghosts are souls held back from Zol, reason a mystery | **STAYS** (see 2) |

## 2. The one fish people realm, and what the others become

**Rifaiwe (RFW) stays as the only realm of fish people**: one state, 11,000 people, on Margolohu isle at the outer edge of the Tritons Islands: the smallest and most cut-off of the seven. Alternative if the owner prefers the far north: Vatolt on Lochvait isle (Cold Lands, 5,400 people), but the written map gives it 27 states, which would have to be cut to one.

The tide-dwellers' faith (the Deep Kinship), language (Tide Speech) and the deep kin below the tide halls stay with Rifaiwe alone; the other six realms lose them. The same one-realm rule is applied to the water-shaped peoples (Meqqar: Ilathel; Gwyrrith: Nuwanuwa; the ghost realm Filion is single already).

What changes with each other realm: roster `people` and `kind`, `culture` and `language`, names in the region's style, the portrait pool named in the table, the banner by K154, the focus tree (the region's shared tree), roots and sign, and the seven court characters' bios.

| Tag | Realm | Becomes | Culture | Portrait pool and size | Fits because |
| --- | --- | --- | --- | --- | --- |
| VAE | Vaemur | men | `isle_houses` | `isle_houses.men.male` (7) | Dumgil isle by Aenor Isle (Aenoro) |
| VAT | Vatolt | men | `vindael_seafarers` | `vindael_seafarers.men.male` (7) | Lochvait isle in the Cold Lands (Vindael, Poloto) |
| DLO | Dlomntod | men | `quay_folk` | `quay_folk.men.male` (6) | Dlomntod isle off the Rift (Luv-zhise, Lebsahia) |
| STI | Sang Tilu | sun elves | `sunhot_isles` | `sunhot_isles.sun_elves.male` (7) | Sang Tilu isle of the Lands of the Sun (Ihuy, Soyano) |
| TAM | Tamoyyan | men | `southern_islanders` | `southern_islanders.men.male` (15) | the islands of the South |
| NIP | Nipalawun | men | `southern_islanders` | `southern_islanders.men.male` (15) | Kamu Kolan isle in the islands of the South |
| MLM | Melmeq | men | `lake_road_cities` | `lake_road_cities.men.male` (7) | the Hot Lake reeds (Mora, Ostoroth) |
| ILM | Ilamola | sun elves | `sunhot_western` | `sunhot_western.sun_elves.male` (6) | the Sun Lake shallows (Igara) |
| KOA | Korasuna | men | `southern_islanders` | `southern_islanders.men.male` (15) | the Bukonyan lagoon in the islands of the South |
| SEU | Sessur | men | `leren_sea_kings` | `leren_sea_kings.men.male` (11) | the Eekedor Reeds (Eekedor, Lerendor) |
| PEK | Pellkith | men | `western_guilds` | `western_guilds.men.male` (7) | the Kulolo Fen (Saopon on the Kulolo mouth) |
| MOH | Mohelin | men | `ember_freeholds` | `ember_freeholds.men.male` (7) | the Great Swamp edge (Halia, Nan) |
| ZIL | Zilmora | men | `zilin_pilgrims` | `zilin_pilgrims.men.male` (8) | the Zilin Fens, vassal of Worshipdom (its own people) |

## 3. The other strange peoples: 16 peoples, 53 realms (the 69 animal-headed realms of K213, less the three peoples already in sections 1 and 2)

Per people: the one realm that may stay as the being's home (small, remote), and what each other realm becomes. Where the K106 being is not drawn yet, the home realm's pictures are redrawn in the K106 sense (K213) and the other realms leave the people altogether, so those pictures are no longer needed for them.

### Baazir (roc riders)

Now: eagle heads on human bodies. Realms: 3. Home that may stay: **Alangsol (ALN)**, lands of the sun, Sun Mountains, 2 states: Sun Mountains, 12,000 people, already a vassal of Gala: small and high.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| KHB | Khaarbaaz | east lands, Ernois Mountains | 7 | men of the Ernois Mountains (Drak, Stabilo) | `caravan_princes`, `caravan_princes.men.male` (12) |
| SEB | Selbaaz | south lands, Hardtmuth western foothills | 2 | men of the Hardtmuth foothills (Miaed) | `miaed_pass_lords`, `miaed_pass_lords.men.male` (7) |

### Venkir (cliff harpies)

Now: raptor heads on human bodies. Realms: 8. Home that may stay: **Neshil (NSH)**, magical lands, Neshil isle, 1 states: Neshil isle in the Magical Lands, 1,200 people, one state: the smallest and most cut-off of the eight.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| OTR | Otkrag | middle lands, outer Hiloff Rim cliffs | 1 | men of the outer Hiloff Rim (Kingson, Infous) | `vale_folk`, `vale_folk.men.male` (8) |
| VID | Vindklev | cold lands, Braenndor isle | 15 | men of Braenndor isle in the Cold Lands | `ice_clans`, `ice_clans.men.male` (19) |
| GLL | The Gull Kingdom | dark lands, its drawn cliffs in Belonton's isles | 1 | men of Belonton's isles in the Dark Lands (Dondor, Blackton) | `dondor_brutes`, `dondor_brutes.men.male` (11) |
| VNG | Vengaron | ember lands, Dolgarunon isle | 12 | men of Dolgarunon isle in the Ember Lands | `ember_freeholds`, `ember_freeholds.men.male` (7) |
| TRY | Tariyyan | lands of the sun, Tariyyan isle | 2 | sun elves of Tariyyan isle of the Lands of the Sun | `sunhot_isles`, `sunhot_isles.sun_elves.male` (7) |
| YAS | Yasohata | islands of the south, Yongka Sinya isle | 6 | men of Yongka Sinya isle in the islands of the South | `southern_islanders`, `southern_islanders.men.male` (15) |
| KTD | Kitodolwai | tritons islands,  | 1 | men of the Tritons Islands | `chart_islanders`, `chart_islanders.men.male` (13) |

### Chorwyn (satyrs, K106 myth being)

Now: goat faces on human bodies. Realms: 3. Home that may stay: **Verdahil (VRD)**, middle lands, Konori Heights, 2 states: Konori Heights, two states, the smallest of the three.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| TRW | Tarwe-Ligh | west lands, North Forests | 4 | men of the North Forests of the West Lands (Gunwyn) | `gunwyn_clans`, `gunwyn_clans.men.male` (11) |
| LAI | Laisura | lands of the sun, Hot Forest | 8 | men of the Hot Forest of the Lands of the Sun (Goodin) | `goodin_sunfolk`, `goodin_sunfolk.men.male` (7) |

### Esiroth (centaurs, K106 myth being)

Now: horse heads on human torsos. Realms: 3. Home that may stay: **Rhumarae (RHM)**, east lands, southern Delbiz Grasslands, 3 states: southern Delbiz Grasslands, three states (the written map gives it 682,000 people, a figure the map lane revises); the smallest of the three by land.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| NOH | Noloreh | middle lands, the Noloreh march south-east of the Hunhun Downs | 10 | men of the Noloreh march by the Hunhun Downs (Hunhun, Konori) | `steppe_rider`, `steppe_rider.men.male` (7) |
| YAI | Yailanga | lands of the sun, western Sun Grasslands | 7 | men of the western Sun Grasslands (Goodin) | `goodin_sunfolk`, `goodin_sunfolk.men.male` (7) |

### Tzurkan (minotaurs, K106 myth being)

Now: bull heads on human bodies. Realms: 3. Home that may stay: **Yaalkhoor (YLK)**, south lands, gorge-maze of the Noris Wadi, 1 states: the gorge-maze of the Noris Wadi, one state: a labyrinth is remote by nature.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| KRR | Korrazek | middle lands, Cursed Lands gullies by the South Pass | 2 | men of the Cursed Lands gullies by the South Pass | `veiled_folk`, `veiled_folk.men.male` (6) |
| MUD | Murth-Doun | west lands, Erg Mountains | 4 | men of the Erg Mountains (Werlendor on the Erg finger) | `gunwyn_clans`, `gunwyn_clans.men.male` (11) |

### Ulvkarn (wolf-cursed clans, K106 myth being)

Now: wolf muzzles on human bodies. Realms: 4. Home that may stay: **Darkhere (DAE)**, magical lands, Forests of Darkhere, 4 states: Darkhere, a drawn label of the owner (K94 keeps it as drawn), forests of the Magical Lands.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| ULV | Ulvark | cold lands, east Worlond Forest | 3 | men of the east Worlond Forest (Worlond) | `ice_clans`, `ice_clans.men.male` (19) |
| ULW | Ulw-Moruk | west lands, West Wood | 7 | men of the West Wood of the West Lands (Gunwyn) | `gunwyn_clans`, `gunwyn_clans.men.male` (11) |
| WUL | Wulgruk | dark lands, Dark Forests | 3 | men of the Dark Forests (Dondor) | `dondor_brutes`, `dondor_brutes.men.male` (11) |

### Shemaar (sphinxes, K106 myth being)

Now: lion heads on collars. Realms: 2. Home that may stay: **Dwaarqaad (DWA)**, south lands, the sealed tomb plateau, 3 states: the sealed tomb plateau, 17,000 people: a tomb realm is remote by nature.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| TUO | Tumo | south lands, Tumo | 3 | men of the south of the East Lands drawing (Wahatud, Miaed) | `wahatud_oasis_folk`, `wahatud_oasis_folk.men.male` (7) |

### Iselwen (K106: the Orveil)

Now: owl heads in the shipped pictures; the K106 being is a hood of living dark. Realms: 4. Home that may stay: **Sterr-Chalwe (STE)**, west lands, Ergo highlands, 3 states: Ergo highlands, three states, 11,000 people. Isdun holds no land at the start (K178), so it cannot be the home.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| ISD | Isdun | north lands, Eagle Forest | 0 | men of the Eagle Forest of the North Lands (held by Lerendor at the start) | `free_crowns_north`, `free_crowns_north.men.male` (11) |
| ISM | Isemkei | magical lands, the Magic Islands | 9 | elves of the Magic Islands, vassal of the Magical Forest (its own people) | `forest_council_elves`, `forest_council_elves.elves.male` (11) |
| MDH | Modhi Rodirik | middle lands, Modhi Rodirik | 16 | elves of the old wood by the Semi Sea (Dunelaeth of the Kingdom Forests) | `kingdom_forest_elves`, `kingdom_forest_elves.elves.male` (6) |

### Selaar (K106: the Ossaruun)

Now: stag heads in the shipped pictures; the K106 being is a thicket of bone. Realms: 4. Home that may stay: **Saenntarv (SAE)**, cold lands, Austklev's coast forest, 2 states: Austklev coast forest, two states, 2,200 people: the smallest. Dransel holds no land at the start (K178).

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| DRN | Dransel | north lands, east Swy Forest | 0 | men of the east Swy Forest (held by Lerendor at the start) | `free_crowns_north`, `free_crowns_north.men.male` (11) |
| MIH | Mishaleth | magical lands, the Fallen Forest's south edge | 8 | elves of the Fallen Forest south edge, vassal of the Magical Forest (Vardorn) | `ashgrove_houses`, `ashgrove_houses.elves.male` (6) |
| TTH | Tathai | tritons islands, Tath Forests on Adel | 2 | men of the Tath Forests on Adel | `chart_islanders`, `chart_islanders.men.male` (13) |

### Ushkaal (K106: the Kaathrel)

Now: spider face in the shipped pictures; the K106 being is a thread-woven figure. Realms: 1. Home that may stay: **Kaaloor (KAA)**, east lands, deep Obmi Jungle, 5 states: the only realm of the people; it stays, but 5 states and 463,000 people on the written map are far from "small" and are for the map lane to cut to the jungle core.

No other realm of this people.

### Nuurlen (moth-folk)

Now: moth faces with antennae and wings. Realms: 2. Home that may stay: **Ngiruwa (NGI)**, islands of the south, Light Forests of Yang, 27 states: Light Forests of Yang in the Islands of the South, a remote forest; the written map gives both realms 27 states, so the home must be cut to a small land whichever stays.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| NUR | Nurolena | east lands, Flaming Forests | 27 | men of the Flaming Forests (Liotus, Luthuus) | `river_kings`, `river_kings.men.male` (10) |

### Nurioth (salamander folk)

Now: salamander heads with gills. Realms: 5. Home that may stay: **Hailasang (HLS)**, lands of the sun, the Good Volcanoes, 2 states: the Good Volcanoes of the Lands of the Sun, 20,000 people, 2 states: the smallest population of the five. The five-realm chain (behaviour.json `chains.nurioth`) collapses to this one.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| NUA | Nurathis | east lands, Rhachia Fires | 1 | men of the Rhachia Fires (Rhachia) | `red_lands_tribunes`, `red_lands_tribunes.men.male` (8) |
| NUU | Nuurkhaar | east lands, Reeto Fire spur | 1 | men of the Reeto fire spur (Liotus) | `river_kings`, `river_kings.men.male` (10) |
| ASH | Ashnuur | south lands, vent valley under the Fire Mountain | 1 | men of the vent valley of the south lands (Miaed) | `miaed_pass_lords`, `miaed_pass_lords.men.male` (7) |
| RON | Rongayaso | islands of the south, Lua the waking islet | 5 | men of Lua islet in the islands of the South | `southern_islanders`, `southern_islanders.men.male` (15) |

### Suunaq (scorpion nomads)

Now: chitin faces with mandibles. Realms: 3. Home that may stay: **Atssuun (ATS)**, south lands, north margin of the dune sea, 2 states: the north margin of the dune sea, two states: a nomad people at the edge of the empty sands.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| RAK | Rakhool | east lands, Alodale Desert | 9 | men of the Alodale Desert (Noris) | `noris_riders`, `noris_riders.men.male` (11) |
| SHN | Shindor | south lands, Shindor | 7 | men of the south lands (Wahatud) | `wahatud_oasis_folk`, `wahatud_oasis_folk.men.male` (7) |

### Rundhrem (deep-moles)

Now: mole heads with star snouts. Realms: 3. Home that may stay: **Dountumm (DNT)**, cold lands, Hendair Hills, 1 states: Hendair Hills, one state, 1,200 people, already a vassal of Coldor.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| NIM | Nimdol | north lands, Mina's ore hills | 4 | dwarves of Mina's ore hills (Hrakbrund, Lomkerm, Horrost) | `north_delvers`, `north_delvers.dwarves.male` (7) |
| TUM | Tumm-Melk | west lands, Black Hills | 10 | dwarves of the Black Hills (Brundahrim, Gromkerm) | `west_delvers`, `west_delvers.dwarves.male` (7) |

### Lumwen (lantern-bug hive)

Now: insect heads with antennae. Realms: 1. Home that may stay: **Thylumi (THY)**, magical lands, Mushroom Head, 6 states: the only realm of the people (Mushroom Head, Magical Lands); stays, to be cut to a small land (6 states now).

No other realm of this people.

### Ulazek (bog witches)

Now: toad-faced crones in part; the rest are bark-ridged human crones. Realms: 4. Home that may stay: **Mosgul (MSG)**, dark lands, Dondor Fen, 2 states: Dondor Fen, two states, 8,900 people: a fen of the Dark Lands with nothing to tempt a neighbour.

| Tag | Realm | Land | States | Becomes | Culture and pool |
| --- | --- | --- | --- | --- | --- |
| ETZ | Etzurrin | middle lands, Saeton Swamp | 3 | men of the Saeton Swamp of the Middle Lands (Aenor) | `lake_aenoran`, `lake_aenoran.men.male` (15) |
| MRW | Morwelc | west lands, Papz Swamp | 5 | men of the Papz Swamp, which the roster places in Corogon | `western_guilds`, `western_guilds.men.male` (7) |
| AUO | Austoklevo | tritons islands, Austoklevo isle | 7 | men of Austoklevo isle of the Tritons Islands | `chart_islanders`, `chart_islanders.men.male` (13) |

Marked canon and cards: **the Abyss (ABY) and Roka's folk** are the owner's own card (the Rhino-Head, cards 9, 10 and 18, K103) and do not change. Nothing else in this table is an owner's card or established vault canon; the K106 beings (Orveil, Ossaruun, Sulvaith, Kaathrel) were chosen by the owner and stay as the home realms' beings.

Not in this table (for the owner's reading, K215 part 3): the other strange peoples with several realms each, which the rule also reaches: the barrow-kings (Kuthar, 5), the ice trolls (Koldrok, 4), the yeti (5), the frost giants (Tiruun, 3), the stone giants (2), the ash wraiths (2), the glass-born (3), the Kaar (2), the forge giants (3), the blood nobles (3), the necromancers' remnant (2), the grove spirits (Chalgwyn, 6), the demons (6), the goblin and orc families. They are not animal-headed or water-shaped, so they wait for his word on whether the one-home rule is meant for them too.

## 4. Count

- Realms that would change people: **50** (sections 1 and 3: 13 fish, sea and water-shaped realms plus 37 animal-headed and other realms) of the 69 realms of K213 and the ghost realm; **20 realms stay** as the homes of their peoples (4 of the water peoples, one of which is the ghost realm that was never in doubt, and 16 of the others).
- Need new portraits: **none** to be playable: every target culture has a pool of 6 to 19 pictures and the realms' characters take pool pictures. Optional: a named ruler picture for each changed realm (K129 cinematic), 50 in all.
- Need a new flag (K154: from the region's culture and the realm's own history): **all 50**.
- Need new texts (roots and sign, culture and language, place names, the seven court characters' bios, government note, behaviour code and kind removed, focus tree reassigned): **all 50**.
- Need the map lane: the home realms are cut to small lands (Kaaloor 5 states, Thylumi 6, Ngiruwa 27, Ilathel 3, Dwaarqaad 3 and others), and the land of every changed realm stays with it, now an ordinary realm of its region (K122: no land moves unless the owner says so).
- Home realms with art to redraw in the K106 sense: Ilathel (Sulvaith), Sterr-Chalwe (Orveil: one picture exists), Saenntarv (Ossaruun), Kaaloor (Kaathrel), and the myth-being homes Verdahil, Rhumarae, Yaalkhoor, Dwaarqaad and Darkhere (centaur, satyr, minotaur, sphinx and werewolf drawn with their own anatomy, K213): 9 homes with 4 to 5 pictures each.

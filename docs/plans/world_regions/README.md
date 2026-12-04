# The regions of Aoaz, redrawn by the owner's rules

**Status:** worker 6, 22 November 2026; accepted by the owner with option 1, the Hardtmuth crest (answer 133), and written into the sources (section below). No game file or map file changed.
**The owner's words** (after the world-scale sheet): "why are the regions so weirdly mapped? The lands of the sun is only the sunhot lands. islands of the south take the other islands then. The maelwen's isles are only the tornado isles. Cold lands and west lands are separated by the river. Middle lands and magical lands are separated by the wall. Ember lands is only the volgan isle and the nether. And south lands and east lands should also start like more properly."

## Accepted and written into the sources (answer 133)

The owner accepted the proposal with option 1, the Hardtmuth crest (answer 133, c090fbf9c); the lead ruled on the open points the same day. `apply_regions.mjs` writes the change, text-preserving (only the changed values move), and `crest.py` traces the crest.

**The region totals for the owner.** Each realm keeps its own reviewed population (the lead's ruling), so the region totals change to the sums of their realms; the world total is unchanged at 646.28 million.

| Region | Reviewed (K116) | Now | Change |
| --- | ---: | ---: | ---: |
| East Lands | 515.00 M | 517.03 M | +2.03 M |
| Middle Lands | 33.00 M | 31.39 M | -1.61 M |
| Islands of the South | 30.00 M | 30.97 M | +0.97 M |
| South Lands | 24.00 M | 20.86 M | -3.14 M |
| West Lands | 21.76 M | 22.04 M | +0.28 M |
| Ember Lands | 10.00 M | 2.10 M | -7.90 M |
| North Lands | 3.00 M | 3.00 M | 0 |
| Dark Lands | 3.00 M | 3.00 M | 0 |
| Lands of the Sun | 2.20 M | 1.17 M | -1.03 M |
| Cold Lands | 2.00 M | 1.73 M | -0.27 M |
| Maelwen's Isles | 1.40 M | 1.45 M | +0.05 M |
| Magical Lands | 0.90 M | 11.52 M | +10.62 M |
| Dead Lands | 20,000 | 20,000 | 0 |

**What was written:**
- `tools/content/data/world/roster.json`: `region` of the 27 realms of the first table below (option 1's column for the South and East), and `totals.populationByRegion`.
- `tools/content/data/world/population_targets.json`: each moved realm's `region`, `totals.byRegion`, `design.regions.<code>.total` restated to the sums (with a sentence of answer 133 in each changed region's note), Aenor's share of the Middle Lands rescaled from 0.5583 to 0.586916 so that it keeps its number, and `spreading.settlement.urbanShareRealm` (Kingson 18%, Mirolon 10%: they keep the town shares of the lands they left; the Magical Lands' 5% stays), read by `tools/content/lib/population.mjs`. `population_targets.mjs --write` was not run: it re-shares every region over its realms from the written map, and on today's map it would change 246 realms' reviewed totals even with the old regions.
- `tools/content/data/world/characters/<region>.json`: the 27 realms' court entries moved whole to their new region's file.
- `tools/content/data/world/history/<region>.json`: the 10 moved realms with a regional history (Worlond, Glimkit, Mirolon, Halia, Olen, Elvana, Ihuy, Soyano, Kingson, Miaed) moved whole, and their Chronicle ids in `tools/content/data/chronicle/realm_ids.json` carried to the new keys with the same numbers; `node tools/content/chronicle.mjs ids` adds none.
- `tools/content/data/sites_resolved.json` (a follow-up commit; `node tools/content/write_sites.mjs`): the region site lists (`zin_is_region_<code>`) follow the new regions. The Great Wall site took every state near the Wall on the Middle Lands side by its owner's region, so the move would have dropped 16 Wall states and with them 5 of the elven wall; answer 133 moved four realms' region, not the Wall, so the row's new `side_owned` (Kingson, Skribik, Korrazek, Modhi Rodirik) keeps the Wall's 50 states and the elven wall's 13 as they were.
- `tools/content/data/behaviour.json` `court.override`: Kingson and Mirolon, members of the Oath of Parim, keep Aenor as their patron in the Magical Lands.
- `docs/world/roster/roster_v2.json` is built from the chapters (`docs/world/roster/tools/build.py`), so the land is a judgement, `LAND` in `docs/world/roster/tools/judgements.py` (the lead's ruling A): `build.py` applies it after every join and keeps the chapter the realm is written in as `chapterLand`. 22 rows change: Worlond, Glimkit and Hozoson (West); Mirolon, Halia, Luminor, Gelon and Mirolon's six realms behind the map (Magical); Olen (South); Miaed and Dwaarqaad (East); Elvana, Hol, Soyano, Guuden, North Gala and Yala Lisi and Ossi Luni (Islands of the South). Agoron, "the second warm glen, out of Glimkit", stays in the Cold Lands until pass 13 places it. `tools/content/data/world/roster_v2_overlay.json` is regenerated from it.
- The chapters keep their text where it is; each source and destination chapter (`cold_lands`, `west_lands`, `ember_lands`, `magical_lands`, `south_lands`, `east_lands`, `lands_of_the_sun`, `islands_of_the_south`) ends with a short section naming answer 133 and the realms written in the other chapter.
- `hardtmuth_crest.json` (the newest world's heightmap, relief E4 with the rebuild pilot's coasts: the line of the rebuilt map; `crest.py` traces it) and `hardtmuth_crest_today.json` (the mod's old heightmap, kept as written on 22 November 2026 and no longer rewritten, since pass 13 options judged the old map's states against it): the exact crest, a point every 15 px from the rift coast to the south edge. The realm choice is the owner's as he saw it (Alerhia East, Hardfich and Luthuus South, Miaed East); on the exact crest Alerhia's western land (46,091 of 58,581 px today), part of Luthuus and Ashnuur's lie across it, and pass 13 draws those borders on the crest.

**Heraldry.** `heraldry.json` keeps its designs: only the `region` field of ten designs changes (Kingson, Worlond, Glimkit, Mirolon, Halia, Olen, Elvana, Ihuy, Soyano, Miaed), and no charge or the camel rule's outcome changes (`heraldry_compare.mjs`). The new regions raise four findings of the regional checks with today's v1 flags: Mirolon's small flag is too like Herrodon's (Delta E 4.7) and Eldafaen's (5.3) in the Magical Lands, Elvana's too like Enhis Is Rond's (2.1) in the Islands of the South, and in the Middle Lands one charge class now covers 9 of its 22 flags. Flags v2 replaces these flags, so the lead had them accepted, not redesigned: `ACCEPTED_EXCEPTIONS` in `tools/content/heraldry/build_heraldry.mjs` lists the four with the reason "region change, answer 133; replaced by flags v2" and the end condition (an exception that matches no finding fails as `stale_exception`), and worker 7 designs them apart in v2. `build_heraldry.mjs --write` then wrote `heraldry.json` and the generated regions of `06_heraldry.md`; `additions_designs.mjs --write` rewrote the banner briefs of `heraldry_additions.json`, which name each realm's land.

## The pictures

| Picture | What it shows |
| --- | --- |
| [`pictures/today_vs_proposal.jpg`](pictures/today_vs_proposal.jpg) | Today's regions above the proposal, on the mod's current map; the Long Ice in blue, the Wall's crest in red, the South/East line of option 1 in black |
| [`pictures/zoom_long_ice.jpg`](pictures/zoom_long_ice.jpg) | The Cold Lands and the West Lands at the Long Ice, today and proposed, with realm names |
| [`pictures/zoom_wall_mirolon.jpg`](pictures/zoom_wall_mirolon.jpg) | The Middle and Magical Lands along the Wall, and the Mirolon peninsula |
| [`pictures/zoom_sun_and_isles.jpg`](pictures/zoom_sun_and_isles.jpg) | Maelwen's Isles, the Sun's isles and the Lands of the Sun |
| [`pictures/zoom_ember.jpg`](pictures/zoom_ember.jpg) | Vez, the Nether and their neighbours |
| [`pictures/south_east_hardtmuth.jpg`](pictures/south_east_hardtmuth.jpg), [`south_east_massif.jpg`](pictures/south_east_massif.jpg), [`south_east_south_belt.jpg`](pictures/south_east_south_belt.jpg) | The three South/East options, each below today's south-east, with its line |

The pictures colour each state by the land it lies on, so the region borders follow the river, the Wall's crest and the South/East line even where today's realm borders do not; a realm whose land lies on both sides is listed below for pass 13 (worker 4 is redrawing the realm borders), which draws its border on the line.
Thin black lines are realm borders; the thin red loops are today's Great Wall rows of `map/adjacencies.csv`; grey states are unowned; hatched strips are edge cliffs.

## Where a realm's region comes from

- **The source of truth** is `tools/content/data/world/roster.json`, `realms[].region` (13 codes; `tritons_islands` is shown as "Maelwen's Isles"), loaded by `tools/content/lib/roster.mjs`. A state has no region of its own: it takes its owner's. roster.json is written by `tools/migrations/roster_v2.mjs` (from `docs/world/roster/roster_v2.json` and `roster_v2_overlay.json`); `population_targets.mjs --write` writes its population fields.
- **Copies:** `tools/content/data/world/population_targets.json` `realms[TAG].region` (written by `population_targets.mjs --write`); `tools/content/data/world/heraldry.json` `countries[].region` (written by `heraldry/build_heraldry.mjs`); the court files `tools/content/data/world/characters/<region>.json` (hand-kept, one file per region); the chronicle's ids `tools/content/data/chronicle/realm_ids.json` (keyed `<region>/<name>`, never renumbered).
- **Parallel versions, not copies:** `docs/world/roster/roster_v2.json` `land` (the chapters' land, 17 tags differ from roster.json: `maelwens_isles` for `tritons_islands`, `umbravel` for Zol, Kingson, Skribik and Ghurgorak already `magical_lands`, Luthuus already `south_lands`); the chapters `docs/world/regions/*.md` (each chapter's realm table is its scope); the geography model `tools/content/data/geography/aoaz.json` `regions[]` (polygons in its own vocabulary: `region_dead_lands` there is Vez, and it has no Ember Lands and no Maelwen's Isles).
- **Not by region:** the economy, the `zin_region_<code>` country flags, the Afrit mechanic and the journey geography follow each realm's `scan` (its legacy drawing sheet, `roster.mjs` line 158), so a region move does not change them unless `scan` changes too.
- **What the world-scale sheet read:** each state's owner's region in `population_targets.json`, which copies roster.json.

## The rules as drawn

- **The Lands of the Sun are the Sunhot mainland** round the Sun Lake: Gala (Godrela peninsula), Goodin, the Lands of Light, God Forest, Igara, Ilamola, Yeni Alang, Alangsol, Yailanga, Laisura, Tor Luni, Hailasang and Sukro stay. The island realms (Elvana, Soyano, the Lunts, Ihuy, Tariyyan) go to the Islands of the South. On the map Elvana's land is all island (two groups north of the mainland); the chapter's "cape of Elvana" and its five sanctuaries are not drawn, so if the owner wants the cape on the mainland, Elvana would stay.
- **Maelwen's Isles are the tornado isles:** every isle of the drawing sheet headed "Tornado Islands" (the three arcs, the long middle island, the storm isles, Adel), except the cold north isle the sheet itself labels "Poolho Cold Lands", which goes to the Cold Lands with Poolho. Sang Tilu, a Sunhot realm whose isle lies inside the eastern arc, comes into Maelwen's Isles. A state of a tornado realm off the group goes to the land it lies on (Benan's islet on the West Lands coast, state 1561; Santon's islet by the Sun isles, state 2100).
- **The Long Ice divides the Cold Lands from the West Lands.** It is the river of the chapters (`cold_lands.md` lines 32 to 34: "the great river of the south"; Holdon, Horidor, Poloto and the Yeti Lands north of it, Worlond and the West south of it). The geography model has no feature of that name: its `river_fandan` is the Cold Lands' north-south river, and its neck border is the Neridor range. The Long Ice is traced on the map along its chain of lakes and the river between them, from the west coast to its mouth on the central sea.
- **The Wall divides the Middle Lands from the Magical Lands,** on relief E4's crest (`C:\zmap\relief\relief_run_E4.json`), the line the map rebuild draws and the lead accepted for Kingson. Kingson goes to the Magical Lands on the owner's word (owner_answers_20261121.md line 93: "Kingson is not part of the middle lands, it is part of the magical lands. But kingson still is in the oath"), Skribik on the chapters'. Realms the chapters place keep their side (Burrikkrit, Brekund, Skurmoroth, Kunhrim and Dunelaeth on the west; Worshipdom, the Living Forest, Nurlaeth, Zarghoroth, Rikskrit and Yavieth on the east) even where today's realm borders cross the crest; the others follow their land.
- **The Ember Lands are Vez and the Nether:** every state on Volgan's isle and on the Nether island. Khrazael's isle is the Nether island (the Nether realm holds states on it), and the islets of Nan and Noquis are joined to Vez on the map, so all three stay. The Mirolon peninsula (Mirolon, Halia, Krittik, Mohelin, with Vengaron's isle in Mirolon's gulf) lies east of the Wall's south end, under the Nolorim heights, and goes to the Magical Lands, on Kingson's precedent: the region follows the land, the Oath of Parim is kept. Olen's land lies on the southern landmass's north-west corner beside Wahatud and goes to the South Lands; its three states on Vez stay Ember Lands.
- **Ghurgorak** (East Lands today) is the only East realm on the central landmass, east of the Wall on the Mushroom Forest's coast; it goes to the Magical Lands.
- **The edge strips:** the impassable strips along the map's west and east edges are cliffs. Where a land's own realm holds its own edge (the Cold Lands on the west, the East on the east) the strip keeps its region; where a realm from across the map holds it (Ostoroth, Stabilo, Plutondo, Liotus and Esiurth of the East and Benan, Fineger and Santon of Maelwen's Isles on the west edge; Kvittumm, Vindael, Tinton and Xison of the Cold Lands on the east edge) it belongs to no land. On the world-scale sheet these strips were what painted the East's orange and Maelwen's cyan down the map's west edge. Who owns them is the map lane's question, not the regions'.

## The South and the East: three options

1. **The Hardtmuth line:** the crest of the Reeto Heights and the Hardtmuth Mountains, from the rift coast at Atssuun to the Line of Sun, the geography model's own border ("the Hardtmuth chain on the east"). The South Lands are the western desert lobe; Miaed, east of the crest in the Hardtmuth passes, goes to the East.
2. **The foot of the great massif:** the western and southern foot of the central massif (Noris, Azano, Pornivior) and the Kersian valley. The desert corridor of the Hardtmuth passes with Miaed, and the Alerhia valley, go to the South Lands with the western lobe: the desert realms of the south together.
3. **The southern belt:** option 2, then east along the great valley under the Hellfire range to the east edge; the South Lands become the whole southern edge of Aoaz, with the Hellfire and Pego mountains (Liotus, Ergos, Rhachia).

In all three, Zaahduum, Yaalkhoor and Dwaarqaad (South Lands today, desert realms deep in the Noris Desert) go to the East Lands, where their land lies.
The lines are traced by eye on the relief, at about 10 px; the option the owner picks is traced exactly before any data changes.

### Realms that change region under every option

| Realm | Tag | Today | Proposed | States | People | Why |
| --- | --- | --- | --- | ---: | ---: | --- |
| Glimkit | GLI | Cold Lands | West Lands | 11 | 55,000 | most of its land lies south of the Long Ice (36,522 of 53,617 px) |
| Ulvark | ULV | Cold Lands | West Lands | 3 | 14,000 | most of its land lies south of the Long Ice (11,039 of 11,039 px) |
| Worlond | WRL | Cold Lands | West Lands | 13 | 0.21 M | most of its land lies south of the Long Ice (63,688 of 63,688 px) |
| Ghurgorak | GHU | East Lands | Magical Lands | 7 | 3.77 M | on the central landmass east of the Wall, on the Mushroom Forest's coast; the only East Lands realm on that landmass |
| Halia | HAL | Ember Lands | Magical Lands | 7 | 1.30 M | the peninsula's salt coast, with Mirolon |
| Krittik | KRT | Ember Lands | Magical Lands | 2 | 0.60 M | the east end of the Mirolon Mountains, with Mirolon |
| Mirolon | MIR | Ember Lands | Magical Lands | 9 | 2.91 M | the peninsula lies east of the Wall's south end, under the Nolorim heights (Kingson's precedent: region by land, the Oath kept) |
| Mohelin | MOH | Ember Lands | Magical Lands | 3 | 94,000 | the east edge of the Great Swamp on the peninsula, with Mirolon |
| Olen | OLE | Ember Lands | South Lands | 30 | 2.66 M | most of its land lies on the South side of the line (22,005 of 22,005 px) |
| Vengaron | VNG | Ember Lands | Magical Lands | 12 | 0.34 M | Dolgarunon isle in Mirolon's gulf, with Mirolon |
| Elvana | ELV | Lands of the Sun | Islands of the South | 36 | 0.16 M | its land is two island groups off the north coast (the cape is not on the map) |
| Ihuy | IHU | Lands of the Sun | Islands of the South | 3 | 0.12 M | the Ihuy (Hol) islands |
| Sang Tilu | STI | Lands of the Sun | Maelwen's Isles | 5 | 61,000 | a Sunhot realm whose isle lies inside the eastern arc of the tornado isles |
| Soyano | SOY | Lands of the Sun | Islands of the South | 9 | 99,000 | the white-ship isles of the north-west |
| Tariyyan | TRY | Lands of the Sun | Islands of the South | 2 | 4,800 | Tariyyan isle |
| The Lunts | LUN | Lands of the Sun | Islands of the South | 9 | 0.59 M | Hol's Great Volcano, an isle |
| Poolho | PLH | Maelwen's Isles | Cold Lands | 8 | 7,200 | the cold north isle, drawn "Poolho Cold Lands" on the Tornado Islands sheet; the chapter gives its yeti to the Cold Lands |
| Kingson | KIN | Middle Lands | Magical Lands | 28 | 1.08 M | inside its ring east of the Wall's crest; the owner: "Kingson is not part of the middle lands, it is part of the magical lands" (still in the Oath) |
| Korrazek | KRR | Middle Lands | Magical Lands | 2 | 0.11 M | most of its land lies east of the Wall (4,323 of 4,323 px) |
| Modhi Rodirik | MDH | Middle Lands | Magical Lands | 16 | 0.26 M | most of its land lies east of the Wall (37,403 of 37,403 px) |
| Skribik | SKB | Middle Lands | Magical Lands | 3 | 0.16 M | the Wall's outer, eastern slope (magical_lands.md, middle_lands.md) |

### South and East: the realms each option moves

| Realm | Tag | Today | the Hardtmuth line | the foot of the great massif | the southern belt | States | People |
| --- | --- | --- | --- | --- | --- | ---: | ---: |
| Alerhia | ALR | East Lands | East Lands | South Lands | South Lands | 8 | 39.99 M |
| Dwaarqaad | DWA | South Lands | East Lands | East Lands | East Lands | 3 | 17,000 |
| Ergos | ERG | East Lands | East Lands | East Lands | South Lands | 1 | 0.22 M |
| Hardfich | HRD | East Lands | South Lands | South Lands | South Lands | 1 | 0.42 M |
| Liotus | LIO | East Lands | East Lands | East Lands | South Lands | 35 | 15.11 M |
| Luthuus | LUT | East Lands | South Lands | South Lands | South Lands | 4 | 5.26 M |
| Miaed | MIE | South Lands | East Lands | South Lands | South Lands | 9 | 11.19 M |
| Rhachia | RHA | East Lands | East Lands | East Lands | South Lands | 7 | 8.69 M |
| Yaalkhoor | YLK | South Lands | East Lands | East Lands | East Lands | 1 | 0.16 M |
| Zaahduum | ZAA | South Lands | East Lands | East Lands | East Lands | 3 | 97,000 |

### The demography's region totals (each realm keeps its people)

| Region | Reviewed (K116) | Option 1: the Hardtmuth line | Option 2: the foot of the great massif | Option 3: the southern belt |
| --- | ---: | ---: | ---: | ---: |
| East Lands | 515.00 M | 517.03 M | 465.84 M | 441.82 M |
| Middle Lands | 33.00 M | 31.39 M | 31.39 M | 31.39 M |
| Islands of the South | 30.00 M | 30.97 M | 30.97 M | 30.97 M |
| South Lands | 24.00 M | 20.86 M | 72.05 M | 96.07 M |
| West Lands | 21.76 M | 22.04 M | 22.04 M | 22.04 M |
| Ember Lands | 10.00 M | 2.10 M | 2.10 M | 2.10 M |
| Dark Lands | 3.00 M | 3.00 M | 3.00 M | 3.00 M |
| North Lands | 3.00 M | 3.00 M | 3.00 M | 3.00 M |
| Lands of the Sun | 2.20 M | 1.17 M | 1.17 M | 1.17 M |
| Cold Lands | 2.00 M | 1.73 M | 1.73 M | 1.73 M |
| Maelwen's Isles | 1.40 M | 1.45 M | 1.45 M | 1.45 M |
| Magical Lands | 0.90 M | 11.52 M | 11.52 M | 11.52 M |
| Dead Lands | 20,000 | 20,000 | 20,000 | 20,000 |

### Realms with land on both sides of a line (pass 13 draws their borders on it)

| Realm | Tag | Line | Region | Land on each side (px) |
| --- | --- | --- | --- | --- |
| Alerhia | ALR | Option 1: the Hardtmuth line | East Lands | East Lands 57,032, South Lands 1,549 |
| Dunelaeth | DNL | the Wall | Middle Lands | Magical Lands 5,832, Middle Lands 2,859 |
| Glimkit | GLI | the Long Ice | West Lands | Cold Lands 17,095, West Lands 36,522 |
| Horidor | HOR | the Long Ice | Cold Lands | Cold Lands 109,275, West Lands 78 |
| Hornan's Kos | HRN | the Wall | Middle Lands | Middle Lands 6,965, Magical Lands 74 |
| Kingson | KIN | the Wall | Magical Lands | Middle Lands 26,135, Magical Lands 15,241 |
| Poloto | PLT | the Long Ice | Cold Lands | West Lands 148, Cold Lands 18,438 |
| Perlona | PRL | the Wall | Middle Lands | Middle Lands 7,987, Magical Lands 3,618 |
| Vindael | VND | the Long Ice | Cold Lands | Cold Lands 105,209, West Lands 615 |
| Yavieth | YAV | the Wall | Magical Lands | Middle Lands 5,722, Magical Lands 7,761 |
| Alerhia | ALR | Option 2: the foot of the great massif | South Lands | East Lands 6,679, South Lands 51,902 |
| Azano | AZA | Option 2: the foot of the great massif | East Lands | East Lands 15,395, South Lands 9,099 |
| Delbiz | DLB | Option 2: the foot of the great massif | East Lands | East Lands 40,981, South Lands 13,933 |
| Stabilo | STA | Option 2: the foot of the great massif | East Lands | East Lands 224,333, South Lands 14,232 |
| Alerhia | ALR | Option 3: the southern belt | South Lands | East Lands 6,679, South Lands 51,902 |
| Azano | AZA | Option 3: the southern belt | East Lands | East Lands 15,395, South Lands 9,099 |
| Delbiz | DLB | Option 3: the southern belt | East Lands | East Lands 40,981, South Lands 13,933 |
| Liotus | LIO | Option 3: the southern belt | South Lands | South Lands 126,822, East Lands 8,864 |
| Plutondo | PLO | Option 3: the southern belt | East Lands | East Lands 75,934, South Lands 8,278 |
| Pornivior | PON | Option 3: the southern belt | East Lands | East Lands 22,997, South Lands 3,963 |
| Rhachia | RHA | Option 3: the southern belt | South Lands | East Lands 3,816, South Lands 12,293 |
| Stabilo | STA | Option 3: the southern belt | East Lands | East Lands 161,415, South Lands 77,150 |

### The edge strips

| Owner today | Tag | Its region | Edge | States |
| --- | --- | --- | --- | --- |
| Benan | BEN | Maelwen's Isles | west | 2350, 2369, 2395, 2396 |
| Esiurth | ESI | East Lands | west | 2373, 2375 |
| Fineger | FNG | Maelwen's Isles | west | 2367, 2368, 2374, 2376 |
| Kvittumm | KVI | Cold Lands | east | 2403, 2404, 2405, 2406, 2407, 2424, 2425, 2426, 2427 |
| Liotus | LIO | East Lands | west | 2362, 2363, 2364, 2377, 2378, 2379, 2380 |
| Ostoroth | OST | East Lands | west | 2352, 2353, 2370 |
| Plutondo | PLO | East Lands | west | 2356, 2357, 2358, 2360, 2361 |
| Santon | SNT | Maelwen's Isles | west | 2351 |
| Stabilo | STA | East Lands | west | 2354, 2355, 2392, 2393, 2394 |
| Tinton | TIN | Cold Lands | east | 2413 |
| Vindael | VND | Cold Lands | east | 2397, 2398, 2399, 2431, 2432, 2433, 2434, 2435, 2436, 2437, 2438, 2439 |
| Xison | XIS | Cold Lands | east | 2414, 2415, 2416, 2417 |

## What the moves touch

- **The demography's region totals** (the owner reviewed these per region, K116): `population_targets.json` `design.regions.<code>.total` shares each region's total over its realms. Each realm keeping its people, the totals become those of the table above: the Ember Lands fall from 10 to 2.1 million (Mirolon's peninsula and Olen leave), the Magical Lands rise from 0.9 to 11.5 million (Mirolon, Ghurgorak, Kingson), the Lands of the Sun fall from 2.2 to 1.2 million, and the South and East Lands depend on the option (South 20.9, 72.1 or 96.1 million). Either the design's region totals are restated to these sums (no realm's people change), or the reviewed region totals are kept and every realm of a changed region is re-shared (realms' people change). The first keeps every reviewed realm figure; it is the recommendation.
- **The design keys by region:**
  - `design.regions.west_lands.south` (rows 1,300 and south weigh three times): Worlond, Ulvark and Glimkit join the West Lands north of row 1,300, so they keep their weight.
  - `spreading.settlement.urbanShare`: a moved realm takes its new region's town share. Mirolon's peninsula goes from 10% to the Magical Lands' 5%, Kingson from the Middle Lands' 18% to 5%, Ghurgorak from 15% to 5%, Olen from 10% to the South's 25%, and Miaed (option 1) from 25% to the East's 15%. The Magical Lands' 5% was set for forest elves; with Mirolon and Kingson in it, it may want raising.
  - `tools/content/data/behaviour.json` `court.regionPatron`: a moved realm takes its new region's patron unless `court.override` names it. Kingson and Mirolon, both in the Oath of Parim, would take the Magical Forest instead of Aenor; they need an override to Aenor.
  - `tools/content/heraldry/build_heraldry.mjs`: the regional cap on one primary charge (`primaryPerRegion` 2) and the camel rule for the East and South Lands count by region.
  - `spreading.zeroRegions` (Zol's Dead Lands) is untouched.
- **Chapter ownership:** a realm moving region moves to the other land's chapter (`docs/world/regions/<land>.md`) and court file (`characters/<region>.json`): the Mirolon peninsula and Vengaron from `ember_lands.md` to `magical_lands.md`; Olen to `south_lands.md`; Kingson, Skribik, Korrazek and Modhi Rodirik from `middle_lands.md` to `magical_lands.md` (Kingson and Skribik are already there in roster v2); Ghurgorak from `east_lands.md`; Worlond, Ulvark and Glimkit from `cold_lands.md` to `west_lands.md`; Poolho from `maelwens_isles.md` to `cold_lands.md`; Sang Tilu from `lands_of_the_sun.md` to `maelwens_isles.md`; the Sun's island realms to `islands_of_the_south.md`; and the South/East realms of the option chosen.
- **The chronicle:** `realm_ids.json` is keyed `<region>/<name>` and never renumbers, so each moved realm's id is carried to its new key by hand, or the realm gets a new id.
- **The geography model** (`aoaz.json` `regions[]`) is not changed here; the CLAUDE.md scope keeps geography to the owner's request. Its region polygons would follow once the owner accepts.

## Open points for the owner

1. The South and the East: option 1, 2 or 3.
2. Mirolon's peninsula: the Magical Lands by the Wall (proposed, on Kingson's precedent), or the Middle Lands with the Oath.
3. Elvana: islands, so the Islands of the South (proposed), or a cape on the mainland, so the Lands of the Sun.
4. Sang Tilu: Maelwen's Isles, where its isle lies (proposed), or the Islands of the South with the other Sunhot isles.
5. The demography: restate the region totals to the realms' sums (proposed), or keep the reviewed totals and re-share.

## How it was made

`regions.py` reads the newest world's map and states (`tools/world/current_world.py`, never the mod's own map/; its arrays are cached per world fingerprint and states hash, and every picture's header names the terrain), takes each state's holder from the newest realm ownership the pointer names (`current_world.world_holders()`, the roster lane's newest candidate, named under every picture's title) and each realm's land from roster v2, and draws the maps; the world root's own state owners are still today's roster and drew the old 28-state Kingson west of the Wall (owner answer 154). `tools/migrations/roster_v2_kingson_pocket.test.mjs` pins Kingson in its pocket; `propose.py` applies the rules and writes the proposals (one per South/East option); `pictures.py` draws the pictures; `tables.py` prints this file's tables.
Run in this folder, with `SCALE_WORK` set to a scratch folder for the cached arrays (they are not kept here): `python regions.py cent`, `python propose.py`, `python pictures.py`, `python tables.py` (it prints the tables of this file). `propose.py` also reads relief E4's Wall crest from `C:\zmap\relief\relief_run_E4.json` (read-only).
The proposals are on the mod's current map; the map rebuild and pass 13 move states and realm borders, and the rules (the river, the crest, the line, the landmasses) are what carry over, not the state lists.

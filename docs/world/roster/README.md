# The joined realm table of the world bible (roster v2, final rebuild)

**Status:** a lane's working table, 22 November 2026, not canon.
It joins the fourteen chapters under `docs/world/regions/` at commit 421030d29 (the second pass and the lanes' last fixes of 22 November) into one machine-readable table, so the lead can rebuild the roster and the map from it, and it reads today's 22 unowned states from `docs/world/roster/unowned_22.md` with the lead's decisions on it.
It changes nothing in the game, the data, the map or the chapters; where the chapters disagree, the table records what each says and the findings name the disagreement without settling it.
Earlier versions: commit 8a0af156a (first pass, 46 findings), 734583177 (second pass, 17 findings) and 1c3f65403 (after the fixes); section 4 says which of those findings are closed and which stand.

Files:

- `roster_v2.json`: the table.
- `README.md`: this file, with the schema, the counts and the findings.
- `unowned_22.md`: worker 10's table of today's 22 unowned states (its own file; this table reads it).
- `tools/`: the builder and the checks.

## 1. How it is built

The builder reads the chapters directly:

- `tools/chapters.py` finds a chapter's tables by their section headings and reads them by their column names.
- `tools/judgements.py` holds what a table cannot carry, each with its chapter source: which realms are strange and of what kind, which are wild, which old realm a renamed realm continues, the headings the builder looks for, the tables that hand out single states by id, and the lead's decisions on the unowned states.
- `tools/build.py` joins the chapters with `tools/content/data/world/roster.json`, `state_assignment.json` and `unowned_22.md` and writes the JSON.
- `tools/check.py` runs the checks; `tools/names.py` holds its name lists (real myth and other fiction, the owner's retired labels, plain English words).

To rebuild after a chapter changes, run from the repository root:

```powershell
python docs/world/roster/tools/build.py
```

```powershell
$env:PYTHONIOENCODING='utf-8'; python docs/world/roster/tools/check.py
```

If a chapter renames a section the builder needs, the build stops and names the chapter and heading; update `judgements.py`.
A realm the owner renamed into its tongue (Lyralora, Corduma, Ghaumbhu and the rest) is joined to today's realm through `CONTINUES` in `judgements.py`; the owner's label it replaces is kept in the record's `region`.
Line references below are to the chapters at commit 421030d29.

## 2. Schema

Top-level keys: `realms` (486 records), `todayRoster` (today's 312 realms with what continues them and how their states are handed out), `stateIdsHandedOut` (every state id handed out by id, with its holder), `handOutRows` (every row of the count-based hand-out tables), `unownedTaken` (the unowned states taken from `unowned_22.md`), `lands`, `fieldNotes`, `sources`.

A realm on the map (`onMap: true`) has: `key`, `name`, `region` (the owner's label kept as the region's name, where the realm took a tongue name), `land`, `kind` (`ordinary realm`, `strange realm`, `wild realm`, `unowned wilderness block`), `strangeKind`, `people`, `culture`, `tongue`, `languageFamily`, `seat`, `states` (`today`, `target`), `today` (`{tag, name, region, states}` of the continued roster realm, or `new`), `before`, `standing`, `firstDayWar`, `ruler`, `house`, `populationMillions`, `reason`, `flag`, `status`, `pass`, `source` (chapter and line).
A realm behind the map (`onMap: false`) has `kind` (`releasable`, `formable`, `landless at start`, `ancient culture`, `event chain`), `whatItWas`, `releasedFrom`, `claimant`, and for Aenor's fall `crown`, `ruler`, `follows` and `flag` (its mark).

## 3. Counts

| Land | Today (on the map) | First pass | Second pass | Now | Frame target | Behind the map | Unowned states |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Middle Lands | 47 (43) | 28 | 39 | 39 | about 40 | 71 | 0 |
| West Lands | 26 (26) | 21 | 33 | 33 | about 34 | 8 | 6 |
| Maelwen's Isles | 18 (18) | 13 | 18 | 18 | about 18 | 5 | 13 |
| Cold Lands | 33 (33) | 21 | 32 | 32 | about 32 | 5 | 90 |
| North Lands | 23 (18) | 14 | 21 | 21 | about 20 | 7 | 0 |
| Dark Lands | 26 (26) | 20 | 26 | 26 | about 26 | 6 | 0 |
| Umbravel | 1 (1) | 1 | 1 | 1 | 1 | 0 | 0 |
| Magical Lands | 36 (36) | 27 | 40 | 38 | about 38 | 13 | 10 |
| Ember Lands | 17 (17) | 12 | 18 | 18 | about 18 | 10 | 5 |
| East Lands | 37 (37) | 26 | 48 | 48 | about 48 | 12 | 55 |
| South Lands | 13 (13) | 7 | 12 | 12 | about 12 | 4 | 5 |
| Islands of the South | 16 (16) | 12 | 18 | 18 | about 18 | 5 | 26 |
| Lands of the Sun | 19 (19) | 11 | 18 | 18 | about 18 | 5 | 13 |
| **All** | **312 (303)** | **213** | **324** | **322** | **about 323** | **151** | **223** |

The unowned column is each chapter's wild land, which now includes the unowned states that `unowned_22.md` keeps wild (234, 462 and 528 in the Magical Lands, 2242 and 2266, the Death Islands, in the Ember Lands, 2249 in the East).
Of the 322 on the map: 293 ordinary realms, 25 strange realms and 4 wild realms (the Bloody Forest, Naghesh, Ergos and Zirqaal; the last two are also strange kinds).
Behind the map: 131 releasables (71 of them Aenor's fall, Velmeron the 71st under Torenor), 15 formables, 2 realms landless at the start, 2 ancient cultures, 1 event chain; no realm is both on the map and still listed behind it.
Every realm on the map has a ruler, a seat and a population figure; the living add up to about **307 million**, with Aenor (46.5) the largest and Ostoroth (44) the East's largest; the Bloody Forest's beasts (about 12,000), Wardon's stone watchers (about 40) and the Cursed Square's drowned dead are counted outside the living, as their chapters say, in the record's `populationNote`.

**States.** Every one of today's 2,620 states has exactly one holder or is wild: the chapters' realm sizes and wild land add up to 2,620, no state id is handed out twice, and all 22 of today's unowned states are placed.
The check lists Olen, Woqood, Orato, Luthuus and Hardfich as "not all handed out" only because their rows are written under other names (Olen's mainland, the Hushed Cape's four states, which Umbravel counts, and the South's rows for the two realms filed under the East); the totals balance.

## 4. Earlier findings: what is closed and what stands

**Closed since the second pass (findings of commit 734583177):**

- **1, Kingson's old land handed out twice:** split at the Wall's crest; 21 states go west to the Middle Lands and 7 east to the Magical Lands (Kingson 5, Hrodost 2), by state id (`middle_lands.md` 12.4a, `magical_lands.md` 14.5); no state of Kingson's is claimed twice.
- **2, Olen's mainland handed out twice:** the Ember Lands give it up to the East (`ember_lands.md:35`); Luminor and Gelon stand on the Mirolon side. One state remains in question (finding 1 below).
- **4, today's 22 unowned states:** all 22 have a holder or are wild, through the Middle Lands' own table for the seven round Hirolon's ring (`middle_lands.md` 12.8) and `unowned_22.md` for the rest, with the lead's decisions (234, 462 and 2249 wild, 1689 to Shaarud).
- **5, hand-out tables keyed by the first pass:** the West's and Maelwen's Isles' tables now list the second pass's realms with their first-pass sources (`west_lands.md:1029`, `maelwens_isles.md:569`).
- **3, realm tables against hand-out tables:** the Cold and Dark Lands' sizes now agree with their state lists (286 and 80).
- **8, Skragdurg twice:** the Magical Lands' realm is Skurmdurg (`magical_lands.md:425`).
- **7, Ardiru:** the salamanders are now the iruen, fire spirits (`ember_lands.md:383`), no longer the removed fire-lizard kind.
- **10 and 11, myth names and retired labels:** Hel is now Enalisi (`lands_of_the_sun.md:19`), Greenland is retired (`magical_lands.md:55`), Lerenwaith no longer stands in the North's text.
- **15, population:** every strange and demon realm of the Magical and Ember Lands now has a figure; three realms still have none (finding 6).

**Closed earlier and still closed:** the count, the first pass's double claims (Troll Forest, Skribik, Dlomntod), the strange-realm minimum, the near-duplicate seats, the -pael names, Minnolomak, Kaedan, Ovelmar, Alerhic, the Kin-Oath, the sea's name, Zhagrask and the Bloody Forest's war.

**Closed by the lead's ruling of 22 November:** Mora is the owner's confirmed realm name, and Dreamland, the Sun God Land and the God Forest are his (answers 81 and 87, the "god" substring accepted in them); the checks list them once as owner-ruled and no longer flag them. Ilvaro's Wind-Wife is now a Lesser Spirit of the storm, not a hag (`cold_lands.md:205`, commit 931adcae5), so it no longer sits beside Etzurrin's hags.

**Closed by the last fixes (findings of commit 1c3f65403):** state 2026 (Olen's mainland is 27 states, the 2026 Puvulan's, `east_lands.md`, commit 38299cff5); the 15 unowned states now in their realms' and lands' sizes (commits 67dcf41ca, 38299cff5, 421030d29); the near-duplicates Lumard (now Fornlum), Mengwan (Meng's seat renamed) and Selto (now Eskaro); the three populations (commit 3ee3d2d98).

**Still standing:** first pass 33, Glernaen and Yeldenne: the vault's K139 places Glernaen "with Yeldenne" on an isle of myth, while the Cold Lands keep Castle Yeldenne in the Cold Lands and read K139's Yeldenne as Glernaen's own dwelling of the same name (`cold_lands.md:402`, `:656`); first pass 35 (powder in the data files, outside this table); and the small points of section 5.

## 5. Findings now

1. **States:** none open; see section 3.
2. **Strange realms:** every land has two or three (Umbravel none, by the frame), 27 in all counting the two wild ones, no kind twice: Etzurrin, Rhavoth, Wardon; Sterr-Chalwe, Ulw-Moruk; Iskaklevo, the Cursed Square; Vorheul, Ilvaro (a storm spirit); Neelkarun, Kravskar; Veshazel, the Hunt of Grukzel; Irukir, Aelisiel, Filion; Taloro, Ardiru (fire spirits); Rhumarae, Tholmis, Ergos; Dwaarqaad, Zirqaal; Nipalawun, Lua; Laisura, Dreamland. The Hunt of Grukzel's kind keeps its real-myth name, the Dumbgul (`dark_lands.md:178`).
3. **Names one letter apart,** all among releasables or the owner's own names: Ardan (Leimon's fall) and Ardun (Dondor's seat), Geran (Leimon's fall) and Goran (a North releasable), Bold and the Hold (both releasables); Hirolon and Mirolon, and Aenor and Aenoro, are the owner's.
4. **Names from myth, other fiction and plain English:** none flagged on the map; the owner-ruled names (Mora, Dreamland, the Sun God Land, the God Forest, the Lands of Light) are listed once and not flagged (`OWNER_RULED` in `tools/names.py`); the retired labels appear only where a chapter says they are replaced; plain-English names remain only behind the map (the Ford March, the Hold, the Shore of the Bridge, the Lake-March, the Lake Crown, the Kingdom of Light, the Green South, the Great Isle). Šodolôrō and Vothrim stand by the owner's word.
5. **Rules:** the Oath, the free realms of the Middle Lands, Kingson's place in the Oath, Corogon, the four first-day wars and Aenor's first place all hold; large niche realms remain as before (the Bloody Forest 16, Baelimor 14, Hirolon 12, Kilinti 12, Glimkit 11, Dovhrim 10, Ghaahu 10).
6. **Data for a build:** the twelve Sunhot realms name only their people, whose tongue is Sunhot; the Cursed Square's cloth is described in prose (`maelwens_isles.md` 13.2), not as a flag line; twelve tongues stand in no family (Hearth-speech, yeti speech, the spore-sign, the Stone-speech, the camp tongue, and the dead, the beasts and the dryads who have none).
7. **The owner has not judged the realms the second pass added;** his rulings cover the realm names, the Bloody Forest, Roka's card, Šodolôrō, the Sunhot names and the elves' look.

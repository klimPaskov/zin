# Building roster v2 into the game: the plan (Phase A)

**Status:** worker 4's plan for the lead, 22 November 2026; nothing in the game, the data or the map is changed by it.
**Mandate:** the owner, 21 November, answer 93: "Build it into the game now".
**Sources:** `docs/world/roster/roster_v2.json` and its README (commit a297e254b), the fourteen chapters under `docs/world/regions/`, `docs/specs/owner_answers_20261121.md` (answers 5, 26, 31, 42, 80, 81, 87 and 93 bind this build), `docs/world/FRAME.md`.
**Companion file:** `new_tags_draft.json` in this folder, the proposed tags of the 119 new realms (a draft, applied nowhere).

## 1. What the build has to turn into the game

| | On the map | Behind the map |
| --- | ---: | ---: |
| Realms continued from today, keeping their tag | 203 | 5 (Leimon LEI, Arcedor ARO, Eronola ERO, Torenor on Infous's IFO, Aenoro ORH) |
| New realms | 119 (108 ordinary, 10 strange, 1 wild) | 146 |
| Kinds behind the map | | 131 releasables (71 of them Aenor's fall), 15 formables, 2 landless at the start, 2 ancient cultures, 1 event chain |
| Unowned wilderness blocks (no tag) | 13 blocks, 223 states wild | |
| Today's realms that end | 101 tags, every one with a fate row in its chapter (checked); Dolpar, Mustnom and Hrakbrund keep their tags behind the map | |

Every one of today's 2,620 states has one holder or is wild in the table, but only 970 states are handed out by id; 1,318 are handed out by count ("Aenor 111, Wardon 1, Krokkum 2 ...") and still need a concrete state each.
The living add up to about 307 million.

## 2. How today's generator turns the roster into the game

The chain, read in the source:

1. **The roster.** `tools/content/data/world/roster.json` (312 realms, schema 1) is read only through `tools/content/lib/roster.mjs` (`loadRoster`, `countryTable`).
   A realm row carries tag, key, name, adjective, people, culture, language, faith, calendar, political form, overlord and subject type, capital (site or point), population, focus tier and tree, mechanics, heraldry; rows that came from the additions are completed by `lib/additions_content.mjs` from `data/world/additions_content.json` (kind, behaviour code, start setup, army).
   The loader throws on a duplicate tag or name and on an unknown overlord; peoples the game has no kit for borrow one through `GAME_PEOPLE`.
2. **The states.** Ownership is not written by the content builder.
   The map tool writes `owner` and cores into `history/states` (create_world, later map_rewrite ownership calls on a scratch root, the K178 moves being the last precedent), and `tools/migrations/roster_state_assignment.mjs --apply` reads the written map back into `data/world/state_assignment.json` ("regenerate, never by hand").
   State ids renumber whenever the map is written.
3. **The country package.** `modules/countries.mjs` `buildCountryPackage` writes `common/country_tags/01_zin_realms.txt`, each realm's country file and colour, its history (capital, laws, research slots, stability, war support, start technologies from `docs/design/technology/start_packages.json` keyed by realm name, ship variants, the court recruited, politics, subjects through `set_autonomy`, its leagues) and the realm names.
   It throws when a realm has no capital state or no start package.
   `common/country_tags/zz_zin_dynamic_countries.txt` holds the dynamic pool D01 to D75.
4. **Stance and court.** `data/world/characters/<land>.json` gives each realm its stance (and so its ruling ideology) and its ruler and court; `modules/characters.mjs` recruits them; portraits come from the portrait lanes.
5. **Cultures and tongues.** `data/world/cultures.json` (124 cultures and the faiths) and `languages.json` (50 languages), with `cultures_game.json` numbering them for script; `modules/cultures.mjs`.
6. **Flags and map colours.** The heraldry data (`heraldry_v2.json` and the flag lane's generators under `tools/content/heraldry/`) and the generated pictures; `lib/map_colours.mjs` takes each realm's map colour from its banner, so a realm with no banner stops the build (the K128 build of 13 November failed on exactly this).
7. **Focus trees.** `docs/design/focus/*.json` (112 trees, 25 of them `shared_*`, one shared tree per land plus kind trees); `lib/focus_model.mjs` `treeRealms` binds a tree to realms by its `countries` names, by a row's `focusTree`, and by kind.
8. **Diplomacy and wars.** `data/diplomacy.json` and `diplomacy_subjects.json` (leagues, autonomy states; checked against the roster by name), `data/first_wars.json` (the four wars by realm name; `modules/first_wars.mjs` throws on an unknown name).
9. **Aenor's fall.** `data/world/aenor_fall_realms.json` (the map lane's 59 numbered breakaways with their states and rings, "the peoples lane names and tags them"), `lib/mech_aenor_fall.mjs`; the start members LEI, ARO, IFO, ERO are landless at the start (`landless_at_start.json`).
10. **Everything else that names realms.** Forces (`history/units/<TAG>_world.txt` per realm), the names generator, population targets, holdings, sites, news reach, institutions, the regional mechanics, events and the focus trees.
    A scan of `tools/content/modules`, `lib`, `data` and `docs/design/focus` finds the 104 ending realms named in 1,691 file hits across 840 files (flag cells, forces geography, the written map record, `mech_aenor.json`, `diplomacy.json`, `first_wars.json` for Dountumm, kind trees, events).

The precedent for adding realms end to end is `tools/migrations/k128_new_realms.mjs` (19 realms, 13 November): a deterministic, text-preserving migration (`json_edit.mjs`, a dry run and `--apply`) that writes the language, the people and cultures, and the roster rows, after which the map lane writes the states with the new tags.
This build follows it.

## 3. The tag plan

**Continued realms keep their tag** (203 on the map and the five behind it), also where the chapter renamed them into their tongue (Ghaumbhu keeps YEI, Doldes DRK, Mukogh DAK, Naghesh WIL, Austklev AUT): a tag stands in the map, the flags, the histories and saves, and `checkTags` already lets a renamed realm keep a tag through a former label.

**New realms take new tags** from `lib/tags.mjs`, by target size, refusing vanilla tags and script words, every one of today's 312 tags (the 104 retired tags are not reused, so no stale flag, portrait or save can attach to a new realm), and the 1,961 tags of the 26 installed Workshop mods and the sibling local mods.
The draft is `new_tags_draft.json`: 119 tags, 81 of them not the name's first candidate because that one was taken; Ren, Belg and Gord found no free candidate in their letters and get hand-picked tags in Phase B.

**Today's tags that collide outside:** 45 of the 312 ZIN tags also appear in a Workshop or local mod (the project has so far checked vanilla only).
The plan keeps them, because ZIN replaces the whole game and cannot run beside those mods, and renaming a tag would orphan its flags, map ownership and saves; this needs the lead's yes as an exception to `CLAUDE.md`'s remap rule.

**The tag ceiling decides the releasables.** `lib/tags.mjs` records that the engine crashes from 439 country tags, dynamic ones counted (minidumps of 19 October, fix ca01fa3).
The map alone needs 322 tags; with the 75 dynamic tags that is 397, leaving 41.
The 151 realms behind the map cannot all be tags, so the plan proposes:

- **Formables (15), ancient cultures (2), the event chain (1):** cosmetic tags set on the realm that forms or revives them (`set_cosmetic_tag`, as `zin_cosmetic_aenor_court` and the others already do); no tag.
- **Aenor's fall (71):** released through `create_dynamic_country` with `original_tag = AEN`, a cosmetic tag for the name, flag and adjective, `transfer_state` of its states and `set_capital` (the precedent is `mech_long_ice.mjs` `zin_holds_free_holds`); no tag each.
  The four members that already hold tags (LEI, ARO, IFO for Torenor, ERO) and Aenoro (ORH) stay real tags.
- **The other 60 releasables and the 2 landless realms:** a real tag for those with a story, a court or a focus tree of their own (up to the budget), a cosmetic identity on a dynamic country for the rest.
- **The budget:** the dynamic pool must hold Aenor's fall at its height (up to 71 breakaways at once) plus the civil wars, so the plan raises it from 75 to 85 and gives up to 31 real tags to releasables: 322 + 31 + 85 = 438.
  The split is the lead's call (section 9, question 1).

## 4. The order of work (Phase B)

Each tranche ends with tests and a partial scratch build in the scratchpad; nothing is built in full or applied by this lane, and every write goes to the generator sources and data on this lane's own paths.

1. **The overlay and the migration.** A machine table `tools/content/data/world/roster_v2_overlay.json` carries what roster_v2 says in prose and the build needs as ids: tag, adjective, culture id, language id, faith, calendar, political form, subject type, stance, focus tier and tree, capital state, start package class, behaviour code.
   Each row cites its chapter line; values the chapters do not give are marked `lane` (proposed by this lane) so the owner can see them.
   A migration `tools/migrations/roster_v2.mjs` (dry run and `--apply`, text-preserving like `k128_new_realms.mjs`) then writes roster.json: the 119 new rows, the renames and changed fields of the 203 continued rows (names in tongue, rulers, peoples, sizes), the five releasables moved behind the map, and the 104 ending rows removed.
2. **The ownership table.** `tools/content/data/world/ownership_v2.json` gives every state its holder or `wild`, keyed by state name and centroid as well as id, so it survives the renumbering of the relief rebuild.
   The 970 states handed out by id are copied; the 1,318 handed out by count are chosen by a deterministic allocation that grows each receiving realm from its seat and its own states into the giving realm's states it borders, ties broken by distance to its seat, and checked so that each realm is one body unless its chapter names an exclave.
   A rendered ownership picture (provinces coloured by holder, the 223 wild states hatched) goes to the lead before any map write.
3. **The map write (not this lane).** The map lane or the lead writes owners, cores and the wild states into `history/states` on a scratch root under `heavy-slot.sh`, copies the bytes back, and runs `roster_state_assignment.mjs --apply`; `landless_at_start.json` and `written_map.json`'s capitals follow.
   Until then the roster rows can be built and tested only against a scratch map.
4. **Cultures and tongues.** Map each chapter tongue and culture to an existing id; add new cultures and languages only where a chapter gives a people of its own (the k128 route through `additions/languages` and the sound laws); retire the kits of the removed invented kinds (deep-moles, antler-folk, night-hoods, grove-spirits) from `GAME_PEOPLE` where no realm keeps them.
5. **Rulers and courts.** New rows in `characters/<land>.json` for the 119 rulers with the chapters' names, houses and titles, stance and traits; continued realms whose chapter renamed the ruler (Melkgard's Haldok Isenmar, Xison's Haldim, Nivaros's Oruunvalas and the others) get the chapter's name; the ruler-less wild realms (the Troll Forest, the Bloody Forest) get no ruler line.
6. **Histories, cores and claims.** Cores on a realm's own states; claims only where a chapter names a dispute; capitals from the overlay.
7. **Subjects, leagues and the four wars.** Subject types and overlords from the chapters (about 31 subjects), the leagues (the Oath of Parim, the Kept Fire, the Hearth-Iron, the league of the Measure and the others), and `first_wars.json` rewritten on the chapters' sides: Coldor, Horidor, Hendair and Grindok against Melkgard and Faaennar; Goldoroth, Doldes and Brakurg against Dondor, Blackton, Belonton and the Urdung; Gunwyn, Thenon and Pellkith against Girdon, Werlendor and Saopon; Noris and Mostok against Stabilo and Drak.
8. **Aenor's fall.** Join the map lane's 59 numbered breakaways to roster_v2's 71 named fall realms (crown ring, ruler, faith, mark), say where the counts differ, and wire the releases through dynamic countries and cosmetic tags in `mech_aenor_fall`.
9. **The other releasables and formables.** Release decisions or events with their core states and releasing realm; formables as cosmetic tags with their formation conditions where a chapter gives them.
10. **Localisation.** Realm names, `_DEF` and `_ADJ`, cosmetic tag names, region names that a renamed realm leaves behind (answer 81), and the holder's place names (answer 42).
11. **Focus trees** (answer 5): each new realm takes its land's shared tree unless the overlay gives it a tree of its own; the shared trees gain region-specific branches where a land's new realms need them.
    Realms that answer 5's "deep" standard asks more of (the strange realms, the war sides, subjects with a story) are listed for bespoke trees by the focus lanes; this build does not write them.
12. **The start AI.** Behaviour codes and AI strategies for the new realms (war sides, subjects, wild realms that never expand), from the additions' behaviour-code scheme.
13. **Population, forces and start packages.** Population targets per state from the chapters' figures; an order of battle per new realm from its people's kit and size; a start package per realm name (the country package throws without one).
14. **The ending realms.** Remove or re-point every reference to the 104 ending tags and names (the 1,691 hits): a mechanic that needs a realm moves to its successor where the chapter says the land went, kind trees drop the removed kinds, flag cells and portraits stay in the art store unreferenced.

## 5. What must wait on other lanes

- **Flags (the flag lane, [flags](#local_b3ef057e-2282-4a3b-905b-1c786d57276d)):** the 119 new realms, the cosmetic identities behind the map and the ideology sets of answer 31 have no flag or banner yet, and the map colour step stops the build without a banner.
  No placeholder ships without the owner's yes, so either the new banners land first or the owner approves pending flags for a test build.
- **Portraits:** the 119 new rulers and the renamed rulers have no portraits; the same rule on placeholders applies.
- **The map ([relief](#local_39aee509-e572-41e8-9d45-3293c317de3a)):** this build keeps today's provinces and states and changes only who holds them; when candidate E rewrites provinces and states, `ownership_v2.json` is re-resolved by state name and centroid and the map lane rewrites ownership.
- **The map write itself** belongs to the map lane or the lead under `heavy-slot.sh`.
- **Bespoke focus trees** for the realms of section 4, step 11, belong to the focus lanes.

## 6. The checks to add

Each a test under `tools/content/` or `tools/migrations/`:

- every state of the map has exactly one holder or is wild, the totals match roster_v2 per land, and no realm is two bodies unless its chapter names the exclave;
- the tag check: under 439 with the dynamic pool, no new tag in vanilla, in today's ZIN tags or in the outside-tag list, no retired tag reused;
- every realm on the map: a capital state it owns, culture and language ids that resolve, a ruler (or a recorded ruler-less wild realm), a stance, a start package, a focus tree binding, a flag and banner or an owner-approved pending mark;
- no source names an ending tag or name;
- subjects: the overlord exists and holds land, the autonomy state is known; the four wars: every side member exists on the map, none on both sides;
- behind the map: every releasable has its releasing realm and core states, every cosmetic identity its name, adjective and flag key, and the dynamic pool covers Aenor's fall at its height;
- population per land within the roster's figures;
- the roster tools' name lists (`docs/world/roster/tools/names.py`) pass on the built realm names;
- the migration run twice changes nothing.

## 7. What the owner will see in a game look

- The map coloured by 322 realms, 119 of them new, with the 223 wild states (the Cold Lands' 90 and the rest) held by nobody.
- Renamed realms under their tongue names (Ghaumbhu, Heodwa, Floodskar, Doldes, Mukogh, Naghesh, Baelimor, Corduma, Kapovordai and the rest), with the region names they leave behind on the map labels.
- The selection screen and the politics window with the chapters' rulers; new rulers and flags shown as pending until their lanes deliver, if the owner allows that.
- The four wars on the first day with the chapters' sides, subjects in their overlords' wars.
- The fall of Aenor releasing its 71 named breakaways in play, and the other releasables through decisions.

## 8. Size and tranches

T1 the overlay, the migration and the ownership table with its picture (steps 1 and 2); T2 the map write by the map lane or the lead (step 3); T3 cultures, rulers, histories, diplomacy and wars (steps 4 to 7); T4 the fall, releasables and formables (steps 8 and 9); T5 localisation, focus binding, AI, population, forces, start packages (10 to 13); T6 the ending realms' sweep (14).
Each tranche is its own commit with its tests; T3 onward can run against a scratch map before T2 lands.
T3 writes each realm's stance into `characters/<land>.json`: a new realm's from the overlay's `stance` (null takes the build's default), a continued or released realm's from `tools/content/data/world/roster_v2_stances.json` where it differs from today (owner answer 147: realms under Aenor's rule start under Dominion, not Wild).

## 9. The lead's answers (22 November 2026)

1. **Tag budget:** agreed: 322 on the map, a dynamic pool of 85, up to 31 real tags for releasables (438 in all); the 31 go to the releasables that matter most in play, Aenor's six old crowns and the formables first, and the lane lists which.
2. **The 45 tags shared with Workshop mods** stay: ZIN is a total conversion that runs alone, and the remap rule binds new tags.
3. **The ownership write:** on today's states now and again after candidate E is accepted, as a deterministic allocation keyed by state name and centroid; this lane runs it through the map skill's scratch-modRoot route under `heavy-slot.sh take "ZIN roster ownership write, worker 4"`, never with the map tools on the live workspace, and sends the lead the rendered ownership picture before any write to the tree.
4. **Flags and portraits:** the owner, 21 November: "Wait for all the art". No pending flag or portrait ships in any build, so the full build that carries the new realms waits until the flag lane and the portrait work have the new realms' art accepted; everything else is made ready, with an exact list of which realms lack which art.
5. **Focus trees:** the owner: "Shared first, bespoke later". New realms take their land's shared tree with region-specific branches now; the plan records the important new realms owed a bespoke tree.

## 10. Notes

- The README's section 5 still calls the Hunt of Grukzel's riders the Wild Hunt; the lead has that line fixed.
- The scans behind this plan (the outside tags, the references to the ending realms, the draft tags) were run from this lane's scratchpad; the draft tags are kept in this folder, the scripts are not in the repository.

## 11. Lists the lead asked for (22 November 2026)

### 11.1 The 31 real tags behind the map

The tag ceiling allows 31 real tags behind the map (322 + 31 + a dynamic pool of 85 = 438); every other realm behind the map is a cosmetic identity on a dynamic country.

**Open, the owner decides if the proof fails (the lead, 27 November 2026).** The tags of Aenor's 64 fall realms and the 90 label realms are reserved in `new_tags_draft.json` (c446376ed) and make them real realms once the tag-ceiling proof passes. This section's cosmetic identities are not a fallback that applies by itself: turning real realms into cosmetic identities is a simplification only the owner may approve (CLAUDE.md), so if the proof fails the lead puts the choice to him with its cost.

| # | Realm | Why it gets a real tag | Tag |
| ---: | --- | --- | --- |
| 1 to 4 | Leimon, Arcedor, Eronola, Torenor | four of Aenor's six old crowns, members inside Aenor at the start | LEI, ARO, ERO, IFO (kept; Infous's tag carries Torenor) |
| 5 | Aenoro | Aen's isle, held by Aenor at the start and released in the fall | ORH (kept) |
| 6 to 8 | Dolpar, Mustnom, Hrakbrund | landless at the start under Lerendor's pledges, with courts and release events already built | DOL, MUS, HRA (kept) |
| 9, 10 | Merandor, Avenora | the other two of Aenor's six old crowns (the revived crowns of the Huno coast and the Novez lands) | new |
| 11 to 25 | the 15 formables | the lead's rule: formables first (the Crown Holding of the Outland, the High Kingship of the Stones, the Western Confederation, Margorodai, the Leren Crowns, Aurdael, the Free Moot, the Plateau March, Tarkia, the Saraunate of the Elder Line, the Compact of the Measure, the Eighth Well, the Yong ring whole, the Great Isle, the Sunfolk whole) | new |
| 26 | The Kingdom of Light | Aurevan's realm in the East, on the story's main road | new |
| 27 | Mirolon in the Swamp | Mirolon's government after Volgan retakes Miherta, on the historical course | new |
| 28 | Rhabtarkia, the Kalioth Crown | the East's great restoration, open to five realms | new |
| 29 | Estaron | Aenor's old march on the Narrows, Fosoco's release | new |
| 30 | The Ford March | Girdon's heir in the West's war | new |
| 31 | Halgohavnai, the Holy Harbour | the end of the Cursed Square's story | new |

Aenor's fall keeps its 71 breakaways as dynamic countries; the five of them that hold a real tag above (Leimon, Arcedor, Eronola, Torenor, Aenoro) and Merandor and Avenora are released on their tags instead.
The Crown Ring of Parim's 13 small sees and the other releasables are cosmetic identities.

### 11.2 New realms owed a bespoke focus tree (owner: "Shared first, bespoke later")

They take their land's shared tree in this build; the focus lanes owe each a tree of its own:

- the strange and wild realms: Ilvaro, the Hunt of Grukzel, Kravskar, Wardon, Tholmis, Ardiru, Taloro, Irukir, Dreamland, the Cursed Square, Zirqaal;
- the new realms in the first-day wars: Hendair, Grindok, Faaennar, the Urdung;
- the large new realms: Hesmar (32 states), Selmoth (16), Tessaroth (15), Grova (14).

### 11.3 The art each realm is owed

`art_owed.md` in this folder lists it realm by realm: a flag set and a ruler portrait for each of the 119 new realms (three are ruler-less: Dreamland, the Cursed Square, Zirqaal), for the 94 continued realms whose chapter names another ruler, 86 new characters with new portraits and 8 corrected names that keep today's character and portrait (section 2 there), and a flag set for every cosmetic identity behind the map.
Krokkum's King Smash (the owner's card 13) and Lothoro's Reeve Branow Lothor (Girdon's data ruler) carry their portraits into their new realms; Aurevan's owner-approved portrait stays with him, and Worshipdom's Abbot Corlen is new.
Under K54 (leaders are men, only canon women) the invented women rulers take men's names: Saopon's First Guildsman Tarlo and Pazoma's Warden Pazan Tolmen keep today's characters and portraits (worker 3, 0f0c7f2ef), and worker 6's sweep renames the rest in the chapters and roster_v2.json (f28835285, docs/plans/roster_v2_build/k54_women.md); the female kinds and Corduma stay for the owner.
The Cursed Square's cloth is described in prose (`maelwens_isles.md`, the Cursed Square's cloth), not in a flag line.

## 12. Tranche status

- **T1a, done (747eafb69):** `tools/content/data/world/ownership_v2.json` with its allocator, test and review picture; waits on the lead's look at the picture before the map write.
- **T1b, done (6110a0590):** `tools/content/data/world/roster_v2_overlay.json`, the 119 new realms as roster rows with the basis of every field, the 37 renames and the continued realms' changed standings.
- **T1c, written and tested, not applied:** `tools/migrations/roster_v2.mjs` makes roster.json's 330 rows (322 on the map and the eight realms behind it that keep a tag) and `landless_at_start.json`; `--out DIR` writes a scratch copy.
  It is applied to the tree in the same change as the data that must move with it (the characters, the state assignment after the map write, the references to the 101 ending realms), so that no commit leaves the build unable to run.
- **Settled since:** the owner keeps both Ren (the Middle Lands, key `ren_middle`, tag RNE) and R'en (the North), answer 102; Belg and Gord take the hand-picked tags BGL and GDR. Aenor is one body on the mainland with Aenoro its one isle, and every land is handed out state by state by its chapter's owner (`docs/plans/roster_v2_build/contiguity.md`, `tools/content/data/world/ownership_v2_agreed/`).
- **Open for the lead:** whether a mainland realm keeps an isle just off its own coast (Goldoroth, Dondor, Hoorunoron, Krahgul, Duskit and Gord in the Dark Lands) or the isle goes wild; then the go for the ownership write.
- **The shape redo, pass 5 (not the ownership table):** `docs/plans/roster_v2_build/compact_candidate.json`, made by `tools/migrations/roster_v2_compact_run.mjs` with `compact_options.json`.
  The compact search now starts from the chapters' agreed holders instead of regrowing every realm from its seat, because regrowing moved realms off their chapters' land (Kilinti kept 1 of its 10 states, and Ghaahu and Naepu swapped places).
  A shape repair (`tools/migrations/roster_v2_repair.mjs`) then makes single moves and swaps on the realms that still fail.
  The shape test (`tools/migrations/roster_v2_shape.mjs`) gained four rules:
  - a lower hull limit for coastal realms;
  - no arm judgement for a peninsula or a broad lobe;
  - no judgement of isle realms;
  - a hole rule: a realm fails when it closes in three or more inland states.
  Pass 5 leaves 6 realms failing, down from 27, and no realm more than 2 states off its chapter's size; Ghaahu's 10 agreed states are pinned.
  The 6:
  - Noris wraps Mostok and Dwaarqaad in the Rise crater. Its agreed land holds the lowland outside the crater rim as well, so this waits on worker 6.
  - Naamis has an arm down the lake's west shore (also asked of worker 6).
  - Ostoroth and Plutondo wrap realms whose seats lie inside them (Mora, Ristel, Ambareth, Furro).
  - Brundahrim and Burrikkrit are made of thin strip states, which only the state rebuild fixes.
- **The shape redo, pass 8, passes the shape test:** `compact_candidate.json` and `compact_options.json` carry the lead's rulings of 22 November.
  - Mostok holds the Rise crater, with its gate on 1762.
  - Noris is the Rise itself (33 → 15). Its southern rim goes to Azano, Nisaria and Kersian, and its lowland outside the east rim to Hesmar and Tralvea.
  - Shaarud sits on the crest, with its seat on 1702.
  - The far coast beyond the Melty crest goes to Ambareth (8 → 24) and Amvel (4 → 14), the two far-coast harbours. Ostoroth keeps the lake and the Ithar (58 → 28).
  - Plutondo's south arm goes to Furro, Sorkethia and Tessaroth.
  - Naamis's west-shore arm goes to Rakhud (5 → 12, the Salt Road's guide-clans). The lead ruled it on 22 November: Grova's chapter words keep Grova at the Melty Pass, and its small lobe by Hesilek goes to Hesilek.
  - A tidy step after the repair hands each scrap a pin cuts off to the realm it borders most.
  - Accepted state-shape exceptions in the test (`EXCEPTIONS` in `roster_v2_shape.mjs`), for the map rebuild:
    - Brundahrim, Burrikkrit, Hendair and Tolmaruk are strips;
    - the Gunwyn–Brenn-Dorth and Yawadhat–Wahatud borders are ruler-straight state lines;
    - Pertolor's two lobes meet in one state on the castle path;
    - Xison is a thin coastal strip.
- **Pass 11, after the lead's second look (22 November 2026):** the shape test passed Aenor's southern lobe, which hangs on a corridor two states wide between Kilinti and Dovhrim, so a corridor check on pixels joins the test (`tools/migrations/roster_v2_corridors.py`).
  - How the check works: the distance of each pixel of a realm's land to its edge is the land's half-width. A realm fails when, at a half-width of up to two median states, a part of at least two median states comes loose whose own half-width is at least 1.6 times the corridor's.
  - It fails the rejected Aenor, Konori and Noris, and it found 9 realms in pass 8.
  - Aenor's southern lobe and corridor went to Kilinti, Hunhun, Dolmahrim, Gerimon, Pazoma, Dreniel and Tezmona (Aenor 176 → 152). Konori took Aenor's north-east notch (35 → 42).
  - The small lobes on corridors went to their neighbours:
    - Lerendor's to R'en;
    - Saelia's to Fosoco;
    - Saopon's to Canako;
    - Tolvael's to Raggar;
    - Glimkit's to Ghaumbhu and Holdon;
    - Horidor's to Naepu, Pertolor and Poloto;
    - Eilaar's east to Heodwa.
  - Ombarat keeps the Iddun valley; its side valleys went to Semmat, Miaed and Wadduma. Its narrow north tongue is one long state, a state-shape case.
  - Stabilo's tongue went to Plutondo.
  - Accepted corridors:
    - Aenoro and Mirolon's isle touch the mainland across a strait a few pixels wide;
    - Brundahrim is a strip.
  - Amvel's crescent is left: it is the far-coast harbour on a curving coast, one or two states deep, and the chapter puts it there.
  - Umbravel's ruled inner rectangle (the coast audit's ruled sides) is on the map rebuild's pilot list.
- **Pass 12, accepted by the lead (22 November 2026):**
  - Krokkum is a pocket of three states in the Grano (1008, 1131, 1122) instead of a strip.
  - Canako, Saopon, Amvel and Ombarat are listed in the accepted exceptions as land the coast and valleys draw.
  - The picture tool places labels without overlaps.
  - The shape stage is folded into the ownership table: `tools/content/data/world/ownership_v2_shape.json` holds every state's shaped holder, and `roster_v2_ownership.mjs --apply` writes it over the chapters' holders (rule `shape`, 316 states), keeping the chapters' holder as `agreedHolder`, from which the compact run starts.

## 13. The courts of the new realms (the lead, 22 November 2026)

The characters migration writes each of the 119 new realms its ruler (name, house and title from its chapter, a bio in the chapter's own words, traits from its kind, its stance) and a pre-built heir (`heirs.json`).
Advisors and commanders come in a per-land pass by the chapter owners, and that pass lands before the joint apply: no new realm enters the game with an empty court (the owner wants more than 300 deep realms).
A court is the size of a standard court of today (3 advisors and 2 commanders, the average of the 287 standard courts); a strange realm's court is made of its own kind (a coven, a household, keepers) and may be smaller where its chapter says it has no such offices, said so in the chapter.
Each character follows `docs/design/characters_part1.md` and `characters_part2.md` (name, given, house, title, people, born, stance, traits, bio, portrait description, canon), K54 (men, except the owner's twelve and their kinds), and lands in `tools/content/data/world/characters/<land>.json` through the characters migration, never by hand in the game files; every new person owes a portrait (art_owed.md).

| Land | Owner lane | New realms (states) | Slots |
| --- | --- | --- | ---: |
| Middle Lands | worker 3 | Ardelon (3), Dolmahrim (4), Doravel (3), Dreniel (4), Gerimon (7), Krokkum (2), Lirena (3), Ren (3), Sarenor (2), Sevaron (4), Valdaren (6), Vothrim (6), Wardon (1, strange) | 65 |
| West Lands | worker 3 | Brenn-Dorth (4), Canako (3), Dolw-Heith (3), Eskaro (2), Forbo (4), Grewnith (5), Havro (2), Karne-Grei (3), Lothoro (4), Maune (3), Pernogon (3), Sarudon (1), Tumm-Gwit (2) | 65 |
| Maelwen's Isles | worker 3 | Aatah (3), Hiohon (4), Kim (3), Kusu (3), The Cursed Square (1, strange), Urbolon (4) | 30 |
| Magical Lands | worker 5 | Aurawelo (7), Brogmar (7), Ghrimdurg (4), Hrodost (2), Irukir (2, strange), Kurneth (4), Ondelor (3), Skurmdurg (6), Thalakorin (7) | 45 |
| Ember Lands | worker 5 | Ardiru (1, strange), Bazgor (3), Gelon (1), Gornlur (2), Luminor (5), Nezerun (2), Taloro (3, strange) | 35 |
| East Lands | worker 6 | Aiseth (5), Ambareth (8), Amvel (4), Duroruk (2), Furro (6), Grova (14), Hesilek (8), Hesmar (32), Ilkenis (5), Imrethoth (5), Ithmeroth (9), Nisaria (4), Olor (4), Oreton (12), Rakhud (5), Ristel (3), Saelia (8), Sedo (3), Selmoth (16), Shaarud (5), Sorkethia (6), Stravio (2), Tessaroth (15), Tholmis (2, strange), Tolmaruk (5), Tralvea (8), Uravia (6), Zaunoth (5) | 140 |
| South Lands | worker 6 | Ibbaru (3), Semmat (2), Ussat (2), Wadduma (2), Yawadhat (4), Zirqaal (2, strange) | 30 |
| Islands of the South | worker 6 | Iruwan (4), Meng (3), Ongaru (7), Ruwa Tali (4), Tawa Ruwa (4), Yangwan (6) | 30 |
| Lands of the Sun | worker 6 | Dreamland (3, strange), Gulia (4), Guuden (4), Nolalia (4), Sensun (3), Sunweli (3), The Sun God Land (3) | 35 |
| Cold Lands | worker 4 | Belor (2), Essenus (4), Etoses (4), Faaennar (7), Gaadon (7), Grindok (3), Hendair (6), Hozoson (3), Ilvaro (2, strange), Nimm (5), Udrav (2) | 55 |
| North Lands | worker 4 | Belg (2), Floodskar (2), Kravskar (1, strange), Neelskar (2), Pertawn (2), Raggar (3), Silkarun (1) | 35 |
| Dark Lands | worker 4 | Ghulmogh (2), Gord (2), Kerhav (1), Krahgul (3), The Hunt of Grukzel (2, strange), The Urdung (2) | 30 |
| **All** | | 119 realms | **595** |

The slots are 3 advisors and 2 commanders a realm; the lead dispatches each land to its lane.

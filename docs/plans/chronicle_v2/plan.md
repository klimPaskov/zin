# The Chronicle of Aoaz, second edition: plan

**Status:** a lane's working plan, 22 November 2026 (worker 5, for the lead).
It is not canon and decides no lore: the canon is the vault and the owner's answers, and the realms come from the world bible (`docs/world/regions/`) and its joined table (`docs/world/roster/roster_v2.json`), which the owner chose to build into the game (answer 93).
It answers the owner's brief of 21 November 2026, section 9 A (`docs/specs/owner_brief_20261121.md`), read whole, and works from the lore audit of the same day (`docs/plans/audit_20261121/lore_chronicles.md`) and worker 9's corrections (d1ed005f4).


## Resume packet (23 November 2026, worker 5; read this first)

A fresh chat can continue the Chronicle from this section alone; the sections below it are the plan and each tranche's record.

**Where it stands.** 695 entries in 14 categories: 353 written and 342 realm pages generated from roster v2, about 165,000 words. All 10 tests of `tools/content/chronicle.test.mjs` pass; `node tools/content/chronicle.mjs check` reports no error and no uncovered vault section. The Chronicle builds again since worker 9's Faiths and Creeds plate and sign (c9cb3a46f). Nothing of the second edition has been seen in a running game. The Chronicle ships with the roster migration.

**Done, with commits.**

| Tranche | What | Commits |
| --- | --- | --- |
| Plan and 1 | the plan; the Ages of Aoaz, the four age overviews, the fifteen land overviews; the `World/` source route | 7447a2d97 |
| 2 | Lao, the souls of the dead, the six rival tellings of the making; the twelve gods; the Deliverer's faith; the faiths of the peoples; the `References/` route | cea790939, then 1a43caddd (the Faiths and Creeds category, 1401 to 1424), f55cabc0e |
| 3 | Aenor: the nine royal houses, the old crowns, Parim, Dardan, the Golden Cause, the Kin-Oath, the Great Hunt, magic in Aenor | 933c92f2b |
| 4 | the peoples and cultures (819 to 837) | 5c6ad5e93 |
| 5 | the great events of the ages and the great places; the audit's corrections | 0dad044fb |
| 6 | a page for every realm from roster v2 (`realmEntriesV2`), stable ids | 80a2e2b3a |
| 7 | figures, orders, relics to the owner's facts; Bastian, Hadric, the Sworn Orders | 6c16ca5fa |
| 8 | the reread: answered gaps rewritten, Gektor | ee10c3e20 |
| Road | Einar's road (601 to 609) after the novel's story bible and outline; Varner's two moments (618, 710); the `Novel/` route | 9ccc42910 |
| Register | Ulgoch's name open (kl_mystery_005 retired); kl_mystery_014 fixed to catch a whole invented name, with tests, no leak found | 380932a7c, 292ac203b, 95fd205bf |
| D1 to D4 | 25 great cities; 16 single events; 9 figure pages beyond the kings; 7 land histories by age | 53421f6a0, ba5d64c6d, 94556deca, 38dcdada4 |

**How the source works.** Entries live in `tools/content/data/chronicle/entries/<category>.json`; ids are `n x 100 + position` within the category (`categories.json`), and realm pages use `realm_ids.json` (never reuse an id). Every paragraph has `status` (`established` for the owner's facts, `proposed` for agents' material, `mixed`) and `sources`, each a note and a section heading that must exist in the index, with its `sha256`. Source routes: the vault (`docs/lore/vault/`, by its own path), `World/` (`docs/world/`, the frame and the regional chapters), `References/` (`docs/lore/references/`, the pantheon and the calendar), `Novel/` (`docs/novel/story_bible.md`, `outline.md`, `OWNER_NOTES.md`). Hash only the paragraphs you write (the lane's merge script stamped its own; never run `chronicle.mjs stamp`, which would mark other entries fresh unread). The window's limits: a paragraph fits ten lines, an entry's first part six pages, a list title 212 px (set `short`), a title 432 px.

**The rules.**
- The secrets: the knowledge-layer register (`docs/lore/references/knowledge_layers.md`) and `secrecyFindings` in `tools/content/modules/chronicle.mjs`. Afrit, the Hidden Council and Afrit's artifacts behind `rev | hub`; Einar's name and line behind `heir`; Glo as a heart behind `F:zin_horos_dead, S>=8`; the deep-past names (Muzerar, Tarkia, Qadurum, Rhabtarkia, Barzoth, Margorodai, Halgohavnai, Heulufaenn and kin) behind their `D:` gates; the future terms (`future_terms.json`) never at the start. Patterns to keep clear of: "false god" in a sentence with the Deliverer; the Deliverer with demon, pact or corrupt; Volgan with arms, musters, rebuilds or marches unless the sentence is someone's warning; "feeds Zol"; "Zol grows stronger every day"; "dwarves of [Name]"; years 1801 to 2099 written without their age (the banned-word list reads them as real years: write "sixty-two years before Aenor fell" for 2A 2071).
- K54 and the owner's twelve (answer 104): leaders are men; the women the owner kept (the twelve, Khirara of Dolon by K68, Naamis's harbour-mothers, the hill elves' queenship and Queen Maelis) stay; invent no other woman ruler.
- The Rift Sea only (answer 101); the Taveron for dates; roster v2 names; Šodolôro without the macron (the code page lacks it).
- Proposed material: where a chapter is thin, the lead allows proposed (N) material that fits the bible and the vault; mark it `proposed` in the data, write it as what the chroniclers tell, and list each such entry for the owner. A working assumption beyond the bible goes in the paragraph's `note` as "lead's assumption: …".

**Open for the owner.**
1. Settled (owner answer 120, 22 November 2026): Bastian holds no licence of the Houses and has never been caught; 736, paragraph 2 is `established` and the vault's Bastian page records it.
2. Settled (owner answer 121, 22 November 2026): Ulgoch is the King of Demons' known name; `kl_mystery_005` stays retired, a register test proves the four entries that name him pass, and the vault's Ulgoch page records it.
3. About 120 sentences say that something is not known; they are the owner's mysteries or questions the bible leaves open, and stay so.
4. The plan's budget (section 3.8, about 275,000 words) is a guide; the lead and the lane agreed not to pad.

**Next depth items, in order.**
1. The history by age of the four lands still told only through events and houses: the West Lands, Maelwen's Isles, the Ember Lands and the Middle Lands (as one page each, from their chapters' history sections).
2. More single events from the chapters' history-by-age lines that have no page yet: the Hunger Winters and the Frost-Hall (Cold Lands); the Raiding Years and the Hill Pact (North); the Free Moot and the Winter Rule (Dark Lands); the Year of the Broken Weirs, the ban on fire on Kingson's plateau, the felling of the northern wood (Magical Lands); the Canal Saraunate and the Compact of the Measure (East); the Thorn Line (South); the Fever Years (Islands).
3. The remaining great cities of each chapter's table (Safeton, Pazoma, Merzo, Varlibo, Bolbin, Arnhavn, Vaagvik, Eilpeel, Ardun, Dontadur, Hearthgate, Enliras, Valimon, Gornlur, Dumorr, Porrenva's neighbours, Erdozan, Biir-Raab, Hesakhoss, Eldoga, Ese, Havnai): one page each; lands ids 975 to 999 hold 25, so put cities past that in a new range only with the lead.
4. Figures the chapters name without a page: the rulers of the realms in 4A 1748 that matter most (Herlic of Gunwyn, the White King of Eilaar, the High Warden of Mirolon, the Saraun Ammelon VI, the warlord of Melkgard), each from its chapter's ruler row and realm notes, men only except the owner's twelve.
5. The plates the art lanes owe: the subjects stand in the entries' `plate` fields; send worker 9 any new subjects with their sprite names (`GFX_zin_chr_plate_<key>`, 864 x 324 band of a 3072 x 1184 request).

## 1. What the owner asks, and what follows from it

The brief asks for an encyclopedia, an archive and a reference that a player can read for hours: every age, land, people, religion, war, dynasty and great event, well organised and interlinked, with belief marked as belief, no name without its context, artwork per page where practical, and writing that is atmospheric without stopping being useful.

What follows for the build:

1. **Coverage over length.** The window packs a page into 10 lines of about 75 characters (about 110 words); an entry's first part holds at most 6 pages and each later part 3, and an entry at most 12 pages (`LIMITS` in `tools/content/modules/chronicle.mjs`).
   Depth therefore comes from more entries that link to each other, not from longer ones.
2. **Every name introduced where it first stands.** An entry may name a person, a people, a place or an event only with a clause that says what it is, or when it is the subject of a linked entry that the page names in its related list.
3. **Belief marked as belief.** The voice keeps four registers apart, and every paragraph uses one of them or says which it uses: record ("in 1A 640 the Western Settlements sailed"), dispute ("Parim's chroniclers say... the Isle Houses say..."), legend ("the clans tell that..."), and faith ("the Deliverer's faithful believe..."; "the temples teach...").
   The source status of every paragraph stays in the data (`established`, `proposed`, `mixed`), as now; the player sees only the voice.
4. **The secrets stay secret.** The knowledge layers (`docs/lore/references/knowledge_layers.md`) and the Chronicle's own secrecy checks decide what may stand open at the start: Afrit and the Hidden Council behind `rev | hub`, the heir's name behind `heir`, the deep-past names behind their `D:` gates, the end of the age behind its flags.
   The bible's own lines that break a layer (Einar in the Cold Lands, Aurevan's council, the Hidden Line's purpose) go into gated later parts or into the End of the Age, never into a start part.
5. **The world bible is the source for the realms, the vault for the rest.** Paragraphs cite the vault note and section as now, or the world-bible chapter and section through the new `World/` route (section 9), and keep the chapter's marks: an [O] line is `established`, an [N] or [K] line `proposed`, a mix `mixed`.

## 2. Categories

The window shows about 14 category buttons in its column (28 px buttons at a 30 px pitch in a 464 px well with its footer), so the second edition keeps fourteen categories at most.
It keeps the thirteen and their numbers (ids are stored in saves), renames three, and adds one.

| n | Category | What it holds | Change |
| ---: | --- | --- | --- |
| 1 | The Order of Being | He Who Was, the Holy Seven, the Old and New Gods, spirits, Lao, the Void, the rival creation myths | kept; gains the creation myths and Lao |
| 14 | Faiths and Creeds | the worship of the Twelve and its temples, each of the twelve gods' cult, Aurevan's faith and its divisions, the faiths of the peoples (the stones, the wayfinders, the River Temples, the Noon Council, the orc and demon cults) | new |
| 12 | The Fallen Realms | the deep past before Aen, behind its `D:` gates | kept |
| 2 | The First Age | the age and its great events | kept, rewritten |
| 3 | The Second Age | the age and its great events | kept, rewritten |
| 4 | The Third Age | the age and its great events | kept, rewritten |
| 5 | The Fourth Age | the age and its great events to 4A 1748 | kept, rewritten |
| 6 | The End of the Age | what happens in play | kept; reviewed, not rewritten (it follows the story's flags) |
| 7 | Figures | the great persons of every age and land | kept; gains Aenor's kings and the figures of every land |
| 8 | Peoples | every people and culture of Aoaz | kept; gains every culture of the bible |
| 9 | Lands and Places | one overview per land, then the great cities, ranges, seas and wonders of the land | kept; gains the great cities |
| 13 | Roots and Signs | one page for every realm on the map and the important realms behind it | kept; regenerated from roster v2 |
| 10 | Realms and Orders | the great powers, leagues, pacts and orders; Aenor's old crowns | kept; gains the crowns and the orders |
| 11 | Magic and Relics | magic and its traditions, the Lantern Chain, the Great Hunt, the necromantic arts; the relics and wonders | renamed from Relics and Wonders; gains magic |

The authored-entry bound of the builder check and of `chronicle.test.mjs` (120 to 200 today) rises with each tranche to the count it brings, and the category list test (13) to 14 when Faiths and Creeds is added (tranche 2).

## 3. The entry list

Counts are entries; words are the budget for the text open at the start, with gated parts on top.
"Kept" marks an existing entry that keeps its id and key and is rewritten or corrected, "new" an entry with a new id.

### 3.1 The ages and their great events (categories 12, 2 to 5)

| Age | Overview | Great events (kept, to be rewritten or corrected) | New entries |
| --- | --- | --- | --- |
| All four | **The Ages of Aoaz** (200, new): the four ages, how years are counted, the Taveron | | |
| Before Aen | The Realms Before Aen (1201) | the six fallen realms (1202 to 1207) | the War of Men before Aen; the coming of the dwarves from under the Wall; the Breaking (gated) |
| First | The First Age (201) | War of Men, Founding, Roads of Aen, Long Weakening, Volgan Comes North, Grand Alliance, Dardan, Edran's Folly, the Hidden Hand (gated) | Aen's isle and his youth; the Mantling and the Peace of the One Crown; the Speech of the Rolls; the Western Settlements and the Settler Wars; the empire at its height (Estaron, the beacon-towns); the Four Branches; the fall of Parim (destroyed); the white city of Dardan |
| Second | The Second Age (301) | Long Mourning, Wars of the Remnants, Hard Centuries, Open Gates, Prophecies, Return of Volgan, First Stirring of Zol, Elven Refusal, Hollow Crown, Fall of Aenor, Night of a Thousand Oaths (gated) | the Raising of Parim; the Kin-Oath and the closed ports; the Grey Breath; the Black Years; the oath of the Golden Cause on the bluff |
| Third | The Third Age (401) | Elzon's Order, Long Occupation, Unconquered Forest, Black Roots, Lantern Chain, War of Unbinding, Last Tithe, the Deliverer's coming (409, retitled as the faithful's First Coming) | the Long Assault on the Magical Lands; the Sung Ground; Varner's school at Lumorniel; Elzon's camps that became realms; the Bent Years of Mirolon; the Hidden Line (gated) |
| Fourth | The Fourth Age (501) | Restoration, Charters, Varner's Unbinding, Wall Accord, First Oath Moot, Leren union, Far Crowns, Jubilee, Blessed Centuries, Goldoroth, Necklace (gated), Gunwyn and Girdon wars, Toll Quarrel, Gilded Years, Voices at the Edges, Council's Decision (gated), Aoaz in 4A 1748 | the Great Hunt; the Watch Charter and the Long Fire; the Seals Dispute and the house of Saemarin; the Folding and the Great Sale; the Winter Crown and the Exile Compact; the Sundering of the North; the caravan age; the four wars of the first day |

About 5 overviews and 25 new event entries; the 46 kept events are corrected against the brief's 17 corrections (audit section 1) and against the bible.

### 3.2 The lands (category 9)

One overview per land, from its chapter: **Aoaz** (901), the Middle Lands (902), Aenor Isle (903), the Cold Lands (904), the West Lands (905), Maelwen's Isles (906), the North Lands (907), the Dark Lands (908), the Magical Lands (909), Umbravel (910), the East Lands (911), the South Lands (912), the Ember Lands (913), the Islands of the South (914), the Lands of the Sun (915): fifteen entries, all kept ids.
Each overview tells the shape of the land, its climate and what it lives by, its peoples and how many, its great powers and its quarrels, its history in one page per age where its chapter has one, and what it fears on the first day, in at most six pages.

Then the great places of each land (about 40 new, beside the 11 kept: Parim, Selen, the Great Wall, the Lands That Refuse the Crown, Mirolon, the Nether, the Abyss, Furviatlon and Šodolôro, Dragon Mountain, Dardan, Yeldenne): the cities of every chapter's "Great cities" section (Parim, Calaron, Merezon, Tavunel, Rodenel, Corogon's Oslodon, Arligon, Fandanar, Arnhavn, the capital at the Leren mouth, Vaagvik, Blackton, Miherta, Nafeher, Lyrion, Lumorniel, the Hot Lake cities, Luin-eth, Plaventa, the Seven Wells, the glass city of Semmat, Ombarat's boat-cities, the lagoon of Lanuyo, Gala, the Holy Harbour and the Cursed Square), and the ranges, seas and wonders that carry history (the Long Ice, the Rift and its two names, the Hot Lake, the Sung Ground, the Basin of the Dead Lands, the Veil of Storms).

### 3.3 The peoples and cultures (category 8)

The 18 kept entries are corrected (the dwarves' homeland under the Wall, the King of Demons' name, the giants' names) and joined by one entry for every people and culture of the bible's chapters that has none: the six old crowns' peoples of Aenor (the lake, Huno, Novez, the hills, the Vale, the isle), the settlers and the natives of the West, the ice clans and the Winter Crown, the Leren, the Dondric men, the men of Mirolon, the eastern peoples (Ostorothic, Noric, Stabilic, Kethric, the Hesmar, Ambareth's coast), the Well peoples of the South, the Long-sea islanders, the Sunfolk, the Stayed Houses and the elven houses of the Magical Lands, the dark elves, the mycids and the arcanists, the orc clans (Iron, Volcano, Ember Broods, sea orcs), the goblin peoples, the yeti, the centaurs, the harpies and the rest of the strange kinds.
About 35 new entries.

### 3.4 The gods, the creation myths and the faiths (categories 1 and 14)

- **The Order of Being** (15 kept, corrected): gains Lao (the land of the gods, the halls of souls, the Gala's origin), and **the rival creation myths** as one entry per account with a frame entry that says that no account is proven: the temples of the Twelve, the elves' songs, the giants' cairn-count, the dwarves' silence, the Gala's memory of Lao, and Aurevan's creed of one god (6 to 7 new).
- **Faiths and Creeds** (new, about 22): the worship of the Twelve and its temples; one entry for each of the twelve main New Gods with its cult, its month and feast and its sign (12); the lesser New Gods; **Aurevan's faith** as its faithful tell it (one god, himself the prophet, the twelve false, the First Coming, the Great Coming and the Reckoning foretold, his calendar, his one day in the common year), its institutions (the Houses of the First Light, the Worshipdom) and its divisions; the faiths of the peoples (the stones and the Lawspeakers, the wayfinders and Maelwen's sea-chapels, the River Temples of Kethria, the Noon Council, the orc and goblin cults, the Infernal pact-law).
  Every one of them speaks as belief.

### 3.5 Aenor: its kings, its old crowns and the Golden Cause (categories 7 and 10)

- **Aenor's kings** (category 7): the line of Aen in nine houses (the First Hall, the Long Kings, the Four Branches, Daveron, Edran, Korvelan, Merez, Harion, Saemarin) as one entry per house, and the kings who matter as their own entries (Aen and Ein kept, Edran kept, Harion kept, Edranel the Golden kept and renamed); about 9 new.
- **Aenor's old crowns** (category 10): the union and the Peace of the One Crown, and one entry per crown (Leimon, Arcedor, Merandor, Eronola, Avenora, Torenor, with the Crown Ring of Parim and Aenoro), each with its land, law, house, patron god and grudge; about 8 new.
- **The orders** (category 10): the Golden Cause (kept, corrected), the Oath of Parim (kept), the Houses of the First Light, the Worshipdom, the Lamplighters, the Klungori Guard, the Ash Houses of Dardan, the Sealed Chart, the Arbitration Court, the Hearth-Iron, the Kept Fire, the Noon Council; about 10 new.

### 3.6 Magic and the Great Hunt (category 11)

Magic in Aoaz and its kinds; the red, the black and the other necromantic arts; the Sung Ground; Varner's teaching and the Lantern Chain; the Great Hunt (4A 1182 to 1262) and the Writ of the Lamp; magic in Aenor today, feared and rare; Bastian, as he is despised and admired; Gektor; the magic of the Gala and the Sunhot; the relics (7 kept); about 10 new.

### 3.7 A page for every realm (category 13)

Every realm on the map (322 in roster v2) and the important realms behind it (the releasable crowns of Aenor's fall, Estaron, Lororotume's heirs, the fallen realms of every chapter: about 60 of the 151) get a page of its roots, its sign, its people and tongue, its ruler and house, its seat, its standing and its quarrel, with the realm's land as its first related entry.
These are generated, as now, but from roster v2 and the chapter text instead of `data/world/history/*.json`, with each realm's sentences screened by the same secrecy, banned-word and meta checks.
A renamed realm keeps its stable id from `realm_ids.json` through the table's `CONTINUES` link, so saves keep their read marks; a new realm takes the next id.
About 380 pages, about 250 words each.

### 3.8 Word budget

| Part | Entries | Words |
| --- | ---: | ---: |
| Ages and great events | 76 (30 new) | 45,000 |
| Lands and places | 66 (40 new) | 35,000 |
| Peoples | 53 (35 new) | 25,000 |
| Order of Being and Faiths | 44 (29 new) | 25,000 |
| Figures and Aenor's kings | 40 (14 new) | 22,000 |
| Realms and Orders | 29 (18 new) | 14,000 |
| Magic and Relics | 17 (10 new) | 9,000 |
| End of the Age (reviewed) | 30 | 6,000 |
| Authored, in all | about 355 | about 181,000 |
| Roots and Signs | about 380 | about 95,000 |

About 275,000 words: at a reading pace of 200 words a minute, some 23 hours, which meets "hours".

## 4. How entries unlock

The unlock language stays as it is (`tools/content/lib/condlang.mjs`): `start`, `rev`, `hub`, `heir`, `F:<flag>`, `S>=n`, `D:<loop>`.

- Every land, people, faith, age overview and realm page opens at the start.
- Great events open at the start unless they name a secret; a secret is a later part of the entry (`rev | hub` for Afrit's hand, `heir` for the heir's name and line), never a separate locked entry, so that the player sees the gap closing.
- The End of the Age keeps its flags.
- No new flag is invented; any new gate takes a shared-contract flag that the test `every flag an entry reads is a shared-contract flag` already accepts.

## 5. Art

Every entry carries a plate (432 x 144 on the page, `zin_chr_<id>_plate`); an entry without a plate of its own shows its category's plate.
The second edition asks for a plate of its own for every overview and great event, for every land's great places and for the peoples, and leaves the realm pages on the category plate with the realm's flag beside the title (a GUI change of the Chronicle window, for the interface lane).
The plates are made by the art lanes through `hoi4_imagegen` (`chatgpt_login`, gpt-6-luna), from the subjects written in each entry's `plate.subject`, following `tools/content/art/chronicle-jobs.mjs`; the Chronicle lane writes only the subjects.

| Tranche | Plates asked | Subjects |
| --- | ---: | --- |
| 1, ages and lands | 6 | the Ages of Aoaz (200), Aoaz (901), Aenor Isle (903), Maelwen's Isles (906), the South Lands (912), the Islands of the South (914); the other fourteen keep the plates they have, which the art lanes review against the new text |
| 2, gods and faiths | 30 | each of the twelve gods' signs and temples; Lao; the creation myths; Aurevan's faith |
| 3, Aenor | 25 | the old crowns' seats, the nine royal houses, the Golden Cause's grains, the Great Hunt |
| 4, peoples | 35 | one figure-free scene of each people's life (figures follow `hoi4-character-art-direction`) |
| 5, events and places | 70 | one per new event and great place |

The eleven entries whose plate subject exists but falls back to the category plate (audit section 5: 601, 602, 608, 609, 618, 703, 709, 710, 711, 714, 715) are art debts to clear in tranche 5.

## 6. Order of writing

1. **Ages and lands** (this tranche): the Ages of Aoaz (new), the four age overviews and the fifteen land overviews, rewritten from the chapters; the `World/` citation route. The tranche brings the authored count to 190, inside today's bound, so the bound rises first in tranche 2.
2. **The gods, the creation myths and the faiths**, with the Faiths and Creeds category and its test change.
3. **Aenor**: the kings, the old crowns, the Golden Cause, Dardan, Parim's destruction and rebuilding, the Great Hunt, magic.
4. **The peoples and cultures.**
5. **The great events and places** of every age and land, with the kept events corrected against the brief.
6. **The realm pages from roster v2**, with the generator change and the id mapping.
7. **Figures, orders and relics** corrected and completed; the End of the Age reviewed against the new canon.
8. **The whole read once more** for repetition (the audit's list), for names used before their entry, and for the voice.

Each tranche ends with the Chronicle check and tests, a partial scratch build checked against the retired-names and Chronicle checks, a commit, and a note to the lead.

## 7. What the tranche writer must do on every page

- Read the chapter's section and the vault note it cites, and write from them; never repeat another entry's paragraph (the audit lists the repeated passages of today).
- Give every name its clause; prefer the realm names of roster v2 and the forms the owner chose (Merandor, Avenora, Torenor, Suvaira, Edranel, Krokkum, Baelimor, Corduma, Šodolôro without the macron, which the window's code page lacks).
- Mark the register: record, dispute, legend, faith.
- Keep a start part free of the future terms (`data/chronicle/future_terms.json`) and of every gated secret; run `node tools/content/chronicle.mjs check --file entries/<file>.json` until it reports no error.
- Stamp the sources (`node tools/content/chronicle.mjs stamp`) after writing.

## 8. Risks and dependencies

- **Names ahead of the map.** The second edition uses roster v2's names (Kethria, Lyralora, Puvulan's Vez and the rest), while the game's realm names change only when the roster migration is applied; the tranches should ship with that apply, or the land pages name realms the map does not yet show.
- **Proposals as history.** Much of the bible is marked [N]; the Chronicle carries it as `proposed` in the data and in the voice of record where the chapter states it, so the owner can read the status file (`node tools/content/chronicle.mjs status`) and strike what he does not accept.
- **The window's limits.** Fourteen category buttons and twelve pages an entry are fixed by the layout; a longer page or a fifteenth category is a GUI change for the interface lane.
- **Old staleness.** About 830 paragraphs carry stale vault hashes (worker 9's note); each tranche stamps what it touches.

## 9. The source route for the world bible

The Chronicle's checks accept a source only when the note and its section exist in the indexed vault (`indexVault` in `modules/chronicle.mjs`).
The tranche adds the world bible to that index under the prefix `World/` (for example `World/regions/west_lands.md`, section `3.2 The conquest, 1A 402 to 1A 725`), read from `docs/world/` beside the vault, so a paragraph can cite the chapter it was written from and its hash is stamped and checked like a vault section.
The coverage check stays on the vault's own folders, so the bible's sections are not required to be cited.

## 10. Tranche 1, as delivered (22 November 2026)

- **Entries:** 20, all opening at the start: the Ages of Aoaz (200, new), the First, Second, Third and Fourth Age (201, 301, 401, 501, rewritten), and the fifteen land overviews (901 to 915, rewritten from their chapters; Umbravel's gated second part is kept as it was).
  About 11,900 words in 117 paragraphs, five or six pages an entry; the authored count is 190 and the Chronicle holds 346 entries.
- **Sources:** each paragraph cites its chapter section through the `World/` route and the vault sections it rests on; the vault sections the old paragraphs cited stay cited, so coverage stays whole.
  Only this tranche's paragraphs were hashed; the stale hashes of other entries are untouched.
- **Names:** roster v2's names are used (Lyralora, Kethria, Puvulan, Corduma, Baelimor, Krokkum, Merandor, Avenora, Torenor and the rest), so the pages should ship with the roster migration (section 8).
- **Checks:** `node tools/content/chronicle.mjs check` reports no error and no uncovered vault section; `retired_names.test.mjs` passes; a partial scratch build of the Chronicle module alone stages 317 files and the retired-names check finds no problem over its 3,018 values.
  In `chronicle.test.mjs` every data, secrecy and structure test passes except the window-placement test (`1068 x 596 at y 136`), which reads `tools/content/lib/ui_layers.mjs`; that file has another session's uncommitted change, and the tranche touches no layout.
- **Not seen in the game:** nothing of this tranche was built into the mod or seen in a running game.
- **Left for later tranches:** the categories, entries and art of sections 2 to 7; the review of the kept land plates against the new text.

## 11. Tranche 2, as delivered (22 November 2026): the gods, the creation myths and the faiths

- **Where they stand (moved on the lead's word, 22 November):** the cosmology stays in The Order of Being, as section 2 plans (Lao 116, the Souls of the Dead 117, the Making of the World 118 and its six tellings 119 to 124); the 24 faith entries are in category 14, Faiths and Creeds (`entries/faiths.json`): the Worship of the Twelve 1401, the twelve gods 1402 to 1413 (Glernaen leaves id 111 for 1402), the Lesser New Gods 1414, the Deliverer's faith 1415 to 1418, the faiths of the peoples 1419 to 1424.
- **Art pending:** the build check has no art-pending mark for a category, so until worker 9's plate `cat_faiths` and sign sheet `ui/chronicle/chronicle_sigils_c.png` are drawn and accepted, `buildChronicle` stages no Chronicle ("not built, art pending (no plate cat_faiths)") and the sign test of `chronicle.test.mjs` fails on `GFX_zin_chr_sigil_faiths`; both clear when the art lands. `ringFreeSigils` registers a sprite for a sign the theme sheet never drew.
- **Entries:** 33, all open at the start, about 8,100 words in 99 paragraphs.
  - The cosmos: Lao (116), the Souls of the Dead (117).
  - The making of the world as rival accounts, none confirmed (owner answer 20): the Making of the World (118) and six tellings: the temples' Seven Makings (119), the elves' Song That Was Heard (120), the dwarves' Silence of the Deep (121), the southern islanders' Line and the Reef (122), the Giants' Count (123), and the Deliverer's Making of the One (124).
  - The twelve: the Worship of the Twelve (125), Glernaen rewritten (111) and one page for each of the other eleven (126 to 136) from `docs/lore/references/pantheon.md` (names, signs, clergy, feasts, where each is strongest); the Lesser New Gods (137), without names, as the vault asks.
  - Aurevan's faith (brief section 8), as belief: the Faith of the Deliverer (138), the Great Coming and the Reckoning (139), the Offices of the Faith with the Day of Deliverance and his own calendar (140), the Ways of the Faith, its divisions (141).
  - The faiths of the peoples, grouped: the Lamp and the Furrow with the other faiths of the Middle Lands (142), the North and the West (143), the sea (144), the East and the South (145), the elder peoples (146), the dark rites (147).
- **Corrections:** a stray sentence of the Fading (106) removed; three invented women rulers taken out of tranche 1 under K54 (a queen of the Fandan line, Queen Runild, the queen of the storm-bound city); the Magical Lands page names the Rift Sea only (answer 101).
- **Code:** the source index also reads `docs/lore/references/` under the prefix `References/`; the authored-entry bound is 400 (plan section 3.8) in the builder check and its test.
- **Plates asked (15 subjects written in the entries):** Lao, the Making of the World, the Worship of the Twelve, the Faith of the Deliverer, and the sign of each of the twelve gods except Glernaen, which keeps its plate, drawn as a sign of the night sky with no figure (the owner's rule that gods are never shown as men).
- **Checks:** the Chronicle check reports no error and no uncovered vault section; `chronicle.test.mjs` and `retired_names.test.mjs` pass (16 tests; the window test passes on worker 8's committed 1068 x 584 layout); a partial build of the Chronicle module alone stages 317 files with no retired-name problem over 3,244 values, and every new entry emits its pages.
- **Proposals in it** (status `proposed` in the data): the Seven Makings' order, the five other tellings, the divisions of the Deliverer's faith (the Houses, the Keepers of the Count, the Zilin pilgrims, the Watchers of the Coming, the eastern temples, Kaeraleth), his calendar's weeks of seven counted toward the Reckoning.
- **Not seen in the game.**

## 12. Tranche 3, as delivered (22 November 2026): Aenor

- **Entries:** 27, all open at the start, about 6,200 words in 73 paragraphs, from `docs/world/regions/aenor_history.md` and `middle_lands.md` section 3; 21 new, 6 rewritten.
  - Aenor's kings (Figures): Aen rewritten (701: Suvaira, the three accounts of his birth and death, the Mantling, the Speech of the Rolls, his wives); one entry for each royal house: the First Hall (727), the Long Kings (728), the Four Branches (729), the sea-kings of Daveron (730), Edran (731), Korvelan (732), Merez (733), Harion and the Hidden Line (734), Saemarin and Edranel the Golden (735).
  - The old crowns (Realms and Orders): the Union of the Crowns (1012), the Crown Ring of Parim (1013), Leimon, Arcedor, Merandor, Eronola, Avenora and Torenor (1014 to 1019), each with its land, tongue, house, law, patron and grudge; the Folding and the Great Sale (1020); the Ash Houses of Dardan (1021); Aenor and the Oath rewritten (1002), the Golden Cause rewritten from the oath of 2A 2133 to Edranel's mastership (1004).
  - Parim rewritten with its destruction in 1A 1612 and its raising in 2A 118 to 186 (916); Dardan rewritten as the white city of Lororotume and its battle (925, now "Dardan, the White City"); the Kin-Oath (313); the Great Hunt (519, with a `rev | hub` part on the Quiet School); Magic in Aenor (1108), and category 11 renamed Magic and Relics (its key and art are unchanged).
- **Secrets kept:** the usurper after Ein is not named; the Hunt's hidden purpose is behind `rev | hub`; nothing of the Heir.
- **K54:** no woman ruler is invented; Aen's wives and the Merez daughters are named as wives and brides only where the chapter names them, and the "shepherd-queen" of the hills is left out.
- **Checks:** the Chronicle check reports no error and no uncovered vault section; 15 of 16 tests pass, the 16th being the Faiths sign that waits for worker 9's art; the generated Chronicle text (3,405 keys) has no retired-name hit, and every tranche entry emits its pages (the module build itself waits for the Faiths art, section 11).
- **Plates:** none asked in this tranche; the kept entries keep theirs, and the new houses and crowns show their categories' plates. A later art pass may ask one per crown seat.
- **Not seen in the game.**


## 13. Tranche 4, as delivered (22 November 2026): the peoples and cultures

- **Entries:** 19 new in Peoples (819 to 837), all open at the start, about 3,800 words in 46 paragraphs, from the chapters' peoples, tongues and culture sections: the Folk of the Middle Lands (819), Settlers and Natives (820), the Folk of the Cold Lands (821), the Leren (822), the Men of the Dark Lands (823), the Wardens of Mirolon with their neighbours of the peninsula (824), the Peoples of the East (825), the Hesmar (826), the Well Peoples (827), Maelwen's Folk (828), the Long-Sea Islanders (829), the Sunfolk (830), the Houses of the Kindred, the elven houses as many cultures with the owner's look for them (831), the Dark Elves (832), the Camps of Elzon, his orc and goblin realms (833), the Goblin Peoples (834), the Small Folk and the Gnomes (835), and the strange realms, each kind once in the world, in two entries (836, 837).
- **Corrections:** the Peoples of Men (801) names today's peoples and where the small folk live; the Dwarves (809) come out from under the Great Wall (K139) instead of an unknown homeland.
- **K54:** no woman ruler is named or invented; the strange realms' rulers are written without a sex where the roster gives one (the seer, the sphinx, the gorgon's court).
- **Checks:** the Chronicle check reports no error and no uncovered vault section; 15 of 16 tests pass (the 16th waits for the Faiths sign); the generated text (3,530 keys) has no retired-name hit, and every new entry emits its pages.
- **Plates:** none asked; the peoples' scenes are the art pass of section 5 (tranche 4 row) when the art lanes take it up.
- **Not seen in the game.**

## 14. Tranche 5, as delivered (22 to 23 November 2026): the great events and places

- **Events (17 new):** the Speech of the Rolls (211), the Western Settlements (212), the Empire at Its Height (213), the Fall of Parim (214), the Grey Breath (314), the Black Years (315), the Long Assault (410), the Bent Years (411), the Watch Charter and the Long Fire (520), the Winter Crown and the Exile Compact (521), the Sundering of the North (522), the Caravan Age (523), and the Four Wars of the First Day (524) with one page for each war: the Pulled Stone (525), the Runaways (526), the Hearth-Iron (527), the Seven Wells (528).
- **Places (12 new):** the great cities of every land in eight entries (927 to 934), and the Long Ice (935), the Rift Sea and the Narrows (936), the Veil of Storms (937), the Hot Lake (938).
- **Corrections of kept entries (audit section 2):** "Volgan quiet longer than Aenor had kings" (516, 920) replaced by the true reasons the court laughs (the Long Fire lit four times, the Bent Years); the Return of Volgan (307) now says the return strengthened the dark everywhere (brief section 6); the Southern Dominion (1001, 1008) is the houses of Dolon, Nezer and Khorvrath, not "Demon", and no longer calls Nezer's land Nazerun.
- **About 5,300 words in 66 paragraphs;** the authored count is 292.
- **Checks:** the Chronicle check reports no error and no uncovered vault section; 15 of 16 tests pass (the Faiths sign waits for worker 9); the generated text (3,713 keys) has no retired-name hit, and every new entry emits its pages.
- **Lead's assumptions:** none needed; every fact is the chapters' ([O], [K] or [N] as marked there).
- **Not seen in the game.**

## 15. Tranche 6, as delivered (23 November 2026): a page for every realm from roster v2

- **Generator:** `realmEntriesV2` in `tools/content/modules/chronicle.mjs` replaces the first edition's pages from the regional histories. It reads `docs/world/roster/roster_v2.json` (every realm on the map except the unowned wilderness blocks, and the formables, ancient cultures, landless and event realms behind it), the overlay of the new realms (`tools/content/data/world/roster_v2_overlay.json`, their roots and signs) and the regional histories (the roots and signs of the realms that continue a realm of today). Each page says what the realm is and where its seat stands, its people and tongue, how many live there, who rules it and of what house, its standing in 4A 1748, its roots and its sign.
- **Pages:** 342 (322 on the map and 20 behind it), against 156 before; a realm that continues a realm of today keeps its stable id (192 new ids in `realm_ids.json`, never reused). Renames in the table flow into the pages at the next build.
- **Screening:** every sentence passes the same secrecy, banned-word and meta-word screens as before (32 left out, listed in the build log); the table's own notes (section references, dropped readings, "one state; seat ...") are taken out; a wild realm's history roots are not used, because they belong to the people it had before (the Bloody Forest's vanished clans, owner ruling 3 of 21 November); the deep-past names in two titles of behind-the-map realms take their plain names (the Sea-Roads League, the Bridge Kingdom).
- **K54 flags for the roster sweep (worker 6):** the pages show the rulers the table gives, so these read as women and come from the chapters: Corduma (a Mother of the Eldest Cord), Etzurrin (a coven-mother, the witch-queen's court), Sterr-Chalwe (the Lady under the Hill), Iskaklevo (a roost-mother), Ilvaro (the Wind-Wife), Herrodon (Queen Maelis), Dolon (Queen Khirara), Taloro (the Lady of Taloro), Naamis (a First Harbour-Mother), Zirqaal (a storm-queen's binding). Herrodon and Dolon are this lane's own chapters; the hill elves' First Queen is owner-adopted (K68), Maelis and Khirara are not. When the table changes, the pages follow.
- **Checks:** the Chronicle check reports no error and no uncovered vault section; 15 of 16 tests pass (the Faiths sign); the generated text (4,941 keys) has no retired-name hit.
- **Not seen in the game.**

## 16. Tranche 7, as delivered (23 November 2026): figures, orders and relics

- **Corrected against the owner's facts:**
  - The King of Demons is named, as the owner named him (K119): "the demons call him Ulgoch" in the King of Demons (717), the Nether (921), Angels and Demons (808) and the Open Gates (305), each in a sentence of its own, so that the knowledge register's rule against the old "King of Demons, named ..." form still holds.
  - The Deliverer does not restore Aenor (K140): on his crowning (605 and the Deliverer, 704) he proclaims the Kingdom of Light in Aenor's place and himself its king, First of His Name.
  - Volgan's fate (K139, K144): after the Breaking (621) and in the Southern Dominion (1008), his spirit was cast back into the Void and can be called back.
  - Kusven (726): the tales say he is a Great Spirit whom Zol made and rules the Dead Lands from Šodolôro, as the other entries already say.
  - The Gunwyn and Girdon wars (513): Corogon is the loyal settlement and the West is at war on the first day, not at peace.
- **New:** Bastian (736, with an `heir` part on his first meeting with the heir, K148, K149); Hadric of Mirolon (737); the Sworn Orders (1022: the Dark Knights, the Staff-Bearers, the Knights of the Auric, the Lamplighters, the Temple Wardens, the Skyblood, the Grey Company; the Quiet Hand and the Oak-Sworn are left out, because they concern the heir and the hidden council).
- **Lead's assumption (for the owner's morning):** that Bastian holds no licence of the Houses and has never been caught by the crown's wardens (736, paragraph 2), from the Great Hunt and his fame; the bible does not say.
- **Left as they are, and why:** Varner's coming on the dragon and death on the Middle Lands' field (618, 710) against K149 ("he wouldn't go past the mountains") may be two moments, which the audit left unsettled; the End of the Age's older itinerary of Einar (601 to 609) against K133, K134 and K148 is a rewrite of the story's own entries, which follow its flags, and is for the story lane.
- **Checks:** the Chronicle check reports no error and no uncovered vault section; all 16 tests pass (worker 9's sign has landed); the generated text (4,960 keys) has no retired-name hit.
- **Not seen in the game.**

## 17. Tranche 8, the reread, and where the second edition stands (23 November 2026)

- **Answered gaps rewritten (14 sentences):** where a "no chronicle tells" sentence of the first edition is now answered by the owner or the bible, it says the answer: Aen's birth and the dwarves' homeland (1201, 1205, 203), Ein's reign (702), the kings between Aen and Edran (205), the War of Men's crowns (202), the last free king and the Hidden Line (311, 725), Edran's death of the Grey Breath (302, 707), Volgan's spirit (713), Kusven (923), the Abyss's place (922); one repeated sentence of the King of Demons' pacts is taken out of the Open Gates (305).
- **New:** Gektor (1109), so that the sorcerer named in Great and Lesser Spirits has his page.
- **Open questions kept as open, deliberately:** about 120 sentences still say that something is not known; they are the owner's mysteries (the Fading's cause, Furviatlon's keeper, the gods' birthplace, the Gala and the Sunhot, Glo's origin, the Holy Seven) or questions the bible leaves open, and they stay so.
- **Repetitions left:** ten sentences of ten words or more stand in two entries each (listed by `node` in the lane's reread script); the worst, Varner's and Golbran's descriptions in Varner's Unbinding (504) and Varner (710), is the audit's and is left for a pass that rewrites 504 whole.
- **The second edition now:** 638 entries in 14 categories, 296 written and 342 realm pages, about 155,000 words (about 71,500 written, 83,600 in the realm pages). The plan's budget (section 3.8) was about 275,000; what is not yet written is the depth inside each part: more single events per age, a page for each great city instead of one per land, the peoples' and the lands' figures beyond the kings, and a rewrite of the End of the Age against K133, K134 and K148 (the story lane's).
- **For the owner's morning:**
  1. Settled by owner answer 120: Bastian is unlicensed and has never been caught (736, paragraph 2, `established`).
  2. Settled by owner answer 121: Ulgoch is the King of Demons' known name; the register rule (kl_mystery_005) is retired, and a test proves the four naming entries pass.
  3. Settled by the lead on 23 November: the rulers who read as women in the realm pages are kept (owner answer 104 keeps the twelve; worker 6's sweep keeps Khirara, K68, Naamis's harbour-mothers and the hill elves' queenship, so Queen Maelis stays).
  4. Varner on the dragon (618, 710) against K149, and Einar's older road in the End of the Age (601 to 609): left as they are.
  5. Every paragraph's status (`established`, `proposed`, `mixed`) is in the data; `node tools/content/chronicle.mjs status` writes the list for review.
- **Checks:** the Chronicle check reports no error and no uncovered vault section; all 16 tests pass; the generated text (4,966 keys) has no retired-name hit.
- **Not seen in the game:** nothing of the second edition has been built into the mod or seen in a running game.

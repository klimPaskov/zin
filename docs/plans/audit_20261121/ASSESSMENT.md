# Aoaz: audit and creative assessment (21 November 2026)

**Status:** Phase 1 of the owner's brief of 21 November 2026 (`docs/specs/owner_brief_20261121.md`).
The findings are measured facts from the audit reports in this folder; everything under "What I propose" is a proposal of the lead and is canon only where the owner says yes.
Nothing in the mod has been changed.
The interface audit and the portraits and flags audit are still running; their findings are added when they report.

Reports: [realms and names](realms_names.md), [lore and Chronicles](lore_chronicles.md), [gameplay](gameplay.md), [map and terrain](map_terrain.md).

## 1. The short version

The world was filled, not built.
A generator spread realms over all free land, a second one composed almost every name from syllables, a third gave the weather an Earth equator, and a fourth raised the drawn mountain areas to one common height.
On top of that, 122 realms of invented creature peoples were added in one step, and your own names were replaced or folded away wherever a script found them inconvenient.
The lore was kept careful but empty: the Chronicle says "no chronicle tells" 77 times, exactly where you want history.
So the overhaul is not a list of fixes; it is a rebuild in this order: the land, then who lives on it and why, then their names, then their history, then the game on top.

## 2. What the audit found

### The land

- **Mountains are slabs.** 30% of the land lies above the height the base game reserves for high mountains (base game 5.7%). Umbravel is one rectangular table ten times the size of the base game's Tibet, with a ruler-straight north rim; a second table fills the south-east of the East Lands.
- **Coast cliffs.** A third of all shore rises 30 height units within four pixels (base game 4.4%); the Dark Lands and Umbravel two thirds, the Middle Lands 56%.
- **The west coast of the Middle Lands is a mountain rim.** Half of the coastal band is mountain terrain, with a continuous ridge from Selen to Aenor. You said it must not be.
- **The climate has an equator.** The weather is a mirror about the middle row: the southernmost land is as cold as the northernmost (−10.5 °C against −9.3 °C). The Lands of the Sun are the coldest region after Umbravel, and the South Lands are a desert with seven cold months.
- **Provinces ignore the land.** 10% of land provinces span a scarp (base game 0.9%), and 1,175 are three pixels wide or less (base game 46).
- **The Long Ice** is five lakes with square ends, 6 to 22 pixels wide, that do not reach the sea.
- **The map's side edges** are a 230-high owned ridge standing in the ocean.
- **Proportion.** The East Lands are 28% of all land and Umbravel 11% (one realm). The Middle Lands, the centre of the story, are 7% and hold 43 realms; the Dark Lands and the Ember Lands are 1.5% each.
- **People.** 515 of 646 million people live in the East Lands; Aenor has 18 million and is the seventh realm of the world.

### Realms and peoples

- **312 realms; 108 of them (35%) belong to 34 invented peoples**, 70 of those animal-shaped. Your rulings K106, K213, K215 and K220 against them were recorded and never applied to the data.
- **Realms are far larger than meant.** The land-filling step gave realms 2.4 times their intended size on average; realms alone on an island took all of it (27 states for an intended 1). Gunwyn has 20 states, Selen 37 for an intended 9, Kingson 28 for 3.
- **Your named problems, located:** "Roosts" is Vengaron, a harpy island of 12 states south of Mirolon (Mirolon has 9). Ukhazorr is a gorgon realm of 5 states on the Tinta Hills, on Aenor's own coast. The Bloody Forest is 18 states of ordinary men. Dlomntod is a fish-folk realm of 2 states, one of them inside Umbravel, made from an uncertain reading of one of your labels. King Smash rules the Troll Forest in the Dark Lands, about 530 pixels from Hirolon, and his portrait is a shared pool picture.
- **Dwarves and gnomes:** 9 of 15 realms touch the sea or the Great Lake.
- **Mirolon** is not in the Oath of Parim.
- **39 realms have almost nothing of their own**; 226 of 312 use a shared focus tree.

### Names

- Of the 712 labels on your drawings, 165 are on the map, 191 were renamed or folded into other realms, and 213 appear nowhere.
- 28 realm names rest on uncertain readings that you never reviewed: Hornan's Kos and Modhi Rodirik among them. Hifeco was written by the first map tool run and is nobody's name. Sonargur is from your own first compendium.
- Of 312 capital names, 250 were composed by the generator; of 2,450 town names, 2,301.
- Every sea was renamed after the nearest coastal town ("Bay of X", "X Deep"). Your sea labels (Londolo, the Great Sea of the Leviathan; Dulundur, the Dark Sea; the Demonic Sea; the Crown Sea; the Rim Ocean; the Long Sea; the Frozen Ocean) are gone from the map.
- 339 player-facing strings still carry the borrowed names you retired (Isengard 87, Gondolin 35, Triton 30, Asgard 20, Titanos 22, the "-waith" names), and they sit in 56 source data files.

### Lore and Chronicles

- 11 of the 17 corrections in your brief are contradicted or missing in the vault and the game text.
- Aenor has seven named rulers in 6,816 years. No kingdom of the War of Men is named. The loss of the West has no history.
- The Chronicle has 345 entries and about 99,000 words; half of the realms have no page; the Third Age, Aurevan's age, is the thinnest.
- No narrative prose exists; the novel starts from nothing.

### Gameplay

- 16 realms start with gunpowder; 53 starting divisions use handgunners or bombards.
- Eight Aenor court events have no cooldown: 14 to 20 pop-ups a year for five to ten years.
- Umbravel starts with no army and 20,000 people; its monthly feed is an empty stand-in.
- No war exists at the start (a ruling of 18 October said so; the brief overrides it).
- Aenor's old kingdoms do not exist as tags or cores; the 59 realms of the fall are numbers without names.
- No unavailable focus in the 86 own trees explains itself; 114 raw flag names show to the player.

### Art (the lead's first pass; the full audit is running)

- 418 of 1,098 portraits stand on a plain pale ground, 91 of the 139 rulers among them.
- Most of the 312 flags are one literal object on a field.

## 3. What I propose

### 3.1 The land

1. **A new relief from landforms, not from the drawing's outlines.** Keep your coasts, your named regions and where the ranges run; rebuild the heights with ridges, side valleys, foothills and drainage, plains that are not level, and shores that rise gently unless a cliff has a reason. This needs a better relief step in the map tool, which is tool work for the Agent Tools session, tested on a scratch copy and shown to you in game pictures before any write.
2. **Umbravel as a ruined country, not a table.** Black broken ranges, dead river valleys that still run to the sea, ash plains, and one great sunken basin in the middle where something stood that nobody can name. The shapes hint that a land lived here; nothing says what it was.
3. **Climate as one ramp.** Ice in the far north, then cold, temperate, warm, hot, and burning at the southern edge, where the map runs out toward the lands of fire that are known by name only. Umbravel is colder than its latitude because Zol's death lies on it. The East Lands are mild in the north and hot in the south.
4. **Proportion.** Make Umbravel smaller and the Middle Lands, the Dark Lands and the Ember Lands larger, and trim the East, so the lands the story lives in have room for their realms. Your continents stay recognisable.
5. **Wild land.** Not every forest, desert and mountain has a king. Leave real wilderness unowned and let it matter (raids, monsters, expeditions), so realms can be the size their history gives them.
6. **Provinces and borders after the relief**, cut along ridges, rivers and forest edges, with realm borders drawn from history.
7. **The Long Ice** as one water from its source to the sea, widening downstream, with the ridges set back from its banks.

### 3.2 Realms and peoples

1. **Fewer, deeper realms at the start.** Each realm must answer: who lives here, why is it independent, what does it want. I would start from about 200 realms and let the "tons of small realms" appear in play, through Aenor's fall and other collapses.
2. **Strange peoples are rare and classical.** A dozen small, remote realms in the whole world: gargoyles on a ruined cathedral-rock, a witch's marsh, a barrow-king, the one fish people on a far reef, a dragon-keepers' eyrie, a vampire house, a centaur plain, and the like. Every other realm of the 108 becomes a realm of the ordinary peoples of its land with a real culture.
3. **Your named corrections:** Vengaron's island goes to Mirolon. Ukhazorr goes; the Tinta Hills are Aenor's. Dlomntod is no realm; its label returns as a place of Zol's isles for you to read. Gunwyn shrinks to its own downs. Smash gets a small realm in a mountain ring near Hirolon, with a portrait from your card.
4. **The Bloody Forest as the realm of the skin-changers**, the beings you chose on 14 November: packs under a Beast-Lord, men by day in the eyes of their neighbours and beasts in the forest, which is why Aenor never held it.
5. **Dwarves and gnomes inland**, under mountains and hills, their shore states to their neighbours.
6. **Mirolon as the great march against Volgan**: larger, in the Oath, with the watch on the Ember passes as its whole reason.
7. **Population.** Aenor the most populous realm of men west of the Rift; the East richer in total but divided among old empires and river kingdoms; the world's total lower than 646 million.

### 3.3 Names

1. **Your labels come back** as realms, regions, towns and seas wherever you did not retire them yourself. The 228 uncertain readings go to you in a list, sheet by sheet.
2. **The great seas keep great names** from your labels and your brief: Londolo, the Great Sea of the Leviathan; Dulundur, the Dark Sea; the Sea of Demons by the Nether; the Sea of Aenor; the Heart of the World for the central ocean; the Sea of Gods; the Kusmeel; the Rift Sea; the Frozen Ocean. Small waters are named for history, not for the nearest town.
3. **A sea god for the western islands.** In the islanders' own tongue the old league was Margorodai, "the sea-roads", so *marg* is their word for the sea. I propose **Margun, the Tide-Father**, a lesser New God who is the sea itself: storm, depth and the leviathans. Sailors pray to Maelwen for a safe passage and pay Margun for it. The islands become **Margun's Isles**.
4. **Languages before names.** A small sound-and-word system per culture family (Aenor's old kingdoms, the Leren north, the Coldic north-west, the western clans, the islanders, the elven tongues, the dwarf tongue, the orc tongue, the eastern empires), then hand-chosen names for every realm, capital and great city; the generator only for villages.

### 3.4 Aenor

1. **The crowns that knelt.** Aenor is a union of old kingdoms under your own names: the lake crown of Parim (the leading member, as Prussia led Germany), Leimon, Arcedor, Infous, Eronola, Perlona, Tinta, Safeton, and Lororotume, the crown that was destroyed with its city Dardan and whose heirs still carry a claim to a wasteland. Around them the marches and free dominions: Selen, Hunhun, Konori, Kingson, Herez, Freshon, Pazoma, Noleksun. Each gets its people, its dynasty, its grudge and its cores.
2. **The empire.** Conquest of the West in the First Age (the Western Settlements of 1A 640 are the beginning), Aenor's law beyond the Wall and on the Rift's far shore at its height about 1A 1100; the West lost in three waves: when Volgan took the capital, in the Second Age's plagues, and for good under Elzon. Corogon alone kept its oath. The West today is settler kingdoms that speak a daughter tongue of the Middle Lands beside native kingdoms that never forgot.
3. **A full list of kings** in dynasties, from Aen to the Golden King, with reigns that shorten as the blood of the First Men thins.
4. **The fall** as the great event of the game: 59 small realms that are these old crowns and their splinters, with names, claims and rival heirs.

### 3.5 The corrected history

- **Aen** is born on the isle then called Orohaf, grows up under the gods' guidance, and receives strength and counsel from Glernaen; the isle is renamed Aenoro after him. He has several wives; the chronicles name few.
- **Men never held the power of gods.** The greatest of the First Men stood beside the Great Folk, no higher.
- **Parim** was razed to the ground by Volgan in 1A 1612 and rebuilt on the same lake by Edran's house; Old Parim lies under the new city.
- **Dardan**, the white city of Lororotume, was the greatest city of the western Vale; the battle that banished Volgan unmade it, and Lororotume has been a waste ever since.
- **Zol** found a living north and made it what it is.
- **The Golden Cause** was sworn in the war against the Great Necromancer: when Elzon took Parim the regalia were broken up and each of the sworn carried a grain of the crown's gold, to restore the crown of Aen one day. Fourteen centuries of peace turned it into a courtly order; the Golden King made himself its master, and that is where his byname comes from.
- **Elzon and the Magical Lands:** he broke through the Wall's passes and took half the elven country; the old wards of the elven realms held the rest. The orc and goblin realms of the Magical Lands today are his garrisons that never left.
- **Varner's school:** he taught the unbinding to pupils who taught others; that chain of teachers is the Lantern Chain. In the Fourth Age the Great Hunt, begun by frightened kings and fed by Aurevan's priests, killed or drove out most of them from Aenor.
- **Aurevan in the Third Age:** never Varner's ally. He appears where a victory is already near, with light and signs, and leaves before the cost; his preachers follow and tell the story. When Elzon dies, a generation already believes the Deliverer did it: the First Coming. No catastrophe is needed.
- **His creed:** there is one true god, and I propose that he names the highest being of your own cosmology, He Who Was, Is and Will Be, who is real and never chose him: a lie built on a truth. The Great Coming and the Reckoning are the day that god arrives. His calendar counts from the First Coming; the common calendar gives his followers one day, the Day of the Deliverer.

### 3.6 Gameplay

- **No gunpowder at the start**; whether it can be discovered in play is a question for you.
- **Wars at the start:** Goldoroth against Dondor; the Grey Ford truce broken between Gunwyn and Girdon; a caravan war between Noris and Stabilo; Coldor against its old rival; one war among the settler kingdoms of the West; raids from the Ember marches on Mirolon.
- **Umbravel:** a great host stands from the first day and almost no living manpower. Every death in every war of the world adds to a count of souls; the count refills the host and, at thresholds, wakes more of the north. A quiet world starves Zol; a world at war feeds him.
- **Court events** become a few meaningful scenes with long cooldowns.
- **Every unavailable focus says why.**
- **Claims, cores and releasables** from the history above.

### 3.7 The Chronicles and the novel

- **The Chronicles** are rewritten from the new history: the gaps filled, belief marked as belief, every realm with a page, and the borrowed names removed at the source.
- **The novel** lives in `docs/novel/`: a story bible, an outline of the whole, then chapters, starting with the man waking in the ice.

## 4. How the work would run

1. Your answers to the question round (recorded in `docs/specs/owner_answers_20261121.md`).
2. The world bible: lands, peoples, realms, names, history, written and shown to you region by region.
3. The map rebuilt from it (relief, climate, provinces, borders, realms), in game pictures before each write.
4. Content, art and interface on the new world.
5. Playtesting, then the Chronicles; the novel runs beside all of it.

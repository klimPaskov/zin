# Event text budget: seven lines (K196)

**Disposition (23 November 2026):** implemented: the 29 shortened texts and the seven-line event window are in the sources and the applied builds (K196, 18 November 2026).

Owner decision K196 (18 November 2026): event descriptions fit seven lines of the event window, and the 31 longer texts are shortened.
This note records the 29 texts shortened and the 2 left unchanged, with the old and new wording of each.

## Method and measure

Every line count below comes from the same expressions as `docs/plans/interface_r3/event_text_lengths.mjs`: reading face `vic_22`, text width 380 px, `§.` removed, `£word` counted as `XX`, `$...$` and `[...]` counted as `Xxxxxx`, paragraphs split on the literal `\n`, an empty paragraph counted as one line.
The measure was run on the strings in the JSON data files (the build was not run, so `localisation/english/` still holds the old text until the next build and apply).
Scripted words count as `Xxxxxx` (six characters), which is wider than the numbers `[?zin_holds_dead_year|1]` and its kin print, so `zin_holds.2.d` has some slack in the game.
Every text is at seven lines or fewer; most sit exactly at seven.
Dynamic tokens (`[...]`, `$...$`) are identical before and after in every text (compared as sorted token lists).

## Result

29 of the 31 texts are shortened, in these data files only (JSON string values changed, everything else byte for byte): `events_world_lore_1.json`, `mech_journey_glo.json`, `events_mech_east.json`, `events_mech_elves.json`, `events_world_einar_3.json`, `events_mech_mistake.json`, `events_mech_afrit.json`, `events_mech_dark.json`, `mech_long_ice.json`.
Two are left unchanged because code composes them (`zin_east.31.d`, `zin_world.110.d`), see below.

## Opening events: two paragraphs

The first pass kept the three paragraphs (situation, belief, want) that `tools/content/events_world.test.mjs` required, which left five lines of text for each opener and cut too much.
Following the coordinator's decision, `zin_lore.1` to `.14` are now two paragraphs split by one line break: the situation with what the court or people believe, then what the realm wants.
The test assertion now checks exactly that (two non-empty paragraphs split by one line break, the rest of the opening-events test unchanged: one option, no effects, "green crystal of the north" in `.4` and no Glo, `$zin_name_aurevan$` in `.2`).
The Kusven rule still holds: `zin_lore.5.d` says "winter tale" (and `zin_dark.80.desc` does too, per `events_mech_war.mjs`).
Where the richer form had dropped a fact of the original and a line was free, the fact came back (for example the Deliverer guarding the crown in `.1`).
Facts that still did not fit are visible in the old and new wording below.

## Texts shortened

| Key | Source file (`tools/content/data/`) | Lines before | Lines after |
|---|---|---|---|
| `zin_lore.1.d` | `events_world_lore_1.json` | 14 | 7 |
| `zin_lore.2.d` | `events_world_lore_1.json` | 16 | 7 |
| `zin_lore.3.d` | `events_world_lore_1.json` | 16 | 7 |
| `zin_lore.4.d` | `events_world_lore_1.json` | 11 | 7 |
| `zin_lore.5.d` | `events_world_lore_1.json` | 10 | 7 |
| `zin_lore.6.d` | `events_world_lore_1.json` | 12 | 7 |
| `zin_lore.7.d` | `events_world_lore_1.json` | 10 | 7 |
| `zin_lore.8.d` | `events_world_lore_1.json` | 11 | 7 |
| `zin_lore.9.d` | `events_world_lore_1.json` | 10 | 7 |
| `zin_lore.10.d` | `events_world_lore_1.json` | 11 | 7 |
| `zin_lore.11.d` | `events_world_lore_1.json` | 12 | 7 |
| `zin_lore.12.d` | `events_world_lore_1.json` | 13 | 7 |
| `zin_lore.13.d` | `events_world_lore_1.json` | 11 | 7 |
| `zin_lore.14.d` | `events_world_lore_1.json` | 10 | 7 |
| `zin_lore.220.d` | `events_world_lore_1.json` | 14 | 7 |
| `zin_glo.22.d` | `mech_journey_glo.json` | 8 | 7 |
| `zin_east.46.desc` | `events_mech_east.json` | 8 | 7 |
| `zin_elves.51.desc` | `events_mech_elves.json` | 8 | 7 |
| `zin_elves.9.desc` | `events_mech_elves.json` | 8 | 7 |
| `zin_einar.239.d` | `events_world_einar_3.json` | 8 | 7 |
| `zin_mistake.21.desc` | `events_mech_mistake.json` | 8 | 7 |
| `zin_afrit.20.desc` | `events_mech_afrit.json` | 8 | 7 |
| `zin_afrit.21.desc` | `events_mech_afrit.json` | 8 | 7 |
| `zin_dark.80.desc` | `events_mech_dark.json` | 9 | 7 |
| `zin_einar.98.d` | `events_world_einar_3.json` | 8 | 7 |
| `zin_holds.2.d` | `mech_long_ice.json` | 9 | 7 |
| `zin_einar.88.d` | `events_world_einar_3.json` | 8 | 7 |
| `zin_glo.21.d` | `mech_journey_glo.json` | 10 | 7 |
| `zin_afrit.10.desc` | `events_mech_afrit.json` | 9 | 7 |

## Texts left unchanged

### `zin_east.31.d` (45 lines, built from data and code)

The text is not a string in a data file.
`tools/content/modules/mech_east_content.mjs` (line 326) builds it as `head`, then one `line` per East Lands court of the roster sorted by tag, then `tail`, from the `report` block of `tools/content/data/mech_regions_east.json`.
The event is the hub's report `zin_east.31`, fired by the decision `zin_east_report` (category `zin_afrit_council`) after `zin_east_make_report` computes the numbers.
Today it holds 20 courts, and every court line wraps to two lines (`[TAG.GetName]: footholds §Y..§!, leaning to the faithful §Y..§!, ready to march §Y..§!.`), so the page is about 45 lines and no wording trim can bring it to seven.
Changing the roster size, the row template or the page split is a code and data change, so I left it.

Proposal, in order of preference:

1. Keep the report an event but make it a chain of pages with a one-line row.
Put the column names once in the head (`Court: footholds, leaning to the faithful, ready to march.`), shorten the row template to `[{TAG}.GetName]: §Y[?{TAG}.zin_footholds|0]§!, §Y[?{TAG}.zin_east_kneel_bias|0]§!, §Y[?{TAG}.zin_east_coalition_weight|0]§!`, and let each page carry six rows.
The first page carries the three counts (footholds, pledged, ready) in about two lines, the last carries the tail, and the option of every page but the last reads "Next page" and fires the next page.
That is four pages for 20 courts, with the roster size as the only data to keep in step.
2. Keep one page and show only what the hub acts on: the three counts and the five courts with the greatest coalition weight, filled by `zin_east_make_report` into five event targets or variables and named through scripted localisation.
The full table then lives in a ledger the hub can open on demand.
3. Move the table out of the event window into a scripted GUI ledger (a `hoi4_event_ui_worker` task if the owner wants a dedicated window), and keep `zin_east.31` as the three counts and the tail.

### `zin_world.110.d` (11 lines by the measure, far longer in the game)

The text is `[zin_loc_chronicle_heading]` followed by `[zin_loc_chronicle_p1]` to `[zin_loc_chronicle_p5]`, the Gathering Dark meter and `[zin_loc_chronicle_unknown]`, all scripted localisation defined in `common/scripted_localisation/zin_ending.txt` and generated by `tools/content/modules/events_crown.mjs` from `tools/content/data/events_crown_world.json`.
The measure counts each scripted word as one word, so the 11 lines are a large underestimate.
The five paragraphs join 26 chronicle clauses (`zin_chronicle_cp01` to `cp26`, each chosen by the path flags), and the longest variants add up to about 31 lines before the heading, the meter and the unknown line.
It is the end-of-age chronicle and the clauses depend on what happened, so it cannot be cut by editing a string.

Proposal: split it into a chain of pages that the build already has the parts for.
Page 1 carries the heading and `cp01` to `cp03`, the following pages carry two to four clauses each (about six lines), and the last page carries the meter and the unknown line.
That is about six or seven pages, each fired by the option of the page before.
`tools/content/events_crown.test.mjs` (around line 516) reads the joined `zin_chronicle_pages` key, so that test needs a matching change.
The alternative is a scrollable chronicle window, which belongs to a dedicated GUI task and not to a text edit.

## Spec quotes changed

- `docs/specs/06_events/05_flavour_and_world.md`: the table of the opening events `.1` to `.14` now quotes the new text of both paragraphs (row `.5` kept its annotation).
The table folds the old Situation and Believes columns into one (Situation and belief, paragraph 1, then Wants, paragraph 2), and the intro sentence describes the two-paragraph form and the seven-line budget.
Row `.12` and the Coldor row `.8` were already out of step with the source (they said "Accord" where the source says "Hearth-Iron" and "Kept Fire"); they now quote the source.
- `docs/specs/06_events/02_einar_journey.md`: the first sentence quoted for `zin_einar.88`.
- `docs/specs/06_events/03_war_of_the_last_crowns.md`: the opening of the quoted text of `zin_einar.98`.

## Validation run

- `node --test tools/content/events_world.test.mjs`: 43 of 43 pass (it builds the lore, Einar and last-war namespaces from the data in memory, checks banned words, the Kusven rule and the two-paragraph rule of the openers).
- `node --test tools/content/events_mech_war.test.mjs`, `mech_east.test.mjs`, `mech_long_ice.test.mjs`, `events_mech.test.mjs`, `story_ai.test.mjs`, `mech_einar_watch.test.mjs`: all pass.
- `node --test tools/content/mech_journey.test.mjs`: 50 pass and 1 fail, `Afrit is named only in the hub variants...`, at line 208, which requires `[zin_loc_einar]` in `zin_glo.21.d`.
That failure is not from this change: the text at HEAD names the heir only as `[zin_loc_einar_start]`, which the assertion never matched, and the new text keeps the same token.
- Not run: the content build, any renderer, the game.
The built localisation and the event window layout still show the old text until the next build and apply.

## Canon and wording notes

- No canon conflict found in the texts as they stood.
No lore, name, date or number was added.
Einar is the only form of the name used (`[zin_loc_einar]`, `[zin_loc_einar_start]`).
- `zin_lore.220.d`: "Seals, Censers, Whispers and Relics" became "Seals, Censers, Whispers, Relics" so that the line fits, and the sentence about the lesser artifacts gathered by 4A 1700 is dropped.
That sentence is a canon fact of the Council's record, so if the owner wants it back another cut is needed.
- `zin_lore.12.d` lost "the volcano country" and "inner" in "inner Dark Lands".
- `zin_lore.1.d` to `.14.d` still leave out a few details the source had: in `.1` that none of the dominions has said so to the King's face, in `.2` the Lost Cause as a rival and the eastern courts as a reserve, in `.4` that the kingdoms of men always divide and their time is passing, in `.6` "Men break alliances", in `.8` "Isengard is the enemy"; the old and new text of each is below so the owner can pick what to restore.
- `zin_glo.21.d`: the clause "and the intruder was behind him" was cut, the rest of the scene is intact.
- `zin_einar.98.d`: "though he could not see them all clearly" was cut, the dialogue is untouched.
No sourced or attributed quotation is in any of the 29 texts; the speech in `zin_einar.98.d` and `zin_glo.22.d` is in-world dialogue and is unchanged word for word.
- Style: no em dash and no semicolon in the new text (the old `zin_lore.220.d` had one semicolon).
British spelling kept.

## Old and new wording

### `zin_lore.1.d`

Old:

```text
For seventeen centuries the Middle Kingdom has known peace. The Golden King is in the nineteenth year of his reign. The Oath's dominions grumble at his taxes, and the Golden Court sells what it likes: a judgeship to the highest bidder, a charter to the next.

The peace is permanent, the court says. The Deliverer protects the crown, and the temples are full. Volgan is a legend told to children, and the dominions will obey, as they always have.

The King wants glory and gold, and a triumph for his Lost Cause. The court wants offices. The dominions want lower taxes, and none of them has said so to the King's face.
```

New:

```text
For seventeen centuries the Middle Kingdom has known peace. The Golden King is in the nineteenth year of his reign, and his court sells judgeships and charters to the highest bidder. The dominions grumble at his taxes. The court calls the peace permanent, the Deliverer guards the crown, and Volgan is a tale for children.
The King wants glory and gold for his Lost Cause.
```

### `zin_lore.2.d`

Old:

```text
The hermitage of the Zilin Hills holds three valleys and almost no army. Its strength is the pilgrims, couriers and confessors who pass through it to every court in Aoaz, and the bread that the Houses of the First Light give away at every gate. You are Afrit. The world knows you as $zin_name_aurevan$ the Deliverer.

The Golden King is a liability, the Council believes. The Lost Cause could become a rival seat of power, and the dominions grumble where they should be grateful. The Council judged so in 4A 1746, in the room where the Council judges.

You mean to take Aenor's crown openly, to keep the eastern courts as a reserve against the day it is needed, and one day to hold Glo.
```

New:

```text
The hermitage of the Zilin Hills holds three valleys and almost no army. Its strength is its pilgrims, couriers and confessors, and the bread the Houses of the First Light give out at every gate. You are Afrit, $zin_name_aurevan$ the Deliverer. In 4A 1746 the Council judged the Golden King a liability.
You mean to take Aenor's crown openly, and one day hold Glo.
```

### `zin_lore.3.d`

Old:

```text
Lerendor's fleets guard the Narrow Strait, and its king still calls himself king of both Leren crowns, though a White King has ruled the snow country from Eilpeel since the Sundering of 4A 1698. The ships of the strait have kept the water for twelve generations, and the harbour-masters of Sonargur can tell a Leren keel from an Aenoran one by the sound of the oars.

Aenor despises the North. The toll of 4A 1716 proves it, and the court at Sonargur has not forgotten the shape of that insult. The treaty serves Parim, the lords say, and Parim has never once thanked the sea that guards it.

You may honour the Treaty of the Narrow Strait, break it, or bend it into Leren mastery of the strait. The North remembers either way.
```

New:

```text
Lerendor's fleets guard the Narrow Strait, and its king still calls himself king of both Leren crowns, though a White King has ruled the snow country from Eilpeel since the Sundering of 4A 1698. Aenor despises the North, and Sonargur remembers the toll of 4A 1716.
You may honour the Treaty of the Narrow Strait, break it, or bend it into Leren mastery of the strait.
```

### `zin_lore.4.d`

Old:

```text
Behind the storms and the heat of the Ember Lands, the hosts drill where no ship can see. Demon, Dolon and Nezer are sworn to you, and the storm-wall that keeps strangers out has kept your people in for a hundred years.

The kingdoms of men always divide. Their time is passing, and they have not noticed. They have forgotten Dardan the way a man forgets a wound that has stopped hurting.

You mean to retake Mirolon, to march north, and to possess the green crystal of the north.
```

New:

```text
Behind the storms and heat of the Ember Lands the hosts drill where no ship can see. Demon, Dolon and Nezer are sworn to you, and the storm-wall that kept strangers out has kept your people in for a hundred years. The kingdoms of men have forgotten Dardan like an old wound.
You mean to retake Mirolon, march north and claim the green crystal of the north.
```

### `zin_lore.5.d`

Old:

```text
The black north is silent. The dead walk the wastes, and the islands of the Kusmeel lie dark. The tide comes in and goes out. Nothing on the shore looks at it.

No one in Aoaz can say what the north believes. The Leren sailors still frighten their children home before dark with the winter tale of Kusven, the grave-wind who serves the Old God of Death.

It grows, very slowly.
```

New:

```text
The black north is silent. The dead walk the wastes, and the islands of the Kusmeel lie dark. The tide comes in and goes out, and nothing on the shore looks at it. No one in Aoaz can say what the north believes. Leren sailors frighten their children before dark with the winter tale of Kusven, the grave-wind who serves the Old God of Death.
It grows, very slowly.
```

### `zin_lore.6.d`

Old:

```text
The oldest and most peaceful of the elven realms is ruled by its council of houses, which has not once in a thousand years taken a decision in less than a season. The Great Wall keeps the kings of men on their side of it, and the dragons of Dragon Mountain on theirs.

Men break alliances. The Elven Refusal still stands. The Wall keeps the peace, and the peace is worth keeping.

The woods mean to stay apart, to keep the dragons safe, and to keep the Wall a customs line and not a border of war.
```

New:

```text
The oldest and most peaceful of the elven realms is ruled by a council of houses that has taken a season to decide anything for a thousand years. The Great Wall keeps the kings of men and the dragons of Dragon Mountain on their own sides. The Elven Refusal stands.
The woods mean to stay apart, keep the dragons safe, and keep the Wall a customs line, not a border of war.
```

### `zin_lore.7.d`

Old:

```text
High Lord Lerion, who fought at Dardan, keeps his ancient court among the realms of the Lands of the Sun. The young ones come to hear him speak of it on feast days, and go away quieter than they came.

Human kings turn common victories into dominion, he has said. Still, Aoaz's fate is not a matter that a king may stop caring about because he is tired.

Gala means to keep its memory, and its distance.
```

New:

```text
High Lord Lerion, who fought at Dardan, keeps his ancient court in the Lands of the Sun. The young come on feast days to hear him speak of it, and go away quieter than they came. Human kings turn common victories into dominion, he has said, yet no king may stop caring for Aoaz because he is tired.
Gala means to keep its memory, and its distance.
```

### `zin_lore.8.d`

Old:

```text
The Winter Crown rules the frozen interior and the western ports. Horidor stands with it in the Kept Fire; Isengard stands against it, and has stood against it since the year Coldor's first king was crowned.

Isengard is the enemy. The Cold Lands are a world of their own, and the rest of Aoaz is a rumour that comes in through the harbours with the grain.

You mean to bring Isengard to heel and to hold the Kept Fire together.
```

New:

```text
The Winter Crown rules the frozen interior and the western ports. Horidor stands with it in the Kept Fire. Isengard has stood against it since Coldor's first king was crowned. The Cold Lands are a world of their own, and the rest of Aoaz is a rumour that comes in with the grain.
You mean to bring Isengard to heel and hold the Kept Fire together.
```

### `zin_lore.9.d`

Old:

```text
Noris holds the Salt Road and the desert, and leads the Eighth Well with Gondolin. The camel-riders of the dunes pay their tithe in salt, and the caravan-masters of Furvior keep their ledgers in three scripts.

Stabilo is the rival that matters. Aenor is a distant market, rich and badly governed, and the only thing the Deliverer's friends have ever asked of Noris is hospitality.

You mean to own the caravan roads.
```

New:

```text
Noris holds the Salt Road and the desert, and leads the Eighth Well with Gondolin. The camel-riders pay their tithe in salt, and the caravan-masters of Furvior keep their ledgers in three scripts. Stabilo is the rival that matters. Aenor is a distant market, rich and badly governed, and the Deliverer's friends ask only hospitality.
You mean to own the caravan roads.
```

### `zin_lore.10.d`

Old:

```text
Stabilo's merchant princes rule from Postondoroth and lead the Bronze Ox with Drak. Their fleets of river-barges go down the river with the spring floods, and their agents sit in every market between the Rift and the southern dunes.

Noris is the rival that matters. The gold road and the salt road have been one road in the minds of two courts for as long as either has had a court.

You mean to win the southern trade routes.
```

New:

```text
Stabilo's merchant princes rule from Postondoroth and lead the Bronze Ox with Drak. Their river-barges go down with the spring floods, and their agents sit in every market between the Rift and the southern dunes. Noris is the rival that matters. Two courts have taken the gold road and the salt road for one road since either had a court.
You mean to win the southern trade routes.
```

### `zin_lore.11.d`

Old:

```text
After fifty years of war with Girdon, Gunwaith keeps the Truce of the Grey Ford, signed three years ago. The clans have put their swords on the rafters, and the lawspeakers are busy for the first time in a generation with disputes about cattle.

The truce is fragile. Aenor once tried to rule the West, and it still taxes the West through its tariffs, which is an older grievance than the feud with Girdon.

You want peace at home, lower tariffs, and the old claims of Parim buried for good.
```

New:

```text
After fifty years of war with Girdon, Gunwaith keeps the Truce of the Grey Ford, signed three years ago. The clans have hung their swords on the rafters, and the lawspeakers judge cattle disputes for the first time in a generation. The truce is fragile, and Aenor still taxes the West by tariff.
You want peace at home, lower tariffs and the old claims of Parim buried for good.
```

### `zin_lore.12.d`

Old:

```text
The King rules the inner Dark Lands from the black hall of Cocanoor, as he has since dark magic took him, and his name is not spoken. Beneath him the fire-clans of the volcano country gave up their quarrels three hundred years ago for the pleasure of making them with someone else, and they march as his host under a Warking of their own. Dondor and its Hearth-Iron stand in the way.

The Dark Lands should be one kingdom, and the kingdom is yours. Every clan that sends its sons to the Warking's march is a clan that does not send them to a rival.

You mean to subdue Dondor and the free holds.
```

New:

```text
The King, whose name none speaks, has ruled the Dark Lands from the black hall of Cocanoor since dark magic took him. The fire-clans, at peace for three centuries, march as his host under their own Warking. Dondor and its Hearth-Iron stand in the way. The Dark Lands should be one kingdom, and it is yours.
You mean to subdue Dondor and the free holds.
```

### `zin_lore.13.d`

Old:

```text
Mirolon is free again, long after Volgan took it in the First Age. Its wardens watch the passes to the south and write the names of their dead on the wall of the pass-house, four hundred years of them in stone.

Volgan is arming. Mirolon has told Parim so for twelve years, and Parim has sent a scholar to look at the maps. Nobody in the north will listen.

You mean to hold the passes and to win allies, and to see to it that the second goes faster than the first.
```

New:

```text
Mirolon is free again, long after Volgan took it in the First Age. Its wardens watch the southern passes and carve the dead's names on the pass-house wall, four centuries of them. Volgan is arming. Mirolon has told Parim for twelve years, and Parim sent a scholar to see the maps.
You mean to hold the passes and win allies, the second faster than the first.
```

### `zin_lore.14.d`

Old:

```text
Dondor holds the northern Dark Lands with Belonton's help in the Hearth-Iron. Its beacon-towers stand a day's march apart along the whole border, and its levies drill on market days whatever the weather.

Goldoroth is the danger. Its warlord is patient, and patient warlords are the worst kind.

You mean to survive Goldoroth, and to make sure that surviving does not become a habit.
```

New:

```text
Dondor holds the northern Dark Lands with Belonton's help in the Hearth-Iron. Its beacon-towers stand a day's march apart along the whole border, and its levies drill on market days whatever the weather. Goldoroth is the danger, and its warlord is patient.
You mean to survive Goldoroth, and to make sure that surviving does not become a habit.
```

### `zin_lore.220.d`

Old:

```text
The Council's record lies open on the table of the room where the Council sits. At the end of the Third Age Afrit shielded the people at the fall of Elzon, and was hailed the Deliverer. In 4A 1 he was acclaimed in the open under the name Aurevan. Some time after the Thousand-Year Jubilee the Council took its four seats: Seals, Censers, Whispers and Relics.

The record goes on. Priests teach princes, and councillors rise by the god's favour. Kings reign; the Council governs. In 4A 1611 the thief returned from the Abyss with the Necklace, and was granted unending life. Between then and 4A 1700 the lesser artifacts were gathered. Not one name in the ledger has changed in three hundred years.
```

New:

```text
At the Third Age's end Afrit shielded the people at the fall of Elzon and was hailed the Deliverer. In 4A 1 he was acclaimed as Aurevan. After the Thousand-Year Jubilee the Council took four seats: Seals, Censers, Whispers, Relics.
In 4A 1611 the thief returned from the Abyss with the Necklace and was granted unending life. No name in the ledger has changed in three hundred years.
```

### `zin_glo.22.d`

Old:

```text
For many days [zin_loc_einar] kept the wardens' hours. He carried water, mended the lamp-stairs and sat by night with the herders' children. On the last evening the guardian called him to the throne. 'You came for no crown,' he said. 'That is why it may be yours.' He opened his own breast and laid in the stranger's hands a green stone that beat like a heart, and a blue sword beside it, and turned to dust.
```

New:

```text
For many days [zin_loc_einar] kept the wardens' hours, carrying water, mending the lamp-stairs and sitting by night with the herders' children. On the last evening the guardian called him to the throne. 'You came for no crown,' he said. 'That is why it may be yours.' Then he opened his own breast, laid in the stranger's hands a green stone that beat like a heart and a blue sword beside it, and turned to dust.
```

### `zin_east.46.desc`

Old:

```text
Our companies in the west were left behind when the eastern host broke apart, and they are camped among people who were their enemies a season ago. Now the stranger from the north has come back out of the sky on a dragon and is gathering everybody who will fight the dead, and our captains want to know whether they may march with him or should come home while there is still a road to come home by.
```

New:

```text
Our companies in the west were left behind when the eastern host broke apart, and they are camped among people who were their enemies a season ago. Now the stranger from the north has come back out of the sky on a dragon, gathering everyone who will fight the dead, and our captains ask whether they may march with him or should come home while a road remains.
```

### `zin_elves.51.desc`

Old:

```text
Word has come along the elven roads from the Middle Lands that Varner, the wizard of the Unbinding, is dead. The men who saw it say that he stood between them and the dead of the north with nothing but his wards, and held until there was nothing left of him to hold with. The elders have not agreed on what his passing means for the woods, though they agree that he should not have had to stand there alone.
```

New:

```text
Word has come along the elven roads from the Middle Lands that Varner, the wizard of the Unbinding, is dead. The men who saw it say he stood between them and the dead of the north with nothing but his wards, and held until nothing was left of him to hold with. The elders have not agreed what his passing means for the woods, but they agree he should not have had to stand there alone.
```

### `zin_elves.9.desc`

Old:

```text
Envoys of the Kingdom of Light have come up to the Wall with the new tolls of Parim in one hand and an offer in the other. The tolls on the elven roads will be lifted, they say, if the Houses of the First Light may raise their halls beside those roads, so that the pilgrims who walk them have somewhere to sleep that is not an elven grove. They are courteous about it, and they have brought gifts for the wardens' children.
```

New:

```text
Envoys of the Kingdom of Light have come up to the Wall with the new tolls of Parim in one hand and an offer in the other. The tolls on the elven roads will be lifted, they say, if the Houses of the First Light may raise halls beside them, so that pilgrims have somewhere to sleep that is not an elven grove. They are courteous about it, and they have brought gifts for the wardens' children.
```

### `zin_einar.239.d`

Old:

```text
A stranger and a handful of companions have come down out of the Kingson Pass at dawn, grey with frost and saying little. Our gate-wardens saw a light in the pass in the night, white as noon, and heard something in the mountains that none of them will describe. The stranger's companions say they were not alone under the mountains, and that the light at his breast is the only reason they are not still there. He is hurt.
```

New:

```text
A stranger and a few companions came down out of the Kingson Pass at dawn, grey with frost and saying little. In the night our gate-wardens saw a light in the pass, white as noon, and heard something in the mountains that none of them will describe. The companions say they were not alone under the mountains, and that the light at his breast is the only reason they are not still there. He is hurt.
```

### `zin_mistake.21.desc`

Old:

```text
The heir charged, and Kusven stopped him with one finger. He took the blue sword of Horos out of the heir's hand and crushed it into glittering shards, then caught him by the throat until the light in his armour dimmed. With what strength he had left the heir closed his hand on a shard of the broken blade and drove it into the servant's side, and because the shard still carried Glernaen's power, Kusven shook.
```

New:

```text
The heir charged, and Kusven stopped him with one finger. He took the blue sword of Horos from the heir's hand and crushed it into glittering shards, then caught him by the throat until the light in his armour dimmed. With his last strength the heir closed his hand on a shard and drove it into the servant's side, and because the shard still carried Glernaen's power, Kusven shook.
```

### `zin_afrit.20.desc`

Old:

```text
The Golden King is buried, the Thirty Days are over and the Faithful hold Parim. Merovan has ridden to the hermitage with the seals of the kingdom in a plain box, and he lays them on the table in front of you. A crown of Aenor is too small a thing now: the temples are ready to proclaim one kingdom under the One God, with Parim its first city. Or you may set a pliant boy on the throne and keep your hands where they have always been.
```

New:

```text
The Golden King is buried, the Thirty Days are over and the Faithful hold Parim. Merovan has ridden to the hermitage and lays the kingdom's seals before you in a plain box. A crown of Aenor is too small a thing: the temples are ready to proclaim one kingdom under the One God, Parim its first city. Or you may set a pliant boy on the throne and keep your hands where they have always been.
```

### `zin_afrit.21.desc`

Old:

```text
The temples of the Deliverer have proclaimed the Kingdom of Light: one realm of men under the One God, whose Chosen is Aurevan of the hermitage. The preachers say that the Twelve were never more than old stories, and that the glory of the First Men will return to those who kneel. Over every House of the First Light hangs the Auric, the star in its circle, and the bells rang for it from dawn until the evening prayer.
```

New:

```text
The temples of the Deliverer have proclaimed the Kingdom of Light: one realm of men under the One God, whose Chosen is Aurevan of the hermitage. The preachers say the Twelve were only old stories, and that the glory of the First Men will return to those who kneel. The Auric, the star in its circle, hangs over every House of the First Light, and bells rang for it from dawn to evening prayer.
```

### `zin_dark.80.desc`

Old:

```text
The fishermen of the northern strait will not put out after dark any more, because the boats that did came back empty or did not come back. Across the water the dead of the black north are on the move in their thousands, and some have already been found walking on our side, in the shallows below the cliffs, as though they had crossed the strait along the bottom. The old men of the shore have started saying the name from the winter tales again, Kusven, and nobody laughs at them now.
```

New:

```text
The fishermen of the northern strait no longer put out after dark, for the boats that did came back empty or not at all. Across the water the dead of the black north are moving in their thousands, and some have been found walking in the shallows below our cliffs, as though they had crossed the strait along the bottom. The old men of the shore tell the winter tales of Kusven again, and nobody laughs.
```

### `zin_einar.98.d`

Old:

```text
The heir did not wake. His friends say that his spirit went somewhere else. Through the green light at his breast the New Gods gathered about him, and he could not see them all clearly. Last came one whose voice he knew from the crystal: Glernaen, the New God of Power and Wisdom. “What will you do if you rise?” “I will return to them.” “Then carry what we can give. You may yet fall, and we cannot promise to raise you again.”
```

New:

```text
The heir did not wake, and his friends say his spirit went elsewhere. Through the green light at his breast the New Gods gathered about him. Last came one whose voice he knew from the crystal: Glernaen, the New God of Power and Wisdom. “What will you do if you rise?” “I will return to them.” “Then carry what we can give. You may yet fall, and we cannot promise to raise you again.”
```

### `zin_holds.2.d`

Old:

```text
The Tally-Master's ledgers are read to the court at the Thaw, as they are every year. Over the Long Dark [?zin_holds_dead_year|1] thousand of the Given died in the holds and were burned, [?zin_holds_run_year|1] thousand ran, and [?zin_holds_freed_year|1] thousand walked out with their tallies full. The southern crowns sent [?zin_holds_sent_year|1] thousand more over the Last Bridge. [?zin_holds_given|1] thousand remain. The fire-keepers listen to the number of the dead and say nothing, which the court has learned is how they speak loudest.
```

New:

```text
The Tally-Master reads his ledgers at the Thaw. Over the Long Dark [?zin_holds_dead_year|1] thousand of the Given died and were burned, [?zin_holds_run_year|1] thousand ran, and [?zin_holds_freed_year|1] thousand walked out with their tallies full. The southern crowns sent [?zin_holds_sent_year|1] thousand more over the Last Bridge, and [?zin_holds_given|1] thousand remain. The fire-keepers hear the dead counted and say nothing, which is how they speak loudest.
```

### `zin_einar.88.d`

Old:

```text
The bearer asks the Keeper of the Roosts for a dragon that will fly with him by its own choice, as an ally and not a servant. Dragons are not lent. The elders say so, and then look at each other, and then look at the green light. Above them on the high ledge, Sulvar has watched the bearer since he climbed the mountain. The keepers are of Aen's blood, a branch of his line lost in the mountains long ago, and only such blood can ask a dragon for anything.
```

New:

```text
The bearer asks the Keeper of the Roosts for a dragon that will fly with him by its own choice, as an ally, not a servant. Dragons are not lent, the elders say, and look at each other, and at the green light. From the high ledge, Sulvar has watched the bearer since he climbed the mountain. The keepers are of Aen's blood, a lost branch of his line, and only such blood can ask a dragon.
```

### `zin_glo.21.d`

Old:

```text
It is told in Mp'E, and nowhere else with certainty. The guardian took the intruder in both hands, and the intruder was behind him, and a blade went into the back of the guardian's neck. [zin_loc_einar_start] came up the stair and struck the intruder, and the intruder was gone, as through a door that is not in the wall. The guardian knelt. He spoke to the stranger for a long while, quietly. Then he opened his own breast and laid in the stranger's hands a green stone that beat like a heart, and a blue sword beside it, and was dust.
```

New:

```text
It is told in Mp'E, and nowhere else for certain. The guardian took the intruder in both hands, and a blade went into the back of his neck. [zin_loc_einar_start] came and struck the intruder, who vanished as through a door not in the wall. The guardian knelt and spoke long to the stranger, then opened his breast, laid in his hands a green stone that beat like a heart and a blue sword beside it, and was dust.
```

### `zin_afrit.10.desc`

Old:

```text
Merovan, Keeper of the Seals, has come up from Parim to the hermitage, and he sits with Ilvane the High Confessor and Corvel, Master of Couriers, in the cold room behind the reliquary. They put before you again the judgement the Council reached two years ago: the Golden King's taxes anger the dominions, and his league of crowns could grow into a seat of power that answers to no temple. Merovan believes the King can still be taught to drink less and sign more, but Ilvane does not, and neither, Afrit, do you.
```

New:

```text
Merovan, Keeper of the Seals, has come from Parim to sit with Ilvane the High Confessor and Corvel, Master of Couriers. They repeat the Council's judgement of two years ago: the Golden King's taxes anger the dominions, and his league of crowns could become a power beyond the temples. Merovan thinks the King can be taught to drink less and sign more. Ilvane does not, nor do you, Afrit.
```

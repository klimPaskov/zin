# Noris's rework: build notes

The build of the approved plan (`plan.md`) as restructured by `restructure_addendum.md` (owner answers 316, 323 and 401; the lead's rulings for Aenor, Coldor and Mirolon applied unchanged). Built by the focus lane on 4 December 2026.

## What is built

- **The tree** (`docs/design/focus/noris.json`): 248 focuses, 23 spirits and 99 events.
  - The trunk holds 8 focuses and the thirteen Fourth Age routes 200 (addendum section 3), so the Fourth Age alone holds 208.
  - The Fifth Age band holds 40 focuses behind `allow_branch` on `zin_noris_fifth_age_open`, repeated in `available`.
  - Ten rows wait on realms not yet on the roster (below), so 238 focuses compile today: 200 of the Fourth Age and 38 of the band.
  - The route sources are in the lane's scratch area (`noris/r1.mjs` to `r5.mjs`, `extras.mjs`, assembled by `assemble.mjs`); the design file is the source of truth from here on.
- **The spec** (`docs/specs/05_focus_trees/major/noris.md`): the tables are generated from the design (one row per focus with its position, days, effects and AI), the decisions table from the staged decisions, and the prose by hand.
- **Mechanics** (`tools/content/modules/noris_rework.mjs`, `lib/noris_rework_mech.mjs`, tuning in `data/noris_rework.json`):
  - The Gourd and the Lance is a balance of power built by the shared `lib/rework_bop.mjs` (`common/bop/zin_gourd_and_lance.txt`). Three crises fire on entering an end range, and a war declared while the Gourd is not filled moves the hall toward the Lance (`zin_gourd_war_declared` on `on_declare_war`).
  - The Oath of the Wells marks the eastern well states open, lidded or dry (`zin_noris_wells_survey`). A lid set by Noris itself fires *The Oath Broken*. The monthly tick opens every lidded well Noris controls unless the oath is broken.
  - The Under-Channels: Thirst is a state dynamic modifier for 120 days; the channels can be cut, mended, guarded and mapped.
  - The first-day neighbours: the treaty or its refusal with Stabilo, the water-money, Mostok's riders, Drak's departure and the matches with Mostok and Naamis.
  - The hall's four seats and Rider-General Tumo are court characters of `data/world/characters/east_lands.json`, so the build's late-character pass recruits them in history and moves them in play.
  - The Saddlers of Ushqaar join the workshops of `data/institutions_craft.json`, opened by `zin_noris_open_saddlers`.
  - The Eighth Well's faction goal is `common/factions/goals/zin_noris_rework.txt`.
- **Decisions** (`lib/noris_rework_decisions.mjs`): 45 decisions and one mission in eight categories, each opened by a flag its focus sets. The Great Caravan and the Thunder Salt are timed decisions that pay on taking (a selectable mission with `available = always = no` never runs its complete effect). Break the Lid and Ride into the Red Sand are border wars on the Mirolon precedent.
- **Every focus does something real.** The reward-substance check (`checks/focus_substance.mjs` over the scratch build) reads all 238 compiled focuses as substantive. The 31 it first called generic each gained a reader in the rework's decisions, events or monthly tick, and their tooltips say what changes. Two of them had promised what nothing delivered and are now wired: *The Host of Noris* doubles a muster under the filled Gourd, and *The Shelter of the Sands* lets the Water-Judges take a court that leans 50 under Noris's guarantee.
- **Every turn leaves a mark.** The focus-tree audit (`focus_audit.md`) found eleven turn flags that nothing read; each now changes a decision, the invitation into the Eighth Well or the monthly tick, and the focus says so (the audit's disposition lists them). *The Oaths of the Tents* and *The Wells behind Us* now do what their tooltips promised. The AI audit (`ai_audit.md`) changed no weight; its disposition gives the reasons.

## Layout

The owner rejected the first layout (answer 407): long lines, no symmetry, paths that felt random. It had passed the inspector after a width-capped annealing search, which made the tree tall (52 by 36) and tangled (87 links ran more than 2 rows). The tree was redone in two steps.

### The route logic first

Each route is a short story, and a line stays only when it is part of that story. A line that crossed into another route became an `available` condition, or it was dropped where the branch that tells the story already leads there.

- **The Hall** (the Seven Keepers): the keepers raise the Gourd-Bearers; the Bearers keep their book or claim their refusal; the hall answers with the Keeper's Seal or the Tent Moot, each with two reforms; whichever rule stands, *One Gourd, Seven Tribes* follows from any of the four, and from it come the succession at the Seven Wells, the ears in the north (*A Lie Goes North*), the caravan broker and the Council of the Sands.
- **The Eighth Well**: the Harbour-Mothers vote and swear; the envoys go to the eastern courts; any of them opens the Eighth Well, open or closed; the league's levies make Noris first among the eastern crowns, the banner goes over the sands and the Eighth Well is crowned (with the Harbour Watch kept, as a condition).
- **Temples and Gold**: welcome the generous friends or count their gold; either way Stravio's deeds are learned, the debtors counted and the priests overheard; faith and treasury are weighed, the houses kept under the oath or the temples owe the wells nothing.
- **The Register of Wells**: the oath is carried east or kept at home; the Water-Judges, the lids answered, the wells of the basin, and the oath ends in *No Man Owns the Water*.
- **The Under-Channels**: the diggers and the lids of old; sappers, the thirst of forts, the saltpetre seams and the drowned shaft; the tithe, the maps and the long channel.
- **The Strange Neighbours**: each neighbour bought, sworn or fought (the Turns, the night passage, the lava paths, the gold heaps), and any of those ends bind the neighbours.
- **The Oasis-Keepers**: into the deep sand and the well-diggers; the oases chartered, the charter courts and the oasis road.
- **The War of the Seven Wells**: the riders, the caravans struck, Mostok weighed; the bronze lids, then the Treaty on the Wells or the Axe; the peace of the Seven Wells.
- **The Riders**: the camel companies and Rider-General Tumo; the Lance Schools or the Gourd's Host; the Long Ride, the Indigo Guard and the Ride; the Host of Noris; the war council closes the roads to Stabilo, the coalition is answered, the Gold Road seized and the Caravan Peace weighed at Taqqal.
- **The Caravan Roads**: the Salt Road, the master of caravans and the rift road; the road lords and the gold road undercut; the masters of the charters send out the Great Caravan and choose the Road-Oath or the Toll War; Ushqaar becomes Queen of Roads and the roads hold their moot.
- **The Seven Tribes**: each tribe is heard under its line; once the last tribe of a line is heard the channels are sworn, and the tribes ride as one.
- **The Question of the East** is a chapter of its own: any of the three ways to the East's crown opens it (the Council of the Sands, First among the Eastern Crowns, Ushqaar Queen of Roads), with no line across the tree. The keepers weigh the king; the Sword kneels and rides west, the Shield holds the ports, aids the groves and breaks the coalition, the High King closes both his roads at the crown before the East bends or the god-king is refused.
- **The Fifth Age** band: once the age opens (*The Age after the Lamp* done and the age's gate), each story ending stands as its own root in the band row; the Lamp's Heirs, the High King's Moot, the Night Raids, Foreign Sails at Naamis and the Warm Decade stay under the Age after the Lamp.

Lines cut or moved (prerequisite before the arrow, after it):
- *The Question of the East*: the three crossing lines become its `available` (any of the three ways).
- *The Eighth Well Crowned*: the line from the Harbour Watch becomes an `available` condition; *The Banner over the Sands* keeps the line.
- *One Gourd, Seven Tribes*: any of the four reforms; *The Succession of the Wells*, *A Lie Goes North* and *The Caravan Broker* follow it instead of each pairing two reforms across the Seal and the Moot (twelve merged bars gone).
- *The Seven Channels Sworn*: any of the four last tribes, with the tribes-heard count in `available`.
- One line each, the story's own: *Close the Roads to Stabilo* (the war council), *The Gourd-Bearers* (the Seven Keepers), *First among the Eastern Crowns* (the league's levies), *The Indigo Guard* (the Long Ride), *The War of the Lids Remembered* (the lids of old), *The Channel Tithe* (the sappers), *The Drowned Shaft* (the saltpetre seams), *The Garden in the Sands* (Baarzuun), *No Man Owns the Water* (the gourd and the well), *The Hall Without Walls* (the succession), *Aid to the Elder Groves* (the rift ports), *Break the Coalition* (the first of the free crowns), *The Great Caravan* (the masters of the charters), *No God-King in the East* (the crown).
- *The Crown of the High King*: the protectorate or the High King's due, so both roads meet at the crown.

The second pass (the lead's review of the sideways rule: solid bars at most about 8 columns, dotted joins only between neighbours, route heads on one top row as roots) moved the openers of whole chapters into `available`:
- the Seven Keepers, the War of the Seven Wells and the Gathering of the Clans stand on the top row and ask for *The Desert Throne*;
- the six routes of the Oath (the Treaty, Temples and Gold, the Register of Wells, the Under-Channels, the Strange Neighbours, the Oasis-Keepers) stand on the top row and ask for *The Wells of the South*;
- *The Host of Noris* stands in the band row and asks for *Masters of the Desert War* besides its war condition;
- *The Free East* hangs under *Against the Eastern Throne* alone and asks for *Break the Coalition* or *Free Riders for the Coalition* in `available`; before, any of the three opened it, so the Free East now needs the throne opposed as well;
- the Register's tail is one chain: *The Oath Sworn Again* follows *The Poisoned Well* (before: the wells of the basin or the lids answered), and *The Gourd and the Well* follows the Oath sworn again (before: the Oath or the Dry Years).
- *The Oasis Road* hangs under *The Oasis-Keepers*, the focus every way to it passes through, and asks for the Oasis Charters or the South Lands' Courts in `available` (an 8-column dotted join before).

A search over the cut tree finds every compiled focus reachable under its exclusions.

### The blocks

The third pass (owner answer 410, 4 Dec: too many separate branches, the focuses should be more connected) hangs the routes from five trunks instead of eighteen free-standing blocks. The Hall of Running Water carries the court and the clans (the Seven Keepers; the Gathering at the Seven Wells, with the Strange Neighbours under it). The Oath of the Wells, which asks for the Hall in `available`, carries the water (the Register of Wells, the Under-Channels, the Oasis-Keepers). The War of the Seven Wells carries the league (the Eighth Well, with Temples and Gold under it) and the Host of Noris under the Masters of the Sand War. In the lower band the Age after the Lamp carries every Fifth Age chapter under the Age focus that tells its story (the Refugees at the Wells and the Client's Road under the Lamp's Heirs, the Weighed Peace under the High King's Moot, the Lamp's Eastern War under the Night Raids, the Thunder Salt under Foreign Sails at Naamis), and the Question of the East stands beside it. A chapter that hangs from a trunk keeps its own conditions in `available`. The Keepers Renewed, which asks for the Wells after the Lamp or the Roads Rebuilt, stands under the Roads Rebuilt with both ways in `available`, so no dotted join runs across the block. Root blocks: 18 before, 5 after; widest solid bar 23 columns (the Gathering over the Strange Neighbours and the tribes), longest bare run on any bar 12 columns, dotted 6; longest line 2 rows, 12 columns; every parent within 1 column of its own children; canvas 102 x 19.


`tools/focus_layout/blocks.mjs` lays the tree out from the recipe `layout.json` (beside these notes): every route one block under its parent, the parent centred over its direct children, siblings two columns apart on one row, each join centred between the branches it joins. Ten chapters stand side by side on the top row, the Desert Throne and the Wells of the South among them; exclusive heads stand side by side two columns apart under a parent centred over them (`tight`: the Keepers Weigh the King's three ways, the Register's two oaths, Temples and Gold's welcome or count), and their subtrees fan out below. Joins are placed after their parent's direct blocks, centred between their live members (`joinsCentred`). One band row (row 11) holds the Question of the East and the Host of Noris in its centre and the Fifth Age's endings on either side, packed and centred under the tree; the Fifth Age's roots stay hidden until the age opens. The pending rows stand at the ends of their parents' rows, so today's form stays centred; when roster v2 compiles them the layout runs again.

The numbers, measured by the same script on each tree (vanilla positions resolved):

| Tree | Canvas | Longest line | Directly under the parent | Balance (mean and worst offset of a parent from its children's centre, columns) |
| --- | --- | --- | --- | --- |
| Germany | 148 x 20 | 8 rows, 22 columns | 78% | 1.08, 11 |
| Soviet Union | 127 x 18 | 4 rows, 33 columns | 82% | 0.99, 12.5 |
| France | 84 x 14 | 3 rows, 14 columns | 94% | 0.76, 7 |
| Aenor | 78 x 29 | 10 rows, 65 columns | 77% | 2.23, 32.5 |
| Noris, rejected | 52 x 35 | 8 rows, 18 columns | 49% | 1.17, 5 |
| Noris, first block layout (238) | 110 x 19 | 2 rows, 49 columns | 89% | 0.35, 3 |
| Noris, today's form (238) | 110 x 19 | 2 rows, 9 columns | 97% | 0.41, 6 |
| Noris, full design (248) | 110 x 19 | 2 rows, 9 columns | 97% | 0.43, 6 |

- No line runs more than 2 rows. Before the second pass the widest bars ran 98, 55, 33 and 19 columns; today's form has four bars over 8 columns, the widest 10 (the Age after the Lamp over its five endings, the Strange Neighbours, the Shield of the East, the Gathering), and the full design's widest is 13 (a pending ending at a row end). The widest dotted join spans 6 columns, no row has a hole, and no chapter is a single focus.
- `hoi4.focus_inspect` and `hoi4.focus_render` on today's form and on the full design: verdict *pass*, every metric in range. No connector passes through a plaque, none cross, and 2 pairs share a bar (the lids answered and the poisoned well).
- The render (game view, with the plaques' names) is checked at full size and zoomed out; every focus has a badge (the catalog's until the assets lane draws Noris's set). The renderer draws the exclusive marks but not the exclusive line (a tool fault, with the tools lead); the review renders add it in the render stage only, between each pair's marks. The Shield of the East and the High King of the Sands exclude each other across the Deliverer's Sword, so the game draws that pair's mark behind the middle plaque.
- The focus compiler run alone (`new Staged()`, without the build's other modules) used to refuse Noris: the 94 effects and 7 triggers the Noris module writes were not in a registry it reads, and eight conditions (five flags, one global flag, two variables) had no sentence. `data/focus_registry_noris_rework.json` lists the module's names (a test keeps it to names the module writes), and `data/focus_conditions.json` has the eight sentences (193a47210).

## Pending rows (`tools/content/data/noris_places.json`)

Ten focuses and their events wait on a realm that is not on today's roster. Each compiles in when roster v2 gives the realm a tag.
- Rakhud: Rakhud's Guides, The Red Well, Guides of Both Sides, The Red Well Holds the Crossing.
- Shaarud: The Melt of the Sheds, Never an Eighth Tribe, The Snow-Sheds, Ice for the Saraun, The Warm Decade.
- Stravio: Take the Deeds.

## The build's later steps, dry-run on a scratch copy

The applied build with Noris's new files laid over it passed the late gates for everything Noris writes:
- decision conditions: every flag and variable a Noris decision reads has a sentence (`data/decision_conditions.json`, nine flags and three variables added);
- focus and decision tooltips, flag setters, event guards, event options and retired names: no Noris problem;
- the band reads the story endings and the date, not `zin_pp_fifth_age`, as Aenor's, Coldor's and Mirolon's do;
- the achievement *One East, No False God* reads `zin_noris_one_east_under_ushqaar` (the focus was renamed from `one_east_under_furvior`);
- news reach: no Noris event is major news, so none needs a row;
- no `<=` or `>=` and no BOM in the script files.

The engine-forms gate reads six in-play recruitments in the raw rework, which the late-character pass rewrites in a full build (above).

## Not done here

- The art files keyed by the old focus and spirit names (`data/focus_art_cells.json`, `data/idea_art_cells.json`, `data/ui/icon_registry.json`, `data/ui/icon_shares.json`) still list 31 cut or renamed focuses and 7 removed spirits. They belong to the assets lane and are handed over with the asset needs below.
- A full build and the in-game check are the build lane's.

## Asset needs (to the assets lead)

- **Focus badges:** the tree uses 83 catalog icons for 248 focuses (the most used: rune stone 9, broken chain 7, coin chest 7, alms bread 7). The badges paused by answer 287 can be planned now, in Aenor's cut-out style only, by route: the trunk, the thirteen routes of addendum section 3 and the six band groups.
- **Event pictures:** 60 of the 99 tree events show a generic picture (24 wilds, 22 court, 7 sea, 6 war, 1 peace). The scenes that would carry most: the wells and lids (the Lids of Bronze, the Lids of Old, the Register of Wells, the Water-Money), the channels (the Channel-Diggers, the Drowned Shaft, Sappers in the Shafts, the Siege of 2A 1188), the hall and the tribes (the Keeper's Decree, the Bearers' Refusal, Unrest in the Tents, the Clans Ride as One), the strange neighbours (the Turns, the Lava Paths, Safe Passage by Night, the Gold Heaps, the Kaar Walk North), Naamis's harbours (the Harbour-Mothers' Vote, Foreign Sails, the Empty Place), the Question of the East (the Question, the Crown of the High King, the Governors' Vote) and the Thunder Salt (the White Crust).
- **Decisions:** the 45 decisions and 8 categories use catalog seals and pictures; none is missing.

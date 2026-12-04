# Shared tree: the goblin warrens

**Status:** Proposed. Written on 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, Kinds) and wave W4a (`docs/design/stage2/focus_kinds_a.md`, section 3). Every focus, spirit, event, name and number below that is not cited to the vault, the roster or an owner decision is proposed lore and design, like the peoples' own `roots`; nothing here is canon until the owner adopts it. **Tier:** shared (40 to 70 focuses); 54 focuses. **Data:** `docs/design/focus/shared_warrens.json`. **Plate subjects:** `tools/content/data/focus_art_subjects_kinds_a/warrens.json`.

## Purpose

One focus tree for the five small free warrens of the goblin kind: **Glimzit** and **Burndrik** (behaviour T, traders and guides) and **Duskit**, **Krittik** and **The Lunts** (behaviour R, raiders). Burrikkrit (the hobgoblin king's realm, `regional_burrikkrit`), Glimkit and Burnikit keep their own trees; this tree is Burrikkrit's sibling and repeats none of its focuses, spirits, names or events. Where Burrikkrit is a kingdom with a throne-cave, a succession by size, a truce with the dwarves and a hoard, these are warrens without a king: each obeys its cleverest goblin or its luckiest one, keeps a lamp, scratches its sums on a tunnel wall, rides wurghs where it has them and sells what a goblin can sell, which is salt, tallow, maps and a way through the dark. The goblins are funny, superstitious and dangerous, and the text laughs with them and never at the player.

The tree is about **luck**. A warren believes in its fortune and acts on the belief: it fights and haggles better when the omens are good and it sulks, quarrels and scapegoats when they are bad. The count is a real variable with real limits that the player's choices shape, and four branches (omens or tallies, the map or the maze, the saddle or the spring, the hired band or the lamp nobody borrows) each end in a lasting change of how the realm plays.

| Item | Value |
| --- | --- |
| Tree id | `shared_warrens` (focus ids `zin_shared_warrens_<key>`) |
| Tier | shared; `kinds: ["goblins"]`, `countries: []` |
| Realms served | Glimzit (GLM, T, western Coldor glens), Duskit (DUS, R, by the Path of Dark), Krittik (KRT, R, east end of the Mirolon Mountains), Burndrik (BUD, T, hot springs above the Hot Lake), The Lunts (LUN, R, Hol's Great Volcano); all five are roster additions of the people `goblins` |
| Focuses | 54 in the file; a realm sees 38 (see Design) |
| Columns, rows | 0 to 27, 0 to 12 |
| Events | namespace `zin_shared_warrens`, ids 1 to 7 (7 is hidden: it gives the lamp's and the saddle's spirits back) |
| Spirits | 16: 12 lasting in four slots (at most 3 held at once) and 4 timed, which take the place of the lamp's or the saddle's spirit while they run |
| Scripted effects | `zin_shared_warrens_add_luck`, `zin_shared_warrens_check_streak`, `zin_shared_warrens_settle_luck`, `zin_shared_warrens_lamp_stage`, `_lamp_clear`, `_saddle_stage`, `_saddle_clear`, the four starters `_lamp_streak_good_120`, `_lamp_streak_bad_120`, `_lamp_bones_fall_true_180`, `_saddle_raid_season_180`, and the generated `zin_shared_warrens_opinion` |
| Scripted triggers | `zin_shared_warrens_luck_high`, `zin_shared_warrens_luck_low`, `zin_shared_warrens_is_raider`, `zin_shared_warrens_is_trader`, `zin_shared_warrens_lamp_free`, `zin_shared_warrens_saddle_free` |
| Opinion modifiers | 4 |
| AI strategies | 2, both conditional on a flag |

## Lore basis

- **Established:** goblins avoid the deep cold but hold sheltered valleys of the southern Cold Lands (owner, 24 October 2026); the hobgoblin king rules his own realm only (K22); goblins are a people of the warrens who are clever with tools and love gold and fine things, and the sun makes them drowsy and weak (bestiary 1.17); the kinds and behaviours of the five realms and the four branch names are K94 (`creature_realms.md`, Kinds row Goblin warrens).
- **Proposed in the dossiers (used here):** the Warren Luck, a lamp kept burning in every warren, a lamp gone out is a warren doomed, and the truth is usually that a warren whose lamp has gone out has lost its air (bestiary 1.17; `dark_lands.md`, `cold_lands.md`); the hot springs as "the mountain's breath", bathing in them as the goblins' one solemn rite, goblin tallow, traps and hot-spring salts as trade goods (`cold_lands.md`); Goblin Cant, whose script is the scratch-tally, quick scratches on tunnel walls, with nothing ever written to be kept (`docs/specs/02_lore/06_languages.md`, 3.19); wurghs as the goblins' surface mounts, with the warren kind of Burrikkrit and Burnikit and the shaggy kind of Glimkit (bestiary 1.7); the Path of Dark (`dark_lands.md`), the Mirolon passes and the wardens of Mirolon (`ember_lands.md`), the Hot Lake with its springs, salt pans and reed shallows (`east_lands.md`), Hol's Great Volcano, the isle folk's saying that it smokes when a ship is lost, and the warm slopes of Hol (`lands_of_the_sun.md`).
- **Proposed here:** every focus, spirit, event, opinion modifier, flag and number; the glimsnik and the other coined words; the luck count and its runs; the cleverest-or-luckiest choice of boss; the tally-wall; the white pup; the false map; the bathers and the holy springs; the Lunts' wurghs arriving by galley (the bestiary lists no wurgh habitat on the Sun isles, so the text gives the Lunts a story of their own and the spec records it as proposed); Krittik's smoke-pots; Duskit's path toll; the bands for hire. The text never says why the lamp matters beyond what the dossiers say, and every belief has a believer in the same sentence.

### The realms at the start

| Realm | Behaviour | Where | Origin focus | Sees (branch C or D) | Own variant of that branch |
| --- | --- | --- | --- | --- | --- |
| Glimzit | T | western Coldor glens, hot springs below the snowline | `the_warm_glens` | Hot-Spring Trade | `tallow_for_coldor` (Coldor buys tallow; non-aggression) |
| Duskit | R | the Path of Dark | `a_hole_on_the_path` | Wurgh Saddles | `a_toll_on_the_path` |
| Krittik | R | where the Mirolon Mountains run out | `the_end_of_the_mountains` | Wurgh Saddles | `smoke_in_the_mirolon_passes` (the wardens of Mirolon dislike it) |
| Burndrik | T | hot springs above the Hot Lake | `above_the_hot_lake` | Hot-Spring Trade | `salt_for_the_lake_cities` (Melmeq buys salt; non-aggression) |
| The Lunts | R | Hol's Great Volcano | `smoke_over_hol` | Wurgh Saddles | `galleys_and_wurghs` |

## Design

| Br. | Branch | Rows | Opens | Focuses | Role |
| --- | --- | --- | --- | ---: | --- |
| T | Trunk: Trim the Lamp, the boss fork | 0 to 1 | all | 3 | the luck count is set; the first real fork (cleverest or luckiest) reshapes the count's limits |
| O | Realm origins | 2 | one per realm (`allow_branch` by country) | 5 | where the warren lies; the realm's own opening reward |
| A | Warren Luck | 3 to 8 | all | 10 | omens or tallies; the lamp-reader; the unlucky one; feasts and ledgers; the lamp that outlasts the year |
| B | Traps and Tunnels | 3 to 7 | all | 9 | traps, the map, the sale or the maze, the warren nobody finds |
| C | Wurgh Saddles | 3 to 7 | raiders (Duskit, Krittik, The Lunts) | 11 | pens, the white pup, the season or the night, the realm's own raid, the riders come home |
| D | Hot-Spring Trade | 3 to 7 | traders (Glimzit, Burndrik) | 10 | the springs' custom, salt and tallow, bathers or holy springs, the realm's own buyer, the fair |
| E | The late reckoning | 9 to 12 | all | 6 | the bosses reckon the year; lamps for hire or a lamp nobody borrows; the luckiest warren |

One realm sees the trunk (3 focuses, one boss chosen), its own origin (1), Warren Luck (10), Traps and Tunnels (9), its raider or trader branch (9 of 11 or 9 of 10, because the other realms' variants are hidden) and the reckoning (6): 38 focuses. A hidden branch is hidden with `allow_branch` by country (an `or` of three countries for raiders, of two for traders), never by `is_subject`, and the reckoning needs one capstone out of the saddle branch or the trade branch in one OR group, so a hidden capstone never blocks a realm.

Fork pairs (declared on both focuses): `the_cleverest_goblin` and `the_luckiest_goblin`; `read_the_wick` and `scratch_the_tally`; `maps_for_coin` and `the_maze_keeps_its_own`; `the_raiding_season` and `night_riders_all_year`; `the_springs_stay_holy` and `bathers_welcome`; `lamps_for_hire` and `a_lamp_nobody_borrows`. Every branch has one. Durations: 33 focuses of 35 days (forks, events, switches), 16 of 70 (programmes with a building or a research bonus) and 5 of 105 (capstones: the lamp, the unfound warren, the riders home, trade in the mist, the luckiest warren).

## The mechanic: the warren luck

### Variable, flags and effects

| Name | Kind | Meaning |
| --- | --- | --- |
| `zin_warrens_luck` | country variable, 0 to 100 | the warren's belief in its fortune; set to 50 by `trim_the_lamp` |
| `zin_shared_warrens_clever_boss` | flag | boss fork: luck runs only between 20 and 80 |
| `zin_shared_warrens_lucky_boss` | flag | boss fork: luck runs from 0 to 100 and every rise in it is 5 larger |
| `zin_shared_warrens_way_omens` | flag | Warren Luck fork: runs begin at 65 and 35 |
| `zin_shared_warrens_way_tally` | flag | Warren Luck fork: runs begin at 75 and 25; the floor is 20 |
| `zin_shared_warrens_lamp_reckoned` | flag | Warren Luck capstone: the floor is 25 |
| `zin_shared_warrens_lamp_alone` | flag | late fork (the lamp nobody borrows): the floor is 30 |
| `zin_shared_warrens_charmed` | flag | last focus: the rest between runs is 120 days instead of 240 |
| `zin_shared_warrens_streak_rest` | timed flag, 240 or 120 days | set when a run begins; no new run begins while it is set |
| `zin_shared_warrens_luck_banked` | timed flag, 365 days | set by event 3 (a pot put aside); event 2 reads it |

`zin_shared_warrens_add_luck` (`value`, a number that may be negative) adds `value` to the count (plus 5 when `value` is positive and the lucky boss was chosen), clamps the count between the floor and the ceiling the realm's flags give (floor 0, 20 with the clever boss, 20 with the tally, 25 once the lamp is reckoned, 30 for the lamp nobody borrows; ceiling 100, or 80 with the clever boss), and then calls `zin_shared_warrens_check_streak`. That effect begins a **run** when the count reaches the top threshold (70, or 65 with omens, or 75 with the tally) or the bottom one (30, 35, 25) and no rest flag is set: it sets the rest flag, adds the timed spirit `streak_good` (A Fat Lamp) or `streak_bad` (A Thin Lamp) for 120 days, fires event 3 or event 2, and moves the count 15 back toward the middle, so that a good run spends 15 and a bad run gives 15 back. Luck therefore reverts, and a run cannot be held for ever. `zin_shared_warrens_settle_luck` (`value`) moves the count toward the middle by `value` when it is 60 or more or 40 or less.

Triggers: `zin_shared_warrens_luck_high` (count above 59), `zin_shared_warrens_luck_low` (count below 40), `zin_shared_warrens_is_raider`, `zin_shared_warrens_is_trader`.

Every focus that moves the count shows a tooltip, and the root states the whole rule: from 0 to 100, starting at 50, a good run at about 70, a bad run at about 30, a run spends or returns 15. The count itself is shown through tooltips and the spirits' texts only; the decisions lane or the GUI lane may add a readout.

### Where the count moves

| Moves it | By | Where |
| --- | --- | --- |
| Boss fork | luckiest +10 (15 with its own bonus) | `the_luckiest_goblin` |
| Origin | +5 | `smoke_over_hol` (the Lunts read the smoke) |
| The lamp-reader | +10, then event 1 | `the_lamp_reader` |
| Bones | with high luck a timed spirit; otherwise +10 and a sulk | `bones_before_battle` |
| Tally | smoothed by 10 toward the middle; the ledger gives +15 when luck is low | `the_wall_of_tallies`, `a_ledger_of_good_years` |
| Unlucky one | +5 | `whose_fault_is_this` |
| Feast | -20 (spent) | `feast_the_luck` |
| Tunnels | maps sold -5; the maze closed +10; the unfound warren +10 | `maps_for_coin`, `the_maze_keeps_its_own`, `a_warren_nobody_finds` |
| Saddles | the night riders +5; a late season +10; the riders home +10 | `night_riders_all_year`, `the_raiding_season`, `the_riders_come_home` |
| Trade | holy springs +10; bathers sold -5; the fair +10 | `the_springs_stay_holy`, `bathers_welcome`, `trade_in_the_mist` |
| Reckoning | hire -5; alone +10; bands on the roads -5; a poor year +15 | `lamps_for_hire`, `a_lamp_nobody_borrows`, `bands_on_the_roads`, `the_bosses_reckon_the_year` |
| Events | 5 to 20 either way | events 1 to 6 |
| Decisions | the families below | the decisions lane |

### Why the count is not farmable

The count has two stops (a floor and a ceiling), a drain and a ratchet. The drain is every sale and hire that costs luck (a true map, a sold bath, a hired band) and the feast, which spends 20. The ratchet is the run itself: it spends 15 of the count when a good run begins and returns 15 when a bad one does, and the rest flag of 240 days (120 once charmed) stops a second run from following at once. The only flat gains are the costed decisions that work while luck is low, and they meet the same drain. The exploit review below lists the numbers.

## Spirits and lifecycle

A realm holds **at most three** spirits of the tree at once, lasting and timed counted together, and never the spirit of the branch that is not its own. There are four slots; each realm sees three of them (raiders the saddle, traders the spring).

| Slot | Stage 1 | Stage 2 | Timed spirits that take the slot while they run |
| --- | --- | --- | --- |
| Lamp (Warren Luck) | `lamp_of_omens` (The Lamp Is Read: +10% authority, +5% will to war) or `lamp_of_tallies` (The Wall of Tallies: +10% calm, +5% building speed) | `lamp_reckoned` (A Lamp That Outlasts the Year: +10% calm, +10% authority, +5% will to war; replaces either) | `streak_good` (A Fat Lamp: +10% attack, +10% trade opinion, +5% authority; 120 days), `streak_bad` (A Thin Lamp: -10% will to war, -10% calm, -5% attack; 120 days), `bones_fall_true` (+10% attack, +5% will to war; 180 days) |
| Hole (Traps and Tunnels) | `two_exits` (A Second Way Out: +10% defence at home, +10% dig-in speed) | `map_tolls` (Tolls by the Bend: +10% authority, +10% trade opinion) or `deep_maze` (The Maze Keeps Its Own: +20% defence at home, +10% maximum dig-in) | none |
| Saddle (raiders) | `pups_in_pens` (+5% cavalry attack, +5% recon) | `riders_of_the_season` (+10% cavalry attack, +5% defence at home) or `night_riders` (+15% night attack, +10% recon) | `raid_season` (+10% cavalry attack, +10% attack, -10% supply use; 180 days) |
| Spring (traders) | `springs_custom` (Bathing Is the Rite: +5% calm, +10% trade opinion) | `bathers_at_the_pools` (Bathers Welcome: +10% authority, +15% trade opinion, -5% calm) or `springs_kept_holy` (+10% calm, +10% building speed) | none |

The lamp and the saddle slots are staged by `zin_shared_warrens_lamp_stage` and `zin_shared_warrens_saddle_stage`: each removes every spirit of its slot and, if no timed spirit of the slot runs (`lamp_free`, `saddle_free`), adds the one the realm's flags name (the lamp: `lamp_reckoned`, `way_omens`, `way_tally`; the saddle: `season_raids`, `night_raids`, `pups_penned`). The focuses that used to add or swap those spirits set their flag and call the stage effect. A timed spirit starts through its own effect (`lamp_streak_good_120` and the three others), which clears its slot, adds the timed spirit and fires hidden event 7 a day after it runs out; the event runs both stage effects and the slot's lasting spirit returns. A run of luck or the bones therefore replace the lamp's spirit for their time, and the first raiding season replaces the saddle spirit for its. The hole and the spring are swap chains with no timed spirit; their exclusive forks never leave two spirits in one slot.

**Worst case, by realm** (from the focus, event and decision data over every legal completion; checked by script: each stage effect removes its whole slot and adds at most one spirit, each starter clears its slot and adds one timed spirit, the swap chains hold one spirit in every legal order, and no other effect, event or decision adds a spirit of the tree):

| Realm | Slots held | Held at most |
| --- | --- | ---: |
| Duskit, Krittik, The Lunts (raiders) | lamp (one of three lasting forms, or a run, or the bones), hole (one of three), saddle (one of three, or the raiding season) | 3 |
| Glimzit, Burndrik (traders) | lamp (as above), hole (as above), spring (one of three) | 3 |

## Events

| n | Key | Title | Picture | Fired by | Options (effects; AI) |
| ---: | --- | --- | --- | --- | --- |
| 1 | `lamp_reading` | The Lamp Is Read | `generic_wilds` | `the_lamp_reader` | **Tell him it means nothing.** (nothing; AI 20)<br>**Call it a good omen and say so loudly.** (luck +10; authority -25; AI 40)<br>**Call it a warning and double the watch.** (luck -10; calm +5%; army experience 10; AI 25, x2 when luck is low)<br>**Pay him to read it again with a better lamp.** (authority -50; luck +15; AI 15) |
| 2 | `bad_run_breaks` | A Thin Lamp | `ember_lands_storm` | a bad run beginning | **Wait it out.** (if a pot was banked: luck +10 and the pot is spent; AI 30, x3 with a pot)<br>**Burn the best thing in the warren in the lamp.** (authority -50; luck +15; AI 20)<br>**Find out who has been bringing the bad luck.** (calm -5%; luck +10; flag `omens_blame`; AI 25)<br>**Go and win something small.** (army experience 10; luck +15 at war, +5 at peace; AI 25) |
| 3 | `lucky_run_peaks` | A Fat Lamp | `court_feast` | a good run beginning | **Keep quiet and let it run.** (nothing; AI 25)<br>**Press the luck.** (luck -20; authority +75; army experience 15; AI 25)<br>**Feast the warren.** (authority -25; calm +5%; luck +5; AI 25)<br>**Put a pot aside for the bad year.** (luck -10; flag `luck_banked` for 365 days; AI 25, x2 historical) |
| 4 | `tunnel_buyer` | A Buyer with a Rolled Hide | `strait_toll` | `the_hole_is_mapped` | **Send him away with a lamp and a cheerful goblin.** (nothing; AI 25)<br>**Sell him a true map.** (authority +100; luck -10; calm -5%; AI 25, x3 traders, x0.5 raiders)<br>**Sell him a map that is wrong in all the right places.** (authority +50; luck +10; army experience 10 if the maze is closed; AI 30, x2 raiders)<br>**Ask him what he wants it for.** (authority +25; luck +5; AI 20) |
| 5 | `white_pup` | The White Pup | `generic_peace` | `a_white_pup` | **Put it in the pens with the others.** (nothing; AI 25)<br>**Keep it by the lamp and feed it first.** (luck +15; authority -25; flag `white_pup`; AI 35)<br>**Give it to the best rider.** (100 mounts; army experience 15; luck +5; AI 25)<br>**Sell it to a stranger.** (authority +100; luck -15; AI 15) |
| 6 | `spring_goes_cold` | The Spring Runs Cold | `generic_wilds` | `trade_in_the_mist` (after 60 days) | **Wait, and light more lamps.** (luck -10; AI 20)<br>**Pay the glimsnik to speak to the mountain.** (authority -50; luck +10; calm +5% if the springs were kept holy; AI 30)<br>**Dig a second channel from the next valley.** (authority -75; a high road at the capital; luck +5; AI 35, x1.5 if the baths were sold)<br>**Tell the guests it is a new kind of bath.** (authority +50; luck -5; calm -5%; AI 15) |

Event 3 is read again by event 2 through the banked pot: a realm that saved luck in a good year spends it in a bad one. Events 2 and 3 are fired by the run, not by a focus, so they come when the count says they should. The first option of each event is the non-committal one and is the 30-day timeout default.

## Route plans

**T. The trunk.** `trim_the_lamp` sets the count to 50 and opens the Read the Omens decisions. The first fork is who keeps the lamp. *The Cleverest Goblin* (historical, the old custom of a warren obeying its cleverest member) narrows the count to between 20 and 80 and gives authority and calm: a steady realm. *The Luckiest Goblin* gives +10 at once and makes every rise in the count 5 larger: a realm that swings and, if its luck holds, shines. The fork reshapes every branch below it.

**O. The origins.** Each realm sees one. *The Warm Glens* (Glimzit) builds a high road at the capital. *A Hole on the Path of Dark* (Duskit) builds a fort at the capital and gives army experience. *The End of the Mountains* (Krittik) builds a fort, gives authority and sours the wardens of Mirolon a little (opinion `goblins_at_the_passes`, -10 and decaying; applied only when Mirolon exists). *Above the Hot Lake* (Burndrik) builds a workshop. *Smoke over Hol* (The Lunts) adds 5 luck, because the isle folk say the volcano smokes when a ship is lost and the goblins read that smoke as a lamp.

**A. Warren Luck (10).** *The Lamp-Reader* seats the glimsnik (+10 luck, a first reading: event 1) and sharpens the omens family. The fork is how the warren believes. *Read the Wick* (historical; `lamp_of_omens`; runs at 65 and 35) is the old rite. *Scratch the Tally* (`lamp_of_tallies`; runs at 75 and 25; floor 20) is the cleverer, duller way, since the script of Goblin Cant is the scratch-tally. Omens line: *Bones Before Battle* (army experience; with high luck, half a year of `bones_fall_true` in the place of the lamp's spirit, otherwise the bones are thrown again and the bosses sulk), *Whose Fault Is This?* (a shy cousin is kept indoors and blamed; +5 luck and flag `omens_blame` for the Blame the Unlucky One decision) and *Feast the Luck* (needs luck of 60 or more or a good run; -20 luck for 100 authority and 1,500 volunteers). Tally line: *The Wall of Tallies* (settle 10; scholarship research), *The Odds Counted* (a workshop; flag `odds_counted`) and *A Ledger of Good Years* (+15 luck when it is low, else authority). The capstone *The Lamp That Outlasts the Year* (105 days) swaps either lamp spirit for `lamp_reckoned`, raises the floor to 25 and adds 10 luck.

**B. Traps and Tunnels (9).** *A Second Way Out* (`two_exits`, a fort) opens two lines. The trap line: *Pits, Snares and Bells* (a fort and wall research) and *The Hungry Hole* (a fort and 20 army experience). The map line: *The Hole Is Mapped* (flag `tunnel_maps_open`, event 4: the first buyer) and the fork. *Maps for Coin* (`map_tolls`, flag `maps_sold`, 75 authority, -5 luck; traders x3, raiders x0.5) sells the dark by the bend, then *Tolls by the Bend* (flag `map_prices`, a high road). *The Maze Keeps Its Own* (historical; `deep_maze`; flag `maze_closed`; +10 luck; raiders x2) closes it, then *A Maze with No Middle* (flag `maze_deep`, two forts, wall research). The trap line and both map lines meet in *A Warren Nobody Finds* (flag `tunnels_deep`, +10 luck, a fort, and either a last payment of 100 authority if maps were sold or stronger wall research if the maze was kept).

**C. Wurgh Saddles (11; raiders).** *The Pup Pens* (flag `saddles_open`, 100 mounts, mount research) leads to *Break to the Saddle* (`pups_in_pens`, 100 mounts, army experience) and *A White Pup* (event 5). The fork is the style of raiding: *The Raiding Season* (historical; `riders_of_the_season`; flags `season_raids` and `raids_open`; with luck above 40 a first season of `raid_season` opens at once in the place of the saddle spirit, otherwise luck rises by 10) or *Riders Out Every Dark* (`night_riders`; flags `night_raids` and `raids_open`; +5 luck). Then *The Autumn Muster* (1,500 levies, 200 mounts, army experience) or *The Dark Roads* (flag `dark_roads`, 100% mount research, a high road). Each raider then takes its own raid (it needs the white pup and a style): *A Toll on the Path* (Duskit; flag `path_toll`, 75 authority), *Smoke in the Mirolon Passes* (Krittik; flag `pass_watchers`, 50 authority, Mirolon's opinion falls with `caravans_robbed`) or *Galleys and Wurghs* (The Lunts; flag `galley_raids`, galley research). The capstone *The Riders Come Home* (flag `riders_home`, 300 mounts, 2,000 levies, army experience 20, +10 luck) closes the branch.

**D. Hot-Spring Trade (10; traders).** *The Mountain's Breath* (`springs_custom`; flag `springs_open`) opens *Salts and Tallow* (a workshop; flag `jars_selling`) and *The Fair Road* (two high roads; flag `fair_road`). The fork is what the springs are for. *Bathers Welcome* (`bathers_at_the_pools`; flag `baths_sold`; 75 authority; -5 luck; traders x3) opens the pools to paying guests, then *Lamps for the Guests* (a second workshop; flag `guesthouse`). *The Springs Stay Holy* (historical; `springs_kept_holy`; flag `baths_kept`; +10 luck; calm) keeps them closed, then *Salt in Sealed Jars* (granary research, a high road; flag `sealed_jars`). Each trader then sells to its own great buyer: *Tallow for Coldor* (Glimzit; opinion `lamp_oil_bought`, a non-aggression pact with Coldor, flag `coldor_oil`) or *Salt for the Lake Cities* (Burndrik; opinion `lake_salt`, a pact with Melmeq, flag `lake_salt`). The capstone *Trade in the Mist* (flag `spring_fair`, 100 authority, a workshop, +10 luck) fires event 6 sixty days later: the mountain's answer.

**E. The late reckoning (6).** *The Bosses Reckon the Year* needs the capstones of Warren Luck and Traps and Tunnels and of the realm's own fourth branch. With luck at 60 or more it pays 75 authority and calm; otherwise it adds 15 luck and sends the bosses home. The fork is the last choice of the warren. *Lamps for Hire* (flag `bands_open`, 100 authority, -5 luck; traders x3), then *Bands on the Roads* (200 arms, army experience 20, -5 luck), sells goblin bands to the great realms. *A Lamp Nobody Borrows* (flag `lamp_alone`, two forts, +10 luck; raiders x2, historical x2; the floor rises to 30), then *A Warren with a Long Memory* (scholarship research, 75 authority, +10% calm), lends nothing. *The Luckiest Warren in Aoaz* (flag `charmed`) joins them: with luck at 60 or more, 100 authority and army experience 25, otherwise +20 luck, and from then on runs of good and bad luck come twice as often, with 120 days of rest between them.

## Decision families the tree opens

The compiler writes no decisions. Each family below is opened by a flag a focus sets; the decisions lane builds the decisions from this table. Costs are authority (political power), calm (stability) or luck, all in multiples of 5. Every decision is hidden when its flag is missing and tells the player the count it will move.

| Family | Opened by (flag; focus) | Sharpened by | Decisions (cost; cooldown; effect; AI) |
| --- | --- | --- | --- |
| Read the Omens (all) | `zin_shared_warrens_omens_open`; `trim_the_lamp` | `reader_seated` (`the_lamp_reader`), `omens_blame` (`whose_fault_is_this` or event 2), `odds_counted` (`the_odds_counted`) | **Read the Omens**: 25 authority; 60 days; an even chance of luck +10 or -10. AI: when luck is below 55 and no run is on; R before a raid, T before a sale.<br>**Read Again by a Better Lamp** (`reader_seated`): 50 authority; 120 days; luck +10; only while luck is below 50. AI: when a bad run is on.<br>**Blame the Unlucky One** (`omens_blame`): calm -5%; 120 days; luck +15 and the bad run's spirit ends; only while luck is below 40. AI: when `streak_bad` is held.<br>**Count the Odds** (`odds_counted`): 15 authority; 30 days; luck moves 5 toward the middle. AI: when luck is above 60 or below 40 on the tally route. |
| Sell a Tunnel Map (all) | `zin_shared_warrens_tunnel_maps_open`; `the_hole_is_mapped` | `maps_sold` (`maps_for_coin`), `maze_closed` (`the_maze_keeps_its_own`), `map_prices` (`tolls_by_the_bend`), `maze_deep` (`a_maze_with_no_middle`), `tunnels_deep` (`a_warren_nobody_finds`) | **Sell a Tunnel Map** (`maps_sold`): 50 authority; luck -10; 90 days; authority +75 (+100 with `map_prices`). AI: T when authority is low; R seldom.<br>**Sell a False Map** (`tunnel_maps_open`): 90 days; 80%: authority +50 and luck +5; 20%: the buyer returns and authority -25, luck -10. AI: R yes, T when it holds `maze_closed`.<br>**Lead a Host Through** (`map_prices`): 30 authority; 120 days; authority +60, luck -5; only at war or in the War of the Last Crowns. AI: T when allied to a realm at war.<br>**Lead the Host in Circles** (`maze_deep`): 30 authority; 120 days; army experience 20; only at war. AI: when invaded. |
| Saddle the Wurghs (raiders) | `zin_shared_warrens_saddles_open` (`the_pup_pens`) and `zin_shared_warrens_raids_open` (the style focus) | `season_raids` or `night_raids`, `dark_roads`, `white_pup`, `riders_home` | **Break a Litter to the Saddle**: 25 authority and 5 luck; 60 days; 50 mounts (+10 with `white_pup`, +10 more with `riders_home`). AI: R whenever the cooldown ends.<br>**Send Out the Riders** (`raids_open`): 25 authority; 45 days; season style: only while `raid_season` is held, 35 authority on success; night style: 25 authority on success (+5 with `dark_roads`); 60%: luck +5 and the authority; 40%: luck -10 and 15 authority lost. The path, the smoke-pot, the galleys and `riders_home` add 5 each to a success. AI: R seasonal as soon as the season opens, night when luck is above 40.<br>**Realm raid**: *Collect the Path Toll* (Duskit, `path_toll`; 45 days; authority +50); *Light the Smoke-Pot* (Krittik, `pass_watchers`; 60 days; authority +75, Mirolon's opinion falls); *Send a Galley with a Pup* (The Lunts, `galley_raids`; 60 days; an even chance of authority +75 with luck +5, or luck -10). AI: R when the cooldown ends. |
| Hot-Spring Trade (traders) | `zin_shared_warrens_springs_open`; `the_mountains_breath` | `jars_selling`, `baths_sold`, `baths_kept`, `sealed_jars`, `guesthouse`, `fair_road`, `spring_fair`, `coldor_oil` or `lake_salt` | **Send a Jar Cart** (`jars_selling`): 50 authority; 60 days; authority +25 (+35 with `sealed_jars`). AI: T when the cooldown ends.<br>**Open the Lower Pools for the Week** (`baths_sold`): 90 days; authority +25 (+35 with `guesthouse`), luck -5 (as built, the one cart decision carries the jars and the baths: 50 authority, 60 days). AI: T when luck is above 40.<br>**Scrub the Stones** (`baths_kept`): 25 authority; 90 days; luck +10 and calm +5%; only while luck is below 70. AI: T when luck is below 50.<br>**Hold the Spring Fair** (`spring_fair`): 365 days; authority +150, luck +10. AI: T each year.<br>**Send a Cart to the Buyer** (`coldor_oil` for Glimzit, `lake_salt` for Burndrik): 60 days; authority +50 and the buyer's opinion rises. AI: T when the buyer exists. |
| Hire Out a Band (all) | `zin_shared_warrens_bands_open`; `lamps_for_hire` | none | **Hire Out a Band**: 50 authority; 120 days; authority +100, army experience +10, luck -5; only while luck is above 30. AI: T whenever possible; R at peace. |

The raid and sale decisions are where the count falls through failure (a failed raid, a returned buyer) and through a price (a true map, a sold bath, a hire), which is the drain the mechanic relies on.

## AI

Weights are first proposals; no probability audit has been run on them (see Simplifications).

| Behaviour | Realms | What the tree does |
| --- | --- | --- |
| **T**, trader and guide: courts the nearest great realm and sells access | Glimzit (Coldor), Burndrik (the Hot Lake cities) | Hot-Spring Trade focuses are weighted 20 to 50 and the buyer focuses 45; *Maps for Coin* and *Bathers Welcome* x3 as traders, *Lamps for Hire* x3. Conditional AI strategies: Glimzit befriends Coldor (20) once `coldor_oil` is set; Burndrik befriends Melmeq (20) once `lake_salt` is set. Both buyers are neighbours of their realm. No other strategy is written; the AI lane (W5) writes the behaviour plans. |
| **R**, raider: prefers seasonal raids and never annexes | Duskit, Krittik, The Lunts | The season is the historical choice (x2) and the night is weighted 10; *The Maze Keeps Its Own* x2 and *A Lamp Nobody Borrows* x2 as raiders; no claim, core or war goal is offered anywhere in the tree. The raid decisions above are the raider's war. |
| Both | all | Historical choices: *The Cleverest Goblin*, *Read the Wick*, *The Raiding Season*, *The Springs Stay Holy*, *The Maze Keeps Its Own* and *A Lamp Nobody Borrows* (each x2); *The Luckiest Goblin* x0.3. Focuses that read the count (*Bones Before Battle*, *Feast the Luck*) are weighted x2 and x5 when luck is high. |

Opinion modifiers (generated helper `zin_shared_warrens_opinion`): `lamp_oil_bought` (+15, Goblin Tallow), `lake_salt` (+15, Goblin Salt), `goblins_at_the_passes` (-10), `caravans_robbed` (-20); each decays at 0.5 a month.

## Reward variety

| Kind | Where |
| --- | --- |
| Lasting spirits with a lifecycle | `lamp_of_omens` or `lamp_of_tallies` to `lamp_reckoned`; `two_exits` to `map_tolls` or `deep_maze`; `pups_in_pens` to `riders_of_the_season` or `night_riders`; `springs_custom` to `bathers_at_the_pools` or `springs_kept_holy` |
| Timed spirits | the runs (`streak_good`, `streak_bad`), `bones_fall_true`, `raid_season` |
| Buildings in named places | forts at the capital and in a random state (traps, the maze, the origins); workshops at the capital and in another state (salt, tallow, guest-baths, the ledger); high roads (the road to the fair, the second channel) |
| Equipment | mounts (the pens, the muster, the white pup, the riders home); arms (bands on the roads) |
| Research bonuses | walls (traps, the maze), mounts, galleys, granaries (sealed jars), scholarship (the tally, the long memory) |
| Levies | the feast, the autumn muster, the riders home |
| Opinion and diplomacy | Coldor and Melmeq (opinion and non-aggression), Mirolon (a fall in opinion) |
| Flags that open and sharpen decisions | every family above (43 flags are set by focuses) |
| Events with real options | six, each with four different consequences, two of which read earlier flags |
| Variable moves | luck, in 23 focuses and 21 event options, with a floor, a ceiling, a run and a rest |

## Exploit review

- **Luck farming.** The flat gains are Read the Omens (an even chance, so zero on average; the lucky boss's extra 5 on a rise makes it +2.5 every 60 days) and a few costed decisions that work only while luck is low (Read Again below 50, Blame below 40, Scrub the Stones below 70). Luck has a ceiling (80 or 100) and every run spends 15, so the realm cannot hold a good run: it can have one every 240 days (120 once charmed) for 120 days. The number of runs is therefore bounded at one per rest period, whatever the count does.
- **Streak stacking.** The rest flag stops a second run during the rest. A good run and a bad run cannot both begin on one rest. A run's spirit is timed and cannot be refreshed.
- **One-time rewards.** Every focus effect fires once. The feast needs luck of 60 or more or a run and spends 20 luck for 100 authority and 1,500 levies; it is on the omens line only, so a realm that chose the tally never has it.
- **Route switching.** The six forks are exclusive on both sides, the late fork is exclusive, and origins are gated by country so a realm cannot take another's reward. The Lunts' +5 luck is the only origin that moves the count, and it moves it once.
- **Spirit stacking.** At most three spirits at once, one per slot, timed ones included: a timed spirit takes its slot's place and the lasting one returns when it ends; swaps never leave two spirits of one slot.
- **Floors and runs.** With the tally (floor 20 and a bad run at 25) a bad run is rare but possible; with the tally and `lamp_alone` (floor 30) a bad run cannot happen. That is the steadiest combination and it costs the realm the hire route (no band can be hired out once the lamp is lent to nobody) and the 100 authority that hire pays; it is intended as the careful goblin's reward and is recorded here as such.
- **Sales.** Maps, baths and bands each cost luck and have a cooldown; the buyer events cannot be repeated.
- **Diplomacy.** Non-aggression pacts come only from the two buyer focuses and the opinion modifiers decay. No claim, core, puppet or annexation exists in the tree, so none can be farmed.
- **The white pup.** One event; the best option costs 25 authority and gives 15 luck; selling it gives 100 authority and costs 15 luck. It cannot be repeated.

## Route coverage

| Required route (brief, K94, `focus_kinds_a.md`) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Short trunk with the first real choice by the second row | `trim_the_lamp`, the boss fork, five origins | implemented | a realm sees 4 trunk focuses |
| Branch **Warren Luck** | A (10): lamp-reader, omens or tallies, bones or the wall, the unlucky one or the odds, the feast or the ledger, the lamp that outlasts the year | implemented | fork `read_the_wick` against `scratch_the_tally` |
| Branch **Wurgh Saddles** (raiders) | C (11) | implemented | gated to Duskit, Krittik and The Lunts; fork season against night |
| Branch **Traps and Tunnels** | B (9) | implemented | fork `maps_for_coin` against `the_maze_keeps_its_own` |
| Branch **Hot-Spring Trade** (traders) | D (10) | implemented | gated to Glimzit and Burndrik; fork bathers against holy springs |
| Late convergence of four to six focuses | E (6) | implemented | joins the three branches a realm sees; ends in a fork and a last capstone |
| Mechanic: Luck, a variable moved by omens, raids and failures, with events that read it | `zin_warrens_luck`, runs, events 1 to 6 | implemented | events 2 and 3 are fired by the count; event 2 reads event 3's flag |
| Decision families: Read the Omens; Sell a Tunnel Map; Saddle the Wurghs | the table above, with Hot-Spring Trade and Hire Out a Band added | implemented as flags and a spec | the decisions themselves are for the decisions lane |
| Traders take Hot-Spring Trade, raiders the saddles and raids | `allow_branch` by country | implemented | each realm also has its own variant |
| Behaviours R and T | the AI table | implemented as weights and two conditional strategies | the AI lane writes the plans |
| Three to six events with two to four options each, non-committal first, `ai_chance`, catalogue pictures | 6 events, 4 options each | implemented | pictures: `generic_wilds`, `ember_lands_storm`, `court_feast`, `strait_toll`, `generic_peace` |
| At most three spirits at once, timed included | three slots a realm sees | implemented | see Spirits |
| Sibling of Burrikkrit without repeating it | no shared focus, spirit, name or event | implemented | the lamp-king, the truce, the under-roads, the hoard and the wurgh pens of Burrikkrit are not used |

## Focuses

The positions are an author grid (y grows downward; branches sit in column bands: Warren Luck 0 to 6, Traps and Tunnels 8 to 14, the trunk 11 to 19, Wurgh Saddles 16 to 22, Hot-Spring Trade 24 to 31); `tools/focus_layout` places the final ones. Authority is political power, calm is stability, levies are manpower. `luck_high` is a count above 59 and `luck_low` below 40.

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Icon | Effects |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| `trim_the_lamp` | Trim the Lamp | none | none | 12,0 | 35 | `lantern_chain` | luck = 50; flag omens_open; pp 25 |
| `the_cleverest_goblin` | The Cleverest Goblin | `trim_the_lamp` | `the_luckiest_goblin` | 11,1 | 35 | `council_table` | flag clever_boss; pp 50; stab 0.05 |
| `the_luckiest_goblin` | The Luckiest Goblin | `trim_the_lamp` | `the_cleverest_goblin` | 13,1 | 35 | `ring_doors` | flag lucky_boss; luck +10; pp 25 |
| `the_warm_glens` | The Warm Glens | `the_cleverest_goblin` / `the_luckiest_goblin` | none | 10,2 | 35 | `ice_cavern` | flag origin_glimzit; infrastructure 1 capital; pp 25 |
| `a_hole_on_the_path` | A Hole on the Path of Dark | `the_cleverest_goblin` / `the_luckiest_goblin` | none | 8,2 | 35 | `mountain_pass` | flag origin_duskit; bunker 1 capital; army xp 10 |
| `the_end_of_the_mountains` | The End of the Mountains | `the_cleverest_goblin` / `the_luckiest_goblin` | none | 12,2 | 35 | `pass_fort` | flag origin_krittik; if exists Mirolon: opinion Mirolon goblins_at_the_passes; bunker 1 random_owned; pp 25 |
| `above_the_hot_lake` | Above the Hot Lake | `the_cleverest_goblin` / `the_luckiest_goblin` | none | 14,2 | 35 | `lake_town` | flag origin_burndrik; industrial 1 capital; pp 25 |
| `smoke_over_hol` | Smoke over Hol | `the_cleverest_goblin` / `the_luckiest_goblin` | none | 16,2 | 35 | `foundry_fire` | flag origin_lunts; luck +5; bunker 1 capital; pp 25 |
| `the_lamp_reader` | The Lamp-Reader | `the_warm_glens` / `a_hole_on_the_path` / `the_end_of_the_mountains` / `above_the_hot_lake` / `smoke_over_hol` | none | 1,3 | 35 | `scout_lantern` | flag reader_seated; luck +10; pp 25; event lamp_reading |
| `read_the_wick` | Read the Wick | `the_lamp_reader` | `scratch_the_tally` | 0,4 | 35 | `censer` | flag way_omens; call lamp_stage (adds lamp_of_omens) |
| `scratch_the_tally` | Scratch the Tally | `the_lamp_reader` | `read_the_wick` | 2,4 | 35 | `ledger_coins` | flag way_tally; call lamp_stage (adds lamp_of_tallies) |
| `bones_before_battle` | Bones Before Battle | `read_the_wick` | none | 0,5 | 70 | `war_drums` | army xp 15; if luck_high: call lamp_bones_fall_true_180 (the lamp slot) else luck +10; stab -0.05 |
| `the_wall_of_tallies` | The Wall of Tallies | `scratch_the_tally` | none | 2,5 | 70 | `charter_wall` | settle luck 10; research scholarship 0.5; pp 50 |
| `whose_fault_is_this` | Whose Fault Is This? | `bones_before_battle` | none | 0,6 | 35 | `lone_sword` | flag omens_blame; luck +5; stab 0.05 |
| `the_odds_counted` | The Odds Counted | `the_wall_of_tallies` | none | 2,6 | 70 | `book_lore` | flag odds_counted; industrial 1 capital; pp 25 |
| `feast_the_luck` | Feast the Luck | `whose_fault_is_this` | none | 0,7 | 35 | `feast_table` | luck -20; pp 100; levies 1500 |
| `a_ledger_of_good_years` | A Ledger of Good Years | `the_odds_counted` | none | 2,7 | 35 | `scroll_sealed` | if luck_low: luck +15 else pp 75 |
| `the_lamp_outlasts_the_year` | The Lamp That Outlasts the Year | `feast_the_luck` / `a_ledger_of_good_years` | none | 1,8 | 105 | `beacon` | flag lamp_reckoned; call lamp_stage (adds lamp_reckoned in the place of either lamp spirit); luck +10 |
| `a_second_way_out` | A Second Way Out | `the_warm_glens` / `a_hole_on_the_path` / `the_end_of_the_mountains` / `above_the_hot_lake` / `smoke_over_hol` | none | 6,3 | 70 | `mine_cart` | spirit two_exits; bunker 1 capital |
| `pits_snares_and_bells` | Pits, Snares and Bells | `a_second_way_out` | none | 4,4 | 70 | `strait_chain` | bunker 1 random_owned; research walls 0.5 |
| `the_hole_is_mapped` | The Hole Is Mapped | `a_second_way_out` | none | 7,4 | 35 | `map_unrolled` | flag tunnel_maps_open; pp 25; event tunnel_buyer |
| `the_hungry_hole` | The Hungry Hole | `pits_snares_and_bells` | none | 4,5 | 70 | `quarry_stone` | army xp 20; bunker 1 capital |
| `maps_for_coin` | Maps for Coin | `the_hole_is_mapped` | `the_maze_keeps_its_own` | 8,5 | 35 | `coin_chest` | swap two_exits to map_tolls; flag maps_sold; pp 75; luck -5 |
| `the_maze_keeps_its_own` | The Maze Keeps Its Own | `the_hole_is_mapped` | `maps_for_coin` | 6,5 | 35 | `fort_wall` | swap two_exits to deep_maze; flag maze_closed; bunker 1 capital; luck +10 |
| `tolls_by_the_bend` | Tolls by the Bend | `maps_for_coin` | none | 8,6 | 70 | `toll_house` | flag map_prices; pp 75; infrastructure 1 random_owned |
| `a_maze_with_no_middle` | A Maze with No Middle | `the_maze_keeps_its_own` | none | 6,6 | 70 | `glyph_fading` | flag maze_deep; bunker 1 capital; bunker 1 random_owned; research walls 0.5 |
| `a_warren_nobody_finds` | A Warren Nobody Finds | `the_hungry_hole` + `tolls_by_the_bend` / `a_maze_with_no_middle` | none | 4,7 | 105 | `ward_circle` | flag tunnels_deep; luck +10; bunker 1 capital; if flag maps_sold: pp 100 else research walls 1 |
| `the_pup_pens` | The Pup Pens | `the_warm_glens` / `a_hole_on_the_path` / `the_end_of_the_mountains` / `above_the_hot_lake` / `smoke_over_hol` | none | 14,3 | 35 | `goblin_raiders` | flag saddles_open; mounts 100; research mounts 0.5 |
| `break_to_the_saddle` | Break to the Saddle | `the_pup_pens` | none | 17,4 | 70 | `horse_cavalry` | flag pups_penned; call saddle_stage (adds pups_in_pens); mounts 100; army xp 10 |
| `a_white_pup` | A White Pup | `the_pup_pens` | none | 12,4 | 35 | `white_deer` | event white_pup |
| `the_raiding_season` | The Raiding Season | `break_to_the_saddle` | `night_riders_all_year` | 16,5 | 35 | `levy_muster` | flag season_raids; flag raids_open; call saddle_stage (riders_of_the_season); if luck > 39: call saddle_raid_season_180 (the saddle slot) else luck +10 |
| `night_riders_all_year` | Riders Out Every Dark | `break_to_the_saddle` | `the_raiding_season` | 18,5 | 35 | `ranger_cloak` | flag night_raids; flag raids_open; call saddle_stage (night_riders); luck +5 |
| `the_autumn_muster` | The Autumn Muster | `the_raiding_season` | none | 16,6 | 70 | `banner_black` | levies 1500; mounts 200; army xp 15 |
| `the_dark_roads` | The Dark Roads | `night_riders_all_year` | none | 18,6 | 70 | `wild_hunt` | flag dark_roads; research mounts 1; infrastructure 1 random_owned; army xp 10 |
| `a_toll_on_the_path` | A Toll on the Path | `a_white_pup` + `the_raiding_season` / `night_riders_all_year` | none | 10,6 | 35 | `caravan` | flag path_toll; pp 75; luck +5 |
| `smoke_in_the_mirolon_passes` | Smoke in the Mirolon Passes | `a_white_pup` + `the_raiding_season` / `night_riders_all_year` | none | 12,6 | 35 | `war_council_map` | flag pass_watchers; pp 50; if exists Mirolon: opinion Mirolon caravans_robbed |
| `galleys_and_wurghs` | Galleys and Wurghs | `a_white_pup` + `the_raiding_season` / `night_riders_all_year` | none | 14,6 | 35 | `galley_oars` | flag galley_raids; research galleys 0.5; pp 50 |
| `the_riders_come_home` | The Riders Come Home | `the_autumn_muster` / `the_dark_roads` + `a_toll_on_the_path` / `smoke_in_the_mirolon_passes` / `galleys_and_wurghs` | none | 14,7 | 105 | `herds` | flag riders_home; mounts 300; levies 2000; army xp 20; luck +10 |
| `the_mountains_breath` | The Mountain's Breath | `the_warm_glens` / `a_hole_on_the_path` / `the_end_of_the_mountains` / `above_the_hot_lake` / `smoke_over_hol` | none | 23,3 | 35 | `healer_herbs` | spirit springs_custom; flag springs_open; pp 25 |
| `salts_and_tallow` | Salts and Tallow | `the_mountains_breath` | none | 20,4 | 70 | `workshop_tools` | industrial 1 capital; pp 25; flag jars_selling |
| `the_fair_road` | The Fair Road | `the_mountains_breath` | none | 26,4 | 35 | `traders_road` | flag fair_road; infrastructure 1 capital; infrastructure 1 random_owned |
| `the_springs_stay_holy` | The Springs Stay Holy | `the_mountains_breath` | `bathers_welcome` | 22,4 | 35 | `rune_stone` | swap springs_custom to springs_kept_holy; flag baths_kept; luck +10; stab 0.05 |
| `bathers_welcome` | Bathers Welcome | `the_mountains_breath` | `the_springs_stay_holy` | 24,4 | 35 | `guild_hall` | swap springs_custom to bathers_at_the_pools; flag baths_sold; pp 75; luck -5 |
| `salt_in_sealed_jars` | Salt in Sealed Jars | `the_springs_stay_holy` + `salts_and_tallow` | none | 23,5 | 70 | `seal_wax` | flag sealed_jars; research granaries 0.5; infrastructure 1 capital; pp 50 |
| `lamps_for_the_guests` | Lamps for the Guests | `bathers_welcome` + `salts_and_tallow` | none | 21,5 | 70 | `lighthouse` | flag guesthouse; industrial 1 random_owned; pp 50; stab -0.05 |
| `tallow_for_coldor` | Tallow for Coldor | `the_fair_road` + `the_springs_stay_holy` / `bathers_welcome` | none | 27,5 | 35 | `castle_ice` | flag coldor_oil; if exists Coldor: opinion Coldor lamp_oil_bought; non-aggression Coldor; pp 50 |
| `salt_for_the_lake_cities` | Salt for the Lake Cities | `the_fair_road` + `the_springs_stay_holy` / `bathers_welcome` | none | 25,5 | 35 | `fishing_boats` | flag lake_salt; if exists Melmeq: opinion Melmeq lake_salt; non-aggression Melmeq; pp 50 |
| `trade_in_the_mist` | Trade in the Mist | `salt_in_sealed_jars` / `lamps_for_the_guests` + `tallow_for_coldor` / `salt_for_the_lake_cities` | none | 24,7 | 105 | `canal_lock` | flag spring_fair; pp 100; industrial 1 capital; luck +10; event spring_goes_cold |
| `the_bosses_reckon_the_year` | The Bosses Reckon the Year | `the_lamp_outlasts_the_year` + `a_warren_nobody_finds` + `the_riders_come_home` / `trade_in_the_mist` | none | 14,9 | 35 | `concord_circle` | flag year_reckoned; if luck_high: pp 75; stab 0.05 else luck +15 |
| `lamps_for_hire` | Lamps for Hire | `the_bosses_reckon_the_year` | `a_lamp_nobody_borrows` | 13,10 | 35 | `envoy` | flag bands_open; pp 100; luck -5 |
| `a_lamp_nobody_borrows` | A Lamp Nobody Borrows | `the_bosses_reckon_the_year` | `lamps_for_hire` | 15,10 | 35 | `frozen_gate` | flag lamp_alone; bunker 1 capital; bunker 1 random_owned; luck +10 |
| `bands_on_the_roads` | Bands on the Roads | `lamps_for_hire` | none | 13,11 | 70 | `banner_league` | arms 200; army xp 20; pp 50; luck -5 |
| `a_warren_with_a_long_memory` | A Warren with a Long Memory | `a_lamp_nobody_borrows` | none | 15,11 | 70 | `book_lore` | research scholarship 1; pp 75; stab 0.1 |
| `a_warren_that_was_lucky` | The Luckiest Warren in Aoaz | `bands_on_the_roads` / `a_warren_with_a_long_memory` | none | 14,12 | 105 | `crown_gold` | flag charmed; if luck_high: pp 100; army xp 25 else luck +20 |

Every focus also carries AI weights (a base of 10 to 100, highest for the root and the origins) and search filters; both are in the data file.

## Icons

Every focus names a catalogue key (the table above). No new key is requested. The art lane plans a plate for each focus from the subject file, one painted object each, in palettes that differ by branch: tallow amber and smoke brown (Warren Luck), wet earth brown and chalk grey (Traps and Tunnels), rust, black and dust red (Wurgh Saddles), mist white and verdigris teal (Hot-Spring Trade), ember red and old gold (the reckoning), and a palette of its own for each origin (pale blue and copper, iron black and dusk violet, ash grey and ember orange, ochre and turquoise, volcanic black and sun white). The two spirits that no focus adds (the runs) name `beacon` (A Fat Lamp) and `glyph_fading` (A Thin Lamp) in the data; the others take the icon of the first focus that adds or times them.

## Balance pass of 9 November 2026

**Spirit cap.** The rule is three focus-created national spirits at once on any route, lasting and timed together.

| | Before | After |
| --- | --- | --- |
| Raiders (Duskit, Krittik, The Lunts) | 7: lamp, hole and saddle spirits plus `bones_fall_true`, `snares_set`, `raid_season` and a run of luck | 3: lamp, hole, saddle |
| Traders (Glimzit, Burndrik) | 6: lamp, hole and spring spirits plus `bones_fall_true`, `snares_set` and a run of luck | 3: lamp, hole, spring |

Changes: the timed spirits that belong to a branch now take that branch's slot while they run. `streak_good`, `streak_bad` and `bones_fall_true` replace the lamp's spirit (`lamp_stage`, `lamp_free`, four starters share one hidden event 7 that sets it back); `raid_season` replaces the saddle spirit the same way. `snares_set` is cut: *The Hungry Hole* gives 20 army experience (10 before) and the fort, and *Lead the Host in Circles* gives 20 army experience (10 and a 90-day `snares_set` before), because the defence it gave is what `two_exits` and `deep_maze` already give. The lamp, hole, saddle and spring forks, their spirits and their modifiers are unchanged; the focuses that added or swapped the lamp and saddle spirits set their flag (the new flag `pups_penned` for the pups) and call the stage effect, and every spirit now names its own icon. *Blame the Unlucky One* calls the lamp stage after it ends the thin lamp.

**Decisions.**

| Decision | Before | After |
| --- | --- | --- |
| Sell a Tunnel Map | cost 0, 90 days; true map 75 or 100 authority, false map 50 (four in five) | cost 50; the same payouts (100 at most, twice the cost) |
| Lead a Host Through the Dark | cost 30, 120 days; 100 authority, or a 90-day `snares_set` and 10 experience | cost 30; 60 authority (twice the cost), or 20 army experience |
| Break a Litter to the Saddle | cost 25, 60 days; 100 mounts, 150 with the white pup, 250 once the riders are home | cost 25 and 5 luck; 50 mounts, 60 with the white pup, 70 once the riders are home |
| Send Out the Riders | cost 0, 45 days; 75 authority in the season or 50 in the dark, +25 for each of the path, the galleys, the smoke-pot, the dark roads and the riders home (125 at most); a miss costs 25 | cost 25; 35 or 25, +5 for each of those (45 at most, under twice the cost); a miss costs 15 |
| Send a Cart down from the Springs | cost 25, 60 days; 50 + 25 for the jars, 50 + 25 for the baths, +25 the fair, +10 the road (185 at most) | cost 50; 25 + 10, 25 + 10, +10, +5 (85 at most) |
| Hire Out a Band | cost 0, 120 days; 100 authority | cost 50; 100 authority (twice the cost) |

Read the Omens, Mend the Wick and the other decisions keep their numbers (every one has a cost or a cooldown, and none of them gains authority beyond twice its cost). No AI weight was touched.

### Equipment pace

Vanilla reference (`common/decisions`, measured on the 136 vanilla decisions that add equipment): the repeating purchases grant about ten vanilla battalions' worth (a vanilla infantry battalion needs 100 infantry equipment) per grant: CHL 1000 infantry equipment per 56 days at 50 authority, ETH 2000 per 30 days at 50, BUL five purchases at 90 days, POR 100 per 90 days at no price, DEN 2500 per 180 days at 25. ZIN battalions need less (arms 50, grave arms 60, troll and ogre gear 40, mounts 80 on average of `common/units`), so a grant is counted in battalions' worth (BE) and held to the rule of `data/focus_kinds_a_equipment.json`: at most 10 BE per grant, a cooldown of at least 56 days, a price of at least 5 authority per BE (never under 25). Every amount below is a script constant of the set `zin_kind_equipment` (`common/script_constants/zin_kind_equipment.txt`); `checkEquipment` in `tools/content/modules/focus_kinds_a.mjs` fails the build when a grant breaks the rule.

| Decision | Before | After |
| --- | --- | --- |
| Break a Litter to the Saddle | 25 authority and 5 luck per 60 days; 50 mounts, 60 with the white pup, 70 once the riders are home (0.88 BE at most) | unchanged; the constants `warrens_litter_mounts`, `warrens_litter_pup`, `warrens_litter_riders` |

0.88 BE for 25 authority and a 60-day cooldown is far under the vanilla pace, so it was left. No AI weight was changed.

## Names coined

New proper words, all in Goblin Cant after its sound table (short words, doubled k and t, endings `-ik`, `-it`, `-ix`, `-kit`), none present in `docs/design/world_names.json` or the vault. Each is proposed.

| Word | Meaning | Where |
| --- | --- | --- |
| *glimsnik* | "lamp-clever": the warren's lamp-reader, who reads the flame, the smoke and the tallow; a compliment | the Warren Luck branch, the spirits, the events |
| *nubkit* | "little place of knobs": the pouch of knucklebones every goblin carries | `bones_before_battle` |
| *blikix* | the bell-wire pit-trap | `pits_snares_and_bells` |

Each word is explained in the line that uses it, so that a player needs no glossary. Realm names are the roster's.

## Implementation notes

- **Effects.** Three tree-declared scripted effects with raw bodies (the clamp and the run, the settle) and the generated opinion helper; the raw count is 3. No effect of another owner is called.
- **Events** fire only from effects; they have no trigger or mean time to happen. Events 2 and 3 are fired by `zin_shared_warrens_check_streak` and carry no focus.
- **Spirit icons.** Every spirit names its own icon (the one it showed before the lamp and saddle slots were staged).
- **Shared tree and kinds.** `kinds: ["goblins"]` loads the tree for every addition whose people is `goblins`; a realm that moves to the roster's `realms` keeps loading it through its `focusTree`. Burrikkrit, Glimkit and Burnikit keep their own trees and are not in this one.
- **Check.** `node tools/content/_kinds_a_check.mjs shared_warrens` reports 54 focuses, 16 spirits, 7 events, 11 effects, 6 triggers, 4 opinion modifiers and no finding.

## Simplifications

- **No expansion branch.** The tree has no claim, core, wargoal or annexation: the goblin kind is T or R and never expands (K94), and the raiders' war is their raid decisions. This is a deliberate omission against the large-tree rule on a distinct expansion branch; the realms' reach is their buyers and their raids.
- **No scripted GUI for the count.** The count is shown through focus tooltips and spirit texts. A readout in a decision category header or a small bar is left for the decisions or GUI lane.
- **Decisions are specified, not written.** Every family above is complete enough to build, but the decisions, their localisation and their icons belong to the decisions lane.
- **No leaders or characters.** The glimsnik, the unlucky cousin and the buyers are described in text and have no character entries.
- **No AI plan.** Only two conditional strategies exist; the focus weights are a first proposal. No probability audit, no audit-patch-compare cycle and no focus render or inspect through the MCP has been run for this tree. The compiler check is clean; the rendered layout has not been reviewed.
- **Lunts' wurghs.** The bestiary names no wurgh habitat on the Sun isles; the Lunts' story that the first wurghs came by galley is proposed and may be dropped without changing any focus.
- **Spirits held at once.** Three, timed ones included. A run of luck, the bones and the first raiding season set the lamp's or the saddle's own spirit aside while they last (the balance pass of 9 November 2026).
- **Decision tables.** The decision-family table above is the design table; the decisions as built are in `tools/content/data/decisions_kinds_a/warrens.json` and the balance pass states their present costs.
- **Layout.** Positions are an author grid for the layout tool; the hidden branch of each realm leaves a gap in the author grid that the tool closes.

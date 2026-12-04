# Shared tree: the giant holds

**Status:** Proposed. Written on 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, section Kinds) and the group A brief of `docs/design/stage2/focus_kinds_a.md`, section 3, wave W4a. Every focus, spirit, event, number and name below that is not cited to the vault, the roster or an owner decision is proposed lore and design, like the peoples' own `roots` of wave W1; nothing here is canon until the owner adopts it.

## Purpose

One focus tree for the four giant realms that share no tree of their own: the frost and glacier giants (kind `tiruun`) of **Oraunos** above Austklev and **Bruunar** in the Melty pocket, and the stone giants (kind `groonar`) of **Maruunos** in the Giant Forest and **Hapos** in the Hapos Mountains on Raerby, plus the drawn realm **Esiurth** once wave W1 gives it the Tiruun.
Hirolon and Nivaros keep `regional_hiloron` and `regional_titanos`; this tree is their sibling and repeats none of their focuses, names, spirits or events.
Giants are few, enormous and slow to rouse: the tree is about what a handful of very large people do with a large country, which is mostly to count it, sleep on it, and throw things at the people who do not read the count.

| Item | Value |
| --- | --- |
| Tree id | `shared_giant_holds` (focus ids `zin_shared_giant_holds_<key>`) |
| Tier | shared (40 to 70 focuses); 67 focuses |
| Kinds | `tiruun`, `groonar` (the compiler loads the tree for every addition of those peoples and for Esiurth once it is a Tiruun realm) |
| Countries | none named; `countries` is empty |
| What one realm sees | Tiruun 49 focuses, Groonar 50 (the shared 4 trunk, 9 cairn, 10 sleep, 8 road, 7 or 8 stone, 6 variant and 5 convergence focuses) |
| Rows, columns | rows 0 to 13, columns 0 to 31 |
| Events | namespace `zin_shared_giant_holds`, ids 1 to 7 (7 is hidden: it gives the road spirit back) |
| Spirits | 21 (8 staged forms of the two counts, 4 of the road, 9 timed); three slots at most at once: cairn, sleep and tenure |
| Scripted effects, triggers | 31 effects, 7 triggers, 5 opinion modifiers; 6 `raw` blocks (five neighbour-opinion loops and the hidden removal of the tenure slot) |
| Data | `docs/design/focus/shared_giant_holds.json` |
| Icon handoff | `tools/content/data/focus_art_subjects_kinds_a/giant_holds.json` (67 subjects) |

### The realms at the start

| Realm | Kind | Place | Behaviour | Flavour in the tree |
| --- | --- | --- | --- | --- |
| Oraunos | Tiruun | Cold Lands, the heights above Austklev, one state | T | the pass-head hall is a stair cut into the cliff above the whalers' harbour (`a_roof_at_the_pass_head`) |
| Bruunar | Tiruun | East Lands, the Melty pocket, one state, holds the Melty Pass | T | the pass-head hall is a bunker at the foot of the glacier pass with a lamp lit toward the far side |
| Esiurth | Tiruun | East Lands, the drawn Esiurth, once W1 gives it the Tiruun | T | no gate: it takes the Tiruun view and the general form of the pass-head effect |
| Maruunos | Groonar | Dark Lands, the Giant Forest on the Giant River, two states | H | `the_felled_tracks`, and the Dondor letter of `the_speaking_stone` |
| Hapos | Groonar | Triton's Islands, the Hapos Mountains on Raerby, one state | H | `the_reef_stones`, and the Raerby letter of `the_speaking_stone` |

## Lore basis

- **Established (vault):** giants are few and enormous; the vault names the giants of Hirolon, the ice giants of Nivaros and the Forgotten Giants of the low hills, and "independent Dark Lands giants" (`04 - Peoples/Peoples of Aoaz.md`, `06 - Politics/Kingdoms Factions and Conflicts.md`).
- **Proposed in the dossiers (used here):** the Cairn-Faith, one stone for each year of a giant's life; the cairn-keepers who count years by stones; the judging of a quarrel by who can name the older cairn; Giants' Speech and its Cairn-tally script, a single great stroke on a stone for each word; a giant eats as much as a dozen men; the ice giants' toll on the herd roads; the giants of the Giant Forest behind a line of cairns that men and orcs do not cross; the Melty Pass as the one crossing of the glacier-capped Melty Mountains (`docs/lore/regions/hirolon.md`, `cold_lands.md`, `east_lands.md`, `dark_lands.md`, `tritons_islands.md`).
- **Proposed here:** both counts and their numbers; sleeping a lean year through as a practical custom (the old folk say a hall that lies down in autumn eats nothing until spring); carrying people over the ice as a service with a fee; the thrown stone as a drilled art; cairns raised on the glacier that the ice carries away; the fast dug into a crag; every name under "Names coined".
- **Left alone on purpose:** whether the giants of the Giant Forest are the Forgotten Giants of Hoorunoron (the tree names neither); why the provinces beyond the Melty Pass fell silent in 1A 1675 (the Bruunar tooltip says only that a lamp is kept lit toward the far side); where Nivaros and Hirolon once met; the reason the land was "asked for too much" (that phrase and the Eldest Cairn stay with Hirolon).
- Afrit and the Hidden Council are not named; no text carries `text_gate`.

## Design

| Br. | Branch | Rows | Opens | Focuses | Role |
| --- | --- | --- | --- | ---: | --- |
| T | Trunk: The Count of the Halls | 0 to 2 | start | 4 | the two counts, a fork (sit or walk), a stranger |
| A | **Cairn-Count** | 3 to 9 | all | 9 | the cairns: memory, claim, border |
| D | **Long Sleep** | 3 to 8 | all | 10 | the sleeping halls and the larder |
| B | **Tolls of the High Road** | 3 to 8 | all (head 1); arms by kind | 15 | head 1 shared; Tiruun arm 7 (the carrying trade), Groonar arm 7 (the closed way) |
| C | **Thrown Stone** | 3 to 9 | all (4 shared); arms by kind | 12 | shared 4; Groonar 5 (heavy), Tiruun 3 (light) |
| E | Variant: **The Moving Ice** (Tiruun) and **The Fast in the Crag** (Groonar) | 3 to 7 | by kind | 12 | 6 each |
| Z | Convergence | 11 to 14 | two capstones | 5 | the counts joined, the halls meet, the last stone |

| Who sees what | T | A | D | B | C | E | Z | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Tiruun realm (Oraunos, Bruunar, Esiurth) | 4 | 9 | 10 | 8 | 7 | 6 | 5 | 49 |
| Groonar realm (Maruunos, Hapos) | 4 | 9 | 10 | 8 | 8 | 6 | 5 | 50 |

`the_felled_tracks` and `the_reef_stones` are two realm variants of one rank (Maruunos and Hapos each see one, so no realm sees a gap).
`allow_branch` uses `kind` and `country` only, both fixed at game start.

## The mechanic: the two counts

Two country variables, each from 0 to 100, and a handful of scripted helpers.

| Name | Meaning | Start | Moves |
| --- | --- | --- | --- |
| `zin_shared_giant_holds_cairns` | the count of cairns raised and kept (memory, claim, border) | 20 (Tiruun), 30 (Groonar), set by `the_count_of_the_halls` | +10 by `raise_cairns`, +5 by `raise_a_cairn`, -10 by `cairns_fall`, never above 100 or below 0 |
| `zin_shared_giant_holds_sleepers` | the halls asleep, a quarter for each hall | 0 | +25 by `sleep_deeper`, -25 by `sleep_lighter`, set to 0 by `wake_all`, set to 100 by `the_long_sleep_kept`, never above 100 or below 0 |

| Scripted effect | What it does |
| --- | --- |
| `zin_shared_giant_holds_raise_cairns`, `_raise_a_cairn`, `_cairns_fall` | move the cairn count (10, 5, -10), cap it, then call the stage effect |
| `zin_shared_giant_holds_cairn_stage` | removes every cairn spirit, then adds exactly one by the count (below) |
| `zin_shared_giant_holds_sleep_deeper`, `_sleep_lighter`, `_wake_all` | move the sleep count (25, -25, to 0), cap it, then call the sleep stage effect |
| `zin_shared_giant_holds_sleep_stage` | removes every sleep spirit, then adds exactly one by the count |
| `zin_shared_giant_holds_road_stage` | removes the four road spirits, then, if the tenure slot is free, adds the one the realm's flags name (`road_kept`, `reckoners`, `way_kept`, `closed_way_open`, in that order) |
| `zin_shared_giant_holds_tenure_clear` | removes every timed spirit and every road spirit (a hidden effect) |
| `zin_shared_giant_holds_tenure_<key>_<days>` (16) | one per timed spirit and length: clears the tenure slot, adds the timed spirit, fires hidden event 7 a day after it runs out, and says so in its tooltip |
| `zin_shared_giant_holds_neighbours_night`, `_neighbours_judged`, `_neighbours_carrying`, `_neighbours_loaf`, `_neighbours_stone` | every neighbouring country gains the matching opinion of the realm (the five opinion modifiers below) |

| Scripted trigger | True when |
| --- | --- |
| `zin_shared_giant_holds_cairns_many` | the cairn count is 50 or more |
| `zin_shared_giant_holds_cairns_high` | the cairn count is 75 or more |
| `zin_shared_giant_holds_cairns_few` | the cairn count is below 25 |
| `zin_shared_giant_holds_sleepers_some` | at least one hall is asleep (25 or more) |
| `zin_shared_giant_holds_sleepers_many` | at least two halls are asleep (50 or more) |
| `zin_shared_giant_holds_sleepers_deep` | at least three halls are asleep (75 or more) |
| `zin_shared_giant_holds_tenure_free` | none of the nine timed spirits is held, so the road spirit may stand |

**Stage forms (the lifecycle of the two counts).** Each count is shown by one staged spirit, so that the realm never holds more than one cairn spirit and one sleep spirit.

| Count | Count value | Spirit (key) | Modifiers |
| --- | --- | --- | --- |
| Cairns | below 15 (failure form) | The Bounds Neglected (`bounds_neglected`) | defence of core lands -10%, calm -5% |
| Cairns | 15 to 44 | The Bounds Marked (`bounds_marked`) | defence of core lands +5%, calm +5% |
| Cairns | 45 or more | The Cairn-Line (`cairn_line`) | defence of core lands +10%, will to war +5%, calm +5% |
| Cairns | 75 or more and `line_unbroken` | The Unbroken Line (`line_unbroken`) | defence of core lands +20%, calm +10%, digging in +15% |
| Sleep | 25 | A Hall Asleep (`a_hall_asleep`) | supply use -10%, calm +5%, attack -5% |
| Sleep | 50 | Half the Halls Asleep (`half_the_halls_asleep`) | supply use -20%, calm +10%, attack -10%, defence -5% |
| Sleep | 75 or 100 | The Long Sleep (`the_long_sleep`) | supply use -30%, calm +10%, attack -20%, defence -10% |
| Sleep | 75 or 100 and `long_sleep_kept` | Asleep on the Hill (`asleep_on_the_hill`) | supply use -30%, calm +15%, attack -25%, defence of core lands +10% |

The thresholds (15, 45, 75; 25, 50, 75) sit only in the two stage effects and the six triggers; nothing else in the tree writes them.
Both realms start at The Bounds Marked (20 for the Tiruun, 30 for the Groonar) and only a fall from an event or a decision brings the failure form; the cairn count is the realm's one visible measure of how well it keeps its bounds.
The sleep count is the larder against the temper: a hall asleep saves the cheese (and costs strength); waking one is a decision that the decisions lane prices.

### How the counts are read

- `available`: `a_cairn_on_every_hill` (cairns 50 or more), `the_unbroken_line` (75), `the_stone_answers` (50), `the_last_stone_of_the_age` (75), `dreams_told_to_the_keepers` (a hall asleep and 25 cairns), `the_long_sleep_kept` (two halls asleep), `the_halls_wake` (one hall asleep), `a_stone_for_the_one_who_does_not_pay` (flag `toll_open`).
- Effects: `the_count_read_aloud` forks on 50 cairns (a half-year spirit or ten more cairns); `the_larder_kept` forks on a hall asleep; `the_count_and_the_sleep` forks on cairns 75 and a hall asleep.
- `ai`: the event chances and capstone weights read `cairns_few`, `cairns_high`, `sleepers_deep`.
- The two counts touch: `dreams_told_to_the_keepers` and the convergence turn the sleepers into cairns; `the_stone_answers` and the Rousing Horn turn them into soldiers; the capstones of the Long Sleep fork overwrite the sleep count.

## Spirits and their lifecycle

Three slots hold every spirit of the tree, one spirit each: the **cairn** slot (the four staged forms of the cairn count), the **sleep** slot (the four staged forms of the sleep count) and the **tenure** slot. The tenure slot holds the realm's road spirit (`pass_reckoners` then `high_road_kept` for the Tiruun, `closed_way` then `way_kept` for the Groonar) while no timed spirit runs, and any one of the nine timed spirits while it does. A timed spirit takes the place of the road spirit and of any other timed spirit that is running (the newest holds the slot); when it runs out, hidden event 7 sets the road spirit back from the realm's flags. A realm therefore never holds more than three focus-created spirits at once, lasting and timed counted together.

| Slot | Key | Name | Source | Days | Modifiers |
| --- | --- | --- | --- | ---: | --- |
| Tenure | `pass_reckoners` | The Pass-Reckoners | `the_pass_reckoners` (Tiruun), through `road_stage` | lasting | authority gain +10%, trade opinion +10% |
| Tenure | `high_road_kept` | The High Road Kept | `the_high_road_kept`, through `road_stage` | lasting | authority gain +15%, trade opinion +20%, calm +5% |
| Tenure | `closed_way` | The Closed Way | `no_road_through` (Groonar), through `road_stage` | lasting | defence of core lands +10%, calm +5% |
| Tenure | `way_kept` | The Way Kept Shut | `the_way_kept_shut`, through `road_stage` | lasting | defence of core lands +15%, calm +10%, trade opinion -10% |
| Tenure | `the_remembered` | The Dead Remembered | `cairns_of_the_dead`; the Raise a Cairn decision (90 days) | 180 or 90 | calm +10%, will to war +10% |
| Tenure | `kept_bounds` | The Count Read | `the_count_read_aloud`; the Raise a Cairn decision once the last stone is laid | 180 | calm +10%, authority gain +10% |
| Tenure | `stones_in_hand` | Stones in Hand | `the_throwing_ground`; the volley decision | 180 or 90 | attack +10%, defence +5% |
| Tenure | `full_larder` | The Larder Full | `sleep_in_turns`, `the_larder_kept`, `the_hunting_count`; the hunt decision | 180 or 90 | supply use -10%, calm +5% |
| Tenure | `dreamed_count` | The Dreamed Count | `dreams_told_to_the_keepers`, `the_count_and_the_sleep` | 180 | research speed +10%, calm +5% |
| Tenure | `moving_ice` | The Walking Cairns | `the_ice_that_remembers`, event 5 | 180 | winter attrition -15%, army speed +5% |
| Tenure | `rested_and_hungry` | Rested and Hungry | `the_halls_wake`, event 3, the Wake the Halls decision | 180 or 90 | attack +20%, organisation +10%, supply use +15% |
| Tenure | `fast_manned` | The Fast Manned | `the_fast_holds`; the withdrawal decision | 180, 120 or 90 | defence of core lands +20%, digging in +10% |
| Tenure | `stone_answers` | The Stone Answers | `the_stone_answers`; the rouse decision | 180 or 90 | attack +20%, defence +20% |

The cairn and sleep forms are in the stage table above. The nine timed spirits last at most half a year and have no other source than those named.

**Worst case, by realm** (from the focus, event and decision data over every legal completion; checked by script: each stage effect removes its whole slot and adds at most one spirit, every starter clears the tenure slot and adds one timed spirit, and no other effect, event or decision adds a spirit of the tree):

| Realm | Cairn slot | Sleep slot | Tenure slot | Held at most |
| --- | --- | --- | --- | ---: |
| Oraunos, Bruunar, Esiurth (Tiruun) | one of the four cairn forms | one of the four sleep forms | `pass_reckoners` or `high_road_kept`, or one of `the_remembered`, `kept_bounds`, `stones_in_hand`, `full_larder`, `dreamed_count`, `moving_ice`, `rested_and_hungry` | 3 |
| Maruunos, Hapos (Groonar) | the same four | the same four | `closed_way` or `way_kept`, or one of `the_remembered`, `kept_bounds`, `stones_in_hand`, `full_larder`, `dreamed_count`, `rested_and_hungry`, `fast_manned`, `stone_answers` | 3 |

## Opinion modifiers

| Key | Name | Value | Used by |
| --- | --- | ---: | --- |
| `night_under_the_roof` | A Night Under the Roof | +10 | event 1, event 6, `one_night_under_the_roof` |
| `older_cairn_judged` | Judged by the Older Cairn | +15 | event 2, `the_cairn_court`, `a_count_for_the_neighbours` |
| `fair_carrying` | A Fair Carrying (trade) | +10 | event 4, `a_fee_cut_in_stone`, `the_great_haul` |
| `loaf_and_warning` | A Loaf and a Warning | +5 | `a_loaf_and_a_warning`, `the_speaking_stone` |
| `stone_at_the_door` | A Stone at the Door | -15 | events 1, 2 and 4, `a_boulder_across_the_track` |

## Events

Six events, each with two to four options, the non-committal option first, `ai_chance` on every option.

| Id | Title | Fired by | Options |
| --- | --- | --- | --- |
| 1 | A Stranger at the Bounds | `a_stranger_at_the_bounds` | see him to the next cairn (+5 cairns); a night under the roof (flag `guest_right`, neighbours' goodwill, -25 authority); a stone set down in front of him (flag `stone_warned`, neighbours cool, will to war +5%) |
| 2 | The Older Cairn | `the_older_cairn` | walk the bounds (+5 cairns); the older cairn is ours (+10 cairns, neighbours cool, flag `hillside_won`); the older cairn is theirs (neighbours' goodwill, +5 cairns, -25 authority) |
| 3 | A Giant Wakes Hungry | `the_temper_of_the_hall` | feed him (calm -5%); put him on the bounds (+10 cairns, a hall wakes); back to bed with a pie (-25 authority, calm +5%); wake the rest (all halls wake, `rested_and_hungry` for 90 days) |
| 4 | The Tracks Round the Line | `the_ways_over_the_heights` | count the tracks (a cairn falls); send a giant to the inn (+50 authority, a fair carrying); drop a boulder (neighbours cool, +5 army experience); raise a cairn where the track crosses (+10 cairns, -25 authority) |
| 5 | A Cairn Walks Off the Ice (Tiruun) | `the_ice_walked_in_spring` | leave it, count it (+5 cairns); carry it back (+10 cairns, -25 authority); let the fox keep it (calm +5%, `moving_ice`) |
| 6 | The Halls Meet | `the_halls_meet` | stand as it is (+5 cairns); open the field to guests (+50 authority, goodwill, flag `field_opened`); close it (calm +5%, will to war +5%, flag `field_closed`); sleep on it (a hall lies down, +5 cairns) |

The pictures are catalogue event pictures (`generic_wilds`, `grey_ford_truce`, `court_feast`, `strait_toll`, `mirolon_passes`, `concord_council`); none is gated and none is a news picture.

## Route plans

### Trunk: The Count of the Halls (4)

`the_count_of_the_halls` (root) keeps two counts and sets the variables and the flag `counted`.
The first choice is by the second row: **`sit_by_the_cairns`** (one hall lies down at once, +10 cairns, flag `sat`) against **`walk_the_bounds`** (the bounds are walked, +5 cairns, 10 army experience, a path, flag `walked`), mutually exclusive, 35 days each.
`a_stranger_at_the_bounds` follows either and fires event 1, whose three answers (a roof, a stone, the keepers) are the realm's first statement of temper; the guest-right and stone-warned flags are read later.
The four branches (A, D, B, C) and the realm's variant (E) all open from the stranger.

### A. Cairn-Count (9): memory, claim, border

`the_first_cairn_raised` (+10, opens the Raise a Cairn family) leads to the fork **`cairns_of_the_dead`** (life-cairns: the memory; +10, `the_remembered`, flag `dead_cairns`) against **`cairns_on_the_bounds`** (border cairns: +10, a bunker, flag `bound_cairns`).
`the_older_cairn` (the law: a quarrel is judged by the older cairn; flag `older_cairn`, event 2) opens the claim decisions.
`stone_by_sledge_and_shoulder` (two infrastructure, flag `stone_road`: every cairn decision costs half) then `the_cairn_court` (research in walls, goodwill, flag `cairn_court`) make the court at **Urmaarun**.
`the_count_read_aloud` (a half-year spirit at 50 cairns or more, ten more cairns below it) and `a_cairn_on_every_hill` (needs 50 cairns; two bunkers, +5 cairns) are the two optional deepenings.
The capstone **`the_unbroken_line`** (105 days, needs 75 cairns; flag `line_unbroken`, a bunker, the lasting form of the cairn spirit, cairn decisions at a quarter of their cost) is the **Ornbruun**.

### D. Long Sleep (10): the larder against the temper

`the_sleeping_hall` (**Hunumos**; flags `wake_open`; opens the Sleep decisions) is followed by the fork **`sleep_in_turns`** (a rota: keeps a hall in four asleep, `full_larder`, flag `sleep_rota`) against **`sleep_all_winter`** (+50 sleepers, will to war -5%, flag `winter_sleep`).
`the_larder_kept` (half a year of full larders and 1,000 levies if a hall is asleep; calm +5% otherwise; flag `larder_kept`) opens two parallel threads: `the_temper_of_the_hall` (event 3) leading to `the_waking_watch` (a bunker, 10 army experience, flag `waking_watch`: the decisions never send more than three halls to sleep while it stands), and `dreams_told_to_the_keepers` (needs a hall asleep and 25 cairns; +10 cairns and `dreamed_count`) leading to `the_rousing_horn` (200 giant gear, flag `rousing_horn`: waking a hall takes a day and half the authority).
The capstone fork: **`the_long_sleep_kept`** (105 days, needs two halls asleep; sleep set to 100, flag `long_sleep_kept`, the lasting form `asleep_on_the_hill`) against **`the_halls_wake`** (105 days, needs one hall asleep; all halls wake, `rested_and_hungry`, will to war +10%, flag `halls_woken`).
The realm that sleeps through the age and the realm that wakes for it are opposite endings.

### B. Tolls of the High Road (15): the carrying trade or the closed way

The shared head `the_ways_over_the_heights` (event 4, flag `road_open`) opens the arm of the realm's kind.
**Tiruun arm, the carrying trade (7).** `bearers_of_the_pass` (flag `toll_open`, opens the Set the Toll family; infrastructure) leads to the fork **`a_fee_cut_in_stone`** (a posted fee: +25 authority, goodwill, flag `toll_posted`) against **`a_fee_bargained_each_time`** (+75 authority, flag `toll_bargained`); then `the_pass_reckoners` (the lasting spirit, flag `reckoners`); then two works, `a_roof_at_the_pass_head` (flag `pass_head`; the Bruunar bunker or the Oraunos stair **Daronun**) and `the_great_haul` (+75 authority, goodwill, flag `great_haul`: a ship carried over the heights); the capstone `the_high_road_kept` (swaps in `high_road_kept`, flag `road_kept`).
**Groonar arm, the closed way (7).** `no_road_through` (the lasting spirit `closed_way`, flag `closed_way_open`) leads to the fork **`a_loaf_and_a_warning`** (goodwill +5, calm +5%, flag `loaf_warning`) against **`a_boulder_across_the_track`** (neighbours cool, 10 army experience, a bunker, flag `boulder_across`); then `one_night_under_the_roof` (the guest-right: the first night is free, a second visit adds ten cairns; flag `guest_right`); then `giants_on_the_line` (a bunker, 200 giant gear, 10 army experience, flag `line_manned`) and `a_cairn_where_the_track_ends` (+10 cairns, a bunker); the capstone `the_way_kept_shut` (swaps in `way_kept`, flag `way_kept`).

### C. Thrown Stone (12): the drilled art

`a_stone_in_the_hand` (10 army experience, flag `stone_open`, opens the Thrown Stone family) leads to the fork **`rounded_by_the_river`** (200 giant gear, flag `light_stone`) against **`cut_at_the_quarry`** (a siege research bonus, a workshop, flag `heavy_stone`), then `the_throwing_ground` (**Bronduunar**; `stones_in_hand`, 25 army experience, +5 cairns, flag `throwing_ground`).
**Groonar, heavy (5).** `the_stone_before_the_word` (will to war +10%, flag `stone_first`) leads to the realm variant (`the_felled_tracks` for Maruunos: a bunker, a walls research bonus, flag `tracks_felled`; `the_reef_stones` for Hapos: a coastal bunker, a walls bonus, flag `reef_stones`), then `the_thrown_host` (300 giant gear, 25 army experience, flag `thrown_host`), then the capstone **`the_stone_answers`** (105 days, needs 50 cairns; flag `stone_answers`, a hall wakes, `stone_answers` for half a year).
**Tiruun, light (3).** `blocks_of_blue_ice` (200 giant gear, flag `blue_ice`), `the_slide_above_the_pass` (a bunker, flag `slide_set`) and `a_stone_for_the_one_who_does_not_pay` (needs `toll_open`; +50 authority, flag `toll_enforced`), which ties the thrown stone to the toll.

### E. The kind's own branch (6 and 6)

**Tiruun, The Moving Ice.** `cairns_on_the_ice` (**Tiruunhir**; +10 cairns, flag `ice_cairns`: the glacier now and then takes one) leads to `the_ice_walked_in_spring` (event 5, a beacons research bonus), then to the fork **`follow_the_ice_down`** (+10 cairns, two works, flag `ice_followed`) against **`hold_the_line_against_the_ice`** (two bunkers, a walls bonus, flag `ice_held`), beside `the_hunting_count` (`full_larder`, 1,000 levies, flag `ice_hunt`), and the capstone `the_ice_that_remembers` (+10 cairns, a bonus, `moving_ice`, flag `ice_remembers`; an unread stone found in the ice, left as a mystery).
**Groonar, The Fast in the Crag.** `the_fast_in_the_crag` (**Orngorun**; a bunker, flag `fast_open`) leads to the fork **`a_hall_cut_deep`** (a hall sleeps, a bunker, flag `deep_hall`) against **`a_wall_cut_high`** (two bunkers, a walls bonus, flag `high_wall`), then `the_quarry_that_is_a_hall` (a workshop, infrastructure, a walls bonus, flag `quarry_hall`), `the_speaking_stone` (a letter in one stroke: goodwill with Dondor for Maruunos, Raerby for Hapos, the neighbours otherwise; +25 authority; flag `speaking_stone`) and the capstone `the_fast_holds` (`fast_manned`, flag `fast_holds`).

### Z. Convergence (5)

`the_count_and_the_sleep` needs one capstone from each of two groups (cairns or road: `the_unbroken_line`, `the_high_road_kept`, `the_way_kept_shut`; sleep, stone or kind: `the_long_sleep_kept`, `the_halls_wake`, `the_stone_answers`, `the_ice_that_remembers`, `the_fast_holds`), so a realm must finish two long routes.
It sets the flag `counts_joined` and either a half-year `dreamed_count` (cairns 75 and a hall asleep) or ten more cairns.
The fork **`a_count_for_the_neighbours`** (the count cut in stone and sent to every neighbour; goodwill, +50 authority, flag `count_shared`) against **`a_count_for_the_halls_alone`** (the count closed; a bunker, calm +5%, will to war +5%, flag `count_closed`) leads to `the_halls_meet` (event 6), and the capstone `the_last_stone_of_the_age` (140 days, needs 75 cairns; sets the count to 100, flag `age_closed`, 25 army experience) ends the age's count and turns the Raise a Cairn decisions into the decision to begin a new cairn.

## Decision families

The compiler writes no decisions; the decisions lane builds them from this table.
A focus opens a family with a country flag, a later focus sharpens it with a second flag.
Authority is political power; numbers are multiples of 5.

| Family | Opened by (flag) | Sharpened by | Decisions (cost, cooldown) | Effects | AI |
| --- | --- | --- | --- | --- | --- |
| **Raise a Cairn** | `the_first_cairn_raised` (`cairns_open`) | `stone_road` (cost x 1/2), `line_unbroken` (cost x 1/4), `older_cairn`, `dead_cairns`, `cairn_court`, `age_closed` | *Raise a Cairn on the Bounds*: 40 authority, 60 days, not under `long_sleep_kept`, count below 100: `raise_a_cairn`. *Raise a Life-Cairn* (needs `dead_cairns`): 25 authority, 180 days: `raise_a_cairn` and `the_remembered` 180 days. *Name the Older Cairn* (needs `older_cairn`, 50 cairns): 50 authority and 10 cairns spent (`cairns_fall`), 365 days: a claim on one border state of a neighbour, whose opinion falls (`stone_at_the_door`); free of the cairn cost once after `hillside_won`. *Hear a Neighbour at the Court* (needs `cairn_court`): 25 authority, 180 days: `neighbours_judged`. *Begin a New Cairn* (after `age_closed`): 50 authority, 180 days: `kept_bounds` for 180 days. | Groonar H: raises when below 50 and has more than 100 authority, names the older cairn only against a neighbour that borders a claimed state. Tiruun T: raises when below 75, hears neighbours often. |
| **Set the Toll** (Tiruun) | `bearers_of_the_pass` (`toll_open`) | `toll_posted` or `toll_bargained`, `reckoners`, `toll_enforced` (+25%), `great_haul`, `road_kept` | *Carry a Caravan over the Heights*: 25 authority, 60 days, not under `sleepers_deep`: +20 authority (posted) or +35 when the neighbours' opinion is positive and +20 when not (bargained), +10 unposted; the enforced toll, the great haul and the kept road add 5 each (50 at most); `neighbours_carrying` when posted. *Carry a Great Load* (needs `great_haul`): 50 authority, 365 days: +100 authority, a hall wakes (`sleep_lighter`). *Open the Road to a Great Realm* (needs `road_kept`): 100 authority, 365 days: `neighbours_carrying` and a lasting trade-opinion gain with the nearest great realm. | T: always carries when able, opens the road once `road_kept`. |
| **Wake the Sleepers** | `the_sleeping_hall` (`wake_open`) | `sleep_rota` (never below one hall asleep), `winter_sleep`, `larder_kept`, `waking_watch` (never above three halls), `rousing_horn` (cost x 1/2, cooldown 3 days), `deep_hall`, `long_sleep_kept`, `halls_woken` | *Send a Hall to Sleep*: 25 authority, 90 days: `sleep_deeper`. *Wake a Hall*: 50 authority (25 with the horn), 30 days (3 days with the horn): `sleep_lighter`. *Wake the Sleepers*: 100 authority, 365 days, only at war: `wake_all`, `rested_and_hungry` for 90 days; under `long_sleep_kept` it needs a war on the bounds. | H: sends a hall to sleep in peace when the larder is short, wakes all at war and keeps one watch up. T: sleeps less, wakes early. |
| **Turn a Caravan Back** (Groonar) | `no_road_through` (`closed_way_open`) | `loaf_warning` or `boulder_across`, `guest_right`, `line_manned`, `way_kept` | *Turn a Caravan Back*: 25 authority (paid back at once), 60 days: `neighbours_loaf` (loaf) or `neighbours_stone` and 5 army experience (boulder). *Hold a Stranger to One Night* (needs `guest_right`): 10 authority, 90 days: `neighbours_night`. | H: turns back every caravan, never holds a stranger twice. |
| **Hurl a Stone** (both; heavy for Groonar) | `a_stone_in_the_hand` (`stone_open`) | `light_stone`, `heavy_stone`, `throwing_ground`, `stone_first` (the warning costs nothing), `stone_answers`, `thrown_host`, `slide_set`, `toll_enforced` | *Hurl a Warning Stone*: 25 authority (free with `stone_first`, half after `stone_warned`), 90 days: `neighbours_stone`. *Answer a Raid with a Volley*: 50 authority, 180 days, at war: `stones_in_hand` for 90 days and 5 army experience. *Rouse a Hall to the Line* (needs `stone_answers`): 50 authority, 365 days, at war: `sleep_lighter` and `stone_answers` for 90 days. *Loose the Slide* (needs `slide_set`, Tiruun): 25 authority, 365 days, at war: `stones_in_hand` for 90 days and the pass closes to the enemy for the season. | H: warns first, volleys at once at war. T: volleys only to protect the road. |
| **Withdraw into the Fast** (Groonar) | `the_fast_in_the_crag` (`fast_open`) | `deep_hall`, `high_wall`, `quarry_hall`, `speaking_stone`, `fast_holds` | *Withdraw into the Fast*: 50 authority, 365 days, at war: `fast_manned` for 90 days, a hall sleeps (`sleep_deeper`) if `deep_hall`. *Send a Stroke on a Stone* (needs `speaking_stone`): 10 authority, 180 days: `neighbours_loaf`. | H: withdraws when the cairn count falls below 25 or the capital is threatened. |
| **Walk the Ice** (Tiruun) | `cairns_on_the_ice` (`ice_cairns`) | `ice_followed` or `ice_held`, `ice_hunt`, `ice_remembers` | *Walk the Ice in Spring*: 25 authority, 365 days: fires event 5. *Hold the Hunt* (needs `ice_hunt`): free, 180 days: `full_larder` for 90 days and 500 levies. | T: walks the ice each spring. |
| **Send the Count** (both, late) | `the_count_and_the_sleep` (`counts_joined`) | `count_shared` or `count_closed`, `field_opened`, `field_closed` | *Send a Stone Copy of the Count* (needs `count_shared`): 25 authority, 365 days: `neighbours_judged`. *Turn a Reader Away* (needs `count_closed`): free, 90 days: calm +5% for 90 days. | T: sends. H: turns away. |

The events also set the flags `guest_right`, `stone_warned`, `hillside_won`, `field_opened` and `field_closed`; the families above read them.

## AI notes

Every focus carries `ai` (`base` 30 to 100 in multiples of 5, factors 0.3 to 3). No tree-wide `ai_strategies`: the realms have no certain neighbour, and the AI lane (W5) writes behaviour plans.

- **Tiruun (T: trader, guide).** Takes `walk_the_bounds` (x2), `sleep_in_turns` (x2), the fork `a_fee_cut_in_stone` when the story is historical (x2), the Toll arm in full, `the_halls_wake` (x3 against the long sleep), `a_count_for_the_neighbours` (x3), and answers events with the fee and the roof. Does not weight the Groonar arm, the thrown host, or the fast (they are hidden). In the Thrown Stone branch it weights only `blocks_of_blue_ice`, the slide and the enforced toll.
- **Groonar (H: isolated, hostile).** Takes `sit_by_the_cairns` (x2), `cairns_on_the_bounds` (x2), `sleep_all_winter` (x2), `the_long_sleep_kept` (x3, a further x2 at three halls asleep), `the_stone_before_the_word`, the closed way, the loaf only when historical, `a_count_for_the_halls_alone` (x3), and answers events with the stone. Never weights an alliance, a guarantee or a faction; no focus declares a war goal or a claim by itself (claims come only from *Name the Older Cairn*, which needs a neighbour's border state).
- **Capstones** are weighted 30 to 35 each and gated by `available` (cairns 75, two halls asleep), so the AI does not click a capstone it cannot take.
- **Events.** First options are non-committal and carry middling weight; kind factors push the Tiruun to the roof, the fee and the fair judgement, the Groonar to the stone, the boulder and the older cairn; `the_halls_meet` reads `count_shared` and `count_closed`.
- **Unrunnable premises.** The sleep capstones read the sleep count, the stone capstone and the cairn capstone read the cairn count; the toll-enforcement focus reads `toll_open`; none is weighted when its premise is false because each carries `available`.

## Reward variety

| Reward kind | Focuses | Examples |
| --- | --- | --- |
| Lasting staged spirits (the counts and the road) | 4 road forms through `road_stage`, plus 8 staged forms | `the_pass_reckoners`, `the_high_road_kept`, `no_road_through`, `the_way_kept_shut`, the cairn and sleep forms |
| Timed spirits (the tenure slot) | 12 | `the_remembered`, `stones_in_hand`, `full_larder`, `rested_and_hungry`, `moving_ice`, `fast_manned` |
| Buildings in the realm | 22 | bunkers on the cairn-fields and the line, infrastructure on sledge-roads and the stair, a coastal bunker among the reef-stones, workshops at quarries |
| Research bonuses | 9 | walls, siege, beacons |
| Equipment | 5 | giant gear |
| Levies | 2 | the larder frees the hunters |
| Opinion modifiers | focuses and events | neighbours' goodwill or coolness |
| Variable moves | 32 calls | cairns +5 or +10, sleepers +25 or -25 |
| Flags that open or sharpen decision families | 59 | the table above |
| Events | 6 focus-fired | a stranger, a boundary, a hungry giant, tracks round the line, a cairn on the ice, the halls meet |
| Authority, calm, will to war, army experience | 6, 3, 4, 8 | small and never alone |

Authority is the reward of six focuses (25, 75, 75, 50, 50 and 25) and never of a focus that has no other effect.

## Exploit review

- **Repeated variable gains.** Every gain is capped in the scripted effect (100); the focuses are one-time, the decisions cost authority and a cooldown (a cairn costs 40 authority and 60 days, 10 with the unbroken line).
- **Cairn farming.** The last stone sets the count to 100 and closes the raise decisions; the failure form needs falls from events (-10) and the claim decision (-10).
- **Sleep abuse.** Waking costs authority and cooldown; the watch and the rota set a floor and a cap; the long sleep sets the count to 100 and cannot be undone by the ordinary decisions; the waking fork resets it to 0.
- **Early sleep penalty.** `sit_by_the_cairns` and `sleep_all_winter` together put a Groonar realm at 75 early, the Long Sleep form (attack -20%, defence -10%); that is a real cost the player chose.
- **Route switching.** Forks (`sit_by_the_cairns` or `walk_the_bounds`, the dead or the bounds, the rota or the winter, the two sleep capstones, the posted or the bargained fee, the loaf or the boulder, the river or the quarry, follow or hold the ice, the deep hall or the high wall, the neighbours or the halls alone) are all mutually exclusive both ways.
- **Convergence.** The first convergence focus needs two capstones, so a realm cannot reach the last stone without finishing two long routes.
- **Equipment, manpower and authority.** Giant gear totals at most 1,300 over a realm's whole tree; levies 1,000 twice; authority rewards are six single payouts; the toll decisions earn at most twice what they cost (50 authority for 25).
- **Claims.** No focus grants a claim or a war goal.
- **Timed stacking.** Only one timed spirit runs at a time: a new one takes the place of the one running and of the road spirit, each lasts at most half a year, and the realm never holds more than three spirits of the tree.

## Route coverage

| Required route (brief) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Root and a short trunk of three to six, first choice by row two | `the_count_of_the_halls`, the fork `sit_by_the_cairns` or `walk_the_bounds`, `a_stranger_at_the_bounds` | done | 4 focuses |
| Cairn-Count | branch A, 9 focuses | done | fork, spirit stages, claim law, court, capstone |
| Tolls of the High Road | branch B, shared head and the Tiruun arm (7), full | done | the carrying trade, fee fork, spirit swap, capstone |
| Thrown Stone | branch C, shared 4, Groonar 5 (heavy), Tiruun 3 (light) | done | stone fork, drill ground, kind arms |
| Long Sleep | branch D, 10 focuses, shared | done | fork, larder, temper, dreams, capstone fork |
| Tiruun trade full, Groonar hostile (Thrown Stone, Long Sleep heavy) | Tiruun arm of B; Groonar arm of B is the closed way; C heavy for Groonar; AI weights on D for Groonar | done | the Groonar replace the toll with a shut way, as K94's hostile behaviour asks |
| A fifth variant branch where a tree serves two kinds | branch E, 6 and 6 | done | the Moving Ice, the Fast in the Crag |
| Late convergence of four to six | branch Z, 5 | done | needs two capstones |
| Mechanic with two variables, declared effects and triggers | cairns and sleepers; 31 effects, 7 triggers | done | `zin_shared_giant_holds_` prefix |
| Decision families: Raise a Cairn, Set the Toll, Wake the Sleepers | the table above | done | plus four more families |
| Three to six events | 6 (plus one hidden) | done | two to four options each |
| At most three focus-created spirits at once | cairn, sleep and tenure slots | done | timed spirits share the tenure slot with the road spirit |
| Realms: Oraunos, Bruunar, Esiurth, Maruunos, Hapos | the kinds load the tree for them | done | `serves 5` in the check |
| No repetition of Hirolon or Nivaros | different focuses, names, spirits, events | done | the Eldest Cairn count and the Frost-King's toll roads stay theirs |
| Size 40 to 70, aim 54 to 64 | 67 | above the aim, within the ceiling | the branches are 8 or more focuses, and two kinds share them |
| Branches of 8 to 11 | A 9, D 10, B 8 per kind, C 7 or 8, E 6, Z 5 | partly | Tiruun Thrown Stone is 7 and the variant branch is 6 by design |

## Balance pass of 9 November 2026

**Spirit cap.** The rule is three focus-created national spirits at once on any route, lasting and timed together.

| | Before | After |
| --- | --- | --- |
| Tiruun (Oraunos, Bruunar, Esiurth) | 10: cairn, sleep and road forms plus seven timed spirits that could run together (`the_remembered`, `kept_bounds`, `stones_in_hand`, `full_larder`, `dreamed_count`, `moving_ice`, `rested_and_hungry`) | 3: cairn, sleep, tenure |
| Groonar (Maruunos, Hapos) | 11: the same three plus eight timed spirits (`the_remembered`, `kept_bounds`, `stones_in_hand`, `full_larder`, `dreamed_count`, `rested_and_hungry`, `fast_manned`, `stone_answers`) | 3: cairn, sleep, tenure |

Changes: the road spirit and the nine timed spirits share one slot, the tenure slot. Every `timed_spirit` effect of a focus or an event, and every `add_timed_idea` of a decision, is now a call of `zin_shared_giant_holds_tenure_<key>_<days>` (16 effects), which clears the slot, adds the timed spirit and fires hidden event 7 a day after it runs out; the event runs `zin_shared_giant_holds_road_stage`, which gives the road spirit back from the realm's flags. The road focuses (`the_pass_reckoners`, `the_high_road_kept`, `no_road_through`, `the_way_kept_shut`) set their flag and call the stage effect instead of adding and swapping. The spirits keep their modifiers, sources and lengths. The nine timed spirits and the road forms now name their own icons (the ones they showed before). The choices and the two counts are unchanged.

What the player gives up: while any timed spirit runs, the road spirit is set aside, and a timed spirit that is started while another runs replaces it. The *Raise a Cairn* decision gives one timed spirit, not two: the dead remembered (90 days) when `dead_cairns` is set, otherwise the count read (180 days) once the last stone is laid. *Hurl a Stone* in a war gives `stone_answers` alone when it also rouses a hall, otherwise `stones_in_hand`.

**Decisions.**

| Decision | Before | After |
| --- | --- | --- |
| A Caravan at the Heights | cost 0, 60 days; Tiruun 15 to 50 and more authority (posted 25, bargained 25 or 50, unposted 15, enforced +5, great haul +10, kept road +10: 75 at most), Groonar free army experience | cost 25, 60 days; Tiruun posted 20, bargained 20 or 35, unposted 10, enforced +5, great haul +5, kept road +5 (50 at most, twice the cost); Groonar 25 authority back at once, so the shut way costs nothing and earns no authority |

The other decisions already priced their authority: a cairn 40 authority for 20 or 30 back, the older cairn 50 authority, the sleep and the wake 25 and 50, the stone 25, the high ground 50 (with 500 levies once a year), the count 25 for 25 back. Every decision has a cooldown (30 to 365 days). No AI weight was touched.

## Names coined

All coined in Giants' Speech (`gigantic`, `tools/content/data/world/languages.json`: no k, z or x; names of three or four syllables; long vowels doubled), checked against `docs/design/world_names.json` and the vault.

| Name | Reading | Used for |
| --- | --- | --- |
| Hunumos | `hunum` "sleep" + `-os` "seat" | the sleeping hall (`the_sleeping_hall`) |
| Ornbruun | `orn` "high" + `bruun` "wall" | the unbroken line of cairns, as strangers call it (`the_unbroken_line`) |
| Urmaarun | `urmaar` "old" + `-un` "great place" | the court of the cairns (`the_cairn_court`) |
| Bronduunar | `bronduun` "thunder" + `-ar` "peak" | the throwing ground (`the_throwing_ground`) |
| Orngorun | `orn` "high" + `gorun` "fort" | the fast in the crag (`the_fast_in_the_crag`) |
| Daronun | `daron` "step" + `-un` "great place" | the stair above the whalers' harbour of Oraunos (a tooltip) |
| Tiruunhir | `tiruun` "ice" + `hir` "ring" | the cairns on the ice (`cairns_on_the_ice`) |

## Simplifications

- The tenure slot trades the road spirit for the timed ones while they run. A realm that uses the decisions often holds a timed spirit most of the year and its road spirit in the gaps; the road decisions read flags, not the spirit, so nothing else changes.
- The decision-family table above is the design table; the decisions as built are in `tools/content/data/decisions_kinds_a/giant_holds.json` and the balance pass of 9 November 2026 states their present costs.
- Layout: the focus positions are a rough grid in column bands; `tools/focus_layout` and the MCP focus renderer were not run in this lane, so no layout verdict or render exists.
- The scripted effects and triggers write their thresholds and steps as literals because the tree format has no script constants; they are in two stage effects, three move effects and six triggers (one place each).
- The decisions are described, not built; the sharpened effects (halved costs, cooldowns, floors and caps) belong to the decisions lane and are not enforced by the tree.
- The five neighbour-opinion effects use `raw` (`every_neighbor_country`) because the opinion vocabulary names a single country.
- No flag-driven icons: the focuses carry catalogue icons until the per-focus plates are accepted.
- The Groonar realms have no tree-level claim: a realm that is meant to war for claimed states must take them through *Name the Older Cairn* once the decisions lane has built it.
- The Esiurth realm takes the Tiruun view with no gate of its own.
- Nothing in this tree changes the Hirolon or Nivaros trees, the roster, the map or the compiler.

## Decision flags that the focuses set

The decisions lane reads these country flags (set by focus rewards, listed here so that no flag is missing from the spec); what each decision does is described under the decision families above.

| Flag | Note |
| --- | --- |
| `zin_shared_giant_holds_cairns_open` | set by a focus of the tree |
| `zin_shared_giant_holds_wake_open` | set by a focus of the tree |
| `zin_shared_giant_holds_road_open` | set by a focus of the tree |
| `zin_shared_giant_holds_toll_open` | set by a focus of the tree |
| `zin_shared_giant_holds_closed_way_open` | set by a focus of the tree |
| `zin_shared_giant_holds_stone_open` | set by a focus of the tree |
| `zin_shared_giant_holds_fast_open` | set by a focus of the tree |
| `zin_shared_giant_holds_field_opened` | set by a focus of the tree |

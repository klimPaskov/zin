# Shared tree: the ghost realm of Filion

**Status:** Proposed. Written 9 November 2026 by the kinds-A focus worker (wave W4a) for decisions K94 and K96; not yet reviewed by the lead or the owner. Every focus, spirit, event, number and name below that is not cited to the vault, the roster or an owner decision is proposed lore and design. **Priority:** 6. **Phase:** 6 (tier C, shared).

## Purpose

One focus tree for the ghost realm of Filion, the Lost Lands under the Herrodon crest, where the Nyelith keep the shore.
The ghosts are souls held back from Zol by the stillness of the Kusmeel, and why the stillness holds them is a mystery that this tree never explains.
The tree is about what the held do with the time they have: count their names, keep the stillness where it reaches, decide how far the living may come, and in the end choose between letting the held go and keeping them.
The whole of it is the realm's own story, told in the realm's own plain voice, and every claim about the stillness is a belief held by someone on the shore.

| Item | Value |
| --- | --- |
| Tree id | `shared_nyelith` (focus ids `zin_shared_nyelith_<key>`) |
| Tier | C, shared (40 to 70 focuses); 51 focuses |
| Kind | `nyelith`; `countries` is empty |
| Realm served | Filion (FIL, a roster addition, three states, behaviour H) |
| What the realm sees | all 51: there are no kind variants and no hidden branch |
| Columns, rows | 0 to 11, 0 to 17 |
| Events | namespace `zin_shared_nyelith`, ids 1 to 7 (two hidden) |
| Spirits | 21 (17 lasting, 4 timed); at most three held at once, timed ones counted |
| Scripted effects, triggers | 12 and 8, all prefixed `zin_shared_nyelith_`; one raw block (the settle effect) |
| Data | `docs/design/focus/shared_nyelith.json` |
| Plates | `tools/content/data/focus_art_subjects_kinds_a/nyelith.json` |

## Lore basis

- **Established:** Filion's ghost realm holds the Lost Lands, and ghosts are souls held back from Zol by the Kusmeel's stillness, and why stays a mystery (K94, `docs/plans/owner_review_20261105/creature_realms.md`).
  The realm is the kind Nyelith, one realm, behaviour H, with the branches Drowned Archive, Stillness of the Shore, Call the Living and Release or Keep.
  The Lost Lands are the north coast under the Herrodon rim and nobody lives there (`docs/lore/regions/magical_lands.md`).
  Zol is the Old God of Death, the black north is the Dead Lands and Zol's realm is Umbravel (K85); the tree names Zol once, as a belief of the held, and never Zol's servant.
- **From the people's own row** (`tools/migrations/additions/peoples.mjs`, culture `shore_ghosts`, faith `held_breath`): the eldest of the held souls speaks for the shore and the others keep still; where the stillness reaches they keep the shore and where it ends they fade; the empty halls of old Filion are kept as they were; the held speak the tongue they spoke alive and say why the stillness holds them they do not.
  The portrait kind gives them drowned sailors, scribes, nobles and smiths of many ages.
- **Proposed in the dossier and used here as the old folk's tale:** the elves of the north coast left the shore when the stillness crept onto it (`magical_lands.md`, 2A late, marked P); the hill elves of Herrodon remember the lost kin of the west (`regional_herrodon`).
  The tree gives this only in the mouth of the hill elves ("the hill elves say they left the halls") and gives the Archive's age only as the old folk's saying.
- **Proposed here:** every focus, spirit, event, opinion modifier and number; the three counts (Names Kept, Names Fading, the Stillness) and the two price counts (the Quiet, the Released); the Readers, the Eldest's Circle, the Eskaryn Stair, Wenlow Quay, the Lamp Stair, the ferry and its charter, the kin on the strand, and the two endings.
- **Kept open on purpose:** why the stillness holds the held; what the stillness is; where the held go when they are let go; what Zol wants of them, or whether he wants anything.
  No text answers any of these, by hint or by joke.
  The Magic and Sustenance note of the vault (what a servant collects for Zol is unknown) is respected: the tree never says that Zol collects or feeds on souls.

## Design

| Br. | Branch | Columns | Rows | Opens | Focuses | Role |
| --- | --- | --- | --- | --- | ---: | --- |
| - | Root and trunk | 5 to 7 | 0 to 2 | start | 5 | the counts; who speaks (a fork); the halls; the war year |
| A | The Drowned Archive | 0 to 3 | 3 to 10 | the halls | 11 | politics and research: Names Kept, Names Fading |
| B | The Stillness of the Shore | 5 to 7 | 4 to 10 | the halls | 10 | defence: the Stillness as a ward |
| C | Call the Living | 8 to 11 | 3 to 10 | the halls | 10 | outward: pilgrims or scribes, the ferry, the kin |
| D | Convergence | 3 to 8 | 11 to 12 | two of the three capstones | 4 | the pairs of capstones and the last count |
| E | Release or Keep | 3 to 9 | 13 to 17 | the last count | 11 | the true fork and its two roads |

Branches A, B and C are laid out side by side below the shared halls, and each is open from the halls, so the order is the player's.
The convergence asks for two of the three capstones (Archive and Shore, Archive and Living, or Shore and Living), so the realm may leave one branch untouched, as an isolated H realm that never calls the living will.
Every focus has one home branch, and the four convergence focuses and the head of branch E are the only ones with a convergence role.

### The mechanic: Names Kept, Names Fading and the Stillness

Three country variables, each from 0 to 100 and each moved in multiples of 5, are set by the root and clamped by the settle effect.

| Variable | Meaning | Start | Raised by | Lowered by |
| --- | --- | ---: | --- | --- |
| `zin_shared_nyelith_names_kept` | the Archive's count of names still remembered | 40 | reading, copying, the Circle, scribes, kin, the Archive focuses | widening the ward (stones set on names), lamps trimmed with a name, relighting, striking a name, letting a name go |
| `zin_shared_nyelith_fading` | names lost | 20 | the narrow Stillness, spoken names, an unregulated ferry, events | copying, striking, written names, the Nameless Shelf, the Copied Roll, the Open Book |
| `zin_shared_nyelith_stillness` | the reach of the ward over the shore | 40 | lamps, widening, the keeping | letting it thin, the ferry landing, the door, a lamp gutter |
| `zin_shared_nyelith_quiet` | the price of keeping the held (Keep only) | 0 | each season after the keeping, the quiet deepening | sitting with the Kept, the quiet hall event |
| `zin_shared_nyelith_released` | names let go (Release only) | 0 | each name let go, the first to go, the door, the kin | nothing |

**The reckoning of the strength of the held.** The settle effect computes `net = Names Kept - Fading` (plus 10 once the Tally Whole is done) and holds exactly one of three lasting spirits: `names_bright` when `net` is above 35 (40 and more), `names_steady` when it is above 5 (10 to 35), `names_thin` otherwise.
The start is 40 less 20, so the held begin steady.
The held are stronger with every name that is still said and weaker as names fade, and the shore's three tiers are written in the spirit text.

**The reckoning of the ward.** The same effect holds exactly one of `ward_narrow` (Stillness below 40), `ward_kept` (40 to 65) or `ward_wide` (above 65).
A narrow ward lets the living in and a wide ward keeps names and shuts the shore: the wide spirit gives the strongest defence and the strongest penalty to trade and study.
The two reckonings together hold two of the three spirits a route may hold.
While a timed spirit of the ward runs (the watch on the water, a relit lamp, the remembered names) the settle effect holds no ward spirit, and the hidden event 7 calls it again one day after the timed spirit ends.

**The season.** The root focus fires the hidden event `tide_count` after 90 days, and the event fires itself again every 90 days, so each season the stillness settles the account for the one realm that holds it (no world-wide hook is used).
Each season, until the choice of branch E is made: a Stillness below 40 loses 10 names to the Fading and one above 65 recovers 5 (unless the Shore Sworn holds the edge); spoken names lose 5 more; written names recover 5; an open ferry without fixed hours, a lit road or a door loses 5.
After the keeping each season adds 5 to the Quiet and the first time it passes 45 the event `the_quiet_hall` fires once.
The season always ends with the settle effect, so a change in either reckoning is shown the same day.

**The price of the Stillness.** The shore's two roads are opposed on purpose.
A wide Stillness keeps the Archive safe and shuts the ferry (the ferry needs the Stillness below 70) and the scribes' road; a narrow one opens the shore and lets names fade at the edge.
A realm that widens and then wants visitors must gutter lamps (decision) or let the stillness settle (event 4) before the ferry can run.

### Flags that other things read

| Flag (prefix `zin_shared_nyelith_`) | Set by | Read by |
| --- | --- | --- |
| `one_voice`, `circle` | the trunk fork | decision costs (the Ledger and Lamp families: a quarter less or a quarter more), the read effect |
| `names_spoken`, `names_written` | the Archive fork | the season, the read and copy effects, the Nameless Shelf, event 2 |
| `ledger_open`, `ledger_sharp` | the Ledger, the Reader's Rule | the Ledger decision family |
| `archive_whole` | the Tally Whole | the settle effect (plus 10 to the net) |
| `lamps_open`, `lamps_sharp` | the Lamp Stair, Lamps That Burn Cold | the Lamp decision family, the light effect |
| `ward_widened`, `ward_loosed`, `road_open` | the Shore fork and its follow-up | event 4 (ai), spec only |
| `ward_sworn` | the Shore Sworn | the season (no drift from the Stillness) |
| `landing_lit`, `word_sent`, `pilgrims`, `scribes_welcome`, `toll_kept` | the Living branch | the copy effect, event 2, the spec |
| `ferry_open`, `ferry_hours`, `ferry_chartered`, `kin_received`, `road_lit`, `door_open` | the Living branch and the door | the season, the ferry decisions, the run effect |
| `hall_within`, `book_open`, `reckoning`, `release_or_keep` | the convergence | the spec, the final fork |
| `chose_release`, `chose_keep`, `resolved`, `release_open`, `keeping_open`, `keeping_sharp` | branch E | the settle effect, the season, the final decisions |
| `quiet_seen`, `lamp_waits`, `last_keeper`, `lamp_out`, `lamps_in_kin_hands`, `unending` | events and the final focuses | the spec, later text |
| `war_year`, `edge_walked`, `tide_running` | the war year, the edge walked, the root | the spec only |

### Declared effects and triggers

All effects are in the data file, none takes an argument, and each ends with the settle effect.

| Effect | What it does | Used by |
| --- | --- | --- |
| `zin_shared_nyelith_settle` | clamps the five counts to 0 to 100, renews the ward spirit (unless a timed spirit of the ward runs) and (before the choice of branch E) the strength spirit | every focus and event that moves a count |
| `zin_shared_nyelith_ward_steps_aside` | removes the three ward spirits and the three timed spirits of the ward | the war year, the last count, event 4 |
| `zin_shared_nyelith_restore_road` | after the alms, gives back `pilgrim_road` (or `pilgrim_road_2` once the Visitors' Charter stands) if the Pilgrim Road was taken and nothing holds its place | event 7 |
| `zin_shared_nyelith_read_name` | Names Kept +5 (+10 and Fading +5 if names are spoken); +5 more with the Circle; +5 more with the Reader's Rule | the decision Read a Name |
| `zin_shared_nyelith_copy_name` | Names Kept +5, Fading -10; +5 and +5 with scribes welcome and written names | the decision Copy a Name |
| `zin_shared_nyelith_burn_name` | Names Kept -5, Fading -10 | the decision Strike a Name Out |
| `zin_shared_nyelith_light_lamp` | Stillness +5 (+5 with lamps sharp), Names Kept -5 | the decision Light a Lamp |
| `zin_shared_nyelith_let_lamp_gutter` | Stillness -5 | the decision Let a Lamp Gutter |
| `zin_shared_nyelith_run_ferry` | +25 authority (+25 chartered), against the decision's price of 25; Names Kept +5 with the kin received; Fading +5 unless fixed hours, a lit road or a door | the decision Run the Ferry |
| `zin_shared_nyelith_close_landing` | Stillness +5 | the decision Close the Landing |
| `zin_shared_nyelith_let_name_go` | Released +5, Names Kept -5 | the decision Let a Name Go |
| `zin_shared_nyelith_sit_with_kept` | Quiet -10 (-15 sharp), authority -25 | the decision Sit with the Kept |

Triggers: `names_failing` (Fading above 60), `names_strong` (Names Kept above 60 and Fading below 40), `ward_wide`, `ward_thin`, `ferry_can_run` (ferry open and Stillness below 70), `can_let_go` (Letting Go open and Names Kept above 0 and the lamp not out), `keeping_quiet` (Quiet above 45) and `resolved`.

## Route plans

### Trunk (5 focuses)

*The Eldest Counts the Shore* sets the counts, the first spirits and the season.
The one real choice of the trunk is a fork on rule: *The Eldest Speaks* (one voice: 75 authority and a quarter off the cost of the Ledger and Lamp decisions) or *The Circle of the Held* (a ring of the many: 10 Names Kept, 25 authority, 5 more Names Kept on every reading and a quarter more on every cost).
*The Empty Halls* gives the capital a road and a fort and opens all three branches.
*Ships in the Grey* is the war year: only while a war runs or the War of the Last Crowns is on, the held watch the black-hulled ships go by, which gives a year of the Watch on the Water and 25 army experience, and says nothing about what the ships mean.

### A. The Drowned Archive (11)

The Archive is the Names Kept and its price.
*The First Shelf* and *The Eskaryn Stair* open the count and give a study bonus.
The fork is *Names Read Aloud* (bright and volatile: ten per reading, five more names fading each season) against *Names Written Small* (steady: five per reading and five of the fading names recovered each season).
Each opens its own building: *The Reading Hall* (a workshop and study) or *The Slate Stacks* (two forts and a recovery of Fading).
*The Ledger of the Drowned* joins them and opens the Ledger decisions; *The Reader's Rule* sharpens them (a second flag); *The Nameless Shelf* (open once 40 names are kept) turns names nobody can place into Names Kept and recovered Fading; *The Copied Roll* adds a seals study bonus.
The capstone *The Tally Whole* (105 days, 60 names or more) reads the count entire and adds a permanent 10 to the net strength.
The branch's lasting spirit is the strength spirit, which lives, thins and brightens with the count, and the fork decides whether the count is kept bright or kept long.

### B. The Stillness of the Shore (10)

*The First Lamp* and *The Lamp Stair* build coastal forts, raise the Stillness and open the Lamp decisions.
The fork is *The Stillness Drawn Inland* (+15 Stillness, -10 names for the stones; the wide ward) against *The Stillness Let Thin* (-20 Stillness, ten names begin to fade at the edge; the narrow ward).
*Stones Set on Names* builds two forts and +5 Stillness; *The Thin Cold* builds two roads and gives 50 authority.
*Where the Stillness Ends* fires event 4 (a lamp goes out).
*The Grey Watch* gives 5,000 levies, army experience and a fort; *Lamps That Burn Cold* is a wards study bonus and a second flag for the Lamp family.
The capstone *The Shore Sworn* (105 days) fixes the edge: the season no longer lets names fade or recovers them by the Stillness, however wide or narrow it lies.
The branch's lasting spirit is the ward spirit, which changes tier with the Stillness.

### C. Call the Living (10)

The only outward branch, and the only place where the realm answers anyone: no guarantee, faction or war goal anywhere in it.
*A Lamp for the Landing* and *Word to the Hill Houses* (an opinion with Herrodon, if Herrodon stands) open it.
The fork is *Pilgrims on the Strand* (the Pilgrim Road spirit, a name asked for in 35 days) against *Scribes at the Door* (the Scribes' Door spirit, +10 Names Kept).
*The Ferryman's Toll* (75 authority, a road) or *The Scribes Lodged* (a study bonus, 10 Names Kept, a road) follows.
*The Ferry Across the Stillness* (only while the Stillness is below 70) opens the ferry decisions and fires event 3 (the ferry lands).
*The Quay Keeps Hours* ends the ferry's seasonal loss of names (the risk of calling the living, and its cure); *Kin on the Strand* gives 10 Names Kept and an opinion.
The capstone *The Shore Keeps Visitors* (105 days) turns the Pilgrim Road or the Scribes' Door into its kept form and doubles the ferry's authority.
The branch's lasting spirit is the Pilgrim Road or the Scribes' Door, never both.

### D. Convergence (4)

*The Hall Within the Ward* (Archive and Shore): a fort, +10 Names Kept, -10 Fading.
*The Open Book* (Archive and Living): -15 Fading, +10 Names Kept, a kin study bonus.
*The Lit Road* (Shore and Living): a road, 75 authority and the end of the ferry's seasonal loss.
Each of the three needs two capstones, so the player must finish two branches to reach any of them.
*The Last Count* (105 days, any one of the three) counts the whole shore and gives a half-year of *Every Name Remembered* if more than 60 names are kept.

### E. Release or Keep (11)

*The Question at the Lamp* (35 days) is the head, and puts the question; its text gives the one belief the tree allows (the held say they were bound for the Old God of Death and were stopped on the shore by the stillness, and none can say why).
The fork is a true one, closed both ways and with 105 days each.

**Let Them Go.** The three strength spirits are dropped and *The Letting Go* is held in their place (weaker defence, calmer rule, more authority); the flags `chose_release`, `resolved` and `release_open` are set and the decision Let a Name Go opens.
*The First to Go* (Released +10, Names Kept -10, 50 authority, an opinion with Herrodon), *The Door in the Stillness* (Stillness -25, Released +15, a road, and the end of the ferry's seasonal loss), *The Kin Take the Lamps* (the spirit becomes *The Lamps in Living Hands*, 10,000 levies, a workshop, a road, Released +10) and *The Last Names* (105 days; Released above 30) which fires event 6.
The focuses alone reach 35 Released, so a player without the decisions is never stranded.
Event 6 has three ends: keep the last lamp lit a little longer (the default), put the Eldest's own name out and give the shore back (Herrodon annexes the realm if it stands, otherwise the realm becomes *The Empty Shore*), or stay as the shore's keeper (*The Last Keeper*).
The price of the road is the realm's strength, and perhaps its existence, and where the held go is not told.

**Keep Them All.** The strength spirits are dropped and *The Kept* is held (strong defence, less authority); Fading is set to 0 for good, the Quiet starts at 0 and the decision Sit with the Kept opens.
*A Lamp for Each Name* (two forts, the Stillness at 100), *The Hall That Does Not End* (the spirit becomes *The Hall That Does Not End*, a road, 25 army experience), *The Quiet Deepens* (Quiet +10, a second flag for the decision, and event 5 once) and *The Shore That Does Not End* (105 days, open while the Quiet is below 60: the spirit becomes *The Shore That Does Not End*).
The price is what the keeping does to the kept: each season adds 5 to the Quiet, event 5 shows a Reader who answers to her name as to a stranger's, and every stage of the spirit gives more defence and takes more authority and study.
The realm does not end, and the player chooses whether to sit with the Kept to slow the quiet or to take the calm.

## Spirits and the three-spirit limit

| Slot | Spirits | Lifecycle |
| --- | --- | --- |
| Strength (A) | `names_bright`, `names_steady`, `names_thin`, then `letting_go` -> `the_living_lamps` (-> `the_last_keeper`) or `the_kept` -> `the_kept_hall` -> `the_unending_shore` | renewed by the settle effect until branch E; the choice replaces it and its own focuses upgrade it |
| Ward (B) | `ward_narrow`, `ward_kept`, `ward_wide` | renewed by the settle effect after every move of the Stillness |
| Living (C) | `pilgrim_road` -> `pilgrim_road_2` or `scribe_door` -> `scribe_door_2` | the fork adds it and the capstone upgrades it |
| Timed, takes the Ward's place | `names_remembered` (180 days), `lamp_relit` (180), `watch_on_the_water` (365) | from the last count (if Names Kept is above 60), event 4 and the war year | the effect `zin_shared_nyelith_ward_steps_aside` removes the ward spirit and any other timed spirit of this slot when one starts; the settle effect holds no ward spirit while one runs; event 7 renews the ward one day after it ends |
| Timed, takes the Pilgrim Road's place | `pilgrim_alms` (180 days) | event 2, option two | the event removes `pilgrim_road` and `pilgrim_road_2`; event 7 gives the road back one day after the alms end (`zin_shared_nyelith_restore_road`: the kept form once *The Shore Keeps Visitors* is done) |
| After the end | `the_empty_shore` | event 6 only, if Herrodon cannot take the shore | replaces `the_living_lamps` (or is added if it is not held) |

The most spirits held at once on any route is three: strength or its outcome, the ward (or the timed spirit that takes its place), and the living (or the alms that take its place).
`the_empty_shore` and `the_last_keeper` replace the strength slot's last form and never add a fourth.

## Events

The first option is the default when the event times out after 30 days.

| n | Key | Title | Picture | Options (effects; AI) |
| ---: | --- | --- | --- | --- |
| 1 | `tide_count` | hidden | none | one option: season settles (see Mechanic); fires itself again in 90 days |
| 2 | `a_name_asked_for` | A Name Asked For | `hermitage` | **Tell her the Archive keeps no names for the living and send her to the quay for a loaf.** (no effect; AI 20)<br>**Read her the name aloud, and let the hall hear it.** (Names Kept +5; Fading +5; the Pilgrim Road is dropped; timed `pilgrim_alms` 180d; event 7 in 181d; call settle; AI 40)<br>**Write the name on her page so that she can keep it.** (Names Kept +5; Fading -5; pp 25; call settle; AI 40; x2 if flag names_written)<br>**Let her walk the stacks and look for herself.** (Stillness -5; Names Kept +10; call settle; AI 20) |
| 3 | `the_ferry_lands` | The Ferry Lands | `generic_sea` | **Keep them at the quay until the tide turns.** (pp 25; AI 30)<br>**Take them up to the empty halls.** (Names Kept +10; Stillness -5; flag kin_received; if Herrodon exists: opinion Herrodon `kin_received`; call settle; AI 30)<br>**Send them home with a lamp.** (Stillness +5; if Herrodon exists: opinion Herrodon `lamp_given`; call settle; AI 30; x2 if ward_wide)<br>**Ask what they remember of the shore, and have it written down.** (Names Kept +15; Fading +5; call settle; AI 20) |
| 4 | `a_lamp_goes_out` | A Lamp Goes Out | `black_isles_lights` | **Wait for the tide to turn and see what it brings.** (Fading +5; call settle; AI 10)<br>**Relight it with a name from the count.** (Names Kept -5; Stillness +5; the ward steps aside; timed `lamp_relit` 180d; event 7 in 181d; call settle; AI 50)<br>**Let the stillness settle a step nearer the strand.** (Stillness -10; call settle; AI 20; x3 if flag ward_loosed) |
| 5 | `the_quiet_hall` | The Quiet Hall | `generic_court` | **Sit with her until she remembers who she is.** (Quiet -10; pp -25; AI 50)<br>**Write her name large on the wall of the hall.** (Quiet -5; Names Kept +5; call settle; AI 30)<br>**Leave her be, since the hall is the calmer for it.** (Quiet +10; pp 50; AI 10) |
| 6 | `the_last_lamp` | The Last Lamp | `generic_peace` | **Keep the last lamp lit a little longer.** (flag lamp_waits; AI 100)<br>**Let the Eldest's name go with the rest, and give the shore back to the living.** (tooltip; if Herrodon exists: if Herrodon exists: opinion Herrodon `shore_given`; Herrodon: annex ROOT else: flag lamp_out; if holds the_living_lamps: swap `the_living_lamps` to `the_empty_shore` else: spirit `the_empty_shore`; AI 0)<br>**Light it for the living and stay as the shore's keeper.** (flag last_keeper; pp 100; if holds the_living_lamps: swap `the_living_lamps` to `the_last_keeper` else: spirit `the_last_keeper`; AI 0) |
| 7 | `spirits_return` | hidden | none | one option: call `zin_shared_nyelith_restore_road`, then settle; fired 181 or 366 days after a timed spirit of the ward or of the Pilgrim Road starts |

## Decision families (for the decisions lane)

The compiler writes no decisions.
Each family below opens by a country flag and is built from the scripted effects above, which hold all the arithmetic and end with the settle effect.
Costs are in authority and follow the trunk fork: the base cost below, three quarters of it with `one_voice`, five quarters with `circle`.

| Family | Opened by | Decision | Visible when | Cost, cooldown | Effect | AI use |
| --- | --- | --- | --- | --- | --- | --- |
| Ledger of the Drowned | `ledger_open` | Read a Name | the flag and not `chose_release` | 20, 60 days (30 with `ledger_sharp`) | `zin_shared_nyelith_read_name` | when Names Kept is below 80 and authority above 50 |
| | | Copy a Name | the flag and not `chose_release` | 40, 90 days (45 sharp) | `zin_shared_nyelith_copy_name` | when Fading is above 40 |
| | | Strike a Name Out | the flag and not `chose_release` | 20, 120 days | `zin_shared_nyelith_burn_name` | only when Fading is above 70 and Names Kept above 40 |
| The Lamp Stair | `lamps_open` | Light a Lamp | the flag and not `resolved` | 20, 45 days | `zin_shared_nyelith_light_lamp` | when the Stillness is below 55 and the Shore is not yet sworn |
| | | Let a Lamp Gutter | the flag and not `resolved` | none, 30 days | `zin_shared_nyelith_let_lamp_gutter` | only when a pilgrim, scribe or ferry focus is done, the ferry is not open and the Stillness is above 65 |
| The Ferry | `ferry_open` | Run the Ferry | `zin_shared_nyelith_ferry_can_run` | 25, 60 days | `zin_shared_nyelith_run_ferry` | when Fading is below 50 or `ferry_hours` is set |
| | | Close the Landing | the flag | none, 30 days | `zin_shared_nyelith_close_landing` | when Fading is above 60 and the ferry has no fixed hours |
| The Letting Go | `release_open` | Let a Name Go | `zin_shared_nyelith_can_let_go` | none, 30 days | `zin_shared_nyelith_let_name_go` | never (weight 0): the AI keeps the held |
| The Keeping | `keeping_open` | Sit with the Kept | the flag | none (the effect spends 25 authority), 60 days | `zin_shared_nyelith_sit_with_kept` | when the Quiet is above 40 |

A second flag sharpens each family: `ledger_sharp` (the Reader's Rule), `lamps_sharp` (Lamps That Burn Cold), `ferry_hours` and `ferry_chartered` (the Quay Keeps Hours, the Shore Keeps Visitors) and `keeping_sharp` (The Quiet Deepens).
The families close when branch E is chosen: after Let Them Go the Ledger, the Lamp and the Ferry decisions close for good (the held are no longer counted or kept), and after Keep Them All the Lamp decisions close (the Stillness is held at 100), the Ferry closes by its own trigger and the Ledger stays open.

## AI notes

- **Behaviour H.** The realm never seeks alliances, guarantees or factions and has no claim, core or war goal; the AI strategy block is empty, since Filion has no certain neighbour and the behaviour plans belong to the AI lane (W5).
- **Order.** The AI takes the trunk with the Eldest speaking, then the Archive and the Shore at 30 to 50, and a low weight (10 to 15) on every focus of Call the Living, so it will usually reach the Archive and Shore capstones and the Hall Within the Ward.
  The Circle, the thin Stillness (5) and the pilgrim road are weighted low; widening is weighted 35 and doubled while the Stillness is below 40.
- **The fork of branch E.** Keep Them All is weighted 60 and Let Them Go 5; the follow-up of release is 25 and 5, and the final event option puts out the lamp at 0, so the AI never ends its own realm; it prefers the first option of event 6 (100) over the keeper (0).
- **Situational weights.** The Grey Watch doubles at war, the Nameless Shelf doubles while Fading is above 40, Scribes at the Door doubles while Names Kept is below 40, and the war year is weighted 60 and cannot be taken in peace.
- **Events.** Event 2 prefers a read name or a written page (40 each, and written doubles for written realms); event 3 prefers the quay, the halls or a lamp (30 each, a lamp doubles under a wide ward); event 4 relights with a name (50) and lets the stillness settle (20, tripled for a realm that loosened it); event 5 sits with the Reader (50).
- **Status.** The weights are a first proposal; the probability auditor's audit-patch-compare cycle has not run.

## Reward variety

| Kind | Where |
| --- | --- |
| Lasting spirits with a lifecycle | the strength, ward and living slots (17 spirits) |
| Timed spirits | the war year, the last count, events 2 and 4 |
| Buildings in named places | forts and workshop at the capital, coastal forts along the shore (`random_coastal`), roads, two forts each in the Slate Stacks, Stones Set on Names and the keeping |
| Research | scholarship (three), seals, wards, kin |
| Levies and experience | the Grey Watch (5,000 levies and 25), the war year, the hall that does not end, the Shore Sworn, the Kin Take the Lamps (10,000) |
| Opinions | Herrodon, through four opinion modifiers |
| Variable moves | all five counts |
| Flags that open decisions | five decision families and their sharpening flags |
| Events with real options | six (one hidden), five with three or four options of different consequence |
| An ending | event 6 (annexation by Herrodon, a last keeper, or a lamp kept a while longer) |

Nothing in the tree is a small standalone modifier chain: every focus moves a count, builds, opens a family or fires an event, and the few that only give authority (the trunk fork, the toll, the thin road) say what they leave open.

## Balance pass of 9 November 2026

### Spirit cap

Method: every legal completion order of the spirit-bearing focuses (prerequisites hold, mutually exclusive focuses are one choice), every option of every event, every timed-spirit expiry and every hidden-event renewal was enumerated by a script that reads this tree's data; a timed spirit counts for as long as it runs, and the lasting count is the lasting spirits held at the same moment. The tree has no realm variant that touches a spirit, so the result is one for every realm it serves. No decision of this tree adds or removes a spirit.

| Route | Worst case before | Worst case after |
| --- | --- | --- |
| Strength, ward and living spirits alone | 3 | 3 |
| With the timed spirits (`watch_on_the_water`, `pilgrim_alms`, `lamp_relit`, `names_remembered`) | 7: strength, ward and living plus all four timed spirits, for instance `names_steady` + `ward_narrow` + `pilgrim_road` + `pilgrim_alms` + `lamp_relit` + `names_remembered` + `watch_on_the_water` | 3: the three watch, lamp and names spirits take the ward's place one at a time, and the alms take the Pilgrim Road's place |
| The end of the Letting Go, *Let the Eldest's name go* with no Herrodon to take the shore | 4 lasting: `the_living_lamps` + `the_empty_shore` + ward + living | 3: `the_living_lamps` is swapped for `the_empty_shore` |

Changes (focus and event keys):

- `zin_shared_nyelith_settle` holds a ward spirit only while none of `watch_on_the_water`, `lamp_relit` or `names_remembered` is held.
- New effect `zin_shared_nyelith_ward_steps_aside` (removes the three ward spirits and the three timed spirits of the ward), called by `ships_in_the_grey` (the watch, 365 days), by `the_last_count` (the names remembered, 180 days, only when Names Kept is above 60) and by option two of event 4 `a_lamp_goes_out` (the relit lamp, 180 days). A timed spirit of the ward therefore replaces any other, and the player-facing text of all three spirits and of the focus and event tooltips says so.
- Option two of event 2 `a_name_asked_for` drops `pilgrim_road` and `pilgrim_road_2` and holds `pilgrim_alms` (180 days) in their place.
- New hidden event 7 `spirits_return`, fired 181 days after the alms and the lamp and the names, and 366 days after the watch, calls `zin_shared_nyelith_restore_road` (the Pilgrim Road comes back in the kept form once *The Shore Keeps Visitors* is done) and the settle effect, which holds the ward again.
- Option two of event 6 `the_last_lamp` swaps `the_living_lamps` for `the_empty_shore`, as option three already swaps it for `the_last_keeper`.
- Spirit text of `watch_on_the_water`, `lamp_relit`, `names_remembered` and `pilgrim_alms` says that the spirit takes the place of the Ward (or the Pilgrim Road) while it lasts.
  The modifiers are unchanged.

### Decisions

| Decision | Before | After | Reason |
| --- | --- | --- | --- |
| `run_the_ferry` | price 0, 60 days; +25 authority, +50 with the Visitors' Charter | price 25, 60 days; +25 authority, +50 with the Visitors' Charter | free repeatable authority: 50 per 60 days for nothing; now at most twice the price |

Checked and unchanged: *Read a Name* (20, 60 days; authority only from the Eldest's voice, +5 against a price of 20), *Copy a Name* (40, 90; +10 at most), *Light a Lamp* (20, 45; +5 at most), *Let a Lamp Gutter* and *Close the Landing* (no price, 30 days; they only move the Stillness), *Let a Name Go* (no price, 30 days, AI weight 0), *Sit with the Kept* (the effect spends 25 authority, 60 days).
Every decision has a cooldown; none grants equipment or manpower.
No AI weight was changed.

## Exploit review

- **Reading loops.** Read, Copy and Strike are bound by cooldowns (60, 90 and 120 days; half with the Reader's Rule) and by authority costs, and Names Kept and Fading both stop at 100; Strike costs names and no other count.
  Reading and striking in turn gives Fading -10 for 20 authority and 5 names at most every 120 days.
- **Authority from the ferry.** Run the Ferry costs 25 and gives 25 (50 chartered), is bound by a 60-day cooldown, by the Stillness below 70 and by a seasonal loss of names (5 per season without fixed hours).
- **Lamps.** Light a Lamp costs names and a cooldown, and the Stillness stops at 100.
- **Spirits.** The settle effect removes the unused tier of a pair before adding the right one, so a count cannot hold two strength or two ward spirits; the final focuses drop all three strength spirits before adding their own; a timed spirit of the ward or of the Pilgrim Road takes the place of the spirit it belongs to while it runs, so timed spirits never make a fourth.
- **One-time rewards.** Every research bonus is one use; timed spirits come from focuses and events that fire once (the events are fired by one focus each, the hidden season event only by itself and the root).
- **Route switching.** The trunk, Archive, Shore, Living and final forks are all symmetric exclusions, and the final two focuses close each other for good.
- **Dead ends.** The Release capstone is open with the focuses alone (35 Released) and the Keep capstone needs the Quiet below 60, which a season adds to at 5, so the focuses and events alone leave it open for about ten seasons after The Quiet Deepens.
  The Living branch is open only while the Stillness is below 70; the wide ward blocks it until the player gutters lamps (decision) or lets the stillness settle (event 4), which is the intended trade of the wide road, and the convergence still needs only two branches.
- **Ending.** Putting the lamp out annexes the realm to Herrodon and is a one-way ending that the AI never takes.

## Route coverage

| Required route (K94 and the design note) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Drowned Archive | A, 11 focuses | implemented | the Names Kept against the Fading |
| Stillness of the Shore (a ward widened or let go) | B, 10 focuses | implemented | the fork is wide against thin |
| Call the Living (the only outward branch: pilgrims, scribes, ferrymen, the Herrodon kin; trade and a risk) | C, 10 focuses | implemented | the risk is the seasonal loss of names and the wide ward |
| Release or Keep (a true fork) | E, 11 focuses | implemented | price: strength and perhaps existence (Release); what keeping does to the kept (Keep) |
| Mechanic: Names Kept against Fading | variables and the settle effect | implemented | no scripted window, shown in tooltips and spirit text |
| Decision family: the Ledger of the Drowned (read, copy or burn a name) | `ledger_open` | flags set, decisions to write | |
| Decision family: the Ferry across the stillness | `ferry_open` | flags set, decisions to write | |
| A late convergence of four to six focuses | D, 4 focuses | implemented | the fifth is the head of E |
| Expansion (claims, cores, war goals) | none | deliberately omitted | the realm is H and wars only for claimed states, and it has none; the outward branch is Call the Living |

## Names coined

| Name | Where | Note |
| --- | --- | --- |
| Eskaryn Stair | `the_eskaryn_stair` | the stair from the first hall into the drowned stacks; sounds elven because the elves built the hall; not in `world_names.json` or the vault |
| Wenlow Quay | `a_lamp_for_the_landing` | the broken quay that faces the open sea; not in either list |

Plain-word terms used as the held's own names, all proposed: the Eldest (from the people's own row), the Readers, the Archive's Ledger, the Lamp Stair, the Grey Watch, the Kept.
No name of another work is used.

## Simplifications

- The decisions of the five families are not written here; the flags and the arithmetic are in place and the decisions lane builds them from the table above.
- The three counts have no scripted window; the player reads them in the tooltips of the root and of the focuses and in the text of the spirits that follow them.
- The tree has no expansion branch, by the brief: Filion is H and has no claim; Call the Living is the only outward road and gives opinions and trade, not claims.
- The one raw block is the settle effect: the engine compares a variable with a number only, so the net of two counts needs temporary-variable arithmetic that the format cannot write.
- The AI weights have not been audited by the probability auditor, and the focus layout has been checked for rows and columns only; the layout tool and `hoi4.focus_render` were not run (no staged copy).
- Event pictures reuse catalogue keys (`hermitage`, `generic_sea`, `black_isles_lights`, `generic_court`, `generic_peace`); the plates are described and not made.
- The ending that gives the shore to Herrodon needs Herrodon to stand; without it the realm becomes `the_empty_shore`.

## Implementation notes

- **No hooks.** The season is one hidden event that fires itself, started by the root focus; no on_action and no world-wide loop are used.
- **Settle.** Every effect that moves a count ends with `zin_shared_nyelith_settle`.
  Decisions must do the same, which is why each decision calls one declared effect.
- **Flag names.** All flags carry the prefix `zin_shared_nyelith_`; none appears in a requirement, so none needs a localisation key, and the focus tooltips state the real requirements in words.
- **Opinion modifiers.** Four, used only with Herrodon: `kin_word` 15, `kin_received` 20, `lamp_given` 15, `shore_given` 30.

## Opinion modifiers

| Key | Name | Value |
| --- | --- | ---: |
| `kin_word` | Word from the Shore | 15 |
| `kin_received` | The Kin Received | 20 |
| `lamp_given` | A Lamp for the Road | 15 |
| `shore_given` | The Shore Given Back | 30 |

## Spirits

| Key | Name | Modifiers |
| --- | --- | --- |
| `names_bright` | The Names Bright | army_attack_factor 0.1, army_defence_factor 0.1, stability_factor 0.1 |
| `names_steady` | The Names Steady | army_defence_factor 0.05, stability_factor 0.05 |
| `names_thin` | The Names Thin | army_defence_factor -0.1, stability_factor -0.1, conscription_factor -0.1 |
| `ward_narrow` | The Stillness Narrow | army_core_defence_factor 0.05, trade_opinion_factor 0.1, research_speed_factor 0.05 |
| `ward_kept` | The Stillness Kept | army_core_defence_factor 0.1, enemy_attrition 0.1 |
| `ward_wide` | The Stillness Wide | army_core_defence_factor 0.2, enemy_attrition 0.2, trade_opinion_factor -0.25, research_speed_factor -0.1 |
| `pilgrim_road` | The Pilgrim Road | political_power_gain 0.1, trade_opinion_factor 0.1 |
| `pilgrim_road_2` | The Pilgrim Road Kept | political_power_gain 0.15, trade_opinion_factor 0.2, stability_factor 0.05 |
| `scribe_door` | The Scribes' Door | research_speed_factor 0.1 |
| `scribe_door_2` | The Scribes' Door Kept | research_speed_factor 0.15, political_power_gain 0.05 |
| `letting_go` | The Letting Go | army_defence_factor -0.1, stability_factor 0.1, political_power_gain 0.1 |
| `the_living_lamps` | The Lamps in Living Hands | stability_factor 0.1, political_power_gain 0.1, monthly_population 0.1 |
| `the_last_keeper` | The Last Keeper | stability_factor 0.15, political_power_gain 0.15, army_defence_factor 0.05 |
| `the_empty_shore` | The Empty Shore | monthly_population 0.15, stability_factor 0.1 |
| `the_kept` | The Kept | army_core_defence_factor 0.15, army_defence_factor 0.1, political_power_gain -0.1 |
| `the_kept_hall` | The Hall That Does Not End | army_core_defence_factor 0.2, army_defence_factor 0.15, political_power_gain -0.15, research_speed_factor -0.1 |
| `the_unending_shore` | The Shore That Does Not End | army_core_defence_factor 0.3, army_defence_factor 0.2, enemy_attrition 0.2, political_power_gain -0.2, research_speed_factor -0.15 |
| `pilgrim_alms` | Alms at the Quay | stability_factor 0.1, political_power_gain 0.05 |
| `names_remembered` | Every Name Remembered | army_attack_factor 0.1, stability_factor 0.1 |
| `lamp_relit` | A Lamp Relit | army_core_defence_factor 0.1 |
| `watch_on_the_water` | The Watch on the Water | army_defence_factor 0.1, enemy_attrition 0.1 |

## Focuses

| Key | Prerequisites | Excl. | x,y | Days | Icon | Available | Effects | AI |
| --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `the_eldest_counts_the_shore` (The Eldest Counts the Shore) | none | none | 9,0 | 35 | `lantern_chain` | none | Names Kept = 40; Fading = 20; Stillness = 40; Quiet = 0; Released = 0; flag tide_running; call settle; event `tide_count` in 90d; tooltip | 100 |
| `the_eldest_speaks` (The Eldest Speaks) | the_eldest_counts_the_shore | the_circle_of_the_held | 6,0 | 35 | `regency_seals` | none | flag one_voice; pp 75; tooltip | 40 |
| `the_circle_of_the_held` (The Circle of the Held) | the_eldest_counts_the_shore | the_eldest_speaks | 6,0 | 35 | `council_table` | none | flag circle; Names Kept +10; pp 25; call settle; tooltip | 20 |
| `the_empty_halls` (The Empty Halls) | the_eldest_speaks/the_circle_of_the_held | none | 9,2 | 70 | `palace_wards` | none | infrastructure capital; bunker capital | 60 |
| `ships_in_the_grey` (Ships in the Grey) | the_empty_halls | none | 5,2 | 35 | `black_hulls` | (zin_war_of_last_crowns or at war) | ward steps aside; timed `watch_on_the_water` 365d; event 7 in 366d; tooltip; army xp 25; flag war_year | 60 |
| `the_first_shelf` (The First Shelf) | the_empty_halls | none | 5,2 | 35 | `book_lore` | none | Names Kept +10; call settle | 50 |
| `the_eskaryn_stair` (The Eskaryn Stair) | the_first_shelf | none | 1,3 | 70 | `abyss_stair` | none | research zin_cat_scholarship 1; Names Kept +5; call settle | 40 |
| `names_read_aloud` (Names Read Aloud) | the_eskaryn_stair | names_written_small | 1,4 | 35 | `hymn_choir` | none | flag names_spoken; Names Kept +10; call settle; tooltip | 20 |
| `names_written_small` (Names Written Small) | the_eskaryn_stair | names_read_aloud | 1,4 | 35 | `scroll_sealed` | none | flag names_written; Names Kept +5; Fading -5; call settle; tooltip | 30 |
| `the_reading_hall` (The Reading Hall) | names_read_aloud | none | 0,5 | 70 | `university_hall` | none | industrial_complex capital; Names Kept +5; research zin_cat_scholarship 1; call settle | 30 |
| `the_slate_stacks` (The Slate Stacks) | names_written_small | none | 2,5 | 70 | `quarry_stone` | none | bunker capital; bunker random_owned; Fading -5; call settle | 40 |
| `the_ledger_of_the_drowned` (The Ledger of the Drowned) | the_reading_hall/the_slate_stacks | none | 3,7 | 70 | `ledger_coins` | none | flag ledger_open; Names Kept +5; call settle; tooltip | 50 |
| `the_readers_rule` (The Reader's Rule) | the_ledger_of_the_drowned | none | 2,7 | 35 | `charter_old` | none | flag ledger_sharp; pp 50; tooltip | 30 |
| `the_nameless_shelf` (The Nameless Shelf) | the_ledger_of_the_drowned | none | 2,7 | 70 | `reliquary` | Names Kept > 35 | Names Kept +10; Fading -10; if flag names_spoken: Names Kept +5 else: Fading -5; call settle | 25; x2 if Fading > 40 |
| `the_copied_roll` (The Copied Roll) | the_readers_rule | none | 1,8 | 70 | `scroll_treaty` | none | Names Kept +10; Fading -10; research zin_cat_seals 1; call settle | 25 |
| `the_tally_whole` (The Tally Whole) | the_copied_roll and the_nameless_shelf | none | 3,10 | 105 | `crown_witnesses` | Names Kept > 55 | flag archive_whole; Names Kept +15; call settle; tooltip | 40 |
| `the_first_lamp` (The First Lamp) | the_empty_halls | none | 5,2 | 35 | `beacon` | none | Stillness +10; coastal_bunker random_coastal; call settle | 50 |
| `the_lamp_stair` (The Lamp Stair) | the_first_lamp | none | 6,4 | 70 | `lighthouse` | none | flag lamps_open; Stillness +5; coastal_bunker random_coastal; call settle; tooltip | 45 |
| `the_stillness_drawn_inland` (The Stillness Drawn Inland) | the_lamp_stair | the_stillness_let_thin | 6,5 | 70 | `ward_circle` | none | flag ward_widened; Stillness +15; Names Kept -10; call settle; tooltip | 35; x2 if Stillness < 40 |
| `the_stillness_let_thin` (The Stillness Let Thin) | the_lamp_stair | the_stillness_drawn_inland | 6,5 | 70 | `storm_veil` | none | flag ward_loosed; Stillness -20; Fading +10; call settle; tooltip | 5 |
| `stones_set_on_names` (Stones Set on Names) | the_stillness_drawn_inland | none | 5,6 | 70 | `rune_stone` | none | bunker capital; bunker random_owned; Stillness +5; Names Kept -5; call settle | 40 |
| `the_thin_cold` (The Thin Cold) | the_stillness_let_thin | none | 7,6 | 70 | `snow_peak` | none | infrastructure capital; infrastructure random_owned; pp 50; flag road_open | 10 |
| `where_the_stillness_ends` (Where the Stillness Ends) | stones_set_on_names/the_thin_cold | none | 9,7 | 35 | `cliff_edge` | none | flag edge_walked; event `a_lamp_goes_out` | 40 |
| `the_grey_watch` (The Grey Watch) | where_the_stillness_ends | none | 6,8 | 70 | `ranger_cloak` | none | levies 5000; army xp 25; bunker random_owned | 35; x2 if at war |
| `lamps_that_burn_cold` (Lamps That Burn Cold) | where_the_stillness_ends | none | 6,8 | 70 | `miracle_light` | none | flag lamps_sharp; research zin_cat_wards 1; Stillness +5; call settle; tooltip | 25 |
| `the_shore_sworn` (The Shore Sworn) | the_grey_watch and lamps_that_burn_cold | none | 9,9 | 105 | `warden_crown` | none | flag ward_sworn; coastal_bunker random_coastal; army xp 25; call settle; tooltip | 40 |
| `a_lamp_for_the_landing` (A Lamp for the Landing) | the_empty_halls | none | 5,2 | 35 | `harbour_lake` | none | flag landing_lit; infrastructure random_coastal; pp 25 | 15 |
| `word_to_the_hill_houses` (Word to the Hill Houses) | a_lamp_for_the_landing | none | 10,3 | 35 | `envoy` | none | if Herrodon exists: opinion Herrodon `kin_word`; pp 25; flag word_sent | 15 |
| `pilgrims_on_the_strand` (Pilgrims on the Strand) | word_to_the_hill_houses | scribes_at_the_door | 10,4 | 70 | `courier_pilgrim` | none | flag pilgrims; spirit `pilgrim_road`; event `a_name_asked_for` in 35d | 15 |
| `scribes_at_the_door` (Scribes at the Door) | word_to_the_hill_houses | pilgrims_on_the_strand | 10,4 | 70 | `workshop_tools` | none | flag scribes_welcome; spirit `scribe_door`; Names Kept +10; call settle; tooltip | 10; x2 if Names Kept < 40 |
| `the_ferrymans_toll` (The Ferryman's Toll) | pilgrims_on_the_strand | none | 9,5 | 70 | `toll_house` | none | pp 75; infrastructure capital; flag toll_kept | 10 |
| `the_scribes_lodged` (The Scribes Lodged) | scribes_at_the_door | none | 11,5 | 70 | `guild_hall` | none | research zin_cat_scholarship 1; Names Kept +10; infrastructure random_owned; call settle | 10 |
| `the_ferry_across_the_stillness` (The Ferry Across the Stillness) | the_ferrymans_toll/the_scribes_lodged | none | 16,7 | 70 | `galley_oars` | Stillness < 70 | flag ferry_open; Stillness -5; event `the_ferry_lands` in 35d; call settle; tooltip | 10 |
| `the_quay_keeps_hours` (The Quay Keeps Hours) | the_ferry_across_the_stillness | none | 10,7 | 70 | `anchor_rope` | none | flag ferry_hours; coastal_bunker random_coastal; pp 25; tooltip | 10 |
| `kin_on_the_strand` (Kin on the Strand) | the_ferry_across_the_stillness | none | 10,7 | 35 | `elven_council` | none | flag kin_received; Names Kept +10; if Herrodon exists: opinion Herrodon `kin_received`; call settle | 10 |
| `the_shore_keeps_visitors` (The Shore Keeps Visitors) | the_quay_keeps_hours and kin_on_the_strand | none | 16,9 | 105 | `bridge_oaths` | none | flag ferry_chartered; if holds pilgrim_road: swap `pilgrim_road` to `pilgrim_road_2`; if holds scribe_door: swap `scribe_door` to `scribe_door_2`; if Herrodon exists: opinion Herrodon `kin_word`; pp 50; tooltip | 15 |
| `the_hall_within_the_ward` (The Hall Within the Ward) | the_tally_whole and the_shore_sworn | none | 5,11 | 70 | `castle_ice` | none | bunker capital; Names Kept +10; Fading -10; call settle; flag hall_within | 40 |
| `the_open_book` (The Open Book) | the_tally_whole and the_shore_keeps_visitors | none | 9,11 | 70 | `book_lore` | none | Fading -15; Names Kept +10; research zin_cat_kin 1; if Herrodon exists: opinion Herrodon `kin_word`; call settle; flag book_open | 25 |
| `the_lit_road` (The Lit Road) | the_shore_sworn and the_shore_keeps_visitors | none | 13,11 | 70 | `traders_road` | none | flag road_lit; infrastructure random_owned; pp 75; if Herrodon exists: opinion Herrodon `lamp_given`; tooltip | 20 |
| `the_last_count` (The Last Count) | the_hall_within_the_ward/the_open_book/the_lit_road | none | 9,12 | 105 | `eye_watchful` | none | flag reckoning; if Names Kept > 60: ward steps aside, timed `names_remembered` 180d, event 7 in 181d; call settle; tooltips | 50 |
| `the_question_at_the_lamp` (The Question at the Lamp) | the_last_count | none | 6,12 | 35 | `mirror_rain` | none | flag release_or_keep; tooltip | 60 |
| `let_them_go` (Let Them Go) | the_question_at_the_lamp | keep_them_all | 6,13 | 105 | `chain_broken` | none | drop `names_bright`; drop `names_steady`; drop `names_thin`; spirit `letting_go`; flag chose_release; flag resolved; flag release_open; Released = 0; call settle; tooltip | 5 |
| `keep_them_all` (Keep Them All) | the_question_at_the_lamp | let_them_go | 6,13 | 105 | `ring_doors` | none | drop `names_bright`; drop `names_steady`; drop `names_thin`; spirit `the_kept`; flag chose_keep; flag resolved; flag keeping_open; Fading = 0; Quiet = 0; call settle; tooltip | 60 |
| `the_first_to_go` (The First to Go) | let_them_go | none | 4,14 | 35 | `island_shrine` | none | Released +10; Names Kept -10; pp 50; if Herrodon exists: opinion Herrodon `kin_word`; call settle | 25 |
| `the_door_in_the_stillness` (The Door in the Stillness) | let_them_go | none | 4,14 | 70 | `frozen_gate` | none | Stillness -25; Released +15; flag door_open; infrastructure capital; call settle | 25 |
| `kin_take_the_lamps` (The Kin Take the Lamps) | the_first_to_go and the_door_in_the_stillness | none | 6,16 | 70 | `olive_branch` | none | swap `letting_go` to `the_living_lamps`; levies 10000; industrial_complex capital; infrastructure random_owned; if Herrodon exists: opinion Herrodon `kin_received`; Released +10; flag lamps_in_kin_hands; call settle | 25 |
| `the_last_names` (The Last Names) | kin_take_the_lamps | none | 3,16 | 105 | `banner_laid_down` | Released > 30 | event `the_last_lamp` | 5 |
| `a_lamp_for_each_name` (A Lamp for Each Name) | keep_them_all | none | 8,14 | 70 | `lantern_chain` | none | bunker capital; bunker random_owned; Stillness = 100; call settle | 40 |
| `the_hall_that_does_not_end` (The Hall That Does Not End) | keep_them_all | none | 8,14 | 70 | `empty_throne` | none | swap `the_kept` to `the_kept_hall`; infrastructure capital; army xp 25 | 35 |
| `the_quiet_deepens` (The Quiet Deepens) | a_lamp_for_each_name and the_hall_that_does_not_end | none | 12,16 | 35 | `mask_veiled` | none | Quiet +10; flag keeping_sharp; if no flag quiet_seen: flag quiet_seen; event `the_quiet_hall`; tooltip | 35 |
| `the_shore_that_does_not_end` (The Shore That Does Not End) | the_quiet_deepens | none | 7,16 | 105 | `silent_throne` | Quiet < 60 | swap `the_kept_hall` to `the_unending_shore`; flag unending; Stillness = 100; call settle; tooltip | 35 |

## Acceptance

1. `node tools/content/_kinds_a_check.mjs shared_nyelith` prints `clean`.
2. The compiled files stage without any use of `build.mjs` here; the lead runs the full build after the tree is registered against the roster.
3. After registration, Filion loads this tree through `kinds: ["nyelith"]` and no other realm does.

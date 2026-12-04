# Shared tree: the arcanists

**Status:** Proposed. Written on 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, section Kinds) and the kinds A brief (`docs/design/stage2/focus_kinds_a.md`, section 3). Every focus, spirit, event, flag, number and name below is proposed design and lore, like the peoples' own `roots` of wave W1; nothing here is canon until the owner adopts it. The tree never says what the arcanists are, where they came from, what their speech is or how the school is ruled: those stay open as the vault and `docs/lore/references/magic_and_wizards.md` section 3.14 leave them.

## Purpose

One focus tree for the one realm of the arcanists, **Zhen**, at the north foot of the Lozo Heights in the Magical Lands (a trader, behaviour code T, tag ZHN, one state). Zhen is a school between the Forest elves and the world. It makes Clay Wardens and seals them with a line of fired clay, it keeps the largest collection of counters to other crafts in the Magical Lands, and it sells wards against magic to anyone with a cellar. The tree is about the question every envoy asks at the gate, and about what the school does while it declines, answers or prices that question.

| Item | Value |
| --- | --- |
| Tree id | `shared_arcanists` (focus ids `zin_shared_arcanists_<key>`) |
| Tier | shared, 40 to 70 focuses; **49 focuses** |
| Kinds and realms | `kinds: ["arcanists"]`; one realm, Zhen. `countries` is `[]`; the realm loads the tree through its roster row (`people: arcanists`) and, when it moves from `additions` to `realms`, through its `focusTree`. |
| What the realm sees | all 49: with a single realm there are no kind variants, so every branch is the realm's own. a player takes 28 to 37 of them in one run (the forks and the lean-specific second steps are alternatives, and the Seal needs only two of the three capstones) |
| Columns, rows | columns 0 to 16, rows 0 to 13 (root row 0; identity fork rows 1 and 2; branches rows 3 to 10; convergence rows 11 to 13) |
| Events | namespace `zin_shared_arcanists`, ids 1 to 6 (6 is hidden: it ends the window of a timed spirit) |
| Spirits | 19 keys in four chains; at most three held at once on any route, the two timed spirits included (while a timed spirit runs it takes the place of the counters chain's spirit) |
| Opinion modifiers | 6 |
| AI strategies | one: `befriend` the Magical Forest at 40 |
| Raw script | 5 blocks (the four mechanic effects and one trigger) |
| Data | `docs/design/focus/shared_arcanists.json` |
| Icon subjects | `tools/content/data/focus_art_subjects_kinds_a/arcanists.json`, one per focus in file order |

## Lore basis

- **Established or fixed by the lead (K94, K86/K87):** arcanists of the Zhen Hills are listed among the peoples of Aoaz (`Peoples of Aoaz`); the Zhen Hills are the north foot of the Lozo Heights; Zhen is a realm of one state with the behaviour T (courts the nearest great realm, sells access); Zhen is one of the hosts of the Clay Wardens (garrison), with the decisions Commission Clay Wardens and Break a Word-Seal. The arcanists' language stays reserved (`additions_w1_status.md`).
- **Fixed by W1 for the culture (`tools/migrations/additions/peoples.mjs`, key `zhen_arcanists`):** Zhen makes wardens of clay and seals them with words, sells wards against magic to the realms around it, the flag is a clay seal with a single line, the government is not known outside the hills, and what the arcanists are they do not say. The tree keeps all of that and answers none of it.
- **Open and kept open:** what the arcanists are (a people, an order or something else), their origin, their rank and mortality, their speech, how the school is ruled, and whether the Clay Wardens are made things, bound spirits or a people. No text calls the arcanists men, elves, spirits or an order. The Wardens are said to be shaped, fired and sealed, as W1's spirit text says; what stands in the clay is never discussed.
- **Proposed here (all of it):** the leanings at the gate, the Kiln Yard, the word-seals and their two wordings, the counters and what they counter, the ledger and the dues, the endings, the names below and the numbers. The Forest's council keeping a book of precedents comes from the roster row of the Magical Forest ("an elected council of houses that keeps a book of precedents"). The counters' targets (bleeding of lesser spirits, the bargains of the Nether, the risen dead, the storm bargains) are the established or proposed crafts of `magic_and_wizards.md` sections 3.9, 3.12, 3.13 and 3.15, spoken of from the school's side; the tree never names the sorcerer-chief and never claims a counter ends Zol's dead (wards hold them back, the text says so).
- **Never named:** Afrit and the Hidden Council, any god, Einar's story, the Houses of the First Light.

## The mechanic: Craft and Standing

Two country variables, both set by the root focus.

| Variable | Range | Start | Meaning |
| --- | --- | ---: | --- |
| `zin_arcanists_craft` | 0 to 100 | 20 | the school's mastery of clay, wards and counters; raised by study and a few focuses, spent on Wardens, counters and wards |
| `zin_arcanists_standing` | -50 to 50 | 0 | how the Forest and the other powers regard the school: feared below -19, trusted above 19, courted when trusted and the ledger holds at least three wards |
| `zin_arcanists_wardens` | 0 to the cap | 0 | Clay Wardens standing in the garrison |
| `zin_arcanists_warden_cap` | 2 to 8 | 2 | what the kilns allow; the Second Kiln (+1), A Warden That Wards Back (+1), The Garrison of Zhen (+2) and The Price List of the Hills (+1) raise it |
| `zin_arcanists_counters` | 0 to 4 | 0 | counters learned (bleeding, pact, risen, storm) |
| `zin_arcanists_wards_sold` | 0 to 10 | 0 | the ledger: wards sold over the whole game, capped at ten |

Scripted effects (each clamps its value): `zin_shared_arcanists_craft` (`value`), `zin_shared_arcanists_standing` (`value`), `zin_shared_arcanists_wardens` (`value`, clamped to the cap) and `zin_shared_arcanists_ward_sold` (adds one to the ledger, clamped at ten). Negative values are passed as negative literals. Scripted triggers: `zin_shared_arcanists_trusted` (Standing above 19), `zin_shared_arcanists_feared` (below -19), `zin_shared_arcanists_courted` (trusted and the ledger above 2), `zin_shared_arcanists_craft_ready` (Craft above 24) and `zin_shared_arcanists_room_in_garrison` (Wardens below the cap).

Every comparison of the form "above 19" means "at least 20"; the thresholds are authored in fives and the engine's strict comparison is why the files read 19, 24 and 29. The root focus's tooltip says how both values move.

Where the values are read: the focus gates (`available` on the first Warden, the counters, the Hall-Ward, A Warden That Wards Back, The Whole Index, An Entry in the Book), the spirits' `cancel` (the Open Halls and the Rate Card lapse when Standing falls below -19), the ending bonuses, the AI conditions and the decision families below.

## Design

| Br. | Branch | Columns | Rows | Focuses | Role |
| --- | --- | --- | --- | ---: | --- |
| - | The School at the Foot | 8 | 0 | 1 | the root: sets Craft 20, Standing 0, the cap and the study flag; adds the starting spirit |
| A | Who We Are | 6 to 12 | 1 to 5 | 9 | the identity fork (open, silent or priced), its second step, the tongue kept at home, the Books of the Hills and the Forest's entry in the book |
| B | Clay Craft | 0 to 2 | 3 to 10 | 11 | the kiln, the Wardens, the two wordings of the seal, the hire and the breaking of seals, the garrison |
| C | Counter-Magic | 4 to 10 | 3 to 8 | 11 | the index, the four counters, publish or clasp, the Forest's request, the warded Wardens and gates, the whole index |
| D | Wards for Sale | 14 to 16 | 3 to 9 | 11 | the ledger, the Forest or the fairs, the charter or the stalls, the failed ward, the dues, the Hall-Ward, the buyers, a ward in every court |
| E | Convergence | 10 to 14 | 11 to 13 | 6 | The Seal of Zhen, the three endings (one per leaning), the price list and the lake road |

Opening: the root (35 days) is followed at once by the first real choice, three exclusive answers to the question at the gate. There is no filler before it.

Durations: 15 focuses of 35 days (forks, events, switches), 27 of 70 (programmes), 7 of 105 (the three branch capstones, The Seal of Zhen and the three endings). The tree totals 450 focus-weeks if every focus were taken, which no run does.

### Route plans

**Root. The School at the Foot of the Heights.** Adds the starting spirit `closed_tongue` (+5% research speed, -10% trade opinion: the school speaks its own speech at home and the Common Speech at the gate), sets the six variables and opens the first decision family (`zin_shared_arcanists_study_open`). The opening problem is a school every neighbour wants something from and nobody can describe.

**A. Who We Are.** The first fork is three-way and mutually exclusive on all three focuses. *A School with Open Doors* (trusted: `open_halls`, Standing +15, flag `zin_arcanists_lean_open`), *We Do Not Say* (feared: `wide_berth`, Standing -15, Craft +10, flag `zin_arcanists_lean_silent`) or *A House for Hire* (courted: `rate_card`, authority +50, Standing +5, flag `zin_arcanists_lean_hire`, and Sell a Ward opens at once). Each has its own second step: *The Guest Rolls* (opinions with the Forest, Mirolon, Aenor and the Worshipdom, Craft +10, scholarship research), *The Sealed Stair* (a fort, Craft +10, warding research, and event 5, the fair that goes round) or *The Rate Card* (authority +75, a workshop, Standing -5, opinion with the Forest that the school asked a price). *The Tongue Kept at Home* (all leanings; Craft +5, opens Hold the Door, fires event 3) is the custom of the reserved tongue, which no text describes. *The Books of the Hills* (Craft +10, scholarship research, opens the deep form of study) is the school's inward turn. *An Entry in the Book* needs Craft of 30: the Forest's council writes the school down in its book of precedents, and the focus records the reading as a flag: courted, trusted, feared or not yet settled (`zin_arcanists_read_as_courted`, `_trusted`, `_feared`, `_unsettled`). The reading is remembered by the endings. The identity spirit's lifecycle: `closed_tongue` is replaced by `open_halls`, `wide_berth` or `rate_card` at the fork; the Open Halls and the Rate Card lapse (the failure form) if Standing falls below -19; and the endings replace the chosen spirit with its last form.

**B. Clay Craft.** *The Kiln Yard* (a workshop, Craft +10) opens *The First Warden* (needs Craft 25; spends 15; the first Warden, the Clay Garrison spirit, 200 kits, and the Commission decision). The fork is the wording of the seal: *The Kept Word* (the Wardens obey to the letter: `kept_word`, flag `zin_arcanists_seals_kept`, army experience) or *The Loosened Word* (the seal ends "or until it seems unwise": `loosened_word`, flag `zin_arcanists_seals_loose`, army experience). *Orders in Writing* (kept: a fort, wall research, 200 kits) and *Wardens Who Ask Why* (loosened: Craft +10, seal research, a second book) lead to *The Second Kiln* (cap +1, a workshop, the sharper commission flag `zin_shared_arcanists_clay_wardens_sharp`). Two parallel steps follow: *Clay for the Roads* (hire: authority +75, Standing +5, opinion with Mirolon, flag `zin_shared_arcanists_clay_hire_open`) and *A Seal Can Be Broken* (Craft 30; opens Break a Word-Seal, `zin_shared_arcanists_word_seal_open`, at a cost in Standing). *The Warden at the Gate* needs both and fires event 2. The capstone *The Garrison of Zhen* (105 days) raises the cap by two, adds a Warden and a fort, and turns the wording's spirit into its last form: `unsleeping_garrison` (more defence, dig-in, less garrison needed) for a kept seal, `walking_garrison` (attack, speed, organisation) for a loosened one. Lifecycle: `clay_garrison`, then `kept_word` or `loosened_word`, then `unsleeping_garrison` or `walking_garrison`.

**C. Counter-Magic.** *The Index of Workings* (Counter Rolls spirit, warding research, Craft +10) opens four counters, each a 70-day focus that spends 15 Craft, adds one to `zin_arcanists_counters` and sets its own flag with its own reward. *A Counter for the Bleeding* (flag `zin_arcanists_counter_bleed`, Standing +10, opinion with the Forest that a counter was worked) answers the trapping of lesser spirits. *A Counter for the Pact* (`_pact`, a fort at the threshold, Standing +5, seal research) answers bargains of the Nether. *A Counter for the Risen* (`_risen`, rites research, Standing +5; at war a half-year of `held_back` in the place of the counters spirit, otherwise army experience) holds the dead back and does not end them. *A Counter for the Storm Bargain* (`_storm`, beacon research, a high road, authority +50) is the counter for the storm-speakers. The fork needs two counters and is exclusive: *The Rolls Published* (`published_rolls`, Standing +20, Craft -10, flag `zin_arcanists_counters_public`) or *The Clasped Volume* (`clasped_volume`, Standing -10, Craft +10, flag `zin_arcanists_counters_closed`). *The Forest Asks* fires event 4. *A Warden That Wards Back* (needs the first Warden and two counters; cap +1, 300 kits, flag `zin_arcanists_warded_wardens`) and *A Ward on Every Gate* (a fort, a high road, Standing +5) lead to the capstone *The Whole Index* (105 days; needs three counters): it turns the published rolls into `index_of_the_hills` or the clasped volume into `sealed_index`, adds Craft +15 and authority +75 and sets `zin_arcanists_index_complete`.

**D. Wards for Sale.** *The Gate Ledger* opens Sell a Ward (`zin_shared_arcanists_wards_sale_open`). The fork is the first customer, exclusive: *Wards for the Forest* (Standing +10, opinion, flag `zin_arcanists_forest_first`) or *Wards at the Fairs* (authority +75, Standing -5, `zin_arcanists_fairs_first`). Each has its own 70-day step: *The Forest Charter* (a non-aggression pact with the Forest, a year of `warded_halls`, Craft +10, a high road, flag `zin_arcanists_forest_charter`) or *A Stall at Every Fair* (a workshop, authority +50, opinions with Mirolon, Aenor and the Worshipdom, flag `zin_arcanists_fair_stalls`). *A Ward That Failed* fires event 1. *The Dues Rolls* (a workshop, authority +50, opens Renew a Ward, `zin_shared_arcanists_wards_dues_open`) and *A Ward and a Warden* (needs the first Warden; authority +75, Standing +5, flag `zin_arcanists_ward_and_warden`: wards come with a Warden on the step and sell for more) lead to *The Hall-Ward* (needs two counters; opens Sell a Hall-Ward, `zin_shared_arcanists_wards_hall_open`) and *A Word with Every Buyer* (non-aggression with Mirolon and the Worshipdom, Standing +10, flag `zin_arcanists_buyers_courted`). The capstone *A Ward in Every Court* (105 days) gives a year of `warded_halls`, authority +100, Standing +10, flag `zin_arcanists_wards_everywhere`, and Craft +10 with authority +50 more if the ledger holds four wards. This branch's lifecycle is a timed one: `warded_halls` lasts a year in the place of the counters spirit and is given again by the same two focuses; the Hall-Ward decision gives a year of it to the buyer.

**E. Convergence.** *The Seal of Zhen* (105 days) needs the Forest's entry in the book and at least two of the three capstones (Garrison, Whole Index, Ward in Every Court), written as three overlapping prerequisite groups. It gives Craft +15, Standing +5 and authority +100. The three endings are exclusive and each is open only to the realm that took the matching leaning at the gate, so a path always exists. *The School of the Heights* (`school_of_the_heights`), *The Hills Left Alone* (`feared_hills`, a fort, will to war) and *The Courted House* (`courted_house`) each replace the leaning's spirit; each pays a bonus when the Forest's book, or the realm's present Standing, reads the school as the ending says (trusted, feared, courted), and otherwise says that the world has not yet made up its mind. *The Price List of the Hills* (cap +1, Craft +10, authority +75, opens the last form of the decisions, `zin_shared_arcanists_masters_open`) and *The Road to the Lake* (two roads, a non-aggression pact with Ilathel, Standing +5, flag `zin_arcanists_lake_road`) close the tree.

### Spirits and lifecycle

| Chain | Forms | Added or swapped by | Ends |
| --- | --- | --- | --- |
| Identity | `closed_tongue` | root | replaced at the fork |
| | `open_halls` or `wide_berth` or `rate_card` | the fork | lapses if Standing is below -19 (`open_halls`, `rate_card`) |
| | `school_of_the_heights` or `feared_hills` or `courted_house` | the ending | final |
| Garrison | `clay_garrison` | The First Warden | replaced at the seal wording |
| | `kept_word` or `loosened_word` | the wording | replaced at the capstone |
| | `unsleeping_garrison` or `walking_garrison` | The Garrison of Zhen | final |
| Counters | `counter_rolls` | The Index of Workings | replaced at the fork |
| | `published_rolls` or `clasped_volume` | the fork | replaced at The Whole Index |
| | `index_of_the_hills` or `sealed_index` | The Whole Index | final |
| Timed (takes the counters chain's place) | `warded_halls` (365 days) | The Forest Charter, A Ward in Every Court (the Hall-Ward decision gives the buyer a year of the dynamic modifier of the same name, not a spirit) | lapses; the counters spirit returns in its newest form |
| | `held_back` (180 days) | A Counter for the Risen, at war | lapses; the counters spirit returns in its newest form |

The maximum of focus-created national spirits at one time is **three on every route**: one identity, one garrison and one counters spirit. A timed spirit does not add a fourth: the counters chain is set aside while it runs (`zin_shared_arcanists_window_held_back`, `zin_shared_arcanists_window_warded_halls`), the later of two windows replaces the earlier, and a hidden event (id 6, one day after the window) runs `zin_shared_arcanists_counters_form`, which gives the counters chain back in the form its flags describe: `counter_rolls` after The Index of Workings, `published_rolls` or `clasped_volume` after the fork, `index_of_the_hills` (published) or `sealed_index` (clasped or unchosen) after The Whole Index. A focus that moves the chain while a window runs only sets its flag; the new form arrives when the window ends. Every focus that moves the chain goes through that one effect, so no route can hold two forms of it.

## Events

| Id | Title | Fired by | Options (the first is the timeout default) |
| --- | --- | --- | --- |
| 1 | A Ward Gives Way | A Ward That Failed | take the cloth and wait (Standing -5); return the price (authority -50, Standing +15); blame the steward's brother-in-law (Standing -15, Craft +5, authority +25); rework the ward at the school's cost (Craft -10, Standing +10, or -5 Standing if Craft is below 10) |
| 2 | A Warden at the Gate | The Warden at the Gate | let it stand (Standing -5); take it in and read the seal (Craft +10 and, if the seals are loosened, one Warden added); break the seal and let it go (Craft -5, Standing +10, opens Break a Word-Seal); send it back with a bill (authority +50, Standing -10) |
| 3 | A Scholar from the Forest | The Tongue Kept at Home | refuse (Craft +5); seat him in the porch (Standing +10, Craft -5, opinion); a day in the library for a fee (authority +50, Standing -5); a small ward for his lodging (a ward in the ledger, authority +25, Standing +5) |
| 4 | The Forest Asks for a Counter | The Forest Asks | search the index (Craft +5); work it free (Standing +20, opinion, Craft -10 unless the bleeding counter is known); work it for the usual price (authority +75, Standing +5); offer a ward instead (Standing -10, authority +25, a ward in the ledger) |
| 5 | The Fair Goes Round | The Sealed Stair | let them go round (Standing -5, Craft +5); send a clerk with a price list (authority -25, Standing +10); close the road to anyone without a letter (Craft +10, Standing -10) |

Pictures: `generic_court`, `generic_wilds`, `hermitage`, `generic_peace`, `mirolon_passes`; all standard or both crops, none gated.

## Decision families the tree opens

The compiler writes no decisions; the decisions lane builds these from the flags below. All costs are authority (political power) unless Craft is named. The category's `desc` may show `[?zin_arcanists_craft|0]` and `[?zin_arcanists_standing|0]`.

| Family | Opened by (flag) | Decisions, effects, cost, cooldown | AI use |
| --- | --- | --- | --- |
| Study a Working | root: `zin_shared_arcanists_study_open`; deeper form `zin_shared_arcanists_study_deep` (The Books of the Hills); sharper by `zin_shared_arcanists_masters_open` | *Study a Working*: cost 25; Craft +10 through `zin_shared_arcanists_craft`; cooldown 35 days (timed flag). *Study a Deep Working*, a decision of its own that shares the cooldown flag: needs the Books of the Hills and one counter learned; cost 50; Craft +20; cooldown 70 days. With the masters' flag the cooldowns fall to 21 and 49 days and the deep study costs 25 (25 returned). A school short of authority sees the deep study unavailable; it is never given the shallow one in its place. | Base 0; +60 while Craft is below 30, +30 below 50, 0 at 80 or more; needs 75 authority in reserve. |
| Commission Clay Wardens | `zin_shared_arcanists_clay_wardens_open` (The First Warden); sharper `..._clay_wardens_sharp` (The Second Kiln) | *Commission a Warden*: needs `zin_shared_arcanists_craft_ready` and `zin_shared_arcanists_room_in_garrison`; cost 50 and 15 Craft; adds a Warden through `zin_shared_arcanists_wardens`, 100 kits of `zin_arms_equipment` and one Clay Warden company at the capital; cooldown 105 days. Sharp: Craft 10, cooldown 70; with the masters' flag cooldown 35. | Weight 40 while Wardens are below the cap; doubled at war or with a neighbour at war and with `zin_arcanists_seals_loose`; 0 with no room. |
| Hire Out a Warden Company | `zin_shared_arcanists_clay_hire_open` (Clay for the Roads) | A decision, *Hire Out a Warden Company* (once drafted as the mission *A Warden Abroad*): cost 50 authority and 15 Craft, active for 365 days; needs at least two Wardens (one stays) and a buyer that is not at war with Zhen and holds no timed country flag `zin_arcanists_warden_hired`; effects: Wardens -1, authority +100, Standing +5, the buyer gets a year of the timed flag and a garrison idea of the decisions lane's choosing; at the mission's timeout (365 days) Wardens +1 and Craft +5. | Weight 20 with three or more Wardens and authority below 100, aimed at the nearest great realm. |
| Sell a Ward | `zin_shared_arcanists_wards_sale_open` (The Gate Ledger, or at once with A House for Hire) | *Sell a Ward*, tier 1: a buyer with opinion of Zhen at 0 or more, not at war with Zhen, without the buyer's timed flag `zin_arcanists_ward_held` (365 days); needs Craft 10; cost 40 authority; effects: Craft -10, authority +50 (+10 with `zin_arcanists_lean_hire`, +10 with `zin_arcanists_ward_and_warden`, -10 with `zin_arcanists_counters_public`, +10 with `zin_arcanists_counters_closed`; at most 80 for the 40 paid), Standing +5 (0 with `zin_arcanists_lean_silent`), `zin_shared_arcanists_ward_sold`, the timed flag and a permanent buyer flag `zin_arcanists_ward_sold_to` for renewals; global cooldown 63 days (timed flag `zin_arcanists_sold_recently`); the ledger caps at ten. | Weight 30, 45 when authority is below 75 and Craft is 40 or more; never with the Forest at war with Zhen. |
| Renew a Ward | `zin_shared_arcanists_wards_dues_open` (The Dues Rolls) | *Renew a Ward*, tier 2: a buyer with `zin_arcanists_ward_sold_to` and no timed `zin_arcanists_ward_held`; cost 25 authority, Craft 5, authority +50, the timed flag again; the ledger is not raised; global cooldown 35 days. | Weight 35 whenever a renewal is open. |
| Sell a Hall-Ward | `zin_shared_arcanists_wards_hall_open` (The Hall-Ward) | *Sell a Hall-Ward*, tier 3: needs two counters learned, Craft 25 and a buyer with opinion 20 or more or `zin_arcanists_ward_sold_to`; cost 75 authority; effects: Craft -25, authority +150, Standing +5, the ledger +2, a year of `warded_halls` for the buyer; per-buyer once a year, global cooldown 140 days. | Weight 25, only with Craft 50 or more. |
| Break a Word-Seal | `zin_shared_arcanists_word_seal_open` (A Seal Can Be Broken, or event 2) | *Break a Word-Seal*: against a buyer with `zin_arcanists_ward_sold_to` whose timed flag has lapsed or whose opinion of Zhen is below -20; cost 50 and 20 Craft; effects: authority +100 (the price recovered), Standing -10 (-5 with `zin_arcanists_lean_silent`, -15 with `zin_arcanists_lean_open`), the buyer loses its flags and 5% calm; the buyer's own hire flag is cleared, but the school's lent flag is not, so a break never opens a second hire inside the year; cooldown 140 days. | Weight 10, 30 with `zin_arcanists_lean_silent`; 0 with `zin_arcanists_lean_open` unless at war with the buyer. |
| Hold the Door | `zin_shared_arcanists_door_open` (The Tongue Kept at Home) | *Receive an Envoy*: cost 25; Standing +10, Craft -5 (net 0 with `zin_arcanists_lean_open`; authority +25 back with `zin_arcanists_lean_hire`); cooldown 70 days. *Turn an Envoy Away*: cost 10 authority; Craft +5, Standing -5 (no loss with `zin_arcanists_lean_silent`); cooldown 35 days. | Receive when Standing is below 0 and the leaning is not silent; turn away when Standing is above 30 and the leaning is silent. |

## AI notes

The behaviour code is T: the realm courts the nearest great realm and sells access. The tree carries one strategy, `befriend` the Magical Forest at 40; the AI lane (W5) writes the rest.

- Root 100. The first fork is weighted 40 (open), 40 (hire) and 10 (silent), the open and priced answers 1.5 times heavier when the Forest or Mirolon exists and the silent one halved with the Forest present. The three second steps are 40 each (only one can be reached).
- The four branch heads weigh 35 (Counter), 40 (Clay, doubled at war), 45 (Wards: a trader's first interest) and 35 (the tongue kept at home).
- Forks inside branches follow the leaning: the published rolls double with the open leaning and halve with the silent one, the clasped volume the reverse; the Forest charter doubles with the open leaning, the fairs with the priced one; the kept word is 30 and halves at war, the loosened word is 20 and doubles at war.
- The endings weigh 40 and drop to 0 unless the matching leaning flag is set (their `available` forbids the others anyway), so the AI cannot pick an unreachable ending.
- Counters and Wardens weigh up when Craft is high (the bleeding counter doubles above Craft 40) and the kiln and the first Warden double at war. No focus is weighted whose premise cannot happen: the Forest, Mirolon, Aenor, the Worshipdom and Ilathel are always guarded by `exists`.
- Probability evidence: no `hoi4.probability_inspect` scenario run belongs to this author pass; the weights are for the probability auditor of wave W5.

## Reward variety

| Reward type | Where |
| --- | --- |
| National spirits and staged lifecycles | add or swap effects in four chains (the counters chain through one form effect); two timed spirits that take the counters chain's place |
| Buildings | forts (6 focuses), workshops (5), high roads (4) |
| Research bonuses | 14 focuses, in the categories wards, seals, walls, scholarship, rites and beacons |
| Equipment | 700 kits of `zin_arms_equipment` over three focuses |
| Diplomacy | non-aggression pacts (with the Forest, Mirolon, the Worshipdom and Ilathel), 19 opinion effects, one `befriend` strategy |
| Variable moves | Craft (26 focuses), Standing (24), the cap, the counters, the ledger |
| Flags that open or sharpen decisions | 11: the study, deep study, door, masters, commission, sharp, hire, break, sale, dues and hall flags |
| Events with real options | five, 3 to 4 options each, different costs |
| Authority | 20 effects, mostly 50 to 100 and tied to something that costs Craft, Standing or a choice |

No claims, cores or war goals: Zhen is a one-state trader and a claim on a neighbour would be out of character (see Simplifications).

## Exploit review

- **Selling wards for authority.** A sale costs 40 authority and 10 Craft and yields 40 to 80 authority. Study returns 10 Craft for 25 authority, so a sale nets at most 40 authority less the Craft at 25 per 10. The ledger caps at ten, no buyer may buy twice in a year, and a global cooldown of 63 days applies, so the lifetime gain is bounded at about 400 authority net.
- **Standing farming.** Receive an Envoy costs 25 authority and 5 Craft for 10 Standing every 70 days, and Standing is clamped to 50, so the best Standing is reached once and decays only through the school's own choices.
- **Reward dumps.** Authority rewards sit on 17 of 49 focuses and mostly beside a cost or a choice.
- **Route switching.** All forks are exclusive both ways. The counters chain moves only through one effect that sets aside a timed spirit's place, so no route holds more than three spirits (see the spirit cap check below). The three endings require the matching leaning flag, so incompatible endings cannot be collected.
- **Spirit loss.** The Open Halls and the Rate Card lapse at Standing -19. The endings use `remove_spirit` and `add_spirit` (not a swap), so an ending still lands cleanly after a lapse.
- **Warden counts.** The variable is clamped to the cap by the effect; hiring a Warden out lowers it and the mission's timeout restores it.
- **Stranding.** Every branch is reachable without a foreign AI action. The only soft dependency is on the decisions lane: Craft above 24 gates the first Warden and the counters, and the Study decision is the Craft source after the early focuses. The focuses alone give Craft 20 at the start plus about 50 from focus rewards before any decision exists, enough for the first Warden and two counters.

## Route coverage

| Required route (brief) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Who We Are | A: 9 focuses (fork, second steps, tongue, books, entry) and the three endings of E | done | the question at the gate answered three ways; the identity spirit chain; reading remembered by the endings |
| Clay Craft | B: 11 focuses | done | kiln, Wardens, kept or loosened seal, hire, breaking, garrison; garrison spirit chain |
| Counter-Magic | C: 11 focuses | done | four counters, publish or clasp, the Forest's request, wards on the Wardens and the gates, the whole index; counters spirit chain |
| Wards for Sale | D: 11 focuses | done | ledger, Forest or fairs, charter or stalls, the failed ward, dues, hall-wards, buyers, a ward in every court; timed spirit |
| Mechanic: Craft and Standing | root and every branch | done | two variables plus Wardens, cap, counters and ledger; four effects and five triggers |
| The clay wardens as garrison and export | B: First Warden, Second Kiln, Clay for the Roads, Garrison | done | the export is the hire mission; the garrison is the spirit chain |
| Decision families: Commission Clay Wardens; Sell a Ward; Break a Word-Seal | flags in B, D and the root | done | described above with costs, cooldowns and AI use; three more families added (Study a Working, Hold the Door, Renew and Hall-Ward tiers) |
| Convergence | E: 6 focuses | done | the seal, three endings, price list, lake road |
| Trunk of three to six, first choice by the second row | root and the identity fork on row 1 | done | the player's trunk is the root, one answer and its second step |

## Names coined

All are plain English compounds, since the arcanists' own speech is reserved and has no data. None appears in `docs/design/world_names.json`, the vault or another tree. Places and institutions: The Kiln Yard, The Sealed Stair, The Gate Ledger, The Guest Rolls, The Rate Card, The Dues Rolls, The Hall-Ward, The Index of Workings, The Counter Rolls, The Clasped Volume, The Index of the Hills, The Sealed Index, The Warded Halls, The Seal of Zhen, The Price List of the Hills, The Road to the Lake. Spirits: The Closed Tongue, The Open Halls, A Wide Berth, The Courted House, The School of the Heights, The Hills Left Alone, The Clay Garrison, The Kept Word, The Loosened Word, The Unsleeping Garrison, The Walking Garrison, The Published Rolls, The Dead Held Back. Words from K94 and W1 used as given: Clay Warden, word-seal, the Lozo Heights, Zhen. The Forest's book of precedents is from the roster row of the Magical Forest.

## Simplifications

- **No claims, cores or war goals.** Zhen is a one-state trader (T) and the brief gives it no expansion branch. The outward payoffs are non-aggression pacts, opinion, a hire mission and the lake road. If the owner wants an expansion branch for the one state's surroundings, it needs a lead decision.
- **The decisions do not exist yet.** The tree sets the flags and variables and this document specifies the families; until the decisions lane builds them the Craft economy runs on focus rewards only, and the Study decision is the intended source of the rest.
- **The Wardens as units.** The tree adds kits and the variable; the Clay Warden company and the garrison idea of the buyer in the hire mission belong to the units and decisions lanes.
- **The Houses, Aenor and the Worshipdom are used only as opinion and pact targets**, always under `exists`; no text reveals anything of them.
- **Authored thresholds are strict comparisons** (19, 24, 29 mean 20, 25, 30), and three counts (1, 2, 3 above) are not multiples of five because they are counts.
- **No probability-auditor run** was made in this pass; the weights are for the W5 audit.
- **Layout** is a rough grid: the layout tool relocates it. Prerequisites of the Counter capstone and the Wards capstone reach across lanes (the first Warden) on purpose; the layout pass may draw those lines long.

## Spirit cap check

The rule (`hoi4-focus-trees` section 16, `docs/design/stage2/focus_kinds_a.md` section 2 item 2) is three focus-created national spirits at once on any route, lasting and timed ones both counting while a timed spirit runs.

**Method.** Every `add_spirit`, `timed_spirit`, `swap_spirit` and `remove_spirit` of the tree was listed (the root, the identity fork and endings, the garrison chain, the counters chain, `a_counter_for_the_risen`, `the_forest_charter`, `a_ward_in_every_court`), with the scripted effects and the decision file (the only `add_timed_idea` is in Sell a Hall-Ward and gives the buyer a year of `warded_halls`, not Zhen). A small simulation (random legal completions of the tree: prerequisites, exclusive pairs and flag gates respected; focuses taken one after another with their days; the delayed event and the timers run on that clock; 4,000 runs) reported the largest set held at one moment.

| Realm | Worst case before | Worst case after |
| --- | --- | --- |
| Zhen | 5: `open_halls`, `clay_garrison`, `counter_rolls`, `held_back`, `warded_halls` (also reachable: `sealed_index` beside an unreplaced `counter_rolls` when The Whole Index was taken without the fork) | 3: one identity spirit, one garrison spirit and one counters spirit or a timed spirit (for example `wide_berth`, `kept_word`, `counter_rolls`, or `wide_berth`, `kept_word`, `warded_halls`) |

**What changed.** The two timed spirits take the counters chain's place instead of adding to it. `zin_shared_arcanists_window_held_back` and `zin_shared_arcanists_window_warded_halls` remove the other window, time the new spirit, schedule the hidden event 6 a day after it ends and run `zin_shared_arcanists_counters_form`. That effect clears the five counters spirits and gives back the one the flags describe (`zin_arcanists_index_begun`, `counters_public`, `counters_closed`, `index_complete`), unless a timed spirit is held. The four focuses that moved the chain (*The Index of Workings*, *The Rolls Published*, *The Clasped Volume*, *The Whole Index*) now set their flag and call the same effect, so a focus taken during a window waits for the window's end and the chain returns in its newest form. *The Whole Index* no longer leaves `counter_rolls` beside the final form. Focus tooltips say so.

## Balance pass of 9 November 2026

Craft is priced at about 2.5 authority, the price of the Study decision (10 Craft for 25 authority). Rules applied: authority gained per use is at most about twice the authority paid in that use (Craft is a further price); no free repeatable equipment (Commission a Warden pays 50 authority and Craft for 100 kits and is bounded by the garrison cap); nothing grants manpower; every decision has a cooldown flag and a `days_remove` equal to its shortest cooldown. No AI weight was edited; the new deep-study decision carries the same weights as the study decision it was cut from.

| Decision | Before | After |
| --- | --- | --- |
| Study a Working | cost 25; when the deep form was open and a counter learned it also took 25 more and gave Craft +20, but silently gave only the shallow +10 when authority was short | the shallow study only: cost 25, Craft +10, flag 35 days (21 with the price list), `days_remove` 21 |
| Study a Deep Working (new decision) | not a decision of its own (the spec had it as one) | cost 50 (25 returned with the price list), Craft +20, needs the Books of the Hills and a counter, shares the cooldown flag (70 days, 49 with the price list), `days_remove` 49; unavailable, never downgraded, when authority is short |
| Hire Out a Warden Company | cost 25 and 15 Craft; 100 authority per year (4 times the authority paid); Break a Word-Seal cleared the lent flag, so hire and break repeated every 140 days | cost 50 and 15 Craft; 100 authority (2.0 times); `days_remove` 365; Break no longer clears the lent flag, so a second hire waits out the year |
| Sell a Ward | cost 0, 10 Craft; 50 authority, up to 125 (+25 each for hire, warden and clasped, -25 for published) per 63 days | cost 40, 10 Craft; 50 authority, +10 each for hire, warden and clasped (at most 80, 2.0 times), -10 for published; `days_remove` 63; the ledger still caps at ten sales |
| Renew a Ward | cost 0, 5 Craft; 50 authority per 35 days | cost 25, 5 Craft; 50 authority (2.0 times); `days_remove` 35 |
| Sell a Hall-Ward | cost 0, 25 Craft; 150 authority per 140 days | cost 75, 25 Craft; 150 authority (2.0 times); `days_remove` 140 |
| Break a Word-Seal | cost 50, 20 Craft; 100 authority; cleared the lent flag | cost and payout unchanged (2.0 times); the lent flag stays; `days_remove` 140 |
| Turn an Envoy Away | cost 0: 5 Craft every 35 days for nothing in a school that keeps silence | cost 10; `days_remove` 35 |
| Commission a Warden, Receive an Envoy | flag cooldowns only | unchanged costs; `days_remove` 35 and 70 beside the flags |

The Hall-Ward decision's buyer receives a dynamic modifier, not a spirit (grants to another country, below).

### Grants to another country

*Sell a Hall-Ward* gave the buyer a timed spirit (`warded_halls`, 365 days), and the buyer is a neighbour of Zhen or the Magical Forest realm, whose trees are outside this file, so a buyer that already held three spirits would have held four. The buyer now receives a timed dynamic modifier, `zin_kind_arcanists_warded_halls` (stability +10%, trade opinion +10%, 365 days; `common/dynamic_modifiers/zin_kinds_a.txt`), with the numbers and the name the spirit had. It holds no idea slot, so no buyer ever gets a fourth spirit. *Break a Word-Seal* removes the modifier from a buyer that lent it back. Zhen's own `warded_halls` (the Forest Charter and A Ward in Every Court) stays a spirit and takes the counters chain's place as before.

| | Before | After |
| --- | --- | --- |
| Buyer holding three spirits | 4 for a year | 3, plus a timed modifier |

### Equipment pace

Vanilla reference (`common/decisions`, measured on the 136 vanilla decisions that add equipment): the repeating purchases grant about ten vanilla battalions' worth (a vanilla infantry battalion needs 100 infantry equipment) per grant: CHL 1000 infantry equipment per 56 days at 50 authority, ETH 2000 per 30 days at 50, BUL five purchases at 90 days, POR 100 per 90 days at no price, DEN 2500 per 180 days at 25. ZIN battalions need less (arms 50, grave arms 60, troll and ogre gear 40, mounts 80 on average of `common/units`), so a grant is counted in battalions' worth (BE) and held to the rule of `data/focus_kinds_a_equipment.json`: at most 10 BE per grant, a cooldown of at least 56 days, a price of at least 5 authority per BE (never under 25). Every amount below is a script constant of the set `zin_kind_equipment` (`common/script_constants/zin_kind_equipment.txt`); `checkEquipment` in `tools/content/modules/focus_kinds_a.mjs` fails the build when a grant breaks the rule.

| Decision | Before | After |
| --- | --- | --- |
| Commission a Warden | 50 authority and Craft; 100 arms (2.0 BE), bounded by the garrison cap; flag cooldown 35 days with the Masters, 70 with Sharp Wardens, 105 otherwise; `days_remove` 35 | the same price and amount (constant `arcanists_warden_arms`); the cooldown flag is 56 days with the Masters and `days_remove` 56 |

Only the 35-day cooldown was under the vanilla floor of 56; 100 arms for 50 authority is 25 per BE, five times the vanilla price. No AI weight was changed.

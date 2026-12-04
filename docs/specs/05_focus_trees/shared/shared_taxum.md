# Shared tree: the necromancers' remnant

**Status:** Proposed. Written 9 November 2026 by the kinds-A shared-tree worker for decision K94 and wave W4a (`docs/design/stage2/focus_kinds_a.md`, section 3); not yet reviewed by the lead or the owner. Every focus, spirit, event, number and name below that is not cited to the vault, the roster or an owner decision is proposed lore and design, like the peoples' own roots of wave W1. Elzon, the Great Necromancer, died for good at the end of the Third Age (Canon Policy, established); the remnant is proposed, so the tree speaks of it only in the voice of the old folk's suspicion and the readers' discipline and never as settled fact. **Tier:** shared (40 to 70 focuses).

## Purpose

One focus tree for the two houses of the remnant: **Talsel** (the school of Sennevar in the Stone Forest north of the Great Lake, a chartered dominion and vassal of Aenor, secretly Elzon's remnant) and **Noquis** (the isle of Unlo in the Ember Lands, keeper of a book of names, a sworn realm of Puvulan). Each is a single state. Each is a house of scholars that is also something else, and the tree is about passing as one while being the other, about the anchors the house sets in the ground, about the book it keeps, and about the morning the cellar door is opened and the house must say who it is.

| Item | Value |
| --- | --- |
| Tree id | `shared_taxum` (focus ids `zin_shared_taxum_<key>`) |
| Kinds | `taxum` (no `countries`): every roster addition or realm whose people is `taxum` loads it |
| Realms served | Talsel (TLS, Middle Lands, vassal of Aenor, behaviour V then X) and Noquis (NOQ, Ember Lands, sworn realm of Puvulan, behaviour V then X) |
| Focuses | 55 over the whole tree (tier ceiling 70); a realm sees the 43 shared focuses and its own 6, which is 49 |
| Columns, rows | 0 to 19, 0 to 13 |
| Days | 21 focuses of 35, 27 of 70, 7 of 105 |
| Mutual exclusion | 18 focuses in 8 forks: the rule of the house, the Quiet School fork, the root-ground fork, the name fork, the two preparations, the four answers to the inquest, the warrant or the second cellar, the two endings |
| Events | namespace `zin_shared_taxum`, ids 1 to 6 |
| Spirits | 17 (at most three held at once on any route, the timed Under Inquest counted, section Spirits) |
| Opinion modifiers | 7 |
| Scripted effects, triggers | 9 and 6, all named `zin_shared_taxum_...` |
| AI strategies | 4 (befriend the patron while masked, antagonise it after the school turns) |
| Data | `docs/design/focus/shared_taxum.json` |
| Plate subjects | `tools/content/data/focus_art_subjects_kinds_a/taxum.json` (55, one per focus, in file order) |

## Lore basis

| Fact | Status | Source |
| --- | --- | --- |
| Elzon, a Great Spirit and the Great Necromancer, raised the dead on a huge scale and took Aenor in 2A 2133; his dead fade and his power ran down in Aenor because its magic did not sustain him as the Ember Lands did; he died for good at the end of the Third Age. | established | `docs/lore/vault/03 - Figures/Elzon.md`, Canon Policy |
| The Black Roots: his attempt to turn Aenor into a land that sustains necromancy, a network of buried anchors, burial fields and places where life-magic is inverted; the anchors were cut in the War of Unbinding and the scar remains in the Cursed Lands. | proposed | `Black Roots.md`, `War of Unbinding.md`, `magic_and_wizards.md` section 3.12 |
| Necromancy needs a link (a name, a mark or a bone) and remains and sustained power; a name alone raises nothing; people of men keep a use-name, a hearth-name and a grave-name since the Registers of the Lost. | proposed | `magic_and_wizards.md` (rows on names), `Second Age Canon Register.md` |
| Hidden remnants among men are outlawed in the Oath; the orders of Volgan's Dominion are the open practice, in the Rite-Tongue, with a ring of names round the Gate of Nafeher into which every servant is cut. | proposed (orders E that they exist) | `magic_and_wizards.md` 3.12, `ember_lands.md` |
| Talsel: crown scholars in the Stone Forest, secretly Elzon's remnant, vassal of Aenor then expanding. Noquis: Unlo isle, Elzon's book of names, vassal of Puvulan then expanding. | proposed (decision K94) | `creature_realms.md`, `roster_additions.md`, roster rows TLS and NOQ |
| The Stone Forest: the trees "that heard Aen's last horn and stood still". The Houses of the First Light keep hospitals, grain and birth rolls. Nezer took "the Necromancer's empty hills" as two crowns (Nazerun is Elzon's old home). The Cursed Lands hold the scar of the Black Roots. | proposed local legend and institutions | `middle_lands.md`, `ember_lands.md`, `magic_and_wizards.md` |

The tree states none of the open mysteries (how Elzon came by Zol's magic, whether a necromancer commands a soul or only a body, why Elzon fell). It names Elzon nowhere in player text: the remnant says "the Necromancer", the old folk's name for him. It never names Afrit or the Hidden Council.

## Design

| Br. | Branch | Rows | Focuses | Opens | Role |
| --- | --- | --- | ---: | --- | --- |
| T | The trunk | 0 to 2 | 5 | start | the root; the rule of the house (one master or the readers' table); the patron's charter (Talsel) or roll (Noquis) |
| A | Quiet School | 3 to 8 | 9 | all | Cover: the lecture hall, physic or letters, a good name, the honoured chair |
| B | Black Roots | 3 to 8 | 10 | all | Roots: the first anchor, burial fields or living ground, levies, the chain, deep roots |
| C | Book of Names | 3 to 8 | 10 | all | Names: the book, hearth-names or grave-names, three names, the cipher, the fair copy, the full register |
| D | Unmasking | 3 to 7 | 14 | the crisis opener when Cover is low, a reader was seen, the roots are many or the great war has begun | the inquest and the four answers: books handed over, a quiet service, the scattered chairs, the school turns |
| E | The chain (convergence) | 9 to 12 | 5 | after an answer that opens the chain, with a line laid between two roots | the growth route X: three links of claims to a cap |
| F | The endings (convergence) | 13 | 2 | after any answer | a house without a cellar, or a cellar without a house |

What a realm sees: the trunk (5 focuses with its own charter or roll), branch A with its own dispensary or counting-house, branch B with its own standing trees or salt pits, branch C with its own birth-rolls or page of the ring, branch D with its own inquest, branch E with its own last link, and the whole of the rest. Hidden variants sit beside their twins in the same columns and rows, so a realm sees no gap.

### The mechanic: Cover, Roots and Names

Four country variables, all set by the root `The Quiet House`, all moved only through the declared effects below so that the caps and the exposure check cannot be skipped.

| Variable | Meaning | Start | Cap | Moved by |
| --- | --- | --- | --- | --- |
| `zin_shared_taxum_cover` | how well the house passes as a house of scholars, 0 to 100 | Talsel 65, Noquis 55 | 100; floor 20 while the flag `zin_shared_taxum_honoured` stands | focuses and events (table below), decisions; falls at every root, every name copied in the open and every close look from the patron |
| `zin_shared_taxum_roots` | the Black Roots the house has set, which sustain Raised Levies | Talsel 0, Noquis 1 (the isle itself sustains the craft) | `zin_shared_taxum_roots_cap`: Talsel 2, Noquis 3, raised to 5 at most | *The First Anchor*, the ground focuses, *The Standing Trees* and *The Salt Pits*, *The Roots Run Deep*, the decisions; lost to the inquest and to cuts |
| `zin_shared_taxum_names` | the entries of the Book | 10 | `zin_shared_taxum_names_cap`: 30, raised to 60 at most | the Book branch, the physicians, the fever, the library; spent on levies and lost to the inquest |
| `zin_shared_taxum_hosts` | Raised Levies standing now; never more than Roots | 0 | Roots | the levy decisions (written by the decisions lane); the effect `zin_shared_taxum_add_roots` clamps it to Roots |

Cover is how the house lives, Roots are what it risks, and Names are what it spends. Roots and Names feed the Raised Levies (a levy is raised on a free root and costs names and, until the house has taken a side, a little Cover). Cover is what the roots cost: every root, every open copying of names and every close look lowers it. When Cover falls below 5 with the mask still on, `zin_shared_taxum_check_exposure` sets the flag `zin_shared_taxum_exposure_forced` and fires event 1 (a ledger in the cellar), so the house is unmasked whether it chose to be or not, and every Cover gain and loss in the tree runs through `zin_shared_taxum_add_cover` which makes that check. The Honoured Chair makes exposure by collapse impossible (the floor of 20), which is why it is a capstone of the long way round.

The two realms differ in how the mechanic starts and in what the crisis is. Talsel hides from the men of Aenor: the Oath outlaws what it keeps, the Houses of the First Light hold the hospitals and the birth-rolls it needs, and its roots are the stone-trees of the Stone Forest. Noquis hides from its own patron: the Dominion has nothing against necromancy, it has everything against necromancers who are not in its ring of names, so Noquis starts with a root (the isle is sustained by the Ember Lands), a lower Cover and a book that Nafeher would take for itself.

Visibility: every focus that moves a value ends in a tooltip that says how it moves. The category header the decisions lane builds (`zin_shared_taxum_house`) must show Cover (out of 100), Roots (of the cap), Names (of the cap) and Raised Levies, with the thresholds that matter: Cover below 25 loses the Respected House, below 5 means exposure.

### Tuning values

The focus compiler has no constants block, so the numbers sit inline in the data file and in the scripted effects; this table is their single index. All authored values are multiples of 5 except the counts of roots (integers).

| Value | Number | Where |
| --- | --- | --- |
| Cover start, cap, floor, exposure | 65 or 55; 100; 20; below 5 | root; `add_cover`; `check_exposure` |
| Cover to hold the Respected House | 25 | spirit `respected_house` cancel |
| Cover for the Honoured Chair | above 59 | `the_honoured_chair` |
| Roots start, cap, maximum | 0 or 1; 2 or 3; 5 | root; `raise_roots_cap` |
| Roots for the chain | above 1 (the claim line), above 2, above 3, above 4 | `the_chain_of_roots`, the links |
| Names start, cap, maximum | 10; 30; 60 | root; `raise_names_cap` |
| Names for a tether, a full register | above 9; above 34 | `a_tether_of_name_and_bone`, `the_full_register` |
| Inquest spirit | 365 days at most; closed by every answer | `unmask` |
| Purge | Roots 0, Names 0, Cover 70; the warrant sets Cover 85 | `the_books_handed_over` |
| Flight | Cover 10 (25 with the bag packed) | `the_scattered_chairs` |

## Spirits and their lifecycle

17 spirits. At most three are held at once on any route, by slot: the **rule** slot (trunk spirit, swapped for the book's version), the **face** slot (the Quiet School's spirit, which the unmasking removes and the answers may refill) and the **hidden** slot (the roots spirit, swapped for the deep roots). The inquest and the answers take the face slot.

| Slot | Spirit | Added by | Ends |
| --- | --- | --- | --- |
| rule | `one_master` A Single Hand on the Key | *One Master in the House* | swapped for `keepers_book` by *The Fair Copy* |
| rule | `readers_table` The Readers' Table | *The Readers' Table* | swapped for `readers_book` by *The Fair Copy* |
| rule | `keepers_book`, `readers_book` | *The Fair Copy* | stays |
| face | `respected_house` The Respected House | *A Good Name in the Markets* (only before the mask is off) | cancelled when Cover falls below 25 or when the house is unmasked; swapped for `honoured_chair` by *The Honoured Chair* |
| face | `honoured_chair` The Honoured Chair | *The Honoured Chair* | cancelled at the unmasking (the honour is withdrawn); the Cover floor stays |
| hidden | `grave_ground` Roots in the Burial Fields | *Roots in the Burial Fields* | swapped for `deep_roots`; removed by *A House Without a Cellar* |
| hidden | `soured_ground` Soured Ground | *Roots in the Living Ground* | swapped for `deep_roots`; removed by *A House Without a Cellar* |
| hidden | `deep_roots` The Roots Run Deep | *The Roots Run Deep* | removed by *A House Without a Cellar* |
| face (timed) | `under_inquest` Under Inquest | the unmasking (365 days) | closed by whichever answer is chosen |
| face | `warranted_school`, `hollow_floor`, `hidden_hand`, `scattered_chairs`, `open_defiance` | one of the four answers (the warrant and the second cellar are the two sides of the purge) | replaced by the ending spirit |
| face | `a_plain_school` A Plain School | *A House Without a Cellar* | stays |
| face | `cellar_country` A Country of the Quiet Dead | *A Cellar Without a House* | stays |

The Quiet School's late focuses add the face spirit only while the mask holds; after the unmasking they give a little Cover instead, so the face slot is never filled twice. The endings clear all five answer spirits first.

The unmasking removes `respected_house` and `honoured_chair` itself, in the same effect that adds `under_inquest`, so the house never holds the Quiet School's spirit and the inquest together; the `cancel` triggers on both spirits stay as a second guard. The inquest is closed (`close_inquest`) before any answer spirit is added, so the face slot holds one spirit at every moment: the Quiet School's, the inquest, an answer or an ending.

## Route plans

**T. The trunk.** *The Quiet House* sets the three counts and 50 authority. The first choice is the rule of the house: *One Master in the House* (`one_master`, one more root, 25 authority; the master's book later gives authority) or *The Readers' Table* (`readers_table`, ten more names, Cover +10, research). Then the patron's paper: *The Provost's Charter* (Talsel, the crown at Parim, opinion of Aenor) or *The Keeper's Roll* (Noquis, the Dominion's clerks, opinion of Puvulan); both set `zin_shared_taxum_charter_paid` and give 5 Cover.

**A. Quiet School.** *The Lecture Hall* (a workshop, Cover +10, opens the family Keep Up Appearances). The fork: *The House of Physic* (opens Send a Quiet Physician) or *The School of Letters* (a scholarship research bonus, Cover +10). Physic goes on to *A Physician for Every Court* (the second physician flag, opinion of Aenor, Herez and Nezer, 5 names), letters to *The Great Library* (a wards research bonus, 10 names). Then the realm's own: *The Dispensary at the Lake* (Talsel: a road and the fever event) or *The Counting-House of Unlo* (Noquis: 75 authority, the patron's thanks, the fever event). *A Good Name in the Markets* adds `respected_house`. *The Honoured Chair* (105 days, needs Cover above 59) swaps it for `honoured_chair` and sets the Cover floor: the capstone that makes the long way round safe.

**B. Black Roots.** *The First Anchor* (one root, Cover -10, opens Seek the Black Roots). The fork is where the roots go: *Roots in the Burial Fields* (a root, Cover -15, 5 names, `grave_ground`: visible and cheap) or *Roots in the Living Ground* (a root, Cover -5, `soured_ground`: quiet and bad for the land). Then the realm's own: *The Standing Trees* (Talsel: the cap +1, a root) or *The Salt Pits of Unlo* (Noquis: the cap +1, a root, a workshop, and levies hold on the isle itself without a free root). *Levies That Stand* opens the Raised Levies (1,000 levies, 200 grave arms). Then three roads: *A Tether of Name and Bone* (levies may march further, costs 5 names, fires event 5), *A Line Between Two Roots* (an infrastructure level, sets `zin_shared_taxum_chain_laid`) and *A Cellar Armoury* (an armoury and 200 arms; a raised levy is armed from stock). *The Roots Run Deep* (105 days, needs the tether and the line and three roots) swaps the ground spirit for `deep_roots`, raises the cap and makes a cut root cost one root and not the chain.

**C. Book of Names.** *A Book with No Title* (10 names, opens Read, Copy and Strike a Name). The fork is where the names come from: *Hearth-Names* (15 names, Cover -5, copying in the living country doubles) or *Grave-Names* (10 names, no Cover cost, a levy raised on a grave-name costs 5 fewer names). Then the realm's own: *The Birth-Rolls of the Houses* (Talsel: 15 names, 5 more with the charter paid) or *A Page of the Ring* (Noquis: 15 names, `ring_copy`). *Three Names for Every Soul* (cap +20, fires event 4). Then *The Book in Cipher* (a seized book costs fewer names, Cover +5) and *The Fair Copy* (swaps the rule spirit for the book's version), and the side payoff *A Name for Every Levy* (needs the levies open: a levy costs 5 fewer names). *The Full Register* (105 days, needs 35 names) lets a levy be raised without a free root at double the names, and such a levy fades fastest: the capstone.

**D. Unmasking.** Two preparations that are not required: *A Bag by the Door* (a flight prepared) and *A Friend at Court* (a bargain prepared), mutually exclusive. *The Cellar Door* opens when Cover is below 45, a reader was seen, the house holds three roots or the great war has begun (a bypass when the ledger event has already fired). The crisis is the realm's own: *The Houses at the Gate* (Talsel; event 2, an almoner, a magistrate of the Oath and a basket of bread) or *The Orders at the Shore* (Noquis; event 3, a necromantic officer who counts the boats); each unmasks the house, withdraws the face spirits and puts it under inquest. Then four answers, exclusive and side by side:

1. *The Books Handed Over* (the purge by the overlord): Roots and Names fall to nothing, Cover is set to 70, the decisions of the craft close (`zin_shared_taxum_craft_closed`). Then *A Warrant for the School* (the safe end: `warranted_school`, Cover 85 and the floor, the craft closed for good, 75 authority) or *The Second Cellar* (a root and 5 names kept, Cover -20, `hollow_floor`, the craft reopens, the chain opens by stealth).
2. *A Quiet Service* (the bargain): Cover +20, `hidden_hand`, authority, the patron's thanks and 25 authority for the patron; with the friend at court Cover +10 and 50 more authority. Then *A Charter for the Roots* (the patron guarantees the house, the cap +1, the chain opens by charter).
3. *The Scattered Chairs* (flight): Cover falls to 10 (25 with the bag packed), one root is left behind, `scattered_chairs` gives intelligence, the patron's opinion falls. Then *Chairs Beyond the Border* (10 names, the cap +1, the chain opens by flight).
4. *The School Turns* (against the patron): `open_defiance`, 1,000 levies, 400 grave arms, 25 army experience, the vassalage ends and the house takes a war goal on its patron (a war goal to topple the court). Then *A Border Drawn in Chalk* (the cap +1, a bunker, 100 authority, the chain opens by war).

**E. The chain (the growth route, X).** *The Chain of Roots* needs the chain open (the second step of any answer but the warrant), the line laid between two roots and two roots. *The First Link* (three roots) claims Sorrolo (Talsel) or Halia (Noquis); *The Second Link* (four roots) claims Olodor or Olen; the last link, *The Old Scar* (Talsel: the Cursed Lands) or *The Empty Hills* (Noquis: Nezer, Elzon's old home), needs five roots and claims one more. A free house (one that has turned) also takes a war goal to take a claimed state on the first neighbour; a vassal never does. The cap is the roots cap: three links at most, and each link needs a root the house may have to set at a cost in Cover.

**F. The endings.** *A House Without a Cellar* (the readers fill the cellar, plant an orchard and open the books: Roots, Names and levies end for good, Cover 100 and the floor, `a_plain_school`, the decisions of the craft close) or *A Cellar Without a House* (`cellar_country`: Cover no longer matters and the house can no longer be exposed, every root holds two levies, 20 names and a root, and the neighbours will not forget it; not open to a house that took the warrant). Either follows any answer.

## Events

All events are fired by effects. The first option is the default after 30 days. Pictures are from the event catalogue (standard or both crops, none gated).

| Id | Key | Fired by | Picture | Options (consequences) |
| --- | --- | --- | --- | --- |
| 1 | `ledger_found` A Ledger in the Cellar | *The Cellar Door*, or at once when Cover falls below 5 | `hermitage` | Say it is an exercise in copying (Cover -15); pay the boy's family (50 authority, Cover -5, `finder_paid`); empty the cellar tonight (Names -10, Cover -10, `cellar_emptied`, which later softens the inquest) |
| 2 | `houses_at_the_gate` The Houses Come to the Forest (Talsel) | *The Houses at the Gate* | `houses` | Show the library and then the cellar (Cover +10 if the cellar was emptied, else -10; names lost unless the book is in cipher); give every key (Cover -20, one root lost); close the gates of the forest (Cover -30, will to war +5%, the patron's opinion falls) |
| 3 | `orders_at_the_shore` The Orders Count the Boats (Noquis) | *The Orders at the Shore* | `ember_lands_storm` | Show the isle's page and the tax roll (Cover -10, 15 names, 5 with the cipher); bring out the house's own book (20 names, Cover +15, Puvulan's thanks); say the book is on the mainland (Cover -25, one root lost) |
| 4 | `a_name_that_answered` A Name That Answered | *Three Names for Every Soul* | `grave_muster` | Lay him down quietly (5 names, Cover -5); keep him (a Raised Levy at a free root, else Cover -20; Cover -10, 5 names); take him home to the widow (25 authority, Cover +10, 10 names) |
| 5 | `the_root_that_took` A Root That Took Too Well | *A Tether of Name and Bone* | `generic_wilds` | Wait (Cover -5); move the sheep and the farmer (50 authority, Cover -5, a root); burn the field (a root lost, Cover +5) |
| 6 | `a_fever_comes` A Fever Comes to [ROOT.GetName] | the dispensary or the counting-house | `generic_peace` | Send ordinary healers (Cover +10, 25 authority); send everything the house knows (Cover +20, `reader_seen`, 10 names: the Cellar Door opens sooner); keep the gates shut (Cover -10, calm -5%) |

## Decision families (for the decisions lane)

The compiler writes no decisions. Each family below is opened by a country flag the tree sets and sharpened by a later flag or variable; the decisions lane builds them from this section. Costs are in authority (PP) and in the tree's own counts. Every decision moves Cover, Roots and Names only through the effects `zin_shared_taxum_add_cover`, `..._add_roots` and `..._add_names` (set `zin_arg_value`, then call), so the caps and the exposure check hold. One decision category, `zin_shared_taxum_house`, holds all five families and its header shows Cover, Roots, Names and Raised Levies.

| Family | Opening flag (set by) | Sharpened by | Decisions (cost; cooldown; effect; AI use) |
| --- | --- | --- | --- |
| Keep Up Appearances | `zin_shared_taxum_cover_open` (*The Lecture Hall*) | `zin_shared_taxum_pupils`, `zin_shared_taxum_library`, `zin_shared_taxum_honoured` | *Give a Public Lecture* (25 authority; 60 days; Cover +5, +10 with the pupils flag; the AI uses it when Cover is below 70). *Bury the Poor at the House's Charge* (50 authority; 120 days; Cover +10 and 5 names, 10 with the grave-names flag; the AI uses it when Cover is below 50). *Hold the Term Feast* (75 authority; 180 days; needs Cover above 59 or the honoured flag; Cover +15 and the patron's opinion; the AI uses it when Cover is below 60 and the house is not at war) |
| Send a Quiet Physician | `zin_shared_taxum_physician_open` (*The House of Physic*) | `zin_shared_taxum_physician_court` (*A Physician for Every Court*) | *Send a Quiet Physician* to a country within reach (25 authority; 90 days; the target's opinion rises by `physician_thanks`; the house gains 25 authority, 5 names with the court flag, Cover +5 if the target is the patron and -5 otherwise; the AI sends to the patron and to Herez or Nezer when Cover is above 40). Host side (the lead's lane for Aenor, Herez and Nezer): *Hire a Quiet Physician* is open to a host while the realm holds the flag; it costs the host 50 authority, gives the host a timed spirit and calls `add_names` +5 and `add_cover` -5 in the realm's scope |
| Seek the Black Roots | `zin_shared_taxum_roots_open` (*The First Anchor*) | `roots_graves`, `roots_living`, `roots_standing`, `home_sustained`, `roots_deep`, `levies_tethered`, `chain_laid` | *Set a Root* (50 authority and 10 names, 5 with the burial-field flag; 90 days; needs Roots below the cap, Cover above 20, the craft not closed; Roots +1, Cover -10, -5 with the living-ground flag; the AI sets one when Cover is 50 or more and Roots are below the cap, and sooner once the chain is open). *Cut a Failing Root* (free; 30 days; Roots -1, Cover +5, 5 names back; the AI uses it when Cover is below 25). *Mend a Cut Root* (25 authority and 5 names; 60 days; after a root was cut by an inquest; Roots +1) |
| Raised Levies | `zin_shared_taxum_levies_open` (*Levies That Stand*) | `levies_tethered`, `levies_named`, `armoury`, `book_full`, `home_sustained`, `craft_open`, `roots_deep` | *Raise a Levy* (names: 15, 5 fewer with the grave-names flag, 5 fewer with the named-levy flag, never below 5; 180 days; needs the trigger `zin_shared_taxum_may_raise_levy`: Roots above hosts and 5 or more names, the craft not closed; a Raised Levy host stands at a root, hosts +1, armed from stock when the armoury flag is set; with the full register it may be raised without a free root at double the names; the AI raises one when at war or when a neighbour masses on the border, never above Roots). *Lay a Levy Down* (free; 7 days; hosts -1, 5 names back up to the cap). *March the Levy* (tethered levies may leave a root for 30 days). The units lane makes the Raised Levy template and its fading: a levy away from a root loses strength and organisation each week after 3 days (7 with the tether, 14 with the roots deep, never on the isle for Noquis, never at all after the open craft) |
| The Book of Names | `zin_shared_taxum_names_open` (*A Book with No Title*) | `names_living`, `names_dead`, `ring_copy`, `book_ciphered`, `book_full` | *Read a Name* (5 names; 30 days; 10 army experience: the readers study the dead man's wars; the AI reads when names are above half the cap). *Copy a Name* (free; 30 days; Names +5, +10 with the hearth-names flag; Cover -5; the AI copies when Names are 10 below the cap and Cover is 50 or more). *Strike a Name from the Book* (free; 60 days; Names -10, Cover +10, the way the house hides; the AI strikes when Cover is below 30). The host side, *Burn the Readers' Books*, is not this tree's; it may call `add_names` -20 and `add_cover` -15 in the realm's scope while the realm holds the flag `names_open` |

The craft decisions (roots, levies, names) close while `zin_shared_taxum_craft_closed` stands (the purge, the warrant, the plain school) and open again with *The Second Cellar*. The family flags above are all set by `the_*` focuses of the tree; none is read by the tree's own conditions except where the table says so.

## AI behaviour

Both realms are behaviour V then X: a vassal that answers its patron only in its own region until a story flag moves it, then a realm that grows along the chain of its roots to a cap.

- **V, masked (before the unmasking).** The weights favour hiding: the root 100, the rule of the house 50 (Noquis prefers the master, Talsel the table, +20), the patron's paper 60, *The Lecture Hall* 55 (+15 when Cover is below 50), then physic or letters 35 (Talsel leans to physic, Noquis to letters, +15). The roots and the book come in at 30 to 40; the burial-field root is halved while Cover is below 45, the living-ground root gains 20 below 60, the burial-field root gains 20 above 59. The honoured chair gains 25 above Cover 69 and 20 after 1752. The levy focus gains 20 at war. Two ai strategies keep each realm befriending its patron while the school has not turned.
- **The crisis.** *The Cellar Door* has weight 0 unless a reason exists: +60 after the forced exposure, +35 when the great war has begun, +25 when Cover is below 30, +15 after a reader was seen, +20 with more than two roots after 1754. Its crisis focuses are 90, since the inquest cannot be refused.
- **The four answers.** The purge has base 25 (+30 after the forced exposure, +20 when the finder was paid); the bargain 25 (+35 with the charter paid, +25 with the physician court, +20 when honoured, +15 for Noquis, halved after a forced exposure); flight 15 (+25 with more than two roots, +20 with more than 29 names); the school turns 5 (+30 in the great war, +20 with more than three roots, +15 when Cover is below 20). The second steps of the bargain, the flight and the defiance have 40; the warrant 30 and the second cellar 15. The ending weights: the plain school 10 (+40 under the warrant, +15 after the purge), the cellar country 20 (+25 after the school turned, +15 after the flight).
- **X.** The chain and the first link are weighted 45, the second link 40 and the last link 35, and all are unavailable until the chain is open and the roots stand. After the unmasking the AI also builds the roots: the levy focus gains 15 once unmasked and the line gains 25 once the chain is open. Two ai strategies make each realm antagonise its patron once the school has turned.
- **Premise checks.** Every country gate uses `exists`; the claim targets are roster additions (Sorrolo, Olodor, Halia, Olen, Nezer, the Cursed Lands) and the effects do nothing if a target is absent. A free house is the only one that takes a war goal on a claimed neighbour.

## Reward variety

| Kind | Where |
| --- | --- |
| Spirits (17), one of them timed | the rule, the face and the hidden slot; the inquest and the answers; the endings |
| Buildings in named places | a workshop at the capital (*The Lecture Hall*, *The Salt Pits of Unlo*), roads (*The Dispensary at the Lake*, *A Line Between Two Roots*), an armoury (*A Cellar Armoury*), a bunker (*A Border Drawn in Chalk*) |
| Research bonuses | scholarship (*The School of Letters*), wards (*The Great Library*) |
| Equipment and levies | grave arms 200 (*Levies That Stand*) and 400 (*The School Turns*), spears 200 (*A Cellar Armoury*), levies 1,000 twice |
| Claims and war goals | three claims per realm along the chain; a war goal to take a claimed state (free houses only); a war goal against the patron (*The School Turns*) |
| Opinion modifiers | 7: the charter kept, the physician's thanks, the books given up, a quiet service, the school fled, the charter torn, the gates closed |
| Variable moves | Cover, Roots, Names and their caps, in nearly every focus |
| Flags that open decisions | five families, 19 sharpening flags |
| Subject and independence | a guarantee from the patron (*A Charter for the Roots*), the end of the vassalage (*The School Turns*) |
| Events with real options | 6 events, 3 options each, different consequences |

## Exploit review

- **Cover farming.** The Cover decisions have cooldowns of 60 to 180 days and cost authority; the focuses give it once. Cover cannot exceed 100, and the floor of 20 exists only after the honoured chair, the warrant or the plain school.
- **Root and name dumps.** Roots stop at the cap (2 or 3, at most 5) and levies at the roots; names stop at the cap (30, at most 60). A levy costs names, so the book cannot be left to grow and spent twice.
- **The purge as a reset.** The purge closes the decisions of the craft until the house takes the warrant (for good) or the second cellar (at -20 Cover and one root); it cannot be used to clear the inquest and keep building.
- **Route switching.** The four answers are mutually exclusive and the endings are mutually exclusive; the second steps of one answer cannot be taken after another. The face slot is refilled only when the mask is on, and the endings clear every answer spirit before adding one, so the three-spirit limit holds.
- **Cheap claims and cores.** No core is given; claims need a chain, the chain needs the line, an open answer and three, four and five roots; war goals on claims exist only for a house that is not a vassal.
- **Free equipment.** 200, 200, 400 once each; levies 1,000 in *Levies That Stand* and again in *The School Turns*, once each.
- **Bypass abuse.** *The Cellar Door* bypasses only when the ledger event has already fired, so the crisis cannot be skipped while the mask stands.
- **Unmasked by decisions.** A decision that writes Cover directly would skip the exposure check; the decisions lane must use `zin_shared_taxum_add_cover`.

## Focuses

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Icon | Gate | Reward | AI base |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | ---: |
| `the_quiet_house` | The Quiet House | none | none | 9,0 | 35 | `hermitage_hills` | none | if country Talsel: cover = 65; roots = 0; roots_cap = 2 else cover = 55; roots = 1; roots_cap = 3; names = 10; names_cap = 30; hosts = 0; flag house_open; PP +50 | 100 |
| `one_master_in_the_house` | One Master in the House | the_quiet_house | the_readers_table | 8,1 | 35 | `ring_doors` | none | spirit one_master; flag one_master; roots cap +1; PP +25 | 50 |
| `the_readers_table` | The Readers' Table | the_quiet_house | one_master_in_the_house | 10,1 | 35 | `council_table` | none | spirit readers_table; flag readers_council; names cap +10; Cover +10 | 50 |
| `the_provosts_charter` | The Provost's Charter | one_master_in_the_house / the_readers_table | none | 8,2 | 35 | `charter_old` | only country Talsel | flag charter_paid; if exists Aenor: opinion Aenor charter_kept; Cover +5; PP +25 | 60 |
| `the_keepers_roll` | The Keeper's Roll | one_master_in_the_house / the_readers_table | none | 10,2 | 35 | `ledger_coins` | only country Noquis | flag charter_paid; if exists Puvulan: opinion Puvulan charter_kept; Cover +5; PP +25 | 60 |
| `the_lecture_hall` | The Lecture Hall | the_provosts_charter / the_keepers_roll | none | 1,3 | 70 | `university_hall` | none | build industrial_complex @capital; Cover +10; flag cover_open | 55 |
| `the_house_of_physic` | The House of Physic | the_lecture_hall | the_school_of_letters | 0,4 | 35 | `healer_herbs` | none | flag physician_open; PP +25 | 35 |
| `the_school_of_letters` | The School of Letters | the_lecture_hall | the_house_of_physic | 2,4 | 35 | `book_lore` | none | research zin_cat_scholarship 1; flag pupils; Cover +10 | 35 |
| `a_physician_for_every_court` | A Physician for Every Court | the_house_of_physic | none | 0,5 | 70 | `envoy` | none | flag physician_court; if exists Aenor: opinion Aenor physician_thanks; if exists Herez: opinion Herez physician_thanks; if exists Nezer: opinion Nezer physician_thanks; Names +5; PP +50 | 40 |
| `the_great_library` | The Great Library | the_school_of_letters | none | 2,5 | 70 | `scroll_sealed` | none | research zin_cat_wards 1; flag library; Names +10; Cover +5 | 40 |
| `the_dispensary_at_the_lake` | The Dispensary at the Lake | a_physician_for_every_court / the_great_library | none | 0,6 | 70 | `lake_town` | only country Talsel | build infrastructure @capital; if exists Aenor: opinion Aenor physician_thanks; event a_fever_comes | 45 |
| `the_counting_house_of_unlo` | The Counting-House of Unlo | a_physician_for_every_court / the_great_library | none | 2,6 | 70 | `coin_chest` | only country Noquis | PP +75; if exists Puvulan: opinion Puvulan charter_kept; event a_fever_comes | 45 |
| `a_good_name_in_the_markets` | A Good Name in the Markets | the_dispensary_at_the_lake / the_counting_house_of_unlo | none | 1,7 | 35 | `market_stalls` | none | if no flag unmasked: spirit respected_house else Cover +10; Cover +10 | 40 |
| `the_honoured_chair` | The Honoured Chair | a_good_name_in_the_markets | none | 1,8 | 105 | `seal_royal` | cover > 59 | flag honoured; if no flag unmasked: if spirit respected_house: swap respected_house to honoured_chair else spirit honoured_chair; if subject: opinion OVERLORD charter_kept; PP +100; Cover +10 | 30 |
| `the_first_anchor` | The First Anchor | the_provosts_charter / the_keepers_roll | none | 18,3 | 70 | `rune_stone` | none | flag roots_open; Roots +1; Cover -10 | 35 |
| `roots_in_the_burial_fields` | Roots in the Burial Fields | the_first_anchor | roots_in_the_living_ground | 17,5 | 35 | `grave_field` | none | Roots +1; Cover -15; Names +5; spirit grave_ground; flag roots_graves | 30 |
| `roots_in_the_living_ground` | Roots in the Living Ground | the_first_anchor | roots_in_the_burial_fields | 19,5 | 35 | `farm_sowing` | none | Roots +1; Cover -5; spirit soured_ground; flag roots_living | 30 |
| `the_standing_trees` | The Standing Trees | roots_in_the_burial_fields / roots_in_the_living_ground | none | 17,6 | 70 | `forest_ancient` | only country Talsel | roots cap +1; Roots +1; Cover -5; flag roots_standing | 40 |
| `the_salt_pits_of_unlo` | The Salt Pits of Unlo | roots_in_the_burial_fields / roots_in_the_living_ground | none | 19,6 | 70 | `quarry_stone` | only country Noquis | build industrial_complex @capital; roots cap +1; Roots +1; Cover +5; flag home_sustained | 40 |
| `levies_that_stand` | Levies That Stand | the_standing_trees / the_salt_pits_of_unlo | none | 17,7 | 70 | `grave_host` | none | flag levies_open; levies 1000; zin_grave_arms_equipment 200 | 35 |
| `a_tether_of_name_and_bone` | A Tether of Name and Bone | levies_that_stand | none | 17,8 | 70 | `bracelet_seal` | names > 9 | flag levies_tethered; Names -5; event the_root_that_took | 30 |
| `a_line_between_two_roots` | A Line Between Two Roots | levies_that_stand | none | 15,8 | 70 | `lantern_chain` | roots > 1 | build infrastructure @capital; flag chain_laid | 30 |
| `a_cellar_armoury` | A Cellar Armoury | levies_that_stand | none | 19,8 | 70 | `forge_anvil` | none | build arms_factory @capital; zin_arms_equipment 200; Cover -5; flag armoury | 30 |
| `the_roots_run_deep` | The Roots Run Deep | a_tether_of_name_and_bone ; a_line_between_two_roots | none | 16,9 | 105 | `dead_crown` | roots > 2 | flag roots_deep; if spirit grave_ground: swap grave_ground to deep_roots else if spirit soured_ground: swap soured_ground to deep_roots else spirit deep_roots; roots cap +1; Roots +1 | 25 |
| `a_book_with_no_title` | A Book with No Title | the_provosts_charter / the_keepers_roll | none | 5,3 | 35 | `book_lore` | none | flag names_open; Names +10 | 40 |
| `the_hearth_names` | Hearth-Names | a_book_with_no_title | the_grave_names | 4,4 | 35 | `birth_rolls` | none | Names +15; Cover -5; flag names_living | 30 |
| `the_grave_names` | Grave-Names | a_book_with_no_title | the_hearth_names | 6,4 | 35 | `bones_risen` | none | Names +10; flag names_dead | 30 |
| `the_birth_rolls_of_the_houses` | The Birth-Rolls of the Houses | the_hearth_names / the_grave_names | none | 4,5 | 70 | `house_first_light` | only country Talsel | Names +15; Cover -5; if flag charter_paid: Names +5 | 40 |
| `a_page_of_the_ring` | A Page of the Ring | the_hearth_names / the_grave_names | none | 6,5 | 70 | `order_lesser` | only country Noquis | Names +15; Cover -5; flag ring_copy | 40 |
| `three_names_for_every_soul` | Three Names for Every Soul | the_birth_rolls_of_the_houses / a_page_of_the_ring | none | 5,7 | 70 | `seal_wax` | none | names cap +20; event a_name_that_answered | 30 |
| `the_book_in_cipher` | The Book in Cipher | three_names_for_every_soul | none | 6,8 | 35 | `glyph_fading` | none | flag book_ciphered; Cover +5 | 30 |
| `the_fair_copy` | The Fair Copy | three_names_for_every_soul | none | 4,8 | 70 | `reliquary` | none | if flag one_master: swap one_master to keepers_book; if flag readers_council: swap readers_table to readers_book | 30 |
| `a_name_for_every_levy` | A Name for Every Levy | the_fair_copy | none | 4,9 | 35 | `levy_muster` | flag levies_open | flag levies_named | 30 |
| `the_full_register` | The Full Register | the_book_in_cipher ; the_fair_copy | none | 6,9 | 105 | `book_lore` | names > 34 | flag book_full; Names +20; Cover -10 | 25 |
| `the_cellar_door` | The Cellar Door | the_provosts_charter / the_keepers_roll | none | 11,3 | 35 | `mask_veiled` | (flag exposure_forced or flag reader_seen or cover < 45 or roots > 2 or global war_of_last_crowns); bypass flag ledger_found | if no flag ledger_found: event ledger_found | 0 |
| `a_bag_by_the_door` | A Bag by the Door | the_provosts_charter / the_keepers_roll | a_friend_at_court | 7,3 | 35 | `caravan` | none | flag bag_by_the_door; Names +5 | 20 |
| `a_friend_at_court` | A Friend at Court | the_provosts_charter / the_keepers_roll | a_bag_by_the_door | 9,3 | 35 | `handshake_oath` | none | flag friend_at_court; if subject: opinion OVERLORD charter_kept; PP +25 | 20 |
| `the_houses_at_the_gate` | The Houses at the Gate | the_cellar_door | none | 10,4 | 35 | `house_first_light` | only country Talsel | unmask (flag unmasked, timed under_inquest); event houses_at_the_gate | 90 |
| `the_orders_at_the_shore` | The Orders at the Shore | the_cellar_door | none | 12,4 | 35 | `order_lesser` | only country Noquis | unmask (flag unmasked, timed under_inquest); event orders_at_the_shore | 90 |
| `the_books_handed_over` | The Books Handed Over | the_houses_at_the_gate / the_orders_at_the_shore | a_quiet_service, the_scattered_chairs, the_school_turns | 8,5 | 35 | `seal_wax` | none | close inquest; Roots -5; Names -60; cover = 70; flag purged; flag craft_closed; if subject: opinion OVERLORD books_given_up | 25 |
| `a_warrant_for_the_school` | A Warrant for the School | the_books_handed_over | the_second_cellar | 7,6 | 70 | `charter_free` | none | spirit warranted_school; flag warranted; flag honoured; cover = 85; if subject: opinion OVERLORD charter_kept; PP +75 | 30 |
| `the_second_cellar` | The Second Cellar | the_books_handed_over | a_warrant_for_the_school | 9,6 | 70 | `ice_cavern` | none | Roots +1; Names +5; Cover -20; spirit hollow_floor; flag second_cellar; clear craft_closed; flag chain_open; flag chain_by_stealth | 15 |
| `a_quiet_service` | A Quiet Service | the_houses_at_the_gate / the_orders_at_the_shore | the_books_handed_over, the_scattered_chairs, the_school_turns | 11,5 | 70 | `eye_watchful` | none | close inquest; clear outcome spirits; spirit hidden_hand; flag bargained; Cover +20; if flag friend_at_court: Cover +10; PP +50; if subject: opinion OVERLORD quiet_service; OVERLORD: PP +25; PP +50 | 25 |
| `a_charter_for_the_roots` | A Charter for the Roots | a_quiet_service | none | 11,6 | 70 | `scroll_treaty` | none | flag chain_open; flag chain_by_charter; roots cap +1; if subject: OVERLORD: guarantee ROOT | 40 |
| `the_scattered_chairs` | The Scattered Chairs | the_houses_at_the_gate / the_orders_at_the_shore | the_books_handed_over, a_quiet_service, the_school_turns | 13,5 | 70 | `footprints_snow` | none | close inquest; clear outcome spirits; spirit scattered_chairs; flag fled; if flag bag_by_the_door: cover = 25 else cover = 10; Roots -1; if subject: opinion OVERLORD school_fled | 15 |
| `chairs_beyond_the_border` | Chairs Beyond the Border | the_scattered_chairs | none | 13,6 | 70 | `traders_road` | none | flag chain_open; flag chain_by_flight; roots cap +1; Names +10 | 40 |
| `the_school_turns` | The School Turns | the_houses_at_the_gate / the_orders_at_the_shore | the_books_handed_over, a_quiet_service, the_scattered_chairs | 15,5 | 70 | `chain_broken` | none | close inquest; clear outcome spirits; spirit open_defiance; flag turned; levies 1000; zin_grave_arms_equipment 400; army xp 25; if subject: end puppet of the overlord; if country Talsel: if exists Aenor: war goal topple_government on Aenor; opinion Aenor school_turned; if country Noquis: if exists Puvulan: war goal topple_government on Puvulan; opinion Puvulan school_turned | 5 |
| `a_border_drawn_in_chalk` | A Border Drawn in Chalk | the_school_turns | none | 15,6 | 70 | `banner_laid_down` | none | flag chain_open; flag chain_by_war; roots cap +1; build bunker @capital; PP +100 | 40 |
| `the_chain_of_roots` | The Chain of Roots | the_second_cellar / a_charter_for_the_roots / chairs_beyond_the_border / a_border_drawn_in_chalk ; a_line_between_two_roots | none | 13,9 | 70 | `map_unrolled` | flag chain_open; flag chain_laid; roots > 1 | flag chain_walked; PP +50 | 45 |
| `the_first_link` | The First Link | the_chain_of_roots | none | 13,10 | 70 | `lantern_chain` | roots > 2 | if country Talsel: if exists Sorrolo: claims on Sorrolo; if country Noquis: if exists Halia: claims on Halia | 45 |
| `the_second_link` | The Second Link | the_first_link | none | 13,11 | 70 | `compass_rose` | roots > 3 | if country Talsel: if exists Olodor: claims on Olodor; if country Noquis: if exists Olen: claims on Olen | 40 |
| `the_old_scar` | The Old Scar | the_second_link | none | 12,12 | 105 | `ashen_waste` | only country Talsel; roots > 4 | if exists Cursed Lands: claims on Cursed Lands; flag chain_complete; if free: if country Talsel: if exists Sorrolo: war goal take_claimed_state on Sorrolo; if country Noquis: if exists Halia: war goal take_claimed_state on Halia | 35 |
| `the_empty_hills` | The Empty Hills | the_second_link | none | 14,12 | 105 | `ember_desert` | only country Noquis; roots > 4 | if exists Nezer: claims on Nezer; flag chain_complete; if free: if country Talsel: if exists Sorrolo: war goal take_claimed_state on Sorrolo; if country Noquis: if exists Halia: war goal take_claimed_state on Halia | 35 |
| `a_house_without_a_cellar` | A House Without a Cellar | a_warrant_for_the_school / the_second_cellar / a_charter_for_the_roots / chairs_beyond_the_border / a_border_drawn_in_chalk / the_old_scar / the_empty_hills | a_cellar_without_a_house | 8,13 | 105 | `university_hall` | none | clear outcome spirits; remove grave_ground; remove soured_ground; remove deep_roots; spirit a_plain_school; flag craft_closed; flag honoured; roots_cap = 0; roots = 0; hosts = 0; names = 0; cover = 100 | 10 |
| `a_cellar_without_a_house` | A Cellar Without a House | the_second_cellar / a_charter_for_the_roots / chairs_beyond_the_border / a_border_drawn_in_chalk / the_old_scar / the_empty_hills | a_house_without_a_cellar | 10,13 | 105 | `bones_risen` | no flag warranted | clear outcome spirits; spirit cellar_country; flag craft_open; cover = 0; Names +20; Roots +1 | 20 |

Rows list reward effects in short form; a `Cover`, `Roots` or `Names` move runs through the effect of that name, with the tooltip in the data file. `OVERLORD` stands for the realm's patron (Aenor or Puvulan).

### Spirits

| Key | Name | Modifiers |
| --- | --- | --- |
| `one_master` | A Single Hand on the Key | political_power_gain 0.1, stability_factor 0.05 |
| `readers_table` | The Readers' Table | research_speed_factor 0.1, stability_factor 0.05 |
| `respected_house` | The Respected House | stability_factor 0.05, trade_opinion_factor 0.1, opinion_gain_monthly_factor 0.1; cancelled when Cover is below 25 or the house is unmasked |
| `honoured_chair` | The Honoured Chair | stability_factor 0.1, political_power_gain 0.1, trade_opinion_factor 0.1; cancelled when the house is unmasked |
| `grave_ground` | Roots in the Burial Fields | army_core_defence_factor 0.15, stability_factor -0.05 |
| `soured_ground` | Soured Ground | army_core_defence_factor 0.1, consumer_goods_factor 0.05, enemy_operative_detection_chance_factor 0.1 |
| `deep_roots` | The Roots Run Deep | army_core_defence_factor 0.2, land_reinforce_rate 0.1 |
| `keepers_book` | The Master's Book | political_power_gain 0.15, stability_factor 0.05 |
| `readers_book` | The Readers' Book | research_speed_factor 0.15, stability_factor 0.05 |
| `under_inquest` | Under Inquest | stability_factor -0.1, political_power_gain -0.1 |
| `warranted_school` | The Warranted School | stability_factor 0.1, trade_opinion_factor 0.15, political_power_gain 0.05 |
| `hollow_floor` | The Hollow Floor | enemy_operative_detection_chance_factor 0.15, army_core_defence_factor 0.1, stability_factor -0.05 |
| `hidden_hand` | The Hidden Hand | stability_factor 0.05, political_power_gain 0.1, trade_opinion_factor 0.1 |
| `scattered_chairs` | A Reader in Every Back Room | civilian_intel_factor 0.2, intel_network_gain_factor 0.15, stability_factor -0.05 |
| `open_defiance` | The Charter Torn | war_support_factor 0.15, army_core_defence_factor 0.1, stability_factor -0.05 |
| `a_plain_school` | A Plain School | stability_factor 0.15, research_speed_factor 0.15, political_power_gain 0.1 |
| `cellar_country` | A Country of the Quiet Dead | army_core_defence_factor 0.25, war_support_factor 0.1, stability_factor -0.1, recruitable_population_factor 0.1, trade_opinion_factor -0.2 |

### Opinion modifiers

`charter_kept` (+20, The Charter Kept), `physician_thanks` (+15, A Quiet Physician's Thanks), `books_given_up` (+25, The Books Given Up), `quiet_service` (+30, A Quiet Service Rendered), `school_fled` (-30, The School Fled), `school_turned` (-60, The Charter Torn), `gates_closed` (-20, The Gates Closed). The generated effect `zin_shared_taxum_opinion` is available to the decisions lane (`zin_arg_who`, `zin_arg_modifier` as the 1-based position, `zin_arg_both`).

### Scripted effects and triggers

| Id | Scope | What it does |
| --- | --- | --- |
| `zin_shared_taxum_add_cover` | realm | `zin_arg_value`: moves Cover, keeps it from 0 to 100, lifts it to 20 while the honoured flag stands, then calls `check_exposure` |
| `zin_shared_taxum_check_exposure` | realm | with Cover below 5, the mask on, no ledger found, no forced exposure and the craft not open: sets `exposure_forced` and fires event 1 |
| `zin_shared_taxum_add_roots` | realm | `zin_arg_value`: moves Roots from 0 to the cap and keeps hosts within Roots |
| `zin_shared_taxum_add_names` | realm | `zin_arg_value`: moves Names from 0 to the cap |
| `zin_shared_taxum_raise_roots_cap` | realm | cap +1, at most 5 |
| `zin_shared_taxum_raise_names_cap` | realm | `zin_arg_value`: cap up, at most 60 |
| `zin_shared_taxum_unmask` | realm | sets `unmasked`, removes `respected_house` and `honoured_chair`, and adds the timed `under_inquest` |
| `zin_shared_taxum_close_inquest` | realm | removes `under_inquest` |
| `zin_shared_taxum_clear_outcome_spirits` | realm | removes the five answer spirits |
| `zin_shared_taxum_is_masked` | trigger | no `unmasked` flag |
| `zin_shared_taxum_cover_low`, `..._cover_high` | trigger | Cover below 35; Cover above 59 |
| `zin_shared_taxum_has_free_root` | trigger | Roots above hosts |
| `zin_shared_taxum_may_raise_levy` | trigger | Roots above hosts and Names above 4 |
| `zin_shared_taxum_chain_may_grow` | trigger | the chain open, the line laid, Roots above 1 |

## Route coverage

| Required route (the brief) | Implemented route or focus branch | Status | Notes |
| --- | --- | --- | --- |
| Quiet School | Branch A, 9 focuses | done | physic or letters fork; the honoured chair capstone changes play (the Cover floor) |
| Black Roots | Branch B, 10 focuses | done | burial fields or living ground fork; deep roots capstone |
| Book of Names | Branch C, 10 focuses | done | hearth-names or grave-names fork; the full register capstone |
| Unmasking | Branch D, 14 focuses | done | crisis opener, two realm-specific inquests, four exclusive answers, five second steps |
| Mechanic Cover against Roots (with Names and Raised Levies) | the four variables and nine effects | done | tooltips on every move; the category header is the decisions lane's |
| Unmasking with branching consequences: a purge by the overlord, a bargain, a flight, the school turned against its patron | the four answers of branch D | done | each with its own spirit and a second step |
| A growth route X: after a flag the realm expands along the chain of its roots to a cap | branch E and the flags `chain_open`, `chain_laid` | done | three claims per realm; the cap is the roots cap |
| Both realms V then X; the two must feel different | the AI notes, the realm-specific focuses (6 each), the starting values and the two inquest events | done | Talsel hides from the men of Aenor and the Houses; Noquis hides from its own patron's orders |
| Decision families: Hire a Quiet Physician; Seek the Black Roots; Burn the Readers' Books (the hosts' side is not this tree's) | the five families and their flags | done | the host-side decisions are described but not built here |
| 3 to 6 events | 6 events | done | |
| Tier range 40 to 70, aim 48 to 58 | 55 | done | |
| A lasting spirit or flag, a fork and a capstone in every branch | spirits, flags and forks in A to D | done | |

## Names coined

New proper nouns, none in `docs/design/world_names.json`, the vault or any other file of the repository (checked by a search for the exact forms). W1 gives no tongue to the Taxum realms yet, so both are coined in the voice of their realm's neighbours and may be re-voiced when W1 writes the Taxum language.

| Name | Realm | Meaning and use |
| --- | --- | --- |
| Sennevar | Talsel | the school in the Stone Forest, in the voice of the Aenoran country speech; used in *The Provost's Charter* and *The Dispensary at the Lake* |
| Ormeth | Noquis | the house's own book on Unlo, in the voice of the Rite-Tongue the Dominion's clerks use; used in *A Page of the Ring* |

Other names are common speech words: the readers (the remnant's own word, after the decision names in K94), the Book, the ring of names (Puvulan's, from `ember_lands.md`), the Oath (Aenor's), the Houses of the First Light, the Necromancer.

## Balance pass of 9 November 2026

### Spirit cap

Method: every legal completion order of the spirit-bearing focuses (prerequisites hold, mutually exclusive focuses are one choice), every event option, every timed-spirit expiry and every spirit-touching decision was enumerated for both realms by a script that reads this tree's data; a timed spirit counts for as long as it runs. Talsel and Noquis differ only in focuses that touch no spirit, so the result is the same for both. No decision of this tree adds or removes a spirit.

| Route | Worst case before | Worst case after |
| --- | --- | --- |
| Before the unmasking: rule, face (`respected_house` or `honoured_chair`), hidden | 3 | 3 |
| At the unmasking: rule, face, hidden and the new `under_inquest` | 4 for the length of one cancel check: `unmask` set the flag and added the inquest, and the face spirit left only when its `cancel` trigger next ran | 3 |
| After the unmasking, before an answer: rule, hidden, `under_inquest` | 3 | 3 |
| After an answer: rule, hidden (`grave_ground`, `soured_ground` or `deep_roots`), one answer or ending (`warranted_school`, `hollow_floor`, `hidden_hand`, `scattered_chairs`, `open_defiance`, `a_plain_school`, `cellar_country`) | 4 only if the face spirit were still held, for instance `the_readers_table` + `the_honoured_chair` + `grave_ground` + `the_scattered_chairs`; the unmasking that every answer requires cancels it | 3: rule + hidden + answer (2 after *A House Without a Cellar*, which removes the hidden spirit) |

Changes: `zin_shared_taxum_unmask` now removes `respected_house` and `honoured_chair` in its own body (before: only the `cancel` triggers did).
Both focuses that add them (`a_good_name_in_the_markets`, `the_honoured_chair`) were already guarded by the unmasked flag.
No focus, spirit text or tooltip changed: the Quiet School's spirit was already described as withdrawn at the unmasking.

### Decisions

| Decision | Before | After | Reason |
| --- | --- | --- | --- |
| `raise_a_levy` | 25 authority, 15 names (less with flags), 30 days; 1,000 manpower each time, 3,000 per 90 days | 25 authority, 15 names (less with flags), 180 days; 1,000 manpower each time, 500 per 90 days | the levy count is also capped by the roots (hosts below roots), but a free root could be refilled every month |

Checked and unchanged: *Give a Public Lecture* (25 authority, 60 days, Cover only), *Hold the Term Feast* (75, 180, Cover only), *Send a Quiet Physician* (25 authority paid, 25 returned, 90 days: cost-neutral), *Set a Root* (50, 90), *Cut a Failing Root* (none, 30: it spends a root and gives 5 Cover and 5 names, no authority, manpower or equipment), *Copy a Name* (none, 30, Cover falls by 5), *Strike a Name from the Book* (none, 60).
Every decision has a cooldown; none returns authority above twice its price in 60 days; none grants equipment; manpower comes only from *Raise a Levy*.
No AI weight was changed.

## Simplifications

- **The decisions are described, not built.** The five families, their flags and the interface for the hosts are fully specified above; the decisions, the category header, the Raised Levy template and its fading belong to the decisions and units lanes.
- **Tuning values are inline.** The focus compiler has no script-constants block; the tuning table is the single index and the effects hold the numbers.
- **The mechanic is shown only by tooltips in this tree.** The category header with Cover, Roots, Names and Raised Levies is for the decisions lane.
- **Availability tooltips.** Focus gates that read a flag or a variable show the engine's own wording; the project pattern is unchanged and no custom trigger tooltip text is written here.
- **AI weights are written, not audited.** The weights have not been through the probability analyser.
- **Layout.** The tree is 20 columns wide and 14 rows deep, laid out by the K189 method and read in the focus inspector and renderer (`docs/plans/focus_layout/regional_shared_k189.md`). The two endings each take any of five focuses seven rows above them, so each has one long line, in a clear column of its own.
- **Claims name roster additions.** Sorrolo, Olodor, Halia, Olen, Nezer and the Cursed Lands are guarded by `exists`; if a target is later merged or renamed the focus does nothing for it.
- **One crisis of each kind.** Each realm has one inquest event and one set of four answers; the different consequences for Talsel and Noquis come from the inquest events, the gates and the starting values, not from eight separate answers.
- **No achievements, no leader or ideology change, no formable.** Neither realm has a route that changes its ideology or leader, and no formable is part of the brief.
- **Plates and sprites.** Every focus keeps its catalogue icon until its plate is accepted; the plate subjects are in the icon handoff file.

## Acceptance

`node tools/content/_kinds_a_check.mjs shared_taxum` prints `clean` (schema, references, prerequisites, icons, pictures, text rules, modifiers, secrets, tier range) for 55 focuses, 17 spirits and 6 events; the tree serves Talsel and Noquis. The focus, spirit and event text is checked against the banned-word rules and the voice guide.

## Story hook of the behaviour layer

`the_chain_of_roots` calls `zin_behaviour_x_awaken` (W5, docs/zin_creature_behaviour.md): the realm is an X realm (vassal then growing), and this is the focus at which the remnant turns outward. From it the base plan of the vassal drops out, the X plan and its cap of states take over, and the chain of roots can be walked link by link. The effect is a no-op for a realm without the X flag. The name is registered in `tools/content/data/focus_registry_kinds_a.json`.

# Shared tree: the lone powers

**Status:** Proposed. Written 9 November 2026 for wave W4a of decisions K94 and K96 (`docs/design/stage2/focus_kinds_a.md`, section 3). Every focus, spirit, event, number and name below that is not cited to the vault, the roster or an owner decision is proposed lore and design; nothing here is canon until the owner adopts it. The vault's Canon Policy governs, and where it is silent the powers' pasts are written as claims that the powers or their neighbours make, never as narrator fact.

## Purpose

One focus tree for four beings that rule alone: **Ergos**, the devil of the Ergos caldera, who holds the Ergos Throat through the Smoking Teeth; **The Abyss**, Roka's people on the Abyss floor; **Sempos**, the household of Gektor in the Corogon Highlands; and **Shachihata**, a demon march on the rim of the Line of Sun.
Each is a single being or household, and the tree gives each a different way of being alone: a devil that rules by fear and arrears, a people that live apart and gather at a horn, a collector who hires strangers and forgets why, and a march that keeps a silence.
They share one mechanic (Hoard and Hold: the hold on the place, the servants bound to it, and the favours that strangers owe after a bargain) and the four branches of K94 (The Lair, Thralls and Servants, Bargains, The Old Wrong), but every realm opens with its own focus, has its own variant in each branch and its own Old Wrong, so that the four trees read and play unlike each other.

| Item | Value |
| --- | --- |
| Tree id | `shared_lone_powers` (focus ids `zin_shared_lone_powers_<key>`) |
| Tier | shared (40 to 70 focuses counted over the whole tree); **66 focuses** |
| Kinds | `devils`, `rokas_people`, `gektor`, `demons` (the demons kind has one addition today, Shachihata; the other demon realms keep their own trees) |
| Countries | none; the tree loads for every roster addition of those kinds and for every realm whose roster `focusTree` it becomes |
| Realms served | Ergos (ERG, East Lands, H), The Abyss (ABY, Ember Lands, 2 states, H), Sempos (SMP, West Lands, T), Shachihata (SHC, South Lands, 2 states, H) |
| Shared focuses / realm variants | 34 shared, 32 variants (8 for each realm) |
| What one realm sees | 34 shared + 8 own = **42 focuses**, the same for each of the four |
| Grid | columns 0 to 42, rows 0 to 16 (trunk rows 0 to 3, the three fans rows 4 to 8, the Old Wrong rows 6 to 13, convergence rows 14 to 16) |
| Events | namespace `zin_shared_lone_powers`, ids 1 to 7 (7 is hidden: it ends the season of a timed spirit) |
| Spirits | 19 (at most three focus-created spirits held at once on any route, the Hold tier counted; the two timed spirits take the Hold tier's place while they run) |
| Scripted effects / triggers | 7 / 4 |
| Data | `docs/design/focus/shared_lone_powers.json` |
| Plate subjects | `tools/content/data/focus_art_subjects_kinds_a/lone_powers.json` |

The tree is H for three realms (isolated, hostile: no alliances, guarantees or factions, defends home, wars only for its claimed states) and T for Sempos (courts the nearest great realm and sells access), as K94 fixes in the realms' rows.

## Lore basis

- **Established (vault, Canon Policy, owner decisions):** devils are bound to their bodies and can be killed, and a slain devil returns only through the lava rite with its skull; where devils came from is sealed in player text and the text never names an Old God. The people of Roka are large rhinoceros-headed humanoids of the Abyss in the Ember Lands; their name, history and organisation are open, Roka's fate is open, and the theft of the necklace stays behind its gate. Gektor is a sorcerer-chief who traps and bleeds lesser spirits, his claim to kill Great Spirits is a boast, and his kind is open. The Shachihata are huge, powerful and rare demons; the Line of Sun is the south edge of the world; the Shachihata belt is a demon march on it (K94). The Kalioth Crown paid Volgan the Black Tribute and its host died at Dardan (`docs/lore/vault/07 - History/Rhabtarkia, the Kalioth Crown.md`). Corogon's sealed letter is never read in text (`Roots of the West Lands`).
- **Proposed in the dossiers and bestiary (used here):** the fire-tithe of Pornivior and the belief that it keeps the devils away, which does not bind a devil (East Lands dossier); the Ergos Throat as a holding of the devil (roster and strategic geography); Roka's hall, the households' ledges and galleries, and the rim where nobody prays (Ember Lands dossier, bestiary 1.8); Gektor's errands, the Bleeding Stone, his hired strangers, his bad memory and his stones (bestiary 1.27, magic reference 3.15); the march's forts, the pact-heralds, the Ash Night, the dawn oath on the rim wall and the thralls taken only from what strays to the foot (the Shachihata entry of the W1 roots, `tools/migrations/additions/lore/south_lands.json`).
- **Proposed here:** every focus, spirit, event, opinion modifier and number; the Hold, the servants and the favours as values; the reputation fork; the four Old Wrongs as the powers' own claims (the arrears of the mountain, the word said above, the unpaid letter, the wrong none names); the horn of the hall as the households' way of gathering; the Ash Night as a choice of who holds the march; the dawn price as the march's toll.
- **Kept open on purpose:** the necklace and its theft (not mentioned); Roka's fate (the hall is the households' meeting place and nothing is said of who sits in it); the name of Roka's people (never named); the devils' origin and Old God (never named); Gektor's kind and age (never named); what the Shachihata hold the rim against, and for whom (the Old Wrong None Names never says, and the dawn and ash choices answer only how the march keeps the silence); the lava rite is never given as fact in a focus.

## Design

### Branches

| Br. | Branch | Rows | Shared | Realm variants (per realm) | Seen by one realm | Role |
| --- | --- | --- | ---: | --- | ---: | --- |
| — | Trunk | 0 to 3 | 5 | 1 (the opening focus) | 6 | the realm's opening, the count of what it keeps, the reputation fork (fear, word or silence), the first door |
| A | The Lair | 4 to 8 | 7 | 1 | 8 | the Hold: ways in, a fork between digging deep and watching the edges, the place's gifts, the Lair Bound |
| B | Thralls and Servants | 4 to 8 | 7 | 1 | 8 | the servants: hands, a fork between fear and wage, the host drilled or fed, the Bound Host |
| C | Bargains | 4 to 8 | 7 | 1 | 8 | the favours: a stranger with a price, a fork between a price named first and named after, terms written down, a standing bargain |
| D | The Old Wrong | 4 to 9 | 3 | 4 (opener, two forks, capstone) | 7 | each realm's own wrong and how it is collected |
| — | Convergence | 10 to 12 | 5 | 0 | 5 | a reckoning, a fork of stances (stay, open, break) and the standing power |
| | **Total** | | **34** | **8 each, 32 in all** | **42** | |

### The mechanic: Hoard and Hold

Four country variables and one more for Sempos. Every move goes through one scripted effect, so every cap is kept in one place.

| Variable | Range | Set by | Moved by | Read by |
| --- | --- | --- | --- | --- |
| `zin_shared_lone_powers_hold` | 0 to 100 | the opening focus (Ergos 40, The Abyss 30, Sempos 20, Shachihata 35) | the Lair focuses, bargains (each costs Hold), events, the decisions | the Hold spirit (below 35 thin, 35 to 60 firm, 65 or more deep, bound with the Lair Bound), `zin_shared_lone_powers_hold_firm`, `zin_shared_lone_powers_hold_deep`, `the_lair_bound` and `a_reckoning_of_the_whole` (available), AI |
| `zin_shared_lone_powers_servants` | 0 to `servants_cap` | the opening focus (0) | the servant focuses, events, Bind a Servant | `the_house_is_full` (available), `zin_shared_lone_powers_has_servants`, AI, the decisions |
| `zin_shared_lone_powers_servants_cap` | 3 at the start, up to 10 | the opening focus (3) | +1 *Hands for a Lone Power*, +1 each of the fork focuses *Watch the Edges*, *A Servant Bound by Fear*, *A Servant Who Wants to Stay*, +1 *The House Is Full*, +2 *Break the Bounds*, +1 *The Dawn Price* (Shachihata), -1 *The Ash Night* (Shachihata) | the clamp of the servants |
| `zin_shared_lone_powers_favours` | 0 to 10 (15 once the door stands open) | the opening focus (0) | the bargain focuses, events, Hear a Petitioner, the Old Wrong (called in) | `zin_shared_lone_powers_favoured` (4 or more: a standing bargain), `the_ledger_of_what_is_owed` and `the_wrong_pressed` (available, and they spend favours), AI |
| `zin_shared_lone_powers_wrong` | 0 to 100 | the opening focus (0) | the Old Wrong focuses (+10, +10, +25, +20), the Old Wrong events (+10), Collect on the Wrong, the capstone (+35) | the capstone of the Old Wrong (available above 60, which means 65), the decision |
| `zin_shared_lone_powers_stones` (Sempos only) | 0 to 10 | the Sempos opening focus (0) | the vault, the errand focuses, events | Bleed a Stone, `a_reckoning_of_the_whole` |

**How the values move.** Every focus and event that moves a value shows one tooltip line ("Hold rises by 10. Favours owed rise by 1."). The values clamp in `zin_shared_lone_powers_refresh`, which every move runs: Hold 0 to 100, the Old Wrong 0 to 100, servants 0 to the cap, stones 0 to 10, favours 0 to 10 (0 to 15 with the door open), and Hold never below 40 once the realm stays in its place. The refresh also swaps the Hold spirit for the tier the value now fits.
Authored numbers are multiples of 5 for Hold, authority, levies, equipment and weights. Counts of people (servants, favours, stones, the limit on servants) move by 1, 2, 3 or 5: they count individuals and bargains, which a multiple of 5 would hide.

**Scripted effects** (`docs/design/focus/shared_lone_powers.json`; all names start `zin_shared_lone_powers_`):

| Effect | Arguments | What it does |
| --- | --- | --- |
| `zin_shared_lone_powers_move` | `which` (hold, servants, favours, wrong, stones), `value` (number, may be negative) | adds the value to the chosen variable, then runs the refresh |
| `zin_shared_lone_powers_refresh` | none | clamps the five values, applies the stance floor and cap, removes the four Hold spirits and adds the one that fits, or none while a season (A Name Men Come To or Stock Taken) runs |
| `zin_shared_lone_powers_window_bargain` | none | A Name Men Come To for 365 days in place of the Hold spirit: removes Stock Taken and any earlier A Name Men Come To, times the spirit, schedules the hidden event 366 days on, runs the refresh; used by *A Standing Bargain* and Strike a Standing Bargain |
| `zin_shared_lone_powers_window_stock` | none | the same for Stock Taken; used by *A Reckoning of the Whole* |
| `zin_shared_lone_powers_bind` | none | servants +1 (the cap clamps it), then the refresh; for the decision Bind a Servant |
| `zin_shared_lone_powers_release` | none | servants -1, then the refresh; for a servant lost or released |
| `zin_shared_lone_powers_calm_servants` | none | removes Unruly Servants and restores Servants Kept or The Bound Host; for the decision Feed the Hands |

**Scripted triggers:** `zin_shared_lone_powers_hold_firm` (Hold above 30), `zin_shared_lone_powers_hold_deep` (Hold above 60), `zin_shared_lone_powers_has_servants` (servants above 0), `zin_shared_lone_powers_favoured` (favours above 4).

**Flags** (every flag is a country flag; the last column names who reads it, and "the decisions lane" means the decision families below).

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_shared_lone_powers_abyss_word` | `the_word_said_above` | the decisions lane |
| `zin_shared_lone_powers_bargains_done` | `a_standing_bargain` | the decisions lane |
| `zin_shared_lone_powers_dawn_pact` | `the_pact_at_dawn` | the decisions lane |
| `zin_shared_lone_powers_ergos_arrears` | `the_arrears_of_the_mountain` | the decisions lane |
| `zin_shared_lone_powers_ergos_thralls` | `the_thralls_of_the_throat` | the decisions lane |
| `zin_shared_lone_powers_ergos_tithe_terms` | `the_fire_tithe_terms` | the decisions lane |
| `zin_shared_lone_powers_errand_hirelings` | `strangers_hired_by_the_errand` | the decisions lane |
| `zin_shared_lone_powers_errands_open` | `gektors_errand` | the decisions lane |
| `zin_shared_lone_powers_horn_known` | `the_horn_of_the_hall` | the decisions lane |
| `zin_shared_lone_powers_lair_bound` | `the_lair_bound` | `zin_shared_lone_powers_refresh` |
| `zin_shared_lone_powers_lair_deep` | `dig_deeper` | `the_arrears_in_land`, `the_ash_night` |
| `zin_shared_lone_powers_lair_wide` | `watch_the_edges` | `the_dawn_price` |
| `zin_shared_lone_powers_petitioner_open` | `a_stranger_with_a_price` | the decisions lane |
| `zin_shared_lone_powers_petitioner_sharp` | `the_terms_written_down` | the decisions lane |
| `zin_shared_lone_powers_power_stands` | `the_power_stands` | the decisions lane |
| `zin_shared_lone_powers_rep_fear` | `a_name_that_is_feared` | `a_servant_bound_by_fear`, `a_price_named_after`, `the_arrears_in_land`, `the_rim_taken_back`, `the_ash_night`, `event a_petitioner_at_the_threshold`, `event the_price_comes_due`, `event the_tithe_arrives`, `event envoys_on_the_rim` |
| `zin_shared_lone_powers_rep_silence` | `a_door_that_stays_shut` | `ground_that_hurts_strangers`, `the_lair_bound`, `the_stair_opened`, `event a_petitioner_at_the_threshold` |
| `zin_shared_lone_powers_rep_word` | `a_word_that_holds` | `a_servant_who_wants_to_stay`, `a_price_named_first`, `the_arrears_in_coin`, `the_stair_opened`, `the_slate_wiped_clean`, `open_the_door`, `event a_petitioner_at_the_threshold`, `event envoys_on_the_rim` |
| `zin_shared_lone_powers_rim_envoys` | `envoys_at_the_rim` | the decisions lane |
| `zin_shared_lone_powers_rim_forts` | `forts_on_the_rim` | the decisions lane |
| `zin_shared_lone_powers_rim_silence` | `the_wrong_none_names` | the decisions lane |
| `zin_shared_lone_powers_rim_strays` | `the_strays_at_the_foot` | the decisions lane |
| `zin_shared_lone_powers_sempos_letter` | `the_unpaid_letter` | the decisions lane |
| `zin_shared_lone_powers_servant_open` | `hands_for_a_lone_power` | the decisions lane |
| `zin_shared_lone_powers_servant_sharp` | `the_bound_host_drilled`, `a_table_for_the_hands` | the decisions lane |
| `zin_shared_lone_powers_servants_fear` | `a_servant_bound_by_fear` | `the_overseers`, `the_rim_taken_back`, `event the_price_comes_due` |
| `zin_shared_lone_powers_servants_host` | `the_house_is_full` | `zin_shared_lone_powers_calm_servants` |
| `zin_shared_lone_powers_servants_wage` | `a_servant_who_wants_to_stay` | `the_overseers` |
| `zin_shared_lone_powers_stair_held` | `the_stair_down` | the decisions lane |
| `zin_shared_lone_powers_stance_break` | `break_the_bounds` | the decisions lane |
| `zin_shared_lone_powers_stance_open` | `open_the_door` | `event a_petitioner_at_the_threshold`, `zin_shared_lone_powers_refresh` |
| `zin_shared_lone_powers_stance_stay` | `stay_in_the_place` | `zin_shared_lone_powers_refresh` |
| `zin_shared_lone_powers_standing_open` | `a_standing_bargain` | the decisions lane |
| `zin_shared_lone_powers_stone_open` | `the_vault_of_stones` | the decisions lane |
| `zin_shared_lone_powers_terms_fair` | `a_price_named_first` | `the_terms_written_down`, `the_slate_wiped_clean`, `event the_price_comes_due` |
| `zin_shared_lone_powers_terms_hidden` | `a_price_named_after` | `the_arrears_in_coin`, `the_bill_sent_to_corogon`, `the_dawn_price`, `event the_price_comes_due` |
| `zin_shared_lone_powers_throat_held` | `the_ergos_throat` | the decisions lane |
| `zin_shared_lone_powers_wrong_ash` | `the_ash_night` | `the_march_answers`, `event a_crossing_at_dawn` |
| `zin_shared_lone_powers_wrong_coin` | `the_arrears_in_coin` | `the_mountains_due`, `event the_tithe_arrives` |
| `zin_shared_lone_powers_wrong_dawn` | `the_dawn_price` | `the_march_answers`, `break_the_bounds`, `event a_crossing_at_dawn` |
| `zin_shared_lone_powers_wrong_done` | `the_mountains_due`, `the_word_answered`, `the_wage_at_last`, `the_march_answers` | the decisions lane |
| `zin_shared_lone_powers_wrong_forget` | `the_slate_wiped_clean` | `the_wage_at_last`, `event the_forgotten_commission` |
| `zin_shared_lone_powers_wrong_land` | `the_arrears_in_land` | `the_mountains_due`, `break_the_bounds` |
| `zin_shared_lone_powers_wrong_open` | `the_ledger_of_what_is_owed` | the decisions lane |
| `zin_shared_lone_powers_wrong_press` | `the_bill_sent_to_corogon` | `the_wage_at_last`, `event the_forgotten_commission` |
| `zin_shared_lone_powers_wrong_rim` | `the_rim_taken_back` | `the_word_answered`, `break_the_bounds`, `event envoys_on_the_rim` |
| `zin_shared_lone_powers_wrong_sharp` | `the_wrong_pressed` | the decisions lane |
| `zin_shared_lone_powers_wrong_stair` | `the_stair_opened` | `the_word_answered`, `event envoys_on_the_rim` |

### Route plans

**Trunk.** Each realm opens with its own focus (it sets the five values and names the place): *The Throat Below the Mountain* (Ergos), *Ledges and Galleries* (The Abyss), *Books, Stones and Sealed Jars* (Sempos), *The Rim Where the Sun Runs* (Shachihata). *What Is Kept* counts what the power has. The first real choice is on the second row, a reputation that later focuses read: *A Name That Is Feared* (Hold +10; servants bound by fear come in faster), *A Word That Holds* (favours +2, bargains named first yield more) or *A Door That Stays Shut* (Hold +15; the ground hurts strangers more and the ledger costs less). They exclude each other. *The First Door* gives a high road and opens the four branches.

**A. The Lair.** *The Ways In* (a bunker and Hold +10) opens the realm's own seat: *The Ergos Throat* (a supply depot and a bunker on the one laden way through the Smoking Teeth), *The Stair Down* (the one stair into the Abyss, with giant gear), *The Vault of Stones* (two stones, a wards bonus, the decision Bleed a Stone) or *Forts on the Rim* (bunkers and a depot along the burning rim). The fork is *Dig Deeper* (Hold +20, two bunkers at the capital, strong where the power sits) against *Watch the Edges* (Hold +10, bunkers in the provinces, +1 servants limit, levies). *What the Place Gives* (a workshop, and the realm's own equipment or stones) follows the first; *Ground That Hurts Strangers* (a bunker, a walls bonus, more Hold for a door that stays shut) follows the second; *A Larder for a Long Siege* joins them (depot, road). The capstone *The Lair Bound* (available at 60 Hold) sets the Lair Bound flag: at 65 or more the Hold spirit becomes The Lair Bound, a great strength at home and a lighter hand in attack. Lifecycle: A Thin Hold, A Firm Hold, A Deep Hold, The Lair Bound.

**B. Thralls and Servants.** *Hands for a Lone Power* (the first servant, Servants Kept, the limit +1, the decision Bind a Servant) opens each realm's own way of keeping hands: *The Thralls of the Throat* (Ergos: two thralls from the road below, a grievance in Pornivior), *The Horn of the Hall* (The Abyss: two households come down, and each use of the horn leaves the ledges unwatched, so Hold -10), *Strangers Hired by the Errand* (Sempos: two hirelings at a cost in authority, and a stone) or *The Strays at the Foot* (Shachihata: two strays kept, Hold +5). The fork is *A Servant Bound by Fear* (a second servant for a name that is feared; sets the flag that lets an event turn the host unruly) against *A Servant Who Wants to Stay* (favours +1, a kin research bonus). *The Bound Host Drilled* (arms and experience) or *A Table for the Hands* (a road, and the servants sit down to table: Servants Kept becomes Servants at Table) sharpens Bind a Servant; *The Overseers* joins them. The capstone *The House Is Full* (3 or more servants) swaps Servants Kept (or Servants at Table) for The Bound Host (or the Bound Host at Table) and removes Unruly Servants. Lifecycle: Servants Kept, then Servants at Table on the wage path, The Bound Host, the Bound Host at Table, and the failure form Unruly Servants (a servant given in payment under fear, event 2, which only the fear path can reach), which the decision Feed the Hands lifts.

**C. Bargains.** *A Stranger with a Price* fires event 1 and opens the decision Hear a Petitioner. Each realm has its own terms: *The Fire-Tithe Terms* (Ergos: salt, wine and tallow by midsummer, the road's opinion), *Envoys at the Rim* (The Abyss: one envoy at a time, standing), *Gektor's Errand* (Sempos: a book, a stone, a bill, and a stone kept) or *The Pact at Dawn* (Shachihata: blood and ash on the rim wall, a dark-rites bonus); each costs 5 Hold. The fork is *A Price Named First* (favours +2, or +3 for a word that holds; no hidden price) against *A Price Named After* (favours +3, authority +75, Hold -10; the price comes due). *The Terms Written Down* sharpens Hear a Petitioner (and rewards the choice already made). *A Name Worth a Journey* spreads the word (Ergos with Pornivior and Stabilo, Sempos with Corogon and Buldor, the other two only gain a favour), and *What a Bargain Costs* fires event 2, the price coming due. The capstone *A Standing Bargain* (4 favours or more; it spends 5) opens Strike a Standing Bargain and gives a year of A Name Men Come To in place of the Hold spirit.

**D. The Old Wrong.** Each realm's own opener names the wrong, *The Ledger of What Is Owed* (shared; needs 2 favours, spends 1) opens Collect on the Wrong, each realm then chooses between two ways of settling it, *The Wrong Pressed* (shared; spends 2 favours) sharpens the decision, *The Debtor at the Door* (shared) fires the realm's own event, and the realm's capstone (available once the ledger reaches 65) gives a lasting spirit that depends on the choice.

| Realm | The wrong (the power's own claim) | Choice A | Choice B | Capstone and spirits |
| --- | --- | --- | --- | --- |
| Ergos | *The Arrears of the Mountain*: the Kalioth kings paid the mountain a tithe until their host died at Dardan, and it has been paid short, or late, or not at all since; the devil keeps its own accounts. The vault's Pornivior sign says Nerhuus took up the payment the Kalioth kings made to the devils of Mount Ergo. | *The Arrears in Coin*: a sum and a midsummer for the road-towns (authority +100, Pornivior's opinion falls). | *The Arrears in Land*: the road under the mountain and the ash fields (claims on Pornivior, a bunker, Hold +10). | *The Mountain's Due*: The Mountain's Tithe (authority gain, a cooler trade opinion) or The Ash Road (defence and attack at home, lighter supply use). Event 3, *The Tithe Comes Up the Road*. |
| The Abyss | *The Word Said Above*: Volgan's orcs say the people of the Abyss are always evil, and the rim repeats it; each of Roka's people answers for itself. | *The Stair Opened*: visitors come down one at a time (favours +2, Hold -10, a scholarship bonus). | *The Rim Taken Back*: the households come up to the ledges now under the rim's towers (giant gear, experience, two servants, Hold -10; the claims of the decision). | *The Word Answered*: The Open Ledges (trade opinion, research) or The Rim Held (attack, defence, morale). Event 4, *Envoys on the Rim*. |
| Sempos | *The Unpaid Letter*: Gektor says he drew up the letter the houses of Corogon keep under an unbroken seal and was never paid; none of the houses can disprove it, since none has read it, and he has forgotten what he wrote. The letter is never read. | *The Bill Sent to Corogon*: a bill in a good hand (authority +100, Corogon's opinion falls). | *The Slate Wiped Clean*: Gektor declares that he remembers no letter (favours +2, Corogon's opinion rises). | *The Wage at Last*: The Houses Pay (authority gain) or A Clean Slate (trade opinion, opinion gain). Event 5, *The Forgotten Commission*. |
| Shachihata | *The Wrong None Names*: what the march holds the rim against, and for whom, nobody has learnt; whoever asks at the wall is answered with a long silence. The tree never says what it is. | *The Ash Night*: the strongest holds the march alone (Hold +20, the limit on servants -1, one servant fewer). | *The Dawn Price*: every crossing at dawn is answered for and written down (authority +100, the limit on servants +1, a servant). | *The March Answers*: One Warden Holds the March (defence, attack, organisation) or The Dawn Price Kept (authority gain, levies). Event 6, *A Crossing at Dawn*. |

**Convergence.** *A Reckoning of the Whole* (needs the Lair Bound or the House Is Full, and a standing bargain or an Old Wrong capstone; Hold above 30) gives a year of Stock Taken in place of the Hold spirit, and Sempos with more than 2 stones also gets a bonus. The stances are exclusive: *Stay in the Place* (Hold +20, never below 40, a bunker, a walls bonus), *Open the Door* (favours +3, authority +100, favours may reach 15, and bargains no longer cost Hold) and *Break the Bounds* (the limit on servants +2, levies, experience, and for Ergos the claims on Pornivior; the claims of Collect on the Wrong reach beyond the power's own ground). *The Power Stands* (140 days) sets the standing flag, gives authority, a workshop and the realm's own equipment or research.

### Spirits and lifecycle

| Key | Name | Modifiers |
| --- | --- | --- |
| `hold_thin` | A Thin Hold | army_core_defence_factor 0.05 |
| `hold_firm` | A Firm Hold | army_core_defence_factor 0.15, dig_in_speed_factor 0.1 |
| `hold_deep` | A Deep Hold | army_core_defence_factor 0.25, dig_in_speed_factor 0.15, army_morale_factor 0.1 |
| `hold_bound` | The Lair Bound | army_core_defence_factor 0.35, dig_in_speed_factor 0.2, army_attack_factor -0.1, army_speed_factor -0.1 |
| `servants_kept` | Servants Kept | conscription_factor 0.1, production_speed_buildings_factor 0.1 |
| `servants_host` | The Bound Host | conscription_factor 0.2, production_speed_buildings_factor 0.15, army_org_factor 0.05 |
| `servants_unruly` | Unruly Servants | conscription_factor 0.1, stability_factor -0.1, political_power_gain -0.1 |
| `servants_fed` | Servants at Table | conscription_factor 0.15, production_speed_buildings_factor 0.1, stability_factor 0.05 |
| `servants_host_fed` | The Bound Host at Table | conscription_factor 0.25, production_speed_buildings_factor 0.15, army_org_factor 0.05, stability_factor 0.05 |
| `taken_stock` | Stock Taken | political_power_gain 0.1, research_speed_factor 0.1 |
| `a_name_men_come_to` | A Name Men Come To | trade_opinion_factor 0.2, political_power_gain 0.1 |
| `ergos_tithe_of_the_mountain` | The Mountain's Tithe | political_power_gain 0.2, trade_opinion_factor -0.1 |
| `ergos_ash_road` | The Ash Road | army_core_defence_factor 0.15, army_attack_factor 0.1, supply_consumption_factor -0.1 |
| `abyss_open_ledges` | The Open Ledges | trade_opinion_factor 0.2, research_speed_factor 0.1, stability_factor 0.05 |
| `abyss_rim_held` | The Rim Held | army_attack_factor 0.1, army_defence_factor 0.1, army_morale_factor 0.1 |
| `sempos_houses_pay` | The Houses Pay | political_power_gain 0.2, trade_opinion_factor -0.1 |
| `sempos_clean_slate` | A Clean Slate | trade_opinion_factor 0.25, opinion_gain_monthly_factor 0.25, stability_factor 0.05 |
| `sh_one_warden_holds` | One Warden Holds the March | army_org_factor 0.1, army_core_defence_factor 0.2, army_attack_factor 0.1 |
| `sh_dawn_price_kept` | The Dawn Price Kept | political_power_gain 0.2, conscription_factor 0.15 |

Hold spirit: one at a time (thin, firm, deep, or bound once the Lair Bound is set). Servants: one of Servants Kept, Servants at Table, The Bound Host, the Bound Host at Table or Unruly Servants. Old Wrong: one of the two spirits of the realm's capstone. **Maximum held at once on any route: three focus-created spirits** (one Hold tier, one servants form, one Old Wrong spirit). Two timed spirits (`taken_stock` and `a_name_men_come_to`, 365 days each) take the Hold tier's place while they run, and the later of the two replaces the earlier: the refresh adds no Hold tier while either is held, and the hidden event 7 runs the refresh a day after the year ends, which gives the Hold tier back at the value the Hold then stands at. The Hold value itself never stops moving; only its spirit rests. The table that was a timed spirit is now the servants chain's own form, because the servants spirit is the one that the table feeds.

### Events

| n | Key | Title | Picture | Options (effects; AI) |
| ---: | --- | --- | --- | --- |
| 1 | `a_petitioner_at_the_threshold` | A Petitioner at the Threshold | `generic_wilds` | **Send the stranger home unheard.** (no effect; AI 40; ×2 if rep_silence)<br>**Hear the request and ask for service.** (servants +1; favours +1; if not (stance_open): Hold -5; AI 30; ×2 if rep_fear)<br>**Hear the request and ask for goods.** (authority +50; favours +1; if not (stance_open): Hold -5; AI 20; ×2 if Sempos)<br>**Hear the request and ask for nothing, for now.** (authority -25; favours +2; AI 10; ×3 if rep_word; ×3 if Sempos) |
| 2 | `the_price_comes_due` | The Price Comes Due | `generic_court` | **Ask the kin to wait a season.** (favours -2; AI 25)<br>**Pay the price from the hold.** (Hold -15; favours +1; AI 35; ×2 if terms_fair)<br>**Pay the price in a servant.** (servants -1; favours +1; if servants_fear: remove servants_kept; remove servants_host; spirit servants_unruly; AI 25; ×0.4 if servants_fear)<br>**Refuse, and send the kin down the road with a lesson.** (Hold +10; favours -3; AI 15; ×3 if rep_fear; ×2 if terms_hidden) |
| 3 | `the_tithe_arrives` | The Tithe Comes Up the Road | `strait_toll` | **Count the wagons and say nothing.** (authority +25; AI 35)<br>**Take the tithe, and the carters with it.** (servants +1; Hold +5; if Pornivior exists: opinion Pornivior thralls_taken; AI 25; ×3 if rep_fear)<br>**Send the wagons back down for the rest.** (if wrong_coin: authority +100 else: authority +50; wrong +10; if Pornivior exists: opinion Pornivior fire_tithe_demanded; AI 40; ×2 if wrong_coin) |
| 4 | `envoys_on_the_rim` | Envoys on the Rim | `ember_lands_storm` | **Let them stand until they tire of it.** (Hold +5; AI 35)<br>**Let one climb down to the hall.** (if wrong_stair: authority +50; favours +2; Hold -10; AI 30; ×2 if wrong_stair; ×2 if rep_word)<br>**Send them back up the stair faster than they came down.** (if wrong_rim: servants +1; Hold +10; favours -1; AI 25; ×3 if wrong_rim; ×2 if rep_fear) |
| 5 | `the_forgotten_commission` | The Forgotten Commission | `court_feast` | **Pay the bill in local coin and ask no questions.** (authority -50; stones +1; AI 35)<br>**Pay in gems and keep the stone and the books.** (authority -25; research scholarship 0.5; stones +2; Hold -5; AI 30; ×2 if Sempos)<br>**Declare that he never hired them.** (if wrong_forget: calm +0.05; favours -2; Hold +5; AI 10; ×3 if wrong_press) |
| 6 | `a_crossing_at_dawn` | A Crossing at Dawn | `southern_warning` | **Let the traveller go back the way they came.** (Hold +5; AI 30)<br>**Take the dawn price.** (if wrong_dawn: authority +75 else: authority +25; servants +1; Hold +5; AI 40; ×2 if wrong_dawn)<br>**Burn the traveller's name with the rest.** (if wrong_ash: servants +1; Hold +10; favours -2; wrong +10; AI 20; ×3 if wrong_ash) |

Events 1 and 2 are fired by *A Stranger with a Price* and *What a Bargain Costs* (and by the decision Hear a Petitioner for event 1). Events 3 to 6 are fired by *The Debtor at the Door*, each for its own realm only. The non-committal option is first in every event.

**Opinion modifiers** (`zin_shared_lone_powers_opinion` is generated): `fire_tithe_paid` +20 (Pornivior), `fire_tithe_demanded` -25 (Pornivior), `thralls_taken` -30 (Pornivior), `word_goes_round` +10 (Pornivior, Stabilo, Corogon, Buldor), `bill_pressed` -30 (Corogon), `clean_slate` +25 (Corogon).

### Decision families (for the decisions lane)

The compiler writes no decisions. Each family below opens with a country flag set by a focus, is sharpened by a second flag, and should be built from this table. Costs are proposals; "authority" is political power.

| Family | Opens (flag) | Sharpened (flag) | What each decision does | Cost and cooldown | AI use |
| --- | --- | --- | --- | --- | --- |
| Hear a Petitioner | `zin_shared_lone_powers_petitioner_open` (*A Stranger with a Price*) | `zin_shared_lone_powers_petitioner_sharp` (*The Terms Written Down*) | fires event `zin_shared_lone_powers.1`; with the terms written down it fires with a better yield (the decision may add 1 favour when the realm has chosen *A Price Named First*) | 30 authority, 60 days; sharpened 20 authority net (10 returned), 30 days; not while favours are 10 or more | weight 20, doubled for Sempos, halved for The Abyss and Shachihata (H realms hear few), only above 75 authority and with favours below 8 |
| Bind a Servant | `zin_shared_lone_powers_servant_open` (*Hands for a Lone Power*) | `zin_shared_lone_powers_servant_sharp` (*The Bound Host Drilled* or *A Table for the Hands*) | runs `zin_shared_lone_powers_bind` (servants +1) and costs a realm-specific price: Ergos *Take a Thrall* (Pornivior's opinion -10), The Abyss *Sound the Horn* (Hold -5), Sempos *Hire for an Errand* (25 authority more; may give a stone), Shachihata *Keep a Stray* (needs `zin_shared_lone_powers_rim_strays`); a second decision, *Feed the Hands*, runs `zin_shared_lone_powers_calm_servants` when Unruly Servants are held | 50 authority and 1,000 levies, 90 days, only below the limit (Hire for an Errand 75 authority); sharpened 25 authority net with no levies, 45 days; Feed the Hands 50 authority, 180 days | weight 30 below 60% of the limit, zero at the limit; Feed the Hands the moment Unruly Servants are held |
| Collect on the Wrong | `zin_shared_lone_powers_wrong_open` (*The Ledger of What Is Owed*) | `zin_shared_lone_powers_wrong_sharp` (*The Wrong Pressed*) | wrong +10 and the payment of the realm's choice: Ergos coin (authority +50, Pornivior's opinion falls), Ergos land (a claim on one state of the road below the mountain, to be chosen by the lane), The Abyss stair (favours +1, research), The Abyss rim (a claim on one rim state, to be chosen by the lane), Sempos press (authority +75, Corogon's opinion falls), Sempos forget (favours +1, Corogon's opinion rises), Shachihata ash (Hold +5), Shachihata dawn (authority +50, a servant); the stance *Break the Bounds* widens the states a claim may name | 40 authority and 2 favours, 120 days; sharpened 90 days; only while the wrong is below 100 | weight 25 once the fork is chosen, doubled when at war with the debtor, zero at 100 |
| Strike a Standing Bargain | `zin_shared_lone_powers_standing_open` (*A Standing Bargain*) | none | a year of A Name Men Come To (in place of the Hold spirit, through `zin_shared_lone_powers_window_bargain`) and an opinion modifier with a chosen neighbour (Ergos: Pornivior, Sempos: Corogon or Buldor; H realms may pick only a realm that has already paid a tithe or a toll) | 3 favours, 365 days | weight 20 for Sempos, 10 for the rest |
| Bleed a Stone (Sempos only) | `zin_shared_lone_powers_stone_open` (*The Vault of Stones*) | none | spends one stone for authority +100 or a research bonus; a 30 in 100 chance of the Hollow Ground scar on a random owned state (resources -25% for five years) and an angry spirit (an event of the decisions lane) | 1 stone and 50 authority, 60 days | weight 30 above 2 stones and below 100 authority; zero at 0 stones |

The families are staged: Hear a Petitioner opens on row 4, Bind a Servant on row 4, Collect on the Wrong on row 5 and only after a favour has been earned, Strike a Standing Bargain and the second form of Collect on the Wrong late; none of the five shows before its focus.

### AI notes

All weights are multiples of 5. The weights are a first proposal; the probability auditor's audit-patch-compare cycle has not run (handoff to the AI lane, wave W5).

- **H realms (Ergos, The Abyss, Shachihata)**: *A Name That Is Feared* (Ergos, Shachihata) and *A Door That Stays Shut* (The Abyss) are each weighted ×4; *Stay in the Place* is weighted ×4 and *Open the Door* ×0.2; *Break the Bounds* has a base of 5 and is raised ×4 only after the realm has chosen a claim (`wrong_land`, `wrong_rim`) and ×2 for *The Dawn Price*, so it follows a claimed state and nothing else. *A Stranger with a Price* is halved for The Abyss and Shachihata. No tree-wide AI strategy: the realms have no certain neighbour except Sempos.
- **T realm (Sempos)**: *A Word That Holds* ×4, *A Price Named First* ×3, *A Stranger with a Price* ×2, *A Name Worth a Journey* ×2, *A Standing Bargain* ×2, *Open the Door* ×8, *Stay in the Place* ×0.3, *Break the Bounds* ×0.3, *The Slate Wiped Clean* weighted above *The Bill Sent to Corogon* (35 against 15, ×2 for a fair price or a word that holds), and one AI strategy: **Sempos befriends Corogon (20)**, its certain neighbour.
- Fork choices follow the reputation and the earlier fork: fear leads to *A Servant Bound by Fear* (×2) and *The Rim Taken Back*; the word leads to *A Servant Who Wants to Stay* (×2) and the open choices; a hidden price leads to the harder Old Wrong choices.
- Every focus whose premise cannot happen is hidden by `allow_branch` (the realm gate) rather than weighted to zero. *The Lair Bound* needs 60 Hold; *The House Is Full* needs 3 servants; *A Standing Bargain* needs 4 favours; the Old Wrong capstone needs the ledger at 65.

### Reward variety

| Kind of reward | Where (examples) |
| --- | --- |
| National spirits (permanent, with a lifecycle) | the four Hold tiers, the five servants forms, the eight Old Wrong spirits |
| Timed spirits | *A Standing Bargain* and Strike a Standing Bargain (A Name Men Come To), *A Reckoning of the Whole* (Stock Taken), 365 days each, in place of the Hold spirit |
| Buildings in named places | bunkers, depots, workshops and roads at the capital and in owned states (*The Ways In*, *The Ergos Throat*, *The Stair Down*, *Forts on the Rim*, *Dig Deeper*, *A Larder for a Long Siege*) |
| Claims | *The Arrears in Land* and *Break the Bounds* (Ergos on Pornivior); the claims of the decision for The Abyss |
| Research bonuses | walls, wards, kin, scholarship, dark rites, armour (*Ground That Hurts Strangers*, *The Vault of Stones*, *The Pact at Dawn*) |
| Equipment | giant, nether and ordinary arms per realm (*The Stair Down*, *What the Place Gives*, the Old Wrong capstones, *The Power Stands*) |
| Opinion modifiers | six, towards Pornivior, Stabilo, Corogon and Buldor |
| Variable moves | every Hold, servants, favours, wrong and stones move |
| Flags that open decisions | five families |
| Events with real options | six, each option with a different consequence |

### Exploit review

- **Favours** are capped at 10 (15 with the door open); Hear a Petitioner costs authority and Hold each time, and the choice that pays most (*A Price Named After*) costs Hold and sets up event 2.
- **Hold** cannot pass 100; every bargain spends it; the stance floor of 40 is earned by a 70-day focus and a choice that excludes the other two stances.
- **Servants** cannot pass the limit, which rises only through named focuses (at most 10 in all), and fall through the price event; the decision costs authority and levies and is gated by the limit.
- **Claims** come from one fork choice (Ergos) and one stance (*Break the Bounds*); both are one-time focuses.
- **Route switching** is closed by the exclusive pairs: reputation, Dig or Watch, fear or wage, price first or after, the two Old Wrong choices and the three stances.
- **Spirit stacking** is closed: the Hold and servants spirits are swapped, never added to, the capstone adds only one of two spirits, and a timed spirit takes the Hold tier's place instead of adding to it (see the spirit cap check below).
- **Equipment** comes once per focus, scaled to a realm's own arms line; no focus repeats.
- **Event 1 and decisions**: the goods option yields authority 50 for a cost of 30 authority and 5 Hold, so a loop of hearings drains Hold faster than it earns authority.

### Layout

Columns 0 to 42, rows 0 to 16, laid out by the K189 method (`docs/plans/focus_layout/regional_shared_k189.md`). The trunk stands at column 23. The Lair, the Thralls and the Bargains stand side by side as fans of six on rows 4 to 8 (columns 0 to 10, 12 to 22 and 24 to 34), each with its exclusive pair on the left of its fan and its join under its first focus. The Old Wrong's four arrears stand beside them on row 6 (columns 36 to 42); its ledger stands on row 9 and its four exclusive pairs on row 10 (columns 26 to 40), under the fans, with the wrong pressed, the debtor and the four dues on rows 11 to 13. The convergence stands on rows 14 to 16 at column 17, in a clear column under the Thralls' join. Every prerequisite lies on a lower row and no two focuses share a position. A realm sees 42 of the 66, so the variants of the other three leave gaps in its view.

## Focuses

| Key | Name | Sees | Prerequisites | Excl. | x,y | Days | Icon | Available | Effects | AI |
| --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `the_throat_below_the_mountain` | The Throat Below the Mountain | Ergos | — | — | 22,0 | 35 | `foundry_fire` | — | hold = 40; servants = 0; servants_cap = 3; favours = 0; wrong = 0 | 100 |
| `ledges_and_galleries` | Ledges and Galleries | The Abyss | — | — | 20,0 | 35 | `abyss_stair` | — | hold = 30; servants = 0; servants_cap = 3; favours = 0; wrong = 0 | 100 |
| `books_stones_and_sealed_jars` | Books, Stones and Sealed Jars | Sempos | — | — | 24,0 | 35 | `book_lore` | — | hold = 20; servants = 0; servants_cap = 3; favours = 0; wrong = 0; stones = 0 | 100 |
| `the_rim_where_the_sun_runs` | The Rim Where the Sun Runs | Shachihata | — | — | 26,0 | 35 | `ember_desert` | — | hold = 35; servants = 0; servants_cap = 3; favours = 0; wrong = 0 | 100 |
| `what_is_kept` | What Is Kept | all | the_throat_below_the_mountain / ledges_and_galleries / books_stones_and_sealed_jars / the_rim_where_the_sun_runs | — | 23,1 | 7 | `ledger_coins` | — | authority +50 | 100 |
| `a_name_that_is_feared` | A Name That Is Feared | all | what_is_kept | a_word_that_holds, a_door_that_stays_shut | 21,2 | 35 | `banner_black` | — | flag rep_fear; Hold +10 | 20; ×4 if Ergos or Shachihata |
| `a_word_that_holds` | A Word That Holds | all | what_is_kept | a_name_that_is_feared, a_door_that_stays_shut | 23,2 | 35 | `handshake_oath` | — | flag rep_word; authority +50; favours +2 | 20; ×4 if Sempos |
| `a_door_that_stays_shut` | A Door That Stays Shut | all | what_is_kept | a_name_that_is_feared, a_word_that_holds | 25,2 | 35 | `ring_doors` | — | flag rep_silence; Hold +15 | 20; ×4 if The Abyss |
| `the_first_door` | The First Door | all | a_name_that_is_feared / a_word_that_holds / a_door_that_stays_shut | — | 23,3 | 35 | `toll_house` | — | infrastructure 1 @capital; authority +25 | 60 |
| `the_ways_in` | The Ways In | all | the_first_door | — | 5,4 | 35 | `pass_fort` | — | bunker 1 @capital; Hold +10 | 60 |
| `the_ergos_throat` | The Ergos Throat | Ergos | the_ways_in | — | 4,5 | 70 | `mountain_pass` | — | flag throat_held; supply_node 1 @capital; bunker 1 @random_owned; Hold +10 | 50 |
| `the_stair_down` | The Stair Down | The Abyss | the_ways_in | — | 6,5 | 70 | `abyss_stair` | — | flag stair_held; bunker 1 @capital; bunker 1 @random_owned; giant_gear 100; Hold +10 | 50 |
| `the_vault_of_stones` | The Vault of Stones | Sempos | the_ways_in | — | 8,5 | 70 | `crystal_green` | — | flag stone_open; stones +2; research wards 0.5; bunker 1 @capital; Hold +10 | 50 |
| `forts_on_the_rim` | Forts on the Rim | Shachihata | the_ways_in | — | 10,5 | 70 | `pass_fort` | — | flag rim_forts; bunker 1 @capital; bunker 1 @random_owned; supply_node 1 @random_owned; Hold +10 | 50 |
| `dig_deeper` | Dig Deeper | all | the_ways_in | watch_the_edges | 0,5 | 70 | `mine_cart` | — | flag lair_deep; bunker 1 @capital; bunker 1 @capital; Hold +20 | 30; ×3 if Ergos or The Abyss or Sempos; ×0.3 if Shachihata |
| `watch_the_edges` | Watch the Edges | all | the_ways_in | dig_deeper | 2,5 | 70 | `scout_lantern` | — | flag lair_wide; bunker 1 @random_owned; bunker 1 @random_owned; servants_cap +1; levies +1500; Hold +10 | 30; ×3 if Shachihata; ×0.3 if Ergos or The Abyss or Sempos |
| `what_the_place_gives` | What the Place Gives | all | dig_deeper | — | 0,6 | 70 | `quarry_stone` | — | industrial_complex 1 @capital; authority +50; if Ergos: arms 200; if The Abyss: giant_gear 150; if Sempos: research wards 0.5; stones +1; if Shachihata: nether_arms 150 | 30 |
| `ground_that_hurts_strangers` | Ground That Hurts Strangers | all | watch_the_edges | — | 2,6 | 70 | `fort_wall` | — | bunker 1 @random_owned; research walls 0.5; if rep_silence: Hold +10 | 30 |
| `a_larder_for_a_long_siege` | A Larder for a Long Siege | all | what_the_place_gives / ground_that_hurts_strangers | — | 1,7 | 70 | `granary` | — | supply_node 1 @capital; infrastructure 1 @capital; Hold +5 | 25 |
| `the_lair_bound` | The Lair Bound | all | a_larder_for_a_long_siege + the_ergos_throat / the_stair_down / the_vault_of_stones / forts_on_the_rim | — | 5,8 | 105 | `castle_ice` | hold > 55 | flag lair_bound; Hold +10 | 20; ×2 if rep_silence; ×0.5 if Sempos |
| `hands_for_a_lone_power` | Hands for a Lone Power | all | the_first_door | — | 17,4 | 35 | `spear_levy` | — | spirit servants_kept; servants_cap +1; flag servant_open; servants +1 | 50 |
| `the_thralls_of_the_throat` | The Thralls of the Throat | Ergos | hands_for_a_lone_power | — | 16,5 | 35 | `ashen_waste` | — | flag ergos_thralls; levies +2000; if Pornivior exists: opinion Pornivior thralls_taken; servants +2 | 50 |
| `the_horn_of_the_hall` | The Horn of the Hall | The Abyss | hands_for_a_lone_power | — | 18,5 | 35 | `war_drums` | — | flag horn_known; levies +1500; army xp +10; servants +2; Hold -10 | 50 |
| `strangers_hired_by_the_errand` | Strangers Hired by the Errand | Sempos | hands_for_a_lone_power | — | 20,5 | 35 | `coin_chest` | — | flag errand_hirelings; authority -50; levies +1500; stones +1; servants +2 | 50 |
| `the_strays_at_the_foot` | The Strays at the Foot | Shachihata | hands_for_a_lone_power | — | 22,5 | 35 | `caravan` | — | flag rim_strays; levies +1000; servants +2; Hold +5 | 50 |
| `a_servant_bound_by_fear` | A Servant Bound by Fear | all | hands_for_a_lone_power | a_servant_who_wants_to_stay | 12,5 | 35 | `lone_sword` | — | flag servants_fear; servants_cap +1; levies +2000; servants +1; if rep_fear: servants +1 | 20; ×3 if Ergos or Shachihata; ×2 if rep_fear |
| `a_servant_who_wants_to_stay` | A Servant Who Wants to Stay | all | hands_for_a_lone_power | a_servant_bound_by_fear | 14,5 | 35 | `feast_table` | — | flag servants_wage; servants_cap +1; research kin 0.5; servants +1; favours +1 | 20; ×3 if The Abyss or Sempos; ×2 if rep_word |
| `the_bound_host_drilled` | The Bound Host Drilled | all | a_servant_bound_by_fear | — | 12,6 | 70 | `sword_shield` | — | flag servant_sharp; arms 300; army xp +15; Hold +5 | 30 |
| `a_table_for_the_hands` | A Table for the Hands | all | a_servant_who_wants_to_stay | — | 14,6 | 70 | `lantern_chain` | — | flag servant_sharp; infrastructure 1 @capital; flag servants_fed; Servants Kept becomes Servants at Table (The Bound Host becomes the Bound Host at Table if the house is full); Hold +5 | 30 |
| `the_overseers` | The Overseers | all | the_bound_host_drilled / a_table_for_the_hands | — | 13,7 | 35 | `warden_crown` | — | levies +2500; infrastructure 1 @random_owned; if servants_wage: favours +1; if servants_fear: Hold +5 | 25 |
| `the_house_is_full` | The House Is Full | all | the_overseers + the_thralls_of_the_throat / the_horn_of_the_hall / strangers_hired_by_the_errand / the_strays_at_the_foot | — | 17,8 | 105 | `banner_league` | servants > 2 | remove servants_unruly; remove servants_kept; remove servants_fed; spirit servants_host (servants_host_fed if flag servants_fed); flag servants_host; servants_cap +1; levies +3000; servants +1 | 25 |
| `a_stranger_with_a_price` | A Stranger with a Price | all | the_first_door | — | 29,4 | 35 | `envoy` | — | flag petitioner_open; event a_petitioner_at_the_threshold | 40; ×2 if Sempos; ×0.5 if The Abyss or Shachihata |
| `the_fire_tithe_terms` | The Fire-Tithe Terms | Ergos | a_stranger_with_a_price | — | 28,5 | 35 | `tribute_chest` | — | flag ergos_tithe_terms; authority +50; if Pornivior exists: opinion Pornivior fire_tithe_paid; favours +1; Hold -5 | 40 |
| `envoys_at_the_rim` | Envoys at the Rim | The Abyss | a_stranger_with_a_price | — | 30,5 | 35 | `courier_pilgrim` | — | flag rim_envoys; authority +50; favours +1; Hold -5 | 40 |
| `gektors_errand` | Gektor's Errand | Sempos | a_stranger_with_a_price | — | 32,5 | 35 | `map_unrolled` | — | flag errands_open; research scholarship 0.5; stones +1; favours +1; Hold -5 | 40 |
| `the_pact_at_dawn` | The Pact at Dawn | Shachihata | a_stranger_with_a_price | — | 34,5 | 35 | `seal_wax` | — | flag dawn_pact; research dark_rites 0.5; favours +1; Hold -5 | 40 |
| `a_price_named_first` | A Price Named First | all | a_stranger_with_a_price | a_price_named_after | 26,5 | 35 | `scroll_treaty` | — | flag terms_fair; favours +2; if rep_word: favours +1 | 20; ×3 if Sempos; ×2 if rep_word |
| `a_price_named_after` | A Price Named After | all | a_stranger_with_a_price | a_price_named_first | 24,5 | 35 | `coin_chest` | — | flag terms_hidden; authority +75; favours +3; Hold -10 | 20; ×3 if Ergos or Shachihata; ×2 if rep_fear |
| `the_terms_written_down` | The Terms Written Down | all | a_price_named_first / a_price_named_after | — | 25,6 | 70 | `scroll_sealed` | — | flag petitioner_sharp; research scholarship 1; if terms_fair: favours +1 else: Hold +5 | 25 |
| `a_name_worth_a_journey` | A Name Worth a Journey | all | the_terms_written_down | — | 24,7 | 35 | `traders_road` | — | authority +50; favours +1; if Ergos: if Pornivior exists: opinion Pornivior word_goes_round; if Stabilo exists: opinion Stabilo word_goes_round; if Sempos: if Corogon exists: opinion Corogon word_goes_round; if Buldor exists: opinion Buldor word_goes_round | 30; ×2 if Sempos |
| `what_a_bargain_costs` | What a Bargain Costs | all | the_terms_written_down | — | 26,7 | 35 | `ledger_coins` | — | event the_price_comes_due | 30 |
| `a_standing_bargain` | A Standing Bargain | all | a_name_worth_a_journey + what_a_bargain_costs + the_fire_tithe_terms / envoys_at_the_rim / gektors_errand / the_pact_at_dawn | — | 29,8 | 105 | `alliance_rings` | favoured | flag bargains_done; flag standing_open; window_bargain (a_name_men_come_to 365d in place of the Hold spirit); authority +100; favours -5 | 25; ×2 if Sempos |
| `the_arrears_of_the_mountain` | The Arrears of the Mountain | Ergos | the_first_door | — | 36,6 | 35 | `ledger_coins` | — | flag ergos_arrears; wrong +10 | 60 |
| `the_word_said_above` | The Word Said Above | The Abyss | the_first_door | — | 38,6 | 35 | `eye_watchful` | — | flag abyss_word; wrong +10 | 60 |
| `the_unpaid_letter` | The Unpaid Letter | Sempos | the_first_door | — | 40,6 | 35 | `scroll_sealed` | — | flag sempos_letter; wrong +10 | 60 |
| `the_wrong_none_names` | The Wrong None Names | Shachihata | the_first_door | — | 42,6 | 35 | `banner_black` | — | flag rim_silence; wrong +10 | 60 |
| `the_ledger_of_what_is_owed` | The Ledger of What Is Owed | all | the_arrears_of_the_mountain / the_word_said_above / the_unpaid_letter / the_wrong_none_names | — | 33,9 | 35 | `book_lore` | favours > 1 | flag wrong_open; favours -1; wrong +10 | 40 |
| `the_arrears_in_coin` | The Arrears in Coin | Ergos | the_ledger_of_what_is_owed | the_arrears_in_land | 28,10 | 70 | `coin_chest` | — | flag wrong_coin; authority +100; if Pornivior exists: opinion Pornivior fire_tithe_demanded; wrong +25; favours +1 | 25; ×2 if terms_hidden; ×2 if rep_word |
| `the_arrears_in_land` | The Arrears in Land | Ergos | the_ledger_of_what_is_owed | the_arrears_in_coin | 26,10 | 70 | `fort_wall` | — | flag wrong_land; if Pornivior exists: claims on Pornivior; bunker 1 @random_owned; wrong +25; Hold +10 | 25; ×2 if rep_fear; ×2 if lair_deep |
| `the_stair_opened` | The Stair Opened | The Abyss | the_ledger_of_what_is_owed | the_rim_taken_back | 30,10 | 70 | `abyss_stair` | — | flag wrong_stair; authority +50; research scholarship 0.5; wrong +25; favours +2; Hold -10 | 25; ×2 if rep_word; ×2 if rep_silence |
| `the_rim_taken_back` | The Rim Taken Back | The Abyss | the_ledger_of_what_is_owed | the_stair_opened | 32,10 | 70 | `war_drums` | — | flag wrong_rim; giant_gear 150; army xp +15; wrong +25; servants +2; Hold -10 | 25; ×2 if rep_fear; ×2 if servants_fear |
| `the_bill_sent_to_corogon` | The Bill Sent to Corogon | Sempos | the_ledger_of_what_is_owed | the_slate_wiped_clean | 34,10 | 70 | `toll_house` | — | flag wrong_press; authority +100; if Corogon exists: opinion Corogon bill_pressed; wrong +25 | 15; ×2 if terms_hidden |
| `the_slate_wiped_clean` | The Slate Wiped Clean | Sempos | the_ledger_of_what_is_owed | the_bill_sent_to_corogon | 36,10 | 70 | `olive_branch` | — | flag wrong_forget; if Corogon exists: opinion Corogon clean_slate; wrong +25; favours +2 | 35; ×2 if terms_fair; ×2 if rep_word |
| `the_ash_night` | The Ash Night | Shachihata | the_ledger_of_what_is_owed | the_dawn_price | 38,10 | 70 | `censer` | — | flag wrong_ash; servants_cap -1; army xp +10; wrong +25; Hold +20; servants -1 | 30; ×2 if rep_fear; ×2 if lair_deep |
| `the_dawn_price` | The Dawn Price | Shachihata | the_ledger_of_what_is_owed | the_ash_night | 40,10 | 70 | `tribute_chest` | — | flag wrong_dawn; authority +100; servants_cap +1; wrong +25; servants +1 | 20; ×2 if terms_hidden; ×2 if lair_wide |
| `the_wrong_pressed` | The Wrong Pressed | all | the_arrears_in_coin / the_arrears_in_land / the_stair_opened / the_rim_taken_back / the_bill_sent_to_corogon / the_slate_wiped_clean / the_ash_night / the_dawn_price | — | 33,11 | 70 | `envoy` | favours > 1 | flag wrong_sharp; authority +100; army xp +10; favours -2; wrong +20 | 40 |
| `the_debtor_at_the_door` | The Debtor at the Door | all | the_wrong_pressed | — | 33,12 | 35 | `generic` | — | if Ergos: event the_tithe_arrives; if The Abyss: event envoys_on_the_rim; if Sempos: event the_forgotten_commission; if Shachihata: event a_crossing_at_dawn | 40 |
| `the_mountains_due` | The Mountain's Due | Ergos | the_debtor_at_the_door | — | 30,13 | 105 | `foundry_fire` | wrong > 60 | flag wrong_done; if wrong_coin: spirit ergos_tithe_of_the_mountain; if wrong_land: spirit ergos_ash_road; arms 300; research walls 1; wrong +35 | 50 |
| `the_word_answered` | The Word Answered | The Abyss | the_debtor_at_the_door | — | 32,13 | 105 | `abyss_stair` | wrong > 60 | flag wrong_done; if wrong_stair: spirit abyss_open_ledges; if wrong_rim: spirit abyss_rim_held; giant_gear 200; research armour 1; wrong +35 | 50 |
| `the_wage_at_last` | The Wage at Last | Sempos | the_debtor_at_the_door | — | 34,13 | 105 | `seal_royal` | wrong > 60 | flag wrong_done; if wrong_press: spirit sempos_houses_pay; if wrong_forget: spirit sempos_clean_slate; research wards 1; authority +100; wrong +35 | 50 |
| `the_march_answers` | The March Answers | Shachihata | the_debtor_at_the_door | — | 36,13 | 105 | `pass_fort` | wrong > 60 | flag wrong_done; if wrong_ash: spirit sh_one_warden_holds; if wrong_dawn: spirit sh_dawn_price_kept; nether_arms 300; research dark_rites 1; wrong +35 | 50 |
| `a_reckoning_of_the_whole` | A Reckoning of the Whole | all | the_lair_bound / the_house_is_full + a_standing_bargain / the_mountains_due / the_word_answered / the_wage_at_last / the_march_answers | — | 17,14 | 70 | `war_council_map` | hold_firm | authority +50; window_stock (taken_stock 365d in place of the Hold spirit); if Sempos and stones > 2: research scholarship 1 | 40 |
| `stay_in_the_place` | Stay in the Place | all | a_reckoning_of_the_whole | open_the_door, break_the_bounds | 15,15 | 70 | `fort_wall` | — | flag stance_stay; bunker 1 @capital; research walls 1; Hold +20 | 20; ×4 if Ergos or The Abyss or Shachihata; ×0.3 if Sempos |
| `open_the_door` | Open the Door | all | a_reckoning_of_the_whole | stay_in_the_place, break_the_bounds | 17,15 | 70 | `ring_doors` | — | flag stance_open; authority +100; favours +3 | 10; ×8 if Sempos; ×1.5 if rep_word; ×0.2 if Ergos or The Abyss or Shachihata |
| `break_the_bounds` | Break the Bounds | all | a_reckoning_of_the_whole | stay_in_the_place, open_the_door | 19,15 | 70 | `lone_sword` | — | flag stance_break; servants_cap +2; levies +4000; army xp +25; if Ergos: if Pornivior exists: claims on Pornivior | 5; ×4 if wrong_land; ×4 if wrong_rim; ×2 if wrong_dawn; ×0.3 if Sempos |
| `the_power_stands` | The Power Stands | all | stay_in_the_place / open_the_door / break_the_bounds | — | 17,16 | 140 | `crown_iron` | — | flag power_stands; authority +150; if Ergos: arms 400; if The Abyss: giant_gear 300; if Sempos: research scholarship 1; if Shachihata: nether_arms 400; industrial_complex 1 @capital | 50 |

## Route coverage

| Required route (K94 brief, section 3 of the design note) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| The Lair | branch A: seven shared focuses and a seat for each realm | implemented | the Hold, a fork, a capstone with a lasting spirit |
| Thralls and Servants | branch B | implemented | a fork between fear and wage, a lifecycle with a failure form |
| Bargains | branch C | implemented | a fork between a price named first and named after, a price that comes due |
| The Old Wrong, one for each realm | branch D: four variants of four focuses and three shared | implemented | each realm's own wrong, fork, event and capstone |
| Hoard and Hold mechanic | variables `hold`, `servants`, `servants_cap`, `favours` (and `wrong`, `stones`) | implemented | one move effect, one refresh, tooltips on every move |
| Decision families: Hear a Petitioner; Bind a Servant; Collect on the Wrong | flags `petitioner_open`, `servant_open`, `wrong_open` and their sharpening flags | implemented as flags | the decisions are the decisions lane's; two more families (a standing bargain, Bleed a Stone) are added |
| Four powers that play unlike each other | four openings, four seats, four hand-keeping methods, four terms, four Old Wrongs, four events | implemented | shared focuses differ by realm in their effects as well (the realm's own equipment, opinions, stones) |
| Three to six events | six | implemented | |
| Size 40 to 70, a realm sees 40 to 46 | 66 focuses, 42 seen | implemented | |

## Names coined

No new personal or place name is coined. The tree uses the names that exist (Ergos, Mount Ergo and the Ergos Throat, Pornivior, Stabilo, Kalioth, Dardan, Roka, Corogon, Buldor, Gektor, Sempos, Shachihata, the Line of Sun, Volgan, the Nether, the Ash Night) and the lore's own terms (pact-heralds, wardens, the dawn oath).
Coined titles and terms of this tree, none of them a proper name in the vault or in `docs/design/world_names.json`: Hoard and Hold, the Lair Bound, the Bound Host, the Horn of the Hall, the Ash Road, the Mountain's Tithe, the Dawn Price, the Open Ledges, the Rim Held, the Unpaid Letter, the Word Said Above, the Wrong None Names, the Arrears of the Mountain.

## Simplifications

- The decisions are not written here; they are specified (families, flags, costs, cooldowns, AI) for the decisions lane.
- The claims of The Abyss and of Ergos on the road below the mountain are flags for the decisions lane to turn into named states; only Ergos has a direct claim in the tree (on Pornivior).
- The Shachihata and The Abyss have no direct claim at all, because neither has a small neighbouring realm whose every state it could fairly claim.
- The Hold's strength is a spirit that changes at three thresholds, not a continuous modifier; the Lair Bound's lighter hand in attack applies everywhere, because a spirit cannot tell home from abroad.
- The realm's own flavour flags (`throat_held`, `stair_held`, `horn_known`, `errands_open`, `dawn_pact` and the like) are read only by the decisions and the AI lane; the tree sets them and says so.
- No scripted GUI, no focus inlay and no character change: no leader, flag or cosmetic name moves in this tree.
- The weights have not been through the probability auditor.
- Nothing was run beyond the compiler's own check for this tree (`node tools/content/_kinds_a_check.mjs shared_lone_powers`); the build, the layout tool and the MCP focus render were not run, as the brief asks.

## Spirit cap check

The rule (`hoi4-focus-trees` section 16, `docs/design/stage2/focus_kinds_a.md` section 2 item 2) is three focus-created national spirits at once on any route, lasting and timed ones both counting while a timed spirit runs. The Hold tier counts, because the tree's own effects add it.

**Method.** Every `add_spirit`, `timed_spirit`, `swap_spirit` and `remove_spirit` of the tree was listed: the focuses (`hands_for_a_lone_power`, `the_house_is_full`, `a_table_for_the_hands`, the four capstones `the_mountains_due`, `the_word_answered`, `the_wage_at_last`, `the_march_answers`, `a_standing_bargain`, `a_reckoning_of_the_whole`), the scripted effects (`refresh` for the Hold tiers, `calm_servants`, the two windows), event 2 (Unruly Servants) and the decision files (one `add_timed_idea`, Strike a Standing Bargain, now the window effect). A small simulation (random legal completions of each realm's tree: prerequisites, exclusive pairs, realm gates and flag gates respected; focuses taken one after another with their days; events, timed spirits, the delayed event and the decision hooks run on that clock; 1,500 to 6,000 runs per realm) then reported the largest set held at one moment.

| Realm | Worst case before | Worst case after |
| --- | --- | --- |
| Ergos | 6: `hold_firm`, `servants_kept`, `table_laid`, `a_name_men_come_to`, `taken_stock`, `ergos_tithe_of_the_mountain` (five without the Hold tier) | 3: a Hold tier or a season, a servants form, `ergos_tithe_of_the_mountain` or `ergos_ash_road` (for example `ergos_ash_road`, `servants_kept`, `taken_stock`) |
| The Abyss | 6: `hold_bound`, `servants_kept`, `table_laid`, `a_name_men_come_to`, `taken_stock`, `abyss_open_ledges` | 3 (for example `a_name_men_come_to`, `servants_kept`, `abyss_rim_held`) |
| Sempos | 6: `hold_bound`, `servants_kept`, `table_laid`, `a_name_men_come_to`, `taken_stock`, `sempos_houses_pay` | 3 (for example `a_name_men_come_to`, `servants_host_fed`, `sempos_clean_slate`) |
| Shachihata | 6: `hold_bound`, `servants_host`, `table_laid`, `a_name_men_come_to`, `taken_stock`, `sh_one_warden_holds` | 3 (for example `hold_thin`, `servants_host`, `sh_dawn_price_kept`) |

**What changed.**

- `table_laid` (timed, from *A Table for the Hands*) is folded into the servants chain: the focus swaps Servants Kept for the new Servants at Table, and *The House Is Full* gives the Bound Host at Table instead of The Bound Host on that path. The table is on the wage path only (the fear path reaches the overseers through *The Bound Host Drilled*), so Unruly Servants and the table never meet. The stability bonus is half what the timed spirit gave (0.05), because the spirit is now lasting.
- `a_name_men_come_to` and `taken_stock` stay timed, but a season takes the Hold tier's place: `zin_shared_lone_powers_window_bargain` and `zin_shared_lone_powers_window_stock` remove the other season, time the new one and run the refresh, which adds no Hold tier while either season is held. A hidden event (7) runs the refresh 366 days later and the Hold tier returns at the value the Hold then stands at. The focuses and the decision Strike a Standing Bargain use the window effects, so a renewal never leaves two seasons or a season and a Hold tier together. A season is therefore a real choice: the year of trade or authority costs the lair's defensive spirit for that year (the Hold value is untouched).
- The focus tooltips and both spirit descriptions say that the season takes the Hold spirit's place.

## Balance pass of 9 November 2026

Rules applied: authority gained per use is at most about twice the authority paid in the same use; no free repeatable equipment (none of the tree's decisions grants any); manpower: the decisions only spend it; every decision has a cooldown flag and, where it can be a pure repeat, a `days_remove` equal to its shortest cooldown. No AI weight was edited. Because the costs rose, the AI takes a decision less often only when it cannot pay.

| Decision | Before | After |
| --- | --- | --- |
| Hear a Petitioner | cost 25; best yield 60 authority per hearing (event goods 50, terms written down 10), 2.4 times the cost; flag cooldown 60 days (30 sharpened) | cost 30; best yield 60, 2.0 times; `days_remove` 30 beside the flag (60 unsharpened) |
| Take a Thrall, Sound the Horn, Keep a Stray (50), Hire for an Errand (75) | flag cooldown only, 90 days (45 sharpened); the flag is set on every path and blocks a repeat | costs unchanged; `days_remove` 45 beside the flag |
| Collect on the Wrong | cost 0; up to 75 authority per use (Sempos press), flag 120 days (90 sharpened) | cost 40; 75 per use is 1.9 times the cost; `days_remove` 90 beside the flag |
| Bleed a Stone | cost 0; 100 authority per stone every 60 days, bounded only by the stone stock | cost 50; 100 authority back, 2.0 times; `days_remove` 60 as before; the hirelings' stone (30 to 60 in 100 per 75 authority) no longer pays for itself |
| Strike a Standing Bargain | cost 0; added the timed spirit directly | cost 0 (no authority comes back); runs `window_bargain`, so it takes the Hold spirit's place instead of adding a fifth spirit; `days_remove` 365 as before |
| Feed the Hands | cost 50, `days_remove` 180 | unchanged |

Checked and left as they were: every `*_rested` flag is set in the decision's own effect on every path (both the sharpened and the unsharpened branch), is read in `available`, and is never cleared elsewhere, so each flag cooldown does block a repeat. Levies (manpower) are only spent: nothing in the decisions gives manpower.

Left open: nothing in the tree's own scripts. The Standing Bargain's season displaces the Hold spirit for as long as the bargain is kept up each year; if the owner wants the two to coexist, the Hold tier would have to be folded into the servants chain instead.

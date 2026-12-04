# Perils of Aoaz, part 8: AI, interface, presentation and achievements

## 1. AI

### 1.1 Principles

- The AI answers a peril in its own land when the peril's tier is Bold or worse and it has the means, and it never lets a lair reach Waking while it has idle divisions that meet the hunt number.
- The AI prefers the answer its stance and faith prefer (part 3, table 6.1), and never takes an answer its stance forbids.
- The AI never hunts what cannot be hunted (sand golems, Zol's beings, the wandering dead) and never tries to bind what cannot be bound.
- The AI does not exploit perils as a farm: it does not leave a lair to grow for its relic, and it does not plunder tombs unless it is a Shadow realm or desperate for gold.
- AI weights for the perils live in `common/mtth/zin_perils.txt` (working name) and follow `hoi4-mtth`, so the AI decisions read one tuned score per answer.

### 1.2 Actor matrix

| Actor | Ordinary behaviour | Under pressure | Never |
| --- | --- | --- | --- |
| Light realms (council, kinship, wardens, sanctuary) | hunt or seal at Bold. Call the Healers and Send for Physicians at Outbreak. Repent in a scourge. Lift curses by restitution first | Call for Hunters when weak. Close the Roads at Pestilence | buy a red necromancer, plunder a barrow, Blame in a scourge, burn a minority's quarter |
| Dominion crowns and courts | hunt with the main army at Roaming. Hire outlaws and pirates in war. Quarantine early | Burn the Fever Quarter at Ruin in a great city. Buy a red necromancer only when losing a war and holding a grave-field | bind a dragon, hunt a sand golem |
| Dominion warlords and conquering hosts | hire every fallen mortal they can. Letters of marque in every naval war | Blame in a scourge at a moderate weight | |
| Shadow realms (Volgan's, the grave realms) | shelter red necromancers. Send a Robe Abroad before their wars. Keep grave-fields. Bargain with devils by the lava rite | | hunt a red necromancer of their own, draw on Zol |
| Oxur | the Wake every year. Robings when the hosts lack commanders. Hunt the Unrobed | | send a robe toward Umbravel |
| Umbravel | leaves its own perils to its dead | | hunt, heal, or seal |
| Wild realms (clans, freeholds, tribes, seclusion) | bargain and tribute with beasts. Shelter witches. Burn grave-fields. Break wurgh pups (orcs, goblins) | hunt at Roaming | buy a red necromancer |
| Elven realms | return rogue dragons and Ilvarra to the roosts. Send Wanderer healers to plague realms they favour. Seal the Root-Speaker | hunt the Black Kror only if it raids an elven state | slay a dragon |
| The Worshipdom | offers the Deliverer's healers wherever it holds footholds. Never refuses a plague realm that asks | | |
| Realm-lord minibosses (Smash's Troll Forest, Roka's Abyss, Gektor's Sempos) | raid as their kind. Bargain at court. Defend their land with the unique division when invaded | | leave home (Smash), serve Volgan by standing (Roka) |
| Waking breakaways | defend the lair state. Raid neighbours. Never expand beyond two states | | accept peace while the miniboss lives (except bargains) |
| Invited hunters | accept a Call for Hunters when their army is idle and the reward or relic is worth it | | accept during their own war |

### 1.3 Probability audit

Every weight above is probability-bearing. The implementation runs the audit-patch-compare cycle: `hoi4_ai_probability_auditor` sets the baseline with `hoi4.probability_inspect` on the named scenarios below, `hoi4.probability_analyze` with `analysis: "sweep"` finds the thresholds where answers reverse, the owner of the patch applies it, and the auditor runs `hoi4.probability_analyze` with `analysis: "compare"` against the same scenarios with immutable before-and-after copies and their SHA-256 hashes. The auditor reports evidence and does not choose targets.

| Scenario | Situation | Expected ordering or limit |
| --- | --- | --- |
| P1 | Aenor at peace, Merrod Calvaine at Bold in the Kingson gorge, 12 idle divisions | The Hunt within 180 days dominates. Bounty second. Pardon third |
| P2 | Konori (a small Thin realm), Harrovex at Roaming next door with grave-rot rising, 3 divisions | Call for Hunters > Seal > Hunt. Never Buy |
| P3 | Puvulan two years before its planned war on Mirolon | Send a Robe Abroad at most once, toward Mirolon. Never toward the Worshipdom before the reveal |
| P4 | A Light realm with an outbreak at Pestilence in its capital | Close the Roads and Send for Physicians lead. Burn the Fever Quarter below 10% |
| P5 | A Deliverer realm with three footholds under the Sores of the Proud | Call on the Deliverer above Repent, both above Defy. Blame near zero |
| P6 | A Dominion crown that harried a people, under the Darkened Fields | Repent and Defy close. Blame at most 30% |
| P7 | A Wild orc realm with a wurgh pack-mother at Bold | Break the pups above Hunt above Tribute |
| P8 | An elven realm with Esseryn raiding its downs | Returned to the roosts above Drive. Slay at most 5% |
| P9 | A realm of the Noris with the Old Mountain of the Sands at Bold | Bargain and Seal only. Hunt zero |
| P10 | A realm on the Kusmeel shore with the Night-Walker at Roaming | Seal and Drive lead. Hunt only with 16 or more divisions |
| P11 | A Dominion realm losing a war with a grave-field and Ghorrax offering service | Buy at a low weight that rises with the war's losses, never above Seal for a Light-allied realm |
| P12 | A realm holding the Gate of Nafeher's state after a hard war, with the Dominion's field armies still larger than its own in the Ember Lands | does not start the chain. With clear superiority, Wardens and a scholar, it starts it at a moderate weight |

## 2. Interface

### 2.1 The Perils ledger

A scripted window attached to the Perils of the Realm category, built under `hoi4-scripted-gui` (reference image first, native controls, MCP renders after every tranche, matched final scenarios). It is a shared system window, not an event-owned one, so it does not go to `hoi4_event_ui_worker`.

| Region of the window | What it shows |
| --- | --- |
| Header | the realm's channelling band and grain mix (part 2), and its standing (touched by how many perils) |
| Tab: Lairs | one row per lair in the realm and per lair it was invited to: the miniboss's emblem or the kind's, its name, a menace meter marked at 25, 50, 75 and 100, its scouted or unknown state, and a button that selects the state and opens its decisions |
| Tab: Afflictions | one row per affliction: the kind's emblem, the state, a severity meter, its route of spread, and the answers taken |
| Tab: Curses | one row per curse of the place, of the line and of the relics the realm holds, with its depth and how it can end |
| Tab: Relics and slayers | the realm's relics (realm, borne, vessel, cursed) and its slayers |

Row counts are capped at what the window lays out cleanly (the Peoples of the Realm design's budget of at most six actions per phase applies to its buttons). A realm with more perils than rows pages them. The window shows. Its buttons only select and open, and every effect is a decision with full costs and tooltips.

### 2.2 The map

State modifiers for every peril tier carry icons. Targeted decisions carry map icons. Channelling has a map mode only if state-type scripted map modes work in the Linux run ([unverified], part 2).

### 2.3 Category picture

The Perils of the Realm category has the Perils ledger attached, so it carries no category picture.

## 3. Presentation choices

| Moment | Surface | Why |
| --- | --- | --- |
| A tier V legend slain (Smash, Roka, the Night-Walker) | a news event with a picture, seen by the region | it changes a region's map and memory |
| A rogue dragon slain or returned | a news event | dragons are the Magical Lands' pride |
| A waking (part 3, section 4.4) | a report event with a picture to the realm, a news event to its neighbours | a lair has become an army |
| **The Spotted Death** arrives | a **super-event** (D-16) under `hoi4-super-events`: one world-scale first reveal, once per campaign at most | a world plague is an age-defining catastrophe |
| **Cut the Names** | a **super-event** (D-16), fired only by the Breaking at the end of part 5's chain (section 3.4.1), never by taking the state: the Dominion's deepest wound short of Volgan's fall | campaign-scale irreversible change |
| A divine scourge falls | a report event with a picture, a news event in the realm's region | the priests' reading is public |
| A curse of the line reaches Doom | a report event to the realm | a house ends |
| The Wake at Nazerun | a report event to Oxur and Puvulan, rumour to neighbours | the order's yearly rite |

The two super-events need the full `hoi4-super-events` plan: owning caller, state set before presentation, one registration id each, duplicate suppression and close cleanup, title and description direction, quote and response research briefs, image direction, and an audio decision (optional unless the owner asks).

## 4. The Chronicle and loading screens

**The Chronicle** (`tools/content/data/chronicle/`): the age's record gains a category for the perils of the age (working label) with entries written as the campaign runs for each slain unique miniboss, each waking, each great plague (Pestilence or worse in three or more states), each scourge, each lifted ancient curse and each relic given away, through the Chronicle's data and its secrecy check. Pre-written entries: the Lending and the Wake (part 5), the Wall between the two worlds with the believers' readings (part 2, section 3), the creatures of the cards that are perils.

**Loading screens** for the loading-screen session (`local_1da23a6b-92b5-4cf2-a711-af91f3a8ace0`), new subjects only (K105: the existing 24 stay), each drawn from the owner's cards where a carded creature appears:

| Scene | Card reference | Status |
| --- | --- | --- |
| Hunters at dawn at the edge of the Troll Forest as Smash turns back toward Holos | cards 13, 14 | proposed |
| Red robes over a grave-field as a host rises (K107's own proposal) | K107 look | proposed |
| A city burning its fever quarter at night, seen from the walls | none | proposed |
| A rogue dragon over the eastern downs with cattle scattering | dragons are not carded. Follow the dragon art already accepted | proposed |
| Wardens at the Kingson Pass sealing the pass at dusk, the Magical Lands' light behind them | none | proposed |
| The Night-Walker on the Kusmeel shore under a moon, fishing boats drawn up | cards 54, 55 | proposed |
| The Green Coil rearing beside a ship off the coast | cards 6, 12 | proposed |

## 5. Achievements

Every achievement needs a 64 by 64 icon (asset prompt). Titles and descriptions are directions, not final wording.

| Id (working) | Title direction | Eligible | Unlock | Disqualifiers | Visible | Tier | Icon direction | Tracking |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| zin_ach_night_walk_ends | the night walks end with the dawn | any realm of men | slay Smash in a summer hunt and hold the cave of Holos for a year | an ally landed the killing hunt. The Troll Forest annexed before the hunt | visible | very hard | an iron cuff on a stone hump at sunrise | flag at the hunt, date check |
| zin_ach_cut_the_names | the ring of names | any non-Shadow realm | complete the chain of part 5, section 3.4.1, and break the ring | peace with Puvulan bought by giving it back within a year | visible | legendary | a red-filled name cut through | flag |
| zin_ach_thin_land_wizard | a wizard of the thin land | any Thin realm | finish Lifting the Curse, Hallowed Ground and the Wellspring Rite with means alone | holding a vessel relic from east of the Wall at any time. A circle in a Strong state | visible | hard | a hand over cold stones that glow faintly | flags per spell, a vessel-held flag |
| zin_ach_no_quarter_burned | the city that did not burn | any realm | end a Spotted Death in its realm with under a set share of its manpower lost | burning any fever quarter during it | visible | very hard | a closed gate with a lamp | dead counter, a burned flag |
| zin_ach_none_to_blame | no one else to blame | any realm of the twelve | survive three scourges in one campaign, each answered by Repent | Blame taken once | hidden | very hard | three bowed heads | counter |
| zin_ach_roosts_whole | the roosts made whole | any elven realm | return Esseryn and Ilvarra to the roosts | either slain | visible | hard | two dragons over a spur | flags |
| zin_ach_hunter_of_the_age | hunter of the age | any realm | end twelve unique minibosses in four regions | an invited ally's hunt counts for the ally | visible | very hard | a cairn of twelve stones | counter, region flags |
| zin_ach_relic_hall | the hall of relics | any realm | hold three realm relics and three borne relics at once, none cursed | | visible | hard | a vaulted hall with six plinths | count at check |
| zin_ach_wake_kept | the Wake was kept | Oxur | keep the Wake every year until 4A 1800 and slay the Unrobed before he wakes | a missed Wake. The Unrobed's overdraw | visible | very hard | an empty chair with a single red candle | counter, flags |
| zin_ach_pass_sealed | the pass held | a realm holding a Wall pass | keep a pass closed to magic-born perils for ten years while a dark plague stands east of the Wall | the pass lost for a day | visible | hard | a pass between peaks with a warded gate | start date, loss flag |
| zin_ach_unbled_spring | the spring speaks again | any realm | free the Drowned Voice's stone from Gektor and lift the Hollowing of Halgloch | war on Sempos | visible | hard | a stone cracking with water running from it | flags |
| zin_ach_knights_home | the knights come home | a Light realm | lift the curses of the Knight of the Ninth Mound and the Drowned Knight and give both commands | either slain | visible | hard | two helms, one dripping | flags |
| zin_ach_grey_shore_holds | the grey shore holds | any realm except Umbravel | hold the grey stillness sealed on the Kusmeel coast for five years without potent magic | `zin_has_potent_magic` true during the span | hidden, because it names the stillness | very hard | a ward-line of lamps on a black shore | start date, potent flag |
| zin_ach_letters_of_marque | three crowns of the sea | a Dominion or Wild realm | hold letters of marque with Tavu Marrenga, Orsan Dell and Ottrem Saltcourt in one war and win it | any of them hanged by you during the war | hidden | hard | three crossed pennants | flags |

Priority if staged: night walk, cut the names, thin land wizard, hunter of the age, pass sealed.

## 6. Acceptance

| Check | Evidence |
| --- | --- |
| No world-wide pulse | the source contains no new every-country `on_monthly`, `on_weekly` or `on_daily` and no `every_state` or `random_state` in the perils files. Each realm's chain walks its own array. A builder test fails otherwise |
| Local spread | a Linux run with a seeded outbreak shows the affliction crossing one border, touching the neighbour and starting its chain, and the chain stopping when the last peril ends |
| Magic by land | the start data gives Aenor's capital Thin, the Magical Forest Wellspring, the Ember Lands Strong with grave grain. A spell's backlash weight differs by circle state. Magic battalions' stats differ by realm band |
| The Wall | a magic-born peril stops at a garrisoned pass and crosses an empty one |
| Minibosses | all sixty placed by the builder, four to six per region. The targeted decisions appear on the map. A hunt's outcome follows its factors. A slain unique miniboss stays dead. A common lair at Waking promotes a new named one |
| A waking | a tier IV lair at 100 breaks away as its host with the miniboss as commander and returns its state on capitulation |
| Cut the Names | taking the Gate's state alone changes nothing, the chain's four steps each block on their requirements, and the super-event fires only at the Breaking |
| Red necromancers first | part 5's first build works without the rest of the pack, and the later parts extend its core without replacing it |
| Canon | no unestablished name presented as established. No real-world creature name in player text. The six rules of magic hold. Carded creatures drawn from their cards |
| Performance | the Linux run's monthly state-check count stays near the targets of part 1, section 3 |
| The age in numbers | a Linux observer run of 20 years from 4A 1748 with no great war: the count of named minibosses stays between 40 and 70, no more than two scourges fall in a decade, and at most one Spotted Death comes. The probability MCP cannot model a world count, so this is a run check, not an audit scenario |

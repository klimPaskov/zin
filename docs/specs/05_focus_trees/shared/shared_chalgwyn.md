# Shared tree: the spirit groves (Chalgwyn)

**Status:** Proposed. Written on 9 November 2026 by the W4a kinds-A focus worker for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, section Kinds) and K96 (wave W4); not yet reviewed by the lead or the owner. Every focus, spirit, event, name and number below that is not cited to the vault, the bestiary, the magic reference, the roster or an owner decision is proposed, like the peoples' own `roots` of wave W1. **Brief:** `docs/design/stage2/focus_kinds_a.md`, section 3 (`shared_chalgwyn`) with the rules of its sections 1 and 2.

## Purpose

One focus tree for the six spirit-grove realms of the Chalgwyn, the grove-keepers who live beside the small spirits of springs and trees and speak to them in the wild speech (Haelosh).
Each realm is a grove round a spring, and its rulers are the spring's keepers.
The tree is about how well the spring is kept, what the grove returns for it, how trappers and axes are kept out, and what the wild speech is worth to the realm's neighbours.
It plays through two country variables, the **Spring's Flow** and **Favour**, four branches that the brief names (Keepers of the Spring, Grove's Favour, Wards against Trappers, Wild Speech), realm variants gated by country and by behaviour, six events and a late three-way fork that decides what the grove becomes.

| Item | Value |
| --- | --- |
| Tree id | `shared_chalgwyn` (focus ids `zin_shared_chalgwyn_<key>`) |
| Tier and file | shared, `"kinds": ["chalgwyn"]`, `"countries": []`; `docs/design/focus/shared_chalgwyn.json` |
| Focuses | 58 in the file (tier range 40 to 70); a realm sees 45 to 47 of them |
| Spirits | 22 (10 lasting, 12 timed or given by an event; at most 3 held at once, lasting and timed together: the keepers' rule, the grove's standing and one place shared by the spring state and the seasons) |
| Events | 6, namespace `zin_shared_chalgwyn`, ids 1 to 6 |
| Scripted effects, triggers | 7 effects, 7 triggers, all `zin_shared_chalgwyn_`; 7 opinion modifiers; 2 AI strategies |
| Plate subjects | `tools/content/data/focus_art_subjects_kinds_a/chalgwyn.json`, 58 entries in file order |
| Check | `node tools/content/_kinds_a_check.mjs shared_chalgwyn` prints `clean` |

### Realms served

| Realm | Tag | Where | Behaviour | Overlord | What it sees besides the shared tree |
| --- | --- | --- | --- | --- | --- |
| Sulbael | SUL | Safeton Wood, Middle Lands | V AEN, a chartered dominion | Aenor | outward options; *The Charter of the Wood* (A), *A Keeper at Parim* (D) |
| Halgloch | HLG | the Cold Tarn, Cold Lands | H | none | the wards in full: *The Tarn under Ice*, *The Naepu Watch* (C); *The Spirits Name the Stranger* (D) |
| Welce-Gwit | WEL | Swamp Forests by the Herlitz, West Lands | T | none | outward options; *The Wardens at the Ford* (A), *The Wet Road* (D) |
| Bethu-Lun | BLU | Cologon Forest, West Lands | H | none | the wards in full: *The Quiet Valley*, *Free the Stones* (C); *The Spirits Name the Stranger* (D) |
| Aelisiel | AEL | Zilin Forests, Magical Lands | V WOR | Worshipdom | outward options; *The Hermit's Leave* (A), *Pilgrims at the Spring* (D) |
| Suyotamo | SUY | rain-grove of the Wide Mountains, Islands of the South | T | none | outward options; *The Rain Count* (B), *Guides for the Wide Mountains* (D) |

The hosted Chalgwyn (Gunwyn, Girdon, Saopon; `creature_realms.md`, Hosted beings) have their own decisions and events in the hosted lane and do not load this tree.
Behaviour is told by two scripted triggers fixed at game start, `zin_shared_chalgwyn_is_hostile` (Halgloch, Bethu-Lun) and `zin_shared_chalgwyn_is_outward` (the other four, with `is_vassal` and `is_trader` inside it), so they stand in `allow_branch`.
`is_subject` is used only inside effects, never in `allow_branch`.

## Lore basis

- **Established:** the kind Chalgwyn, its six realms, their places and behaviours, the four branch names and the three decision families named by K94 (`creature_realms.md`); the small spirits of springs, groves, winds and hearths that the Lawspeakers and River Wardens of the West honour, the elves sing to and Gektor traps in stones and bleeds, and a spring whose spirit has been taken runs thin (bestiary section 2.6, `magic_and_wizards.md` section 3.15; the vault's Wild Spirits are a proposed nature, `Spirit Natures`); Gektor, a sorcerer-chief who traps and bleeds lesser spirits (vault, Canon Policy; his claim to kill Great Spirits is a boast); the river wardens' loaf at the flood (West Lands dossier; Girdon and Wennarith); the Worshipdom's public rule that no living tree is cut and the Hermit's Loaf (Magical Lands dossier); Aenor's Oath of chartered dominions (Middle Lands dossier); the Grove Speech and its endonym Haelosh (`tools/content/data/world/languages.json`); the people's own line "a grove-keeper owes the spring water, silence and a share of every harvest, and a spring whose spirit is taken runs thin" (`tools/migrations/additions/peoples.mjs`).
- **Proposed here:** every focus, spirit, event, opinion modifier and number; the Spring's Flow and Favour; the Water Roll, the keepers' staff and circle, the Green Wall, the wet road, the quiet valley and the other institutions and places of the tree; the Bethu-Lun claim on Sempos; the four coined names listed under "Names coined".
- **Not decided and not told:** why springs have spirits, what a bled spirit becomes, what the springs actually say; the tree speaks only in the keepers' own voice ("the old folk say") and gives the reason for no mystery.
- **Not touched:** the Worshipdom shows only its public face (pilgrims, abbots, loaves); Afrit and the Hidden Council are not named and not alluded to.

## The mechanic

Two country variables, both clamped to 0 to 100 and moved only through the tree's own scripted effects, so every change goes through one place.

| Name | Kind | Set by | Meaning |
| --- | --- | --- | --- |
| `zin_shared_chalgwyn_flow` | variable | *The Keeping of the Spring* sets 60 | the **Spring's Flow**: how well the spring is kept (honoured, tended, undisturbed) |
| `zin_shared_chalgwyn_favour` | variable | *The Keeping of the Spring* sets 20 | **Favour**: what the grove returns; earned by keeping the spring, spent on its gifts |
| `zin_shared_chalgwyn_flow_move` | scripted effect (`value`) | focuses, events, decisions | adds `value` to the Flow, clamps it to 0 to 100, then runs `flow_state` |
| `zin_shared_chalgwyn_favour_move` | scripted effect (`value`) | focuses, events, decisions | adds `value` to Favour and clamps it to 0 to 100 |
| `zin_shared_chalgwyn_flow_state` | scripted effect | `flow_move`, *A Spring That Does Not Run Thin* | below 30 it takes away every season and the clear spirit, gives the spirit *The Spring Runs Thin* and, once a year, fires event 1; above 70 it gives *The Spring Runs Clear* unless a season stands; each spirit also cancels itself when the Flow comes back across 35 (thin) or 65 (clear) |
| `zin_shared_chalgwyn_season_<key>` (twelve), `season_make_room`, `season_clear_timed`, trigger `season_runs` | scripted effects and a trigger | focuses, events 4 and 5, the decision *Buy a Stone and Keep It Shut* | unless the spring runs thin, a season clears the clear spirit and every other season, gives its timed spirit and schedules the hidden event 7 for the day after it ends (section Balance pass of 9 November 2026) |
| `zin_shared_chalgwyn_honoured` | scripted effect | the decision *Honour the Spring* | Flow +10, a further +5 once the springs are tended, a further +5 once the great honouring is held, Favour +5 |
| `zin_shared_chalgwyn_trappers_come` | scripted effect | the decision family *Ward the Trapline* | the Flow falls by 20, or by 10 with thorn hedges or watchers, or by 5 behind the Green Wall |
| `zin_shared_chalgwyn_speech_friends`, `zin_shared_chalgwyn_loaf_friends` | scripted effects | focuses, events, decisions | both-way opinion with the realm's friends: Sulbael Aenor, Safeton, Dunelaeth; Halgloch Fearno, Austklev (speech only); Welce-Gwit Gunwyn, Girdon, Saopon; Bethu-Lun Gunwyn, Girdon (speech only); Aelisiel Worshipdom, Magical Forest, Herrodon; Suyotamo Enhis Is Rond, Howan (the speech); the loaf goes only to Aenor and Safeton, Girdon, Gunwyn and Saopon, the Worshipdom and Enhis Is Rond |
| triggers | `is_hostile`, `is_outward`, `is_vassal`, `is_trader`, `spring_thin` (Flow below 30), `spring_clear` (above 70), `grove_pleased` (Favour above 49) | | read by `allow_branch`, `ai` and event options |

**How the Flow moves.** It rises by honouring (the decision, the first honouring, tending by name, the great honouring, the remedy for a thin spring), by wards that keep the trapline cold, and by Favour spent well.
It falls when the axe is sold (*Timber by Leave* −10, *A Warrant for the Axe* −5, *The Trappers' Toll* −10), when a keeper buys and keeps a bled stone (−15), when pilgrims walk the spring (Aelisiel, with the Flow at 60 or less) and every time trappers come (the decisions lane calls `trappers_come`).
**What it does.** Below 30 the spirit *The Spring Runs Thin* (−10% calm, −10% authority gain, −10% defence at home) and a crisis event with three answers; above 70 *The Spring Runs Clear* (+10% calm, +10% authority gain).
The thin spirit and the clear spirit are never held together and share one place with the seasons (the twelve timed spirits): see *Spirits and their lifecycle*.
**Favour.** It is earned by the share of the harvest, the roll, the circle, honouring and the green pharmacy, and spent on the grove's gifts: the host fed for half a year, the boon asked at dawn (30), the grove returned (10), the remedy (10).
Both variables show in the tooltips of the focuses that move them; the decisions lane draws the two meters in the decision category header.

### Spirits and their lifecycle

A realm holds at most **three spirits made by the tree** at once, lasting and timed together: two lasting chains (the keepers' rule and the grove's standing) and one place that the spring state and the seasons share. Timed spirits last half a year or a year and are renewed only by decisions or by taking another focus.

| Slot | Stage 1 | Stage 2 | Made by |
| --- | --- | --- | --- |
| Spring state and seasons (one place) | `spring_runs_thin` or `spring_runs_clear` (never both), or one season in the clear spirit's place | the other, as the Flow crosses 30 or 70; a season while the spring is not thin | `flow_state`; the twelve `season_<key>` effects |
| Keepers' rule | `eldest_keeper` (+10% authority gain, +5% calm) or `keepers_circle` (+10% calm), exclusive | `eldest_keeper_2` (+15% authority gain, +10% calm) or `keepers_circle_2` (+10% calm, +5% authority gain, +5% research speed) | *The Eldest Keeper* or *The Circle of Keepers*; *The Spring Answers* swaps (needs the Flow above 59 and Favour above 39) |
| The grove's standing | `groves_gift` (−10% supply use, +5% calm) | `thorn_grove` (+25% defence at home, −10% supply use), `open_grove` (+20% trade opinion, +5% research speed, +5% calm) or `deep_spring` (+15% calm, +10% authority gain, +10% defence at home), exclusive | *The Grove Returns*; the three convergence focuses swap |

Timed or event-given spirits: `the_quiet_year` (365 days), `thorn_hedge` (365), `watchers_awake`, `warned_road`, `the_grove_feeds`, `tongue_kept`, `strangers_named`, `tarn_under_ice` (Halgloch), `rain_counted` (Suyotamo), `kind_winter` and `green_paths` (the boon, one of them), all 182 days, and `caged_stone` (365, from event 5).
A season takes the place of the clear spirit and of any other season; none is given while the spring runs thin; when the Flow falls below 30 they are all withdrawn; a hidden event the day after a season ends gives the clear spirit back when the Flow is above 70. The seasons therefore never overlap one another or the spring state, and none is renewed by the tree.

## Branches

| Br. | Branch | Rows | Opens | Focuses | Realm variants | Role |
| --- | --- | --- | --- | ---: | ---: | --- |
| - | Trunk: the keeping, silence or share, the ring, the first honouring | 0 to 3 | start | 5 | 0 | the mechanic is set; the first fork; the Honour decision opens |
| A | Keepers of the Spring | 4 to 9 | all | 9 | 3 | politics and the Flow: the rule of the keepers |
| B | Grove's Favour | 4 to 9 | all | 9 | 1 | the economy of the grove and Favour |
| C | Wards against Trappers | 4 to 10 | all | 9 | 4 (Halgloch, Bethu-Lun) | defence, claims, the cost of trappers |
| D | Wild Speech | 4 to 8 | all | 6 | 4, plus 3 outward and 1 hostile | diplomacy and magic; the Wardens' Loaf and the Gektor stones |
| - | Convergence: the Deep Spring, the Wall of Thorn, the Open Grove, the last honouring | 12 to 14 | A, B and the matching ward or speech | 4 | 0 | what the grove becomes |

Totals: 5 + 9 + 3 + 9 + 1 + 9 + 4 + 6 + 3 + 1 + 4 + 4 = 58 focuses.
A realm sees the trunk (5), the four shared branches (33), the convergence (4), the three outward or the one hostile focus of the speech branch, and its own variants: 47 for Sulbael, Welce-Gwit, Aelisiel and Suyotamo, 45 for Halgloch and Bethu-Lun.
Every hidden variant hangs off the shared spine as a side payoff and no spine focus needs a hidden one, so a realm never sees a gap.

### Route plans

**Trunk.** *The Keeping of the Spring* sets the two variables and explains them.
The first fork is *Water and Silence* (Flow +15, a quiet year, flag `way_silence`: the hostile groves' choice) or *A Share of the Harvest* (Favour +15, 50 authority, a road, flag `way_share`: the traders').
*The Ring of Living Trees* (a fort at the capital) and *The First Honouring* (opens the decision *Honour the Spring*) close the trunk before the four branches split.

**A. Keepers of the Spring.** *The Water Roll* (the Sofachoen) writes every spring down.
The fork is the rule: *The Eldest Keeper* (one voice, quick, `eldest_keeper`) or *The Circle of Keepers* (a council that speaks three times round, `keepers_circle`).
Each has its own step, *The Staff Is Carried* (the bounds walked: Flow +10) or *The Circle Sits* (Favour +10, 75 authority), and both meet in *Springs Tended by Name* (Flow +15, a high road, flag `springs_tended`).
From there *A Remedy for a Thin Spring* is a recovery focus that can only be taken when the Flow is below 50 and costs 10 Favour for 25 Flow, *The Great Honouring* (flag `honour_the_spring_great`, event 3) is the yearly feast and *The Spring Answers* is the capstone that lifts the keepers' spirit to stage 2.
The variants are the realm's relation to its overlord or neighbours: Sulbael's charter with Aenor (a guarantee and an opinion), Aelisiel's understanding with the hostel-keepers of the Zilin road, Welce-Gwit's seat for the river wardens.

**B. Grove's Favour.** *What the Grove Returns* opens Favour.
The fork is the gift: *Fruit and Healing* (Favour +20, calm; the green pharmacy, a research bonus) or *Timber by Leave* (a workshop, 75 authority, the Flow −10; a warrant for the axe, 100 authority and the Flow −5).
Both lines meet in *The Grove Feeds the Host* (a half-year of −15% supply use, which needs Favour above 24).
Then two ways to spend Favour: *Ask a Boon of the Grove* (event 4: nothing, a kind winter, paths that run the host's way, or sight of what is coming, each for 30 Favour) or *Thorn-Bows* (300 bows and a research bonus).
*The Grove Returns* (the Flow above 49, Favour above 39) gives `groves_gift`, which the convergence reshapes.
Suyotamo's variant is the Rain Count, which gives it a flag, a half-year spirit and a lift of both variables in place of a single spring.

**C. Wards against Trappers.** *A Trapline in the Grove* opens the decision family and fires event 2 (cut the snares down, hang them on the road, or follow the line).
The first fork is the ward: *Thorn Hedges* (two forts, a walls research bonus, a year of `thorn_hedge`) or *Watchers in the Branches* (200 bows, experience, half a year of `watchers_awake`).
*The Axe and the Snare* sharpens the decisions (flag `trapline_hard`).
The second fork is the answer: *The Warning Road* (the hostile groves': will to war, experience, the Flow +10, a half-year of `warned_road`) or *The Trappers' Toll* (100 authority, the Flow −10, a high road).
*Wardens of the Edge* (two forts, experience, flag `wardens`), *The Axe Driven Back* (experience, levies, and the Flow +10 for a hostile realm or Favour +10 for the others) and *The Green Wall* (a fort at the capital, a wards research bonus, flag `green_wall`, the Flow +10) follow.
Halgloch adds the winter: *The Tarn under Ice* and *The Naepu Watch*.
Bethu-Lun adds its grievance: *The Quiet Valley* (the hollow ground of a bled spring) and *Free the Stones* (claims on Sempos, Gektor's household), which is the only claim in the tree and the only way one of these realms may go to war.

**D. Wild Speech.** *The Wild Speech* (Haelosh) opens the decision family *Send a Speaker*.
The fork is *Speakers Abroad* (both-way opinion with the realm's friends, 75 authority: the outward groves') or *The Tongue Kept at Home* (a half-year of `tongue_kept`, the Flow +15: the hostile groves').
*The Speaking Stones* (a wards research bonus, Favour +10), *The Spring Speaks Back* (a clear spring gives Favour, a thin one a warning and 15 Flow) and *The Green Embassy* (a house in every kind court) are the spine.
The outward realms add *The Wardens' Loaf* (opens the decision family, opinion with the friends) and a fork between *A Stone at the Stall* (event 5, opens the Gektor decisions) and *No Stone in the Grove* (Favour +20, the Flow +10, the family closed, Gektor's households cooler).
The hostile realms add *The Spirits Name the Stranger* (experience, half a year of `strangers_named`).
Sulbael sends a keeper to the Oath Moot (event 6 to the Aenor realm at Parim), Welce-Gwit opens the wet road (a high road at the capital and in one more state), Aelisiel receives the pilgrims, Suyotamo guides the Wide Mountains.

**Convergence.** *The Spring Answers* and *The Grove Returns* are both required, plus one more: *The Green Wall* for *The Wall of Thorn* (+25% defence at home), *The Green Embassy* for *The Open Grove* (+20% trade opinion), nothing more for *The Deep Spring* (+15% calm).
The three are exclusive and each swaps `groves_gift` for its own spirit.
*A Spring That Does Not Run Thin* needs one of them, the Flow above 74 and Favour above 49, takes 140 days, sets the Flow to 100 and gives each realm its own last payoff from the flags of its variants (Sulbael: Aenor's opinion and 100 authority; Halgloch: a fort and experience; Welce-Gwit: a road and Gunwyn's opinion; Bethu-Lun: experience and will to war; Aelisiel: the Worshipdom's opinion and calm; Suyotamo: Enhis Is Rond's opinion and a road).

## Events

Namespace `zin_shared_chalgwyn`; ids 1 to 6, and a hidden id 7 (`season_ends`) that only runs `flow_state` when a season has ended; the first option is the default after thirty days.

| n | Key | Fired by | Picture | Options (effects; AI) |
| ---: | --- | --- | --- | --- |
| 1 | `the_spring_runs_thin` | `flow_state` when the Flow first falls below 30 (once per year) | `generic_wilds` | **Sit by the spring and wait for it.** (Flow +5; AI 30)<br>**Send for the oldest keeper of the grove.** (Favour -10; Flow +15; authority -25; if is_outward: call loaf_friends; AI 50; x2 grove_pleased)<br>**Blame the trappers and call out the wardens.** (will +0.05; Flow +5; army xp +5; flag trappers_blamed; AI 20; x3 is_hostile) |
| 2 | `a_trapline_in_the_grove` | *A Trapline in the Grove* | `generic_wilds` | **Cut the snares down and say nothing.** (Flow +5; AI 30)<br>**Hang the snares on the road with a bundle of thorns.** (flag warned; will +0.05; calm -0.05; AI 25; x3 is_hostile)<br>**Follow the line back to the man who set it.** (army xp +10; Flow +10; authority -25; flag trapper_named; if Bethu-Lun: will +0.05; flag line_led_to_corogon; if Sulbael: authority +25; if Halgloch: army xp +5; AI 25; x2 is_vassal) |
| 3 | `the_great_honouring` | *The Great Honouring* | `hermitage` | **Keep the honouring within the grove.** (Flow +15; AI 40; x3 is_hostile)<br>**Let the neighbours stand at the edge of the pool.** (Flow +5; Favour +10; if is_outward: call speech_friends; AI 40; x3 is_outward)<br>**Open the grove for a day to every pilgrim on the road.** (Favour +15; Flow -5; authority +50; AI 20) |
| 4 | `the_boon_asked` | *Ask a Boon of the Grove* | `generic_wilds` | **Ask nothing, and thank the grove for the year.** (Favour +10; AI 20)<br>**Ask for a kind winter.** (while the spring does not run thin: Favour -30, season kind_winter 182d; AI 30; x2 flow < 50)<br>**Ask for the paths to run the way the host is going.** (while the spring does not run thin: Favour -30, season green_paths 182d; AI 30; x2 at war)<br>**Ask what is coming down the road.** (Favour -30; army xp +10; res zin_cat_beacons x1; AI 20) |
| 5 | `a_stone_in_the_market` | *A Stone at the Stall* | `leren_envoys` | **Thank the factor and walk on.** (Flow -5; AI 15)<br>**Buy the stone and break it at the spring.** (authority -50; Flow +20; Favour +15; flag stones_freed; if Sempos exists: opinion Sempos stone_sold both; AI 50; x2 is_trader)<br>**Buy the stone and keep it shut in the warden-house.** (authority -25; Flow -15; Favour -10; season caged_stone 365d (none while the spring runs thin); flag stone_kept; if Sempos exists: opinion Sempos stone_sold both; AI 10; x5 at war)<br>**Take the stone from the stall and say nothing about the price.** (Flow +10; Favour +5; flag stone_taken; if Sempos exists: opinion Sempos stone_taken both; AI 5) |
| 6 | `a_keeper_at_parim` | *A Keeper at Parim* (to the Aenor realm that holds Parim; FROM is Sulbael) | `generic_court` | **Give her the bench and leave the bowl alone.** (if FROM exists: opinion FROM keeper_at_court both; AI 50)<br>**Pour the bowl into the fountain of the court.** (calm +0.05; authority -25; if FROM exists: opinion FROM keeper_at_court both; FROM: Favour +10; authority +25; AI 30; x2 zin_rules_is_historical)<br>**Ask her to wait in the antechamber with the other petitioners.** (authority +25; if FROM exists: FROM: calm -0.05; AI 20) |

Every picture is an ungated catalogue picture.

### Opinion modifiers

| Key | Name | Value | Used by |
| --- | --- | ---: | --- |
| `loaf_at_the_flood` | A Loaf at the Flood | 15 | the loaf, the ford wardens, the Hermit's Leave |
| `wild_speech_heard` | The Wild Speech Heard | 20 | speakers, the embassy, the wet road, the guides, the pilgrims |
| `keeper_at_court` | A Keeper at Court | 15 | event 6 |
| `charter_of_the_wood` | The Charter of the Wood | 25 | the charter and the last honouring (Sulbael, Aenor) |
| `stone_sold` | A Stone Sold | 15 | event 5 (Sempos) |
| `stone_refused` | No Stones Bought | -20 | No Stone in the Grove (Sempos) |
| `stone_taken` | A Stone Taken Unpaid | -40 | event 5 and Free the Stones (Sempos) |

## Decision families

The compiler writes no decisions.
Each family below is opened by a country flag the tree sets and sharpened by later flags; the decisions lane builds the decisions from this table.
Costs are authority (political power) unless stated; every value is a multiple of 5 and every repeatable decision has a cooldown so that the variables cannot be farmed.

| Family | Opened by (flag) | Sharpened by (flag) | Decision | What it does | Cost | Cooldown | AI use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Honour the Spring** | `zin_shared_chalgwyn_honour_the_spring_open` (*The First Honouring*) | `springs_tended` (*Springs Tended by Name*), `honour_the_spring_great` (*The Great Honouring*), `spring_secure` (*A Spring That Does Not Run Thin*) | Honour the Spring | runs `zin_shared_chalgwyn_honoured` (Flow +10, +5 more with `springs_tended`, +5 more with `honour_the_spring_great`, Favour +5); visible while the Flow is below 100 | 25, or 10 once `spring_secure` is set | 90 days | when the Flow is below 70 and authority is at least 50; ×3 while the spring is thin |
| | | | Sit with the Thin Spring | available only while the Flow is below 50; Flow +20, Favour −10 | 10 Favour and 25 | 180 days | only when thin |
| **Ward the Trapline** | `trapline_open` (*A Trapline in the Grove*) | `trapline_hard` (*The Axe and the Snare*), `wardens` (*Wardens of the Edge*), `green_wall` (*The Green Wall*); `hedged`, `watchers` | The Season of Snares (a timed mission, 90 days, restarted 120 days after it ends) | success: meet the trappers at the road (10 authority; 25 with `trapline_hard`; the wardens' huts make it free); failure on timeout: `zin_shared_chalgwyn_trappers_come` | 10 or 25 | 120 days | always met when affordable |
| | | | Send the Wardens to the Road (needs `wardens`) | army experience +5, Flow +5 | 50 | 120 days | when at war, or after a failed season |
| **Buy a Stone from Gektor** (outward realms only) | `gektor_stone_open` (*A Stone at the Stall*) | `stones_freed`, `stone_kept`, `stone_taken` (event 5); `stones_refused` closes the family | Buy a Stone and Break It at the Spring | Flow +20, Favour +15, opinion of Sempos +15 | 50 | 180 days | traders when the Flow is below 80 and authority is at least 75; vassals rarely |
| | | | Buy a Stone and Keep It Shut | a year of `caged_stone` (+25% defence, −5% calm) in the place of the clear water and any other season, none while the spring runs thin, Flow −15, Favour −10 | 25 | 180 days | only at war |
| **The Wardens' Loaf** (outward realms only) | `wardens_loaf_open` (*The Wardens' Loaf*) | `ford_wardens`, `hermits_leave`, `charter` (the variants) | Send the Wardens' Loaf | runs `zin_shared_chalgwyn_loaf_friends` (+15 opinion each way with the realm's friends), Favour +5 | 25 | 120 days | vassals to the overlord each year; traders to the nearest great realm |
| | | | A Loaf for the High Table (vassals: `is_subject` inside `available`) | the overlord's opinion +20 | 25 | 180 days | vassals only |
| **Send a Speaker** | `speakers_open` (*The Wild Speech*) | `speakers_abroad` or `tongue_home` (the fork), `green_embassy` (*The Green Embassy*) | Send a Speaker (needs `speakers_abroad`) | runs `zin_shared_chalgwyn_speech_friends` (+20 opinion each way), Favour +5; with `green_embassy` the speaker reaches the second ring of friends | 25 | 90 days | outward realms; hostile realms never |
| | | | Speak to the Spring (needs `tongue_home`) | Favour +10, Flow +5 | 25 | 90 days | hostile realms |

The drain is the decisions lane's: the tree never reduces the Flow on a timer, and a realm with no `trapline_open` flag loses nothing until it takes the first ward, so the mission must start from that flag and never before it.
The decisions are shown in a single category whose header shows the Flow and Favour as two bars (the thin and clear thresholds marked), and a category picture only if the category stays simple (a description, the ordinary decisions above and a basic value table).

## AI notes

Every focus carries `ai` (base and modifiers); the weights are a first proposal and the probability auditor's audit-patch-compare cycle has not run.

- **H (Halgloch, Bethu-Lun)**: isolated and hostile. They prefer *Water and Silence* (×3), *The Eldest Keeper* (×2), *Fruit and Healing* (×2), *Timber by Leave* (×0.2), thorn-bows (×2), the wards (*A Trapline* ×2, *The Warning Road* ×3, *The Trappers' Toll* ×0.2), *The Tongue Kept at Home* (×3), *Speakers Abroad* (×0.1) and *The Wall of Thorn* (×3). They never see the Wardens' Loaf or the Gektor stones, and the tree sets no alliance, guarantee or faction for them. Bethu-Lun's only war is the claim from *Free the Stones* (×2 after event 2's third option sets `line_led_to_corogon`).
- **T (Welce-Gwit, Suyotamo)**: guides and traders. They share the outward preferences of the vassals (*A Share of the Harvest* ×3, *Timber by Leave* ×2, *Speakers Abroad* ×3, *The Trappers' Toll* ×3, *The Open Grove* ×3) and add *The Circle of Keepers* (×2), *Watchers in the Branches* (×1.5), *A Stone at the Stall* (×2) and event 5's buy-and-break option (×2). Two AI strategies: Welce-Gwit befriends Gunwyn (20), Suyotamo befriends Enhis Is Rond (20).
- **V (Sulbael, Aelisiel)**: they answer their overlord only in their own region. They share the outward preferences above and add the circle (×2), *No Stone in the Grove* (×2), *Thorn Hedges* (×2), the follow-the-line option of event 2 (×2) and the historical option of event 6 (×2 when `zin_rules_is_historical`).
- **Weighting by state:** *A Remedy for a Thin Spring* ×3 while the spring is thin; *The Deep Spring* ×3 while thin; *Ask a Boon of the Grove* ×2 with Favour above 49; *The Axe Driven Back* ×2 at war; the boon options by need (a kind winter ×2 below Flow 50, paths ×2 at war).
- No focus is weighted whose premise cannot happen: variants are hidden for other realms, the remedy cannot be taken above Flow 49, and *The Spring Answers*, *The Grove Returns* and the last honouring are gated by the variables the AI can raise.

## Reward variety

| Kind | Where |
| --- | --- |
| Lasting spirits with a lifecycle | the spring state; the keepers' rule (2 stages); the grove's standing (2 stages) |
| Timed spirits | the quiet year, hedge, watchers, warned road, grove feeds, tongue kept, strangers named, tarn, rain, kind winter, green paths, caged stone |
| Buildings | forts at the capital and in random states (trunk, C, Halgloch, the Wall of Thorn); a workshop (*Timber by Leave*); high roads (*A Share of the Harvest*, *Springs Tended by Name*, *A Warrant for the Axe*, the toll, the feeding of the host, the wet road, the guides) |
| Research | walls (hedges), bows (watchers, thorn-bows), wards (Green Wall, speaking stones), scholarship (pharmacy, wild speech), beacons (boon) |
| Equipment | 300 and 200 thorn-bows (`zin_bows_equipment`) |
| Claims | Bethu-Lun on Sempos (*Free the Stones*), the only claim of the tree |
| Opinion and guarantees | the seven modifiers; Aenor guarantees Sulbael (*The Charter of the Wood*) |
| Variable moves | the Flow and Favour, through two scripted effects, in 42 of the 58 focuses and in 6 events |
| Flags that open decisions | 5 families, 18 sharpening flags |
| Events with real options | 6 events with 3 or 4 options each |
| Politics | `wild` popularity (the trunk, the rule, the speech); *The Eldest Keeper* or *The Circle of Keepers* as the form of rule |

## Exploit review

- **Variables.** Every change goes through `flow_move` or `favour_move`, which clamp to 0 to 100; steps are multiples of 5; the one `set` after the root is the last honouring (Flow 100, once).
- **Spirits.** Two lasting chains and one place for the spring state and the seasons, so three at most; the thin and the clear spirits cancel themselves across 35 and 65 so they do not flap; timed spirits are at most a year, take the place of one another and the clear water, and no focus renews them.
- **Repeated rewards.** Every focus is one-time; the boon and the stone are events from one focus each; the recovery focus costs Favour and only opens below Flow 50, so it cannot be used to farm the Flow; the decisions are priced and have cooldowns.
- **Equipment.** 300 and 200 bows in two different branches (500 at most); the trapline and bow focuses are one-time.
- **Claims and wars.** One claim (Sempos, one state, no core and no war goal); the AI of Bethu-Lun may use it, which is intended, and no other realm of the tree can declare through it.
- **Guarantee.** Aenor's guarantee of Sulbael is given once; if Aenor is also the overlord it adds nothing.
- **Route switching.** The forks (silence or share, eldest or circle, fruit or timber, hedge or watchers, warning or toll, abroad or home, stone or no stone, and the three-way end) are exclusive, so a realm cannot collect both sides; the Flow gains of the sides are equal at 10 to 15 and the costs differ (timber costs Flow, silence costs friends).
- **Stranding.** The convergence needs *The Spring Answers* (Flow above 59, Favour above 39) and *The Grove Returns* (Flow above 49, Favour above 39); both variables recover through the honouring decisions and the remedy, so a realm that let the spring run thin can still go on.

## Route coverage

| Required route (brief, K94) | Implemented | Status | Notes |
| --- | --- | --- | --- |
| Keepers of the Spring | A (9 focuses and 3 variants) | implemented | the rule of the keepers, the Flow, honouring |
| Grove's Favour | B (9 and 1) | implemented | Favour earned and spent; the grove's standing spirit |
| Wards against Trappers | C (9 and 4) | implemented | the hostile groves' wards in full; one claim |
| Wild Speech | D (6 and 4 outward, 1 hostile, 4 variants) | implemented | a diplomatic and magical asset |
| Mechanic: Spring's Flow and Favour | the two variables and seven effects | implemented | visible in tooltips; the thin crisis is an event |
| Vassal and trader outward options | the Wardens' Loaf, the Gektor stone, speakers | implemented | hidden for the hostile realms |
| Hostile realms get the wards | C, *The Spirits Name the Stranger*, Halgloch and Bethu-Lun variants | implemented | |
| Decision families: Honour the Spring; Buy a Stone from Gektor; the Wardens' Loaf; Ward the Trapline | the flags above | implemented in flags; the decisions lane builds the decisions | a fifth family, *Send a Speaker*, was added for the Wild Speech |
| Capstone that changes play | the three-way end and the last honouring | implemented | |

## Names coined

Four Haelosh names, compounded from the lexicon of the Grove Speech (`languages.json`: spring *sofaen*, bark *choen*, song *chaelo*, thorn *chalo*, wall *henoch*, low *wolen*; compounds are closed, the first part is in its bound form, and a consonant meeting a consonant takes an *a*), none present in `docs/design/world_names.json`, the vault or the language file:

| Name | Haelosh gloss | Used for |
| --- | --- | --- |
| **Sofachoen** | spring-bark | the Water Roll, a strip of living bark with a tie for each spring (*The Water Roll*) |
| **Sofachaelo** | spring-song | the yearly honouring (*The Great Honouring*) |
| **Chalahenoch** | thorn-wall | the Green Wall (*The Green Wall*) |
| **Wolasofaen** | low-spring | the Deep Spring (*The Deep Spring*) |

Used and not coined: **Haelosh**, the endonym of the Grove Speech (*The Wild Speech*).
The place and institution names of the tree (the Water Roll, the Circle of Keepers, the Wall of Thorn, the wet road, the quiet valley) are plain English descriptions in the voice of the accepted style, not names in the Chalgwyn tongue.

## Icons

All icons are catalogue keys; none is new.
Keys that hint at the secret (`necklace_deep`, `mask_veiled`, `throne_ashen`, `eastern_throne`) and the keys of the Houses and the Deliverer are not used.
Palettes by branch for the plates: the trunk moss green and old gold; A deep forest green and bronze; B autumn red, gold and orchard; C thorn black-green, iron and winter blue; D pale silver and lake blue; the convergence deep teal, thorn green and open sky.
The plate subjects are in `tools/content/data/focus_art_subjects_kinds_a/chalgwyn.json`.

## Focuses

### Trunk

| Key | Name | Needs | Excl. | x,y | Days | Icon | Gate | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `the_keeping_of_the_spring` | The Keeping of the Spring | - | - | 19,0 | 35 | `forest_ancient` | - | flow = 60; favour = 20; flag keeping; tooltip; tooltip | 100 |
| `water_and_silence` | Water and Silence | the_keeping_of_the_spring | a_share_of_the_harvest | 18,1 | 35 | `mirror_rain` | - | Flow +15; flag way_silence; season the_quiet_year 365d; wild +0.05 | 30; x3 is_hostile; x0.5 is_outward |
| `a_share_of_the_harvest` | A Share of the Harvest | the_keeping_of_the_spring | water_and_silence | 20,1 | 35 | `granary` | - | Favour +15; flag way_share; authority +50; bld infrastructure @random_owned | 30; x3 is_outward; x0.3 is_hostile |
| `the_ring_of_living_trees` | The Ring of Living Trees | water_and_silence/a_share_of_the_harvest | - | 19,2 | 70 | `tree_silver` | - | bld bunker @capital; Flow +10; Favour +5 | 60 |
| `the_first_honouring` | The First Honouring | the_ring_of_living_trees | - | 19,3 | 35 | `lantern_chain` | - | flag honour_the_spring_open; Flow +10; tooltip | 70 |

### A. Keepers of the Spring

| Key | Name | Needs | Excl. | x,y | Days | Icon | Gate | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `the_water_roll` | The Water Roll | the_first_honouring | - | 18,4 | 35 | `scroll_sealed` | - | authority +50; Favour +10; flag water_roll | 50 |
| `the_eldest_keeper` | The Eldest Keeper | the_water_roll | the_circle_of_keepers | 17,5 | 35 | `warden_crown` | - | spirit eldest_keeper; wild +0.10; flag rule_eldest | 30; x2 is_hostile; x0.5 is_trader; x2 zin_rules_is_historical |
| `the_circle_of_keepers` | The Circle of Keepers | the_water_roll | the_eldest_keeper | 19,5 | 35 | `council_table` | - | spirit keepers_circle; wild +0.10; flag rule_circle | 30; x2 is_trader; x2 is_vassal; x0.5 is_hostile |
| `the_staff_is_carried` | The Staff Is Carried | the_eldest_keeper | - | 17,6 | 35 | `staff_arcane` | - | Flow +10; Favour +5; authority +50; flag bounds_walked | 40 |
| `the_circle_sits` | The Circle Sits | the_circle_of_keepers | - | 19,6 | 35 | `elven_council` | - | Favour +10; authority +75; flag circle_sat | 40 |
| `springs_tended_by_name` | Springs Tended by Name | the_staff_is_carried/the_circle_sits | - | 18,7 | 70 | `river_ford` | - | Flow +15; bld infrastructure @random_owned; flag springs_tended; tooltip | 50 |
| `a_remedy_for_a_thin_spring` | A Remedy for a Thin Spring | springs_tended_by_name | - | 14,8 | 35 | `healer_herbs` | avail: flow < 50 | Favour -10; Flow +25; tooltip | 80; x3 spring_thin |
| `the_great_honouring` | The Great Honouring | springs_tended_by_name | - | 22,8 | 70 | `gala_sun` | - | flag honour_the_spring_great; event the_great_honouring; tooltip | 40 |
| `the_spring_answers` | The Spring Answers | the_great_honouring | - | 22,9 | 105 | `white_deer` | avail: flow > 59 and favour > 39 | if spirit eldest_keeper: spirit eldest_keeper to eldest_keeper_2 else: if spirit keepers_circle: spirit keepers_circle to keepers_circle_2; Favour +15; flag spring_answers; tooltip | 40 |
| `the_charter_of_the_wood` | The Charter of the Wood | springs_tended_by_name | - | 16,8 | 70 | `charter_old` | allow: Sulbael | if Aenor exists: opinion Aenor charter_of_the_wood both; Aenor: guarantee ROOT; Favour +10; authority +50; flag charter | 50; x2 zin_rules_is_historical |
| `the_hermits_leave` | The Hermit's Leave | springs_tended_by_name | - | 18,8 | 70 | `hermitage_hills` | allow: Aelisiel | if Worshipdom exists: opinion Worshipdom loaf_at_the_flood both; Flow +10; Favour +5; flag hermits_leave | 50 |
| `the_wardens_at_the_ford` | The Wardens at the Ford | springs_tended_by_name | - | 20,8 | 70 | `grey_ford` | allow: Welce-Gwit | if Girdon exists: opinion Girdon loaf_at_the_flood both; if Gunwyn exists: opinion Gunwyn loaf_at_the_flood both; if Saopon exists: opinion Saopon loaf_at_the_flood both; Favour +10; flag ford_wardens | 50 |

### B. Grove's Favour

| Key | Name | Needs | Excl. | x,y | Days | Icon | Gate | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `what_the_grove_returns` | What the Grove Returns | the_first_honouring | - | 26,4 | 35 | `book_lore` | - | Favour +10; flag favour_known; tooltip | 45 |
| `fruit_and_healing` | Fruit and Healing | what_the_grove_returns | timber_by_leave | 25,5 | 70 | `sun_flowers` | - | Favour +20; Flow +5; calm +0.05 | 30; x2 is_hostile; x0.5 is_outward |
| `timber_by_leave` | Timber by Leave | what_the_grove_returns | fruit_and_healing | 27,5 | 70 | `timber_mill` | - | bld industrial_complex @capital; authority +75; Flow -10; Favour -5; flag timber_leave | 15; x0.2 is_hostile; x2 is_outward |
| `the_green_pharmacy` | The Green Pharmacy | fruit_and_healing | - | 25,6 | 70 | `mushroom_grove` | - | res zin_cat_scholarship x1; Favour +10; authority +50; flag pharmacy | 30 |
| `a_warrant_for_the_axe` | A Warrant for the Axe | timber_by_leave | - | 27,6 | 35 | `seal_wax` | - | authority +100; Flow -5; bld infrastructure @random_owned; flag warrants | 20; x2 is_outward |
| `the_grove_feeds_the_host` | The Grove Feeds the Host | the_green_pharmacy/a_warrant_for_the_axe | - | 26,7 | 70 | `caravan` | avail: favour > 24 | Favour -10; season the_grove_feeds 182d; bld infrastructure @random_owned; tooltip | 35 |
| `ask_a_boon_of_the_grove` | Ask a Boon of the Grove | the_grove_feeds_the_host | - | 24,8 | 35 | `bracelet_seal` | avail: favour > 29 | event the_boon_asked; tooltip | 30; x2 grove_pleased |
| `thorn_bows_from_the_grove` | Thorn-Bows | the_grove_feeds_the_host | - | 26,8 | 70 | `elven_bow` | - | 300 zin_bows_equipment; res zin_cat_bows x1; Favour -5; flag thorn_bows | 30; x2 is_hostile |
| `the_grove_returns` | The Grove Returns | ask_a_boon_of_the_grove/thorn_bows_from_the_grove | - | 25,9 | 70 | `kilinti_grove` | avail: favour > 39 and flow > 49 | spirit groves_gift; Favour -10; flag groves_gift; tooltip | 40 |
| `the_rain_count` | The Rain Count | the_grove_feeds_the_host | - | 28,8 | 70 | `storm_sea` | allow: Suyotamo | flag rain_counted; Flow +10; Favour +10; season rain_counted 182d | 50 |

### C. Wards against Trappers

| Key | Name | Needs | Excl. | x,y | Days | Icon | Gate | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `a_trapline_in_the_grove` | A Trapline in the Grove | the_first_honouring | - | 32,4 | 35 | `scout_lantern` | - | flag trapline_open; event a_trapline_in_the_grove; tooltip | 60; x2 is_hostile |
| `thorn_hedges` | Thorn Hedges | a_trapline_in_the_grove | watchers_in_the_branches | 31,5 | 70 | `fort_wall` | - | bld bunker @capital; bld bunker @random_owned; res zin_cat_walls x1; season thorn_hedge 365d; flag hedged | 30; x1.5 is_hostile; x2 is_vassal |
| `watchers_in_the_branches` | Watchers in the Branches | a_trapline_in_the_grove | thorn_hedges | 33,5 | 70 | `ranger_cloak` | - | 200 zin_bows_equipment; army xp +10; res zin_cat_bows x1; season watchers_awake 182d; flag watchers | 30; x1.5 is_hostile; x1.5 is_trader |
| `the_axe_and_the_snare` | The Axe and the Snare | thorn_hedges/watchers_in_the_branches | - | 32,6 | 35 | `eye_watchful` | - | flag trapline_hard; authority +50; tooltip | 40 |
| `the_warning_road` | The Warning Road | the_axe_and_the_snare | the_trappers_toll | 33,7 | 35 | `beacon` | - | will +0.05; army xp +10; Flow +10; season warned_road 182d; flag warned | 30; x3 is_hostile; x0.3 is_outward |
| `the_trappers_toll` | The Trappers' Toll | the_axe_and_the_snare | the_warning_road | 31,7 | 35 | `toll_house` | - | authority +100; Flow -10; bld infrastructure @random_owned; flag toll_taken | 15; x3 is_outward; x0.2 is_hostile |
| `wardens_of_the_edge` | Wardens of the Edge | the_warning_road/the_trappers_toll | - | 32,8 | 70 | `pass_fort` | - | bld bunker @random_owned; bld bunker @random_owned; army xp +15; flag wardens; tooltip | 40 |
| `the_axe_driven_back` | The Axe Driven Back | wardens_of_the_edge | - | 32,9 | 70 | `sword_shield` | - | army xp +15; levies +2000; if is_hostile: Flow +10 else: Favour +10 | 30; x2 at war |
| `the_green_wall` | The Green Wall | the_axe_driven_back | - | 32,10 | 105 | `ward_circle` | - | bld bunker @capital; res zin_cat_wards x1; flag green_wall; Flow +10; tooltip | 40 |
| `the_tarn_under_ice` | The Tarn Under Ice | wardens_of_the_edge | - | 30,9 | 70 | `ice_field` | allow: Halgloch | season tarn_under_ice 182d; bld bunker @capital; Flow +10; flag tarn_ice | 60 |
| `the_naepu_watch` | The Naepu Watch | the_tarn_under_ice | - | 30,10 | 70 | `snow_peak` | allow: Halgloch | bld bunker @random_owned; army xp +10; Favour +10; flag naepu_watch | 40 |
| `the_quiet_valley` | The Quiet Valley | wardens_of_the_edge | - | 34,9 | 70 | `glyph_fading` | allow: Bethu-Lun | will +0.10; Favour +5; flag valley_seen; tooltip | 60 |
| `free_the_stones` | Free the Stones | the_quiet_valley | - | 34,10 | 70 | `crystal_green` | allow: Bethu-Lun | if Sempos exists: claims on Sempos; opinion Sempos stone_taken; army xp +10; flag free_the_stones; tooltip | 40; x2 flag line_led_to_corogon |

### D. Wild Speech

| Key | Name | Needs | Excl. | x,y | Days | Icon | Gate | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `the_wild_speech` | The Wild Speech | the_first_honouring | - | 6,4 | 35 | `hymn_choir` | - | flag speakers_open; Favour +10; res zin_cat_scholarship x1; wild +0.05; tooltip | 40; x2 is_outward |
| `speakers_abroad` | Speakers Abroad | the_wild_speech | the_tongue_kept_home | 5,5 | 70 | `envoy` | - | call speech_friends; authority +75; Favour +5; flag speakers_abroad | 30; x3 is_outward; x0.1 is_hostile |
| `the_tongue_kept_home` | The Tongue Kept at Home | the_wild_speech | speakers_abroad | 7,5 | 35 | `ring_doors` | - | season tongue_kept 182d; Flow +15; Favour +5; flag tongue_home | 30; x3 is_hostile; x0.3 is_outward |
| `the_wardens_loaf` | The Wardens' Loaf | speakers_abroad/the_tongue_kept_home | - | 11,6 | 35 | `alms_bread` | allow: is_outward | flag wardens_loaf_open; call loaf_friends; Favour +5; tooltip | 50 |
| `a_stone_at_the_stall` | A Stone at the Stall | the_wardens_loaf | no_stone_in_the_grove | 10,7 | 35 | `ledger_coins` | allow: is_outward | flag gektor_stone_open; event a_stone_in_the_market; tooltip | 25; x2 is_trader; x0.5 is_vassal |
| `no_stone_in_the_grove` | No Stone in the Grove | the_wardens_loaf | a_stone_at_the_stall | 12,7 | 35 | `chain_broken` | allow: is_outward | Favour +20; Flow +10; flag stones_refused; if Sempos exists: opinion Sempos stone_refused; wild +0.05 | 25; x2 is_vassal |
| `the_spirits_name_the_stranger` | The Spirits Name the Stranger | speakers_abroad/the_tongue_kept_home | - | 1,6 | 70 | `wild_hunt` | allow: is_hostile | army xp +15; Flow +5; season strangers_named 182d; flag strangers_named | 50 |
| `the_speaking_stones` | The Speaking Stones | speakers_abroad/the_tongue_kept_home | - | 4,6 | 70 | `rune_stone` | - | res zin_cat_wards x1; Favour +10; flag speaking_stones | 35 |
| `the_spring_speaks_back` | The Spring Speaks Back | the_speaking_stones | - | 4,7 | 35 | `compass_rose` | - | if flow > 69: Favour +20; calm +0.05 else: if flow < 40: Flow +15 else: Favour +10; tooltip | 30 |
| `the_green_embassy` | The Green Embassy | the_spring_speaks_back | - | 4,8 | 105 | `concord_circle` | - | call speech_friends; authority +100; flag green_embassy; wild +0.05; tooltip | 35 |
| `a_keeper_at_parim` | A Keeper at Parim | the_speaking_stones | - | 2,7 | 35 | `palace_parim` | allow: Sulbael | event to the Aenor realm at Parim; flag keeper_at_parim | 50 |
| `the_wet_road` | The Wet Road | the_speaking_stones | - | 6,7 | 70 | `traders_road` | allow: Welce-Gwit | bld infrastructure @capital; bld infrastructure @random_owned; authority +100; if Gunwyn exists: opinion Gunwyn wild_speech_heard both; flag wet_road | 50 |
| `pilgrims_at_the_spring` | Pilgrims at the Spring | the_speaking_stones | - | 8,7 | 35 | `courier_pilgrim` | allow: Aelisiel | authority +75; if Worshipdom exists: opinion Worshipdom wild_speech_heard both; if flow > 60: Favour +15 else: Flow -5; flag pilgrims | 50 |
| `guides_for_the_wide_mountains` | Guides for the Wide Mountains | the_speaking_stones | - | 0,7 | 70 | `mountain_pass` | allow: Suyotamo | if Enhis Is Rond exists: opinion Enhis Is Rond wild_speech_heard both; authority +100; bld infrastructure @random_owned; flag mountain_guides | 50 |

### Convergence

| Key | Name | Needs | Excl. | x,y | Days | Icon | Gate | Effects | AI |
| --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- |
| `the_deep_spring` | The Deep Spring | the_spring_answers + the_grove_returns | the_wall_of_thorn, the_open_grove | 22,11 | 105 | `island_shrine` | - | spirit groves_gift to deep_spring; Flow +20; Favour +10; flag deep_spring | 15; x3 spring_thin; x1.5 is_hostile |
| `the_wall_of_thorn` | The Wall of Thorn | the_spring_answers + the_grove_returns + the_green_wall | the_deep_spring, the_open_grove | 24,11 | 105 | `frozen_gate` | - | spirit groves_gift to thorn_grove; bld bunker @random_owned; army xp +15; flag wall_of_thorn | 20; x3 is_hostile; x0.3 is_outward |
| `the_open_grove` | The Open Grove | the_spring_answers + the_grove_returns + the_green_embassy | the_deep_spring, the_wall_of_thorn | 20,11 | 105 | `olive_branch` | - | spirit groves_gift to open_grove; call speech_friends; authority +75; flag open_grove | 20; x3 is_outward; x0.2 is_hostile |
| `a_spring_that_does_not_run_thin` | A Spring That Does Not Run Thin | the_deep_spring/the_wall_of_thorn/the_open_grove | - | 22,12 | 140 | `canal_lock` | avail: flow > 74 and favour > 49 | flow = 100; call flow_state; Favour +20; flag spring_secure; if Sulbael: if Aenor exists: opinion Aenor charter_of_the_wood both; authority +100; if Halgloch: bld bunker @capital; army xp +15; if Welce-Gwit: bld infrastructure @capital; if Gunwyn exists: opinion Gunwyn wild_speech_heard both; if Bethu-Lun: army xp +15; will +0.10; if Aelisiel: if Worshipdom exists: opinion Worshipdom loaf_at_the_flood both; calm +0.05; if Suyotamo: if Enhis Is Rond exists: opinion Enhis Is Rond wild_speech_heard both; bld infrastructure @capital; tooltip | 60 |

### Spirits

| Key | Name | Modifiers | Ends |
| --- | --- | --- | --- |
| `spring_runs_clear` | The Spring Runs Clear | stability_factor 0.1, political_power_gain 0.1 | cancels when flow < 65 |
| `spring_runs_thin` | The Spring Runs Thin | stability_factor -0.1, political_power_gain -0.1, army_core_defence_factor -0.1 | cancels when flow > 35 |
| `eldest_keeper` | The Eldest Keeper | political_power_gain 0.1, stability_factor 0.05 |  |
| `eldest_keeper_2` | The Eldest Answers | political_power_gain 0.15, stability_factor 0.1 |  |
| `keepers_circle` | The Circle of Keepers | stability_factor 0.1 |  |
| `keepers_circle_2` | The Circle Answers | stability_factor 0.1, political_power_gain 0.05, research_speed_factor 0.05 |  |
| `groves_gift` | The Grove Returns | supply_consumption_factor -0.1, stability_factor 0.05 |  |
| `thorn_grove` | The Wall of Thorn | army_core_defence_factor 0.25, supply_consumption_factor -0.1 |  |
| `open_grove` | The Open Grove | trade_opinion_factor 0.2, research_speed_factor 0.05, stability_factor 0.05 |  |
| `deep_spring` | The Deep Spring | stability_factor 0.15, political_power_gain 0.1, army_core_defence_factor 0.1 |  |
| `the_quiet_year` | The Quiet Year | stability_factor 0.1, drift_defence_factor 0.1 | season, 365 days; takes the place of the clear water and of any other season, none while thin |
| `thorn_hedge` | The Thorn Hedge | army_core_defence_factor 0.15 | season, 365 days; takes the place of the clear water and of any other season, none while thin |
| `watchers_awake` | Watchers in the Branches | recon_factor 0.1, army_core_defence_factor 0.05 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `warned_road` | The Warned Road | stability_factor 0.05, army_core_defence_factor 0.1 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `the_grove_feeds` | The Grove Feeds the Host | supply_consumption_factor -0.15 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `kind_winter` | A Kind Winter | supply_consumption_factor -0.1, stability_factor 0.05 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `green_paths` | Green Paths | army_speed_factor 0.1, recon_factor 0.1 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `tongue_kept` | The Tongue Kept | stability_factor 0.05, political_power_gain 0.1 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `strangers_named` | Strangers Named | army_core_defence_factor 0.1, recon_factor 0.1 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `tarn_under_ice` | The Tarn Under Ice | army_core_defence_factor 0.2 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `rain_counted` | The Rains Counted | stability_factor 0.05, research_speed_factor 0.05 | season, 182 days; takes the place of the clear water and of any other season, none while thin |
| `caged_stone` | The Caged Stone | army_core_defence_factor 0.25, stability_factor -0.05 | season, 365 days; takes the place of the clear water and of any other season, none while thin |

## Balance pass of 9 November 2026

### 1. Spirit cap: three at once, lasting and timed together

The rule (`hoi4-focus-trees` section 16; `docs/design/stage2/focus_kinds_a.md` section 2, item 2): no route holds more than three focus-created national spirits at once, lasting and timed spirits both counting while a timed spirit runs.

**Where the spirits come from.** Every `add_spirit`, `swap_spirit`, `remove_spirit` and `timed_spirit` of the focuses (nine focuses give a timed spirit), the tree's scripted effects (`flow_state` holds the two spring-state spirits), the seven events (event 4 gives `kind_winter` or `green_paths`, event 5 gives `caged_stone`) and the eight decisions (one adds a spirit: Buy a Stone and Keep It Shut). The six realms differ in which variant branches they see, but every variant spirit is a timed one (`tarn_under_ice` for Halgloch, `rain_counted` for Suyotamo, `strangers_named` for the hostile realms), so the worst case is the same shape on every route.

**Method.** A search script (kept in the author's scratchpad, not in the repository) plays the tree and the built decisions at random. It completes available focuses in random order (prerequisites, exclusive pairs and `allow_branch` for the realm respected), fires events with a random option, moves the Flow to a random value at every `flow_move`, takes decisions at random times when their flags allow (cooldowns ignored, which over-counts how often they overlap) and expires timed spirits by their days. It records the most spirits of the tree held at one moment. The figures are what the search found, a lower bound of the true worst case; the hand count is the upper bound.

**Before.** Three lasting places (the keepers' rule, the grove's standing and the spring state, `spring_runs_thin` or `spring_runs_clear`) and twelve timed spirits of 182 or 365 days (some are exclusive: `thorn_hedge` and `watchers_awake`, `kind_winter` and `green_paths`, and three belong to one realm's variant each). In most runs of the search a realm holds four or five at once without trying.

| Realm | Most held at once before | A set that reaches it | After |
| --- | ---: | --- | --- |
| Sulbael | 7 | `eldest_keeper`, `thorn_hedge`, `spring_runs_thin`, `the_grove_feeds`, `caged_stone`, `green_paths`, `groves_gift` | 3 (6,000 runs, never above) |
| Halgloch | 7 | `keepers_circle`, `spring_runs_clear`, `thorn_hedge`, `the_grove_feeds`, `kind_winter`, `groves_gift`, `tongue_kept` | 3 (6,000 runs, never above) |
| Welce-Gwit | 6 | `keepers_circle`, `spring_runs_thin`, `caged_stone`, `warned_road`, `kind_winter`, `groves_gift` | 3 (6,000 runs, never above) |
| Bethu-Lun | 6 | `keepers_circle`, `groves_gift`, `green_paths`, `tongue_kept`, `spring_runs_thin`, `strangers_named` | 3 (6,000 runs, never above) |
| Aelisiel | 7 | `eldest_keeper`, `caged_stone`, `spring_runs_thin`, `the_grove_feeds`, `green_paths`, `groves_gift`, `warned_road` | 3 (6,000 runs, never above) |
| Suyotamo | 7 | `keepers_circle`, `spring_runs_thin`, `caged_stone`, `groves_gift`, `green_paths`, `rain_counted`, `warned_road` | 3 (6,000 runs, never above) |

**After.** A route holds three places and no more: the keepers' rule (`eldest_keeper` or `keepers_circle`, then the second stage), the grove's standing (`groves_gift`, then its final form) and one place that the spring state and the twelve seasons share, so at any moment it is the thin spirit, the clear spirit, one season, or none. For example `eldest_keeper_2`, `groves_gift` and `spring_runs_clear`, or `keepers_circle`, `deep_spring` and `thorn_hedge`. Nothing else in the tree, its events or its decisions adds a spirit.

The shared place has four rules, written into the effects:

1. A season is given only while the spring does not run thin. When the Flow falls below 30, `flow_state` withdraws every season and the clear spirit and gives the thin spirit.
2. A season takes the place of the clear spirit and of any other season, whatever time that one had left.
3. The day after a season ends a hidden event (7, `season_ends`) runs `flow_state`, which gives the clear spirit back if the Flow is above 70 and no season stands.
4. The boon (event 4, two options) asks its Favour and gives its season only while the spring does not run thin; asked in a thin spring it does nothing. The caged stone (event 5, option 3; the decision Buy a Stone and Keep It Shut) keeps its other effects (authority, Flow, Favour, the flag) and gives the season only if the spring is not thin.

| Change | Where | What it does |
| --- | --- | --- |
| `zin_shared_chalgwyn_season_<key>` (twelve effects: `the_quiet_year`, `thorn_hedge`, `watchers_awake`, `warned_road`, `the_grove_feeds`, `rain_counted`, `tarn_under_ice`, `tongue_kept`, `strangers_named`, `kind_winter`, `green_paths`, `caged_stone`) | scripted effects | unless the spring runs thin: make room, give the timed spirit (365 days for `the_quiet_year`, `thorn_hedge`, `caged_stone`; 182 for the rest) and schedule the hidden event 7 for the day after |
| `zin_shared_chalgwyn_season_make_room`, `zin_shared_chalgwyn_season_clear_timed` | scripted effects | remove the clear spirit and every season held; the clearing is hidden, so only the new season shows in a tooltip |
| `zin_shared_chalgwyn_season_runs` | scripted trigger | true while any of the twelve seasons stands |
| `zin_shared_chalgwyn_flow_state` | scripted effect | below 30 it also clears the seasons; above 70 it gives the clear spirit only if no season stands |
| `season_ends` (event 7, hidden) | event | runs `flow_state` |
| `water_and_silence`, `the_grove_feeds_the_host`, `the_rain_count`, `thorn_hedges`, `watchers_in_the_branches`, `the_warning_road`, `the_tarn_under_ice`, `the_tongue_kept_home`, `the_spirits_name_the_stranger` | focuses | the `timed_spirit` effect became the call; each carries a tooltip that says the season takes the place of the clear water |
| `the_boon_asked` options 2 and 3, `a_stone_in_the_market` option 3 | events | call the season effects; the tooltips say so |
| `zin_kind_chalgwyn_keep_a_bought_stone_shut` | decision | calls `season_caged_stone`; its tooltip says so |
| nine timed spirits (`the_quiet_year`, `thorn_hedge`, `watchers_awake`, `warned_road`, `the_grove_feeds`, `tongue_kept`, `strangers_named`, `tarn_under_ice`, `rain_counted`) | spirit icons | named explicitly with the icon of the focus that gave them, because the icon rule finds a spirit only where a focus's own effects give it |

No spirit was deleted and no choice removed. What a realm gives up is the overlap: a season now ends the clear water for its length and any other season, and a thin spring takes the seasons away until it recovers.

### 2. Decision economy

The rule: authority gained must not exceed about twice the authority spent by the same decision (gain and spend share one cooldown, so the ratio is payout over cost); no free repeatable equipment; manpower grants at most about 500 per 90 days unless paid; every decision has a cooldown. Checked decision by decision, with no finding:

| Decision | Cost, cooldown | Payout | Payout over cost |
| --- | --- | --- | ---: |
| Honour the Spring | 25, 90 days | Flow and Favour; 15 authority once the spring is secure | 0.6 |
| Sit with the Thin Spring | 25, 180 days | Flow 20 for Favour 10 | none |
| Meet the Trappers at the Road | 10, 120 days | Flow 5 or 10; 5 army experience with the wardens | none |
| Buy a Stone and Break It at the Spring | 50, 180 days | Flow 20, Favour 15, Sempos's good opinion | none |
| Buy a Stone and Keep It Shut | 25, 180 days | Flow minus 15, Favour minus 10, a season of `caged_stone` | none |
| Send the Wardens' Loaf | 25, 120 days | opinions, Favour 5 | none |
| Send a Speaker | 25, 90 days | opinions, Favour 5 or 10 | none |
| Speak to the Spring | 25, 90 days | Favour 10, Flow 5 | none |

No decision gives equipment, levies or more than 15 authority, and every one has a cooldown of 90 days or more. No number was changed.

**Left open.** None for this tree. The three variable-moving decisions that raise the Flow for authority alone (Honour the Spring, Sit with the Thin Spring, Buy a Stone and Break It) are bounded by the Flow's cap of 100 and by the Favour or authority each one costs.

## Simplifications

- The decisions are not written; they are specified above and the flags that open them are set.
- The Flow has no timer inside the tree: the drain belongs to the *Ward the Trapline* mission of the decisions lane, because a monthly or daily hook would iterate every country and needs the lead's permission.
- The meters are tooltips and the decision header; no scripted GUI or focus inlay is built here.
- No national spirit icon beyond the catalogue keys and no per-focus plate art: the plates wait for the art lane.
- No `ai_strategy` plans beyond the two befriend entries; the AI lane (W5) writes the behaviour plans, and the weights have not been through the probability auditor.
- The tree has no achievement; the last honouring and the three-way end are candidates for one.
- The layout was read in `hoi4.focus_inspect` and `hoi4.focus_render` in the K189 pass of 18 November 2026 (`docs/plans/focus_layout/regional_shared_k189.md`).

## Implementation notes

- Four `raw` blocks: two in `zin_shared_chalgwyn_flow_move` and `zin_shared_chalgwyn_favour_move` (the addition of the temporary argument and `clamp_variable`, which the effect vocabulary cannot express) and two hidden clearing blocks in `season_clear_timed` and `season_make_room`.
- `zin_aenor_event_for_parim` is called once (*A Keeper at Parim*, event 6).
- `check` triggers inside `allow_branch` are the tree's own triggers made only of `country` conditions, so they are fixed at game start.
- Spirit icons are given for every spirit that no single focus adds in its own effects (the two spring-state spirits, the boon spirits, the caged stone and the nine seasons of the focuses, whose `timed_spirit` effect moved into the `season_<key>` scripted effects).

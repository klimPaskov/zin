# Dun: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 14, Goldoroth's neighbours; for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane. It is built from the seed `docs/plans/realm_tree_seeds/dark_lands.md` (Dun, earned: proposed for tier B) and the realm file `docs/world/realms/dark_lands.md` §4 (Dun) and §7 (the Skelthar Isles), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286 and 287;
- K68 (the Zhaggul boast of a forefather who sold each side of Volgan's war the other's crossing and was paid by neither; the toll-king's sail of two halves, dyed in the paying neighbours' colours and turned when the payment changes);
- answer 276 (the chain of small isles off Dun's east coast is the Skelthar Isles; the Dead Lands' ring keeps the name Death Islands) and answer 268 (his labels; Dunelucinoor on the map);
- answer 247 (Naghkrum returns with orcs in place of the barred barrow-king, who is the Middle Lands' Rhavoth);
- the orc look of answer 283 (never green men or boar faces, answers 254, 257, 263) and answer 281 (regional wars may end in any way the lore justifies);
- K142 and CP 15 (Volgan's envoys court the Dark Lands; a few holds answer when he marches); answer 24 (no gunpowder at the start);
- the Dark Lands mechanic spec (the Yoke, the Free Moot, Volgan's envoys) and the orcs' system `docs/specs/04_mechanics/peoples/orcs.md` (Dun is one of its fifteen realms).

**Base material:** the realm file (Dun, Dunelucinoor, Krahgul, Naghkrum, Duskit, Britadon, section 7's Skelthar Isles and the Kingdom of the Neck); the conflicts `dark_the_neck`, `dark_southern_envoys`; Dun (`DUN`) has no tree of its own today and loads the shared Dark Lands tree (`zin_shared_dark_lands`).

**MCP baseline:** Dun's current focuses are the shared Dark Lands tree's generic hold steps (57 focuses for ten realms, no Dun branch). `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_dark_lands` are to be taken by the builder before the new tree is written (the HOI4 MCP's tools did not load in this session).

---

## 1. What the tree is for

**Dun on 1 Thaw 4A 1748** is the toll-kings of the eastern peninsula and the Dun Sea: orcs of mixed holds, 6 states and about 170,000, seat Zhaggul. Toll-King Bordesk of the Zhaggul leads them. Every Zhaggul child learns of the forefather who sold the Grand Alliance the hour of Volgan's crossing and Volgan the hour of the Alliance's, and was paid by neither when they found out. The toll-king's sail has two halves, dyed in the colours of the neighbours who pay, and it is turned when the payment changes. Dun is free and neutral, sails for no one and sells passage to everyone.

- History: Dun sells passage to the King and the league alike, and when Volgan marches it sells his envoys the Dun Sea's crossing too. In the Fifth Age, when Erdae's and the rebuilding's trade fill the seas, the toll-kings grow rich and take the neck by coin or by force.

**The first real choice:** buy the neck's holds or fight for them (`dark_the_neck`).

## 2. Lore basis

| Element | Status |
| --- | --- |
| The crooked forefather; the sail of two halves | owner (K68) |
| The Skelthar Isles | owner (answer 276) |
| Naghkrum's orcs keeping the barrow | owner (answer 247); realm file |
| The neck, the raven clan's oath, Dunelucinoor's ruin | realm file (chapter; proposed) |
| The Turned Sail, the Skelthar Tolls and the Neck as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Turned Sail (proposed)

Dun sells passage over the Dun Sea to any realm (*Sell Passage*, a targeted decision). The buyer pays political power or arms and gets naval passage and military access through Dun's waters and ports for a year. The sail takes the payer's colours: Dun gains opinion with each payer (+15) and loses it with each payer's enemies (−10). With two payers at war with each other the sail is turned both ways at once, and each payer may find out (a yearly event: a payer who learns of the other cancels its passage and Dun's opinion with it falls by 30). The toll-king's standing in the orcs' system rises with every passage sold (`zin_pp_orcs_add_standing`).

### 3.2 The Skelthar Tolls (proposed)

The Skelthar Isles hold no realm: they are bare stacks where the free holds bury their sea-chiefs. Dun's galleys toll the sea lanes of the chain (arms and political power each month). A raid on the graves, by anyone, makes every free hold that buries there an enemy of the raider (opinion −50 and a cause). Krahgul claims the isles; the tolls are a quarrel with it.

### 3.3 The Neck (proposed)

The peninsula's neck is held by three: Krahgul's raven clan, sworn that no Krahgul marches for a master (*No Krahgul Marches*: it defends its forest fiercely); Naghkrum's keepers, who lay an iron bar across the barrow's sill and let no army cross unlet (*The Barred Door*: attrition and an event at the mound for any army that crosses without leave); and Dunelucinoor's ruin on the Black heights, a watch-fort of Aurdael. Dun reaches for the neck by coin (each hold's price in political power and arms, its bar or heights bought, a subject that keeps its chief) or by force (war goals, with the Barred Door and the raven clan's defence against it).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 Paid by Both (block P) | Passage sold to every side | — | The Turned Sail; the double toll |
| R2 The Neck (block N) | Krahgul, Naghkrum and Dunelucinoor | Buy the neck, or take it | The Kingdom of the Neck |
| R3 The Skelthar Tolls (block S) | The isle chain's lanes and graves | — | The tolls; the free holds' regard |
| R4 Sold to One (block O) | A patron in place of the sail | The King's ferry, Blackton's ferry, or the southern purse | A patron's protection; the sail fixed |
| R5 The Full Seas (block F, Fifth Age) | The rebuilding's trade | — | The tolls doubled; Britadon's ferry |

## 5. Every way the toll-kings grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| Coin | Naghkrum's bar and Dunelucinoor's heights bought (subjects that keep their chiefs); Krahgul's timber tolled until it sells | *Buy the Neck* |
| Force | Krahgul's states by war goal | *Take the Neck* |
| Toll | the Skelthar Isles' lanes; Duskit's lamp road at the Path of Dark's end | *The Skelthar Tolls*, *Tolls on the Lamp Road* |
| Ferry | Britadon across the water as a ferry partner (a trade pact) | *The Brakgul Ferry* |
| Patron | Goldoroth, Blackton or Volgan's envoys as protector | block O |
| Formable | the Kingdom of the Neck (Dun with Krahgul, Naghkrum and Dunelucinoor under the Zhaggul) | *The Kingdom of the Neck* |

## 6. Conflicts short of war

`dark_the_neck` (Dun's tolls on Krahgul's timber, the Skelthar tolls; the barrow's bar bought, chiefs bribed; raids); `dark_southern_envoys` (Volgan's envoys crossing, gifts taken or refused). Passage sold and cancelled, a payer who finds out, and a grave raided are its quarrels before war.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The orcs' system (`orcs.md`) | `zin_pp_orcs_add_standing` (passage sold); `zin_pp_orcs_tribute_open` (the neck's holds as payers where not bought); `zin_pp_orcs_add_hunger` (fed by tolls in place of raids: each toll month −2) |
| The Dark Lands mechanic | Volgan's envoys (`zin_dark_add_volgan_pact`); the Yoke and sway (*The King's Ferry*); the Free Moot (the Skelthar graves) |
| The Goldoroth plan | *The King's Ferry* (a patron while the King is taken; Aurdael's interest in Dunelucinoor's stones after the freeing) |
| The shared free holds' tree (planned) | Krahgul's, Naghkrum's and Dunelucinoor's branches answer the neck (No Krahgul Marches, the Barred Door, the Ruin's Stones) |

### Flags other systems read

Dun leaves the shared Dark Lands tree (its `original_tag = DUN` entry is removed there). That tree sets three flags; two are read elsewhere, and the new tree `zin_dun` answers each for Dun.

| Flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_dark_took_southern_gifts` | `the_southern_purse` (The Southern Purse) | the scripted trigger `zin_dark_took_southern_gifts` (`common/scripted_triggers/zin_dark.txt`), Volgan's pact weights (×1.5): a Dun that takes the south's purse is courted harder |
| `zin_dark_oath_sworn` | no focus | `events/zin_goldoroth.txt` (events 8 and 19): Dun swears no league oath; its answers to Cocanoor follow the sail |
| `zin_dark_gifts_returned` | no focus | no reader today; Dun returns nothing it was paid |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Full Seas:** Erdae's and the rebuilding's trade fill the seas; the tolls double, and the toll-kings reach for the neck again if it is not theirs.
- **The Ruin's Stones** (inside Aurdael Remembered, 1774 to 1785): if Dun holds Dunelucinoor, the King's readers come for the old fort's stones, and the Zhaggul sell the reading, guard it, or keep it.

## 9. AI

- **Historical:**
  - the sail and the quays at the start; passage sold to the King and the league alike;
  - the Skelthar tolls kept and the graves respected;
  - the southern purse taken when Volgan marches (passage for his envoys), the sail still turned;
  - in the Fifth Age the full seas and the neck bought.
- **Factors:** the payers and their wars; Krahgul's oath; the graves; Volgan's march.
- **Scenarios:**
  - S1 historical start (neutral, the first passage sold);
  - S2 two payers at war (the double toll and its discovery);
  - S3 the dividing choice, both sides;
  - S4 a patron taken (each of the three);
  - S5 Fifth Age, the full seas.

## 10. The tree, focus by focus

### P. Paid by Both

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_turned_sail | The Turned Sail | — | 35 | Opens *The Turned Sail* (3.1) and *Sell Passage*. | mechanic, diplomacy |
| the_zhaggul_quays | The Zhaggul Quays | the_turned_sail | 35 | A naval base and a civilian factory at Zhaggul; passage sold pays a third more. | economy |
| paid_by_both | Paid by Both | the_zhaggul_quays; two payers at war with each other | 35 | The double toll: each payer's passage pays double while both run; the toll-king's standing +15. | diplomacy |
| envoys_cross_the_dun_sea | Envoys Cross the Dun Sea | the_turned_sail; `zin_volgan_marches` | 14 | Volgan's envoys buy the crossing: arms and political power; the King's and the league's opinion of Dun −10 unless they also pay. | diplomacy |

### N. The Neck

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_neck_question | The Neck | the_turned_sail | 35 | Opens the choice (3.3); Dun's envoys at the Mound, at Krahuk and at the ruin. | diplomacy |
| buy_the_neck | Buy the Neck | the_neck_question; excl take_the_neck | 70 | Opens *Buy a Neck Hold*: Naghkrum's bar and Dunelucinoor's heights by purchase (subjects that keep their chiefs); Krahgul tolled until it sells. | diplomacy |
| take_the_neck | Take the Neck | the_neck_question; excl buy_the_neck | 35 | War goals on Krahgul; Naghkrum's leave asked or the Barred Door crossed. The free holds' opinion of Dun −20. | map |
| the_kingdom_of_the_neck | The Kingdom of the Neck | buy_the_neck or take_the_neck; Krahgul, Naghkrum and Dunelucinoor held or bound | 105 | Unlocks the formable *The Kingdom of the Neck* (the bound holds annexed, cores on the neck). | identity |

### S. The Skelthar Tolls

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_skelthar_tolls | The Skelthar Tolls | the_zhaggul_quays | 35 | Opens *The Skelthar Tolls* (3.2). | mechanic, economy |
| the_graves_kept | The Graves Kept | the_skelthar_tolls | 35 | Dun's galleys guard the burial stacks: every free hold that buries there +15 opinion; Krahgul's claim on the isles answered with a toll treaty (or left open). | diplomacy |
| tolls_on_the_lamp_road | Tolls on the Lamp Road | the_skelthar_tolls | 35 | Duskit's lamp road tolled where the Path of Dark meets the Dun Sea (a trade pact with Duskit, or a toll it resents: opinion −15). | economy |

### O. Sold to One

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| sold_to_one | Sold to One | the_zhaggul_quays; not paid_by_both | 14 | Opens the patron's choice; *Sell Passage* closes to the patron's enemies. | diplomacy |
| the_kings_ferry | The King's Ferry | sold_to_one; excl blacktons_ferry, the_southern_purse | 35 | Goldoroth's protection (a guarantee); Dun's sway under Cocanoor rises by 20; the King's levies cross at no toll. | diplomacy |
| blacktons_ferry | Blackton's Ferry | sold_to_one; excl the_kings_ferry, the_southern_purse | 35 | Blackton's harbours and Dun's quays in one trade league; the Hearth-Iron's opinion +20; the King's −20. | diplomacy |
| the_southern_purse | The Southern Purse | sold_to_one; excl the_kings_ferry, blacktons_ferry | 35 | Volgan's envoys pay for the sea: flag `zin_dark_took_southern_gifts`; `zin_dark_add_volgan_pact`; arms each month while the pact holds. | diplomacy |

### F. The Full Seas (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_full_seas | The Full Seas | date 1761 | 35 | The tolls and passage doubled while the Middle Lands rebuild; the neck's choice reopens if Dun has not taken it. | economy |
| the_brakgul_ferry | The Brakgul Ferry | the_full_seas | 35 | Britadon across the water as a ferry partner: a trade pact (resources from Brakgul's mines, Dun's quays for its iron). | diplomacy |

**Total:** 4 (P) + 4 (N) + 3 (S) + 4 (O) + 2 (F) = **17** focuses. New tree; the shared tree's generic hold steps are not carried over. The plan proposes 17 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Sell Passage* | the_turned_sail | target not at war with Dun; not the patron's enemy (block O) | none (the target pays) | 3.1 | 365 d per target | to every realm that asks |
| *Buy a Neck Hold* | buy_the_neck | the hold's chief willing (opinion above 0) | 150 PP, 500 arms | the hold a subject that keeps its chief | 365 d | when the treasury allows |

**Missions:** *A Payer Finds Out* (two payers at war; keep both for a year); *The Barred Door* (Naghkrum's leave won by gifts within a year, before an army must cross).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| P | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| N | 4 | 100% | 0 | the neck (formable) | Krahgul (force) | Naghkrum, Dunelucinoor (coin) | 1 formable | 1 |
| S | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| O | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

P at columns 0 to 3, N at 4 to 7, S at 8 to 10, O at 11 to 14; F in its own band. About 15 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Dun leaves `zin_shared_dark_lands`; nothing of the shared tree is kept for it. The tree id is `zin_dun`. The character ids stay.

## 15. Achievement hooks

*Paid by Both*: collect passage from two powers at war with each other for a year (hard). *The Neck Bought*: take a neck hold by coin (medium). *Skelthar Graves*: toll the isle chain for a year without a raid on the graves (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. Names: no new proper names; every name is the realm file's or the owner's (the Skelthar Isles, answer 276).

## 17. Asset needs

Focus badges paused. Decision icon: Sell Passage. Event pictures: The Turned Sail; A Payer Finds Out.

## 18. Promotion

On the lead's approval the plan becomes Dun's section of `docs/specs/05_focus_trees/regional/dark_lands.md` (and the tier table moves Dun to tier B), and its mechanics go to a short mechanic spec beside the Dark Lands spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 14); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

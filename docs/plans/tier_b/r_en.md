# R'en: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/north_lands.md` (R'en) and the realm file `docs/world/realms/north_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 102 and 269 (R'en, with no region added to its name, one apostrophe apart from the Middle Lands' Ren); K68 (the Cormorant's due); FRAME §5 (Neelkarun, the one vampire house); K139 (pacts that change a mortal); the approved Lerendor plan (*The Narrows Watched*, *Seize the Narrows*, the far shore, Sovereign of the Narrow Sea, the Northern Crowns); the Fifth Age beats F01 and F15.

**Base material:** the realm file (R'en, Foxan, Neelkarun, Eekedor; Fotan in the Middle Lands file); the conflicts `north_ren`, `north_toll`; the current tree `common/national_focus/zin_regional_r_en.txt`; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_r_en`: 36 focuses in five routes (the gateway court 14%, the pilots 0%, the gateway forts 0%, between the two masters 50%, the strait closes 17%): about 19% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Pilots and forts are buildings; the two masters' lean is a single branch that ends in a choice with no crisis behind it. The Cormorant's due, Foxan, Neelkarun's ridge and the far side of the strait are absent.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** R'en holds the Narrow Strait's narrowest point: seat Farnardur, the gateway forts, with the inland Sea of R'en behind, 6 states, about 210,000, free and leaning to Parim. Prince Agnek of the Farnur princes of the cape lives on Aenoran trade and serves two masters. Torik the Cormorant made himself prince by refusing the strait kings their payment; R'en still takes one fish from every boat under its rocks.

- Lerendor guards the strait and does not hold it; Aenor pays R'en to keep it so.
- Foxan, west of the cape, bought itself out of the princes' due; Neelkarun's blood house holds the Etonia ridge above.
- History: both courts court it through the seeming peace; on the historical path it stays its own. In the Fifth Age the Peace of Orsevel ends Aenor's claims on the far shore, and R'en loses its second master: One Master is its crisis of the 1760s, and in the Northern Crowns it is pressed hardest of the small crowns.

**The first real choice:** when a master demands it, choose (after CP 12, or at the Settlement), or keep both paying.

## 2. Lore basis

| Element | Status |
| --- | --- |
| R'en at the narrowest point, serving two masters; the Cormorant's due | chapter canon; K68; answers 102, 269 |
| Neelkarun, the blood house, and its peasants' tithe | chapter canon; FRAME §5 |
| The Settlement ends Aenor's claims on the far shore | proposed (F01) |
| The Two Masters as a balance, the Gateway Crown, the Ridge Cleansed, every focus and number | **proposed** |

## 3. R'en's own mechanics

### 3.1 Two Masters (balance of power, proposed)

- **Sides:** Parim on the left (−1) and Lorvik on the right (+1).
- **Start:** −0.15 (leaning to Parim).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | Parim's Gate | Aenor's subsidy doubled; Lorvik's strait standing with R'en −; **crisis:** *Lorvik's Demand*, Lerendor demands R'en choose |
| −0.60 to −0.20 | The Aenoran Lean | Aenor's subsidy; Lerendor's dues on R'en's ships +10% |
| −0.20 to +0.20 | Paid by Both | both masters pay (political power from each); the Cormorant's due collected in full |
| +0.20 to +0.60 | The Leren Lean | Lerendor's protection; Aenor's subsidy halved |
| ≥ +0.60 | Lorvik's Gate | Lerendor's guarantee and its dues shared; **crisis:** *Parim's Demand*, Aenor demands R'en choose |

**Pushes:** each favour to a master 0.05 toward it; the Narrows Watched (Lerendor's focus) answered for Lorvik +0.15 or for Parim −0.15.

**A demand to choose** is a crisis whose every answer costs one master: choose Parim (Lorvik's cause against R'en), choose Lorvik (Aenor's subsidy ends and Fotan's charter tilts), or refuse (both masters' opinion −20, and the balance is frozen for a year).

### 3.2 The Cormorant's Fish (unique, proposed)

R'en takes a due from every ship under its rocks (income by the strait's traffic). The due collides with Lerendor's strait dues: when both are high, ships pile up in Foxan's roads, and Lerendor's opinion falls. *Lower the Due* or *Raise the Due* (decisions) set it.

### 3.3 The Ridge (with Neelkarun, proposed)

Neelkarun's peasants pay a blood-tithe for the ridge's protection. When the house raises the tithe, a peasants' rising chain starts; R'en may back it (arms and refuge across the ridge), which is the house's one real danger. A rising won gives R'en the Etonia ridge.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 Two Masters (block M) | Keep both paying | — | The balance kept; the demands answered |
| R2 The Gateway Crown (block G) | Hold both sides of the narrowest point | — | Fotan's landing claimed; the Gateway Crown |
| R3 Lorvik's Man (block L) | Choose Lerendor before it chooses for you | Lorvik's man or Parim's | Lerendor's guarantee; the Sounding Whale; or the Treaty's ally |
| R4 The Cormorant's Rocks (block C) | The due and Foxan | — | Foxan's roads back; the due |
| R5 The Ridge Cleansed (block R) | The blood house above | Back the rising or keep the house's peace | The Etonia ridge; or the house's protection over the cape |
| R6 One Master (block F, Fifth Age) | The second master gone | — | One master chosen; the Northern Crowns' pressure |

## 5. Every way R'en grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Claims | Fotan's landing, the far side of the narrowest point (Middle Lands) | *The Far Side* |
| A formable | the Gateway Crown (both sides of the narrowest point) | *The Gateway Crown* |
| Reclaimed by purchase, marriage or force | Foxan (1 state) | *Foxan's Roads* |
| A ridge by rising | the Etonia ridge (Neelkarun's state), after a rising R'en backed | *The Ridge Cleansed* |
| A protector | Lerendor's guarantee, or Aenor's | block L |

## 6. Conflicts short of war

`north_ren` (intrigue in both courts, the Cormorant's due, marriage schemes); `north_toll` (the strait's dues); Foxan's roads; the ridge's refugees and the blood-tithe rising.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Lerendor's plan | *The Narrows Watched* answered by the balance; *Seize the Narrows* (Lerendor's war goals on R'en) met by the gateway forts; the Northern Crowns |
| Aenor's plan and the fall | Aenor's subsidy; the strait; Fotan's charters |
| The Worshipdom and the Lamp | Neelkarun's pacts after CP 17; the Houses' preachers on the ridge |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the cape-clans' fealty); `zin_pp_men_marque_open` (the cape's boats in a toll war); Foxan's homage. |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **One Master** (1760s): the Settlement ends Aenor's far-shore claims; R'en must choose Lorvik, or seek another master (Eekedor's credit, a Middle Lands crown's charter), or hold alone as the Gateway Crown.
- **The Northern Crowns** (F15): pressed hardest of the small crowns: Lorvik's writs and the Sceptre War at its rocks.
- **The Pact Comes Due:** the demon lord sends for what Neelkarun owes (the house's chain), and the ridge's fate is R'en's question.
- **Instead:** a Gateway Crown taxes both shores for the age, or a R'en that chose wrong is Lorvik's writ land.

## 9. AI

- **Historical:** Paid by Both; the due collected; Foxan by purchase; the demands refused once and then answered for nobody; the ridge's house left in peace; One Master in the 1760s: Lorvik.
- **Never under HISTORICAL:** the Gateway Crown's war; the ridge's rising backed.
- **Factors:** the balance; the strait's traffic; Lerendor's route; the Settlement.
- **Scenarios:** S1 historical start; S2 Lorvik's demand (CP 12); S3 the strait closed (Foxan's roads); S4 the tithe rising; S5 Fifth Age, One Master.

## 10. The tree, focus by focus

### M. Two Masters

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_gateway_court | Two Masters (renamed) | — | 35 | Opens the balance of power *Two Masters* (3.1). | mechanic |
| between_the_two_masters | Between the Two Masters | the_gateway_court | 35 | The demands' third answer (refuse) costs half. | mechanic |
| envoys_to_both_courts | Envoys to Both Courts | the_gateway_court | 35 | Marriage offers to a Sonarvik and to an Aenoran house: a match that ties R'en to one master's court (realm life). | diplomacy |
| paid_by_both | Paid by Both | between_the_two_masters | 70 | While in the centre range, both masters' payments doubled. | mechanic |

### G. The Gateway Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_gateway_forts | The Gateway Forts | — | 35 | The forts at the narrowest point: Lerendor's *Seize the Narrows* must take them (forts on the strait states). | mechanic |
| the_far_side | The Far Side | the_gateway_forts | 35 | Claims on Fotan's landing across the narrowest point; Fotan's two charters tilted (its opinion of R'en −10). | map |
| toll_the_toll_takers | Toll the Toll-Takers | the_far_side | 35 | R'en's due taken from Lerendor's own dues ships (income; Lerendor's opinion −20). | mechanic |
| the_gateway_crown | The Gateway Crown | toll_the_toll_takers; available: both sides held | 105 | Unlocks the formable *The Gateway Crown*. | identity, unlock |

### L. Lorvik's Man

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_master_demands | A Master Demands | the_gateway_court; available: a demand (3.1) or CP 12 | 14 | Opens the dividing choice. | event |
| lorviks_man | Lorvik's Man | a_master_demands; excl parims_man | 35 | R'en joins the Sounding Whale: Lerendor's guarantee; Aenor's subsidy ends. | diplomacy |
| parims_man | Parim's Man | a_master_demands; excl lorviks_man | 35 | The Treaty's ally: Aenor's guarantee of the cape; Lorvik's cause against R'en. | diplomacy |
| the_strait_closes | The Strait Closes | lorviks_man \| parims_man; available: the strait closed | 35 | R'en's rocks part of the closing: its due doubles from the ships that still pass (or nothing, if the master closes it whole). | mechanic |

### C. The Cormorant's Rocks

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_cormorants_fish | The Cormorant's Fish | — | 35 | Opens *The Cormorant's Fish* (3.2): *Raise the Due*, *Lower the Due*. | mechanic, unlock |
| pilots_of_the_gateway | Pilots of the Gateway | the_cormorants_fish | 35 | Only R'en's pilots pass the rocks at night: ships pay twice for night passage; enemies in the strait sea zones lose organisation. | mechanic |
| foxans_roads | Foxan's Roads | the_cormorants_fish | 35 | Foxan's due bought back (Foxan a vassal by purchase), or by marriage (a Farnur bride), or a claim. | map |

### R. The Ridge Cleansed

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ridge_above | The Ridge Above | — | 35 | Opens *The Ridge* (3.3): the tithe rising shown. | mechanic |
| back_the_rising | Back the Rising | the_ridge_above; excl the_houses_peace | 35 | Arms and refuge for the ridge's peasants: the rising's strength ×2; Neelkarun's opinion −50. | diplomacy |
| the_houses_peace | The House's Peace | the_ridge_above; excl back_the_rising | 35 | The house's protection over the cape: no plague crosses into R'en; the Houses' preachers' opinion −20. | diplomacy |
| the_ridge_cleansed | The Ridge Cleansed | back_the_rising; available: the rising won | 70 | The Etonia ridge transferred to R'en; the house's survivors' chain. | map |

### F. One Master (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| one_master | One Master | — | 35 | The Settlement's end of Aenor's claims answered: Lorvik chosen, another master sought (Eekedor's credit or a Middle Lands crown's charter), or the Gateway Crown alone. | diplomacy |
| pressed_hardest | Pressed Hardest | one_master; available: 4A 1772 | 35 | The Northern Crowns at the rocks: Lerendor's writ demanded; refused (a border war) or granted (a writ land, the gateway kept). | map |
| the_pact_comes_due | The Pact Comes Due | one_master | 35 | Neelkarun's demon debt: R'en's answer (aid the house, burn it, or close the ridge). | event |

**Total:** 4 (M) + 4 (G) + 4 (L) + 3 (C) + 4 (R) + 3 (F) = **22** focuses against 36. R'en's play is a balance, a due and a ridge; the plan proposes 22 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Raise the Due* / *Lower the Due* | the_cormorants_fish | — | 25 PP | 3.2 | 180 d | low in peace, high in war |
| *Favour Parim* / *Favour Lorvik* | the_gateway_court | — | 25 PP | the balance 0.05 toward it | 90 d | to stay in the centre |

**Missions:** *Paid by Both* (both masters pay until 1760).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| M | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 2 + the balance |
| G | 4 | 100% | Fotan's landing | 0 | 0 | 0 | 1 formable | 0 |
| L | 4 | 100% | 0 | 0 | 0 | 0 | 2 | 0 |
| C | 3 | 100% | Foxan | 0 | 0 | Foxan | 0 | 2 |
| R | 4 | 100% | 0 | the ridge | 0 | 0 | 0 | 0 |
| F | 3 | 100% | 0 | 0 | a border war | 0 | 0 | 0 |

## 13. Layout intent

M at columns 0 to 3, G at 5 to 7, L at 9 to 12, C at 14 to 16, R at 18 to 20; F in its own band under M and G. About 21 columns by 7 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the pilots' and forts' buildings beyond the two kept, the gateway court's spirits, the strait closes' experience. Kept by key: `the_gateway_court`, `between_the_two_masters`, `the_gateway_forts`, `pilots_of_the_gateway`, `the_strait_closes`.

## 15. Achievement hooks

*Paid by Both*: keep both masters paying until 1760 (hard). *The Narrowest Point*: form the Gateway Crown (very hard). *The Ridge Cleansed*: take the ridge after a rising you backed (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Raise and Lower the Due, Favour Parim, Favour Lorvik. Balance of power: Parim's and Lorvik's icons and the five range icons. Event pictures: A Master Demands; The Cormorant's Fish; The Ridge Rises; One Master.

## 18. Promotion

On the lead's approval the plan becomes R'en's section of `docs/specs/05_focus_trees/regional/north_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

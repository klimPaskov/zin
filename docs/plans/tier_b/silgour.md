# Silgour: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/north_lands.md` (Silgour, earned) and the realm file `docs/world/realms/north_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 278 (the owner keeps the name Silgour); K68 (the Arbitration Court married the two coast crowns in 4A 1344; one double crown of a silver and a gold circlet, worn twice at every crowning); the Eekedor plan (the Court and the marriage contract at Vaagvik); the Tolvael and Pine Crowns plans (the coast crown's pressure on the small crowns).

**Base material:** the realm file (Silgour, Belg, Solenkovi, Eekedor, the Pine Crowns); the shared North tree (Silgour runs on it today); the peoples' spec `men.md`.

**MCP baseline:** Silgour has no tree of its own; it runs the shared North tree (55 focuses, about 15%). This plan gives it its own tree.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Silgour is the double crown of two coast crowns: seat Nuadoso, their shared inlet, 5 states, about 150,000, free, overlord of Belg. King Ormar of the house of Vigda and Helmund holds two courts in one hall: the silver half's lords and the gold half's lords, who still keep separate feasts.

- Every succession is crowned twice, once with each circlet.
- Belg, the junior pass crown, holds the gold half's cushion at every crowning and asks for a third crowning of its own.
- Eekedor's Court holds the 1344 marriage contract, enforceable at Vaagvik.
- History: the halves quarrel through the peace over a marriage for the heir; in the Fifth Age Belg asks for the third crowning, and the double crown faces its first crowning in which a half refuses to kneel.

**The first real choice** comes at each succession: whom the silver half and the gold half accept.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The marriage of 4A 1344 by the Arbitration Court; the double crown of silver and gold; the double crowning | owner (K68; answer 278) |
| Belg's cushion; the halves' two courts | chapter canon |
| The halves as a balance, the split into two coast crowns, the Triple Crown, every focus and number | **proposed** |

## 3. Silgour's own mechanics

### 3.1 The Double Crowning (balance of power, proposed)

- **Sides:** the Silver Half on the left (−1) and the Gold Half on the right (+1).
- **Start:** 0.

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Silver Hall | the silver half's lords rule: the gold half's levies refuse an offensive war; **crisis:** *The Gold Half Will Not Kneel* at the next crowning |
| −0.60 to −0.20 | The Silver Lean | the silver half's decisions cheaper |
| −0.20 to +0.20 | Twice Crowned | both halves' levies; the crowning certain |
| +0.20 to +0.60 | The Gold Lean | the gold half's decisions cheaper |
| ≥ +0.60 | The Gold Hall | as the Silver Hall, the other way; **crisis:** *The Silver Half Will Not Kneel* |

**Pushes:** a marriage for the heir from one half's houses 0.15 toward it; a ruling at Vaagvik moves the bar as the ruling says; Belg's cushion handed to a half at a disputed crowning 0.20 toward it.

### 3.2 The Crowning (unique, proposed)

At each succession the heir is crowned twice (an event). If the bar is at an end, the far half may refuse to kneel: the realm splits by civil war into the Two Coast Crowns (each half a realm with a new name), where the tag budget allows; otherwise the refusing half's lords take its states' levies out for a decade.

### 3.3 The Court's Marriage (with Eekedor, proposed)

The 1344 contract is enforceable at Vaagvik. Either half may bring the king to the Court (an event at Eekedor); a ruling against the king is the halves' weapon, and the king may answer by obeying (the bar to the centre) or defying (Eekedor's credit closed; the halves' bar to the far end).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Double Crowning (block D) | Keep both halves crowned | A silver match or a gold match for the heir | Twice crowned; the halves held |
| R2 The Triple Crown (block T) | Belg crowned a third time | The cushion honoured, or Belg kept junior | The Triple Crown |
| R3 The Two Coast Crowns (block S) | The halves split | — | Two crowns, each with a new name; or the halves reunited |
| R4 The Coast Crown (block C) | The coast crown's pressure on the small crowns | — | The Pine Crowns pressed; the salt road |
| R5 The Refusal (block F, Fifth Age) | The first crowning in which a half refuses | — | The split, the Triple Crown, or the kneeling kept |

## 5. Every way Silgour grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Union | Belg (2 states) from junior crown to third crown | *The Third Crowning* |
| Coastal claims through the marriage contract | coast states named in the 1344 contract's dower (claims held at Vaagvik) | *The Dower Coast* |
| A salt road | Solenkovi (1 state), its brine springs on Belg's road, by toll treaty or vassalage | *The Salt Road* |
| Reunion | the halves reunited after a split | *The Halves Reunited* |
| Formables | the Triple Crown (Silgour with Belg crowned a third time); the Two Coast Crowns (the halves' split, each named) | blocks T, S |

## 6. Conflicts short of war

Crowning disputes; marriage schemes for the heir; rulings at Vaagvik; Belg's tolls; Solenkovi's salt prices; pressure on the small crowns.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Eekedor's plan | the marriage contract at Vaagvik; the Court's rulings move the bar |
| The Pine Crowns and Tolvael | the coast crown's demands, refused by the log; the Small Crowns' Moot |
| Lerendor's plan | the Compact; the Writ Years |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (each half's lords' fealty); realm life's succession (the double crowning); `zin_pp_men_homage_open` (Belg, Solenkovi). **Request to the peoples' lane:** Silgour's Great Court is two courts in one hall (3.1). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Belg's request:** the third crowning asked; the cushion is the price.
- **The refusal:** the first crowning in which a half refuses to kneel; the split, the Triple Crown, or both halves brought to kneel by the Court.
- **Instead:** the Two Coast Crowns quarrel through the age, and Vaagvik judges them as two.

## 9. AI

- **Historical:** twice crowned; the heir's match kept in the centre; Belg kept junior until the Fifth Age; the third crowning granted in the Fifth Age.
- **Never under HISTORICAL:** a half refusing before the Fifth Age.
- **Factors:** the bar; the heir's match; Vaagvik's rulings; Belg's cushion.
- **Scenarios:** S1 historical start; S2 a succession; S3 a ruling at Vaagvik; S4 Fifth Age, the refusal.

## 10. The tree, focus by focus

### D. The Double Crowning

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| two_courts_one_hall | Two Courts in One Hall | — | 35 | Opens the balance of power *The Double Crowning* (3.1) and *The Crowning* (3.2). | mechanic |
| the_heirs_match | The Heir's Match | two_courts_one_hall | 14 | Opens the dividing choice. | event |
| a_silver_match | A Silver Match | the_heirs_match; excl a_gold_match | 35 | The heir marries a silver house's daughter: the bar −0.15; the silver half's levies +. | identity |
| a_gold_match | A Gold Match | the_heirs_match; excl a_silver_match | 35 | The heir marries a gold house's daughter: the bar +0.15; the gold half's levies +. | identity |
| twice_crowned | Twice Crowned | a_silver_match \| a_gold_match; available: a succession passed with both halves kneeling | 70 | Identity *Twice Crowned*: the next crowning certain whatever the bar. | identity |

### T. The Triple Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_gold_cushion | The Gold Cushion | two_courts_one_hall | 35 | Belg's cushion: at a disputed crowning Belg's choice decides; Belg's opinion +20. | diplomacy |
| the_third_crowning | The Third Crowning | the_gold_cushion; excl belg_kept_junior | 70 | Belg crowned a third time: Belg's union offer (annexed by its consent, its crown kept). | map |
| belg_kept_junior | Belg Kept Junior | the_gold_cushion; excl the_third_crowning | 35 | Belg stays a junior crown: its pass tolls Silgour's (income); Belg's opinion −20. | identity |
| the_triple_crown | The Triple Crown | the_third_crowning | 105 | Unlocks the formable *The Triple Crown*. | identity, unlock |

### S. The Two Coast Crowns

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_courts_marriage | The Court's Marriage | two_courts_one_hall | 35 | Opens *The Court's Marriage* (3.3). | mechanic |
| the_halves_part | The Halves Part | the_courts_marriage; available: a half refused to kneel | 35 | The split: unlocks the formable *The Two Coast Crowns* for the half the player holds (a new name of its own). | identity |
| the_halves_reunited | The Halves Reunited | the_halves_part | 70 | A war goal or a marriage offer to the other half: the halves reunited. | map |

### C. The Coast Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_coast_crown | The Coast Crown | — | 35 | A demand to a small crown for land (the coast crowns' old share): refused by the log or granted. | map |
| the_salt_road | The Salt Road | the_gold_cushion | 35 | Solenkovi's brine springs on Belg's road: a toll treaty or Solenkovi's homage. | map, diplomacy |
| the_dower_coast | The Dower Coast | the_courts_marriage | 35 | Claims on the coast states named in the 1344 contract's dower, held at Vaagvik (pressed by the Court, never by war under HISTORICAL). | map |

### F. The Refusal (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| belgs_request | Belg's Request | — | 35 | Belg asks for the third crowning: granted (*The Third Crowning*) or refused (a quarrel). | diplomacy |
| the_first_refusal | The First Refusal | belgs_request | 35 | The first crowning in which a half refuses: the Court's judgement asked (both halves kneel), or the split. | event |

**Total:** 5 (D) + 4 (T) + 3 (S) + 3 (C) + 2 (F) = **17** focuses. Silgour is five states and one strange crown; the plan proposes 17 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Feast a Half* | two_courts_one_hall | — | 25 PP | the bar 0.05 toward the feasted half | 180 d | to stay in the centre |
| *Bring the King to Vaagvik* (the halves') | the_courts_marriage | the bar at an end | — | 3.3 | 365 d | the far half's AI |

**Missions:** *Twice Crowned* (a succession with both halves kneeling).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| D | 5 | 100% | 0 | 0 | 0 | 0 | 3 | 1 + the balance |
| T | 4 | 100% | 0 | 0 | 0 | Belg (union) | 2 | 0 |
| S | 3 | 100% | 0 | 0 | the other half | 0 | 1 | 1 |
| C | 3 | 100% | dower coast; a small crown's state | 0 | 0 | Solenkovi | 0 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

D at columns 0 to 3, T at 5 to 7, S at 9 to 10, C at 12 to 14; F in its own band under D. About 15 columns by 6 rows; the K189 method.

## 14. Cut, merged and kept

Silgour leaves the shared North tree; none of its focuses carry over.

## 15. Achievement hooks

*Twice Crowned*: pass a succession with both halves kneeling (hard). *Three Circlets*: form the Triple Crown (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Feast a Half. Balance of power: the Silver Half's and the Gold Half's icons and the five range icons. Event pictures: The Double Crowning; The Gold Cushion; The First Refusal.

## 18. Promotion

On the lead's approval the plan becomes Silgour's section of `docs/specs/05_focus_trees/regional/north_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

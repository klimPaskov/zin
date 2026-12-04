# Pertolor: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Pertolor) and the realm file `docs/world/realms/cold_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 189 (Pertolor gives Coldor and Horidor passage on the first day and stays neutral); K56 (the Vale of Yeldenne in Pertolor); K64 (the vale's belief in Horos, the Watcher in the Hall); K68 (the ram's due at the start of the Silent Road); the approved Coldor and Melkgard plans (both crowns' suit; the lean); CP 09 (Yeldenne; the stranger's road below the vale in 4A 1753); the Fifth Age's Hungry Compact and Sun Crown.

**Base material:** the realm file (Pertolor, Faaennar, Omar, Mp'E, Naepu, Coldor, Melkgard); the conflicts `cold_lands_faaennar_plain`, `cold_lands_lean`, `cold_lands_empty_hall`; the current tree `common/national_focus/zin_regional_pertolor.txt` and its spec `docs/specs/05_focus_trees/regional/pertolor.md`; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_pertolor`: 32 focuses in three routes (the headmen's hall 16%, the ram's due 13%, cousins to both crowns 40%): about 19% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** The ram's due is a spirit; both crowns' suit and the passage are one route; the Faaennar plain and the empty hall's question are absent. The landing and the hall of Glo (K56: Glo's hall belongs to Pertolor) are kept with their flags, which the journey reads.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Pertolor is the sheep vale under Mp'E: seat Minsentia, 7 states with the town of Tannak in the Vale of Yeldenne, about 90,000, free and neutral, courted by both crowns. Lord Branald of the Minsenting lords keeps the ram's due: a loaf and a fleece left at the start of the Silent Road beyond Yeldenne; nobody of the vale walks on. The vale believes Horos, the Watcher in the Hall, a sleeping king of the old north.

- Melkgard's oath-company took its eastern plain (Faaennar) in the Forty Winters' Quarrel.
- History: on the first day it gives Coldor and Horidor passage and stays neutral; the stranger's road passes below its vale in 4A 1753; in the Fifth Age, with Horos dead, the vale's belief has no Watcher.

**The first real choice:** the first crown to ask for passage in a way that cannot be refused, or the first marriage on offer.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The ram's due; the Silent Road; nobody walks on | owner (K68) |
| The Vale of Yeldenne in Pertolor; Horos the Watcher | owner (K56, K64) |
| Passage to Coldor and Horidor on the first day | owner (answer 189) |
| The Ram's Due as a mechanic, Both Crowns' Suit, the Vale Lordship, the Bound Spears, every focus and number | **proposed** |

## 3. Pertolor's own mechanics

### 3.1 The Ram's Due (unique, proposed)

While the due is paid (a yearly loaf and fleece: a small cost), the vale's states keep their stability in any war. *Stop the Due* is a choice with an unnamed price (an event chain whose outcomes are told as the vale saw them).

### 3.2 Both Crowns' Suit (unique, proposed)

Coldor and Melkgard court Pertolor's lean with gifts and marriages. *Play the Crowns* (decision): take a gift from one crown and let the other outbid it (political power; both crowns' opinion +5, until one crown sees it: that crown's opinion −20).

### 3.3 Passage (unique, proposed)

*Give Passage* or *Refuse Passage* to an army through the vale (a decision per asking realm): given, the army crosses without access (Pertolor stays neutral); refused, the asker must declare war or go round.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 Neutral and Fed (block N) | Both crowns pay | — | Passage sold; both suits played |
| R2 The Vale Lordship (block V) | The Faaennar plain | By claim, petition or marriage | The plain back; the Vale Lordship |
| R3 The Bound Spears (block B) | A league that refuses every crown | — | The Bound Spears with Naepu, Omar and Halgloch |
| R4 Coldor's Marriage (block C) | The crown's protection | — | Coldor's protection and its match |
| R5 The Empty Hall (block F, Fifth Age) | Horos dead | Keep paying or end the due | The vale's first winter after |

## 5. Every way Pertolor grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Claim, petition or marriage | the Faaennar plain (Whitemere, Tawrahuz, Melkmargtolv) | block V |
| Union | Omar (it gave Omar Vaesdeon) | *Omar's Kin* |
| Treaty | the Silent Road's wardens (Mp'E) | *The Wardens' Treaty* |
| Settlement | wool and charcoal lands over the Orewell side | *Over the Orewell* |
| Formables | the Vale Lordship; the Bound Spears (shared with Naepu) | blocks V, B |

## 6. Conflicts short of war

`cold_lands_faaennar_plain` (herd raids, petitions, settlers); `cold_lands_lean`; `cold_lands_empty_hall` (the vale below the hall).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Coldor's and Melkgard's plans | the lean; both crowns' suit; the first-day passage |
| Naepu's tree | the Bound Spears |
| Mp'E's tree | the Silent Road's wardens; the empty hall |
| Einar's journey | the road below the vale (CP 09) |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the lords' fealty); realm life's marriages (both crowns' matches); `zin_pp_men_settle_open` (over the Orewell). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The empty hall:** with Horos dead, keep paying the ram's due to an empty hall, or end it.
- **The Hungry Compact's refugees** reach the vale.
- **The Refusal Moot:** Pertolor sits with the Bound Spears when the Sun Crown is raised.

## 9. AI

- **Historical:** passage to Coldor and Horidor; both suits played; the due kept; the plain by petition; the due kept to the empty hall.
- **Never under HISTORICAL:** Coldor's marriage before 1760; the due stopped before Horos's death.
- **Factors:** both crowns' opinions; the lean; the plain's settlers.
- **Scenarios:** S1 the first day (passage); S2 a marriage offered; S3 the plain's petition; S4 Fifth Age, the empty hall.

## 10. The tree, focus by focus

### N. Neutral and Fed

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| headmens_hall | The Vale's Neutrality (renamed) | — | 35 | Opens *Passage* (3.3). | unlock |
| the_ram_s_due | The Ram's Due | headmens_hall | 35 | Opens *The Ram's Due* (3.1). | mechanic |
| cousins_to_both_crowns | Both Crowns' Suit (renamed) | headmens_hall | 35 | Opens *Play the Crowns* (3.2). | unlock |
| the_first_asking | The First Asking | cousins_to_both_crowns | 14 | Opens the dividing choice (the first crown's passage that cannot be refused, or the first marriage). | event |

### V. The Vale Lordship

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_plains_petition | The Plain's Petition | headmens_hall | 35 | The Faaennar plain petitioned at the Accord: returned by ruling, or a claim. | map |
| a_match_for_the_plain | A Match for the Plain | the_plains_petition | 35 | A marriage into Faaennar's house: the plain's states by the bride's dower at its lord's death. | map |
| the_vale_lordship | The Vale Lordship | the_plains_petition; available: the plain held | 70 | Unlocks the formable *The Vale Lordship*. | identity, unlock |

### B. The Bound Spears

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| under_the_spears | Under the Spears | the_first_asking; excl coldors_match | 35 | Naepu's hall answered: the Bound Spears joined (a league that refuses every crown; Naepu's formable from Pertolor's side). | diplomacy |
| omars_kin | Omar's Kin | under_the_spears | 35 | Omar's union offer (it gave Omar Vaesdeon): a union by the old kinship. | map |
| the_wardens_treaty | The Wardens' Treaty | headmens_hall | 35 | A treaty with Mp'E's wardens of the Silent Road (the road's watch shared). | diplomacy |
| over_the_orewell | Over the Orewell | the_wardens_treaty | 35 | Unlocks *Settle the Orewell* (wool and charcoal lands; the settlement mechanic). | map |

### C. Coldor's Marriage

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| coldors_match | Coldor's Match | the_first_asking; excl under_the_spears | 35 | The crown's protection and its match: Pertolor Coldor's protected realm (a subject by the Accord's protection). | map, diplomacy |

### G. The Landing and the Hall of Glo (K56, kept with their flags)

These focuses carry the story flags the journey and the Glo spec read (`docs/specs/04_mechanics/einar_journey.md`; the K56 adaptation of the retired Yeldenne tree). They keep their keys and flags; only their first parent changes, because the Valley Road is cut.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_tribes_of_the_ice | The Tribes of the Ice (kept) | headmens_hall | 35 | The ice tribes' word on the coast: the landing's watch opens. | event |
| watchers_on_the_coast | Watchers on the Coast (kept) | the_tribes_of_the_ice | 35 | `zin_pertolor_coast_watch`. | mechanic |
| light_the_shore_beacon | Light the Shore Beacon (kept) | watchers_on_the_coast | 35 | `zin_pertolor_beacon`. | mechanic |
| await_the_worthy | Await the Worthy (kept) | the_tribes_of_the_ice | 70 | `zin_glo_awaits_heir`. | mechanic |
| send_guides_to_the_landing | Send Guides to the Landing (kept) | light_the_shore_beacon and await_the_worthy | 35 | `zin_pertolor_guides`. | mechanic |
| the_unyielding_hall | The Unyielding Hall (kept) | headmens_hall | 70 | `zin_glo_hall_unyielding`. | mechanic |
| seal_the_hall | Seal the Hall (kept) | await_the_worthy | 35 | `zin_glo_seal_warded`. | mechanic |
| deny_the_dark | Deny the Dark (kept) | seal_the_hall | 70 | The hall denied to the dark (the Glo chain's ward). | mechanic |
| open_for_the_heir | Open for the Heir (kept) | deny_the_dark; excl seek_a_second_bearer | 35 | `zin_glo_calls_heir`. | mechanic |
| seek_a_second_bearer | Seek a Second Bearer (kept) | deny_the_dark; excl open_for_the_heir | 70 | `zin_glo_calls_bearer`. | mechanic |

### F. The Empty Hall (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hall_is_empty | The Hall Is Empty | — (the age's branch; the hall stands empty by the Fifth Age, as the realm file has it; no focus is gated on Horos, as the K56 adaptation rules) | 14 | The choice. | event |
| keep_paying | Keep Paying the Due | the_hall_is_empty; excl end_the_due | 35 | Historical. The due paid to an empty hall: the vale's stability kept; the vale's faith turned to memory. | identity |
| end_the_due | End the Due | the_hall_is_empty; excl keep_paying | 35 | The due ended: the unnamed price's chain (told as the vale saw it); the vale's first winter after held or lost. | event |
| the_refusal_moot | The Refusal Moot | the_hall_is_empty; available: the Sun Crown raised | 35 | Pertolor's vote with the Bound Spears: the crown of all, or of the willing. | diplomacy |

**Total:** 4 (N) + 3 (V) + 4 (B) + 1 (C) + 10 (G) + 4 (F) = **26** focuses against 32. Pertolor's play is a due, a passage, a plain, and the landing and hall that the journey reads.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Give Passage* / *Refuse Passage* | headmens_hall | an army asks | none | 3.3 | per asking | give to both crowns |
| *Play the Crowns* | cousins_to_both_crowns | both crowns court | none | 3.2 | 180 d | always |
| *Stop the Due* | the_ram_s_due | — | none | 3.1 | once | never before Horos's death |
| *Settle the Orewell* | over_the_orewell | a wild Orewell state | 25 PP | the settlement mechanic | — | one at a time |

**Missions:** *Neither Crown* (both crowns' suits refused through the Runaways' war and the Hungry Compact).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| N | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 3 |
| V | 3 | 100% | the plain | 0 | 0 | 0 | 1 formable | 0 |
| B | 4 | 100% | 0 | Orewell lands | 0 | Omar (union) | 0 | 1 |
| C | 1 | 100% | 0 | 0 | 0 | Pertolor (protected) | 0 | 0 |
| G (K56) | 10 | 100% | 0 | 0 | 0 | 0 | 0 | the journey's flags |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |

## 13. Layout intent

N at columns 0 to 3, V at 5 to 6, B at 8 to 11, C at 13, G at 15 to 20 (rows 0 to 4); F in its own band under N. About 21 columns by 6 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the headmen's council, the loaf custom, the town below, the valley treaty and road, the valley levy, Simoto's charter and wall, the ram fair, the long light, the black-faced flock, the wool market, mutton for the crowns, the Hozening match and the marriage gifts (spirits, buildings and generic marriages, folded into Both Crowns' Suit). Kept by key: `headmens_hall`, `the_ram_s_due`, `cousins_to_both_crowns`, and the K56 landing and hall branch with every flag.

## 15. Achievement hooks

*Neither Crown*: refuse both crowns' suits through the Runaways' war and the Hungry Compact (hard). *The Plain Back*: regain the Faaennar plain without a declared war (hard). *The Due Kept or Ended*: decide the ram's due after the hall is empty and hold the vale through its first winter (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Give and Refuse Passage, Play the Crowns, Stop the Due, Settle the Orewell. Event pictures: The Ram's Due; The First Asking; The Hall Is Empty.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/pertolor.md` (rewritten) and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

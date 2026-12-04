# Eekedor: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/north_lands.md` (Eekedor) and the realm file `docs/world/realms/north_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 269 (Eekedor bigger than today); answer 247 (Sessur returns with men); K68 (the steelyard of 2A 1205; the court married the coast crowns in 4A 1344); the approved Lerendor plan (the Sounding Whale's Compact, *Vaagvik's Court*, the toll quarrel's arbitration, the Judgement of Vaagvik of 4A 1784); the Fifth Age beats F01 and F15.

**Base material:** the realm file (Eekedor, Pertawn, Sessur, Nordwind, Solenkovi, Silgour, R'en, Lerendor); the conflicts `north_whale`, `north_silver`; the current tree `common/national_focus/zin_regional_eekedor.txt`; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_eekedor`: 33 focuses in five routes (the council 17%, the counting houses 13%, the Compact's partner 14%, the Arbitration Court 17%, ledgers at war 0%): about 12% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** The court and the counting houses are there as spirits and buildings; the Court's rulings, the Steelyard, credit as a lever, Pertawn's paid charter, Sessur's marsh and the Debt of the Crowns are absent. Its Arbitration Court must be the same court as Lerendor's *Vaagvik's Court*, which makes it the Compact's bench.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Eekedor is the counting houses of Vaagvik: 9 states, about 520,000, free, Lerendor's partner in the Sounding Whale and its largest creditor. Speaker Pertav of the Perhkov house of the salt-pans of Oirt is chosen from the great grain and salt houses. About 4A 900 the houses founded the Arbitration Court, where northern crowns settle feuds by law; in 4A 1344 it married the two coast crowns into Silgour.

- Its credit reaches every crown of the island, and Lerendor owes it most.
- Pertawn pays its charter's debt every year; Sessur's reed marsh is the grain land the houses would drain; Nordwind's whalers and Solenkovi's salt are its rivals.
- History: its court is asked to judge the toll quarrel; in the war it lends to every side and fights for none, and the war breaks the credit it lives on. In the Fifth Age it lends to the Middle Lands' successor crowns, drains the marsh, and gives the Judgement of Vaagvik (4A 1784).

**The first real choice:** in the great war, lend to every side (rich and trusted by none) or to one (a side, and its debts if it loses).

## 2. Lore basis

| Element | Status |
| --- | --- |
| The steelyard of 2A 1205; the Arbitration Court about 4A 900; the marriage of the coast crowns in 4A 1344 | owner (K68); chapter canon |
| The counting houses; Lerendor's partner and creditor | chapter canon |
| The Judgement of Vaagvik (4A 1784) | Lerendor plan; proposed (F15) |
| The court's rulings as a mechanic, the Steelyard, the Ledger, the drainers, the Debt of the Crowns, every focus and number | **proposed** |

## 3. Eekedor's own mechanics

### 3.1 The Arbitration Court (unique, proposed)

- **Bringing a quarrel:** any crown of the north may bring a standing rivalry to the Court (an event; Eekedor may also offer its bench by decision).
- **A ruling:** the rivalry's pressure falls for ten years; the side the ruling favours gains standing; Eekedor gains Bench (`zin_eekedor_bench`, 0 to 100, its prestige).
- **A ruling defied:** the defier loses opinion with every member of the Sounding Whale (−25) and Eekedor's credit is closed to it.
- **The Compact's bench:** when Lerendor takes *Vaagvik's Court*, every quarrel between Compact members is judged here, and no member may war on another without defying the Court.

### 3.2 The Ledger (unique, proposed)

- **Loans** (decision *Lend to a Crown*): Eekedor lends a crown political power and production for a debt with interest (`zin_eekedor_ledger` holds what each crown owes).
- **A debt called** (decision *Call In a Debt*): the debtor pays (Eekedor's income), pays in land (a state transferred where the debt is great), or refuses (Eekedor's credit closed to it; a cause; the Court's opinion of it falls).
- **Lending in war:** the dividing choice (section 1) sets who may borrow in the great war.

### 3.3 The Steelyard (unique, proposed)

When Eekedor's capital or a state of it is besieged, it may weigh the attacker off (decision *Weigh Them Off*): silver from the Ledger's repayments (a lump of political power and production paid to the attacker) ends the war on terms, as in 2A 1205. An attacker who takes the silver and comes back is hated by every crown that heard of it.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Bench of the North (block B) | The Court accepted by every crown | — | Rulings and the Bench; the Compact's bench; the Bench of the North |
| R2 The Ledger (block L) | Credit as a lever | — | Loans, called debts, land for debt; Pertawn |
| R3 The League's Purse (block P) | Run the Sounding Whale by its loans | — | The Compact's war chest; Lerendor's debt as leverage |
| R4 The Drained Marsh (block D) | Sessur's reeds for grain | Drain by charter or by dikes | The marsh settled, or Sessur's dikes cut |
| R5 Lend in War (block W) | The great war's loans | To all, or to one | The war's interest; the Steelyard |
| R6 The Debt of the Crowns (block F, Fifth Age) | Lend to the successor crowns | — | The crowns in its debt; the Judgement of Vaagvik |

## 5. Every way Eekedor grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A subject by charter | Pertawn (2 states), if it misses a year of its paid charter | *The Paid Charter Watched* |
| Land for debt | a debtor's state, when a great debt is called | *Call In a Debt* |
| Settlement | Sessur's marsh states drained for grain (the settlement mechanic) | *The Drainers* |
| Clients by credit | crowns deep in the Ledger (a client tie: opinion and access) | *Clients of the Ledger* |
| A soft hegemony | the Compact's bench; the Bench of the North identity | block B |
| Formable | the Bench of the North (an Eekedor whose court every crown of the island accepts) | *The Bench of the North* |

## 6. Conflicts short of war

Credit called in; arbitration and rulings defied; salt and grain prices (Solenkovi, Oirt); `north_whale` (Nordwind's oil); `north_silver` (the silver weighed); the marsh's settling against Sessur (cut dikes, reed fever).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Lerendor's plan | *Vaagvik's Court* (the Compact's bench); the toll quarrel judged; Lerendor's debt; the Judgement of Vaagvik |
| Silgour's tree | the 1344 marriage contract enforceable at Vaagvik |
| The Middle Lands' successor crowns | the Debt of the Crowns (Fifth Age) |
| World activity | rivalries' pressure lowered by rulings |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the great houses' fealty); `zin_pp_men_settle_open` (the drained marsh). **Request to the peoples' lane:** Eekedor's Great Court is the Speaker's houses. |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Debt of the Crowns:** the counting houses lend to the Middle Lands' successor crowns for their rebuilding; each crown in the Ledger is a client, and a crown that defaults is the age's quiet quarrel.
- **The marsh drained**, or Sessur holds.
- **The Judgement of Vaagvik** (4A 1784): the Court ends the Sceptre War between the Leren crowns: the White King named, Raggar's march Lorvik's, the mast price fixed for a generation.
- **Instead:** a Court defied by both Leren crowns loses its Bench, and the Sceptre War has no end in law.

## 9. AI

- **Historical:** the Court and the toll quarrel judged; Pertawn's charter watched; loans to Lerendor; lend to all in the war; the Steelyard if besieged; the Debt of the Crowns; the Judgement.
- **Never under HISTORICAL:** lend to one side; drain the marsh by force.
- **Factors:** the Bench; the Ledger's debts; the rivalries' pressure; Lerendor's balance.
- **Scenarios:** S1 historical start; S2 the toll quarrel judged; S3 the war's loans (CP 11); S4 a siege of Vaagvik; S5 Fifth Age, the Judgement.

## 10. The tree, focus by focus

### B. The Bench of the North

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_arbitration_court | The Arbitration Court | — | 35 | Opens *The Arbitration Court* (3.1): *Offer the Bench*. | mechanic, unlock |
| the_toll_quarrel_judged | The Toll Quarrel Judged | the_arbitration_court | 35 | The strait's toll quarrel brought to the Court (Lerendor and Aenor asked); a ruling: Bench +15. | diplomacy |
| judges_of_the_court | Judges of the Court | the_arbitration_court | 35 | Each ruling lowers the rivalry's pressure for fifteen years, not ten. | mechanic |
| the_compacts_bench | The Compact's Bench | the_toll_quarrel_judged; available: Lerendor's *Vaagvik's Court* | 35 | Every Compact quarrel judged at Vaagvik: no member may war on another without defying the Court. | diplomacy |
| the_marriage_contract | The Marriage Contract | judges_of_the_court | 35 | Silgour's 1344 contract held at Vaagvik: a ruling on any Silgour crowning dispute (Silgour's halves' bar moved by the ruling). | diplomacy |
| the_bench_of_the_north | The Bench of the North | the_compacts_bench \| the_marriage_contract; available: Bench 80, five crowns' rulings accepted | 105 | Unlocks the identity *The Bench of the North*: no crown of the island declares war on Eekedor without defying the Court. | identity |

### L. The Ledger

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_counting_houses | The Counting Houses | — | 35 | Opens *The Ledger* (3.2): *Lend to a Crown*, *Call In a Debt*. | mechanic, unlock |
| the_paid_charter_watched | The Paid Charter Watched | the_counting_houses | 35 | Pertawn's yearly payment watched: a missed year lets Eekedor buy the town as a subject (an event). | map |
| clients_of_the_ledger | Clients of the Ledger | the_counting_houses | 35 | A crown owing more than a threshold becomes a client (opinion and military access while the debt stands). | diplomacy |
| land_for_debt | Land for Debt | clients_of_the_ledger | 35 | *Call In a Debt*'s land answer opened for great debts (a state). | map |
| the_salt_pans_of_oirt | The Salt-Pans of Oirt | the_counting_houses | 35 | The salt price war with Solenkovi: Oirt's salt undercuts the brine springs (income; Solenkovi's opinion −20) or a salt treaty (prices shared). | diplomacy |

### P. The League's Purse

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_compacts_partner | The Compact's Partner | — | 35 | Eekedor's seat beside Lerendor in the Sounding Whale; the Compact's protection offers carry Eekedor's credit. | diplomacy |
| lorviks_debt | Lorvik's Debt | the_compacts_partner | 35 | Lerendor's debt as leverage: once a decade, Lerendor's Speakers' Hall's balance may be moved 0.10 by the houses' word (the creditor heard in the Hall). | mechanic |
| the_war_chest | The Compact's War Chest | lorviks_debt | 70 | A war chest for the Compact (a political power and production fund lent to members at war with a non-member). | diplomacy |
| the_whale_oil_bought | The Whale-Oil Bought | the_compacts_partner | 35 | Nordwind's oil bought by the houses: the whale feud judged at Vaagvik (Lorvik's litany or Nordwind's boats). | diplomacy |

### D. The Drained Marsh

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_drainers | The Drainers | the_counting_houses | 35 | Opens *Raise a Dike* on Sessur's marsh states (a marsh state turned to grain land and a claim, the settlement mechanic). | unlock, map |
| a_charter_for_the_reeds | A Charter for the Reeds | the_drainers; excl the_dikes_by_night | 35 | Sessur's Marsh-Reeve Oskel offered a charter: half the marsh drained by consent (two states' claims; Sessur's opinion +20). | diplomacy, map |
| the_dikes_by_night | The Dikes by Night | the_drainers; excl a_charter_for_the_reeds | 35 | The dikes raised without leave: claims on every marsh state; Sessur may cut a dike in a night (an event); reed fever in the marsh. | map |
| paid_in_grain | Paid in Grain | a_charter_for_the_reeds \| the_dikes_by_night; available: two marsh states drained | 70 | The drained land cored and settled; the grain trade's income. | map |

### W. Lend in War

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| ledgers_at_war | Ledgers at War | — (available: `zin_war_of_last_crowns`) | 14 | Opens the dividing choice. | event |
| lend_to_all | Lend to All | ledgers_at_war; excl lend_to_one | 35 | Historical. Every side may borrow: interest doubled; no side trusts Eekedor (opinion −10 with every belligerent). | diplomacy |
| lend_to_one | Lend to One | ledgers_at_war; excl lend_to_all | 35 | One side's banker: its opinion +40 and a defensive pact; its debts lost if it loses. | diplomacy |
| the_steelyard | The Steelyard | lend_to_all \| lend_to_one | 35 | Opens *Weigh Them Off* (3.3). | unlock |

### F. The Debt of the Crowns (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_debt_of_the_crowns | The Debt of the Crowns | — | 35 | Loans to the Middle Lands' successor crowns: each borrowing crown a client. | diplomacy |
| a_default_answered | A Default Answered | the_debt_of_the_crowns | 35 | A defaulting crown: a state for the debt, the Court's ruling, or forgiveness for a treaty. | map, diplomacy |
| the_judgement_of_vaagvik | The Judgement of Vaagvik | the_debt_of_the_crowns; available: 4A 1784 | 35 | The Court's judgement ends the Sceptre War (F15): Bench +30; both Leren crowns' guarantee of Eekedor. | diplomacy, identity |

**Total:** 6 (B) + 5 (L) + 4 (P) + 4 (D) + 4 (W) + 3 (F) = **26** focuses against 33. Eekedor's play is the Court, the Ledger and the Steelyard; most of its moves are decisions, and the focuses open them. The plan proposes 26 (answer 273: size is never a goal).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Offer the Bench* | the_arbitration_court | a standing rivalry between two crowns of the north | 25 PP | 3.1 | 180 d | always |
| *Lend to a Crown* | the_counting_houses | — | the loan | 3.2 | 90 d per crown | to the Compact first |
| *Call In a Debt* | the_counting_houses | a debt due | none | 3.2 | 365 d per crown | when a debtor turns hostile |
| *Raise a Dike* | the_drainers | a marsh state beside Eekedor | 50 PP | the settlement mechanic | — | one at a time |
| *Weigh Them Off* | the_steelyard | a state besieged | Ledger silver | 3.3 | once per war | when the capital is threatened |

**Missions:** *Every Crown Before the Bench* (five crowns accept rulings within a decade: Bench +20).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| B | 6 | 100% | 0 | 0 | 0 | 0 | 1 | 1 |
| L | 5 | 100% | 0 | debt states | 0 | Pertawn; clients | 0 | 2 |
| P | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| D | 4 | 100% | marsh states | drained states | 0 | 0 | 0 | 1 |
| W | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| F | 3 | 100% | 0 | debt states | 0 | clients | 1 | 0 |

## 13. Layout intent

B at columns 0 to 5, L at 7 to 11, P at 13 to 15, D at 17 to 19, W at 21 to 23; F in its own band under B and L. About 24 columns by 8 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the council's spirits, the counting houses' buildings, the Compact partner's ideas, the ledgers at war's experience. Kept by key: `the_arbitration_court`, `the_counting_houses`, `the_compacts_partner`, `ledgers_at_war`.

## 15. Achievement hooks

*Weighed Off*: end a siege of the capital by the Steelyard (hard). *Every Crown Before the Bench*: five crowns accept rulings (hard). *Paid in Grain*: drain the marsh by charter and settle it (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **May the Court's rulings bind crowns outside the north?** **Lead decision (recommended):** no; the Court judges the island's crowns and the Compact's members, and a crown of the Middle Lands is only its debtor.

## 17. Asset needs

Focus badges paused. Decision icons: Offer the Bench, Lend to a Crown, Call In a Debt, Raise a Dike, Weigh Them Off. Event pictures: The Arbitration Court; The Steelyard; A Dike Cut in the Night; The Judgement of Vaagvik.

## 18. Promotion

On the lead's approval the plan becomes Eekedor's section of `docs/specs/05_focus_trees/regional/north_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

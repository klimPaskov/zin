# Lambin: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/west_lands.md` (Lambin) and the realm file `docs/world/realms/west_lands.md` (Lambin), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- K68 (a banked field above Faennon was ploughed in common before Aen under the law that no blood is shed on sown ground; Branorn's granaries);
- the approved Gunwyn plan: the Harvest Truce of 1749 (Lambin brings Herlic and Girdon's Warden-Speaker to the peace-field), CP 03, and the Ford Council;
- the Western Crossing spec (the pledges by event; Lambin's downs men pledge on the historical path);
- the peoples' spec `men.md`.

**Base material:** the realm file (Lambin, Gunwyn, Girdon, Lothoro, Welce-Gwit); the conflict `west_pulled_stone` (mediation) and the Harvest Truce; the current tree `common/national_focus/zin_regional_lambin.txt` (tag `LAB`) and its section in `docs/specs/05_focus_trees/regional/west_lands.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_lambin`: 33 focuses in six routes, from 0% to 43% strict (Lord Werl's court 20%, the granaries of the downs 0%, the peace of the West 43%, the old claims 17%, the lances 20%, the call from the ford 20%). `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

**Lambin on 1 Thaw 4A 1748** is the farmers of the eastern downs, native and settler intermarried: 5 states, about 0.25 million, seat Faennon. It is free and neutral ground. Lord Cadric of the Granaries, of Branorn's line, rules it. A banked field above Faennon was ploughed in common before Aen under the law that no blood is shed on sown ground. Since 2A 380 Branorn's granaries have made Lambin the neutral ground where feuding courts meet. It wants to stay out of every war and sell to both sides.

- History: in 1749 Lord Cadric brings Herlic and Girdon's Warden-Speaker to the peace-field for the Harvest Truce. Its downs men pledge to the Crossing on the historical path. In the Fifth Age the peace-field hosts the West's moots and, in 4A 1784, the vote on the Western Crown, where the moot refuses every candidate.

**The first real choice:** when the Harvest Truce breaks (CP 03), stay on the field, or take a side.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The peace-field and its law; Branorn's granaries | owner (K68) |
| Lord Cadric; the granaries since 2A 380 | chapter canon |
| The Harvest Truce on the field (1749) | the Gunwyn plan (proposed) |
| The downs men's pledge to the Crossing | the Crossing spec |
| The Peace-Field and the Granaries as mechanics, the Downs March, the Peace-Field League, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Peace-Field (proposed)

A treaty signed on the field (*Host a Treaty on the Field*, a decision for two realms at war or in a quarrel) gives both signers a lasting truce: no war between them for ten years, and each one's opinion of Lambin +20. Blood shed on the field is a curse on the realm that shed it: lost legitimacy across the West for a generation (every West Lands realm's opinion of it −30 for 20 years, and its stability −10%). Lambin itself can never declare war while the field stands neutral.

### 3.2 Branorn's Granaries (proposed)

Grain sold in famine or war (*Sell from the Granaries*, a decision to a starving or warring realm) at a price that buys Lambin's freedom: a guarantee of Lambin's independence from the buyer for five years, and political power. A realm that has bought grain may not join a war on Lambin while the guarantee lasts. Grain sold to both sides of one war counts double for *The Field Kept*.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Peace-Field (block P) | Neutrality, and the West's court for every treaty | Stay on the field, or take a side | The Peace-Field League |
| R2 Branorn's Granaries (block G) | Freedom bought in famine | — | A realm that feeds its neighbours and cannot be crossed |
| R3 The Downs March (block D) | Join the Girdon league as a settler Wardenry | — | The Downs March |
| R4 The Pledge (block C) | The downs men go to the Crossing | — | The pledge that breaks the neutrality |
| R5 The Moots of the Age (block F, Fifth Age) | The Moot of the Ford and the Ford Council | — | Six courts at the table |

## 5. Every way the downs grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| Marriage | more of the downs, with Gunwyn's clans and Girdon's Lothoro (marriage pacts; union by consent) | *Marriages on the Downs* |
| A toll | the neutral market made a toll of its own (income from every treaty signed) | *The Neutral Market* |
| Settlement | the Swamp Forests' edge, with Welce-Gwit's guides (`zin_pp_men_settle_open`) | *The Swamp's Edge* |
| Trade | the granaries' reach to far lands (trade deals by sea) | *Grain for the Sea* |
| Formable | the Downs March (Lambin with Lothoro by charter); the Peace-Field League (a mediator body) | sections 10 |

## 6. Conflicts short of war

Mediation over `west_pulled_stone`; grain sales to both sides; the Harvest Truce of 1749.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Gunwyn plan | the Harvest Truce signed on the field (`zin_west_truce`); the Ford Council meets on it |
| The Western Crossing (`western_crossing.md`) | the downs men's pledge by event (`zin_west.31`) breaks the field's neutrality |
| Girdon's tree (`girdon.md`) | the Downs March joins the League of the Fords |
| The peoples' spec (`men.md`) | `zin_pp_men_add_fealty`; `zin_pp_men_settle_open` (the swamp's edge) |

### Flags other systems read

The old tree sets one flag, and no other file reads it (the flag check finds none). The new tree `zin_lambin` sets no flag another system reads today.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Moot of the Ford (1761)** meets on Lambin's field.
- **The Ford Council (F17, from 1778)** sits on the peace-field, and in 4A 1784 the moot refuses every candidate for the Western Crown.

## 9. AI

- **Historical:**
  - the Harvest Truce hosted in 1749;
  - the field kept when the truce breaks;
  - grain sold to both sides;
  - the downs men pledged to the Crossing by the event;
  - in the Fifth Age the moots and the Ford Council hosted.
- **Factors:** the wars around it; famine; the field's standing.
- **Scenarios:**
  - S1 historical start;
  - S2 1749, the Harvest Truce;
  - S3 CP 03, both sides of the dividing choice;
  - S4 a famine (the granaries);
  - S5 Fifth Age, the Ford Council.

## 10. The tree, focus by focus

### P. The Peace-Field

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_peace_of_the_west | The Peace of the West | — | 35 | Opens *The Peace-Field* (3.1) and *Host a Treaty on the Field*. | mechanic |
| host_the_peace_talks | Host the Peace Talks | the_peace_of_the_west | 35 | The Harvest Truce brought to the field (1749): the truce's terms on the field; Gunwyn's and Girdon's opinion +15. | diplomacy |
| the_truce_breaks | The Truce Breaks | host_the_peace_talks; available: CP 03 | 14 | Opens the dividing choice. | event |
| the_neutral_ground | The Neutral Ground | the_truce_breaks; excl take_a_side | 35 | Historical. The field kept: stability +10%; no war may be declared on Lambin by a realm that signed on it. | politics |
| take_a_side | Take a Side | the_truce_breaks; excl the_neutral_ground | 35 | Lambin joins Gunwyn's or Girdon's side; the field's neutrality lost (3.1's protection ends). | diplomacy |
| the_peace_field_league | The Peace-Field League | the_neutral_ground; two treaties signed on the field | 105 | Unlocks the identity *The Peace-Field League* (a permanent mediator body). | identity |

### G. Branorn's Granaries

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| granaries_of_the_downs | The Granaries of the Downs | the_peace_of_the_west | 35 | Opens *Branorn's Granaries* (3.2). | mechanic, unlock |
| the_neutral_market | The Neutral Market | granaries_of_the_downs | 35 | The market made a toll: income from every treaty signed on the field. | economy |
| grain_for_the_sea | Grain for the Sea | granaries_of_the_downs | 35 | The granaries' reach by sea: trade deals with far lands. | economy |

### D. The Downs March

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| marriages_on_the_downs | Marriages on the Downs | the_peace_of_the_west | 35 | Marriage pacts with Gunwyn's clans and Girdon's Lothoro. | diplomacy |
| the_swamps_edge | The Swamp's Edge | marriages_on_the_downs | 70 | The Swamp Forests' edge settled with Welce-Gwit's guides (`zin_pp_men_settle_open`). | map |
| the_downs_march | The Downs March | marriages_on_the_downs; Lothoro by charter | 105 | Lambin with Lothoro by charter, the old Wardenry: unlocks the formable *The Downs March*; Girdon's League of the Fords joined. | identity |

### C. The Pledge

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_call_from_the_ford | The Call from the Ford | the_peace_of_the_west; available: the Call to Cross | 14 | The Crossing's call weighed: the pledge's AI chance raised by the grudge; a pledge ends the field's neutrality. | event |
| bread_for_the_host | Bread for the Host | the_call_from_the_ford | 35 | The granaries feed the Crossing's host: the pledged hosts' supply; Lambin's guarantee from every member. | economy |

### F. The Moots of the Age (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_moot_on_the_field | The Moot on the Field | date 1761 | 35 | The Moot of the Ford meets on the field: every attending realm's opinion +10. | diplomacy |
| the_ford_council | The Ford Council | the_moot_on_the_field; date 1778 | 70 | F17's council sits on the peace-field: Lambin's vote counts double; a refusal of every candidate keeps the West crownless (1784). | diplomacy |

**Total:** 6 (P) + 3 (G) + 3 (D) + 2 (C) + 2 (F) = **16** focuses against 33. The cut is the old tree's generic court, horse-run and lance steps. The plan proposes 16 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Host a Treaty on the Field* | the_peace_of_the_west | two realms at war or in a quarrel, both willing | 25 PP | 3.1 | 365 d | always when asked |
| *Sell from the Granaries* | granaries_of_the_downs | a starving or warring realm | none | 3.2 | 180 d | to both sides |

**Missions:** *The Field Kept* (see two treaties signed on the field without blood).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| P | 6 | 100% | 0 | 0 | 0 | 0 | 1 identity | 1 |
| G | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| D | 3 | 100% | 0 | the swamp's edge | 0 | Lothoro (charter) | 1 formable | 0 |
| C | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

P at columns 0 to 4, G at 5 to 7, D at 8 to 10, C at 11 to 12; F in its own band. About 13 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

- **Kept by key:** `the_peace_of_the_west`, `host_the_peace_talks`, `the_neutral_ground`, `granaries_of_the_downs`, `grain_for_the_sea`, `the_call_from_the_ford`, `bread_for_the_host`.
- **Cut:** Lord Werl's court (its ruler is Lord Cadric of Branorn's line now), the old stations, the horse runs, the mill towns, the lances and the levies.
- **The tree id** becomes `zin_lambin`. The character ids stay.

## 15. Achievement hooks

*The Field Kept*: see two treaties signed on the field without blood (medium). *Sown Ground*: feed three realms in one famine (medium). *Six Courts at the Table*: host the Ford Council with every candidate for the Western Crown present (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Host a Treaty on the Field, Sell from the Granaries. Event pictures: The Peace-Field above Faennon; Branorn's Granaries; The Ford Council on the Field.

## 18. Promotion

On the lead's approval the plan becomes Lambin's section of `docs/specs/05_focus_trees/regional/west_lands.md`, and its mechanics go to a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

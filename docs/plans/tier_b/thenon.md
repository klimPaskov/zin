# Thenon: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/west_lands.md` (Thenon, earned: proposed for tier B) and the realm file `docs/world/realms/west_lands.md` (Thenon), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answer 39 (Thenon fights on Gunwyn's side on the first day);
- K68 (the First Folk of the warm south-west gave the hungry neck-clans olives and married them; the Mother Olive of Tummin, regrafted from the small folk's orchards after the blight);
- the approved Gunwyn plan (the first-day war, the Harvest Truce, the war-king's peace, the Crossing);
- the Western Crossing spec (Thenon pledges if its grudge holds);
- the peoples' spec `men.md`.

**Base material:** the realm file (Thenon, Lonbo, Sarudon, Welce-Gwit, Werlendor, Girdon, Corogon); the conflicts `west_dye_debt`, `west_swamp_edge`, the cattle tolls; today Thenon (`THN`) loads the shared West tree (`zin_shared_west_lands`) with no branch of its own.

**MCP baseline:** Thenon's current focuses are the shared West tree's generic trunk. `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_west_lands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Thenon on 1 Thaw 4A 1748** is the warm lowland: men, heirs of the First Folk and the neck-clans, 8 states, about 0.5 million, seat Tummin, where the Mother Olive stands. It is free and at war on the first day on Gunwyn's side. King Cadlic of the Sarudwyn rules, a clan king judged by the Mother Olive's harvest. The First Folk of the warm south-west gave the hungry neck-clans olives and married them. In the Settler Wars Thenon paid the settlers in cattle and olives and was left its king as a Bound King; when the Wardenries fell it simply stopped paying. The olive folk's last words survive as a few place-names that nobody understands.

- History: Thenon fights beside Gunwyn by marriage and cattle in 1748, and pledges to the Crossing if its grudge holds. In the Fifth Age comes the Mother Olive's year: a blight, a bad king or a good harvest decides whether the Sarudwyn keep the crown. Their old claim on Sarudon, their ford-market before the settlers came, wakes.

**The first real choice:** in the first-day war and the Crossing, fight beside Gunwyn by marriage and cattle, or keep the harvest.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The First Folk and the neck-clans; the olives; the Mother Olive regrafted | owner (K68) |
| On Gunwyn's side on the first day | owner (answer 39) |
| The Bound King's tribute and its end | chapter canon |
| The pledge if the grudge holds | the Crossing spec |
| The Mother Olive and the Bound King's Tribute as mechanics, Yllan, the Orchard Realm, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Mother Olive (proposed)

Each autumn the Mother Olive's harvest is a legitimacy roll for the king (an event). A good harvest gives stability +5% for the year. A failed harvest opens a succession crisis: the clans may call another Sarudwyn to the crown within the year. The remedy is a regraft from Lonbo's orchards (*Carry a Graft from Lonbo*, a decision that needs Lonbo's courtesy). It must be carried in person (the ruler away for 60 days), and it ends the crisis.

### 3.2 The Bound King's Tribute (proposed)

Corogon still keeps the old roll of Thenon's tribute from the Settler Wars. A Crown Holding (Corogon, or Aenor through it) may demand it again (an event).
- **Pay:** cattle and olives each year; Corogon's opinion +20; the clans' bitterness (stability −5%).
- **Refuse:** a crisis with the Crown Holding (a claim on a Thenon state for Corogon); every native crown's opinion of Thenon +15.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Mother Olive (block M) | The king judged by the harvest | — | The graft from Lonbo |
| R2 The Olive Crown (block Y) | Yllan, the First Folk's crown | — | Yllan; Sarudon by law |
| R3 Gunwyn's Queen (block Q) | The marriage line | Beside Gunwyn, or keep the harvest | A native crown bound to the Rookwyn |
| R4 The Olive Road (block R) | The olives sold north | — | A trading crown beholden to no king |
| R5 The Tribute Refused (block T) | The Bound King's tribute asked again | — | Paid No Tribute |
| R6 The Mother Olive's Year (block F, Fifth Age) | A blight, a bad king or a good harvest | — | The Orchard Realm |

## 5. Every way the lowland grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Courtesy and grafts | Lonbo's orchards (a pact of grafts; a union by courtesy for the Orchard Realm) | *Grafts from Lonbo* |
| Law | Sarudon, by the old claim of the Sarudwyn (`west_dye_debt`, a claim pressed by law at the moot) | *The Sarudwyn's Claim* |
| Friendship | Welce-Gwit's forest edge (a friendship pact; the swamp's edge shared) | *Friends at the Swamp's Edge* |
| Marriage | Werlendor's lowland edge (a marriage pact) | *A Bride for the Erg* |
| Settlement | the wild lowland (`zin_pp_men_settle_open`) | *The Wild Lowland* |
| Tolls broken | Girdon's tolls on its cattle (a trade fight won) | *The Cattle Roads Free* |
| Formable | Yllan, the Olive Crown; the Orchard Realm (Thenon with Lonbo) | sections 10 |

## 6. Conflicts short of war

`west_dye_debt` (the Sarudon claim by law); cattle-toll fights with Girdon; `west_swamp_edge` (Welce-Gwit's claim); marriage politics with the Rookwyn.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Gunwyn plan | the first-day war beside Gunwyn; the marriage line to the Rookwyn |
| The Western Crossing (`western_crossing.md`) | the pledge by event (`zin_west.31`) if the grudge holds; the relief route |
| Corogon (the Crown Holding) | the Bound King's Tribute |
| The Einar journey | `zin_einar_heeded` (*The War-King Heeded*) |
| The peoples' spec (`men.md`) | `zin_pp_men_add_fealty` (the clans at the harvest); `zin_pp_men_settle_open` |

### Flags other systems read

Thenon leaves the shared West tree (its `original_tag = THN` entry is removed there). Two flags that tree's trunk sets are read elsewhere, and the new tree `zin_thenon` answers each.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_einar_heeded` | `the_war_king_heeded` (The War-King Heeded), once `zin_einar_named` | the Afrit decisions, the Company decisions and Gunwyn's tree (`00_contract_additions.md`): Thenon's king heeds the war-king it fought beside |
| `zin_lost_cause_member` | `riders_for_the_relief` (Riders for the Relief), on the relief route (`zin_west_route_relief`) | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): Thenon's riders ride with the relief of Aenor, as Girdon's wardens do |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Mother Olive's year:** a blight, a bad king or a good harvest decides whether the Sarudwyn keep the crown.
- **The Sarudon claim wakes:** pressed by law at the moot.
- **The Crossing's pledge in F17's moot:** Thenon's vote for the Western Crown.

## 9. AI

- **Historical:**
  - beside Gunwyn on the first day;
  - the harvest kept with a graft from Lonbo when it fails;
  - the pledge to the Crossing by the event;
  - the tribute refused if asked;
  - in the Fifth Age a good harvest and the Sarudon claim pressed by law.
- **Factors:** the harvest; the grudge; Corogon's demand.
- **Scenarios:**
  - S1 historical start (at war beside Gunwyn);
  - S2 a failed harvest;
  - S3 the tribute demanded;
  - S4 the Crossing's call;
  - S5 Fifth Age, the Mother Olive's year.

## 10. The tree, focus by focus

### M. The Mother Olive

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_mother_olive | The Mother Olive | — | 35 | Opens *The Mother Olive* (3.1). | mechanic |
| grafts_from_lonbo | Grafts from Lonbo | the_mother_olive | 35 | A pact of grafts with Lonbo; opens *Carry a Graft from Lonbo*. | diplomacy, unlock |
| the_olive_folks_names | The Olive Folk's Names | the_mother_olive | 35 | The place-names nobody understands kept in the rolls: stability +5%; the First Folk's claim to the lowland's oldest name begun. | identity |

### Y. The Olive Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_sarudwyns_claim | The Sarudwyn's Claim | the_olive_folks_names | 35 | The old claim on Sarudon pressed by law at the moot (a claim; the `west_dye_debt` quarrel). | map |
| friends_at_the_swamps_edge | Friends at the Swamp's Edge | the_mother_olive | 35 | A friendship pact with Welce-Gwit; the swamp's edge shared. | diplomacy |
| yllan_the_olive_crown | Yllan, the Olive Crown | the_sarudwyns_claim; Sarudon held, Lonbo's orchards by courtesy | 105 | Unlocks the formable *Yllan, the Olive Crown*. | identity |

### Q. Gunwyn's Queen

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_first_days_war | The First Day's War | the_mother_olive | 14 | Opens the dividing choice. | event |
| by_marriage_and_cattle | By Marriage and Cattle | the_first_days_war; excl keep_the_harvest | 35 | Historical. Beside Gunwyn: the riders join its war; a marriage into the Rookwyn (Gunwyn's opinion +25). | diplomacy |
| keep_the_harvest | Keep the Harvest | the_first_days_war; excl by_marriage_and_cattle | 35 | Out of the war: a white peace; the harvest's yield +20% for three years; Gunwyn's opinion −20. | economy |
| riders_for_the_relief | Riders for the Relief | by_marriage_and_cattle; available: `zin_west_route_relief` | 35 | Flag `zin_lost_cause_member`; Thenon's riders with the relief. | military |
| the_war_king_heeded | The War-King Heeded | the_first_days_war; available: `zin_einar_named` | 35 | Flag `zin_einar_heeded`. | diplomacy |

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The focus sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

### R. The Olive Road

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_olive_road | The Olive Road | the_mother_olive | 35 | Olives sold north: trade deals with three realms; income. | economy |
| the_cattle_roads_free | The Cattle Roads Free | the_olive_road | 35 | Girdon's tolls on the cattle broken in a trade fight (the tolls end; Girdon's opinion −15). | economy |

### T. The Tribute Refused

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_bound_kings_roll | The Bound King's Roll | the_mother_olive | 35 | Opens *The Bound King's Tribute* (3.2). | mechanic |
| paid_no_tribute | Paid No Tribute | the_bound_kings_roll; the tribute demanded and refused | 70 | The refusal made law: every native crown's opinion +15; a guarantee from Gunwyn. | diplomacy |

### F. The Mother Olive's Year (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_mother_olives_year | The Mother Olive's Year | — | 14 | The year's harvest decides the crown: a blight, a bad king or a good harvest (an event chain). | event |
| the_wild_lowland | The Wild Lowland | the_mother_olives_year | 70 | The wild lowland settled (`zin_pp_men_settle_open`). | map |
| the_orchard_realm | The Orchard Realm | the_mother_olives_year; Lonbo joined by courtesy | 105 | Unlocks the formable *The Orchard Realm* (Thenon with Lonbo). | identity |
| a_bride_for_the_erg | A Bride for the Erg | — | 35 | A marriage pact with Werlendor's lowland edge. | diplomacy |

**Total:** 3 (M) + 3 (Y) + 5 (Q) + 2 (R) + 2 (T) + 4 (F) = **19** focuses. A new tree; the shared tree's generic trunk goes. The plan proposes 19 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Carry a Graft from Lonbo* | grafts_from_lonbo | a failed harvest; Lonbo's opinion 0 or more | 50 PP | 3.1 (the crisis ended; the ruler away 60 days) | 365 d | always after a failed harvest |

**Missions:** *A Graft from Lonbo* (save a failed Mother Olive by a graft carried in person).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| M | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| Y | 3 | 100% | Sarudon | 0 | 0 | 0 | 1 formable | 0 |
| Q | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| R | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| T | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 4 | 100% | 0 | the wild lowland | 0 | 0 | 1 formable | 0 |

## 13. Layout intent

M at columns 0 to 2, Y at 3 to 5, Q at 6 to 10, R at 11 to 12, T at 13 to 14; F in its own band. About 15 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Thenon leaves `zin_shared_west_lands`; nothing of the shared tree is kept for it except the two flags' meanings. The tag stays `THN`.

## 15. Achievement hooks

*A Graft from Lonbo*: save a failed Mother Olive by a graft carried in person (medium). *The Crown of the First Folk*: form Yllan with Sarudon won by law (hard). *Paid No Tribute*: refuse the Bound King's tribute and keep the crown (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Carry a Graft from Lonbo. Event pictures: The Mother Olive of Tummin; The Harvest Judged; The Bound King's Roll.

## 18. Promotion

On the lead's approval the plan becomes Thenon's section of `docs/specs/05_focus_trees/regional/west_lands.md`, and its mechanics go to a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

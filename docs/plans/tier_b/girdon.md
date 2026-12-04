# Girdon: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/west_lands.md` (Girdon) and the realm file `docs/world/realms/west_lands.md` (Girdon), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answers 26 and 39 (the western war burns on the first day; its sides);
- K68 (in 1A 640 Isaran I planted captains at every ford of the Grey River, and each laid a stone from his ford at Arligon);
- the approved Gunwyn plan (`docs/plans/gunwyn_rework/plan.md`): the War of the Pulled Stone is the one declared war of the first day; the Harvest Truce of 1749; the feud widened at CP 03; the war-king's peace at CP 04; after the truce, quarrels with Gunwyn reach only border wars until CP 18; sown ground and Girdon's Stone Line;
- the Western Crossing spec `docs/specs/04_mechanics/western_crossing.md` (the pledges by event, the relief route);
- the peoples' spec `men.md`.

**Base material:** the realm file (Girdon, Lothoro, Canako, Maune, Saopon, Kradlon, Corogon, Gromkerm, Lambin); the conflicts `west_pulled_stone`, `west_wife_oath`, `west_fog_gate`, `west_ford_remembers`, `west_letter`; the current tree `common/national_focus/zin_regional_girdon.txt` (tag `GIR`) and its section in `docs/specs/05_focus_trees/regional/west_lands.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_girdon`: 37 focuses in six routes, from 20% to 63% strict (the wardens' assembly 40%, the ford wardens 63%, the river barges 20%, Girdon's friends 38%, the warden companies 20%, a delegate to the ford 33%). `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

**Girdon on 1 Thaw 4A 1748** is the ford-wardens of the Grey River's south bank and the farmers of the Girdon plain: men, settlers of Merandor's blood. It has 4 states and about 0.75 million, seat Arligon, the bridge-city at the head of the stone line. It is at war on the first day and leads its side. Warden-Speaker Imro of Davro Ford, chosen by the ford-wardens, leads it. In 1A 640 Isaran I planted captains at every ford of the Grey River to hold the north. Each carried a stone from his own ford to Arligon and laid it in the river, making one line of stepping-stones. Girdon is the heir of the Ford March, and its wardens still take the name of the ford they guard. In 4A 1695 it raised the toll-tower on the north bank that began the War of the Pulled Stone.

- History: Girdon fights the first-day war at the fords with Saopon and Werlendor beside it, Daskund's sappers before its walls and Corogon's silver in its chest. It swears the Harvest Truce of 1749, sees the feud widen at CP 03, and accepts the war-king's peace at CP 04. Because it accepted that peace, it pledges to the Crossing, and its wardens ride in the host that takes Parim.

**The first real choice:** after the war-king's peace (CP 04), accept it and the Crossing with the West, or hold the north bank with Corogon's silver and stand apart.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The western war burns on the first day; its sides | owner (answers 26, 39) |
| Isaran's stones at the fords (1A 640) | owner (K68) |
| The toll-tower of 4A 1695; the stone pulled in 4A 1702 | chapter canon |
| The Harvest Truce; the war-king's peace (CP 04); the Crossing's pledges | the Gunwyn plan; the Crossing spec |
| The Stone Line, Corogon's Silver, the Wardens' Names as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Stone Line (proposed; shared with Gunwyn's sown ground)

Each ford state holds a stone. A pulled stone lowers the state's compliance and opens a claim for whoever sows the far bank (Gunwyn's *Sow the Ground*). Laying a stone back is a treaty, never a conquest (*Lay the Stone Back*, a decision with both banks' consent): the claim ends, the state's compliance returns, and both realms' opinion of each other rises by 20.

### 3.2 Corogon's Silver (proposed)

Corogon pays Girdon a yearly subsidy in Aenor's name (political power and equipment) that keeps the war going and binds Girdon to the crown's interest (Aenor's and Corogon's opinion of Girdon +10 a year). Refusing it (*Refuse the Silver*) is a defiance Corogon remembers: a lasting opinion −30, and the `west_letter` quarrel opens.

### 3.3 The Wardens' Names (proposed)

A warden takes the name of the ford he guards. Each held ford is a seat in the river-court: a seat adds to the Warden-Speaker's authority (stability +1% per seat), and a ford lost is a seat lost, with a mission to win it back by treaty within two years. The Warden-Speaker can fall when the court has lost half its seats (*The Ford Remembers*, 1766 to 1770).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Stone Line (block S) | The fords, the stones and the court | — | The Wardens' Names; the stones laid back |
| R2 The War-King's Peace (block P, CP 04) | The peace and the Crossing | Accept the peace, or hold the north bank | The Crossing, or Aenor's Silver |
| R3 The Ford March Restored (block M) | The old Wardenry of the Grey River | — | Lothoro, Canako and Maune by charter |
| R4 The League of the Fords (block L) | The settler candidate for the Western Crown | — | Saopon, Kradlon and the small towns |
| R5 Aenor's Silver (block A) | Corogon's subsidy to the end | — | The Crown Holding's strongest western friend |
| R6 The Moot of the Ford (block F, Fifth Age) | One law or two at the river | — | The Wardens' Commonwealth, or Two Laws |

## 5. Every way the wardens grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| Levy and marriage | Lothoro's grain valley (never by war while its oath holds; a subject by marriage and levy) | *The Wife's Oath* |
| Sowing and treaty | the north bank of the Grey Ford (after 1761, by sowing and a treaty at the Moot of the Ford) | *The North Bank Sown* |
| Charter | Maune's gate (a charter: a subject that keeps its gate) | *The Gate of Maune* |
| League members | Canako's locks and Saopon's guilds (league members of the Fords) | *The League of the Fords* |
| Courtesy | Gromkerm's iron (a trade of courtesy with the dwarf hold) | *Iron by Courtesy* |
| Formable | the Ford March; the League of the Fords; the Wardens' Commonwealth | sections 10 |

## 6. Conflicts short of war

`west_pulled_stone` (raids, hostage exchange, the peace-field, toll and trade fights); `west_wife_oath` (levy demands, grain embargo); `west_fog_gate` (the toll fight at Maune); `west_ford_remembers` (the truth of the drowned hostage); `west_letter` (Corogon's silver). After the Harvest Truce, Girdon's quarrels with Gunwyn reach only border wars until CP 18 (the Gunwyn plan's checkpoint rule).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Gunwyn plan | the first-day war; the Harvest Truce (`zin_west_truce`); sown ground and the Stone Line; the blood-price and the truth of the drowned hostage (*Ask at the Ford*) |
| The Western Crossing (`western_crossing.md`) | the pledge by event (`zin_west.31`; Girdon pledges if it accepted the war-king's peace); the relief route (`zin_west_route_relief`) |
| Corogon and Aenor | Corogon's Silver (`west_letter`) |
| The peoples' spec (`men.md`) | `zin_pp_men_add_fealty` (the wardens' oath); `zin_pp_men_homage_open` (Lothoro, Maune) |

### Flags other systems read

The old tree sets one flag that other files read; the tree id becomes `zin_girdon` and the flag keeps its name.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_lost_cause_member` | `wardens_for_the_relief` (Wardens for the Relief), on the relief route (`zin_west_route_relief`) | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): Girdon's wardens ride with the relief of Aenor |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Moot of the Ford (1761):** Girdon chooses one law on both banks (the Wardens' Commonwealth) or two (the banks kept apart, the wardens a standing border-court).
- **The Ford Remembers (1766 to 1770):** the truth of the drowned hostage comes out, and the Warden-Speaker may fall (3.3).
- **The Western Crown (F17, 1778 to 1790):** Girdon as the League of the Fords' candidate.

## 9. AI

- **Historical:**
  - the fords held; the Harvest Truce sworn in 1749;
  - Corogon's silver taken until the war-king's peace, then the peace accepted;
  - the pledge to the Crossing by the event;
  - in the Fifth Age two laws at the Moot of the Ford, and the League as the settler candidate.
- **Factors:** the court's seats; the truce; Corogon's silver; the grudge with Gunwyn.
- **Scenarios:**
  - S1 historical start (at war);
  - S2 the Harvest Truce and CP 03;
  - S3 CP 04, both sides of the dividing choice;
  - S4 a stone laid back by treaty;
  - S5 Fifth Age, the Moot of the Ford.

## 10. The tree, focus by focus

### S. The Stone Line

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| wardens_assembly | The Wardens' Assembly | — | 35 | The river-court seated: opens *The Wardens' Names* (3.3). | politics |
| the_ford_wardens | The Ford-Wardens | wardens_assembly | 35 | Opens *The Stone Line* (3.1) and *Lay the Stone Back*. | mechanic |
| walls_at_the_ford | Walls at the Ford | the_ford_wardens | 35 | Forts at the Grey Ford's south bank; Davro Ford's garrison. | military |
| the_blood_price | The Blood Price | the_ford_wardens | 35 | The drowned hostage's wergild answered: pay it (Gunwyn's grudge −15) or refuse (the `west_ford_remembers` quarrel kept open). | diplomacy |

### P. The War-King's Peace (CP 04)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_delegate_to_the_ford | A Delegate to the Ford | wardens_assembly; available: the war-king's peace offered | 14 | Opens the dividing choice. | event |
| accept_the_war_kings_peace | Accept the War-King's Peace | a_delegate_to_the_ford; excl hold_the_north_bank | 35 | Historical. The feud ended; Girdon in the West's councils (the pledge's condition met); grudge with Gunwyn −20. | diplomacy |
| hold_the_north_bank | Hold the North Bank | a_delegate_to_the_ford; excl accept_the_war_kings_peace | 35 | The north bank held with Corogon's silver: claims on the Grey Ford's north bank; no pledge to the Crossing. | map |
| wardens_for_the_relief | Wardens for the Relief | accept_the_war_kings_peace; available: `zin_west_route_relief` | 35 | Flag `zin_lost_cause_member`; the wardens ride with the host that takes Parim. | military |

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The focus sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

### M. The Ford March Restored

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_wifes_oath | The Wife's Oath | the_ford_wardens | 35 | Lothoro's grain valley by levy and marriage (`zin_pp_men_homage_open`); never war while its oath holds. | diplomacy |
| the_gate_of_maune | The Gate of Maune | the_wifes_oath | 35 | Maune's gate by charter (a subject that keeps its gate; the fog-gate toll settled). | diplomacy |
| the_ford_march | The Ford March | the_gate_of_maune; Lothoro, Canako and Maune by charter | 105 | Unlocks the formable *The Ford March* (one law on both banks). | identity |

### L. The League of the Fords

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| river_barges | The River Barges | wardens_assembly | 35 | The barges and the mills of the plain: two civilian factories; river supply. | economy |
| the_league_of_the_fords | The League of the Fords | river_barges | 70 | Saopon's guilds and Canako's locks as league members (a faction of the Fords). | diplomacy |
| iron_by_courtesy | Iron by Courtesy | river_barges | 35 | Gromkerm's iron by a trade of courtesy (steel; the hold's opinion +15). | economy |

### A. Aenor's Silver

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| aenors_old_friend | Aenor's Old Friend | wardens_assembly | 35 | Opens *Corogon's Silver* (3.2) and *Refuse the Silver*. | mechanic, diplomacy |
| the_crown_holdings_friend | The Crown Holding's Friend | aenors_old_friend; hold_the_north_bank | 70 | Girdon bound to the crown's interest: a guarantee from Corogon; the subsidy doubled. | diplomacy |

### F. The Moot of the Ford (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_moot_of_the_ford | The Moot of the Ford | date 1761 | 14 | Opens the Fifth Age's choice. | event |
| the_north_bank_sown | The North Bank Sown | the_moot_of_the_ford | 70 | The north bank of the Grey Ford by sowing and treaty (cores on its ford states). | map |
| the_wardens_commonwealth | The Wardens' Commonwealth | the_moot_of_the_ford; excl two_laws_at_the_river | 105 | One law written down, no Warden-Speaker: unlocks the identity *The Wardens' Commonwealth*. | identity |
| two_laws_at_the_river | Two Laws at the River | the_moot_of_the_ford; excl the_wardens_commonwealth | 35 | Historical. The banks kept apart: the wardens a standing border-court (Gunwyn's and Girdon's quarrels settled in the court, stability +10%). | politics |

**Total:** 4 (S) + 4 (P) + 3 (M) + 3 (L) + 2 (A) + 4 (F) = **20** focuses against 37. The cut is the old tree's experience and generic steps (the warden companies, the bows, the pikes, the levy, the yards and the arsenal). The plan proposes 20 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Lay the Stone Back* | the_ford_wardens | a pulled stone; the far bank's consent | 50 PP | 3.1 | 365 d | after the war-king's peace |
| *Refuse the Silver* | aenors_old_friend | the subsidy running | none | 3.2 | — | after accepting the peace |

**Missions:** *Win the Ford Back* (a lost ford's seat regained by treaty within two years).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| S | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| P | 4 | 100% | the north bank (hold) | 0 | 0 | 0 | 0 | 0 |
| M | 3 | 100% | 0 | 0 | 0 | Lothoro, Maune | 1 formable | 0 |
| L | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| A | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| F | 4 | 100% | 0 | the north bank's fords | 0 | 0 | 1 identity | 0 |

## 13. Layout intent

S at columns 0 to 3, P at 4 to 7, M at 8 to 10, L at 11 to 13, A at 14 to 15; F in its own band. About 16 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

- **Kept by key:** `wardens_assembly`, `the_ford_wardens`, `walls_at_the_ford`, `the_blood_price`, `a_delegate_to_the_ford`, `river_barges`, `aenors_old_friend`.
- **Renamed:** `wardens_for_the_relief` keeps its key and flag.
- **Cut:** the truce and feud parties (merged into the assembly), the experience steps and the stranded-wardens return.
- **The tree id** becomes `zin_girdon`. The character ids stay.

## 15. Achievement hooks

*Laid Back by Our Hands*: lay a pulled stone back by treaty, with both banks agreeing (hard). *Every Ford Named*: restore the Ford March with Lothoro and Canako joining by charter, never by war (hard). *Refused the Silver*: end Corogon's subsidy after taking it for ten years and keep your fords (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Lay the Stone Back. Event pictures: The Stone Line at Arligon; The Delegate at the Ford; The Moot of the Ford.

## 18. Promotion

On the lead's approval the plan becomes Girdon's section of `docs/specs/05_focus_trees/regional/west_lands.md`, and its mechanics go to a short mechanic spec beside the Gunwyn plan's. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

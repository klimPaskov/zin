# Kethria: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/east_lands.md` (Kethria) and the realm file `docs/world/realms/east_lands.md` (Kethria), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answers 16 and 276 (the owner keeps the name Kethria for the table's Alerhia) and answer 22 (Egyptian flood-temples and Elamite river-kingship, loosely mixed);
- K64 (the First Stair; Tarkia, the Bridge Kingdom; the Kalioth Crown) and K68 (the stair raised above the flood; the empty line);
- K64's deep past branch *The First Stair*, adopted 25 October 2026, kept unchanged;
- the eastern kings spec `docs/specs/04_mechanics/eastern_kings.md` and the shared East tree spec `docs/specs/05_focus_trees/shared/shared_east_lands.md` (lean, footholds, the Question of the East, the coalition of CP 14, the King of the East at CP 17);
- the East Lands rule that before `zin_afrit_revealed` no text names Afrit or the hidden council, and the Deliverer is `[zin_loc_deliverer]`;
- K54: the court's invented characters are men.

**Base material:** the realm file (Kethria, Nisaria, Sedo, Lethporia, Fosoco, Ostoroth, Zaunoth, Liotus); the conflicts `east_empty_line`, `east_ferry_right`, `east_rift_crossing`; the current tree `common/national_focus/zin_regional_alerhia.txt` (tag `ALR`) and its section in `docs/specs/05_focus_trees/regional/east_lands.md` (Alerhia, with its K64 branch).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_alerhia`: 50 focuses in one route (the Rift Crown), 20% strict, 33 generic. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

**Kethria on 1 Thaw 4A 1748** is the stair crown of the southern rift valley: 10 states, about 11 million, free and outside the war, seat Porrenva. King Ennaris III of the house of Porria rules, patron of Nisaria by marriage and crowned with Sedo's water. After the Breaking the valley raised a stair above the flood and crowned the man who carried the first stone. Its first stair is the oldest work of the East, worn into a bowl by four thousand years of feet, and its law is the East's oldest written law. It never knelt to the Kalioth and refused the Black Tribute in 1A 1214. In 3A 702 it burned Elzon's first fleet in its own harbour. Its scribes, the Hands of the Stair, keep the old title's line empty rather than write Ostoroth into it.

- History: from 1748 to 1755 it is courted by both great crowns for the roads that end in it, and stays out of the wells war. At CP 14 it leads the eastern coalition across the Rift, to stand on the western shore for the first time since the Breaking. At CP 17 it refuses the King of the East by its temples and makes peace on the western shore. Its stranded companies serve the stranger's coalition (CP 19).

**The first real choice:** at CP 14, lead the crossing for the line's sake, or hold the stair and refuse. Either way Kethria refuses the King of the East at CP 17.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The name Kethria | owner (answers 16, 276) |
| The stair above the flood; the empty line; the First Stair; Tarkia | owner (K64, K68) |
| The Black Tribute refused in 1A 1214 | owner (K64) |
| The River Temples and Sedo's water | owner (K64); chapter canon |
| The crossing at CP 14; the refusal at CP 17 | chapter canon (eastern kings spec) |
| The Empty Line ledger, the Flood-Gauges, the Hands of the Stair as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Empty Line (proposed)

A ledger of deeds (0 to 10) that lets the scribes write Kethria's name into the old title's empty line. Deeds that count:
- the western shore stood on (CP 14's crossing);
- a Tarkian city held (Nethisar, the Ithar's mouth, either half of Qadurum);
- Sedo's blessing given on a claim;
- Ostoroth's claim answered by an embassy, a marriage or a war won;
- the King of the East refused (CP 17);
- the Hands of the Stair lent to three courts.
At 10 the line is written (*The Line Written*). Ostoroth's own claim lowers the ledger when it wins a deed first (the `east_empty_line` quarrel).

### 3.2 The Flood-Gauges (with Nisaria, proposed)

Each spring the delta lords read the gauges, and the reading sets the year's harvest: a high flood (+10% factory output in the valley states for the year), a fair flood, or a low flood (food shortage, stability −5%). With Nisaria under the marriage pact the reading is shared, and a low flood can be eased by Nisaria's reed-granaries.

### 3.3 The Hands of the Stair (proposed)

Kethria lends its scribes to another court (*Lend the Hands*, a decision): the borrowing court's missions run 25% shorter and it gains standing in its quarrels (opinion of Kethria +15). Each court served is a deed for the Empty Line, once.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Line Written (block L) | Win the Empty Line by deeds | — | The Stair Kingdom; the K64 First Stair |
| R2 The Crossing (block C) | Lead the coalition over the Rift at CP 14 | Lead the crossing, or hold the stair | The western shore; the companies of CP 19 |
| R3 The River's Peace (block R) | The river temples, the delta and the stair | — | The Hands of the Stair; Sedo's water |
| R4 The Two Gates (block G) | Lethporia and the western half of Qadurum | — | One city of both shores |
| R5 The Question of the East (block Q) | The Deliverer's friends and the King of the East | Faith, refusal or waiting | The refusal at CP 17 |
| R6 The Empty Line Contested (block F, Fifth Age) | The quarrel with Ostoroth; the temples question | — | Tarkia Restored |

## 5. Every way Kethria grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Marriage | Nisaria's reed-kings (the delta bound by marriage; a subject that keeps its crown) | *The Reed-Kings' Kin* |
| Blessing | Sedo's water on a claim (a claim gains legitimacy; Sedo's college may also withhold it) | *Water from the Cleft* |
| The fair's peace | Lethporia's fair (access and a share of the fair's tolls; Lethporia stays free) | *The Fair's Peace* |
| Treaty | Fosoco's gate (passage over the Narrows by treaty, not by fee) | *A Treaty at the Narrows* |
| Spoils | the Rift's western shore after the crossing (claims from the coalition's spoils) | *The Western Shore* |
| Bought off | Liotus's roll (its claim bought, no war) | *Liotus Paid* |
| Formable | the Line Written (the Stair Kingdom); Tarkia Restored (by the other road); the Two Gates | sections 10 |

## 6. Conflicts short of war

`east_empty_line` (the quarrel with Ostoroth over Tarkia's heirship); `east_ferry_right` (courting Fosoco's fair); `east_rift_crossing` (the coalition's spoils); the reed-paper tax on Nisaria; Sedo's refusals of the Faith of the Deliverer.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The eastern kings (`eastern_kings.md`) | lean and road influence from both crowns; `zin_east_rift_ambition` (the crossing's leader weight); `zin_east_route_resist` (the refusal); `zin_east_court_audit` (the temple gold counted) |
| The shared East tree (`shared_east_lands.md`) | blocks Q and C take E4, E9 and E10's flags and meanings in Kethria's own focuses (no copied module) |
| The deep past (`deep_past.md`, K64) | *Read the First Stair* unchanged: `zin_deep_read_first_stair`, `zin_deep_dig_ready`, `zin_deep_archive_ask_ready` |
| The peoples' spec (`men.md`) | `zin_pp_men_add_fealty` (the delta lords); `zin_pp_men_homage_open` (Nisaria) |

### Flags other systems read

The old tree sets seven flags that other files read; the tree id becomes `zin_kethria` and each flag keeps its name.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_deep_dig_ready` | `read_the_first_stair` (K64, unchanged) | the deep past's dig decision in the Two Shores category |
| `zin_deep_archive_ask_ready` | `read_the_first_stair` (K64, unchanged) | the deep past's Archive treaty decision |
| `zin_east_rift_ambition` | `lead_the_crossing` (Lead the Crossing) | the eastern kings' coalition leader weight (+15), `events/zin_east.txt`, `00_contract_additions.md` |
| `zin_east_court_audit` | `count_the_temple_gold` (Count the Temple Gold) | the eastern kings' *Accept the loan* (AI 0) and the other East trees that read it |
| `zin_east_route_resist` | `no_god_over_the_river` (No God over the River) | the eastern kings' kneel bias (−100) and coalition weight (−50); the other East trees |
| `zin_east_pledged` | `faith_in_the_deliverers_friends` (Faith in the Deliverer's Friends) | the eastern kings' kneel bias (+100); Noris's tree and the other East trees |
| `zin_east_wells_unlocked` | `the_dry_roads` (The Dry Roads) | the eastern decision *Dig Wells* and its category; Noris's tree |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Empty Line contested:** the quarrel with Ostoroth over who is Tarkia's heir, fought by scribes, embassies, marriages and once by war.
- **The temples question:** Sedo's college and the Unlit of Stravio preach against each other along the Kethar.

## 9. AI

- **Historical:**
  - courted by both crowns, out of the wells war;
  - the temple gold counted;
  - the crossing led at CP 14, the King of the East refused at CP 17;
  - the companies with the stranger at CP 19;
  - in the Fifth Age the line contested by embassies.
- **Factors:** the Empty Line's deeds; lean; footholds; the coalition's state.
- **Scenarios:**
  - S1 historical start;
  - S2 CP 14 with both sides of the dividing choice;
  - S3 CP 17 (the refusal);
  - S4 CP 19 with Einar returned;
  - S5 Fifth Age, Ostoroth's claim.

## 10. The tree, focus by focus

### L. The Line Written

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_rift_crown | The Stair Crown (renamed) | — | 35 | The king crowned with Sedo's water: legitimacy (stability +5%); opens the tree. | politics |
| the_greatest_court_of_the_east | The Greatest Court of the East | the_rift_crown | 35 | The East's oldest law kept: political power +10%; parent of the K64 branch. | politics |
| read_the_first_stair | Read the First Stair | the_greatest_court_of_the_east | 105 | K64, unchanged: `zin_deep_read_first_stair`, the stair-builders' technology bonus, flags `zin_deep_dig_ready` and `zin_deep_archive_ask_ready`. | research |
| the_empty_line | The Empty Line | the_greatest_court_of_the_east | 35 | Opens *The Empty Line* (3.1). | mechanic |
| the_line_written | The Line Written | the_empty_line; the ledger at 10 | 105 | Unlocks the formable *The Stair Kingdom*. | identity |

### C. The Crossing (CP 14)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_question_of_the_rift | The Question of the Rift | the_rift_crown; available: the coalition of CP 14 forming | 14 | Opens the dividing choice. | event |
| lead_the_crossing | Lead the Crossing | the_question_of_the_rift; excl hold_the_stair | 35 | Historical. Flag `zin_east_rift_ambition`; the coalition's lead. | military |
| hold_the_stair | Hold the Stair | the_question_of_the_rift; excl lead_the_crossing | 35 | The crossing refused: no coalition war; stability +5%; Noris's and Stabilo's lean −10. | diplomacy |
| the_western_shore | The Western Shore | lead_the_crossing | 70 | Claims on the Rift's western shore from the coalition's spoils; a deed for the Empty Line. | map |
| serve_the_strangers_coalition | Serve Another Banner | the_western_shore; available: `zin_einar_returned` | 35 | Flag `zin_east_companies_with_einar`; the stranded companies fight on with the stranger's coalition (CP 19). | military |

### R. The River's Peace

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hands_of_the_stair | The Hands of the Stair | the_greatest_court_of_the_east | 35 | Opens *Lend the Hands* (3.3). | mechanic, unlock |
| the_flood_gauges | The Flood-Gauges | the_rift_crown | 35 | Opens *The Flood-Gauges* (3.2). | mechanic |
| the_reed_kings_kin | The Reed-Kings' Kin | the_flood_gauges | 35 | `zin_pp_men_homage_open` on Nisaria: the delta a subject that keeps its crown; the gauges shared. | diplomacy |
| water_from_the_cleft | Water from the Cleft | the_hands_of_the_stair | 35 | Sedo's blessing on a claim (once per claim): a deed for the Empty Line. | diplomacy |
| liotus_paid | Liotus Paid | the_hands_of_the_stair | 35 | Liotus's roll bought off (political power by its size; no war). | diplomacy |
| the_dry_roads | The Dry Roads | the_flood_gauges | 35 | E2's meaning kept: flag `zin_east_wells_unlocked` (the eastern decision *Dig Wells*); one owned dry state watered. | economy, unlock |

### G. The Two Gates

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_fairs_peace | The Fair's Peace | the_rift_crown | 35 | Lethporia's fair: access and a share of its tolls; Lethporia stays free. | economy |
| a_treaty_at_the_narrows | A Treaty at the Narrows | the_fairs_peace | 35 | Passage over the Narrows by treaty with Fosoco (no fee for Kethria's armies). | diplomacy |
| the_two_gates | The Two Gates | a_treaty_at_the_narrows; the western half of Qadurum held | 105 | Unlocks the formable *The Two Gates* (one city of both shores). | identity |

### Q. The Question of the East

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| temples_of_the_deliverer | Temples of the Deliverer | the_rift_crown | 35 | The temples of `[zin_loc_deliverer]` and their gold: opens the choice below. | event |
| count_the_temple_gold | Count the Temple Gold | temples_of_the_deliverer | 35 | Historical. Footholds −1; flag `zin_east_court_audit`; political power +50. | diplomacy |
| question_of_the_east | The Question of the East | temples_of_the_deliverer; available: `zin_east_question_open` | 14 | Opens the three answers. | event |
| faith_in_the_deliverers_friends | Faith in the Deliverer's Friends | question_of_the_east; excl no_god_over_the_river, wait_upon_events | 35 | Flag `zin_east_pledged`; footholds +1. | diplomacy |
| no_god_over_the_river | No God over the River | question_of_the_east; excl faith_in_the_deliverers_friends, wait_upon_events | 35 | Historical. Flag `zin_east_route_resist`; footholds −1; stability +3%; a deed for the Empty Line at CP 17. | diplomacy |
| wait_upon_events | Wait upon Events | question_of_the_east; excl faith_in_the_deliverers_friends, no_god_over_the_river | 35 | Neither: lean with both crowns +5. | diplomacy |

### F. The Empty Line Contested (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| ostoroths_claim_answered | Ostoroth's Claim Answered | — | 35 | The quarrel's embassies and marriages: each won is a deed; one war goal on Ostoroth if the embassies fail. | diplomacy |
| the_temples_question | The Temples Question | — | 35 | Sedo's college against the Unlit of Stravio: stability or a faith crisis along the Kethar. | politics |
| tarkia_restored | Tarkia Restored | ostoroths_claim_answered; both halves of Qadurum, Porrenva, Nethisar or Ostoroth's acknowledgement, and Sedo's blessing | 105 | Unlocks the formable *Tarkia Restored* by the other road. | identity |

**Total:** 5 (L) + 5 (C) + 6 (R) + 3 (G) + 6 (Q) + 3 (F) = **28** focuses against 50. The cut is the old tree's generic court and road steps, the copied E2 wells block (except *The Dry Roads*), and E9's gifts and host steps. The plan proposes 28 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Lend the Hands* | the_hands_of_the_stair | a court with opinion 0 or more | 25 PP | 3.3 | 365 d | to friends |
| the deep past's Two Shores decisions | as `deep_past.md` | | | | | |

**Missions:** *The Title Written* (complete the Empty Line ledger).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| L | 5 | 100% | 0 | 0 | 0 | 0 | 1 formable | 0 |
| C | 5 | 100% | the western shore | 0 | 0 | 0 | 0 | 0 |
| R | 6 | 100% | 0 | 0 | 0 | Nisaria | 0 | 1 |
| G | 3 | 100% | 0 | 0 | 0 | 0 | 1 formable | 0 |
| Q | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 3 | 100% | 0 | 0 | Ostoroth (if the embassies fail) | 0 | 1 formable | 0 |

## 13. Layout intent

L at columns 0 to 3 (the K64 branch under `the_greatest_court_of_the_east`), C at 4 to 7, R at 8 to 11, G at 12 to 13, Q at 14 to 17; F in its own band. About 18 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

- **Cut:** the generic court and road steps (the desert half, the road tax, the mountain marches, the pilgrim ports' and the rift fleet's experience steps), E4's healing and quay steps, E9's gifts and levies.
- **Kept by key:** `the_rift_crown` (renamed), `the_greatest_court_of_the_east`, `read_the_first_stair` (K64, unchanged), `the_question_of_the_rift`, `the_dry_roads`, `temples_of_the_deliverer`, `count_the_temple_gold`, `question_of_the_east`, `faith_in_the_deliverers_friends`, `wait_upon_events`.
- **Renamed:** `lord_of_the_crossing` becomes `lead_the_crossing`, and `our_court_kneels_to_no_god` becomes `no_god_over_the_river`; their flags are unchanged.
- **The tree id** becomes `zin_kethria`. The character ids stay.

## 15. Achievement hooks

*The Western Shore*: stand a Kethrian army on the Rift's western bank (medium). *Sedo's Water*: have the temple college crown your king after you have refused the Faith (hard). *The Title Written*: complete the Empty Line ledger (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Lend the Hands. Event pictures: The First Stair at Porrenva; The Gauges Read; The Coalition at the Narrows.

## 18. Promotion

On the lead's approval the plan becomes Kethria's section of `docs/specs/05_focus_trees/regional/east_lands.md` (replacing "Alerhia", its K64 section kept), and its mechanics go to a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

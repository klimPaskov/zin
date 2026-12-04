# Vardorn: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/magical_lands.md` (Vardorn, earned: proposed for tier B) and the realm file `docs/world/realms/magical_lands.md` §1 (Vardorn), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- K128 (the northern wood burned in the Long Assault with its houses inside it; the Ashgrove Houses replant it) and K68 (the felling of 3A 802);
- the approved Magical Forest plan (`docs/plans/magical_forest_rework/plan.md`): the Hardest Page as Lyralora's apology mission, the border war for the felled wood that gives won states to Vardorn, and the Greening of the North (4A 1770 to 1799) with Vardorn and Mishaleth;
- the elves' people spec `elves.md` (the song, the wanderers, the Re-greening);
- the Magical Lands' shared tree spec for the wanderers flag.

**Base material:** the realm file (Vardorn, Mishaleth, Skurmdurg, Isemkei, Lucimio, Lunifaen); the conflicts `magical_burned_wood`, `magical_hardest_page`, `magical_greening`, `magical_charcoal`; today Vardorn (`VDN`) loads the Magical Lands' shared tree (`zin_shared_magical_lands`) with no branch of its own.

**MCP baseline:** Vardorn's current focuses are the shared Magical Lands tree's generic trunk. `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_magical_lands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Vardorn on 1 Thaw 4A 1748** is the Ashgrove Houses: elves, dark-haired, with a stripe of ash under the eyes that most never wash off. It has 10 states and about 25,000 people, and is free, seated at Ornilond. The Seed-Father Eshean leads them. The northern wood burned in the Long Assault with its houses inside it, and the houses that held it stayed and replant it a tree at a time. They live in low seed-halls and nursery terraces among saplings and plant a tree for every birth. No fire is lit inside Vardorn: they cook on charcoal brought from outside. They are quiet, stubborn and bitter toward the council that felled its own wood round them in 3A 802.

- History: Vardorn holds its saplings through the war. In the Fifth Age comes the Greening of the North (4A 1770 to 1799). Vardorn and Mishaleth replant the burned and felled wood toward the wild heart, and Skurmdurg is driven out, chartered as wood-wardens, or left in a ring of saplings. If the wood closes, the Rings may meet.

**The first real choice:** buy Skurmdurg's charcoal (the only near seller, at its price), or refuse it and go cold.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The burned northern wood; the Ashgrove Houses | owner (K128) |
| The felling of 3A 802 | owner (K68) |
| No fire inside Vardorn; a tree for every birth | chapter canon |
| The Hardest Page; the Greening of the North | the Magical Forest plan (proposed) |
| A Tree for a Tree, Charcoal from Outside, the Seed-Halls as mechanics, the Green North, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 A Tree for a Tree (proposed)

A long settlement mission per burned or felled state (*Plant the State*, 5 years). A planted state becomes deep forest: its terrain kept forest, a core of the Kindred, and a refuge (enemy attrition +10% and supply −25% for enemies) without the song. No fuel industry may stand in Vardorn: no civilian factory may be built in a planted state, and any there is removed when it turns deep forest.

### 3.2 Charcoal from Outside (proposed)

Vardorn must buy its fuel. Skurmdurg is the only near seller; a far seller costs twice as much.
- **Bought from Skurmdurg:** fuel at Skurmdurg's price (political power and a trade deal). Skurmdurg grows richer, and the planters' bitterness rises (stability −2% a year while the trade lasts).
- **Refused:** Vardorn goes cold. Stability −5% each Deepwinter and the population grows more slowly, but Skurmdurg loses its one buyer (its economy −10%).

### 3.3 The Seed-Halls (proposed)

A tree for each birth: the realm's population growth also plants. Each year a share of the growth (a planted-saplings count) adds to the progress of every *Plant the State* mission under way. A realm at war loses the year's saplings.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Greening (block T) | A tree for a tree; the seed-halls | — | Deep-forest states; wanderers from the seed-halls |
| R2 The Charcoal (block C) | The only near seller | Buy Skurmdurg's charcoal, or go cold | — |
| R3 The Apology Won (block A) | The Hardest Page | — | Mishaleth's bough; a seat in the Whole Council |
| R4 The Wood-Wardens (block W) | Skurmdurg answered | Driven out, chartered, or ringed with saplings | Skurmdurg's states |
| R5 The Green North (block F, Fifth Age) | The Greening of the North (4A 1770 to 1799) | — | The Green North formable; the Rings meet |

## 5. Every way the Ashgrove grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Saplings | the wild heart's five states (settled by planting: `zin_pp_settle_wild`, then deep forest) | *Plant the State*; *The Wild Heart* |
| Union | Mishaleth (by union, after the bough is given back) | *Mishaleth's Bough* |
| War, charter or a ring | Skurmdurg's states (the Magical Forest's border war gives won states to Vardorn; a charter; or a ring of saplings that starves its kilns) | block W |
| Marriage of the glades | Isemkei and Lucimio (marriage pacts; `zin_pp_elves_join_open`) | *A Marriage of Glades* |
| Fireless light | Lunifaen's rings, by Thylumi's fireless light (a pact) | *Fireless Light* |
| Formable | the Green North (Vardorn with Mishaleth and the replanted wild heart) | *The Green North* |

## 6. Conflicts short of war

`magical_burned_wood` (raids and counter-raids with Skurmdurg); `magical_hardest_page` (the apology quarrel with the council); `magical_greening`; `magical_charcoal` (the charcoal bought or refused).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The elves' system (`elves.md`) | `zin_pp_elves_add_memory`; `zin_pp_elves_sing_state` (planted states); `zin_pp_elves_join_open` (the glades); `zin_pp_elves_regreening_open` (the Fifth Age); `zin_pp_elves_wanderer_open` |
| The Magical Forest plan | Lyralora's Hardest Page mission is answered in Vardorn by *The Hardest Page* (its acceptance); the border war for the felled wood gives won states to Vardorn; the Greening of the North is shared |
| The elves' wanderers (`elves_wall_and_dragons.md`) | `zin_elves_wanderers_extra` (*Wanderers from the Seed-Halls*) |

### Flags other systems read

Vardorn leaves the Magical Lands' shared tree (its `original_tag = VDN` entry is removed there). Two flags that tree sets are read elsewhere, and the new tree `zin_vardorn` answers each.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_elves_wanderers_extra` | `wanderers_from_the_seed_halls` (Wanderers from the Seed-Halls) | the elves' wanderer decisions (`common/scripted_effects/zin_elves.txt`; `00_contract_additions.md`): three active missions instead of two and 10 political power cheaper; the Magical Forest's and the other elven trees read it for themselves |
| `zin_deep_ferry_leave` | no focus | the deep past's ferry event (`events/zin_deep.txt`): set only by Vaenrana's K64 branch of the shared tree, never by Vardorn |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Greening of the North (4A 1770 to 1799):** the burned and felled wood replanted toward the wild heart with Mishaleth (`zin_pp_elves_regreening_open`); the Fifth Age's largest slow mission.
- **The Second Gathering (F19):** the dead anchors stir, and Skurmdurg's knowledge (its root-guard) decides the north. A chartered Skurmdurg warns Vardorn; a driven-out one may serve the Roots.

## 9. AI

- **Historical:**
  - the saplings held through the war;
  - Skurmdurg's charcoal bought, bitterly;
  - the Hardest Page sought, and won late;
  - in the Fifth Age the Greening led with Mishaleth, and Skurmdurg ringed with saplings.
- **Factors:** the planted states; stability; Skurmdurg's strength; the council's answer.
- **Scenarios:**
  - S1 historical start;
  - S2 the charcoal, both ways;
  - S3 the Hardest Page won;
  - S4 the Magical Forest's border war on Skurmdurg;
  - S5 Fifth Age, the Greening.

## 10. The tree, focus by focus

### T. The Greening

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_tree_for_a_tree | A Tree for a Tree | — | 35 | Opens *Plant the State* (3.1). | mechanic, unlock |
| the_seed_halls | The Seed-Halls | a_tree_for_a_tree | 35 | Opens *The Seed-Halls* (3.3); `zin_pp_elves_add_memory` (+5). | mechanic |
| no_fire_in_vardorn | No Fire in Vardorn | a_tree_for_a_tree | 35 | The law kept: stability +5%; planted states' refuge doubled while no factory stands. | politics |
| wanderers_from_the_seed_halls | Wanderers from the Seed-Halls | the_seed_halls | 35 | Flag `zin_elves_wanderers_extra`; `zin_pp_elves_wanderer_open`. | diplomacy |

### C. The Charcoal

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| charcoal_from_outside | Charcoal from Outside | a_tree_for_a_tree | 14 | Opens the dividing choice (3.2). | event |
| buy_skurmdurgs_charcoal | Buy Skurmdurg's Charcoal | charcoal_from_outside; excl go_cold | 35 | Historical. A trade deal with Skurmdurg; the bitterness (3.2). | economy |
| go_cold | Go Cold | charcoal_from_outside; excl buy_skurmdurgs_charcoal | 35 | No fuel bought: the cold winters (3.2); Skurmdurg loses its buyer. | politics |

### A. The Apology Won

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hardest_page | The Hardest Page | the_seed_halls | 35 | Vardorn's demand put to the council: Lyralora's apology mission opens (the Magical Forest plan); its acceptance here. | diplomacy |
| mishaleths_bough | Mishaleth's Bough | the_hardest_page; the apology made | 70 | Mishaleth's bough given back: a union offer to Mishaleth (`zin_pp_elves_join_open`). | diplomacy, map |
| a_seat_in_the_whole_council | A Seat in the Whole Council | mishaleths_bough | 70 | Vardorn seated in the Whole Council: the council's protection and a vote. | diplomacy |
| a_marriage_of_glades | A Marriage of Glades | the_hardest_page | 35 | Marriage pacts with Isemkei and Lucimio (union paths at kin-memory 70). | diplomacy |

### W. The Wood-Wardens

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_felled_wood | The Felled Wood | a_tree_for_a_tree | 35 | Skurmdurg's six states claimed for the wood; opens the three answers. | map |
| drive_out_skurmdurg | Drive Out Skurmdurg | the_felled_wood; excl charter_the_wood_wardens, a_ring_of_saplings | 70 | A war goal on Skurmdurg (with the Magical Forest's border war); won states replanted. | military |
| charter_the_wood_wardens | Charter the Wood-Wardens | the_felled_wood; excl drive_out_skurmdurg, a_ring_of_saplings | 70 | Skurmdurg chartered as wood-wardens (a subject that keeps the kilns but plants for Vardorn); the charcoal turned to the realm's use. | diplomacy |
| a_ring_of_saplings | A Ring of Saplings | the_felled_wood; excl drive_out_skurmdurg, charter_the_wood_wardens | 70 | Historical. A ring of planted states round Skurmdurg: its kilns starve (its economy −20%) until it yields a state a decade. | mechanic |

### F. The Green North (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_greening_of_the_north | The Greening of the North | date 1770 | 35 | `zin_pp_elves_regreening_open`; the wild heart's planting missions open. | mechanic |
| the_wild_heart | The Wild Heart | the_greening_of_the_north | 70 | The wild heart's five states settled by saplings (`zin_pp_settle_wild`). | map |
| fireless_light | Fireless Light | the_greening_of_the_north | 35 | Lunifaen's rings by Thylumi's fireless light: a pact. | diplomacy |
| the_green_north | The Green North | the_wild_heart; Mishaleth joined | 105 | Unlocks the formable *The Green North*; if the wood closes, the Rings may meet (an event). | identity |

**Total:** 4 (T) + 3 (C) + 4 (A) + 4 (W) + 4 (F) = **19** focuses. A new tree; the shared tree's generic trunk goes. The plan proposes 19 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Plant the State* (mission) | a_tree_for_a_tree | a burned, felled or wild state owned or beside the realm | 25 PP | 3.1 (5 years) | one at a time per state | always |
| *Refuse the Charcoal* | buy_skurmdurgs_charcoal | the trade running | none | ends the trade; the cold winters | — | when stability is high |

**Missions:** *A Tree for Every Birth* (replant three burned states to deep forest).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| T | 4 | 100% | 0 | planted states | 0 | 0 | 0 | 1 |
| C | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| A | 4 | 100% | 0 | Mishaleth (union) | 0 | 0 | 0 | 0 |
| W | 4 | 100% | Skurmdurg's six states | 0 | Skurmdurg (driven out) | Skurmdurg (chartered) | 0 | 0 |
| F | 4 | 100% | 0 | the wild heart | 0 | 0 | 1 formable | 0 |

## 13. Layout intent

T at columns 0 to 3, C at 4 to 5, A at 6 to 9, W at 10 to 13; F in its own band. About 14 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Vardorn leaves `zin_shared_magical_lands`; nothing of that tree is kept for it except the wanderers flag's meaning. The tag stays `VDN`.

## 15. Achievement hooks

*A Tree for Every Birth*: replant three burned states to deep forest (hard). *The Hardest Page Written*: win the council's apology (hard). *The Rings Meet*: bring Lunifaen's and the Mushroom Forest's rings together through the replanted wood (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Plant the State. Event pictures: The Seed-Halls of Ornilond; The Ash Under the Eyes; The Wood Closes.

## 18. Promotion

On the lead's approval the plan becomes Vardorn's section of `docs/specs/05_focus_trees/regional/magical_lands.md`, and its mechanics go to a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

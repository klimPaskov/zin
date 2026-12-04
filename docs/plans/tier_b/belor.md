# Belor: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Belor, earned: proposed for tier B) and the realm file `docs/world/realms/cold_lands.md` §5, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; the Long Ice decision K115 and its holds (the Given, the Compact, the tally; `docs/specs/04_mechanics/cold_lands.md`, the holds section), which owns the Given, the holds' temper and the risings; the Winter Hearth faith of the Cold Lands; the peoples' spec `men.md` (Courts and Fealty). K54: the keepers' invented characters are men.

**Base material:** the realm file (Belor, Udrav, Holomar, Glimzit, Horidor, Melkgard, Coldor); the conflicts `cold_lands_guest_fire`, `cold_lands_velktan_spring`, `cold_lands_hungry_compact`; Belor (`BEO`) is a new realm of roster v2 with 2 states as its target and no tree of its own.

**MCP baseline:** a new tree. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken on the new tree.

---

## 1. What the tree is for

**Belor on 1 Thaw 4A 1748** is the fire-keepers of the Guest Fire at Velktan's hot spring: 2 states, about 12,000, free and neutral. Eldest Keeper Solvid leads them, and the keepers choose the Eldest. They hold that a fed slave is still a guest of the hearth. In 4A 1388 they carried a coal out of the Frost-Hall and lit the Guest Fire at the spring, and the crown let them go rather than burn a fire-keeper. They house the Given whose tally is full and whom nobody else will take: the old, the maimed, the mad. Their colours are the Winter Crown's turned over. The spring was the goblins' before it was theirs, and Glimzit's warren still remembers.

- History: Belor shelters what it can through the war. In the Fifth Age, in the Hungry Compact (1756 to 1766), the Guest Fire's word becomes the faith of every risen hold, and Belor must decide whether to lead a rising or stand between it and the crown.

**The first real choice:** whether to lead the rising, or to shelter those who flee it.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Guest Fire lit in 4A 1388; the crown's patience | chapter canon |
| The Given, the Compact and the holds | owner (K115) |
| The spring was Glimzit's before the keepers came | chapter canon (Glimzit's spring city); the quarrel proposed |
| The Coal Given and the Old and the Maimed as mechanics, the Guest Fire faith, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Guest Fire (proposed)

Belor can give the Guest Fire's coal to a realm's fire-keepers (*Give a Coal*, a decision to a realm of the Winter Hearth). A realm that takes it may no longer hold Given (it cannot send or keep Given in holds while it carries the coal) and gains the clans' goodwill (the Cold Lands clans' opinion +15). Each coal given splits Coldor's fire-keepers further (Coldor's stability −2% per coal held by a realm of the Winter Hearth). A realm that refuses the coal keeps its Given and Belor's opinion of it falls.

### 3.2 The Old and the Maimed (proposed)

Belor takes in full-tally Given (*Open the Fire to the Full Tally*, once a season): a cost in food (consumer goods and a state's supply) and a gain in faith (stability, and the keepers' word, a count of 0 to 100). The Given taken in are Given who leave the holds' count (`zin_holds_given` falls by the number taken in), so Coldor's holds lose labour and the holds' temper eases. In a Hungry Compact winter each thousand taken in counts for *Fed Without Tally*.

### 3.3 The Spring of Velktan (proposed)

Glimzit's goblins want the spring back. Each year the spring's water is shared (a treaty: Glimzit's opinion +10, a share of the spring's warmth for Glimzit's glen) or refused (a raid risk from the warren). Buying the water rights outright (*Buy the Water Rights*) settles the quarrel for good.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Guest Fire (block G) | The faith where it is, a refuge | — | The coals given; the Old and the Maimed |
| R2 The Spring Taken Back (block S) | Glimzit's old claim | — | The water rights; the spring shared |
| R3 The Friends of the Fire (block A) | Holomar and Udrav; the western moor | — | Allies; the moor reclaimed |
| R4 The Rising's Law (block F, Fifth Age) | The Hungry Compact | Lead the rising or shelter those who flee it | The Guest Fire faith identity |

## 5. Every way the Guest Fire grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Faith | coals given to realms of the Winter Hearth (no land; their goodwill and their Given freed) | *Give a Coal* |
| Allies | Holomar and Udrav as natural allies (a defensive pact) | *Friends of the Fire* |
| Water rights | Glimzit's rights to the spring bought (the spring's state wholly Belor's) | *Buy the Water Rights* |
| Reclaimed | the western moor reclaimed from Horidor (a treaty claim, settled by the Kept Fire's word) | *The Western Moor* |
| Formable | the Guest Fire as a faith identity of the Winter Hearth (any realm whose keepers turn to Belor's law, the Compact ended in it) | *The Guest Fire's Law* |

## 6. Conflicts short of war

`cold_lands_guest_fire` (the coals and Coldor's fire-keepers); `cold_lands_velktan_spring` (Glimzit's water); `cold_lands_hungry_compact` (the risings); Melkgard, which uses the keepers' word to justify its runaways.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The holds (`cold_lands.md`, the holds section) | *Open the Fire to the Full Tally* lowers `zin_holds_given`; the coal bars a realm from holding Given; the risings (`zin_holds.3` and after) read the Guest Fire's word in the Fifth Age |
| The Winter Hearth faith | *Give a Coal*; the Guest Fire's Law as a faith identity |
| The peoples' spec (`men.md`) | `zin_pp_men_add_fealty` (the keepers' oath at the fire) |
| Melkgard's tree (`melkgard.md`) | the runaways' cause cites the keepers' word: Belor's opinion of Melkgard falls each time it does |

### Flags other systems read

A new tree for a new realm: it replaces no old tree, so no old flag is lost, and it sets no flag another system reads today. The holds' readers learn the coal from a new country flag, `zin_belor_coal_held` (the mechanic spec names it when the tree is built).

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Hungry Compact (1756 to 1766):** the southern crowns stop the bread-price, and the holds starve, rise, are freed or are held by the sword. The Guest Fire's word becomes the faith of every risen hold.
- **The dividing choice:** lead the rising as its faith (the risen holds' war joined; the crown's patience ends) or shelter those who flee it (the Old and the Maimed doubled; Belor stays between the crown and the holds).

## 9. AI

- **Historical:** the fire kept as a refuge; a coal given to Holomar; the full tally taken in each season it can feed them; the spring shared; in the Fifth Age the fleeing sheltered, not the rising led.
- **Factors:** the keepers' word; food; Glimzit's opinion; the holds' temper.
- **Scenarios:** S1 historical start; S2 a coal offered to a realm with Given in its holds; S3 a Hungry Compact winter (the full tally taken in); S4 Fifth Age, both sides of the dividing choice.

## 10. The tree, focus by focus

### G. The Guest Fire

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_guest_fire | The Guest Fire | — | 35 | The keepers' law at Velktan: stability +5%; `zin_pp_men_add_fealty` (+5). | politics |
| a_coal_for_the_hearth | A Coal for the Hearth | the_guest_fire | 35 | Opens *Give a Coal* (3.1). | mechanic, unlock |
| the_old_and_the_maimed | The Old and the Maimed | the_guest_fire | 35 | Opens *Open the Fire to the Full Tally* (3.2). | mechanic, unlock |
| fed_without_tally | Fed Without Tally | the_old_and_the_maimed | 70 | The keepers' granaries: the full tally's food cost halved. | economy |

### S. The Spring Taken Back

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| velktans_spring | Velktan's Spring | the_guest_fire | 35 | Opens *The Spring of Velktan* (3.3); the spring's warmth a state modifier. | mechanic |
| buy_the_water_rights | Buy the Water Rights | velktans_spring | 35 | Opens *Buy the Water Rights*: the quarrel with Glimzit settled for good (Glimzit's opinion +25). | diplomacy |

### A. The Friends of the Fire

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| friends_of_the_fire | Friends of the Fire | a_coal_for_the_hearth | 35 | A defensive pact with Holomar and Udrav. | diplomacy |
| the_western_moor | The Western Moor | friends_of_the_fire | 70 | A claim on the western moor from Horidor, settled by the Kept Fire's word (an event at Horidor: give it back, or keep it and Belor's opinion −30). | map |

### F. The Rising's Law (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hungry_compact | The Hungry Compact | — | 14 | The risen holds call on the Guest Fire: opens the dividing choice. | event |
| lead_the_rising | Lead the Rising | the_hungry_compact; excl shelter_those_who_flee | 35 | The Guest Fire's word as the risen holds' faith: Belor joins the holds' war; Coldor's opinion −50. | military |
| shelter_those_who_flee | Shelter Those Who Flee | the_hungry_compact; excl lead_the_rising | 35 | Historical. The Old and the Maimed doubled; Belor stands between the crown and the holds (both sides' opinion +10). | diplomacy |
| the_guest_fires_law | The Guest Fire's Law | lead_the_rising or shelter_those_who_flee; a coal held by a realm that ended the Compact in its holds | 105 | Unlocks the Guest Fire as a faith identity of the Winter Hearth. | identity |

**Total:** 4 (G) + 2 (S) + 2 (A) + 4 (F) = **12** focuses. A small tree; Belor's weight is its coals and its refuge. The plan proposes 12 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Give a Coal* | a_coal_for_the_hearth | a realm of the Winter Hearth, opinion 25 or more | 50 PP | 3.1 | 365 d | to friends |
| *Open the Fire to the Full Tally* | the_old_and_the_maimed | food to spare | 25 PP | 3.2 | one season | when it can feed them |
| *Buy the Water Rights* | buy_the_water_rights | Glimzit exists | 75 PP | 3.3 | once | after the spring is shared twice |

**Missions:** *The Coal Given* (give a coal to a realm that then ends the Compact in its holds).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| G | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| S | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| A | 2 | 100% | the western moor | 0 | 0 | 0 | 0 | 0 |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 1 faith identity | 0 |

## 13. Layout intent

G at columns 0 to 3, S at 4 to 5, A at 6 to 7; F in its own band. About 8 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree for a new realm.

## 15. Achievement hooks

*The Coal Given*: give the Guest Fire's coal to a realm that then ends the Compact in its holds (hard). *Fed Without Tally*: take in a thousand Given through a Hungry Compact winter (medium). *The Spring Shared*: settle the spring's water rights with Glimzit without raids (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Give a Coal. Event pictures: The Guest Fire at Velktan; The Full Tally at the Fire; The Hungry Compact Comes to the Spring.

## 18. Promotion

On the lead's approval the plan becomes Belor's section of `docs/specs/05_focus_trees/regional/cold_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

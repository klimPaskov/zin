# Kilinti: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Kilinti) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 256 (the ents' look: living trees of many kinds and ages, towering over men); K150 (the forest grows by three states in the fall); K166; the path spec's CP 16 (Zol's dead burn the forest's edge); the peoples' spec `docs/specs/04_mechanics/peoples/ents.md` (rousing, saplings, the Long Counsel, the March of the Trees), which owns the ents' shared system.

**Base material:** the realm file (Kilinti, Baelimor, the lake ring, Aurelum the Lamp see on its boundary); the current tree `common/national_focus/zin_regional_kilinti.txt`; the ents' system spec; Aenor's approved plan (the fall).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_kilinti`: 32 focuses in five routes (the great moot 29%, the forest peoples 14%, wake the groves 0%, the old charter 20%, the woods awake 33%): about 19% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Half the tree is about the forest's human woodsmen, charcoal-burners and bowmen, as if Kilinti were a realm of men in a wood. Kilinti is the ents' own realm; its people are trees, and they do not burn charcoal. The tree also duplicates the ents' shared system (its own "slow march" and groves) instead of hooking into it.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Kilinti is the ents' forest: 10 states, seat Ollolor, free and in the Oath. Gronnar is the Eldest of the Ent-Moot. Its law: every tree that falls is remembered, and none that stands is touched.

- It does nothing until a tree is cut, and it decides slowly.
- Where the lake ring meets the wood stand the Boundary Oaks, which Aenor's lords may not cross. Aurelum, a see of the Lamp, stands on that boundary.
- History: in the fall the forest grows over lands the union can no longer hold (three states, K150); in the war Zol's dead burn its edge and the ents march, once in an age; in the Fifth Age the ents make their own settlement with men, the Oaks' Peace.

**The first real choice** is the Ent-Moot's one great decision of the age, and it is never undone: to hold the line, to march, or to make a peace with men. Kilinti makes few choices, and each one binds it for the rest of the game.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The ents' forest; every tree that falls; the ents decide slowly | chapter canon; answer 256 |
| The forest grows by three states in the fall | C K150 |
| The ents march once in an age against those who burn their edge | chapter canon |
| The Boundary Oaks; Aurelum on the boundary | chapter canon |
| The Ent-Moot's irrevocable decisions, the Memory of Axes, the Oaks' Peace, the Greenwood Restored, every focus and number | **proposed** |

## 3. Kilinti's own mechanics

The ents' shared system (rousing, saplings, the Long Counsel, the March of the Trees, Fire at the Edge) is the peoples' lane's. Kilinti's own mechanics sit on top of it.

### 3.1 The Ent-Moot (unique, proposed)

- **A great decision** of the tree is not a focus but a moot: the decision *Sit in Moot on [question]* (50 PP), which runs for 365 days (a timed decision). At its end the moot's answer is fixed for the age: its focus is completed and its exclusive answers are locked out for ever.
- **The moot's three great questions:** the Line (hold the Boundary Oaks or let the wood walk), the March (march against the burners or endure), and the Peace (a settlement with men or none).
- **While the moot sits** Kilinti cannot declare war, and its rousing cannot fall.
- **A realm that hurries the ents** (an envoy event demanding an answer) is remembered (3.2).

### 3.2 The Memory of Axes (unique, proposed)

- **Each realm** that does an axe-wrong (the ents' system's term) gets a remembered wrong on Kilinti's side: an opinion modifier of −10 per wrong that decays by 1 a decade, not a month.
- **A realm remembered for three wrongs or more** cannot sign the Oaks' Peace, and the March of the Trees takes it as its target first.
- **Amends:** a realm may plant amends (a decision of its own, the ents' *Plant the Edge* on its own forest states for Kilinti) to clear a wrong.

### 3.3 The Boundary Oaks (unique, proposed)

- **The line:** Kilinti's border states with the lake ring carry the Oaks. No army of a realm remembered for a wrong may enter them without war.
- **The Oaks' crisis:** Aurelum, the Lamp's see on the boundary, tests the line (the Lamp's foresters, an axe at the Oaks). Each test is an event: endure (rousing +10), warn (Aurelum's opinion −20, the Lamp's footholds in Aurelum −1), or let the Oaks close (a demilitarised border).

## 4. Route families

| Route | Premise | Exclusive choices (by moot, for ever) | Payoff |
| --- | --- | --- | --- |
| R1 The Boundary Oaks (block B) | Hold the line | Hold the Oaks, or let the wood walk | The fall's three states; the line kept against the Lamp; or the wood's growth over every abandoned state |
| R2 The March of the Ents (block M) | Once in an age the moot marches | March, or endure | The burners driven back; land forest-walked; or the slow growth kept |
| R3 The Oaks' Peace (block P, Fifth Age) | A settlement with men | The Peace, or none | Land given by treaty; the Greenwood Restored |
| R4 The Long Counsel (block C) | The moot itself and the memory | — | The moot's three questions; the memory of axes; Baelimor's kinship |

## 5. Every way Kilinti grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Regrowth over abandoned land | three states of the fall the union can no longer hold (K150) | *The Wood Walks Into the Fall* |
| Saplings (the ents' system) | neighbouring states with no factories; *The Forest Asks* | the ents' system, sharpened by *The Saplings' Road* |
| Land forest-walked by the March | states of the realm that did the most axe-wrongs | the March of the Trees, by *The Moot Marches* |
| Land given by treaty | the Oaks' Peace's cessions (wood-grown border states) | *The Oaks' Peace* |
| Formable | the Greenwood Restored (the forest back to its old reach with Baelimor's goodwill) | *The Greenwood Restored* |

## 6. Conflicts short of war

The Memory of Axes (a century's grudges); the Oaks' crisis with Aurelum and the Lamp; the moot hurried by envoys; *Fire at the Edge* when Zol's dead burn the wood (CP 16).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The ents' system (`ents.md`) | `zin_pp_ents_add_rousing` (the memory's wrongs and the Oaks' tests); `zin_pp_ents_plant_state` (*The Saplings' Road*); `zin_pp_ents_march_open` (the moot's march); `zin_pp_ents_rewooding_open` (the fall's states). **Request to the peoples' lane:** the ents' *Hold Long Counsel* for Kilinti should be the Ent-Moot (3.1), so the two do not run side by side. |
| The Fall of Aenor | the fall's abandoned states for the wood (K150) |
| The Lamp (T4b) | Aurelum's tests of the Oaks |
| Zol's dead (CP 16) | the burners; the March's target |
| Baelimor | kinship of the forests (the Stands and the ents) |
| The Oak Oath | Kilinti is asked as an ally, as a people that is not men |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Oaks' Peace:** the ents' own settlement with men: the League's realms swear never to cut the old wood, and give the wood-grown border states to the forest. A realm remembered for three wrongs may not sign.
- **The forest regrown** on the war's waste: the states the war left empty take saplings.
- **The Greenwood Restored:** the forest's old reach, with Baelimor's goodwill.
- **Instead:** without the Peace, the ents' memory is the age's longest feud, and the March may come again in the 1790s (F19).

## 9. AI

- **Historical:** the Long Counsel first; the moot sits on the Line and holds the Oaks; the fall's three states taken by the wood; the moot sits on the March after CP 16 and marches against Zol's dead; the Oaks' Peace in the Fifth Age.
- **Never under HISTORICAL:** let the wood walk over every abandoned state; endure after the burning.
- **Factors:** rousing; the memory's count per realm; Zol's dead at the edge; the Lamp's footholds in Aurelum.
- **Scenarios:** S1 historical start (the moot slow); S2 the fall (the three states); S3 CP 16 (the burning, the March); S4 Fifth Age, the Peace; S5 free play, the wood walks.

## 10. The tree, focus by focus

Kilinti's focuses are long (most 70 days), because the ents decide slowly; its great answers come by moot (3.1), so the exclusive pairs below are completed by the moot's end, not by the player picking a focus.

### C. The Long Counsel

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_great_moot | The Ent-Moot (renamed) | — | 70 | Opens *The Ent-Moot* (3.1): *Sit in Moot* on the Line. | mechanic, unlock |
| voices_of_the_old_trees | Voices of the Old Trees | the_great_moot | 70 | Gronnar's counsel: the moot's first question may be asked of the Eldest alone (the moot takes 180 days, not 365, once). | mechanic |
| the_burning_remembered | The Burning Remembered | the_great_moot | 70 | Opens *The Memory of Axes* (3.2): every realm's wrongs shown. | mechanic |
| oaths_older_than_crowns | Oaths Older Than Crowns | the_burning_remembered | 70 | Amends unlocked for other realms (3.2): a realm that plants amends is no longer remembered for one wrong. | diplomacy, unlock |
| a_moot_of_seasons | A Moot of Seasons | voices_of_the_old_trees | 70 | Unlocks *Sit in Moot* on the March. | unlock |
| the_hush_of_the_forest | The Hush of the Forest | a_moot_of_seasons | 70 | While a moot sits, enemy armies in Kilinti's states lose organisation each day (the forest's hush). | mechanic |
| kin_of_the_stands | Kin of the Stands (new) | oaths_older_than_crowns | 70 | Baelimor's Eldest of the Stands answered by deed: a pact of the forests (the Stands wall roads for Kilinti, and Kilinti's saplings count in Baelimor). | diplomacy |
| the_moot_decides | The Moot Decides | the_hush_of_the_forest \| kin_of_the_stands | 70 | Unlocks *Sit in Moot* on the Peace (the Fifth Age's question asked early, answered in the age). | unlock |

### B. The Boundary Oaks

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| no_axe_in_the_old_wood | The Boundary Oaks (renamed) | — | 70 | Opens *The Boundary Oaks* (3.3). | mechanic |
| hold_the_oaks | The Moot Holds the Oaks (new; by moot) | no_axe_in_the_old_wood; excl the_wood_walks | 70 | Historical. The line held: the Oaks' states may not be taken by a border war; Aurelum's tests cost the Lamp twice. | identity |
| the_wood_walks | The Moot Lets the Wood Walk (new; by moot) | no_axe_in_the_old_wood; excl hold_the_oaks | 70 | The wood walks over every abandoned state beside it: saplings +20 a year on each; the Oaks' line opens. | identity, map |
| the_wood_walks_into_the_fall | The Wood Walks Into the Fall (new) | hold_the_oaks \| the_wood_walks; available: Aenor's fall at stage III or later | 70 | The fall's three abandoned states taken by the wood (K150): transferred and forest-walked. | map |
| aurelums_axe | Aurelum's Axe (new) | hold_the_oaks | 70 | The Oaks' crisis gains its answer *Warn Aurelum*: the Lamp's see's foresters turned back (its footholds −1). | diplomacy |
| the_saplings_road | The Saplings' Road (new) | the_wood_walks_into_the_fall | 70 | *Plant the Edge* at half cost; saplings +10 a year on every state beside the fall's three. | mechanic |
| paths_only_we_know | Paths Only We Know | no_axe_in_the_old_wood | 70 | The wood's roads: Kilinti's armies move in forest at no penalty, enemies at double. | mechanic |

### M. The March of the Ents

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_woods_awake | The Woods Awake | — (available: rousing ≥ 50 or `zin_zol_rising`) | 70 | The forest stirs: the ents' system's stirring bonuses doubled. | mechanic |
| the_moot_marches | The Moot Marches (new; by moot) | the_woods_awake; excl the_moot_endures | 70 | Historical (after CP 16). The March of the Trees opened at once (`zin_pp_ents_march_open`) against the realm the memory names first (Zol's march, or the worst axe-wronger). | map |
| the_moot_endures | The Moot Endures (new; by moot) | the_woods_awake; excl the_moot_marches | 70 | No march this age: rousing halved; every sapling +20; the realm the memory names loses opinion with every Oath realm. | identity |
| against_the_deathless | Against the Deathless | the_moot_marches; available: at war with Zol or the dead at the edge | 70 | The ents against Zol's dead: fire breaks the dead's shapes and the ents' roots hold the rest (attack and defence against the dead's divisions). | mechanic |
| the_groves_march | The Groves March | the_moot_marches | 70 | Every state the March takes is forest-walked at once; the March's strength spirit lasts a year longer. | map |
| refuge_in_the_trees | Refuge in the Trees | the_woods_awake | 70 | The burned edge's people sheltered (men and small folk taken in: the ents' first guests; opinion of every Oath realm +10). | diplomacy |
| the_forest_heals | The Forest Heals | against_the_deathless \| the_moot_endures | 70 | Every state that burned replanted: saplings +30; *Fire at the Edge* missions end. | mechanic |

### P. The Oaks' Peace (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_oaks_peace | The Oaks' Peace (new; by moot) | the_moot_decides; excl no_peace_with_men | 70 | The Peace offered to the League's realms: each signer swears never to cut the old wood and gives Kilinti its wood-grown border states (cessions by treaty). | map, diplomacy |
| no_peace_with_men | No Peace with Men (new; by moot) | the_moot_decides; excl the_oaks_peace | 70 | The memory stands: claims on every wood-grown state of the remembered realms. | map |
| the_waste_regrown | The Waste Regrown | the_oaks_peace \| no_peace_with_men | 70 | The war's emptied states beside the forest take saplings (+20 each). | mechanic |
| the_greenwood_restored | The Greenwood Restored | the_waste_regrown; available: Kilinti and Baelimor's kin pact; the forest's old reach held | 70 | Unlocks the formable *The Greenwood Restored*. | identity, unlock |
| the_second_march | The Second March | no_peace_with_men; available: 4A 1790 (F19) | 70 | The March once more in the age's end, if the memory names a realm with three wrongs. | map |

**Total:** 8 (C) + 7 (B) + 7 (M) + 5 (P) = **27** core focuses. The lead's floor is 35; the ents' realm should stay small (seed: "only three routes, because the ents decide slowly and rarely"), so the plan proposes 27 and asks (question 1).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Sit in Moot on the Line / the March / the Peace* | the_great_moot, a_moot_of_seasons, the_moot_decides | no moot sitting | 50 PP | 3.1: 365 days; the answer fixed | once each | historical as in section 9 |
| *Warn Aurelum* | aurelums_axe | an Oaks test | 25 PP | 3.3 | 180 d | always |
| the ents' system's decisions | as `ents.md` | | | | | |

**Missions:** the ents' *Fire at the Edge*; *The Moot's Year* (no war declared on Kilinti while a moot sits: the answer's reward doubled).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| C | 8 | 100% | 0 | 0 | 0 | 0 | 0 | 3 moots |
| B | 7 | 100% | 0 | the fall's three states | 0 | 0 | 2 | 1 |
| M | 7 | 100% | 0 | forest-walked states | the March | 0 | 1 | 0 |
| P | 5 | 100% | wood-grown states | ceded states | the second March | 0 | 2 | 0 |

## 13. Layout intent

C at columns 0 to 4, B at 6 to 10, M at 12 to 16, all from row 0; P in its own band under C. About 17 columns by 9 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the forest peoples' woodsmen, charcoal, clearings, bows, rangers, timber buyers and eaves (a realm of men that Kilinti is not); wake the groves' wardings, slow march, rooted defence and grove hosts (duplicates of the ents' system); the old charter's timber for the crown and scholars among the trees; the heir's woodsmen. Kept by key: `the_great_moot`, `voices_of_the_old_trees`, `the_burning_remembered`, `a_moot_of_seasons`, `oaths_older_than_crowns`, `the_hush_of_the_forest`, `the_moot_decides`, `no_axe_in_the_old_wood`, `paths_only_we_know`, `the_woods_awake`, `refuge_in_the_trees`, `the_groves_march`, `against_the_deathless`, `the_forest_heals`.

## 15. Achievement hooks

*The Moot Has Spoken*: carry all three moot decisions to their ends (hard). *The Wood Walks*: march the ents and win (very hard). *Not One Tree*: reach 1800 with no realm remembered for three wrongs (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers. On size the lead cites the owner's own rule (answer 273: size is never a goal).

1. **Should Kilinti's tree stay below the tier B floor of 35?** **Lead decision (recommended):** yes, 27 focuses: the ents decide slowly and rarely, and their three great answers come by moot; filling it to 35 would mean focuses the ents would never take.

## 17. Asset needs

Focus badges paused. Decision icons: Sit in Moot (one icon, three faces), Warn Aurelum. Event pictures: The Ent-Moot; An Axe at the Boundary Oaks; The Wood Walks; The Moot Marches; The Oaks' Peace.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/kilinti.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

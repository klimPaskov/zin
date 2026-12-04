# Mina: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/north_lands.md` (Mina) and the realm file `docs/world/realms/north_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; K68 (the smooth square workings no man cut, walled up at Mine Din; the gallery fall of 4A 1567, the king dead at the rescue with his crown hung on his pick; what the workings are stays open); answer 247 (Nimdol returns with gnomes); answer 268 (Mine Den as drawn); the peoples' spec `gnomes.md` (hidden doors and workings), which owns the gnomes' system; the Pine Crowns' shared tree (this batch).

**Base material:** the realm file (Mina, Mine Den, Nimdol, Forgur, Tolvael); the current tree `common/national_focus/zin_regional_mina.txt`; the peoples' specs `men.md` and `gnomes.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_mina`: 32 focuses in five routes (the lord of Mina 17%, the delvings 25%, hill wardens 0%, Sonargur's friend 29%, the hills arm 20%): about 19% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** The delvings are mines and buildings, and the walled workings, the crown on the pick, the gnomes' wish to open the walls, Forgur's blood-price and Mine Den's quay are absent. What the workings are is never stated (K68); the rework keeps every find told only as the miners saw it.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Mina is the mining crown of the Etonia ore hills: seat Gilvian, 8 states as the chapter's target (which counted Nimdol's land), about 120,000, free. King Valdik of the Korn kings of the Delvings sells iron to the Sounding Whale and leans to Lorvik. Its miners walled up the smooth square workings no man cut, at Mine Din.

- Nimdol's gnomes dig under the same hills and want the walls opened; Forgur's diggers were blamed for the gallery fall; Mine Den's guild kept the ore quay after the fall and will not pay the quay-tax.
- In the war its ore is wanted by every side.
- History: in the Fifth Age the walls quarrel comes to a crisis when a wall cracks on its own; what lies past it stays open.

**The first real choice** is the one the age forces: when a wall cracks by itself, open it or keep it shut.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The walled workings at Mine Din; the gallery fall of 4A 1567; the crown on the pick; what the workings are stays open | owner (K68) |
| Nimdol's gnomes; Forgur; Mine Den | answers 247, 268; chapter canon |
| The breaches as event chains, the crown on the pick as a mechanic, the Delvings United, every focus and number | **proposed** |

## 3. Mina's own mechanics

### 3.1 The Walled Workings (unique, proposed)

- **The walls:** five walls stand between Mina's galleries and the workings (a value per wall: whole, cracked, breached).
- **Digging deeper** (decision *Dig Past a Wall*): ore and a resource find, and the wall is breached. Each breach is an event chain whose finds are told only as the miners saw them, with outcomes left open: sealed again, fled from, or kept secret. No outcome says what the workings are.
- **A wall cracks by itself** (the Fifth Age's crisis, a chance a year from 1760): open it or keep it shut.

### 3.2 The Crown on the Pick (unique, proposed)

In each crisis of the galleries (a fall, a breach, a flood) the Korn king must go down into the galleries (*Go Down with the Pick*: the king's presence for the crisis's span; a chance he is hurt). A king who does not go loses the miners: the galleries' fealty falls by 20 and the ore output halves until the next crisis he meets.

### 3.3 The Ore and the Quay (with Mine Den, proposed)

Mina's ore leaves the island only through Mine Den's quay. The guild can close the quay to Mina's buyers, and Mina can starve the quay of ore. A quay-tax treaty, a marriage or a siege settles it.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Walls Kept (block K) | The workings stay shut | — | Ore and caution; the walls held through a breach |
| R2 The Deeper Seams (block D) | Dig past the walls | — | Finds, each a chain with open outcomes |
| R3 The Gnomes' Bargain (block G) | Share the hills with Nimdol | The bargain, or the walls against the gnomes | Nimdol by treaty or union; Forgur's debt settled |
| R4 The Ore Quay (block Q) | Mine Den and the ore's sale | — | The quay back; ore sold for claims |
| R5 The Crack (block F, Fifth Age) | The wall that cracks by itself | Open or keep shut | The Delvings United; what lies past it, open |

## 5. Every way Mina grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Union or treaty | Nimdol (the gnomes' 4 states) | *The Gnomes' Bargain* |
| A quay by treaty, marriage or siege | Mine Den (1 state) | *The Quay Back* |
| Ore for claims | ore sold to a crown for a claim on a border state (the Sounding Whale's buyers, or a coast crown) | *Ore for Land* |
| A blood-price | Forgur (1 state), its diggers' debt paid in service, or its feud kept | *The Gallery Fall's Debt* |
| Formable | the Delvings United (Mina, Nimdol and Mine Den) | *The Delvings United* |

## 6. Conflicts short of war

The walls quarrel with the gnomes; ore prices; the quay-tax quarrel with Mine Den; Forgur's blood-price.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The gnomes' system (`gnomes.md`) | Nimdol's hidden doors under Mina's hills (`zin_pp_gnomes_doors_state`); its workings sold for hill-rights (`zin_pp_gnomes_make_open`). **Request to the peoples' lane:** the gnomes' hidden doors under Mina's states should count Mina's walls: a door opened past a wall breaches it. |
| Lerendor's plan | iron to the Sounding Whale; the Writ Years |
| The Pine Crowns' shared tree and Tolvael's league | Mina as a member of the Pine League or the crown |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the galleries' fealty, 3.2); realm life (the Korn succession). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The crack in the walls:** a wall cracks by itself; Mina opens it or keeps it shut; the gnomes and Mina's miners meet face to face in the dark; what lies past it stays open.
- **The Delvings United** if Nimdol and Mine Den join.
- **Instead:** a Mina that keeps every wall shut to 1800 sells iron and asks nothing, and the gnomes' doors find another way.

## 9. AI

- **Historical:** the walls kept; the king down the pick in each crisis; iron to the Sounding Whale; the quay-tax quarrel kept short of war; the crack kept shut in the Fifth Age.
- **Never under HISTORICAL:** dig past a wall; Mine Den besieged.
- **Factors:** the galleries' fealty; the walls' states; Nimdol's opinion; the war's iron demand.
- **Scenarios:** S1 historical start; S2 a gallery crisis; S3 the war's iron; S4 Fifth Age, the crack.

## 10. The tree, focus by focus

### K. The Walls Kept

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lord_of_mina | The Walled Workings (renamed) | — | 35 | Opens *The Walled Workings* (3.1): the walls' states shown. | mechanic |
| the_crown_on_the_pick | The Crown on the Pick | the_lord_of_mina | 35 | Opens *The Crown on the Pick* (3.2). | mechanic |
| hill_wardens | The Wall-Wardens (renamed) | the_lord_of_mina | 35 | Wardens at every wall: a cracked wall is sealed again by decision (*Seal a Wall*). | unlock |
| the_wall_holds | The Wall Holds | hill_wardens; available: a breach sealed | 70 | Identity *The Wall Holds*: no gnome door opens past Mina's walls without Mina's leave. | identity |

### D. The Deeper Seams

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_delvings | The Deeper Seams (renamed) | the_lord_of_mina | 35 | Unlocks *Dig Past a Wall* (3.1). | unlock |
| what_the_miners_saw | What the Miners Saw | the_delvings | 35 | A breach's chain gains its third outcome (kept secret: the find's yield without the realm's fear). | event |
| the_old_tools | The Old Tools | what_the_miners_saw | 70 | A find from the workings put to use (a special project, its nature told only as the miners described it). | unlock |

### G. The Gnomes' Bargain

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| under_the_same_hills | Under the Same Hills | — | 35 | Nimdol's Delve-Elder Brannock at Gilvian: opinion +20 both ways. | diplomacy |
| the_gnomes_bargain | The Gnomes' Bargain | under_the_same_hills; excl walls_against_the_gnomes | 70 | The hills shared: Nimdol's finds for Mina's ore (its *Deep Count* finds come to Mina); a union offer if the bargain holds ten years. | diplomacy, map |
| walls_against_the_gnomes | Walls Against the Gnomes | under_the_same_hills; excl the_gnomes_bargain | 35 | The walls closed to the gnomes: every gnome door under Mina's states found and shut; Nimdol's opinion −30. | mechanic |
| the_gallery_falls_debt | The Gallery Fall's Debt | under_the_same_hills | 35 | Forgur's blood-price: paid in service (Forgur's diggers open Mina's ore to it; a vassal by event) or kept as a feud. | map |

### Q. The Ore Quay

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| sonargurs_friend | Iron for the Whale (renamed) | — | 35 | Iron sold to the Sounding Whale: Lerendor's opinion +15; the Compact's buyers first. | diplomacy |
| the_quay_back | The Quay Back | sonargurs_friend | 35 | Mine Den's quay: a quay-tax treaty, a Korn bride for the guild's master (a vassal by marriage), or a claim. | map |
| ore_for_land | Ore for Land | the_quay_back | 35 | Unlocks *Ore for a Claim* (iron given to a crown for a border state's claim, or a state ceded). | unlock, map |

### F. The Crack (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_crack | The Crack in the Walls | — | 14 | A wall cracks by itself: the choice. | event |
| open_the_crack | Open It | the_crack; excl keep_it_shut | 35 | The wall opened: the gnomes and the miners face to face in the dark (an event chain with open outcomes). | event |
| keep_it_shut | Keep It Shut | the_crack; excl open_the_crack | 35 | Sealed: Nimdol's opinion −20; the galleries' fealty +10. | identity |
| the_delvings_united | The Delvings United | the_crack; available: Nimdol and Mine Den vassals or owned | 105 | Unlocks the formable *The Delvings United*. | identity, unlock |

**Total:** 4 (K) + 3 (D) + 4 (G) + 3 (Q) + 4 (F) = **18** focuses against 32. Mina is one crown, one secret and one quarrel; the plan proposes 18 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Dig Past a Wall* | the_delvings | a whole wall | 50 PP | 3.1 | 365 d | never under HISTORICAL |
| *Seal a Wall* | hill_wardens | a cracked or breached wall | 25 PP | the wall whole | 180 d | always |
| *Go Down with the Pick* | the_crown_on_the_pick | a gallery crisis | none | 3.2 | — | always |
| *Ore for a Claim* | ore_for_land | a buyer crown | iron | a claim or a ceded state | 365 d | when a border state is wanted |

**Missions:** *The Wall Holds* (a breach sealed within 60 days).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| K | 4 | 100% | 0 | 0 | 0 | 0 | 1 | 2 |
| D | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 + 1 project |
| G | 4 | 100% | 0 | 0 | 0 | Nimdol (union), Forgur | 0 | 0 |
| Q | 3 | 100% | ore claims | 0 | 0 | Mine Den | 0 | 1 |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 2 | 0 |

## 13. Layout intent

K at columns 0 to 3, D at 5 to 6, G at 8 to 11, Q at 13 to 15; F in its own band under K and D. About 16 columns by 7 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the delvings' mines and buildings, the hill wardens' forts, the hills arm's experience, the lord of Mina's spirits. Kept by key: `the_lord_of_mina`, `the_delvings`, `hill_wardens`, `sonargurs_friend`.

## 15. Achievement hooks

*The Wall Holds*: keep the workings sealed through a breach crisis (hard). *Down the Pick*: as king, go down into the galleries in three crises (hard). *The Delvings United*: form it (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Mina's size.** The chapter's 8 states counted Nimdol's land; the realm file asks the lead. **Lead decision (recommended):** Mina keeps its own states (8 less Nimdol's 4) and reaches the chapter's size only by the Gnomes' Bargain's union.

## 17. Asset needs

Focus badges paused. Decision icons: Dig Past a Wall, Seal a Wall, Go Down with the Pick, Ore for a Claim. Event pictures: The Walled Workings; What the Miners Saw; The Crown on the Pick; The Crack in the Walls.

## 18. Promotion

On the lead's approval the plan becomes Mina's section of `docs/specs/05_focus_trees/regional/north_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

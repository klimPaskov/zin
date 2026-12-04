# Halia: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (Halia, earned) and the realm file `docs/world/realms/ember_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 272 (Mirolon's side keeps ordinary men); answer 24 and F18 (black powder late and rare: Halia's salt and the captured Dolon forges' sulphur, 4A 1792); K68 (the salt-boilers salted their dead rather than give them to the tithe-men in the Bent Years); the approved Volgan plan (the grave-tithe pressed on Halia; the silent toll turned into the grave-tithe; the march of 1755) and Mirolon plan (the Watch, Mirolon Comes Home).

**Base material:** the realm file (Halia, Mirodor, Bennen and Mencnon, Luminor, Mirolon); the conflicts `ember_silent_tolls`, `ember_salt_league`; the shared tree `zin_shared_ember_lands` (Halia, HAL, runs on it today); the peoples' spec `men.md`.

**MCP baseline:** Halia has no tree of its own; the shared Ember tree has 47 focuses at about 17%. This plan gives it its own tree (tag HAL).

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Halia is the salt freeholds facing Dumoro: seat Halon, 6 states with the districts Albon, Halmel, Dialen and Vehon, free. Pan-Speaker Dialvar speaks for the freeholders' Pan-Moot. It pays Volgan's tolls in silence, keeps its head down, and salts its dead.

- The hidden toll keeps Nazerun's galleys off; stopping it is a defiance with a price.
- Bennen's harbour pays the Pan-Moot nothing; Mirodor's lords say they should wear Mirolon's hung crown.
- History: it pays the tolls; it is taken in 1755 and freed after; in the Fifth Age its salt is half of the Thunder Salt (4A 1792), and Halia becomes rich and dangerous.

**The first real choice:** stop paying the silent tolls (a defiance answered by galleys) or go on.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The salt-boilers salted their dead rather than give them to the tithe-men | chapter canon (K68) |
| Halia pays Volgan's tolls in silence; taken in 1755 | chapter canon; Volgan plan |
| Halia's salt in the Thunder Salt (4A 1792) | proposed (F18; answer 24) |
| The Pan-Moot's vote, the Salt Graves as a defence, the Salt League, every focus and number | **proposed** |

## 3. Halia's own mechanics

### 3.1 The Silent Tolls (unique, proposed)

- **The toll:** a yearly payment to Nazerun (political power and a share of production) that keeps the galleys off Halia's coast.
- **Stopping it** (decision *Stop the Tolls*): the galleys come (raids on the coast from the next season), and Nazerun's opinion falls by 50; but the Pan-Moot's standing rises, and the money is Halia's.
- **The grave-tithe** (Volgan's plan): after the march, Nazerun turns the toll into a grave-tithe (the dead demanded); refusing it is the Salt Graves' answer.

### 3.2 The Salt Graves (unique, proposed)

Halia salts its dead: the raised dead cannot be raised from Halia's graves. *Salt the Graves* (decision, salt from the pans) makes a state immune to the dead's raising (the necromancers' and Zol's dead cannot take bodies there) for a year.

### 3.3 The Pan-Moot (unique, proposed)

Each district has a vote (Halon and the four named districts). A great decision passes with three of five. A district outvoted three times leaves the Moot with its levies until it is won back (*Answer the District*, 25 PP and its wish met once).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Silent Tolls (block T) | Pay and keep quiet | — | The galleys kept off; the coast rich and quiet |
| R2 The Salt Graves (block G) | Refuse the tolls; the dead salted | — | The defiance; graves the dead cannot use |
| R3 The Salt League (block L) | One salt coast | — | Bennen and Mirodor in the League; the Salt League formable |
| R4 Taken and Freed (block W) | The march of 1755 | — | Resistance under Nazerun; the coast freed |
| R5 The Thunder Salt (block F, Fifth Age) | The salt meets the sulphur | — | The secret's half; rich and dangerous |

## 5. Every way Halia grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A league by treaty or toll | Bennen (1 state) and Mirodor (2 states) | *The Salt League* |
| Claims of the Moot | the district names' old reach (Albon, Halmel, Dialen, Vehon) on the coast beyond Halia's border | *The Districts' Old Bounds* |
| Settlement | new salt-pans on wild coast | *New Pans* |
| A border by pay | Luminor's border (a strip of the beacon coast) by a pay treaty with Mirolon's march | *Luminor's Border* |
| Formable | the Salt League (Halia with Bennen and Mirodor) | *The Salt League* |

## 6. Conflicts short of war

`ember_silent_tolls` (the toll paid, stopped, turned into a grave-tithe); `ember_salt_league` (an untaxed port, smugglers, the Pan-Moot's dues); the districts' votes.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Volgan's plan | the grave-tithe; the march of 1755; the Empty Gate's claimants pressing Halia again |
| Mirolon's plan | the Watch; Mirolon Comes Home; the Long Fire's coast |
| The Thunder Salt (F18) | the special project's half |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the districts' fealty, 3.3); `zin_pp_men_settle_open` (new pans). **Request to the peoples' lane:** Halia's Great Court is the Pan-Moot. |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Salt League** forms (E4 to E5).
- **The Thunder Salt** (4A 1792): Halia's salt and Dumoro's sulphur meet in captured forges; Halia holds the secret's other half, tradeable and stealable; it stays rare.

## 9. AI

- **Historical:** the tolls paid; the graves salted; taken in 1755 and freed after; the League in the Fifth Age; the salt's half of the Thunder Salt.
- **Never under HISTORICAL:** stop the tolls before 1755.
- **Factors:** Nazerun's strength; the districts' votes; the dead's rising.
- **Scenarios:** S1 historical start; S2 the tolls stopped; S3 the march (occupation); S4 Fifth Age, the Thunder Salt.

## 10. The tree, focus by focus

### T. The Silent Tolls

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_silent_tolls | The Silent Tolls | — | 35 | Opens *The Silent Tolls* (3.1). | mechanic |
| the_pan_moot | The Pan-Moot | the_silent_tolls | 35 | Opens *The Pan-Moot* (3.3). | mechanic |
| keep_paying | Keep Paying | the_silent_tolls; excl stop_the_tolls | 35 | Historical. The toll kept: no galley raids; the coast's trade +. | diplomacy |
| stop_the_tolls | Stop the Tolls | the_silent_tolls; excl keep_paying | 35 | Unlocks *Stop the Tolls* (3.1) at half the opinion loss. | unlock |

### G. The Salt Graves

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_salt_graves | The Salt Graves | the_silent_tolls | 35 | Opens *Salt the Graves* (3.2). | unlock |
| refuse_the_grave_tithe | Refuse the Grave-Tithe | the_salt_graves; available: the grave-tithe demanded | 35 | The dead kept salted: Nazerun's cause against Halia; every grave state immune for the war. | identity |
| salt_for_the_living | Salt for the Living | the_salt_graves | 35 | Salt sold to realms that fight the dead (their graves salted by treaty: a defence pact against the dead). | diplomacy |

### L. The Salt League

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| bennens_harbour | Bennen's Harbour | the_pan_moot | 35 | Bennen's untaxed port: a League treaty (Bennen's dues paid to the Moot) or a toll fight. | diplomacy |
| mirodors_lords | Mirodor's Lords | the_pan_moot | 35 | Mirodor's crown-lords courted: their claim on the hung crown backed or set aside (Mirolon's opinion ±). | diplomacy |
| the_salt_league | The Salt League | bennens_harbour and mirodors_lords | 70 | A league of the salt coast (a faction); the formable *The Salt League* when both are members. | diplomacy, identity |
| the_districts_old_bounds | The Districts' Old Bounds | the_pan_moot | 35 | Claims of the Moot on the districts' old reach beyond the border. | map |
| new_pans | New Pans | the_districts_old_bounds | 35 | Unlocks *Open a Pan* on wild coast (the settlement mechanic). | map |

### W. Taken and Freed

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_march_comes | The March Comes | — (available: `zin_volgan_marches`) | 14 | The coast's evacuation inland (manpower kept; a district's levy moved to Mirolon's swamp). | mechanic |
| salt_in_the_wells | Salt in the Wells | the_march_comes; available: Halia occupied | 35 | Unlocks *Salt the Wells* (an occupied state's supply and the occupier's compliance −; resistance +). | unlock |
| the_coast_freed | The Coast Freed | salt_in_the_wells; available: CP 22, Halia's capital retaken | 35 | Every district returned; the Moot sits again; a district's leaving forgiven. | map |
| luminors_border | Luminor's Border | the_coast_freed | 35 | A pay treaty with Luminor's Lamp-Lord: a strip of the beacon coast's border transferred. | map |

### F. The Thunder Salt (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_salt_of_the_thunder | The Salt of the Thunder | — (available: F18 begun) | 35 | Halia's salt to the captured forges: a special project's half (the Thunder Salt), and the secret Halia's to sell or keep. | unlock |
| the_secret_kept | The Secret Kept | the_salt_of_the_thunder; excl the_secret_sold | 35 | The salt's part kept: only Halia and the forges' holder can make it; a stealing operation's target. | identity |
| the_secret_sold | The Secret Sold | the_salt_of_the_thunder; excl the_secret_kept | 35 | The salt's part sold to one crown: wealth; the crown's alliance; the rest of the world's envy. | diplomacy |

**Total:** 4 (T) + 3 (G) + 5 (L) + 4 (W) + 3 (F) = **19** focuses. Halia's play is a toll, a defence and a league; the plan proposes 19 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Stop the Tolls* | stop_the_tolls | the tolls paid | none | 3.1 | once | never under HISTORICAL |
| *Salt the Graves* | the_salt_graves | a state | 25 PP | 3.2 | 365 d per state | in the dead's years |
| *Answer the District* | the_pan_moot | a district left | 25 PP | the district back | 180 d | always |
| *Open a Pan* | new_pans | a wild coast state | 25 PP | the settlement mechanic | — | one at a time |
| *Salt the Wells* | salt_in_the_wells | an occupied Halia state | 10 PP | resistance; compliance − | 90 d per state | always |

**Missions:** *Not a Grain Paid* (the tolls stopped and the coast kept through the next year).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| T | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| G | 3 | 100% | 0 | 0 | 0 | 0 | 1 | 1 |
| L | 5 | 100% | the districts' bounds | new pans | 0 | 0 | 1 formable | 1 |
| W | 4 | 100% | 0 | Luminor's strip | 0 | 0 | 0 | 1 |
| F | 3 | 100% | 0 | 0 | 0 | 0 | 1 | 1 project |

## 13. Layout intent

T at columns 0 to 3, G at 5 to 7, L at 9 to 13, W at 15 to 18; F in its own band under T and G. About 19 columns by 6 rows; the K189 method.

## 14. Cut, merged and kept

Halia leaves the shared Ember tree; none of its focuses carry over.

## 15. Achievement hooks

*Not a Grain Paid*: break the silent tolls and keep the coast through the next year (hard). *One Salt Coast*: form the Salt League (hard). *The First Spark*: take part in making the first black powder (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Stop the Tolls, Salt the Graves, Answer the District, Open a Pan, Salt the Wells. Event pictures: The Silent Tolls; The Salt Graves; The Salt League; The Salt of the Thunder.

## 18. Promotion

On the lead's approval the plan becomes Halia's section of `docs/specs/05_focus_trees/regional/ember_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

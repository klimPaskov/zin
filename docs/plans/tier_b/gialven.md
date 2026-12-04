# Gialven: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (Gialven) and the realm file `docs/world/realms/ember_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 240 and 251 (the realm's old name is retired; its tag and tree id follow roster v2); answer 246 (Gialven on the big island's southern tip); answer 272 (Mirolon's side keeps ordinary men); K68 (the wayfinders who fled Dumoro's old coast steer by the storm-petrels and are tattooed with the routes); the approved Mirolon plan (the Watch, the vassal march lordships); the Fifth Age beat F09 (the Ember Hunt).

**Base material:** the realm file (Gialven, Mirolon, Gelon, Fornoro and Vengaron, the Horn); the conflicts `ember_old_coast`, `ember_the_watch`; the current tree `common/national_focus/zin_regional_nan.txt` (the retired name); the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_nan`: 30 focuses in six routes (the warlord 17%, storm pilots 0%, tales of the stair 25%, between storm and sea 43%, island warbands 0%, the isles at war 0%): about 17% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Its id and texts carry the retired name, and it plays a warlord of isles with warbands. Gialven is a march lordship of wayfinders under Mirolon; the petrel routes, the old coast and the vassalage are what it plays. The tree id becomes `gialven`, every reference migrated in the same change (as for Gunwyn's rename).

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Gialven is the storm-wayfinders and the hill-folk of Gialgarun on the big island's southern tip: seat Larorun, 1 state, a vassal of Mirolon as a march lordship. Wayfinder-Lord Venric's pilots are the only pilots of the storm belt outside the Horn. Their forebears fled Dumoro's old coast across the belt when the houses' galleys came.

- History: in the Fifth Age the Ember Hunt needs the pilots, and Gialven asks the old coast as its price.

**The first real choice:** in 1755, give the routes through the belt to Mirolon, or keep them as the realm's own bargaining weight.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The wayfinders who fled Dumoro's old coast; the storm-petrels; the tattooed routes | chapter canon (K68) |
| A vassal of Mirolon on the big island's southern tip | answer 246 |
| The Petrel Routes as a mechanic, the Old Coast claim, the Wayfinders' Realm, every focus and number | **proposed** |

## 3. Gialven's own mechanics

### 3.1 The Petrel Routes (unique, proposed)

- **A guided fleet** (decision *Guide a Fleet*: a realm's fleet named) crosses the storm belt unharmed for a season; an unguided fleet in the belt loses ships to the storms (attrition per crossing).
- **A refused fleet** loses ships and its realm's opinion of Gialven falls.
- **The routes' price** is the realm's weight: guiding for pay, for a treaty, or for a claim.

### 3.2 The Old Coast (unique, proposed)

A claim on Dumoro's shore that grows in the Hunt: each Hunt landing Gialven's pilots guide adds a claim on the shore state landed on; held for a year, it becomes Gialven's core.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Petrel Routes (block P) | The belt's pilots | Routes to Mirolon, or kept | The routes sold; the fleets guided |
| R2 The Old Coast Restored (block O) | The Hunt's price | — | Shores of Dumoro, claimed and held |
| R3 Free of the Watch (block W) | A pilots' realm of its own | — | The Wayfinders' Realm |
| R4 The Hill-Folk's Guard (block H) | Gialgarun's hills | — | The hills held against raiders and the march's tithes |

## 5. Every way Gialven grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Claims, then cores, in the Hunt | Dumoro's old coast, shore by shore | 3.2 |
| A pilots' treaty | Gelon and Vengaron's coasts (a treaty of pilots: access and a share of their coastal trade) | *A Treaty of Pilots* |
| Settlement | the southern isles as petrel stations | *Petrel Stations* |
| Formables | the Old Coast Restored; the Wayfinders' Realm (free of Mirolon) | blocks O, W |

## 6. Conflicts short of war

`ember_old_coast` (raids with the Hunt, pilots withheld); `ember_the_watch` (a march lordship's pay quarrels with Mirolon).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Mirolon's plan | the march lordship's pay; the Watch; the routes given or kept |
| The Ember Hunt (F09) | the pilots; the landings on the old coast |
| The Horn (Volgan's sworn) | the other pilots of the belt: the Horn's wreckers against Gialven's wayfinders |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the wayfinders' fealty); `zin_pp_men_settle_open` (petrel stations). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Hunt's pilots:** the old coast as Gialven's price; a realm that wins its shore asks what it becomes: a march of Mirolon's on Dumoro, or the Old Coast Restored.

## 9. AI

- **Historical:** the routes given to Mirolon in 1755; the hills held; the Hunt's pilots and the old coast in the Fifth Age.
- **Never under HISTORICAL:** Free of the Watch before 1760.
- **Factors:** Mirolon's pay; the Hunt's landings; the belt's fleets.
- **Scenarios:** S1 historical start; S2 1755 (the routes); S3 Fifth Age, the Hunt.

## 10. The tree, focus by focus

### P. The Petrel Routes

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| storm_pilots | The Petrel Routes (renamed) | — | 35 | Opens *Guide a Fleet* (3.1). | mechanic, unlock |
| the_routes_in_1755 | The Routes in 1755 | storm_pilots; available: `zin_volgan_marches` | 14 | Opens the dividing choice. | event |
| routes_to_mirolon | The Routes to Mirolon | the_routes_in_1755; excl routes_kept | 35 | Historical. Mirolon's fleets guided free; Mirolon's opinion +30; the march's pay restored. | diplomacy |
| routes_kept | The Routes Kept | the_routes_in_1755; excl routes_to_mirolon | 35 | The routes sold to whoever pays: income; Mirolon's opinion −20. | identity |
| a_treaty_of_pilots | A Treaty of Pilots | storm_pilots | 35 | Pilots' treaties with Gelon and Vengaron (access; a share of their coastal trade). | diplomacy |
| petrel_stations | Petrel Stations | a_treaty_of_pilots | 35 | Unlocks *Raise a Petrel Station* on the southern isles (the settlement mechanic). | map |

### O. The Old Coast Restored

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| tales_of_the_stair | The Old Coast Remembered (renamed) | — | 35 | Opens *The Old Coast* (3.2). | mechanic |
| the_price_of_the_pilots | The Price of the Pilots | tales_of_the_stair; allow_branch: `zin_pp_fifth_age` | 35 | The Hunt's pilots asked for: the old coast named as the price (the Hunt's members' guarantee of Gialven's claims). | diplomacy |
| the_old_coast_restored | The Old Coast Restored | the_price_of_the_pilots; available: two shore states held | 70 | Unlocks the formable *The Old Coast Restored*. | identity, unlock |

### W. Free of the Watch

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| between_storm_and_sea | The March's Pay (renamed) | — | 35 | The pay quarrel with Mirolon: a pay treaty (the march kept, its tithe lowered) or the pay refused (autonomy +). | diplomacy |
| the_wayfinders_realm | The Wayfinders' Realm | between_storm_and_sea \| routes_kept; available: autonomy past the threshold or Miherta fallen | 70 | Unlocks the formable *The Wayfinders' Realm* (free of Mirolon). | identity, unlock |

### H. The Hill-Folk's Guard

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| warlord_of_nimlol | The Hill-Folk's Guard (renamed) | — | 35 | The Gialgarun hills held: raiders and the march's tithe-takers fight in the hills at a heavy penalty. | mechanic |
| the_hills_refuge | The Hills' Refuge | warlord_of_nimlol; available: Mirolon in the swamp | 35 | Mirolon's fleeing lords and the Watch's families taken in (manpower; Mirolon's opinion +30). | diplomacy |

**Total:** 6 (P) + 3 (O) + 2 (W) + 2 (H) = **13** focuses against 30. Gialven is one state with one skill; the plan proposes 13 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Guide a Fleet* | storm_pilots | a fleet bound across the belt | none | 3.1 | 90 d per fleet | Mirolon's and the Hunt's |
| *Raise a Petrel Station* | petrel_stations | a southern isle state | 25 PP | the settlement mechanic | — | one at a time |

**Missions:** *The Belt Crossed* (a fleet guided through the belt without a ship lost).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| P | 6 | 100% | 0 | stations | 0 | 0 | 1 | 2 |
| O | 3 | 100% | the old coast | held shores | 0 | 0 | 1 formable | 0 |
| W | 2 | 100% | 0 | 0 | 0 | 0 | 1 formable | 0 |
| H | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

P at columns 0 to 5, O at 7 to 8, W at 10 to 11, H at 13 to 14. About 15 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the island warbands and the isles at war (experience and generic war steps), the warlord's spirits. Kept by key, renamed: `storm_pilots`, `tales_of_the_stair`, `between_storm_and_sea`, `warlord_of_nimlol` (under the new tree id `gialven`).

## 15. Achievement hooks

*The Belt Crossed*: guide a fleet through the storm belt without a ship lost (hard). *The Old Coast, Held*: take and hold a shore of Dumoro (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new; the rename follows answers 240 and 251.

## 17. Asset needs

Focus badges paused. Decision icons: Guide a Fleet, Raise a Petrel Station. Event pictures: The Petrel Routes; The Routes in 1755; The Old Coast.

## 18. Promotion

On the lead's approval the plan becomes Gialven's section of `docs/specs/05_focus_trees/regional/ember_lands.md` (replacing the retired name's) and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

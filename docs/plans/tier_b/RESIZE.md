# Tier B plans: the resize to answers 315 to 317 (lore lane, 28 November 2026)

**Status:** the lore lane's working method for the lead (answer 286), written 28 November 2026. It governs the redo of the tier B and shared plans in this folder and the writing of every new one. It is plan-only.

## 1. What the owner decided

- **Answer 315:** Aenor at least 300 focuses with many plays and paths; many majors more; the other realms more depth; the regional trees bigger too. Every focus still does something real (answer 273 is no longer read as a cap).
- **Answer 316:** "you can't just add on top": each tree is **restructured** where its new paths need it (routes, branch order, shared trunks, what leads where), so the larger tree reads as one designed whole.
- **Answer 317 (sizes):** regional trees **60 to 100** focuses; shared trees **50 or more**; majors 180 to 250 (Aenor 300+).

## 2. Where the plans stand

Batches 1 to 15 hold 59 plans. Every one is below the new floor.

| Kind | Plans | Today | Target |
| --- | ---: | --- | --- |
| Regional (tier B) trees | 54 | 12 to 38 focuses | 60 to 100 |
| Shared trees (the Pine Crowns, the Houses of the Ember Lands, the Sworn of Dumoro, Mirolon's March, the Rolls of the Camps) | 5 | 23 to 27, plus branches | 50 or more (trunk and branches together) |

## 3. Sizing a tree within the range

**The Fourth Age alone meets the target (the lead's rule, 28 November 2026; answer 323: at least 60 per tier B tree, 50 per shared tree).** The owner's sizes compared Fourth Age counts, so the sizes below count the Fourth Age focuses only; the Fifth Age band (8 of section 4) comes on top of them.

The size follows the realm's weight, so that a six-state client and a 34-state empire do not get the same tree:

| Realm | Focuses |
| --- | ---: |
| Small realms (up to about 6 states), clients, single-trick realms | 60 to 65 |
| Middle realms (7 to 15 states), or a realm with three or more unique mechanics | 66 to 80 |
| Large realms (16 states or more), regional powers, or realms at war on the first day with a strong Fifth Age arc | 81 to 100 |
| Shared trees | a trunk of 12 to 18 and branches of 5 to 10 per realm, 50 or more in all; a realm's own branch is never fewer than 5 |

## 4. How a plan is restructured (answer 316)

Keep, unchanged: the plan's lore basis and the owner's lore calls; the old-tree flags other systems read (with the same setter's meaning); the K64 deep-past branches; the decisions, missions and mechanics already designed (they may grow); the achievement and bookmark rewires; the build requirements.

Rebuild, as one designed whole:

1. **Routes, not padding.** 6 to 10 route families. Each route has a premise, a turn (an exclusive choice or a gate), a middle that does the route's work, and a payoff. A route of fewer than 6 focuses is merged or deepened; one of more than 16 is split at its natural choice.
2. **A shared opening.** A trunk of 4 to 8 focuses that every play passes through (the court, the realm's own mechanic opened, the first-day situation), from which the routes branch.
3. **Real alternatives.** At least three exclusive choices that change the tree's later shape (a choice whose two sides lead on to different branches, not only to different rewards). At least two routes that the historical AI never takes.
4. **Every way to grow, each its own line.** Each growth path of the plan's section 5 (purchase, marriage, oath, claim, settlement, release, formable) gets a line of its own with its setup and its payoff, rather than one focus.
5. **The mechanics deepened.** Each unique mechanic gets a line that opens it, two or three focuses that change how it works (a new decision, a new threshold, a new outcome), and one that ends or transforms it.
6. **The conflicts short of war as content.** Each rivalry of section 6 gets at least one focus that moves it by a form short of war (a tribunal, a toll, a marriage, a hostage, a raid, a crisis) and one that can end it.
7. **The war band.** War focuses (war goals, claims, war-time spirits) sit behind real gates (an existing war, a checkpoint), never available on a peaceful first day except for the four first-day wars.
8. **The Fifth Age band.** On top of the Fourth Age's count, about 15 to 25 per cent of the whole tree, behind `allow_branch` on `zin_pp_fifth_age`, carrying the realm's approved Fifth Age beats (F01 to F10 approved; F11 onward proposed) and its own arcs.
9. **Every focus strictly substantive.** A reward that changes the map, a relation, an identity, a mechanic or an unlock; no focus that only adds a meter, experience, a generic factory or research without a reason in the realm's lore. A generic building is allowed only where the lore names it (Ghrimbrak's quay, Zhaggul's quays).
10. **Layout.** Routes in columns, the trunk at the top centre, the Fifth Age band below; about 20 to 30 columns by 8 to 12 rows for a regional tree; the K189 method.

The plan's section 10 lists every focus in its tables, as today; section 12's counts follow; section 14 records what was kept by key, renamed, merged and cut from the old tree and from the earlier version of the plan.

## 5. Checks before a plan is sent

- **Size:** the table rows of section 10 sum to the stated total, inside the range of section 3.
- **Flags:** every flag set by the old tree or its events (and by the shared tree a realm leaves) that a file outside the tree reads is named in the plan's "Flags other systems read" (the grep in `docs/plans/tier_b/` history: set flags from `common/national_focus/<tree>.txt` and `events/<namespace>.txt`, readers in `common`, `events`, `interface`).
- **Focus ids read elsewhere:** achievements, bookmarks, scripted effects that name old focus ids are rewired.
- **Names:** no new proper name without a repo search and a check against famous works; distinct endings inside a court; no retired name in player text (the retired-names list, "the Golden Cause" for the old league).
- **Lore:** every new element marked proposed; the owner's calls listed.

## 6. Order and lanes (the proposal to the lead)

The order puts first the plans whose builder lanes may start soonest and the neighbours of the majors being built:

| Wave | Group | Plans | Count |
| --- | --- | --- | ---: |
| 1 | Batch 15 (East, Stabilo's neighbours), held | Ostoroth, Mora, Drak, the Hesmar | 4 |
| 1 | Middle Lands (the first approved, builders closest) | Aenoro, Arcedor, Corduma, Herez, Hirolon, Hunhun, Kilinti, Konori, Noleksun, Safeton, Selen, the Bloody Forest | 12 |
| 2 | Dark and West (Goldoroth's and Gunwyn's neighbours) | Dondor, Belonton, Dun, Mukogh, Girdon, Lambin, Werlendor, Thenon | 8 |
| 2 | East and Magical (Noris's and the Magical Forest's neighbours) | Kethria, Naamis, Fosoco, Nolorim, Zarghoroth, Vardorn, the Rolls of the Camps (shared) | 7 |
| 3 | North (Lerendor's and Coldor's neighbours) | Eilaar, Eekedor, R'en, Tolvael, Mina, Silgour, the Pine Crowns (shared) | 7 |
| 3 | Ember (Mirolon's) | Nezer, Olen, Gialven, the Nether, Halia, Fornoro, the Houses (shared), the Sworn of Dumoro (shared), Mirolon's March (shared) | 9 |
| 4 | Cold (Coldor's) | Pertolor, Melkgard, Horidor, Naepu, Ghaumbhu, Vindael, Titanos, Kvittumm, Mp'E, Wonderland, Belor, Zhagrask | 12 |

59 plans. At about one plan per lane per working stretch, a single lane would take weeks; the proposal is **four helper planning lanes plus the lore lane**, one land group each, in the waves above:
- the lore lane: batch 15, then the Dark and West group, and every lane's review and the lead's report;
- lane 1: the Middle Lands (12);
- lane 2: East and Magical (7), then North (7);
- lane 3: Ember (9);
- lane 4: Cold (12).

Each helper lane reads this file, the realm file and the plan it redoes, writes the plan in place (keeping its approval line until the lead approves the new version), runs the checks of section 5, and sends its batches of three or four to the lore lane, which reviews them and passes them to the lead. The remaining regions (the West, East, Dark and South Lands' rest, the Lands of the Sun, the Islands, Maelwen's Isles, the Magical Lands' rest and Umbravel) are then written new at full size by the same lanes.

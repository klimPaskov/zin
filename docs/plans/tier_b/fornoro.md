# Fornoro: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (Fornoro, earned) and the realm file `docs/world/realms/ember_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 246 and 247 (Fornoro on the big island's west coast; Vengaron returns with men); answer 272 (Mirolon's side keeps ordinary men; the Dark Knights are corrupted men); K147 (the Dark Knights); the approved Mirolon plan (the Watch, the Long Fire of 4A 1690) and Volgan plan (the Empty Gate; Gornlur's Black Marshal as a claimant); the Fifth Age beat F09 (the Ember Hunt sails from Valimon; Gornlur falls in 4A 1768 or turns).

**Base material:** the realm file (Fornoro and Vengaron, Gornlur, Mirolon, Gialven); the conflicts `ember_kin_across_the_sound`, `ember_the_watch`; Fornoro has no tree of its own today (it runs on the shared Ember tree); the peoples' spec `men.md`.

**MCP baseline:** the shared Ember tree has 47 focuses at about 17%. This plan gives Fornoro its own tree.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Fornoro is the watchmen of the big island's west coast: 3 states with the watch-fortress Valimon facing Gornlur across the Sound, free and sworn to the Watch. Its watchmen are the garrison of Mirolon's outer watch, who took their own lordship in the Watch Charter's days.

- The Dark Knights of Gornlur raid it (the Long Fire was lit for one such raid in 4A 1690); many of them have kin in Mirolon.
- History: in 1755 it holds or falls; in the Fifth Age the Ember Hunt sails from Valimon, and Gornlur falls in 4A 1768 or turns.

**The first real choice:** Gornlur's raid: answer it with a counter-raid, a plot, or a wall.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Valimon facing Gornlur; the Dark Knights' raids; the Long Fire of 4A 1690 | chapter canon; K147 |
| The Dark Knights are lords of Mirolon who went over in 3A 1190, and men of every land since | chapter canon |
| The Hunt sails from Valimon; Gornlur falls in 4A 1768 or turns | proposed (F09) |
| Valimon's Wall as a mechanic, Kin Across the Sound, Fornoro Free, every focus and number | **proposed** |

## 3. Fornoro's own mechanics

### 3.1 Valimon's Wall (unique, proposed)

The fortress's garrison sees Dumoro's fleet first: any Nazerun fleet or landing force that sails from Dumoro's north shore is shown to Fornoro and Mirolon 30 days early. A garrison at full strength in Valimon doubles the Long Fire's Belief gain when it relays a sighting.

### 3.2 Kin Across the Sound (unique, proposed)

A Dark Knight's family in Mirolon is a lever both ways. *Turn a Knight* (operation-like decision: a named Dark Knight general of Gornlur's offered his kin's safety) may bring a knight over (a general for Fornoro, Gornlur's strength −) or fail (the kin taken as hostages by Gornlur). Gornlur's own plots try to turn a Mirolonese lord over; Fornoro's *Guard the Families* answers them.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 Valimon's Wall (block V) | The Veil's eye | The counter-raid, the plot, or the wall | Dumoro's fleet seen first; the raids answered |
| R2 Kin Across the Sound (block K) | Turn knights by plot | — | Knights turned; Gornlur weakened from within |
| R3 The Hunt's Gate (block H) | The base of the Ember Hunt | — | The Hunt's harbour; landfall on the Horn |
| R4 Fornoro Free (block W) | If Miherta falls | — | The garrison as a realm of its own |
| R5 Gornlur's End (block F, Fifth Age) | The commandery across the Sound | Take it or turn it | Gornlur taken or turned (4A 1768) |

## 5. Every way Fornoro grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A pilots' treaty | Vengaron's coast (4 states) | *The Cliff-Fishers* |
| Taken or turned | Gornlur (1 state) in the Hunt | block F |
| Watch-claims | the isle's lesser shores by watch-claim (wild or watchless shore states) | *Watch-Claims* |
| Formable | Fornoro Free (the garrison as a realm of its own if Miherta falls) | *Fornoro Free* |

## 6. Conflicts short of war

`ember_kin_across_the_sound` (raids, plots, hostages); `ember_the_watch` (the garrison's pay, the Watch's levies).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Mirolon's plan | the Long Fire's Belief; the Watch; Miherta's fall and return |
| Volgan's plan | the march of 1755; the Empty Gate's Black Marshal |
| The Ember Hunt (F09) | the harbour; the landfall on the Horn |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the garrison's fealty); `zin_pp_men_homage_open` (Vengaron's homage by the pilots' treaty). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Hunt sails from Valimon** (F09).
- **Gornlur's end** (4A 1768): taken by the Hunt, or turned (the order breaks into free companies that sell their swords across the south, or comes over).

## 9. AI

- **Historical:** the wall; plots rather than raids; Valimon held through 1755; the Hunt's harbour; Gornlur taken in 1768.
- **Never under HISTORICAL:** Fornoro Free while Miherta stands.
- **Factors:** the garrison's strength; Gornlur's knights; Mirolon's state.
- **Scenarios:** S1 historical start; S2 Gornlur's raid; S3 the march (CP 15); S4 Fifth Age, the Hunt.

## 10. The tree, focus by focus

### V. Valimon's Wall

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| valimons_wall | Valimon's Wall | — | 35 | Opens *Valimon's Wall* (3.1). | mechanic |
| gornlurs_raid | Gornlur's Raid | valimons_wall | 14 | Opens the dividing choice. | event |
| the_counter_raid | The Counter-Raid | gornlurs_raid; excl the_plot, the_wall | 35 | A raid on Gornlur's shore (`zin_pp_raid_state` by sea); Gornlur's opinion −30. | map |
| the_plot | The Plot | gornlurs_raid; excl the other two | 35 | Historical. *Turn a Knight* at half cost (3.2). | unlock |
| the_wall | The Wall | gornlurs_raid; excl the other two | 35 | The coast's forts raised: a raid on Fornoro's coast fails twice in three. | mechanic |
| no_light_dimmed | No Light Dimmed | valimons_wall; available: `zin_volgan_marches` | 35 | Valimon held: every Valimon sighting relayed by the Long Fire at once. | mechanic |

### K. Kin Across the Sound

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| kin_across_the_sound | Kin Across the Sound | valimons_wall | 35 | Opens *Turn a Knight* and *Guard the Families* (3.2). | unlock |
| the_hostages | The Hostages | kin_across_the_sound | 35 | The Dark Knights' kin under the Watch's guard: Gornlur's plots in Mirolon fail more often; a hostage exchange possible. | diplomacy |
| a_knight_turned | A Knight Turned | the_hostages; available: a knight turned | 35 | The turned knight's men come with him: a company of Gornlur's riders for Fornoro. | mechanic |

### H. The Hunt's Gate

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hunts_harbour | The Hunt's Harbour | valimons_wall | 35 | Valimon a harbour for the Hunt's fleets (access and a naval base for every Hunt member). | diplomacy |
| the_cliff_fishers | The Cliff-Fishers | the_hunts_harbour | 35 | A pilots' treaty with Vengaron's Coast-Lord Dalmor (access; Vengaron's homage offered). | map, diplomacy |
| landfall_on_the_horn | Landfall on the Horn | the_cliff_fishers; allow_branch: `zin_pp_fifth_age` | 35 | The Hunt's first host landed on the Horn: a war goal on the Horn's shore. | map |
| watch_claims | Watch-Claims | the_hunts_harbour | 35 | Claims on the isle's lesser shores that no watch keeps. | map |

### W. Fornoro Free

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_garrisons_own | The Garrison's Own | valimons_wall; available: Miherta fallen | 35 | The garrison holds for itself while Mirolon is in the swamp: autonomy to its freest. | identity |
| fornoro_free | Fornoro Free | the_garrisons_own | 70 | Unlocks the formable *Fornoro Free*. | identity, unlock |

### F. Gornlur's End (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| gornlurs_end | Gornlur's End | — | 14 | The commandery's fate (4A 1768): the choice. | event |
| take_the_commandery | Take the Commandery | gornlurs_end; excl turn_the_order | 35 | Historical. A war goal on Gornlur; the order broken into free companies (released as companies that sell their swords). | map |
| turn_the_order | Turn the Order | gornlurs_end; excl take_the_commandery; available: three knights turned | 35 | The Black Marshal's order turned: Gornlur a vassal of Fornoro or Mirolon by oath. | map |

**Total:** 6 (V) + 3 (K) + 4 (H) + 2 (W) + 3 (F) = **18** focuses. Fornoro is three states with a fortress and an enemy; the plan proposes 18 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Turn a Knight* | kin_across_the_sound | a Dark Knight general of Gornlur | 50 PP | 3.2 | 180 d | historical |
| *Guard the Families* | kin_across_the_sound | Gornlur's plot under way | 25 PP | the plot fails | 180 d | always |

**Missions:** *No Light Dimmed* (Valimon held through the march of 1755).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| V | 6 | 100% | 0 | 0 | a raid | 0 | 0 | 1 |
| K | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| H | 4 | 100% | lesser shores | 0 | the Horn | Vengaron | 0 | 0 |
| W | 2 | 100% | 0 | 0 | 0 | 0 | 2 | 0 |
| F | 3 | 100% | 0 | 0 | Gornlur | Gornlur (turned) | 0 | 0 |

## 13. Layout intent

V at columns 0 to 5, K at 7 to 8, H at 10 to 13, W at 15 to 16; F in its own band under V. About 17 columns by 6 rows; the K189 method.

## 14. Cut, merged and kept

Fornoro leaves the shared Ember tree; none of its focuses carry over.

## 15. Achievement hooks

*No Light Dimmed*: hold Valimon through the march of 1755 (hard). *Kin Turned*: turn a Dark Knight lord to your side (hard). *Landfall on the Horn*: land the Hunt's first host on the Horn (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Turn a Knight, Guard the Families. Event pictures: Valimon's Wall; Gornlur's Raid; A Knight Turned; Gornlur's End.

## 18. Promotion

On the lead's approval the plan becomes Fornoro's section of `docs/specs/05_focus_trees/regional/ember_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

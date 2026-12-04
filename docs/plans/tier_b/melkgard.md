# Melkgard: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Melkgard) and the realm file `docs/world/realms/cold_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 15 (Melkgard for the old Isengard); answer 26 (the War of the Runaways on the first day); answer 189 (Pertolor's passage); K68 (Zorak's bargain with the Black Wind in 2A 1779; the Sworn Gauntlet; the unworn crown in the Black Gallery); K115 (the holds of the Given, the Exile Compact, the Tally-Master); the approved Coldor plan (the lean and the Relighting's coal, the Accord, Melkgard's defiance, the March Forts border war of 1752, *Melkgard Must Kneel*, the Hungry Compact, the Sun Crown); the first-day wars module (the Runaways' war and its terms).

**Base material:** the realm file (Melkgard, Faaennar, Nimm, Ilsenlaon, Pertolor, Omar, Portogalor, Coldor); the conflicts `cold_lands_runaways`, `cold_lands_lean`, `cold_lands_press_gangs`, `cold_lands_sky_iron`, `cold_lands_storm_hearth`; the current tree `common/national_focus/zin_regional_isengard.txt`; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_isengard`: 45 focuses in seven routes (the iron hall 0%, man the march 13%, winter gifts 43%, envoys from Fandanar 22%, iron hills 0%, the iron host 0%, beyond the march 50%): about 16% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Its id and texts carry the retired name Isengard (answer 15); the rework's tree id is `melkgard`, every reference migrated in the same change, as for Gunwyn. Its iron hall and host are buildings and experience; the Sworn Gauntlet, the Black Wind, the unworn crown and the runaways are its whole lore.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Melkgard is the march of the black forts: seat Vindklev on the Gulf of Vindklev, 3 states, about 140,000, a third of them runaway Given and their children; free, overlord of Faaennar, and at war with Coldor on the first day. Warlord Haldok Isenmar holds the march through oath-companies sworn to him in person.

- An oath sworn into the Sworn Gauntlet cannot be bought back, sold or given up, so a runaway who swears into it can never be handed to the Tally-Master.
- The crown hangs unworn in the Black Gallery under the cliff, since Zorak refused it in 2A 1779.
- History: it keeps its runaways at the thaw of 1749; it holds the forts in the March Forts of 1752; in the great war it takes in every runaway who reaches the forts. In the Fifth Age the Black Wind's Due falls due, and the Hungry Compact's runaways arrive in thousands.

**The first real choice:** at the thaw of 1749 the War of the Runaways ends by terms: keep the runaways with a defiant peace (historical), or trade them for a quiet border, which the gauntlet forbids for every sworn man.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Zorak's bargain with the Black Wind; the Sworn Gauntlet; the unworn crown | owner (K68) |
| The War of the Runaways on the first day | owner (answer 26) |
| The holds of the Given and the Tally-Master | owner (K115) |
| The Storm Court beside the Winter Hearth | chapter canon (world bible) |
| The March Forts of 1752; the Accord | Coldor plan |
| The gauntlet's count, the oath-captains' crisis, the Black Wind's price, the Crown of the Black Gallery, every focus and number | **proposed** |

## 3. Melkgard's own mechanics

### 3.1 The Sworn Gauntlet (unique, proposed)

- **The sworn count** (`zin_melkgard_sworn`): each man sworn into the gauntlet adds manpower. A runaway sworn in can never be returned under any peace: a peace term that demands it is void.
- **Swear the Runaways** (decision): runaways who reach the forts (Coldor's holds' runaways, the Long Ice crossers) sworn in: the count and manpower +; Coldor's opinion −.
- **The oath-captains' crisis:** a warlord's death without a sworn heir opens a balance of power between the Old Companies (−1) and the Runaways' Companies (+1). Its ends decide the next warlord's kind: an old captain (the march as it was) or a runaway's son (the land of the sworn).

### 3.2 The Black Wind (unique, proposed)

*Ask the Black Wind* (a Storm Court decision, once a winter): a winter storm on Coldor's march (supply −50% and attrition on Coldor's armies there for the winter) at a price the readers name later. The price falls due in a year: a warlord's term shortened, a fort lost to the cliff, or the next bargain owed. The fire-keepers call it a devil's bargain (`cold_lands_storm_hearth`).

### 3.3 Winter Gifts and Melkgard Feeds (the counter to Coldor's lean, proposed)

Melkgard's own bread for the crownless clans in the hard winters (decision *Melkgard Feeds*: a clan's lean toward Melkgard +, against Coldor's coal), and gifts and marriages for Naepu and Pertolor.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Runaways' War (block R) | The first day's war and its terms | Keep the runaways, or trade them (the unsworn only) | A defiant peace; the March Forts held |
| R2 The Uncrowned March (block U) | The league under the hanging crown | — | The Accord sworn as a league, the crown still hanging |
| R3 The Crown of the Black Gallery (block C) | Take the crown down | — | A kingdom of the march; the Storm Court's blessing lost |
| R4 The Runaways' Land (block L) | The haven of every runaway | — | The land of the sworn, twice as large and half as loyal |
| R5 The March's Reach (block M) | Faaennar, Nimm, Orewele's sky-iron, Omar's sons | — | The fort line up the Fandan; the iron; the levies |
| R6 The Black Wind's Due (block F, Fifth Age) | Zorak's bargain paid again | Pay, refuse, or offer another bargain | The Due settled |

## 5. Every way Melkgard grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Settlement | Faaennar's plain made good by settling runaways (Pertolor's grudge rising) | *The Plain Settled* |
| Marriage | Nimm, through the warlord's daughter | *A Daughter for Nimm* |
| Contract or conquest | Orewele's sky-iron (Ilsenlaon's ore) | *Sky-Iron* |
| Press-gang or tally | Omar's sons (levies taken, or Omar's tally paid for them) | *Omar's Sons* |
| A fort line | the Faaennar forts pushed up the Fandan (claims on the upper Fandan's states) | *Up the Fandan* |
| Formables | the Uncrowned March; the Crown of the Black Gallery; Coldor's March (kneeling, only by Coldor's Iron Hand) | blocks U, C |

## 6. Conflicts short of war

`cold_lands_runaways` (the March Forts border war of 1752, raids across the upper Fandan, bounties, standoffs at the forts); `cold_lands_lean` (winter bread and marriages for Naepu and Pertolor); `cold_lands_press_gangs`; `cold_lands_sky_iron`; `cold_lands_storm_hearth` (the faith quarrel over the Black Wind); Portogalor's raids bought with silver.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Coldor's plan | Melkgard's defiance; the lean and the coal; the Accord; the March Forts; *Melkgard Must Kneel*; the Hungry Compact; the Sun Crown |
| The first-day wars | the Runaways' war's terms at the thaw of 1749 |
| The holds of the Given (K115) | the runaways that reach the forts |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the companies' fealty to the warlord); `zin_pp_men_settle_open` (the plain); `zin_pp_men_march_open` (the march). **Request to the peoples' lane:** Melkgard's Great Court is the oath-companies, and its succession is the oath-captains' crisis (3.1). |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_cold_winter_stores` | `winter_gifts` (Melkgard Feeds) | Coldor's winter-gift decisions (a realm with its own stores is not offered the crown's bread) |
| `zin_lost_cause_member` | no focus (dropped) | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): Melkgard refuses every crown's cause, so it is no member; the old focus that joined it is cut |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Black Wind's Due** (1760s): the readers say Zorak's bargain must be paid again by the warlord who wears the gauntlet longest; pay (a great price), refuse (the wind turns on the march), or offer another bargain.
- **The Hungry Compact's runaways** in thousands: the land of the sworn.
- **The Peace of Orsevel** (F01): sign, refuse, or sign as a league; at the Great Moot (F20) it votes.

## 9. AI

- **Historical:** the runaways kept at the thaw; the forts held in 1752; Melkgard Feeds in the hard winters; the runaways sworn in the great war; the Uncrowned March by its defiance; the Due offered another bargain.
- **Never under HISTORICAL:** a sworn runaway traded; the crown taken down; kneeling.
- **Factors:** the sworn count; Coldor's lean on the clans; the Black Wind's unpaid prices; the holds' runaways.
- **Scenarios:** S1 the first day; S2 the thaw of 1749; S3 the March Forts (1752); S4 the great war's runaways; S5 Fifth Age, the Due.

## 10. The tree, focus by focus

### R. The Runaways' War

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_iron_hall | The Sworn Gauntlet (renamed) | — | 35 | Opens *The Sworn Gauntlet* (3.1): *Swear the Runaways*. | mechanic, unlock |
| man_the_march | Man the Black Forts (renamed) | the_iron_hall | 35 | The march's forts manned by the sworn: each fort state's defence by the sworn count. | mechanic |
| the_thaw_terms | The Thaw's Terms | the_iron_hall; available: the Runaways' war's terms offered | 14 | Opens the dividing choice. | event |
| keep_the_runaways | Keep the Runaways | the_thaw_terms; excl trade_the_unsworn | 35 | Historical. A defiant peace: every runaway kept; Melkgard's defiance +10. | identity |
| trade_the_unsworn | Trade the Unsworn | the_thaw_terms; excl keep_the_runaways | 35 | The runaways not yet sworn handed back for a quiet border (a non-aggression pact with Coldor for five years; the sworn kept by law). | diplomacy |
| hold_the_forts | Hold the Forts | man_the_march; available: the March Forts border war | 35 | The March Forts held: forts +1 in the fort states; the border war's defender bonus. | mechanic |

### U. The Uncrowned March

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| envoys_from_fandanar | Envoys from Fandanar | the_iron_hall | 35 | Coldor's Accord envoys heard: the Accord's terms shown. | diplomacy |
| the_uncrowned_march | The Uncrowned March | envoys_from_fandanar; excl the_crown_taken_down | 70 | The Accord sworn as a league, the crown still hanging: identity *The Uncrowned March* (a member that cannot be made a subject). | identity, diplomacy |

### C. The Crown of the Black Gallery

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_black_gallery | The Black Gallery | the_iron_hall | 35 | The unworn crown seen: the oath-companies' equality shown (their fealty per company). | event |
| the_crown_taken_down | The Crown Taken Down | the_black_gallery; excl the_uncrowned_march | 70 | Unlocks the formable *The Crown of the Black Gallery*: a kingdom of the march; the companies' equality ended (their fealty −20); the Storm Court's blessing lost (the Black Wind closed). | identity |
| the_oath_captains_first_crisis | The Oath-Captains' First Crisis | the_crown_taken_down | 35 | The captains' crisis at once: held (the kingdom's law), or a company leaves with its fort. | event |

### L. The Runaways' Land

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| winter_gifts | Melkgard Feeds (renamed) | the_iron_hall | 35 | Opens *Melkgard Feeds* (3.3). | unlock |
| every_runaway_home | Every Runaway Home | winter_gifts; available: `zin_war_of_last_crowns` | 35 | The great war's runaways taken in at the forts: the sworn count doubled for a year; Coldor's holds' temper +. | mechanic |
| the_runaways_companies | The Runaways' Companies | every_runaway_home | 35 | Companies of runaways' sons: the oath-captains' bar moved +0.15; new divisions sworn by them. | mechanic |

### M. The March's Reach

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| iron_hills | Sky-Iron (renamed) | the_iron_hall | 35 | Orewele's sky-iron: a contract with Ilsenlaon (iron) or a claim. | map, diplomacy |
| the_plain_settled | The Plain Settled | man_the_march | 35 | Unlocks *Settle the Plain* on Faaennar's wild or thin states (runaways settled; Pertolor's grudge +). | map |
| a_daughter_for_nimm | A Daughter for Nimm | envoys_from_fandanar | 35 | The warlord's daughter's marriage to Nimm's Skipper-Lord: Nimm a vassal by marriage. | map |
| omars_sons | Omar's Sons | man_the_march | 35 | Omar's sons pressed (manpower; Omar's opinion −30) or its tally paid (a treaty of levies). | diplomacy |
| up_the_fandan | Up the Fandan | hold_the_forts | 70 | Claims on the upper Fandan's states; the Faaennar fort line pushed up the river. | map |
| ask_the_black_wind | Ask the Black Wind | winter_gifts | 35 | Opens *Ask the Black Wind* (3.2). | unlock |

### F. The Black Wind's Due (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_black_winds_due | The Black Wind's Due | — | 14 | The readers name the Due: the choice. | event |
| pay_the_due | Pay the Due | the_black_winds_due; excl refuse_the_due, another_bargain | 35 | The warlord's term shortened (a new warlord in a year); the wind's blessing renewed for the age. | identity |
| refuse_the_due | Refuse the Due | the_black_winds_due; excl the other two | 35 | The wind turns on the march: a winter of storms on Melkgard's own forts; the fire-keepers' favour +. | identity |
| another_bargain | Another Bargain | the_black_winds_due; excl the other two | 35 | Historical. A new bargain struck (its price left open, named in the 1790s). | event |
| the_land_of_the_sworn | The Land of the Sworn | the_black_winds_due; available: the Hungry Compact's runaways | 35 | The march twice as large and half as loyal: settled states cored; fealty −. | map |

**Total:** 6 (R) + 2 (U) + 3 (C) + 3 (L) + 6 (M) + 5 (F) = **25** focuses against 45. Melkgard's play is a gauntlet, a wind and a war; the plan proposes 25 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Swear the Runaways* | the_iron_hall | runaways at the forts | 10 PP | 3.1 | 90 d | always |
| *Ask the Black Wind* | ask_the_black_wind | winter; at war with Coldor | 25 PP | 3.2 | once a winter | in hard wars |
| *Melkgard Feeds* | winter_gifts | a hard winter; a crownless clan | 25 PP | 3.3 | 180 d per clan | Naepu and Pertolor |
| *Settle the Plain* | the_plain_settled | a Faaennar state | 25 PP | the settlement mechanic | — | one at a time |

**Missions:** *Not Handed Back* (every runaway kept sworn through a peace with Coldor).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R | 6 | 100% | 0 | 0 | 0 | 0 | 1 | 1 |
| U | 2 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| C | 3 | 100% | 0 | 0 | 0 | 0 | 1 formable | 0 |
| L | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| M | 6 | 100% | Orewele, the upper Fandan | the plain | 0 | Nimm | 0 | 2 |
| F | 5 | 100% | 0 | settled states | 0 | 0 | 2 | 0 |

## 13. Layout intent

R at columns 0 to 4, U at 6, C at 8 to 9, L at 11 to 12, M at 14 to 19; F in its own band under R. About 20 columns by 6 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the iron hall's and the iron hills' buildings, the iron host's experience, beyond the march's generic steps. Kept by key (renamed): `the_iron_hall`, `man_the_march`, `winter_gifts`, `envoys_from_fandanar`, `iron_hills`, under the new tree id `melkgard`.

## 15. Achievement hooks

*Not Handed Back*: keep every runaway sworn through a peace with Coldor (hard). *The Wind Paid*: settle the Black Wind's Due by a bargain (hard). *The Gallery Opened*: take the crown down and hold the march through the oath-captains' first crisis (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Should the tree's id become `melkgard`?** **Lead decision (recommended):** yes, as answer 15 retires Isengard; every reference migrated in the same change.

## 17. Asset needs

Focus badges paused. Decision icons: Swear the Runaways, Ask the Black Wind, Melkgard Feeds, Settle the Plain. Balance of power (the oath-captains' crisis): the Old Companies' and the Runaways' Companies' icons. Event pictures: The Sworn Gauntlet; The Thaw's Terms; The Black Gallery; The Black Wind's Due.

## 18. Promotion

On the lead's approval the plan becomes Melkgard's section of `docs/specs/05_focus_trees/regional/cold_lands.md` (replacing Isengard's) and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

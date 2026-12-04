# Selen: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Selen) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named` (before that he is "the stranger" or "the heir"); none names Afrit before `zin_afrit_revealed`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287, as in Aenor's plan; K138 and K143 (Einar unites by trust, by the sword and at one great moot at the Oath-Oak in Selen); K161; the path spec's S2 (Selen is the Host of Einar on the historical path); the Oak Oath as built (`docs/aenor_fall.md` T5); the Fifth Age beats F01 (the Peace of Orsevel at Orsevel), F13 (the Repeal of the Writ) and F20 (the Rebinding of 1799).

**Base material:** the realm file (Selen, Vothrim, Novheim and Steldar, the Bloody Forest); the conflicts `middle_quiet_law`; the current tree `common/national_focus/zin_regional_selen.txt`; Aenor's approved plan and the Worshipdom's (the Houses' footholds, *Hear Confession*, the Lamp); the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_selen`: 47 focuses in seven routes (the rangers 13%, Harion's country 25%, fields and forges 0%, the frontier watch 33%, rumours of an heir 57%, mourning 20%, under arms 17%): about 23% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** It is a generic dominion tree. The Weald's Quiet Law, the Oath-Oak, the Hidden Hearth and Selen's dependants appear nowhere, and its heir branch predates the Oak Oath. Its "Harion's country" and "Luisa's company" names come from no canon and are cut. The 1750 crowning it reacts to (*Mourning in Selen*) left the canon under K143; the rework reacts to the Kingdom of Light's proclamation.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Selen is the Weald of the rangers: 33 states, seat Orsevel under the Oath-Oak, about 2 million, free and in the Oath. Its First Warden, Daeric Ennevar, is chosen for life by the moots of the three bands: the Elder Band of Orsevel, the Ash Band of the Selenar and the Grey Band of the coast hills. It never knelt to Aen. It keeps the Twelve, and quietly keeps the magic Aenor burned.

- Parim wants its timber and its rangers for the Golden Cause.
- The Houses of the First Light are in its villages, and their confessors listen.
- Vothrim's slate slope, Steldar's heights and Novheim's seal coast are its old dependants, and none of them keeps the Quiet Law.
- History: it shelters what Aenor hunts; it hears the heir's claim; Einar's moot meets under the Oath-Oak; the Weald's rangers are the core of the host that returns (CP 19). In the Fifth Age the Peace of Orsevel is sworn at Orsevel.

**The first real choice** comes when the Kingdom of Light is proclaimed: refuse its foresters in the Weald (the Hidden Hearth and the Host of the Heir open) or let them in under the Moot's watch (the Quiet Law and the Warden-Realm open first). Every route stays reachable later, at a higher price.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Selen never knelt to Aen; Edran was crowned under the Oath-Oak; the Weald sheltered men against the Order and the magic Aenor burned | chapter canon |
| Einar unites by trust, by the sword and at one great moot at the Oath-Oak in Selen; Selen is the Host of Einar on the historical path | established (K138, K143; path S2) |
| The Peace of Orsevel and the Rebinding of 1799 at Orsevel | proposed (F01, F20) |
| The three bands, the Quiet Law's silence, Walking the Bounds, the Hidden Hearth, the Warden-Realm, every focus and number | **proposed** |

## 3. Selen's own mechanics

### 3.1 The Oath-Oak (unique, proposed)

- **A great moot** may be called once a decade (decision *Call the Great Moot*, 100 PP, 3,650-day cooldown). Every realm of men and every people of the Middle Lands at peace with Selen is asked (an event: attend or stay away).
- **The Moot's peace:** the attending realms swear a peace among themselves for ten years. A signer who declares war on another signer is named an oath-breaker: Selen gets a claim on one of its border states and every signer's opinion of it falls by 50.
- **The Moot's judgement:** at a great moot Selen may put one border quarrel between two signers to judgement. The judged quarrel's rivalry is frozen for the moot's ten years.
- The Oak Oath's moot (T5) is a great moot by this rule, so the heir's moot uses the same tree, and its signers bind themselves the same way.

### 3.2 The Hidden Hearth (unique, proposed)

- **The hearth** (`zin_selen_hearth`, 0 to 100, start 30): how many of the hunted Selen hides (hedge-wizards, healers, Varner's heirs). It rises by sheltering and smuggling.
- **What it gives:** research speed (+1% per 10), and resistance to curses and to the dead's terror (the warfare spec's magic resistance, +2% per 10).
- **Discovery:** each month the chance that a hidden one is found is (the Houses' footholds in Selen × 2 + the hearth ÷ 10)%. A find fires *The Hearth Found*: hand the hidden one over (the hearth −10, Temple Favour in Aenor +5), deny it (Aenor's opinion −20, the Houses' footholds +1), or smuggle him on (25 PP, the hearth −5, no loss).
- **Turning back the foresters** (decision, 50 PP): the Houses' footholds in Selen −1; the Worshipdom's opinion −10; veil −2 for the hub.
- **At the Repeal of the Writ** (F13) the hearth becomes Selen's open school: the hearth's value is paid out as research and as the special projects of the hedge-craft (the `zin_spells` frame).

### 3.3 Walking the Bounds (unique, proposed)

A decision on a neighbour with which Selen has a standing rivalry (40 PP; both rulers must accept by event). The two lords walk the bounds in silence. The rivalry's pressure ends for twenty years and both sides' opinion rises by 25. A lord who refuses the walk loses 10 opinion with every member of the Moot's peace.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Quiet Law (block Q) | Selen as the neutral moot of the Middle Lands | Let the foresters in under watch, or refuse them (shared with R3) | The Oath-Oak's great moots; the judgements; oath-breakers named |
| R2 The Warden-Realm (block W) | The Weald's dependants and empty edges | The Moot's judgement on Steldar and Novheim, or the old service called in | Steldar and Novheim as vassals, the empty edges settled, the Warden-Realm formed |
| R3 The Hidden Hearth (block H) | Shelter what Aenor and the Houses hunt | Refuse the foresters | The hearth, the smuggling roads, the school at the Repeal |
| R4 The Host of the Heir (block E) | The stranger in the Weald and the moot for him | Shelter him or hand him over | The Oak Oath's keeper; the host of CP 19; a voice in the new crown |
| R5 The Weald Under Arms (block D) | The Golden Cause, the beasts and the dead | — | Companies for the Cause; the coast watch; the Weald's defence |
| R6 The Keeper of the Peace (block F, Fifth Age) | The Settlement sworn at Orsevel | The Seat of the Withybound or the Warden-Realm | The League's peace kept to 1800 |

## 5. Every way Selen grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Vassals by the Moot's judgement | Steldar (the upland heights) and Novheim (the seal coast) | *The Moot Judges the Coast* |
| Settlement | the Weald's empty edges (wild states beside Selen, the world-activity settlement mechanic) | *Settle the Empty Edges* |
| Protection under the Moot's peace | Vothrim, Doravel and the small realms that attend a great moot (guarantees) | *Under the Moot's Peace* |
| Claims on oath-breakers | a border state of any signer who breaks the Moot's peace | *Oath-Breakers Named* |
| An alliance by charter | Vothrim's slate (the Slate Charter question when Parim's roofs fall) | *Slate for the Weald* |
| Formables | the Warden-Realm (Selen with Steldar, Novheim and the settled edges as one Quiet Law); the Seat of the Withybound (Fifth Age) | blocks W, F |

## 6. Conflicts short of war

`middle_quiet_law` (the Moot's judgements that do not bind Steldar and Novheim); the Houses' hunters in the Weald (the faith crisis, shelter, smuggling, the foresters turned back); standoffs with Aenor's foresters over timber; the Golden Cause's levy refused or sent.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Oak Oath (`aenor_fall.md` T5) | Selen is the keeper of the Oath-Oak: the moot at Hifeco opens sixty days after the Return; *The Moot for the Heir* makes it a great moot by 3.1 |
| The Hidden Council and the Lamp | the Houses' footholds feed the Hearth's discovery; *Hear Confession* in Selen raises it; Selen is a realm that never kneels to the Lamp on the historical path |
| Einar's journey | the stranger's shelter in the Weald; *Proof in the Rolls*; the host of CP 19 |
| The Bloody Forest's Nights | the Weald's rim villages and the watch |
| World activity | the settlement mechanic; the rivalries above; F01, F13, F20 |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the bands' fealty: +5 for each great moot, −10 when the First Warden raises his voice by an Iron act); `zin_pp_men_settle_open` (*Settle the Empty Edges*); `zin_pp_men_homage_open` (Steldar and Novheim's homage). **Request to the peoples' lane:** Selen's Great Court is the three bands' moot, which chooses the First Warden for life, not a court of lords. |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_einar_sworn` | `oath_to_the_heir` | the journey and the achievements |
| `zin_selen_genealogies` | `proof_in_the_rolls` | the contract additions |
| `zin_selen_heard_of_heir` | `rumours_of_an_heir` | the achievements and the contract additions |
| `zin_selen_voice_of_dominions` | `the_three_bands` | an achievement (redesigned with the achievements, answer 287) |

## 8. The Fifth Age (proposed; a branch of this tree behind `allow_branch` on `zin_pp_fifth_age`)

- **The Peace of Orsevel** (F01, 1760 to 1761): sworn at Orsevel. Selen hosts it and becomes its keeper, with a seat at every crown's coronation.
- **The Repeal of the Writ** (F13): Selen is the first realm to teach magic openly, if the hearth survived.
- **The Restored Brotherhood:** the soldiers who saw CP 21 become a quiet brotherhood in Selen after Einar's Edict against the worship of the living.
- **The Seat of the Withybound** (formable): Selen as the neutral seat of the League's oaths, like a holy city.
- **The Rebinding of 1799** (F20, CP 46): the League renewed or not.
- **Instead:** without Einar's Aenor the Settlement is signed without the West or the North signs alone, and Selen keeps a lesser moot; the Warden-Realm takes its dependants.

## 9. AI

- **Historical:** the Moot and the bands first; the Hidden Hearth kept (refuse the foresters); the stranger sheltered; the warning heeded (CP 10); the moot for the heir after the Return; the host raised (CP 19); the Settlement hosted; the Seat of the Withybound.
- **Never under HISTORICAL:** hand the stranger over; let the foresters in; the old service called in by force.
- **Factors:** the Houses' footholds in Selen (turn back the foresters at 3 or more); Einar's Regard; the hearth's discovery risk.
- **Scenarios:** S1 historical start; S2 the Kingdom proclaimed (the foresters refused); S3 the stranger in the Weald; S4 the Return (the moot); S5 Fifth Age, the Settlement; S6 free play, the Warden-Realm.

## 10. The tree, focus by focus

### Q. The Quiet Law

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_wardens_moot | The Oath-Oak (renamed) | — | 35 | Unlocks *Call the Great Moot* (3.1). | unlock |
| the_three_bands | The Three Bands (new) | the_wardens_moot | 35 | Event chain (2 events): the Elder, Ash and Grey Bands' moots; an advisor from the band heard first. | event, identity |
| walking_the_bounds | Walking the Bounds (new) | the_three_bands | 35 | Unlocks *Walk the Bounds* (3.3). | unlock |
| the_foresters_come | The Foresters Come (new) | the_wardens_moot; available: `zin_kingdom_of_light` | 14 | Opens the first choice. | event |
| under_the_moots_watch | Under the Moot's Watch (new) | the_foresters_come; excl refuse_the_foresters | 35 | The foresters admitted under watch: the Kingdom's opinion +20; Selen safe from the Lamp's wars; the Hearth's discovery ×2. | diplomacy |
| refuse_the_foresters | Refuse the Foresters (new) | the_foresters_come; excl under_the_moots_watch | 35 | Historical. *Turn Back the Foresters* at half cost; the Kingdom's opinion −30. | diplomacy, unlock |
| under_the_moots_peace | Under the Moot's Peace (new) | walking_the_bounds | 70 | Guarantees offered to every realm that attended the last great moot. | diplomacy |
| oath_breakers_named | Oath-Breakers Named (new) | under_the_moots_peace | 35 | The Moot's claim on an oath-breaker's border state (3.1) doubled: two states. | map |

### W. The Warden-Realm

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| rangers_of_selen | Rangers of Selen | — | 35 | Unlocks *Ranger Patrols* (a rim or Weald state's resistance and the Nights' chance −50% for 180 days). | unlock |
| the_moot_judges_the_coast | The Moot Judges the Coast (new) | rangers_of_selen \| the_three_bands; excl the_old_service | 70 | Steldar and Novheim put to the Moot: they accept seats and become vassals (event each), or refuse and stand outside the law. | map |
| the_old_service | The Old Service Called In (new) | rangers_of_selen; excl the_moot_judges_the_coast | 35 | Claims on Steldar and Novheim (their old service); the Quiet Law's stability −5%. | map |
| settle_the_empty_edges | Settle the Empty Edges (new; replaces fields and forges) | rangers_of_selen | 35 | Unlocks *Charter a Weald Holding* on wild states beside Selen (`zin_pp_men_settle_open`). | unlock, map |
| slate_for_the_weald | Slate for the Weald (new) | settle_the_empty_edges | 35 | Vothrim's Slate Charter: an alliance while Parim's roofs stand, and Selen's offer when they fall (the charter's chain). | diplomacy |
| steldars_heights | Steldar's Heights (new) | the_moot_judges_the_coast \| the_old_service | 35 | Steldar's natural fortress joined to the Weald's defence (a defence bonus on its state for Selen). | mechanic |
| the_warden_realm | The Warden-Realm (new) | steldars_heights; available: Steldar and Novheim vassals or owned, two settled holdings | 105 | Unlocks the formable *The Warden-Realm*: the dependants annexed as one Quiet Law; the bands' moot gains a fourth band. | identity, map |

### H. The Hidden Hearth

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_rangers_shelter | The Hidden Hearth (renamed) | — | 35 | Opens *The Hidden Hearth* (3.2). | mechanic |
| varners_heirs | Varner's Heirs (new) | the_rangers_shelter | 35 | Event chain: the heirs of Varner's school come to the Weald (the hearth +15) or are sent beyond the Wall. | event |
| smuggle_the_hunted | The Smugglers' Roads (new) | the_rangers_shelter | 35 | Unlocks *Smuggle the Hunted* (a hidden one carried out of an Aenor or Lamp realm: the hearth +5, that realm's footholds −1, 25 PP). | unlock |
| turn_back_the_foresters | Turn Back the Foresters (new) | smuggle_the_hunted | 35 | Unlocks *Turn Back the Foresters* (3.2). | unlock |
| the_houses_crisis | The Houses' Crisis (new) | varners_heirs | 35 | *The Hearth Found* gains a fourth answer: ask the Moot's judgement (the discovery's Aenor opinion loss halved if a great moot sits). | mechanic |
| a_school_under_the_leaves | A School Under the Leaves (new) | the_houses_crisis \| turn_back_the_foresters | 70 | The hearth's research doubled; the first hedge-craft special project unlocked (`zin_spells`). | unlock |

### E. The Host of the Heir

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| rumours_of_an_heir | Rumours of an Heir | — (allow_branch: `zin_einar_awake`) | 35 | Event: the rangers' reports of a stranger on the roads. | event |
| keep_him_hidden | Keep Him Hidden | rumours_of_an_heir; excl hand_him_over | 35 | Historical. The stranger sheltered in the Weald: Regard +10; the Houses' hunters' discovery chance in Selen +5%. | diplomacy |
| hand_him_over | Hand Him Over (new) | rumours_of_an_heir; excl keep_him_hidden | 35 | The stranger given to Parim's agents (the journey's betrayal event); Regard −30; the Worshipdom's opinion +30. | diplomacy |
| heed_the_warning | Heed the Warning | keep_him_hidden; available: CP 10 | 35 | `zin_einar_heeded`: the Golden Cause's levy sent; the West and the North told. | diplomacy |
| proof_in_the_rolls | Proof in the Rolls | heed_the_warning | 35 | The rangers' old rolls of Edran's crowning: the stranger's proof of blood easier (`zin_afrit_scholars_bought` cancelled for Selen). | mechanic |
| oath_to_the_heir | The Moot for the Heir (renamed) | proof_in_the_rolls; available: `zin_einar_returned` | 35 | The Oak Oath's moot at Hifeco is a great moot (3.1): its signers swear the Moot's peace too; Selen swears first. | diplomacy |
| the_host_of_the_weald | The Host of the Weald (renamed from free banners) | oath_to_the_heir; available: CP 19 | 35 | The rangers raised as the host's core: military access for the Host; six ranger divisions. | diplomacy, mechanic |
| a_treaty_not_a_crown | A Voice, Not a Crown (renamed) | the_host_of_the_weald; available: `zin_einar_crowned` | 35 | Selen refuses a crown and takes a seat: the coronation's charter seats it (*A Charter of Equals*), with the Weald's freedom written in. | identity, diplomacy |

### D. The Weald Under Arms

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| companies_for_the_league | Companies for the Cause | — | 35 | The Golden Cause's levy answered with ranger companies (Cause strength +3; Aenor's opinion +15), or withheld (the same focus's second option: the timber kept). | diplomacy |
| the_coast_watch | The Coast Watch | companies_for_the_league | 35 | Beacons on the Grey Band's coast: the dead's landings (CP 16) cannot surprise Selen's coast states. | mechanic |
| selen_under_arms | Selen Under Arms | the_coast_watch; available: at war | 35 | The bands' levies (manpower by fealty) and the Weald's defence spirit. | mechanic |

### F. The Keeper of the Peace (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_settlement_at_orsevel | The Settlement at Orsevel | — | 35 | Selen hosts the Peace of Orsevel (F01): its signers swear the Moot's peace. | diplomacy |
| keeper_of_the_settlement | Keeper of the Settlement | the_settlement_at_orsevel | 35 | A seat at every crown's coronation: Selen may name an oath-breaker of the Settlement, as of the Moot's peace. | diplomacy, identity |
| the_open_school | The Open School | keeper_of_the_settlement; available: the Repeal of the Writ | 35 | The hearth paid out (3.2): research and the hedge-craft's special projects. | unlock |
| the_quiet_brotherhood | The Quiet Brotherhood | keeper_of_the_settlement | 35 | The Restored driven from the temples find shelter: an order of the Weald (a special advisor) and the Edict's quarrel with Parim. | identity |
| the_seat_of_the_withybound | The Seat of the Withybound | the_open_school \| the_quiet_brotherhood; excl the_warden_realm | 105 | Unlocks the formable *The Seat of the Withybound* (the League's neutral seat; no realm may declare war on it). | identity, unlock |
| the_rebinding_of_1799 | The Rebinding of 1799 | the_seat_of_the_withybound \| keeper_of_the_settlement; available: 1799.12.1 | 35 | The League renewed (F20, CP 46) or let lapse. | diplomacy |

**Total:** 8 (Q) + 7 (W) + 6 (H) + 8 (E) + 3 (D) + 6 (F) = **38** focuses against 47. Selen's play is diplomatic and hidden, not military, so the tree is lean: three mechanics carry the weight, and each focus opens or sharpens one of them.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Call the Great Moot* | the_wardens_moot | at peace | 100 PP | 3.1 | 3,650 d | historical: 1752, then the heir's moot |
| *Walk the Bounds* | walking_the_bounds | a rivalry with a neighbour | 40 PP | 3.3 | 365 d | when a rivalry's pressure is high |
| *Turn Back the Foresters* | turn_back_the_foresters | footholds in Selen ≥ 1 | 50 PP | 3.2 | 180 d | at 3 footholds |
| *Smuggle the Hunted* | smuggle_the_hunted | a hidden one found in an Aenor or Lamp realm | 25 PP | 3.2 | 90 d | historical |
| *Ranger Patrols* | rangers_of_selen | a rim or Weald state | 25 PP | resistance; the Nights' chance −50% for 180 d | 180 d per state | on the rim |
| *Charter a Weald Holding* | settle_the_empty_edges | a wild state beside Selen | 50 PP | the settlement mechanic | — | one at a time |

**Missions:** *The Hearth Unseen* (no find for two years: the hearth +10); *The Moot's Ten Years* (no signer breaks the peace: every signer's opinion of Selen +15).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| Q The Quiet Law | 8 | 100% | oath-breakers | 0 | 0 | 0 | 1 | 2 |
| W The Warden-Realm | 7 | 100% | Steldar, Novheim (old service) | settled holdings | 0 | Steldar, Novheim | 1 formable | 2 |
| H The Hidden Hearth | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 2 + 1 project |
| E The Host of the Heir | 8 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| D Under Arms | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F Fifth Age | 6 | 100% | 0 | 0 | 0 | 0 | 2 (keeper; Seat of the Withybound) | 0 |

## 13. Layout intent

Q at columns 0 to 6, W at 8 to 13, H at 15 to 19, E at 21 to 25, D at 27 to 28, all from row 0; F in its own band under Q and W (rows 7 to 10). About 29 columns by 11 rows; the K189 method; the builder renders and inspects until the verdict is pass.

## 14. Cut, merged and kept

Cut: the rangers' lodges and woodcraft spirits, Harion's country, fields and forges (buildings), the frontier hub, mourning in Selen (the retired crowning), the ravine road and old service passages (no canon). Merged: the frontier watch into the coast watch. Kept by key: `rangers_of_selen`, `the_wardens_moot`, `rumours_of_an_heir`, `the_rangers_shelter`, `heed_the_warning`, `proof_in_the_rolls`, `keep_him_hidden`, `oath_to_the_heir`, `companies_for_the_league`, `the_coast_watch`, `selen_under_arms`, `a_treaty_not_a_crown`.

## 15. Achievement hooks

*Under the Oath-Oak*: host the Settlement and have five crowns sign it (hard). *No King Raised His Voice*: end three rivalries by Walking the Bounds (hard). *The Hearth Unseen*: shelter the hunted to the Repeal without one being found (very hard). *One Quiet Law*: form the Warden-Realm without a war (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took the recommendation as a lead decision, which goes to the owner for his review; it stays proposed until he answers.

1. **Should the Moot's peace give Selen a claim on an oath-breaker?** **Lead decision (recommended):** yes, one border state, so the Moot has teeth without Selen marching; the claim is never pressed by the AI under HISTORICAL.

## 17. Asset needs

Focus badges paused (answer 287). Decision icons: the Great Moot, Walk the Bounds, Turn Back the Foresters, Smuggle the Hunted, Ranger Patrols, Charter a Weald Holding. Event pictures: The Three Bands; The Foresters Come; The Hearth Found; The Moot Judges the Coast; The Settlement at Orsevel.

## 18. Promotion

On the lead's approval (answer 286) the plan becomes the spec of Selen's tree (`docs/specs/05_focus_trees/regional/selen.md`), its mechanics go to a short mechanic spec for Selen, and its Fifth Age branch stays proposed until the owner approves the batch (answer 275). **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

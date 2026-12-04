# Horidor: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Horidor) and the realm file `docs/world/realms/cold_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 189 (the Runaways' war through Pertolor's vale); K68 (the Sunfields' road-wardens' cairns and guide-poles over the Neridor Gap); the approved Coldor plan (the Kept Fire, the Accord, the Sun Crown of Heulufaenn) and Gunwyn plan (*Kin in the Ice*, the Neck Road, the Walkers' Welcome); CP 02 (the stranger walks south along the cairns); the Fifth Age beats F01 and F15.

**Base material:** the realm file (Horidor, Belor, Coldor, Pertolor; Brenn-Dorth and Worlond in the West Lands file); the conflict `cold_lands_runaways`; the current tree `common/national_focus/zin_regional_horidor.txt`; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_horidor`: 32 focuses in six routes (the highland moot 40%, the Accord question 11%, the herds 20%, the clan levies 0%, the independent valleys 0%, when the south burns 50%): about 19% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** It plays a highland realm of herds and levies; the cairns, the walkers' welcome, the guide-poles and the Sun Crown's blessing, which are Horidor's whole lore, are absent.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Horidor is the ice clans of the Neridor Gap: seat Ollondo below the Gap, 10 states, about 260,000, free, in the Kept Fire with Coldor and at war on Coldor's side. Cairn-Chief Kerald of the Ollonding hearth-line keeps the walkers' cairns. The Sunfields' road-wardens raised them for the walkers going south and were told to keep them until the walkers came home; nobody came, and the cairns are kept still.

- The Gunwyn clans of the West are greeted as the walkers, and any southern traveller as "a walker home".
- Belor took its western moor.
- History: it fights the Runaways' war beside the crown and through Pertolor's vale; the stranger walks south along its cairns; in the Fifth Age Horidor's blessing is the one the Sun Crown cannot do without.

**The first real choice:** in the Runaways' war, give the crown its host and its tolls, or keep the Gap's cairns neutral and let the crown fight alone.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The road-wardens' cairns and guide-poles; the walkers never came home | owner (K68) |
| The Kept Fire with Coldor of 4A 850 | chapter canon |
| The stranger's road south along the cairns | owner (Einar; CP 02) |
| The Walkers' Welcome as a mechanic, the Guide-Poles, the Blessing, every focus and number | **proposed** |

## 3. Horidor's own mechanics

### 3.1 The Walkers' Welcome (unique, proposed)

Refugees from the south (a refugee wave over the Neck Road) are taken in at no unrest: manpower, and goodwill with Gunwyn's clans (opinion +5 for each wave). In the great war's years the southern refugees become a flood (a wave each season).

### 3.2 The Guide-Poles (unique, proposed)

While Horidor keeps the cairns (a state flag on the Neck Road's states, re-kept each spring by *Keep the Cairns*), the road's supply and speed are high for every traveller Horidor allows; a cairn left unkept closes that stretch to armies in winter.

### 3.3 The Blessing (unique, proposed)

The Sun Crown (Coldor's Fifth Age) cannot be raised without the cairn-chief's blessing. *Name the Price* (the Fifth Age): the crown swears the road belongs to the walkers, not to the crown (the Walkers' Road's law), or the blessing is withheld.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Kept Fire (block K) | Coldor's sworn partner | The crown's host, or the cairns neutral | A league of equals; or the cairns apart |
| R2 The Walkers' Road (block W) | The Neck Road as Horidor's own | — | The road a trade right; the Walkers' Road realm |
| R3 Neridor Free (block N) | The Gap's clans | — | Neridor released; a road realm |
| R4 The Blessing's Price (block F, Fifth Age) | The Sun Crown's key | Give the blessing on the road's terms, or withhold | The road the walkers' |

## 5. Every way Horidor grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A treaty of crossings | the Neck Road's crossings with Gunwyn's clans and Brenn-Dorth (access and the road's tolls shared) | *The Walkers' Treaty* |
| A claim | Belor's western moor | *The Western Moor* |
| A moot | the Long Ice crossers brought under one cairn-moot (subjects by moot) | *The Crossers' Cairn* |
| A moot of cairns | the interior's clans invited into a Moot of Cairns (a faction) | *A Moot of Cairns* |
| Formables | Neridor (released); the Walkers' Road | blocks N, W |

## 6. Conflicts short of war

`cold_lands_runaways` on Coldor's side; the road closed or opened; a quarrel with Belor over the moor; refugees at the Gap.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Coldor's plan | the Kept Fire; the Accord; the Sun Crown's blessing |
| Gunwyn's plan | *Kin in the Ice* and the Walkers' Welcome at Horidor; the Neck Road |
| Einar's journey | CP 02's road along the cairns (*A Walker Home* events) |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the cairn moot); `zin_pp_men_homage_open` (the crossers). |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_cold_winter_stores` | `highland_moot` | Coldor's winter-gift decisions |
| `zin_lost_cause_member` | `the_crowns_host`, once `zin_war_of_last_crowns` is set | the Golden Cause's readers: the Kept Fire's host rides with the Cause's companies in the great war |

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The focus sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Peace of Orsevel** (F01) offers the cairn-chief a seat.
- **The Northern Crowns** (F15) press the Gap.
- **The Sun Crown** (1780s): the blessing on the road's terms, or withheld.

## 9. AI

- **Historical:** the Kept Fire; the crown's host in the Runaways' war; the cairns kept; the refugees welcomed; the blessing given on the road's terms.
- **Never under HISTORICAL:** Neridor released; the blessing withheld.
- **Factors:** the Kept Fire's standing; refugee waves; Gunwyn's opinion.
- **Scenarios:** S1 the first day; S2 the stranger's road (CP 02); S3 the great war's refugees; S4 Fifth Age, the Sun Crown.

## 10. The tree, focus by focus

### K. The Kept Fire

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| highland_moot | The Cairn Moot (renamed) | — | 35 | The moot at Ollondo: the Kept Fire's standing shown; a clan's grievance answered (an event). | event |
| the_crowns_host | The Crown's Host | highland_moot; excl the_cairns_neutral | 35 | Historical. The host for Coldor in the Runaways' war: the Kept Fire +; the Gap's tolls to the crown for the war. | diplomacy |
| the_cairns_neutral | The Cairns Neutral | highland_moot; excl the_crowns_host | 35 | The Gap kept out: the Kept Fire −; no army crosses the cairns without leave. | identity |
| the_accord_question | A League of Equals (renamed) | the_crowns_host \| the_cairns_neutral | 70 | The Kept Fire made a league of equals with Coldor (a defensive pact; Horidor's vote in the Accord equal to the crown's). | diplomacy |

### W. The Walkers' Road

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_walkers_welcome | The Walkers' Welcome | — | 35 | Opens *The Walkers' Welcome* (3.1). | mechanic |
| the_guide_poles | The Guide-Poles | the_walkers_welcome | 35 | Opens *The Guide-Poles* (3.2): *Keep the Cairns*. | mechanic, unlock |
| a_walker_home | A Walker Home | the_walkers_welcome; allow_branch: `zin_einar_awake` | 35 | The stranger greeted as a walker home on the cairn road: Regard +10; the Gunwyn clans' welcome. | event |
| the_walkers_treaty | The Walkers' Treaty | the_guide_poles | 35 | The Neck Road's crossings with Gunwyn's clans and Brenn-Dorth (access; the tolls shared). | diplomacy |
| the_walkers_road | The Walkers' Road | the_walkers_treaty; available: the road kept open three winters | 70 | Unlocks the identity *The Walkers' Road* (a realm whose law is the road open: no army may close it). | identity |

### N. Neridor Free

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_independent_valleys | The Gap's Clans (renamed) | highland_moot | 35 | The Gap's clans' own moot heard: their lean to Horidor shown. | event |
| neridor_released | Neridor Released | the_independent_valleys | 35 | Neridor released as the Gap's realm (a friend and the road's middle). | map |
| the_western_moor | The Western Moor | highland_moot | 35 | A claim on Belor's western moor; the quarrel brought to the Accord. | map |
| the_crossers_cairn | The Crossers' Cairn | the_walkers_welcome | 35 | The Long Ice crossers brought under one cairn-moot (their realms' homage). | map |
| a_moot_of_cairns | A Moot of Cairns | the_crossers_cairn | 70 | The interior's clans invited (a faction of the cairn clans). | diplomacy |

### F. The Blessing's Price (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_seat_at_the_settlement | A Seat at the Settlement | — | 35 | The cairn-chief's seat at the Peace of Orsevel (F01): a signer's guarantee. | diplomacy |
| the_blessing | The Blessing | a_seat_at_the_settlement; available: the Sun Crown raised | 14 | Opens *Name the Price* (3.3). | event |
| the_road_is_the_walkers | The Road Is the Walkers' | the_blessing; excl the_blessing_withheld | 35 | Historical. The blessing given on the road's terms: the Sun Crown's oath that the road belongs to the walkers (*The Walkers' Road* at once). | identity |
| the_blessing_withheld | The Blessing Withheld | the_blessing; excl the_road_is_the_walkers | 35 | The Sun Crown cannot be raised in Horidor's land; the crown's opinion −40. | identity |

**Total:** 4 (K) + 5 (W) + 5 (N) + 4 (F) = **18** focuses against 32. Horidor's play is a road and a blessing; the plan proposes 18 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Keep the Cairns* | the_guide_poles | spring | 25 PP | 3.2 | 365 d | always |
| *Name the Price* | the_blessing | the Sun Crown raised | none | 3.3 | once | the road's terms |

**Missions:** *The Road Kept* (the Neck Road open through three winters of the Runaways' war).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| K | 4 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| W | 5 | 100% | 0 | 0 | 0 | 0 | 1 | 1 + 1 mission |
| N | 5 | 100% | the western moor | 0 | 0 | the crossers | 0 | 0 |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 2 | 1 |

## 13. Layout intent

K at columns 0 to 3, W at 5 to 9, N at 11 to 15; F in its own band under K. About 16 columns by 6 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the herds, the clan levies (buildings and experience), when the south burns' generic steps. Kept by key: `highland_moot`, `the_accord_question`, `the_independent_valleys`.

## 15. Achievement hooks

*A Walker Home*: take in a refugee flood of the great war without a rising (hard). *The Road Kept*: hold the Neck Road open through three winters of the Runaways' war (hard). *The Blessing Given*: give the Sun Crown's blessing on the road's terms (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Keep the Cairns, Name the Price. Event pictures: The Cairns at the Gap; A Walker Home; The Blessing.

## 18. Promotion

On the lead's approval the plan becomes Horidor's section of `docs/specs/05_focus_trees/regional/cold_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

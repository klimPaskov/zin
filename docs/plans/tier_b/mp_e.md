# Mp'E: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Mp'E, earned: proposed for tier B) and the realm file `docs/world/realms/cold_lands.md` §6, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 268 (Mp'E and Mp'Eadomar are realms on the owner's map); K56 (Yeldenne is a place in Pertolor's land, and the owner of the hall's state is the hall's keeper); K64 (the vale's belief: the Watcher in the Hall is a sleeping king of the old north); the Canon Policy (the halls beneath have an original name not yet given, so no text names them); the Glo spec `docs/specs/04_mechanics/yeldenne_and_glo.md`, which owns the hall, its wards, Glo and every `zin_glo` event; the world-activity rule that Mp'E owns CP 09 and is never in a declared regional war before it fires. K54: the Warden is a man, and the Warden is a title without a personal name.

**Base material:** the realm file (Mp'E, Mp'Eadomar, Pertolor, Coldor); the conflict `cold_lands_empty_hall`; the Glo module `tools/content/modules/mech_yeldenne.mjs` and its data `tools/content/data/mech_journey_glo.json`; Pertolor's tier B plan (`pertolor.md`), whose K56 G block keeps the landing and the hall's global flags.

**Roster gap (for the lead).** Mp'E and Mp'Eadomar have no row in `docs/world/roster/roster_v2.json` and no tag: the realm file gives them one state each, Mp'E the castle's state cut from Coldor's heights and Mp'Eadomar the vale's one pass. The tree cannot be built until the roster lane adds both rows and the map gives each its state. Until then the castle's state keeps its current owner, and the hall's events go to that owner (K56). The plan is written so that nothing in it changes when the rows arrive: the Glo module already sends every hall event to the owner of the hall's state.

**MCP baseline:** a new tree. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken on the new tree once its realm exists.

---

## 1. What the tree is for

**Mp'E on 1 Thaw 4A 1748** is a small household of about 400 men of the Winter Crown who serve the hall at Castle Yeldenne: herders, tithe-folk and guards of the frozen heights. Their families have served the hall for longer than Coldor has had a crown. They are free and under no crown, and they never enter the hall. The Warden of Mp'E leads them. They believe what the vale believes, that the Watcher in the Hall is a sleeping king of the old north, and a warden walks the Silent Road only as far as the second bend.

- History: until 4A 1753 the wardens keep the hall, and its wards hurt any intruder and expel him after twenty-eight days. In 4A 1753 come the ambush below the vale, Einar alone in the snow, Horos's death and Glo given (CP 09). After it the hall stands empty, and the Warden decides who may stand at its door.

**The first real choice:** after CP 09, whether the Empty Hall is open to a worthy seeker or sealed to all.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Mp'E and Mp'Eadomar as realms | owner (answer 268) |
| Horos guards Glo at Castle Yeldenne; who built the castle stays open | owner (vault; Roots of the Cold Lands) |
| The vale's belief in a sleeping king | owner (K64 belief) |
| The ambush, Horos's death, Glo given (CP 09) | owner (Einar; path spec) |
| The wardens never enter the hall; the second bend | chapter canon (Glo spec) |
| The Wardens' Watch, the Warden's Door, the Second Bend missions, the One Pass as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Wardens' Watch (proposed; the Glo spec owns the hall)

The wardens keep watch on the hall's approaches. Every realm whose army or envoy comes within the vale is logged as a seeker: turned back without a blow (the wardens' word +1 for every realm that leaves in peace), or met at the door. A realm that leaves the hall in peace through the whole of the hall's time (Coldor's *Leave the Hall in Peace*, or no army sent) holds the wardens' word. In the Empty Hall that word counts at the door (3.2). The wards themselves stay the Glo spec's (`zin_yeldenne_wards`, `zin_yeldenne_add_wards`, the dynamic modifier `zin_yeldenne_hall_wards`): the tree adds wards only through `zin_yeldenne_add_wards`.

### 3.2 The Warden's Door (after CP 09, proposed)

After Horos's death the Warden holds the door of the Empty Hall. Each petition (a decision from any realm that holds the wardens' word, or an event when an army comes) is answered:
- open: the seeker stands at the door and the Glo spec's after-the-hall chain runs for him;
- refused: the seeker's opinion −20, and `cold_lands_empty_hall` grows;
- sealed: once sealed by the wardens' choice (*The Door Shut*), every petition is refused and the seal is the Glo spec's (`zin_yeldenne_seal_warded`).

### 3.3 The Second Bend (after CP 09, proposed)

Missions to walk the Silent Road past its second bend, each 120 days: a risk (a warden lost, the wards −5) and a discovery (research, a relic of the old north, a line of the old songs) that never names what lies below. Three walks open *To the Second Bend* and the Fifth Age's question of the halls beneath, which stays open as the Canon Policy requires.

### 3.4 The One Pass (with Mp'Eadomar, proposed)

No army enters the vale except through Mp'Eadomar's state. Mp'Eadomar's pass-wardens can warn the hall (the Glo spec's forewarning, `zin_yeldenne_forewarned`) or the vale. While Mp'E and Mp'Eadomar keep a pact (*The Three Questions*), every party that passes is asked its errand, and a disguised party may be exposed (an event, 25%). The pact is a branch of this tree; Mp'Eadomar keeps the shared Cold Lands tree.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Hall Left in Peace (block W) | The wards and the watch | — | The wardens' word; seekers turned back |
| R2 The One Pass (block P) | Mp'Eadomar's pass | — | The warning; the Three Questions |
| R3 The Warden's Door (block D, after CP 09) | The Empty Hall | Open to the worthy, or sealed | The door; the Wardens of the Empty Hall |
| R4 The Second Bend (block B, after CP 09) | The Silent Road | — | The walks; what the road gives |
| R5 The Empty Hall (block F, Fifth Age) | Every crown wants the hall | — | The hall's keepers; the halls beneath left unnamed |

## 5. Every way the wardens grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| Branch | Mp'Eadomar as the pass-wardens' branch (a pact, then a union by the pass-reeve's consent) | *The Pass-Hall Joined* |
| By treaty | Pertolor's vale by treaty of the ram's due (access, the vale's herds; never annexed) | *The Ram's Due* |
| The heights | the heights' herds and tithes (a state modifier; no land) | *Tithes of the Heights* |
| Seekers' gifts | gifts that carry no right (political power, equipment; no claim) | the Warden's Door |
| Formable | the Wardens of the Empty Hall (after CP 09) | *The Wardens of the Empty Hall* |

## 6. Conflicts short of war

`cold_lands_empty_hall` (petitions refused, seekers turned back, a crown's guard outside the hall). Mp'E is never in a declared regional war before CP 09.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Glo spec (`yeldenne_and_glo.md`) | `zin_yeldenne_add_wards` (block W); `zin_yeldenne_forewarned` (*Warn the Hall*); `zin_yeldenne_seal_warded` (*The Door Shut*); `zin_yeldenne_awaits_heir` (*Keep the Door for the Heir*); every hall event stays the spec's and goes to the owner of the hall's state |
| Pertolor's K56 G block (`pertolor.md`) | unchanged: its focuses set the same global flags for the landing and the hall, so either realm may set them and both count once |
| Coldor's hall decisions (`cold_lands.md` §6) | *Leave the Hall in Peace* gives Coldor the wardens' word; *Stand Guard Outside the Hall* is a seeker at the door |
| The peoples' spec (`men.md`) | `zin_pp_men_add_fealty` (the households' oath to the hall) |

### Build requirement: one Warden (the lead, 28 November 2026)

Mp'E (`MPE`) is ruled from the start by the Warden of Mp'E, the overlay's ruler `MPE_zin_ruler`, a title without a personal name (roster v2 courts, 87f4bb714).
The Glo module's `zin_yeldenne_install_warden` (run when Horos dies) must treat that ruler as the Warden whenever `MPE` exists: it gives `MPE_zin_ruler` the Warden's trait `zin_yeldenne_warden_trait` and the leader role it would have given, and it recruits no second Warden (`zin_yeldenne_warden` is not recruited).
Only when `MPE` does not exist (a game where the hall's state has another owner) does the module install `zin_yeldenne_warden` as it does today.
Whichever builder takes this tree or the Glo module (`tools/content/modules/mech_yeldenne.mjs`, `docs/specs/04_mechanics/yeldenne_and_glo.md`) makes this change, and the Glo spec's characters table says so.

### Flags other systems read

A new tree: it replaces no old tree, so no old flag is lost. It sets these flags that the Glo module reads, all global and shared with Pertolor's G block.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_yeldenne_forewarned` | `warn_the_hall` (Warn the Hall) | the hall's score (+10 at the confrontation) |
| `zin_yeldenne_awaits_heir` | `keep_the_door_for_the_heir` (Keep the Door for the Heir) | Horos's test of the heir takes 30 days, not 60 |
| `zin_yeldenne_seal_warded` | `the_door_shut` (The Door Shut) | defiling the seal takes 545 days, not 365 |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Empty Hall:** every crown wants to know what the hall holds; the wardens keep a castle whose halls beneath have an original name not yet given. No focus, event or tooltip names them.
- **The Warden's Choice:** the wardens may become keepers for a crown (a protectorate that keeps the door its own) or stay under none.

## 9. AI

- **Historical:** the watch kept; the pass warned; after CP 09 the door kept for a worthy seeker (the heir first), then sealed to every crown that sends an army; two walks to the second bend; in the Fifth Age under no crown.
- **Factors:** the wards; the seekers' armies; the wardens' word.
- **Scenarios:** S1 historical start (no declared war before CP 09); S2 an army in the vale before CP 09; S3 after CP 09, a petition with and without the wardens' word; S4 three Second Bend walks; S5 Fifth Age, a crown's offer of protection.

## 10. The tree, focus by focus

### W. The Hall Left in Peace

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_wardens_watch | The Wardens' Watch | — | 35 | Opens *The Wardens' Watch* (3.1); `zin_pp_men_add_fealty` (+5). | mechanic |
| the_old_wards_tended | The Old Wards Tended | the_wardens_watch | 35 | `zin_yeldenne_add_wards` (+10). | mechanic |
| turn_the_seekers_back | Turn the Seekers Back | the_wardens_watch | 35 | Seekers turned back without a blow give the wardens' word; a turned-back army leaves the vale with no attrition taken. | diplomacy |
| tithes_of_the_heights | Tithes of the Heights | the_wardens_watch | 35 | The heights' herds and tithes: a state modifier on the castle's state (supply, manpower). | economy |

### P. The One Pass

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_one_pass | The One Pass | the_wardens_watch | 35 | A pact with Mp'Eadomar: *The Three Questions* (3.4). | diplomacy |
| warn_the_hall | Warn the Hall | the_one_pass | 35 | Global flag `zin_yeldenne_forewarned`. | mechanic |
| the_rams_due | The Ram's Due | the_one_pass | 35 | Pertolor's vale by treaty of the ram's due (access and herds; Pertolor's opinion +15). | diplomacy |
| the_pass_hall_joined | The Pass-Hall Joined | the_rams_due; after CP 09 | 70 | Mp'Eadomar joins by the pass-reeve's consent (union if its opinion is 50 or more). | map |

### D. The Warden's Door (after CP 09)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_empty_hall | The Empty Hall | the_wardens_watch; available: `zin_horos_dead` | 14 | Opens the dividing choice and *The Warden's Door* (3.2). | event |
| keep_the_door_for_the_heir | Keep the Door for the Heir | the_empty_hall; excl the_door_shut | 35 | Historical. Global flag `zin_yeldenne_awaits_heir`; the door open to a worthy seeker with the wardens' word. | mechanic |
| the_door_shut | The Door Shut | the_empty_hall; excl keep_the_door_for_the_heir | 35 | Global flag `zin_yeldenne_seal_warded`; every petition refused. | mechanic |
| the_wardens_of_the_empty_hall | The Wardens of the Empty Hall | keep_the_door_for_the_heir or the_door_shut | 105 | Unlocks the formable *The Wardens of the Empty Hall* (the Warden as its leader, a keeper-realm). | identity |

### B. The Second Bend (after CP 09)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| past_the_first_bend | Past the First Bend | the_empty_hall | 35 | Opens the Second Bend missions (3.3). | mechanic, unlock |
| the_road_remembers | The Road Remembers | past_the_first_bend; three walks done | 70 | What the road gave: a relic of the old north and a research bonus. | research |

### F. The Empty Hall (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| every_crown_asks | Every Crown Asks | — | 35 | Petitions from every crown that holds the wardens' word: political power per petition answered. | diplomacy |
| keepers_for_a_crown | Keepers for a Crown | every_crown_asks; excl under_no_crown | 70 | A protectorate under a chosen crown that keeps the door its own. | diplomacy |
| under_no_crown | Under No Crown | every_crown_asks; excl keepers_for_a_crown | 70 | Historical. Every crown's guard turned back: stability +10%; the wardens' word +2 for every realm that leaves in peace. | politics |

**Total:** 4 (W) + 4 (P) + 4 (D) + 2 (B) + 3 (F) = **17** focuses. The plan proposes 17 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Answer a Petition* | the_empty_hall | a petition waiting | 10 PP | 3.2 | — | by the wardens' word |
| *Walk to the Second Bend* (mission) | past_the_first_bend | after CP 09 | 25 PP | 3.3 | 180 d | twice |

**Missions:** *The Hall Left in Peace* (turn back seekers from three crowns without a blow).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| W | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| P | 4 | 100% | 0 | Mp'Eadomar (union) | 0 | 0 | 0 | 0 |
| D | 4 | 100% | 0 | 0 | 0 | 0 | 1 formable | 1 |
| B | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| F | 3 | 100% | 0 | 0 | 0 | protectorate | 0 | 0 |

## 13. Layout intent

W at columns 0 to 3, P at 4 to 7, D at 8 to 10, B at 11 to 12; F in its own band. About 13 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Mp'E has no tree today. Pertolor's K56 G block is untouched. The hall's events, wards and outcomes stay in the Glo module.

## 15. Achievement hooks

*The Hall Left in Peace*: turn back seekers from three crowns without a blow (medium). *To the Second Bend*: after CP 09, walk the Silent Road past its second bend (hard). *The Door Shut*: seal the hall by the wardens' choice with every crown's seekers refused (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **The roster rows (for the lead).** Mp'E and Mp'Eadomar need roster v2 rows and tags, and the map needs to give each its state. **Lead decision (recommended):** the roster lane adds them from the realm file §6 (answer 268): Mp'E the castle's state, Mp'Eadomar the pass's state, both free, Mp'E under no crown. The hall's events keep following the hall's state (K56), so Pertolor's G block stays unchanged.

## 17. Asset needs

Focus badges paused. Decision icon: Answer a Petition. Event pictures: The Wardens' Watch; The Door of the Empty Hall; The Second Bend (the road and the dark beyond it; nothing beneath shown).

## 18. Promotion

On the lead's approval the plan becomes Mp'E's section of `docs/specs/05_focus_trees/regional/cold_lands.md` and a short mechanic spec beside the Glo spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

# Noleksun: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Noleksun) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; K64 and K68 (the Bridge Kingdom's ditches, the Oath of Eight Hearths); the path spec's CP 15 (Volgan's march north) and CP 19; the Fifth Age beat F01 (the Peace of Orsevel and the League of the Crowns).

**Base material:** the realm file (Noleksun, Lirena with Heron and Pikloha, Doravel); the conflict `middle_estaron_coast`; the current tree `common/national_focus/zin_regional_noleksun.txt`; the approved Volgan and Mirolon plans and Herez's tier B plan (the south's road and refugees); the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_noleksun`: 33 focuses in five routes (the eight towns 14%, the south-east march 0%, the valley markets 0%, the charter quarrel 71%, the frontier burns 20%): about 21% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**The deep past (K64).** The owner adopted the branch *The Old Ditches* on 25 October 2026 (`docs/specs/04_mechanics/deep_past.md`); this plan keeps its focus and effect as they are and hangs it from the new Ditch Line.

**Corrections to the current tree.** It is a frontier confederacy tree in which the eight towns are a single moot spirit. The Oath of Eight Hearths' vote, the old ditches as a line, Lirena's two coast states and the refugees of the south are absent; the ditches appear only as one late rebuilding focus.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Noleksun is the eight frontier towns of the Bridge Kingdom's old western march: 7 states, seat Saelori, about 0.6 million, free and in the Oath. Chief Speaker Aldec of Dalvis needs five hearths of eight to act; each town keeps a hearth in the speaker's hall.

- The old ditches of the western march are silted and half forgotten.
- Lirena's exile court took two of its coast states, and Doravel took a valley.
- Volgan is to the south, and Noleksun stands in his road north.
- History: it watches the south and joins the Oath's levies; in the war it is in Volgan's road; in the Fifth Age it takes the south's refugees, and its eight hearths become the League's council model.

**The first real choice:** the refugees of the south (Mirolon's and Herez's people after CP 15). Take them in (manpower, unrest, and in time a ninth hearth) or turn them away (their raids follow, and the hall's vote hardens).

## 2. Lore basis

| Element | Status |
| --- | --- |
| The ditches of the Bridge Kingdom's western march; the Oath of Eight Hearths | chapter canon (K64, K68) |
| Lirena took two coast states; Doravel took a valley | chapter canon |
| The vote of five in eight, the town that leaves, the Ninth Hearth, the hearth council as the League's model, every focus and number | **proposed** |

## 3. Noleksun's own mechanics

### 3.1 The Eight Hearths (unique, proposed)

- **The hall:** eight towns, each with a hearth flag and a lean (a value from −2 to +2: the frontier hearths for the march and the ditches, the coast hearths for trade and the coast states, the valley hearths for the levies' homes).
- **A vote:** every great decision of the tree (a war, a pact, the refugees, the ditches' levy) is put to the hall. It passes with five hearths. The speaker may buy one hearth's vote (25 PP) or press it (fealty −5).
- **A town that leaves:** a hearth outvoted three times in a row leaves the hall: its levies (a share of manpower) leave with it until it is won back (*Rekindle a Hearth*, 50 PP and its lean met once).
- **The speaker's term:** a speaker who loses two votes running is replaced by the hall (a new ruler).

### 3.2 The Old Ditches (unique, proposed)

- **The line:** five ditch sections along the western march, each a mission (*Dig the [section]*, 120 days, manpower and the hall's levy). A dug section gives its state a fort level and an entrenchment bonus, and enemy armies crossing it lose speed.
- **The whole line:** when all five are dug, the identity *The Ditches Kept*: the march's states may not be taken by a border war, and Volgan's March North pays attrition crossing them.

### 3.3 The Ninth Hearth (unique, proposed)

- **Taking in the south:** each refugee wave Noleksun accepts adds to the ninth hearth's count (manpower now, unrest for a year).
- **At 100** the refugees found a town and ask for a hearth: the hall votes. Carried, Noleksun's identity changes to *The Nine Hearths* (a ninth vote, and the speaker needs five of nine), and the refugees' homeland gives Noleksun a claim to carry back after the war.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Hall (block H) | The vote of five in eight | Buy the votes or press them | The hall held; the speaker's term kept |
| R2 The Old Ditches (block D) | Dig the western march's line again | — | The line, and the Ditches Kept |
| R3 The Ninth Hearth (block N) | Take in the south's refugees | In or out | The Nine Hearths; a claim for the homeland |
| R4 The Coast Towns (block C) | The two coast states from Lirena | By toll, by law, or by force | The coast back; Heron or Pikloha as friends |
| R5 The Road of the March (block S) | Volgan's road north | Hold the ditches or open them for the Oath | The march held; the return |
| R6 The Hearth Council (block F, Fifth Age) | The hall as the League's model | — | The League's council seat; the Ninth's homeland |

## 5. Every way Noleksun grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Land back by law or toll | the two coast states Lirena holds | *The Coast Towns' Dues*, *A Court of the Twelve* |
| Land back by force | the same, by border war | *The Coast Towns Taken* |
| A valley by vote | Doravel's valley, put to a joint moot | *The Valley Moot* |
| A new hearth | a settled refugee town (a wild or empty state beside Noleksun, or a march state) | 3.3 |
| A claim carried home | the refugees' homeland (in Herez or Mirolon) | *The Ninth's Homeland* (Fifth Age) |
| Identity | the Ditches Kept; the Nine Hearths | blocks D, N |

## 6. Conflicts short of war

`middle_estaron_coast` (the coast towns' dues, a standoff, a border war); a town that leaves the hall; the refugees' raids if turned away; Doravel's valley quarrel at the joint moot.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Volgan's March North | the ditches' attrition; the Road of the March |
| Herez and Mirolon | the refugees after CP 15; the Ninth's homeland |
| Lirena's crown-roll | the coast states; Lirena crossing the Rift (Estaron Restored) ends the coast quarrel |
| The Oak Oath | *Ride with the Heir* after the hall's vote |
| The League of the Crowns (F01) | the hearth council as its model |
| World activity | refugee waves; the settlement mechanic for the ninth town |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the hearths' fealty); `zin_pp_men_settle_open` (the ninth town). **Request to the peoples' lane:** Noleksun's Great Court is the hall of hearths (3.1), and its fealty is read per hearth. |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_noleksun_grievances` | `book_of_grievances` | the contract additions |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Hearth Council:** the League of the Crowns takes Noleksun's hall as its council's model (F01): Noleksun gets a standing seat and one vote in the League's council more than its size.
- **The Ninth's Homeland:** the refugees of the Ninth Hearth go home, or stay; if they go, Noleksun's claim on their homeland is pressed by treaty or dropped.
- **The Ditches Kept:** the line is the League's western march.
- **Instead:** a hall that broke in the war chooses a lord (a monarchy, an identity change) or splits (two towns released).

## 9. AI

- **Historical:** the hall and the votes bought; the coast towns' dues; the ditches dug in part; the refugees taken in after CP 15; the road held; the return with the heir; the Hearth Council.
- **Never under HISTORICAL:** the coast towns taken by force; the refugees turned away; a lord chosen.
- **Factors:** the hearths' leans; Volgan's march flags; the refugee waves; Lirena's crossing.
- **Scenarios:** S1 historical start; S2 the march (CP 15: the refugees); S3 a town leaves; S4 the line complete; S5 Fifth Age, the Hearth Council.

## 10. The tree, focus by focus

### H. The Hall

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_eight_towns | The Hall of Eight Hearths (renamed) | — | 35 | Opens *The Eight Hearths* (3.1): the hall's votes on every great decision. | mechanic |
| speakers_circuit | The Speaker's Circuit | the_eight_towns | 35 | The speaker visits the hearths: each hearth's lean shown; *Rekindle a Hearth* unlocked. | unlock |
| town_charters | The Town Charters | the_eight_towns | 35 | The towns' charters written: a hearth may not leave the hall during a war (it waits for the peace). | mechanic |
| buy_the_votes | Gifts to the Hearths (new) | speakers_circuit; excl press_the_votes | 35 | A hearth's vote bought at 15 PP, not 25. | mechanic |
| press_the_votes | One Moot, One Voice (renamed) | speakers_circuit; excl buy_the_votes | 35 | The speaker may press a vote without the fealty cost twice a year; a hearth that leaves loses its town charter. | identity |
| the_temple_question | The Temple Question | town_charters | 35 | The Houses at the hearths: the hall votes to admit them (footholds +1, trade) or shut them (the Worshipdom's opinion −15). | diplomacy |
| the_confederacy_stands | The Hearths Hold (renamed) | buy_the_votes \| press_the_votes | 70 | The hall's whole: a war vote needs only four hearths while Noleksun is attacked. | mechanic |
| speak_with_selen | Speak with Selen (kept) | the_eight_towns | 35 | The hall's envoy to the Oath-Oak: Noleksun attends Selen's great moots and is bound by the Moot's peace. | diplomacy |

### D. The Old Ditches

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ditch_line | The Ditch Line (new) | — | 35 | Opens the ditches (3.2): the five missions. | mechanic, mission |
| the_old_ditches | The Old Ditches (K64, kept as it is) | the_ditch_line | 70 | The deep past branch adopted by the owner (K64): `zin_deep_trace_ditches` (the Bridge Kingdom's western march traced; the state modifier `zin_deep_old_ditches`); the first dug section takes it. | mechanic |
| the_ditch_levy | The Ditch Levy (new) | the_ditch_line | 35 | The hall's levy for the digging (a vote): the missions' manpower cost halved. | mechanic |
| the_salt_ditch | The Salt Ditch (new) | the_ditch_levy | 35 | The first and southmost section dug at once. | map, mechanic |
| watchtowers_on_the_passes | Watchtowers on the Passes | the_salt_ditch | 35 | The ditches' towers: Volgan's march is seen 30 days earlier (the Oath warned). | mechanic |
| the_ditches_kept | The Ditches Kept (new) | watchtowers_on_the_passes; available: every section dug | 70 | Identity *The Ditches Kept* (3.2). | identity |

### N. The Ninth Hearth

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_south_road | Strangers on the South Road (new) | — (available: `zin_volgan_marches` or a refugee wave from the south) | 14 | Opens the dividing choice. | event |
| open_the_gates | Open the Gates (new) | the_south_road; excl close_the_gates | 35 | Historical. The refugees in (3.3): manpower; unrest for a year. | identity, mechanic |
| close_the_gates | Close the Gates (new) | the_south_road; excl open_the_gates | 35 | The refugees turned away: no unrest; their raids on the march (raids from the south for a year). | identity |
| the_refugee_town | The Refugee Town (new) | open_the_gates | 70 | A state beside the march given to the refugees (the settlement mechanic). | map |
| the_ninth_hearth | The Ninth Hearth (new) | the_refugee_town; available: the ninth hearth's count 100 | 70 | The hall's vote: identity *The Nine Hearths* (3.3). | identity |

### C. The Coast Towns

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_charter_quarrel | The Coast Towns (renamed) | — | 35 | The quarrel with Lirena opened: the two coast states' standing shown. | diplomacy |
| the_coast_dues | The Coast Towns' Dues (new) | the_charter_quarrel; excl the_coast_taken | 35 | A toll fight: the coast towns' dues claimed; Lirena's income falls each year it holds them. | diplomacy |
| a_court_of_the_twelve | A Court of the Twelve (renamed from petition Parim) | the_coast_dues | 70 | The quarrel put to a court of the Twelve: Lirena returns the towns (a transfer) or keeps them and loses the Oath's opinion. | map |
| the_coast_taken | The Coast Towns Taken (new) | the_charter_quarrel; excl the_coast_dues | 35 | A border war over the two coast states. | map |
| heron_and_pikloha | Heron and Pikloha (new) | a_court_of_the_twelve \| the_coast_taken | 35 | Heron's captains and Pikloha's exile soldiers, both at odds with Lirena's prince: a pact with each (access and trade). | diplomacy |
| the_valley_moot | The Valley Moot (new) | the_charter_quarrel | 35 | Doravel's valley put to a joint moot: returned by vote, or shared (a demilitarised state). | map |
| book_of_grievances | The Book of Grievances (kept) | the_charter_quarrel | 35 | The coast quarrel's grievances written for the Oath: Lirena's Oath opinion −15 while it holds the towns. | diplomacy |

### S. The Road of the March

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_frontier_burns | The Road of the March (renamed) | — (available: `zin_volgan_marches`) | 14 | The hall's war vote put; the Oath called. | diplomacy |
| hold_the_valleys | Hold the Ditches (renamed) | the_frontier_burns; excl open_the_road | 35 | Every dug section held: forts +1 and the hearths' levies at full strength. | mechanic |
| open_the_road | Open the Road for the Oath (new) | the_frontier_burns; excl hold_the_valleys | 35 | The Oath's armies given the march (military access to every Oath realm; supply hubs on the ditches). | diplomacy |
| the_free_muster | The Free Muster | hold_the_valleys \| open_the_road | 35 | Every hearth's levy called at once (a vote of four). | mechanic |
| ride_with_the_heir | Ride with the Heir | the_free_muster; available: CP 19 | 35 | The hall's levies join the host; the Oak Oath sworn. | diplomacy |
| the_eight_rebuild | The Hearths Rebuild | ride_with_the_heir; available: the march's states held at peace | 35 | Every town that left returns; the ditches repaired. | mechanic |
| league_of_free_dominions | The Frontier League (renamed) | the_free_muster | 35 | A defensive pact with Herez, Selen and the Klungori Guard against the south. | diplomacy |

### F. The Hearth Council (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hearth_council | The Hearth Council | — | 35 | The League's council takes the hall as its model: a standing seat and a vote. | diplomacy, identity |
| the_ninths_homeland | The Ninth's Homeland | the_hearth_council; available: *The Nine Hearths* | 35 | The refugees go home (the ninth town's people leave; a claim on the homeland by treaty, pressed or dropped) or stay. | map |
| the_western_march_kept | The Western March of the League | the_hearth_council | 35 | The ditches as the League's western march: the League's guarantee of Noleksun and its gold for the line. | diplomacy |

**Total:** 8 (H) + 6 (D) + 5 (N) + 7 (C) + 7 (S) + 3 (F) = **36** focuses against 33. Noleksun is seven states with a hall, a line and a road; its focuses spend on those, not on buildings.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Buy a Hearth's Vote* | the_eight_towns | a vote pending | 25 PP (15 with Gifts) | the vote | — | when one short |
| *Rekindle a Hearth* | speakers_circuit | a town left | 50 PP | the town back | 180 d | always |
| *Dig the [section]* (five missions) | the_ditch_line | — | manpower | a section dug (3.2) | — | historical: two by 1755 |

**Missions:** the five ditch sections; *The Refugees Settled* (a year without a refugee riot: the ninth hearth +20).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| H | 8 | 100% | 0 | 0 | 0 | 0 | 1 | 2 |
| D | 6 | 100% | 0 | 0 | 0 | 0 | 1 | 5 missions |
| N | 5 | 100% | the homeland (later) | the refugee town | 0 | 0 | 2 | 0 |
| C | 7 | 100% | the coast states | 0 | a coast border war | 0 | 0 | 0 |
| S | 7 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 3 | 100% | the homeland | 0 | 0 | 0 | 1 | 0 |

## 13. Layout intent

H at columns 0 to 6, D at 8 to 10, N at 12 to 15, C at 17 to 22, S at 24 to 28; F in its own band under H. About 29 columns by 9 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the valley markets, herds and hides, salt and iron, the frontier road, smiths, prosperous valleys (buildings), the march riders, valley forts, frontier levies, the long border, the hosts of the march (spirits and experience), the old liberties and the free dominion (a generic petition). Kept by key: `the_eight_towns`, `speakers_circuit`, `town_charters`, `one_moot_one_voice` (as `press_the_votes`), `the_temple_question`, `the_confederacy_stands`, `watchtowers_on_the_passes`, `the_charter_quarrel`, `speak_with_selen`, `book_of_grievances`, `league_of_free_dominions`, `the_frontier_burns`, `hold_the_valleys`, `the_free_muster`, `ride_with_the_heir`, `the_eight_rebuild`, `the_old_ditches`. (The builder keeps the compiled `regional_noleksun_` prefix.)

## 15. Achievement hooks

*Five of Eight*: pass a war vote with exactly five hearths (hard). *The Ninth Fire*: found the Ninth Hearth (hard). *The Ditches Kept*: dig every section before Volgan's march (very hard). *The Coast by Law*: win the coast towns back through the court of the Twelve (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

None new: the canon leaves nothing open that this tree needs. The coast towns' return by a court of the Twelve is proposed and marked so.

## 17. Asset needs

Focus badges paused. Decision icons: Buy a Hearth's Vote, Rekindle a Hearth, the ditch missions. Event pictures: The Hall of Eight Hearths; Strangers on the South Road; The Ninth Hearth; A Court of the Twelve; The Ditches Kept.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/noleksun.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

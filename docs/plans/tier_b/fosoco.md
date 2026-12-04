# Fosoco: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/east_lands.md` (Fosoco, earned: proposed for tier B) and the realm file `docs/world/realms/east_lands.md` (Fosoco), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answers 16 and 278 (Fosoco for the uncertain reading Delbiz; Delbiz Grasslands stays a place name on its land);
- K64's deep past branch *The Pillars of the Fair* (Fosoco's branch of the shared East tree, adopted 25 October 2026), kept unchanged;
- the eastern kings spec and the shared East tree spec (lean, footholds, the Question of the East, the coalition of CP 14);
- the Middle Lands file for Lirena's exile court and its crossing (F07);
- the East Lands rule that before `zin_afrit_revealed` no text names Afrit or the hidden council;
- K54: the court's invented characters are men.

**Base material:** the realm file (Fosoco, Lethporia, Ostoroth, Imrethoth, Chaelis, Kersian, Saelia, Lirena's court); the conflicts `east_ithar_mouth`, `east_ferry_right`, `east_estaron`; today Fosoco (`DLB`) loads the shared East tree (`zin_shared_east_lands`), where it has its own K64 branch.

**MCP baseline:** Fosoco's current focuses are the shared East tree's generic steps and its two-focus K64 branch. `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_east_lands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Fosoco on 1 Thaw 4A 1748** is the ferry-lords of the Narrows: 12 states, about 5.5 million, free and outside the war, seat Furtonlin. The Ferry-Lord Tarkenas of the house of the Pillars leads them. The coast of the Narrows has been fought over since the Breaking. It was Aenor's march of Estaron from Caelen II's reign until the Saraun Imreth bought its garrison in 1A 968, and its Aenoran townsfolk stayed. They still keep a Common speech with Vale words and sing Aenoran songs. Fosoco's ambition is to stay a gate and not a province.

- History: at CP 14 its ferries carry the coalition over the Narrows for a fee, and its lords grow rich on the crossing. In the Fifth Age, when the Kingdom of Light breaks, Lirena's prince sails to claim one of Estaron's cities, and the Estaron towns choose between him, the ferry-lords and the Saraun.

**The first real choice:** at CP 14, take the coalition's fee, or refuse the crossing.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The name Fosoco; Delbiz Grasslands as a place | owner (answers 16, 278) |
| Estaron, Aenor's march; the garrison bought in 1A 968; the Common-speaking towns | chapter canon |
| The Pillars of the Fair (K64 branch) | owner (K64) |
| The ferries carry the coalition for a fee at CP 14 | **proposed** (realm file) |
| The Ferry-Right and the Estaron Towns as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Ferry-Right (proposed)

Fosoco sets the fee for every crossing of the Narrows: a decision sets it low, fair or dear. Each foreign army that crosses pays the fee as political power and equipment. An army that will not pay must build its own boats (a 120-day delay before it can cross, and the realm's opinion of Fosoco −20). A realm that holds the ferry-right holds the coalition's road: at CP 14 the coalition's crossing goes through Fosoco's decision (3.3).

### 3.2 The Estaron Towns (proposed)

A Common-speaking people inside the realm, with a loyalty meter (0 to 100, start 40). Their loyalty rises with Aenor's fortunes (Aenor at war and winning, or the Kingdom of Light proclaimed) and with Fosoco's favours to them (a decision). At 70 the towns can be made a Common-speaking crown (*Estaron Restored*). At 20 they look to Lirena's letters. The Saraun's guest at Ammethar pulls the other way.

### 3.3 The Coalition's Crossing (CP 14, proposed)

When the coalition of CP 14 gathers, Fosoco's choice decides the Narrows:
- **the fee:** its ferries carry the host; Fosoco gains political power, equipment and the coalition's goodwill, and stays outside the war;
- **the crossing refused:** the host must build its boats (3.1); Fosoco's lean with Noris and Stabilo falls, and the Estaron towns' loyalty rises.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Gate Kept (block G) | Stay free by selling the crossing to every side | The fee, or the crossing refused | The Ferry-Right; the K64 Pillars of the Fair |
| R2 Estaron Restored (block E) | The towns' loyalty made a Common-speaking crown | — | Estaron Restored |
| R3 The Guest's Throne (block T) | Imrethoth's guest-right turned on Ostoroth's line | — | The guest at Ammethar used |
| R4 The Rift League (block R) | Saelia and Lethporia as the Free Coast | — | The Free Coast of the Rift |
| R5 The Question of the East (block Q) | The Deliverer's friends and the King of the East | Faith, refusal or waiting | — |
| R6 Lirena's Prince (block F, Fifth Age) | The Kingdom of Light breaks | — | The towns' choice |

## 5. Every way the gate grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| The fair | Lethporia's fair (a share of the fair's tolls; Lethporia stays free) | *The Fair Among the Pillars* |
| The locks | Chaelis's locks (a toll treaty) | *The Locks of Chaelis* |
| Guest-right | Imrethoth's guest-right (a lever on Ostoroth's line) | *The Guest at Ammethar* |
| A prince | Lirena's prince (a claim through his crown-roll, in the Fifth Age) | *Lirena's Prince* |
| A jar | Kersian's jar (a pact of the shore) | *Kersian's Jar* |
| Formable | Estaron Restored; the Free Coast of the Rift | sections 10 |

## 6. Conflicts short of war

`east_ithar_mouth` (Ostoroth wants its river-mouth); `east_ferry_right` (the fees, the boats built instead); `east_estaron` (Lirena's letters to the towns); the guest at Ammethar.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The eastern kings (`eastern_kings.md`) | the coalition of CP 14 (*The Coalition's Crossing*); lean; `zin_east_court_audit`; `zin_east_pledged`; `zin_east_route_resist` |
| The deep past (`deep_past.md`, K64) | *The Pillars of the Fair* and *Horses from the Bridge* unchanged: `zin_deep_open_two_shores`, `zin_deep_fair_consent`, `zin_deep_horse_oath` |
| Aenor's fortunes | the Estaron towns' loyalty reads Aenor's war and the Kingdom of Light |
| Lirena's exile court (Middle Lands) | F07: the prince's crossing in the Fifth Age |

### Flags other systems read

Fosoco leaves the shared East tree (its `original_tag = DLB` entry and its branch move to the new tree, the K64 branch with them). Six flags that tree sets for Fosoco are read elsewhere; the new tree `zin_fosoco` answers each.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_deep_fair_consent` | `the_pillars_of_the_fair` (K64, unchanged) | the deep past's Two Shores decisions and `events/zin_deep.txt` |
| `zin_east_court_audit` | `count_the_temple_gold` (Count the Temple Gold) | the eastern kings' *Accept the loan* (AI 0) and the other East trees |
| `zin_east_pledged` | `faith_in_the_deliverers_friends` (Faith in the Deliverer's Friends) | the eastern kings' kneel bias (+100); Noris's tree and the other East trees |
| `zin_east_route_resist` | `a_gate_kneels_to_no_one` (A Gate Kneels to No One) | the eastern kings' kneel bias (−100) and coalition weight (−50) |
| `zin_east_companies_with_einar` | no focus | the stranger's coalition (the achievements, `zin_einar.txt` decisions, the faction rules): Fosoco carries the host but sends no companies, so it has none stranded to serve another banner |
| `zin_east_wells_unlocked` | no focus | the eastern decision *Dig Wells*: Fosoco is a coast of the Narrows, not a south court of the dry roads |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Lirena's prince (F07):** when the Kingdom of Light breaks, Lirena's prince sails to claim one of Estaron's cities. The Estaron towns choose between him, the ferry-lords and the Saraun (an event weighed by their loyalty).
- **Erdae's Ships:** they touch Fosoco only as a transit (the Narrows' fee paid by Erdae's captains).

## 9. AI

- **Historical:**
  - the gate kept, the fee taken at CP 14;
  - the temple gold counted; a gate that kneels to no one at CP 17;
  - the Estaron towns courted but never made a crown;
  - in the Fifth Age the towns stay with the ferry-lords.
- **Factors:** the fee's income; the Estaron towns' loyalty; Aenor's fortunes.
- **Scenarios:**
  - S1 historical start;
  - S2 CP 14 with both sides of the dividing choice;
  - S3 Aenor's Kingdom of Light (the towns' loyalty rising);
  - S4 Fifth Age, Lirena's prince.

## 10. The tree, focus by focus

### G. The Gate Kept

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ferry_right | The Ferry-Right | — | 35 | Opens *The Ferry-Right* (3.1). | mechanic |
| the_pillars_of_the_fair | The Pillars of the Fair | — | 70 | K64, unchanged: `zin_deep_open_two_shores`; flag `zin_deep_fair_consent`; political power +25. | research |
| horses_from_the_bridge | Horses from the Bridge | the_pillars_of_the_fair | 70 | K64, unchanged: flag `zin_deep_horse_oath`; the horse oath with Hunhun and Konori; army experience +10. | diplomacy |
| the_coalition_at_the_narrows | The Coalition at the Narrows | the_ferry_right; available: the coalition of CP 14 gathering | 14 | Opens *The Coalition's Crossing* (3.3). | event |
| every_ferry_paid | Every Ferry Paid | the_coalition_at_the_narrows; excl the_crossing_refused | 35 | Historical. The host carried for the fee: political power +100, equipment, the coalition's goodwill; Fosoco outside the war. | economy |
| the_crossing_refused | The Crossing Refused | the_coalition_at_the_narrows; excl every_ferry_paid | 35 | The host must build its boats; the Estaron towns' loyalty +15; Noris's and Stabilo's lean −15. | diplomacy |

### E. Estaron Restored

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_estaron_towns | The Estaron Towns | the_ferry_right | 35 | Opens *The Estaron Towns* (3.2) and *Favour the Towns*. | mechanic, unlock |
| songs_of_the_vale | Songs of the Vale | the_estaron_towns | 35 | The towns' Common speech kept in law: their loyalty +10; a state modifier in their states. | politics |
| estaron_restored | Estaron Restored | songs_of_the_vale; the towns' loyalty at 70 | 105 | Unlocks the formable *Estaron Restored* (a crown of Common speech). | identity |

### T. The Guest's Throne

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_guest_at_ammethar | The Guest at Ammethar | the_ferry_right | 35 | Imrethoth's guest-right: Imrethoth's opinion +20; a lever on Ostoroth (its opinion −10). | diplomacy |
| the_ithar_mouth_held | The Ithar Mouth Held | the_guest_at_ammethar | 35 | Ostoroth's claim on the river-mouth answered: the mouth's forts (two forts and a coastal fort). | military |
| a_throne_for_the_guest | A Throne for the Guest | the_ithar_mouth_held; Ostoroth at war or its stability below 30% | 70 | A war goal to put Imrethoth's line on Ostoroth's throne (a puppet of the guest's house). | military |

### R. The Rift League

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_fair_among_the_pillars | The Fair Among the Pillars | the_ferry_right | 35 | Lethporia's fair: a share of its tolls (income); Lethporia's opinion +15. | economy |
| the_locks_of_chaelis | The Locks of Chaelis | the_fair_among_the_pillars | 35 | A toll treaty with Chaelis; Kersian's jar shared (a shore pact). | diplomacy |
| the_free_coast | The Free Coast of the Rift | the_locks_of_chaelis; Saelia's and Lethporia's consent | 105 | Unlocks the formable *The Free Coast of the Rift* (Fosoco, Saelia and Lethporia). | identity |

### Q. The Question of the East

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| temples_of_the_deliverer | Temples of the Deliverer | the_ferry_right | 35 | The temples of `[zin_loc_deliverer]` at the ferries: opens the choice below. | event |
| count_the_temple_gold | Count the Temple Gold | temples_of_the_deliverer | 35 | Historical. Footholds −1; flag `zin_east_court_audit`; political power +50. | diplomacy |
| question_of_the_east | The Question of the East | temples_of_the_deliverer; available: `zin_east_question_open` | 14 | Opens the three answers. | event |
| faith_in_the_deliverers_friends | Faith in the Deliverer's Friends | question_of_the_east; excl a_gate_kneels_to_no_one, wait_upon_events | 35 | Flag `zin_east_pledged`; footholds +1. | diplomacy |
| a_gate_kneels_to_no_one | A Gate Kneels to No One | question_of_the_east; excl faith_in_the_deliverers_friends, wait_upon_events | 35 | Historical. Flag `zin_east_route_resist`; footholds −1; the fee raised for the King's hosts. | diplomacy |
| wait_upon_events | Wait upon Events | question_of_the_east; excl faith_in_the_deliverers_friends, a_gate_kneels_to_no_one | 35 | Neither: lean with both crowns +5. | diplomacy |

### F. Lirena's Prince (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| lirenas_prince | Lirena's Prince | — | 14 | The prince sails for an Estaron city: opens the towns' choice. | event |
| the_towns_choice | The Towns' Choice | lirenas_prince | 70 | The towns choose by their loyalty: the ferry-lords (stability +10%), the prince (a city released to his crown), or the Saraun (Imrethoth's claim). | map |

**Total:** 6 (G) + 3 (E) + 3 (T) + 3 (R) + 6 (Q) + 2 (F) = **23** focuses. A new tree; the shared tree's generic steps go, and its K64 branch moves here unchanged. The plan proposes 23 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Set the Fee* | the_ferry_right | — | 10 PP | the fee low, fair or dear (3.1) | 180 d | fair |
| *Favour the Towns* | the_estaron_towns | — | 25 PP | the towns' loyalty +10 | 365 d | when Aenor is strong |

**Missions:** *The Towns' Choice* (restore Estaron without a war against Lirena).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| G | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| E | 3 | 100% | 0 | 0 | 0 | 0 | 1 formable | 1 |
| T | 3 | 100% | 0 | 0 | Ostoroth (the guest's throne) | a puppet of the guest | 0 | 0 |
| R | 3 | 100% | 0 | 0 | 0 | 0 | 1 formable | 0 |
| Q | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | a city released | 0 | 0 |

## 13. Layout intent

G at columns 0 to 3 (the K64 branch as its own root, as in the shared tree), E at 4 to 5, T at 6 to 7, R at 8 to 9, Q at 10 to 13; F in its own band. About 14 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Fosoco leaves `zin_shared_east_lands`, and its two K64 focuses (`the_pillars_of_the_fair`, `horses_from_the_bridge`) move here with their keys, conditions and effects unchanged. The tag stays `DLB`.

## 15. Achievement hooks

*Every Ferry Paid*: collect the fee from the coalition's host in full (medium). *The Towns' Choice*: restore Estaron without a war against Lirena (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Set the Fee. Event pictures: The Ferries at the Narrows; The Estaron Towns Sing; Lirena's Prince off Furtonlin.

## 18. Promotion

On the lead's approval the plan becomes Fosoco's section of `docs/specs/05_focus_trees/regional/east_lands.md`, its K64 section moves there from `shared_east_lands.md`, and its mechanics go to a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

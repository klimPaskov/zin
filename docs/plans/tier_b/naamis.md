# Naamis: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/east_lands.md` (Naamis) and the realm file `docs/world/realms/east_lands.md` (Naamis), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answer 15 (Naamis replaces the retired borrowed name and keeps its name) and answer 26 (the War of the Seven Wells burns on the first day);
- K68 (the harbours gave Volgan ships and none came back; the harbour-mothers' oath; the Returning Ship);
- the eastern kings spec `docs/specs/04_mechanics/eastern_kings.md` and the shared East tree spec (lean, footholds, the Question of the East);
- the approved Noris plan (`docs/plans/noris_rework/plan.md`): the Eighth Well, *The Harbours of Naamis*, Naamis brought back by the harbour-mothers' vote, and the formable *The Eighth Well Crowned*;
- the East Lands rule that before `zin_afrit_revealed` no text names Afrit or the hidden council;
- K54: the harbour-mothers are the owner's kept women where the roster has them; any invented counsellor is a man.

**Base material:** the realm file (Naamis, Naambiir, Halqud, Haltuum, Fladev, Noris); the conflicts `east_harbour_oath`, `east_cape_watch`, `east_seven_wells`; the current tree `common/national_focus/zin_regional_gondolin.txt` (tag `NAA`).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_gondolin`: 41 focuses in one route (the Sea Crown), 10% strict, 29 generic. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

**Naamis on 1 Thaw 4A 1748** is the harbour-mothers' sea crown of the north coast: 24 states, about 6.5 million, seat Duum-Saah, whose quay faces north toward the Hushed Cape. The First Harbour-Mother Naameq of the harbour-house of Duum-Saah leads its council, whose First is chosen from the oldest harbour-houses. The harbours once gave Volgan ships, and none came back. The harbour-mothers rebuilt and swore that no fleet would sail for a foreign lord on a man's word. Their sign is the Returning Ship, double-prowed and mastless. Every Naamis chart stops a day's sail short of the Hushed Cape, and no ship may round it.

- History: Naamis is Noris's partner in the Eighth Well, and leaves it on the first day rather than send men to fight over water. Its oath keeps it out of the coalition of CP 14 and out of the Kingdom of Light. It sends grain ships to whoever is starving, which in 4A 1757 is Aenor. In the Fifth Age Erdae's travellers come round the north again, and Naamis must decide whether a foreign ship is a foreign lord.

**The first real choice:** having left the Eighth Well on the first day, whether to return to it at the wells war's end.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The name Naamis | owner (answer 15) |
| The ships lost to Volgan; the oath; the Returning Ship | owner (K68) |
| The Eighth Well; the first-day departure | chapter canon (first wars); the Noris plan |
| The charts that stop short of the Hushed Cape | chapter canon |
| The grain ships of 4A 1757 | **proposed** |
| The Oath's vote and the Will to Sail as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Harbour-Mothers' Oath (proposed)

Naamis's fleet cannot be sent to a foreign war on a man's word. Joining a war that is not a defence of Naamis's own coast needs the council's vote (*Call the Harbour-Mothers*, a decision whose vote is an event weighed by lean, the war's cause and the Will to Sail). A ruler who sends the fleet without the vote (*Sail on the Crown's Word*) gets the fleet, and a rising of the harbours follows: stability −20%, a harbour state's resistance, and a mission to win the council back within 180 days.

### 3.2 The Will to Sail (proposed)

A meter (0 to 100, start 60). A ship lost at sea is mourned with a double-prowed boat burned at the quay: each convoy or warship lost lowers the Will (−2, or −5 for a capital ship). A season with no losses raises it (+5). Below 30 the council refuses every vote for war; above 80 the grain ships sail at half cost.

### 3.3 The Grain Ships (proposed)

*Send the Grain Ships* (a decision to a starving realm: a famine, a winter crisis, a siege): the realm's food shortage eased for a season, its opinion of Naamis +25, and a lasting friendship (an opinion modifier that decays slowly). The ships that sail count against the Will only if they are lost.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Oath Kept (block O) | No fleet for a foreign lord; feed the starving | — | The Oath; the Will to Sail; the grain ships |
| R2 The Eighth Well (block E) | The wells' league with Noris | Return to the Eighth Well, or stand apart | The Eighth Well Crowned (with Noris) |
| R3 The Whole Coast (block W) | Naambiir, Halqud's skerries, Fladev's isles | — | The harbour-mothers' coast |
| R4 The Question of the East (block Q) | The Deliverer's friends and the King of the East | Faith, refusal or waiting | No foreign lord |
| R5 The Foreign Ship (block F, Fifth Age) | Erdae's travellers come round the north | — | The north coast's trade with Erdae |

## 5. Every way the harbours grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| By the oath | Naambiir (its harbours swear the harbour-mothers' oath: a subject that keeps its own council) | *Naambiir Swears* |
| By charts | Halqud's and Haltuum's claims (claims from charts that show their boats' waters) | *Charts of the Skerries* |
| An outpost | Fladev's horns (an outpost on the isles by treaty) | *A Lamp on Fladev* |
| Friends by grain | the realms fed (Aenor in 1757, the West): lasting friendships | *Send the Grain Ships* |
| Trade | the north coast's trade with Erdae (Fifth Age) | *The Foreign Ship* |
| Formable | the Eighth Well Crowned (Noris and Naamis as one realm; Noris's formable as well, by the harbour-mothers' vote) | *The Eighth Well Crowned* |

## 6. Conflicts short of war

`east_harbour_oath` (a ruler's word against the council's vote); claims on Naambiir's herring; `east_cape_watch` as a neighbour of the Hushed Cape; the Eighth Well's quarrels with Noris.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The eastern kings (`eastern_kings.md`) | lean with Noris and Stabilo; `zin_east_court_audit`; `zin_east_pledged`; `zin_east_route_resist` |
| The Noris plan | *Return to the Eighth Well* answers Noris's *The Harbours of Naamis* and its invitation; *The Eighth Well Crowned* needs both realms' consent and is the same formable as Noris's |
| The first wars (`zin_first_wars`) | Naamis leaves the Eighth Well on the first day; the wells war's peace opens *The Eighth Well Asks Again* |
| The peoples' spec (`men.md`) | `zin_pp_men_variant_sea`; `zin_pp_men_homage_open` (Naambiir) |

### Flags other systems read

The old tree sets three flags that other files read; the tree id becomes `zin_naamis` and each flag keeps its name.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_east_court_audit` | `count_the_temple_gold` (Count the Temple Gold) | the eastern kings' *Accept the loan* (AI 0) and the other East trees that read it |
| `zin_east_pledged` | `faith_in_the_deliverers_friends` (Faith in the Deliverer's Friends) | the eastern kings' kneel bias (+100); Noris's tree and the other East trees |
| `zin_east_route_resist` | `no_foreign_lord` (No Foreign Lord) | the eastern kings' kneel bias (−100) and coalition weight (−50); the other East trees |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Foreign Ship (F16, F19):** Erdae's travellers come round the north again. Naamis decides whether a foreign ship is a foreign lord: its captains welcomed under the oath's peace (trade, charts of the far coast) or turned away from every quay.
- **The Second Gathering touches it last:** a late chain, proposed, in which the harbours are the last refuge of the east coast.

## 9. AI

- **Historical:**
  - the Eighth Well left on the first day, and returned to at the war's end by vote;
  - the oath kept: no fleet to the coalition of CP 14 or to the Kingdom of Light;
  - grain to Aenor in 1757;
  - the temple gold counted and no foreign lord at CP 17;
  - in the Fifth Age Erdae's captains welcomed under the oath's peace.
- **Factors:** the Will to Sail; lean with Noris; famine in the realms Naamis trades with.
- **Scenarios:**
  - S1 historical start (the first-day departure);
  - S2 the wells war's end, both sides of the dividing choice;
  - S3 a foreign war with and without the vote;
  - S4 1757, Aenor starving;
  - S5 Fifth Age, Erdae's ship at Duum-Saah.

## 10. The tree, focus by focus

### O. The Oath Kept

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_sea_crown | The Harbour-Mothers' Council (renamed) | — | 35 | The First chosen from the oldest houses: an advisor slot; opens the tree. | politics |
| the_oath_of_the_returning_ship | The Oath of the Returning Ship | the_sea_crown | 35 | Opens *The Harbour-Mothers' Oath* (3.1) and *The Will to Sail* (3.2); `zin_pp_men_variant_sea`. | mechanic |
| harbours_of_naamis | The Harbours of Naamis (renamed) | the_oath_of_the_returning_ship | 35 | The harbours rebuilt: a dockyard and two naval bases; the Will +10. | economy |
| the_grain_ships | The Grain Ships | harbours_of_naamis | 35 | Opens *Send the Grain Ships* (3.3). | diplomacy, unlock |
| a_day_short_of_the_cape | A Day Short of the Cape | the_sea_crown | 35 | The charts kept: no Naamis fleet may round the Hushed Cape; coastal fleets +10% organisation in Naamis's own waters. | military |

### E. The Eighth Well

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_eighth_well_asks_again | The Eighth Well Asks Again | the_sea_crown; available: the wells war ended | 14 | Opens the dividing choice. | event |
| return_to_the_eighth_well | Return to the Eighth Well | the_eighth_well_asks_again; excl stand_apart_from_the_wells | 35 | Historical, by the council's vote. Naamis rejoins the Eighth Well faction; Noris's lean +20. | diplomacy |
| stand_apart_from_the_wells | Stand Apart from the Wells | the_eighth_well_asks_again; excl return_to_the_eighth_well | 35 | The league refused: stability +5%; Noris's lean −15; the north coast's trade its own (income). | diplomacy |
| the_eighth_well_crowned | The Eighth Well Crowned | return_to_the_eighth_well; the harbour-mothers' vote and Noris's consent | 105 | Unlocks the formable *The Eighth Well Crowned* (Noris and Naamis as one realm). | identity |

### W. The Whole Coast

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| naambiir_swears | Naambiir Swears | harbours_of_naamis | 35 | `zin_pp_men_homage_open` on Naambiir: its harbours swear the oath (a subject that keeps its council). | diplomacy |
| charts_of_the_skerries | Charts of the Skerries | naambiir_swears | 35 | Claims on Halqud's and Haltuum's skerries from the charts. | map |
| a_lamp_on_fladev | A Lamp on Fladev | naambiir_swears | 35 | An outpost on Fladev's horns by treaty (a naval base; Fladev's opinion +10). | map |

### Q. The Question of the East

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| temples_of_the_deliverer | Temples of the Deliverer | the_sea_crown | 35 | The temples of `[zin_loc_deliverer]` at the quays: opens the choice below. | event |
| count_the_temple_gold | Count the Temple Gold | temples_of_the_deliverer | 35 | Historical. Footholds −1; flag `zin_east_court_audit`; political power +50. | diplomacy |
| question_of_the_east | The Question of the East | temples_of_the_deliverer; available: `zin_east_question_open` | 14 | Opens the three answers. | event |
| faith_in_the_deliverers_friends | Faith in the Deliverer's Friends | question_of_the_east; excl no_foreign_lord, wait_upon_events | 35 | Flag `zin_east_pledged`; footholds +1. | diplomacy |
| no_foreign_lord | No Foreign Lord | question_of_the_east; excl faith_in_the_deliverers_friends, wait_upon_events | 35 | Historical. Flag `zin_east_route_resist`; footholds −1; the Will +10. | diplomacy |
| wait_upon_events | Wait upon Events | question_of_the_east; excl faith_in_the_deliverers_friends, no_foreign_lord | 35 | Neither: lean with both crowns +5. | diplomacy |

### F. The Foreign Ship (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_ship_round_the_north | A Ship Round the North | date 1775 | 14 | Erdae's travellers at Duum-Saah: opens the choice. | event |
| the_oaths_peace_for_strangers | The Oath's Peace for Strangers | a_ship_round_the_north; excl every_quay_closed | 35 | Historical. The captains welcomed: a trade deal with Erdae and charts of the far coast (a naval research bonus). | diplomacy |
| every_quay_closed | Every Quay Closed | a_ship_round_the_north; excl the_oaths_peace_for_strangers | 35 | The foreign ship is a foreign lord: no trade, stability +5%, the Will +10. | politics |

**Total:** 5 (O) + 4 (E) + 3 (W) + 6 (Q) + 3 (F) = **21** focuses against 41. The cut is the old tree's generic court, galley and watch steps, and E9's gifts and host steps. The plan proposes 21 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Call the Harbour-Mothers* | the_oath_of_the_returning_ship | a war Naamis would join | 25 PP | the vote (3.1) | 180 d | always, before any foreign war |
| *Sail on the Crown's Word* | the_oath_of_the_returning_ship | the vote refused | none | the fleet sails; the rising (3.1) | — | never on the historical path |
| *Send the Grain Ships* | the_grain_ships | a starving realm | 50 PP (25 above Will 80) | 3.3 | 365 d | to friends and to Aenor in 1757 |

**Missions:** *Win the Council Back* (after a vote overridden; 180 days).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| O | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 3 |
| E | 4 | 100% | 0 | 0 | 0 | 0 | 1 formable | 0 |
| W | 3 | 100% | Halqud, Haltuum | 0 | 0 | Naambiir | 0 | 0 |
| Q | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

O at columns 0 to 4, E at 5 to 7, W at 8 to 10, Q at 11 to 14; F in its own band. About 15 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

- **Cut:** the generic court and house steps (Lorvena's court, the northern houses, the royal house, the queen's council), the galleys, the fishing fleets, the watch and beacon steps, the treaty levies, and E4's and E9's later steps.
- **Kept by key:** `the_sea_crown` (renamed), `harbours_of_naamis` (Noris's plan renamed `harbours_of_gondolin` the same way), `temples_of_the_deliverer`, `count_the_temple_gold`, `question_of_the_east`, `faith_in_the_deliverers_friends`, `wait_upon_events`.
- **Renamed:** `our_court_kneels_to_no_god` becomes `no_foreign_lord`; its flag is unchanged.
- **The tree id** becomes `zin_naamis`. The character ids stay.

## 15. Achievement hooks

*No Fleet for a Foreign Lord*: keep the oath through a great war (hard). *Fed from the Quay*: send grain ships to three starving realms (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **The grain ships to Aenor in 4A 1757** are the realm file's proposal. **Lead decision (recommended):** keep them as the historical AI's use of *Send the Grain Ships*, not a scripted event, so the path stays free.

## 17. Asset needs

Focus badges paused. Decision icons: Call the Harbour-Mothers, Send the Grain Ships. Event pictures: The Returning Ship Burned at the Quay; The Harbour-Mothers' Vote; A Ship Round the North.

## 18. Promotion

On the lead's approval the plan becomes Naamis's section of `docs/specs/05_focus_trees/regional/east_lands.md` (replacing "Gondolin"), and its mechanics go to a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

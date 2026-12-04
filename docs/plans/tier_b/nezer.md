# Nezer: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (Nezer) and the realm file `docs/world/realms/ember_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 272 (every realm of Dumoro is corrupted men, men who are no longer men, or demons); answers 251, 255, 257 (Ochmar and Ochrun; the demons varied, never all boars); answer 263 (the Road to the Nether bends west to the Nether's isle); K68 (the houses' crafts); the approved Volgan plan (the Ring of Names, Ulgoch's Seal, the Empty Gate, the Recall of the Houses in 4A 1764 with Nezer going south); the peoples' spec `demons.md` (burning, pacts, precedence), which owns the demons' system.

**Base material:** the realm file (the demon houses, Ardiru, the Nether, the Road to the Nether); the conflicts `ember_fire_glass`, `ember_recall_of_houses`, `ember_house_precedence`; the current tree `common/national_focus/zin_regional_nezer.txt`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_nezer`: 32 focuses in seven routes (the two crowns 14%, the summons 0%, the burning gate 40%, the oath 0%, the forges 0%, the war bands 0%, the name 25%): about 13% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Forges and war bands are buildings and experience. The galley lanes to the Halls, Ochrun's coast inside Nazerun, the fourth binding of Ardiru's kiln and the Recall that sends Nezer south are absent.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Nezer is the house of galleys: seat Gelroze, 3 states of Dumoro's south coast, demons over thralls, a full subject of Nazerun. Ochmar, the elder crown, rules; his brother Ochrun quarrelled with him over the steering of the flagship in the 4A 900s, and Ochrun's coast is now part of Nazerun. The house looks south to the Halls.

- The Ring of Names binds it to Nafeher under Ulgoch's seal.
- Nezer's houses have tried three times to bind Ardiru's fire spirits for their fire-glass.
- History: it sails for the march of 1755; at the Recall of 4A 1764 it goes south to the Halls.

**The first real choice** comes at the pacts' pressure before 1755: serve Nafeher's march with galleys (the Dominion's way, which opens the lanes and One Nezer) or hold the galleys back for the Halls (which opens the Southern Return and makes an enemy of the Gate).

## 2. Lore basis

| Element | Status |
| --- | --- |
| Nezer, the house of galleys; Ochmar and Ochrun's quarrel; Ochrun's coast in Nazerun | chapter canon (K68; answer 251) |
| The houses sworn under Ulgoch's seal; the Recall of 4A 1764 | Volgan plan; proposed (F08) |
| Three bindings of Ardiru tried | chapter canon |
| The Galley Lanes, the Brothers' Steering, every focus and number | **proposed** |

## 3. Nezer's own mechanics

### 3.1 The Galley Lanes (unique, proposed)

- **Stations:** the small isles of the Road to the Nether (wild, no realm) can be garrisoned as galley stations (decision *Light a Station*, the settlement mechanic on a wild isle state).
- **A lane** of three lit stations gives raids on the coasts it passes (`zin_pp_raid_state` by sea), tolls on every ship that uses the road, and a lane-state the house holds.
- **Cutting a lane:** a neighbour's fleet in a station's sea zone cuts the lane until the station is relit.

### 3.2 The Brothers' Steering (unique, proposed)

The quarrel of Ochmar and Ochrun lives on: every decision about the flagship (its course, its captain, its master) counts toward one of two courts: Ochmar's (the house's own, the Halls) or Ochrun's (Nazerun's, the Gate). At ten counts toward Ochrun's court, Nazerun's hand on Nezer grows (autonomy falls); toward Ochmar's, the Halls' (the Recall's pull grows).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Galley Lanes (block L) | The Sea of Demons as Nezer's road | — | Stations, raids and tolls; the lanes |
| R2 One Nezer (block O) | Ochrun's coast back from Nazerun | — | One Nezer |
| R3 The Binding of the Kiln (block K) | The fourth try at Ardiru | Blockade, raid, or leave it | The fire-glass, or the Kiln held back |
| R4 The Southern Return (block S) | Ulgoch calls | — | The Nether's galley arm |
| R5 The Fifth Age (block F) | The Recall and the Empty Gate | — | The galleys home, staying, or a third thing |

## 5. Every way Nezer grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Claims by plot and bribe | Ochrun's coast (inside Nazerun) | *Ochrun's Coast* |
| Settlement | the Road to the Nether's isles as stations | *Light a Station* |
| Subjects | thrall-coasts of the small isle (Dra and Dum's shores) if the ring weakens | *Thrall-Coasts* (Fifth Age) |
| A binding | Ardiru (if it is ever bound) | block K |
| Formables | One Nezer; the Houses Unsworn (shared with the Houses' tree) | blocks O, S |

## 6. Conflicts short of war

`ember_fire_glass` (binding raids, a fuel blockade); `ember_recall_of_houses` (pacts and bought houses); `ember_house_precedence`; galley raids on every coast of the south.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Volgan's plan | the Ring of Names (Nezer's name in it); Ulgoch's Seal; the March of 1755; the Empty Gate; the Recall |
| The Nether's tree | the Recall's pull; the galley arm |
| The demons' system (`demons.md`) | `zin_pp_demons_add_precedence` (the houses' precedence); `zin_pp_demons_pact_open` (the house's pacts with mortal coasts); `zin_pp_demons_burning` (the thrall coast's burning). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Recall** (4A 1764, F08): historically Nezer goes south; its branch asks whether the galleys go home, stay, or make a third thing between them (a sea-house of its own answering to neither).
- **Ochrun's coast** in the Wars of the Empty Gate: regained, or lost for good.
- **Thrall-coasts** of the small isle if Dra's oarsmen cut their names out.

## 9. AI

- **Historical:** the lanes lit; the galleys for the march; Ochrun's coast pressed by plot; the Kiln left alone; the Recall: south.
- **Never under HISTORICAL:** the galleys held back before 1755; the Kiln bound by force.
- **Factors:** the Steering's counts; the ring's strength; the Nether's pull; Ardiru's fuel.
- **Scenarios:** S1 historical start; S2 the pacts' pressure; S3 the march; S4 Fifth Age, the Recall.

## 10. The tree, focus by focus

### L. The Galley Lanes

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| two_crowns_of_nezer | The Brothers' Steering (renamed) | — | 35 | Opens *The Brothers' Steering* (3.2). | mechanic |
| the_galley_lanes | The Galley Lanes (new) | two_crowns_of_nezer | 35 | Opens *The Galley Lanes* (3.1): *Light a Station*. | mechanic, unlock |
| the_road_to_the_nether | The Road to the Nether (new) | the_galley_lanes | 35 | The first lane lit: three stations at once on the road's isles. | map |
| galleys_on_every_coast | Galleys on Every Coast (new) | the_road_to_the_nether | 35 | *Galley Raid*: a raid by sea on a coast state the lanes reach. | unlock |
| the_lanes_toll | The Lanes' Toll (new) | the_road_to_the_nether | 35 | Every ship on the road pays: income; a foreign fleet's passage priced. | mechanic |

### O. One Nezer

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| serve_the_march | Serve the March (new) | two_crowns_of_nezer; excl hold_the_galleys | 35 | The galleys for Nafeher's march: the Ring's favour (the oath's strength +); Ochrun's court +5 counts. | diplomacy |
| ochruns_coast | Ochrun's Coast (new) | serve_the_march | 35 | Claims on Ochrun's coast; plots in Nazerun's court for it (the coast's lords bought). | map |
| one_nezer | One Nezer (new) | ochruns_coast; available: Ochrun's coast held or granted | 70 | Unlocks the formable *One Nezer*. | identity, unlock |

### K. The Binding of the Kiln

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_kiln | The Kiln (new) | two_crowns_of_nezer | 35 | Ardiru's fire-glass sought a fourth time: the choice of ways. | event |
| the_fuel_blockade | The Fuel Blockade (new) | the_kiln; excl the_binding_raid, the_kiln_held_back | 35 | The Kiln's fuel cut by the galleys: Ardiru's fire weakens each month (its offer of a little glass for the blockade's end). | diplomacy |
| the_binding_raid | The Binding Raid (new) | the_kiln; excl the other two | 35 | A raid on the Kiln: a binding's chance (fire-glass blades for the house), three galleys lost if it fails. | map |
| the_kiln_held_back | The Kiln Held Back (new) | the_kiln; excl the other two | 35 | A fleet at the Kiln that leaves it unbound: the Kindler's trust (a deed, not coin) and a gift of glass. | diplomacy |

### S. The Southern Return

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| hold_the_galleys | Hold the Galleys for the Halls (new) | two_crowns_of_nezer; excl serve_the_march | 35 | The galleys kept back: Ochmar's court +5 counts; the Gate's opinion −30; the Nether's +30. | diplomacy |
| the_burning_gate_remembered | The Halls Remembered (renamed) | hold_the_galleys | 35 | The Nether's galley arm offered: a pact with the Nether (`zin_pp_demons_pact`) for the house's fleet. | diplomacy |
| answer_the_summons | Answer the Summons (kept) | the_burning_gate_remembered \| serve_the_march; available: the Recall | 35 | The Recall answered (the dividing choice of the age, below). | event |

### F. The Recall and the Gate (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| go_south | Go South | answer_the_summons; excl stay_with_the_gate, a_third_thing | 35 | Historical. The house goes back under the Halls: the Ring cut (Nezer leaves Nazerun's subjection for the Nether's). | map, identity |
| stay_with_the_gate | Stay with the Gate | answer_the_summons; excl the other two | 35 | The house stays sworn: the Gate-Wardens' favour; Ochrun's coast offered for it. | diplomacy |
| a_third_thing | A Third Thing | answer_the_summons; excl the other two | 70 | Neither: a sea-house of its own (the Houses Unsworn's identity from Nezer's side; independence). | identity |
| thrall_coasts | Thrall-Coasts | a_third_thing \| go_south; available: Dra's names cut out | 35 | The small isle's thrall-coasts as subjects (Dra's or Dum's shores). | map |

**Total:** 5 (L) + 3 (O) + 4 (K) + 3 (S) + 4 (F) = **19** focuses against 32. Nezer is three states with one fleet and one choice of masters; the plan proposes 19 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Light a Station* | the_galley_lanes | a wild isle state of the road | 25 PP | the settlement mechanic; a station | — | three by 1755 |
| *Galley Raid* | galleys_on_every_coast | a coast state the lanes reach | 10 PP | a raid by sea | 90 d | in war |
| *Set the Flagship's Course* | two_crowns_of_nezer | — | 10 PP | a Steering count toward a court | 180 d | toward Ochmar's |

**Missions:** *Every Station Lit* (every station held through a season of raids).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| L | 5 | 100% | 0 | stations | 0 | 0 | 0 | 2 |
| O | 3 | 100% | Ochrun's coast | 0 | 0 | 0 | 1 formable | 0 |
| K | 4 | 100% | 0 | 0 | a raid | 0 | 0 | 0 |
| S | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 4 | 100% | 0 | 0 | 0 | thrall-coasts | 2 | 0 |

## 13. Layout intent

L at columns 0 to 4, O at 6 to 7, K at 9 to 12, S at 14 to 15; F in its own band under S. About 16 columns by 7 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the forges, the war bands, the oath weighs heavy, a name that does not answer (spirits, buildings, experience). Kept by key: `two_crowns_of_nezer`, `answer_the_summons`, `the_burning_gate_remembered`.

## 15. Achievement hooks

*Both Coasts Under One Crown*: win Ochrun's coast back without a full war (hard). *The Kiln Held Back*: bring a fleet to the Kiln and leave it unbound (hard). *Every Station Lit*: hold every station through a season of raids (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Light a Station, Galley Raid, Set the Flagship's Course. Event pictures: The Brothers' Steering; The Road to the Nether; The Kiln; The Recall.

## 18. Promotion

On the lead's approval the plan becomes Nezer's section of `docs/specs/05_focus_trees/regional/ember_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

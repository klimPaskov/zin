# Hirolon: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Hirolon) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 261 and 280 (giants are rough, primitive and varied, never one look); the owner's ruling of 24 October 2026 (Hirolon's giants and Tirlan's small folk); K143 and K144; answer 238 (Nereras and Dolsul); ruling 4 (King Smash); the peoples' spec `docs/specs/04_mechanics/peoples/giants.md` (name, contests of stones, hired hands, treaty-stones), which owns the giants' shared system; the Oak Oath (Hirolon is asked as a witness).

**Base material:** the realm file (Hirolon, Holo, Tirlan, Krokkum, Grant, Nereras and Dolsul); the conflicts `middle_cairn_accord` and `middle_giants_road`; the current tree `common/national_focus/zin_regional_hiloron.txt`; Aenor's approved plan (the reigns that must renew the Accord).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_hiloron`: 36 focuses in six routes (the lake council 17%, the memory of the crossings 50%, the giant host 0%, lake and quarry 17%, the old charter 0%, the giants wake 0%): about 19% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**The deep past (K64).** The owner adopted the branch *The Eldest Cairn* (four focuses) on 25 October 2026 (`docs/specs/04_mechanics/deep_past.md`): Hirolon keeps the Stone of the Three Keepings. This plan keeps those focuses and effects as they are and hangs them from the Cairns of Memory.

**Corrections to the current tree.** The tree's id and name are "Hiloron", a misreading of the tier table; the realm is Hirolon (the realm file, the Oak Oath's witnesses). The tree plays the giants as a lake council with boats, quarries and trade with Novez; Hirolon is a ring of mountains whose giants keep cairns, and its only road runs through Nereras. The Cairn Accord, Holo, Tirlan, King Smash and the road are absent.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Hirolon is the giants' ring: 10 states, seat Torunalos, about 20,000 giants, sovereign and in the Oath. High Chief Oronas of the Cairn-Keepers is the eldest who can still lift the Eldest Cairn's capstone.

- The giants were here before any chronicle and remember the First Men. Eronola swore to Aen on their stone, and the Cairn Accord binds them and Aenor. Each new reign of Aenor's crown must renew it.
- Nereras keeps the only road into the ring, by the giants' leave. Dolsul's wardens guard the eastern gap against King Smash's trolls in the Grano bowl, whom the giants tolerate because he keeps the passes shut.
- Tirlan's small folk feed the giants and live under their protection. Holo is a family-hold inside the ring that will not lift the capstone for the High Chief.
- History: the giants watch. When the dark returns they remember what it was. In the war they come down from the ring once, for the dead of the First Men's battlefields that Zol's power raises. In the Fifth Age they ask the new crown to swear the Accord again.

**The first real choice:** which crown the giants accept as the Accord's partner after Aenor breaks: the crown that holds Parim, the heir, or none (the road closed).

## 2. Lore basis

| Element | Status |
| --- | --- |
| The giants remember the First Men; the Eldest Cairn; Eronola's oath on their stone; the Cairn Accord | owner ruling of 24 October 2026; chapter canon |
| Giants rough, primitive and varied | answers 261, 280 |
| Tirlan's small folk under the giants' protection; King Smash's Grano bowl; Nereras's road; Dolsul's gap | chapter canon; answer 238; ruling 4 |
| The capstone's lifting, Holo, the Cairns of Memory, the giants' one descent, the Ring Restored, every focus and number | **proposed** |

## 3. Hirolon's own mechanics

### 3.1 The Cairn Accord (unique, proposed)

- **The Accord** is a treaty-stone (the giants' system) with the realm that holds Parim, renewed at each new reign.
- **Renewal:** when a new ruler takes Parim's throne, Hirolon's event asks for the renewal. Renewed: the giants guard the west (a guarantee of the partner's western border), and Nereras's road stays open. Not renewed within a year: the road closes (3.3), and the partner's opinion falls.
- **After the fall:** the giants choose the Accord's partner (the dividing choice): the crown that holds Parim, the heir, or none.
- **Breaking the Accord** (the partner's war on Hirolon or one of its protectorates) is a broken treaty-stone: the giants' war (`zin_pp_giants_stone`).

### 3.2 The Capstone (unique, proposed)

- **The High Chief** holds his seat while he can lift the Eldest Cairn's capstone. Each decade, or when the High Chief is wounded in war, *The Capstone* fires: he lifts it (the giants' name +10), or a younger chief lifts it (a new ruler), or no one can (*The Long Sleep Comes*, the giants' mission, begins).
- **Holo's dale:** Holo's family will not lift the capstone for the High Chief. Its giants fight for Hirolon only if the High Chief comes to the dale himself (an event, once per war).

### 3.3 The Giants' Road (shared with Nereras, proposed)

The road through Nereras is the only way from Aenor into the ring. Open, it carries trade and the Accord's partner's envoys. Closed, it is a weapon: Nereras's lords lose their charter's income, and any army entering the ring without the giants' leave fights in the mountains at a heavy penalty.

### 3.4 The Cairns of Memory (unique, proposed)

Missions in the ring's cairns that recover the First Men's lore (each 180 days): research toward the warfare spec's First Men categories, and on the third cairn, the knowledge of the First Men's battlefields (where Zol's power will raise the dead).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Cairn Accord (block A) | The Accord with each crown | The crown that holds Parim, the heir, or none | The Accord renewed with three crowns in turn; the road open or closed |
| R2 The Ring Restored (block R) | Holo and the Grano back in one ring | By marriage, by treaty with Smash, or by contest | Holo joined; the Grano by treaty; the Ring Restored |
| R3 The Protected (block T) | Tirlan, Nereras and Dolsul | — | The protectorates as subjects; the road's robbers dealt with |
| R4 The First Men's Dead (block D) | The giants come down once | Come down, or keep the ring | The battlefields' dead put back in the ground |
| R5 The Long Memory (block M) | The cairns and the capstone | — | The Cairns of Memory; the capstone's succession |
| R6 The Accord Renewed (block F, Fifth Age) | The new crown asked | Swear or refuse | The road for the age |

## 5. Every way Hirolon grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A family-hold joined | Holo (1 state), by a marriage of giants or the High Chief's visit | *The Dale Apart* |
| A bowl by treaty | the Grano (King Smash's two states, Krokkum), by a treaty-stone and Smash's gift, or after Smash's death by his heir's choice | *Smash's Ring* |
| Protectorates as subjects | Tirlan (small folk), Nereras (the road-wardens, after Aenor breaks), Dolsul (the spear-wardens) | block T |
| A contest of stones | a border state of a neighbour without a treaty-stone (the giants' system) | the giants' system |
| The empty heights | wild mountain states beside the ring (the giants' *Climb the Empty Heights*) | *The Empty Heights* |
| Formable | the Ring Restored (Hirolon with Holo and the Grano as one ring) | *The Ring Restored* |

## 6. Conflicts short of war

`middle_cairn_accord` (the road closed, the Accord withheld); `middle_giants_road` (Grant's robbery on the road; tolls to robbers; a border war); Holo's family feud; King Smash's ring (envoys turned to stone); the capstone's succession.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The giants' system (`giants.md`) | the Accord is a treaty-stone (`zin_pp_giants_stone_set`); `zin_pp_giants_add_name` (the capstone, the contests); `zin_pp_giants_hire_open` (the giants' hands hired by the Accord's partner); `zin_pp_giants_contest_open`. **Request to the peoples' lane:** the giants' moot (`zin_pp_giants_moot_open`) for Hirolon should be the capstone's succession (3.2). |
| Aenor's reigns and the fall | the renewal at each new reign; the partner chosen after the fall |
| The Oak Oath | Hirolon is asked as a witness; the heir as the Accord's partner |
| Zol's dead (CP 16 to CP 21) | the First Men's battlefields raised; the giants' one descent |
| Krokkum (King Smash), Grant, Nereras, Dolsul, Tirlan, Holo | blocks R and T |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_einar_heeded` | `the_heir_of_aen` | the Afrit and company decisions, the West's grudge drift and Gunwyn's tree |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Accord asked of the new crown:** the giants ask Einar's Aenor (or whoever holds Parim) to swear the Accord again. Sworn: the road is open for the age. Refused: the road closes, and Nereras must choose between the crown and the giants.
- **King Smash's old age:** his heir's question; the Grano may join the ring by the heir's choice.
- **The Homeward Ship:** Tirlan sends a ship north to look for its lost homeland (an event chain left open); the giants pay for it.
- **Instead:** a ring that sleeps (the capstone not lifted) closes for the age.

## 9. AI

- **Historical:** the Accord renewed with the Golden King; the capstone kept; Tirlan's granaries; the road open; after the fall, the heir as the Accord's partner; the giants come down once after CP 16; the Accord sworn with the new crown.
- **Never under HISTORICAL:** a contest of stones against an Oath realm; the Grano by contest; the road closed to the heir.
- **Factors:** the giants' name; the Accord's renewal clock; Zol's raised battlefields; Holo's opinion.
- **Scenarios:** S1 historical start; S2 a new reign (the renewal); S3 the fall (the partner chosen); S4 CP 16 to 21 (the descent); S5 free play, the Ring Restored; S6 Fifth Age, the Accord asked.

## 10. The tree, focus by focus

### A. The Cairn Accord

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lake_council | The Cairn Accord (renamed) | — | 35 | Opens *The Cairn Accord* (3.1): the Accord as a treaty-stone with Aenor; the renewal clock shown. | mechanic |
| eronolas_oath | Eronola's Oath (new) | the_lake_council | 35 | Eronola's oath remembered: the Accord's partner's opinion +20; Hirolon's guarantee of its western border. | diplomacy |
| hands_for_the_accord | Hands for the Accord (new) | eronolas_oath | 35 | The giants' hands hired by the Accord's partner at half price (`zin_pp_giants_hire_open`). | unlock, diplomacy |
| the_accords_guard | The Accord's Guard (new) | hands_for_the_accord | 35 | A giant garrison on the partner's western passes: a guarantee made a standing force (an expeditionary giant company in the partner's border states while the Accord holds). | diplomacy |
| the_partner_chosen | The Accord's Partner (new) | the_lake_council; available: Aenor's fall at stage III or a new reign | 14 | Opens the dividing choice. | event |
| the_crown_that_holds_parim | The Crown That Holds Parim (new) | the_partner_chosen; excl the_heir_of_aen, no_partner | 35 | The Accord renewed with whoever holds Parim (the Kingdom of Light included). | diplomacy |
| the_heir_of_aen | The Heir of Aen (new) | the_partner_chosen; excl the other two; available: `zin_einar_named` | 35 | Historical. The Accord sworn with the heir's host; the giants witness the Oak Oath. | diplomacy |
| no_partner | No Partner (new) | the_partner_chosen; excl the other two | 35 | The road closed to every crown (3.3); the giants' name +10; Nereras's charter in question. | identity |

### R. The Ring Restored

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| council_of_stone | The Ring (renamed) | — | 35 | The ring's old reach shown: claims (not pressed) on Holo and the Grano. | map |
| the_dale_apart | The Dale Apart (new) | council_of_stone; excl a_giants_marriage | 35 | The High Chief comes to Holo's dale himself (3.2): Holo fights for Hirolon in every war; its Dale-Mother's opinion +30. | diplomacy |
| a_giants_marriage | A Marriage of Giants (new) | council_of_stone; excl the_dale_apart | 70 | A marriage of the Cairn-Keepers and Holo's family: Holo joined (annexed by its consent). | map |
| smashs_ring | Smash's Ring (new) | council_of_stone | 35 | A treaty-stone with King Smash, sealed by a gift he likes (an event): the Grano's passes kept shut for both; Smash's word that the ring may have the bowl when he is gone. | diplomacy |
| contest_at_the_stone | The Contest at the Boundary Stone (new) | council_of_stone | 35 | *Call a Contest of Stones* (the giants' system) opened against neighbours without a treaty-stone; a won contest moves a border state by its word. | unlock, map |
| the_grano_by_treaty | The Grano by Treaty (new) | smashs_ring; available: Smash dead or his heir's choice | 70 | The Grano joined by the heir's choice (annexed), or kept apart as a sworn vassal. | map |
| the_ring_restored | The Ring Restored (new) | the_grano_by_treaty and (the_dale_apart \| a_giants_marriage); available: Holo and the Grano owned or vassals | 70 | Unlocks the formable *The Ring Restored*. | identity, unlock |

### T. The Protected

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| chiefs_of_the_shore | Giant Granaries (renamed) | — | 35 | Tirlan's harvest feeds the giants: a good harvest raises the giants' name; a bad one starts *The Long Sleep Comes* sooner. Tirlan's protection made a subject tie. | map, mechanic |
| the_spear_vigil | The Spear Vigil (new) | chiefs_of_the_shore | 35 | Dolsul's wardens under the Accord: Dolsul a protectorate (a subject) and its gap's watch shared. | map |
| the_roads_wardens | The Road-Wardens (new) | the_spear_vigil; available: Aenor's fall at stage III | 35 | Nereras's lords choose the giants over the crown: Nereras a protectorate (a subject), its charter kept. | map |
| grant_answered | Grant Answered (new) | the_spear_vigil | 35 | Grant's road robbery: paid off (a tribute; the robbery ends), driven back by a border war, or given back to Smash. | map, diplomacy |
| the_homeward_ship | The Homeward Ship (new) | chiefs_of_the_shore | 35 | Tirlan's question of its homeland: the giants pay for a ship (the chain begins in the Fifth Age); Tirlan's opinion +25. | event |

### D. The First Men's Dead

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_giants_wake | The Battlefields Stir (renamed) | — (available: `zin_zol_rising`) | 35 | The First Men's battlefields named (3.4): the dead's rising there shown. | event |
| come_down_once | Come Down Once (new) | the_giants_wake; excl keep_the_ring | 35 | Historical. The giants descend: a giant expeditionary force for the war against the dead, once in the age; military access from the Accord's partner. | diplomacy, mechanic |
| keep_the_ring | Keep the Ring (new) | the_giants_wake; excl come_down_once | 35 | The ring shut: no giant leaves; the ring's states cannot be entered by the dead or the living. | identity |
| stones_against_the_dead | Stones Against the Dead | come_down_once | 35 | The cairns raised over the battlefields: each battlefield state the giants hold has its dead laid back (the dead's divisions there disband). | map, mechanic |
| the_giants_return | The Giants Return (new) | stones_against_the_dead | 35 | The ring closes again after the war: the giants' name +20; the Accord's partner's opinion +30. | diplomacy |

### M. The Long Memory

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_long_memory | The Cairns of Memory (renamed) | — | 35 | Opens the Cairns of Memory missions (3.4). | mission, unlock |
| the_capstone | The Capstone (new) | the_long_memory | 35 | Opens *The Capstone* (3.2). | mechanic |
| the_first_men_remembered | The First Men Remembered | the_long_memory | 35 | The third cairn's knowledge shared with the Accord's partner: its scholars' proof of the First Men's lines (the heir's *Proof of Blood* easier). | diplomacy |
| the_empty_heights | The Empty Heights (new) | the_capstone | 35 | *Climb the Empty Heights* (the giants' system) at name 30, not 40. | unlock |
| cairns_for_every_promise | Cairns for Every Promise (new) | the_capstone | 35 | Treaty-stones set with every neighbour at opinion 25 or more (`zin_pp_giants_stone_set`): twenty years' non-aggression and trade each. | diplomacy |
| the_eldest_cairn | The Eldest Cairn (K64, kept as it is) | the_long_memory | 70 | The deep past branch adopted by the owner (K64): `zin_deep_open_eldest_cairn` (Hirolon keeps the Stone of the Three Keepings; seekers may *Ask the Cairn-Keepers*). | mechanic, unlock |
| stone_for_stone | Stone for Stone (K64, kept) | the_eldest_cairn | 70 | `zin_deep_cairn_terms`: the Cairn-Oath's terms set for seekers. | diplomacy |
| speak_the_count | Speak the Count (K64, kept) | stone_for_stone; excl keep_the_silence | 70 | `zin_deep_speak_count`: the giants tell the count; the Two Counts possible for a seeker who also holds the Cord. | event |
| keep_the_silence | Keep the Silence (K64, kept) | stone_for_stone; excl speak_the_count | 70 | `zin_deep_keep_silence`: the Two Counts become impossible. | identity |

### F. The Accord Renewed (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_accord_asked | The Accord Asked of the New Crown | — | 35 | The new crown's answer: sworn (the road open for the age, Nereras's charter renewed) or refused (the road closed; Nereras's choice). | diplomacy |
| smashs_heir | Smash's Heir | the_accord_asked; available: Smash dead | 35 | The Grano's heir's question answered (*The Grano by Treaty* if not yet taken). | map |
| the_ring_for_the_age | The Ring for the Age | the_accord_asked | 35 | Every treaty-stone set again for the age; the giants' name +20. | diplomacy |

**Total:** 8 (A) + 7 (R) + 5 (T) + 5 (D) + 9 (M) + 3 (F) = **37** focuses against 36. Hirolon is 20,000 giants in a ring with one road; its depth is in its neighbours, its stones and one great descent.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Close the Giants' Road* | the_lake_council | the road open | 25 PP | 3.3 | 180 d | when the Accord lapses |
| *Open the Giants' Road* | the_lake_council | closed | none | 3.3 | 30 d | on renewal |
| *Visit the Dale* | the_dale_apart | at war | 25 PP | Holo fights for Hirolon this war | once per war | always |
| the giants' system's decisions | as `giants.md` | | | | | |

**Missions:** the Cairns of Memory (three); *The Long Sleep Comes* (the giants' system); *The Accord's Year* (renew within a year of a new reign).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| A | 8 | 100% | 0 | 0 | 0 | 0 | 1 | 2 |
| R | 7 | 100% | Holo, the Grano | contested border states | 0 | the Grano (vassal) | 1 formable | 1 |
| T | 5 | 100% | 0 | 0 | a robbers' border war | Tirlan, Dolsul, Nereras | 0 | 0 |
| D | 5 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| M | 9 | 100% | 0 | 0 | 0 | 0 | 1 | 3 missions |
| F | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

A at columns 0 to 6, R at 8 to 12, T at 14 to 18, D at 20 to 23, M at 25 to 29; F in its own band under A. About 30 columns by 8 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the lake council's chiefs of the shore and law of the lake, the lake and quarry route (boats, quarries, stone roads, trade with Novez, a rich shore), the giant host's hurlers, mauls, stride, shields and war chiefs (spirits and experience), the old charter's levies. Kept by key: `the_lake_council`, `council_of_stone`, `chiefs_of_the_shore`, `the_long_memory`, `the_first_men_remembered`, `the_giants_wake`, `stones_against_the_dead`, and the K64 branch unchanged (`the_eldest_cairn`, `stone_for_stone`, `speak_the_count`, `keep_the_silence`).

## 15. Achievement hooks

*The Capstone Lifted*: renew the Accord with three crowns in turn (hard). *One Ring of Stone*: form the Ring Restored (very hard). *Come Down Once*: lay the dead of three First Men's battlefields back (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Should the tree's id become `hirolon`?** **Lead decision (recommended):** yes, as Gunwyn's: the realm is Hirolon, and every reference (the compiler, the tests, the art cells, the localisation keys) is migrated in the same change.

## 17. Asset needs

Focus badges paused. Decision icons: Close and Open the Giants' Road, Visit the Dale. Event pictures: The Capstone; The Accord's Partner; Smash's Ring; Come Down Once; Stones Against the Dead.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/hirolon.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

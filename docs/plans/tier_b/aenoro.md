# Aenoro: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Aenoro) and the realm file `docs/world/realms/middle_lands.md` §1.1, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 12 and 15 (Aenor Isle is Aenoro, part of the Middle Lands; the old label "Asgard" is a real-myth name and is not used); K128 (a crown land under a Warden, five Isle Houses of the Low Country's Water clan, the Tide-Moot); K64, the deep past (Aenoro, the deep past's Orohaf, keeps the Tide of the Three Keepings, `docs/specs/04_mechanics/deep_past.md` §3.1); the Western Crossing (the isle first, CP 13); Aenor's approved plan (the Mantle's *Hear the Tide-Moot*; Aenoro released whole in the fall).

**Base material:** the realm file (Aenoro, Corduma, Merandor); the current tree `common/national_focus/zin_regional_asgard.txt` and its spec (`docs/specs/05_focus_trees/regional/middle_lands.md` §11, with the deep past branch *The Tide-Chambers*); the Western Crossing spec (§7, the landing; `zin_asgard_harbours_barred`); the deep past spec; the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_asgard`: 38 focuses in five routes (the isle houses 42%, harbours 0%, the sea watch 0%, crown and isle 0%, the western sails 33%): about 18% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**The deep past (K64) stays as it is.** The owner adopted the branch *The Tide-Chambers* (five focuses, from *The Tide-Chambers Opened* to *The Mound at Low Water*): Aenoro keeps the Tide, and its Queens' Rite gives the Tide to Aenor or to the Orran heirs. This plan keeps those focuses, conditions and effects, and their parent *One Isle, One Queen*.

**Corrections to the current tree.** Its id and file are "asgard", the real-myth label the canon replaced (answer 15); the rework recommends the id `aenoro` (question 1). It plays the isle as a harbour-and-fleet realm (fishing fleets, shipwrights, warehouses, lighthouses), and the Tide-Moot, Aen's shrine and the isle's choice of master are thin. The tree also assumes a free isle from the start; under K128 Aenoro is a crown land released in the fall, so the tree opens at its release.

---

## 1. What the tree is for

**The problem at its release.** Aenoro is Aen's isle off the Middle Lands' west coast, released whole in the fall: seat Suvaira, five Isle Houses of the Low Country's Water clan under a Tide-Moot, Aen's shrine at the harbour.

- Each house holds one land of the isle. The speaker is chosen with the eldest house's steering-oar at the turn of the tide, and a house slighted takes its land's levies out of the moot.
- Pilgrims come to Aen's shrine from every crown.
- History: it follows the heir, because Einar is Aen's grandson; it is released whole in the fall; the West's Crossing lands on the isle first (CP 13); in the Fifth Age it asks for the right to keep Aen's shrine apart from every crown, as Sevaron keeps its hill.

**The first real choice:** whom the Tide-Moot's speaker holds the steering-oar for: the heir, the crown that holds Parim, or the isle alone.

**If the tree loads early.** If the build has Aenoro on the map before the fall, the fall-dependent focuses wait on its release flag and the tree's first block plays the Warden's isle under Aenor.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Aenoro is Aen's isle; five Isle Houses of the Water clan; the Tide-Moot; a crown land released in the fall | owner (K128; answers 12, 15) |
| Aenoro keeps the Tide; the Tide-Chambers; the Queens' Rite; the dive at the Mothers' Mound | owner-adopted (K64), implemented |
| The West lands on the isle first | Western Crossing spec (historical) |
| The steering-oar, the slighted house, the shrine apart, the Isle of the Heir, every new focus and number | **proposed** |

## 3. Aenoro's own mechanics

### 3.1 The Tide-Moot (unique, proposed)

- **Five houses, five lands:** each Isle House holds one land (a state) and has a standing (0 to 100).
- **The speaker:** chosen at the turn of the tide (an event each spring and on a speaker's death) with the eldest house's steering-oar. The house that holds the oar has the speaker's voice; the other four may each be slighted by a choice.
- **A slighted house** takes its land's levies out of the moot (that state's manpower and its naval base's ships unavailable) until it is answered (*Answer the House*, 25 PP and its grievance met).
- **The speaker's oar** sets the dividing choice (the heir, the crown or the isle); a speaker who breaks the oar's choice is unseated at the next tide.

### 3.2 Aen's Shrine (unique, proposed)

- **Pilgrims:** each crown of men with opinion of Aenoro above 0 sends pilgrims yearly: political power and their opinion +5.
- **Desecration:** a realm whose army takes the shrine's state, or whose agent harms the shrine, is hated by every pilgrim crown (opinion −50 for a decade).
- **The shrine apart** (a later focus and the Fifth Age): no crown may hold the shrine's state; it is guaranteed by every pilgrim crown.

### 3.3 The Isle First (with the Western Crossing, proposed)

- **Bar the harbours** (the existing focus, `zin_asgard_harbours_barred`): the West's first sailing cannot make for the isle.
- **The banks** (deep past §3.1.10): with the low fields charted, a share of the West's lift runs aground unless island pilots sail with the host; Aenoro may lend its pilots (to the West for gold) or withhold them.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Tide-Moot (block T) | Five houses and a speaker | The oar for the heir, the crown or the isle | The houses held; One Isle, One Queen; the Tide-Realm |
| R2 The Tide-Chambers (block K, K64) | The Tide of the Three Keepings | the Queens' Rite (to Aenor or the Orran heirs) | the dive; the Mound at Low Water in the isle's own name |
| R3 Aen's Shrine (block S) | The shrine of every crown | — | Pilgrims; the shrine apart |
| R4 The Isle First (block W) | The West's landing | Bar the harbours, or lend the pilots | The isle held or the West's gold; the landing's terms |
| R5 The Isle of the Heir (block H) | The heir's house at Aen's harbour | — | The heir's seat; the Isle of the Heir |
| R6 The Shrine for the Age (block F, Fifth Age) | The shrine kept apart | — | The shrine guaranteed; the isle as the first stop of Erdae's and the West's ships |

## 5. Every way Aenoro grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Release whole | the isle's five lands at the fall | the fall (Aenor's plan) |
| A guarantee by pilgrims | every crown that sends pilgrims | *The Shrine Apart* |
| A seat of the heir | the heir's house at Suvaira (a privileged crown land of Einar's Aenor, or the isle crowned as the heir's own seat) | *The Isle of the Heir* |
| The Mantle by sea | Aenoro Mantled back into a remade Aenor by its own law (Aenor's *Hear the Tide-Moot*) | *The Oar for the Crown* |
| Formables | the Tide-Realm of Aenoro (free under the Tide-Moot); the Isle of the Heir | blocks T, H |

## 6. Conflicts short of war

The houses' slights and grievances; the speaker unseated; the West's landing and the pilots' price; the shrine desecrated or kept; the deep past's keepings asked and given.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The deep past (K64) | the K64 branch unchanged; *Ask the Isle Houses* answered by Aenoro; *Words with the Tide-Queens* from Corduma; the dive |
| The Fall of Aenor and the Mantle | the release; *Hear the Tide-Moot* (Mantle-right +50, +100 for the heir) |
| The Western Crossing | the isle first; the harbours barred; the banks and the pilots |
| The Oak Oath | the oar for the heir: sworn at the moot |
| Corduma's tree | the Tide and the Cord |
| Peoples: men, Courts and Fealty (sea variant) | `zin_pp_men_add_fealty` (the houses' standing, read per house); `zin_pp_men_marque_open` (the houses' ships against the West's lift). **Request to the peoples' lane:** Aenoro's Great Court is the Tide-Moot (3.1). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The shrine apart:** the isle asks the League for the right to keep Aen's shrine apart from every crown; granted, the shrine's state is guaranteed by every signer.
- **The first harbour:** the isle as the first stop of Erdae's ships (F16) and of the West's trade after the Settlement.
- **Instead:** an isle Mantled back into Aenor keeps its Tide-Moot as a charter; an isle that was the West's beachhead keeps a grudge and a western garrison's graves.

## 9. AI

- **Historical:** the Tide-Moot; the oar for the heir; the harbours barred against the West only if the West's landing is known (otherwise the isle is the first landing, as history has it); the shrine's pilgrims; the K64 branch by its own weights; the Isle of the Heir; the shrine apart.
- **Never under HISTORICAL:** the oar for the Kingdom of Light; the pilots lent to the West.
- **Factors:** the houses' standings; the West's resolve and fleet; Einar's Regard.
- **Scenarios:** S1 the release; S2 the West's first sailing (CP 13); S3 the Oak Oath; S4 Fifth Age, the shrine.

## 10. The tree, focus by focus

### T. The Tide-Moot

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_isle_houses | The Tide-Moot (renamed) | — | 35 | Opens *The Tide-Moot* (3.1). | mechanic |
| the_four_houses | The Five Houses (renamed) | the_isle_houses | 35 | Each house's grievance heard (an event chain of 2): *Answer the House* unlocked. | event, unlock |
| the_steering_oar | The Steering-Oar (new) | the_isle_houses | 14 | Opens the dividing choice. | event |
| the_oar_for_the_heir | The Oar for the Heir (new) | the_steering_oar; excl the_oar_for_the_crown, the_oar_for_the_isle; available: `zin_einar_named` | 35 | Historical. The isle follows the heir: the Oak Oath sworn at once; Regard +15. | diplomacy |
| the_oar_for_the_crown | The Oar for the Crown (new) | the_steering_oar; excl the other two | 35 | The isle hears the crown that holds Parim: Mantle-right +50 by *Hear the Tide-Moot*; a charter of the Tide-Moot under that crown. | diplomacy, map |
| the_oar_for_the_isle | The Oar for the Isle (new) | the_steering_oar; excl the other two | 35 | The isle alone: no subject offer accepted; the houses' standing +10. | identity |
| one_isle_one_queen | One Isle, One Queen (kept) | the_four_houses | 70 | The speaker chosen for life by the five houses: no slight for ten years; the K64 branch hangs here. | identity |
| the_tide_realm | The Tide-Realm (new) | one_isle_one_queen \| the_oar_for_the_isle | 70 | Unlocks the formable *The Tide-Realm of Aenoro* (free under the Tide-Moot). | identity, unlock |

### K. The Tide-Chambers (K64, kept as it is)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_tide_chambers_opened | The Tide-Chambers Opened | one_isle_one_queen | 70 | `zin_deep_open_tide_chambers`: the Low Country's category opens for the isle as keeper and seeker. | mechanic, unlock |
| nets_of_field_stone_kept | Nets of Field-Stone Kept | the_tide_chambers_opened | 70 | `zin_deep_nets_kept`: the nets bring up field-stones (`zin_deep.1`, `.2`). | event |
| the_queens_rite | The Queens' Rite | the_tide_chambers_opened | 70 | `zin_deep_queens_rite`: the Tide given to Aenor or to the Orran heirs (`zin_deep.40`, `.41`). | diplomacy |
| divers_of_borrak | Divers of Borrak | nets_of_field_stone_kept and the_queens_rite | 70 | `zin_deep_divers_of_borrak`; a naval base at the capital (the dive's harbour). | mechanic |
| the_mound_at_low_water | The Mound at Low Water | divers_of_borrak; available: the isle keeps the Tide | 105 | `zin_deep_mound_own_name`: the dive at the Mothers' Mound open to the isle in its own name. | unlock |

### S. Aen's Shrine

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| chapels_by_the_harbour | Aen's Shrine (renamed) | — | 35 | Opens *Aen's Shrine* (3.2): the pilgrims. | mechanic |
| the_pilgrim_road | The Pilgrim Road (new) | chapels_by_the_harbour | 35 | Pilgrims from every crown above 0 opinion: their opinion +5 a year more; the shrine's state's supply and harbour. | diplomacy |
| the_shrine_kept | The Shrine Kept (new) | the_pilgrim_road | 35 | Desecration's price doubled (3.2); the Lamp's turning of the temples cannot touch the shrine. | mechanic |
| the_shrine_apart | The Shrine Apart (new) | the_shrine_kept | 70 | Guarantees from every pilgrim crown; no crown may hold the shrine's state (it is demilitarised). | diplomacy, map |

### W. The Isle First

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_sea_watch | The Sea Watch (kept) | — | 35 | The isle's watch on the western sea: the West's fleet seen 30 days before its sailing (an event). | mechanic |
| bar_the_harbours | Bar the Harbours (kept) | the_sea_watch; excl the_pilots_price | 35 | `zin_asgard_harbours_barred` (3.3): the West's first sailing cannot make for the isle. | map |
| the_pilots_price | The Pilots' Price (new) | the_sea_watch; excl bar_the_harbours | 35 | The isle's pilots lent to the West for gold: the banks do not ground the lift; the West's opinion +30; the heir's Regard −15. | diplomacy |
| the_isle_rises | The Isle Rises (kept) | bar_the_harbours \| the_pilots_price; available: the isle occupied | 35 | Unlocks *Raise the Houses* (resistance in an occupied isle state; the occupier's compliance −). | unlock |
| spare_the_isle | Terms for the Isle (renamed) | the_isle_rises | 35 | Terms with the West's leader: the isle spared (no garrison) for the pilots and the harbour, or the houses' war at sea (the marque). | diplomacy |
| the_isle_rebuilt | The Isle Rebuilt (kept) | spare_the_isle; available: the isle free | 35 | Every house's land returned to it; a slighted house's grievance cleared. | mechanic |

### H. The Isle of the Heir

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| harbours_for_the_heir | Harbours for the Heir (kept) | the_oar_for_the_heir | 35 | The heir's host given the isle's harbours (access and a supply hub at Suvaira). | diplomacy |
| aens_grandson | Aen's Grandson (new) | harbours_for_the_heir; available: `zin_einar_named` | 35 | The shrine's keepers acknowledge the heir's blood: *Proof of Blood* easier everywhere; Regard +10 with every pilgrim crown. | diplomacy |
| the_isle_of_the_heir | The Isle of the Heir (new) | aens_grandson; available: `zin_einar_crowned` | 70 | Unlocks the formable *The Isle of the Heir*: the heir's house takes its seat at Suvaira (a privileged crown land with the Tide-Moot as its charter). | identity, unlock |

### F. The Shrine for the Age (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_shrine_asked | The Shrine Asked of the League | — | 35 | The League's answer: the shrine apart for the age (a guarantee by every signer). | diplomacy |
| the_first_harbour | The First Harbour | the_shrine_asked | 35 | Erdae's ships call at Suvaira first (F16): trade and the first envoys' events. | diplomacy |
| the_tide_moot_charter | The Tide-Moot's Charter | the_shrine_asked | 35 | The Tide-Moot written into the isle's charter under any crown: the houses' standing +10; no slight for the age. | identity |

**Total:** 8 (T) + 5 (K) + 4 (S) + 6 (W) + 3 (H) + 3 (F) = **29** focuses against 38. Aenoro is a small isle that appears only in the fall, and five of its focuses are the owner's K64 branch; filling it to 35 would mean harbour buildings again (question 2).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Answer the House* | the_four_houses | a slighted house | 25 PP | 3.1 | 90 d | always |
| *Raise the Houses* | the_isle_rises | an isle state occupied | 25 PP | resistance; compliance − | 60 d per state | always |
| the deep past's keepers' decisions (*Ask the Isle Houses*) | K64 | | | | | |

**Missions:** *The Turn of the Tide* (a speaker every house accepts: no slight for five years).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| T | 8 | 100% | 0 | 0 | 0 | 0 | 3 | 1 |
| K (K64) | 5 | 100% | 0 | 0 | 0 | 0 | 0 | the deep past's |
| S | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| W | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| H | 3 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| F | 3 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |

## 13. Layout intent

T at columns 0 to 6 with K under *One Isle, One Queen* (rows 4 to 8), S at 8 to 10, W at 12 to 15, H at 17 to 18; F in its own band under S and W. About 19 columns by 9 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the first port, the queen's peace, the house ledgers, the harbours, fishing fleets, shipwrights, western lanes, charts, galleys, warehouses, the isle fleet, lighthouses, the western beacons, sea soldiers, harbour chains, the isle garrison, the isle stands (buildings and spirits), crown and isle's ships for the king's fleet, the charter confirmed and isle lords at Parim (merged into the oar), the loyal isle, the western sails. Kept by key: `the_isle_houses`, `the_four_houses`, `chapels_by_the_harbour`, `one_isle_one_queen`, `the_sea_watch`, `bar_the_harbours`, `spare_the_isle`, `the_isle_rises`, `harbours_for_the_heir`, `the_isle_rebuilt`, and the K64 branch unchanged.

## 15. Achievement hooks

*At the Turn of the Tide*: choose a speaker every house accepts (hard). *The Shrine Kept*: keep Aen's shrine free and undesecrated through the war (hard). *The Mound at Low Water*: raise the Mothers' Stone in the isle's own name (very hard; the deep past's deed).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers. On size the lead cites the owner's own rule (answer 273: size is never a goal).

1. **Should the tree's id become `aenoro`?** **Lead decision (recommended):** yes; "Asgard" is the real-myth label the canon dropped (answer 15). Every reference (the compiler, the tests, the art cells, the localisation keys) is migrated in the same change, as for Gunwyn; the deep past's flag names (`zin_asgard_harbours_barred`) are internal and may stay.
2. **Should Aenoro's tree stay below the tier B floor?** **Lead decision (recommended):** yes, 29 focuses, of which five are K64's.

## 17. Asset needs

Focus badges paused. Decision icons: Answer the House, Raise the Houses. Event pictures: The Steering-Oar; The Five Houses; Aen's Shrine; The West's Sails; The Isle of the Heir.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/aenoro.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

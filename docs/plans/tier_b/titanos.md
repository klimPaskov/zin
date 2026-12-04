# Titanos: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Titanos) and the realm file `docs/world/realms/cold_lands.md` §9, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 116 and 158 (the name Titanos; Nivaros is the giants' own word for their heights); answers 261 and 280 (giants are rough, primitive and varied, each unlike the next); answer 168 (the white dead are not Zol's); K64 (the Snow's Long Breath, adopted 25 October 2026, kept unchanged); K68 (the first Frost-King's stone maul); the peoples' spec `giants.md` (the Stones), which owns the giants' system; the Cold Lands mechanic spec `docs/specs/04_mechanics/cold_lands.md` §4 (Coldor's pact with the giants, `zin_cold.52`).

**Base material:** the realm file (Titanos, Oraunos, Essenus, Goerlon); the conflicts `cold_lands_herd_toll`, `cold_lands_thaw_finds`; the current tree `common/national_focus/zin_regional_titanos.txt` (tag `NIV`) and its K64 branch in `docs/specs/05_focus_trees/regional/cold_lands.md` (Titanos, "Deep past branch (K64)").

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_titanos`: 31 focuses in six routes (the Frost-King's hall 20%, the toll roads 20%, the envoys in the snow 25%, the giants' host 0%, the snow's edge 25%, the dark wakes 50%): about 22% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

**Titanos on 1 Thaw 4A 1748** is the ice giants of the far north-west heights, whom the men of the north call titans: 4 states, about 3,000, free and neutral. Frost-King Oruunvalas rules from Xitore, the seat the first Frost-King broke out of the glacier with a stone maul; the cairn-keepers choose the Frost-King. They are rough, primitive and varied giants, matted, scarred and grimed. They toll the herd roads, and Essenus has paid the toll for all the herders since the toll-peace of about 2A 1300. They keep cairns that nobody outside counts, and they say the snow breathes in and out over the ages.

- History: Titanos tolls the herd roads; Coldor's envoys reach for the Giants' Toll and, on the historical course, Giants on the Passes by 4A 1754. In the Fifth Age the white dead walk off their field in the Giving Ice's years, the giants come down to the field for the first time in a thousand years, and the herders learn what the cairns were for.

**The first real choice:** the toll as a tribute (a pact with Coldor), or as a law of the heights refused to every crown.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The ice giants of Titanos; Nivaros their word for their heights | owner (answers 116, 158) |
| Rough, primitive and varied giants | owner (answers 261, 280) |
| The first Frost-King's maul; the Cairn-Faith; the Snow's Long Breath | owner (K68, K64) |
| The herd-road toll and the toll-peace with the herders | chapter canon |
| Giants on the Passes by 4A 1754 | mechanic spec |
| The Herd-Road Toll and the Cairn Count as mechanics, the Council of Three Heights, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Herd-Road Toll (proposed)

Each Deepwinter every herd realm whose roads cross Titanos's heights (Essenus for the herders; Kvittumm, Etoses and Gaadon through Essenus) pays in meat, iron or song (an event at the payer: food and manpower, steel, or the giants' name +5). Refused, the road closes: the payer's herd states lose supply for the winter, and Titanos gains a contest (`zin_pp_giants_contest_open`) against it. A toll raised past the herders' means is the `cold_lands_herd_toll` quarrel, settled by a contest of stones at the boundary, which the herders' champion may win.

### 3.2 The Cairn Count (proposed)

The cairns are a hidden count (the player sees only "the cairns are whole" or "the cairns are troubled"). Each find dug by Goerlon's finders or an ice-walk near Titanos's states troubles a cairn (the giants' name −5, Goerlon's opinion −20); each cairn rebuilt (*Raise the Cairn*) heals it. In the Fifth Age the count decides how far the white dead walk (3.3).

### 3.3 Down to the Field (Fifth Age, proposed)

When the white dead walk off their field in the Giving Ice's years, Titanos may come down: the giants' host spawned beside the field for a year; every whole cairn is a holding line the white dead cannot pass. The herders learn what the cairns were for: the herd realms' opinion of Titanos +30, and the toll is paid gladly for a generation.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Frost-King's Hall (block H) | The cairn-keepers and the moot of the high snows | — | The Frost-King chosen; the K64 branch |
| R2 The Toll Kept (block T) | The herd roads pay | Tribute or Law of the Heights | The toll; contests; Coldor's pact or none |
| R3 The Cairn-Faith (block C) | The cairns undisturbed | — | The Cairn Count; the finders turned out |
| R4 The Kin of the Heights (block K) | Oraunos and the Tiruun | — | Kinship; the Council of Three Heights |
| R5 Down to the Field (block F, Fifth Age) | The white dead walk | — | The giants come down; the cairn-lands raised |

## 5. Every way Titanos grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| By toll | the herd roads (Essenus's heights become Titanos's toll states) | *The Herd-Road Toll* |
| By contest | the thaw-edge finds taken from Goerlon (`cold_lands_thaw_finds`); any toll-refuser's border state | *The Contest of Stones* |
| By kinship | Oraunos (the Tiruun, kin not seen for an age): a treaty-stone, then union by the council | *Seek the Tiruun* |
| Climbing | the empty heights beside the realm (`giants.md`: *Climb the Empty Heights*) | the giants' system |
| Raised | the cairn-lands after the Giving Ice (cores on the field's freed states) | *The Cairn-Lands* |
| Council | the Council of Three Heights (Titanos, Oraunos and the next height): proposed, for the peoples' lane's confirmation | *The Council of Three Heights* |

## 6. Conflicts short of war

`cold_lands_herd_toll` (with Essenus); `cold_lands_thaw_finds` (with Goerlon); crowns that count them; a cairn disturbed.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The giants' system (`giants.md`) | `zin_pp_giants_add_name`; `zin_pp_giants_contest_open` (The Contest of Stones); `zin_pp_giants_stone_set` (Seek the Tiruun); `zin_pp_giants_hire_open` (Hands for the Passes); `zin_pp_giants_moot_open` (Fifth Age) |
| Coldor's pact with the giants (`cold_lands.md` §4) | `zin_cold.52` answered through the tribute or the law; levels 2 and 3 stay Coldor's focuses |
| The deep past (K64, `deep_past.md` §3.6) | *The Snow's Long Breath* (`zin_deep_snow_breath`): the ice-walks' odds; the ice giants' counsel |
| The Long Ice and the winter (`cold_lands.md` §3) | the toll's closed roads in a hard winter |

### Flags other systems read

The old tree sets four flags that other files read; the tree id becomes `zin_titanos` and the realm's own flags migrate with their readers.

| Old flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_regional_titanos_open_to_pacts` | `the_toll_as_tribute`, renamed `zin_titanos_open_to_pacts` | `zin_cold.52` (`events/zin_cold.txt`): doubles the AI chance of the Giants' Toll; `cold_lands.md` §4: the reader and the spec migrate |
| `zin_regional_titanos_apart` | `the_law_of_the_heights`, renamed `zin_titanos_apart` | `zin_cold.52` and `zin_cold_renew_old_pact` (`common/decisions/zin_cold.txt`): the AI chance 0 and no renewal; the readers and the spec migrate |
| `zin_deep_snow_breath` | `the_snows_long_breath` (K64, unchanged) | the ice-walk's roll (`common/scripted_effects/zin_deep_past.txt`): unchanged |
| `zin_lost_cause_member` | no focus (dropped) | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): the giants come down against the white dead, not for a crown's cause; the old focus that joined it is cut |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Giving Ice:** the white dead walk off their field; the giants come down (3.3), and the cairns' purpose is learned.
- **The cairn-lands:** the field's freed states raised with cairns, Titanos's first land below the heights.
- **The Giants' Moot of Stones** (`giants.md`): Titanos, Hirolon and Hoorunoron may meet once.

## 9. AI

- **Historical:** the Frost-King chosen; the toll kept and paid as tribute (Coldor's Giants' Toll at level 1, Giants on the Passes by 1754 through Coldor's focuses); the cairns whole; Oraunos sought; in the Fifth Age the giants come down.
- **Factors:** the giants' name; the toll's payers; the Cairn Count; the white dead's walk.
- **Scenarios:** S1 historical start; S2 Coldor's envoys (`zin_cold.52`) after each choice; S3 a toll refused (the contest); S4 Goerlon digs near the cairns; S5 Fifth Age, the white dead walk.

## 10. The tree, focus by focus

### H. The Frost-King's Hall

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| frost_kings_hall | The Frost-King's Hall | — | 35 | The cairn-keepers' choice confirmed: Oruunvalas's leader trait; `zin_pp_giants_add_name` (+10). | politics |
| moot_of_the_high_snows | The Moot of the High Snows | frost_kings_hall | 35 | The heights' moot: stability +5%; the next Frost-King chosen by the moot (succession by the cairn-keepers). | politics |
| memory_of_the_giants | Memory of the Giants | moot_of_the_high_snows | 35 | The giants' memory of the snow's breath (research on the ice category); parent of the K64 branch. | research |
| the_snows_long_breath | The Snow's Long Breath | memory_of_the_giants | 70 | K64, unchanged: global flag `zin_deep_snow_breath`; stability +3%. | mechanic |

### T. The Toll Kept

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_giants_toll_roads | The Herd-Road Toll (renamed) | frost_kings_hall | 35 | Opens *The Herd-Road Toll* (3.1). | mechanic |
| the_toll_as_tribute | The Toll as Tribute | the_giants_toll_roads; excl the_law_of_the_heights | 35 | Historical. Flag `zin_titanos_open_to_pacts`; Coldor's lean +10; the toll paid by crowns too (income). | diplomacy |
| the_law_of_the_heights | The Law of the Heights | the_giants_toll_roads; excl the_toll_as_tribute | 35 | Flag `zin_titanos_apart`; the toll refused to every crown's envoy; the giants' name +15. | diplomacy |
| the_contest_of_stones | The Contest of Stones | the_giants_toll_roads | 35 | `zin_pp_giants_contest_open`: contests at the toll's boundary stones. | mechanic, map |
| the_thaw_edge_finds | The Thaw-Edge Finds | the_contest_of_stones | 35 | A contest called on Goerlon's thaw-edge (the finds' state taken by the contest's word). | map |
| hands_for_the_passes | Hands for the Passes | the_toll_as_tribute | 35 | `zin_pp_giants_hire_open`: the giants hire their hands to the passes' holders (Coldor first). | military |

### C. The Cairn-Faith

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_cairns_uncounted | The Cairns Uncounted | memory_of_the_giants | 35 | Opens *The Cairn Count* (3.2) and *Raise the Cairn*. | mechanic, unlock |
| turn_out_the_finders | Turn Out the Finders | the_cairns_uncounted | 35 | Finders and ice-walkers in Titanos's states are turned out (no ice-walk there without a treaty-stone); Goerlon's opinion −20. | mechanic |

### K. The Kin of the Heights

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| seek_the_tiruun | Seek the Tiruun | moot_of_the_high_snows | 70 | An envoy over the ice to Oraunos, kin not seen for an age: a treaty-stone (`zin_pp_giants_stone_set` on Oraunos); the glacier's memory cleared for Titanos. | diplomacy |
| the_council_of_three_heights | The Council of Three Heights | seek_the_tiruun; the giants' name 60 | 105 | Unlocks the council (proposed, for the peoples' lane): Oraunos joins by the council's word. | identity, map |

### F. Down to the Field (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_white_dead_walk | The White Dead Walk | — | 14 | The Giving Ice frees the field: the white dead's walk shown; *Down to the Field* (3.3) opens. | event |
| down_to_the_field | Down to the Field | the_white_dead_walk | 70 | The giants' host spawned beside the field; every whole cairn a holding line. | military |
| the_cairns_purpose | The Cairns' Purpose | down_to_the_field | 35 | The herders learn the cairns' purpose: every herd realm's opinion +30; the toll paid gladly (no refusals for 20 years). | diplomacy |
| the_cairn_lands | The Cairn-Lands | down_to_the_field | 70 | Cores on the field's freed states, raised with cairns. | map |

**Total:** 4 (H) + 6 (T) + 2 (C) + 2 (K) + 4 (F) = **18** focuses against 31. The seed gives Titanos a short tree ("its real content is the toll, the cairns and the peoples' lane's contests"); the plan proposes 18 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Raise the Cairn* | the_cairns_uncounted | a troubled cairn | 25 PP | heals one cairn | 180 d | always |
| the giants' system's decisions | as `giants.md` | | | | | |

**Missions:** *The Toll Held* (renew the herd toll by contest through the Hungry Compact).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| H | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| T | 6 | 100% | 0 | contest states | 0 | 0 | 0 | 0 |
| C | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| K | 2 | 100% | 0 | Oraunos | 0 | 0 | the council | 0 |
| F | 4 | 100% | 0 | the field's states | 0 | 0 | 0 | 0 |

## 13. Layout intent

H at columns 0 to 1 (the K64 branch keeps x 0, y 3), T at 2 to 6, C at 7 to 8, K at 9 to 10; F in its own band. About 11 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the giants' host block (experience and levies), the snow's edge's generic steps, the old peoples of the ice, the salt and iron traders and the quarries (merged into the toll). Kept by key: `frost_kings_hall`, `moot_of_the_high_snows`, `memory_of_the_giants`, `the_snows_long_breath` (K64, unchanged), `the_giants_toll_roads` (renamed). `the_old_pacts_kept` becomes `the_toll_as_tribute` and `the_high_snows_apart` becomes `the_law_of_the_heights`, their flags migrated as §7 lists. `the_old_mothers` merges into `moot_of_the_high_snows`; the builder moves `memory_of_the_giants`'s prerequisite to `moot_of_the_high_snows` alone. The character ids (`zin_regional_titanos_*`) stay.

## 15. Achievement hooks

*The Toll Held*: renew the herd toll by contest through the Hungry Compact (hard). *Cairns Counted by None*: keep every cairn undisturbed through the Giving Ice (hard). *Down to the Field*: end the white dead's walking with the giants' hand (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. The Council of Three Heights waits for the peoples' lane's confirmation (the seed's note).

## 17. Asset needs

Focus badges paused. Decision icon: Raise the Cairn. Event pictures: The Herd-Road Toll; The Contest at the Boundary Stone; Down to the Field (giants rough, primitive and varied, each unlike the next, answers 261 and 280).

## 18. Promotion

On the lead's approval the plan becomes Titanos's section of `docs/specs/05_focus_trees/regional/cold_lands.md` (its K64 section kept as it stands) and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

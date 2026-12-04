# Ghaumbhu, with the North Yeti Lands as a branch: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Ghaumbhu, with the North Yeti Lands as a branch) and the realm file `docs/world/realms/cold_lands.md` §9, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 127 and 278 (Ghaumbhu, the shelf clans; the Yeti Lands stay the region); answers 116 and 158 (the North Yeti Lands, Ghaahu); answers 263 and 267 (the yeti are monsters of the snow, never men in fur or apes); K68 (the Hum; the sung seal-grounds marked with a great footprint; every clan's song one turn of a single song); K113 (the Long Ice, the crossings); the peoples' spec `yeti.md` (the Winter Range), which owns the yeti's system.

**Base material:** the realm file (Ghaumbhu, the North Yeti Lands, Holdon, Glimzit and Drikzig, Hiimarhu); the conflicts `cold_lands_red_ice`, `cold_lands_drikzig`, `cold_lands_one_song`; the current tree `common/national_focus/zin_regional_yeti_lands.txt`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_yeti_lands`: 30 focuses in six routes (the Eldest's fire 25%, the hunting grounds 40%, the old truces 38%, the deep snow host 0%, the far snows 0%, the dead and the snow 50%): about 27% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite. The North Yeti Lands (`GHH`) now take the shared Cold Lands tree (`zin_shared_cold_lands`); Hiimarhu and the other small yeti realms keep the shared yeti tree (`zin_shared_yeti_clans`, about 51%).

---

## 1. What the tree is for

**Ghaumbhu on 1 Thaw 4A 1748** is the shelf clans of the Long Ice's north bank: 5 states, about 8,000 yeti, free and neutral. Grumhal the Eldest, the singer heard furthest, leads them. They answer the Hum and mark every sung seal-ground with a great footprint cut in the ice. The Red Ice of about 3A 900 ended in the Hand-Hide truce at Fentene with Holdon. They hold Drikzig, the goblin warren-town round the largest hot spring north of the ridge, whose goblins pay them in lamp-oil.

**The North Yeti Lands** (the branch) are the height clans, Ghaahu: 10 states, about 10,000, seat Huummal on the snow plain among the Cold Mountains, Eldest Garam of the song-cave. They are almost never seen, and every clan's song is one turn of a single song older than the clans.

- History: when the river freezes the yeti cross with other creatures of the north, runaway Given among them; in the Fifth Age the Giving Ice's short freezes make the shelf clans hungry, and the song-cave's Eldest calls the One Song.

**The first real choice:** Drikzig: keep its lamp-oil tribute, or let Glimzit's goblins have it free.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Hum; the sung seal-grounds and their footprints; the single song | owner (K68) |
| The Red Ice and the Hand-Hide truce | owner (K68); chapter canon |
| The yeti are monsters of the snow | owner (answers 263, 267) |
| Drikzig's lamp-oil | chapter canon (roster pass 13) |
| The Ice-Mark as a mechanic, the Song-Whorl, the One Song, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Ice-Mark (Ghaumbhu, proposed)

Each sung seal-ground is a marked state or sea zone. A realm that hunts on a marked ground breaks the Hunting Truce: its opinion with every yeti realm −30, and the shelf clans' raid on it is free that winter.

### 3.2 The Hand-Hide (shared with Holdon, proposed)

Each Deepwinter the truce is renewed at Fentene (an event with Holdon): renewed (the fair's trade; no raids) or broken (the Red Ice's feud wakes: a border war chance).

### 3.3 The Song-Whorl (the North Yeti Lands, proposed)

The height clans' song is a meter of their unity with Hiimarhu (0 to 100). Each turn sung together (*Sing a Turn*, once a year) raises it; each turn refused lowers it. At 100 the One Song (union); at 0 the height clans split for good.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Hum Answered (block H) | The shelf clans under the Eldest's song | — | The clans united; the Ice-Mark |
| R2 The Truce Kept (block T) | The Hand-Hide each Deepwinter | — | The fair; Holdon's seal grounds by truce |
| R3 Drikzig (block D) | The warren-town's lamp-oil | Keep the tribute or free the town | The tribute; or Glimzit's friendship |
| R4 The Whole Song (block W, the North Yeti Lands) | The height clans and Hiimarhu | — | The One Song; the Whole Song formable |
| R5 Sing the Lost Home (block F, Fifth Age) | The Giving Ice's short freezes | — | The hungry crossing turned into a migration |

## 5. Every way the yeti grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| The Winter Range (the yeti's system) | the neighbours' cold states in deep winter; land given by enough winters | the yeti's system |
| By truce | Holdon's seal grounds (shared) | *Seal Grounds by Truce* |
| Held or freed | Drikzig | block D |
| Crossings | the south bank's frozen-river crossings (claims in hard winters) | *The Frozen Crossings* |
| Union | Hiimarhu by the One Song | block W |
| Migration | a new home over the Long Ice in the Giving Ice (`zin_pp_yeti_great_walk_open`) | *Sing the Lost Home* |
| Formable | the Whole Song (the two arcs and Hiimarhu) | *The Whole Song* |

## 6. Conflicts short of war

`cold_lands_red_ice` (the truce renewed or broken); `cold_lands_drikzig` (the lamp-oil); `cold_lands_one_song` (the branch); the crossings that the south bank's forts fear; men who climb into the heights.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The yeti's system (`yeti.md`) | `zin_pp_yeti_range` (the Winter Range); `zin_pp_yeti_raid_open`; `zin_pp_yeti_claim_open`; `zin_pp_yeti_great_walk_open` (Sing the Lost Home) |
| The Long Ice (K113) | the crossings; Ride South on the Ice |
| Holdon's and Glimzit's realms | the Hand-Hide; Drikzig |

### Flags other systems read

The old tree sets four flags that other files read; the tree id becomes `zin_ghaumbhu` and the realm's own flags migrate with their readers.

| Old flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_regional_yeti_lands_open_to_truce` | `the_fair_at_fentene`, renamed `zin_ghaumbhu_open_to_truce` | Coldor's pact with the yeti (`events/zin_cold.txt`, `zin_cold.51`; `docs/specs/04_mechanics/cold_lands.md` §4): doubles the AI chance of the Hunting Truce; the reader and the spec migrate to the new name |
| `zin_regional_yeti_lands_apart` | no focus (dropped) | `zin_cold.51` and `zin_cold_renew_old_pact` (`common/decisions/zin_cold.txt`): the shelf clans have no shut-door route, so they refuse Coldor only by the event's own answer; the builder removes the dead checks and the spec's sentence |
| `zin_cold_winter_stores` | `the_hunting_grounds` (The Ice-Mark) | the Cold Lands winter (`zin_cold.txt` decisions; the spec's §3): the marked seal-grounds feed the clans, so the winter falls on them by half |
| `zin_lost_cause_member` | no focus (dropped) | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): the yeti cross with the runaways and serve no crown's cause; the old focus that joined it is cut |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Giving Ice's short freezes:** the crossing nights grow few; the shelf clans go hungry; Sing the Lost Home becomes a migration.
- **The One Song:** the song-cave's Eldest calls Hiimarhu's clans to sing the whole song: a union of the two arcs, or a quarrel that splits the height clans for good.

## 9. AI

- **Historical:** the Hum; the truce renewed every Deepwinter; Drikzig's tribute kept; the heights silent; in the Fifth Age the migration in the hungriest freeze and the One Song sung.
- **Factors:** the winters; the truce; the Song-Whorl.
- **Scenarios:** S1 historical start; S2 a Deepwinter (the truce); S3 a hard winter (the crossings); S4 Fifth Age, the One Song.

## 10. The tree, focus by focus

### H. The Hum Answered (Ghaumbhu)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_eldests_fire | The Hum Answered (renamed) | — | 35 | The shelf clans under the Eldest's song: the yeti's Winter Range doubled in reach for Ghaumbhu. | mechanic |
| the_hunting_grounds | The Ice-Mark (renamed) | the_eldests_fire | 35 | Opens *The Ice-Mark* (3.1). | mechanic |
| the_frozen_crossings | The Frozen Crossings | the_hunting_grounds | 35 | Claims on the south bank's frozen-river crossings in hard winters. | map |

### T. The Truce Kept

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_old_truces | The Hand-Hide (renamed) | — | 35 | Opens *The Hand-Hide* (3.2) each Deepwinter. | mechanic |
| the_fair_at_fentene | The Fair at Fentene | the_old_truces | 35 | The fair's trade with Holdon (furs for metal; Holdon's opinion +20). | diplomacy |
| seal_grounds_by_truce | Seal Grounds by Truce | the_fair_at_fentene | 35 | Holdon's seal grounds shared by treaty (a marked ground for each realm). | map, diplomacy |

### D. Drikzig

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| drikzigs_oil | Drikzig's Oil | the_eldests_fire | 14 | Opens the dividing choice. | event |
| keep_the_tribute | Keep the Tribute | drikzigs_oil; excl free_drikzig | 35 | Historical. The lamp-oil paid (income); Glimzit's opinion −20. | diplomacy |
| free_drikzig | Free Drikzig | drikzigs_oil; excl keep_the_tribute | 35 | Drikzig given to Glimzit's goblins (the state transferred); Glimzit's friendship and a pact. | map |

### W. The Whole Song (allow_branch: the North Yeti Lands)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_song_cave | The Song-Cave | — | 35 | Opens *The Song-Whorl* (3.3): *Sing a Turn*. | mechanic, unlock |
| men_who_climb | Men Who Climb | the_song_cave | 35 | Any army in the heights meets the whole Hum: attrition and organisation loss there. | mechanic |
| the_one_song | The One Song | the_song_cave; allow_branch: `zin_pp_fifth_age` | 70 | The song-cave's Eldest calls Hiimarhu: union at the Song-Whorl's 100 (annexed by the song), or the split at 0. | map |
| the_whole_song | The Whole Song | the_one_song | 105 | Unlocks the formable *The Whole Song* (the two arcs and Hiimarhu). | identity, unlock |

### F. Sing the Lost Home (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_short_freezes | The Short Freezes | — | 35 | The Giving Ice's hungry winters: the range's reach falls; the clans' hunger shown. | mechanic |
| sing_the_lost_home | Sing the Lost Home | the_short_freezes | 70 | The migration (`zin_pp_yeti_great_walk_open`): the clans walk to a new home over the Long Ice. | map |

**Total:** 3 (H) + 3 (T) + 3 (D) + 4 (W) + 2 (F) = **15** focuses against 30. Ghaumbhu plays the yeti's shared range and its own truces and songs; the plan proposes 15 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Sing a Turn* | the_song_cave | once a year | 25 PP | the Song-Whorl +10 | 365 d | always |
| the yeti's system's decisions | as `yeti.md` | | | | | |

**Missions:** *The Hand Renewed* (the truce renewed through three Deepwinters).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| H | 3 | 100% | the crossings | 0 | 0 | 0 | 0 | 0 |
| T | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| D | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| W | 4 | 100% | 0 | Hiimarhu (union) | 0 | 0 | 1 formable | 1 |
| F | 2 | 100% | 0 | a new home | 0 | 0 | 0 | 0 |

## 13. Layout intent

H at columns 0 to 2, T at 4 to 5, D at 7 to 8, W at 10 to 12 (hidden to Ghaumbhu, shown to the North Yeti Lands; H, T and D hidden to the North Yeti Lands); F in its own band. About 13 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the deep snow host and the far snows (experience and flavour), the dead and the snow's generic steps. Kept by key: `the_eldests_fire`, `the_hunting_grounds`, `the_old_truces` (renamed). The North Yeti Lands (`GHH`) leave the shared Cold Lands tree for this tree's branch (its `original_tag = GHH` entry is removed there); the tree loads for `YEI` and `GHH`.

## 15. Achievement hooks

*The Hand Renewed*: renew the Red Ice truce through three Deepwinters (hard). *Footprints in the Ice*: keep a marked seal-ground unbroken through a famine (hard). *One Song*: sing the whole song with both arcs (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Sing a Turn. Event pictures: The Hum; The Hand-Hide at Fentene; The Song-Cave; Sing the Lost Home (yeti always as monsters of the snow, answer 267).

## 18. Promotion

On the lead's approval the plan becomes the Yeti Lands' section of `docs/specs/05_focus_trees/regional/cold_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

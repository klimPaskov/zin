# Nolorim: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/magical_lands.md` (Nolorim) and the realm file `docs/world/realms/magical_lands.md` (Nolorim), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answer 249 (Nolorim's borders redrawn on natural lines);
- K68 (the night of 1A 1150: Nolanwe blew the great horn until its bell split, and the warning came too late; the families' oath, each to one post);
- the approved Mirolon plan (`docs/plans/mirolon_rework/plan.md` §5.1): the Long Fire's beacon line runs over the Nolorim East Pass, and a hostile or darkened Nolorim breaks it;
- the approved Magical Forest plan (the Kindred, the elves' system);
- the elves' people spec `elves.md`;
- the Einar journey, which owns its stage events (the old tree's guest focuses are its hooks).

**Base material:** the realm file (Nolorim, Mirolon, Brogmar, Herez, Zilmora, Luminor); the conflicts `magical_heights`, `magical_reed_fens`; the current tree `common/national_focus/zin_regional_nolorim.txt` (tag `NLR`) and its section in `docs/specs/05_focus_trees/regional/magical_lands.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_nolorim`: 32 focuses in seven routes, from 0% to 75% strict (the pass-wardens 14%, the stone in the passes 0%, ask the kin 75%, eyes on the south 25%, a guest in the passes 0%, the pass companies 0%, the passes hold 0%). `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

**Nolorim on 1 Thaw 4A 1748** is the pass-wardens of the southern heights: elves, the only elves who cut their hair, short and black. It has 3 states and about 10,000 people, and is free, seated at Ennaton, a tower town on the West Pass round the Cracked Horn. The Horn-Warden Tholaer of the family of the Cracked Horn leads them. They were herders of the heights who traded with Mirolon's shore. On the night of 1A 1150 Nolanwe blew the great horn until its bell split, and the warning came too late. At dawn the families swore, each to one post, that nothing of Volgan's would come up through the heights and that the warning would never come late again. They wear grey-green mail over felt and goat-hair cloaks, carry a horn at every belt, and fight with spears, never bows. Grim, terse and guilty, they live in dry-stone towers, one family to one post. Under the Vigil, a warning not passed is never forgiven.

- History: in 4A 1755 Nolorim passes the Long Fire over the East Pass and holds the heights while Volgan marches north (CP 15) and Brogmar presses from behind. In the Fifth Age it sends wardens with the Ember Hunt (F09). Then the Horn Mended or Kept: mend the horn and turn to the Kindred, or keep it cracked and swear to Mirolon.

**The first real choice:** at the Long Fire (CP 15), pass the warning over the East Pass in Mirolon's name or in the Kindred's.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Cracked Horn; the night of 1A 1150; the families' oath | owner (K68) |
| Nolorim's borders on natural lines | owner (answer 249) |
| The Long Fire over the East Pass | chapter canon; the Mirolon plan |
| The Vigil, the Horn-Calls, One Family One Post as mechanics, the Lake Wardenship, the Horn Mended, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Vigil (proposed)

The watch is a level (0 to 5) set by focuses and kept by the posts. Each level raises the forts in the three pass states by one (to the level) and the enemy attrition there (+3% per level), through the elves' `zin_elves_add_pass_watch`. A warning the realm fails to pass (3.2) costs a level, never forgiven: the level's loss is permanent until a focus restores it.

### 3.2 The Horn-Calls (proposed)

A horn-post network that passes warnings by decision (*Sound the Horn-Calls*, to Mirolon, Herez or the Kindred). The receiving realm gains intelligence on the Lake of Mirolon and the South Pass (a timed intelligence bonus), and its next defensive war starts with +10% organisation. A warning that comes when asked for counts as "on the day". The Long Fire's East Pass link (Mirolon plan §5.1) holds while the horn-posts are manned and Nolorim is neither hostile to Mirolon nor occupied.

### 3.3 One Family, One Post (proposed)

Each post belongs to one family. Moving a family's post (to fortify a new pass, or to send wardens abroad) is a crisis: a decision with a stability cost and a 30-day gap in the Vigil at that post. The wardens sent with the Ember Hunt (F09) come from the families that agree.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Vigil (block V) | The posts and the watch | — | The Vigil; One Family, One Post |
| R2 The Long Fire (block L, CP 15) | The warning over the East Pass | In Mirolon's name, or the Kindred's | The Horn Kept Cracked, or the Horn Mended |
| R3 The Pass Realm (block P) | Three passes held by toll and watch | — | A small crown that owes none |
| R4 The Heights Marched (block H) | From the heights down on the broods | — | Brogmar's pass states |
| R5 The Guest in the Passes (block G) | The stranger's road through the heights | — | The journey's hooks kept |
| R6 The Horn Mended or Kept (block F, Fifth Age) | The Ember Hunt; Mirolon Comes Home | — | The Lake Wardenship, or the Kindred's southern post |

## 5. Every way the heights grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| A client | Zilmora's reed-men against Brogmar (eels and protection) | *Eels and Spears* |
| War after CP 15 | Brogmar's pass states (war goal after Volgan's march) | *Down on the Broods* |
| Warning-posts | Herez's road (posts along it by treaty; access) | *Posts on Herez's Road* |
| Sworn identity | the Lake Wardenship, sworn to Mirolon | *The Lake Wardenship* |
| Beacons joined | Luminor's beacons joined to the horns (the Long Fire's line made one) | *Lamps and Horns* |
| Identity | the Horn Mended (the heights as the Kindred's southern post) | *The Horn Mended* |

## 6. Conflicts short of war

`magical_heights` (pass-raids answered, warnings sent and not believed); `magical_reed_fens` through Zilmora (the fen crossings).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The elves' system (`elves.md`) | `zin_elves_add_pass_watch` (the Vigil), `zin_elves_add_kinship`, `zin_elves_join_kindred` (the Horn Mended) |
| Mirolon's Long Fire (`mirolon_rework/plan.md` §5.1) | the East Pass link holds while the horn-posts are manned; *Pass the Fire* lights it on the day |
| The Einar journey (`einar_journey.md`) | *A Guest in the Passes* and *Hide the Guest* keep the old tree's host hooks (`zin_einar_is_host`, `zin_einar_add_regard`, `zin_einar_add_delay`) |
| The Ember Hunt (F09) | *Wardens for the Hunt* in the Fifth Age |

### Flags other systems read

The old tree sets no country or global flag that another file reads (the flag check finds none). Its scripted effects file `common/scripted_effects/zin_regional_nolorim.txt` (`zin_regional_nolorim_ask_kin`) belongs to *Ask the Kin* and moves with it. The new tree sets no flag that another system reads today; the Long Fire's East Pass link reads Nolorim's state, not a flag.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Wardens for the Hunt (F09):** Nolorim sends wardens with the Ember Hunt, from the families that agree (3.3).
- **Mirolon Comes Home (F05):** the horn's oath is tested: keep it cracked and swear to Mirolon (the Lake Wardenship), or mend it and turn to the Kindred (the Horn Mended).

## 9. AI

- **Historical:**
  - the Vigil raised;
  - the Long Fire passed in Mirolon's name at CP 15;
  - the heights held through Volgan's march;
  - the guest hosted;
  - in the Fifth Age wardens sent with the Hunt and the horn kept cracked.
- **Factors:** the Vigil's level; Mirolon's Belief; Brogmar's raids.
- **Scenarios:**
  - S1 historical start;
  - S2 CP 15 with both sides of the dividing choice;
  - S3 a warning not passed (the Vigil's loss);
  - S4 the stranger's road through the passes;
  - S5 Fifth Age, Mirolon Comes Home.

## 10. The tree, focus by focus

### V. The Vigil

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| pass_wardens_of_nolorim | The Pass-Wardens of Nolorim | — | 35 | The families' oath renewed: opens *The Vigil* (3.1) at level 1. | mechanic |
| watchtowers_on_the_heights | Watchtowers on the Heights | pass_wardens_of_nolorim | 35 | The Vigil +1; a fort in each pass state. | military |
| one_family_one_post | One Family, One Post | pass_wardens_of_nolorim | 35 | Opens *Move a Post* (3.3); stability +5%. | mechanic |
| walls_across_the_passes | Walls across the Passes | watchtowers_on_the_heights | 70 | The Vigil +2; the passes' enemy attrition. | military |

### L. The Long Fire (CP 15)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_horn_calls | The Horn-Calls | pass_wardens_of_nolorim | 35 | Opens *Sound the Horn-Calls* (3.2). | mechanic, unlock |
| the_long_fire_comes | The Long Fire Comes | the_horn_calls; available: the Long Fire lit or Volgan marching | 14 | Opens the dividing choice. | event |
| in_mirolons_name | In Mirolon's Name | the_long_fire_comes; excl in_the_kindreds_name | 35 | Historical. The Fire passed on the day for Mirolon: Mirolon's Belief +10; the Lake Wardenship's road open. | diplomacy |
| in_the_kindreds_name | In the Kindred's Name | the_long_fire_comes; excl in_mirolons_name | 35 | The Fire passed for the Kindred: `zin_elves_add_kinship`; the Horn Mended's road open. | diplomacy |

### P. The Pass Realm

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_high_roads | The High Roads | watchtowers_on_the_heights | 35 | A toll on the three passes (income); the passes' supply. | economy |
| posts_on_herezs_road | Posts on Herez's Road | the_high_roads | 35 | Warning-posts along Herez's road by treaty: access; Herez's opinion +15. | diplomacy |
| a_crown_that_owes_none | A Crown That Owes None | posts_on_herezs_road | 70 | The pass realm: political power +10%; neither Mirolon nor the Kindred may call its wardens without its leave. | politics |

### H. The Heights Marched

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| eels_and_spears | Eels and Spears | the_high_roads | 35 | Zilmora's reed-men a client against Brogmar (protection for eels; a guarantee). | diplomacy |
| down_on_the_broods | Down on the Broods | eels_and_spears; after CP 15 | 70 | A war goal on Brogmar's pass states. | military, map |

### G. The Guest in the Passes

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_guest_in_the_passes | A Guest in the Passes | pass_wardens_of_nolorim; available: `zin_einar_is_host` | 35 | The old tree's host hook kept: `zin_einar_add_regard`. | diplomacy |
| hide_the_guest | Hide the Guest | a_guest_in_the_passes | 35 | The old tree's hook kept: `zin_einar_add_delay`; the passes closed to his pursuers for the stage. | mechanic |

### F. The Horn Mended or Kept (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| wardens_for_the_hunt | Wardens for the Hunt | — | 35 | Wardens sent with the Ember Hunt (F09): an expeditionary force from the families that agree; the Vigil −1 while they are away. | military |
| lamps_and_horns | Lamps and Horns | — | 35 | Luminor's beacons joined to the horns: the Long Fire's line made one; Mirolon's Belief +10. | diplomacy |
| the_lake_wardenship | The Lake Wardenship | lamps_and_horns; excl the_horn_mended; in_mirolons_name done | 105 | The horn kept cracked and sworn to Mirolon: unlocks the identity *The Lake Wardenship*. | identity |
| the_horn_mended | The Horn Mended | excl the_lake_wardenship; in_the_kindreds_name done | 105 | The horn made whole: `zin_elves_join_kindred`; the identity of the heights as the Kindred's southern post. | identity |

**Total:** 4 (V) + 4 (L) + 3 (P) + 2 (H) + 2 (G) + 4 (F) = **19** focuses against 32. The cut is the old tree's experience and generic steps (the pass companies, the bows and throwers, the eastern approaches, the federated valleys). The plan proposes 19 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Sound the Horn-Calls* | the_horn_calls | a target with opinion 0 or more | 15 PP | 3.2 | 90 d | when a neighbour is threatened |
| *Move a Post* | one_family_one_post | — | 25 PP and stability 5% | 3.3 | 180 d | for the Hunt only |

**Missions:** *Never Late Again* (pass every warning of the great war on the day).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| V | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| L | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| P | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| H | 2 | 100% | 0 | 0 | Brogmar's pass states | Zilmora (client) | 0 | 0 |
| G | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 2 identities | 0 |

## 13. Layout intent

V at columns 0 to 2, L at 3 to 5, P at 6 to 8, H at 9 to 10, G at 11 to 12; F in its own band. About 13 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

- **Kept by key:** `pass_wardens_of_nolorim`, `watchtowers_on_the_heights`, `walls_across_the_passes`, `the_high_roads`, `a_guest_in_the_passes`, `hide_the_guest`.
- **Merged:** `ask_the_kin`, `beacons_to_the_kin` and `kin_beacons` merge into `in_the_kindreds_name`, with the scripted effect `zin_regional_nolorim_ask_kin` moving there. `the_wardens_oath` merges into `pass_wardens_of_nolorim`.
- **Cut:** the experience and generic steps.
- **The tree id** becomes `zin_nolorim`. The character ids stay.

## 15. Achievement hooks

*Never Late Again*: pass every warning of the great war on the day (hard). *The Horn Whole*: mend the horn and join the Kindred (hard). *The Heights Held*: hold all three passes through Volgan's march (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Sound the Horn-Calls. Event pictures: The Cracked Horn at Ennaton; The Long Fire over the East Pass; The Horn Mended.

## 18. Promotion

On the lead's approval the plan becomes Nolorim's section of `docs/specs/05_focus_trees/regional/magical_lands.md`, and its mechanics go to a short mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

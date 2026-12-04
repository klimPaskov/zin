# Werlendor: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/west_lands.md` (Werlendor, earned: proposed for tier B) and the realm file `docs/world/realms/west_lands.md` (Werlendor), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answer 39 (Werlendor fights on Girdon's side on the first day);
- K68 (the Erg clans came down the coast by boat; in 4A 1188 Dyfan's younger son Emric carried his half of the broken king-torc to Caer-Erg) and K64 (the islanders' kin through the Sunfields);
- the approved Gunwyn plan §5.4, *The Half-Torc*, shared with Werlendor: each crown holds a claim on the other; the Torc by Marriage, by an heirless king, by Right (a Lawspeaker's ruling at the White Hill) or by War (never on the historical path, only after CP 18); Murth-Doun's mountains; the High Kingship of the Stones;
- the Western Crossing spec;
- the peoples' spec `men.md`.

**Base material:** the realm file (Werlendor, Gunwyn, Murth-Doun, Thenon, Tumm-Gwit); the conflicts `west_torc`, `west_erg`, `west_pulled_stone`; today Werlendor (`WER`) loads the shared West tree (`zin_shared_west_lands`) with no branch of its own.

**MCP baseline:** Werlendor's current focuses are the shared West tree's generic trunk. `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_west_lands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Werlendor on 1 Thaw 4A 1748** is the Erg clans: men, 3 states (Caer-Erg, Skarr-Mawr and the Bridge of the Three Oaths), about 0.28 million, seat Caer-Erg. It is free and at war on the first day on Girdon's side. King Dyfric of the Werlwyn rules, acclaimed at the Erg stone, a sea-stone washed at high tide. The Erg clans came down the coast by boat while the downs clans walked. In 4A 1188 Dyfan's younger son Emric carried his half of the broken king-torc to Caer-Erg and made a second crown, and neither crown has ever accepted the other. Dyfric wears half a gold torc, and his heir is raised to believe the other half is stolen.

- History: in the first-day war Werlendor fights beside Girdon, a native crown on the settlers' side, because a Gunwyn beaten by Girdon is a Gunwyn that might take a Werlendor king. The Bridge of the Three Oaths in its land is one of the episode sites of the war-king's road (CP 04). In the Fifth Age the torc is the native half of the Western Crown: Werlendor marries into the Rookwyn, or is taken, or wins Gunwyn's crown through a dead king without a son.

**The first real choice:** in the first-day war, stay with Girdon against its own people's crown, or leave the war.

### The Grey Ford peace of July 1748 (the playtest of 28 November 2026)

In the playtest the AI ended the Grey Ford war by a peace conference in July 1748 (the Peace Council of Caer-Erg): Gunwyn and Thenon took land, and Werlendor was absorbed (`docs/plans/playtest_20261128/report.md`).
**That is not the historical path, and it is a fault of the Grey Ford war's peace terms.**
On the historical path the first-day war ends in the Harvest Truce of 1749 (the Gunwyn plan), the feud widens at CP 03, and the war-king's peace at CP 04 ends it with Werlendor still a crown. Werlendor is still a crown in the Fifth Age, where the torc is the Western Crown's native half.
The fix belongs to the war's owner, the Gunwyn mechanic and the first wars:
- the war ends only through the Harvest Truce event (an AI white peace before it is blocked);
- no peace before CP 18 may annex a western crown (border wars and the truce only, as the Gunwyn plan's checkpoint rule says).
This tree does not depend on that fix. *Leave the War* (block G) is a player's own way out on the first day, and the AI under the historical rule never annexes Werlendor.
**The course after the fix (zin-longrun, 28 November 2026).** The engine lets a losing side surrender alone after about three months, and that cannot be switched off for one country. The fix stops the AI from taking land from any first-war side, and from any western crown before CP 18, under HISTORICAL and PLAUSIBLE.
So the historical AI may leave the Grey Ford war by surrender in summer 1748, whole and still a crown. That is a valid historical course, and every later branch reads correctly with it:
- **Block G:** a surrender counts as *Leave the War*. When Werlendor is no longer at war with Gunwyn, *The First Day's War* completes as that choice: `leave_the_war` is taken by `bypass`, and `stand_with_girdon` and `boats_on_the_downs_coast` close. The opinions of *Leave the War* apply, without the white peace, which the surrender already made.
- **Swear on the Bridge** waits only for CP 04, not for Werlendor's part in the war. The bridge is still an episode site of the war-king's road, whoever is fighting.
- **The Half-Torc and the Whole Torc** (blocks T and W) never read the war, so they open as written.
- **The Sea Crown** (block S) and **the Fifth Age** (block F) never read the war either. The torc at the Western Crown's moot needs only Werlendor to exist.
- **The AI after a surrender:** it treats the war-king's peace as already made for itself: no raids on Gunwyn's coast, and the oath on the bridge after CP 04 as on the historical path.
**If Werlendor is gone anyway** (a player's war, or a peace before the fix):
- its half of the torc passes to the realm that holds Caer-Erg, as a claim on Gunwyn's crown or, for Gunwyn, the whole torc;
- the High Kingship of the Stones stays formable from Gunwyn's tree with Caer-Erg held;
- Werlendor stays releasable (its three states as cores of the Erg clans), and a released Werlendor takes this tree back from its root;
- the Fifth Age branch is then read for the released crown, or not at all.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Erg clans by boat; the torc broken in 4A 1188 | owner (K68) |
| On Girdon's side on the first day | owner (answer 39) |
| The Erg stone, a sea-stone | chapter canon (proposed reading) |
| The Bridge of the Three Oaths as a war-king's road site | chapter canon |
| The Half-Torc (the Gunwyn plan) | **proposed** |
| The Bridge's oath as a mechanic, the Sea Crown of the Erg, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Half-Torc (shared with Gunwyn's tree)

This is the Gunwyn plan's §5.4 from Werlendor's side. Each crown holds a claim on the other's crown. An heirless king, or a marriage of the two houses, opens a union offer. A Lawspeaker's ruling at the White Hill moves every native crown's opinion. The torc by war is never on the historical path and only after CP 18. Werlendor's tree adds *Ask the White Hill* (the ruling asked from its side) and *The Heir Raised to the Torc* (the heir's claim as a legitimacy for Dyfric's line).

### 3.2 The Bridge of the Three Oaths (proposed)

An oath sworn on the bridge binds three parties at once (*Swear on the Bridge*, a decision naming two other realms). It is a treaty that neither side may break without losing face across the West: breaking it costs every West Lands realm's opinion of the breaker −40 and the breaker's stability −10%. While the treaty stands, the three parties may not declare war on each other, and each gains +10 opinion of the others a year.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Half-Torc (block T) | Keep the second crown, its stone and its coast | — | The heir raised to the torc |
| R2 The Whole Torc (block W) | Gunwyn's half by marriage, an heirless king or the White Hill | — | The High Kingship of the Stones (shared) |
| R3 The Sea Crown (block S) | Murth-Doun and the Erg's outer isles | — | The Sea Crown of the Erg |
| R4 Girdon's Friend (block G) | The first day's alliance | Stay with Girdon, or leave the war | A settlement for a native crown |
| R5 The Torc and the Western Crown (block F, Fifth Age) | The torc as the Crown's native half | — | Werlendor's road to the Crown |

## 5. Every way the Erg grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Treaty and marriage | Murth-Doun's Erg Mountains (Skarr-Mawr given back to Murth-Doun for its sea-chief's marriage, or kept by treaty) | *The Mountains Given Back* |
| The torc | Gunwyn's crown (by marriage, an heirless king, or the White Hill's ruling) | block W |
| Marriage | Thenon's lowland edge (a marriage pact) | *A Lowland Bride* |
| Settlement | the Erg's outer isles (`zin_pp_men_settle_open`) | *The Outer Isles* |
| Raid and tribute | Gunwyn's coast (raids and a tribute while the war lasts) | *Boats on the Downs' Coast* |
| Formable | the High Kingship of the Stones (shared with Gunwyn); the Sea Crown of the Erg | sections 10 |

## 6. Conflicts short of war

`west_torc` (pretender, marriage scheme, a Lawspeaker's ruling); `west_erg` (raids, the claim pressed at every moot); `west_pulled_stone` (hostage exchange).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Gunwyn plan §5.4 | the Half-Torc from the other side; the High Kingship of the Stones is one formable from both trees |
| The war-king's road (CP 04) | the Bridge of the Three Oaths as an episode site; *Swear on the Bridge* after the peace |
| The Western Crossing | the pledge by event (`zin_west.31`) |
| The Einar journey | `zin_einar_heeded` (*Heed the War-King*) |
| The peoples' spec (`men.md`) | `zin_pp_men_variant_sea` (the boat-people); `zin_pp_men_settle_open`; `zin_pp_men_homage_open` (Murth-Doun) |

### Flags other systems read

Werlendor leaves the shared West tree (its `original_tag = WER` entry is removed there). Two flags that tree's trunk sets are read elsewhere, and the new tree `zin_werlendor` answers each.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_einar_heeded` | `heed_the_war_king` (Heed the War-King), once `zin_einar_named` | the Afrit decisions, the Company decisions and Gunwyn's tree (`00_contract_additions.md`): a court that heeded the stranger's warnings; Werlendor heeds the war-king it swore to on the bridge |
| `zin_lost_cause_member` | no focus | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): Werlendor's torc quarrel keeps it home; its pledge to the Crossing (by event) is the West's, not the Golden Cause's |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The torc as the Western Crown's native half (F17):** Werlendor marries into the Rookwyn, or is taken, or wins Gunwyn's crown through a dead king without a son.
- **The Ford Remembers (1766 to 1770)** may bring Werlendor in as Girdon's ally again.

## 9. AI

- **Historical:**
  - at war with Girdon on the first day, and out at the war-king's peace;
  - an oath on the bridge after CP 04;
  - the torc kept, never pressed by war;
  - in the Fifth Age a marriage into the Rookwyn.
- **Factors:** Gunwyn's heirs; the grudge; the White Hill's college.
- **Scenarios:**
  - S1 historical start (at war beside Girdon);
  - S2 the dividing choice;
  - S3 Gunwyn's king without an heir;
  - S4 a Lawspeaker's ruling for each side;
  - S5 Fifth Age, the Western Crown.

## 10. The tree, focus by focus

### T. The Half-Torc

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_erg_stone | The Erg Stone | — | 35 | Dyfric acclaimed at the sea-stone: stability +5%; opens the tree. | politics |
| the_half_torc | The Half-Torc | the_erg_stone | 35 | Opens the Half-Torc's claim from Werlendor's side (3.1). | mechanic |
| the_heir_raised_to_the_torc | The Heir Raised to the Torc | the_half_torc | 35 | The heir's claim as the line's legitimacy: political power +10%; Gunwyn's opinion −10. | politics |

### W. The Whole Torc

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_marriage_of_the_houses | A Marriage of the Houses | the_half_torc | 35 | A marriage offer to the Rookwyn (the Gunwyn plan's Torc by Marriage). | diplomacy |
| ask_the_white_hill | Ask the White Hill | the_half_torc | 35 | Opens *Ask the White Hill* (a Lawspeaker's ruling asked from Werlendor's side). | diplomacy |
| the_high_kingship_of_the_stones | The High Kingship of the Stones | a_marriage_of_the_houses \| ask_the_white_hill; both halves of the torc held | 105 | Unlocks the formable *The High Kingship of the Stones* (sworn at the White Hill; shared with Gunwyn's tree). | identity |

### S. The Sea Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| boats_of_the_erg | Boats of the Erg | the_erg_stone | 35 | `zin_pp_men_variant_sea`; a dockyard and the boat-people's coastal fleet. | military |
| the_mountains_given_back | The Mountains Given Back | boats_of_the_erg | 35 | Skarr-Mawr returned to Murth-Doun (the state given) for a marriage with its sea-chief and its sea-caves (`zin_pp_men_homage_open`). | map, diplomacy |
| the_outer_isles | The Outer Isles | boats_of_the_erg | 70 | The Erg's outer isles settled (`zin_pp_men_settle_open`). | map |
| the_sea_crown_of_the_erg | The Sea Crown of the Erg | the_mountains_given_back, the_outer_isles | 105 | Unlocks the formable *The Sea Crown of the Erg* (Werlendor with Murth-Doun and the isles). | identity |

### G. Girdon's Friend

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_first_days_war | The First Day's War | the_erg_stone | 14 | Opens the dividing choice; if Werlendor has already surrendered out of the war, completes as *Leave the War* (the section above). | event |
| stand_with_girdon | Stand with Girdon | the_first_days_war; excl leave_the_war | 35 | Historical. The alliance kept: Girdon's opinion +20; a settlement at the war-king's peace (the Gunwyn plan's terms). | diplomacy |
| leave_the_war | Leave the War | the_first_days_war; excl stand_with_girdon; bypass: not at war with Gunwyn | 35 | A white peace with Gunwyn (none needed after a surrender); Girdon's opinion −30; every native crown's opinion +10. | diplomacy |
| boats_on_the_downs_coast | Boats on the Downs' Coast | stand_with_girdon | 35 | Raids and a tribute on Gunwyn's coast while the war lasts. | military |
| swear_on_the_bridge | Swear on the Bridge | the_first_days_war; available: CP 04 resolved | 35 | Opens *Swear on the Bridge* (3.2). | diplomacy, unlock |
| heed_the_war_king | Heed the War-King | swear_on_the_bridge; available: `zin_einar_named` | 35 | Flag `zin_einar_heeded`; the war-king's warnings heeded. | diplomacy |

### F. The Torc and the Western Crown (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_lowland_bride | A Lowland Bride | — | 35 | A marriage pact with Thenon's lowland edge. | diplomacy |
| the_torc_at_the_moot | The Torc at the Moot | date 1778 | 70 | The torc as the Western Crown's native half: Werlendor's candidacy at F17's moot. | diplomacy |

**Total:** 3 (T) + 3 (W) + 4 (S) + 6 (G) + 2 (F) = **18** focuses. A new tree; the shared tree's generic trunk goes. The plan proposes 18 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Swear on the Bridge* | swear_on_the_bridge | two willing realms | 50 PP | 3.2 | 730 d | after the war-king's peace |
| *Ask the White Hill* | ask_the_white_hill | Tumm-Gwit exists | 50 PP | a Lawspeaker's ruling on the torc | once a reign | rarely |

**Missions:** *Both Halves* (hold both halves of the torc and swear the High Kingship at the White Hill).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| T | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| W | 3 | 100% | 0 | 0 | 0 | 0 | 1 formable | 1 |
| S | 4 | 100% | 0 | the outer isles | 0 | 0 | 1 formable | 0 |
| G | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

T at columns 0 to 2, W at 3 to 5, S at 6 to 9, G at 10 to 14; F in its own band. About 15 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Werlendor leaves `zin_shared_west_lands`; nothing of the shared tree is kept for it except the heeded flag's meaning. The tag stays `WER`.

## 15. Achievement hooks

*Both Halves*: hold both halves of the torc and swear the High Kingship at the White Hill (very hard). *Three Oaths on the Bridge*: host a treaty on the Bridge of the Three Oaths that three parties keep for twenty years (hard). *The Mountains Given Back*: return Skarr-Mawr to Murth-Doun without a war (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Swear on the Bridge. Event pictures: The Erg Stone at High Tide; The Half-Torc; The Bridge of the Three Oaths.

## 18. Promotion

On the lead's approval the plan becomes Werlendor's section of `docs/specs/05_focus_trees/regional/west_lands.md`, and its mechanics go beside the Gunwyn plan's Half-Torc. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

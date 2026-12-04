# Naepu: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Naepu) and the realm file `docs/world/realms/cold_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 278 (the name Naepu; Fearno was an uncertain reading); K68 (the moor clans bound their spears on the Naepu ice and refused the last king of the old hall his herds; a crown eats first and feeds last); the approved Coldor and Melkgard plans (the lean, the coal, *Melkgard Feeds*, the Hungry Compact, the Sun Crown, the Refusal Moot); the peoples' specs `men.md` and `trolls.md` (Torrum's ice trolls' Rime and Thaw).

**Base material:** the realm file (Naepu, Halgloch, Omar, Pertolor, Essenus; Torrum and Vorheul); the conflicts `cold_lands_lean`, `cold_lands_tarn`, `cold_lands_white_field`, `cold_lands_rime_winters`; the current tree `common/national_focus/zin_regional_fearno.txt` (the old reading).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_fearno`: 37 focuses in six routes (Lord Esrom's hall 40%, between two crowns 23%, the fur markets 20%, the hunting host 0%, tales of the north 0%, the south burns 50%): about 22% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Its id and texts carry the old reading Fearno; the rework's tree id is `naepu`, every reference migrated in the same change. It plays one lord's hall; Naepu is a hall of seven equal lords under the Bound Spears, whose decisions need a majority and whose crown, if ever accepted, splits the steadings.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Naepu is a hall of many lords under the Bound Spears: seat Kvitrawd, the ford where the spears were bound, 6 states, about 70,000, free and neutral. First Lord Ulvald of the Rawding steading sits as an equal among seven lords; the seven spears hang over the hall's door, and a lord who speaks for a crown must speak under them.

- Both crowns court it with winter bread and gifts; it is the prize of the lean.
- Torrum's ice trolls came down the first winter the spears were bound; Vorheul's white dead are the host that marched on their forebears.
- History: it stays crownless between Fandanar and Vindklev; in the Fifth Age, when the Sun Crown is raised, the Bound Spears refuse it as their forebears refused the last king, and the Refusal Moot decides whether the north's crown is of all or of the willing.

**The first real choice:** which crown's bread to take in the hard winters of 1750 and 1751.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The spears bound on the Naepu ice; a crown eats first and feeds last | owner (K68 belief) |
| The hall of many lords about 4A 1300 | chapter canon |
| Torrum's ice trolls; Vorheul's white dead | chapter canon (roots note) |
| The Hall of Many Lords as a vote, A Crown Eats First, the Seven Spears, the Refusal Moot, every focus and number | **proposed** |

## 3. Naepu's own mechanics

### 3.1 The Hall of Many Lords (unique, proposed)

- **Seven lords**, each with a lean (toward Coldor, Melkgard or none). A great decision needs four of seven.
- **An envoy can buy one lord, never the hall:** a crown's *Buy a Lord* (the crown's decision) moves one lord's vote; a second bought lord in the same decade is refused by the hall (the buyer's opinion −20).
- **A crown accepted** (a subject offer or a king's protection) splits the steadings: the lords who did not vote for it leave with their states (released).

### 3.2 A Crown Eats First (unique, proposed)

A standing malus against any realm with a king that asks Naepu for levies: its opinion of Naepu −20 when it asks, and Naepu's levies come at half strength for a king.

### 3.3 The Seven Spears (unique, proposed)

While the spears hang over the door, Torrum's trolls fear the hall (no Rime raid on Naepu's states) and the troll-watch protects the moor. A lost spear (a war lost at Kvitrawd, or a spear given to a crown) ends the fear: Torrum's winter raids (`cold_lands_rime_winters`) reach Naepu.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Hall of Many Lords (block H) | Seven lords equal | Coldor's bread, Melkgard's, or neither | The hall unbought; a generation under the spears |
| R2 The Bound Spears (block B) | A league that refuses every crown | — | Omar, Halgloch and Pertolor bound |
| R3 The Edge (block E) | The snowfield and the white dead | — | The fire-line against Vorheul; the troll-watch |
| R4 A Lord Crowned (block C) | One lord above the hall | — | A crown at the price of the steadings |
| R5 The Refusal (block F, Fifth Age) | The Sun Crown | Of all, or of the willing | The Refusal Moot's vote |

## 5. Every way Naepu grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Marriage | Halgloch (the tarn) as the eighth lordship | *The Eighth Lordship* |
| A league | Omar and Pertolor (the Bound Spears) | *The Bound Spears* |
| A held edge | the high snowfield's edge, held with fire-lines against Vorheul (claims on the edge's wild states) | *The Fire-Line* |
| Purchase | the herd roads from Essenus's side | *The Herd Roads* |
| Formables | the Bound Spears (shared with Pertolor and Omar); Naepu's eighth lordship | blocks B, H |

## 6. Conflicts short of war

`cold_lands_lean` (envoys, bread, bought lords, the Winter Moot); `cold_lands_tarn` (Halgloch's tarn); `cold_lands_white_field` (Vorheul's dead); Torrum's winter raids (`cold_lands_rime_winters`).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Coldor's and Melkgard's plans | the lean and the coal; *Melkgard Feeds*; the Hungry Compact's bread-price (which can buy a lord); the Sun Crown and the Refusal Moot |
| Pertolor's tree | the Bound Spears |
| The trolls' system (`trolls.md`) | Torrum's Rime and Thaw; the spears' fear |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the seven lords' fealty, per lord). **Request to the peoples' lane:** Naepu's Great Court is the hall of seven lords (3.1). |


### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_cold_winter_stores` | `no_crowns_bread` | Coldor's winter-gift decisions (a realm with its own stores is not offered the crown's bread) |
| `zin_lost_cause_member` | no focus (dropped) | the Golden Cause's readers: Naepu refuses every crown's cause, so it is no member; the old focus that joined it is cut |
| `zin_regional_fearno_steadings_path` | `between_two_crowns` (the Bound Spears' faction lead); the flag name is migrated with the tree id to `zin_naepu_steadings_path`, and its reader in `common/scripted_triggers/zin_shared_cold_lands.txt` (the FEA faction-leader check) changes in the same change | the shared Cold Lands triggers |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Hungry Compact's bread-price** can buy a lord (3.1's rule holds: never the hall).
- **The Giving Ice** loosens the white dead from their field: the fire-line through the mild years.
- **The Refusal Moot** (1780s to 1790s): the Sun Crown answered: a crown of all (accepted by the hall's vote) or of the willing (refused).

## 9. AI

- **Historical:** neither crown's bread taken for long (each winter's bread from the one that gave last); the hall unbought; the Bound Spears; the fire-line; the Sun Crown refused at the Refusal Moot.
- **Never under HISTORICAL:** a lord crowned.
- **Factors:** the lords' leans; the lean of both crowns; the winters; Vorheul's stirring.
- **Scenarios:** S1 historical start; S2 the hard winters (1750 to 1751); S3 a lord bought; S4 Fifth Age, the Refusal Moot.

## 10. The tree, focus by focus

### H. The Hall of Many Lords

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| lord_esroms_hall | The Hall of Many Lords (renamed) | — | 35 | Opens *The Hall of Many Lords* (3.1) and *A Crown Eats First* (3.2). | mechanic |
| the_hard_winters | The Hard Winters | lord_esroms_hall; available: 4A 1750 | 14 | Opens the dividing choice. | event |
| coldors_bread | Coldor's Bread | the_hard_winters; excl melkgards_bread, no_crowns_bread | 35 | The crown's coal and bread taken: Coldor's lean +15; one lord's lean to Coldor. | diplomacy |
| melkgards_bread | Melkgard's Bread | the_hard_winters; excl the other two | 35 | Melkgard Feeds taken: Melkgard's lean +15; one lord's lean to Melkgard. | diplomacy |
| no_crowns_bread | No Crown's Bread | the_hard_winters; excl the other two | 35 | Historical in the second winter. The hall feeds itself: stability −5% for a year; every lord's fealty +10. | identity |
| under_the_spears | Under the Spears | lord_esroms_hall | 35 | Opens *The Seven Spears* (3.3). | mechanic |
| the_eighth_lordship | The Eighth Lordship | lord_esroms_hall | 70 | Halgloch's tarn by marriage: Halgloch the eighth lordship (annexed by consent; an eighth vote). | map, identity |

### B. The Bound Spears

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| between_two_crowns | The Bound Spears (renamed) | under_the_spears | 70 | A league of the crownless steadings (Naepu, Omar, Halgloch, Pertolor): a faction that refuses every crown; the formable *The Bound Spears* when three join. | diplomacy, identity |
| the_herd_roads | The Herd Roads | between_two_crowns | 35 | The herd roads bought from Essenus's side (a road treaty; a state's claim). | map |

### E. The Edge

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_fire_line | The Fire-Line | under_the_spears | 35 | Unlocks *Light the Fire-Line* (the snowfield's edge: Vorheul's white dead cannot cross a lit line; claims on the edge's wild states). | unlock, map |
| the_troll_watch | The Troll-Watch | under_the_spears | 35 | Torrum's trolls watched: a Rime raid seen a month early; the spears' fear doubled. | mechanic |

### C. A Lord Crowned

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_lord_above_the_hall | A Lord Above the Hall | lord_esroms_hall | 70 | One lord crowned (a monarchy): the steadings that did not vote leave (released); the spears' fear lost. | identity, map |

### F. The Refusal (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_giving_ice | The Giving Ice | — | 35 | The mild years: the white dead loosened; the fire-line's upkeep doubled while it holds. | mechanic |
| the_refusal_moot | The Refusal Moot | — (available: the Sun Crown raised) | 35 | The hall's vote on the Sun Crown: of all (accepted: the crown's league) or of the willing (refused: the Bound Spears' standing +). | diplomacy |

**Total:** 7 (H) + 2 (B) + 2 (E) + 1 (C) + 2 (F) = **14** focuses against 37. Naepu's play is a vote, a refusal and an edge; the plan proposes 14 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Light the Fire-Line* | the_fire_line | a snowfield edge state | 25 PP | the line lit for a year | 365 d per state | in the Giving Ice |
| *Put It to the Hall* | lord_esroms_hall | a great decision | none | the vote (3.1) | — | always |

**Missions:** *Under the Spears* (every hall decision for a generation without a lord bought).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| H | 7 | 100% | 0 | Halgloch | 0 | 0 | 2 | 1 |
| B | 2 | 100% | a herd-road state | 0 | 0 | 0 | 1 formable | 0 |
| E | 2 | 100% | the edge | 0 | 0 | 0 | 0 | 1 |
| C | 1 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

H at columns 0 to 5, B at 7 to 8, E at 10 to 11, C at 13; F in its own band under H. About 14 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the fur markets, the hunting host, tales of the north (buildings, experience, flavour), the south burns' generic steps, Lord Esrom's single-lord court. Kept by key, renamed: `lord_esroms_hall`, `between_two_crowns` (under the new tree id `naepu`).

## 15. Achievement hooks

*Under the Spears*: pass every hall decision for a generation without a lord bought (hard). *The Refusal*: hold the Refusal Moot (hard). *Fire on the Field*: hold the fire-line through the Giving Ice's mild years (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Should the tree's id become `naepu`?** **Lead decision (recommended):** yes (answer 278); every reference migrated in the same change.

## 17. Asset needs

Focus badges paused. Decision icons: Light the Fire-Line, Put It to the Hall. Event pictures: The Seven Spears; The Hard Winters; The Refusal Moot.

## 18. Promotion

On the lead's approval the plan becomes Naepu's section of `docs/specs/05_focus_trees/regional/cold_lands.md` (replacing Fearno's) and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

# The Pine Crowns: a shared tier C tree with branches (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/north_lands.md` (the Pine Crowns' shared tree; Molot as a branch) and the realm file `docs/world/realms/north_lands.md` §4, in the form of `docs/plans/major_rework/brief.md`. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 15 (Sirtum); answer 268 (Agniy and Mine Den, labels as drawn); answer 278 (the Heodwa Lands' kept name); K68 (the Herring Peace sworn at the bridge of Sirtum; the path-stakes moved by night; the Hill Pact of 3A 806 on the horn with three gold rings; the stair from the High Gate in 3A 1022); K178 (Lorvik's writs, the High Gate's pledge); the approved Lerendor plan (*Molot Brought Over*, *The High Gate*, *Envoys to the Small Crowns*, the Writ Years); the Tolvael and Mina plans (the Pine League, the Small Crowns' Moot, the ore quay).

**Base material:** the realm file (Tolhon, Knorskar, Molot, Heodwa, Agniy, Mine Den, Nuatax, Hrakbrund behind the map, Eilaar, Lerendor); the current trees `zin_regional_molot` and `zin_shared_north_lands` (Tolhon, Heodwa and others run on it); the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs`: Molot's own tree has 33 focuses at about 18%; the shared North tree has 55 at about 15%. This plan replaces Molot's tree and takes Tolhon (TOL), Molot (MOO), Heodwa (HEO), Agniy and Mine Den (their world-build tags) off the shared North tree onto one Pine Crowns tree with a trunk and one branch per crown (`allow_branch` on `original_tag`, as the shared trees do today). Tolvael and Mina keep their own trees and lead or join the league through them.

---

## 1. What the tree is for

**The small crowns of the hills, the Onp and the north coast** are free crowns between the coast crowns (Lerendor, Silgour, Eilaar) that would share them out. Each keeps one unshared deed that is its standing among the others: Tolhon's herring, Molot's stakes, Heodwa's horn, Agniy's ring, Mine Den's quay (and Tolvael's log and Mina's pick in their own trees). When a coast crown presses one of them, the others may answer together: the Small Crowns' Moot.

- Lerendor's Compact courts each of them; Tolvael's league asks them to stand with it.
- History: they keep their deeds through the war; in the Fifth Age they refuse Lorvik's writs beside Tolvael in the Northern Crowns.

**The trunk's first real choice:** answer the Compact's invitation (the Sounding Whale's protection) or Tolvael's (the Pine League), or neither.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Herring Peace and the bridge of Sirtum; Molot's path-stakes; the Hill Pact's horn and rings; the stair from the High Gate | owner (K68; answers 15, 278) |
| Lerendor's pledge of the High Gate; Agniy's walk-out; Mine Den's quay | chapter canon (K178); labels (answer 268) |
| The Small Crowns' Moot, each crown's branch mechanics, the Hill Pact Restored, every focus and number | **proposed** |

## 3. The shared mechanics

### 3.1 The Small Crowns' Moot (the trunk, proposed)

- **Standing** (`zin_pine_standing`, per crown, 0 to 100): a crown's standing among the small crowns, raised by its unshared deed kept (each branch's mechanic) and by answering another's call.
- **Answer Together** (decision): when a coast crown presses a small crown (a demand for land, a writ, a toll), every small crown with standing 40 or more may join the answer (a defensive pact for the quarrel's span). Tolvael's *Call the Small Crowns* calls it from the Pine League's head.
- **A crown that refuses a call** loses standing with all the others (−15).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Trunk (block P) | The Small Crowns' Moot | The Compact, the Pine League, or neither | Standing; the answer together; against the writs |
| R2 Tolhon (block T) | The Herring Peace on the Onp | — | The Peace kept; Sirtum's treaties; Deelor |
| R3 Molot (block M) | The marsh and the last friend of the Treaty | Lorvik's writ or Parim's door | The path-stakes; Knorvik kept |
| R4 Heodwa (block H) | The Hill Pact and the High Gate | Redeem, buy or seize the Gate | The Gate freed; the Hill Pact Restored |
| R5 Agniy (block A) | The third ring | — | The ring given for a deed |
| R6 Mine Den (block Q) | The ore quay | — | The quay kept or sold |

## 5. Every way the small crowns grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| An isle by the Peace | Deelor (Knorskar's isle that Tolhon held), by a breach of the Peace answered | *Deelor Answered* (Tolhon) |
| A gate redeemed | the High Gate (Lerendor's pledge), with Hrakbrund freed of the writ | *Redeem the High Gate* (Heodwa) |
| A confederation | the Hill Pact Restored (Heodwa, Agniy and a freed Hrakbrund) | *The Hill Pact Restored* (Heodwa) |
| A league | the Pine League or the Pine Crowns (Tolvael's) | the trunk |
| A protector | the Compact's protection (Lerendor) or Aenor's door (Molot) | the trunk; Molot |

## 6. Conflicts short of war

Fishing-ground quarrels and the Peace's breaches; Molot's standoffs with Lorvik and Parim's envoys; the High Gate's pledge quarrel and petitions to Vaagvik; Agniy's walk-out; Mine Den's quay-tax quarrel with Mina.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Lerendor's plan | *Envoys to the Small Crowns* (the Compact's invitation); *Molot Brought Over*; *The High Gate* (Heodwa's demand); the Writ Years |
| Tolvael's and Mina's trees | the Pine League and the Small Crowns' Moot; Mine Den's quay |
| Eekedor's plan | petitions to the Court at Vaagvik |
| Eilaar's plan | Eilaar's boats on the Onp (the Herring Peace) |
| Peoples: men, Courts and Fealty | `zin_pp_men_homage_open` read as the small crowns' answer together (the request in Tolvael's plan); `zin_pp_men_add_fealty`. |

## 8. The Fifth Age (proposed; a branch of the trunk behind `allow_branch` on `zin_pp_fifth_age`)

- **Against the Writs** (F15): every small crown's refusal of Lorvik's writs, beside Tolvael.
- **The Herring Peace sworn by both Leren crowns** (Tolhon).
- **Knorvik's harbour** against Lorvik's Writ Years (Molot).
- **The Writ Years decide the High Gate** (Heodwa).

## 9. AI

- **Historical:** each crown keeps its deed; the Compact's invitation refused by Molot and Heodwa, taken by Tolhon's fishers only for the Onp's peace (the plan's reading); Molot leans to Parim after CP 12; Heodwa protests the pledge yearly and tries to redeem the Gate in the war; against the writs in the Fifth Age.
- **Never under HISTORICAL:** the High Gate seized by force; the Peace broken by Tolhon.
- **Factors:** standing; Lerendor's Compact and writs; the Pine League.
- **Scenarios:** S1 historical start; S2 a coast crown's demand (the answer together); S3 CP 12 (Molot's door); S4 the war (the Gate's redemption); S5 Fifth Age, the writs.

## 10. The tree, focus by focus

### P. The Trunk (every member)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_small_crowns_moot | The Small Crowns' Moot | — | 35 | Opens standing and *Answer Together* (3.1). | mechanic, unlock |
| the_compacts_invitation | The Compact's Invitation | the_small_crowns_moot; excl the_pine_leagues_call | 35 | The Sounding Whale's protection taken (Lerendor's protection offer accepted; standing −10). | diplomacy |
| the_pine_leagues_call | The Pine League's Call | the_small_crowns_moot; excl the_compacts_invitation | 35 | Tolvael's league joined (or its crown's homage); standing +10. | diplomacy |
| neither_crown | Neither Coast nor Log | the_small_crowns_moot | 35 | The crown stays its own: a coast crown's demand on it may be refused at no opinion cost with third crowns once a decade. | identity |
| against_the_writs | Against the Writs | the_small_crowns_moot; allow_branch: `zin_pp_fifth_age` | 35 | The writs refused (F15): a defensive pact with Tolvael and every member against Lerendor for the Sceptre War's span. | diplomacy |

### T. Tolhon (allow_branch: TOL)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_herring_peace | The Herring Peace | the_small_crowns_moot | 35 | Opens *The Herring Peace* (every Onp coast realm gains from the fishing while it holds; a breach gives every Onp realm a cause against the breaker). | mechanic |
| the_bridge_of_sirtum | The Bridge of Sirtum | the_herring_peace | 35 | *Swear on the Bridge*: a treaty sworn at Sirtum costs twice as much to break (opinion and stability for the breaker). | unlock |
| eilaars_boats | Eilaar's Boats | the_herring_peace | 35 | Eilaar's boats testing the Peace: a treaty at Sirtum (Eilaar's opinion +, the Peace kept) or a breach answered (a cause). | diplomacy |
| deelor_answered | Deelor Answered | eilaars_boats | 35 | Knorskar's isle of Deelor, which Tolhon held: a claim, or Knorskar's barrow-bands kept for it by treaty. | map |
| the_capes_refugees | Boats for the Capes | the_herring_peace; available: `zin_zol_rising` | 35 | The Onp's fishers carry refugees from the capes (manpower; Eilaar's opinion +25). | diplomacy |
| sworn_by_both_crowns | Sworn by Both Crowns | the_bridge_of_sirtum; allow_branch: `zin_pp_fifth_age` | 35 | The Herring Peace sworn by both Leren crowns at Sirtum: the one treaty of the Sceptre War neither breaks. | diplomacy |

### M. Molot (allow_branch: MOO)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_margravate | The Path-Stakes (renamed) | the_small_crowns_moot | 35 | Opens *The Path-Stakes*: an army invading Altovian's marsh can be led astray and drowned (a defensive event against attackers in the marsh). | mechanic |
| the_treatys_last_friend | The Treaty's Last Friend | the_margravate; available: CP 12 | 35 | Molot as Aenor's one door on the island: Aenor's guarantee and access; Lorvik's worry (Lerendor's opinion −20). | diplomacy |
| lorviks_writ_offered | Lorvik's Writ Offered | the_margravate; excl the_treatys_last_friend | 35 | Lerendor's *Molot Brought Over* answered: the writ taken (a Lerendor subject with Knorvik kept). | map |
| knorviks_harbour | Knorvik's Harbour | the_treatys_last_friend \| lorviks_writ_offered | 35 | Knorvik's harbour kept from every writ (a naval base the guarantor may use; the Writ Years' demand refused by the stakes). | mechanic |
| the_stakes_moved | The Stakes Moved | the_margravate; available: an invader in the marsh | 35 | The stakes moved by night: the drowning's chance doubled for that war. | mechanic |

### H. Heodwa (allow_branch: HEO)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hill_pact | The Hill Pact | the_small_crowns_moot | 35 | Opens *The Hill Pact*: Hrakbrund's dwarves come to the council's aid, and the council to theirs, while the Pact is kept. | mechanic |
| the_high_gate_question | The High Gate Question | the_hill_pact | 35 | Opens the Gate's three ways: *Redeem the Gate* (silver), *Buy the Gate* (a petition at Vaagvik), *Seize the Gate* (a war goal, free only). | unlock |
| the_yearly_protest | The Yearly Protest | the_hill_pact | 35 | The pledge protested at Vaagvik each year: Lerendor's opinion −5 a year and the Court's ruling sought. | diplomacy |
| redeem_the_high_gate | Redeem the High Gate | the_high_gate_question; available: Lorvik at war or the Writ Years | 70 | The Gate redeemed with Nuatax's road and Hrakbrund's lord: the High Gate transferred, Hrakbrund freed of the writ. | map |
| the_hill_pact_restored | The Hill Pact Restored | redeem_the_high_gate; available: Agniy's ring | 105 | Unlocks the formable *The Hill Pact Restored* (Heodwa, Agniy and a freed Hrakbrund). | identity, unlock |

### A. Agniy (allow_branch: Agniy's tag)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_third_ring | The Third Ring | the_small_crowns_moot | 35 | Opens *The Third Ring*: the Pact cannot be sworn anew without Agniy's ring. | mechanic |
| a_deed_not_coin | A Deed, Not Coin | the_third_ring | 35 | The ring given only for a deed: the High Gate freed (the ring goes to Heodwa's council; Agniy's seat restored). | diplomacy |
| the_walk_out_kept | The Walk-Out Kept | the_third_ring | 35 | The council refused while the Gate is pledged: standing +10; the council's opinion −10. | identity |

### Q. Mine Den (allow_branch: Mine Den's tag)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ore_quay | The Ore Quay | the_small_crowns_moot | 35 | Opens *Close the Quay* (Mina's ore stopped from its buyers). | unlock |
| the_quay_tax | The Quay-Tax | the_ore_quay | 35 | Mina's quay-tax answered: paid by treaty, refused, or a Korn bride for the guild's master. | diplomacy |
| the_guild_kept | The Guild Kept | the_quay_tax | 35 | The quay kept from the Korn kings: a guarantee from the Compact or the league. | diplomacy |

**Total:** 5 (P) + 6 (T) + 5 (M) + 5 (H) + 3 (A) + 3 (Q) = **27** focuses. A crown plays its trunk (5) and its own branch (3 to 6): 8 to 11 focuses each, real every one, which is what one- and two-state crowns carry.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Answer Together* | the_small_crowns_moot | a coast crown presses a small crown | 25 PP | 3.1 | 180 d | at standing 40 |
| *Swear on the Bridge* | the_bridge_of_sirtum | a treaty | 25 PP | a doubled breach cost | — | always |
| *Redeem / Buy / Seize the Gate* | the_high_gate_question | the Gate pledged | silver, a petition, or a war | the Gate | 365 d | redeem in the war |
| *Close the Quay* | the_ore_quay | Mina's ore | none | Mina's buyers stopped | 180 d | in the quay-tax quarrel |

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| P | 5 | 100% | 0 | 0 | 0 | 0 | 1 | 1 |
| T | 6 | 100% | Deelor | 0 | 0 | 0 | 0 | 1 |
| M | 5 | 100% | 0 | 0 | 0 | Molot (to Lerendor) | 0 | 0 |
| H | 5 | 100% | 0 | the High Gate | the Gate (free) | Hrakbrund (confederation) | 1 formable | 1 |
| A | 3 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| Q | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |

## 13. Layout intent

The trunk at columns 0 to 4 (rows 0 to 1, with *Against the Writs* at the trunk's foot in the Fifth Age band); each branch in its own columns beside it (T 6 to 9, M 11 to 13, H 15 to 18, A 20 to 21, Q 23 to 24), each hidden to the crowns it does not belong to. About 25 columns by 6 rows; the K189 method, with the render taken once per member.

## 14. Cut, merged and kept

Molot's own tree goes (its margravate key kept as the branch's root; the march fortresses, the economy and the holds' experience cut). Tolhon, Heodwa, Agniy and Mine Den leave the shared North tree; the shared tree stays for the realms that keep it.

## 15. Achievement hooks

*The Stakes Moved*: destroy an invading army in Altovian's marsh (hard). *The Horn Sworn Again*: form the Hill Pact Restored (very hard). *The Herring Peace Kept*: reach 1800 with the Peace unbroken and sworn by both Leren crowns (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Does Tolhon take the Compact's protection on the historical course?** **Lead decision (recommended):** yes, only for the Onp's peace, while Molot and Heodwa refuse it, so the Compact and the league both have members on the island.

## 17. Asset needs

Focus badges paused. Decision icons: Answer Together, Swear on the Bridge, the Gate's three ways, Close the Quay. Event pictures: The Small Crowns' Moot; The Bridge of Sirtum; The Path-Stakes; The Horn of the Hill Pact; The Ore Quay.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/shared/pine_crowns.md` and a short mechanic spec; the Fifth Age focuses stay proposed until the owner approves their batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

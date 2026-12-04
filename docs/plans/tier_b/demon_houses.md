# The Houses (Demon, Dolon, Khorvrath, Demonwig): a shared tier B tree with branches (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (the Houses share one tree) and the realm file `docs/world/realms/ember_lands.md`, in the form of `docs/plans/major_rework/brief.md`. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 255, 257, 272 (the demons varied after the twelve accepted kinds, never all boars, no tongues; their thralls men who are no longer men); the Peoples of Aoaz (demons are corrupted immortals, most of them fallen angels; the lords of the houses fallen archangels); K68 (the houses' crafts; Khorvrath's broken horn; Khirara's salt crown); answer 24 and F18 (Dolon's forges in the Thunder Salt, late and rare); the approved Volgan plan (the Ring of Names, Ulgoch's Seal, the houses' precedence, the Recall of 4A 1764: Dolon follows whoever pays, Khorvrath and Demon stay with the Gate); the peoples' spec `demons.md`.

**Base material:** the realm file (the demon houses, the Nether, Khrazael); the conflicts `ember_recall_of_houses`, `ember_house_precedence`; the current trees `zin_regional_demon` (30 focuses) and `zin_regional_dolon` (30 focuses); Khorvrath and Demonwig have none.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs`: Demon's tree about 20%, Dolon's about 7%. This plan replaces both with one tree, `regional_demon_houses`, used by Demon, Dolon, Khorvrath and Demonwig, with a shared trunk and one branch per house (`allow_branch` on `original_tag`). Nezer keeps its own tree.

---

## 1. What the tree is for

**The four houses on 1 Thaw 4A 1748** are demons over thralls, full subjects of Nazerun, each with one craft: Demon (1 state, the first house, a lord of the house of Demon) wants to stand first; Dolon (1 state, the house of oaths, Queen Khirara in her salt crown) follows whoever pays; Khorvrath (2 states, the house of beasts, Gorrach, a fallen archangel) would follow Volgan anywhere; Demonwig (1 state, the north-east strip) wants to be admitted as an equal. They came up out of the Halls in the Second Age and swore to the Dominion under Ulgoch's seal, so the King of Demons holds a hand on Volgan's league.

- History: they sail, breed and forge for the march of 1755; at the Recall of 4A 1764 each chooses: the Recall, the Gate, or itself. The precedence feuds of the houses that stay run to the end of the age.

**The trunk's first real choice** is the Recall's (Fifth Age): a house's choice is a branch of its tree, not a flag.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The houses' crafts and roots; Ulgoch's seal on their oaths | owner (K68); chapter canon |
| Demons varied, never all boars; thralls men no longer men | answers 255, 257, 272 |
| The Recall of 4A 1764 and the houses' historical choices | Volgan plan; proposed (F08) |
| Demonwig, a younger house never admitted | proposed (realm file) |
| Precedence as a ledger, the Salt Oaths, the House of Beasts, the Admission, every focus and number | **proposed** |

## 3. The shared mechanics

### 3.1 Ulgoch's Seal (shared with the Volgan and Nether trees, proposed)

Every house's oath to Nafeher carries Ulgoch's seal. When Nazerun's strength falls below a threshold (the Volgan plan's ring), the Nether may recall a house (the Recall). The trunk reads the seal: a house may *Renew the Seal* (the oath's strength +; the Recall's pull −) or *Let the Seal Lie* (the Recall's pull +).

### 3.2 Precedence (the demons' system, read by the trunk, proposed)

The houses' shared ledger of insults, duels and stolen thralls (`zin_pp_demons_precedence`) decides who stands first. The trunk's decisions:
- *Send an Insult* (another house's precedence −5, its opinion −20);
- *Steal Thralls* (a raid on another house's strip: manpower; precedence +5; a cause for the robbed);
- *Call a Duel of Champions* (a general against a general; the winner takes precedence +20 and the title "first" if it was the loser's).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Trunk (block P) | The seal and the precedence | Renew or let lie | Precedence; the Recall's choice |
| R2 Demon (block D) | First Among Houses | — | The title of first; the Houses Unsworn |
| R3 Dolon (block O) | The Salt Oaths | Sell the seal or keep it | Pacts that cannot be broken; the forges of the Thunder Salt |
| R4 Khorvrath (block K) | The House of Beasts | — | War-beasts sold; the Gate's strongest follower |
| R5 Demonwig (block W) | The Admission | By service, by marriage, or by the Gate | The Demonwig Admitted |
| R6 The Recall (block F, Fifth Age) | Ulgoch calls | The Recall, the Gate, or itself | Each house's side for the age |

## 5. Every way the houses grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| Thrall-lands by claim | the strip's and the isle's thrall-lands beside each house | *Thrall-Lands* (trunk) |
| Vassalage by pact | a lesser house (Demonwig, if admitted on terms) bound by a pact | *A House Bound* (Demon) |
| A pact of equals | the Houses Unsworn (houses free of Nafeher, answering to the Halls) | *The Houses Unsworn* |
| Sale abroad | beasts and oaths sold across the Sound (opinion, subjects by oath) | Khorvrath's and Dolon's branches |
| Identity | the Demonwig Admitted; the Houses Unsworn | blocks W, D |

## 6. Conflicts short of war

`ember_house_precedence` (insults, duels of champions, stolen thralls); `ember_recall_of_houses` (pacts, bought houses); `dark_stolen_name` if the Nether's own court is touched.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Volgan's plan | the Ring of Names; Ulgoch's Seal; the march; the Empty Gate; the Recall's historical choices |
| The Nether's tree | the Recall's pull; the Houses Unsworn |
| The Thunder Salt (F18) | Dolon's forges, captured or not |
| The demons' system (`demons.md`) | `zin_pp_demons_add_precedence` (the trunk's precedence); `zin_pp_demons_pact_open` (Dolon's salt oaths with mortal realms); `zin_pp_demons_burning` (the thrall-lands). **Request to the peoples' lane:** the trunk's precedence and the demons' system's precedence should be the one ledger. |

## 8. The Fifth Age (proposed; the trunk's branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Recall** (4A 1764): each house chooses; historically Dolon follows whoever pays, Khorvrath and Demon stay with the Gate, and Demonwig takes the Gate's side when others leave, which is its road to admission.
- **The precedence feuds** of the houses that stay run to the end of the age.
- **Dolon's forges** in the late years are among those where powder is made (F18), if the Hunt holds them.

## 9. AI

- **Historical:** the seal renewed; precedence by insults and stolen thralls, rarely a duel; Dolon sells its seal; Khorvrath's beasts for the march; Demonwig's service; the Recall as the Volgan plan has it.
- **Never under HISTORICAL:** a duel of champions before 1755; the Houses Unsworn before the Recall.
- **Factors:** precedence; the ring's strength; the Nether's pull; the Gate's claimants.
- **Scenarios:** S1 historical start; S2 a duel; S3 the march; S4 Fifth Age, the Recall.

## 10. The tree, focus by focus

### P. The Trunk (every house)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_houses_seal | Ulgoch's Seal | — | 35 | Opens *Renew the Seal* and *Let the Seal Lie* (3.1). | mechanic, unlock |
| the_ledger_of_precedence | The Ledger of Precedence | the_houses_seal | 35 | Opens the precedence decisions (3.2). | unlock |
| thrall_lands | Thrall-Lands | the_houses_seal | 35 | Claims on the thrall-lands beside the house (the strip's and the isle's wild or thrall states). | map |
| the_houses_answer | The Houses' Answer | the_ledger_of_precedence; allow_branch: `zin_pp_fifth_age` | 14 | The Recall's choice opens. | event |
| the_recall_heeded | The Recall Heeded | the_houses_answer; excl the_gate_kept, the_house_alone | 35 | The house goes under the Halls: the Ring cut; the Nether's subject. | map, identity |
| the_gate_kept | The Gate Kept | the_houses_answer; excl the other two | 35 | The house stays sworn: the Gate-Wardens' favour; precedence +10 (for staying). | diplomacy |
| the_house_alone | The House Alone | the_houses_answer; excl the other two | 70 | Neither: a house free of both, bought and selling (independence; the Houses Unsworn's way). | identity |

### D. Demon (allow_branch: Demon)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_horned_court | First Among Houses (renamed) | the_houses_seal | 35 | The title of "first": precedence +15 while held; a duel lost costs it. | identity |
| first_of_the_sworn | The Champion's Challenge (renamed) | the_horned_court | 35 | *Call a Duel of Champions* at half cost; the house's champion a unique general. | unlock |
| a_house_bound | A House Bound | first_of_the_sworn | 35 | A lesser house bound by a pact (Demonwig on terms: a vassal by pact). | map |
| the_houses_unsworn | The Houses Unsworn | a_house_bound \| the_house_alone | 105 | Unlocks the formable *The Houses Unsworn* (houses free of Nafeher, answering only to the Halls, a pact of equals). | identity, unlock |

### O. Dolon (allow_branch: Dolon)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| court_of_the_dead_sea | The Salt Oaths (renamed) | the_houses_seal | 35 | Opens *Write in Salt*: a pact with any realm that, once written in Dolon's salt, cannot be broken without the breaker losing its next ruler. | unlock |
| the_salt_crown | The Salt Crown | court_of_the_dead_sea | 35 | Khirara's crown of brine-crystals: the house's oath to whoever pays is its law (a bought house follows the highest offer at the Recall). | identity |
| sell_the_seal | Sell the Seal | the_salt_crown; excl keep_the_seal | 35 | Historical. The seal sold to the highest payer: income; Dolon's Recall choice goes to whoever pays. | diplomacy |
| keep_the_seal | Keep the Seal | the_salt_crown; excl sell_the_seal | 35 | The seal kept: the salt oaths' price doubled; Dolon chooses for itself. | identity |
| forges_of_dolon | The Forges of Dolon (kept) | the_salt_crown; available: F18 begun | 35 | The sulphur forges where the Thunder Salt can be made: a special project if Dolon holds them, a prize if the Hunt does. | unlock |

### K. Khorvrath (allow_branch: Khorvrath)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_house_of_beasts | The House of Beasts | the_houses_seal | 35 | Opens *Sell War-Beasts* (a beast company to a buyer realm for a year). | unlock |
| the_broken_horn | The Broken Horn | the_house_of_beasts | 35 | Gorrach's horn broken on the Nether Maw's rim: Khorvrath's beasts fight for the Gate at full strength (the march's beasts +). | mechanic |
| the_gates_strongest | The Gate's Strongest | the_broken_horn | 35 | The house's oath the Ring's surest: precedence +10 while the Gate stands. | diplomacy |

### W. Demonwig (allow_branch: Demonwig)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_strip_unadmitted | The Strip Unadmitted | the_houses_seal | 35 | Opens the Admission's three ways. | unlock |
| admitted_by_service | By Service | the_strip_unadmitted; excl admitted_by_marriage | 35 | Service to the Gate counted: each war fought for it precedence +10. | mechanic |
| admitted_by_marriage | By Marriage | the_strip_unadmitted; excl admitted_by_service | 35 | A marriage into an old house (Demon's or Khorvrath's line): precedence +20; a vassal tie offered. | diplomacy |
| the_demonwig_admitted | The Demonwig Admitted | admitted_by_service \| admitted_by_marriage \| the_gate_kept; available: precedence 60, or the Gate's side kept when others left | 70 | Unlocks the identity *The Demonwig Admitted* (a house of the first rank). | identity |

**Total:** 7 (P) + 4 (D) + 5 (O) + 3 (K) + 4 (W) = **23** focuses. A house plays the trunk (7) and its branch (3 to 5): 10 to 12 focuses each, all real.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Renew the Seal* / *Let the Seal Lie* | the_houses_seal | — | 25 PP | 3.1 | 365 d | renew under HISTORICAL |
| *Send an Insult* / *Steal Thralls* / *Call a Duel of Champions* | the_ledger_of_precedence | another house | 10 / 25 / 50 PP | 3.2 | 90 / 180 / 365 d | insults and thralls |
| *Write in Salt* | court_of_the_dead_sea | a realm at opinion 0 or more | 50 PP | a salt pact | 365 d | for pay |
| *Sell War-Beasts* | the_house_of_beasts | a buyer | none | a beast company sold | 365 d | to the Gate's friends |

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| P | 7 | 100% | thrall-lands | 0 | 0 | 0 | 2 | 2 |
| D | 4 | 100% | 0 | 0 | 0 | Demonwig (pact) | 2 | 1 |
| O | 5 | 100% | 0 | 0 | 0 | salt-pact realms | 2 | 1 + 1 project |
| K | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| W | 4 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |

## 13. Layout intent

The trunk at columns 0 to 4 (the Recall's three at its foot in the Fifth Age band); the branches beside it (D 6 to 8, O 10 to 13, K 15 to 16, W 18 to 20), each hidden to the other houses. About 21 columns by 6 rows; the K189 method, rendered once per house.

## 14. Cut, merged and kept

Demon's and Dolon's own trees go (their keys `the_horned_court`, `first_of_the_sworn`, `court_of_the_dead_sea` and `forges_of_dolon` kept in the branches); their cinder forges, black galleys, marches and hosts are cut (buildings and experience).

## 15. Achievement hooks

*Stood First*: as Demon, win the precedence through a duel of champions (hard). *A Seal in Salt*: have a rival keep a pact because it was written in Dolon's salt (hard). *Admitted at Last*: as Demonwig, be named an equal house without a war (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **What does Demonwig do at the Recall?** **Lead decision (recommended):** it takes the Gate's side when the others leave, and that is its road to admission.

## 17. Asset needs

Focus badges paused. Decision icons: Renew the Seal, Send an Insult, Steal Thralls, Call a Duel of Champions, Write in Salt, Sell War-Beasts. Event pictures: Ulgoch's Seal; A Duel of Champions; The Salt Crown; The Recall.

## 18. Promotion

On the lead's approval the plan becomes the Houses' section of `docs/specs/05_focus_trees/regional/ember_lands.md` (replacing Demon's and Dolon's) and a short mechanic spec; the Fifth Age focuses stay proposed until the owner approves their batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

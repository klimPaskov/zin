# Zol (Umbravel): the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Gala); its lore stays proposed. Written 28 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and the Mirolon, Coldor, Noris, Magical Forest and Gala plans as the next examples. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new element is marked *proposed*. The tree id stays `zol`; the realm is Umbravel under roster v2, led by Kusven.

**The rules this tree must never break** (the vault, the Canon Policy and the Umbravel spec's own list; they bind every focus and text):
- Zol takes no body and does not take the field. The being who comes forth is Kusven, his most loyal servant, whom he made (K114).
- No servant of Zol but Kusven is named, described or ranked; the others are only the orders the vault names (Great Spirits, Lesser Spirits, New Gods).
- Nobody is said to keep Furviatlon, and nothing says what feeding is.
- The wandering dead are not Zol's soldiers; not every dead thing is his.
- Cruelty and dishonour feed Zol more than honest death, and no voice, chronicle or tooltip states it (answer 49).
- Nobody knows what stood in the north before Zol made it desolate (answer 7).
- Zol is never destroyed; what Kusven's wound cost him and who governs Umbravel for Zol in the Fifth Age stay open.
- No text names Afrit; no text names Einar unless its focus needs `zin_einar_returned` or a later flag. Game text writes Šodolôro (decision S11).

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answers 7, 10, 25, 49, 50, 64, 65, 116, 119, 127, 150 and 260; K55, K68, K107, K114, K139 and K145.

**Base material:** the realm file `docs/world/realms/umbravel.md` (Umbravel, the Hushed Cape, Sacomananos, the Bloody Forest as its subject); the conflict map `docs/world/conflicts.md` §7; the mechanics `docs/specs/04_mechanics/zols_mistake.md` (the Presence under the Fading, the servants' bonds, the black islands, the hosts, the deathless dead, the rising, Zol and Volgan, the Convergence, after the withdrawal) and `docs/specs/04_mechanics/the_waking.md` (the count of the world's dead, its stages, the host and the hoard, the beasts); the current spec `docs/specs/05_focus_trees/major/zol.md`; the layout pass `docs/plans/focus_layout/zol_k189.md`; the Fifth Age proposal (F14, F19, §2).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_zol`, strict substance by route: the Servants 24%, the Silence of the North (the Presence, its routes and the Rising) 53%, the Seat 25%, the Black Islands 27%, the Dead 13%: about 32% by focus count (the lead's ranking gave 57%). The tree has 97 focuses on 24 columns; one claim and three war goals, all after the rising. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**One correction to canon.** Today's Convergence branch has Zol take form (*The Presence Takes Form*, *A Fraction of a God*, `zin_zol_manifested`). Canon (K114 and the vault's Kusven) says Zol takes no body: Kusven comes forth, breaks Horos's blue sword, is wounded by a shard and withdraws as Lerion and the ancient spirits die opposing him (CP 23). This plan replaces that branch with *The Servant's Hour* (block H). The mechanic's manifestation flags are renamed with it (section 22).

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Umbravel is the whole black north from the Kusmeel's shore to the map's edge, every black isle of the Kusmeel, the Hushed Cape at the East's northern tip, and a march on the mainland under the Herrodon crest: 124 states with no living people. Kusven rules from Šodolôro; Furviatlon is its harbour and muster point; the Bloody Forest inside the Wall is its subject.

- **It is bound.** The First Eshbein stands in ranks in the dead north and does not move until the count of the world's dead wakes it (answer 25). Umbravel cannot declare war before the rising.
- **It is starved by peace.** A peaceful world starves Zol and a world at war feeds him. The four wars of the first day and Aenor's breaking fill the count.
- **It is not believed.** No court believes the fishers who tell of black hulls among the isles.
- **Its power grows very slowly** under the Fading and Aoaz's own magic; the servants of the three orders sustain the Presence.
- **History.** At the Waking (CP 16) the host leaves the mainland, the Second Eshbein is raised, and Eilaar's capes and the fishers' isles are struck first; the dead come south through the islands and the straits; they clash with Volgan and later briefly join him; when Volgan's body is broken Kusven takes the field (CP 22 to 23), breaks the blue sword, is wounded and withdraws; the hosts lose coherence and leave a wasteland full of dead.

### The big choices

1. **How the service is kept:** concealed (fewer rumours) or open (more power, more tales).
2. **When to rise:** the Appointed Hour, the Hastened Hour, or the Long Patience.
3. **How the isles wake:** dark and slow, or loud and fast.
4. **Where the dead go first:** the capes, the strait, the elven edge, the Door in the East, or south to Aenor.
5. **Whether to hold the leash** on the Bloody Forest or loose it.
6. **The Servant's Hour:** when to send Kusven, and what the withdrawal leaves.
7. **The Fifth Age:** the Long Silence, the Grave Lands, the Isle-Taking, and the Second Gathering, which ends the age on a threshold.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Zol is the only Old God in Aoaz; the Fading and Aoaz's magic deny him a body and free use of his power; his power grows very slowly | established |
| Great Spirits, Lesser Spirits and New Gods serve and sustain him, identities unknown | established |
| Kusven, his most loyal servant, whom he made, leads the realm from Šodolôro; Furviatlon its harbour | established (K114) |
| The First Eshbein bound until the count wakes it; peace starves Zol, war feeds him | established (answer 25) |
| His dead rise and come south through the islands and straits; ordinary weapons cannot end them, potent magic can | established |
| They clash with Volgan's dead and later briefly join them against Einar | established |
| Kusven breaks Horos's sword, is wounded by a shard and withdraws as Lerion and the ancient spirits die; Zol is not slain | established |
| The Bloody Forest is a wild realm of Zol's beasts, Umbravel's subject | established (answers 10, 127) |
| The Hushed Cape; the march under the Herrodon crest | established (answers 50, 116, 127) |
| Cruelty feeds Zol more than honest death, unknown to all | established (answer 49) |
| The land's features (the black ranges, the Dry Rivers, the ash plains, the Basin, the isles' names) | answers 7, 119; chapter |
| The Still Sea, the Unanswered Seat, the Grave Lands, the Long Silence, the Isle-Taking, the Second Gathering's form | proposed (realm file; F19) |
| Every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3. Umbravel has no diplomacy, so its substance is mechanic (the Presence, the count, the hosts and the isles drive the rising and its strength), map (war goals after the rising, the Long Stillness, the Grave Lands), identity (the realm's stages) and the few pacts the dead keep (the Black Compact, the leash).
- **No war before the rising.** `can_not_declare_war` holds until `zin_zol_rise` clears it; every war focus needs `zin_zol_rising`.
- **The rules above** bind every text.
- **No character is recruited, named or promoted** except Kusven's own roles (the Servant's Hour). Hosts are numbered (the First Eshbein, the Second).

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **The Presence** (`zin_mistake_power`) | The rising's earliest date by route; the host cap; the Servant's strength; the Second Gathering. |
| **The count of the world's dead** (the Waking spec) | The Waking's stages; the bound host's release; the Hidden Weight (cruel deaths count more). |
| **The bonds** (`zin_zol_bond_great`, `_lesser`, `_divine`) | Which servant decisions are open; the Convergence. |
| **The Fading pressure** | How slowly the Presence grows. |
| **The Convergence** | When the Servant may come forth and how long he holds the field. |
| **The isles woken** | Musters, black hulls, rumours, landing grounds. |

## 5. Umbravel's own mechanics

The Presence, the bonds, the isles, the hosts, the deathless line, the rising and the Convergence stay as the mechanic has them. The rework adds three mechanics of the realm file and corrects the fourth.

### 5.1 The Still Sea (proposed)

The Kusmeel lies windless. Living fleets under sail move slowly on it, and the black ships do not need wind.
- The Kusmeel's sea regions carry a strategic-region modifier for living navies (naval speed −30%, attrition +); Umbravel's black hulls ignore it.
- *The Still Sea* (focus) raises the effect for a decade; the Fifth Age's Isle-Taking and the living's Basin expeditions pay for it.

**Engine evidence:** strategic-region weather and naval modifiers; `add_dynamic_modifier` on countries with a scope test [docs]; [unverified]: a navy modifier limited to a set of sea regions (otherwise a country modifier on the living coastal realms while their fleets are in the Kusmeel).

### 5.2 The Leash (proposed, with the Bloody Forest)

The beasts' night raids follow Umbravel's power. Before the Waking, Umbravel cannot command the beasts; after it, it may loose the forest on its southern neighbours through the subject's war; after CP 23 the leash slackens.
- *Hold the Leash* or *Loose the Forest* (decisions, section 15.2): holding keeps the beasts to night raids (the Waking spec's raids); loosing sends the forest to war with one southern neighbour (Konori, Baelimor, Valdaren or Ildanor) through the subject.
- After CP 23, the leash slackens: the forest's own AI governs it, and the Night's End (F14) is the living's clearing.

### 5.3 The Servant's Hour (corrects the manifestation, proposed)

When Volgan's body is broken (CP 22) and the Convergence is full, *Send the Servant* (`zin_zol_send_kusven`, when `zin_kusven_can_come_forth` holds; flag `zin_kusven_forth`) gives Kusven a field marshal role at the front for a span set by the Convergence. The journey and the Glo spec own the duel: Kusven breaks Horos's blue sword, drains the bearer, is wounded by a shard, and withdraws when Lerion and the ancient spirits die opposing him (CP 23).
- The withdrawal (`zin_kusven_withdraw`: `zin_kusven_withdrawn`, with `zin_kusven_wounded`, `zin_horos_sword_broken` and `zin_lerion_dead` set by the duel) removes Kusven's field role; the hosts lose coherence and fall back; the realm takes the identity *Umbravel Withdrawn*.
- What his wound cost is never stated; the Fifth Age's Unanswered Seat keeps it open.

### 5.4 The Grave Lands (Fifth Age, proposed)

Where the hosts fell back, the land they held south of the low north is left full of dead with no allegiance. Those states are released as wild (outside Umbravel) at the withdrawal; the living clear them by decisions (burn the dead, lay them to rest, settle the land), which is a way of growing for the living (answer 273). In the Second Gathering, a Grave Land left uncleared for ten years may fall back under the dead (section 14).

## 6. Route families

### R1. The Servants (block A)

**Premise:** the three orders who sustain the Presence. **Exclusive choices:** a concealed allegiance or service without shame. **Payoff:** the servant decisions; the rumours' rate; the Convergence's ground.

### R2. The Presence and the Hour (block B)

**Premise:** a bodiless Old God kept present under the Fading. **Exclusive choices:** the Appointed Hour, the Hastened Hour or the Long Patience. **Payoff:** the rising's earliest date and its strength.

### R3. The Seat and the Still Sea (block C)

**Premise:** Šodolôro, Furviatlon and the black wastes. **Payoff:** musters; the wastes hardened; the wandering dead let be; the Still Sea.

### R4. The Black Isles (block D)

**Premise:** the isles stir one by one. **Exclusive choices:** keep the isles dark or let them talk. **Payoff:** every isle woken; the island hosts; black hulls; the Teeth of the Hushed Cape.

### R5. The Dead (block E)

**Premise:** the deathless hosts. **Payoff:** the deathless line; the first host; the fallen returning; what can end them.

### R6. The Rising (block F)

**Premise:** the Waking. **Payoff:** war goals on the capes, the strait, the elven edge, the East's north coast and Aenor; the clash with Volgan and the brief accord; the Long Stillness.

### R7. The Leash and the March (block G)

**Premise:** the Bloody Forest and the Sacomananos. **Payoff:** the forest held or loosed; the march's muster; the throwing stones.

### R8. The Servant's Hour (block H)

**Premise:** the Convergence and Kusven's coming forth. **Payoff:** the Servant at the front; the blue sword broken; the withdrawal and the Grave Lands left.

### R9. The Long Patience (block I)

**Premise:** the route that waits. **Payoff:** no rising, or a late one; a Presence vast and quiet.

### R10. The Fifth Age tree (`zol_fifth`)

The Long Silence, the Unanswered Seat, the Grave Lands, the Isle-Taking, the Second Gathering (section 10).

## 7. Every way Umbravel grows (and shrinks)

| Way | Where | Focus or decision |
| --- | --- | --- |
| War goals after the rising | Eilaar's capes and the fishers' isles; Lerendor's northern shore; the elven edge (Herrodon and Teste, through the march); Halqud's north coast (through the Hushed Cape); Aenor | block F |
| The Long Stillness | where whole realms have died: land the dead hold falls silent (no manpower, no harvest) | *The Long Stillness* |
| Subject war | the Bloody Forest loosed on a southern neighbour | *Loose the Forest* |
| Musters on new ground | the black isles; the Sacomananos; the Hushed Cape | blocks C, D, G |
| Shrinking at the withdrawal | the Grave Lands released as wild | *The Withdrawal* |
| Retaking in the Fifth Age | uncleared Grave Lands; black isles held by the Kusmeel Watch | *The Dead Return to the Grave Lands*, *The Isles Taken Back* |
| Identities | the Bound North, Umbravel Risen, the Long Stillness, Umbravel Withdrawn, the Second Gathering, the Silent World (an ending) | sections 13 and 14 |
| Pacts | the Black Compact with Volgan (the brief accord); the leash with its subject | *The Brief Accord*, *The Leash* |

## 8. Conflicts short of war (answer 284)

- **Quiet losses** on the farthest coasts; a village found empty; a ship that does not come home (`umbravel_capes`).
- **Tales of black hulls** sent to the living coasts as the isles stir.
- **Robbed graves and things that do not stay buried** in the march (`umbravel_march`).
- **The beasts' nights** through the Bloody Forest (`umbravel_forest`).
- **The still sea** against every living fleet.
- **The brief accord** with Volgan against the bearer (`umbravel_volgan`).
- **The Fifth Age's** Unanswered Seat signs, the Isle-Taking, the Basin's expeditions and the Second Gathering's black ships (`umbravel_watch`, `umbravel_gathering`).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| Umbravel (`zols_mistake.md`) | the Presence, the bonds, the isles, the hosts, the deathless line, the rising and the Convergence as today; the manifestation replaced by the Servant's Hour (section 5.3) |
| The Waking (`the_waking.md`) | the count and its stages; the beasts' raids; the Hidden Weight (never stated) |
| Volgan and the Southern Dominion | the clash and the Black Compact (the Volgan spec owns the compact) |
| The stranger's journey and the Glo spec | the duel at CP 23: the blue sword broken, the shard, the withdrawal |
| The Lands of the Sun | Lerion's ride and death at CP 23 |
| The Bloody Forest (Middle Lands) | the leash; the Night's End (F14) |
| World activity | the rivalries of §8; CP 16, CP 23; F19 |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named, except where a row says it is dropped.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_zol_accord_sought` | `the_brief_accord` (The Brief Accord) | Volgan's scripted trigger and the Black Compact events: while it is set, Zol's AI accepts Volgan's offer and Volgan's AI raises the Compact sooner |
| `zin_zol_bonds_steadfast` | `the_great_who_serve` (The Great Who Serve); moved from the cut *When Servants Falter*, which the plan merges into the orders' steps; the focus's reward gains the line, nothing else changes | the bond-loss rule and the bond-loss event: a lost bond is answered 180 days later, and the event comes half as often |
| `zin_zol_breaking_attuned` | no focus (dropped) | only the Umbravel spec's flag list (no script reads it): it belonged to the cut *When Hosts Are Broken*, a step of the replaced manifestation; the build removes it from that list |
| `zin_zol_calls_open` | `servants_unseen` (Servants Unseen) | the Call Upon decisions (the great, the lesser and the divine) |
| `zin_zol_cost_of_form` | no focus (dropped) | the manifestation's cost rule (the form's price falls from 3 to 2): the manifestation is replaced by the Servant's Hour, which has no such price, so the build removes the check with the old manifest effect |
| `zin_zol_expressions_open` | `held_and_spent` (What Is Held, What Is Spent) | the Expressions of the Presence decisions |
| `zin_zol_greater_hour` | `the_late_rising` (The Late Rising); moved from the merged *A Greater Hour*; the old tree made it exclusive with `the_unending_patience` and the plan's table shows no exclusion, so the build keeps that exclusion | the rising's trigger (the Long Patience rises only with it and the count's second threshold), the rising decision's visibility, the hosts' ×1.5 at the isles and Šodolôro, and the Convergence +20 at the rising |
| `zin_zol_hosts_open` | `the_dead_of_zol` (The Dead of Zol) | the host decisions |
| `zin_zol_isles_dark` | `keep_the_isles_dark` (Keep the Isles Dark) | the rumour roll after an island wakes (the chance falls to 10%) |
| `zin_zol_isles_loud` | `let_them_talk` (Let Them Talk) | the rumour roll after an island wakes (the chance rises to 50%) |
| `zin_zol_knows_bane` | `what_can_end_them` (What Can End Them) | the bane rule against enemies with potent magic (the bonus reduced from 0.3 to 0.2) |
| `zin_zol_manifest_open` | `send_the_servant` (Send the Servant); moved from the cut *A Fraction of a God*; the flag name stays, as the plan's rule of no new flag name asks | the Send the Servant decision (today `zin_zol_send_kusven_decision`, visible only with it); the contract's line that names *A Fraction of a God* is corrected |
| `zin_zol_muster_islands` | `the_island_hosts` (The Island Hosts) | the hosts effect: musters on every woken isle |
| `zin_zol_muster_sodoloro` | `sodoloro` (Šodolôro) | the hosts effect: Kusven's isle as a muster point |
| `zin_zol_route_appointed` | `the_appointed_hour` (The Appointed Hour) | the rising's trigger and the rising decision's visibility (the appointed route) |
| `zin_zol_route_hastened` | `the_hastened_hour` (The Hastened Hour) | the rising's trigger and the rising decision's visibility (the hastened route) |
| `zin_zol_route_patience` | `the_long_patience` (The Long Patience) | the rising's trigger (the patience route needs it together with `zin_zol_greater_hour`) |
| `zin_zol_second_stirring_open` | `matters_for_another_age` (Matters for Another Age; merges *Wounded, Not Slain* and *The Mistake Endures*) | the Second Stirring decision |
| `zin_zol_tending` | `against_the_fading` (Against the Fading); moved from the cut *The Tending*, which the plan merges into the orders; the focus's reward gains the line | *Tend the Presence*: the decision refunds 25 political power and its cooldown falls to 90 days |
| `zin_zol_unending` | `the_unending_patience` (The Unending Patience) | the Umbravel spec's rule that Zol never rises unless attacked (no script reads it yet) |
| `zin_zol_unwatched` | `the_unwatched_north` (The Unwatched North) | the rumour roll (no rumours reach the living) |
| `zin_zol_veiled` | `a_concealed_allegiance` (A Concealed Allegiance) | the Veiled Service idea and the rumour roll (the chance halved) |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *Matters for Another Age* ends the Fourth Age tree, and at the age turn (`zin_pp_fifth_age`, any ending or 1760.3.1) a hidden event loads `zol_fifth` (`load_focus_tree`, `keep_completed = no`; history carried by flags). Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it, and no great war is forced before 1800.

- **The Long Silence** (4A 1760 to about 1790): the black north closed; Umbravel cannot declare war again until the count wakes it a second time; the Presence grows very slowly; the Kusmeel lies still.
- **The Unanswered Seat:** nobody sees Kusven after CP 23; signs come as events that contradict one another (a fisher hears his dead father's voice from Šodolôro's shore, a Kusmeel Watch ship sees a figure on the black strand, a raven comes back to Kravskar and will not land); the age never says whether Kusven heals, sleeps, rules or has gone, or who else might hold the seat.
- **The Grave Lands:** the living clear them; in the Second Gathering the dead may return to those left uncleared.
- **The Isle-Taking** (1760s and 1770s): the Kusmeel Watch lands on the nearer black isles while the dead are incoherent; whether a living garrison can hold a black isle is an event the age tells differently each time; the dead may take an isle back once the Presence passes a threshold.
- **The Second Gathering** (4A 1792 to 1799): black ships in the still roads off Furviatlon; the ravens of Kravskar not coming home; Valdaren's beacons see the dead stir; the Bloody Forest's nights return; the Presence and the Gathering Dark climb toward a second Waking that the game does not reach before 1800; at the Rebinding of 1799 the question is whether to march north, and Umbravel gives no answer.
- **Other endings:** the Silent World (the dead's own ending: nothing living rules); under the Children of Volgan the dead and Volgan's client crowns share a ruined world; the Second Gathering stands in every set.

## 11. Hooks into the peoples' systems

Umbravel's people is the dead (`docs/specs/04_mechanics/peoples/the_dead.md`). The tree hooks it as the dead's own system allows and keeps the rules above. The Bloody Forest's beasts keep their own (the Waking spec's beasts).

**Request to the peoples' lane:** the dead's system must keep the rule that the wandering dead are not Zol's: no hook of the dead's system may add wandering dead to Umbravel's hosts or count them as its soldiers.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: the Servants (a concealed allegiance), the Presence, the Seat, the Black Isles (kept dark), the Dead, the Still Sea, *The Appointed Hour*, the island hosts, the Teeth; on the rising (CP 16) *The Dead Rise*, *The Capes First*, *The Northern Shores*, *Southward to Aenor*, *Two Darknesses Meet* and *The Brief Accord*; at CP 22 *Send the Servant*; at CP 23 *The Blue Sword Broken* and *The Withdrawal*.
  - Never takes: *Service Without Shame*, *Let Them Talk*, *The Hastened Hour*, *The Long Patience*, *Loose the Forest* before the rising, or *The Edge of the Elven Woods* before the elves are at war with it.
- **The Hour:** the Appointed Hour when the count is on its historical pace; the Hastened Hour when the count runs fast (many cruel wars); the Long Patience when the count is slow and the Presence below 40 by 1754.
- **The leash:** held under HISTORICAL; loosed after the rising when a southern neighbour is weak.
- **Fifth Age:** silence; the isles taken back only when the Presence passes the threshold; the Grave Lands only when uncleared for ten years.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL | the Servants, the Presence and the Seat first; no war |
| S2 a fast count | many cruel wars by 1752 | the Hastened Hour |
| S3 a slow count | the world at peace by 1753, the Presence 35 | the Long Patience |
| S4 the rising | `zin_zol_rising` | the capes first, then the strait and the south |
| S5 the Servant's Hour | CP 22, the Convergence full | *Send the Servant* |
| S6 the withdrawal | CP 23 | the Grave Lands released |
| S7 Fifth Age, the Watch | a Kusmeel Watch garrison on a black isle, the Presence below the threshold | silence |
| S8 Fifth Age, the Gathering | 4A 1793 | the Second Gathering's muster, no great war |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key.

### A. The Servants

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| servants_unseen | Servants Unseen | — | 35 | Opens the Call Upon decisions (exists). | unlock |
| the_great_who_serve | The Great Who Serve | servants_unseen | 35 | Unlocks *Call Upon the Great* (the Fading pressure eased for a year at a bond's cost); bond great +1. | unlock, mechanic |
| the_lesser_multitude | The Lesser Multitude | servants_unseen | 35 | Unlocks *Call Upon the Lesser* (the beasts' nights doubled for a season); bond lesser +1. | unlock, mechanic |
| gods_who_serve | Gods Who Serve an Older God | servants_unseen | 35 | Event *The Reluctance of Gods* (2 options, never naming a servant): the divine bond raised at a Presence cost, or left; unlocks *Call Upon the Divine* (the Convergence +). | event, unlock |
| a_concealed_allegiance | A Concealed Allegiance | the_great_who_serve \| the_lesser_multitude \| gods_who_serve; excl service_without_shame | 70 | Identity: *The Veiled Service* (rumour chance halved; the living's AI does not prepare for the north before the rising). Historical. | identity, mechanic |
| service_without_shame | Service Without Shame | the_great_who_serve \| the_lesser_multitude \| gods_who_serve; excl a_concealed_allegiance | 70 | Identity: *The Open Service* (the Presence grows faster; every rumour reaches the living, who may raise their watches). | identity, mechanic |

### B. The Presence and the Hour

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| silence_of_the_north | The Silence of the North | — | 35 | Identity: *The Bound North* (the start stage); the count of the world's dead shown to Umbravel as tales, never as numbers. | identity, mechanic |
| against_the_fading | Against the Fading (merges it_grows_each_day, the_unanswering_magic) | silence_of_the_north | 70 | The Fading pressure −0.03 and the growth bonus +0.05: the rising's earliest date moves by about a year on every route. | mechanic |
| held_and_spent | What Is Held, What Is Spent | silence_of_the_north | 35 | Opens the Expressions of the Presence (exists). | unlock |
| older_than_kings | Older Than Kings (merges a_presence_deepened) | against_the_fading \| held_and_spent; available: the Presence ≥ 40 | 35 | Event *Older Than Kings*; opens the three Hours. | event |
| the_appointed_hour | The Appointed Hour | older_than_kings; excl the other two | 35 | Route: the rising at the count's Waking (historical). | identity |
| the_hastened_hour | The Hastened Hour | older_than_kings; excl the other two | 35 | Route: the rising up to two years earlier, at a weaker host (the Fading pressure +0.03). | identity |
| the_long_patience | The Long Patience | older_than_kings; excl the other two | 35 | Route: no rising until attacked or the count's second threshold; block I. | identity |

### C. The Seat and the Still Sea

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_seat_at_furviatlon | The Seat at Furviatlon | — | 35 | Unlocks *Muster at Furviatlon* (a host raised at the harbour after the rising). Tooltip: "Who keeps the seat is not known." | unlock |
| sodoloro | Šodolôro (merges sodoloro_stirs) | the_seat_at_furviatlon | 35 | Kusven's isle a muster point (`zin_zol_muster_sodoloro`); the Convergence +5. | mechanic |
| the_black_wastes | The Black Wastes (merges a_seat_without_a_face, the_unpeopled_land, the_seat_endures) | the_seat_at_furviatlon | 70 | `zin_zol_harden_wastes`: any living army in the black north takes heavy attrition and no supply; the wastes cannot be held by the living. | mechanic, map |
| the_wandering_dead | The Wandering Dead | sodoloro | 35 | Event *The Wanderers*: the dead of no allegiance are let be (they are not Zol's: the Grave Lands later stay wild) or followed (a rumour; nothing gained). | event |
| the_still_sea | The Still Sea (new) | the_black_wastes \| sodoloro | 35 | The Still Sea (section 5.1) strengthened for a decade. | mechanic |

### D. The Black Isles

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_black_islands | The Black Islands | — | 35 | `zin_zol_wake_island` (one isle) and *Wake an Island* (exists). | mechanic, unlock |
| keep_the_isles_dark | Keep the Isles Dark | the_black_islands; excl let_them_talk | 35 | *Wake an Island* slow and quiet (45 days; rumour 10%). Historical. | mechanic |
| let_them_talk | Let Them Talk | the_black_islands; excl keep_the_isles_dark | 35 | *Wake an Island* fast and loud (15 days; rumour 50%; the Presence +). | mechanic |
| black_hulls | Black Hulls (merges hulls_without_living_crews, the_black_fleet) | the_black_islands | 35 | Unlocks *Raise a Black Hull* (ships that need no wind on the still sea). | unlock |
| the_island_hosts | The Island Hosts (merges the_outer_arc, toward_the_straits, landing_grounds) | keep_the_isles_dark \| let_them_talk | 35 | Musters on every woken isle (`zin_zol_muster_islands`); landing grounds on the straits. | mechanic |
| every_black_isle | Every Black Isle | the_island_hosts | 70 | Every isle woken; the Convergence +5. | mechanic |
| the_teeth | The Teeth of the Cape (new) | the_island_hosts | 35 | The Hushed Cape's three skerries a muster point after the Waking: the Door in the East opens (block F's *The Door in the East*). | mechanic, unlock |

### E. The Dead

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_dead_of_zol | The Dead of Zol | — | 35 | Opens the host decisions (exists). | unlock |
| not_as_elzons_dead | Not as Elzon's Dead | the_dead_of_zol | 35 | The deathless line, first step. | mechanic |
| shapes_broken_not_ended | Shapes Broken, Not Ended | not_as_elzons_dead | 35 | The deathless line, second step. | mechanic |
| deathless_endurance | Deathless Endurance (merges no_hunger_no_cold, the_tireless_march) | shapes_broken_not_ended | 70 | The deathless line, third step: no hunger, no cold, a tireless march. | mechanic |
| the_first_host | The First Host | shapes_broken_not_ended | 35 | Two hosts raised at no cost when the rising comes. | mechanic |
| the_fallen_return | The Fallen Return | the_dead_of_zol | 35 | The fallen return to the hosts (return rate +0.15). | mechanic |
| what_can_end_them | What Can End Them (merges the_gathered_hosts, the_great_host) | deathless_endurance \| the_first_host | 35 | The bane bonus against the dead reduced (0.3 to 0.2). Tooltip: "Only potent magic can end them." | mechanic |

### F. The Rising

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_dead_rise | The Dead Rise | the_appointed_hour \| the_hastened_hour; available: `zin_zol_rising` | 14 | Identity: *Umbravel Risen*; the Second Eshbein raised (`zin_zol_raise_host` count 2). | identity, mechanic |
| the_capes_first | The Capes First (new) | the_dead_rise | 14 | War goals on Eilaar's capes and the fishers' isles (the first coasts struck). | map |
| the_northern_shores | The Northern Shores | the_dead_rise | 35 | War goal on Lerendor's northern shore (the strait one of the roads). | map |
| southward_to_aenor | Southward to Aenor | the_dead_rise | 35 | War goal on Aenor (or the Parim holder). | map |
| the_edge_of_the_woods | The Edge of the Elven Woods | the_dead_rise | 35 | War goals on the elven edge through the march (Herrodon, Teste). | map |
| the_door_in_the_east | The Door in the East (new) | the_teeth \| the_dead_rise; available: rising | 35 | War goal on Halqud's north coast from the Hushed Cape. | map |
| two_darknesses_meet | Two Darknesses Meet | southward_to_aenor; available: `zin_volgan_marches` | 35 | The clash with Volgan's hosts (`zin_zol_tree_clash`). | map, diplomacy |
| the_brief_accord | The Brief Accord | two_darknesses_meet; available as today | 35 | The Black Compact against the bearer (the Volgan spec's). | diplomacy |
| the_long_stillness | The Long Stillness (new) | the_dead_rise | 70 | Identity stage: where whole realms have died, land the dead hold falls silent (no manpower, no harvest), and the dead may go wherever the living died in numbers. | identity, map |

### G. The Leash and the March (new)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_leash | The Leash (new) | servants_unseen \| the_dead_of_zol | 35 | Opens *Hold the Leash* and, after the rising, *Loose the Forest* (section 5.2). | unlock, diplomacy |
| the_march_muster | The March Muster (new) | the_leash | 35 | The Sacomananos a muster point after the Waking (the mainland's one outside the Dead Lands). | mechanic |
| the_throwing_stones | The Throwing Stones (new) | the_march_muster | 35 | The krors' hills hold whoever is in them: Umbravel's armies in the Sacomananos take the stones' losses too, but the hills cannot be besieged from the Teste side while held (a wall for the holder). | mechanic, map |

### H. The Servant's Hour (replaces the Convergence's manifestation)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_old_roads_of_power | The Old Roads of Power (merges routes_beneath_the_isles, a_road_toward_the_south) | sodoloro \| every_black_isle | 70 | The Convergence +15; event *The Old Roads* (never saying what they are). | mechanic, event |
| the_weight_of_the_dead | The Weight of the Dead | the_old_roads_of_power; available: rising | 35 | The Convergence rate +1. | mechanic |
| send_the_servant | Send the Servant (new) | the_weight_of_the_dead; available: CP 22 and the Convergence full | 14 | Kusven takes the field (a field marshal role at the front for the Convergence's span). | identity, map |
| the_blue_sword_broken | The Blue Sword Broken (new) | send_the_servant; available: CP 23's duel | 14 | The duel (the journey's and the Glo spec's events): the sword broken, the bearer drained, the servant wounded by a shard. | event |
| the_withdrawal | The Withdrawal (renamed from into_the_dark_again) | the_blue_sword_broken | 35 | Identity: *Umbravel Withdrawn*; Kusven's field role removed; the hosts fall back; the Grave Lands released as wild (section 5.4). | identity, map |
| matters_for_another_age | Matters for Another Age (merges wounded_not_slain, the_mistake_endures) | the_withdrawal; available: 1760.3.1 | 35 | The Fifth Age tree loads at the age turn; the Presence +5. | identity |

### I. The Long Patience

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_patient_dark | The Patient Dark (merges watch_from_the_north) | the_long_patience | 35 | The growth bonus +0.05 and the Presence +4. | mechanic |
| the_unwatched_north | The Unwatched North | the_patient_dark | 35 | No more rumours; the Gathering Dark −3: the living forget the north. | mechanic |
| the_unending_patience | The Unending Patience (merges deeper_service, a_presence_vast_and_quiet) | the_unwatched_north | 70 | Umbravel never rises unless attacked; every bond +1; the Presence +10; it enters the Fifth Age far stronger. | identity, mechanic |
| the_late_rising | The Late Rising (merges a_greater_hour) | the_unwatched_north; available: rising | 35 | War goal on Aenor; a late rising against a world that has forgotten. | map |

**Total:** 6 (A) + 7 (B) + 5 (C) + 7 (D) + 7 (E) + 9 (F) + 3 (G) + 6 (H) + 4 (I) = **54** focuses against 97.

**Why this size:** a realm with no court and no people needs few focuses; each now moves the rising, the hosts, the isles or the map. The cut is the political-power, experience and convoy steps and the duplicated steps of every block. The tree gains the Still Sea, the Leash, the march, the Door in the East, the Long Stillness and the Servant's Hour as canon has it.

## 14. The Fifth Age tree (`zol_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_long_silence | The Long Silence | — | 35 | Identity: the black north closed; `can_not_declare_war` until the count's second Waking; the Presence's slow growth. | identity, mechanic |
| the_unanswered_seat | The Unanswered Seat | the_long_silence | 35 | The leader shown as Kusven veiled and silent; the signs' events (contradicting one another) begin; the Chronicle records accounts, never an answer. | identity, event |
| the_grave_lands_watched | The Grave Lands Watched | the_long_silence | 35 | Each Grave Land left uncleared for ten years is marked; in the Second Gathering the dead may return to it. | mechanic |
| the_still_roads | The Still Roads | the_long_silence | 35 | The Still Sea kept: the Kusmeel Watch's landings and the Basin's expeditions pay its toll; some expeditions do not come back (an event). | mechanic |
| the_isles_taken_back | The Isles Taken Back | the_still_roads; available: the Presence past the first threshold, a living garrison on a black isle | 70 | A war goal on that isle's garrison (the one war Umbravel may make in the Long Silence, against the living on its own isles). | map |
| the_leash_slackens | The Leash Slackens | the_long_silence | 35 | The Bloody Forest's own AI governs it; the Night's End (F14) runs; Umbravel may tighten the leash once the Second Gathering begins. | diplomacy |
| the_hidden_weight | The Hidden Weight | the_long_silence | 35 | The count runs on the age's own wars (never stated); a decade of cruel wars brings the Second Gathering sooner. | mechanic |
| the_second_gathering | The Second Gathering | the_hidden_weight \| the_unanswered_seat; available: 4A 1792 or the count's threshold | 35 | Identity: *The Second Gathering*; black ships in the still roads off Furviatlon; musters on the isles again. | identity, mechanic |
| the_ravens_do_not_come_home | The Ravens Do Not Come Home | the_second_gathering | 35 | Event chain for the living coasts (Kravskar, Valdaren's beacons): the Gathering Dark +; the living's watches warned or not. | event |
| the_dead_return | The Dead Return to the Grave Lands | the_second_gathering | 70 | The uncleared Grave Lands fall back under the dead (states returned to Umbravel). | map |
| the_nights_return | The Nights Return | the_second_gathering | 35 | The Bloody Forest's nights return, if the forest still stands. | mechanic |
| the_threshold | The Threshold | the_dead_return \| the_nights_return; available: 4A 1799 | 35 | The Great Moot's question; Umbravel gives no answer; the age ends on a threshold (no great war forced). | identity |
| the_silent_world | The Silent World | — (conditional: the dead's own ending) | 35 | Identity: nothing living rules; the age's tree of the dead. | identity |

13 focuses.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. Existing decisions keep their ids and costs unless stated.

### 15.1 The servants (additions)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_zol_call_great` Call Upon the Great | the_great_who_serve | bond great ≥ 1 | bond great −1 | the Fading pressure −0.02 for a year | 365 d | when the Presence < 40 |
| `zin_zol_call_lesser` Call Upon the Lesser | the_lesser_multitude | bond lesser ≥ 1 | bond lesser −1 | the beasts' nights doubled for a season | 365 d | after the rising |
| `zin_zol_call_divine` Call Upon the Divine | gods_who_serve | bond divine ≥ 1 | bond divine −1 | the Convergence +10 | 365 d | before CP 22 |

### 15.2 The leash and the seat (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_zol_hold_leash` Hold the Leash | the_leash | the Bloody Forest Umbravel's subject | 25 PP | the beasts kept to night raids for a year | 365 d | historical |
| `zin_zol_loose_forest` Loose the Forest | the_leash | after the rising; a southern neighbour of the forest | 50 PP | the forest at war with that neighbour (the subject's war) | 730 d | when the neighbour is weak |
| `zin_zol_muster_furviatlon` Muster at Furviatlon | the_seat_at_furviatlon | after the rising | the Presence −2 | a host raised at the harbour | 180 d | at war |
| `zin_zol_black_hull` Raise a Black Hull | black_hulls | — | the Presence −1 | a black ship (no wind needed on the still sea) | 120 d | before the rising, up to six |
| `zin_zol_send_servant` Send the Servant | send_the_servant | CP 22; the Convergence full | the Convergence | Kusven's field role for the Convergence's span | once | at CP 22 |

### 15.3 The Fifth Age (proposed)

- **The Long Silence:** *Watch the Grave Lands* (mark a state); *Still the Roads* (the Still Sea's toll raised for five years).
- **The Second Gathering:** *Muster on the Isles* (hosts raised), *Call Back the Grave Lands* (a marked state returned), *Tighten the Leash*.

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions and unlocks |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Servants (A) | 6 | 100% | 0 | 0 | 0 | 0 | 2 (veiled or open) | 3 |
| R2 the Presence (B) | 7 | 100% (by the Hour's dates) | 0 | 0 | 0 | 0 | 4 (the Bound North; the three Hours) | 1 |
| R3 the Seat (C) | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| R4 the Black Isles (D) | 7 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| R5 the Dead (E) | 7 | 100% (by the hosts' strength) | 0 | 0 | 0 | 0 | 0 | the existing set |
| R6 the Rising (F) | 9 | 100% | 0 | 0 | 5 war goals and the clash | 0 | 2 (Risen; the Long Stillness) | 0 |
| R7 the Leash and the March (G) | 3 | 100% | 0 | 0 | 1 (the forest's war) | 0 | 0 | 2 |
| R8 the Servant's Hour (H) | 6 | 100% | 0 | 0 | 0 | 0 | 2 (the Servant; Withdrawn) | 1 |
| R9 the Long Patience (I) | 4 | 100% | 0 | 0 | 1 | 0 | 1 | 0 |
| Fifth Age | 13 | 100% | 0 | 0 | 1 (the isles) + the Grave Lands returned | 0 | 4 (the Silence; the Seat; the Gathering; the Silent World) | 5 |

**How the meters drive play:** the Presence and the count decide when the dead rise and how strong; the bonds and the Convergence decide when the Servant may come forth and how long he holds the field; the isles decide where the hosts muster; meters here are the realm's whole life, because Umbravel has no court, no people and no diplomacy.

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| A The Servants | 0 to 6 | 0 to 3 | root at 3; the three orders on row 1; the pair on row 3 |
| B The Presence | 8 to 14 | 0 to 4 | root at 11; the three Hours on row 4 |
| C The Seat | 22 to 26 | 0 to 3 | root at 24 |
| D The Black Isles | 16 to 20 | 0 to 5 | root at 18 |
| E The Dead | 0 to 4 | 5 to 10 | under the Servants |
| F The Rising | 8 to 16 | 6 to 10 | under the Appointed and Hastened Hours |
| G The Leash | 6 | 5 to 7 | one column between the Dead and the Rising |
| H The Servant's Hour | 18 to 24 | 6 to 11 | under the isles and the seat |
| I The Long Patience | 13 to 15 | 11 to 14 | under the Long Patience's root |

- **Width:** 27 columns (x 0 to 26). **Depth:** 15 rows.
- **Fifth Age tree:** one column of the Silence and the Seat, with the Gathering's block at the centre and the Grave Lands and the isles on either side.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| old_strength_bent, labours_of_the_lesser, reluctance_of_gods, the_tending, orders_apart, the_divine_keep_silence and the Servants' other bond steps | merged into the three orders and their decisions | bond +1 each, meter only |
| it_grows_each_day, the_unanswering_magic, a_presence_deepened | merged into Against the Fading and Older Than Kings | meter only |
| a_seat_without_a_face, the_seats_long_reach, the_unpeopled_land, sodoloro_stirs, the_seat_endures | merged into the Seat's steps | spirits and meter only |
| stirring_among_the_isles, the_outer_arc, hulls_without_living_crews, toward_the_straits, landing_grounds, the_black_fleet, out_of_the_isles, through_islands_and_straits | merged into the isles' steps | convoy, experience and spirits |
| no_hunger_no_cold, grave_arms, the_grave_march, the_tireless_march, the_gathered_hosts, the_dead_rise_armed, the_great_host, death_marches_south | merged into the Dead's steps | experience and spirits |
| strike_while_they_sleep, the_land_made_waste, alone_against_all, the_isles_hold, the_long_war_of_the_dead, what_the_war_leaves | merged into the Rising's steps | spirits and buildings |
| a_fraction_of_a_god, the_cost_of_form, the_presence_takes_form, routes_beneath_the_isles, a_road_toward_the_south, when_hosts_are_broken, wounded_not_slain, the_mistake_endures | replaced by the Servant's Hour | Zol takes no body (K114); duplicates |
| watch_from_the_north, deeper_service, a_greater_hour, a_presence_vast_and_quiet | merged into the Long Patience's steps | duplicates |
| Kept and reworked | the Servants, the Presence and its Hours, the Seat, the Isles, the Dead, the Rising, the withdrawal, the Long Patience | each now moves the rising, the hosts, the isles or the map |

## 19. Achievement hooks (owner answer 287; real deeds only)

Umbravel is a playable realm, so it has deeds of its own; every one reads only flags, never states what feeding is.

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| Not One Believed | Reach the rising with the isles kept dark and no living court's watch raised against the north | the veiled route; no watch flag before CP 16 | hard |
| Every Black Isle | Wake every isle before the rising | the flag before `zin_zol_rising` | medium |
| The Door in the East | Take Halqud's north coast through the Hushed Cape | the war goal won | hard |
| The Long Patience | Never rise, and enter the Fifth Age with the Presence above 80 | the patience route; the Presence at 1760 | very hard |
| The Isles Kept | Take back a black isle from the Kusmeel Watch | the Fifth Age war won | hard |
| The Threshold | Reach 1800 in the Second Gathering with every Grave Land returned | the Fifth Age's flags | very hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took both recommendations as lead decisions, which go to the owner for his review; each stays proposed until he answers. The Kusven fix uses the flags the long-run lane wrote for CP 22 to 23 (the path spec's amendment A1).

1. **Are the Grave Lands released as wild states at the withdrawal (Umbravel shrinks), for the living to clear?** **Lead decision (recommended):** yes, the realm file's proposal: the land the hosts held south of the low north is left wild, full of dead of no allegiance; the black north itself stays Umbravel's.
2. **May Umbravel make any war in the Long Silence?** **Lead decision (recommended):** only against living garrisons on its own black isles, once the Presence passes the first threshold; no great war before 1800.

(The manifestation's replacement by the Servant's Hour follows canon, K114, and is not a question; it is listed for the lead's notice.)

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 11 new or replaced Fourth Age focuses and 13 Fifth Age focuses. Motifs: broken concentric rings open on one side; a still sea with a black hull; the Teeth of the Cape; a leash of black iron in a red wood; a throwing stone; a broken blue blade; an empty seat on a black strand; a raven that will not land.
- **Decision icons:** about 10 new; a category icon for *The Long Silence* and one for *The Second Gathering*.
- **Event pictures:** The Reluctance of Gods (no figure), Older Than Kings, The Wanderers, The Old Roads, The Blue Sword Broken (the Glo spec's picture may serve), The Withdrawal, The Unanswered Seat, The Ravens Do Not Come Home, The Threshold. No picture shows a servant but Kusven, and Kusven only as the vault's picture allows.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs]: `create_wargoal`, `add_field_marshal_role` and `remove_unit_leader_role` (the Servant), `release` or `set_state_owner` to no tag for the wild Grave Lands (the map's wild-state rule), country and state dynamic modifiers, `set_rule`, `load_focus_tree`.
- [unverified]: a navy modifier limited to the Kusmeel's sea regions (section 5.1).

**Gate change:** as in Aenor's plan §22. Add `zol` and `zol_fifth` to `data/focus_substance.json` in the same change. Umbravel's substance check should count its mechanic calls (`zin_zol_wake_island`, `zin_zol_raise_host`, the Hour's route flags) as mechanic, because the realm has no diplomacy by design.

**Coordination and moved semantics:**
- The Umbravel mechanic: the manifestation (`zin_zol_manifested`, *The Presence Takes Form*) is replaced by the Servant's Hour, which reads and sets the flags already written for CP 22 to 23 (the path spec's amendment A1 and the mechanic's Kusven re-design): `zin_zol_send_kusven` and `zin_kusven_can_come_forth` for *Send the Servant*, `zin_kusven_forth`, `zin_horos_sword_broken`, `zin_kusven_wounded`, `zin_lerion_dead` and `zin_kusven_withdrawn` (set by `zin_kusven_withdraw`) for the duel and the withdrawal; no new flag name. The journey and the Glo spec already own the duel. The text rules above are checked by the compiler's secret check.
- The Waking spec: the count's second threshold for the Long Patience and the Fifth Age.
- The map lane: the Grave Lands' states (south of the low north) by place, and the Kusmeel's sea regions.

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/zol_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/zol.md`;
  - sections 5.1 to 5.4 join `docs/specs/04_mechanics/zols_mistake.md`, with the manifestation replaced;
  - section 14 and section 15.3 become `docs/specs/05_focus_trees/major/zol_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275);
  - section 11's request goes to the peoples' lane (`the_dead.md`).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Gala. Promotion to the specs above follows the build.

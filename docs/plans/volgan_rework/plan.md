# Volgan (Nazerun): the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Stabilo); its lore stays proposed. Written 28 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and Mirolon's approved plan (`docs/plans/mirolon_rework/plan.md`) as its rival's mirror. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. The tree id stays `volgan`; under roster v2 Volgan's own realm is Nazerun, seat Nafeher, overlord of Dumoro's sworn realms.

**Rules this tree keeps:** the King of Demons' obligations, Roka's fate, the place of Dardan, the dead's taxonomy and Volgan's final fate are never stated. No text names Afrit (the Abyss speaks only of "a thief from the north"); no text names Einar before `zin_einar_named`, and every focus that speaks of him needs `zin_einar_returned`. The Ember Lands are lands of hell and suffering: no ordinary men live there, only corrupted men and men who are no longer men (answer 272). The souls of the dead are Zol's; Ulgoch's pacts bind the living. Whether Volgan's spirit survives stays open to 1800.

**Rules applied:** owner answers 273 to 275, 281 to 284, 286 and 287, as in Aenor's plan; answers 248, 251, 253 (Dumoro's realms), 255, 257 and 272 (demons of the twelve kinds, never all boars; corrupted men); answers 281 and 283 (the orcs' direction; the ogres); K68, K107, K112, K144, K147. The lead's decisions on Mirolon's plan bind this one: Mirolon's government goes into the swamp under Mohelin's bargain when it has made one, the Steward keeps Miherta and the passes until Mirolon retakes them in 4A 1761, and the hung crown comes down only in the Fifth Age.

**Base material:** the realm file `docs/world/realms/ember_lands.md` §0 and §1 (Nazerun, Gornlur, the Horn, Bazgor and the Hell, the demon houses, Oxur, Neferun, Dra and Dum, Noquis) and §3 (Mirolon's march); the conflict map `docs/world/conflicts.md` §2; the mechanic `docs/specs/04_mechanics/volgan_southern_dominion.md` (strength, the Veil, grave musters, the Dominion and its oaths, the Nether, the Abyss, the Dark Lands, Mirolon's watch, the reconquest, the march, Zol, the broken body, the Children of Volgan); the current spec `docs/specs/05_focus_trees/major/volgan.md`; the layout pass `docs/plans/focus_layout/volgan_k189.md`; the Fifth Age proposal (F08, F09, F18, §2).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_volgan`, strict substance by route: the Forges 0%, the Grave-Fields 55%, the Veil (with the Court's war half and the march) 49%, the Court 33%, the Southern Dominion 50%, the Nether 63%, the Abyss 67%, the Dark Lands 78%, the Silent Throne 29%: about 46% by focus count. The tree has 114 focuses on 27 columns; 3 claims, 1 core, 5 war goals and 3 subjects, all after the war opens. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Nazerun holds Dumoro's heart from Nafeher on the Deadlands' plateau: 10 states and about 1.6 million living and bound, overlord of every realm of the island except Ardiru, Roka's Domain and Taloro. Volgan, a Great Spirit who overcame the New God he served, has rebuilt for a century behind the Veil of Storms, and only Mirolon believes it.

- **His dominion is a ring of names.** The Gate of Nafeher was the first thing raised on the plateau: every servant is cut into the ring of names round it, and a traitor is cut out.
- **His alliance has another master's hand in it.** The three old demon houses swore to the Southern Dominion under Ulgoch's seal: the King of Demons holds a hand on Volgan's own league.
- **His host is mostly not his trusted core.** Demons are a minority and its core; orcs, goblins, trolls and other dark beings are most of its manpower; the raised dead are a lesser part; ogres are its heavy infantry (K112).
- **His sworn realms quarrel.** Demon wants to stand first, Demonwig to be admitted, Dolon follows whoever pays, Nezer looks to the Halls, Khorvrath would follow him anywhere; Bazgor's warbands are spent first.
- **His enemy watches.** Mirolon's scouts and herons, its Long Fire, its passes.
- **History.** Behind the Veil until 4A 1755; he retakes Mirolon (CP 15) and marches north through the Mirolon passes and Herez with a host greater than any since the First Age; he clashes with Zol's dead and later briefly joins them; he casts the bearer down (CP 21) and loses his manifested body to him (CP 22). After it, the Gate of Nafeher has a ring of names and no master in it.

### The big choices

1. **How to keep the Veil:** quiet, or broken early (from 1750).
2. **How to rule the ring:** add names (bind new realms), cut names (free a traitor and keep a cause), and keep the houses' precedence.
3. **How far to trust the Nether:** keep Ulgoch's seal, bargain with the King, or bend the Nether to him.
4. **How to take Mirolon:** through the passes, around them (the sea road, the warrens), or by its kneeling (the Bent Crown).
5. **How to march:** north through Herez to Parim, with the dark lands' second front, and the Black Compact with Zol's dead.
6. **After the body (Fifth Age):** the Empty Gate's regency, its usurpers, the Recall of the Houses and the Ember Hunt against the Gate.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Volgan is a Great Spirit and the principal dark lord; seat Nafeher; the Southern Dominion of Demon, Dolon and Nezer; rival Mirolon | established |
| His hosts include demons, orcs, goblins, ogres, monster clans, grave hosts and necromantic orders; demons a minority and core (K112) | established |
| He invaded Mirolon in the latter First Age; the Grand Alliance beat him; the spirits banished him to the Void | established |
| In the Fourth Age he retakes Mirolon, marches north with a host greater than any since the First Age, fights Zol's dead and then briefly aligns with them against the bearer, strikes him down once and loses his manifested body | established |
| Whether his spirit survives is open; he can be called back from the Void | established (Canon Policy; K144) |
| Elzon held the Ember Lands in his name and brought him back from the Void with old magic of Zol's | established |
| Ulgoch, King of Demons; his pacts bind the living; the souls of the dead remain Zol's | established |
| The Gate of Nafeher and the ring of names; the houses' crafts and roots | K68; chapter |
| Nazerun's sworn realms (Gornlur's Dark Knights, the Horn, Bazgor, the Hell, the houses, Oxur's Red Wake, Neferun, Dra and Dum, Noquis) | proposed (realm file; answers 248, 251, 253; K107, K147) |
| The Empty Gate, the Recall of the Houses, the Wars of the Empty Gate | proposed (F08) |
| The ring of names as a mechanic, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **Peace before the war gate.** No war before `zin_volgan_war_open` (the War of the Last Crowns, or the Veil broken by Volgan's own choice from 1 Deepwinter 1750 with strength 70 or more).
- **The rules above** bind every text.
- **Mirolon's approved plan is answered here:** Mirolon's *Iron Gate* sets `zin_volgan_seeks_another_road`, which weighs Volgan's sea road (the Horn's pilots) and the warrens' road (Krittik); *Silence the Watchers* may also darken the East Pass tower; *Terms from Nafeher* is the Bent Crown's offer; the Steward's answer when the body breaks is the split (section 13 I).
- **Names.** The tree's texts say Nazerun for the realm, Volgan for its lord; the old branch countries Demon, Dolon and Nezer are the houses of roster v2 (with Khorvrath and Demonwig added).

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **Strength** (`zin_dominion_strength`) | The war gate (50), the early Veil break (70), the great host (85), the march, the Children of Volgan. |
| **The Veil** (`zin_volgan_veil`) | Mirolon's proof (doubled below 50); the surprise rules at the war's start; scouts lost at 70. |
| **The ring of names** (new, section 5.1: `zin_volgan_ring`, the count of names) | The Dominion's strength cap; the oaths' floor; what a traitor costs. |
| **The oaths** (`zin_dominion_oath`, per sworn realm) | Who joins the wars; who may be recalled or cut out. |
| **The Nether pact** (`zin_nether_pact`) | The Nether's gates in war; the houses' recall risk (Ulgoch's seal). |
| **The Dark Lands pacts** (`zin_volgan_pact`) | Who grants access, who joins, who opens the northern front. |

## 5. Nazerun's own mechanics

### 5.1 The Ring of Names (Nazerun's unique mechanic, proposed)

**Premise:** every sworn realm and every lieutenant is a name on the ring; cutting a name out frees that realm but gives Nazerun a lasting cause against it; adding a name binds a new realm; the ring's size is the Dominion's strength (realm file).

- **The names.** At the start the ring holds Nazerun's sworn realms (Gornlur, the Horn, Bazgor, the Hell, Demon, Khorvrath, Dolon, Nezer, Demonwig, Oxur, Neferun, Dra, Dum, Noquis) and the lieutenants (the Ember Herald, the Grave-Warden, Ghorvak of the Hundred Clubs). `zin_volgan_ring` counts them; the Dominion's strength cap is 50 + 3 × the ring.
- **Add a Name** (decision, section 15.1): a realm that has sworn (a Dark Lands realm at pact 3, a client crown such as the Bent Crown of Mirolon, a captured realm made a client) is cut into the ring: it becomes a full subject under the sworn autonomy, its oath starts at 50, and the ring +1.
- **Cut a Name Out** (decision or event): a traitor is cut out: its realm is freed (released from subjecthood) and Nazerun gains a permanent claim on it and the war goal *Bring the Name Back*; the ring −1; every other sworn realm's oath +5 (fear) or −5 (if the cut was unjust: no betrayal flag).
- **A name that cuts itself out** (Dra's oarsmen, Dum's thralls, a house recalled) is the Fifth Age's great defection: the ring weakens, and the Empty Gate's claimants quarrel over who may restore it.

**Display:** the decision category with a small value table (the names, their oaths). A ring display may follow in a UI lane later; the build does not need it.

### 5.2 Ulgoch's Seal (shared with the Nether's tree, proposed)

Every house's oath to Nafeher is sealed with Ulgoch's seal; the Nether can recall a house when Nazerun is weak. Nazerun's tree answers it three ways (block F): **keep the seal** (the houses' oaths +, but the Nether may recall any house when strength falls below 40), **bargain with the King** (the King's Due paid: the recall risk halved, the pact +), or **bend the Nether** (the pact forced: manpower and the gates opened in war, but the recall comes the moment the body breaks).

### 5.3 The other roads to Mirolon (proposed, answering Mirolon's plan)

- **The sea road:** the Horn's pilots let a fleet through the Veil and the storm belt; with `zin_volgan_seeks_another_road` (Mirolon's Iron Gate) the AI weighs a naval landing behind the passes.
- **The warrens' road:** Volgan's envoys offer Krittik's goblins the passes in 1755; unless Mirolon chartered the warrens, the goblins open a pass from below (Mirolon's passes −20 at the war).
- **The kneeling road:** *Terms from Nafeher* offers Mirolon the Bent Crown (a client under the ring, the grave-tithe paid); Mirolon's own tree answers (its block B).

## 6. Route families

### R1. The Court and the Ring (block A)

**Premise:** the Gate and its names. **Exclusive choices:** rule through the orders or through the warlords. **Payoff:** the ring's decisions; the old claim on Mirolon; the lieutenants; the dread doctrine.

### R2. The Southern Dominion (block B)

**Premise:** the sworn realms. **Payoff:** the houses' precedence settled; Dolon's salt oaths; Khorvrath's beasts; Nezer's galleys; the Horn's pilots and Dra's benches; Bazgor spent first.

### R3. The Veil (block C)

**Premise:** a century behind the storms. **Exclusive choices:** wait for the storm or break the veil early. **Payoff:** Mirolon's scouts silenced; Parim's court made to laugh; the war's surprise.

### R4. The Grave-Fields (block D)

**Premise:** the raised dead are a lesser part of the host. **Payoff:** grave hosts; Neferun's store; the grave-tithe pressed on Halia; Oxur's Red Wake and Noquis's book.

### R5. The Forges (block E)

**Premise:** thralls on the weathered ash. **Payoff:** a MIO; the ash fields' supply.

### R6. The Nether, the Abyss and the Dark Lands (block F)

**Premise:** the King of Demons, the thief from the north, and the free darks. **Exclusive choices:** keep the seal, bargain, or bend. **Payoff:** the gates in war; the Abyss's host; the Dark Lands' pacts and the northern front.

### R7. The Old Conquest and the March North (block G)

**Premise:** the reconquest of Mirolon and the march. **Payoff:** Mirolon retaken by the passes, the sea, the warrens or its kneeling; the client crowns; the march through Herez to Parim; Volgan in the field.

### R8. The Two Darks (block H)

**Premise:** the clash with Zol's dead and the Black Compact. **Payoff:** the brief accord against the bearer, or the field held alone.

### R9. The Silent Throne (block I)

**Premise:** the body broken. **Payoff:** the Steward of Nafeher; Mirolon's split; the Empty Gate.

### R10. The Children of Volgan (block J)

**Premise:** the alternative ending. **Payoff:** a dominion over a ruined world through monsters, grave hosts and client crowns.

### R11. The Fifth Age tree (`volgan_fifth`)

The Empty Gate, the Recall of the Houses, the Ember Hunt against the Gate (section 10).

## 7. Every way Nazerun grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A name added | a sworn Dark Lands realm (pact 3); a client crown; a captured realm made a client | *Add a Name* |
| A name cut out (a cause kept) | a traitor among the sworn | *Cut a Name Out*, *Bring the Name Back* |
| Claims, then conquest | Mirolon (the old claim, CP 15); Herez; the realm that holds Parim | blocks A and G |
| Client crowns | capitulated realms of the Middle and Ember Lands; the Bent Crown of Mirolon | *Client Crowns*, *Terms from Nafeher* |
| The northern front | sworn Dark Lands realms' war goals on Dondor and the Oath's dominions | *A Second Front in the North* |
| Tribute | Halia's silent toll turned into the grave-tithe; tributary friends | *The Grave-Tithe*, *Terms from Nafeher* |
| Subjects by oath | Dolon's salt oaths with outside realms (a pact that cannot be broken without the breaker losing its next ruler) | *The Salt Oaths* |
| Identity changes | the Dread Doctrine; the Steward of Nafeher; the Empty Gate; the Black Throne of Nafeher; the Children of Volgan; the Southern Dominion Restored | sections 13 and 14 |

## 8. Conflicts short of war (answer 284)

- **Behind the Veil:** scouts silenced, false quiet sent to Mirolon, Parim's court made to laugh (`ember_the_watch`).
- **Kin across the Sound:** the Dark Knights' families as levers both ways; plots in the swamp towns (`ember_kin_across_the_sound`).
- **The houses' precedence:** insults, galleys denied, stolen thralls, duels of champions (`ember_house_precedence`).
- **The silent tolls** and the grave-tithe (`ember_silent_tolls`).
- **Raids:** the Dark Knights on Fornoro; the houses' galleys on every coast of the south.
- **The warrens bought** under Mirolon's passes (`ember_pass_warrens`).
- **Ulgoch's seal** and the King's Due.
- **The Fifth Age:** the Empty Gate's usurpation and names cut from the ring (`ember_empty_gate`), the Recall (`ember_recall_of_houses`), the thrall risings (`ember_thrall_risings`).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| Volgan and the Southern Dominion (`volgan_southern_dominion.md`) | strength, the Veil, the musters, the oaths, the Nether, the Abyss, the Dark Lands, the reconquest, the march, the client crowns, the broken body and the Children of Volgan as today; the ring of names and Ulgoch's seal are new; Mirolon's plan's changes (`zin_dominion.5`, `.19`, `.24`, `zin_volgan_seeks_another_road`, the East Pass tower) |
| Mirolon's approved plan | the Iron Gate's flag; *Terms from Nafeher* for the Bent Crown; the warrens; the split at the body's breaking |
| Zol (Umbravel) plan | the clash and the Black Compact (CP 21 to 23) |
| The stranger's journey | the first duel (CP 21) and the broken body (CP 22) |
| World activity | the rivalries of §8; CP 15, 21, 22; F08, F09; CP 35, 36, 37 |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_volgan_abyss_march` | `lords_of_the_deep` (Lords of the Deep) | the march and the monthly pulse: the two Abyss Host divisions at Nafeher |
| `zin_volgan_battlefields_open` | `road_to_parim` (The Road to Parim); moved from the cut *Old Battlefields*, which followed *Break Concord South*, now merged into this focus | the Wake the Old Battlefields decision (it also needs the march begun) |
| `zin_volgan_bind_open` | `the_red_wake` (The Red Wake); moved from the cut *Bind the Restless*, which the plan merges into the grave steps | the Bind the Restless decision (strength +3 at war) |
| `zin_volgan_children_proclaimed` | `children_of_volgan` (The Children of Volgan) | the world systems' ending check for the Children of Volgan |
| `zin_volgan_client_crowns` | `client_crowns` (Client Crowns) | the Make a Client Crown decisions |
| `zin_volgan_court_open` | `the_houses_precedence` (The Houses' Precedence); moved from the cut *Hold Court at Nafeher*, which followed the houses' oaths that the plan merges here | the court decisions (demand tribute, grant spoils and the others that need the court) |
| `zin_volgan_envoys_cheap` | `pact_of_spoils` (The Pact of Spoils); moved from the cut *Not All Will Answer*, which the plan merges into the pact | the monthly pulse: an envoy costs 15 political power instead of 25 |
| `zin_volgan_envoys_open` | `voices_to_the_dark_lands` (Voices to the Dark Lands) | the Send Envoys decisions |
| `zin_volgan_free_gates` | `the_gates_opened` (The Gates Opened); moved from the cut *Gates Behind the Passes*, whose condition (the gate pact) is this focus's own | the Nether Gate decision and the monthly pulse: the next two gates cost no political power |
| `zin_volgan_musters_open` | `grave_fields` (The Grave-Fields) | the musters' decisions and category |
| `zin_volgan_nether_bargain` | `bargain_with_the_king` (Bargain With the King) | the Nether idea and the demon realms' trigger (the bargain made) |
| `zin_volgan_nether_bent` | `bend_the_nether` (Bend the Nether) | the Nether pact's cap in the dominion effects and the demon realms' trigger (the pact forced) |
| `zin_volgan_pact_of_spoils` | `pact_of_spoils` (The Pact of Spoils) | the Volgan spec (the pact's offer of spoils to every realm at pact 1) |
| `zin_volgan_silence_open` | `silence_the_watchers` (Silence the Watchers) | the Silence the Watchers decision |
| `zin_volgan_spoils_promised` | `the_houses_precedence` (The Houses' Precedence); moved from the cut *Spoils Promised*, which the plan merges into the houses' steps | the Grant Spoils decision (its cooldown is 180 days instead of 365) |
| `zin_volgan_veil_broken` | `break_the_veil` (Break the Veil) | the war gate's trigger (the war opens early) |
| `zin_volgan_whispers_parim` | `whispers_in_parim` (Whispers in Parim) | the laugh at Parim's event weight (+50) |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *The Empty Gate* (after the body breaks) or *The Children Proclaimed* end the Fourth Age tree; at the age turn a hidden event loads `volgan_fifth` (`load_focus_tree`, `keep_completed = no`; history carried by flags). Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **I. The Empty Gate** (historical): the ring still binds, but nobody stands in the Gate. A balance of power among four claimants: the Gate-Wardens (a regency "until he returns"), Gornlur's Black Marshal (a living master), Oxur's Red Wake (Elzon's art) and Bazgor's warlord (whoever holds the plateau). The Wars of the Empty Gate (4A 1762 to 1766): short, savage, inside the Dominion. At each end of the balance a usurpation (the Black Throne of Nafeher) or a restoration (the Southern Dominion Restored).
- **II. The Recall of the Houses** (F08, 4A 1764): Ulgoch recalls the houses; each chooses the Recall, the Gate, or itself (historically Nezer goes south, Dolon follows whoever pays, Khorvrath and Demon stay with the Gate); he sends to the Dark Lands for the pact-name that Veshazel's lord carried out of his court in 4A 1180.
- **III. The Hunt Comes** (F09, 4A 1764 to 1776): Mirolon's Ember Hunt lands on the Horn (1765), Gornlur falls (1768, CP 36), Oxur's tower is taken (1771), Noquis's book is carried away (1772), Nafeher is besieged (1774 to 1776) and the ring is broken at the Gate (CP 37). Nazerun defends each landing; the ring loses names as the Hunt frees Dra and Dum.
- **IV. A Voice From the Void:** whether a voice speaks from the Void at Nafeher is an event the player and the AI meet, never an answer.
- **V. The Long Night** (the Children of Volgan): Volgan's client crowns quarrel under him; the Unbowed hold out; the hunt runs the other way, as Volgan's hunt for the sword.
- **Late age:** the sulphur of the captured Dolon forges goes to the Thunder Salt (F18) if the Hunt holds them.

## 11. Hooks into the peoples' systems

Nazerun's peoples are the dead, orcs, ogres, goblins, demons and corrupted men under the necromantic orders. The tree hooks:

| Hook | Used by |
| --- | --- |
| Demons (`demons.md`): the pacts | *The Salt Oaths*; Ulgoch's seal |
| Orcs (`orcs.md`): `zin_pp_orcs_add_hunger` | *Spent First* (Bazgor's hunger fed by the worst fronts, or its revolt chain) |
| Goblins (`goblins.md`): `zin_pp_goblins_warren` | *Buy the Warrens* (Krittik's warrens under Mirolon's passes) |
| The dead (`the_dead.md`) | the grave musters, under the rule that the wandering dead and the souls of the dead are not Volgan's |

**Request to the peoples' lane:** the men's **Branded** variant (the freeholds at the Ember Lands' edge: Halia's salt coast) should read Nazerun's grave-tithe: a tithe paid raises the Brand.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: the Court and the Ring, the Southern Dominion, the Veil (*Wait for the Storm*), the Grave-Fields, the Nether (*Bargain With the King*), the Dark Lands' envoys, *Silence the Watchers*, *Whispers in Parim*, the forges, the Abyss as today; at the war gate *The Old Conquest* by the passes; *Mirolon Retaken*, *Client Crowns*, *The March North*, *Volgan Takes the Field*, *The Road to Parim*; the clash, *The Black Compact*; then the Silent Throne with *Let the Lake Towns Go* (the split) and *The Empty Gate*.
  - Never takes: *Break the Veil* early, *Bend the Nether*, *Cut a Name Out* without a betrayal, or the Children of Volgan unless its trigger holds.
- **The roads to Mirolon:** the passes by default; the sea road when `zin_volgan_seeks_another_road` is set and the Horn's pilots are sworn; the warrens when Krittik is not chartered by Mirolon.
- **The ring:** add a name whenever a sworn realm qualifies; cut only traitors.
- **Fifth Age:** the regency under HISTORICAL; the Recall answered by each house's temper; each landing of the Hunt defended.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL | the Court, the Dominion and the Veil first; no war |
| S2 free, strong early | strength 72 in 1750.12 | *Break the Veil* |
| S3 the Iron Gate | `zin_volgan_seeks_another_road`, the Horn's pilots sworn | the sea road |
| S4 the warrens | Krittik not chartered | *Buy the Warrens* |
| S5 Mirolon kneels | Mirolon alone, outmatched, Quiet Hall | *Terms from Nafeher* sent |
| S6 the body breaks | CP 22, Mirolon held | *Let the Lake Towns Go* (the split) |
| S7 Fifth Age, the Gate | the regency | the Wars of the Empty Gate |
| S8 Fifth Age, the Hunt | Mirolon lands on the Horn | the Horn defended |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key.

### A. The Court and the Ring

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| court_of_nafeher | The Gate of Nafeher (renamed) | — | 35 | Opens the Ring of Names (section 5.1) and its decisions. | mechanic, unlock |
| lieutenants_assemble | The Lieutenants Assemble | court_of_nafeher | 35 | Event chain (2 events): the Ember Herald, the Grave-Warden and Ghorvak of the Hundred Clubs take their offices (advisors and generals). | identity, event |
| rule_through_orders | Rule Through the Orders | lieutenants_assemble; excl rule_through_warlords | 70 | Government: the necromantic orders rule under Volgan (grave musters cheaper; Oxur's oath +15; Bazgor's −10). | identity |
| rule_through_warlords | Rule Through the Warlords | lieutenants_assemble; excl rule_through_orders | 70 | Government: the warlords sit in the court (orc and ogre levies cheaper; Bazgor's oath +15; Oxur's −10). | identity |
| old_claim | The Old Claim on Mirolon | court_of_nafeher | 35 | Claims on Mirolon's states. Tooltip: "Mirolon was Volgan's in the First Age." | map |
| dread_doctrine | The Dread Doctrine (merges one_will, voice_in_the_heat, patient_lord, hidden_century) | rule_through_orders \| rule_through_warlords | 70 | Identity: the court becomes the Throne of Dread (Shadow popularity +; the court's spirit swapped); the ring's cap +5. | identity, mechanic |
| ledger_of_the_dead | The Ledger of the Dead | court_of_nafeher | 35 | Unlocks *Count the Dead of the South* (the names of the south's dead read from Noquis's records: strength +3 and Mirolon's veil test harder). | unlock |

### B. The Southern Dominion

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| southern_dominion | The Southern Dominion | — | 35 | Opens the oaths' decisions (exists) for every sworn realm of roster v2. | unlock |
| the_houses_precedence | The Houses' Precedence (new; merges oath_of_demon, dolon_sworn_anew, nezer_confederacy) | southern_dominion | 70 | Event chain (3 events): Demon's claim to stand first, Demonwig's to be admitted, Nezer's look to the Halls. Settle it (two oaths +20, one −20), or leave it (the feud's raids go on). | event, diplomacy |
| the_salt_oaths | The Salt Oaths (new) | the_houses_precedence | 35 | Unlocks *Write in Dolon's Salt* (a pact with an outside realm that cannot be broken without the breaker's realm losing its next ruler). | unlock, diplomacy |
| the_house_of_beasts | The House of Beasts (new) | the_houses_precedence | 35 | Unlocks *Buy Khorvrath's Beasts* (war-beast companies for Nazerun or sold to other darks). | unlock |
| the_galley_lanes | The Galley Lanes (renamed from nezer_war_bands) | the_houses_precedence | 35 | Unlocks *Send the Galleys* (galley raids on a southern coast without war: `zin_pp_raid_state`). | unlock |
| pilots_and_benches | Pilots and Benches (new) | the_galley_lanes | 35 | The Horn's pilots and Dra's benches sworn to the fleet: a fleet may cross the Veil and the storm belt; the sea road to Mirolon open (section 5.3). | mechanic |
| spent_first | Spent First (new) | southern_dominion | 35 | Bazgor's warbands sent to the worst fronts: its hunger fed (`zin_pp_orcs_add_hunger` −) or its revolt chain risked; the Hell's chiefs follow the warlord. | mechanic, event |

### C. The Veil

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| raise_the_veil | Raise the Veil | — | 35 | *The Veil of Storms*; veil +5. | mechanic |
| silence_the_watchers | Silence the Watchers | raise_the_veil | 35 | Unlocks *Silence the Watchers* (exists), which may now also darken the East Pass tower of Mirolon's Long Fire. | unlock |
| false_quiet | False Quiet | raise_the_veil | 35 | `zin_volgan.2` to Mirolon (words from Nafeher): a calm year (Mirolon's proof −5) or a lie that Mirolon's scouts catch (proof +5). | event |
| whispers_in_parim | Whispers in Parim | silence_the_watchers \| false_quiet | 35 | `zin_volgan_whispers_parim`: the laugh at Parim +50 weight. | diplomacy |
| wait_for_the_storm | Wait for the Storm (merges rites_of_the_storm) | whispers_in_parim; excl break_the_veil | 35 | Historical: the Veil kept to the war; at the war's start the surprise rules (caught unready) apply. | identity |
| break_the_veil | Break the Veil | whispers_in_parim; excl wait_for_the_storm; available as today | 35 | The war gate opened early (`zin_volgan_veil_broken`). | map, identity |

### D. The Grave-Fields

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| grave_fields | The Grave-Fields | — | 35 | Opens the musters (exists). | unlock |
| the_store_of_the_dead | The Store of the Dead (new; merges deep_barrows, drowned_musters) | grave_fields | 35 | Neferun's store: *Release the Store* (a great host once, which cannot be reinforced). | unlock |
| the_grave_tithe | The Grave-Tithe (new) | grave_fields | 35 | Event at Halia: the silent toll turned into the grave-tithe (Halia's dead go to the musters; Nazerun's galleys keep off) or the toll kept as coin. | diplomacy |
| the_red_wake | The Red Wake (new) | grave_fields | 35 | Oxur's necromancers: *Raise the Field's Dead* (a host after a great battle); research in the dark rites. | unlock |
| the_great_muster | The Great Muster | the_store_of_the_dead \| the_red_wake; available: the war open | 35 | Six grave hosts raised; strength +10; the Veil spent. | mechanic |

### E. The Forges

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| forges_in_the_heat | The Forges of the Plateau (renamed; merges the forges' building steps) | — | 35 | Unlocks the MIO *The Bone-Kiln Masters* (grave arms and siege engines). | unlock |
| the_ash_fields | The Ash Fields (new) | forges_in_the_heat | 35 | Dum's thralls on the weathered ash: Nazerun's armies on Dumoro need no supply from outside for a year at war; Dum's oath +10. | mechanic |

### F. The Nether, the Abyss and the Dark Lands

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| envoys_to_the_nether | Envoys to the Nether | — | 35 | `zin_volgan.5`: the Nether's court; opens the three answers below. | event |
| keep_the_seal | Keep the Seal (new) | envoys_to_the_nether; excl bargain_with_the_king, bend_the_nether | 35 | Ulgoch's seal kept (section 5.2): the houses' oaths +10; the recall when strength falls below 40. | diplomacy |
| bargain_with_the_king | Bargain With the King | envoys_to_the_nether; excl keep_the_seal, bend_the_nether | 35 | The King's Due paid (`zin_volgan.6`): the recall risk halved; pact +15. Historical. | diplomacy |
| bend_the_nether | Bend the Nether | envoys_to_the_nether; excl keep_the_seal, bargain_with_the_king | 35 | The pact forced: manpower +15,000 and the gates in war; the recall comes the moment the body breaks. | diplomacy |
| the_gates_opened | The Gates Opened (merges old_portals) | bargain_with_the_king \| bend_the_nether; available as today | 35 | The Nether's gates open in war (Netherborn companies). | mechanic |
| watchers_at_the_abyss | Watchers at the Abyss (merges descend_into_the_abyss, empty_setting) | — | 35 | The Abyss's events as today (a thief from the north; the empty setting): the Abyss host answers or not. | event |
| lords_of_the_deep | Lords of the Deep | watchers_at_the_abyss; available as today | 35 | Two Abyss Host divisions join the march. | mechanic |
| voices_to_the_dark_lands | Voices to the Dark Lands | — | 35 | Opens the envoys (exists). | unlock |
| pact_of_spoils | The Pact of Spoils (merges gifts_to_the_orc_holds, troll_forest_price, monster_clans) | voices_to_the_dark_lands | 35 | Every Dark Lands realm at pact 1 is offered the spoils (`zin_dominion.8`): access and spoils. | diplomacy |
| sworn_to_nafeher | Sworn to Nafeher | pact_of_spoils; available: the war open | 35 | Up to three realms at pact 2 offered the oath: each that swears is added to the ring (*Add a Name*). | map, diplomacy |
| second_front_north | A Second Front in the North | sworn_to_nafeher; available: `zin_volgan_marches` | 35 | The sworn Dark Lands realms' war goals on Dondor and the Oath's dominions. | map |
| goldoroth_question | The Goldoroth Question | voices_to_the_dark_lands | 35 | `zin_volgan.13`: an envoy to the Taken King's realm (its answer by its own tree). | diplomacy |

### G. The Old Conquest and the March North

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| old_conquest | The Old Conquest | old_claim; available: the hosts ready | 35 | War goal on Mirolon (`annex_everything`). | map |
| storm_the_passes | Storm the Passes (merges out_of_the_storms, the_lake_towns) | old_conquest; available: at war with Mirolon | 35 | *Pass-Breakers* for 180 days. | mechanic |
| the_sea_road | The Sea Road (new) | old_conquest \| pilots_and_benches; available: at war with Mirolon | 35 | A naval landing behind the passes through the Horn's pilots (section 5.3); weighs higher with `zin_volgan_seeks_another_road`. | map |
| buy_the_warrens | Buy the Warrens (new) | old_conquest | 35 | Envoys to Krittik: if the warrens are not Mirolon's by charter, the goblins open a pass from below (Mirolon's passes −20 at the war). | diplomacy, map |
| terms_from_nafeher | Terms from Nafeher (new) | old_claim | 35 | `zin_dominion.28` offered to Mirolon (the Bent Crown: a client under the ring and the grave-tithe) and to tributary friends. | diplomacy |
| mirolon_retaken | Mirolon Retaken | storm_the_passes \| the_sea_road; available as today | 35 | Cores on Mirolon's states; strength +5. Mirolon's government goes into the swamp under Mohelin's bargain if made, else abroad (`zin_dominion.24`, the lead's decision). | map |
| client_crowns | Client Crowns (merges client_crown_of_mirolon, dead_garrison) | mirolon_retaken | 35 | *Make a Client Crown* (exists): each client crown is added to the ring. | map, unlock |
| march_north | The March North | mirolon_retaken; available: the great host | 35 | `zin_volgan_begin_march`: war goals on Herez and the Parim holder. | map |
| volgan_takes_the_field | Volgan Takes the Field | march_north | 14 | Volgan's field marshal role. | identity |
| road_to_parim | The Road to Parim (merges southern_marches, terror_before_the_host, break_concord_south, siege_of_parim) | march_north | 35 | The siege of Parim's spirit; claims on Herez. | map |
| throne_in_parim | A Throne in Parim | road_to_parim; available as today | 35 | Parim held: strength +10; the Children of Volgan's trigger nearer. | map, identity |

### H. The Two Darks

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| dead_against_dead | Dead Against Dead (merges dead_of_the_north) | — ; available: `zin_volgan_zol_clash` | 35 | The clash's spirit; Zol's dead struck first. | mechanic |
| black_compact | The Black Compact | dead_against_dead; available as today | 35 | The brief accord against the bearer (`zin_black_compact`). | diplomacy |
| champion_of_men | The Champion of Men | black_compact \| dead_against_dead; available: `zin_einar_returned` | 35 | *Hunt the Champion*; the first duel's event (CP 21). | event |

### I. The Silent Throne

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| silent_throne | The Silent Throne | — ; available: `zin_volgan_body_destroyed` | 14 | The Steward of Nafeher rules (the Ember Herald, `zin_volgan_steward_rule`); identity: the Silent Throne. | identity |
| let_the_lake_towns_go | Let the Lake Towns Go (new; replaces the mechanic's "Let Mirolon go") | silent_throne; excl hold_what_we_took | 35 | The historical split (the lead's decision): the swamp and the southern lake towns released to Mirolon; Miherta and the pass states kept as Nazerun's northern garrison; white peace with Mirolon. | map, diplomacy |
| hold_what_we_took | Hold What We Took | silent_throne; excl let_the_lake_towns_go | 35 | Every Mirolon state kept; resistance +15 there. | map |
| keep_the_oaths | Keep the Oaths (merges host_fights_on, stewards_war) | silent_throne | 35 | Every oath +20; the ring held for the regency. | mechanic |
| the_empty_gate | The Empty Gate (merges what_remains, ember_lands_endure, hold_the_ember_lands) | keep_the_oaths \| let_the_lake_towns_go \| hold_what_we_took | 35 | Identity: the Empty Gate (a regency of the Gate-Wardens); event *What Remains* (never an answer); the Fifth Age tree loads at the age turn. | identity |

### J. The Children of Volgan

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| children_of_volgan | The Children of Volgan | — ; available: `zin_volgan_children_ready` | 35 | `zin_volgan_children_proclaimed`; identity: *The Children of Volgan*. | identity |
| monster_and_grave | Monster and Grave | children_of_volgan | 35 | Every oath +20; the client crowns' ring names fixed. | mechanic |
| the_client_world | The Client World (new) | monster_and_grave | 70 | Every capitulated realm of men in Volgan's reach offered a client crown at once; the Long Night (Fifth Age V) opens. | map |

**Total:** 7 (A) + 7 (B) + 6 (C) + 5 (D) + 2 (E) + 12 (F) + 11 (G) + 3 (H) + 5 (I) + 3 (J) = **61** focuses against 114.

**Why this size:** the forges' buildings (0% today) and the many oath, strength and experience steps are cut or merged; what is left is one deed per focus. The tree gains the Ring of Names and Ulgoch's seal as play, the sworn realms of roster v2 (not only three houses), the other roads to Mirolon that answer Mirolon's plan, and the Steward's split.

## 14. The Fifth Age tree (`volgan_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_regency_of_the_gate | The Regency of the Gate | — (branch I) | 35 | Opens the balance of power *The Empty Gate* (four claimants on two axes: the Gate-Wardens and the Red Wake on the left, the Black Marshal and the warlord on the right). | mechanic |
| the_wars_of_the_empty_gate | The Wars of the Empty Gate | the_regency_of_the_gate | 70 | Border wars inside the Dominion (the claimants' states), short and savage (4A 1762 to 1766). | map |
| the_black_throne | The Black Throne of Nafeher | the_wars_of_the_empty_gate; available: the balance at the Marshal's or the warlord's end | 70 | Identity: a usurper in the Gate (cut off from the ring's oath: every name's oath −30). | identity |
| the_dominion_restored | The Southern Dominion Restored | the_wars_of_the_empty_gate; available: the balance at the Wardens' end | 70 | Identity: the sworn realms reunited by the Gate-Wardens; the ring's lost names may be brought back (war goals). | identity, map |
| the_recall | The Recall of the Houses | the_regency_of_the_gate; available: 4A 1764 | 35 | Each house's choice (the Recall, the Gate, or itself) by event; names cut from the ring as they go. | diplomacy, map |
| the_pact_name | The Pact-Name | the_recall | 35 | Ulgoch sends for the pact-name Veshazel's lord carried out in 4A 1180: Nazerun bids for it, or lets the Nether have it. | diplomacy |
| the_hunt_lands | The Hunt Lands | the_regency_of_the_gate; available: the Ember Hunt begun | 35 | Opens the defence of the landings (the Horn, Gornlur, Oxur's tower, Noquis, Nafeher): one mission per landing. | unlock |
| the_horn_held | The Horn Held | the_hunt_lands | 70 | The Horn's defence: the Hunt thrown back into the sea, or the Horn lost. | map |
| the_gate_besieged | The Gate Besieged | the_hunt_lands; available: the siege of Nafeher | 70 | The last defence of the Gate (CP 37 averted or met). | map |
| the_benches_empty | The Benches Empty | the_regency_of_the_gate | 35 | Dra's oarsmen try to cut their own names out and Dum's thralls rise: a repression war or the names let go. | map |
| a_voice_from_the_void | A Voice From the Void | the_regency_of_the_gate | 35 | An event the realm meets, never an answer. | event |
| the_long_night | The Long Night | — (branch V: the Children of Volgan) | 35 | The client crowns' quarrels under the Throne; the hunt for the sword. | identity, map |

12 focuses.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. Existing decisions keep their ids and costs unless stated.

### 15.1 The Ring of Names (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_volgan_add_name` Add a Name | court_of_nafeher | target: a realm that has sworn (a Dark Lands realm at pact 3, a client crown) | 50 PP | the realm a full subject under the sworn autonomy; oath 50; ring +1 | 90 d per target | always |
| `zin_volgan_cut_name` Cut a Name Out | court_of_nafeher | target: a sworn realm with a betrayal flag (or any, for a player) | 25 PP | the realm freed; a permanent claim and *Bring the Name Back*; ring −1; the others' oaths +5 (a betrayal) or −5 (no betrayal) | 180 d | only traitors |
| `zin_volgan_bring_back` Bring the Name Back | a cut name | at war allowed | 50 PP, 25 army XP | war goal (puppet) on the freed realm | — | when strong |

### 15.2 The Dominion and the roads (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_volgan_salt_oath` Write in Dolon's Salt | the_salt_oaths | target: an outside realm at pact 2 or a tributary friend | 75 PP | a pact that cannot be broken without the breaker's realm losing its next ruler | 365 d | before the war |
| `zin_volgan_buy_beasts` Buy Khorvrath's Beasts | the_house_of_beasts | — | 50 PP, 1,000 manpower | a war-beast division | 180 d | at war |
| `zin_volgan_send_galleys` Send the Galleys | the_galley_lanes | target: a coastal state of a southern realm | 25 PP | `zin_pp_raid_state` (goods taken; the state raided) | 120 d | before the war, against Mirolon's friends |
| `zin_volgan_count_dead` Count the Dead of the South | ledger_of_the_dead | Noquis sworn | 25 PP | strength +3; Mirolon's next scouting harder | 180 d | always |
| `zin_volgan_release_store` Release the Store | the_store_of_the_dead | at war | the store (once) | a great grave host (cannot be reinforced) | once | at war with Mirolon or the march |
| `zin_volgan_raise_field` Raise the Field's Dead | the_red_wake | a great battle in a state this month | 50 PP | a grave host in that state | 90 d | at war |

### 15.3 Missions

| Mission | Unlocked by | Duration | Success | Failure |
| --- | --- | --- | --- | --- |
| The Houses' Peace | the_houses_precedence (settled) | 730 d | no precedence raid: every house's oath +10 | the feud's raids return |
| Spent First | spent_first | 365 d at war | Bazgor's hunger kept below the revolt line | the revolt chain |

### 15.4 The Fifth Age categories (proposed)

- **The Empty Gate:** *Seat a Claimant*, *Cut a Usurper's Name*, *Restore a Lost Name*.
- **The Recall:** *Answer the Recall* (per house), *Bid for the Pact-Name*.
- **The Hunt:** one defence mission per landing.

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions, missions and MIOs unlocked |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Court and the Ring (A) | 7 | 100% | Mirolon | 0 | 0 | n (names added) | 3 (orders or warlords; the Dread Doctrine; the lieutenants) | 4 |
| R2 the Southern Dominion (B) | 7 | 100% | 0 | 0 | 0 (galley raids) | 0 | 0 | 3 + 2 missions |
| R3 the Veil (C) | 6 | 100% | 0 | 0 | 1 (the early break) | 0 | 1 | 1 |
| R4 the Grave-Fields (D) | 5 | 100% | 0 | 0 | 0 | 0 (Halia tithed) | 0 | 3 |
| R5 the Forges (E) | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 MIO |
| R6 the Nether, Abyss, Dark Lands (F) | 12 | 100% | 0 | 0 | n (the northern front) | n (sworn to the ring) | 0 | 1 |
| R7 the Conquest and the March (G) | 11 | 100% | Herez | Mirolon | 3 (Mirolon; Herez; Parim) + the sea road | n (client crowns; the Bent Crown) | 1 (Volgan in the field) | 1 |
| R8 the Two Darks (H) | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| R9 the Silent Throne (I) | 5 | 100% | 0 | 0 | 0 | 0 (Mirolon's lands released) | 2 (the Silent Throne; the Empty Gate) | 0 |
| R10 the Children (J) | 3 | 100% | 0 | 0 | 0 | n | 1 | 0 |
| Fifth Age | 12 | 100% | 0 | 0 | n (the Gate's wars; the risings; the lost names) | n | 3 (the Black Throne; the Dominion Restored; the Long Night) | 4 |

**How the meters drive play:** strength decides the war gate, the march and the ending; the Veil decides surprise and Mirolon's proof; the ring decides the Dominion's strength cap and the cost of treason; the oaths decide who fights; the Nether's pact and seal decide the recall.

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| A The Court and the Ring | 10 to 16 | 0 to 4 | root at 13; the pair on row 2 |
| B The Southern Dominion | 2 to 8 | 0 to 4 | root at 5 |
| C The Veil | 18 to 22 | 0 to 4 | root at 20; the pair on row 4 |
| D The Grave-Fields | 0 | 0 to 4 | a lane with a fork |
| E The Forges | 24 | 0 to 1 | one lane |
| F The Nether, the Abyss, the Dark Lands | 26 to 34 | 0 to 4 | three lanes (Nether 26 to 30, Abyss 31, Dark Lands 33 to 34) |
| G The Conquest and the March | 10 to 20 | 6 to 12 | under the old claim and the Veil |
| H The Two Darks | 22 to 24 | 8 to 10 | parentless |
| I The Silent Throne | 26 to 30 | 7 to 10 | parentless |
| J The Children | 32 to 34 | 7 to 9 | parentless |

- **Width:** 35 columns (x 0 to 34). **Depth:** 13 rows.
- **Fifth Age tree:** the Regency at the centre; the Gate's wars and claimants beside it; the Hunt's defence under it.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| ash_mines, bone_kilns, roads_under_storms, war_forges, heat_hardened_steel, labour_never_tires, storm_harbours, iron_for_the_host, siege_engines, dominion_at_war, forges_never_cool | merged into the Forges' MIO and the Ash Fields | buildings and research only (0%) |
| old_barrows, deep_barrows, bone_road, grave_warden_order, drowned_musters, tireless_dead, hosts_without_number, bind_the_restless, a_host_greater | merged into the store, the Red Wake and the Great Muster | manpower, strength and spirits |
| storm_coast_wardens, rites_of_the_storm | merged into the Veil's steps | meter only |
| voice_in_the_heat, patient_lord, hidden_century, one_will, dominion_endures | merged into the Court's steps | strength and political power |
| oath_of_demon, dolon_sworn_anew, nezer_confederacy, the_dominions_tribute, hold_court_at_nafeher, netherborn_levies, forges_of_dolon, nezer_war_bands, one_dominion_under_nafeher, dominion_war_council, spoils_promised | merged into the houses' precedence and the houses' crafts | oaths only, for three of the fourteen sworn |
| netherborn_companies, fire_of_the_nether, kings_due, old_portals | merged into the Nether's three answers and the Gates | duplicates |
| gifts_to_the_orc_holds, troll_forest_price, monster_clans, not_all_will_answer | merged into the Pact of Spoils | duplicates |
| out_of_the_storms, gates_behind_the_passes, the_lake_towns, dead_garrison, client_crown_of_mirolon, passes_are_ours, southern_marches, terror_before_the_host, green_crystal, break_concord_south, old_battlefields, siege_of_parim | merged into the Conquest's and the March's steps | spirits and duplicates |
| host_fights_on, stewards_war, what_remains, ember_lands_endure, hold_the_ember_lands | merged into the Silent Throne's steps | spirits |
| Kept and reworked | the Court, the Dominion, the Veil, the musters, the Nether, the Abyss, the Dark Lands, the Conquest, the March, the Two Darks, the Silent Throne, the Children | each now carries a real reward |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| The Ring Unbroken | Reach the march with no name cut out and every house's oath above 60 | no cut; the oaths | hard |
| Out of the Storms | Take Mirolon by surprise with the Veil above 70 at the war's start | the surprise flag; Mirolon taken | hard |
| Around the Gate | Take Mirolon by the sea road after its Iron Gate was closed | `zin_volgan_seeks_another_road`; the landing; Mirolon taken | very hard |
| The Bent Crown Again | Make Mirolon kneel as a client crown without a war | the Bent Crown by Terms from Nafeher | very hard |
| A Throne in Parim | Hold Parim | the focus's flag | very hard |
| The Children of Volgan | Proclaim the Children of Volgan | the ending flag | very hard |
| The Gate Holds | Throw the Ember Hunt back from the Horn and keep the Gate to 1800 | the Fifth Age's flags | very hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took both recommendations as lead decisions, which go to the owner for his review; each stays proposed until he answers.

1. **Who holds the Empty Gate on the historical course in the 1760s?** **Lead decision (recommended):** the Gate-Wardens' regency holds through the Wars of the Empty Gate, which are inconclusive, until the Ember Hunt breaks the ring at the Gate (CP 37); a usurper is the player's or the free course's.
2. **May the player cut a sworn realm's name out without a betrayal (to free a realm at will)?** **Lead decision (recommended):** yes, at a cost: every other sworn realm's oath falls, because the ring is fear and a lord who cuts names for no cause is feared less.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 15 new Fourth Age focuses (and the renamed ones where the old icon no longer fits) and 12 Fifth Age focuses. Motifs: the Gate's ring of cut names; a name cut out; Dolon's salt crystals; a war-beast's horn; galleys of Nezer; the Horn's false lights; Dra's benches; a goblin's tunnel under a pass; the tithe-roll; the empty Gate; a voice from a dark void (no figure).
- **Decision icons:** about 12 new; category icons for *The Ring of Names* and *The Empty Gate*.
- **Balance of power** (Fifth Age): the Empty Gate's four claimants' icons.
- **MIO emblem:** *The Bone-Kiln Masters*.
- **Event pictures:** The Lieutenants Assemble, The Houses' Precedence, The Grave-Tithe, Terms from Nafeher, The Sea Road, Let the Lake Towns Go, What Remains, The Recall, The Pact-Name, The Benches Empty. The Ember Lands' scenes show no plain men (answer 272) and demons of the twelve kinds, never all boars.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs]: `create_wargoal`, `puppet`/`release`, `set_autonomy`, `add_state_claim`, `add_field_marshal_role`, raids (`zin_pp_raid_state`), MIOs, `set_power_balance` (Fifth Age), `load_focus_tree`.
- [vanilla-confirmed 1.19.4.1]: balance of power (`common/bop/SWI.txt`); `load_focus_tree` (`events/LAR_Spain.txt`).
- [unverified]: a four-claimant balance on one bar (the Fifth Age's Empty Gate uses two pairs on one axis: the Wardens and the Red Wake at one end, the Marshal and the warlord at the other, with events choosing between the pair at an end).

**Gate change:** as in Aenor's plan §22. Add `volgan` and `volgan_fifth` to `data/focus_substance.json` in the same change.

**Coordination:**
- The Volgan mechanic: the ring of names (`zin_volgan_ring`, the add and cut decisions); Ulgoch's seal's three answers; Mirolon's plan's changes (`zin_dominion.5` reads Belief, `.24` Mohelin first, `.19` the split, `zin_volgan_seeks_another_road`, the East Pass tower); the old country names Demon, Dolon and Nezer read as the houses of roster v2.
- Mirolon's tree (approved): *Terms from Nafeher* and the Bent Crown answer each other; Krittik's charter blocks *Buy the Warrens*.
- The Nether's tree: the Recall and the pact-name.

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the MIO: `hoi4.system_inspect` with `kind: mio`.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/volgan_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/volgan.md`;
  - sections 5.1 to 5.3 join `docs/specs/04_mechanics/volgan_southern_dominion.md`, with Mirolon's plan's changes;
  - section 14 and section 15.4 become `docs/specs/05_focus_trees/major/volgan_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275);
  - section 11's request goes to the peoples' lane (`men.md`, the Branded variant).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Stabilo. Promotion to the specs above follows the build.

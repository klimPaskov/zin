# Goldoroth: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Gunwyn); its lore stays proposed. Written 28 November 2026 by the lore lane, to the brief `docs/plans/major_rework/brief.md`, with Aenor's plan as the pattern and the approved Mirolon to Volgan plans as the next examples.

- **Plan-only:** no gameplay file, spec or tree was edited.
- **Approval:** by owner answer 286 the lead approves design plans against the owner's answers.
- **Lore marking:** every new lore element is marked *proposed*.
- **Names held back:** no text names Afrit before `zin_afrit_revealed`, and no text names Einar before `zin_einar_named` (before that he is "the stranger at the door").
- **The King's name:** Kerath is never spoken in Goldoroth's text until *The Name Spoken*. His court calls him only the King (K68, answer 45).

**Rules applied:**

| Source | What it settles |
| --- | --- |
| Answers 273 to 275, 281 and 282, 284, 286 and 287 | as in Aenor's plan |
| Answer 26 | the War of the Hearth-Iron burns on the first day |
| Answer 45 | the King Under the Sea |
| Answer 71 | Einar frees the King with Glo; he lives and becomes Einar's ally, not his subject, and Goldoroth follows him |
| Answers 140 and 144 | the Taken Crown flag and its variants |
| K79 | a realm of men under a dark king of the First Men |
| K126 | the Volcano Clans' roots |
| K134 | Einar meets the dark lord on his road |
| K136 | the King does not look human and is never unseated while taken |
| K139 | what took him was Zol's shadow |
| K142 | Volgan's aim against the shadow |
| The owner's ruling of 21 November 2026 | the King starts evil and conquest-hungry, and his first-day war goal is all of Dondor |

**Base material:**

- The realm file `docs/world/realms/dark_lands.md`: Goldoroth, Doldes, Brakurg, Skurmash, Gord, Dondor and the Hearth-Iron, the free holds, the Yoke holds, the warrens, Hoorunoron and Veshazel, section 7, and the questions.
- The conflict map `docs/world/conflicts.md`, Dark Lands section.
- The mechanic `docs/specs/04_mechanics/dark_lands.md`: border tension, raids, the Accord, the Warking and the clans' temper, sway and the Iron Yoke, the sea, shore tolls, closing a strait, and the Volgan pact.
- The first-day wars and the freeing hook `docs/first_day_wars.md` (`zin_goldoroth_free_the_king`).
- The current spec `docs/specs/05_focus_trees/major/goldoroth.md`.
- The court in `tools/content/data/world/characters/dark_lands.json`.
- The peoples' specs `men.md` and `orcs.md`.
- The Fifth Age proposal (F01, F15, F18, F19) and the land's own arcs (section 7 of the realm file).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_goldoroth` gives strict substance by route as follows. That is about 50% by focus count.

| Route | Strict substance |
| --- | ---: |
| The King's Moot | 53% |
| The Forge-Pits | 0% |
| The Fire-Mountain | 67% |
| The Holds | 67% |
| The Armed Peace | 67% |
| The Southern Question | 60% |
| The Sea | 44% |
| The Warbands | 17% |
| The Dead on the Dark Shore | 50% |

The tree has 116 focuses on 35 columns, with 4 claims, 5 war goals and no subjects made. The builder takes `hoi4.focus_inspect` and `hoi4.focus_render` before the rewrite.

**Four corrections to the current tree.**

1. **The first day.** The tree opens on an armed peace with Dondor and keeps every war behind `zin_goldoroth_war_open`. Answer 26 and the first-day wars module have the War of the Hearth-Iron already burning on 1 Thaw 4A 1748: Goldoroth with Doldes and Brakurg against Dondor's league, with all of Dondor as the war goal. The rework opens on that war.
2. **The King and Volgan.** The Southern Bargain half (Ally of the South, Kneel to Nafeher, the Northern Front) makes Goldoroth Volgan's ally or vassal. K139 has the King taken by Zol's shadow, and K142 has Volgan's envoys court the Hearth-Iron against that shadow. The realm file (question 6) makes Volgan the King's rival, never his overlord. The rework removes the kneeling route and keeps the Southern Question as a rivalry.
3. **The freeing.** The tree has no freeing. Answer 71 makes it the land's great turn: Einar frees the King at his own door, the King lives, and Goldoroth follows him. The hook `zin_goldoroth_free_the_king` exists. The rework splits the tree into the Taken half and the Freed half (section 5.4).
4. **The host is Brakurg's.** Under roster v2 the Volcano Clans' moot and Warking (Rim-Chief Mogduth of the Krumgul) are the subject realm Brakurg, and the Dark Gate is the subject realm Doldes. The King's Moot branch therefore reads the mechanic's temper and favour through Brakurg as subject, not as Goldoroth's own court.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Goldoroth is the realm of men of the old court of Aurdael under a deathless king. It has 8 states, its seat is Cocanoor at the foot of the Fire-Mountain, and it holds about 520,000, of whom 140,000 are orcs. It is overlord of Doldes (the Dark Gate) and Brakurg (the Volcano Clans' moot), and lord of the Iron Yoke over Skragdurg and Britadon.

- **Its war is already burning.** In the Ember-Night of 4A 1747 the King's heralds demanded the hearth-iron bars at Ardun, "the iron he paid". Dondor's moot refused. The host presses the Urdung's fen and the Bold Border.
- **The King is taken.** Zol's shadow took him early in the Second Age, on the black shore where he went to ask Death for his sons. He does not want to be freed. Around him the court's dogs lie down, villages empty, and nobody says his name.
- **The host is not his people.** The Volcano Clans keep their own ring and Warking. They march for plunder, and a hungry host turns on itself.
- **The free holds fear his levies.** The Free Moot will not march. The Yoke holds pay but do not fight. Veshazel's demon hall on his Ash Fields is courted and cannot be commanded.
- **Volgan is a rival.** Volgan's envoys come up the Dark Gate to buy the Hearth-Iron against the shadow, and they never kneel to the King.
- **History.**
  - The host stands at Ardun by 4A 1753.
  - The stranger comes to the King's door after Yeldenne (CP 09) and before Parim (CP 10). The King comes out himself, mocks him in the old tongue, and is freed by Glo on his own threshold.
  - He gives back the iron at Ardun and sends the taken men home.
  - In the War of the Last Crowns he stays at Cocanoor, because the dead "know the way into him", and sends the Warking, the clans and the plain's iron wherever Einar fights.

### The big choices

1. **How to wage the Hearth-Iron:** take the bars, take the steadings' men, or bend the league's members one at a time (Belonton, Blackton).
2. **How to feed the host:** war, the Yoke's tribute, or the ring's own challenges (Brakurg's hunger).
3. **How to bind the holds:** a light yoke or a hard yoke; gifts or levies.
4. **How to treat Volgan's envoys:** hunt them, toll them at the Gate, or let them through to the Hearth-Iron.
5. **At the door:** the stranger comes. Bar the door (Taken route, off HISTORICAL) or let the threshold decide (historical; section 5.4).
6. **After the freeing:** penance, the iron given back, the Name Spoken, Gord back to court, the host sent to Einar.
7. **Fifth Age:** the Unyoking, the Ring Unbound, Aurdael Remembered and the Long Stillness.

## 2. Lore basis

| Element | Status |
| --- | --- |
| A realm of men under a dark king of the First Men; never unseated while taken; does not look human | established (K79, K136) |
| Taken by Zol's shadow | established (K139) |
| The War of the Hearth-Iron on the first day; all of Dondor the war goal | established (answer 26; the owner's ruling of 21 November) |
| Einar frees him with Glo; he lives and becomes Einar's ally; Goldoroth follows him | established (answer 71, K134) |
| The silence round his name | K68 roots note |
| His name, Kerath | answer 45; chapter |
| The flag of the Taken Crown and its variants | established (answers 140, 144) |
| The Volcano Clans under him from 4A 1100 and the Warking about 4A 1450 | K126; chapter |
| The Stillness, the Iron He Paid, the door's difficulty, the window of the freeing (4A 1753), the Name Spoken, Aurdael restored, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **The King is never unseated while taken.** No focus or event replaces him. After the freeing he may die only in the Fifth Age's Long Stillness, whose end stays open.
- **Fire does not end Zol's dead.** Fire breaks their shapes and buys time. No text says it ends them.
- **No glosses, no exact ages.** Aurdael, Gruzgoroth and the court's old words are never glossed, and no being's age is given.
- **Two halves, one tree.** The Taken half shows at the start. The Freed half carries `allow_branch` on `zin_goldoroth_freed`, so it is invisible until the freeing. The Taken half's war focuses lock with the flag.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **The Stillness** (new, section 5.1) | Fear (subjects' compliance; enemies' morale near his armies) against life (stability; empty villages). How hard the door is. Its slow fall after the freeing, with relapses. |
| **The bars** (new, section 5.2: the Iron He Paid) | Claims on Dondor, the King's fear, and Dondor's clan-moot seats. The Iron Given Back. |
| **Temper and clan favour** (exist; read through Brakurg) | The host's mood; challenges at the ring for the Warking-ship; the Ring Unbound. |
| **Sway, the Yoke and unity** (exist) | Tributaries; the hard or light yoke; the Lord of the Inner Dark. |
| **Shore tolls and sea mastery** (exist) | The straits; closing a strait. |

## 5. Goldoroth's own mechanics

### 5.1 The Stillness (Goldoroth's unique mechanic, proposed)

**Premise:** whatever came back from the black shore is still; dogs lie down near it (chapter §4.1).

- **The value** `zin_goldoroth_stillness` runs from 0 to 100 and starts at 55.
  - **Rises:** +2 a year while the King is taken, +3 for each steading burned or levy taken by force, and +5 for each prisoner hall filled.
  - **Falls:** −5 for each mercy shown and −3 for each envoy of Gord received. It falls 1 a month after the freeing.
- **Fear** (above 50): Yoke holds' compliance rises, and the enemy armies near the King's armies lose morale.
- **Life** (above 50): stability falls, and the event *The Empty Village* fires when the value is above 70. Gord shelters more runaways, and each one sheltered is a runaway the King's levies did not take.
- **The door:** the value sets how hard the confrontation at the door is for the stranger. The journey event reads `zin_goldoroth_stillness`.
- **Relapses** (after the freeing): a won war of conquest, a refused penance or the dead's coming (CP 16) push the value back up. At 80 or more after the freeing, the event *The Stillness Returns* fires. It is the seed of the Fifth Age's Long Stillness.
- **The cruelty tie** (answer 49): the realm's cruelty is what feeds the value. No character ever says it in his own voice.

### 5.2 The Iron He Paid (shared with Dondor, proposed)

**Premise:** the King says the hearth-iron bars at Ardun are the iron he paid the garrison of the plain under the First Age compact (chapter §4.1).

- **Taking bars:** each Dondor hearth-state the King's armies take gives up its bar. Cocanoor counts it in the variable `zin_goldoroth_bars`.
- **Effects of a taken bar:**
  - A claim on the next hearth-state.
  - Stillness +2.
  - The Dondor house of that hearth loses its seat at Dondor's clan-moot (realm-roots spec).
- **Mission *Bring Me the Bars*:** take Ardun's hearths. While the King is taken, holding every bar makes all of Dondor a core.
- **The Iron Given Back** (after the freeing): every bar goes back to Ardun. Dondor's houses regain their seats, the King Freed opinion rises (+30, from the hook), and Stillness falls by 15.

### 5.3 The Name Never Spoken and the Name Spoken (proposed)

- **While the King is taken:**
  - Nobody in Goldoroth may say his name.
  - Gord says it at every lord's raising, and a Goldoroth army inside Gord hears it on every road (morale loss and desertion events).
  - Each runaway Gord shelters lowers the levies' yield.
- **After the freeing**, the decision *The Name Spoken* lifts the silence:
  - The King's name enters his titles.
  - Gord's lords may come back to court.
  - The Aurdung's memory chain starts, which restores one lost law or title of the old court per step.

### 5.4 The Door (the freeing, proposed)

**Historical:** the stranger reaches the King's door after Yeldenne (CP 09) and before Parim (CP 10), in 4A 1753 on the novel's plan. The journey's event calls `zin_goldoroth_free_the_king`, which does the following:

- ends the War of the Hearth-Iron;
- turns Goldoroth to the Light and sets `zin_einar_aligned`;
- gives The King Freed opinion (+30) both ways with the Hearth-Iron, in place of Border Raids;
- swaps the AI to befriending and protecting Dondor.

**For a player as Goldoroth** (section 20, question 1):

- The focus *Bar the Door* raises the Stillness and the door's difficulty.
- Off HISTORICAL, if the Stillness is at 80 or more when the stranger comes, the threshold may fail. The King stays taken, the stranger goes on, and the Taken route's late focuses open: the Strait Beyond and the Taken Crown Ascendant.
- Under HISTORICAL the freeing always happens.

**The checkpoint:** a regional checkpoint *The King Freed* with `zin_goldoroth_freed` as its flag, between CP 09 and CP 10 (realm file question 2).

## 6. Route families

### R1. The Taken Court (block K)

**Premise:** a deathless king and the court that does not speak his name. **Payoff:** the Stillness; the Hall-Wardens and Ash-Reeves; Gord's headland; Veshazel courted.

### R2. The War of the Hearth-Iron (block W)

**Premise:** the first day's war. **Exclusive choices:** take the bars, or take the men of the Bold Border's steadings. **Payoff:** the bars and Dondor's cores; Belonton and Blackton bent; Ardun.

### R3. The King's Host (block H)

**Premise:** the Volcano Clans' ring under Brakurg's Warking. **Exclusive choices:**
- One King, One Law, or the Clans Rule Together.
- The Horde Unbound, or Iron Discipline.

**Payoff:** the host's hunger fed; the next Warking named; the King in the field.

### R4. The Iron Yoke (block Y)

**Premise:** bend the holds one by one. **Exclusive choices:** Chiefs Keep Their Halls, or One Fire Under Cocanoor. **Payoff:** tributaries; the Lord and the Overlord of the Inner Dark.

### R5. The Shadow and the South (block S)

**Premise:** Volgan's envoys and the shadow they want spent. **Exclusive choices:** hunt the envoys, or toll them at the Gate. **Payoff:** Volgan's rivalry made play; the Dark Lands kept from his call.

### R6. The Dark Sea (block D)

**Premise:** the Sea of Darkness and the straits. **Payoff:** tolls, the corsairs, closing a strait, and Sonargur's answer.

### R7. The Dead on the Dark Shore (block Z)

**Premise:** Zol's dead come through islands and straits. **Payoff:** the shore barred; the living together with Dondor.

### R8. The Freed King (block F, hidden until the freeing)

**Premise:** a king who remembers everything he did. **Payoff:** the Iron Given Back; the Name Spoken; Gord at court; the host sent to Einar; the Free Banners.

### R9. The Taken Crown (block T, only if the threshold fails)

**Premise:** the shadow keeps him. **Payoff:** Dondor finished; the Strait Beyond; the Taken Crown Ascendant.

### R10. The Fifth Age tree (`goldoroth_fifth`)

The King Who Remembers, the Unyoking, the Ring Unbound, Aurdael Remembered, Whose Fire, and the Long Stillness (section 10).

## 7. Every way Goldoroth grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| The first day's war goal | all of Dondor (`annex_everything`) | block W |
| Claims by the bars | Dondor's hearth-states one by one; a core of all Dondor if every bar is held while taken | *Bring Me the Bars* |
| League members bent | Belonton and Blackton: a separate peace that leaves the league, or a war goal | *Gold for Belonton*, *Blackton's Burghers* |
| Tributaries by the Yoke | Bordon, Dreson, Dulundur, the Troll Forest's kin and the Yoke holds | block Y |
| A headland claimed | Gord: pressed only while taken (the mission *Gord Will Kneel*); after the freeing, back to court (a vassal, then Aurdael's core) | blocks K and F |
| A cairn-state held | Hoorunoron's cairn | block K |
| Across the Southern Dark Strait | Aenor's north "by an older right than Aen's" (taken only) | *The Strait Beyond* |
| Formables | the Taken Crown Ascendant (taken); Aurdael (freed, Fifth Age, with Gord a core and Dondor by treaty or marriage, never by conquest) | sections 13 and 14 |
| Releases | West Goldor, when the King is freed (the old province's lords asked back); Bold, if the Bold Border's lordship is given back | *The Taken Men Go Home* |

## 8. Conflicts short of war (answer 284)

- **The Hearth-Iron:** steadings burned, levies taken, the bars counted, the blood-price, and Gord's refugees pursued.
- **The Iron Yoke:** tribute demanded, raised and lightened; a hold's refusal as a cause.
- **The Gate's toll** (Doldes): Volgan's envoys tolled, doubled or turned back.
- **The ring:** challenges for the Warking-ship; a hold's ember refused (Brakurg's Ember-Night).
- **Veshazel:** courted and refused.
- **Skurmash:** whose fire it was, a question asked only after the freeing.
- **After the freeing:** penance, the iron given back, the taken men sent home, and the Yoke questioned.

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The Dark Lands (`dark_lands.md`) | The clans' temper and favour through Brakurg; sway, the Yoke and tributaries; shore tolls and closing a strait; the dead on the shore, as today. §10's kneeling route is removed. The border tension and the Accord resolve run inside the first day's war and after the freeing. |
| The first-day wars | The Hearth-Iron's war goal, its terms (events 11 to 14) and its end; `zin_goldoroth_free_the_king` |
| Einar's journey | The door, which reads the Stillness; the ally's oath; the host in the Last Crowns |
| The orcs' Ring and Hunger (`orcs.md`) | Brakurg's hunger fed by the King's wars and by the Yoke's tribute; the Ring Unbound when the freed King will not make war |
| Zol (Umbravel) plan | The shadow that took him; the dead "know the way into him"; the Long Stillness |
| Volgan plan | *The Goldoroth Question* (`zin_volgan.13`), answered by block S as a rivalry |
| Lerendor plan | *A Bargain With Goldoroth*; the Dark Shore protectorate and Kerhav; the tolls and Sonargur |
| The Waking | The first-day war's dead count toward the unbinding of Umbravel; a capitulation adds a sack |
| World activity | The rivalries of §8; CP 09, 10, 11, 15, 16, 22; the regional checkpoint *The King Freed* |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named, unless the cell says it is dropped.
The King's Moot flags (`moot_open`, `centralised`, `contests`, `master_of_clans`) stay country flags of Goldoroth, set by the Goldoroth focus that makes Brakurg's moot answer, because the decisions they open belong to the King's Moot decision categories that Goldoroth already holds.
Only the temper and favour variables those decisions change move to Brakurg as subject, with the mechanic's character table (correction 4), so no flag moves to Brakurg.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_goldoroth_moot_open` | `warking_of_cocanoor` (The Warking at the Rim) | the *Horde* decision category (Hold the Great Moot, Feast the Clans, Blood Contest): it shows once Brakurg's ring is heard |
| `zin_goldoroth_centralised` | `one_warking_one_law` (One King, One Law) | the Great Moot decisions: the centralised version replaces the ordinary one |
| `zin_goldoroth_contests` | `law_of_the_moot` (The Law of the Moot), which merges the old Blood Contests step and its War-Clans voice | *Blood Contest*: the cheap version, 15 PP and temper −15 |
| `zin_goldoroth_tallymen` | `holds_of_the_inner_dark` (The Holds of the Inner Dark), where the old Goblin Tallymen step meets the sway decisions; the plan has no tallymen step | *Send Gifts of Black Iron*: the cheap version, 15 PP |
| `zin_goldoroth_master_of_clans` | `heirs_of_the_uniting` (Heirs of the Uniting), the old key's own place: the next Warking is named, so no bloc chief challenges the ring | the challenge event `zin_dark.44` at the moot (it is skipped with the flag); the achievement *Master of the Clans*, whose second flag `zin_goldoroth_one_kingdom` belongs to the cut One Kingdom of the Dark, so section 19's achievements replace it |
| `zin_goldoroth_swift_raids` | `horde_unbound` (The Horde Unbound), whose reward is "raids cheaper"; the old Raiders of the Marches step is cut | *Raid the Dondor Marches* and *Raid a Free Hold*: the swift version |
| `zin_goldoroth_raids_open` | `the_armed_peace` (The War of the Hearth-Iron), with the category's visibility also requiring that the war has ended (the lead's ruling quoted after §13.W) | the *Raids* decision category |
| `zin_goldoroth_blood_price` | `the_iron_he_paid` (The Iron He Paid), which replaces the blood-price step; a player who takes The Bold Border's Men pays the blood-price at the plain rate | the Accord's blood-price effect: 35 PP and temper −5 instead of 25 PP |
| `zin_goldoroth_clash_open` | no focus (dropped) | *Clash on the March* and its spec row: the long grudge it grew from is replaced by the first day's war, which is already the clash, so the builder removes the decision |
| `zin_goldoroth_sway_open` | `holds_of_the_inner_dark` (The Holds of the Inner Dark) | the *Sway* decision category (sway offers and gifts) |
| `zin_goldoroth_yoke_cheap` | `iron_yoke` (The Iron Yoke) | *Offer the Iron Yoke*: the cheap version; the Yoke event is offered from sway 40 instead of 50 |
| `zin_goldoroth_light_yoke` | `chiefs_keep_their_halls` (Chiefs Keep Their Halls) | the light-yoke idea; a tributary's sway grows 0.5 a month instead of 0.25; a hold's answer to the Yoke events is likelier by 10; the capitulation effect (see `zin_goldoroth_mercy`) |
| `zin_goldoroth_hard_yoke` | `one_fire_under_cocanoor` (One Fire Under Cocanoor) | *One Fire Under Cocanoor* hard version; the hard-yoke idea |
| `zin_goldoroth_mercy` | no focus (dropped) | the capitulation effect that makes a kneeling hold a tributary: it reads `zin_goldoroth_light_yoke` instead, so the light yoke is the mercy; the Fifth Age plans' entries that name the old focus `mercy_for_the_kneeling` are removed |
| `zin_goldoroth_southern_question` | `strangers_from_the_south` (Strangers from the South) | the Volgan mechanic's record that the envoys came (spec only) |
| `zin_goldoroth_hunt_open` | `hunt_the_envoys` (Hunt the Southern Envoys) | *Hunt the Southern Envoys*: it opens |
| `zin_goldoroth_no_shadow_drift` | `no_spirit_rules_the_dark` (No Spirit Rules the Dark) | the ideologies' drift source "Volgan's agents", which skips Goldoroth and its tributaries |
| `zin_goldoroth_no_masters` | `no_spirit_rules_the_dark` (No Spirit Rules the Dark), whose reward is *No Masters*; it replaces the old Black Iron Crown step on either the hunt or the toll | the Volgan AI strategies and triggers that make Goldoroth refuse the envoy's offer (`zin_goldoroth_refuses_masters`), the *No Masters* idea |
| `zin_goldoroth_southern_bargain` | no focus (dropped) | `zin_goldoroth_seeks_the_south` and its AI weight and the trigger in the shared Dark Lands file: Goldoroth never seeks Volgan's bargain (K139, K142), so the builder removes the checks and the weight ×4 |
| `zin_goldoroth_ally_south` | no focus (dropped) | the spec's §10 kneeling route only: the route is removed |
| `zin_goldoroth_spoils_promised` | no focus (dropped) | the spec's §10 only: Spoils of Dondor is part of the cut Southern Bargain, and the war goal on all of Dondor is the first day's war |
| `zin_goldoroth_watching_south` | no focus (dropped) | the spec's Volgan record only: *Eyes on the South* is cut, and *Toll Them at the Gate* and *No Spirit Rules the Dark* answer the south |
| `zin_goldoroth_omens_south` | no focus (dropped) | the spec's omen record only: *Smoke over the South* belongs to the cut Fire-Mountain; the Ember-Night is Brakurg's |
| `zin_goldoroth_ash_rites` | no focus (dropped) | the temper monthly delta −0.2 in the Dark Lands scripted effect: the Fire-Mountain's rites are cut and the ring is Brakurg's, so the builder removes the check |
| `zin_goldoroth_corsairs` | `black_sail_corsairs` (The Black-Sail Corsairs) | *Corsair Raid* opens |
| `zin_goldoroth_tolls_open` | `tolls_on_the_dark_straits` (Tolls on the Dark Straits) | the *Shore Tolls* category and *Levy Shore Tolls* |
| `zin_goldoroth_strait_wardens` | `wardens_of_the_dark_shore` (Wardens of the Dark Shore) | *Close a Dark Strait* and the category's second visibility check |
| `zin_goldoroth_shore_barred` | `burn_the_landings` (Burn the Landings) | the Zol hook `zin_dark_shore_barred` (the spec); the coastal forts are the other half of its check |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** the Freed half's last focus, or the Taken half's last focus, ends the Fourth Age tree. At the age turn a hidden event loads `goldoroth_fifth` (`load_focus_tree`, `keep_completed = no`). Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **The King Who Remembers** (1760): he remembers every raid and every man he took. His court must learn to speak his name. At the Peace of Orsevel he signs as a sovereign northern crown in mutual defence.
- **The Relief Come** (1760 to 1764): Dondor decides whether the relief it waited for has come. Goldoroth's penance, or its refusal, weighs in the decision.
- **The Unyoking** (1761 to 1767): the free holds and the tributaries ask the freed King to lift the Iron Yoke. Doldes raises the gate-chain against Cocanoor's tribute-takers.
- **The Ring Unbound** (1762 to 1768): the Volcano Clans are a host with no war, and they challenge the King's peace. They either take a Warking who keeps the peace, or break from Cocanoor and take the volcano country as Gruzgoroth.
- **Whose Fire:** Skurmash's Ash-Chief comes to Cocanoor to ask who burned the north rim. The answer is an event chain whose outcomes stay open.
- **Aurdael Remembered** (1774 to 1785): with Gord, and with Dondor's consent, the old kingdom's name is raised again, by consent or not at all.
- **The Long Stillness** (1792 to 1799, inside the Second Gathering): the shadow reaches for him again. Whether it takes him back stays open to the end.
- **Instead:** the King never freed. The Dark Lands go into the Fifth Age under a deathless conqueror whose shadow no one can name. The Taken Crown Ascendant crosses the strait for Aenor's north.

## 11. Hooks into the peoples' systems

Goldoroth's people is men, under **Courts and Fealty** (`men.md`). Its court is the Hall-Wardens of the old lines and the Ash-Reeves; its host is orcs under **the Ring and the Hunger** (`orcs.md`), held by the subject Brakurg.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_add_fealty` | the Hall-Wardens' lintels kept (+5); a levy taken by force from the Bold Border's men (−3); the Name Spoken (+15) |
| `zin_pp_orcs_hunger` (Brakurg) | the King's war feeds it (−15 for each won border war or battle season); the freed King's peace lets it grow (+3 a month), which drives the Ring Unbound |
| The Yoke as a hold-bond (`orcs.md`, "How it quarrels") | a bound hold's hunger is fed by Goldoroth's wars |
| `zin_pp_men_homage_open` | after the freeing: Gord's homage, and Dondor's houses by treaty |

**Request to the peoples' lane:** Brakurg's ring challenges should read the mechanic's Warking challenges at the moot (`zin_dark.44`), so that the two never run side by side.

**Request to the world lane:** Goldoroth's court in `characters/dark_lands.json` is all orcs. A realm of men needs at least two men advisors, a Hall-Warden and an Ash-Reeve (proposed). Bredo, Sungor and Britag may move to Brakurg's court.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical, taken (1748 to 1753):**
  - The Taken Court and the Hearth-Iron (the bars first, the levies second).
  - The host fed by war; the hard yoke not taken.
  - Volgan's envoys tolled at the Gate.
  - Gord's refugees pursued; Gord not invaded.
  - The Dark Sea's tolls.
- **Historical, freed (from 1753):**
  - The Iron Given Back, the Taken Men Go Home, and the Name Spoken.
  - Gord to court.
  - The host to Einar in the Last Crowns (CP 11), while the King stays at Cocanoor.
  - The dead barred on the shore (CP 16).
- **Never under HISTORICAL:** Bar the Door, the Taken Crown route, the Strait Beyond, the hard yoke.
- **The Stillness:** the AI does not drive it above 80 under HISTORICAL. It lets mercy lower it after the freeing.
- **Fifth Age:** the Unyoking answered by lightening the Yoke; the Ring Unbound answered with a Warking who keeps the peace; Aurdael by consent.

**Named scenarios:**

| Scenario | Situation | Expected |
| --- | --- | --- |
| S1 | historical start | the Hearth-Iron already at war; the bars |
| S2 | the host's hunger | the Yoke's tribute against war |
| S3 | Volgan's envoys at the Gate | tolled |
| S4 | the door (4A 1753) | the freeing |
| S5 | freed (CP 11) | the host to Einar |
| S6 | free play | Bar the Door with Stillness ≥ 80; the Taken Crown |
| S7 | Fifth Age, the Ring Unbound | |
| S8 | Fifth Age, Aurdael Remembered | |

## 13. The Fourth Age tree, focus by focus

Columns are as in Aenor's plan §13. "(new)" marks a new key. Keys keep their first ids where the meaning stays (`warking_of_cocanoor` and the others, as the current spec explains).

### K. The Taken Court

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| court_of_men | The Court That Does Not Speak (renamed) | — | 35 | Opens *The Stillness* (section 5.1) and *The Name Never Spoken*; the Hall-Wardens' and Ash-Reeves' advisors. | mechanic |
| the_ash_reeves | The Ash-Reeves (new; merges levies of men) | court_of_men | 35 | Unlocks *Take the Steading's Men* (manpower from a burned Dondor or Bold Border state; Stillness +3; Gord's refugees +1). | unlock |
| the_hall_wardens | The Hall-Wardens (new; merges the lords of the arm) | court_of_men | 35 | The lintels kept: fealty +5; *The Old Courtesies* (the court's law unchanged: stability, and no reform focus possible while taken). | identity |
| gord_will_kneel | Gord Will Kneel (new) | the_ash_reeves | 35 | Claims on Gord; the mission *Gord Will Kneel* (take the headland while taken: Gord a core). | map |
| the_cairn_held | The Cairn-State Held (new) | the_hall_wardens | 35 | Hoorunoron's cairn kept: the event at Hoorunoron (its people's grudge and the King's dead-lore). | diplomacy |
| veshazel_courted | Veshazel Courted (new) | the_hall_wardens | 35 | Gifts to the demon hall on the Ash Fields: Lord Thazael's answer (always refused under HISTORICAL; off it, a demon company for a price in thralls, with Stillness +5). | diplomacy |

### W. The War of the Hearth-Iron

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_armed_peace | The War of the Hearth-Iron (renamed) | — | 14 | The first day's war shown; the bars' count (section 5.2) opened. | mechanic |
| the_iron_he_paid | The Iron He Paid (new; replaces the blood-price) | the_armed_peace; excl the_bold_levies | 35 | The bars first: each hearth-state taken gives its bar and a claim on the next; the mission *Bring Me the Bars*. | map, mission |
| the_bold_levies | The Bold Border's Men (new) | the_armed_peace; excl the_iron_he_paid | 35 | The men first: *Take the Steading's Men* at half cost; the Urdung's fen pressed (war goal on the Urdung). | map |
| eyes_in_notbuton | Eyes in Notbuton | the_iron_he_paid \| the_bold_levies | 35 | Dondor's moot watched: the league's plans shown; tension events at the moot. | diplomacy |
| sow_doubt_in_the_accord | Gold for Belonton (renamed) | eyes_in_notbuton | 35 | `zin_goldoroth.8`: Belonton's separate peace (leaves the league) or the gold refused (a war goal on Belonton). | diplomacy, map |
| blacktons_burghers | Blackton's Burghers (new) | eyes_in_notbuton | 35 | Blackton's free towns offered the King's peace: a separate peace (Blackton neutral; Lerendor's protectorate harder) or a war goal. | diplomacy, map |
| storm_notbuton | The Host at Ardun (renamed) | sow_doubt_in_the_accord \| blacktons_burghers | 35 | Ardun besieged: *The Siege of Ardun* (attack on Ardun's fort); the terms of the first day's war at their hardest. | mechanic |
| hour_of_the_black_iron | Every Bar at Cocanoor (renamed) | storm_notbuton; available: every bar held, taken | 70 | All of Dondor cored; Dondor's moot breaks (the league ends); Stillness +10. | map |

**Raids after the war** (the lead's ruling of 9e8848c97, built by zin-start): the raid decisions (*Raid the Dondor Marches*, *Raid a Free Hold*) open only once the War of the Hearth-Iron has ended. They are the peace-time harassment of Dondor that keeps the host fed between wars. After the freeing they close while *The Penance Kept* runs, and *Penance or Pride* decides whether they reopen.

### H. The King's Host

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| warking_of_cocanoor | The Warking at the Rim (renamed) | — | 35 | Brakurg's ring heard: the moot's decisions (Hold the Great Moot, Feast the Clans, Blood Contest) through the subject. | unlock |
| law_of_the_moot | The Law of the Moot (merges the four voices) | warking_of_cocanoor | 35 | Event chain (2 events): the War-Clans, the Iron Clans and the Warrens speak; a bloc favoured. | event |
| one_warking_one_law | One King, One Law | law_of_the_moot; excl clans_rule_together | 70 | The ring answers to Cocanoor (Brakurg's autonomy −; challenges at the moot rarer). | identity |
| clans_rule_together | The Clans Rule Together | law_of_the_moot; excl one_warking_one_law | 70 | The ring keeps its law (Brakurg's autonomy +; every favour +10). | identity |
| heirs_of_the_uniting | Heirs of the Uniting | one_warking_one_law \| clans_rule_together | 35 | The next Warking's bloc named (`zin_goldoroth.2`). | event |
| horde_unbound | The Horde Unbound | heirs_of_the_uniting; excl iron_discipline | 35 | The host fights hungry: raids cheaper; Stillness +3. | identity |
| iron_discipline | Iron Discipline | heirs_of_the_uniting; excl horde_unbound | 35 | The host drilled by Warchief Britag: unlocks the MIO *The Forge-Pits of Cocanoor* (the host's arms). | unlock |
| warking_takes_the_field | The King Takes the Field | horde_unbound \| iron_discipline; available: at war, taken | 35 | The King a field marshal, the dark knight who never takes off his armour; fear near his army (enemy morale). | mechanic |

### Y. The Iron Yoke

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| holds_of_the_inner_dark | The Holds of the Inner Dark | — | 35 | Opens sway and the Yoke's decisions (exists). | unlock |
| bordon_question | The Holds' Questions (merges Bordon, Dreson and Dulundur) | holds_of_the_inner_dark | 35 | Sway +15 on Bordon and Dreson, +10 on Dulundur; a yoke check on each. | diplomacy |
| troll_kin | The Troll-Kin of the Forest | holds_of_the_inner_dark | 35 | `zin_goldoroth.7`: the kingless Troll Forest's kin offered the Yoke or a pact of passage. | diplomacy |
| iron_yoke | The Iron Yoke | bordon_question \| troll_kin | 70 | The Yoke offered from sway 40. | map |
| chiefs_keep_their_halls | Chiefs Keep Their Halls | iron_yoke; excl one_fire_under_cocanoor | 70 | The light yoke: tributaries content. | identity |
| one_fire_under_cocanoor | One Fire Under Cocanoor | iron_yoke; excl chiefs_keep_their_halls | 70 | The hard yoke: a tributary of 180 days at sway 70 is annexed; Stillness +5. | map |
| overlord_of_the_holds | Overlord of the Holds (merges the lord of the inner dark) | chiefs_keep_their_halls \| one_fire_under_cocanoor; available: unity ≥ 50 | 70 | *Overlord of the Holds*; the Free Moot's formable blocked while it lasts. | identity |

### S. The Shadow and the South

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| strangers_from_the_south | Strangers from the South | — | 35 | `zin_goldoroth.9`: Volgan's envoys at the Dark Gate on their way to the Hearth-Iron. | event |
| hunt_the_envoys | Hunt the Southern Envoys | strangers_from_the_south; excl toll_the_envoys | 35 | Unlocks *Hunt the Southern Envoys*; Volgan's opinion −25 (`zin_dark_refused_nafeher`). | unlock |
| toll_the_envoys | Toll Them at the Gate (new) | strangers_from_the_south; excl hunt_the_envoys | 35 | Doldes's gate-chain: Volgan's envoys tolled or doubled (income; the envoys reach Ardun late). | diplomacy |
| no_spirit_rules_the_dark | No Spirit Rules the Dark | hunt_the_envoys \| toll_the_envoys | 35 | The Volgan pact's drift stops for Goldoroth and its tributaries; *No Masters*. | mechanic |
| against_the_southern_host | Against the Southern Host | no_spirit_rules_the_dark; available: `zin_volgan_marches`, a sworn hold at war | 35 | A war goal on a hold sworn to Volgan. | map |

### D. The Dark Sea

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_sea_of_darkness | The Sea of Darkness (merges the shipwrights and charts) | — | 35 | Navy base and the dark-sea charts. | mechanic |
| black_sail_corsairs | The Black-Sail Corsairs | the_sea_of_darkness | 35 | *Corsair Raid*; Rask Black-Sail. | unlock |
| tolls_on_the_dark_straits | Tolls on the Dark Straits (merges the word to Sonargur) | the_sea_of_darkness | 35 | *Levy Shore Tolls*; `zin_goldoroth.16` to Lerendor (trade or a toll war). | unlock, diplomacy |
| wardens_of_the_dark_shore | Wardens of the Dark Shore | black_sail_corsairs \| tolls_on_the_dark_straits | 70 | *Close a Dark Strait*. | unlock |

### Z. The Dead on the Dark Shore

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| dead_on_the_dark_shore | The Dead on the Dark Shore | — (available: `zin_zol_rising`) | 35 | `zin_goldoroth.17`; *Hold the Shore*; Stillness +5 (the dead know the way into him). | event |
| burn_the_landings | Burn the Landings (merges fire breaks their shapes) | dead_on_the_dark_shore | 35 | The shore barred (`zin_goldoroth_shore_barred`); coastal forts. | mechanic |
| the_living_together | The Living Together | burn_the_landings; available: at war with Zol | 35 | `zin_goldoroth.18` to Dondor (a truce against the dead; access). | diplomacy |

**The reader of Dondor's flag (the lead, 28 November 2026).** `zin_goldoroth.18`'s accepting option reads Dondor's `zin_regional_dondor_stands_with_living`, set by Dondor's *Stand with the Living* (the approved Dondor plan, block S): Dondor's AI chance to accept the truce is 100 while the flag is set, and the base chance otherwise. The flag has no other reader today; the Goldoroth builder wires this one.

### F. The Freed King (allow_branch: `zin_goldoroth_freed`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_threshold | The Threshold (new) | — | 14 | The oath to the stranger as an ally of Aen's house, not as a subject; the flag of the freed gold valley; the Taken half's war focuses closed. | identity |
| the_iron_given_back | The Iron Given Back (new) | the_threshold | 35 | The King rides to Ardun: every bar returned; Dondor's houses regain their seats; Stillness −15. | diplomacy |
| the_taken_men_go_home | The Taken Men Go Home (new) | the_iron_given_back | 35 | The Bold Border's levies released (manpower lost); the Urdung's land returned; West Goldor's lords asked back (released as a friend, or kept by their choice). | map |
| the_name_spoken | The Name Spoken (new) | the_threshold | 35 | Unlocks *The Name Spoken* (section 5.3); the Aurdung's memory chain. | unlock, identity |
| gord_comes_to_court | Gord Comes to Court (new) | the_name_spoken | 35 | Lord Doalmar of the Aurdung at Cocanoor: Gord's homage (a vassal), its claim ended. | map |
| the_host_to_einar | The Host to the Stranger's War (new) | the_threshold; available: CP 11 | 35 | The Warking, the clans and the plain's iron sent to Einar's host; the King stays at Cocanoor. Military access and an expeditionary force. | diplomacy |
| the_free_banners | The Free Banners of the Dark (new) | the_host_to_einar \| the_living_together | 70 | Goldoroth joins Dondor's Free Banners against the dead and Volgan's side (the faction), or founds it with Dondor's leave. | diplomacy |
| penance_or_pride | Penance or Pride (new) | the_iron_given_back | 35 | The King remembers the empty villages: penance (Stillness −10; stability −5, then +10) or pride (Stillness +5; the Relief Come harder in the Fifth Age). | identity |

### T. The Taken Crown (*Bar the Door* before the stranger comes; the other two only if the threshold failed: `zin_goldoroth_door_barred`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| bar_the_door | Bar the Door (new) | court_of_men; available: `zin_einar_awake`, not HISTORICAL | 35 | Stillness +10; the door's difficulty raised. | mechanic |
| the_strait_beyond | The Strait Beyond (new) | bar_the_door; available: the door barred, CP 11 | 70 | Claims on Aenor's north across the Southern Dark Strait "by an older right than Aen's"; the mission *The Strait Beyond*. | map |
| the_taken_crown_ascendant | The Taken Crown Ascendant (new) | the_strait_beyond \| hour_of_the_black_iron; available: the door barred, Dondor annexed | 105 | Identity: *The Taken Crown Ascendant* (a Shadow realm over the Dark Lands, its own dark composition, never Aenor's crowned skull). | identity |

**Total:** 6 (K) + 8 (W) + 8 (H) + 7 (Y) + 5 (S) + 4 (D) + 3 (Z) + 8 (F) + 3 (T) = **52** focuses, against 116.

**Why this size:**
- **Cut:** the Forge-Pits' buildings (0%), the Warbands' experience and research steps, the Fire-Mountain's omen-only steps, and the Southern Bargain's kneeling route (against K139). The moot's political-power steps and duplicates were merged.
- **Gained:** the first day's war, the Stillness, the Iron He Paid, the Name, the freeing and the Freed King's half (none of which the tree had), the Taken Crown's other path, and nine named neighbours in play (Dondor, Belonton, Blackton, the Urdung, Gord, Hoorunoron, Veshazel, the Troll Forest, Brakurg).

## 14. The Fifth Age tree (`goldoroth_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_king_who_remembers | The King Who Remembers | — | 35 | The Peace of Orsevel signed as a sovereign northern crown in mutual defence (event). | diplomacy |
| the_relief_come | The Relief Come | the_king_who_remembers | 35 | Dondor's answer (event at Dondor): its oath fulfilled (a defensive pact with Goldoroth) or not (Dondor apart). | diplomacy |
| the_unyoking | The Unyoking | the_king_who_remembers; available: 4A 1761 | 35 | Opens the category *The Unyoking* (each tributary freed, lightened or kept; Doldes's gate-chain answered). | unlock, map |
| the_ring_unbound | The Ring Unbound | the_king_who_remembers; available: 4A 1762 | 35 | Brakurg's challenge: a Warking who keeps the peace (Brakurg kept), or the ring breaks (Brakurg released as Gruzgoroth, a rival). | map, event |
| whose_fire | Whose Fire | the_king_who_remembers | 35 | Skurmash's question answered (three open outcomes: Skurmash's standing with Cocanoor and Brakurg). | event |
| the_aurdungs_memory | The Aurdung's Memory | the_king_who_remembers | 35 | One lost law or title of the old court restored per step (the decision chain). | identity |
| aurdael_remembered | Aurdael Remembered | the_aurdungs_memory; available: 4A 1774, Gord a vassal or core | 105 | Unlocks the formable *Aurdael* (Gord a core; Dondor joined by treaty or marriage, never by conquest). | identity, unlock |
| the_thunder_salt | Burnikit's Sulphur | the_king_who_remembers; available: F18 begun | 35 | Burnikit's sulphur bought or refused: the Thunder Salt's secret within reach (a special project) or kept from Goldoroth. | unlock |
| the_long_stillness | The Long Stillness | the_king_who_remembers; available: 4A 1792 | 35 | The shadow reaches for him again: the end stays open (event chain; Stillness at stake). | event |
| the_deathless_conqueror | The Deathless Conqueror | — (conditional: never freed) | 35 | The Taken Crown's Fifth Age: Aenor's north the war goal; the Free Banners the enemy. | map, identity |

That is 10 focuses.

## 15. Decisions and missions (built with the tree)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_goldoroth_take_men` Take the Steading's Men | the_ash_reeves | a burned Dondor or Bold Border state held; taken | 10 PP | 2,000 manpower; Stillness +3; Gord's refugees +1 | 90 d per state | historical, taken |
| `zin_goldoroth_show_mercy` Show Mercy | court_of_men | at war | 25 PP | a taken state spared: Stillness −5; the defender's opinion +10 | 180 d | rarely while taken |
| `zin_goldoroth_name_spoken` The Name Spoken | the_name_spoken | freed | 50 PP | the silence lifted; Gord may come back; the Aurdung's chain starts | once | always, once freed |
| `zin_goldoroth_toll_envoys` Toll the Southern Envoys | toll_the_envoys | Volgan's envoy in the Gate | none | income; the envoy delayed | 90 d | historical |
| existing: the moot's, the Yoke's, the raids', the corsairs', the tolls', closing a strait | as today | | | | | |

**Missions:**

- *Bring Me the Bars*: take Ardun's hearths.
- *Gord Will Kneel*: taken only.
- *The Strait Beyond*: taken only.
- *The Penance Kept*: after the freeing, a year with no raid, which brings Dondor's opinion +25 and Stillness −10.

**Fifth Age categories:** *The Unyoking*, *The Ring Unbound*, *Aurdael*.

## 16. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions and unlocks |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Taken Court (K) | 6 | 100% | Gord | Gord (mission) | 0 | 0 | 1 | 2 + the Stillness |
| R2 the Hearth-Iron (W) | 8 | 100% | Dondor by the bars | all of Dondor | the first day's war; the Urdung, Belonton, Blackton | 0 | 0 | 1 mission |
| R3 the King's Host (H) | 8 | 100% | 0 | 0 | 0 | 0 | 2 | 1 MIO + the moot's |
| R4 the Iron Yoke (Y) | 7 | 100% | 0 | annexed tributaries (hard yoke) | 0 | n tributaries | 2 | the Yoke's |
| R5 the Shadow and the South (S) | 5 | 100% | 0 | 0 | a sworn hold | 0 | 1 | 2 |
| R6 the Dark Sea (D) | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 3 |
| R7 the Dead (Z) | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| R8 the Freed King (F) | 8 | 100% | 0 | 0 | 0 | Gord (homage) | 3 | 1 + 1 mission |
| R9 the Taken Crown (T) | 3 | 100% | Aenor's north | 0 | n | 0 | 1 | 1 mission |
| Fifth Age | 10 | 100% | 0 | Gord (Aurdael) | Gruzgoroth's rivalry | Dondor by treaty | 3 | 3 categories |

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows |
| --- | --- | --- |
| K The Taken Court | 0 to 4 | 0 to 3 |
| T The Taken Crown | 0 to 2 | 4 to 6 (under the court) |
| W The Hearth-Iron | 6 to 11 | 0 to 5 |
| H The King's Host | 13 to 17 | 0 to 4 |
| Y The Iron Yoke | 19 to 23 | 0 to 4 |
| S The Shadow and the South | 25 to 28 | 0 to 3 |
| D The Dark Sea | 30 to 32 | 0 to 3 |
| Z The Dead | 30 to 32 | 5 to 7 |
| F The Freed King | 13 to 20 | 6 to 9 (hidden until the freeing; centred under the host and the Yoke) |

- **Width:** 33 columns.
- **Depth:** 10 rows.
- **The Fifth Age tree:** the King Who Remembers at the top centre; the Unyoking and the Ring Unbound on one side; the Aurdung's Memory and Aurdael on the other; the Long Stillness alone at the foot.

The builder uses `hoi4.focus_rewrite`, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| the Forge-Pits (ten) | cut; one MIO kept under Iron Discipline | buildings only |
| the Warbands' drill, skirmishers, mounts, marches, ogre pacts, doctrine and great warband | cut; the King in the field kept | experience, research and spirits |
| the Fire-Mountain (six) | cut; the Ember-Night and the ring are Brakurg's (its realm file) | omens and spirits |
| the Armed Peace's raids, blood-price, forts and long grudge | replaced by the War of the Hearth-Iron | the first day's war (answer 26) |
| the Southern Bargain, Ogres from the South, Envoys to Nafeher, Spoils of Dondor, A Price in Iron, Ally of the South, Kneel to Nafeher, the Northern Front, Across the Southern Strait, When the South Falls Silent | cut | K139 and K142: Volgan is the King's rival, never his overlord |
| the Holds' separate questions, the tribute, the lord of the inner dark, the men of Blackton | merged into the Yoke's steps and Blackton's Burghers | duplicates |
| One Kingdom of the Dark (four) | replaced by Every Bar at Cocanoor (taken), Aurdael (freed, Fifth Age) and the Taken Crown Ascendant | the freeing splits the ambition in two |
| the Court of Men's choice between men and the two peoples | merged into the Taken Court's Hall-Wardens and Ash-Reeves | spirits only |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed | Condition | Difficulty |
| --- | --- | --- | --- |
| The Iron Given Back | Return every bar to Ardun within a year of the freeing | the bars, the date | hard |
| The Name Spoken | Bring Gord's lords back to court and form Aurdael by consent | the formable without a war on Dondor | very hard |
| Every Bar at Cocanoor | Hold every hearth-bar before the stranger reaches the door | all bars, still taken | very hard |
| The Door Barred | Keep the King taken and cross the Southern Dark Strait | the Taken Crown Ascendant | very hard |
| The Ring Kept | Reach 1800 with Brakurg still sworn and no Warking challenge lost | no Gruzgoroth | hard |
| The Stillness Lifted | Reach 1800 with the Stillness at 0 | the value | hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **May a player as Goldoroth keep the King taken?** **Lead decision (recommended):** only off HISTORICAL, and only if the Stillness is 80 or more and *Bar the Door* is taken; the threshold may then fail and the Taken Crown route opens. Under HISTORICAL the freeing always happens (answer 71).
2. **Does the freeing get a checkpoint?** **Lead decision (recommended):** a regional checkpoint *The King Freed* (`zin_goldoroth_freed`) between CP 09 and CP 10, in 4A 1753, as the realm file proposes.
3. **Is Volgan the King's rival, never his overlord?** **Lead decision (recommended):** yes (K139, K142). The kneeling route and the mechanic's §10 Sworn to Nafeher for Goldoroth go; other holds may still swear to Volgan.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused (answer 287). About 25 new Fourth Age badges and 10 Fifth Age badges. Motifs: a hearth-bar counted on a black table; a door in black stone with a figure on the threshold; dogs lying down in a hall; a headland lord speaking toward a far hall; a three-link gate-chain; a gold valley under ash; a crown laid on a threshold.
- **Decision icons:** about 6. Category icons for *The Stillness*, *The Unyoking* and *Aurdael*.
- **The Stillness:** a value icon and its five range icons.
- **MIO emblem:** *The Forge-Pits of Cocanoor*.
- **Event pictures:** The Empty Village; The Iron He Paid; The Host at Ardun; The Threshold; The Iron Given Back; Gord Comes to Court; The Name Spoken; The Ring Unbound; The Long Stillness.
- **Portraits** (men drawn directly, answer 285): a Hall-Warden and an Ash-Reeve, if the world lane adds them. The King's portrait after the freeing, a face that is his own again, is for the portrait lane and the owner.

## 22. Feasibility and the build notes that matter

- **Engine features** [docs]: `zin_goldoroth_free_the_king` exists; `allow_branch` on the flag; `mark_focus_tree_layout_dirty` when the flag is set; claims and cores by mission; `set_politics` to the Light (in the hook); `create_faction` or `add_to_faction` for the Free Banners; `release` for West Goldor; MIOs.
- **Gate change:** as in Aenor's plan §22. Add `goldoroth` and `goldoroth_fifth` to `data/focus_substance.json`.
- **The court** (the lead's decision): done for the men on 28 November 2026. Goldoroth's court in `characters/dark_lands.json` now seats Aldhur Morrane, Hall-Warden of the Old Lines (`zin_goldoroth_hall_warden`), and Thessin Vael, Ash-Reeve of the Fields (`zin_goldoroth_ash_reeve`), men, proposed, beside Gulak and Urdag. Bredo, Sungor and Britag are not moved there: the Dark Lands mechanic defines them (`mech_dark_content.mjs`, `allowed = { original_tag = GOL }`; the King's Moot reads Sungor and Britag as bloc chiefs), and the court data only mirrors them. Their move to Brakurg is the rework builder's, in the same change that makes the King's Moot read its temper and favour through Brakurg (correction 4): the mechanic's character table, its recruits and the bloc chiefs move together, and the data mirror follows.
- **Coordination:**
  - The Dark Lands mechanic: §10's kneeling route removed for Goldoroth; the Stillness and the bars added; the moot read through Brakurg.
  - The first-day wars module: the bars on capitulation terms.
  - Einar's journey: the door reads the Stillness; the ally's oath.
  - The Volgan plan: *The Goldoroth Question* answered as a rivalry.
  - The Lerendor plan: tolls and the Dark Shore.
- **MCP routes required:** focus inspect, render and rewrite; `hoi4_ai_probability_auditor` with the scenarios of section 12; `hoi4.system_inspect` for the MIO.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/goldoroth_k189.md` and the K79 plan `docs/plans/goldoroth_k79/plan.md` are implemented. This plan replaces their blocks and keeps K79's realm of men.
- **On the lead's approval (answer 286):**
  - Fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/goldoroth.md`.
  - Sections 5.1 to 5.4 join `docs/specs/04_mechanics/dark_lands.md`, with §10's kneeling route removed for Goldoroth.
  - Section 14 becomes `docs/specs/05_focus_trees/major/goldoroth_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275).
  - Section 11's requests go to the peoples' lane and the world lane.
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Gunwyn. Promotion to the specs above follows the build.

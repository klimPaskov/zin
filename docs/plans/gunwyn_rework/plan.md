# Gunwyn: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Lerendor); its lore stays proposed. Written 28 November 2026 by the lore lane, to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and the approved Mirolon to Volgan plans as the next examples. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No text names Afrit before `zin_afrit_revealed` (to the West he is Aurevan until CP 17); no text names Einar before `zin_einar_named` (western text calls him "the Man from the Ice"); no visible focus mentions him before `zin_einar_awake`.

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answer 15 (the realm is Gunwyn, never Gunwaith); answer 24 (no gunpowder at the start); answer 26 (a western war burns on the first day); answer 39 (the first-day sides); answer 70 (Einar finds the truth of the drowned hostage and buries it to make the peace; the truth returns later); answer 247 (the five returning realms are men); K64 (the Sunfields and Kin in the Ice); K68 (the Roots of the West Lands: sown ground, the stones, the torc).

**Base material:** the realm file `docs/world/realms/west_lands.md` (Gunwyn, Werlendor, Murth-Doun, Thenon, Tumm-Gwit, Brenn-Dorth, Grewnith, Tarwe-Ligh, Girdon, Lothoro and the Western Crown arc); the conflict map `docs/world/conflicts.md` §7 (`west_pulled_stone`, `west_torc`, `west_deep_wood`, `west_letter`, `west_ford_remembers`, `west_western_crown`, `west_shore_claims`, `west_bread_price`, and the checkpoint rule); the mechanic `docs/specs/04_mechanics/western_crossing.md` (grudge, the truce, the war-kingship, the Ford Council, unity and resolve, the course, the fleet, the Crossing, Parim, strain, the evacuation, the coalition); the current spec `docs/specs/05_focus_trees/major/gunwaith.md` and its data `docs/design/focus/gunwaith.json`; the court in `tools/content/data/world/characters/west_lands.json`; the Fifth Age proposal (F01, F13, F17); the peoples' spec `docs/specs/04_mechanics/peoples/men.md` (the clans variant).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_gunwaith`, strict substance by route: the Clan Halls 45%, Horses and Timber 30%, the Grey Ford 71%, the Lawspeaker's Rock 0%, A Judgment Remembered 0%, the Clans in Arms 0%, the Ford Council and its routes 36%, the Ships 8%, Beside Former Foes 33%: about 32% by focus count. The tree has 117 focuses on 23 columns (with Kin in the Ice); 2 claims, 3 war goals, no subjects made. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Two corrections to the current tree.**

1. **The first day.** The tree and the mechanic (§2, "The West is at peace") open on a holding truce with an engine truce to 4A 1750. Answer 26 and the Fourth Age Canon Register have the western war burning on the first day: the Truce of the Grey Ford of 4A 1745 has run out, and the moot that should have renewed it broke up over a drowned hostage. The first-day wars module already builds it as a declared war at load (`docs/first_day_wars.md`: Gunwyn and Girdon, with the settler kingdoms and native clans drawn in). The rework keeps that war (the lead's decision on question 1): the renewed War of the Pulled Stone is declared from the first day, ends historically in the Harvest Truce sworn on Lambin's peace-field in 4A 1749, and CP 03 breaks the truce in 4A 1750.
2. **The court.** The spec's Lawspeaker Ilurda, Thane Datid Werlen, Captain Sarudo Bolpor and Admiral Ostra Velk were renamed in the character data. Their ids stay the same. They are now Lawspeaker Branorn, Thane Ruaric ap Garan, Captain Emrow of the Rawdwyn and Admiral Cadid Chavnow, with Branow ach Sarid, Branwyn of Faennon, Caddow of the Neck Road, Garic ap Ruaric and Branyn of the Downs Watch. This plan uses the data's names.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Gunwyn is the crown of the downs clans: 12 states, seat Trowch-Stenn (the Oath-Ring, which settlers call Bulligon), about 0.8 million. King Herlic of the Rookwyn is acclaimed at the Oath-Ring and bound by a Lawspeaker; the clan chiefs hold the real power.

- **The fords are burning.** The stone the clans pulled from Girdon's line in 4A 1702 has not been laid back; the truce of 1745 ran out; Herlic's sister's son Tarec, Gunwyn's hostage in Arligon, was found drowned below the ford on the morning of the moot. Thenon's riders and Pellkith's boats ride with Gunwyn; Saopon and Werlendor stand with Girdon.
- **The court pulls two ways.** The war-thanes (Thane Ruaric ap Garan) want Girdon broken. The Lawspeakers (Branorn) want the stone laid back by law. A king who cannot hold both is replaced by the moot.
- **The torc is broken.** Since 4A 1188 Werlendor has held the other half of Dyfan's king-torc, and it fights on Girdon's side because a beaten Gunwyn might take a Werlendor king.
- **Aenor's old claims are a living insult.** Gunwyn's grudge is 55, and Corogon's silver keeps Girdon's war going in Aenor's name.
- **History.** It holds the fords through 1748. It swears the Harvest Truce in 1749. The feud widens to every ford in 1750 (CP 03). The Man from the Ice stands the trial at the Oath-Ring and is made war-king; his peace ends the feud (CP 04) and he lays the title down. Gunwyn convenes the Ford Council, leads the Western Crossing (CP 13) and takes Parim (CP 18). It claims the throne of men and then sails home in the evacuation, with part of its host stranded beside the Aenorians it conquered.

### The big choices

1. **How the Oath-Ring leans:** to the war-thanes (break any truce, at a cost in stability) or to the Lawspeakers (no war without the Ring's oath, and standing with every native crown) (section 5.1).
2. **What to do with the Grey Ford:** ride the fords, swear the Harvest Truce, make the Ford Holds a lasting peace, or make Girdon bend.
3. **The drowned hostage:** demand the blood-price, hunt the truth, or accept a buried truth for the war-king's peace (section 5.2).
4. **How to grow:** sow the wild edges for a generation, take the neck to the Neridor Gap by guest-law, and mend the torc by marriage, by right or by war (sections 5.3 and 5.4).
5. **The Question of the Sea:** cross for the old claims (historical), keep to the West's own shore, or sail to Aenor's relief.
6. **After the war (Fifth Age):** the Long Way Home, the Moot of the Ford, the Ford Remembers, the Guests Come Out and the Western Crown.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Gunwyn and Girdon are rivals of the West; the clans are men; Aenor once conquered the West; western banners fought at Dardan; the stranger is made war-king by a western confederation and lays the title down; the Western Crossing, Parim, the evacuation and the stranded hosts | established (Fourth Age Canon Register; War of the Last Crowns) |
| A war burns in the West on the first day | established (answer 26) |
| The Sunfields, the walk south, the Rookwyn, sown ground, the stones at the fords, the broken torc of 4A 1188, the stone pulled in 4A 1702 | established (K64, K68) |
| The truth of the drowned hostage is buried to make the peace and returns later | established (answer 70); the truth itself is the novel's |
| Trowch-Stenn, King Herlic, Tarec, the court, the Harvest Truce, the Ford Council, the Oath-Ring as a balance of power, sown ground as a mechanic, the Half-Torc, the Laid-Down Crown, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **The checkpoint rule.** The War of the Pulled Stone is the one declared war of the first day and is already burning at load. After the Harvest Truce and until CP 18, Gunwyn's quarrels with Girdon reach only border wars and forms short of war, never a new declared regional war; a border war is not a declared war, so the diplomacy spec's peace-breaker rule never applies to it. Under HISTORICAL no focus declares a full war before the Crossing's launch.
- **The drowned hostage's truth is never stated.** The chain offers suspects; no option says which is true (answer 70).
- **Names.** Gunwyn everywhere; western text names the stranger "the Man from the Ice" until he is named.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **The grudge** (`zin_west_grudge`, exists) | Resolve; the council's answers; the Crossing. |
| **The truce** (`zin_west_truce`, exists; from 4A 1749 the Harvest Truce) | Raids; the break; the Ford Holds. |
| **Unity, resolve, the fleet, strain** (exist) | The Ford Council, the Question of the Sea, the launch, the occupation. |
| **The Oath-Ring** (new balance of power, section 5.1) | Whether the king may break a truce or declare war; the native crowns' trust; the moot's patience with the king. |
| **Kin-strength** (the men's clans variant of fealty, `zin_pp_men_fealty`) | The clan levies; the moot's choice of a new king when it falls below 30. |

## 5. Gunwyn's own mechanics

### 5.1 The Oath-Ring (balance of power, proposed) [docs; vanilla precedent `common/bop/SWI.txt`]

- **Sides:** the War-Thanes on the left (−1) and the Lawspeakers on the right (+1).
- **Start:** −0.25 (the fords are burning and Tarec is unavenged).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Thanes' Ring | the king may break any truce or end any blood-price without the Ring's oath; raids answered in kind cost nothing; stability −10%; **crisis:** *The Thanes Ride Alone*, in which a thane's raid starts a border war the king did not choose |
| −0.60 to −0.20 | The Riders' Ring | raids and the feud cheaper; the Lawspeakers' decisions dearer |
| −0.20 to +0.20 | The Ring Agreed | every tool at its normal cost; the clan levies at full strength |
| +0.20 to +0.60 | The Lawful Ring | wergild and the Trial at the Stone cheaper; native crowns' opinion +10 |
| ≥ +0.60 | The Lawspeakers' Ring | no war may be declared without the Ring's oath (a 30-day event); legitimacy among every native crown (their opinion +25, the High Kingship's swearing easier); **crisis:** *The Moot Doubts the King*, in which the clan moot meets to judge whether Herlic keeps the crown |

**Pushes:** each raid answered in kind −0.05; each wergild paid +0.05; *Heed the War-Thanes* −0.15; *The King's Peace* +0.15; the war-king's peace +0.20; each Trial at the Stone passed by a foreigner +0.05.

**Display:** the balance of power's own panel (the engine's), no scripted GUI.

### 5.2 The Drowned Hostage (unique event chain, proposed)

Tarec was found drowned below the Grey Ford on the morning of the moot. Who drowned him is never asked honestly.

- **The blood-price demanded:** a wergild claim on Girdon (a standing cost on Girdon's opinion and Gunwyn's war support until paid or forgiven).
- **The truth hunted** (decision *Ask at the Ford*, three times at most): each asking reveals one suspect (a Girdon warden, a war-thane of Gunwyn's own who wanted the truce dead, a Werlendor man who wanted the Rookwyn shamed, or the river itself). Each suspect named moves the Oath-Ring and an opinion; no suspect is confirmed.
- **The buried truth** (CP 04, journey event): the Man from the Ice finds it and buries it to make the peace (answer 70). Gunwyn gets the flag `zin_gunwyn_truth_buried`, and the chain sleeps until the Fifth Age's *The Ford Remembers* (4A 1766).

### 5.3 Sown Ground (Gunwyn's way to grow, proposed)

**Premise:** in the clans' law land belongs to whoever sows it (K68).

- **Decision *Sow the Ground*** (state target): a wild state beside Gunwyn, or a disputed state where a stone of Girdon's line is pulled. It costs 50 PP and a clan hold's manpower (2,000).
- **A generation's sowing:** after 5 years of sowing (a state flag and a mission) the state becomes a claim. After 10 more years it becomes a core and a clan hold (`zin_pp_men_grant_lordship`).
- **Wild ground:** the North Forests' edge outside Tarwe-Ligh's fires, the Erg's empty valleys, the downs' far rim.
- **Disputed ground:** the ford states of a pulled stone. Girdon's *Stone Line* mechanic gives a claim to whoever sows the far bank; laying the stone back by treaty ends the sowing.
- **Answers:** Girdon may plough the sown ground under (a border-war risk) or offer a stone back. The skin-changers of Ulw-Moruk raid sown ground in the North Forests unless Tarwe-Ligh's fires are lit.

### 5.4 The Half-Torc (unique, shared with Werlendor, proposed)

Each crown holds a claim on the other's crown, the claim of the torc, which no court has ever pressed.

- **The ways to mend the torc:**
  - **The Rookwyn Bride:** a marriage of the two houses (realm life). An heir of both bloods opens a union offer when either king dies.
  - **The Torc by Right:** a Lawspeaker's ruling at the White Hill, asked of Tumm-Gwit. If the college rules for Gunwyn, every native crown's opinion of Werlendor falls, and Werlendor's moot may offer the half.
  - **The Torc by War:** a war goal on Werlendor (never under HISTORICAL; only after CP 18).
- **Murth-Doun's mountains:** Werlendor took Murth-Doun's Erg Mountains when the second crown was made. A Gunwyn that holds or wins them can give them back, which makes Murth-Doun its friend and opens its sea-caves.
- **The High Kingship of the Stones** (formable): both halves of the torc held, sworn at the White Hill before Tumm-Gwit's college.

## 6. Route families

### R1. The Oath-Ring (block O)

**Premise:** a king acclaimed at the stone and bound by a Lawspeaker. **Exclusive choices:** the King's Peace or Heed the War-Thanes (historical). **Payoff:** the balance, the clan moot, wergild, the clan levies.

### R2. The Grey Ford (block G)

**Premise:** the War of the Pulled Stone. **Exclusive choices:**
- The Ford Holds or Blood at the Grey Ford (historical).
- Brothers of the Ford or Girdon Must Bend.

**Payoff:** the Harvest Truce, the stone laid back by treaty, the River League, or Girdon a puppet.

### R3. The Stone and the Law (block L)

**Premise:** the Lawspeakers, the Trial at the Stone, the drowned hostage, and the stranger who submitted to the clans' law. **Payoff:** the Trial; the Drowned Hostage chain; the war-king remembered; the warning weighed.

### R4. The Sown Ground and the Neck (block N)

**Premise:** Gunwyn's own way to grow, and the West's one road north. **Payoff:** sown ground; the neck by guest-law (Brenn-Dorth a tributary); Tarwe-Ligh thanked and protected; the Neck Road; Kin in the Ice (K64).

### R5. The Half-Torc (block T)

**Premise:** the second crown is Gunwyn's wound. **Exclusive choices:** the bride, the ruling, or the war. **Payoff:** Murth-Doun's mountains returned; Thenon's olive marriage; the High Kingship of the Stones.

### R6. The Ford Council and the Question of the Sea (block F)

**Premise:** Gunwyn leads the western courts. **Payoff:** the council, the grievances, Corogon's silver answered, and the three routes.

### R7. The Yards (block Y)

**Premise:** a fleet for a sea far wider than the old maps showed. **Payoff:** the yards' MIO, the island charter, the crossing fleet.

### R8. The Western Crossing and the Shore (block X, historical route)

**Premise:** the call, the launch, Parim, the shore. **Payoff:** Parim taken; the throne of men claimed or held as a pledge; sail home or hold what was taken.

### R9. Our Own Shore, the Western Relief, Beside Former Foes (blocks W, K, J)

**Premise:** the other two routes and the stranded host. **Payoff:** first crown of the West at home; the relief; the coalition and the long way home.

### R10. The Fifth Age tree (`gunwyn_fifth`)

The Long Way Home, the Moot of the Ford, the Ford Remembers, the Guests Come Out, and the Western Crown (section 10).

## 7. Every way Gunwyn grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Claims then cores by sowing | wild states on the North Forests' edge and the Erg's empty valleys; the ford states of a pulled stone | *Sow the Ground* |
| A tributary by guest-law | Brenn-Dorth (the Neridor Gap, 4 states) | *The Guest-Meal Eaten* |
| Protection | Tarwe-Ligh (the fire-wardens, 2 states); Grewnith (the lake clans, 5 states) by homage | *Thank the Fire-Wardens*, *Hulls for the Downs* |
| Union by the torc | Werlendor (3 states) by marriage, by the White Hill's ruling, or by war after CP 18 | block T |
| A friend and a fleet's hiding place | Murth-Doun, by the Erg Mountains returned | *The Erg Mountains Owed* |
| A marriage claim | Thenon (8 states) if the Sarudwyn fail a Mother Olive harvest without an heir | *The Olive Marriage* |
| Hegemony over Girdon (free routes) | Girdon a puppet; the river mouths | *Girdon Must Bend*, *The River Mouths* |
| The lesser crowns (divided route) | West Lands neighbours of 4 states or fewer | *First Crown of the West* |
| Across the sea | Parim and the Middle Lands' western shore (the Crossing) | block X |
| Formables | the High Kingship of the Stones; the Western Confederation; the Laid-Down Crown (league); the Claimant of Parim | sections 13 and 14 |

## 8. Conflicts short of war (answer 284)

- **The War of the Pulled Stone** (`west_pulled_stone`): the first day's declared war, then raids at the fords, wergild, hostages, the peace-field, the Harvest Truce, and after CP 03 the feud.
- **The torc** (`west_torc`): pretenders, marriage schemes, a Lawspeaker's ruling at the White Hill, raids on Werlendor's coast.
- **The deep wood** (`west_deep_wood`): the skin-changers' raids on sown ground, captives ransomed through Tarwe-Ligh, the fire-watch.
- **Corogon's silver** (`west_letter`): Girdon's subsidy exposed or outbid; refused pledges.
- **The Neck Road:** two tolls on one road (Brenn-Dorth and Worlond); the guest-meal; the Walkers' Welcome at Horidor; the bread-price paid north (`west_bread_price`).
- **Aenor's tariffs** (*No Tariff Without Answer*, `zin_west.10`).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The Western Crossing (`western_crossing.md`) | grudge, unity, resolve, the fleet, the council, the course, the Crossing, Parim, strain, the evacuation and the coalition as today. §2 changes: the War of the Pulled Stone is the first-day war the first-day wars module builds; the Harvest Truce of 4A 1749 ends it (`zin_first_wars_end_grey_ford`), clears `zin_west_truce_broken` and starts `zin_west_truce` at 40; CP 03 breaks the truce and the mechanic's feud follows, as §2 has it. |
| Einar's journey | the Trial at the Stone (`zin_einar.22`, *Judgment in Gunwyn*); the war-kingship (`zin_einar.30` to `.35`); the buried truth (answer 70) |
| Girdon's Stone Line (realm file) | pulled stones and sown ground; laying a stone back by treaty |
| Werlendor's Half-Torc, Tumm-Gwit's White Hill Oath, Brenn-Dorth's Guest-Meal, Tarwe-Ligh's Bright Edge, Thenon's Mother Olive (realm file) | blocks T and N |
| Coldor and the Cold Lands | the Neck Road (`zin_cold.70`); Kin in the Ice (K64); Coldor's *Kin over the Neck*; Horidor's Walkers' Welcome |
| Aenor's plan | the tariffs; Corogon; the Crossing's foe |
| World activity | the rivalries of §8; CP 03, 04, 13, 18; F01, F13, F17 |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_west_truce_permanent` (global) | `the_ford_holds` (The Ford Holds, §13 block G) | the western-crossing scripted triggers and effects (a permanent truce is never broken by the feud's timer), the path trigger, the Einar journey and Western Crossing specs, and the achievement for a lasting Grey Ford peace |
| `zin_lost_cause_member` | `answer_the_lost_cause` (Answer the Golden Cause; the relief fleet is merged into it, block K) | the Golden Cause's readers: Aenor's court and Afrit's decisions, the faction rules, the western and Cold Lands focus files (each realm's own focus checks it), the Glo triggers, and the war-diplomacy, Mirolon and Dondor events |
| `zin_deep_kin_in_ice` | `kin_in_the_ice` (Kin in the Ice, K64; moved to block N and kept) | a Deep event (its AI choice weighs the flag heavily, so the Deep's answer to Gunwyn's kin is the one the player earned) |
| `zin_gunwaith_law_above_all` | `no_man_above_the_law` (No Man Above the Law) | the idea of the same name, which the focus adds with the flag, and the journey's *Judgment in Gunwyn* ("Try him fairly" weighs ×2) |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** the routes' last focus ends the Fourth Age tree. At the age turn a hidden event loads `gunwyn_fifth` (`load_focus_tree`, `keep_completed = no`). Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **The Long Way Home** (1760 to 1763): Herlic's stranded thanes come home with Middle Lands wives, loot and new ideas, or stay on Merandor's coast as the Kin-Crown's first friends.
- **The Moot of the Ford** (1761): after the Peace of Orsevel, the West's own settlement at the Grey Ford. The stone is laid back for the first time since 4A 1702, and Lothoro's reeve may sit as judge of the stone.
- **The Ford Remembers** (1766 to 1768): the buried truth of Tarec's drowning surfaces (answer 70). The war-thanes demand the river back, and the Grey Ford is the West's flashpoint again, with intrigue, a standoff, wergild demanded and a border war.
- **The Guests Come Out** (1768): at the Repeal of the Writ the magicians hidden in the native north under guest-oath come out of the White Hill. Gunwyn decides with the Lawspeakers whether a magician bound by a guest-oath may serve a king.
- **The Western Crown** (F17, 1778 to 1790): the confederations meet on Lambin's peace-field to ask whether the West should have one crown. Gunwyn is the native candidate, with the High Kingship of the Stones if it holds both halves of the torc. On the historical path, in 4A 1784 the Moot of the White Hill refuses every candidate and swears the Compact of the Laid-Down Crown.
- **Other endings:**
  - Under ending 5, *A Western Crown in Parim*, the western claimant rules the Middle Lands, and the old crowns rise against an outland king.
  - Under the West's refusal of the Settlement, the stranded hosts hold Aenorian shore states (`west_shore_claims`).

## 11. Hooks into the peoples' systems

Gunwyn's people is men, **Courts and Fealty** (`men.md`), in the **clans** variant: fealty is kin-strength, lordships are clan holds, the Great Court is the clan moot (which may elect another chief), and the march lord becomes the blood-feud.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_add_fealty` (kin-strength) | the Ring agreed (+5); a thane's raid the king did not choose (−5); the clan moot convened (+10) |
| `zin_pp_men_grant_lordship` (state; a clan hold) | *Sow the Ground*: a sown state becomes a clan hold when it becomes a core |
| `zin_pp_men_homage_open` | Grewnith, Tarwe-Ligh and Brenn-Dorth's homage |
| `zin_pp_men_march_open` (the clans' blood-feud) | the War of the Pulled Stone is Gunwyn's blood-feud with Girdon: the blood-price (silver or a hostage) or the border war |

**Request to the peoples' lane:** the clans' blood-feud should read the Grey Ford Feud for Gunwyn and Girdon, and the clan moot should read the Oath-Ring's balance, so the systems do not run side by side.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical:**
  - 1748 to 1749: the Oath-Ring, Heed the War-Thanes (1748), the fords ridden, the blood-price demanded, and the Harvest Truce sworn (1749).
  - 1750 to 1751: Blood at the Grey Ford after CP 03, the Trial at the Stone, the war-king's peace (CP 04), and the buried truth accepted.
  - 1751 to 1757: the Ford Council (1751), the yards, Cross for the Old Claims (1753), the launch (CP 13), Parim (CP 18), and the throne of men claimed; then sail home inside the evacuation, Beside Former Foes for the stranded, and the long way home.
- **Never under HISTORICAL:** the King's Peace, the Ford Holds, Girdon Must Bend, the River Mouths, the Torc by War, the two other routes, Hold Parim as a Pledge, Hold What We Took.
- **The Oath-Ring:** kept above −0.6 after the war-king's peace; wergild paid when the moot doubts the king.
- **Sowing:** the AI sows one wild state at a time and never a pulled-stone state while the Harvest Truce or the war-king's peace holds.
- **Fifth Age:** the Moot of the Ford signed; the Ford Remembers answered with wergild (historical); the Laid-Down Crown sworn in 1784.

**Named scenarios:**

| Scenario | Situation | Expected |
| --- | --- | --- |
| S1 | historical start | the first day's war already burning; the Oath-Ring and the fords first |
| S2 | the Harvest Truce (1749) | sworn |
| S3 | CP 03 (1750) | the feud widens; Blood at the Grey Ford |
| S4 | CP 04 | the war-king's peace; the truth buried |
| S5 | the Question of the Sea | Cross for the Old Claims |
| S6 | free play, the Lawspeakers' Ring | the King's Peace, the Ford Holds, the Torc by Right |
| S7 | Fifth Age, the Ford Remembers | |
| S8 | Fifth Age, the Western Crown | |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key. Keys keep their current names, except the tree id (section 20, question 2).

### O. The Oath-Ring

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| clan_halls | The Oath-Ring (renamed) | — | 35 | Opens the balance of power *The Oath-Ring* (−0.25). | mechanic |
| thanes_speak | The Thanes Speak (merges Datid's grievance) | clan_halls | 35 | Event chain (2 events): Thane Ruaric ap Garan's grievance; heard (an advisor and −0.05) or silenced (his advisor role removed, kin-strength −5). | event, identity |
| truce_makers_court | The Lawspeaker's Counsel (renamed; merges the court steps) | clan_halls | 35 | Lawspeaker Branorn's counsel: unlocks *Pay the Wergild* (a blood-price paid to end a raid's feud: −25 PP, the balance +0.05, the truce or the feud eased). | unlock |
| heed_the_war_thanes | Heed the War-Thanes | thanes_speak; excl the_kings_peace | 70 | Historical. Swaps *Fifty Years of War* for *The War-Thanes*; the balance −0.15; truce −10. | identity |
| the_kings_peace | The King's Peace | truce_makers_court; excl heed_the_war_thanes | 70 | Swaps *Fifty Years of War* for *The King's Peace*; the balance +0.15; truce +10; unity +5. | identity |
| call_the_clan_moot | Call the Clan Moot (moved) | heed_the_war_thanes \| the_kings_peace | 35 | Unlocks *Convene the Clan Moot* (the men's clan moot: kin-strength +10, or a new chief elected from the Rookwyn when kin-strength is below 30). | unlock |
| clan_levies_charter | The Clan Levies (merges the Clans in Arms' muster) | call_the_clan_moot | 35 | Unlocks *Raise the Clans* (manpower by kin-strength: 1,000 per 10 points; 180-day cooldown). | unlock |

### G. The Grey Ford

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_grey_ford | The War of the Pulled Stone (renamed) | — | 35 | The feud's war goals shown; Thenon and Pellkith asked to ride (military access and an event each). | diplomacy |
| answer_the_ford_raids | Ride the Fords | the_grey_ford | 35 | The raids' decision *Ride a Ford* (a raid on a Girdon ford state: `zin_pp_raid_state`; the balance −0.05). | unlock |
| the_harvest_truce | The Harvest Truce (new) | the_grey_ford; available: 4A 1749 or Lambin's lord at the peace-field | 35 | Event chain at Lambin's peace-field: the Harvest Truce sworn on sown ground (the first day's war ends in a white peace through `zin_first_wars_end_grey_ford`; `zin_west_truce` starts at 40), or refused (the feud goes on and the balance −0.10). | diplomacy, event |
| the_ford_holds | The Ford Holds | the_harvest_truce; excl blood_at_the_ford; available: truce ≥ 70, unbroken | 70 | `zin_west_truce_permanent`; unity +15; the Stone Line offer (a stone laid back by treaty). | diplomacy |
| blood_at_the_ford | Blood at the Grey Ford | the_harvest_truce \| answer_the_ford_raids; excl the_ford_holds; available: `zin_west_truce_broken` | 35 | Historical. The feud widened to every ford; *The Ford Feud* spirit. | identity |
| peace_at_the_ford | Peace at the Ford | blood_at_the_ford \| the_ford_holds; available: the feud ended | 35 | The stone line's quarrel set for the Moot of the Ford (Fifth Age); the ford blood removed. | diplomacy |
| brothers_of_the_ford | Brothers of the Ford | peace_at_the_ford; excl girdon_must_bend | 35 | A non-aggression pact; `zin_gunwaith_heal_the_ford`; unity +10. | diplomacy |
| the_river_league | The River League | brothers_of_the_ford | 70 | A guarantee of Girdon; Saopon's river opened by treaty (a trade treaty with Saopon); the League of the Fords cannot form against Gunwyn. | diplomacy |
| girdon_must_bend | Girdon Must Bend | peace_at_the_ford; excl brothers_of_the_ford | 35 | Claims on Girdon; unity −10. | map |
| the_river_mouths | The River Mouths | girdon_must_bend; available: after CP 18 or `zin_gathering_dark` ≥ 25, not at war | 35 | A puppet war goal on Girdon. | map |

### L. The Stone and the Law

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| lawspeakers_rock | The Trial at the Stone (renamed; merges the rolls and circuit) | — | 35 | Unlocks the *Trial at the Stone*: a foreign envoy or captain must stand it before Gunwyn treats with him; passing gives an opinion and the balance +0.05, failing closes treaties with his court for a year. | unlock, diplomacy |
| no_man_above_the_law | No Man Above the Law | lawspeakers_rock | 70 | `zin_gunwaith_law_above_all` (the journey's *Judgment in Gunwyn*: "Try him fairly" ×2); *The Law Above All*. | mechanic |
| tarecs_drowning | Tarec Below the Ford (new) | lawspeakers_rock | 35 | Opens *The Drowned Hostage* (section 5.2): the blood-price demanded of Girdon (a wergild claim), and *Ask at the Ford* unlocked. | event, unlock |
| judgment_remembered | A Judgment Remembered | no_man_above_the_law; allow_branch: `zin_einar_awake`; available: the trial past | 35 | The buried truth accepted (`zin_gunwyn_truth_buried`; the war-king's peace cheaper to accept) or refused (the truth hunted on: *Ask at the Ford* once more, and the peace's terms harder). | event |
| war_king_remembered | The War-King Remembered (merges the songs) | judgment_remembered; available: `zin_einar_war_king` | 35 | `zin_west_remembers_war_king` read by the council; the Western Confederation formable's way opens (Fifth Age). | identity, unlock |
| weigh_the_warning | Weigh the Warning from the East | war_king_remembered; available: `zin_einar_named` | 35 | If he was heeded, grudge −10 and the Western Relief's route opens without the regard gate; otherwise the warning is filed (the council's grudge +3). | diplomacy |

### N. The Sown Ground and the Neck

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| horse_fairs | Sown Ground (new; replaces the horse fairs) | — | 35 | Unlocks *Sow the Ground* (section 5.3). | unlock, map |
| the_neck_road | The Neck Road | horse_fairs | 35 | `zin_cold.70` to Coldor (the Neck Road's compact); Caddow of the Neck Road as advisor; the bread-price to Worlond answered (paid or refused). | diplomacy |
| the_guest_meal | The Guest-Meal Eaten (new) | the_neck_road | 35 | Brenn-Dorth's guest-meal eaten at Rawd-Brenn: the neck's forts offered as homage (Brenn-Dorth a tributary), or the toll fight with Worlond taken up for it. | map, diplomacy |
| thank_the_fire_wardens | Thank the Fire-Wardens (new) | horse_fairs | 35 | Gunwyn thanks Tarwe-Ligh for the first time: protection offered (a tributary); the Bright Edge's fires lit along the sown ground (the skin-changers' raids fall). | map, diplomacy |
| hulls_for_the_downs | Hulls for the Downs (new; replaces timber rights) | thank_the_fire_wardens | 35 | Grewnith's first boats bought for the yards (fleet +5); its homage offered. | map, diplomacy |
| kin_in_the_ice | Kin in the Ice (K64; moved) | the_neck_road | 70 | `zin_deep_kin_in_ice`; the ice-kin opinion with Coldor both ways; the Walkers' Welcome at Horidor. | diplomacy |

### T. The Half-Torc

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_broken_torc | The Broken Torc (new) | call_the_clan_moot | 35 | Opens *The Half-Torc* (section 5.4): the claim of the torc shown; Werlendor's answer event. | unlock |
| the_erg_mountains_owed | The Erg Mountains Owed (new) | the_broken_torc | 35 | Murth-Doun's grudge taken up: an alliance (if the mountains are given back when won) and the sea-caves opened to Gunwyn's ships. | diplomacy |
| a_rookwyn_bride | A Rookwyn Bride (new) | the_broken_torc; excl the_torc_by_right, the_torc_by_war | 70 | A match between the Rookwyn and the Werlwyn (realm life): a union offer when either king dies. | diplomacy, identity |
| the_torc_by_right | The Torc by Right (new) | the_broken_torc; excl a_rookwyn_bride, the_torc_by_war | 70 | The White Hill's ruling asked: for Gunwyn (every native crown's opinion of Werlendor −20; Werlendor's moot may offer the half) or against (the balance −0.10). | diplomacy |
| the_torc_by_war | The Torc by War (new) | the_broken_torc; excl a_rookwyn_bride, the_torc_by_right; available: after CP 18 | 70 | A war goal on Werlendor (annex). Never under HISTORICAL. | map |
| the_olive_marriage | The Olive Marriage (new) | the_broken_torc | 35 | Herlic's queen is Thenon's daughter: a marriage claim on Thenon if the Sarudwyn fail a Mother Olive harvest without an heir; Thenon's alliance kept. | diplomacy |
| high_kingship_of_the_stones | The High Kingship of the Stones (new) | a_rookwyn_bride \| the_torc_by_right \| the_torc_by_war; available: both halves of the torc held, the balance ≥ +0.2 | 105 | Unlocks the formable *Swear at the White Hill*: the High Kingship of the Stones (a Lawspeaker-bound king over every native crown). | identity, unlock |

### F. The Ford Council

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| voices_of_the_west | Voices of the West (merges the envoys, the republics and the old crowns) | — | 35 | Envoys to Kradlon, Corogon, Varnondor and Lambin: grudge +5 each; unity +5. | diplomacy |
| price_of_aenoran_gold | Corogon's Silver (renamed) | voices_of_the_west | 35 | Event: Girdon's subsidy exposed at the council (Corogon's opinion −; Girdon's grudge +10) or outbid with the Buldor contracts (`zin_gunwaith.4`). | diplomacy |
| tariff_protest | No Tariff Without Answer (moved) | voices_of_the_west | 35 | `zin_west.10` to Aenor. | diplomacy |
| convene_the_ford_council | Convene the Ford Council | voices_of_the_west; available: `zin_west_council_can_meet` | 35 | `zin_west_convene_council`. | diplomacy |
| grievances_of_the_west | The Grievances of the West (merges *A God on Aenor's Throne*) | convene_the_ford_council | 35 | Grudge +5 all; unity +5; with `zin_aurevan_crowned`, grudge +3 all more. | diplomacy |
| question_of_the_sea | The Question of the Sea | grievances_of_the_west; available: `zin_west_question_open` | 70 | Opens the three routes. | unlock |
| cross_for_the_old_claims | Cross for the Old Claims | question_of_the_sea; excl the other two | 35 | Historical. `zin_west_set_route (crossing)`. | identity |
| west_keeps_its_own_shore | The West Keeps Its Own Shore | question_of_the_sea; excl the other two | 35 | `zin_west_set_route (divided)`. | identity |
| the_western_relief | The Western Relief | question_of_the_sea; excl the other two; available: `zin_gunwaith_relief_possible` | 35 | `zin_west_set_route (relief)`. | identity |

### Y. The Yards

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| western_shipwrights | The Guild Ports' Yards (renamed; merges the shipwrights, the harbours and the great yards) | — | 35 | Unlocks the MIO *The Guild Ports' Yards* (long-voyage cogs and transports); fleet +3. | unlock |
| charts_of_the_pupor_ocean | Charts of the Pupor Ocean | western_shipwrights | 35 | `zin_gunwaith.5`: the island charter with Adel (a trade treaty and a port for the long voyage). | diplomacy |
| ships_for_a_long_voyage | Ships for a Long Voyage | western_shipwrights; available: `zin_west_council` | 70 | Fleet +10; Admiral Cadid Chavnow recruited. | mechanic |
| the_crossing_fleet | The Crossing Fleet (merges transports and escorts) | ships_for_a_long_voyage; available: the crossing or the relief route | 70 | Fleet +15; *The Crossing Fleet* spirit. | mechanic |

### X. The Western Crossing and the Shore

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| call_to_cross | The Call to Cross (merges the oaths and the sea-lords' plan) | cross_for_the_old_claims | 35 | `zin_west_call_pledges`; the thanes' muster (manpower 15,000). | diplomacy |
| launch_the_crossing | Launch the Crossing | call_to_cross; available: `zin_west_crossing_ready` | 35 | `zin_west_launch_crossing`. | map |
| the_isle_first | The Isle First (merges the wide sea crossed) | launch_the_crossing | 35 | Landings on Aenoro: *Isle Landings* spirit. | mechanic |
| seize_the_western_ports | Seize the Western Ports | the_isle_first; available: `zin_west_holds_aenor_states` | 35 | Beachheads. | mechanic |
| accept_the_surrenders | Accept the Surrenders | seize_the_western_ports | 35 | `zin_west_grant_surrenders`. | diplomacy |
| keys_of_parim | The Keys of Parim (merges the march) | seize_the_western_ports; available: `zin_west_controls_parim` | 35 | Parim taken (CP 18). | map |
| claim_the_throne_of_men | Claim the Throne of Men | keys_of_parim; excl parim_as_pledge | 35 | Historical. `zin_west_choose_parim (claim)`. | identity |
| parim_as_pledge | Hold Parim as a Pledge | keys_of_parim; excl claim_the_throne_of_men | 35 | `zin_west_choose_parim (pledge)`. | diplomacy |
| dead_and_the_south | Death from the North, Fire from the South (merges the governors) | claim_the_throne_of_men \| parim_as_pledge \| accept_the_surrenders | 35 | `zin_gunwaith.6`; *The Western Garrison*; strain −5. | event |
| sail_home | Sail Home | dead_and_the_south; excl hold_what_we_took; available: `zin_west_evacuation` | 7 | Historical. The evacuation lift (fleet +10). | mechanic |
| those_left_behind | Those Left Behind | sail_home; available: `zin_west_evacuated` | 35 | The stranded thanes' roll: `zin_west_stranded`; Beside Former Foes opens. | identity |
| hold_what_we_took | Hold What We Took | dead_and_the_south; excl sail_home; available: `zin_west_route_hold` | 35 | Strain −10. | identity |
| the_western_regency | The Western Regency of Parim (merges a crown across the sea) | hold_what_we_took; available: `zin_west_controls_parim` | 70 | The Claimant of Parim: *A Crown Across the Sea*; ending 5's way. | identity |

### W. Our Own Shore

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| our_own_shore | Our Own Shore (merges the accord on the neck) | west_keeps_its_own_shore | 35 | A non-aggression pact with Coldor; the West's own shore spirit. | diplomacy |
| first_crown_of_the_west | First Crown of the West | our_own_shore; available: `zin_gathering_dark` ≥ 25 | 70 | `zin_gunwaith_claim_lesser_crowns`. | map |
| lesser_crowns_bend | The Lesser Crowns Bend | first_crown_of_the_west; available: not at war | 35 | `zin_gunwaith_wargoal_lesser_crown`. | map |
| western_trade_league | The Western Trade League (merges the western peace) | our_own_shore | 70 | A trade league of the council's members (trade treaties; unity +10). | diplomacy |

### K. The Western Relief

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| letters_to_parim | Letters to Parim | the_western_relief | 35 | `zin_west.50` to Aenor (passage asked). | diplomacy |
| answer_the_lost_cause | Answer the Golden Cause (merges the relief fleet) | letters_to_parim | 35 | `zin_lost_cause_member`; strength +5; fleet +10. | diplomacy |
| land_as_friends | Land as Friends | answer_the_lost_cause; available: `zin_war_of_last_crowns` | 35 | `zin_west_launch_relief`. | map |
| wardens_beyond_the_sea | Wardens Beyond the Sea (merges the shields and Dardan) | land_as_friends | 70 | *Wardens Beyond the Sea*; regard +10. | mechanic |

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The focus sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

### J. Beside Former Foes

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| beside_former_foes | Beside Former Foes | — (allow_branch: `zin_einar_returned`; available: `zin_west_stranded` or the relief route) | 35 | `zin_einar_join_coalition`. | diplomacy |
| under_the_old_banner | Under the War-King's Banner (merges against the deathless) | beside_former_foes; available: `zin_west_remembers_war_king` | 35 | *The Old Banner*; regard +5. | mechanic |
| the_long_way_home | The Long Way Home (merges hailed by the living) | under_the_old_banner; available: `zin_afrit_dead` or `zin_einar_crowned` | 35 | The stranded thanes' choice begins (Fifth Age, `zin_west.70`). | event |
| equals_across_the_sea | Equals Across the Sea | the_long_way_home; available: `zin_einar_crowned` | 35 | `zin_gunwaith.7` to Aenor (a treaty of equals). | diplomacy |

**Total:** 7 (O) + 10 (G) + 6 (L) + 6 (N) + 7 (T) + 9 (F) + 4 (Y) + 13 (X) + 4 (W) + 4 (K) + 4 (J) = **74** focuses against 117.

**Why this size:**
- **Cut:** Horses and Timber's buildings, the Clans in Arms' experience and research steps, and the Ships' eight building and experience steps (most of the 0% and 8% routes). The court's political power steps and the routes' duplicates were merged.
- **Gained:** the Oath-Ring, the Drowned Hostage, Sown Ground and the Half-Torc (Gunwyn's own mechanics); the first-day feud and the Harvest Truce; and eight neighbours in play (Werlendor, Murth-Doun, Thenon, Tumm-Gwit, Brenn-Dorth, Tarwe-Ligh, Grewnith, Lambin).

## 14. The Fifth Age tree (`gunwyn_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_thanes_come_home | The Thanes Come Home | — | 35 | The stranded thanes' choice: home with Middle Lands wives and new ideas (a research and manpower boon, kin-strength +10) or stay on Merandor's coast (a friendship with the Kin-Crown). | event, diplomacy |
| the_moot_of_the_ford | The Moot of the Ford | the_thanes_come_home | 35 | At the Grey Ford in 4A 1761 the stone is laid back by treaty with Girdon (the Stone Line mended; the north bank free of tolls). Lothoro's reeve is offered the judge's chair. | diplomacy, map |
| the_ford_remembers | The Ford Remembers | the_moot_of_the_ford; available: 4A 1766 | 35 | The buried truth surfaces: wergild paid at the stone (historical), the river demanded back (a border war), or the truth buried again (the balance +0.20). | event, map |
| the_guests_come_out | The Guests Come Out | the_moot_of_the_ford; available: the Repeal of the Writ (4A 1768) | 35 | The White Hill's magicians: a guest-oath magician may serve the king (a special advisor and the Twelve's temples' anger) or may not (the Lawspeakers' Ring +0.10). | identity |
| the_sown_generation | The Sown Generation | the_moot_of_the_ford | 35 | Every state sown since 1748 becomes a core and a clan hold at once. | map |
| the_western_crown | The Western Crown | the_moot_of_the_ford; available: 4A 1778 | 35 | Opens the category *The Western Crown* (Gunwyn's candidacy; votes bought; marriage schemes; border wars with the other candidates). | unlock |
| the_laid_down_crown | The Compact of the Laid-Down Crown | the_western_crown; available: 4A 1784 | 70 | Historical. The moot refuses every candidate and swears the Compact: the Laid-Down Crown (a league whose war-king is chosen per war, the crown kept at the White Hill). | identity, diplomacy |
| the_high_king_crowned | The High King Crowned | the_western_crown; excl the_laid_down_crown; available: the High Kingship formed | 70 | Gunwyn's candidate wins: the native crowns join as subjects of the High Kingship. | map, identity |
| the_western_confederation | The Western Confederation | the_western_crown \| war_king_remembered; excl the_laid_down_crown | 105 | Unlocks the formable *The Western Confederation* (the war-confederation of 4A 1750 made permanent). | identity, unlock |
| the_western_throne | The Western Throne | — (conditional: ending 5) | 35 | The western claimant rules the Middle Lands; the old crowns' rising against an outland king (F02's rising). | identity |

10 focuses.

## 15. Decisions and missions (built with the tree)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_gunwyn_pay_wergild` Pay the Wergild | truce_makers_court | a feud or a raid answered | 25 PP | the balance +0.05; truce +5 or the feud eased; the injured court's opinion +15 | 90 d | when the moot doubts the king |
| `zin_gunwyn_ride_ford` Ride a Ford | answer_the_ford_raids | at feud with Girdon | 10 PP, 1,000 manpower | a raid on a Girdon ford state; the balance −0.05 | 60 d | historical in 1748 to 1750 |
| `zin_gunwyn_clan_moot` Convene the Clan Moot | call_the_clan_moot | — | 50 PP | kin-strength +10, or a new chief elected when below 30 | 365 d | when kin-strength < 40 |
| `zin_gunwyn_raise_clans` Raise the Clans | clan_levies_charter | — | 25 PP | manpower by kin-strength | 180 d | at war |
| `zin_gunwyn_sow_ground` Sow the Ground | horse_fairs | a wild or pulled-stone state beside Gunwyn | 50 PP, 2,000 manpower | the sowing begins (section 5.3) | — per state; at most 3 at once | one wild state at a time |
| `zin_gunwyn_ask_at_ford` Ask at the Ford | tarecs_drowning | — | 25 PP | one suspect named (an opinion and the balance move); at most three | 180 d | once, under FREE |
| `zin_gunwyn_trial` The Trial at the Stone | lawspeakers_rock | an envoy or captain of a court without a clan | none | the trial event | 90 d per court | always |

**Missions:** *A Generation's Sowing* (5 years without the state lost or ploughed under: the claim); *The Harvest Truce Kept* (one year: unity +10 and the balance +0.10); *The Wergild Paid* (the blood-price for Tarec settled: Girdon's opinion +25).

**Fifth Age categories:** *The Moot of the Ford* (the stone, the judge, the north bank); *The Western Crown* (candidacy, votes, marriages, the White Hill).

## 16. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions and unlocks |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Oath-Ring (O) | 7 | 100% | 0 | 0 | 0 | 0 | 2 (the peace or the thanes) | 3 + the balance |
| R2 the Grey Ford (G) | 10 | 100% | Girdon (free) | 0 | the feud; the river mouths (free) | Girdon (free) | 1 | 1 + 2 missions |
| R3 the Stone and the Law (L) | 6 | 100% | 0 | 0 | 0 | 0 | 1 | 2 |
| R4 the Sown Ground and the Neck (N) | 6 | 100% | by sowing | by sowing | 0 | Brenn-Dorth, Tarwe-Ligh, Grewnith | 0 | 1 + 1 mission |
| R5 the Half-Torc (T) | 7 | 100% | the torc; Thenon by marriage | 0 | Werlendor (after CP 18) | Werlendor by union | 2 (the bride; the High Kingship) | 1 formable |
| R6 the Ford Council (F) | 9 | 100% | 0 | 0 | 0 | 0 | 3 (the routes) | 0 + the mechanic's |
| R7 the Yards (Y) | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 MIO |
| R8 the Crossing and the Shore (X) | 13 | 100% | Parim | 0 | the Crossing | 0 | 3 (claim, pledge, regency) | 0 + the mechanic's |
| R9 Own Shore, Relief, Former Foes (W, K, J) | 12 | 100% | the lesser crowns | 0 | n (a lesser crown) | n (puppets) | 1 | 0 |
| Fifth Age | 10 | 100% | 0 | the sown states | the Ford Remembers (border war) | the native crowns (High Kingship) | 4 | 2 categories |

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows |
| --- | --- | --- |
| O The Oath-Ring | 0 to 4 | 0 to 4 |
| T The Half-Torc | 0 to 6 | 5 to 8 (under the clan moot) |
| G The Grey Ford | 6 to 10 | 0 to 6 |
| L The Stone and the Law | 12 to 15 | 0 to 4 |
| N The Sown Ground and the Neck | 17 to 21 | 0 to 3 |
| F The Ford Council | 23 to 28 | 0 to 4 |
| Y The Yards | 30 to 33 | 0 to 3 |
| X The Crossing and the Shore | 20 to 26 | 6 to 13 |
| W Our Own Shore | 27 to 29 | 6 to 8 |
| K The Western Relief | 31 to 33 | 6 to 9 |
| J Beside Former Foes | 12 to 14 | 8 to 11 (hidden until `zin_einar_returned`) |

- **Width:** 34 columns.
- **Depth:** 14 rows.
- **The Fifth Age tree:** the Thanes Come Home at the top centre; the Moot of the Ford under it; the Western Crown and its three ends on one side; the Ford Remembers and the Guests on the other.

The builder uses `hoi4.focus_rewrite`, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| Horses and Timber (horse fairs, studs, market towns, sawmills, forges, the war chest) | cut; the Neck Road and the tariff protest kept; the horse fairs' key reused for Sown Ground | buildings only |
| the Clans in Arms (nine focuses) | cut; the muster merged into the Call to Cross, the levies into *Raise the Clans* | experience, research and spirits only |
| the Ships (twelve) | merged into four | buildings and experience |
| the court's political power steps (one law, Taryn's banner, the clans as one) | cut | political power only |
| the Lawspeaker's Rock's rolls and circuit | merged into the Trial at the Stone | stability only |
| the Grey Ford's commission, garrisons, shared tolls, bridge and ride | merged into the War of the Pulled Stone, Ride the Fords and the Harvest Truce | the first day's war replaces the holding truce |
| the routes' duplicates (the wide sea, the march, the governors, the shields, Dardan) | merged into the kept steps | duplicates |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed | Condition | Difficulty |
| --- | --- | --- | --- |
| The Stone Laid Back | Lay the stone back at the Grey Ford without a war after 1751 | the Moot of the Ford by treaty | hard |
| Both Halves of the Torc | Form the High Kingship of the Stones | the formable | very hard |
| Whoever Sows It | Make five sown states cores | five sown cores | hard |
| The Truth Stays Buried | Reach 1800 without the Ford Remembers relighting the Grey Ford | no border war after 1766 | hard |
| The Laid-Down Crown | Swear the Compact with Gunwyn's king the moot's first war-king | the Compact; first war-king | very hard |
| Keys of Parim, Home by Winter | Take Parim and bring the whole host home inside the evacuation | no stranded thanes | very hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took the recommendations of questions 2 and 3 as lead decisions and changed question 1; all three go to the owner for his review and stay proposed until he answers.

1. **The first day: a burning war, or a holding truce?** Answer 26 has a western war on the first day; CP 01 says no war exists; the mechanic opens on a truce. **Lead decision (changed from the recommendation):** the War of the Pulled Stone is a declared war from the first day, as answer 26 and the first-day wars module have it (tonight's playtest tests exactly that), not a border war. It ends historically in the Harvest Truce at Lambin in 4A 1749, and CP 03 breaks the truce in 4A 1750, which fits the Grey Ford checkpoint. The mechanic's §2 start state changes to match: no engine truce, the first-day war at load, the Harvest Truce as its end.
2. **The tree's id: `gunwaith` or `gunwyn`?** The realm is Gunwyn (answer 15). **Lead decision (recommended):** the rebuild uses `gunwyn` for the tree, its files and its new keys (`zin_gunwyn_*`). Old saves do not matter for a rebuilt tree, but every reference (the compiler, the tests, the art cells, the localisation keys) is migrated in the same change. Character ids (`zin_gunwaith_*`) stay as they are. The mechanic and spec texts read Gunwyn.
3. **On the historical course, does Gunwyn ask at the ford before the war-king's peace?** **Lead decision (recommended):** no. It demands the blood-price and leaves the truth to the war-king, who buries it.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused (answer 287). About 25 new Fourth Age badges and 10 Fifth Age badges. Motifs: a stone pulled from a river line; a broken gold torc; a sown furrow on the downs; a drowned youth's cloak on a ford stone; the White Hill; fire-watch on a wood's edge; a guest-meal; a crown kept on a stone.
- **Decision icons:** about 8; category icons for *The Drowned Hostage*, *The Moot of the Ford* and *The Western Crown*.
- **Balance of power:** the War-Thanes and the Lawspeakers side icons and the five range icons.
- **MIO emblem:** *The Guild Ports' Yards*.
- **Event pictures:** The Thanes Speak; Tarec Below the Ford; The Harvest Truce; The Trial at the Stone; The Broken Torc; A Rookwyn Bride; The Guest-Meal; The Moot of the Ford; The Ford Remembers; The Laid-Down Crown.
- **Portraits** (men drawn directly, answer 285): none new; the court exists.

## 22. Feasibility and the build notes that matter

- [docs]: `set_power_balance`, `start_border_war` at setup and `cancel_border_war`, `add_state_claim` and `add_core_on_state` after a timed mission, `puppet` by event (tributaries), `create_wargoal`, `set_cosmetic_tag`, `load_focus_tree`, MIOs.
- **Gate change:** as in Aenor's plan §22; add `gunwyn` and `gunwyn_fifth` to `data/focus_substance.json` (in place of `gunwaith`).
- **Coordination:**
  - The Western Crossing mechanic: §2's start state; the Harvest Truce; the feud from the first day.
  - Einar's journey: the trial and the buried truth.
  - Girdon's, Werlendor's, Tumm-Gwit's, Brenn-Dorth's and Tarwe-Ligh's realm hooks.
  - The Cold Lands: the Neck Road, Kin in the Ice and Horidor.
- **MCP routes required:** focus inspect, render and rewrite; `hoi4_ai_probability_auditor` with the scenarios of section 12; `hoi4.system_inspect` for the balance of power and the MIO.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/gunwaith_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - Fold sections 1 to 13 and 15 to 19 into a rewrite of the major-tree spec, renamed `docs/specs/05_focus_trees/major/gunwyn.md` if question 2 holds.
  - Sections 5.1 to 5.4 join `docs/specs/04_mechanics/western_crossing.md` as a Gunwyn section, with §2's start state changed by question 1.
  - Section 14 becomes `docs/specs/05_focus_trees/major/gunwyn_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275).
  - Section 11's request goes to the peoples' lane.
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Lerendor. Promotion to the specs above follows the build.

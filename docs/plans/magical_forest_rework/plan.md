# The Magical Forest (Lyralora): the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Noris), with the growth check of the same day folded into section 7; its lore stays proposed. Written 28 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and the Mirolon, Coldor and Noris plans as the next examples. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. The tree id stays `magical_forest`; under roster v2 the realm is Lyralora (tag MAG), the council of the Magical Forest at Lyrion. No text names Afrit or the Hidden Council or calls the hermitage dark before `zin_afrit_revealed`, and none names Einar before `zin_einar_named` (players read "the Man from the Ice"). The tree never says where Varner lives or what his death means for the land.

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answer 62 (the Listeners' look); answer 270 (the Magic Mountains and Dragon Mountain with real height); K68 (the First Listening, the felling of 3A 802), K128, K153 and K157 (the council's houses, each its own), K133, K134, K149 and K164 (the stranger's road to Varner, the Wall Gates closed, the secret passage); the Elven Refusal and its four ways to lift (established, with the diplomacy spec's rules).

**Base material:** the realm file `docs/world/realms/magical_lands.md` §0 and §1 (Lyralora, Kaeraleth, Ruthiana, Naelmora and the council houses) with the north (Herrodon, Andos Enda, Vardorn, Mishaleth), the rift coast, the south (Nolorim, the Worshipdom, Zilmora), Kingson and Elzon's garrison realms; the conflict map `docs/world/conflicts.md` §9; the mechanic `docs/specs/04_mechanics/elves_wall_and_dragons.md` (the Kinship, the Elder Moot, the Kindred, the Refusal and the Wanderers, the Wall, the rivals, the passes, the dragons, Varner, the Worshipdom, the invasion); the current spec `docs/specs/05_focus_trees/major/magical_forest.md`; the layout pass `docs/plans/focus_layout/magical_forest_k189.md`; the elves' people system `docs/specs/04_mechanics/peoples/elves.md`; the Fifth Age proposal (F01, F04, F06, F07, F11, F13, F16, F19).

**MCP baseline (read-only, taken this session):** `hoi4.focus_inspect` on `common/national_focus/zin_magical_forest.txt` (revision `82c3da8a…`): 121 focuses, 32 columns by 15 rows, layout verdict pass, score 100, 62 advisory diagnostics (missing search filters). `node tools/content/checks/focus_substance.mjs --tree zin_magical_forest`, strict substance by route: the Council of Houses 38% (37 with the Question and its routes), the Old Groves 0%, the Wall Accord 64%, the Elder Kinship 38%, the Roosts 40%, the Pilgrim Roads 44%, the Wardens 0%, Varner's Trail 50%, the Rift Sea 23%: about 33% by focus count (the lead's ranking gave 54%). It has no claims, no cores, two war goals (across the Rift, against the temple) and no subjects made.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Lyralora is the council of the Magical Forest: 19 states, about 120,000 elves, seat Lyrion, the council city of fallen-timber halls round the oldest Singing Grove. First Speaker Yaraveth of the house of Lyragala is old, and the council is divided.

- **It may not make war.** The Old Refusal binds every elven realm: no war goal, no human faction, no volunteers; it may defend itself and ally with elves, and set the Refusal aside only in its four ways.
- **The council is many houses, not one people.** Kaeraleth, the believing house, petitions the council to receive Aurevan's envoys; Ruthiana and Naelmora want seats by right, not by grace; Vardorn wants an apology for the felling of 3A 802.
- **The houses speak by the bough.** A house speaks only while it holds a bough the grove let fall; the old houses want the Refusal whole, the open houses want the Kindred's road outward.
- **The woods are ringed.** Elzon's thirteen garrison realms of orcs and goblins still camp round its edges: Glitritik's sappers dig under its wards, Skurmdurg holds the felled northern wood, Zarghoroth wants Naelmora's silver.
- **The Wall's customs.** The Golden Court's customs men at the Wall, Torenor's Pass Law and Kingson's Gate; Aurevan later offers lighter tolls if houses of the Deliverer may stand on the elven roads.
- **The neighbours in its midst.** The Worshipdom's pilgrims walk every elven road; Varner lives in the Gaelyariel heights and the council does not say so; the dragons of Dragon Mountain answer to the Keeper.
- **History.** The Refusal stands; in 4A 1755 the eastern coalition crosses the Rift; the elves defend their own, raise the Kindred, take one Dragon Pact, and entrust a free dragon to the stranger; after the reveal they close every pilgrim road; Varner dies in the last war.

### The big choices

1. **How the council speaks:** by the old houses or the open houses, as a living balance of power (section 5.1).
2. **What to do with Kaeraleth:** table its petition, grant it, or cast the house out.
3. **Whether the council grows:** seat Ruthiana and Naelmora by right, make Vardorn's apology, and join houses by the kin-memory.
4. **How to answer the ring of Elzon's garrisons:** flood Glitritik's tunnels, help Vardorn against Skurmdurg, and green the north.
5. **The Question of the Refusal:** keep it (historical), set it aside and march, or hide the woods from men.
6. **After the war (Fifth Age):** the Speaker's Passing, the Refusal Revisited (whole, the Open Road, or set down), the Whole Council, and the Greening of the North.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The elves of the Magical Lands were never conquered, even by Elzon; ancient elven magic saved many realms | established |
| After Edran's folly the elven kingdoms sent no armies to help men (the Refusal); individuals may still help | established |
| The Magical Forest is friendly, democratic and very old | established |
| Dragons come from Dragon Mountain, are not a country, and obey elven powers (and Afrit through corruption) | established |
| Varner is a Lesser Spirit of the Magical Lands who helped the elves against Elzon and dies in the last war; the stranger comes to speak with him and returns on a dragon with him and Golbran | established (K133, CP 19, CP 20) |
| The eastern coalition threatens the Magical Lands (CP 14) | established |
| The First Listening; the felling of 3A 802 | K68 |
| Lyralora, Lyrion, Yaraveth of Lyragala; the council houses (Kaeraleth, Ruthiana, Naelmora and the rest), each its own | proposed (realm file; K153, K157 for distinct houses) |
| The Kinship, the Elder Moot, the Kindred, the Wanderers, the Wall grievance and Moot, the roost bond, Seek the Wizard | proposed (elves spec) |
| The Speaking Bough, the Sung Ground, the Hardest Page, the Speaker's Passing, the Refusal Revisited, the Whole Council and the Open Road | proposed (realm file) |
| Every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **The Refusal binds the tree's war.** No focus makes a war goal against men while the Refusal stands. Border wars against Elzon's garrison realms over the elves' own wards and woods are defence (section 7), and need the realm's own states or sung woods at stake. The march route keeps the mechanic's gate (`zin_elves_march_allowed`, never before 1 Thaw 1751).
- **Elves do not conquer land: they sing it** (the elves' people system). The tree's growth is singing, joining houses, seating houses, planting, and the defence of kin.
- **The secret.** As above.
- **Names.** Texts say Lyralora for the realm and "the council" for its government; the tree id and focus ids stay `magical_forest`. "Gifts to Lccimio and The End" is renamed for the roster v2 names of those two realms (Lucimio and Endelend) where the build resolves them.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **The Speaking Bough** (new balance of power, section 5.1) | Which council tools are cheap; the Speaker's succession; the Refusal Whole or the Open Road at its ends; the Fifth Age's Revisited vote. |
| **The Kinship** (`zin_elves_kinship`, exists, start 35) | The Elder Moot at 40, the Kindred in peace at 60, the joining of houses (with the people system's memory). |
| **The rivalry** (`zin_elves_rivalry`) | Herrodon against Andos Enda; the Feud of the Groves; the Kindred's joining. |
| **The Wall grievance** (`zin_elves_wall_grievance`) | The Wall Moot, the Wall roads closed, the Accord renewed or lapsed. |
| **The roost bond** (`zin_elves_roost_bond`, start 50) | The Dragon Pact's price and the risk of corruption (below 30 the roosts are restless). |
| **Song** (the elves' people system, per state) | Sung foreign woods may be asked home; a wound to a sung wood may raise it. |
| **Footholds** (Afrit spec; capped at 2 in elven realms) | Kaeraleth's kept fire lets them pass the cap there. |

## 5. Lyralora's own mechanics

### 5.1 The Speaking Bough (balance of power, proposed) [docs; vanilla precedent `common/bop/SWI.txt`]

**Premise:** a house speaks only while it holds a bough the grove let fall; the old houses want the Refusal whole, the open houses the Kindred's road outward (realm file).

- **Sides:** the Old Houses on the left (−1: the Refusal whole, the woods first) and the Open Houses on the right (+1: the Kindred outward, healers and wardens for the world). The centre range is **the Grove Listens**.
- **Start:** −0.15 (the old houses lead while Yaraveth lives).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Refusal Whole | the Hidden Woods route at half cost; Wanderers cost double; **crisis:** *The Boughs Withheld*: the open houses withhold their boughs, and no council decision may pass for 90 days |
| −0.60 to −0.20 | The Old Houses Speak | the Wall roads cheaper to close; Kaeraleth's petition cannot pass |
| −0.20 to +0.20 | The Grove Listens | every council tool at its normal price; the Elder Moot +5 kinship |
| +0.20 to +0.60 | The Open Houses Speak | Wanderers at half cost; the Wall Moot's terms better |
| ≥ +0.60 | The Open Road | Wanderers' limits raised by one; **crisis:** *The Old Houses Walk*: two old houses leave the hall for a season (stability −10%, kinship −10), and the Hidden Woods route closes for a year |

**Pushes:** each Wanderer, Wall Moot or seat granted +0.05; each road closed, petition tabled or roost sealed −0.05; focuses by 0.10 to 0.20 as tabled.

**The Speaker's Passing.** When the First Speaker lays down the bough (the Fifth Age's *Speaker's Passing*, or Yaraveth's death in realm life), the Long Election reads the range: the old houses' candidate, the open houses', or the grove's choice in the centre.

### 5.2 The Sung Ground (proposed)

**Premise:** the eldest houses sang the Sung Ground into the forest's heart; on it the raised dead lie down and curses unravel, and it does nothing to the living (realm file; chapter §5.2).

- Lyralora's heart states carry the state modifier *The Sung Ground*: raised-dead divisions (the dead's units) lose organisation fast and cannot reinforce there, and hostile magic dynamic modifiers on the state end within 90 days.
- **Sing the Hollows** (decision, section 15.2): the council may sing the Sung Ground into one state of a Kindred member (a hollow, a lake water, a pass) for a price in song and political power; at most one a year, and never into a state of men.
- It matters most when Zol's dead walk the Lost Lands' coast (F19) and when the eastern host brings the Deliverer's bound dragons.

**Engine evidence:** state modifiers and their removal by an effect on a monthly pulse for magic dynamic modifiers [docs]; the dead's units are identified by their sub-unit or template tag (the warfare spec) [unverified: the exact unit test].

### 5.3 The council's houses (one realm, many houses)

The council is many houses. The tree treats three of them as real play:
- **Kaeraleth** (Lyralora's subject, the believing house): its petition, its kept fire and the casting-out vote (section 13 A).
- **Ruthiana** (subject, the way-singers) and **Naelmora** (free, the silverwrights): seats by right (the Whole Council) and the people system's *Join Houses*.
- **Vardorn** (free, the felled north): the Hardest Page (an apology mission) and the Greening of the North.

## 6. Route families

### R1. The Council of the Bough (block A)

**Premise:** the houses, the bough and the Speaker. **Exclusive choices:** the old houses or the open houses; Kaeraleth's petition tabled, granted or cast out. **Payoff:** the balance of power; seats by right; Vardorn's bough back; the Moot of the First Listening (identity).

### R2. The Sung Ground and the Groves (block G)

**Premise:** an ancient forest's wealth is its song. **Payoff:** the Sung Ground; the hollows sung for the kin; the people system's singing; the Mushroom Forest's rings and the glow-caps that Glitritik buys.

### R3. The Wall (block W)

**Premise:** the Wall's daily quarrel. **Payoff:** the Wall Moot; the roads closed as a lever; the Accord renewed or lapsed; the New King's Customs refused (historical) or taken.

### R4. The Kinship (block K)

**Premise:** first among the elven realms. **Payoff:** Herrodon and Andos Enda bound; Nolorim's passes watched; the Elder Moot; the Kindred of the Woods (faction).

### R5. The Roosts (block D)

**Premise:** the bond with Dragon Mountain. **Payoff:** the roost bond kept; corruption guarded against; the old pact; one Dragon Pact by focus.

### R6. The Pilgrim Roads (block P)

**Premise:** the hermitage in the elves' midst. **Exclusive choices:** hostels or tolls. **Payoff:** footholds kept low; after the reveal every road closed, or the temple driven out.

### R7. Varner's Trail (block V)

**Premise:** the wizard the council knows and does not name. **Payoff:** Seek the Wizard; the road to Lumorniel through Ruthiana's guides; the stranger's companions sooner; the wizard's fall met.

### R8. The Ring of the Garrisons (block N, new)

**Premise:** Elzon's camps round the woods. **Payoff:** Glitritik's tunnels flooded; Skurmdurg pressed out of the felled wood; Naelmora's silver kept from Zarghoroth.

### R9. The Wardens and the Rift (block R)

**Premise:** the elves always defend their own lands. **Payoff:** the rift coast held; the invaders thrown into the sea; the pursuit across the Rift (or not).

### R10. The Question of the Refusal (block Q)

**Premise:** the council's answer to a darkening world. **Exclusive choices:** the Refusal Stands (historical), the Kindred Marches, the Hidden Woods. **Payoff:** a free dragon for the stranger and a new Accord; the Refusal set aside for this war; or woods that forget men.

### R11. The Fifth Age tree (`magical_forest_fifth`)

The land without Varner, the Speaker's Passing, the Refusal Revisited, the Whole Council, the Greening of the North (section 10).

## 7. Every way Lyralora grows

The elves never take land from men, but every way below moves a border, a state's owner or a realm's standing. None is a meter that only grows.

| Way | Where | What changes on the map | Focus or decision |
| --- | --- | --- | --- |
| Union by the kin-memory | Naelmora (5 states, free) | Naelmora's states join Lyralora by *Join Houses* (`zin_pp_absorb`), its Forge-Warden sitting as an advisor | *The Seats by Right* lowers the memory needed from 70 to 50 |
| A subject joined | Ruthiana (5 states, subject) | integrated by *Join Houses* once seated by right (subject to realm) | *The Seats by Right* |
| Subjects of kinship | small elven realms of the Magical Lands with memory 80 or more and Lyralora's guarantee (Mishaleth, Lucimio, Endelend and the like) | each becomes a protected realm of the Kindred under Lyralora (a subject under the kinship autonomy, its own law kept), by the decision *Take Under the Bough* (section 15.3) | *First Among the Kin* |
| A subject cast out or held | Kaeraleth (7 states, subject) | released free (cast out), or held under the council | *The Believing House* |
| Woods asked home | foreign forest states beside Lyralora with song 60 or more, of realms that are not men (or of men who cede by choice for friendship or silver) | the state is ceded (`zin_pp_cede_offer`); a realm of men may refuse and the elves keep a claim without a cause | *The Wood Remembers* (opened by *The Old Groves*), *Sing the Grove* |
| The forts the council left | the eastern forts of the Gates road, left in 4A 1263 after the Vale's stoning, where Rikskrit's goblins moved in | claims on those forts' states; a border war in defence of the wards when Rikskrit's warrens reach an elven state; the forts taken back | *The Ring of the Camps*, *Flood the Tunnels* |
| Border war in defence of the wards | Glitritik's tunnelled valley state | the state taken on a win; the warren depth under elven states set to 0 | *Flood the Tunnels* |
| Border war for the felled wood, with Vardorn | Skurmdurg's six states (one by one; raids and charcoal refused in the Fourth Age, border wars from 4A 1760) | each won state replanted and given to Vardorn (or kept by Lyralora if Vardorn asks it to keep the wood) | *The Felled Wood* (Fifth Age) |
| The rivals' groves kept | the boundary groves between Herrodon and Andos Enda (the state nearest Enliras) | by Enlire's Peace the groves pass into Lyralora's keeping as neutral ground (a state transfer by both rivals' consent), or stay shared under a treaty | *Bind the Old Rivals* |
| Settlement | wild forest states beside Lyralora in the Fourth Age; the wild heart of the north (five wild states) in the Fifth | settled by planting (`zin_pp_settle_wild`), with a core after five years | *Sing the Grove* on a wild state; *The Greening of the North* |
| Faction | the Kindred of the Woods | a defensive league of every elven realm that joins | *The Kindred of the Woods* |
| Treaties | the Wall Accord renewed | a treaty of passage with the Wall's holder | *Renew the Accord* |
| Identity changes | the Moot of the First Listening; the Refusal Whole or the Open Road (Fifth Age); the Whole Council (federal, Fifth Age); the Hidden Woods | | sections 13 and 14 |
| Formable | the Whole Council | the joined houses' states under one council, every house voting | *The Whole Council* (Fifth Age) |

**What it adds up to.** From 19 states, a Lyralora that seats and joins Naelmora and Ruthiana, takes back the Gates road's forts and Glitritik's valley, keeps the boundary groves and plants the wild woods beside it holds about 33 states by 1760. Add the Kindred's protected realms and the north's wild heart, and it holds or leads about 50 by 1800, all without a war on men. On the historical course it grows more slowly: Ruthiana is joined, Glitritik's valley is flooded and taken, and the wild heart is planted with Vardorn in the 1770s.

## 8. Conflicts short of war (answer 284)

- **The bough:** boughs withheld in council; votes traded (`magical_hardest_page`, `magical_council_seats`).
- **The believing house:** preaching on the council's roads; the kept fire; the casting-out vote (`magical_believing_house`).
- **The Wall:** customs raised, the Wall roads closed, the Wall Moot (`magical_wall_customs`).
- **The rivals:** markers set in the groves; the Roost Claim; Enlire's Peace (`magical_groves`).
- **The pilgrim roads:** opened, tolled or closed; footholds (`magical_pilgrim_roads`).
- **The sappers:** tunnels under the wards (`magical_under_wards`); glow-caps withheld (`magical_glow_caps`).
- **The felled wood:** fire-raids and saplings cut; charcoal refused (`magical_burned_wood`).
- **The silver roads:** dams on Naelmora's bellows-wheels (`magical_mountain_silver`).
- **Wanderers** sent to men as individuals, the one help the Refusal allows.

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The elves, the Wall and the dragons (`elves_wall_and_dragons.md`) | the Kinship, the Moot, the Kindred, the Wanderers, the Wall grievance, the rivals, the passes, the roosts, Seek the Wizard, the pilgrim roads and the invasion as today; the Speaking Bough is new (its ends read the Refusal's spirit names but never set `zin_refusal_lifted`) |
| The diplomacy spec | the Refusal's four ways; the march gate; the Kindred's template |
| The Afrit spec | footholds (the elven cap of 2; Kaeraleth's exception); the reveal; *Drive Out the Temple* |
| The stranger's journey | Seek the Wizard and *The Road to Lumorniel* shorten `zin_einar.87`; *A Free Ally From the Mountain* (the entrusted dragon) |
| The magic spec | the Dragon Pact, the pool, the Keeper, corruption |
| Ruthiana's Way-Song, Naelmora's Metal Writ, Kaeraleth's kept fire (realm file hooks) | *The Road to Lumorniel*, *The Seats by Right*, *The Believing House* |
| World activity | the rivalries of §8; CP 14, 17, 19, 20; the Fifth Age's F01, F06, F11, F13, F19 |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_elves_march` | `kindred_marches` (The Kindred Marches) | the achievements, the elves' scripted triggers, the contract additions and the elves, Wall and dragons mechanic (the Refusal set aside for this war) |
| `zin_elves_roosts_sealed` | `woods_endure` (The Woods Endure; merges `secret_roosts`) | the elves, Wall and dragons mechanic (Bound by Corruption is unavailable once the roosts are sealed) |
| `zin_elves_varner_sought` | `seek_the_wizard` (Seek the Wizard) | the elves decisions (*Seek the Wizard* is not offered twice) and the mechanic |
| `zin_elves_wanderers_extra` | `healers_not_hosts` (Healers, Not Hosts) | the regional elven trees (Andos Enda, Herrodon, Lccimio and others, which count the extra Wanderers' limit) |
| `zin_magical_forest_bearer_dragon_ready` | `free_ally` (A Free Ally From the Mountain) | the stranger's journey events and spec and the mechanic (the entrusted dragon) |
| `zin_magical_forest_carry_war` | `war_across_rift` (Carry the War Across the Rift) | the elves events (the war carried across the Rift changes the invasion's end) |
| `zin_magical_forest_healers` | `healers_not_hosts` (Healers, Not Hosts) | the elves scripted effects and triggers, the contract additions and the mechanic (*Send Healers* at half cost) |
| `zin_magical_forest_mediator` | `mediate_rivals` (Mediate Between the Rivals; merges `old_rivalry`, `boundary_groves`) | the elves decisions and the mechanic (the rivals' mediation) |
| `zin_magical_forest_old_pact` | `old_pact` (The Old Pact With the Mountain) | the world magic triggers and the mechanic (the Dragon Pact at 100 PP for the Keeper) |
| `zin_magical_forest_wall_gates` | `gates_in_war` (Gates in Time of War) | the elves decisions and the mechanic (the gates' rules in war) |
| `zin_magical_forest_wall_moot` | `customs_at_the_gate` (Customs at the Gate), which unlocks *The Wall Moot*; the old `wall_moot` focus is no longer a focus of its own | the elves scripted effects (the Wall Moot costs 25 instead of 50) and both historical and plausible AI strategy plans, which list it |
| `zin_magical_forest_wizard_found` | `seek_the_wizard` (Seek the Wizard), as the focus table has it; the old tree set it on `wizard_and_servant`, which keeps its advisors but not the flag | the stranger's journey (`zin_einar.86` fires *Varner and Golbran* after 30 days instead of 90 when the flag is set) and the contract additions |
| `zin_magical_forest_wyrm_guard` | `guard_the_roosts` (Guard the Roosts); the old `guard_against_wyrms` is merged into the Wall's steps in section 18 without a named focus, and this is the nearest focus whose reward answers the same event | the elves events (*Dragon Over the Wall*: paying the herdsmen costs 25 political power unless the flag is set) and the mechanic |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *The Woods Stand*, *A New Accord at the Wall*, *Home to the Woods* or *The Woods Endure* end the Fourth Age tree. At the age turn (`zin_pp_fifth_age`, any ending or 1760.3.1) a hidden event loads `magical_forest_fifth` (`load_focus_tree`, `keep_completed = no`; history carried by flags). Outcome blocks are `allow_branch`-gated. Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **Shared:**
  - the land without Varner: the Lantern Chain must keep its lamps lit without the hand that lit the first;
  - the Speaker's Passing (4A 1762 to 1764): Yaraveth lays down the bough and the Long Election reads the balance;
  - the first envoy to a council of men since Dardan, to the Oath-Oak (F01), as a guest and not a signer (after the Gala Choosing, F06);
  - Kaeraleth's Second Book (4A 1761 to 1766): the house learns the truth the demons always knew, and chooses the Penitent Fire, the Unlit Hall or the Fire Carried East; the council pardons, drives out, or lets sail;
  - the temple in the hills: the Unlit's last open seat, or a Penitent House under the elves' watch;
  - Lumorniel's empty hall, which the Repeal of the Writ (F13) fills with men who want Varner's teaching: opened or sealed.
- **I. The Refusal Revisited** (4A 1770s): a one-way vote of the whole council: kept whole, softened into the Open Road (healers and wardens sent freely, armies still kept home), or set down.
- **II. The Whole Council:** Ruthiana, Naelmora and Kaeraleth seated by right, Vardorn's apology made, the book rewritten: a federal identity in which every house votes.
- **III. The Greening of the North** (4A 1770 to 1799): with Vardorn and Mishaleth, the Fallen Forest replanted into the wild heart; Skurmdurg driven out or chartered; if the wood closes again, the two mycid rings may meet for the first time since 3A 820.
- **IV. The Ring Called** (the Calling of the Roll, 4A 1778 to 1790): a gera calls Elzon's garrison realms to one roll to raise the Eastern March again; the Kindred answers, or charters the orcs that keep the peace.
- **V. The Reopened Wall** (F11, CP 39): Kingson retaken by men; the elves send wardens to the Gates as guests and renew the Wall Accord with whoever holds the plateau.
- **Late age:** Erdae's ships cross the Rift (F16); the Second Gathering stirs (F19): the Lost Lands' coast, the Night Weir and the Black Roots' dead anchors feel Zol's return first, and the Sung Ground's last test comes.
- **Other endings:** under the Children of Volgan or the Ashen Throne the Refusal is tested by a world that has fallen: the Hidden Woods' shelter for the refugees of men, or the march at last.

## 11. Hooks into the peoples' systems

Lyralora's people is elves: **the Song of the Woods** (`elves.md`). The tree hooks it and does not redesign it.

| Hook (elves.md) | Used by |
| --- | --- |
| `zin_pp_elves_sing_state` | *The Old Groves* opens *Sing the Grove*; *Sing the Hollows* (section 15.2) is the Sung Ground's own and adds song +25 |
| `zin_pp_elves_add_memory` | *Envoys to the Kin* (+10 with each kin realm); *The Hardest Page* (+30 with Vardorn) |
| `zin_pp_elves_join_open` | *The Seats by Right* (Naelmora and Ruthiana; the joined ruler sits as an advisor) |
| `zin_pp_elves_call_kin_open` | not used: the Kindred of the Woods is the Magical Lands' form of the call (the people system already says so) |
| `zin_pp_elves_regreening_open` | *The Greening of the North* (Fifth Age) |
| `zin_pp_elves_wanderer_open` | *Healers, Not Hosts* and the open houses' range |
| Mycids (`mycids.md`) | *Trade With the Mushroom Forest* (the rings) |
| Goblins (`goblins.md`): `zin_pp_goblins_warren` | *Flood the Tunnels* reads Glitritik's warren depth under elven states and sets it to 0 there |

**Requests to the peoples' lane:** the people system's *Wood Rises* (a border war over a sung wood that was wounded) should stay closed while the Refusal binds if the wound's owner is a realm of men; it is open against Elzon's garrison realms and the dead.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: the Council of the Bough, the Kinship, the Wall, the Groves, the Roosts, the Pilgrim Roads (hostels), *The Believing House* (tabled), the Elder Moot, *Mediate Between the Rivals*, the passes, *The New King's Customs* (refused), the rift watch; on CP 14 the Kindred, the rift's war half and *Wings Over the Woods*; then the Question with *The Refusal Stands*, *Healers, Not Hosts*, *A Free Ally From the Mountain* (for CP 19), *Close Every Road* after the reveal, and *A New Accord at the Wall*.
  - Never takes: *Cast Out the House*, *Grant the Petition*, *Drive Out the Temple*, *The Kindred Marches*, *The Hidden Woods*, *Carry the War Across the Rift*, *The Felled Wood* before the Fifth Age.
- **The bough:** the AI keeps the range between −0.6 and +0.6; open-house tools when men it trusts are at war with a dark power, old-house tools when footholds rise.
- **The ring:** *Flood the Tunnels* when Glitritik's warren depth under an elven state is 50 or more; the felled wood only in the Fifth Age.
- **The Question:** as today, with the Refusal Stands under HISTORICAL, the march only by `zin_rule_ai_elves`, the Hidden Woods when the Old Houses hold the Refusal Whole range and footholds are 2.
- **Fifth Age:** the Refusal kept whole under HISTORICAL; the Open Road when the balance ends above +0.2; the Whole Council when kinship is 70 or more.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL | the council, the Kinship and the Wall first; no war goal |
| S2 the sappers | Glitritik's warren depth 60 under a Lyralora state | *Flood the Tunnels* |
| S3 the petition | after CP 06, footholds 2 | the petition tabled; *The New King's Customs* refused |
| S4 the invasion | `zin_eastern_invasion` | the Kindred, the rift's war half, one Dragon Pact |
| S5 the Question, hist | `zin_elves_refusal_question_open` | the Refusal Stands |
| S6 the Question, march rule | `zin_rule_ai_elves = MARCH`, Gathering Dark 80 | the Kindred Marches |
| S7 Fifth Age, the Passing | balance +0.3 | the open houses' candidate; the Open Road later |
| S8 Fifth Age, the roll | the Calling of the Roll begun | the Kindred answers |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key.

### A. The Council of the Bough

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| council_of_houses | The Council of the Bough | — | 35 | Opens the balance of power *The Speaking Bough* (`set_power_balance`, −0.15) and its category. | mechanic |
| speakers_chair | The First Speaker's Bough | council_of_houses | 35 | Event chain *The Old Speaker* (2 events): the old and open houses name their candidates; the succession rule of section 5.1 is set. | identity, event |
| roll_of_houses | The Seats by Right | council_of_houses | 70 | Event chain with Ruthiana and Naelmora (2 events): seat them by right (Ruthiana's autonomy lowered and its guides answer the council; Naelmora's *Join Houses* opened at memory 50 instead of 70) or keep the seats by grace (both stay as they are; the quarrel goes on). Balance +0.10. | map, diplomacy |
| the_believing_house | The Believing House (new) | council_of_houses | 35 | Kaeraleth's petition: table it (historical; nothing changes), grant it (Kaeraleth receives Aurevan's envoys: footholds pass the cap there, Kaeraleth's loyalty +), or cast the house out (Kaeraleth released as a free realm; the kept fire beyond the council's reach). | map, identity |
| old_houses | The Old Houses Speak | speakers_chair \| roll_of_houses; excl open_houses | 70 | The council's leaning set (identity: the spirit *The Refusal Whole* in place of the generic one); balance −0.20; the Hidden Woods route weighs ×2. | identity |
| open_houses | The Open Houses Speak | speakers_chair \| roll_of_houses; excl old_houses | 70 | The council's leaning set (identity: *The Kindred Outward*); balance +0.20; Wanderers' limit +1. | identity |
| the_hardest_page | The Hardest Page (new) | old_houses \| open_houses | 35 | Unlocks the mission *The Apology to Vardorn* (365 days: the council's pride paid in stability −5% and 100 PP; success: Vardorn's bough back, Vardorn joins the Kindred, memory +30). | unlock, diplomacy |
| counsel_of_ancients | The Moot of the First Listening | the_hardest_page \| old_houses \| open_houses | 70 | Identity: the cosmetic *Moot of the First Listening* (the council's founding precedent belongs to every house of the Kindred): kinship +10; one of the two gates to the Question. | identity |

### G. The Sung Ground and the Groves

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| old_groves | The Sung Ground | — | 35 | The heart states take *The Sung Ground* (section 5.2); opens the people system's *Sing the Grove*. | mechanic, unlock |
| wellsprings | The Song of the Hollows | old_groves | 35 | Unlocks *Sing the Hollows* (section 15.2). | unlock |
| elder_archive | The Book of Precedents | old_groves | 35 | Unlocks *Open the Archive to the Kin* (a Kindred member gets a research bonus for a year; memory +5). | unlock |
| mushroom_trade | The Rings of the Mushroom Forest | wellsprings \| elder_archive | 35 | Treaty event with the Mushroom Forest: the rings sell their glow-caps to the council first (Glitritik's caps cut: its brood −20, its raids from below weaker), or the rings stay neutral. | diplomacy |
| deep_timber | The Wood Remembers | old_groves | 70 | Opens the people system's *The Wood Remembers* for Lyralora on foreign forest states with song 60 or more. | map, unlock |

### W. The Wall

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| wall_accord | The Accord of the Wall | — | 35 | Opens the Wall decisions (exists). | unlock |
| customs_at_the_gate | Customs at the Gate | wall_accord | 35 | Unlocks *The Wall Moot* (exists, now opened here). | unlock |
| friends_at_kingson | Friends at Kingson | wall_accord | 35 | Event at Kingson: the Ember Houses' word that elven traders pass the Gates free (grievance −10), or a toll; Wanderers to Kingson open (the Refusal allows them). | diplomacy |
| close_the_wall_roads | Close the Wall Roads | customs_at_the_gate | 35 | Unlocks *Close the Wall Roads* (a lever: Aenor's customs income falls, grievance −; Aenor's opinion −). | unlock |
| the_new_kings_customs | The New King's Customs (new) | customs_at_the_gate; available: CP 06 | 35 | Aurevan's offer: the woods keep no temples (historical: the customs stay; footholds frozen at 0) or houses of the Deliverer on the elven roads for lighter tolls (grievance −30; footholds +1; Kaeraleth glad). | diplomacy, event |
| renew_accord | Renew the Accord of 4A 96 | close_the_wall_roads \| friends_at_kingson | 70 | Event with the realm that holds the Wall: the Accord renewed (grievance reset to 20; a treaty of passage) or lapsed (the Wall roads closed for good until a new Accord). | diplomacy |
| gates_in_war | Gates in Time of War | renew_accord; available: the War of the Last Crowns | 35 | The gates' rules (exists): the elves close or keep the Wall's elven roads in war. | diplomacy |

### K. The Kinship

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| elder_kinship | The Elder Kinship | — | 35 | Opens the Kinship decisions (exists). | unlock |
| envoys_to_kin | Envoys to the Kin Realms | elder_kinship | 35 | Memory +10 with every elven realm of the Magical Lands; kinship +5. | mechanic |
| mediate_rivals | Mediate Between the Rivals (merges old_rivalry, boundary_groves) | elder_kinship | 35 | Event chain with Herrodon and Andos Enda (3 events): the markers in the groves judged; rivalry −15 or the Feud of the Groves delayed a year. | diplomacy, event |
| bind_the_rivals | Bind the Old Rivals | mediate_rivals | 70 | Enlire's Peace: a treaty between Herrodon and Andos Enda (non-aggression); the boundary groves pass into Lyralora's keeping as neutral ground by both rivals' consent (a state transfer), or stay shared under the treaty if either refuses; rivalry −30. | diplomacy, map |
| wardens_for_passes | Wardens for Nolorim's Passes (merges stone_in_passes) | envoys_to_kin | 35 | The pass watch (exists): Nolorim's passes held with elven wardens. | diplomacy |
| elder_moot | The Elder Moot | envoys_to_kin \| mediate_rivals | 35 | *Call the Elder Moot* at kinship 30 instead of 40. | unlock |
| kindred_of_the_woods | The Kindred of the Woods | elder_moot | 35 | Raises the Kindred (`zin_elves_raise_kindred`) if kinship is 60 or more, or prepares it so that the invasion raises it at once. | diplomacy |
| first_among_kin | First Among the Kin (merges shared_songs, gifts_to_great_realms) | kindred_of_the_woods \| bind_the_rivals | 70 | Unlocks *Take Under the Bough* (subjects of kinship, section 15.3); the Kindred's faction goal set (`add_faction_goal`: every elven wood held); one of the two gates to the Question. | diplomacy, map, unlock |

### D. The Roosts

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| keepers_of_roosts | Keepers of the Roosts | — | 35 | Opens *Tend the Roosts* (exists). | unlock |
| lore_of_dragons | The Lore of Dragons (merges count_the_roosts, songs_for_wyrms, eyries) | keepers_of_roosts | 35 | The spirit *Songs for the Wyrms* (the roost bond +0.5 a month); the roosts counted (an event: how many dragons are free). | mechanic |
| roost_wardens | Perlan's Roost Wardens | lore_of_dragons | 35 | Perlan made the Keeper's warden (advisor); Bound by Corruption needs footholds 3 in the Keeper whatever the bond. | identity, mechanic |
| guard_the_roosts | Guard the Roosts | roost_wardens | 35 | Unlocks *Guard the Roosts* as a standing decision (exists in the event). | unlock |
| old_pact | The Old Pact With the Mountain (merges dragon_kinship) | roost_wardens | 70 | `zin_magical_forest_old_pact`: the Dragon Pact at 100 PP for the Keeper. | mechanic |
| wings_over_woods | Wings Over the Woods | old_pact \| guard_the_roosts; available as today | 35 | One Dragon Pact by focus (`zin_elves_focus_dragon_pact`). | unlock |

### P. The Pilgrim Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| pilgrim_roads | Pilgrims on the Elven Roads | — | 35 | Opens the road policies (exists). | unlock |
| pilgrim_hostels | Hostels for the Pilgrims | pilgrim_roads; excl road_tolls | 35 | Policy: hostels (opinion of the Worshipdom +; footholds +0.5 a year, capped). | mechanic |
| road_tolls | Tolls on the Pilgrim Roads | pilgrim_roads; excl pilgrim_hostels | 35 | Policy: tolls (income; footholds slower; the Worshipdom's opinion −). | mechanic |
| eyes_on_roads | Eyes on the Roads (merges courtesy_to_hermitage, quiet_valleys) | pilgrim_hostels \| road_tolls | 35 | Unlocks *Count the Pilgrims* (footholds −1; a chance to learn of the quiet valleys before the reveal, without naming anyone). | unlock |
| temple_in_our_woods | The Temple in Our Woods | eyes_on_roads; available: `zin_afrit_revealed` | 35 | Event: what the woods do now that the world has the name. | event |
| close_every_road | Close Every Road | temple_in_our_woods | 35 | Every pilgrim road closed (footholds to 0 in every Kindred member). Historical. | mechanic |
| drive_out_temple | Drive Out the Temple | temple_in_our_woods | 70 | War goal on the Worshipdom (as today; never historical). | map |

### V. Varner's Trail

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| tales_of_wizard | Tales of the Wizard (merges lantern_memory) | — | 35 | Event *The Unbinding* (the tale); opens the trail. | event |
| the_road_to_lumorniel | The Road to Lumorniel (new) | tales_of_wizard | 35 | Ruthiana's way-singers guide the council's seekers: *Seek the Wizard* costs half and answers in 30 days. | unlock, diplomacy |
| seek_the_wizard | Seek the Wizard | the_road_to_lumorniel | 35 | `zin_magical_forest_wizard_found`: the journey's *Varner and Golbran* fires after 30 days. | event |
| wizard_and_servant | The Wizard and His Servant | seek_the_wizard; available: the stranger in the land | 35 | Varner and Golbran recruited as advisors for the journey's stage 8 (as today). | identity |
| wizard_falls | When the Wizard Falls (merges wards_against_death) | wizard_and_servant \| tales_of_wizard; available: `zin_varner_dead` | 35 | The land without Varner begins: the Lantern Chain's lamps (Ondelor's) kept by the council (kinship +10). | event, mechanic |

### N. The Ring of the Garrisons (new)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ring_of_camps | The Ring of the Camps (new) | wardens_of_woods \| old_groves | 35 | Event chain *Elzon's Leaving* (2 events): the camps counted, and which of them dig, burn or bargain. Claims on the Gates road's forts left in 4A 1263, and *Take Back the Gates Forts* unlocked. | event, map, unlock |
| flood_the_tunnels | Flood the Tunnels (new) | the_ring_of_camps | 35 | Unlocks *Flood the Tunnels* (a border war over Glitritik's tunnelled valley state, in defence of the wards; on a win the warren depth under elven states is 0). | map, unlock |
| the_silver_roads | The Silver Roads (new) | the_ring_of_camps | 35 | Naelmora's silver roads guarded: Kindred wardens on the upper Elwen (Zarghoroth's dams fail; Naelmora's memory +20). | diplomacy |

### R. The Wardens and the Rift

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| wardens_of_woods | Wardens of the Woods | — | 35 | Recruits Ithrandel as general; unlocks *Every House a Muster* (the houses' wardens: two divisions, at most twice). | identity, unlock |
| leaf_steel | Leaf-Steel | wardens_of_woods | 35 | Naelmora's Metal Writ: unlocks *Buy Naelmora's Steel* (equipment from Naelmora; its memory +). | unlock, diplomacy |
| host_of_woods | The Host of the Woods | leaf_steel; available: a war in defence | 35 | *Every House a Muster* at double strength for a year. | mechanic |
| watch_rift_sea | Watch the Rift Sea | — | 35 | Opens the rift watch (exists). | unlock |
| beacons | Beacons on the Eastern Shore (merges merchants_of_rift) | watch_rift_sea | 35 | The rift realms' beacons: warning of the crossing (the invasion cannot surprise the rift coast). | mechanic |
| elven_sails | Elven Sails (merges sails_on_rift, shore_levies) | watch_rift_sea | 35 | Unlocks *Sail the Rift* (an elven squadron; the coalition's crossing pays attrition). | unlock |
| call_the_kindred | Call the Kindred | beacons \| elven_sails; available: `zin_eastern_invasion` | 14 | The Kindred raised at no cost, and every member at war with the invader. | diplomacy |
| hold_high_passes | Hold the High Passes | call_the_kindred | 35 | The passes' forts and Nolorim's wardens: the invader's attack in pass states −. | mechanic |
| every_tree_a_wall | Every Tree a Wall | call_the_kindred | 35 | The Sung Ground and the heart's forests: the invader's attrition + in elven forest states. | mechanic |
| into_the_sea | Throw Them Into the Sea | hold_high_passes \| every_tree_a_wall | 35 | When no invader holds an elven state: the invaders' armies on the coast take a rout. | mechanic |
| no_elf_pursues | No Elf Pursues | into_the_sea; excl war_across_rift | 14 | The Refusal kept in victory: kinship +10, the old houses +0.10. | identity |
| war_across_rift | Carry the War Across the Rift | into_the_sea; excl no_elf_pursues | 35 | War goal on the invaders' rift ports (as today; never historical). | map |
| woods_stand | The Woods Stand | no_elf_pursues \| war_across_rift | 35 | The invasion's end: the Fifth Age's shared block opens. | identity |

### Q. The Question of the Refusal

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| question_of_refusal | The Question of the Refusal | counsel_of_ancients \| first_among_kin | 35 | Opens the three routes (as today). | unlock |
| refusal_stands | The Refusal Stands | question_of_refusal; excl the other two | 35 | Route (historical). | identity |
| healers_not_hosts | Healers, Not Hosts | refusal_stands | 35 | The Wanderers' limit +1 and *Send Healers* at half cost. | unlock |
| heed_the_warning | Heed the Warning (merges defend_what_is_ours) | healers_not_hosts | 35 | The stranger heeded (the journey's renown and regard); the woods' defence spirit. | event |
| shelter_the_bearer | Shelter the Bearer | heed_the_warning | 35 | The stranger's company may rest in Lyralora's states without the Refusal being broken. | diplomacy |
| free_ally | A Free Ally From the Mountain | heed_the_warning | 35 | `zin_magical_forest_bearer_dragon_ready` (the entrusted dragon). | event |
| elder_wanderers | The Elder Wanderers (merges refusal_remembered) | shelter_the_bearer \| free_ally | 35 | Every elven realm's Wanderers' limit +1 for the war. | unlock |
| new_accord | A New Accord at the Wall | elder_wanderers; available: the war ended | 70 | A new Accord with the Wall's holder (as *Renew the Accord*, with the grievance set to 0). | diplomacy |
| kindred_marches | The Kindred Marches | question_of_refusal; available: `zin_elves_march_allowed`; excl the other two | 35 | `zin_diplo_lift_refusal`: the Refusal set aside for this war. | identity |
| elven_host | The Elven Host (merges kin_beside_us) | kindred_marches | 35 | Every Kindred member's host raised; the march begins. | diplomacy |
| over_wall_as_friends | Over the Wall as Friends | elven_host | 35 | Military access through the Wall's realms; the Wall Accord honoured in war. | diplomacy |
| against_the_dark | Against the Dark (merges grand_alliance_remembered) | elven_host | 35 | War goals on the dark powers at war with men (as today). | map |
| dragons_of_march | Dragons of the March | against_the_dark | 35 | A second Dragon Pact by focus. | unlock |
| home_to_woods | Home to the Woods (merges no_crown_from_victory) | against_the_dark \| dragons_of_march; available: the dark power beaten or at peace | 35 | The Refusal taken up again; no land kept from men. | identity |
| hidden_woods | The Hidden Woods | question_of_refusal; excl the other two | 35 | Route: the woods forget men. | identity |
| wandering_paths | Paths That Wander (merges no_men_in_woods) | hidden_woods | 35 | Every Lyralora state takes Ruthiana's Way-Song modifier (armies of men move slowly and suffer attrition); military access to men revoked. | mechanic, map |
| forest_forgets | The Forest Forgets Men (merges groves_of_refuge) | wandering_paths | 70 | Identity: the cosmetic *The Hidden Woods*; footholds to 0; no human envoy may be received. | identity |
| woods_endure | The Woods Endure (merges secret_roosts) | forest_forgets | 35 | The roosts sealed (no Dragon Pact for strangers; corruption impossible). | mechanic |

**Total:** 8 (A) + 5 (G) + 7 (W) + 8 (K) + 6 (D) + 7 (P) + 5 (V) + 3 (N) + 13 (R) + 18 (Q) = **80** focuses against 121.

**Why this size:** the cuts are the groves' buildings and the wardens' doctrine steps (both 0% today) and the duplicated steps of every branch. The tree gains the Speaking Bough and the Sung Ground, the houses as real play, and the ring of Elzon's garrisons.

## 14. The Fifth Age tree (`magical_forest_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_land_without_varner | The Land Without Varner | — (shared) | 35 | Event chain (2 events): the Lantern Chain without its first hand; opens the category *The Lamps and the Boughs*. | event, unlock |
| the_speakers_passing | The Speaker's Passing | the_land_without_varner | 35 | The Long Election by the balance: a new First Speaker of the old or the open houses (the ruler changes). | identity |
| the_first_envoy | The First Envoy | the_speakers_passing; available: the Gala Choosing resolved (F06) | 35 | An envoy to the Oath-Oak (F01) as a guest: opinion with the settlement's signers +; the Refusal untouched. | diplomacy |
| the_second_book | The Second Book | the_land_without_varner | 70 | Kaeraleth's choice answered: the Penitent Fire pardoned (Kaeraleth's loyalty, the gold band laid down), the Unlit Hall driven out (a border war, or Kaeraleth cast out), or the Fire Carried East let sail (Kaeraleth's shore to Ilathel). | map, identity |
| the_temple_in_the_hills | The Temple in the Hills | the_land_without_varner | 35 | The Unlit's seat in the Zilin valleys: watched as a Penitent House, or driven out (war goal; a small realm absorbed). | map |
| lumorniels_hall | Lumorniel's Hall | the_land_without_varner; available: the Repeal of the Writ (F13) | 35 | Open the hall to men who want Varner's teaching (a school: research for men, opinion of the council +) or seal it. | diplomacy |
| the_refusal_revisited | The Refusal Revisited | the_speakers_passing; branch I; available: date > 1770.1.1 | 35 | Opens the one-way vote: the three focuses below. | unlock |
| the_refusal_whole | The Refusal Whole | the_refusal_revisited; excl the_open_road, the_refusal_set_down | 70 | Identity: the Refusal for the age to come (the old spirit made permanent). | identity |
| the_open_road | The Open Road | the_refusal_revisited; excl the_refusal_whole, the_refusal_set_down | 70 | Identity: the softened Refusal (healers and wardens sent freely; armies kept home); the Wanderers' limits lifted. | identity |
| the_refusal_set_down | The Refusal Set Down | the_refusal_revisited; excl the_refusal_whole, the_open_road | 70 | The Refusal ended: the council may join councils of men as a signer (question 2). | identity, diplomacy |
| the_whole_council | The Whole Council | the_second_book \| the_open_road \| the_refusal_whole; available: Ruthiana and Naelmora seated, Vardorn's apology made | 105 | Unlocks the formable decision *Seat the Whole Council* (a federal identity in which every house votes; the joined houses' states under one council). | identity, unlock |
| the_greening_of_the_north | The Greening of the North | the_land_without_varner; branch III; available: date > 1770.1.1 | 70 | Opens *Plant the Wild Heart* (settlement of the five wild states of the north, with Vardorn and Mishaleth; `zin_pp_elves_regreening_open`). | map, unlock |
| the_felled_wood | The Felled Wood | the_greening_of_the_north | 70 | Border wars beside Vardorn over Skurmdurg's states, one by one, or Skurmdurg chartered (it keeps one state and stops the fire-raids). | map |
| the_rings_meet | The Rings Meet | the_greening_of_the_north; available: the north's wood closed | 35 | The two mycid rings meet for the first time since 3A 820 (an event with choices for the council and the Mushroom Forest). | event |
| the_ring_called | The Ring Called | — (conditional: the Calling of the Roll begun) | 35 | The Kindred answers the reborn Eastern March (a defensive war, every member called), or charters the orcs that keep the peace (non-aggression with those realms). | diplomacy |
| the_reopened_wall | The Reopened Wall | the_land_without_varner; available: CP 39 | 35 | Elven wardens at the Gates as guests; the Wall Accord renewed with the plateau's holder. | diplomacy |
| the_second_gathering | The Second Gathering | the_land_without_varner; available: F19 begun | 35 | The Sung Ground's last test: *Sing the Hollows* without its yearly limit for the gathering's years; the Kindred raised against the walking dead. | mechanic, diplomacy |

17 focuses.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. Existing decisions keep their ids and costs unless stated.

### 15.1 The Speaking Bough (new, with the balance of power)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_mf_bough_old` Let the Old Houses Speak | council_of_houses | — | 25 PP | balance −0.05; footholds −0.5 | 90 d | when footholds ≥ 1 |
| `zin_mf_bough_open` Let the Open Houses Speak | council_of_houses | — | 25 PP | balance +0.05; one Wanderer at half cost | 90 d | when a friend fights a dark power |
| `zin_mf_table_petition` Table the Petition | the_believing_house | Kaeraleth's petition pending | 10 PP | the petition waits a year (Kaeraleth's loyalty −2) | 365 d | historical |

### 15.2 The Sung Ground (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_mf_sing_hollows` Sing the Hollows | wellsprings | target: a state of a Kindred member, not of men | 75 PP | *The Sung Ground* in that state; song +25 | 365 d | when the dead walk near |
| `zin_mf_open_archive` Open the Archive to the Kin | elder_archive | target: a Kindred member | 50 PP | research +10% for the target for a year; memory +5 | 365 d | always |

### 15.3 The ring, the Wall and the wardens (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_mf_take_under_bough` Take Under the Bough | first_among_kin | target: an elven realm of the Magical Lands with memory ≥ 80, fewer states than Lyralora, in the Kindred, under Lyralora's guarantee for a year | 75 PP | event at the target: it becomes a protected realm of the Kindred (subject under the kinship autonomy; its law and ruler kept) or declines (memory −10) | 365 d per target | at kinship ≥ 60 |
| `zin_mf_gates_forts` Take Back the Gates Forts | the_ring_of_camps | Rikskrit holds a fort state of the Gates road; its warren depth under an elven state ≥ 30 | 50 PP, 25 army XP | border war over that fort state (`start_border_war`); win: the state Lyralora's | 365 d | when the warrens reach the wards |
| `zin_mf_flood_tunnels` Flood the Tunnels | flood_the_tunnels | Glitritik's warren depth under an elven state ≥ 30 | 50 PP, 25 army XP | border war over Glitritik's tunnelled valley (`start_border_war`); win: warren depth 0 under elven states, Glitritik's brood −30; lose: the tunnels reach one more state | 365 d | as tabled in section 12 |
| `zin_mf_close_wall` Close the Wall Roads | close_the_wall_roads | not at war | 50 PP | Aenor's customs income −; grievance −10 a year while closed; Aenor's opinion −20 | — | when grievance ≥ 60 |
| `zin_mf_house_muster` Every House a Muster | wardens_of_woods | at most twice | 2,000 manpower | two wardens' divisions | 180 d | at war |
| `zin_mf_buy_steel` Buy Naelmora's Steel | leaf_steel | Naelmora's memory ≥ 30 | 50 PP | 500 elven arms; memory +5 | 180 d | at war |
| `zin_mf_count_pilgrims` Count the Pilgrims | eyes_on_roads | before the reveal | 25 PP | footholds −1; a hint event | 180 d | when footholds ≥ 2 |
| `zin_mf_sail_rift` Sail the Rift | elven_sails | — | 25 navy XP | an elven squadron in the rift ports | — | at war |

### 15.4 Missions

| Mission | Unlocked by | Duration | Success | Failure |
| --- | --- | --- | --- | --- |
| The Apology to Vardorn | the_hardest_page | 365 d | Vardorn's bough back; Vardorn in the Kindred | the page stays unwritten (memory −10) |
| The Accord Kept | renew_accord | 1,825 d | grievance under 40 for five years: the Wall's tolls halved | the Accord lapses |

### 15.5 The Fifth Age categories (proposed)

- **The Lamps and the Boughs:** *Keep a Lamp of the Chain* (with Ondelor), *Pardon a House*, *Seat a House by Right*.
- **The Greening:** *Plant the Wild Heart* (settlement), *Charter a Camp*.
- **The Whole Council:** *Seat the Whole Council* (formable: Ruthiana, Naelmora and Kaeraleth seated, Vardorn's apology made; 150 PP; the cosmetic tag, flag and title).

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions, missions and unlocks |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Council of the Bough (A) | 8 | 100% | 0 | 0 | 0 | Naelmora and Ruthiana joined (10 states); Kaeraleth released or kept | 4 (the leaning, the succession, the Moot, Kaeraleth) | 3 + 1 mission |
| R2 the Sung Ground (G) | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 3 + the people system's two |
| R3 the Wall (W) | 7 | 100% | 0 | 0 | 0 | 0 | 0 | 2 + 1 mission |
| R4 the Kinship (K) | 8 | 100% | 0 | the boundary groves (1 state) | 0 | n subjects of kinship (a faction) | 0 | 2 |
| R5 the Roosts (D) | 6 | 100% | 0 | 0 | 0 | 0 | 1 (Perlan) | 2 |
| R6 the Pilgrim Roads (P) | 7 | 100% | 0 | 0 | 1 (the temple) | 0 | 0 | 1 |
| R7 Varner's Trail (V) | 5 | 100% | 0 | 0 | 0 | 0 | 1 (the advisors) | 0 |
| R8 the Ring (N) | 3 | 100% | the Gates road's forts | 0 | n border wars (the forts; Glitritik's valley) | 0 | 0 | 2 |
| R9 the Wardens and the Rift (R) | 13 | 100% | 0 | 0 | 1 (across the Rift) | 0 | 2 (Ithrandel; the Refusal in victory) | 4 |
| R10 the Question (Q) | 18 | 100% | 0 | 0 | n (the march) | 0 | 4 (the three routes; the Hidden Woods) | 2 |
| Fifth Age | 17 | 100% | 0 | settled states | n (Skurmdurg; the temple; the Unlit hall) | 0 | 5 (the Speaker; the Revisited three; the Whole Council) | 5 |

**How the meters drive play:** the Speaking Bough decides the succession, the council's prices, its two crises and the Revisited vote; the Kinship decides the Moot, the Kindred and the joining of houses; the roost bond decides the pacts and the corruption; song decides which woods may be asked home.

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| A The Council of the Bough | 22 to 28 | 0 to 5 | root at 25; the pair on row 3 |
| K The Kinship | 14 to 20 | 0 to 5 | root at 17 |
| Q The Question | 14 to 28 | 7 to 13 | the root centred at 21 between the Moot and First Among the Kin; the three routes at 14 to 18, 20 to 23 and 25 to 28 |
| G The Sung Ground | 7 to 12 | 0 to 3 | root at 9 |
| W The Wall | 30 to 35 | 0 to 4 | root at 32 |
| R The Wardens and the Rift | 0 to 5 | 0 to 6 | the wardens' lane at 0 to 1, the rift at 2 to 5 |
| D The Roosts | 0 to 4 | 8 to 12 | under the rift |
| P The Pilgrim Roads | 7 to 11 | 5 to 10 | under the Sung Ground |
| V Varner's Trail | 37 to 39 | 0 to 4 | one column with its fork |
| N The Ring | 30 to 34 | 6 to 8 | under the Wall |

- **Width:** 40 columns (x 0 to 39). **Depth:** 14 rows.
- **Fifth Age tree:** the shared block on the top band at 12 to 26; I and II at 0 to 10; III and the late beats at 28 to 38.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| long_election, speakers_of_peace, remember_edrans_folly, aoaz_is_shared, houses_in_harmony | merged into the Speaker's Bough, the pair and the Moot | political power and spirits |
| loremasters, songs_of_making, grove_workshops, harvest_moots, living_halls, forest_provides | cut; the groves' wealth is now the Sung Ground and the people system's song | buildings and research only (0%) |
| wall_traders, watch_from_our_side, guard_against_wyrms, fair_tolls | merged into the Wall's steps | duplicates and meter only |
| old_rivalry, boundary_groves, stone_in_passes, shared_songs, gifts_to_great_realms | merged into the Kinship's steps | duplicates |
| count_the_roosts, songs_for_wyrms, eyries, dragon_kinship | merged into the Lore of Dragons and the Old Pact | meter only |
| courtesy_to_hermitage, quiet_valleys | merged into Eyes on the Roads | duplicates |
| lantern_memory, wards_against_death | merged into the trail | duplicates |
| forest_rangers, elven_steeds, wardsong, archers_of_houses, long_patrols, old_ways, captains_of_houses, house_musters | merged into the Wardens, Leaf-Steel and the Host | experience and spirits only (0%) |
| shore_levies, sails_on_rift, merchants_of_rift | merged into the rift's steps | duplicates |
| defend_what_is_ours, refusal_remembered, kin_beside_us, grand_alliance_remembered, no_crown_from_victory, no_men_in_woods, groves_of_refuge, secret_roosts | merged into the routes' steps | duplicates |
| Kept and reworked | the council, the Kinship, the Wall, the roosts, the roads, the trail, the rift, the Question and its three routes | each now carries a real reward |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| The Hardest Page | Make the apology to Vardorn and bring it into the Kindred | the mission's success | medium |
| Enlire's Peace | Bind Herrodon and Andos Enda without the Feud of the Groves | *Bind the Old Rivals*; the feud never begun | medium |
| The Wards Hold | Flood Glitritik's tunnels and keep the wards whole to 1760 | the border war won; no warren under an elven state | hard |
| No Elf Pursues | Throw the invaders into the sea and keep the Refusal in victory | *No Elf Pursues* | hard |
| The Roosts Unbound | Reach 1760 with no dragon bound by corruption anywhere | the corruption counter at 0 | hard |
| A Free Ally | Entrust the dragon to the stranger and see him crowned | the entrust flag; `zin_einar_crowned` | hard |
| The Whole Council | Seat the Whole Council | the formable | very hard |
| The Open Road | Soften the Refusal into the Open Road and keep every house in the hall | the identity; no house walked out | hard |
| The Green North | Plant every wild state of the north's heart | the five settled | very hard |
| The Woods Forget | Hide the woods and reach 1800 with no army of men inside them | the Hidden Woods identity; no enemy control | very hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took both recommendations as lead decisions, which go to the owner for his review; each stays proposed until he answers.

1. **May the elves ever take land from men?** **Lead decision (recommended):** no. They grow by song (woods asked home and ceded), by joining houses, by planting the wild, and by defending their wards against Elzon's camps and the dead. A wood may rise against a wound only when its owner is not a realm of men while the Refusal binds.
2. **If the Refusal is set down in the Fifth Age, may Lyralora sign the Peace of Orsevel and join a faction of men?** **Lead decision (recommended):** yes, as a signer of mutual defence only, never as anyone's subject, and only by the Refusal Set Down; the Open Road sends healers and wardens but signs nothing.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 6 new Fourth Age focuses (and the renamed ones where the old icon no longer fits) and 17 Fifth Age focuses. Motifs: a fallen bough held in a hand; the Sung Ground's hollow; a gold band laid down; a flooded tunnel mouth; a silver road; the heap of boughs behind the hall; a sapling in ash; a lamp of the chain; the whole council's ring of boughs.
- **Decision icons:** about 15 new; category icons for *The Speaking Bough*, *The Lamps and the Boughs*, *The Greening* and *The Whole Council*.
- **Balance of power:** the Old Houses and Open Houses side icons and the five range icons.
- **State modifier icon:** *The Sung Ground*.
- **Event pictures:** The Old Speaker, The Seats by Right, The Believing House, The Hardest Page, The Moot of the First Listening, The Rings of the Mushroom Forest, The New King's Customs, Elzon's Leaving, Flood the Tunnels, The Land Without Varner, The Speaker's Passing, The Second Book, The Refusal Revisited, The Whole Council, The Greening of the North, The Rings Meet.
- **Flags:** the Whole Council, the Hidden Woods (checked against the flags lane's families).
- **Portraits** (elves: the whole-figure route of answer 266): the two candidates for the First Speaker's bough.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs]: `set_power_balance`, `add_power_balance_value`, `start_border_war`, `add_faction_goal`, state modifiers, `set_cosmetic_tag`, `load_focus_tree`, missions, `release` for Kaeraleth cast out.
- [vanilla-confirmed 1.19.4.1]: balance of power (`common/bop/SWI.txt`); `load_focus_tree` (`events/LAR_Spain.txt`).
- [unverified]: identifying raised-dead divisions in a state for the Sung Ground (the warfare spec's dead sub-units); ending a magic dynamic modifier on a state by a monthly check.

**Gate change:** as in Aenor's plan §22. Add `magical_forest` and `magical_forest_fifth` to `data/focus_substance.json` in the same change.

**Coordination:**
- The elves mechanic: the Speaking Bough is new and must never set `zin_refusal_lifted`; *The Seats by Right* uses the people system's joining; *Flood the Tunnels* reads the goblins' warren depth.
- The characters lane: the two candidates for the bough; Ithrandel and Perlan stay.
- The map lane: the heart states of the Sung Ground and the five wild states of the north by place.

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the balance of power: `hoi4.system_inspect` with `kind: balance_of_power`.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/magical_forest_k189.md` (with its second pass of 27 November) is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/magical_forest.md`;
  - sections 5.1 and 5.2 join `docs/specs/04_mechanics/elves_wall_and_dragons.md`;
  - section 14 and section 15.5 become `docs/specs/05_focus_trees/major/magical_forest_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275);
  - section 11's request goes to the peoples' lane (`elves.md`).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Noris. Promotion to the specs above follows the build.

# Stabilo: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Zol); its lore stays proposed. Written 28 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and Noris's plan (`docs/plans/noris_rework/plan.md`, approved) as its rival's mirror. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No text names Afrit or the Hidden Council before `zin_afrit_revealed` (the King of the East is "the Deliverer" or "King Aurevan" through `zin_loc_deliverer`), and none names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answer 26 (the War of the Seven Wells); answer 22 (the hill cities' look: Lydian and Phoenician bronze-and-weight trade, Italian tower communes, Anatolian hill forts); answer 116 (the large desert realms); K68 (the bronze ox and the false ox of lead). The lead's rulings on Noris's plan bind this one: Noris leads the Upturned Diadem historically, and under Noris's High King route Stabilo becomes a client only and Plaventa is never taken.

**Base material:** the realm file `docs/world/realms/east_lands.md` §4 (Stabilo, Oreton, Furro, Olor, Stravio, Drak, Dunorum) and §3 (Noris and the basin); the conflict map `docs/world/conflicts.md` §10 (`east_seven_wells`, `east_caravan_roads`, `east_bronze_ox`, `east_stravio_pledge`, `east_league_crown`, `east_broken_collar`, `east_the_rolls`, `east_upturned_diadem`, `east_lamps_heirs`, `east_thunder_salt`, and the court balance); the mechanic `docs/specs/04_mechanics/eastern_kings.md`; the current spec `docs/specs/05_focus_trees/major/stabilo.md` (the Ledger of the East); the layout pass `docs/plans/focus_layout/stabilo_k189.md`; the Fifth Age proposal (F07, F18); the men's system `docs/specs/04_mechanics/peoples/men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_stabilo`, strict substance by route: the Merchant Houses 43% (42 with the Question and its routes), the Ledger 38%, the Southern Roads 33%, the Bronze Ox 73%, the Shield-Companies 29%, the Temple Accounts 50%: about 45% by focus count (the lead's ranking gave 59%). The tree has 111 focuses on 33 columns; 45 claims, all after the Question or in the war branches; no cores, war goals or subjects before the routes. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Stabilo is the hill cities of the Measure: 22 states round Plaventa, forty merchant towers on one hill; about 16 million people. It is head of the league of the Measure (Oreton, Furro, Olor) and of the Bronze Ox with its client Drak. Under roster v2 the Measure-Holder Trovio Brancon of the house of Brancon is elected for a year by the merchant houses (today's court still has Prince Pleron Tablo).

- **It is at war on the first day.** In the drought of 4A 1744 to 1746 it bought the Seven Wells by contract and lidded them in bronze sealed with the league's ox; in 4A 1747 Noris's riders broke the lids. To Stabilo it is a war for the sanctity of a contract.
- **Contract is holy and a debt outlives a king.** The Ledger of the East makes half the eastern crowns Stabilo's debtors.
- **It owes the temples more than any court of the East.** Its counting-houses found the Faith's credit cheaper than any bank's; the town of Stravio is held by the temple-bank for an unpaid pledge.
- **The Hall of Scales binds it.** The league's cities vote on war-levies and bind Stabilo to defend the hills, not to fight for wells; Oreton keeps its own walls.
- **The Measure is weighed every year.** A true weighing holds the league's contracts; a year of broken contracts, defaults or a lost war makes it weigh false.
- **History.** The wells war ends in a treaty within one to three years; the Bronze Ox courts Plutondo; Stabilo's money backs the coalition of CP 14; at CP 17 it kneels to the King of the East by debt and becomes a subject of the Kingdom of Light; the Caravan War against Noris follows; after the King's death it carries the King's Debt.

### The big choices

1. **How the wells war ends:** a new contract that buys the wells back by law, or the lids held by the ox.
2. **Who weighs in the Hall:** the Measure-houses (the wells and the roads) or the temples' debtors (the Faith's credit kept sweet), as a living balance of power (section 5.2).
3. **How far the Ledger reaches:** loans, great loans to kings, debts called in, and vassals by contract.
4. **Whether the league becomes a crown:** the Compact Crowned (with Oreton, Furro, Olor, Drak and Stravio), or a league of free cities.
5. **The Question of the East:** kneel by debt (the Treasurer of the East, historical), refuse with the hills, or the Prince of All Roads.
6. **After the King (Fifth Age):** the King's Debt, the Lamp's Heirs race with Noris, Stravio, Drak's collar, and the Thunder Salt bought.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Stabilo is an eastern great power that competes with Noris for the southern trade routes; it leads the Bronze Ox with Drak | established (working table) |
| The caravan roads of 4A 600 to 780 and the rivalry they began | established (*Fourth Age Chronology*) |
| The War of the Seven Wells | established (answer 26) |
| The Hidden Council builds ties in eastern courts, using commercial connections | established |
| The eastern coalition (CP 14); the King of the East (CP 17), resisted by states of the East; his death (CP 25) | established |
| Plaventa; the Compact of the Measure (2A 40); the Hall of Scales; the White Physician of 3A 1140; the bronze ox and the false ox of lead | chapter canon; K68 |
| The Measure-Holder Trovio Brancon of the house of Brancon, elected for a year (roster v2; today's court has Prince Pleron Tablo) | proposed (the joint apply settles the name) |
| The league's cities (Oreton, Furro, Olor), Stravio's pledge, Drak's Broken Collar, Sorkethia's Rolls | proposed (realm file) |
| The Ledger of the East | proposed (current spec) |
| The Measure, the Hall of Scales as a balance, the Compact Crowned, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **The first-day war is the only war on 1 Thaw 1748.** No other focus before the Question starts a war; the Caravan War keeps the mechanic's peace gates.
- **Debt is credit, never a subject relation,** except by the Prince of All Roads' *Vassals by Contract*.
- **Noris's mechanics are answered here:** *Lid a Well* (through `zin_east_lid_well`) gives Noris a cause and a border war by Noris's Oath of the Wells; *Sap the Channels* is countered by Noris's *Guard the Channels*.
- **The secret.** As above.
- **Names.** The seat is Plaventa (the spec's Postondoroth goes, with its fallback rule). The old great houses named Azano and Shindor clash with realm names under roster v2 (Azano is the tally-house realm of the basin; Shindor's pilgrim ships sail in the Lands of the Sun): the plan drops them as house names, and the characters lane renames the two courtiers who carry them (section 22).

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **Debt** (`zin_stabilo_debt`, per court, exists) | Income, lean, kneel bias, defaults, claims on a defaulter's road states (with a peace gate), and the Prince of All Roads' vassals. |
| **The Measure** (new, section 5.1: `zin_stabilo_measure`, 0 to 100) | The yearly weighing: true or false, and the crisis that follows. |
| **The Hall of Scales** (new balance of power, section 5.2) | The league's votes; the succession of the Measure-Holder; which tools are cheap; the two crises. |
| **Road influence, charters and rivalry** (the eastern kings mechanic) | Charters, wealth, the Caravan War's gate. |
| **Lean** (`zin_east_lean`) | The Bronze Ox's invitations; which courts kneel. |
| **Footholds** (Afrit spec) | The kneeling by debt; the temples' leverage. |

## 5. Stabilo's own mechanics

### 5.1 The Measure (Stabilo's unique mechanic, proposed)

**Premise:** every new year the bronze Measure is weighed against itself in the Hall of Scales (realm file).

- `zin_stabilo_measure` (0 to 100, start 70) is the league's trust in its own contracts. It falls with a broken contract (−10), a debtor's default (−5 each), a lost war (−15), a lid set by force rather than contract (−5) and the temples' pledges called (−5); it rises with a contract kept for a year (+5), a debt forgiven (+3) and a weighing confessed (+10 the next year).
- **The Weighing** (event on the first day of each year): at 50 or more the Measure weighs true (stability +5% and trade opinion + for a year). Below 50 it weighs false, and the Measure-Holder chooses:
  - **Confess it:** a year of lower trade income and the houses' anger (the balance moves toward the debtors); the Measure +10 next year.
  - **Hide it:** nothing this year, but each later year a 25% chance that the false weighing is found out: the league's cities may leave the Hall (Oreton first), and the Measure falls by 30.
- The Measure-Holder who confesses twice is not re-elected (the succession reads it).

**Engine evidence:** yearly events by `on_startup` scheduling or a yearly pulse in the mechanic's runner; variables; timed ideas [docs].

### 5.2 The Hall of Scales (balance of power, proposed) [docs; vanilla precedent `common/bop/SWI.txt`]

The court's main question (`east_caravan_roads`, court balance): the Measure-houses against the temples' debtors.

- **Sides:** the Debtors on the left (−1: the temples' credit kept sweet; the Faith's houses; kneeling by debt) and the Measure-houses on the right (+1: the wells, the roads, the contracts, the league). The centre range is **the Scales Level**.
- **Start:** +0.15 (the wells war burns; the Measure-houses lead).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Pledged Hall | temple loans at half cost; the Ledger's loans +50%; **crisis:** *The Temples Call the Pledges*: the Faith calls a part of Stabilo's debt (political power and factories' output lost for a year), and the kneeling bias doubles |
| −0.60 to −0.20 | The Debtors' Hall | the Treasurer of the East's road cheaper; footholds +0.5 a year |
| −0.20 to +0.20 | The Scales Level | every tool at its normal cost; the league's votes pass more easily |
| +0.20 to +0.60 | The Measure's Hall | the Ledger's and the roads' decisions cheaper; the temples' loans +50% |
| ≥ +0.60 | The Hall of the Ox | lids and road wars cheaper; **crisis:** *The League Refuses the Levy*: Oreton, Furro and Olor refuse a war-levy for a year, and the Hall votes on whether Stabilo may fight for wells at all |

**Pushes:** each Ledger, road or lid decision +0.05; each temple loan or kneel step −0.05; focuses by 0.10 to 0.20 as tabled.

**The election.** Each year the merchant houses elect the Measure-Holder: the balance's side chooses (a Measure-house or a debtor's candidate); a Measure-Holder who confessed two false weighings is not re-elected.

**The league's votes** (section 15.2): *Ask the Hall for a War-Levy*, *Ask the Hall to Buy Back Stravio*, and, in the Fifth Age, *Ask the Hall for a Crown*. Each city (Oreton, Furro, Olor) weighs its own interest: Oreton its walls, Furro its free scale and its sea, Olor its loans; the vote passes with two of three, and the balance's range shifts each city's weight.

### 5.3 The Ledger of the East (exists; the tree hooks it)

The Ledger's decisions, interest and income stay as the current spec has them (lend, the great loan, call in a debt, forgive). The rework adds:
- **The debt outlives a king:** when a debtor's ruler dies, the debt stays, and a court that tries to repudiate a dead king's debt defaults (the Measure −5, the debtor's lean −20, and with a peace gate open a claim on one of its road states).
- **Vassals by Contract** (the Prince of All Roads): a court at debt 80 or more may be offered vassalage in place of payment.

## 6. Route families

### R1. The War of the Seven Wells (block W)

**Premise:** a contract against an oath. **Exclusive choices:** the new contract or the ox's lids. **Payoff:** the wells bought back by law with water-money to the league, or the lids held by border war; *Lid a Well* and *Sap the Channels* opened.

### R2. The Hall of Scales (block H)

**Premise:** the league of free cities. **Payoff:** the balance; the Measure; the league's votes; Oreton's walls, Furro's sea, Olor's loans; the Compact proposed.

### R3. The Ledger of the East (block L)

**Premise:** the creditor's hold. **Payoff:** loans and great loans; debts called in; the debt that outlives a king; claims on defaulters' road states.

### R4. The Southern Roads (block R)

**Premise:** the Gold and Sand Roads. **Payoff:** charters; the Salt Road undercut; Noris's Road-Oath answered.

### R5. The Bronze Ox (block O)

**Premise:** the bloc with Drak. **Payoff:** Drak's collar kept or loosened; Plutondo's Granary House match; Sorkethia's Rolls answered; Ostoroth's grain price; the Ox's faction goal.

### R6. The Shield-Companies (block C)

**Premise:** a merchant realm fights with hired swords. **Payoff:** companies hired, Hesmar riders, the war-levy, a MIO.

### R7. The Temple Accounts (block T)

**Premise:** the cheaper credit. **Payoff:** the temples' loans or their rivals; the White Physician remembered; Stravio's pledge bought back.

### R8. The Question of the East (block Q)

**Premise:** the King of the East. **Exclusive choices:** the Treasurer of the East (kneel by debt, historical), the Hills Refuse, or the Prince of All Roads. **Payoff:** a client of the Kingdom and its purse; a refuser beside (not under) the Upturned Diadem; or vassals by contract.

### R9. Wars of the Roads (block X)

**Premise:** the Caravan War of 4A 1756 to 1759. **Payoff:** the Salt Road's states; the peace weighed at Taqqal.

### R10. The Fifth Age tree (`stabilo_fifth`)

The King's Debt, the Lamp's Heirs, the Compact Crowned or not, Drak Free, the Thunder Salt bought (section 10).

## 7. Every way Stabilo grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A well by contract | the Seven Wells' states (water-money, not ownership, under the treaty) | *A New Contract* |
| Border war to hold a lid | any lidded well Noris breaks | *By the Ox*; *Lid a Well* answers |
| Claims on defaulters | one road state of a court that defaults (with a peace gate) | the Ledger; *The Debt Outlives a King* |
| Purchase | Stravio's two states bought back from the temple-bank by the league's vote | *Buy Back Stravio* |
| Client deepened | Drak (the collar kept: arms at cost) or freed | *The Broken Collar* |
| Bloc members | Plutondo (by the Granary House match); courts at low lean | *The Granary Match*, the invitations |
| Vassals by contract | courts at debt 80 or more (the Prince of All Roads) | *Vassals by Contract* |
| Union | the Compact Crowned (Stabilo with Oreton, Furro, Olor, Drak and Stravio) | *The Compact Crowned* (Fifth Age formable) |
| War goals in the Caravan War | the Salt Road's states | *Seize the Salt Road* |
| Fifth Age conquest of a governorate | the Kingdom of Light's eastern governorates (no larger than half the attacker) | *The Lamp's Heirs* |
| Identity changes | the Treasurer of the East; the Hills Refuse; the Prince of All Roads; the Compact Crowned | sections 13 and 14 |

## 8. Conflicts short of war (answer 284)

- **Contracts and lids:** a well bought by contract, lidded, broken, bought back by law (`east_seven_wells`).
- **The roads:** charters, undercutting, road lords bought (`east_caravan_roads`).
- **Debt:** loans, debts called in, defaults, debt-bondage (`east_the_rolls` with Sorkethia).
- **The temples' credit:** pledges, the Faith's houses, Stravio's votes bought in the Hall of Scales (`east_stravio_pledge`).
- **The league's quarrel:** the war-levy refused, Furro's free scale, Oreton's walls (`east_league_crown`).
- **The Broken Collar:** arms at cost; Dunorum's ore bought from under Drak (`east_broken_collar`).
- **The Bronze Ox's courtship** of Plutondo (`east_bronze_ox`).
- **Sabotage:** *Sap the Channels* against Noris's wells.
- **The Measure's weighing** confessed or hidden.

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The eastern kings (`eastern_kings.md`) | the roads, charters, rivalry, lean and the blocs as today; the Caravan War; the King of the East; the unified East; `zin_east_lid_well` (shared with Noris's plan) |
| Noris's plan (approved) | *Lid a Well* gives Noris a claim and *Break the Lid*; *Sap the Channels* against Noris's channel states; the Road-Oath's answer; Noris's High King makes Stabilo a client only |
| The first-day wars | *The War of the Seven Wells* reads the start war; *A New Contract* is Stabilo's side of the treaty |
| The Deliverer's friends (Afrit spec) | the temples' loans and footholds; the kneeling by debt; Stravio as the King's eastern seat (CP 17 to CP 25) |
| Realm life | the Granary House match; the Measure-Holder's yearly election |
| World activity | the rivalries of §8; CP 14, 17, 25; CP 34 and Noris's proposed CP 49 (the Lamp's Heirs) |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named, except where a row says it is dropped. Three old keys are renamed in the plan: `loans_to_the_kings` is `loans_to_kings`, `collect_the_debts` is `collect`, and `treasurer_of_the_east` is `the_treasurer_of_the_east`.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_afrit_refused_east` | `the_hills_refuse` (The Hills Refuse); moved from the cut *The Free Crowns' Purse*; the Afrit spec's own refusal event still sets it for a court that refuses there, and the old purse idea and lead effect have no place in the plan | the Afrit and eastern-kings rules (a refuser's faction is shunned; the coalition breaks and the refusers choose), the achievements, Noris's tree and the regional and shared East trees |
| `zin_east_companies_with_einar` | no focus (dropped) | the Einar spec's Call the Stranded Armies, the faction rules, the achievements, Noris's tree and the shared East tree: the old *Companies for the Stranger* is cut, and the plan's rule bars naming Einar before `zin_einar_named`; the East's Einar event (`zin_east.46`) still sets the flag for Stabilo when the court sends its companies, so the readers keep working |
| `zin_east_courts_stabilo` | `stabilo_pact` (The Bronze Ox) | the East's decisions and category (the courts that lean to Stabilo) |
| `zin_east_pledged` | `the_treasurer_of_the_east` (The Treasurer of the East) | the Afrit spec (a pledged court at footholds 3 or more is an eastern candidate), the kneel bias (+100), Noris's tree and the regional and shared East trees |
| `zin_east_wells_unlocked` | `the_sand_road` (The Sand Road); moved from the cut *Desert Patrols*, a step of the Sand Road's charter | the dig-wells decision and the East's category, Noris's tree and the regional and shared East trees |
| `zin_stabilo_audit` | `temple_accounts` (The Temple Accounts); moved from the cut *Audit the Temples*, which the plan merges into the pair of temple steps | the temples' loan: with the flag a court accepts the loan at no cost (the eastern-kings spec and the East event) |
| `zin_stabilo_collect` | `collect` (The Collectors) | the Ledger's *Call In a Debt* decision |
| `zin_stabilo_envoys` | `stabilo_pact` (The Bronze Ox); moved from the cut *Envoys of the Pact*, as the bloc's decisions open there | the court-gifts decision (`zin_east_court_gifts`) |
| `zin_stabilo_ledger_open` | `ledger_of_the_east` (The Ledger of the East) | the Ledger's decisions and category, the shared East trigger and the East events |
| `zin_stabilo_loans_to_kings` | `loans_to_kings` (Loans to Kings) | the Ledger's great-loan decision |
| `zin_stabilo_open_pact` | `the_ox_grows` (The Ox Grows); moved from the cut *Open the Pact* | the invite-to-league decision (a court at lean -50 or lower is asked into the Bronze Ox) |
| `zin_stabilo_pact_under_prince` | no focus (dropped) | the offer-protection decision (`zin_east_offer_protection`): the plan has an elected Measure-Holder and no prince, so the pact under a prince is the Prince of All Roads route; the decision still opens through `zin_stabilo_route_empire`, and the build removes the dead check |
| `zin_stabilo_rival_banks` | `rivals_of_the_temple_banks` (Rivals of the Temple Banks) | the kneel bias (a debt of 30 or more counts -20 instead of -10) |
| `zin_stabilo_route_empire` | `prince_of_all_roads` (The Prince of All Roads) | the offer-protection decision and the kneel bias (-50 on a unification route) |
| `zin_stabilo_route_free` | `the_hills_refuse` (The Hills Refuse); moved from the cut *Paymaster of the Free Crowns*, the refusal route's old name | the kneel bias and the eastern-kings spec's resist rule (-100) |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *When the King Falls*, *The Hills Stand* or *One East by Contract* end the Fourth Age tree; at the age turn (`zin_pp_fifth_age`) a hidden event loads `stabilo_fifth` (`load_focus_tree`, `keep_completed = no`; history carried by flags). Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **I. The King's Debt** (historical, after CP 25): the Kingdom's purse is empty and Stabilo holds its notes; it presses the governors for payment, buys their states, or forgives the debt for a seat at their tables.
- **II. The Lamp's Heirs** (F07, 4A 1763 to 1768): the race with Noris for the Kingdom of Light's lands: governorates bought or won (no larger than half the attacker); Stravio taken by the league (the historical answer) or lost to Noris; the knelt courts' notes called in.
- **III. The Compact Crowned or the League Kept** (the 1770s): the Hall of Scales votes on a crown (Stabilo with Oreton, Furro, Olor, Drak and Stravio); Oreton keeps its walls on the historical course and the vote fails (question 1).
- **IV. Drak Free or Bound:** the collar's debt paid by the Caravan War's spoils, or broken in a forge-rising.
- **V. The Thunder Salt** (F18): Stabilo could not find it; it buys the secret or steals it from Noris (operations), and the alum and sulphur roads are embargoed.
- **VI. The Prince of All Roads** (the unification route): vassals by contract across the East, never by conquest of Noris's basin.
- **Other endings:** under the Ashen Throne the Kingdom of Light lives and Stabilo stays its purse; it buys its freedom or stays the Treasurer.

## 11. Hooks into the peoples' systems

Stabilo's people is men: **Courts and Fealty** (`men.md`), the crowns core read as a league of cities (the Hall of Scales in place of the Great Court). Its companies are the **companies** variant's cousins (Buldor's Book of Contracts), not its own.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_add_fealty` | the Measure weighs true (+5); a false weighing found out (−15) |
| `zin_pp_men_homage_open` | not used: the Ledger replaces homage |
| `zin_pp_border_war` | *By the Ox* (holding a lid) |

**Request to the peoples' lane:** for a league realm (Stabilo), the men's fealty should read the Measure, so that a false weighing found out is also the lords' broken faith.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: the War of the Seven Wells, the Hall of Scales, the Ledger, the Southern Roads, the Bronze Ox, *A New Contract* (within one to three years), the Measure, the temple accounts' *The Cheaper Credit*, the Granary Match, the companies, the coalition's money (CP 14), then the Question with *The Treasurer of the East* (kneeling by debt at CP 17) and the Caravan War's blocks.
  - Never takes: *By the Ox*, *Hide the Weighing* twice, *The Hills Refuse* (unless footholds are 0), *The Prince of All Roads* (except under the UNITE rule).
- **Lids and sabotage:** *Lid a Well* only under the free course, in the Hall of the Ox range, with Noris weaker; *Sap the Channels* only at war with Noris.
- **The Ledger:** as the current spec; *Call In a Debt* when political power is low; never repudiates.
- **The Hall:** the AI keeps the balance between −0.6 and +0.6; confesses a false weighing.
- **Fifth Age:** the King's Debt pressed; Stravio taken; the crown vote fails under HISTORICAL; the salt bought.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL, at war with Noris | the wells war, the Hall and the Ledger first |
| S2 the contract | the war at one year | *A New Contract* |
| S3 free, the ox | balance +0.7, Noris weaker | *By the Ox*, *Lid a Well* |
| S4 a false weighing | the Measure 40 at the new year | confessed |
| S5 the Question, hist | `zin_afrit_king_of_east`, footholds 3 | the Treasurer of the East |
| S6 the Question, refuser | footholds 0, Measure-houses lead | the Hills Refuse |
| S7 Fifth Age, the debt | CP 25 passed | the King's Debt pressed |
| S8 Fifth Age, the crown vote | 4A 1772 | the vote fails |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key.

### W. The War of the Seven Wells

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_war_of_the_seven_wells | The Sanctity of a Contract (new) | — ; available: at war with Noris | 14 | Event chain *The Wells Bought* (2 events): the contracts of the drought years and the lids sealed with the ox. Unlocks *Lid a Well* (section 15.1). | event, unlock |
| sap_the_channels | Sap the Channels (new) | the_war_of_the_seven_wells | 35 | Unlocks *Sap the Channels* (an operation against Noris's channel states: a Noris well dry for a season; Noris's *Guard the Channels* counters it). | unlock |
| arms_from_castronuro | Arms From Castronuro (new) | the_war_of_the_seven_wells | 35 | Drak's forge-houses arm the league: 1,000 arms at the collar's cost price (Drak's debt +5). | diplomacy |
| a_new_contract | A New Contract (new) | the_war_of_the_seven_wells; excl by_the_ox | 35 | Peace event to Noris: the wells opened to all caravans under a contract that pays water-money to the league for ten years (tribute); the Measure +10. Historical. | diplomacy |
| by_the_ox | By the Ox (new) | the_war_of_the_seven_wells; excl a_new_contract | 35 | Border wars to hold the Saab-Biir's lids (`zin_pp_border_war`); each lid held keeps a well lidded (Noris's cause stands). Player-only. Balance +0.15. | map |

### H. The Hall of Scales

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_merchant_houses | The Hall of Scales (renamed) | — | 35 | Opens the balance of power *The Hall of Scales* (`set_power_balance`, +0.15) and its category. | mechanic |
| the_measure | The Measure (new) | the_merchant_houses | 35 | Opens the yearly Weighing (section 5.1). | mechanic |
| the_measure_holders_year | The Measure-Holder's Year (new) | the_merchant_houses | 35 | Event chain *The Election* (2 events): the yearly election by the balance's side is set; each side names its houses' candidate. | identity, event |
| the_league_votes | The League Votes (new) | the_measure \| the_measure_holders_year | 35 | Unlocks the Hall's votes (section 15.2). | unlock |
| oretons_walls | Oreton's Walls (new) | the_league_votes | 35 | Event with Oreton: a treaty that leaves its walls its own (Oreton votes with Stabilo on levies) or pressure (Oreton votes against; the league's crown vote harder). | diplomacy |
| furros_free_scale | Furro's Free Scale (new) | the_league_votes | 35 | Event with Furro: its free scale and its sea kept (a naval pact; Furro's fleet answers the league) or taxed (income; Furro's vote lost). | diplomacy |
| olors_loans | Olor's Loans (new) | the_league_votes | 35 | Olor's houses lend through the Ledger (the Ledger's loans 25% cheaper) or keep their own book (Olor's vote kept). | diplomacy, unlock |
| the_compact_proposed | The Compact Proposed (new) | oretons_walls \| furros_free_scale \| olors_loans | 70 | The first vote on a crown: it fails or passes by the cities' weights; passing opens the Fifth Age's *Compact Crowned* early (the formable's conditions). | identity, diplomacy |

### L. The Ledger of the East

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| ledger_of_the_east | The Ledger of the East | — | 35 | Opens the Ledger's decisions (exists). | unlock |
| loans_to_kings | Loans to Kings | ledger_of_the_east | 35 | `zin_stabilo_loans_to_kings`: the great loan opened. | unlock |
| collect | The Collectors | ledger_of_the_east | 35 | `zin_stabilo_collect`: *Call In a Debt* opened. | unlock |
| the_debt_outlives_a_king | The Debt Outlives a King (new) | loans_to_kings \| collect | 35 | The rule of section 5.3: a dead king's debt stays; repudiation is a default with a claim on a road state (with a peace gate). | mechanic, map |
| rivals_of_the_temple_banks | Rivals of the Temple Banks | the_debt_outlives_a_king | 35 | Kneel bias −20 for courts deep in Stabilo's debt; the Ledger competes with the temples' loans (the debtor may borrow from Plaventa instead). | mechanic |

### R. The Southern Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_southern_roads | The Southern Roads | — | 35 | Opens the road decisions (exists). | unlock |
| the_gold_road | The Gold Road's Charter | the_southern_roads | 35 | The Gold Road's charter held (exists) and *Send a Great Caravan* opened. | unlock |
| the_sand_road | The Sand Road | the_southern_roads | 35 | The Sand Road's charter race opened. | unlock |
| undercut_the_salt_road | Undercut the Salt Road (new) | the_gold_road | 35 | Unlocks *Undercut a Caravan* on the Salt Road (Noris's influence −; rivalry +). | unlock |
| the_road_oath_answered | The Road-Oath Answered (new) | the_sand_road \| undercut_the_salt_road | 35 | Noris's *Offer the Road-Oath* answered by this tree's event: sworn (rivalry −30; both incomes +) or refused. | diplomacy |
| plaventa_on_the_roads | Plaventa on the Roads (new) | the_road_oath_answered | 35 | A third charter makes Stabilo *First on the Roads* (rivalry ceiling raised; the Caravan War's gate at 80); one of the three gates to the Question. | mechanic |

### O. The Bronze Ox

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| stabilo_pact | The Bronze Ox | — | 35 | Opens the bloc's decisions (exists). | unlock |
| the_broken_collar | The Broken Collar (new) | stabilo_pact | 35 | Drak's debt as a meter: kept (arms at cost; the forge-rising chain risk) or loosened (debt −20; Drak's loyalty +). | diplomacy, mechanic |
| the_granary_match | The Granary Match (new) | stabilo_pact | 35 | Realm life match with Plutondo's Granary House: Plutondo joins the Bronze Ox on the historical lean (about 4A 1752). | diplomacy |
| the_rolls_of_sorkethia | The Rolls of Sorkethia (new) | stabilo_pact | 35 | Event with Sorkethia: debt-bondage ended in the border hills (Sorkethia's raids stop; the Measure −5; the houses angry) or kept (the bondsmen's raids and refuge go on). | diplomacy, event |
| ostoroths_grain | Ostoroth's Grain (new) | the_granary_match | 35 | A grain treaty with Ostoroth (the price set for five years; Stabilo's stability +) or bought dear. | diplomacy |
| the_ox_grows | The Ox Grows | the_granary_match \| the_rolls_of_sorkethia | 70 | The Bronze Ox's faction goal set (`add_faction_goal`: the roads' charters held); one of the three gates to the Question. | diplomacy |

### C. The Shield-Companies

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| shield_companies | The Shield-Companies | — | 35 | Unlocks *Hire a Company* (two divisions for a year, paid in political power and arms). | unlock |
| hesmar_riders | Hesmar Riders | shield_companies | 35 | Unlocks *Hire Hesmar Clans* (cavalry for a season; the Hesmar's raid on Stabilo's own roads less likely). | unlock |
| the_engine_crews | The Engine Crews (new; merges the siege steps) | shield_companies | 35 | Unlocks the MIO *The Wall-Engine Masters* (siege engines and crossbows). | unlock |
| the_war_levy | The War-Levy | hesmar_riders \| the_engine_crews | 35 | *Ask the Hall for a War-Levy* at the Scales Level range's ease even in the Measure's Hall. | unlock |
| the_hired_host | The Hired Host | the_war_levy; available: the War of the Last Crowns or a Caravan War | 35 | Every company hired at half price for a year. | mechanic |

### T. The Temple Accounts

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| temple_accounts | The Temple Accounts | — | 35 | Event *The Cheaper Credit*: the counting-houses' debt to the temples shown. | event |
| the_cheaper_credit | The Cheaper Credit | temple_accounts; excl the_temple_banks_rivalled | 35 | Unlocks *Borrow From the Temples* (political power and factories now; footholds +1; balance −0.05). | unlock |
| the_temple_banks_rivalled | The Temple Banks Rivalled | temple_accounts; excl the_cheaper_credit | 35 | The houses pay the temples down: footholds −1 each year for three years; balance +0.10. | mechanic |
| the_white_physician | The White Physician | the_cheaper_credit \| the_temple_banks_rivalled | 35 | Event: the plague year of 3A 1140 remembered; the Faith's claim on him accepted (footholds +1; the debtors +0.10) or disputed (the Measure-houses +0.10). | event |
| buy_back_stravio | Buy Back Stravio (new) | the_white_physician | 70 | Unlocks *Ask the Hall to Buy Back Stravio* (section 15.2): the league's vote; passing buys Stravio's two states from the temple-bank (a transfer; before CP 17 only). | map, unlock |

### Q. The Question of the East

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| question_of_the_east | The Question of the East | plaventa_on_the_roads \| the_ox_grows \| the_compact_proposed | 35 | Opens the three routes. | unlock |
| the_treasurer_of_the_east | The Treasurer of the East | question_of_the_east; excl the other two | 35 | Route (historical): kneel by debt. | identity |
| kneel_by_debt | Kneel by Debt | the_treasurer_of_the_east | 35 | Stabilo a client of the Dominion of the East (`zin_autonomy_eastern_client`); leaves the Upturned Diadem's reach. | map, identity |
| the_kings_purse | The King's Purse | kneel_by_debt | 70 | Identity: the cosmetic *The Treasurer of the East*; the Kingdom's eastern taxes pass through Plaventa (income); the King's notes held. | identity |
| money_for_the_coalition | Money for the Coalition | the_treasurer_of_the_east | 35 | The coalition's crossing (CP 14) paid: Stabilo's lean in the coalition's courts +. | diplomacy |
| the_caravan_war_as_client | Against the Refusers | the_kings_purse | 35 | War goals on Noris's Salt Road states in the Caravan War (block X opens). | map |
| when_the_king_falls | When the King Falls | the_kings_purse; available: CP 25 | 35 | The King's Debt (Fifth Age I) opens. | identity |
| the_hills_refuse | The Hills Refuse | question_of_the_east; excl the other two | 35 | Route: refuse the King; the Hall's levy binds Stabilo to defend the hills. | identity |
| close_the_faiths_houses | Close the Faith's Houses | the_hills_refuse | 35 | Footholds to 0; the temples' pledges called (the crisis of the Pledged Hall at once). | mechanic |
| beside_the_diadem | Beside the Diadem | close_the_faiths_houses | 35 | A defensive pact with the Upturned Diadem's First (Noris, historically) without joining it; rivalry −20. | diplomacy |
| the_hills_stand | The Hills Stand | beside_the_diadem; available: CP 25 | 35 | The Lamp's Heirs (Fifth Age II) opens as a refuser. | identity |
| prince_of_all_roads | The Prince of All Roads | question_of_the_east; excl the other two | 35 | Route: unification by contract. | identity |
| vassals_by_contract | Vassals by Contract | prince_of_all_roads | 70 | Unlocks *Offer Vassalage for the Debt* (a court at debt 80 or more becomes a subject in place of payment). | map, unlock |
| every_road_chartered | Every Road Chartered | prince_of_all_roads | 70 | Claims on every road state held by a court in default. | map |
| the_prince_crowned | The Prince Crowned | vassals_by_contract \| every_road_chartered | 70 | Identity: the Measure-Holder made Prince of All Roads (government change: the elected year ends; a prince for life). | identity |
| one_east_by_contract | One East by Contract | the_prince_crowned | 105 | `zin_east_united` by contract; Noris a client only if it is in default (never by conquest of the basin, the lead's ruling). | identity, map |
| the_kings_notes | The King's Notes | kneel_by_debt | 35 | The notes of the King's eastern debts held at Plaventa (a flag the Fifth Age's King's Debt reads). | event |
| the_debtors_rise | The Debtors Rise | the_hills_refuse | 35 | The temples' debtors in the Hall rise against the refusal: a crisis event (the Measure-Holder holds the Hall, or a debtor's candidate is elected). | event |

### X. Wars of the Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| close_the_roads_to_noris | Close the Roads to Noris | the_caravan_war_as_client \| the_hired_host | 35 | Noris's caravans barred from Stabilo's roads; the Caravan War's gate. | diplomacy |
| seize_the_salt_road | Seize the Salt Road | close_the_roads_to_noris | 35 | War goals on the Salt Road's states. | map |
| the_caravan_peace | The Caravan Peace | seize_the_salt_road | 35 | The peace weighed at Taqqal (Noris's plan's rule). | diplomacy, map |
| the_companies_home | The Companies Home | the_caravan_peace | 35 | The companies paid off; the Measure +5. | mechanic |

**Total:** 5 (W) + 8 (H) + 5 (L) + 6 (R) + 6 (O) + 5 (C) + 5 (T) + 18 (Q) + 4 (X) = **62** focuses against 111.

**Why this size:** the cuts are the houses' political-power steps, the roads' buildings, the companies' experience steps and the duplicated route steps. The tree gains the Measure and the Hall of Scales (its own mechanics), the league's three cities as votes, the wells war, Noris's two needs, Sorkethia's Rolls, and Stravio's purchase.

## 14. The Fifth Age tree (`stabilo_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_kings_debt | The King's Debt | when_the_king_falls; branch I | 35 | Opens the category *The King's Debt* (press a governor, buy a governorate's state, forgive for a seat). | unlock |
| buy_a_governorate | Buy a Governorate | the_kings_debt | 70 | A governor's state bought for the notes (a transfer, no war). | map |
| the_lamps_heirs | The Lamp's Heirs | the_kings_debt \| the_hills_stand; branch II | 35 | Opens war goals on the governorates (no larger than half Stabilo). | map, unlock |
| stravio_taken | Stravio Taken | the_lamps_heirs | 70 | War goal on Stravio (the see), the historical answer; the deeds kept (every debtor's leverage) or burned. | map |
| the_notes_called | The Notes Called | the_lamps_heirs | 35 | The knelt courts' notes called in: their lean, or their road states with a peace gate. | map, diplomacy |
| the_crown_vote | The Crown Vote | the_compact_proposed \| the_lamps_heirs; branch III; available: 4A 1770 | 35 | The Hall votes on the crown; on the historical course Oreton keeps its walls and the vote fails. | identity |
| the_compact_crowned | The Compact Crowned | the_crown_vote; available: the vote passed | 105 | Unlocks the formable *Crown the Compact* (Stabilo with Oreton, Furro, Olor, Drak and Stravio as one realm). | identity, unlock |
| the_league_kept | The League Kept | the_crown_vote; available: the vote failed | 35 | The league of free cities kept: the Hall's votes for every war from now; the Measure +10. | identity |
| drak_free_or_bound | Drak Free or Bound | the_kings_debt \| the_lamps_heirs | 35 | Drak's collar: paid by the Caravan War's spoils (Drak released from subjecthood as a free ally) or kept (the forge-rising's risk). | map |
| the_thunder_salt_bought | The Thunder Salt Bought | — ; available: date > 1794.6.1 and Noris has the salt | 35 | Unlocks *Buy the Salt* (from Noris or its buyer) and *Steal the Salt* (an operation); the alum and sulphur roads embargoed against Stabilo (a toll and trade fight). | unlock |
| the_measure_in_the_new_age | The Measure in a New Age | the_league_kept \| the_compact_crowned | 35 | The Weighing's thresholds reset for the age; a true weighing for ten years running makes Plaventa the treaty-bank of the East (every court's loans at Stabilo first). | mechanic |
| the_purse_of_the_lamp | The Purse of the Lamp | — (conditional: the Ashen Throne) | 35 | Stabilo stays the Kingdom's purse or buys its freedom (a decision with a great price). | identity |
| the_prince_of_the_east | The Prince of the East | one_east_by_contract; branch VI | 105 | One King in the East's crown by contract (ending 7's identity, the lead's ruling: Noris a client only). | identity |

13 focuses.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. Existing decisions keep their ids and costs unless stated.

### 15.1 The wells and the channels (new; Noris's needs)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_stabilo_lid_well` Lid a Well at [state] | the_war_of_the_seven_wells | a well state Stabilo owns or holds by contract; not `zin_well_lidded` | 50 PP | `zin_east_lid_well`: the well lidded (Stabilo's armies' supply +30% there; water sold by the jar: income); Noris gains a claim and *Break the Lid* (Noris's Oath of the Wells); the Measure −5 if lidded by force rather than contract | 180 d per state | free course, Hall of the Ox, Noris weaker |
| `zin_stabilo_sap_channels` Sap the Channels | sap_the_channels | at war with Noris; a Noris channel state bordering Stabilo's | 35 PP, 1,000 manpower | the target's well dry for 120 days (`zin_well_dry`); Noris's *Guard the Channels* halves the chance | 120 d per state | at war with Noris |

### 15.2 The Hall of Scales and the Measure (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_stabilo_ask_levy` Ask the Hall for a War-Levy | the_league_votes | a war that the Hall may vote on | 50 PP | the vote: two of the three cities (weights by the balance and the cities' treaties); passed: the league's levy (manpower and arms) for a year; failed: the balance −0.10 | 365 d | at war |
| `zin_stabilo_ask_stravio` Ask the Hall to Buy Back Stravio | buy_back_stravio | before CP 17; the temple-bank holds Stravio | 300 PP | the vote; passed: Stravio's two states bought (a transfer); failed: the debtors +0.10 | 730 d | in the Measure's Hall |
| `zin_stabilo_confess` Confess the Weighing | the_measure | the Measure weighed false this year | none | as section 5.1 (confess) | yearly | always |
| `zin_stabilo_hide` Hide the Weighing | the_measure | the Measure weighed false this year | none | as section 5.1 (hide) | yearly | never twice |

### 15.3 The companies and the Ledger (additions)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_stabilo_hire_company` Hire a Company | shield_companies | — | 75 PP, 500 arms | two company divisions for 365 days | 180 d | at war |
| `zin_stabilo_hire_hesmar` Hire Hesmar Clans | hesmar_riders | the Hesmar exist | 50 PP | cavalry for 180 days; the Hesmar's raids on Stabilo's roads paused | 365 d | at war in the desert |
| `zin_stabilo_vassal_offer` Offer Vassalage for the Debt | vassals_by_contract | a court at debt ≥ 80 | 50 PP | event: the court becomes a subject in place of payment (debt to 0) or defaults | 365 d per court | Prince route |
| `zin_stabilo_borrow_temples` Borrow From the Temples | the_cheaper_credit | — | footholds +1 | 150 PP and a factory's output for a year | 365 d | when PP < 50 |

### 15.4 Missions

| Mission | Unlocked by | Duration | Success | Failure |
| --- | --- | --- | --- | --- |
| The Contract Kept | a_new_contract | 1,825 d | water-money paid every year: the Measure +10 | a lid broken without cause: the Measure −10 |
| The Collar's Price | the_broken_collar (kept) | 730 d | Drak's arms delivered at cost: income | the forge-rising chain begins |

### 15.5 The Fifth Age categories (proposed)

- **The King's Debt:** *Press a Governor*, *Buy a Governorate's State*, *Forgive for a Seat*.
- **The Lamp's Heirs:** *Take [governorate]*, *Call In the Notes*.
- **The Compact:** *Ask the Hall for a Crown*; *Crown the Compact* (formable: Oreton, Furro and Olor's votes, Drak and Stravio held; 150 PP; the cosmetic tag, flag and title).
- **The Thunder Salt:** *Buy the Salt*, *Steal the Salt*.

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions, missions and MIOs unlocked |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Wells War (W) | 5 | 100% | 0 | 0 | n border wars | 0 | 0 | 2 + 1 mission |
| R2 the Hall of Scales (H) | 8 | 100% | 0 | 0 | 0 | 0 | 2 (the election; the Compact proposed) | 4 + the balance |
| R3 the Ledger (L) | 5 | 100% | n (defaulters' road states) | 0 | 0 | 0 | 0 | the existing set |
| R4 the Southern Roads (R) | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| R5 the Bronze Ox (O) | 6 | 100% | 0 | 0 | 0 | Plutondo (bloc); Drak kept or freed | 0 | 1 mission |
| R6 the Companies (C) | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 3 (1 MIO) |
| R7 the Temple Accounts (T) | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 2; Stravio bought (2 states) |
| R8 the Question (Q) | 18 | 100% | n | 0 | n | n (vassals by contract) | 5 (the Treasurer; the refusal; the Prince; One East; the notes) | 1 |
| R9 Wars of the Roads (X) | 4 | 100% | 0 | 0 | 1 (the Salt Road) | 0 | 0 | 0 |
| Fifth Age | 13 | 100% | 0 | 0 | n (governorates; Stravio) | n | 4 (the Compact; the League; the purse; the Prince) | 6 |

**How the meters drive play:** debt decides income, lean, kneeling and the vassals; the Measure decides the league's faith in itself and the cities' loyalty; the Hall decides the votes, the succession and the two crises; the roads decide the charters and the Caravan War.

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| H The Hall of Scales | 0 to 7 | 0 to 4 | root at 3; the three cities on row 3 |
| W The Wells War | 9 to 13 | 0 to 2 | root at 11 |
| L The Ledger | 15 to 18 | 0 to 3 | root at 16 |
| R The Southern Roads | 20 to 24 | 0 to 4 | root at 22 |
| O The Bronze Ox | 26 to 31 | 0 to 3 | root at 28 |
| T The Temple Accounts | 33 to 37 | 0 to 3 | root at 35 |
| C The Companies | 39 to 41 | 0 to 3 | one lane with a fork |
| Q The Question | 6 to 30 | 6 to 12 | the root centred at 18 under the three gates; the routes at 6 to 12, 14 to 20 and 22 to 30 |
| X Wars of the Roads | 33 to 37 | 6 to 9 | under the temples |

- **Width:** 42 columns (x 0 to 41). **Depth:** 13 rows.
- **Fifth Age tree:** the King's Debt and the Heirs at the centre; the crown vote on one side; the salt and Drak on the other.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| the Merchant Houses' house steps (the Prince's house, the old houses of Azano and Shindor, the Guild of Scales' political-power steps) | replaced by the Hall of Scales, the Measure and the election | roster v2's elected Measure-Holder; the house names clash with realms |
| the Ledger's meter-only steps | merged into the five kept steps | meter only |
| the Southern Roads' building and income steps | cut; the income stays in the road mechanic | buildings only |
| the Shield-Companies' experience and doctrine steps | merged into the companies' decisions and the MIO | experience only |
| the temple accounts' duplicates | merged into the pair and its follow-ups | duplicates |
| the duplicated steps of the three routes | merged into the routes' kept steps | duplicates |
| Kept and reworked | the Ledger, the Bronze Ox, the roads' charters, the Question and its three routes, the Caravan War | each now carries a real reward |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| A Debt Outlives a King | Collect a debt from a court whose king died owing it | *Call In a Debt* paid after the debtor's ruler changed | medium |
| The Measure True | Reach 1760 with the Measure weighed true every year | no false weighing | very hard |
| Stravio Bought | Buy back Stravio by the Hall's vote before CP 17 | the transfer by vote | hard |
| The Contract Kept | Keep the water-money contract on the Seven Wells for five years | the mission | medium |
| The Hills Refuse | Refuse the King of the East with the temples' pledges called and the Hall held | the refusal route; no debtor's candidate elected | hard |
| The Compact Crowned | Crown the Compact with Oreton's vote | the formable | very hard |
| One East by Contract | Unite the East without a war on Noris's basin | `zin_east_united` by the Prince route; no war with Noris | very hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took both recommendations as lead decisions, which go to the owner for his review; each stays proposed until he answers. The two courtiers are renamed in the character data: Lord Arcar Velmio and Captain-General Tavro Calendo (proposed).

1. **Does the Hall of Scales crown the Compact on the historical course in the 1770s?** **Lead decision (recommended):** no. Oreton keeps its walls, the vote fails, and the league stays a league of free cities; the crown is the player's.
2. **On the historical course, does Stabilo buy Stravio back before CP 17, or does the temple-bank keep it as the King's eastern seat?** **Lead decision (recommended):** the temple-bank keeps it (as the East's file says: Stravio becomes the Kingdom's eastern seat at CP 17). Stabilo's league takes it in the Lamp's Heirs after CP 25.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for about 25 new Fourth Age focuses (and the renamed ones where the old icon no longer fits) and 13 Fifth Age focuses. Motifs: the bronze ox; the false ox of lead; the Measure on its scale; forty towers on one hill; a sealed lid; a sapper's spade at a channel shaft; a broken collar; the Granary House; a bondsman's roll; a pledge-deed; the King's notes; a crown of three city gates.
- **Decision icons:** about 18 new; category icons for *The Hall of Scales*, *The King's Debt*, *The Lamp's Heirs* and *The Compact*.
- **Balance of power:** the Measure-houses and the Debtors side icons and the five range icons.
- **MIO emblem:** *The Wall-Engine Masters*.
- **Event pictures:** The Wells Bought, The Weighing (true and false), The Election, Oreton's Walls, Furro's Free Scale, The Rolls of Sorkethia, The White Physician, The Hall Votes on Stravio, The King's Purse, The Debtors Rise, The King's Debt, The Crown Vote.
- **Flags:** the Treasurer of the East, the Prince of All Roads, the Compact Crowned (checked against the flags lane's families).
- **Portraits** (men drawn directly, answer 285): the Measure-Holder Trovio Brancon if the joint apply keeps him; the two election candidates.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs]: `set_power_balance`, `add_power_balance_value`, `start_border_war`, `transfer_state` (Stravio bought), `add_state_claim`, operations, `add_faction_goal`, `set_cosmetic_tag`, `load_focus_tree`, MIOs, missions.
- [vanilla-confirmed 1.19.4.1]: balance of power (`common/bop/SWI.txt`); `load_focus_tree` (`events/LAR_Spain.txt`); formables (`form_scandinavia`).
- [unverified]: a yearly government change (the elected year) shown by a yearly event that replaces the leader (realm life's elective custom, if it carries yearly terms).

**Gate change:** as in Aenor's plan §22. Add `stabilo` and `stabilo_fifth` to `data/focus_substance.json` in the same change.

**Coordination:**
- The eastern kings mechanic: `zin_east_lid_well` and the wells' flags (shared with Noris's plan); the seat Plaventa in place of Postondoroth (the fallback rule removed); the Measure and the Hall's votes.
- Noris's plan: *Lid a Well* and *Sap the Channels* as specified here, matching Noris's *Break the Lid* and *Guard the Channels*.
- The characters lane: today's court names Prince Pleron Tablo, Lord Arcar Azano (Azano is a realm under roster v2) and Captain-General Hardfic Shindor (Shindor's pilgrim ships are of the Lands of the Sun, and Hardfich is a realm); roster v2's T3 makes the ruler the Measure-Holder Trovio Brancon. The two courtiers' names should change, with plain fantasy names and no glosses.

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the balance of power and the MIO: `hoi4.system_inspect`; the operation: `hoi4.system_inspect` with `kind: operation`.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/stabilo_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/stabilo.md`;
  - sections 5.1 and 5.2 become `docs/specs/04_mechanics/stabilo_measure.md`; section 5.3 stays in the tree spec;
  - the eastern kings mechanic's changes go into `eastern_kings.md` with Noris's;
  - section 14 and section 15.5 become `docs/specs/05_focus_trees/major/stabilo_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275);
  - section 11's request goes to the peoples' lane (`men.md`).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Zol. Promotion to the specs above follows the build.

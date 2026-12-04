# Aenor: the focus-tree rework (plan)

**Status:** proposed plan, 27 November 2026, by the improvement-loop planner. It is plan-only: no gameplay file was edited. By owner answer 286 the lead approves design plans against the owner's answers. The parent writes this text to `docs/plans/aenor_rework/plan.md`. Every new lore element is marked *proposed*. The hidden figure is Einar. No player-facing text names Einar before `zin_einar_named`, and none names Afrit before `zin_afrit_revealed`.

**Rules applied:** owner answers 273 to 275 (every focus does something real; size is never a goal; many ways to expand; a Fifth Age to 1800; a system for every people), 284 (not every conflict is a war; use the whole range of HOI4 features; give realms unique mechanics), 286 (the lead approves plans) and 287 (achievements are redesigned around real deeds, and focus badges are paused until the reworked trees exist). The lead's substance targets also apply: the strict reading of substance, counts per route, decisions specified in this plan, and hooks into the peoples' lane.

**MCP baseline (read-only, taken this session):**
- `hoi4.focus_inspect` on `common/national_focus/zin_aenor.txt` (revision `82c3da8a…`): 130 focuses, 41 by 16, verdict pass, score 100. It reports one warning, `FOCUS_LAYOUT_LINEAR_DETOUR` on `royal_almoners` to `kings_own_counsel`, which this plan removes.
- `hoi4.focus_render`: layout hash `f1e7580…`, the same verdict.
- `hoi4.system_inspect` audits of what the mod already has:
  - balance of power: 1, the inert `zin_court_balance`;
  - special projects: 43 (the `zin_spells` frame);
  - MIOs: 21 (the generic `zin_workshop_*`);
  - raids: 4 (`zin_night_raids`);
  - operations: 88.
- The weighted routes are not audited here. They go to `hoi4_ai_probability_auditor` under the scenarios in section 12.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Aenor is the richest and most populous realm of men (about 46 million people). It is whole on the map and leads the Oath of Parim, a faction of free realms of men and of the peoples who are not men. The whole is a gilded shell:

- **The union is held by spectacle.** The Gilt starts at 80 and falls each month.
- **Four old crowns were folded for debt between 4A 1736 and 1740** (K180, proposed). Their seats are lapsed: Aenor holds no core there.
- **The Great Sale (proposed) left rootless seats.** The march forts have not been paid for four years.
- **Two border lands are pledged to neighbours:** Naizim to Konori and Gaeletanon to Dovhrim (proposed).
- **Six treaty lands may hold no host.** One of them, under the Lamp's Peace, is Parim's own lake shore.
- **The temples govern behind the throne:** Temple Favour starts at 65, and the King's death clock runs unseen toward 4A 1755.
- **The Golden Cause is ornament,** and Parim laughs at Mirolon's warnings.
- **Old grudges wait outside:** the West (the crown port and Corogon), the North (the toll of 1716) and Arcedor's Prince Eronel.

Aurevan wants Aenor to break into many small crowns so that he can unite men himself (owner K138). On the historical path it breaks.

### The big choices

1. **How the King holds the union:** by Gold, by Law or by Iron. This is a living balance of power (section 5.1), not a one-time flag.
2. **Whom the crown trusts:** the temples (the court kneels, which leads to annexation or the viceroy's client road) or its own counsel (the plot exposed and the Lamp's Peace lifted).
3. **Whether Aenor looks outward:** by redeeming or seizing the pledges, settling the Lororotume waste, holding the Wall and Kingson, the strait and Fotan, the far shore (the Kin-Oath or the Claims of Discovery) and the South (Mirolon and Herez).
4. **Who rules after the King, and how the realms of men are united again:**
   - by Einar: realm by realm by trust, by the sword where he must, and at one great moot (owner K138);
   - by the Second Mantling: each old crown won back by its own law, which is Aenor's unique mechanic (section 5.2);
   - by consent: the Oath of Equals;
   - by force: Iron and the Captains;
   - or under the Lamp, as the Gilded Viceroy.

Every route ends in a map change, a union, a new government or a formable. Plain numbers ride only on the side.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Aenor is an artificial union of six old crowns, like Germany under Bismarck (K123); Parim is Aen's capital, not a crown | established (K123, answers 12 and 59) |
| The six crowns are named Leimon, Arcedor, Eronola, Merandor, Avenora and Torenor; Aenoro is a crown land held directly by Aenor (K128) | established names |
| Each crown's house, law, seat and leaning (the Shares, Shield, Ship, Stone Oath, Bride and Pass laws; the Tide-Moot) | proposed (world bible `middle_lands.md` §3, N) |
| The Golden King Edranel is vain and weak; he dies historically in 1755; Aurevan proclaims the Kingdom of Light | established (K139, K143) |
| Aenor starts whole and breaks in play into very many small realms, and may end as Parim alone | established (K143, K162) |
| The fall's ladder, the Folding, the Great Sale, the Debt Rolls, the pledges and the treaty lands | proposed (K180, lead-accepted working design) |
| Einar unites by trust, by the sword and at one great moot at the Oath-Oak in Selen | established (K138, K143) |
| The orders: the Oak-Sworn, the Knights of the Auric, the Quiet Hand, the Temple Wardens, the Skyblood and the Grey Company | established names (K146, K147) |
| The Golden Cause was sworn when Parim fell; Edranel made himself its master | established (answers 17 and 18) |
| Kingson is an independent ally in the Oath and historically falls to orcs | established (answers 12 and 154); Zarghoroth in 4A 1756 is proposed |
| Mirolon is in the Oath, sworn to watch Volgan | established |
| Nobody holds black powder at the start; it is a late, rare discovery | established (answer 24) |
| Edran's Charter of Free Banners, the Kin-Oath of 2A 560, Estaron, Paleron, Velmeron, the Ash Houses and the Archive of the Charts | proposed (world bible) |
| The Bloody Forest is a wild realm of Zol's beasts, held as Umbravel's subject | established (answers 10 and 127) |
| The Kingdom of Light, the Auric, and what follows after Aurevan (the lamps go out, the faith outlives him, the zealots fight on) | established (K140, K143) |
| The Crown's Hand, the Mantle of Aen, every focus, decision, number and the whole Fifth Age below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance.** A focus counts as substantive only when its main effect is one of these:
  - it changes the map (claims, cores, war goals, border wars, subjects, unions, transfers, settlement, demilitarised zones);
  - it changes diplomacy (factions, faction goals and rules, guarantees, pacts);
  - it unlocks a decision, mission, raid, special project, MIO or intelligence agency that carries real play;
  - it changes identity or government (cosmetic tag, formable, leader, laws, advisors, a new focus tree);
  - it opens a story event chain with consequential choices.

  A meter move counts only where section 4 says how that meter drives play.
- **Peace at the start.** No focus available on 1 Thaw 1748 declares war, except the player-only border wars of the Old Rights, whose AI weight is 0 under HISTORICAL. The world activity rule still binds: no great power may stand on each side before `zin_war_of_last_crowns`.
- **The secret and the stranger's name.** Two-faced names stay: *Son of Ein, Son of Aen* reads *The Hailed King's Claim* before `zin_einar_named`, and the Heir's Mantle texts use scripted localisation on the same flag.
- **The camps are not exclusive with each other.** As today, the historical path passes through several in turn. Each camp's branch carries its ruling-camp condition in `available`.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **The Gilt** (`zin_fall_gilt`) | Which held realms break at each crack (they stay while loyalty + Gilt × 0.5 ≥ 50). The map changes through it. |
| **The Crown's Hand** (new balance of power, section 5.1) | Which hold tools exist and what they cost; its extremes trigger crises (the Pretender earlier, or the Marcher Captains' rising); at the King's death it becomes camp support. |
| **Court corruption** (`zin_court_corruption`) | Court camp support at the succession, Golden Charter access, loyalty drift and Lerendor's strait standing. |
| **Temple Favour** (`zin_council_influence`) | At 70 or more, anti-Council actions are barred and the death clock runs ×1.25. At 35 or less the plot can be exposed. At 50 or more when the Kingdom of Light is proclaimed, the court kneels and is annexed. |
| **Golden Cause strength** (`zin_aenor_lost_cause`) | Gates the Frontier Companies (30), the King's Health (40) and the Shield (60); the Host's support is 0.5 × strength. |
| **Loyalty** (`zin_concord_loyalty`) | The hold rule for held realms and chartered members. |
| **Mantle-right** (new, section 5.2) | At 100 a crown can be taken under the Mantle (a union). It lowers the crown's chance to kneel to the Lamp and to rise as a claimant. |
| **Gold** (`zin_aenor_gold`, 0 to 2,000, start 400) | The custom cost of the Gold and Law tools, the Mantle's laws, the pledges, the captains' rolls and Kingson's watch. |
| **Footholds** (Afrit spec) | When the Lamp may be offered to a realm, and which eastern courts kneel to the King of the East. |
| **West grudge, strait standing, Mirolon's proof** (their own specs) | Whether the Western Crossing sails, whether Lerendor withdraws, whether Parim heeds Mirolon. |

## 5. Aenor's own mechanics

### 5.1 The Crown's Hand (balance of power, replaces the inert `zin_court_balance`) [docs] [vanilla-confirmed: nine files in `common/bop/`]

- **Sides:** the Golden Hand on the left (−1: gold, offices, spectacle) and the Iron Hand on the right (+1: captains, garrisons, the march). The centre range is **the Charters' Rule** (Law).
- **Start and drift:** it starts at −0.30 from history, because the vain King leans to Gold. While *A Vain King* lasts it is pulled slowly toward Gold each week (tuning in script constants).
- **The ways retire:** the hand replaces the fall's flags `zin_fall_way_gold/law/iron` with range triggers (`zin_crown_hand_gold`, `_law`, `_iron`).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Gilded Hand | Gold tools at half price; Law tools closed; Temple Favour +0.5 a month (the Houses lend the money); **crisis:** Arcedor's Pretender rises 180 days earlier |
| −0.60 to −0.20 | The Golden Hand | Gold tools open; Law tools +50% |
| −0.20 to +0.20 | The Charters' Rule | Law tools open (Re-swear, Recall, the redemptions); each crack costs 5 less Gilt; the Mantle's laws cost 25% less |
| +0.20 to +0.60 | The Iron Hand | Iron tools open (the Golden Guard, Strike the Roll, Restore by Force); Law tools +50% |
| ≥ +0.60 | The Iron-Bound Hand | Iron tools at half price; Gold tools closed; each garrison fight adds +5 resistance target to the ring's neighbours; **crisis:** the Marcher Captains rise whenever fewer than two breakaways exist, unless *The Captains' Oath* was taken |

**Pushes:**
- Each Gold tool −0.05.
- Each Law tool 0.05 toward the centre.
- Each Iron tool +0.05.
- Focuses push by 0.10 to 0.20 as tabled.

**End:** at the King's death, or at the Kingdom of Light's proclamation, the balance is removed (`remove_power_balance`). The range it ends in adds to the camps:
- the Gilded or Golden Hand: Court camp +20 or +10;
- the Charters' Rule: Dominions camp +15;
- the Iron or Iron-Bound Hand: Host +10 when the Host is available, otherwise the march leanings grow.

### 5.2 The Mantle of Aen: the Second Mantling (Aenor's unique mechanic, proposed)

**Premise:** at the Mantling the crowns knelt under Aen's cloak and kept their own laws (K68 kept, with the laws proposed). The Folding broke that bargain. To remake Aenor, whoever holds Parim must win each old crown back by that crown's own law. It is not one annex button but seven different ways of union: by grant, by service, by sea, by oath-stone, by marriage, by the pass and its faith, and by moot.

- **The holder:** `global.zin_mantle_holder` is the realm that holds Parim and has taken *The Mantle of Aen*. It may be Aenor, the Host's crowning realm or any successor crown.
- **Mantle-right** (`zin_mantle_right`, country scope on a released old crown, 0 to 100):
  - At 100 the holder may *Take [crown] under the Mantle*: the crown becomes a chartered member with its law as a Free Charter.
  - Above 50 the crown takes the holder's side at the next crack.
  - It lowers the Lamp-offer weight by Mantle-right ÷ 5.
  - It decays by 5 a month while the crown is pledged to the Lamp or at war with the holder's ally.
- **Folded crowns:** while a crown is still folded inside Aenor, its law action re-swears its seat instead: Aenor's core comes back on the seat and its hold is sworn.

| Crown (tag today) | Law | Seat | Starts leaning to | The act (decision) | Price | Right |
| --- | --- | --- | --- | --- | --- | --- |
| Leimon (LEI) | the Shares | Tavunel | the Lamp | *Grant Leimon Its Shares* | one crown-land state given to Leimon's heirs (`transfer_state`), 100 gold | +40 |
| Arcedor (ARO) | the Shield | Rodenel | itself (claimant) | *Owe Arcedor Its Horses*, then mission *The Forty Days* | 1,000 arms, 300 mounts [unverified name], 100 gold; then 40 days of shared war or guard duty | +30 / +40; a war won against a claimant Arcedor Mantles it on capitulation |
| Merandor (new) | the Ship | Calaron | the Heir | *Give Calaron the Western Keys* | the crown port overseas transferred to Merandor, 25 navy experience | +60 |
| Eronola (ERO) | the Stone Oath | Belmora | the Lamp | *Swear on the Giants' Stone* | Hirolon must witness (in the faction, opinion 50 or more, Cairn Accord unbroken); a shared core on the Lororotume waste; 75 political power | +60 |
| Avenora (new) | the Bride | Merezon | the Crown | *Honour the Bride-Contract* | the queen's dower (200 gold) and a claim for Avenora on Safeton's west bank; without a Merez queen, realm life's match with House Merez | +70 |
| Torenor (IFO) | the Pass | Tellaron | the Heir | *Keep the Pass Law* | Paleron held, the Wall Gates open, temples of the Twelve kept, Gaeletanon redeemed; the Gates' tolls go to Torenor (−10 gold a month, permanent) | +60 |
| Aenoro (ORH) | the Tide-Moot | Suvaira | the Heir | *Hear the Tide-Moot* | naval base 3 at Suvaira and five ships in the isle's port; 25 navy experience | +50, or +100 for the Heir |

**The formable, *Proclaim the Second Mantling*** [vanilla-confirmed precedent: `form_scandinavia`, `common/decisions/formable_nation_decisions.txt`]:
- **Needs:** Parim held; at least four of the six crowns Mantled (or owned with Aenor's core); Aenoro Mantled or owned; the realm not a subject.
- **For Aenor:** the Mantled flag and title (question 2); cores on every owned state of a Mantled crown; every crown not yet Mantled gains Mantle-right +25; every free lesser realm of the fall receives *A Charter of Equals* (rejoin with a Free Charter or stay free).
- **For another uniter:** it takes Aenor's name and flag (`set_cosmetic_tag`) and moves its capital to Parim (`set_capital`), with the same effects.

**Presentation:** a compact display attached to the decision category, showing the seven crowns around Parim. Each crown shows its world-bible mark, its standing (folded, crowned, free, Lamp, Heir, claimant or Mantled) and a Mantle-right bar. It is built under `hoi4-scripted-gui`: a concept picture first, MCP renders throughout, generated art only and a static fallback. Several values per target with repeated target selection justify the attached display under the decision skill's presentation hierarchy.

### 5.3 The Treaty Lands (Aenor's demilitarised history, from K180)

Six states carry treaties that forbid any host. Each can be broken (`set_demilitarized_zone = no` [docs]) at its own price:

| Treaty | Land | Price of breaking it |
| --- | --- | --- |
| The Truce of the Remount | Tirizetume | Konori gets a war goal on Aenor |
| The Cairn Accord | the foothills under the Eldest Cairn | Hirolon leaves the faction and its treaty-stone breaks |
| The Boundary Oaks | the oaks on Kilinti's edge | Kilinti's ents are roused (`zin_pp_ents_add_rousing`, +30) and turn hostile |
| The Folding Terms | Eronola's royal town | only Eronola can lift them, or the Stone Oath |
| The Lamp's Peace | Parim's lake shore and bluff | a crack of 10 Gilt; Temple Favour −20; the Houses' bread stops for a year; the two shore sees no longer kneel automatically at the Harvest |

### 5.4 Aenor's institutions (each one a real HOI4 system)

- **MIO, *The Guild Court of Irosem*** (arms and armour) [docs: `add_mio_funds_gain_factor`, `has_mio_flag`]: its funds stop while Irosem's guild town is not held by Aenor. The fall reaches the arsenal.
- **MIO, *The Huno Yards of Calaron*** (oared galleys and high-castled ships): its funds stop while Calaron is held neither by Aenor nor by a Mantled Merandor.
- **Intelligence agency, *The Watch of the Golden Cause*** (`create_intelligence_agency` [docs]): counter-intelligence against the Houses' networks, and the existing operations.
- **Raid, *The Dusk Ride*** (new raid type, `hoi4-native-raids`) [docs `common/raids/_documentation.md`; the `launchable` trigger does not require war]:
  - **Who rides:** two Frontier Company ranger battalions, against a Bloody Forest state on Aenor's border.
  - **Success:** the forest's night raids on the bordering Aenor states fail for 180 days, and Golden Cause +3.
  - **Disaster:** the company is lost.
  - **Spec change:** it extends the institutions spec's statement "nothing else is raided" (`08_institutions.md`). The lead must accept that change.
- **Special projects:** *The Lantern Ward*, *Lifting the Curse* and *Hallowed Ground* (ZIN's `zin_spells`) open to Aenor through the Golden Cause's scholars. The price is political: magic is feared in Aenor after the Great Hunt.
- **Mercenaries:** *Hire the Grey Company* (the sellsword order, K146) sits beside the economy spec's *Hire the Buldor Companies*, answering the owner's request for a mercenary mechanic (K148).

## 6. Route families

Each route below gives its premise, its choices, its payoff, what it changes, the mechanics it drives and the HOI4 features it uses.

### R1. Hold by Gold (block A, Gold line; block H, the Regency of Gold)

- **Premise:** the vain King's way, which Aurevan wants spent.
- **Exclusive choices:** *The Sale of Offices* or *Audit*; *The Golden Jubilee* or *Reform the Court*.
- **Payoff:** realms are bought and held for a while. After the King, the Regency rules for an empty crown, crowns Eronel and buys crowns back.
- **Changes:** holds kept by the Gilt, Arcedor taken in personal union, the cosmetic *The Gilded Crown*, a new king.
- **Mechanics driven:** the Gilt, the Hand (Gold), corruption, the Court camp, Eronel's pliant-heir road in the Afrit spec.
- **HOI4 features:** balance of power; decisions with custom costs; subjects (crowned subjects); characters (a new leader); cosmetic tag; mercenary divisions (`division_template`, `create_unit`).

### R2. Hold by Law (block A, Law line; block C, the Oath; block J, the Oath of Equals)

- **Premise:** the Charters of Parim kept honestly.
- **Exclusive choices:** *Golden Charters* or *Charters Renewed*; Audit against Sale.
- **Payoff:** lapsed seats re-sworn, pledges redeemed, free members of the Oath asking to become chartered members, and after the King, the Oath of Equals: no held realm breaks at a crack, and the Mantling can be done by consent.
- **Changes:** cores re-sworn, voluntary subjects, faction rules and goals, the Speaker's government, the cosmetic *The Free Crowns of Aenor*.
- **HOI4 features:** faction goals, rules and member upgrades (`common/factions`) [docs]; targeted decisions; subjects; government change; cosmetic tag.

### R3. Hold by Iron (block F, the Army and the Strait; block L, the Captains)

- **Premise:** the march captains and the Golden Guard.
- **Exclusive choices:** *Commissions for Sale* or *by Merit*.
- **Payoff:**
  - restless seats garrisoned;
  - rolls struck;
  - broken realms restored by war;
  - the Marcher Captains' rising cancelled by oath;
  - Fotan bound by homage;
  - Lerendor's pilots' quay claimed.
  After Afrit's flight the Captains' Regency lifts the Lamp's Peace.
- **Mechanics driven:** the Hand (Iron), resistance and compliance, the fall's T3 risings, strait standing.
- **HOI4 features:** occupation laws (`zin_occupation_iron_hand`); resistance targets [docs]; war goals; border war [docs]; homage (the men's system); generals with camp flags; laws (conscription and economy); demilitarised zones.

### R4. The Crown's Old Rights (block X, the distinct expansion branch)

- **Premise:** the crown's rolls of claim.
- **Exclusive choices:** for each pledge, pay or press; for the far shore, the *Kin-Oath* or the *Claims of Discovery*.
- **Payoff:**
  - Naizim and Gaeletanon back by payment or by border war;
  - treaty lands broken at their price;
  - the Lororotume waste settled and Dardan's charter renewed;
  - the Wall Gates held and Kingson guarded;
  - Kingson's plateau retaken after its fall;
  - Velmeron chartered;
  - western kin crowns bound by oath, or western coast claimed.

  The capstone cores everything won.
- **HOI4 features:** `start_border_war` through the men's `zin_pp_border_war` [docs]; `transfer_state`; `set_state_category` [docs]; missions; guarantees; claims and war goals; release of a chartered subject; state modifiers; `set_demilitarized_zone`.

### R5. The Golden Cause and the South (block D)

- **Premise:** the league sworn when Parim fell. It is ornament or shield.
- **Exclusive choice:** whom the Cause answers to (the court or the frontier), set by event.
- **Payoff:**
  - ranger companies, the Dusk Ride and the Watch;
  - wards against Zol's dead;
  - Mirolon guaranteed and its exile court hosted;
  - the King's Health chain;
  - the faction renamed *The Golden Cause*;
  - proof of the old line;
  - the Cause given to the Heir.
- **HOI4 features:** intelligence agency [docs]; raid; special projects; government in exile (`become_exiled_in` [docs]); guarantees; faction rename and goal; missions; story events.

### R6. The Temples and the Gilded Viceroy (block E; block V)

- **Premise:** the temples' real help is the trap.
- **Exclusive choice:** *One Faith, One Realm* or *The King's Own Counsel*.
- **Payoff:**
  - the Houses' relief and the levy by the rolls, which raise Temple Favour;
  - Merovan's seals (as an advisor);
  - either the court kneeling, which leads to the client road, or the Lamp's Peace lifted and the Temple Wardens raised.

  As the viceroy (Worshipdom K, *The King Kneels*), Aenor is the Lamp's sword, or it hides the old crown's men and breaks the Lamp.
- **Changes:** an advisor, the cosmetic *Aenor of the Auric*, war goals for the Kingdom, an independence war, faith turned back.
- **HOI4 features:** advisors; cosmetic tag; subjects (the Sworn Realm); war goals; Einar watch interventions; demilitarised zones; brigades raised by decision.

### R7. The Heir and the Mantle (block K; block MT)

- **Premise:** whoever unites the realms of men wins (K138).
- **Choices:** the seven laws, each a different union; no exclusions, because the Mantle is a web, not a ladder.
- **Payoff:** Aenor sworn into the Oak Oath; the Oak-Sworn and the Skyblood; Parim retaken; the Second Mantling formable.
- **HOI4 features:** scripted GUI (the attached display); formable (cosmetic tag, cores, capital); subjects (chartered members); state transfers as prices; realm life's matches; giants' treaty-stones; faction leadership passed to the Host.

### R8. The Lake and the Roads (block B, the economy)

- **Premise:** wealth that serves holding the realm.
- **Payoff:**
  - the Safeton toll bargain or a claim on Safeton's west bank;
  - roads that raise compliance in lapsed seats;
  - the mint (gold income);
  - two MIOs;
  - gold against the Council's eastern footholds;
  - the universities' fork;
  - the crown's granaries;
  - the armouries.
- **HOI4 features:** MIOs [docs]; targeted state decisions; compliance and resistance; buildings on the side.

### R9. Aenor Beset and the Crown of Aen (blocks M and N)

- **Premise:** the War of the Last Crowns on five fronts, then the coronation.
- **Payoff:** front missions with real ends; the pilots' quay; the Wall Gates; Parim held; access offers; white peace offers; a second Charter of Equals; the Fifth Age tree loaded (`load_focus_tree` [vanilla-confirmed: `events/LAR_Spain.txt`]).
- **HOI4 features:** missions; war goals; guarantees; tree swap.

### R10. The King Endures (block G)

- **Premise:** the plot is exposed and the Council's War is won.
- **Payoff:**
  - Merovan arrested;
  - the Houses' ledgers seized;
  - the temples of the Twelve reopened in the lake ring;
  - a war on the temple-state that armed the rising, for players only;
  - the King sobered, with a new title and portrait and *The King and the Stranger* (zin_aenor.460).
- **HOI4 features:** advisor removal; war goal; leader identity; faith change of states; story events.

## 7. Every way Aenor grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Reclaim by payment | Naizim (Konori), Gaeletanon (Dovhrim) | *Pay the Remount Debt*, *Pay the Iron Debt* |
| Border war over one state | Naizim, Gaeletanon (Owlmead), Lerendor's pilots' quay | *Ride for Naizim*, *Take Back Owlmead*, *Ride for the Quay* |
| Settlement of waste and wild land | the Lororotume waste; wild states beside Aenor; Fifth Age: the Bloody Forest, Kingson's plateau | *Raise Dardan Again*; the men's *Charter a Settlement*; *Clear the Dens*; *The Plateau Resettled* |
| Union by each crown's law | the six crowns and Aenoro | the Mantle |
| Union by succession | Arcedor through Prince Eronel | *The Ledger of Heirs*, *The Regency's Candidate* (precedent: `habsburg_joint.txt`) |
| Voluntary vassalage | free realms of men in the Oath | *The Charters Offered* |
| Homage | Fotan | *The Neutral Landing* (the men's homage) |
| Subjects by war | broken realms; refusers under the Lamp | *Restore the Charter of [realm]*; *Carry the Auric to [realm]* |
| Chartered release | Velmeron; Kingson restored; Mirolon restored | *Charter the Beacon-Towns*, *The Plateau Retaken*, *The Ember Hunt* |
| Claims and war goals | the western coast near the crown port; Mirolon's passes; the lake ring for the viceroy who breaks free | *The Claims of Discovery*, *The Exile Court of Mirolon*, *Break the Lamp* |
| Formable | the Second Mantling | for Aenor or any uniter |
| Treaties and leagues | the Kin-Oath; the Oath's goals and rules; the Peace of the Crossing (Fifth Age) | diplomacy routes |

## 8. Conflicts short of war (answer 284)

Each of these is a conflict without a declared great war:

- border wars over the pledges and the quay;
- the treaty lands broken, each with its own reaction (a war goal, a member leaving the faction, ents roused);
- the Dusk Ride and the night watch on the forest's edge;
- the Pretender's and the Captains' risings, cancelled or provoked by the Hand;
- the King's Health intrigue and *Name the Keeper's Men*;
- the Houses' relief, which holds a realm today and hands it to the Lamp tomorrow;
- gold against the eastern footholds;
- the Lamp offers and the Mantle's counter-weight;
- the debt missions (*Borrow from the Merchant Houses*, *The Merchant Houses' Reckoning*);
- the zealots' crisis (Fifth Age);
- the Baelim's Walking Forest against the resettlement of the Vale (Fifth Age; the tree people's system).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| Court and succession (`aenor_court_and_succession.md`) | the Hand's end values into the camps; Ledger of Heirs; Tasters, Hidden Hand and the King's Health; the Regency, the Oath of Equals, the Host and the Captains as before |
| The fall (`docs/aenor_fall.md`, K180) | the hold tools (section 15.1) in place of K180 §6.4's sketch; the Gilt; cracks; the Captains' Oath cancels T3's rising; One Faith sets `zin_aenor_court_kneels` |
| The Hidden Council (`afrit_hidden_council.md`) | Temple Favour; footholds (the Houses' Relief +1, the Granaries −1, the eastern courts −1); Merovan's seals and his arrest; the pliant heir; the viceroy (Worshipdom K) |
| The Western Crossing | grudge (Kin-Oath −20, Claims +15, Golden Peace −10); strain (*Throw Them Back into the Sea*); the Kin-Oath flag lets a crown refuse the pledge call |
| Overseas holdings (K101) | *Trade Across the Sea* calls `zin_holding_reinforce`; *Give Calaron the Western Keys* transfers the crown port |
| Einar's journey and the watch | Proof of Blood, Call the Heir, the Oak Oath (`zin_oak_swear`), *Send for the Stranger* (`zin_einar_join_coalition`), the viceroy's Strike interventions |
| Volgan and Mirolon | *Heed the Southern Warnings* (guarantee), *Garrison the South Pass*, the exile court (`become_exiled_in`), *The Ember Hunt* |
| Lerendor and the strait | standing (Equal Tolls +20, Fotan +15, Fotan's homage −25); the pilots' quay |
| Realm life | G7 matches for the Bride Law; heirs in *The Heir's Question* |
| World activity | Fifth Age checkpoint slot 2 (Aenor's successor crowns); migrations; the approval gate |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.
Every focus below is kept in the plan under its old key.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_aenor_charters_open` | `middle_kingdom_concord` (The Oath of Parim; the plan's reward "opens the charter decisions") | the *Reissue a Charter* decisions in Aenor's court file (the old, golden, shield, free and wall charters; each shows only once the flag is set) and the court-and-succession spec |
| `zin_aenor_envoys` | `royal_envoys` (Royal Envoys to the Free Realms; the plan's *The Charters Offered*) | the envoy line of the court's scripted localisation and the court-and-succession spec |
| `zin_aenor_golden_charters_open` | `golden_charters` (The Golden Charters) | the golden *Reissue a Charter* decision (privileges sold for gold) and the shared Concord Dominions trigger that decides which realms may hold that charter |
| `zin_aenor_free_charters_open` | `charters_renewed` (The Charters of Parim Renewed) and `concord_of_equals` (The Oath of Equals, which opens the Free Charter to every subject) | the free *Reissue a Charter* decision and the shared Concord Dominions trigger |
| `zin_aenor_concord_of_equals` | `the_concord_stands` (The Oath Stands; adds the flag beside `zin_fall_law_holds`, as the old focus did) | the Outcomes table of the court-and-succession spec (the Oath of Equals ending) |
| `zin_fall_law_holds` | `the_concord_stands` (The Oath Stands; the plan's own reward) | the fall's scripted effect in `common/scripted_effects/zin_aenor_court.txt` (no held realm breaks at a crack) |
| `zin_aenor_court_kneels` | `one_faith_one_realm` (One Faith, One Realm; the plan's own reward) | the Afrit scripted effect (annexation, or the viceroy's road) |
| `zin_aenor_hidden_hand_seen` | `the_hidden_hand` (The Hidden Hand; the plan's reward shows Temple Favour as *The Hidden Hand*) | the Aoaz bar's scripted GUI (it shows the Hidden Hand's meter only once seen), the court's scripted trigger and the court-and-succession spec |
| `zin_aenor_restore_by_force` | `restore_by_force` (Restore the Charters by Force, moved from block J) | the *Restore the Charter* decision (puppet war goal against the listed free realms) and the court-and-succession spec |
| `zin_aenor_no_crown_by_force` | `no_crown_by_force` (No Crown Taken by Force) | the AI weight of *Restore the Charter* (the flag sets it to zero, so the crown never restores a charter by force on its own) |
| `zin_aenor_common_cause` | `a_common_cause` (A Common Cause) | the idea of the same name in `common/ideas/zin_focus_aenor.txt`, which the focus adds together with the flag |
| `zin_lost_cause_with_einar` | `lost_cause_reborn` (The Golden Cause Reborn; the plan's own reward) | the court's scripted effects, triggers and localisation, the chronicle, world-tension and Glo triggers, the events of the stranger and the reign, and the Einar, Yeldenne and court specs: the Cause's companies and league now sail under Einar |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** the crowned route's *The Fourth Age Ends* loads `aenor_fifth`. For every other outcome, a hidden age-turn event on `zin_pp_fifth_age` (the peoples' frame flag: any ending, or 1760.3.1) loads it in the surviving Aenor realm (`load_focus_tree`, `keep_completed = no`; history is carried by flags). Outcome blocks are `allow_branch`-gated. Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it (`10_world_activity.md`).

- **Shared, The Mending** (all outcomes): the devastated Middle Lands counted and raised state by state; the homeless roads; Dardan white again; the Bloody Forest burned and settled once Zol's servant is withdrawn and Umbravel's host is beaten or at peace; the powder secret bought after 1776; the successor crowns settled by charter, border war or recognition; the men's *Crown's Inheritance*.
- **I. The King's Peace** (Einar crowned; the Golden Cause ending). These are *Fifth Age Seeds* directions 1 to 6, all proposed, none stated as outcome:
  - the Peace of the Crossing (sovereignty for mutual defence);
  - the temples question (reopen the Twelve and face the zealots, or let the one god's Houses stand);
  - what the necklace keeps (choices with flags, never effects);
  - the Ember Hunt (Mirolon restored);
  - the embassy to Gala after Lerion;
  - the King who is not a god;
  - the Dark King of Goldoroth freed by Glo (K144);
  - Kingson's plateau resettled;
  - Under One Oak.
- **II. The Long Mending** (the King endures, the Regency, the Oath of Equals, or the Captains without a crowned Einar): the debts of the golden years; the childless crown's heir; the merchant houses' reckoning; the lake ring returned; the other crown (if Einar is crowned elsewhere, recognise him or contest him); the Mantling by consent; the Gilded Peace.
- **III. The Crown Ring** (Parim alone or in exile): the lake ring chartered back; the court in exile; the war of the ring; the old crowns courted; the western holders bought out or driven off; Aenor remade.
- **IV. Under Another's Star** (a Sworn Realm of the Kingdom of Light, or Volgan's client crown): the lamp gutters (stay the faith's heartland or break free); the Black Oath broken; the Faithful Realm or the Lamp Broken; a crown of its own.
- **Late age, all outcomes, 1780 to 1800:** the Reckoning foretold (Aurevan's creed foretold the Great Coming and the Reckoning, which is established; the zealots' crisis is proposed); the count of the dead (Zol not slain, slowly gaining; the dead north stirs; proposed); the heir's question (offered as options; Einar's fate is never stated); the Second Charter of Parim.

## 11. Hooks into the peoples' systems

Aenor's people is men: **Courts and Fealty** (`docs/specs/04_mechanics/peoples/men.md`, proposed). The tree hooks it and does not redesign it.

| Hook (men.md) | Used by |
| --- | --- |
| `zin_pp_men_add_fealty` | the Feast of Petitions (+5 on a modest table), the Jubilee (+10), the Grains of the Crown (+5); Strike the Roll (−10) |
| `zin_pp_men_grant_lordship` (state) | *Sell a Seat at Parim*: a sold seat is a lordship whose lord may leave when fealty breaks, which is the same fact as K180's rootless seats |
| `zin_pp_men_homage_open` | *The Neutral Landing* (Fotan); the Oath replaces homage for Aenor's own members (men.md question 1, proceeding on that) |
| `zin_pp_men_settle_open` and the shared `zin_pp_settle_wild` | *The Night Watch on the Forest* opens *Charter a Settlement* on wild states beside Aenor |
| `zin_pp_border_war` (shared frame) | *Ride for Naizim*, *Take Back Owlmead*, *Ride for the Quay*, *Settle with [realm]* |
| the men's Fifth Age *Crown's Inheritance* | *The Crown's Inheritance* (Fifth Age) |

**Requests to the peoples' lane:**
- Aenor is a story realm, so the Lords' Revolt mission is closed to it: the fall's cracks are its revolt. Fealty below 30 should add one more break at a crack.
- Grant a Lordship's fealty gain should be the men's own when called from *Sell a Seat*.

**The other peoples:**
- **Giants:** the Cairn Accord is one of the "stones from the start", and *Swear on the Giants' Stone* calls `zin_pp_giants_stone_set` (Hirolon sets a stone between Aenor and Eronola).
- **Dwarves:** the Smelters' Pledge is an entry in the dwarves' ledger (`zin_pp_dwarves_ledger_add`).
- **Ents:** breaking the Boundary Oaks calls `zin_pp_ents_add_rousing`.
- **Tree people:** the Baelim's Fifth Age *Walking Forest* may claim an emptied Vale state that *Raise the Burned Towns* is rebuilding, which is a quarrel short of war (`zin_pp_baelim_walking_forest_open`).

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes: the Golden Court, the Temples, the Sale of Offices, the Oaths of the Golden Cause, the King's League, the Oath of Parim, Gild the Halls, the Crown's Purse, the Jubilee, the Ledger of Heirs (names Eronel), the Feast, One Faith, the Royal Army, Commissions for Sale and the Golden Guard; then the war blocks, the Captains and the Heir as today.
  - Never takes: Audit, Merit, the Tasters, the Hidden Hand, Own Counsel, any pledge war, any treaty break, the Claims of Discovery, the Kin-Oath, the Waste, the Mantle (before Aenor hails the Heir) or the Captains' Oath.
  - Old Rights: the root and *The Wall Gates* only, at low weight.
- **Gold:** rises with corruption 60 or more, Gilt below 60, a vain King and gold 300 or more. Falls with Temple Favour 70 or more, because spectacle feeds the Houses.
- **Law:** needs Temple Favour 50 or less and Golden Cause 40 or more. Doubled at corruption 75 or more (reform is urgent). Zero while Council dominant.
- **Iron:** rises with at least two restless held realms, a Pretender or Captains' threat, and Golden Cause 30 or more. The Captains' Oath when the Hand is Iron.
- **Old Rights:** pledges paid when gold is 500 or more and no war is coming; pressed by border war only when Konori or Dovhrim is weaker and not at war with Volgan; treaty breaks only under the Iron Hand or after the plot is exposed; the Waste at peace with gold 200 or more; the Wall when Kingson borders Zarghoroth; Kin-Oath versus Claims by the western grudge (Kin-Oath when the average is 45 or more, Claims never for the AI unless the Iron-Bound Hand and the West are divided).
- **Golden Cause:** frontier ×2 when Volgan or Zol borders an Oath member or Mirolon's proof is 50 or more; the scholars only below Temple Favour 60.
- **Temples:** One Faith when Temple Favour is 60 or more; Own Counsel when it is 50 or less or the Hidden Hand is seen.
- **Viceroy:** Knights when Temple Favour is 50 or more or Host support is below 20; Loyalists when Golden Cause is 40 or more and Host support is 20 or more.
- **Mantle:** each law weighted by the crown's current Mantle-right, gold and the price available; ×3 under the Host; Aenor never gives away the crown port while the Western Crossing is under way.
- **The AI never:** breaks the Lamp's Peace before the plot is exposed, opens a war on the Worshipdom, or strikes a roll in rings 1 to 3.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL | the first five focuses as listed, within ±60 days; Old Rights weight 0 except the root |
| S2 free, rotten court | corruption 80, Temple Favour 72 | Gold dominates; Law starved (council dominant) |
| S3 free, reformer | corruption 75, Temple Favour 45, Golden Cause 45 | Audit before Sale; Law tools used |
| S4 free, the dark rising | Gathering Dark 40, Mirolon's proof 55 | frontier and South before the court lines; the Shield within 3 years |
| S5 free, iron | three restless realms, the Pretender risen | Iron line; the Captains' Oath |
| S6 the Host | Einar named, Host rules | K and the Mantle laws ordered by Mantle-right |
| S7 the viceroy | `zin_light_viceroy` | Knights against Loyalists by the factors above |
| S8 Fifth Age, Parim alone | 3 states | III before the shared Mending capstone |

## 13. The Fourth Age tree, focus by focus

Columns: **Prereq / excl** gives prerequisites (`a, b` is AND, `a | b` is OR) and exclusions. **Days** is the duration. **Real reward** lists the substance first and the side bonus last. **Cat** is the substance category. (new) marks a new key; moved and renamed focuses are noted.

### A. The Golden Court

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_golden_court | The Golden Court | — | 35 | Event chain *The Feast of Petitions* (3 events): Prince Eronel, the Konori remount envoy, the Dovhrim iron factor and the Keeper of the Seals petition the King. Each answer opens one decision early (Pay the Remount Debt, Pay the Iron Debt, or the discounted Eronel option of the Ledger). The table moves the Hand: gilded −0.10 and Gilt +5, modest 0 and fealty +5. | event, unlock |
| sale_of_offices | The Sale of Offices | the_golden_court; excl audit_treasury | 70 | Unlocks *Sell a Seat at Parim*; Hand −0.15; timed spirit *Offices for Sale* (side) | unlock, mechanic |
| audit_treasury | Audit the Royal Treasury | the_golden_court; excl sale_of_offices; available: not Council dominant | 70 | Event *The Auditors' Ledger*: publish (corruption −10, Temple Favour −5) or keep quiet (+100 gold). Both unlock the two redemptions; Hand toward the centre by 0.15. | event, unlock, mechanic |
| gilded_halls | Gild the Halls of Parim | sale_of_offices | 70 | Unlocks *A Triumph in the Gilded Street*; Gilt +10; spirit *Gilded Parim* (side) | unlock, mechanic |
| merchant_princes | The Merchant Princes | sale_of_offices | 70 | Unlocks *Borrow from the Merchant Houses* (with its repayment mission); one civilian workshop in Parim (side) | unlock |
| honest_ledgers | Honest Ledgers | audit_treasury | 70 | Unlocks *Re-swear by Law* and the existing *Honest Ledgers* decision | unlock |
| court_of_accounts | The Court of Accounts | honest_ledgers | 70 | Unlocks *Recall a Sold Office*, and *Question the Royal Physicians* without the Tasters (the ledgers show the poisoner's coin); corruption −10 (side) | unlock |
| crown_purse | The Crown's Purse | gilded_halls \| merchant_princes \| court_of_accounts | 70 | Unlocks *Buy the Captains' Rolls*; +150 gold (side) | unlock |
| golden_jubilee | The Golden Jubilee | crown_purse; excl reform_the_court | 35 | Gilt +20. Event *The Jubilee of the Crown*: every held realm of men may renew (loyalty +10, and Lamp offers refused for a year). Hand −0.20; Temple Favour +10 (the Houses paid). | mechanic, event |
| reform_the_court | Reform the Court | crown_purse; excl golden_jubilee; available: corruption < 51 | 70 | Ends *A Vain King*'s pricing; Honest Court (Golden Charters closed); Hand to the centre. Event *The Seals Returned*: Merovan gives up the seals (advisor removed) or refuses (the Hidden Hand is shown). | mechanic, event, identity |
| ledger_of_heirs | The Ledger of Heirs (moved here from H; now before the King's death) | crown_purse | 70 | Event with three choices. **Name Eronel heir:** Arcedor is released early as a crowned subject under its own prince, the Pretender's rising is cancelled while he is heir, and the Council's pliant-heir road weighs ×2. **Search the old rolls:** Golden Cause +10. **Name no heir:** Court camp +10. | event, map, identity |

### G. The King Endures

G is a conditional parentless block placed under A. It opens on `zin_golden_king_plot_exposed` while the King lives.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| poison_in_the_cup | Poison in the Cup | — (conditional) | 35 | Removes *A Vain King* (the hold tools are repriced); the Hand jumps to the centre or the Iron Hand, by the player's choice in event *Whom to Strike First* | mechanic, event |
| arrest_the_chancellor | Arrest the Keeper of Seals | poison_in_the_cup | 35 | Merovan leaves the government (advisor removed; the Worshipdom loses *Steer the Court* for Aenor); Temple Favour −15, which reaches Council faltering (the death clock runs ×0.6) | identity, mechanic |
| seize_the_ledgers | Seize the Houses' Ledgers | poison_in_the_cup | 70 | Removes the Houses' spirit; the Houses' footholds in Aenor −2, so Lamp offers move further away; +200 gold | mechanic |
| the_loyal_clergy | The Loyal Clergy | arrest_the_chancellor \| seize_the_ledgers | 70 | The held Lamp sees of the lake ring take back their old faith (`zin_fall_old_faith`) and lean to the Crown | map |
| the_kings_war | The King's War | arrest_the_chancellor; available: the Council's War is on | 35 | War goal (`puppet`) on the Worshipdom if it armed the rising; stability −10 (sacrilege); player-only (AI never) | map |
| golden_king_reborn | The Golden King Reborn | the_kings_war \| the_loyal_clergy; available: `zin_golden_king_survives` | 70 | New title and portrait (Edranel the Sobered); the Gold pull ends. Event *The King and the Stranger* (zin_aenor.460): naming the stranger heir gives every old crown Mantle-right +30 toward the heir. | identity, event |

### H. The Regency of Gold

H opens when `zin_aenor_ruled_by_court` holds.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| regency_of_gold | The Regency of Gold | crown_purse | 35 | Unlocks *Buy a Crown Back* | unlock |
| buy_the_captains | Buy the Captains | regency_of_gold | 35 | Every rootless march hold in rings 1 to 5 becomes sworn again, and the Marcher Captains cannot rise while the Regency pays 50 gold a month | map |
| the_regencys_candidate | The Regency's Candidate (new) | regency_of_gold | 70 | Eronel crowned at Parim (`zin_reign_eronel_crowned`): a new leader, and Arcedor in personal union if he is its prince; Temple Favour +10 (the Council's pliant king) | identity, map |
| a_golden_peace | A Golden Peace | buy_the_captains | 70 | Non-aggression pacts with Lerendor and Gunwyn; western grudge −10 for every West Lands realm | diplomacy |
| crush_the_pretenders | Crush the Pretenders | buy_the_captains \| the_regencys_candidate | 70 | War goals on every claimant (Arcedor unless its prince is the Regency's king; the Marcher Captains) | map |
| treasury_of_war | The Treasury of War | a_golden_peace \| crush_the_pretenders | 70 | Unlocks *Hire the Grey Company*; two arms workshops (side) | unlock |
| crown_kept_for_no_king | A Crown Kept for No King | crush_the_pretenders, treasury_of_war | 70 | Cosmetic *The Gilded Crown*; the Regency becomes the government by law; every crowned subject takes the Golden Charter; the Long Mending (Fifth Age) becomes this realm's | identity |

### D. The Golden Cause

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| oaths_of_the_lost_cause | The Oaths of the Golden Cause | — | 35 | Event *The Grains of the Crown*: the Cause answers to the court (King's League cheaper; Hand −0.05) or to the frontier (the Frontier Companies cheaper; Hand +0.05). Opens the Golden Cause category. Fealty +5. | event, unlock |
| kings_league | The King's League (merges Honorary Crowns) | oaths_of_the_lost_cause | 70 | Unlocks *Offer an Honorary Crown*; *An Honour from Parim* to Lerendor, Gunwyn, Girdon, Coldor and Dondor | diplomacy, unlock |
| frontier_companies | The Frontier Companies | oaths_of_the_lost_cause | 70 | One ranger company raised; unlocks the raid *The Dusk Ride* | unlock |
| scholars_of_the_cause | The Scholars of the Cause | oaths_of_the_lost_cause | 70 | Unlocks the special projects *The Lantern Ward* and *Lifting the Curse*. Event *Whispers of the Hunt*: stability −3 for 180 days, or close the doors (the projects locked again). Temple Favour −5. | unlock, event |
| watchers_on_the_wall | Watchers on the Wall | frontier_companies | 70 | Creates the intelligence agency *The Watch of the Golden Cause* | unlock |
| southern_warnings | Heed the Southern Warnings | frontier_companies | 35 | Event: laugh (+50 gold, corruption +2) or listen: guarantee Mirolon, make Mirolon an honorary crown, send 1,000 arms | event, diplomacy |
| black_ships | The Black Ships | frontier_companies | 35 | Event chain (the fishermen's tale; the ship that came back with no crew); unlocks *Ward the Northern Shore* | event, unlock |
| the_south_pass | The South Pass (new) | southern_warnings | 70 | Guarantee Herez and military access through it; unlocks the mission *Garrison the South Pass* | diplomacy, unlock |
| mirolons_exile_court | The Exile Court of Mirolon (new) | the_south_pass; available: Mirolon at war with Volgan, or `zin_mirolon_fallen` | 70 | Aenor becomes Mirolon's exile host (`become_exiled_in`); claims on Mirolon's three pass states, to restore them | map, diplomacy |
| old_genealogies | The Old Genealogies | scholars_of_the_cause | 70 | Event chain *The Rolls of Aen* (the Ash Houses' archive): it can find the old line and set `zin_lost_cause_old_line`; Mantle-right +10 for Merandor, Torenor and Aenoro | event, mechanic |
| the_kings_tasters | The King's Tasters | old_genealogies; available: King alive | 35 | Unlocks the King's Health decisions; delays the death clock by 120 days | unlock |
| the_hidden_hand | The Hidden Hand | the_kings_tasters | 70 | Unlocks *Name the Keeper's Men*; Temple Favour is shown as *The Hidden Hand* | unlock |
| shield_of_the_concord | The Shield of the Oath | kings_league, southern_warnings \| black_ships; available: Golden Cause ≥ 60 | 70 | The faction is renamed *The Golden Cause* (at the King's death if he still lives); Shield Charters; *Call [Crown] to the Shield*; faction goal *Hold the Line Against the Dark* | diplomacy, unlock |
| proof_of_blood | Proof of Blood | old_genealogies; available: `zin_einar_named` \| old line | 70 | Event *The Proof Shown* to every realm of men in the Oath and every old crown: the Heir's side is weighted at the next crack; Mantle-right +20 for every crown that follows the Heir; Host +15 | event, mechanic |
| lost_cause_reborn | The Golden Cause Reborn | shield_of_the_concord \| proof_of_blood; available: Einar named, not ruled by the Faithful | 70 | The Cause's companies and league pass to Einar's host (`zin_lost_cause_with_einar`; faction leadership to the Host) | diplomacy |

### C. The Oath of Parim

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| middle_kingdom_concord | The Oath of Parim | — | 70 | Faction goal *The Charters Kept* (`add_faction_goal`; met when every chartered member holds loyalty 50 or more for 180 days); opens the charter decisions | diplomacy, unlock |
| convene_the_concord | Convene the Oath Moot | middle_kingdom_concord | 35 | The moot meets at once (the King's tribute or the old liberties); repeats unlocked as a decision | event, unlock |
| royal_envoys | Royal Envoys to the Free Realms | middle_kingdom_concord | 35 | Unlocks *The Charters Offered* | unlock |
| golden_charters | The Golden Charters | convene_the_concord; excl charters_renewed | 70 | Opens the Golden Charter (privileges sold for gold) | unlock |
| charters_renewed | The Charters of Parim Renewed | convene_the_concord; excl golden_charters | 70 | Opens the Free Charter. Event *Keep the Seal* to Corogon: it stays through the first crack. Members' loyalty +8 (side). | unlock, event |
| concord_levies | The Oath Levies | golden_charters | 70 | Unlocks *Call the Oath Levy*; spirit (side) | unlock |
| selen_accord | An Accord with Selen (merges Rangers of Selen) | charters_renewed \| royal_envoys | 70 | Event to Selen. **Accept:** shared military access, its rangers ride with the Frontier Companies, and the Oath Moot may meet at the Oath-Oak (loyalty gain ×2). **Refuse:** Selen leans to the Heir. | diplomacy, event |
| asgard_isle | The Isle of Aenoro | royal_envoys | 35 | Event *The Tide-Moot Sits*; Aenoro's Mantle-right +30 (if folded, its seat is sworn); naval base at Suvaira (side) | mechanic, event |
| peoples_of_the_concord | The Peoples of the Oath | selen_accord \| concord_levies | 70 | Event chain *The Three Treaties*: the Cairn Accord renewed as a treaty-stone, the Boundary Oaks, and the Smelters' Pledge entry; faction influence for each member that renews | event, diplomacy |
| common_army | The Common Army of the Oath | peoples_of_the_concord | 70 | Faction rule (`set_faction_rule`): the leader calls members only against Volgan, Zol and the western hosts; member upgrade *The Common Muster* | diplomacy |
| concord_reborn | The Oath Reborn | common_army | 70 | Faction goal *The Oath Reborn* (ten members at opinion 50 or more); on completion *The Charters Offered* costs half and the faction's power projection rises | diplomacy |

### J. The Oath of Equals

J opens when the Dominions rule, or when free dominions exist and the Faithful do not rule.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| concord_of_equals | The Oath of Equals | peoples_of_the_concord | 35 | Joining rule opened to every realm of men of the Middle Lands; Free Charters for all subjects | diplomacy |
| speakers_council | The Speakers' Council | concord_of_equals | 70 | The Speaker of the Oath leads; party names *The Free Crowns*; cosmetic *The Free Crowns of Aenor* | identity |
| letters_to_the_free | Letters to the Free Dominions | concord_of_equals | 35 | Every free dominion and fall-born realm of men is invited back as a chartered member | map, diplomacy |
| common_defence | A Common Defence | speakers_council | 70 | Faction goal *A Common Defence*; a member upgrade for each member | diplomacy |
| equal_tolls | Equal Tolls | speakers_council \| letters_to_the_free | 70 | Event to Safeton and Lerendor: Safeton joins the faction; Lerendor's strait standing +20 | diplomacy |
| league_of_free_crowns | The Open Oath | common_defence | 70 | Invitations to Mirolon, Lerendor and Gunwyn | diplomacy |
| the_concord_stands | The Oath Stands | league_of_free_crowns \| equal_tolls; available: Temple Favour ≤ 50 | 70 | `zin_fall_law_holds` (no held realm breaks at a crack); the Mantling by consent (chartered members count as Mantled) | unlock, mechanic |

### E. The Temples

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| temples_of_the_deliverer | The Temples of the Deliverer | — | 35 | Event chain *The Houses' Offer*. **Accept the debt paid:** +300 gold and Temple Favour +10, but the Lamp's Peace cannot be lifted while the loan stands. **Decline:** Court camp +5. | event, mechanic |
| houses_of_the_first_light | The Houses of the First Light | temples_of_the_deliverer | 70 | Unlocks *The Houses' Relief* | unlock |
| merovans_seals | The Keeper's Seals | temples_of_the_deliverer | 35 | Merovan (proposed) becomes the King's advisor: court decisions −25% political power; Temple Favour +0.25 a month while he serves; the Seal-Keeper's answers join the King's counsel | identity, mechanic |
| birth_rolls | The Birth Rolls | houses_of_the_first_light | 70 | Unlocks *Levy by the Rolls* | unlock |
| feast_of_the_deliverer | The Feast of the Deliverer | birth_rolls \| merovans_seals | 35 | Event *Behind the Auric*. **Walk behind the Auric:** Temple Favour +10, the Faithful's party +10. **Walk with the priests of the Twelve:** Temple Favour −5, and Aenor's old temples lean to the Crown. | event |
| one_faith_one_realm | One Faith, One Realm | feast_of_the_deliverer, merovans_seals; excl kings_own_counsel | 70 | Sets `zin_aenor_court_kneels` (annexation, or the viceroy's road); the Lamp sees inside Aenor stop cracking until the Harvest | unlock, map |
| kings_own_counsel | The King's Own Counsel | houses_of_the_first_light \| merovans_seals; excl one_faith_one_realm; available: not Council dominant, or Hidden Hand seen | 70 | Unlocks *Lift the Lamp's Peace* and the King's Health; Temple Favour −10 | unlock, map |
| temple_wardens | The Wardens of the Twelve (new) | kings_own_counsel | 70 | Unlocks *Raise the Temple Wardens*; the five old temples of the Twelve inside Aenor (Dolard, Isasul, Nolkesir, Saeldar, Lorsulim) lean to the Crown while kept open (+15 loyalty under the hold rule) | unlock, mechanic |

### V. The Gilded Viceroy

V is a conditional parentless block. It opens on `zin_light_viceroy` while Aenor is a Sworn Realm of the Kingdom of Light.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_viceroys_oath | The Viceroy's Oath (new) | — | 35 | Cosmetic *Aenor of the Auric*; party names; opens the category *The Viceroy's Seals* | identity, unlock |
| knights_of_the_auric | The Knights of the Auric (new) | the_viceroys_oath; excl the_last_loyalists | 70 | Unlocks *Raise the Knights of the Auric* and *Carry the Auric to [realm]* | unlock, map |
| the_quiet_hand_at_parim | The Quiet Hand at Parim (new) | knights_of_the_auric | 70 | Opens the Einar watch's *Strike* interventions to Aenor; Host support −15 | unlock |
| the_viceroys_crown | The Viceroy's Crown (new) | the_quiet_hand_at_parim | 70 | The Kingdom transfers the knelt lake-ring sees to Aenor's rule (`transfer_state`) | map |
| the_last_loyalists | The Last Loyalists (new) | the_viceroys_oath; excl knights_of_the_auric | 70 | Unlocks *Hide the Old Crown's Men*; Golden Cause restored to 40 | unlock |
| break_the_lamp | Break the Lamp (new) | the_last_loyalists; available: the reveal, the flight east or Afrit dead | 70 | Leaves the Kingdom; war goal on it if it holds the lake ring; cosmetic dropped; temples of the Twelve reopened (`zin_oak_reopen_temples`); claims on the lake ring's sees | identity, map |

### F. The Royal Army and the Strait

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| royal_army | The Royal Army of Aenor | — | 70 | Event *The Muster at Parim*: pay the march rolls now (−200 gold; the march holds stay sworn) or cut the forts loose (they lapse; Hand +0.10) | event, map |
| commissions_for_sale | Commissions for Sale | royal_army; excl commissions_by_merit | 35 | The march captains' commissions are sold to court sons: the rootless march holds follow the Crown at cracks while the Gilt is 40 or more, and the Marcher Captains lose their generals; +150 gold; Hand −0.10 | mechanic, map |
| commissions_by_merit | Commissions by Merit | royal_army; excl commissions_for_sale | 70 | Three named march captains become corps commanders with camp flags (they go with the Host or the Captains in a rising); Hand +0.10 | identity |
| golden_guard | The Golden Guard | commissions_for_sale \| commissions_by_merit | 70 | Unlocks *Send the Golden Guard* (now aimed at seats); raises two Guard divisions; the Iron Hand occupation law on retaken seats | unlock |
| the_captains_oath | The Captains' Oath (new) | commissions_by_merit | 70 | Cancels the Marcher Captains' rising (fall T3) while the Hand is Iron; their holds stay sworn; the captains join the Host at the succession (+10) | mechanic, map |
| kings_host | The King's Host | golden_guard | 70 | Unlocks *Strike the Roll*; Hand +0.15; 2,000 arms (side) | unlock |
| restore_by_force | Restore the Charters by Force (moved from J) | kings_host; available: not ruled by the Faithful | 70 | Unlocks *Restore the Charter of [realm]* (puppet war goal); the Iron Hand occupation law in retaken lands | unlock, map |
| mobilise_the_realm | Mobilise the Realm | kings_host, strait_fortresses \| the_captains_oath; available: war flags or at war | 70 | Conscription and economy laws to war footing; unlocks *The Lake Levy* | identity, unlock |
| strait_fortresses | The Neutral Landing (renamed) | royal_army | 70 | Event *The Double Charter* to Fotan: it swears homage to Aenor (tributary, men's homage) or Aenor and Lerendor guarantee it together (strait standing +15); coastal forts (side) | diplomacy, map |
| the_pilots_quay | The Pilots' Quay (new) | strait_fortresses; available: strait standing ≤ −40 or `zin_leren_withdrawal` | 70 | Claim on Lerendor's quay state; unlocks *Ride for the Quay* | map, unlock |

### L. The Abandoned Throne

L opens when `zin_aenor_ruled_by_captains` holds.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| abandoned_throne | The Abandoned Throne | kings_host \| mobilise_the_realm | 35 | Lifts the Lamp's Peace at once (the shore and the bluff); the temple spirits removed | map |
| the_captains_rule | The Captains' Rule | abandoned_throne | 35 | Military regency party names; *Restore the Charter* opens whatever the Hand | identity, unlock |
| open_temple_vaults | Open the Temple Vaults | abandoned_throne | 35 | Temple Favour −30 (Council broken: the Faithful's support halved); the Houses' footholds in Aenor fall to 0, so no Lamp offer reaches Aenor's held realms; 3,000 arms and 300 gold (side) | mechanic |
| send_for_the_stranger | Send for the Stranger | the_captains_rule \| open_temple_vaults; available: Einar named | 35 | Aenor joins the Heir's coalition (`zin_einar_join_coalition`) and counts as a sworn crown of the Oak Oath | diplomacy |

### K. Call the Heir

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| king_without_a_house | Call the Heir | proof_of_blood (was one_faith \| feast); available as today | 35 | Aenor swears the Oak Oath (`zin_oak_swear`, the Heir's side); spirit (side) | diplomacy |
| son_of_ein | Son of Ein, Son of Aen (two-faced) | king_without_a_house | 70 | Event *The Heir's Blood Proclaimed*: every old crown's Mantle-right +25 toward the Heir, and the Heir's side comes first at each realm's next crack | mechanic, event |
| men_of_selen | The Men of Selen | king_without_a_house | 35 | Military access both ways with Selen | diplomacy |
| call_the_free_peoples | Call the Free Peoples | son_of_ein | 70 | Every realm at war with Volgan or Zol is offered the faction or open roads | diplomacy |
| the_oak_sworn | The Oak-Sworn (new; replaces The Light of Glo) | son_of_ein \| men_of_selen | 70 | Unlocks *Raise the Oak-Sworn* | unlock |
| no_crown_by_force | No Crown Taken by Force | men_of_selen | 35 | Every subject's charter set Free; *Restore the Charter* closed; every free realm of men's Mantle-right +10 | map, mechanic |
| the_last_alliance | All Banners Under One King | call_the_free_peoples | 70 | The Shield raised if not raised; the faction renamed and led by the Host | diplomacy |
| dragon_banner | The Dragon Banner | the_oak_sworn; available: Einar returned | 35 | Unlocks *Call the Skyblood* | unlock |
| retake_parim | Retake Parim | the_last_alliance \| dragon_banner; available: Parim lost | 70 | War goal on whoever holds Parim | map |
| the_people_choose | The People Choose Their King | retake_parim | 35 | Hastens zin_aenor.400 (the coronation) | event |

### X. The Crown's Old Rights (new expansion branch)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_crowns_old_rights | The Crown's Old Rights (new) | — | 35 | Event *The Rolls of Claim*; opens the category *The Crown's Old Rights*; both redemptions opened | event, unlock |
| the_remount_debt | The Remount Debt (new) | the_crowns_old_rights | 70 | Unlocks *Ride for Naizim*. Event *The Remount Contract*: return the contract to Konori (opinion +30), or let Naizim's resistance against Konori rise. | unlock, map |
| the_treaty_lands | The Treaty Lands (new) | the_remount_debt | 70 | Unlocks *Break the [Treaty]* (four lands) | unlock, map |
| the_smelters_pledge | The Smelters' Pledge (new) | the_crowns_old_rights | 70 | Unlocks *Take Back Owlmead*. Event *The Iron Debt Reckoned*: send 1,000 arms to halve the ledger entry. | unlock, map |
| great_wall | The Wall Gates (moved from F; merges The Wall Charter) | the_smelters_pledge | 70 | Unlocks *Pay Kingson's Watch* and *Charter the Beacon-Towns*; the Paleron forts (side) | unlock, map |
| kingson_gate | The Gate of Kingson (moved from C) | great_wall | 70 | Guarantee Kingson and military access; once the plateau is lost, unlocks *The Plateau Retaken* | diplomacy, unlock |
| the_waste_of_lororotume | The Waste of Lororotume (new) | the_crowns_old_rights | 70 | Starts the mission chain *Raise Dardan Again*. Event: Eronola's claim on the waste, answered with a shared core (Eronola's Mantle-right +20) or refused. | unlock, event |
| the_night_watch | The Night Watch on the Forest (new; replaces Pacify) | the_waste_of_lororotume | 70 | Unlocks *Shutter the Northern Villages* and the men's *Charter a Settlement* | unlock |
| sea_trade | Trade Across the Sea (moved from B) | the_crowns_old_rights | 70 | `zin_holding_reinforce`. Event *Letters from Corogon*: Corogon keeps the seal (it stays through the first crack) or asks for the Kin-Oath (its cost −50%). | event, map |
| the_kin_oath_renewed | The Kin-Oath Renewed (new) | sea_trade; excl the_claims_of_discovery | 70 | Renewal offered to Kradlon, Saopon and Varnondor; unlocks *Renew the Kin-Oath with [crown]* | diplomacy, unlock |
| the_claims_of_discovery | The Claims of Discovery (new) | sea_trade; excl the_kin_oath_renewed | 70 | Claims on two Wennarith coastal states near the crown port and on one lapsed settlement state; war goal on Wennarith; grudge +15 for the whole West | map |
| the_old_rights_kept | The Old Rights Kept (new) | the_treaty_lands \| kingson_gate, the_night_watch \| the_kin_oath_renewed \| the_claims_of_discovery | 70 | Cores on every state the branch won back (Naizim, Gaeletanon, settled waste states, the plateau if held); the Second Mantling needs one crown fewer | map |

### B. The Lake and the Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| great_lake_ports | The Great Lake Ports | — | 70 | Event chain *The Mouth of the Lake*: Safeton's toll bargain (it joins the faction; +25 gold a month) or press the claim on Safeton's west bank (a claim for Aenor; Avenora's Mantle-right +20); lake naval bases (side) | event, diplomacy, map |
| roads_of_parim | The Roads of Aen (merges Canal Works) | great_lake_ports | 70 | Unlocks *Mend the Roads of Aen* | unlock |
| royal_mint | The Royal Mint (moved from A) | great_lake_ports | 70 | +25 gold a month; unlocks *Strike the Jubilee Coin* | mechanic, unlock |
| guild_halls | The Guild Court of Irosem (renamed; merges the Foundries and Arsenals) | roads_of_parim | 70 | Unlocks the MIO *The Guild Court of Irosem* | unlock |
| lake_shipwrights | The Calaron Yards (renamed; merges the Lake Fleet) | great_lake_ports | 70 | Unlocks the MIO *The Huno Yards of Calaron* | unlock |
| eastern_caravans | Gold for the Eastern Courts | royal_mint | 35 | Event to Noris, Stabilo and Alerhia: each that accepts loses one Council foothold, which helps decide which courts kneel to the King of the East | event, mechanic |
| universities | The Universities of Parim and Selen | guild_halls \| lake_shipwrights | 70 | Event *The Physicians' Chairs*: the Houses' physicians (Temple Favour +10, research spirit) or Selen's lorekeepers (Selen's opinion +25; the Old Genealogies' second event fires at once) | event |
| kingdom_of_plenty | A Kingdom of Plenty | universities | 70 | Unlocks *The Crown's Granaries* | unlock |
| kingdoms_armouries | The Kingdom's Armouries | kingdom_of_plenty; available: war gate | 70 | Unlocks *Open the Armouries*; arms factories (side) | unlock |

### M. Aenor Beset

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| aenor_beset | Aenor Beset | — (war flags) | 35 | Opens the category *The Five Fronts* | unlock |
| hold_the_western_shore | Hold the Western Shore | aenor_beset | 70 | Mission *Throw Them Back into the Sea* | unlock |
| the_strait_betrayed | The Strait Betrayed | aenor_beset; available: Leren withdrawal | 70 | Claim on the pilots' quay, or a war goal on it when at war with Lerendor | map |
| against_the_deathless | Against the Deathless Dead | aenor_beset; available: Zol rising | 70 | Unlocks *Burn the Fallen*; *Hallowed Ground* if the scholars opened the spells | unlock |
| the_wall_holds | The Wall Holds | aenor_beset | 70 | Mission *Hold the Wall Gates* | unlock |
| the_southern_front | The Southern Front | aenor_beset; available: Volgan marches | 70 | Guarantee Herez; aid to Mirolon and its exile court if not done | diplomacy |
| fortress_parim | Fortress Parim | hold_the_western_shore \| the_strait_betrayed \| against_the_deathless | 70 | Mission *Hold Parim*; if the Lamp's Peace still stands, it is lifted at the price of one crack; capital forts (side) | unlock, map |
| a_common_cause | A Common Cause | the_wall_holds \| the_southern_front | 35 | Access offers to every realm at war with Volgan or Zol | diplomacy |
| last_stand | The Last Stand of the Middle Kingdom | fortress_parim, a_common_cause | 70 | Event *The Last Stand*: if Hold Parim succeeded, every free realm of men gains Mantle-right +15 toward Parim's holder; spirit (side) | event, mechanic |

### N. The Crown of Aen

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_kingdom_of_ruins | A Kingdom of Ruins | last_stand; available: crowned | 70 | A second *Charter of Equals* to the Oak-sworn sees and free towns (rejoin as chartered members); the ruined states are marked for the Fifth Age | map, event |
| treaties_not_conquest | Treaties, Not Conquest | a_common_cause; available: crowned | 70 | White peace offers to every enemy except Volgan, Zol and the Worshipdom | diplomacy |
| the_fourth_age_ends | The Fourth Age Ends | a_kingdom_of_ruins, treaties_not_conquest | 70 | Loads `aenor_fifth`; event to every country | identity |

### MT. The Mantle of Aen (new)

MT is a conditional parentless block. It opens at fall stage II, when an old crown is released, or at the King's death.

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_mantle_of_aen | The Mantle of Aen | — | 35 | Opens the category *The Mantle of Aen* and its display; *Take [crown] under the Mantle* | unlock |
| letters_to_the_shore_crowns | The Crowns of the Shore | the_mantle_of_aen | 35 | Event to Arcedor, Merandor, Eronola and Aenoro: each states its price; each crown that hears it gains Mantle-right +10 and refuses the Lamp for 180 days | event, mechanic |
| letters_to_the_vale_crowns | The Crowns of the Vale and the Wall | the_mantle_of_aen | 35 | The same for Leimon, Avenora and Torenor | event, mechanic |
| the_shield_law | The Shield of Arcedor | letters_to_the_shore_crowns | 70 | Unlocks *Owe Arcedor Its Horses* and *The Forty Days*; a claimant Arcedor beaten in war becomes a Mantled member on capitulation, not annexed | unlock, map |
| the_ship_law | The Ship Law of Merandor | letters_to_the_shore_crowns | 70 | Unlocks *Give Calaron the Western Keys*; guarantee Merandor if it is free | unlock, diplomacy |
| the_stone_oath | The Stone Oath of Eronola | letters_to_the_shore_crowns | 70 | Unlocks *Swear on the Giants' Stone*; the Folding Terms renounced | unlock, map |
| the_tide_moot | The Tide-Moot of Aenoro | letters_to_the_shore_crowns | 70 | Unlocks *Hear the Tide-Moot* | unlock |
| the_law_of_shares | The Shares of Leimon | letters_to_the_vale_crowns | 70 | Unlocks *Grant Leimon Its Shares*; a folded Leimon's seat is re-sworn (Aenor's core on Tavunel) | unlock, map |
| the_bride_law | The Bride Law of Avenora | letters_to_the_vale_crowns | 70 | Unlocks *Honour the Bride-Contract* | unlock |
| the_pass_law | The Pass Law of Torenor | letters_to_the_vale_crowns | 70 | Unlocks *Keep the Pass Law* | unlock |
| the_second_mantling | The Second Mantling | the_shield_law \| the_ship_law \| the_stone_oath \| the_tide_moot, the_law_of_shares \| the_bride_law \| the_pass_law | 70 | Unlocks the formable *Proclaim the Second Mantling* | unlock |

**Size:** 139 focuses, against 130 today (24 cut, 106 kept, 33 new).

**Why this many:** the tree spans twelve years and five outcomes. The camp branches G, H, J, K, L and V are mostly exclusive in play. Fourteen exclusion pairs and the Hand's ranges close lines. About 85 to 95 focuses can be reached in one game and about 70 completed. The player must choose, and no focus is filler.

## 14. The Fifth Age tree (`aenor_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_fifth_age_dawns | The Fifth Age Dawns | — | 35 | Event chain *The Counting of the Dead* (3 events) marks the realm's ruined states and opens the category *The Mending of the Middle Lands* | event, unlock |
| raise_the_burned_towns | Raise the Burned Towns | the_fifth_age_dawns | 105 | Unlocks the mission family *Raise [state]* | unlock |
| the_homeless_roads | The Roads of the Homeless | the_fifth_age_dawns | 70 | Refugees taken as settlers (manpower; *Charter a Settlement* at half price) or turned away (a raid feud, world activity) | event, mechanic |
| dardan_white_again | Dardan White Again | raise_the_burned_towns; available: Raise Dardan stage 2 done | 105 | Event: release Dardan as a free city in Aenor's faction, or keep it as the crown's second city (victory points, naval base, the Archive's research spirit) | map, identity |
| the_red_oaks | The Red Oaks Burned | the_fifth_age_dawns; available: Zol's servant withdrawn, Umbravel's host beaten or at peace | 105 | War goal (annex) on the Bloody Forest; after conquest, unlocks *Clear the Dens* | map, unlock |
| the_powder_secret | The Powder Secret | raise_the_burned_towns; available: date > 1776.1.1 | 70 | Event: buy the secret (`zin_shared_delving_holds.2` sets `zin_gunpowder`; 600 gold; an entry in the dwarves' ledger) or refuse it | unlock, event |
| the_crowns_inheritance | The Crown's Inheritance | the_fifth_age_dawns | 70 | Opens the men's *Crown's Inheritance* for Aenor | unlock |
| the_successor_crowns | The Successor Crowns | the_crowns_inheritance | 70 | Unlocks *Settle with [realm]* | unlock, map |
| the_middle_lands_mended | The Middle Lands Mended | raise_the_burned_towns, the_successor_crowns | 105 | Cores on every raised state that lost them; *The Mended Realm* replaces *Seventeen Centuries*; checkpoint slot 2 resolved | map |
| the_kings_peace | The King's Peace | I root: `allow_branch` Einar rules | 35 | *A Charter of Equals Kept*: each chartered member confirms or leaves | map, event |
| the_peace_of_the_crossing | The Peace of the Crossing | the_kings_peace | 105 | Mutual guarantees offered to every West Lands and North Lands crown; those that accept have their grudge −30 and Aenor's claims on them dropped | diplomacy |
| the_temples_question | The Temples Question | the_kings_peace | 70 | Event *The Lamps Go Out*; opens the fork | event |
| reopen_the_twelve | Reopen the Temples of the Twelve | the_temples_question; excl the_one_gods_houses | 70 | Lamp-turned states turned back; mission *The Zealots of the Auric* | map, unlock |
| the_one_gods_houses | Let the One God's Houses Stand | the_temples_question; excl reopen_the_twelve | 70 | The Houses' relief stays (stability +10%); the Temple Wardens leave Aenor's service; the zealots go abroad | identity, mechanic |
| what_the_necklace_keeps | What the Necklace Keeps | the_kings_peace | 70 | Event chain with three choices; each sets a flag for the later checkpoints and never states an effect | event |
| the_ember_hunt | The Ember Hunt | the_kings_peace | 105 | War goal on the holder of Mirolon's states; *Restore Mirolon* (release) | map |
| the_gala_embassy | An Embassy to Gala | the_kings_peace | 70 | Event: alliance with guarantees both ways, elven volunteers, or the Gala sail home | diplomacy |
| the_god_who_refused | The King Who Is Not a God | what_the_necklace_keeps | 70 | Event chain: refuse the cult (stability −5%; the Oak-Sworn keep their oath) or let it be (party names change) | event, identity |
| the_dark_king_freed | The Dark King Freed | the_ember_hunt | 105 | Glo's light on Kerath (K144). Success: Goldoroth's government changes and it joins the faction. Failure: war goal on Goldoroth. | diplomacy, map |
| the_plateau_resettled | The Plateau Resettled | the_kings_peace; available: the plateau lost or ruined | 70 | Kingson restored with the Ember Houses (release, or war goal) | map |
| under_one_oak | Under One Oak | the_peace_of_the_crossing, reopen_the_twelve \| the_one_gods_houses, the_dark_king_freed \| the_plateau_resettled | 140 | The faction renamed *The Oak Crowns*; the Mantled title and flag (question 2) | identity, diplomacy |
| the_long_mending | The Long Mending | II root: `allow_branch` the King endures, the Regency, the Oath of Equals or the Captains | 35 | Event *The Debts of the Golden Years* | event, mechanic |
| the_childless_crown | The Childless Crown | the_long_mending | 70 | The heir: Eronel, the old line, or an elective crown among the six | identity |
| the_debts_called_in | The Debts Called In | the_long_mending | 70 | Mission *The Merchant Houses' Reckoning* | unlock, map |
| the_lake_ring_returned | The Lake Ring Returned | the_long_mending | 105 | Unlocks *Bring [see] Back to Parim* | unlock, map |
| the_other_crown | The Other Crown | the_childless_crown; available: Einar crowned in another Aenor realm | 70 | Recognise him (Aenor becomes his chartered member) or contest him (war goal) | map |
| the_mantling_by_consent | The Mantling by Consent | the_childless_crown | 105 | The Mantle reopens at half price | unlock |
| the_gilded_peace | The Gilded Peace | the_lake_ring_returned, the_mantling_by_consent | 105 | Government form fixed: the Regency's crown made law, or the federation *The Free Crowns of Aenor* | identity |
| parim_alone | Parim Alone | III root: `allow_branch` 3 states or fewer, or in exile | 35 | Event *The Bluff and the Lake*; unlocks *Raise the Lake Ring* | unlock, event |
| the_court_in_exile | The Court in Exile | parim_alone; available: exiled | 70 | Mission *Send Word from Exile*; the court returns home on regaining Parim | identity |
| the_war_of_the_ring | The War of the Lake Ring | parim_alone | 70 | War goals on the three nearest sees or free towns that refused the charter | map |
| the_old_crowns_courted | The Old Crowns Courted | parim_alone | 70 | The Mantle reopens; crowns that follow the Crown gain Mantle-right +15 | unlock |
| the_western_holders | The Western Holders | the_war_of_the_ring; available: a western crown holds lake land | 70 | Buy them out (gold, the western strain) or drive them off (war goal) | map |
| aenor_remade | Aenor Remade | the_old_crowns_courted, the_war_of_the_ring | 105 | The Second Mantling opens with three crowns needed | unlock |
| under_another_star | Under Another's Star | IV root: `allow_branch` a Sworn Realm of the Kingdom of Light or of Volgan | 35 | Event: the overlord's oath is tested | event |
| the_lamp_gutters | The Lamp Gutters | under_another_star; available: the Kingdom is overlord and `zin_afrit_dead` | 70 | Stay the faith's heartland (the Kingdom's crown lands transferred to Aenor) or break free (independence war) | map |
| the_black_oath_broken | The Black Oath Broken | under_another_star; available: Volgan is overlord | 70 | War of independence against the Children of Volgan | map |
| the_faithful_realm | The Faithful Realm | the_lamp_gutters; excl the_lamp_broken | 105 | Cosmetic and faith of the heartland; claims on Lamp sees beyond its borders | identity, map |
| the_lamp_broken | The Lamp Broken | the_lamp_gutters \| the_black_oath_broken; excl the_faithful_realm | 105 | Cosmetic dropped; the Twelve reopened; claims on its old lands | identity, map |
| a_crown_of_its_own | A Crown of Its Own | the_faithful_realm \| the_lamp_broken | 105 | The Second Mantling opens with three crowns needed | unlock |
| the_reckoning_foretold | The Reckoning Foretold | any outcome capstone; available: date > 1780 and the one god's faith survives somewhere | 70 | Event chain; mission *The Reckoning Preached* | event, unlock |
| the_count_of_the_dead | The Count of the Dead | the_fifth_age_dawns; available: date > 1785 and Zol stirring (Umbravel spec flag) | 70 | *Ward the Northern Shore* and the Lantern Ward reopen; faction goal *The Watch on the Dead North* | event, diplomacy |
| the_heirs_question | The Heir's Question | the_fifth_age_dawns; available: date > 1785 | 70 | The succession offered as options (Einar's fate never stated; realm life's heirs for the others) | identity |
| the_second_charter_of_parim | The Second Charter of Parim | the_middle_lands_mended, the_heirs_question; available: date > 1795 | 105 | The government stance for the coming age; the faction's manifest set (`set_faction_manifest`) | identity, diplomacy |

**Size:** 44 focuses. One game sees the 9 shared and 4 late focuses plus one outcome block of 6 to 12, so about 19 to 25. The forty years are carried with them by mission families (*Raise [state]*, *Clear the Dens*, *Settle with [realm]*), the men's system, world events and regional wars (answer 274).

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. No action has more than four spendable cost types.

### 15.1 The Scattered Crowns (`zin_fall_cat_crowns`, exists)

| Decision (id) | Unlocked by | Shown when | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| A Feast at Parim (exists) | — | Gold ranges | 25 PP (vain) or 50 | Gilt +6, corruption +3, Hand −0.05 | 60 d | as T1 |
| A Triumph in the Gilded Street (exists; regated) | gilded_halls | Gold ranges | 35 or 70 PP | Gilt +10, army XP −5, Hand −0.05 | 180 d | as T1 |
| A Crown for [realm] (exists) | stage III | Gold ranges or the Charters' Rule | 50 PP | release as a crowned subject; Gilt +10 | 90 d | as T1 |
| `zin_aenor_sell_seat` Sell a Seat at Parim | sale_of_offices | Gold ranges; target: a sworn seat in rings 3 to 9 | none (gains +100 gold) | The seat becomes a rootless lordship (`zin_pp_men_grant_lordship`): its realm keeps only a claim. Gilt +3, Hand −0.05. It lapses to the Claimant when the Gilt falls below 40. | 120 d | historical 30 below 300 gold; free course by gold need |
| `zin_aenor_borrow_houses` Borrow from the Merchant Houses | merchant_princes | any | none (gains +300 gold) | Starts the mission *Repay the Houses* (730 d: repay 350 gold). Failure: corruption +10 and Court camp +15 at the succession. | once per 3 years | when gold < 150 |
| `zin_aenor_jubilee_coin` Strike the Jubilee Coin | royal_mint | any | 150 gold | Gilt +8, corruption +3 | 180 d | when Gilt < 60 |
| `zin_aenor_reswear` Re-swear by Law | honest_ledgers | the Charters' Rule; target: a lapsed seat with compliance ≥ 40, resistance < 25, ring ≤ 5 (any ring after a moot) | 75 PP, 100 gold, the lord sent to court as a hostage councillor (doubled under the vain King) | Aenor's core restored; the hold becomes sworn; Hand +0.05 toward the centre; Court camp −2 | 120 d per seat | free course when Golden Cause ≥ 40 |
| `zin_aenor_recall_office` Recall a Sold Office | court_of_accounts | the Charters' Rule; target: a rootless bought seat | 150 gold | The seat's own realm core restored; the hold sworn; corruption −5 | 120 d | free course |
| Honest Ledgers (exists; regated) | honest_ledgers | the Charters' Rule | 100 or 50 PP | every held realm +5 loyalty; corruption −5 | 180 d | as T1 |
| `zin_aenor_buy_rolls` Buy the Captains' Rolls | crown_purse | target: a rootless march hold | 50 gold per year owed (about 200); 25 gold yearly upkeep | The hold stays sworn through cracks while paid; its captain will not ride with the Marcher Captains | per hold | free course, rings bordering Parim's ring |
| `zin_aenor_houses_relief` The Houses' Relief | houses_of_the_first_light | target: a held realm with loyalty < 40, or a restless seat | Temple Favour +3 (a cost) | Loyalty +15 / resistance target −10 for a year; the target's footholds +1 | 90 d per target | historical 50 |
| Send the Golden Guard (exists; retargeted to seats) | golden_guard | Iron ranges | 5,000 manpower, 500 arms | Garrison suppression or loyalty +15; neighbours' resistance target +2 for a year; Gathering Dark +1; Hand +0.05 | 120 d | Iron AI only |
| `zin_aenor_strike_roll` Strike the Roll | kings_host | Iron ranges; target: a lapsed seat with Aenor's garrison and resistance < 50 | a crack in that ring at once (−10 Gilt); neighbours' resistance target +8 for a year; fealty −10 | The realm's own core removed (rootless); Hand +0.05 | 180 d | never in rings 1 to 3 |
| `zin_aenor_mend_roads` Mend the Roads of Aen | roads_of_parim | target: a lapsed or restless seat | 75 gold, one civilian factory's work queued there | Infrastructure +1, compliance +10, resistance target −5 for 365 d | 60 d per state | free course |
| Restore the Charter of [realm] (exists; moved here) | restore_by_force | Iron ranges or the Captains | 75 PP, 25 army XP | Puppet war goal; Hand +0.05 | — | 5; 0 with `zin_aenor_no_crown_by_force` |
| `zin_aenor_buy_crown_back` Buy a Crown Back | regency_of_gold | Court rules; target: a free old crown or lesser realm of men with opinion ≥ 25 | 250 gold, 50 PP | Event at the target: return as a crowned subject or refuse | 180 d | Regency AI |
| `zin_aenor_grey_company` Hire the Grey Company | treasury_of_war | Court rules or at war | 300 gold | Two Grey Company divisions for 365 d. If unpaid at the end, or if Aenor is losing, they may change sides (event). | 365 d | at war and gold ≥ 400 |

### 15.2 The Mantle of Aen (new)

**Shown to:** the Mantle's holder. **AI:** weighted by Mantle-right ×3 under the Host.

| Decision (id) | Unlocked by | Conditions | Cost | Effect |
| --- | --- | --- | --- | --- |
| `zin_mantle_shares` Grant Leimon Its Shares | the_law_of_shares | Leimon free or crowned; a crown-land state on Leimon's border | that state transferred, 100 gold | Mantle-right +40 (a folded Leimon's seat is re-sworn instead); 365 d |
| `zin_mantle_horses` Owe Arcedor Its Horses | the_shield_law | Arcedor free or crowned, not a claimant at war | 1,000 arms, 300 mounts, 100 gold | Mantle-right +30 and the mission *The Forty Days*: share a war for 40 days, or keep 2 divisions in its border states for 40 days while it is threatened (+40) |
| `zin_mantle_keys` Give Calaron the Western Keys | the_ship_law | Merandor free and coastal; Aenor holds the crown port | the crown port transferred, 25 navy XP | Mantle-right +60 |
| `zin_mantle_stone` Swear on the Giants' Stone | the_stone_oath | Hirolon in the faction, opinion ≥ 50, Cairn Accord unbroken | 75 PP; Eronola gains a core on the Lororotume waste | `zin_pp_giants_stone_set` (Aenor and Eronola, 20 years); Mantle-right +60 |
| `zin_mantle_bride` Honour the Bride-Contract | the_bride_law | the Merez queen lives, or a realm-life match with House Merez stands | 200 gold; Avenora gains a claim on Safeton's west bank | Mantle-right +70 |
| `zin_mantle_pass` Keep the Pass Law | the_pass_law | Paleron held by Aenor or Torenor; Torenor's temples of the Twelve; Gaeletanon redeemed or its debt halved | 50 PP; the Gates' tolls go to Torenor (−10 gold a month) | Mantle-right +60 |
| `zin_mantle_tide` Hear the Tide-Moot | the_tide_moot | naval base 3 at Suvaira; five ships in the isle's port | 50 PP, 25 navy XP | Mantle-right +50, or +100 when ruled by the Heir |
| `zin_mantle_take` Take [crown] under the Mantle | the_mantle_of_aen | target's Mantle-right = 100 | 50 PP | Chartered member under its law (Free Charter); cores on its seats where folded; Gilt +10 |
| `zin_mantle_proclaim` Proclaim the Second Mantling | the_second_mantling | section 5.2 | 100 PP, 300 gold | Formable (section 5.2); news event |

### 15.3 The Crown's Old Rights (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | AI |
| --- | --- | --- | --- | --- | --- |
| `zin_rights_pay_remount` Pay the Remount Debt | audit_treasury \| the_crowns_old_rights (or the feast's answer) | Konori owns Naizim | 400 gold | Event at Konori. Accept: Naizim is transferred and opinion +30. Refuse: opinion −20 both ways. | gold ≥ 600, at peace |
| `zin_rights_ride_naizim` Ride for Naizim | the_remount_debt | not at war with Konori; Konori not at war with Volgan | 25 army XP, 25 PP | Border war (`zin_pp_border_war`) over Naizim. Win: the state. Lose: Konori claims Tirizetume and Aenor takes a crack of 10 Gilt. Konori leaves the faction either way. | 0 historical; free course only if Konori is weaker |
| `zin_rights_pay_iron` Pay the Iron Debt | audit_treasury \| the_crowns_old_rights | Dovhrim owns Gaeletanon | 500 gold, 1,000 arms | Gaeletanon transferred; ledger entry cleared (`zin_pp_dwarves_ledger_add`) | gold ≥ 700 |
| `zin_rights_owlmead` Take Back Owlmead | the_smelters_pledge | not at war | 25 army XP | Border war over Gaeletanon. Win: the state, but Dovhrim leaves the faction, withholds its iron, and records a blood debt. Lose: Dovhrim claims a Torenor state. | as Ride |
| `zin_rights_break_treaty` Break the [Treaty] (targeted, 4 lands) | the_treaty_lands; the Lamp's Peace by kings_own_counsel | the price can be paid; the Lamp's Peace not while the Houses' loan stands | 50 PP plus the land's price (section 5.3) | `set_demilitarized_zone = no` | Iron Hand or plot exposed only |
| Mission `zin_rights_survey` The Survey of the Waste | the_waste_of_lororotume | — | 120 d: a division in each waste state for 60 d | Infrastructure +1 in each waste state | at peace |
| Mission `zin_rights_settlers` The Settlers' Road | the survey | — | 240 d: 20,000 manpower, 200 gold, infrastructure 2 in the first waste state | `set_state_category` raised; settlers' event | — |
| Mission `zin_rights_white_charter` The White Charter | the settlers | — | 365 d: a dockyard or civilian factory in the coast state beside the ruin | Dardan's charter renewed. The stone watchers wake: Wardon is released; treat with it (guarantee) or drive it out (war goal). | treat 80 |
| `zin_rights_shutter` Shutter the Northern Villages | the_night_watch | target: a state on the Bloody Forest's border | 25 gold, 1,000 manpower | State modifier *Shuttered at Dusk* for 365 d (the forest's night raids fail more often); Golden Cause +2 | beast raids nearby |
| `zin_rights_kingson_watch` Pay Kingson's Watch | great_wall | Kingson exists, in the faction | 50 gold every 90 d | Kingson +1 fort level on its eastern states and two Kingson divisions raised; Zarghoroth's war needs more | historical 0; free course when Zarghoroth borders |
| `zin_rights_beacons` Charter the Beacon-Towns | great_wall | Aenor holds Velmeron's states | the land, 50 gold | Velmeron released as a chartered free town subject; intel on Zarghoroth and the eastern host (`add_intel`) | free course |
| `zin_rights_plateau` The Plateau Retaken | kingson_gate | Kingson's plateau held by a realm outside the Oath | 50 PP, 25 army XP | War goal on the holder; on success Kingson restored as an ally (a chartered dominion under the Iron Hand) | when strong enough |
| `zin_rights_kin_oath` Renew the Kin-Oath with [crown] | the_kin_oath_renewed | target Kradlon, Saopon, Varnondor, or a western settler crown with grudge ≤ 40 | 100 gold, a grain shipment (open ports kept) | Event. Accept: guarantee, grudge −20, `zin_west_kin_oath` (it refuses the Crossing's pledge call). | grudge ≥ 45 |
| `zin_rights_ride_quay` Ride for the Quay | the_pilots_quay | strait standing ≤ −40 | 25 army XP | Border war over the pilots' quay | Iron AI |
| Subsidise a Western Court (exists, economy spec) | sea_trade | — | as its spec | grudge −10 | — |

### 15.4 The Oath of Parim (`zin_aenor_cat_concord`, exists)

The existing *Convene the Oath Moot*, *Call the Oath Levy* and *Reissue the Charter of [Dominion]* keep their own specs. Their unlocks are now the focuses tabled above.

| Decision (id) | Unlocked by | Conditions | Cost | Effect | AI |
| --- | --- | --- | --- | --- | --- |
| `zin_oath_charters_offered` The Charters Offered | royal_envoys | target: a free realm-of-men member, not at war with Aenor, opinion ≥ 50 | 50 PP, 100 gold | Event. Swear: chartered dominion with a Free Charter, guarantee, loyalty 60. Decline: opinion −5. | the target accepts when small and the Gathering Dark ≥ 30, or when it borders a hostile realm; 180 d per target |
| `zin_oath_armouries` Open the Armouries | kingdoms_armouries | target: a member at war with Volgan, Zol or a western host | 1,000 arms | `send_equipment`; faction influence +; opinion +15 | at war; 60 d |

### 15.5 The Golden Cause (`zin_aenor_cat_lost_cause`, exists)

The existing *Raise a Frontier Company*, *Offer an Honorary Crown* and *Call [Crown] to the Shield* keep their own specs.

| Decision (id) | Unlocked by | Conditions | Cost | Effect | AI |
| --- | --- | --- | --- | --- | --- |
| `zin_cause_ward_shore` Ward the Northern Shore | black_ships | target: a coastal state facing the Kusmeel | 50 gold, 25 army XP | *Warded Shore* for 180 d (Zol's dead who land there suffer attrition; defence); Lantern Ward progress +20% | after the black ships |
| Mission `zin_cause_south_pass` Garrison the South Pass | the_south_pass | — | 90 d: three divisions in Herez's pass states | Herez opinion +20 and Volgan's strength −5. Timeout: Herez opinion −10. | Gathering Dark ≥ 30 |
| `zin_cause_oak_sworn` Raise the Oak-Sworn | the_oak_sworn | sworn to the Heir | 3,000 manpower, 500 arms | One Oak-Sworn knight brigade | 120 d |
| `zin_cause_skyblood` Call the Skyblood | dragon_banner | Irukir exists, opinion ≥ 25 | 100 PP, 150 gold | Event at Irukir: a dragon wing lent for 365 d [unverified equipment] | — |

### 15.6 The King's Health (exists)

*Question the Royal Physicians* can now also be opened by `court_of_accounts`. The rest of the chain is unchanged.

### 15.7 The Temples of Parim (new)

| Decision (id) | Unlocked by | Cost | Effect | Cooldown |
| --- | --- | --- | --- | --- |
| `zin_temple_levy_rolls` Levy by the Rolls | birth_rolls | 25 PP; Temple Favour +5 | +20,000 manpower | 365 d |
| `zin_temple_wardens` Raise the Temple Wardens | temple_wardens | 2,000 manpower, 300 arms, 50 gold | One Temple Warden brigade, strong against Zol's dead | 120 d |
| `zin_temple_name_men` Name the Keeper's Men | the_hidden_hand | 50 PP | Temple Favour −10; Court camp −5; not while Council dominant | 90 d |

### 15.8 The Five Fronts (new; opened by aenor_beset)

| Decision or mission | Unlocked by | Terms | Success | Failure or cost |
| --- | --- | --- | --- | --- |
| Mission *Throw Them Back into the Sea* | hold_the_western_shore | 120 d: no western division on Aenor's coast states | Western strain +20; grudge −10 for every West Lands host | a crack of 10 Gilt |
| Mission *Hold the Wall Gates* | the_wall_holds | 180 d: Paleron held | Kingson cannot be taken from the west; the eastern host's road over the Wall closed | Kingson's forts −1 |
| Mission *Hold Parim* | fortress_parim | 180 d: Parim's state held and the shore remilitarised | Mantle-right bonus for *The Last Stand*; Gilt +10 | a crack of 25 Gilt |
| `zin_front_lake_levy` The Lake Levy | mobilise_the_realm | 25 PP, stability −5% | +25,000 manpower | 365 d cooldown |
| `zin_front_burn_fallen` Burn the Fallen | against_the_deathless | 25 PP, stability −2% | For 90 d Zol's dead cannot raise from Aenor's battle dead (the flag is read by the Zol spec: a dependency) | 120 d cooldown |

### 15.9 The Viceroy's Seals (new)

| Decision (id) | Unlocked by | Cost | Effect |
| --- | --- | --- | --- |
| `zin_viceroy_knights` Raise the Knights of the Auric | knights_of_the_auric | 2,000 manpower, 100 gold | One crusader brigade |
| `zin_viceroy_carry_auric` Carry the Auric to [realm] | knights_of_the_auric | 50 PP | Puppet war goal on a refuser realm of men of the Middle Lands not sworn to the Heir; on capitulation it kneels (`zin_light_kneel`) |
| `zin_viceroy_hide_men` Hide the Old Crown's Men | the_last_loyalists | 50 gold | Golden Cause +10, footholds −1; one time in five the Quiet Hand finds them (event: −20 Golden Cause) |

### 15.10 The Fifth Age categories (proposed)

**The Mending of the Middle Lands:**
- *Raise [state]* (mission, 180 d): 5,000 manpower and construction in the state; the ruin's modifier ends, infrastructure +1, its victory point restored.
- *Clear the Dens* (mission, 240 d per Bloody Forest state): a division holds the state with compliance ≥ 30; the state category is raised and a settler core added.
- *Settle with [realm]*: a peace charter (chartered member), a border settlement (`zin_pp_border_war` over one disputed state), or recognition (opinion +30, claims dropped).
- The men's *Charter a Settlement* and *Crown's Inheritance*.

**The outcome missions:**
- *The Zealots of the Auric* (180 d). Answer with Temple Wardens in the sees, or up to two sees rise (`start_civil_war`, small).
- *The Merchant Houses' Reckoning* (180 d). Pay 800 gold, or the Golden Court lands rise if Court support is 30 or more.
- *Raise the Lake Ring* and *Bring [see] Back to Parim*: a charter for 100 gold and 50 PP, or a war goal.
- *Send Word from Exile* (mission, 120 d). An exile's legitimacy +10.
- *The Reckoning Preached* (180 d). The zealots' preachers raise resistance targets; answered by Temple Wardens or by tolerance (stability −5%).

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions and missions unlocked |
| --- | --- | --- | --- | --- | --- | --- |
| R1 Gold (A Gold line, H) | 0 | 0 (holds kept by paying) | 2 | 1 (Arcedor) + n (Buy a Crown Back, A Crown for) | 2 (Eronel crowned, the Gilded Crown) | 6 |
| R2 Law (A Law line, C, J) | 0 | up to 9 lapsed seats + 12 bought seats (Re-swear, Recall) | 0 | 1 (Arcedor, by the Ledger) + n (Charters Offered, Letters to the Free) | 1 (the Free Crowns) | 9 |
| R3 Iron (F, L) | 1 | 0 (Strike the Roll removes them) | n (Restore the Charter) + 1 border war | 1 (Fotan's homage) + n (puppets) | 2 (the Captains' rule; laws) | 5 |
| R4 Old Rights (X) | 3 | 2 to 6 (the capstone) | 2 (Discovery, the Plateau) + 1 (Wardon) + 2 border wars | 1 (Velmeron) + 1 (Kingson restored) | 0 | 14 (3 of them missions) |
| R5 Golden Cause and the South (D) | 3 (Mirolon's passes) | 0 | 0 | 0 (exile court; guarantees of Mirolon and Herez) | 0 (the agency is a system) | 10 (raid, 2 projects, agency, mission, decisions) |
| R6 Temples and the Viceroy (E, V) | up to 8 (the lake ring) | 0 | 1 + n (Carry the Auric) | n (for the Kingdom) | 3 (Merovan, Aenor of the Auric, the Lamp broken) | 7 |
| R7 The Heir and the Mantle (K, MT) | 0 | Tavunel + every owned state of Mantled crowns | 1 (Parim) | up to 7 Mantled crowns | 1 (the formable) | 12 (1 mission) |
| R8 The Lake and the Roads (B) | 1 (Safeton's west bank) | 0 | 0 | 0 | 0 | 4 + 2 MIOs |
| R9 Beset and the Crown (M, N) | 1 (the quay) | 0 | 1 | n (Charter of Equals) | 1 (the Fifth Age tree) | 5 (3 of them missions) |
| R10 The King Endures (G) | 0 | 0 | 1 | 0 | 2 (Merovan removed; Edranel the Sobered) | 0 |
| Fifth Age shared | 0 | every raised state | 1 + n (Settle with) | n | 2 (Dardan; the Mended Realm) | 5 mission families and decisions |
| Fifth Age I | 0 | 0 | 2 to 3 | n (charters) + Mirolon and Kingson released | 3 | 1 mission |
| Fifth Age II | 0 | 0 | n | 1 (to the other crown) | 2 | 2 |
| Fifth Age III | 0 | 0 | 3 to 4 | n | 2 | 2 |
| Fifth Age IV | n | 0 | 1 | 0 | 2 | 0 |

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| A The Golden Court | 0 to 6 | 0 to 5 | Root at 3; Gold line at 0 to 2, Law line at 4 to 6; the Purse's four children on row 5 |
| G The King Endures | 0 to 2 | 7 to 10 | conditional parentless, one empty row under A |
| H The Regency of Gold | 4 to 6 | 6 to 10 | under regency_of_gold |
| D The Golden Cause | 8 to 12 | 0 to 7 | three lanes: court 8, frontier 10, scholars 12 |
| K Call the Heir | 8 to 12 | 9 to 13 | under proof_of_blood |
| X The Crown's Old Rights | 14 to 22 | 0 to 5 | root at 18; lanes at 14, 16, 18 and 21 (with its fork at 20 and 22); capstone at 18 |
| B The Lake and the Roads | 14 to 22 | 7 to 12 | ungated short block under X (the K189 second-pass precedent) |
| C The Oath of Parim | 24 to 28 | 0 to 6 | |
| J The Oath of Equals | 24 to 28 | 7 to 10 | |
| E The Temples | 30 to 34 | 0 to 5 | exclusive pair side by side; the linear detour is removed |
| V The Gilded Viceroy | 30 to 34 | 7 to 11 | conditional parentless, under E by its matter |
| F The Army and the Strait | 36 to 40 | 0 to 6 | |
| L The Abandoned Throne | 36 to 40 | 7 to 9 | |
| M Aenor Beset | 36 to 40 | 11 to 14 | Focus Navigation shortcut, as K189 asked |
| N The Crown of Aen | 36 to 40 | 15 to 17 | |
| MT The Mantle of Aen | 14 to 28 | 14 to 17 | conditional parentless; root at 21; sub-roots at 17 and 25; Shore laws at 14 to 20, Vale laws at 23 to 27 |

- **Width:** 41 columns (x 0 to 40). **Depth:** about 18 rows.
- **Fifth Age tree:**
  - the shared block on the top band at 14 to 26;
  - I at 0 to 12;
  - II at 28 to 34;
  - III and IV as conditional blocks at 36 to 40;
  - the late block centred under the shared block.

  Its own cap is 42 columns.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| dismiss_flatterers, royal_triumph, golden_tribute | cut, folded into court_of_accounts and gilded_halls | flat political power, stability and Gilt |
| market_charters, canal_works, lake_fleet, royal_foundries, arsenals_of_parim | merged into the Lake Ports, the Roads and the two MIOs | buildings only |
| tribute_roads, wall_charter | cut, and merged into great_wall | duplicate loyalty and fort rewards |
| triumph_of_the_league, honorary_crowns, rangers_of_selen | merged into the Gilded Halls, the King's League and the Accord with Selen | duplicates |
| temple_schools, royal_almoners, blessed_crown | cut | spirits only; the trap is kept in the Houses, the Rolls and the Feast |
| drill_fields, new_doctrine, wall_garrisons, coastal_watch | cut | modifiers and buildings; the Wall and the strait live in X and F |
| pacify_bloody_forest | replaced: *The Night Watch* (Fourth Age) and *The Red Oaks* (Fifth Age) | the forest is Umbravel's subject (answer 127); question 3 |
| gold_for_the_dominions, light_of_glo, levy_of_the_lake | cut, or replaced by The Oak-Sworn and The Lake Levy decision | duplicate loyalty; spirit only |
| Kept and reworked | the court and succession crisis (A, G, H, J, K, L), the Oath of Parim, the Temples' trap, the fall's hooks, the war and coronation blocks | each now carries a real reward |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| Under One Mantle | Proclaim the Second Mantling with all six crowns won by their own laws | `zin_mantle_proclaim` taken; six Mantled flags; no *Restore the Charter* or *Strike the Roll* used | very hard |
| Every Debt Paid | Redeem Naizim and Gaeletanon by payment and pay every captain's roll before 4A 1755 | both redemption flags; no unpaid march hold; date | hard |
| The White City | Complete *Raise Dardan Again* and keep peace with the stone watchers | the three mission flags; Wardon exists and is not at war with you | hard |
| No Parim Door | Renew the Kin-Oath with three western crowns, none of which joins the Western Crossing | three `zin_west_kin_oath` flags; none in the crossing host | very hard |
| The Sober King | Expose the plot, win the Council's War and reach 1760 with the King alive and Parim held | `zin_golden_king_survives`; date; Parim owned | very hard |
| The Shore Is Ours | Lift the Lamp's Peace and hold Parim through the Harvest of 1755 | the treaty broken; *Hold Parim* succeeded | hard |
| The Gates Held | Complete *Hold the Wall Gates*, with Kingson standing in 1760 | mission flag; Kingson exists and is not a Zarghoroth subject | hard |
| The Forty Days | Mantle Arcedor through the Shield Law after beating Eronel's claim in war | Arcedor capitulated to you, then Mantled | hard |
| No Crown Taken by Force | Reach the coronation as the Heir's realm without the Iron tools and with ten sworn crowns | `zin_einar_crowned`; no Iron decisions used; Oak Oath count ≥ 10 | hard |
| The Lamp Broken | As the viceroy, break with the Lamp and retake the lake ring | `break_the_lamp`; lake-ring states owned | very hard |
| Parim Again | Fall to Parim alone, then proclaim the Second Mantling before 1800 | `parim_alone`; `zin_mantle_proclaim`; date | very hard |
| Mirolon Restored | Host Mirolon's exile court and release Mirolon on its own land | the exile flag; *The Ember Hunt* release | hard |
| The Red Oaks Fall | Clear and settle every Bloody Forest state by 1800 | *Clear the Dens* on all of them | very hard |
| The Dark King Freed | Free Kerath of Goldoroth by Glo's light | `the_dark_king_freed` with the freed outcome | hard |

## 20. Open questions for the owner (the work proceeds on the recommendation)

1. **May an Aenor that is not the Heir's press its old claims on the West by war (*The Claims of Discovery*)?** Recommended: yes, off the historical path only. The claims are limited to the coast around the crown port and one lapsed settlement state, and the route brings the Western Crossing a year earlier. The West is never reconquered whole.
2. **After the Second Mantling, do the six crowns stay as chartered member realms on the map, or fold back into one Aenor?** Recommended: they stay as members. A crown may fold in only by its own consent in the Fifth Age. The realm keeps the name Aenor (canon) and gains a Mantled flag and the title High King of Aenor.
3. **Should a war on the Bloody Forest wait until Zol's servant is driven back?** The forest is Umbravel's subject, so a war on it may wake Umbravel early [unverified]. Recommended: yes. The Fourth Age gives the Night Watch and the Dusk Ride; the war and the settlement come in the Fifth Age.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 33 Fourth Age and 44 Fifth Age focuses. Motifs:
  - the Mantle: each crown's world-bible mark (a loaf in shares, a crown hung on a spear, a white cord knot, an open hand palm down, a split gold ring, a stopped war-horn, the isle's roundels);
  - the Old Rights: a remount contract, an ingot under seal, a field of standing stones, the Wall Gates, a beacon chain, the white charter, a shuttered window at dusk;
  - the viceroy: the Auric over a gilded crown.
- **Decision icons:** about 45 new; category icons for *The Mantle of Aen*, *The Crown's Old Rights*, *The Temples of Parim*, *The Five Fronts*, *The Viceroy's Seals* and *The Mending of the Middle Lands*.
- **Scripted GUI:** a concept picture of the whole *Mantle of Aen* display, seven crown cartouches, standing frames and Mantle-right bars, all generated (no code art).
- **Balance of power:** the Golden Hand and Iron Hand side icons and range icons, replacing the `crown_gold` and `crown_iron` stand-ins.
- **Systems:** two MIO emblems; *The Dusk Ride* map and target icons; the emblem of *The Watch of the Golden Cause*.
- **Event pictures:** The Feast of Petitions, The Rolls of Claim, The Remount Contract, The Treaty Lands, The Survey of the Waste, The White Charter and the stone watchers, Shuttered at Dusk, The Mouth of the Lake, The Kin-Oath, The Grains of the Crown, The Rolls of Aen, The Proof Shown, The Houses' Offer, Behind the Auric, The Viceroy's Oath, the Crowns' Terms, the Stone Oath, the Bride-Contract, the Tide-Moot, The Second Mantling (news), The Counting of the Dead, Dardan White Again, The Red Oaks Burned, The Powder Secret, The Lamps Go Out, The Dark King Freed.
- **Flags:** Aenor of the Auric, the Mantled Aenor, the Free Crowns of Aenor, the Gilded Crown, Dardan as a free city; checks for Velmeron and Wardon.
- **Portraits** (men drawn directly, answer 285): Edranel the Sobered, three march captains, the Grey Company's captain, the Temple Wardens' captain, the Oak-Sworn knight-captain, and a freed Kerath; Merovan if he has none.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs] (installed `effects_documentation.md` and `common/*/_documentation.md`): `start_border_war`, `set_power_balance`, `add_power_balance_value`, `add_faction_goal`, `set_faction_rule`, `set_faction_manifest`, `create_intelligence_agency`, `add_mio_funds_gain_factor`, `set_demilitarized_zone`, `set_state_category`, `become_exiled_in`, `add_resistance_target`, `add_compliance`, `transfer_state`, `set_cosmetic_tag`, and raids, special projects and faction goals.
- [vanilla-confirmed 1.19.4.1]: `load_focus_tree` (`events/LAR_Spain.txt`), formables (`form_scandinavia`), annexation by focus (`GER_anschluss`, `GER_demand_sudetenland`), union branches (`habsburg_joint.txt`).
- [unverified]: the mount and dragon-wing equipment names, and whether an overlord joins a war on its wild subject.

**Gate change (required, or the enforced build fails on real rewards):** `tools/content/checks/focus_substance.mjs` must:
- read `common/military_industrial_organization/`, `common/raids/`, `common/special_projects/`, `common/bop/`, `common/factions/` and `common/intelligence_agencies/` as readers;
- count `add_advisor_role` and `remove_advisor_role` (identity), `create_intelligence_agency` (unlock), `start_border_war`, `set_demilitarized_zone` and `set_state_category` (map), and `add_faction_goal`, `set_faction_rule`, `set_faction_name` and `set_faction_manifest` (diplomacy).

Add `aenor` and `aenor_fifth` to `data/focus_substance.json` in the same change.

**Coordination and moved semantics:**
- The fall's way flags are replaced by the Hand's range triggers; update `docs/aenor_fall.md`.
- K180 §6.4's hold tools are specified here (section 15.1). The realms lane's C3 should build from these definitions (lead to confirm).
- `ledger_of_heirs` moves before the King's death.
- `king_without_a_house` now hangs from `proof_of_blood`.

**MCP routes required:**
- focus: inspect, render and rewrite before and after;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the Mantle display: `hoi4.gui_inspect` and `hoi4.gui_render` under `hoi4-scripted-gui`;
- the powder link: `hoi4.tech_inspect`, `hoi4.tech_render` and the tech compare;
- the new raid: `hoi4.system_inspect` with `kind: raid`.

## 23. Promotion and prior plans

- **No unresolved addendum for this tree exists.** `docs/plans/aenor_fall/` holds the fall mechanic's K162 and K180 tranche plans, which are queued and owned by the realms lane. This plan depends on K180's M0 and C3 for the lesser realms' ladder. Until K180 is built, the hold tools act on the realms the T1 fall already holds.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/aenor.md`;
  - section 5.2 becomes `docs/specs/04_mechanics/aenor_mantle.md`;
  - section 5.1 joins `aenor_court_and_succession.md`;
  - section 14 and the Fifth Age part of section 15 become `docs/specs/05_focus_trees/major/aenor_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275);
  - section 11's requests go to the peoples' lane (`men.md`).
- **Until then the plan stays in `docs/plans/aenor_rework/`** with disposition *proposed, awaiting the lead's approval*.

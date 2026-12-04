# Coldor: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Mirolon); its lore stays proposed. Written 28 November 2026 by the lore lane, written to the brief `docs/plans/major_rework/brief.md` with Aenor's plan (`docs/plans/aenor_rework/plan.md`) as the pattern and Mirolon's (`docs/plans/mirolon_rework/plan.md`) as the second example. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No Coldor text names the stranger before `zin_einar_awake` (he is "the man from the ice", and Kvittumm's household calls him Yorn), and none names Afrit before `zin_afrit_revealed` (his party is "temple pilgrims with too many swords").

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answer 15 (the retired borrowed names are gone: Melkgard for the old Isengard, Vindael for Windwaith); answer 26 (the War of the Runaways burns on the first day); answer 189 (Pertolor grants passage); answer 243 (Coldor's crown of 3A 710 and the Winter Crown of 4A 850); answer 278 (Naepu for the old Fearno); K64 (the Relighting rite; the deep past branch), K68 (roots), K86 and K87 (the peoples of the cold), K113 (the Long Ice), K115 (the holds of the Given).

**Base material:** the realm file `docs/world/realms/cold_lands.md` (Coldor, its hearths and every neighbour), the conflict map `docs/world/conflicts.md` §5, the tree seeds `docs/plans/realm_tree_seeds/cold_lands.md` (Melkgard, Horidor, Pertolor, Naepu, Vindael, Titanos, Belor and the earned trees), the mechanic `docs/specs/04_mechanics/cold_lands.md` (sections 1 to 11: defiance, reach, lean, the winters, the pacts, the far north-west, the castle, the ports, the war, the holds and the Long Ice), the current spec `docs/specs/05_focus_trees/major/coldor.md`, the layout pass `docs/plans/focus_layout/coldor_k189.md`, the Fifth Age proposal (F01, F15, F16, F19) and the men's system `docs/specs/04_mechanics/peoples/men.md`.

**MCP baseline (read-only, taken this session):**
- `hoi4.focus_inspect` on `common/national_focus/zin_coldor.txt` (revision `82c3da8a…`): 133 focuses, 39 columns by 14 rows, layout verdict pass, score 100, no diagnostics.
- `node tools/content/checks/focus_substance.mjs --tree zin_coldor`, strict substance by route: the Winter Crown 29%, Iron and Furs 10%, the Western Ports 20%, the Kept Fire 36%, the Isengard Question 36%, the Old Peoples 56%, the Silent Castle 63%, the Winter Army 0%, the Far Ice 14%, the World Beyond the Ice 33%, the Last Bridge 31%. That is about 30% by focus count (the lead's ranking gave 50%). The tree has no claims, no cores, one war goal and no subjects; 26 focuses move only a meter.
- The weighted routes are not audited here. They go to `hoi4_ai_probability_auditor` under the scenarios in section 12.

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Coldor is the Winter Crown of the frozen interior: 15 states, about 560,000 people, of them some 60,000 Given. King Aldor of House Vording rules from the Frost-Hall at Fandanar by the bread-right, the right to open the granaries.

- **It is at war on the first day.** The Given of three holds ran to Melkgard and swore into its iron gauntlet, and a sworn runaway can never be handed back. Coldor, Horidor, Hendair and Grindok fight Melkgard and Faaennar, while Melkgard's silver buys Portogalor's raids on Grindok's beacons. Pertolor lets Coldor's side through its vale (answer 189). Historically the war ends at the thaw of 4A 1749 by terms, with the runaways kept and the crown humbled but whole.
- **The Frost-Hall is split.** Half the fire-keepers say a fed slave is still a guest of the hearth and the crown broke the first law with the holds; half say the Last Bridge is the road to the fire. Belor's keepers carried a coal out of the hall and shelter runaways.
- **The holds run on southern grain.** The Exile Compact pays a bread-price per convict, and the southern crowns claim a share of the holds' iron. When the south goes to war in 1755, the grain stops.
- **The crown courts the crownless.** Naepu's Hall of Many Lords, Pertolor's vale and two dozen clans are courted by Coldor and Melkgard with bread, gifts and marriages. The Kept Fire with Horidor is the crown's one sworn league.
- **The cold peoples answer to no crown.** The yeti range in the deep winter, the giants of Titanos toll the herd roads, trolls hold the massif, and the keel-hall orcs walk the sea-ice.
- **The far north-west hides a sleeper** that nobody knows of, and the castle of Yeldenne stands in the Vale.

### The big choices

1. **How to end the War of the Runaways:** take the terms at the thaw, or carry the war across the Fandan for the Faaennar plain.
2. **What the holds are for:** the Iron Tally, the Right of the Fire or the Hold Market, read through a living balance of power in the Frost-Hall (section 5.2).
3. **How to settle Melkgard:** the Open Hand, the Iron Hand and the March Forts, or Melkgard made to kneel.
4. **How far the Winter Crown reaches:** by the Relighting's coals (section 5.1), the Accord, protection and charters, toward One Banner of the Ice.
5. **What the Cold Lands do when the south burns:** stand apart, sell timber and ships to the West, or send the White Companies.
6. **After the war (Fifth Age):** answer the Hungry Compact (the holds broken open, held by the sword, or a new Compact), and late in the age raise the Sun Crown of Heulufaenn, or be refused by the free clans.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Cold Lands are the largest landmass; Coldor is their great power, seat Fandanar, leader of the Kept Fire with Horidor | established (vault `Aoaz and Its Regions`; working table) |
| Coldor's crown of 3A 710 and the Winter Crown of 4A 850 | established (answer 243) |
| The War of the Runaways on the first day; Pertolor's passage | established (answers 26, 189) |
| Melkgard and Vindael for the retired names | established (answer 15); Naepu (answer 278) |
| The holds of the Given, the Exile Compact, the bread-price, the iron share | established (K115 and its seven answers) |
| The Long Ice with its bridges, dams, forts and crossers | established (K113) |
| The Relighting and the Winter Hearth | K64 (rite), K68 (roots); details proposed |
| The stranger wakes in the far north-west ice; a Kvittumm household nurses him and names him Yorn (CP 02) | established (K119, K133, answers 57, 94) |
| Horos keeps the castle of Yeldenne in the Vale; he dies there (CP 09) | established |
| King Aldor of House Vording, Prince Alddok, the court (Essen Hending, Yorim Siulair, Bran of the Common Hearth, Esrak Kolaring, Stenald Vordair; Marshal Ravek Azlen, Kolek Vaesing, Brannar of the Cold Coast, Edrun of the Far Ice) | proposed (characters file) |
| The neighbours' hooks (the Hall's Own Fire, the Split Tally, the Guest Fire, Unfound, the Hall of Many Lords, the Ram's Due, the Burned Oar, the Western Dam, the Troll-Watch) | proposed (realm file) |
| The Hungry Compact, the Giving Ice, the Black Wind's Due, the Sun Crown and the Refusal Moot | proposed (realm file, Fifth Age) |
| The Frost-Hall balance, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **The first-day war is the only war on 1 Thaw 1748.** No focus starts another. The March Forts border war keeps its date gates (1 Thaw 1751; 1752 under HISTORICAL). *Melkgard Must Kneel* stays the only full war of the Fourth Age at home, never historical. Coldor's wars abroad open only with the War of the Last Crowns or the Western Crossing.
- **The secret and the hall.** The far-ice focuses stay hidden until `zin_einar_awake`; *The Empty Hall* until `zin_horos_dead`. Coldor never seeks Glo, and a conquering Coldor is marked `zin_glo_conqueror` as today.
- **The holds are never written in the words of any real camp system** (the banned-word list stands).
- **Names.** Every key and text that carried the retired names is renamed (answer 15): `isengard_*` keys become `melkgard_*`, and `the_windwaith_question` becomes `the_vindael_question`. Queen Vaestia's texts follow King Aldor's court.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **Melkgard's defiance** (`zin_cold_isengard_defiance`, to be renamed `zin_cold_melkgard_defiance`; start 70) | At 30 or less Melkgard may take the Winter Charter and swear; at 80 or more it courts the clans and may start the March Forts itself. |
| **The Accord's reach** (`zin_cold_accord_reach`) | Reach 25 opens *The Frozen Crown* and the protection offers (moved down from 40 by that focus); reach 60, *One Banner of the Ice*. |
| **Lean** (`zin_cold_lean`, each clan realm) | Accord invitations at 50, protection at 80; the Relighting's coal moves it (section 5.1). |
| **The holds** (`zin_holds_given`, `zin_holds_temper`, `zin_holds_guard`) | Iron and dockyard output; risings above temper 55 and 70; runaways that feed the Long Ice crossings and Melkgard's gauntlet; the Hungry Compact. |
| **The Frost-Hall** (new balance of power, section 5.2) | The prices of the hold decisions; the faith crisis; the two crises at the ends; which answer to the Hungry Compact is cheap. |
| **The winter** (`zin_cold_winter`) | Hard and bitter winters open the bread decisions and raise the holds' deaths; the Giving Ice in the Fifth Age. |
| **The pacts** (`zin_cold_yeti_pact`, `zin_cold_giant_pact`, 0 to 3) | Level 3 brings that people into Coldor's defensive wars. |

## 5. Coldor's own mechanics

### 5.1 The Relighting (Coldor's unique mechanic, proposed)

**Premise:** each Thaw the Frost-Hall sends coals from the fire said never to have gone out to every clan that asks. A clan that takes the crown's coal draws nearer. One that relights from its own fire shows its freedom. A realm refused the coal for a slight carries the insult for a generation (realm file, after the K64 rite).

**The Thaw.** On 1 Thaw each year the hidden event *The Relighting* gives Coldor a short window (60 days) in which the decision *Send the Crown's Coal to [clan]* is open (section 15.1). Each target answers:
- **Take the coal:** lean +8; the next Accord invitation or protection offer to it is at half cost; the clan's fire is the crown's for a year (state flag on its capital).
- **Relight from its own fire:** lean −3; the clan is marked free for the year, and Melkgard's gifts to it cost less.

The AI answer reads lean, the winter just past (a fed clan takes it), and whether Coldor holds its runaways by the Iron Tally (the guest-fire clans refuse).

**The refused coal.** Coldor may also refuse a clan the coal (*Withhold the Coal*): the clan's lean falls by 20 and it carries the insult for 20 years (its lean is capped at 40). This is a weapon against a clan that took Melkgard's gifts. Misused, it locks the crown out of the moot for a generation.

**The coal to Melkgard.** Under the Open Hand Coldor may send a coal to Melkgard itself (*Carry the Coal to Vindklev*): taken, defiance −10; refused, defiance +5 and the Black Wind's preachers gain.

**The Sun Crown's measure.** In the Fifth Age the Sun Crown counts the clans that took the coal in the last three Thaws (section 14).

**Display.** The Relighting uses the decision category with a small value table (the coals given, taken and refused this Thaw). It needs no scripted GUI.

**Engine evidence:** decisions, targeted decisions with `target_trigger`, `country_event`, timed flags, `add_opinion_modifier`, variables per country [docs].

### 5.2 The Frost-Hall (balance of power) [docs; vanilla precedent `common/bop/SWI.txt`]

The court's main question is the guest-fire (`cold_lands_guest_fire`).

- **Sides:** the Tally on the right (+1: the Last Bridge is the road to the fire; the Tally-Master and the tally-guards) and the Guest Fire on the left (−1: a fed slave is a guest of the hearth; the Eldest and the fire-keepers who lean to Belor). The centre range is **the Hearth Kept**.
- **Start:** +0.25. The Tally leads, but the hall is split.

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Guest Hall | *The Right of the Fire* and the releases at half cost; the Compact's southern crowns withhold a quarter of the bread-price; **crisis:** *The Tally-Master Resigns* (the office stands empty for a year: the guard falls, escapes rise) |
| −0.60 to −0.20 | The Fire-Keepers' Hall | Belor's coal may be taken; the holds' temper −0.5 a month |
| −0.20 to +0.20 | The Hearth Kept | every hold way at its normal cost; the Relighting's coals are taken more readily (lean +2 on each) |
| +0.20 to +0.60 | The Tally's Hall | the Iron Tally's decisions cheaper; the holds' temper +0.3 a month |
| ≥ +0.60 | The Iron Hall | the Iron Tally's decisions at half cost; the guest-fire clans refuse the coal; **crisis:** *The Keepers Walk Out* (a third of the fire-keepers go to Belor: stability −10%, Belor's lean −30, and the guest-fire becomes a faith of the risen holds) |

**Pushes:** each Tally decision +0.05, each Guest Fire decision −0.05, and focuses by 0.10 to 0.20 as tabled.

**End:** the balance runs through the Fourth Age. At the Hungry Compact its range sets the price of each answer (section 14).

### 5.3 The holds and the Long Ice (exist; the tree hooks them)

The holds' state, their monthly step, their decisions, the Sentence North, the iron share, the risings and the Long Ice crossings stay as written in the mechanic (`cold_lands.md` sections 10 and 11). The rework cuts the 26 hold focuses to 15. Each of the 15 opens a hold decision or a hold way, or turns one of the holds' neighbours (Holomar, Udrav, Belor, the Compact realms) into play.

## 6. Route families

### R1. The War of the Runaways (block W)

**Premise:** the first-day war. **Exclusive choices:** the terms at the thaw, or carry the Fandan. **Payoff:** an iron tally paid by Melkgard as tribute, or the Faaennar plain's states taken; Pertolor bound by a match; Grindok's beacon line.

### R2. The Frost-Hall (block A)

**Premise:** the crown, its three voices and its split fire. **Exclusive choices:** the ports or the steadings; whom the King hears first. **Payoff:** the balance of power; the Relighting; Hendair's iron box respected or broken; the High Crown of the North.

### R3. The Melkgard Question (block M)

**Premise:** the march that refused the crown in 4A 850. **Exclusive choices:** the Open Hand or the Iron Hand. **Payoff:** Melkgard sworn into the Accord, or the fort states taken in the March Forts, or Melkgard a subject (Coldor's March) with Faaennar's plain settled; the sky-iron contract.

### R4. The Kept Fire (block K)

**Premise:** a crown of the willing over the crownless. **Payoff:** clan realms under the Crown's Protection (subjects); Naepu's lords bought one by one; the Frozen Crown; One Banner of the Ice (identity).

### R5. The Last Bridge (block H)

**Premise:** what the holds are for. **Exclusive choices:** the Iron Tally, the Right of the Fire or the Hold Market. **Payoff:** a harder crown with more iron, or free men who settle the wild ice, or the chain trade that binds the south by debt; Udrav found; Holomar's buy-outs.

### R6. The Old Peoples (block P)

**Premise:** peoples who answer to no crown. **Payoff:** the hunting truce and Hearth and Height; giants hired to break forts; the herd-road toll set by stones; the troll's bargain; the keel-halls bought off or raided.

### R7. The Ports, the River and the Forges (blocks C, E)

**Premise:** the carrying trade and the Long Ice's western head. **Payoff:** Poloto under the crown's protection, a harbour compact with Vindael, Veheland's dam, Greefe's pilots, two MIOs, the timber for the West, and Dountumm's under-roads.

### R8. The Far Ice and the Silent Castle (block F)

**Premise:** the edge where the maps stop, and the hall in the Vale. **Payoff:** the wardens over the man from the ice; the hall respected, guided, forewarned or guarded; the Empty Hall's watch.

### R9. The World Beyond the Ice (block X)

**Premise:** the south burns and the grain stops. **Exclusive choices:** stand apart, timber and ships, or the White Companies. **Payoff:** the Winter Wall, a share of the plunder, or three White Companies in the stranger's coalition.

### R10. What the Ice Gives Back (block D, K64)

**Premise:** the owner's deep past branch. **Payoff:** kin over the neck and the sea; the Sun Crown's route opened.

### R11. The Fifth Age tree (`coldor_fifth`)

The Hungry Compact, the Giving Ice, the Northern Crowns and the Sun Crown (section 10).

## 7. Every way Coldor grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| War goal in the first-day war | Melkgard (`puppet_wargoal_focus`, the mechanic's start war) | the start war; *Carry the Fandan* adds the plain |
| Claims, then land by war | the Faaennar plain (Whitemere, Tawrahuz, Melkmargtolv), the old Forty Winters' line | *Carry the Fandan* |
| Border war that moves the line | the march-fort states on both banks of the upper Fandan | *The March Forts* (reworked: the winner takes the fort states) |
| Subject by war | Melkgard (Coldor's March), with Faaennar | *Melkgard Must Kneel*, *The Walls of Melkgard* |
| Subjects by protection | clan realms of the Accord at lean 80 | *Offer the Crown's Protection* (exists; reach 25 after *The Frozen Crown*) |
| Subject by charter | Poloto (the Fandan mouth); Veheland (the dam); Dountumm (the under-roads); Orewele (the sky-iron) | *The Harbour-Master's Charter*, *The Western Dam*, *The Under-Roads*, *The Sky-Iron Contract* |
| Union by a match | Pertolor's claim bound to Coldor; Melkgard's warlord's house | *Pertolor's Passage*, *A Marriage Across the March* |
| Annexation by consent | Hendair into the inner ring (Fifth Age, by a royal marriage) | *Hendair's Wedding* |
| Settlement | wild ice freed by the Right of the Fire's settlers; the wild ice the Giving Ice opens (Fifth Age) | *Free Men of the North*; *Settle the Wild Ice* |
| Conquest or charter of a hidden realm | Udrav (the Unchained Steadings) | *The Unchained Steadings* |
| Faction | Melkgard sworn into the Kept Fire; clan realms invited | *The Winter Charter*, *Open the Accord* |
| Identity changes | the High Crown of the North; One Banner of the Ice; the Iron Winter; the Crown of the Free Holds; the Sun Crown of Heulufaenn | sections 13 and 14 |
| Formable | the Sun Crown of Heulufaenn (Fifth Age) | *Raise the Sun Crown* |

## 8. Conflicts short of war (answer 284)

- **Raids and beacons:** Portogalor's paid raids on Grindok's beacon line (`cold_lands_keel_halls`); the keel-halls bought off or raided back.
- **The runaways:** tally-guards' bounties; runaways taken in by Melkgard's gauntlet; the forts' standoff (`cold_lands_runaways`).
- **Winter bread and gifts, coals given and refused:** the lean and the Relighting (`cold_lands_lean`).
- **The faith crisis of the guest-fire:** the Frost-Hall's balance and its crises; Belor's refugees (`cold_lands_guest_fire`).
- **The holds:** risings, buy-outs (the Split Tally), hunts for Udrav, the Compact's bread-price withheld (`cold_lands_udrav_hunt`, `cold_lands_hungry_compact`).
- **Trade fights:** the carriers' trade with Poloto and Vindael (`cold_lands_carriers`); the western dam's tolls (`cold_lands_western_dam`); the sky-iron contract (`cold_lands_sky_iron`).
- **Hendair's iron box:** intrigue, the threat of the box, a royal marriage (`cold_lands_hendair_bargain`).
- **The old peoples:** the herd-road toll and the contest of stones (`cold_lands_herd_toll`); the troll-watch (`cold_lands_troll_watch`).
- **The Black Wind's Due:** the storm-readers against the fire-keepers (`cold_lands_storm_hearth`, Fifth Age).
- **The Refusal Moot:** the free clans against the Sun Crown (`cold_lands_sun_crown`, Fifth Age).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The Cold Lands (`cold_lands.md`) | defiance, reach and lean as today; the March Forts made a war that moves the fort states; the protection threshold lowered to 25 by *The Frozen Crown*; the Relighting is added to the lean sources; the renames of answer 15 |
| The holds and the Long Ice (`cold_lands.md` §10, §11) | the tree's flags and calls as today, fewer focuses; *Call in the Bread Debt* is new; the holds' escapes still feed the crossings |
| The first-day wars (`docs/first_day_wars.md`) | *The War of the Runaways* reads the start war; *Terms at the Thaw* is the historical peace (thaw of 4A 1749); *Carry the Fandan* adds take-state war goals |
| The stranger's journey (`einar_journey.md`) | the wardens' option, provisions and the Neck Road addition as today |
| Yeldenne and Glo (`yeldenne_and_glo.md`) | the hall respected, the guides, the watch-fires and the guard as today; `zin_glo_conqueror` on *Melkgard Must Kneel* |
| The Western Crossing (`western_crossing.md`) | the timber sales and *A Share of the Plunder* as today |
| Deep past (`deep_past.md`, K64) | the branch as today, with its route flag read by the Sun Crown |
| World activity (`10_world_activity.md`) | the rivalries of §8; the Fifth Age checkpoints CP 28 (the Peace of Orsevel) and the new ones proposed in section 10 |
| Realm life | the matches with Pertolor, Melkgard's warlord's house and Hendair; Prince Alddok's succession |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_cold_conquest` | `melkgard_must_kneel` (Melkgard Must Kneel; the renamed `isengard_must_kneel`) | the Cold Lands mechanic's record of the way chosen with Melkgard (the full war for a puppet, reachable only from the Iron Hand) |
| `zin_cold_iron_hand` | `the_iron_hand` (The Iron Hand) | the Cold Lands scripted effects and the Cold Lands mechanic (the way is fixed; the March Forts may be fought) |
| `zin_cold_open_hand` | `the_open_hand` (The Open Hand) | the Cold Lands decisions (*Carry the Coal to Vindklev* and *Bread for Melkgard* need it) and the mechanic |
| `zin_cold_hall_respected` | `the_silent_castle` (The Silent Castle; merges `leave_the_hall_in_peace`) | the Yeldenne and Glo events and mechanic and the Cold Lands mechanic (the hall's friendship and non-aggression) |
| `zin_cold_guides_north` | `guides_of_the_snow` (Guides of the Snow) | the Cold Lands mechanic and the ambush at the hall (one guide term) |
| `zin_cold_watch_fires` | `watch_fires_of_the_north` (Watch-Fires of the North; merges `northern_coast_watch`) | the Cold events (*Strangers in the Snow*) and the Cold Lands mechanic |
| `zin_cold_route_apart` | `stand_apart` (The Cold Lands Stand Apart) | the Cold Lands mechanic (no Accord member is called to a war abroad) |
| `zin_cold_route_crossing` | `timber_and_ships` (Timber and Ships for the West) | the Cold Lands decisions (timber sales without cooldown) and the mechanic |
| `zin_cold_route_companies` | `the_white_companies` (The White Companies) | Horidor's regional triggers and the Cold Lands mechanic (*Sail the White Companies*) |
| `zin_lost_cause_member` | `the_white_companies` (The White Companies); the plan's reward line for that focus does not name the flag, so the build adds it with its Golden Cause strength, as the old focus did | the Golden Cause's readers (Aenor's court decisions, the Afrit decisions, the faction rules, the regional trees): the White Companies sail for the Golden Cause, so Coldor stays an honorary member on that route only; no other focus of this tree sets it |
| `zin_cold_timber_market` | `timber_for_the_west` (Timber for the West) | the Cold decisions (*Sell Timber to the West*) and the Cold Lands mechanic |
| `zin_cold_winter_stores` | `winter_stores` (Winter Stores); `law_of_the_long_winter` extends the effect to every Cold Lands realm without setting a second flag | the winter-gift decisions, the Cold scripted effects and the shared and regional Cold Lands trees (a realm with its own stores is not offered the crown's bread) |
| `zin_coldor_accord_decisions` | `envoys_to_the_steadings` (Envoys to the Steadings) | the Accord decision category and the Cold decisions (the category and its decisions open on it) |
| `zin_coldor_accord_open` | `open_the_accord` (Open the Accord) | the Cold decisions (the invitations `zin_cold_invite_to_accord` need it) |
| `zin_coldor_cheap_envoys` | `envoys_to_the_steadings` (Envoys to the Steadings; merges `steading_charters`) | the Cold decisions (invitations at the cheaper cost) and the Cold Lands mechanic and contract additions |
| `zin_holds_open` | `the_last_bridge` (The Last Bridge) | the holds' decisions of the Long Ice (the category opens on it) |
| `zin_holds_mines_open` | `the_mine_holds` (The Three Holds; merges `the_timber_holds` and `the_road_of_the_given`) | the Long Ice decisions (*Raise a Mine-Hold*) |
| `zin_holds_timber_open` | `the_mine_holds` (The Three Holds; the build sets it with the mine flag, as the focus unlocks *Raise a Timber-Hold*) | the Long Ice decisions (*Raise a Timber-Hold*) |
| `zin_holds_roads_open` | `the_mine_holds` (The Three Holds; the build sets it with the mine flag, as the focus unlocks *Raise a Road-Hold*) | the Long Ice decisions (*Raise a Road-Hold*) |
| `zin_holds_north_watch` | `tally_guard_companies` (Tally-Guard Companies; merges `a_watch_on_the_north_bank`) | the Long Ice scripted effects (the north bank's watch; *Fortify the Holds*) |
| `zin_holds_way_iron` | `the_iron_tally` (The Iron Tally) | the Long Ice decisions and scripted effects (*Make an Example*, *Sink a New Shaft*) |
| `zin_holds_way_fire` | `the_right_of_the_fire` (The Right of the Fire) | the Long Ice decisions and scripted effects (*The Right of the Fire*) |
| `zin_holds_way_market` | `the_hold_market` (The Hold Market) | the Long Ice decisions (*Penal Companies for Hire*) |
| `zin_holds_labour_trade` | `the_hold_market` (The Hold Market; merges `labour_contracts`, which it unlocks as a decision) | the Long Ice scripted effects (labour contracts) |
| `zin_holds_free_men` | `free_men_of_the_north` (Free Men of the North) | the Long Ice scripted effects (the freed settle; Holomar's charter upheld) |
| `zin_holds_dark_trade` | `the_price_of_the_dead` (The Price of the Dead), when the visitor's offer is taken | the Long Ice decisions (the dark trade's decisions open only if it is set) |
| `zin_deep_walkers_trained` | `ice_walkers` (kept in the deep past branch, D) | the deep past scripted effects (the walkers' training) |
| `zin_deep_kin_neck` | `kin_over_the_neck` (kept in D) | the deep past decisions (kin over the Neck) |
| `zin_deep_kin_sea` | `kin_over_the_sea` (kept in D) | the deep past decisions (kin over the sea) |
| `zin_deep_sun_crown_route` | `the_sun_crown` (kept in D) | the deep past decisions and the Fifth Age's *The Sun Crown of Heulufaenn* focus (the route flag its availability reads) |

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The focus sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** *The North Remembers* (or, without it, the hidden age-turn event on `zin_pp_fifth_age`) loads `coldor_fifth` in Coldor (`load_focus_tree`, `keep_completed = no`; history carried by flags). Outcome blocks are `allow_branch`-gated. Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **Shared, the settlement (1760 to 1765):** the Peace of Orsevel recognises the Winter Crown as a sovereign northern kingdom bound to mutual defence (CP 28; Coldor may refuse and stand outside); Hendair's bargain under strain (a royal marriage into the inner ring, or Hendair Free).
- **I. The Hungry Compact (1758 to 1766):** the southern crowns at war stopped the bread-price; the holds starve and rise; Holomar becomes the risings' town, Udrav must choose whether to show itself, and Belor whether to lead. Three answers:
  - **break the holds open:** the Compact ends; the Crown of the Free Holds (a government change to a realm of freedmen, the hearth's first law kept); Holomar, Udrav and Belor become allies;
  - **hold them by the sword:** the Iron Winter (a harder crown, more iron, fewer friends); war goals on any risen Free Holds, and Udrav hunted;
  - **a new Compact:** with whoever rules the rebuilt south, the grain carried north by Vindael's ships under a harbour compact, and the terms written anew (shorter, with the guest-fire's law, or as before).
  
  The historical answer is the owner's (question 1); the plan proceeds on a new Compact.
- **II. The Giving Ice (1775 to 1800):** a run of mild summers. The ice road fails, so Grindok can carry the war into the keel-halls (the North Shore). The trolls' winters shorten, and Olsuaon asks the crown back in or makes its own peace. The white dead walk farther from their field. The thaw-edges open to Goerlon's finders and give back the Sunfields' halls (Tawrhalwe's hall, K64). Wild ice opens to settlers.
- **III. The Northern Crowns (F15, 1772 to 1785):** Lerendor bids for the strait's dues and the crown of the whole North; Coldor recognises the bid, contests it beside Eilaar, or keeps out.
- **IV. Erdae's ships (F16):** Greefe's reef pilots guide them in; the crown wants the pilots and the trade.
- **V. The Black Wind's Due:** Ilsenlaon's storm-readers and Melkgard's march demand the Due; the Frost-Hall's Eldest and the High Reader swear one oath, or the Due is paid, or refused.
- **VI. The Sun Crown of Heulufaenn (1780s and 1790s):** with Tawrhalwe's site held, Horidor's blessing won (the cairn-chief's price: the road belongs to the walkers), the Kept Fire's members sworn and the coals taken. Naepu calls the Refusal Moot: a crown of all, or a crown of the willing.
- **Other endings:** under the Children of Volgan or the Ashen Throne the south's new master demands the holds' dead or the Lamp's converts. Coldor closes the Last Bridge (every Compact broken), or serves the new master (the Price of the Dead becomes the Compact).

**New checkpoints proposed (owner approves with the batch):** CP 47 *The Hungry Compact answered* (Coldor; `zin_fa_compact_answered`; C + 4 years; historical branch: a new Compact) and CP 48 *The Sun Crown raised or refused* (Coldor, Naepu; `zin_fa_sun_crown_moot`; C + 28 years; historical: refused, a crown of the willing only if Horidor blesses). Their numbers follow CP 46 and change only if the batch renumbers.

## 11. Hooks into the peoples' systems

Coldor's people is men: **Courts and Fealty** (`men.md`), the crowns core, with the Frost-Hall's balance in place of the Great Court. Its clan neighbours play the clans variant.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_add_fealty` | *The Three Voices* (+5); *The Iron Hall* crisis (−10); the Relighting's taken coals (+1 each, at most +5 a year) |
| `zin_pp_men_homage_open` | not used: the clans join by protection and the Accord, which replace homage in the Cold Lands (request below) |
| `zin_pp_men_settle_open` and the shared `zin_pp_settle_wild` | *Free Men of the North* (the freed settle wild states beside the holds); *Settle the Wild Ice* (Fifth Age) |
| `zin_pp_border_war` | not used: the March Forts keep the mechanic's own border war |
| Yeti (`yeti.md`): `zin_pp_yeti_range_state` | *Trackers in the Snow*: while the pact is at level 2, the yeti range does not spread onto Coldor's states |
| Giants (`giants.md`): `zin_pp_giants_hire_open`, `zin_pp_giants_contest_open`, `zin_pp_giants_stone_set` | *Giants on the Passes* (hire their hands against Melkgard's forts); *The Herd-Road Toll* (the contest of stones between Essenus and Titanos) |
| Trolls (`trolls.md`): `zin_pp_trolls_toll_open` | *The Troll's Bargain* (Olsuaon's watch pays or does not) |
| Orcs (`orcs.md`): `zin_pp_orcs_tribute_open` | *The Keel-Halls* (the tusk-tribute that buys Portogalor off) |
| Goblins (`goblins.md`) | none in Coldor's tree; Glimzit's tunnels are Belor's and the shelf's quarrel |

**Requests to the peoples' lane:**
- In the Cold Lands the Accord's protection is the crowns' homage: the men's *Swear Homage* should read `zin_cold_offer_protection` there and not run beside it.
- The holds' Given are a people of every southern culture; when a hold rises as the Free Holds, it should take the men's clans variant (a moot) rather than a crown.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical (`zin_rule_historical_path` = HISTORICAL):**
  - Takes, in rough order: the Winter Crown, the War of the Runaways, *Terms at the Thaw* (at the thaw of 1749), the Last Bridge with the office and the three holds, the Kept Fire's envoys, the Relighting, the Melkgard Question, the ports, the Harbour-Master's Charter, the Hearth-Council (the Tally-Master first), *Favour the Ports*, *The Iron Hand*, *The Iron Tally* (from 1751), the March Forts (1752), the old peoples' pacts to level 2, timber for the West (1753, 1754), the World Beyond the Ice, *Stand Apart* and *The Winter Wall*, and *The North Remembers*.
  - Never takes: *Carry the Fandan*, *The Open Hand*, *Melkgard Must Kneel*, *Withhold the Coal*, *Guides of the Snow*, *Stand Guard Outside the Hall*, *Provisions for the Stranger*, *Timber and Ships*, *The White Companies*, *The Right of the Fire*, *The Hold Market* or *The Price of the Dead*.
- **The first-day war:** the terms when Melkgard holds the forts or Coldor's war score is below Melkgard's; *Carry the Fandan* only under the free course with Coldor winning and Pertolor bound.
- **The Frost-Hall:** the AI keeps the balance between −0.6 and +0.6. Guest Fire decisions when temper is 60 or more; Tally decisions when the guard is below 1.
- **The holds:** the Iron Tally when Coldor's iron is short or the Compact pays well; the Right of the Fire when Light is above 29% or temper is 70 or more; the Hold Market only under the free course with gold-poor southern buyers.
- **The Relighting:** coals every Thaw to each clan with lean 20 or more; never *Withhold the Coal* except against a clan fed by Melkgard twice in a row.
- **Melkgard:** the Open Hand when defiance is below 50 and a marriage is possible; the Iron Hand otherwise; *Melkgard Must Kneel* only under the free course with the Gathering Dark at 30 or more and Coldor's army twice Melkgard's.
- **The war abroad:** *Stand Apart* under HISTORICAL; *Timber and Ships* when the western grudge is high and Coldor's ports are favoured; *The White Companies* when regard is 25 or more and the Golden Cause asks.
- **Fifth Age:** a new Compact under HISTORICAL; the Iron Winter when temper is above 80 and the guard above 1; the Free Holds when the Guest Hall rules; the Sun Crown only with Horidor's blessing.

**Named scenarios for `hoi4_ai_probability_auditor`** (`hoi4.probability_inspect` baseline; `analysis: "compare"` after the build):

| Scenario | State | Expected |
| --- | --- | --- |
| S1 historical start | 1748.3.1, HISTORICAL, at war with Melkgard | the War of the Runaways and the Winter Crown first; the terms at the thaw; no other war |
| S2 free, winning the start war | Coldor's war score high, Pertolor bound | *Carry the Fandan* |
| S3 free, the guest-fire | balance −0.5, temper 65, Light 32% | the Right of the Fire; Belor's coal |
| S4 free, iron | balance +0.5, Compact paying, iron short | the Iron Tally, the deep shafts |
| S5 the courting | Naepu lean 30, Pertolor lean 40, hard winter | coals, bread and the Hall of Many Lords decisions |
| S6 the south burns | `zin_war_of_last_crowns`, regard 30 | Stand Apart (historical) against the White Companies (free) |
| S7 Fifth Age, hungry | temper 85, guard 0.6, bread-price stopped | the historical answer; the Iron Winter only by the factors above |
| S8 Fifth Age, the Sun Crown | Tawrhalwe held, Horidor's blessing, five coals taken | the Refusal Moot |

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key; (renamed) a key renamed under answer 15.

### W. The War of the Runaways

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_war_of_the_runaways | The War of the Runaways (new) | — ; available: at war with Melkgard | 14 | Event chain *Three Holds Ran* (2 events): why the Given ran and what the gauntlet means. Unlocks *Ride Through the Vale* (an army moves through Pertolor's vale without attrition for 60 days) and *Bounties on the Runaways* (exists as *Bounties on the Ice*; open from day one). | event, unlock |
| pertolors_passage | Pertolor's Passage (new) | the_war_of_the_runaways | 35 | Event at Pertolor: the crown offers a match with Prince Alddok's cousin that binds Pertolor's claim on the Faaennar plain to Coldor (realm life match; Pertolor joins the war or lean +20), or Pertolor keeps both crowns' suit (passage only). | diplomacy |
| the_beacon_line | Grindok's Beacon Line (new) | the_war_of_the_runaways | 35 | Unlocks *Man Grindok's Beacons*: Portogalor's paid raids fail half the time and Melkgard's silver is wasted. | unlock |
| terms_at_the_thaw | Terms at the Thaw (new) | the_war_of_the_runaways; excl carry_the_fandan | 14 | Event to Melkgard: peace at the thaw. Melkgard keeps the runaways sworn and pays an iron tally for each (tribute: 300 arms a year for five years), or keeps them for nothing (defiance +10). Historical. | diplomacy |
| carry_the_fandan | Carry the Fandan (new) | the_war_of_the_runaways; excl terms_at_the_thaw | 35 | Claims and take-state war goals on Faaennar's plain states (Whitemere, Tawrahuz, Melkmargtolv), the old Forty Winters' line. If Pertolor was promised the plain, it is handed to Pertolor at the peace. Player-only. | map |

### A. The Frost-Hall

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| winter_crown | The Winter Crown | — | 35 | Opens the balance of power *The Frost-Hall* (`set_power_balance`, +0.25) and its category. | mechanic |
| queens_council | The Hearth-Council (renamed, kept key) | winter_crown | 35 | Event chain *The Three Voices* (2 events): the King hears the granary men (Essen Hending recruited; bread decisions −25%), the tally-guards (Stenald Vordair recruited; balance +0.10) or the fire-keepers (Bran of the Common Hearth recruited; balance −0.10). | identity, event |
| crown_of_850 | The Oath at the Neridor Gap | winter_crown | 35 | Event chain with Horidor: renew the Kept Fire as a league of equals (`set_faction_rule`: no member called to a war abroad without consent; Horidor's lean +15) or as the crown's league (Coldor alone calls; reach counts Horidor's states at 1.5). | diplomacy |
| the_relighting | The Relighting (new) | winter_crown | 35 | Opens the Relighting (section 5.1) and its decisions. | mechanic, unlock |
| the_guest_fires_question | A Fed Slave Is a Guest (new) | queens_council | 70 | Event chain (3 events) in the Frost-Hall: the Eldest against the Tally-Master. Each answer moves the balance by 0.20 and either lets Belor's keepers bring the Guest Fire's coal to Coldor's holds (temper −10; the guest-fire clans' lean +10) or forbids it (Belor's lean −20). | event, mechanic |
| the_iron_box | The Hall's Own Fire (new) | crown_of_850 | 35 | Event chain with Hendair (2 events): respect the iron box (Hendair's autonomy is fixed, and it answers every call) or demand the coal (Hendair may leave its subjecthood without a war; if it stays, its iron passes to the crown by resource rights). | map, diplomacy |
| favour_the_ports | Favour the Ports | queens_council; excl favour_the_steadings | 70 | The court's course: unlocks *Offer Poloto the Crown's Protection* and halves the cost of *The Harbour-Master's Charter*. Side: trade. | unlock, identity |
| favour_the_steadings | Favour the Steadings | queens_council; excl favour_the_ports | 70 | The court's course: unlocks *Call the Steadings* (levies by lean from Accord members) and gives every interior clan lean +10. | unlock, identity |
| law_of_the_long_winter | The Law of the Long Winter | favour_the_ports \| favour_the_steadings | 70 | The bread-right as law: *Open the Granaries to [neighbour]* reaches every Cold Lands realm, Melkgard included (feeding Melkgard: defiance −8); `zin_cold_winter_stores`. | unlock, mechanic |
| high_crown_of_the_north | The High Crown of the North | law_of_the_long_winter, the_relighting; available: reach ≥ 25 | 70 | Identity: Aldor takes the title High King of the North (leader title and the crown's flag variant); opens the deep past branch. | identity |

### M. The Melkgard Question

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| melkgard_question | The Melkgard Question (renamed) | — | 35 | Event *The Forty Winters*: the forts counted on both banks; opens the March's decisions (*Man the March Forts*). | event, unlock |
| border_forts_of_coldor | The March Forts Manned | melkgard_question | 35 | Recruits Stenald Vordair as commander of the forts (or promotes him) and unlocks *Raise the Winter Host* (two snow-runner divisions, at most twice). | identity, unlock |
| marriage_across_the_march | A Marriage Across the March | melkgard_question | 35 | Realm life match with Warlord Haldok Isenmar's house: defiance −15; a claim of blood if his line fails. | diplomacy |
| the_iron_hand | The Iron Hand | border_forts_of_coldor; excl the_open_hand | 35 | Route: the March Forts may be fought; Melkgard's Winter Charter comes only at the sword's point. Balance +0.10. | identity |
| the_open_hand | The Open Hand | marriage_across_the_march; excl the_iron_hand | 35 | Route: unlocks *Carry the Coal to Vindklev* and *Bread for Melkgard*. Balance −0.10. | unlock |
| the_march_forts | The March Forts | the_iron_hand | 35 | The border war, reworked: `change_state_after_war = yes` for the march-fort states only, so the winner holds the Forty Winters' line. | map |
| charter_for_melkgard | The Winter Charter (renamed) | the_open_hand \| the_march_forts | 35 | Melkgard is offered the Charter (`zin_cold.30`): swear into the Kept Fire at defiance 30 or less, keeping its sworn runaways under the gauntlet's law, which the Charter writes in. | diplomacy |
| melkgard_must_kneel | Melkgard Must Kneel (renamed) | the_march_forts | 70 | `puppet_wargoal_focus` on Melkgard (the mechanic's gates); `zin_glo_conqueror`. Player-only. | map |
| walls_of_melkgard | The Walls of Melkgard (renamed) | melkgard_must_kneel; available: Melkgard a subject | 35 | Melkgard takes the cosmetic tag *Coldor's March*; Faaennar becomes Coldor's subject or, if its captain refuses, the Free Plain is released. | map, identity |
| the_sky_iron | The Sky-Iron Contract (new) | melkgard_question | 35 | Event at Orewele: the warren's sky-iron sold to Coldor under the crown's protection (Orewele a subject; Melkgard's iron short: defiance +5) or sold to Melkgard. | map, diplomacy |

### K. The Kept Fire

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| northern_accord | The Kept Fire | — | 35 | Opens the Accord category (exists). | unlock |
| kinship_with_horidor | Kinship with Horidor | northern_accord | 35 | Horidor's guide-poles: the Neck Road's supply and speed while Horidor keeps the cairns; Horidor takes southern refugees without unrest (the Walkers' Welcome) and passes Gunwyn's goodwill to Coldor. | diplomacy |
| envoys_to_the_steadings | Envoys to the Steadings | northern_accord | 35 | Unlocks the Accord decisions (exists); merges steading_charters (cheap envoys). | unlock |
| open_the_accord | Open the Accord | envoys_to_the_steadings, kinship_with_horidor | 35 | Unlocks the invitations (`zin_cold_invite_to_accord`). | unlock, diplomacy |
| the_naepu_question | The Hall of Many Lords (renamed from the_fearno_question) | open_the_accord | 35 | Unlocks *Buy a Lord of the Hall* (seven lords; at four bought, Naepu's AI takes the Accord's invitation; at seven, Naepu's steadings split and two take the crown's protection). | unlock, map |
| the_coast_towns | The Coast Towns | open_the_accord | 35 | Holdon and the coast towns of the Long Ice: invitations at half cost; the oath-clans' lean +15 (`zin_long_ice_lean_oath_clans`). | diplomacy |
| the_frozen_crown | The Frozen Crown | the_naepu_question \| the_coast_towns; available: reach ≥ 25 | 70 | *Offer the Crown's Protection* opens at reach 25 instead of 40: clan realms become subjects. | map, unlock |
| one_banner_of_the_ice | One Banner of the Ice | the_frozen_crown; available: reach ≥ 60 | 70 | Identity: cosmetic tag *One Banner of the Ice*; the Kept Fire faction renamed after it (`set_faction_name`), with Coldor its lasting leader. | identity, diplomacy |

### H. The Last Bridge

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_last_bridge | The Last Bridge | — | 35 | Opens the holds' category (`zin_holds_open`). | unlock |
| the_tally_masters_office | The Tally-Master's Office | the_last_bridge | 35 | Recruits the Tally-Master (an advisor; name for the characters lane, open question 5 of today's spec). | identity |
| the_mine_holds | The Three Holds (merges the_timber_holds, the_road_of_the_given) | the_tally_masters_office | 70 | Unlocks *Raise a Mine-Hold*, *Raise a Timber-Hold* and *Raise a Road-Hold*. | unlock |
| compact_with_the_south | Compact with the South | the_last_bridge | 35 | `zin_holds_offer_compacts`: every southern crown of men is offered the Exile Compact (bread-price, resource rights to a hold's iron). | diplomacy |
| tally_guard_companies | Tally-Guard Companies (merges count_the_given, a_watch_on_the_north_bank) | the_tally_masters_office | 35 | Unlocks *Raise Tally-Guard Companies* and *Fortify the Holds*. | unlock |
| the_holds_at_court | What Are the Holds For? | the_mine_holds, compact_with_the_south | 35 | Event chain (2 events) at court; opens the three ways below. | event |
| the_iron_tally | The Iron Tally | the_holds_at_court; excl the_right_of_the_fire, the_hold_market | 70 | The way set: `zin_holds_way_iron`; unlocks *Make an Example* and *Sink a New Shaft*; the bread-price asked of the south +25%. Balance +0.20. | identity, unlock |
| chains_for_the_white_host | Chains for the White Host | the_iron_tally | 35 | Unlocks *Penal Levies* (divisions of Given under tally-guards; temper +5 each). | unlock |
| the_right_of_the_fire | The Right of the Fire | the_holds_at_court; excl the_iron_tally, the_hold_market | 70 | The way set: `zin_holds_way_fire`; unlocks *The Right of the Fire* decision. Balance −0.20. | identity, unlock |
| free_men_of_the_north | Free Men of the North | the_right_of_the_fire | 70 | The freed settle: *Charter a Settlement* on wild states beside the holds (`zin_pp_men_settle_open`); Holomar's charter is upheld (Holomar takes the crown's protection if it wishes); the slavery ends while the exile stays (K115). | map, identity |
| the_hold_market | The Hold Market | the_holds_at_court; excl the_iron_tally, the_right_of_the_fire | 70 | The way set: `zin_holds_way_market`; unlocks *Labour Contracts* and *Penal Companies for Hire*. | identity, unlock |
| masters_of_the_chain_trade | The Bread Debt (merges the_bread_price_doubled) | the_hold_market \| the_iron_tally | 35 | Unlocks *Call in the Bread Debt*: a Compact realm that owes the bread-price must grant military access, send arms or lose its hold rights. | unlock, diplomacy |
| the_price_of_the_dead | The Price of the Dead | the_holds_at_court; available as today | 35 | Event chain *The Red Visitor* (2 events): the dark trade opened (`zin_holds_dark_trade`) or the visitor sent away. If opened, Poloto's Burned Oar closes the Fandan mouth to Coldor's ships, and every harbour's goodwill is lost. | event, diplomacy |
| the_unchained_steadings | The Unchained Steadings (new) | tally_guard_companies | 35 | Unlocks the mission *Find the Unchained Steadings* (a tally-guard hunt, a traitor's price, or a lost herder). Found: a crisis event in which Coldor burns them (war goal on Udrav) or treats with them (Udrav a tributary that keeps its law; runaways stop going to Melkgard). | map, unlock |
| the_split_tally | The Split Tally (new) | compact_with_the_south | 35 | Event chain with Holomar: allow the buy-outs (Holomar buys terms; temper −; labour −; Holomar's lean +20) or forbid them (the charter disputed; Holomar's lean −30, and it may shelter runaways). | diplomacy |

### P. The Old Peoples

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_old_peoples | The Old Peoples | — | 35 | Opens *Renew an Old Pact* (exists) and the envoys below. | unlock |
| the_hunting_grounds | The Hunting Grounds | the_old_peoples | 35 | Envoys to the yeti (`zin_cold.51`): the Hunting Truce (non-aggression; pact level 1) or refused. | diplomacy |
| the_frost_kings_hall | The Frost-King's Hall | the_old_peoples | 35 | Envoys to Titanos (`zin_cold.52`): the Giants' Toll (non-aggression; level 1) or refused. | diplomacy |
| trackers_in_the_snow | Trackers in the Snow | the_hunting_grounds | 35 | Pact level 2: yeti trackers; the yeti range does not spread onto Coldor's states while it stands. | mechanic, diplomacy |
| giants_on_the_passes | Giants on the Passes | the_frost_kings_hall | 35 | Pact level 2: unlocks *Hire the Giants' Hands* (`zin_pp_giants_hire_open`): giants break forts in the March Forts or in a siege. | unlock |
| hearth_and_height | Hearth and Height | trackers_in_the_snow \| giants_on_the_passes | 70 | Pact level 3 (`zin_cold.50`): that people joins Coldor's defensive wars against outsiders. | diplomacy |
| the_herd_road_toll | The Herd-Road Toll (new) | the_frost_kings_hall | 35 | Coldor stands witness at the contest of stones between Essenus and Titanos (`zin_pp_giants_contest_open`): the toll set for a generation (`zin_pp_giants_stone_set`); Essenus's, Kvittumm's and Gaadon's lean +15. | diplomacy |
| the_trolls_bargain | The Troll's Bargain (new) | the_old_peoples | 35 | Event chain with Olsuaon: pay the troll-watch (Coldor's armies pass the massif; Olsuaon's lean +20) or let the torches go out (a troll feud on Coldor's north coast in hard winters). | diplomacy |
| the_keel_halls | The Keel-Halls (new) | the_old_peoples \| the_beacon_line | 35 | Buy Portogalor off Melkgard's silver with the tusk-tribute (`zin_pp_orcs_tribute_open`; the paid raids end), or unlock *Raid the Keel-Halls* in bitter winters (`zin_pp_raid_state`). | diplomacy, unlock |

### C. The Western Ports and the Long Ice

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_western_ports | The Western Ports | — | 35 | Event chain *The Carriers' Trade* (2 events: Poloto, Vindael); opens the harbour decisions. | event, unlock |
| harbour_masters_charter | The Harbour-Master's Charter | the_western_ports | 35 | Recruits Yorim Siulair; event at Poloto: the Fandan mouth under the crown's protection (Poloto a subject that keeps the Burned Oar's law) or a toll compact. | map, identity |
| the_vindael_question | The Vindael Question (renamed) | the_western_ports | 35 | `zin_cold.71` at Vindael: the Harbour Compact or refusal. | diplomacy |
| timber_for_the_west | Timber for the West | harbour_masters_charter \| the_vindael_question | 35 | Unlocks *Sell Timber to the West* (exists). | unlock |
| the_western_dam | The Western Dam (new) | the_western_ports | 35 | Event at Veheland: pay the river dues (the dam stays neutral, and Coldor's western crossing is never closed against it) or take the dam under protection (Veheland a subject; the south bank's realms' opinion −15). | map, diplomacy |
| greefes_pilots | Greefe's Pilots (new) | the_vindael_question | 35 | Event at Greefe: the reef pilots serve the crown's fleets, and Coldor mediates the Pandar seal-grounds treaty with Vindael (the quarrel ends for a generation). | diplomacy |
| northern_squadrons | The Shipwrights of Alorio (merges shipwrights_of_the_cold_coast, long_sea_road, coastal_watch, masters_of_the_cold_seas) | timber_for_the_west | 35 | Unlocks the MIO *The Shipwrights of Alorio* (cogs and galleys); recruits Brannar of the Cold Coast as admiral. | unlock, identity |

### E. Iron and Furs

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| iron_and_furs | Iron and Furs | — | 35 | Unlocks the MIO *The Forges of Fandanar* (arms and winter gear). | unlock |
| winter_stores | Winter Stores | iron_and_furs | 35 | `zin_cold_winter_stores`: the winter modifier and the feeding costs halved. | mechanic |
| the_under_roads | The Under-Roads (new) | iron_and_furs | 35 | Event at Dountumm: a charter of the under-roads (Dountumm under the crown's protection; Coldor's armies cross a Hendair Hills state without its fort or terrain), or the road bought once for the war. | map, unlock |
| sledge_roads | Sledge Roads | winter_stores | 35 | Unlocks *Lay a Sledge Road* (a state: infrastructure +1 and winter attrition −50% there). | unlock |

### F. The Far Ice and the Silent Castle

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| beyond_the_last_steading | Beyond the Last Steading | — | 35 | `zin_cold_far_ice_charted`; recruits Edrun of the Far Ice; lean +5 for every far north-west realm. | mechanic, identity |
| wardens_of_the_far_ice | Wardens of the Far Ice (merges the_white_road, the_hunters_trade) | beyond_the_last_steading | 35 | The journey's wardens' option for Coldor (*Send the wardens to watch over him*). | event, mechanic |
| word_from_the_far_ice | Word from the Far Ice | wardens_of_the_far_ice; hidden until `zin_einar_awake` | 35 | Event chain with Kvittumm's household (2 events): what the herders say of the man from the ice. | event |
| provisions_for_the_stranger | Provisions for the Stranger | word_from_the_far_ice | 35 | `zin_cold_reward_ice_host`: regard +10, the host's lean +10. | diplomacy |
| the_houseless_king | The King Without a House | word_from_the_far_ice | 35 | Renown +; the tale taken to the Frost Moot: every clan with lean 30 or more gives regard to the stranger. | event, diplomacy |
| the_silent_castle | The Silent Castle (merges leave_the_hall_in_peace) | — | 35 | `zin_cold_hall_respected`: non-aggression with Yeldenne and the hall's friendship. | diplomacy |
| guides_of_the_snow | Guides of the Snow | the_silent_castle | 35 | `zin_cold_guides_north` (one guide term in the ambush). Historical AI never. | mechanic |
| watch_fires_of_the_north | Watch-Fires of the North (merges northern_coast_watch) | the_silent_castle | 35 | `zin_cold_watch_fires`: *Strangers in the Snow*, with the choice to warn the castle. | event |
| guard_outside_the_hall | Stand Guard Outside the Hall | guides_of_the_snow \| watch_fires_of_the_north | 35 | `zin_cold.61`: Coldor guarantees Yeldenne; wards +5. | diplomacy |
| the_empty_hall | The Empty Hall (merges a_watch_on_mpe) | guides_of_the_snow \| watch_fires_of_the_north; hidden until `zin_horos_dead` | 35 | A guarantee of the Warden of Mp'E and a seat at the pass for Coldor's petitioners (the Empty Hall arc of the Fifth Age opens with Coldor on the wardens' side). | diplomacy |

### X. The World Beyond the Ice

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_world_beyond_the_ice | The World Beyond the Ice | — ; available: `zin_war_of_last_crowns` or `zin_western_crossing` | 14 | Event *The Grain Stops*: the Compact's bread-price falls as the south fights (temper +10; the Hungry Compact's clock starts). Opens the three ways. | event, mechanic |
| stand_apart | The Cold Lands Stand Apart | the_world_beyond_the_ice; excl timber_and_ships, the_white_companies | 14 | `zin_cold_route_apart`: no Accord member can be called to a war abroad; refugees come over the Neck Road to Horidor. | diplomacy |
| the_winter_wall | The Winter Wall (merges close_the_ports_to_war, the_cold_endures) | stand_apart | 35 | The Long Ice's crossings closed to every southern army: military access of all southern realms revoked; the bridge guard paid by the Accord. | diplomacy, map |
| timber_and_ships | Timber and Ships for the West | the_world_beyond_the_ice; excl stand_apart, the_white_companies | 14 | `zin_cold_route_crossing`; timber sales without cooldown for a year. | diplomacy, unlock |
| a_share_of_the_plunder | A Share of the Plunder (merges the_western_contracts) | timber_and_ships; available: `zin_western_crossing` | 35 | `zin_cold_joins_crossing`: Coldor joins the Western Crossing and its war. | diplomacy |
| the_white_companies | The White Companies | the_world_beyond_the_ice; excl stand_apart, timber_and_ships | 14 | `zin_cold_route_companies`: unlocks *Sail the White Companies*; Kolek Vaesing commands. | unlock, identity |
| answer_the_heirs_call | Answer the Heir's Call (merges the_white_companies_hold) | the_white_companies; available: `zin_einar_returned` | 35 | `zin_einar_join_coalition` for Coldor. | diplomacy |
| the_north_remembers | The North Remembers | the_winter_wall \| a_share_of_the_plunder \| answer_the_heirs_call; available: the war ended or the coronation | 35 | Coldor takes its place in the Peace of Orsevel (CP 28 hook); the Fifth Age tree loads at the age turn. | identity, diplomacy |

### D. What the Ice Gives Back (K64, kept)

The five focuses stay as adopted (`songs_of_the_long_dark`, `ice_walkers`, `kin_over_the_neck`, `kin_over_the_sea`, `the_sun_crown`), under `high_crown_of_the_north`. Each already calls the deep past module (decisions, relics, opinion with Gunwyn and Adel, and the Sun Crown's route flag), so each counts as an unlock or diplomacy. Only the side bonuses (stability, army experience, political power) move to the side.

**Total:** 5 (W) + 10 (A) + 10 (M) + 8 (K) + 15 (H) + 9 (P) + 7 (C) + 4 (E) + 10 (F) + 8 (X) + 5 (D) = **91** focuses against 133.

**Why this size:** the cuts are the Winter Army (nine focuses of experience and spirits), most of Iron and Furs (buildings), the duplicated hold steps, and the meter-only steps of the Accord. What is left is one deed per focus. The tree also gains what it lacked: the first-day war, the Frost-Hall, the Relighting, and eleven named neighbours brought into play (Pertolor, Hendair, Orewele, Naepu, Holomar, Udrav, Olsuaon, Essenus, Portogalor, Veheland, Dountumm).

## 14. The Fifth Age tree (`coldor_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl, branch | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_peace_of_orsevel | The Peace of Orsevel | — (shared) | 35 | Event: sign (a sovereign northern kingdom bound to mutual defence; `zin_fa_peace_of_orsevel` counts Coldor) or stand outside (the Winter Crown answers to nobody; the West's grudge −10). | diplomacy |
| hendairs_wedding | Hendair's Wedding | the_peace_of_orsevel | 70 | A royal marriage with the Hendairing: Hendair annexed by consent into the inner ring (its fire kept), or Hendair Free (released; its iron sold to the south). | map |
| the_hungry_compact | The Hungry Compact | — (branch I; available: the grain stopped) | 35 | Event chain (3 events): the holds starve and stir; Holomar, Udrav and Belor answer. Opens the three answers; the balance's range sets their prices. | event |
| break_the_holds_open | Break the Holds Open | the_hungry_compact; excl hold_by_the_sword, a_new_compact | 70 | The Compact ends; every Given freed and every hold turned into a free steading (settlement); Holomar, Udrav and Belor become allies. | map, diplomacy |
| the_crown_of_the_free_holds | The Crown of the Free Holds | break_the_holds_open | 70 | Government change: a crown of freedmen (cosmetic tag; the Frost-Hall's first law; the guest-fire becomes the crown's faith); the Tally-Master's office ends. | identity |
| hold_by_the_sword | Hold Them by the Sword | the_hungry_compact; excl break_the_holds_open, a_new_compact | 70 | War goals on every risen Free Holds realm and on Udrav if found; temper's floor +10. | map |
| the_iron_winter | The Iron Winter | hold_by_the_sword | 70 | Identity: cosmetic tag *The Iron Winter*; iron output +, the guest-fire clans' lean −30, and Belor closes its spring to the crown. | identity |
| a_new_compact | A New Compact | the_hungry_compact; excl break_the_holds_open, hold_by_the_sword | 70 | Event to every southern crown of men: the Compact written anew with whoever rules the south (terms as before, or shorter with the guest-fire's law). The holds' temper is reset to 40. | diplomacy |
| the_grain_ships | The Grain Ships | a_new_compact | 35 | A harbour compact with Vindael to carry the south's grain north (Vindael's lean +20; the bread-price paid on time). | diplomacy |
| the_giving_ice | The Giving Ice | the_peace_of_orsevel; available: date > 1775.1.1 | 35 | Event chain (2 events): the mild summers; opens the three focuses below. | event |
| settle_the_wild_ice | Settle the Wild Ice | the_giving_ice | 70 | *Charter a Settlement* on wild ice the thaw opens (`zin_pp_settle_wild`). | map, unlock |
| the_north_shore | The North Shore | the_giving_ice; available: the ice road failed | 70 | Grindok carries the war into the keel-halls: a war goal on Portogalor's coast for Grindok (Coldor joins); on victory Grindok forms *The North Shore*. | map |
| the_thaw_finds | The Thaw Finds | the_giving_ice | 35 | Goerlon's finds bought or reburied by agreement with the giants; Tawrhalwe's hall uncovered (the deep past module's site flag). | event, diplomacy |
| the_empty_hall_sealed | The Empty Hall Sealed | the_peace_of_orsevel; available: `zin_horos_dead` | 35 | The wardens' choice at the pass: Coldor stands with the wardens (the hall sealed, and Coldor's petitioners are turned away for good) or petitions (Coldor's opinion with Mp'E −30). | diplomacy |
| the_black_winds_due | The Black Wind's Due | the_peace_of_orsevel | 70 | Event chain with Ilsenlaon and Melkgard: the Frost-Hall's Eldest and the High Reader swear one oath (Melkgard's defiance −20), or the Due is paid, or refused (a faith crisis on the march). | event, diplomacy |
| the_northern_crowns | The Northern Crowns | the_peace_of_orsevel; available: Lerendor's bid begun | 35 | F15: recognise Lerendor's crown of the North (non-aggression and the strait's dues paid), contest it beside Eilaar (a defensive pact), or keep out. | diplomacy |
| erdaes_ships | Erdae's Ships | — ; available: Greefe's pilots in the crown's service and Erdae's ships arrived | 35 | F16: Greefe's pilots guide them in under the crown's licence (trade, and a harbour for Erdae at Alorio) or the coast closed. | diplomacy |
| the_sun_crown_of_heulufaenn | The Sun Crown of Heulufaenn | the_thaw_finds; available: Tawrhalwe's site held, Horidor's blessing, five coals taken in the last three Thaws, `zin_deep_sun_crown_route` | 105 | Unlocks the formable decision *Raise the Sun Crown*. | identity, unlock |
| the_refusal_moot | The Refusal Moot | the_sun_crown_of_heulufaenn | 70 | Crisis with Naepu and the Bound Spears (3 events): a crown of all (Naepu and its league take the crown's protection), a crown of the willing (the Sun Crown stands without them), or refused for good (the formable closes). | map, identity |
| close_the_last_bridge | Close the Last Bridge | — (conditional: the Children of Volgan or the Ashen Throne) | 35 | Every Compact broken; the bridges held against the south's new master (a defensive war likely). | diplomacy, map |
| the_dark_compact | The Dark Compact | — (conditional, as above); excl close_the_last_bridge | 35 | The new master's Compact: the Price of the Dead becomes the bread-price (Shadow drift; every harbour's goodwill lost). | identity, diplomacy |

21 focuses. Each carries one beat of the age; no outcome block holds more than its story needs.

## 15. Decisions and missions (built with the tree)

Costs are custom costs with one affordability test. No action has more than four spendable cost types. Existing decisions keep their ids and costs unless stated.

### 15.1 The Relighting (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_coldor_send_coal` Send the Crown's Coal to [clan] | the_relighting | the Thaw window; target: a Cold Lands realm with `zin_cold_lean`, not at war with Coldor | 15 PP | section 5.1: taken (lean +8, half-price invitation or protection) or relit from its own fire (lean −3) | once per target per Thaw | lean ≥ 20 |
| `zin_coldor_withhold_coal` Withhold the Coal | the_relighting | the Thaw window; target as above | none | lean −20; the insult for 20 years (lean capped at 40) | once per target per Thaw | only against a clan fed by Melkgard twice running |
| `zin_coldor_coal_to_vindklev` Carry the Coal to Vindklev | the_open_hand | the Thaw window | 25 PP | taken: defiance −10; refused: defiance +5 | yearly | Open Hand AI |

### 15.2 The Frost-Hall (new, with the balance of power)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_coldor_hear_tally` Hear the Tally-Master | winter_crown | — | 25 PP | Given +2 (thousand, from the Sentence North's queue), the guard +0.1; balance +0.05 | 90 d | when the guard < 1 |
| `zin_coldor_hear_eldest` Hear the Eldest | winter_crown | — | 25 PP | temper −3; Light popularity +1%; balance −0.05 | 90 d | when temper ≥ 60 |
| `zin_coldor_guest_coal` Let the Guest Fire into the Holds | the_guest_fires_question (allowed) | the Fire-Keepers' Hall or the Guest Hall | 50 PP | temper −10; labour −10% for a year; the guest-fire clans' lean +10; balance −0.10 | 365 d | Guest AI |

### 15.3 The War of the Runaways and the March (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_coldor_ride_vale` Ride Through the Vale | the_war_of_the_runaways | at war with Melkgard; Pertolor's passage stands | 25 PP | 60 days: Coldor's armies in Pertolor's states take no attrition and move faster | 120 d | at war |
| `zin_coldor_man_beacons` Man Grindok's Beacons | the_beacon_line | Grindok a subject | 1,000 manpower | while manned: Portogalor's paid raids fail half the time; a dark beacon is relit | — | always |
| `zin_coldor_man_march_forts` Man the March Forts | melkgard_question | — | 1 division in a march-fort state | defiance +0 but Melkgard's border-war start needs defiance 90 instead of 80 while manned; dig-in in the forts +5 | — | always |
| `zin_coldor_winter_host` Raise the Winter Host | border_forts_of_coldor | at most twice | 3,000 manpower, 300 arms | two snow-runner divisions | 180 d | at war or when Melkgard's defiance ≥ 80 |
| `zin_coldor_call_steadings` Call the Steadings | favour_the_steadings | at war | 50 PP | every Accord member with lean 60 or more sends a division (expeditionary) for 180 days | 365 d | at war |

### 15.4 The Kept Fire and the ports (new additions to the Accord category)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_coldor_buy_lord` Buy a Lord of the Hall | the_naepu_question | Naepu exists; fewer than seven lords bought | 35 PP, 200 arms | one of Naepu's seven lords bought; at four, Naepu's AI takes the invitation; at seven, the steadings split | 180 d | when Naepu's lean ≥ 20 |
| `zin_coldor_protect_poloto` Offer Poloto the Crown's Protection | favour_the_ports | Poloto free | 75 PP | event: Poloto a subject keeping the Burned Oar's law, or refused (the exile ships still land) | 365 d | ports AI |
| `zin_coldor_greefe_pilots` Hire Greefe's Pilots | greefes_pilots | — | 25 navy XP | the crown's fleets enter the west coast's reefs; Erdae's ships later guided under licence | — | always |

### 15.5 The holds (additions to `zin_holds`)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_holds_find_steadings` Find the Unchained Steadings (mission) | the_unchained_steadings | Udrav unfound | 50 PP, 1 tally-guard company | 365 days; success (by the guard and a traitor's price) makes Udrav found and fires the crisis; failure: temper +5 | 730 d | Iron Tally AI |
| `zin_holds_bread_debt` Call in the Bread Debt | masters_of_the_chain_trade | target: a Compact realm in arrears | 25 PP | the target grants military access, sends 500 arms, or loses its hold's resource rights | 365 d per target | when the Compact pays late |
| `zin_holds_penal_levies` Penal Levies | chains_for_the_white_host | Iron Tally | 5,000 Given | a division of Given under tally-guards; temper +5 | 180 d | at war |

### 15.6 The old peoples (new)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_coldor_hire_giants` Hire the Giants' Hands | giants_on_the_passes | giant pact ≥ 2; at war or in the March Forts | 100 PP | the giants' hands for 90 days: fort levels in one enemy state count half | 365 d | in the March Forts |
| `zin_coldor_pay_troll_watch` Pay the Troll-Watch | the_trolls_bargain | — | 15 PP a quarter | Coldor's armies pass the massif; no troll feud | quarterly | always |
| `zin_coldor_tusk_tribute` Pay the Tusk-Tribute | the_keel_halls | Portogalor raids Grindok | 50 PP, 300 arms | Portogalor's paid raids end for the winter; Melkgard's silver wasted | each winter | when Grindok raided twice |
| `zin_coldor_raid_keel_halls` Raid the Keel-Halls | the_keel_halls | a bitter winter | 1 division, 25 army XP | `zin_pp_raid_state` on a Portogalor state | 180 d | free course |

### 15.7 Missions

| Mission | Unlocked by | Duration | Success | Failure |
| --- | --- | --- | --- | --- |
| Find the Unchained Steadings | the_unchained_steadings | 365 d | Udrav found | temper +5 |
| Hold the Fort Line | the_march_forts | 365 d after the border war | the fort states held: defiance −10 | Melkgard may retake them by a second border war |
| The Bread-Price on Time | compact_with_the_south | yearly, from 1755 | every Compact realm paid: temper −5 | temper +5; the Hungry Compact's clock advances |

### 15.8 The Fifth Age categories (proposed)

- **The Hungry Compact:** *Buy Out a Hold* (Holomar's Split Tally in the crown's hands), *Hunt the Risen*, *Treat with the Risen*, *Write the New Compact* (one event per southern crown).
- **The Giving Ice:** *Charter a Settlement on the Wild Ice*, *Rebuild a Sunfields Hall* (the deep past's relics).
- **The Sun Crown:** *Raise the Sun Crown* (formable; Tawrhalwe's site, Horidor's blessing, the coals and the Kept Fire's members sworn; 150 PP; the cosmetic tag, flag and title *The Sun Crown of Heulufaenn*; members who swore become its chartered realms), *Seek Horidor's Blessing* (an event chain: the cairn-chief's price).

## 16. Counts per route

All counts are maximums. "n" means one per target through a decision.

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions, missions and MIOs unlocked |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the War of the Runaways (W) | 5 | 100% | 3 (the plain) | 0 | 3 take-state goals | 0 (Pertolor bound by a match) | 0 | 3 |
| R2 the Frost-Hall (A) | 10 | 100% | 0 | 0 | 0 | 0 (Hendair kept or freed) | 3 (the court's course; the High Crown; the voices) | 7 + the balance |
| R3 the Melkgard Question (M) | 10 | 100% | the fort states | 0 | 1 border war + 1 war goal | 2 (Melkgard, Orewele) + Faaennar | 2 (Coldor's March; the routes) | 3 |
| R4 the Kept Fire (K) | 8 | 100% | 0 | 0 | 0 | n (protection) + 2 Naepu steadings | 1 (One Banner of the Ice) | 3 + the existing Accord set |
| R5 the Last Bridge (H) | 15 | 100% | 0 | 0 | 1 (Udrav, by the crisis) | 1 (Udrav, if treated) + Holomar | 3 (the three ways) | 12 (2 missions) |
| R6 the Old Peoples (P) | 9 | 100% | 0 | 0 | 0 (a raid) | 0 | 0 | 5 |
| R7 the Ports, River and Forges (C, E) | 11 | 100% | 0 | 0 | 0 | 3 (Poloto, Veheland, Dountumm) | 1 (Siulair, Brannar) | 6 (2 MIOs) |
| R8 the Far Ice and the Castle (F) | 10 | 100% | 0 | 0 | 0 | 0 | 1 (Branak) | 0 (journey hooks) |
| R9 the World Beyond the Ice (X) | 8 | 100% | 0 | 0 | 0 (joins wars abroad) | 0 | 1 | 2 |
| R10 deep past (D) | 5 | 100% | 0 | 0 | 0 | 0 | 0 | the module's decisions |
| Fifth Age shared and II to VI | 12 | 100% | 1 (Portogalor's coast, for Grindok) | settled states | 1 | n (the Refusal Moot) | 2 (the North Shore for Grindok; the Sun Crown formable) | 4 |
| Fifth Age I (the Hungry Compact) | 7 | 100% | 0 | 0 | n (the risen holds) | allies | 2 (the Free Holds crown; the Iron Winter) | 4 |
| Fifth Age other endings | 2 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |

**How the meters drive play:** defiance decides whether Melkgard swears or fights; reach and lean decide which clans become subjects; the holds' temper decides the risings and the Hungry Compact; the Frost-Hall decides prices, the crises and the Fifth Age's answer; the coals of the Relighting decide the Sun Crown.

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows | Notes |
| --- | --- | --- | --- |
| A The Frost-Hall | 0 to 6 | 0 to 5 | root at 3; the voices and the Relighting on row 1; ports and steadings side by side on row 3 |
| D What the Ice Gives Back | 0 to 4 | 7 to 10 | under the High Crown, as adopted |
| W The War of the Runaways | 8 to 12 | 0 to 2 | root at 10; the exclusive pair at 8 and 12 on row 2 |
| C The Western Ports | 8 to 13 | 4 to 7 | under the war block, which ends early |
| M The Melkgard Question | 14 to 20 | 0 to 5 | root at 17; the hands side by side on row 2 |
| E Iron and Furs | 14 to 17 | 7 to 9 | under the March |
| K The Kept Fire | 22 to 27 | 0 to 5 | root at 24 |
| P The Old Peoples | 22 to 28 | 7 to 10 | under the Kept Fire |
| H The Last Bridge | 30 to 41 | 0 to 5 | root at 35; the three ways at 31, 35 and 39 on row 3 |
| F The Far Ice and the Castle | 30 to 37 | 7 to 10 | two short lanes (the far ice at 31 to 33, the castle at 35 to 37) |
| X The World Beyond the Ice | 18 to 28 | 12 to 14 | parentless, centred under the middle; the three ways at 19, 23 and 27 |

- **Width:** 42 columns (x 0 to 41). **Depth:** 15 rows.
- **Fifth Age tree:** the shared block on the top band at 14 to 28; I at 0 to 12; the Giving Ice and the Sun Crown at 30 to 41; the other endings as conditional blocks under the shared block.

The builder uses `hoi4.focus_rewrite` for the complete new route plan, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass and the picture reads by the game's routing. Tests and specs that pin positions move in the same change.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| chancellors_ledgers, ports_and_steadings, marshals_counsel, one_crown_of_ice, queens_progress | cut; the court's choices live in the Three Voices and the course | political power, lean and spirits |
| deep_iron_mines, the_fur_trade, forges_of_fandanar, halls_of_stone, hide_and_wool, fires_through_the_long_night, northern_workshops | cut; the industry goes into the two MIOs | buildings only |
| shipwrights_of_the_cold_coast, grain_from_the_west, long_sea_road, coastal_watch, masters_of_the_cold_seas | merged into the Shipwrights of Alorio and the charter | buildings and experience |
| highland_roads, winter_moot_gifts, steading_charters | merged into the Kept Fire's decisions and the Relighting | lean only |
| count_isengards_forts, envoys_to_isengard, kin_of_the_north, the_cold_lands_at_peace | merged into the Melkgard Question, the charter and One Banner | meter only, duplicates |
| gifts_of_salt_and_iron, the_giants_toll, the_old_pacts | merged into the two envoys' focuses | meter only |
| the Winter Army (the_winter_army, snow_runners, grindoks_drill, wardens_of_the_peaks, frost_hardened, the_iron_levy, war_sledges, the_winter_host, the_white_host) | cut; the army lives in *Raise the Winter Host*, the White Companies and the commanders | experience and spirits only (0% today) |
| the_white_road, the_hunters_trade, northern_coast_watch, a_watch_on_mpe, leave_the_hall_in_peace | merged into the far-ice and castle lanes | duplicates and meter only |
| close_the_ports_to_war, the_cold_endures, the_western_contracts, the_white_companies_hold | merged into the Winter Wall, the Plunder and the Heir's Call | spirits only |
| count_the_given, the_timber_holds, the_road_of_the_given, a_watch_on_the_north_bank, longer_terms, the_deep_shafts, the_tally_unending, shorter_terms, settlers_of_the_north, the_given_are_guests, labour_contracts, penal_companies_for_hire, the_bread_price_doubled | merged into the three ways and their decisions | each moved a hold number by a few points |
| Kept and reworked | the court, the Kept Fire, the Melkgard Question (renamed), the pacts, the holds' three ways, the castle and the far ice, the war abroad, the deep past | each now carries a real reward |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed (the player's own act) | Condition it reads | Difficulty |
| --- | --- | --- | --- |
| Every Fire Relit | Have every interior clan realm take the crown's coal in one Thaw | the Relighting's tally for that Thaw | hard |
| The Forty Winters Ended | Bring Melkgard into the Kept Fire by the Open Hand, without the March Forts | `zin_cold_isengard_sworn` (renamed); the March Forts never fought | hard |
| The Fort Line Held | Win the March Forts and hold the fort states for a year | the mission | medium |
| One Banner of the Ice | Raise One Banner of the Ice | the identity flag | very hard |
| Free Men of the North | Take the Right of the Fire and reach 1760 with no rising | the way flag; no rising event fired | hard |
| The Unchained Found | Find Udrav and treat with it | the crisis's treat outcome | hard |
| Hearth and Height Twice | Raise both pacts to level 3 | both pact variables at 3 | hard |
| Bread Through the Bitter Winter | Feed every Accord member and Melkgard in one bitter winter | the fed flags in a bitter winter | medium |
| The White Companies Came Home | Sail the White Companies, join the coalition, and see the coronation | the route flag; `zin_einar_crowned` | hard |
| The Crown of the Free Holds | Break the holds open and take the crown of freedmen | the Fifth Age identity | very hard |
| The Sun Crown of Heulufaenn | Raise the Sun Crown with Naepu's consent at the Refusal Moot | the formable; the moot's crown-of-all outcome | very hard |
| The Hall Sealed | Stand guard outside the hall and seal the Empty Hall with the wardens | the guard flag; the sealed outcome | hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took both recommendations as lead decisions, which go to the owner for his review; each stays proposed until he answers. The lead also ruled that roster v2 wins over the mechanic: Dountumm is free and sells passage, the March Forts move the fort states, and the retired names are replaced (answers 15, 268).

1. **What does Coldor answer to the Hungry Compact on the historical course?** **Lead decision (recommended):** a new Compact with whoever rules the rebuilt south, with the grain carried north by Vindael's ships and the terms written as before. The other two answers stay play.
2. **May the Sun Crown stand as a crown of the willing if Naepu's Refusal Moot refuses it?** **Lead decision (recommended):** yes, if Horidor has blessed it. The crown names only the realms that swore, and Naepu and the Bound Spears stay free.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused until the reworked trees exist (answer 287). Kept focuses keep their icons (K195). New badges are needed for 17 new Fourth Age focuses (and the renamed ones where the old icon no longer fits) and 21 Fifth Age focuses. Motifs:
  - the Relighting: a coal carried in a clay-lined aurochs horn; a refused coal on the snow;
  - the Frost-Hall: the long black hall round one fire; a tally-stick split;
  - the war: three holds' doors open on the snow; the gauntlet; Grindok's beacon on the sea-ice;
  - the neighbours: Hendair's iron box; the seven lords' spears; the ram's due; the Burned Oar; the western dam's sluice; the sky-iron; the troll's torch; the keel-hall prow;
  - the Fifth Age: the Free Holds' broken tally, the Iron Winter, the Giving Ice's melting edge, the Sun Crown.
- **Decision icons:** about 25 new; category icons for *The Relighting*, *The Frost-Hall*, *The Hungry Compact*, *The Giving Ice* and *The Sun Crown*.
- **Balance of power:** the Tally and the Guest Fire side icons and the five range icons.
- **MIO emblems:** *The Forges of Fandanar*, *The Shipwrights of Alorio*.
- **Event pictures:** Three Holds Ran, Terms at the Thaw, The Three Voices, The Oath at the Neridor Gap, A Fed Slave Is a Guest, The Hall's Own Fire, The Relighting, The Forty Winters, The Hall of Many Lords, What Are the Holds For?, The Unchained Steadings, The Split Tally, The Red Visitor, The Troll's Bargain, The Carriers' Trade, The Western Dam, The Grain Stops, The Hungry Compact, The Giving Ice, The Refusal Moot, The Sun Crown (news).
- **Flags:** Coldor's March, One Banner of the Ice, the Iron Winter, the Crown of the Free Holds, the Sun Crown of Heulufaenn, the North Shore (Grindok), Hendair Free, the Free Plain (checked against the flags lane's families).
- **Portraits** (men drawn directly, answer 285): the Tally-Master, once named; Prince Alddok if he has none; Haldok Isenmar's kin for the match.

## 22. Feasibility and the build notes that matter

**Engine evidence:**
- [docs]: `set_power_balance`, `add_power_balance_value`, `start_border_war` with `change_state_after_war`, `create_wargoal`, `set_faction_rule`, `set_faction_name`, `give_resource_rights`, `set_cosmetic_tag`, `load_focus_tree`, MIOs, missions, `add_opinion_modifier`.
- [vanilla-confirmed 1.19.4.1]: balance of power (`common/bop/SWI.txt`); `load_focus_tree` (`events/LAR_Spain.txt`); formables (`form_scandinavia`).
- [unverified]: freeing a subject without a war by event (`end_puppet` or `set_autonomy` to free) for Hendair's box; the exact semantics of `change_state_after_war` for the fort states only. Check both in the installed documentation before the build.

**Gate change:** as in Aenor's plan §22 (the substance check reads the new systems and counts `set_power_balance`, `start_border_war`, `set_faction_rule`, `set_faction_name` and `give_resource_rights`). Add `coldor` and `coldor_fifth` to `data/focus_substance.json` in the same change.

**Coordination and moved semantics:**
- The mechanic: rename the Isengard and Windwaith names in variables, flags, events and texts (answer 15); make the March Forts move the fort states; lower the protection threshold by *The Frozen Crown*; add the Relighting to the lean sources; the first-day war's side list has Dountumm on Coldor's side, while the realm file has it free and selling passage to whoever pays. The plan follows the realm file (roster v2) and gives Dountumm its own charter focus.
- The characters lane: the marshal (`zin_coldor_grindok`) is renamed Marshal Ravek Azlen and the far-ice warden (`zin_coldor_ysolde`) Edrun of the Far Ice (proposed, by the lead's ruling of 28 November), so that neither shares a name with the realm Grindok or Vindael's Speaker Branak Hozen; the ids stay. Today's spec still names Queen Vaestia; the court has King Aldor, and the tree follows the court.
- The deep past branch is kept as adopted (K64).

**MCP routes required:**
- focus: inspect, render and rewrite before and after, for both trees;
- weights: `hoi4_ai_probability_auditor`, the scenarios of section 12, and `analysis: "compare"`;
- the balance of power: `hoi4.system_inspect` with `kind: balance_of_power`;
- the MIOs: `hoi4.system_inspect` with `kind: mio`.

## 23. Promotion and prior plans

- **Prior plans:** `docs/plans/coldor_long_ice/addendum_01.md` (K113, K115) is implemented in the mechanic; this plan keeps its system and cuts only the tree's steps. The layout pass `docs/plans/focus_layout/coldor_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):**
  - fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/coldor.md`;
  - sections 5.1 and 5.2 join `docs/specs/04_mechanics/cold_lands.md`, with the renames of answer 15;
  - section 14 and section 15.8 become `docs/specs/05_focus_trees/major/coldor_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275), with CP 47 and 48 for the Fifth Age proposal's checkpoint table;
  - section 11's requests go to the peoples' lane (`men.md`).
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Mirolon. Promotion to the specs above follows the build.

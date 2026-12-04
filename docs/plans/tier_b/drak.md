# Drak: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 15, Stabilo's neighbours; for the builder lanes), with the lead's rule that the Fourth Age alone meets the size target; at the sizes of answers 315 to 317 and restructured as one whole under answer 316 (method: `docs/plans/tier_b/RESIZE.md`); its lore stays proposed. It is built from the seed `docs/plans/realm_tree_seeds/east_lands.md` (Drak) and the realm file `docs/world/realms/east_lands.md` §4 (Drak, Dunorum, Sorkethia, Plutondo), in the form of `docs/plans/major_rework/brief.md`. It is plan-only. Every new lore element is marked *proposed*.

**The seed's question, answered here.** The seed asked whether Drak, a six-state client whose arc is one debt meter, keeps a tree or becomes a branch of Stabilo's. The lead's batch list keeps it a tree, and answer 317 sets every regional tree at 60 or more: Drak is a small realm near the foot of the range (64). Its meter is the one Stabilo's approved plan already defines, so the two trees play the same debt from both ends.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286, 287 and 315 to 317 (a small realm and client: 60 to 65 focuses, restructured, every focus real);
- K68 (the Kalioth's slave-smiths broke their collars after Dardan and swore never to wear a master's iron; an open collar broken at its hinge is their sign); K64 (Erco walled the Kalioth's diadem in 2A 12; the slave-mine villages rose when Dardan broke the crown);
- answer 26 (the War of the Seven Wells on the first day: Stabilo and its client Drak against Noris); answers 281 and 282; answer 24 (no gunpowder at the start; the Thunder Salt is a late discovery);
- answer 247 (Dunorum returns with men in place of the barred one-eyed giants);
- answer 297 (F07 the Lamp's Heirs approved); the approved Stabilo plan (the Broken Collar's meter, *Arms From Castronuro*, *Drak Free or Bound*, the Compact Crowned).

**Base material:** the realm file (Drak, Dunorum, Stabilo, Sorkethia, Plutondo, Erco, Noris); the conflicts `east_broken_collar`, `east_the_rolls`, `east_seven_wells`, `east_breath_below`; the current tree `common/national_focus/zin_regional_drak.txt` (tag `DRA`) and its section in `docs/specs/05_focus_trees/regional/east_lands.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_drak`: 40 focuses in one route opening on *The Martial Crown*, 5% strict (28 generic). `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite (the HOI4 MCP's tools did not load in this session).

---

## 1. What the tree is for

**Drak on 1 Thaw 4A 1748** is the forge-houses of Castronuro: men, 6 states and about 2.4 million, Stabilo's client and at war on Stabilo's side on the first day. The Forge-Master Brosso Trovon of the house of the Broken Collar leads it. Their forebears were the Kalioth's slave-smiths, who broke their collars after Dardan and swore never to wear a master's iron. Drak owes the league for forty years of ore and bread, and its forges make the league's arms. Above Castronuro the furnace hills of Dunorum give the ore and the charcoal, and are the realm's other half.

- History: Drak arms Stabilo through the wells war and kneels to the King of the East with Stabilo at CP 17. After the King's death the King's Debt falls on it beside its own. In the Fifth Age it becomes Drak Free, its debt paid from the Caravan War's spoils or broken in a forge-rising, and the Thunder Salt makes its forges the East's gunsmiths.

**The tree's three great choices:** in the wells war, fight it out for the spoils or take Noris's separate peace; at CP 17, kneel with Stabilo (rich and bound) or refuse and go broke; at the furnace, dig deeper for ore and sulphur or quench it under Mora's treaty.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The broken collars after Dardan; the sign of the open collar | owner (K68) |
| Erco's walled diadem; the slave-mine villages' rising | owner (K64) |
| Drak at war on the first day as Stabilo's client | owner (answer 26) |
| Dunorum's men | owner (answer 247) |
| The debt of forty years; the kneeling at CP 17 | realm file (chapter); the eastern kings spec |
| The Broken Collar as a meter | the approved Stabilo plan (`zin_stabilo_debt` on Drak) |
| The Furnace, the houses' vote, the forge-rising, the price of iron and the smiths' law as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Broken Collar (shared with Stabilo's plan)

Drak's debt to the league is `zin_stabilo_debt` on Drak (Stabilo's Ledger, the approved Stabilo plan §5.3 and its *The Broken Collar*). Stabilo's tree keeps the collar (arms at cost) or loosens it (debt −20). Drak's tree answers from the other end:
- *Pay an Installment* (political power and arms: debt −10) and *Pledge the Forges* (a season's arms: debt −5);
- the wells war's and the Caravan War's spoils paid in (debt −1 for every victory-point state Stabilo's side takes while Drak fights);
- at debt 80 or more, the league buys Drak's arms at cost (Drak's factories' output goes to Stabilo), and the forge-rising chain may begin (3.3);
- at 0, Drak is released from subjecthood as a free ally of Stabilo: *Drak Free*.

### 3.2 The Furnace (proposed)

*Dig the Furnace Deeper* (a decision): ore and sulphur (steel and, after the Thunder Salt, powder) for a year; the East's breath (`global.zin_east_breath`, proposed in the east-west depth plan A2c) +10. At breath 80 the Furnace Waking may follow (the furnace states' buildings damaged, a windfall of ore after). Block F's choice either deepens the furnace (the sulphur seam, the Waking braved) or quenches it under Mora's treaty.

### 3.3 The Forge-Houses' Vote and the Forge-Rising (proposed)

The forge-houses vote on every great question (a counter, `zin_drak_rising_will`, 0 to 100, start 20): it rises with each collar's price paid, each call of the debt and each runaway taken in, and falls with each installment paid and each year of good orders. At 60 the forge-rising chain begins: Drak may rise (a war of independence against Stabilo, with Sorkethia's and Dunorum's help asked by event) or bend (the debt +10, the will kept for the next call). A rising won ends the debt and the collar; a rising lost makes Drak Stabilo's integrated province (annexed).

### 3.4 The Price of Iron (proposed)

Castronuro sets the East's arms price once a year (an event): high (income, every buyer's opinion −5) or low (opinion +5, the debt slower to pay). *Embargo the Iron* refuses a realm arms for a year (its equipment refill slower; its opinion −30).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| O The Opening (block O) | The debt, the collar, the houses | — | The realm's mechanics opened |
| D The Debt Paid (block D) | Repay the league from the spoils | fight the wells war out, or take a separate peace | Drak Free |
| R The Forge-Rising (block R) | Break the debt by a rising | — | The Collar Cast Off |
| C The Collar Worn (block C, CP 17) | Serve Stabilo and the King | kneel with Stabilo, or refuse | Rich and bound, or broke and proud |
| U The Freed of the Kalioth (block U) | Kin of the slave-mines; the masters' fall | — | The Freed League; the walled diadem |
| F The Furnace (block F) | Ore and sulphur | dig deeper, or quench it | The Waking braved, or the lake's thanks |
| H The Hill Roads (block H) | Dunorum and the furnace hills | — | One people of the furnace |
| M The Market and the Price of Iron (block M) | Castronuro's arms beyond the league | — | Arms for both sides; the iron market's moot |
| S The Smiths' Law (block S) | The houses' own law | — | A masterwork trial; the apprentices of the East |
| W The Forge-Companies (block W, war only) | Drak at war | — | Siege-smiths; Castronuro held |
| A After the King (block A, Fifth Age) | The King's Debt, the Compact, the Thunder Salt | join the Compact Crowned, or stay free | The East's gunsmiths |

## 5. Every way the forge-houses grow

| Way | Where | Line |
| --- | --- | --- |
| Contract | Dunorum's furnace hills by an ore contract (a trade pact, or Dunorum a subject by contract) | F: *The Ore of Dunorum* |
| Union | Drak and Dunorum as one people of the furnace (annexed by consent) | H: *One People of the Furnace* |
| Trade | Plutondo's grain for iron | M: *Plutondo's Grain* |
| People | Sorkethia's runaways as free smiths | R: *Runaways of Sorkethia* |
| Alliance | Sorkethia and the freed villages of the Kalioth (the league of the freed) | U: *The Freed League* |
| Market | Castronuro's market turned outward | M: *Castronuro's Market* |
| Independence | the collar broken (released or risen) | D: *Free of the Ledger*; R: *The Collar Cast Off* |
| Union (Fifth Age) | the Compact Crowned with Stabilo (if bound) | A: *Into the Compact* |
| Formable and identity | Drak Free; the Collar Cast Off; the Free Forges | D, R, A |

## 6. Conflicts short of war

`east_broken_collar` (arms sold at cost, Dunorum's ore bought from under Drak by Stabilo, the debt called, the Measure-houses' court); `east_the_rolls` (as the runaways' ally against the former masters' heirs); `east_seven_wells` (a separate peace offered by Noris); `east_breath_below` (the furnace's digging protested by Mora); the arms price and the iron embargo in every eastern war.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Stabilo plan | `zin_stabilo_debt` on Drak; *Arms From Castronuro*; *The Broken Collar*; *Drak Free or Bound*; the Compact Crowned (Drak among its members if bound) |
| The eastern kings mechanic | the lean; the kneeling at CP 17; the King's Debt (`zin_east_kings_debt`); the Caravan War (`zin_east_caravan_war`) |
| The East's breath (A2c, proposed) | *Dig the Furnace Deeper*; the Furnace Waking; *The Furnace Quenched* |
| The Thunder Salt (F18) | the forges as the East's gunsmiths after 4A 1791 (`zin_fa_powder_found`) |
| The Mora plan (batch 15) | the furnace raises the breath Mora's singers lower; Mora's letter to Castronuro |
| The Noris plan | the separate peace of the wells war |

### Flags other systems read

The old tree sets four flags; three are read outside it, and the tree id becomes `zin_drak` with each kept.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_east_pledged` | `faith_in_the_deliverers_friends` (Faith in the Deliverer's Friends), the kneeling at CP 17 (historical) | `common/scripted_effects/zin_east.txt`, `common/scripted_triggers/zin_afrit.txt`, Noris's and Stabilo's trees |
| `zin_east_route_resist` | `our_court_kneels_to_no_god` (Our Court Kneels to No God), the refusal | `common/scripted_effects/zin_east.txt` |
| `zin_east_court_audit` | `count_the_temple_gold` (Count the Temple Gold) | `events/zin_east.txt` |

The fourth, `zin_regional_drak_keeps_seat` (set by the old *Keep the Old Seat*), has no reader and is dropped with its focus.

**Focus ids read elsewhere.** `common/achievements/zin_achievements.txt` (`zin_ach_free_of_the_ledger`) reads `zin_regional_drak_free_of_the_ledger`; the rework keeps the key `free_of_the_ledger`, and the achievement reads `zin_drak_free_of_the_ledger`. `common/bookmarks/world.txt` lists three old focuses for Drak's start card (one of them, `the_debt_to_postondoroth`, carries Stabilo's retired seat name); it lists `zin_drak_the_debt_to_plaventa`, `zin_drak_arms_at_cost` and `zin_drak_the_open_collar`. The court's character ids (`zin_regional_drak_corino` and the others, read by realm life) stay.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The King's Debt and the Lamp's Heirs (F07, approved):** after the King's death his debt falls on Drak beside the league's; Stabilo's race for the pieces wants Drak's arms; a claimant to the Kalioth's crown is refused with Erco.
- **Drak Free or Bound (the 1760s):** the collar paid from the Caravan War's spoils, broken in a forge-rising, or carried into the Compact Crowned.
- **The Thunder Salt (F18, 4A 1791 to 1796):** the forges become the East's gunsmiths.

## 9. AI

- **Historical:**
  - the opening in 1748; the wells war fought out on Stabilo's side; arms at cost;
  - the kneeling with Stabilo at CP 17; the King's Debt carried;
  - the Rolls read with Sorkethia; Dunorum's ore by contract; the hill roads built;
  - in the Fifth Age the debt paid from the spoils (*Free of the Ledger*), the Compact refused, the furnace dug when the Thunder Salt comes.
- **Never on the historical course:** the separate peace; the forge-rising; the furnace quenched; the Compact joined; the iron embargo.
- **Factors:** the debt; the rising's will; Stabilo's collar choice; the breath; Sorkethia's and Dunorum's opinion.
- **Scenarios:**
  - S1 historical start (at war, debt 70);
  - S2 Stabilo keeps the collar (debt 80, the will at 60, the forge-rising chain);
  - S3 CP 17, both sides;
  - S4 the rising, won and lost;
  - S5 Fifth Age, Drak Free, the Compact, the Thunder Salt.

## 10. The tree, focus by focus

### O. The Opening

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_debt_to_plaventa | The Debt to Plaventa | — | 35 | Opens Drak's end of *The Broken Collar* (3.1): *Pay an Installment*; the spoils rule. | mechanic |
| the_open_collar | The Open Collar | the_debt_to_plaventa | 35 | The forge-houses' oath renewed: opens the houses' vote (3.3). | politics |
| the_forge_houses | The Forge-Houses | the_open_collar | 35 | The houses' council seated beside the Forge-Master: a policy event on every great question (the vote's will moves by the answer). | politics |
| the_broken_hinge | The Broken Hinge | the_open_collar | 35 | The sign of the open collar sworn on every forge: the identity spirit *Never a Master's Iron* (an annexation peace on Drak becomes a subject peace). | identity |
| the_arms_ledger | The Arms Ledger | the_debt_to_plaventa | 35 | Castronuro's output counted against the debt: opens *Pledge the Forges* (3.1). | mechanic |

### D. The Debt Paid

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| spoils_of_the_wells | Spoils of the Wells | the_debt_to_plaventa; at war beside Stabilo; excl a_separate_peace | 35 | Historical. Drak's companies paid in plunder: each victory-point state taken pays the debt down (3.1). | military |
| a_separate_peace | A Separate Peace | the_debt_to_plaventa; at war beside Stabilo; excl spoils_of_the_wells | 35 | Noris's separate peace taken (event): Drak leaves the wells war; Stabilo's collar called (debt +15); the will +20. Never taken by the historical AI. | diplomacy |
| the_measure_houses_court | The Measure-Houses' Court | spoils_of_the_wells or a_separate_peace | 35 | The debt's interest argued before Stabilo's own Measure-houses: the debt −10 if Drak's opinion with Stabilo is above 0; otherwise the will +10. | diplomacy |
| pay_by_the_spear | Pay by the Spear | spoils_of_the_wells | 35 | Forge-companies hired out to the league's wars: each division lent pays the debt down monthly. | military |
| the_caravan_war_spoils | The Caravan War's Spoils | pay_by_the_spear; available: `zin_east_caravan_war` | 35 | The Caravan War's plunder paid in: the debt −20 at once. | military |
| free_of_the_ledger | Free of the Ledger | the_measure_houses_court; debt 0 | 70 | *Drak Free*: released from subjecthood as a free ally of Stabilo; the identity *Drak Free* (the open collar on its banner). | identity |
| a_free_ally | A Free Ally | free_of_the_ledger | 35 | The league's free ally: Stabilo's guarantee kept by treaty, not by debt; Drak's arms sold at market price to the league. | diplomacy |

### R. The Forge-Rising

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| runaways_of_sorkethia | Runaways of Sorkethia | the_open_collar | 35 | Sorkethia's runaways taken in as free smiths: manpower and an arms factory at Castronuro; Sorkethia's opinion +20 (`east_the_rolls`); the will +5. | economy |
| arms_hidden | Arms Hidden | runaways_of_sorkethia | 35 | A season's arms kept from the league's tally in the hill forges: a stockpile the league cannot claim; found (an event), the debt +10. | military |
| dunorums_hills_rise | Dunorum's Hills Rise | arms_hidden | 35 | The hill miners asked to rise with Drak (event): Dunorum joins the rising when it comes. | diplomacy |
| the_forge_rising | The Forge-Rising | dunorums_hills_rise; the will at 60 | 35 | The rising called: a war of independence against Stabilo (Sorkethia and Dunorum asked to join by event). Never taken by the historical AI. | military |
| the_hammer_war | The Hammer War | the_forge_rising | 21 | The forges at war: arms production +20% while the rising lasts; Castronuro's walls manned. | military |
| the_collar_cast_off | The Collar Cast Off | the_hammer_war; the rising won | 70 | The debt and the collar void; the identity *The Collar Cast Off*; the league's claim on Drak ends. | identity |

### C. The Collar Worn (CP 17)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| arms_at_cost | Arms at Cost | the_debt_to_plaventa | 35 | Rich and bound: Stabilo's protection (a guarantee); the debt cannot fall by installments while the collar is kept. | economy |
| the_leagues_armoury | The League's Armoury | arms_at_cost | 35 | The league's orders filled: two civilian factories at Castronuro from the orders' gold; the will −10. | economy |
| faith_in_the_deliverers_friends | Faith in the Deliverer's Friends | arms_at_cost; available: `zin_afrit_king_of_east`; excl our_court_kneels_to_no_god | 14 | Historical. Flag `zin_east_pledged`; Drak kneels with Stabilo (a subject of the Kingdom of Light through the league). | diplomacy |
| the_kings_forges | The King's Forges | faith_in_the_deliverers_friends | 35 | The King's orders for arms: income while the King lives; the will +10 (a second master's iron). | economy |
| our_court_kneels_to_no_god | Our Court Kneels to No God | the_debt_to_plaventa; available: `zin_afrit_king_of_east`; excl faith_in_the_deliverers_friends | 14 | Flag `zin_east_route_resist`; Drak refuses and goes broke (the league's orders stop; the debt +15; the will +30). | diplomacy |
| count_the_temple_gold | Count the Temple Gold | the_forge_houses | 35 | Flag `zin_east_court_audit`; the Faith's houses audited: political power; the lean toward refusal. | politics |

### U. The Freed of the Kalioth

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_kalioth_remembered | The Kalioth Remembered | the_broken_hinge | 35 | The slave-smiths' chronicle kept: research toward the deep past of the Kalioth; Erco's and Sorkethia's opinion +10. | identity |
| the_rolls_read_together | The Rolls Read Together | the_kalioth_remembered; runaways_of_sorkethia | 35 | Drak's houses read the slave rolls with Sorkethia each year: a defensive pact with Sorkethia; any house named in the rolls is refused in Castronuro. | diplomacy |
| the_walled_diadem | The Walled Diadem | the_kalioth_remembered | 35 | Erco's walled diadem honoured: a pact with Erco that the Kalioth's crown is never raised again (Erco's opinion +25). | diplomacy |
| the_freed_league | The Freed League | the_rolls_read_together | 70 | Drak, Sorkethia and the freed villages as a league of the freed (a faction of their own: no master's subject may join). | diplomacy |
| the_slave_mines_tin | The Slave-Mines' Tin | the_rolls_read_together | 35 | The freed villages' tin and silver bought for Drak's bronze: resources at Castronuro; Sorkethia's opinion +15. | economy |
| the_no_masters_oath | The No-Masters' Oath | the_freed_league | 35 | The league of the freed swears that none of them will be made a subject: a member attacked with a subject's war goal is defended by every member. | diplomacy |

### F. The Furnace

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ore_of_dunorum | The Ore of Dunorum | the_debt_to_plaventa | 35 | Dunorum's ore by contract (a trade pact, or Dunorum a subject by contract); Stabilo's offer for the hills refused (`east_broken_collar`). | diplomacy |
| dig_the_furnace_deeper | Dig the Furnace Deeper | the_ore_of_dunorum; excl the_furnace_quenched | 35 | Opens *The Furnace* (3.2). | mechanic |
| the_sulphur_seam | The Sulphur Seam | dig_the_furnace_deeper | 35 | The furnace reaches the sulphur: steel +; after the Thunder Salt, powder; the breath +5 once. | economy |
| the_waking_braved | The Waking Braved | the_sulphur_seam | 35 | The Furnace Waking prepared for: buildings in the furnace states spared a level; the windfall after a Waking doubled. | mechanic |
| the_furnace_quenched | The Furnace Quenched | the_ore_of_dunorum; excl dig_the_furnace_deeper | 35 | Mora's letter answered: the furnace kept shallow by treaty; the breath −5 each year; Mora's opinion +30; ore from Dunorum only. | diplomacy |
| the_lakes_thanks | The Lake's Thanks | the_furnace_quenched | 35 | The lake realms' thanks: Mora's and Ostoroth's opinion +15; the Lake Road carries Drak's arms at no toll. | economy |

### H. The Hill Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_brow_lamps | The Brow-Lamps | the_ore_of_dunorum | 35 | Dunorum's miners' brow-lamps on the hill roads: infrastructure on the furnace hills; the ore contract's output +. | economy |
| charcoal_from_the_hills | Charcoal from the Hills | the_brow_lamps | 35 | The hills' charcoal burners bound to Castronuro: arms factories' output +5%. | economy |
| the_hill_forges | The Hill Forges | charcoal_from_the_hills | 35 | Forges hidden in the hills: an arms factory in Dunorum's land (by its consent); the league cannot count them. | economy |
| the_refuge_in_the_hills | The Refuge in the Hills | charcoal_from_the_hills | 35 | If Castronuro falls, the capital moves to the hill forges and the realm fights on. | military |
| one_people_of_the_furnace | One People of the Furnace | the_refuge_in_the_hills | 70 | Drak and Dunorum as one people of the furnace (Dunorum annexed by consent). | diplomacy |

### M. The Market and the Price of Iron

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| plutondos_grain | Plutondo's Grain | the_arms_ledger | 35 | Grain for iron with Plutondo: the famine years averted; Plutondo's opinion +15. | economy |
| castronuros_market | Castronuro's Market | plutondos_grain | 35 | The market turned outward: trade with realms outside the league; an arms factory. | economy |
| arms_for_both | Arms for Both | castronuros_market | 35 | Opens *Arms for Both Sides* (arms sold to both sides of an eastern war: political power; the losing side's opinion −15). | economy |
| the_gold_road_forges | The Gold Road's Forges | castronuros_market | 35 | Forges at the Gold Road's stations: Drak's arms sold to the caravans; a share of the Gold Road's traffic. | economy |
| smiths_for_hire | Smiths for Hire | arms_for_both | 35 | Castronuro's smiths hired abroad: a court's armour and arms improved by treaty (opinion +20 with the hirer; income). | diplomacy |
| the_price_of_iron | The Price of Iron | the_arms_ledger | 35 | Opens *The Price of Iron* (3.4): the yearly price event. | mechanic |
| the_iron_embargo | The Iron Embargo | the_price_of_iron | 35 | Opens *Embargo the Iron* (3.4). | diplomacy |
| the_iron_market_moot | The Iron Market's Moot | the_iron_embargo | 35 | A moot of the arms buyers at Castronuro once a decade: the price fixed for ten years by treaty; Drak's word heard in every eastern court. | diplomacy |

### S. The Smiths' Law

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_smiths_law | The Smiths' Law | the_forge_houses | 35 | The houses' law written: no man of Drak may be sold for a debt (the debt is the realm's, not its people's); stability +5%. | identity |
| the_masterwork_trial | The Masterwork Trial | the_smiths_law | 35 | A Forge-Master chosen by a masterwork trial: a leader change by the houses when the will passes 80 (the new Forge-Master rises or bends by the trial's event). | politics |
| the_apprentices_of_the_east | The Apprentices of the East | the_masterwork_trial | 35 | Apprentices from every eastern court at Castronuro: research toward the arms category; opinion +5 with every court that sends one. | diplomacy |
| the_houses_seal | The Houses' Seal | the_smiths_law | 35 | Every blade sealed by its house: Drak's arms sold at a premium (income from every arms sale and pledge +20%). | economy |
| the_debt_courts | The Debt Courts | the_smiths_law | 35 | The houses' courts settle debts between houses: quarrels among the houses no longer raise the rising's will; stability +5%. | politics |

### W. The Forge-Companies (war only)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_forge_companies | The Forge-Companies | — ; available: at war | 21 | The houses' companies in the field: two divisions armed from the forges; war support +5%. | military |
| the_siege_smiths | The Siege-Smiths | the_forge_companies | 35 | Siege engines from Castronuro: the league's or Drak's armies break forts faster. | military |
| castronuro_held | Castronuro Held | the_forge_companies | 35 | Forts and the forge-walls of Castronuro: the capital cannot be starved of arms while it stands. | military |
| arms_on_the_road | Arms on the Road | the_siege_smiths | 35 | Supply carts of arms to the front: the army's equipment refilled faster in the East. | military |
| the_forge_levy | The Forge Levy | the_forge_companies | 35 | The houses' apprentices levied in a long war: manpower; the arms factories' output falls by a tenth while the levy stands. | military |
| the_bronze_ox_command | The Bronze Ox's Command | the_forge_companies; at war beside Stabilo | 35 | A joint command with the league in the Bronze Ox's wars: army attack and defence when fighting in the same states as Stabilo's armies. | military |

### A. After the King (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_kings_debt_carried | The King's Debt Carried | date 1759; faith_in_the_deliverers_friends | 35 | The King's Debt beside the league's: the debt +10; the will +10; an installment's price halved for five years. | economy |
| arms_for_the_heirs | Arms for the Heirs | date 1760 | 35 | Historical. The Lamp's Heirs' race armed: arms sold to the courts that race (F07); income. | economy |
| the_kalioths_heir_refused | The Kalioth's Heir Refused | arms_for_the_heirs; the_walled_diadem | 35 | A claimant to the Kalioth's crown, raised in the Lamp's Heirs' chaos, refused with Erco and Sorkethia: his rising crushed by the three (an event; their opinion of Drak +15). | diplomacy |
| the_collar_question | The Collar Question | arms_for_the_heirs; date 1762 | 14 | Stabilo's *Drak Free or Bound* answered from Castronuro: opens the choice. | event |
| into_the_compact | Into the Compact | the_collar_question; excl the_free_forges | 70 | Drak joins the Compact Crowned (Stabilo's Fifth Age formable): its debt forgiven, its forges the crown's. Never taken by the historical AI. | diplomacy |
| the_free_forges | The Free Forges | the_collar_question; excl into_the_compact | 70 | Historical. Drak stays outside the Compact: its debt paid or broken; the identity *The Free Forges* if Drak is free. | identity |
| the_last_collar_melted | The Last Collar Melted | the_free_forges | 35 | The last collar of the Kalioth melted into a bell at Castronuro: stability +5%; the will cannot rise again by the league's calls. | identity |
| the_powder_forges | The Powder Forges | the_free_forges or into_the_compact; `zin_fa_powder_found` | 70 | The forges make the Thunder Salt's arms: the powder technologies' research bonus. | economy |
| the_easts_gunsmiths | The East's Gunsmiths | the_powder_forges | 70 | Opens *Sell Guns* (guns to any realm not at war with Drak); Drak's opinion with every buyer +10. | economy |
| the_gunsmiths_guild | The Gunsmiths' Guild | the_easts_gunsmiths | 35 | A gunsmiths' guild chartered abroad: Drak's masters teach other courts for a price (a share of the powder research; income). | diplomacy |

**Total:** 5 (O) + 7 (D) + 6 (R) + 6 (C) + 6 (U) + 6 (F) + 5 (H) + 8 (M) + 5 (S) + 6 (W) + 10 (A) = **70** focuses: 60 of the Fourth Age (the target, answers 317 and 323, met by the Fourth Age alone) and 10 of the Fifth (14%).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Pay an Installment* | the_debt_to_plaventa | debt above 0; the collar not kept | 50 PP, 300 arms | debt −10 | 180 d | in peace |
| *Pledge the Forges* | the_arms_ledger | debt above 0 | a season's arms | debt −5 | 180 d | in peace |
| *Dig the Furnace Deeper* | dig_the_furnace_deeper | not in a Furnace Waking's five years | 25 PP | ore and sulphur for a year; breath +10 | 365 d | at war, or after the Thunder Salt |
| *Arms for Both Sides* | arms_for_both | two eastern realms at war | none | income; the loser's opinion −15 | 365 d | in eastern wars |
| *Embargo the Iron* | the_iron_embargo | a realm Drak sells to | 25 PP | 3.4's embargo | 365 d | rarely |
| *Sell Guns* | the_easts_gunsmiths | a realm not at war with Drak | none | guns sold for political power | 365 d | yearly |

**Missions:** *The Collar's Price* (Stabilo calls the price: deliver within 120 days, or the will +20); *No Master's Iron* (end the debt without losing Castronuro).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| O | 5 | 100% | 0 | 0 | 0 | 0 | 1 identity spirit | 2 |
| D | 7 | 100% | 0 | 0 | 0 | 0 | 1 identity | 0 |
| R | 6 | 100% | 0 | 0 | independence | 0 | 1 identity | 0 |
| C | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| U | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 6 | 100% | 0 | 0 | 0 | Dunorum (contract) | 0 | 1 |
| H | 5 | 100% | 0 | 0 | 0 | Dunorum (union) | 0 | 0 |
| M | 8 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| S | 5 | 100% | 0 | 0 | 0 | 0 | 1 identity spirit | 0 |
| W | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| A | 10 | 100% | 0 | 0 | 0 | 0 | 1 identity | 1 |

## 13. Layout intent

Answer 407 layout with the lead's notes of 4 December 2026: exclusive pairs stand side by side; every parent is centred; a head that used to hang from the opening asks for it with `available: focus_done`.
Roots on two aligned rows: the Open Collar, the Debt to Plaventa, Arms at Cost and the Ore of Dunorum on the top row; the Forge Companies and the Fifth Age block in one lower band. The Refuge in the Hills hangs from the Charcoal from the Hills beside the Hill Forges.
39 columns by 13 rows (a plaque is 2 wide); the longest link is 5 columns; no link drops more than 1 row(s).

## 14. Cut, merged and kept

- **Kept by key:** `free_of_the_ledger` (its achievement), `faith_in_the_deliverers_friends`, `our_court_kneels_to_no_god`, `count_the_temple_gold` (their flags).
- **Renamed:** `the_debt_to_postondoroth` → `the_debt_to_plaventa` (Stabilo's seat is Plaventa).
- **From the plan's first version (15 focuses):** every focus kept; the debt, the rising, the collar, the furnace and the market given full lines; the houses' vote, the freed of the Kalioth, the hill roads, the smiths' law and the price of iron added; *The East's Gunsmiths* (key `the_easts_gunsmiths`) moved into the Fifth Age band.
- **Cut:** the martial crown, the sword of the pact, *Keep the Old Seat* and its unread flag, and every generic step of the old tree.
- **The tree id** becomes `zin_drak`. The character ids stay.

## 15. Achievement hooks

*No Master's Iron*: end the debt without losing Castronuro (hard; the rewired `zin_ach_free_of_the_ledger`). *Forged in the Collar's Ashes*: win a forge-rising (hard). *The Freed League*: form the league of the freed with Sorkethia (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. The East's breath is the east-west depth plan's proposal (A2c), queued for the owner; without it the furnace gives its ore and sulphur and the Waking never fires. Names: no new proper names.

## 17. Asset needs

Focus badges paused. Decision icons: Pay an Installment, Arms for Both Sides. Event pictures: The Open Collar at Castronuro; The Forge-Rising; The Last Collar Melted.

## 18. Promotion

On the lead's approval the plan becomes Drak's section of `docs/specs/05_focus_trees/regional/east_lands.md`, and the collar's two ends go to Stabilo's mechanic spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 15); queued for the builder lanes the lead opens.

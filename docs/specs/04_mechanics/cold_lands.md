# The Cold Lands: the Kept Fire, the tribes and the far north

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026. **Priority:** 3. **Phase:** 3.

## Purpose

The Cold Lands are the largest landmass of Aoaz and the least known. Coldor rules the frozen interior and the western ports from Fandanar and leads the Kept Fire with Horidor; Melkgard refuses it. Around them live two dozen clan realms, the yeti of the Yeti Lands, the ice giants of Titanos, the maritime republic of Vindael and the free towns of the coast. In the far north-west, beyond any court's knowledge, Einar sleeps in the ice. In Mp'E, the frozen north, Horos keeps the Castle of Yeldenne.

This spec defines the mechanic that makes the Cold Lands their own world:

- **The Kept Fire and Melkgard**: Melkgard's defiance (`zin_cold_isengard_defiance`), the Accord's reach (`zin_cold_accord_reach`), and the three ways to settle the rivalry.
- **The tribes and the winter moots**: each clan realm's lean between Fandanar and Melkgard (`zin_cold_lean`).
- **The Long Winters**: a yearly winter that hurts everyone and lets a crown buy loyalty with grain.
- **The Yeti Lands and Titanos**: the old pacts with peoples who answer to no crown.
- **The far north-west**: the region where Einar wakes, and the hooks the Cold Lands give his journey, without showing anything at the start.
- **Mp'E and the silent castle**: how the Cold Lands touch the Castle of Yeldenne without taking over its own system.
- **The western ports and the Neck Road**: the Cold Lands' trade with the West Lands and their part in the Western Crossing.
- **The Cold Lands in the War of the Last Crowns**: what Coldor may do when the south burns.

The focus tree [../05_focus_trees/major/coldor.md](../05_focus_trees/major/coldor.md) drives most of it; the regional trees are in [../05_focus_trees/regional/cold_lands.md](../05_focus_trees/regional/cold_lands.md) and the shared tree in [../05_focus_trees/shared/shared_cold_lands.md](../05_focus_trees/shared/shared_cold_lands.md). Melkgard, Horidor, Vindael, Fearno, Titanos, the Yeti Lands and Yeldenne act through events here and through their regional trees; the clans through the shared Cold Lands tree. Yeldenne, Horos and Glo belong to [Yeldenne and Glo](yeldenne_and_glo.md); Einar to [Einar's journey](einar_journey.md).

## Lore basis

| Fact | Status | Source |
| --- | --- | --- |
| The Cold Lands lie in the north-west, reach off the west and north edges of the map, and are the largest landmass | established | *Aoaz and Its Regions* |
| Coldor, Melkgard, Horidor, the Yeti Lands and the Vindael arm are in the Cold Lands | established | *Aoaz and Its Regions* |
| Coldor is the northern great power of the frozen interior and the western ports; seat Fandanar; Kept Fire with Horidor; rival Melkgard | established working table (constructed seat name) | *Great Powers and Relations* |
| Titanos ice giants and yeti are peoples of Aoaz; their rank, mortality and origin are not settled | established (taxonomy open) | *Peoples of Aoaz* |
| Einar wakes in the Cold Lands without memory; local tribes find and nurse him; West Lands travellers take him south | established | *Einar*, *Fourth Age Canon Register* |
| The far north-west, ancient ice, beyond most of Aenor's knowledge | established wording | *The Fourth Age of Aoaz* §IV |
| Horos keeps the Castle of Yeldenne in the Cold Lands; Afrit's party and Einar reach it in the late Fourth Age; Einar goes on through snow after an ambush | established | *Castle of Yeldenne and Glo*, *The Journey of Einar* |
| Aenoran voyages reached the Cold Lands in the First Age | established | history spec digest |
| Coldor's kings unite the frozen interior in 4A 850; Melkgard refuses | proposed | *Fourth Age Chronology* |
| Einar wakes early in 4A 1749 | proposed | *Fourth Age Chronology* |
| The tribes, the Yeti Lands, the giants of Titanos and the free towns live by trade, herding and hunting | proposed | *The Campaign of 4A 1748* |

**Proposed by this spec:** defiance, reach, lean, winters, pacts, the winter moots, the March Forts border war, the Neck Road, the white companies; all numbers, events and decisions. The vault says nothing about the Cold Lands in the War of the Last Crowns; every war route here is play, never history.

**Kept open:** the exact place of Einar's ice and of the Castle of Yeldenne (vault open; the map step picks proposed states); who lives in the castle besides Horos; what yeti and giants are in the order of beings. Text never states them. Nothing visible at the start mentions a sleeper in the ice (the start-situation spec keeps such foreshadowing out until the owner allows it).

## Decisions applied

| Decision | How this spec applies it |
| --- | --- |
| D3, D4 | No Cold Lands text names Afrit or Einar. The temple party in `zin_cold.60` is never given a master; the stranger is "the man from the ice" until `zin_einar_named`. |
| V4 | The historical-path dates here (the March Forts in 4A 1752, the timber sales in 4A 1753 and 1754) are written at the standard pace and scaled by `zin_story_pace` (Implementation, "Dates"). |
| N9 | Coldor's guides are one more guide term in the journey's ambush formula; the historical path keeps the ambush at 4 or more (section 6). |
| N11 | Every shared name here is registered once in [00_contract_additions.md](00_contract_additions.md) with this spec as owner. |
| S9, E4 | Coldor's hidden branches use `allow_branch` only on conditions E4 allows: conditions fixed at the start, and the story flags `zin_einar_awake` and `zin_horos_dead`, whose layouts refresh at E4's points (the journey's setter; `zin_cold_monthly`) and which the focus repeats in `available` (Coldor tree). `zin_war_of_last_crowns` gates its branch through `available` only, so that branch stays visible. `zin_cold_monthly` refreshes the Cold Lands trees' layouts (Implementation). |
| R1 | `zin_rule_cold_isengard` sits in `RULE_GROUP_ZIN` with `DEFAULT` first. |
| R3, R4 | Coldor's and the clans' start values are this spec's; start footholds are the Afrit spec's (every Cold Lands country except Yeldenne 1). |
| E1 | Effects listed with arguments compile to temporary variables `zin_arg_<name>` (Implementation). |

## Design

### The situation on 1 Thaw 4A 1748

Coldor and Horidor hold the Kept Fire. Melkgard keeps its border forts manned and its warlord's pride. The clans herd, hunt and trade; the ports trade with the West Lands and Aenor. Opinion `zin_opinion_cold_rivalry` (−30) stands between Coldor and Melkgard both ways (the start spec's "Cold Rivalry"). The War of the Runaways already burns on the first day (owner answer 26; `docs/specs/02_lore/01_start_situation.md`, "The four wars of the first day"; `docs/first_day_wars.md`): Coldor, Horidor and Dountumm against Melkgard and Portogalor, because the Given of three holds ran to Melkgard and swore into the gauntlet; its war goal is `puppet_wargoal_focus` on Melkgard, and Pertolor lets Coldor and Horidor through its vale. Apart from that war, no new war goal, claim or border war is possible in 4A 1748.

### 1. The Kept Fire and Melkgard

**Melkgard's defiance** `zin_cold_isengard_defiance` (Melkgard, 0–100, start 70): how far Melkgard refuses the Winter Crown.

| Source | Change |
| --- | --- |
| Monthly while Coldor's reach ≥ 40 | −0.3 |
| Monthly while Coldor is at war outside the Cold Lands | +0.3 |
| Monthly while Melkgard is fed by Coldor in a winter (spirit `zin_cold_bread_from_fandanar`) | −0.5 |
| Coldor's marriage offer accepted / refused | −15 / +5 |
| A Winter Charter offered (accepted or not) | −5 |
| The March Forts border war: Coldor wins / Melkgard wins | −25 / +15 |
| Focus effects | see the Coldor tree |

| Defiance | Effect |
| --- | --- |
| ≤ 30 | Melkgard may accept the Winter Charter (`zin_cold.30`) and join the Accord |
| 31–79 | the usual rivalry |
| ≥ 80 | Melkgard courts its neighbours: every clan realm bordering Melkgard loses 0.5 lean a month; after 1 Thaw 1751 Melkgard's AI may start the March Forts border war itself (`zin_cold.31`, mean time 365 days) |

**The Accord's reach** `zin_cold_accord_reach` (Coldor, 0–100), recomputed monthly by `zin_cold_update_reach`:

- For each Cold Lands state (`zin_is_region_cold_lands`) not owned by Coldor and not Mp'E: weight 1 if controlled by a Kept Fire member, 1.5 if controlled by Coldor or a Coldor subject.
- Reach = min(100, 100 × total weight ÷ 150). At start Horidor's 15 states give about 10.

Dynamic modifier `zin_cold_reach_mod` on Coldor: `political_power_gain` = reach ÷ 400 (up to +0.25), `winter_attrition_factor` = −reach ÷ 500 (to −0.20).

| Reach | Unlocks |
| ---: | --- |
| 25 | Coldor's focus *The Frozen Crown* |
| 40 | Decision *Offer the Crown's Protection* (subjecthood) |
| 60 | Coldor's focus *One Banner of the Ice* |

**Three ways to settle Melkgard** (Coldor's tree; route flags on Coldor):

| Way | Flag | Means | Ends with |
| --- | --- | --- | --- |
| **The Open Hand** | `zin_cold_open_hand` | Marriage, charter, bread in hard winters | Melkgard swears to the Accord (`zin_cold_isengard_sworn`) |
| **The Iron Hand** (historical) | `zin_cold_iron_hand` | The March Forts border war, then pressure | Melkgard swears, or stays defiant and humbled |
| **Melkgard Must Kneel** | `zin_cold_conquest` | Full war for a puppet (only from the Iron Hand, late) | Melkgard a Coldor subject |

**The March Forts** (`zin_cold_start_march_war`): a border war (`start_border_war`) between the Coldor and Melkgard states with `zin_is_site_isengard_march`; `change_state_after_war = no`; minimum 45 days; combat width 80; 4 provinces a side. Needs `zin_cold_march_war_allowed`: after 1 Thaw 1751 (`zin_cold_date_march_open`) and (`zin_gathering_dark` ≥ 15 or Melkgard's defiance ≥ 80), or, under the historical rule, after 1 Thaw 1752 (`zin_cold_date_march_historical`). Win and loss go through `zin_cold_end_march_war`: defiance −25 or +15; winner war support +5 %; the loser stability −5 %; news `zin_cold.32`.

**Melkgard swears** (`zin_cold_isengard_swears`): Melkgard joins the Kept Fire faction (`add_to_faction`); flag `zin_cold_isengard_sworn`; `zin_opinion_cold_rivalry` removed both ways and `zin_cold_accord_kin` (+15) added; Melkgard gets `zin_cold_sworn_to_the_accord` (proposed: Melkgard keeps its warlord and its forts; the Accord is a league, not a crown). If Melkgard is a player, it is asked (`zin_cold.30`); the AI accepts at defiance ≤ 30. On the Open Hand, `zin_cold.30` comes from Coldor's focus *A Charter for Melkgard*. On the Iron Hand, `zin_cold_monthly` fires it once when the March Forts have been fought and defiance first falls to 30 or below (the charter offered at the sword's point).

**Melkgard Must Kneel**: Coldor's war focus creates a `puppet_wargoal_focus` war goal on Melkgard and declares war. Needs `zin_cold_iron_hand`, the March Forts fought, defiance > 30, and (`zin_gathering_dark` ≥ 30 or `zin_war_of_last_crowns`). Never on the historical path. Declaring that war gives Coldor the Glo spec's `zin_glo_conqueror` (its `on_declare_war` rule), so a conquering Coldor can never be a worthy claimant of Glo. The March Forts border war is not a declared war and does not.

### 2. The tribes and the winter moots

`zin_cold_lean` (every Cold Lands country except Coldor, Melkgard and Yeldenne; −100 Melkgard … +100 Fandanar).

| Country | Start lean | Note |
| --- | ---: | --- |
| Horidor | 60 | Accord member |
| Holdon | 10 | Coast kingdom; trades with Coldor's ports |
| Wonderland | 5 | |
| Fearno | 0 | The largest free realm (25 states); proud |
| Vindael | −5 | Maritime republic; rival of Coldor's ports |
| Yeti Lands, Titanos | 0 | The old peoples; see section 4 |
| Clan realms bordering Melkgard (generated from adjacency) | −20 | |
| every other clan realm | 5 | |

**Sources:** Accord decisions (below), the winter (section 3), focuses, Melkgard's counter-decisions, and the yearly moot.

**The Winter Moot** (proposed). On 1 Deepwinter each year the hidden event `zin_cold.20` settles the winter's debts: every clan realm fed by Coldor this winter (country flag `zin_cold_fed_by_fandanar`) gains +5 lean; every one fed by Melkgard (`zin_cold_fed_by_isengard`) loses 5; the flags are cleared. Coldor and Melkgard get the summary `zin_cold.21` *The Winter Moot*.

**Accord decisions** (category `zin_cold_accord`, Coldor; opened by the tree's *Envoys to the Steadings*; targets: Cold Lands countries with `zin_cold_lean`, not at war with Coldor):

| Key | Requires | Cost | Effect | Cooldown |
| --- | --- | --- | --- | --- |
| `zin_cold_send_envoys` | — | 25 PP (15 PP with the Coldor tree's flag `zin_coldor_cheap_envoys`, *Steading Charters*) | lean +10 | 120 days per target |
| `zin_cold_feed_the_steadings` | `zin_cold_winter_is_hard` | 50 PP (25 with `zin_cold_winter_stores`) | lean +15; target stability +3 %; flag `zin_cold_fed_by_fandanar` | once per target per winter |
| `zin_cold_invite_to_accord` | lean ≥ 50; target not in a faction; focus *Open the Accord* | 25 PP | `zin_cold.40` | 180 days per target |
| `zin_cold_offer_protection` | lean ≥ 80; reach ≥ 40 | 100 PP | `zin_cold.41` | 365 days per target |
| `zin_cold_bread_for_isengard` | `zin_cold_winter_is_hard`; Coldor on the Open Hand | 75 PP | Melkgard gets `zin_cold_bread_from_fandanar` (90 days) | once per winter |

**Melkgard's counter** (category `zin_cold_isengard`, Melkgard only): `zin_cold_winter_gifts` (25 PP, target lean −10, 120 days per target) and `zin_cold_isengard_feeds` (while `zin_cold_winter_is_hard`, 50 PP, lean −15, flag `zin_cold_fed_by_isengard`). The AI uses them on its neighbours.

`zin_cold.40` *An Invitation from Fandanar*: join the Accord (AI chance = lean) or decline (lean −10). `zin_cold.41` *The Crown's Protection*: accept (Coldor `puppet`s the target; AI chance = lean − 40, ×2 if the target is at war) or refuse (lean −20).

### 3. The Long Winters

`zin_cold_winter` (global, 0 mild, 1 hard, 2 bitter) is set each year on 1 Mistfall by the hidden `zin_cold.10` (weights 40 / 40 / 20) and announced by `zin_cold.11` to every Cold Lands country. The startup event schedules `zin_cold.10` for 1 Mistfall 4A 1748 (245 days after the start) and `zin_cold.20` for 1 Deepwinter 4A 1749 (306 days); each schedules itself again 365 days later (the engine year has no leap days). `zin_cold.10` sets the global flag `zin_cold_winter_season`; the hidden `zin_cold.13` *The Thaw*, 120 days later on 1 Thaw, clears it and removes the winter modifier. Under `zin_rule_historical_path` the winters follow a fixed list so test runs repeat: 1748 hard, 1749 mild, 1750 hard, 1751 bitter, 1752 hard, 1753 mild, 1754 hard, 1755 bitter, 1756 hard, 1757 mild, 1758 hard, 1759 mild (proposed).

While `zin_cold_winter_season` is set (1 Mistfall to 1 Thaw) every Cold Lands country carries dynamic modifier `zin_cold_winter_mod`:

| Winter | `winter_attrition_factor` | `stability_factor` | `monthly_population` |
| --- | ---: | ---: | ---: |
| Mild | 0 | 0 | 0 |
| Hard | +0.10 | −0.02 | −0.05 |
| Bitter | +0.25 | −0.05 | −0.10 |

A country with `zin_cold_winter_stores` (Coldor's focus, or a regional tree's equivalent) takes half. These stack with the economy spec's permanent `zin_econ_cold_lands` ("The Long Winters").

**Raiders from the Snow.** In a bitter winter, `zin_cold.12` fires to Coldor and to Melkgard (mean time 60 days): a hungry clan raids the steadings. Options: pay them off (−25 PP); punish them (army experience +5; that clan's lean −10 toward the punisher); feed them (−25 PP; lean +10 toward the feeder; sets the fed flag).

### 4. The Yeti Lands and Titanos

The yeti and the ice giants are old peoples who answer to no crown. Their nature and rank are open in the vault, and the text never calls them Great Folk or Common Folk.

Coldor holds two pact levels, `zin_cold_yeti_pact` and `zin_cold_giant_pact` (0–3). Level 1 needs the people's own answer to Coldor's envoys (`zin_cold.51` for the Yeti Lands, `zin_cold.52` for Titanos); levels 2 and 3 come from Coldor's focuses once level 1 stands:

| Level | Name (proposed) | Effect |
| ---: | --- | --- |
| 1 | The Hunting Truce / The Giants' Toll | Non-aggression pact between Coldor and that people's realm; lean +10 |
| 2 | Trackers in the Snow / Giants on the Passes | Coldor's tree spirits unlock (*Yeti Trackers*, *Giant Levies*) |
| 3 | Hearth and Height | That realm joins any defensive war in which an outsider invades a Cold Lands state of Coldor (`zin_cold.50`, AI accepts); it does not join a faction and stays independent |

The answering event lets the people accept (level 1; AI chance 60 + lean ÷ 2) or refuse (level stays 0; lean −5). A refused offer can be repeated after 180 days through decision `zin_cold_renew_old_pact`. The two peoples' regional trees steer the answer through flags this spec reads: `zin_regional_yeti_lands_open_to_truce` doubles the AI chance of accepting `zin_cold.51` and `zin_regional_titanos_open_to_pacts` that of `zin_cold.52`; `zin_regional_yeti_lands_apart` and `zin_regional_titanos_apart` set the AI chance to 0 and make `zin_cold_renew_old_pact` unavailable against that people ([regional Cold Lands](../05_focus_trees/regional/cold_lands.md)).

### 5. The far north-west

The far north-west is a list of Cold Lands states, `zin_is_region_far_northwest` (generated by the map step: the states west and north of a line drawn by the owner or, if none, the 12 Cold Lands states farthest from Fandanar on the north-west edge; proposed). It contains `zin_is_site_einar_ice` (key sites; a remote state, not a capital).

At the start it is only a cold edge of the map. Its states carry state modifier `zin_cold_far_ice` (`local_supplies` −0.30, `attrition` 0.10; proposed). Nothing in its names, modifiers or events hints at a sleeper.

**Charting the far ice.** Coldor's focus *Beyond the Last Steading* sets `zin_cold_far_ice_charted`: −50 % on `zin_cold_far_ice` for Coldor's armies (through a country modifier on Coldor, not the state), lean +5 on every clan realm with a far north-west state.

**When Einar wakes** (`zin_einar_awake`, journey stage 1), the Cold Lands give the journey three hooks. The journey stays the owner of every stage event.

| Hook | Who | What |
| --- | --- | --- |
| The ice host's lean | the owner of `zin_is_site_einar_ice` | When it nurses him (journey event 10, "Nurse the stranger"), Coldor's tree may later send provisions (*Provisions for the Stranger*): Coldor regard +10, the host lean +10 toward Fandanar |
| The wardens' option | Coldor | With `zin_cold_far_ice_charted`, journey event 11 *Talk of a Man from the Ice* gains a fourth option for Coldor: **Send the wardens to watch over him**: regard +10, renown +2, no delay. Historical AI: "Ignore northern tales" (journey) |
| The Neck Road | Coldor and Gunwyn | If `zin_cold_neck_road` is set when the journey's *The Traders' Road South* fires, its "Give him provisions" option also adds lean +5 toward Fandanar for the host (the traders carry Coldor's goods) |

Coldor's tree branch about these hooks opens on `zin_einar_awake` through `available` (decision E4: `allow_branch` holds only start-fixed conditions). The journey owns events 10, 11 and 12; the wardens' option and the Neck Road addition are hooks the journey adds to its own events, with the effects written here (`zin_cold_send_wardens`, `zin_cold_reward_ice_host`). The option text calls the stranger "the man from the ice" (D4).

### 6. Mp'E and the silent castle

Yeldenne is one state, Mp'E, ruled by Horos ([Yeldenne and Glo](yeldenne_and_glo.md)). This spec only sets how the Cold Lands around it behave.

- **The approach.** `zin_is_region_mpe_approach` (states adjacent to Mp'E) and `zin_is_site_yeldenne_landing` (the coastal state nearest Mp'E; the journey spec asks for this row) are generated sites.
- **Respecting the hall.** Coldor's focus *Leave the Hall in Peace* sets `zin_cold_hall_respected`: non-aggression pact with Yeldenne; opinion `zin_cold_hall_friend` (+20) both ways. Hook for the Glo spec's decision `zin_glo_petition_horos`: a Dominion petitioner with `zin_cold_hall_respected` gets the Light answer (refused as a friend), not the rebuke.
- **Guides.** Coldor's focus *Guides of the Snow* sets `zin_cold_guides_north`. It counts as one more guide term (−1) in the journey's ambush formula when Coldor owns `zin_is_site_yeldenne_landing`, leads the owner's faction, or is the owner's overlord. The historical strength is 4 (the journey's base 5, one betrayed port, the elven crew, Yeldenne's coast watch) plus the Afrit spec's terms (N9). So that the canonical "none survive" holds, Coldor's AI never takes *Guides of the Snow* under the historical rule; a human Coldor that does makes a divergence.
- **Watch fires.** Coldor's focus *Watch-Fires of the North* sets `zin_cold_watch_fires`. While Afrit's party waits at the approach (the Afrit spec's `zin_afrit_at_yeldenne` is set and `zin_horos_dead` is not), Coldor gets `zin_cold.60` *Strangers in the Snow* once: a party of temple pilgrims with too many swords, camped on the northern coast. **Warn the castle** (sets the Glo spec's `zin_yeldenne_forewarned`; opinion `zin_cold_temple_swords` (−10) of Coldor toward the Aenor realm holding Parim) or **Keep out of it** (historical; AI always under the historical rule). The text never names the party's master.
- **A guard outside the hall.** Coldor's focus *Stand Guard Outside the Hall* fires `zin_cold.61` to Yeldenne: accept (Coldor guarantees Yeldenne; `zin_yeldenne_add_wards` +5; Coldor gets `zin_cold_hall_guard`) or refuse. Horos's AI accepts if Coldor has `zin_cold_hall_respected` and has never petitioned for Glo; the guard never enters the hall.
- **After the hall.** When `zin_horos_dead` is set, Coldor's branch *The Empty Hall* becomes available. If Glo is sealed (`zin_glo_sealed`), Coldor may keep a watch on the hall (guarantee the Warden of Mp'E; wards cannot change after Horos's death in the Glo spec, so this is only a guarantee and opinion). Coldor can never take Glo: it is not a worthy-claimant system here, and the Glo spec's rules apply unchanged.

### 7. The western ports and the Neck Road

**The Neck Road** (proposed name) is the land road over the broad neck between the Cold Lands and the West Lands (`zin_is_site_neck_road` states). Gunwyn's focus *The Neck Road* fires `zin_cold.70` to Coldor: **Open the road** (global flag `zin_cold_neck_road`; Coldor and Gunwyn get `zin_cold_neck_road_trade` for 730 days; AI yes) or **Keep it closed** (Gunwyn opinion −10).

**Timber for the West.** Coldor's focus *Timber for the West* sets `zin_cold_timber_market` and opens decision `zin_cold_sell_timber_west` (Coldor; needs the West's Ford Council sitting, the global flag `zin_west_council`, or a western route chosen, any `zin_west_route_*` flag ([western crossing](western_crossing.md)); 180-day cooldown) runs `zin_cold_sell_timber`: Coldor +40 PP; `zin_west_add_fleet` 5. On the historical path Coldor sells twice: the AI takes the decision once on or after 1 Thaw 4A 1753 (`zin_cold_date_timber_1`) and once on or after 1 Thaw 4A 1754 (`zin_cold_date_timber_2`) (proposed).

**Vindael.** The maritime republic competes with Coldor's ports. Coldor's focus *The Vindael Question* fires `zin_cold.71` to Vindael: **A Harbour Compact** (both get `zin_cold_harbour_compact`; Vindael lean +20) or **Refuse Fandanar's terms** (lean −10). The AI accepts at lean ≥ 0, and always refuses when Vindael has the regional tree's flag `zin_regional_windwaith_free_harbours` (*Free Harbours*). If Vindael already has `zin_cold_harbour_compact` (its own tree's *A Harbour Compact*), the event does nothing.

### 8. The Cold Lands in the War of the Last Crowns

The vault says nothing about the Cold Lands in the final war. This spec offers three courses for Coldor through its tree (*The World Beyond the Ice*, opened by `zin_war_of_last_crowns` or `zin_western_crossing`). None is history.

| Course | Flag on Coldor | Means |
| --- | --- | --- |
| **The Cold Lands Stand Apart** (historical proposal) | `zin_cold_route_apart` | No foreign war; the Accord holds the Cold Lands; trade continues |
| **Timber and Ships for the West** | `zin_cold_route_crossing` | More timber sales; optionally *A Share of the Plunder*: global flag `zin_cold_joins_crossing`, Coldor joins the Western Crossing faction (joining rule in the western spec) and its war |
| **The White Companies** | `zin_cold_route_companies` | Coldor joins the Golden Cause and, after `zin_einar_returned`, Einar's coalition; `zin_cold_sail_white_companies` lands three divisions in a friendly Middle Lands port |

`zin_cold_sail_white_companies`: Coldor pays 30,000 manpower and 3,000 infantry equipment (the warfare spec's men's infantry equipment; vanilla `infantry_equipment` until that phase); three divisions of template "White Company" (`zin_cold_white_company`) are created in the coastal state controlled by the Host of Einar (or the Aenor realm in the coalition) nearest the West; Coldor joins the coalition through `zin_einar_join_coalition`; regard +15. Joining does not make Coldor a subject (established for the coalition). The effect defines the template with the `division_template` effect the first time it runs, with the warfare spec's composition (6 men's line infantry, 2 archers, 1 cavalry; scouts, healers, quartermasters; [03_gameplay/01_warfare.md](../03_gameplay/01_warfare.md) §4.9a); until the warfare phase, nine vanilla `infantry` battalions. The 3,000 equipment Coldor pays is the warfare spec's `zin_arms_equipment`.

If the map gives any Cold Lands country a coast on the Kusmeel, it is on the Zol spec's rumour list; this spec adds nothing for Zol.

### 9. The historical path

| Date (proposed) | Event |
| --- | --- |
| 1 Thaw 4A 1748 | The War of the Runaways burns between Coldor's side and Melkgard's (owner answer 26); otherwise peace. Defiance 70; reach about 10; Horidor in the Accord. The winter of 1748 is hard. |
| Ironfrost 4A 1749 | Einar wakes in the far north-west (journey). The ice host nurses him. Coldor and Melkgard hear talk of a man from the ice and ignore it. |
| Emberleaf 4A 1749 | Western traders take him south over the neck (journey stage 2). Gunwyn and Coldor open the Neck Road about this time. |
| 4A 1749–1751 | The Accord courts the clans; Coldor feeds the steadings in the hard winter of 1750 and the bitter winter of 1751. |
| 4A 1752 | The March Forts: a border war with Melkgard. Its result sets Melkgard's defiance. |
| 4A 1753 | Einar lands near Mp'E; the ambush; the hall (journey, Glo spec). Coldor stays out. Coldor sells timber to the West. |
| 4A 1754 | A second timber sale; the old pacts with the yeti and the giants reach level 2. |
| 4A 1755 | The War of the Last Crowns: the Cold Lands stand apart. |
| 4A 1756–1760 | Melkgard swears if its defiance has fallen to 30; otherwise the rivalry goes on. At the coronation, Coldor's *The North Remembers*. |

### 10. The holds: Coldor, the north of exile (K115)

**Acceptance basis.** Owner decision K115 (9 November 2026) and the owner's answers of the same day to the seven questions of [the design addendum](../../plans/coldor_long_ice/addendum_01.md), relayed by the lead: Coldor's crown runs the holds through an Exile Compact with each southern crown, paid in a bread-price of grain per convict, since about 4A 1200. Every realm of men south of the Long Ice sends its lawbreakers north, over the bridges from the West Lands and the south bank and by sea to Alorio at a higher cost from farther away. The sentence is labour for a term, life for the gravest crimes, and exile for life. The freed stay in the north and children born there are free. The names are the Given, the holds (Coldic *dravholt*), the Last Bridge, the Humless and the First, Deep and Rotten Ice. The Given may rise and hold a camp as a realm, rarely and never on the historical path. The mechanics and numbers below are accepted design within that scope and remain tunable. Implementation: `tools/content/modules/mech_long_ice.mjs` with data `tools/content/data/mech_long_ice.json`.

**What the holds are.** The Given are the condemned of the southern realms of men, given to the ice over the Last Bridge. They work Coldor's mine-, timber- and road-holds under the tally-guards. The text never uses the real vocabulary of any camp system and the banned-word list enforces it.

**State.** On Coldor: `zin_holds_given` (thousands, start 80), `zin_holds_temper` (0 to 100, start 35, never below `zin_holds_temper_floor`), `zin_holds_companies` (tally-guard companies, start 8), `zin_holds_forts`, `zin_holds_dissent`, the year's tallies `zin_holds_dead_year`, `zin_holds_run_year`, `zin_holds_freed_year`, `zin_holds_sent_year`, and the derived `zin_holds_guard` (guards per ten Given: companies × 10 + forts, over the Given), `zin_holds_share` (Given per hold). The holds are a global array `global.zin_holds_states` of at most 8 states, each with a kind flag (`zin_holds_mine`, `zin_holds_timber`, `zin_holds_road`) and `zin_holds_labour`. Coldor starts with one hold of each kind in the builder's best candidate states.

**Each month** (Coldor's step, `zin_holds_monthly`, from the Cold Lands runner): deaths are a share of the Given (0.4 per cent), raised in the winter season (×1.2, ×1.8, ×2.8 by severity), by the Iron Tally (×1.3) and by road labour, and lowered by the Right of the Fire (×0.6) and open granaries (×0.5). Escapes are 0.2 per cent of the Given scaled by temper over 50 and divided by the guard, three times higher while the Long Ice is frozen, lower with *A Watch on the North Bank* and bounties. While the river is frozen the run go into the runners pool `global.zin_long_ice_runners` that feeds the crossings (section 11). Releases are 0.5 per cent (×2 on the Right of the Fire, ×0.5 on the Iron Tally, ×3 with *Free Men of the North*): the freed give Coldor manpower and a hold state population. Coldor's own courts and the clans' outlaws add 0.3 thousand. Temper drifts down by 0.6 a month and rises with the month's dead, a hard or bitter winter, the Iron Tally, a year without the bread-price and the dissenters sent north. The road-holds accrue road progress and build infrastructure in the road candidates toward the river.

**Output and cost** (dynamic modifier `zin_holds_mod` on Coldor, `zin_holds_mine_mod` on each hold state): a mine-hold's `local_resources_factor` rises with its labour to +0.5. Timber labour gives `industrial_capacity_dockyard` to +0.15. The Given lower `consumer_goods_factor` to −0.05. Temper above 30 costs stability to −0.08. The Hold Market's labour contracts give political power to +0.15. *Free Men of the North* halves the dockyard and removes the consumer-goods saving. At the Thaw Coldor reads the tally of the Long Dark (`zin_holds.2`).

**Decisions of the holds** (category `zin_holds`, Coldor): *Raise a Mine-Hold*, *Raise a Timber-Hold*, *Raise a Road-Hold* (opened by the tree's three hold focuses), *Raise Tally-Guard Companies* (3,000 men and 300 arms for two companies), *Bounties on the Ice*, *Open the Granaries to the Holds* (hard or bitter winter), *The Right of the Fire* (five thousand Given freed early), *Make an Example* (after a rising: temper down, its floor up, Light realms' opinion down), *Sink a New Shaft* (permanent iron for three thousand dead), *Fortify the Holds*, and the gated *The Price of the Dead* (the tree's dark focus opens it, and the focus itself needs Shadow above 29 per cent or the robed buyers heard: after a Long Dark of more than six thousand dead the buyers come once to the holds' gates, `zin_holds.11`, and hearing them sets `zin_holds_necromancer_came`, which the historical AI never does. The decision gives political power, and a chance that the sale comes to light, `zin_holds.6` *The Pyres Are Cold*).

**The Sentence North** (category `zin_sentence_north`, realms of men with the Compact, `zin_holds_may_send`): *Empty the Gaols North* (below half stability: two per cent of maximum manpower, half a thousand to eight thousand, sent north, with stability up, a little war support down and the bread-price paid, at 60 political power by sea instead of 25), *Clear the Outlaw Roads* (after a raid from the ice), *Send the Dissenters North* (every opposition party above a quarter cut by eight points, the same ideology seeded in Coldor, a year later the families' grief), and *Buy Back the Condemned* (at war: three thousand men back as levies in chains). Every sender's Given arrive through `zin_holds_receive`, which keeps the bread-price spirit `zin_holds_southern_grain` on Coldor. At the start every realm of men south of the river holds the Compact, and a new realm is offered it by `zin_holds.7` (Coldor's focus *Compact with the South*).

**The iron share** (owner, 9 November 2026, relayed by the lead: "the southern realms should then get a share of the iron in coldor, so they claim the iron to them, so the resources go them, among other resources"). A Compact realm earns the resource rights (`give_resource_rights`) to one hold state for every six thousand it has given to the ice (`zin_holds_sent_k`, seeded at the start from each realm's people as what it sent since the first Compact). At the start and at every Thaw, `zin_holds_assign_rights` gives each hold without a holder to the sender with the largest unclaimed share: mine-holds first, iron only, then the other holds with every resource. The holder is told by `zin_holds.10` *The Iron of the Holds*, and the senders' AI weighs the iron it is owed when it empties its gaols. Coldor keeps the labour and the stability cost while the iron goes south. On the Right of the Fire, *End the Iron Share* takes every right back (`remove_resource_rights`), angers each holder and ends the bread-price. On the Hold Market, *Price the Iron Share* leaves the rights in place and makes every held hold pay Coldor 15 political power at each Thaw. A hold lost to the Free Holds gives its rights back.

**Risings.** Above temper 55 the holds stir (`zin_holds.3`, once a year). Above 70 with the guard below 0.8, each month a hold may rise (chance 1.5 per point above 70), and `zin_holds.4` offers to break it, treat with it or let it burn. The rare variant, the Free Holds, is the fourth answer: open only off the historical path, with temper above 90, guard below 0.4 and dissent above 5, it makes the hold a dynamic country of the Given (cosmetic tag `zin_cosmetic_free_holds`, Wild) at war with Coldor (`zin_holds.8`). It stays closed (`free_holds_ready` false in the data) until the Free Holds' flag and the cosmetic colour row exist.

### 11. The Long Ice crossings (K113)

**Acceptance basis.** Owner decision K113 (9 November 2026): the Long Ice is one great river along the old Coldor Channel into the central sea, the yetis live north of it, many guarded bridges, dams and main roads cross it and are rarely raided except when the ice period begins, the southern realms hold forts along it, and some northern men are allied with the south and fight the yetis. The crossers (the Humless, runners, outlaw clans, ice trolls) and the Bank Oath allies are the owner's accepted answer 5. Implementation: the same module.

**The banks.** The builder resolves the river's banks from its course (`CLOSED_WATERS` in `tools/content/geography/drawing_surface.mjs`) on the map in the mod: south-bank and north-bank states by sector (west, middle, east thirds), two crossings per sector (the south-bank states with the most infrastructure), the first of each sector with a dam. The data file's `overrides` replace any of these with the key-sites rows the map lane writes in M12. Startup writes them as state flags (`zin_long_ice_south`, `zin_long_ice_north`, `zin_long_ice_crossing`, `zin_long_ice_dam`, `zin_long_ice_sector_<w|m|e>`) and global arrays, and every loop walks only these arrays (perils D-06: no every-country hook, no `every_state`).

**The season.** A day after 1 Mistfall, with the winter rolled, `zin_long_ice.2` sets the freeze after 70, 40 or 20 days (mild, hard, bitter), the Rotten Ice 20 days before the Thaw and the Humless' hunger (1, 2 or 4, lowered by Coldor's yeti pact, the lost clans sung home and last winter's punitive raids). The freeze (`zin_long_ice.3`) closes the west always and the middle and east in a hard or bitter winter, opens the First Ice for 25 days and tells every realm of both banks (`zin_long_ice.10`). Waves (`zin_long_ice.4`) come every 10 days in the First Ice and every 18 after. The Rotten Ice (`zin_long_ice.5`) ends the waves, and the Thaw (`zin_long_ice.6`) clears every flag, sends the holders' summaries (`zin_long_ice.17`), counts down the Bank Oaths and rolls the open-season raids.

**A wave.** In each frozen, undammed sector the strength is the winter's (3, 6, 10) plus the sector's hunger, half a point per thousand runners taken from the pool, two for ice trolls in a bitter winter and two for each north-bank realm riding south, minus two and a half for each sworn oath-clan. If the oath-clans take it all, a clan fights alone (`zin_long_ice.14`). Otherwise the wave strikes one state: a crossing in the First Ice, any south-bank state after. Its defence is one per fort level, two and a half for a division standing in it, two for manned forts, two for the bridge guard at a crossing and three for the doubled watch in the First Ice. A held wave teaches the holder's army and caught runners come to its forts (`zin_long_ice.13`). A broken one costs people, roads and arms (`zin_long_ice.11`), or strikes the bridge (`zin_long_ice.12`). Two breaches in a bitter winter make the news (`zin_long_ice.15`).

**The open season.** At the Thaw every crossing rolls a raid for the open season ahead: 4 in 100, half a point with the bridge guard, four times as likely when its owner is at war and no division stands there (`zin_long_ice.18`).

**The Long Ice Watch** (category `zin_long_ice_watch`, realms with a south-bank state): *Man the Ice-Forts*, *Raise an Ice-Fort*, *Keep the Bridge Guard* and *Lift the Bridge Guard* (the idea `zin_long_ice_bridge_guard`: political power and conscription upkeep), *Double the Bridge Watch* (First Ice), *Reinforce the Crossings* (after a strike), *Swear the Bank-Riders* (targets the north-bank owners at the start: a Bank Oath for three winters, `zin_long_ice.19`), *Open the Dams* (hard or bitter, the Deep Ice: the sector's crossing ends for the winter, both banks flood, the north bank's oaths break), *Carry the War over the Ice* (after a strike: next winter's hunger falls in that sector, `zin_long_ice.21`), *Break the Bridge* and *Break the Dam* (only at war with a north-bank realm: the crossing's supply and attrition worsen) and *Rebuild the Crossing* (at peace). No decision starts a war, so the peace gates stand.

*Raise an Ice-Fort* and *Reinforce the Crossings* build in the crossing's bank province (the state variable `zin_long_ice_bank_province`). Their condition is the state trigger `zin_long_ice_bank_has_fort_room`, which names each crossing's state and bank province, because a bunker is a province building and `free_building_slots` needs `province` for it (installed triggers documentation).

**The north bank** (category `zin_long_ice_north`): *Ride South on the Ice* (a Dominion or Wild north-bank realm without an oath, while frozen) and, for the Yeti Lands, *Sing the Lost Home*.

**Links.** Coldor's escapes feed the runners, so a hard Tally fills the crossings. A troll winter is read as a bitter winter until the perils core gives its own flag, and breaches seed no perils lair until that core exists (a recorded dependency). The Coldor tree's *The Coast Towns* raises the oath-clans' lean (`zin_long_ice_lean_oath_clans`).

### Peace gates

| Action | Earliest |
| --- | --- |
| The March Forts border war | after 1 Thaw 1751 and (`zin_gathering_dark` ≥ 15 or defiance ≥ 80) |
| Melkgard Must Kneel (full war) | Iron Hand, March Forts fought, (`zin_gathering_dark` ≥ 30 or `zin_war_of_last_crowns`) |
| Protection offers (subjects) | reach ≥ 40 |
| A Share of the Plunder | `zin_western_crossing` |
| The White Companies sail | `zin_war_of_last_crowns` (Golden Cause), `zin_einar_returned` (coalition) |

## Implementation

### Builder

A new content builder module, `tools/content/modules/mech_cold_lands.mjs`, writes every file below from the data file `tools/content/data/mechanics/cold_lands.json` (start leans by country name, the historical winter list, pact names, the decision table, dates and text keys) and is called from `tools/content/build.mjs`. It resolves names to tags with `tools/content/data/countries.json` (the 31 Cold Lands countries carry `"scan": "Cold Lands"` there) and fails the build if a named country is missing. The clan realms bordering Melkgard are read from the map adjacency at build time. Everything goes through the one transaction of `tools/content/apply.mts`; no game file is hand-edited.

**Arguments** (decision E1). Scripted effects take no parameters in 1.19.3: a call such as `zin_cold_add_lean` (`value`) compiles to the temporary variable `zin_arg_value` set just before the call; `zin_cold_end_march_war` (`winner`) uses the code 1 Coldor, 2 Melkgard; `zin_cold_feed` (`target`) and `zin_cold_reward_ice_host` keep their country in `zin_arg_target`.

**Start spirit and layouts.** The startup event `zin_cold.1` adds the Coldor tree's start spirit `zin_coldor_ports_against_interior` to Coldor (country histories come from the politics step; [Coldor tree](../05_focus_trees/major/coldor.md)). After its other work, `zin_cold_monthly` runs `mark_focus_tree_layout_dirty` for every Cold Lands country (decision E4), so tree branches that read this spec's variables refresh.

Rows supplied to shared files: the rule `zin_rule_cold_isengard` in the foundation's `common/game_rules/zin_game_rules.txt` ([00_foundation/05_defines_and_rules.md](../00_foundation/05_defines_and_rules.md)); the site rows below, which the key sites table already carries (`tools/content/data/sites.json`, written by `tools/content/modules/sites.mjs`); the start opinion `zin_opinion_cold_rivalry` in the start-situation opinions.

### Files

Sections 10 and 11 are written by their own module, `tools/content/modules/mech_long_ice.mjs` (data `tools/content/data/mech_long_ice.json`, tests `tools/content/mech_long_ice.test.mjs`): `common/scripted_effects/zin_long_ice.txt`, `common/scripted_triggers/zin_long_ice.txt`, `common/ideas/zin_long_ice.txt`, `common/dynamic_modifiers/zin_long_ice.txt`, `common/opinion_modifiers/zin_long_ice.txt`, `common/decisions/zin_long_ice.txt` with its categories, `events/zin_holds.txt`, `events/zin_long_ice.txt`, `common/on_actions/zin_long_ice.txt` (`on_startup` and the Cold Lands tags' `on_monthly_<TAG>`) and `localisation/english/zin_long_ice_l_english.yml`. The mechanic note with its icon list is [docs/long_ice_and_holds.md](../../long_ice_and_holds.md).

| Path | Content |
| --- | --- |
| `common/scripted_effects/zin_cold.txt` | Effects below |
| `common/scripted_triggers/zin_cold.txt` | Triggers below |
| `common/ideas/zin_cold.txt` | Mechanic spirits |
| `common/dynamic_modifiers/zin_cold.txt` | `zin_cold_reach_mod`, `zin_cold_winter_mod`, `zin_cold_far_ice` (state) |
| `common/opinion_modifiers/zin_cold.txt` | Opinion modifiers below |
| `common/decisions/categories/zin_cold.txt`, `common/decisions/zin_cold.txt` | Categories `zin_cold_accord`, `zin_cold_isengard`, `zin_cold_trade` |
| `events/zin_cold.txt` | Namespace `zin_cold` (mechanic-owned; may use `trigger` and `mean_time_to_happen`) |
| `common/on_actions/zin_cold.txt` | `on_startup` → `zin_cold.1`; `on_monthly` → `zin_cold_monthly` on Coldor (or, if Coldor is gone, the Cold Lands country with the most states, the anchor of the yearly events) |
| `localisation/english/zin_cold_l_english.yml` | All text |

### Dates

Standard-pace engine dates; the module writes each as a scripted trigger with the three pace-shifted date sets of `zin_rule_story_pace`, as the historical path spec does.

| Trigger | Standard date |
| --- | --- |
| `zin_cold_date_march_open` | 1751.3.1 |
| `zin_cold_date_march_historical` | 1752.3.1 |
| `zin_cold_date_timber_1` | 1753.3.1 |
| `zin_cold_date_timber_2` | 1754.3.1 |

The yearly winter and moot events keep their calendar days: they are seasons, not story dates.

### Variables

| Variable | Scope | Range | Start | Meaning |
| --- | --- | --- | --- | --- |
| `zin_cold_isengard_defiance` | Melkgard | 0–100 | 70 | Melkgard's refusal of the Winter Crown |
| `zin_cold_accord_reach` | Coldor | 0–100 | computed | The Accord's hold on the Cold Lands |
| `zin_cold_lean` | Cold Lands countries (not Coldor, Melkgard, Yeldenne) | −100–100 | table | Lean to Fandanar (+) or Melkgard (−) |
| `zin_cold_winter` | global | 0–2 | rolled | This winter's severity |
| `zin_cold_yeti_pact`, `zin_cold_giant_pact` | Coldor | 0–3 | 0 | The old pacts |
| `zin_cold_reach_pp`, `zin_cold_reach_winter`, `zin_cold_winter_attr`, `zin_cold_winter_stab`, `zin_cold_winter_pop` | country | derived | — | Values for the dynamic modifiers |

### Flags

| Flag | Kind | Meaning |
| --- | --- | --- |
| `zin_cold_open_hand`, `zin_cold_iron_hand`, `zin_cold_conquest` | Coldor | Way chosen with Melkgard |
| `zin_cold_march_war_fought` | Coldor | The March Forts border war has been fought |
| `zin_cold_isengard_sworn` | global | Melkgard joined the Accord |
| `zin_cold_fed_by_fandanar`, `zin_cold_fed_by_isengard` | country, cleared each moot | Fed this winter |
| `zin_cold_winter_stores` | country | Halves the winter |
| `zin_cold_winter_season` | global | Between 1 Mistfall and 1 Thaw |
| `zin_cold_far_ice_charted` | Coldor | The far north-west charted |
| `zin_cold_hall_respected`, `zin_cold_guides_north`, `zin_cold_watch_fires` | Coldor | Mp'E hooks |
| `zin_cold_neck_road` | global | The Neck Road is open |
| `zin_cold_timber_market` | Coldor | Timber sales open |
| `zin_cold_route_apart`, `zin_cold_route_crossing`, `zin_cold_route_companies` | Coldor | Course in the final war |
| `zin_cold_joins_crossing` | global | Coldor joined the Western Crossing |

### Scripted triggers

| Trigger | Scope | True when |
| --- | --- | --- |
| `zin_cold_is_cold` | country | `has_country_flag = zin_region_cold_lands` |
| `zin_cold_is_clan_realm` | country | Cold Lands, has `zin_cold_lean`, not Coldor, Melkgard or Yeldenne. Intended to cover every lean-holding Cold Lands country, Horidor, Holdon, Fearno, Vindael, the Yeti Lands and Titanos included: the winter feeding, the moot and the lean effects reach them all, while the old peoples' pacts (section 4) and Vindael's compact are extra routes on top |
| `zin_cold_march_war_allowed` | any | section 1 |
| `zin_cold_isengard_may_swear` | any | Melkgard exists, defiance ≤ 30, not at war with Coldor |
| `zin_cold_isengard_settled` | any | `zin_cold_isengard_sworn` is set, or Melkgard is a subject of Coldor (`is_subject_of`), or Melkgard no longer exists and Coldor owns its former capital; read by Coldor's *The Cold Lands at Peace* |
| `zin_cold_winter_is_hard` | any | `zin_cold_winter` ≥ 1 and `zin_cold_winter_season` is set |
| `zin_cold_date_*` | any | Dates |
| `zin_cold_historical` | any | `zin_rule_cold_isengard` resolves to `HISTORICAL` |
| `zin_is_region_cold_lands`, `zin_is_region_far_northwest`, `zin_is_region_mpe_approach`, `zin_is_site_isengard_march`, `zin_is_site_neck_road`, `zin_is_site_fandanar`, `zin_is_site_einar_ice`, `zin_is_site_yeldenne_landing` | state | site tests generated in `common/scripted_triggers/zin_sites.txt` from the key sites table (owner: [01_map/02_key_sites.md](../01_map/02_key_sites.md)) |

### Scripted effects

| Effect | Scope | Does |
| --- | --- | --- |
| `zin_cold_add_lean` (`value`) | target country | Adds, clamps |
| `zin_cold_add_lean_all` (`value`) | any | Every clan realm |
| `zin_cold_add_defiance` (`value`) | any | Melkgard's defiance, clamps; checks the swear threshold |
| `zin_cold_update_reach` | Coldor | Section 1 |
| `zin_cold_start_march_war` | Coldor or Melkgard | The border war |
| `zin_cold_end_march_war` (`winner`) | any | Section 1 |
| `zin_cold_isengard_swears` | any | Section 1 |
| `zin_cold_add_yeti_pact`, `zin_cold_add_giant_pact` (`value`) | Coldor | Raise a pact level and apply its effect |
| `zin_cold_roll_winter` | any | Sets `zin_cold_winter` (fixed list under the historical rule) and refreshes `zin_cold_winter_mod` |
| `zin_cold_feed` (`target`) | Coldor or Melkgard | Lean, stability, fed flag |
| `zin_cold_open_neck_road` | any | Sets `zin_cold_neck_road`, trade spirits |
| `zin_cold_sell_timber` | Coldor | +40 PP; `zin_west_add_fleet` 5 |
| `zin_cold_sail_white_companies` | Coldor | Section 8 |
| `zin_cold_chart_far_ice` | Coldor | Sets `zin_cold_far_ice_charted`; lean +5 on every clan realm with a far north-west state |
| `zin_cold_reward_ice_host` (`value`) | Coldor | Lean +value toward Fandanar for the owner of `zin_is_site_einar_ice` |
| `zin_cold_send_wardens` | Coldor | The wardens' option of journey event 11: `zin_einar_add_regard` +10 on Coldor, `zin_einar_add_renown` +2, no delay |
| `zin_cold_join_crossing` | Coldor | Sets `zin_cold_joins_crossing`; adds Coldor to the Western Crossing faction and to its war on the Aenor realm |
| `zin_cold_monthly` | Coldor | Drifts, reach, dynamic values, Melkgard's counter checks |

Effects owned elsewhere and called here: `zin_west_add_fleet` ([western crossing](western_crossing.md)); `zin_einar_add_regard`, `zin_einar_add_renown`, `zin_einar_join_coalition` ([journey](einar_journey.md)); `zin_yeldenne_add_wards` ([Yeldenne and Glo](yeldenne_and_glo.md)); `zin_lost_cause_add_strength` ([diplomacy](../03_gameplay/03_diplomacy_and_factions.md)).

Engine effects used: `start_border_war`, `cancel_border_war`, `add_to_faction`, `create_wargoal`, `declare_war_on`, `add_to_war`, `create_unit`, `give_guarantee`, `diplomatic_relation`, `add_opinion_modifier`, `remove_opinion_modifier`, `add_dynamic_modifier`, `add_timed_idea`, `puppet`. Triggers: `is_neighbor_of`, `has_border_war_between`, `is_in_faction_with`, `controls_state`.

### Spirits (mechanic)

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| `zin_cold_bread_from_fandanar` | Bread from Fandanar | `stability_factor` 0.03 | Melkgard, fed by Coldor; 90 days |
| `zin_cold_sworn_to_the_accord` | Sworn to the Accord | `stability_factor` 0.05, `army_core_defence_factor` 0.05 | Melkgard swears |
| `zin_cold_neck_road_trade` | The Neck Road | `consumer_goods_factor` −0.02, `political_power_gain` 0.05 | Coldor and Gunwyn; 730 days |
| `zin_cold_harbour_compact` | The Harbour Compact | `consumer_goods_factor` −0.01, `naval_speed_factor` 0.05 | Coldor and Vindael |
| `zin_cold_hall_guard` | A Guard Outside the Hall | `political_power_gain` −0.05, `army_core_defence_factor` 0.03 | Coldor; while the guarantee stands |

### Dynamic modifiers

| Key | Modifiers |
| --- | --- |
| `zin_cold_reach_mod` | `political_power_gain` = `zin_cold_reach_pp`; `winter_attrition_factor` = `zin_cold_reach_winter` |
| `zin_cold_winter_mod` | `winter_attrition_factor` = `zin_cold_winter_attr`; `stability_factor` = `zin_cold_winter_stab`; `monthly_population` = `zin_cold_winter_pop` |
| `zin_cold_far_ice` (state) | `local_supplies` −0.30; `attrition` 0.10 |

### Opinion modifiers

| Key | Value | Notes |
| --- | ---: | --- |
| `zin_opinion_cold_rivalry` | −30 | Coldor ↔ Melkgard at start (the start spec's "Cold Rivalry"); removed when Melkgard swears |
| `zin_cold_accord_kin` | +15 | Between Accord members; added on joining |
| `zin_cold_fed_us` | +15 | Fed country → feeder; decays 1 a month |
| `zin_cold_hall_friend` | +20 | Coldor ↔ Yeldenne with `zin_cold_hall_respected` |
| `zin_cold_temple_swords` | −10 | Coldor → the Aenor realm holding Parim, after "Warn the castle"; decays 0.5 a month |

### Decisions

Categories `zin_cold_accord` and `zin_cold_isengard` as in section 2. Category `zin_cold_trade` (Coldor): `zin_cold_sell_timber_west` (section 7), `zin_cold_renew_old_pact` (section 4, 50 PP, targets the Yeti Lands or Titanos after a refusal).

### Events (namespace `zin_cold`)

| Id | Title | For | Trigger | Options (AI) |
| --- | --- | --- | --- | --- |
| .1 | (hidden) Startup | Cold Lands countries | on_startup | Variables, leans, opinions, winter roll; Coldor's start spirit `zin_coldor_ports_against_interior` |
| .10 | (hidden) The Year Turns Cold | anchor | 1 Mistfall each year | `zin_cold_roll_winter` |
| .11 | The Winter Comes (mild / hard / bitter text) | Cold Lands countries | after .10 | OK |
| .12 | Raiders from the Snow | Coldor, Melkgard | bitter winter, MTTH 60 days | Pay them off / Punish them / Feed them |
| .13 | (hidden) The Thaw | anchor | 120 days after .10 | Clears `zin_cold_winter_season`; removes `zin_cold_winter_mod` |
| .20 | (hidden) The Winter Moot | anchor | 1 Deepwinter | Lean settlement |
| .21 | The Winter Moot | Coldor, Melkgard | after .20 | OK (summary tooltip) |
| .30 | The Winter Charter | Melkgard | Coldor's focus *A Charter for Melkgard* | Swear to the Accord (AI if defiance ≤ 30) / Refuse (defiance +5) |
| .31 | Melkgard Rides to the Forts | Coldor | Melkgard AI at defiance ≥ 80, after 1 Thaw 1751, MTTH 365 | Meet them at the forts (border war) |
| .32 | The March Forts | Cold Lands (news) | border war ends | OK |
| .33 | A Marriage Across the March | Melkgard | Coldor's focus | Accept (defiance −15; opinion +20) / Refuse (defiance +5) — AI accepts at defiance ≤ 60 |
| .40 | An Invitation from Fandanar | target | decision | Join / Decline |
| .41 | The Crown's Protection | target | decision | Accept / Refuse |
| .50 | Hearth and Height | Yeti Lands or Titanos | pact level 3 and an invasion of Coldor | Answer the call (AI) / Stay in the snow |
| .51 | Envoys at the Hunting Grounds | Yeti Lands | Coldor's focus | Accept the pact / Refuse |
| .52 | Envoys at the Frost-King's Hall | Titanos | Coldor's focus | Accept the pact / Refuse |
| .60 | Strangers in the Snow | Coldor | `zin_cold_watch_fires`, `zin_afrit_at_yeldenne` and not `zin_horos_dead` | Keep out of it (hist; first, so a timeout keeps Coldor out, E2) / Warn the castle |
| .61 | A Crown Offers a Guard | Yeldenne | Coldor's focus | Accept / Refuse |
| .70 | The Neck Road | Coldor | Gunwyn's focus | Open the road (hist) / Keep it closed |
| .71 | The Vindael Question | Vindael | Coldor's focus | A Harbour Compact / Refuse |

### Game rules

`zin_rule_cold_isengard` (in the foundation's rules file, group `RULE_GROUP_ZIN`, decision R1): `DEFAULT` (first option; follows `zin_rule_historical_path`: `HISTORICAL` under its HISTORICAL, otherwise `FREE`), `HISTORICAL` (Iron Hand, the March Forts in 1752, no full war), `OPEN_HAND`, `CONQUEST`, `FREE`. As every ZIN rule, it never acts on a player's country.

### Defines

None.

### Map and site dependencies

New rows for the key sites table ([../01_map/02_key_sites.md](../01_map/02_key_sites.md)):

| Trigger | Needs (proposed) |
| --- | --- |
| `zin_is_site_isengard_march` | The Coldor and Melkgard border states with Melkgard's forts (start spec hook "Melkgard's border forts"); level-3 forts on Melkgard's side |
| `zin_is_site_neck_road` | The states across the broad neck between the Cold Lands and the West Lands |
| `zin_is_region_far_northwest` | The far north-west list (section 5); must include `zin_is_site_einar_ice` |
| `zin_is_region_mpe_approach` | States adjacent to Mp'E |
| `zin_is_site_yeldenne_landing` | The coastal state nearest Mp'E (journey spec's request) |
| `zin_is_region_cold_lands` | State-scope region test |

## AI

- **Coldor** follows `zin_rule_cold_isengard`. On `FREE`: Open Hand weight = 100 − defiance; Iron Hand weight = defiance; conquest only after `zin_war_of_last_crowns` with a 2:1 division lead.
- **Accord decisions:** Coldor sends envoys to the three highest-lean clans first; feeds every clan with lean between −20 and 50 in hard and bitter winters while PP ≥ 100; invites at lean ≥ 60; never targets a country Melkgard guarantees.
- **Melkgard** uses its counter-decisions on its neighbours; starts the March Forts itself only at defiance ≥ 80 and never under the historical rule (the historical rule has Coldor start it in 1752).
- **Startup strategies:** Coldor `befriend` Horidor (50) and `antagonize` Melkgard (20); Melkgard `antagonize` Coldor (30); clans `befriend` the crown they lean to above 50.
- **The final war:** Coldor stands apart under the historical rule; on `FREE`, the White Companies weight = Coldor's Einar regard + 25 if Coldor is in the Golden Cause.

## Acceptance

1. A new game on 1 Thaw 4A 1748: defiance 70; reach about 10; leans as tabled; Horidor in the Kept Fire; `zin_opinion_cold_rivalry` both ways; nobody in the Cold Lands at war; no claim or war goal exists.
2. No effect here starts a war or border war before its peace gate (scan of `start_border_war`, `create_wargoal`, `declare_war_on`).
3. No text, modifier or state name visible before `zin_einar_awake` hints at a sleeper in the ice (compiler text check over `zin_cold` and the far north-west state names).
4. Under the historical rule the winter list is as given, and Coldor feeds at least three clans in the 1751 winter.
5. Historical run: the March Forts border war starts in 4A 1752; Coldor never declares a full war; Coldor sells timber twice by the end of 1754 and the western fleet rises by 10; Coldor takes *The Cold Lands Stand Apart* within 120 days of `zin_war_of_last_crowns`.
6. With `zin_rule_cold_isengard` = `OPEN_HAND`, Melkgard swears to the Accord in at least one of three seeds by 1760.
7. Scenario: Coldor with `zin_cold_far_ice_charted` receives journey event 11 with the wardens' option; choosing it adds regard and no delay.
8. Scenario: Coldor with `zin_cold_watch_fires` while `zin_afrit_at_yeldenne` is set and Horos lives receives `zin_cold.60`; "Keep out of it" changes nothing in the Glo system; "Warn the castle" sets `zin_yeldenne_forewarned`.
9. Every modifier key here exists in the 1.19.3 modifier documentation; every engine effect and trigger named exists in the effect and trigger documentation; the HOI4 Agent Tools script validator reports no errors in the `zin_cold` files.
10. Under the historical rule Coldor never takes *Guides of the Snow*, and the journey's ambush strength stays at 4 or more in the historical run.
11. With `zin_rule_story_pace` = `SLOW`, the historical March Forts start 1.5 times as far from the start (Thaw 4A 1754).
12. A build test fails if a country named in the data file is missing from `countries.json` or is not a Cold Lands country there.
13. In a 12-year run the winter season flag is set from 1 Mistfall to 1 Thaw each year, and no winter modifier remains outside it.
14. On day 1 Coldor has `zin_coldor_ports_against_interior`; with `zin_coldor_cheap_envoys` *Send Envoys* costs 15 PP; with `zin_regional_windwaith_free_harbours` the Vindael AI refuses `zin_cold.71`; with `zin_regional_titanos_apart` the Titanos AI refuses `zin_cold.52` and `zin_cold_renew_old_pact` cannot target it (scenario test).
15. `zin_cold_monthly` contains `mark_focus_tree_layout_dirty`; no Coldor `allow_branch` reads a story flag; every event sets `timeout_days = 30` (builder test).

## Dependencies on other specs

- [Einar's journey](einar_journey.md): event 11 gains Coldor's wardens' option (section 5); the ambush formula counts `zin_cold_guides_north` (section 6); *The Traders' Road South* reads `zin_cold_neck_road`; `zin_einar_join_coalition`, `zin_einar_add_regard`, `zin_einar_add_renown`.
- [Yeldenne and Glo](yeldenne_and_glo.md): `zin_cold.60` may set `zin_yeldenne_forewarned`; `zin_cold_hall_respected` turns a Dominion petition into a friendly refusal (proposed); `zin_afrit_at_yeldenne` and `zin_horos_dead` are read.
- [Western crossing](western_crossing.md): `zin_west_add_fleet`; the joining rule for `zin_cold_joins_crossing`; the Ford Council state.
- [Diplomacy](../03_gameplay/03_diplomacy_and_factions.md): Kept Fire faction (`zin_faction_northern_accord`); add `zin_opinion_cold_rivalry` to its start opinions.
- [Economy](../03_gameplay/02_economy.md): `zin_econ_cold_lands`; region flags `zin_region_<key>`.
- [Warfare](../03_gameplay/01_warfare.md): the units of `zin_cold_white_company` and the men's infantry equipment.
- [Key sites](../01_map/02_key_sites.md): the site rows in "Map and site dependencies".
- Regional specs for Melkgard, Horidor, Vindael, Fearno, Titanos, the Yeti Lands and Yeldenne, and the shared Cold Lands tree: their answers to `zin_cold.30`, `.33`, `.40`, `.41`, `.51`, `.52`, `.71` and their own uses of lean and the winter.

## Open questions

All proceed on the labelled proposal; the owner's questions are listed in [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) under "west and cold lands".

1. **Coldor in the final war.** The vault is silent. Proposal: the Cold Lands stand apart and sell timber to the West (west and cold lands 9).
2. **Melkgard.** Does the rivalry end in the Fourth Age? Proposal: it stays open; the historical path leaves it to a border war (west and cold lands 10).
3. **The far north-west.** Which states, and which clan realm owns Einar's ice? Proposal: the 12 Cold Lands states farthest from Fandanar on the north-west edge; a north-western clan realm owns the ice (west and cold lands 11).
4. **Yeti and giants, and the moot.** May a human crown court them, and is a yearly Winter Moot a fit? Proposal: yes to both (west and cold lands 12).
5. **A queen or a king in Fandanar?** Proposal: Queen Vaestia, as the characters spec proposes (west and cold lands 13).

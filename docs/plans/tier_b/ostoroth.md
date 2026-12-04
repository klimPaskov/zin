# Ostoroth: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 15, Stabilo's neighbours; for the builder lanes), with the lead's rule that the Fourth Age alone meets the size target; at the sizes of answers 315 to 317 and restructured as one whole under answer 316 (method: `docs/plans/tier_b/RESIZE.md`); its lore stays proposed. It is built from the seed `docs/plans/realm_tree_seeds/east_lands.md` (Ostoroth) and the realm file `docs/world/realms/east_lands.md` §2 (Ostoroth and its rim), in the form of `docs/plans/major_rework/brief.md`. It is plan-only. Every new lore element is marked *proposed*.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286, 287 and 315 to 317 (a large realm: 81 to 100 focuses, restructured, every focus real);
- answers 9 and 116 (Ostoroth the largest realm of the East, a little under Aenor); answer 22 (the look: Mesopotamian canal cities, a Persian court, a little of the Khmer water-kings, copied from none);
- answer 26 (the War of the Seven Wells burns on the first day; Ostoroth is outside it); answers 281 and 282 (wars end in many ways, with no common length);
- K64 (the Bridge Kingdom's Eastern Stair broke into river crowns; something breathes under the Hot Lake) and K68 (the floating lantern of 3A 515 chose the house of Thessar the Scribe);
- the Lantern Chain of the brief §7 (Dovan of the Narrows, and through him Varner, kept as temple lore by the lake-readers);
- answer 297 (Fifth Age batch 2 approved: F07, the Lamp's Heirs); answer 307 (the Rebinding of 1799); the approved Stabilo and Noris plans (the Lake Road's charter, the Caravan War, the King's Debt).

**Base material:** the realm file (Ostoroth, Ithmeroth, Aiseth, Imrethoth, Saelia, Chaelis, Fosoco, Kethria, Liotus, Grova, Mora, Halqud, the Hesmar and Hesilek); the conflicts `east_lids_of_old`, `east_empty_line`, `east_shore_deed`, `east_ithar_mouth`, `east_elder_line`, `east_hostage_heir`, `east_second_cut`, `east_breath_below`; the current tree `common/national_focus/zin_regional_ostoroth.txt` (tag `OST`) and its section in `docs/specs/05_focus_trees/regional/east_lands.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_ostoroth`: 40 focuses in one route opening on *The Highland Crown*, 8% strict (32 generic). The old tree plays a highland kingdom of herds and crags, which the realm file's lake and canal empire replaces. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite (the HOI4 MCP's tools did not load in this session).

---

## 1. What the tree is for

**Ostoroth on 1 Thaw 4A 1748** is the lake and canal empire of the Hot Lake: men speaking Ostorothic, 34 states mostly on the lake's east, about 44 million, seat Nethisar where the lake pours into the Ithar. The Saraun Ammelon VI of the Lantern House of Thessar the Scribe rules it; he is held to be the lake's own son, and once a year he stands in the lake to the waist before a hundred thousand people while the steam hides his face. His scribes of Luin-eth are the canal engineers and the realm's offices; the lake-readers read the steam and once chose the dynasty with a floating lantern. It is overlord of Ithmeroth and Aiseth and paymaster of the Hesmar clan of Hesilek, and its rim has been falling away for five centuries by sale and by pay.

- History: it sells grain to both sides of the wells war, as it did in Volgan's, and contests the Lake Road's charter with both great crowns. It stays out of the coalition of CP 14 and refuses the King of the East at CP 17, for its god-king will kneel to no other god, and still sells him grain. In the Fifth Age it buys pieces of the broken East rather than winning them, digs the Second Cut into the grass, and reaches over the Cedar Stair for Erdae's trade.

**The tree's three great choices:** in the wells war, grain for both sides or the lantern's name lent to one; at the Court of Three, which power leads (the House, the scribes or the readers), which decides whether the tree turns to war, to canals or to the lantern; and in the Fifth Age, the Second Cut into the grass or the Lake Crown that lets the rim go.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The largest realm of the East; its look | owner (answers 9, 116, 22) |
| The river crowns of the Eastern Stair; the breath under the Hot Lake | owner (K64) |
| The lantern of 3A 515 and the house of Thessar | owner (K68) |
| The lake-readers' lantern from Dovan and Varner | the brief §7; realm file |
| The War of the Lids, Estaron bought in 1A 968, the Great Cut, the Sale of the Shore, the rim's falling away | realm file (chapter) |
| The Yearly Showing, the Court of Three, the Canal Rolls, the Lantern's Choice and the Pieces Bought as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Yearly Showing (proposed)

Each Thaw the Saraun stands in the lake at Nethisar (a yearly country event of Ostoroth's own). The lake-readers read the steam: a fair omen gives a year's spirit of stability (+5%) and moves the Court of Three toward its centre; an ill omen gives the opposite. The Saraun's divinity is a counter, `zin_ostoroth_divinity` (proposed start 70). A showing missed (Nethisar lost or besieged, or the Saraun at war away from the lake) costs 15; a showing kept in a Year of Steam (the East's breath above 80) is a crisis event: stand in the boiling lake (divinity +20, a chance the Saraun dies) or stay ashore (divinity −25). Below 30 divinity the Lantern's Choice may open. Focuses of block D change the showing: pilgrims' income, a divinity floor, a steam-proof rite.

### 3.2 The Court of Three (proposed; a balance of power)

The Lantern House (the dynasty and the army) at one end, the scribes of Luin-eth (the offices and the canals) at the other; the lake-readers hold the centre, and every omen they keep pushes the balance back toward it. Each canal dug moves it toward the scribes, each war won toward the House. Near the scribes' end, canal decisions are cheaper and the army's upkeep dearer; near the House's end, the reverse. At either end the third power's omens turn hostile. Block C's three-way choice fixes which power leads for a generation and opens its own line.

### 3.3 The Canal Rolls (proposed)

State-targeted decisions on the Ithar plain: *Dig a Canal* (infrastructure and farmland, the balance toward the scribes), *Repair the Rolls* (political power; prevents silting), *Let It Silt* (saves upkeep; a silting event within two years costs the state's buildings, as in 4A 1206). Block R's focuses widen the rolls (the Great Cut's locks, the rim's canals bought back) and the Second Cut (block F) is the great dig into the grass.

### 3.4 The Lantern's Choice (proposed)

When the dynasty fails, is usurped, loses Nethisar, or its divinity falls below 30, the lake-readers set the lantern on the lake. An event chain names the candidates (a scribe's house, the Elder Line of Imrethoth, a general of the Lantern House, a hired Hesmar zek); a player may spend political power to steer the lantern (*Steer the Lantern*), and a steered lantern found out raises the Elder Line's claim (`east_elder_line`). The new house is the identity change *The Lantern Relit* (new colours and dynasty).

### 3.5 The Pieces Bought (proposed; the Fifth Age's buying)

After the King of the East's death (F07, the Lamp's Heirs), *Buy a Piece* (a targeted decision) offers political power and grain for a state of a broken Dominion court or a debtor at peace with Ostoroth; the seller's opinion and its rival's move by the price. A piece bought is a state transferred, not a war won, and every piece raises the Elder Line's letter (the scribes grumble at the cost).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| O The Opening (block O) | The showing, the court, the scribes and the lantern | — | The realm's mechanics opened |
| D The Son of the Lake (block D) | The god-king's divinity | — | A divinity that holds through war and steam |
| C The Court of Three (block C) | Which power leads | the House, the scribes or the readers | A war-crown, a scribal state, or a steam oracle |
| G The Grain Road (block G, the wells war) | Grain for both sides | grain for both, or the lantern's name | Clean hands, or the Lake Road's charter |
| R The Canal Saraunate (block R) | The rim bought, judged, bound and taxed | Ithmeroth's heir kept or sent home; Aiseth taxed or freed | The Canal Saraunate Restored |
| T Tarkia Restored (block T) | The Empty Line against Kethria | Fosoco by marriage or by force | The Bridge Kingdom |
| E The Elder Line and the Grass (block E) | Imrethoth's letter; Hesilek's riders | Poison or reconciliation | The pretender ended; the canal frontier held |
| K The God Who Kneels to None (block K, CP 14 and 17) | The coalition and the King of the East | refuse him, or pledge | Refusal (historical), grain still sold |
| W The Lantern House at War (block W, war only) | A war that reaches the lake | — | The Lids avenged; the Ithar held |
| F The Lake's Long Age (block F, Fifth Age) | Pieces bought; the Second Cut; the breath; the Cedar Stair | the Second Cut, or the Lake Crown | Tribute and a granary plain, or a quiet rich crown |

## 5. Every way the lake crown grows

| Way | Where | Line |
| --- | --- | --- |
| Purchase | Chaelis's locks bought back (a subject that keeps its lock-keepers) | R: the lock-keepers' ledger to *The Locks of Chaelis* |
| Law | Saelia under the deed of 1206, ruled before an eastern court | R: *The Deed of 1206* to *Saelia Judged* |
| Hostage | Ithmeroth bound closer through its heir, or freed for a price | R: *The Hostage School* and its choice |
| Tax | Aiseth's guilds under the scribes' tax, or freed | R: *The Salt Tax* or *The Provost's Freedom* |
| Bargain | Mora's freedom bought back (a subject by purchase) or its friendship kept | R: *Three Harvests Repaid* |
| Marriage or war | Fosoco's river-mouth (the Ithar's mouth) | T: *Fosoco by Marriage* or *Fosoco by Force* |
| Claim | Kethria's stair and Tarkia's title by the Empty Line | T: the Empty Line to *Tarkia Restored* |
| Hire | Hesilek's clan bound as a client | E: *Hesilek Bound* |
| Purchase (Fifth Age) | states of the broken Dominion | F: *The Pieces Bought* |
| Tribute | the Second Cut's frontier after the war of the plough | F: *Tribute of the Plain* |
| Tolls | the Cedar Stair's cedar and Erdae's trade | F: *The Cedar Stair* |
| Formable and identity | the Canal Saraunate Restored; Tarkia Restored; the Lantern Relit | sections 10 |

## 6. Conflicts short of war

`east_empty_line` (scribes to Porrenva's archives, marriages into the house of Porria, Liotus courted); `east_shore_deed` (the deed in court, judges bought); `east_ithar_mouth` (ferry fees, the locks); `east_elder_line` (the letter at each crowning, a pretender, poisoners); `east_hostage_heir` (the heir's escape or ransom, the cedar rafts withheld); `east_lids_of_old` (the Lake Road's charter; the War of the Lids remembered); `east_second_cut` (surveyors chased off, canal-works burned); `east_breath_below` (the Year of Steam at the showing); the grain price as a trade fight in every eastern war.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The eastern kings mechanic (`eastern_kings.md`) | the Lake Road's charter (`zin_east_road_lake`); the lean (`zin_east_lean`, `zin_east_add_lean`); the coalition of CP 14; the kneeling at CP 17; the King's Debt (not carried: Ostoroth refuses) |
| The Stabilo and Noris plans | the grain price in the wells war and the Caravan War; the Lake Road contested; the War of the Lids |
| The East's breath (`global.zin_east_breath`, proposed in `docs/plans/east_west_depth/plan.md` A2c, queued for the owner) | the Year of Steam at the showing; the Second Cut raises it; Mora's song lowers it (Ostoroth pays for it in *The Song Paid For*) |
| The Mora, Drak and Hesmar plans (batch 15) | Mora's freedom and song; Drak's furnace and the breath; Hesilek's gold, *Hire a Zek* and the war of the plough |
| The Lantern Chain | the lake-readers' lantern sent north each year by a Halqud boat |

### Flags other systems read

The old tree sets four flags; three are read outside it, and the tree id becomes `zin_ostoroth` with each flag kept.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_east_pledged` | `faith_in_the_deliverers_friends` (Faith in the Deliverer's Friends), the pledge at CP 17 | `common/scripted_effects/zin_east.txt` (the kneeling and the King's Debt), `common/scripted_triggers/zin_afrit.txt` (the King of the East's subjects), Noris's and Stabilo's trees |
| `zin_east_route_resist` | `our_court_kneels_to_no_god` (Our Court Kneels to No God), the refusal at CP 17 (historical) | `common/scripted_effects/zin_east.txt` (the refusers' vindication) |
| `zin_east_court_audit` | `count_the_temple_gold` (Count the Temple Gold) | `events/zin_east.txt` (the temples' answer to an audit) |

**Focus ids read elsewhere.** `common/achievements/zin_achievements.txt` (`zin_ach_masters_of_the_heights`) reads `zin_regional_ostoroth_masters_of_the_heights` and `zin_regional_ostoroth_mines_of_the_crags`, focuses of the cut highland tree; the rework reads `zin_ostoroth_the_locks_of_chaelis` and `zin_ostoroth_the_canal_saraunate`, and the achievements' redesign (answer 287) renames it *The Locks Come Home*. `common/bookmarks/world.txt` lists three old focuses for Ostoroth's start card; it lists `zin_ostoroth_the_yearly_showing`, `zin_ostoroth_grain_for_both_sides` and `zin_ostoroth_the_canal_rolls`. The court's character ids (`zin_regional_ostoroth_kersion` and the others, read by realm life) stay.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Lamp's Heirs (F07, approved):** Ostoroth buys pieces of the broken Dominion rather than winning them (3.5).
- **The Empty Line (1762 to 1790):** Kethria's claim to Tarkia's heirship answered by Ostoroth's, by scribes and courts.
- **The Second Cut (the 1770s):** after a dry decade the scribes propose a canal into the grass; the Hesmar rise against the plough.
- **The Breath Below:** a Year of Steam near Nethisar is the realm's great natural crisis.
- **Erdae's Ships (F16):** the Saraun reaches over the Cedar Stair for the far coast's trade.
- **The Rebinding of 1799 (F20):** Ostoroth attends as a guest.

## 9. AI

- **Historical:**
  - the opening in 1748: the showing, the court, the scribes, grain for both sides;
  - the scribes lead the Court of Three; the canal rolls widened; Chaelis's locks bought; Saelia's deed argued but never won by war;
  - out of the coalition of CP 14; the refusal at CP 17, grain still sold to the King;
  - in the Fifth Age the pieces bought, the Second Cut dug in the 1770s, the war of the plough ending in a tribute paid by neither side for long.
- **Never on the historical course:** the lantern's name lent; Fosoco by force; poison for Ammethar; the war band's *The Lids Avenged*; the Lake Crown.
- **Factors:** divinity; the Court's balance; the East's breath; the rivalry with Kethria; the Hesmar's temper; Noris's and Stabilo's war.
- **Scenarios:**
  - S1 historical start (the wells war beside it);
  - S2 the lantern's name lent (the Lake Road's charter won; Noris's grudge);
  - S3 each of the Court's three leaders;
  - S4 CP 17, both sides; the King's grain;
  - S5 a Year of Steam at the showing; the Lantern's Choice steered and found out;
  - S6 Fifth Age, the Second Cut against the Lake Crown; the pieces bought.

## 10. The tree, focus by focus

### O. The Opening

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_yearly_showing | The Yearly Showing | — | 35 | Opens *The Yearly Showing* (3.1) and the divinity counter. | mechanic |
| the_court_of_three | The Court of Three | the_yearly_showing | 35 | Opens the balance of power (3.2). | politics |
| the_scribes_of_luin_eth | The Scribes of Luin-eth | the_court_of_three | 35 | The college's rolls opened to the court: opens *The Canal Rolls* (3.3). | mechanic |
| the_lake_readers_lantern | The Lake-Readers' Lantern | the_court_of_three | 35 | Dovan's lantern kept as temple lore: research toward the wards category; the yearly lantern sent north by a Halqud boat (Halqud's opinion +15; the Hushed Cape's dread lower on Ostoroth's coasts). | identity |
| the_lanterns_choice | The Lantern's Choice | the_lake_readers_lantern | 35 | Opens *The Lantern's Choice* (3.4) and *Steer the Lantern*; unlocks the identity *The Lantern Relit*. | mechanic |
| estaron_remembered | Estaron Remembered | the_scribes_of_luin_eth | 35 | The march bought without a blow in 1A 968: opens *Buy the Garrison* (a targeted decision: a border fort of a realm at peace whose army is unpaid changes hands for political power). | diplomacy |

### D. The Son of the Lake

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_hundred_thousand_watch | A Hundred Thousand Watch | the_yearly_showing | 35 | The pilgrims of the showing taxed and fed: political power each Thaw by the divinity; the eastern courts' opinion +5. | economy |
| the_steam_hides_his_face | The Steam Hides His Face | a_hundred_thousand_watch | 35 | While divinity is above 70, war support never falls below 40% and the showing cannot be missed for being at war (he stands in the lake by proxy). | mechanic |
| the_god_kings_rite | The God-Kings' Rite | the_steam_hides_his_face | 35 | The old god-kings' rite taken back from the Elder Line's hill-fort: Imrethoth's claim −20; divinity +10. | politics |
| son_of_the_lake | Son of the Lake | the_god_kings_rite | 70 | The identity spirit *Son of the Lake* (stability, and each fair omen gives divinity +5); the Faith of the Deliverer cannot buy the court (the lean cannot move toward the King by gold). | identity |
| the_boiling_rite | The Boiling Rite | son_of_the_lake | 35 | The showing in a Year of Steam made a rite: the Saraun's death chance halved; a survived showing in steam gives divinity +30 and a year's spirit of awe. | mechanic |
| the_lakes_own_son | The Lake's Own Son | the_boiling_rite; divinity 90 | 70 | The god-king's divinity at its height: divinity cannot fall below 50 for ten years; the Lantern's Choice cannot open by divinity. | identity |

### C. The Court of Three

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lantern_house | The Lantern House | the_court_of_three | 35 | The dynasty's guard raised to a standing house army (two divisions of the House guard); the balance one step to the House. | military |
| the_scribes_ascendant | The Scribes Ascendant | the_court_of_three | 35 | The offices held by those who read their rolls: political power gain; the balance one step to the scribes. | politics |
| the_readers_voice | The Readers' Voice | the_court_of_three | 35 | The lake-readers given a seat at the council: omens move the balance twice as far toward the centre. | politics |
| the_house_leads | The House Leads | the_lantern_house; excl the_scribes_lead, the_readers_lead | 70 | The House leads for a generation: the balance fixed at the House's quarter; opens block W's war focuses before a war (claims only, no war goals); canal decisions dearer. | politics |
| the_scribes_lead | The Scribes Lead | the_scribes_ascendant; excl the_house_leads, the_readers_lead | 70 | Historical. The scribes lead: the balance fixed at their quarter; canal decisions half price; the army's upkeep +10%. | politics |
| the_readers_lead | The Readers Lead | the_readers_voice; excl the_house_leads, the_scribes_lead | 70 | The readers lead: the balance fixed at the centre; every showing's omen is read twice (the better counts); the Lantern's Choice may be called by the readers at will once. | politics |
| the_generals_saraun | The General's Saraun | the_house_leads | 35 | The Saraun takes the field: a field marshal of the House; army attack +5%; divinity +10 for each war won. | military |
| the_scribal_state | The Scribal State | the_scribes_lead | 35 | Every office an exam at Luin-eth: stability +5%, consumer goods −5%; *Dig a Canal* gives a civilian factory every third time. | economy |
| the_steam_oracle | The Steam Oracle | the_readers_lead | 35 | The readers foretell: a warning a season before every crisis event of the realm (the breath, the silting, a pretender), with a choice to pay it away. | mechanic |

### G. The Grain Road (the wells war)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| grain_for_both_sides | Grain for Both Sides | the_scribes_of_luin_eth; excl the_lanterns_name | 35 | Historical. Opens *Grain for Both Sides* (a trade windfall in any eastern war; the losing side's opinion −15). | economy, diplomacy |
| the_granary_barges | The Granary Barges | grain_for_both_sides | 35 | The barge fleet on the Lake Road: grain sold by contract (political power each month in an eastern war); Mora's and Chaelis's opinion +10 for the traffic. | economy |
| clean_hands | Clean Hands | the_granary_barges | 35 | Neither side wronged: Noris's and Stabilo's opinion of Ostoroth +15; no claim of the wells war can be pressed on Ostoroth for ten years. | diplomacy |
| the_lanterns_name | The Lantern's Name | the_scribes_of_luin_eth; excl grain_for_both_sides | 35 | The lantern's name lent to Noris or Stabilo (event): the side's war support +5%, Ostoroth's grain to it alone. | diplomacy |
| the_lake_road_charter | The Lake Road's Charter | the_lanterns_name | 35 | The Lake Road's charter (`zin_east_road_lake`) won for Ostoroth; the other crown's rivalry opens (`east_lids_of_old`). | diplomacy |
| a_fort_facing_the_rise | A Fort Facing the Rise | the_lake_road_charter | 35 | A fort on the basin's northern edge, where the last fort of the Lids died of thirst: forts and a water cistern (the fort cannot be thirsted again). | military |
| grain_for_the_king | Grain for the King | clean_hands \| a_fort_facing_the_rise; available: `zin_afrit_king_of_east` | 35 | The King refused and still fed: a trade windfall from the Kingdom of Light; the refusal at CP 17 costs no opinion with the King's subjects. | economy |

### R. The Canal Saraunate

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_canal_rolls | The Canal Rolls | the_scribes_of_luin_eth | 35 | The rolls of the Ithar plain read again: *Dig a Canal* and *Repair the Rolls* open (3.3). | mechanic |
| the_great_cut_kept | The Great Cut Kept | the_canal_rolls | 70 | Theodar the Digger's locks repaired: infrastructure on the Ithar's states; the silting risk of the 1206 kind ends. | economy |
| the_lock_keepers_ledger | The Lock-Keepers' Ledger | estaron_remembered | 35 | Chaelis's lock-keepers' debts bought up: Chaelis's opinion of Ostoroth moves by the debt; opens *Buy Back the Locks*. | diplomacy |
| the_locks_of_chaelis | The Locks of Chaelis | the_lock_keepers_ledger | 70 | Chaelis a subject by purchase that keeps its lock-keepers; the canals west of the lake back in the rolls. | diplomacy |
| the_deed_of_1206 | The Deed of 1206 | the_canal_rolls | 35 | The deed brought before an eastern court (`east_shore_deed`): opens *Argue the Deed* (yearly). | diplomacy |
| the_weighers_ruling | The Weighers' Ruling | the_deed_of_1206 | 35 | The weighers of Taqqal or Stabilo's Measure-houses rule (event): Saelia a subject by judgement, a claim on its states, or the deed void (Saelia's opinion +30). | map |
| rift_wine_tithe | The Rift Wine Tithe | the_weighers_ruling | 35 | The wine shipped past Fosoco's toll taxed at Nethisar: income; the elves' trade with Saelia passes Ostoroth's scribes. | economy |
| the_hostage_school | The Hostage School | the_court_of_three | 35 | Ithmeroth's heir at Luin-eth: opens the heir's choice. | diplomacy |
| the_heir_kept | The Heir Kept | the_hostage_school; excl the_heir_sent_home | 35 | The heir raised a scribe: Ithmeroth's autonomy falls for a generation; the next king of Ithmar loyal (an event when he succeeds). | diplomacy |
| the_heir_sent_home | The Heir Sent Home | the_hostage_school; excl the_heir_kept | 35 | The heir ransomed home: Ithmeroth a free ally; its cedar rafts flow freely (Ostoroth's dockyards +1). | diplomacy |
| the_salt_tax | The Salt Tax | the_canal_rolls; excl the_provosts_freedom | 35 | Aiseth's guilds taxed by the scribes: income, with a guild strike risk (Aiseth's salt price event). | economy |
| the_provosts_freedom | The Provost's Freedom | the_canal_rolls; excl the_salt_tax | 35 | The Provost confirmed in his choosing: Aiseth's loyalty +; the guilds read the lake's breath for Ostoroth (an early warning). | diplomacy |
| three_harvests_repaid | Three Harvests Repaid | estaron_remembered | 35 | Mora's freedom: offer to buy it back (Mora a subject by purchase, if it accepts) or swear it kept (Mora's opinion +30, its song paid for). | diplomacy |
| the_canal_saraunate | The Canal Saraunate | the_locks_of_chaelis; three of Chaelis, Saelia, Aiseth, Ithmeroth and Mora bound | 105 | Unlocks the formable *The Canal Saraunate Restored*. | identity |

### T. Tarkia Restored

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_empty_line | The Empty Line | the_lake_readers_lantern | 35 | Opens *Press the Line* (`east_empty_line` moved by scribes and courts). | diplomacy |
| scribes_to_porrenva | Scribes to Porrenva | the_empty_line | 35 | Scribes sent to Kethria's archives: the line's standing +10 each year while they stay; Kethria may expel them (an event). | diplomacy |
| a_marriage_into_porria | A Marriage into Porria | scribes_to_porrenva | 35 | A match with the house of Porria offered (event): accepted, Ostoroth's heir has a claim on Kethria's throne. | diplomacy |
| liotus_courted | Liotus Courted | scribes_to_porrenva | 35 | The third claimant courted: Liotus's opinion +25; it backs Ostoroth's line at any tribunal of the heirship. | diplomacy |
| the_ithar_mouth | The Ithar's Mouth | the_empty_line | 35 | Fosoco's river-mouth: opens the choice. | diplomacy |
| fosoco_by_marriage | Fosoco by Marriage | the_ithar_mouth; excl fosoco_by_force | 70 | A marriage that brings the Ithar's mouth: Fosoco a subject by marriage; the ferry-right kept. | diplomacy |
| fosoco_by_force | Fosoco by Force | the_ithar_mouth; excl fosoco_by_marriage | 35 | War goals on Furtonlin and the river-mouth; Imrethoth's protector answered with force. Never taken by the historical AI. | map |
| the_bridge_kingdoms_title | The Bridge Kingdom's Title | a_marriage_into_porria or liotus_courted | 70 | The title of the Eastern Stair claimed: a claim on Porrenva and both halves of Qadurum. | map |
| tarkia_restored | Tarkia Restored | the_bridge_kingdoms_title; Nethisar, Porrenva, the Ithar's mouth and both halves of Qadurum held | 105 | Unlocks the formable *Tarkia Restored* (the Bridge Kingdom), with Kethria's acknowledgement or its fall. | identity |

### E. The Elder Line and the Grass

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_letter_at_the_crowning | The Letter at the Crowning | the_lanterns_choice | 35 | The Elder Line's letter answered at each crowning: opens the pretender's choice; the scribes' support for the letter shows in the court. | politics |
| the_steered_lantern | The Steered Lantern | the_letter_at_the_crowning | 35 | A mission in Luin-eth's archives for the proof of 3A 515: found and burned (the Elder Line's claim −40) or found and kept (a lever against the Saraun's own house). | mechanic |
| poison_for_ammethar | Poison for Ammethar | the_steered_lantern; excl the_elder_line_reconciled | 35 | The exile court poisoned in its hill-fort: the Elder Line's claim ends; Fosoco's opinion −50 (its guest murdered). Never taken by the historical AI. | politics |
| the_elder_line_reconciled | The Elder Line Reconciled | the_steered_lantern; excl poison_for_ammethar | 70 | The exiles brought home with honours: Imrethoth a subject by oath; the god-kings' rite shared (divinity +10). | diplomacy |
| hesilek_bound | Hesilek Bound | three_harvests_repaid | 35 | The paid clan bound by oath as a client: Hesilek a subject clan; its riders guard the canal frontier. | diplomacy |
| the_canal_frontier | The Canal Frontier | hesilek_bound | 35 | Forts and a canal-guard on the frontier with the grass: the Hesmar's raids cost them double; the surveyors protected. | military |
| hire_a_zek | Hire a Zek | the_canal_frontier | 35 | Opens *Hire a Zek* (a Hesmar clan's riders for one war, paid in grain). | military |

### K. The God Who Kneels to None (CP 14 and 17)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| out_of_the_coalition | Out of the Coalition | the_lake_readers_lantern; available: `zin_eastern_invasion` | 14 | Historical. The coalition of CP 14 refused; Saelia's and Fosoco's ships hired out to it at a price instead (political power; their opinion of Ostoroth +10). | diplomacy |
| our_court_kneels_to_no_god | Our Court Kneels to No God | the_yearly_showing; available: `zin_afrit_king_of_east`; excl faith_in_the_deliverers_friends | 14 | Historical. Flag `zin_east_route_resist`; divinity +10; the King's envoys turned back. | diplomacy |
| faith_in_the_deliverers_friends | Faith in the Deliverer's Friends | the_yearly_showing; available: `zin_afrit_king_of_east`; excl our_court_kneels_to_no_god | 14 | Flag `zin_east_pledged`; the Saraun kneels (divinity −40, the Lantern's Choice may open); a subject of the Kingdom of Light. Never taken by the historical AI. | diplomacy |
| count_the_temple_gold | Count the Temple Gold | the_yearly_showing | 35 | Flag `zin_east_court_audit`; the Faith's houses audited: political power; the lean toward refusal (`zin_east_add_lean`). | politics |
| the_temples_licensed | The Temples Licensed | count_the_temple_gold | 35 | The Faith's houses allowed to stay only under the scribes' licence: no temple loan can bind Ostoroth; the lean cannot move toward the King for ten years. | politics |
| vindicated | Vindicated | our_court_kneels_to_no_god; available: `zin_afrit_dead` | 35 | The refusers vindicated: the King's former subjects' opinion of Ostoroth +20; the Lamp's Heirs' pieces cheaper (3.5). | diplomacy |

### W. The Lantern House at War (war only)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_house_marches | The House Marches | — ; available: at war, or the_house_leads | 21 | The House guard to the field: war support +10%; the balance one step to the House. | military |
| the_ithar_fleet | The Ithar Fleet | the_house_marches | 35 | River and canal fleet: naval bases on the Ithar; the canals carry supply in war. | military |
| the_lids_avenged | The Lids Avenged | the_house_marches; at war with Noris | 35 | Claims on the basin's northern edge (`east_lids_of_old`). Never taken by the historical AI. | map |
| the_great_cut_defended | The Great Cut Defended | the_ithar_fleet | 35 | Forts on the Great Cut's locks: an enemy that takes a lock state floods its own supply (attrition). | military |
| peace_by_grain | Peace by Grain | the_house_marches | 35 | Opens *Buy the Peace*: a war ended by grain paid to the enemy (white peace for political power and grain). | diplomacy |

### F. The Lake's Long Age (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_pieces_bought | The Pieces Bought | date 1760 | 35 | Historical. Opens *Buy a Piece* (3.5). | mechanic |
| the_dominions_debris | The Dominion's Debris | the_pieces_bought | 35 | The broken Dominion's courts as debtors: *Buy a Piece* half price on courts that knelt; their opinion of Ostoroth +10. | diplomacy |
| the_empty_line_contested | The Empty Line Contested | the_pieces_bought; date 1762 | 35 | The heirship fought by scribes before a tribunal (event chain to 1790): won, a claim on Kethria's stair; lost, the line closed for a generation. | diplomacy |
| the_dry_decade | The Dry Decade | the_pieces_bought | 14 | The lake falls and the plain cracks: opens the choice. | event |
| the_second_cut | The Second Cut | the_dry_decade; excl the_lake_crown | 105 | Historical. The canal into the grass: farmland and supply on the canal frontier states; `east_second_cut` opens as a long war of raids with the Hesmar; the breath +10. | map, economy |
| the_plough_defended | The Plough Defended | the_second_cut | 35 | Canal-guard forts on the cut; the Hesmar's raids on the canal-works halved. | military |
| tribute_of_the_plain | Tribute of the Plain | the_plough_defended | 70 | The war of the plough settled by tribute (answer 281): the Hesmar clans that border the cut pay grain-tribute, or Ostoroth pays them (event: who is stronger). | diplomacy |
| the_granary_plain | The Granary Plain | tribute_of_the_plain | 70 | The cut's plain a granary: farmland and population growth on the frontier; grain for the whole Lake Road. | economy |
| the_lake_crown | The Lake Crown | the_dry_decade; excl the_second_cut | 70 | The rim let fall away: stability +10%; the Court of Three's balance fixed at its centre; no canal into the grass. | politics |
| the_quiet_centuries | The Quiet Centuries | the_lake_crown | 70 | A rich, quiet crown: consumer goods −10%, research +5%; no war declared on Ostoroth's rim can be joined by Ostoroth. | economy |
| the_breath_below | The Breath Below | the_pieces_bought | 35 | The scribes' watch on the lake: a Year of Steam warned a season early (buildings saved). | mechanic |
| the_song_paid_for | The Song Paid For | the_breath_below | 35 | Mora's singers paid to keep the breath low: the breath −10 each year the payment is kept; Mora's opinion +20. | diplomacy |
| the_cedar_stair | The Cedar Stair | the_dry_decade; `zin_fa_erdae_fleet`; after the_second_cut or the_lake_crown | 35 | The Saraun over the Cedar Stair: pass tolls with Grova; trade with Erdae's ships at the far coast. | economy |
| the_far_coast_quays | The Far Coast's Quays | the_cedar_stair | 70 | A quay and a scribes' factor at the far coast's foot: income from Erdae's trade; a naval base on the far shore. | economy |
| a_guest_at_orsevel | A Guest at Orsevel | the_dry_decade | 14 | Ostoroth attends the Rebinding of 1799 as a guest: the Withybound's members' opinion +10; the East's word heard in the West. | diplomacy |

**Total:** 6 (O) + 6 (D) + 9 (C) + 7 (G) + 14 (R) + 9 (T) + 7 (E) + 6 (K) + 5 (W) + 15 (F) = **84** focuses: 69 of the Fourth Age (the target, answers 317 and 323, met by the Fourth Age alone) and 15 of the Fifth (18%). The cut is the old highland tree (herds, crags, mines, the highland crown) and its generic steps.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Grain for Both Sides* | grain_for_both_sides | two eastern realms at war | none | trade windfall; the loser's opinion −15 | 365 d | historical |
| *Dig a Canal*, *Repair the Rolls*, *Let It Silt* | the_canal_rolls | a canal state | 25 to 75 PP | 3.3 | 180 d | the scribes' end of the balance |
| *Steer the Lantern* | the_lanterns_choice | the lantern on the lake | 100 PP | a chosen candidate's chance raised; found out: the Elder Line's claim +20 | — | rarely |
| *Buy the Garrison* | estaron_remembered | a border fort of a realm at peace with unpaid arrears | 150 PP | the fort's state changes hands | 1825 d | rarely |
| *Buy Back the Locks* | the_lock_keepers_ledger | Chaelis at peace with Ostoroth | 150 PP | Chaelis a subject that keeps its lock-keepers | — | when affordable |
| *Argue the Deed* | the_deed_of_1206 | Saelia exists | 50 PP | `east_shore_deed` moved; at the end, the weighers rule | 365 d | historical |
| *Press the Line* | the_empty_line | Kethria exists | 50 PP | `east_empty_line` moved | 365 d | in peace |
| *Hire a Zek* | hire_a_zek | at war | grain and 50 PP | a Hesmar clan's riders for the war | 365 d | at war |
| *Buy the Peace* | peace_by_grain | at war for a year | grain and 100 PP | white peace with one enemy that accepts | 730 d | when losing |
| *Buy a Piece* | the_pieces_bought | a broken Dominion court or a debtor at peace | grain and PP by the state | 3.5 | 180 d | historical |

**Missions:** *The Showing Kept* (stand in the lake through a Year of Steam); *The Heir Home* (Ithmeroth's heir's ransom answered within a year of the offer); *The Proof of 3A 515* (the archive mission of *The Steered Lantern*).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| O | 6 | 100% | 0 | 0 | 0 | 0 | 1 identity | 2 |
| D | 6 | 100% | 0 | 0 | 0 | 0 | 2 identities | 0 |
| C | 9 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| G | 7 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| R | 14 | 100% | Saelia | 0 | 0 | Chaelis, Saelia, Ithmeroth, Mora | 1 formable | 4 |
| T | 9 | 100% | Porrenva, Qadurum | 0 | Furtonlin | Fosoco | 1 formable | 1 |
| E | 7 | 100% | 0 | 0 | 0 | Imrethoth, Hesilek | 0 | 1 |
| K | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| W | 5 | 100% | the basin's northern edge | 0 | 0 | 0 | 0 | 1 |
| F | 15 | 100% | Kethria's stair (tribunal) | 0 | 0 | 0 | 0 | 1 |

## 13. Layout intent

Answer 407 layout with the lead's notes of 4 December 2026: exclusive pairs stand side by side; every parent is centred; a head that used to hang from the opening asks for it with `available: focus_done`.
Roots on two aligned rows: the Scribes of Luin-eth, the Yearly Showing and the Lake-Readers' Lantern on the top row; the House Marches and the Pieces Bought (the one Fifth Age root: the Dry Decade and the Breath Below hang from it) in the lower band. The lower band sits two plaques left of centre, which keeps the row test's one empty row under the deepest focus above.
48 columns by 13 rows (a plaque is 2 wide); the longest link is 8 columns; no link drops more than 1 row(s).

## 14. Cut, merged and kept

- **Kept by key:** `our_court_kneels_to_no_god`, `faith_in_the_deliverers_friends`, `count_the_temple_gold` (their flags).
- **From the plan's first version (23 focuses):** every focus kept and deepened; *Hesilek's Gold* moved from the Fifth Age to block E as *Hesilek Bound*; the Court of Three opened into a three-way choice; the Grain Road, the canal rim, the Empty Line and the Fifth Age each given full lines.
- **Cut:** the highland crown, the high pastures, the crags and mines, the heights' companies and every generic step of the old tree; its lore is not Ostoroth's.
- **The tree id** becomes `zin_ostoroth`. The character ids stay.

## 15. Achievement hooks

*Paid by Both Sides*: sell grain to both sides of the wells war and have both pay in full (medium). *The Locks Come Home*: buy back or take every lock of Chaelis (hard; the rewired `zin_ach_masters_of_the_heights`). *The Lantern Steered*: choose the new house after the lantern is set afloat and keep the throne ten years (hard). *The Boiling Rite*: stand in the lake through a Year of Steam and live (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. The East's breath (`global.zin_east_breath`) is a proposal of `docs/plans/east_west_depth/plan.md` A2c that waits for the owner's answers to its section E; without it the Year of Steam never fires and the breath focuses keep their other rewards. Names: no new proper names; every name is the realm file's.

## 17. Asset needs

Focus badges paused (answer 287). Decision icons: Steer the Lantern, Dig a Canal, Buy a Piece. Event pictures: The Yearly Showing at Nethisar; The Lantern on the Lake; The Second Cut.

## 18. Promotion

On the lead's approval the plan becomes Ostoroth's section of `docs/specs/05_focus_trees/regional/east_lands.md`, and its mechanics go to a short mechanic spec beside the eastern kings spec. The Fifth Age branch stays proposed beyond the approved beats until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 15); queued for the builder lanes the lead opens.

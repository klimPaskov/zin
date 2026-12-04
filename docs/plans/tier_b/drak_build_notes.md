# Drak: build notes (tier B batch 15)

Plan: [drak.md](drak.md). Built on 4 December 2026 by the tier B lane. Data: `docs/design/focus/regional_drak.json` (compiled by `tools/content/modules/focus_compiler.mjs`) and the group `regional_drak` of `tools/content/data/decisions_regional.json`.

## What it does, step by step

1. The first focus opens *Pay an Installment* and sets the talk of rising (`zin_drak_rising_will`, 20 of 100) and the furnace heat (`zin_drak_furnace_heat`, 0). The debt itself is the shared `zin_stabilo_debt`.
2. The monthly effect (`zin_regional_drak_monthly`, on `on_monthly_DRA`) moves both meters, calls the houses' votes, fires the Price of Iron, starts the missions and refreshes the Fifth Age band.
3. The debt falls by installments, by pledges of arms, by the Collar's Price mission, by the war's spoils and by the smiths' law; it ends at 0 (Free of the Ledger) or with the Forge-Rising.
4. At 60 will and while Drak is Stabilo's subject the houses send the warning (event 5); *The Forge-Rising* then declares war.
5. The furnace: *Dig the Furnace Deeper* gives ore for a year and 20 heat; at 80 the Furnace wakes (event 10) and damages the capital unless the Waking has been braved.
6. The Fifth Age band appears behind `zin_regional_drak_fifth_open` (the Fifth Age flag, a dark ending or 1760.3.1), refreshed monthly.

## Interactions

Stabilo's debt (`common/scripted_effects/zin_stabilo.txt`), the East's temple question (`zin_afrit_add_footholds`, flags `zin_east_pledged`, `zin_east_route_resist`, `zin_east_court_audit`), the Gold Road (`zin_east_add_road_influence`), the Bronze Ox faction, the achievement No Master's Iron (`zin_regional_drak_free_of_the_ledger`), and the realms Stabilo, Noris, Ostoroth, Dunorum, Erco, Mora and Plutondo.

## Deviations from the plan

- The tree keeps the id `regional_drak` (the plan says `zin_drak`): the compiler and roster require the `regional_` prefix.
- The shared East copies E4 and E9 are dropped; the native focuses set the same East flags.
- Never a Master's Iron cannot turn an annexation into a subject peace (the engine has no such hook); it is a spirit and a floor of 20 on the talk of rising.
- The furnace heat is a local variable (`zin_drak_furnace_heat`), not the proposed global East breath, which is not accepted.
- No cosmetic identities: no flag art exists for them.
- The debt starts at 20, as the live code sets it (the plan said 70).
- Sorkethia is not on the roster: its effects wait in the pending table (`tier_b_east_places.json`).
- The Thunder Salt (F18) is a proposed Fifth Age beat with no system: The Powder Forges, The East's Gunsmiths and The Gunsmiths' Guild wait on `hook:thunder_salt`, and Sell Thunder-Tubes cannot open until then.
- The achievement is rewired as No Master's Iron (id and picture kept). The plan's other two achievements, Forged in the Collar's Ashes and The Freed League, are not made: they need new pictures.
- The start card lists the first three focuses of the file (The Debt to Plaventa, The Open Collar, The Forge-Houses), not Arms at Cost.
- The texts name no ruler: the live Drak still has Forge-Prince Telino Barzio, and the world bible's Forge-Master Brosso Trovon arrives with roster v2.

Counts: 70 focuses in the design, 67 compiled (60 Fourth Age, 7 Fifth Age, 3 pending).

## Icons

Every focus, spirit and decision uses a catalog key or an existing sprite, so nothing is missing in the build. Per-focus badges are wanted in the Aenor cut-out style (answer: one icon style, K195). Frame families by branch for `data/focus_badges.json` (through `docs/plans/zin-art/focus_branch_families.json`, whose Drak row still names the old tree's branch heads), men's metals:

| Branch head | Family | Branch |
| --- | --- | --- |
| `the_debt_to_plaventa` | court | the opening and the debt |
| `spoils_of_the_wells` | war | the debt paid from the war |
| `runaways_of_sorkethia` | war | the Forge-Rising |
| `arms_at_cost` | court | the collar worn |
| `faith_in_the_deliverers_friends` | faith | the temple question |
| `the_kalioth_remembered` | lore | the freed of the Kalioth |
| `the_ore_of_dunorum` | craft | the furnace and the hill roads |
| `plutondos_grain` | sea | the iron market |
| `the_smiths_law` | court | the smiths' law |
| `the_forge_companies` | war | the forge-companies (war only) |
| `the_kings_debt_carried` | old | the Fifth Age |

Per-focus picture keys are `regional_drak__<key>` (sprite `GFX_focus_zin_regional_drak__<key>`); subjects for each:

| Key | Name | Subject from the description |
| --- | --- | --- |
| `the_debt_to_plaventa` | The Debt to Plaventa | Forty years of ore and bread stand in the ledger of the league |
| `the_open_collar` | The Open Collar | The forge-houses stand with bare throats and swear the old oath again, the one the slave-smiths swore after Dardan |
| `the_forge_houses` | The Forge-Houses | A council of house-masters is seated beside the Forge-Master |
| `the_broken_hinge` | The Broken Hinge | Over every forge-door a smith hangs an open collar, snapped at its hinge |
| `the_arms_ledger` | The Arms Ledger | Every blade and mail-ring that leaves Castronuro is entered against the debt |
| `spoils_of_the_wells` | Spoils of the Wells | The forge-companies march beside the league and are paid in what they carry home |
| `a_separate_peace` | A Separate Peace | A rider from the camel lands of Noris offers the forge-houses peace on their own account |
| `the_measure_houses_court` | The Measure-Houses' Court | Castronuro's own advocate stands in the league's court and argues that the interest has been paid twice over |
| `pay_by_the_spear` | Pay by the Spear | The houses hire their companies out to the league's wars at a price named in advance |
| `the_caravan_war_spoils` | The Caravan War's Spoils | The two roads have come to blows |
| `free_of_the_ledger` | Free of the Ledger | The last page of the debt is turned |
| `a_free_ally` | A Free Ally | A new treaty is written in which Plaventa promises its protection and asks for nothing but fair prices |
| `runaways_of_sorkethia` | Runaways of Sorkethia | Men who have slipped their masters' rolls come to the forge-doors at night |
| `arms_hidden` | Arms Hidden | A season's blades go up the hill roads under charcoal sacks and are laid in dry caves |
| `dunorums_hills_rise` | Dunorum's Hills Rise | Envoys climb to the furnace hills with a broken hinge of iron as their token |
| `the_forge_rising` | The Forge-Rising | The forges are banked, the collar-bearers are turned out, and the forge-houses take down their old spears |
| `the_hammer_war` | The Hammer War | Castronuro's hammers do not stop day or night |
| `the_collar_cast_off` | The Collar Cast Off | The war is done and the forge-houses are their own |
| `arms_at_cost` | Arms at Cost | The houses agree to sell the league its arms at the price of the iron and not a copper more |
| `the_leagues_armoury` | The League's Armoury | The league's orders arrive on wagon after wagon with gold in the first |
| `faith_in_the_deliverers_friends` | Faith in the Deliverer's Friends | When Stabilo kneels, Drak kneels behind it |
| `the_kings_forges` | The King's Forges | The King in the East orders helms by the thousand and pays in coin that does not run short |
| `our_court_kneels_to_no_god` | Our Court Kneels to No God | Castronuro will not take the Deliverer's bread, even if Plaventa does |
| `count_the_temple_gold` | Count the Temple Gold | The house-masters send their own tally-men into the Faith's lending-houses to see where the gold goes |
| `the_kalioth_remembered` | The Kalioth Remembered | An old chronicle of the slave-smiths is unrolled on the forge-hall floor |
| `the_rolls_read_together` | The Rolls Read Together | Each year the houses of Castronuro and the freed villages sit with the slave rolls between them |
| `the_walled_diadem` | The Walled Diadem | Erco walled up the diadem of the Kalioth and never let it out |
| `the_freed_league` | The Freed League | Those who broke their masters stand together under one open collar |
| `the_slave_mines_tin` | The Slave-Mines' Tin | The villages of the old mines still dig, free now and paid |
| `the_no_masters_oath` | The No-Masters' Oath | Each member of the league swears on its own hinge that none of them will be made another's subject |
| `the_ore_of_dunorum` | The Ore of Dunorum | The miners above Castronuro sell their ore by the cartload |
| `dig_the_furnace_deeper` | Dig the Furnace Deeper | The great furnace is sunk another fathom into the hill, where the rock is warm to the hand |
| `the_sulphur_seam` | The Sulphur Seam | The shafts break into yellow rock that stinks and burns |
| `the_waking_braved` | The Waking Braved | The houses learn to read the hill: the hot springs, the cracked well, the dead birds |
| `the_furnace_quenched` | The Furnace Quenched | A letter from Mora begs the forge-houses not to stir the deep |
| `the_lakes_thanks` | The Lake's Thanks | The lake realms hold a feast for the smiths who let their depths be |
| `the_brow_lamps` | The Brow-Lamps | Dunorum's miners go out at night with lamps bound to their brows |
| `charcoal_from_the_hills` | Charcoal from the Hills | The charcoal burners are given a share of the forge's earnings and a place at the house tables |
| `the_hill_forges` | The Hill Forges | Small forges are raised in valleys that no road reaches |
| `the_refuge_in_the_hills` | The Refuge in the Hills | Stores, anvils and the house seals are carried up to the hidden forges |
| `one_people_of_the_furnace` | One People of the Furnace | The forge-houses and the hill miners sit at one table and are asked whether they are one people |
| `plutondos_grain` | Plutondo's Grain | The granary lords of Plutondo trade bread for iron, pound for pound |
| `castronuros_market` | Castronuro's Market | A market is opened at the east gate where any merchant may buy, whether or not the league likes his face |
| `arms_for_both` | Arms for Both | A smith is a smith |
| `the_gold_road_forges` | The Gold Road's Forges | Forges are set up at the Gold Road's stations, where caravans stop to mend |
| `smiths_for_hire` | Smiths for Hire | A court asks for smiths to mend its armour and arm its guard, and Castronuro sends them with a bill |
| `the_price_of_iron` | The Price of Iron | Each year the houses name a price for the East's iron |
| `the_iron_embargo` | The Shut Forges | A realm that has wronged Castronuro may find that no forge in it will take its order for a year |
| `the_iron_market_moot` | The Iron Market's Moot | The buyers of arms from every court meet under Castronuro's roof and agree the price for ten years |
| `the_smiths_law` | The Smiths' Law | The houses write down their law for the first time |
| `the_masterwork_trial` | The Masterwork Trial | A Forge-Master shall be chosen by the best work of his hand, not by his father's name |
| `the_apprentices_of_the_east` | The Apprentices of the East | Courts send their sons to learn at Castronuro, and Castronuro learns their courts in turn |
| `the_houses_seal` | The Houses' Seal | No blade leaves the gate unless a house has stamped it |
| `the_debt_courts` | The Debt Courts | Quarrels of money between house and house go before a bench of old smiths, who settle them before supper |
| `the_forge_companies` | The Forge-Companies | The houses form their men into companies under their own banners |
| `the_siege_smiths` | The Siege-Smiths | The forge-masters who made gates now make the engines to break them |
| `castronuro_held` | Castronuro Held | The walls of the forge-city are thickened with slag and old iron, and the cisterns are deepened |
| `arms_on_the_road` | Arms on the Road | Wagons of new arms go up the road to the front every week, and the broken ones come back on the same wagons to be remade |
| `the_forge_levy` | The Forge Levy | The apprentices lay down their tongs and are given spears |
| `the_bronze_ox_command` | The Bronze Ox's Command | A joint command with the league: one horn for the march, one for the stand, and the Forge-Master at the league captain's side |
| `the_kings_debt_carried` | The King's Debt Carried | The King is dead, and the tallies he left behind fall upon the court that served him |
| `arms_for_the_heirs` | Arms for the Heirs | Every court that claims a piece of the King's lamp wants spears for the claim |
| `the_kalioths_heir_refused` | The Kalioth's Heir Refused | A claimant to the diadem of the Kalioth comes out of the chaos with a band of old overseers |
| `the_collar_question` | The Collar Question | Plaventa asks whether Drak will be free or bound |
| `into_the_compact` | Into the Compact | Drak signs the Compact |
| `the_free_forges` | The Free Forges | Drak will stay outside any crown of cities |
| `the_last_collar_melted` | The Last Collar Melted | The last collar of the Kalioth, kept for three hundred years in a chest, is carried to the furnace and cast into a bell |
| `the_powder_forges` | The Powder Forges | The salt that thunders has been found |
| `the_easts_gunsmiths` | The East's Gunsmiths | Every court of the East wants tubes of iron that throw fire, and no one makes them as well |
| `the_gunsmiths_guild` | The Gunsmiths' Guild | A guild is chartered abroad under Castronuro's seal |

Decision and category sprites in use (defined in the mod's existing `.gfx` files): `GFX_idea_zin_ledger_coins`, `GFX_idea_zin_coin_chest`, `GFX_idea_zin_workshop_tools`, `GFX_idea_zin_chain_broken`, `GFX_idea_zin_foundry_fire`, `GFX_idea_zin_great_warship`, `GFX_idea_zin_levy_muster`.

## Future work and ideas

- Build the Thunder Salt system, then fill `hooks.thunder_salt`.
- Fill Sorkethia in the pending table when roster v2 adds it.
- A Furnace Waking that also pushes ash onto neighbouring states, if the East breath is accepted.
- A house seal on the iron sold abroad that a buyer can be blamed for in war.

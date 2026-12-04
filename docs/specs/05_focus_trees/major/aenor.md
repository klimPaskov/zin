# Aenor focus tree

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026. **Priority:** 4. **Phase:** 4.

**Superseded in part (28 November 2026):** the tree's rework (`docs/plans/aenor_rework/plan.md`, approved by the lead under owner answer 286 on 27 November 2026) replaces the Design and Implementation sections below: 139 focuses in sixteen blocks, the Crown's Hand, the Mantle of Aen and the rework's decisions. Its build departures are in `docs/plans/aenor_rework/build_notes.md`, and its positions in `docs/design/focus/aenor.json`. The Purpose and Lore basis sections still stand. Merging the plan into this spec is queued for the documentation pass after the Fifth Age tree.

## Purpose

Aenor's tree is the deepest in ZIN: 130 focuses that carry the Middle Kingdom from the gilded, peaceful court of 4A 1748 through the Golden King's murder, the four-camp succession, the War of the Last Crowns and, on the historical path, Einar's coronation in 4A 1760. It drives the systems of [../../04_mechanics/aenor_court_and_succession.md](../../04_mechanics/aenor_court_and_succession.md): `zin_court_corruption`, `zin_council_influence`, `zin_concord_loyalty`, the Golden Cause, the death clock and the succession camps. Data file: `docs/design/focus/aenor.json` (tree id `aenor`, tier `major`, countries `["Aenor"]`). The tree is loaded by original tag, so every Aenor civil-war breakaway uses it too. In the game today Aenor runs the interim Long Peace tree; this tree replaces it for Aenor when it is compiled.

## Lore basis

| Element | Status |
| --- | --- |
| The Golden King sells offices, rewards flatterers, keeps a strong army, founds the Golden Cause | established |
| The temples of the Deliverer and the King's councillors govern behind the throne | established; Houses of the First Light, Chancellor Merovan proposed |
| Aenor leads the Oath of Parim of 26 dominions; Selen's rangers, Kilinti's ents, Hirolon's giants, Hunhun's riders, Kingson behind the Great Wall, Aenoro on Aenor Isle | established names; charters and Oath constitution proposed |
| Mirolon warned of the Ember Lands (4A 1736), fishermen saw black ships (4A 1744) | proposed dates for established dangers |
| The Golden King's murder, Aurevan's crowning, Einar denounced, Afrit's flight east, westerners in Parim, Einar hailed and crowned | established outline; dates proposed |
| The four succession camps | established; their mechanics proposed |
| Every focus, name, number, spirit and event below | **proposed** |

Open questions the tree never closes: the Golden King's name and heirs, Merovan's fate, whether the Golden Cause formally survives, what the Necklace of the Abyss does to Einar, the Huhun/Hunhun spelling.

## Design

### Rules for the whole tree

- **Peaceful start.** The first-era branches (rows 0–6) are court, economy, Oath, Golden Cause, temples and army preparation. No first-era focus declares war except *Pacify the Bloody Forest*, a deliberate choice against a hostile enclave (AI weight 0 before the King's death).
- **War branches** unlock only from story flags (`zin_golden_king_dead`, `zin_war_of_last_crowns`, `zin_western_crossing`, `zin_leren_withdrawal`, `zin_volgan_marches`, `zin_zol_rising`, `zin_einar_returned`) or a deliberate focus (*Mobilise the Realm*, *Restore the Charters by Force*).
- **The secret.** No focus or event text visible before `zin_afrit_revealed` names Afrit or calls the Deliverer a demon. The Faithful branch reads as a benevolent god-king's reign. Texts that change after the reveal use scripted localisation keyed on that flag.
- **The stranger's name.** Focus names are visible to every player at every date, so no focus name says "Einar" or "son of Ein" before `zin_einar_named` (decision D4). *Son of Ein, Son of Aen* is two-faced (decision D7): before `zin_einar_named` it reads *The Hailed King's Claim*; its description uses scripted localisation on the same global flag.
- **Era gating.** Succession branches open by `zin_aenor_ruling_camp` (the mechanic's scripted triggers `zin_aenor_ruled_by_court`, `_faithful`, `_dominions`, `_host`, `_captains`). They are not mutually exclusive with each other, because the historical path passes through three of them in turn (Faithful, Captains' Regency, Host). A branch whose camp loses power stops: **every** focus of branches H, I, K and L carries its branch condition in `available` (H `check zin_aenor_ruled_by_court`; I `check zin_aenor_ruled_by_faithful`; K `check zin_aenor_ruled_by_host` or `flag zin_aenor_hailed_king`; L `check zin_aenor_ruled_by_captains`), and every focus of branch J after its root carries `not check zin_aenor_ruled_by_faithful`. The tables show the condition only on each root.

### Effect notation in the tables

Effects use the compiler vocabulary of [../00_format_and_compiler.md](../00_format_and_compiler.md), abbreviated:

- `political_power 50`, `stability 0.03`, `war_support 0.05`, `army_experience 10`, `navy_experience 10`, `manpower 5000` as in the vocabulary.
- `add_spirit k`, `remove_spirit k`, `swap_spirit k1→k2`, `timed_spirit k 365`. Keys without a `zin_` prefix are this tree's spirits (compiled `zin_aenor_<key>`); full ids (`zin_aenor_…`) are mechanic ideas from the mechanics spec, which the compiler accepts and checks (integration decision S9).
- `call name(v)` = `{ "call": "name", "args": { "value": v } }`. `call name{camp: host, value: 10}` passes named arguments (`call zin_aenor_delay_death_clock{days: 120}` passes `days`).
- Shorthand calls: `corruption(v)` = `call zin_aenor_add_court_corruption(v)`; `council(v)` = `call zin_aenor_add_council_influence(v)`; `loyalty_all(v)` = `call zin_aenor_add_concord_loyalty_all(v)`; `lost_cause(v)` = `call zin_aenor_add_lost_cause(v)`; `camp(c, v)` = `call zin_aenor_add_camp_support{camp: c, value: v}`.
- `building type level where`: `where` is `capital`, `random_owned`, `random_coastal` or a site key: `great_lake_ports` (trigger `zin_is_site_great_lake_ports`, requested from the key sites spec) or `great_wall` (`zin_is_site_great_wall`), resolved through the `zin_is_site_*` triggers of [../../01_map/02_key_sites.md](../../01_map/02_key_sites.md). Building types are the game's: `industrial_complex`, `arms_factory`, `dockyard`, `infrastructure`, `naval_base`, `bunker`, `coastal_bunker`.
- `research c b ×n` = `{ "research": { "categories": [c], "bonus": b, "uses": n } }`. `land_doctrine` is a doctrine category: in 1.19.3 the compiler writes `add_doctrine_cost_reduction` for it and `add_tech_bonus` for technology categories. `construction_tech` is the game's category, kept until the economy spec renames it; naval bonuses name the warfare spec's `zin_cat_galleys` (vanilla `naval_equipment` until the warfare stage replaces the technologies).
- `equipment arms n` = `{ "equipment": { "type": "zin_arms_equipment", "amount": n } }`, the warfare spec's arms archetype (vanilla `infantry_equipment` until the warfare stage lands).
- `event k` fires this tree's event `k`; `event_for Country k` fires it for that country.
- `for Country [ … ]` = `for_country`.
- `zin_aenor_*` effects named with `call` are the mechanic's, except the four the tree declares itself (Implementation).

AI notes give `base` and multipliers. "hist" means `zin_rule_historical_path = HISTORICAL` (at `PLAUSIBLE` the historical choice gets the historical-path spec's ×3 favour instead, [06_historical_path_and_ai.md](../../03_gameplay/06_historical_path_and_ai.md)); "alt" otherwise.

### Layout

| Rows | Columns | Route | Focuses |
| --- | --- | --- | ---: |
| 0–2 | 4–52 | The trunk | 8 |
| 3–11 | 0–9 | Hold by Gold | 26 |
| 12–18 | 0–8 | The Regency of Gold | 19 |
| 3–9 | 10–18 | Hold by Law: the Charters | 23 |
| 9–16 | 10–19 | The Oath of Equals | 17 |
| 3–12 | 20–28 | Hold by Iron: the Army and the Strait | 22 |
| 8–18 | 20–29 | The Captains | 19 |
| 3–11 | 30–40 | The Pledges and the Treaty Lands | 15 |
| 5–18 | 30–41 | The Wall and the Far Shore | 23 |
| 3–16 | 42–48 | The Golden Cause | 20 |
| 11–18 | 42–49 | The South | 18 |
| 3–8 | 50–57 | The Temples and the Gilded Viceroy | 20 |
| 10–16 | 50–57 | The King Endures | 17 |
| 3–15 | 58–70 | The Heir and the Mantle | 31 |
| 3–9 | 72–77 | Parim Alone: the Crown Ring | 12 |
| 16–21 | 30–40 | Aenor Beset (the war band) | 16 |
| 23–28 | 4–14 | Fifth Age: The Mending | 14 |
| 23–26 | 20–30 | Fifth Age I: The King's Peace | 12 |
| 23–27 | 38–46 | Fifth Age II: The Long Mending | 10 |
| 23–28 | 52–55 | Fifth Age III: The Crown Ring | 8 |
| 23–27 | 64–70 | Fifth Age IV: Under Another's Star | 10 |
| 24–28 | 72–76 | Fifth Age: The late age | 6 |
| | | **Total** (Fourth Age 306, Fifth Age band 60) | **366** |

Width: columns 0–77 (78, the lead's ruling of 28 November 2026); depth: rows 0–28 (29). Each route keeps a column group; the Fifth Age band sits below the war band behind `allow_branch` (`zin_aenor_fifth_age_open`). The layout is a layered pass tuned against the focus inspector's connector metrics (`docs/plans/aenor_rework/build_notes.md`). Rows marked pending wait on `tools/content/data/aenor_places.json` and are left out of the compiled game. What each focus does and why is in `docs/plans/aenor_rework/plan.md` section 13 and `restructure_addendum.md`; the tables below are the design file's.

### The trunk

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_golden_court | The Golden Court | — | — | 5,0 | 35 | event court_feast; political_power 50; zin_aenor_add_court_corruption(3) | — |
| the_crowns_old_rights | The Crown's Old Rights | the_rolls_of_debt | — | 25,1 | 35 | event rolls_of_claim; flag zin_aenor_open_old_rights; flag zin_aenor_open_pay_remount [pending]; flag zin_aenor_open_pay_iron [pending] | — |
| the_rolls_of_debt | The Rolls of Debt | — (available: the_golden_court) | — | 34,0 | 35 | event rolls_of_debt | — |
| the_oath_summoned | The Oath Summoned | — (available: the_golden_court) | — | 118,0 | 35 | event oath_summoned | — |
| the_temples_due | The Temples' Due | the_golden_court | — | 5,1 | 35 | event temples_due | — |
| the_gold_way | The Gold Way | — (available: the_rolls_of_debt) | — | 82,0 | 35 | zin_crown_hand_gold_focus_large; zin_fall_add_gilt(5) | — |
| the_law_way | The Law Way | — (available: the_oath_summoned) | — | 140,0 | 35 | zin_crown_hand_law_focus_large; zin_aenor_add_concord_loyalty_all(5) | — |
| the_iron_way | The Iron Way | the_rolls_of_debt | — | 52,1 | 35 | zin_crown_hand_iron_focus_large; war_support 0.03 | — |

### Hold by Gold

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| sale_of_offices | The Sale of Offices | the_gold_way | audit_treasury | 67,1 | 70 | flag zin_aenor_open_sell_seat; zin_crown_hand_gold_focus_large; flag zin_fall_way_gold; zin_fall_add_gilt(5); zin_aenor_add_court_corruption(8); timed_spirit offices_for_sale 365 | — |
| audit_treasury | Audit the Royal Treasury | the_gold_way | sale_of_offices | 71,1 | 70 | event auditors_ledger; zin_crown_hand_law_focus_large; flag zin_fall_way_law; flag zin_aenor_open_pay_remount [pending]; flag zin_aenor_open_pay_iron [pending] | — |
| gilded_halls | Gild the Halls of Parim | sale_of_offices | — | 65,2 | 70 | flag zin_aenor_open_triumph; zin_fall_add_gilt(10); zin_aenor_add_court_corruption(5); add_spirit gilded_parim | — |
| merchant_princes | The Merchant Princes | sale_of_offices | — | 68,2 | 70 | flag zin_aenor_open_borrow_houses; zin_aenor_add_court_corruption(3); add_spirit merchant_houses; building industrial_complex 1 capital | — |
| honest_ledgers | Honest Ledgers | audit_treasury | — | 71,2 | 70 | flag zin_aenor_open_reswear; flag zin_aenor_open_honest_ledgers; zin_aenor_add_court_corruption(-5); add_spirit honest_accounts | — |
| court_of_accounts | The Court of Accounts | honest_ledgers | — | 71,3 | 70 | flag zin_aenor_open_recall_office; flag zin_aenor_accounts_court; zin_aenor_add_court_corruption(-10); zin_aenor_add_council_influence(-3); add_spirit royal_auditors | — |
| crown_purse | The Crown's Purse | the_gold_way (available: gilded_halls or merchant_princes or court_of_accounts) | — | 76,1 | 70 | flag zin_aenor_open_buy_rolls; zin_economy_add_gold(150); political_power 50 | — |
| golden_jubilee | The Golden Jubilee | crown_purse | reform_the_court | 73,2 | 35 | event jubilee; zin_crown_hand_gold_focus_jump; zin_fall_add_gilt(20); zin_aenor_add_council_influence(10); zin_aenor_add_court_corruption(5); timed_spirit jubilee_celebrations 180 | — |
| reform_the_court | Reform the Court | crown_purse | golden_jubilee | 75,2 | 70 | zin_aenor_honest_court; zin_crown_hand_law_focus_jump; event seals_returned; zin_aenor_add_court_corruption(-15); remove_spirit gilded_parim | — |
| ledger_of_heirs | The Ledger of Heirs | crown_purse | — | 77,2 | 70 | event ledger_of_heirs | — |
| great_lake_ports | The Great Lake Ports | the_gold_way | — | 97,1 | 70 | event mouth_of_the_lake; building naval_base 2 great_lake_ports | — |
| roads_of_parim | The Roads of Aen | great_lake_ports | — | 93,2 | 70 | flag zin_aenor_open_mend_roads; building infrastructure 1 capital; research 0.5 1 | — |
| royal_mint | The Royal Mint | great_lake_ports | — | 96,2 | 70 | flag zin_aenor_royal_mint; flag zin_aenor_open_jubilee_coin; building industrial_complex 1 capital | — |
| kingdom_of_plenty | A Kingdom of Plenty | universities | — | 99,5 | 70 | flag zin_aenor_open_granaries; add_spirit realm_of_plenty | — |
| the_houses_credit | The Houses' Credit | merchant_princes | — | 68,3 | 35 | zin_economy_add_gold(200); zin_afrit_add_footholds(1); zin_aenor_add_court_corruption(5) | — |
| the_reckoning_deferred | The Reckoning Deferred | the_houses_credit | the_reckoning_met | 67,4 | 35 | zin_fall_add_gilt(10); zin_afrit_add_footholds(1) | — |
| the_reckoning_met | The Reckoning Met | the_houses_credit | the_reckoning_deferred | 69,4 | 35 | zin_economy_add_gold(-200); zin_afrit_add_footholds(-1); zin_aenor_add_court_corruption(-5) | — |
| the_bought_loyalty | Loyalty Bought | gilded_halls | — | 65,3 | 35 | zin_economy_add_gold(-150); zin_aenor_add_concord_loyalty_all(10) | — |
| the_crowns_pensioners | The Crown's Pensioners | the_bought_loyalty | — | 65,5 | 35 | zin_aenor_add_camp_support(1, 10); zin_aenor_add_concord_loyalty_all(5); zin_aenor_add_court_corruption(5) | — |
| the_great_triumph | The Great Triumph | golden_jubilee | — | 73,3 | 35 | event league_triumph; zin_fall_add_gilt(15); zin_aenor_add_lost_cause(5) | — |
| the_gilded_peace_bought | A Peace Bought in Gold | the_great_triumph | — | 73,4 | 35 | non_aggression Konori; zin_economy_add_gold(-100); zin_fall_add_gilt(5) | — |
| the_crown_bank | The Crown's Bank | royal_mint | — | 97,3 | 35 | zin_economy_add_gold(150); zin_afrit_add_footholds(-1) | — |
| the_safeton_bargain | The Safeton Bargain | great_lake_ports | — | 100,2 | 35 | zin_aenor_safeton_joins | — |
| the_houses_audited | The Houses Audited | court_of_accounts | — | 71,4 | 35 | zin_afrit_add_footholds(-1); zin_aenor_add_council_influence(-5); zin_economy_add_gold(100) | — |
| the_spectacle_of_aen | The Spectacle of Aen | crown_purse | — | 79,2 | 35 | event spectacle | — |
| the_age_of_gold | The Age of Gold | — (available: the_crowns_pensioners or the_gilded_peace_bought) | — | 65,6 | 70 | zin_crown_hand_gold_focus_jump; zin_fall_add_gilt(20); zin_aenor_jubilee_renewals | — |

### The Regency of Gold

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| regency_of_gold | The Regency of Gold | the_gold_way (available: crown_purse) | — | 87,1 | 35 | flag zin_aenor_open_buy_crown_back; add_spirit gold_regency; remove_spirit zin_aenor_interregnum | — |
| buy_the_captains | Buy the Captains | regency_of_gold | — | 83,2 | 35 | zin_aenor_buy_the_captains; zin_aenor_add_camp_support(court, 10); zin_aenor_add_court_corruption(5) | — |
| the_regencys_candidate | The Regency's Candidate | regency_of_gold | — | 85,2 | 70 | zin_afrit_crown_eronel; zin_aenor_eronel_unites_arcedor; zin_aenor_add_council_influence(10) | — |
| a_golden_peace | A Golden Peace | buy_the_captains | — | 83,3 | 70 | non_aggression Lerendor; non_aggression Gunwyn; zin_west_add_grudge_all(-10) | — |
| crush_the_pretenders | Crush the Pretenders | buy_the_captains or the_regencys_candidate | — | 80,3 | 70 | zin_aenor_wargoal_pretenders; zin_aenor_add_camp_support(host, -10); zin_aenor_add_camp_support(dominions, -10); war_support 0.05 | — |
| treasury_of_war | The Treasury of War | regency_of_gold (available: a_golden_peace or crush_the_pretenders) | — | 87,2 | 70 | flag zin_aenor_open_grey_company; add_spirit regency_war_chest; building arms_factory 2 random_owned | — |
| crown_kept_for_no_king | A Crown Kept for No King | crush_the_pretenders (available: treasury_of_war) | — | 79,4 | 70 | zin_aenor_gilded_crown; flag zin_aenor_regency_secure; zin_aenor_set_charter_all(golden); stability 0.05 | — |
| regency_seats_sold | The Regency's Seats Sold | regency_of_gold | regency_seats_sworn | 89,2 | 35 | zin_economy_add_gold(150); zin_aenor_add_court_corruption(10); zin_aenor_add_camp_support(1, 5) | — |
| regency_seats_sworn | The Regency's Seats Sworn | regency_of_gold | regency_seats_sold | 91,2 | 35 | zin_aenor_add_concord_loyalty_all(5); zin_aenor_add_court_corruption(-5); zin_crown_hand_law_focus_small | — |
| the_heirs_pressed | The Ledger's Heirs Pressed | ledger_of_heirs (available: regency_seats_sold or regency_seats_sworn) | — | 77,3 | 35 | claims_on Arcedor; zin_mantle_add_right(2, 10) | — |
| the_houses_crown_loan | The Houses' Crown Loan | regency_seats_sold | — | 89,3 | 35 | zin_economy_add_gold(300); zin_afrit_add_footholds(1); zin_aenor_add_council_influence(5) | — |
| the_first_crown_bought | The First Crown Bought Back | the_heirs_pressed (available: buy_the_captains) | — | 77,4 | 70 | zin_mantle_add_right(1, 30); zin_mantle_open; zin_aenor_add_concord_loyalty(10) | — |
| the_boy_kings_court | The Boy-King's Court | the_regencys_candidate | — | 85,3 | 35 | event boy_kings_court | — |
| regency_lamp_peace | The Regency's Peace with the Lamp | a_golden_peace | regency_defies_lamp | 83,4 | 35 | zin_aenor_add_council_influence(10); zin_fall_add_gilt(5); zin_aenor_add_camp_support(2, 5) | — |
| regency_defies_lamp | The Regency Defies the Lamp | a_golden_peace or crush_the_pretenders | regency_lamp_peace | 85,4 | 35 | zin_aenor_clear_footholds; zin_aenor_add_council_influence(-15) | — |
| the_gilded_offices | The Gilded Offices | treasury_of_war | — | 87,3 | 35 | zin_fall_add_gilt(10); zin_aenor_add_court_corruption(5); zin_aenor_jubilee_renewals | — |
| the_regency_marches | The Regency Marches | crush_the_pretenders | — | 81,4 | 35 | zin_aenor_set_charter_all; zin_crown_hand_iron_focus_small | — |
| the_regencys_law | The Regency's Law | crown_kept_for_no_king | — | 79,5 | 70 | zin_aenor_goal_charters_kept; zin_aenor_add_concord_loyalty_all(5) | — |
| the_gilded_crown_offered | The Gilded Crown Offered | the_regencys_law | — | 79,6 | 70 | zin_mantle_by_consent; zin_mantle_add_right(0, 10) | — |

### Hold by Law: the Charters

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| middle_kingdom_concord | The Oath of Parim | the_law_way | — | 140,1 | 70 | flag zin_aenor_charters_open; zin_aenor_goal_charters_kept; zin_aenor_add_concord_loyalty_all(3); political_power 25 | — |
| convene_the_concord | Convene the Oath Moot | middle_kingdom_concord | — | 131,2 | 35 | zin_aenor_convene_concord_council; flag zin_aenor_open_concord_council | — |
| royal_envoys | Royal Envoys to the Dominions | middle_kingdom_concord | — | 136,2 | 35 | flag zin_aenor_open_charters_offered; flag zin_aenor_envoys; zin_aenor_add_concord_loyalty_all(3) | — |
| golden_charters | The Golden Charters | convene_the_concord | charters_renewed | 129,3 | 70 | flag zin_aenor_golden_charters_open; zin_crown_hand_gold_focus_small; zin_aenor_add_court_corruption(5); political_power 50 | — |
| charters_renewed | The Charters of Parim Renewed | convene_the_concord | golden_charters | 131,3 | 70 | flag zin_aenor_free_charters_open; zin_crown_hand_law_focus_small; event keep_the_seal to Corogon; zin_aenor_add_concord_loyalty_all(8); zin_aenor_add_court_corruption(-3) | — |
| concord_levies | The Oath Levies | golden_charters | — | 129,4 | 70 | flag zin_aenor_open_concord_levy; add_spirit levies_of_the_concord; zin_aenor_add_concord_loyalty_all(-3) | — |
| selen_accord | An Accord with Selen | middle_kingdom_concord (available: charters_renewed or royal_envoys) | — | 139,2 | 70 | event selen_accord to Selen | — |
| asgard_isle | The Isle of Aenoro | royal_envoys | — | 137,3 | 35 | event tide_moot_sits to Aenoro; zin_mantle_add_right(7, 30); Aenoro: zin_aenor_add_concord_loyalty(10) | — |
| peoples_of_the_concord | The Peoples of the Oath | middle_kingdom_concord (available: selen_accord or concord_levies) | — | 146,2 | 70 | event treaty_renewal to Hirolon; event treaty_renewal to Kilinti; event treaty_renewal to realm:dovhrim [pending]; Hunhun: zin_aenor_add_concord_loyalty(10); army_experience 10 | — |
| common_army | The Common Army of the Oath | peoples_of_the_concord | — | 141,3 | 70 | zin_aenor_rule_leader_calls; add_spirit common_army_drill | — |
| concord_reborn | The Oath Reborn | common_army | — | 141,4 | 70 | zin_aenor_goal_oath_reborn; add_spirit concord_renewed; zin_aenor_add_concord_loyalty_all(10) | — |
| the_seat_of_tavunel | The Seat of Tavunel | charters_renewed or golden_charters | — | 127,4 | 35 | zin_aenor_reswear_leimon_seat; zin_mantle_add_right(1, 10) | place:seat_leimon |
| the_seat_of_rodenel | The Seat of Rodenel | charters_renewed or golden_charters | — | 133,4 | 35 | zin_mantle_add_right(2, 15); Arcedor: zin_aenor_add_concord_loyalty(10) | — |
| the_seat_of_belmora | The Seat of Belmora | charters_renewed or golden_charters | — | 131,4 | 35 | zin_mantle_add_right(4, 15); Eronola: zin_aenor_add_concord_loyalty(10) | — |
| the_seat_of_suvaira | The Seat of Suvaira | asgard_isle | — | 137,4 | 35 | zin_mantle_add_right(7, 15); Aenoro: zin_aenor_add_concord_loyalty(10) | — |
| the_charters_offered | The Charters Offered | royal_envoys | — | 135,3 | 35 | zin_aenor_invite_free_dominions; zin_aenor_add_concord_loyalty_all(5) | — |
| the_charter_of_selen | The Charter of Selen | selen_accord | — | 139,3 | 35 | guarantee Selen; Selen: zin_aenor_add_concord_loyalty(15) | — |
| the_oath_rules_rewritten | The Oath's Rules Rewritten | middle_kingdom_concord (available: concord_levies or the_charters_offered) | — | 148,2 | 35 | zin_aenor_rule_leader_calls; zin_crown_hand_law_focus_small | — |
| the_oath_moot_yearly | The Yearly Moot | convene_the_concord | — | 133,3 | 35 | zin_aenor_convene_concord_council; zin_aenor_add_concord_loyalty_all(5) | — |
| the_free_members_ask | The Free Members Ask | the_charters_offered (available: peoples_of_the_concord) | — | 135,4 | 35 | zin_aenor_set_charter_all; zin_aenor_add_concord_loyalty_all(5) | — |
| the_charters_kept | The Charters Kept | the_free_members_ask (available: the_oath_rules_rewritten) | — | 135,5 | 70 | zin_aenor_goal_charters_kept; zin_mantle_one_fewer | — |
| the_charter_of_the_peoples | The Charter of the Peoples | peoples_of_the_concord | — | 151,3 | 35 | Kilinti: zin_aenor_add_concord_loyalty(10); Hirolon: zin_aenor_add_concord_loyalty(10); Hunhun: zin_aenor_add_concord_loyalty(10); guarantee Kilinti | — |
| the_kingson_charter | The Kingson Charter | the_charter_of_the_peoples | — | 151,4 | 35 | guarantee Kingson; Kingson: zin_aenor_add_concord_loyalty(15) | — |

### The Oath of Equals

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| concord_of_equals | The Oath of Equals | peoples_of_the_concord | — | 146,3 | 35 | zin_aenor_rule_free_join; flag zin_aenor_free_charters_open; zin_aenor_set_charter_all(free); zin_aenor_add_concord_loyalty_all(10) | — |
| speakers_council | The Speakers' Council | concord_of_equals | — | 143,4 | 70 | zin_aenor_free_crowns; add_spirit speakers_concord; political_power 50 | — |
| letters_to_the_free | Letters to the Free Dominions | concord_of_equals | — | 145,4 | 35 | zin_aenor_invite_free_dominions | — |
| common_defence | A Common Defence | speakers_council | — | 143,5 | 70 | zin_aenor_goal_common_defence; add_spirit defence_pact | — |
| equal_tolls | Equal Tolls | speakers_council or letters_to_the_free | — | 145,5 | 70 | event equal_tolls to Safeton; event equal_tolls to Lerendor; zin_aenor_add_concord_loyalty_all(5) | — |
| league_of_free_crowns | The Open Oath | common_defence | — | 143,6 | 70 | event league_invite to Mirolon; event league_invite to Lerendor; event league_invite to Gunwyn | — |
| the_concord_stands | The Oath Stands | league_of_free_crowns or equal_tolls | — | 143,7 | 70 | flag zin_fall_law_holds; flag zin_aenor_concord_of_equals; zin_mantle_by_consent; add_spirit concord_stands | — |
| universities | The Universities of Parim and Selen | guild_halls or lake_shipwrights or eastern_caravans | — | 99,4 | 70 | event physicians_chairs | — |
| a_speaker_for_the_oath | A Speaker for the Oath | concord_of_equals | the_crown_in_council | 147,4 | 35 | zin_aenor_rule_free_join; zin_crown_hand_law_focus_large | — |
| the_crown_in_council | The Crown in Council | concord_of_equals | a_speaker_for_the_oath | 149,4 | 35 | zin_aenor_rule_leader_calls; zin_aenor_add_concord_loyalty_all(5) | — |
| the_ents_sworn | The Ents Sworn by Root | a_speaker_for_the_oath or the_crown_in_council | — | 148,5 | 35 | Kilinti: zin_aenor_add_concord_loyalty(15); non_aggression Kilinti | — |
| the_giants_sworn | The Giants Sworn by Stone | a_speaker_for_the_oath or the_crown_in_council | — | 152,5 | 35 | Hirolon: zin_aenor_add_concord_loyalty(15); guarantee Hirolon | — |
| the_riders_sworn | The Riders Sworn by Horse | a_speaker_for_the_oath or the_crown_in_council | — | 150,5 | 35 | Hunhun: zin_aenor_add_concord_loyalty(15); guarantee Hunhun | — |
| no_realm_breaks | No Realm Breaks | the_ents_sworn or the_giants_sworn or the_riders_sworn (available: speakers_council) | — | 147,6 | 70 | flag zin_fall_law_holds; zin_aenor_add_concord_loyalty_all(10) | — |
| the_mantling_by_consent | The Mantling by Consent | no_realm_breaks | — | 147,7 | 70 | zin_mantle_by_consent; zin_mantle_add_right(0, 15) | — |
| the_equals_tolls | Tolls Among Equals | equal_tolls | — | 145,6 | 35 | zin_aenor_equal_tolls_accept; zin_economy_add_gold(-50); zin_aenor_add_concord_loyalty_all(5) | — |
| the_free_crowns | The Crowns Set Free | the_mantling_by_consent (available: the_concord_stands) | — | 147,8 | 70 | zin_aenor_free_crowns; zin_crown_hand_law_focus_jump | — |

### Hold by Iron: the Army and the Strait

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| royal_army | The Royal Army of Aenor | the_iron_way | — | 52,2 | 70 | event muster_at_parim; army_experience 10 | — |
| commissions_for_sale | Commissions for Sale | royal_army | commissions_by_merit | 48,3 | 35 | flag zin_aenor_commissions_sold; zin_crown_hand_gold_focus_small; zin_economy_add_gold(150); zin_aenor_add_court_corruption(5); add_spirit bought_commissions | — |
| commissions_by_merit | Commissions by Merit | royal_army | commissions_for_sale | 46,3 | 70 | zin_aenor_merit_captains; zin_crown_hand_iron_focus_small; zin_aenor_add_court_corruption(-3); add_spirit merit_commissions | — |
| golden_guard | The Golden Guard | royal_army (available: commissions_for_sale or commissions_by_merit) | — | 58,3 | 70 | flag zin_aenor_open_golden_guard; zin_aenor_raise_golden_guard; add_spirit guard_of_gold | — |
| the_captains_oath | The Captains' Oath | commissions_by_merit | — | 46,4 | 70 | flag zin_aenor_captains_oath; zin_aenor_add_camp_support(host, 10) | — |
| kings_host | The King's Host | golden_guard | — | 57,4 | 70 | flag zin_aenor_open_strike_roll; zin_crown_hand_iron_focus_large; add_spirit host_of_the_king; equipment zin_arms_equipment 2000 | — |
| restore_by_force | Restore the Charters by Force | kings_host | — | 53,5 | 70 | flag zin_aenor_restore_by_force; flag zin_fall_way_iron; zin_crown_hand_iron_focus_small; war_support 0.05; zin_aenor_add_concord_loyalty_all(-10) | — |
| mobilise_the_realm | Mobilise the Realm | kings_host (available: strait_fortresses or the_captains_oath) | — | 55,5 | 70 | zin_aenor_war_footing; flag zin_aenor_open_lake_levy; add_spirit realm_mobilised; war_support 0.05 | — |
| strait_fortresses | The Neutral Landing | royal_army | — | 50,3 | 70 | event double_charter to Fotan; building coastal_bunker 1 random_coastal | — |
| the_pilots_quay | The Steersmen's Quay | strait_fortresses | — | 53,4 | 70 | zin_aenor_claim_pilots_quay; flag zin_aenor_open_ride_quay | place:pilots_quay |
| guild_halls | The Guild Court of Irosem | roads_of_parim | — | 93,3 | 70 | flag zin_aenor_open_mio_irosem [pending]; building arms_factory 1 capital; building industrial_complex 1 random_owned | — |
| kingdoms_armouries | The Kingdom's Armouries | kingdom_of_plenty | — | 99,6 | 70 | flag zin_aenor_open_armouries; building arms_factory 2 random_owned | — |
| the_march_garrisons | The March Garrisons | kings_host | — | 59,5 | 35 | event march_garrisons | — |
| the_golden_guard_doubled | The Golden Guard Doubled | golden_guard | — | 59,4 | 35 | zin_aenor_raise_golden_guard; zin_fall_add_gilt(5) | — |
| the_kings_engineers | The King's Engineers | kings_host | — | 61,5 | 35 | building bunker 2 great_wall; zin_crown_hand_iron_focus_small | — |
| the_captains_sworn | The Captains Sworn to the Crown | the_captains_oath | — | 46,5 | 35 | zin_aenor_add_concord_loyalty_all(5); zin_crown_hand_iron_focus_small | — |
| fotans_homage | Fotan's Homage | strait_fortresses | — | 51,4 | 35 | zin_aenor_fotan_homage | — |
| the_strait_watch | The Strait Watch | fotans_homage | — | 51,5 | 35 | guarantee Fotan; building coastal_bunker 1 random_coastal | — |
| lerendors_standing | Lerendor's Standing | strait_fortresses | — | 49,4 | 35 | opinion Lerendor opinion_pilots_courted true; zin_economy_add_gold(-50) | — |
| the_strait_tolls | The Strait Tolls | the_strait_watch (available: lerendors_standing) | — | 51,6 | 35 | zin_economy_add_gold(200); zin_fall_add_gilt(5); zin_west_add_grudge_all(5) | — |
| the_iron_roll | The Iron Roll | restore_by_force | — | 53,6 | 35 | zin_aenor_set_charter_all; zin_aenor_wargoal_pretenders | — |
| the_strait_held | The Strait Held | — (available: the_strait_tolls or the_iron_roll) | — | 51,7 | 70 | zin_crown_hand_iron_focus_jump; zin_mantle_add_right(7, 10); war_support 0.05 | — |

### The Captains

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| abandoned_throne | The Abandoned Throne | kings_host | — | 57,5 | 35 | zin_aenor_lift_lamps_peace [pending]; remove_spirit blessed_realm; remove_spirit first_light_houses; stability 0.05 | — |
| the_captains_rule | The Captains' Rule | abandoned_throne | — | 55,6 | 35 | zin_aenor_captains_party; flag zin_aenor_restore_by_force; add_spirit captains_command; army_experience 20 | — |
| open_temple_vaults | Open the Temple Vaults | abandoned_throne | — | 59,6 | 35 | zin_aenor_add_council_influence(-30); zin_aenor_clear_footholds; equipment zin_arms_equipment 3000; zin_economy_add_gold(300) | — |
| send_for_the_stranger | Send for the Stranger | the_captains_rule or open_temple_vaults | — | 61,7 | 35 | zin_oak_swear; zin_aenor_add_camp_support(host, 25); zin_aenor_add_lost_cause(10) | — |
| the_captains_compact | The Captains' Compact | the_captains_rule | — | 55,7 | 35 | event captains_compact | — |
| the_free_companies | The Free Companies Mustered | the_captains_rule | — | 53,7 | 35 | flag zin_aenor_open_grey_company; zin_economy_add_gold(-100) | — |
| the_iron_roll_of_the_march | The Rolls of the March | the_captains_compact | — | 54,8 | 35 | zin_aenor_set_charter_all; zin_crown_hand_iron_focus_small | — |
| the_rising_provoked | The Captains' Rising | the_captains_compact | the_rising_cancelled | 50,8 | 35 | zin_crown_hand_iron_focus_jump; zin_aenor_wargoal_pretenders; war_support 0.05 | — |
| the_rising_cancelled | The Rising Cancelled by Oath | the_captains_compact | the_rising_provoked | 52,8 | 35 | flag zin_aenor_captains_oath; zin_aenor_add_concord_loyalty_all(5) | — |
| the_walls_captains | The Wall's Captains Called South | the_captains_rule | — | 57,7 | 35 | guarantee Kingson; Kingson: zin_aenor_add_concord_loyalty(10); zin_crown_hand_iron_focus_small | — |
| the_captains_council | The Captains' Council at Parim | the_iron_roll_of_the_march (available: the_walls_captains) | — | 54,9 | 70 | event captains_council | — |
| restore_leimon | Leimon Taken Back | the_iron_roll_of_the_march | — | 50,9 | 35 | wargoal Leimon puppet_wargoal_focus | — |
| restore_arcedor | Arcedor Taken Back | the_iron_roll_of_the_march | — | 52,9 | 35 | wargoal Arcedor puppet_wargoal_focus | — |
| restore_eronola | Eronola Taken Back | the_iron_roll_of_the_march | — | 56,9 | 35 | wargoal Eronola puppet_wargoal_focus | — |
| restore_aenoro | Aenoro Taken Back | the_iron_roll_of_the_march | — | 58,9 | 35 | wargoal Aenoro puppet_wargoal_focus | — |
| the_temple_vaults_spent | The Temple Vaults Spent | open_temple_vaults | — | 59,7 | 35 | zin_economy_add_gold(300); zin_aenor_add_council_influence(-10); zin_afrit_add_footholds(-1) | — |
| the_captains_regency | The Captains' Regency | the_captains_council | — | 54,10 | 70 | zin_aenor_lift_lamps_peace; zin_crown_hand_iron_focus_large | place:lamp_shore |
| the_iron_crown | The Iron Crown | the_captains_compact (available: restore_leimon or restore_arcedor or restore_eronola or restore_aenoro or the_rising_cancelled; the_captains_council) | — | 60,8 | 70 | zin_crown_hand_iron_focus_jump; zin_aenor_set_charter_all; zin_fall_add_gilt(10) | — |
| the_iron_peace | The Iron Peace | the_iron_crown | — | 60,9 | 35 | non_aggression Konori; non_aggression Corogon; zin_aenor_add_concord_loyalty_all(5) | — |

### The Pledges and the Treaty Lands

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_remount_debt | The Remount Debt | the_crowns_old_rights | — | 34,2 | 70 | flag zin_aenor_open_ride_naizim; event remount_contract | place:naizim |
| the_treaty_lands | The Treaty Lands | the_remount_debt | — | 32,3 | 70 | flag zin_aenor_open_break_treaty; flag zin_aenor_open_redeem_pledge | place:tirizetume, place:cairn_foothills, place:boundary_oaks, place:eronola_royal_town |
| the_smelters_pledge | The Smelters' Pledge | great_wall | — | 11,2 | 70 | flag zin_aenor_open_owlmead; event iron_debt_reckoned | realm:dovhrim, place:gaeletanon |
| keep_the_treaties | Keep the Treaties | the_crowns_old_rights | break_the_treaties | 24,2 | 35 | non_aggression Konori; Hirolon: zin_aenor_add_concord_loyalty(10); Kilinti: zin_aenor_add_concord_loyalty(10); flag zin_aenor_open_renew_treaties | — |
| break_the_treaties | Break the Treaties | the_crowns_old_rights | keep_the_treaties | 28,2 | 35 | zin_crown_hand_iron_focus_small; flag zin_aenor_open_break_treaty | — |
| the_truce_of_the_remount | The Truce of the Remount Broken | break_the_treaties | — | 26,3 | 35 | Konori: wargoal Aenor take_state_focus; zin_crown_hand_iron_focus_small | place:tirizetume |
| the_cairn_accord_broken | The Cairn Accord Broken | break_the_treaties | — | 28,3 | 35 | Hirolon: zin_aenor_add_concord_loyalty(-40) | place:cairn_foothills |
| the_boundary_oaks_felled | The Boundary Oaks Felled | break_the_treaties | — | 30,3 | 35 | Kilinti: zin_aenor_add_concord_loyalty(-50); zin_economy_add_gold(100) | place:boundary_oaks |
| the_folding_terms_renounced | The Folding Terms Renounced | keep_the_treaties or break_the_treaties | — | 18,3 | 35 | zin_aenor_renounce_folding_terms; zin_mantle_add_right(4, 15) | place:eronola_royal_town |
| the_treaty_peace | The Treaty Peace | keep_the_treaties | — | 24,3 | 35 | non_aggression Corogon; non_aggression Kingson; zin_aenor_add_concord_loyalty_all(5); flag zin_aenor_open_treaty_envoys | — |
| pay_the_remount_debt | Pay the Remount Debt | the_remount_debt | press_the_remount_debt | 34,3 | 35 | zin_economy_add_gold(-300); flag zin_aenor_open_pay_remount; zin_fall_add_gilt(5) | place:naizim |
| press_the_remount_debt | Press the Remount Debt | the_remount_debt | pay_the_remount_debt | 36,3 | 35 | flag zin_aenor_open_ride_naizim; zin_crown_hand_iron_focus_small | place:naizim |
| pay_the_iron_debt | Pay the Iron Debt | the_smelters_pledge | take_back_owlmead | 10,3 | 35 | zin_economy_add_gold(-250); zin_fall_add_gilt(5) | place:gaeletanon |
| take_back_owlmead | Take Back Owlmead | the_smelters_pledge | pay_the_iron_debt | 12,3 | 35 | flag zin_aenor_open_owlmead; zin_crown_hand_iron_focus_small | place:gaeletanon |
| the_pledges_redeemed | The Pledges Redeemed | — (available: the_treaty_peace or the_truce_of_the_remount or the_cairn_accord_broken or the_folding_terms_renounced or pay_the_remount_debt or press_the_remount_debt or pay_the_iron_debt or take_back_owlmead) | — | 24,4 | 70 | zin_aenor_old_rights_cores; zin_fall_add_gilt(10) | — |

### The Wall and the Far Shore

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| great_wall | The Wall Gates | the_rolls_of_debt (available: the_crowns_old_rights) | — | 15,1 | 70 | flag zin_aenor_open_kingson_watch; flag zin_aenor_open_beacons [pending]; Kingson: zin_aenor_add_concord_loyalty(10); building bunker 1 great_wall | — |
| kingson_gate | The Gate of Kingson | great_wall | — | 15,2 | 70 | guarantee Kingson; Kingson: zin_aenor_event_diplomacy(access_to_aenor); flag zin_aenor_open_plateau [pending]; Kingson: building bunker 2 capital | — |
| the_waste_of_lororotume | The Waste of Lororotume | the_night_watch | — | 20,3 | 70 | flag zin_aenor_open_survey; event waste_claim | place:lororotume |
| sea_trade | Trade Across the Sea | the_rolls_of_debt (available: the_crowns_old_rights) | — | 43,1 | 70 | if: zin_holding_reinforce; ; event letters_from_corogon to Corogon; add_spirit sea_routes | — |
| the_kin_oath_renewed | The Kin-Oath Renewed | sea_trade | the_claims_of_discovery | 40,2 | 70 | event kin_oath to Kradlon; event kin_oath to Saopon; event kin_oath to Varnondor; flag zin_aenor_open_kin_oath | — |
| the_claims_of_discovery | The Claims of Discovery | sea_trade | the_kin_oath_renewed | 44,2 | 70 | zin_aenor_claims_of_discovery; wargoal Wennarith take_state_focus; zin_west_add_grudge_all(15) | — |
| the_old_rights_kept | The Old Rights Kept | the_treaty_lands or kingson_gate (available: the_night_watch or the_kin_oath_renewed or the_claims_of_discovery) | — | 14,4 | 70 | zin_aenor_old_rights_cores; zin_mantle_one_fewer | — |
| lake_shipwrights | The Calaron Yards | great_lake_ports | — | 98,2 | 70 | flag zin_aenor_open_mio_calaron [pending]; building dockyard 2 great_lake_ports; add_spirit fleet_of_the_lake | — |
| eastern_caravans | Gold for the Eastern Courts | royal_mint | — | 95,3 | 35 | event caravan_envoys to Noris; event caravan_envoys to Stabilo; event caravan_envoys to Alerhia; zin_economy_add_gold(-100) | — |
| the_wall_gates | The Wall Gates | great_wall | — | 17,2 | 35 | flag zin_aenor_open_wall_gates; building bunker 1 great_wall | place:paleron |
| kingsons_watch_paid | Kingson's Watch Paid | kingson_gate | — | 16,3 | 35 | Kingson: zin_aenor_add_concord_loyalty(20); zin_economy_add_gold(-100); flag zin_aenor_open_kingson_watch | — |
| the_wall_garrisoned | The Wall Garrisoned | kingsons_watch_paid (available: the_kings_engineers or the_wall_gates) | — | 16,4 | 35 | guarantee Kingson; zin_crown_hand_iron_focus_small; building bunker 1 great_wall | — |
| the_beacon_towns | The Beacon-Towns Chartered | great_wall | — | 19,2 | 35 | flag zin_aenor_open_beacons; flag zin_aenor_open_beacon_town_charter | realm:velmeron |
| the_waste_surveyed | The Waste Surveyed | the_waste_of_lororotume | — | 20,4 | 35 | flag zin_aenor_open_survey; zin_fall_add_gilt(3); flag zin_aenor_open_survey_waste | place:lororotume |
| dardan_raised | Raise Dardan Again | the_waste_surveyed | — | 20,5 | 70 | flag zin_aenor_open_raise_dardan; zin_economy_add_gold(-150) | place:dardan |
| the_far_shore_called | The Far Shore Called | sea_trade | — | 46,2 | 35 | event far_shore; flag zin_aenor_open_far_shore_ships | — |
| kin_of_kradlon | Kin of Kradlon | the_kin_oath_renewed | — | 38,3 | 35 | zin_aenor_kin_oath_sworn; non_aggression Kradlon | — |
| kin_of_saopon | Kin of Saopon | the_kin_oath_renewed | — | 40,3 | 35 | non_aggression Saopon; guarantee Saopon | — |
| kin_of_varnondor | Kin of Varnondor | the_kin_oath_renewed | — | 42,3 | 35 | non_aggression Varnondor; opinion Varnondor opinion_kin_remembered true | — |
| the_kin_crowns_bound | The Kin Crowns Bound | kin_of_kradlon or kin_of_saopon or kin_of_varnondor | — | 40,4 | 70 | zin_west_add_grudge_all(-10); zin_aenor_add_concord_loyalty_all(5) | — |
| the_western_coast_claimed | The Western Coast Claimed | the_claims_of_discovery | — | 44,3 | 35 | claims_on Wennarith; zin_west_add_grudge_all(10) | — |
| the_crown_port_reinforced | The Crown Port Reinforced | the_western_coast_claimed or the_kin_crowns_bound | — | 42,5 | 35 | if: zin_holding_reinforce | — |
| the_far_shore_held | The Far Shore Held | the_crown_port_reinforced | — | 42,6 | 70 | zin_mantle_add_right(0, 5); zin_fall_add_gilt(10); zin_aenor_old_rights_cores | — |

### The Golden Cause

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| oaths_of_the_lost_cause | The Oaths of the Golden Cause | the_oath_summoned | — | 118,1 | 35 | event grains_of_the_crown; zin_aenor_add_lost_cause(5); zin_aenor_add_concord_loyalty_all(5) | — |
| kings_league | The King's League | oaths_of_the_lost_cause | — | 116,2 | 70 | flag zin_aenor_open_honorary_crown; swap_spirit zin_aenor_lost_cause_court league_of_the_king; event honorary_crowns to Lerendor; event honorary_crowns to Gunwyn; event honorary_crowns to Girdon; event honorary_crowns to Coldor; event honorary_crowns to Dondor; zin_aenor_add_court_corruption(3) | — |
| frontier_companies | The Frontier Companies | oaths_of_the_lost_cause | — | 109,2 | 70 | flag zin_dusk_ride_open; zin_aenor_raise_frontier_company; zin_aenor_add_lost_cause(10) | — |
| scholars_of_the_cause | The Scholars of the Cause | oaths_of_the_lost_cause | — | 121,2 | 70 | flag zin_aenor_open_lantern_ward; flag zin_aenor_open_lifting_curse; event whispers_of_the_hunt; zin_aenor_add_council_influence(-5); zin_aenor_add_lost_cause(5) | — |
| watchers_on_the_wall | Watchers on the Wall | frontier_companies | — | 104,3 | 70 | zin_aenor_found_the_watch; add_spirit wall_watch; zin_aenor_add_lost_cause(5) | — |
| black_ships | The Black Ships | frontier_companies | — | 113,3 | 35 | event black_ships; zin_aenor_add_lost_cause(3) | — |
| old_genealogies | The Old Genealogies | scholars_of_the_cause | — | 121,3 | 70 | flag zin_aenor_genealogies; event rolls_of_aen; zin_mantle_add_right(3, 10) [pending]; zin_mantle_add_right(6, 10) [pending]; zin_mantle_add_right(7, 10); zin_aenor_add_lost_cause(5) | — |
| the_kings_tasters | The King's Tasters | old_genealogies | — | 119,4 | 35 | timed_spirit zin_aenor_kings_tasters 365; zin_aenor_delay_death_clock(120); zin_aenor_add_council_influence(-5) | — |
| the_hidden_hand | The Hidden Hand | the_kings_tasters | — | 119,5 | 70 | flag zin_aenor_hidden_hand_seen; flag zin_aenor_open_name_keepers_men; zin_aenor_add_council_influence(-5); if: zin_aenor_add_lost_cause(5); event hidden_hand | — |
| shield_of_the_concord | The Shield of the Oath | kings_league (available: southern_warnings or black_ships) | — | 115,3 | 70 | zin_aenor_raise_lost_cause_shield; zin_aenor_add_concord_loyalty_all(5) | — |
| proof_of_blood | Proof of Blood | old_genealogies | — | 122,4 | 70 | flag zin_aenor_proof_of_blood; zin_aenor_proof_shown; zin_aenor_add_camp_support(host, 15) | — |
| lost_cause_reborn | The Golden Cause Reborn | — (available: shield_of_the_concord or proof_of_blood) | — | 109,10 | 70 | global_flag zin_lost_cause_with_einar; zin_aenor_add_lost_cause(15); zin_aenor_add_camp_support(host, 20) | — |
| cause_answers_the_court | The Cause Answers the Court | oaths_of_the_lost_cause | cause_answers_the_frontier | 123,2 | 35 | zin_aenor_add_camp_support(1, 10); zin_aenor_add_lost_cause(5); zin_fall_add_gilt(5) | — |
| cause_answers_the_frontier | The Cause Answers the Frontier | oaths_of_the_lost_cause | cause_answers_the_court | 125,2 | 35 | zin_aenor_add_lost_cause(10); zin_aenor_raise_frontier_company; zin_lost_cause_add_strength(5) | — |
| the_rangers_called | The Rangers Called | cause_answers_the_court or cause_answers_the_frontier | — | 124,3 | 35 | event rangers_of_selen | — |
| the_cause_treasury | The Cause's Treasury | kings_league | — | 117,3 | 35 | zin_economy_add_gold(-100); zin_lost_cause_add_strength(10) | — |
| the_cause_sworn_abroad | The Cause Sworn Abroad | oaths_of_the_lost_cause (available: the_cause_treasury or the_rangers_called) | — | 127,2 | 35 | zin_lost_cause_add_strength(10); zin_aenor_add_concord_loyalty_all(5) | — |
| the_watch_on_the_houses | The Watch on the Houses | watchers_on_the_wall | — | 104,4 | 35 | zin_afrit_add_footholds(-1); zin_aenor_add_lost_cause(5) | — |
| the_proof_carried | The Proof Carried | proof_of_blood | — | 123,5 | 35 | zin_aenor_add_camp_support(4, 10); zin_mantle_add_right(0, 5) | — |
| the_cause_given_to_the_heir | The Cause Given to the Heir | lost_cause_reborn | — | 109,11 | 70 | zin_aenor_add_lost_cause(10); zin_aenor_add_camp_support(4, 10); zin_lost_cause_add_strength(10) | — |

### The South

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| southern_warnings | Heed the Southern Warnings | frontier_companies | — | 111,3 | 35 | event southern_warnings; war_support 0.02 | — |
| the_south_pass | The South Pass | southern_warnings | — | 106,4 | 70 | guarantee Herez; Herez: zin_aenor_event_diplomacy(access_to_aenor); flag zin_aenor_open_south_pass | — |
| mirolons_exile_court | The Exile Court of Mirolon | the_south_pass | — | 103,5 | 70 | zin_aenor_mirolon_exile_court | — |
| the_night_watch | The Night Watch on the Forest | the_crowns_old_rights | — | 22,2 | 70 | flag zin_aenor_open_shutter; zin_aenor_add_lost_cause(5) | — |
| heed_mirolon | Heed Mirolon | southern_warnings | laugh_at_the_lamps | 112,4 | 35 | Mirolon: zin_aenor_add_concord_loyalty(15); guarantee Mirolon; flag zin_aenor_open_answer_the_lamp | — |
| laugh_at_the_lamps | Laugh at the Lamps | southern_warnings | heed_mirolon | 116,4 | 35 | zin_fall_add_gilt(5); Mirolon: zin_aenor_add_concord_loyalty(-15); zin_aenor_add_lost_cause(-5) | — |
| the_beacon_silver_paid | The Beacon-Silver Paid | heed_mirolon | — | 111,5 | 35 | zin_economy_add_gold(-150); Mirolon: zin_aenor_add_concord_loyalty(10); global_flag zin_aenor_beacon_silver_paid; flag zin_aenor_open_beacon_silver | — |
| the_heron_watch | The Heron Watch Shared | the_south_pass | — | 105,5 | 35 | event heron_watch; flag zin_aenor_open_heron_watch | — |
| the_southern_marches_pact | The Southern Marches Pact | heed_mirolon (available: the_south_pass) | — | 113,5 | 35 | invite Herez; guarantee Nolorim | — |
| the_forests_edge | The Forest's Edge | the_night_watch | — | 22,3 | 35 | event forest_edge | — |
| halias_tolls | Halia's Silent Tolls | the_south_pass | — | 107,5 | 35 | event silent_tolls to Halia | — |
| the_exile_court_armed | The Exile Court Armed | mirolons_exile_court | — | 103,6 | 35 | zin_economy_add_gold(-100); Mirolon: zin_aenor_add_concord_loyalty(10) | — |
| the_south_pass_garrisoned | The South Pass Garrisoned | the_south_pass | — | 109,5 | 35 | zin_crown_hand_iron_focus_small; non_aggression Herez | — |
| nolorims_tower | Nolorim's Tower | the_southern_marches_pact | — | 113,6 | 35 | invite Nolorim | — |
| the_ember_hunt_sworn | The Ember Hunt Sworn | the_beacon_silver_paid (available: nolorims_tower or the_exile_court_armed) | — | 111,6 | 70 | global_flag zin_aenor_ember_hunt_sworn; zin_aenor_add_lost_cause(10); zin_lost_cause_add_strength(5) | — |
| the_south_let_go | The South Let Go | laugh_at_the_lamps | — | 115,6 | 35 | non_aggression Puvulan; zin_fall_add_gilt(5); zin_aenor_add_lost_cause(-10) | — |
| the_lamps_mocked | The Lamps Mocked | laugh_at_the_lamps | — | 117,5 | 35 | zin_aenor_add_council_influence(5); zin_afrit_add_footholds(1); zin_fall_add_gilt(5) | — |
| the_south_answers | The South Answers | the_ember_hunt_sworn or the_south_let_go | — | 113,7 | 70 | if: zin_aenor_add_concord_loyalty_all(10); zin_lost_cause_add_strength(5) | — |

### The Temples and the Gilded Viceroy

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| temples_of_the_deliverer | The Temples of the Deliverer | the_temples_due | — | 5,2 | 35 | event houses_offer; zin_aenor_add_council_influence(5); stability 0.02 | — |
| houses_of_the_first_light | The Houses of the First Light | temples_of_the_deliverer | — | 3,3 | 70 | flag zin_aenor_open_houses_relief; add_spirit first_light_houses; zin_aenor_add_council_influence(5) | — |
| merovans_seals | The Keeper's Seals | temples_of_the_deliverer | — | 6,3 | 35 | zin_aenor_merovan_serves; zin_aenor_add_council_influence(5); political_power 75 | — |
| birth_rolls | The Birth Rolls | houses_of_the_first_light | — | 2,4 | 70 | flag zin_aenor_open_levy_rolls; timed_spirit counted_realm 730; zin_aenor_add_council_influence(5) | — |
| feast_of_the_deliverer | The Feast of the Deliverer | birth_rolls or merovans_seals | — | 0,5 | 35 | event deliverer_feast; stability 0.03 | — |
| one_faith_one_realm | One Faith, One Realm | feast_of_the_deliverer (available: merovans_seals) | kings_own_counsel | 0,6 | 70 | flag zin_aenor_court_kneels; flag zin_fall_lamp_sees_hold; add_spirit blessed_realm; zin_aenor_add_council_influence(10) | — |
| kings_own_counsel | The King's Own Counsel | houses_of_the_first_light or merovans_seals | one_faith_one_realm | 8,4 | 70 | flag zin_aenor_open_lift_lamps_peace; flag zin_aenor_accounts_court; add_spirit own_counsel; zin_aenor_add_council_influence(-10) | — |
| temple_wardens | The Wardens of the Twelve | kings_own_counsel | — | 7,5 | 70 | flag zin_aenor_open_temple_wardens; flag zin_aenor_twelve_open; zin_aenor_add_council_influence(-5) | — |
| the_viceroys_oath | The Viceroy's Oath | — | — | 46,10 | 35 | zin_aenor_viceroy_oath; flag zin_aenor_open_viceroy_seals | realm:kingdom_of_light |
| knights_of_the_auric | The Knights of the Auric | the_viceroys_oath | the_last_loyalists | 44,11 | 70 | flag zin_aenor_open_viceroy_knights; flag zin_aenor_open_viceroy_carry_auric | realm:kingdom_of_light |
| the_quiet_hand_at_parim | The Quiet Hand at Parim | knights_of_the_auric | — | 44,12 | 70 | zin_watch_gain_trail; zin_aenor_add_camp_support(host, -15) | realm:kingdom_of_light |
| the_viceroys_crown | The Viceroy's Crown | the_quiet_hand_at_parim | — | 44,13 | 70 | zin_aenor_viceroy_crown | realm:kingdom_of_light, place:lake_ring_sees |
| the_last_loyalists | The Last Loyalists | the_viceroys_oath | knights_of_the_auric | 46,11 | 70 | flag zin_aenor_open_viceroy_hide_men; zin_aenor_cause_floor(40) | realm:kingdom_of_light |
| break_the_lamp | Break the Lamp | the_last_loyalists | — | 46,12 | 70 | zin_aenor_break_the_lamp; zin_oak_reopen_temples | realm:kingdom_of_light |
| the_relief_widened | The Relief Widened | houses_of_the_first_light | — | 4,4 | 35 | zin_aenor_add_concord_loyalty_all(5); zin_aenor_add_council_influence(5); zin_afrit_add_footholds(1) | — |
| the_lamp_sees_kneel | The Lamp's Sees Kneel | one_faith_one_realm | — | 0,7 | 35 | zin_aenor_add_council_influence(10); zin_aenor_add_camp_support(2, 10) | — |
| the_wardens_sworn | The Temple Wardens Sworn | temple_wardens | — | 7,6 | 35 | zin_aenor_add_council_influence(-5); zin_aenor_add_lost_cause(5); zin_crown_hand_law_focus_small | — |
| the_footholds_counted | The Footholds Counted | kings_own_counsel | — | 9,5 | 35 | zin_afrit_add_footholds(-1); zin_aenor_add_council_influence(-5); zin_aenor_add_court_corruption(-5) | — |
| the_tithe_lifted | The Tithe Lifted | merovans_seals | — | 6,4 | 35 | zin_economy_add_gold(100); zin_aenor_add_council_influence(-5); zin_aenor_add_court_corruption(5) | — |
| the_viceroys_bargain | The Viceroy's Bargain | the_viceroys_oath | — | 48,11 | 35 | zin_aenor_add_council_influence(10); zin_afrit_add_footholds(1); zin_fall_add_gilt(5) | realm:kingdom_of_light |

### The King Endures

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| poison_in_the_cup | Poison in the Cup | — | — | 87,10 | 35 | zin_aenor_king_sobers; event whom_to_strike; zin_aenor_add_court_corruption(-10); add_spirit kings_awakening | — |
| arrest_the_chancellor | Arrest the Keeper of Seals | poison_in_the_cup | — | 85,11 | 35 | zin_aenor_merovan_leaves; global_flag zin_aenor_keeper_arrested; zin_aenor_add_council_influence(-15) | — |
| seize_the_ledgers | Seize the Houses' Ledgers | poison_in_the_cup | — | 87,11 | 70 | remove_spirit first_light_houses; zin_afrit_add_footholds(-2); zin_economy_add_gold(200) | — |
| the_loyal_clergy | The Loyal Clergy | arrest_the_chancellor or seize_the_ledgers | — | 83,12 | 70 | zin_aenor_lake_sees_old_faith; zin_aenor_add_council_influence(-5) | place:lake_ring_sees |
| the_kings_war | The King's War | arrest_the_chancellor | — | 85,12 | 35 | wargoal Worshipdom puppet_wargoal_focus; stability -0.1; timed_spirit kings_war 365 | — |
| golden_king_reborn | The Golden King Reborn | the_kings_war or the_loyal_clergy or seize_the_ledgers | — | 81,13 | 70 | zin_aenor_king_reborn; zin_aenor_add_court_corruption(-20); add_spirit sobered_king | — |
| the_kings_new_council | The King's New Council | arrest_the_chancellor or seize_the_ledgers | — | 88,12 | 35 | zin_aenor_add_court_corruption(-15); zin_aenor_add_council_influence(-10); event new_council | — |
| repudiate_the_debts | Repudiate the Houses' Debts | the_kings_new_council | honour_the_debts | 86,13 | 35 | zin_economy_add_gold(250); zin_afrit_add_footholds(-2); zin_fall_add_gilt(-10) | — |
| honour_the_debts | Honour the Houses' Debts | the_kings_new_council | repudiate_the_debts | 88,13 | 35 | zin_economy_add_gold(-250); zin_aenor_add_court_corruption(-10); zin_fall_add_gilt(5); zin_aenor_add_concord_loyalty_all(5) | — |
| the_lamps_peace_undone | The Lamp's Peace Undone | repudiate_the_debts or honour_the_debts | — | 87,14 | 70 | zin_aenor_lift_lamps_peace; zin_aenor_add_council_influence(-10) | place:lamp_shore |
| the_kings_justice | The King's Justice | the_kings_new_council | — | 90,13 | 35 | zin_aenor_set_charter_all; zin_aenor_add_concord_loyalty_all(5) | — |
| the_kings_progress | The King's Progress | the_kings_justice (available: golden_king_reborn) | — | 90,14 | 70 | zin_mantle_add_right(0, 10); zin_aenor_add_concord_loyalty_all(10) | — |
| the_kings_letters | The King's Letters to the Crowns | the_kings_progress | — | 89,15 | 35 | zin_mantle_letter_heard; zin_mantle_open | — |
| the_kings_reviewed_host | The King Reviews His Host | the_kings_war or the_kings_justice | — | 85,14 | 35 | zin_crown_hand_iron_focus_small; zin_aenor_merit_captains | — |
| the_king_and_the_oath | The King and the Oath | the_kings_progress | — | 91,15 | 35 | zin_aenor_goal_common_defence; zin_aenor_add_concord_loyalty_all(5) | — |
| the_twelve_restored | The Twelve Restored | poison_in_the_cup (available: the_loyal_clergy or the_king_and_the_oath) | — | 89,11 | 70 | zin_oak_reopen_temples; zin_aenor_add_council_influence(-10) | — |
| the_kings_heir_named | The King's Heir Named | the_king_and_the_oath | — | 91,16 | 35 | event heir_named | — |

### The Heir and the Mantle

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| king_without_a_house | Call the Heir | proof_of_blood | — | 121,5 | 35 | zin_oak_swear; flag zin_aenor_calls_the_heir; add_spirit popular_host; remove_spirit captains_command | — |
| son_of_ein | The Hailed King's Claim | king_without_a_house | — | 120,6 | 70 | event heirs_blood; zin_aenor_add_concord_loyalty_all(10); stability 0.05 | — |
| men_of_selen | The Men of Selen | king_without_a_house | — | 122,6 | 35 | event men_of_selen to Selen; Selen: zin_aenor_add_concord_loyalty(15) | — |
| call_the_free_peoples | Call the Free Peoples | son_of_ein | — | 120,7 | 70 | flag zin_aenor_free_peoples; zin_aenor_call_free_peoples; manpower 10000 | — |
| the_oak_sworn | The Oak-Sworn | son_of_ein or men_of_selen | — | 124,7 | 70 | flag zin_aenor_open_oak_sworn; zin_aenor_add_camp_support(host, 5) | — |
| no_crown_by_force | No Crown Taken by Force | men_of_selen | — | 122,7 | 35 | zin_aenor_set_charter_all(free); flag zin_aenor_no_crown_by_force; zin_mantle_add_right(0, 10); zin_aenor_add_concord_loyalty_all(10) | — |
| the_last_alliance | All Banners Under One King | call_the_free_peoples | — | 120,8 | 70 | if: zin_aenor_raise_lost_cause_shield; add_spirit last_alliance | — |
| dragon_banner | The Dragon Banner | the_oak_sworn | — | 123,8 | 35 | flag zin_aenor_open_skyblood [pending];  [pending]; add_spirit banner_of_the_dragon | — |
| retake_parim | Retake Parim | the_last_alliance or dragon_banner | — | 120,9 | 70 | zin_aenor_wargoal_on_parim_holder; war_support 0.1 | — |
| the_people_choose | The People Choose Their King | retake_parim | — | 120,10 | 35 | zin_aenor_people_choose; stability 0.05 | — |
| the_mantle_of_aen | The Mantle of Aen | — | — | 61,10 | 35 | zin_mantle_open | — |
| letters_to_the_shore_crowns | The Crowns of the Shore | the_mantle_of_aen | — | 58,11 | 35 | event mantle_letter to Arcedor; event mantle_letter to realm:merandor [pending]; event mantle_letter to Eronola; event mantle_letter to Aenoro | — |
| letters_to_the_vale_crowns | The Crowns of the Vale and the Wall | the_mantle_of_aen | — | 61,11 | 35 | event mantle_letter to Leimon; event mantle_letter to realm:avenora [pending]; event mantle_letter to realm:torenor [pending] | — |
| the_shield_law | The Shield of Arcedor | letters_to_the_shore_crowns | — | 58,12 | 70 | flag zin_aenor_open_mantle_horses; flag zin_mantle_shield_law | — |
| the_ship_law | The Ship Law of Merandor | letters_to_the_shore_crowns | — | 52,12 | 70 | flag zin_aenor_open_mantle_keys; if: guarantee realm:merandor | realm:merandor, place:calaron |
| the_stone_oath | The Stone Oath of Eronola | letters_to_the_shore_crowns | — | 54,12 | 70 | flag zin_aenor_open_mantle_stone; zin_aenor_renounce_folding_terms [pending] | place:lororotume |
| the_tide_moot | The Tide-Moot of Aenoro | letters_to_the_shore_crowns | — | 56,12 | 70 | flag zin_aenor_open_mantle_tide | place:seat_aenoro |
| the_law_of_shares | The Shares of Leimon | letters_to_the_vale_crowns | — | 61,12 | 70 | flag zin_aenor_open_mantle_shares; zin_aenor_reswear_leimon_seat [pending] | — |
| the_bride_law | The Bride Law of Avenora | letters_to_the_vale_crowns | — | 63,12 | 70 | flag zin_aenor_open_mantle_bride | realm:avenora |
| the_pass_law | The Pass Law of Torenor | letters_to_the_vale_crowns | — | 65,12 | 70 | flag zin_aenor_open_mantle_pass | realm:torenor, place:paleron |
| the_second_mantling | The Second Mantling | the_law_of_shares or the_bride_law or the_pass_law (available: the_shield_law or the_ship_law or the_stone_oath or the_tide_moot) | — | 60,13 | 70 | flag zin_aenor_open_mantle_proclaim | — |
| the_roll_of_crowns | The Roll of Crowns | the_mantle_of_aen | — | 63,11 | 35 | zin_mantle_add_right(0, 5); zin_mantle_letter_heard | — |
| leimons_shares_promised | Leimon's Shares Promised | the_law_of_shares | — | 62,13 | 35 | zin_mantle_add_right(1, 15); Leimon: zin_aenor_add_concord_loyalty(10) | — |
| arcedors_horses_owed | Arcedor's Horses Owed | the_shield_law | — | 58,13 | 35 | zin_mantle_add_right(2, 15); zin_economy_add_gold(-100) | — |
| eronolas_stone_witnessed | Eronola's Stone Witnessed | the_stone_oath | — | 54,13 | 35 | zin_mantle_add_right(4, 15); Hirolon: zin_aenor_add_concord_loyalty(10) | — |
| aenoros_moot_heard | Aenoro's Moot Heard | the_tide_moot | — | 56,13 | 35 | zin_mantle_add_right(7, 15); Aenoro: zin_aenor_add_concord_loyalty(10) | — |
| the_crowns_councils | The Crowns' Councils | the_second_mantling | — | 60,14 | 70 | zin_aenor_set_charter_all; zin_aenor_add_concord_loyalty_all(10) | — |
| the_mantle_worn | The Mantle Worn | the_crowns_councils | — | 60,15 | 70 | zin_fall_add_gilt(15); zin_mantle_add_right(0, 10); zin_crown_hand_law_focus_large | — |
| the_oak_oath_spread | The Oak Oath Spread | the_oak_sworn | — | 125,8 | 35 | zin_aenor_add_camp_support(4, 10); zin_aenor_add_concord_loyalty_all(5) | — |
| the_heirs_charter | The Heir's Charter | the_people_choose | — | 120,11 | 70 | zin_aenor_set_charter_all; zin_mantle_add_right(0, 10) | — |
| the_crown_of_men | The Crown of Men | — (available: the_mantle_worn or the_heirs_charter) | — | 60,16 | 70 | zin_fall_add_gilt(20); zin_aenor_add_concord_loyalty_all(10); zin_mantle_one_fewer | — |

### Parim Alone: the Crown Ring

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| parim_alone | Parim Alone | — | — | 72,10 | 35 | event parim_alone | — |
| hold_the_lake_ring | Hold the Lake Ring | parim_alone | the_court_in_exile | 70,11 | 35 | zin_aenor_set_charter_all; zin_aenor_add_concord_loyalty_all(10); zin_crown_hand_law_focus_small; flag zin_aenor_open_ring_charter | — |
| the_court_in_exile | The Court in Exile | parim_alone | hold_the_lake_ring | 73,12 | 35 | zin_aenor_add_camp_support(4, 10); zin_aenor_add_lost_cause(10); zin_lost_cause_add_strength(10) | — |
| the_ring_sworn | The Ring Sworn | hold_the_lake_ring | — | 69,12 | 35 | zin_aenor_add_camp_support(3, 10); zin_aenor_add_concord_loyalty_all(5) | — |
| the_old_crowns_courted | The Old Crowns Courted | the_ring_sworn or the_court_in_exile | — | 75,13 | 35 | zin_mantle_letter_heard; zin_mantle_add_right(0, 10); flag zin_aenor_open_court_lost_crown | — |
| western_holders_bought | The Western Holders Bought Out | the_old_crowns_courted | western_holders_driven_off | 73,14 | 35 | zin_economy_add_gold(-250); zin_mantle_add_right(2, 15) | — |
| western_holders_driven_off | The Western Holders Driven Off | the_old_crowns_courted | western_holders_bought | 75,14 | 35 | claims_on Arcedor; zin_crown_hand_iron_focus_small | — |
| the_courts_return | The Court's Return | the_old_crowns_courted (available: the_court_in_exile) | — | 77,14 | 70 | zin_aenor_wargoal_on_parim_holder; war_support 0.05 | — |
| the_ring_charter_of_equals | The Ring's Charter of Equals | the_ring_sworn | — | 69,13 | 35 | zin_aenor_invite_free_dominions | — |
| the_ring_levies | The Ring's Levies | hold_the_lake_ring | — | 71,12 | 35 | zin_crown_hand_iron_focus_small; zin_economy_add_gold(-75); zin_aenor_raise_frontier_company; flag zin_aenor_open_ring_levy | — |
| the_ring_holds | The Ring Holds | the_ring_levies or the_ring_charter_of_equals | — | 71,14 | 35 | zin_fall_add_gilt(10); zin_aenor_add_concord_loyalty_all(5); flag zin_aenor_open_ring_walls | — |
| aenor_remade | Aenor Remade | western_holders_bought or western_holders_driven_off (available: the_ring_holds or the_courts_return) | — | 74,15 | 70 | zin_mantle_open; zin_mantle_add_right(0, 10); zin_fall_add_gilt(10) | — |

### Aenor Beset (the war band)

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| aenor_beset | Aenor Beset | — | — | 100,10 | 35 | flag zin_aenor_open_five_fronts; add_spirit realm_beset; war_support 0.1 | — |
| hold_the_western_shore | Hold the Western Shore | aenor_beset | — | 95,11 | 70 | flag zin_aenor_open_western_shore; building coastal_bunker 2 random_coastal | — |
| the_strait_betrayed | The Strait Betrayed | aenor_beset | — | 97,11 | 70 | zin_aenor_claim_pilots_quay [pending]; building coastal_bunker 1 random_coastal; navy_experience 15 | — |
| against_the_deathless | Against the Deathless Dead | aenor_beset | — | 99,11 | 70 | flag zin_aenor_open_burn_fallen; if: flag zin_aenor_open_hallowed_ground; ; army_experience 15 | — |
| the_wall_holds | The Wall Holds | aenor_beset | — | 101,11 | 70 | flag zin_aenor_open_wall_gates [pending]; building bunker 2 great_wall; Kingson: zin_aenor_add_concord_loyalty(10) | — |
| the_southern_front | The Southern Front | aenor_beset | — | 103,11 | 70 | if: guarantee Herez; event southern_aid to Mirolon; building bunker 2 random_owned | — |
| fortress_parim | Fortress Parim | hold_the_western_shore or the_strait_betrayed or against_the_deathless | — | 97,12 | 70 | flag zin_aenor_open_hold_parim; zin_aenor_lift_lamps_peace_crack [pending]; building bunker 3 capital | — |
| a_common_cause | A Common Cause | the_wall_holds or the_southern_front | — | 105,12 | 35 | flag zin_aenor_common_cause; zin_aenor_offer_common_cause; add_spirit common_cause | — |
| last_stand | The Last Stand of the Middle Kingdom | fortress_parim (available: a_common_cause) | — | 97,13 | 70 | event last_stand; add_spirit final_stand | — |
| a_kingdom_of_ruins | A Kingdom of Ruins | last_stand | — | 97,14 | 70 | zin_aenor_invite_free_dominions; zin_aenor_mark_ruins; add_spirit kingdom_of_ruins; remove_spirit realm_beset | — |
| treaties_not_conquest | Treaties, Not Conquest | a_common_cause | — | 105,13 | 70 | zin_aenor_offer_treaties; zin_aenor_set_charter_all(free); add_spirit peace_of_treaties | — |
| the_fourth_age_ends | The Fourth Age Ends | a_kingdom_of_ruins (available: treaties_not_conquest) | — | 97,15 | 70 | zin_aenor_announce_fourth_age; swap_spirit kingdom_of_ruins age_of_the_king | — |
| the_fronts_council | The Council of the Fronts | aenor_beset | — | 105,11 | 14 | event fronts_council | — |
| the_dead_burned | The Dead Burned | against_the_deathless | — | 99,12 | 35 | zin_aenor_add_lost_cause(10); zin_lost_cause_add_strength(5) | — |
| the_wall_relieved | The Wall Relieved | the_wall_holds | — | 101,12 | 35 | guarantee Kingson; Kingson: zin_aenor_add_concord_loyalty(10) | — |
| the_south_held | The South Held | the_southern_front | — | 103,12 | 35 | Mirolon: zin_aenor_add_concord_loyalty(10); guarantee Nolorim | — |

### Fifth Age: The Mending

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_fifth_age_dawns | The Fifth Age Dawns | — | — | 56,20 | 35 | event counting_of_the_dead | — |
| raise_the_burned_towns | Raise the Burned Towns | the_fifth_age_dawns | — | 50,21 | 105 | zin_aenor_mark_ruins; zin_aenor_add_concord_loyalty_all(5) | — |
| the_homeless_roads | The Roads of the Homeless | the_fifth_age_dawns | — | 52,21 | 70 | event homeless_roads | — |
| dardan_white_again | Dardan White Again | raise_the_burned_towns | — | 47,22 | 105 | event dardan_white | place:dardan |
| the_successor_crowns | The Successor Crowns | the_fifth_age_dawns | — | 54,21 | 70 | zin_aenor_set_charter_all; zin_aenor_invite_free_dominions | — |
| the_mending_moot | The Mending Moot | the_successor_crowns | — | 53,22 | 70 | zin_aenor_convene_concord_council; zin_aenor_add_concord_loyalty_all(5) | — |
| the_war_debts | The Debts of the War | the_mending_moot | — | 53,23 | 70 | event war_debts | — |
| the_mended_roads | The Mended Roads | raise_the_burned_towns | — | 49,22 | 70 | building infrastructure 2 capital; zin_fall_add_gilt(5); zin_aenor_add_concord_loyalty_all(5) | — |
| the_old_fronts_healed | The Old Fronts Healed | the_mended_roads | — | 48,23 | 70 | zin_economy_add_gold(-100); zin_aenor_add_concord_loyalty_all(10) | — |
| the_powder_secret | The Powder Secret | raise_the_burned_towns | — | 51,22 | 70 | event powder_secret | — |
| the_new_charters | The New Charters | the_successor_crowns | — | 55,22 | 70 | zin_aenor_goal_charters_kept; zin_aenor_add_concord_loyalty_all(5) | — |
| the_mending_guilds | The Mending Guilds | the_mended_roads | — | 50,23 | 70 | zin_economy_add_gold(-150); building industrial_complex 2 capital; zin_fall_add_gilt(5) | — |
| the_middle_lands_mended | The Middle Lands Mended | the_new_charters (available: the_old_fronts_healed or the_mending_guilds) | — | 55,23 | 105 | zin_aenor_old_rights_cores; zin_fall_add_gilt(10) | — |
| the_mending_remembered | The Mending Remembered | the_middle_lands_mended | — | 54,24 | 35 | event mending_remembered | — |

### Fifth Age I: The King's Peace

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_kings_peace | The King's Peace | — | — | 70,20 | 35 | zin_aenor_set_charter_all; zin_aenor_add_concord_loyalty_all(10) | — |
| the_peace_of_orsevel | The Peace of Orsevel | the_kings_peace | — | 65,21 | 105 | non_aggression Lerendor; non_aggression Gunwyn; non_aggression Corogon; zin_west_add_grudge_all(-20) | — |
| the_temples_question | The Temples Question | the_kings_peace | — | 68,21 | 70 | event lamps_go_out | — |
| reopen_the_twelve | Reopen the Temples of the Twelve | the_temples_question | the_one_gods_houses | 67,22 | 70 | zin_oak_reopen_temples; zin_aenor_add_council_influence(-20) | — |
| the_one_gods_houses | Let the One God's Houses Stand | the_temples_question | reopen_the_twelve | 69,22 | 70 | zin_aenor_add_council_influence(10); stability 0.05 | — |
| what_the_necklace_keeps | What the Necklace Keeps | the_kings_peace | — | 71,21 | 70 | event necklace | — |
| the_king_not_a_god | The King Who Is Not a God | what_the_necklace_keeps | — | 71,22 | 70 | event not_a_god | — |
| the_ember_hunt_sails | The Ember Hunt Sails | the_kings_peace | — | 73,21 | 105 | wargoal Puvulan take_state_focus; zin_lost_cause_add_strength(10) | — |
| the_gala_embassy | An Embassy to Gala | the_kings_peace | — | 75,21 | 70 | event gala_embassy to Gala | — |
| the_dark_king_freed | The Dark King Freed | the_ember_hunt_sails | — | 73,22 | 105 | event dark_king | — |
| the_plateau_resettled | The Plateau Resettled | the_kings_peace | — | 77,21 | 70 | event plateau | place:kingson_plateau |
| under_one_oak | Under One Oak | the_peace_of_orsevel (available: reopen_the_twelve or the_one_gods_houses; the_dark_king_freed or the_gala_embassy) | — | 65,22 | 140 | zin_aenor_free_crowns; zin_lost_cause_add_strength(10) | — |

### Fifth Age II: The Long Mending

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_long_mending | The Long Mending | — | — | 84,20 | 35 | event golden_years_debts | — |
| the_childless_crown | The Childless Crown | the_long_mending | — | 82,21 | 70 | event childless_crown | — |
| the_debts_called_in | The Debts Called In | the_long_mending | — | 85,21 | 70 | zin_economy_add_gold(-200); zin_afrit_add_footholds(-2); zin_aenor_add_court_corruption(-10) | — |
| the_lake_ring_returned | The Lake Ring Returned | the_long_mending | — | 87,22 | 105 | zin_aenor_lake_sees_old_faith; zin_aenor_add_concord_loyalty_all(5) | place:lake_ring_sees |
| the_other_crown | The Other Crown | the_childless_crown | — | 81,22 | 70 | event other_crown | — |
| the_mantle_reopened | The Mantle Reopened | the_childless_crown | — | 83,22 | 105 | zin_mantle_by_consent; zin_mantle_add_right(0, 15) | — |
| the_houses_reckoning | The Merchant Houses' Reckoning | the_debts_called_in | — | 85,22 | 70 | zin_afrit_add_footholds(-2); zin_aenor_add_council_influence(-10) | — |
| the_golden_years_paid | The Golden Years Paid | the_houses_reckoning | — | 85,23 | 70 | zin_fall_add_gilt(15); zin_economy_add_gold(-100) | — |
| the_regency_made_law | The Regency Made Law | the_mantle_reopened | — | 83,23 | 105 | event gilded_peace | — |
| the_gilded_peace | The Gilded Peace | the_regency_made_law, the_golden_years_paid or the_lake_ring_returned | — | 84,24 | 70 | non_aggression Konori; zin_fall_add_gilt(10); zin_aenor_add_concord_loyalty_all(5) | — |

### Fifth Age III: The Crown Ring

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_ring_age | The Ring in the New Age | — | — | 92,20 | 35 | zin_aenor_add_concord_loyalty_all(5); zin_fall_add_gilt(5) | — |
| the_war_of_the_ring | The War of the Lake Ring | the_ring_age | — | 91,21 | 70 | wargoal Worshipdom take_state_focus; zin_crown_hand_iron_focus_small | — |
| the_ring_crowned | The Ring Crowned | the_ring_age | — | 93,21 | 70 | event ring_crowned | — |
| the_ring_trades | The Ring Trades | the_ring_crowned | — | 92,22 | 70 | zin_aenor_safeton_joins; zin_economy_add_gold(150) | — |
| the_ring_courts_the_crowns | The Ring Courts the Crowns | the_ring_crowned | — | 94,22 | 70 | zin_mantle_add_right(0, 15); zin_mantle_letter_heard | — |
| the_ring_allies | The Ring's Sworn Friends | the_ring_trades | — | 92,23 | 70 | guarantee Selen; guarantee Kingson | — |
| the_ring_grows | The Ring Grows | the_ring_courts_the_crowns (available: the_war_of_the_ring or the_ring_allies) | — | 94,23 | 105 | zin_aenor_old_rights_cores; zin_mantle_add_right(0, 10) | — |
| the_ring_remakes_aenor | The Ring Remakes Aenor | the_ring_grows | — | 94,24 | 105 | zin_mantle_one_fewer; zin_fall_add_gilt(15) | — |

### Fifth Age IV: Under Another's Star

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| under_another_star | Under Another's Star | — | — | 102,20 | 35 | event another_star | — |
| the_lamp_gutters | The Lamp Gutters | under_another_star | — | 100,21 | 70 | event lamp_gutters | — |
| the_black_oath_broken | The Black Oath Broken | under_another_star | — | 102,21 | 70 | wargoal Puvulan independence_wargoal | — |
| the_faithful_realm | The Faithful Realm | the_lamp_gutters | the_lamp_broken | 100,22 | 70 | zin_aenor_add_council_influence(20); claims_on Worshipdom | — |
| the_lamp_broken | The Lamp Broken | the_lamp_gutters or the_black_oath_broken | the_faithful_realm | 98,22 | 70 | zin_aenor_break_the_lamp; zin_oak_reopen_temples | — |
| the_sworn_years | The Sworn Years | under_another_star | — | 104,21 | 70 | zin_aenor_set_charter_all; zin_economy_add_gold(100) | — |
| the_hidden_crown | The Hidden Crown | the_sworn_years | — | 103,22 | 70 | zin_aenor_add_lost_cause(10); zin_aenor_add_camp_support(4, 10) | — |
| the_overlords_tithe | The Overlord's Tithe Refused | the_sworn_years | — | 105,22 | 70 | zin_economy_add_gold(150); zin_aenor_add_council_influence(-10) | — |
| a_crown_of_its_own | A Crown of Its Own | the_faithful_realm or the_lamp_broken | — | 100,23 | 105 | zin_mantle_one_fewer; zin_mantle_add_right(0, 10) | — |
| the_star_set | The Star Set | the_hidden_crown or the_overlords_tithe (available: a_crown_of_its_own) | — | 104,23 | 105 | zin_fall_add_gilt(20); zin_aenor_add_concord_loyalty_all(10) | — |

### Fifth Age: The late age

| Key | Name | Prerequisites | Exclusive with | x,y | Days | Effects | Pending |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| the_reckoning_foretold | The Reckoning Foretold | the_fifth_age_dawns | — | 57,21 | 70 | event reckoning | — |
| the_count_of_the_dead | The Count of the Dead | the_fifth_age_dawns | — | 59,21 | 70 | flag zin_aenor_open_lantern_ward; zin_lost_cause_add_strength(10); zin_aenor_goal_common_defence | — |
| the_heirs_question | The Heir's Question | the_fifth_age_dawns | — | 61,21 | 70 | event heirs_question | — |
| the_lantern_lit_again | The Lantern Lit Again | the_count_of_the_dead | — | 59,22 | 70 | zin_aenor_add_lost_cause(10); zin_aenor_add_concord_loyalty_all(5) | — |
| the_preachers_answered | The Preachers Answered | the_reckoning_foretold | — | 57,22 | 70 | zin_aenor_add_council_influence(-10); stability 0.05 | — |
| the_second_charter_of_parim | The Second Charter of Parim | the_middle_lands_mended (available: the_heirs_question) | — | 56,24 | 105 | zin_aenor_goal_oath_reborn; zin_fall_add_gilt(10); zin_aenor_add_concord_loyalty_all(10) | — |

## Implementation

### Files

| File | Written by | Content |
| --- | --- | --- |
| `docs/design/focus/aenor.json` | hand-authored data (source of truth) | The tree in the compiler format |
| `common/national_focus/zin_aenor.txt` | `tools/content/modules/focus_compiler.mjs` | The 130 focuses; focus tree `country` filter on the original tag, so breakaways receive it |
| `common/ideas/zin_focus_aenor.txt` | same | The tree's 53 spirits (`zin_aenor_<key>`) |
| `events/zin_aenor.txt` | same | The tree's events, namespace `zin_aenor`, id base 500 (ids 500–519); the mechanic's `events/zin_aenor_court.txt` uses 1–499 in the same namespace (decision S9) |
| `common/scripted_effects/zin_aenor.txt` | same | The four tree-declared effects below |
| `common/opinion_modifiers/zin_aenor.txt` | same | The tree's opinion modifiers below |
| `localisation/english/zin_focus_aenor_l_english.yml` | same | All the tree's text, UTF-8 with BOM |

The compiler writes every file in the builder's one transaction through the shared rewrite engine (`tools/content/apply.mts`). Compiled, the tree replaces the interim Long Peace tree (`zin_long_peace_*`, written today by `tools/content/modules/vanilla_removal.mjs`) for Aenor and its breakaways. Every other `call` and `check` is the mechanic's: [aenor_court_and_succession.md](../../04_mechanics/aenor_court_and_succession.md) defines them in `common/scripted_effects/zin_aenor_court.txt` and `common/scripted_triggers/zin_aenor_court.txt`, written by that spec's builder module. The tree uses no `raw` block.

### Tree-declared scripted effects

| Effect | Does |
| --- | --- |
| `zin_aenor_call_free_peoples` | For every country at war with Volgan or Zol, not at war with ROOT and not ROOT's subject: `country_event = zin_aenor.518` |
| `zin_aenor_offer_common_cause` | For every country at war with Volgan or Zol and not at war with ROOT: `country_event = zin_aenor.519` |
| `zin_aenor_offer_treaties` | For every country at war with ROOT that is not Volgan, not Zol, not the Worshipdom and not a subject of the Worshipdom: `country_event = zin_aenor.516` |
| `zin_aenor_announce_fourth_age` | For every country: `country_event = zin_aenor.517` |

Countries are resolved by name to tags at build time; "at war with" is the engine trigger `has_war_with`.

### Opinion modifiers (tree-declared, proposed)

Written to `common/opinion_modifiers/zin_aenor.txt` by the pattern `zin_<tree>_opinion` recorded in [00_contract_additions.md](../../04_mechanics/00_contract_additions.md).

| Id | Value | Decay | Used by |
| --- | ---: | --- | --- |
| `zin_aenor_opinion_envoys_welcomed` | +20 | none | zin_aenor.502 "Welcome them" (both ways) |
| `zin_aenor_opinion_envoys_received` | +5 | none | zin_aenor.502 "Be wary" |
| `zin_aenor_opinion_honorary_crown` | +15 | none | zin_aenor.504 "Accept" |
| `zin_aenor_opinion_gifts_accepted` | +25 | none | zin_aenor.512 "Accept" |
| `zin_aenor_opinion_gifts_refused` | −10 | 1 per month | zin_aenor.512 "Refuse" |
| `zin_aenor_opinion_southern_aid` | +20 | none | zin_aenor.514 "Accept" |

### Flags the tree sets

All are country flags on the Aenor realm unless marked global. Tree-owned flags are named `zin_aenor_<name>`; the others are the mechanic's or the contract's.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_aenor_charters_open` | *The Oath of Parim* | The mechanic's charter decisions (visible with it) |
| `zin_aenor_golden_charters_open` | *The Golden Charters* | Golden Charter decision (the mechanic names the focus; the flag is the same fact) |
| `zin_aenor_free_charters_open` | *The Charters of Parim Renewed*, *The Oath of Equals* | Free Charter decision; zin_aenor.503 |
| `zin_aenor_envoys` | *Royal Envoys to the Dominions* | The Realm panel shows exact loyalty ([07_interface/01_interface.md](../../07_interface/01_interface.md)) |
| `zin_aenor_genealogies` | *The Old Genealogies* | Record only |
| `zin_aenor_proof_of_blood` | *Proof of Blood* | Record only |
| `zin_aenor_audit_done` | zin_aenor.501 | *The Hidden Hand* (Golden Cause +5) |
| `zin_aenor_saw_black_ships` | zin_aenor.507 | Record only |
| `zin_aenor_hidden_hand_seen` (mechanic) | *The Hidden Hand* | The mechanic relabels Temple Favour |
| `zin_aenor_einar_denounced` (mechanic) | *Denounce the Impostor* | The mechanic and Einar's journey |
| `zin_aenor_regency_secure` | *A Crown Kept for No King* | Record only; the mechanic's `zin_aenor_regency_endures` is set by the mechanic |
| `zin_aenor_restore_by_force` | *Restore the Charters by Force* | The mechanic's *Restore the Charter of [Dominion]* |
| `zin_aenor_concord_of_equals` (mechanic outcome) | *The Oath Stands* | World systems' endings |
| `zin_aenor_free_peoples`, `zin_aenor_common_cause` | *Call the Free Peoples*, *A Common Cause* | Record only (the effects fire the offers) |
| `zin_aenor_no_crown_by_force` | *No Crown Taken by Force* | AI of *Restore the Charters by Force* |
| `zin_lost_cause_with_einar` (global, mechanic) | *The Golden Cause Reborn* | Contract readers |
| `zin_lost_cause_member` (mechanic) | zin_aenor.504 on the accepting crown | The mechanic |

### Spirits

Compiled ids are `zin_aenor_<key>`. Keys are chosen not to collide with focus ids (their localisation keys would clash). The focus *Convene the Oath Moot* is keyed `convene_the_concord` (`zin_aenor_convene_the_concord`) so that it does not equal the mechanic's decision `zin_aenor_concord_council` (F3).

| Key | Name | Modifiers | Added / removed |
| --- | --- | --- | --- |
| offices_for_sale | Offices for Sale | `political_power_gain` +0.5, `stability_factor` −0.03 | *The Sale of Offices*; 365 days |
| gilded_parim | Gilded Parim | `stability_factor` +0.05, `consumer_goods_factor` +0.03 | *Gild the Halls of Parim*; removed by *Reform the Court* |
| merchant_houses | The Merchant Houses | `trade_opinion_factor` +0.20, `production_factory_max_efficiency_factor` +0.03 | *The Merchant Princes* |
| honest_accounts | Honest Accounts | `political_power_factor` +0.10, `consumer_goods_factor` −0.03 | *Honest Ledgers* |
| royal_auditors | The Royal Auditors | `stability_factor` +0.03, `production_factory_efficiency_gain_factor` +0.05 | *The Court of Accounts* |
| jubilee_celebrations | The Golden Jubilee | `stability_factor` +0.08, `political_power_gain` +0.25 | *The Golden Jubilee*; 180 days |
| fleet_of_the_lake | The Lake Fleet | `navy_org_factor` +0.05, `naval_speed_factor` +0.05 | *The Lake Fleet* |
| sea_routes | Trade Across the Sea | `trade_opinion_factor` +0.25 | *Trade Across the Sea* |
| learned_halls | The Universities | `research_speed_factor` +0.05 | *The Universities of Parim and Selen* |
| realm_of_plenty | A Kingdom of Plenty | `production_factory_max_efficiency_factor` +0.05, `global_building_slots_factor` +0.10 | *A Kingdom of Plenty* |
| levies_of_the_concord | The Oath Levies | `weekly_manpower` +300 | *The Oath Levies*; permanent |
| common_army_drill | The Common Army | `experience_gain_army_factor` +0.10, `army_org_factor` +0.03 | *The Common Army of the Oath* |
| concord_renewed | The Oath Reborn | `stability_factor` +0.05, `political_power_gain` +0.25 | *The Oath Reborn* |
| league_of_the_king | The King's League | `political_power_gain` +0.25, `war_support_factor` +0.05 | *The King's League* (replaces `zin_aenor_lost_cause_court`) |
| wall_watch | Watchers on the Wall | `civilian_intel_factor` +0.10, `army_defence_factor` +0.03 | *Watchers on the Wall* |
| first_light_houses | The Houses of the First Light | `monthly_population` +0.10, `recruitable_population_factor` +0.05, `stability_factor` +0.03 | *The Houses of the First Light*; removed by *Seize the Houses' Ledgers* or *Open the Temple Vaults* |
| temple_scholars | The Temple Schools | `research_speed_factor` +0.03 | *The Temple Schools* |
| almoners | The Royal Almoners | `stability_factor` +0.03, `consumer_goods_factor` −0.02 | *The Royal Almoners* |
| counted_realm | The Birth Rolls | `conscription_factor` +0.05 | *The Birth Rolls*; 730 days |
| crown_blessed | The Blessed Crown | `drift_defence_factor` +0.20, `political_power_factor` +0.05 | *The Blessed Crown* |
| blessed_realm | One Faith, One Realm | `stability_factor` +0.10, `drift_defence_factor` +0.25, `war_support_factor` −0.05 | *One Faith, One Realm*; removed by *The Abandoned Throne* |
| own_counsel | The King's Own Counsel | `political_power_factor` +0.10, `stability_factor` −0.03 | *The King's Own Counsel* |
| bought_commissions | Commissions for Sale | `army_org_factor` −0.05, `army_leader_cost_factor` −0.25 | *Commissions for Sale* |
| merit_commissions | Commissions by Merit | `army_leader_start_level` +1, `experience_gain_army_factor` +0.10 | *Commissions by Merit* |
| guard_of_gold | The Golden Guard | `army_core_defence_factor` +0.05 | *The Golden Guard* |
| drilled_regiments | The Drill Fields | `training_time_factor` −0.10 | *The Drill Fields* |
| host_of_the_king | The King's Host | `army_morale_factor` +0.05, `conscription_factor` +0.10 | *The King's Host* |
| realm_mobilised | The Realm Mobilised | `war_support_factor` +0.10, `conscription` +0.01 | *Mobilise the Realm* |
| kings_awakening | The King Awakes | `political_power_factor` +0.10, `stability_factor` +0.05 | *Poison in the Cup* |
| kings_war | The King's War | `army_attack_factor` +0.05, `war_support_factor` +0.10 | *The King's War*; 365 days |
| sobered_king | A Sobered King | `stability_factor` +0.10, `political_power_gain` +0.25 | *The Golden King Reborn* |
| gold_regency | The Regency of Gold | `political_power_gain` +0.5, `stability_factor` −0.05 | *The Regency of Gold* |
| regency_war_chest | The Treasury of War | `production_speed_arms_factory_factor` +0.10, `army_org_factor` +0.03 | *The Treasury of War* |
| deliverer_crowned | The Deliverer Crowned | `stability_factor` +0.10, `drift_defence_factor` +0.30 | *First of His Name*; removed by *The Abandoned Throne* |
| chancery | The Seals of Government | `political_power_factor` +0.15 | *The Seals of Government*; removed by *The Abandoned Throne* |
| altar_and_throne | Temple and Crown | `party_popularity_stability_factor` +0.10, `drift_defence_factor` +0.10 | *Temple and Crown*; removed by *The Abandoned Throne* |
| deliverance_shield | The Shield of Deliverance | `army_core_defence_factor` +0.05, `max_dig_in` +2 | *The Shield of Deliverance* |
| sworn_realm | The Oaths of the Realm | `war_support_factor` +0.05, `stability_factor` +0.05 | *The Oaths of the Realm*; removed by *The Abandoned Throne* |
| speakers_concord | The Speakers' Council | `stability_factor` +0.05, `political_power_gain` +0.25 | *The Speakers' Council* |
| defence_pact | A Common Defence | `army_defence_factor` +0.05, `experience_gain_army_factor` +0.05 | *A Common Defence* |
| concord_stands | The Oath Stands | `stability_factor` +0.10, `production_factory_max_efficiency_factor` +0.05 | *The Oath Stands* |
| popular_host | The Popular Host | `recruitable_population_factor` +0.10, `army_morale_factor` +0.10, `war_support_factor` +0.10 | *The King Without a House* |
| glo_light | The Light of Glo | `army_attack_factor` +0.05 (Glo's real power is in the magic systems spec) | *The Light of Glo* |
| banner_of_the_dragon | The Dragon Banner | `army_morale_factor` +0.05, `war_support_factor` +0.05 | *The Dragon Banner* |
| last_alliance | The Last Alliance of Men | `army_org_factor` +0.05, `opinion_gain_monthly_factor` +0.20 | *The Last Alliance of Men* |
| captains_command | The Captains' Command | `army_org_factor` +0.05, `political_power_factor` −0.10 | *The Captains' Rule*; removed by *The King Without a House* |
| realm_beset | Aenor Beset | `army_core_defence_factor` +0.10, `war_support_factor` +0.10 | *Aenor Beset*; removed by *A Kingdom of Ruins* |
| lake_levy | The Levy of the Lake | `conscription` +0.015 | *The Levy of the Lake* |
| common_cause | A Common Cause | `opinion_gain_monthly_factor` +0.25 | *A Common Cause* |
| final_stand | The Last Stand | `army_core_defence_factor` +0.10, `army_core_attack_factor` +0.05, `surrender_limit` +0.10 | *The Last Stand of the Middle Kingdom* |
| kingdom_of_ruins | A Kingdom of Ruins | `production_speed_buildings_factor` +0.15, `stability_factor` −0.05 | *A Kingdom of Ruins*; swapped by *The Fourth Age Ends* |
| peace_of_treaties | Treaties, Not Conquest | `stability_factor` +0.05, `justify_war_goal_time` +0.5 | *Treaties, Not Conquest* |
| age_of_the_king | The Age of the King | `stability_factor` +0.10, `political_power_gain` +0.5, `research_speed_factor` +0.05 | *The Fourth Age Ends* |

### Events (namespace `zin_aenor`, ids 500–519)

All fired by focus effects or tree-declared effects; none declares a mean time to happen. Pictures are catalog keys ([../02_icon_catalog.md](../02_icon_catalog.md)); a gated picture is used only where the focus that fires it requires the gate flag.

| Key (id) | Title | Fired by | For | Picture | Options |
| --- | --- | --- | --- | --- | --- |
| court_feast (500) | A Feast in the Golden Court | *The Golden Court* | Aenor | `court_feast` | Gild the tables (+25 PP, corruption +3; AI hist) / A modest feast (stability +0.02) |
| auditors_ledger (501) | The Auditors' Ledger | *Audit the Royal Treasury* | Aenor | `golden_court` | Publish it (corruption −5, stability −0.03) / Keep it quiet (+25 PP); either sets `zin_aenor_audit_done` (*The Hidden Hand* then adds Golden Cause +5) |
| caravan_envoys (502) | Envoys from Parim | *The Eastern Caravans* | Noris, Stabilo | `generic_peace` | Welcome them (`zin_aenor_opinion_envoys_welcomed` both ways) / Be wary (`zin_aenor_opinion_envoys_received` towards Aenor) |
| selen_accord (503) | An Accord with Parim | *An Accord with Selen* | Selen | `concord_council` | Accept (loyalty +10 more; Aenor army experience +5) / Ask for more (Free Charter set on Selen if Aenor has `zin_aenor_free_charters_open`, else loyalty −5) |
| honorary_crowns (504) | An Honour from Parim | *Honorary Crowns* | Lerendor, Gunwyn, Girdon, Coldor, Dondor | `generic_court` | Accept (flag `zin_lost_cause_member`; `zin_aenor_opinion_honorary_crown`) / Decline politely; AI accepts at opinion of Aenor ≥ 0 unless its government is Dominion or Shadow |
| league_triumph (505) | A Triumph for the League | *A Triumph for the League* | Aenor | `lost_cause_triumph` | OK: the treasury spent on banners and a parade |
| rangers_of_selen (506) | The Rangers Answer | *The Rangers of Selen* | Selen | `generic_wilds` | Send rangers (Selen loses 1,000 manpower; Aenor Golden Cause +5) / Keep them home (loyalty −5) |
| black_ships (507) | The Black Ships | *The Black Ships* | Aenor | `black_ships_tale` | Fishermen's tales (+10 PP) / Send a ship north (Golden Cause +5, −25 PP; sets `zin_aenor_saw_black_ships`) |
| southern_warnings (508) | Warnings from the South | *Heed the Southern Warnings* | Aenor | `southern_warning` | Laugh, as the court did in 4A 1736 (+25 PP, corruption +2) / Listen (Golden Cause +5; event_for Mirolon southern_aid) |
| hidden_hand (509) | The Hidden Hand | *The Hidden Hand* | Aenor | `generic_court` | The appointments follow a pattern no king set. OK (Temple Favour relabelled; never names who) |
| deliverer_feast (510) | The Feast of the Deliverer | *The Feast of the Deliverer* | Aenor | `houses` | OK: flavour; stability already granted |
| ledger_of_heirs (511) | The Ledger of Heirs | *The Ledger of Heirs* | Aenor | `thirty_days` (gate `zin_golden_king_dead`: branch H opens only after it) | Rule in the crown's name (Court +10) / Search the old rolls for an heir (Golden Cause +5; if `zin_einar_named`, Host +10). Names no relative of the Golden King. |
| eastern_friends (512) | Gifts from Parim | *Friends in the East* | Noris, Stabilo, Alerhia | `generic_court` | Accept (`zin_aenor_opinion_gifts_accepted`) / Refuse (`zin_aenor_opinion_gifts_refused`) |
| men_of_selen (513) | The Men of Selen | *The Men of Selen* | Selen | `generic_war` | March with the Hailed King (Selen gives Aenor military access; loyalty +5) / Guard Selen first (loyalty −5) |
| southern_aid (514) | Aid from Aenor | *Heed the Southern Warnings* (option Listen) or *The Southern Front* | Mirolon | `mirolon_passes` | Accept (Aenor sends 2,000 arms with `send_equipment`; `zin_aenor_opinion_southern_aid`) / Decline |
| league_invite (515) | The Open Oath | *The Open Oath* | Mirolon, Lerendor, Gunwyn | `concord_council` | Join Aenor's faction (`add_to_faction` from Aenor) / Decline; AI joins when at war with Volgan or Zol |
| treaties (516) | Treaties, Not Conquest | `zin_aenor_offer_treaties` | each country it names | `generic_peace` | Accept peace (`white_peace` with Aenor) / Fight on |
| fourth_age_ends (517) | The Fourth Age Ends | `zin_aenor_announce_fourth_age` | every country | `crown_of_aen` (gate `zin_einar_crowned`: the focus requires it) | OK. Says the King wears the Necklace of the Abyss and that its price is not known. |
| free_peoples (518) | The Free Peoples Are Called | `zin_aenor_call_free_peoples` | each country it names | `generic_war` | Fight beside Aenor (`add_to_faction` from Aenor if Aenor leads a faction, else military access both ways) / Stand alone; AI accepts unless at war with an ally of Aenor |
| common_cause_offer (519) | A Common Cause | `zin_aenor_offer_common_cause` | each country it names | `generic_war` | Open the roads (`give_military_access` to Aenor; Aenor gives it back) / Refuse |

`white_peace`, `add_to_faction`, `give_military_access`, `send_equipment`, `has_war_with` and `country_event` are 1.19.3 engine names.

### Icons

Every key is from the icon catalog ([../02_icon_catalog.md](../02_icon_catalog.md)); no new key is needed. Spirits use the icon of the focus that adds them. No icon shows the Deliverer, Einar or Zol; *The Light of Glo* shows only the crystal.

| Branch | Focus → icon |
| --- | --- |
| A | the_golden_court `crown_gold`; sale_of_offices `seal_royal`; audit_treasury `ledger_coins`; gilded_halls `palace_parim`; merchant_princes `guild_hall`; honest_ledgers `seal_wax`; dismiss_flatterers `sceptre`; royal_triumph `war_drums`; golden_tribute `tribute_chest`; royal_mint `coin_chest`; court_of_accounts `council_table`; crown_purse `coin_chest`; golden_jubilee `feast_table`; reform_the_court `charter_old` |
| B | great_lake_ports `harbour_lake`; roads_of_parim `roads_paved`; lake_shipwrights `shipwright_yard`; market_charters `market_stalls`; canal_works `canal_lock`; lake_fleet `galley_oars`; sea_trade `ship_voyage`; royal_foundries `foundry_fire`; guild_halls `guild_hall`; eastern_caravans `caravan`; arsenals_of_parim `forge_anvil`; universities `university_hall`; kingdom_of_plenty `granary`; kingdoms_armouries `sword_shield` |
| C | middle_kingdom_concord `concord_circle`; convene_the_concord `council_table`; royal_envoys `envoy`; golden_charters `charter_golden`; charters_renewed `charter_old`; wall_charter `charter_wall`; concord_levies `levy_muster`; selen_accord `scroll_treaty`; asgard_isle `lighthouse`; kingson_gate `fort_wall`; tribute_roads `tribute_chest`; peoples_of_the_concord `banner_league`; common_army `spear_levy`; concord_reborn `alliance_rings` |
| D | oaths_of_the_lost_cause `handshake_oath`; kings_league `banner_league`; frontier_companies `scout_lantern`; scholars_of_the_cause `book_lore`; triumph_of_the_league `war_drums`; honorary_crowns `crown_iron`; rangers_of_selen `ranger_cloak`; watchers_on_the_wall `beacon`; old_genealogies `heir_rolls`; black_ships `black_hulls`; southern_warnings `ember_desert`; the_kings_tasters `healer_herbs`; shield_of_the_concord `charter_shield`; the_hidden_hand `eye_watchful`; proof_of_blood `scroll_sealed`; lost_cause_reborn `banner_plain` |
| E | temples_of_the_deliverer `temple_parim`; houses_of_the_first_light `house_first_light`; temple_schools `book_lore`; merovans_seals `seal_chancellor`; royal_almoners `alms_bread`; birth_rolls `birth_rolls`; blessed_crown `crown_radiant`; kings_own_counsel `seal_royal`; feast_of_the_deliverer `censer`; one_faith_one_realm `sun_veiled` |
| F | royal_army `sword_shield`; commissions_for_sale `coin_chest`; commissions_by_merit `scroll_sealed`; great_wall `fort_wall`; golden_guard `knight_lance`; drill_fields `spear_levy`; wall_garrisons `fort_wall`; coastal_watch `lighthouse`; pacify_bloody_forest `forest_ancient`; new_doctrine `war_council_map`; strait_fortresses `strait_chain`; kings_host `levy_muster`; mobilise_the_realm `war_drums` |
| G | poison_in_the_cup `healer_herbs`; arrest_the_chancellor `seal_chancellor`; seize_the_ledgers `ledger_coins`; the_loyal_clergy `hymn_choir`; the_kings_war `sword_shield`; golden_king_reborn `crown_gold` |
| H | regency_of_gold `regency_seals`; buy_the_captains `coin_chest`; ledger_of_heirs `heir_rolls`; a_golden_peace `olive_branch`; crush_the_pretenders `crown_broken`; gold_for_the_dominions `tribute_chest`; treasury_of_war `ledger_coins`; crown_kept_for_no_king `empty_throne` |
| I | first_of_his_name `crown_radiant`; seals_of_government `seal_chancellor`; silence_the_dissenters `confessional`; temple_and_crown `temple_parim`; deliverers_relief `alms_bread`; friends_in_the_east `caravan`; denounce_the_impostor `scroll_sealed`; shield_of_deliverance `palace_wards`; oaths_of_the_realm `handshake_oath`; hold_parim `palace_parim` |
| J | concord_of_equals `concord_circle`; speakers_council `council_table`; letters_to_the_free `scroll_treaty`; common_defence `alliance_rings`; equal_tolls `toll_house`; restore_by_force `siege_trebuchet`; league_of_free_crowns `banner_league`; the_concord_stands `charter_free` |
| K | king_without_a_house `crown_hailed`; son_of_ein `lone_sword`; men_of_selen `ranger_cloak`; call_the_free_peoples `beacon`; light_of_glo `crystal_green`; no_crown_by_force `charter_free`; the_last_alliance `alliance_rings`; dragon_banner `dragon_wing`; retake_parim `siege_trebuchet`; the_people_choose `banner_plain` |
| L | abandoned_throne `empty_throne`; the_captains_rule `war_council_map`; open_temple_vaults `reliquary`; send_for_the_stranger `envoy` |
| M | aenor_beset `fort_wall`; hold_the_western_shore `anchor_rope`; the_strait_betrayed `strait_chain`; against_the_deathless `dead_ranks_far`; the_wall_holds `fort_wall`; the_southern_front `pass_fort`; levy_of_the_lake `levy_muster`; fortress_parim `palace_parim`; a_common_cause `handshake_oath`; last_stand `sword_shield` |
| N | a_kingdom_of_ruins `quarry_stone`; treaties_not_conquest `olive_branch`; the_fourth_age_ends `crown_aen` |

## AI

### Historical route (under `zin_rule_historical_path`, 4A 1748–1760)

Approximate dates; 70-day focuses unless noted.

| Period | Focuses in order |
| --- | --- |
| Thaw 1748 – Harvest 1748 | the_golden_court (35), temples_of_the_deliverer (35), sale_of_offices, oaths_of_the_lost_cause (35), kings_league |
| Fallowing 1748 – Highsun 1749 | houses_of_the_first_light, triumph_of_the_league (35), great_lake_ports, merovans_seals (35), middle_kingdom_concord |
| Goldfield 1749 – Highsun 1750 | convene_the_concord (35), golden_charters, gilded_halls, royal_army, commissions_for_sale (35), birth_rolls |
| Highsun – Mistfall 1750 | temple_schools, blessed_crown; feast_of_the_deliverer in progress when the King dies |
| Longnight 1750 – 1751 | first_of_his_name (35), silence_the_dissenters (35), seals_of_government, deliverers_relief, feast_of_the_deliverer, one_faith_one_realm |
| 1751 – 1753 | temple_and_crown, friends_in_the_east, merchant_princes, golden_tribute, roads_of_parim, market_charters, honorary_crowns, shield_of_deliverance, scholars_of_the_cause, old_genealogies, concord_levies |
| 1754 | denounce_the_impostor (35; on `zin_einar_named` and the warning), oaths_of_the_realm, golden_guard |
| 1755 | aenor_beset (35), hold_the_western_shore, the_strait_betrayed, hold_parim, mobilise_the_realm, against_the_deathless |
| 1756 (after zin_aenor.300) | abandoned_throne (35), the_captains_rule (35), open_temple_vaults (35), send_for_the_stranger (35), proof_of_blood, lost_cause_reborn |
| 1757 (Einar hailed) | king_without_a_house (35), son_of_ein, men_of_selen (35), light_of_glo, dragon_banner (35), the_wall_holds |
| 1758 – 1759 | retake_parim, call_the_free_peoples, the_last_alliance, no_crown_by_force (35), fortress_parim, levy_of_the_lake (35), last_stand |
| 1760 | the_people_choose (35); after zin_aenor.400: a_kingdom_of_ruins, treaties_not_conquest, the_fourth_age_ends |

The historical AI never takes: audit_treasury, charters_renewed, commissions_by_merit, the_kings_tasters, the_hidden_hand, kings_own_counsel, pacify_bloody_forest before the King's death, restore_by_force, or branch G.

### Alternative routes

| Route | Choices | Leads to |
| --- | --- | --- |
| **The reformer** | audit_treasury → court_of_accounts; commissions_by_merit; the_kings_tasters → the_hidden_hand; kings_own_counsel; the King's Health decisions | Plot exposed, the Council's War, branch G, `zin_golden_king_survives` |
| **The shield of the Oath** | charters_renewed → selen_accord → concord_reborn; frontier_companies → southern_warnings → shield_of_the_concord | A strong Oath and a real Golden Cause before the war; Host support high when Einar appears |
| **The Regency of Gold** | Gild everything, choose the Court at zin_aenor.201, branch H | `zin_aenor_regency_endures` if it survives to 1760 |
| **The Oath of Equals** | Choose the Dominions at zin_aenor.201, branch J | `zin_aenor_concord_of_equals` |
| **The Deliverer's kingdom** | Choose the Faithful and keep them in power past 1756 (Afrit spec permitting) | The Ashen Throne (Afrit spec, world systems) |
| **The early host** | Golden Cause scholars and frontier, shelter Einar through the journey's warning event `zin_einar.82` ("Shelter him", flag `zin_einar_crown_shelters`; the journey owns this one warning, decision O4), back the Host when it rises | Aenor hails Einar and fights beside his Host before 1757; he becomes its leader only at the coronation (O1), which still waits for `zin_afrit_dead` |

AI personalities outside the historical rule weigh by situation: corruption above 75 raises the reform focuses ×2; Volgan or Zol bordering an Aenor ally raises Golden Cause frontier focuses ×2; a Free Dominions league raises branch J ×2 and keeps *Restore the Charters by Force* at weight 5.

## Acceptance

1. The compiler builds `aenor.json` with 130 focuses and no errors; compiler checks 1–7 pass; the tree is 41 columns wide (x 0–40) and 16 rows deep (y 0–15); positions are unique; every focus sits below its prerequisites; the two-way exclusives (*The Sale of Offices* / *Audit the Royal Treasury*, *The Golden Jubilee* / *Reform the Court*, *The Golden Charters* / *The Charters of Parim Renewed*, *The King's Own Counsel* / *One Faith, One Realm*, *Commissions for Sale* / *Commissions by Merit*, *Equal Tolls* / *Restore the Charters by Force*) are symmetric; every cost is 35 or 70 days; the tree has 0 `raw` blocks.
2. Every focus icon and spirit icon is one of the catalog's 175 keys and every event picture one of its 52 picture keys with the right crop; `ledger_of_heirs` and `fourth_age_ends` pass the gated-picture check.
3. Every modifier in the spirits table exists in the game's `modifiers_documentation.md`; every `call` and `check` resolves to a scripted effect or trigger of the mechanic's files or of `common/scripted_effects/zin_aenor.txt`; every full mechanic idea id exists in `common/ideas/zin_aenor_court.txt`.
4. On 1 Thaw 4A 1748 no available focus declares war except *Pacify the Bloody Forest*, and its AI weight is 0; no root of branches G–N is available.
5. The secret check passes: no text reachable before `zin_afrit_revealed` names Afrit; before `zin_einar_named` no text names Einar.
6. The HOI4 Agent Tools focus inspector and script validator report no errors in the staged files; `hoi4_focus_render` draws branches A–N in the tabled columns.
7. Isolated Linux run, one in-game year from 1 Thaw 4A 1748 under the historical rule: AI Aenor completes *The Golden Court*, *The Temples of the Deliverer*, *The Sale of Offices*, *The Oaths of the Golden Cause* and *The King's League* in that order within ±120 days of the tabled period, and nobody is at war.
8. Long historical observer run (4A 1748–1760): AI Aenor takes *Denounce the Impostor* in 4A 1754, *Send for the Stranger* in 4A 1756 and *The People Choose Their King* before Einar's coronation in 4A 1760.
9. A civil-war breakaway of Aenor shows the Aenor tree and can take its camp's branch root.
10. With `zin_golden_king_plot_exposed` forced, branch G opens; with the Court forced as ruling camp, branch H opens; with the Dominions forced, branch J opens; after the ruling camp changes, the old camp's branch focuses are unavailable.

## Open questions

Settled since the draft: the compiler accepts full mechanic idea ids and an event id base (decision S9), so the tree keeps `zin_aenor` with ids 500–519; *Pacify the Bloody Forest* stays as a player-only choice with AI weight 0 before the Golden King's death (decision D8); the tree keeps 140 focuses and branches L and N stay separate (proposed); *Friends in the East* only sends gifts and decides nothing about which courts later kneel, which each game decides (decision S1, owner short list 11).

Owner question still open ([OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md), aenor 10):

1. Should Luisa appear by name in Aenor's events before the palace battle? Proposal the work proceeds on: no; Aenor's events name only Selen and its rangers.

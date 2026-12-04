# Aenor's rework: what K180 C3 reads (hand-over, 27 November 2026)

The focus lane builds Aenor's reworked Fourth Age tree (`docs/plans/aenor_rework/plan.md`, approved by the lead under owner answer 286). The plan's section 15.1 and the treaty breaks of section 15.3 belong to K180 C3 (`docs/plans/aenor_fall/k180_tranche_plan.md`): the hold tools on the fall's seats and the breaking of the treaty lands. The tree sets the flags below; C3's decisions read them in their `visible` block. Nothing in the tree waits on C3 to compile, but these focuses do nothing real until C3 reads their flags (the reward-substance gate reports them as generic until then).

## The open flags (country flags on Aenor)

| Flag | Set by the focus | C3 decision it opens (plan section 15.1 or 15.3) |
| --- | --- | --- |
| `zin_aenor_open_sell_seat` | `sale_of_offices` | Sell a Seat at Parim |
| `zin_aenor_open_triumph` | `gilded_halls` | A Triumph in the Gilded Street (exists as `zin_fall_triumph`: add the flag to its `visible`) |
| `zin_aenor_open_reswear` | `honest_ledgers` | Re-swear by Law |
| `zin_aenor_open_honest_ledgers` | `honest_ledgers` | Honest Ledgers (exists as `zin_fall_honest_ledgers`: add the flag) |
| `zin_aenor_open_recall_office` | `court_of_accounts` | Recall a Sold Office |
| `zin_aenor_open_buy_rolls` | `crown_purse` | Buy the Captains' Rolls |
| `zin_aenor_open_houses_relief` | `houses_of_the_first_light` | The Houses' Relief |
| `zin_aenor_open_golden_guard` | `golden_guard` | Send the Golden Guard, aimed at seats (exists as `zin_fall_golden_guard`) |
| `zin_aenor_open_strike_roll` | `kings_host` | Strike the Roll |
| `zin_aenor_open_mend_roads` | `roads_of_parim` | Mend the Roads of Aen |
| `zin_aenor_open_lift_lamps_peace` | `kings_own_counsel` | Break the Lamp's Peace (the treaty break of the shore and the bluff) |
| `zin_aenor_open_break_treaty` | `the_treaty_lands` (pending on the four treaty lands) | Break the [Treaty] |

## Other state the tree sets for the fall

| Flag | Scope | Set by | Meaning for the fall |
| --- | --- | --- | --- |
| `zin_aenor_march_paid` / `zin_aenor_march_cut` | Aenor | event The Muster at Parim (`royal_army`) | the march holds stay sworn, or lapse |
| `zin_aenor_commissions_sold` | Aenor | `commissions_for_sale` | the rootless march holds follow the crown at cracks while the Gilt is 40 or more; the Marcher Captains have no generals |
| `zin_aenor_houses_loan` | Aenor | event The Houses' Offer (`temples_of_the_deliverer`) | the Lamp's Peace cannot be lifted while the loan stands |
| `zin_fall_lamp_sees_hold` | Aenor | `one_faith_one_realm` | the Lamp's sees inside Aenor do not crack until the Harvest |
| `zin_fall_keeps_seal` | Corogon | events Keep the Seal and Letters from Corogon | Corogon stays sworn through the first crack |
| `zin_fall_heir_first` | global | Proof of Blood, The Heir's Blood Proclaimed | the Heir's side is weighed first at each realm's next crack |
| `zin_fall_law_holds` | Aenor | `the_concord_stands` | no held realm breaks at a crack (already read by the fall) |

The fall already reads two of the tree's states (wired in `tools/content/lib/mech_aenor_fall.mjs`): the Pretender does not rise while `zin_aenor_eronel_heir` is set (The Ledger of Heirs), and the Marcher Captains do not rise while `zin_aenor_captains_held = yes` (Buy the Captains, or The Captains' Oath under an iron Crown's Hand).

The Crown's Hand ranges (`zin_crown_hand_gold`, `_law`, `_iron`, `_ironbound`, `_gilded`) and its crisis flags (`zin_crown_hand_crisis_gold`, `_iron`) replace the fall's way flags for C3's price and cost rules (plan section 5.1); the tree still sets the way flags `zin_fall_way_gold`, `_law` and `_iron` until C3 has moved to the Hand.

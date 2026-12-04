# Vindael: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Vindael) and the realm file `docs/world/realms/cold_lands.md` §8, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 15 (the name Vindael; the "-waith" name is retired); K68 (Porideon lent to Margorodai's league, the Grey Breath, the nine shut years); the Cold Lands mechanic spec `docs/specs/04_mechanics/cold_lands.md` (the Harbour Compact, `zin_cold.71`); Ilvaro's Wind-Wife stays Ilvaro's mechanic; the peoples' spec `men.md` (the sea variant).

**Base material:** the realm file (Vindael, Vindklev of Braenndor, Poloto, Vatolt); the conflicts `cold_lands_carriers`, `cold_lands_pandar_grounds`, `cold_lands_wreck_ledges`; the current tree `common/national_focus/zin_regional_windwaith.txt` (tag `VND`).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_windwaith`: 34 focuses in six routes (the council of sails 20%, the windward harbours 33%, the shipwrights 0%, the cold sea watch 17%, when the south burns 40%, the harbour militia 0%): about 20% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

---

## 1. What the tree is for

**Vindael on 1 Thaw 4A 1748** is the seafarers of the ice arm and its wind-isle harbour Porideon: 12 states, about 45,000, free and neutral. Speaker Branak Hozen of the harbour council leads them. They are pilots, whalers and sealers. Once they lent Porideon to the island league of Margorodai; when the league's ships brought the Grey Breath, they cut them loose and shut the harbour for nine years. Since 4A 702 they have run a whaling route south on the islanders' sold charts. Every gale season they buy their winds from Ilvaro's Wind-Wife and say nothing of it.

- History: Vindael carries for both sides of the runaways' war. In the Fifth Age the southern crowns rebuild after the great war, and Vindael bids to carry their grain north for the new Compact.

**The first real choice:** feed the holds for a Harbour Compact with Coldor (a crown's creditor), or carry grain for every buyer (Free Harbours).

## 2. Lore basis

| Element | Status |
| --- | --- |
| Porideon, the league of Margorodai, the Grey Breath, the nine shut years | owner (K68) |
| The name Vindael | owner (answer 15) |
| The whaling route south (4A 702); the winds bought from the Wind-Wife | chapter canon |
| The Harbour Compact with Coldor | mechanic spec |
| The Nine Shut Years and Pilots of the Arm as mechanics, the Three Knots as a purchased wind, the Harbour League, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Nine Shut Years (proposed)

In a plague year (any plague event in a neighbouring sea zone's coasts), decision *Shut Porideon*: the plague is stopped at Vindael's coast; trade with every partner is lost (−50% of the carrying income) for the plague's length. Reopened, every carrier keeps its goodwill only if Vindael has carried for it in the two years before (opinion +15, or −15).

### 3.2 Pilots of the Arm (proposed)

A fleet with Vindael's pilots aboard crosses the arm's ice without attrition and is never caught by the ice in a hard winter. Vindael hires the pilots out as a decision (*Lend Pilots*: a partner's fleet gets the safe crossing for a year; Vindael gets 30 PP and the partner's opinion +10).

### 3.3 The Carrier's Ledger (proposed)

The carrying trade is a ledger of partners (0 to 5). Each partner pays Vindael a share (political power and civilian factories by treaty); each partner taken from a rival carrier (Coldor's ports, Poloto) is a `cold_lands_carriers` quarrel. At 5 partners the formable's first step is open.

### 3.4 The Three Knots (proposed)

Once per gale season, decision *Buy a Wind*: the Wind-Wife's three knots (one knot: a fleet's speed +20% for 60 days; two: a convoy's sinkings halved; three: a storm on an enemy fleet). The price is a character's silence: an advisor of the council leaves for the season. The cape's own mechanic stays Ilvaro's; Vindael only buys.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Harbour Council (block C) | The council of sails and its speaker | — | The council's offices; the Nine Shut Years |
| R2 The Carrying Trade (block T) | Carry for every crown | The Harbour Compact or Free Harbours | The Carrier's Ledger; the Harbour League |
| R3 The Wind's Fleet (block W) | The Wind-Wife's winds as a navy | — | The Three Knots; Pilots of the Arm |
| R4 The Great War (block G) | Both sides of the runaways' war | Neutral Sails or Sails for the Living | Neutral profit; or the heir's convoys |
| R5 Open Water (block F, Fifth Age) | Erdae's ships and the southern grain | — | The grain north; Erdae's harbour |

## 5. Every way Vindael grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| By harbour compact | Poloto and Fandhavn (the harbours join by treaty; Poloto a subject at the ledger's 4) | *The League of Harbours* |
| By shared grounds | Greefe's pilots (the Pandar grounds shared, Greefe's ports under the league) | *The Pandar Grounds* |
| By a bought passage | Vindklev of Braenndor (a passage past the ledges bought; its wrecks given up) | *A Passage Past the Ledges* |
| Settlement | the wild ice of the arm in the Giving Ice (answer 273) | *Settle the Arm* |
| Formable | the Harbour League (Vindael, Poloto, Greefe, Vindklev of Braenndor) | *The Harbour League* |

## 6. Conflicts short of war

`cold_lands_carriers` (partners taken from Coldor's ports and Poloto); `cold_lands_pandar_grounds` (Greefe's sealers); `cold_lands_wreck_ledges` (Vindklev's wreck claims on Braenndor); the Harbour Compact with Coldor (taken or refused).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Cold Lands mechanic (`cold_lands.md` §7) | *A Harbour Compact* sends `zin_cold.71` to Coldor; *Free Harbours* makes its AI refuse |
| The Einar journey (`einar_journey.md`, stage 6) | *A Harbour for Strangers*: `zin_einar_safe_harbour` (the resupply weight in ports of call) |
| The peoples' spec (`men.md`, sea variant) | `zin_pp_men_marque_open` (the Wind's Fleet's letters); `zin_pp_men_settle_open` (Settle the Arm) |
| Ilvaro's Wind-Wife | *Buy a Wind* (Vindael buys; Ilvaro's mechanic sets the price season) |

### Flags other systems read

The old tree sets three flags that other files read; the tree id becomes `zin_vindael` and the realm's own flag migrates with its readers.

| Old flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_regional_windwaith_free_harbours` | `free_harbours`, renamed `zin_vindael_free_harbours` | `zin_cold.71` (`events/zin_cold.txt`): the AI refuses Coldor's Harbour Compact; `docs/specs/04_mechanics/cold_lands.md` §7 and the acceptance step 14, and `00_contract_additions.md`: the reader and both specs migrate to the new name |
| `zin_einar_safe_harbour` | `harbour_for_strangers` | the Einar journey's ports of call (`einar_journey.md` stage 6; `00_contract_additions.md`), the Adel and Nondondor trees and the Adel achievement read it for their own ports: unchanged |
| `zin_lost_cause_member` | `sails_for_the_living`, once `zin_einar_named` is set | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): Vindael's convoys sail for the Cause in the great war |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The grain north:** the southern crowns rebuild; Vindael bids to carry their grain to the holds for the new Compact (the Hungry Compact's relief by sea).
- **Erdae's Ships (F16, from 1775):** Erdae's whalers reach the arm; Vindael can be their Cold Lands harbour (trade, a technology share) or close the arm to them.

## 9. AI

- **Historical:** the council; the carrying trade with Free Harbours (Vindael carries for every buyer); Neutral Sails in the great war; the grain north in the Fifth Age; Erdae's harbour.
- **Factors:** the ledger's partners; a plague year (*Shut Porideon* always taken); the Compact's lean with Coldor.
- **Scenarios:** S1 historical start; S2 Coldor's *The Windwaith Question* (`zin_cold.71`); S3 a plague year; S4 the great war with Einar named; S5 Fifth Age, Erdae's ships.

## 10. The tree, focus by focus

### C. The Harbour Council

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| council_of_sails | The Council of Sails | — | 35 | The speaker's seat filled by the harbour guilds: an advisor slot and the council's offices. | politics |
| the_nine_shut_years | The Nine Shut Years | council_of_sails | 35 | Opens *Shut Porideon* (3.1). | mechanic, unlock |
| hear_the_fishermen | Hear the Fishermen | council_of_sails | 35 | The whalers and sealers seated on the council: stability +5%; the whaling route's income. | politics |
| harbour_for_strangers | A Harbour for Strangers | hear_the_fishermen | 35 | Flag `zin_einar_safe_harbour`; strangers' ships resupplied at Porideon (opinion with every carrier +5). | diplomacy |

### T. The Carrying Trade

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_carrying_trade | The Carrying Trade | council_of_sails | 35 | Opens *The Carrier's Ledger* (3.3) with its first partner. | mechanic |
| a_harbour_compact | A Harbour Compact | the_carrying_trade; excl free_harbours | 35 | Sends `zin_cold.71` to Coldor: the holds fed by Vindael's hulls (both `zin_cold_harbour_compact`); Coldor's creditor (Coldor pays a yearly debt in PP). | diplomacy |
| free_harbours | Free Harbours | the_carrying_trade; excl a_harbour_compact | 35 | Historical. Flag `zin_vindael_free_harbours`; grain carried for every buyer (the ledger +1 partner). | diplomacy |
| the_league_of_harbours | The League of Harbours | the_carrying_trade | 35 | Poloto and Fandhavn bound by a harbour treaty (Poloto a subject at the ledger's 4). | map, diplomacy |
| the_pandar_grounds | The Pandar Grounds | the_league_of_harbours | 35 | The Pandar grounds shared with Greefe; Greefe's ports in the league. | map |
| a_passage_past_the_ledges | A Passage Past the Ledges | the_league_of_harbours | 35 | A passage past Braenndor bought from the Ledge-Mother; Vindklev's wreck claims end. | diplomacy |
| the_harbour_league | The Harbour League | the_pandar_grounds, a_passage_past_the_ledges | 105 | Unlocks the formable *The Harbour League* (Vindael, Poloto, Greefe, Vindklev of Braenndor). | identity, unlock |

### W. The Wind's Fleet

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| pilots_of_the_cold_coast | Pilots of the Arm (renamed) | council_of_sails | 35 | Opens *Pilots of the Arm* (3.2) and *Lend Pilots*. | mechanic |
| the_wind_wifes_price | The Wind-Wife's Price | pilots_of_the_cold_coast | 35 | Opens *Buy a Wind* (3.4). | mechanic, unlock |
| the_long_hulls | The Long Hulls | pilots_of_the_cold_coast | 35 | The whalers' hulls as warships: a naval design bonus and a dockyard. | military |
| the_windward_squadron | The Windward Squadron | the_long_hulls, the_wind_wifes_price | 70 | A squadron spawned; `zin_pp_men_marque_open` (letters of marque for the wind's fleet). | military |

### G. The Great War

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| when_the_south_burns | When the South Burns | the_carrying_trade; `zin_war_of_last_crowns` | 14 | Opens the dividing choice. | event |
| neutral_sails | Neutral Sails | when_the_south_burns; excl sails_for_the_living | 35 | Historical. Carry for both sides: the ledger's income doubled for the war; every side's opinion −5. | diplomacy |
| sails_for_the_living | Sails for the Living | when_the_south_burns; excl neutral_sails; `zin_einar_named` | 35 | Flag `zin_lost_cause_member`; convoys to the heir (`zin_einar_aid_host`). | diplomacy |

**The flag stays internal (the lead, 28 November 2026).** `zin_lost_cause_member` keeps its key, but "the Lost Cause" is a retired name. The focus sets it inside `hidden_effect`, with a `custom_effect_tooltip` that names the current league, the Golden Cause ("Joins the Golden Cause"). Any check of it in a player-visible block is a `hidden_trigger` with a `custom_trigger_tooltip` in the same name. The raw key and the old name never show.

### F. Open Water (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| grain_for_the_north | Grain for the North | — | 35 | The southern grain carried to the holds: Coldor's Hungry Compact relieved by sea (Coldor's opinion +25; income). | diplomacy |
| erdaes_ships | Erdae's Ships | grain_for_the_north; date 1775 | 35 | Erdae's whalers at Porideon: a trade deal and a naval technology share; or the arm closed (their opinion −30). | diplomacy |
| settle_the_arm | Settle the Arm | grain_for_the_north | 70 | The wild ice of the arm settled in the Giving Ice (`zin_pp_men_settle_open`; cores on two freed states). | map |

**Total:** 4 (C) + 7 (T) + 4 (W) + 3 (G) + 3 (F) = **21** focuses against 34. The cut is the shipwrights' and militia's experience and flavour steps; the plan proposes 21 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Shut Porideon* | the_nine_shut_years | a plague year | 25 PP | 3.1 | the plague's length | always in a plague year |
| *Lend Pilots* | pilots_of_the_cold_coast | a partner with a fleet | 10 PP | 3.2 | 365 d | to partners |
| *Buy a Wind* | the_wind_wifes_price | a gale season; an advisor to lose | 25 PP | 3.4 | one gale season | at war |

**Missions:** *The Grain Carried* (feed the holds through a Hungry Compact winter by sea).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| C | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| T | 7 | 100% | 0 | 0 | 0 | Poloto | 1 formable | 0 |
| W | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| G | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 3 | 100% | 0 | 2 freed states | 0 | 0 | 0 | 0 |

## 13. Layout intent

C at columns 0 to 2, T at 3 to 7, W at 8 to 10, G at 11 to 12; F in its own band. About 13 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the shipwrights' block, the harbour militia, the cold sea watch's generic steps, the speakers' seat and the open council rolls (merged into *The Council of Sails*). Kept by key: `council_of_sails`, `the_carrying_trade`, `a_harbour_compact`, `free_harbours`, `pilots_of_the_cold_coast` (renamed), `the_long_hulls`, `the_windward_squadron`, `hear_the_fishermen`, `harbour_for_strangers`, `when_the_south_burns`, `neutral_sails`, `sails_for_the_living`. `convoys_to_the_heir` merges into `sails_for_the_living`. The character ids (`zin_regional_windwaith_*`) stay.

## 15. Achievement hooks

*The Grain Carried*: feed the holds through a Hungry Compact winter by sea (hard). *A Nine Years' Door*: close Porideon through a plague year and keep the ships' goodwill after (hard). *First of Erdae's Ships*: be the Cold Lands' harbour for Erdae's whalers (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Shut Porideon, Lend Pilots, Buy a Wind. Event pictures: Porideon Shut; The Wind-Wife's Knots; Erdae's Ships.

## 18. Promotion

On the lead's approval the plan becomes Vindael's section of `docs/specs/05_focus_trees/regional/cold_lands.md` (replacing "Windwaith") and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

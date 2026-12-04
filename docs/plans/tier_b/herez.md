# Herez: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286; resized to the answer 317 floor and built on 4 December 2026 (sections 10 to 14); its new lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Herez) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 247 (the Klungori Guard returns as it was); FRAME §5 (Rhavoth, the one barrow-king); K64 and K68 (Edran's iron key); the path spec's CP 15 (Volgan retakes Mirolon and marches north through Herez) and CP 19 and CP 22; the Fifth Age beat F09 (the Ember Hunt).

**Base material:** the realm file (Herez, Doravel, the Klungori Guard, Rhavoth, Skurmoroth); the conflicts `middle_midwinter_walk` and `middle_skurmoroth_wage`; the current tree `common/national_focus/zin_regional_herez.txt`; the approved Mirolon plan (the beacon line, the Long Fire and its Belief) and Volgan plan (the March North through Herez); the peoples' spec `men.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_herez`: 33 focuses in five routes (the southern marches 11%, friends across the border 50%, the marcher lords 14%, the march charter 50%, the storm breaks 14%): about 24% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**The deep past (K64).** The owner adopted the branch *The Eastern Forts* on 25 October 2026 (`docs/specs/04_mechanics/deep_past.md`); this plan keeps its focus and effect as they are and hangs it from the Pass Guard.

**Corrections to the current tree.** It is a generic marcher tree with pastures, smiths and a council; the iron key, the South Pass, Rhavoth's midwinter walk, Doravel, the Klungori Guard and Skurmoroth are absent. Its storm branch fights on after the march, but Herez is overrun at CP 15 on the historical path, so the rework gives it an occupation and resistance route and a return.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Herez is the southern march: 2 states, seat Arvez, about half a million, free and in the Oath. Marcher-Lord Heziel of the house of Hezar is sworn on the iron key in the gate-church at Arvez. Every second son serves in the Pass Guard.

- It holds the South Pass, the road from Volgan's south to Parim, with Edran's iron key.
- Mirolon's Long Fire runs through it to Parim, and Herez half believes it.
- Rhavoth, the barrow-king Kalmiros, claims Herez and walks its border every midwinter.
- Doravel's shepherd valleys pay him bread and salt; the Klungori Guard holds the pass's western foot unpaid; Skurmoroth's orc bands hold the southern pastures as an old wage.
- History: on the historical path it is the first to meet Volgan's march north (CP 15) and is overrun; it is rebuilt in the Fifth Age as the gate of the Ember Hunt.

**The border question:** under the Iron Key the march takes one of three answers: Friends Across the Border (Mirolon's Long Fire), the Gate-Church Oath (the crown's south), or the Key Is Ours (a march that answers to no one). The third is **proposed alternate history**, a player's choice allowed by the lead's ruling of 4 December 2026; it is not lore and is not written into `docs/world/` or the vault.

**The first real choice:** believe Mirolon's beacons and close the pass early, which is costly in trade and in Parim's trust, or keep it open and trust the Oath.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Held by the Kalioth for a century; given its iron key by Edran; the South Pass and its Pass Guard | chapter canon (K64, K68) |
| Rhavoth claims Herez and walks its border every midwinter; Doravel pays bread and salt | chapter canon |
| Volgan's march north through Herez (CP 15) | path spec |
| The iron key as a closing mechanic, the midwinter choices, the March of the Key, the key carried away, every focus and number | **proposed** |

## 3. Herez's own mechanics

### 3.1 The Iron Key (unique, proposed)

- **Close the South Pass** (decision, 50 PP): the pass's states are closed to every army without Herez's leave. A closed pass gives an army crossing it without access −30% attack and attrition; Volgan's March North (the Volgan plan's `zin_volgan_begin_march`) waits 60 days longer if the pass is closed before it begins.
- **The cost:** while the pass is closed, the trade through it stops (Herez's and its neighbours' income −), and every Oath realm's opinion of Herez falls by 2 a month unless the Long Fire's Belief stands at 50 or more.
- **Open the pass** (decision, free) ends it.
- **The key's toll** (a later focus): while open, the pass pays a toll on trade.

### 3.2 The Midwinter Walk (unique, with Rhavoth and Doravel, proposed)

- **Each midwinter** Rhavoth walks Herez's border (an event).
  - *Bread and salt:* 25 PP; the walk passes; Rhavoth's claim stays quiet for a year.
  - *Bar the road:* the barrow-guard walks (a border war on Herez's border state from Rhavoth's side, short and cold).
  - *Send a priest of the Twelve:* a faith crisis; a third of the time the priest comes back and learns one thing of what binds him (a step of the mission *What Binds the King*).
- **A standing policy** set by a focus makes one answer automatic and cheaper.

### 3.3 The Long Fire's relay (shared with Mirolon, proposed)

Herez is a beacon on Mirolon's line. When Mirolon lights the Long Fire, Herez chooses: relay it to Parim (the Belief's effect reaches the Oath; Herez's own trust is spent if it was false) or hold it (the warning stops at Herez; Mirolon's opinion −20).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R0 The Gate-Church Oath (block T, proposed) | The crown's south: smiths and a garrison from Parim | A crown garrison, or the wardens stay marcher | The Southern Door Holds |
| R7 The Key Is Ours (block N, proposed alternate history) | The march answers to no one | Parley with the south, or neither side | The Free March of the Key |
| R1 The Iron Key (block K) | Hold the South Pass | Close early, or trust the Oath | The pass closed at the right moment; the key's toll |
| R2 The Long Fire (block L) | Mirolon's warnings | Relay or hold | The Oath warned; a league of the south with Mirolon and the Guard |
| R3 The Midwinter Walk (block M) | The barrow-king's claim | Bread and salt, the barred road, or the priests | Rhavoth's binding learned; a treaty with the dead |
| R4 The March of the Key (block G) | One march of the South Pass | — | Doravel, the Klungori Guard and the pastures; the March of the Key |
| R5 The Storm (block S) | Volgan's march north | Hold the fords or carry the key away | Occupation and resistance; the return |
| R6 The Gate of the Hunt (block F, Fifth Age) | Rebuilt as the Hunt's gate | — | The pass's southern forts; Rhavoth's question answered |

## 5. Every way Herez grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Vassalage by protection | Doravel (the Moot of the Nine Valleys, 3 states) | *The Nine Valleys* |
| A company hired, then sworn | the Klungori Guard (8 states as target): hired whole, then a subject | *The Company's Roll*, *The Guard Sworn* |
| A charter of pastures | Skurmoroth (the southern pastures, 4 states): the Chartered Herd, a chartered tributary | *The Wage Charter* |
| A border war | a goblin warren state under the range | *The Warrens Under the Range* |
| Reclaimed land | Herez's own states after the occupation | *The Key Returns* |
| Claims after the war | the South Pass's southern forts (after CP 22) | *The Southern Forts* |
| Formable | the March of the Key (Herez with the Grey Hills and the Klungori Guard's land as one march) | *The March of the Key* |

## 6. Conflicts short of war

`middle_midwinter_walk` (tribute, the barred road, the priests); `middle_skurmoroth_wage` (cattle raids, Volgan's coin in 1755, the wage quarrel); the pass closed and opened; the Long Fire relayed or held; the Guard's pay.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Mirolon's beacon line (Mirolon plan) | the relay (3.3); the Belief's threshold for the pass's cost |
| Volgan's March North (Volgan plan) | the pass closed delays it; the march's war goals on Herez; occupation |
| The Oak Oath | *March with the Heir* swears at the moot; the return |
| The Ember Hunt (F09) | the Gate of the Hunt |
| Occupation and resistance (the engine's resistance and compliance) | the hills resist; the key's return |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the gate-church's oath); `zin_pp_men_march_open` (the march lord: Herez is a march realm); `zin_pp_men_homage_open` (Doravel's homage) |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_herez_heard_mirolon` | `hear_the_mirolonese` | Mirolon's events and the contract additions |
| `zin_herez_marches_pact` | `a_league_of_the_south` | Mirolon's events and the contract additions |
| `zin_herez_shelters_mirolon` | `shelter_for_mirolon` | an achievement |
| `zin_mirolon_league_friend` | `a_league_of_the_south` | the faction rules, Mirolon's effects and Olen's old tree |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Gate of the Hunt** (F09): Herez is rebuilt as the gate of the Ember Hunt; the Hunt's realms pass through it, and Herez keeps the road.
- **The Southern Forts:** the South Pass's southern forts claimed after Volgan's body breaks.
- **The Rhavoth Question:** a crusading crown wants Rhavoth gone; Herez and Doravel must choose whether to keep the old bargain, break it, or use what they learned of his binding.
- **Instead:** without the return, Herez is a march of Volgan's remnant, and its people's resistance becomes the Hunt's road.

## 9. AI

- **The border answer:** Friends Across the Border on the historical course (the Fire is relayed); the Key Is Ours never.
- **Historical:** the key and the Pass Guard; the midwinter bread and salt; the Long Fire relayed but the pass kept open (trust the Oath); the Guard hired; the storm: hold the fords, then the key carried away when Arvez falls; the hills resist; the return with the heir (CP 19); the Gate of the Hunt.
- **Never under HISTORICAL:** close the pass early; bar the road at midwinter; the Wage Charter refused by force.
- **Factors:** the Long Fire's Belief (close at 70 off the historical path); Volgan's march flags; Rhavoth's claim.
- **Scenarios:** S1 historical start; S2 the Long Fire lit (CP 14 to 15); S3 the march (CP 15: occupation); S4 the return (CP 19 to 22); S5 free play, the March of the Key; S6 Fifth Age, the Rhavoth question.

## 10. The tree, focus by focus

Generated from `docs/design/focus/regional_herez.json`, which is the source of truth.

### T. The opening trunk and the Gate-Church Oath (11)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| the_southern_marches | The Iron Key | — | 35 | army experience +10; We may close the South Pass to every army, and open it again. |
| march_wardens | The Pass Guard | the_southern_marches | 35 | spirit The Marcher Watch; bunker 1; We may Call Out the Pass Guard. |
| the_gate_church | The Gate-Church Oath | the_southern_marches; excl friends_across_the_border, the_key_is_ours | 35 | stability +0.05; A lord who opens the pass to an enemy will answer before the key. |
| every_second_son | Every Second Son | the_gate_church | 35 | spirit Every Second Son; manpower +2000; In war we may Count the Second Sons. |
| the_lords_hall | The Hall of Hezar | the_gate_church | 35 | political power +25; event What the Road Says |
| the_crowns_armoury | Arms from Parim | every_second_son | 70 | arms works 1 in the seat; relations with Aenor; We may Buy Arms on the Crown's Account. |
| the_march_before_the_moot | The March Before the Moot | the_lords_hall | 35 | political power +50; army experience +10; the Oath's loyalty +5 |
| the_key_sworn_anew | The Key Sworn Anew | the_crowns_armoury and the_march_before_the_moot | 35 | spirit The Key Sworn Anew; stability +0.05; We may Swear the Muster at the Gate. |
| a_crown_garrison | A Crown Garrison | the_key_sworn_anew; excl the_wardens_stay_marcher | 70 | spirit A Garrison from Parim; manpower +1500; Aenor guarantees Herez |
| the_wardens_stay_marcher | Our Own Wardens | the_key_sworn_anew; excl a_crown_garrison | 70 | spirit Marcher Walls, Marcher Spears; army experience +15; We may Drill the Wardens. |
| the_southern_door_holds | The Southern Door Holds | a_crown_garrison \| the_wardens_stay_marcher | 70 | bunker 2 and 1; war support +0.05; the Oath's loyalty +5 |

### K. The Iron Key (12)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| the_key_in_the_door | The Key in the Door | march_wardens | 35 | bunker 1; Closing the pass costs half as much once the lock is kept. |
| the_eastern_forts | The Eastern Forts | march_wardens | 70 | spirit The Raiders' Forts; bunker 1; Should the march be overrun, the raiders' forts will hide the men who raise the hills. |
| close_the_pass_early | Close the Pass Early | the_key_in_the_door; excl trust_the_oath | 35 | The Oath's opinion does not fall for a year. |
| trust_the_oath | Trust the Oath | the_key_in_the_door; excl close_the_pass_early | 35 | guarantee Herez; relations with Herez; Aenor stands guarantor of the march. |
| the_closed_gate | The Gate Stays Shut | close_the_pass_early | 35 | bunker 2; A closed pass wears an enemy down harder. |
| the_goat_tracks | The Goat-Tracks | the_eastern_forts | 35 | political power +50; A closed pass costs the march half as much. |
| the_keys_toll | The Key's Toll | trust_the_oath | 35 | relations with Klungori Guard; While the pass is open it pays a toll. |
| a_key_kept_cold | A Key Kept Cold | the_closed_gate | 70 | war support +0.05; Closing the pass no longer costs the Oath's opinion. |
| the_wagon_road | The Wagon Road to Parim | the_keys_toll | 70 | infrastructure 1; An open road at peace pays the march a little each month. |
| the_wall_across_the_pass | The Wall Across the Pass | a_key_kept_cold | 70 | bunker 2; spirit Watch on the Storm Wall; A closed pass wears an enemy down harder, and holding it earns more. |
| the_toll_charter | The Toll Charter | the_wagon_road | 35 | opens a path (flag) |
| southern_shield_of_the_concord | The Southern Shield of the Oath | the_toll_charter | 70 | spirit The Southern Shield |

### L. The Long Fire (9)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| friends_across_the_border | Friends Across the Border | the_southern_marches; excl the_gate_church, the_key_is_ours | 35 | an offer to Mirolon (Greetings from Herez) |
| hear_the_mirolonese | Hear the Mirolonese | friends_across_the_border | 35 | opens a path (flag) |
| the_grey_hills_beacon | The Beacon on the Grey Hills | hear_the_mirolonese | 35 | When the Long Fire reaches the march, we may send it north. |
| relay_to_parim | Send the Fire North | the_grey_hills_beacon; excl hold_the_fire | 35 | relations with Aenor; Each lighting we send on raises the Belief the south is owed. |
| hold_the_fire | Hold the Fire Here | the_grey_hills_beacon; excl relay_to_parim | 35 | political power +75; spirit Forewarned; relations with Mirolon; The Fire is not sent on to Parim. |
| shelter_for_mirolon | Shelter for Mirolon | relay_to_parim \| hold_the_fire | 35 | manpower +1500; stability +0.02 |
| a_pass_for_the_heron | A Pass for the Watch | shelter_for_mirolon | 35 | military access; relations with Mirolon; army experience +10 |
| a_league_of_the_south | A League of the South | shelter_for_mirolon | 70 | join faction of Mirolon; non aggression Mirolon; guarantee Klungori Guard |
| the_fires_proven | The Fires Were True | a_pass_for_the_heron \| a_league_of_the_south | 35 | army experience +15; manpower +2000; war support +0.05 |

### M. The Midwinter Walk (13)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| the_midwinter_walk | The Midwinter Walk | — | 35 | Each midwinter the march answers Rhavoth's walk. |
| bread_and_salt | Bread and Salt | the_midwinter_walk; excl bar_the_road, the_priests_go | 35 | relations with Rhavoth; relations with Doravel; The walk is answered with bread and salt at half cost, without our asking. |
| bar_the_road | Bar the Road | the_midwinter_walk; excl bread_and_salt, the_priests_go | 35 | war support +0.05; Each midwinter the barrow-guard is met on the border. |
| the_priests_go | A Priest Goes to the Walk | the_midwinter_walk; excl bread_and_salt, bar_the_road | 35 | Each midwinter a priest walks out; the binding is learned faster. |
| the_midwinter_court | The Midwinter Court | bread_and_salt | 35 | stability +0.05; political power +50; an offer to Doravel (An Invitation for Midwinter); Each midwinter the open court steadies the march. |
| the_barrow_roads | Watch the Barrow Roads | bar_the_road | 35 | bunker 2; spirit Forts on the Barrow Roads; A barred road that breaks costs us far less. |
| the_priests_notes | The Priests' Notes | the_priests_go | 35 | research bonus |
| what_binds_the_king | What Binds the King | the_midwinter_walk; after the_midwinter_court or the_barrow_roads or the_priests_notes | 70 | We may Seek What Binds Him. Five steps lie between us and the answer. |
| the_old_rolls | The Rolls of the Kalioth | what_binds_the_king | 35 | research bonus |
| a_treaty_with_the_dead | A Treaty with the Dead | the_old_rolls; excl the_walk_against_our_enemy, the_king_lies_down | 35 | non aggression Rhavoth; relations with Rhavoth; stability +0.05; The walk ends. |
| the_walk_against_our_enemy | The Walk Against Our Enemy | the_old_rolls; excl a_treaty_with_the_dead, the_king_lies_down | 35 | Once, in war, we may Call the Walk against the enemy in our hills. |
| the_king_lies_down | Lay the King Down | the_old_rolls; excl a_treaty_with_the_dead, the_walk_against_our_enemy | 70 | war goal on Rhavoth; war support +0.05 |
| the_midwinter_fire | The Midwinter Fire | what_binds_the_king; after a_treaty_with_the_dead or the_walk_against_our_enemy or the_king_lies_down | 35 | spirit A Quiet Midwinter; manpower +1000; We may Light the Midwinter Fires. |

### G. The growth of the march (13)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| the_marcher_lords | The Marcher Lords | — | 35 | spirit The Marcher Lords; event The Lords at Midsummer; an offer to Doravel (The March Offers Its Wall) |
| the_lords_council | The Company's Roll | the_marcher_lords | 35 | We may Hire the Guard for a year of its service. |
| the_pay_chest | The Pay Chest | the_lords_council | 35 | political power -50; relations with Klungori Guard; political power +50; army experience +10; The Guard we hire comes up with more men. |
| the_guard_sworn | The Guard Sworn to the Key | the_pay_chest | 70 | an offer to Klungori Guard (Herez Asks the Guard to Swear); an offer to Aenor (A Request for the Guard's Charter) |
| the_second_wall | The Second Wall of the Pass | the_pay_chest | 35 | bunker 2; guarantee Klungori Guard; relations with Klungori Guard |
| watching_the_warrens | Watch the Warrens | the_marcher_lords | 35 | spirit The Warrens Counted; relations with Burrikkrit; We will hear when a warren opens. |
| warrens_under_the_range | Warrens Under Our Own Hills | watching_the_warrens | 35 | We may send an expedition into the warrens under our hills. |
| the_wage | The Wage of Skurmoroth | the_marcher_lords | 35 | relations with Skurmoroth; political power +25; We may Pay the Wage. |
| the_wage_charter | The Chartered Herd | the_wage; excl the_pastures_claim | 70 | an offer to Skurmoroth (A Charter for the Herd) |
| the_pastures_claim | The Pastures Are Ours | the_wage; excl the_wage_charter | 35 | claims on Skurmoroth; relations with Skurmoroth; war support +0.05 |
| the_nine_valleys | The Nine Valleys (needs Doravel) | the_marcher_lords | 35 | an offer to Doravel (The March Offers Its Wall) |
| the_march_charter | The March of the Key | the_guard_sworn; after the_wage_charter or the_pastures_claim | 70 | spirit The Lords' Council; The march of the South Pass may be proclaimed. |
| the_grey_hills_ours | The Grey Hills Are Ours | the_march_charter | 35 | claims on Rhavoth; claims on Doravel; cores; Under the March of the Key, every state we own becomes ours by right. |

### N. The Key Is Ours (never on the historical course) (8)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| the_key_is_ours | The Key Is Ours | the_southern_marches; excl friends_across_the_border, the_gate_church | 35 | war support +0.05; spirit A Key of Our Own |
| the_black_toll | The Toll on Every Army | the_key_is_ours | 35 | We may Sell Passage for coin, and bear the ill-will of it. |
| a_parley_with_the_south | A Parley with the South | the_black_toll; excl neither_side | 35 | an offer to Puvulan (Riders Under a White Pennon) |
| neither_side | Neither Side of the Pass | the_black_toll; excl a_parley_with_the_south | 35 | bunker 2; spirit Walls on Every Side; Passage is no longer sold to anyone. |
| the_open_gate | The Gate Opened South | a_parley_with_the_south | 35 | opens a path (flag) |
| walls_on_every_side | Walls on Every Side | neither_side | 70 | manpower +3000; We may Call Out the Pass Guard, whichever way the march is attacked. |
| before_the_key | The Lord Before the Key | the_open_gate | 35 | event The Lord Before the Key |
| the_free_march | The Free March of the Key | the_open_gate \| walls_on_every_side; after before_the_key or walls_on_every_side | 70 | the realm takes a new name; spirit The Free March; non aggression Mirolon |

### S. The Storm (12)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| the_storm_breaks | The Storm Breaks | — | 14 | war support +0.1; spirit The Storm from the South; The Hold the Pass Sixty Days mission begins. |
| call_the_concord | Call the Oath | the_storm_breaks | 14 | war support +0.05 |
| hold_every_ford | Hold Every Ford | the_storm_breaks; excl the_key_carried_away | 35 | bunker 1; Holding the pass sixty days will be worth more. |
| the_key_carried_away | The Key Carried Away | the_storm_breaks; excl hold_every_ford | 14 | A key kept free of the enemy stirs the hills harder. |
| no_ford_without_a_fort | No Ford Without a Fort | hold_every_ford | 35 | bunker 3; bunker 1; Holding the pass sixty days will be worth more. |
| the_last_muster | The Last Muster at Arvez | no_ford_without_a_fort | 35 | manpower +4000; war support +0.05; Calling out the Pass Guard brings twice the men. |
| the_court_in_exile | The Court in Exile | the_key_carried_away | 35 | political power +100; Our claim on every state of the march is kept in exile. |
| the_hills_resist | The Hills Resist | the_storm_breaks; after no_ford_without_a_fort or the_last_muster or the_court_in_exile | 35 | spirit The Marches in the Dark; We may Raise the Hills in a state the enemy holds. |
| ask_the_barrow_king | Ask the Barrow-King | the_hills_resist | 35 | resistance in occupied states; The barrow-guard walks against the enemy in our hills.; event Something Answers |
| march_with_the_heir | March with the Heir | call_the_concord; after no_ford_without_a_fort or the_last_muster or the_court_in_exile | 35 | opens a path (flag) |
| the_marches_restored | The Key Returns | march_with_the_heir | 35 | political power +100; stability +0.1; cores |
| the_pass_rebuilt | The Pass Rebuilt | the_marches_restored | 35 | bunker 3; bunker 2; manpower +1000 |

### F. The Gate of the Hunt (Fifth Age band, behind `allow_branch`) (15)

| Key | Name | Prereq / excl | Days | Reward |
| --- | --- | --- | ---: | --- |
| the_gate_of_the_hunt | The Gate of the Hunt | — | 35 | spirit The Gate of the Hunt; infrastructure 1; In war the Hunt's road brings the march men each month. |
| the_hunts_road | The Hunt's Road | the_gate_of_the_hunt | 70 | infrastructure 2; supply node 1; We may Feed the Hunt. |
| the_hunt_passes | Let the Hunt Pass | the_hunts_road | 35 | military access; war support +0.05 |
| armourers_of_the_hunt | The Armourers of Arvez | the_hunts_road | 70 | arms factory 1; arms 600; Feeding the Hunt also arms it, and us. |
| beacons_for_the_hunt | Beacons for the Hunt | the_hunt_passes | 35 | spirit Beacons of the Hunt |
| the_southern_forts | The Southern Forts | the_gate_of_the_hunt | 70 | claims on the southern forts; We claim the southern forts that face the pass. |
| the_forts_held | Hold the Southern Forts | the_southern_forts | 35 | bunker 3; manpower +2000; While we are at war, the southern forts keep up the march's will. |
| the_key_at_the_head | The Key at the Hunt's Head | the_hunt_passes and the_forts_held | 70 | the realm takes a new name; war support +0.1; army experience +20 |
| the_rhavoth_question | The Rhavoth Question | the_gate_of_the_hunt | 35 | event The Crown Wants the Barrow |
| keep_the_bargain | Keep the Old Bargain | the_rhavoth_question; excl break_the_bargain, bind_the_king | 35 | relations with Rhavoth; political power +50 |
| break_the_bargain | Break the Bargain | the_rhavoth_question; excl keep_the_bargain, bind_the_king | 35 | war goal on Rhavoth; war support +0.05 |
| bind_the_king | Bind Him by His Name | the_rhavoth_question; excl keep_the_bargain, break_the_bargain | 35 | stability +0.05; The claim of Rhavoth is bound for good. |
| the_fire_that_stays | The Fire That Stays | the_rhavoth_question; after keep_the_bargain or break_the_bargain or bind_the_king | 35 | spirit The Fire at the Boundary; manpower +1000; We may Light the Midwinter Fires. |
| the_unpaid_company | The Unpaid Company | the_gate_of_the_hunt | 35 | relations with Klungori Guard; an offer to Klungori Guard (Herez Asks the Guard to Swear) |
| company_of_the_key | The Company of the Key | the_unpaid_company | 70 | spirit The Company of the Key; army experience +25; The Guard we hire fights under the key. |

**Total:** 93 focuses: 78 in the Fourth Age (1 of them waiting for Doravel, which is not on the map yet) and 15 in the Fifth Age band (16% of the tree).

## 11. Decisions and missions

| Decision | Shown by | Conditions | Cost | Effect | Cooldown |
| --- | --- | --- | --- | --- | --- |
| *Close the South Pass* | The Iron Key | the pass open | 50 PP | the pass states slow and wear any enemy; the *Pass Is Shut* spirit; Oath opinion falls unless Mirolon's Belief is 50 or more | 90 days |
| *Open the Pass* | the pass shut | — | none | ends it and the Oath's anger | 30 days |
| *Sell Passage* | The Toll on Every Army | the pass open | none | political power; every neighbour's opinion falls | 365 days |
| *Hold the Pass Sixty Days* (mission) | The march north begins | — | none | Arvez held at day 60: stability, war support, the Oath's welcome; lost before: war support falls | once |
| *Send the Salt Early* | The Midwinter Walk | no walk this year | 20 PP | this midwinter passes quietly | yearly |
| *Seek What Binds Him* | What Binds the King or the priests | binding below 5 | 40 PP | half the time a step of the binding, half the time a loss of 300 | 180 days |
| *Call the Walk* | The Walk Against Our Enemy | at war with states occupied | none | resistance in every occupied state; *The King Walks for Us* for 180 days | once |
| *Pass the Fire On* | The Beacon on the Grey Hills | the Long Fire has reached the march | 25 PP | Mirolon's Belief +5 | 365 days |
| *Hire the Guard* | The Company's Roll | the Guard exists, no war with it | 100 PP | *The Guard in Our Pay* for a year, 1500 manpower, the Guard's welcome | 400 days |
| *Clear the Warrens Under Our Hills* | Warrens Under Our Own Hills | at peace | 50 PP | two building slots and infrastructure; 500 manpower lost | once |
| *Raise the Hills* | The Hills Resist | an owned state occupied | 25 PP | resistance +20, compliance -10 in that state | 60 days |
| *Buy Arms on the Crown's Account* | Arms from Parim | — | 60 PP | 400 arms | 365 days |
| *Swear the Muster at the Gate* | The Key Sworn Anew | — | 35 PP | war support +0.03, manpower 500 | 365 days |
| *Drill the Wardens* | Our Own Wardens | — | 25 PP | army experience +10 | 180 days |
| *Proclaim the March of the Key* | The March of the Key | at peace | 100 PP | the realm renamed, cores on every owned state, stability | once |

The Midwinter Walk itself comes yearly from the monthly pulse (`zin_regional_herez_monthly`): an event offers bread and salt, the barred road (a border war with Rhavoth on the border state) or a priest; a standing policy (a focus) answers it without asking.

## 12. Counts per route

| Route | Focuses |
| --- | ---: |
| T The opening trunk and the Gate-Church Oath | 11 |
| K The Iron Key | 12 |
| L The Long Fire | 9 |
| M The Midwinter Walk | 13 |
| G The growth of the march | 13 |
| N The Key Is Ours | 8 |
| S The Storm | 12 |
| F The Gate of the Hunt | 15 |
| **Total** | **93** |

Exclusive choices that change the later tree: one of the three border answers (Friends Across the Border, the Gate-Church Oath, the Key Is Ours); a crown garrison or the marcher wardens; close the pass or trust the Oath; relay the Fire or hold it; bread and salt, the barred road or the priests; the treaty, the walk against the enemy or laying the king down; the wage charter or the pasture claim; parley with the south or walls on every side; hold the fords or carry the key away; keep, break or bind the barrow bargain. Historical AI never takes the Key Is Ours route, the barred road or the early closing.

## 13. Layout

Answer 407 layout with the lead's five points of 4 December 2026: two shared rows of roots; the three answers to the border question side by side under the Iron Key, exclusive of one another; no join reaches across a row of choices (such a focus hangs under one parent and asks for the choice by `available`); no link drops more than one row.
40 columns by 14 rows: the Midwinter Walk at columns 0 to 8, the Iron Key at 11 to 28, the Marcher-Lords at 31 to 39; below, the Storm Breaks at 8 to 14 and the Gate of the Hunt at 17 to 31. The longest link is 8 columns (a plaque is 2 wide), from the Iron Key to its outer routes.

## 14. Cut, merged and kept

Kept by key: the_southern_marches, march_wardens, friends_across_the_border, hear_the_mirolonese, shelter_for_mirolon, a_league_of_the_south, the_marcher_lords, the_lords_council, the_march_charter, the_storm_breaks, hold_every_ford, call_the_concord, march_with_the_heir, the_marches_restored, the_eastern_forts (K64, unchanged), southern_shield_of_the_concord (an achievement reads it).

Cut or merged: scouts_beyond_the_border, the_storm_wall_watch, forts_of_the_marches, hill_companies, the_marcher_levy, shield_of_the_south, the_marches_pact, stand_with_the_lost_cause, southern_pastures, the_iron_road_south, houses_on_the_march, marcher_smiths, a_march_of_plenty, petition_for_shields, the_kings_garrison, marches_in_the_dark, the_southern_front (generic building, drill and petition steps, merged into the Pass Guard, the Iron Key and the Hall of Hezar).

Flags kept for other systems: `zin_herez_heard_mirolon` (hear_the_mirolonese), `zin_herez_marches_pact` (a_league_of_the_south), `zin_herez_shelters_mirolon` (shelter_for_mirolon), `zin_mirolon_league_friend` (a_league_of_the_south when the march joins the league).

**Differences from the first plan (builder's notes):**

- The pass is closed by a state modifier on Herez's own states (enemy speed -30% and attrition +10%); the engine cannot refuse an army entry. Volgan's march is not delayed: the build sets the global flag `zin_herez_pass_closed` for the owner of Volgan's march to read.
- *Hire the Guard* gives the company's strength as a timed spirit and manpower rather than moving its divisions.
- *What Binds the King* is a counted set of five steps (focuses and the decision), not a five-mission chain.
- The warren war is an expedition under Herez's own hills; Burrikkrit's warrens do not border the march on today's map.
- Doravel's rows wait in `tools/content/data/tier_b_middle_places.json` until Doravel is on the map.
- The peoples' hooks `zin_pp_men_*` of the first plan do not exist in the build and are left out.
- The Gate-Church Oath's six focuses under the moot and the armoury (Arms from Parim to The Southern Door Holds), their three spirits and three decisions are new and proposed.
- A fifth family of route is new and proposed: *The Key Is Ours*, an alternate course in which the march keeps the pass as its own, sells passage, parleys with the south or walls itself in. It is never taken on the historical course.
- The achievements of section 15 other than the existing *Shield of the Fallen South* are queued.

## 15. Achievement hooks

*The Key Turned*: close the South Pass before Volgan's march begins and hold it sixty days (very hard). *What Binds the King*: complete the chain that learns Rhavoth's binding (hard). *One March of the Key*: form the March of the Key (hard). *The Key Returns*: retake Arvez after the occupation (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took the recommendation as a lead decision, which goes to the owner for his review; it stays proposed until he answers.

1. **Can Rhavoth ever fight for Herez?** **Lead decision (recommended):** once, and only after the binding's third step or a treaty, against an invader of Herez's own land; he is no one's dead and no one's ally.

## 17. Asset needs

Focus badges paused. Decision icons: Close the South Pass, Open the Pass, Hire the Guard, Raise the Hills. Event pictures: The Iron Key; The Midwinter Walk; The Beacon at Arvez; The Key Carried Away; The Key Returns.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/herez.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

# Konori: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Konori) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; the owner's ruling 3 (the vanished clans of the Organ foothills); answers 10 and 127 and rulings 9 and 11 (the Bloody Forest is Zol's beasts, a wild realm with no court); K150 (Konori takes Tirizetume when Aenor breaks); the Fifth Age beat F14 (the Night's End, CP 42).

**Base material:** the realm file (Konori, Hunhun, Noloreh, the Bloody Forest); the conflicts `middle_remount_debt` and `middle_bloody_nights`; the current tree `common/national_focus/zin_regional_konori.txt`; Aenor's approved plan (the fall's cracks and the held realms); the peoples' spec `men.md` (the riders variant).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_konori`: 31 focuses in five routes (the steppe crown 29%, the horse fair 0%, the riders 0%, the eastern road 40%, the steppe rides to war 20%): about 16% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** It calls the downs "the steppe" throughout; Konori is a downland realm of felt riders, and the steppe is the East's. Its "eastern road" branch sends envoys beyond the Wall, which belongs to Hunhun's Gates, not Konori. The remount debt, the watch-fires and the Choosing on the Felt, which are Konori's whole lore, are absent.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Konori is the realm of the felt riders: 35 states, seat Arrovez, about 2.2 million, free and in the Oath, and the holder of Aenor's remount contract. King Sventor of the house of Arrovar was chosen by the Hundreds' elders on the white felt; the Remount Master is the second man of the realm.

- For three generations Konori has bred Parim's cavalry on credit, and Parim has not paid.
- Zol's beasts come over the downs' northern rim out of the Bloody Forest on nights nobody can foretell.
- Tirizetume, Aenor's land below the downs, it calls its own; the western Organ foothills where the vanished clans rode are empty.
- History: it keeps the watch-fires; when Aenor breaks it takes Tirizetume; in the war it is the cavalry of whoever pays the debt, on the historical path the heir's; in the Fifth Age it leads the clearing of the Bloody Forest.

**The first real choice** comes when Aenor first cracks: whom the Hundreds ride for. They may ride for the heir, ride for whoever pays the debt, or ride for nobody and close the downs.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Hundreds pressed one white felt before Aen; the horse came over an eastern road | chapter canon (K68) |
| The remount contract and the debt; Tirizetume; the watch-fires against the beasts | chapter canon |
| Konori takes Tirizetume when Aenor breaks | C K150 |
| The Night's End led by Konori | proposed (F14) |
| The Choosing on the Felt, the Remount Master, the Great Hundreds, the Felt Crown, every focus and number | **proposed** |

## 3. Konori's own mechanics

### 3.1 The Remount Debt (unique, proposed)

- **The debt** (`zin_konori_remount_debt`, start 60, no cap): what Parim owes. It rises by 5 a year while the remount contract runs, and by 10 more each year Aenor is at war.
- **The contract:** Aenor's armies get Konori's horses (the mounts equipment, a monthly delivery to the realm that holds Parim) while the contract runs.
- **Calling the debt** (decision *Call the Remount Debt*, at 80 or more): an event at the realm that holds Parim. It may pay in gold (Konori +political power and stability; the debt to 0), pay in land (Tirizetume transferred; the debt −80), or refuse (a claim on Tirizetume and a casus belli for Konori; the debt keeps rising).
- **The embargo** (decision *A Horse Embargo*): the contract stopped; Aenor's cavalry stops; the debt stops rising; Aenor's opinion −30.
- **Forgiveness** (decision *Forgive the Debt*): the debt to 0 for an alliance (a defensive pact and Aenor's guarantee of the downs).
- **After the fall:** the debt passes to whoever holds Parim. The Kingdom of Light may buy it with Aurevan's gold (an event to Konori: take the gold and ride for the Lamp's peace, or refuse it).

### 3.2 The Watch-Fires (unique, proposed)

- **The rim:** the Konori states that border the Bloody Forest each carry a fire (a state flag), lit at the start.
- **A lit fire** lowers the Nights' chance in that state by 60% and in its neighbours by 20%.
- **A fire goes out** when the state's resistance or supply fails, or when the Nights take its village. The mission *Relight the Fire* (60 days) follows; failing it costs the state's manpower and a village (the Nights' state modifier).
- **Feeding the fires** (decision *Every Third Hill*, 25 PP, a rim state) relights a fire at once.

### 3.3 The Choosing on the Felt (unique, proposed)

- **At each king's death or abdication** the Hundreds' elders choose a new king from the house of Arrovar on the white felt (an event with three candidates drawn from the court).
- **Buying the Choosing:** a neighbour may bribe the elders (a decision of the neighbour's, or the Kingdom of Light's *Blood of the First Men*): the bought candidate wins unless Konori has taken *The Choosing Guarded*.
- **The Hundreds' elders' favour** is the men's fealty (riders variant): below 30 the felt is unrolled for a rival house.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Remount Debt (block D) | Collect what Parim owes | Land or alliance | Tirizetume; the Organ foothills settled; or Aenor's guarantee |
| R2 The Felt Crown (block F) | Ride into Aenor's fall | Ride for the heir, for the payer, or for nobody | The Felt Crown as a claimant of a fallen crown, or the heir's cavalry |
| R3 The Great Hundreds (block G) | The riders of the downs as one | — | Hunhun and Noloreh by the Choosing; the Great Hundreds |
| R4 The Watch-Fires (block W) | Hold the north rim against the beasts | — | The rim held; the Night's End's lead |
| R5 The Hundreds (block H) | The king on the felt | — | The Choosing guarded; the Remount Master |
| R6 The Riders (block X) | The cavalry that wins wars | — | The studs' MIO; the host of CP 19 |
| R7 The Night's End (block E, Fifth Age) | Clear or hold the Bloody Forest | Cleanse or hold | Cores on the cleared states; the riders' place in the League |

## 5. Every way Konori grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Land for debt | Tirizetume (paid in land, or claimed on refusal); Naizim (Aenor's pledge, K180) | *Call the Remount Debt*, *Tirizetume for the Debt* |
| Settlement | the western Organ foothills, the vanished clans' empty land | *Ride the Empty Foothills* |
| A client march | the fall's march holds beside the downs, kept by Konori's horses (subjects) | *Horses for the March* |
| Union | Hunhun and Noloreh by the Choosing on the Felt | block G |
| A fallen crown | an old crown of Aenor beside the downs, as the Felt Crown's claimant | block F |
| Cleared forest | the Bloody Forest's rim states in the Night's End | block E |
| Formables | the Great Hundreds (the downs from the strait to the Wall under a chosen king); the Felt Crown | blocks G, F |

## 6. Conflicts short of war

`middle_remount_debt` (the horse embargo, the debt called, a refusal, the Kingdom's gold); `middle_bloody_nights` (night raids that empty a village, the fires, refugees from the rim); the Choosing bought by a neighbour; grass quarrels inside the Great Hundreds.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Fall of Aenor | the cracks set *When Aenor Breaks*; Tirizetume's transfer (K150); the held realms of the downs' foot |
| The Bloody Forest's Nights | the Watch-Fires lower the Nights' chance; the Night's End |
| The Oak Oath | *Ride with the Heir* swears at the moot; the host of CP 19 |
| The Kingdom of Light | its gold for the debt; *Blood of the First Men* on the Choosing |
| Hunhun's tree | the Great Hundreds from either side; the Choosing shared |
| Peoples: men, riders variant | `zin_pp_men_ride_open` (the Ride: raids by land on the forest's beasts and, in war, on the enemy's herds); the Tribute of the Saddle (a settled neighbour that pays is not raided: Tirizetume's lords before the transfer); `zin_pp_men_add_fealty` (the elders' favour). **Request to the peoples' lane:** the riders' Great Court should be the Choosing on the Felt (3.3), so the two do not run side by side. |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Night's End** (F14, CP 42; 1760 to the 1780s): Konori leads the long clearing of the Bloody Forest with Baelimor, Valdaren, Ildanor and Ardelon. Each cleared rim state becomes Konori's core and is settled; the question is whether the forest can be cleansed or only held.
- **The debt settled:** Einar's Aenor pays the remount debt in gold or land, or the debt is the Hundreds' oldest grudge against the new crown.
- **The riders' League:** the Hundreds as the League's cavalry in its wars.
- **Instead:** the clearing fails and the beasts take Konori's north (the forest wakes in F19).

## 9. AI

- **Historical:** the Hundreds and the remount master; the watch-fires kept; the debt called when Aenor first cracks; Tirizetume taken when Aenor breaks; ride for the heir; the host of CP 19; the Night's End.
- **Never under HISTORICAL:** ride for the payer (the Kingdom's gold); a horse embargo before the fall; the Felt Crown's claim.
- **Factors:** the debt (call at 80); the rim's fires (relight before anything else); the Kingdom of Light's footholds in Konori; Einar's Regard.
- **Scenarios:** S1 historical start; S2 the debt at 80; S3 Aenor's first crack; S4 the Nights at CP 16; S5 free play, the Great Hundreds; S6 Fifth Age, the Night's End.

## 10. The tree, focus by focus

### H. The Hundreds

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_steppe_crown | The White Felt (renamed) | — | 35 | Opens *The Choosing on the Felt* (3.3); the elders' favour shown. | mechanic |
| the_hundreds | The Hundreds' Elders | the_steppe_crown | 35 | Event chain (2 events): the elders' grievances (the debt, the rim); an elder advisor. | event |
| the_remount_master | The Remount Master (new) | the_steppe_crown | 35 | The Remount Master as advisor; *Call the Remount Debt*'s cost −50%. | identity |
| the_choosing_guarded | The Choosing Guarded (new) | the_hundreds | 35 | A neighbour's bribe of the elders fails (3.3); the Kingdom's *Blood of the First Men* cannot touch the Choosing. | mechanic |

### D. The Remount Debt

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_great_horse_fair | The Remount Debt (renamed) | — | 35 | Opens the debt (3.1); *A Horse Embargo* unlocked. | mechanic, unlock |
| remounts_for_parim | Remounts for Parim | the_great_horse_fair | 35 | The contract's deliveries doubled: the debt +10 a year more; Aenor's opinion +15. | diplomacy |
| the_debt_called | The Debt Called (new) | remounts_for_parim | 35 | Unlocks *Call the Remount Debt* (3.1). | unlock |
| tirizetume_for_the_debt | Tirizetume for the Debt (new) | the_debt_called; excl forgive_for_an_alliance | 35 | A claim on Tirizetume; when Aenor breaks, Tirizetume transfers (K150). | map |
| forgive_for_an_alliance | Forgiven for an Alliance (new) | the_debt_called; excl tirizetume_for_the_debt | 35 | Unlocks *Forgive the Debt* (an alliance and Aenor's guarantee of the downs). | diplomacy |
| ride_the_empty_foothills | Ride the Empty Foothills (new) | tirizetume_for_the_debt \| forgive_for_an_alliance | 35 | Unlocks *Settle the Foothills* on the Organ foothills' wild states (`zin_pp_men_settle_open`). | unlock, map |
| horses_for_the_march | Horses for the March (new) | ride_the_empty_foothills | 70 | The fall's march holds beside the downs offered Konori's horses for homage (subjects by event). | map |
| the_kingdoms_gold | The Kingdom's Gold (new) | the_debt_called; available: `zin_kingdom_of_light` | 35 | The Kingdom of Light's offer to buy the debt answered: take the gold (the debt to 0, the Lamp's peace with Konori, the Kingdom's footholds +1) or refuse it (the debt stands against whoever holds Parim; the Kingdom's opinion −25). | diplomacy |
| the_naizim_pledge | The Naizim Pledge (new) | the_great_horse_fair | 35 | Naizim, the border land Aenor pledged to Konori in the Great Sale (K180): held as the pledge's creditor; redeemed by Aenor for gold (the debt −40), or kept when Aenor breaks (Naizim transferred and cored after five years); sold to Safeton for its silver. | map |

### F. The Felt Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| when_aenor_breaks | When Aenor Breaks (new) | the_hundreds; available: Aenor's first crack | 14 | Opens the dividing choice. | event |
| ride_for_the_heir | Ride for the Heir (new) | when_aenor_breaks; excl ride_for_the_payer, ride_for_nobody | 35 | Historical. The Hundreds ride for the heir: the Oak Oath's moot sworn at once; Regard +15. | diplomacy |
| ride_for_the_payer | Ride for the Payer (new) | when_aenor_breaks; excl the other two | 35 | The debt sold to the highest payer (the Kingdom of Light's gold or a fallen crown): political power and an alliance with the payer. | diplomacy |
| ride_for_nobody | Ride for Nobody (new) | when_aenor_breaks; excl the other two | 35 | The downs closed: no army may cross Konori without access; the felt claimant's way opens. | identity |
| the_felt_claimant | The Felt Claimant (new) | ride_for_nobody \| ride_for_the_payer | 70 | Claims on an old crown of Aenor beside the downs (the released crown with the most states bordering Konori). | map |
| the_felt_crown | The Felt Crown (new) | the_felt_claimant; available: that crown's capital held | 105 | Unlocks the formable *The Felt Crown* (Konori's king crowned on the felt over the fallen crown). | identity, unlock |

### G. The Great Hundreds

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| kin_of_the_felt | Kin of the Felt (new) | the_steppe_crown | 35 | Hunhun's opinion +25 both ways; a non-aggression pact. | diplomacy |
| races_with_noloreh | Races with Noloreh (new) | kin_of_the_felt | 35 | Noloreh's grass quarrel settled by races (opinion +20) or a pasture state's claim. | diplomacy, map |
| one_white_felt | One White Felt (new) | races_with_noloreh | 70 | A Choosing offered to Hunhun and Noloreh: their lords sit on the white felt; accepting realms become Konori's vassals (event each). | map |
| the_great_hundreds | The Great Hundreds (new) | one_white_felt; available: Hunhun vassal or owned | 105 | Unlocks the formable *The Great Hundreds*. | identity, unlock |

### W. The Watch-Fires

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_watch_fires | The Watch-Fires (new) | — | 35 | Opens the fires (3.2); *Every Third Hill*. | mechanic, unlock |
| shutters_and_bells | Shutters and Bells (new) | the_watch_fires | 35 | The rim's villages: the Nights' state modifier halved where a fire burns. | mechanic |
| the_rim_refugees | The Rim's Refugees (new) | shutters_and_bells | 35 | Emptied villages' people taken into the downs (manpower; the refugees' event). | mechanic |
| riders_against_the_nights | Riders Against the Nights (new) | the_rim_refugees; available: `zin_zol_rising` | 35 | A border war on a Bloody Forest rim state (`start_border_war`); won, the state's beasts are driven back (the Nights' chance there −50% for a year). | map |
| the_rim_compact | The Rim Compact (new) | shutters_and_bells | 35 | A watch shared with Baelimor and Valdaren along the forest's rim: a defensive pact against the Bloody Forest; their fires count as Konori's for the Nights' chance in border states. | diplomacy |

### X. The Riders

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| riders_of_konori | The Arrovar Studs (renamed) | — | 35 | Unlocks the MIO *The Arrovar Studs* (the Hundreds' mounts and lances). | unlock |
| ride_with_the_heir | Ride with the Heir | ride_for_the_heir; available: CP 19 | 35 | The Hundreds join the host: military access; four rider divisions. | diplomacy, mechanic |
| the_hundreds_muster | The Hundreds Ride (merges the war steps) | riders_of_konori; available: at war | 35 | The Hundreds' muster by fealty; the Ride's raids cheaper. | mechanic |

### E. The Night's End (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_nights_end | The Night's End | — | 35 | Leads the clearing (F14): a faction of the clearing realms; war goals on the forest's rim states. | diplomacy, map |
| cleanse_the_forest | Cleanse the Forest | the_nights_end; excl hold_the_forest | 70 | Each cleared state becomes a core and is settled; the beasts' Nights end there. | map |
| hold_the_forest | Hold the Forest's Edge | the_nights_end; excl cleanse_the_forest | 70 | A line of fires on the forest's new edge: the Nights stop at it; no cores, no losses. | mechanic |
| the_debt_settled | The Debt Settled | the_nights_end | 35 | The new crown's answer: gold, land (a crown land beside the downs) or the grudge kept. | map, diplomacy |
| the_leagues_cavalry | The League's Cavalry | the_debt_settled | 35 | The Hundreds sworn to the League's wars: the League's defence pact; the studs' MIO upgraded. | diplomacy |

**Total:** 4 (H) + 9 (D) + 6 (F) + 4 (G) + 5 (W) + 3 (X) + 5 (E) = **36** focuses against 31. Konori's play is the debt, the fires and the ride, so the tree spends its focuses on those three mechanics and on the fall's dividing choice.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Call the Remount Debt* | the_debt_called | the debt ≥ 80 | 50 PP | 3.1 | 365 d | historical, at Aenor's first crack |
| *A Horse Embargo* | the_great_horse_fair | the contract runs | 25 PP | 3.1 | 180 d | after a refusal |
| *Forgive the Debt* | forgive_for_an_alliance | the debt ≥ 40 | none | 3.1 | once | free only |
| *Every Third Hill* | the_watch_fires | a rim state's fire out | 25 PP | the fire relit | 30 d | always |
| *Settle the Foothills* | ride_the_empty_foothills | a wild foothill state beside Konori | 50 PP | the settlement mechanic | — | one at a time |

**Missions:** *Relight the Fire* (3.2); *The Debt Paid* (the payer keeps paying for two years: an alliance offer).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| H | 4 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| D | 9 | 100% | Tirizetume, Naizim | settled foothills | 0 | the march holds | 0 | 4 |
| F | 6 | 100% | a fallen crown | 0 | 0 | 0 | 2 | 0 |
| G | 4 | 100% | a pasture state | 0 | 0 | Hunhun, Noloreh | 1 | 0 |
| W | 5 | 100% | 0 | 0 | a rim border war | 0 | 0 | 1 |
| X | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 MIO |
| E | 5 | 100% | 0 | cleared states | the rim | 0 | 0 | 0 |

## 13. Layout intent

H at columns 0 to 3, D at 5 to 11, F at 13 to 18, G at 20 to 22, W at 24 to 26, X at 28 to 29; E in its own band under D and F. About 30 columns by 10 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the horse fair's buildings, the stud farms, saddlers, river markets, the steppe roads, the cavalry drill and lances (research and experience), the eastern road's envoys beyond the Wall (Hunhun's), burn the grass. Kept by key: `the_steppe_crown`, `the_hundreds`, `the_great_horse_fair`, `remounts_for_parim`, `riders_of_konori`, `ride_with_the_heir`, `the_hundreds_muster`.

## 15. Achievement hooks

*Paid in Land*: take Tirizetume for the debt without a war (hard). *Every Third Hill*: keep every watch-fire lit through a year of the beasts' nights after CP 16 (very hard). *One White Felt*: form the Great Hundreds (very hard). *The Night's End*: cleanse five forest states (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took the recommendation as a lead decision, which goes to the owner for his review; it stays proposed until he answers.

1. **Which crown does the Felt Claimant take?** **Lead decision (recommended):** the released old crown with the most states bordering Konori when Aenor breaks, so it follows the map and not a fixed name.

## 17. Asset needs

Focus badges paused. Decision icons: Call the Remount Debt, A Horse Embargo, Forgive the Debt, Every Third Hill, Settle the Foothills. MIO emblem: the Arrovar Studs. Event pictures: The White Felt; The Debt Called; When Aenor Breaks; A Fire Gone Out; The Night's End.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/konori.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

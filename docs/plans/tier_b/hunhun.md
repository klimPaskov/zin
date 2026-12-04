# Hunhun: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Hunhun) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named` (before that, "the true heir" and "the stranger").

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answer 247 (Noloreh returns with men); K138 and K143 (Einar unites by trust, by the sword and at one great moot); the Oak Oath as built (`docs/aenor_fall.md` T5); the Kingdom of Light's gold and *Blood of the First Men* (T4b).

**Base material:** the realm file (Hunhun, Konori, Noloreh, Torenor and the Wall Gates); the conflict `middle_grass_rights`; the current tree `common/national_focus/zin_regional_hunhun.txt`; Konori's tier B plan; the peoples' spec `men.md` (the riders variant).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_hunhun`: 31 focuses in five routes (the riders' moot 33%, the herds 17%, the riders 0%, the saddle charter 17%, the long ride 20%): about 16% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** It treats Hunhun as a cavalry contractor of Aenor's armies (remount contracts, riders for the royal army), which is Konori's role. Hunhun's lore is the opposite: the Horse-Oath binds it to Aen's true heir and not to Aenor's crown. The tree's Gathering is a single moot focus with no election.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Hunhun is the realm of the eastern downs' riders: 18 states, seat Ulrono, about a million, free and in the Oath. Horse-Lord Hunald was chosen at the yearly Gathering by the lords who came; a lord who does not come has no voice for a year.

- A Hunhun rider carried Aen's banner for nothing, and on the mare's barrow the riders swore to Aen's true heir, not to Aenor's crown.
- They are poorer and wilder than the Konori and distrust whoever wears Parim's crown.
- The goblins of the Wall's foot raid them, and the Wall Gates on Torenor's road are closed.
- Noloreh's riders on the lake plain are their cousins and rivals for grass.
- History: Hunhun distrusts Aurevan's Kingdom, is among the first to hear the heir's claim, and is the first realm outside Selen to ride for him. In the Fifth Age it asks the new crown for the Horse-Oath's reward, the eastern meadows below the Wall.

**The first real choice** comes when the Kingdom of Light's gold reaches the Gathering: take a usurper's gold (the Horse-Oath is broken) or keep the Oath and wait for the heir.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The Horse-Oath on the mare's barrow to Aen's true heir | chapter canon (K68) |
| The Gathering, the Horse-Lord, Noloreh's grass, the Wall's goblins | chapter canon; Noloreh as men (answer 247) |
| The Horse-Oath as a levy rule, the Gathering as an election, grass races, the Banner Riders, every focus and number | **proposed** |

## 3. Hunhun's own mechanics

### 3.1 The Horse-Oath (unique, proposed)

- **Under a usurper:** while Hunhun is allied with, subject to or paid by a realm that holds Parim without Aen's blood (the Kingdom of Light, a claimant not of the line, a conqueror), its levies refuse. Dynamic modifier *The Oath Withheld*: recruitable population −40%, war support −20%.
- **For the true heir:** once `zin_einar_named` and *Proof of Blood* are true and Hunhun rides for him, its levies come for nothing. Dynamic modifier *The Oath Kept*: recruitable population +20%, land division training cost −25%, war support +15%.
- **Breaking the Oath** (taking a usurper's gold) costs the Horse-Lord his seat at the next Gathering unless he wins it back with a feast (−50 PP), and it ends *The Oath Kept* for ever.

### 3.2 The Gathering (unique, proposed)

- **Each year at midsummer** the lords come to Ulrono (an event). The lords' fealty (the men's riders variant) decides how many come.
- **The vote:** the Horse-Lord is kept, or a rival lord is chosen (a new ruler from the court). Lords who stay away lose their voice: their states' recruitable population −10% for a year.
- **The Gathering's questions:** each Gathering puts one question to the lords (a war, a pact, a grass quarrel). A question carried gives its focus or decision half cost for a year.

### 3.3 Grass Rights (with Noloreh, proposed)

- **The border pastures** between the downs and the lake plain are grazed by both peoples. Each spring the quarrel fires.
- **Race for the grass** (event): won, Hunhun grazes the pastures that year (a state modifier and Noloreh's opinion −5); three wins in a row and Noloreh offers the pasture state by treaty.
- **Raid for the grass** (the Ride, `zin_pp_men_ride_open`): the pasture taken by force for a season; a border war follows if Noloreh answers.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Horse-Oath (block O) | Ride for the true heir | Keep the Oath or take the gold | The levies for nothing; the first to ride after Selen; the meadows below the Wall |
| R2 The Gathering's Own (block G) | Grass and freedom, no crown | — | The Gathering strengthened; the Gates opened by the riders' own treaty; the Wall's goblins driven back |
| R3 The Grass (block N) | Noloreh and the border pastures | Race or raid | The pasture state; Noloreh drawn into the Great Hundreds |
| R4 The Banner Riders (block B, Fifth Age) | The new crown's sworn household | The household or freedom | The Banner Riders, or the free downs |

## 5. Every way Hunhun grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| A pasture state by races | Noloreh's border pasture | *Race for the Grass* |
| A pasture state by the Ride | the same, by force, with a border war | *Raid for the Grass* |
| The Oath's reward | the eastern meadows below the Wall (crown land or Torenor's high meadows by treaty) | *The Meadows Below the Wall* (Fifth Age) |
| Union | the Great Hundreds with Konori (from Hunhun's side: Konori's lords on the white felt, or claims on a Konori that rode for a usurper) | *The Barrow Calls the Felt* |
| A goblin warren cleared | a warren state of the Wall's foot, by border war | *Drive Back the Warrens* |
| Formables | the Great Hundreds (with Konori); the Banner Riders (identity) | blocks N, B |

## 6. Conflicts short of war

`middle_grass_rights` (horse raids, races at the Gathering, a border war); standoffs at the closed Wall Gates; the usurper's gold refused; the Wall's goblin raids.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Oak Oath | *Ride for the Heir* swears first after Selen; Hunhun's levies under *The Oath Kept* |
| The Kingdom of Light | its gold and *Blood of the First Men* at the Gathering; *The Oath Withheld* when it rules Parim |
| Einar's journey | the heir's claim heard early (*Riders on the Barrow*); *Proof of Blood* |
| Konori's tree | the Great Hundreds from either side |
| Torenor and the Wall Gates | the Pass Law's tolls; the Gates closed on Aurevan's order and reopened by treaty |
| Peoples: men, riders variant | `zin_pp_men_ride_open` (the Ride: grass and goblin raids); the Tribute of the Saddle (Noloreh's pasture paid instead of raided); `zin_pp_men_add_fealty` (the Gathering's lords). **Request to the peoples' lane:** the riders' Great Court for Hunhun is the Gathering (3.2). |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_hunhun_free_riders` | `the_freedom_of_the_downs` | the contract additions |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Oath's reward:** Hunhun asks the new crown for the eastern meadows below the Wall; granted, they become Hunhun's cores.
- **The Banner Riders:** Hunhun becomes the new crown's sworn household realm (a privileged subject: its levies the crown's guard, its Horse-Lord at every coronation), or refuses and keeps the downs free.
- **The Gates reopened:** Torenor leads the reopening of the Wall Gates; Hunhun's riders are the road's escort.
- **Instead:** if the Oath was broken, the barrow's riders leave the Horse-Lord, and the Gathering chooses another house.

## 9. AI

- **Historical:** the Gathering and the barrow first; the usurper's gold refused; the heir's claim heard; *Ride for the Heir* after Selen; the host of CP 19; the meadows asked in the Fifth Age; the Banner Riders.
- **Never under HISTORICAL:** take the usurper's gold; raid for the grass before 1760; claims on Konori.
- **Factors:** Einar's Regard; the Kingdom's footholds in Hunhun; the lords' fealty at the Gathering.
- **Scenarios:** S1 historical start; S2 the Kingdom's gold; S3 the heir's claim (CP 10); S4 the Return (the moot); S5 free play, the grass war; S6 Fifth Age, the Banner Riders.

## 10. The tree, focus by focus

### O. The Horse-Oath

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_riders_moot | The Mare's Barrow (renamed) | — | 35 | Opens *The Horse-Oath* (3.1). | mechanic |
| riders_on_the_barrow | Riders on the Barrow (new) | the_riders_moot; allow_branch: `zin_einar_awake` | 35 | Event: the barrow's riders hear a stranger's claim before anyone else; Regard +10. | event |
| the_usurpers_gold | The Usurper's Gold (new) | the_riders_moot; available: `zin_kingdom_of_light` | 14 | Opens the dividing choice. | event |
| keep_the_oath | Keep the Oath (new) | the_usurpers_gold; excl take_the_gold | 35 | Historical. The gold refused: the Kingdom's opinion −30; the Gathering's lords' fealty +10. | identity |
| take_the_gold | Take the Gold (new) | the_usurpers_gold; excl keep_the_oath | 35 | The Oath broken (3.1): political power and the Lamp's peace; *The Oath Withheld* for ever. | identity |
| ride_with_the_heir | Ride for the Heir (kept key) | keep_the_oath; available: `zin_einar_named` | 35 | The riders come to the heir: *The Oath Kept*; the Oak Oath sworn at once after Selen. | diplomacy, mechanic |
| scouts_for_the_lost_cause | Scouts for the Heir's Host (renamed) | ride_with_the_heir; available: CP 19 | 35 | Military access for the Host; three rider divisions raised for nothing. | mechanic |
| the_barrow_guard | The Barrow Guard (new) | the_riders_moot | 35 | A guard sworn on the barrow: a unique company (two divisions) that serves only the true heir or the Horse-Lord. | mechanic |
| proof_on_the_barrow | Proof on the Barrow (new) | riders_on_the_barrow | 35 | The barrow's riders swear to the stranger's blood: *Proof of Blood* easier everywhere (the scholars' doubt halved). | mechanic |
| the_long_ride | The Long Ride (kept) | scouts_for_the_lost_cause | 35 | The riders carry the heir's word across the downs and the lake plain: the Oak Oath's summons reach Konori and Noloreh 30 days sooner, and Regard +5 in both. | diplomacy |
| remounts_for_the_heir | Remounts for the Heir (new) | ride_with_the_heir | 35 | Horses given to the Host's armies (the Host's mounts equipment +, Hunhun's own −). | diplomacy |

### G. The Gathering's Own

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| elect_the_ride_captains | The Gathering (renamed) | — | 35 | Opens *The Gathering* (3.2); its yearly event. | mechanic |
| horse_lords_law | The Horse-Lord's Law | elect_the_ride_captains | 35 | The Gathering's questions (3.2) unlocked. | unlock |
| the_open_grass | The Open Grass | horse_lords_law | 35 | No crown's law on the downs: a standing refusal of every subject offer; stability +5% while free. | identity |
| the_gates_standoff | The Gates Standoff (new) | the_open_grass | 35 | The riders at the closed Wall Gates: a treaty with Torenor's Pass Law (the Gates open to Hunhun's traders and escorts), or a standoff (Torenor's opinion −20). | diplomacy |
| drive_back_the_warrens | Drive Back the Warrens (new) | the_open_grass | 35 | A border war on a goblin warren state of the Wall's foot; won, its raids stop and the state is open to settlement. | map |
| the_freedom_of_the_downs | The Freedom of the Downs (new) | the_gates_standoff \| drive_back_the_warrens | 70 | Identity *The Free Downs*: guarantees from two Oath realms; no realm may make Hunhun a subject without war. | identity, diplomacy |
| the_temple_tents | The Temple Tents (kept) | elect_the_ride_captains | 35 | The Twelve's tents at the Gathering: the Houses' footholds in Hunhun −1 each Gathering held. | mechanic |
| one_ride_one_lord | One Ride, One Lord (kept) | horse_lords_law | 35 | The Horse-Lord may call the whole Ride without a Gathering's question once a year (a decision). | unlock |
| a_feast_at_ulrono | A Feast at Ulrono (new) | elect_the_ride_captains | 35 | Unlocks *Feast the Lords* (the lords who stayed away regain their voice; fealty +10; 50 PP). | unlock |
| watch_the_warrens | Watch the Warrens (new) | drive_back_the_warrens | 35 | The cleared warren state settled (the settlement mechanic). | map |

### N. The Grass

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| herds_of_hunhun | Grass Rights (renamed) | — | 35 | Opens *Grass Rights* (3.3). | mechanic |
| race_for_the_grass | Race for the Grass (new) | herds_of_hunhun; excl raid_for_the_grass | 35 | Races at the Gathering: three wins give Noloreh's pasture state by treaty. | diplomacy, map |
| raid_for_the_grass | Raid for the Grass (new) | herds_of_hunhun; excl race_for_the_grass | 35 | The Ride's raids on the pastures cheaper; a claim on the pasture state. | map |
| kin_of_the_lake_plain | Kin of the Lake Plain (new) | race_for_the_grass \| raid_for_the_grass | 35 | Noloreh's Herd-Lord Ardric at the Gathering: a seat (opinion +25, a pact) or a feud. | diplomacy |
| the_barrow_calls_the_felt | The Barrow Calls the Felt (new) | kin_of_the_lake_plain | 70 | If Konori rode for the heir: a union offer (Hunhun's lords on the white felt; Hunhun enters the Great Hundreds). If Konori rode for a usurper: claims on Konori's eastern states. | map |
| the_great_hundreds | The Great Hundreds | the_barrow_calls_the_felt; available: Konori vassal or owned | 105 | Unlocks the formable *The Great Hundreds* from Hunhun's side. | identity, unlock |
| horse_raids_answered | Horse Raids Answered (new) | herds_of_hunhun | 35 | Noloreh's raids answered with the Tribute of the Saddle (a pasture tribute instead of raids). | diplomacy |

### B. The Banner Riders (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_oaths_reward | The Oath's Reward | — | 35 | The new crown asked for the eastern meadows: an event at the crown (grant or refuse). | diplomacy |
| the_meadows_below_the_wall | The Meadows Below the Wall | the_oaths_reward; available: the grant made | 35 | The meadows transferred and cored. | map |
| the_banner_riders | The Banner Riders | the_oaths_reward; excl home_to_the_grass | 70 | Identity *The Banner Riders*: Hunhun the crown's sworn household (a privileged subject; its Horse-Lord at every coronation; its levies the crown's guard). | identity, map |
| home_to_the_grass | Home to the Grass | the_oaths_reward; excl the_banner_riders | 35 | The downs kept free: *The Free Downs* renewed; the crown's opinion −10. | identity |
| escort_of_the_gates | Escort of the Gates | the_meadows_below_the_wall \| home_to_the_grass | 35 | The reopened Wall Gates' road escorted by Hunhun's riders (a share of Torenor's tolls; the Gates' trade). | diplomacy |
| the_gathering_of_1760 | The Gathering of the Age (new) | the_oaths_reward | 35 | The Gathering that chooses the Horse-Lord of the new age: a new house if the Oath was broken. | identity |
| the_great_race | The Great Race (new) | escort_of_the_gates | 35 | A race of all the Hundreds and the lake plain: the Great Hundreds' formable easier (Noloreh's seat by race). | diplomacy |

**Total:** 11 (O) + 10 (G) + 7 (N) + 7 (B) = **35** focuses against 31. Hunhun has 18 states and one great choice, so most of its depth is in the Horse-Oath and the Gathering.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Race for the Grass* | herds_of_hunhun | spring | 25 PP | 3.3 | 365 d | historical |
| *Raid for the Grass* | raid_for_the_grass | at peace with Noloreh | 10 PP | the Ride on the pasture | 180 d | free only |
| *Feast the Lords* | a_feast_at_ulrono | fealty < 60 | 50 PP | 3.2 | 365 d | before a Gathering |
| *Call the Whole Ride* | one_ride_one_lord | at war | 50 PP | the Ride's levies without a question | 365 d | at war |

**Missions:** *The Oath Kept to the Coronation* (no usurper's gold until `zin_einar_crowned`: Regard +20 and the meadows' grant certain).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| O | 11 | 100% | 0 | 0 | 0 | 0 | 2 | 0 |
| G | 10 | 100% | 0 | a warren state | a warren border war | 0 | 1 | 2 |
| N | 7 | 100% | a pasture; Konori's east | 0 | the grass border war | Konori (union) | 1 | 2 |
| B | 7 | 100% | 0 | the meadows | 0 | Hunhun as subject (household) | 2 | 0 |

## 13. Layout intent

O at columns 0 to 6, G at 8 to 14, N at 16 to 21; B in its own band under O and G. About 22 columns by 10 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the herds' buildings, saddleries, horse roads, escort companies, the riders' drills and research, the saddle charter's royal army steps (Konori's role). Kept by key: `the_riders_moot`, `elect_the_ride_captains`, `horse_lords_law`, `the_open_grass`, `the_temple_tents`, `one_ride_one_lord`, `herds_of_hunhun`, `scouts_for_the_lost_cause`, `the_long_ride`, `ride_with_the_heir`, `home_to_the_grass`.

## 15. Achievement hooks

*The Mare's Barrow Kept*: refuse the usurper's gold and ride for the true heir (hard). *Grass Enough*: win Noloreh's pasture by races, not war (hard). *The Banner Riders*: become the new crown's household with the meadows granted (very hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took the recommendation as a lead decision, which goes to the owner for his review; it stays proposed until he answers.

1. **Who grants the eastern meadows below the Wall?** **Lead decision (recommended):** the new crown from its crown lands, or Torenor's high meadows by a treaty the crown brokers, so the reward does not take land from a loyal crown by force.

## 17. Asset needs

Focus badges paused. Decision icons: Race for the Grass, Raid for the Grass, Feast the Lords, Call the Whole Ride. Event pictures: The Mare's Barrow; The Gathering at Ulrono; The Usurper's Gold; The Race for the Grass; The Banner Riders.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/hunhun.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

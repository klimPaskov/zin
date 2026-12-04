# Shared tree: the barrow-kings (Kuthar)

**Status:** Proposed. Written on 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, section Kinds) and the brief of `docs/design/stage2/focus_kinds_a.md` (section 3, shared_kuthar). Every focus, spirit, event, name and number below that is not cited to the vault, the roster or an owner decision is proposed lore and design, and nothing here is canon until the owner adopts it. The tree speaks of the dead kings the way their own people do (the old folk say), never as narrator fact, where the vault is silent.

## Purpose

One focus tree for the five realms of the dead kings of fallen crowns who keep court in their barrow-fields (K94, kind `kuthar`). A barrow-king is sustained only inside his barrow-lands, and his strength fades beyond them. The tree is about what a court of the dead does with that limit: who speaks for the king, whom the living swear to, what the old crown still claims, and in the end whether the mounds are shut for good or the host rides once and pays for it.

| Item | Value |
| --- | --- |
| Tree id | `shared_kuthar` (focus ids `zin_shared_kuthar_<key>`) |
| Tier | shared (40 to 70 focuses); 59 focuses |
| Loaded by | `"kinds": ["kuthar"]`, `"countries": []` (compiler seam of commit 41b7e44c) |
| Realms served | Rhavoth (RHV, Middle Lands, Grey Hills barrow-field, a lesser Kalioth crown), Knorskar (KNO, North Lands, Deelor isle), Vorheul (VRH, Cold Lands, three states, the oldest Sunfields barrows), Naghkrum (NGH, Dark Lands, Nothingness Peninsula), Sterrotumai (STO, Triton's Islands, Sterrotumai isle) |
| AI code | H for all five: isolated and hostile, never seeks alliances, guarantees or factions, defends home, wars only for its claimed states |
| What one realm sees | the trunk, the four branches (both sides of every fork) and its own variants: 51 of the 59 |
| Columns, rows | 0 to 38, 0 to 12 |
| Events | namespace `zin_shared_kuthar`, ids 1 to 7 (one hidden) |
| Spirits | 17 (at most three held at once, timed ones counted) |
| Data | `docs/design/focus/shared_kuthar.json` |
| Plate subjects | `tools/content/data/focus_art_subjects_kinds_a/kuthar.json` |

## Lore basis

| Fact | Status | Source |
| --- | --- | --- |
| Barrow-kings are sustained only inside their barrow-lands, and the dead fade beyond them | owner decision | K94 |
| The dead keep the speech they had alive | owner decision | K94, W1 brief |
| The faith of the Kuthar is the Unbroken Oath: the dead kings keep the oath they swore alive, the mound holds them while the oath holds, an oath-breaker is buried outside the barrow-field; the clergy are the mound-wardens; the festival is the Night of the Open Door | proposed | `tools/migrations/additions/peoples.mjs` (culture `barrow_kings`, faith `barrow_oath`) |
| The Kalioth Crown held Herez, Noleksun and the South Pass for about a century under Volgan; its garrisons in the west starved after Dardan; the key of the last Kalioth fort hangs among Herez's arms | established (K64) and proposed | `docs/lore/vault/07 - History/Rhabtarkia, the Kalioth Crown.md`, `docs/lore/regions/middle_lands.md` |
| The Sunfields (Heulufaenn) fell to lengthening winters; the ice gives back timber halls and bronze ship-prows in mild summers; `tawr` is "king" in every Boreal tongue | established (K64) | `docs/lore/vault/07 - History/Heulufaenn, the Sunfields.md` |
| Why the dead stand, who raised them and what holds the oath are never stated | mystery kept | the tree says nothing |
| Every realm's neighbour, claim target and king below | proposed | this spec |

The tree never names Afrit, Einar or the Hidden Council, never names Zol or his servants, and never says why the dead stand. It mentions no age of any being.

## Design

### The mechanic: the Mound's Hold

A country variable `zin_kuthar_hold` (0 to 100) is the Hold. It starts at 40 (root focus `the_mound_is_open`). The barrow fills it (court rites, oaths kept, vigils, the kings asked) and anything that carries the king's voice or the dead out of the mound drains it (heralds abroad, gold paid out, the host marching, a king woken). Its strength shows in one national spirit in three forms, and several focuses and the decisions below read it.

| Name | Kind | Range and rule | Written by | Read by |
| --- | --- | --- | --- | --- |
| `zin_kuthar_hold` | variable | 0 to 100. Capped at 50 plus 5 for every oath kept, plus 10 once the oath is whole (flag `zin_shared_kuthar_oath_whole`). Once the mounds are shut the cap is at least 60 and the floor is 40. | `zin_shared_kuthar_hold_add` (arg `value`, negative to drain) | `hold_refresh`, `hold_full`, `hold_thin`, the host spirit and the woken-king spirit (`cancel` below 10), `the_host_gathered`, `the_kings_are_asked`, `the_court_is_whole`, every decision below |
| `zin_kuthar_oaths` | variable | 0 to 8, the count of oaths kept | `zin_shared_kuthar_oaths_add` (arg `value`) | the Hold's cap, `the_oath_whole` (needs more than three) |
| `zin_kuthar_kings_woken` | variable | 0 to 3, kings woken by decision | `a_king_named_aloud` and the Waking decisions | the Waking decisions (cap 3) |
| `zin_shared_kuthar_hold_refresh` | scripted effect | swaps the Hold's spirit by band and fires the thin-mound event once per 180 days | called by `hold_add` | |
| `zin_shared_kuthar_neighbour_opinion` | scripted effect | arg `which` (1 `tithe_paid`, 2 `claim_read`, 3 `bounds_agreed`, 4 `key_to_living`, 5 `host_abroad`): the opinion modifier on the realm's living neighbour | focuses and events | |
| `zin_shared_kuthar_claim_old_march` | scripted effect | claims on every state of the realm's neighbour (table below) | the claim focuses | |
| `zin_shared_kuthar_raise_wargoal` | scripted effect | `take_claimed_state` war goal on the same neighbour | `the_march_opened` | |
| `zin_shared_kuthar_hold_full`, `_hold_thin`, `_oaths_three`, `_fork_taken` | scripted triggers | Hold above 59; Hold below 25; three or more oaths; Rest or Rise taken | `available` blocks and AI | |

**Bands.** Below 25 the Hold is thin, from 25 to 59 steady, 60 and above full. The text of the spirit says how strong the dead are and that it lasts exactly as long as the Hold does (K94: units and spirits that depend on it say so). The root's tooltip says how the value moves.

**Claim targets.** The realms' neighbours are proposals until the map step seats the additions (M11 is seated but the roster rows still read "to seat in M11"); they are one table inside `zin_shared_kuthar_claim_old_march`, `_raise_wargoal` and `_neighbour_opinion`, so a change is one edit.

| Realm | Neighbour (claims, war goal, opinion) | Second claim | Why (proposed) |
| --- | --- | --- | --- |
| Rhavoth | Herez | Noleksun (`the_key_of_herez`) | the Kalioth held Herez, Noleksun and the South Pass; the fort-key (K94 brief: claims Herez) |
| Knorskar | R'en | none | the isle's old kings took toll on the Deelor stepping stones; R'en is the nearest mainland realm of the strait |
| Vorheul | Kvittumm | none | the far north-west where the oldest finds lie (Heulufaenn note) |
| Naghkrum | Blackton | none | the peninsula's neck and the drawn Forest of Nothingness lie against Blackton's coast |
| Sterrotumai | Pollos | none | the nearest Tritonic isle realm; the sea-kin of the Sunfields |

### Spirits and the three-spirit limit

The tree holds at most three focus-created spirits at once on any route, lasting and timed together: the three timed spirits (a herald, the host, a woken king) share one carried slot and take the Hold's place while they run.

| Slot | Spirit | Form and lifecycle | Added by | Removed or swapped by |
| --- | --- | --- | --- | --- |
| A, always, except while a spirit is carried out | `hold_faint`, `hold_steady`, `hold_deep` | one form at a time, chosen by the Hold's band; `hold_steady` is added by the root, the others by `hold_refresh`; none is held while a carried spirit runs | `the_mound_is_open`, `hold_refresh` | `hold_refresh`; `carry_out` removes all three when a carried spirit starts, and `hold_refresh` puts the right one back when none is left |
| B, Court | `court_bench` or `court_gold` | chosen by the fork `the_hollow_bench` or `the_gold_in_the_mound`; becomes `court_bench_full` or `court_gold_full` | the fork, unless the mounds are shut | `the_court_is_whole` swaps it where the spirit stands; `the_mounds_shut` removes it |
| C, Oath | `oath_arms` or `oath_bread` | chosen by the fork `the_oath_of_arms` or `the_oath_of_bread`; becomes `oath_arms_full` or `oath_bread_full` | the fork, unless the mounds are shut or the host has ridden and come home (flag `ride_done`) | `the_oath_whole` swaps it where the spirit stands; `the_mounds_shut` and `what_the_host_left` remove it |
| Rest, replaces B and C | `mounds_shut`, then `mounds_shut_deep` | the kings sleep: strong defence and calm, little voice abroad | `the_mounds_shut` | `the_kings_sleep_well` swaps it |
| Rise, replaces C | `ride_remembered` | the host has ridden and come home | `the_ride_remembered` | none |
| Carried (timed, takes A's place) | `heralds_abroad` (180 days), `host_risen` (270 days; 90 more from the host's event; cancels if the Hold falls below 10), `king_woken` (180 days; cancels below 10) | the herald or warden abroad; the host; a woken king | `a_herald_of_the_dead`, `a_bargain_with_the_living`; `the_host_goes_beyond_the_kerb` and event 5; `a_king_named_aloud`; the decisions Send the Herald, Wake the King and Recall the Host | expiry (the hidden event 7 returns the Hold's spirit one day later), `cancel`, or the next carried spirit (a focus ends any other carried spirit; the three decisions are not available while one runs) |

The Rest and Rise endings are the only places where spirit B or C is removed, and once they have removed them the forks and the two `whole` focuses no longer add them (the forks check the flags `mounds_shut` and `ride_done`; the swaps check that the old spirit stands), so the worst simultaneous count is the Hold, the Court and the Oath, three, with a carried spirit in the Hold's place when one runs.

### Events

| Id | Fired by | Options (first is the timeout default) |
| --- | --- | --- |
| 1 `reeve_at_the_kerb` | `the_kerbs_walked` | Let the herd water and go (opinion of the neighbour, Hold +5); take one beast in ten (authority, Hold -5); turn the herd back (Hold +10, calm falls) |
| 2 `oath_broken` | `the_grave_outside_the_kerb` | Leave him to the wardens (Hold +10 with Kerb Law, otherwise Hold -5 and an oath lost); bury him outside the kerb (Hold +10, calm falls); take his oath again with the silver (authority, Hold -10, flag `oath_bought`) |
| 3 `heralds_return` | `a_herald_of_the_dead` and `a_bargain_with_the_living`, after 180 days | Hear it and say nothing (Hold +5); press the claim (opinion falls, Hold -5, flag `claim_pressed`); offer a price for the border (authority -50, opinion rises, more after a bargain, flag `price_offered`) |
| 4 `the_mound_wears_thin` | `hold_refresh` when the Hold falls below 25, once per 180 days | Light every lamp and wait (Hold +5); call every sworn house to the kerb (Hold +15, calm falls); let the lesser kings go back under (Hold +20, levies fall, flag `lesser_kings_slept`) |
| 5 `the_host_fades` | `the_host_goes_beyond_the_kerb`, after 270 days | Let them go home as they came (Hold set to 20); ask the kings to stay (90 more days of the host, Hold -15); bring the fallen home and give them a mound (Hold set to 35, authority -50). Every option sets `host_faded` |
| 6 `the_kings_lie_down` | `the_sleepers_lain_down` | Close the doors (Hold +10); leave one door on the latch (flag `door_latched`: the Waking stays open after the sealing); give the key to a living neighbour (flag `key_to_living`, opinion rises, authority) |
| 7 `hold_returns` (hidden) | every carried spirit, one day after it ends | calls `hold_refresh`, which puts the Hold's spirit back once no carried spirit runs |

Pictures: `generic_wilds`, `generic_court`, `generic_court`, `grave_muster`, `generic_war`, `hermitage`, all ungated.

### Opinion modifiers

`tithe_paid` (+20, 24 months), `claim_read` (-25, 36), `bounds_agreed` (+25, 36), `key_to_living` (+30, 60), `host_abroad` (-50, 36). They are applied to the realm's living neighbour (table above), both ways.

## Branches

| Branch | Focuses | Seen by a realm | Fork | Spirit | Capstone |
| --- | ---: | ---: | --- | --- | --- |
| Trunk | 5 | 5 | the first choice (row 1): who speaks for the king | `hold_steady` (the Hold's spirit) | `the_four_doors` |
| Barrow Court | 14 | 10 | the Hollow Bench or the Gold in the Mound | `court_bench` or `court_gold`, then full | `the_court_is_whole` |
| Oath of the Mound | 10 | 10 | the Oath of Arms or the Oath of Bread | `oath_arms` or `oath_bread`, then full | `the_oath_whole` |
| Old Crown Claims | 13 | 9 | a herald or a bargain | timed `heralds_abroad` | `the_crown_set_on_its_kerb` |
| Rest or Rise | 12 | 12 | seal the kerbs or unbar the door | `mounds_shut` / `host_risen`, `ride_remembered` | `the_mounds_shut` or `the_host_goes_beyond_the_kerb` |
| Convergence | 5 | 5 | Rest or Rise ending | `mounds_shut_deep` / `ride_remembered` | `the_name_on_the_kerb` |

Total 59. Realm variants: five hidden household focuses in the Court (`the_garrison_stands` Rhavoth, `the_hearth_hall_stands` Vorheul, `the_shore_rows_stand` Knorskar, `the_long_watch_stands` Naghkrum, `the_oar_hall_stands` Sterrotumai) and five hidden claim focuses (`the_key_of_herez`, `the_hall_under_the_ice`, `the_stepping_stones`, `the_ferry_stone`, `the_sea_kings_road`), each gated with `allow_branch` by `country`. The variants of one row sit side by side in the file and a realm sees only its own, so the layout tool is expected to close the gaps they leave.

### Route plans

**Trunk (5).** `the_mound_is_open` (root: the Hold starts at 40) opens a first fork on row 1: `wardens_speak_for_the_king` (Hold +10, authority; the Vorheul and Sterrotumai AI prefer it) or `captains_speak_for_the_king` (one oath kept, experience, levies; Rhavoth, Knorskar and Naghkrum prefer it), exclusive. Both lead to `the_kerbs_walked` (a bunker at the capital, event 1) and `the_four_doors` (named The Four Lamps: opens the four branches). The flags `wardens_speak` and `captains_speak` weight the later forks and events.

**Barrow Court (14, ten seen).** `the_long_table` (The Barrow-Table, Hold +10) leads to the fork `the_hollow_bench` (spirit `court_bench`, flag `seat_open`: the Seat of Judgement) or `the_gold_in_the_mound` (spirit `court_gold`, flags `gold_paid` and `goods_open`, grave arms, Hold -10: the gold leaves the mound). The bench side has `kerb_law` (flag `kerb_law`, which makes the broken-oath event harsher in the Hold's favour) and `the_second_seat` (flag `seat_second`). The gold side has `the_gold_road` (a workshop and a road) and `the_goldsmiths_of_the_field` (arms research, grave arms, flag `goods_deep`). `the_night_of_the_open_door` needs one focus from each side's pair (Hold +15), then the realm's own household (the five hidden variants: equipment, bunkers or naval works and one research bonus fitted to the realm), then `the_court_is_whole` (available while the Hold is not thin: swaps the Court spirit to its full form, flag `court_done`).

**Oath of the Mound (10).** `oaths_sworn_on_the_kerb` (one oath) leads to the fork `the_oath_of_arms` (spirit `oath_arms`, one oath, experience and levies) or `the_oath_of_bread` (spirit `oath_bread`, one oath, flag `tribute_open`: the Barrow-Tithe). The arms side has `the_sworn_captains` and `the_kerb_watch` (bunkers, wall research against the grave-robbers who come at night). The bread side has `the_barrow_tithe` (authority, opinion of the neighbour, flag `tithe_paid`) and `the_tithe_in_iron` (grave arms, a workshop, flag `tithe_dear`). `the_grave_outside_the_kerb` needs one from each side's pair and fires event 2. `the_witnesses_called` (one oath) leads to `the_oath_whole` (available once three or more oaths are kept: two more oaths, flag `oath_whole`, full form of the Oath spirit, the Hold may stand ten higher).

**Old Crown Claims (13, nine seen).** `the_old_crown_remembered` (flag `herald_open`: the Herald's decisions) leads to the fork `a_herald_of_the_dead` (timed `heralds_abroad`, Hold -10, flag `herald_sent`) or `a_bargain_with_the_living` (the same timed spirit, Hold -5, authority -25, flag `bargain_struck`), exclusive; both fire event 3 after 180 days. The herald's side lays the claim (`the_claim_read_at_the_gate`: claims on the neighbour, opinion falls, flag `claim_laid`) and sets the march-stones (`the_march_stones_set`: bunker, wall research, flag `bounds_set`). The bargain's side agrees the bounds (`the_bounds_agreed`: the same claims with the neighbour's leave, opinion rises, flag `bounds_agreed`) and takes the ferry-penny (`the_ferry_penny`: authority, a road, flag `ferry_penny`). Then each realm's own focus: Rhavoth `the_key_of_herez` (a second claim, on Noleksun, siege research), Vorheul `the_hall_under_the_ice` (roads, wall research, Hold +10), Knorskar `the_stepping_stones` (coastal works, a galley bonus), Naghkrum `the_ferry_stone` (a road, a coastal bunker), Sterrotumai `the_sea_kings_road` (a naval base, a galley bonus, Hold +10). The capstone `the_crown_set_on_its_kerb` needs one variant and one of the second-step focuses (flag `crown_set`: the Herald's decisions cost no Hold).

**Rest or Rise (12).** `the_long_count` (The Winter-Roll) and `the_kings_are_asked` (available while the Hold is not thin: flag `waking_open`, the Waking) lead to the true fork `the_kerbs_sealed` (flag `rest`) or `the_door_unbarred` (flag `rise`, Hold -5), exclusive. *Rest:* `the_sleepers_lain_down` (event 6) and `the_wardens_vigil` (flag `vigil_open`, a bunker, ward research, Hold +10), `the_quiet_roads` (calm, a road), then `the_mounds_shut` (removes the Court and Oath spirits, adds `mounds_shut`, raises the Hold to 60 with a floor of 40, closes the Waking unless a door was left on the latch). *Rise:* `the_host_gathered` (available only with a full Hold: grave arms, experience, Hold -10), `the_march_opened` (flag `march_open`, a war goal on the neighbour's claimed states), then `the_host_goes_beyond_the_kerb` (timed `host_risen` for 270 days, Hold -20, opinion -50, flag `host_out`, event 5 after 270 days), then `what_the_host_left` (available after the host has faded: the Oath spirit is spent, the oath count falls to one, authority). The Rise costs the Hold and the oaths; the Rest costs the court and the voice abroad.

**Convergence (5).** `the_sworn_court` (needs the Court and Oath capstones: Hold +15, ward research, authority), `a_king_named_aloud` (needs the sworn court and the crown set: flag `waking_named`; if the Waking is open the first king wakes for 180 days and the Hold falls 10, otherwise authority), then the ending by the fork: `the_kings_sleep_well` (Rest: swaps to `mounds_shut_deep`, flag `vigil_deep`) or `the_ride_remembered` (Rise: adds `ride_remembered`, two oaths, grave arms, experience, flag `host_recallable`); `the_name_on_the_kerb` (140 days, needs either ending and the king named: Hold +20, doctrine research, authority, calm; flag `complete`).

## Decision families

The compiler writes no decisions. The flags below are set by the tree; the decisions lane builds the decisions from this section. Costs are in Hold (`zin_kuthar_hold`), authority (political power) and days; every cooldown is a multiple of 5 days.

| Family and opening flag | Sharpened by | Decisions | Cost | Cooldown | AI use |
| --- | --- | --- | --- | --- | --- |
| **Barrow-Tithe** (`zin_shared_kuthar_tribute_open`) | `tithe_paid`, `tithe_dear` | *Take the Barrow-Tithe*: the living neighbour pays; authority +50 (+75 with `tithe_paid`), neighbour opinion `tithe_paid`; available while the Hold is not thin. *Take the Tithe in Iron* (`tithe_dear`): 100 grave arms. *Remit the Tithe* (`tithe_paid`): Hold +5 and the neighbour's opinion rises | authority 25 for the first; Hold -5 for the iron | 120, 120, 180 | the first twice a year when the Hold is steady or full and the AI is not at war; the others only when the Hold is below 50 |
| **Seat of Judgement** (`seat_open`) | `seat_second`, `kerb_law`, `court_done` | *Sit in Judgement*: Hold +5 (+10 with `court_done`); *Hear the Living's Case* (`seat_second`): authority +50, Hold +5; *Cut a Judgement on the Kerb* (`kerb_law`): Hold +10, calm | authority 25 for the first | 60, 90, 120 | the first whenever the Hold is below 60 |
| **Grave-Goods** (`goods_open`) | `goods_deep`, `gold_road` | *Sell a Grave-Good*: authority +75; *Commission the Goldsmiths* (`goods_deep`): 100 grave arms | authority 40 for the first; Hold -5 each | 75, 90 | only while the Hold is above 40 |
| **The Herald** (`herald_open`) | `herald_sent`, `bargain_struck`, `ferry_penny`, `crown_set` | *Send the Herald*: timed `heralds_abroad` for 180 days and event 3; *Redeem the Bargain* (`bounds_agreed`): the neighbour may cede one claimed state for 150 authority; *Take the Ferry-Fee* (`ferry_penny`): authority +50 | authority 25 for the first; Hold -10 (none once `crown_set`); Hold -5 for the bargain; the herald, the Waking and the Recall are available only while nothing is carried out of the mound | 365, 180, 60 | the herald once per year while the Hold is above 40; the bargain only after `bounds_agreed` |
| **The Waking** (`waking_open`, closed by the Rest unless `door_latched`) | `waking_named`, variable `kings_woken` below 3 | *Wake the king* (named below): timed `king_woken` for 180 days, `kings_woken` +1; *Lay the King Down*: ends the spirit, Hold +10 | Hold -20 (-10 with `waking_named`); needs the Hold above 59 | 365 | only at war or with a war goal ready, and never with the Hold below 60 |
| **The Vigil** (`vigil_open`, Rest) | `vigil_deep` | *Keep the Vigil*: Hold +10 (+15 with `vigil_deep`); *Oil the Doors* (`vigil_deep`): calm +5 for a year | authority 25 | 60, 365 | whenever the Hold is below 60 |
| **The March** (`march_open`, Rise) | `host_out`, `host_recallable` | *Cross the Kerb*: declares the war on the war goal while `host_risen` is held; *Call the Host Home*: ends the host early, Hold +10; *Recall the Host* (`host_recallable`): a second muster, timed `host_risen` for 180 days, event 5 afterwards | Hold -5; Hold -25 for the recall, needs the Hold above 59 | 30, 30, 730 | only when `host_out` or `host_recallable` and the war goal stands; never with the Hold below 25 |

Named kings of the Waking (proposed): Orhaetis (Rhavoth), Tawr Gwenheul (Vorheul), Hrodvarn (Knorskar), Ghazulkh (Naghkrum), Ostarmaru (Sterrotumai).

## AI notes

- H code for the whole tree: no focus names a guarantee, alliance, faction or non-aggression effect, and the tree writes no `ai_strategies` (no realm has a certain neighbour before the map step).
- Trunk fork: wardens (base 35, three times for Vorheul and Sterrotumai) against captains (base 35, three times for Rhavoth, Knorskar and Naghkrum). Court fork: the bench (base 40, doubled after the wardens) against the gold (base 25, doubled after the captains, a fifth when the Hold is thin). Oath fork: arms (base 30, three times for Rhavoth and Naghkrum, doubled after the captains) against bread (base 30, three times for Vorheul, Sterrotumai and Knorskar, doubled after the wardens).
- Claims fork: herald 30, bargain 15 (three times after the wardens). Realm variants 40.
- Rest or Rise: Rest 40 (doubled after the wardens, three-tenths once a claim is laid); Rise 5, six times once a claim is laid and the realm is at war, half after the wardens. `the_host_goes_beyond_the_kerb` weighs zero while the Hold is thin; `the_host_gathered`, `the_court_is_whole` and `the_kings_are_asked` are unavailable while the Hold is thin or not full, so the AI waits.
- Capstones and convergence 40 to 50, the ending 50. Event options choose the safe option unless a flag says otherwise (wardens speak: bury the oath-breaker; captains speak: take the oath again).
- Route validity: the realm variants carry `allow_branch` by `country`; the AI never sees another realm's variant. Every `available` condition is a Hold or flag the AI can reach on its own.
- All weights go through the AI probability audit of wave W5; none of the values above is an audited balance.

## Reward variety

| Reward kind | Where |
| --- | --- |
| Spirits (17, three forms of one Hold spirit, four Court, four Oath, two Rest, one Rise, three timed) | root, forks, capstones, convergence |
| Spirit lifecycles by `swap_spirit` | `the_court_is_whole`, `the_oath_whole`, `the_kings_sleep_well` |
| Buildings in named kinds of place (27 effects: bunker 10, road 7, coastal bunker 4, naval base 4, workshop 2) | capital, random owned, random coastal |
| Claims and war goals (a claim on the neighbour, a second claim for Rhavoth, `take_claimed_state`) | Claims branch, `the_march_opened` |
| Research bonuses (walls, arms, wards, siege, galleys, doctrine) | twelve focuses |
| Equipment (grave arms, 200 to 300 at a time) | ten effects, never stacked by one route |
| Opinion modifiers of the living neighbour | five modifiers |
| Variable moves (Hold, oaths, kings woken) | most focuses and every event |
| Flags that open decision families | seven families (above) |
| Events with real options | six |
| Timed windows with a cost (herald, host, woken king) | Claims, Rise, convergence |

## Exploit review

- *Hold farming.* The Hold is capped (50, five for every oath, ten more once the oath is whole) and every gain is a focus (once), an event, or a decision with a cooldown. The decisions lane must keep the Seat and Vigil rewards smaller than their costs in authority, as listed.
- *Oath farming.* Oaths come from focuses (at most seven) and fall by events and the Rise; the count is clamped at 8.
- *Equipment.* Grave arms come at most six times on one route (1,500 in all: the gold, the goldsmiths, the realm's household, the iron tithe, and the two grants of the Rise), the bench and gold sides exclude each other, and no decision may repeat a grant without a cost in Hold.
- *Fork stacking.* Bench or gold, arms or bread, herald or bargain, rest or rise are mutually exclusive on both sides; the Rest removes the Court and Oath spirits, and the Rise removes the Oath spirit, and no focus adds them back afterwards, so no route holds more than three spirits, a carried one included.
- *Claims.* One claim per realm (two for Rhavoth), laid once; the war goal exists only on the Rise path. `claims_on` claims every state of the neighbour, so the targets are small realms.
- *Timed spirits.* Each has a `cancel` or a short length; the woken king and the host cancel below Hold 10, so a drained mound cannot keep them. They share one carried slot with the Hold's own spirit: at most one runs, and while it runs the Hold's spirit is not held.
- *Rest floor.* After the sealing the Hold cannot fall below 40, but the Court and the voice abroad are gone for good.

## Route coverage

| Required route (K94 and the brief) | Implemented route or branch | Status | Notes |
| --- | --- | --- | --- |
| Barrow Court | 14 focuses, seat of judgement or grave-gold, household variants, capstone | done | five realm variants |
| Oath of the Mound | 10 focuses, arms or bread, oath-breaker event, capstone | done | |
| Old Crown Claims | 13 focuses, herald or bargain, five realm variants, capstone | done | claims by diplomacy, never by marching away |
| Rest or Rise, a true fork | 12 focuses, seal or unbar, two ends | done | Rest seals the mounds; Rise is a timed host that fades |
| Mechanic: the Mound's Hold, filled by rites and oaths, drained by a march | `zin_kuthar_hold`, `zin_kuthar_oaths`, scripted effects and triggers, three-form spirit | done | units and spirits that depend on it say so in their text |
| Rise may take the claimed states beside the barrow-lands and then fades; the cost is the Hold | `the_march_opened`, `the_host_goes_beyond_the_kerb`, `host_risen`, event 5 | done | the war itself is a decision of the March family |
| Realm-specific gates (Rhavoth on Herez) | five realm variants in the Court and five in the Claims; claims table | done | targets other than Herez are proposals |
| Decision families: tribute from the living, the seat of judgement, the Waking | Barrow-Tithe, Seat of Judgement, The Waking, plus Grave-Goods, The Herald, The Vigil, The March | specified | the decisions lane writes them |
| Three to six events with different consequences | six events | done | |
| 46 to 70 focuses | 59 | done | |

## Names coined

Proposed names, none found in `docs/design/world_names.json`, the vault or any other tree: the kings Orhaetis (Alerhic sound), Tawr Gwenheul (Boreal: `tawr` king), Hrodvarn, Ghazulkh and Ostarmaru; the places and offices of the courts: the Hollow Bench, the Second Seat, Kerb Law, the Ferry-Penny, the Ferry-Stone, the Barrow-Tithe, the Winter-Roll, the Four Lamps, the Sworn Court, the Barrow-Table. The Night of the Open Door, the mound-wardens and the Unbroken Oath are the names of the culture and faith record (`peoples.mjs`) and are used as they stand.

## Balance pass of 9 November 2026

### Spirit cap

Method: every legal completion order of the spirit-bearing focuses (prerequisites hold, mutually exclusive focuses are one choice), every option of every event, every timed-spirit expiry, the three spirit-carrying decisions and every hidden-event renewal was enumerated by a script that reads this tree's data and its decision file; a timed spirit counts for as long as it runs, whatever the focus durations. The five realms differ only in focuses that touch no spirit (the neighbour table, the realm variants), so one result holds for Rhavoth, Knorskar, Vorheul, Naghkrum and Sterrotumai.

| Route | Worst case before | Worst case after |
| --- | --- | --- |
| Before the fork of Rest or Rise | 5: `hold_*`, Court, Oath, `heralds_abroad`, `king_woken` | 3 |
| Rest | 6: `hold_*`, `mounds_shut`, `heralds_abroad`, `king_woken`, plus a Court and an Oath spirit added again by a fork focus completed after the sealing | 3: `hold_*` (or the carried spirit), `mounds_shut` (or `mounds_shut_deep`), and one carried spirit in the Hold's place |
| Rise | 7: `hold_*`, Court (full), Oath (full, swapped in after the host has come home), `ride_remembered`, and `heralds_abroad`, `host_risen` and `king_woken` together | 3: `hold_*` (or the carried spirit), Court, `ride_remembered` |

Changes (focus, effect and decision keys):

- The three timed spirits are one **carried** slot. New effect `zin_shared_kuthar_carry_out` removes the three timed spirits and the three `hold_*` forms, and runs before every timed spirit starts: `a_herald_of_the_dead`, `a_bargain_with_the_living` (`heralds_abroad`), `the_host_goes_beyond_the_kerb` and event 5 option two (`host_risen`), `a_king_named_aloud` (`king_woken`), and the decisions *Send the Herald*, *Wake the King* and *Recall the Host*.
  A carried spirit therefore takes the Hold's place while it runs, and a focus that starts one ends any other.
  The three decisions are not available while one is carried (one tooltip, `tip_nothing_carried`, replaces `tip_no_herald`, `tip_no_king` and `tip_no_host`), so a decision never ends a running host or herald.
- `zin_shared_kuthar_hold_refresh` holds a `hold_*` form only while no carried spirit runs, and removes `host_risen` and `king_woken` itself when the Hold is below 10 (the `cancel` triggers stay).
- New hidden event 7 `hold_returns`, fired 181 days after a 180-day spirit, 271 after the host, 91 after the extra 90 days of the host, calls `hold_refresh` and so gives the Hold's spirit back one day after the carried spirit has run out.
- `the_hollow_bench`, `the_gold_in_the_mound` add their Court spirit only while the mounds are not shut; `the_oath_of_arms`, `the_oath_of_bread` add their Oath spirit only while the mounds are not shut and the host has not yet ridden and come home (`ride_done`); `the_court_is_whole` and `the_oath_whole` swap a spirit only where it stands (before, they swapped on flags and could bring back a spirit the Rest or the Rise had removed).
- Spirit text of `heralds_abroad`, `host_risen` and `king_woken`, and the tooltips of the five focuses, the three decisions and event 5, say that the Hold's spirit stands aside while the carried spirit lasts.
  The modifiers are unchanged.

### Decisions

| Decision | Before | After | Reason |
| --- | --- | --- | --- |
| `take_the_barrow_tithe` | price 0, 90 days; +50 authority (+75 with `tithe_paid`), and with `tithe_dear` 100 grave arms and Hold -5 | price 25, 120 days; the same gains | 75 authority per 90 days for nothing, and free grave arms; now at most 37.5 authority per 60 days against a price of 25, and the arms are paid |
| `sell_a_grave_good` | price 0, 75 days; +75 authority, Hold -5 (-10 and 100 grave arms with `goods_deep`) | price 40, 75 days; the same gains and the same Hold price | 60 authority per 60 days for nothing, and free grave arms; now at most twice the price |
| `send_the_herald`, `wake_the_king`, `recall_the_host` | available while their own spirit is not held | available while nothing is carried out of the mound | the carried slot (above); prices, cooldowns and Hold costs unchanged |

Checked and unchanged: *Sit in Judgement* (25, 60 days, authority returned by the Second Seat, Hold only), *Keep the Vigil* (25, 60, Hold only), *Cross the Kerb* (25, 30, a war declaration), *Send the Herald* (25, 365, +50 authority only with the ferry-penny), *Wake the King* (50, 365), *Recall the Host* (50, 730).
Every decision has a cooldown; manpower comes from no decision; grave arms come only from the two paid decisions above.
No AI weight was changed; the availability change above can only delay a use the AI would have chosen.

### Equipment pace

Vanilla reference (`common/decisions`, measured on the 136 vanilla decisions that add equipment): the repeating purchases grant about ten vanilla battalions' worth (a vanilla infantry battalion needs 100 infantry equipment) per grant: CHL 1000 infantry equipment per 56 days at 50 authority, ETH 2000 per 30 days at 50, BUL five purchases at 90 days, POR 100 per 90 days at no price, DEN 2500 per 180 days at 25. ZIN battalions need less (arms 50, grave arms 60, troll and ogre gear 40, mounts 80 on average of `common/units`), so a grant is counted in battalions' worth (BE) and held to the rule of `data/focus_kinds_a_equipment.json`: at most 10 BE per grant, a cooldown of at least 56 days, a price of at least 5 authority per BE (never under 25). Every amount below is a script constant of the set `zin_kind_equipment` (`common/script_constants/zin_kind_equipment.txt`); `checkEquipment` in `tools/content/modules/focus_kinds_a.mjs` fails the build when a grant breaks the rule.

| Decision | Before | After |
| --- | --- | --- |
| Take the Barrow Tithe | 40 authority per 120 days; with `tithe_dear` 100 grave arms (1.67 BE) | unchanged; constant `kuthar_tithe_arms` |
| Sell a Grave Good | 40 authority per 75 days; with `goods_deep` 100 grave arms (1.67 BE) | unchanged; constant `kuthar_goods_arms` |

Both grants are far under vanilla (1.67 BE against 10; 75 and 120 days against 56) and cost 24 authority per BE (vanilla 5), so the grave-arms paths were left as priced. The chain that raises the dead (the host, the king, the herald) grants no equipment. No AI weight was changed.

## Simplifications

- The five claim targets other than Herez (R'en, Kvittumm, Blackton, Pollos, and Noleksun as Rhavoth's second claim) are placeholders chosen from the roster by region until the map step seats Knorskar, Vorheul, Naghkrum and Sterrotumai; one edit of three scripted effects changes them.
- The Hold is shown by its spirit, the root's tooltip and the focus tooltips only; there is no scripted GUI meter.
- The Hold's spirit is stepwise (three bands), not continuous: a dynamic modifier is written by another lane.
- The event options carry no per-realm gates; realms differ through the hidden variants, the AI weights and the neighbour table.
- No per-focus art exists yet: every focus uses its nearest catalogue icon until its plate is accepted. The plate subjects are in the icon handoff file.
- The decisions are specified, not written; until they exist, the flags are set and nothing reads them but the AI and the tooltips.
- `zin_rules_is_historical` is not used: the tree has no historical date to follow, so the AI weights read flags and the Hold only.

## Acceptance

`node tools/content/_kinds_a_check.mjs shared_kuthar` prints `clean` (59 focuses, 17 spirits, 7 events, 7 effects, 4 triggers, 5 opinions, serves 5 realms). The layout is rough and relocated by `tools/focus_layout`.

After the decision re-audit: Take the Barrow-Tithe costs 40 (it paid 50 to 75 for 25); Cross the Kerb sets a 365-day flag so the war cannot be redeclared every month.

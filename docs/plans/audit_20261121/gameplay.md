# Audit 21 November 2026: gameplay and starting conditions

**Status:** factual audit, Phase 1 of the owner's brief of 21 November 2026 (`docs/specs/owner_brief_20261121.md`, sections 5, 11, 12, 13 and 14).
Read-only: no game file was changed, nothing was built, the game was not started.
Counts come from read-only helper scripts kept outside the repository (`C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\0bb2d3e8-8e60-4a59-a5af-3d923af9e33c\scratchpad\ag\`: `events.mjs`, `onact.mjs`, `guard.mjs`, `decisions.mjs`, `oob2.mjs`, `states.mjs`, `focus.mjs`, `avail.mjs`, `depth.mjs`), run on the working tree of `zin/integration-r3` at commit `0e4ec4a92`.
The earlier interrupted run's scripts were reused only after rerunning them; one of them (`guard.mjs`) was rewritten because the shell had stripped its regex backslashes.
MCP routes used: `hoi4.probability_inspect` (event MTTH adapter) and `hoi4.mod_health` (engine check, localisation, last `error.log`).
Nothing here was observed in a running game; every statement is about source files.
Heuristic counts are marked as such.

## 1. Starting equipment and guns

The brief (section 12) says nobody has guns at the start.
`docs/lore/vault/Canon Policy.md:68` still says "Gunpowder weapons are common in some realms; which realms is not decided", and `docs/specs/INTEGRATION_DECISIONS.md:200` records it as owner decision K19; the brief overrides both.

### Equipment archetypes (36 archetypes)

- `common/units/equipment/zin_equipment_land.txt`: `zin_arms_equipment`, `zin_bows_equipment`, `zin_handgun_equipment`, `zin_armour_equipment`, `zin_mounts_equipment`, `zin_elephant_equipment`, `zin_elven_arms_equipment`, `zin_camp_equipment`, `zin_ward_equipment`, `zin_catapult_equipment`, `zin_trebuchet_equipment`, `zin_ballista_equipment`, `zin_scorpion_equipment`, `zin_bombard_equipment`, `zin_troll_gear_equipment`, `zin_giant_gear_equipment`, `zin_ent_grove_equipment`, `zin_yeti_gear_equipment`, `zin_ogre_gear_equipment`, `zin_grave_arms_equipment`, `zin_nether_arms_equipment`, `motorized_equipment`, `train_equipment`.
- `zin_equipment_granted.txt`: `zin_deathless_equipment`, `zin_shachihata_equipment`, `zin_glo_blade_equipment`, `zin_red_robe_equipment`, `zin_volgan_presence_equipment`, `zin_great_spirit_equipment`, `zin_dragon_equipment`.
- `zin_equipment_air.txt`: `zin_griffin_equipment`. `zin_equipment_naval.txt`: `convoy`, `zin_hull_galley`, `zin_hull_warship`, `zin_hull_great_warship`, `zin_hull_raider`.

### Gunpowder equipment (2 archetypes, 12 types)

- `zin_handgun_equipment` (`zin_equipment_land.txt:251`), types `_0` to `_5`, `can_be_produced = { has_country_flag = zin_gunpowder }` (line 260).
- `zin_bombard_equipment` (`zin_equipment_land.txt:1105`), types `_0` to `_5`, same flag gate (line 1114).
- No other firearm, cannon or powder equipment exists (search for musket, arquebus, cannon, rifle, pistol, powder in `common/units/equipment/`).

### Technologies that unlock them (13 gated technologies)

- Hand guns line in `common/technologies/zin_arms.txt`: `zin_tech_hand_guns` (line 328, also enables sub-unit `zin_men_handgunners`), `zin_tech_matchlocks` (404), `zin_tech_long_matchlocks` (686), `zin_tech_arquebuses` (1110), `zin_tech_wheel_locks` (1251), `zin_tech_firelocks` (1390).
- Bombard line in `common/technologies/zin_engines.txt`: `zin_tech_black_powder` (113), `zin_tech_cast_bombards` (170), `zin_tech_corned_powder` (280), `zin_tech_culverins` (465), `zin_tech_great_bombards`, `zin_tech_field_culverins`.
- `pike_and_shot` (1764) is also gated to the powder group (`tools/content/data/technologies_warfare.json:5` group `powder` = `flag:zin_gunpowder`, entry line 207).

### Realms that start with powder (16)

Every one of these sets `set_country_flag = zin_gunpowder` at line 9 of its history file and starts with `zin_tech_hand_guns`, `zin_tech_matchlocks`, `zin_tech_black_powder` and `zin_tech_cast_bombards`: AEN Aenor, BLD Buldor, BRR Burrikkrit, BRU Brundahrim, BUN Burnikit, DLN Dolon, DND Dondor, DRA Drak, GOL Goldoroth, GRO Gromkerm, HRA Hrakbrund, KIN Kingson, KRA Kradlon, KUN Kunhrim, LER Lerendor, STA Stabilo.
The source is the roster field `"gunpowder": true` in `tools/content/data/world/roster.json` (for example lines 85, 139).
A seventeenth way in: the event option `zin_shared_delving_holds.2.b` (`events/zin_shared_delving_holds.txt:65`) sets `zin_gunpowder` and grants 20 `zin_bombard_equipment_1`.

### Sub-units that need powder (3)

- `zin_men_handgunners` (`common/units/zin_men.txt`, need `zin_handgun_equipment = 100` at line 112).
- `zin_siege_bombard` (`common/units/zin_siege.txt:78`, 6 bombards) and `zin_support_bombards` (`zin_siege.txt:143`, 3 bombards).

### Starting armies and stockpiles that use them

53 of the world's 1,203 starting divisions use a template with a powder sub-unit, in 10 realms (template count in brackets): AEN 16 of 36 (2), LER 9 of 16 (2), GOL 8 of 14 (2), STA 7 of 12 (2), BLD 4 of 10 (2), DND 3 of 10 (1), BRU 2 of 5 (1), KRA 2 of 5 (1), GRO 1 of 2 (1), KUN 1 of 4 (1).
Example: Aenor's line template holds `zin_men_handgunners` at x 2 (`history/units/AEN_world.txt:29-30`).
Starting stockpiles of powder equipment (`add_equipment_to_stockpile` in `history/units/<TAG>_world.txt`): `zin_handgun_equipment_1` AEN 2,880 (line 164), GOL 1,680, LER 1,680, STA 1,440, BLD 720, DND 720, BRU 480, KRA 480, GRO 240, KUN 240; `zin_bombard_equipment_1` AEN 80 (line 160), LER 40, BLD 20, GOL 20, STA 20.
Six powder realms (BRR, BUN, DLN, DRA, HRA, KIN) have the flag and technologies but no powder template or stockpile.
No starting production line makes powder equipment (every `add_equipment_production` in `history/units/` makes other types, for example `zin_arms_equipment_1`).
- One line: drop the roster's `gunpowder` field and the four starting technologies, and replace the 53 divisions' handgunner and bombard battalions and their stockpiles.

## 2. Repetitive events

### A Feast in the Golden Court and the Seal-Keeper's Counsel

The in-game titles are "A Feast in the Golden Court" (`zin_aenor.10.t`) and "The Seal-Keeper's Counsel" (`zin_aenor.20.t`), both in `localisation/english/zin_aenor_court_l_english.yml:110` and `:161`.
Both are plain MTTH events in `events/zin_aenor_story.txt` (generated from `tools/content/modules/mech_aenor.mjs`).

| Event | Line | MTTH | Trigger | Per year | Stops |
| --- | --- | --- | --- | --- | --- |
| `zin_aenor.10` Feast | 4 | 120 days | Aenor (`original_tag = AEN`), king alive, plot not exposed | about 3.0 | only when the Golden King dies or the plot is exposed |
| `zin_aenor.11` (court) | 50 | 150 days | same | about 2.4 | same |
| `zin_aenor.12` (gilded court) | 87 | 120 days | same and corruption at 80 or more | about 3.0 while gilded | same |
| `zin_aenor.20` Seal-Keeper | 126 | 90 days | same and council influence at 70 or more | about 4.0 while dominant | same |
| `zin_aenor.21` (houses) | 257 | 180 days | same | about 2.0 | same |
| `zin_aenor.151` | 363 | 240 days | same, 1748.5.31 to 1750.12.31 | about 1.5 | date window |
| `zin_aenor.152` | 401 | 300 days | same, after 1748.8.31 | about 1.2 | same as .10 |
| `zin_aenor.101` (Concord council, `events/zin_aenor_mechanic.txt:310`) | | 120 days | a defiant Concord dominion exists | about 3.0 | none |

Why they repeat: none of them has `fire_only_once`, a cooldown flag, a "seen" flag or an MTTH modifier, and their triggers stay true for years.
The king cannot die before the death floor, `zin_aenor_date_death_floor_standard` (`common/scripted_triggers/zin_aenor_court.txt:159`), which at standard pace is between 1753 and 1758 (the game starts 1748.3.1, `common/bookmarks/world.txt:9`); the plot is exposed only by `zin_aenor_expose_plot` (`common/scripted_effects/zin_aenor_court.txt:507`).
So a player as Aenor sees about 14 to 20 court pop-ups a year for five to ten years, each moving a hidden variable by one to four points.
`hoi4.probability_inspect` (adapter `event_mean_time_to_happen`, scenario AEN at 1748.3.1) confirms the MTTH values (90 to 180 days) and marks `.12`, `.20` and `.101` unresolved for lack of the variables `zin_court_corruption`, `zin_council_influence` and the subject scope; it could not compute cumulative chance.
Option `zin_aenor.21.a` shows the tooltip `zin_aenor_tt_temple_favour_plus_3` but has no matching effect (`events/zin_aenor_story.txt:270-273`): a tooltip without an effect.
- One line: give each court event a "seen" or cooldown flag and conditions that make it rare and meaningful, or fold them into one rotating court event.

### Every MTTH event (27)

1,648 events in `events/`: 1,621 `is_triggered_only`, 27 with MTTH, 5 with `fire_only_once`.
26 MTTH events can repeat; 21 of them have no self guard (no flag they set and test).

| File | Events (MTTH days) | Per year if trigger holds |
| --- | --- | --- |
| `zin_aenor_story.txt` | `zin_aenor.10` (120), `.11` (150), `.12` (120), `.20` (90), `.21` (180), `.151` (240), `.152` (300) | 17.3 |
| `zin_aenor_mechanic.txt` | `zin_aenor.101` (120) | 3.0 |
| `zin_leren.txt` | `zin_leren.15` (720), `.50` (540), `.80` (180) | 3.2 |
| `zin_east.txt` | `zin_east.15` (240), `.36` (540) | 2.2 |
| `zin_elves.txt` | `zin_elves.20`, `.21`, `.22` (540 each) | 2.0 |
| `zin_afrit_mechanic.txt` | `zin_afrit.90` (720), `.91` (540), `.92` (730) | 1.7 |
| `zin_cold.txt` | `zin_cold.31` (365, one modifier) | 1.0 |
| `zin_mistake_mechanic.txt` | `zin_mistake.4` (540, one modifier) | 0.7 |

The per-year figures assume the trigger holds the whole year (365 / MTTH); whether each trigger holds for years was checked only for the Aenor events.
The Leren, East and Elves MTTH triggers were not traced in this audit (unverified).

### Periodic on_actions (pulse-fired events)

43 periodic hooks in `common/on_actions/`: 7 run on every country (`on_monthly` in `zin_aenor_court.txt`, `zin_afrit.txt`, `zin_diplomacy_leagues.txt`, `zin_economy.txt`, `zin_elves.txt`, `zin_sun.txt`, `zin_technologies.txt`), the rest on one tag (`on_monthly_<TAG>` or `on_weekly_ZOL`).
CLAUDE.md rule 8 asks for owner permission before world-iterating hooks; this audit did not find whether that permission was given.
The 45 visible events these pulses reach were traced to their call sites (`guard.mjs`):

- Guarded by a one-time flag set just before the call: 33 (for example `zin_dark.43`, `zin_world.10` to `.12`, `zin_elves.45`, `zin_leren.36`, `zin_mistake.10`).
- Guarded by a cooldown flag: `zin_dark.44` (365 days, `common/scripted_effects/zin_dark.txt:1269`), `zin_dominion.22` (365), `zin_dominion.13` (90 days plus a chance, `zin_dominion_pulse.txt:299`), `zin_dominion.25` (365 plus a chance), `zin_holds.3` (365, `zin_long_ice.txt:402`), `zin_holds.4` (240 plus a chance).
- No guard seen within 16 lines of the call (`zin_dark.72`, `zin_dominion.11`, `.28`, `zin_mistake.6`, `.20`, `.24`, `.25`): each sits inside a branch that sets a one-time flag further up (checked by reading `zin_dominion.txt:585-606`, `zin_mistake.txt:60-84` and `735-752`); they fire once per story beat.
- `zin_mistake.2` "Tales of Black Ships" is a chance roll (30 % base, `zin_mistake.txt:629`) on a random coastal country after an island wakes; how often islands wake was not traced.

The pulse chains therefore do not reproduce the Aenor fault; the `zin_dominion.13` 90-day cooldown is the shortest repeat found.
No `random_events` list exists in `common/on_actions/`.

### Repeatable decisions that fire events

543 decisions in 97 categories, 3 missions, 12 `fire_only_once`.
109 repeatable non-mission decisions fire an event; 37 of them are targeted (the event goes to another country).
44 of the 109 have no `days_re_enable`, so by the offline wiki (`hoi4_wiki/decision_modding.md:390`) they reappear the next day unless their `visible`/`available` blocks hide them; those blocks were not checked one by one (list in `dec_noreenable.txt` in the scratch folder).
Short cooldowns on targeted decisions that interrupt another player: `zin_afrit_hear_confession` 30 days, `zin_watch_offer_tidings` 30, `zin_watch_sell_lie` 30, `zin_dominion_nether_gate` 60, `zin_watch_ask_ransom` 60, `zin_watch_rescue` 60, and 90 days for `zin_fall_crown_for_calm`, `zin_afrit_call_debt`, `zin_light_offer_lamp`, `zin_east_rally_free_crowns`, `zin_einar_enforce_peace`, `zin_einar_call_stranded`, `zin_watch_hold_him`.
- One line: audit the 44 decisions without `days_re_enable` and the AI weights of the short-cooldown targeted ones.

## 3. Umbravel

- Tag ZOL, `history/countries/ZOL - Umbravel.txt`; leader Kusven (`recruit_character = zin_kusven`, named portrait `GFX_zin_portrait_zin_kusven`), ideology `communism` (Shadow), no elections.
- Ideas at start: only `limited_conscription civilian_economy export_focus` in history (line 5); the spirits `zin_zol_the_dormancy` and `zin_zol_without_a_body` are added by the mechanic (`docs/specs/04_mechanics/zols_mistake.md` section 1), not in history.
- Land: 119 states (the spec says 104), total population 20,000 (sum of `manpower =` in `history/states/`), 99 of them at 10; the capital 134 holds 4,990 (`history/states/134-odolr.txt:4`).
- Army: no division and no template (`history/units/ZOL_world.txt`: "0 division(s), 3 ship(s)"), three corsair ships.
- Focus tree: `zin_zol` (`common/national_focus/zin_zol.txt`), 97 focuses, 26 `available` blocks, none with a tooltip.
- 33 `zin_zol_*` ideas (for example `zin_zol_great_host`, `zin_zol_the_dead_endure`, `zin_zol_death_marches`).
- Existing death mechanic: `zin_zol_return_the_fallen` (`common/scripted_effects/zin_mistake.txt:559`) returns manpower and deathless bonds only for casualties that Zol's enemies inflicted on Zol (`casualties_inflicted_by`), in 0.05 k steps, base rate 0.60; nothing counts deaths elsewhere in the world.
- Hosts are raised by decision and `create_unit` (`zin_mistake.txt:463`), template "The Deathless Host"; manpower starts at 0 by spec and grows only after the rising (`zin_zol_presence`, `weekly_manpower` = 0.5 × power).
- `zin_war_feed_deathless`, the monthly bond feed the spec relies on, is an empty pending stand-in (`common/scripted_effects/zz_zin_pending_effects.txt`), called from `zin_mistake.txt:403` and `zin_zol.txt:1173`, `:1314`: Zol's monthly bonds do nothing today.

The owner wants the opposite of the current start: a large starting army, little ordinary manpower, and manpower from deaths across the world.

Engine hooks that could count deaths (vanilla 1.19.5 documentation; no mechanic designed here):

- Trigger `casualties` and `casualties_k`, country scope: "the amount of casualties a country has suffered in all of it's wars" (`documentation/triggers_documentation.md:2060-2091`); also readable as dynamic variables (`documentation/dynamic_variables_documentation.md:183-189`), so a monthly loop from Zol's own hook could sum `casualties_k` over every country at war.
- Trigger `casualties_inflicted_by = { opponent = <tag> thousands > N }` (`triggers_documentation.md:2069-2083`), already used by Zol.
- Trigger and variable `has_casualties_war_support` (`triggers_documentation.md:3390`, `dynamic_variables_documentation.md:405`).
- Modifier `casualty_trickleback` (`documentation/modifiers_documentation.md:2157`), which returns a share of a country's own casualties as manpower.
- on_actions: `on_army_leader_won_combat` and `on_army_leader_lost_combat` (vanilla `common/on_actions/00_on_actions.txt:5650`, `:5670`; offline wiki `hoi4_wiki/on_actions.md:568-569`), `on_pride_of_the_fleet_sunk` (wiki line 589), the ace deaths (`on_ace_killed`, wiki 671-676), `on_capitulation`, `on_annex`, `on_nuke_drop`.
- The engine has no on_action per division destroyed or per battalion killed (none found in the vanilla on_actions or the wiki table).
Whether `casualties` counts attrition and disbanded units was not verified.
- One line: design the souls mechanic on a monthly ZOL hook summing `casualties_k` deltas worldwide, with a starting host and `zin_war_feed_deathless` implemented.

## 4. Wars at the start

- No war exists in the first bookmark (`common/bookmarks/world.txt`, the only bookmark, date 1748.3.1.12): no `declare_war_on` or `create_wargoal` in `history/countries/`; the 29 `declare_war_on` sites in `common/scripted_effects/` and 8 in `events/` are story effects (Aenor's fall, Afrit's return, Volgan, the East's rift, the West's crossing, Zol, the holds, the Oak lamp war, Lorien's ride).
- This is by design of an older owner ruling: `docs/specs/02_lore/01_start_situation.md:53` "No great war. No country is at war on 1 Thaw 4A 1748", recorded as E (owner, 18 October 2026) at line 32, and line 180 "Goldoroth and Dondor are in an armed peace, not a war". Every country except six starts with `zin_world_long_peace` (line 317). The brief overrides this.
- The owner expects: Goldoroth at war, and minor wars in the West and East Lands.
- Rivalries the start spec already names (`01_start_situation.md:233-238`, 128, 137, 154, 163, 208): Goldoroth against Dondor and the Hearth-Iron with Belonton (`border_raids`, −40); Gunwaith against Girdon after fifty years of war, Truce of the Grey Ford of 4A 1745; Noris against Stabilo (`caravan_rivalry`, caravan roads, border incidents); Coldor against Isengard (`cold_rivalry`); Herrodon against Andos Enda (`old_rivalry`); Mirolon against Volgan; the Cursed Lands and the Bloody Forest as hostile enclaves raiding Aenor; the West's grudge against Aenor's tariffs; the North Lands against the Treaty of the Narrow Strait.
- The relations table is mostly not in the game: only `zin_opinion_cold_rivalry` is applied (`common/scripted_effects/zin_cold.txt:832-833`); `zin_opinion_caravan_rivalry` is defined (`common/opinion_modifiers/00_zin_opinion_modifiers.txt:107`) but never added; no `set_truce` exists anywhere (the spec's Grey Ford truce); the spec's `common/on_actions/zin_start_situation.txt` and `tools/content/data/start_situation.json` do not exist (searched by name and by modifier key; a meta-effect write could hide a use, unverified).
- One line: turn the Goldoroth–Dondor, Gunwaith–Girdon and Noris–Stabilo rivalries into small opening wars with a reason each.

## 5. Claims, cores and releasables

- 2,620 states; 312 realm history files (313 entries counting `.gitkeep`); 303 own land at the start.
- Cores: 24 states have no core at all, 9 have more than one core, 30 are owned by a realm without a core there.
- Claims: 69 states carry one claim each, held by 16 realms: LER 20, ERO 16, ARO 5, IFO 4, LEI 4, KIL 3, KIN 2, AEN 2, SUL 2, DNL 2, BRR 2, HNH 2, HRR 2, TLS 1, KON 1, LCC 1.
- 15 tags hold a core on a state they do not own: DOL 7, MUS 5, HRA 4, BLO 4, LER 2, DRN 2, AEN 2, LEI 2, ARO 2, ERO 2, UNS 1, ISD 1, FOT 1, IFO 1, CUR 1.
- Landless at the start: 9 tags (ARO, DOL, DRN, ERO, HRA, IFO, ISD, LEI, MUS), all with cores, so all releasable; `tools/content/data/world/landless_at_start.json` explains LEI, ARO, IFO, ERO (K143, K162: members inside Aenor released in its fall).
- `tools/content/data/world/former_states.json` is not a releasable list: it holds per-realm counts of the retired 1,332-state map (155 realm keys) for the roster loader.
- `tools/content/data/world/aenor_fall_realms.json` lists the 59 small realms of Aenor's fall (40 released "middle", 19 at the "end"), by number and state only: none has a tag, a history file or a core in game; the build plans are queued (`docs/plans/aenor_fall/k162_tranche_plan.md:5`, `k180_tranche_plan.md:3`: "no tranche starts before the interface and the map are through").

### Aenor's states (124)

Every Aenor state carries the core AEN except: 656 (core IFO only), 744 and 745 (LEI), 891 and 892 (ARO), 938 and 939 (ERO), and 944 and 945 (no core at all).
Claims on Aenor states: ERO 16 (Western Middle Lands 10, 11-15, 17-20, 23-25, 27), ARO 5 (651, 652, 895, 897, 2581), IFO 4 (655, 857, 875, 2570), LEI 4 (707, 746, 751, 2579), KIL 3 (887, 888, 2593), TLS 1 (1135), KON 1 (890).
So Aenor's internal diversity is five member realms in its west (Leimon, Arcedor, Infous, Eronola, plus the Konori claim); the old kingdoms the brief asks for do not exist as tags or cores.
17 Aenor states are named `AGENT_STATE` (241, 449, 2567, 2568, 2570, 2573, 2579, 2581, 2582, 2591, 2593, 2594, 2603, 2606, 2607, 2609, 2615) and most others are numbered geography ("Central Middle Lands 49" to "65", "Western Middle Lands 2" to "27"): file names in `history/states/`, a matter for the map and names audits.

### Independence and civil-war mechanics

- `start_civil_war`: 29 calls (22 in `common/scripted_effects/zin_aenor_court.txt`, 4 in `zin_realm_life.txt`, 2 in `common/operations/zin_operations.txt`, 1 in `common/decisions/zin_afrit.txt`).
- `release`: 11 calls (`zin_long_ice` decisions and effect 3, `zin_coldor` tree 3, `zin_afrit.txt` 2, `zin_realm_life.txt` 1, `zin_shared_lone_powers.txt` 1, `zin_kinds_a.txt` 1); `release_puppet` 1; `set_autonomy` 47.
- Distinct systems: Aenor's Thirty Days succession war and risings (`zin_aenor_court`), the realm-life civil wars (`zin_realm_life`), the free holds of Coldor (`zin_long_ice`), Afrit's revolt; no general independence-movement system for occupied or cored land.
- One line: generate old-kingdom tags, cores and claims for Aenor from a history table, then the fall's 59 realms from it.

## 6. Focus trees

- 137 focus trees in 138 files, 6,552 focuses, plus 12 inert `shared_focus` stubs in `common/national_focus/zz_zin_bridge_focuses.txt` named after vanilla focuses (`CHL_...`, `USA_america_first`, `SPA_a_great_spain`) marked "bridge: remove in stage 3".
- 13 major trees (82 to 133 focuses: Coldor 133, Aenor 130, Lerendor 127, Magical Forest 121, Gunwaith 117, Goldoroth 116, Worshipdom 116, Volgan 114, Noris 112, Stabilo 111, Zol 97, Mirolon 83, Gala 82).
- 73 regional trees for one realm each (30 to 50 focuses).
- 50 shared trees for peoples or regions (42 to 70 focuses), used by 1 to 14 realms; 6 of them serve a single realm.
- One default tree `zin_long_peace_tree` (6 focuses, `zin_interim_default.txt`); every realm has a non-default tree.
- 86 realms have a tree of their own; 226 realms use a shared tree.
- 19 regional trees copy whole blocks from `shared_east_lands`, `shared_lands_of_the_sun` and `shared_islands_of_the_south` (`"from"` entries in 19 `docs/design/focus/regional_*.json`, for example `regional_nara.json`, `regional_elvana.json`, `regional_alerhia.json`), expanded by `expandCopies` in `tools/content/lib/focus_model.mjs`.

### Do unavailable focuses explain themselves

1,646 focuses have an `available` block; 262 (16 %) wrap it in `custom_trigger_tooltip`, all in 25 later shared trees (for example `zin_shared_ulazek` 14 of 14).
All 13 major trees and all 73 regional trees have no tooltip in any `available` block.
711 `available` blocks test a raw flag outside a tooltip (heuristic count) and 226 test a raw variable; of the 123 distinct flags tested, 114 have no localisation key, so the player sees the identifier (CLAUDE.md section 2 rule 7), for example `zin_golden_king_dead`, `zin_war_of_last_crowns`, `zin_einar_named`, `zin_lost_cause_old_line`, `zin_western_crossing`.

Sample of three:

- Aenor (`zin_aenor.txt`): 50 `available` blocks, 0 tooltips; line 78 `NOT = { zin_aenor_council_dominant = yes }` (an unlocalised scripted trigger that expands to a variable test), line 352 `check_variable = { zin_court_corruption < 51 }` (raw variable name), line 741 `has_global_flag = zin_golden_king_dead` / `zin_war_of_last_crowns` (no localisation keys).
- Dondor (`zin_regional_dondor.txt`): 15 blocks, 0 tooltips; lines 401-404 `country_exists = BLN` and `zin_regional_dondor_belonton_in_accord = yes`, an unlocalised scripted trigger (`common/scripted_triggers/zin_regional_dondor.txt:2`).
- Ulazek (`zin_shared_ulazek.txt`): 14 blocks, 14 tooltips; line 357 `custom_trigger_tooltip = { tooltip = zin_kind_ulazek_tip_cords_30 ... }`: the pattern the owner asks for.
The colour difference between available and unavailable focuses is an interface matter (section 11 of the brief), not checked here.
- One line: make the focus compiler wrap every `available` condition in a localised `custom_trigger_tooltip`, as the later shared trees already do.

## 7. Decisions, ideas, technologies, units

| System | Count | Generic share |
| --- | --- | --- |
| Events | 1,648 (1,621 triggered only) | 769 event pictures are one of five generic ones (`GFX_zin_evt_generic_court` 273, `_wilds` 181, `_peace` 109, `_war` 104, `_sea` 97), plus 37 generic news pictures |
| Decisions | 543 in 97 categories in 30 files | 215 (40 %) are per-people decisions in `zin_kinds_a.txt` (90), `zin_kinds_b.txt` (72), `zin_kinds_c.txt` (53) |
| Ideas | about 2,384 (heuristic) in 170 files | 708 `zin_regional_*` and 670 `zin_shared_*` tree spirits, 124 `zin_culture_*`, 73 `zin_faith_*`, 17 `zin_econ_*`; mechanic ideas for the major realms 10 to 56 each |
| Technologies | 292 in 10 files | shared by all realms, filtered by people and way of life |
| Sub-units | 85 in 13 files | 5 realms have a sub-unit or equipment restricted by tag (heuristic: `tag =` in unit files; PUV 12, NEZ, DLN, KHO 2 each) |

Whether a tree's spirits are written for the realm or filled from templates was not judged one by one.

### Placeholders and stand-ins

- `tools/content/data/pending_names.json` writes inert stand-ins: 5 empty scripted effects (`common/scripted_effects/zz_zin_pending_effects.txt`), 3 always-false triggers, 5 never-allowed hidden ideas, 4 opinion modifiers.
  - `zin_lost_cause_add_strength` is empty and called 35 times, `zin_politics_add_drift` 12, `zin_politics_set_stance` 14, `zin_war_feed_deathless` 3, `zin_diplo_grant_cb` 2.
  - `zin_people_includes_goblins` and `zin_people_includes_ogres` are `always = no` and tested by the Dark Lands trees (2 uses each); `zin_einar_known_by_name` is `always = no` (1 use).
  - `zin_elves_the_old_refusal` and `zin_west_old_claims` are referenced (3 and 2 uses) but can never be added.
- `[TODO]` strings: 30 lines in 10 non-English replace files (`localisation/replace/00_zin_en_replace_00_zin_leagues_l_*.yml`, for example `DIPLOMACY_CANCEL_EQUIPMENT_PURCHASE_TITLE`); English is clean.
- 232 lines with TODO/FIXME in 60 files, mostly vanilla comments in copied interface files (for example `text = "Contract efficiency: TODO"`, `quadTextureSprite = "GFX_zin_navres_details" # <- TODO: Make art`); `interface/countryofficercorpview.gui` shows `text = "Name PlaceHolder"`.
- `GFX_focus_zin_men` used 15 times as a stand-in icon.
- Localisation key style: many keys still use `:0` (for example `zin_aenor.10.t:0`), against CLAUDE.md section 2 rule 5.

### `hoi4.mod_health` (engine check, localisation, last error.log)

6 kinds of problem, 248 findings; the localisation audit found 0 missing keys.

- 7 `error.log` lines "adding an archetype equipment without equipment existing in country" (for example `common/national_focus/zin_shared_zhavesh.txt:106`, `zin_shared_orc_warbands.txt:466`); the age of that log was not checked.
- 2 `add_building_construction Incorrect province: 0` (`zin_shared_baazir.txt:833`, `zin_shared_lone_powers.txt:466`).
- 2 `replace_path` folders that load empty (`common/doctrines/subdoctrines/special_forces`, `map/supplyareas`).
- 176 overridden files that drop vanilla definitions (for example landmark buildings).
- 24 events that reuse one localisation key for the description and an option (for example `zin_goldoroth.2.d`).
- 37 flags checked but never set (for example character flags `zin_aenor_camp_court` and `zin_aenor_camp_faithful`, `common/scripted_effects/zin_aenor_court.txt:1306`, `:1397`), so those checks are always false.

### Documented as done, missing in game

- The start relations table, the Grey Ford truce, `start_situation.json` and `zin_start_situation.txt` (section 4).
- The monthly deathless bond feed (`zin_war_feed_deathless`, section 3).
- Umbravel's state count: spec 104, game 119.
- The 59 fall realms of Aenor are design only (section 5); this matches their queued status and is not claimed as done.

## 8. Realm depth

312 realms (heuristic scoring in `depth.mjs`; "bespoke event" counts events whose trigger names the tag or that an effect sends to the tag directly).

- Own focus tree: 86; shared tree only: 226.
- At least one bespoke event: 111; five or more: 35; none: 201.
- Leader with a portrait of their own: 159; leader with a pooled culture portrait only (for example Lerendor's ruler `GFX_zin_portrait_men_leren_sea_kings_male_1`, `common/characters/zin_realm_characters.txt:25599`): 153.
- Advisors: 308 realms have at least one, but most are generated councillors and commanders (`zin_cmd_army_<realm>`, `zin_cmd_navy_<realm>` and the like).
- Unique units: 5 realms.
- Starting army: 302 realms have at least one division, but 182 have two or fewer; 6 have more than 20 (PUV 40, AEN 36, NAA, OLE, PLO 23, KON 22).

The 20 best developed (tree focuses, bespoke events, divisions): Aenor (130, 36, 36), Puvulan/Volgan (114, 10, 40, 12 unique unit lines), Lerendor (127, 26, 16), Goldoroth (116, 14, 14), Coldor (133, 13, 16), Noris (112, 12, 14), Magical Forest (121, 10, 12), Mirolon (83, 18, 10), Stabilo (111, 11, 12), Gunwaith (file name "GNW - Gunwyn", 117, 13, 8), Gala (82, 11, 4), Worshipdom (116, 4, 1), Dondor (49, 9, 10), Naamis (41, 3, 23), Olen (32, 4, 23), Plutondo (41, 2, 23), Konori (31, 3, 22), Nezer (32, 4, 4), Dolon (30, 3, 4), Khorvrath (30, 3, 4).

39 realms have almost nothing (shared tree, fewer than two bespoke events, pooled portrait, no unique unit, fewer than three divisions): KVI Kvittumm, FOT Fotan, LUV Luv-zhise, WER Werlendor, BRT Britadon, BUN Burnikit, HEO Heodwa Lands, HLD Holdon, KRS Kersian, MOS Mostok, OLO Olodor, SMP Sempos, WIL Wild Lands, WND Windy Lands, XIS Xison, DNL Dunelaeth, DOL Dolpar, ELL Eldalaeth, GLT Glitritik, HOO Hoorunoron, IGA Igara, IHU Ihuy, KVT Kvitloch, LBH Lebsahia, LNW Luniwelo, LVF Living Forest, NMR Naelmora, NRV Nerivaellora, NTL Naitalor, OMR Omar, PLT Poloto, POT Portogalor, RIX Rikskrit, TES Teste, VDN Vardorn, VES Veshazel, YAV Yavieth, ZRG Zarghoroth, GOF God Forest.
- One line: give every realm a minimum package (own reason to exist, a few events, a named leader); for the 39, decide which deserve to exist (brief section 13).

## 9. Other findings of the same kinds

- Seven world-iterating monthly hooks exist without a recorded permission (section 2).
- The court events give hidden-variable changes through `custom_effect_tooltip` and `hidden_effect`, so a player cannot see the court's state behind the 14 to 20 pop-ups a year.
- The mod's own acceptance criteria for Umbravel say the one-year Linux run must show no `error.log` line from `zin_mistake` files (`docs/specs/04_mechanics/zols_mistake.md:526`); no record of that run was found in this audit (not searched beyond the spec).
- 88 specs under `docs/specs/` carry "**Status:** Ready"; 7 documents under `docs/` say in words that something was "not tested in game" or "not verified in game"; their in-game acceptance lists were not cross-checked against run logs.
- The spec `zols_mistake.md` still describes stand-ins ("until the warfare spec ships its units, the template uses 10 vanilla `infantry` battalions"); which of these were replaced was checked only for the bond feed.

## Systemic causes

| Class of fault | Responsible generator or table |
| --- | --- |
| Guns at the start | `tools/content/data/world/roster.json` field `gunpowder`; `tools/content/modules/countries.mjs` (flag and starting techs); `tools/content/modules/forces.mjs` and `tools/content/data/forces_ai.json` (templates and stockpiles); `tools/content/data/technologies_warfare.json` group `powder`; `warfare_equipment.json`; owner decision K19 and Canon Policy line 68 |
| Repeating court events | `tools/content/modules/mech_aenor.mjs` (MTTH events without seen or cooldown flags); its spec `docs/specs/04_mechanics/aenor_court_and_succession.md` |
| Decisions that reappear next day | the decision writers that omit `days_re_enable` (`common/decisions/zin_deep_past.txt` and others, generated per mechanic module) |
| Umbravel empty at start | `tools/content/modules/forces.mjs` (0 divisions by R3 of the start spec), the mechanic spec `zols_mistake.md` section 1, the map's population step; `pending_names.json` (`zin_war_feed_deathless`) |
| No starting wars | `docs/specs/02_lore/01_start_situation.md` rule 3 (owner E of 18 October 2026); the unbuilt start-situation module (`start_situation.json`, `zin_start_situation.txt`) |
| Few claims, cores, releasables | `tools/migrations/roster_state_assignment.mjs` with `landless_at_start.json`; `aenor_fall_realms.json` has no tags yet; no old-kingdom table |
| Unexplained unavailable focuses | `tools/content/modules/focus_compiler.mjs` and the focus design JSON in `docs/design/focus/` (only the later shared trees author tooltips) |
| Generic depth for most realms | the shared-tree families and `zin_kinds_*` decisions, culture portrait pools, generated councillors (`zin_realm_characters.txt` from `countries.mjs`), five generic event pictures |
| Stand-ins that do nothing | `tools/content/data/pending_names.json` and `tools/content/modules/pending_names.mjs` |
| Vanilla remnants | the vanilla removal bridges (`zz_zin_bridge_focuses.txt`), copied interface files with vanilla TODO comments, `replace_path` and overridden files flagged by `hoi4.mod_health` |

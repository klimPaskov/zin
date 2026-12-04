# The Steward's Counsel: research notes

**Status:** evidence for [the spec](../../specs/04_mechanics/tutorial.md), gathered 13 November 2026 against the installed game 1.19.4.2 and the offline wiki. **Disposition:** promoted to the spec where it supports a design claim; kept here as the source list.

## The game's own tutorial

- `tutorial/tutorial.txt` in the installed game (12,072 bytes) holds 15 `tutorial = { window = "tutorial_screen_N" ... }` blocks and about 30 `hint = { ... }` blocks.
- Step keys seen in the tutorial blocks: `use_mil_fac`, `use_civ_fac`, `use_nav_dock`, `has_set_nat_focus`, `is_queue_div`, `is_researching_tech`, `move_camera_to`, `select_all_divs_in`, `command_group`, `frontline`, `offensive_order`, `airbase`, `airwings_assigned`, `airwings_missions`, `default_mapmode`, `command_group_selected`, `commander`, `battleplan_executed`, `unpaused`, `surrender`, `annex`, `troops_in_port`, `troops_in_transit`; each takes a `textbox` and often a `state`, `target` or `units`.
- Other tutorial keys: `text`, `state`, `highlight_states_trigger`, `highlight_provinces`, `direction_pointer`, `show_in_window`, `show_objects_in_window`, `show_object_if_visible`, `open_hint = { hint button }`.
- Hint keys: `window`, `open_on_window`, `open_on_object_shown`, `show_in_window`, `show_objects_in_window`, `open_hint = { hint button use_hint_position }`, `has_exp`.
- The script is written for Italy: state 550 is Eritrea and the targets are Ethiopia; `history/units/ITA_1936*.txt`, `common/national_focus/ethiopia.txt`, `common/on_actions/08_bba_on_actions.txt` and `events/BBA_ItaloEthiopianWar.txt` test `is_tutorial`.
- `interface/tutorialscreen.gui` (5,010 lines) defines the tutorial and hint windows; `interface/tutorialscreen.gfx` holds their sprites, among them `GFX_tut_button_glow`, `GFX_hint_bg`, `GFX_tutorial_bg`, `GFX_hint_button`, and buttons for an outside wiki and video site.
- Glow objects for hints live inside the real windows' files: `countryconstructionsview.gui`, `countryproductionlineview.gui`, `countrydeploymentview.gui`, `countrytechtreeview.gui`, `nationalfocusview.gui`, `countrypoliticsview.gui`, `mapmodes_interface.gui`, `battleplantools.gui`, `leadergroups.gui`, `unitview.gui`, `peaceconferencewindow.gui`, `alerts.gui`, `armytraittreewindow.gui`, `countrydoctrinetreeview.gui`.
- The main menu's button is `sp_tutorial_button` in `interface/frontendmainview.gui` with the text key `FE_TUTORIAL`; `menubar.gui` and `ingamemenu.gui` carry a `tutorial_icon`.
- Defines: only the four `BORDER_COLOR_TUTORIAL_HIGHLIGHT_*` graphics values name the tutorial; no define names its country or bookmark.
- The trigger `is_tutorial` exists (installed `documentation/triggers_documentation.md`).
- The offline wiki (`hoi4_wiki/troubleshooting.md`) lists `tutorial/tutorial.txt` among files that crash the game when they name a state that does not exist.

## What ZIN ships today

- `tutorial/tutorial.txt` is `tutorial = { }`, written by `tools/content/modules/vanilla_removal.mjs` because the vanilla file names a state that is a different state in Aoaz.
- `tools/content/modules/ui_frontend.mjs` hides `sp_tutorial_button`; `tools/content/lib/ui_plan.mjs` marks `tutorialscreen.gui` hidden.
- `tools/content/lib/tech_tree_gui.mjs` keeps the tutorial highlight objects of the technology folders it keeps.
- ZIN's scripted GUIs: 10 files; `zin_aoaz_bar` uses `parent_window_token = top_bar`, two use `politics_tab`.
- ZIN's startup block already walks human players once: `common/on_actions/zin_startup.txt`, `every_country = { limit = { is_ai = no } zin_aoaz_bar_refresh = yes }`.
- ZIN's own game rules: `common/game_rules/zin_*.txt` (six files).
- Achievements: none can fire (`docs/specs/07_interface/06_career_honours.md`, section 4).

## What a mod can build beside it

- Scripted GUI parents: `parent_window_token` with the 30 tokens listed in the spec, and `parent_window_name` for a named container, with `_instance` for nested ones (offline wiki `scripted_gui_modding.md`, which cites `common/scripted_guis/_documentation.md`; no vanilla scripted GUI sets a parent key).
- Scripted GUI contexts: nine, among them `player_context`, `selected_state_context`, `decision_category` and `national_focus_context`.
- Missions: `days_mission_timeout`, `timeout_effect`, `is_good`, `selectable_mission`, `highlight_states` with `highlight_state_targets` (offline wiki `decision_modding.md`).
- `on_startup` has no default scope and does not run on load (offline wiki `on_actions.md`).
- No effect or trigger for pause or game speed was found in the offline wiki's effect and trigger pages.
- Reference mods, for structure only: Kaiserreich limits player-only work in its on-action files with `is_ai = no` (`common/on_actions/00_on_actions_global.txt` and regional files); the files were read for that pattern alone. Nothing was copied.

## Triggers checked in the installed documentation

Present: `has_completed_focus`, `focus_progress`, `is_researching_technology`, `has_tech`, `num_of_civilian_factories_available_for_projects`, `num_of_military_factories`, `num_of_naval_factories`, `num_of_factories`, `has_army_size`, `num_divisions`, `has_template`, `has_equipment`, `amount_research_slots`, `has_idea`, `has_political_power`, `has_stability`, `has_war_support`, `command_power`, `has_army_experience`, `has_manpower`, `has_army_manpower`, `has_war`, `has_defensive_war`, `surrender_progress`, `has_capitulated`, `is_in_faction`, `is_subject`, `is_puppet_of`, `num_subjects`, `has_opinion`, `has_guaranteed`, `has_non_aggression_pact_with`, `has_military_access_to`, `gives_military_access_to`, `has_navy_size`, `has_deployed_air_force_size`, `has_decision`, `has_active_mission`, `has_intelligence_agency`, `num_of_operatives`, `network_strength`, `has_done_agency_upgrade`, `has_resources_amount`, `has_built`, `ic_ratio`, `free_building_slots`, `divisions_in_state`, `any_army_leader`, `has_unit_leader`, `has_game_rule`, `has_dlc`, `is_ai`, `is_tutorial`, `is_historical_focus_on`.

Not found under these names: `has_trade`, `has_advisor`, `has_convoys`, `has_supply`.

## What a new ZIN player must learn, and where it is written

| System | Written in | Hard for a newcomer |
| --- | --- | --- |
| Time, the date, the Reckoning calendar | `docs/specs/00_foundation/01_start_and_calendar.md`, `docs/design/calendar_localisation.md` | low |
| Peoples and the four stances | `00_foundation/03_peoples.md`, `00_foundation/02_ideologies_and_politics.md` | medium |
| Focuses | `docs/specs/05_focus_trees/` | low |
| Research and the craft trees | `03_gameplay/07_industry_and_electronics_techs.md`, `09_naval_air_doctrines.md` | medium |
| Building and production | `03_gameplay/02_economy.md` | medium |
| Mustering, templates, armies, orders, supply | `03_gameplay/01_warfare.md` | high |
| Ships, fleets and the sky arm | `03_gameplay/09_naval_air_doctrines.md` | high |
| Trade | `03_gameplay/02_economy.md` | medium |
| Laws, counsellors, the court | `03_gameplay/08_institutions.md`, `04_mechanics/realm_life.md` | medium |
| Diplomacy, factions, subjects | `03_gameplay/03_diplomacy_and_factions.md` | medium |
| War and peace | `03_gameplay/01_warfare.md`, `03_gameplay/05_world_tension_and_endings.md` | high |
| Aenor's court, the Oath and the union | `04_mechanics/aenor_court_and_succession.md`, K123 | medium |
| The pass, the Wall and the elves | `04_mechanics/elves_wall_and_dragons.md` | medium |
| Overseas holdings and the western crossing | `04_mechanics/overseas_holdings.md`, `04_mechanics/western_crossing.md` | medium |
| Magic by land and the perils | `03_gameplay/04_magic_and_world_systems.md`, `docs/specs/perils_of_aoaz/` | high |
| The Gathering Dark and the endings | `03_gameplay/05_world_tension_and_endings.md` | medium |
| The Chronicle | `07_interface/04_chronicle_codex.md` | low |
| Great moments (super events) | `docs/plans/super_events/`, `interface/zin_super_events.gui` | low |
| Einar's journey and the watch on Einar | `04_mechanics/einar_journey.md`, `04_mechanics/einar_watch.md` (K131, in design) | high |
| The isles of myth | `docs/plans/isles_of_myth/proposal.md` (K127) | medium |
| The holds and the Long Ice | `docs/long_ice_and_holds.md` | medium |
| ZIN's own windows (the Aoaz bar and its panels, the Realm panel, the court and council panels) | `07_interface/01_interface.md`, `07_interface/02_full_ui_reskin.md` | medium |

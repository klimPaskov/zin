# ZIN Windows playtest, night of 27 to 28 November 2026: technical report

Owner answer 236 authorised a Live Tools playtest on the Windows game tonight, and he set it as a technical test only: crashes, interface, AI and performance.
Nothing in the mod's source was changed during the run.
The plan is [plan.md](plan.md); the captures named below are in [screenshots/](screenshots/), the crash records and the folded error logs in [logs/](logs/).

## Summary for the morning

- **ZIN loads and plays on HOI4 1.20.1.0.** Build 36319a6c2 (zin-build's playtest build of 64737bceb) booted, started as Aenor from the selection screen at 1 March 1748, and ran at top speed without hangs.
- **The four opening wars run from the first day with no declaration popups.** Goldoroth–Dondor, Gunwyn–Girdon, Stabilo–Noris and Coldor–Melkgard were all at war on day 1; Aenor was at peace. The AI settled the Grey Ford war itself in July (the Peace Council of Caer-Erg: Gunwyn and Thenon took land, Werlendor was absorbed).
- **The game crashes to desktop between August and October 1748, twice, with the same stack.** The first run crashed at about 9 to 10 October, the retry from a 27 July save at about 19 September. zin-longrun matched the minidump to the known L8 crash (the AI template role pick); 1.20.1 did not fix it.
- **Save and reload keep the state.** A save loaded back with its date, wars and the Grey Ford peace; Aenor's and Gunwyn's variables and flags were identical after a re-save.
- **The interface works throughout; the faults are small.** Every top-bar window opens with ZIN's own art and text. The main faults are listed below with their captures and owner lanes.

## Run configuration

| item | value |
|---|---|
| Game | Hearts of Iron IV 1.20.1.0 "Operation Postern v1.20.1.0.0fd1 (724a)", Steam build 26921304, started with `-debug` and without Steam |
| Mod build | 36319a6c2, applied 01:57 by zin-build ("the playtest build of 64737bceb on 1.20.1": the four opening wars at load, founding dates, defines tranches 1 to 4, own sprites, portrait wiring, 177 achievements, the supply hub without a station model, the newest committed Flags v3 flags); no apply until 06:15 |
| Playset | `mod/zin.mod` only (unchanged); the outer `mod/zin.mod` says `supported_version="1.19.*"`, the mod's `descriptor.mod` says `1.20.*`; the game loaded ZIN anyway |
| Route | HOI4 Live Tools 1.4.0 (Python), test mode, through `driver/ltdrive.py` (not registered in any client) |
| Window | 1920x1080 windowed, UI scale 1 (see "Settings" below) |
| Time | launch 02:13, closed 03:25, files restored 03:25; exclusive heavy slot held 02:12 to 03:25 |
| Realms | Aenor from the selection screen (two starts), Coldor and Noris by console `tag` in the Aenor game, Lerendor from the selection screen |

Settings: the owner's display is 1920x1080, but the game's saved window was 2560x1440, so its top and bottom bars were off-screen and START could not be clicked. The resolution was set to 1920x1080 in the game's Options, the game restarted once, and `settings.txt` was put back byte for byte afterwards.

## What played

| step | result |
|---|---|
| T01 boot to main menu | passed: about 4 minutes, the ZIN menu over the harbour painting, "The Fourth Age of Aoaz, Version 0.1.0" ([01](screenshots/01_main_menu.jpg)) |
| T02 realm selection | passed: nine great realms with portraits and banners, region tabs, Brief History, leader tooltip ([02](screenshots/02_realm_selection.jpg), [03](screenshots/03_selection_lerendor_tooltip.jpg)) |
| T03 setup map and start | passed: date "12:00, 1 Lumae, 1748", "The Fourth Age" ([04](screenshots/04_setup_map_lake_glare.jpg)); loading screen ([34](screenshots/34_loading_screen.jpg)) |
| T03a first tick on 1.20.1.0 | passed, 02:45; reported to the port worker and the lead |
| T04 first frame and top bar | passed with faults below ([06](screenshots/06_first_frame_aenor.jpg), [07](screenshots/07_topbar_left.jpg), [08](screenshots/08_topbar_right.jpg)) |
| T05 opening wars | passed: the four wars true by `has_war_with` on day 1; no declaration popups; the Grey Ford news event fired in March ([14](screenshots/14_news_grey_ford.jpg)) |
| T06 windows | every top-bar window opens: League, Events and Decisions, Court of Whispers, Study, Great Fairs, Commerce, Works, Craft, Raise and Muster, Carriage, Council of Captains, Host, Fleet and Wings overviews, doctrines, state view, pause menu ([23](screenshots/23_doctrines_window.jpg) to [31](screenshots/31_pause_menu.jpg)) |
| T07 focus tree | passed: "The Path of Aenor" opens, The Golden Court started and completed on time with its follow-up event ([12](screenshots/12_focus_tree_aenor.jpg), [13](screenshots/13_focus_started.jpg), [16](screenshots/16_focus_completed.jpg)); Coldor's and Noris's trees open ([20](screenshots/20_coldor_focus_tree.jpg), [22](screenshots/22_noris_focus_tree.jpg)) |
| T08 decisions | window and tooltips work ([10](screenshots/10_decisions_window.jpg)); taking a decision by clicking its row did not work for me (fault F7) |
| T09 events | about a dozen events read and answered: pictures, text and option tooltips all present ([09](screenshots/09_event_joke_at_court.jpg), [15](screenshots/15_event_sermon.jpg)); the peace council report ([17](screenshots/17_peace_council.jpg)) |
| T10 time at speed | 1 March to about 10 October 1748 in about 9 minutes of wall time at speed 5 (about one game day a second with popups answered); memory 3.0 to 4.3 GB; no stalls |
| T11, T12 Coldor and Noris | their windows, politics and trees open; faults F4, F5 below |
| T12a into August | crash 1 at about 9 to 10 October 1748 (C0000005) |
| T13 save and reload | passed (see Crashes) |
| retry from 27 July | crash 2 at about 19 September 1748, the same stack |
| Lerendor start | passed to April; faults F6, F9 |
| T14 close and restore | passed: quit through the game's own menu, files restored |

## Crashes

Both crashes are `EXCEPTION_ACCESS_VIOLATION (C0000005)` at `0x00007FF6D7679C72` in `hoi4.exe`, with identical 19-frame stacks ([logs/crash1_exception.txt](logs/crash1_exception.txt), [logs/crash2_exception.txt](logs/crash2_exception.txt), [logs/crash1_meta.yml](logs/crash1_meta.yml)).

| | crash 1 | crash 2 |
|---|---|---|
| started from | the new game of 1 March 1748, as Aenor | the save `hoi4live_zin_aen_0627` of 27 July 1748 |
| last game date | about 9 to 10 October 1748 (system.log) | about 19 September 1748 (system.log) |
| crash folder | `crashes/hoi4_20261128_030630` | `crashes/hoi4_20261128_031622` |
| copied to | `%LOCALAPPDATA%\zin-playtest\run_20261128\crash1` (with the 12 MB minidump) | `...\crash2` |

zin-longrun matched the minidump to L8, the AI template role pick that crashed the Linux run in August; the date moves with the random state, so every run reaches it somewhere between August and October.
The last mod error before crash 1 (26 September) was `common/national_focus/zin_shared_baazir.txt:833: add_building_construction Incorrect province: 0`; zin-focus is fixing the supply-hub rewards with no province, which are not the likely cause.
Owner lane: zin-longrun (L8), zin-build for the next build.

Save and reload: after loading the 27 July save, the four wars were still running, Werlendor no longer existed (absorbed in the Grey Ford peace), Aenor was at peace, and the date was 27 July 23:00. A save written straight after loading differed from the original only in engine bookkeeping (units' previous province, opinion dates); `countries/AEN/variables`, `countries/AEN/flags` and `countries/GNW/variables` were identical.

## Faults

Each fault has its capture and its likely owner lane. Lines from `error.log` are folded in [logs/error_log_folded.txt](logs/error_log_folded.txt).

| id | fault | evidence | owner |
|---|---|---|---|
| F1 | 12,139 boot lines `map/buildings.txt error at line N: mesh entity doesn't exist: "supply_node"`: the supply hub has no station model (known in this build) | every launch's error.log | zin-build / assets-lead (3D) |
| F2 | `common/achievements/zin_achievements.txt` lines 712 and 732 use `limit` inside an achievement trigger (`all_state = { limit = { zin_is_site_great_wall = yes } ... }` in `zin_ach_the_great_wall_walker`, and the one after it): "Unknown trigger-type: limit", so those achievements cannot be earned as written | error.log at boot | zin-achievements |
| F3 | `Parent window for zin_empty_hosts is not found` and `... zin_empty_fleets ...` after every game start and tag switch (`common/scripted_guis/zin_empty_lists.txt`, `interface/zin_empty_lists.gui`) | error.log | ui-b |
| F4 | Coldor's and Noris's focus icons are round painted medallions with a plaque, while Aenor's are cut-out emblems (K195: one icon style, Aenor's the standard; K152/K156: no round frames) | [20](screenshots/20_coldor_focus_tree.jpg), [22](screenshots/22_noris_focus_tree.jpg) beside [12](screenshots/12_focus_tree_aenor.jpg) | zin-focus / assets-lead |
| F5 | Noris: a large harbour picture (the leader's or a spirit's) overlays the realm flag and the left of the top bar, and a line of grey text ("No fleets yet. Ships come from ...") runs across the bar's values | [21](screenshots/21_noris_overlay_on_flag.jpg) | ui-a |
| F6 | The two value boxes at the top right of the realm panel are empty for Coldor and Noris, and read "0" and "-17" for Lerendor; their tooltips are empty | [18](screenshots/18_coldor_topbar_empty_boxes.jpg), [33](screenshots/33_lerendor_first_frame.jpg) | ui-a |
| F7 | A decision could not be taken by clicking its row or its icon in Events and Decisions (A Feast at Parim, A Triumph in the Gilded Street; Authority 154, cost 25 or 50): the click opens the tooltip or toggles "Notify". It may be that the take button is elsewhere; needs a check by hand | [11](screenshots/11_decision_row_no_take.jpg) | ui-b |
| F8 | "Could not find coloring for character '.'" about every 12 seconds while some window or tooltip was open (13 lines in the first game): a colour code followed by a full stop in some text | error.log | ui-b / text |
| F9 | `Couldnt find texticon: ship_zin_ship_warship_icon_small` and `ship_zin_ship_galley_icon_small` when Lerendor's fleets showed | error.log (final launch) | assets-lead |
| F10 | A bright white glare sits on open water: south of Daldar on the setup map and west of Selen on the load screen | [04](screenshots/04_setup_map_lake_glare.jpg), [35](screenshots/35_load_game_screen.jpg) | zin-world |
| F11 | The doctrines window shows four tall parchment cards (Foot, Siege, Mounted and Kin, Command) with one empty slot each and no text: it looks unfinished | [23](screenshots/23_doctrines_window.jpg) | ui-c |
| F12 | Lerendor starts with manpower "30" in the top bar, falling to 0 by April | [33](screenshots/33_lerendor_first_frame.jpg), [32](screenshots/32_lerendor_sea_panel_event.jpg) | zin-start (needs_user_review: may be intended) |
| F13 | "Custom Game Rules" fills its button edge to edge on the setup screen | [05](screenshots/05_setup_rules_label.jpg) | ui-c |
| F14 | The sea region panel (Leren Sea) and the province panel keep the base game's layout under ZIN's frame | [32](screenshots/32_lerendor_sea_panel_event.jpg), [30](screenshots/30_state_view.jpg) | ui-d (needs_user_review) |
| F15 | The debug tooltip line "debug_event_scopes" shows on the map; it appears only in `-debug` and is not a player fault | Live Tools sweep | none |

Things that looked right: the main menu, the selection screen, the event windows and their pictures, the news windows, the focus-completed card, the peace council report, the pause menu, the state view, and the tooltips of the top bar, the decisions and the event options.

## AI and performance

- The AI fought the four opening wars from the start and made peace in the Grey Ford war by July; Coldor's alerts showed it short of provisions and resources while at war.
- Speed 5 ran about one game day a second on this PC (Ryzen 5 7500F, 32 GB), with popups answered between chunks; no stall or "slow interface" hang was seen, though Noris's map showed the engine's "SLOW INTERFACE" marker once at the right edge ([21](screenshots/21_noris_overlay_on_flag.jpg)).
- The game's working set grew from 3.0 GB in March to about 4.3 GB after loading the July save.
- The run never reached the late months, so the AI's longer behaviour is zin-longrun's to judge.

## Live Tools findings (tool, not mod)

- Live Tools 1.4.0 does not recognise ZIN's custom main menu, window titles or month names ("Lum", "Mael", "Ras"), so `hoi4_launch` timed out at the menu, `hoi4_time`, `hoi4_sweep_loc`, `hoi4_decisions` and `hoi4_shutdown` refused, and time was run with the space key and read by OCR. Clicks, keys, OCR, the console, `hoi4_check_trigger`, `hoi4_save` and `hoi4_save_query` worked. For the port worker.

## Not covered

- Taking a decision (F7), research picks in the Study window (clicking a study slot did not open the arts), and the equipment designers.
- Diplomacy with another realm (a click on a foreign state opened its state view; the diplomacy view was not reached).
- Months after the L8 crash, and the AI's long run.
- Gala, Magical Forest, Worshipdom and the other great realms.

## Restore

- HOI4 quit through its own menu at 03:25; no hoi4 or Steam process remained.
- `settings.txt`, `pdx_settings.txt`, `continue_game.json` and the owner's `autosave.hoi4` (overwritten by the game's monthly autosave during the run) were restored byte for byte from the backup taken at 01:58 (`driver/snapshot.py`); `dlc_load.json` and `launcher-settings.json` (sha256 7dedce6a…f29f6) were never changed.
- The run's two `hoi4live_` saves were moved out of the owner's save folder to `%LOCALAPPDATA%\zin-playtest\run_20261128\saves_own`.
- The exclusive heavy slot and the Live Tools desktop lock were released at 03:25; the coordinator was told at the start and at the end.

## Simplifications

- Coldor and Noris were taken by console `tag` in the Aenor game, not from the selection screen, to save two ten-minute boots.
- Faults were recorded, not fixed (the task: nothing changed in source during the run).

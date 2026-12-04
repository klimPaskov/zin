# ZIN Windows playtest, night of 27 to 28 November 2026: test plan

Authority: owner answer 236 (`docs/specs/owner_answers_20261121.md`): "use the live tools mcp, to see if the mod plays normally", and "Yes, Windows tonight" to a Live Tools playtest on his Windows game tonight. That is the explicit authorisation for `hoi4-debug-playtest` tonight only.
The owner set tonight's run as a technical test only (crashes, interface, AI, performance); his own playtest stream waits until everything is finished.
Scope of this run: observe and record. Nothing in the mod's source is changed during the run; every fault goes to its owner lane through the report (`report.md` in this folder).

## Window and sharing

- The Windows game runs only in the night window: no launch after 06:00, everything closed and restored by 06:15.
- One game on the PC at a time; no Steam process anywhere while HOI4 runs (checked with `tasklist` before launch and by `hoi4_prepare status`).
- The Live Tools port worker (`local_c6a69838-cb8a-4029-ae3f-89c236742e43`) goes first, from 23:00 to about 01:00; the PC is ZIN's from its "PC free" message until 06:00. If the new playtest build is applied by then, the run launches as soon as the PC is free (zin-longrun then skips L8 and its WSL boot); if not, zin-longrun runs L8 first as the fallback's load check, and the run launches on ad8ede914 once that passes, or on the new build if it lands first. No apply lands under a running game. Lead, 01:20: the launch waits for zin-build's "applied" (the apply was refused twice by stray art-record writes and is retried) and 15 minutes of owner idle, at the latest 02:30; if zin-build reports it could not apply, tonight's playtest is skipped.
- The machine slot: `sh /c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh take --exclusive "zin-lane: Windows playtest (Live Tools), playtester session"`, released in an EXIT trap the moment the game is closed.
- The launcher playset and settings are never changed. ZIN was the only enabled mod in `dlc_load.json` at planning time (27 November, 16:10); if it is not at launch time, the run stops and reports.

## Route

- HOI4 Live Tools 1.4.0 (Python package, `%LOCALAPPDATA%\hoi4-live-tools`), not registered in any client: `driver/ltdrive.py` holds one stdio server open in test mode with its own artifacts folder and call log under `%LOCALAPPDATA%\zin-playtest\<run>`.
- The game is launched by `hoi4_launch {"debug": true}` against the owner's normal user folder (it holds `launcher-v2.sqlite` and `dlc_signature`, so the DLC load without Steam; `hoi4_prepare` reports nothing to copy).
- `driver/snapshot.py take` backs up the user-folder files the game itself rewrites (settings.txt, pdx_settings.txt, continue_game.json, the owner's `autosave.hoi4` that a monthly autosave would overwrite) before launch; `restore` puts them back byte for byte after the game is closed. The run's own saves carry the `hoi4live_` prefix and are deleted at the end.
- Logs: `error.log`, `game.log`, `text.log` and any crash folder are copied into the run folder before launch and after each phase; faults are read from the fresh delta (`hoi4_logs since=launch|load|<mark>`).

## Before launch

1. Record the applied build: `git log -1` of the checkout, `.zin-content.json` time and the lead's word on which build was applied last; the game reads the checkout directly, so no lane may apply a build between 02:30 and 06:15 (the lead agreed; zin-build holds applies). zin-build applies tonight's rebuild for 1.20.1.0 and names the commit, then holds every apply until 06:15 and never re-applies once the game is up; if the rebuild is not applied by 02:00, the run tests the build applied now, ad8ede914, which zin-build confirms, but only once zin-longrun's L8 run in WSL on 1.20.1 has confirmed that it loads; with neither in by 02:00, the run waits for whichever comes first and plays until 06:00 as time allows. No WSL game runs while the Windows game is up (one game on the PC): zin-longrun (`local_6c14df63-bcb6-4592-85de-e34922c8fa40`) runs L8 and, time permitting, the playtest build's WSL boot first, and sends "WSL free"; the launch waits for that too. The owner reads the technical report in the morning: crashes, interface faults, AI behaviour and performance, with captures.
2. `hoi4_status {"look": false}`: game not running, playset = ZIN, no lock holder; the install's `launcher-settings.json` has sha256 `7dedce6a2a24527004452877b5f8bf7e43acece5d0f91b21d39eaf074bff29f6` (the file Steam's 27 November update to 1.20.1.0, build 26921304, wrote; `gameDataPath` is the owner's normal folder; the port worker's launches rewrite it and restore it), checked again after the run.
2a. A one-line note to the coordinator (`local_7e8f85c0-92e9-4abc-958a-da1dd935a14d`) at the start and again once everything is restored.
2b. Input: Live Tools 1.4.0 sends scan-code `SendInput` (the game ignores `keybd_event`, as the port worker saw on 1.20) and raises the game window before acting; a "Medals & Ribbons" pop-up may sit on the first main menu.
3. `tasklist` for `steam.exe`, `steamwebhelper.exe`, `hoi4.exe`: none.
4. Snapshot and log copies as above.
5. The owner is not at the PC: input idle (GetLastInputInfo) of at least 15 minutes, checked right before launch, and nothing of his playing in front (coordinator, 27 November evening: no Windows launch before 23:00; the order is zin-build's apply, the port worker's batch if he is idle, then ZIN by about 01:00; a "PC free" sent before 23:00 does not count). The display is 2560x1440.

## Steps

| id | step | what is checked | owner lane of a fault |
|---|---|---|---|
| T01 | `hoi4_launch debug` to the main menu | boot time, MAP_ERROR stop, main menu art and text, the version line, the mod visibly loaded, error.log delta at the menu | zin-build / ui-c |
| T02 | Single Player, New Game, the 1 March 1748 bookmark, the realm row | selection screen layout, realm portraits and flags, region tabs, history text of Aenor | ui-c |
| T03 | select Aenor, the setup map, Start | the date 1 March 1748 shown, Aenor the player, no crash on map load | zin-world |
| T03a | the days tick | first load of ZIN on 1.20.1.0 tonight (L8 never ran): message the port worker and the lead "ZIN loads on 1.20.1.0" | - |
| T04 | the first map frames, paused | the top bar (flag, values, buttons, date and speed row), map look, no vanilla remnants, no pink or missing textures | ui-a, zin-world |
| T05 | the opening wars on day 1 | the four wars (Hearth-Iron, Grey Ford, Seven Wells, Runaways) are running from the start; no war declaration popups or vanilla declaration news; the opening report events `zin_first_wars.1-4` read well | zin-start |
| T06 | every main window opened once (politics, research, production, construction, trade, deployment, logistics, decisions, army/navy/air overview, intelligence, faction, officer corps, diplomacy of a neighbour) | windows open over the map, fit their backgrounds, no cut text, raw keys or `$VAR$`, no missing art; `hoi4_sweep_loc` over the panels | ui-b, ui-d, assets-lead |
| T07 | the focus tree of Aenor | the tree opens, icons drawn, names readable, the three bookmark focuses present, `hoi4_check_focus` on the first focus, start one focus | zin-focus |
| T08 | decisions of Aenor | categories show, costs readable, take one available decision; keep one full-size capture of the decisions window with a category open for the peoples' systems lane (`local_04af527d-cc73-46ee-9a98-5d4fc26bf8fe`) and send it the path | ui-b / zin-start |
| T09 | events | every popup that comes is read (title, text, picture, options) and answered; pictures present, text in ZIN's voice | ui-b, assets-lead |
| T10 | run time: speed 3 to 5 in steps of a month, to about 1 July 1748, saving `hoi4live_zin_aen_0601` | no crash, no event spam, wars progress, focus completes, autosave works; error.log delta per month | all |
| T11 | Coldor (`tag CLD` in test mode, recorded as a tag switch), a month at speed | Coldor's tree, its war (the Runaways) from the attacker's side, its windows | zin-focus, zin-start |
| T12 | Noris (`tag NRS`), a month at speed | the Seven Wells from the defender's side, its tree and windows | zin-focus, zin-start |
| T12a | last, from a `hoi4live_` save of late July: run on into August 1748 | the known crash around August 1748 (owner answer 286: the run goes ahead even if its fix is not in the build): does it happen on Windows, on which date, with which `exception.txt` and last game.log lines; everything else up to it is reported | zin-build |
| T13 | save and reload `hoi4live_zin_aen_0601` (time permitting) | the save loads, the date and player are kept | zin-build |
| T14 | `hoi4_shutdown confirm`, restore, release | the game quits through its menu, files restored, slot released by 06:15 at the latest | - |

The selection screen is used for Aenor (the default realm); Coldor and Noris come by the console `tag` command in the same game, because every fresh start costs about ten minutes of loading. The report says so.
Every fault gets a screenshot (`hoi4_screenshot` full size, kept under `screenshots/`), the step it came from, the error.log lines of that moment and its likely owner lane.

## Stops

- The game crashes twice at the same point, input or capture stops working, the playset is wrong, or a Steam process appears: close the game, restore, release, report.
- 05:45: whatever step is running ends; save, shut down, restore and release so that everything is closed by 06:15.

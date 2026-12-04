# Whole-game long runs

The owner's answer 145 (`docs/specs/owner_answers_20261121.md`) asks for the whole game to run on the historical setting, and once on the non-historical setting to compare, before his livestreamed playtest.
These scripts run ZIN from its start date (1748.3.1) to its end date (1800.1.1, `common/defines/zin_defines.lua`) in observer mode on the isolated Linux game copy of `tools/acceptance`, keep every save, and write a report with tables and maps.
They never touch the Windows game.

| File | Runs on | Does |
| --- | --- | --- |
| `longrun.sh <label> <historical 1\|0>` | Git Bash | The run: takes one heavy slot (`hoi4-factory/scripts/heavy-slot.sh`, never exclusive), prepares the profile, boots the game through `tools/acceptance/drive.sh` (which takes and frees the WSL game lock), runs the console file, polls every minute, captures the screen every `CAPTURE_EVERY` seconds, stops at `STOP_DATE`, on a crash, a hang, `MAX_HOURS` or a `stop` file, then restores the profile and releases the slot in its EXIT trap. Settings are in the script's header. |
| `collect.py prep\|poll\|restore <out>` | WSL | Backs up and sets the profile's `settings.txt` (autosave interval, plain-text saves) and `gameplaysettings.txt` (`historical=1` or `0`), writes the console files; copies each new save out zipped with the `error.log` lines written since the last one and a progress row; puts every profile file back afterwards. |
| `analyze.py summarise\|report\|compare` | Windows Python | Reads the zipped saves with the save inspector's walker (`.claude/skills/hoi4-save-inspection/scripts/save_inspect.py`) and writes `report.md` with decade maps and the first-day wars check (fault L6: each war on or off, the sides in it, who fought, and the access relations Pertolor's passage leaves in the save), or `compare.md` for two runs. Both name the game build of every chunk (`game_version_c<N>.txt`, read by `longrun.sh` from the copy's `launcher-settings.json`), and the compare warns when the two runs are not on one build, because AI defaults change between game releases. |
| `arcs.json` | | The scripted arcs and the flags that mark their start, milestones, endings and failures, read by the report. |

## How a run goes

1. `collect.py prep`: the profile autosaves at `AUTOSAVE` (default `MONTHLY`; the engine's values are `NEVER`, `MONTHLY`, `HALFYEAR`, `YEARLY`) as plain text, and the setup screen's historical box takes `gameplaysettings.txt`'s value, which the save records as `gameplaysettings={ historical=... }`.
2. `drive.sh` syncs the copy from the applied build, boots into the default realm and waits for command files.
3. The one console run (`run zin_longrun.txt`: `observe`, `debug_events`, `gamespeed 5`): the console takes only its first run on this harness, so everything the start needs is in that one file.
4. Every minute `collect.py poll` copies new saves to `saves/<date>.zip`, the `error.log` lines since the last save to `errors/<date>.log`, and writes a progress row (game alive, CPU, memory, the last date in `game.log`).
5. At the end a closing console run is tried (`debug_dumpevents`, `savegame`); whether it took is read from the logs, not assumed.
6. The trap stops the game, restores the profile, resyncs the copy and releases the slot.

Evidence stays outside the repository in `C:\zlongrun\<label>\` (saves, captures, logs); the report goes to `docs/plans/longrun/<label>/`.

## Chunks and memory

One WSL game lock holds one game, so a whole run goes in chunks of `CHUNK_YEARS` game years (default 10, about 15 real hours), each its own slot take (text `zin-lane: long run <label> chunk <n>`, the pool's reserved ZIN slot) with its own exit trap. The first call with a new label starts the run; every later call with the same label resumes from the run's last save: `collect.py prep --resume` unpacks it as `save games/zin_longrun_resume.hoi4`, points `continue_game.json` at it, and drive.sh clicks Single Player and then Continue (`DRIVE_NEW="800 508"`, the column's first tablet), its later setup clicks falling on the bare map. Each chunk keeps its own `drive_c<n>/` (captures, its game.log with that session's event dumps, which start again from zero) and adds a line to `chunks.txt`; saves, errors and progress are shared. A run is finished when `result.txt` says `STOP-DATE-REACHED` or `END-DATE-REACHED`; a later call then refuses.

A chunk runs the game under `MEM_HIGH` (6000M) when the pool's memory line passes right after the take, otherwise under 4500M. It logs the peak resident memory, and ends cleanly (`MEMORY-CEILING`) when the game stays above `MEM_STOP_PCT` (97%) of its ceiling for three polls, so the next chunk resumes from the last monthly save instead of the game paging under the ceiling.

`collect.py prep` and `restore` refuse while any Linux game runs (they rewrite profile files a starting game reads).

```powershell
sh tools/longrun/longrun.sh hist-1 1
```

Run the same line again for each next chunk.

```powershell
python tools/longrun/analyze.py report C:/zlongrun/hist-1 docs/plans/longrun/hist-1
```

```powershell
python tools/longrun/analyze.py compare C:/zlongrun/hist-1 C:/zlongrun/nonhist-1 docs/plans/longrun/compare
```

## What the test run measured (t2-hist, 22 November 2026)

- One game month took 7.5 real minutes at speed 5 in observer mode, saves included: about 79 hours from 1748.3.1 to 1800.1.1. The game's resident memory stood at 4.3 to 4.5 GB under the 4,500 MB ceiling.
- game.log gets a new date only when a script logs (none for an hour), so monthly saves are the run's clock and the hang check rests on them.
- A second console run in one session works: the yearly `debug_dumpevents` and the closing `savegame` both took.
- A text save is about 68 MB (7 MB zipped); a monthly run keeps about 620 of them, and the report reads the January, April, July and October saves plus the first and the last (`LONGRUN_MONTHS`, `all` for every save; one save takes about 35 seconds to read).

## Save and log facts the analyzer relies on

- A war is not a top-level `active_war` block in these saves: each belligerent pair is a `war_relation` in a country's `diplomacy/active_relations` (first, second, start_date, casualties, `first_was_instigator`). The analyzer joins the pairs into wars and finds each side by colouring; a war keeps the name of its earliest pair.
- `debug_dumpevents` prints `<namespace id * 100000 + n> : <count>`, counted since `debug_events`. The namespace id is the namespace's place among the unique `add_namespace` lines of events/*.txt in file-name order, counted from 10 (all 125 ids of the test fit; no other order or offset does).
- The historical setting is recorded in the save as `gameplaysettings={ historical=1 }`.

## Limits

- Observer mode: the wiki's console page warns that `observe` can change how the AI behaves compared with a game where a player holds a realm; a run is one sample, not a distribution.
- A war that starts and ends between two read saves is not seen, and a winner is inferred from the states that changed hands between the saves around its end.
- Event counts per event come from the yearly `debug_dumpevents`; between saves the report has the world's total (`pending_event_counter`). A hidden scheduler that runs once per realm counts each realm.
- Static map data (provinces, states, names, colours) is read from the tree at analysis time, not from the run's build.

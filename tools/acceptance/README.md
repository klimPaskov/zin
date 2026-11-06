# Isolated Linux acceptance harness

ZIN is verified in an isolated Linux copy of Hearts of Iron IV under WSL, behind the shared game lock (`/tmp/hoi4_wsl.lock`). **Never launch, automate or capture the Windows game.** The scripts are private tooling explicitly permitted by `AGENTS.md`; paths in them are this machine's.

| Script | Does |
| --- | --- |
| `zin-live.sh sync` | Copy the live mod into the Linux profile (refuses while a game runs or if a profile file was edited). Other modes: `prepare`, `start`, `capture <name>`, `status`, `stop`. |
| `run.sh <label> <x> <y> [seconds]` | Start the game, open a campaign (portrait `0 0` keeps the bookmark default), unpause at top speed, check it is alive every 30 seconds for `seconds`, capture, stop. Prints `ALIVE-RUNNING` or `DIED-*`. |
| `sweep.sh <label> [x y]` | The capture sweep: start the game and photograph every screen a player sees (main menu, single-player menu, country selection, setup map, the map at three zoom levels, the map modes F1 to F10, every top-bar window by its vanilla shortcut, the focus tree, the pause menu), numbered in sweep order. Every visible change is accepted only on a reviewed sweep next to the owner's reference. Prints `SWEEP-DONE` or `DIED-*`. |
| `drive.sh <dir>` | Step-by-step driving for checks that need eyes on each step, such as a new 3D unit model: boots into the default realm, captures `<dir>/d00.png`, then runs each `<dir>/cmd-N.txt` (xdotool actions, one per line, `sleep S` to wait) and captures `<dir>/dN.png`. Look at every capture before writing the next step: the camera opens in a different place each run, so scripted coordinates miss. The whole session is one WSL call, because the game stops when the call that started it ends. `<dir>/quit` or 45 idle minutes ends it, copies the logs and closes the game and Steam. Prints `DRIVE-END` or `GAME-DIED`. |
| `overlay-build.mjs`, `overlay-sync.sh`, `overlay-run.sh` | Test a staged build and politics plan in the Linux profile without touching the live mod; restore afterwards with `zin-live.sh sync`. Working folders go under `work/` (ignored). |

Rules: the clock must run in every acceptance run (start-only runs missed the flag-sheet crash); phases 1 and 2 run at least 10 minutes, later phases one in-game year; every run copies `error.log`, `text.log` and `game.log` out and checks them against the error budget (`node tools/content/checks/error_budget.mjs <error.log> <text.log> <stage>`).

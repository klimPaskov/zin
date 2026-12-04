# t2-hist: the harness test (22 November 2026)

Historical AI, observer mode, monthly saves, from 1748.3.1 to the stop date 1748.6.1, on the applied build dbb335478 (repository head c6e6ddbcf at the start). The generated report is `report.md` beside this file; evidence stays in `C:\zlongrun\t2-hist\`.

## The harness

- Booted through drive.sh in 27 minutes; the console run took on the first try ("Now observing", "Debugging events", "Game speed set to 5", capture d1), and the clock ran with event windows open (pause_on_popups=no).
- Three monthly autosaves (1748.4.1, 5.1, 6.1) were copied out zipped (68 MB of text, 7 MB zipped each) with their error.log lines; the stop date stopped the run.
- The closing console run took too: `debug_dumpevents` wrote the event counts to game.log and `savegame` wrote a fourth save (1748.6.8). A second console run in one session therefore works on this harness.
- The exit trap stopped the game, restored settings.txt and gameplaysettings.txt, removed the run's saves and console files, resynced the copy ("Synced 19656 managed ZIN files") and released the slot; the WSL game lock was free afterwards.
- Speed: one game month took 7.5 to 7.7 real minutes (4 game days per real minute), saves included. At that pace 1748.3 to 1800.1 is about 79 hours per run, more if the game slows as it grows.
- Memory: the game's resident set stood at 4.3 to 4.5 GB against the 4,500 MB ceiling (ZIN_MEM_HIGH) from the first month.
- game.log gave no new date for over an hour (only scripts write it), so the hang check now rests on monthly saves (AUTOSAVE=MONTHLY, HANG_MIN=60 are the defaults since this test).

## What the saves say (three months)

- Realms with land: 303, then 302 (Werlendor annexed by Gunwyn by 1748.5.1, at the Peace Council of Caer-Erg); 23 subjects.
- The four first-day wars all began on 1748.3.1 and were still on at 1748.6.8: Goldoroth, Brakurg and the Dark Gate against Dondor, Blackton and Belonton; Coldor, Dountumm and Horidor against Melkgard and Portogalor; Stabilo and Drak against Noris, Mostok and Rhumarae; Gunwyn, Pellkith and Thenon against Girdon, Saopon and Werlendor. Only Thenon's divisions saw combat.
- Arcs: Aenor's fall began (stage 1); the Waking counts the dead (82 thousand by June); the Lands of the Sun, the Tritons, the Deep and the Long Ice's oaths started; the historical path tracker stalled on day 2 (fault L1).
- Events: 1,145 firings of 125 events in the three months. The largest are the hidden schedulers `zin_lore.100` (303, once per realm) and `zin_lore.300` (212), then `zin_elves.55` (63) and the first wars' news (`zin_first_wars.5` to `.8`, 28 to 52, one per receiving realm). No event fired beyond its design in this span.
- error.log: 70 lines in the session: 41 dropped AI commands, 14 `zin_is_site_parim` scope errors (L2), 11 missing ship entities (L3), one Zhavesh focus stockpile line (L4), one duplicate supply node.

The faults are in `../faults.md`.

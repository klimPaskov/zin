# L6: can the four first-day wars be fought by land? (23 November 2026)

The t2-hist run (build dbb335478, the old roster) saw no fighting in three months but Thenon's: on that map Dondor and Melkgard had no land border with any belligerent. This note re-checks the four wars on the accepted ownership (roster v2 pass 13e, owner answer 158, through `tools/world/current_world.py`) with the wars' roster v2 sides (`tools/migrations/roster_v2_first_wars.mjs`). `first_war_borders.py` beside this note computes the borders and draws the pictures (red attackers, blue defenders, gold the realms between); `borders.json` holds the numbers.

| War | Sides (v2) | Land borders between the sides | Verdict |
| --- | --- | --- | --- |
| The Hearth-Iron | Goldoroth, Doldes, Brakurg against Dondor, Belonton, Blackton, the Urdung | Doldes and Dondor; Goldoroth and Belonton; Goldoroth and the Urdung; Brakurg and Belonton; Doldes and Belonton. The two leaders do not meet: Goldoroth reaches Dondor through Doldes. | Can be fought. (`hearth_iron.jpg`: Dondor's four states lie apart, one strip beside Doldes and one block west of the Urdung, so its name falls between them on the picture; worth a look by the roster lane.) |
| The Grey Ford | Gunwyn, Thenon, Pellkith against Girdon, Saopon, Werlendor | Gunwyn and Girdon (the leaders), Gunwyn and Werlendor, Pellkith and Girdon, Thenon and Werlendor | Can be fought. |
| The Seven Wells | Stabilo, Drak against Noris, Mostok | Stabilo and Noris (the leaders), Stabilo and Mostok | Can be fought. |
| The Runaways | Coldor, Horidor, Hendair, Grindok against Melkgard, Faaennar | None. Pertolor lies between both sides: Coldor, Pertolor, Melkgard, and Horidor, Pertolor, Faaennar (`runaways.jpg`). | Cannot be fought by land. |

## The Runaways: proposal

The smallest fix that keeps the lore: when the war begins, Pertolor gives Coldor's side military access, and stays out of the war.

Why it fits the chapter (docs/world/regions/cold_lands.md): Pertolor is "neutral, courted by both" and wants "to stay out of the war" (line 183), so access without joining keeps it neutral; and Faaennar, Melkgard's march, is "the oath-company that took the plain from Pertolor's herders in the Forty Winters' Quarrel" (line 198), which gives Pertolor its reason to let the Winter Crown's columns through against Faaennar. It is one effect in the war's start (`zin_first_wars_start_runaways`, tools/content/modules/first_wars.mjs), for example `PRT = { give_military_access = CLD }` and the same for Horidor, with a line of news; no side and no border changes.

The alternative, moving the sides so they meet, would put Pertolor or a Pertolor state on one side, which the chapter rules out (neutral, losing the vale is its fear).

Decided by the owner in answer 189 ("Pertolor grants passage") and built as proposed: `passage` on the Runaways in `tools/content/data/first_wars.json`, granted by `zin_first_wars_start_runaways`, one sentence in the war's news, tested in `tools/content/first_wars.test.mjs`.

## Not checked here

Sea routes (all four wars are judged by land alone), and whether the AI attacks where the sides do meet: the Grey Ford and the Seven Wells met by land on the old map too and still saw no battle in three months, so the full run on the new build is the test for them. That full run is on HOI4 1.20.0.0, whose AI defaults (four army headquarters instead of five, a much stronger pull to keep armies in one theatre, fronts held longer) ZIN inherits; the 1.19 saves of `t2-hist` are therefore no baseline for where and how soon the first fronts form, only for whether the wars are declared and whom they include.

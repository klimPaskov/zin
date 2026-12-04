# Capture boot, second part: the war screens

The lead's order (24 November 2026): after the sweep, the next capture boot loads a hist-1 save with wars running and captures the screens that need a war or an occupied state. ui-d's list is in `C:/zui/stage2_d/README.txt`. Every step opens its window with a check (`ensure`, `expect` or `clickon`) and takes no picture when the window is not there. None of these windows appeared in b2, so the first capture that shows each of them supplies its reference crop. Until then the steps can only check windows b2 already showed (the Golden Court, the overviews, the base screens).

## The save (zin-longrun, 24 November 2026)

- `C:\zlongrun\hist-1\saves\1748.6.1.zip`, a zip with one plain-text save, `1748.6.1.hoi4` (header HOI4txt, 71 MB). Read-only for zin-longrun: copy, never move. At boot time, with the game lock held, unzip it into the Linux profile's `save games` folder.
- Made on e525e9fef on HOI4 1.20.0.0 (Operation Postern v1.20.0.0.8873), historical AI, normal difficulty, ZIN only.
- An observer save: `player_countries` holds `---`, and the header names AEN only as the last player tag.
- It is the last monthly save in which both wars run; the Grey Ford ended by 1748.7.1.
- The run crashed at about 1748.8.16 (fault L8, under zin-longrun's triage). The boot runs the clock only briefly from 1748.6.1.

## What is in it

| War | One side | The other side |
|---|---|---|
| Grey Ford | Gunwyn (GNW), Thenon (THN), Pellkith (PEK) | Girdon (GIR), Saopon (SAO), Werlendor (WER) |
| Seven Wells | Stabilo (STA), Drak (DRA) | Noris (NRS), Mostok (MOS), Rhumarae (RHM) |

- Occupied states: 1657 Casoprinza (owned by Stabilo, controlled by Noris); 2484 (owned by Portogalor, held by Coldor, the Runaways).
- Fleets at sea: Gunwyn Fleet 2 at sea province 4644 and Saopon Fleet 2 at 5028, on opposite sides of the Grey Ford; Blackton Fleet 2 at 5037; Coldor Fleet 3 at 3000.
- No naval battle was found running in the save, so a naval combat picture may need the clock run while the two Grey Ford fleets meet.

## Route (stepped: C:/zui/stage2_w, fed by C:/zui/take_b3.sh)

The console takes one run per boot and the sweep spends it, so the war part reaches its screens without the console. A copy of the save names Portogalor (POT) as its player (`C:/zui/patch_save.py`; the source zip is never touched), and it is copied into the Linux profile's save games right before its first step, so it is the newest save. Portogalor is chosen because its occupied state 2484 (held by Coldor) is the only occupied state that lies on screen at a capital's camera. At the default zoom the camera stands on the played realm's capital, about 3.8 px per map unit (fitted on six city icons in b2 d43), so 2484 lies at about 720, 249 (`C:/zui/occupied_scan.py`); 1657 lies 1,100 px off screen from either Stabilo's or Noris's capital.

1. w01: the pause menu's Load (800, 324), the newest save (785, 305), the Load button (883, 672), the load waited out (420 s). The picture: Portogalor at its capital.
2. w02: any event answered by its first option, then 2484's state view by its victory point (720, 249). The picture only when the State view is open (`expect stateview`: its "Foreign Claims" heading, refs/stateview.png from b2 d60). The view shows the occupation's compliance and resistance.
3. w03: the state view closed (436, 312), two wheel steps out at the centre. The picture: the Runaways war's fronts and the map icons' percentages.

Not stepped: naval combat (no battle runs in the save; Gunwyn's and Saopon's fleets are far from Portogalor's camera) and the peace conference scores (no peace opens in a short run).

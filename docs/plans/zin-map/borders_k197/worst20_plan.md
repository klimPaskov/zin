# K197: the rest of the worst twenty, on paper

**Status:** a plan only, 18 November 2026. Nothing below is built yet, apart from the Great Wall and Kingson (README, sections 3 and 4).
**Basis:** the lead's word of 18 November (one write for the whole map's worst borders, in the slot after the 27th build, not before about 00:15 UTC). The list is `report.md`, made on the map as it is. Arm provinces are from `arms_plan.py` (`arms_plan.json`).

## Method, by kind of fault

- **Straight runs:** `naturalize.py` with `--against`, in a box about the run.
  - It is the long-wave pass that bent Kingson's west edge: 10 to 13 px at about 120 px, plus 2.5 px at 25 px. Only the two realms' border pixels move, and only between those two realms.
  - Each province keeps at least 55% of its area, and no new exclave appears.
- **Thin arms:**
  - **Give:** when the arm is whole provinces with no victory point, the realm stays one piece without them and they touch the neighbour, they go to that neighbour. That is a write-time move, like Kingson's.
  - **Re-cut:** otherwise the same pass with `--presmooth 5` rounds the arm off, widening it or taking its tip, without moving a province.
- **Stairs:** the same rounding pass.
- **Every job is measured after:**
  - `diagnose.py` with `--maps` and `--owners`: no run of 70 px or more, no arm of 60 px or more that was not there before;
  - the exclave check;
  - `wall_leaks.py` (with its box moved to the job): no new pair left open across an impassable line or a strait.

## The twenty

| # | Fault | Realms | Where (map px) | Cure | State of it |
| --- | --- | --- | --- | --- | --- |
| 1, 4, 6, 8, 9, 11 | straight (the Great Wall) | Burrikkrit, Yavieth, Skribik, Kingson, Living Forest, Cursed Lands, Korrazek, Kaurnolk, Modhi Rodirik, Hornan's Kos, Rikskrit | the Wall from 3308,1070 to 3313,1848 | the warp (`warp.py`) | **built and measured:** no run left in the Wall's box |
| 2 | straight, 127 px vertical | Alerhia against Azano, Kersian, Noris | x 4104, y 1959 to 2086 | long-wave re-cut, box 4000,1900,4210,2140 | to build |
| 3 | straight, 123 to 132 px vertical | Olen–Wahatud | x 3692, y 1958 to 2103 | long-wave re-cut, box 3480,1900,3780,2200 (one job with #7) | to build |
| 5 | straight, 107 px vertical, 4 px from the map's east edge | Liotus–Plutondo | x 5116, y 2206 to 2313 | the same as #13 (Liotus' strip along the seam): giving the strip ends the run | to build |
| 7 | straight, 96 px horizontal | Olen–Wahatud | y 2128, x 3513 to 3609 | with #3 | to build |
| 10 | straight, 79 px (one long province edge) | Coldor–Glimzit | 826,493 to 900,521 | long-wave re-cut, box 760,440,960,580 | to build |
| 12 | straight, 70 px horizontal | Naamis–Umbravel | y 892, x 4530 to 4600 | long-wave re-cut, box 4470,830,4660,950 | to build |
| 13 | arm, 438 px | Liotus beside Plutondo | the seam, x 5112 to 5120, about y 2200 to 2320 | **give:** 13602, 13633, 13704, 13840 and 14053 (state 2440, which keeps its 9 others) to the Plutondo state beside them; no victory point; Liotus stays one piece | to build |
| 14 | arm, 212 px (and one of 110 px) | Stabilo beside Miaed | 4132,2557 (and 4150,2482) | **give:** 15503 and 15504 (state 2334, which keeps 14) to Miaed's state beside them; **re-cut** the 110 px one | to build |
| 15 | arm, 274 px | Lerendor beside Fotan | 3039,1126 | **re-cut:** the arm is 5021, 5030 (a victory point), 5059 and 5148 of state 572, and Lerendor would split without them; 5021 holds the sea crossing to 4488, which must stay | to build |
| 16 | arm, 195 px (and Stabilo's 66 px) | Ostoroth beside Stabilo | the seam, about x 5064 to 5120, y 1800 | **re-cut**, after a look across the seam: no whole province is in it, so it may be a cut-off of the diagnosis at the map edge | to check, then build |
| 17 | arm, 252 px | Konori beside Kaurnolk | 3357,1236, on the Wall's north leg | **re-cut:** the arm is the thin strip province 6132, and Konori would split without it; the pass must not cross the Wall (`--against KAU`, then the leak check) | to build |
| 18 | arms, 159 and 82 px | Corogon and Morwelc, each into the other | 1247,1380 and 1197,1376 | **re-cut**, both sides: each arm holds a victory point (7597; 7520) | to build |
| 19 | arm, 126 px (and one of 97 px) | Plutondo beside Stabilo | the seam, 5117,2049 (and 4832,2101) | **give:** 12635 (state 2422, which keeps 9) to Stabilo's state beside it; **re-cut** the 97 px one | to build |
| 20 | stairs, 27 px, and Vindklev's arm of 100 px | Ghaahu–Vindklev | about 1661,270 | **re-cut** with rounding: the arm holds the victory point 836 and Vindklev would split without it | to build |

**Left in the Wall's box after K197**, all there before:
- Konori's arm (#17);
- Korrazek's 106 px beside Darkhere at 3399,1728 (93 px before the warp);
- Darkhere's 83 px beside Burrikkrit.

The last two are under the worst twenty. They take the same rounding pass if the lead wants the whole Wall clean.

**Ownership:** three gives move 8 provinces between six realms: Liotus to Plutondo, Stabilo to Miaed, and Plutondo to Stabilo. No victory point and no capital state moves. Each give is a `move_state_provinces` in the same call as Kingson's moves. The people step reruns those realms' totals.

## The write, one slot

The build is `apply.py`, which runs the K197 build first. The other jobs go after it as a list in the same script, each with its box, realms, parameters and checks. The build stays deterministic, and `put` refuses if a live file changed since.

| Step | Time |
| --- | --- |
| Build (K197 about 30 s; ten more re-cut jobs of 10 to 20 s each in their boxes; measurements) | about 4 min, on paper; it can run before the slot, and the build must be redone in the slot only if a map file changed in between |
| Preview call: K197's 18 operations, plus 3 moves, plus positions for every province whose pixels change (about 411, plus about 200) | about 12 min |
| `apply.py put` (8 map files, `adjacencies.csv`, the Wall's path) | 10 s |
| Real call | about 12 min |
| People: realm totals of the 13 realms whose land changes | about 2 min |
| `region_check`, `coast_check`, `resist_check` | about 1 min |
| Records chain (`k190_records.sh` without the write-4 parts) | about 2 min |
| The map remeasured (`diagnose.py`) | about 10 s |
| **This write in all** | **about 33 min** |
| Write 4 first, in the same slot (its 95 moves touch none of these provinces) | about 40 min |
| **Both, one snapshot, one Linux start** | **about 75 min**, starting no earlier than about 00:15 UTC |

The two tool runs dominate. If the preview shows nothing new, the real call can follow at once.

## What could go wrong

- **The map's seam:** #5, #13, #16 and #19 lie on the east edge, where the map wraps.
  - The re-cut works on a box that does not wrap, so near the seam only gives are used (#13, #19).
  - #16 is looked at across the seam before anything is planned for it.
- **Lines and straits:** a re-cut near an impassable line or a strait could open or break them. `wall_leaks.py` takes a box per job, and `coast_check` covers the coasts. There are 13 non-impassable adjacency rows (all sea crossings) on the map.
  - **One touches a job:** province 5021, in Lerendor's arm (#15), is one end of the crossing to 4488.
  - #15's re-cut keeps 5021 on its coast and leaves the crossing's end inside 5021; this is checked after the job.
  - The other twelve lie outside every job's box (checked against the boxes above).
- **Real proof:** the warped rivers, normals and colour map are proven offline only, until the Linux start.

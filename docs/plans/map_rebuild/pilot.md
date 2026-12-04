# Map rebuild pilot: the Sun's cut coasts and the Wall with Kingson

**Status:** worker 6, night of 21 to 22 November 2026, for the lead and the owner's morning; provisional on relief candidate E4 (`C:\zmap\relief`, map-relief lane, written 01:36 to 01:38 on 22 November), E's corrected heightmap with a wandering Wall crest and an irregular, eroded Kingson rim.
The pilot reads `heightmap_candidate_E4.bmp` (sha256 65e7d50b…), `rivers_E4.bmp` (44b55f57…), `relief_fields_E4.npz` (aaea3150…), `relief_run_E4.json` (ef8284dd…) and the map files of `overlay_E4`; these are the hashes the relief lane confirmed as E4's (its corrected E4 carries E's edge band; the first E4 files, 94488b18… and 7f7ab909…, lacked it).
Nothing in the mod's `map/`, `history/` or `common/` was written: the pilot exists on a scratch mod root (`C:\zpilot\mods\zinpilot`) and as pictures here.
**Plan:** `plan.md` beside this file; the coast audit `coast_audit.md` (findings 4 and 1 are the Sun's cuts).

## What the pictures show

Each picture is today (left: today's provinces and heightmap) beside the pilot (right: the relief with the pilot's coasts, states and provinces), at three picture pixels per map pixel.
Realm colours are the roster's pass 12 holders (`tools/content/data/world/ownership_v2_shape.json`, worker 4's ffa678147: pass 11 with Krokkum, accepted by the lead), on both sides; black lines are realm borders, mid lines state borders, faint lines provinces; rivers blue (today's on the left, the relief's own on the right).
All three pictures are the E4 run with the port bay, the game's province floor (step 1b) and Kingson inside its ring (owner answers 116 and 117). The isles and the north coast keep the lead-accepted coasts and realm borders; only the port bay of province 15020 and the province lines inside six isle states (step 1b) differ from the accepted pictures. E4 differs from E only round the Wall.
`port_15020.jpg` and `port_15091.jpg` show the two ports before and after their bay.

| Picture | What changed |
| --- | --- |
| `pilot/isles_west.jpg` | The Sun's western isles: the straight top edge they shared (finding 4) is gone; each isle's cut side has a whole, rounded top grown from its own shape; Elvana and the Sun God Land now meet along a river instead of a ruled line. |
| `pilot/sun_north_coast.jpg` | The mainland's north coast cut along row 2477 (finding 1) has bays and points; the sea channel between it and Gala stays open; the ruled Gala–Goodin border of row 2451 now follows a river and the land. |
| `pilot/wall_kingson.jpg` | Kingson lies wholly inside its ring of mountains (owner answers 116 and 117, "Yes, round Kingson"): relief E4's basin in the Wall's lee and everything that drains into it, so its west border runs on the Wall's crest and its east border on the outer ring's crest, closing where the two meet. Its old northern land goes to the realms that border it, divided by the Wall's crest and the land; no state wraps round it, and Yavieth no longer bends round its south tip. |

## Kingson (owner answers 116 and 117; the lead's ruling C, 22 November 2026)

- Kingson lies wholly inside its ring of mountains, the Wall on the west and the outer smaller ring on the east, and its borders run inside the ring only (answer 116); its west side follows the ridge instead of a ruled line ("Yes, round Kingson", answer 117).
- Kingson's land is relief E4's basin (the ring field `wK`, 8,553 px of floor) and its whole catchment: every hollow of the smoothed relief that drains into the basin over its lowest saddle, unless its floor lies below the basin's (that is the lowland outside the ring). Its border is therefore the divide: the Wall's crest on the west, the outer ring's crest on the east, closing where they meet at either end.
- Where the ring is broken, the border closes over the break in an arc of the ring's own curve instead of following the outside's catchment onto the floor (`RING_GAP`, 36 px: the east gap near (3409, 1582) is about 25 px across). A faint smooth noise splits flat ground along an irregular line, so the basin's flat floor gives no ruled border. The south end closes on a real east–west ridge of the relief (row 1686).
- That is 15,916 px of zone; Kingson's five states hold 16,169 px, against 13,421 today. No other state lies inside Kingson's outline.
- The basin's wild land, Yavieth's and Skribik's parts inside the ring and Dreniel's sliver become Kingson's; Kingson's old northern land goes to Dreniel, Hrodost and Rikskrit as the land falls, E4's Wall crest dividing it.
- Kingson's capital: its largest victory point, province 9578 (value 25) of state 1413, stands at the basin's heart; the state 1413 takes the basin's middle slice. Recorded as the owner's wish (relief C) and the lead's ruling.
- Yavieth and Skribik win back land from adjoining wild land outside the ring, never within 8 px of Kingson's land, nearest the realm's heart first, until each is within half a state of its land today; no wild state goes below 30% of its land. Yavieth's land of today reached into the ring's south end, which is Kingson's now; it takes back only 448 px of the 3134 px it lacks before the wild land runs out, and ends 1.26 states smaller (an open point below). Skribik takes back 747 px and ends 0.86 of a state smaller.
- Skribik's one-province state 1338 (61 px today) was pressed into the apex of the ring's east gap at 8 px; a state crowded under 30 px now takes land back from its neighbours in its own zone (`CROWD_PX`), so it ends at 30 px outside the ring.
- Thin arms that wild states keep after this (states 1420, 1423, 1562) go to the neighbour they touch most.
- Dreniel's small state 419 (88 px today) is capped at three times its land, kept nearest its own land: no finger north.

## Realm areas in the two areas, before and after

Land pixels of each realm inside the two pilot areas; a state's worth is the realm's mean state size there.

| Realm | Today px | Pilot px | Change | States' worth |
| --- | --- | --- | --- | --- |
| burrikkrit | 9836 | 9937 | +101 | +0.08 |
| dolmahrim | 9107 | 9020 | -87 | -0.08 |
| dovhrim | 19484 | 20327 | +843 | +0.39 |
| dreniel | 5792 | 7597 | +1805 | +1.56 |
| elvana | 3312 | 3469 | +157 | +0.14 |
| freshon | 7039 | 6867 | -172 | -0.20 |
| gala | 3554 | 3749 | +195 | +0.44 |
| gerimon | 9606 | 9598 | -8 | -0.01 |
| god_forest | 1283 | 1325 | +42 | +0.07 |
| goodin | 2507 | 2270 | -237 | -0.19 |
| guuden | 2790 | 3238 | +448 | +0.64 |
| hrodost | 4926 | 6516 | +1590 | +0.65 |
| igara | 4977 | 5120 | +143 | +0.14 |
| irukir | 6273 | 6930 | +657 | +0.21 |
| kilinti | 6238 | 6252 | +14 | +0.03 |
| kingson | 13421 | 16169 | +2748 | +1.02 |
| ondelor | 4788 | 4771 | -17 | -0.01 |
| pazoma | 2977 | 3285 | +308 | +0.72 |
| rikskrit | 12471 | 15616 | +3145 | +1.77 |
| skribik | 10785 | 8922 | -1863 | -0.86 |
| tezmona | 12763 | 12781 | +18 | +0.01 |
| the_lands_of_light | 6064 | 6219 | +155 | +0.31 |
| the_sun_god_land | 1634 | 1613 | -21 | -0.04 |
| wild | 14371 | 9991 | -4380 | -4.27 |
| yavieth | 6574 | 2447 | -4127 | -1.26 |
| yeni_alang | 4983 | 4980 | -3 | -0.01 |

Changes of more than a state's worth, with the reason:

- **Wild −4.27:** the basin's wild land is Kingson's, Yavieth and Skribik take back wild land outside the ring, three thin wild arms go to their neighbours, and the bay of port 15020 leaves 109 px less new land to a wild state on the Sun's north coast.
- **Yavieth −1.26:** its land of today ran into the ring's south end, which is Kingson's under answer 116; the wild land beside it is not enough to make that good; accepted by the lead for pass 13 (open points below).
- **Rikskrit +1.77, Dreniel +1.56:** Kingson's old northern land, divided along E4's Wall crest (ruling C).
- **Kingson +1.02:** the whole inside of the ring is a little larger than Kingson's land today.
- Skribik (−0.86) stays within a state's worth: its land inside the ring is Kingson's.

## How it was made

Scripts in `scripts/`, deterministic (seed 20261122): `pilot_common.py` (readers), `pilot_build.py` (coasts, states, provinces, checks), `pilot_render.py` and `pilot_pictures.py` (pictures), `pilot_files.py` (the scratch root and the map tool calls), `pilot_mcp.mjs` (the map tool against the scratch root only), `pilot_overlay.py` (the Linux test overlay), `pilot_capture.py` (the game look's camera steps), `pilot_shape_checks.sh` (worker 4's shape test and corridor check on a mod root's own map), `run_loop.sh`.

1. **Coasts.** Along each cut line, every continuous stretch of cut coast grows a rounded top (a bell profile, about 0.28 of the stretch's length high, roughened by fine noise in two dimensions) or, on the mainland, a coast with bays and points (noise at 160 to 8 px, tapered at the ends). New land keeps 4 px from any other landmass, and new land that would close off a piece of sea is taken back, so no channel or bay becomes a lagoon. Heights rise from the water to the land behind and are blended over 8 px; terrain is the nearest land's, the colour map the nearest land colour.
1a. **Ports keep their sea** (the lead's ruling of 22 November). Every province with a naval base in `history/states` must touch the sea in the pilot. A port the new land would cut off gets a bay instead: the new land within its reach (as deep as the new land in front of it, at least 12 px) is taken away and the bay widened by 3 px. A port that only the province regrowth leaves without sea is listed by the build (`naval_bases_off_coast`), and `run_loop.sh` hands it back through `port_bays.json`, so the next round gives it its bay from the start. On the Sun's north coast this gives province 15020 (state 2310) a bay of 111 px; 15091 (state 2311) keeps its coast through the same bay. Every other port and coast is unchanged, and no history file changes.
1b. **The game's province floor** (the lead's ruling of 22 November, after the Linux game crashed on a pilot overlay). The game warns at a province of 8 px or fewer and crashes on a one-pixel colour. After the clean-up, a land province under 12 px that was larger today gets its share back: its state's provinces split the state's land again as a power diagram seeded at their present centres, where only the small provinces' weights grow, so the larger ones keep their shape. A stray piece of a sea province under 12 px joins the sea beside it. The build lists `provinces_under_game_floor` and `one_pixel_provinces` (the whole map), and `run_loop.sh` fails with exit 4 if either has rows. In this build six isle states were split again (2085, 2087, 2270, 2276, 2289, 2291; the smallest province went from 4 to 14 px) and one sea pixel of 13404 joined 13291; both lists are empty.
2. **States.** A barrier image from the relief: crests (the Hessian ridge measure), scarps (slope over 2), the relief's own rivers (E4's `rivers_E4.bmp` for the Wall), its Wall crest as a near-hard line, a weak pull toward today's state borders and a stronger one toward today's realm borders. Ruled stretches of today's state borders (straight lines of 40 px or more) lose the pull and get stronger noise, so the land redraws them. Every state keeps the core of its land today (14 px inside its border, or the inner half of a small state) and the band round it is redrawn by a watershed with a compactness term.
3. **No strips or rings.** After each regrowth a state that is a strip (an opening with a disc of radius 5 removes 40% of it, or its main axis is over 3.5 times its minor, or it is a curved band) is reseeded as a compact disc on its broadest land and the zone is regrown, up to three rounds; a state that was under 300 px today grows to at most three times its land, kept as a compact, irregular body nearest its own land of today (so Dreniel's small state 419 stays inside Dreniel instead of reaching north); thin arms go to the neighbour they touch most.
4. **Kingson** (answers 116 and 117, ruling C, above): the zone is the basin and its whole catchment up to the crests of the Wall and the outer ring; its five states are cut from it north to south in proportion to their land today, the capital state 1413 in the middle; a state crowded under 30 px takes land back from its neighbours in its zone; Yavieth and Skribik then win land back from adjoining wild land outside the ring.
5. **Provinces.** Inside each state, every province keeps its core and the rest is regrown on the same barrier; a province that lost its land takes half of its state's largest province; provinces the pilot made small grow from their own state's neighbours; every province is one piece; no 2×2 block of four provinces.
6. **Held realms.** A realm the regrowth would split is held at today's borders and the build runs again; in this build no realm needed holding.
7. **Ids and ownership.** Every state keeps its id, its pass 12 holder and its provinces by id, so `history/states` and the ownership table do not change; the carry table (`pilot/pilot_result.json`, `carry`) gives every changed state's land by its holder today. Nine states hold mostly land that was someone else's today, all because of Kingson's ring: Kingson's 874, 990 and 1413 (inside the ring, on Yavieth's and the wild realm's land), Rikskrit's 1018 and Dreniel's 419 and 1339 (on land Kingson left), Skribik's 1152 (round the ring) and the wild states 1420 and 1562.
8. **Strategic regions.** A state goes to the region most of its land lay in today: six states move (410, 874, 988, 990, 1018, 2298); no region and no realm ends in more pieces than today.
9. **Wiring.** Rail steps between provinces that no longer touch are re-routed over the new province graph, never across an impassable pair. Inside the pilot the Wall's impassable line follows E4's crest: the 95 Great Wall rows of changed provinces are dropped, every pair of touching provinces on opposite sides of the crest gets one (32), the gates stay open (15 pairs), and no province is walled in on every land side. 77 rail steps are re-routed; eight naval-base rows point to a sea province their state touches; 98 provinces take new terrain or coastal values.

## Checks on the planned files

| Check | Result |
| --- | --- |
| Worker 4's shape test (`roster_v2_shape.mjs`, pass 12 holders, the pilot's own map on E4) | only the accepted exceptions of today's map: Brundahrim's and Burrikkrit's hull fill |
| Worker 4's corridor check (`roster_v2_corridors.py`) | no failure; only the accepted Aenor, Brundahrim and Mirolon lobes, as on today's map |
| Strategic regions in more pieces than today | none |
| Realms in more pieces than today (K150) | none, and no realm held |
| Provinces in more than one piece; 2×2 blocks of four provinces | none |
| Provinces under 30 px | 50, of which 31 were under 30 px today; 19 are new |
| Provinces under the game's floor of 12 px (`provinces_under_game_floor`); one-pixel colours (`one_pixel_provinces`) | none; none |
| Rail steps between provinces that do not touch | none after re-routing (77 re-routed) |
| Openings in the Wall inside the pilot | none but E4's gates |
| Coast audit lines (findings 4 and 1) | the straight edges are gone (pictures) |
| Naval bases of `history/states` on a province with no sea beside it (`naval_bases_off_coast`) | none (15020 and 15091 before their bay) |

## What is not right yet (open for the lead and the owner)

- **Rivers.** The pilot reads the relief's own rivers (`rivers_E4.bmp`, 367 rivers routed in E4's valleys), not today's network; where the relief's rivers change again, the borders that follow them move.
- **The relief can change again.** The build reads `PILOT_HEIGHTMAP`, `PILOT_FIELDS`, `PILOT_RUN`, `PILOT_RIVERS` and `PILOT_OVERLAY` (for E4: `heightmap_candidate_E4.bmp`, `relief_fields_E4.npz`, `relief_run_E4.json`, `rivers_E4.bmp`, `overlay_E4`); `run_loop.sh`, `pilot_pictures.py` and `pilot_files.py` re-run it in about five minutes.
- **The scratch write is held.** The lead holds the map tool's write for this area until the lead clears E4's Kingson; the planned calls are ready on `C:\zpilot`.
- **Two small wild remnants.** The wild state between Yavieth and Tezmona keeps 30% of its land after Yavieth's compensation, so it is a small round body; the wild land beside Dreniel stays as today's wild realm's part.
- **Realm sizes round Kingson, for pass 13 (worker 4).** The lead accepted these changes in the pilot on 22 November: realm sizes are pass 13's work, set again over the regrown states once the rebuild lands. The pilot takes no land from Tezmona or Dolmahrim for Yavieth and keeps the wild floor at 30%. In the Wall area, in states' worth (the realm's mean state size there):
  - **Yavieth −1.26** (6,574 to 2,447 px): its land of today ran into the south end of Kingson's ring, which is Kingson's now; the wild land beside it gave back 448 of the 3,134 px it lacked.
  - **Skribik −0.86** (10,785 to 8,922 px): its land inside the ring is Kingson's; it took back 747 px of wild land outside the ring.
  - **Rikskrit +1.77** (12,471 to 15,616 px) and **Dreniel +1.56** (5,792 to 7,597 px): Kingson's old northern land, divided along E4's Wall crest.
  - **Wild −4.27** (14,371 to 9,991 px): the basin's wild land is Kingson's, Yavieth and Skribik took wild land back, and three thin wild arms went to their neighbours.
  - **Kingson +1.02** (13,421 to 16,169 px): the whole inside of its ring.
- **The wild land at the ring's east gap** (between Kingson, Skribik and Burrikkrit, near (3400, 1630)) lies outside the ring's divide, where the outer ring is broken; it stays wild.
- **Today's provinces under 30 px** (32 of them in the two areas) were not enlarged: only provinces the pilot made small were.
- **Outside the pilot**, the Wall's impassable rows still follow today's line north of the pilot area, so at its northern edge E4's crest and today's line meet unjoined.
- **Kingson as five states** follows the roster's count.

## The real write through the map tool (plan for Agent Tools 4.20.0)

Agent Tools 4.18 refused the pilot's write (`tool_fault_structure_limit.md`, filed as klimPaskov/hoi4-agent-tools#272).
The fix, PR 273 (ADR 0090), is due in 4.20.0 and is opt-in.
A full `hoi4.map_inspect` of the untouched root returns `baselineFingerprint`, and `hoi4.map_rewrite` takes it back.
Pre-existing findings on what the call does not touch then roll up by code.
New findings still block, and so do pre-existing errors on provinces the call touches.
The steps below were planned offline from the refused call's validation (3,957 findings); no tool call and no slot were used.

### Why the province raster goes in before the call

The map operations cannot carry the pilot's raster.
The pilot keeps every province id and moves the pixels of 635 provinces.
The operations recolour pixels only in three ways:
- `pixelTransfers` on `add_normal_adjacency` and `remove_normal_adjacency`, each of which must add or remove an adjacency;
- `geometry` on `split_province` and `create_province`, which make new ids;
- `merge_provinces` and `remove_province`, which delete ids.
None of these expresses "these 635 provinces take these pixels".
So `provinces.bmp` and the pilot's other planned files go into the scratch root before the fingerprint, as now: heightmap, terrain, rivers, normals, colour map, adjacencies, railways and the naval-base sea fields of `buildings.txt`.
A raster-import operation would let the raster go in inside the call; that is a request for the Agent Tools lane, not a blocker.

### What that baseline holds on the touched provinces, and how it is cleared

In the refused call's validation, all of the following lie on the 639 changed provinces or their 137 states (the build of that day):

| Finding | Count | Cleared by |
| --- | --- | --- |
| `MAP_UNIT_POSITION_INVALID` | 1,009 baseline and 45 new | the call's `regenerate_map_positions` (mode `replace`) |
| `MAP_BUILDING_POSITION_INVALID` | 903 | the same |
| `MAP_PORT_LOCATOR_MISSING` (13811, 14780, 14984, 15020, 15091) | 5 | the same, for buildings |
| `MAP_PORT_SEA_NOT_ADJACENT` (13486, 13525, 13528, 13555, 14666, 15033, 15119) | 8 | the same |
| `MAP_COASTAL_MISMATCH` | 8 of 9 (15042, 15056, 15066, 15080, 15091, 15117, 15119, 15188) | the pilot's definition rows |
| `MAP_PORT_NOT_COASTAL` (15020, 15091) | 2 | the port bay in the build (resolved below) |

13184's mismatch is today's, outside the pilot; it rolls up untouched.
Errors that the call itself clears may still count as pre-existing errors on touched provinces.
So the root is made clean on those provinces before the fingerprint, with scaffolding that the call then replaces:

1. The 103 definition rows (terrain, coastal) are written into the root's `definition.csv`. The call carries no `update_province_definition`: the rows are already in, and an operation that changes nothing is not sent.
2. The positions of the changed provinces are placed in the root only, as scaffolding that clears the baseline findings: positions moved inside their province, a naval-base locator for every coastal province and stale sea fields repointed. The scaffold reads and writes positions the way the game does (row H − 1 − z, see below); `pilot_overlay_standin.py` is retired and is not this scaffold. This scaffolding never ships and never goes into an overlay: the call's `regenerate_map_positions` with mode `replace` rewrites every position of those provinces and states.

### The two naval bases that lost their coast (resolved)

Provinces 15020 (state 2310) and 15091 (state 2311) carry naval bases in `history/states`, and the earlier build closed them off from the sea on the Sun's north coast.
That would have left `MAP_PORT_NOT_COASTAL` errors that no map operation clears.
On the lead's ruling (a), the coast growth now leaves a bay in front of such a port (step 1a above), so no history file changes.
The pilot's own checks now include `naval_bases_off_coast`, which runs on every rebuild; it is empty.

### Every coastal province needs a naval-base position

The game wants a `naval_base_spawn` row in `map/buildings.txt` for every land province beside the sea, standing in that province and filed under the province's own state. Without one it logs "Province N is setup as coastal but has no port building in the nudger" and crashes at the start of a game (the Linux run of 22 November: 103 such provinces, all the pilot's new coasts).
A row filed under another state is ignored, so it does not count.
These rows are the job of the call's `regenerate_map_positions` (mode `replace`, buildings), which must produce one for each coastal province of the 635 provinces, with a sea province that the province touches.
`scripts/pilot_overlay_check.py` checks it (`coastal_without_port`, with `port_row_wrong_sea` for the sea field), together with the other start-up checks below, on the written root before any game run.

### Positions are checked the way the game reads them

The game reads a position (x, z) of `buildings.txt` or `unitstacks.txt` at column round(x) and picture row H − 1 − round(z) of `provinces.bmp`, counted from the top.
Read that way, the live mod and relief `overlay_E4` have no building outside its state; read at row H − z they have 143.
The retired stand-in overlay read and wrote at H − z, one row off, so its own check found no building outside its state while the game found 135; on the coast that row decides between land and sea, or between two states.
`scripts/pilot_overlay_check.py` repeats the game's start-up map checks on a mod root or an overlay: ports on coastal provinces, history naval bases on coastal provinces, buildings outside their state or off the land, port sea fields, the coastal flags of `definition.csv`, provinces of 8 px or fewer, and one-pixel colours.
On the crashed overlay it lists exactly the game's 103 coastal provinces and the game's two naval bases, two one-pixel colours and buildings outside their state; on the live mod and `overlay_E4` every list is empty. It exits 1 if any list has rows.
On the assembled root of the Kingson-ring build (`pilot_files.py` into a scratch folder, positions as today, before any map tool call) it finds no small or one-pixel province and no history naval base off the coast. The position lists are the call's work: 74 coastal provinces without a port row, 895 building rows outside their state and 5 port rows with a sea not beside them, all on the 635 provinces and 136 states of `regenerate_map_positions`, and 49 coastal flags, all set by the call's definition operations.

### The write, once 4.20.0 is installed and the lead gives the slot

Everything runs inside one hold of the heavy slot, so nothing touches the root between the inspect and the write:

1. Run `pilot_files.py` with E4's environment, then the scaffolding (definition rows, scaffold positions, port locators). Build the root and nothing else; `naval_bases_off_coast`, `provinces_under_game_floor` and `one_pixel_provinces` are empty.
2. Run a full `hoi4.map_inspect` on the root (workspace `mod_zinpilot_fd7152b10652`, `C:\zpilot\config.json`, `pilot_mcp.mjs`) and keep its `baselineFingerprint`.
3. Read the inspect's findings on the 635 provinces and 136 states. Any error left there stops the run, and the root is fixed and inspected again before any write.
4. Make one `hoi4.map_rewrite` call with `preview: true` and the fingerprint: `record_world_outputs` (adopt the planned files), the six region moves (25 provinces, `move_region_provinces`), `regenerate_map_positions` (mode `replace`, buildings, units and weather, the 635 provinces and 136 states), and `record_world_outputs`. That is 9 operations, far under the limits. The three calls of 98, 12 and 2 operations were my own split; they are no longer needed.
5. Read the preview: no blocker, no new finding, and the roll-up only on untouched provinces. Then send the same call with `preview: false` and a request key fingerprinted from its operations (`zinpilot-<n>-<sha16>`). A fresh `map_inspect` is not needed while the root is untouched.
6. Release the slot. Then run `pilot_overlay_check.py` on the written root (`C:\zpilot\mods\zinpilot`): every list must be empty, or no overlay is made. Then `pilot_overlay.py` for the real overlay in `C:\zpilot\overlay`, `pilot_overlay_check.py` again on that overlay, worker 4's shape and corridor checks on the written root, and an inspect of the Wall's impassable rows and the ports.

# Map rebuild: provinces, states and coasts along the land (plan)

**Status:** plan only, worker 6, 22 November 2026, for the lead; nothing under `map/`, `history/` or `common/` is written by it.
**What the owner wants:** borders that follow ridges, rivers and coasts, and no snaking shapes; coasts that do not look cut ("this islands look unnatural on the top, its as if they are cut off", on the pass 3 realm picture).
**Today:** the 12,139 land provinces (with 3,407 sea and 20 lake provinces) and 2,620 states come from the old generator, which cut provinces by its own cells and wrote the heightmap's sea line from the same land mask; borders cross ranges and rivers, coasts carry ruled cuts (`coast_audit.md`: 129 findings, every one of them in the heightmap too), and the wrap band is a strip of thin slices.
**Reads:** `docs/plans/map_relief/prototype.md` (the relief candidates; the scratch copy is `C:\zmap\relief\`, candidates A to E, fields `relief_fields_*.npz`, overlay `overlay_E`), `docs/plans/map_edge/wrap_research.md`, the skill `hoi4-map-states` with `references/border-redraw-and-map-look.md` and `references/map-geometry.md`, `tools/migrations/roster_v2_ownership.mjs`, the coast audit beside this file.

## 0. Rules for every step

- **No map tool on the live workspace.** Every `hoi4_map_inspect` and `hoi4_map_rewrite` call runs on a scratch modRoot outside the tree that holds `map/`, `history/`, `common/`, the two records (`.hoi4-agent-world.json`, `.zin-content.json`) and the descriptor, with a tool config for that root (skill §7, the scratch-root route).
  The changed bytes are copied back by a script that lists them, snapshots the live files first and proves each record entry (`relativePath`, `sha256`) against the bytes on disk.
- **The heavy slot.** Every map write, every full build and every game start takes the slot first and gives it back after: `sh /c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh take "<what, which session>"` and `... release "<same text>"`. Staged copies live in the scratchpad and are deleted after the copy-back (the C: floor is 30 GB).
- **`diffScale` is never passed above 1** (Agent Tools issue #260).
- **Rasters are made offline and deterministic** by scripts under `docs/plans/map_rebuild/scripts/` with fixed seeds; the map tool adopts them (`record_world_outputs`), it does not invent them.
- **Only the lead builds, applies and starts the game**; the look is judged in the isolated Linux game, never in Windows.
- **Owner pictures before writes**: every step that changes what the map looks like shows the owner a picture of the planned result over today's, at the game's zooms, before the write.

## 1. Order and dependencies

1. **The relief is chosen first.** Borders follow the relief, so the province and state re-cut waits for the owner's choice of candidate (D was put to him, E was seen in the game on 21 November). The re-cut reads that candidate's heightmap and fields, never today's heightmap.
2. **The coasts next** (section 2), because the land mask they change is the mask the re-cut divides.
3. **The wrap band** with them (section 3): it is a coast and a band of provinces at once.
4. **States, then provinces** (sections 4 and 5).
5. **Ownership carried across** (section 6), state ids kept where they can be (section 7).
6. **Everything that hangs on provinces** (section 8), then the write (section 9) and the game look (section 10).

**Before the full rebuild regenerates the import**, the geography model takes in the three edits written straight into `tools/content/data/geography/import/` (the import's determinism test fails until it does; `docs/plans/roster_v2_build/suite_pending.md`).
The converter reads `aoaz.repaired.json`, which `repair_model.mjs` writes from `aoaz.json`, so each edit goes into `aoaz.json` (or the step data the repair reads) and the repair and the conversion are run again:

- a5d5b5cea: Dolepar (`site_great_lake_port_4`) on Aenor's north shore at (0.58906, 0.58867) with its note; `aoaz.json` has it, the repaired model does not.
  The name table still renames "Great Lake port (south shore)", so the repair reports the rename unresolved: the table's entry follows the site to the north shore.
- 21bf6c3ed: the Great Wall's bent path (`range_great_wall`, 23 points), in the import only.
  With it the converter ties `pass_lunhrim` to the nearest range, the Wall; the pass keeps `range_lunhrim` unless the owner says otherwise, so the model must pin it.
- 9832cc553: `aoaz.names.json` with the reasons of Umbravel's isles (`docs/world/regions/umbravel.md` section 14.4), which follow `name_table.json` once the conversion runs again.

Rerunning `repair_model.mjs` on 22 November 2026 changed about 4,500 lines of the repaired model besides these, so the rerun is reviewed whole, not taken as a two-line fix.

A pilot runs the whole chain on two boxes before the map-wide pass: the Sun's western isles with Guuden and the Sun God Land (the owner's cut isles, coast audit finding 4), and the Wall and Kingson (where the relief moved a range under today's borders). Only when the pilot's pictures and the game look pass does the map-wide pass run.

## 2. Coasts: reshape the cuts

The audit found the cuts in three kinds; each has its own cure, and every cure changes the province map and the heightmap together (the heightmap's sea line is the land mask).

- **Ruled edges of one landmass** (Umbravel's box, the South Lands' desert shore, the East's north-west coast, the West's south coast): a coastline is grown back from the straight segment.
  - Mask within a band of 40 px about the segment (20 px each side), tapered to nothing over 60 px at the segment's ends so the coast joins its natural neighbours.
  - New shoreline: the segment displaced along its normal by seeded fractal noise (sum of octaves at about 180, 90, 45, 22 and 11 px, amplitude falling with the square root of the wavelength, largest about 14 px), so the coast gets bays and points at several scales like the base game's.
  - Where the relief candidate has a range reaching the coast, the displacement follows the range's crest (capes at ridges, bays at valleys): a crest line within 60 px of the segment pulls the shoreline out by up to 10 px, a valley floor (drainage area over 3,000 px) pulls it in.
  - No victory-point province, port, seat or named cape loses land; land is added or removed only in the band.
- **Isles cut on one line** (findings 4 and 1): the isles' cut side is rebuilt as a natural round of each isle.
  - Each isle cut by the line is completed as a whole shape: its outline above the line is mirrored from its own lower half, scaled 0.4 to 0.8 by seed, blurred and re-thresholded, then roughened by the same noise, so no two tops line up.
  - Isles that the cut had sliced from a larger isle (pieces of one shape on the line) are joined back where the gap is under 6 px, else kept apart with a channel of at least 8 px.
- **Straight lake shores** (the Hot Lake and others): as ruled edges, with a smaller noise amplitude (about 6 px), and keeping every lake at least 60 px (skill: a lake under 60 px becomes land).

For every reshaped coast, the new land or water takes its heights from the relief candidate: new land rises from 96 at the water by the candidate's coast cap (about 3.6 units per px), new water drops to the sea floor of its neighbours; `terrain.bmp`, the colour map, `trees.bmp`, `rivers.bmp` and `world_normal.bmp` follow the same mask (rivers end at the new water, trees and cities stay on land).
The new land goes to the province beside it on the land side; new water to the sea or lake province beside it on the water side. The province re-cut (section 5) then shapes them.
Check: re-run `scripts/coast_scan.py`, `coast_align.py` and `coast_hough.py` on the planned rasters; no finding of the groups above may remain, and no new finding of 60 px or more may appear.

## 3. The wrap band

Built as the wrap research proposes (`wrap_research.md` §3): a closed impassable band on both sides of the seam, about 96 px wide, unowned, with one look on both sides of the line; the relief lane builds its rasters (height, colour map, terrain, trees, rivers, normals).
What this plan adds: the band's provinces are re-cut too, as a few large impassable provinces of 1 to 3 states per land, not today's ladder of thin slices; its inner edge, which is today a straight north-south coast the height of the map (audit findings 117 to 129), becomes a ragged shore by the same noise as section 2, so the band reads as land fading into the unknown, not as a ruled wall.
The band keeps no sea crossing the seam and no adjacency row across it (hoi4-agent-tools PR 96 and 138).

## 4. States along the land

The land is divided into states along the relief, and each state then takes its provinces (section 5).

**Inputs** (from the chosen candidate's script and fields in `C:\zmap\relief\`):

- crest lines: the ridge skeleton of the heightmap (Hessian ridge, height 130 and up, lines of 30 px or more, the audit's crest method);
- river lines: drainage area over about 3,000 px, the network the new `rivers.bmp` draws;
- scarp lines: slope over 3 after a σ 2 blur (plateau rims, the Wall's flanks, basin rims);
- coasts and lakes from the land mask after section 2;
- the outlines the owner fixed: Hirolon's ring of stones, Kingson's half circle, Umbravel's basin, Parim on its bluff at the Aenar's mouth (prototype §R, Parim).

**Method:**

1. A cost surface over land: crossing a crest, a scarp or a major river is expensive, flat ground cheap.
2. Seeds: one per target state, placed by the realm's size from the roster (section 6 gives each realm its target count and its seat), with every continued realm's capital point a fixed seed.
3. Regions are grown from the seeds over the cost surface (a minimum-cost geodesic partition), so borders settle on crests, rivers and scarps, and on the line of least cost between seeds on open plains.
4. **No snakes:** a compactness term (cost rises with distance from the seed beyond the state's target radius) and a final smoothing of each border, so no state reaches in a long arm. Measured with the skill §1 measures (straight runs, stair steps, thin arms) plus an isoperimetric ratio per state; a state under 0.25 is regrown.
5. Sizes within ±35% of the realm's mean state size, except where a fixed outline (a ring, an isle, a basin) decides.

**Targets:** at least 70% of the length of every land border between states lies within 3 px of a crest, a river, a scarp or a coast, where any of them lies within 25 px; no straight run of 70 px crossing 12 province edges (skill §1); no thin arm of 60 px or more.

## 5. Provinces along the land

Inside each state the provinces are cut the same way at a smaller scale.

- Seeds by blue noise inside the state, as many as today's state has land provinces (so the counts and the game's density stay), placed off crests and on valley floors and plains.
- Growth over the same cost surface, so provinces end at ridges and rivers; rivers of the main network are province borders in the lowland; a mountain province holds one side of its range, not both.
- Rules from the skill and the audit: each province one 4-connected piece; no land province under 30 px or 3 px wide or less; no 2×2 block of four provinces (`MAP_INVALID_X_CROSSING`); at most the base game's 1% of land provinces spanning 60 or more height units; sizes following the base game's spread (median about 160 px).
- Terrain types in `definition.csv` from each province's relief class (mountain, hills, plains from the 31 px relief and slope, calibrated on the base game), not from the old drawing; coastal flags from the new coast.
- Sea and lake provinces: re-cut only where the coast moved; their outer shapes stay (sea regions keep their weather).
- Province ids: a new province takes the id of the old province it overlaps most on the same land; ids of vanished provinces are reused for new ones, so the ids stay contiguous from 0 and `definition.csv` keeps its length where it can.

## 6. Ownership carried across (worker 4's allocator)

Today the roster's ownership is keyed by state id: `tools/content/data/world/ownership_v2.json` and the agreed files in `tools/content/data/world/ownership_v2_agreed/` (worker 6's lands in `worker6_east_south_sun_isles.json`, worker 3's in theirs) name a holder for each of today's 2,620 states, and `roster_v2_ownership.mjs` grows realms on today's state graph.
The rebuild changes that graph, so ownership is carried by area, not by id:

1. **Old ownership raster:** every land pixel gets the holder of its state today (agreed files first, then `ownership_v2.json`).
2. **Seeds of section 4 come from it:** each realm gets as many seeds as its agreed count, placed in its own land of the raster, its capital (for a continued realm) or seat fixed.
3. **New holder of each new state:** the holder with the largest share of the state's pixels in the old raster; a continued realm's capital state is that realm's whatever the shares.
4. **A carry table** `docs/plans/map_rebuild/state_carry.json`: every new state with its pixel shares by old state and by holder, its holder and why; every old state with the new states it went to. The agreed files are rewritten through it as new files for the new map (old ones kept as history), and each chapter's owner checks the realms whose count changed by more than one state.
5. **The allocator's checks re-run on the new graph:** every realm one body on land (island realms excepted), every continued realm on its capital, no realm short or over its agreed count by more than the carry's rounding. Where the carry breaks one of these, the allocator's chain step (its step 3) repairs it on the new graph, and the repair is listed for the lane that owns the land.
6. **Worker 4's script:** gets a `--graph` input (the new state graph from the scratch map) and a `--carry` input (the carry table) so it can run on the planned map before the write; its output on the planned map is the ownership the write applies.

## 7. State ids and everything that names them

- **Ids kept by overlap:** a new state takes the id of the old state it covers most, if that old state's largest share went to it; the rest take ids freed by merged states, then new ids from `hoi4_map_inspect` with `allocationRequests` (on the scratch root). The carry table records every id.
- **Inventory before the write:** every place that names a state id: the content builder's data (`tools/content/data/**` state ids, seats, sites, victory points), generated focus trees, decisions, events, scripted effects, the geography model's sites, the roster's `stateIdsHandedOut`, `unownedTaken` and the agreed files, the chapters' id rows (`east_lands.md` §6.4 and the others).
  A script greps them all and maps each through the carry table; every id that maps to more than one new state is listed for a human answer, never guessed.
- **Localisation:** `STATE_<id>` and `VICTORY_POINTS_<province>` for every new or renamed state and victory point; a kept id keeps its name unless the chapter renames the place.

## 8. What hangs on provinces and states

Each re-made from the new geometry in the same write:

- **Strategic regions** redrawn along the land (crests and coasts), every province in exactly one region, every state's provinces in one region, ids sequential; the relief lane's `climate.py` re-run on the new regions; `weatherpositions.txt` rows for every region.
- **Victory points:** each realm's capital and named places from the chapters' city tables placed by their sites, in the new province at that point.
- **Buildings, units, weather positions:** `regenerate_map_positions` (mode `replace`) for every province whose pixels changed.
- **Naval bases and dockyards** on coastal provinces with their sea-province row in `buildings.txt`; supply nodes and railways on owned land provinces, railways re-routed along valleys, never across an impassable line except at a gate.
- **Adjacencies:** straits re-checked on the new coasts; impassable rows recomputed from the new provinces (skill §5); the Wall's gates as its only crossings if the lead keeps the hard border; adjacencies.csv keeps its CRLF.
- **Cities, trees and rivers rasters** follow the new mask; `cities.bmp` spread round the new capitals.

## 9. The write

One scripted run per pass (the pilot, then the map-wide pass), inside the heavy slot, on the scratch root:

1. Build the planned rasters and files from the live map inside the script; take each live file's hash first and refuse to continue if any live file changes while the script runs.
2. Run the checks below on the planned files and the planned call; any failure stops the run.
3. Put the rasters, then one `hoi4_map_rewrite` call on the scratch root: `record_world_outputs` (adopt the new bytes); `update_province_definition` for every changed province (type, terrain, coastal, continent; a lake needs `terrain: lakes` and `continent: 0`); `move_state_provinces` and `update_states` for the new states and owners; `move_region_provinces` for the regions; `add_railway` for the new rails; `regenerate_map_positions` (mode `replace`) for every changed province; `record_world_outputs` again.
   If one call outgrows the tool, split it by land and re-check the combined result as one change (skill §7, a pass planned before another write).
4. `hoi4_map_inspect` (validation and the `province`, `state`, `strategic-region`, `coast` and `owner` render layers) on the scratch root after the call.
5. Copy the changed bytes back, prove the records, run the content build's map checks, commit.

**Checks on the planned call** (skill §6 and the validation list), all of them:

- no strategic region in more pieces than before; no land region of two provinces that do not touch;
- every port on a coast; no 2×2 block of four provinces; no new exclave on the province graph; no railway across an impassable row;
- no state emptied; every state one owner, every province in one state and one region;
- the coast scans of `coast_audit.md` clean of the listed groups; the border measures of section 4 met;
- the ownership checks of section 6 (one body, capitals, counts);
- every changed province's positions regenerated.

## 10. The game look

The lead's isolated Linux run (WSL lock, `ZIN_MEM_HIGH=4500M`, a `DRIVE_OVERLAY` of the scratch result, never the Windows game):

- the pilot boxes at near, middle and far zoom in daylight: coasts with no ruled edge, isles with whole tops, borders along ridges and rivers, no snakes;
- the political map mode for the realms of the pilot;
- the wrap band at far zoom (no stripe, no seam).

Nothing is called done until the owner has seen those captures beside today's.

## 11. Map tool routes used

| Route | Where | For |
| --- | --- | --- |
| `hoi4_map_inspect` (lookup, `allocationRequests`) | scratch root | today's ids, free state, province and region ids |
| `hoi4_map_inspect` (render: `province`, `state`, `strategic-region`, `coast`, `owner`; overlays `coastlines`, `ports`, `victory-points`, `railways`, `adjacencies`) | scratch root | pictures before and after, the checks of section 9 |
| `hoi4_map_rewrite` with `record_world_outputs`, `update_province_definition`, `move_state_provinces`, `update_states`, `move_region_provinces`, `add_railway`, `regenerate_map_positions` | scratch root, inside the heavy slot | the write |
| `hoi4_map_rewrite` `create_world` | not used | It regenerates the whole world from the geography model (25 to 30 minutes a write) and would throw away the owner-approved geography and ownership; the re-cut keeps both and changes only what this plan names. |

## 12. Open for the lead and the owner

1. Which relief candidate the borders follow (D or E, or a later one).
2. Whether province counts stay per state (this plan) or follow the base game's density by terrain (more provinces in lowlands, fewer in mountains).
3. Whether the Wall's crest is an impassable line with gates, and which other ranges are.
4. The band's width (96 px proposed by the wrap research) and its look (the style lane).
5. Whether straight coasts that the owner drew straight (if any) stay: the audit marks all of them, and a chapter or the owner may keep one.

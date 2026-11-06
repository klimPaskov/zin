# Map rebuild (owner review of 5 November 2026)

The owner found the in-game map unfaithful to their drawings: regions, coasts, lakes and Sunhot wrong, mountains invisible, terrain rough, borders scattered, a sea strip at the edges, the map wrapping like a globe, very long strait crossings, drawn labels baked into the terrain, region and sea names misplaced and misspelled, too few countries. The findings and the first diagnosis are in [README.md](README.md). This plan turns them into work.

## Where the fidelity is lost

1. **The cleaned layout** (`docs/reference/cleaned/Aoaz-clean-v3.png`, the owner-approved arrangement of 17 and 18 October) already flattens the drawings into flat colour patches: bays, peninsulas and island chains are lost.
2. **The geography model** (`tools/content/data/geography/aoaz.json`) describes the world as polygons measured on that layout, and the repair pipeline (`tools/content/geography/repair_model.mjs`, spec `docs/specs/01_map/05_geography_model.md` section 11.1) builds surface overrides from it. Wherever the warped drawing and the model disagree, the model wins (lead decision of 24 October), so the polygons overwrite the drawing.
3. **The edge bands**: `buildOverrides` writes four open-sea bands first, and HOI4 Agent Tools `map/world-edge.ts` adds its own. Spec section 1 asked for impassable cliffs where land runs off an edge and impassable edge sea elsewhere, so the implementation contradicts the spec.
4. **Crossings**: `coast_features.mjs` `findCrossings` accepts crossings up to 332 px (vanilla's longest is 19 px).
5. **Labels**: the drawing's lettering survives into the colour and terrain derived from it.

## Rebuild

The owner's drawing is the authority; the approved arrangement only says where each sheet goes.

| Step | What | Owner | Depends on |
| --- | --- | --- | --- |
| M1 | Label mask: find every drawn letter on the thirteen sheets (dark thin strokes on the sheet colour) and inpaint it from the surrounding colour before anything is derived; keep the readings for the name table | lead | |
| M2 | Sheet placement at full detail: warp each sheet from the 447 MB scan (`Erdae.png`) by the existing per-sheet transforms into the game frame, so coasts, bays, peninsulas, islands and lakes come from the drawing itself; the model polygons only fill land no sheet draws | lead | M1 |
| M2b | The Nether island moves west and south, away from the South Lands (K87) | lead | M2 |
| M3 | Edges per spec section 1: land that runs off the north or south edge reaches the edge and ends in an impassable cliff band; open water at an edge is impassable edge sea; east and west edges impassable with no adjacency across the wrap seam | lead + MCP worker (ZR-24) | M2 |
| M4 | Relief and terrain from the drawn colour classes (mountains as drawn ranges with real height, forests, deserts, snow), smoothed so slopes read natural; mountains visible in the map's own shading | lead + MCP worker | M2 |
| M4b | Strategic geography (K88): impassable states on really tall ranges and rough ground (the Great Wall of Aenor whole except its guarded passes; the ring round Hirolon open only to the south; other drawn high ranges), passes as narrow passable corridors with forts, borders that follow ranges and rivers, and a per-realm design of approaches, choke points and defences | lead + MCP worker | M2, M4 |
| M5 | Lakes from the drawn lakes (lake provinces, not sea zones; the Great Lake whole) | lead | M2 |
| M6 | Crossings at most 60 px; where the lore needs a crossing, narrow the drawn water there | lead + MCP worker (ZR-25) | M2 |
| M7 | Countries: one per drawn region the owner named, more where the drawing shows them; the great realms of K83 as the largest; fewer realms of men and elves, above all in the Cold, Magical and East Lands, and small realms of other creatures and cultures in every region (K84); borders along drawn rivers, ranges and coasts, every mainland realm one connected piece (Worshipdom's north-running snake gone) | lead | M2 |
| M8 | Names: region, sea and settlement names placed at their drawn labels and spelled as drawn (confirmed readings from M1); generated names only where nothing is drawn, from the per-people languages of the names lane | lead | M1, M7 |
| M9 | Map write through `create_world`, then states, buildings, colours (the colours lane recomputes neighbours), seeds | lead + MCP worker | M3 to M8 |
| M10 | Capture sweep: the map at three zooms and every map mode, compared with the drawing side by side | lead | M9 |

## How create_world reads the reference (ZR-26 answer, 5 November 2026)

With `reference` set, HOI4 Agent Tools classifies the image per pixel (`map/reference-world.ts` `extractReferenceWorld`): the coastline and the terrain class always come from the image (province terrain by majority vote, terrain.bmp colours, snow), moisture too; elevation and rivers come from the image unless a geography model is supplied. Drawn lettering becomes terrain because OCR only masks reliable English labels on a reduced preview. ZIN's route: pass the de-lettered, colour-classified scan from M1 and M2 as a palette-classified reference with `paletteMatch: "exact"` (no OCR; every pixel trusted as drawn), with `ignoreMasks` for any remnant. The palette contract and the layer split under a geography model were asked of the MCP worker.

Palette contract (MCP worker, 5 November 2026): ZIN supplies `reference.palette` (up to 64 `{kind, color}` entries; kinds sea, land, plains, forest, desert, mountain, snow, lake, volcano, hills, marsh, jungle; no river kind, rivers come from the model), every pixel exactly a palette colour, `fit: "frame"` at 5120x2560 (nearest-neighbour, classes stay exact). Exact mode turns off OCR, text masking, smoothing and political inference; workspace countries skip image ownership. Coast, province terrain, terrain colours, snow and moisture come from the image; elevation and rivers come from the model only, so painted mountains would set terrain but not height. Requested ZR-27: painted mountain, hills and volcano classes drive the relief with natural falloff.

Edges (ZR-24 answer, 5 November 2026): the engine always wraps east to west and no setting turns it off; an impassable adjacency row is not proven to block sea, so sea at the seam can't be closed. The fix is a new `edge.mode: "wall"`: a thin ragged band of impassable land along the east and west edges (states `impassable = yes`, linked to the nearest passable state, impassable rows across the seam, no sea touching the seam), styled by the land it meets (ice in the cold west and north, basalt at the Dead Lands, dunes or burnt cliffs in the east and south). North and south: `polarPx: 0`, so drawn land reaches the edge.

ZR-24 built (5 November 2026, HOI4 Agent Tools branch `claude/zr24-edge-wall`, released after 4.8.0): `edge.mode: "wall"` with a default wall width of 48 px (about 1.7 times the square root of the land province size; the seam columns themselves are land, so the seam is closed at any width); `edge.wallTerrain: "auto"` takes the terrain of the nearest drawn land in stretches (snow in the outer fifths where only water meets it, mountain elsewhere), or caller segments `[{y0, y1, kind}]`; a fractal inner edge; heights rising from 150 to 230 toward the seam; wall states impassable enclaves linked to the nearest passable state. North and south: `polarPx: 0`. Before the map write: no city in the band and no capital in a wall province. To check in game: how the engine draws the wall at the seam, and fleet paths along an impassable coast.

Impassable terrain (ZR-28 answer, 5 November 2026): already in HOI4 Agent Tools, range lines with `barrier: "impassable"` (impassable rows across the line, except inside its passes), `profile: "wall"` (no province straddles the line), `closed: true` rings, and `passes[]` with relief saddle `width` and `depth` and `fort` 0 to 5. So the Great Wall of Aenor with four gates and Hirolon's ring with its southern pass can be modelled now. New in ZR-28, built together with ZR-27 after ZR-24: impassable areas (model polygons or a painted `impassable_mountain` kind, which also counts as mountain terrain) as impassable enclave states; corridor passes through them; a reachability check per realm; impassable areas as the highest ground.

ZR-27 and ZR-28 part 1 (MCP worker, 6 November 2026, branch `claude/zr27-28-relief-impassable`, after 4.9.0 with the wall): `create_world.relief.painted` raises painted mountain, hills and volcano classes into the relief (blurred over `falloffPx` 24, ridged crests and saddles, no spikes or class-edge cliffs; steepest step about 12, mean about 1.9 against vanilla's 2.69; snow on painted mountains above 232 at the equator to 140 at the poles); model rivers route around the drawn ranges. Impassable land from the palette kind `impassable_mountain` (also mountain terrain) or model `regions[]` with `impassable: true`: impassable enclave states, the highest ground, capitals and ports kept off it, warnings `MAP_REALM_CUT_OFF` and `MAP_REALM_ENCLOSED`. Not yet (part 2): pass corridors through impassable areas; until then gated passes use range lines (`barrier: "impassable"`, `profile: "wall"`, closed rings) and massifs without gates use painted or region impassability.

## Decisions this needs

- The lead decision of 24 October ("the model wins") is reversed: the drawing wins, the model fills gaps.
- Sunhot and every sheet keep the owner's drawn shape; the approved arrangement only places them.
- Requests ZR-24 (edge bands), ZR-25 (crossings) and ZR-26 (layers and labels) were filed with the MCP worker on 5 November 2026.

## Acceptance

A capture of each region next to the same region of the drawing: coastline, lakes, mountains and borders recognisably the owner's; no sea strip at any edge; no crossing over 60 px; no lettering in the terrain; names where the drawing has them.

## Progress (6 November 2026)

| Step | State | Where |
| --- | --- | --- |
| M1, M2 | Done (68afe1a0). Every registered sheet placed at the scan's resolution, lettering removed, joins resolved from both sides; Sunhot keeps its drawn shape (`SHEET_OVERRIDES.sun`: the Ihuj Islands and the Sunhot land, its pale Sea of Gods read from the pencil coastlines); the Hiloron ring closed along the coast (K89, `RULINGS`); crayon specks merged. | `tools/content/geography/drawing_surface.mjs`, numbers in `import/drawing_surface.json`, rasters and the palette picture in the git-ignored `.tmp/drawing_surface/` |
| M5 | Built. Each model lake becomes a marker at the drawn lake it names (`convert_for_import.mjs` `matchDrawnLakes`), so the map write lays no lake of its own over the drawing; Soun Lake and the Lake of Mirolon are held back (the drawing draws no lake there). A whole Great Lake as one province needs a tool option (asked of the MCP worker). | `import/aoaz.geography.json` lakes |
| M7 | Built. Realm territory grown over the drawn terrain (`tools/politics/realm_territory.mjs`): drawn ranges, rivers, lakes and colour-region edges cost more to cross, a ground noise keeps open plains from straight bisectors, canon exclusions are soft walls, wild lands keep only their rough drawn ground; capitals more than 150 px from every drawn label of their realm move onto the realm's own label; sent as each realm's claim. | `tools/politics/realm_seeds.mjs` (step 1b and 9) |
| M8 | Seas: a confirmed drawn sea label names the sea it lies in (`nameSeasByLabels`, the owner's naming rules kept); point features on the drawn water move to the drawn land; capital sites stand at their realm's capital, other sites and volcanoes at the one drawn label of their name. Capitals at drawn labels: M7. | `convert_for_import.mjs`, `drawing_surface.mjs` `writeMapGeography` |
| M4b | Hiloron ring built: a closed impassable wall traced on the drawing with the Hilorn Gap and its fort (`STRATEGIC_RANGES`); the Great Wall of Aenor stays the model's impassable range. Impassable areas (Ashen Waste, dune sea) wait for ZR-28. | `drawing_surface.mjs` |
| M3, M4 | Waiting for the installed HOI4 Agent Tools 4.9.0 runtime (edge wall, ZR-24; tagged, not installed) and the ZR-27/ZR-28 release (painted relief, impassable land, one-province lakes). The palette call asks for `edge.mode: "wall"`; previews on 4.8.0 use `edge.mode: "none"`. | `drawing_surface.mjs` `EDGE`, `paletteCall` |
| M9, M10 | After M3 and M4. | |

The map write reads a private geography (`.tmp/drawing_surface/geography.json`, `writeMapGeography`): the tracked import geography with its lands redrawn on the drawing surface, so the model's coast agrees with the picture's. Nothing derived from the drawing's pixels is committed: the tracked files hold numbers, markers and the model's own polygons.

Open for the owner: the roster growth of K86, K87 and K90 (about 125 new small realms with their peoples, flags, portraits and trees) is roster work outside the map rebuild; the map leaves the wild lands and pockets of `strategic_geography.md` for them.

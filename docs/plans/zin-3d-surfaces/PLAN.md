# ZIN 3D surfaces for the trailer: plan and decisions

**Disposition (23 November 2026):** closed: the trailer surfaces of 6 and 7 November 2026 were a one-night lane; 3D work now follows owner answers 151 and 176, and trailers wait for the final game (answer 167).

Session started 2026-11-06 23:30 local; trailer hand-over 06:00 on 2026-11-07 (one extension to 07:00). Scope: lore landmarks (buildings on the map), one ship, one aircraft-slot creature. All Blender-authored, no Meshy credits.

## How HOI4 shows each kind (read from vanilla, read-only)

| Kind | Vanilla route | ZIN route |
| --- | --- | --- |
| Landmark | `common/buildings/01_landmark_buildings.txt` (`spawn_point = landmark_spawn`, `level_cap province_max = 1`, `only_display_if_exists`), entity `building_<building id>` in `gfx/entities/landmarks.asset`, pdxmesh in `landmarks.gfx` (shader `PdxMeshAdvancedSnow`, scale 0.3), placed by `history/states/N.txt` `buildings = { <province> = { <id> = 1 } }` and one `N;landmark_spawn;x;y;z;rot;0` row in `map/buildings.txt` | Same. ZIN already has `landmark_spawn` (`disable_auto_nudging = yes`) and a stub `zin_interim_landmark`; this work adds the real landmarks. |
| Vanilla landmark size | Big Ben mesh 3.7 x 3.7 x 20.2 m source, colosseum 14.5 x 14.3 x 7.1 m, 1.0k to 3.4k vertices, collision box as second shape, entity scale 0.3 | Stay inside the colosseum footprint (about 14.5 m source) and 3.4k vertices. |
| Ship | `<hull or sprite>_entity` in `units_ships.asset`, states idle, move, attack, defend, death | ZIN galley hull `zin_hull_galley` (screen ship, Aenor and lake navies). Entity `zin_hull_galley_entity` family. Static mesh with an `idle` state. |
| Aircraft | `<equipment name>_entity`, `<sprite>_entity` in `units_planes.asset`, scale about 0.144 | ZIN air slot is the dragon flight (`zin_dragon_equipment`, CAS) and griffin riders (`zin_griffin_equipment`, fighter). One dragon. |

## Choices (made by this session, recorded as proposals, never as canon)

Lore anchors read: `docs/lore/vault/08 - Artifacts/Castle of Yeldenne and Glo.md`, `docs/lore/regions/cold_lands.md`, `middle_lands.md` sections 2.3 and 3.3, Hirolon in `middle_lands.md`, `docs/design/overhaul.md` (navy of galleys and longships, beasts instead of aircraft).

1. **Castle of Yeldenne** (state 375, victory province 1023). Established: Horos's castle in a high valley of the Cold Lands, the green crystal Glo, the dark throne hall, the drawn armour is yellow-green with thorn-like helm details. Proposed look: a steep-roofed dark-stone keep ringed by a snow-capped curtain wall, thorn-like spires echoing Horos's helm, a lantern at the keep's crown lit green. The halls beneath are not shown (their name is open).
2. **Palace of Parim, the Golden Court and the House of the First Light** (state 1060, victory province 8584). Established: palace on the cliff above the lake, Golden Court completed 4A 1733 (proposed in the dossier, [FC] IV), House of the First Light as clinic, grain store and school in every town. Proposed look: a cliff-bluff plinth, a long gilded hall with copper-gold domes, a lamp tower at the centre.
3. **Beacon-Cairn of Hirolon** (a Hirolon state, to pick). Established: giants keep a stone for every year of a giant's life, the cairn-fields are the oldest records, decision "Raise the Beacon-Cairns" is proposed. Proposed look: a giant-stacked grey cairn mound with a standing-stone ring and a beacon bowl.
4. **Galley of Aenor** (`zin_hull_galley`): oared galley, one square sail, ram, painted shields along the rail. Stretch: Vindael longship.
5. **Dragon of the flight** (`zin_dragon_equipment`): a drake in flight, wings spread. Stretch: wing-beat clip.

These are visual proposals: each sits in the vault's Proposed class until the owner adopts it.

## Method

Headless Blender 5.1 with io_pdx_mesh (extension path in the adapter config), parts built from procedural geometry, procedural material baked to one 1024 or 2048 diffuse, normal and spec derived from it, DXT5 DDS, `PdxMeshAdvancedSnow` for buildings. Render with Cycles or EEVEE for turntables. Review by fresh Sonnet agents from images only.

## Change of route (7 November 2026, 01:00): Meshy for every model

The maintainer moved the work to Meshy (hand modelling costs more usage than credits). Credits: the shared ledger's stop is the full 1,100; this session logs each paid step before it runs (`meshy-credit-ledger.md`, rows tagged ZIN surfaces). Concept images come from the ChatGPT-login image route (`docs/assets/zin_surfaces/concepts/`), the models from `meshy_job.py` (meshy-t2.5 smart topology, textured, 15 credits each, through the kit's app-owned MCP route), and Blender only imports, scales, orients, checks, repacks the PBR maps for HOI4 and exports (`glb_to_pdx.py`). The three landmarks, the galley and the dragon that were started by hand before this change are kept as fallbacks only (`castle_yeldenne.py`, `parim_palace.py`, `hirolon_cairn.py`).

Trailer order and this night's picks (all lore choices are mine, all proposals):

| Order | Category | Tonight | Lore call |
| --- | --- | --- | --- |
| 1 | Lore landmark | Castle of Yeldenne, Golden Court of Parim | as in the choices above |
| 2 | City model by culture | an Aenor city quarter (cream plaster, red tile, a gold-domed temple, a guild clock tower) | Lake Aenorans build in plaster and timber under red tile (Middle Lands dossier, crafts) |
| 3 | Map building | forge works (stands for the arms factory), harbour with a slipway (naval base) | forges and shipyards are crown works at Parim's lake yards; blue-and-trident pennants for the sea service are proposals |
| 4 | Ship | galley of Aenor | navies of galleys and longships (overhaul design) |
| 5 | Air unit | dragon | dragons of Dragon Mountain, free allies of the elves (bestiary) |
| 6 | Supply transport | ox-drawn covered wagon train, in place of the locomotive | there are no steam engines in Aoaz; Kingson mules and oxen draw the carts (bestiary) |
| 7 | Trees, bridges, other map pieces | not started | |

Plan beyond tonight (the full category list, in order): the remaining landmarks (Hirolon beacon-cairn, the gate at Kingson, the Moot Tree of Selen), city meshes for every culture (Coldic ice-clan halls, Gunwyn sea towns, Ember forts, giant stonework, elf tree-cities, dwarf holds), map buildings (forts and bunkers, air bases as dragon roosts, anti-air, radar as watch-beacons, rocket sites as siege works, refineries, supply hubs, ports), ships (galley, longship, great warship, raider, transports), air units (dragons, great eagles, griffins, Aenor's flying machines once its technology allows), supply transport (ox wagons, river barges, pack trains), trees, bridges and other map pieces. Out of scope: weather, waves, map border and effects.

## Result of the night of 6 to 7 November 2026

Every model below is a Meshy generation (concept image from the ChatGPT-login image route, `tools/zin3d_surfaces/meshy_job.py`), repacked for HOI4 by `tools/zin3d_surfaces/glb_to_pdx.py`. Credits: 195, which is 13 generations at 15 each (8 first generations on meshy-t2.5 smart topology, 2 retries of those, 3 on meshy-6-lite standard topology) and nothing else; the shared ledger has every line. The three landmark and galley models that were started by hand in Blender before the change of route are kept in `tools/zin3d_surfaces/` as fallbacks only (`castle_yeldenne.py`, `parim_palace.py`, `hirolon_cairn.py`) and are not installed.

Key finding: smart topology (t2.5) leaves open sheets, holes and torn cloth in architecture, ships and creatures (about 20,000 non-manifold edges each, black voids once back faces are culled); standard topology on the lite model (same 15 credits) came out watertight and clean. The three best assets are the lite generations.

| Asset | Source generation | Independent review (fresh Sonnet, images only, fixed checklist and cameras) | State |
| --- | --- | --- | --- |
| Castle of Yeldenne (landmark, state 375) | lite standard, 30,000 triangles requested | no holes or black voids in the four standard frames; 7 residual notes (roof wedge, a slanted lean-to panel, chunky merlons, clustered finials, soft close-up texture) | closest to passing; taken out of the mod on 8 November 2026 (not accepted, 3D work paused by the owner), files recoverable from commit f7e12560 |
| Golden Court of Parim (landmark, state 1060) | lite standard | no holes; residual notes: smeared arcade interior and pavilion doors at close range, jagged pennants, crumpled water edge | closest to passing; taken out of the mod on 8 November 2026 with the castle |
| Galley of Aenor (ship) | lite standard | no geometry findings; residual notes: soft sail texture, lumpy rail and mast base at close range, cluttered prow | closest to passing; model and entity files taken out of the mod on 8 November 2026 with the landmarks |
| Dragon (air slot) | t2.5 | visible: torn membrane at the wing root, black wedge at the root, black slivers on the spine | not accepted |
| Ox wagon (supply) | t2.5 | visible: white fur-card shards at the oxen's shoulders, torn canvas edge, black rear opening | not accepted |
| Aenor city quarter, forge works, harbour | t2.5 | black floor and wall voids, torn roofs | not accepted (not re-generated: credits spent) |

No asset reached literally zero findings: the reviewer always listed close-up texture softness. The standard applied here: no hole, black void, floating or inside-out part in the map, front and side frames. The maintainer decides whether the residual close-up notes are acceptable; nothing is in the accepted folder of the trailer hand-over.

Placement without touching generated files: new spawn point `zin_landmark_spawn` (automatic nudging), `common/on_actions/zin_landmarks.txt` raises the buildings once at game start, exact `map/buildings.txt` rows for the map generator to adopt are in `buildings_rows.txt`. Never run in the game: on 8 November 2026 the lead took the landmark buildings, the startup effect, the entities, the meshes and the localisation out of the shipped mod, because no asset was accepted, the asset gate failed on their missing manifest and job records, and the owner paused 3D work until the rigging and animation tool bake-off. They return from commit f7e12560 together with their acceptance records.

Next (beyond tonight): lite regenerations of the dragon, the wagon, the city, the forge and the harbour; Hirolon cairn; hole-free ships by hull (longship, great warship, raider); more city meshes per culture; wing-beat and oar clips in Blender where Meshy cannot.

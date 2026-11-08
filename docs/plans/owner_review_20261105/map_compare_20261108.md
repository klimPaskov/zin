# Map comparison with the drawing (lead, 8 November 2026)

The lead's region-by-region check of the map written on 8 November (7507bc8c, HOI4 Agent Tools 4.11.1) against the owner's drawing, for step M11 of [map_rebuild.md](map_rebuild.md). The side-by-side pictures contain the owner's drawing, so they stay in the lead's private scratchpad and are never committed; this note keeps only the measurements.

## Method

Each drawn sheet was cropped from `docs/reference/originals/Erdae-working.jpg` by its box in `tools/content/data/geography/sheet_registration.json` (the `after` transform) and set beside a political render of the same world box. The render shades each province of `map/provinces.bmp` by its state owner's colour from `history/states` and `common/countries`. Coast contact was measured on the province bitmap: a land province is coastal when it shares a pixel edge with a sea province of `map/definition.csv`. The in-game captures of the M10 sweep were read beside both.

## Findings

The owner's verdict on the Middle Lands side by side (8 November 2026): "These completely disregard terrain and are jigged and a lot of realms are missing." The realm borders are not final. They come from seeds grown by weight over the land (`tools/politics/realm_territory.mjs`, with a ground noise), so realms grow as round blobs with saw-tooth edges wherever the seeds fall, not along the drawn regions. Olodor's round realm sits in the middle of the drawn Rush plain, and Aenor's single colour covers the drawn Hung, Novez and Grant. Drawn and named regions with no realm in the roster: Hung, Novez, Grant, Peturion, Perlona and Stone Forest in the Middle Lands alone (the vault defines none of them otherwise). The drawing's own region edges (its colour patches, bounded by the brown ranges and the rivers) are the borders.

| # | Region | Finding | Evidence | Rule |
| --- | --- | --- | --- | --- |
| 0 | Every sheet | Realm borders ignore the drawn regions and terrain, are saw-toothed, and many drawn regions have no realm | See above | The owner's verdict of 8 November 2026 |
| 1 | Middle Lands, Hirolon | Hirolon still has a coast | Provinces 9556 (Western Hiloron Mountains Foothills) and 9783 (Torunalos) share edges with sea zones 9651 and 9859. The wild crest `hiloron_ring_coast` of `realm_seeds_report.json` does not cover them. | K89: Hirolon is landlocked, its only way in the ring's southern pass |
| 2 | Every region: the red dashed rows | The rows the owner saw across the Great Lake cover the whole map, land and sea. They are the 596 "World rim" impassable adjacencies of `map/adjacencies.csv`: each joins a province at the west edge (x about 8) to one at the east edge (x about 5118) to seal the wrap seam, has no coordinates (-1), and the engine draws it as a crossing line across the whole map (the Linux window of 8 November, captures `d00`, `d1`, `d2`). The Great Lake itself is clean: its outline matches the drawing and its province, terrain and heights are as vanilla's lakes | M3 (the seam sealed without crossings), K95 |
| 3 | Magical Lands, Worshipdom | Worshipdom is still one long north-to-south strip | 200 provinces, x 3404 to 3727, y 1127 to 1869 (742 px tall, 323 px wide), capital at the south end (3532, 1807) | M7: the north-running snake is gone |
| 4 | Islands | Three realms hold little or none of the island the model names after them | Verde holds 0% of `land_island_012`, which Elvana holds; Verde stands at its drawn label (1276, 2024). Adel holds 13% of `land_island_006`; The Lens holds the rest, 55 px from Adel's seat. Varnondor holds 47% of `land_island_002`; Wennarith holds the rest. Either the model's island names or the seeds are wrong | The drawing places each realm |
| 5 | Triton's Islands, Lands of the Sun | These two sheets register worst | Label agreement 0.58 (Triton's, 24 labels failing) and 0.55 (Sun, 40 failing); every other sheet scores 0.87 or more | M2 |
| 6 | Open sea | Straight-edged lighter bands cross the open sea at mid zoom | Part of it is the rim lines above; the rest looks like weather over straight-edged sea regions (846 strategic regions, four times vanilla's count). Check after the rim lines are gone | The owner's verdict that the map looks artificial |
| 7 | Sweep | The far zoom did not zoom out | `maprebuild2-07` and `-08` are identical | M10 needs a whole-map view |

The Middle Lands otherwise follow the drawing: Selen in the north, Kon'o'ri in the east, Huhun south-east of the lake and Safeton on the south coast stand where they are drawn. Aenor holds the drawn Rush plain with its chartered dominions around it, as the roster has it.

## For the next iteration (M11, on HOI4 Agent Tools 4.12.0)

0. Borders from the drawing, not from growth. Segment every sheet into its drawn regions: each crayon colour patch, bounded by the brown ranges, the rivers and the colour edges, carries the drawn name it holds. Each named region is one realm's land. Use the realm the roster already has when there is one, and propose a new realm when there is none (the lead adds it to the roster with a tag audited against vanilla and the mods, its people from the drawing and the vault, and a flag; where the roster makes it a dominion, like Aenor's around Rush, it stays a subject). Realms of other peoples that the drawing does not show (K84, K87) take a drawn region or part of one that suits their people, never a blob dropped into another region. State and province edges follow the region edges, so the borders read as drawn, smooth along ranges and rivers; drop the ground noise. A check: the share of each realm's land inside its drawn region, and of each drawn region held by its realm, with a floor the build enforces. The first deliverable, before the rest of M11, is the list of named drawn regions on every sheet in world coordinates (name, area, outline source, the realm holding it now or none). From it the lead adds the missing drawn-region realms and K94's 122 creature realms to the roster (K96), and M11 then places them.
1. Hirolon: give the ring's coastal provinces to the wild crest (or the outer neighbour), and add a check that no province of a realm the rulings call landlocked touches a sea province.
2. The seam: seal the wrap seam without cross-map adjacencies (HOI4 Agent Tools fix), so no dashed line crosses the map; then look at the terrain's black ink-like blotches (the close capture near Delbiz) that make the land look artificial.
3. Worshipdom: break the strip into the shape the drawing gives the realm, or record why it is long.
4. Islands: decide for each of the three whether the model's island name or the seed is wrong, and fix that side.
5. Re-register the Triton's Islands and Sun sheets until their label agreement is near the others.
6. The sea bands: find the cause and remove it.
7. Keep the open items of M9: `inheritedContinents: "drop"`, Vindael reached only by sea, the held rivers `river_sunwater` and `river_orewell`, and the 7.1% placeholder names.
8. The sweep: a working zoom-out, and close captures of Hirolon's ring, the Great Lake, Lake Lozo and Worshipdom.

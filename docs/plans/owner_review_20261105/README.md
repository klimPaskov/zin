# Owner review of 5 November 2026 (Windows game, ZIN at 642332f8)

**Disposition (23 November 2026):** closed as the record of the owner's review of 5 November 2026; its open findings were taken up by the audits of 21 November 2026 (`docs/plans/audit_20261121/ASSESSMENT.md`) under the owner's brief, which supersedes it.

The owner played ZIN on Windows for the first time and found the problems below. Every item is an owner finding: each lane fixes it, proves the fix in a Linux capture compared with the owner's reference, and records the proof here. Nothing is "done" on an offline render alone.

The owner's words, grouped. Screens in `screens/` (menu and country selection); the map screenshots were shown in chat only and are described in the map section.

## Interface

- The main UI has not been fixed. The ZIN logo and the banner under it look out of place (`screens/menu_logo.png`).
- Random yellow circles: a column of gold rivets floats over the menu background (`screens/menu_side_circles.png`); the menu buttons carry rivets too (`screens/menu_buttons.png`).
- The UI is ugly and its layout random, with overlapping elements. Country selection (`screens/country_select.webp`): the land filter tabs truncate and overlap ("Cold L", "West I", "East L", "Dark I", "Magica"), "Middle" hangs outside the tab row, "Other countries" shows an empty portrait frame and a torn flag, the information column, the portrait and the focus icons float with no grid, gold dots sit on every portrait and flag.
- "Aren't you using the renders of the MCP server to fix stuff?" Offline renders were not compared with the game; every screen must be checked in a real capture.
- Many UI surfaces reuse the same icons, especially one empty circle used everywhere.
- The buttons are ugly: the yellow knobs (gold rivets on every button's corners) are too prominent (owner, 5 November 2026, on the Back to Menu, Load and Options buttons of the setup screen). Every button style needs a quieter design: no corner knobs, a calmer plate.
- Victory points for towns, cities and capitals all look the same.
- "Why is every icon and UI surface in some circle? That is ugly and unoriginal." The round bronze socket stands behind 631 vanilla sprites, and the generated focus, idea and technology pictures are round medallions.
- Many other UI issues: fix them all autonomously before the owner has to list them.

## Focus trees

- The focus tree has overlapping elements and nothing feels connected: everything feels isolated (screenshot shown in chat, Aenor's tree: four separate blocks, each a small cluster with its own root; crowded rows where labels and icons collide in the top block; few lines between blocks; long empty gaps).

- Opening the focus screen turns everything dark (the screen darkens on click).

## Flags

- Flags look rough and jagged (torn edges); they must be rectangles.

## Portraits

- Portraits are badly cropped. Owner on the framing: "the portraits still must zoom to the face, not show the full body. Its just the head shouldn't and other parts shouldn't just get cropped unnaturally that doesn't look intentional." Close face framing; the whole head inside the frame; any cut at the edge must look intentional (across the upper chest, never through face, chin or ears).
- All portraits look the same: one of the owner's references was reused for every leader. Elves all use one portrait.
- Orcs, yetis and other non-human peoples look too human.
- The owner's references are inspiration only: one reference may inform at most one country, and other portraits must use it completely differently.

### Diagnosis (5 November 2026, read-only audit)

- References fan out: 21 of the 30 owner drawings that reach a character inform two or more countries. The two orc cards reach 15 countries each; one elf card (`IMG_20261023_112750`) backs all 17 elf sheets in 11 countries.
- Men (364 of 629 pool members, 92 sheets) cite no owner drawing at all and share one prompt skeleton; the spec's men card 27 is never used.
- The crop is a brightness blob (max channel above 34) resized with centre gravity, so dark hair, crowns and shoulders are cut; named crops start at the source's top edge (`AEN_zin_ruler` box `190,0,830,862`), so crowns touch the frame. Code: `tools/content/lib/sheets.mjs` `findRegions`, `cropRegion`; `modules/art.mjs` `slicePoolPortraits`.
- Non-human anatomy is not checked after generation: several orc and goblin cells are older men with green paint; the God Forest Keepers ruler is an elf face (against Q-106, spirits); a dead portrait is a living old woman (against Q-107).
- `portraits/zin_portraits.txt` gives all 55 elf-realm blocks the same four legacy sprites from one external sheet.
- The 63 design-reference generations behind the named figures record gpt-6-astra (owner rule: luna only).
- Counts: 179 pools, 629 members from 176 sheets plus 10 named images; no byte duplicates; the sameness is shared framing, palette and prompt, not identical files.

Fix plan: a reference ledger (each owner drawing assigned to exactly one country, the build fails when a drawing reaches a second); men get owner-referenced and per-cell varied sheets; non-human sheets 2-up with per-cell anatomy and a rejection check; a fixed-geometry crop (headroom at least 8%, eye line about 38% of the frame, figure at most 80% wide; named sources padded upward); the legacy elf sprites retired; God Forest Keepers as spirits and the dead as skeletal; the astra design rows replaced with luna. Generation waits for the image route.

## Names

- Faction names are modern and bureaucratic (Concord, Treaty and similar).
- City names are too similar across peoples: men's names sound elven and the reverse.

## Map (screenshots shown in chat)

- The map is rough, wrong and unfaithful to the reference map (`docs/reference/originals/`, private): regions are wrong, lakes and other natural features are wrong and ugly, mountains are barely visible, terrain is unnatural, rough and steep.
- Borders are unnatural; countries feel scattered. Worshipdom's territory snakes north. There should be more countries.
- Country colours are wrong: Zol's Mistake must be black; many countries have no colour of their own.
- The map wraps like a globe: one can sail from the Tornado Islands to the East Lands, and many lands are cut off.
- Sunhot Island looks completely different from the owner's maps.
- Many errors on load.
- The land masses must run off the map edges, giving the illusion of uncharted territory beyond, as in the original maps; the game shows a rigid strip of sea along the edge instead (`screens/map_south_edge_sea.png`, `screens/map_edge_sea_2.png`). The approved layout (`docs/generation/assumptions.md`, wider central sea, point 3) already says the edge rows continue the lands.
- Remove the very long strait crossings (`screens/map_long_strait.webp`). Measured in `map/adjacencies.csv` (pixels from start to stop): Mirolon Sound 332, North Mouth of the Rift 146, Leren Mouth 120, Southern Dark Strait 89, Pollos Passage 87, The Rift Narrows 64, Northern Dark Strait 64, The Narrow Strait 43; the other 25 are 24 or less. The file is the map generator's (`.hoi4-agent-world.json`), so the fix goes into the map generation, not a hand edit.
- "Why is this even a region of sea?" (`screens/map_puvulan_sea_artifacts.png`): near Puvulan the sea shows a pale raised shape with a dark trench and brown streaks, and an orange line runs around it at right angles. The map's layers (provinces, heightmap, terrain, colormap) disagree.
- Place names written on the drawings are still baked into the terrain: the drawn label letters show as dark marks in the terrain colour (screenshot in chat: a word drawn in red-brown across yellow desert beside a river). The cleaning step must remove every drawn label before terrain, colour and height are derived.
- A lot of region and sea names are misplaced and misspelled (compare with the drawn labels on the reference).
- Seen in the screenshots: white void bands crossing the map diagonally (no terrain drawn), blocky rectangular terrain patches over Aenor, the big lake drawn as a few huge sea-zone polygons, a bright sun-glare blob in the central sea.

### Map diagnosis (5 November 2026, read-only, first pass)

- Edge sea: by design, and against the owner. Spec R-18 (`docs/specs/01_map/05_geography_model.md` line 678) turns the four wrap bands into open sea, and HOI4 Agent Tools `map/world-edge.ts` applies an open-sea edge band (`polarPx`, `bandPx`). Measured pure-ocean bands: top 72 rows, bottom 76, left 244 columns, right 240. This contradicts the approved layout (lands run off the top and bottom edges).
- Globe wrap: the east and west bands are sailable sea, so the engine's horizontal wrap is open. They must be impassable instead (mechanism to be confirmed in the installed documentation).
- Long straits: vanilla's longest coordinate crossing is 19 px (Kiel); ZIN has 8 over 40 px. Generator: `tools/content/geography/coast_features.mjs` `findCrossings` (line 443) with `STRAIT_SHORES`; the spec allows the Narrow Strait 40 to 60 px. Cap at 60 and narrow the water in the model where the lore needs a crossing.
- Puvulan artifacts: the layers agree (sea pixels above sea level are a 1.1% shore ramp, at most height 93); the pale shape, trench and brown streaks match the engine's weather sprites (`map/weatherpositions.txt`, tornado and dust). To confirm in a capture.
- Fidelity (lead, side-by-side of the owner's drawing, the cleaned layout `docs/reference/cleaned/Aoaz-clean-v3.png` and the game's land mask; comparison images kept private in the session scratchpad because they embed the drawings): the shapes are lost in two steps. (1) The cleaned layout already simplifies the drawings into flat colour blobs: coastlines lose their drawn bays, peninsulas and island chains, regions become patches of terrain colour. (2) The game's land mask simplifies again: the edge sea bands push every coast inward, Sunhot and the southern lands become rounded blobs that no longer run off the edge, small islands merge or vanish, the drawn lakes become holes. The map must be rebuilt from the drawings themselves at full detail (the 447 MB `Erdae.png`), keeping only the owner-approved arrangement (moves, mirroring, the widened central sea), with no simplification step and no edge sea.
- Not yet explained: the white void bands, the blocky terrain over Aenor (heightmap statistics are vanilla-like; the mod's `map/terrain/` has only the colormaps), the lakes, the sun glare, Sunhot and the regions against the reference, the borders and Worshipdom, the colours, the orange line.

### Flags, names, colours and icons diagnosis (5 November 2026, read-only)

- Flags: the TGAs are clean opaque rectangles; the torn edge is the vanilla masked shield sprite the country selection draws them through (`GFX_flag_small2`, `maskedShieldType` with `flag_overlay_small.dds` and `shield_small_mask.tga`, at `interface/frontendgamesetupview.gui:209`; `GFX_player_flag` at `:2183`). Fix: unmasked flag sprites wherever a rectangle is meant.
- Faction names: hand-written in `tools/content/data/diplomacy.json` (Middle Kingdom Concord, Leren Compact, Northern Accord, Noris Treaty, Stabilo Pact, Dark Sea Accord, The Noon League, The Pupor Charter, The Warden League, fallback "The League" and others).
- City names: all 29 languages share one settlement pattern table; men's and elven languages share element forms, stems and endings; the "chart" and holy layers give men and elves the same aenoran names (15% and 10%); the uniqueness check only blocks near-duplicates. Dwarves and orcs stay distinct. Code: `tools/content/lib/language_generator.mjs`, `modules/names.mjs`, `data/world/languages.json`.
- Colours: every realm takes its culture's first palette colour (`modules/countries.mjs:86`), so 155 countries have 77 colours; 28 exact-duplicate groups cover 106 countries, and 119 more pairs are nearly identical. Zol's Mistake is `{ 10 10 12 }` in source; why it did not show black needs a capture.
- Victory points: the reskin gives all 20 frames of `GFX_onmap_victorypoints_strip` the one cell `socket_round_lit`, so every tier draws the same circle.
- The empty circle: `ui-sockets/socket_round_lit` stands in for 631 vanilla sprites (1,136 slots). Of 955 multi-frame strip rows, 485 repeat one cell in every frame (`lib/ui_plan.mjs` `iconSocket`, `repeatFrames`, `socketCell`).

### Circles and flags (lead, 5 November 2026)

- Flags: fixed in the plan. The overlay and mask textures of every masked shield (`flag_overlay*.dds`, `flag_small*_mask.tga`, `shield_*_mask.tga`, the unit counter's `onmap_unit_flag_mask.tga` and others, 22 rows) are engine data and are kept vanilla (`lib/ui_plan.mjs` rule `flag_mask`). The reskin had painted bezel art over them (overlays 30% solid against vanilla's 1 to 2%) and cut the small masks to half, some into a round socket. Not yet built, applied or captured.
- Circles: `lib/ui_plan.mjs` `chromeRole` turns every small icon or button it cannot classify into an empty generated socket (`iconSocket`, also the fall-through at the end). 1,338 rows draw from the socket sheet; by a centre-detail measure at least 938 of them replaced a vanilla pictogram (plane, ship and unit icons, map building icons, the padlock, technology markers, battle modifiers, warning icons), and shape-only pictograms (navy silhouettes, category icons) add more. The measure is in the session scratchpad (`socket_rows.json`). Owner decision K82 ("Wait for ZIN art"): no vanilla stand-ins in the meantime. Fix: a socket only where vanilla draws an empty frame or background; every pictogram becomes a ZIN pictogram in its own shape (icon lane), and the generated focus, idea and technology pictures stop being round medallions.

### Colours fix (5 November 2026, lane done, not yet applied)

Each realm's map colour starts from its own banner's field tincture and is placed nearest that colour while staying at least ΔE 25 from every land neighbour and ΔE 8 from every other realm; Zol's Mistake is fixed at `{ 10 10 12 }`; `color_ui` lifts dark realms to lightness 45 for the interface. Code `tools/content/lib/map_colours.mjs`, thresholds `tools/content/data/world/map_colours.json`, test `tools/content/map_colours.test.mjs`. Before: 77 colours for 155 realms, 28 duplicate groups, 107 of 241 neighbour pairs too close. After: 155 distinct, none too close. Zol's grey look in game is most likely the colour-map overlay washing dark colours out (spec `docs/specs/01_map/04_map_overhaul_plan.md`); to check in a capture.

## Realms (owner, 5 November 2026)

- The great realms are Aenor, Noris, Lerendor, Coldor, Buldor, Gala, Puvulan (Volgan's), Zol's Mistake, Worshipdom and the Magical Forest (K83). The country selection featured Mirolon and Goldoroth and left out the East, the West, the North and the Sun lands.
- Too many realms of men and elves everywhere, above all in the Cold Lands, the Magical Lands and the East Lands, and no small realms: add smaller realms of other creatures and cultures (K84). This joins the map rebuild step M7.

## Capture sweeps

- **Sweep 1** (5 November 2026, commit 42874b4d): 25 of 35 captures (the ten map-mode shots were dropped: their names had an uppercase F, which the capture command refuses); 513 error lines. Found: the owned-DLC ticks as a column of gold disks and the social links as empty sockets on the main menu; the new-DLC mark as a gold dot on every portrait and flag; filter tabs cut; the Great Lake drawn as a flat slab; empty bronze frames at the bottom centre of the map view; round sockets throughout the windows.
- **Sweep 2** (6 November 2026, commit 918e94a8): all 35 captures; 113 error lines (from 513). Fixed in game: the disks, the social sockets, the DLC dots, the buttons' knobs, the great realms featured. Still wrong: the filter tabs overlapped worse (the engine gives the row about 640 px; fixed in source with 60 px tabs, not yet built); the ZIN title plate still out of place; the four human great realms' leaders look alike and Afrit's portrait reads as a real-world religious figure (portrait redraws); terrain colours blocky in every map mode (map rebuild); the two empty bronze frames at the bottom centre of the map view.

## Process

- "Please fix these inconsistencies and laziness. And make sure that in the future these things wouldn't happen, including to other modders in general agentic HOI4 modding": the lessons go into the kit (Agentic-HOI4-Modding) skills as well as ZIN's.

## Lanes and state

| Lane | Owner | State | Proof |
| --- | --- | --- | --- |
| Interface (menu, country selection, icons, victory points) | lead | diagnosing | |
| Flags | | diagnosing | |
| Portraits | | diagnosing | |
| Names (factions, cities) | | diagnosing | |
| Map (shape, terrain, lakes, borders, colours, wrap, more countries) | lead with the MCP worker | diagnosing | |
| Load errors | lead | | |
| Kit lessons | | after the fixes | |

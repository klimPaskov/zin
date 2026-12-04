# Lane A's surfaces for the playtest (owner, 27 November 2026: "be ready for playtest. fix all ui")

Each surface is checked with the owner-preview stage (`tools/ui_preview`, renderer 4.20.1) beside its target; "built" means in the source and its tests, "applied" means in the mod the game runs.

## Done

| Surface | State | Evidence |
| --- | --- | --- |
| ZIN panels as main windows (answer 180) | applied (6c32b83ce): the base screens' place, a copy over each main window | b2 boot |
| Message card (map chrome option 2, answer 185) | applied | `message_card_stack.jpg` |
| Alert tier, army plinths, map-mode console (the lead's calls A1, B1) | applied (d2c26c833, 12d47eb8b, d3dc86913) | `alert_tier_preview.jpg`, `plinth_console_preview.jpg` |
| "Realm, never country" text sweep; values in colour (answer 194) | applied | the stage check (no base word, no untoned figure) |
| Owner-preview stage on 4.20.1 | committed (93a6d8d1a): ZIN's replacements from the renderer, the runtime band below 4.20.1 | Commerce render, clean |
| Capture commands: the Chronicle's close guard | committed (240d57bc3) | `capture_commands.test.mjs` |
| Playtest F5: the harbour picture and "No fleets yet" over Noris's flag and values | committed (498e57445): the empty-list scripted GUIs are not written while the game does not find their parent (the playtest log: "Parent window for zin_empty_fleets is not found", so they drew at the screen's top left for every realm with no fleet or host); the static picture and line stand in an empty list | `ui_empty_lists.test.mjs`; the next apply removes the applied file |
| Playtest F6: the corner's blank value plates (Coldor, Noris) and their empty tooltips (Lerendor) | committed (498e57445): one plate per meter, shown with it, carrying the meter's tooltip over its face | `aoaz_bar.test.mjs` |

## In progress

| Surface | State | Next |
| --- | --- | --- |
| Top bar to concept b (answers 208, 224) | built, not committed: the layout spec (`topbar_224_spec.md`), 14 buttons at the concept's frame, the corner on the concept's boxes, date option ii; all eight concept pieces drawn by the assets lead and laid in (channels, plates, seats, navy plates, date cartouche, corner panel, gilt flag housing); 11 tests pass | render beside the concept and the overlay (waiting on the pool's disk gate), fix to within a few px, the page to the lead |
| The b2 "Could not find coloring for character '.'" errors | proved the panel copies (6c32b83ce) cause them; several panels contribute by screen (`C:/zui/copies_bisect/README.md`) | single-window boots after the long run's chunk |

## Left

| Surface | What is open |
| --- | --- |
| Top bar at 1280 x 720 | a scaled variant, a separate question to the lead (the 1600 bar is not shrunk) |
| Corner meters that are words in a figure plate | the spec sends the word to the tooltip; not built |
| Minimap | not seen in any capture; the next boot finds `mini_map_interface` before anything goes over the console |
| Empty marshal slot's grey block | the engine's, under the plinth; open |
| Value bars under factories, fuel and supply | a navy track with gilt chevrons that the concept does not show; to judge in the render beside the concept |
| Boot items | the in-progress focus plaque, the "no access" highlight, the Golden Court's corner button and tooltip, the special projects window, the stacked messages: `README.md` "For the next shared boot" |

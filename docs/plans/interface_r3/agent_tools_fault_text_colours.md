# Draft fault for Agent Tools: engine text colours on top bar values

Status: drafted by the kit lane on 20 November 2026, not yet filed. Filing it opens a public issue on `klimPaskov/hoi4-agent-tools`, which waits for the owner's go-ahead.

**Title:** `hoi4.gui_render` draws top bar value figures in the font's colour where the game draws the engine's colour code

**Body:**

`hoi4.gui_render` drew every figure of the top bar's values in its font's own colour (`bitmapfont` `color`, a dark ink). The game drew several of them in a colour the engine sets: the fuel figure (`fuel_value`) green, the supply figure (`supply_value`) white, and scripted texts with `§Y` codes (the age, the meters) white or gilt. On pale labels the game's figures could not be read, while the render showed them all dark, so the fault was found only in a real capture.

- Picture: `docs/assets/interface_r3/contact_sheets/x10_render_vs_game_b33_d41.png` (the render above, the game below, the bar's right half at 1600 x 900).
- Engine side: some top bar texts are filled by the engine with their own colour codes (`§G`, `§W` and the like), and a code is drawn in the colour the font's own `textcolors` block gives it (else the global block's). The render applies neither the engine's codes nor the code colours.
- Also seen: the renderer ignores `text_color_code` on a text box.
- Wanted: (a) the value texts the engine fills (`fuel_value`, `supply_value` and the like) drawn with the code the engine uses, in the font's or the global `textcolors` colour, or at least a diagnostic that their colour is engine-set and unknown to the render; (b) `text_color_code` applied; (c) `§X` codes in scenario values drawn in their `textcolors` colour.

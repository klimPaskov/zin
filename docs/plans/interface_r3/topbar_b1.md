# Top bar b1: the swept wing corner (22 November 2026)

The owner picked variation 13 instead (answer 111); b13 (`topbar_b13.md`) takes b1's place, and b1's switch is off.
b1's numbers, sheets and tests stay as they are.

## Why

The owner asked on 21 November 2026 for a bar on the base game's layout ("flag on the left and the gathering dark, settings, etc on the right ... the main buttons on the bottom, and the values and stuff on the top, similar to vanilla"; his words in full in `topbar_base.md`).
The field of 24 variations is in `topbar_base.md`.
The lead picked variation 1, the swept wing corner, as the provisional favourite on 22 November 2026, so the morning's game look shows a real bar beside the field.
The owner keeps the final choice; if he picks another number, that one is built the same way.

## What is built

- `tools/content/data/ui/topbar_b1.json`: b1's numbers and its switch (`on: true`).
- `tools/content/modules/ui_topbar_x10.mjs`: x10's builder draws b1 from b1's sheets when b1's switch is on (`on`, or `ZIN_TOPBAR_B1=1`); every reader of the x10 data reads b1's file then.
- `tools/content/modules/ui_topbar_layout.mjs`: the upper row without plaques, the lesser values left-anchored after the seven, the corner's own date well, the value signs at b1's sign size.
- Three generated sheets in `art/source/ui/topbar/`, with provenance and review lines:
  - `b1_sheet_tiers.png`: the two carved tier beams, the lower tier's acanthus end scroll, and the button seats at rest and lit (drawn after the lead's review of 22 November);
  - `b1_sheet_wing.png`: the swept-wing corner, its lower edge one long carved sweep down to a curl at the screen edge (drawn after the same review, in place of the framed corner of the first build);
  - `b1_sheet_pieces.png`: the flag housing, the value label with its sign well (and, cut after the well, the plain label of the corner's small labels), and the small seats.
- `b1_sheet_corner.png` (the first build's framed corner) stays in `art/source/` with its provenance but is no longer read.
- `tools/content/modules/ui_topbar_b1.test.mjs`: the run, the row, the flag's proportion, the corner's wells and the sheets' provenance.
- The K156 bar's own tests skip while x10 or b1 draws the bar (`modules/ui_topbar.test.mjs`), and the Aoaz bar test checks the strip inside the corner when either is on (`aoaz_bar.test.mjs`).

The code only cuts, resizes, mirrors (every other beam tile, so the grain meets itself) and lays pieces over each other; nothing is drawn by code.

## The layout

- The body is 92 px in two tiers of 46, so every window still opens at y 92 (K174).
- The flag housing is 145 x 92 at the left. The engine's flag shows at its own 41:26 (73 x 46) in the housing's woad opening, which is wider than a flag.
- The upper tier runs the whole width. It carries the seven watched values, then the five lesser values, in one run from the housing:
  - each value is a carved label whose left end is a dark sign well with the sign in it, and whose field is pale vellum with the figure in dark ink;
  - the seven use `zin_ink_24`, the five `zin_ink_18`;
  - the gaps are even within each run.
- The lower tier carries the fourteen window buttons in one row of square woad seats, 36 x 38 at a 42 px pitch (6 px between seats), with no groups. It ends in its carved acanthus scroll after the last seat (at x 742 at every width).
- The right corner is the swept wing, 300 x 226, right-anchored; its lower-left edge sweeps from the upper tier down to a carved curl at the screen edge:
  - the date in its woad well (the pause band behind it), and the age (the Chronicle's button) on a pale plate at the well's right end with the realm sign over its left end;
  - the speed control on its shelf, and the Gathering Dark's lantern in its niche beside it, the figure on a pale plate under the niche;
  - the five small buttons in a column down the screen edge beside the niche;
  - the three meters on pale labels stepping down along the wing, one per row, each holding the longest value the game writes ('The Regency', 71 px) with a fifth to spare, and the panel key at the wing's foot.
- The alerts start under the lower tier (x 160, y 95), where the engine hangs them, and end 310 px from the right edge.

At 1280 the value run ends at x 964 and the corner starts at 980.
That is why the corner is 300 wide and the seven values use the 24 px face.
A larger corner or face would push the run into the corner on the narrow screen.

## How it differs from the concept

- **Scale:** the concept's bar is about 110 px deep and its corner about 470 x 250. The build keeps the 92 px body (windows open at y 92) and a 300 x 226 wing, so that the twelve values and the corner fit side by side at 1280.
- **Signs and emblems:** the value signs and the button emblems are the bar's own existing ones (K156, lifted in tone as for x10). The concept's gilt line signs were the model's placeholders.
- **Corner contents:** the concept puts the age beside the lantern and the meters in one row. The narrowing wing cannot hold three meters of real length in one row, so they step down along it, and the age sits at the date well's end.

## Evidence

- `topbar_b1_render.jpg`: concept 1 above the build at 1600 x 900 and at 1280 x 720. These are `hoi4.gui_render` renders of `topbar` and `zin_aoaz_bar_window` laid over the bare screen.
- Render-only stand-ins: the flag laid in by hand (the renderer draws no masked flag), the music slide-out closed, the ratio-bar textures at their sprite size, and the sized icons as containers.
- Real strings in the corner (`real_strings.py`): the longest real date, '4A 1748', the Gathering Dark's figure 100, and 'The Regency' in every meter slot, one meter per slot. The counters on the buttons are the renderer's placeholders.
- The render stage is outside the repository: `C:/zr3/b1_pv/stage_b1.mjs`, `render1.mjs`, `real_strings.py`, `compose2.py`.

## Open points

- No game capture yet: the build and the game start are the lead's (night slot rule).
- The figure widths are those of the mod's own `garamond_24` and `hoi_18mbs` faces; the game's own text measurement can differ by a pixel or two.
- If the owner keeps b1, the K156 bar's art and tests can be retired in a later change.

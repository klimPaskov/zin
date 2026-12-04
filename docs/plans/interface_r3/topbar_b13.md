# Top bar b13: the spiral volute corner (22 November 2026)

## Why

The owner picked variation 13 of the base-layout field (answer 111, 22 November 2026; the field is in `topbar_base.md`).
His words: "yes, 13 good. Just on the left the flag frame should be a little better and majestic."
b13 replaces b1, the lead's provisional pick, which is in the game as 41321a9d6; b1's switch is off and b13's is on.
The lead's brief carried b1's lessons: the corner's buttons a usable size, the bar at the concept's depth, and no value box cutting its text.

When he saw the first b13 render beside concept b, the owner chose "Deeper, like the concept" (answer 131, `docs/specs/owner_answers_20261121.md`).
That gave three requirements:
- the body grows to concept b's depth, 110 px;
- the corner's five buttons are the window buttons' size;
- the flag housing is as grand as the concept's.

Every window under the bar now opens at 110 instead of 92.

## The concept

`topbar_b13_concept.jpg` is the whole bar at 1600 x 900: variation 13 with a richer flag housing, drawn with hoi4_imagegen (gpt-6-luna on the ChatGPT sign-in).
Three housings were drawn (`topbar_b13_concept_abc.jpg`, top crops):
- a: an acanthus cresting and apron;
- b: a portrait frame between carved pilasters on a scrolled base;
- c: a volute down its right side.

The lead approved b, and it is the build target.

## The window line

The window line is one named constant: `WINDOW_TOP` in `tools/content/modules/ui_layout.mjs`.
It is derived from the drawn bar: the sum of the active bar's two tiers (b13: 50 + 60 = 110).
The K156 bar, which has no tiers, keeps `data/ui/kit.json` `screen.topBarHeight`.

No map shows between the bar's foot and any window (the owner's seam, 22 November 2026, and answer 132):
- **Position:** the bar's window stands at the screen's corner, (0, 0), not the base game's (-4, -1). That had put the bar's foot one row above the window line and every x of its data 4 px left.
- **Tier art:** the beams are cut from their sheet's opaque rows and made opaque after the resize, keeping their colours. The build refuses a bar whose last row is not solid across the whole width.
- **Under the housing:** the beams start at the screen's left edge, under the housing (its own sprite over the bar), because the housing's carved base is set in 4 px from the edge.
- **Width:** the lower tier runs on behind the corner to the bar's full width, so every window wider than the button row meets the bar's foot all along its top. That covers Crown and Council to x 840, the deployment templates to 919, production equipment to 1053 and the Patrons' Coin to 1120. The corner, drawn over the bar, ends the tier in its own carving at every width.

- `TOP_BAR_HEIGHT` is the same number under its older name; `modules/ui_kit.mjs` re-exports it from there.
- The bar's body is cut to it: `modules/ui_topbar.mjs` sets the bar height from `WINDOW_TOP`.
- Every window under the bar opens at it: `underTopBar` in `modules/ui_layout.mjs` and `topBar` in `modules/ui_research.mjs`.

A layout value that needs the line writes the token `$window_top`, or `$window_top+n` for n px under it, never the number:
- the Patrons' Coin's height (`-$window_top`);
- the Admiralties' y;
- the peace conference's strip (`$window_top+4`, so it still covers the bar) and its three columns (`$window_top+1`, `+214`).

## At 1280 x 720 under the deeper bar

The windows lose 18 px of height. What changed:

| Window | At 92 | At 110 |
|---|---|---|
| Crown and Council | 840 x 626 | 840 x 610: the idea column, the autonomy line and the three tablets 16 px higher; the roots-and-sign page 388 x 312, its text 248 tall |
| Study | 550 x 616 | 550 x 610: the slots keep their four whole rows; the frame's foot margin is 54 instead of 60 |
| peace conference | strip 96 | strip 114, the columns from 111 |
| Patrons' Coin, Admiralties | the number 92 written | the token; the Admiralties' 600 still ends at 710 |

The scrolling lists show a little less; they are not re-laid:

| List | At 92 | At 110 |
|---|---|---|
| Craft | 6.25 rows at 900, 3.25 at 720 | 5.95 and 2.95 |
| Works | 10.2 rows at 900 | 9.9 |
| the Great Fairs' stock lists | 3.4 rows at 720, 5.7 at 900 | 3.2 and 5.5 |

The tests now hold the new counts, and say why.

## What is built

- `tools/content/data/ui/topbar_b13.json`: b13's numbers and its switch (`on: true`, or `ZIN_TOPBAR_B13=1` for a render stage).
- `tools/content/modules/ui_topbar_x10.mjs`: the builder reads b13 ahead of b1 and x10.
  - The housing can be its own sprite deeper than the bar, with plain middle columns cut out.
  - The corner's date well can be lengthened by repeating a plain well column.
  - The lower tier's end can come from another sheet.
- `tools/content/modules/ui_topbar_layout.mjs`: the housing's own icon, under the flag.
- Generated sheets in `art/source/ui/topbar/`, each with provenance and review lines:
  - `b13_sheet_pieces.png`: the housing and the lower tier's volute end.
  - `b13_sheet_corner_deep.png`: the deeper volute corner.
  - `b13_sheet_corner.png`: the shallower first corner; it stays with its provenance but is no longer read.
- b1's sheets give the tier beams, the seats, the value labels and the small seats.
- `tools/content/modules/ui_topbar_b13.test.mjs` checks:
  - the run and the corner at 1280;
  - the row of fourteen buttons;
  - the flag's 41:26;
  - every corner box on the field and apart from the others;
  - the corner buttons at the window buttons' size;
  - every value, date, meter and age box measured against the font file the game draws it in;
  - the sheets' provenance.

The code only cuts, resizes, mirrors, repeats plain columns and lays pieces over each other; nothing is drawn by code.

## The layout

- **The body:** 110 px, an upper tier of 50 and a lower tier of 60.
- **The flag housing:** 167 x 120, a portrait frame between carved pilasters on a scrolled base, hanging 10 px under the tiers.
  The engine's flag fills its opening at 90 x 57 (41:26), against b1's 73 x 46.
- **The upper tier:** the seven watched values in `zin_ink_22` (hoi_22tech digits), then the five lesser values in `zin_ink_18`, in one run from the housing.
  At 1280 the run ends at x 1023, before the corner's upper arm at 1031.
- **The lower tier:** the fourteen window buttons in 36 x 38 seats at a 41 px pitch. The small volute after the last seat (x 746 to 809) stands as a carved boss over the running tier, which goes on behind the corner (answer 132).
- **The right corner:** an L, 460 x 206, right-anchored.
  - **Upper arm** (its right 249 px): the date alone, in a woad well lengthened by 26 plain columns so the longest real date fits.
  - **Lower arm**, on its walnut field:
    - row 0: the first two meters, and the age on its plate with the realm sign;
    - row 1: the third meter and the speed control;
    - row 2: the five small buttons at the window buttons' 36 x 38, and the panel key.
  - **Great volute** at the screen edge: the Gathering Dark's lantern in the arched niche of its eye, its figure on a pale plate at the eye's foot.
- **The alerts:** they hang under the lower tier from x 180, y 113, and end 470 px from the right edge.

## Every string fits the font the game draws

The fonts applied in 41321a9d6 are 1.2 times the size the K156, x10 and b1 boxes were measured at; that is why b1 showed "2/12/1".
b13 sizes every box from the applied font files, and its test measures them there:

| Box | Longest real string | Width | Box |
|---|---|---|---|
| political power, factories | 9999 (hoi_22tech) | 38 | 38 |
| stability, war support, supply | 100% | 43 | 43 |
| manpower | 999.99K | 65 | 65 |
| fuel | 11.9 m | 49 | 49 |
| convoys | 9999 (hoi_18mbs) | 30 | 30 |
| command power, the three experiences | 999 | 23 | 23 |
| the date | 00:00, 30 Vaelei, 1748 (hoi_22tech) | 167 | 171 |
| each meter | The Regency (hoi_18mbs) | 86 | 86 |
| the age | 4A 1748 | 49 | 50, clear of the new-entry jewel |

## How it differs from concept b

- **The values:** in the 22 px face, a little smaller than the concept's, so all twelve fit before the corner at 1280.
- **The housing:** 167 x 120 against the concept's about 195 x 140, so the fourteen window buttons and the corner still fit side by side at 1280.
- **The corner's contents:** the concept puts the date and the speed control on the upper arm and the age with three meters in one row.
  At 1280 the upper arm can hold only the date.
  The lower arm then holds two meters and the age, the third meter and the speed control, and the buttons, in three rows.
- **The signs and emblems:** the bar's own existing ones; the concept's signs were the model's placeholders.

## Evidence

`topbar_b13_render.jpg` shows concept b above the build at 1600 x 900 and 1280 x 720 with each window that reaches past x 809 open: Crown and Council; the deployment templates beside Deployment; production equipment beside Craft; the Patrons' Coin beside the Great Fairs. The seam is shown at 2x for each.
These are `hoi4.gui_render` renders of `topbar`, `zin_aoaz_bar_window`, `countrypoliticsview` and `countrytradeview`, laid over the field's bare screen (a real capture with its bar taken off).

Render-only stand-ins:
- the flag is laid in by hand;
- the music slide-out is closed;
- the ratio-bar textures are drawn at their sprite size;
- the sized icons are drawn as containers;
- each value shows its widest real figure, the date its longest string, and every meter slot 'The Regency';
- the two windows' applied files are moved to the new line (`winline.py`).

The render stage is outside the repository: `C:/zr3/b1_pv/round13.sh`, `compose13.py`, `winline.py`, `topbar_strings.py`.

## Open points

- No game capture yet; the lead builds, applies and captures.
- At 1280 the corner's lower arm (to y 176 at the edge, 206 at the volute's curl) lies over the top-right corner of a window 840 px wide, as the base game's bar lies over its windows.
- The housing's base hangs over the top-left 10 px of a window at the line.
- The diplomacy window's lists at 720 were a known fault before (a test marked todo); the deeper bar takes 18 px more from them.

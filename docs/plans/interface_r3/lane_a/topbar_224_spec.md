# Top bar to concept b: the layout spec (owner answer 224)

The owner rejected corner options a, b and c ("closer to the preview please, buttons still too small, wrong alignements, wrong backgrounds, etc."); the date well takes option ii.
The lead: build to the concept at the top of the options page, measure it into a spec, make the pieces the kit lacks through the image tool, render at 1600 x 900 and compare with the concept at the same scale until buttons, alignments and backgrounds match within a few px, and list each difference the engine forces.

Measured on `docs/plans/interface_r3/topbar_b13_concept.jpg` (1600 x 900) by brightness profiles across the bands and frames, and by eye at 4x; screen pixels. Element boxes not repeated here are in `tools/content/data/ui/topbar_concept_boxes.json`.

## Bands

| Band | y | x | Its look |
| --- | --- | --- | --- |
| Top moulding | 0 to 5 | full width | a bright gilt lip |
| Value channel | 6 to 51 | 200 to 940 | a recessed dark-walnut band, gilt lip, rounded left end, a gilt C-scroll at its right end (927 to 940) |
| Rail | 52 to 55 | 200 to 920 | a thin gilt rail |
| Button channel | 56 to 103 | 200 to 920 | the same recessed band, rounded at both ends |
| Foot mouldings | 104 to 116 | 200 to 925 | two fine gilt lines; the engine's window line stays at 110 (WINDOW_TOP) |
| Date housing | 0 to 50 | 1280 to 1600 | a dark cartouche framed by a gilt scroll border |
| Corner panel | 50 to 180 | 925 to 1600 | one walnut panel: a gilt C-scroll at its left (925 to 995), a recessed field for two rows, a thick gilt border along its foot that sweeps into the lantern ring |

## Elements

| Element | Box (x, y, w, h) | Rhythm |
| --- | --- | --- |
| Flag housing | 0, 0, 195, 140; the flag field 108 x 74 at 47, 31 | |
| Value plates | 29 tall at y 13, 52 to 80 wide by figure, chamfered cream | signs 24 to 28 px, about 4 px left of each plate |
| Lesser plates | 34 x 23 at y 15 | 66.5 px pitch from x 964 (date ii: 59) |
| Window buttons | frame 47 x 39 at y 63, navy field 42 x 34 at y 66, glyph about 29 x 25 | 54 px pitch from x 215 for the concept's 13 |
| Date well | navy, 163 x 35 at 1299, 10 (the game's longest date needs 190: date ii) | minus and plus on navy plates 26 x 30, the candles between |
| Year plate | navy rounded plate 102 x 30 at 998, 66 | the corner's first row, y 66 to 96 |
| Word plate | 114 x 28 at 1143, 68, laurel sign at 1114 | |
| Figure plates | 48 x 27 at 1306, 68 (sign 1274); 46 x 27 at 1402, 68 (sign 1371) | |
| Corner buttons | frame 51 x 41 at y 109, navy field 46 x 36 at y 112 | 64 px pitch from x 1083 |
| Lantern ring | 140 x 118 at 1455, 47; its field 100 x 77 at 1469, 70; its figure plate 63 x 23 at 1487, 138 | |

## Built from the spec

- The window buttons at the concept's frame (47 x 39 at y 63) and glyph size; the game's fourteen on a 50 px pitch end at x 912, where the concept's thirteen end, so the corner stands on the concept's own pixels.
- The corner as the concept draws it: the year plate and three plates on one line (y 66), the large buttons on the next (y 109).
- The date housing: date option ii (owner answer 224).
- Each piece the concept shows and the kit lacks is drawn by the image tool from the concept as real art with provenance (`C:/zui/topbar_224/PIECES.md`, asked of the assets lead), never cut from the concept.

## Differences the engine or the game forces

- Fourteen window buttons where the concept drew thirteen: the same size, 3 px apart instead of 7, so the corner keeps the concept's place.
- A sixth corner button, the realm's panel key, which the concept does not show: on the same row and pitch.
- The corner meters are a word or a figure by realm: a word in a figure plate (m2, m3) is too wide, so it shows in the plate's tooltip.
- The game writes the date with full month names (186 px for the longest), so the date well is 190 px, not 163: date option ii.
- The engine's window line is at 110 px, so the foot mouldings end there, 6 px above the concept's.

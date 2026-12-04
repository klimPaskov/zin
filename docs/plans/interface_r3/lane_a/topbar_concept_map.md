# Top bar 13 rebuilt from its concept (owner answer 208)

His word: "the top panel ui is still not what i want, it has to be closer to the preview that was made for it. Right now there are bad alignements, inconsistent sizes, wrong placements, elements that do not account for the background, elements too small, etc."
The lead's method: measure concept b element by element, lay the bar out from that data on the bar art's own seats at the concept's sizes, hold it with a numeric test (2 px at 1600 x 900, equal pitches equal), render it through the owner stage and walk it against the concept at 3x, and bring any 1280 x 720 variant as a separate question.

## Step 1: the measurements

`tools/content/data/ui/topbar_concept_boxes.json`: every element of the concept (1600 x 900) as [x, y, w, h]: its outer plate, its inner field and its gold sign, and the carving it sits on. Measured by colour (cream pills, navy fields, gold signs, walnut ground) and checked by eye at 2x; the few boxes set by eye say so.

The concept in numbers:

| Part | Concept |
| --- | --- |
| Flag housing | 195 x 140 from the left edge; the flag field 108 x 74 at (47, 31) |
| Seven values | cream pills 29 px tall at y 13 (fields 26 tall at y 15), 52 to 80 px wide by figure; signs 24 to 28 px, about 4 px left of each pill; pill to next sign 9 to 13 px; the cartouche ends in a scroll at x 927 to 940 |
| Five lesser values | pills 34 x 23 at y 15, a 66.5 px pitch from x 964; signs about 20 px |
| Date housing | x 1280 to 1600: the woad well 163 x 35 at (1299, 10), then a minus plate (26 x 30), five candles, a plus plate (29 x 30) |
| Window buttons | 13 woad fields 41 x 36 at y 66, a 53.42 px pitch from x 218 (plates 43 x 42 with their gilt rim); signs about 26 x 24 |
| Alerts | three pennants about 40 x 48 hung under the rail at y 112, a 51.5 px pitch from x 462 |
| Corner | x 925 to 1600: acanthus scrolls (925 to 1000), the arm with the year plate (102 x 30 at 998, 66), the regency pill (114 x 28 at 1143, 68, laurel sign left), two value pills (48 x 27 and 46 x 27, signs left), five buttons (fields 46 x 36 at y 112, a 64 px pitch from x 1083), and the lantern ring (140 x 118 at 1455, 47) with its number pill (63 x 23 at 1487, 138) |

## Step 2: the game's elements on the concept's places

| Concept | The game's element(s) | Seat in our art | Art |
| --- | --- | --- | --- |
| Flag housing 195 x 140, field 108 x 74 | `zin_tb_x10_housing`, `player_flag` | the flag housing v4 (`b13_flag_housing.png`, drawn to the concept's opening share), cut whole at 197 x 138, its opening 109 x 72 at (44, 31); the flag at the engine's 41:26 (114 x 72) covers the opening, its mask showing only the opening | have |
| Seven value pills, signs | `zin_tb_x10_label_<key>`, `<key>_icon`, `<key>` (pol_power, stability, war_support, manpower, industrial_capacity, fuel_value, supply_value) | the label piece (nine-slice) at the concept's pill boxes; the signs at the concept's sign boxes | have |
| The cartouche's scroll end | none today | the lower tier's carved end (`tierEnd`), mirrored, at 50 px | have (a cut of the same carving) |
| Five lesser pills | convoys, command power, army, navy and air experience | the label piece at 34 x 23 | have |
| Date well, minus, candles, plus | `DateText`, `pause_button_date`, `button_speeddown`, `button_speedstep1` to `5`, `button_speedup` | the corner's upper arm widened to the housing's 320 px; the well, two small plates and the candles on it | the small speed plates: have (the seat pieces); the wider upper arm: by column insertion in the corner art |
| 13 window buttons | the game has **14** (faction, decisions, intelligence, technology, diplomacy, trade, construction, production, deployment, logistics, officer corps, army, navy, air) | seats at the concept's 43 x 42 on a 53.42 pitch; the 14th continues the pitch | have |
| Three alerts | the alert row (the alert tier of map chrome option 2) | as built: the tier under the rail | have |
| Corner arm, year plate, regency, two values | `zin_aoaz_age_button`, `zin_aoaz_m1`/`m2`/`m3` (each a word or a figure by realm), `zin_aoaz_realm` | the corner art widened to the concept's 675 px by inserting columns of its own walnut arm; the label piece at the concept's sizes | the wider arm: by column insertion |
| Five corner buttons | `playlist_button`, `achievements_button`, `dismissed_alerts_button`, `help_button`, `menu_button` | seats at the concept's 48 x 37 on a 64 pitch | have |
| (not in the concept) | the realm panel key (`zin_aoaz_panel_*`) | a sixth seat on the same row and pitch | have |
| Lantern ring 140 x 118 with its number | `threat_value_button`, `zin_aoaz_gd_*`, `zin_aoaz_gd_text` | the concept's round gilt ring: **our corner art has an arched niche (52 x 75), not a ring** | **missing: a ring piece, asked of the assets lead** |

Decisions where the game and the concept differ, keeping every working element at the concept's size and rhythm (the lead's rule: never shrink an element):

1. **Fourteen window buttons where the concept drew thirteen.** The fourteenth follows on the same pitch; the rail ends at x 955 instead of 905, and the corner wing starts 50 px further right (x 975).
2. **The panel key**, which the concept does not show, takes a sixth seat on the corner's button row at the same pitch.
3. **The three corner meters** take the concept's pill heights; a meter that shows a word takes the regency pill's width (114), one that shows a figure the value pills' (48).
4. **The speed control** moves to the date housing as the concept draws it.
5. **At 1280 x 720** the concept's sizes do not fit (the fourteen buttons alone run to x 955 and the corner needs 625 px): a scaled variant comes to the lead as its own question (step 5).

## The corner row: three options for the owner

The concept's corner holds one word pill (114 px) and two figure pills (48 and 46 px), but each of the game's three corner meters can be a word or a figure depending on the realm ("The Regency", "Defiant"). With fourteen window buttons the corner's free field runs from x 1030 to the ring at 1450, 30 px less than the concept's. The lead puts the choice to the owner from pictures, so the bar builds any of three rows, set in `topbar_b13.json` `concept.cornerRow` (`option`, or `ZIN_CORNER_OPTION=a|b|c` for the options page):

- **a.** Two lines: the three meters above in 92 px pills (a word fits), the year plate and the six seats (five buttons and the panel key) below on a 52 px pitch.
- **b.** One line of the year plate and three 92 px pills; the corner starts 75 px further left (x 885), so the window buttons close to a 47 px pitch.
- **c.** The concept's line: a 114 px word pill and two figure pills; a word in a figure pill goes to its tooltip. The seats keep the concept's 64 px pitch.

`applyConcept` in `modules/ui_topbar_x10.mjs` derives every corner-relative number (the corner's width, the date and its plate, the speed control's centre, the small buttons' columns, the lantern plaque, the strip's window, pills and panel key) from the concept's screen pixels and the chosen option, so each place is written once. The options page lays each option's corner strip (rendered on a transparent backdrop) over its top-bar render.

## Next

Step 3 (the layout from these boxes and the 2 px test), step 4 (the owner-stage render, the 50% overlay and the side-by-side, walked at 3x), step 5 (the 1280 question).

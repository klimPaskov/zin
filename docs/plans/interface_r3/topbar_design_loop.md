# The top bar's design loop (the kit lane, from the night of 18 November 2026)

> **Resume note (kept current; read first after any stop).**
> - **State (20 November 2026, 05:30 UTC):** x10 runs in the real game, behind its switch, which stays off (`data/ui/topbar_x10.json` `on: false`); only the owner switches it on.
>   - Run b33 showed faults the render did not; all are fixed in a72e0cf46:
>     - figures the engine colours (fuel, supply, the age, the meters) vanished on the pale labels, so the x10 faces now set every colour code dark;
>     - the four lesser windows' orientation was quoted, so the game refused it and the windows fell off screen;
>     - three console lines failed on quoted strings.
>   - Run b34 (the 28th build with the overlay) reads all thirteen figures, the lesser row with its signs, and the age and meters dark on pale. Its d41 stands on the owner's sheet under the renders.
>   - Its 46 "Could not find sprite type [GFX_econ_*]" lines were the overlay's: it was built before the 28th build, and its `zin_economy_windows.gfx` lacks that build's sprites. Rebuild the overlay after every apply (`capture_x10/index.txt`).
>   - For the owner to judge: the corner's three meters at 14 px digits (the larger second form waits); the lantern, the accepted art at 48 x 67; the beam's gaps between the groups at 1600 (about 168 px each).
>   - The render's text-colour gap is drafted for Agent Tools (`agent_tools_fault_text_colours.md`); the lead passes it on.
> - In: the loop (rounds 1 to 6), the choice x10 "rising" (section 4), the lead's acceptance of the structure with two richer ends, and the morning sheet `docs/assets/interface_r3/contact_sheets/topbar_loop_best.png` (dbf351089).
> - In since: the richer-ends edit (`topbar_concept_x10_rising_true-v3.png`: a carved acanthus housing, the lantern the corner's centre). The build's art sheets, uncommitted, under `docs/assets/interface_r3/source_png/`:
>   - `topbar_x10_sheet_a-v1.png`: the beam that repeats, and the pennant at rest, amber and madder;
>   - `topbar_x10_sheet_b-v2.png`: the flag housing and the corner, walnut with fine gilt. Its alpha is taken from `-v1`, because the edit came back with a soft halo.
>   Piece boxes are in `C:\zr3\rv\x10_boxes.json`; the corner's features are measured by `C:\zr3\rv\x10_corner_features.py`.
> - Built behind the switch (267fdfec4, off): `data/ui/topbar_x10.json` and `modules/ui_topbar_x10.mjs`, with `ui_topbar.mjs`, `ui_topbar_layout.mjs` and `ui.mjs` hooked in. The lead's ruling on depth (19 November 2026, under the delegation):
>   - the body stays 92 px in two layers of 46, so no window moves;
>   - the flag housing fits within the 92 (132 x 92 around an 82 x 44 opening);
>   - only the right corner hangs, to 170 px (268 wide), with the lantern in its niche;
>   - the five lesser values stand on the corner's foot plates;
>   - the strip stands under the corner at y 172, and the alerts may run to 8 px before the corner.
>   Art: `art/source/ui/topbar/x10_sheet_a.png` (the beam and the pennant) and `x10_sheet_c.png` (the housing and the corner). The bar's tests pass with the switch off.
> - Windows under the corner: no top-level window anchored at the upper right starts within the screen's right 268 px above y 170 (`C:\zr3\rv\x10_under_corner.py`, the mod's and the base game's interface files). The strip moves under the corner. Left to the render and the capture: the outliner (engine-placed), and tooltips, which open where the pointer is.
> - Render stage: `C:\zr3\frame_pv\stage_x10.mjs` (run with `ZIN_TOPBAR_X10=1`), then `C:\zr3\rv\x10_bars_standin.py` and `icons_as_containers.py` on the stage, then `render1.mjs topbar` and `render1.mjs zin_aoaz_bar_window` (the strip window's real name), one at a time, at 1600 x 900 and 1280 x 720; the stage is cleared after each render window.
> - The lead accepted round 2 for a real capture (20 November 2026), with two mends, both in:
>   - The lesser values wear their own signs (the bar's value icons: convoys, command power, the three experiences) at the upper row's 28 px, beside their labels. To fit them at 1280, the window buttons take 34 px cells at a 36 px pitch.
>   - Every value sign is lifted in tone (`layout.signLift`: gamma 0.75, gain 1.25, alpha kept), so sign and label read as a pair.
>   The corner's 14 px meters are left for the capture to judge.
> - The test overlay: `tools/acceptance/work/topbar-x10` (ignored), in `overlay-build.mjs`'s form. It was made without a full build by `C:\zr3\rv\x10_overlay_gen.mjs` and `x10_overlay_make.mjs`:
>   - two partial builds (switch off and on) over the live mod's interface and scripted files and the kit;
>   - the 59 files the switch changes, 14 of them new; for each, the switch-off build equals what the live mod holds, so the overlay carries nothing else;
>   - the live world manifest, and the live content manifest with those 59 entries.
>   The files: `interface/topbar.gui`, `alerts.gui`, `zin_aoaz_bar.gui`, `zin_topbar.gfx`, `zin_economy_windows.gfx`, `zz_zin_textcolors.gfx`; 48 textures in `gfx/interface/zin/topbar/`; `art/source/topbar_manifest.json` and the four x10 sheets.
> - First render (23:20 on 19 November 2026, 1600 x 900: `docs/assets/interface_r3/contact_sheets/topbar_x10_render1_1600.png`; three fixes before it, all in): the sign crop before its trim, the value labels on the kit well (the kit vellum is a pinned reading sheet), and the plaques and labels as `quadTextureSprite`, since the renderer stretches sized `spriteType` icons (fault #234; `C:\zr3\rv\icons_as_containers.py` is the render-only stand-in). It reads: the values in their wells with the sign over each well's left end, grouped on plaques; the pennants in four groups; the housing; the corner with its date plate.
> - Render 1's faults, fixed (night of 19 to 20 November 2026):
>   - the "loose speed controls" were the music player's slide-out (`toggle_music_commands_win`), which the game hides until its button is clicked (the real capture ab8501726 d00 shows nothing there); x10 opens it under the beam just left of the corner (`musicX` -505), and the render hides it (`visibility`);
>   - the five finial buttons (music, achievements, dismissed alerts, help, menu) stood on the corner's carving and date plate; x10 sets them in one row on the beam's upper layer just before the corner (`end.buttons`, 22 px cells, 3 px apart);
>   - the lesser values' signs stood 18 px left of their plates, over the plate before; now each sign overlaps its own plate's left end by 8 px;
>   - the lesser figures were faint (light on the light foot plates; the renderer ignores `text_color_code`), so each foot plate takes a kit well like the values above (`lesser.well`) and the figures read light on woad;
>   - the stretched ratio bars are a renderer fault: it draws the 45 x 4 `progressbartype` at its textures' 256 x 16. The game keeps them at 45 x 4 under each figure; the render stage writes the two kit bar textures at 45 x 4 (`C:\zr3\rv\x10_bars_standin.py`, never in the mod).
> - Round 2 (20 November 2026, the lead's review of round 1 against the owner's words; the sheet `docs/assets/interface_r3/contact_sheets/topbar_x10_owner_sheet.png` with one line per point under it):
>   1. Room (K207): the three value groups are anchored left (from the housing, x 146), centre and right (418 px from the right edge, before the finial row), each on its plaque. The centre group's x counts from the screen's centre and is chosen so the gaps on its two sides are equal at every width (`x10Geometry`), so at 1280 only those gaps shrink (to 8 px) and the boxes keep their width.
>   2. Clear label boxes (K200): every value on a new pale vellum label (sheet E, `art/source/ui/topbar/x10_sheet_e.png`, cut in nine for each size the bar uses), the figures in `zin_gd_ink` (hoi_30header glyphs in walnut ink, 21 px digits). The renderer draws a face's own colour but ignores `text_color_code`, so dark ink comes from the face.
>   3. The five lesser values stand in the second row, right-anchored 6 px before the corner, on the same labels in dark Garamond 24 (`hoi4_typewriter22`, 18 px digits). That is the largest face that holds all five at 1280 beside the fourteen buttons, whose pitch drops from 40 to 38 and group gap from 10 to 8; the row ends 3 px after the last button there.
>   4. The age strip lies inside the corner: its window over the corner's walnut field (`layout.strip`), no strip frame. The age stands on its own pale plate at the date plate's right end, with the realm sign over its left end. The three meters stand in three 18 px rows of labels in `zin_ink_18` (hoi_18mbs glyphs in walnut ink; a face of x10's own, written only while x10 is on), with the panel key beside the first two rows. The field (159 x 56) cannot hold the meters at 18 px digits: the slots carry words up to 102 px in Garamond 24 ("The Regency", "Treaty Toll").
>   5. The five finial buttons are woad pennants like the row below (26 x 36), with new signs from sheet E (book, scroll and quill, bell, lute, laurel).
>   6. The corner is redrawn (sheet D, `x10_sheet_d.png`, 262 x 172 with its cresting) round a niche of 50 x 76. The niche holds the accepted K188 lantern at 48 x 67 (was 33 x 41): the source draws each lantern about 180 x 250 px, so it was fitted larger, not redrawn. The lantern's figure stands on a pale plate under the niche, the date on a woad well over the date plate.
>   7. Kept: the two layers, the housing with the flat flag, the finial row, the asymmetric ends.
> - Still to see in the game: the CENTER_UP anchoring of the middle group (the renderer and the base game files use it), the click on the age plate (the Chronicle's button wears the label), and whether the strip window over the corner's field takes clicks from the corner beneath (it covers only the field, where the corner has no controls).
> - Settled by the renders: the flag at 82 x 44 reads with all four realms' flags (the lead, round 1), and the 28 px pennant signs read, so the bar's body stays 92 px.
> - Waiting on the lead (asked 23:00, 19 November 2026): at the true 92 px the richer ends do not hold. The housing's opening is 50 x 40 (today's flag is 79 x 50), the signs come out at 22 px, and the lantern niche at 24 x 46. Either (a) TOP_BAR_HEIGHT 112, my recommendation, or (b) 92 with plainer ends.
> - Next step after the answer: the build behind the switch (`data/ui/topbar_x10.json` `on: false`, or `ZIN_TOPBAR_X10=1` for a render stage). It is a variant of `topbar_k156.json`'s data that every reader takes when the switch is on, plus an art builder that writes the bar, the end, the buttons and the flag mask from the x10 sheets. Then the renders at 1600 and 1280 after the lead's "full resume", one sheet, and one line to the lead.
> - Limits tonight (the lead, usage at 76%): the bar only; few image requests; no exploratory rounds; commit as I go.

The lead handed the bar's design to the kit lane for the night (K208: the owner, "keep iterating and making the design previews and refining them ... until imagegen outputs something that can truly built and fit into the mod"). The owner's words are K194 and K198 to K208 in `docs/specs/INTEGRATION_DECISIONS.md`. The twenty-one refused concepts are under `docs/plans/zin-lead/captures/ui/`. None of them, and none of the lead's drafts (`docs/assets/interface_r3/source_png/topbar_concept_*`), is sent to the image tool as a reference: every one of them is heavy gilt rococo carving, which the owner keeps reading as the rejected R.

## 1. The engine's parts, as ZIN has them (1600 x 900 and 1280 x 720)

The bar is one window 92 px tall at every size (`kit.json` screen.topBarHeight); windows open at y 92. Element positions inside it are free.

- **The flag** (`player_flag`): the engine draws the played realm's flag, a plain rectangle (82 x 52 at the large size), whatever the realm. It is a button: it opens the politics window. The design houses it in a plain slot; nothing is painted on or around it that assumes one realm.
- **Twelve values**, each the engine's icon button and figure text, in four groups today:
  - the realm: political power ("1" to "999"), stability ("74%"), war support ("48%");
  - men and works: manpower ("133.60K", longest about "1.23M" or "107.59K"), factories ("122");
  - supply: fuel ("> 5.0 y", the longest figure), supply ("100%"), convoys ("70");
  - the military: command power ("0"), army, navy and air experience ("150", "100", "0").
- **Fourteen window buttons** of one kind, in four groups: League, decisions, intelligence | research, diplomacy, trade | construction, production, deployment, logistics | officer corps, army, navy, air. Each can carry a small badge figure (decisions "2").
- **The Gathering Dark**: the engine's threat button with ZIN's lantern and its figure ("10"); it opens the tension window.
- **The date**: the longest real date is "00:00, 30 Vaelei, 1748" (119 px in zin_date_22). A click on the date pauses.
- **Speed**: the speed down and up buttons and the indicator's five steps (ZIN draws them as five candles).
- **Small right-hand buttons**: music, achievements and the observer eye.
- **Under the bar** (not in its window): the alerts row from the left (43 x 38 cells at a 48 px pitch, a second row 44 px lower) and the age strip, right-aligned at y 95 to 133 (532 x 38: a flag mark, the age "4A 1748", two figures, the realm's standing "Defiant", a key). The owner judges the strip with the bar (K198).

## 2. Rules for every concept (all of the owner's words at once)

- A real redesign with a new structure each round, never a reworked refused picture (K194, K208).
- Two layers (K199).
- Values first: each value a clear box holding only the figure, its icon outside at the box's left end and overlapping it, as on the base game's bar; groups parted by bare ground; room, not a wall (K200, K206, K207).
- The flag a plain rectangle in a majestic housing, no banner, shown with other realms' flags (K200, K201, K206).
- The right corner the grandest piece: date, speed and the Gathering Dark composed as one (K199). The two ends differ: asymmetric and dynamic; the buttons a distinct style from the values (K206).
- Culture-neutral: no beasts, crowns, heraldic supporters, church or castle forms, gems, suns, stars or added symbols; the lantern is the mod's own sign (K202, K205). No round buttons or discs (K152, K204).
- Majestic and detailed, not simple (K204); the kit's own materials, faces, signs and forms are the source of truth, and what a picture invents is named and left out (K202).

**Space.** At 1280 the bar has about 860 px between a flag end of about 150 and a right corner of about 270. Twelve values and fourteen buttons in two rows at that width give each value about 70 px, which is the crammed wall the owner refused. So the seven or eight watched values (political power, stability, war support, manpower, factories, fuel, supply, and perhaps convoys) take the upper row at 105 to 120 px each, and the four lesser military values (command power and the three experiences) move: into the right corner, or a row of their own under the corner, or the strip.

## 3. The rounds

One line per concept: what it tried, and why it failed or what it taught.

**Round 1** (the real capture as geometry anchor; the kit frame, tablet, plates or vellum as style anchors; no earlier concept sent):
- **x1, cabinet** (`topbar_concept_x1_cabinet-v1.png`): a tall flag frame, eight woad value wells over square plate buttons, a right cabinet hanging to y 150 with the four lesser values at its foot. The first in the kit's own walnut and woad, and readable. But the icons sit inside the wells (K206 asks them outside), and it reads flat: the majesty (K204) is missing. Invented: every button and value icon (an envelope, a bar chart, a factory).
- **x2, terrace** (`topbar_concept_x2_terrace-v1.png`): a full-width woad band of vellum value labels, dark figures, each icon outside its label's left end and overlapping it; woad tablet buttons on a lower walnut ledge that steps down at the right; a tall right tower. The closest yet to K206: the values read at once and the buttons are plainly another kind. Weak: the flag end is a plain box, the tower is tall but not grand, the ledge's step is the only asymmetry. Invented: the icons (a helmet, a rifle, a cannon, a gear: a later age and round forms).
- **x3, cornice** (`topbar_concept_x3_cornice-v1.png`): inverted, the buttons in a slim cornice above and large woad value wells below, pilasters between the groups. The values have room, but the icons are back inside the wells, the pilasters read as architecture (K202), and the buttons above the values put the least watched row nearest the eye.

**Round 2:**
- **x2 edited** (`topbar_concept_x2_terrace-v2.png`, an edit asking for grander ends): the edit moved the bar down and changed little else; a whole-bar edit is a weak tool for structure, so structure changes go into new drawings.
- **x4, rising** (`topbar_concept_x4_rising-v1.png`): the lower edge runs straight for three quarters of the width, then sweeps down on a long cant into a deep right corner (about 150 px) that holds the date, the lantern with its figure, the candles, and the age strip's "4A 1748" and "Defiant" as plates; vellum value labels with the icon outside; the buttons are woad pennant tablets hanging from the band. The strongest yet: two layers, a dynamic asymmetric silhouette, buttons plainly another kind, the strip drawn into the corner (K198). To watch: pennants must not read as banners; the flag end is still a plain frame. Invented: the icons; a fourteenth button sign that is a later age's (a cannon).
- **x5, plaques** (`topbar_concept_x5_plaques-v1.png`): three raised walnut plaques, one per value group, on a woad band, square plate buttons in a channel below whose groups do not line up with the plaques, a stepped right cabinet. The grouping reads best of all; but it is calm and the buttons are x1's again.

Direction from here: the rising silhouette (x4) with x5's group plaques for the values, a grander flag end that is still a plain housing, and a check at 1280 x 720.

**Round 3:**
- **x6, rising with plaques** (`topbar_concept_x6_rising_plaques-v1.png`, x4 as a second geometry anchor): x4's sweep and pennants with x5's three value plaques and a deeper stepped flag housing with small acanthus at its corners. The two ideas join without a seam and the grouping reads at once. But the corner grew to about 235 px at 1600 (a quarter of the screen), and the whole bar is drawn about 180 px deep, twice the real 92.
- **x7, rising at 1280 x 720** (`topbar_concept_x7_rising_1280-v1.png`): the same design on the narrow screen with seven values above (convoys moved into the corner). It fits: the labels keep their width and the pennants pack closer; the corner takes the five lesser values in one row at its foot. So the lesser values belong in the corner at 1280.
- **x8, button case** (`topbar_concept_x8_button_case-v1.png`), the round's other structure: the fourteen buttons in a compact case of two rows beside the flag, the values in two rows across the middle (watched above, lesser below). Very orderly and roomy, but the woad wells with light figures lose the vellum labels' clarity, and the corner is modest.

**Round 4:**
- **x6 edited for a compact corner** (`topbar_concept_x6_rising_plaques-v2.png`): the corner came up, but its bottom row (age, standing and four values) is crammed into small plates; the bar itself stayed about 185 px deep.
- **x9, stepped** (`topbar_concept_x9_stepped-v1.png`): the lower edge steps down in three stages: a shallow left end with the realm's three values beside the flag, the two-layer middle, a deep corner. A strong left end; but it merged two values into one label and dropped the lantern for a bare flame.

**Round 5 (at true scale: briefs fixing the bar at 92 px, the corner at 140):**
- **x10, rising at true scale** (`topbar_concept_x10_rising_true-v1.png`): the best so far, and the one to build. The model still draws the bar about 1.6 times its real depth (about 150 px), so the build takes its proportions, not its pixels. The flag housing, three value plaques with vellum labels, pennant buttons with the four lesser values after the last group, and a corner of date, lantern and figure, candles, age and standing. Every part maps to an engine element (section 1). Flags of three other realms sit in its housing (`docs/assets/interface_r3/contact_sheets/topbar_x10_flag_test.png`); the housing's opening is to be built to the flag's 82 x 52, not the picture's squarer slot. Invented: every icon; the pennants' brass rail is ornament and stays only if it reads at 92 px.
- **x11, stepped at true scale** (`topbar_concept_x11_stepped_true-v1.png`): the runner-up, a different left end. Again one label holds two values ("122 | >5.0 y"), and the lesser values lost their icons.

The sheet for the morning (the loop's choice, not an acceptance): `docs/assets/interface_r3/contact_sheets/topbar_loop_best.png`. It shows x10 at 1600, x7 at 1280, the flag test and the two runner-ups (x11, x8).

**Round 6 (the kit lane):**
- **x10 edited for a grander corner** (`topbar_concept_x10_rising_true-v2.png`): the corner became a tall cabinet with a low acanthus cresting and a larger lantern at its centre. That gives it the weight K199 asks for, but it lost x10's diagonal join and reads as a plain box, losing the asymmetric line of K206.

## 4. The choice (the kit lane, under the owner's delegation; not his acceptance)

**x10's composition and its diagonal join (v1), with v2's larger lantern niche and acanthus cresting in the corner.** Every part maps to the engine's elements, three other realms' flags sit in its plain housing, and it keeps the kit's own materials. Every icon in the pictures is invented; the build uses the mod's own signs.

**At true scale (92 px, the corner to about 140 px).** A `.gui` has one layout for every screen size: an element is anchored left or right and does not move to another row at a narrower screen. So the lesser values cannot move into the corner only at 1280 (x7). They stand in the corner at both sizes, the same way.
- **Upper layer (y 0 to 48):** seven watched values in three plaques: political power, stability and war support | manpower and factories | fuel and supply. Each is a vellum label (the kit's vellum, cornered) holding only the figure, with the value's icon overlapping the label's left end.
- **Lower layer (y 48 to 92):** the fourteen window buttons as woad pennants in four groups. They take about 650 px after a 150 px flag housing, so they fit at 1280 too.
- **The flag housing:** a fixed stepped-walnut texture, about 150 x 104, with small acanthus at its corners and an opening of the flag's 82 x 52 around `player_flag`.
- **The corner:** a fixed walnut piece about 380 px wide, joined to the bar by a short diagonal, with a low acanthus cresting. It holds:
  - the date on a vellum plate across its top;
  - the Gathering Dark's lantern in a woad niche at its centre, with its figure;
  - the five candles between the kit's minus and plus plates on a shelf;
  - along its foot, the five lesser values (convoys, command power and the three experiences) as small vellum labels with their icons.
- **The strip under the bar:** "4A 1748", the standing ("Defiant") and its other figures stay in their own window under the corner, laid out again in the same vellum and walnut. Merging them into the corner would crowd it at 380 px.
- **Reused kit art:** the vellum (labels, date plate), the minus and plus plates (`kit_controls_2`), the speed candles (`k156_speed_candles`), the lanterns (`k188_gd_lanterns`) and the value signs.
- **New art through hoi4_imagegen:**
  - the bar's ground: a woad band above a walnut ledge, cut into pieces that repeat;
  - the flag housing;
  - the value plaque (cornered, with acanthus ends);
  - the pennant button (normal, hover, pressed, disabled);
  - the corner piece with its diagonal and cresting.
- **Out of the bar with its rebuild:** the K202 finds 1 to 3 (the crowned achievements plaque, the eagle wings sheet, the crest over the flag niche).
- **The build waits for the lead's "resume"** (renders and builds are held). It stays behind a switch that is off, so no integration build picks it up before the owner has seen it.

**The lead's read of the sheet (19 November 2026): x10 holds as a structure and is built; its two ends err to the plain side** (the owner: "It still must feel majestic"; "the flag ... more majestic"; the right side "more grander"). First, one or two edit requests on x10, looked at before anything is cut:
1. **The flag's housing.** The flag stays the plain rectangle. The housing becomes the kit's carving at its richest: a deeper stepped frame with a double gilt bead, a carved leaf cresting and side scrolls in the kit's own acanthus, larger than the corner leaves it has now. No crest symbol and no crown.
2. **The right corner.** The lantern is its centre and the largest single thing on the bar, about twice its painted size, in a carved bracket or niche of the kit's leaves, with its figure under it. The date plate, the candles and the two strip items are arranged around it, and the corner's frame carries the richest moulding on the bar.

If the richer ends crowd the values, the values keep their room and the ends hang lower.

# Interface round 3: the top bar rebuilt to its mock-up (lead order of 15 November 2026)

**The Gathering Dark on the bar (K186, ruling (a), 17 November 2026):** one meter, one place. The bar's plaque at the end of the value row shows ZIN's own meter (global.zin_gathering_dark): its lantern tier and its figure come from the Aoaz bar's scripted window (modules/ui.mjs, the container zin_aoaz_gd_plaque), each with the meter's tooltip (tier, last change, what moves it each month); the strip has no Gathering Dark any more. The plaque itself is the engine's threat_value_button, so a click opens the engine's tension window. **On record, the mismatch that remains:** that window shows the engine's world tension, which ZIN keeps at (meter - 10) / 100 (zin_world_sync_engine_tension), so with the meter at 10 the window reads 0%, and its causes are the engine's (wars, annexations), not the meter's sources. The window is to show the meter and its causes too: a later piece of this lane, after the plaques. The scripted lantern and figure are click-through (alwaystransparent), so the whole plaque is the engine's button; the meter's tooltip is set on the button (pdx_tooltip ZIN_AOAZ_GD_TT). Open for the next capture: whether the engine shows that tooltip or puts its own tension tooltip (THREAT_TOOLTIP, the story lane's text) over it from code.

**Resume (17 November 2026, the night stop for the account's weekly meter; the kit lane waits for the lead's word):**
- **Done tonight, committed:**
  - **The bar (K183 to K188):** the value row on its measured ink with the thin kit bars (2cd61e341); the window buttons as carved plaques and the Gathering Dark on its own plaque with ZIN's meter (032c3feab); the date in the next face (e5c196c97); the pause plate (43daec909); the ebony rail and the Gathering Dark clickable everywhere (f2428d434); the twenty victory-point markers (777005769); the bottom tray in the kit at 1.25 (903289e6e, 9e7d39647); the ruler pass (b8d12a6ee, 56bb8e17c, cd55d975a).
  - **The kit frame wears the carved walnut panel** (the lead's working choice; the owner rules on the look): the panel sheet and the kit's `canvas` and `panel` options (56c6bff65), the swap in every frame window, the pause menu 376 wide so its tablets stand inside the bead (020bc7099). `frame_cloth` (the green field) stays in the kit unused. The event window's painted body keeps its own field.
  - **The main menu** (eec27298d, 4b9da156b, e3528da16): one column on the screen's axis, the owner's emblem on a kit well, the name in ZIN's own face `zin_title` (fonts.json `own`), the commands as kit tablet strips with the no-disable shader, the build name hidden; 708 px tall, a test holds it to 720.
  - **The country selection** (f89e226df, ec82fbc9d): 1256 x 700 for a 1280 x 720 screen (a test); the realms in kit slots on a 128 px step, the portrait cropped by a well under the flag; two panels of one width on the axis, the realm (portrait, Information, the spirit and focus row) and Brief History, every history fitting at full length (a test).
  - **The options window** (12685ffe0): menu_settings_ingame on the kit frame at 540 x 584, the kit tab (tab_small_110.dds), the kit well body, the kit rows, Back, Apply and the music player on kit tablet strips; a test holds it to 720 and inside the bead. `options_tabs_1x.png` in the lead's notes folder shows the four tabs.
- **After the eighteenth build (6059d8e11), committed:** the capture commands 26 to 35 written from the layout data by docs/plans/interface_r3/capture/commands.mjs, with a test that every click lands in its target and the files are the generator's (e23111843; cmd-27 had clicked the old options Back); the tray's add buttons in gold, the three pictures the engine draws over the empty slots (group_add_leader, group_add_marshal, group_add_operative_glow), the field marshal's with the slot's rim (a5ec83ad5); the country selection's land tabs as kit tabs in a box exactly their width on the axis, the flags in the base game's centring container, each value beside its label (6c014cccf).
- **The next capture must also show:** captures 26 to 35 reached (options open, then the two events, the map-mode list, the three economy popups, April, the wide map, the tray after the wheel back in); the tray's empty slots in gold with the marshal's rim; the land tabs crimson for the chosen land and woad for the rest, centred on 800; the flags row centred; the five values beside their labels.
- **After the nineteenth build (d9b9b9207), committed:** the tray's six slot sprites as no-disable twins (6c2b7b7ec: the gold of a5ec83ad5 shipped, but the engine draws the empty slots disabled and the button shader greyed them; the add buttons lose the blended pulse); capture 34 answers every open event before the wide map (f14c76eaf); event window C's description at the vellum's fixed height so midsection never grows and four options stand inside the frame (8416ffa62, its test fixed in the commit after).
- **The next capture must also show:** the tray's empty slots in gold on woad, the marshal's rim walnut; the wide map with no event open (Lerendor and Eilaar); the long test event with its picture in its seat and its options inside the frame, and whether its text past five lines scrolls in the vellum or is cut (146 of 1,254 ZIN descriptions are longer than five lines: if cut, the next step is a scroll container inside midsection, which needs the engine to find Description one level down).
- **The event description's scroll trial (the lead, 17 November 2026; data/ui/event_window_c.json descriptionScroll, on):** Description lies in a scroll container (zin_event_text, the vellum's size, the kit scrollbar) inside midsection. Captures 27 and 28 show the short event (zin_realm.13) and the long one (zin_lore.3). What each outcome proves:
  - **Both texts show, the long one scrolls in the vellum, the picture in its seat and the options inside the frame:** the engine finds Description one level down and sizes midsection by its own box; the trial stands and descriptionScroll stays on.
  - **Both texts show but the long event's picture and options are pushed down again:** the engine finds Description but still grows midsection from its text; the form needs another way (Description's own maxHeight at the vellum inside the container, or the options and picture out of bottom_Window), and until then descriptionScroll goes off.
  - **No description in either event (an empty vellum):** the engine binds Description only as a direct child of midsection; set descriptionScroll off and rebuild in the same slot (the fixed-height form of 8416ffa62: the window still, a text past five lines cut).
  - **Country selection, 7f5409087:** the land tabs on 800 at a 63 px pitch, not overlapping (else the remaining offset goes into LAND_TABS_ENGINE_SHIFT), and the first flag under the first portrait.
- **Waiting for the resume:** the seven-glyph edit request from d29's names of the eighteen map modes.
- **The next capture must show:** the main menu column whole on a 1280 x 720 and a 1600 x 900 screen, "ZIN" in its face, the version line between the beads; Single Player's four commands in the same frame; the hover and disabled frames of the tablet strips (Continue with no save, Select Country with no realm chosen: the kit's dimmed frame, not grey); the country selection's land tabs and the realm panel's icon row (the focuses at 0.6 in focus_entry, untried in the game), the portrait slot at 0.7, the names on one band; the options window's four tabs with the open one lit, every row inside the body; the carved panel in Carriage and the State view beside text (if the recess's grain competes, one edit of the panel, not a filter); the pause menu's bead clean down both sides.
- **After the twentieth build, committed:** the save and load windows (0e0d211e9); the message setting dialog (c635cb8c0); the two generic popups, default_confirmation_popup and default_info_popup_window, as the kit lane's data in data/ui/popups_kit.json (4c79a3ebb); the Chronicle in the kit (3afc4b9ba, built before the lead asked for its picture first: the lead rules on chronicle_1x.png and its composite on a capture).
- **Tutorial and hints stay hidden (the lead, 17 November 2026):** the base game's tutorial is Italy 1936, and its hint windows (tutorial_hint_* in tutorialscreen.gui) open only in tutorial mode, which only the main menu's hidden sp_tutorial_button starts. frontend.test.mjs holds it: the built menu keeps the button hidden, no file ZIN writes names a tutorial window, and tutorialscreen.gui is never overridden.
- **The next capture must also show:** no hint window opens in the first minutes of a new game (the map, the bar and the first windows opened, with no tutorial_hint panel at the right).
- **Open for the lead:** ZIN's own hints (a guide to the Aoaz bar, the Gathering Dark and the courts) are a content piece of their own, not this lane's.
- **17 November, evening (the lead's order: the top bar first, K192):** the icon table and layouts A, B and B named are with the owner (`topbar_k192.md`, 2dd128e08, 36722f87f; pictures in the lead's notes folder); no art is requested until he chooses. The unit counters' kit look (9fc21acd8) is **out of the build again** (32de99025): a proposal only, unapproved, the owner chooses its plate and tints. The round list's first pass is in (3079d41e4); the naval mission glyphs are drawn and wait for the lead's word to cut (`docs/assets/interface_r3/source_png/naval_mission_glyphs-v1.png`); the five- and ten-steps' pips wait for the image sign-in, which the server revoked at 20:52 (`hoi4-imagegen login` is the owner's). The surfaces list has its generator in the repository (`surfaces.mjs`, `tools/content/surfaces.test.mjs`).
- **Left, in this order:** the top bar on the owner's choice (the art round: values, changed plaques, alert tiles in one hand); the naval glyphs' cut; the pips; the realm page (`zin_realm_window`) and the right roundel's panels (the realms' own windows), which are this lane's; the map-mode column and its seven-glyph edit (waits for capture 29); the tension window to show the meter and its causes.
- **Not run by this lane:** the build's own gates on a full stage (the lead runs them before the build). The lane's suites for what it touched pass: frontend, ui_dialogs, ui_kit, ui_fonts, ui_reskin, ui_nodown, court_windows, economy_windows, gui_lint.

**Resume:** where the lane stands, what is next and what is half-done is in `RESUME.md` (15 November 2026).

The review of the Linux captures (`04_capture_review.md`, section 1) ranks the top bar first: the base game's two thin rows of small icons and values, reskinned in place, against the mock-up's tall band (`docs/plans/ui_overhaul/renders/assembled/windows/map_view_mockup-v1.png`, 1600 x 900). The lead accepted the order: (1) the top bar with the Aoaz bar, the tray of the two big buttons, the map-mode rail and the minimap frame; (2) the event window, mock-up first; (3) country selection; (4) the menu and the setup map. Rules: every element name the engine needs stays, geometry changes freely; after each meaningful tranche a real capture (an overlay build and a `DRIVE_OVERLAY` drive in the lead's heavy slot), put beside the mock-up in `04_capture_review.md` before the tranche counts as done.

## What the engine gives (installed `interface/topbar.gui`, 1,118 lines)

- `topbar` (the whole bar) holds the flag (`player_flag` at 12, 14), the realm values in one row at y 5, each as a background icon, an icon and a text box placed by hand: `pol_power`, `stability`, `war_support`, `manpower`, `industrial_capacity` (with `industrial_ratio_bar`), `fuel_value`, `supply_value`, `convoys_count` (each of the last three with a ratio bar), and four small windows `cp` (command power), `land`, `navy`, `air` (experience; `nukes` is inert in ZIN).
- `country_menu_window` at (217, 36) holds the window buttons as a chain: `faction_button`, `decisionview_button`, `intel_agency_button`, then nested `after_*` windows each placing the next button 55 px on: `technology_button`, `diplomacy_button`, `trade_button`, `construction_button`, `production_button`, `deployment_button`, `logistics_button`, `officer_corp_button`; `army_button`, `navy_button` and `air_button` sit at its right end. Each button keeps its alert counters (`*_amount_*`, `*_bg`) beside it.
- `time_control_window` at the right (−378, 7): `DateText`, the pause buttons, `button_speeddown`, five speed steps, `button_speedup`; `menu_button`, `help_button`, `achievements_button`, `dismissed_alerts_button`, `threat_button` and `threat_value` around it.
- ZIN's own: the Aoaz bar (`interface/zin_aoaz_bar.gui`, modules/ui.mjs), the two big buttons at the bottom centre, the map-mode buttons (`interface/mapmodes.gui`) and the minimap (`interface/minimap.gui`).

ZIN shows twelve values where the mock-up draws seven, and fourteen window buttons where it draws eleven, so the rebuild groups them instead of copying the mock-up's count.

## Target geometry (1600 x 900; the mock-up's proportions)

| Part | Box | Content |
| --- | --- | --- |
| Band | 0, 0 to 1600, 78 (the height the windows assume; was 132 until the capture of 0b83a01ff) | One picture in levels (K156): flag niche, woad value band, stepped walnut button rail, carved right end; drawn in three segments that join (`image_turn_k152.json`, `next_turn`, `k156_topbar_segments`) |
| Flag | 8, 4, 136 x 124 | `player_flag` on a framed shield plate |
| Value row | 134, 3 to 1382, 40 | Four groups unframed on the cloth with a divider between groups: realm (political power, stability, war support), strength (manpower, factories), supply (fuel, supply, convoys), experience (command power, land, sea, air). Each value: its icon, then its number left-aligned, the ratio bar under the number where the engine has one; positions in `topbar_t1_geometry.json` |
| Button row | 132, 41 to 666, 75, then the alerts from 680 to 1322 | The fourteen window buttons as unframed painted emblems at 60 px, lit from behind on hover and when open, in four groups with 16 px gaps: realm (decisions, faction, intelligence), study and envoys (technology, diplomacy, trade), craft (construction, production, deployment, logistics), host (officer corps, army, navy, air); each button's alert counters at its upper right |
| Date plate | 1402, 11 to 1554, 40, the speed control on the shelf under it | `DateText` on the plate set into the bar's carved right end, speed down and up at its ends, the five steps as rising gilded bars under it |
| Right cluster | 1284, 54 to 1592, 126 | The lantern (Gathering Dark), menu, help, alerts and achievements buttons in one framed row |
| Aoaz bar | 8, 132 to 616, 176 | Hangs from the band under the flag as a framed tab with a capped end; its values in cells |
| Tray | 696, 790 to 904, 896 | A framed tray under the two big buttons |
| Map-mode rail | 1524, 196 to 1596, 568 | A framed vertical rail for the map-mode buttons |
| Minimap | 1352, 600 to 1596, 896 | The minimap in a frame with its four buttons under it |

## The pieces of the K152 image turn (14 November 2026, 11 requests) and the lead's reading

Drawn as clipped-corner tablets (`docs/assets/interface_r3/source_png/k152_*`): the full-width band, the value cell with and without an icon recess and the divider, the square button in four states, the date plate with tablet speed pips, the tray, map-mode rail and minimap frame, the Aoaz tab, a wide button in four states and a window body at field size; the event window mock-up; the shape sheet for the owner.

The lead's reading of the shape sheet, applied to every piece:

1. **The braided gold rim is for a few large frames only** (the band, the tray, the rail, the minimap frame, the window body). Small pieces (value cells, icon frames at 32 and 64 px, the square and wide buttons, the date plate and pips) take a thin plain gold rule, or they are all rim at their size. The drawn small pieces wear the braid, so they are redrawn with a thin rule in the next image turn; until then they serve the offline layout only and are not installed.
2. **The selected button differs by its ground, not only its rim.** The drawn square and wide buttons meet this (selected: a lit crimson-madder field and a warm glow, strongest in its row); the redraw keeps it.
3. **No walnut under text.** In the drawn cells, date plate and buttons the text lies on dark wool, the walnut only in the rim; the redraw keeps the text grounds wool or vellum.

## K156: the owner refuses one framed shape for everything (14 November 2026)

The owner on the tablet icon test and the shape sheet (K156): "no, i don't want the icons to be in any frames. The frames you create are boring. Frames for some types of icon families are fine, but most shouldn't have those simple frames. Focus icons for example should have actual impressive looking frames, like in vanilla. And idea icons don't need a frame, etc." Content icons are no longer this lane's to frame: each family takes its own form as the base game treats it (the art-debt lane writes that up), and the interface adds no frame around a focus or idea icon.

The eleven tablet pieces of the K152 image turn are not installed. The comparison sheet `k152_pieces_vs_vanilla_topbar.png` (the lead's notes folder) puts them beside the base game's top bar at the same scale, and shows why they are boring: assembled, they make a grid of about thirty identical gold-braided boxes, every value and every button framed alike, with no hierarchy, no depth and no focal point.

What makes the base game's top bar work (`interface/topbar/background.dds`, 2346 x 87, and the window buttons laid on it):

- **One picture, not repeated boxes.** The bar is one painted plate of worn gunmetal, drawn at its full size.
- **A hierarchy of plates.** A recessed slot holds the flag; a long upper plate carries the values; a second plate is stepped below it for the window buttons; an angled join ends it. The eye reads three levels, not thirty cells.
- **Ornament only at corners and joins.** Rivets, bevels and the angled join sit where plates meet; the long runs are plain metal.
- **Values and buttons sit on the plate.** A value is a small icon and its number on the metal, not a framed cell; a window button is a painted icon on the plate, which lights on hover and when its window is open.

The direction for ZIN's top bar, in its own materials (carved walnut, woad wool, gold):

1. The bar is drawn as one picture at its real width (as `background.dds` is), with its own levels: a carved walnut flag niche, an upper band of stretched woad cloth for the values, a lower stepped walnut rail for the window buttons, a date plate set into the right end, and gilded fittings only at the joins and ends.
2. The values sit directly on the cloth, with dividers between the four groups (realm, strength, supply, experience); no framed cells.
3. The window buttons are painted icons on the rail with no frame; hover and the open window light the icon and a soft plate behind it, so the selected one is the strongest in its row (rule 3).
4. The flag niche, the date plate and the end caps carry the ornament; nothing else does.
5. Contrast, size (rule 6: values at 16 px line height) and no circles all stand.

The geometry work of tranche 1 goes on with this picture in mind; the next image turn draws the whole bar as one picture at 1600 and 2346 wide, the date plate and the flag niche as its focal points, and the button icons unframed.

## The K156 pieces drawn and wired (15 November 2026)

The image turn drew the pieces to the K156 brief (`image_turn_k152.json`, `next_turn`), and the lead accepted the direction on the sheets `k156_topbar_assembled.png` and `_v2.png` (the lead's notes folder). The lead's three changes came next: bolder emblems of one weight, figures near 20 px, and the strip under the bar in a form of its own. The accepted sheets (provenance in `provenance_pending.jsonl` until a window opens) are:

- `ui/topbar/k156_topbar_segments.png`: the bar in three rows, the niche end, the plain run and the carved end with the date plate.
- `ui/topbar/k156_window_button_icons.png`: fourteen emblems of one weight.
- `ui/topbar/k156_window_button_wings.png`: the hawk, which replaces the sheet's heraldic eagle (K126).
- `ui/topbar/k156_button_light_and_pips.png`: the lights behind a button, the slats and the dividers.

The candle speed control (`k156_speed_candles-v1.png`) is installed (below); the dagged valance under the niche (`k156_aoaz_tab-v2.png`) is a candidate for tranche 4.

`modules/ui_topbar.mjs` (data `data/ui/topbar_k156.json`) cuts them into ZIN's own sprites in `interface/zin_topbar.gfx`:

- **The bar:** the niche, then the run repeated to 2,346 px. The run is cut where its ends meet best (columns 1511 -> 21), so the repeat is seamless at game scale.
- **The carved end:** anchored to the right edge over the run, from its carved date-plate frame on, so the seam it makes sits at that carving. The bar is one picture only at one width, and the end has to stay at the screen's edge at every width.
- **The fourteen window buttons:** two frames each, the emblem alone and the emblem over the amber light (its alpha taken from its light).
- **The divider.**

`modules/ui_topbar_layout.mjs` lays out `interface/topbar.gui` and `interface/alerts.gui` from the grid in `data/ui/topbar_k156.json` (`layout`, `flag`); `modules/ui_military.mjs` merges them with the other window overrides.

**At the windows' height (15 November 2026).** The capture of build 0b83a01ff showed that a 134 px bar does not work in the game. Every window opens at y 78 and covered the lower half of the bar. The alerts lay over the values. The age strip (it hangs from the top bar at y 90) hid the first buttons and the banner. The bar is therefore cut at 78 px, the height the windows assume (the base game's bar is 87 px and its windows overlap the last 9). In the bar's own frame (screen = bar - 4, - 1) the cloth row is y 4 to 41 and the rail y 44 to 74; the carved end is 206 px.

## K172: the bar on one grid (15 November 2026)

The owner asked why there was a gap above the banner, and why the window buttons were crammed together with inconsistent alignments. The lead's order: fit the banner to the niche exactly, lay every row on a grid written as numbers in the data, and test that no icon leaves it; no new art.

**The banner gap.** The engine draws a masked flag at its mask's size and ignores `scale`. With `scale = 1.2` the button's box became 98 x 62, and the 82 x 52 flag sat at the box's foot, 10 px low (measured on d00 of ab8501726). The niche's dark panel showed above it and its foot crossed the rail.

**The banner now.** Two 22-column bands of plain wood are cut out of the niche by code (`bar.nicheCuts`, sheet columns where the columns either side match best), so its opening takes the banner's 82:52 proportion. The niche is then 108 px wide. The opening is measured on the cut bar: the dark panel reached from its centre, with seams up to 4 px opened so that it does not join the wood around the frame. It measures 76 x 48 at bar 15, 20 (screen 11, 19). The banner is a ZIN masked flag, `GFX_zin_tb_flag`, whose mask is that opening's own shape (the carved corners stay uncovered) and whose overlay is clear. The build stops if the measured opening differs from `flag.opening`, and a test cuts the niche from the sheet and compares the two rectangles.

**The rows** (bar frame, 1600 x 900):

- **Values (cloth row):** one cell per value. Each icon is fitted to one 28 px box and centred in it, and the figure starts 32 px from the cell. Each cell is as wide as its value's widest real figure in `hoi_30header` (checked against the font), with 8 px between cells. The three experience icons are cut at the box's own 28 px from their reskin sheets (`xpIcons`); the base game's 14 px textures scaled twice read faint and blurred. A 4 px carved divider sits in an 8 px gutter on each side, only between the five groups. The ratio bars sit under their figures. The row runs from x 116 to 1348, 54 px before the carved end.
- **Window buttons (rail row):** one 52 x 30 cell for every button (the rail's full height), at a 56 px pitch with 12 px between the four groups, from x 116 to 932. The emblems are 28 px, with 24 px clear between neighbours. Frame 1 is the emblem alone. Frame 2, the open window's button, lays it over lit wood that fills the cell: the glowing interior of the smallest lit panel of the lights sheet, edges feathered. Each button has one counter, at its cell's upper right; the base game's second counters (expiring decisions, available operations, delivering contracts) are parked, and their counts stay in their windows. The decision and production glows are centred on their cells.
- **The right end:** the music list and the achievements take two rail cells of the button size just before the carved end. The down arrow, the five candles and the up arrow sit in one row of 20 px cells, with 4 px either side of the candles, centred under the date plate, all standing on one baseline (bar y 71) above the bar's bottom rule. Menu, help and dismissed alerts sit on the scroll at a 24 px pitch.
- **Alerts:** under the bar, right of the age strip, from screen x 616, y 85, on the base game's 43 x 38 alert cells at a 48 px pitch. They end 280 px from the right edge, and a second row runs 44 px lower.
- **The age strip (the Aoaz bar, `modules/ui.mjs`):** no rings. The meter and sigil emblems are lifted off their red roundels by code (`aoaz_bar.json` `lift`: the madder cloth keyed out inside a disc short of the cord; the wax seal's centre kept). The realm and panel buttons are cells like the top bar's: clear at rest, so the sigil stands alone, and lit wood when hovered or pressed.

**Fit by width.** At a 60 px pitch the fourteen buttons do not fit at 1280. At 56 px the row ends at 932 and the right-hand cells start at 966 at 1280, so the row fits from 1250 px wide. The value row needs about 1560 px. The engine has no width condition, so below that the carved end covers the row's tail, which holds the values last in the base game's order of importance: world tension first, then air, navy and land experience (all four at 1280). The taller bar (K174) is the place to answer this.

**Evidence.** `modules/ui_topbar.test.mjs` fails on any icon, figure, divider, button, glow, counter, speed control or alert off the grid, and on a banner that differs from the measured opening. The lead's notes folder holds the composites over real captures: `k172_topbar_window_1600.png` (d5, a window open, its button lit) and `k172_topbar_alerts_1600.png` (d00, the alert row beside the ringless strip).

**Known limits, to settle on the next capture:**

- Whether the engine shows frame 2 for the open window's button (the base game's two-frame top bar buttons suggest it does).
- Three landscape emblems of the strip keep the curve of the roundel along their lower edge, where the scene met the cord.
- The decision and production glows are the base game's 55 x 41 halos and reach 6 px past the rail.

## K174: the taller bar (16 November 2026)

The owner chose a taller bar with everything in it bigger (K174). The kit's one screen constant `data/ui/kit.json` `screen.topBarHeight` is 92 px, and every window that opens under the bar reads it (`TOP_BAR_HEIGHT`). The lead approved the cut on five points, each held by a test in `modules/ui_topbar.test.mjs` or `aoaz_bar.test.mjs`.

- The art: `art/source/ui/topbar/k174_topbar_segments.png` (an edit that empties the candle shelf and narrows the niche opening to a flag) with its alpha read from `k174_topbar_segments_alpha.png` (`alphaOf`, the edit came back opaque), and `k174_value_icons.png` for the supply and convoy values. Provenance is in `art/source/provenance.jsonl`.
- The value row: every value icon sits in one 28 px box and is trimmed and fitted to it (`valueIcons`: cells of the reskin sheet or boxes of the K174 icon sheet).
- The finial buttons: the menu, help, dismissed-alerts, music-list and achievements buttons sit on the carved finial of the end piece (see the faults below for their cells). Nothing stands on the rail after the last window button, which clears the end piece at 1280.
- The banner fills the 79 x 50 niche opening on all four sides after the 8 px cuts.
- The age strip and the alert row share one top (y 96) and one height (38 px), and the strip's left edge is the first value's x. The strip's controls and text are centred in its height (`AOAZ_ROW_Y`, `AOAZ_TEXT_Y`).
- The date is centred in the plate; the longest real date (`00:00, 30 Vaelei, 1748`) fits with 8 px to spare, checked against every short month name of the calendar.

The lead's review of the composed picture (16 November 2026) gave six faults, each fixed and held by a test:
- **The value gaps.** Each figure's box is exactly as wide as its widest real figure in hoi_30header, and one 14 px gap runs from the end of that figure to the next icon everywhere (between groups, a 4 px divider in a 5 px gutter either side). The lead chose to seat world tension in the carved end, but the end has no seat for it: its plate takes local x 15 to 172, the candle shelf 20 to 168, and the 36 px finial holds the five buttons. The lead's fallback keeps the figures at full size: at 1600 the row ends 24 px before the carved end, and 16 px would touch its rim.
- **The dark pot after the tension figure** was the base game's transparent click area, which the offline renderer drew from its `spriteType`. Its `spriteType` is the transparent sprite too now.
- **The grey squares on the decisions and production buttons** were the base game's alert halos. They are the amber and red lights of the bar's own lights sheet (`alertGlows`), cut to 64 x 44 and centred on the cell, shown by the engine only while the alert is on.
- **The candles** each fit a box of 18 x 28 on the shelf's baseline at one scale for both frames: candles 3 to 5 fill the band's 28 px. Candle 1 is 17 px tall, limited by the width of its holder. The lit frames carry the flames and the lit wax of the sheet.
- **The five buttons on the finial** are the bar's own walnut lozenges (`k174_finial_buttons.png`, an edit that drops the fleurs and enlarges the emblems), resting and lit, in a zig-zag of 24 px cells whose lozenges interlock without touching. A centred emblem can be at most half a lozenge's width, so the emblems are 10 to 15 px. At 24 px the lit frame is 28 to 43% brighter than the resting one, its emblem 14 to 20%.
- **The age strip's figures** are in the bar's figure face one step down (hoi_24header, `AOAZ_FONT`), centred in the strip's 38 px. Each meter slot is as wide as its icon and its widest written value (128 px: "The Temples" is 92 px). The strip is 616 px, so the alerts start at x 796.

The layout lint runs on the bar and the alert row in one test, and on the strip in its own. The alert row's seven L6 findings are the base game's own alert cells (the same findings in its `alerts.gui`) and are waived with that reason.

## The build 13 review (16 November 2026)

The thirteenth build drew the 92 px bar and the kit art in the game. The lead's review of its captures (`C:/zr3/b13`) and what became of each fault of this lane:
- **The age strip under an open window.** The strip is right-aligned under the carved end, 4 px from the screen's edge and 4 px under the bar's rim (orientation `upper_right`, y 95; the bar's last row is y 90 on screen), where a window opened from the left never covers it. The alerts start under the first value (x 172) and end 8 px before the strip, both counted from the right at any width; an open window covers alerts, as in the base game. The capture commands 21 to 23 click the strip's new seats (the age plate at 1054, the realm button at 996 and the panel button at 1580, y 114, at 1600 x 900).
- **The date.** It is set in hoi_22tech, the largest face that holds the longest real date in the plate's well (137 px; hoi_24header takes 154 against a 152 px box), centred in the well.
- **The value row.** Supply's real figure is "100%", so its box is 46 px. The green underline under the fuel figure is the base game's fuel ratio bar (how full the fuel stock is), as under the factories, supply and convoys.
- **The dark square on the fifth button.** The base game draws the diplomacy button with `GFX_topbar_international_market` (a coin sack on an iron plate) whenever the international market is open; no interface file names that sprite. The bar writes its own emblem there (`k174_market_emblem.png`: a merchant's purse with a small balance, resting and lit like every window button), at that sprite's texture path (`gfx/interface/topbar/toolbar/international_market_button.dds`). It is cut in the base file's own frame, two of 55 x 41 (the emblem's `cell`; the other buttons' cell is 56 x 42), and the sprite's reskin row has the writer `topbar`, so the reskin writes nothing at that path.
- **The focus tree** opens under the bar (the research module's `topBar`, at the kit's screen constant) in the kit frame, with the kit's scrollbars, close button, zoom buttons and a search field cut from the kit well at the base game field's size; its title starts at x 64, clear of the frame's corner.
- **The pause menu** is drawn in the kit: the kit frame, kit tablets for the six commands and the homepage and privacy links as small kit tablets with their names, every control clear of the frame's corner carving (the window is 400 px tall).
- **The title row** of every window in the kit frame is one rule (kit.json `titleRow`, kit.md), checked by the lint (L10, L11).
- **The event window C** (the lead's worst fault of the build, capture d26). The engine lays an event window out top to bottom: it places `bottom_Window` right under `midsection` (the vellum container), whatever position the file gives it, so the picture and the options drew 204 px low, the picture hanging out of the window and the second option under its bottom rail. The offline renderer reads the file's positions and could not show it. The picture now sits in `top_Window`, which the engine never moves (the base game's news event keeps its picture there too); the options grid stays in `bottom_Window`, declared where the engine puts it (y 204) and 20 px into it, so it lands under the vellum and moves down with a longer description. A test models the engine's placement: the picture inside its seat, four options above the bottom rail, the minimize button inside the title plate. The black slab round the frame was the generated body's own black ground, which the module made opaque; it is matted to transparent from the border. The description reads in the kit's reading face (`vic_22`) on the kit vellum, which covers the vellum painted into the body with its painted scrollbar track; the engine draws the kit scrollbar only when the text needs it. The window hangs at y 140, under the age strip, which it never covers.

Open: the state view, the theatre bar (the "Tholdael" plate: a theatre named after its strategic region, in the old reskin), the tooltips (the kit's tooltip piece is vellum for dark ink, while the engine writes light text with colour codes made for a dark ground) and the map-mode column (its round buttons carry their frames in their pictures).

## Finial C (16 November 2026)

The lead did not accept the lozenge finial and chose layout C: square plaques with canted corners (`art/source/ui/topbar/k174_finial_plaques.png`, gpt-6-luna), each a dark ground inside a thin gilt rule with a light-gold emblem, lit amber.
- **Plaques:** 22 px, in two columns from the right edge. Book, scroll and bell are at x -25, rows 9, 35 and 61; lute and laurel are at x -50, rows 9 and 35, top-aligned with the first column. Plaques are 3 px apart and 3 px from the edge, and the two-plaque column ends 3 px above the speed-up arrow (rows 60 to 80). `ui_topbar.test.mjs` holds these clearances.
- **The plate:** 14 px shorter, with its left end in place. Code only slices it (`bar.endShorten`): above sheet row 857, under the plate's ledge where the grain runs level, sheet columns 1150 to 1183 come out of the plate's even middle, and the plain-wood column 1413 is repeated 34 times between the plate's frame and the carving. The carving keeps its place, and the shelf, its rail and the lower carving below the seam stay whole.
- **The date:** the shorter field is 138 px. hoi_22tech's longest date takes 137 px, so the date moves to `zin_date_18`: the Alegreya bold 14 glyphs of cg_18b at full strength (glyph pixels white, alpha up to 255, measured). The longest real date takes 119 px, 19 px to spare; the test keeps the 8 px margin. The pause plate behind it is scaled to the shorter field (0.67).
- **The speed row** stays centred on the plate (`plateCentre` 87).

`finial_c_end_1x.png` and `finial_c_end_3x.png` in the lead's notes folder show the end piece resting and lit.

## The fourteenth build's review (16 November 2026)

- **The value boxes hold the figure's ink.** The engine cuts a figure whose drawn glyphs pass its box, and in hoi_30header each glyph's ink runs 1 to 3 px past its advance (the font's 2 px padding). "100%" has 46 px of advance and 48 of ink, so supply read "10…" in its 46 px box. Every box is now as wide as its widest real figure's ink, and the 14 px gap counts from that ink. The figure starts 30 px from its cell (31 before), so the row still ends 8 px before the carved end at 1600.
- **The date is centred on its plate.** On the capture, the carved plate's dark field covers rows 6 to 41, the pause plate's band rows 15 to 30, and the digits' ink rows 19 to 27: each about 1 px high. The band moves to y 16 and the date to y 15 (`layout.end.centring` keeps the measured rows, and the test holds both to the field's centre).
- **The finial plaques are whole.** On the capture the right column spans x 1577 to 1597, 3 px from the screen edge, as laid out.
- **The strip's text** is in the alert counters' face, hoi_16mbs (it was hoi_24header, larger than the alerts beside it). The age is centred between the Chronicle plate's left diamond and the new-entry jewel, 7 px clear of each.
- **The pause menu** has its title in the band that stood empty above the commands: "Paused" (the base game's `CORE_PAUSED`, as the menu pauses the game) in gold on the kit's title plate, 208 x 36 between the two upper corner carvings, centred. The homepage and privacy links are in the commands' face, hoi_20bs.
- **The red outlines on the map** are the engine's border of a demilitarised state (`BORDER_COLOR_DEMILITARIZED`, 1.0, 0.06, 0.0, drawn at about half strength over the land). Seven states start demilitarised in their history (`set_demilitarized_zone = yes`, among them Aenor's state 241). Nothing of the kit draws them. If they should read in ZIN's palette, the colour is one define in `common/defines/zin_graphics_defines.lua`.

## Tranches

1. The band and the value row: the band at 78 px (first laid at 132 px), the flag niche, the twelve values unframed in four groups with dividers. The geometry is laid out and rendered offline (`topbar_t1_geometry.json`, sheet `k156_topbar_geometry_t1.png` in the lead's notes folder: same diagnostics as the unchanged bar); it is wired into `data/ui/military_ui.json` together with the band art, because on today's 87 px band the ratio bars hang into the button rail. Done when an overlay capture shows the row beside the mock-up.
2. The button row: the window-button chain re-spaced into four groups at 60 px (the `after_*` offsets), the alert counters moved with their buttons, the army, navy and air buttons into the host group.
3. The date plate and the right cluster.
4. The Aoaz bar as a hanging tab, the tray, the rail and the minimap frame.

Each tranche: `hoi4.gui_render` previews while laying out (offline), then an overlay build and a `DRIVE_OVERLAY` capture in the lead's heavy slot, judged beside the mock-up in `04_capture_review.md`.

## Open

- The Banner Hall top-bar sheet of 9 November (`docs/assets/interface_r3/source_png/ui_topbar_banner_hall-v1.png`, provenance in `provenance_pending.jsonl`) is superseded by K152 and is not shipped: its speed strips are red roundels in gold rings, its date cartouche a pill with round ends and its alert tray a rounded rectangle. Its bands passed, but alone they do not move the top bar toward the mock-up. `03_capture_plan.md` step 0 is void.
- Every piece of the rebuild comes from the next image turn, briefed under K156 (`image_turn_k152.json`, `next_turn`): the bar in three joining segments, the fourteen window emblems unframed, the lit glows behind a button with the speed bars and the group dividers, the tray, rail and minimap frame each in its own form, and the Aoaz tab. The tablet pieces of the K152 turn are not used.
- The command power icon and the experience icons render faint on the wood in the offline preview; they are judged again on the woad cloth of the new band.
- The top bar's height pushes every window that opens under it (they anchor to the screen top): their positions are checked in each tranche's capture.

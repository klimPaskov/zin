# Interface lane A: the most visible faults, checked in the game (23 November 2026)

**Status:** working notes of interface lane A (a sub chat of the lead), for the interface audit's faults 1, 2, 4 to 9, 13, 16 to 18, 24 and 25 (`docs/plans/audit_20261121/interface.md`).
Nothing here is the owner's acceptance.
The game pictures are run b1, one boot of the isolated Linux game shared with UI lane B, on the applied build dbb335478 at 1600 x 900 (pictures in `C:/zui/b1/`, copied by lane B to `docs/plans/zin-lead/captures/b1_lane_ab/`; lane A's steps are d57 to d69).

## What the game shows now

| Audit fault | Before (audit) | After (b1) | Verdict |
| --- | --- | --- | --- |
| 1 Focus states | available and unavailable the same slate plaque | family 07 laurel plaques (owner answer 76): completed green with gold laurels, available amber, unavailable grey (d3, d58) | three states read apart; in progress not yet captured (the Shift+Click step did not reach the tree, d68) |
| 2 Raw names in focus requirements | none captured | "Temple Favour at court is below 70", "Requires The Oaths of the Golden Cause" (d58, d59) | fixed; the gate passes on all 1,685 blocks of the applied tree. The same fault in decisions is fixed at the source (118c966c6), not yet built |
| 4 Windows opening behind | state view under the Chronicle | base screens draw over the panels, panels close each other (d62 to d66) | fixed, with two new faults below |
| 5 Red demilitarised border | 1.05:1, hue only | strong red line at rest (d00); a very thick saturated band at close zoom (d57, d68) | fixed; the close-zoom weight is for the owner to judge |
| 6, 8 Tiny text, the Aoaz values | 5 to 8 px ink, Defiant 3.85:1 | corner values 10 to 11 px on vellum, 11.8:1 and more; Defiant 13 px, 5.59:1; top bar values 13 to 15 px | mostly fixed; four values are a pixel under 11 px |
| 7 Coloured figures | Study 1.55 and 2.29, Craft 3.48, Decisions 4.23 | 7.36, 6.34, 7.62, 13.73 | fixed in contrast; Decisions costs and Craft's -32 at 8 to 10 px |
| 9 Focus screen ground and filters | green felt, round filters | woad ground, square walnut filter tiles (d3) | fixed; the search box keeps a round left end |
| 13 Unit counters | base form | base form (d00) | open (an asset family: assets-lead) |
| 16 Alert row | floats under the bar | floats under the bar (d00) | open: concepts below |
| 17 Army tray | two buttons bare on the map | one or two buttons bare on the map (d00, d57) | open: concepts below |
| 18 Town labels overprint | Tangorrent over Grafas | the same (d00); OLO's name over Tovodor | open (map lane) |
| 24 Tooltip covers its button | tooltip over the Aoaz bar | the realm button's tooltip lies over the opened panel's title (d22) | reduced; cosmetic |
| 25 Minimap and map-mode column | base layout | base layout, the text list of modes under the debug badge (d57) | open: concepts below |

Measured with `tools/content/checks/capture_text.mjs` over `docs/plans/interface_r3/capture/text_regions_b1.json`.

## New faults the run found

1. **Every ZIN panel opens over the top bar's right corner.** `lib/ui_layers.mjs` puts the panels' top at y 136, under the old Aoaz bar (y 95, 38 tall). The b13 corner holds the Aoaz values and the panel buttons and reaches y 158, its lantern housing y 186 (measured on `art/source/ui/topbar/b13_sheet_corner_deep.png`). An open panel hides the six panel buttons, and a click meant for the Golden Court lands on the open realm page (d64, d65; lane B's d23). Starting the panels at the corner's foot (y 188) leaves at most 532 px on a 1280 x 720 screen, and seven panels are 556 to 584 px tall, so the fix needs a choice (below).
2. **The Chronicle (1,068 px) and the Road (1,120 px) reach under a left-edge base screen at 1600 px** (d63: politics hides the Chronicle's category column).
3. **The start's message box** ("Word from Goldoroth") is a bare dark panel with empty list rows, standing all game until right-clicked (d00 to d57).
4. **Craft's header** (lane B's window): pale plates stand behind the figures, cut into "Shipwrights" and "Pending", and lay light figures on cream (d8).

## Concept options for faults 16, 17, 25 and the message box

Drawn with `hoi4.image_interface` (gpt-6-luna, `chatgpt_login`) over the capture d00 as geometry anchor and the kit sheet as style anchor; provenance in `provenance_pending.jsonl`; prompts in `docs/assets/interface_lane_a_concepts/prompts/`.
Sheets: `map_chrome_options_1.jpg` (today, 1 to 3), `map_chrome_options_2.jpg` (4 to 7); each option at full size as `concept_map_chrome_<a|b>-v<n>.jpg`.

| # | Idea | Faults seen at full size |
| --- | --- | --- |
| 1 | Alerts as a second carved tier hung from the bar; army buttons on a small plinth; a corner console with a minimap window over the map-mode grid; the message on a framed vellum card | console slightly crowded |
| 2 | As 1, the message card taller | the card keeps an empty dark band above its title |
| 3 | As 1, a smaller minimap | none found beyond 1 |
| 4 | As 1, heavier plinth | the message card keeps an empty band |
| 5 | Alerts as a vertical rail down the left edge under the flag; one bottom command bar from the centre to the right corner holding the army buttons, the map modes and a minimap; the message as a slim scroll | the rail's signs and the bottom bar's map-mode signs are invented; a fixed rail looks empty with few alerts |
| 6 | As 5 | **not shown**: the rail is empty and the message scroll blank |
| 7 | As 5, the bottom bar the screen's full width from the centre | the bar's signs are invented |

What the engine forces: the alert row, the army tray and the map-mode column are base windows (`alerts.gui`, `leadergroups.gui`, `mapmodes_interface.gui`, `minimap.gui`) and can take ZIN frames and positions; the number of alerts varies, so a tray must look right with one alert and with twelve; the message box is the engine's notification window.

## ZIN panels as main windows (owner answer 180, built 23 November 2026)

His word: "do like its in vanilla? Like the main ui that is open gets closed when another main ui shows up? why do we need to make it overlap with other uis".
The engine has no effect that opens or closes a main window and no trigger that sees one (the installed effects, triggers and console documentation; `common/scripted_guis/_documentation.md` lists only parent tokens), so the closest form was built, on the lead's word:

- every ZIN panel (realm page, the court panels, the Chronicle, the Road) stands where the base screens open: the left edge, its top on the window line (`lib/ui_layers.mjs` `LAYER`, `panelPlacement`);
- it is parented to `top_bar`, so a base screen opened later draws over it in the same place;
- `applyPanelCopies` (a pass in `build.mjs`) gives every panel one scripted-GUI copy per main-window token (`MAIN_TOKENS`: politics, focus, research, diplomacy, trade, construction, production, deployment, logistics, decisions), shown only while that window is open and drawn directly above it, so a panel opened over a base screen covers it in the same place; `panelCopyProblems` stops the build on a missing copy;
- ZIN panels still close each other, and each panel's key in the corner closes it.

**The accepted gap:** a panel covered by a base screen stays open under it and shows again when that screen closes; the intelligence court, the overviews and the league have no token, so a panel opened over one of them stays under it. A 704 px panel covers every left-edge screen but politics (840), whose right 136 px stay in view beside it.
The window line (110) is the top bar's real foot and off the 4 px grid: a top-level window's own y may stand on it (`checks/ui_checks.mjs` check 18, `onGrid`).
Not yet built or captured.

## The second round of map-chrome concepts (owner answer 180)

His word on options 1 to 7: "none really, i would like something like a scroll, like on the pictures 5 and 6, but also a mix of 2 and 3. 1 alone for example would like any other ui window imo."
Drawn the same way (capture d00 as geometry, the kit sheet as style), with options 5, 6, 2 and 3 sent as subject anchors and every sign to be copied from the capture; sheet `map_chrome_options_3.jpg` (today, 8 to 10), each at full size as `concept_map_chrome_c-v<n>.jpg`.

| # | Idea | Faults seen at full size |
| --- | --- | --- |
| 8 | The twelve alerts on a carved tier hung from the bar with scroll rollers at its ends (2's tier as a scroll); the two army buttons on a low unrolled scroll joined to a corner console holding the minimap over the map-mode grid (3); the message as a slim scroll | the minimap window shows Earth's continents (the engine draws Aoaz there) |
| 9 | As 8, the console taller with a scroll title band, the army scroll shorter | the same minimap stand-in |
| 10 | As 8, the bottom scroll running under the console to the screen's corner | the same minimap stand-in |

Not shown: c-v4 (its map-mode signs are invented: layers, charts, a gear, an anchor) and round d (`concept_map_chrome_d-v1` to `-v4`): the alerts on a vertical scroll down the left edge, whose wells hold invented signs, and in d-v2 the old alert row and army buttons left in place beside the new ones and an empty dark box behind the message.

## The top bar against its concept (owner answer 181)

`topbar_concept_vs_game.jpg`: concept b (top bar 13) over the game's run b1 d00.
The differences, and what was done (commit 3a8f7505b):

| Part | Concept | Game (b1) | Done |
| --- | --- | --- | --- |
| Window buttons | about 46 px plates, 32 px signs, one even run | 36 x 38 plates, 26 px signs; they read small | 42 x 44 plates at a 45 px pitch, 32 px signs; the corner's six panel buttons the same size |
| Corner | two rows: the age, the regency and two values over five buttons | three rows (values, regency and speed, buttons), the panel key bare beside the last button | the rows set to the larger cells; the key seated in its own carved seat (`GFX_zin_tb_finial_seat`), its sigil at 0.7 of the seat |
| Speed | the minus, candles and plus on the date plate | the arrows and candles in the corner's second row | kept: the date well holds the longest real date (167 px) and no more at 1280 |
| Flag housing | 195 x 140 | 167 x 120 | kept: a larger housing pushes the seven values past the corner at 1280 (the corner starts at x 820) |
| Lower tier at 1600 | the corner follows the last button | 350 px of bare carved tier between the last button and the corner | kept: the corner is right-anchored and the buttons left-anchored, as in the base game; the tier runs on under the corner (answer 132) |
| Lesser values | five carved pills after the seven | the same, at 22 px | kept: at 1280 they cannot grow |

Before and after in the game: the next boot.

## The message card (map chrome option 2, owner answer 185)

His word: "lets go with the second one here actually. But fix the overalpping like this silver arrow thing and make it more neat when stacked."
The silver arrows were the base game's stack: the notification centre (`interface/notifications/notification.gui`) lays every new card 20 px (`maximum_offset`) under the last and draws it over it, so each older card showed only its top 20 px, where its war icons stand (y 6): the arrow tips.
Built (`data/ui/military_ui.json`, the two notification files added to `OVERRIDE_FILES`):

- the card (`legacy_message_popup_window.gui` in a 392 x 206 `notification_entry`) is the kit's thin frame with a woad band holding the sender's flag, the title in gold and the receiver's flag, and the message in ink on the kit vellum; the war icons, the flag frames and the bottom plate draw the blank; the timeout bar runs along the frame's foot between its carvings;
- the stack's step is the card's whole title tab (50 px), so each older message shows as one clean titled tab above the newest card; the box holds three tabs and a card (356 px);
- the box keeps the base game's top line and stands 120 px in from the right edge, clear of the top bar's lantern housing at 1280 x 720.

`message_card_stack.jpg`: today beside three stacked cards, composed from renders of the built files (the renderer leaves the engine's strings blank, so the titles and messages are stand-in type, and the frame behind is a window open in that capture).
The alert tier, the army plinth and the corner console of option 2 need their own generated pieces: not yet drawn.

## The rest of option 2 (the lead's calls A1 and B1, 23 November 2026)

- **Alert tier** (d2c26c833): each alert window draws a plank of the bar's lower tier and its carved end; the next plank covers that end, so the tier ends after the last alert. `alert_tier_preview.jpg`.
- **Army plinths** (12d47eb8b): the general's and the field marshal's add buttons draw kit twins of their slots standing on a ledge of the bar's own carving (`data/ui/kit.json` `tray_add_*_plinth`), each the slot's own width and inside its portrait window. The accepted K185 tray and the navy's admiral slot are unchanged. The grey block behind the empty marshal slot in b1 d00 is the engine's, not the plinth's: still open.
- **Console** (d3dc86913): the map-mode window stands 16 px further left; one 114 x 249 console of the kit frame (`mapmode_console`) is the column's ground, its corner leaves clear of the chevron and the search glass, its top on the column's own line, where the theatre list stands.
- **Minimap: not built.** No b1 capture shows the base minimap (`minimap.gui` `mini_map_interface`, 268 x 97 at the lower right, with a slide handle), and nothing in the installed files says how the engine shows it. The next capture has to find it before it goes over the console.

`plinth_console_preview.jpg`: today beside the plinths and the console, from renders of the built files.

## For the next shared boot

- The in-progress focus plaque: the focus tree, then Shift+Click on an available focus (a plain click opens its details window, d60).
- The "no access" red highlight: a host selected and dragged over a realm without access, at the default zoom and zoomed out.
- The Golden Court opened from the corner and the tooltip of its button, with no other panel open (an open panel covers the corner's buttons).
- The special projects window for the assets lead (owner answer 179): the facility list and one project open, with the nine first special-project icons laid over as a `DRIVE_OVERLAY` (their DDS files from the assets lead in `C:/zui/sp_icons/`, and a copy of `interface/zz_zin_institutions.gfx` whose nine `GFX_zin_sp_*` sprites point at them; today they point at idea icons). Aenor starts with no facility, so the boot's console file gains one line that raises a land facility in the capital, which opens no popup: `eval_effect 1011 = { add_building_construction = { type = land_facility level = 1 instant_build = yes } }`.
- The top bar at 1280 x 720 and 1600 x 900 (the before is b1 d00), beside its concept.
- Two and three messages stacked: AI declarations of war by `eval_effect`, the realms picked live, the stack captured before any is closed.
- The minimap: whether the engine shows `mini_map_interface` (its slide handle at the lower right), the army tray empty and with one army, the console at 1280 and 1600.
- The army tray empty: the field marshal's slot in its kit rim (5ca2df311; the old reskin's grey frame gone) on its plinth, beside the general's.

## The focus title plate stays left (the lead's ruling, 29 November 2026)

The layout lint's L14 finds `zin_focus_title` (the woad title plate at x 56, 420 px wide) 534 px off the centre of the full-width focus window at 1600.
The owner's accepted focus screen is K205 (concept B, the woad war table, with the title plate in concept A's form: the kit's woad plate with gilt leaf ends on the walnut bar, at the width the longest title needs).
In the accepted picture (`docs/plans/audit_20261121/ui_concepts/ref_focus_k205_B_woad_table.jpg`, `docs/assets/court_concepts_k199/focus_screen_concepts.md`) the plate stands at the left of the header and the filter plates and the search stand at its right, so the plate stays left and the kit's centred-plate rule does not apply to this window.
No test lints `nationalfocusview.gui` for L14, so there is no waiver to write; if one is added, its reason is this paragraph.

## Resume note of the UI night lane (29 November 2026; paused until 5 December, answer 354)

Nothing of this lane is running: no render chain, waiter or slot take.
**Uncommitted source (the top bar, lane A's earlier work plus mine):** `data/ui/topbar_b13.json`, `modules/ui_topbar_layout.mjs`, `modules/ui_topbar_x10.mjs`, `modules/ui_topbar_b13.test.mjs`, `modules/ui_topbar_concept.test.mjs`, `aoaz_bar.test.mjs`, `lane_a/topbar_concept_map.md`. Mine in that set: the ratio bars now start under the pill row in concept mode (`ui_topbar_layout.mjs`, tested in `ui_topbar_concept.test.mjs`). The lead's rule: no commit until a game capture shows the bar.
**First thing on resume: the top bar's game capture** (when WSL is up and the slot is free): `topbar_capture/README.md` here (overlay build `node docs/plans/interface_r3/lane_a/topbar_overlay.mjs C:/zui/topbar_overlay`, the `DRIVE_OVERLAY` boot, six step files), judged beside `docs/plans/interface_r3/topbar_b13_concept.jpg`.
**Then the offline batch**: `C:/zpv/uinight_work/chain4.sh` (focus window, alert icon window, tray's leader groups, map-mode console, minimap window; restages `C:/zpv/uinight` first; the scratch folder may need `stage.mjs --root C:/zpv/uinight` again after an apply). The tray, the minimap and the in-progress focus plaque need the game capture.
**Done tonight:** doctrines (start, chosen), Commerce, Raise & Muster, Host Rolls pass; Carriage's bar overlap is the renderer's (87 px texture, the game draws 62); `night_renders_20261129.jpg`; `map_chrome_options_sheet_for_owner.jpg` (the owner's question, no pick made); the preview check flags a missing window (`581c1e05a`).

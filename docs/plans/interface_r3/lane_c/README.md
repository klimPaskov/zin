# Interface lane C: the full surface pass, first half (23 November 2026)

The owner's answer 170: go through every interface surface again and fix the obvious faults, the bad layouts, and redesign where needed.
This lane takes the parent screens of `surfaces.md` that a player sees first (`seen = yes`), minus what ui-a (text, layers, top bar) and ui-b (state view, politics, Craft, Golden Court, event window) own.
ui-d takes `seen = likely` and then the rare screens.
Evidence classes are the audit's: **[game]** a picture of a real run (capture `b1_lane_ab`, the applied build `dbb335478`), **[render]** an offline `hoi4.gui_render` of the current source, **[source]** reading of the generators.

## How the current source is previewed

The applied game files lag the generators (18 interface files differ between the staged source and the applied tree on 23 November: Commerce, Study, popups, Craft, politics, the state view and others), so a render of the applied tree shows old layouts.
`preview/` holds the harness this lane used, in 36 s per staging and about 70 s per render:
- `ui_stage.mjs` runs the UI generators (dialogs, frontend, Chancery, military and economy windows, top bar, event window, kit) into a `Staged` map with no art, no reskin and no full build, and writes it to a scratch folder (`C:/zuic/staged`);
- `restage.sh` lays that over a scratch mod root made of real copies (no junctions) of the applied `interface/`, `gfx/interface`, `gfx/fonts`, `gfx/FX`, localisation and scripted files;
- `ui_render.mjs <label> <window> [WxH,WxH] [scenario.json]` renders one window of that root through its own stdio server for `hoi4.gui_render` and saves the full and cropped pictures;
- `sheet.py` joins pictures side by side with labels.

The renderer draws no engine lists and overlays every tab, so a window with engine rows (Raise & Muster's six rows, Commerce's tables) is judged by its source geometry and the game capture beside the render.
The scratch root is deleted when the lane ends (disk hygiene).

## Fixed, in the generators (each with a test)

| Screen | Fault | Fix | Check |
|---|---|---|---|
| Focus Completed (`focus_finished_popup_window`) | [game] b1 d33, d34, d35: the popup stands on the base game's grey slab with a grey inset and grey header and foot ribbons, over a kit footer; it appears at every completed focus | The kit frame, a title plate, a well under the focus picture and its name, and court tablets 8 px above the frame's inner foot, the composition the lead accepted for the war declaration on 17 November (`popups_kit.json`) | `ui_popups_kit.test.mjs` |
| Research finished, facility captured | Same grey slab; the paper inset is the base game's grey `GFX_agency_popup_bg` | The same frame, plate and tablets; the paper inset becomes a kit well | `ui_popups_kit.test.mjs` |
| Default confirmation and default information popups | Held since 17 November after build 20 crashed with the kit slider named as a text box's scrollbar; so every plain "are you sure" popup was the grey base | Built from the held data with the base game's plain text slider (the text box keeps `standardtext_slider`), the vellums 22 px in under the title plate, and each window ending 28 px under its tablets (the held heights left 42 to 70 px of bare frame) | `ui_popups_kit.test.mjs`: frame, every text on a plate, tablets, no kit slider as a scrollbar |
| Raise & Muster and Host Rolls | [game] b1 d9: the empty-state picture stood among the six rows the list always shows, so only a sliver of its frame showed; and both windows ran to the screen's foot with one line and a picture in a 1000 px well (the lead, 23 November) | The picture stands under the notice (y 344, drawn at 15/16, 270 x 180) with the same margin to the well's foot as the notice has from the rows (26 px; the owner's look at the 23 November render found it 10 px over the foot); both windows are 608 px tall, which holds the six rows, the notice, the picture and the frame's foot and ends inside 1280 x 720 under the bar; the designer, which still runs to the foot, covers both. The game shows ZIN's title "Raise & Muster" (b1 d9); the render's "Recruit & Deploy" is the base key, because the scratch root lacks ZIN's localisation | `ui_empty_states.test.mjs`, `economy_windows.test.mjs` |
| Research finished | The well held two small icons in much empty navy (the lead) | The technology icon is drawn at 1.5 times and the equipment and carrier icons at 1.4, the name still clear under them (`popups_kit.json`) | `ui_popups_kit.test.mjs` |
| Carriage | [game] b1 d10: a fixed 380 px equipment list left about 90 px of bare frame between it and the fuel panel at 900 px (and ran 68 px under the panel at 720) | The list's height is the negative gap to the window's foot, so it ends 8 px over the fuel panel at every screen height (`economy_windows.json`) | `ui_empty_states.test.mjs` |
| Study | Owner answer 194, tabs: the two tabs stood 12 px over the strip they switch, on the frame's dark recess ([game] b1 d4) | The tab row moves down 14 px onto the strip's top edge (`court_windows.json`, `tabs` y 66) | `ui_empty_states.test.mjs` |
Pictures: `popups_focus_research_before_after.jpg`, `popups_default_before_after.jpg`, `muster_before_after.jpg`, `muster_ends_under_content.jpg`, `study_tabs_before_after.jpg`, `research_finished_icons_before_after.jpg`, `carriage_before_after.jpg` ([render], 1600 x 900 crops; before is the applied tree, after the current source).

## Seen in the game: capture b2 (23 November 2026, game 1.20, applied build `9b5570b0f`)

Steps c01 to c06 ran in the shared boot (`C:/zui/b2/d63` to `d68`, frontend `f1` to `f4`). **[game]** evidence.

| Screen | What the game shows | State |
|---|---|---|
| Main menu | No DLC panel (hidden by `frontendOverrides`; 1.20's 734 px panel is cut from the installed file) | Done, `frontend.test.mjs` holds it |
| Country selection | Land tabs' feet on the ledge of the flags' row; Information values gold | Done as built |
| Raise & Muster, Host Rolls | Both end at 715 px; six rows, the notice, the picture in its well with an even foot margin | Done as built |
| Study | The two tabs on the strip, "Limited bonuses" and "Study Speed" in ink | Done as built; slots keep the black squares (art queued) |
| Carriage | Heads cut: "In ar..." (the stock column's head, "In arsenal" is 59 px in a 46 px box, and the engine cuts a text its box cannot hold on one line); "Bows and Crossb..." (143 px in a 136 px name box); "Great Ritual" is "Great Rituals" (78 px) with its icon over the "s"; "Shipwrights" (74 px) touches its icon | **Fixed** in `economy_windows.json`: the head reads "Arsenal" (46 px) in a 54 px box on the other heads' line (`game_words.md`); the name box is 146 px from x 10 and the made figures' box 38 px from x 156 (it holds "12.3K"); the three cards' icons stand at x 90 and the ritual label's box is 80 px; `ui_text_fit.test.mjs` |
| Commerce | The oil column's "C:" and "M:" marks (the base game's `OIL_NEED_TEXT`) wrapped one letter to a line in a 14 px box, the "M" under the close box: "C", ":", ":" down the column | **Fixed**: the marks' box is 22 px wide at x 20 (right-aligned, ends 2 px before the figures' box); `ui_text_fit.test.mjs` |
| Commerce | The empty list draws `empty_trade.dds` at 120 x 80 in a 668 x 320 well; its siblings (Muster, Fairs, Works, hosts) are 288 x 192 | **Art debt**: a 288 x 192 picture is an image turn (hoi4-imagegen, gpt-6-luna); scaling the small one up would blur it |
| Host Rolls | The rows draw as charcoal slabs with a grey rim (pixels (23,23,23) inside, (112,110,109) on the rim, where the kit row is (4,27,42) and copper (145,102,44): the luminance grey of a disabled button under the default shader; the 26th build saw the same, d62, and b1 d9 too) | **Open, one experiment away**: the layout names the kit ground `GFX_econ_row_314x72_ground` (no effect file, and a cornered ground may not carry the button-state effect, `sizedKitSprite`), while the engine sets the row's ground itself by the base names `GFX_deployment_named_division_bg` and its obsolete twin, which the copy draws with the no-disable shader (its Disable effect is the plain draw, `buttonstate_nodownordisableeffect.shader`) over a navy texture. Both cannot be what the game draws. `C:/zui/exp_rows_overlay` holds the two base-named textures in magenta and green and `C:/zui/stage3_c/c01.txt` the capture step: magenta rows say the engine draws the base names (then the shader or the texture path is the fault), charcoal rows say it draws the layout's ground (then the entry's Background and Background_obsolete move to the base names, which the economy test's kit-row line must follow) |
| Host Rolls | "Train" on a 54 px lit tablet (28 px ornaments each side, 0 px of field) and "Edit" on a 42 px small one (14 px of field) drew over the swirls, the labels muddy | **Fixed**: one column of 92 px tablets, Train (lit) over Edit, right of a name box now 116 px wide; the 4.20.1 render is clean and reads both words between the ornaments (`host_rolls_tablets_before_after.jpg`); `ui_text_fit.test.mjs` |
| Works | A stray "e." right of the Folk Wares row (capture b2 d66) | **Fixed in source**: it was the last letters of the empty list's notice ("...begin one.", 360 px in a 368 px box from x 16), 4 px past the rows' content width, standing out beside the first row once the list filled; the notice is now two centred lines inside the rows and the picture sits under them (`economy_windows.json`, `ui_text_fit.test.mjs`) |

Pictures: `b2_faults_carriage_commerce.jpg` (the game's crops of the faults above).

## The opening screen (owner answer 230, 27 November 2026)

The main menu gained the mod's description and the community links, its title was cleared of the frame, and its frames became solid plates; the round, its concepts and the mapping are in `docs/plans/interface_r3/main_menu_r4/README.md`.
`modules/ui_plates.mjs` is the new primitive: a window body cut from the kit frame's sheet at one scale, nothing stretched.
The other windows still draw `GFX_zin_kit_frame` as a nine-slice and carry the same patchwork (seams every 96 px, the carved panel's waves in rectangles, two gilt rules); the method is there for ui-a to adopt.

## Playtest faults F11 and F13 (28 November 2026, game 1.20, applied build `36319a6c2`)

- **F13, "Custom Game Rules" edge to edge on the setup screen** (capture 05): the button and the window it opens now read "House Rules" (the lead approved it), keys `FE_DIFFICULTY_CUSTOM_BTN` and `CUSTOM_GAME_RULES_TITLE` in `data/frontend.json`; `frontend.test.mjs` measures the word between the tablet's caps.
- **F11, the doctrines window's four empty cards** (capture 23): the data reaches the cards (track names, art, the grand doctrine), but no realm starts with a land subdoctrine (the start package sets the two grand doctrines and the naval subdoctrine only), and the spec leaves land subdoctrines to be chosen with experience (warfare section 12), so an empty slot at the start is correct play; the lead chose to finish the slot in the interface, not in the data.
  The concept is `docs/assets/interface_r3/source_png/doctrines_start_concept-v1.png`.
  The built slot (`modules/ui_doctrine_slot.mjs`, the `doctrines_view.gui` entry of `data/ui/military_ui.json`, `ui_doctrine_slot.test.mjs`): a carved seal (generated, `art/source/ui/doctrines/slot_seal.png`, 58 px of a 64 px sprite) drawn between the slot's card and the engine's medallion, so the medallion (opaque to 30.7 px) covers all of it once a subdoctrine is chosen; a caption "Chosen with experience" in the ink face above the slot (2 px of slack, tested), whose tooltip says what the slot does and what a choice costs, the number written by `modules/technologies.mjs` from `DOCTRINE_XP_COST`, the one constant the definitions read too.
  The slot, the mastery count and the lock stand 16 px lower, and the rewards list below them, to give the caption its line.
  **Engine limit (the lead accepted it, 28 November 2026):** the track card is one template (`doctrine_track_item`) drawn once per track, and an element of it cannot differ by track; the only per-track pictures are the ones the track definition names (`background`, `icon`, `icon_frame` in `common/doctrines/tracks/`).
  So the seal is one picture for all four tracks, not one sigil per track; the cards already differ by title and background art, and a sigil baked into a background would sit under the slot's opaque card.
  Not yet seen: render `country_doctrine_view` with `--sample country_doctrine_view_start` (the empty slots) and `--sample country_doctrine_view_chosen` (nothing of the seal past the medallion), beside capture 23, when the pool is free (stage step `doctrineslot`).

## Surveyed and left alone, or waiting

| Screen | Evidence | State |
|---|---|---|
| Frontend: main menu, single player, country selection, game setup | [game] b1 f1 to f4 | Composed in the kit; "Other countries" portrait is art debt (audit 22) and the spirit row's mixed forms are assets-lead's |
| Main menu, DLC ownership panel (`mainmenu_dlc_ownership`, 684 to 734 px tall in game 1.20) | [game] b1 f1; [source] `ui_frontend.mjs` `frontendOverrides` | Nothing to fit: ZIN never draws the panel (hidden and parked at -4000, owner review of 5 November, remnants row A16), and the copy is cut from the installed file at build time, so it takes the 734 height by itself (the applied 684 is the old build). `frontend.test.mjs` now holds the generated panel to the installed size, hidden, parked, with its `potential_dlc_list` grid kept for the engine. The b2 main-menu frame confirms no DLC row shows |
| Options | [game] older run `17fc500b3` d26 | In the kit; no fault found |
| Study | [game] b1 d4 | Layout sound; empty slots show black squares (art queued, ruling 4) |
| Works | [game] b1 d7 | Composed; the left column is empty under the picture by the lead's ruling 1 |
| Carriage headings | [game] b1 d10 | Cut ("Nee...", "Bala...", "Inar...", "Bows and Crossb...", "Shipwright s", "Great Ritual 0"): ui-a widened these labels in `economy_windows.json` after the capture (7 widths); checked again at the next capture |
| Commerce | [game] b1 d6 | Pale blocks and cut labels in the applied build; the source is ahead (upright dividers, label widths) and the staged file differs from the applied one, so the next capture judges it |
| Notification cards (right edge) | [game] b1 d00 (old applied build): a flat navy slab with spear rails | Already redesigned by ui-a (`ecec08182`, owner answer 185: the kit frame, title tabs that stack cleanly); the applied game does not have it yet. Lane C built three options before finding that commit and withdrew them; the files were removed |

Also checked in renders of the current source and found composed: the Realm page, the Horde and Accord panels (the Horde's two marks that overlap offline are the renderer ignoring their flag triggers), the Select a Commander window. Not judgeable offline (engine rows, tabs and 3D): Unit Details, the army list and cards, the tray; they wait for a capture.

Scope with the other lanes (messages of 23 November): lane C keeps `unitview.gui`, `unitleaderwindow.gui`, `popupwindow.gui`, the pause menu, options, the message filters, the frontend and `core.gui`; ui-a keeps the top bar, alerts, notification cards, tray (`leadergroups.gui`), `mapicons.gui`, the map-mode column, the minimap, the focus tree and the text and layer rules; ui-b the windows it listed; ui-d the likely and rare screens.

## Hand-offs

- Game look of every item above: the next applied build and ui-b's shared capture boot; steps will be added to `ui_lane_b/README.md`'s next-boot list.
- The grey "turned by rule" popups not rebuilt here (`oos`, `aicontroller`, `connection_lost`, `political_goal`, `surrendered_country`, `exile_country`, `new_exiled_hosted`, the scripted diplomacy popups, `dismiss_operative`, `unlock_industrial_org_trait`, `project_research_completed`) stay on the old slab: each is rare or multiplayer-only.

## Simplifications, omissions and blockers

- Nothing was seen in the game: every picture above is an offline render of the current source; the engine's own rows and tabs do not appear in it.
- The popups' fixed text (focus names, titles) comes from the engine and the base keys; the renders show the base placeholders ("Title", "Focus name").

## Owner answer 194 on this lane's screens

**Tabs.** Joined to their panel: the Options tabs (the source puts the tab foot 1 px over the body's top; the 17 November capture that showed a gap is the old build), Commerce's rows, the Golden Court (ui-b). Moved onto the panel by this lane: Study's two tabs. Country selection's land tabs (the lead, 23 November: join them): they switch the row of the land's flags under them, so that row now lies on a ledge, a kit well across the window's row (`ui_frontend.mjs` `FE_SELECT.ledge`), and the tabs' feet lie 3 px over its top edge; the panels begin where it ends, so nothing else moves (`selection_tabs_ledge.jpg`, `ui_empty_states.test.mjs`).

**Values.** Done: Study's two figures (`limited_research_bonus_value`, `research_speed_value`) take the neutral tone `Y` in their ink face, which draws ink.highlight on the vellum (`court_windows.json`, `ui_empty_states.test.mjs`); ui-a's answer of 23 November confirms the codes (Y neutral, O warning, R crisis, the same codes in an ink element on vellum). Still plain, engine-bound boxes whose names this lane has not yet read out of the base files: the Options rows' values, the country selection's leader, alignment and rule lines, Works' `48/109`, and the Carriage, Commerce and Raise & Muster figures. The earlier text of this paragraph follows.

**Values (earlier note).** The shared rule (`kit.md`, "Values in text") colours every bare `[?variable]` of ZIN's prose. The engine-bound figure boxes of this lane's screens are not prose, so the pass does not reach them, and the rule has no code for a figure box on vellum (`inkFaces` converts only `b` boxes): Study's `limited_research_bonus_value` and `research_speed_value` (ink on vellum, plain), the Options rows' values (`1600x900`, `Windowed`, `Medium`), the country selection's leader, alignment and rule lines, Works' `48/109`, Carriage's and Commerce's table figures, Raise & Muster's counts. Flagged to ui-a for a rule on figure boxes (a code per ground, including the ink form on vellum); they are coloured once that rule exists.

The boxes to mark with ui-a's `valueTone` key once it lands are listed in `figure_boxes.md`.

## Band words (owner answer 194; the lead's list of 23 November)

Each band word carries its band's tone in its own localisation key (never in a scripted_localisation file), from the bands the mechanic's spec defines. `tools/content/band_words.test.mjs` builds each module and holds every word.

| Words | Where the key is written | Tones, by the spec's bands |
|---|---|---|
| Quiet, Uneasy, Bloody, On the brink (the Dark Lands' border) | `data/mech_regions_dark.json` `text` | Y, Y, O, R: Uneasy is the ordinary armed peace (`dark_lands.md` section 2); Bloody lets border clashes happen; On the brink gives each raid a casus belli |
| Free, Courted, Pressed, Under the Yoke (a hold's sway) | same | Y, Y, O, R: Pressed (sway 50 to 79) is where the yoke can be offered; Under the Yoke is the tributary (section 5) |
| Faint, Stirring, Waking, Gathered (Zol's Presence) | `lib/mech_court_gui.mjs` `presenceLoc` | O, Y, Y, Y: Faint thins the Presence and the warning event stands at 15; Stirring is the start band (`zols_mistake.md`, "Bands") |
| Seeming Peace, Unease, The Gathering Dark, The Last Crowns | `modules/world_tension.mjs` | Y, Y, O, R: the same tones as the Aoaz bar's value |
| Dark, Faint, Clear, Bright, Certain (the Road's clarity) | `modules/mech_einar_watch_gui.mjs` | R, O, Y, Y, Y: nothing known; below the Trail line (40) we hold no trail; from the Trail line we do (`einar_watch.md`). The word stands on the Road's vellum card, so its box draws the ink face `zin_ink_18mbs` |
| Trusted, Strained, Broken faith (the treaty's standing) | `modules/mech_powers_ui.mjs` | Y, Y, R: Strained is the usual state, Broken faith opens the withdrawal (`lerendor_narrow_strait.md`, section 4); the words were in the powers UI, not `mech_lerendor.mjs` |
| the six holds' leans (with Sonargur ... with Parim, five bands each) | same | Y on all five: a stance, not a danger (the lead) |

Left to ui-b: the Golden Court's words (`mech_aenor.mjs`).

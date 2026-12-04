# Interface lane C: done and left (27 November 2026)

Evidence classes: **[game]** a capture of a real run (b2, game 1.20), **[render]** an offline `hoi4.gui_render` of the current source through the preview stage, **[source]** built and tested, not yet seen.

## Done

| Surface | State | Evidence |
|---|---|---|
| Focus Completed, Research finished, facility captured, the default confirmation and information popups | kit frame, title plate, well, tablets (the popups still draw the stretched kit frame; see Left) | [game] b2 d29; tests `ui_popups_kit.test.mjs` |
| Raise & Muster, Host Rolls | rows, picture, height; Host Rolls' Train and Edit in one column of 92 px tablets | [game] b2 d63; [render] `lane_c/host_rolls_tablets_before_after.jpg` |
| Carriage | heads, gear names, foot cards fit their boxes | [game] b2 d64, fixes tested in `ui_text_fit.test.mjs`, [render] clean |
| Commerce | oil column's marks no longer wrap, Trade Steward and Order | [game] b2 d65, [render] clean |
| Works | the stray "e." beside the first row was the tail of the empty list's notice (360 px in a 368 px box, 4 px past the rows' width): two centred lines inside the rows, the picture under them | [game] b2 d66 the fault; [source] `ui_text_fit.test.mjs` |
| Study | tabs on the strip, figures in ink | [game] b2 d67 |
| Country selection | land tabs on the ledge, values toned | [game] b2 f3 |
| Options | values toned | [source] |
| Band words of the mechanics windows | tones by the spec's bands | [source] `band_words.test.mjs` |
| Main menu DLC panel (1.20, 734 px) | stays hidden at the installed size | [game] b1 f1; `frontend.test.mjs` |
| **Opening screen** (answer 230) | description, seven commands, GitHub, Discord and YouTube links, title clear of its rules, solid plates | [source] `frontend.test.mjs`, `ui_plates.test.mjs`; concept `main_menu_r4/` |
| **Annals and Deeds** | career profile, Deeds panel, playthrough overview, pause menu command | [source] `ui_annals.test.mjs`, `economy_windows.test.mjs` |
| **F13 "Custom Game Rules"** (playtest 28 Nov, capture 05) | the setup button and its window read "House Rules" | [source] `frontend.test.mjs` |
| **F11 doctrines window, empty slots** (capture 23) | a carved seal under the engine's medallion, a caption "Chosen with experience" with a tooltip that names the cost from the data (one seal for all four tracks: the card template is shared) | [source] `ui_doctrine_slot.test.mjs`; concept `docs/assets/interface_r3/source_png/doctrines_start_concept-v1.png` |

## Left

| Item | Why | Next step |
|---|---|---|
| Renders of the opening screen, Annals windows, pause menu | the preview pool's memory gate has held every render since 16:21 (27 November) | queued in `C:/zpv/ui-c-menu-chain.log`; the lead has the first claim when the gate opens |
| Renders of the doctrine window (`country_doctrine_view`, samples `_start` and `_chosen`, beside capture 23) and the setup screen's rules button | the pool is held for the playtest and the crash-fix run | after the lead's L8 message |
| Host Rolls rows draw charcoal | [game] b2 d63: the engine's ground by sprite name vs the layout's kit ground | the overlay experiment (`C:/zui/exp_rows_overlay`, `C:/zui/stage3_c/c01.txt`) in the next boot |
| Commerce's empty-list picture is 120 x 80 | its siblings are 288 x 192 | an image turn (gpt-6-luna) |
| Which tab the career profile opens first | the Career and Picture tabs are parked; the engine's default is unknown | one capture of the Annals window from the main menu and from the pause menu |
| The base `achievements_button` (pause menu, main-menu corner) | it opens the base list, which holds only the one inert entry (`zin_unwritten_page`, "ZIN keeps no achievements yet.") | none unless the lead wants it; the line in `zin_foundation_l_english.yml` is the achievements lane's |
| Popups (`popups_kit.json`) on solid plates | they still draw the stretched kit frame; the plates' field is thinner (26/34/40 px), so their content needs re-laying | renders, then `GFX_zin_plate_<w>x<h>` for 480 x 340, 584 x 278 and 500 x 280 |
| Unit tray, Unit Details, leader windows | wait for captures | b-boot steps c07 and later |
| Works and Commerce full renders | too heavy for the stage | the b2 captures serve |
| The kit frame at small sizes in every other window | the same patchwork; the plates are the method | ui-a / the lead |

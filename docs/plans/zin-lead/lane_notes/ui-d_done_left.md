# ui-d done / left (27 November 2026, kept current by ui-d)

PAUSED 29 November 2026 (the lead's note): the open items and the Mantle round's four points are in the repository now: docs/plans/interface_r3/lane_d/README.md ("Open at the pause") and docs/plans/aenor_rework/mantle_display_ui.md ("Next round"). Done since this file's last update: Mantle display built, rendered clean and wired (082d3c075); F14 province and sea panels built, rendered, shipped; province fix e329e9e11; stage tool remembers its steps.

## Done (committed)
- League, Court of Whispers, Great Fairs: tab rows stand on their panels (b12455b0a); League/Whispers renders show the join.
- Slider inside the rim of 19 kit-well lists, `wellScroll` primitive (1b6f01511).
- World tension popup in the kit (earlier), ship class names (owner answer 198), host/task-force name boxes, chip counts, land battle name faces.
- Empty-list scripted GUIs (Host and Navy overviews) attach to the list containers, test of every ZIN overlay's parent (86d30608d). Unproven in the game until ui-b's boot (d01..d07, order in C:/zui/stage2_d/ORDER).
- Host Designer stat figures + combat width take the neutral value tone (d4f6d8a54); diplomacy list opinion figures (b12455b0a).
- Theatre selector: names fit (hoi_16mbs; theatre card wraps to two lines) (2c246ed8e).
- Intel ledger estimate boxes hold "45-120" with 2 px spare (d2196acd5).
- Owner answer 230: "Counsel:" loading-tip label yellow, DMZ colour overrides removed (20e75e504).

- Diplomacy window: every real realm name (longest "Keredor-Hellekton" 110 px, 5 realms over 92 px) fits the player pill and the country rows with 2 px spare; title plate slimmed to make room (ac26659f0).

## Left (needs a capture or a decision)
- DECISION, content: ruler names with epithets in the diplomacy header's leader box (175 px, one line, hoi_16mbs; the column is only 148 px wide before the opinion plate): of 312 rulers, 94 exceed 175 px and 162 exceed 148 px (the longest, "Sythern Nysthess Gwissel, Eldest Skin of the Kulolo Coil", is 325 px). They are cut in the game for about a third to half of the realms. No layout of the header holds them (three lines would be needed); the fix is a shorter display name (title moved out of the character name) or showing the epithet on a second line from a separate key. Same family: the Council of Captains' 120 px roster boxes (93% of corps commanders).
- Intel ledger tab labels: the real text is a realm adjective (312 of them, 250 wider than the 56 px box in hoi_18mbs, the widest "Brundahrimmer" 113 px): needs ui-b's capture d04 to see what the engine puts there before choosing a face and box.
- Intel ledger: four tab labels (placeholder "Germanian" 76 px in 56 px), new estimate row layout: ui-b's capture steps d04..d07.
- 43 untoned engine-bound figure boxes: the ones with a known dark ground are listed in ui-d_untoned_figure_boxes.md; the rest need a war/occupied-state capture.
- Chancery leftovers in the diplomacy popups and lend-lease windows; leader-name epithet cuts (content call).
- Disk: C: has 19 GB free; my own render leftovers in C:/zpv/ui-d (out, ws: ~350 MB) need a person's delete (the shell refused the glob removal).

## Seen in a render (27 Nov, evening)
- Charter chooser (new_faction_window): clean render, frame/title/close/checkbox/button all stand; its list was empty in the sample, so a three-charter sample is committed (505ff4ad2) and the window re-renders next (chain9).

- Naval combat view (21:39 render, post-reboot stage): frame, title plate, close, leader seats, weather and strength bars, Raiders/Wings wells, Not engaged wells all stand, no layout fault. The render carries the red "not for the owner" band only because its 17 engine lists have no sample rows (ships are filled by code); the real capture is the check for ship rows.

- Land combat view (22:28 render): frame, title, leader seats, front line, wells and their sliders all stand; only findings are empty lists and the word "skill" standing in for the leader's number (24 px box, real value is one or two digits).

## New work: Mantle of Aen display (lead, 27 Nov evening)
- Concept A (3x3 grid, 500 x 256) picked by the lead; final-state concept drawn (docs/assets/mantle_display/source_png/concept_mantle_grid_final_1-v1.png).
- Art: 23 pictures drawn one per request and accepted (7 crown marks, 7 standing frames, arch, ring, banner, 2 threads, groove, 2 fills, tick), installed in art/source/ui/mantle with provenance (377603b40). The Lamp frame is walnut with a carved lamp (not cream), flagged for the owner's eye.
- Generator tools/content/modules/ui_mantle.mjs + 10 tests (71a84cf4e, 377603b40), stage step `mantle`, samples, page docs/plans/aenor_rework/mantle_display_ui.md. NOT in build.mjs yet (line to add is in the page); the focus lane must add `scripted_gui = zin_mantle_display` to its category and bump global.zin_mantle_ui_version.
- Still to do: MCP render of the window in the preview stage (blocked while zin-build holds the pool; requeue after its "applied"), read it against concept A, fix, then a game capture by ui-b/the lead (unproven: x = global var, image by scripted loc, dirty counter).

## F14 (playtest 28 Nov): province panel and sea-region panel
- Concepts drawn (three each, docs/assets/panel_concepts/contact_sheets/state_panel_round1.png and sea_panel_round1.png), sent to the lead with picks: province 2, sea 2. Note: the province panel's current layout is already the owner-accepted C2 layout (answer 173) in the kit; the sea panel is vanilla (no override yet; needs interface/naval_strategic_region_view.gui added to OVERRIDE_FILES). Build waits for the lead's pick and a render slot (ZIN slot order: re-cut 6, focus renders, L8, map relief, ui-a, ui-d).

- F14 built (not rendered, not in the next build until the lead's look): province 2 = 094f122b2 (new kit piece `vellum_plate`, vellum fact/building/modifier plates, ink figures); sea 2 = 6fdf6a416 + 0517015dc (new override of naval_strategic_region_view.gui, all vanilla names kept; eight vellum cells through eight kit engine entries; the four ratio pictograms are ZIN's accepted k82 art, not base-game art). Fixtures countrystateview_f14 and navalregionview in samples.json. Renders wait for the lead's "L8 done"; order: Mantle display, province panel, sea panel, then my window queue.

## In progress
- Render queue is slow (ui-c and others hold the lock; one picture took 1 h 40 min of waiting). Chain: navalcombatview, naviesview_window, operative_leader_window, navy_leader_window, zin_road_window, faction_setup_window, navalcombatresultswindow, action_bar_window, zin_politics_realm_window; then chain9: new_faction_window (with charters), diplomacy_action_info_window (Chancery leftovers).
- Renders of my rebuilt windows (chain7): landcombatview, navalcombatview, navalcombatresultswindow, naviesview_window, action_bar_window, navy_leader_window, operative_leader_window, new_faction_window, faction_setup_window, the Fairs' add/market access/draft/edit windows, zin_politics_realm_window, zin_road_window.

## Resume step (29 Nov, essentials only until 5 Dec, answer 354)
No background job, render ticket, lock or heavy slot of mine remains. Checkout state: everything of mine is committed (Mantle round 2 60ac0971a + 47b3d9f5f; sea panel pictures 337960280; lane README 193dc82b3). Preview root C:/zpv/ui-d is staged with the sea pictures (steps text,kit,military,dialogs,economy,chancery,realm,mantle) and may be deleted when disk is short.
On 5 Dec, in this order:
1. Ask the lead whether zin-build has applied 337960280 (the sea pictures) and the Mantle round; a game capture by ui-b of the Mantle display, the province panel and the sea panel settles the unproven items (x = global.zin_mantle_right_n gauge property, image = scripted-loc plaque frame, refresh counter; the Mantle's "N of 7 mantled" line against the arch pillars and the gauge figure against the plaque edge).
2. When the 191x20 control-bar frame (GFX_strategicnavy_progress_frame) is accepted from the assets lead (hoi4-imagegen issue 36), add it as a kit engine entry like the other eight (data/ui/kit.json, size [191,20], mips 1, glyph file ui/sea_panel/progress_frame.png), regenerate reskin with `node content/modules/ui_reskin.mjs plan` and commit only my rows.
3. Queued with the assets lead: duller gilt thread and cream-and-gold Lamp frame for the Mantle (optional).
4. Window renders never done: naval battle result, fleets, action bar, two leader windows, road, faction setup, politics realm, diplomacy action popups (render.mjs, one at a time, in the shared line).
5. Content calls only the lead can make: ruler-name epithets in the diplomacy header, intel ledger tab labels.
Unrelated, not mine: ui_military.test "relations_info: 27 px at 720" fails from another lane's uncommitted military_ui.json edits.

# The court windows: concept round K199, first four windows (18 November 2026)

Two different concepts for each of the four most-seen court windows, painted with hoi4_imagegen (`gui_texture`, chatgpt_login, gpt-6-luna at high effort) over the build 27 captures in `refs/` as geometry anchors, with kit sources from `art/source/ui/kit/` as style anchors. Every window keeps its real size and place. Design A of each window keeps the kit's vellum pages in a carved walnut frame; design B has no pale pages at all, only woad cloth on walnut with brass rules. They are design targets, never assets: nothing is cut from them, and nothing is built from them until the lead has answered the sheets.

| Window | Capture | A | B |
| --- | --- | --- | --- |
| Crown and Council (840 x 620) | `refs/country_window_capture_b27_d20.png` | `country_window_concept_a_ruler_lectern-v1` | `country_window_concept_b_council_table-v2` (v1 left every slot empty and is superseded) |
| Study (550 x 610) | `refs/study_capture_b27_d22.png` | `study_concept_a_scriptorium_desk-v1` | `study_concept_b_lamp_and_shelf-v1` |
| League (550 x 590) | `refs/league_capture_b27_d32.png` | `league_concept_a_charter_hall-v1` | `league_concept_b_war_banner-v1` |
| Events and Decisions (550 x 710) | `refs/events_decisions_capture_b27_d33.png` | `events_decisions_concept_a_open_ledger-v1` | `events_decisions_concept_b_heralds_board-v1` |

The pictures are in `source_png/`, the prompts in `prompts/`. The League concepts and Events and Decisions A painted their engine slots empty; the check sheets in the lead's notes folder lay in the capture's League emblem, five other realms' flags (`gfx/flags/medium` ASH, ARO, ANR, ALR, ADE) and the capture's category pictures.

## What each keeps and what the engine forces

All of them paint the labels larger than the game's fonts. The build keeps the game's font sizes unless the fonts themselves change, which would change every window that uses them.

- **Crown and Council.** A, the ruler's lectern, is better in the gilt arched niche around the portrait and the richer frame, but it stays close to the current layout. B, the council table, is better in one dark family of woad and walnut, where the portrait, the chart, the spirits and the buttons read as one board. The engine draws the portrait into a rectangle, so A's arch can only be a frame over it, and it draws the ideology legend and the spirit grid at their own sizes and counts. Build: B's woad sections and brass slot frames, sized to the engine's grid.
- **Study.** A, the scriptorium desk, is better in four vellum slot cards that fill the body with no dead band. B, the lamp and the shelf, is better in the round scholars' picture and the two gilt value plaques. The engine fixes the slot rows' height and the progress bar's length, so the painted card heights and bar ends must follow them. Build: A's slot cards, or B's walnut rows on woad if the window should stay dark.
- **League.** A, the charter hall, is better in the vellum charter and the goal cards. B, the banner of the oath, is better in the dark banner field, against which the emblem and the flags stand out (see the check sheet). The flags are the game's 41 x 26 medium flags, so the slots hold them at that size, and the goal list is a grid that the engine fills with one card per goal. Build: B's banner and flag slots, with A's goal cards as the alternative.
- **Events and Decisions.** A, the open ledger, is better in the vellum description cards and the clear row strip. B, the herald's board, is better in the raised walnut category tablets and the dark description panels. A's description picture slot is smaller than the game's category picture, so the build would keep the picture's own size, and B dropped the cost figures, which the engine draws. Build: B's tablets and rows with the cost text kept, or A on vellum.

The court lane's picks are B for Crown and Council, the League, and Events and Decisions, and A for Study.

## What the pictures invented or restyled (left out of any build, K202)

A concept is read for arrangement, grouping, hierarchy and proportion only; the kit's materials, faces, signs and forms stay the source of truth, and shared ornament stays culture neutral and calm, with no gems, suns, stars, crowns or beasts (K202, K205). Round frames and studs are left out as well (K152, K204).

- **All eight:** the larger label face, the redrawn engine icons and pictures (spirits, advisors, laws, companies, decision icons), and the gilt leaf corners redrawn in each picture's own way (the kit's frame stays).
- **Crown and Council:** A's gilt arch over the portrait; B's round brass rims on the chart well and the company slots.
- **Study:** A's scholars picture repainted; B's round scholars' medallion and round close stud.
- **League:** the icons on the tabs (A's crown on Rules), the quill, chain and laurel on the two small buttons, and the coloured goal icons.
- **Events and Decisions:** the coin icons beside the costs, A's single figures for the costs (the game writes "25 or 50"), B's dropped cost figures, and A's undersized description picture slot.
- **Court of Whispers** (generated, sheet still to come): the keyhole emblems on the branch doors.

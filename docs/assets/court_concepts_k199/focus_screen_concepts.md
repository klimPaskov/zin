# The focus screen: concept round K199 (18 November 2026)

Three concept pictures of the whole focus screen, painted with hoi4_imagegen (`gui_texture`, chatgpt_login, gpt-6-luna at high effort) over the game capture of build 27 (`refs/focus_screen_capture_b27_d21.png`, Aenor's tree at 1600x900) as the geometry anchor, with kit sources from `art/source/ui/kit/` as style anchors. They are design targets, never assets: nothing is cut from them, and nothing is built from them until the lead has answered the sheet.

| Concept | File | Style anchors |
| --- | --- | --- |
| A, the vellum board | `source_png/focus_screen_concept_a_vellum_board-v1.png` | kit_frame, kit_plates, kit_vellum |
| B, the woad war table | `source_png/focus_screen_concept_b_woad_war_table-v1.png` | kit_cloth_woad, kit_tablet, kit_frame |
| C, the carved slate hall | `source_png/focus_screen_concept_c_carved_slate_hall-v1.png` | kit_tabs_rows, kit_slot, kit_plates |

The backend returned 1672x941. The lead's sheet (`focus_screen_concepts_k199_sheet.png` in the lead's notes folder) shows the capture, the three pictures brought to the capture's size, and a copy of each that lays in the longest tree title tried ("The Path of the Free Cities of Enhis Is Rond", 20 px serif) and the longest focus name ("One Hearth for the Varnondorian Clans", in two lines as the engine wraps it).

## What each keeps and what the engine forces

All three keep the capture's icons, plaque size, rows and columns, straight bars under the parent and drops down the child's column, the dotted later links and the mutual-exclusion marker.

- **A, the vellum board.** Better: a strong identity that matches the inked Tolkien-like map look (K201), with dark plaques reading sharply on the pale ground. The engine cannot hold the compass rose and the hatching at the edges in place, because the tree's ground is a tile the engine repeats under the scrolled tree, and the title plate as painted is too short for the longest title (the kit plate is 420 x 36). Build: a seamless pale vellum tile, the dark plaques in four states, the plate at the kit's 420 px.
- **B, the woad war table.** Better: the kit's own woad, walnut and gilt as one family, the brass bars and the gilt-ruled plaques clearly linked, the long title and the long name both fit. The engine cannot keep the lamplit middle and the darker edges (the tile repeats), and the brass strip with end caps under the filters cannot follow the filter count, which differs per tree. Build: a seamless woad cloth tile, the walnut plaques in four states, one brass-rimmed frame per filter slot without the strip.
- **C, the carved slate hall.** Better: the calmest ground, and parchment labels that read as labels. The engine draws the focus names in one letter colour for every plaque state, so dark letters need all four plaque states (available, unavailable, in progress, done) to stay light, and the cartouche is too short for the longest title. Build: a seamless slate tile, four light parchment states with the state shown by the rim, the cartouche at 420 px.

In all three the names are painted larger than the game's plaque font; the build keeps the game's font size unless the font itself is changed, which would change every focus.

The court lane's pick is B, with A as the choice if the focus screen should carry the map's inked look.

## What the pictures invented or restyled (left out of the build, K202)

A concept is read for arrangement, grouping, hierarchy and proportion only; the kit's materials, faces, signs and forms stay the source of truth (K202), and shared ornament stays culture neutral and calm, with no gems, suns, stars, crowns or beasts (K202, K205).

- **All three:** the larger name face on the plaques and the title (the game's plaque font stays), and small redrawings of Aenor's focus icons (the icons stay as they are, K195).
- **A:** the compass rose and the map hatching at the edges, the round gilt filter wells and the round icons in them (no round buttons, discs or roundels anywhere on the focus screen, K204), and the ribbon ends on the plaques.
- **B:** the lamplit middle and darker edges (the ground is a tile), the brass strip with end caps under the filters, the round zoom and close studs, and the walnut title tablet (K205 gives the title plate concept A's form).
- **C:** the row of blue discs for the filters, the pins on the parchment labels, and the carved cartouche.

The title plate, the filters and the window's buttons stay the kit's own: the filters are the kit's square slot plates, one frame per filter, and the title plate is the kit's woad plate with gilt leaf ends on the walnut bar, at the width the longest title needs.

## The owner's choice

K205 (replacing K203): concept B, the woad war table, with the title plate in concept A's form. The build is a seamless woad cloth tile as the ground, walnut name plaques in the four focus states with one letter colour that reads on all four, the kit's square filter plates, and the title plate as above; the lamplit middle is left out.

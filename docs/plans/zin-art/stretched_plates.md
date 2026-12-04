# Stretched plates: the 1,137 textures, for R7 (interface lane)

From the code-art audit (`code_art_audit.md`, commit e80c4e14f). Every texture here is built by repeating one pixel band of a generated sheet across its interior (`repeat x`, `repeat y`). **flat** marks the 291 whose interior luminance spread is under 4 (of 255), which read as plain fills. Rows are sorted by the audit's top-twenty rank (1 is the most seen; 99 is unranked), then flat first, then flattest first. sd is the standard deviation of luminance over the middle 60% of the texture.

Totals: 1137 textures, 291 flat, 188 in the ranked surfaces.

| Rank | Flat | sd | Size | Path | Source sheet | Module manifest |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | flat | 1.11 | 312x40 | `gfx/interface/zin/dialogs/event_option.dds` | `ui/reskin/ui-buttons-neutral.png` | `dialogs_manifest.json` |
| 2 | flat | 2.22 | 132x132 | `gfx/interface/tooltip_tile.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.17 | 211x20 | `gfx/interface/button_211x20.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.4 | 79x31 | `gfx/interface/button_type_6.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.41 | 105x32 | `gfx/interface/button_type_9.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.45 | 71x26 | `gfx/interface/small_button_71x26.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.48 | 93x24 | `gfx/interface/button_type_5.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.5 | 145x32 | `gfx/interface/button_type_7.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.51 | 88x32 | `gfx/interface/standard_button_88.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.52 | 94x31 | `gfx/interface/button_94x31.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.52 | 218x32 | `gfx/interface/button_type_4.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.53 | 145x32 | `gfx/interface/button_type_1.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.56 | 261x34 | `gfx/interface/button_261x34.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.57 | 123x36 | `gfx/interface/button_reset_123x34.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.58 | 123x36 | `gfx/interface/button_123x34_gray.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.59 | 148x36 | `gfx/interface/button_148x34_light.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.61 | 221x36 | `gfx/interface/button_221x34.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.61 | 238x38 | `gfx/interface/button_238x38.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.61 | 359x34 | `gfx/interface/button_359x34.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.63 | 148x36 | `gfx/interface/button_148x34.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.65 | 123x36 | `gfx/interface/button_123x34_alt.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.67 | 123x36 | `gfx/interface/button_123x34.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.71 | 241x60 | `gfx/interface/big_button_232.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 3 | flat | 1.83 | 221x36 | `gfx/interface/button_221x34_mask.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 4 | flat | 1.39 | 206x28 | `gfx/interface/date_pause_button_bg.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 5 | flat | 2.32 | 192x96 | `gfx/interface/zin/dialogs/event_reading.dds` | `ui/reskin/ui-chrome-chancery.png` | `dialogs_manifest.json` |
| 5 | flat | 2.46 | 192x96 | `gfx/interface/zin/dialogs/event_well.dds` | `ui/reskin/ui-chrome-chancery.png` | `dialogs_manifest.json` |
| 5 | flat | 3.05 | 192x40 | `gfx/interface/zin/dialogs/event_title.dds` | `ui/reskin/ui-chrome-chancery.png` | `dialogs_manifest.json` |
| 5 |  | 4.75 | 192x192 | `gfx/interface/zin/dialogs/event_window.dds` | `ui/reskin/ui-chrome-chancery.png` | `dialogs_manifest.json` |
| 6 | flat | 2.26 | 512x512 | `gfx/interface/zin/research/focus_board.dds` | `ui/reskin/ui-focus-board.png` | `research_ui_manifest.json` |
| 7 | flat | 1.18 | 164x50 | `gfx/interface/focusview/titlebar/focus_completed_mask.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 | flat | 3.42 | 164x164 | `gfx/interface/focusview/titlebar/focus_ongoing_texture.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 | flat | 3.67 | 157x61 | `gfx/interface/focusview/titlebar/focus_completed_texture.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 | flat | 3.77 | 164x50 | `gfx/interface/focusview/titlebar/focus_unavailable_joint_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 | flat | 3.81 | 164x50 | `gfx/interface/focusview/titlebar/focus_completed_joint_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 |  | 4.01 | 164x50 | `gfx/interface/focusview/titlebar/focus_can_start_joint_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 |  | 5.99 | 164x69 | `gfx/interface/focusview/titlebar/focus_unavailable_joint_MA_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 |  | 6.01 | 164x69 | `gfx/interface/focusview/titlebar/focus_can_start_joint_MA_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 |  | 6.24 | 164x69 | `gfx/interface/focusview/titlebar/focus_completed_joint_MA_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 |  | 16.41 | 164x50 | `gfx/interface/focusview/titlebar/focus_ongoing_mask2.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 7 |  | 20.42 | 164x50 | `gfx/interface/focusview/titlebar/focus_ongoing_mask4.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 8 | flat | 2.08 | 512x512 | `gfx/interface/zin/research/techtree_board.dds` | `research_ui/research-board-techtree.png` | `research_ui_manifest.json` |
| 8 | flat | 2.3 | 192x192 | `gfx/interface/zin/research/research_body.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 | flat | 2.34 | 543x41 | `gfx/interface/zin/research/research_title.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 | flat | 3.31 | 548x138 | `gfx/interface/zin/research/research_strip.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 | flat | 3.91 | 192x192 | `gfx/interface/zin/research/research_window.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 4.1 | 360x660 | `gfx/interface/zin/research/doctrine_track_plate.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 4.2 | 192x192 | `gfx/interface/zin/research/research_section.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 9.97 | 516x42 | `gfx/interface/zin/research/research_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 66.02 | 182x61 | `gfx/interface/zin/research/tab_zin_skies_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 67.41 | 182x61 | `gfx/interface/zin/research/tab_zin_camp_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 68.22 | 182x61 | `gfx/interface/zin/research/tab_zin_naval_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 68.41 | 182x61 | `gfx/interface/zin/research/tab_industry_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 69.87 | 182x61 | `gfx/interface/zin/research/tab_electronics_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 72.6 | 182x61 | `gfx/interface/zin/research/tab_zin_mounts_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 75.73 | 182x61 | `gfx/interface/zin/research/tab_zin_engines_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 78.24 | 182x61 | `gfx/interface/zin/research/tab_zin_arms_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 8 |  | 79.73 | 182x61 | `gfx/interface/zin/research/tab_zin_lore_folder.dds` | `ui/reskin/ui-chrome-chronicle.png` | `research_ui_manifest.json` |
| 9 | flat | 1.81 | 96x96 | `gfx/interface/tiles/tiles_dialog.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 9 | flat | 2.19 | 26x26 | `gfx/interface/tiles/tiled_mini_dialog.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 9 | flat | 2.36 | 26x26 | `gfx/interface/small_tiles_dialog.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 9 | flat | 2.86 | 76x56 | `gfx/interface/tiles/tiled_mini_dialog_with_header.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 9 | flat | 3.06 | 192x192 | `gfx/interface/tiles/tiled_paper_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 9 | flat | 3.41 | 48x48 | `gfx/interface/tiles/tiled_window_small_small.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 9 | flat | 3.55 | 182x186 | `gfx/interface/tiles/tiled_plain_bg2.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 9 | flat | 3.58 | 192x192 | `gfx/interface/tiles/tiled_paper_bg2.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 9 | flat | 3.67 | 382x382 | `gfx/interface/tiles/tiled_window_pol_goal.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 9 | flat | 3.88 | 26x26 | `gfx/interface/tiles/tiled_mini_dialog_grey.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 9 | flat | 3.98 | 190x190 | `gfx/interface/tiles/tiled_window_2b_border.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 9 |  | 4.1 | 95x95 | `gfx/interface/tiles/tiled_window_small.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 9 |  | 4.66 | 190x190 | `gfx/interface/tiles/tiled_window2_1b_border.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 4.66 | 190x190 | `gfx/interface/tiles/tiled_window2_2b_border.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 4.66 | 192x192 | `gfx/interface/tiles/tiled_window_w_close.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 4.68 | 192x192 | `gfx/interface/tiles/tiled_window_1_scrollbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 4.69 | 190x190 | `gfx/interface/tiles/tiled_window_1b_border.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 4.7 | 192x192 | `gfx/interface/tiles/tiled_window.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 4.71 | 192x192 | `gfx/interface/tiles/tiled_window_2_scrollbars.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 6.16 | 48x48 | `gfx/interface/tiles/tiled_plain_bg_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 6.83 | 190x190 | `gfx/interface/tiles/tiled_plain_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 7.07 | 190x190 | `gfx/interface/tiles/tiled_window_thin_border.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 7.13 | 190x190 | `gfx/interface/tiles/tiled_window_1b_thin_border.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 9 |  | 7.4 | 190x190 | `gfx/interface/tiles/tiled_window_thin_border2.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
| 9 |  | 25.82 | 190x95 | `gfx/interface/tiles/tiled_window_small_selectable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 10 | flat | 2.12 | 105x23 | `gfx/interface/zin/chancery/peace_lobby.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 2.26 | 102x27 | `gfx/interface/zin/chancery/box.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 2.51 | 48x48 | `gfx/interface/zin/chancery/inset_small.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 2.66 | 69x69 | `gfx/interface/zin/chancery/body.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 2.94 | 486x71 | `gfx/interface/zin/chancery/lend_lease_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 3.02 | 3x20 | `gfx/interface/zin/chancery/category_end.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 3.05 | 192x40 | `gfx/interface/zin/chancery/title.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 3.1 | 369x35 | `gfx/interface/zin/chancery/lend_lease_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 3.3 | 133x133 | `gfx/interface/zin/chancery/reading.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 | flat | 3.33 | 133x133 | `gfx/interface/zin/chancery/inset.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 4.63 | 177x177 | `gfx/interface/zin/chancery/window.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 5.17 | 527x534 | `gfx/interface/zin/chancery/peace_panel.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 5.27 | 527x612 | `gfx/interface/zin/chancery/lend_lease_panel.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 5.34 | 221x221 | `gfx/interface/zin/chancery/section.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 7.53 | 97x97 | `gfx/interface/zin/chancery/plate.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 7.85 | 444x28 | `gfx/interface/zin/chancery/lore_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `chancery_manifest.json` |
| 10 |  | 12.83 | 1008x71 | `gfx/interface/zin/chancery/lend_lease_slot.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 13.5 | 624x54 | `gfx/interface/zin/chancery/peace_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 10 |  | 15.33 | 462x74 | `gfx/interface/zin/chancery/idea_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `chancery_manifest.json` |
| 11 | flat | 2.34 | 48x48 | `gfx/interface/tiles/tiled_decisions_bg_small.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 11 | flat | 2.46 | 43x12 | `gfx/interface/decisionview/on_map_progress_bar_bad.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 11 | flat | 3.12 | 512x33 | `gfx/interface/decisionview/event_item_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 | flat | 3.53 | 43x12 | `gfx/interface/decisionview/on_map_progress_bar_good.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 11 | flat | 3.65 | 43x12 | `gfx/interface/decisionview/on_map_progress_bar_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 4.28 | 503x40 | `gfx/interface/decisionview/decision_progress_bad.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 4.33 | 503x40 | `gfx/interface/decisionview/decision_progress_good.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 5.15 | 106x28 | `gfx/interface/decisionview/decision_timer_icon_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 11 |  | 5.31 | 511x40 | `gfx/interface/decisionview/decision_item_bg_single.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 5.47 | 58x30 | `gfx/interface/decisionview/on_map_cost_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 11 |  | 5.91 | 511x40 | `gfx/interface/decisionview/decision_AI_item_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 6.23 | 516x53 | `gfx/interface/decisionview/category_header_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 7.34 | 515x83 | `gfx/interface/decisionview/event_header_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 10.27 | 127x39 | `gfx/interface/decisionview/on_map_decision_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 11 |  | 15.95 | 503x40 | `gfx/interface/decisionview/decision_progress_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 11 |  | 21.33 | 1536x40 | `gfx/interface/decisionview/decision_item_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
| 12 | flat | 1.24 | 16x16 | `gfx/interface/scrollbar_sliderbackground_line.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 12 | flat | 1.27 | 18x156 | `gfx/interface/scrollbar_vertical_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 12 | flat | 1.54 | 156x18 | `gfx/interface/scrollbar_horisontal_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.21 | 600x16 | `gfx/interface/messagesettings_listbutton.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.23 | 68x23 | `gfx/interface/sort_68.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.27 | 247x23 | `gfx/interface/sort_246.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.27 | 89x23 | `gfx/interface/sort_89.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.33 | 134x23 | `gfx/interface/sort_134.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.33 | 231x22 | `gfx/interface/sort_242.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.36 | 151x23 | `gfx/interface/naval_name_list_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.37 | 160x24 | `gfx/interface/sort_160.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.38 | 247x22 | `gfx/interface/sort_247.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.43 | 75x23 | `gfx/interface/sort_75.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.45 | 81x22 | `gfx/interface/sort_81.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 | flat | 1.54 | 202x32 | `gfx/interface/list_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 6.33 | 200x29 | `gfx/interface/sort_button_100x29.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 6.4 | 856x29 | `gfx/interface/sort_button_428x29.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 6.43 | 200x29 | `gfx/interface/sort_button_100x29_2.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 6.46 | 404x29 | `gfx/interface/sort_button_202x29.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 6.47 | 166x29 | `gfx/interface/sort_button_83x29.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 6.49 | 280x29 | `gfx/interface/sort_button_140x29.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 6.52 | 338x32 | `gfx/interface/sort_button_171x35.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 7.25 | 60x23 | `gfx/interface/tiles/tiling_sort_button.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 13 |  | 7.92 | 606x29 | `gfx/interface/sort_button_202x29_3_frames.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 7.96 | 249x29 | `gfx/interface/sort_up_down_button_83x29.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
| 13 |  | 7.99 | 18x21 | `gfx/interface/tiles/tiling_sort_button_thin.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 13 |  | 28.49 | 120x23 | `gfx/interface/tiles/tiling_sort_button_2frames.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 14 | flat | 3.19 | 192x112 | `gfx/interface/zin/frontend/title_plate.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `frontend_ui_manifest.json` |
| 15 |  | 16.23 | 120x33 | `gfx/interface/zin/frontend/filter.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `frontend_ui_manifest.json` |
| 16 | flat | 3.82 | 484x128 | `gfx/interface/tiles/tiled_frontend_lower_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 16 | flat | 3.93 | 484x128 | `gfx/interface/tiles/tiled_frontend_upper_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 17 | flat | 1.48 | 96x26 | `gfx/interface/zin/dialogs/tb_value_96.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 | flat | 1.65 | 70x26 | `gfx/interface/zin/dialogs/tb_value.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 | flat | 1.8 | 417x29 | `gfx/interface/zin/dialogs/settings_row.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 | flat | 1.89 | 69x69 | `gfx/interface/zin/dialogs/bh_body.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 | flat | 2.27 | 192x40 | `gfx/interface/zin/dialogs/bh_title.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 | flat | 2.47 | 496x40 | `gfx/interface/zin/dialogs/tension_title.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 | flat | 2.49 | 192x40 | `gfx/interface/zin/dialogs/cn_title.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 | flat | 2.55 | 192x192 | `gfx/interface/zin/dialogs/settings_panel.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 | flat | 2.59 | 69x69 | `gfx/interface/zin/dialogs/cn_body.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 | flat | 2.86 | 133x133 | `gfx/interface/zin/dialogs/bh_inset.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 | flat | 2.93 | 192x192 | `gfx/interface/zin/dialogs/tension_list.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 | flat | 3.23 | 97x97 | `gfx/interface/zin/dialogs/cn_plate.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 | flat | 3.79 | 192x192 | `gfx/interface/zin/dialogs/dialog_window.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 | flat | 3.84 | 97x97 | `gfx/interface/zin/dialogs/bh_plate.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 | flat | 3.87 | 346x69 | `gfx/interface/zin/dialogs/menu_load_top.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 | flat | 3.91 | 346x69 | `gfx/interface/zin/dialogs/menu_save_top.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 | flat | 3.97 | 192x192 | `gfx/interface/zin/dialogs/tension_window.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 | flat | 3.98 | 350x320 | `gfx/interface/zin/dialogs/menu_save_list.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 | flat | 3.99 | 350x370 | `gfx/interface/zin/dialogs/menu_load_list.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 |  | 4.09 | 346x109 | `gfx/interface/zin/dialogs/menu_save_bottom.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 |  | 4.2 | 346x64 | `gfx/interface/zin/dialogs/menu_load_bottom.dds` | `ui/reskin/ui-chrome-neutral.png` | `dialogs_manifest.json` |
| 17 |  | 4.25 | 177x177 | `gfx/interface/zin/dialogs/cn_window.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 |  | 4.29 | 133x133 | `gfx/interface/zin/dialogs/cn_reading.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 |  | 4.8 | 177x177 | `gfx/interface/zin/dialogs/bh_window.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 |  | 5.38 | 133x133 | `gfx/interface/zin/dialogs/bh_reading.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 |  | 5.55 | 133x133 | `gfx/interface/zin/dialogs/cn_inset.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 |  | 6.96 | 221x221 | `gfx/interface/zin/dialogs/bh_section.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `dialogs_manifest.json` |
| 17 |  | 7.56 | 221x221 | `gfx/interface/zin/dialogs/cn_section.dds` | `ui/reskin/ui-chrome-chronicle.png` | `dialogs_manifest.json` |
| 17 |  | 7.63 | 864x36 | `gfx/interface/zin/dialogs/menu_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `dialogs_manifest.json` |
| 18 | flat | 2.98 | 160x216 | `gfx/interface/popup_window/popup_window_shadow_bd_x79_y107.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 18 | flat | 3.1 | 44x230 | `gfx/interface/popup_window/popup_window_side_tiles_bd_x22_y12.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 18 | flat | 3.2 | 494x72 | `gfx/interface/diplo_popup_bottom.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 18 | flat | 3.22 | 584x72 | `gfx/interface/diplo_popup_bottom_large.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 18 | flat | 3.34 | 464x304 | `gfx/interface/popup_window/popup_window_texture_bd_x12_y12.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 18 | flat | 3.4 | 613x576 | `gfx/interface/tutorial/hint_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 18 | flat | 3.45 | 494x86 | `gfx/interface/diplo_popup_header_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 18 | flat | 3.5 | 584x87 | `gfx/interface/diplo_popup_header_bg_large.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
| 18 |  | 4.18 | 380x164 | `gfx/interface/popup_window/popup_window_top_bottom_bd_x20_y80.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
| 18 |  | 4.23 | 160x240 | `gfx/interface/popup_window/popup_window_corners_bd_x79_y119.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 0.6 | 6x1 | `gfx/interface/army_badge_bar_str_median.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 0.84 | 40x5 | `gfx/interface/unitview_entry_combat_icon_progressbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.11 | 272x5 | `gfx/interface/trait_window/trait_separator.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.15 | 40x5 | `gfx/interface/unitview_entry_combat_icon_progressbar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.16 | 26x4 | `gfx/interface/onmap_mine_our.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.19 | 15x2 | `gfx/interface/army_badge_division_summary_item_selected.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.22 | 38x6 | `gfx/interface/nuke_progress.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.23 | 71x26 | `gfx/interface/stockpile_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.24 | 26x4 | `gfx/interface/onmap_mine_enemy.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.26 | 351x23 | `gfx/interface/battle_log_battle_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.26 | 16x64 | `gfx/interface/border_tiled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.27 | 18x150 | `gfx/interface/special_project/cabinet_scrollbar.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.33 | 384x24 | `gfx/interface/tutorial/wiki_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.35 | 6x1 | `gfx/interface/army_badge_bar_org_median.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.35 | 136x23 | `gfx/interface/select_all_armylist_btn.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.38 | 118x24 | `gfx/interface/naval_losses_dropdown_entry.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.38 | 214x28 | `gfx/interface/operatives/spymaster_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.42 | 40x7 | `gfx/interface/naval_mine_progress_bad.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.49 | 105x32 | `gfx/interface/tradeview/trade_filter_btn_delivered.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.5 | 98x32 | `gfx/interface/tradeview/trade_filter_btn_export.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.5 | 76x31 | `gfx/interface/unitcontrol/unitlist_unitinfo_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.51 | 135x32 | `gfx/interface/tradeview/trade_filter_btn_convoy.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.52 | 264x32 | `gfx/interface/unitcontrol/expeditionary_force_button_bg.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.53 | 124x32 | `gfx/interface/naval_deploy_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.53 | 123x34 | `gfx/interface/save_game_disconnected.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.54 | 172x35 | `gfx/interface/government_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.54 | 77x31 | `gfx/interface/unitcontrol/77x31_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.55 | 82x37 | `gfx/interface/unitcontrol/execute_button_ongoing_order.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.56 | 154x35 | `gfx/interface/occupation/release_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.57 | 170x32 | `gfx/interface/tradeview/trade_filter_btn_country.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.58 | 89x77 | `gfx/interface/officer_corp/doctrines_officer_corps_button_air.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.58 | 89x77 | `gfx/interface/officer_corp/doctrines_officer_corps_button_naval.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.59 | 89x77 | `gfx/interface/officer_corp/doctrines_officer_corps_button_land.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.6 | 166x33 | `gfx/interface/government_in_exile/division_designer_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.6 | 17x6 | `gfx/interface/navalcombat/ship_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.6 | 82x37 | `gfx/interface/unitcontrol/execute_button_no_order.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.62 | 82x39 | `gfx/interface/military_raids/raids_filter_header_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.63 | 21x7 | `gfx/interface/mapicons/mapicon_bar_str.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.63 | 17x6 | `gfx/interface/navalcombat/ship_bar_str.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.63 | 89x77 | `gfx/interface/officer_corp/doctrines_officer_corps_button_special.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.64 | 82x37 | `gfx/interface/execute_button_ongoing_order.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.64 | 82x56 | `gfx/interface/stateview_nuke_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.64 | 303x37 | `gfx/interface/theater/theater_group_assign_btn.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.66 | 364x74 | `gfx/interface/lobby_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.68 | 200x49 | `gfx/interface/officer_corp/army_hq_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.68 | 164x50 | `gfx/interface/operatives/upgrade_button_completed.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.68 | 241x60 | `gfx/interface/play_button_ready.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.69 | 268x80 | `gfx/interface/military_industrial_organization/MIO_policy_slot_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.69 | 218x62 | `gfx/interface/officer_corp/captured_commanders_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.71 | 21x7 | `gfx/interface/mapicons/mapicon_bar_org.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.71 | 313x46 | `gfx/interface/naval_losses_return_btn.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.71 | 101x60 | `gfx/interface/officer_corp/preferred_tactic_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.71 | 164x50 | `gfx/interface/operatives/upgrade_button_available.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.72 | 74x28 | `gfx/interface/unitcontrol/execute_btn_texture.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.76 | 150x50 | `gfx/interface/military_raids/launch_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.76 | 164x50 | `gfx/interface/operatives/upgrade_button_unavailable.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.78 | 60x9 | `gfx/interface/construction_progressbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.79 | 111x53 | `gfx/interface/crypto/decrypt_button_bg.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.82 | 288x36 | `gfx/interface/main_lobby_button_white.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.88 | 82x37 | `gfx/interface/unitcontrol/execute_btn_mask3.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.89 | 59x6 | `gfx/interface/unitcontrol/comm_group_plan_power_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.9 | 28x6 | `gfx/interface/navieslist_bar_org.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.92 | 28x6 | `gfx/interface/unitlist_bar_prepare.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.93 | 225x225 | `gfx/interface/career_profile/tiled_transparent_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.93 | 40x7 | `gfx/interface/naval_mine_progress_good.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.93 | 26x4 | `gfx/interface/onmap_mine_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 1.94 | 241x60 | `gfx/interface/play_button_mask.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  | flat | 1.96 | 28x6 | `gfx/interface/navieslist_bar_str.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2 | 77x38 | `gfx/interface/tiles/tiled_header_1.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.02 | 38x6 | `gfx/interface/nuke_progress_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.07 | 237x18 | `gfx/interface/pol_goal_progress.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 2.14 | 17x6 | `gfx/interface/navalcombat/ship_bar_org.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.17 | 377x4 | `gfx/interface/research_progressbar_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  | flat | 2.2 | 28x6 | `gfx/interface/navieslist_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.23 | 26x7 | `gfx/interface/div_subunit_item_progress_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.29 | 283x28 | `gfx/interface/military_raids/raids_loading_bar_frame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.31 | 351x14 | `gfx/interface/navalcombat/bar_progress_win.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.32 | 81x14 | `gfx/interface/occupation/resistance_bar_state.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.33 | 519x51 | `gfx/interface/occupation/occupation_country_entry_bg_mid.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 2.34 | 157x14 | `gfx/interface/navalcombat/bar_progress_win_157x14.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.36 | 100x14 | `gfx/interface/logistics_status_fuel_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.37 | 28x6 | `gfx/interface/unitlist_bar_prepare_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.38 | 87x14 | `gfx/interface/logistics_status_progressbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.4 | 351x14 | `gfx/interface/navalcombat/bar_progress_loose.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.44 | 157x14 | `gfx/interface/navalcombat/bar_progress_loose_157x14.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.46 | 179x14 | `gfx/interface/landcombat_attacker_progress.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.48 | 190x27 | `gfx/interface/tiles/tiled_progress_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.54 | 237x6 | `gfx/interface/pol_goal_progress_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  | flat | 2.57 | 40x7 | `gfx/interface/naval_mine_progress_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.61 | 28x6 | `gfx/interface/garrison_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.62 | 46x8 | `gfx/interface/navalcombat/escape_progress_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.67 | 87x14 | `gfx/interface/logistics_status_progressbar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.68 | 65x12 | `gfx/interface/deployment_entry_progressbar.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 2.69 | 16x16 | `gfx/interface/factions/ui/faction_goals_divider.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 2.7 | 4x25 | `gfx/interface/stateview/province_landmark_damage_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.73 | 100x14 | `gfx/interface/logistics_status_fuel_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.74 | 28x6 | `gfx/interface/army_badge_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.91 | 516x87 | `gfx/interface/crypto/country_entry_selected_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 2.92 | 516x242 | `gfx/interface/officer_corp/officer_corp_bg_navy.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.93 | 516x242 | `gfx/interface/officer_corp/officer_corp_bg_air.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.94 | 516x242 | `gfx/interface/officer_corp/officer_corp_bg_army.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.96 | 200x15 | `gfx/interface/unitcontrol/color_picker_hue_slider_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 2.97 | 377x12 | `gfx/interface/research_progressbar.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.01 | 479x147 | `gfx/interface/factions/ui/faction_sp_facility_card_empty.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.01 | 500x126 | `gfx/interface/operations/operations_clipboard_mid_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.03 | 479x147 | `gfx/interface/factions/ui/faction_sp_facility_card_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.05 | 317x444 | `gfx/interface/army_insignia_selection_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.07 | 510x98 | `gfx/interface/factions/ui/leader_selection_entry_bg_faction.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.07 | 187x16 | `gfx/interface/officer_corp/progress_bar_coloured.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.07 | 800x224 | `gfx/interface/techtree/tech_info_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  | flat | 3.07 | 200x15 | `gfx/interface/unitcontrol/color_picker_val_slider_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.11 | 254x35 | `gfx/interface/operations/list_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.14 | 59x10 | `gfx/interface/air_overview_carrier_base.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.14 | 208x23 | `gfx/interface/chat_select.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.17 | 274x16 | `gfx/interface/military_raids/raids_loading_bar_fill.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.19 | 187x16 | `gfx/interface/officer_corp/progress_bar_background.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.19 | 383x10 | `gfx/interface/research_progressbar_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.2 | 239x8 | `gfx/interface/pol_goal_progress_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.21 | 42x11 | `gfx/interface/strategicair/carrier_base.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.25 | 470x470 | `gfx/interface/factions/ui/faction_sp_background.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.26 | 21x7 | `gfx/interface/mapicons/mapicon_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.28 | 210x176 | `gfx/event_pictures/report_event_001.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.28 | 500x209 | `gfx/interface/operations/operations_clipboard_bottom_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.28 | 194x11 | `gfx/interface/softness_ratio_armour.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.28 | 183x11 | `gfx/interface/strategicnavy/progress_good.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.29 | 93x12 | `gfx/interface/deployment_progressbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.29 | 12672x596 | `gfx/interface/events/event_operative_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.31 | 973x16 | `gfx/interface/techtree/techtree_dotline_horisontal_left_anim_strip.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  | flat | 3.32 | 514x9 | `gfx/interface/divider.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.32 | 200x15 | `gfx/interface/unitcontrol/color_picker_sat_slider_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.33 | 93x9 | `gfx/interface/efficiency_progressbar_bg_max.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.33 | 516x11 | `gfx/interface/military_deployment_end_line.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.33 | 194x11 | `gfx/interface/softness_ratio_infantry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.35 | 131x9 | `gfx/interface/efficiency_progressbar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.38 | 103x32 | `gfx/interface/deployment_progress_frames.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.39 | 540x150 | `gfx/interface/factions/ui/opacity_layer_dark.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.39 | 540x150 | `gfx/interface/operatives/opacity_layer.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.39 | 65x9 | `gfx/interface/unitcontrol/plan_frame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.4 | 1170x790 | `gfx/interface/career_profile/career_profile_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.4 | 1170x720 | `gfx/interface/career_profile/playthrough_stats_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.4 | 96x26 | `gfx/interface/generic_box_96.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.4 | 1024x128 | `gfx/interface/log_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.4 | 200x31 | `gfx/interface/occupation/resistance_bar_large_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.4 | 280x40 | `gfx/interface/save_load_entry_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.4 | 973x16 | `gfx/interface/techtree/techtree_dotline_horisontal_right_anim_strip.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  | flat | 3.42 | 183x11 | `gfx/interface/strategicnavy/progress_disabled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.43 | 382x66 | `gfx/interface/factions/ui/faction_special_project_open_facilityt.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  | flat | 3.43 | 59x6 | `gfx/interface/unitcontrol/comm_group_plan_power_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.44 | 1160x256 | `gfx/interface/career_profile/playthrough_stats_bg_default.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.45 | 250x14 | `gfx/interface/strategicair/progress_good.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.46 | 640x20 | `gfx/interface/msg_filters_entry.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.46 | 183x11 | `gfx/interface/strategicnavy/progress_bad.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.47 | 190x190 | `gfx/interface/factions/ui/faction_theater_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.48 | 250x14 | `gfx/interface/strategicair/progress_disabled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.52 | 250x14 | `gfx/interface/strategicair/progress_bad.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.53 | 60x9 | `gfx/interface/construction_progressbar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.54 | 179x14 | `gfx/interface/landcombat_defender_progress.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.56 | 81x14 | `gfx/interface/occupation/compliance_bar_state.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.56 | 134x24 | `gfx/interface/operations/operation_progress_bar_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.56 | 12x12 | `gfx/interface/unitcontrol/color_picker_scroll_track.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.57 | 93x16 | `gfx/interface/autonomy/subject_progress_bar_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.58 | 233x60 | `gfx/interface/government_in_exile/government_in_exile_progressbar_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.59 | 131x9 | `gfx/interface/production_progressbar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.6 | 399x167 | `gfx/interface/diplo_top_bg_diplo_tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.62 | 171x11 | `gfx/interface/trait_window/leader_exp_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.65 | 65x12 | `gfx/interface/deployment_entry_stalled_progressbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.69 | 45x9 | `gfx/interface/building_damage_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.71 | 58x17 | `gfx/interface/followup_goal_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  | flat | 3.71 | 196x15 | `gfx/interface/leading_pol_party_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.73 | 171x11 | `gfx/interface/trait_window/leader_exp_fg_mid.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.74 | 181x16 | `gfx/interface/autonomy/subject_progress_bar_long_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.75 | 77x38 | `gfx/interface/factions/ui/tiled_faction_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.81 | 144x8 | `gfx/interface/surrender_progress_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.88 | 181x16 | `gfx/interface/government_in_exile/legitimacy_progress_bar_long_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.91 | 173x6 | `gfx/interface/occupation/resistance_bar_large.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.93 | 524x71 | `gfx/interface/lendlease_extended_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.93 | 362x91 | `gfx/interface/pol_piechart_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.94 | 140x4 | `gfx/interface/surrender_progress_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  | flat | 3.95 | 527x322 | `gfx/interface/capitulation_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  | flat | 3.99 | 106x26 | `gfx/interface/conversion_mapicon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  | flat | 3.99 | 480x527 | `gfx/interface/settings_popup_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 4 | 527x430 | `gfx/interface/new_exile_hosted_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 4.02 | 527x430 | `gfx/interface/new_exile_hosted_small_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 4.03 | 530x108 | `gfx/interface/factions/ui/faction_doctrine_sharing_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.03 | 508x99 | `gfx/interface/operatives/create agency_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.03 | 143x25 | `gfx/interface/strategicair/attached_air_types.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.05 | 520x40 | `gfx/interface/intel_ledger/tab_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.06 | 515x65 | `gfx/interface/peace_turn_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.07 | 359x51 | `gfx/interface/operatives/operative_activity_progress_bar_captured.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.07 | 359x51 | `gfx/interface/operatives/operative_activity_progress_bar_disabled.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.07 | 363x96 | `gfx/interface/tiles/tiled_peace_upper_bar.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.09 | 522x76 | `gfx/interface/operatives/operatives_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.1 | 500x150 | `gfx/interface/lend_lease_top_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.1 | 260x12 | `gfx/interface/warscore_progressbar_small_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.11 | 58x17 | `gfx/interface/goal_entry_pp_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 4.12 | 65x12 | `gfx/interface/deployment_entry_progressbar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.12 | 470x137 | `gfx/interface/focus_popup_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 4.12 | 1092x91 | `gfx/interface/operatives/agency_upgrades_popup_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.14 | 548x220 | `gfx/interface/techtree/tech_info_top_win.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 4.15 | 474x123 | `gfx/interface/operatives/intelligence_agency_popup_bg.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 4.16 | 118x63 | `gfx/interface/prod_progress_bar2.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.17 | 402x79 | `gfx/interface/operatives/operatives_missionbar_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.18 | 500x130 | `gfx/interface/factions/ui/create_new_faction_icon_plate_background.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.2 | 399x71 | `gfx/interface/diplo_upper_win_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.21 | 357x26 | `gfx/interface/outdated_naval_overlay_collapsed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.21 | 233x112 | `gfx/interface/win_header_short.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.22 | 359x51 | `gfx/interface/operatives/operative_activity_progress_bar.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.23 | 500x150 | `gfx/interface/diplo_action_justify_wargoals_top_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.23 | 146x27 | `gfx/interface/unitcontrol/execute_stop_selection.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.26 | 260x12 | `gfx/interface/warscore_progressbar_small.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 4.29 | 352x26 | `gfx/interface/equipment_item_collapsed_wide.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.31 | 520x92 | `gfx/interface/diplo_nat_spirits_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.31 | 558x179 | `gfx/interface/peace_popup_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.35 | 278x26 | `gfx/interface/outdated_equipment_overlay_collapsed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.36 | 166x63 | `gfx/interface/prod_progress_bar3.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 4.36 | 1168x506 | `gfx/interface/waroverview_bg_tiled.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.37 | 278x26 | `gfx/interface/equipment_item_collapsed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.39 | 234x23 | `gfx/interface/naviesview/icn_naval_mission_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.39 | 359x95 | `gfx/interface/pol_goal_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.39 | 546x66 | `gfx/interface/production_win_bottom.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 4.41 | 69x84 | `gfx/interface/deployment_selected_item_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.45 | 39x39 | `gfx/interface/intel_ledger/army_tab_icon.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.47 | 352x26 | `gfx/interface/naval_item_collapsed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.48 | 45x8 | `gfx/interface/fuel_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.52 | 72x32 | `gfx/interface/doctrines/mastery_progress_bar_dark_fill.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 4.54 | 304x24 | `gfx/interface/onmap_fleet_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.56 | 519x109 | `gfx/interface/operatives/intelligence_agency_header4.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.58 | 93x27 | `gfx/interface/efficiency_progressbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.61 | 486x71 | `gfx/interface/request_lendlease_big_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.65 | 480x249 | `gfx/interface/generic_popup_win.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.67 | 192x192 | `gfx/interface/placeholder_checked.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.67 | 190x190 | `gfx/interface/placeholder_pink.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.67 | 550x253 | `gfx/interface/production_win_top_new.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.68 | 1200x720 | `gfx/interface/division_designer_popup_bg_new.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.68 | 480x382 | `gfx/interface/pol_goal_popup_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.68 | 550x253 | `gfx/interface/production_win_top.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.7 | 527x437 | `gfx/interface/tradeview/trade_offer_popup_win.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.75 | 39x39 | `gfx/interface/intel_ledger/navy_tab_icon.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.78 | 46x24 | `gfx/interface/navalcombat/escape_progress.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.8 | 90x51 | `gfx/interface/navalrepairview/repair_progress_bar_inqueue.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.85 | 90x51 | `gfx/interface/navalrepairview/repair_progress_bar_moving.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.87 | 481x32 | `gfx/interface/intel_ledger/intel_ledger_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.89 | 72x32 | `gfx/interface/div_subunit_item_bg_w_progress_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 4.91 | 508x31 | `gfx/interface/occupation/occupation_state_entry_bg_no_resistance.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 4.95 | 39x39 | `gfx/interface/intel_ledger/economy_tab_icon.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.01 | 301x29 | `gfx/interface/peace_conference/delimeter_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.02 | 359x51 | `gfx/interface/operatives/operative_activity_progress_bar_inqueue.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.02 | 118x63 | `gfx/interface/prod_progress_bar2_red.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.03 | 301x29 | `gfx/interface/mapicons/mapicon_building_navalbase.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.06 | 90x51 | `gfx/interface/navalrepairview/repair_progress_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.06 | 131x27 | `gfx/interface/production_progressbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.09 | 93x12 | `gfx/interface/deployment_progressbar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.09 | 24x66 | `gfx/interface/mapicons/naval_mission_dominance_progress_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.1 | 420x34 | `gfx/interface/tab_medium.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.15 | 359x51 | `gfx/interface/operatives/operative_activity_progress_bar_moving.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.16 | 207x27 | `gfx/interface/softness_ratio_frame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.18 | 232x36 | `gfx/interface/tab_small_116.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.19 | 531x41 | `gfx/interface/not_in_war_ally.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.2 | 540x55 | `gfx/interface/pol_win_idea_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.22 | 462x55 | `gfx/interface/idea_group_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.24 | 533x35 | `gfx/interface/diplo_countrylist_binding.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.25 | 45x9 | `gfx/interface/building_damage_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.3 | 509x75 | `gfx/interface/occupied_list_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.32 | 198x28 | `gfx/interface/chat_whisper_player.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.34 | 522x59 | `gfx/interface/crypto/header_crypto.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.39 | 301x29 | `gfx/interface/conference_action_turn_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.41 | 521x121 | `gfx/interface/diplo_action_declarewar_top.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.43 | 330x102 | `gfx/interface/conference_top_left.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.43 | 81x81 | `gfx/interface/unitcontrol/air_priorities_tiled_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.46 | 490x84 | `gfx/interface/military_deployment_conveyor_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.47 | 329x55 | `gfx/interface/generic_bg3.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.47 | 286x69 | `gfx/interface/naval_losses_ship_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.47 | 493x125 | `gfx/interface/naviesview/task_force_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.48 | 510x83 | `gfx/interface/factions/ui/faction_spymaster_background.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.48 | 437x109 | `gfx/interface/unitcontrol/army_group_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.5 | 346x78 | `gfx/interface/deployment_named_division_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.5 | 580x100 | `gfx/interface/peace_conference/top_art_winning_conference.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.5 | 513x68 | `gfx/interface/wing_type_bg_old.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.51 | 508x76 | `gfx/interface/autonomy/subjects_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.51 | 275x58 | `gfx/interface/find_editbox.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.51 | 535x79 | `gfx/interface/unitcontrol/battleplantools_bg_new.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.53 | 348x79 | `gfx/interface/deployment_named_division_obsolete_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.53 | 484x97 | `gfx/interface/game_settings_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.55 | 540x160 | `gfx/interface/bop/bop_background.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.56 | 373x57 | `gfx/interface/autonomy/subject_overlay.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.58 | 527x315 | `gfx/interface/diplo_action_offer_peace_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.58 | 305x77 | `gfx/interface/theatre_settings_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.58 | 418x102 | `gfx/interface/unitcontrol/multi_group_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.59 | 1040x136 | `gfx/interface/operatives/branch_upgrade_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.6 | 527x315 | `gfx/interface/diplo_nonagression_pact_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.6 | 539x59 | `gfx/interface/officer_corp/officer_corp_army_hq_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.62 | 527x315 | `gfx/interface/diplo_action_mil_acess_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.62 | 101x89 | `gfx/interface/factions/ui/faction_influence_pie_chart_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.62 | 337x75 | `gfx/interface/idea_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.62 | 493x67 | `gfx/interface/naviesview/fleet_actions_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.62 | 1167x590 | `gfx/interface/waroverview_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.63 | 256x30 | `gfx/interface/factions/ui/faction_manifest_progress_bar.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.63 | 527x315 | `gfx/interface/generic_diplo_action_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.63 | 486x71 | `gfx/interface/lendlease_big_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.63 | 580x100 | `gfx/interface/peace_conference/top_art_losing_conference.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.63 | 651x79 | `gfx/interface/unitcontrol/air_priorities_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.64 | 527x360 | `gfx/interface/diplo_action_call_allies_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.64 | 527x532 | `gfx/interface/diplo_action_declare_war_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.64 | 526x313 | `gfx/interface/diplo_action_embargo.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.64 | 527x612 | `gfx/interface/diplo_action_expeditionary_force_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.64 | 522x108 | `gfx/interface/factions/ui/faction_identity_background_generic.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.64 | 139x74 | `gfx/interface/operatives/upgrade_frame_1_unavailable.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.64 | 226x36 | `gfx/interface/unit_stats_view_tabs.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.65 | 527x612 | `gfx/interface/diplo_action_volunteers_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.65 | 525x106 | `gfx/interface/factions/ui/faction_influence_chart_background.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.65 | 550x344 | `gfx/interface/pol_view_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 527x315 | `gfx/interface/diplo_action_dissolve_faction_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 526x313 | `gfx/interface/diplo_action_foreign_garrison_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 527x360 | `gfx/interface/diplo_action_guarantee_independence_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 527x360 | `gfx/interface/diplo_action_join_allies_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 527x315 | `gfx/interface/diplo_action_request_forces_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 527x430 | `gfx/interface/diplo_action_send_attache_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 519x121 | `gfx/interface/occupation/occupation_country_entry_bg_top_locked.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 254x94 | `gfx/interface/operations/operatives_view_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.66 | 355x108 | `gfx/interface/unitcontrol/color_picker_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.66 | 156x210 | `gfx/leaders/operative_unknown.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.67 | 512x30 | `gfx/interface/military_industrial_organization/production_item_has_mio.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.67 | 341x83 | `gfx/interface/peace_action_bottom.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.67 | 504x128 | `gfx/interface/tradeview/trade_filter_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.69 | 527x360 | `gfx/interface/diplo_action_boost_party_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.69 | 527x315 | `gfx/interface/diplo_action_imp_relations_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.69 | 527x410 | `gfx/interface/diplo_action_invite_to_faction_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.69 | 527x532 | `gfx/interface/diplo_action_justify_wargoals_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.69 | 527x532 | `gfx/interface/diplo_action_stage_coup_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.69 | 525x126 | `gfx/interface/factions/ui/faction_supreme_commander_background.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.69 | 519x121 | `gfx/interface/occupation/occupation_country_entry_bg_top.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.7 | 462x75 | `gfx/interface/idea_entry_bg_2_cracked.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.71 | 526x313 | `gfx/interface/diplo_action_spymaster_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.71 | 533x140 | `gfx/interface/filters_grid_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.72 | 506x65 | `gfx/interface/occupation/collaboration_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.72 | 519x35 | `gfx/interface/occupation/occupation_country_entry_bg_bottom.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.72 | 508x63 | `gfx/interface/occupation/occupation_state_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.72 | 233x119 | `gfx/interface/operatives/agencies/agency_logo_prc.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.73 | 496x664 | `gfx/interface/diplo_action_license_production_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.74 | 537x42 | `gfx/interface/war_faction_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.75 | 69x84 | `gfx/interface/deployment_item_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.75 | 268x32 | `gfx/interface/unit_stats_list_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.75 | 471x35 | `gfx/interface/unitcontrol/unit_list_header_air.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.77 | 347x30 | `gfx/interface/logistics_fuel_graph_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.77 | 173x6 | `gfx/interface/occupation/compliance_bar_large.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.77 | 514x88 | `gfx/interface/wing_type_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.78 | 545x54 | `gfx/interface/main_screens_bottom.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.78 | 254x94 | `gfx/interface/operations/operations_target_info_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.8 | 548x120 | `gfx/interface/air_filter_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.8 | 490x69 | `gfx/interface/intel_ledger/intel_ledger_tech_icon.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.81 | 330x102 | `gfx/interface/conference_top_right.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.81 | 268x32 | `gfx/interface/unit_stats_list_entry2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.82 | 437x109 | `gfx/interface/operatives/operative_leader_badge.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.84 | 505x44 | `gfx/interface/diplo_countrylist_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.87 | 332x69 | `gfx/interface/techtree/tech_naval_researched_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 5.88 | 332x69 | `gfx/interface/techtree/tech_naval_unavailable_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 5.92 | 28x6 | `gfx/interface/garrison_bar_str.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.92 | 506x96 | `gfx/interface/government_in_exile/government_in_exile_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.92 | 173x117 | `gfx/interface/operatives/bottom_operatives_bar_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.93 | 39x39 | `gfx/interface/intel_ledger/air_tab_icon.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 5.93 | 641x79 | `gfx/interface/unitcontrol/battleplantools_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.97 | 394x104 | `gfx/interface/menu_top_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.98 | 12x12 | `gfx/interface/scroll_track.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 5.98 | 188x188 | `gfx/interface/tiles/tiled_paper_flat_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6 | 417x29 | `gfx/interface/province_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.01 | 433x98 | `gfx/interface/construction_screen_top.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.01 | 352x89 | `gfx/interface/techtree/technology_special_project_naval_researched_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.03 | 281x56 | `gfx/interface/eqipment_designer_sprite_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.03 | 516x35 | `gfx/interface/tradeview/trade_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.03 | 347x79 | `gfx/interface/unitcontrol/battleplantools_areadef_conf_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.04 | 441x33 | `gfx/interface/division_equipment/equipmeny_stats_list_entry_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.05 | 341x95 | `gfx/interface/officer_corp/army_hq_template_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.05 | 511x108 | `gfx/interface/production_line_selected.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.06 | 1160x80 | `gfx/interface/career_profile/career_profile_bg_default.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 6.07 | 271x55 | `gfx/interface/generic_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.07 | 369x35 | `gfx/interface/lend_lease_equip_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.08 | 109x33 | `gfx/interface/strategicnavy/naval_region_enemy_convoys_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.09 | 548x138 | `gfx/interface/research_top_win.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.09 | 203x104 | `gfx/interface/techtree/technology_special_project_big_unavailable_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.11 | 509x35 | `gfx/interface/armyoverview_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.11 | 567x35 | `gfx/interface/logistics_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.11 | 109x33 | `gfx/interface/strategicnavy/naval_region_ship_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.12 | 100x84 | `gfx/interface/military_raids/raids_toggle_switch.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.12 | 336x35 | `gfx/interface/ship_name_list_item_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.13 | 352x89 | `gfx/interface/techtree/technology_special_project_naval_unavailable_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.14 | 12x12 | `gfx/interface/scroll_track_horisontal.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.15 | 533x35 | `gfx/interface/deployment_binding.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.17 | 256x256 | `gfx/minimap/focus_minimap_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.18 | 82x82 | `gfx/interface/tiles/raids_filter_tiled_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.2 | 241x51 | `gfx/interface/diplo_details_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.21 | 509x35 | `gfx/interface/armyoverview_naval_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.21 | 360x660 | `gfx/interface/grand_battleplan_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.21 | 512x60 | `gfx/interface/production_item_selected_collapsed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.21 | 527x534 | `gfx/interface/world_tension_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.22 | 509x35 | `gfx/interface/armyoverview_air_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.22 | 360x16 | `gfx/interface/bop/bop_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.24 | 109x33 | `gfx/interface/strategicnavy/naval_region_convoys_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.25 | 162x34 | `gfx/interface/filter_btn.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.25 | 74x16 | `gfx/interface/naval_mine_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.25 | 579x26 | `gfx/interface/warscore_progressbar.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.26 | 232x35 | `gfx/interface/difficulty_button_recruit.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.26 | 359x17 | `gfx/interface/operatives/operative_activity_progress_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.26 | 183x84 | `gfx/interface/techtree/technology_branch_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.27 | 109x33 | `gfx/interface/strategicnavy/naval_region_enemy_ship_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.27 | 332x69 | `gfx/interface/techtree/tech_naval_available_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.28 | 210x23 | `gfx/interface/military_deployment_add_line_btn.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.29 | 164x40 | `gfx/interface/hq_template_selector_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.3 | 246x34 | `gfx/interface/button_strategic_air_sort.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.31 | 352x89 | `gfx/interface/techtree/technology_special_project_naval_available_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.32 | 800x88 | `gfx/interface/doctrines/UI/doctrines_chess_piece_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.32 | 336x97 | `gfx/interface/goal_entry_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.32 | 262x44 | `gfx/interface/government_in_exile/reinstate_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.33 | 79x40 | `gfx/interface/deploy_priority_icon_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.34 | 412x28 | `gfx/interface/date_pause_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.34 | 232x35 | `gfx/interface/difficulty_button_regular.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.34 | 203x104 | `gfx/interface/techtree/technology_special_project_big_researched_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.35 | 152x31 | `gfx/interface/chart_history_level_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.36 | 182x33 | `gfx/interface/leader_rescue_raid_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.36 | 228x32 | `gfx/interface/naviesview/naval_target_ships_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.38 | 420x34 | `gfx/interface/battle_log_tab.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.38 | 464x35 | `gfx/interface/custom_set_button_2.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.39 | 602x30 | `gfx/interface/peace_conference/bid_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.4 | 629x30 | `gfx/interface/combat_log_info_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.4 | 508x99 | `gfx/interface/military_industrial_organization/research_line_mio_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.4 | 152x31 | `gfx/interface/unitcontrol/unitlist_garrison_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.41 | 382x57 | `gfx/interface/factions/ui/factions_button_no_dlc.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.41 | 344x117 | `gfx/interface/tradeview/trade_resource_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.42 | 274x16 | `gfx/interface/military_raids/raids_loading_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.43 | 298x35 | `gfx/interface/checkbox_button_149.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.43 | 1000x88 | `gfx/interface/doctrines/UI/doctrines_chess_pieces.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.44 | 307x113 | `gfx/interface/generic_bg_307x113.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.45 | 528x35 | `gfx/interface/checkbox_button_264.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.46 | 368x24 | `gfx/interface/bop/bop_bar_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.46 | 164x29 | `gfx/interface/stop_training_leadergroup_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.47 | 1328x69 | `gfx/interface/officer_corp/path_officer_corp_advisor_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.47 | 203x104 | `gfx/interface/techtree/technology_special_project_big_available_item_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.48 | 232x35 | `gfx/interface/difficulty_button_veteran.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.49 | 232x35 | `gfx/interface/difficulty_button_elite.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.5 | 232x35 | `gfx/interface/difficulty_button_civilian.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.5 | 396x58 | `gfx/interface/hq_template_dropdown_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.51 | 162x34 | `gfx/interface/tradeview/resource_btn.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.52 | 140x96 | `gfx/interface/unitcontrol/group_add_marshal.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.54 | 543x41 | `gfx/interface/header_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.55 | 446x31 | `gfx/interface/conveyor_location_btn.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.55 | 122x83 | `gfx/interface/unitcontrol/group_add_leader.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.56 | 579x26 | `gfx/interface/war_overview_progress_disabled.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.58 | 620x42 | `gfx/interface/deploy_army_hq_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.58 | 64x20 | `gfx/interface/tab_settings.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 6.6 | 192x192 | `gfx/interface/tiles/tiled_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.6 | 29x29 | `gfx/interface/tiles/tiled_generic_bg_1.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.62 | 192x192 | `gfx/interface/no_frame_special_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.62 | 139x74 | `gfx/interface/operatives/upgrade_frame_form_completed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.63 | 200x100 | `gfx/interface/factions/faction_logos/faction_icon_allies.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.65 | 192x192 | `gfx/interface/no_frame_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.65 | 212x38 | `gfx/interface/operations/launch_operation.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.66 | 228x31 | `gfx/interface/chart_history_type_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 6.66 | 523x167 | `gfx/interface/officer_corp/officer_corp_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.67 | 510x100 | `gfx/interface/factions/ui/faction_intelligence_background.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.67 | 192x192 | `gfx/interface/tiles/tiled_bg_1_scrollbar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.68 | 233x119 | `gfx/interface/operatives/agencies/agency_logo_bel.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.71 | 244x52 | `gfx/interface/trait_window/trait_adviser_disabled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.72 | 139x74 | `gfx/interface/operatives/upgrade_frame_naval_completed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.75 | 493x87 | `gfx/interface/naval_fleet_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.75 | 118x21 | `gfx/interface/prod_progress_bar2_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.76 | 483x47 | `gfx/interface/factions/ui/faction_goals_header_MEDIUM_TERM.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.77 | 127x67 | `gfx/interface/equipment_naval_item.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.77 | 332x69 | `gfx/interface/naval_equipment_item.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.78 | 105x143 | `gfx/interface/constructions_bg2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.78 | 64x64 | `gfx/interface/navalcombat/tiled_fex_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.78 | 527x71 | `gfx/interface/officer_corp/advisor_theorist_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.78 | 119x66 | `gfx/interface/officer_corp/officer_corp_chief_air_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.78 | 190x192 | `gfx/interface/tiles/tiled_special_cut_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.78 | 148x125 | `gfx/interface/unitcontrol/battleplantools_planning_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.79 | 374x52 | `gfx/interface/MP_matchmaking_tabs.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.79 | 483x47 | `gfx/interface/factions/ui/faction_goals_header_LONG_TERM.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.79 | 610x85 | `gfx/interface/garrison_log_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.8 | 69x21 | `gfx/interface/officer_corp/bronze_number_container.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.8 | 150x20 | `gfx/interface/strategicair/strategicair_mission_airbase_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.8 | 396x54 | `gfx/interface/unitlist_unassigned_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.82 | 346x69 | `gfx/interface/load_save_top_screen.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.82 | 519x121 | `gfx/interface/officer_corp/officer_corp_country_entry_bg_top.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.82 | 119x66 | `gfx/interface/officer_corp/special_forces/officer_corp_special_forces_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.82 | 260x23 | `gfx/interface/win_header_short_right.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.83 | 168x70 | `gfx/interface/officer_corp/officer_corp_spirit_bg_disabled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.83 | 139x74 | `gfx/interface/operatives/upgrade_frame_airforce_completed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.84 | 658x168 | `gfx/interface/battle_log_top.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.84 | 105x66 | `gfx/interface/constructions_bg3.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.84 | 965x83 | `gfx/interface/officer_corp/spirit_entry_bg_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.84 | 139x74 | `gfx/interface/operatives/upgrade_frame_defense_unavailable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.84 | 511x108 | `gfx/interface/production_item.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.85 | 268x45 | `gfx/interface/air_unit_stats_equip_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.85 | 483x47 | `gfx/interface/factions/ui/faction_goals_header_SHORT_TERM.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 6.85 | 356x35 | `gfx/interface/generic_bg2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.85 | 313x125 | `gfx/interface/naval_losses_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.85 | 139x74 | `gfx/interface/operatives/upgrade_frame_economy_completed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.86 | 210x80 | `gfx/interface/military_raids/success_chance_display.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.86 | 90x17 | `gfx/interface/navalrepairview/repair_progress_bar_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.86 | 168x70 | `gfx/interface/officer_corp/officer_corp_spirit_bg_disabled_clicked.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.86 | 512x60 | `gfx/interface/production_item_collapsed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.86 | 174x74 | `gfx/interface/production_resources_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.86 | 288x108 | `gfx/interface/sub/main/subscription_widget_active.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.86 | 175x151 | `gfx/interface/unitcontrol/army_group_back_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.87 | 386x354 | `gfx/interface/army_hq_composition_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.87 | 66x20 | `gfx/interface/mapicons/mapicon_tiny_unit_counter.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.88 | 582x305 | `gfx/interface/chatback.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.88 | 493x57 | `gfx/interface/deploy_garrisons_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.88 | 250x300 | `gfx/interface/find_view_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.88 | 510x57 | `gfx/interface/logistics_naval_equipment_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.88 | 139x74 | `gfx/interface/operatives/upgrade_frame_economy_unavailable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.88 | 522x199 | `gfx/interface/tradeview/trade_resource_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 1225x728 | `gfx/interface/country_selection_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 598x250 | `gfx/interface/lobby_lower_right_sidepanel_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 1024x576 | `gfx/interface/matchmaking_browser_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 360x660 | `gfx/interface/mob_warfare_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 493x165 | `gfx/interface/naval_unit_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 1056x736 | `gfx/interface/navalcombat/naval_battle_bg2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 139x74 | `gfx/interface/operatives/upgrade_frame_army_unavailable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 463x542 | `gfx/interface/stateview/stateview_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 552x436 | `gfx/interface/strategicair/strategic_air_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.89 | 350x587 | `gfx/interface/tactics_list_view_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 856x409 | `gfx/interface/air_unit_stats_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 252x354 | `gfx/interface/army_hq_modifiers_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 493x57 | `gfx/interface/deploy_operations_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 527x612 | `gfx/interface/diplo_action_lend_lease_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 545x416 | `gfx/interface/equipment_upgrade_designer_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 550x607 | `gfx/interface/leader_selection_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 708x610 | `gfx/interface/navalcombat/naval_battle_report_victory_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 139x74 | `gfx/interface/operatives/upgrade_frame_army_completed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 606x98 | `gfx/interface/reorganize_airwings_win_top.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 463x653 | `gfx/interface/stateview/ww_stateview_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 360x660 | `gfx/interface/sup_firepower_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.9 | 273x392 | `gfx/interface/unit_stats_list_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 360x660 | `gfx/interface/base_strike_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 105x186 | `gfx/interface/constructions_bg1.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 549x826 | `gfx/interface/division_designer_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 360x660 | `gfx/interface/fleet_in_being_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 511x45 | `gfx/interface/logistics_other_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 638x598 | `gfx/interface/military_raids/raids_launch_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 708x584 | `gfx/interface/navalcombat/naval_battle_report_defeat_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 505x242 | `gfx/interface/officer_corp/officer_corp_bg_army_texture.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 360x660 | `gfx/interface/screens_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 579x512 | `gfx/interface/select_date_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 257x377 | `gfx/interface/singleplayer_menu.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 360x660 | `gfx/interface/strategic_destruction_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 512x207 | `gfx/interface/strategicair/add_mission.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 433x300 | `gfx/interface/strategicnavy/naval_region_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.91 | 1343x783 | `gfx/interface/trait_window/trait_tree_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 465x98 | `gfx/interface/air_base_popup_top_win.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 360x660 | `gfx/interface/air_superiority_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 360x660 | `gfx/interface/battlefield_destruction_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 491x70 | `gfx/interface/deploy_supply_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 493x57 | `gfx/interface/deploy_upgrades_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 637x38 | `gfx/interface/division_equipment/equipment_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 1024x703 | `gfx/interface/endgame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 480x432 | `gfx/interface/hosting_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 540x140 | `gfx/interface/international_market/market_ui.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 567x617 | `gfx/interface/land_battle_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 492x301 | `gfx/interface/lobby_right_sidepanel_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 856x409 | `gfx/interface/naval_unit_stats_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 360x660 | `gfx/interface/operational_destruction_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 139x74 | `gfx/interface/operatives/upgrade_frame_defense_completed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 1192x704 | `gfx/interface/trait_window/admiral_trait_tree_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 244x52 | `gfx/interface/trait_window/trait_adviser_picked.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.92 | 856x497 | `gfx/interface/unit_stats_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 521x388 | `gfx/interface/army_hq_unit_details_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 610x105 | `gfx/interface/battle_log_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 257x377 | `gfx/interface/menu.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 638x519 | `gfx/interface/military_raids/raids_outcome_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 708x532 | `gfx/interface/naval_battle_report_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 119x66 | `gfx/interface/officer_corp/officer_corp_chief_naval_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 360x660 | `gfx/interface/tac_operation_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.93 | 360x660 | `gfx/interface/trade_interdiction_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.94 | 176x61 | `gfx/interface/2row_container_background.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.94 | 187x150 | `gfx/interface/alpha_stamp.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.94 | 603x354 | `gfx/interface/combat_log_info_bg_overlay.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.94 | 154x65 | `gfx/interface/logistics_overview_resources_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.94 | 500x129 | `gfx/interface/operations/operations_clipboard_top_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.94 | 281x83 | `gfx/interface/prod_naval_equipment_item_large.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.94 | 166x39 | `gfx/interface/trait_window/trait_picked.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.94 | 156x210 | `gfx/leaders/leader_unknown.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.95 | 510x57 | `gfx/interface/logistics_air_equipment_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.95 | 510x98 | `gfx/interface/naval_leader_selection_active_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.95 | 493x166 | `gfx/interface/naviesview/fleet_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.95 | 359x51 | `gfx/interface/operatives/operative_activity_progress_bar_on_operation.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.95 | 188x125 | `gfx/interface/unitcontrol/battleplantools_cohesion_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.95 | 214x125 | `gfx/interface/unitcontrol/hq_proximity_settings_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.96 | 580x88 | `gfx/interface/airview/air_group.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.96 | 521x72 | `gfx/interface/diplo_action_bottom.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.96 | 175x42 | `gfx/interface/div_unit_item_bg_1.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.96 | 346x109 | `gfx/interface/load_save_bottom_screen.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.96 | 514x40 | `gfx/interface/military_deployment_line_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.96 | 279x81 | `gfx/interface/prod_land_equipment_item_large.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.97 | 462x60 | `gfx/interface/idea_entry_bg_4.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.97 | 356x40 | `gfx/interface/logistics_info_equip_variant_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.97 | 511x94 | `gfx/interface/naval_production_line_selected.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.97 | 355x47 | `gfx/interface/naviesview/bg_small_naval_sub_unit_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.97 | 155x212 | `gfx/leaders/leader_marshal_unknown.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.98 | 397x153 | `gfx/event_pictures/news_event_001.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 6.98 | 493x57 | `gfx/interface/deploy_reinforcements_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.98 | 168x70 | `gfx/interface/officer_corp/officer_corp_spirit_bg_bad_clicked.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.98 | 139x74 | `gfx/interface/operatives/upgrade_frame_form_unavailable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.98 | 139x74 | `gfx/interface/operatives/upgrade_frame_naval_unavailable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.99 | 543x49 | `gfx/interface/alerts/theater_alerts_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.99 | 279x40 | `gfx/interface/find_screen_bottom.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.99 | 360x72 | `gfx/interface/outdated_naval_equipment_overlay.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.99 | 265x74 | `gfx/interface/reorganize_wing_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.99 | 565x47 | `gfx/interface/topbar/musicplayer/musicplayer_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 6.99 | 305x55 | `gfx/interface/topbar/musicplayer/musicplayer_bottom_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7 | 105x230 | `gfx/interface/constructions_bg4.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7 | 147x69 | `gfx/interface/equipment_item.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7 | 102x26 | `gfx/interface/generic_box.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7 | 548x96 | `gfx/interface/logistics_win_bottom.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7 | 609x55 | `gfx/interface/reorganize_airwings_bottom.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7 | 244x52 | `gfx/interface/trait_window/trait_adviser_pickable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.01 | 518x40 | `gfx/interface/military_deployment_add_line_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.01 | 513x116 | `gfx/interface/naval_production_item.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.01 | 166x39 | `gfx/interface/trait_window/trait_disabled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.03 | 166x21 | `gfx/interface/prod_progress_bar3_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.03 | 260x53 | `gfx/interface/repair_order_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.03 | 228x42 | `gfx/interface/topbar/musicplayer/playlist_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.04 | 460x36 | `gfx/interface/division_equipment/equipmeny_stats_list_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.04 | 346x64 | `gfx/interface/load_save_bottom.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.04 | 166x39 | `gfx/interface/trait_window/trait_pickable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.05 | 548x48 | `gfx/interface/airview/base_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.05 | 119x66 | `gfx/interface/officer_corp/officer_corp_chief_army_icon.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.06 | 402x54 | `gfx/interface/construction_special_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.06 | 510x57 | `gfx/interface/logistics_equipment_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.06 | 414x37 | `gfx/interface/strategicnavy/naval_region_dominance_header_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.07 | 290x37 | `gfx/interface/strategicair/airwing_prio_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.07 | 290x21 | `gfx/interface/strategicair/wing_pool_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.07 | 156x210 | `gfx/leaders/leader_unknown_female.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 7.08 | 202x41 | `gfx/interface/slider_202.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.09 | 139x74 | `gfx/interface/operatives/upgrade_frame_form_available.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.09 | 273x72 | `gfx/interface/outdated_equipment_overlay.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.14 | 414x37 | `gfx/interface/unitcontrol/expeditionary_force_request_header_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.16 | 402x54 | `gfx/interface/construction_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.16 | 139x74 | `gfx/interface/operatives/upgrade_frame_airforce_unavailable.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.19 | 175x42 | `gfx/interface/div_unit_item_bg_1_noline.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.19 | 10x3 | `gfx/interface/naviesview/h_divider.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.21 | 75x19 | `gfx/interface/theatre_priority_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.22 | 548x423 | `gfx/interface/unit_stats_template_tab_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.23 | 501x21 | `gfx/interface/topbar/musicplayer/disabled_song.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.24 | 105x23 | `gfx/interface/reopen_lobby.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.31 | 130x20 | `gfx/interface/landcombat/division_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.32 | 388x53 | `gfx/interface/request_expeditionaries_total_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.33 | 272x225 | `gfx/interface/parch_bg_adjustable.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 7.36 | 472x41 | `gfx/interface/macrobuild_header_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.38 | 430x41 | `gfx/interface/navalrepairview/repair_queue_title_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.43 | 980x78 | `gfx/interface/deployment_division_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.43 | 510x98 | `gfx/interface/leader_selection_active_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 7.48 | 324x58 | `gfx/interface/generic_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.48 | 510x98 | `gfx/interface/leader_selection_unavailable_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 7.49 | 510x98 | `gfx/interface/leader_selection_unavailable_active_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 7.51 | 368x41 | `gfx/interface/navalrepairview/ship_name_title_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.52 | 689x43 | `gfx/interface/construction_header_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.55 | 245x58 | `gfx/interface/generic_header_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.55 | 435x62 | `gfx/interface/strategicnavy/naval_region_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.6 | 637x110 | `gfx/interface/army_hq_header_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.6 | 574x100 | `gfx/interface/naval_headquarters/naval_headquarters_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.62 | 632x41 | `gfx/interface/header_wide_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.63 | 505x101 | `gfx/interface/frontend_task_force_composition_editor_upper_bar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.64 | 594x121 | `gfx/interface/topbar/musicplayer/musicplayer_header_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.68 | 436x93 | `gfx/interface/header_naval_terrain.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.72 | 905x68 | `gfx/interface/player_lobby_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.77 | 87x19 | `gfx/interface/occupation/compliance_bar_state_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.78 | 191x20 | `gfx/interface/strategicnavy/progress_frame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 7.96 | 573x57 | `gfx/interface/factions/ui/factions_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 7.98 | 529x40 | `gfx/interface/occupation/select_law_header_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.03 | 855x64 | `gfx/interface/diplo_goal_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 8.07 | 493x49 | `gfx/interface/task_force_comp_add_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.09 | 507x32 | `gfx/interface/occupation/select_law_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 8.11 | 777x83 | `gfx/interface/add_national_goal_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 8.11 | 248x47 | `gfx/interface/strategicair/bg_weather_heavy_rain_night.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.12 | 454x45 | `gfx/interface/occupation/occupation_law_select_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.14 | 516x87 | `gfx/interface/crypto/country_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.15 | 464x211 | `gfx/interface/bookmark_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.15 | 319x49 | `gfx/interface/conference_action_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.18 | 306x53 | `gfx/interface/military_raids/raids_header_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.18 | 285x49 | `gfx/interface/naval_losses_ship_bg2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.18 | 355x47 | `gfx/interface/naviesview/task_force_comp_small_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.18 | 1358x222 | `gfx/interface/operations/operation_complete_stamp.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.18 | 493x49 | `gfx/interface/task_force_comp_unit_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.19 | 33x33 | `gfx/interface/abilitylist/ability_cooldown_bg_full.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.23 | 248x47 | `gfx/interface/strategicair/bg_weather_light_rain_night.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.26 | 369x34 | `gfx/interface/save_load_file_disconnected_3frames.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 8.27 | 248x47 | `gfx/interface/strategicair/bg_weather_light_snow_night.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.28 | 510x98 | `gfx/interface/factions/ui/leader_selection_active_entry_bg_faction.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.3 | 33x33 | `gfx/interface/abilitylist/ability_active_bg_full.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.31 | 326x54 | `gfx/interface/armyoverview_naval_tab.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.32 | 530x46 | `gfx/interface/factions/ui/faction_manpower_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.34 | 313x46 | `gfx/interface/naval_losses_return_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.35 | 256x20 | `gfx/interface/strategicair/air_progress_frame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.36 | 326x54 | `gfx/interface/armyoverview_army_tab.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.41 | 248x47 | `gfx/interface/strategicair/bg_weather_heavy_snow_night.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.43 | 326x54 | `gfx/interface/armyoverview_air_tab.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.43 | 433x45 | `gfx/interface/unitcontrol/army_hq_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.44 | 231x48 | `gfx/interface/hotjoin_player_request_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.46 | 185x20 | `gfx/interface/land_battle_progress_frame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.47 | 231x48 | `gfx/interface/hotjoinrequest_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.49 | 248x47 | `gfx/interface/strategicair/bg_weather_none_night.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.63 | 212x17 | `gfx/interface/government_in_exile/legitimacy_progress_bar_long.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.69 | 1152x40 | `gfx/interface/zin/super_events/button.dds` | `ui/reskin/ui-buttons-neutral.png` | `super_events_manifest.json` |
|  |  | 8.7 | 404x42 | `gfx/interface/slider_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.74 | 128x128 | `gfx/minimap/ping_circle.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.84 | 519x23 | `gfx/interface/mapmode/mapmode_configure_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 8.84 | 500x74 | `gfx/interface/operations/reward_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.95 | 511x44 | `gfx/interface/category_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 8.99 | 483x44 | `gfx/interface/factions/goal_group_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.01 | 530x42 | `gfx/interface/operatives/agency_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.02 | 228x33 | `gfx/interface/naval_losses_header_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.08 | 752x40 | `gfx/interface/operations/bottom_start.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.1 | 16x16 | `gfx/interface/placeholder_bordered.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.11 | 181x16 | `gfx/interface/autonomy/subject_progress_bar_long.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.14 | 525x42 | `gfx/interface/header2.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.19 | 530x42 | `gfx/interface/factions/ui/faction_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.2 | 411x27 | `gfx/interface/combat_header.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.29 | 530x42 | `gfx/interface/factions/ui/faction_doctrine_sharing_header.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.32 | 93x16 | `gfx/interface/autonomy/subject_progress_bar.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.39 | 140x4 | `gfx/interface/surrender_progress.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.41 | 1196x35 | `gfx/interface/theater/assign_group_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 9.42 | 153x40 | `gfx/interface/operations/phase_title_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.46 | 1034x207 | `gfx/interface/special_project/sp_facility_card_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 9.52 | 1204x39 | `gfx/interface/theater/theatre_dropdown_bottom.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 9.52 | 190x27 | `gfx/interface/tiles/tiled_progress_bar_color.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.54 | 118x63 | `gfx/interface/prod_progress_bar2_yellow.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.59 | 1204x33 | `gfx/interface/theater/theatre_dropdown_middle.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 9.75 | 1680x92 | `gfx/interface/factions/ui/select_faction_goal_button.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 9.75 | 510x98 | `gfx/interface/marshal_selection_active_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.78 | 128x128 | `gfx/minimap/worldmap_ping_circle.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.88 | 276x97 | `gfx/interface/country_selection_minor_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 9.97 | 159x26 | `gfx/interface/deploy_priority_title_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10 | 221x45 | `gfx/interface/factions/ui/faction_sp_background_tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 10.07 | 124x26 | `gfx/interface/generic_box_125.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.07 | 401x41 | `gfx/interface/navalrepairview/repair_queue_taskforce_bg_long.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.16 | 493x42 | `gfx/interface/naviesview/task_force_actions_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.17 | 387x40 | `gfx/interface/unitcontrol/expeditionary_force_country_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.22 | 449x40 | `gfx/interface/diplo_response_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 10.34 | 353x41 | `gfx/interface/navalrepairview/repair_queue_taskforce_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.38 | 484x29 | `gfx/interface/strategicair/strategicair_warehouse_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.4 | 88x26 | `gfx/interface/generic_box_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.41 | 102x27 | `gfx/interface/generic_w_box.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.48 | 266x25 | `gfx/interface/group_name_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.6 | 417x29 | `gfx/interface/generic_bg_417.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.7 | 1080x150 | `gfx/interface/naval_headquarters/naval_hq_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.74 | 457x29 | `gfx/interface/input_long.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.8 | 153x36 | `gfx/interface/tradeview/trade_import_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 10.93 | 510x98 | `gfx/interface/marshal_captured_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.01 | 269x50 | `gfx/interface/core_owner_placeholder.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.02 | 104x14 | `gfx/interface/occupation/resistance_bar_medium.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 11.02 | 244x37 | `gfx/interface/slider_small_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.04 | 997x27 | `gfx/interface/strategicair/base_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.05 | 993x37 | `gfx/interface/naviesview/bg_task_force_composition_editor_menubar.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.07 | 218x64 | `gfx/interface/resources_placeholder.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.1 | 764x82 | `gfx/interface/doctrines/window/doctrine_decor_naval.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 11.22 | 325x27 | `gfx/interface/generic_text_bg_325.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.25 | 378x151 | `gfx/interface/intel_ledger/intel_ledger_linechart.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.25 | 156x210 | `gfx/interface/operatives/operative_portrait_mask.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.29 | 283x30 | `gfx/interface/naval_losses_battle_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.3 | 335x35 | `gfx/interface/deploy_port_fleet_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.3 | 190x27 | `gfx/interface/edittextbox_bg1.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.31 | 283x30 | `gfx/interface/naval_losses_battle_bg2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.33 | 228x14 | `gfx/interface/crypto/decryption_bar.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 11.37 | 510x210 | `gfx/interface/divisiondesigner/bg_3d_air.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.37 | 225x151 | `gfx/interface/strategicair/details_linechart_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.38 | 125x27 | `gfx/interface/generic_w_box_125.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.43 | 300x274 | `gfx/interface/country_selection_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.43 | 190x190 | `gfx/interface/tiles/tiled_paper_w_frame_one_border_2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.48 | 258x27 | `gfx/interface/generic_text_bg_258.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.51 | 764x82 | `gfx/interface/doctrines/window/doctrine_decor_air.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 11.54 | 100x44 | `gfx/interface/factions/faction_tabs_icon_intelligence.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 11.59 | 764x82 | `gfx/interface/doctrines/window/doctrine_decor_special_forces.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 11.6 | 764x82 | `gfx/interface/doctrines/window/doctrine_decor_land.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 11.63 | 283x30 | `gfx/interface/naval_losses_battle_bg3.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.66 | 108x33 | `gfx/interface/deploy_priority_equipment_meter_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.71 | 64x64 | `gfx/interface/placeholder_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.83 | 510x98 | `gfx/interface/leader_selection_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.89 | 228x14 | `gfx/interface/crypto/decryption_bar_done.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 11.89 | 335x69 | `gfx/interface/officer_corp/officer_corp_spirit_bg_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.97 | 190x190 | `gfx/interface/tiles/tiled_paper_w_frame_one_border.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 11.99 | 150x45 | `gfx/interface/operatives/upgrade_icon_place_holder.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.04 | 335x69 | `gfx/interface/officer_corp/officer_corp_spirit_bg_strip_bad.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.05 | 88x27 | `gfx/interface/generic_text_bg_88.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.07 | 154x27 | `gfx/interface/generic_text_bg_154.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.11 | 168x70 | `gfx/interface/officer_corp/officer_corp_spirit_bg_bad_enabled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.11 | 287x241 | `gfx/interface/parch_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.15 | 510x210 | `gfx/interface/divisiondesigner/bg_3d_sea.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.16 | 203x27 | `gfx/interface/generic_text_bg_203.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.16 | 608x77 | `gfx/interface/military_raids/terrains/raids_terrain_plains.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.17 | 108x27 | `gfx/interface/generic_text_bg_108.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.18 | 248x47 | `gfx/interface/strategicair/bg_weather_light_snow.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.19 | 309x47 | `gfx/interface/mapicons/mapicon_building_airbase_large.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.19 | 168x70 | `gfx/interface/officer_corp/officer_corp_spirit_bg_clicked.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.19 | 553x207 | `gfx/interface/ship_history_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.21 | 510x210 | `gfx/interface/divisiondesigner/bg_3d_land.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.21 | 553x207 | `gfx/interface/ship_history_bg_short.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.24 | 156x210 | `gfx/leaders/GER/portrait_GER_oswald_lutz.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.26 | 248x47 | `gfx/interface/strategicair/bg_weather_light_rain.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.26 | 413x70 | `gfx/interface/terrains/terrain_placeholder.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.31 | 139x74 | `gfx/interface/operatives/upgrade_frame_1_completed.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.33 | 612x364 | `gfx/interface/factions/ui/faction_identity_background_pop_up_generic.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.34 | 248x47 | `gfx/interface/strategicair/bg_weather_heavy_rain.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.34 | 248x47 | `gfx/interface/strategicair/bg_weather_heavy_snow.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.36 | 150x45 | `gfx/interface/operatives/upgrade_icon_place_holder2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.38 | 248x47 | `gfx/interface/strategicair/bg_weather_none.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.41 | 510x98 | `gfx/interface/marshal_selection_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.44 | 510x98 | `gfx/interface/naval_leader_selection_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.45 | 168x70 | `gfx/interface/officer_corp/officer_corp_spirit_bg_enabled.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 12.56 | 3168x89 | `gfx/interface/techtree/technology_special_project_naval_researching_anim_strip.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 12.62 | 486x88 | `gfx/interface/factions/ui/faction_goal_slot.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.69 | 520x42 | `gfx/interface/intel_ledger/tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 12.84 | 924x75 | `gfx/interface/idea_entry_bg_3.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 13.04 | 299x30 | `gfx/interface/custom_difficulty_slider_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 13.1 | 80x21 | `gfx/interface/priority_strip.dds` | `ui/reskin/ui-buttons-neutral.png` | `reskin_manifest.json` |
|  |  | 13.28 | 212x68 | `gfx/interface/factions/ui/faction_tab_button.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 13.42 | 100x44 | `gfx/interface/factions/faction_tabs_icon_goals.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 13.54 | 1542x47 | `gfx/interface/strategicair/strategicair_mission_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 13.93 | 816x87 | `gfx/interface/operations/operation_complete_list_stamp.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 14.06 | 1008x71 | `gfx/interface/lendlease_small_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 14.15 | 166x14 | `gfx/interface/occupation/collaboration_bar_large.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 14.27 | 476x83 | `gfx/interface/officer_corp/spirit_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 14.29 | 476x83 | `gfx/interface/officer_corp/spirit_entry_bad_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 15.64 | 59x14 | `gfx/interface/occupation/compliance_bar_tiny.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 15.72 | 904x44 | `gfx/interface/peace_conference/pop_up_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 15.89 | 1525x77 | `gfx/interface/theater/theater_group_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 15.93 | 271x37 | `gfx/interface/crypto/decryption_bar_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 16.05 | 684x28 | `gfx/interface/diplo_actions_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 16.12 | 178x31 | `gfx/interface/occupation/collaboration_bar_large_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 16.21 | 1040x100 | `gfx/interface/military_industrial_organization/mio_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 16.29 | 1827x104 | `gfx/interface/techtree/researching_special_projects_big_anim_strip.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 16.36 | 1800x130 | `gfx/interface/doctrines/UI/grand_doctrine_frame.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 16.36 | 1200x33 | `gfx/interface/navalrepairview/repair_queue_dockyard_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 16.44 | 624x84 | `gfx/interface/peace_conference/pc_victory_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 16.49 | 256x30 | `gfx/interface/factions/ui/faction_manifest_progress_bar_frame.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 16.62 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_ships_naval.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 16.73 | 579x26 | `gfx/interface/warscore_progressbar_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 16.83 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_fighter_air.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 16.83 | 974x55 | `gfx/interface/spy_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 16.95 | 1000x100 | `gfx/interface/international_market/naval_equipment_market_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 16.99 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_submarine_naval.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.13 | 1000x100 | `gfx/interface/international_market/land_equipment_market_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 17.13 | 1512x45 | `gfx/interface/occupation/occupation_garrison_select_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 17.17 | 2988x69 | `gfx/interface/techtree/tech_naval_currently_researching_anim_strip.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.35 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_screens_naval.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.39 | 916x80 | `gfx/interface/naval_equipment_item_large.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 17.41 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_heavy_air.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.45 | 916x80 | `gfx/interface/equipment_item_large_02.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 17.52 | 352x47 | `gfx/interface/officer_corp/officer_corp_spirit_plaque_strip_177x47.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 17.55 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_medium_air.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.77 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_operations_land.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.79 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_armored_land.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.82 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_carriers_naval.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.83 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_infantry_land.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.88 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_special_forces.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.88 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_striker_air.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 17.99 | 2880x108 | `gfx/interface/sub/main/subscription_widget.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 18.06 | 900x101 | `gfx/interface/aces_view_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 18.08 | 324x24 | `gfx/interface/unitcontrol/unit_list_header_placeholder.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 18.2 | 516x42 | `gfx/interface/intel_ledger/intel_tab_large.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 18.21 | 462x74 | `gfx/interface/idea_entry_bg_2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 18.23 | 520x100 | `gfx/interface/international_market/Add_equipment_to_markete.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 18.29 | 520x100 | `gfx/interface/international_market/Access_&_buy_equipment.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 18.41 | 100x44 | `gfx/interface/factions/faction_tabs_icon_industry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 18.48 | 200x100 | `gfx/interface/factions/faction_logos/faction_logo_generic_democratic.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 18.68 | 212x83 | `gfx/interface/doctrines/window/doctrine_milestone_artillery_land.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 18.8 | 32x16 | `gfx/interface/placeholder_bordered2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 18.84 | 948x110 | `gfx/interface/doctrines/UI/subdoctrine_button_and_text_frame.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 19.31 | 304x120 | `gfx/interface/topbar/musicplayer/classic_album_art.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 19.36 | 726x44 | `gfx/interface/operatives/operative_activity_captured_alert.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 19.83 | 200x31 | `gfx/interface/occupation/compliance_bar_large_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 19.86 | 1038x89 | `gfx/interface/operations/operations_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 19.95 | 200x39 | `gfx/interface/focusview/filter/find_editbox.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 20.05 | 182x61 | `gfx/interface/idea_country_tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 20.56 | 1770x94 | `gfx/interface/tactics_list_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 20.72 | 1593x41 | `gfx/interface/war_participant_entry.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 20.83 | 765x40 | `gfx/interface/strategicair/wing_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 21.18 | 524x53 | `gfx/interface/operatives/operations_tab_large.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 21.41 | 2008x59 | `gfx/interface/overview_top_strip_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 21.6 | 145x37 | `gfx/interface/slider_small_focus_bg.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 21.78 | 1647x84 | `gfx/interface/techtree/researching_anim_strip.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 22.4 | 1566x59 | `gfx/interface/overview_top_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 22.49 | 1533x108 | `gfx/interface/naval_production_item_slots_strip.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 22.69 | 668x80 | `gfx/interface/equipment_item_large.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 22.91 | 900x80 | `gfx/interface/divisiondesigner/bg_tech_wide.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 23.52 | 26x7 | `gfx/interface/div_subunit_item_progress_bar_fill.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 23.63 | 512x61 | `gfx/interface/techtree/techtree_airdoctrine_tab_large.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 23.68 | 978x38 | `gfx/interface/send_units_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 23.75 | 512x61 | `gfx/interface/techtree/techtree_landdoctrine_tab_large.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 23.89 | 512x61 | `gfx/interface/techtree/techtree_specialforcesdoctrine_tab_large.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 23.92 | 512x61 | `gfx/interface/techtree/techtree_navaldoctrine_tab_large.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 25.04 | 940x54 | `gfx/interface/mission_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 25.06 | 28x28 | `gfx/minimap/focus_minimap_border.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 25.58 | 100x44 | `gfx/interface/factions/faction_tabs_icon_reaserch.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 26.28 | 624x54 | `gfx/interface/load_save_entry2.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 26.43 | 178x61 | `gfx/interface/idea_military_tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 26.92 | 178x61 | `gfx/interface/idea_technology_tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 26.97 | 178x61 | `gfx/interface/idea_espionage_tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 27.19 | 594x54 | `gfx/interface/load_save_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 27.27 | 178x61 | `gfx/interface/idea_political_tab.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 27.45 | 304x120 | `gfx/interface/topbar/musicplayer/base_game_album_art.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 27.9 | 260x60 | `gfx/interface/intel_ledger/tab_small.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 29.96 | 210x37 | `gfx/interface/tab_small_110.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 30.82 | 800x704 | `gfx/interface/doctrines/window/track_frame.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 31.68 | 309x26 | `gfx/interface/channel_select.dds` | `ui/reskin/ui-chrome-neutral.png` | `reskin_manifest.json` |
|  |  | 33.04 | 100x44 | `gfx/interface/factions/faction_tabs_icon_armed_forces.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 33.19 | 100x44 | `gfx/interface/factions/faction_tabs_icon_rules.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 34.03 | 1096x48 | `gfx/interface/airview/wing_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 34.75 | 986x47 | `gfx/interface/naval_unit_ship_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 35.66 | 182x61 | `gfx/interface/techtree/techtree_engineering_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 35.74 | 182x61 | `gfx/interface/techtree/techtree_landdoctrine_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 35.75 | 182x61 | `gfx/interface/techtree/techtree_navaldoctrine_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 35.8 | 182x61 | `gfx/interface/techtree/techtree_industry_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.01 | 182x61 | `gfx/interface/techtree/techtree_infantry_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.19 | 182x61 | `gfx/interface/techtree/techtree_air_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.34 | 182x61 | `gfx/interface/techtree/techtree_naval_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.34 | 182x61 | `gfx/interface/techtree/techtree_special_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.37 | 182x61 | `gfx/interface/techtree/techtree_airdoctrine_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.39 | 182x61 | `gfx/interface/techtree/techtree_support_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.52 | 182x61 | `gfx/interface/techtree/techtree_tank_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.84 | 182x61 | `gfx/interface/techtree/techtree_naval_support_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 36.88 | 182x61 | `gfx/interface/techtree/techtree_artillery_tab.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 37.48 | 1944x45 | `gfx/interface/tradeview/country_trade_entry_bg_wide.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 38.08 | 123x3 | `gfx/interface/naviesview/fuel_sustain_icons.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 38.5 | 1533x45 | `gfx/interface/tradeview/country_trade_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 38.68 | 594x39 | `gfx/interface/theatre_selection_background.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 39.1 | 1204x29 | `gfx/interface/peace_conference/conference_action_entry_bg.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 39.14 | 1281x45 | `gfx/interface/air_base_wing_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 40.79 | 1020x43 | `gfx/interface/division_3d_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 41.33 | 182x55 | `gfx/interface/techtree/techtree_tabs.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 41.44 | 449x41 | `gfx/interface/world_tension_entry.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 42.56 | 510x43 | `gfx/interface/division_3d_entry_half_width.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 42.6 | 114x38 | `gfx/interface/factions/ui/faction_theaters_tabs.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 42.9 | 94x54 | `gfx/interface/occupation/occupation_compliance_tab_button.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 42.95 | 94x51 | `gfx/interface/waroverview_tabs.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 43.02 | 94x54 | `gfx/interface/occupation/occupation_resistance_tab_button.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 43.71 | 94x51 | `gfx/interface/waroverview_tabs_all.dds` | `ui/reskin/ui-chrome-chancery.png` | `reskin_manifest.json` |
|  |  | 44.85 | 184x47 | `gfx/interface/unitcontrol/theatre_selection_frame.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 45.26 | 903x43 | `gfx/interface/theater/theatre_naval_control_panel.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 48.87 | 246x34 | `gfx/interface/reassign_all_active.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 49.13 | 298x34 | `gfx/interface/country_filter_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 49.21 | 246x34 | `gfx/interface/diplo_filter_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 49.89 | 444x24 | `gfx/interface/generic_entry_bg_small.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 50.37 | 610x24 | `gfx/interface/mapicons/mapicon_naval_mission_ship_entry.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 53.51 | 516x42 | `gfx/interface/tab_large.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 54.04 | 540x140 | `gfx/interface/zin/windows/great_fair_panel.dds` | `ui/windows/great_fair_panel.png` | `windows_manifest.json` |
|  |  | 54.95 | 531x41 | `gfx/interface/current_wars_entry.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 56.66 | 246x34 | `gfx/interface/diplomacy_wargoal_entry.dds` | `ui/reskin/ui-chrome-chronicle.png` | `reskin_manifest.json` |
|  |  | 57.94 | 48x48 | `gfx/interface/tiles/tiled_insignia_window.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 62.89 | 1944x30 | `gfx/interface/matchmaking_browser_list_item_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |
|  |  | 65.11 | 780x33 | `gfx/interface/unitcontrol/unit_entry_bg.dds` | `ui/reskin/ui-chrome-banner-hall.png` | `reskin_manifest.json` |

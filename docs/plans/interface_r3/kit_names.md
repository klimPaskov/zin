# The interface kit: piece names (lead, 15 November 2026)

Status: binding names for the three interface lanes, set by the lead so that windows can be wired before the kit's art exists. The interface round 3 lane owns the kit (its module, its data file, its art and `kit.md` with the nine-slice borders, faces and colours); the court lane and the economy lane only consume these names. Until a piece's art is installed, its sprite points at the nearest texture the mod already ships, so a window wired today takes the kit's look when the art lands, with no change to the window.

The look is the approved event window composition (`k156_event_window_C_1600.png` in the lead's notes folder): a carved walnut frame with gilded corner ornament, a navy title plate, vellum with dark ink for reading, navy tablets for controls that turn amber on hover and crimson when selected.

| Sprite | Piece | Fit | States (frames) |
| --- | --- | --- | --- |
| `GFX_zin_kit_frame` | window frame, carved walnut, corner ornament | nine-slice | 1 |
| `GFX_zin_kit_title` | title plate | three-slice | 1 |
| `GFX_zin_kit_vellum` | reading ground, dark ink on it | nine-slice | 1 |
| `GFX_zin_kit_band` | section heading band | three-slice | 1 |
| `GFX_zin_kit_tablet` | button and option tablet | three-slice | normal, hover, selected, disabled |
| `GFX_zin_kit_tablet_small` | small tablet (pips, toggles, steppers) | three-slice | normal, hover, selected, disabled |
| `GFX_zin_kit_tab` | tab | three-slice | normal, hover, selected, disabled |
| `GFX_zin_kit_tab_engine` | tab for tab rows whose frame the engine sets itself (frame 1 is the open tab) | nine-slice | open, closed |
| `GFX_zin_kit_row` | list row ground | three-slice | normal, hover, selected |
| `GFX_zin_kit_well` | value well and picture recess | nine-slice | 1 |
| `GFX_zin_kit_slot` | square slot for an icon or a seat | exact | empty, filled, selected |
| `GFX_zin_kit_scroll_track`, `GFX_zin_kit_scroll_thumb` | scrollbar | three-slice | 1 |
| `GFX_zin_kit_check` | checkbox | exact | off, on |
| `GFX_zin_kit_close` | close button | exact | normal, hover |
| `GFX_zin_kit_bar_ground`, `GFX_zin_kit_bar_fill` | progress bar | three-slice | 1 |
| `GFX_zin_kit_tooltip` | tooltip frame | nine-slice | 1 |
| `GFX_zin_kit_rule` | thin gilded rule | three-slice | 1 |

Text on each ground (colour tokens of the mod's text palette; the kit lane confirms the exact codes in `kit.md`): dark ink on vellum; pale linen on navy tablets, tabs, rows and bands; gold for a title on the title plate only. Labels at least the 18 px face with capitals of 11 px, values one step larger, headings and titles larger again.

A lane that needs a piece not in this table asks the kit lane for it and the lead adds the row here; no lane makes a private copy of a kit piece.

## Old sprites still on screen (build 13, 16 November 2026)

The build 13 captures show three button styles side by side: the kit tablet, the old gold rope (base game sprites the earlier reskin redrew in the Banner Hall look) and grey steel (base game sprites nobody redrew). The tables list every chrome sprite and scrollbar the two lanes' windows still draw that is not a kit piece, from the files of build 13, with the kit piece that replaces it. Icons, portraits, flags, strips and glows are left out: they are pictures, not chrome.

How to put a kit piece in place of one:
- A button or a checkbox: its `quadTextureSprite` (or `spriteType`) becomes the kit piece. A nine-slice tablet takes the button's `size`. A button with an exact size (close, check, the arrows) keeps the kit piece's own size.
- A ground drawn by an iconType: an iconType takes no `size` (build 12 refused it), so use a sized copy of the kit piece, as the economy lane's `GFX_econ_<piece>_<w>x<h>` and the focus window's `GFX_zin_focus_find_bg` do, or draw the ground as a container's `background`, which takes the container's size.
- A scrollbar: `verticalScrollbar = "zin_kit_vertical_slider"`, `horizontalScrollbar = "zin_kit_horizontal_slider"`.
- The kit piece named is the default by the sprite's role; where a ground holds reading text use the vellum, where it holds a list or a field use the well, and where it heads a section use the band.

The stud marks every 70 to 100 px along the list fields (build 13 review, fault 6) are `GFX_tiled_window2_1b_border`: the old reskin's Banner Hall window cell, whose edge carries rivets that repeat as the engine tiles the edge. It is in both lanes' lists below; the kit well has no studs.
### The court lane (6 windows)

| Old sprite | Uses | Where (file:line) | Kit piece |
| --- | --- | --- | --- |
| `bottom_horizontal_slider` | 1 | countryintelligenceagencyview:1003 | zin_kit_horizontal_slider |
| `GFX_add_national_goal_button` | 1 | countrypoliticsview:516 | GFX_zin_kit_tablet |
| `GFX_add_pol_idea_button` | 3 | countrypoliticsview:1038, countrypoliticsview:1060, countryofficercorpview:40 | GFX_zin_kit_tablet |
| `GFX_agency_branch_upgrade_button` | 1 | countryintelligenceagencyview:724 | GFX_zin_kit_tablet |
| `GFX_agency_branch_upgrade_entry_bg` | 1 | countryintelligenceagencyview:982 | GFX_zin_kit_row |
| `GFX_agency_branch_upgrades_popup_bg` | 1 | countryintelligenceagencyview:912 | GFX_zin_kit_well |
| `GFX_army_hq_button` | 1 | countryofficercorpview:490 | GFX_zin_kit_tablet |
| `GFX_army_hq_template_bg` | 1 | countryofficercorpview:2528 | GFX_zin_kit_well |
| `GFX_autonomy_level_button` | 1 | countrypoliticsview:436 | GFX_zin_kit_tablet |
| `GFX_build_slot_bg` | 1 | countryfactionview:2428 | GFX_zin_kit_well |
| `GFX_button_123x34` | 5 | countryfactionview:2305, countryfactionview:2318, countryfactionview:2363, countryfactionview:2375, ... | GFX_zin_kit_tablet |
| `GFX_button_148x34` | 4 | countryfactionview:3054, countryfactionview:3062, countryfactionview:3141, countryofficercorpview:16 | GFX_zin_kit_tablet |
| `GFX_button_221x34` | 6 | countryintelligenceagencyview:868, countryfactionview:550, countryfactionview:857, countryfactionview:1077, ... | GFX_zin_kit_tablet |
| `GFX_captured_commanders_button` | 1 | countryofficercorpview:518 | GFX_zin_kit_tablet |
| `GFX_category_header` | 6 | countrypoliticsview:850, countryfactionview:1275, countryfactionview:1664, countryfactionview:1795, ... | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_category_header_bg` | 1 | countrydecisionview:115 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_checkbox_small_red` | 1 | countryfactionview:2715 | GFX_zin_kit_check |
| `GFX_checkbox_small4` | 2 | countrydecisionview:518, countrydecisionview:620 | GFX_zin_kit_check |
| `GFX_closebutton` | 10 | countrypoliticsview:967, countrypoliticsview:1330, countrypoliticsview:1515, countrypoliticsview:1850, ... | GFX_zin_kit_close |
| `GFX_collaboration_bar_large_bg` | 1 | countrypoliticsview:1595 | GFX_zin_kit_well |
| `GFX_collaboration_entry_bg` | 1 | countrypoliticsview:1544 | GFX_zin_kit_row |
| `GFX_create_agency_bg` | 1 | countryintelligenceagencyview:195 | GFX_zin_kit_well |
| `GFX_crypto_bar_bg` | 1 | countryintelligenceagencyview:1395 | GFX_zin_kit_well |
| `GFX_crypto_decryption_start_stop_button` | 1 | countryintelligenceagencyview:1423 | GFX_zin_kit_tablet |
| `GFX_crypto_header` | 2 | countryintelligenceagencyview:522, countryintelligenceagencyview:600 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_cryptology_country_entry_bg` | 1 | countryintelligenceagencyview:1343 | GFX_zin_kit_row |
| `GFX_cryptology_country_entry_selected_bg` | 1 | countryintelligenceagencyview:1349 | GFX_zin_kit_row |
| `GFX_decision_item_bg` | 4 | countrydecisionview:452, countrydecisionview:541, countrydecisionview:644, countrydecisionview:748 | GFX_zin_kit_well |
| `GFX_decrypt_active_bg` | 1 | countryintelligenceagencyview:1452 | GFX_zin_kit_well |
| `GFX_decrypt_button_bg` | 1 | countryintelligenceagencyview:1375 | GFX_zin_kit_tablet |
| `GFX_delete_template_button` | 2 | countryfactionview:2501, countryofficercorpview:2612 | GFX_zin_kit_tablet |
| `GFX_diplo_action_request_forces_bg` | 2 | countryfactionview:2204, countryfactionview:2336 | GFX_zin_kit_well |
| `GFX_dismantle_faction_button` | 2 | countrypoliticsview:281, countryfactionview:88 | GFX_zin_kit_tablet |
| `GFX_division_designer_button` | 1 | countryofficercorpview:2661 | GFX_zin_kit_tablet |
| `GFX_doctrines_officer_corps_button_air` | 1 | countryofficercorpview:1033 | GFX_zin_kit_tablet |
| `GFX_doctrines_officer_corps_button_land` | 1 | countryofficercorpview:676 | GFX_zin_kit_tablet |
| `GFX_doctrines_officer_corps_button_naval` | 1 | countryofficercorpview:855 | GFX_zin_kit_tablet |
| `GFX_doctrines_officer_corps_button_special_forces` | 1 | countryofficercorpview:1144 | GFX_zin_kit_tablet |
| `GFX_event_header_bg` | 1 | countrydecisionview:261 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_event_item_bg` | 1 | countrydecisionview:398 | GFX_zin_kit_well |
| `GFX_faction_edit_rule_button` | 1 | countryfactionview:1282 | GFX_zin_kit_tablet |
| `GFX_faction_goals_bg` | 1 | countryfactionview:349 | GFX_zin_kit_well |
| `GFX_faction_header` | 10 | countryfactionview:323, countryfactionview:470, countryfactionview:541, countryfactionview:600, ... | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_faction_influence_pie_chart_frame` | 1 | countryfactionview:201 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_faction_leader_frame` | 3 | countryfactionview:2187, countryfactionview:2999, countryfactionview:3148 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_faction_manpower_header` | 1 | countryfactionview:790 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_faction_sp_background_tab` | 1 | countryfactionview:661 | GFX_zin_kit_tab (GFX_zin_kit_tab_engine where the engine sets the frame) |
| `GFX_faction_sp_facility_card_bg` | 1 | countryfactionview:2412 | GFX_zin_kit_well |
| `GFX_faction_tab_button` | 5 | countryfactionview:1158, countryfactionview:1176, countryfactionview:1194, countryfactionview:1218, ... | GFX_zin_kit_tab (GFX_zin_kit_tab_engine where the engine sets the frame) |
| `GFX_factions_button` | 2 | countrypoliticsview:218, countrypoliticsview:293 | GFX_zin_kit_tablet |
| `GFX_factions_button_collect_extra_long` | 1 | countryfactionview:815 | GFX_zin_kit_tablet |
| `GFX_generic_checkbox` | 3 | countryintelligenceagencyview:529, countryfactionview:1751, countryfactionview:1773 | GFX_zin_kit_check |
| `GFX_generic_checkbox3_orange` | 1 | countryfactionview:2941 | GFX_zin_kit_check |
| `GFX_goal_group_header` | 1 | countryfactionview:1971 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_government_in_exile_entry_bg` | 1 | countrypoliticsview:1623 | GFX_zin_kit_row |
| `GFX_government_in_exile_reinstate_button_bg` | 1 | countrypoliticsview:1776 | GFX_zin_kit_tablet |
| `GFX_group_add_leader_bg` | 8 | countryfactionview:2551, countryfactionview:2765, countryfactionview:2772, countryofficercorpview:83, ... | GFX_zin_kit_well |
| `GFX_group_name_bg` | 1 | countryintelligenceagencyview:827 | GFX_zin_kit_well |
| `GFX_header_bg` | 9 | countrypoliticsview:25, countrypoliticsview:1322, countrypoliticsview:1507, countrypoliticsview:1842, ... | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_hq_badge_bg` | 1 | countryofficercorpview:499 | GFX_zin_kit_well |
| `GFX_idea_entry_bg_2` | 2 | countryfactionview:1584, countryofficercorpview:2450 | GFX_zin_kit_row |
| `GFX_idea_entry_bg_3` | 1 | countrypoliticsview:1156 | GFX_zin_kit_row |
| `GFX_idea_group_header` | 1 | countrypoliticsview:987 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_intel_header_bg` | 2 | countryintelligenceagencyview:269, countryintelligenceagencyview:325 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_intelligence_agency_header` | 1 | countryintelligenceagencyview:74 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_intelligence_agency_logo_bg` | 1 | countryintelligenceagencyview:80 | GFX_zin_kit_well |
| `GFX_land_battle_leader_skill_bg` | 1 | countryfactionview:2799 | GFX_zin_kit_well |
| `GFX_leading_pol_party_bg` | 1 | countrypoliticsview:1240 | GFX_zin_kit_well |
| `GFX_mini_bg` | 2 | countrypoliticsview:394, countryfactionview:2088 | GFX_zin_kit_well |
| `GFX_mini_tooltip` | 2 | countryfactionview:1268, countryfactionview:1387 | GFX_zin_kit_vellum |
| `GFX_network_strength_bg` | 1 | countryintelligenceagencyview:1282 | GFX_zin_kit_well |
| `GFX_nf_close_button` | 5 | countrypoliticsview:568, countrypoliticsview:576, countryintelligenceagencyview:211, countryintelligenceagencyview:439, ... | GFX_zin_kit_tablet |
| `GFX_occupation_policy_button` | 1 | countrypoliticsview:1982 | GFX_zin_kit_tablet |
| `GFX_occupation_policy_button_selected` | 4 | countrypoliticsview:463, countrypoliticsview:1408, countrypoliticsview:1436, countrypoliticsview:1989 | GFX_zin_kit_tablet |
| `GFX_officer_corp_army_hq_bg` | 1 | countryofficercorpview:478 | GFX_zin_kit_well |
| `GFX_operation_entry_bg` | 1 | countryintelligenceagencyview:1174 | GFX_zin_kit_row |
| `GFX_operations_tab_large` | 2 | countryintelligenceagencyview:696, countryintelligenceagencyview:706 | GFX_zin_kit_tab (GFX_zin_kit_tab_engine where the engine sets the frame) |
| `GFX_operatives_bg` | 1 | countryintelligenceagencyview:340 | GFX_zin_kit_well |
| `GFX_operatives_required_bg` | 2 | countryintelligenceagencyview:1226, countryintelligenceagencyview:1263 | GFX_zin_kit_well |
| `GFX_placeholder_bordered` | 23 | countrypoliticsview:371, countrypoliticsview:1080, countrypoliticsview:1162, countryfactionview:1590, ... | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_pol_goal_progress_frame` | 1 | countrypoliticsview:603 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_pol_leader_frame` | 1 | countrypoliticsview:663 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_pol_party_colour_bg` | 1 | countrypoliticsview:1246 | GFX_zin_kit_well |
| `GFX_pol_piechart_bg` | 1 | countrypoliticsview:138 | GFX_zin_kit_well |
| `GFX_pol_view_bg` | 1 | countrypoliticsview:46 | GFX_zin_kit_well |
| `GFX_preferred_tactic_button` | 1 | countryofficercorpview:459 | GFX_zin_kit_tablet |
| `GFX_scrollbar_vertical_bg` | 1 | countryintelligenceagencyview:1493 | GFX_zin_kit_well |
| `GFX_select_faction_goal_button` | 1 | countryfactionview:1894 | GFX_zin_kit_tablet |
| `GFX_show_power_balance_button` | 1 | countrypoliticsview:334 | GFX_zin_kit_tablet |
| `GFX_slider_bg` | 1 | countryfactionview:2236 | GFX_zin_kit_well |
| `GFX_small_button_71x26` | 1 | countryofficercorpview:2604 | GFX_zin_kit_tablet_small |
| `GFX_sort_button_171x35` | 1 | countrypoliticsview:1910 | GFX_zin_kit_tablet |
| `GFX_sort_up_down_button_83x29` | 1 | countryfactionview:1508 | GFX_zin_kit_tablet_small |
| `GFX_sp_facility_card_bg` | 1 | countryfactionview:2402 | GFX_zin_kit_well |
| `GFX_spymaster_button` | 3 | countryintelligenceagencyview:141, countryintelligenceagencyview:150, countryfactionview:3133 | GFX_zin_kit_tablet |
| `GFX_subject_button` | 1 | countrypoliticsview:499 | GFX_zin_kit_tablet |
| `GFX_subjects_entry_bg` | 1 | countrypoliticsview:1360 | GFX_zin_kit_row |
| `GFX_subview_header_bg_375x101` | 1 | countryofficercorpview:2634 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_tech_idea_bg` | 1 | countrytechnologyview:12 | GFX_zin_kit_well |
| `GFX_techtree_details_progress_bar_frame` | 2 | countryintelligenceagencyview:408, countryintelligenceagencyview:458 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_tiled_plain_bg` | 2 | countryfactionview:1482, countryfactionview:1717 | GFX_zin_kit_well |
| `GFX_tiled_window_1b_thin_border` | 2 | countryofficercorpview:2629, countryofficercorpview:2705 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_tiled_window_2b_border` | 1 | countrypoliticsview:691 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_tiled_window_w_close` | 1 | countryfactionview:2044 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_tiled_window2_1b_border` | 4 | countryfactionview:1543, countryfactionview:1827, countryofficercorpview:1711, countryofficercorpview:2444 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_topbar_alert_bg` | 2 | countryofficercorpview:739, countryofficercorpview:918 | GFX_zin_kit_well |
| `GFX_trade_header` | 1 | countryofficercorpview:406 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `right_vertical_slider` | 20 | countrypoliticsview:629, countrypoliticsview:927, countrypoliticsview:981, countrypoliticsview:1300, ... | zin_kit_vertical_slider |
| `right_vertical_slider_intel` | 3 | countryintelligenceagencyview:557, countryintelligenceagencyview:643, countryintelligenceagencyview:672 | zin_kit_vertical_slider |

### The economy lane (7 windows)

| Old sprite | Uses | Where (file:line) | Kit piece |
| --- | --- | --- | --- |
| `GFX_add_limit_bg` | 1 | countrydeploymentview:1080 | GFX_zin_kit_well |
| `GFX_air_checkbox` | 1 | countryproductionlineview:732 | GFX_zin_kit_check |
| `GFX_armour_checkbox` | 1 | countryproductionlineview:713 | GFX_zin_kit_check |
| `GFX_armyoverview_naval_leader_frame` | 1 | countryarmyview:814 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_arrow_down_small` | 10 | countryproductionlineview:2123, countryproductionlineview:2320, countryproductionlineview:2553, countryproductionlineview:3112, ... | GFX_zin_kit_scroll_down |
| `GFX_arrow_up_small` | 10 | countryproductionlineview:2114, countryproductionlineview:2312, countryproductionlineview:2547, countryproductionlineview:3103, ... | GFX_zin_kit_scroll_up |
| `GFX_button_123x34` | 3 | countryconstructionsview:844, countrytradeview:690, countrytradeview:702 | GFX_zin_kit_tablet |
| `GFX_button_221x34` | 1 | countryinternationalmarketview:352 | GFX_zin_kit_tablet |
| `GFX_button_94x31` | 3 | countryconstructionsview:615, countryconstructionsview:1454, countrytradeview:225 | GFX_zin_kit_tablet |
| `GFX_button_reset_123x34` | 2 | countryconstructionsview:833, countrytradeview:1059 | GFX_zin_kit_tablet |
| `GFX_cancel_conveyor_button` | 1 | countrydeploymentview:1113 | GFX_zin_kit_tablet |
| `GFX_capital_ships_checkbox` | 1 | countryproductionlineview:751 | GFX_zin_kit_check |
| `GFX_carrier_airwing_comp_button` | 2 | countryproductionlineview:2879, countryproductionlineview:3250 | GFX_zin_kit_tablet |
| `GFX_chart_history_level_button` | 6 | countrylogisticsview:668, countrylogisticsview:677, countrylogisticsview:686, countrylogisticsview:924, ... | GFX_zin_kit_tablet |
| `GFX_chart_history_type_button` | 2 | countrylogisticsview:906, countrylogisticsview:915 | GFX_zin_kit_tablet |
| `GFX_checkbox` | 2 | countrytradeview:187, countrytradeview:1013 | GFX_zin_kit_check |
| `GFX_closebutton` | 8 | countryproductionlineview:968, countryproductionlineview:1104, countryproductionlineview:1550, countryproductionlineview:1699, ... | GFX_zin_kit_close |
| `GFX_closebutton_small` | 2 | countryconstructionsview:1096, countrydeploymentview:894 | GFX_zin_kit_close |
| `GFX_construction_screen_top_bg` | 1 | countryconstructionsview:83 | GFX_zin_kit_well |
| `GFX_construction_special_entry_bg` | 4 | countryconstructionsview:1268, countryconstructionsview:1316, countryconstructionsview:1364, countryconstructionsview:1412 | GFX_zin_kit_row |
| `GFX_convert_ic_button` | 1 | countryconstructionsview:728 | GFX_zin_kit_tablet |
| `GFX_conveyor_group_btn_frame` | 9 | countryproductionlineview:1802, countryproductionlineview:2157, countryproductionlineview:2762, countryproductionlineview:3148, ... | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_create_variants_button` | 2 | countryproductionlineview:4836, countryproductionlineview:5020 | GFX_zin_kit_tablet |
| `GFX_delete_template_button` | 2 | countrydeploymentview:490, countryinternationalmarketview:375 | GFX_zin_kit_tablet |
| `GFX_deploy_conveyor_button` | 1 | countrydeploymentview:1106 | GFX_zin_kit_tablet |
| `GFX_deploy_line_button` | 1 | countrydeploymentview:887 | GFX_zin_kit_tablet |
| `GFX_deploy_port_fleet_bg` | 3 | countryproductionlineview:5155, countryproductionlineview:5185, countryproductionlineview:5213 | GFX_zin_kit_well |
| `GFX_deploy_priority_equipment_meter_bg` | 2 | countrydeploymentview:576, countrydeploymentview:670 | GFX_zin_kit_well |
| `GFX_deploy_priority_title_bg` | 2 | countrydeploymentview:554, countrydeploymentview:648 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_deployment_named_division_obsolete_bg` | 1 | countrydeploymentview:379 | GFX_zin_kit_well |
| `GFX_division_list_column_button` | 7 | countryproductionlineview:2039, countryproductionlineview:2387, countryproductionlineview:3083, countryproductionlineview:3384, ... | GFX_zin_kit_tablet |
| `GFX_edittextbox_bg1` | 1 | countryarmyview:273 | GFX_zin_kit_well |
| `GFX_equip_overview_button` | 1 | countryarmyview:229 | GFX_zin_kit_tablet |
| `GFX_equipment_role_selector_tiled_window` | 1 | countryproductionlineview:5244 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_expand_all_checkbox` | 1 | countryproductionlineview:1096 | GFX_zin_kit_check |
| `GFX_expand_all_checkbox_vertical` | 1 | countryproductionlineview:809 | GFX_zin_kit_check |
| `GFX_factory_bg` | 3 | countryproductionlineview:5066, countryproductionlineview:5091, countryproductionlineview:5110 | GFX_zin_kit_well |
| `GFX_foreign_templates_dropdown_button` | 1 | countrydeploymentview:235 | GFX_zin_kit_tablet |
| `GFX_fuel_logisctics_graph_entry_bg` | 1 | countrylogisticsview:1516 | GFX_zin_kit_row |
| `GFX_generic_bg2` | 1 | countryproductionlineview:1431 | GFX_zin_kit_well |
| `GFX_generic_checkbox` | 10 | countryproductionlineview:1397, countryproductionlineview:1445, countryproductionlineview:1461, countryproductionlineview:1477, ... | GFX_zin_kit_check |
| `GFX_header_bg` | 1 | countryinternationalmarketview:25 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_inf_art_checkbox` | 1 | countryproductionlineview:694 | GFX_zin_kit_check |
| `GFX_linechart_frame` | 2 | countrylogisticsview:706, countrylogisticsview:962 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_logistics_entry_bg` | 2 | countrylogisticsview:1379, countrylogisticsview:1441 | GFX_zin_kit_row |
| `GFX_logistics_other_entry_bg` | 1 | countrylogisticsview:1410 | GFX_zin_kit_row |
| `GFX_mini_bg` | 5 | countryproductionlineview:1372, countryproductionlineview:1610, countryproductionlineview:1670, countryinternationalmarketview:488, ... | GFX_zin_kit_well |
| `GFX_mini_tooltip` | 2 | countrydeploymentview:328, countrydeploymentview:909 | GFX_zin_kit_vellum |
| `GFX_modifier_bg` | 1 | countryarmyview:140 | GFX_zin_kit_well |
| `GFX_name_list_item_bg` | 2 | countryproductionlineview:2655, countryproductionlineview:2700 | GFX_zin_kit_well |
| `GFX_naval_deploy_button` | 5 | countryproductionlineview:2960, countryproductionlineview:3329, countryproductionlineview:3617, countryproductionlineview:4441, ... | GFX_zin_kit_tablet |
| `GFX_naval_hq_button` | 1 | countryarmyview:211 | GFX_zin_kit_tablet |
| `GFX_naval_name_list_button` | 2 | countryproductionlineview:3093, countryproductionlineview:4061 | GFX_zin_kit_tablet |
| `GFX_other_ships_checkbox` | 1 | countryproductionlineview:789 | GFX_zin_kit_check |
| `GFX_outdated_checkbox` | 1 | countryproductionlineview:836 | GFX_zin_kit_check |
| `GFX_production_line_arrow_left` | 1 | countryconstructionsview:627 | GFX_zin_kit_scroll_left |
| `GFX_production_line_arrow_right` | 1 | countryconstructionsview:636 | GFX_zin_kit_scroll_right |
| `GFX_refit_ships_checkbox` | 1 | countryproductionlineview:912 | GFX_zin_kit_check |
| `GFX_reinforcing_checkbox` | 1 | countryproductionlineview:874 | GFX_zin_kit_check |
| `GFX_repair_order_entry_bg` | 2 | countryconstructionsview:867, countrytradeview:1074 | GFX_zin_kit_row |
| `GFX_repair_queue_dockyard_bg` | 1 | countryproductionlineview:1142 | GFX_zin_kit_well |
| `GFX_repair_queue_title_bg` | 1 | countryproductionlineview:993 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_resources_checkbox` | 1 | countryproductionlineview:817 | GFX_zin_kit_check |
| `GFX_screen_ships_checkbox` | 1 | countryproductionlineview:770 | GFX_zin_kit_check |
| `GFX_set_need_amount_button` | 1 | countrytradeview:561 | GFX_zin_kit_tablet |
| `GFX_ship_name_title_bg` | 2 | countryproductionlineview:1724, countryproductionlineview:2603 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_slider_bg` | 1 | countrytradeview:622 | GFX_zin_kit_well |
| `GFX_stockpiling_checkbox` | 1 | countryproductionlineview:855 | GFX_zin_kit_check |
| `GFX_strategicair_details_linechart_bg` | 2 | countrylogisticsview:694, countrylogisticsview:950 | GFX_zin_kit_well |
| `GFX_subview_header_bg_375x101` | 1 | countrydeploymentview:126 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_sunk_ships_button` | 1 | countryarmyview:220 | GFX_zin_kit_tablet |
| `GFX_tab_diplomacy_bg` | 1 | countryinternationalmarketview:135 | GFX_zin_kit_tab (GFX_zin_kit_tab_engine where the engine sets the frame) |
| `GFX_tech_idea_bg` | 7 | countryproductionlineview:1932, countryproductionlineview:2287, countryproductionlineview:2829, countryproductionlineview:3196, ... | GFX_zin_kit_well |
| `GFX_tiled_bg` | 2 | countrytradeview:94, countryarmyview:250 | GFX_zin_kit_well |
| `GFX_tiled_bg_1_scrollbar` | 4 | countryproductionlineview:1350, countryproductionlineview:1587, countryproductionlineview:1750, countryproductionlineview:2629 | decide (no rule) |
| `GFX_tiled_generic_bg_1` | 4 | countrytradeview:720, countrytradeview:902, countrytradeview:925, countrytradeview:947 | decide (no rule) |
| `GFX_tiled_plain_bg` | 12 | countryproductionlineview:988, countryproductionlineview:1335, countryproductionlineview:1572, countryproductionlineview:1719, ... | GFX_zin_kit_well |
| `GFX_tiled_plain_bg_small` | 1 | countrydeploymentview:191 | GFX_zin_kit_tablet_small |
| `GFX_tiled_window` | 1 | countryproductionlineview:4672 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_tiled_window_1b_border` | 5 | countrylogisticsview:860, countrylogisticsview:1051, countryarmyview:406, countryarmyview:498, ... | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_tiled_window_1b_thin_border` | 4 | countryproductionlineview:1121, countrydeploymentview:258, countrydeploymentview:287, countrydeploymentview:820 | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_tiled_window2_1b_border` | 9 | countryproductionlineview:67, countryconstructionsview:299, countryconstructionsview:340, countryconstructionsview:815, ... | GFX_zin_kit_well (a list or field ground; GFX_zin_kit_frame for a whole window) |
| `GFX_toggle_naval_repair_window` | 1 | countryproductionlineview:574 | decide (no rule) |
| `GFX_toggle_obsolete_button` | 3 | countryproductionlineview:4844, countryproductionlineview:5028, countrydeploymentview:442 | GFX_zin_kit_tablet |
| `GFX_trade_filter_bg` | 1 | countryproductionlineview:378 | GFX_zin_kit_well |
| `GFX_unit_list_header` | 2 | countrylogisticsview:712, countrylogisticsview:968 | GFX_zin_kit_band (a section heading) or GFX_zin_kit_title (the window title) |
| `GFX_unitlist_unitinfo_button` | 1 | countryarmyview:640 | GFX_zin_kit_tablet |
| `GFX_upgrading_checkbox` | 1 | countryproductionlineview:893 | GFX_zin_kit_check |
| `right_vertical_slider` | 32 | countryproductionlineview:60, countryproductionlineview:364, countryproductionlineview:1114, countryproductionlineview:1342, ... | zin_kit_vertical_slider |

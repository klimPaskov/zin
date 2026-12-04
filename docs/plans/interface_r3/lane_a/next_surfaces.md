# UI design lane: the next surfaces (after the doctrine window)

The windows agreed with zin-ui on 4 December (`design_lane.md`). A read-only survey of 4 December (repo explorer) checked every sprite and font of these windows against `data/ui/reskin.json`, the texture bytes against the installed base game, and the override blocks of `military_ui.json`, `court_windows.json`, `economy_windows.json` and `research_ui.json`.
Limits of the survey: a template counts as untouched when no override names it (a same-named element elsewhere could hide a match), and "a reskin row with no file draws the base game's texture" is the engine's path fallback, inferred, not seen in a capture. Each finding is checked in a render or capture before work starts.

## Across the windows: sixteen glows that still draw the base game's art

These are reskin rows with disposition R but no file in the mod and no line in `art/source/reskin_manifest.json`: `GFX_ongoing_generic_glow_yellow`, `GFX_ongoing_focus_goal_polview`, `GFX_nat_spirit_glow_overlay`, `GFX_tutorial_politics_icon_glow`, `GFX_ongoing_focus_goal`, `GFX_highlight_focus_goal`, `GFX_focus_link_exclusive`, `GFX_focus_exclusive_line1`, `GFX_tutorial_national_focus_icon_glow`, `GFX_unit_level`, `GFX_division_list_column_button`, `GFX_prod_line_glow`, `GFX_prod_new_equipment_glow`, `GFX_new_equipment_glow_large`, `GFX_new_naval_equipment_glow`, `GFX_production_navy_icon_glow`.
Fix: their sheets drawn and accepted, cut by `modules/ui_reskin.mjs` (the glows share one look; the owner's animation wish, `animation-wanted`, may make some of them frame strips).

## Per window

| Window | Old look | Owner file |
| --- | --- | --- |
| `countrystateview.gui` | `state_stakeholder_entry` (597): bare 40 x 26 flag, no plate; `province_building_entry` level in `hoi_16mbs`; `province_building_special_icon_entry` (770) untouched; `state_resource_entry` and the compliance and resistance containers in base faces; the dynamic modifier and strategic location entries draw `GFX_mapicon_unit_flag_stripe` (no texture); `claim_entry` untouched. Already done: `state_building_entry`, `state_shared_slot_building_entry`. | `military_ui.json` |
| `countrypoliticsview.gui` | glows on `political_idea_entry` and `subject_item`; base faces in the selectable idea grid and list, `idea_group`, `collaboration_item`, `exile_item`, `occupied_territory_entry`. Which four entries zin-ui meant is not recorded; ask before starting. | `court_windows.json` |
| `nationalfocusview.gui` | the focus glows and exclusive links (above); base faces in the focus detail views, `find_view` and `focus_tree_shortcut_item`. | `research_ui.json` |
| `unitleaderwindow.gui` | `GFX_unit_level` (division level, two sort buttons); the army, navy, operative and captured leader entries, the trait and medal entries and `supreme_commander_type_item` untouched, in base faces. | `military_ui.json` |
| `countryproductionlineview.gui` | the button and line glows (above); the equipment info entries and `naval_repair_queue_ship_entry` in base faces. | `economy_windows.json` |
| `countrytechnologyview.gui` | `technology_idea_entry`, `idea_traits`, `technology_sharing_entry` untouched; the top block in `hoi_24header`. | `court_windows.json` |

Captures to start from: `docs/plans/interface_r3/captures/offline/v_countrypoliticsview.jpg`, `v_nationalfocusview.jpg`; `docs/plans/ui_overhaul/renders/W2`, `W3`, `W4` before and after sheets. No current capture of the state view.

## Order

1. The doctrine window (B) to the end.
1a. The game-setup family (the lead, 4 December, after the owner's "i see obvious issues" on zin-ui's renders: unfinished and flat, a carved frame around an empty field): Scenario, House Rules, Select Random Realm and Load. One whole-family concept first that gives the windows inner structure and generated art (list wells, header bands, picture panels, dividers), then the build; renders with sample values, never empty fields. The files were handed over by zin-ui on 4 December (`design_lane.md`). The faults the lead found in the criticised renders, each answered by the concept: Random Realm: Close and Select Random at different heights, the checkboxes far from their labels, the title plate off-centre; House Rules: Apply alone at the left while Reset, Load and Save cluster at the right, the buttons on the bottom rail instead of inside the field; Scenario: a lone label in the middle of the field.
2. The sixteen glows: one sheet concept, then the strips (needs the image route).
3. The state view's stakeholder and claim entries, then the leader window's entries, then the politics entries (after zin-ui names its four), then the focus and production leftovers; font swaps only with a render beside them (renders wait for the build's "applied").

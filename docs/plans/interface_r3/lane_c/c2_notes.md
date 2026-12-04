# Interface lane C2: notes (29 November 2026)

Continues lane C's full pass (`README.md`, `done_left.md`). The UI night lane keeps C's open render items (doctrine samples, Host Rolls, Commerce, carriage headings).
Evidence classes as in the README: **[source]** built and tested, not yet seen; **[render]** an offline `hoi4.gui_render` of the current source.

## Group 1: fixed-size windows on solid plates [source]

The solid plate (`modules/ui_plates.mjs`, owner answer 230) replaces the stretched kit frame in every fixed-size window whose content already stands inside the plate's field (26 px at the sides, 34 under the top, 40 over the foot):

| Window | Plate | Change beyond the sprite |
|---|---|---|
| Default confirmation popup | `GFX_zin_plate_480x360` | 20 px taller (tablets stay 8 px over the field's foot, now 48 px over the window's foot); vellum 416 wide at x 32 |
| Default information popup | `GFX_zin_plate_584x298` | 20 px taller; vellum 520 wide at x 32 |
| Focus completed, research finished, facility captured | `GFX_zin_plate_500x300` | 20 px taller, offset y -150 (still centred); the well 436 wide at x 32 |
| The six commander selection windows (army, navy, operative, faction commander, division commander, captured army) | `GFX_zin_plate_640x680` | none: content already inside the field |
| Options (`menu_settings_ingame`) | `GFX_zin_plate_540x584` | none |

Tests: `ui_popups_kit.test.mjs` (plate of the window's size, tablets 48 px over the foot), `ui_dialogs.test.mjs` (the options plate and its field).

Not moved: windows whose content stands closer to the edge than the field allows (Raise & Muster and Host Rolls at x 14, the market windows, the division list), or in the thin frame (Unit Details, division list, designer): they need a re-lay, not a sprite swap.

## Preview stage

`preview/ui_stage.mjs` has the stage step `plates` (the plates the staged windows name); `preview/render_batch.sh` takes one ZIN slot for a list of `label:window[:WxH]` jobs and releases it on exit.
The scratch root is `C:/zuic/root` (real copies); delete it when the lane ends.

## Waiting for a render

Batch 1: the five popups, Options, army leader and division commander windows (plates; look for the plate's carved corners against the title plate and the close box).
Batch 2 (game setup, seen yes and still on the rule pass): `gamesetup_custom_gameplay_settings_window` (House Rules), `game_rule_window`, `gamesetup_load`, `gamesetup_ironman_save`, `gamesetup_scenario_window`, `gamesetup_multiplayer_settings_window`, `gamesetup_pick_random_country_window`, `gamesetup_important_message_window`.

## Resume note (29 November 2026, stopped by answer 354: essentials only until 5 December)

State: **nothing committed**; all of group 1 is uncommitted source and passes its tests (`ui_popups_kit`, `ui_dialogs`, `ui_empty_states`, `ui_military` 23/0, `court_windows`, `text_contrast`, `ui_chancery`, `ui_plates`, `gui_lint`, `ui_kit`).
Files with my hunks: `tools/content/data/ui/popups_kit.json`, `tools/content/data/ui/military_ui.json` (six leader-window backgrounds only), `tools/content/modules/ui_dialogs.mjs` (options plate), `tools/content/ui_popups_kit.test.mjs`, `tools/content/ui_dialogs.test.mjs`, `preview/ui_stage.mjs` (`plates` step), `preview/render_batch.sh`, `preview/ui_render.mjs` (runtime path), this note.
(`ui_military.test`'s "relations_info: 27 px at 720" is the diplomacy test already marked todo; not mine.)

The one batched render ran on 29 November at 05:39 and **produced no pictures**: `preview/ui_render.mjs` pointed at the removed MCP runtime `runtime-v4180`; it now points at `runtime-v4210` (check `ls C:/Users/klimp/AppData/Local/hoi4-agent-tools/` for the newest `runtime-v*` if it fails again). The slot was released.

To resume: `sh docs/plans/interface_r3/lane_c/preview/restage.sh` (the scratch root `C:/zuic/root` holds copies of the mod's interface, gfx and localisation from 29 November; refresh them if the applied build moved), then
`sh docs/plans/interface_r3/lane_c/preview/render_batch.sh "<what>" pop_focus:focus_finished_popup_window pop_conf:default_confirmation_popup pop_info:default_info_popup_window pop_res:research_finished_popup_window pop_fac:facility_captured_popup_window opt:menu_settings_ingame lead_army:armyleaderwindow lead_div:divisioncommanderwindow gs_rules:gamesetup_custom_gameplay_settings_window gs_rule:game_rule_window gs_load:gamesetup_load gs_iron:gamesetup_ironman_save gs_scen:gamesetup_scenario_window gs_mp:gamesetup_multiplayer_settings_window gs_rand:gamesetup_pick_random_country_window gs_msg:gamesetup_important_message_window`
Then look at each at full size (plate corners against the title plate and close box; wells inside the field; tablets 8 px over the field's foot), fix, commit only these paths with `git commit --only`, and send "released" to ui-b (`local_672791f4-7281-41dd-87e1-42f654265c0f`) and one line to the lead.
Next groups after the render: the game setup windows (House Rules and the rest, still on the rule pass: needs concepts on one preview sheet), then the long-tail rule pass.
Delete `C:/zuic` when the lane ends.

## Group 1 rendered (29 November 2026, render of the staged source)
Seen at full size: confirmation, information, focus completed, research finished, facility captured (icon missing: preview stand-in gap), Options, army leader, division commander. Plates, wells, tablets and title plates fit; no faults. Options' overlapping rows are the stage stacking every tab's pages (content unchanged by the plate swap). Committed.
Next: game setup windows (batch 2 in this note), then the long-tail rule pass. Scratch root C:/zuic rebuilt from the checkout (cp, see restage.sh header).

## Game setup, batch 2 (29 November 2026)
Rendered: House Rules and Select Random Realm now on solid plates (`setupPlates` in `modules/ui_frontend.mjs`, test in `frontend.test.mjs`), title plates, Select Random on a 160 px tablet. Seen clean at full size.
Still on the flat woad panel (need a re-lay, not a sprite swap): `gamesetup_scenario_window`, `gamesetup_load`, `gamesetup_ironman_save` (rail panels), `gamesetup_multiplayer_settings_window` (bare strip). `gamesetup_important_message_window` reads fine. `game_rule_window` is a one-row strip, unseen in context.
Capture lane's faults (04_capture_review.md section 7, rows 6 and 7) are next: dead wells in Commerce/Works/Craft/Host Overview; 11 to 12 px text in Navy, Wings, Events and Decisions, Council of Captains.

## 4 December 2026
- Scenario window on a solid plate (`scenarioPlate`, modules/ui_frontend.mjs; test in frontend.test.mjs), rendered clean. Load and Iron Oath save still draw the base slide-in screens (GFX_load_save_top/bottom_screen): re-lay needed. Multiplayer strip still bare.
- Capture faults, row 6: the dead wells are the engine's full-height list areas with only a notice (nothing to shrink them to); Commerce's picture stays 120 x 80 because a 288 x 192 one does not fit the well at 1280 x 720.
- OPEN, new: Host Overview (captures/linux_20261129/d11.png) draws the host-type tabs (22, 6, 5, 3) half hidden under the list well and no sort heads; countryarmyview.gui army_header/zin_well_army_units/army_units. The engine appears to move the list; needs a capture check after a fix, not an offline guess.
- FIXED (4 December): the Host and Navy lists lay under the Wings tab's well plate (`wellScroll` split each tab page's well into a sibling the engine never hides); `TAB_PAGES` in modules/ui_kit.mjs keeps `army_units`, `navy_units`, `air_units` their own ground. [source]; the preview stacks all tabs, so a game capture of the army view has to confirm it (it may also cure the Host Overview's half-hidden type tabs, unconfirmed).

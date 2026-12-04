# Interface art needs after K130 (13 November 2026)

What the interface still draws from vanilla art, measured, with what replaces it and who makes it. Source rows: the lead's audit `docs/plans/vanilla_remnants/audit_2026-11-13.md` rows 13, 14, 27 and 30, and `vanilla_remnants_interface.md`. Generation needs an image turn (hoi4-imagegen, `chatgpt_login` on gpt-6-luna).

## Marks and the window icon

| Art | Where | Vanilla now | Need | Owner |
| --- | --- | --- | --- | --- |
| Paradox Development Studio and Paradox Interactive logos | main menu upper right (`frontend_dev_logo`, `pdx_int_logo`) | hidden: the panel and, since this round, each logo parked off-screen (`modules/ui_frontend.mjs`); to be confirmed in the Linux capture | none, unless the owner wants ZIN's mark there | interface round 3 |
| Load screen marks: `GFX_frontend_dev_logo_s`, `GFX_pdx_int_logo`, `GFX_clausewitz_logo` | `interface/load_screen.gui` | shown on every load | ZIN's mark: one emblem (a seal of the Chronicle, no lettering, no realm sign) at 256 x 128 and its small form; publisher and engine marks may stay smaller beside it if the owner wants them kept (reskin reason `publisher_mark`) | image turn, then `load_screen.gui` override |
| Window and taskbar icon `gfx/HOI4_icon.bmp` | the game window | vanilla | ZIN's emblem at 32 x 32 and 16 x 16, BMP | image turn |

## State and province view landscape strips

The engine draws `GFX_terrain_<terrain>` (and `_winter` in snow) in the province and state view at 413 x 70; vanilla shows real-world photographs there. The lead accepted the state view mock-up's strip on 13 November 2026. 14 pictures: the 7 land terrains the map uses (plains, forest, mountain, hills, desert, urban, marsh; jungle has no province) in summer and winter, registered with their briefs in `tools/content/data/ui/terrain_strips.json`. One image turn; then a small writer fits them, and the state view is laid out after them.

## Cursors (audit row 13)

The installed game has 126 cursor files for about 60 cursors: 47 static `.cur` at 32 x 32 with the hotspot at the top-left pixel (0, 0), 2 resize cursors at 26 x 10, 10 animated `.ani` (assign_air, attack_move, build_buildings, busy, dragselect, friendly_move, metal, move_to_enemy_province, no_move, select_hint), and a `.png` beside most for Linux. ZIN ships two (`build_railway_line`, `paint_railway`, the High Roads lane's).

Two cursor sheets exist, `icons-cursors-1.png` and `icons-cursors-2.png` (sheet maps `tools/content/data/ui/sheets/icons-cursors-*.json`, 36 cells each, in the art working copy), but `art/source/provenance.jsonl` lines 458 and 460 record them as gpt-6-astra, which the owner does not allow, so they cannot ship: both sheets need redrawing on gpt-6-luna with the same cell maps (two generations in an image turn). The reskin plan names their writer (`cursors`, `lib/ui_plan.mjs`), which was never built. Need, once the sheets are redrawn: `modules/ui_cursors.mjs` that cuts each cell to 32 x 32, keeps the vanilla hotspot, writes `.cur` and `.png` (and per-frame `.ani` only from real frame cells; the frame-animation rule forbids faking frames from one still), plus a test. Owner: interface round 3 (image turn, then code).

## Tooltip icons (audit row 27)

`gfx/texticons` holds 331 vanilla files; ZIN shadows 83. ZIN's own text shows 55 texticons (text scan `iconsUsed`): 35 are ZIN art (reskin `R`), 7 are keyboard glyphs the engine owns (alt, ctrl, shift, tab, return, f, h), and 13 are still vanilla because the reskin table classed them as content nobody shows: `pol_power`, `prod_eff`, `prod_eff_cap`, `energy_texticon`, `energy_consumption_texticon`, `faction_initiative_texticon`, `nav_dockyard_texticon`, `navprod_cost`, `tech_mod`, `crypto`, `mapicon_port_strike_result_text`, `unit_category_all_infantry_icon_small`, and `red_cross_texticon` (not in the table). These 13 need ZIN pictograms at their vanilla sizes (most 16 to 20 px; the strips keep their frames) and the reskin plan's rule changed so a texticon ZIN text names is `R`. The engine's own tooltips (modifier lines) can show more; the text scan does not see those, so the art-debt lane's list starts with these 13 and grows from the Linux captures of the tooltips.

## Online and tutorial windows (audit row 30)

The Paradox account, login and subscription windows keep their published text (text scan exemption of 4009bd43); the main menu hides their entry points. The tutorial screen (`tutorialscreen.gui`, 36 wiki keys) is hidden with the achievements (reskin `hidden_achievements`) and the main menu hides the tutorial button; nothing to draw. To confirm in the frontend captures.

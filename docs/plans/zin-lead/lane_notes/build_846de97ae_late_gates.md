# Integration build of 846de97ae: three late gates (zin-build, 23 Nov 2026 15:40)

The build ran in slot s5 from 15:26 to 15:39 and released it. The text scan passed (0 failing). Full log: `C:/zlog/build_wb.log`.

## 1. ui check 3 (shape): the state view background
- `gfx/interface/stateview/ww_stateview_bg.dds` is 463x610; the vanilla file it replaces is 463x653 (also asset REPLACE_SHAPE).
- Source: 6399e4242 "State view C2 (owner answer 173)", interface lane.

## 2. Decision conditions the player would see as identifiers: 3
- `common/decisions/zin_afrit.txt` `zin_afrit_send_the_thief` available: raw_flag `has_global_flag = zin_in_play_sevrin`
- `common/decisions/zin_regional_buldor.txt` `zin_regional_buldor_sell_contract` available: raw_variable `check_variable = { zin_regional_buldor_contracts < zin_regional_buldor_contract_cap }`
- `common/decisions/zin_regional_buldor.txt` `zin_regional_buldor_recall_company` available: raw_variable `check_variable = { zin_regional_buldor_contracts > 0 }`
- Gate from 118c966c6 "Decisions say why they are unavailable" (data `tools/content/data/decision_conditions.json`). These three conditions need a sentence (or a hidden_trigger with custom_trigger_tooltip).

## 3. Assets: 9 new errors against the baseline
- REPLACE_SHAPE `gfx/interface/changed_slider_indicator.dds`: 1 mip vs vanilla 6.
- REPLACE_SHAPE `gfx/interface/scrollbar_slider.dds`: format a8r8g8b8 vs vanilla bc2.
- REPLACE_SHAPE `gfx/interface/stateview/ww_stateview_bg.dds`: 463x610 vs 463x653 (the same as item 1).
- UNIQ_EVENT_CHAIN `events/zin_einar.txt`: zin_einar.22 and zin_einar.21 are one step apart and share a picture (the Einar watch reorder: ee69e3998, 96c0ad16c, 39f56c477).
- UNIQ_EXACT_DUP `add_10.dds` = `add_5.dds`.
- UNIQ_EXACT_DUP `expand_collapse_sideways.dds` = `strategicair/expand.dds`.
- UNIQ_EXACT_DUP `scroll_drager_blue.dds` = `unitcontrol/color_picker_scroll_drager.dds`.
- UNIQ_EXACT_DUP `scrollbar_slider.dds` = `scrollbar_slider_2.dds`.
- UNIQ_EXACT_DUP `subtract_10.dds` = `subtract_5.dds` = `subtract_one.dds`.
- The five duplicates, the slider mips and the slider format come from 7adbc4427 "No round coins among the controls: 21 base sprites cut ... are the kit's square plaques (K152)", interface kit lane.

## Why the cheap gates missed it
The pre-slot asset gate staged only `art.mjs` (art sources and realm flags). These sprites come from the interface reskin and dialog steps, and the decision-conditions and ui-shape gates run only in the full build. Next time the cheap gate should also stage `buildReskin`, `buildDialogs` and the decision-conditions step, or run them on their own.

Earlier at 15:02: the build of 4681eebb8 stopped on the text scan (vanilla `SUBDOCTRINE_OPEN_OCEAN_AIR_PATROL`, fixed in 72988c597). At 15:23 the build of dd40b55f6 stopped on the Chronicle's novel outline citations (fixed upstream in ec850ccf0).

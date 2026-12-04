# The decision take button

Playtest fault F7 (docs/plans/playtest_20261128/report.md): a careful tester could not take a decision. The take button worked, but it was the base game's own letter (`decision_select_icon_strip`, a vanilla remnant under K130), drawn at 0.8 beside the Notify box, and it did not read as the way to take a decision. The lead approved the concept and its placement on 28 November 2026.

## What the engine shows in each frame

The engine's `btn_select` in Events and Decisions draws `GFX_decision_select_icon_strip` (4 frames, 160 x 28 in vanilla's `interface/countrydecisionview.gfx`). Neither the installed documentation nor the wiki describes the frames, so the meanings come from the playtest captures:

| Frame | Vanilla art | Shown when | Evidence |
|---|---|---|---|
| 1 | blank parchment | the decision cannot be taken (its cost is not met, or it is unavailable, when the engine also shades the frame pale) | capture 10: Feast, Triumph and Honest Ledgers at Authority -23 (shaded); Open the Ledgers, cost 75 (not shaded) |
| 2 | sealed letter with a green tick | the decision can be taken now | capture 10: Hold the Feast of Offices (no cost); capture 11: A Feast at Parim at Authority 154 |
| 3 | sealed letter without a tick | not seen in a capture; by the art, taken and in force | inferred |
| 4 | letter with an hourglass | not seen in a capture; by the art, waiting on a timer | inferred |

## The art

- Generated with hoi4_imagegen (gpt-6-luna, ChatGPT sign-in): the sheet `decision_take_button.decision_select_icon_strip_sheet-v1`, then the edit `-v3`, which makes frame 2 the brightest.
- Processed, validated and approved as `-v3-p1` (`apr-5ed973115c0f6f70`; the vanilla-match check cannot run for GUI textures and is overridden with its reason).
- The sign is a gilt signet sealing a decree in red wax, on an oblong carved-gilt plate, so it cannot be taken for the square Notify box with its tick.
- Frame 1 is dark iron with a grey stamp; frame 2 is bright emerald with a shining signet, scarlet wax and a glow; frames 3 and 4 are deep bottle green with dim gilt and no glow (4 adds the hourglass).
- `C:/zui/take_frames.py` cut the sheet into one 40 x 28 PNG per frame with one plate box for all four cells (crop and resize only): `art/source/ui/pictograms/decision_take_cannot.png`, `decision_take_can.png`, `decision_take_taken.png`, `decision_take_waiting.png`.
- Their generation and accepted lines are in `art/source/provenance.jsonl`.
- The entry in `tools/content/data/ui/pictograms.json` lets the reskin builder's pictogram fit write `gfx/interface/decisionview/decision_select_icon_strip.dds` at the vanilla path and size; the sprite name and its 4 frames are unchanged, so no `.gfx` wiring changes.

## Placement

`tools/content/data/ui/court_windows.json` (Events and Decisions):

- `btn_select` in all three rows (decision, targeted, timed) loses its 0.8 scale and stands at x 446, y 6: 446 to 486 in the 500 px row, 6 to 34 in the 40 and 41 px rows.
- Notify (`track_decision_checkbox`, the 28 px kit check) moves from 417 to 414, so it ends at 442, 4 px before the button.
- The timer icon, which the engine draws over the button while a timer runs (vanilla centres both alike), is centred on the button at x 466.
- `court_windows.test.mjs` holds it: full scale, 2 px inside every row, Notify 2 px clear, the strip a pictogram entry.

## The timer strip

- `GFX_decision_timer_icon_strip` (106 x 28 in 4 frames) is drawn over the take button in targeted and timed decisions while a timer runs.
- Its base art is four pocket watches: an amber alert, a red alert, a red cross and a green tick. Read from that art, the frames are 1 timer running, 2 time nearly out, 3 failed (ran out), 4 done; no capture shows them yet.
- The reskin row used to pour a banner-hall cloth into the watch silhouettes (frame_tile), which drew four dark blobs.
- The new strip is in the take button's family: four small upright gilt-rimmed lacquer tablets, each with a bold gilt hourglass. Frame 1 is amber with running sand and an amber jewel; frame 2 crimson with the top bulb almost empty and a red jewel; frame 3 dark iron crossed by two red wax strokes; frame 4 emerald with the sand run down and a red wax seal.
- Provenance: hoi4_imagegen `decision_take_button.decision_timer_icon_strip_sheet-v2` (style anchors: the take sheet v3 and the kit controls), approval `apr-06d1aefcbfa4c02a`, cut by `C:/zui/timer_frames.py` into `art/source/ui/pictograms/decision_timer_running.png`, `decision_timer_closing.png`, `decision_timer_failed.png` and `decision_timer_done.png` (26 x 28 each).
- 106 px is not a whole number of 4 frames: the engine reads frame i from texels 26.5 i to 26.5 (i + 1).
- `lib/ui_pictograms.mjs` fitPictogram draws such a frame 26 px wide from ceil(26.5 i), at 0, 27, 53 and 80, so each stays inside its slice.
- A pictogram entry that lists one file per inventory frame takes the inventory's frame count (`pictogramFrames` in `modules/ui_reskin.mjs`, `pictogramFramesOf` in `lib/ui_plan.mjs`). The other pictogram rows keep the whole-frame count.
- `ui_pictograms.test.mjs` holds the slices.
- Picture: `timer_strip_contact.png`, the four at game size on the row ground and at 4x.

## Pictures

- `take_strip_contact.png`: the four frames at game size and at 3x.
- `take_row_concept.png`: capture 11's row as played and the new row in the four states.
- `take_strip_176x30.png`: the concept cut.

## Left

- The four-state render of the row after L8 (the render slot), and the capture that shows it in the game.
- Frames 3 and 4 have no capture yet; their meanings are inferred from the base game's art.
- The timer strip has no capture of its four states yet.

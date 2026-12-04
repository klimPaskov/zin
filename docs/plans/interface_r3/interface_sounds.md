# Vanilla interface sounds and what a ZIN set needs (13 November 2026)

Owner decision K130 asks for every vanilla remnant to go; the interface's sounds are all vanilla today (ZIN ships no `sound/` folder; the super-event audio is its own package). This is the inventory and the need; nothing is sourced, generated or downloaded here. Sourcing goes through the audio research route (`hoi4-text-audio-research`, `hoi4_audio_researcher`): licensed or public-domain recordings with source URLs, licences and checksums, never generated or synthesised audio (the project's unit-audio rule applies in spirit to the interface).

## How the game plays interface sounds

- A `.gui` element names a sound effect: `clicksound` (button press), `oversound` (hover), `show_sound` and `hide_sound` (a window opening and closing). Measured in the installed 1.19.4.2 `interface/*.gui`: `click_default` 869 times, `click_checkbox` 392, `ui_menu_over` (hover) 301, `click_close` 293, `click_scroll` 107, `click_ok` 52, `menu_close_window` 50, `click_send` 32, `menu_open_window` 26, `click_battleplan` 24, `disband` 17, `open_sub_window` 16, `pop_up` 15, `diplomatic_notification` 15, plus about 70 single-purpose effects (each map mode, research and doctrine tabs, designers, decisions, the focus tree's `select_focus`, `pause_button`, `start_game_01`).
- `sound/gui/gui_sound_effects.asset` defines 138 interface sound effects (volume, the sound files they draw from); `sound/sound.asset` names the files (`menu/click_default.wav` and the rest; 375 files in `sound/menu/`). The engine also plays some by itself: event and news popups (`event_popup`, `world_news_effect`), research complete, time up and down, the declaration of war, the peace conference, operative and agency events.
- The likely route (to verify against the installed sound documentation and a Linux run before wiring, since a duplicate definition may instead log an error) is a ZIN `sound` with the same name pointing at its own file, or a same-name override of `sound/gui/gui_sound_effects.asset`, so no `.gui` needs to change: one ZIN file per sound name.

## What a ZIN set needs, by how often the player hears it

| Priority | Sound names | Heard | ZIN character (proposal) |
| --- | --- | --- | --- |
| 1 | `click_default`, `click_checkbox`, `click_close`, `click_scroll`, `click_ok`, `click_send`, `ui_menu_over` | Every click and hover | Soft cloth and wood: a muted tap on a wooden board, a cord pulled tight, a linen page turned; hover nearly silent |
| 2 | `menu_open_window`, `menu_close_window`, `open_sub_window`, `ui_window_hide`, `pop_up` | Every window | A heavy cloth banner unrolled and let fall; a wooden shutter |
| 3 | `event_popup`, `world_news_effect`, `diplomatic_notification`, `peace_summary_message` | Every event and message | A herald's short horn or a struck bell for news; a wax seal pressed for letters |
| 4 | `select_focus`, `set_research`, `research_complete`, `pause_button`, `time_up`, `time_down`, `start_game_01` | Often | A quill on vellum, a chime for a finished study, a gong for the start |
| 5 | The 17 map-mode clicks, research and doctrine tabs, decisions, production and the designers | Sometimes | One family of short wooden and metal taps, pitched per tab |
| 6 | Operative, agency, coup, martial law and resistance sounds (about 60) | Rarely; partly unreachable in ZIN | Whispered cloth and a dagger's ring for the Court of Whispers; the unreachable ones need nothing |

About 25 recordings cover priorities 1 to 4; priority 5 can reuse them at other pitches only if a licence allows editing (pitch and trim are processing, not generation). Each needs: a licence that allows redistribution in a free mod (CC0 or CC BY with credit), the source URL, a checksum, a trim to 0.1 to 0.6 seconds for clicks, a loudness matched to the vanilla files (`volume` in the asset), and an entry in a ZIN `sound/zin_interface.asset`.

## Owner and next step

The lead routes sourcing to the audio research route after the owner agrees that the interface sounds change (K130 suggests it). The interface lane then wires `sound/zin_interface.asset` and checks it in the Linux run (the run can show that the sounds load without errors in `error.log`; whether they sound right is the owner's to judge).

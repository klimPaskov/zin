# Interface round 3: where it stands (resume note, 15 November 2026)

**Disposition (23 November 2026):** superseded as a resume note: the interface work goes on in lanes ui-a and ui-b (`docs/plans/ui_lane_b/README.md`) over every window listed in `surfaces.md` (owner answers 170 and 173); the other files in this folder stay the lanes' working records.

The lane is stopped on the lead's order (weekly usage reserve, which resets on 20 November). It waits for the lead or the owner and starts nothing on its own.

## Done (in the ninth build fe3587046 unless noted)

- **The K156 top bar at the windows' height (78 px):**
  - Values on the cloth row; window buttons at 34 px filling the rail; alerts on the rail after the buttons.
  - The date on the carved end's plate with ZIN's candle speed control; the banner in the niche; the faction initiative at its button.
  - Every window opens under the bar. See `05_topbar_rebuild.md`.
- **The realm row** keeps the bookmark's order (`sort_unplayed_first = no`); `drive.sh` finds the default realm from the applied bookmark.
- **Localisation:** every ZIN file that replaces base-game keys sorts before the base game's (`lib/core.mjs` `replaceFile`, 8b46b6be0). The text log's collisions are gone. The other languages' copies follow in 271a5137c, and the manpower box holds seven figures in c3ad630c0 (both after the ninth build).
- **The event window, layout C**, chosen by the lead: the layout and its cost are in `k156_event_layout_C.md` in the lead's notes folder. The composition picture is `docs/assets/interface_r3/source_png/k156_event_window_c-v1.png`, sent to the lead and not yet judged.

## Next, in order, each on the lead's word

1. **The event window C's pieces** (image turn): the frame, the title plate, the picture recess, the vellum with its scrollbar, the option tablet (normal, hover, selected), and the column's carved panel. Then the DXT1 encoder, the 420 x 352 event picture cut (`modules/presentation.mjs`) and the layout (`modules/ui_dialogs.mjs`), as in `k156_event_layout_C.md`.
2. **The alerts' own form:** a carved token on the rail (one request; brief in `k156_event_window_and_alerts_brief.md`).
3. **Faults the captures of fe3587046 show:**
   - The last capture stays in the informer map mode after the pause menu.
   - "SLOW INTERFACE" at the right edge at start: find which scripted GUI is slow before adding more.
   - A pale vertical band crosses the sea in the zoomed-out capture d27: find its texture.
4. **The top bar at 1280:** the carved end covers the experience values and world tension.

## Half-done

Nothing in the tree is half-done. The offline preview tree `C:/zr3/pv_top` and the scratch scripts in `C:/zr3/rv` and `C:/zr3/k156` are scratch only:
- `composite.cjs`: the bar composed with the captured alerts, age strip and a window;
- `event_layout_c.cjs`;
- `ui_review_1600.mjs`: the review harness with a 1600 column.

The generator of the top bar override is `topbar78.py` in this session's scratchpad. Its result is the `interface/topbar.gui` and `interface/alerts.gui` entries of `tools/content/data/ui/military_ui.json`, which are the source of truth.

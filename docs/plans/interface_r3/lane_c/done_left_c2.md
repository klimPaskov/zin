# UI lane (Sonnet): done and left (kept exact; 4 December 2026)

## Done and committed
- Fixed-size popups, commander windows, Options on solid plates (group 1).
- Army view: Host and Navy lists were hidden under the Wings tab's well plate (2a4226975, 86da7cd09, 8821fc7d4). Needs a game capture.
- Setup-window source (7ad083446). From that commit on, `modules/ui_frontend.mjs` and `frontend.test.mjs` and the whole game setup family are the design lane's.

## Committed, NOT YET RENDERED
- Commander windows (42825d4c3): close box off the corner ornament (x -100), 400 px title plates, title text inside the clear middle.
- Host Overview (d68604c6d): sort tabs, figure grids and info well on the rows' column (24..524), title centred, close inside the ornament, the three open buttons in the foot band.

- Surrender, exile and political-goal popups: title, text and OK centred on their windows (tests pass).

## Render in one batch when slots open
Also popsurrender:surrendered_country_popup popexile:exile_country_popup pophosted:new_exiled_hosted_popup popgoal:political_goal_popup_window (samples by label).
`sh preview/restage.sh`, then `sh preview/render_batch.sh "review" armyleader:armyleaderwindow navyleader:navyleaderwindow operativeleader:operativeleaderwindow capturedleader:capturedarmyleaderwindow factioncommander:factioncommanderwindow commander:divisioncommanderwindow army:countryarmyview`.
Samples are in `preview/samples/<label>.json`. The old army render stacked all three tabs because it ran without its sample.
Then: judge at full size, a fresh reviewer per render, fix, commit, send the renders to the lead.

## Checked by numbers, no change
- Popups on plates (default confirmation, focus finished, research finished, facility captured, war message, peace summary): titles, wells and buttons centred on their plates.
- `diplomacy_foreign_manpower_popup_window/description` keeps the base game's maxWidth 525 from x 95 in a 586 px window; a long text would run past the frame. Not changed.

## Open
- Options checked by numbers: title plate, well, tabs and Back/Apply are centred on the 540 plate; no change. Not rendered.
- Capture boot A: text 11 to 12 px in Navy, Wings, Council of Captains (Events and Decisions read fine). Dead wells in Commerce/Works/Craft are the engine's full-height lists.
- Long tail (docs/plans/interface_r3/surfaces.md): countrystateview entry templates, countrypoliticsview entries, nationalfocusview templates and unitleaderwindow entries went to the design lane.
- Night lane's top-bar work is not this lane's to commit.

## Trailer capture faults (4 December, build 6eb06749b)
- Fixed in source, not built or captured: drill decision costs get `_blocked` and `_tooltip` text (d9758525a); decision sprites on 65x67 idea pictures take them at 32 px, `shrinkIdeaDecisionSprites` (d9758525a; the next build must pass the asset checks with the new `gfx/interface/decisions/zin/small_*.dds`); event window `seatBottom` 190 (picture and options were 14 px high).
- Also fixed in source, not built or captured: law slots and the four designer seats in Crown and Council draw ZIN pictures (`lawSlotPictures`; that the engine draws law slots by `GFX_idea_<law key>` is inferred, so check it first); all custom decision costs carry `_blocked` and `_tooltip`; occupied, regencies and subjects rows moved below the League plate; a long ruler name takes two lines at 18 px.
- Check by capture: the subjects row now ends 4 px lower than before, near the window foot.
- NOT fixed from the capture list: event window stray bottom pixels and minimise button; Events and Decisions category plates off-centre and cut headers on scroll; Council of Captains slot frames and button labels; Crown and Council spirit icon sizes and legend colours; research group still listed despite `hidden = yes`.
- Not this lane: country selection (design lane), top bar (night lane), Focus Completed badge art (assets).
- Failing before these changes: `ui_reskin` "committed tables agree", two `institutions` counts, two `mech_journey` ruling-trigger lists (`institutions.test` third too).
- No fault-free trailer fallback render exists.

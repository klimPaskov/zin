# Court and council windows: rebuild plan and status (court lane, interface round 3)

The court lane owns seven windows: Crown and Council (politics), Study (research), The Great Fairs (international market), Events and Decisions, League (faction view), Court of Whispers (intelligence agency) and Council of Captains (officer corps). The standard is section "The readability standard" of `04_capture_review.md` (K152, K156). The look is the event composition C the lead approved (`k156_event_window_C_1600.png` in the lead's notes folder).

## Resume here (19 November 2026, paused for the night on the lead's word: the account's weekly usage)

**Committed, all on `zin/integration-r3`.** Nothing of this lane is left uncommitted. The other modified files in the checkout (`surfaces.md`, `topbar_design_loop.md`, the portrait tools) belong to other lanes.
- **Focus layout (K189):**
  - all 98 regional and shared trees laid out (batches 1 to 15);
  - 3fdb6d878, the detached-block pass and `focus_regional_rows.test.mjs`;
  - ccf5fda08, the method as twelve steps in `hoi4-focus-trees` `references/layout-rules.md`, and the line-ending rule in `hoi4-shared-git-commit`.
- **Concept round (K199/K201/K202):**
  - eb23f36c6 the focus screen, f6935545e the first four court windows, 6053b0ce1 the K202 notes and the Whispers and Captains A concepts (`docs/assets/court_concepts_k199/`).
  - The owner chose the focus screen's B, the woad war table, with A's title plate (K205). The lanes choose the rest (K208).
- **Focus screen (K205):**
  - de87d48bf: the field on the kit woad ground tile, and walnut plaques from the new sheet `ui-focus-walnut`.
  - 0812fc8f1: the twelve filter glyphs freestanding gold, with no discs (K204).
  - The title plate stays: all 322 country and cosmetic names fit, the longest "The Path of The Marcher Captains" at 247 of 404 px (`C:\zr3\court_ck\title_measure.py`).
- **Court windows:**
  - 884911756: the negative sizes as the engine reads them (decision list, League tabs, the two peace conference heights), Crown and Council B and Events and Decisions B (woad wells, linen text);
  - 068b8d833: Study A (vellum cards);
  - 131068694: the Captains' closed spirit seats as kit wells.
  - The court tests pass (37), the reskin and research tests 72.

**Not seen in the game or a render.** Every change since 884911756 rides in the next build: no render or build was allowed tonight.

**Next steps, in order, after "resume":**
1. **The woad focus screen.**
   - Build only the four plaque rows into a scratch folder: `node C:/zr3/court_ck/plaques_build.mjs <dir>` (written, not yet run), and the filter glyph rows the same way.
   - Run the asset check on staged output (`tools/content/checks/assets.mjs --staged`).
   - Render Aenor's tree and one wide shared tree (the East Lands, 37 columns) in the scratch root `C:\zr3\court_pv\mods\zin` (730 MB of the mod's interface, gfx, fonts, localisation and focus files, copied; no junctions), beside concept B at 1600 and 1280.
   - Check the gold connector bars, the dotted links, the exclusion marker and the icon shine on the woad, and the plaques' light names in all states.
   - Send the sheet to the lead before it rides in a build. Delete the scratch root afterwards (the C: floor is 30 GB).
2. **The court windows by my picks:**
   - render Crown and Council B, Events and Decisions B and Study A, and correct them;
   - build League B (the banner field, flag slots and goal cards);
   - choose and build the Court of Whispers (A or B) and the Council of Captains (A, and a B to draw), looping per K208 and reading each critically (K202).
3. **The fault list** from build 27's capture (`C:\zr3\b28`), 24 points in the lead's notes folder (`court_faults_b28.md`). Still open:
   - d2: the stray small quill in Realm Spirit, the pillar bits under the law icons, the round crown and company forms;
   - d14: the empty Goals scrollbar, the same goal icon twice, the two unlabelled buttons;
   - d15: the green row state;
   - d16: the founding bar barely visible, the dark branch tiles;
   - d17: the tiny stat rows, the doctrine strip's gap, each block's arrangement;
   - d5: the empty contract field and the half-width tabs.
   - Done since the capture: d14 and d15's negative sizes, the pale pages of d2 and d15, d3's ground, plaques and filter discs, d4's bare rows, d17's grey seats.
4. **Open from 19 November:** whether both peace conference columns should reach the screen's foot (section "Negative sizes read as the engine reads them").

## Earlier resume note (17 November 2026)

**Done on 16 and 17 November** (section "The diplomatic popups and the peace conference"):
- 071257dd4 and 99e017dcb: build 15's ruler pass.
- 1ea7fe3e2: one writer for popupwindow.gui, the court's entry, with the kit lane's `data/ui/popups_kit.json` merged in (the kit lane owns `default_confirmation_popup` and `default_info_popup_window`).
- f856c4d30: the war declaration, release a realm and the peace summary on the kit.
- 11e11209b: the peace conference on the kit.

**The next capture must show:**
- **War declaration:** two equal banners in mirrored wells, the message on vellum, no emblems.
- **Release a realm:** the choices on a well with kit checks.
- **Peace summary:** the terms in `vic_22` on vellum.
- **Peace conference:**
  - whether the strip covers our top bar (point 8);
  - the action seats centred in their well (the render ignores `margin`; the game should put them 47 px from each side);
  - the chosen action crimson;
  - both columns closed at the foot with their lists down to Reset and End Turn;
  - the entries clear of the scrollbar.

**Left:**
- The standard diplomatic popup (`diplomacy_standard_popup_window`) waits on the lead's look at `court_popup_diplomacy.png`.
- Events and Decisions' plates under the engine-sized scrollbar need one capture with the plates at 470 px.
- The spymaster button's words ("Seek the Post of Master of Whispers", 189 px in a 158 px tablet) are for the game-words file.
- The three crowns in Realm Spirit, the popups and subwindows not yet captured, and the category icon forms stand as before.

**Build 15's pass (K183)** is in section "Build 15" (the commit after c884a01ff):
- the faults with their pixel positions and fixes;
- the open item, Events and Decisions' plates under the engine-sized scrollbar.

The next capture must also show:
- Study's slots as wells, four whole rows clear of the bar;
- the Captains' "Tactics" tablet and the spirit seats as tablets;
- the League's tokens on dark wells and its council band whole;
- Found the Court as a tablet and the agents undimmed;
- the Fairs' emblems on their own wells.

The assets check now expects 13 SPRITE_SHADOWS_VANILLA warnings: the six empty seats, the tactic button and the six spirit states.

**Done and committed before K183.** The lead has taken 685e4a444, a336e1b01 and fe6fa6191.
- **685e4a444, the 23 faults of the fourteenth build** (section "Build 14"):
  - engine-shown elements draw the blank;
  - the court tablets are four-frame strips with the no-disable shader;
  - tab labels are in `hoi_18mbs`, and the Fairs tabs are in the market's frame order;
  - `research_production` has `hidden = yes`;
  - the layout fixes in all seven windows.
- **a336e1b01, old sprites and engine facts.** 80 old chrome sprites of `kit_names.md` are kit pieces (`kitSwaps`, `ui_court.mjs` `kitSwap`). The 20 left are named in `court_windows.test.mjs` `OLD_LEFT` (section "Old sprites on kit pieces"). The engine facts are in `kit.md`, section "Engine facts".
- **fe6fa6191, the decision row.** It is the kit's art at its base texture (ad78e71c0).
- Earlier: the K182 court art, the kept advisor source (fe351f0a9), the League tabs, and the empty-seat tiles (route 1 holds).

**Not run.** No full stage of 685e4a444 or later in this lane's worktree: there was no disk for it. The lead runs every lane's gates before the build.

**The next capture must show:**
- **Crown and Council:** one slot group, no scrollbar, the seven seats inside the vellum. The focus bar ends inside its card. No crossed keys. The three action tablets are woad, and a disabled one is the kit's dimmed frame, not steel.
- **Study:** readable white tab labels. Kit rows that touch, each with the kit seat, and no slab.
- **The Great Fairs:** one tab open at a time; the pledged values on a dark well; the notice in the middle of the list.
- **League:** the locks over the emblems only; Claim Leadership and Members at 144 px with their labels clear of the ends; the flag off the rail; the initiative in gold with no well.
- **Events and Decisions:** no band under the title; "Events" in the checkbox labels' face; the category picture inside its band; the decision rows in the kit's three states.
- **Court of Whispers:** woad branch cards with light names before the founding; no arch under Found the Court; readable tab labels.
- **Council of Captains:** the spirit seats as kit slots with no glow; the preferred tactic on the tablet, dimmed when disabled; the fleet's figures in two rows of five.
- **Everywhere:** whether frame 4 of a four-frame strip is the engine's disabled frame (point 3 of Build 14).

**Open:**
1. **The three crown medallions in Realm Spirit** (Build 14, point 5). Read the save the lead takes in the next capture run for Aenor's active ideas and modifiers, and name them.
2. **The popups and subwindows not yet captured.** Most of the 80 kit swaps lie there (the adviser and spirit pickers, the rule and goal pickers, the manpower and theatre panels, schemes and cipher targets, the subjects, exiles and occupied-lands lists, the HQ templates). Each needs its first capture and a K181 pass.
3. **The decision categories' two icon forms**, a landscape picture and a round token (Build 14, point 17). The art is the content lanes' to unify; the band holds either.

## Status (15 November 2026)

Each window has a composition over its real capture (build ab8501726); the lead approved all seven on 15 November 2026 and set the wiring order: Crown and Council, Events and Decisions, Study, Council of Captains, League, The Great Fairs, Court of Whispers. All seven are wired (see their sections); the real-game check follows the lead's next build. No art is requested: the image route's sign-in is revoked, and every plate draws the kit's pieces (`docs/plans/interface_r3/kit_names.md`), which `modules/ui_kit.mjs` defines on stand-in textures until the kit's art is cut. The compositions are `court/<window>_composition.jpg` (reduced copies; the 1600 x 900 originals are in the lead's notes folder as `court_*_1600.png`).

| Window | Capture | Composition | Lead's word |
| --- | --- | --- | --- |
| Crown and Council | d2 | `court/politics_composition.jpg` | approved, wired |
| Study | d4 | `court/study_composition.jpg` | approved, wired |
| The Great Fairs | d5 | `court/fairs_composition.jpg` | approved, wired (one deviation) |
| Events and Decisions | d15 | `court/decisions_composition.jpg` | approved, wired |
| League | d14 | `court/league_composition.jpg` | approved, wired |
| Court of Whispers | d16 | `court/whispers_composition.jpg` | approved, wired |
| Council of Captains | d17 | `court/captains_composition.jpg` | approved, wired |

The lead's brief named League, Decisions, Whispers and Captains as d18 to d21; in ab8501726 they are d14 to d17 (d18 to d21 are tooltips and the Chronicle).

## How the compositions are made

`court/compose/` holds the scratch scripts (Node, run from any folder; they read the repository, the captures and the lead's notes folder by absolute path and need `tools/node_modules/sharp`). `bmfont.mjs` draws text with ZIN's applied font atlases (`gfx/fonts/*.fnt` and their uncompressed DDS), so sizes are the game's. `kit.mjs` cuts the stand-in materials from the event composition C (walnut frame and gilded corners, navy title plate, navy tablet in its normal, amber and crimson states, vellum edge, picture recess, scrollbar) and blank vellum from capture d16, and measures every text it draws: the ground is the median of the text box before drawing, the ratio is WCAG, the deviation is the luminance deviation of that ground. Each `<window>.mjs` writes `<window>_1600.png` and `<window>_measure.json`; the measurements are copied beside the scripts. Compositions are layout proposals, not shipped art: the shipped textures come from generated pictures through the builder.

## Faces (measured from the applied atlases)

| Face | Line height | Capital height | Use |
| --- | --- | --- | --- |
| hoi_18mbs | 18 | 11 | labels, values, buttons (the minimum, rule 6) |
| vic_22s | 22 | 13 | descriptions (regular Alegreya) |
| hoi_22tech | 21 | 13 | names, tabs, primary buttons |
| hoi_24header | 24 | 13 | group headings, names that lead a plate |
| hoi_36header | 36 | 18 | window titles (gold, `Y`, on the title plate) |
| vic_22 | 22 | 12 | reading text on vellum (ZIN's Alegreya regular; its bitmapfont entry is in `interface/zz_zin_textcolors.gfx`; the kit's reading face since 01cf200dc) |

Every face here is ZIN's own atlas under the base game's face name (K130, `data/ui/fonts.json`). The compositions drew descriptions in vic_22s, which has no bitmapfont entry, and hoi4_typewriter22 is a display face (Cormorant); reading text is wired in vic_22, the text-role face of about 22 px.

hoi_16mbs (capitals 10) and hoi_20b (capitals 10) fall under rule 6 and are not used for text the player reads.

## Content budgets and layouts

### Crown and Council (800 x 626 under the top bar; ends inside 720 under the taller 92 px bar of K174)

Reads: the ruler (portrait, name), the ruling alignment and elections, the four alignment shares, the current focus and progress, the league, the realm's spirits (Aenor carries 11), the three laws, the advisor seats (three political, one theorist, six staff), three actions. Presses: Roots and Sign, close, focus card, league line, power balance, each spirit (tooltip), each law and seat, the three actions.

Two columns. Left (360 px): portrait in a recess with the name on vellum; one vellum plate with the alignment (emblem, name, elections), the pie and the shares as a legend with values right-aligned; the focus card; the league line; the three actions as full-width tablets. Right (388 px): Realm Spirit band over a vellum well of two rows of six at 56 px; then Laws & Government, Research & Production, Military Staff, each a band over a vellum row of six slots. Laws stay round (the base game's law family is round); empty seats are tablets, not a hooded figure. The engine's scrollable `ideas` grid moves to the right column with entries 388 x 118.

Measured: 23 texts, ratios 6.7 to 14.7, deviation at most 0.046.

**Wired (data/ui/court_windows.json, the countrypoliticsview.gui override):** the window is 800 x 626 and opens at the kit's `TOP_BAR_HEIGHT` (78 today, about 92 with the taller bar of K174, which ends it at y 718). With the designer group hidden, the left column carries the portrait well (20, 72), the name on vellum (20, 300), the alignment plate (200, 72, 180 x 270) with the emblem, ruling alignment, elections, the base game's pie and the four shares, the focus card (20, 350, 360 x 92, the size of the engine's goal button, 259 x 83), the league line (20, 448) and the three actions as 36 px tablets (498, 538, 578). The right column carries the Realm Spirit band and its vellum well (two rows of six slots, 62 x 66) and the idea categories (392, 264, 388 x 348): Laws & Government with seven slots (the three laws, three political seats and the theorist seat) and Military Staff with six, each 156 high under its band. The subject's autonomy bar sits at the column's foot when the realm is a subject. Faces: title hoi_36header (gold, Y), ideology hoi_24header (b), names and buttons hoi_22tech (W on woad, b on vellum), shares and elections hoi_18mbs (b). The Roots and Sign page covers the right column (392, 256, 388 x 344) in vic_22 with ink. Tests: `tools/content/court_windows.test.mjs`.

**The lead's decisions (15 November 2026):**
- The Research & Production group is hidden: ZIN defines no designer or concern ideas, and empty base-game slots with base-game pictures are a vanilla remnant (K130). `modules/ui_court.mjs` writes `common/idea_tags/00_idea.txt` from the installed file with research_production's ledger hidden; its theorist seat, which ZIN's chiefs (`common/characters/zin_chiefs.txt`) fill, moves to government so no theorist is lost. Reversible: remove `ideaTags` from court_windows.json and the dispositions row, and the vanilla categories return, for instance once ZIN has its own craft patrons.
- The pie's shares must differ: Light is pale sky (196, 214, 236) instead of gold-tan (`modules/ideologies.mjs`; spec `docs/specs/00_foundation/02_ideologies_and_politics.md`), so it no longer reads as Dominion's gold. The colour also tints the ideology map mode.
- The law pictures stay round.

**Pending for Crown and Council:**
- The empty seat as a seat to fill, with a faint emblem of its office: the empty-slot pictures (`GFX_idea_slot_<slot>`, today ZIN's hooded figure) need new art, blocked until the image sign-in is restored. The engine already names the office in the empty slot's tooltip.
- The offline renders (`hoi4.gui_render`) of these windows show geometry only: they ran on a scratch mod folder whose `gfx/` was a directory junction, which the renderer does not follow, so every texture reported "not found" (the Agent Tools owner confirmed ZIN's DDS decode fine; issue #218). A render with textures needs the applied mod folder or copied textures; the look is judged on the real game after the next build.
- The spirit grids: neither the offline wiki (`hoi4_wiki/idea_modding.md`) nor the installed defines say when the engine switches from `spirit_grid` to `spirit_grid_over_defined`. The base game sizes them as one row of six (354 x 68, slots 59 x 68) and two rows of ten (330 x 68, slots 33 x 34), which reads as a switch when the spirits no longer fit the large grid. Both grids are therefore set in the same 372 x 132 well: the large one holds two rows of six (slots 62 x 66, Aenor's eleven fit), the small one four rows of twelve (slots 31 x 33, a realm with twenty fits in two rows). If the engine switches at a fixed count above six instead, Aenor's eleven show in the small grid; the real game decides, and the note is to be corrected then.
- `vanilla.test.mjs` needs a staged build and was not run; the assets check on a stage of the kit, the Chancery sprites and the three changed files added no finding.

### Events and Decisions: wired

The countrydecisionview.gui override (data/ui/court_windows.json): 550 px under the bar, full height, a list that scrolls in the kit's scrollbar. The title on the kit's title plate in gold; the event filters on one vellum plate in one row (hoi_18mbs, ink); each category a band (40 high) with its picture icon, its name in hoi_24header (linen) and its track and collapse controls; each description on vellum in vic_22 with ink, beside its picture; each decision and event on the engine's own row ground (its state frames stay), name in hoi_18mbs to x 324 at most, the cost right-aligned in one column ending at x 432 in plain, targeted and timed decisions alike (the lead's note), timers in the same column. Tests: `court_windows.test.mjs` (one cost column, every face 11 px capitals or more, kit pieces only).

### Study (550 x 600)

Reads: the slot count, limited bonuses, study speed, and per slot the art's name, its picture, progress, days left and bonus. Presses: the two tabs, each slot (opens the tree), close. Tabs as tablets (selected crimson); bonuses and speed on one vellum plate with the scholars picture; four slot cards of 90 px on navy (the engine draws one background for an empty and a filled slot, so both share the navy ground and light text); more slots scroll.

Measured: 15 texts, ratios 5.4 to 14.6, deviation at most 0.022.

**Wired:** the countrytechnologyview.gui override moved from `data/ui/research_ui.json` (lane W3's Chronicle swaps) to `court_windows.json`, so all seven court windows use one engine. 550 x 616 under the bar, ending at y 694. Title plate (gold title); the two tabs draw the kit's engine-ordered tab (`GFX_zin_kit_tab_engine`, frames selected then normal), because the engine sets these tabs' frames itself (frame 1 open); the kit's ordinary tab draws its selected state at frame 3 and would show the open tab as the plain one. One vellum plate (20, 116, 510 x 92) with the scholars, limited bonuses and study speed in ink (labels hoi_18mbs, values hoi_24header). The slots: 92 px kit tablets in a list that scrolls in the kit scrollbar (four show; more scroll), the art's picture at the left, its name in hoi_22tech, the days right-aligned at x 496, the progress under the name. An empty slot keeps the engine's pulsing glow (475 x 78, two frames), now centred over the whole tablet and drawn under the words, so when nothing is studied the empty slots with "Choose an art to study" are the strongest thing in the window (the lead's note). Superseded in build 14: the reskin's glow is an opaque slab, so it draws the blank and each slot is the kit row with the kit seat (point 7 below). The Chronicle textures `GFX_zin_research_strip`, `_window` and `_title` are no longer drawn by any window (the focus tree still uses `_body` and `_section`); lane W3's module still defines them.

### The Great Fairs (550 x 606)

Reads: pledged values, craft surplus, gear counts, charters count, contracts. Presses: Buy and Sell, Fair charters, Fair options, Purchases and Sales, each contract, Send Envoys. The contract list well holds the painted fair (`art/source/ui/windows/great_fair_panel.png`) behind it, so an empty list is the picture with its notice on a vellum ribbon; contract cards are opaque and cover it as they come.

Measured: 14 texts, ratios 7.0 to 14.5, deviation at most 0.032.

**Wired, with one deviation from the composition:** 550 x 606 under the bar (ends at y 684): kit frame and title plate (gold title), the pledged values and craft surplus on one vellum line in ink, the Buy and Sell tabs (their own engine sprites), the painted fair with Fair charters and Fair options as kit tablets on its cloth, the Purchases and Sales filters, the contract list in a dark kit well scrolling in the kit scrollbar with its notice on a vellum ribbon in ink, Send Envoys as a kit tablet at the foot. **Deviation:** the painted fair stays the overview panel above the list instead of lying in the contract well behind the notice: the picture is `GFX_zin_great_fair_panel`, 540 x 140, cut by `modules/ui_military.mjs` from `data/ui/military_ui.json` `pictures`, whose fitter only repeats cloth or resizes; a picture at the well's size needs a crop step there (a follow-up for the lead to place).

### Events and Decisions (550 x full height; a list that scrolls)

Reads: the event toggles, per category its name, picture and description, per decision its name and cost. Presses: toggles, track and collapse per category, each decision, its mission scroll. Category names on navy bands; descriptions in vic_22s on vellum beside a recessed picture, the card only as tall as its text; decisions as 40 px navy tablets, amber on hover.

Measured: 27 texts, ratios 8.1 to 14.6, deviation at most 0.036.

### League (550 x 596)

Reads: league name, manifest and its progress, initiative, global rank, council weight per member, goals per term. Presses: leave, Claim Leadership, Members, the section tabs, each goal. Emblem in a recess with the figures on vellum; council weight on vellum (pie, member banners with shares, two tablets); section tabs as tablets (selected crimson); goals in three columns, each goal a vellum card.

Measured: 19 texts, ratios 6.9 to 14.5, deviation at most 0.029.

**Wired (a new override, `interface/factions/countryfactionview.gui`, added to the closed list of `lib/ui_plan.mjs`):** the engine fills the five sections (goals, charters, research, armed forces, intelligence) by tab and sizes their lists, so the layout keeps the base game's geometry: 550 x 596 under the bar (ends at y 674), the kit frame and title plate (gold title), the council weight under its own band (label in hoi_22tech, linen), the sections on a dark kit well where the engine's light text reads, every 16 px label in hoi_18mbs. The engine-filled names (GOAL_NAME, RULE_NAME, FPP) are emptied and the portrait template takes the mod's blank, as in the other overrides. Six labels get ZIN text from `court_windows.json` `loc` (a replace file staged by `modules/ui_chancery.mjs`): four whose base-game lines in `factions_l_english.yml` start without the leading space the build's checks read (FACTION_UNLOCK_BUTTON, FACTION_UPGRADE_DOCTRINE, REQUEST_FACTION_MANPOWER, REQUEST_FACTION_MANPOWER_BUTTON), and the two theatre buttons, which have no English text even in the base game.

### Court of Whispers (550 x 606)

Reads: founding progress and days, the five branches, agent counts and the hiring note, the scheme list or its notice. Presses: Found the Court, each branch, Schemes and Seals and Codes, show unavailable, each scheme. Founding on one navy tablet; five branch tablets; agents row; tabs; the scheme list on one vellum plate.

Measured: 23 texts, ratios 6.9 to 15.0, deviation at most 0.023.

**Wired (restyled on the base game's geometry):** the engine places the founding, branches, agents and schemes by the file's own constants (`@window_width`, `@operatives_height`) and fills them, so the layout keeps them and takes the kit's frame and title plate (gold title) over lane W4's Chancery grounds: 550 x 606 under the bar (ends at y 684), section titles in hoi_22tech, the branch names and counts in hoi_18mbs, every other 16 px or typewriter label of the main window in hoi_18mbs, the Schemes and Seals tabs in hoi_22tech. The five branches share one card template (`upgrade_button`, ground `GFX_agency_branch_upgrade_button`, 99 x 80), which has no element for a picture of its own branch.

### Council of Captains (550 x full height; scrolls, the three commands fit at 900)

Reads: the four chief seats, per command its chief, picture, three spirits and fourteen figures. Presses: each seat, Commanders, Captains or Sea-Lords, each spirit. Seats as tablets with an empty state; each command a band, a recess row, and its figures on vellum in two aligned rows of seven (icon, value right).

Measured: 53 texts, ratios 11.1 to 14.7, deviation at most 0.013.

**Wired (restyled on the base game's geometry):** the engine moves this window's rows by code offsets (`spirit_row_offset`, `no_taog_offset`), so the layout keeps the base game's positions and takes the kit's grounds: the frame and title plate (gold title); the high command and theorist seats on one vellum plate; each command (host, fleet, eyries, special forces) on a kit well under its own band, its name in hoi_22tech (linen), the commander and captain rosters in hoi_18mbs; the figures on a dark well, as the engine writes them light. Every label of the 16 px face in this file moves to hoi_18mbs (one-digit badges and empty icon buttons excepted). The base game's header strip, seat strip, bottom strip and command banners are hidden.

**The lead's notes, and what the engine allows:**
- The figures: each is a `modifier_entry` of `interface/countryarmyview.gui`, a template the engine shares with the army overview (the economy lane's file). It holds only an icon and a value, so a written label cannot be added; the engine already gives every figure its tooltip with the modifier's name and value. The economy lane is asked to set `modifier_value` in hoi_18mbs, which reaches these strips too.
- The empty seats: each seat (`army_chief_entry`, `navy_chief_entry`, `air_chief_entry`, `high_command_entry`, `theorist_entry`) carries the engine's office mark (`advisor_type_icon`, the chief and theorist strip) and the engine's tooltip naming the office. The seat picture itself (today the hooded figure) becomes the kit's `GFX_zin_kit_slot` with an office emblem when the art is drawn (see the art list).

## The top bar's height (K174)

Every court window opens under the top bar at the kit's `TOP_BAR_HEIGHT` (`data/ui/kit.json` `screen.topBarHeight`, 78 today): each override names its root in `underTopBar` (applied by `modules/ui_layout.mjs`), and its own `position` and `show_position` write `y = 0`, which the kit's height replaces. Crown and Council was cut from 634 to 626 px (the spirit well, the idea list and the action rows each a little tighter) so that it ends inside 720 under the taller bar of about 92 px; the others end at y 708 or above. A test holds both rules.

## Build 12: refused keys and the scrollbar's room (16 November 2026)

**Refused keys.** The twelfth build's error.log refused 24 lines in the court windows, all `alwaystransparent` on a `containerWindowType`:
- decisions 33, 100, 246;
- intelligence 33;
- officer corps 364, 374, 596, 775, 953, 1082;
- politics 54, 64, 74, 84, 94, 104, 114, 838;
- technology 76, 167;
- factions 36, 165;
- market 33, 180.

A container takes no such key in 1.19.4. Every decorative plate (title, bands, wells, notices) now puts `alwaystransparent = yes` in its `background`, as `advisorroleselectionview.gui` line 54 and `battleplantools.gui` line 403 do.

The politics goal `Background` had `hide = yes`, which no base game background writes; it now draws the transparent `GFX_zin_technology_blank`.

A test (`court_windows.test.mjs`) reads every `.gui` of the installed game, subfolders included. It fails on any key a court window writes that the base game never writes for that element type.

**The scrollbar's room.** The kit bar (`zin_kit_vertical_slider`, an `extendedScrollbarType` keyed like `right_vertical_slider`: upper right, x -5, 18 wide) covers the right 23 px of a scroll area. Plates may pass under it as in the base game; texts and controls now end at least 4 px before it.

| Window | Scroll area, bar from | Fault (right edge) | Now |
| --- | --- | --- | --- |
| Events and Decisions | `decision_grid_container` 518, bar 495 | select button 465 to 505, timer icon to 504, the locator's zoom icon 462 to 502, the Criers label to 495 | the rows' right group moves 20 px left with the base game's spacing: cost 312 to 412, timer text 385, track box 417, select 445 to 485, timer icon centre 472; names 248 wide (locator 375), zoom icon 442 to 482; the category header's track box 428 and collapse button 460 to 484; Criers label 72 wide (to 487) |
| The Great Fairs | `contracts_grid_container` 510, bar 487 | the cancel button (anchored right, x -40) 469 to 500 | contracts 480 wide (slot and entry): cancel 441 to 472, subsidy count at 380 |
| Crown and Council | `ideas` 388, bar 365 | the category name box and band 0 to 388 | band and name 360 wide |
| Study | `slots_window` 550, bar 527 | none: the days-left text ends at 516 | unchanged |

A second test fails on any text, button or icon of these lists that reaches the bar.

## Build 13: the fault pass on the real captures (K181, 16 November 2026)

The lead's captures of the thirteenth build (`C:\zr3\b13`, 1600 x 900, Aenor), each read at full size and at 2x. Pixel positions are the captures' own. Every fault is fixed in `court_windows.json` unless the row says otherwise.

**All seven windows**
- **A. Title under the corner carving:** the title started at x 40 under the frame's corner acanthus (x 42 to 60, y 120 to 145).
  - The plate now sits as the economy windows lay theirs: x 24, y 8, 400 x 40 (Crown and Council 480; League at y 4, because its header panel starts at window y 45).
  - The title is `hoi_24header`, centred in a box from x 56 to the plate's end.
- **B. Stray dash by the close button (x 480 to 492, y 131):** this was the frame's own inner rule between the plate's end (x 480) and the close button (494).
  - The close button is at (-48, 12) and the plate ends at 424, so the rule runs 78 px.
  - In Crown and Council the rule runs 28 px from the plate to Roots and Sign. The rules mark meets that tablet, and 28 px run on to the close button.
  - The kit lint's L10 and L11 check both in a test.
- **The engine draws a nine-slice at its .gfx size:** the economy lane found this. Their `sizeKitPieces` in `modules/ui_layout.mjs` gives every sized kit piece its own sized copy, which fixes the "flat slabs" of Study, the Fairs and the Captains' wells.
- **The kit scrollbar everywhere:** every base game `right_vertical_slider` is now the kit's (`templateSprites`), and so are the Court's three `right_vertical_slider_intel` lists.

**Crown and Council (d2)**
| # | Fault | Now |
| --- | --- | --- |
| 1 | empty title plate | the plates were inserted after `pol_view_bg`, which comes after `political_title`, so the plate covered the realm's name; they now follow `production_header_bg` |
| 2 | Roots and Sign a flat dark box (536-684, 113-140); the rules mark on the frame corner | a kit tablet 156 x 32 at x 532 (`ui_chancery.mjs`); its page uses kit vellum, band, close and scrollbar; the rules mark at x 690 |
| 3 | "Realm Spirit" left of its band's end (393 against 400) | centred on the band |
| 4 | spirits packed, rows touching (245-275) | six at 62 x 66 at y 39, centred; more than six, eight to a row at 40 x 42 from x 34 |
| 5 | seventh law cut at 760, against the bar | slots 50 apart from x 4: the seventh ends at 354, the bar starts at 365 |
| 6 | a 58 px pie in 150 x 250; legend on the rim (417); a smear behind "Dominion (60)" | the court's own 84 px pie (`GFX_zin_court_political_chart`, `zin_court.gfx`), centred under the ideology, without the base game's ring; the legend ends 16 px above the rim; the engine-shown ruling-party highlight draws the transparent blank |
| 7 | "Choose a Focus" a flat dark slab with a 1 px line | the card on vellum; the button is a kit tablet 244 x 52; the bar is the kit's ground and fill (`GFX_zin_court_goal_progress`, 232 x 12); the drop button is the kit's close |
| 8 | a dark square on the league band (212-243, 541-572) | the row is one kit tablet 360 x 44 (both faction buttons); view-factions is a small kit tablet at the row's right end |
| 9 | "Sworn Regencies" grey steel between two navy bands | all three are the same kit tablet; the grey is the tablet's disabled frame (no regencies to manage), which looked segmented in the capture (reported to the kit lane); build 14 found the grey is the shader's, not the frame's (point 3 below) |
| 10 | "Manage subjects" in the lower-left carving (665-690) | the three tablets start at x 56; their base game icons (on the tablets' gilt ends) are gone |

**Study (d4)**
| # | Fault | Now |
| --- | --- | --- |
| 1 | empty band (155-185); tabs cut at 205, "Circles" cut at 548, both red | tabs at y 54 to 90 under the title, centred as a pair (95 to 271, 279 to 455), drawn as a plain two-frame sprite of the kit's tab (`GFX_zin_court_tab`), so only the open one is red; summary and slots start at y 96 |
| 2 | slots flat navy slabs, empty icon seat, thin bar | the sized kit tablet, the kit's slot as the art's seat, the kit's bar 380 x 12 (`GFX_zin_court_research_progress`) |
| 3 | lower carving over the last slot (650-700) | the list ends at window y 556 |

**The Great Fairs (d5)**
| # | Fault | Now |
| --- | --- | --- |
| 1 | the pledged vellum cut off; the surplus runs onto the wood | a container background sized to the row (the icon drew it at 384 x 192) |
| 2 | Buy and Sell flat slabs from 17 to 533 | the kit tab (selected first) at 176 x 36, centred as a pair |
| 3 | the picture's rule crossing both rails (8-545) | the picture fitted to 500 x 130 at x 25 (`military_ui.json` pictures); its two tablets inside it |
| 4 | empty band (440-490) | the contract list starts under the picture (286) and ends at 516 |
| 5 | Send Envoys on the bottom rail, a grey box | a kit tablet at window y 530 |

**League (d14)**
| # | Fault | Now |
| --- | --- | --- |
| 1 | title cut, plate under the header panel, an icon on the plate's ornament | the plate at y 4 to 44, above the panel (45); the leave button now lies right of the shorter plate |
| 2 | council label on the band's left edge | centred on the band |
| 3 | Claim Leadership and Members in gold rope | kit tablets 128 x 32 |
| 4 | five tab plates with dashes and padlocks | the kit's engine tab at 96 x 36, five across (27 to 523), each named (Goals, Rules, Study, Campaigns, Intrigue); the pictures are still to be drawn (art list) and are hidden; the locks sit at the tab's right end |
| 5 | grey "0" box; a chart glyph before Medium Term only; base game scrollbar; empty lower goals field | the initiative on a kit well; the three term marks hidden; the kit scrollbar; the goals field stays: it is the section the engine fills for every tab, and rules and research lists are longer than the three goals |

**Events and Decisions (d15)**
| # | Fault | Now |
| --- | --- | --- |
| 1 | text on the vellum's rim (x 32, x 30) | text 26 px in |
| 2 | category picture over the band's left end (25-92) | the band starts at x 84, the name centred on it |
| 3 | rows plain and one with a gold rule; heavy white map marks | the gold rule is the engine's frame for a decision the realm can take now (the red costs mark the ones it cannot afford); the map marks at 0.8 |
| 4 | no bottom rail; content to 895 | asked of the economy lane: `underTopBar` should write a full-height root as the screen's height less the bar (their file; their windows have the same overflow) |

**Court of Whispers (d16)**
| # | Fault | Now |
| --- | --- | --- |
| 1 | amber headings on walnut | light text centred on a kit band |
| 2 | old tan cells, text touching both edges, paperclips | each branch a kit tablet 96 x 76 (the paperclip was in the base game's card); names in light text 8 px in |
| 3 | pale tabs on tan | the kit tab, centred as a pair |
| 4 | white notice on cream | dark ink; the box 440 wide |

**Council of Captains (d17)**
| # | Fault | Now |
| --- | --- | --- |
| 1 | percentages clipped ("-509", "6(") | asked of the economy lane: the shared `modifier_entry` value box (x 30, 46 wide, to 76) ends by 70 so it fits the court's 72 px slots |
| 2 | portraits over the vellum's rim; a slate box on it (410-500, 150-196) | the seats 24 px lower, inside the vellum; the preferred-tactic button a kit tablet |
| 3 | dark blobs over the bands' left ends (22-110, 228-270) | the base game's chief marks hidden |
| 4 | spirit seats on a speckled ground | the kit's slot; the speckled ground and winged frames gone |
| 5 | Commanders, Captains, Sea-Lords in gold rope | kit tablets 128 x 30 |
| 6 | runs off the screen; base game scrollbar | the scrollbar is the kit's; the height waits on the same `underTopBar` change as Events and Decisions |

**Art still to come (K182):** the League's five section pictures, the Court's branch card ground and the empty seats' office emblems. Their places are kept and their stand-ins are text and kit pieces.

## Build 14: the second fault pass (K181, 16 November 2026)

The lead's 23 points on the captures of the fourteenth build (applied 4973b8b06; `C:\zr3\b14`, positions at 1600 x 900).
The six office tiles show on the Captains' empty seats: the engine keeps the redefinitions of `zin_court.gfx` (route 1 holds).

Three engine facts found on these captures, each now a test in `court_windows.test.mjs`:
- **The engine shows some elements whatever their `hide` says.** The exiles' crossed keys, the focus bar's frame, the empty-slot glows of Study and the Court, the opacity layer over the Court's branches, and the spirit seats' glow and placeholder all drew in this build. Each of them now draws `GFX_zin_technology_blank`.
- **The button shader greys a disabled button whole.** `buttonstate.lua` turns the kit tablet's woad, walnut and gilt to one grey, so Sworn Regencies, the preferred tactic and Claim Leadership read as steel. A court button the engine may disable is now `GFX_zin_court_tablet_<w>x<h>`. It is the kit tablet's four frames (normal, hover, pressed, disabled) as a plain strip at the button's size, cut by `ui_court.mjs` from the kit sheet, and drawn with `buttonstate_nodownordisableeffect.lua`, as the base game's `_no_disable` sprites. A disabled button then shows the kit's own dimmed frame. That frame 4 is the disabled frame follows the base game's four-frame buttons (`GFX_preset_button_open`, whose frame 4 is the greyed one). The next capture confirms it.
- **`hoi_22tech` draws at a quarter alpha**, as the top bar lane found (`ui_topbar.test.mjs`). The tab labels in it read as dark text on the tab, so every court tab label is now `hoi_18mbs`.

| # | Window | Fault | Change |
| --- | --- | --- | --- |
| 1 | Crown and Council | Laws and Research rows past the vellum's rim and onto the bar; a scrollbar on a mostly empty panel | `research_production` gets `hidden = yes` (`ui_court.mjs` `ideaTagsOverride`): its `ledger = hidden` hid it only from the statistics ledgers, and the window listed it. One group (seven seats) fits, so the panel has no scrollbar. The band runs from x 14 and the seven 50 px slots from x 19 to 369 of 388 |
| 2 | Crown and Council | the focus bar ran out of the column to x 392 | the bar is 176 wide from x 172, ending at 348 of the 360 card; the base game's frame draws the blank |
| 3 | Crown and Council | Sworn Regencies a steel plate | the court tablet 324 x 36 on all three action buttons |
| 4 | Crown and Council | crossed keys left of Sworn Regencies | the exiled-governments icon (and the other two action icons) draw the blank |
| 5 | Crown and Council | three crown medallions and a small quill among the spirits | not court art. The quill is `zin_development_modifier`, a 32 x 32 state-modifier icon (`gfx/interface/zin/art/state_modifier/`) on a country modifier, drawn among 64 px pictures. Two of the second row's pictures are the same `house_first_light.dds`. Aenor's three court modifiers use `ledger_coins`, `mask_veiled` and `house_first_light`. The three crowns are none of the court's sprites, of the round law pictures, of the unknown idea's or of the catalogue's fallback. Which spirits they are needs Aenor's active ideas from a save of the capture run |
| 6, 19 | Study, Court of Whispers | tab labels unreadable | `hoi_18mbs` on all four tabs; the open tab is the kit's crimson, the closed one woad |
| 7 | Study | flat slate slots and a gap between rows | the slab was the empty-slot glow: the reskin fills it with an opaque chronicle cell over the whole row. It draws the blank now. Each slot is the kit row (sized by `ui_layout.mjs`) with the kit seat, and is 96 tall like its grid slot, so the rows touch |
| 8 | The Great Fairs | Buy and Sell both open | the market's tabs show frame 1 when closed and frame 2 when open (`Access_&_buy_equipment.dds`), unlike `GFX_tab_large`. The Fairs draw `GFX_zin_court_market_tab`, the kit tab in that order |
| 9 | The Great Fairs | dark icons on the vellum | the pledged values lie on a kit well in light text |
| 10 | The Great Fairs | an empty navy block with one small notice | the notice's own plate is gone, since it would stay under the contracts once they fill the list. The notice is light text in the middle of the 230 px list |
| 11 | League | padlocks over Study and War | `locked_icon.dds` is 76 wide with its 38 px lock in the middle, so each lock lies at the emblem's x less 22, its middle on the emblem's |
| 12 | League | Claim Leadership wider than its plate | the council's banners close up from 55 to 52 px. Claim Leadership and Members are the court tablet at 144 x 32 from x 386 to 530, the label kept in `hoi_18mbs` |
| 13 | League | the leave-league flag on the frame's top rail | moved into the header, below the initiative and above the rank |
| 14 | League | the initiative token a style of its own | its horn and a gold figure on the walnut, as the rank reads; no well |
| 15 | Events and Decisions | an empty walnut band under the title | the list starts at y 52 |
| 16 | Events and Decisions | "Events" larger and lighter than the checkbox labels | `hoi_18mbs` in ink, on the checkbox labels' baseline (y 26) |
| 17 | Events and Decisions | the category picture outside its band, and two forms | the band runs the row's width (x 4 to 500) and holds the picture at its left end. The two forms are the categories' own icons: The Scattered Crowns has a landscape picture and The Golden Court a round one. The content lanes would have to choose one form |
| 18 | Court of Whispers | near-black branch cards, dim names | the base game lays `GFX_opacity_layer` over the branches until the Court is founded. It draws the blank, so the woad card and its light name show |
| 20 | Court of Whispers | an old dark arch under Found the Court | the base game's `empty_agency_slot_glow`, which ZIN ships no art for. It draws the blank |
| 21 | Council of Captains | white bursts on speckled blue in the spirit seats | `GFX_spirit_glow` and the `GFX_placeholder_bordered` placeholder draw the blank, so the kit slot alone shows |
| 22 | Council of Captains | a slate rectangle on the top vellum | the preferred tactic button, disabled and greyed by the shader. It is the court tablet at 92 x 52 |
| 23 | Council of Captains | the fleet's second row three cells and an empty well; "4" without a percent | the "4" is the naval invasion capacity (the landing boat with a plus), a count of divisions. Its row neighbours are the plan capacity (1) and the preparation days (60). The fleet's ten figures stand in two rows of five |

## Build 15: symmetry, cut-offs and contrast (K183, 16 November 2026)

The owner on builds 14 and 15 (K183): the buttons "blend weirdly or have bad contrast with the background", "small misalignements and asymmetry", "harsh clipping and cutoffs". Measured on `C:\zr3\b15` (d2, d4, d5, d14, d15, d16, d17; 1600 x 900, every window at x 0, y 92) with a pixel scan along rows and columns. Window coordinates below are screen x and screen y minus 92.

| Window | Fault on the capture (screen px) | Cause | Fix |
| --- | --- | --- | --- |
| Study | four flat slate slabs (rgb 47 60 69), 26 to 530 wide, no wood edge | the kit row (a 32 px piece) stretched to 96 px shows as slate | the slots are the kit well, 486 x 90 |
| Study | the fourth row cut at y 647, 72 of its 96 px | a 360 px scroll area with 96 px rows | 90 px rows: four whole rows in the 360 px area |
| Study | the rows' right 16 px under the scrollbar (bar at 527 to 543) | the rows ran to 530 | the scroll area is 535 wide, so the bar closes on the vellum's right edge (512 to 530); the rows end at 506 |
| Study | the seat and the text off the row's middle | positions for a 96 px row | the seat 21 px from the top and the left; title, bar and year at x 82; the days end 20 px from the right; the bar is 348 px |
| Council of Captains | a dark iron slab at 417 to 508 x 183 to 225 on the top vellum | the engine draws `GFX_preferred_tactic_button` on the button, whatever the .gui names (the reskin's iron cell) | the court redefines that sprite as the kit tablet (`tactic_button`, 96 x 46, four frames, the no-disable shader), labelled "Tactics", centred on the vellum |
| Council of Captains | blurred navy plates, 146 x 55, under the officer spirits (32 to 509 x 355 to 410) | the engine draws `GFX_officer_corp_spirit_bg_*` on the spirit buttons, whatever the .gui names | the six states are court pieces: normal, pressed (amber), closed (grey) and harmful (red) kit tablets at 150 x 56 |
| Council of Captains | the seat vellum cut at 66 of its 100 px by the first band | the list starts at y 134 without the HQ ribbon | the vellum is 66 px tall and ends where the first band begins |
| Council of Captains | band titles at x 123, left of the band's middle; the bands' right ends under the scrollbar | titles left at x 110; bands 530 wide | the bands are 508 wide from x 15 to 523, clear of the bar; the titles are centred in them |
| Council of Captains | the fleet's cells 19 to 492 in a well 15 to 523: 4 px left, 31 px right | the grid at x 7 | the grid at x 20: 18 px each side |
| League | the horn and its "0" and the leave banner, grey and bronze on walnut, at 434 to 489 x 155 to 210 | no ground under them | both on dark wells at the header's right, right-aligned with the global rank at 516; the name box ends at 390, clear of the banner |
| League | the council band's lower half under the chart, its label low (band 245 to 265 visible) | the band 16 to 50 and the chart from 38 | the band is 28 px tall and ends where the chart begins, the label centred in it; the chart and its buttons moved 10 px down with it |
| League | stone padlocks over the Study and War tabs, rising 9 px above them | `lock_icon_research` and `lock_icon_military` at full size | badges at half size on the tab emblems' lower right |
| League | goal headers left-aligned (centres 82, 260, 411) over cards centred at 98, 272 and 448; the first card on the panel's frame | headers at x 50, 220, 380; cards from x 14 | cards at 34, 201 and 368 with 15 px gaps, 6 px inside the panel and the bar; headers centred over them |
| Court of Whispers | "Found the Court" a flat navy slab, 45 to 790 x 95 to 220 on the 1.5x crop | the kit well under the button | the court tablet strip at 508 x 99 (`tablet_508x99`, four frames, the no-disable shader) |
| Court of Whispers | dim agent icons on a brown plate with green pins | the base game's `GFX_opacity_layer` over the agents until the founding | it draws the blank, as over the branches |
| Court of Whispers | the schemes band's right ornament doubled and cut | a 522 px band at x -1 in a 520 px panel | 518 px at x 1 |
| Court of Whispers | the schemes vellum over the frame's lower corner carving | the panel ran to 10 px above the frame's foot | it ends 40 px above it |
| Court of Whispers | the branch tablets 2 px from the band on the left and 7 px on the right | the list at x 21 | x 23 |
| Crown and Council | the three laws overlap each other and the first adviser; the building badges hang 6 px into the next seat | 50 px slots for 48 to 52 px art; badges centred at 43, 46 in a 53 px entry | 52 px slots from x 12 (12 to 376, inside the vellum's rim); badges at three quarters, centred at 40, 40 |
| Events and Decisions | each category header's collapse button at 478 to 496 touches the slider at 496 to 498 (the kit lane's pass) | the checkbox at 428 and the button at 460 of the header | both 4 px left, to 424 and 456: the button ends at 490, 6 px clear of the slider (a test pins it to the slider's place on the capture, list x 480) |
| The Great Fairs | the buttons 6 px from the picture and 19 px from the panel; the scales and the check mark over the tablets' gold ends | containers at x 330; emblems at x 4 and -1 | the two buttons centred in the space beside the picture (x 334); each emblem on a dark well of its own left of its tablet; the labels centred between the tablet's ends |

**Checked and left:**
- Crown and Council's left column. The capture's right edges are 378 to 380 at every row (a pixel scan), within 2 px. The plates differ only by their art's inset.
- The Realm Spirit and slot rows are both centred by their grids.
- The League's title plate carries no icon on the capture (`d14`, 3x crop of y 92 to 152). I read "the icon on the title plate's ornament" as the padlocks over the tabs, which rise into the chart plate's lower rail.

**Not done, with the measurement:**
- **Events and Decisions: the plates under the scrollbar.** The bar is at 496 to 511, the plates run to 516, and their right ends show past the bar. The source gives the list 518 px (`width = -32`), but the bar sits where a list of about 503 px would put it, so the engine sizes this list itself ("Y set in code" in the base game's comment; X evidently too). Narrowing the plates may move the bar with them, so I made no blind change. It needs one capture with the plates at 470 px to see whether the bar follows.
- **Events and Decisions: the first category's picture cut by its description.** That category's icon is a landscape picture, not a token. The two icon forms are the content lanes' to unify (Build 14, point 17).

## Old sprites on kit pieces (the lead, 16 November 2026)

The court table of `kit_names.md` lists 109 old chrome sprites from build 13, and 100 were still named in the generated files. `court_windows.json` `kitSwaps` now draws 80 of them as kit pieces. The swap runs through `modules/ui_court.mjs` `kitSwap`, called by the override engine in `ui_military.mjs` before the layout step. Each swap names the kit piece and the old sprite's frame size, read from its installed texture:
- A button draws the piece at its own size or, without one, at the old sprite's size.
- A container's background draws the piece, which `sizeKitPieces` sizes.
- Any other element draws the piece's sized ground copy (`GFX_econ_<piece>_<w>x<h>_ground`).
- A check or a close is drawn at its own size.

The pieces are as the table gives them, with these choices:
- Small buttons (46 px policy buttons, 71 and 83 px steppers) take `tablet_small`, because the tablet's 28 px border does not fit them.
- The small close mark (`GFX_nf_close_button`) takes the kit close.
- Tall headers (the agency header, 109 px; the subview header, 101 px) take the well.
- Four grounds whose frame the engine switches take the court's row strips (`GFX_zin_court_row_<w>x<h>`, the kit row's normal and selected frames at the old size): the adviser and spirit pickers' entries and the scheme entries. The chosen cipher target takes the selected frame alone.
- The Court's horizontal scrollbar is the kit's.

20 stay, each named with its reason in `court_windows.test.mjs` (`OLD_LEFT`). A new old sprite in a court window fails that test.
- **Pictures** that the reskin drew as pictograms or badges: the plus of an empty slot (two), start and stop, delete, the leave-league flag, add-leader, the camp badge, the web, the agents, the subjects pictogram, the alert badges and the party colour chip.
- **The engine's placeholder** for a picture it fills.
- **Four overlay frames** drawn over a portrait, the council pie or a progress bar, which a well would hide.
- **`GFX_decision_item_bg`**, which keeps its name because the kit lane draws its base texture itself (ad78e71c0). `gfx/interface/decisionview/decision_item_bg.dds` has three 512 x 40 frames in the engine's order: the kit row (normal), the kit's dark green cloth inside the row's rim (active), and the greyed tablet with a red chancery stamp (blocked).
- **A progress sprite**, which is not chrome.
- **The name of the Court file's own unused scrollbar definition.**

## Files this lane will edit (announced to the lead and both interface lanes)

- `tools/content/data/ui/court_windows.json` (new): the overrides of `interface/countrypoliticsview.gui`, `countrydecisionview.gui`, `countryintelligenceagencyview.gui`, `countryofficercorpview.gui`, `international_market/countryinternationalmarketview.gui` (moved out of `military_ui.json`) and `factions/countryfactionview.gui` (new), read by `modules/ui_military.mjs` with the same override engine.
- `tools/content/data/ui/research_ui.json` and `modules/ui_research.mjs`: only the `countrytechnologyview.gui` block.
- `modules/ui_chancery.mjs`: only the Roots and Sign page's position (it lies over the old lower panel), and the call that stages the idea categories.
- `modules/ui_court.mjs` (new): the idea categories override. `data/vanilla/dispositions.json`: its row. `modules/ideologies.mjs`: Light's colour.

## The court art (K182, 16 November 2026)

There are three sheets, drawn through hoi4_imagegen (gpt-6-luna, family `gui_texture`) and accepted by the lead at game size and 3x.
- The sheets are in `art/source/ui/court/`.
- Their generation lines (with the prompt) and review lines are in the provenance log.
- `modules/ui_court.mjs` (`buildCourtArt`, data in `data/ui/court_art.json`) cuts each piece by crop and resize only and writes the manifest (`art/source/court_manifest.json`).
- The sprites are in `interface/zin_court.gfx`.

| Sheet | Pieces | Where |
| --- | --- | --- |
| `league_section_emblems.png` (approval apr-f1549160acb7b3c1) | five emblems at 32 x 32: Goals (a beacon brazier), Rules (a charter with three seals), Study (books with an armillary sphere), War (crossed spears behind a war banner), Intrigue (a mask over a dagger) | League: each section tab is the kit's tab as a plain two-frame strip at 96 x 40 (`GFX_zin_court_league_tab`, cut by `ui_court.mjs` from the kit sheet's tab_engine boxes by its nine regions, because the engine picks no frame of a nine-slice: the kit lane, df5614913), with its emblem on the left and its name beside it (52 px, `hoi_18mbs`, measured by the lint to fit); the lock of a closed section lies over its emblem |
| `whisper_branch_card.png` (apr-fdcd1d52fa1430d1) | the branch card, a nine-slice (texture 124 x 75, border 10) drawn at the cell's 96 x 76 | Court of Whispers: each branch draws the card; its name in light text from y 5 |
| `empty_seat_emblems.png` (apr-830e0d4f4bf69e6f) | six empty-seat tiles at 48 x 48, one per office | the six `GFX_idea_slot_<office>` sprites, redefined under the base game's names in `interface/zin_court.gfx` (the lead's routes 1 and 3, 16 November 2026) |
| `art/source/ui/reskin/icons-court-seat.png` (apr-399178dba746ba91) | the plain empty seat, the same frame and cloth with no emblem | the reskin's own route: `data/ui/w4_icons.json` sends `gfx/interface/officer_corp/select_advisor.dds` (63 x 66) to sheet `icons-court-seat`; `reskin.json` changes only the seven rows that draw that texture (the six offices and `GFX_select_advisor`) |

**The empty seats.** The base game defines all six office sprites in `countrypoliticsview.gfx` with one texture, `select_advisor.dds`, so the realm showed the same hooded advisor on every empty seat.
- Each office now has its own tile under its own sprite name in `zin_court.gfx`.
- The shared texture is the plain seat.
- If the engine keeps the base game's definitions, the seats show the plain seat with their office marks, never the hooded advisor. The next Linux capture shows which definition the engine keeps.

**Expected warnings, keep them.** The asset check reports SPRITE_SHADOWS_VANILLA, a warning, for six sprites: `GFX_idea_slot_political_advisor`, `GFX_idea_slot_theorist`, `GFX_idea_slot_army_chief`, `GFX_idea_slot_navy_chief`, `GFX_idea_slot_air_chief`, `GFX_idea_slot_high_command`. The redefinitions are deliberate. Do not clear the warnings by deleting them.

**The hooded advisor.** His pictogram (`art/source/ui/pictograms/advisor_plus.png`) leaves the build: `data/ui/pictograms.json` no longer lists `select_advisor.dds`. The source stays in `art/source`: `data/ui/court_art.json` keeps it under `kept`, and `buildCourtArt` stages it as it is, its sha256 checked. A record that nothing staged was not enough: the apply of the fourteenth build (4973b8b06) deleted the file as an output no module produced any more, and it was restored from 4973b8b06^.

**The card's keyhole.**
- Drawn at 96 x 76, the faint keyhole spans x 41 to 55 and y 35 to 63, measured on the cut texture, blurred, at 10 levels over the cloth.
- A one-line branch name ends at y 23.
- A two-line name (`Schools of Whispers` in 80 px) ends at y 41, over the keyhole's faint top ring for 6 px.
- The ring lifts the cloth by about 10 levels of 255, so the light name keeps about the same contrast over it.

**The seats at their size.** The engine draws an empty seat at its texture's size. The six tiles read at 50 px (`court_art_C_empty_seats_50px.png` in the lead's notes folder), which fits Crown and Council's 50 px law slots and the Captains' 60 px seat cards.

## The diplomatic popups and the peace conference (proposed, 17 November 2026)

The lead gave the court lane the diplomatic popups of `popupwindow.gui` and then `peaceconferencewindow.gui`, all in the kit with kit pieces only. The kit lane takes the generic confirmation and information popups of the same file. **The writer.** The kit lane agreed on 17 November: popupwindow.gui left `data/ui/chancery.json` for one entry in `data/ui/court_windows.json`, written only by the court. The output is byte for byte the same apart from its two header lines. The kit lane gives its generic popups as data in `data/ui/popups_kit.json`, which `loadCourtWindows` (`modules/ui_military.mjs` `mergeOverride`) merges into that entry. The merge stops on an element both files name, an element inserted by both, or a key it cannot merge. Each side lists the windows it owns (`owns`), and a court test checks that every element a side names lies in its own windows.

**The windows each lane owns.**
- **Court:** `diplomacy_standard_popup_window`, `confirmation_popup_window` (the war declaration: two war emblems, the two flags, one answer), `release_country_dialog` and `peace_summary_popup_window`.
- **Kit lane:** `default_confirmation_popup` and `default_info_popup_window`. It first named `confirmation_popup_window` among its windows and then agreed that the war declaration is the court's (17 November).

`kitSwaps` act on the whole file, so the court will lay out its popups by element (`layout`, `raw`) rather than by swapping a sprite file-wide.

The compositions are at 1x, drawn by `court/compose/popups.mjs` and `court/compose/peace.mjs` with the kit's own textures (`kitdds.mjs`: `gfx/interface/zin/kit/*.dds` as the engine draws a nine-slice), ZIN's faces, flags and portraits, over the fifteenth build's map. The 1x PNGs are in the lead's notes folder as `court_popup_*.png` and `court_peace_conference.png`; reduced copies are `court/*_composition.jpg`. Every text measures 4.5:1 or more on its ground.

| Window | Base game element | Composition |
| --- | --- | --- |
| The standard diplomatic popup | `diplomacy_standard_popup_window` (584 x 320) | 584 x 356 in the kit frame. The title is on the title plate, centred. The sender's banner and ruler on wells at the left, the receiver's at the right, mirrored. The offer is on vellum between them, with the two realms' names at its foot. Decline and Accept are tablets centred as a pair |
| The war declaration | `confirmation_popup_window` (500 x 320) | 500 x 320. Title "War". The war emblem over each banner on a well at either side; the message on vellum between; a rule, then the call to arms; one tablet |
| Release a realm | `release_country_dialog` (480 x 382) | 480 x 400. The realm's banner on a well under the title; the terms on vellum; the three choices (vassal, play as, keep cores) on kit checks, the block centred by its longest label; Cancel and Release |
| The peace summary | `peace_summary_popup_window` (480 x 382) | 480 x 382. The treaty's name on the title plate; the date on a band; the terms on vellum; one tablet. The base game's corner decorations give way to the frame's own corners |
| The peace conference | `peaceconferencewindow.gui` (the whole screen) | The base game's layout: a dark well across the top with the title plate and the finish tablet; the demands one may make in a 340 px framed column at the left; the turn on vellum and the bidding phase on a band at the top of the map; the demands on the table in a 340 px framed column at the right, with two tabs, a band per realm and its demands as rows, and the score and End Turn at the foot |

**Built (17 November 2026).** The lead accepted the war declaration, the peace summary and the peace conference with eight points, and took release a realm as following the war popup's form. Points 1 to 4 are in the three popups:
- **War declaration (500 x 278):**
  - both banners are the 82 x 52 shield (`GFX_shield_medium`, as the standard diplomatic popup gives its flags), centred in mirrored 106 x 136 wells on the vellum's top and bottom lines;
  - the war emblems, the flag frames and the old header and foot draw the blank;
  - the message is on the vellum, and nothing stands on the frame's bare field.
- **Release a realm (480 x 380):** the terms are on vellum; the three choices are on a well with kit checks, the block centred; Cancel and Release are 160 px court tablets.
- **Peace summary (480 x 382):** the terms are in the reading face (`vic_22`) on a 436 x 222 vellum.
  - **The "Signed on" band was dropped.** The base game window carries no date and writes its terms as one text, so there can be no rules or bullets between them. Point 4's other choice (larger terms) is the one taken.

**The peace conference (built 17 November 2026, points 5 to 8).** The file moved from `data/ui/chancery.json` to the court's entry unchanged (the same bytes but the header), then:
- **The strip across the top:**
  - A well at x 0 and the screen's width, 96 px tall, so it covers the top bar's 92 px wherever the engine draws ours (point 8; which one draws on top is for the next capture to show).
  - The title is on a kit title plate 24 px from the screen's left, and the finish tablet (260 x 40) 24 px from its right.
  - The base game's winner art draws the blank.
- **The two columns:**
  - Kit frames 372 px wide (the base game's 340 left the lists no room inside a frame beside the kit scrollbar), from under the strip to the screen's foot.
  - Each has its title on a 300 px title plate.
  - The left column's demand note is on vellum; its nine actions are court seats in a well, centred five and four, woad, and crimson when chosen (`pc_action_46`, the base game's frame order).
  - The available demands fill the column down to Reset with the kit scrollbar.
  - The right column's tabs are court tabs (`pc_tab`, the base game's frame order); the demands on the table fill it down to End Turn with the kit scrollbar (point 5).
- **List entries:** 305 px wide, the list less the scrollbar. Their grounds are kit rows, wells and bands.
- **The turn:** on vellum under the strip, its texts in ink; the bidding phase is on a band.
- **The score:** shows only where the engine writes it, in the turn panel and on each realm's row (point 6).
- **The 4 command tablets are not built.** They were the composition's mistake: the base game has nine 46 px actions with icons and two states, and those are now the seats (point 7).
- **The biddings popup:** the kit frame, a well and court tablets.

**Not seen yet.** The render of the agent tools does not apply a container's `margin`: there the seats and the labels of the actions' well sit 15 px left of where the game puts them. The columns slide in from their hidden places, so a full-window render shows only the strip and the turn; each column was rendered on its own.

Each popup's button stands 8 px above the frame's inner foot. The frame piece is the kit's as it is, so the kit lane's carved walnut panel comes with the kit. The standard diplomatic popup is not built: the lead has not looked at its picture yet.

Rules kept in all five: margins mirrored left and right; every button 8 px above the frame's inner foot (20 px from the bottom); banners on wells; light text on navy and ink on vellum. The base game's sprites the engine fills stay at their sizes: flags are 82 x 52 (`GFX_shield_medium`) and 41 x 26 (`GFX_flag_small2`), portraits 156 x 210 at 0.6.

## The concept picks built (K205 and K208, 19 November 2026)

Per K202, the layout comes from the concept and the style from the kit (concept notes: `docs/assets/court_concepts_k199/court_windows_concepts.md`):
- **Crown and Council, B (the council table):** the five vellum plates (name, rule, focus, Realm Spirit, the idea categories) are kit woad wells, and their texts are linen.
- **Events and Decisions, B (the herald's board):** the filter strip and the descriptions are woad wells with linen text, and the cost figures stay as the engine writes them.
- **Study, A (the scriptorium desk):** each study slot is a kit vellum card (`GFX_research_line_bg` redefined in `court_art.json`, 486 x 82 in its 90 px slot, so the four cards stand 8 px apart on the woad), with ink text. On build 27 (d4), the woad rows on the woad body read as one bare field.
- **League, B:** still to build by render (the banner field, flag slots and goal cards).

## Negative sizes read as the engine reads them (19 November 2026)

The kit lane's gui-rules check (ee9e1d344) named five negative sizes in the court's windows. The engine reads a negative size as the fill from the element's own place to its parent's foot or side, less so much (`.claude/skills/hoi4-scripted-gui/references/engine-behaviour.md`). A size written as "parent less place and gap" therefore ends too high or too far in. Each one was judged by its own design, and the tests in `court_windows.test.mjs` now read sizes the engine's way:
- **Events and Decisions' list** (`decision_grid_container`, x 16): width -32 was place and gap. On build 27's capture d33 the list was 502 wide, its slider at x 496, with bare walnut beside it. It is now -16: 518 wide, 16 px in from both sides. Its height -64 was already the gap alone, ending at the frame's bottom bead (748 on the capture), and stays.
- **The League's tab strip** (`tabs`, x 10, CENTER tabs): width -20 was place and gap, so the five tabs stood 5 px left of the window's centre. It is now -10, centred, and the two lock icons move 5 px with their tabs.
- **The peace conference's lower left window** (`peaceconference_actions_window`, y 306): height -326 was place and gap, so it ended 326 px over the screen's foot. It is now -93, ending on the right column's foot line, 93 px over the foot like the right column (y 93, -93).
- **The demands on the table** (`current_and_history_actions`, y 104): height -184 was place and gap. It is now -88, the list ending just clear of the score and End Turn, which stand from 84 px over the column's foot.

Still to settle by eye on the next capture: whether both peace columns should reach the screen's foot, as the 17 November note says ("to the screen's foot"). Under the engine's reading, their -93 ends a bar's height over it.

## Open questions for the lead

1. The three crown medallions in Crown and Council's spirits (build 14, point 5): a save of the capture run would name them.
2. The decision categories' two icon forms (build 14, point 17) belong to the content lanes.

## What remains

Everything after the lead's word: art the kit lacks (one image turn, at most eight requests), the overrides, the tests per window, the assets check on staged output, and a real-game check by the lead after the next build. Unverified so far: the compositions stand in for the kit's final pieces, the tooltips shown are the d18 Authority tooltip placed for size only, and the Eyries figures repeat the Host's.

# The People's Ways panel (`zin_pp_panel`): content plan before the concept

**Disposition:** queued (the MCP baseline render of `countrydecisionview` on the whole mod is blocked: `hoi4.gui_render` returns `GUI_LOCALISATION_BUDGET_BLOCKED`, the localisation inventory over its 500000-candidate ceiling, 28 November 2026): the concept picture waits for an in-game capture of the decisions window with a category open (tonight's playtest, step T08, Aenor's decisions); the concept goes to the lead before any source change (lead, 28 November 2026).

Framework: [00_framework.md](../../specs/04_mechanics/peoples/00_framework.md) section 2.4. One shared frame for all 53 peoples; each people's sigil, values and lists inside it. Skills: `hoi4-scripted-gui` (concept over a real capture, MCP renders through the build), `hoi4-decisions-missions` (the actions stay in the decision list), `hoi4-feature-assets` (generated art only: no code-drawn bars or slabs).

## Where it opens

A button on the people's decision category (the category keeps its description and decisions); the panel opens beside the decisions window, the vanilla attached-window pattern of `interface/sov_paranoia_system_scripted_gui.gui` and the project's court windows (d15 Events and Decisions as built).

## What it shows (the content budget of the skill)

| Region | Content | Budget |
| --- | --- | --- |
| Head | the people's sigil (one per people, the art pass), the system's name (the category title), one line: what the people wants now | 1 to 2 lines |
| Values | the primary value as a meter with its tier marks (orcs' hunger, elves' kin-memory, demons' precedence); at most two supporting values (orcs' standing, the Nuril's remnant); each with a name, 0 to 100, the next threshold and what it brings in its tooltip | 1 primary, up to 2 supporting |
| The land | the people's state layer as a short list: the realm's and the neighbours' states with the value (song, warrens, blight, burning), top six by value, each row clickable to the state on the map | 6 rows, scroll beyond |
| Ties | realms tied to us (tribute, debts, cords, pacts, oaths) with the tie's strength and which way it runs | 6 rows, scroll beyond |
| The age | a small mark of the age the system is in (seeming peace, the Last Crowns, the Fifth Age) | 1 mark |

No actions are duplicated in the panel: the verbs stay decisions in the category (costs, availability and AI stay in one place). Peoples with no state layer or no ties hide that region (for example dwarves have no country value; their panel shows depth and the ledger).

## Per-people lines

Each spec's Interface section names what the panel shows (`docs/specs/04_mechanics/peoples/<people>.md`); the builder reads the module's values, state values and ties (`p.values`, `p.stateValues`, `p.ties`), so the frame is filled from the same source as the system.

## Art the panel needs (generated, the art lanes)

- One sigil per people (53), already asked in each spec's Interface section.
- The frame, the meter strip with tier marks, and the list row ground: kit pieces where the kit has them (`docs/plans/interface_r3/kit.md`), otherwise generated for this panel.

## Open questions for the concept

- Beside the decisions window or over the map's right side.
- Whether the land list is better as a map mode (the state values already have state modifiers; a map mode needs `common/map_modes`).

## Concept round 1 (28 November 2026)

Base: the in-game capture of tonight's playtest, step T08 (`panel/capture_T08_decisions.png`, 1920x1080, UI scale 1, build 36319a6c2, HOI4 1.20.1.0, Aenor on 1 March 1748). Six concepts through `hoi4.image_interface` (family `gui_texture`, chatgpt_login, gpt-6-luna; candidates in `docs/assets/peoples_systems/source_png/concept_pp_panel_{a,b}-v{1,2,3}.png`, the tool's ledger holds their prompts and hashes). The sample content is Aenor's real system: fealty, the lordships, homage. Sheet: `panel/concepts_round1_sheet.jpg`.

- **A, a column attached to the right of the Events and Decisions window** (x 552, about 430 x 900): A2 (`panel/concept_a-v2.jpg`) and A3 (`panel/concept_a-v3.jpg`). It reads as the same window family as the decisions window and keeps the map's right half free.
- **B, a low ledger along the bottom of the map** (about 1000 x 290): B1 (`panel/concept_b-v1.jpg`). It leaves more of the map, but its upright gauge is cramped and its tier marks unreadable; B3 ran off the bottom of the screen.

**Recommendation:** A, with A2's head and meter and A3's bars on the tie rows (each tie a value too).

**What the concepts invented or restyled (not to be copied):**

- The sigil pictures are the model's; each people's sigil is its own generated icon from the art pass (53, asked in the specs).
- The flag slots are blank parchment; the game draws each realm's flag there (vanilla precedent for flags in a scripted GUI list: `common/scripted_guis/MTG_naval_treaty_scripted_gui.txt`).
- The meters and row bars are the kit's `GFX_zin_kit_bar_ground` and `GFX_zin_kit_bar_fill` (`docs/plans/interface_r3/kit.md`), not the painted gold bars; tier notches and their words are text over the bar, the value coloured by the kit's meter tones.
- The frame, title band, plates and scrollbar are the kit's own pieces; the concept's ornament is not cut from.
- A1's "68%" inside the bar and boxed figure are dropped (one figure, at the label's right end).

**Engine notes for the build:** the land and tie lists are scripted-GUI dynamic lists over arrays filled when the panel opens (the realm's and its neighbours' states with the people's state value, top six by value; the realms carrying the people's ties held by the realm); the panel opens from a button on the people's decision category and closes with the decisions window.

## Build, round 1 (direction A, lead's choice of 28 November 2026)

Source: `tools/content/modules/peoples_panel.mjs`, called by `peoples_systems.mjs` (behind `ZIN_PEOPLES`): `interface/zin_pp_panel.gui` (two windows: `zin_pp_panel_window`, and `zin_pp_panel_window_short` for a people with no state value, the land section left out), `common/scripted_guis/zin_pp_panel.txt` (the panel under `decision_tab`, and `zin_pp_panel_open`, the "Our Ways" button on every people's category), `common/scripted_localisation/zin_pp_panel.txt` (each people's names, `_s` names), `common/scripted_effects/zin_pp_panel.txt` (`zin_pp_panel_fill`: the uniform variables, the land array highest first, the ties both ways).

MCP renders on a scratch root (`C:/zr3/pp_panel/render`, copies of the interface `.gfx`, fonts, the panel's textures and flags; stage `C:/zr3/pp_panel/stage_render.mjs`, scenarios `mk_r3.py`), five rounds, each read and corrected:

1. the sized plates as `iconType` (the game refuses `size` there) and scripted texts written bare in the `.gui`: plates, bands, rules and bars became sized containers with backgrounds; every bracketed text goes through its own key.
2. element names equal to scripted-localisation names (the text read as a sprite): the scripted localisation names take `_s`.
3. the close button off its corner, wood plates, two meter families: `Orientation = UPPER_RIGHT`, the kit's woad well as the plate, the kit bar for every meter.
4. the bars filled backwards (the property `x` is a position): the fill rides in a strip parked at minus the well's width (the construction of `lib/mech_court_gui.mjs`); tie rows 40 px; the title plate stops short of the close button; a people without a second value shows its value's second sentence.
5. an empty land plate for the peoples without a state value: the short window.

Scenarios (round 5): Aenor's men (fealty 68 with marks at 40, 70 and 90, the Brand 24, four homage rows incl. a long realm name, short window); elves at the top (kin-memory 100, eight song rows: the list scrolls with the kit scrollbar; one tie); orcs at the bottom (hunger 0, standing 100, mark at 85, no ties: the empty line). Sheet: `panel/concept_vs_render_r5.jpg`; each render laid on the T08 capture at the window's place (x 548 under the decisions window's y 110): `panel/render_r5_*_over_capture.jpg`.

Open after round 5:

- The flags: the renderer resolves each row's flag (`dynamic_country_flag`, fidelity report) but draws only `GFX_flag_small`'s grey overlay; the sprite is the one ZIN's other lists use. The game's drawing is the proof.
- The tier words of the concept (Restless, Loyal, Sworn) are not in the systems' data; the marks show their thresholds, the tooltip names the value.
- The sigils are the category pictures until the art pass.
- The men's lordships are state flags, not a state value, so Aenor's panel has no land list (the concept's list was sample data).
- `python -B .tools/check.py quick` reads only paths in the checkout, so it has not read the staged `.gui`; the MCP render's engine-key check (`gui-engine-keys`) passes.

## Build, rounds 6 and 7 (the lead's five notes on round 5)

1. Height: one window, `height = 100%%` like the decisions window; the sections are containers moved up by the property `y` (`zin_pp_panel_y_land`, `zin_pp_panel_y_ties`, set by the fill) when a section above is left out, and the ties section runs to the window's foot (`height = -76`, counted from its own place), so a people with less to show gives its tie list the room. The short window of rounds 4 and 5 is gone.
2. Text: the title in the decisions window's own face and colour (`hoi_24header`, gold), the system name, meter label and section titles in `hoi_24header`, list rows and the second value in `hoi_20bs`, lines and words in `hoi_18mbs`; row names truncate (`truncate = yes`) with the full name in the tooltip. These are the kit's largest faces on woad; at game size A2's row text is still a step larger than `hoi_20bs` (the choice is the lead's: headings face for rows, or this).
3. Bars: every meter (main, second, rows) is A2's framed track, `GFX_zin_bar_frame` (the Aoaz bar's navy box with a thin gold rim, nine-slice), with the kit's gold fill 3 px in; the empty part shows.
4. Tier words: `tools/content/modules/peoples/panel_marks.mjs`, keys `zin_pp_panel_mark_<people>_<n>`, each at a threshold the system checks; under the marks, alternating two rows so close marks never meet.
5. The men's lordships: listed from `zin_pp_men_lordship`, each with its standing in a word read from flags and control (`zin_pp_panel_sw`: Holds for the crown; In enemy hands, when the realm does not control it; Raided this season, `zin_pp_raided`). No new number.

The tier words (checked against the systems' data on round 12: every mark sits at a threshold a decision, a tier or a Fifth Age verb checks, on the value's own scale; the round 5 to 11 table had marks the data never checked, such as the men's 30 and 70, and marks on the 0 to 100 scale for the tree-folk's groves, which run 0 to 3, and the gnomes' workings, 0 to 10):

| People | Value | Marks (what the next one gives is the panel's "What it brings") |
| --- | --- | --- |
| Men | Fealty of the Lords | 15 Restless (below it, the Lords' Revolt), 50 Loyal (Call the Banners), 90 Sworn (the Charter of Free Towns) |
| Elves | Kin-Memory | 60 Kindred (Call the Kin), 70 Remembered (Join Houses), 90 Unbroken (End the Refusal) |
| Orcs | The Hunger of the Hold | 60 Hungry (the empty hills, the Gathering), 85 Turning (the hold turns on itself) |
| Goblins | The Brood | 30 Crowded (hire out a band), 60 Teeming (the spill), 100 Spilling (the Spill) |
| Demons | Precedence in the Nether | 80 Foremost (the Court of Pacts) |
| The dead | The Risen (0 to 200) | 50 Waking (Raise the Field) |
| Sun elves | Restraint | 50 Patient (Open a Sanctuary), 90 Serene (the Noon Charter) |
| Giants | The Giants' Name | 40 Known (Climb the Empty Heights), 60 Feared (the Moot of Stones) |
| Trolls | The Biggest's Bulk | none: the bulk is weighed against another hold's, never against a number |
| Deer-folk | The Widest Crown | 90 Great Crown (the Great Herd) |
| Ice trolls | The Rime | 60 Hard Rime (Break the Gate), 80 Endless (the Endless Winter) |
| Crab-folk | The Moult Due | 70 Swelling (Guard the Grounds), 100 Moulting (the moult) |
| Stone giants | The Stone Sleep | 20 Stirring (below it, the Last Waking) |
| Ents | The Rousing | 50 Stirring (Hold Long Counsel), 100 Marching (the March of the Trees) |
| Tree-folk | Groves Walking (0 to 3) | 1 Walking (walk or root a grove), 3 Forest (Root the Walking Forest) |
| Roka's people | Roka's Summons | 70 Gathered (Gather at the Hall) |
| The devil of Ergos | Dread of the Caldera | 60 Kneeling (Take a Thrall) |
| The Nuril | The Shadow of the Weir | 20 Ebbing (below it, the Weir Runs Dry), 80 Overflowing (the Weir Overflows) |
| Gnomes | Workings in Store (0 to 10) | 1 Few (Sell a Working), 10 Full (the Workings Fair) |
| Dwarf-goblins | Salvage | 20 Pickings (Sell the Salvage) |
| Small folk | The Hearth | 40 Full Hearth (Send a Family Over the Hedge) |

Two Fifth Age verbs could never open, because their thresholds were on a 0 to 100 scale: Root the Walking Forest asked for 60 groves walking (now all three), and the Workings Fair for 50 workings in store (now a full store of 10; `peoples/fifth.mjs`).

The other 32 peoples have no value of their own (their ways are in the land and their ties): their panel leaves the values section out and the land and ties move up.

Render notes (round 7): the renderer does not apply the scripted triggers of elements inside the section containers (`GUI_REFERENCE_UNRESOLVED`), so the scenarios declare each gated element's visibility; it wraps a truncating text instead of cutting it (the long realm name in the men's homage); it draws `GFX_flag_small` as its grey overlay (reported to the Agent Tools lane). Sheets: `panel/concept_vs_render_r7.jpg`, `panel/concept_vs_render_r7_gamesize.jpg`.

## Rounds 8 to 11 (the lead's three notes on round 7, then every people)

1. Width: A2's column, 496 px, flush with the Events and Decisions window (plates 464, the meter 432).
2. Marks: one row, the threshold's figure over its word; a word drops to the second row only when it would meet the word before it as drawn (`markRows` in `peoples_panel.mjs`: the words' centres held inside the plate); the figure has its own narrow box under its mark. The second row is used by the elves (Remembered), the orcs (Turning), the goblins (Spilling) and the sun elves (Trusted).
3. Ties: one line a realm (flag, name, value, bar), in two groups, Owed to us and We owe, in one scrolling list; the first realm of a group carries the group's small heading (its row template chosen by the scripted localisation `zin_pp_panel_tie_container_s`), so a group with no realm shows nothing; the tie's kind is in the row's tooltip.

Every people (round 8 on): `C:/zr3/pp_panel/mk_all.mjs` builds a scenario per people from the system's own data (names, lines, marks, ties) and the roster (a realm of the people, its states' names, neighbouring realms and their flags). Fixed from the full set: words of a mark at 100 held inside the plate; the ties' heading with a later article in lower case (`tieTitle`), and two short headings where the joined names overflow the band (`PANEL_TIE_TITLES`: the blood houses' Debts and Masks, the fireflies' Lights and Ferry-Lords; a test holds every heading to 44 letters); the value's second sentence only where the system has one. Sheets: `panel/full_set_1.jpg` to `full_set_3.jpg` (all 53), `panel/concept_vs_render_r8_gamesize.jpg` (A2, men, elves, orcs at game size on the T08 capture).

The land list's sample rows come from the roster; a people whose sample realm has few named states shows few rows (the panel lists the realm's real states in game).

## Round 12 (the lead's note on round 8: no empty wells)

The lead's decision on the empty wells: option (b), and one more real section, "Ways open to us"; the order is values, What it brings, the lists, the ties, Ways open to us, to the foot with the kit scroll. Option (c), a picture, comes later as its own art family (below).

1. **What it brings** (under the values): a plate with a gold heading and two lines. For a people with a value: what the value gives now, live from its own modifier variables (`Now: Levies +2.8%, Calm +2.8%`, the realm's own words for its modifiers in `MOD_WORDS`), and what the next mark changes (`Next, 50 Loyal: the banners can be called.`, chosen by `zin_pp_panel_next`; a mark that matters going down reads `At 15 Restless: below it the lords rise in revolt.`). For a people with a land value and no value: what a land gives at the full (from the state value's modifiers) and where the land opens the people's verbs (from its decisions' own thresholds), or how many of the realm's lands it runs in. For a people of ties: how many realms are bound each way, and the ties' thresholds from their decisions. The six peoples whose data names no number (the scorpion nomads, the forge giants, the arcanists, the horse-folk, the roc riders, the lion-guardians) have two lines from their modules' account (`PANEL_BRINGS`). A line longer than one line takes two, and the plate grows by a line (three plates).
2. **Ties**: a people with no ties has no tie section; a people with ties and no realm bound shows its band and one line (`No realm is bound to us, and we are bound to none.`); one realm shows a short plate, two or more the list of a heading and two rows, scrolling.
3. **The land**: its plate fits one, two or three rows; more scroll.
4. **Ways open to us**: the people's own decisions and missions (not the answers other realms give it), one line each, its name (the decision's own title) and in small words whether it can be taken now (Open now, Choose a land, Choose a realm) or what it waits on: the decision's own condition tooltip (the same words as the decisions window), Needs N authority, Under way, In the Fifth Age, Not now, and for a mission when it begins (Begins below 15). The fill lists what the realm can see, those it can take now first. The plate fits its rows where they fit in the window at its shortest (the decisions window at 1920 by 1080, 970 px), else it runs to the foot and the list scrolls.
5. Marks checked against the data (the table above), and the head's line cut at its first clause where it would run past two lines (`headLine`).
6. The render's one stand-in: the renderer gives the panel the whole screen (it has no parent window), so the render root sets the panel's height to the decisions window's 970 px (`C:/zr3/pp_panel/stage_render.mjs`); the mod's file keeps `100%%`.

The ways in view at 970 px: the men show about 3.6 of their 17 ways and the elves about 3 of 9 before the list scrolls (they show every section); the orcs, goblins, demons and gnomes hide one or two. Every other people shows all its ways, and the ground left under its ways plate is in the table of `C:/zr3/pp_panel/layout_report.json` (the leftover report sent to the lead).

### The picture family (option c, requested by the lead on 28 November 2026, not drawn)

One large picture per people for this panel: a new art family, so it goes to the owner as a first-ten page before any scaling. The room it would fill is the ground under the ways plate, 464 px wide (the plates' width, x 16 to 480 in the panel) and as tall as the people's leftover in the report: from 0 (the men, the elves, the orcs, the goblins, the demons, the gnomes, the Nuril) to about 420 px (the horse-folk). A fixed canvas that fits most peoples is 464 by 232 (2 to 1) at the panel's foot, above the age band (its top at 970 - 68 - 8 - 232 = 662 px in the panel), shown where the leftover is at least 240 px; the lead and the owner choose the size.

Where round 12 stopped (the lead paused every lane on 28 November 2026 for the weekly limit): the code, the tests and the layout report are done; eight peoples were rendered and reviewed in round 12 (`C:/zr3/pp_panel/out/r12`, before the land and tie plates fitted their rows and the 970 px stand-in); the full set of 53 at 970 px (`C:/zr3/pp_panel/out/r13`, sheets by `C:/zr3/pp_panel/mk_sheets.py out/r13 <dest> full_set_r13`) was rendering and is not reviewed. The cosmetic tags for the nine flags worker 7 installed (dd590d6e6: ZIN_PP_GATHERED_HOLDS, ZIN_PP_STONE_ROAD, ZIN_PP_BRANDED, ZIN_PP_UNDER_KINGDOM, ZIN_PP_BRIDGE_KING, ZIN_PP_FREE_TOWNS, ZIN_PP_MOON_KINGDOM, ZIN_PP_GREAT_MAZE, ZIN_PP_OPEN_PLAIN) are not wired yet: the Fifth Age verbs still set the `zin_pp_<key>_<name>_named` flags.

## Round 13 review (28 November 2026)

The full set of 53 at 970 px was reviewed at full size (sheets `panel/full_set_r13_1.jpg` to `_3.jpg`). Only the men, the elves, the orcs, the goblins, the demons and the gnomes fill to the foot; the other 47 leave bare wood under the ways plate, from 24 px (the Nuril) to 442 px (the horse-folk), as in the layout report, because the ways plate fits its rows when they fit. The choice of fill (the ways plate always to the foot, the picture family where the leftover is 240 px or more, or more content) is with the lead. Text faults found: the orveil's second brings line takes three lines in a two-line room; the 63-letter line estimate gives some one-line texts a two-line room; "It runs in 1 of our 1 lands" for a realm of one land.

The generated scripted GUI joined its visibility triggers with commas (`},zin_pp_panel_..._visible = {`, 69 keys in the staged copy), so the game would have ignored those triggers: `blk` stringified an array body. Fixed with `list()`, and a test holds the scripted GUI and the interface file free of a key after a comma.

## Round 15 (the lead's notes on round 13, 28 November 2026)

1. The Ways Open to Us plate always runs to the foot (no bare ground under it); the plates fitted to their rows are gone. Until the people's picture lands, that is the fill under the ways.
2. The picture of the people at the foot (owner, answer 305): a new art family, requested in [panel/picture_family.md](panel/picture_family.md) (464 px wide, a height per people from its room at the fullest, 30 peoples; the first ten to the owner first).
3. What it brings is measured with the panel's own face (`hoi_18mbs`'s glyph advances, the box less 2 px of slack) instead of a 63-letter count, up to three lines a line; its plate grows to four extra lines. The orveil's second line fits in three lines; the lantern hive's, the forge giants' and the roc riders' lines take one line (the roc riders' line reads "whoever owns the vale", 418 px).
4. A realm of one land reads "It runs in our one land." (or "It does not run in our one land yet."); one land of several, "It runs in one of our N lands."; none, "It runs in none of our N lands yet."

Check render (six peoples at 970 px, `C:/zr3/pp_panel/out/r15`: orveil, dunorar, kuthar, esiroth, baazir, orcs): each fault is gone, and the Ways plate reaches the age band. The orcs keep a blank line under their next mark: the plate is sized for their longest next-mark line, which shows at a lower hunger.

## Round 16: the people's picture at the foot (4 December 2026, playtest-readiness lane)

The 15 passed pictures are wired (`panel/picture_family.md`, "Wired"): a kit well at the foot per picture height, the picture clipped inside its 4 px rim, its foot 8 px above the age band; the Ways plate and its list end 8 px above the picture (one copy per height, the full-height copy when the people has none). The nine retired peoples (answers 338, 346) leave the panel.

Render: the old scratch root was gone, so `C:/zr3/pp_panel` was rebuilt (`render.mjs`: a stdio client of the installed agent tools on `config.json`, the scratch mod `mods/zpp` with copies of the interface `.gfx`, `zin_kit.gui`, the fonts, the kit and bar textures and the module's staged files; the panel at 970 px). One scenario per people from its own data at the fullest (three land rows, two tie rows), `hoi4.gui_render` at 1920 by 1080: the 15 picture peoples and two without a picture (orcs, taxum); crops in `C:/zr3/pp_panel/out/r16`.

- Every picture stands in its well, 8 px over the age band, with the Ways plate 8 px above it and every way row in view (each height equals the people's room). The Mycids' panel draws its own picture through the 264 px group whose default sprite is the Kaathrel's, so the image follows the scripted localisation.
- Without a picture the plate runs to the foot and a long list scrolls, as in round 15.
- The render's blocking findings are the scratch root's and the renderer's, not the picture's: the sigils' catalog textures were not copied, and the tie list's template chosen by scripted localisation stays unresolved (as in rounds 7 to 15); the land rows' bar text and the tie flags are scenario stand-ins.
- Seen and left: the Sunhot elves' way "Take the Sanctuary Under Our Wing" is cut by its row's truncation (round 12 design; the full title is in the row's tooltip and the decisions window).

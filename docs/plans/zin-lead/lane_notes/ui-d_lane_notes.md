# Interface lane D (ui-d): working notes, 23 November 2026

Scope (agreed with ui-c): the "seen likely" parent screens of `docs/plans/interface_r3/surfaces.md`, then the "seen rare" ones. ui-c has every "seen yes" screen and `interface/notifications/*`; ui-a the systemic text/layer/top-bar rules; ui-b the windows it has in progress (state view, politics, Craft, Golden Court, event window, special projects, tech tree wide items).

## Commits (each with its test)

| Commit | What | Evidence |
|---|---|---|
| afcff916e | League "Intrigue" tab box 56 -> 68 px (text was 56 px in a 56 px box and drew "Intrig…"); Host Overview name box one 170 px line -> two lines of 206 px in hoi_16mbs, theatre/group column to x 340 (803 of 1441 real host names were cut with an ellipsis) | b1_lane_ab d14, d11; `court_windows.test.mjs` (League tab slack), `economy_windows.test.mjs` (every real host name measured in the face) |
| 442837904 | Stranger's Road "With him" label box 56 -> 64 px, test requires 2 px slack for every one-line label of the panel | b1 d10/d14 show the same fault on equal-width boxes; `mech_einar_watch_gui.test.mjs` |
| e6d82e9cf | Overview filter chips: counts centred in their wells (they stood on the rim); Host Overview "Army" sort tab 52 -> 64 px | b1 d11, d12; `economy_windows.test.mjs` |

| b37ccc629 + 4773d5732 | The land battle's division and reserve name boxes draw in hoi_16mbs, not Arial12 (14 px). b37ccc629 put the military_ui.json lines in the wrong element (a line-number patch against a moved file); 4773d5732 repairs it (HEAD verified: lines in `reserve_combat_entry`, `division_combat_attacker_entry`, `division_combat_defender_entry`, none left in the League invite plate) | `ui_military.test.mjs` reads every text box of the generated window |
| 064b66211 | Navy Overview rows: task force names wrap to two lines (20 of the 145 start names, up to 187 px, were cut in the 148 px one-line box) | `economy_windows.test.mjs` measures every name from `history/units` |

## Engine fact found (worth a skill line)

The engine cuts or wraps a one-line text whose measured width EQUALS its box width (zero slack). 1 to 2 px of slack draws whole. Captures: "Intrigue" 56/56 drew "Intrig…"; "Needed" 44/44 "Nee…"; "Balance" 47/47 "Bala…"; "Shipwrights" 74/74 wrapped; "Trade Steward" 100/100 wrapped; but "Standing" 55/56 and "Guild Workshops" 118/120 drew whole. Told ui-a (owner of the text rules): `lib/gui_lint.mjs` L7 flags only `w > box`.

## Tools made (scratch, outside the repo; paths are this session's scratchpad)

- `slack.mjs <slackPx>`: every applied `.gui` text box whose real string leaves under N px (uses the lane lint).
- `render_batch.mjs <outDir> <windows.json> [WxH]`: own stdio client of the installed agent-tools server, renders many windows (normal state only), copies each cropped PNG (the render takes 10 to 150 s each on a busy machine).
- `sheet.py`: contact sheets of those PNGs.
- A scratch mod root (`pvd/root/mods/zin`, real copies, 556 MB) with ui-c's preview harness (`docs/plans/interface_r3/lane_c/preview/`, adapted paths) stages the current UI source in about 90 s: `ui_stage_d.mjs military,kit,economy`, copy `pvd/staged` over the root, `ui_render_d.mjs <label> <window>`.
- Offline renders show only chrome for windows whose content the engine fills (lists, names), so text-fit checks are tests on real data (font tables) and game captures, not renders.

## Findings for the lead (not fixed: design or content decisions)

1. `world_tension_popup` (opened from the top bar): grey-blue slate ground with a red title band (`GFX_zin_tension_window`, `GFX_zin_tension_title`), the only window left outside the walnut/woad kit. Keep as a deliberate "danger" panel, or put it in the kit frame?
2. The Navy Overview's empty-fleets picture and notice are static elements: with 1 to 5 fleets the picture shows below the rows (b1 d12). The engine cannot hide a custom element; options: a scripted GUI that shows it only without fleets, or drop the picture from the Navy tab.
3. Fleet rows read "High-Castled Warship (High-Castled Warship)": the engine prints type and variant, and ZIN's variant name equals the hull's name (content, not interface).
4. The diplomatic action popups and the two lend-lease windows (`countrydiplomacyview.gui`, 33 uses of `GFX_zin_cha_*`) are still the Chancery walnut-and-plate look; the two lend-lease windows draw the green-jewel corner of `window.dds` and have no title. Rule-based kit swaps (as the peace conference does) would flatten them to woad wells without frames; a proper layout needs the lead's pick.
5. Land combat (`landcombat.gui`): after 4773d5732 only the six numerals beside the attack icons keep Arial12 (the kit's exception for numerals beside icons); the window's tan plates are the held `GFX_land_battle_*` art.
6. Leader names carry their epithets: ZIN character names measure up to 372 px in hoi_18mbs ("Sythern Nysthess Gwissel, Eldest Skin of the Kulolo Coil"); 93 % of the 380 corps commanders exceed the Council of Captains' 120 px roster boxes and about 19 % of ruler names exceed the diplomacy header's 175 px box, so the title after the comma is cut (the given and family name still show). Shorten the names, or give the boxes two lines: a content call.
7. The Craft/economy lint test (`economy_windows.test.mjs` "every economy window passes the layout lint") passed at 064b66211's parent; `capture_commands.test.mjs` "chronicle_close on the screen" fails at HEAD (not lane D).

## Commit recipe that worked (shared files)

`tools/content/data/ui/military_ui.json` and `economy_windows.json` carry other sessions' hunks at the same time. `commit --only` sweeps them; line-number patches misplace lines. Build the blob from HEAD by text replacement, `hash-object -w`, a temporary index, `write-tree`, `commit-tree`, `update-ref HEAD <new> <old>` (retries when HEAD moves), then `git reset -q HEAD -- <path>`; the helper is `commit_edit.py` in the lane's scratchpad (spec: path plus `whole` or `replace` pairs).

## Not done / blocked

- Rare screens beyond the first batch are rendered, not yet reviewed; windows that need game state (combat, peace conference, designers, MIO, raids) need captures from ui-b's shared boot.
- `tools/content/capture_commands.test.mjs` fails at HEAD ("chronicle_close on the screen"), not from lane D.

## Batch 2 (after the lead's rulings)

- 05a06942a: world tension popup in the kit (before/after `docs/plans/interface_r3/lane_d/tension_before_after.png`); title red by colour code R on the kit plate (no red kit art exists; the offline renderer ignores colour codes).
- e43c91010: Host and Navy overview empty pictures become scripted GUIs on anchor containers (`modules/ui_empty_lists.mjs`, new layout kind `anchor`, `ui_empty_lists.test.mjs`); runtime attach unverified; Wings keep the static picture (no trigger counts wings).
- 9797ef2bc: the lane page `docs/plans/interface_r3/lane_d/README.md`.
- Capture steps for ui-b's b2 boot: `C:/zui/stage2_d/d01.txt` to `d03.txt` (world tension popup, diplomacy window on the first realm, close).
- Ship class names: four starting variants need their own names (options sent to the lead: Banked Galley A Greyoar / B Harbour-Warden / C Longwake; Oared Galley A Old Row / B Gullrow / C Saltbench; High-Castled Warship A Stonecrown / B Wallship / C Highbulwark; Corsair Craft A Nightwake / B Tarkeel / C Duskrunner). On the owner's pick: `startName` in `tools/content/data/warfare_naval.json`, `forces.mjs` `historyVariants` and the ship lines' `version_name`, a test that no starting variant repeats its type's name.
- Owner answer 194 (values coloured, tabs joined to panels): not yet checked screen by screen; floating tabs seen in captures: the League's five, the Court of Whispers' two, the Great Fairs' two. Needs lane A's value codes and the lead's tab ledge choice.
- Tests failing at HEAD, not lane D: `economy_windows.test.mjs` Raise & Muster (priority rows) and the layout lint's `countrydeploymentview` `templates_grid` L6 (ui-c's Raise & Muster work in progress), `capture_commands.test.mjs` (chronicle_close).
- Staged previews: `Staged.write(dir)` deletes the target folder first; never write a stage into the scratch mod root, stage to its own folder and copy over.

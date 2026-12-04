# Code-art audit (K152)

**Status:** audit, read-only, 15 November 2026, by the Einar lane (which began as the art-debt lane), on the lead's request after the owner's verdict on the first real captures (K152): "i see things that were not created with imagegen and instead replaced with simple code art", and "i hate that everything wants to use circle icons".

**Rule:** all art is image-generated; code may only slice, resize and convert generated pictures, and may derive map textures from the map's own files (CLAUDE.md; K152).

## How the audit was made

- **Every shipped picture** was taken from the asset manifest the build writes (`art/source/asset_manifest.json`, 6,574 records). Each record's source picture, route, module manifest and processing ops were checked against the provenance log, and the full asset check (`tools/content/checks/assets.mjs`) was run on the applied tree: 7,640 shipped asset files, 0 new errors.
- **The shipped tree:** 7,438 image files under `gfx/`. Every one has a manifest record except 7 bitmap fonts (`gfx/fonts/zin_*`).
- **The builder code:** every module that writes pixels was read by a repository explorer, looking for code that draws fills, gradients, rectangles, lines, circles, composed shapes or rendered text.
- **Looking, not trusting labels:**
  - sample sheets of the shipped textures were decoded and viewed;
  - the raw generation sheets of the four roundel families were opened beside ten shipped icons each;
  - the 1,137 textures built by stretching were measured for flatness: the standard deviation of luminance over the middle 60% of each texture;
  - the owner's captures (`captures_c51540f35`: the main menu, the game setup, the country selection) were checked.

## The finding in one paragraph

No shipped module paints shapes. The canvas primitives in `lib/raster.mjs` have no caller outside tests. What reads as code art comes from three things.

1. **Stretched plates.** The interface reskin (`ui_reskin.mjs` and the window modules) builds 1,137 textures by cutting a patch of a generated material sheet and repeating one band of its pixels across the whole interior (`repeat x N at X`, `repeat y N at Y`, `frame_tile reduce`). Where the band is plain, the result is a flat fill with a thin edge. **291 of them are effectively flat** (luminance spread under 4, from 0 to 255), and 835 are under 8. They include the event option buttons, the standard buttons, tooltips, window bodies, the focus and research boards, scrollbars, sort headers, list rows, the date plate, and the front end's title plate and region tabs. They are derived from generated pictures, so they pass the asset check. On screen they read exactly as the owner says.
2. **Round masks and painted roundels.** Code applies circular alpha masks (`circle alpha`, `round alpha`, `round matte`, `medallion outline alpha`) to icon families whose raw pictures were themselves generated as round medallions (section "The roundel families").
3. **Placeholders.**
   - 18 engine fallback sprites (`GFX_leader_unknown`, `GFX_goal_unknown`, `GFX_idea_unknown`, `GFX_technology_medium` and more) stand in visible slots in diplomacy, intelligence, politics, the decisions view, popups, the event window and the game setup.
   - The catalog's fallback event picture `generic_court` stands on 114 events.

## Counts per family (shipped records)

| Family | Records | Origin | Round-framed | Flat (stretched plates, sd under 4) |
| --- | --- | --- | --- | --- |
| U ui_chrome (reskin, chancery, dialogs, research and more) | 5,320 | generated sheets, cut and stretched | 462 (technology 279, decision 119, doctrine 64) | 291 across U and G2 |
| I1 flag | 314 | generated sheets, cut | none | none |
| G2 ui_panel | 293 | generated sheets, cut and stretched | see the interface inventory | included above |
| E1 event picture | 176 | generated | none | none |
| A1 focus icon | 175 | generated catalog sheets, medallion cut | 175 | none |
| G2 stat icon | 66 | generated | some sockets and pips | none |
| FN font | 46 kept, plus 7 built | text atlases (allowed; not art) | none | none |
| D7 portrait (legacy pool) | 40 | generated (the bust style is a K129 and K152 portrait-lane issue) | none | none |
| F1, F2 and F3 loading, menu and front end | 37 | generated | none | none |
| M map texture | 22 | 14 derived from the map files; 8 generated (roads) | none | none |
| E1 news picture | 15 | generated | none | none |
| A3 people emblems (idea and focus) | 20 | generated round medallions | 20 | none |

**Derived from the map's own files (allowed):**
- `map/*.bmp` and the map textures (14);
- the minimap (`gfx/minimap/minimap.dds`, `ui_minimap.mjs`: land and water colour maps blended);
- the fog of war (`map/terrain/fow_rgb_waterspec_a.dds`, `map_fow.mjs`: a hillshade computed from the heightmap, and a sea-sparkle ramp);
- the Stranger's Road map base (`gfx/interface/zin/road/map_base.dds`, the minimap composite resized).

**Not art:**
- the fonts (`ui_fonts.mjs`, BMFont atlases);
- `BLANK_TEXTURE` in `technology_art.mjs` (a fully transparent 64x64 fallback, never visible).

**The logo** is the generated emblem `branding_emblem_v1`, keyed from black. The owner-drawing matte in `branding_prepare.mjs` is present but not used for the shipped logo; the owner's drawings stay private.

**For the record:** `branding_emblem_v1` and 154 other shipped pictures were made with gpt-6-astra before K74 (`docs/plans/zin-art/astra_audit.md`).

## Code-made or code-flattened pictures, ranked by time on screen

| Rank | Path | Where the player sees it | Made by | Lane | Flatness (sd) |
| --- | --- | --- | --- | --- | --- |
| 1 | `gfx/interface/zin/dialogs/event_option.dds` | every event's option buttons | `ui_dialogs.mjs` (reskin of `ui-buttons-neutral`) | interface (W5) | 1.11 |
| 2 | `gfx/interface/tooltip_tile.dds` | every tooltip | `ui_reskin.mjs` (`ui-chrome-neutral`) | interface (reskin) | 2.22 |
| 3 | `gfx/interface/button_123x34.dds` (and `_alt`, `_gray`, `button_148x34`, `_light`, `_221x34`, `_261x34`, `_359x34`, `button_94x31`, `button_type_1` to `_9`, `standard_button_88`, `small_button_71x26`, `big_button_232`) | standard buttons in nearly every window (`GFX_button_123x34` alone has 93 uses) | `ui_reskin.mjs` (`ui-buttons-neutral`) | interface | 1.2 to 3.0 |
| 4 | `gfx/interface/date_pause_button_bg.dds` | the date and pause plate, always on screen | `ui_reskin.mjs` | interface | 1.39 |
| 5 | `gfx/interface/zin/dialogs/event_title.dds`, `event_reading.dds`, `event_well.dds` | the event window's title, text panel and well | `ui_dialogs.mjs` (`ui-chrome-chancery`) | interface (W5) | 2.3 to 3.1 |
| 6 | `gfx/interface/zin/research/focus_board.dds` | the focus tree's board | `ui_research.mjs` (`ui-focus-board`) | interface (W3) | 2.26 |
| 7 | `gfx/interface/focusview/titlebar/focus_completed_texture.dds`, `focus_ongoing_texture.dds`, `focus_*_joint_bg.dds`, `focus_completed_mask.dds` | the focus plaques' states | `ui_reskin.mjs` (`ui-chrome-chronicle`) | interface | 1.2 to 3.7 |
| 8 | `gfx/interface/zin/research/techtree_board.dds`, `research_body.dds`, `research_title.dds`, `research_window.dds`, `research_strip.dds` | the research window | `ui_research.mjs` | interface (W3) | 2.1 to 3.8 |
| 9 | `gfx/interface/tiles/tiled_window_small_small.dds`, `tiled_mini_dialog*.dds`, `tiles_dialog.dds`, `small_tiles_dialog.dds`, `tiled_paper_bg*.dds`, `tiled_plain_bg2.dds`, `tiled_window_2b_border.dds` | the bodies of small windows and dialogs | `ui_reskin.mjs` (`ui-chrome-neutral`) | interface | 2 to 3.8 |
| 10 | `gfx/interface/zin/chancery/body.dds`, `box.dds`, `title.dds`, `reading.dds`, `inset.dds`, `inset_small.dds`, `category_end.dds`, `lend_lease_*.dds`, `peace_lobby.dds` | the Chancery windows (diplomacy, trade, peace) | `ui_chancery.mjs` | interface (W2) | 1.8 to 3.6 |
| 11 | `gfx/interface/decisionview/event_item_bg.dds`, `tiles/tiled_decisions_bg_small.dds`, `decision_item_bg` | the decisions view | `ui_reskin.mjs` | interface | 2.3 to 3.1 |
| 12 | `gfx/interface/scrollbar_vertical_bg.dds`, `scrollbar_horisontal_bg.dds`, `scrollbar_sliderbackground_line.dds` | every scrolling list | `ui_reskin.mjs` (`ui-chrome-banner-hall`) | interface | 1.2 to 1.3 |
| 13 | `gfx/interface/sort_*.dds` (68, 75, 81, 89, 134, 160, 242, 246, 247), `list_button.dds`, `messagesettings_listbutton.dds` | list headers and rows | `ui_reskin.mjs` | interface | 1.2 to 1.5 |
| 14 | `gfx/interface/zin/frontend/title_plate.dds` | the main menu's ZIN title plate (the red plate in the captures) | `ui_frontend.mjs` (`ui-chrome-banner-hall`) | interface (W6) | 3.19 |
| 15 | `gfx/interface/zin/frontend/filter.dds` | the country selection's region tabs (flat red and blue blocks) | `ui_frontend.mjs` | interface (W6) | two flat halves |
| 16 | `gfx/interface/tiles/tiled_frontend_upper_bar.dds`, `tiled_frontend_lower_bar.dds` | the game setup's top and bottom bars | `ui_reskin.mjs` | interface | under 4 |
| 17 | `gfx/interface/zin/dialogs/dialog_window.dds`, `settings_panel.dds`, `settings_row.dds`, `menu_load_*.dds`, `menu_save_*.dds`, `bh_*.dds`, `cn_*.dds`, `tension_*.dds` | the menus, settings, save and load, and the bar windows | `ui_dialogs.mjs` (`ui-chrome-neutral`) | interface (W5) | 1.1 to 3.8 |
| 18 | `gfx/interface/diplo_popup_*.dds`, `popup_window/*.dds`, `tutorial/hint_bg.dds` | popups and hints | `ui_reskin.mjs` | interface | under 4 |
| 19 | engine fallback sprites `GFX_leader_unknown` (5), `GFX_goal_unknown` (3), `GFX_idea_unknown` (3), `GFX_technology_medium` (3), `GFX_decision_unknown`, `GFX_ideology_unknown`, `GFX_relation_unknown`, `GFX_navalcombat_ship_icon_unknown` | diplomacy (6), intelligence ledger (3), popups (3), politics (2), game setup (2), decisions (1), event window (1) | the `.gui` files name the fallback (FALLBACK_HIT) | interface | placeholder |
| 20 | the catalog fallback event picture `generic_court` | 114 events across the Aenor, east, cold, dark, deep, dominion and elves chains (FALLBACK_KEY) | the event data of each chain | each event's lane | placeholder picture |

**Functional fills** (progress bars, health and organisation bars, separators) are also flat. That is expected for a fill, but their frames and backgrounds come out flat too:
- `research_progressbar*`, `construction_progressbar*`, `production_progressbar_bg`;
- `navieslist_bar_*`, `army_badge_bar_*`, `mapicons/mapicon_bar_*`;
- `logistics_status_*`, `pol_goal_progress*`, `occupation/*_bar*`.

They are listed in the plan as one sheet, not ranked above.

The full list of the 291 flat textures, with paths and flatness, is reproducible: decode each manifest record whose ops contain `repeat x` or `repeat y`, and measure the luminance spread over the middle 60%.

## The roundel families (circle icons)

Every one of the four content families was **generated round**. The raw sheets are round medallions, coins or seals with the frame painted in, and the code then masks them round. A new shape therefore needs redrawing, not recutting. I opened one raw sheet of 12 per family beside ten shipped icons each, and counted the whole family from the processing records.

| Family | Round icons | Raw pictures | Processing ops | Redraw requests (sheets of 12) |
| --- | --- | --- | --- | --- |
| Focus icons (and the idea pictures cut from the same cells) | 175 of 175 | 15 catalog sheets of copper-rimmed round scenes | `medallion outline alpha` | 15 |
| Decision icons | 171 of 171 | 10 sheets of gold-ringed roundels (119), and 52 separate 32x32 roundel pictures under `art/source/decision/idea/` | `detect seal`, `round alpha`; the 52 as made | 15 |
| Technology icons | 279 of 279 | 23 sheets of blue-rimmed parchment medallions | `detect medallion`, `cut 4px inset`, `circle alpha` | 24 |
| Doctrine icons | 64 of 70 (the 6 tabs are not round) | round bronze coins | `detect medallion`, `circle alpha` | 6 |

**The other round frames:**
- the people emblems (20 idea and focus pictures, generated round medallions);
- the Sealed Work medallions and tab emblems (`ui_research.mjs`, `round matte`);
- the round sockets and pips of the UI sheets (`socket_round*`, `pip_round`);
- the Stranger's Road companion socket (generated as a round bronze socket).

The interface lane's inventory (`docs/plans/interface_r3/circles_inventory.json`) counts 893 round-framed interface textures in all.

**Unused focus icons: none.**
- All 175 catalog focus keys are named as focus icons in the shipped files, and 171 of them are also idea pictures from the same cells; only `crown_aen`, `generic`, `order_lesser` and `temple_parim` are focus-only.
- The other 10 files in `goals/zin` are the people emblems, which are idea-only and are counted under the people emblems.

## The Stranger's Road window, piece by piece

| Piece | Origin |
| --- | --- |
| `bg`, `socket`, `seal` (5 frames), `lamp` (3), `silhouette` | generated (gpt-6-luna, round 1 and 2), accepted, shipped unchanged |
| `mark` (3), `dot` (2), `marker` (3), `fog` (4) | generated (gpt-6-luna, round 3 and 4, magenta key), accepted, shipped unchanged |
| `family`, `family_locked` (action faces), `map_edge` | generated (gpt-6-luna, round 4), accepted. The map edge's 600x300 opening was cut exactly by code from the generation (a cut, allowed) |
| `map_base` | derived from the map's own files (the minimap composite, resized) |
| `map_frame` | dropped: the round-4 frame's opening missed the spec |
| the opener decision icon `GFX_decision_zin_road_open` | interim catalog picture (`scroll_sealed`) |
| the Chancery chrome the window borrows (`GFX_zin_cha_section`, `_reading`, `_inset`, `_inset_small`) | stretched plates from `ui-chrome-chancery` (flat, ranks 10 above) |
| the socket and the seal | round by design (generated round); they fall under the circle redesign |

## Replacement plan, in tranches

The interface lane owns the window chrome and has the next image turn. No generation is done by this audit.

| Tranche | What | Requests | Owner | Order |
| --- | --- | --- | --- | --- |
| R0 | The new icon shape: the interface lane's shape sheet (tablets with clipped corners as the working choice; arched and shield plaques as alternatives), with the tablet's mask and proportions | the interface lane's count | interface | first |
| R1 | **One test sheet of 12 focus icons** in the tablet shape, for the owner's morning look | 1 | Einar lane (art debt) | after R0 and the interface lane's IMAGE-TURN-free.md |
| R2 | Focus icons, all 175 (their idea pictures follow from the same cells) | 15 | Einar lane | after the owner approves R1 |
| R3 | Decision icons, 171 (119 from sheets and 52 from the separate pictures, redrawn as sheets) | 15 | Einar lane | after R2 |
| R4 | Technology icons, 279 | 24 | Einar lane | after R3 |
| R5 | Doctrine icons, 64 | 6 | Einar lane | after R4 |
| R6 | People emblems (20) and the Sealed Work medallions and tab emblems | about 3 | owning lanes | after R5 |
| R7 | **Flat plates: generate each surface at its real size instead of stretching a band.** The interface lane's redesign (K152: contrast and readability first) decides the look. As a count: buttons in all sizes (3), the event window set (2), window bodies and tiles (4), tooltip and popups (2), scrollbars, sort headers and list rows (2), the date plate and top bars (1), the front end title plate and region tabs (1), the focus and research boards (2), the Chancery set (2), menus, settings and save/load (2), progress-bar frames (1) | about 22 | interface | with the interface redesign |
| R8 | **Fallback sprites:** point the 18 visible slots at real art. Most are references to the ZIN catalogue or existing sprites, not new art | 0 to 4 | interface | with R7 |
| R9 | **`generic_court` on 114 events:** give each chain's events their own beat pictures (the event-beat route) | about 40 (one per beat, grouped by chain) | each event's lane | after R7 |
| R10 | The 154 astra pictures (`astra_audit.md`) | separate count | art debt | separate |

**Total for R1 to R6:** about 64 requests. R7 to R9 come to about 62 to 66 more.

## R8: the 18 fallback slots, resolved (15 November)

No file was changed. These slots name engine defaults (`ENGINE_DEFAULTS` in `tools/content/lib/ui_plan.mjs`). The game fills them at run time and shows the default only when there is nothing to show, and a default cannot be re-pointed in the `.gui` without breaking that. What matters is the texture behind each default.

- **13 slots already show ZIN-generated pictures.** No change is needed. The asset check's FALLBACK_HIT is a false positive for an engine default that ZIN has reskinned.

  | Sprite | Slots | Texture | Source |
  | --- | --- | --- | --- |
  | `GFX_goal_unknown` | 3 | `goals/goal_unknown.dds` | the generated pictogram `rule_unknown` |
  | `GFX_idea_unknown` | 3 | `ideas/idea_unknown.dds` | the generated pictogram `rule_unknown` |
  | `GFX_technology_medium` | 3 | `technologies/tank_icon.dds` | the generated pictogram `knight_barded` |
  | `GFX_decision_unknown` | 1 | `decisions/decision_generic_decision.dds` | the generated pictogram `decision_category_generic` |
  | `GFX_ideology_unknown` | 1 | `ideologies/unknown.dds` | the generated sheet `icons-ideologies` |
  | `GFX_relation_unknown` | 1 | `relations/relation_unknown.dds` | the generated sheet `icons-relations-1` |
  | `GFX_navalcombat_ship_icon_unknown` | 1 | `navalcombat/ships/unknown.dds` | the generated sheet `icons-ships` |

- **5 slots need a picture: `GFX_leader_unknown`.** They are in diplomacy, politics, the event window, popups and the game setup. Its texture (`gfx/leaders/leader_unknown.dds`) is a stretched patch of the banner-hall cloth (sd 6.9), so an unknown leader shows a cloth plate where a face should be.
- **The same reskin rows** (`tools/content/data/ui/reskin.json`, fit `frame_tile`) give six more portrait defaults a cloth or Chancery plate: `GFX_leader_unknown_female`, `GFX_portrait_unknown`, `GFX_portrait_unknown_female`, `GFX_leader_marshal_unknown`, `GFX_operative_unknown` and `GFX_portrait_operative_unknown`, plus the map icon `GFX_mapicon_operative_unknown`.
- **They need one generated sheet of unknown portraits** in ZIN's own portrait style (K129, K152): a hooded man, a hooded woman, a marshal and an operative, each faceless in shadow. That is about 1 request, for the portrait lane. The reskin rows then point at those cells instead of the cloth.
- **Done (15 November):** the portraits lane drew them (K136, commit ca2f8e72e), and the reskin draws them with a new fit, `portrait` (`lib/ui_portraits.mjs`, table `data/ui/portrait_defaults.json`). Each portrait is cover-cropped to the vanilla size and is opaque.

  | Texture | Portrait |
  | --- | --- |
  | `leader_unknown.dds` | hooded man |
  | `leader_unknown_female.dds` | hooded woman |
  | `leader_marshal_unknown.dds` | closed helm |
  | `operative_unknown.dds` | the faceless figure, a named swap until the cowled operative is accepted |

  - **The rows:** eight `reskin.json` rows changed to `portrait`: the six above, `GFX_no_combat_leader` (which shares `leader_unknown.dds`) and the operative map icon.
  - **The check:** `validateReskin` refuses any `gfx/leaders/*unknown*.dds` slot that is not a portrait, unless the table lists it as pending with a reason (`row.unknown_portrait`). It is tested in `tools/content/ui_portraits.test.mjs`.
- **The check change (made 15 November, accepted by the lead):** FALLBACK_HIT now passes over an `ENGINE_DEFAULTS` sprite when every texture behind it is shipped by ZIN with a module-manifest line, from a reviewed generated source, and none of the line's ops is `repeat x` or `repeat y` (`tools/content/checks/assets.mjs`; test in `tools/content/assets.test.mjs`).
  - **Reason:** the engine fills these slots at run time, so the slot shows the texture behind the default.
  - **On the real mod:** the reskinned defaults pass, the seven above among them. `GFX_leader_unknown`, `GFX_portrait_unknown`, `GFX_portrait_unknown_female` and `GFX_placeholder` still fail because they are stretched plates. They clear when the portraits lane's sheet replaces the cloth.
  - **The baseline:** its FALLBACK_HIT entries for the exempt sprites now read as fixed.

The table for R7 (the 1,137 stretched textures, the 291 flat ones marked, sorted by the top twenty) is `docs/plans/zin-art/stretched_plates.md`. The R1 test sheet is prepared in `docs/plans/zin-art/r1_focus_tablet_test.md`.

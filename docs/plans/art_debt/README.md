# Art debt (13 November 2026)

**Disposition (23 November 2026):** superseded by the bulk asset redraw (`docs/plans/assets_bulk/README.md`, owner answers 169, 170 and 174), which measures the applied mod again and owns every picture still shared or placeholder; this list of 13 November is kept as a record.

Every sprite in the applied tree that still draws a placeholder, a catalogue picture shared by many items, or another family's art, ordered by how often a player sees it.
Measured on the applied tree at e67c5bcda (the M12 apply) plus later commits, with `hoi4.image_audit` (hoi4-imagegen 0.3.6, read only), `node tools/content/checks/assets.mjs` and a texture-sharing count over `interface/*.gfx`.
This replaces STATUS "Earlier log and queue" items 5 and 5a, which were measured on 25 October.

## What changed since 25 October

- Item 5 is stale: no sprite draws `gfx/interface/zin/frame.dds` any more. Doctrines (86), equipment (165), technologies (286 of 292) and units (192) have their own art. The leftovers are below (P1, P8, P9).
- Item 5a (`docs/plans/zin-art/pending_from_integration.md`, 792 rows) is partly stale: the asset check now reports 309 focus icons over a tree's cap, 117 sharing an icon with a prerequisite, 41 over the game cap, 22 event pictures over the game cap and 58 exact duplicates (was 302 before the reskin lanes). The 15 realm flags of that file are shipped.
- **Accepted art that never reached the game:** 300 focus plates (26 accepted sheets of `tools/content/data/focus_art_cells.json`: Aenor, Lerendor, part of Oxur) and 146 idea pictures (14 accepted sheets of `idea_art_cells.json`) are accepted, and `buildFocusArt` ships all 300 when run alone (13 November), but the applied tree has no `interface/zin_focus_art.gfx`, no `gfx/interface/goals/zin/focus/` and no `gfx/interface/ideas/zin/picture/`. The next integration build should ship them; the lead checks why the M12 build did not.

## Counts

| Rank | Surface | What a player sees | Debt | Size and family | Owner |
| --- | --- | --- | --- | --- | --- |
| P1 | Technology tree | 6 technologies and the Learning category draw `gfx/interface/zin/unknown/technology.dds` (cord_reckoning, deep_road_shoring, dike_craft, kalioth_forge, stair_builders_measure, sunfields_hull_craft; `GFX_zin_development_modifier`, the `zin_dev_learning` category icon and picture) | 9 sprites | technology 64x64, state_modifier, decision_category_icon 52x40, decision_category_picture 114x101 | this lane |
| P2 | Focus trees | 6,530 of 6,536 focuses draw one of 180 catalogue icons (`zin_catalog_focus_icons.gfx`); the commonest is used by 135 focuses | 4,028 plates planned in `focus_art_cells.json` (+300 accepted, unshipped) | focus 100x88 (ZIN Chronicle plate) | this lane, tree by tree |
| P3 | Events | 1,488 event picture lines on 154 pictures; `zin_evt_generic_court` 268 events, `generic_wilds` 181, `generic_peace` 108, `generic_war` 103, `generic_sea` 97 | 1,334 reuses past the first; 22 pictures over the cap of 8 | report_event 210x176, news_event 397x153 | this lane (not the canon rows) |
| P4 | National spirits | 2,115 idea picture lines on 327 pictures; `zin_people_men` 77, `eye_watchful` 57, `fort_wall` 49 | 1,489 pictures planned in `idea_art_cells.json` (+146 accepted, unshipped) | idea_spirit 64x64 | this lane |
| P5 | Decisions screen | category icons (33) and pictures (15) that draw national-spirit art | 48 sprites | decision_category_icon 52x40, decision_category_picture 114x101 | this lane |
| P6 | State and country modifiers | `GFX_modifiers_zin_*` that draw national-spirit art (deep past, scars, Zol, habitats) | 26 sprites | state_modifier | this lane |
| P7 | Institutions (`interface/zz_zin_institutions.gfx`) | every sprite draws a national-spirit picture: operation phases 120, special projects 43, operations 40, agencies 36, officer corps 27, MIO 26, abilities 13, scholar traits 9, workshops 9, raids 8 | 342 sprites (331 distinct uses) | operation_picture, special_project_icon, operation_icon, agency_upgrade and agency_logo, officer_corps_spirit, mio_trait and mio_policy, commander_trait, raid | this lane |
| P8 | Equipment and MIO | 33 archetype pictures double as their MIO's icon | 33 sprites | mio_department | this lane |
| P9 | Doctrine screen | checked: `GFX_zin_doctrine_track_<track>` (zin_windows.gfx) and `GFX_zin_track_<track>_bg` are both the 360x660 track background, and the 64x64 track icons have their own files (`gfx/interface/doctrines/zin/zin_track_<track>_icon.dds`); no debt | 0 | — | — |
| P10 | Unused decision sprites | 33 `GFX_decision_<catalogue key>` sprites draw idea art; lane I12 moved the decisions to their own seals, so these are checked for use before any art is made | 33 sprites | decision 32x32 | this lane |
| — | Canon contradictions (`docs/plans/canon_art_audit/findings.md`) | super events, story events, portraits, flags, loading screens | per that file | — | zin-canon-world-art, zin-canon-story-art |
| — | Interface sheets (chrome, windows, the 58 exact duplicates of reskinned interface textures) | — | — | gui_texture | zin-interface-r3 |
| — | Portraits (`PORTRAIT_ANATOMY_CLAUSE` 252), flags (`FLAG_MISSING` 225 dynamic tags, planned family X11) | — | — | — | portrait and flag lanes |

Totals for this lane: 9 placeholders, about 4,330 focus plates, about 1,630 idea pictures, event pictures for 1,334 reuses, and 501 sprites of other families on borrowed art.

## Route

Every new picture is made one asset per call through the `hoi4_imagegen` MCP (provider chatgpt_login, gpt-6-luna), processed by its family, validated, previewed beside vanilla at native size and approved by review; the processed PNG is copied to `art/source/<surface>/`, its generation and review lines go to `art/source/provenance.jsonl`, and a builder module rewrites the sprite's texture in the staged tree, as lane I12 does for idea seals (`tools/content/modules/decision_art.mjs`, `applyIdeaSeals`).
Throughput on the ChatGPT login is three calls at a time, so P2 to P4 (about 7,300 pictures) take many sessions; they go tree by tree and event file by event file after the smaller surfaces close.

## Batches

The batch log is `batches.md` in this folder: one row per batch with sprites, commit and evidence.

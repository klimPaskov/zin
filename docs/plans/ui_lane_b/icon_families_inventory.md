# Icon families inventory (UI lane B, read-only)

Scope: five icon families the owner wants redrawn as ZIN art with a non-round, family-specific form (K152, K156: no round frames and no single uniform frame; K130: no base-game art left on screen). Read-only research; no repo file was edited. Sizes are written width x height. DDS headers store height at byte 12 and width at byte 16; the sizes below were converted to width x height.

## Summary table

| Family | Concepts | Visible sprite names | Own ZIN pictures today | Base-game pictures still shown | Distinct pictures to replace |
| --- | --- | --- | --- | --- | --- |
| Technology | 292 defined; 285 visible (7 gate techs are grant-only) | 285 GFX_<tech>_medium | 279 round roundels (64x64) | 0 in the tile; 6 techs show the ZIN square frame | 285 (279 round + 6 frame) |
| Doctrine | 63 (registry) | 63 GFX_zin_gd_ / zin_sub_ / zin_track_ *_medium or _icon | 61 round medallions (64x64) | 2 referenced textures absent; GUI sprites from vanilla on the doctrine screen | 63 medallions plus 6 ledger/tab pictures, 3 decor strips, track backgrounds |
| Commander trait | 304 (registry); 319 leader_traits blocks parsed | GFX_trait_<trait key> | 0 | 75 traits resolve to vanilla GFX_trait_<key> (23x33 badges); 244 have no sprite | 304 (registry target: one emblem per trait) |
| Medal | 0 ZIN medal definitions | vanilla GFX_medal_icon_* and ribbon sprites | 0 | all of them (vanilla common/unit_medals, interface/medals.gfx) | depends on whether ZIN keeps vanilla unit medals (section 4) |
| MIO | 9 organisations; 90 MIO trait references on 14 sprite names; 12 policy sign references | GFX_zin_workshop_* (9), GFX_zin_mio_* (14 used by workshops, 35 defined) | 22 painted pictures (65x67), shared with the ideas art | department and trait icons in the MIO window stay vanilla (48x48, 20x20) | 22 distinct textures (the 9 organisation pictures are among them) |

## 1. Technology

### 1.1 What a ZIN game can show

- The tile sprite for each technology is named GFX_<technology key>_medium, for example GFX_zin_tech_arquebuses_medium. The engine resolves the name by convention; no technology file carries an icon field (grep for icon in common/technologies returns nothing).
- Definitions: interface/zin_technologies.gfx, 1149 lines, 286 spriteType entries: 285 technology sprites plus GFX_zin_technology_blank (blank.dds). Header lines 1-3 say the file holds the technology tile icons and that a sprite points at the ZIN frame texture until its own DDS ships.
- Generator writes this file at tools/content/modules/technologies.mjs:972; the name list comes from technologyIconKeys at :900 (every technology whose grantOnly is false).
- Technology files: common/technologies/zin_*.txt, 10 files. Technologies per file: zin_arms 56, zin_camp 26, zin_engines 29, zin_gates 7, zin_industry 60, zin_lore 22, zin_mounts 31, zin_naval 31, zin_scholarship 23, zin_skies 7 (total 292). The 7 in zin_gates.txt are grant-only and never shown (zin_gates.txt header line 2).
- Texture per sprite: gfx/interface/technologies/zin/<tech key>.dds, 279 files for visible techs, all 64x64 (DDS). blank.dds (64x64, transparent) lives in the same folder.
- Six visible techs point at gfx/interface/zin/unknown/technology.dds (64x64): zin_tech_kalioth_forge, zin_tech_stair_builders_measure, zin_tech_dike_craft, zin_tech_deep_road_shoring, zin_tech_cord_reckoning, zin_tech_sunfields_hull_craft. It is a square dark plaque with a round recess; its constant is FRAME_TEXTURE at tools/content/modules/technology_art.mjs:17.
- Seven gate techs (zin_tech_gate_rocket_site, _mega_gun, _nuclear_reactor, _nuclear_reactor_heavy_water, _commercial_reactor, _fuel_silo, _synthetic_refinery) point at gfx/interface/zin/research/gate_*.dds. They are grant-only and not drawn.
- Tree layout: item sizes are ITEM.small 72x72 and ITEM.large 183x84 (tools/content/lib/tech_layout.mjs:17). Small items are used for techs with force_use_small_tech_layout = yes (for example zin_tech_hedge_fighting in common/technologies/zin_arms.txt) and for every folder's small item (tools/content/lib/tech_tree_gui.mjs:149-151).
- The tree GUI is interface/countrytechtreeview.gui (ZIN copy, 109400 bytes). It does not name GFX_technology_medium directly. tech_tree_gui.mjs:163 rewrites the engine fallback GFX_technology_medium in the item templates to GFX_zin_technology_blank, so an empty slot shows the transparent blank.
- Vanilla fallback sprites still defined in vanilla only: GFX_technology_medium -> gfx//interface//technologies//tank_icon.dds (interface/countrytechtreeview.gfx:1299-1301, 76x42); GFX_technology_small -> tank_small_icon.dds (:1304-1306, 33x22). No ZIN file references GFX_technology_small.

### 1.2 Vanilla form

- Vanilla technology pictures under gfx/interface/technologies/ are free-standing pictograms on transparent backgrounds with no frame: AA_1_allies.dds (103x50), AT_1_axis.dds (118x46), tank_icon.dds (76x42), subtech_art.dds (33x22), radio_detection.dds (64x64). Silhouette and colour pictogram, not round.
- ZIN's own tiles are round: circle alpha at tools/content/modules/technology_art.mjs:48 ("detect medallion", "cut 4px inset", "circle alpha"). The visible result is a parchment disc with a painted scene.

### 1.3 Generator and sources

- Cells: tools/content/data/tech_art_cells.json (CELLS_FILE at technology_art.mjs:15).
- Source sheets: art/source/technologies/technology-01.png through technology-15.png (the folder has 23 entries in total).
- Output: gfx/interface/technologies/zin/*.dds written by tools/content/modules/technology_art.mjs (buildTechnologyArt). Manifest: art/source/technology_art_manifest.json (279 entries at last count, 118 KB).
- Blank tile: BLANK_TEXTURE at technology_art.mjs:24 (64x64 transparent).
- Shared writer for the GFX file: technologies.mjs:972.

### 1.4 Counts

- Visible technologies: 285 (292 minus 7 grant-only gates).
- Distinct pictures to replace: 285 tiles. Of these, 279 are round roundels now and 6 use the square frame.
- Plus one blank slot picture (GFX_zin_technology_blank) if the blank must change.

## 2. Doctrines

### 2.1 What a ZIN game can show

- Grand doctrine icon: icon = GFX_zin_gd_<key>_medium in common/doctrines/grand_doctrines/zin_doctrines.txt (15 entries at lines 7, 57, 105, 174, 219, 264, 323, 381, 427, 478, 517, 575, 635, 686, 741).
- Sub-doctrine icon: icon = GFX_zin_sub_<key>_medium in common/doctrines/subdoctrines/air, land and sea zin_doctrines.txt (air lines 7, 47, 87, 127; land lines 7, 50, 97, 139, 178, 225, 278, 327, 377, 423, 473 and more; sea and special_forces folders also exist).
- Track icon: icon = GFX_zin_track_<key>_icon in common/doctrines/tracks/zin_doctrines.txt (line 6 GFX_zin_track_foot_icon, line 17 siege, line 28 mounted, line 39 command).
- Folders: common/doctrines/folders/zin_doctrines.txt sets ledger_gfx = GFX_zin_doctrine_<f>_ledger and tab_gfx = GFX_zin_doctrine_<f>_tab (generator technologies.mjs:818).
- Definitions: interface/zin_doctrines.gfx (328 lines, 80 spriteType entries). Medallions GFX_zin_gd_*_medium and GFX_zin_sub_*_medium (for example lines 44-46 for GFX_zin_gd_command_of_the_sea_medium, texture gfx/interface/doctrines/zin/zin_gd_command_of_the_sea.dds). Folder tabs GFX_zin_doctrine_{air,land,naval}_tab with noOfFrames = 2 (lines 31-34 for land). Decor strips GFX_zin_doctrine_decor_{air,land,naval} (lines 14-24).
- Registry: 63 doctrine concepts (summary family doctrine, target "one plate per grand doctrine, track and sub-doctrine").
- Missing files: the registry lists gfx/interface/doctrines/zin/zin_track_hidden_special_icon.dds and gfx/interface/doctrines/zin/zin_sub_hidden_special_forces.dds as textures. Neither file exists, and no common/ or interface/ file names them. tools/content/data/doctrine_art_cells.json lists them (lines 94, 113, 160), and line 155 says they were left off the sheet because the reserve special-forces folder was removed on 8 November 2026. Treat the registry count (63) as overstated by these two; a registry rebuild would confirm.
- Doctrine GUI (ZIN interface/doctrines/doctrines_view.gui): line 109 quadTextureSprite = GFX_grand_doctrine_frame (vanilla, defined in vanilla interface/doctrines/doctrines.gfx); lines 116, 230 and 501 quadTextureSprite = GFX_mobile_warfare_medium (vanilla, defined in vanilla interface/Technologies.gfx); line 89 spriteType = GFX_tech_bonus (vanilla countrytechtreeview.gfx). These are base-game pictures visible on the doctrine screen.
- Track sizes: @doctrine_track_width = 424 and @doctrine_track_height = 764 (doctrines_view.gui lines 2-3).

### 2.2 Vanilla form

- Vanilla doctrine icons are gfx/interface/doctrines/icons/doctrine_<key>.dds, 64x64 (checked: doctrine_strategic_destruction.dds is 64x64), referenced as GFX_doctrine_<key>_medium (vanilla interface/doctrines/doctrines.gfx:588-589). 105 files in that folder. Sampled 5: free-standing coloured pictograms (orange tank, blue aircraft, trucks, silhouettes) on transparent backgrounds, no frame, not round.

### 2.3 Generator and sources

- Cells: tools/content/data/doctrine_art_cells.json (CELLS_FILE at doctrine_art.mjs:15).
- Frame texture: gfx/interface/zin/unknown/doctrine.dds (doctrine_art.mjs:17).
- Sizes: SIZE = { medallion 64, bg [360, 660], tab [182, 61], decor [764, 82] } (doctrine_art.mjs:21; comment lines 18-20).
- Sheets: art/source/doctrines/doctrine-medium-01..05.png, doctrine-tab-01.png, doctrine-track-01..02.png, doctrine-decor-01.png (9 sheets). Medallion method is circle alpha (doctrine_art.mjs:105).
- Output: gfx/interface/doctrines/zin/*.dds, 70 files: 64 at 64x64 (medallions, ledgers and the frame), 3 tabs at 364x61 (two frames of 182x61), 3 decor strips at 764x82. Manifest art/source/doctrine_art_manifest.json (70 entries).
- GFX writer: technologies.mjs:893-895 (sprite lists), :980-987 (doctrine art entries); common writers :818-878.

### 2.4 Counts

- Distinct medallions to replace: 63 (61 on disk, 2 referenced but absent).
- Frames to replace: 6 ledger/tab pictures (GFX_zin_doctrine_{air,land,naval}_{ledger,tab}).
- Decor strips: 3 (764x82).
- Track backgrounds: one per track (SIZE.bg 360x660).

## 3. Commander (unit leader) traits

### 3.1 What a ZIN game can show

- Trait definitions are leader_traits blocks in common/unit_leader/ and common/country_leader/. Parsed count: 319 blocks.
  - common/unit_leader/00_traits.txt: 102 (header lines 1-4 say it overrides the vanilla file of the same name).
  - common/unit_leader/zin_einar.txt 12; zin_red_wake_traits.txt 5; zin_dark_traits.txt 2; zin_dominion_traits.txt 1; zin_kusven_traits.txt 1; zin_yeldenne_glo.txt 1.
  - common/country_leader/00_zin_leader_traits.txt 50; zin_afrit_traits.txt 7; zin_character_traits.txt 75; zin_military_traits.txt 43; zin_temper_traits.txt 20.
- The registry counts 304 trait concepts (tools/content/data/ui/icon_registry.json, family trait). The 15-entry gap to the parsed 319 is not reconciled here.
- No trait block carries a sprite or gui_icon field (grep for sprite and gui_icon in common/unit_leader and common/country_leader returns zero hits). The engine convention is GFX_trait_<trait key>. The icon_registry parser (tools/content/modules/icon_registry.mjs:202-205) reads sprite and gui_icon fields and finds none, so all 304 registry trait concepts have a null sprite (withoutIcon 304).
- Vanilla GFX_trait_<key> definitions are in vanilla interface/unitleaderwindow.gfx: 141 GFX_trait_ sprites, every one a texture of 23 wide by 33 tall (the header reads 33 then 23, height first).
  - Matches: 75 ZIN trait keys have a vanilla GFX_trait_<key>, and all 75 are entries of common/unit_leader/00_traits.txt. Examples: old_guard, brilliant_strategist, inflexible_strategist, politically_connected, brave, war_hero, career_officer, trait_cautious, trait_reckless, media_personality, harsh_leader, infantry_officer, cavalry_officer, engineer_officer, logistics_wizard, offensive_doctrine, defensive_doctrine, fast_planner, thorough_planner, unyielding_defender, aggressive_assaulter, organisational_leader, inspirational_leader, expert_delegator, organizer, cavalry_leader, infantry_leader, skilled_staffer, trickster, winter_specialist, adaptable, winter_expert, trait_engineer, commando, desert_fox, swamp_fox, trait_mountaineer, hill_fighter, jungle_rat, ranger, urban_assault_specialist, naval_invader, cavalry_expert, fortress_buster, scavenger, infantry_expert, ambusher, invader_ii, naval_liason, skirmisher, expert_improviser, guerilla_fighter, blockade_runner, spotter, superior_tactician, ironside, old_guard_navy, operative_* (12 of them), sick, wounded, reassigned, disgruntled, demoted, recently_promoted. These show base art.
  - Without a vanilla or ZIN sprite: 244 definitions. Of these, 26 are vanilla-named entries in 00_traits.txt that have no vanilla GFX_trait_ (fleet_protector, concealment_expert, lone_wolf, search_pattern_expert, ground_pounder, big_guns_expert, safety_first, smoke_screen_expert, marksman, crisis_magician, arctic_water_expert, inshore_fighter, blue_water_expert, green_water_expert, gentlemanly, gunnery_expert, cuts_corners, chief_engineer, navy_media_personality, bold, navy_career_officer, battleship_adherent, caustic_personality, craven, naval_lineage, motivated, exiled_leader); the other 218 are ZIN-only traits (zin_einar_*, zin_trait_*, zin_adv_*, zin_chief_*_1..3, zin_trait_temper_*).
  - Engine fallback for a missing trait sprite: tools/content/lib/ui_plan.mjs:156 lists GFX_trait_unknown among ENGINE_DEFAULTS; vanilla GFX_trait_unknown is gfx/interface/traits/trait_unknown.dds. Whether the engine draws it for ZIN trait keys without a sprite is not verified in this read.
- Where the trait strip is drawn: interface/unitleaderwindow.gui lines 381, 397, 413, 429 (GFX_trait_attack, _defense, _planning, _logistics). These are vanilla names in the leader window's stat strip, base art.
- ZIN has no trait sprite definitions of its own: grep of interface and gfx for GFX_trait_ definitions returns only vanilla names. ZIN gfx/interface/traits contains trait_unknown.dds and a personal/ folder.

### 3.2 Vanilla form

- Vanilla trait badges are gfx/interface/traits/*.dds and gfx/interface/traits/personal/*.dds, 23 wide by 33 tall (PIL reads trait_adaptable.dds as 23x33). Free-standing: a ribbon across the top with a metal or painted emblem disc, transparent around it, not round, no common frame. Sample sheet reviewed: 12 badges.
- The vanilla traits folder also holds scientist and admiral trait files (trait_admiral_*.dds, 23x33).

### 3.3 Generator and sources

- Trait definitions are generated by tools/content/modules/institutions.mjs (header of common/unit_leader/00_traits.txt: "Generated by the ZIN content builder (modules/institutions.mjs, spec 03_gameplay/08_institutions.md)"). The other ZIN trait files were not traced to a generator in this read.
- Trait sprite naming: tools/content/lib/inst_war.mjs:227 calls sprites.suggest(GFX_trait_<id>, t.art) for each institution trait.
- Sprites.suggest in tools/content/lib/inst_util.mjs:58 only records a shadow mapping; it does not write a definition (the comment says a second definition of a vanilla name logs a duplicate). ZIN therefore writes no GFX_trait_ definition; the name is left to the engine and the vanilla file.
- The art key must exist in the icon catalog (tools/content/data/presentation-cells.json, per inst_util.mjs comments). Catalog art is gfx/interface/ideas/zin/<key>.dds, used only for names defined in interface/zz_zin_institutions.gfx (Sprites.text, inst_util.mjs:70-72).
- No art/source folder exists for traits (art/source/traits is absent). art/source/icons/ holds icons-catalog-01..10.png.

### 3.4 Counts

- Distinct trait pictures to replace: 304 (registry target "one emblem per unit leader and country leader trait"); 319 if the parser count is right.
- Showing base art now: 75. Showing nothing ZIN-made: 244 (no sprite).

## 4. Medals

### 4.1 What a ZIN game can show

- ZIN has no medal definitions: the mod has no common/medals or common/unit_medals folder, and descriptor.mod has no medal replace_path (grep returns 0).
- ZIN scripts do not award medals: grep for medal across events, common and history returns only common/national_focus/zz_zin_bridge_focuses.txt and common/scripted_triggers/00_zin_engine_hooks.txt. The hooks at 00_zin_engine_hooks.txt lines 31-58 define should_have_*_medals_trigger as always = no (bridge, remove in stage 3).
- Vanilla medal definitions still load (not replaced): vanilla common/unit_medals/00_default.txt (80 top-level entries, 21 distinct GFX_medal_icon_* icon names such as _chl, _hun, _default, _nor, _jap, _eth, _fin, _fascism, _democratic, _communism) and vanilla common/medals/00_medals.txt (33 career-profile medals, icons GFX_medal_icon_nor and similar). The career-profile medals belong to the player's career profile, not to a realm.
- Vanilla medal sprites: vanilla interface/medals.gfx (88 GFX_ entries, 87 distinct textures under gfx/interface/medals/). Most are 16x28 ribbon medals (41 textures at 16x28); strips are 112x42 and 224x84 (generic_communism_medal_strip.dds, generic_communism_medal_strip_large.dds). Free-standing ribbon medals on transparent background, not round, no frame. GFX_assign_medal_indicator is generic_assign_medal_indicator.dds (16x28, a plus sign).
- ZIN GUI references to medal sprites (all vanilla names): interface/unitleaderwindow.gui lines 372 and 842 (GFX_medal_collection), 1891-1894 (sort), 2101-2109 (GFX_add_medal_button); interface/unitview.gui lines 1773 (GFX_assign_medal_indicator), 3639-3654 (medal_icon, GFX_add_medal_button), 3717-3727; interface/naviesview.gui line 1662.
- Localisation for the medal GUI is in localisation/replace/00_zin_core_l_*.yml.

### 4.2 Generator and sources

- No ZIN generator and no ZIN art source for medals.

### 4.3 Counts

- ZIN-made medal pictures: 0. Base-game medal pictures that a realm could show if vanilla unit medals are awarded: 21 icon names and the ribbon textures.
- Whether a ZIN realm can receive the 80 vanilla unit medals depends on the vanilla award triggers in common/scripted_triggers/unit_medals_scripted_triggers.txt (30 should_have entries in vanilla). This read did not trace which award path is live.
- Decision for the parent: the owner brief must say whether ZIN keeps unit medals at all. If it does, ZIN needs its own definitions (a replace_path for common/unit_medals) before any picture work.

## 5. MIO (military-industrial organisations)

### 5.1 What a ZIN game can show

- Organisations: common/military_industrial_organization/organizations/zin_workshops.txt (3516 lines). Nine organisations use icon = GFX_zin_workshop_<key>: their header icon lines are at 6 (smiths), 531 (bowyers), 968 (armourers), 1425 (shipwrights), with dark_forges, elven_forges, engineers, stud and wardsmiths further down the file.
- Organisation sprites: interface/zz_zin_institutions.gfx lines 1338-1370 (GFX_zin_workshop_armourers, _bowyers, _dark_forges, _elven_forges, _engineers, _shipwrights, _smiths, _stud, _wardsmiths). Their textures are gfx/interface/ideas/zin/ bow_archers, elven_council, forge_anvil, grave_host, horse_cavalry, knight_lance, shipwright_yard, siege_trebuchet and ward_circle, all 65x67 ZIN painted pictures with no frame.
- MIO trait and option icons: 90 icon references in zin_workshops.txt (grep icon = GFX_zin_mio_): speed 18, size 9, research 9, funds 9, cost 9, capstone 9, attack 8, defence 6, reliability 4, naval 3, breakthrough 2, armour 2, pierce 1, mounts 1 (14 distinct names).
- Definitions: interface/zz_zin_institutions.gfx holds 35 GFX_zin_mio_* sprite names from line 362 on (for example GFX_zin_mio_armour at 362, GFX_zin_mio_cost at 386, GFX_zin_mio_funds at 406, GFX_zin_mio_reliability at 430, GFX_zin_mio_research at 434). They reference gfx/interface/ideas/zin/*.dds, 22 distinct textures, all 65x67: ZIN painted art, not round, not framed.
- Policy sign icons: common/military_industrial_organization/policies/zin_workshop_policies.txt has 12 icon references (GFX_zin_mio_*_sign). Their definitions are in the same gfx file, for example GFX_zin_mio_armourers_sign at line 366, bowyers_sign 374, dark_forges_sign 390, elven_forges_sign 398, engineers_sign 402.
- Overlap: the 9 organisation textures are the same files as 9 of the 22 GFX_zin_mio_* textures (measured).
- Registry: mio has 9 concepts on 9 textures; mio_trait has 90 concepts on 14 textures (target one icon per MIO trait, today 14). Family list: tools/content/modules/icon_registry.mjs:48 and :220-221.
- Base art still in the MIO window: vanilla interface/military_industrial_organization/ department_icons (338 files in gfx/interface/military_industrial_organization/department_icons/, 48x48, free-standing airplane and gear pictograms), Industrial_manufacturer_icon.dds (20x20) and generic_mio_trait_icon_facilities.dds (20x20). These serve MIO department and policy rows, not the ZIN workshops.

### 5.2 Vanilla form

- Vanilla MIO department icons are 48x48 free-standing pictograms on transparent backgrounds (airplane silhouette with gear, arrow and wrench overlays), not round, no frame (sampled 6). Industrial_manufacturer_icon.dds (20x20, a wrench) and generic_mio_trait_icon_facilities.dds (20x20, a crate) are small transparent pictograms.

### 5.3 Generator and sources

- Writer: tools/content/modules/institutions.mjs:141 writes interface/zz_zin_institutions.gfx from the Sprites class (tools/content/lib/inst_util.mjs:50-75). A design mirror is written to docs/design/institutions_sprites.json (institutions.mjs:142).
- Catalog keys: data/presentation-cells.json (inst_util.mjs comments). Ideas art cells: tools/content/data/idea_art_cells.json; idea art module tools/content/modules/idea_art.mjs (lines 5-6); sheets art/source/idea/idea-*.png (14 files); manifest art/source/idea_art_manifest.json (141 entries).
- MIO data: common/military_industrial_organization/organizations/zin_workshops.txt. Related helpers: tools/content/lib/inst_craft.mjs and tools/content/lib/inst_util.mjs.

### 5.4 Counts

- Organisation pictures: 9.
- MIO trait and option pictures: 14 sprite names used by workshops (registry target 90, one per trait). Policy signs: 12 references.
- Distinct textures for the MIO family: 22 (the 9 organisation pictures are among them). Parent decision needed on whether the 90 MIO trait references must each get a unique picture or may share 14.

## 6. Cross-family facts

- The round precedent in ZIN: interface/zin_round_icons.gfx (75 lines, 18 round pictures in gfx/interface/zin/round/*.dds, generator tools/content/modules/presentation.mjs, used by common/ideas/00_zin_laws.txt). It is a law-icon family, not one of the five.
- Frame texture for technologies: gfx/interface/zin/unknown/technology.dds (64x64, square plaque with round recess). Frame for doctrines: gfx/interface/zin/unknown/doctrine.dds (doctrine_art.mjs:17).
- Engine default names listed in tools/content/lib/ui_plan.mjs:156 include GFX_technology_medium and GFX_trait_unknown.

## 7. Counts per family (distinct pictures a player can see)

| Family | Distinct pictures to replace |
| --- | --- |
| Technology | 285 tiles (279 round roundels + 6 square frame); plus the blank slot picture |
| Doctrine | 63 medallions; 6 ledger/tab pictures (two-frame tabs); 3 decor strips (764x82); track backgrounds (one per track, 360x660) |
| Commander trait | 304 (registry) or 319 (parser); 75 show vanilla art now, 244 show nothing ZIN-made |
| Medal | 0 ZIN; vanilla unit medals (80 entries, 21 icon names) and ribbons (87 textures) are the base art; scope depends on the decision about keeping unit medals |
| MIO | 22 distinct painted pictures (65x67) used by 9 organisations, 14 option names and 12 policy signs; MIO window department and trait icons (48x48, 20x20) remain vanilla |

## 8. Routing for a new family

- Technology: cells in tools/content/data/tech_art_cells.json; sheets art/source/technologies/technology-NN.png; module tools/content/modules/technology_art.mjs (buildTechnologyArt; circle alpha at :48); writer tools/content/modules/technologies.mjs (:972 for the GFX file); layout tools/content/lib/tech_layout.mjs:17.
- Doctrine: cells in tools/content/data/doctrine_art_cells.json; sheets art/source/doctrines/doctrine-*.png; module tools/content/modules/doctrine_art.mjs (SIZE at :21, circle alpha at :105); writer tools/content/modules/technologies.mjs (:893-895, :980-987).
- Trait: no generator writes trait GFX definitions. The sprite name GFX_trait_<id> comes from tools/content/lib/inst_war.mjs:227; a new family would need a definition writer (none exists) and a source folder under art/source (none exists for traits).
- Medal: no generator. A new family would start with ZIN definitions in common/unit_medals (replace_path) and an interface/medals.gfx replacement; neither exists.
- MIO: writer tools/content/modules/institutions.mjs:141 through tools/content/lib/inst_util.mjs Sprites; art through tools/content/modules/idea_art.mjs with tools/content/data/idea_art_cells.json and art/source/idea/idea-*.png; catalog tools/content/data/presentation-cells.json.
- Image generation for any of these: hoi4-imagegen MCP (hoi4_image_icon or hoi4_image_interface), since every ZIN picture is generated. The form choice per family belongs to the owner brief.

## Risks and unverified points

- The registry (tools/content/data/ui/icon_registry.json) reports 63 doctrines with two absent textures and 304 traits with no sprites; both may be stale. A registry rebuild would settle the counts.
- The 15-entry difference between parsed trait blocks (319) and registry trait concepts (304) is not reconciled.
- Whether the engine draws GFX_trait_unknown for a trait key without a sprite is not verified in this read.
- Whether ZIN realms receive vanilla unit medals is not verified; the award path (vanilla unit_medals_scripted_triggers.txt) was not traced.
- The MIO trait count (90) uses 14 sprite names; the registry target (one per MIO trait) and the 14-name reality differ.
- No repo file was edited besides this report. Nothing was run in Hearts of Iron IV.

# One icon hand for every realm (K195): the trial sheet and the plan in numbers

Written 18 November 2026 by the court lane on the lead's order, after the owner's decision K195 (`docs/specs/INTEGRATION_DECISIONS.md`): Aenor's focus icons are the standard, the shared round catalog set and Lerendor's sepia roundels are redrawn in that one hand, and a trial sheet goes to the owner before any bulk work.

**Status:** the trial sheet is drawn and laid beside Aenor's. Nothing is cut into the mod, nothing is installed and no icon file has changed. The next step waits for the owner's word on the trial.

## The trial sheet

- **What it is:** the twelve most used catalog focus icons, redrawn as badges in Aenor's hand on one sheet: `fort_wall` (150 uses), `council_table` (132), `banner_league` (119), `envoy` (117), `banner_plain` (104), `coin_chest` (103), `handshake_oath` (103), `olive_branch` (103), `levy_muster` (90), `war_drums` (79), `sword_shield` (77) and `scroll_treaty` (73). The counts are the `icon` fields of all 5,152 focuses in `docs/design/focus/`.
- **How it was made:** one request through `hoi4_imagegen` (the ChatGPT sign-in, gpt-6-luna at high effort, family `gui_texture`, the style pack `zin_focus_badges`), with two of Aenor's accepted sheets as the only style references (`art/source/focus/focus-aenor-b02.png` and `focus-aenor-b10.png`). The brief was built by the same function as Aenor's sheets (`focusBadgeBriefs` in `tools/content/modules/focus_art.mjs`), so the frames come from the same family table.
- **Where it is:** the candidate is `docs/assets/zin_art_debt/source_png/focus_catalog_trial_01-v1.png` (plan `plan-7b29169aa3302b19`, candidate `zin_art_debt.focus_catalog_trial_01-v1`). It is not in `art/source` and has no provenance row yet; both follow in one step if the owner accepts it.
- **The comparison sheet:** twelve trial badges beside twelve of Aenor's installed badges, at the game's size (100 by 88) and enlarged three times, cut by the mod's own badge cut. It is in the session notes as `k195_catalog_trial_beside_aenor.png`.
- **This lane's reading:** all twelve read at the game's size, no two frames repeat, none is a plain round disc and none carries writing. The hand matches Aenor's: the same worn gold, blackened iron and painted cores.
- **Two subjects were cut to one object,** as Aenor's subjects were: the council table (the catalog asked for seven chairs) and the muster (the catalog asked for rows of tents).
- **One frame was chosen by hand:** the coin chest took the trade family's coin cartouche and not its rope and anchor, by the lead's lesson of 15 November that coin is not the sea.

## The plan in numbers

| Set | Pictures today | Where they show | Pictures to redraw | Requests |
| --- | ---: | --- | ---: | ---: |
| The shared catalog (`interface/zin_catalog_focus_icons.gfx`, files in `gfx/interface/goals/zin`) | 175 keys in use | every focus without a picture of its own: 108 of the 111 trees wholly (Aenor, Lerendor and Oxur have their own pictures) | 175 | 15 sheets of twelve (the trial is the first) |
| Lerendor's sepia roundels | 127 on eleven sheets | Lerendor's tree | 127 | 11 |
| Oxur's roundels | 33 on three sheets | Oxur's tree | 33 | 3 |
| Aenor's six grey stone discs | 6 | Aenor's tree | 6 | 1 (the sheet `focus-aenor-b13`, already planned) |
| **Total** | | | **341** | **30, one of them made** |

- **Oxur joins the plan** (the lead, 18 November 2026): "consistent throughout" leaves no realm out. Its three sheets are round medallions made by the same method as Lerendor's.
- **The older plan is much larger, and it is held.** `tools/content/data/focus_art_cells.json` plans one picture for every focus of every tree: 453 sheets and 4,846 pictures. K195 as the lead reads it keeps the catalog shared, which is 30 requests against 453. Whether other realms ever get one picture per focus, as Aenor has, is a question of scope and cost that is the owner's; the lead put it to him with the trial. Until he answers, the planned rows are neither built nor dropped: the cell map carries the note "not started, awaiting the owner's word on scope" (`PLANNED_NOTE` in `tools/content/modules/focus_art.mjs`), and the `badge-briefs` command refuses every tree but Aenor, Lerendor and Oxur.
- **A redrawn catalog reaches every tree with no data change.** The trees name catalog keys, and the sprites keep their names. Only the 175 files change.

## Which frame goes with which kind of focus

The rule is Aenor's own, read from its twelve accepted sheets and from `tools/content/data/focus_badges.json`: a badge takes the frame family of what the focus is about, the cells of one sheet take the family's frames in turn, and at most a third of a family's frames are round.

| Family | Frame materials | Kinds of focus on Aenor's sheets | Aenor's cells |
| --- | --- | --- | ---: |
| Court | bright worn gold; deep red, royal blue or plum core | the crown, the court, offices, law, councils, treaties and oaths between crowns | 47 |
| War | blackened iron and bronze; crimson, steel-blue or rust core | armies, musters, forts, campaigns, the wars themselves | 59 |
| Trade and sea | tarred rope, weathered bronze and oak; sea-green, teal or ochre core | ports, ships, markets, guilds | 17 |
| Faith | white dressed stone, pale gold and silver; soft blue or cream core | temples, the House of the First Light, the Deliverer | 14 |
| Lore | silver, ivory and old vellum; deep blue, indigo or violet core | scholars, records, genealogies | 5 |
| Craft and land | dark iron, copper and oak; russet or ochre core | foundries, armouries, works | 4 |
| Far roads | pale horn, weathered leather and frost-silver; ice-blue or sand-gold core | journeys, the stranger, exile | 2 |
| Old powers | weathered stone, moss and silver; night-blue or pale green core | the old magic and the old peoples | 1 |
| Dark powers | blackened iron, old bone and verdigris; pale green or ember-red core | none on Aenor's tree; made for Zol, Volgan and their like | 0 |

**The one known fault in Aenor's set** is the lead's lesson of 15 November: the treasury and the ledgers took the trade-and-sea frame from their branch. A focus about a treasury or accounts belongs to the court.

A shared catalog picture cannot follow each focus that uses it, so it takes the family of its own subject. This is a first reading of the 175 keys, to be read again sheet by sheet as each is briefed:

| Family | Keys | The catalog keys |
| --- | ---: | --- |
| Court | 38 | `crown_gold`, `crown_iron`, `crown_broken`, `crown_aen`, `crown_hailed`, `throne_gold`, `empty_throne`, `palace_parim`, `feast_table`, `ledger_coins`, `seal_royal`, `sceptre`, `council_table`, `regency_seals`, `heir_rolls`, `charter_old`, `charter_golden`, `charter_shield`, `charter_free`, `charter_wall`, `eastern_throne`, `crown_witnesses`, `elven_council`, `handshake_oath`, `envoy`, `scroll_treaty`, `seal_wax`, `banner_league`, `alliance_rings`, `olive_branch`, `two_crowns`, `tribute_chest`, `concord_circle`, `chain_broken`, `bridge_oaths`, `warden_crown`, `exile_court`, `generic` |
| War | 29 | `sword_shield`, `spear_levy`, `bow_archers`, `knight_lance`, `horse_cavalry`, `ranger_cloak`, `elven_bow`, `sunhot_spear`, `orc_axe`, `goblin_raiders`, `troll_club`, `giant_hammer`, `yeti_claw`, `siege_trebuchet`, `war_drums`, `levy_muster`, `war_council_map`, `fort_wall`, `pass_fort`, `potent_blade`, `griffin_rider`, `mountain_pass`, `banner_plain`, `eye_watchful`, `beacon`, `scout_lantern`, `castle_ice`, `banner_laid_down`, `lone_sword` |
| Dark powers | 23 | `throne_ashen`, `demon_horn`, `crystal_green`, `necklace_deep`, `storm_veil`, `grave_host`, `grave_field`, `dead_crown`, `silent_throne`, `black_compact`, `nether_gate`, `abyss_stair`, `banner_black`, `bones_risen`, `zol_sigil`, `black_isles`, `black_hulls`, `dead_ranks_far`, `order_great`, `order_lesser`, `order_divine`, `ashen_waste`, `ember_desert` |
| Trade and sea | 21 | `galley_oars`, `warship_sail`, `great_warship`, `corsair_raider`, `harbour_lake`, `shipwright_yard`, `strait_chain`, `toll_house`, `lighthouse`, `sea_charts`, `anchor_rope`, `fishing_boats`, `storm_sea`, `lake_town`, `market_stalls`, `guild_hall`, `coin_chest`, `caravan`, `ship_voyage`, `traders_road`, `shipwreck` |
| Faith | 19 | `sun_veiled`, `temple_parim`, `hermitage_hills`, `house_first_light`, `courier_pilgrim`, `censer`, `hymn_choir`, `alms_bread`, `miracle_light`, `birth_rolls`, `confessional`, `seal_chancellor`, `reliquary`, `crown_radiant`, `mask_veiled`, `palace_wards`, `new_gods_light`, `gala_sun`, `island_shrine` |
| Old powers | 14 | `ent_branch`, `ward_circle`, `rune_stone`, `ring_doors`, `forest_ancient`, `tree_silver`, `sun_flowers`, `dragon_mountain`, `dragon_wing`, `white_deer`, `mushroom_grove`, `wild_hunt`, `kilinti_grove`, `frozen_gate` |
| Craft and land | 11 | `forge_anvil`, `foundry_fire`, `mine_cart`, `quarry_stone`, `roads_paved`, `canal_lock`, `granary`, `farm_sowing`, `herds`, `timber_mill`, `workshop_tools` |
| Far roads | 10 | `camel_rider`, `river_ford`, `snow_peak`, `ice_field`, `grey_ford`, `compass_rose`, `map_unrolled`, `footprints_snow`, `ice_cavern`, `cliff_edge` |
| Lore | 10 | `university_hall`, `staff_arcane`, `scroll_sealed`, `book_lore`, `mirror_rain`, `bracelet_seal`, `lantern_chain`, `healer_herbs`, `glyph_fading`, `wizard_tower` |

## The order of work, on the owner's word

1. The owner sees the comparison sheet.
2. If he accepts the hand: the trial sheet is copied to `art/source`, its provenance rows are written in the same step, and it is cut and installed as the first twelve catalog files. Nothing goes into `art/source` while the lead says a game slot is running.
3. The other fourteen catalog sheets follow by use count, twelve a sheet, each shown to the lead before it is cut.
4. Then Lerendor's eleven sheets, Aenor's sheet of six, and Oxur's three if the lead says so.

## The catalog's badge cut (written, not in use)

Each catalog key is one emblem on a dark ground, and that one picture serves three sprites: the focus icon, the idea picture and the round law cut (`tools/content/modules/presentation.mjs`). Ideas take no frame and laws keep a simple round one (K156), so only the focus sprite takes the badge.

- **The sheets** are listed in `tools/content/data/focus_catalog_badges.json`: name `focus-catalog-b<nn>`, the grid, the catalog keys, their frame families and a status. The trial sheet is there as `focus-catalog-b01`, status `planned`.
- **The cut** is `tools/content/lib/catalog_badges.mjs`. It uses the same badge cut as Aenor's sheets (`lib/badge_cut.mjs`) at the focus size.
- **The build** reads the list in `buildPresentation`. For a key on an accepted sheet the focus file `gfx/interface/goals/zin/<key>.dds` is the badge; its idea picture and round cut still come from the emblem. The sprite names do not change, so no tree changes.
- **Nothing ships yet.** A sheet ships only when its status is `accepted`, its picture is in the art store as `focus/<sheet>.png` and `provenance.jsonl` holds its accepted review line. With no accepted sheet the build writes the same files as before.
- **To install a sheet on the owner's word:** copy the accepted candidate to `art/source/focus/<sheet>.png`, write its provenance rows in the same step, set the sheet's status to `accepted` (with an `exclude` list for any badge held back), and build.
- **Tests:** `tools/content/focus_catalog_badges.test.mjs` (the list, its checks and the cut) and the K195 test in `tools/content/presentation.test.mjs` (the wiring: the badge is the focus icon, the emblem stays the idea picture, every other key is untouched).

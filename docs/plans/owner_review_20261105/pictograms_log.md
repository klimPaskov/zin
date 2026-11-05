# Pictograms log and manifest (5 November 2026)

Status: batch 1 (lead-approved), its redraws, and batch 2 (20 pictograms) are generated, processed, validated and previewed through hoi4-imagegen 0.3.3 (provider `chatgpt_login`, model `gpt-6-luna`, backend default effort). No `hoi4.image_review` approval, no `hoi4.image_install`, no DDS, no `.gfx` or gameplay change was made. The lead reviews before wiring. Processed PNGs are under `docs/assets/interface_pictograms/processed_png/` as `<asset>-<version>-p1.png`; preview sheets are under `contact_sheets/`.

Route notes: an `uncertain_previous_attempt` on `batch2-02-construction-icon` (job `job-989a5a10cb85`) was retired with `abandon` and regenerated as `batch2-02b-construction-icon`. The provider could not confirm whether the abandoned attempt was charged; the ChatGPT plan reports no per-image cost. Every request used explicit ZIN anchors (see the anchor column). The automatic shelf was not used after the lead's note.

## Anchor set (ZIN accepted art, sha256 prefix)

- `A-war` = `art/source/ui/reskin/icons-w4-war.png` (`6aaa9ebb`), painted icon material and palette.
- `A-craft` = `art/source/ui/reskin/icons-w4-craft.png` (`c243d09c`), craft and subject sheet.
- `A-host` = `art/source/ui/reskin/icons-w4-host.png` (`3f7d7803`), host and subject sheet.
- `A-pips` = `art/source/ui/reskin/icons-w4-pips.png` (`37ee367f`), pip and mark sheet.
- `A-chancery` = `art/source/ui/reskin/ui-chrome-chancery.png` (`ce8a4039`), bronze and walnut palette.
- `A-banner` = `art/source/ui/reskin/ui-chrome-banner-hall.png` (`9a9c86e8`), cloth and cord palette.
- `A-neutral` = `art/source/ui/reskin/ui-chrome-neutral.png` (`2a96f0df`), neutral iron palette.
- `A-codex` = `art/source/ui/chronicle/ui-chronicle-codex.png` (`5a8bac81`), ink and vellum.

## Manifest: vanilla texture and frame to approved art

The lead wires these. Every "approved" entry was approved in the lead's review of batch 1 or is a redraw of an approved mark. Every other entry is pending review. The vanilla path is relative to `gfx/interface/` unless shown otherwise. Frames are 1 unless noted.

| Vanilla texture (frame) | Canvas | Sprite | Approved art (processed PNG) | Status |
| --- | --- | --- | --- | --- |
| `onmap_victorypoints_strip.dds` (frames 1 to 20; tier mapping unverified) | 580x27 strip, 29x27 frame | `GFX_onmap_victorypoints_strip` | village `onmap_victorypoints_village-v2-p1` (superseded by v3, see below), town `-town-v2-p1`, city `-city-v2-p1`, great city `-great_city-v2-p1`, capital `-capital-v2-p1` | approved (tiers); strip assembly and frame map pending lead's capture |
| `onmap_victorypoints_strip` village width fix | 29x27 | same | `onmap_victorypoints_village-v3-p1` | approved |
| `onmap_victorypoints_strip` town width fix | 29x27 | same | `onmap_victorypoints_town-v3-p1` | approved |
| `mapicons/mapicon_land_combat.dds` | 38x37 | `GFX_mapicon_land_combat` | `mapicon_land_combat-v2-p1` | approved |
| `mapicons/mapicon_naval_combat.dds` (frame 1 of 2) | 40x33 | `GFX_mapicon_naval_combat` | `mapicon_naval_combat-v2-p1` | approved (frame 2 not generated) |
| `mapicons/mapicon_building_airbase.dds` (eyrie, frame 1 of 7) | 27x30 | `GFX_mapicon_air_base` | `mapicon_building_airbase-v2-p1` | approved (frames 2 to 7 not generated) |
| `mapicons/mapicon_building_navalbase_large.dds` (frame 1 of 11) | 34x36 | `GFX_mapicon_naval_base_large` | `mapicon_building_navalbase_large-v2-p1` | approved (frames 2 to 11 not generated) |
| `mapicons/mapicon_low_supply.dds` | 15x16 | `GFX_mapicon_low_supply` | `mapicon_low_supply-v2-p1` | approved |
| `mapicons/mapicon_building_rocketsite.dds` | 27x31 | `GFX_mapicon_rocket_site` | not generated | not produced (no ZIN use found) |
| `buildings/building_fort_icon.dds` | 27x23 | `GFX_building_fort_icon` | `building_fort_icon-v1-p1` | approved |
| `category_fighter.dds` | 56x46 | `GFX_unit_category_fighter` | `category_fighter-v2-p1` | rejected by lead (dark diagonal smear, background patch); redraw pending as v3 |
| `category_heavy_fighter.dds` | 56x46 | `GFX_unit_category_heavy_fighter` | `category_heavy_fighter-v2-p1` | approved |
| `category_bomber.dds` | 56x46 | `GFX_category_bomber` | `category_bomber-v2-p1` | approved |
| `category_strat_bomber.dds` | 56x46 | `GFX_unit_category_strat_bomber` | `category_strat_bomber-v2-p1` | approved |
| `category_tac_bomber.dds` | 56x46 | `GFX_unit_category_tac_bomber` | `category_tac_bomber-v1-p1` | approved |
| `category_nav_bomber.dds` | 56x46 | `GFX_unit_category_nav_bomber` | `category_nav_bomber-v1-p1` | approved |
| `category_cas.dds` | 56x46 | `GFX_unit_category_cas` | `category_cas-v1-p1` | approved |
| `category_all_infantry.dds` | 56x46 | `GFX_unit_category_all_infantry` | `category_all_infantry-v2-p1` | approved |
| `category_light_infantry.dds` | 56x46 | `GFX_unit_category_light_infantry` | `category_light_infantry-v2-p1` | approved |
| `category_artillery.dds` | 56x46 | `GFX_unit_category_artillery` | `category_artillery-v1-p1` | approved |
| `category_line_artillery.dds` | 56x46 | `GFX_unit_category_line_artillery` | `category_line_artillery-v1-p1` | approved |
| `category_all_armor.dds` | 56x46 | `GFX_unit_category_tanks` | `category_all_armor-v1-p1` | approved |
| `category_all_recon.dds` | 56x46 | `GFX_unit_category_recon` | `category_all_recon-v1-p1` | approved |
| `category_support_battalions.dds` | 56x46 | `GFX_unit_category_support_battalions` | `category_support_battalions-v2-p1` | approved (v1 rejected: cross) |
| `category_army.dds` | 56x46 | `GFX_unit_category_army` | `category_army-v1-p1` | approved |
| `navy_icon` `naviesview/navy_icon_carrier.dds` | 50x34 | `GFX_navy_icon_carrier` | `navy_icon_carrier-v1-p1` | approved |
| `naviesview/navy_icon_battleship.dds` | 50x34 | `GFX_navy_icon_battleship` | `navy_icon_battleship-v1-p1` | approved |
| `naviesview/navy_icon_destroyer.dds` | 50x34 | `GFX_navy_icon_destroyer` | `navy_icon_destroyer-v1-p1` | approved |
| `naviesview/navy_icon_submarine.dds` | 50x34 | `GFX_navy_icon_submarine` | `navy_icon_submarine-v1-p1` | approved |
| `naviesview/navy_icon_light_cruiser.dds` | 50x34 | `GFX_navy_icon_light_cruiser` | `navy_icon_light_cruiser-v1-p1` | approved |
| `naviesview/navy_icon_heavy_cruiser.dds` | 50x34 | `GFX_navy_icon_heavy_cruiser` | `navy_icon_heavy_cruiser-v1-p1` | approved |
| `construction_icon.dds` | 46x46 | `GFX_construction_icon` | `construction_icon-v1-p1` | approved |
| `international_market/contract_payment_icon.dds` | 46x42 | `GFX_contract_payment_icon` | `contract_payment_icon-v1-p1` | approved |
| `international_market/market_subsidy_small.dds` | 28x28 | `GFX_market_subsidy_small` | `market_subsidy_small-v1-p1` | approved |
| `international_market/equipment_on_market.dds` | 26x22 | `GFX_equipment_on_market` | `equipment_on_market-v1-p1` | approved |
| `equipmentdesigner/blue_print_icon.dds` | 28x28 | `GFX_blueprint` | `blue_print_icon-v1-p1` | approved |
| `occupation/resources.dds` | 32x30 | `GFX_occupation_resources_icon` | `occupation_resources-v1-p1` | approved |
| `occupation/production_cost.dds` | 19x19 | `GFX_occupation_production_cost` | `production_cost-v1-p1` | approved |
| `conversion_mapicon_industry.dds` | 20x20 | `GFX_conversion_mapicon_industry` | `conversion_mapicon_industry-v1-p1` | approved |
| `conversion_mapicon_arms.dds` | 20x20 | `GFX_conversion_mapicon_arms` | `conversion_mapicon_arms-v1-p1` | approved |
| `buildings/building_intel_icon.dds` | 46x46 | `GFX_building_intel_icon` | `building_intel_icon-v1-p1` | approved |
| `buildings/building_railway_gun.dds` | 46x46 | `GFX_buildings_railway_gun` | `building_railway_gun-v1-p1` | approved |
| `mapicons/mapicon_area_defense_shield.dds` | 15x15 | `GFX_mapicon_unit_area_defense` | `mapicon_area_defense_shield-v1-p1` | approved |

Redraw supersession: the village v3 and town v3 (full-width) replace the v2 entries for the strip frames once approved; both v2 files stay on disk for comparison. The `_v1` files of category bomber, strat bomber, fighter, heavy fighter, all-infantry and light-infantry are superseded by the `_v2` files named above.

Not produced in batch 2 (decided, not failed): `mapicons/mapicon_building_rocketsite.dds` (no ZIN use); `occupation/seized_equipment_item.dds` (a scene, not a pictogram); `topbar/nuke_icon.dds` (radiation symbol, unusable in ZIN); `topbar/armyoverview_button.dds` (a button pair, not a pictogram); `equipmentdesigner` and factory strips (multi-frame colour states, needing per-frame art); `warning_icon.dds`, `social/new_message.dds`, `icon_manage_subjects.dds`, `topbar/fuel_icon.dds`, `topbar/topbar_convoys.dds` (candidates not yet generated in this log).

## Batch 2 generation log (20 requests)

Each row: request key, candidate id, provider request id, family, canvas, anchors, verdict.

| # | Asset (vanilla) | Candidate id | Provider request | Canvas | Anchors | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `category_army` | `category_army-v1` | `resp_053c43a38b3f077a016aecd4e4802087d2a3edc123eb49da92` | 56x46 | A-war, A-chancery, A-codex | pass |
| 2 | `construction_icon` (retry after abandoned key `batch2-02-construction-icon`, job `job-989a5a10cb85`) | `construction_icon-v1` | `resp_0fbf5c1227004969016aecd612f97087d293be69218708c966` | 46x46 | A-craft, A-chancery, A-codex | pass |
| 3 | `contract_payment_icon` | `contract_payment_icon-v1` | `resp_04fc15f74df913d6016aecd6a2abfc87d2a7a1cc47eb8a3099` | 46x42 | A-host, A-chancery, A-codex | pass |
| 4 | `market_subsidy_small` | `market_subsidy_small-v1` | `resp_065a49dd3552a0e6016aecd7102f7487d298187efdc23ee8f6` | 28x28 | A-pips, A-chancery, A-codex | pass |
| 5 | `equipment_on_market` | `equipment_on_market-v1` | `resp_037316410baeb281016aecd775db9c87d296a73b4f32ec3dbf` | 26x22 | A-craft, A-banner, A-codex | pass |
| 6 | `blue_print_icon` | `blue_print_icon-v1` | `resp_0c43e5491064f83f016aecd7ccce9087d2ba9c8651266fdfec` | 28x28 | A-war, A-chancery, A-codex | pass |
| 7 | `mapicon_area_defense_shield` | `mapicon_area_defense_shield-v1` | `resp_042273ab173fc2db016aecd872cb6087d295e7272f9af5e058` | 15x15 | A-host, A-neutral, A-codex | pass |
| 8 | `occupation/resources` | `occupation_resources-v1` | `resp_0c1a67c6f3ea70b6016aecd8d1d6e487d2a35413cdfbef9b09` | 32x30 | A-pips, A-banner, A-codex | pass |
| 9 | `occupation/production_cost` | `production_cost-v1` | `resp_0a4fe21445c93c84016aecd9300c4087d2a5b987b9de84d893` | 19x19 | A-war, A-neutral, A-codex | pass |
| 10 | `conversion_mapicon_industry` | `conversion_mapicon_industry-v1` | `resp_0a233ee73c1ba016016aecd9b209dc87d2864ec46187004158` | 20x20 | A-craft, A-codex, A-chancery | pass |
| 11 | `conversion_mapicon_arms` | `conversion_mapicon_arms-v1` | `resp_0ccb309153b6aa0c016aecda10838087d291131a67aba8d6e1` | 20x20 | A-war, A-banner, A-codex | pass |
| 12 | `buildings/building_intel_icon` | `building_intel_icon-v1` | `resp_07e576742cca26a1016aecda5d3ba887d28d7747d81fe54f05` | 46x46 | A-codex, A-chancery, A-war | pass |
| 13 | `buildings/building_railway_gun` | `building_railway_gun-v1` | `resp_0bb3bdd924804bd5016aecdaa9bcbc87d2810d78024e6980aa` | 46x46 | A-war, A-chancery, A-codex | pass |
| 14 | `buildings/building_fort_icon` | `building_fort_icon-v1` | `resp_03a9ac542f0c4422016aecdafc820087d2891c4dc2fbed0a9f` | 27x23 | A-codex, A-chancery, A-host | pass |
| 15 | `category_fighter` (redraw, slim raptor) | `category_fighter-v2` | `resp_088281b40a05d061016aecd0d8a8ec87d2a3a093b5a59ffddb` | 56x46 | A-war, A-chancery, A-codex | marginal (weak dark-on-dark contrast) |
| 16 | `category_heavy_fighter` (redraw, armoured beast with rider) | `category_heavy_fighter-v2` | `resp_0b681d439a70a84a016aecd29787a087d2af90daea3c0de70c` | 56x46 | A-war, A-chancery, A-codex | pass |
| 17 | `category_bomber` (redraw, medium beast, one stone) | `category_bomber-v2` | `resp_0427e312f0b26c01016aecd01234f487d2bd36daa547f69301` | 56x46 | A-war, A-chancery, A-codex | pass |
| 18 | `category_strat_bomber` (redraw, colossal, boulder, wings low) | `category_strat_bomber-v2` | `resp_05bd3ddc532e6090016aecd06de0c887d289430f88535bf920` | 56x46 | A-war, A-chancery, A-codex | pass |
| 19 | `category_all_infantry` (redraw, shield wall) | `category_all_infantry-v2` | `resp_0b46d9cbda26942b016aecd32d623c87d2b3ba0be5b0da9b71` | 56x46 | A-war, A-chancery, A-codex | pass |
| 20 | `category_light_infantry` (redraw, archer, no shield) | `category_light_infantry-v2` | `resp_01f6d8ed931d6ddc016aecd387fbe887d297ce35a7426e7aab` | 56x46 | A-war, A-chancery, A-codex | pass |
| 21 | `onmap_victorypoints_village` (full width) | `onmap_victorypoints_village-v3` | `resp_025b18a47190d8cf016aecd3dc5e7c87d29db527c690902d9f` | 29x27 | A-war, A-chancery, A-codex | pass |
| 22 | `onmap_victorypoints_town` (full width) | `onmap_victorypoints_town-v3` | `resp_0706388b61a83446016aecd44a42f487d29414766ae47f1254` | 29x27 | A-war, A-chancery, A-codex | pass |

The capital keeps `onmap_victorypoints_capital-v2` (already full height, approved). Generations 1 to 14 are the batch 2 pictograms counted against the 20 requested; 15 to 22 are the redraws and width fixes the lead asked for. Two further batch 2 candidates (`warning_icon`, `social/new_message`) were not generated; the request count stops at 14 new subjects, and the lead should say whether to extend.

## Open items for the lead

1. Review the pending entries of the manifest with `hoi4.image_review` before any install. Nothing here is approved for wiring except the entries marked "approved".
2. The `gui_texture` plan still carries the "flat material, no subject" line. Captions override it; every generation returned subjects. Fix the line before the next batch.
3. Marginal: `category_fighter-v2` (dark-on-dark contrast). Decide whether to redraw.
4. Victory point strip: the tier-to-frame mapping and the 20-frame assembly need the Linux capture.
5. Batch 2 is 14 new subjects plus 8 redraws and fixes, not 20 new subjects. Confirm whether to extend it with `warning_icon` and `social/new_message` (candidates already exported).

## Redraw and batches 3 and 4 (state at the stop)

Lead decisions applied: all batch 2 entries and redraws marked approved above, except `category_fighter` v2 (rejected). Explicit subject overrides are in every brief from here on; the `gui_texture` plan text still says "flat material, no subject". Results are correct, so the plan text is noted for the MCP maintainer and was not worked around in code.

| Request | Asset (vanilla) | Candidate id | Provider request | Canvas | Anchors | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | `category_fighter` v3 (slim raptor in a dive, side-on) | `category_fighter-v3` | `resp_004fb41988fe953f016aecdbf41f4887d2ab19163d8a3456f2` | 56x46 | A-war, A-chancery, A-codex | pass with note: clean transparent silhouette, no patch; head is weakly drawn. Lead to confirm. |
| B3-01 | `army_composition_icon` v1 | `army_composition_icon-v1` | `resp_0da27a13fe842165016aecdc9db92087d2a79621d21f04e765` | 22x22 | A-war, A-chancery, A-codex | rejected: each tile is an opaque coloured square, the background-patch fault. Redraw as four bare marks is blocked (see route stop). |

Route stop: the redraw of `army_composition_icon` (request key `batch3-01b-army-composition`) returned `provider_bad_request` ("the ChatGPT backend rejected the request at backend default reasoning effort: Unable to verify model access right now. Please retry.", retry class terminal). Per the stop rule nothing else was sent. `hoi4.image_status` afterwards reports signed in, not revoked, no rate limit recorded, last request at 19:46:56 UTC. The backend's refused-effort skips (high until 2026-11-06 10:26) are unchanged. The request key was not reused. Confirm the route before resuming.

Not generated yet (planned, in visibility order, 37 textures; lead asked for 40, and three candidates were excluded because they are button frames, bars or counters: `execute_button_point_out_mode`, `no_tactic`, `air_reserves_icon`, `onmap_mission_unit_counter`, `alerts_category_placeholder` (3 frames), and the two `naval_region_*mine_icon` toggle buttons; `capital_ship_icon` is 7x7 and was skipped).

- Batch 3 (15): `army_composition_icon` (redraw), `division_nametag_icon`, `change_armygroup_template_up`, `change_armygroup_template_down`, `unitlist_dig_in_icon`, `naval_losses_battle_icon`, `onmap_naval_combat_icon`, `onmap_naval_combat_results_icon`, `battle_indicator_direction`, `onmap_naval_accident_icon`, `mapicon_supply_airdrop`, `mapicon_air_training`, `airwing_carrier_icon`, `volunteer_airwings_icon`, `international_market/market_subsidy_trigger`.
- Batch 4 (22): `factions/ui/faction_leader_crown`, `factions/faction_initiative_icon`, `factions/upgrades/special_projects`, `manpower_contribution`, `intelligence_sharing`, `faction_theater`, `military_doctrine_sharing`, `consumer_goods_contribution`, `diplo_war_large_icon`, `factions/ui/goals_only_faction_leader`, `icon_manage_subjects`, `icon_exiled_governments`, `occupation/collaboration_icon`, `icon_occupied_territories`, `operatives/departments/agency_army_department`, `agency_airforce_department`, `agency_naval_department`, `operatives/icons/agency_diplomatic_training`, `warning_icon`, `social/new_message` (lead asked for both), `mission_spread_warning_icon`, `warning_icon_l`.

Each vanilla candidate was exported and viewed before the plan. Most vanilla items are circular roundels, and ZIN's versions keep the subject without the circle.

## Hold and instructions (lead, 5 November 2026)

- Route: generation on hold until the lead confirms the route is clear. No request has been sent since the terminal error on `batch3-01b-army-composition`.
- `category_fighter` v3 accepted for now (weak head acceptable at 34 px on the map).
- Remaining textures keep their subjects without the vanilla roundels. The circle is dropped, the subject kept.
- `army_composition_icon` redraw brief (to send once the route clears): add "transparent background, no tile, no plate", and use the `trim_to_subject` pre-step (min alpha 16) before fitting to 22x22. The redraw key will be a new one, not `batch3-01b-army-composition`.
- Three added textures, chosen from the decision and trade views (exported and viewed, not generated):
  - `decisions/decision_category_generic.dds` (51x40), a clipboard with a pen in a dark roundel. ZIN subject: a written decree on a board with a quill, no roundel.
  - `international_market/market_subsidy_several_countries.dds` (26x26), three figures of different colours in a row. ZIN subject: three standing figures in bronze, ink and stone, no colour coding.
  - `occupation/sabotaged_resource.dds` (32x30), a helmet with a prohibition sign. ZIN subject: a broken crate with a bronze prohibition bar across it, no helmet, no roundel.
- Count: 36 remaining from the earlier plan plus these three gives 39 textures for batches 3 and 4, with `category_army`, `army_composition_icon` and the fighter v3 already counted in earlier batches.

# Pictograms log and manifest (5 November 2026)

Status: batches 1 to 4 and their redraws are wired through `data/ui/pictograms.json` (single generations, lead-approved); the remaining sockets are drawn 25 to a sheet, reviewed with `hoi4.image_review` and wired the same way (section "Sheet route for the remaining sockets"; 856 textures wired after sheets k82-01 to k82-35). All generations use provider `chatgpt_login` and model `gpt-6-luna`. Processed PNGs are under `docs/assets/interface_pictograms/processed_png/` as `<asset>-<version>-p1.png`; preview sheets are under `contact_sheets/`.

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
6. Sockets found by the interface windows lane (6 November 2026) in the Linux captures `drive4/d10.png` to `d30.png` (Aenor, 1 Lum 4A 1748): each sprite below still draws an empty socket, or chrome cut to a vanilla pictogram's outline, and needs a ZIN pictogram in its own shape. The windows lane leaves the sockets in place and wires no art for them.

   | Sprite (vanilla texture row in `data/ui/reskin.json`) | Where it shows | What the player sees now |
   | --- | --- | --- |
   | `GFX_officer_corp_spirit_icon_strip` (15 frames) | Officer corps, the three spirit slots of each command | Chrome cells (section, title, tab...) cut to the vanilla spirit outlines: black silhouettes and one madder-red silhouette (owner finding) |
   | `GFX_chief_and_theorist_strip` (6 frames) | Officer corps, the four chief and theorist slots in the top row | Round sockets |
   | `GFX_participants_icon`, `GFX_warview_wargoal_icon`, `GFX_warscore_icon`, `GFX_division_icon`, `GFX_casuality_icon`, `GFX_surrender_icon` (2 frames each) | War window, the column header row | Square sockets that read as flat orange squares |
   | `GFX_commonwealth_research` and the group picture `GFX_technology_sharing_default` (`common/technology_sharing/zin_tech_sharing.txt`) | Study (research) window, top right | A lone round socket |
   | `GFX_focus_bonuses_icon` | Study window, beside the limited bonuses count | A square socket |
   | `GFX_upgrades_icon` and the other recruitment priority icons that take `ui-sockets` cells | Recruit and Deploy, priority rows | Round sockets beside each row label |
   | `GFX_new_expedionary_forces_group_button` (iron cell cut to the vanilla outline) and `GFX_group_add_leader_bg` / `GFX_group_add_marshal_bg` (square sockets) | Map view, army bar at the bottom centre | Two empty bronze frames (owner finding); vanilla draws a plus and a figure in them |
   | `GFX_toggle_naval_repair_window` (3 frames, iron button cells cut to the vanilla outline) | Craft (production), top row after the four line buttons | A blank grey plate; vanilla draws a ship-repair mark |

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

## Batch 3 progress (route cleared, resumed under the backoff rule)

The route hold above was lifted by the coordinator, and batch 3 generation resumed on one slot. Each row lists the idempotency key used for the request, the provider response id, the processed canvas, the explicit style anchors sent with that request, and the self-review verdict at native size. The formal `hoi4.image_review` approval is still pending for every row; the lead approves before install.

| Item | Asset | Candidate id | Idempotency key | Provider request | Canvas | Anchors | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B3-01 | `army_composition_icon` v1 | `army_composition_icon-v1` | `batch3-01-army-composition` | `resp_0da27a13fe842165016aecdc9db92087d2a79621d21f04e765` | 22x22 | A-war, A-chancery, A-codex | rejected: opaque coloured tiles |
| B3-01c | `army_composition_icon` v2 | `army_composition_icon-v2` | `batch3-01c-army-composition-notile` | `resp_062d0ad6cda4eb2a016aecdd68d5d487d2b1045ad104c06190` | 22x22 | A-war, A-chancery, A-codex | pass (no tile, no plate; trim_to_subject applied) |
| B3-02 | `division_nametag_icon` | `division_nametag_icon-v1` | `batch3-02-division-nametag` | `resp_03a4aaba6cf8f52c016aecddb9a84c87d2a7cf795d1a85ee78` | 24x24 | A-craft, A-banner, A-codex | pass |
| B3-03 | `change_armygroup_template_up` | `change_armygroup_template_up-v1` | `batch3-03-armygroup-template-up` | `resp_064d0293a4a2b8a3016aecde07a2e487d2be4d9eb7a2adcd69` | 27x27 | A-host, A-neutral, A-codex | pass |
| B3-04 | `change_armygroup_template_down` | `change_armygroup_template_down-v1` | `batch3-04-armygroup-template-down` | `resp_0bf3252bbd182502016aecde51c16087d2a377d71d903b4374` | 27x27 | A-pips, A-chancery, A-codex | pass |
| B3-05 | `unitlist_dig_in_icon` | `unitlist_dig_in_icon-v1` | `batch3-05-unitlist-dig-in` | `resp_0b6b1099c24acf2c016aecde9b51d087d287f778d44fd9f8e5` | 22x26 | A-war, A-banner, A-codex | pass |
| B3-06 | `naval_losses_battle_icon` | `naval_losses_battle_icon-v1` | `batch3-06-naval-losses` | `resp_0003283e19b8215b016aecdeda9a2887d28495cf714bb1c7e9` | 33x28 | A-craft, A-neutral, A-codex | pass |
| B3-07 | `onmap_naval_combat_icon` | `onmap_naval_combat_icon-v1` | `batch3-07-onmap-naval-combat` | `resp_04c630ba0f7df54a016aecdf281cf487d2b2059266a7da1cbe` | 25x25 | A-host, A-chancery, A-codex | pass |
| B3-08 | `onmap_naval_combat_results_icon` | `onmap_naval_combat_results_icon-v1` | `batch3-08-onmap-naval-results` | `resp_078b0530df859e10016aecdf70cbd887d29c2e8391bba268d0` | 25x25 | A-pips, A-banner, A-codex | pass |
| B3-09 | `battle_indicator_direction` | `battle_indicator_direction-v1` | `batch3-09-battle-indicator-direction` | `resp_066c3cfee5a89095016aecdfd76c4887d2809ef65614fe5dc5` | 70x70 | A-war, A-chancery, A-codex | pass |
| B3-10 | `onmap_naval_accident_icon` | `onmap_naval_accident_icon-v1` | `batch3-10-onmap-naval-accident` | `resp_01acbde94a62a96b016aece020ea6c87d2b43fa7cc4f5f2172` | 25x25 | A-craft, A-banner, A-codex | pass |
| B3-11 | `mapicon_supply_airdrop` | `mapicon_supply_airdrop-v1` | `batch3-11-mapicon-supply-airdrop` | `resp_0b7579caf16012ef016aece06d35d487d293c07f4a57761dbb` | 23x23 | A-host, A-neutral, A-codex | pass (validate pass, self-review pass) |

Notes for the lead on these rows.
The `battle_indicator_direction` canvas is 70x70 as the brief asked; the vanilla frame it replaces is smaller, so the lead should confirm the target size before wiring.
`mapicon_supply_airdrop` processed with `trim_to_subject`, `defringe` and `fit_subject`; `hoi4.image_validate` passed (size, alpha, margins, dds); the contact sheet is `docs/assets/interface_pictograms/contact_sheets/interface_pictograms_mapicon_supply_airdrop-v1-p1-preview-v1.png`. The vanilla side-by-side check was unavailable (fewer than three measurable vanilla GUI textures for the match check), so the visual match relies on the self-review and the lead's review.

Remaining in batch 3: `mapicon_air_training`, `airwing_carrier_icon`, `volunteer_airwings_icon`, `international_market/market_subsidy_trigger`. Batch 4 follows after these.

### Batch 3 completion (rows B3-12 to B3-15)

| Item | Asset | Candidate id | Idempotency key | Provider request | Canvas | Anchors | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B3-12 | `mapicon_air_training` | `mapicon_air_training-v1` | `batch3-12-mapicon-air-training` | `resp_077ef0b29652a73e016aece10314d887d2b9a28a9489e1b1a2` | 14x14 | A-war, A-chancery, A-codex | pass with note: reads as a low winged aircraft at 14 px; fuselage and tail are the readable parts |
| B3-13 | `airwing_carrier_icon` | `airwing_carrier_icon-v1` | `batch3-13-airwing-carrier-icon` | `resp_0cc1af4947295e38016aece1623f9887d2b33ca4e172eb75aa` | 25x22 | A-craft, A-banner, A-codex | pass with note: carrier hull and island read clearly; the deck aircraft is faint at native size |
| B3-14 | `volunteer_airwings_icon` | `volunteer_airwings_icon-v1` | `batch3-14-volunteer-airwings-icon` | `resp_0655317088e6acd0016aece1b06f0c87d28748748311592b29` | 21x21 | A-host, A-pips, A-codex | pass |
| B3-15 | `international_market/market_subsidy_trigger` | `market_subsidy_trigger-v1` | `batch3-15-market-subsidy-trigger` | `resp_0a0880df2248fb8e016aece200f4e087d2a71029607fe81a88` | 26x26 | A-pips, A-banner, A-chancery | pass |

Batch 3 is complete at 15 generated items: 11 pass, 1 rejected and redrawn (`army_composition_icon` v1 to v2), 3 pass with notes (`mapicon_air_training`, `airwing_carrier_icon`, `category_fighter` v3 carried from batch 2). Batch 3 self-reviews are at native size; the formal `hoi4.image_review` approvals are pending for the lead.

## Batch 4 (25 textures, generated and self-reviewed)

The lead's batch 4 list was 22 textures, and the three added textures make 25. Each row lists the idempotency key, the provider response id, the canvas (taken from the vanilla DDS size), the explicit style anchors sent with that request, and the self-review verdict at native size. The formal `hoi4.image_review` approval is pending for every row. Where the vanilla path has a folder, the asset slug drops it: `social/new_message` is slug `social_new_message`, `occupation/collaboration_icon` is `collaboration_icon`, and `factions/ui/faction_leader_crown` is `faction_leader_crown`.

| Item | Asset slug (vanilla path) | Candidate id | Idempotency key | Provider request | Canvas | Anchors | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B4-01 | `faction_leader_crown` (`factions/ui/faction_leader_crown`) | `faction_leader_crown-v1` | `batch4-01-faction-leader-crown` | `resp_043bfaba90e344e8016aece28efddc87d29cc79d99810f5143` | 34x20 | A-host, A-chancery, A-codex | pass (bronze, not gold) |
| B4-02 | `faction_initiative_icon` (`factions/faction_initiative_icon`) | `faction_initiative_icon-v1` | `batch4-02-faction-initiative` | `resp_00ce4ecdc480b94c016aece2d6512887d2a175292c5e08218d` | 26x26 | A-war, A-banner, A-codex | pass; streamer faint |
| B4-03 | `special_projects` (`factions/upgrades/special_projects`) | `special_projects-v1` | `batch4-03-special-projects` | `resp_049040a0c84a9beb016aece3208d6087d2baaf1d8061f21295` | 53x40 | A-craft, A-chancery, A-codex | pass |
| B4-04 | `manpower_contribution` (`factions/upgrades/manpower_contribution`) | `manpower_contribution-v1` | `batch4-04-manpower-contribution` | `resp_0ddec8c9da05180c016aece36cf0c887d2874fac23a5f91f13` | 53x40 | A-war, A-banner, A-codex | pass with note: three round helmets read as bowls at native size |
| B4-05 | `intelligence_sharing` (`factions/upgrades/intelligence_sharing`) | `intelligence_sharing-v1` | `batch4-05-intelligence-sharing` | `resp_0a7e518aaa9e2dd7016aece3b1171087d29529689a5d72372f` | 53x40 | A-pips, A-chancery, A-codex | pass |
| B4-06 | `faction_theater` (`factions/upgrades/faction_theater`) | `faction_theater-v1` | `batch4-06-faction-theater` | `resp_0f348f67f1ab365d016aece3fd093c87d291165a7b9d1f7cf2` | 53x40 | A-chancery, A-banner, A-codex | pass with note: reads as a rolled map |
| B4-07 | `military_doctrine_sharing` (`factions/upgrades/military_doctrine_sharing`) | `military_doctrine_sharing-v1` | `batch4-07-military-doctrine-sharing` | `resp_0779eae1bf6ea138016aece4504da887d28be3a4570a5f12fd` | 53x40 | A-codex, A-war, A-chancery | pass |
| B4-08 | `consumer_goods_contribution` (`factions/upgrades/consumer_goods_contribution`) | `consumer_goods_contribution-v1` | `batch4-08-consumer-goods-contribution` | `resp_0f9ac26621a277eb016aece4959f9087d2b3dc0ce5b62b9474` | 53x40 | A-pips, A-banner, A-codex | pass |
| B4-09 | `diplo_war_large_icon` (`diplo_war_large_icon`) | `diplo_war_large_icon-v1` | `batch4-09-diplo-war-large-icon` | `resp_0d2db07b716afdfd016aece4ec58e487d2aa71f3d25d0614d8` | 57x76 | A-war, A-chancery, A-codex | pass |
| B4-10 | `goals_only_faction_leader` (`factions/ui/goals_only_faction_leader`) | `goals_only_faction_leader-v1` | `batch4-10-goals-only-faction-leader` | `resp_08113ec5eb23e7d0016aece534ab7c87d2a6ea559570230de2` | 60x68 | A-banner, A-host, A-codex | pass with note: staff is thin |
| B4-11 | `icon_manage_subjects` (`icon_manage_subjects`) | `icon_manage_subjects-v1` | `batch4-11-icon-manage-subjects` | `resp_09a930ddf9ae7c0d016aece579a32c87d28ebda17cf83a047a` | 31x31 | A-pips, A-neutral, A-codex | pass |
| B4-12 | `icon_exiled_governments` (`icon_exiled_governments`) | `icon_exiled_governments-v1` | `batch4-12-icon-exiled-governments` | `resp_0765b0ac275b0366016aece5c99fd487d2a50aa2138890025d` | 31x31 | A-host, A-chancery, A-codex | pass |
| B4-13 | `collaboration_icon` (`occupation/collaboration_icon`) | `collaboration_icon-v1` | `batch4-13-collaboration-icon` | `resp_08adb7b856647b34016aece619e1ec87d2823a6f48dd25d3cf` | 31x31 | A-pips, A-banner, A-codex | pass |
| B4-14 | `icon_occupied_territories` (`icon_occupied_territories`) | `icon_occupied_territories-v1` | `batch4-14-icon-occupied-territories` | `resp_0ecf3a956769545e016aece6713b5c87d2a262553cb16744b3` | 31x31 | A-war, A-neutral, A-codex | pass with note: spear and banner are faint |
| B4-15 | `agency_army_department` (`operatives/departments/agency_army_department`) | `agency_army_department-v1` | `batch4-15-agency-army-department` | `resp_0fa74e40ea5adea6016aece6c17f8c87d2be0fd391ca35c1c4` | 68x68 | A-war, A-banner, A-codex | pass |
| B4-16a | `agency_airforce_department` (v1, rejected) | `agency_airforce_department-v1` | `batch4-16-agency-airforce-department` | `resp_0572ad6cf469541d016aece72c5ca487d2a725bb200a81a84a` | 68x68 | A-craft, A-host, A-codex | rejected: propeller read as a column with a base; redrawn as v2 |
| B4-16b | `agency_airforce_department` (`operatives/departments/agency_airforce_department`, v2) | `agency_airforce_department-v2` | `batch4-16b-agency-airforce-department-v2` | `resp_0b31882437fdc1db016aece77850b087d2b6f28dedd7113366` | 68x68 | A-craft, A-host, A-codex | pass (v2 redraw, propeller head-on) |
| B4-17 | `agency_naval_department` (`operatives/departments/agency_naval_department`) | `agency_naval_department-v1` | `batch4-17-agency-naval-department` | `resp_03452d9f18066cee016aece7c4b37087d28868ed6ef30ce017` | 68x68 | A-craft, A-banner, A-codex | pass (steering wheel, fills the canvas) |
| B4-18 | `agency_diplomatic_training` (`operatives/icons/agency_diplomatic_training`) | `agency_diplomatic_training-v1` | `batch4-18-agency-diplomatic-training` | `resp_008af148ff9e03af016aece814383087d2ae72c31e7533ee51` | 68x68 | A-codex, A-chancery, A-pips | pass |
| B4-19 | `warning_icon` (`warning_icon`) | `warning_icon-v1` | `batch4-19-warning-icon` | `resp_0d98c52ed5e20243016aece8687e2887d2ae0f674843a5c431` | 35x29 | A-war, A-host, A-codex | pass with note: one corner pixel partly opaque (alpha 78), part of the base edge |
| B4-20 | `social_new_message` (`social/new_message`) | `social_new_message-v1` | `batch4-20-social-new-message` | `resp_030a2478152c7f3b016aece8b5f2b087d293531623b39a11f6` | 15x11 | A-codex, A-chancery, A-pips | pass |
| B4-21 | `mission_spread_warning_icon` (`mission_spread_warning_icon`) | `mission_spread_warning_icon-v1` | `batch4-21-mission-spread-warning-icon` | `resp_07f789f5ec892bd0016aece8ff59d487d2b11a1544e62f4fa9` | 25x24 | A-war, A-banner, A-codex | pass |
| B4-22 | `warning_icon_l` (`warning_icon_l`) | `warning_icon_l-v1` | `batch4-22-warning-icon-l` | `resp_094148bf9fa7f9ba016aece948ddc087d28486ef3224845c44` | 10x24 | A-host, A-neutral, A-codex | pass with note: staff is very thin at 10 px |
| B4-23 | `decision_category_generic` (`decisions/decision_category_generic`, added) | `decision_category_generic-v1` | `batch4-23-decision-category-generic` | `resp_03c65232e0e8199a016aece98899fc87d2b9b44d4dea2e422c` | 51x40 | A-codex, A-chancery, A-craft | pass |
| B4-24 | `market_subsidy_several_countries` (`international_market/market_subsidy_several_countries`, added) | `market_subsidy_several_countries-v1` | `batch4-24-market-subsidy-several-countries` | `resp_0f79f9dd3cfaf02f016aece9e3de1487d2b7318480d3afd1b5` | 26x26 | A-pips, A-banner, A-chancery | pass with note: middle figure is dark, the three read as separate figures |
| B4-25 | `sabotaged_resource` (`occupation/sabotaged_resource`, added) | `sabotaged_resource-v1` | `batch4-25-sabotaged-resource` | `resp_055f677f0dff2de6016aecea2ede2487d288313ea0694e617b` | 32x30 | A-host, A-neutral, A-codex | pass |

Validation passed for every batch 4 candidate (`hoi4.image_validate`: size, alpha, style and dds, no findings). The vanilla side-by-side check was unavailable for every family here because the installed game has fewer than three measurable vanilla GUI textures for the match check, so the visual match rests on the self-review and the lead's review.

Batch 4 status: 25 textures generated, processed, validated and previewed. The `agency_airforce_department` v1 is rejected and v2 is the candidate. Nothing has been installed, and no `.gfx` or `.gui` file was edited.

Batch 3 and batch 4 are both complete at generation, so the stop for lead review applies. Every row above awaits `hoi4.image_review` by the lead before any install. The last terminal route error was on `batch3-01b-army-composition`; every request after the route was cleared succeeded on the first attempt, so the backoff rule was not triggered.

## Lead review of batches 3 and 4

Approved: every batch 3 and batch 4 row above, except the five rejected below. Approved rows are ready for install once the install step is run.

Rejected, with redraws requested:
- `agency_airforce_department` v2 (`batch4-16b-agency-airforce-department-v2`): a propeller is modern. Redraw as a winged beast's head or a rider's crested helm.
- `mapicon_supply_airdrop` v1 (`batch3-11-mapicon-supply-airdrop`): a parachute is modern. Redraw as a winged beast carrying a sack in its talons.
- `mapicon_air_training` v1 (`batch3-12-mapicon-air-training`): reads as a small aircraft. Redraw as a winged beast with a rider, banking.
- `warning_icon_l` v1 (`batch4-22-warning-icon-l`): a bare thin stick, unreadable. Redraw as a bold warning mark that fits ZIN, such as a horn or a bell with a broad base, in the same frame.
- `category_fighter` v3 (`batch2`/`batch3`, the third try): still reads as a feather. The subject changes: a small wyvern-like beast seen side-on, wings up, clear head and tail, bold outline.

## Rule: no modern technology in pictograms

No pictogram may show modern technology: no propellers, parachutes, engines, modern firearms, radios, tanks, or similar. ZIN has no modern technology; its air arm is beasts and riders. Use ZIN equivalents only (beasts, riders, horns, bells, banners, weapons of the medieval kind).

## Lead review redraws (no modern technology)

Each redraw was generated with a new idempotency key, processed to its exact canvas, validated (size, alpha, style, dds: no findings), and previewed at native size. The formal `hoi4.image_review` is still pending for each.

| Asset | Candidate id | Idempotency key | Provider request | Canvas | Subject | Anchors | Self-review |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `agency_airforce_department` | `agency_airforce_department-v3` | `batch4-16c-agency-airforce-beast-v3` | `resp_0b0f579e284ca137016aeceaea018087d28341e69c786190fc` | 68x68 | Winged beast head in profile, crested skull, folded leather wings | A-craft, A-host, A-codex | pass: reads clearly as a beast |
| `mapicon_supply_airdrop` | `mapicon_supply_airdrop-v2` | `batch3-11b-mapicon-supply-beast-v2` | `resp_0adf3164a35dd6cf016aeceb49b6dc87d29ce5de4093647b86` | 23x23 | Winged beast side-on, wings spread, burlap sack in its talons | A-host, A-neutral, A-codex | pass with note: the sack reads as a ball at 23 px |
| `mapicon_air_training` | `mapicon_air_training-v2` | `batch3-12b-mapicon-air-training-beast-v2` | `resp_0652d17dd3c80619016aeceb9740fc87d2a3937f487c8a203e` | 14x14 | Winged beast banking, small rider in a leather cap | A-war, A-chancery, A-codex | pass with note: the beast silhouette reads; the rider is barely legible at 14 px |
| `warning_icon_l` | `warning_icon_l-v2` | `batch4-22b-warning-icon-l-horn-v2` | `resp_07395ff4fd876f43016aecec00501087d28dd7bb34516e627e` | 10x24 | Bold bronze war horn, broad flared bell at its base, dark iron mouthband | A-host, A-neutral, A-codex | pass: the broad base gives a readable mark in the same frame |
| `category_fighter` | `category_fighter-v4` | `batch2-category-fighter-v4-wyvern` | `resp_07f292f872fd9eb5016aecec4ec82887d298885724b31aa769` | 56x46 | Wyvern-like beast side-on, wings raised, clear head and tail | A-war, A-chancery, A-codex | pass: clear beast silhouette, bold outline |

Old candidates `agency_airforce_department-v2`, `mapicon_supply_airdrop-v1`, `mapicon_air_training-v1`, `warning_icon_l-v1` and `category_fighter-v3` are rejected and retained only as source history. Nothing is installed.

Rule recorded above: no modern technology in any pictogram. Every redraw above satisfies it.

## Acceptance of the five redraws (coordinator, 5 November 2026)

Approved for wiring: all five redraws that the lead reviewed under the no-modern-technology rule.

| Texture (vanilla) | Candidate | Art file (byte copy of the processed PNG) | sha256 (prefix) | Store provenance lines |
| --- | --- | --- | --- | --- |
| `gfx/interface/category_fighter.dds` | `category_fighter-v4` (wyvern) | `art/source/ui/pictograms/category_fighter.png` | `7a7191effc9f` | 4397 (generation), 4398 (accepted, reviewer lead) |
| `gfx/interface/operatives/departments/agency_airforce_department.dds` | `agency_airforce_department-v3` (winged beast head) | `art/source/ui/pictograms/agency_airforce_department.png` | `7b08ed81f2e1` | 4399, 4400 |
| `gfx/interface/mapicons/mapicon_supply_airdrop.dds` | `mapicon_supply_airdrop-v2` (winged beast with a sack) | `art/source/ui/pictograms/mapicon_supply_airdrop.png` | `e8a285191e74` | 4401, 4402 |
| `gfx/interface/mapicons/mapicon_air_training.dds` | `mapicon_air_training-v2` (banking beast with rider) | `art/source/ui/pictograms/mapicon_air_training.png` | `ff79c5ae1f85` | 4403, 4404 |
| `gfx/interface/warning_icon_l.dds` | `warning_icon_l-v2` (war horn) | `art/source/ui/pictograms/warning_icon_l.png` | `50f4b4cd6cf1` | 4405, 4406 |

Notes for the wiring pass:

- `data/ui/pictograms.json` still lists these five under `pending`. Their `textures` entries (frames, art sha256, candidate, approval) are not added in this pass, so the wiring round adds them; nothing else was wired.
- Two accepted subject calls the lead should know about: `mapicon_supply_airdrop` at 23 px reads as a winged creature with a load (the sack is a little ambiguous), and `mapicon_air_training` at 14 px reads as a beast, with the rider barely legible.
- `agency_airforce_department` v1 and v2, `mapicon_supply_airdrop` v1, `mapicon_air_training` v1, `warning_icon_l` v1 and `category_fighter` v3 remain rejected.

## Sheet route for the remaining sockets (6 November 2026)

Owner complaint of 6 November 2026: "still the same circles are used everywhere." The reskin plan (`lib/ui_plan.mjs`, `iconSocket`) drew 1,266 sprite rows (1,056 textures, 2,371 frames) from the `ui-sockets` sheet; 731 of those textures are on the K82 pictogram list and 325 are not.

Route (owner decision, 6 November 2026, after reviewing the pilot): pictograms are generated 25 to a sheet through hoi4-imagegen (`hoi4.image_interface`, family `gui_texture`, canvas 1254x1254, provider `chatgpt_login`, model `gpt-6-luna`, explicit ZIN style anchors per sheet), processed, validated, previewed and reviewed with `hoi4.image_review` as one artifact, then sliced in code by `tools/content/pictogram_sheets.mjs` into one PNG per subject under `art/source/ui/pictograms/` and wired through `data/ui/pictograms.json`. The sheet specs (cells, subjects, textures served, artifact, approval) are `tools/content/data/ui/pictogram_sheets/<id>.json`; each processed sheet is kept as `art/source/ui/pictograms/sheets/<id>.png`.

Owner review of the pilot sheet: the generator's alpha leaves a faint coloured haze round each subject (7.9% of pixels at alpha 1 to 63 against 0.7% for single generations) and breaks thin standalone lines into streaks. Fixes: every brief forbids thin standalone lines and wire frames; the slicer clears alpha below 48 and islands smaller than 0.25% of a cell (a matte; colour is never changed); every sheet is judged at each target's native size on the dark interface ground (#2A2622) and on map sand before approval, and faulty cells are rejected and redrawn. Review also rejects any cell drawn with concentric rings (archery targets, discs) or a real-world symbol (fleur-de-lis, crosses, crescent and star, shrine gates, figures that read as religious icons); the redraws are on sheet k82-35, which replaces the rejected keys in their textures.

Frames: a vanilla frame that is the same mark in another state reuses the pictogram (`sameSubjectFrames`); a selected, hover or pressed frame lays the identical pictogram on a generated state plate (`plate_select`, `plate_hover`, `plate_press` of sheet k82-02; `lib/ui_pictograms.mjs`); a frame vanilla leaves empty (the normal priority) stays empty (`null`). Animated strips (battle puffs, phase chevrons) take one static pictogram for every frame: a simplification, the animation is not drawn.

Signed frames (16 November 2026, the economy lane's overview icons, the lead's ruling): a small icon whose meaning needs a modifier (more, faster, a loss, time, night, spotting, cover, striking) is a frame `{ art, sign }`: the object comes from its own cell and the sign from one shared sign sheet (`econ-overview-signs`, keys `ovm_sign_*`), and `lib/ui_pictograms.mjs` lays the sign in the frame's top-right `SIGN_PX` (10 px) square and fits the object left of it. Use it instead of drawing a sign into the art: a drawn-in sign shrinks with the object to 6 or 8 px at 30 x 20 and differs from icon to icon, while a layered sign is the same pixels everywhere and reads at 1x; reuse the `ovm_sign_*` keys, and add a sign to that sheet's family rather than a new one.

Every slice gets a generation line (its cell subject as the prompt, with the sheet's model, provider request and anchors) and an accepted review line, in both the repository log and the art working log `$ZIN_ART/jobs/provenance.jsonl` that the build stages; the asset check counts only a line with a prompt as a generation record. `hoi4.image_install` is not used for sheets: it would write the whole 1254x1254 sheet as an unreferenced DDS under `gfx/interface/interface_pictograms/`; the builder writes each vanilla texture at its vanilla path from the sliced art instead.

The socket sheet itself is gone from the plan. A texture that reaches `iconSocket` without a pictogram is a frame, plate, slot, line or overlay, not a mark. A button strip of up to five frames takes a neutral button material (iron, bronze or pale), frame by frame. Anything else keeps its vanilla outline, cut from a neutral cell of `ui-chrome-neutral` or `ui-buttons-neutral`. Only cells whose measured luma (`data/ui/cell_luma.json`) falls inside the texture's luminance class are candidates. Two textures of the same size take different cells while that size still has a free one (`allocSocket`), so the asset check finds no new byte-identical pairs. After this change no reskin row draws from `ui-sockets` (406 rows moved), and the build's asset gate reports no new errors.

The last 71 socket textures (8 November 2026). Their meaningful marks are on k82-37 and the ace portraits on k82-38. The seven social-link logos need no art: the generated main menu and in-game menu hide those buttons (`mainmenu_social_buttons` and the in-game social rows are `hide = yes`), so they keep their neutral plates. The two researching strips are hoi4-imagegen `anim_scroll` strips: 9 frames each, cut into equal frames (`cut: "equal"` in the sheet spec, `cutEqual` in `pictogram_sheets.mjs`, no matte and no crop). About 30 frames, plates, buttons and masks sit behind other art (unit counters, item backdrops, button bodies, the reward mask). The lead accepted them as plain neutral plates cut to the vanilla outline, with no ring, unless the owner asks for each one to be painted. The five doctrine mastery strips are blocked: they are a 24-frame looping animation at 24 fps (`frameAnimatedSpriteType` in `interface/doctrines/doctrines.gfx`, drawn by the engine, not by any `.gui`). A pilot keyframe sheet (`mastery_land_keyframes-v1`, rejected) kept the bars consistent, but the measured chevron spacing changed between frames (61.8 against 77.2 px) and the phase jumped backward, so the loop would stutter. Route decision (lead, 8 November 2026): option (a). Owner decision K97 allows frames derived from one seamless tile. The vertical `anim_scroll` is merged on hoi4-imagegen main (9b9a1dc, PR #53); its release, v0.3.9, waits for coordinator decision D-40, and the strips keep their neutral plates until then. Recipe for the worker who makes them: a project folder of their own whose `.hoi4-imagegen/config.toml` sets `[profiles.anim_scroll]` canvas = [32, 72] and frames = 24, and `[profiles.anim_scroll.imagegen.animation]` motion "scroll", fps "24", looping, play_on_show, pause_on_loop "0.0", load_type "INGAME", transparence_check and direction "vertical" (the profile applies to every `anim_scroll` of its project, so it stays apart from the horizontal research strips). It yields one 768x72 strip, 24 frames moving 3 px each; ask for an exact chevron count (three or four per height), bold and spanning the bar's width, then copy the DDS and the sprite entry into the mod (the tool's `docs/reference.md`, "Vertical scrolling strips"). Provenance for k82-39 and k82-40 was written while another lane's Linux window froze both logs; it was held in a side file and appended to both logs when the window closed (8 November 2026).

| Sheet | Artifact | Provider request | Approval | Kept / rejected cells | Textures wired |
| --- | --- | --- | --- | --- | --- |
| k82-01 | `sheet_pilot_land_a-v1-p1` | `resp_0253f30f76ebe720016aed9d9fce3887d297b5f1c2f2bcfda3` | `apr-f7005a26cf92a79c` | 23 / 2 (thin rectangle outlines) | 17 |
| k82-02 | `sheet_k82_02-v1-p1` | `resp_0cf06277468fee38016aeda1f9764c87d29059f41d06d6ae1e` | `apr-840338b57e6cbc98` | 25 / 0 | 20 |
| k82-03 | `sheet_k82_03-v1-p1` | `resp_0a99faa8c88df6a3016aeda3212e9c87d2b5786912c10d7dbb` | `apr-8dca7c7a396e58f2` | 24 / 1 (the disabled helm drawn in colour) | 22 |
| k82-04 | `sheet_k82_04-v1-p1` | `resp_0459dc726eaac6d8016aeda476a0ec87d28d09b866e050242a` | `apr-0258616839f3c4d4` | 22 / 3 (order_fallback_ring, reach_far_faint, reach_medium_faint) | 16 |
| k82-05 | `sheet_k82_05-v1-p1` | `resp_02f3057e2fa7990c016aeda560716887d2bb1471f78272bdfd` | `apr-f249d1e52b8d8e04` | 24 / 1 (reach_medium) | 27 |
| k82-06 | `sheet_k82_06-v1-p1` | `resp_01e395d14df63ada016aeda5e9ff0087d2a054fd51010613f0` | `apr-7b4f8faa70986cf5` | 23 / 2 (aggr_aim, target_butt) | 11 |
| k82-07 | `sheet_k82_07-v1-p1` | `resp_0db665cc053a7873016aeda675d81c87d2af4e964236f8dca7` | `apr-cd999b5110363a6d` | 25 / 0 | 24 |
| k82-09 | `sheet_k82_09-v1-p1` | `resp_0ebca87072acfef0016aeda74ad56487d2bfc95f988360590b` | `apr-e934c75800fddc00` | 25 / 0 | 7 |
| k82-10 | `sheet_k82_10-v1-p1` | `resp_0f8c7a30a3f280f4016aeda7ca46d887d28a88814bc277ae9a` | `apr-359292a9c6553c78` | 25 / 0 | 9 |
| k82-11 | `sheet_k82_11-v1-p1` | `resp_02e88d2f1a0c4785016aeda86cbf1c87d296804022678c6edf` | `apr-c05818059f1ce5e7` | 25 / 0 | 46 |
| k82-12 | `sheet_k82_12-v1-p1` | `resp_039d7a5b14ce0872016aeda904cda087d2931c3ae4c812f1ee` | `apr-583bf4a311822679` | 25 / 0 | 28 |
| k82-08 | `sheet_k82_08-v1-p2` | `resp_07c58126edab736c016aedac6f984887d2b62dbd99236c841f` | `apr-2b38ed926e6f6f3e` | 25 / 0 | 3 |
| k82-13 | `sheet_k82_13-v1-p1` | `resp_019b96d5233ce948016aedb0653fcc87d2a5ee738164a265ce` | `apr-1e07a121f10798af` | 25 / 0 | 13 |
| k82-14 | `sheet_k82_14-v1-p1` | `resp_0289b190e840106b016aedb163d42487d28d29316001eac727` | `apr-3f0a0c92508140f3` | 24 / 1 (role_target_board) | 4 |
| k82-15 | `sheet_k82_15-v1-p1` | `resp_0261006d3980fd81016aedb227f69c87d29cda3940922da89f` | `apr-bc49529af4493ab6` | 23 / 2 (seized_arms, faction_end) | 17 |
| k82-16 | `sheet_k82_16-v1-p1` | `resp_01af7ee0d91db429016aedb2c4c8f487d2aea4147436677b39` | `apr-c3bc59e83c9dea7b` | 24 / 1 (field_kit) | 35 |
| k82-17 | `sheet_k82_17-v1-p1` | `resp_0c82d37db652af4d016aedb377a7e087d299c0275889828b09` | `apr-83ad063afa4ff90d` | 25 / 0 | 30 |
| k82-18 | `sheet_k82_18-v1-p1` | `resp_0f5e139709e9b380016aedb42a341087d2a657751cb1ea3844` | `apr-5fc92bdea7b1862d` | 25 / 0 | 29 |
| k82-19 | `sheet_k82_19-v1-p1` | `resp_0575fc78030ffb51016aedb4db5c3c87d2bd2f5174c47e715c` | `apr-8010f3b0264d88a3` | 24 / 1 (lacquer_gate) | 27 |
| k82-20 | `sheet_k82_20-v1-p1` | `resp_0e895440b794c143016aedb5a2b06887d29e8ff0b719367c5a` | `apr-6814ebb975576439` | 23 / 2 (figure_stand, spears_target) | 27 |
| k82-21 | `sheet_k82_21-v1-p1` | `resp_029dda6ee7e09170016aedb63729f487d2b2b7b989625f7569` | `apr-be6f303e7891b93b` | 25 / 0 | 24 |
| k82-22 | `sheet_k82_22-v1-p1` | `resp_042f98dcdeca046d016aedb6a7b11887d2b4660dad12fd8671` | `apr-d98e473999cf95ce` | 25 / 0 | 6 |
| k82-23 | `sheet_k82_23-v1-p1` | `resp_014fbf280b48bd98016aedb72f150087d2972cc33490b69b6f` | `apr-7772a7a113c0a31a` | 23 / 2 (occ_palace, occ_families) | 7 |
| k82-24 | `sheet_k82_24-v1-p1` | `resp_0cba8358c0b534c6016aedb7d9a04887d2b4248ce608ae9211` | `apr-8eef6b4fcb1fa745` | 24 / 1 (sp_cult_of_the_signal_flag) | 24 |
| k82-25 | `sheet_k82_25-v1-p1` | `resp_01c1418ff526233e016aedb8989a6087d2b44cc1794cd0c3f3` | `apr-f161f83153ae8dbb` | 25 / 0 | 25 |
| k82-26 | `sheet_k82_26-v1-p1` | `resp_0f073b750e9b8f70016aedb93bffa087d28e63ba4604c1cd7e` | `apr-f086528c0d1fb24e` | 24 / 1 (sp_long_expert_marksman) | 24 |
| k82-27 | `sheet_k82_27-v1-p1` | `resp_01e505aa0c2feea5016aedb9d597b087d28eec07b4a7aa8632` | `apr-d8acc9943e88b1bf` | 25 / 0 | 25 |
| k82-28 | `sheet_k82_28-v1-p1` | `resp_0951f66b83a0021d016aedba96b7a487d298ad1a5dc1f9c5be` | `apr-0dfe43ccf07e3f60` | 24 / 1 (sp_traditionalism_spirit) | 27 |
| k82-29 | `sheet_k82_29-v1-p1` | `resp_06d533715749bde6016aedbb6b8f0087d2a6ff6f1c23f7082b` | `apr-739d326706c31547` | 25 / 0 | 30 |
| k82-30 | `sheet_k82_30-v1-p1` | `resp_09484e3dbcb206bd016aedbc4c0be887d28572d4f1d1585971` | `apr-8662f712132787e6` | 25 / 0 | 40 |
| k82-31 | `sheet_k82_31-v1-p1` | `resp_04f876365dfa6b58016aedbcd0e92087d2b8cfc78c1174e89b` | `apr-65cd4d4e6c04f640` | 25 / 0 | 17 |
| k82-32 | `sheet_k82_32-v1-p1` | `resp_063794f0ca61e6bc016aedbd6b410887d2ba84f6c1e8b8fe4d` | `apr-02d2108b247c09e2` | 24 / 1 (reach_medium2) | 34 |
| k82-33 | `sheet_k82_33-v1-p1` | `resp_0a3ccf0aaa004a1f016aedbe11138c87d2b746eb5c0548c6c3` | `apr-bc645efca88865ea` | 23 / 2 (arch_banners, sp_discrete_valor) | 60 |
| k82-34 | `sheet_k82_34-v1-p1` | `resp_01027c27b3ac8f7f016aedbede6bc887d2802a422b51933c00` | `apr-2a257aaf3be9e6df` | 24 / 1 (bm_regroup) | 13 |
| k82-35 | `sheet_k82_35-v1-p1` | `resp_063399694e5cd346016aedc0fb992887d28d93284be92a5e62` | `apr-078b3b3e36666033` | 23 / 2 (faction_end2, sp_hidden_medal) | 17 |
| k82-36 | `sheet_k82_36-v1-p1` | `resp_05d071fcab598122016aedf1f2f3d087d28019b0d6d8acdc76` | `apr-215afb4c51685cff` | 25 / 0 | 6 |
| k82-37 | `sheet_k82_37-v1-p1` | `resp_0335c42c448aa2be016af06f3b789487d287afefc1465a7efc` | `apr-0b39ea944d039fc2` | 25 / 0 | 13 |
| k82-38 | `sheet_k82_38-v1-p1` | `resp_02387afc838d16ab016af0715d183487d2b981434d84a335ab` | `apr-201abf117fd00603` | 25 / 0 (sky-rider busts for the 15 ace portraits, anchored on the redrawn legacy portraits) | 15 |
| k82-39 | `researching_scroll_72-v2-p1` (anim_scroll, 9 frames, equal cut) | `resp_036cfe6cb8d931df016af0dc16d66487d2a3ca1f2648a15d7f` | `apr-0513716db3cefed1` | 9 / 0 (v1 rejected: a round patch on black corners) | 1 |
| k82-40 | `researching_scroll_92-v1-p1` (anim_scroll, 9 frames, equal cut) | `resp_0d842d631b5f235a016af0dc73c6f087d2aab89759d4a0c636` | `apr-ef72ce0653aac8ae` | 9 / 0 | 1 |

Linux check (6 November 2026, window from the lead, build after b85f55a3, captures in the session scratchpad `drive_pic/d00` to `d9`). No ring socket shows on the map's victory points, the decision rows, Study, Raise & Muster, the Council of Captains, the host list or the minimap side. The two army-bar frames at the bottom of the map view show the mace and helmet pictograms. Three things were not checked or remain open. The officer corps spirit slots (k82-36) are not drawn in this run, because the spirit rows need the spirits DLC (`spirit_row_offset`), so they are not seen in game. The priority lamps of Raise & Muster are still round lamps; the interface windows lane owns that row. The three favourite map-mode slots beside the minimap are empty backdrops (`GFX_mapmode_button_bg`), not sockets.

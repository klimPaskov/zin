# Equipment technologies that take the wide tree item (owner answer 179)

The engine gives every technology that unlocks equipment the folder's wide item (`techtree_<folder>_item`, 183 x 84: wiki technology_modding.md, Items) and every other one the small item (72 x 72); ZIN's builder already writes `force_use_small_tech_layout` only on technologies without equipment (`tools/content/modules/technologies.mjs` line 705), and the folders define both items in the base game's geometry. So the tree layout is right; what reads as "all small" is the picture: each wide item shows a 64 x 64 roundel centred at 91, 50 (`interface/countrytechtreeview.gui` `techtree_zin_<folder>_item` Icon, `centerposition = yes`).

What the wide item needs: a wide picture under the same sprite name, `GFX_<technology>_medium`, at the base game's wide canvas, 146 x 54 (`hoi4.image_icon` family technology, canvas 146x54: the 183 x 84 item), centred at 91, 50 like the roundel today; the small items keep 64 x 64. The art routing is `tools/content/modules/technology_art.mjs` and `tools/content/data/tech_art_cells.json` (assets-lead).

92 technologies, by folder (technology: equipment it unlocks):


**zin_arms_folder**

- `zin_tech_arquebuses`: zin_handgun_equipment_3
- `zin_tech_composite_bows`: zin_bows_equipment_1
- `zin_tech_crossbows`: zin_bows_equipment_3
- `zin_tech_crown_steel`: zin_arms_equipment_6
- `zin_tech_elven_arms`: zin_elven_arms_equipment_0 zin_elven_arms_equipment_1
- `zin_tech_elven_mastery`: zin_elven_arms_equipment_3
- `zin_tech_firelocks`: zin_handgun_equipment_5
- `zin_tech_forged_steel`: zin_arms_equipment_1
- `zin_tech_full_plate`: zin_armour_equipment_2
- `zin_tech_hand_guns`: zin_handgun_equipment_0
- `zin_tech_hunting_bows`: zin_bows_equipment_0
- `zin_tech_iron_arms`: zin_arms_equipment_0
- `zin_tech_leaf_steel`: zin_elven_arms_equipment_2
- `zin_tech_long_matchlocks`: zin_handgun_equipment_2
- `zin_tech_mail`: zin_armour_equipment_0
- `zin_tech_master_forges`: zin_arms_equipment_4
- `zin_tech_masterwork_plate`: zin_armour_equipment_4
- `zin_tech_matchlocks`: zin_handgun_equipment_1
- `zin_tech_moonsilver_arms`: zin_elven_arms_equipment_4
- `zin_tech_mountain_steel`: zin_arms_equipment_5
- `zin_tech_pattern_welding`: zin_arms_equipment_3
- `zin_tech_plate_and_mail`: zin_armour_equipment_1
- `zin_tech_proofed_plate`: zin_armour_equipment_5
- `zin_tech_steel_bows`: zin_bows_equipment_5
- `zin_tech_sun_guard`: zin_mounts_equipment_0
- `zin_tech_tempered_plate`: zin_armour_equipment_3
- `zin_tech_tempered_steel`: zin_arms_equipment_2
- `zin_tech_war_longbows`: zin_bows_equipment_2
- `zin_tech_wheel_locks`: zin_handgun_equipment_4
- `zin_tech_windlass_crossbows`: zin_bows_equipment_4

**zin_camp_folder**

- `zin_tech_crown_post`: motorized_equipment_3
- `zin_tech_great_depots`: motorized_equipment_2
- `zin_tech_high_roads`: motorized_equipment_1 train_equipment_1
- `zin_tech_reindeer_sledges`: motorized_equipment_1
- `zin_tech_scouts`: zin_camp_equipment_0 zin_mounts_equipment_0
- `zin_tech_supply_columns`: motorized_equipment_0
- `zin_tech_wagon_trains`: train_equipment_0

**zin_engines_folder**

- `zin_tech_black_powder`: zin_bombard_equipment_0
- `zin_tech_cast_bombards`: zin_bombard_equipment_1
- `zin_tech_catapults`: zin_catapult_equipment_0
- `zin_tech_corned_powder`: zin_bombard_equipment_2
- `zin_tech_culverins`: zin_bombard_equipment_3
- `zin_tech_field_culverins`: zin_bombard_equipment_5
- `zin_tech_great_bombards`: zin_bombard_equipment_4
- `zin_tech_great_engines`: zin_ballista_equipment_1 zin_catapult_equipment_2 zin_trebuchet_equipment_1
- `zin_tech_master_engines`: zin_ballista_equipment_2 zin_catapult_equipment_3 zin_scorpion_equipment_1 zin_trebuchet_equipment_2
- `zin_tech_scorpions`: zin_scorpion_equipment_0
- `zin_tech_torsion_engines`: zin_ballista_equipment_0 zin_catapult_equipment_1
- `zin_tech_trebuchets`: zin_trebuchet_equipment_0

**zin_lore_folder**

- `zin_tech_deathless_tide_1`: zin_deathless_equipment_0
- `zin_tech_deathless_tide_2`: zin_deathless_equipment_1
- `zin_tech_deathless_tide_3`: zin_deathless_equipment_2
- `zin_tech_deeper_rites`: zin_grave_arms_equipment_2
- `zin_tech_grave_binding`: zin_grave_arms_equipment_0 zin_grave_arms_equipment_1
- `zin_tech_hallowed_arms`: zin_ward_equipment_2
- `zin_tech_lantern_wards`: zin_ward_equipment_0 zin_ward_equipment_1
- `zin_tech_nether_forges`: zin_nether_arms_equipment_2
- `zin_tech_nether_pacts`: zin_nether_arms_equipment_0 zin_nether_arms_equipment_1
- `zin_tech_wards_against_death`: zin_ward_equipment_3
- `zin_tech_wardsong`: zin_ward_equipment_0 zin_ward_equipment_1

**zin_mounts_folder**

- `zin_tech_crown_chargers`: zin_mounts_equipment_4
- `zin_tech_elven_steeds`: zin_mounts_equipment_0
- `zin_tech_ent_moots`: zin_ent_grove_equipment_0
- `zin_tech_giant_kin`: zin_giant_gear_equipment_0
- `zin_tech_great_studs`: zin_mounts_equipment_2
- `zin_tech_kin_harness`: zin_ent_grove_equipment_1 zin_giant_gear_equipment_1 zin_ogre_gear_equipment_1 zin_troll_gear_equipment_1 zin_yeti_gear_equipment_1
- `zin_tech_kin_lords`: zin_ent_grove_equipment_3 zin_giant_gear_equipment_3 zin_ogre_gear_equipment_3 zin_troll_gear_equipment_3 zin_yeti_gear_equipment_3
- `zin_tech_kin_mastery`: zin_ent_grove_equipment_2 zin_giant_gear_equipment_2 zin_ogre_gear_equipment_2 zin_troll_gear_equipment_2 zin_yeti_gear_equipment_2
- `zin_tech_ogre_pacts`: zin_ogre_gear_equipment_0
- `zin_tech_plains_destriers`: zin_mounts_equipment_3
- `zin_tech_raider_mounts`: zin_mounts_equipment_0
- `zin_tech_riding_horses`: zin_mounts_equipment_0
- `zin_tech_steppe_breeds`: zin_mounts_equipment_1
- `zin_tech_towered_elephants`: zin_elephant_equipment_1
- `zin_tech_troll_brood`: zin_troll_gear_equipment_0
- `zin_tech_war_elephants`: zin_elephant_equipment_0
- `zin_tech_war_horses`: zin_mounts_equipment_1
- `zin_tech_yeti_hunts`: zin_yeti_gear_equipment_0

**zin_naval_folder**

- `zin_tech_corsair_craft`: zin_hull_raider_0
- `zin_tech_great_warships`: zin_hull_great_warship_0
- `zin_tech_high_castled_warships`: zin_hull_warship_1
- `zin_tech_longships`: zin_hull_raider_0
- `zin_tech_master_shipwrights`: zin_hull_galley_2 zin_hull_great_warship_1 zin_hull_raider_1 zin_hull_warship_2
- `zin_tech_merchant_cogs`: convoy_1
- `zin_tech_oared_galleys`: zin_hull_galley_0
- `zin_tech_outrigger_galleys`: zin_hull_galley_1
- `zin_tech_sailing_warships`: zin_hull_warship_0
- `zin_tech_war_galleys`: zin_hull_galley_1

**zin_skies_folder**

- `zin_tech_barded_griffins`: zin_griffin_equipment_3
- `zin_tech_eyries`: zin_griffin_equipment_0
- `zin_tech_griffin_harness`: zin_griffin_equipment_1
- `zin_tech_sky_lances`: zin_griffin_equipment_2

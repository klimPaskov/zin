# Portrait audit: ZIN as it loads (read-only)

Method: parsed common/characters/*.txt (2,463 characters; each civilian large sprite, else army, else navy), interface/*.gfx (4,056 ZIN sprites), history/countries recruit lines (tag), localisation names, and the builder inputs (data/world/portrait_pools.json, portrait_additions.json merged for roster realms, art/source/portraits_manifest.json, art/source/provenance.jsonl, gfx/leaders/zin). Read-only: no file in the mod was changed.

Classes: A = ZIN picture from an accepted v5 source, built and current. B = old ZIN picture (v2, v3, v4, design ref, legacy generic, or a v5 source changed after its DDS was built), with the newer accepted source named where one exists. C = base-game art (none found). D = no character portrait block; the engine uses the realm database block (portraits/zin_portraits.txt).

Legacy generic sprites (GFX_zin_portrait_<people>_<male|female>_<n>) are classed B: they are generic people faces, even though their sources are the 5 November v5/legacy redraws.

## 1. Counts

Overall: A 1482, B 771, C 0, D 210 (total 2463 characters).

| Role | A | B | C | D |
|---|---|---|---|---|
| ruler | 412 | 200 | 0 | 0 |
| general | 379 | 153 | 0 | 0 |
| admiral | 36 | 46 | 0 | 0 |
| advisor | 632 | 311 | 0 | 210 |
| other | 23 | 61 | 0 | 0 |

## 2. Class B and D characters by country

Columns: tag and country, character id and name, role, shown sprite, texture file, class, reason, newer accepted source (or none). Class D has no sprite; it draws the realm database.


### (no tag)
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ETH_abba_jofir |  | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| ETH_haile_selassie_gugsa |  | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| ETH_hailu_tekle_haymanot |  | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| POL_sejmik_regency |  | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_bastian | Bastian | other | GFX_zin_portrait_zin_bastian | gfx/leaders/zin/lore/zin_bastian.dds | B | source art/source/design_refs/bastian_v2_b.png (design_ref) | none found |
| zin_corogon_gwilid | Gwilid of Corogon | other | GFX_zin_portrait_unknown_western_guilds_male_1 | gfx/leaders/zin/pools/unknown_western_guilds_male_1.dds | B | source art/source/portraits/v2/v2h_men_051.png (v2) | none accepted (needs a new portrait) |
| zin_goldoroth_skarash | Grimok, Fire-Reader of Cocanoor | other | GFX_zin_portrait_men_dondor_brutes_male_9 | gfx/leaders/zin/pools/men_dondor_brutes_male_9.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_kvittumm_aldor | Old Aldor | other | GFX_zin_portrait_men_reindeer_clans_male_9 | gfx/leaders/zin/pools/men_reindeer_clans_male_9.dds | B | source art/source/portraits/v4/v4_men_023.png (v4) | none accepted (needs a new portrait) |
| zin_regional_avalon_mirodan | Prince Mirodan Furanides | other | GFX_zin_portrait_men_red_lands_tribunes_male_4 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_4.dds | B | source art/source/portraits/v4/v4_men_019.png (v4) | none accepted (needs a new portrait) |

### ABY The Abyss
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ABY_zin_ruler | Roka | ruler | GFX_zin_portrait_ruler_aby | gfx/leaders/zin/additions/ruler_aby.dds | B | source art/source/design_refs/roka_v2_b.png (design_ref) | none found |

### ADE Adel
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ADE_zin_ruler | Speaker Tinaios Andaios | ruler | GFX_zin_portrait_men_chart_islanders_male_1 | gfx/leaders/zin/pools/men_chart_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_adel | Mond Rifai | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_adel | Benios Ulwai | advisor | - | - | D | no portrait block | - |
| zin_heir_adel | Hesaros Andaios | ruler | GFX_zin_portrait_men_chart_islanders_male_5 | gfx/leaders/zin/pools/men_chart_islanders_male_5.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_adel_aron | Aron of Adel | advisor | GFX_zin_portrait_men_chart_islanders_male_13 | gfx/leaders/zin/pools/men_chart_islanders_male_13.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_regional_adel_charter | Hesion Polaios, Envoy of the Sealed Chart | advisor | GFX_zin_portrait_men_chart_islanders_male_2 | gfx/leaders/zin/pools/men_chart_islanders_male_2.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_adel_edda | Captain Benios Rifon | other | GFX_zin_portrait_men_chart_islanders_male_4 | gfx/leaders/zin/pools/men_chart_islanders_male_4.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_adel_quay | Sonei of Lusticos | general | GFX_zin_portrait_men_chart_islanders_male_3 | gfx/leaders/zin/pools/men_chart_islanders_male_3.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_adel_ysmay | Chart-Master Arai Seidos | other | GFX_zin_portrait_men_chart_islanders_male_12 | gfx/leaders/zin/pools/men_chart_islanders_male_12.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |

### AEN Aenor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| AEN_zin_ruler | King Edranel the Golden | ruler | GFX_zin_portrait_AEN_zin_ruler | gfx/leaders/zin/lore/AEN_zin_ruler.dds | B | source art/source/design_refs/golden_king_c.png (design_ref) | none found |
| zin_aenor_captains_regency | The Captains' Regency | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_aenor_concord_speaker | The Speaker of the Oath | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_aenor_golden_regency | The Regency of the Golden Court | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_cmd_air_aenor | Mirette Lotel | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_aenor | Heline Hifis | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_aenor | Iline Hornel | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_aenor | Olt Kutis | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_aenor | Halren Sefel | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_aenor | Alderic Hornar | advisor | - | - | D | no portrait block | - |

### ALR Alerhia
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ALR_zin_ruler | King Kerseus Furanides | ruler | GFX_zin_portrait_men_river_kings_male_1 | gfx/leaders/zin/pools/men_river_kings_male_1.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_alerhia | Tharot Furanis | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_alerhia | Blosis Sahos | advisor | - | - | D | no portrait block | - |
| zin_regional_alerhia_chariots | Rhanion of the Chariots | general | GFX_zin_portrait_men_river_kings_male_4 | gfx/leaders/zin/pools/men_river_kings_male_4.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_regional_alerhia_kerseion | Prince Kerseion Furanides | ruler | GFX_zin_portrait_men_river_kings_male_5 | gfx/leaders/zin/pools/men_river_kings_male_5.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_regional_alerhia_river | Alerh of the River Fleet | admiral | GFX_zin_portrait_men_river_kings_male_7 | gfx/leaders/zin/pools/men_river_kings_male_7.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |
| zin_regional_alerhia_scribe | Chief Scribe Alerhan Alerhos | advisor | GFX_zin_portrait_men_river_kings_male_6 | gfx/leaders/zin/pools/men_river_kings_male_6.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |
| zin_regional_alerhia_stair | Thareon of the Stair | advisor | GFX_zin_portrait_men_river_kings_male_2 | gfx/leaders/zin/pools/men_river_kings_male_2.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_regional_alerhia_treasurer | Furanian Kalis, Keeper of the Granaries | advisor | GFX_zin_portrait_men_river_kings_male_3 | gfx/leaders/zin/pools/men_river_kings_male_3.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |

### ANE Andos Enda
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_andos_enda | Lornawen Salorin | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_andos_enda | Tavae Tholiel | advisor | - | - | D | no portrait block | - |

### AUT Austklev
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| AUT_zin_ruler | Jarl Stenvar Ezhair | ruler | GFX_zin_portrait_men_ice_clans_male_13 | gfx/leaders/zin/pools/men_ice_clans_male_13.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_austklev_alddok | Alddok Ezhair, Heir of the Harbour Hall | ruler | GFX_zin_portrait_men_ice_clans_male_4 | gfx/leaders/zin/pools/men_ice_clans_male_4.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_austklev_bran | Bran of the Harbour Fire | advisor | GFX_zin_portrait_men_ice_clans_male_7 | gfx/leaders/zin/pools/men_ice_clans_male_7.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_austklev_branak | Branak Ezhair, Captain of the Whaling Fleet | admiral | GFX_zin_portrait_men_ice_clans_male_8 | gfx/leaders/zin/pools/men_ice_clans_male_8.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_austklev_grinvald | Grinvald Kolair, Keeper of the Whale-Tithe | advisor | GFX_zin_portrait_men_ice_clans_male_14 | gfx/leaders/zin/pools/men_ice_clans_male_14.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_austklev_ulvim | Ulvim Brannair, Warden of the Harbour Boom | advisor | GFX_zin_portrait_men_ice_clans_male_15 | gfx/leaders/zin/pools/men_ice_clans_male_15.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_austklev_vaesor | Vaesor of the Pines | general | GFX_zin_portrait_men_ice_clans_male_16 | gfx/leaders/zin/pools/men_ice_clans_male_16.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |

### AZA Azano
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| AZA_zin_ruler | Mylana Azano, Head of the House | ruler | GFX_zin_portrait_men_caravan_princes_female_1 | gfx/leaders/zin/pools/men_caravan_princes_female_1.dds | B | source art/source/portraits/v2/v2h_men_001.png (v2) | none accepted (needs a new portrait) |
| zin_azano_galleys | Arceo of the Market Quay | admiral | GFX_zin_portrait_men_caravan_princes_male_11 | gfx/leaders/zin/pools/men_caravan_princes_male_11.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_azano_guard | Captain Arcanio Fulio of the House Guard | general | GFX_zin_portrait_men_caravan_princes_male_8 | gfx/leaders/zin/pools/men_caravan_princes_male_8.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_azano_knives | Crovio the Quiet | advisor | GFX_zin_portrait_men_caravan_princes_male_7 | gfx/leaders/zin/pools/men_caravan_princes_male_7.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_azano_ledger | Posano Prudia, Keeper of the Ledgers | advisor | GFX_zin_portrait_men_caravan_princes_male_6 | gfx/leaders/zin/pools/men_caravan_princes_male_6.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_azano_myleo | Myleo Azano | ruler | GFX_zin_portrait_men_caravan_princes_male_9 | gfx/leaders/zin/pools/men_caravan_princes_male_9.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_azano_silk | Arcar Azanon, Master of the Silk | advisor | GFX_zin_portrait_men_caravan_princes_male_10 | gfx/leaders/zin/pools/men_caravan_princes_male_10.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |

### BEN Benan
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| BEN_zin_ruler | Captain Urion the Quiet | ruler | GFX_zin_portrait_men_corsair_lords_male_5 | gfx/leaders/zin/pools/men_corsair_lords_male_5.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_benan_dues | Aron of the Coves | advisor | GFX_zin_portrait_men_corsair_lords_male_2 | gfx/leaders/zin/pools/men_corsair_lords_male_2.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_benan_kildos | Kildos the Cove-Pilot | advisor | GFX_zin_portrait_men_corsair_lords_male_6 | gfx/leaders/zin/pools/men_corsair_lords_male_6.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_benan_mountains | Benios of the Benan Mountains | general | GFX_zin_portrait_men_corsair_lords_male_3 | gfx/leaders/zin/pools/men_corsair_lords_male_3.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_benan_raiders | Arnaios of Bono | admiral | GFX_zin_portrait_men_corsair_lords_male_7 | gfx/leaders/zin/pools/men_corsair_lords_male_7.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_benan_square | Old Aros | advisor | GFX_zin_portrait_men_corsair_lords_male_1 | gfx/leaders/zin/pools/men_corsair_lords_male_1.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_heir_benan | Kildaros of the Coves | ruler | GFX_zin_portrait_men_corsair_lords_male_4 | gfx/leaders/zin/pools/men_corsair_lords_male_4.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |

### BLD Buldor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_buldor | Emrorn Tolwwyn | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_buldor | Branwyn Welcewyn | advisor | - | - | D | no portrait block | - |

### BLK Blackton
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| BLK_zin_ruler | Moot-Speaker Borg Gorvik | ruler | GFX_zin_portrait_men_dondor_brutes_male_10 | gfx/leaders/zin/pools/men_dondor_brutes_male_10.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_cmd_army_blackton | Skara Ghashurggul | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_blackton | Ghorag Grodak | advisor | - | - | D | no portrait block | - |
| zin_heir_blackton | Gorvan Korvik | ruler | GFX_zin_portrait_men_dondor_brutes_male_2 | gfx/leaders/zin/pools/men_dondor_brutes_male_2.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_regional_blackton_aldo | Gurmok Dalvik, Master of the Walls | advisor | GFX_zin_portrait_men_dondor_brutes_male_7 | gfx/leaders/zin/pools/men_dondor_brutes_male_7.dds | B | source art/source/portraits/v4/v4_men_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_blackton_guard | Borgand of the Five Gates | general | GFX_zin_portrait_men_dondor_brutes_male_8 | gfx/leaders/zin/pools/men_dondor_brutes_male_8.dds | B | source art/source/portraits/v4/v4_men_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_blackton_ilse | Brunar Korvald, Harbour-Reeve | advisor | GFX_zin_portrait_men_dondor_brutes_male_11 | gfx/leaders/zin/pools/men_dondor_brutes_male_11.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_regional_blackton_tobin | Dalmar Gobalson, Keeper of the Charts | advisor | GFX_zin_portrait_men_dondor_brutes_male_6 | gfx/leaders/zin/pools/men_dondor_brutes_male_6.dds | B | source art/source/portraits/v4/v4_men_002.png (v4) | none accepted (needs a new portrait) |

### BLN Belonton
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_belonton_gull | Bord of the Gull Cliffs | general | GFX_zin_portrait_orcs_sea_orcs_male_7 | gfx/leaders/zin/pools/orcs_sea_orcs_male_7.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_sea_orcs_male_7.png; the source file now differs (accepted sha a977eb2081...) | art/source/portraits/v5/orcs/orcs_sea_orcs_male_7.png |

### BLO Bloody Forest
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| BLO_zin_ruler | Tzorek, son of Amaz | ruler | GFX_zin_portrait_men_redbark_tribes_male_1 | gfx/leaders/zin/pools/men_redbark_tribes_male_1.dds | B | source art/source/portraits/v2/v2h_men_036.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_bloody_forest | Garard Ozel | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_bloody_forest | Darren Ozon | advisor | - | - | D | no portrait block | - |
| zin_heir_bloody_forest | Gorzek, son of Belz | ruler | GFX_zin_portrait_men_redbark_tribes_male_5 | gfx/leaders/zin/pools/men_redbark_tribes_male_5.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |
| zin_regional_bloody_forest_belz | Belz of the Red Oaks | advisor | GFX_zin_portrait_men_redbark_tribes_male_6 | gfx/leaders/zin/pools/men_redbark_tribes_male_6.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |
| zin_regional_bloody_forest_belzar | Belzar the Quiet | general | GFX_zin_portrait_men_redbark_tribes_male_4 | gfx/leaders/zin/pools/men_redbark_tribes_male_4.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |
| zin_regional_bloody_forest_belzez | Belzez the Knot-Keeper | advisor | GFX_zin_portrait_men_redbark_tribes_male_7 | gfx/leaders/zin/pools/men_redbark_tribes_male_7.dds | B | source art/source/portraits/v4/v4_men_022.png (v4) | none accepted (needs a new portrait) |
| zin_regional_bloody_forest_gorrik | Gorrik the Boar | general | GFX_zin_portrait_men_redbark_tribes_male_3 | gfx/leaders/zin/pools/men_redbark_tribes_male_3.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |
| zin_regional_bloody_forest_ozkar | Ozkarr the Smuggler | advisor | GFX_zin_portrait_men_redbark_tribes_male_2 | gfx/leaders/zin/pools/men_redbark_tribes_male_2.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |

### BOR Bordon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| BOR_zin_ruler | Chief Gruzash | ruler | GFX_zin_portrait_orcs_iron_clans_male_1 | gfx/leaders/zin/pools/orcs_iron_clans_male_1.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png; the source file now differs (accepted sha a280b04c3b...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png |
| zin_cmd_army_bordon | Zuga Braghak | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_bordon | Rukhesk Krumak | advisor | - | - | D | no portrait block | - |
| zin_regional_bordon_krugg | Tollmaster Krugg | advisor | GFX_zin_portrait_orcs_iron_clans_male_2 | gfx/leaders/zin/pools/orcs_iron_clans_male_2.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png; the source file now differs (accepted sha bc69e865c2...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png |

### BRT Britadon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_britadon_moot | Bragnash the Moot-Goer | advisor | GFX_zin_portrait_orcs_iron_clans_male_1 | gfx/leaders/zin/pools/orcs_iron_clans_male_1.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png; the source file now differs (accepted sha a280b04c3b...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png |
| zin_britadon_ore | Durkash of the Ore-Ships | admiral | GFX_zin_portrait_orcs_iron_clans_male_2 | gfx/leaders/zin/pools/orcs_iron_clans_male_2.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png; the source file now differs (accepted sha bc69e865c2...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png |

### BRU Brundahrim
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| BRU_zin_ruler | Lord Hrokorn Durnast | ruler | GFX_zin_portrait_dwarves_west_delvers_male_1 | gfx/leaders/zin/pools/dwarves_west_delvers_male_1.dds | B | source art/source/portraits/v2/v2_dwarves_002.png (v2) | none accepted (needs a new portrait) |
| zin_brundahrim_balkek | Balkek Dolmord, Warden of the Outer Gate | advisor | GFX_zin_portrait_dwarves_west_delvers_male_6 | gfx/leaders/zin/pools/dwarves_west_delvers_male_6.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_brundahrim_balkorn | Balkorn Stombast, Warden of the High Passes | general | GFX_zin_portrait_dwarves_west_delvers_male_7 | gfx/leaders/zin/pools/dwarves_west_delvers_male_7.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_brundahrim_dekkin | Dekkin Hrakast, Master of the Fire-Forge | advisor | GFX_zin_portrait_dwarves_west_delvers_male_2 | gfx/leaders/zin/pools/dwarves_west_delvers_male_2.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |
| zin_brundahrim_torvas | Torvas Kunord, Keeper of the Factor-Houses | advisor | GFX_zin_portrait_dwarves_west_delvers_male_3 | gfx/leaders/zin/pools/dwarves_west_delvers_male_3.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |
| zin_brundahrim_ulkar | Ulkar Ilmast, Captain of the Axe-Men | general | GFX_zin_portrait_dwarves_west_delvers_male_4 | gfx/leaders/zin/pools/dwarves_west_delvers_male_4.dds | B | source art/source/portraits/v3/v3_dwarves_001.png (v3) | none accepted (needs a new portrait) |
| zin_heir_brundahrim | Hrokast Durnast | ruler | GFX_zin_portrait_dwarves_west_delvers_male_5 | gfx/leaders/zin/pools/dwarves_west_delvers_male_5.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |

### CLD Coldor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_coldor | Ezhim Azen | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_coldor | Alorka Betak | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_coldor | Yordok Dervair | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_coldor | Ezhka Hozening | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_coldor | Zor Hozen | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_coldor | Ilvka Azlair | advisor | - | - | D | no portrait block | - |

### CRG Corogon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| CRG_zin_ruler | Consul Branow of the House of Gwennow | ruler | GFX_zin_portrait_men_western_guilds_male_5 | gfx/leaders/zin/pools/men_western_guilds_male_5.dds | B | source art/source/portraits/v2/v2h_men_051.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_corogon | Cadic Klevow | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_corogon | Ruarwyn Slakwyn | advisor | - | - | D | no portrait block | - |
| zin_heir_corogon | Doranic Gwennow | ruler | GFX_zin_portrait_men_western_guilds_male_7 | gfx/leaders/zin/pools/men_western_guilds_male_7.dds | B | source art/source/portraits/v4/v4_men_032.png (v4) | none accepted (needs a new portrait) |
| zin_regional_corogon_colleague | Consul Bregan Dyfwyn | advisor | GFX_zin_portrait_men_western_guilds_male_1 | gfx/leaders/zin/pools/men_western_guilds_male_1.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |
| zin_regional_corogon_lio | Captain Emlow Marrenow | other | GFX_zin_portrait_men_western_guilds_male_3 | gfx/leaders/zin/pools/men_western_guilds_male_3.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |
| zin_regional_corogon_papz | Eirlow of the Papz Swamp | general | GFX_zin_portrait_men_western_guilds_male_4 | gfx/leaders/zin/pools/men_western_guilds_male_4.dds | B | source art/source/portraits/v2/v2h_men_051.png (v2) | none accepted (needs a new portrait) |
| zin_regional_corogon_ves | Branwyn Doranow, Banker of the Quays | other | GFX_zin_portrait_men_western_guilds_male_6 | gfx/leaders/zin/pools/men_western_guilds_male_6.dds | B | source art/source/portraits/v3/v3_men_003.png (v3) | none accepted (needs a new portrait) |
| zin_regional_corogon_watchhouse | Gwerith of the Highlands | advisor | GFX_zin_portrait_men_western_guilds_male_2 | gfx/leaders/zin/pools/men_western_guilds_male_2.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |

### CUR Cursed Lands
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| CUR_zin_ruler | Izkala, Mother of the Eldest Cord | ruler | GFX_zin_portrait_men_veiled_folk_female_1 | gfx/leaders/zin/pools/men_veiled_folk_female_1.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_cursed_lands | Aldald Hornar | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_cursed_lands | Garec Sefel | advisor | - | - | D | no portrait block | - |
| zin_heir_cursed_lands | Belzan of the Eldest Cord | ruler | GFX_zin_portrait_men_veiled_folk_male_3 | gfx/leaders/zin/pools/men_veiled_folk_male_3.dds | B | source art/source/portraits/v4/v4_men_029.png (v4) | none accepted (needs a new portrait) |
| zin_regional_cursed_lands_belz | Belz the Cord-Father | advisor | GFX_zin_portrait_men_veiled_folk_male_4 | gfx/leaders/zin/pools/men_veiled_folk_male_4.dds | B | source art/source/portraits/v4/v4_men_029.png (v4) | none accepted (needs a new portrait) |
| zin_regional_cursed_lands_belzar | Belzar the Grey | general | GFX_zin_portrait_men_veiled_folk_male_6 | gfx/leaders/zin/pools/men_veiled_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_030.png (v4) | none accepted (needs a new portrait) |
| zin_regional_cursed_lands_belzek | Belzek the Root-Husband | advisor | GFX_zin_portrait_men_veiled_folk_male_5 | gfx/leaders/zin/pools/men_veiled_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_030.png (v4) | none accepted (needs a new portrait) |
| zin_regional_cursed_lands_kelik | Kelik the Trapper | general | GFX_zin_portrait_men_veiled_folk_male_2 | gfx/leaders/zin/pools/men_veiled_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_048.png (v2) | none accepted (needs a new portrait) |
| zin_regional_cursed_lands_mokar | Mokar the Well-Keeper | advisor | GFX_zin_portrait_men_veiled_folk_male_1 | gfx/leaders/zin/pools/men_veiled_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_048.png (v2) | none accepted (needs a new portrait) |

### DAK The Darks
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| DAK_zin_ruler | Chief Zugmok | ruler | GFX_zin_portrait_orcs_iron_clans_male_2 | gfx/leaders/zin/pools/orcs_iron_clans_male_2.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png; the source file now differs (accepted sha bc69e865c2...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png |

### DLB Delbiz
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| DLB_zin_ruler | King Esiuran Fosocides | ruler | GFX_zin_portrait_men_river_kings_male_6 | gfx/leaders/zin/pools/men_river_kings_male_6.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |
| zin_delbiz_fair | Alerh, Master of the Horse-Fair | advisor | GFX_zin_portrait_men_river_kings_male_3 | gfx/leaders/zin/pools/men_river_kings_male_3.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_delbiz_fosoco | Alerhan of the Fosoco | general | GFX_zin_portrait_men_river_kings_male_4 | gfx/leaders/zin/pools/men_river_kings_male_4.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_delbiz_herds | Rhanis of the Herds | advisor | GFX_zin_portrait_men_river_kings_male_7 | gfx/leaders/zin/pools/men_river_kings_male_7.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |

### DLN Dolon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_dolon | Nazek Zerarel | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_dolon | Zararel Sathael | advisor | - | - | D | no portrait block | - |

### DND Dondor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_dondor | Zugesh Grodak | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_dondor | Dreskash Ghashurgak | advisor | - | - | D | no portrait block | - |
| zin_heir_dondor | Dunbar of the Gulung | ruler | GFX_zin_portrait_men_dondor_brutes_male_6 | gfx/leaders/zin/pools/men_dondor_brutes_male_6.dds | B | source art/source/portraits/v4/v4_men_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_dondor_bargul | Bargul of the Barand | general | GFX_zin_portrait_men_dondor_brutes_male_4 | gfx/leaders/zin/pools/men_dondor_brutes_male_4.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_regional_dondor_borgar | Borgar Urdung, Keeper of the Blood-Price | advisor | GFX_zin_portrait_men_dondor_brutes_male_8 | gfx/leaders/zin/pools/men_dondor_brutes_male_8.dds | B | source art/source/portraits/v4/v4_men_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_dondor_borgmar | Captain Borgmar Gollun | general | GFX_zin_portrait_men_dondor_brutes_male_10 | gfx/leaders/zin/pools/men_dondor_brutes_male_10.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_regional_dondor_borgun | Borgun, Iron-Keeper of Notbuton | advisor | GFX_zin_portrait_men_dondor_brutes_male_3 | gfx/leaders/zin/pools/men_dondor_brutes_male_3.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_regional_dondor_gethra | Borgag Ironjaw, Beacon-Warden | advisor | GFX_zin_portrait_men_dondor_brutes_male_9 | gfx/leaders/zin/pools/men_dondor_brutes_male_9.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_regional_dondor_harl | Old Grimak of the Marches | advisor | GFX_zin_portrait_men_dondor_brutes_male_2 | gfx/leaders/zin/pools/men_dondor_brutes_male_2.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_regional_dondor_moal | Borgand of Notbuton | admiral | GFX_zin_portrait_men_dondor_brutes_male_11 | gfx/leaders/zin/pools/men_dondor_brutes_male_11.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_regional_dondor_wenna | Borg Saltbrow, Envoy to the Straits | advisor | GFX_zin_portrait_men_dondor_brutes_male_7 | gfx/leaders/zin/pools/men_dondor_brutes_male_7.dds | B | source art/source/portraits/v4/v4_men_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_dondor_zulmok | Murdag of the Fens | general | GFX_zin_portrait_men_dondor_brutes_male_5 | gfx/leaders/zin/pools/men_dondor_brutes_male_5.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |

### DOB Dobbum
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_dobbum_watch | Garnow of the Ronbo Gate | general | GFX_zin_portrait_men_hearth_folk_male_1 | gfx/leaders/zin/pools/men_hearth_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |

### DOL Dolpar
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| DOL_zin_ruler | Judge Agnolf of the Hold | ruler | GFX_zin_portrait_men_free_crowns_north_male_7 | gfx/leaders/zin/pools/men_free_crowns_north_male_7.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_dolpar_agnur | Agnur of Cinargo | advisor | GFX_zin_portrait_men_free_crowns_north_male_8 | gfx/leaders/zin/pools/men_free_crowns_north_male_8.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_dolpar_brandmund | Brandmund of the Lake Ring | general | GFX_zin_portrait_men_free_crowns_north_male_3 | gfx/leaders/zin/pools/men_free_crowns_north_male_3.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_dolpar_gunnmar | Gunnmar of the Walls | advisor | GFX_zin_portrait_men_free_crowns_north_male_2 | gfx/leaders/zin/pools/men_free_crowns_north_male_2.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_dolpar_solenkovi | Agnek of Solenkovi | admiral | GFX_zin_portrait_men_free_crowns_north_male_9 | gfx/leaders/zin/pools/men_free_crowns_north_male_9.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_dolpar_stork | Hegin of Stork | advisor | GFX_zin_portrait_men_free_crowns_north_male_1 | gfx/leaders/zin/pools/men_free_crowns_north_male_1.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_heir_dolpar | Hegmund of Stork | ruler | GFX_zin_portrait_men_free_crowns_north_male_4 | gfx/leaders/zin/pools/men_free_crowns_north_male_4.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |

### DRA Drak
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| DRA_zin_ruler | Forge-Prince Telino Barzio | ruler | GFX_zin_portrait_men_caravan_princes_male_9 | gfx/leaders/zin/pools/men_caravan_princes_male_9.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_drak | Esiurios Tumbos | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_drak | Morodios Athides | advisor | - | - | D | no portrait block | - |
| zin_regional_drak_corino | Corino Barzio | ruler | GFX_zin_portrait_men_caravan_princes_male_2 | gfx/leaders/zin/pools/men_caravan_princes_male_2.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_regional_drak_engines | Captain Ferio Barzio of the Engines | general | GFX_zin_portrait_men_caravan_princes_male_12 | gfx/leaders/zin/pools/men_caravan_princes_male_12.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_regional_drak_envoy | Tabeo Barzion, Envoy to the Bench | advisor | GFX_zin_portrait_men_caravan_princes_male_11 | gfx/leaders/zin/pools/men_caravan_princes_male_11.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_regional_drak_mines | Arcar Cadarina, Master of the Sulphur Mines | advisor | GFX_zin_portrait_men_caravan_princes_male_6 | gfx/leaders/zin/pools/men_caravan_princes_male_6.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_regional_drak_pruno | Forge-Master Pruno Dolgio | advisor | GFX_zin_portrait_men_caravan_princes_male_10 | gfx/leaders/zin/pools/men_caravan_princes_male_10.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |

### DRE Dreson
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_dreson | Dreskduth Skurmak | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_dreson | Sunguk Gnashak | advisor | - | - | D | no portrait block | - |
| zin_regional_dreson_varga | Bord Bog-Runner, Captain of the Reed-Paths | general | GFX_zin_portrait_orcs_iron_clans_male_1 | gfx/leaders/zin/pools/orcs_iron_clans_male_1.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png; the source file now differs (accepted sha a280b04c3b...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png |

### DRK Dark Gate
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_heir_dark_gate | Ghorzak of Doldes | ruler | GFX_zin_portrait_orcs_volcano_clans_male_1 | gfx/leaders/zin/pools/orcs_volcano_clans_male_1.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_volcano_clans_male_1.png; the source file now differs (accepted sha 977512568f...) | art/source/portraits/v5/orcs/orcs_volcano_clans_male_1.png |

### DSK Daskund
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_daskund_dormok | Dormok the Engineer | general | GFX_zin_portrait_dwarves_west_delvers_male_3 | gfx/leaders/zin/pools/dwarves_west_delvers_male_3.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |
| zin_daskund_glanek | Glanek of the Accounts | advisor | GFX_zin_portrait_dwarves_west_delvers_male_5 | gfx/leaders/zin/pools/dwarves_west_delvers_male_5.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_daskund_hrommek | Hrommek of the Outer Gate | general | GFX_zin_portrait_dwarves_west_delvers_male_2 | gfx/leaders/zin/pools/dwarves_west_delvers_male_2.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |
| zin_daskund_kelmorn | Kelmorn, Master of the Forges | advisor | GFX_zin_portrait_dwarves_west_delvers_male_4 | gfx/leaders/zin/pools/dwarves_west_delvers_male_4.dds | B | source art/source/portraits/v3/v3_dwarves_001.png (v3) | none accepted (needs a new portrait) |
| zin_daskund_molvin | Molvin of the Gap Road | advisor | GFX_zin_portrait_dwarves_west_delvers_male_6 | gfx/leaders/zin/pools/dwarves_west_delvers_male_6.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_daskund_ulkin | Ulkin Hrakord | ruler | GFX_zin_portrait_dwarves_west_delvers_male_1 | gfx/leaders/zin/pools/dwarves_west_delvers_male_1.dds | B | source art/source/portraits/v2/v2_dwarves_002.png (v2) | none accepted (needs a new portrait) |

### DUL Dulundur
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_dulundur | Britesh Zurkak | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_dulundur | Rukhesk Zurkak | advisor | - | - | D | no portrait block | - |
| zin_regional_dulundur_ugmar | Ugmar of the Hills | general | GFX_zin_portrait_orcs_iron_clans_male_1 | gfx/leaders/zin/pools/orcs_iron_clans_male_1.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png; the source file now differs (accepted sha a280b04c3b...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png |

### DUN Dun
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| DUN_zin_ruler | Toll-King Bordesk of the Zhaggul | ruler | GFX_zin_portrait_orcs_wild_holds_male_4 | gfx/leaders/zin/pools/orcs_wild_holds_male_4.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_dun_channel | Bordash of the Inner Channel | admiral | GFX_zin_portrait_orcs_wild_holds_male_6 | gfx/leaders/zin/pools/orcs_wild_holds_male_6.dds | B | source art/source/portraits/v4/v4_orcs_003.png (v4) | none accepted (needs a new portrait) |
| zin_dun_favour | Bord the Seller of Seasons | advisor | GFX_zin_portrait_orcs_wild_holds_male_5 | gfx/leaders/zin/pools/orcs_wild_holds_male_5.dds | B | source art/source/portraits/v4/v4_orcs_003.png (v4) | none accepted (needs a new portrait) |
| zin_dun_tolls | Rukbol of Dunbulinor | advisor | GFX_zin_portrait_orcs_wild_holds_male_1 | gfx/leaders/zin/pools/orcs_wild_holds_male_1.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_heir_dun | Ruzbag of the Zhaggul | ruler | GFX_zin_portrait_orcs_wild_holds_male_7 | gfx/leaders/zin/pools/orcs_wild_holds_male_7.dds | B | source art/source/portraits/v4/v4_orcs_004.png (v4) | none accepted (needs a new portrait) |

### EEK Eekedor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_eekedor | Ragek Fargurkov | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_eekedor | Stenolf Lanvik | advisor | - | - | D | no portrait block | - |

### ELD Eldafaen
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_eldafaen | Lornian Silvorin | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_eldafaen | Tavwen Thylorin | advisor | - | - | D | no portrait block | - |

### ELR Eilaar
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ELR_zin_ruler | King Arnulf II Heskdal | ruler | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_eilaar_brannar | Brannar of the Closed Passes | general | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_eilaar_haldur | Haldur Eilsel, Keeper of the Mast Rolls | advisor | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_eilaar_hrafna | Hrafna of the Fjord Boats | admiral | GFX_zin_portrait_men_female_2 | gfx/leaders/zin/men_female_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_eilaar_ingrith | Ingrith Heskdal, Warden of the Passes | ruler | GFX_zin_portrait_men_female_1 | gfx/leaders/zin/men_female_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_eilaar_sigrun | Sigrun Osdeel, Speaker of the White Hall | advisor | GFX_zin_portrait_men_female_2 | gfx/leaders/zin/men_female_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_eilaar_torvik | Torvik of the Herds | advisor | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |

### ELV Elvana
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_elvana | Yungili of Ruangini | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_elvana | Soyaya of Eshang | advisor | - | - | D | no portrait block | - |
| zin_heir_elvana | Telang of Googavis | ruler | GFX_zin_portrait_sun_elves_sunhot_western_male_3 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_3.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_regional_elvana_cranes | Hele of the Cranes | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_5 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_5.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_regional_elvana_guard | Tanga of the Cape Guard | general | GFX_zin_portrait_sun_elves_sunhot_western_male_2 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_2.dds | B | source art/source/portraits/v2/v2_sun_elves_002.png (v2) | none accepted (needs a new portrait) |
| zin_regional_elvana_healer | Sengi the Healer | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_1 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_1.dds | B | source art/source/portraits/v2/v2_sun_elves_002.png (v2) | none accepted (needs a new portrait) |
| zin_regional_elvana_shore | Heli of the Elvini Shore | general | GFX_zin_portrait_men_sunhot_western_male_2 | gfx/leaders/zin/pools/men_sunhot_western_male_2.dds | B | source art/source/portraits/v2/v2h_men_046.png (v2) | none accepted (needs a new portrait) |
| zin_regional_elvana_weavers | Elang of the Looms | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_4 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_4.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |

### ENH Enhis Is Rond
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ENH_zin_ruler | Priest-Elder Taoyan nau Suyowan | ruler | GFX_zin_portrait_men_southern_islanders_male_1 | gfx/leaders/zin/pools/men_southern_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_enhis_is_rond | Laniyana Laniyui | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_enhis_is_rond | Anui Wani | advisor | - | - | D | no portrait block | - |
| zin_heir_enhis_is_rond | Kenyo nau Suyowan | ruler | GFX_zin_portrait_men_southern_islanders_male_15 | gfx/leaders/zin/pools/men_southern_islanders_male_15.dds | B | source art/source/portraits/v3/v3_men_003.png (v3) | none accepted (needs a new portrait) |
| zin_regional_enhis_is_rond_ash | Rumang nau Lua, Watcher of the Smoking Islet | general | GFX_zin_portrait_men_southern_islanders_male_5 | gfx/leaders/zin/pools/men_southern_islanders_male_5.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_regional_enhis_is_rond_canoes | Tikayo nau Suyowan, Captain of the Lagoon Canoes | admiral | GFX_zin_portrait_men_southern_islanders_male_4 | gfx/leaders/zin/pools/men_southern_islanders_male_4.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_regional_enhis_is_rond_guests | Wanyo nau Rumi, Keeper of the Guests | advisor | GFX_zin_portrait_men_southern_islanders_male_3 | gfx/leaders/zin/pools/men_southern_islanders_male_3.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_regional_enhis_is_rond_mountains | Howo of the Wide Mountains | general | GFX_zin_portrait_men_southern_islanders_male_6 | gfx/leaders/zin/pools/men_southern_islanders_male_6.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_regional_enhis_is_rond_reef | Kenua nau Lua, Keeper of the Reef Road | advisor | GFX_zin_portrait_men_southern_islanders_male_2 | gfx/leaders/zin/pools/men_southern_islanders_male_2.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_regional_enhis_is_rond_salt | Anyo nau Angsun, Master of the Salt Pans | advisor | GFX_zin_portrait_men_southern_islanders_male_9 | gfx/leaders/zin/pools/men_southern_islanders_male_9.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_regional_enhis_is_rond_tally | Anui nau Enhis, First Tally-Keeper | advisor | GFX_zin_portrait_men_southern_islanders_male_8 | gfx/leaders/zin/pools/men_southern_islanders_male_8.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |

### ERC Erco
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ERC_zin_ruler | King Keroth Rhanides | ruler | GFX_zin_portrait_men_river_kings_male_6 | gfx/leaders/zin/pools/men_river_kings_male_6.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_erco | Obmis Plutis | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_erco | Ocellot Ostoros | advisor | - | - | D | no portrait block | - |
| zin_regional_erco_miners | Alerhan of the Miner Companies | general | GFX_zin_portrait_men_river_kings_male_2 | gfx/leaders/zin/pools/men_river_kings_male_2.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_regional_erco_mines | Morodis, Master of the Mines | advisor | GFX_zin_portrait_men_river_kings_male_7 | gfx/leaders/zin/pools/men_river_kings_male_7.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |
| zin_regional_erco_tithe | Alerh of the Fire-Tithe | advisor | GFX_zin_portrait_men_river_kings_male_1 | gfx/leaders/zin/pools/men_river_kings_male_1.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |

### FEA Fearno
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| FEA_zin_ruler | First Lord Ulvald Azening | ruler | GFX_zin_portrait_men_ice_clans_male_9 | gfx/leaders/zin/pools/men_ice_clans_male_9.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_fearno | Ezhia Vindson | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_fearno | Sigrid Sneving | advisor | - | - | D | no portrait block | - |
| zin_heir_fearno | Aldvar Azening | ruler | GFX_zin_portrait_men_ice_clans_male_13 | gfx/leaders/zin/pools/men_ice_clans_male_13.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_regional_fearno_aldvan | Aldvan of the Upper Naepu | general | GFX_zin_portrait_men_ice_clans_male_12 | gfx/leaders/zin/pools/men_ice_clans_male_12.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_regional_fearno_branak | Branak of the Steading-Fires | advisor | GFX_zin_portrait_men_ice_clans_male_3 | gfx/leaders/zin/pools/men_ice_clans_male_3.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_regional_fearno_hroth | Vordan Brannson, Huntmaster of the Steadings | other | GFX_zin_portrait_men_ice_clans_male_11 | gfx/leaders/zin/pools/men_ice_clans_male_11.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_regional_fearno_ilse | Aldor Grindak, Steward of the Hall | other | GFX_zin_portrait_men_ice_clans_male_2 | gfx/leaders/zin/pools/men_ice_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_regional_fearno_vaesim | Vaesim the Banner-Keeper | advisor | GFX_zin_portrait_men_ice_clans_male_10 | gfx/leaders/zin/pools/men_ice_clans_male_10.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |

### FNG Fineger
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| FNG_zin_ruler | Speaker Lemaios Finon | ruler | GFX_zin_portrait_men_chart_islanders_male_12 | gfx/leaders/zin/pools/men_chart_islanders_male_12.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_fineger_fee | Aron Kapos, Keeper of the Pilots' Fee | advisor | GFX_zin_portrait_men_chart_islanders_male_11 | gfx/leaders/zin/pools/men_chart_islanders_male_11.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_fineger_ice | Daai the Ice-Pilot | advisor | GFX_zin_portrait_men_chart_islanders_male_2 | gfx/leaders/zin/pools/men_chart_islanders_male_2.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_fineger_kelp | Old Arai of the Kelp Beds | advisor | GFX_zin_portrait_men_chart_islanders_male_13 | gfx/leaders/zin/pools/men_chart_islanders_male_13.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_fineger_pilots | Kildaros of Ziza | admiral | GFX_zin_portrait_men_chart_islanders_male_1 | gfx/leaders/zin/pools/men_chart_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_fineger_shepherds | Aros of the Kile Islands | general | GFX_zin_portrait_men_chart_islanders_male_3 | gfx/leaders/zin/pools/men_chart_islanders_male_3.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_heir_fineger | Lemaron Finon | ruler | GFX_zin_portrait_men_chart_islanders_male_7 | gfx/leaders/zin/pools/men_chart_islanders_male_7.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |

### FOT Fotan
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| FOT_zin_ruler | Lord Ragnec Ostvar | ruler | GFX_zin_portrait_men_strait_folk_male_1 | gfx/leaders/zin/pools/men_strait_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_044.png (v2) | none accepted (needs a new portrait) |
| zin_fotan_aldald | Aldald Sefaren, Keeper of the Chain | advisor | GFX_zin_portrait_men_strait_folk_male_7 | gfx/leaders/zin/pools/men_strait_folk_male_7.dds | B | source art/source/portraits/v4/v4_men_026.png (v4) | none accepted (needs a new portrait) |
| zin_fotan_eskel | Eskel Ostmar, Envoy to Sonargur | advisor | GFX_zin_portrait_men_strait_folk_male_3 | gfx/leaders/zin/pools/men_strait_folk_male_3.dds | B | source art/source/portraits/v2/v2h_men_045.png (v2) | none accepted (needs a new portrait) |
| zin_fotan_hanrec | Hanrec Dunren of the Landing | general | GFX_zin_portrait_men_strait_folk_male_5 | gfx/leaders/zin/pools/men_strait_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_026.png (v4) | none accepted (needs a new portrait) |
| zin_fotan_hovard | Litany-Singer Hovard Selmar | advisor | GFX_zin_portrait_men_strait_folk_male_2 | gfx/leaders/zin/pools/men_strait_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_044.png (v2) | none accepted (needs a new portrait) |
| zin_fotan_ostric | Ostric Ostvar | ruler | GFX_zin_portrait_men_strait_folk_male_6 | gfx/leaders/zin/pools/men_strait_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_026.png (v4) | none accepted (needs a new portrait) |
| zin_fotan_vegrik | Toll-Captain Vegrik Ostvar | admiral | GFX_zin_portrait_men_strait_folk_male_4 | gfx/leaders/zin/pools/men_strait_folk_male_4.dds | B | source art/source/portraits/v4/v4_men_026.png (v4) | none accepted (needs a new portrait) |

### GAA Gala
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_gala | Soaya of Ranini | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_gala | Poaila of Faingini | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_gala | Senaya of Hyalang | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_gala | Talaya of Ossini | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_gala | Senang of Galini | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_gala | Igean of Rohang | advisor | - | - | D | no portrait block | - |
| zin_lorien | High Lord Lerion | ruler | GFX_zin_portrait_zin_lorien | gfx/leaders/zin/lore/zin_lorien.dds | B | source art/source/design_refs/lorien_v3_b.png (design_ref) | none found |

### GHU Ghurgorak
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_ghurgorak_durzak | Durzak of the Krumgul | ruler | GFX_zin_portrait_orcs_wild_holds_male_1 | gfx/leaders/zin/pools/orcs_wild_holds_male_1.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_ghurgorak_grodag | Grodag the Stone-Binder | advisor | GFX_zin_portrait_orcs_wild_holds_male_4 | gfx/leaders/zin/pools/orcs_wild_holds_male_4.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_ghurgorak_morzag | Morzag Ogre-Speaker | advisor | GFX_zin_portrait_orcs_wild_holds_male_5 | gfx/leaders/zin/pools/orcs_wild_holds_male_5.dds | B | source art/source/portraits/v4/v4_orcs_003.png (v4) | none accepted (needs a new portrait) |
| zin_ghurgorak_ozrug | Ozrug the Hire-Master | advisor | GFX_zin_portrait_orcs_wild_holds_male_6 | gfx/leaders/zin/pools/orcs_wild_holds_male_6.dds | B | source art/source/portraits/v4/v4_orcs_003.png (v4) | none accepted (needs a new portrait) |

### GIR Girdon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_girdon | Datid Window | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_girdon | Cadiech Canakith | advisor | - | - | D | no portrait block | - |
| zin_heir_girdon | Rawlic Lothor | ruler | GFX_zin_portrait_men_girdon_wardens_male_3 | gfx/leaders/zin/pools/men_girdon_wardens_male_3.dds | B | source art/source/portraits/v2/v2h_men_015.png (v2) | none accepted (needs a new portrait) |
| zin_regional_girdon_aldo | Warden-Captain Rawdic of the Upper Ford | other | GFX_zin_portrait_men_girdon_wardens_male_2 | gfx/leaders/zin/pools/men_girdon_wardens_male_2.dds | B | source art/source/portraits/v2/v2h_men_015.png (v2) | none accepted (needs a new portrait) |
| zin_regional_girdon_branlic | Branlic of Lothoro | general | GFX_zin_portrait_men_girdon_wardens_male_5 | gfx/leaders/zin/pools/men_girdon_wardens_male_5.dds | B | source art/source/portraits/v4/v4_men_004.png (v4) | none accepted (needs a new portrait) |
| zin_regional_girdon_bransyn | Bransyn of the Winter Ford | advisor | GFX_zin_portrait_men_girdon_wardens_male_1 | gfx/leaders/zin/pools/men_girdon_wardens_male_1.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_regional_girdon_branwyn | Branwyn of Arligon | advisor | GFX_zin_portrait_men_girdon_wardens_male_4 | gfx/leaders/zin/pools/men_girdon_wardens_male_4.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_regional_girdon_corla | Cadan of the Mills | other | GFX_zin_portrait_men_girdon_wardens_male_7 | gfx/leaders/zin/pools/men_girdon_wardens_male_7.dds | B | source art/source/portraits/v4/v4_men_004.png (v4) | none accepted (needs a new portrait) |

### GLT Glitritik
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| GLT_zin_ruler | Blikkit of the Glow-Caps | ruler | GFX_zin_portrait_orcs_male_2 | gfx/leaders/zin/orcs_male_2.dds | B | legacy generic people portrait (not in plan) | none found |

### GNW Gunwyn
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_gunwyn | Emrlic Ulwow | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_gunwyn | Gwilorn Karnewyn | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_gunwyn | Gwil Rook | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_gunwyn | Cadia Isenith | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_gunwyn | Sar Bethuow | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_gunwyn | Gwilech Rookwyn | advisor | - | - | D | no portrait block | - |
| zin_gunwaith_branorn | Lawspeaker Branorn | advisor | GFX_zin_portrait_men_gunwyn_clans_male_6 | gfx/leaders/zin/pools/men_gunwyn_clans_male_6.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_gunwaith_branow | Branow ach Sarid, Keeper of the Royal Hall | advisor | GFX_zin_portrait_men_gunwyn_clans_male_7 | gfx/leaders/zin/pools/men_gunwyn_clans_male_7.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_gunwaith_branwyn | Branwyn of Faennon | advisor | GFX_zin_portrait_men_gunwyn_clans_male_8 | gfx/leaders/zin/pools/men_gunwyn_clans_male_8.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_gunwaith_branyn | Branyn of the Downs Watch | general | GFX_zin_portrait_men_gunwyn_clans_male_10 | gfx/leaders/zin/pools/men_gunwyn_clans_male_10.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |
| zin_gunwaith_caddow | Caddow of the Neck Road | advisor | GFX_zin_portrait_men_gunwyn_clans_male_3 | gfx/leaders/zin/pools/men_gunwyn_clans_male_3.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_gunwaith_datid | Thane Ruaric ap Garan | advisor | GFX_zin_portrait_men_gunwyn_clans_male_2 | gfx/leaders/zin/pools/men_gunwyn_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_gunwaith_garic | Garic ap Ruaric, Captain of the Thanes' Riders | general | GFX_zin_portrait_men_gunwyn_clans_male_5 | gfx/leaders/zin/pools/men_gunwyn_clans_male_5.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_gunwaith_ostra | Admiral Cadid Chavnow | other | GFX_zin_portrait_men_gunwyn_clans_male_11 | gfx/leaders/zin/pools/men_gunwyn_clans_male_11.dds | B | source art/source/portraits/v4/v4_men_006.png (v4) | none accepted (needs a new portrait) |
| zin_gunwaith_sarudo | Captain Emrow of the Rawdwyn | general | GFX_zin_portrait_men_gunwyn_clans_male_4 | gfx/leaders/zin/pools/men_gunwyn_clans_male_4.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_heir_gunwyn | Herlow ap Herlic | ruler | GFX_zin_portrait_men_gunwyn_clans_male_9 | gfx/leaders/zin/pools/men_gunwyn_clans_male_9.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |

### GOL Goldoroth
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_goldoroth | Brit Wurghak | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_goldoroth | Urgash Krahgul | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_goldoroth | Urg Ghashgul | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_goldoroth | Naghesh Zhaggul | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_goldoroth | Dreskesk Ghrimak | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_goldoroth | Brit Gnashgul | advisor | - | - | D | no portrait block | - |
| zin_goldoroth_bord | Forge-Master Zugesk | other | GFX_zin_portrait_orcs_male_2 | gfx/leaders/zin/orcs_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_goldoroth_bredo | Bredo the Fire-Speaker | other | GFX_zin_portrait_orcs_male_1 | gfx/leaders/zin/orcs_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_goldoroth_britag | Warchief Britag | other | GFX_zin_portrait_orcs_male_1 | gfx/leaders/zin/orcs_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_goldoroth_gifts | Urdag Gift-Bearer, Bearer of the King's Gifts | advisor | GFX_zin_portrait_men_dondor_brutes_male_4 | gfx/leaders/zin/pools/men_dondor_brutes_male_4.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_goldoroth_kargash | Dagok of the Engines | general | GFX_zin_portrait_men_dondor_brutes_male_5 | gfx/leaders/zin/pools/men_dondor_brutes_male_5.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_goldoroth_rask | Rask Black-Sail | other | GFX_zin_portrait_orcs_male_1 | gfx/leaders/zin/orcs_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_goldoroth_snikkit | Snikkit Many-Knives | other | GFX_zin_portrait_orcs_male_2 | gfx/leaders/zin/orcs_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_goldoroth_sungor | Sungor of the Volcano Clans | other | GFX_zin_portrait_orcs_male_2 | gfx/leaders/zin/orcs_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_goldoroth_tithe | Gulak the Iron-Reckoner | advisor | GFX_zin_portrait_men_dondor_brutes_male_3 | gfx/leaders/zin/pools/men_dondor_brutes_male_3.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |

### GOO Goodin
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| GOO_zin_ruler | Senan of Elgagen | ruler | GFX_zin_portrait_men_goodin_sunfolk_male_1 | gfx/leaders/zin/pools/men_goodin_sunfolk_male_1.dds | B | source art/source/portraits/v2/v2h_men_015.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_goodin | Ranaya of Balang | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_goodin | Poy of Hengya | advisor | - | - | D | no portrait block | - |
| zin_heir_goodin | Hengel of Goodton | ruler | GFX_zin_portrait_men_goodin_sunfolk_male_4 | gfx/leaders/zin/pools/men_goodin_sunfolk_male_4.dds | B | source art/source/portraits/v4/v4_men_005.png (v4) | none accepted (needs a new portrait) |
| zin_regional_goodin_captain | Captain Hengan of the Grass | general | GFX_zin_portrait_men_goodin_sunfolk_male_3 | gfx/leaders/zin/pools/men_goodin_sunfolk_male_3.dds | B | source art/source/portraits/v4/v4_men_004.png (v4) | none accepted (needs a new portrait) |
| zin_regional_goodin_goodton | Elan of Goodton | advisor | GFX_zin_portrait_men_goodin_sunfolk_male_5 | gfx/leaders/zin/pools/men_goodin_sunfolk_male_5.dds | B | source art/source/portraits/v4/v4_men_005.png (v4) | none accepted (needs a new portrait) |
| zin_regional_goodin_guuden | Heli of Guuden | general | GFX_zin_portrait_men_goodin_sunfolk_male_7 | gfx/leaders/zin/pools/men_goodin_sunfolk_male_7.dds | B | source art/source/portraits/v4/v4_men_005.png (v4) | none accepted (needs a new portrait) |
| zin_regional_goodin_levy | Rangin, Master of the Levy | advisor | GFX_zin_portrait_men_goodin_sunfolk_male_2 | gfx/leaders/zin/pools/men_goodin_sunfolk_male_2.dds | B | source art/source/portraits/v2/v2h_men_015.png (v2) | none accepted (needs a new portrait) |
| zin_regional_goodin_reckoner | Hele the Reckoner | advisor | GFX_zin_portrait_men_goodin_sunfolk_male_6 | gfx/leaders/zin/pools/men_goodin_sunfolk_male_6.dds | B | source art/source/portraits/v4/v4_men_005.png (v4) | none accepted (needs a new portrait) |

### GRO Gromkerm
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| GRO_zin_ruler | Lord Stulmar Kunerm | ruler | GFX_zin_portrait_dwarves_west_delvers_male_5 | gfx/leaders/zin/pools/dwarves_west_delvers_male_5.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_gromkerm_balkek | Balkek Olmast, Master of the Kulolo Contract | advisor | GFX_zin_portrait_dwarves_west_delvers_male_3 | gfx/leaders/zin/pools/dwarves_west_delvers_male_3.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |
| zin_gromkerm_grattar | Grattar Kermord, Master of the Engines | general | GFX_zin_portrait_dwarves_west_delvers_male_1 | gfx/leaders/zin/pools/dwarves_west_delvers_male_1.dds | B | source art/source/portraits/v2/v2_dwarves_002.png (v2) | none accepted (needs a new portrait) |
| zin_gromkerm_hurdek | Hurdek of the Gate-Forts | advisor | GFX_zin_portrait_dwarves_west_delvers_male_6 | gfx/leaders/zin/pools/dwarves_west_delvers_male_6.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_gromkerm_stomrim | Stomrim the Grudge-Keeper | advisor | GFX_zin_portrait_dwarves_west_delvers_male_7 | gfx/leaders/zin/pools/dwarves_west_delvers_male_7.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_gromkerm_velkis | Balk Hrunmaug, Warden of the Boldor Heights | general | GFX_zin_portrait_dwarves_west_delvers_male_4 | gfx/leaders/zin/pools/dwarves_west_delvers_male_4.dds | B | source art/source/portraits/v3/v3_dwarves_001.png (v3) | none accepted (needs a new portrait) |
| zin_heir_gromkerm | Stulkorn Kunerm | ruler | GFX_zin_portrait_dwarves_west_delvers_male_2 | gfx/leaders/zin/pools/dwarves_west_delvers_male_2.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |

### HAL Halia
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| HAL_zin_ruler | Moot-Headman Delen of Bennen | ruler | GFX_zin_portrait_men_ember_freeholds_male_1 | gfx/leaders/zin/pools/men_ember_freeholds_male_1.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_heir_halia | Maelen of Gelon | ruler | GFX_zin_portrait_men_ember_freeholds_male_6 | gfx/leaders/zin/pools/men_ember_freeholds_male_6.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_shared_ember_lands_almar | Almar the Grave-Husband | advisor | GFX_zin_portrait_men_ember_freeholds_male_7 | gfx/leaders/zin/pools/men_ember_freeholds_male_7.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_shared_ember_lands_almell | Almell of Mirodor | admiral | GFX_zin_portrait_men_ember_freeholds_male_5 | gfx/leaders/zin/pools/men_ember_freeholds_male_5.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_shared_ember_lands_barell | Barell the Innkeeper | advisor | GFX_zin_portrait_men_ember_freeholds_male_3 | gfx/leaders/zin/pools/men_ember_freeholds_male_3.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_shared_ember_lands_maelor | Maelor of Gelon, Master of the Salt-Pans | advisor | GFX_zin_portrait_men_ember_freeholds_male_2 | gfx/leaders/zin/pools/men_ember_freeholds_male_2.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_shared_ember_lands_noran | Noran of Dra | general | GFX_zin_portrait_men_ember_freeholds_male_4 | gfx/leaders/zin/pools/men_ember_freeholds_male_4.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |

### HEO Heodwa Lands
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| HEO_zin_ruler | King Ingmund of Nuatax | ruler | GFX_zin_portrait_men_free_crowns_north_male_4 | gfx/leaders/zin/pools/men_free_crowns_north_male_4.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_heir_heodwa_lands | King Torvald of Heodwa | ruler | GFX_zin_portrait_men_free_crowns_north_male_2 | gfx/leaders/zin/pools/men_free_crowns_north_male_2.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_heodwa_lands_agnmund | Agnmund of Agniy | advisor | GFX_zin_portrait_men_free_crowns_north_male_11 | gfx/leaders/zin/pools/men_free_crowns_north_male_11.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_heodwa_lands_agnolf | Agnolf of the Valleys | general | GFX_zin_portrait_men_free_crowns_north_male_1 | gfx/leaders/zin/pools/men_free_crowns_north_male_1.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_heodwa_lands_brannolf | Brannolf of Heodwa | general | GFX_zin_portrait_men_free_crowns_north_male_7 | gfx/leaders/zin/pools/men_free_crowns_north_male_7.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_heodwa_lands_eirolf | Eirolf the Gate-Friend | advisor | GFX_zin_portrait_men_free_crowns_north_male_6 | gfx/leaders/zin/pools/men_free_crowns_north_male_6.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_heodwa_lands_mulchy | Torgur of the Mulchy Lands | advisor | GFX_zin_portrait_men_free_crowns_north_male_5 | gfx/leaders/zin/pools/men_free_crowns_north_male_5.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |

### HER Herez
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_herez | Merin Ozer | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_herez | Havald Votar | advisor | - | - | D | no portrait block | - |
| zin_regional_herez_aldald | Aldald Belurin, Warden of Belurithon | advisor | GFX_zin_portrait_men_march_folk_male_6 | gfx/leaders/zin/pools/men_march_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_010.png (v4) | none accepted (needs a new portrait) |
| zin_regional_herez_aldan | Aldan Hezar | ruler | GFX_zin_portrait_men_march_folk_male_5 | gfx/leaders/zin/pools/men_march_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_009.png (v4) | none accepted (needs a new portrait) |
| zin_regional_herez_aldemor | Aldemor of the Dust Road | general | GFX_zin_portrait_men_march_folk_male_7 | gfx/leaders/zin/pools/men_march_folk_male_7.dds | B | source art/source/portraits/v4/v4_men_010.png (v4) | none accepted (needs a new portrait) |
| zin_regional_herez_garan | Garan Hezel, Captain of the Towers | general | GFX_zin_portrait_men_march_folk_male_4 | gfx/leaders/zin/pools/men_march_folk_male_4.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_regional_herez_sefmar | Sefmar Hugon, Steward of the March | advisor | GFX_zin_portrait_men_march_folk_male_2 | gfx/leaders/zin/pools/men_march_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_regional_herez_tolmec | Tolmec the Scout-Master | advisor | GFX_zin_portrait_men_march_folk_male_3 | gfx/leaders/zin/pools/men_march_folk_male_3.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |

### HIR Hirolon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_hirolon | Hela Korel | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_hirolon | Erowend Arenan | advisor | - | - | D | no portrait block | - |
| zin_regional_hiloron_belcor | Belcor Hilsen, Captain of the Herders | general | GFX_zin_portrait_men_hill_giants_male_2 | gfx/leaders/zin/pools/men_hill_giants_male_2.dds | B | source art/source/portraits/v4/v4_men_006.png (v4) | none accepted (needs a new portrait) |
| zin_regional_hiloron_harvan | Harvan of the Saddle | advisor | GFX_zin_portrait_men_hill_giants_male_1 | gfx/leaders/zin/pools/men_hill_giants_male_1.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |

### HLD Holdon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| HLD_zin_ruler | King Torvar Grindair | ruler | GFX_zin_portrait_men_ice_clans_male_3 | gfx/leaders/zin/pools/men_ice_clans_male_3.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_holdon_aldor | Aldor Haldson, Captain of the Channel Boats | admiral | GFX_zin_portrait_men_ice_clans_male_16 | gfx/leaders/zin/pools/men_ice_clans_male_16.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_holdon_esrak | Old Esrak | advisor | GFX_zin_portrait_men_ice_clans_male_11 | gfx/leaders/zin/pools/men_ice_clans_male_11.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_holdon_stenak | Stenak of the Spring Road | advisor | GFX_zin_portrait_men_ice_clans_male_5 | gfx/leaders/zin/pools/men_ice_clans_male_5.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_holdon_ulvaren | Ulvaren Grindair, Deputy of the Fair | ruler | GFX_zin_portrait_men_ice_clans_male_7 | gfx/leaders/zin/pools/men_ice_clans_male_7.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_holdon_ulvrak | Ulvrak of the Coast Levy | general | GFX_zin_portrait_men_ice_clans_male_6 | gfx/leaders/zin/pools/men_ice_clans_male_6.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_holdon_vaesdok | Vaesdok Hozenair, Reeve of the Fair | advisor | GFX_zin_portrait_men_ice_clans_male_4 | gfx/leaders/zin/pools/men_ice_clans_male_4.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |

### HLN Halenor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| HLN_zin_ruler | Wreck-Lord Sonaios of the Mondon | ruler | GFX_zin_portrait_men_chart_islanders_male_2 | gfx/leaders/zin/pools/men_chart_islanders_male_2.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_halenor | Tinios Rifai | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_halenor | Urai Sei | advisor | - | - | D | no portrait block | - |
| zin_regional_halenor_arai | Arai of the Mondon | ruler | GFX_zin_portrait_men_chart_islanders_male_1 | gfx/leaders/zin/pools/men_chart_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_regional_halenor_fires | Tinoras of the Shore-Fires | advisor | GFX_zin_portrait_men_chart_islanders_male_4 | gfx/leaders/zin/pools/men_chart_islanders_male_4.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_halenor_gull | Old Gull, Keeper of the Wreck-Right | other | GFX_zin_portrait_men_chart_islanders_male_3 | gfx/leaders/zin/pools/men_chart_islanders_male_3.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_halenor_rhea | Benios Stormwake, Captain of the Storm Fleet | other | GFX_zin_portrait_men_chart_islanders_male_10 | gfx/leaders/zin/pools/men_chart_islanders_male_10.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_regional_halenor_salvage | Aros of the Beaches | advisor | GFX_zin_portrait_men_chart_islanders_male_6 | gfx/leaders/zin/pools/men_chart_islanders_male_6.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_halenor_surla | Kilon of the Surla Islands | general | GFX_zin_portrait_men_chart_islanders_male_5 | gfx/leaders/zin/pools/men_chart_islanders_male_5.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |

### HNH Hunhun
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_hunhun | Darin Kirer | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_hunhun | Iline Kutis | advisor | - | - | D | no portrait block | - |
| zin_regional_hunhun_aldan | Aldan of the Barrows | advisor | GFX_zin_portrait_men_steppe_rider_male_4 | gfx/leaders/zin/pools/men_steppe_rider_male_4.dds | B | source art/source/portraits/v2/v2h_men_044.png (v2) | none accepted (needs a new portrait) |
| zin_regional_hunhun_aldec | Aldec Noloren of the Scouts | general | GFX_zin_portrait_men_steppe_rider_male_5 | gfx/leaders/zin/pools/men_steppe_rider_male_5.dds | B | source art/source/portraits/v4/v4_men_025.png (v4) | none accepted (needs a new portrait) |
| zin_regional_hunhun_alderic | Alderic of Noloreh | ruler | GFX_zin_portrait_men_steppe_rider_male_3 | gfx/leaders/zin/pools/men_steppe_rider_male_3.dds | B | source art/source/portraits/v2/v2h_men_044.png (v2) | none accepted (needs a new portrait) |
| zin_regional_hunhun_corlec | Corlec Hunar, Master of the Gathering | advisor | GFX_zin_portrait_men_steppe_rider_male_7 | gfx/leaders/zin/pools/men_steppe_rider_male_7.dds | B | source art/source/portraits/v4/v4_men_025.png (v4) | none accepted (needs a new portrait) |
| zin_regional_hunhun_havrin | Havrin the Long Rider | general | GFX_zin_portrait_men_steppe_rider_male_2 | gfx/leaders/zin/pools/men_steppe_rider_male_2.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |

### HOR Horidor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_horidor | Kolak Pellkak | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_horidor | Ulvek Vordaving | advisor | - | - | D | no portrait block | - |
| zin_heir_horidor | Kerdan Azling | ruler | GFX_zin_portrait_men_ice_clans_male_12 | gfx/leaders/zin/pools/men_ice_clans_male_12.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_regional_horidor_branim | Branim Torsdot, Collector of the Cairn-Due | advisor | GFX_zin_portrait_men_ice_clans_male_5 | gfx/leaders/zin/pools/men_ice_clans_male_5.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_regional_horidor_esrald | Esrald of the Gap | advisor | GFX_zin_portrait_men_ice_clans_male_3 | gfx/leaders/zin/pools/men_ice_clans_male_3.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_regional_horidor_maela | Alddok of the High Cairn | other | GFX_zin_portrait_men_ice_clans_male_6 | gfx/leaders/zin/pools/men_ice_clans_male_6.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_regional_horidor_tarvo | Old Stenim, Keeper of the Cairns | other | GFX_zin_portrait_men_ice_clans_male_2 | gfx/leaders/zin/pools/men_ice_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_regional_horidor_ulvan | Ulvan Azling, War-Leader of the Moot | general | GFX_zin_portrait_men_ice_clans_male_4 | gfx/leaders/zin/pools/men_ice_clans_male_4.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |

### HRN Hornan's Kos
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_hornans_kos_gorrur | Gorrur the Toll-Taker | advisor | GFX_zin_portrait_men_redbark_tribes_male_6 | gfx/leaders/zin/pools/men_redbark_tribes_male_6.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |
| zin_hornans_kos_iztarik | Iztarik of the Bear Clan | ruler | GFX_zin_portrait_men_redbark_tribes_male_1 | gfx/leaders/zin/pools/men_redbark_tribes_male_1.dds | B | source art/source/portraits/v2/v2h_men_036.png (v2) | none accepted (needs a new portrait) |
| zin_hornans_kos_mokoz | Mokoz of the Ravens | advisor | GFX_zin_portrait_men_redbark_tribes_male_5 | gfx/leaders/zin/pools/men_redbark_tribes_male_5.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |
| zin_hornans_kos_nekhoz | Nekhoz of the Wolves | general | GFX_zin_portrait_men_redbark_tribes_male_3 | gfx/leaders/zin/pools/men_redbark_tribes_male_3.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |
| zin_hornans_kos_tzegar | Tzegar of the Bears | general | GFX_zin_portrait_men_redbark_tribes_male_2 | gfx/leaders/zin/pools/men_redbark_tribes_male_2.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |
| zin_hornans_kos_tzikorez | Tzikorez, Reader of the Cords | advisor | GFX_zin_portrait_men_redbark_tribes_male_4 | gfx/leaders/zin/pools/men_redbark_tribes_male_4.dds | B | source art/source/portraits/v4/v4_men_021.png (v4) | none accepted (needs a new portrait) |

### HRR Herrodon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_herrodon | Siriiel Lozarael | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_herrodon | Lorn Ruanorin | advisor | - | - | D | no portrait block | - |

### HWN Howan
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| HWN_zin_ruler | Speaker Anui nau Tich | ruler | GFX_zin_portrait_men_southern_islanders_male_10 | gfx/leaders/zin/pools/men_southern_islanders_male_10.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_howan | Yono Yuyan | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_howan | Tikui Taoyui | advisor | - | - | D | no portrait block | - |
| zin_heir_howan | Tichyo nau Lamowan | ruler | GFX_zin_portrait_men_southern_islanders_male_1 | gfx/leaders/zin/pools/men_southern_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_regional_howan_far | Tikoan of the Far Islands | admiral | GFX_zin_portrait_men_southern_islanders_male_8 | gfx/leaders/zin/pools/men_southern_islanders_male_8.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_regional_howan_healer | Howi nau Lamowan, Healer of the House | advisor | GFX_zin_portrait_men_southern_islanders_male_13 | gfx/leaders/zin/pools/men_southern_islanders_male_13.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |
| zin_regional_howan_house | Howa nau Lamowan, Keeper of the House for the Shipwrecked | advisor | GFX_zin_portrait_men_southern_islanders_male_11 | gfx/leaders/zin/pools/men_southern_islanders_male_11.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_regional_howan_pearls | Anyo the Diver | advisor | GFX_zin_portrait_men_southern_islanders_male_12 | gfx/leaders/zin/pools/men_southern_islanders_male_12.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_regional_howan_terraces | Howo of the Terraces | general | GFX_zin_portrait_men_southern_islanders_male_9 | gfx/leaders/zin/pools/men_southern_islanders_male_9.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_regional_howan_water | Kean nau Tich, Keeper of the River Water | advisor | GFX_zin_portrait_men_southern_islanders_male_6 | gfx/leaders/zin/pools/men_southern_islanders_male_6.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_regional_howan_whales | Rumayo of Yowi-yoor | admiral | GFX_zin_portrait_men_southern_islanders_male_7 | gfx/leaders/zin/pools/men_southern_islanders_male_7.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |

### IFO Infous
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_infous_halald | Halald, Master of the Ropes | advisor | GFX_zin_portrait_men_vale_folk_male_3 | gfx/leaders/zin/pools/men_vale_folk_male_3.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_infous_hesvel | Hesvel the Horn-Warden | advisor | GFX_zin_portrait_men_vale_folk_male_6 | gfx/leaders/zin/pools/men_vale_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_infous_lodric | Lodric of the Rope-Teams | general | GFX_zin_portrait_men_vale_folk_male_2 | gfx/leaders/zin/pools/men_vale_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_infous_ostovan | Ostovan of the Foot | ruler | GFX_zin_portrait_men_vale_folk_male_5 | gfx/leaders/zin/pools/men_vale_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_infous_sefren | Sefren the Bell-Chaplain | advisor | GFX_zin_portrait_men_vale_folk_male_4 | gfx/leaders/zin/pools/men_vale_folk_male_4.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |

### IGA Igara
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_heir_igara | Rangel of Repgin | ruler | GFX_zin_portrait_sun_elves_sunhot_western_male_1 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_1.dds | B | source art/source/portraits/v2/v2_sun_elves_002.png (v2) | none accepted (needs a new portrait) |
| zin_igara_cranes | Yungi the Crane-Keeper | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_4 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_4.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_igara_guard | Sengan of the Shrine Guard | general | GFX_zin_portrait_sun_elves_sunhot_western_male_5 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_5.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_igara_levy | Elang of the Lake Levy | general | GFX_zin_portrait_men_sunhot_western_male_1 | gfx/leaders/zin/pools/men_sunhot_western_male_1.dds | B | source art/source/portraits/v2/v2h_men_045.png (v2) | none accepted (needs a new portrait) |
| zin_igara_petitions | Helin the Petition-Writer | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_3 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_3.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_igara_shrine | Elan of the Shallows | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_6 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_6.dds | B | source art/source/portraits/v3/v3_sun_elves_001.png (v3) | none accepted (needs a new portrait) |

### IHU Ihuy
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_ihuy_pilot | Pangi the Reef-Pilot | advisor | GFX_zin_portrait_men_sunhot_isles_male_1 | gfx/leaders/zin/pools/men_sunhot_isles_male_1.dds | B | source art/source/portraits/v2/v2h_men_045.png (v2) | none accepted (needs a new portrait) |

### KHO Khorvrath
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_khorvrath | Virith Nazaruum | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_khorvrath | Nazael Thazath | advisor | - | - | D | no portrait block | - |

### KIL Kilinti
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_kilinti | Fabine Ishar | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_kilinti | Lisan Dalan | advisor | - | - | D | no portrait block | - |
| zin_regional_kilinti_aalorum | Aalorum Darel, Master of the Fallen Wood | advisor | GFX_zin_portrait_men_kilinti_ents_male_3 | gfx/leaders/zin/pools/men_kilinti_ents_male_3.dds | B | source art/source/portraits/v4/v4_men_007.png (v4) | none accepted (needs a new portrait) |
| zin_regional_kilinti_garmon | Garmon Edsen of the Edge Bows | general | GFX_zin_portrait_men_kilinti_ents_male_2 | gfx/leaders/zin/pools/men_kilinti_ents_male_2.dds | B | source art/source/portraits/v2/v2h_men_024.png (v2) | none accepted (needs a new portrait) |
| zin_regional_kilinti_hamovan | Reeve Hamovan Selmon | advisor | GFX_zin_portrait_men_kilinti_ents_male_1 | gfx/leaders/zin/pools/men_kilinti_ents_male_1.dds | B | source art/source/portraits/v2/v2h_men_024.png (v2) | none accepted (needs a new portrait) |

### KIN Kingson
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_kingson | Oltette Ishar | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_kingson | Havren Loter | advisor | - | - | D | no portrait block | - |
| zin_regional_kingson_aldan | Aldan Arnel, Reader of the Accord | advisor | GFX_zin_portrait_men_vale_folk_male_8 | gfx/leaders/zin/pools/men_vale_folk_male_8.dds | B | source art/source/portraits/v4/v4_men_029.png (v4) | none accepted (needs a new portrait) |
| zin_regional_kingson_aldec | Aldec of the Vigil Fire | advisor | GFX_zin_portrait_men_vale_folk_male_7 | gfx/leaders/zin/pools/men_vale_folk_male_7.dds | B | source art/source/portraits/v4/v4_men_029.png (v4) | none accepted (needs a new portrait) |
| zin_regional_kingson_aldewen | Aldewen of the Upper Fort | ruler | GFX_zin_portrait_men_vale_folk_male_6 | gfx/leaders/zin/pools/men_vale_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_regional_kingson_darovan | Captain Darovan of the Western Forts | general | GFX_zin_portrait_men_vale_folk_male_4 | gfx/leaders/zin/pools/men_vale_folk_male_4.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_regional_kingson_halren | Halren Tolmar, Captain of the Pikes | general | GFX_zin_portrait_men_vale_folk_male_5 | gfx/leaders/zin/pools/men_vale_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_regional_kingson_havoric | Havoric Delmar, Keeper of the Bolt Stores | advisor | GFX_zin_portrait_men_vale_folk_male_3 | gfx/leaders/zin/pools/men_vale_folk_male_3.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_regional_kingson_tolven | Tolven Arcar, Master of the Toll-Books | advisor | GFX_zin_portrait_men_vale_folk_male_2 | gfx/leaders/zin/pools/men_vale_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |

### KLU Klungori Guard
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| KLU_zin_ruler | Captain Tavec Hungohar | ruler | GFX_zin_portrait_men_vale_folk_male_6 | gfx/leaders/zin/pools/men_vale_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_heir_klungori_guard | Aldric Toler | ruler | GFX_zin_portrait_men_vale_folk_male_3 | gfx/leaders/zin/pools/men_vale_folk_male_3.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_klungori_guard_aldald | Aldald Toran of the Escorts | general | GFX_zin_portrait_men_vale_folk_male_4 | gfx/leaders/zin/pools/men_vale_folk_male_4.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_klungori_guard_aldan | Aldan Hungar, Keeper of the Lamp | advisor | GFX_zin_portrait_men_vale_folk_male_2 | gfx/leaders/zin/pools/men_vale_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_047.png (v2) | none accepted (needs a new portrait) |
| zin_klungori_guard_sefric | Sefric Toler, Master of the Pilgrim Road | advisor | GFX_zin_portrait_men_vale_folk_male_7 | gfx/leaders/zin/pools/men_vale_folk_male_7.dds | B | source art/source/portraits/v4/v4_men_029.png (v4) | none accepted (needs a new portrait) |
| zin_klungori_guard_velmor | Velmor Dunmar, Warden of the Tunnels | advisor | GFX_zin_portrait_men_vale_folk_male_8 | gfx/leaders/zin/pools/men_vale_folk_male_8.dds | B | source art/source/portraits/v4/v4_men_029.png (v4) | none accepted (needs a new portrait) |

### KON Konori
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_konori | Eroric Voter | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_konori | Talette Daler | advisor | - | - | D | no portrait block | - |
| zin_regional_konori_corwen | Corwen of the Fords | general | GFX_zin_portrait_men_steppe_rider_male_7 | gfx/leaders/zin/pools/men_steppe_rider_male_7.dds | B | source art/source/portraits/v4/v4_men_025.png (v4) | none accepted (needs a new portrait) |
| zin_regional_konori_garwic | Garwic Sventen, Rider-Captain of the Hundreds | general | GFX_zin_portrait_men_steppe_rider_male_4 | gfx/leaders/zin/pools/men_steppe_rider_male_4.dds | B | source art/source/portraits/v2/v2h_men_044.png (v2) | none accepted (needs a new portrait) |
| zin_regional_konori_halbec | Halbec Ronar, Master of the Remounts | advisor | GFX_zin_portrait_men_steppe_rider_male_3 | gfx/leaders/zin/pools/men_steppe_rider_male_3.dds | B | source art/source/portraits/v2/v2h_men_044.png (v2) | none accepted (needs a new portrait) |
| zin_regional_konori_tanric | Tanric Arrovar | ruler | GFX_zin_portrait_men_steppe_rider_male_5 | gfx/leaders/zin/pools/men_steppe_rider_male_5.dds | B | source art/source/portraits/v4/v4_men_025.png (v4) | none accepted (needs a new portrait) |
| zin_regional_konori_tanvel | Tanvel Hunsen, Head of the First Hundred | advisor | GFX_zin_portrait_men_steppe_rider_male_2 | gfx/leaders/zin/pools/men_steppe_rider_male_2.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |

### KRA Kradlon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| KRA_zin_ruler | First Guildsman Brannic Tanuow | ruler | GFX_zin_portrait_men_western_guilds_male_4 | gfx/leaders/zin/pools/men_western_guilds_male_4.dds | B | source art/source/portraits/v2/v2h_men_051.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_kradlon | Datwyn Rookith | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_kradlon | Cadiech Stennith | advisor | - | - | D | no portrait block | - |
| zin_heir_kradlon | Kelnic Tanuow | ruler | GFX_zin_portrait_men_western_guilds_male_1 | gfx/leaders/zin/pools/men_western_guilds_male_1.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |
| zin_regional_kradlon_bram | Stennow of the Wagon-Forts | other | GFX_zin_portrait_men_western_guilds_male_7 | gfx/leaders/zin/pools/men_western_guilds_male_7.dds | B | source art/source/portraits/v4/v4_men_032.png (v4) | none accepted (needs a new portrait) |
| zin_regional_kradlon_branow | Branow of Bolbin | admiral | GFX_zin_portrait_men_western_guilds_male_3 | gfx/leaders/zin/pools/men_western_guilds_male_3.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |
| zin_regional_kradlon_hesta | Forge-Master Branlic Kelnow | other | GFX_zin_portrait_men_western_guilds_male_2 | gfx/leaders/zin/pools/men_western_guilds_male_2.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |
| zin_regional_kradlon_shore | Thane Ruarow of the Ronbo Shore | advisor | GFX_zin_portrait_men_western_guilds_male_6 | gfx/leaders/zin/pools/men_western_guilds_male_6.dds | B | source art/source/portraits/v3/v3_men_003.png (v3) | none accepted (needs a new portrait) |
| zin_regional_kradlon_tariff | Dyfnow the Tariff-Reckoner | advisor | GFX_zin_portrait_men_western_guilds_male_5 | gfx/leaders/zin/pools/men_western_guilds_male_5.dds | B | source art/source/portraits/v2/v2h_men_051.png (v2) | none accepted (needs a new portrait) |

### KRS Kersian
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| KRS_zin_ruler | Lantern-Warden Alerh Kersides | ruler | GFX_zin_portrait_men_lake_road_cities_male_6 | gfx/leaders/zin/pools/men_lake_road_cities_male_6.dds | B | source art/source/portraits/v3/v3_men_002.png (v3) | none accepted (needs a new portrait) |
| zin_heir_kersian | Velmeus Kersides | ruler | GFX_zin_portrait_men_lake_road_cities_male_4 | gfx/leaders/zin/pools/men_lake_road_cities_male_4.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_kersian_cistern | Alerheus of the Cistern | advisor | GFX_zin_portrait_men_lake_road_cities_male_7 | gfx/leaders/zin/pools/men_lake_road_cities_male_7.dds | B | source art/source/portraits/v4/v4_men_008.png (v4) | none accepted (needs a new portrait) |
| zin_kersian_guilds | Blosis Vikias, Master of the Guilds | advisor | GFX_zin_portrait_men_lake_road_cities_male_1 | gfx/leaders/zin/pools/men_lake_road_cities_male_1.dds | B | source art/source/portraits/v2/v2h_men_026.png (v2) | none accepted (needs a new portrait) |
| zin_kersian_lanterns | Alerhios of the Lantern-Wardens | general | GFX_zin_portrait_men_lake_road_cities_male_5 | gfx/leaders/zin/pools/men_lake_road_cities_male_5.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_kersian_parim | Velmec Parel of the Aenoran Families | advisor | GFX_zin_portrait_men_lake_road_cities_male_2 | gfx/leaders/zin/pools/men_lake_road_cities_male_2.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_kersian_walls | Captain Furanoth of the Walls | general | GFX_zin_portrait_men_lake_road_cities_male_3 | gfx/leaders/zin/pools/men_lake_road_cities_male_3.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |

### KUN Kunhrim
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| KUN_zin_ruler | Stulmar of the Kramast, Lord of the Deep Hall | ruler | GFX_zin_portrait_dwarves_wall_delvers_male_1 | gfx/leaders/zin/pools/dwarves_wall_delvers_male_1.dds | B | source art/source/portraits/v2/v2_dwarves_002.png (v2) | none accepted (needs a new portrait) |
| zin_heir_kunhrim | Hrunmar of the Hrunord | ruler | GFX_zin_portrait_dwarves_wall_delvers_male_6 | gfx/leaders/zin/pools/dwarves_wall_delvers_male_6.dds | B | source art/source/portraits/v4/v4_dwarves_002.png (v4) | none accepted (needs a new portrait) |
| zin_kunhrim_balkek | Balkek of the Hrunord, Master of the Forge | advisor | GFX_zin_portrait_dwarves_wall_delvers_male_7 | gfx/leaders/zin/pools/dwarves_wall_delvers_male_7.dds | B | source art/source/portraits/v4/v4_dwarves_002.png (v4) | none accepted (needs a new portrait) |
| zin_kunhrim_bromek | Bromek of the Dolmerm, Elder of the Clans | advisor | GFX_zin_portrait_dwarves_wall_delvers_male_2 | gfx/leaders/zin/pools/dwarves_wall_delvers_male_2.dds | B | source art/source/portraits/v2/v2_dwarves_002.png (v2) | none accepted (needs a new portrait) |
| zin_kunhrim_dekkas | Dekkas of the Hrunord | general | GFX_zin_portrait_dwarves_wall_delvers_male_5 | gfx/leaders/zin/pools/dwarves_wall_delvers_male_5.dds | B | source art/source/portraits/v4/v4_dwarves_002.png (v4) | none accepted (needs a new portrait) |
| zin_kunhrim_gratas | Gratas of the Kramast | general | GFX_zin_portrait_dwarves_wall_delvers_male_4 | gfx/leaders/zin/pools/dwarves_wall_delvers_male_4.dds | B | source art/source/portraits/v4/v4_dwarves_002.png (v4) | none accepted (needs a new portrait) |
| zin_kunhrim_hekkorn | Hekkorn of the Kramast, Warden of the Gate | advisor | GFX_zin_portrait_dwarves_wall_delvers_male_3 | gfx/leaders/zin/pools/dwarves_wall_delvers_male_3.dds | B | source art/source/portraits/v2/v2_dwarves_002.png (v2) | none accepted (needs a new portrait) |

### KVI Kvittumm
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| KVI_zin_ruler | Moot-Chief Haldar Grinson | ruler | GFX_zin_portrait_men_reindeer_clans_male_1 | gfx/leaders/zin/pools/men_reindeer_clans_male_1.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |
| zin_heir_kvittumm | Haldsten Grinson | ruler | GFX_zin_portrait_men_reindeer_clans_male_5 | gfx/leaders/zin/pools/men_reindeer_clans_male_5.dds | B | source art/source/portraits/v4/v4_men_022.png (v4) | none accepted (needs a new portrait) |
| zin_kvittumm_alddok | Alddok the Toll-Bearer | advisor | GFX_zin_portrait_men_reindeer_clans_male_6 | gfx/leaders/zin/pools/men_reindeer_clans_male_6.dds | B | source art/source/portraits/v4/v4_men_022.png (v4) | none accepted (needs a new portrait) |
| zin_kvittumm_branak | Branak of the Herd-Riders | general | GFX_zin_portrait_men_reindeer_clans_male_8 | gfx/leaders/zin/pools/men_reindeer_clans_male_8.dds | B | source art/source/portraits/v4/v4_men_023.png (v4) | none accepted (needs a new portrait) |
| zin_kvittumm_esrak | Esrak of the Moot-Fire | advisor | GFX_zin_portrait_men_reindeer_clans_male_7 | gfx/leaders/zin/pools/men_reindeer_clans_male_7.dds | B | source art/source/portraits/v4/v4_men_023.png (v4) | none accepted (needs a new portrait) |
| zin_kvittumm_esrek | Esrek Haldsson, Keeper of the Herd-Tally | advisor | GFX_zin_portrait_men_reindeer_clans_male_2 | gfx/leaders/zin/pools/men_reindeer_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |
| zin_kvittumm_kolbrand | Old Kolbrand | advisor | GFX_zin_portrait_men_reindeer_clans_male_3 | gfx/leaders/zin/pools/men_reindeer_clans_male_3.dds | B | source art/source/portraits/v3/v3_men_002.png (v3) | none accepted (needs a new portrait) |
| zin_kvittumm_torkal | Torkal Grinson, Warden of the Foothills | general | GFX_zin_portrait_men_reindeer_clans_male_4 | gfx/leaders/zin/pools/men_reindeer_clans_male_4.dds | B | source art/source/portraits/v4/v4_men_022.png (v4) | none accepted (needs a new portrait) |

### KVT Kvitloch
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| KVT_zin_ruler | Vaesan of the Sledge | ruler | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |

### LAB Lambin
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| LAB_zin_ruler | Lord Cadric of the Granaries | ruler | GFX_zin_portrait_men_gunwyn_clans_male_10 | gfx/leaders/zin/pools/men_gunwyn_clans_male_10.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_lambin | Datow Seneddow | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_lambin | Ilurwyn Coldwyn | advisor | - | - | D | no portrait block | - |
| zin_regional_lambin_branlic | Branlic of the Granaries | ruler | GFX_zin_portrait_men_gunwyn_clans_male_3 | gfx/leaders/zin/pools/men_gunwyn_clans_male_3.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_regional_lambin_branow | Branow of the Neutral Ground | advisor | GFX_zin_portrait_men_gunwyn_clans_male_4 | gfx/leaders/zin/pools/men_gunwyn_clans_male_4.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_regional_lambin_essa | Branwyn of the Downs | other | GFX_zin_portrait_men_gunwyn_clans_male_5 | gfx/leaders/zin/pools/men_gunwyn_clans_male_5.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_regional_lambin_gwerin | Gwerin of Faennon | general | GFX_zin_portrait_men_gunwyn_clans_male_2 | gfx/leaders/zin/pools/men_gunwyn_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_regional_lambin_orrin | Ruaran the Grain-Reeve | other | GFX_zin_portrait_men_gunwyn_clans_male_11 | gfx/leaders/zin/pools/men_gunwyn_clans_male_11.dds | B | source art/source/portraits/v4/v4_men_006.png (v4) | none accepted (needs a new portrait) |

### LBH Lebsahia
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| LBH_zin_ruler | Kereus of the Mooring-Post | ruler | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_lbh_blosios | Blosios of the Quay Companies | general | GFX_zin_portrait_men_quay_folk_male_6 | gfx/leaders/zin/pools/men_quay_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_019.png (v4) | none accepted (needs a new portrait) |
| zin_lbh_furanan | Furanan of the Quay-Houses | ruler | GFX_zin_portrait_men_quay_folk_male_1 | gfx/leaders/zin/pools/men_quay_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_035.png (v2) | none accepted (needs a new portrait) |
| zin_lbh_morodis | Morodis, Keeper of the Quay Ledger | advisor | GFX_zin_portrait_men_quay_folk_male_2 | gfx/leaders/zin/pools/men_quay_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_036.png (v2) | none accepted (needs a new portrait) |
| zin_lbh_ocell | Ocell of the League Boats | admiral | GFX_zin_portrait_men_quay_folk_male_5 | gfx/leaders/zin/pools/men_quay_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_019.png (v4) | none accepted (needs a new portrait) |
| zin_lbh_rhanot | Rhanot of the Tides | advisor | GFX_zin_portrait_men_quay_folk_male_3 | gfx/leaders/zin/pools/men_quay_folk_male_3.dds | B | source art/source/portraits/v4/v4_men_018.png (v4) | none accepted (needs a new portrait) |
| zin_lbh_tharon | Tharon, Master of the League Ships | advisor | GFX_zin_portrait_men_quay_folk_male_4 | gfx/leaders/zin/pools/men_quay_folk_male_4.dds | B | source art/source/portraits/v4/v4_men_018.png (v4) | none accepted (needs a new portrait) |

### LCC Lccimio
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_lccimio | Luseth Lozarion | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_lccimio | Lornean Ruthael | advisor | - | - | D | no portrait block | - |

### LEN The Lens
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| LEN_zin_ruler | Keeper Aros | ruler | GFX_zin_portrait_men_chart_islanders_male_7 | gfx/leaders/zin/pools/men_chart_islanders_male_7.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_heir_the_lens | Arnaros of the North Tower | ruler | GFX_zin_portrait_men_chart_islanders_male_12 | gfx/leaders/zin/pools/men_chart_islanders_male_12.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_the_lens_dues | Arnai of the Lamp-Dues | advisor | GFX_zin_portrait_men_chart_islanders_male_9 | gfx/leaders/zin/pools/men_chart_islanders_male_9.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_the_lens_glass | Arai of the Glass-House | advisor | GFX_zin_portrait_men_chart_islanders_male_8 | gfx/leaders/zin/pools/men_chart_islanders_male_8.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_the_lens_isle | Tinuros of Lighon | general | GFX_zin_portrait_men_chart_islanders_male_11 | gfx/leaders/zin/pools/men_chart_islanders_male_11.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_the_lens_tender | Daai of the Tender Boats | admiral | GFX_zin_portrait_men_chart_islanders_male_13 | gfx/leaders/zin/pools/men_chart_islanders_male_13.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_the_lens_towers | Lunos of the Outer Tower | advisor | GFX_zin_portrait_men_chart_islanders_male_10 | gfx/leaders/zin/pools/men_chart_islanders_male_10.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |

### LER Lerendor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_lerendor | Ferlik Rasvik | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_lerendor | Ragin Brannov | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_lerendor | Ferlek Relendur | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_lerendor | Runyan Branndal | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_lerendor | Ingin Mosvik | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_lerendor | Valdmund Meelur | advisor | - | - | D | no portrait block | - |

### LIG The Lands of Light
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_the_lands_of_light | Tangili of Yenang | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_the_lands_of_light | Senang of Ornini | advisor | - | - | D | no portrait block | - |

### LIO Liotus
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_liotus_kelothis | Kelothis the Reeve | advisor | GFX_zin_portrait_men_river_kings_male_4 | gfx/leaders/zin/pools/men_river_kings_male_4.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_liotus_mekion | Prince Mekion Athisides | ruler | GFX_zin_portrait_men_river_kings_male_5 | gfx/leaders/zin/pools/men_river_kings_male_5.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_liotus_ochreon | Ochreon of the High Holds | general | GFX_zin_portrait_men_river_kings_male_1 | gfx/leaders/zin/pools/men_river_kings_male_1.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |
| zin_liotus_ostheon | Ostheon of the Records | advisor | GFX_zin_portrait_men_river_kings_male_3 | gfx/leaders/zin/pools/men_river_kings_male_3.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_liotus_thekion | Thekion of the First Staff | advisor | GFX_zin_portrait_men_river_kings_male_2 | gfx/leaders/zin/pools/men_river_kings_male_2.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |

### LUT Luthuus
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_luthuus_imaeon | Imaeon of the Edge | general | GFX_zin_portrait_men_river_kings_male_7 | gfx/leaders/zin/pools/men_river_kings_male_7.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |
| zin_luthuus_lebrion | Lebrion of the Canals | general | GFX_zin_portrait_men_river_kings_male_6 | gfx/leaders/zin/pools/men_river_kings_male_6.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |
| zin_luthuus_oresion | Prince Oresion Biriades | ruler | GFX_zin_portrait_men_river_kings_male_5 | gfx/leaders/zin/pools/men_river_kings_male_5.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |

### LUV Luv-zhise
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| LUV_zin_ruler | Quay-Master Ocellan Furanides | ruler | GFX_zin_portrait_men_quay_folk_male_1 | gfx/leaders/zin/pools/men_quay_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_035.png (v2) | none accepted (needs a new portrait) |
| zin_heir_luv_zhise | Thalides Moiros | ruler | GFX_zin_portrait_men_quay_folk_male_4 | gfx/leaders/zin/pools/men_quay_folk_male_4.dds | B | source art/source/portraits/v4/v4_men_018.png (v4) | none accepted (needs a new portrait) |
| zin_luv_zhise_alerh | Alerh Moiros of the Lake Litany | advisor | GFX_zin_portrait_men_quay_folk_male_5 | gfx/leaders/zin/pools/men_quay_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_019.png (v4) | none accepted (needs a new portrait) |
| zin_luv_zhise_alerheus | Alerheus Thalos of the Quay Galleys | admiral | GFX_zin_portrait_men_quay_folk_male_6 | gfx/leaders/zin/pools/men_quay_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_019.png (v4) | none accepted (needs a new portrait) |
| zin_luv_zhise_kersan | Kersan Aleides, Master of the Ferries | advisor | GFX_zin_portrait_men_quay_folk_male_2 | gfx/leaders/zin/pools/men_quay_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_036.png (v2) | none accepted (needs a new portrait) |
| zin_luv_zhise_ocelleus | Ocelleus Kalides of the Ferry-Guard | general | GFX_zin_portrait_men_quay_folk_male_3 | gfx/leaders/zin/pools/men_quay_folk_male_3.dds | B | source art/source/portraits/v4/v4_men_018.png (v4) | none accepted (needs a new portrait) |

### MAG Magical Forest
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_magical_forest | Aenwawen Laethion | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_magical_forest | Tav Koriion | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_magical_forest | Tav Nyelael | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_magical_forest | Taviana Kaeriel | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_magical_forest | Dorniel Mishorin | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_magical_forest | Velawen Lustion | advisor | - | - | D | no portrait block | - |
| zin_golbran | Golbran | other | GFX_zin_portrait_zin_golbran | gfx/leaders/zin/lore/zin_golbran.dds | B | source art/source/design_refs/golbran_v6_b.png (design_ref) | none found |
| zin_varner | Varner | other | GFX_zin_portrait_zin_varner | gfx/leaders/zin/lore/zin_varner.dds | B | source art/source/design_refs/varner_a.png (design_ref) | none found |

### MIA Mina
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| MIA_zin_ruler | King Valdik Korn | ruler | GFX_zin_portrait_men_free_crowns_north_male_8 | gfx/leaders/zin/pools/men_free_crowns_north_male_8.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_mina | Valdek Maelisvik | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_mina | Runyan Relendvik | advisor | - | - | D | no portrait block | - |
| zin_regional_mina_agnmund | Prince Agnmund | ruler | GFX_zin_portrait_men_free_crowns_north_male_3 | gfx/leaders/zin/pools/men_free_crowns_north_male_3.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mina_kolm | Smelt-Master Eirvald Kolmur | advisor | GFX_zin_portrait_men_free_crowns_north_male_9 | gfx/leaders/zin/pools/men_free_crowns_north_male_9.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mina_marsh | Delve-Reeve Agnek Mardal | advisor | GFX_zin_portrait_men_free_crowns_north_male_5 | gfx/leaders/zin/pools/men_free_crowns_north_male_5.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mina_ruud | Old Warden Ragnur | advisor | GFX_zin_portrait_men_free_crowns_north_male_10 | gfx/leaders/zin/pools/men_free_crowns_north_male_10.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mina_thowson | Sigmur of Thowson | general | GFX_zin_portrait_men_free_crowns_north_male_11 | gfx/leaders/zin/pools/men_free_crowns_north_male_11.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mina_varn | Captain Agnolf Varnik | general | GFX_zin_portrait_men_free_crowns_north_male_6 | gfx/leaders/zin/pools/men_free_crowns_north_male_6.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |

### MIE Miaed
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| MIE_zin_ruler | Lord Tharian of Erdozan | ruler | GFX_zin_portrait_men_miaed_pass_lords_male_1 | gfx/leaders/zin/pools/men_miaed_pass_lords_male_1.dds | B | source art/source/portraits/v2/v2h_men_031.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_miaed | Rhais Athis | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_miaed | Blosis Mekides | advisor | - | - | D | no portrait block | - |
| zin_regional_miaed_camels | Alerhan of the Camel Guard | general | GFX_zin_portrait_men_miaed_pass_lords_male_7 | gfx/leaders/zin/pools/men_miaed_pass_lords_male_7.dds | B | source art/source/portraits/v4/v4_men_012.png (v4) | none accepted (needs a new portrait) |
| zin_regional_miaed_dwarae | Captain Ernoth of Dwarae | general | GFX_zin_portrait_men_miaed_pass_lords_male_4 | gfx/leaders/zin/pools/men_miaed_pass_lords_male_4.dds | B | source art/source/portraits/v4/v4_men_011.png (v4) | none accepted (needs a new portrait) |
| zin_regional_miaed_esiuroth | Esiuroth of the Upper Gorge | ruler | GFX_zin_portrait_men_miaed_pass_lords_male_5 | gfx/leaders/zin/pools/men_miaed_pass_lords_male_5.dds | B | source art/source/portraits/v4/v4_men_012.png (v4) | none accepted (needs a new portrait) |
| zin_regional_miaed_fires | Alerh of the Pass Fires | advisor | GFX_zin_portrait_men_miaed_pass_lords_male_6 | gfx/leaders/zin/pools/men_miaed_pass_lords_male_6.dds | B | source art/source/portraits/v4/v4_men_012.png (v4) | none accepted (needs a new portrait) |
| zin_regional_miaed_lebia | Obmis of Lebia | advisor | GFX_zin_portrait_men_miaed_pass_lords_male_3 | gfx/leaders/zin/pools/men_miaed_pass_lords_male_3.dds | B | source art/source/portraits/v2/v2h_men_032.png (v2) | none accepted (needs a new portrait) |
| zin_regional_miaed_tolls | Morodion, Master of the Tolls | advisor | GFX_zin_portrait_men_miaed_pass_lords_male_2 | gfx/leaders/zin/pools/men_miaed_pass_lords_male_2.dds | B | source art/source/portraits/v2/v2h_men_031.png (v2) | none accepted (needs a new portrait) |

### MIR Mirolon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_mirolon | Sathath Khorael | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_mirolon | Zeru Zhorel | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_mirolon | Moruum Khorael | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_mirolon | Zerael Nazarek | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_mirolon | Velarel Khoruum | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_mirolon | Nazarath Khiravath | advisor | - | - | D | no portrait block | - |
| zin_mirolon_almon | Captain Ranic Varrow | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_mirolon_hadric | Scout-Master Hadric Thorne | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_mirolon_maeric | High Warden Maeric | other | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |

### MLK Melkgard
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_melkgard | Essenak Azl | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_melkgard | Essavid Tolvak | advisor | - | - | D | no portrait block | - |
| zin_heir_melkgard | Ulvran of the Third Fort | ruler | GFX_zin_portrait_men_melkgard_warlords_male_5 | gfx/leaders/zin/pools/men_melkgard_warlords_male_5.dds | B | source art/source/portraits/v4/v4_men_011.png (v4) | none accepted (needs a new portrait) |
| zin_regional_isengard_alddok | Alddok of the Ninth Fort | other | GFX_zin_portrait_men_melkgard_warlords_male_7 | gfx/leaders/zin/pools/men_melkgard_warlords_male_7.dds | B | source art/source/portraits/v4/v4_men_011.png (v4) | none accepted (needs a new portrait) |
| zin_regional_isengard_brandok | Brandok of the Seventh Fort | advisor | GFX_zin_portrait_men_melkgard_warlords_male_3 | gfx/leaders/zin/pools/men_melkgard_warlords_male_3.dds | B | source art/source/portraits/v4/v4_men_010.png (v4) | none accepted (needs a new portrait) |
| zin_regional_isengard_ulvdok | Ulvdok the Storm-Speaker | advisor | GFX_zin_portrait_men_melkgard_warlords_male_2 | gfx/leaders/zin/pools/men_melkgard_warlords_male_2.dds | B | source art/source/portraits/v2/v2h_men_031.png (v2) | none accepted (needs a new portrait) |
| zin_regional_isengard_veska | Esrak the Gift-Giver | other | GFX_zin_portrait_men_melkgard_warlords_male_6 | gfx/leaders/zin/pools/men_melkgard_warlords_male_6.dds | B | source art/source/portraits/v4/v4_men_011.png (v4) | none accepted (needs a new portrait) |
| zin_regional_isengard_zordek | Zordek of the Iron Hall | general | GFX_zin_portrait_men_melkgard_warlords_male_4 | gfx/leaders/zin/pools/men_melkgard_warlords_male_4.dds | B | source art/source/portraits/v4/v4_men_010.png (v4) | none accepted (needs a new portrait) |

### MOA Mora
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| MOA_zin_ruler | Speaker Alerh of Eraver | ruler | GFX_zin_portrait_men_lake_road_cities_male_4 | gfx/leaders/zin/pools/men_lake_road_cities_male_4.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_mora | Alerheus Mios | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_mora | Alerhon Atsides | advisor | - | - | D | no portrait block | - |
| zin_heir_mora | Ernoeus of Gonnois | ruler | GFX_zin_portrait_men_lake_road_cities_male_2 | gfx/leaders/zin/pools/men_lake_road_cities_male_2.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mora_boats | Furaneus of the Fisheries | admiral | GFX_zin_portrait_men_lake_road_cities_male_7 | gfx/leaders/zin/pools/men_lake_road_cities_male_7.dds | B | source art/source/portraits/v4/v4_men_008.png (v4) | none accepted (needs a new portrait) |
| zin_regional_mora_granary | Alerhan of the Granaries | advisor | GFX_zin_portrait_men_lake_road_cities_male_5 | gfx/leaders/zin/pools/men_lake_road_cities_male_5.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mora_militia | Alerhios of the Town Militia | general | GFX_zin_portrait_men_lake_road_cities_male_3 | gfx/leaders/zin/pools/men_lake_road_cities_male_3.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_regional_mora_steam | Ernoios of the Salt Pans | advisor | GFX_zin_portrait_men_lake_road_cities_male_6 | gfx/leaders/zin/pools/men_lake_road_cities_male_6.dds | B | source art/source/portraits/v3/v3_men_002.png (v3) | none accepted (needs a new portrait) |
| zin_regional_mora_towns | Alerheus of Gonnois | advisor | GFX_zin_portrait_men_lake_road_cities_male_1 | gfx/leaders/zin/pools/men_lake_road_cities_male_1.dds | B | source art/source/portraits/v2/v2h_men_026.png (v2) | none accepted (needs a new portrait) |

### MOO Molot
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| MOO_zin_ruler | Margrave Valdur Ostvar | ruler | GFX_zin_portrait_men_free_crowns_north_male_1 | gfx/leaders/zin/pools/men_free_crowns_north_male_1.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_molot | Eirmund Ostvvik | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_molot | Astrda Fargurov | advisor | - | - | D | no portrait block | - |
| zin_regional_molot_agnek | Agnek Ostvar, Commander of the Third Fort | ruler | GFX_zin_portrait_men_free_crowns_north_male_6 | gfx/leaders/zin/pools/men_free_crowns_north_male_6.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_regional_molot_agnolf | Agnolf of Knorvik | admiral | GFX_zin_portrait_men_free_crowns_north_male_5 | gfx/leaders/zin/pools/men_free_crowns_north_male_5.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_regional_molot_krell | Quartermaster Gunnik Krelson | advisor | GFX_zin_portrait_men_free_crowns_north_male_3 | gfx/leaders/zin/pools/men_free_crowns_north_male_3.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_regional_molot_sobel | Castellan Ulvmund Kvaldur | advisor | GFX_zin_portrait_men_free_crowns_north_male_2 | gfx/leaders/zin/pools/men_free_crowns_north_male_2.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_regional_molot_vint | Captain Harrik Vintur | general | GFX_zin_portrait_men_free_crowns_north_male_4 | gfx/leaders/zin/pools/men_free_crowns_north_male_4.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_regional_molot_wend | Herald Agnur Vendur | advisor | GFX_zin_portrait_men_free_crowns_north_male_7 | gfx/leaders/zin/pools/men_free_crowns_north_male_7.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |

### MOS Mostok
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| MOS_zin_ruler | First Weigher Milio Crovo | ruler | GFX_zin_portrait_men_caravan_princes_male_3 | gfx/leaders/zin/pools/men_caravan_princes_male_3.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_heir_mostok | Tablio Crovo | ruler | GFX_zin_portrait_men_caravan_princes_male_6 | gfx/leaders/zin/pools/men_caravan_princes_male_6.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_mostok_envoys | Plerano Tablia, Keeper of the Envoys' House | advisor | GFX_zin_portrait_men_caravan_princes_male_4 | gfx/leaders/zin/pools/men_caravan_princes_male_4.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_mostok_guard | Captain Tabino Belano of the Scale Guard | general | GFX_zin_portrait_men_caravan_princes_male_5 | gfx/leaders/zin/pools/men_caravan_princes_male_5.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_mostok_inns | Arcar Cerio, Master of the Caravanserai | advisor | GFX_zin_portrait_men_caravan_princes_male_7 | gfx/leaders/zin/pools/men_caravan_princes_male_7.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_mostok_roads | Arcio of the Four Roads | general | GFX_zin_portrait_men_caravan_princes_male_9 | gfx/leaders/zin/pools/men_caravan_princes_male_9.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_mostok_scale | Weigher Arcino Fundia | advisor | GFX_zin_portrait_men_caravan_princes_male_8 | gfx/leaders/zin/pools/men_caravan_princes_male_8.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |

### NAA Naamis
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| NAA_zin_ruler | Queen Shinah bat Alodar | ruler | GFX_zin_portrait_men_naamis_sea_crown_female_1 | gfx/leaders/zin/pools/men_naamis_sea_crown_female_1.dds | B | source art/source/portraits/v2/v2h_men_033.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_naamis | Furanis Plutis | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_naamis | Tharios Rhuhides | advisor | - | - | D | no portrait block | - |
| zin_regional_gondolin_alod | Alod ben Shinah | ruler | GFX_zin_portrait_men_naamis_sea_crown_male_5 | gfx/leaders/zin/pools/men_naamis_sea_crown_male_5.dds | B | source art/source/portraits/v4/v4_men_015.png (v4) | none accepted (needs a new portrait) |
| zin_regional_gondolin_captain | Sea-Captain Tamir ben Zarud | admiral | GFX_zin_portrait_men_naamis_sea_crown_male_3 | gfx/leaders/zin/pools/men_naamis_sea_crown_male_3.dds | B | source art/source/portraits/v4/v4_men_014.png (v4) | none accepted (needs a new portrait) |
| zin_regional_gondolin_charts | Alodim ben Melek of the Northern Charts | advisor | GFX_zin_portrait_men_naamis_sea_crown_male_6 | gfx/leaders/zin/pools/men_naamis_sea_crown_male_6.dds | B | source art/source/portraits/v4/v4_men_015.png (v4) | none accepted (needs a new portrait) |
| zin_regional_gondolin_harbour | Yaqir the Harbour-Master | advisor | GFX_zin_portrait_men_naamis_sea_crown_male_2 | gfx/leaders/zin/pools/men_naamis_sea_crown_male_2.dds | B | source art/source/portraits/v2/v2h_men_033.png (v2) | none accepted (needs a new portrait) |
| zin_regional_gondolin_riders | Yakam ben Zahud of the Coast Riders | general | GFX_zin_portrait_men_naamis_sea_crown_male_4 | gfx/leaders/zin/pools/men_naamis_sea_crown_male_4.dds | B | source art/source/portraits/v4/v4_men_015.png (v4) | none accepted (needs a new portrait) |
| zin_regional_gondolin_shipmasters | Zahar ben Tamir, Speaker of the Ship-Masters | advisor | GFX_zin_portrait_men_naamis_sea_crown_male_1 | gfx/leaders/zin/pools/men_naamis_sea_crown_male_1.dds | B | source art/source/portraits/v2/v2h_men_033.png (v2) | none accepted (needs a new portrait) |

### NAN Nan
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| NAN_zin_ruler | Almon the Small | ruler | GFX_zin_portrait_men_ember_freeholds_male_5 | gfx/leaders/zin/pools/men_ember_freeholds_male_5.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_nan | Nazarvath Virarel | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_nan | Zeruum Zhorek | advisor | - | - | D | no portrait block | - |
| zin_regional_nan_almar | Almar of the Charts | advisor | GFX_zin_portrait_men_ember_freeholds_male_4 | gfx/leaders/zin/pools/men_ember_freeholds_male_4.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nan_barol | Barol the Hill-Speaker | advisor | GFX_zin_portrait_men_ember_freeholds_male_6 | gfx/leaders/zin/pools/men_ember_freeholds_male_6.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nan_delar | Delar of the Storm-Pilots | admiral | GFX_zin_portrait_men_ember_freeholds_male_1 | gfx/leaders/zin/pools/men_ember_freeholds_male_1.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nan_ferell | Ferell of the Hill Clans | ruler | GFX_zin_portrait_men_ember_freeholds_male_3 | gfx/leaders/zin/pools/men_ember_freeholds_male_3.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nan_venic | Venic the Toll-Envoy | advisor | GFX_zin_portrait_men_ember_freeholds_male_7 | gfx/leaders/zin/pools/men_ember_freeholds_male_7.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_regional_nan_venor | Venor of the Larorun Fort | general | GFX_zin_portrait_men_ember_freeholds_male_2 | gfx/leaders/zin/pools/men_ember_freeholds_male_2.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |

### NAR Nara
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| NAR_zin_ruler | Elder Panui nau Ancha | ruler | GFX_zin_portrait_men_southern_islanders_male_13 | gfx/leaders/zin/pools/men_southern_islanders_male_13.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_nara | Tikui Anui | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_nara | Vera Tikan | advisor | - | - | D | no portrait block | - |
| zin_heir_nara | Wangai nau Ancha | ruler | GFX_zin_portrait_men_southern_islanders_male_3 | gfx/leaders/zin/pools/men_southern_islanders_male_3.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nara_boats | Nuoang of the Day Boats | admiral | GFX_zin_portrait_men_southern_islanders_male_1 | gfx/leaders/zin/pools/men_southern_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nara_dayrule | Anan nau Riwang, Keeper of the Day Rule | advisor | GFX_zin_portrait_men_southern_islanders_male_8 | gfx/leaders/zin/pools/men_southern_islanders_male_8.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nara_reef | Wanga nau Ancha, Master of the Reef Fisheries | advisor | GFX_zin_portrait_men_southern_islanders_male_14 | gfx/leaders/zin/pools/men_southern_islanders_male_14.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nara_villages | Anui of the Long Island | general | GFX_zin_portrait_men_southern_islanders_male_10 | gfx/leaders/zin/pools/men_southern_islanders_male_10.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nara_words | Old Yonai | advisor | GFX_zin_portrait_men_southern_islanders_male_15 | gfx/leaders/zin/pools/men_southern_islanders_male_15.dds | B | source art/source/portraits/v3/v3_men_003.png (v3) | none accepted (needs a new portrait) |

### NET Nether
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| NET_zin_ruler | The King of Demons | ruler | GFX_zin_portrait_NET_zin_ruler | gfx/leaders/zin/lore/NET_zin_ruler.dds | B | source art/source/design_refs/king_of_demons_v4_a.png (design_ref) | none found |

### NEZ Nezer
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_nezer | Zhorith Thazath | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_nezer | Nazar Nazuum | advisor | - | - | D | no portrait block | - |

### NIV Nivaros
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_nivaros | Vaesdok Vaiting | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_nivaros | Alora Betak | advisor | - | - | D | no portrait block | - |

### NLR Nolorim
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_nolorim | Velawen Thoriel | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_nolorim | Siriane Mishael | advisor | - | - | D | no portrait block | - |

### NND Nondondor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| NND_zin_ruler | King Kusaros | ruler | GFX_zin_portrait_men_corsair_lords_male_1 | gfx/leaders/zin/pools/men_corsair_lords_male_1.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_nondondor | Tinos Blodos | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_nondondor | Sonei Rifai | advisor | - | - | D | no portrait block | - |
| zin_regional_nondondor_arai | Arai of the Kilai | ruler | GFX_zin_portrait_men_corsair_lords_male_6 | gfx/leaders/zin/pools/men_corsair_lords_male_6.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nondondor_banks | Aros Melkos, Claimant of the Southern Banks | advisor | GFX_zin_portrait_men_corsair_lords_male_7 | gfx/leaders/zin/pools/men_corsair_lords_male_7.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nondondor_gallows | Kustos of the Gallows | advisor | GFX_zin_portrait_men_corsair_lords_male_3 | gfx/leaders/zin/pools/men_corsair_lords_male_3.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nondondor_melkos | Benios of Melkos | admiral | GFX_zin_portrait_men_corsair_lords_male_5 | gfx/leaders/zin/pools/men_corsair_lords_male_5.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nondondor_saric | Admiral Hanos of the Kilai | other | GFX_zin_portrait_men_corsair_lords_male_4 | gfx/leaders/zin/pools/men_corsair_lords_male_4.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_regional_nondondor_writs | Lemios the Writ-Master | advisor | GFX_zin_portrait_men_corsair_lords_male_2 | gfx/leaders/zin/pools/men_corsair_lords_male_2.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |

### NOL Noleksun
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_noleksun | Halnel Baran | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_noleksun | Renec Hifon | advisor | - | - | D | no portrait block | - |
| zin_heir_noleksun | Tannor Ulren | ruler | GFX_zin_portrait_men_march_folk_male_2 | gfx/leaders/zin/pools/men_march_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_regional_noleksun_aldemor | Aldemor of the Lamp Shrine | advisor | GFX_zin_portrait_men_march_folk_male_3 | gfx/leaders/zin/pools/men_march_folk_male_3.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_regional_noleksun_aldewen | Aldewen of the Road Guard | general | GFX_zin_portrait_men_march_folk_male_4 | gfx/leaders/zin/pools/men_march_folk_male_4.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_regional_noleksun_darvel | Captain Darvel Noren of the Town Bands | general | GFX_zin_portrait_men_march_folk_male_7 | gfx/leaders/zin/pools/men_march_folk_male_7.dds | B | source art/source/portraits/v4/v4_men_010.png (v4) | none accepted (needs a new portrait) |
| zin_regional_noleksun_tannec | Tannec Saelon, Keeper of the Treasury | advisor | GFX_zin_portrait_men_march_folk_male_6 | gfx/leaders/zin/pools/men_march_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_010.png (v4) | none accepted (needs a new portrait) |
| zin_regional_noleksun_tolric | Tolric Ulren, Master of the Fairs | advisor | GFX_zin_portrait_men_march_folk_male_5 | gfx/leaders/zin/pools/men_march_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_009.png (v4) | none accepted (needs a new portrait) |

### NRS Noris
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_noris | Obmis Chadaros | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_noris | Lorva Plutides | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_noris | Blosot Kersos | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_noris | Rhaena Imides | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_noris | Furaneus Kerevides | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_noris | Morodeus Ostoros | advisor | - | - | D | no portrait block | - |

### NTL Naitalor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| NTL_zin_ruler | Darmor of the Stone-Yards | ruler | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_ntl_erard | Erard of the Valley Guard | general | GFX_zin_portrait_men_teste_valley_folk_male_5 | gfx/leaders/zin/pools/men_teste_valley_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_027.png (v4) | none accepted (needs a new portrait) |
| zin_ntl_garin | Garin of the Moot-Hall | ruler | GFX_zin_portrait_men_teste_valley_folk_male_1 | gfx/leaders/zin/pools/men_teste_valley_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_046.png (v2) | none accepted (needs a new portrait) |
| zin_ntl_halovan | Halovan, Master of the Builders' Guard | advisor | GFX_zin_portrait_men_teste_valley_folk_male_4 | gfx/leaders/zin/pools/men_teste_valley_folk_male_4.dds | B | source art/source/portraits/v4/v4_men_027.png (v4) | none accepted (needs a new portrait) |
| zin_ntl_lisren | Lisren of the Quarry Road | general | GFX_zin_portrait_men_teste_valley_folk_male_6 | gfx/leaders/zin/pools/men_teste_valley_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_ntl_merard | Merard, Factor of the Quarries | advisor | GFX_zin_portrait_men_teste_valley_folk_male_2 | gfx/leaders/zin/pools/men_teste_valley_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_046.png (v2) | none accepted (needs a new portrait) |
| zin_ntl_tanmor | Tanmor of the Stone Courses | advisor | GFX_zin_portrait_men_teste_valley_folk_male_3 | gfx/leaders/zin/pools/men_teste_valley_folk_male_3.dds | B | source art/source/portraits/v4/v4_men_027.png (v4) | none accepted (needs a new portrait) |

### OBM Obmi
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| OBM_zin_ruler | Chief Factor Narino Shindo | ruler | GFX_zin_portrait_men_caravan_princes_male_10 | gfx/leaders/zin/pools/men_caravan_princes_male_10.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_heir_obmi | Arcino Shindo | ruler | GFX_zin_portrait_men_caravan_princes_male_4 | gfx/leaders/zin/pools/men_caravan_princes_male_4.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_obmi_gum | Arcar Ciro, Master of the Gum | advisor | GFX_zin_portrait_men_caravan_princes_male_2 | gfx/leaders/zin/pools/men_caravan_princes_male_2.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_obmi_physician | Doctor Belmio Narco | advisor | GFX_zin_portrait_men_caravan_princes_male_11 | gfx/leaders/zin/pools/men_caravan_princes_male_11.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_obmi_river | Arcio of the Floats | general | GFX_zin_portrait_men_caravan_princes_male_3 | gfx/leaders/zin/pools/men_caravan_princes_male_3.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_obmi_timber | Ferrano of the Timber | advisor | GFX_zin_portrait_men_caravan_princes_male_12 | gfx/leaders/zin/pools/men_caravan_princes_male_12.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |

### OLE Olen
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| OLE_zin_ruler | First Keeper Almar of the Lamps | ruler | GFX_zin_portrait_men_ember_freeholds_male_1 | gfx/leaders/zin/pools/men_ember_freeholds_male_1.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_olen | Zararel Virek | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_olen | Nazuum Zhorath | advisor | - | - | D | no portrait block | - |
| zin_heir_olen | Almon of the High Lamp | ruler | GFX_zin_portrait_men_ember_freeholds_male_7 | gfx/leaders/zin/pools/men_ember_freeholds_male_7.dds | B | source art/source/portraits/v4/v4_men_003.png (v4) | none accepted (needs a new portrait) |
| zin_regional_olen_almell | Almell of Luminor | advisor | GFX_zin_portrait_men_ember_freeholds_male_2 | gfx/leaders/zin/pools/men_ember_freeholds_male_2.dds | B | source art/source/portraits/v2/v2h_men_010.png (v2) | none accepted (needs a new portrait) |
| zin_regional_olen_almen | Almen of the Lamp Boats | admiral | GFX_zin_portrait_men_ember_freeholds_male_3 | gfx/leaders/zin/pools/men_ember_freeholds_male_3.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_regional_olen_barlon | Barlon of the Shelter | advisor | GFX_zin_portrait_men_ember_freeholds_male_5 | gfx/leaders/zin/pools/men_ember_freeholds_male_5.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_regional_olen_nael | Nael of the Holy Breeze | advisor | GFX_zin_portrait_men_ember_freeholds_male_4 | gfx/leaders/zin/pools/men_ember_freeholds_male_4.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |
| zin_regional_olen_norell | Norell of the Cliffs | general | GFX_zin_portrait_men_ember_freeholds_male_6 | gfx/leaders/zin/pools/men_ember_freeholds_male_6.dds | B | source art/source/portraits/v2/v2h_men_011.png (v2) | none accepted (needs a new portrait) |

### OMR Omar
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| OMR_zin_ruler | Chief Grinor | ruler | GFX_zin_portrait_men_ice_clans_male_16 | gfx/leaders/zin/pools/men_ice_clans_male_16.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_heir_omar | Kerdak, Nephew of Grinor | ruler | GFX_zin_portrait_men_ice_clans_male_15 | gfx/leaders/zin/pools/men_ice_clans_male_15.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_omar_alddok | Alddok of the Border Moor | general | GFX_zin_portrait_men_ice_clans_male_4 | gfx/leaders/zin/pools/men_ice_clans_male_4.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_omar_ezhbran | Ezhbran of Vaesdeon | advisor | GFX_zin_portrait_men_ice_clans_male_18 | gfx/leaders/zin/pools/men_ice_clans_male_18.dds | B | source art/source/portraits/v2/v2h_men_023.png (v2) | none accepted (needs a new portrait) |
| zin_omar_kolstan | Kolstan the Stubborn | general | GFX_zin_portrait_men_ice_clans_male_19 | gfx/leaders/zin/pools/men_ice_clans_male_19.dds | B | source art/source/portraits/v3/v3_men_002.png (v3) | none accepted (needs a new portrait) |
| zin_omar_stenkol | Old Stenkol | advisor | GFX_zin_portrait_men_ice_clans_male_17 | gfx/leaders/zin/pools/men_ice_clans_male_17.dds | B | source art/source/portraits/v2/v2h_men_023.png (v2) | none accepted (needs a new portrait) |

### ORA Orato
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ORA_zin_ruler | Barim ben Yaqud, Lord of the Boats | ruler | GFX_zin_portrait_men_orato_fishers_male_1 | gfx/leaders/zin/pools/men_orato_fishers_male_1.dds | B | source art/source/portraits/v2/v2h_men_035.png (v2) | none accepted (needs a new portrait) |
| zin_orato_boats | Yakar of the Fishing Fleet | admiral | GFX_zin_portrait_men_orato_fishers_male_4 | gfx/leaders/zin/pools/men_orato_fishers_male_4.dds | B | source art/source/portraits/v4/v4_men_017.png (v4) | none accepted (needs a new portrait) |
| zin_orato_fladev | Alod of Fladev | advisor | GFX_zin_portrait_men_orato_fishers_male_6 | gfx/leaders/zin/pools/men_orato_fishers_male_6.dds | B | source art/source/portraits/v4/v4_men_018.png (v4) | none accepted (needs a new portrait) |
| zin_orato_harbour | Barzud the Harbour-Keeper | advisor | GFX_zin_portrait_men_orato_fishers_male_2 | gfx/leaders/zin/pools/men_orato_fishers_male_2.dds | B | source art/source/portraits/v2/v2h_men_035.png (v2) | none accepted (needs a new portrait) |
| zin_orato_isle | Alodo ben Yaqud of the Isle Guard | general | GFX_zin_portrait_men_orato_fishers_male_7 | gfx/leaders/zin/pools/men_orato_fishers_male_7.dds | B | source art/source/portraits/v4/v4_men_018.png (v4) | none accepted (needs a new portrait) |
| zin_orato_teller | Nurim the Teller | advisor | GFX_zin_portrait_men_orato_fishers_male_3 | gfx/leaders/zin/pools/men_orato_fishers_male_3.dds | B | source art/source/portraits/v2/v2h_men_035.png (v2) | none accepted (needs a new portrait) |
| zin_orato_yaqud | Yaqud ben Barim | ruler | GFX_zin_portrait_men_orato_fishers_male_5 | gfx/leaders/zin/pools/men_orato_fishers_male_5.dds | B | source art/source/portraits/v4/v4_men_017.png (v4) | none accepted (needs a new portrait) |

### ORH Aenoro
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ORH_zin_ruler | Warden Aldan of Faber | ruler | GFX_zin_portrait_men_isle_houses_male_5 | gfx/leaders/zin/pools/men_isle_houses_male_5.dds | B | source art/source/portraits/v4/v4_men_007.png (v4) | none accepted (needs a new portrait) |
| zin_cmd_army_aenoro | Garald Arenis | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_aenoro | Isia Ozis | advisor | - | - | D | no portrait block | - |
| zin_heir_orohaf | Belvar Rishan | ruler | GFX_zin_portrait_men_isle_houses_male_4 | gfx/leaders/zin/pools/men_isle_houses_male_4.dds | B | source art/source/portraits/v4/v4_men_006.png (v4) | none accepted (needs a new portrait) |
| zin_regional_asgard_aldald | Tide-Father Aldald Rishan | advisor | GFX_zin_portrait_men_isle_houses_male_6 | gfx/leaders/zin/pools/men_isle_houses_male_6.dds | B | source art/source/portraits/v4/v4_men_007.png (v4) | none accepted (needs a new portrait) |
| zin_regional_asgard_aldewen | Sea-Captain Aldewen Faber | admiral | GFX_zin_portrait_men_isle_houses_male_7 | gfx/leaders/zin/pools/men_isle_houses_male_7.dds | B | source art/source/portraits/v4/v4_men_007.png (v4) | none accepted (needs a new portrait) |
| zin_regional_asgard_belovan | Lord Belovan Tintar | advisor | GFX_zin_portrait_men_isle_houses_male_1 | gfx/leaders/zin/pools/men_isle_houses_male_1.dds | B | source art/source/portraits/v2/v2h_men_023.png (v2) | none accepted (needs a new portrait) |
| zin_regional_asgard_kormar | Kormar Rish, Captain of the Isle Boarders | general | GFX_zin_portrait_men_isle_houses_male_3 | gfx/leaders/zin/pools/men_isle_houses_male_3.dds | B | source art/source/portraits/v4/v4_men_006.png (v4) | none accepted (needs a new portrait) |
| zin_regional_asgard_korvan | Master Shipwright Korvan Holodar | advisor | GFX_zin_portrait_men_isle_houses_male_2 | gfx/leaders/zin/pools/men_isle_houses_male_2.dds | B | source art/source/portraits/v2/v2h_men_024.png (v2) | none accepted (needs a new portrait) |

### OST Ostoroth
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| OST_zin_ruler | King Ernoian Ostorides | ruler | GFX_zin_portrait_men_lake_road_cities_male_1 | gfx/leaders/zin/pools/men_lake_road_cities_male_1.dds | B | source art/source/portraits/v2/v2h_men_026.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_ostoroth | Kais Lenos | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_ostoroth | Obma Furanis | advisor | - | - | D | no portrait block | - |
| zin_regional_ostoroth_cedar | Alerhion, Master of the Cedar | advisor | GFX_zin_portrait_men_lake_road_cities_male_3 | gfx/leaders/zin/pools/men_lake_road_cities_male_3.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_regional_ostoroth_grova | Count Lorveos of Grova | advisor | GFX_zin_portrait_men_lake_road_cities_male_2 | gfx/leaders/zin/pools/men_lake_road_cities_male_2.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_regional_ostoroth_highland | Captain Nethan of Nethnu | general | GFX_zin_portrait_men_lake_road_cities_male_4 | gfx/leaders/zin/pools/men_lake_road_cities_male_4.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_regional_ostoroth_kersion | Prince Kersion Ostorides | ruler | GFX_zin_portrait_men_lake_road_cities_male_5 | gfx/leaders/zin/pools/men_lake_road_cities_male_5.dds | B | source art/source/portraits/v2/v2h_men_027.png (v2) | none accepted (needs a new portrait) |
| zin_regional_ostoroth_lake | Alerhan of the Lake Boats | admiral | GFX_zin_portrait_men_lake_road_cities_male_7 | gfx/leaders/zin/pools/men_lake_road_cities_male_7.dds | B | source art/source/portraits/v4/v4_men_008.png (v4) | none accepted (needs a new portrait) |
| zin_regional_ostoroth_reader | Alerh the Lake-Reader | advisor | GFX_zin_portrait_men_lake_road_cities_male_6 | gfx/leaders/zin/pools/men_lake_road_cities_male_6.dds | B | source art/source/portraits/v3/v3_men_002.png (v3) | none accepted (needs a new portrait) |

### PLL Pollos
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| PLL_zin_ruler | Guild-Master Pamon Polai | ruler | GFX_zin_portrait_men_chart_islanders_male_8 | gfx/leaders/zin/pools/men_chart_islanders_male_8.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_pollos | Aunina Naos | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_pollos | Mondei Shoalon | advisor | - | - | D | no portrait block | - |
| zin_heir_pollos | Pamaros Polai | ruler | GFX_zin_portrait_men_chart_islanders_male_6 | gfx/leaders/zin/pools/men_chart_islanders_male_6.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_pollos_factors | Aros Hesai, Factor to the Mainland | advisor | GFX_zin_portrait_men_chart_islanders_male_13 | gfx/leaders/zin/pools/men_chart_islanders_male_13.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_regional_pollos_guard | Aunios of the Strong-Room | general | GFX_zin_portrait_men_chart_islanders_male_11 | gfx/leaders/zin/pools/men_chart_islanders_male_11.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_regional_pollos_marra | Arai of the Quay | other | GFX_zin_portrait_men_chart_islanders_male_3 | gfx/leaders/zin/pools/men_chart_islanders_male_3.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_pollos_teo | Captain Tinos Saltai | other | GFX_zin_portrait_men_chart_islanders_male_10 | gfx/leaders/zin/pools/men_chart_islanders_male_10.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_regional_pollos_weigher | Sondai the Weigher | advisor | GFX_zin_portrait_men_chart_islanders_male_9 | gfx/leaders/zin/pools/men_chart_islanders_male_9.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |

### PLO Plutondo
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| PLO_zin_ruler | Prince Blosian Plutides | ruler | GFX_zin_portrait_men_river_kings_male_1 | gfx/leaders/zin/pools/men_river_kings_male_1.dds | B | source art/source/portraits/v2/v2h_men_037.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_plutondo | Furanard Kersos | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_plutondo | Ocell Lumides | advisor | - | - | D | no portrait block | - |
| zin_regional_plutondo_alerheus | Alerheus Plutides | ruler | GFX_zin_portrait_men_river_kings_male_5 | gfx/leaders/zin/pools/men_river_kings_male_5.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_regional_plutondo_debt | Fulio Prudon, Agent of the Caravan Houses | advisor | GFX_zin_portrait_men_river_kings_male_2 | gfx/leaders/zin/pools/men_river_kings_male_2.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_regional_plutondo_valley | Captain Morodian of the Valley Host | general | GFX_zin_portrait_men_river_kings_male_4 | gfx/leaders/zin/pools/men_river_kings_male_4.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |
| zin_regional_plutondo_vents | Ernoith the Vent-Watcher | advisor | GFX_zin_portrait_men_river_kings_male_3 | gfx/leaders/zin/pools/men_river_kings_male_3.dds | B | source art/source/portraits/v2/v2h_men_038.png (v2) | none accepted (needs a new portrait) |

### PLT Poloto
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| PLT_zin_ruler | Harbour-Master Bran Margak | ruler | GFX_zin_portrait_men_vindael_seafarers_male_4 | gfx/leaders/zin/pools/men_vindael_seafarers_male_4.dds | B | source art/source/portraits/v2/v2h_men_049.png (v2) | none accepted (needs a new portrait) |
| zin_heir_poloto | Kolbran Margak | ruler | GFX_zin_portrait_men_vindael_seafarers_male_7 | gfx/leaders/zin/pools/men_vindael_seafarers_male_7.dds | B | source art/source/portraits/v4/v4_men_031.png (v4) | none accepted (needs a new portrait) |
| zin_poloto_branak | Branak Vaitair, Factor of the Pupor Trade | advisor | GFX_zin_portrait_men_vindael_seafarers_male_5 | gfx/leaders/zin/pools/men_vindael_seafarers_male_5.dds | B | source art/source/portraits/v4/v4_men_030.png (v4) | none accepted (needs a new portrait) |
| zin_poloto_esrak | Esrak Margak, Captain of the Guild Ships | admiral | GFX_zin_portrait_men_vindael_seafarers_male_6 | gfx/leaders/zin/pools/men_vindael_seafarers_male_6.dds | B | source art/source/portraits/v4/v4_men_030.png (v4) | none accepted (needs a new portrait) |
| zin_poloto_kerak | Kerak of the Quay Watch | general | GFX_zin_portrait_men_vindael_seafarers_male_3 | gfx/leaders/zin/pools/men_vindael_seafarers_male_3.dds | B | source art/source/portraits/v2/v2h_men_049.png (v2) | none accepted (needs a new portrait) |
| zin_poloto_kolvek | Kolvek Ezhing, Keeper of the Harbour Book | advisor | GFX_zin_portrait_men_vindael_seafarers_male_1 | gfx/leaders/zin/pools/men_vindael_seafarers_male_1.dds | B | source art/source/portraits/v2/v2h_men_048.png (v2) | none accepted (needs a new portrait) |
| zin_poloto_zorald | Zorald the Pilot | advisor | GFX_zin_portrait_men_vindael_seafarers_male_2 | gfx/leaders/zin/pools/men_vindael_seafarers_male_2.dds | B | source art/source/portraits/v2/v2h_men_049.png (v2) | none accepted (needs a new portrait) |

### PON Pornivior
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| PON_zin_ruler | First Warden Pelio Shindo | ruler | GFX_zin_portrait_men_caravan_princes_male_2 | gfx/leaders/zin/pools/men_caravan_princes_male_2.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_heir_pornivior | Belino Shindo | ruler | GFX_zin_portrait_men_caravan_princes_male_7 | gfx/leaders/zin/pools/men_caravan_princes_male_7.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_pornivior_carrier | Nelo the Tithe-Bearer | advisor | GFX_zin_portrait_men_caravan_princes_male_3 | gfx/leaders/zin/pools/men_caravan_princes_male_3.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_pornivior_guilds | Arcar Arcon, Speaker of the Guilds | advisor | GFX_zin_portrait_men_caravan_princes_male_12 | gfx/leaders/zin/pools/men_caravan_princes_male_12.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_pornivior_road | Captain Bellino Telan of the Mountain Road | general | GFX_zin_portrait_men_caravan_princes_male_5 | gfx/leaders/zin/pools/men_caravan_princes_male_5.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_pornivior_scales | Corneo Seno, Keeper of the Scales | advisor | GFX_zin_portrait_men_caravan_princes_male_4 | gfx/leaders/zin/pools/men_caravan_princes_male_4.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |

### POT Portogalor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_heir_portogalor | Sungok Krumak | ruler | GFX_zin_portrait_orcs_sea_orcs_male_7 | gfx/leaders/zin/pools/orcs_sea_orcs_male_7.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_sea_orcs_male_7.png; the source file now differs (accepted sha a977eb2081...) | art/source/portraits/v5/orcs/orcs_sea_orcs_male_7.png |

### PRL Perlona
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_perlona_corric | Corric of the Palisades | general | GFX_zin_portrait_men_march_folk_male_2 | gfx/leaders/zin/pools/men_march_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_perlona_edec | Edec the Tithe-Reeve | advisor | GFX_zin_portrait_men_march_folk_male_5 | gfx/leaders/zin/pools/men_march_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_009.png (v4) | none accepted (needs a new portrait) |
| zin_perlona_gisren | Gisren of the Shepherds' Bows | general | GFX_zin_portrait_men_march_folk_male_3 | gfx/leaders/zin/pools/men_march_folk_male_3.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_perlona_lisec | Lisec of the Lamp | advisor | GFX_zin_portrait_men_march_folk_male_4 | gfx/leaders/zin/pools/men_march_folk_male_4.dds | B | source art/source/portraits/v2/v2h_men_030.png (v2) | none accepted (needs a new portrait) |
| zin_perlona_marmor | Marmor of the Ridges | advisor | GFX_zin_portrait_men_march_folk_male_6 | gfx/leaders/zin/pools/men_march_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_010.png (v4) | none accepted (needs a new portrait) |

### PRT Pertolor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| PRT_zin_ruler | Lord Branald Hozening | ruler | GFX_zin_portrait_men_ice_clans_male_12 | gfx/leaders/zin/pools/men_ice_clans_male_12.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_pertolor_aldbran | Aldbran the Shepherd-Captain | advisor | GFX_zin_portrait_men_ice_clans_male_14 | gfx/leaders/zin/pools/men_ice_clans_male_14.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_pertolor_alddok | Alddok Hozening, Heir of the Sheep Vale | ruler | GFX_zin_portrait_men_ice_clans_male_19 | gfx/leaders/zin/pools/men_ice_clans_male_19.dds | B | source art/source/portraits/v3/v3_men_002.png (v3) | none accepted (needs a new portrait) |
| zin_pertolor_aldor | Aldor Hozening, Warden of Minsentia | general | GFX_zin_portrait_men_ice_clans_male_3 | gfx/leaders/zin/pools/men_ice_clans_male_3.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_pertolor_aldren | Aldren of the Faaennar | general | GFX_zin_portrait_men_ice_clans_male_15 | gfx/leaders/zin/pools/men_ice_clans_male_15.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_pertolor_branak | Branak Hozenak, Master of the Wool-Market | advisor | GFX_zin_portrait_men_ice_clans_male_2 | gfx/leaders/zin/pools/men_ice_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |
| zin_pertolor_ezhvar | Ezhvar Kolvaer, Envoy to Both Crowns | advisor | GFX_zin_portrait_men_ice_clans_male_13 | gfx/leaders/zin/pools/men_ice_clans_male_13.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_regional_yeldenne_aldek | Aldek Ezhson, Headman of Simoto | advisor | GFX_zin_portrait_men_ice_clans_male_5 | gfx/leaders/zin/pools/men_ice_clans_male_5.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_regional_yeldenne_ezhkar | Ezhkar Kolson, Captain of the Valley Bows | advisor | GFX_zin_portrait_men_ice_clans_male_6 | gfx/leaders/zin/pools/men_ice_clans_male_6.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_regional_yeldenne_stenulv | Stenulv of the Pass | general | GFX_zin_portrait_men_ice_clans_male_7 | gfx/leaders/zin/pools/men_ice_clans_male_7.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_regional_yeldenne_zenvar | Zenvar Ezhson, Keeper of the Charcoal Yards | general | GFX_zin_portrait_men_ice_clans_male_8 | gfx/leaders/zin/pools/men_ice_clans_male_8.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |

### PUV Puvulan
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_puvulan | Zhoria Velvath | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_puvulan | Zhorek Sathek | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_puvulan | Velith Zhorek | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_puvulan | Nazar Nazarael | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_puvulan | Thazel Zerael | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_puvulan | Sathara Khorarel | advisor | - | - | D | no portrait block | - |
| zin_volgan_ember_herald | The Ember Herald | other | GFX_zin_portrait_the_dead_male_2 | gfx/leaders/zin/the_dead_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_volgan_ghorvak | Ghorvak of the Hundred Clubs | other | GFX_zin_portrait_orcs_male_1 | gfx/leaders/zin/orcs_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_volgan_grave_warden | The Grave-Warden | other | GFX_zin_portrait_the_dead_female_1 | gfx/leaders/zin/the_dead_female_1.dds | B | legacy generic people portrait (not in plan) | none found |

### RAE Raerby
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| RAE_zin_ruler | Captain-Speaker Daios Raeros | ruler | GFX_zin_portrait_men_chart_islanders_male_4 | gfx/leaders/zin/pools/men_chart_islanders_male_4.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_raerby | Dai Tidos | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_raerby | Raia Blodos | advisor | - | - | D | no portrait block | - |
| zin_heir_raerby | Kilaros Raeros | ruler | GFX_zin_portrait_men_chart_islanders_male_8 | gfx/leaders/zin/pools/men_chart_islanders_male_8.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_raerby_freight | Arai Pannos, Keeper of the Freight-Book | advisor | GFX_zin_portrait_men_chart_islanders_male_1 | gfx/leaders/zin/pools/men_chart_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_regional_raerby_hire | Hesor the Broker | advisor | GFX_zin_portrait_men_chart_islanders_male_6 | gfx/leaders/zin/pools/men_chart_islanders_male_6.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_raerby_ilka | Captain Aron Raeros | other | GFX_zin_portrait_men_chart_islanders_male_2 | gfx/leaders/zin/pools/men_chart_islanders_male_2.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_raerby_osk | Arbiter Saneron Faranai | other | GFX_zin_portrait_men_chart_islanders_male_5 | gfx/leaders/zin/pools/men_chart_islanders_male_5.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_raerby_urbolon | Kilaios of Urbolon | admiral | GFX_zin_portrait_men_chart_islanders_male_7 | gfx/leaders/zin/pools/men_chart_islanders_male_7.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |

### REN R'en
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_r_en | Ingur Korvik | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_r_en | Tork Fargurur | advisor | - | - | D | no portrait block | - |

### RHA Rhachia
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| RHA_zin_ruler | Tribune Alerh of Pordoce | ruler | GFX_zin_portrait_men_red_lands_tribunes_male_6 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_6.dds | B | source art/source/portraits/v4/v4_men_020.png (v4) | none accepted (needs a new portrait) |
| zin_cmd_army_rhachia | Kersios Melides | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_rhachia | Thareus Lenides | advisor | - | - | D | no portrait block | - |
| zin_heir_rhachia | Alerhis of Gaenna | ruler | GFX_zin_portrait_men_red_lands_tribunes_male_5 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_5.dds | B | source art/source/portraits/v4/v4_men_020.png (v4) | none accepted (needs a new portrait) |
| zin_regional_avalon_kilnmother | Alerhan the Kiln-Father | advisor | GFX_zin_portrait_men_red_lands_tribunes_male_7 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_7.dds | B | source art/source/portraits/v4/v4_men_020.png (v4) | none accepted (needs a new portrait) |
| zin_regional_avalon_pits | Thaeos of the Clay Pits | advisor | GFX_zin_portrait_men_red_lands_tribunes_male_1 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_1.dds | B | source art/source/portraits/v2/v2h_men_036.png (v2) | none accepted (needs a new portrait) |
| zin_regional_avalon_slingers | Rhoikos of the Slingers | general | GFX_zin_portrait_men_red_lands_tribunes_male_3 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_3.dds | B | source art/source/portraits/v4/v4_men_019.png (v4) | none accepted (needs a new portrait) |
| zin_regional_avalon_vents | Alerhios of the Vent-Field | general | GFX_zin_portrait_men_red_lands_tribunes_male_8 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_8.dds | B | source art/source/portraits/v4/v4_men_020.png (v4) | none accepted (needs a new portrait) |
| zin_regional_avalon_villages | Senis of the Village Heads | advisor | GFX_zin_portrait_men_red_lands_tribunes_male_2 | gfx/leaders/zin/pools/men_red_lands_tribunes_male_2.dds | B | source art/source/portraits/v2/v2h_men_036.png (v2) | none accepted (needs a new portrait) |

### RIX Rikskrit
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| RIX_zin_ruler | Dwibik of the Ledge-Lamps | ruler | GFX_zin_portrait_orcs_male_1 | gfx/leaders/zin/orcs_male_1.dds | B | legacy generic people portrait (not in plan) | none found |

### RNB Ronbo
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_ronbo_brukim | Brukim Terkerm | ruler | GFX_zin_portrait_dwarves_west_delvers_male_7 | gfx/leaders/zin/pools/dwarves_west_delvers_male_7.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_ronbo_gelmas | Gelmas of the Outer Gate | advisor | GFX_zin_portrait_dwarves_west_delvers_male_5 | gfx/leaders/zin/pools/dwarves_west_delvers_male_5.dds | B | source art/source/portraits/v4/v4_dwarves_003.png (v4) | none accepted (needs a new portrait) |
| zin_ronbo_lenkar | Lenkar of the Mule-Roads | general | GFX_zin_portrait_dwarves_west_delvers_male_2 | gfx/leaders/zin/pools/dwarves_west_delvers_male_2.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |
| zin_ronbo_skorrek | Skorrek of the Lower Door | general | GFX_zin_portrait_dwarves_west_delvers_male_1 | gfx/leaders/zin/pools/dwarves_west_delvers_male_1.dds | B | source art/source/portraits/v2/v2_dwarves_002.png (v2) | none accepted (needs a new portrait) |
| zin_ronbo_tundar | Tundar of the Nail-Forge | advisor | GFX_zin_portrait_dwarves_west_delvers_male_4 | gfx/leaders/zin/pools/dwarves_west_delvers_male_4.dds | B | source art/source/portraits/v3/v3_dwarves_001.png (v3) | none accepted (needs a new portrait) |
| zin_ronbo_vennok | Vennok, Master of the Foals | advisor | GFX_zin_portrait_dwarves_west_delvers_male_3 | gfx/leaders/zin/pools/dwarves_west_delvers_male_3.dds | B | source art/source/portraits/v2/v2_dwarves_003.png (v2) | none accepted (needs a new portrait) |

### SAO Saopon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SAO_zin_ruler | First Guildsman Branow Pellkow | ruler | GFX_zin_portrait_men_western_guilds_male_5 | gfx/leaders/zin/pools/men_western_guilds_male_5.dds | B | source art/source/portraits/v2/v2h_men_051.png (v2) | none accepted (needs a new portrait) |
| zin_heir_saopon | Gwedlow Pellkow | ruler | GFX_zin_portrait_men_western_guilds_male_6 | gfx/leaders/zin/pools/men_western_guilds_male_6.dds | B | source art/source/portraits/v3/v3_men_003.png (v3) | none accepted (needs a new portrait) |
| zin_saopon_canal | Branwyn of the Canako Cut | advisor | GFX_zin_portrait_men_western_guilds_male_4 | gfx/leaders/zin/pools/men_western_guilds_male_4.dds | B | source art/source/portraits/v2/v2h_men_051.png (v2) | none accepted (needs a new portrait) |
| zin_saopon_fen | Cadan of the Fens | general | GFX_zin_portrait_men_western_guilds_male_7 | gfx/leaders/zin/pools/men_western_guilds_male_7.dds | B | source art/source/portraits/v4/v4_men_032.png (v4) | none accepted (needs a new portrait) |
| zin_saopon_gwedric | Old Gwedric, Reader of the Guild Book | advisor | GFX_zin_portrait_men_western_guilds_male_1 | gfx/leaders/zin/pools/men_western_guilds_male_1.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |
| zin_saopon_lochric | Lochric of the Lagoon | admiral | GFX_zin_portrait_men_western_guilds_male_3 | gfx/leaders/zin/pools/men_western_guilds_male_3.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |
| zin_saopon_rhuvic | Rhuvic of the Iron Wharf | advisor | GFX_zin_portrait_men_western_guilds_male_2 | gfx/leaders/zin/pools/men_western_guilds_male_2.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |

### SDE Sidea
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SDE_zin_ruler | Elder Nuoan nau Pon | ruler | GFX_zin_portrait_men_southern_islanders_male_5 | gfx/leaders/zin/pools/men_southern_islanders_male_5.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_heir_sidea | Lanuan nau Pon | ruler | GFX_zin_portrait_men_southern_islanders_male_4 | gfx/leaders/zin/pools/men_southern_islanders_male_4.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_sidea_canoes | Lanuyo of the Western Arc | admiral | GFX_zin_portrait_men_southern_islanders_male_7 | gfx/leaders/zin/pools/men_southern_islanders_male_7.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_sidea_catch | Anui nau Sidea, Keeper of the First Catch | advisor | GFX_zin_portrait_men_southern_islanders_male_15 | gfx/leaders/zin/pools/men_southern_islanders_male_15.dds | B | source art/source/portraits/v3/v3_men_003.png (v3) | none accepted (needs a new portrait) |
| zin_sidea_drums | Yunbang of the Drums | advisor | GFX_zin_portrait_men_southern_islanders_male_6 | gfx/leaders/zin/pools/men_southern_islanders_male_6.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_sidea_watch | Howi of the Watch-Rocks | general | GFX_zin_portrait_men_southern_islanders_male_1 | gfx/leaders/zin/pools/men_southern_islanders_male_1.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_sidea_wrecks | Anan of the Landfall | advisor | GFX_zin_portrait_men_southern_islanders_male_14 | gfx/leaders/zin/pools/men_southern_islanders_male_14.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |

### SEI Seite Islands
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SEI_zin_ruler | Moot-Reader Arai of the Seite | ruler | GFX_zin_portrait_men_chart_islanders_male_4 | gfx/leaders/zin/pools/men_chart_islanders_male_4.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_seite_islands | Hano Raeros | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_seite_islands | Benei Fin | advisor | - | - | D | no portrait block | - |
| zin_heir_seite_islands | Raesion of Vesko | ruler | GFX_zin_portrait_men_chart_islanders_male_9 | gfx/leaders/zin/pools/men_chart_islanders_male_9.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_seite_islands_banks | Aron of the Fathers' Banks | advisor | GFX_zin_portrait_men_chart_islanders_male_5 | gfx/leaders/zin/pools/men_chart_islanders_male_5.dds | B | source art/source/portraits/v2/v2h_men_005.png (v2) | none accepted (needs a new portrait) |
| zin_regional_seite_islands_brann | Captain Pamios of the Banks | other | GFX_zin_portrait_men_chart_islanders_male_8 | gfx/leaders/zin/pools/men_chart_islanders_male_8.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_seite_islands_raerby | Raeon the Go-Between | advisor | GFX_zin_portrait_men_chart_islanders_male_7 | gfx/leaders/zin/pools/men_chart_islanders_male_7.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_seite_islands_shrine | Old Raesei of the Reef-Shrine | advisor | GFX_zin_portrait_men_chart_islanders_male_6 | gfx/leaders/zin/pools/men_chart_islanders_male_6.dds | B | source art/source/portraits/v2/v2h_men_006.png (v2) | none accepted (needs a new portrait) |
| zin_regional_seite_islands_vesko | Benios of Vesko | general | GFX_zin_portrait_men_chart_islanders_male_10 | gfx/leaders/zin/pools/men_chart_islanders_male_10.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |

### SEL Selen
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_selen | Marnel Monel | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_selen | Havwend Votel | advisor | - | - | D | no portrait block | - |
| zin_heir_selen | Calden Svenlor | ruler | GFX_zin_portrait_men_selen_ranger_male_5 | gfx/leaders/zin/pools/men_selen_ranger_male_5.dds | B | source art/source/portraits/v4/v4_men_024.png (v4) | none accepted (needs a new portrait) |
| zin_luisa | Luisa of Selen | general | GFX_zin_portrait_zin_luisa | gfx/leaders/zin/lore/zin_luisa.dds | B | source art/source/design_refs/luisa_d.png (design_ref) | none found |
| zin_regional_selen_aldan | Aldan Ulgar, Keeper of the Moot-Books | advisor | GFX_zin_portrait_men_selen_ranger_male_6 | gfx/leaders/zin/pools/men_selen_ranger_male_6.dds | B | source art/source/portraits/v4/v4_men_024.png (v4) | none accepted (needs a new portrait) |
| zin_regional_selen_alderen | Father Alderen of the Moot Tree | advisor | GFX_zin_portrait_men_selen_ranger_male_7 | gfx/leaders/zin/pools/men_selen_ranger_male_7.dds | B | source art/source/portraits/v4/v4_men_024.png (v4) | none accepted (needs a new portrait) |
| zin_regional_selen_aldian | Captain Aldian Vothar of the Coast Boats | admiral | GFX_zin_portrait_men_selen_ranger_male_8 | gfx/leaders/zin/pools/men_selen_ranger_male_8.dds | B | source art/source/portraits/v4/v4_men_025.png (v4) | none accepted (needs a new portrait) |
| zin_regional_selen_belric | Warden-Captain Belric Svenmar | general | GFX_zin_portrait_men_selen_ranger_male_4 | gfx/leaders/zin/pools/men_selen_ranger_male_4.dds | B | source art/source/portraits/v4/v4_men_024.png (v4) | none accepted (needs a new portrait) |
| zin_regional_selen_harvec | Harvec Ulgen, Warden of the Forest Edge | advisor | GFX_zin_portrait_men_selen_ranger_male_3 | gfx/leaders/zin/pools/men_selen_ranger_male_3.dds | B | source art/source/portraits/v4/v4_men_023.png (v4) | none accepted (needs a new portrait) |
| zin_regional_selen_tanovan | Magister Tanovan Selonis | advisor | GFX_zin_portrait_men_selen_ranger_male_2 | gfx/leaders/zin/pools/men_selen_ranger_male_2.dds | B | source art/source/portraits/v2/v2h_men_039.png (v2) | none accepted (needs a new portrait) |

### SKB Skribik
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SKB_zin_ruler | Pipik of the Raised Lamp | ruler | GFX_zin_portrait_orcs_male_1 | gfx/leaders/zin/orcs_male_1.dds | B | legacy generic people portrait (not in plan) | none found |

### SKO Skurmoroth
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SKO_zin_ruler | Karguk of the Horned Cairn | ruler | GFX_zin_portrait_orcs_male_2 | gfx/leaders/zin/orcs_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_sko_bordash | Bordash of the Pass Holds | general | GFX_zin_portrait_orcs_wild_holds_male_4 | gfx/leaders/zin/pools/orcs_wild_holds_male_4.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_sko_dulash | Dulash of the Cairn-Count | advisor | GFX_zin_portrait_orcs_wild_holds_male_1 | gfx/leaders/zin/pools/orcs_wild_holds_male_1.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_sko_skarduth | Skarduth of the Cairn Path | ruler | GFX_zin_portrait_orcs_wild_holds_male_7 | gfx/leaders/zin/pools/orcs_wild_holds_male_7.dds | B | source art/source/portraits/v4/v4_orcs_004.png (v4) | none accepted (needs a new portrait) |
| zin_sko_zugesk | Zugesk of the Goat Riders | general | GFX_zin_portrait_orcs_wild_holds_male_5 | gfx/leaders/zin/pools/orcs_wild_holds_male_5.dds | B | source art/source/portraits/v4/v4_orcs_003.png (v4) | none accepted (needs a new portrait) |

### SKR Skragdurg
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_skragdurg_raft | Bordesk the Rafter | admiral | GFX_zin_portrait_orcs_iron_clans_male_2 | gfx/leaders/zin/pools/orcs_iron_clans_male_2.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png; the source file now differs (accepted sha bc69e865c2...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png |

### SMP Sempos
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SMP_zin_ruler | Hill-Reeve Taliorn Eskenow of the Upper Terrace | ruler | GFX_zin_portrait_men_western_guilds_male_1 | gfx/leaders/zin/pools/men_western_guilds_male_1.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |

### SNT Santon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SNT_zin_ruler | Captain Dairos the Red | ruler | GFX_zin_portrait_men_corsair_lords_male_1 | gfx/leaders/zin/pools/men_corsair_lords_male_1.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_heir_santon | Hanaios the Black | ruler | GFX_zin_portrait_men_corsair_lords_male_5 | gfx/leaders/zin/pools/men_corsair_lords_male_5.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_santon_blacksail | Hanaros of the Outer Arc | admiral | GFX_zin_portrait_men_corsair_lords_male_3 | gfx/leaders/zin/pools/men_corsair_lords_male_3.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_santon_dani | Benaron of Dani | advisor | GFX_zin_portrait_men_corsair_lords_male_2 | gfx/leaders/zin/pools/men_corsair_lords_male_2.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_santon_kusu | Aros of Kusu | advisor | GFX_zin_portrait_men_corsair_lords_male_7 | gfx/leaders/zin/pools/men_corsair_lords_male_7.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_santon_ransom | Arai the Ransom-Keeper | advisor | GFX_zin_portrait_men_corsair_lords_male_6 | gfx/leaders/zin/pools/men_corsair_lords_male_6.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_santon_straton | Pamaros of Straton | general | GFX_zin_portrait_men_corsair_lords_male_4 | gfx/leaders/zin/pools/men_corsair_lords_male_4.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |

### SOY Soyano
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_soyano | Soyya of Yenini | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_soyano | Hengili of Salini | advisor | - | - | D | no portrait block | - |

### STA Stabilo
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_air_stabilo | Rhai Imis | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_stabilo | Tharon Creamis | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_stabilo | Ernoard Yalos | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_stabilo | Ker Makis | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_stabilo | Tharot Esides | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_stabilo | Ocellis Zahides | advisor | - | - | D | no portrait block | - |
| zin_stabilo_arcar | Lord Arcar Azano, Treasurer of the Bronze Ox | advisor | GFX_zin_portrait_men_caravan_princes_male_9 | gfx/leaders/zin/pools/men_caravan_princes_male_9.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_arcino | Arcino Prudo, Speaker for the Great Houses | advisor | GFX_zin_portrait_men_caravan_princes_male_11 | gfx/leaders/zin/pools/men_caravan_princes_male_11.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_arcio | Weigher Arcio Prudo of the Hall of Scales | advisor | GFX_zin_portrait_men_caravan_princes_male_2 | gfx/leaders/zin/pools/men_caravan_princes_male_2.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_belano | Belano Ceron, Master of the Harbour | advisor | GFX_zin_portrait_men_caravan_princes_male_4 | gfx/leaders/zin/pools/men_caravan_princes_male_4.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_cereo | Magister Cereo Shindia | advisor | GFX_zin_portrait_men_caravan_princes_male_10 | gfx/leaders/zin/pools/men_caravan_princes_male_10.dds | B | source art/source/portraits/v2/v2h_men_004.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_demano | Demano Fundo | ruler | GFX_zin_portrait_men_caravan_princes_male_8 | gfx/leaders/zin/pools/men_caravan_princes_male_8.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_demeo | Demeo Dolgio, Master of the Wall-Engines | advisor | GFX_zin_portrait_men_caravan_princes_male_3 | gfx/leaders/zin/pools/men_caravan_princes_male_3.dds | B | source art/source/portraits/v2/v2h_men_002.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_hardfic | Captain-General Hardfic Shindor | general | GFX_zin_portrait_men_caravan_princes_male_5 | gfx/leaders/zin/pools/men_caravan_princes_male_5.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_nareo | Captain Nareo Tablon of the Crossbows | general | GFX_zin_portrait_men_caravan_princes_male_6 | gfx/leaders/zin/pools/men_caravan_princes_male_6.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |
| zin_stabilo_pelia | Captain Belo Fundo of the Engine Crews | general | GFX_zin_portrait_men_caravan_princes_male_12 | gfx/leaders/zin/pools/men_caravan_princes_male_12.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_stabilo_posio | Sea-Captain Posio Cerano | admiral | GFX_zin_portrait_men_caravan_princes_male_7 | gfx/leaders/zin/pools/men_caravan_princes_male_7.dds | B | source art/source/portraits/v2/v2h_men_003.png (v2) | none accepted (needs a new portrait) |

### TES Teste
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| TES_zin_ruler | Reeve Edovan Selbar | ruler | GFX_zin_portrait_men_teste_valley_folk_male_1 | gfx/leaders/zin/pools/men_teste_valley_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_046.png (v2) | none accepted (needs a new portrait) |
| zin_heir_teste | Aldwin Selbar | ruler | GFX_zin_portrait_men_teste_valley_folk_male_4 | gfx/leaders/zin/pools/men_teste_valley_folk_male_4.dds | B | source art/source/portraits/v4/v4_men_027.png (v4) | none accepted (needs a new portrait) |
| zin_teste_aldan | Aldan of the Granary | advisor | GFX_zin_portrait_men_teste_valley_folk_male_5 | gfx/leaders/zin/pools/men_teste_valley_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_027.png (v4) | none accepted (needs a new portrait) |
| zin_teste_aldemor | Brother Aldemor of the Chapel | advisor | GFX_zin_portrait_men_teste_valley_folk_male_6 | gfx/leaders/zin/pools/men_teste_valley_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_teste_alderic | Alderic of the Rim Path | general | GFX_zin_portrait_men_teste_valley_folk_male_7 | gfx/leaders/zin/pools/men_teste_valley_folk_male_7.dds | B | source art/source/portraits/v4/v4_men_028.png (v4) | none accepted (needs a new portrait) |
| zin_teste_ervec | Ervec Dalren of the Bowmen | general | GFX_zin_portrait_men_teste_valley_folk_male_3 | gfx/leaders/zin/pools/men_teste_valley_folk_male_3.dds | B | source art/source/portraits/v4/v4_men_027.png (v4) | none accepted (needs a new portrait) |
| zin_teste_havoran | Old Havoran of the Hearth-Shrine | advisor | GFX_zin_portrait_men_teste_valley_folk_male_2 | gfx/leaders/zin/pools/men_teste_valley_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_046.png (v2) | none accepted (needs a new portrait) |

### THN Thenon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| THN_zin_ruler | King Cadlic | ruler | GFX_zin_portrait_men_gunwyn_clans_male_3 | gfx/leaders/zin/pools/men_gunwyn_clans_male_3.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_heir_thenon | Cadow ap Cadlic | ruler | GFX_zin_portrait_men_gunwyn_clans_male_11 | gfx/leaders/zin/pools/men_gunwyn_clans_male_11.dds | B | source art/source/portraits/v4/v4_men_006.png (v4) | none accepted (needs a new portrait) |
| zin_thenon_branwyn | Branwyn of the Herds | general | GFX_zin_portrait_men_gunwyn_clans_male_8 | gfx/leaders/zin/pools/men_gunwyn_clans_male_8.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_thenon_olive | Branow of the Groves | advisor | GFX_zin_portrait_men_gunwyn_clans_male_7 | gfx/leaders/zin/pools/men_gunwyn_clans_male_7.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_thenon_ronbo | Bransow of the Ronbo Watch | advisor | GFX_zin_portrait_men_gunwyn_clans_male_5 | gfx/leaders/zin/pools/men_gunwyn_clans_male_5.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_thenon_thenonlaw | Lawspeaker Ilurorn ap Dyfow | advisor | GFX_zin_portrait_men_gunwyn_clans_male_4 | gfx/leaders/zin/pools/men_gunwyn_clans_male_4.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_thenon_tummin | Garlyn of Tummin | general | GFX_zin_portrait_men_gunwyn_clans_male_6 | gfx/leaders/zin/pools/men_gunwyn_clans_male_6.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |

### TLV Tolvael
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| SNS_zin_ruler | King Agnek Agtos | ruler | GFX_zin_portrait_men_free_crowns_north_male_4 | gfx/leaders/zin/pools/men_free_crowns_north_male_4.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_tolvael | Helmund Eshvik | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_tolvael | Ostyan Vikdal | advisor | - | - | D | no portrait block | - |
| zin_regional_tolvael_gord | Hill-Captain Sigvar Gardik | general | GFX_zin_portrait_men_free_crowns_north_male_8 | gfx/leaders/zin/pools/men_free_crowns_north_male_8.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_regional_tolvael_gunnulf | Gunnulf of Kerhil | general | GFX_zin_portrait_men_free_crowns_north_male_9 | gfx/leaders/zin/pools/men_free_crowns_north_male_9.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_regional_tolvael_kesh | Steward Eirbrann Keshdal | advisor | GFX_zin_portrait_men_free_crowns_north_male_6 | gfx/leaders/zin/pools/men_free_crowns_north_male_6.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_regional_tolvael_orlan | Ship-Master Agnolf Orlvik | advisor | GFX_zin_portrait_men_free_crowns_north_male_5 | gfx/leaders/zin/pools/men_free_crowns_north_male_5.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_regional_tolvael_tormik | Tormik Agtos, Heir of the Long Vale | ruler | GFX_zin_portrait_men_free_crowns_north_male_10 | gfx/leaders/zin/pools/men_free_crowns_north_male_10.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_regional_tolvael_vel | Hall-Speaker Eirmar Holmsdal | advisor | GFX_zin_portrait_men_free_crowns_north_male_7 | gfx/leaders/zin/pools/men_free_crowns_north_male_7.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |

### TOL Tolhon
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| TOL_zin_ruler | Prince Agnek Ishor | ruler | GFX_zin_portrait_men_free_crowns_north_male_8 | gfx/leaders/zin/pools/men_free_crowns_north_male_8.dds | B | source art/source/portraits/v2/v2h_men_013.png (v2) | none accepted (needs a new portrait) |
| zin_tolhon_agnmund | Agnmund of Migur | general | GFX_zin_portrait_men_free_crowns_north_male_10 | gfx/leaders/zin/pools/men_free_crowns_north_male_10.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_tolhon_agnur | Old Agnur of the Nets | advisor | GFX_zin_portrait_men_free_crowns_north_male_9 | gfx/leaders/zin/pools/men_free_crowns_north_male_9.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_tolhon_ashorn | Ingrik of Ashorn | admiral | GFX_zin_portrait_men_free_crowns_north_male_2 | gfx/leaders/zin/pools/men_free_crowns_north_male_2.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_tolhon_gunnolf | Gunnolf the Watcher | advisor | GFX_zin_portrait_men_free_crowns_north_male_1 | gfx/leaders/zin/pools/men_free_crowns_north_male_1.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_tolhon_holvik | Holvik Ishor, Heir of the Onp | ruler | GFX_zin_portrait_men_free_crowns_north_male_3 | gfx/leaders/zin/pools/men_free_crowns_north_male_3.dds | B | source art/source/portraits/v2/v2h_men_012.png (v2) | none accepted (needs a new portrait) |
| zin_tolhon_sirtum | Brannvik of the Bridge | advisor | GFX_zin_portrait_men_free_crowns_north_male_11 | gfx/leaders/zin/pools/men_free_crowns_north_male_11.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |

### TOR Tor Luni
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_tor_luni | Heliya of Eldogini | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_tor_luni | Wenini of Felini | advisor | - | - | D | no portrait block | - |
| zin_heir_tor_luni | Lovan of Wefolen | ruler | GFX_zin_portrait_sun_elves_sunhot_western_male_4 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_4.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_regional_godland_boats | Heng of the Pilgrim Boats | admiral | GFX_zin_portrait_men_sunhot_western_male_2 | gfx/leaders/zin/pools/men_sunhot_western_male_2.dds | B | source art/source/portraits/v2/v2h_men_046.png (v2) | none accepted (needs a new portrait) |
| zin_regional_godland_guard | Hengin of the Quarry Guard | general | GFX_zin_portrait_sun_elves_sunhot_western_male_3 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_3.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_regional_godland_hele | Hele of the Noon | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_6 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_6.dds | B | source art/source/portraits/v3/v3_sun_elves_001.png (v3) | none accepted (needs a new portrait) |
| zin_regional_godland_quarry | Elang, Master of the Quarries | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_1 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_1.dds | B | source art/source/portraits/v2/v2_sun_elves_002.png (v2) | none accepted (needs a new portrait) |
| zin_regional_godland_stones | Lovang of the Standing Stones | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_2 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_2.dds | B | source art/source/portraits/v2/v2_sun_elves_002.png (v2) | none accepted (needs a new portrait) |

### TRO Troll Forest
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_troll_forest | Dreska Bazggul | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_troll_forest | Karguk Naghak | advisor | - | - | D | no portrait block | - |
| zin_regional_troll_forest_grumbold | Grumbold Mossback, Eldest of the Cave | advisor | GFX_zin_portrait_trolls_troll_tribes_male_2 | gfx/leaders/zin/pools/trolls_troll_tribes_male_2.dds | B | source art/source/portraits/v2/v2_trolls_001.png (v2) | none accepted (needs a new portrait) |

### VER Verde
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| VER_zin_ruler | Chief Ruan nau Lua | ruler | GFX_zin_portrait_men_southern_islanders_male_9 | gfx/leaders/zin/pools/men_southern_islanders_male_9.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_verde | Nuoyan Ano | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_verde | Yono Tika | advisor | - | - | D | no portrait block | - |
| zin_heir_verde | Lanyo nau Lua | ruler | GFX_zin_portrait_men_southern_islanders_male_2 | gfx/leaders/zin/pools/men_southern_islanders_male_2.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_regional_verde_hills | Lanio of the Hills | general | GFX_zin_portrait_men_southern_islanders_male_12 | gfx/leaders/zin/pools/men_southern_islanders_male_12.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_regional_verde_mangroves | Anui of the Mangroves | advisor | GFX_zin_portrait_men_southern_islanders_male_7 | gfx/leaders/zin/pools/men_southern_islanders_male_7.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_regional_verde_navigators | Anang of the Star Road | admiral | GFX_zin_portrait_men_southern_islanders_male_11 | gfx/leaders/zin/pools/men_southern_islanders_male_11.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_regional_verde_stars | Howi the Star-Reader | advisor | GFX_zin_portrait_men_southern_islanders_male_14 | gfx/leaders/zin/pools/men_southern_islanders_male_14.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |
| zin_regional_verde_timber | Veryo nau Pelo, Master of the Timber | advisor | GFX_zin_portrait_men_southern_islanders_male_10 | gfx/leaders/zin/pools/men_southern_islanders_male_10.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |

### VES Veshazel
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| VES_zin_ruler | Lord Thazael | ruler | GFX_zin_portrait_demons_veshazel_court_male_1 | gfx/leaders/zin/pools/demons_veshazel_court_male_1.dds | B | source art/source/portraits/v2/v2_demons_002.png (v2) | none accepted (needs a new portrait) |
| zin_heir_veshazel | Vorzael the Pact-Bound | ruler | GFX_zin_portrait_demons_veshazel_court_male_4 | gfx/leaders/zin/pools/demons_veshazel_court_male_4.dds | B | source art/source/portraits/v4/v4_demons_002.png (v4) | none accepted (needs a new portrait) |
| zin_veshazel_herald | Vorrek the Pact-Herald | advisor | GFX_zin_portrait_demons_veshazel_court_male_2 | gfx/leaders/zin/pools/demons_veshazel_court_male_2.dds | B | source art/source/portraits/v4/v4_demons_002.png (v4) | none accepted (needs a new portrait) |
| zin_veshazel_khorv | Zarvath the Burning | general | GFX_zin_portrait_demons_veshazel_court_male_3 | gfx/leaders/zin/pools/demons_veshazel_court_male_3.dds | B | source art/source/portraits/v4/v4_demons_002.png (v4) | none accepted (needs a new portrait) |
| zin_veshazel_thralls | Morven Dask, Reeve of the Thralls | advisor | GFX_zin_portrait_men_veshazel_court_male_1 | gfx/leaders/zin/pools/men_veshazel_court_male_1.dds | B | source art/source/portraits/v2/v2h_men_048.png (v2) | none accepted (needs a new portrait) |

### VND Vindael
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| VND_zin_ruler | Speaker Branak Hozen | ruler | GFX_zin_portrait_men_vindael_seafarers_male_2 | gfx/leaders/zin/pools/men_vindael_seafarers_male_2.dds | B | source art/source/portraits/v2/v2h_men_049.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_vindael | Kerdok Vordavair | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_vindael | Branald Fyskarak | advisor | - | - | D | no portrait block | - |
| zin_heir_vindael | Ulvbran Hozen | ruler | GFX_zin_portrait_men_vindael_seafarers_male_1 | gfx/leaders/zin/pools/men_vindael_seafarers_male_1.dds | B | source art/source/portraits/v2/v2h_men_048.png (v2) | none accepted (needs a new portrait) |
| zin_regional_windwaith_bran | Bran the Wind-Reader | advisor | GFX_zin_portrait_men_vindael_seafarers_male_3 | gfx/leaders/zin/pools/men_vindael_seafarers_male_3.dds | B | source art/source/portraits/v2/v2h_men_049.png (v2) | none accepted (needs a new portrait) |
| zin_regional_windwaith_odo | Yorek Margson, Harbour-Warden of Porideon | other | GFX_zin_portrait_men_vindael_seafarers_male_4 | gfx/leaders/zin/pools/men_vindael_seafarers_male_4.dds | B | source art/source/portraits/v2/v2h_men_049.png (v2) | none accepted (needs a new portrait) |
| zin_regional_windwaith_tamsin | Alddok Skarrak, Captain of the Sea-Wardens | other | GFX_zin_portrait_men_vindael_seafarers_male_7 | gfx/leaders/zin/pools/men_vindael_seafarers_male_7.dds | B | source art/source/portraits/v4/v4_men_031.png (v4) | none accepted (needs a new portrait) |
| zin_regional_windwaith_ulvdan | Ulvdan Vaitak, Keeper of the Norrai Pilotage | advisor | GFX_zin_portrait_men_vindael_seafarers_male_5 | gfx/leaders/zin/pools/men_vindael_seafarers_male_5.dds | B | source art/source/portraits/v4/v4_men_030.png (v4) | none accepted (needs a new portrait) |
| zin_regional_windwaith_zenvald | Zenvald of the Coast Watch | general | GFX_zin_portrait_men_vindael_seafarers_male_6 | gfx/leaders/zin/pools/men_vindael_seafarers_male_6.dds | B | source art/source/portraits/v4/v4_men_030.png (v4) | none accepted (needs a new portrait) |

### VRN Varnondor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| VRN_zin_ruler | King Oslin IX | ruler | GFX_zin_portrait_men_gunwyn_clans_male_7 | gfx/leaders/zin/pools/men_gunwyn_clans_male_7.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_varnondor | Gwilwyn Brennith | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_varnondor | Branow Rookith | advisor | - | - | D | no portrait block | - |
| zin_regional_varnondor_herwyn | Prince Herwyn | ruler | GFX_zin_portrait_men_gunwyn_clans_male_11 | gfx/leaders/zin/pools/men_gunwyn_clans_male_11.dds | B | source art/source/portraits/v4/v4_men_006.png (v4) | none accepted (needs a new portrait) |
| zin_regional_varnondor_ruaryn | Old Ruaryn of the Lanterns | advisor | GFX_zin_portrait_men_gunwyn_clans_male_8 | gfx/leaders/zin/pools/men_gunwyn_clans_male_8.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_regional_varnondor_sarnow | Sarnow the Envoy | advisor | GFX_zin_portrait_men_gunwyn_clans_male_9 | gfx/leaders/zin/pools/men_gunwyn_clans_male_9.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |
| zin_regional_varnondor_tomas | Cape-Warden Gwerow Rawdith | other | GFX_zin_portrait_men_gunwyn_clans_male_10 | gfx/leaders/zin/pools/men_gunwyn_clans_male_10.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |
| zin_regional_varnondor_varlibo | Branlic of Varlibo | advisor | GFX_zin_portrait_men_gunwyn_clans_male_5 | gfx/leaders/zin/pools/men_gunwyn_clans_male_5.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |

### WAH Wahatud
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| WAH_zin_ruler | Alod ben Nurud, Keeper of the Moot | ruler | GFX_zin_portrait_men_wahatud_oasis_folk_male_5 | gfx/leaders/zin/pools/men_wahatud_oasis_folk_male_5.dds | B | source art/source/portraits/v4/v4_men_031.png (v4) | none accepted (needs a new portrait) |
| zin_heir_wahatud | Barqan ben Shinud | ruler | GFX_zin_portrait_men_wahatud_oasis_folk_male_4 | gfx/leaders/zin/pools/men_wahatud_oasis_folk_male_4.dds | B | source art/source/portraits/v4/v4_men_031.png (v4) | none accepted (needs a new portrait) |
| zin_wahatud_dunes | Alodiq of the Dune Roads | general | GFX_zin_portrait_men_wahatud_oasis_folk_male_7 | gfx/leaders/zin/pools/men_wahatud_oasis_folk_male_7.dds | B | source art/source/portraits/v4/v4_men_032.png (v4) | none accepted (needs a new portrait) |
| zin_wahatud_guides | Tumar of Wahat-Rakh | advisor | GFX_zin_portrait_men_wahatud_oasis_folk_male_1 | gfx/leaders/zin/pools/men_wahatud_oasis_folk_male_1.dds | B | source art/source/portraits/v2/v2h_men_049.png (v2) | none accepted (needs a new portrait) |
| zin_wahatud_mothers | Alodim ben Shinud, Clan-Father | advisor | GFX_zin_portrait_men_wahatud_oasis_folk_male_6 | gfx/leaders/zin/pools/men_wahatud_oasis_folk_male_6.dds | B | source art/source/portraits/v4/v4_men_032.png (v4) | none accepted (needs a new portrait) |
| zin_wahatud_riders | Barqud of the Four Strings | general | GFX_zin_portrait_men_wahatud_oasis_folk_male_3 | gfx/leaders/zin/pools/men_wahatud_oasis_folk_male_3.dds | B | source art/source/portraits/v4/v4_men_031.png (v4) | none accepted (needs a new portrait) |
| zin_wahatud_water | Nurak the Water-Seller | advisor | GFX_zin_portrait_men_wahatud_oasis_folk_male_2 | gfx/leaders/zin/pools/men_wahatud_oasis_folk_male_2.dds | B | source art/source/portraits/v2/v2h_men_050.png (v2) | none accepted (needs a new portrait) |

### WEN Wennarith
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| WEN_zin_ruler | Warden-Speaker Branow of the Datidon Ferry | ruler | GFX_zin_portrait_men_girdon_wardens_male_1 | gfx/leaders/zin/pools/men_girdon_wardens_male_1.dds | B | source art/source/portraits/v2/v2h_men_014.png (v2) | none accepted (needs a new portrait) |
| zin_heir_wennarith | Ruarow of the Datidon | ruler | GFX_zin_portrait_men_girdon_wardens_male_2 | gfx/leaders/zin/pools/men_girdon_wardens_male_2.dds | B | source art/source/portraits/v2/v2h_men_015.png (v2) | none accepted (needs a new portrait) |
| zin_wennarith_bond | Garith of the Warden-Bond | advisor | GFX_zin_portrait_men_girdon_wardens_male_4 | gfx/leaders/zin/pools/men_girdon_wardens_male_4.dds | B | source art/source/portraits/v3/v3_men_001.png (v3) | none accepted (needs a new portrait) |
| zin_wennarith_branorn | Branorn of the Bend | admiral | GFX_zin_portrait_men_girdon_wardens_male_7 | gfx/leaders/zin/pools/men_girdon_wardens_male_7.dds | B | source art/source/portraits/v4/v4_men_004.png (v4) | none accepted (needs a new portrait) |
| zin_wennarith_pernogon | Ruarith of the Pernogon Bend | advisor | GFX_zin_portrait_men_girdon_wardens_male_3 | gfx/leaders/zin/pools/men_girdon_wardens_male_3.dds | B | source art/source/portraits/v2/v2h_men_015.png (v2) | none accepted (needs a new portrait) |
| zin_wennarith_rivers | Dafyth of the River Guard | general | GFX_zin_portrait_men_girdon_wardens_male_5 | gfx/leaders/zin/pools/men_girdon_wardens_male_5.dds | B | source art/source/portraits/v4/v4_men_004.png (v4) | none accepted (needs a new portrait) |

### WER Werlendor
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| WER_zin_ruler | King Dyfric | ruler | GFX_zin_portrait_men_gunwyn_clans_male_6 | gfx/leaders/zin/pools/men_gunwyn_clans_male_6.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_heir_werlendor | Dyfow ap Dyfric | ruler | GFX_zin_portrait_men_gunwyn_clans_male_10 | gfx/leaders/zin/pools/men_gunwyn_clans_male_10.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |
| zin_werlendor_branwyn | Branwyn of the North-West Shore | admiral | GFX_zin_portrait_men_gunwyn_clans_male_2 | gfx/leaders/zin/pools/men_gunwyn_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_016.png (v2) | none accepted (needs a new portrait) |
| zin_werlendor_brennow | Brennow of the Hills | advisor | GFX_zin_portrait_men_gunwyn_clans_male_8 | gfx/leaders/zin/pools/men_gunwyn_clans_male_8.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |
| zin_werlendor_emryn | Emryn of the Coast-Steadings | general | GFX_zin_portrait_men_gunwyn_clans_male_9 | gfx/leaders/zin/pools/men_gunwyn_clans_male_9.dds | B | source art/source/portraits/v2/v2h_men_018.png (v2) | none accepted (needs a new portrait) |
| zin_werlendor_tarow | Tarow of the Erg | advisor | GFX_zin_portrait_men_gunwyn_clans_male_7 | gfx/leaders/zin/pools/men_gunwyn_clans_male_7.dds | B | source art/source/portraits/v2/v2h_men_017.png (v2) | none accepted (needs a new portrait) |

### WIL Wild Lands
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| WIL_zin_ruler | Winter-Holder Ghashnag | ruler | GFX_zin_portrait_orcs_wild_holds_male_4 | gfx/leaders/zin/pools/orcs_wild_holds_male_4.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_heir_wild_lands | Ghashrok of the Doltu | ruler | GFX_zin_portrait_orcs_wild_holds_male_1 | gfx/leaders/zin/pools/orcs_wild_holds_male_1.dds | B | source art/source/portraits/v2/v2_orcs_006.png (v2) | none accepted (needs a new portrait) |
| zin_wild_lands_camp | Zhurgul of the Second Camp | general | GFX_zin_portrait_orcs_wild_holds_male_6 | gfx/leaders/zin/pools/orcs_wild_holds_male_6.dds | B | source art/source/portraits/v4/v4_orcs_003.png (v4) | none accepted (needs a new portrait) |
| zin_wild_lands_doltu | Skurmag of the Doltu | advisor | GFX_zin_portrait_orcs_wild_holds_male_5 | gfx/leaders/zin/pools/orcs_wild_holds_male_5.dds | B | source art/source/portraits/v4/v4_orcs_003.png (v4) | none accepted (needs a new portrait) |
| zin_wild_lands_moor | Bordgor of the Moor | general | GFX_zin_portrait_orcs_wild_holds_male_7 | gfx/leaders/zin/pools/orcs_wild_holds_male_7.dds | B | source art/source/portraits/v4/v4_orcs_004.png (v4) | none accepted (needs a new portrait) |

### WND Windy Lands
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| WND_zin_ruler | Cape-Lord Benaios of Sondor | ruler | GFX_zin_portrait_men_corsair_lords_male_5 | gfx/leaders/zin/pools/men_corsair_lords_male_5.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_heir_windy_lands | Benarai of Sondor | ruler | GFX_zin_portrait_men_corsair_lords_male_3 | gfx/leaders/zin/pools/men_corsair_lords_male_3.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_windy_lands_amarelo | Aros of Amarelo | general | GFX_zin_portrait_men_corsair_lords_male_4 | gfx/leaders/zin/pools/men_corsair_lords_male_4.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_windy_lands_arpos | Hesaros of Arpos | advisor | GFX_zin_portrait_men_corsair_lords_male_6 | gfx/leaders/zin/pools/men_corsair_lords_male_6.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |
| zin_windy_lands_cheko | Aron of Cheko | advisor | GFX_zin_portrait_men_corsair_lords_male_2 | gfx/leaders/zin/pools/men_corsair_lords_male_2.dds | B | source art/source/portraits/v2/v2h_men_008.png (v2) | none accepted (needs a new portrait) |
| zin_windy_lands_kites | Arai of the Kites | advisor | GFX_zin_portrait_men_corsair_lords_male_1 | gfx/leaders/zin/pools/men_corsair_lords_male_1.dds | B | source art/source/portraits/v2/v2h_men_007.png (v2) | none accepted (needs a new portrait) |
| zin_windy_lands_wreckers | Kusai the Wrecker | admiral | GFX_zin_portrait_men_corsair_lords_male_7 | gfx/leaders/zin/pools/men_corsair_lords_male_7.dds | B | source art/source/portraits/v2/v2h_men_009.png (v2) | none accepted (needs a new portrait) |

### WOQ Woqood
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| WOQ_zin_ruler | Harpoon-Speaker Alodim ben Nurek | ruler | GFX_zin_portrait_men_woqood_sealers_male_5 | gfx/leaders/zin/pools/men_woqood_sealers_male_5.dds | B | source art/source/portraits/v4/v4_men_035.png (v4) | none accepted (needs a new portrait) |
| zin_heir_woqood | Nurek ben Alodim | ruler | GFX_zin_portrait_men_woqood_sealers_male_4 | gfx/leaders/zin/pools/men_woqood_sealers_male_4.dds | B | source art/source/portraits/v4/v4_men_034.png (v4) | none accepted (needs a new portrait) |
| zin_woqood_boats | Alodiq of the Boat Clans | admiral | GFX_zin_portrait_men_woqood_sealers_male_7 | gfx/leaders/zin/pools/men_woqood_sealers_male_7.dds | B | source art/source/portraits/v4/v4_men_035.png (v4) | none accepted (needs a new portrait) |
| zin_woqood_furs | Alod ben Tumud of the Fur Trade | advisor | GFX_zin_portrait_men_woqood_sealers_male_6 | gfx/leaders/zin/pools/men_woqood_sealers_male_6.dds | B | source art/source/portraits/v4/v4_men_035.png (v4) | none accepted (needs a new portrait) |
| zin_woqood_grounds | Melim of the Seal Grounds | advisor | GFX_zin_portrait_men_woqood_sealers_male_1 | gfx/leaders/zin/pools/men_woqood_sealers_male_1.dds | B | source art/source/portraits/v2/v2h_men_052.png (v2) | none accepted (needs a new portrait) |
| zin_woqood_harpoons | Tumak of the Harpooners | general | GFX_zin_portrait_men_woqood_sealers_male_3 | gfx/leaders/zin/pools/men_woqood_sealers_male_3.dds | B | source art/source/portraits/v4/v4_men_034.png (v4) | none accepted (needs a new portrait) |
| zin_woqood_ice | Barak the Ice-Reader | advisor | GFX_zin_portrait_men_woqood_sealers_male_2 | gfx/leaders/zin/pools/men_woqood_sealers_male_2.dds | B | source art/source/portraits/v2/v2h_men_053.png (v2) | none accepted (needs a new portrait) |

### WOR Worshipdom
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_aurevan | Aurevan the Deliverer | ruler | GFX_zin_portrait_zin_aurevan | gfx/leaders/zin/lore/zin_aurevan.dds | B | source art/source/design_refs/aurevan_a.png (design_ref) | none found |
| zin_cmd_air_worshipdom | Siriean Hyalael | advisor | - | - | D | no portrait block | - |
| zin_cmd_army_worshipdom | Tavithil Lozariel | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_1_worshipdom | Lusion Laethion | advisor | - | - | D | no portrait block | - |
| zin_cmd_marshal_2_worshipdom | Lornian Orne | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_worshipdom | Dorniel Tororin | advisor | - | - | D | no portrait block | - |
| zin_cmd_navy_worshipdom | Siriian Kaerorin | advisor | - | - | D | no portrait block | - |
| zin_corvel | Corvel, Master of Couriers | other | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_ilvane | Ilvane, High Confessor | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_kessarion | Kessarion the Envoy | other | GFX_zin_portrait_men_male_1 | gfx/leaders/zin/men_male_1.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_ossar | Magister Velan Ossar | other | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_sevrin | Sevrin the Unending | other | GFX_zin_portrait_men_male_2 | gfx/leaders/zin/men_male_2.dds | B | legacy generic people portrait (not in plan) | none found |

### WRL Worlond
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| WRL_zin_ruler | Lord Yorvan Hozening | ruler | GFX_zin_portrait_men_ice_clans_male_17 | gfx/leaders/zin/pools/men_ice_clans_male_17.dds | B | source art/source/portraits/v2/v2h_men_023.png (v2) | none accepted (needs a new portrait) |
| zin_worlond_alddok | Alddok Hozening, Walker of the Road | ruler | GFX_zin_portrait_men_ice_clans_male_9 | gfx/leaders/zin/pools/men_ice_clans_male_9.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_worlond_branak | Branak Vordak, Reeve of the Timber Contracts | advisor | GFX_zin_portrait_men_ice_clans_male_10 | gfx/leaders/zin/pools/men_ice_clans_male_10.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_worlond_brannim | Brannim Tarvson, Keeper of the Waystations | advisor | GFX_zin_portrait_men_ice_clans_male_18 | gfx/leaders/zin/pools/men_ice_clans_male_18.dds | B | source art/source/portraits/v2/v2h_men_023.png (v2) | none accepted (needs a new portrait) |
| zin_worlond_kolvi | Old Kolvi | advisor | GFX_zin_portrait_men_ice_clans_male_19 | gfx/leaders/zin/pools/men_ice_clans_male_19.dds | B | source art/source/portraits/v3/v3_men_002.png (v3) | none accepted (needs a new portrait) |
| zin_worlond_stenor | Stenor Kelak, Captain of the Stage Guards | general | GFX_zin_portrait_men_ice_clans_male_2 | gfx/leaders/zin/pools/men_ice_clans_male_2.dds | B | source art/source/portraits/v2/v2h_men_019.png (v2) | none accepted (needs a new portrait) |

### XIS Xison
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| XIS_zin_ruler | Speaker Ezhim Esroming | ruler | GFX_zin_portrait_men_ice_clans_male_8 | gfx/leaders/zin/pools/men_ice_clans_male_8.dds | B | source art/source/portraits/v2/v2h_men_020.png (v2) | none accepted (needs a new portrait) |
| zin_heir_xison | Ezhvar Esroming | ruler | GFX_zin_portrait_men_ice_clans_male_14 | gfx/leaders/zin/pools/men_ice_clans_male_14.dds | B | source art/source/portraits/v2/v2h_men_022.png (v2) | none accepted (needs a new portrait) |
| zin_xison_aldor | Aldor Brandsdot, Reeve of the Tolls | advisor | GFX_zin_portrait_men_ice_clans_male_17 | gfx/leaders/zin/pools/men_ice_clans_male_17.dds | B | source art/source/portraits/v2/v2h_men_023.png (v2) | none accepted (needs a new portrait) |
| zin_xison_branak | Branak of Rion | general | GFX_zin_portrait_men_ice_clans_male_18 | gfx/leaders/zin/pools/men_ice_clans_male_18.dds | B | source art/source/portraits/v2/v2h_men_023.png (v2) | none accepted (needs a new portrait) |
| zin_xison_ezhkol | Ezhkol the Gatekeeper | general | GFX_zin_portrait_men_ice_clans_male_11 | gfx/leaders/zin/pools/men_ice_clans_male_11.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_xison_grinvak | Grinvak Haelson, Warden of the High Road | advisor | GFX_zin_portrait_men_ice_clans_male_10 | gfx/leaders/zin/pools/men_ice_clans_male_10.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |
| zin_xison_haldek | Old Haldek of Norrak | advisor | GFX_zin_portrait_men_ice_clans_male_9 | gfx/leaders/zin/pools/men_ice_clans_male_9.dds | B | source art/source/portraits/v2/v2h_men_021.png (v2) | none accepted (needs a new portrait) |

### YEI Yeti Lands
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| YEI_zin_ruler | Grumhal the Eldest | ruler | GFX_zin_portrait_yeti_yeti_clans_male_1 | gfx/leaders/zin/pools/yeti_yeti_clans_male_1.dds | B | source art/source/portraits/v2/v2_yeti_001.png (v2) | none accepted (needs a new portrait) |
| zin_cmd_army_yeti_lands | Ezhdok Fyskarak | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_yeti_lands | Zorak Dervair | advisor | - | - | D | no portrait block | - |
| zin_heir_yeti_lands | Ruughal the Singer | ruler | GFX_zin_portrait_yeti_yeti_clans_male_6 | gfx/leaders/zin/pools/yeti_yeti_clans_male_6.dds | B | source art/source/portraits/v4/v4_yeti_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_yeti_lands_garam | Garam Who Remembers | other | GFX_zin_portrait_yeti_yeti_clans_male_7 | gfx/leaders/zin/pools/yeti_yeti_clans_male_7.dds | B | source art/source/portraits/v4/v4_yeti_003.png (v4) | none accepted (needs a new portrait) |
| zin_regional_yeti_lands_mhorum | Mhorum the Dark | general | GFX_zin_portrait_yeti_yeti_clans_male_5 | gfx/leaders/zin/pools/yeti_yeti_clans_male_5.dds | B | source art/source/portraits/v4/v4_yeti_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_yeti_lands_nahlum | Nahlum the Voucher | advisor | GFX_zin_portrait_yeti_yeti_clans_male_2 | gfx/leaders/zin/pools/yeti_yeti_clans_male_2.dds | B | source art/source/portraits/v2/v2_yeti_001.png (v2) | none accepted (needs a new portrait) |
| zin_regional_yeti_lands_oruk | Ghoram Long-Stride, Runner of the Shelf | other | GFX_zin_portrait_yeti_yeti_clans_male_4 | gfx/leaders/zin/pools/yeti_yeti_clans_male_4.dds | B | source art/source/portraits/v4/v4_yeti_002.png (v4) | none accepted (needs a new portrait) |
| zin_regional_yeti_lands_ruughar | Ruughar the Hunt-Caller | advisor | GFX_zin_portrait_yeti_yeti_clans_male_3 | gfx/leaders/zin/pools/yeti_yeti_clans_male_3.dds | B | source art/source/portraits/v2/v2_yeti_002.png (v2) | none accepted (needs a new portrait) |

### YEN Yeni Alang
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| zin_cmd_army_yeni_alang | Soya of Iselini | advisor | - | - | D | no portrait block | - |
| zin_cmd_master_yeni_alang | Senili of Ornang | advisor | - | - | D | no portrait block | - |
| zin_heir_yeni_alang | Wenel of Sudoni | ruler | GFX_zin_portrait_sun_elves_sunhot_western_male_2 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_2.dds | B | source art/source/portraits/v2/v2_sun_elves_002.png (v2) | none accepted (needs a new portrait) |
| zin_regional_heaven_guard | Elin of Sudoni | general | GFX_zin_portrait_sun_elves_sunhot_western_male_1 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_1.dds | B | source art/source/portraits/v2/v2_sun_elves_002.png (v2) | none accepted (needs a new portrait) |
| zin_regional_heaven_levy | Hele of the Terrace Levy | general | GFX_zin_portrait_men_sunhot_western_male_2 | gfx/leaders/zin/pools/men_sunhot_western_male_2.dds | B | source art/source/portraits/v2/v2h_men_046.png (v2) | none accepted (needs a new portrait) |
| zin_regional_heaven_roll | Elan, Keeper of the Roll | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_5 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_5.dds | B | source art/source/portraits/v2/v2_sun_elves_003.png (v2) | none accepted (needs a new portrait) |
| zin_regional_heaven_terraces | Ranga of the Terraces | advisor | GFX_zin_portrait_men_sunhot_western_male_1 | gfx/leaders/zin/pools/men_sunhot_western_male_1.dds | B | source art/source/portraits/v2/v2h_men_045.png (v2) | none accepted (needs a new portrait) |
| zin_regional_heaven_watch | Elang of the High Watch | advisor | GFX_zin_portrait_sun_elves_sunhot_western_male_6 | gfx/leaders/zin/pools/sun_elves_sunhot_western_male_6.dds | B | source art/source/portraits/v3/v3_sun_elves_001.png (v3) | none accepted (needs a new portrait) |

### YON Yongyong
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| YON_zin_ruler | Elder Howo nau Yongwa | ruler | GFX_zin_portrait_men_southern_islanders_male_11 | gfx/leaders/zin/pools/men_southern_islanders_male_11.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |
| zin_heir_yongyong | Tonyo nau Yongwa | ruler | GFX_zin_portrait_men_southern_islanders_male_5 | gfx/leaders/zin/pools/men_southern_islanders_male_5.dds | B | source art/source/portraits/v2/v2h_men_041.png (v2) | none accepted (needs a new portrait) |
| zin_yongyong_lagoon | Yonang of the Lagoon | admiral | GFX_zin_portrait_men_southern_islanders_male_4 | gfx/leaders/zin/pools/men_southern_islanders_male_4.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_yongyong_sand | Howa of Suna Pilu | general | GFX_zin_portrait_men_southern_islanders_male_13 | gfx/leaders/zin/pools/men_southern_islanders_male_13.dds | B | source art/source/portraits/v2/v2h_men_043.png (v2) | none accepted (needs a new portrait) |
| zin_yongyong_shell | Koranyo nau Jingar, Master of the Shell-Carvers | advisor | GFX_zin_portrait_men_southern_islanders_male_2 | gfx/leaders/zin/pools/men_southern_islanders_male_2.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_yongyong_stone | Tonkan of Yongrost | advisor | GFX_zin_portrait_men_southern_islanders_male_3 | gfx/leaders/zin/pools/men_southern_islanders_male_3.dds | B | source art/source/portraits/v2/v2h_men_040.png (v2) | none accepted (needs a new portrait) |
| zin_yongyong_traps | Anui nau Torsor, Keeper of the Fish-Traps | advisor | GFX_zin_portrait_men_southern_islanders_male_12 | gfx/leaders/zin/pools/men_southern_islanders_male_12.dds | B | source art/source/portraits/v2/v2h_men_042.png (v2) | none accepted (needs a new portrait) |

### ZRG Zarghoroth
| Character id | Name | Role | Sprite | Texture | Class | Reason | Newer accepted source |
|---|---|---|---|---|---|---|---|
| ZRG_zin_ruler | Dulgor of the Anvil | ruler | GFX_zin_portrait_orcs_male_2 | gfx/leaders/zin/orcs_male_2.dds | B | legacy generic people portrait (not in plan) | none found |
| zin_zrg_britduth | Britduth, Keeper of the Hold Ledger | advisor | GFX_zin_portrait_orcs_iron_clans_male_1 | gfx/leaders/zin/pools/orcs_iron_clans_male_1.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png; the source file now differs (accepted sha a280b04c3b...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png |
| zin_zrg_ghorash | Ghorash of the Forge Marks | advisor | GFX_zin_portrait_orcs_iron_clans_male_2 | gfx/leaders/zin/pools/orcs_iron_clans_male_2.dds | B | shipped DDS built from an older art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png; the source file now differs (accepted sha bc69e865c2...) | art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png |

## 3. Accepted v5 sources not wired to any character or pool

Accepted, current and not in any pool, named, emblem or addition: 76 pictures. 40 of them are the v5/legacy singles, which the generic sprites do use (see class B), so they are not orphaned. The other 36 are listed here:

- art/source/portraits/v5/elves/elves_living_forest_elves_male_1_k118.png
- art/source/portraits/v5/elves/elves_living_forest_elves_male_2_k118.png
- art/source/portraits/v5/elves/elves_lozo_loremasters_male_1_k118.png
- art/source/portraits/v5/elves/elves_lozo_loremasters_male_2_k118.png
- art/source/portraits/v5/held_n124/n110_angel_card49-v4.png
- art/source/portraits/v5/held_n124/n110_angel_card50-v1.png
- art/source/portraits/v5/held_n124/n110_angel_cloudsea-v1.png
- art/source/portraits/v5/held_n124/n110_angel_stones-v3.png
- art/source/portraits/v5/held_n124/n110_angel_watcher-v2.png
- art/source/portraits/v5/held_n124/n110_elf_ane_f_lake-v1.png
- art/source/portraits/v5/held_n124/n110_elf_dnl_velaeth-v1.png
- art/source/portraits/v5/held_n124/n110_elf_hrr_f_queen-v2.png
- art/source/portraits/v5/held_n124/n110_elf_mag_f_listener-v1.png
- art/source/portraits/v5/held_n124/n110_elf_nlr_f_warden-v1.png
- art/source/portraits/v5/held_n124/n110_elf_yav_f_keeper-v1.png
- art/source/portraits/v5/held_n124/n110_sun_f_crane-v1.png
- art/source/portraits/v5/held_n124/n110_sun_f_healer-v2.png
- art/source/portraits/v5/held_n124/n110_sun_f_hol-v1.png
- art/source/portraits/v5/held_n124/n110_sun_f_musician-v1.png
- art/source/portraits/v5/held_n124/n110_sun_f_noondoor-v1.png
- art/source/portraits/v5/held_n124/n110_sun_f_shipwright-v1.png
- art/source/portraits/v5/held_n124/n110_sun_f_stone-v1.png
- art/source/portraits/v5/held_n124/n110_sun_f_terrace-v1.png
- art/source/portraits/v5/held_n124/n110_sun_m_scholar-v1.png
- art/source/portraits/v5/men/men_lake_aenoran_female_1_k118.png
- art/source/portraits/v5/men/men_lake_aenoran_female_2_k118.png
- art/source/portraits/v5/named/zin_aurevan_k126.png
- art/source/portraits/v5/named/zin_einar_companion_1.png
- art/source/portraits/v5/named/zin_einar_companion_2.png
- art/source/portraits/v5/named/zin_einar_crowned.png
- art/source/portraits/v5/named/zin_einar_maimed.png
- art/source/portraits/v5/unknown/unknown_faceless_k136.png
- art/source/portraits/v5/unknown/unknown_hooded_man_k136.png
- art/source/portraits/v5/unknown/unknown_hooded_woman_k136.png
- art/source/portraits/v5/unknown/unknown_marshal_k136.png
- art/source/portraits/v5/unknown/unknown_operative_k136.png

## 4. Class B characters with no accepted newer source, by people and culture

| Pool (culture.people.sex) or generic sprite | Characters |
|---|---|
| ice_clans.men.male | 57 |
| chart_islanders.men.male | 49 |
| southern_islanders.men.male | 46 |
| caravan_princes.men.male | 42 |
| free_crowns_north.men.male | 42 |
| gunwyn_clans.men.male | 35 |
| river_kings.men.male | 28 |
| corsair_lords.men.male | 28 |
| west_delvers.dwarves.male | 26 |
| western_guilds.men.male | 22 |
| lake_road_cities.men.male | 21 |
| ember_freeholds.men.male | 21 |
| dondor_brutes.men.male | 20 |
| sunhot_western.sun_elves.male | 19 |
| wild_holds.orcs.male | 18 |
| vale_folk.men.male | 18 |
| march_folk.men.male | 17 |
| vindael_seafarers.men.male | 14 |
| GFX_zin_portrait_men_male_1 | 13 |
| teste_valley_folk.men.male | 13 |
| redbark_tribes.men.male | 13 |
| quay_folk.men.male | 12 |
| girdon_wardens.men.male | 12 |
| steppe_rider.men.male | 10 |
| GFX_zin_portrait_men_male_2 | 9 |
| reindeer_clans.men.male | 9 |
| red_lands_tribunes.men.male | 8 |
| yeti_clans.yeti.male | 7 |
| woqood_sealers.men.male | 7 |
| orato_fishers.men.male | 7 |
| miaed_pass_lords.men.male | 7 |
| goodin_sunfolk.men.male | 7 |
| selen_ranger.men.male | 7 |
| isle_houses.men.male | 7 |
| strait_folk.men.male | 7 |
| wall_delvers.dwarves.male | 7 |
| wahatud_oasis_folk.men.male | 7 |
| GFX_zin_portrait_orcs_male_1 | 6 |
| GFX_zin_portrait_orcs_male_2 | 6 |
| melkgard_warlords.men.male | 6 |
| naamis_sea_crown.men.male | 6 |
| veiled_folk.men.male | 6 |
| sunhot_western.men.male | 5 |
| veshazel_court.demons.male | 4 |
| kilinti_ents.men.male | 3 |
| hill_giants.men.male | 2 |
| GFX_zin_portrait_men_female_2 | 2 |
| GFX_zin_portrait_the_dead_male_2 | 1 |
| GFX_zin_portrait_the_dead_female_1 | 1 |
| zin_varner | 1 |
| zin_golbran | 1 |
| veshazel_court.men.male | 1 |
| troll_tribes.trolls.male | 1 |
| naamis_sea_crown.men.female | 1 |
| caravan_princes.men.female | 1 |
| NET_zin_ruler | 1 |
| ABY_zin_ruler | 1 |
| sunhot_isles.men.male | 1 |
| zin_lorien | 1 |
| zin_aurevan | 1 |
| AEN_zin_ruler | 1 |
| zin_bastian | 1 |
| zin_luisa | 1 |
| veiled_folk.men.female | 1 |
| GFX_zin_portrait_men_female_1 | 1 |
| hearth_folk.men.male | 1 |
| western_guilds.unknown.male | 1 |

## 5. Stale builds (shipped DDS older than its accepted source)

- zin_heir_portogalor (POT): sprite GFX_zin_portrait_orcs_sea_orcs_male_7 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_sea_orcs_male_7.png
- zin_heir_dark_gate (DRK): sprite GFX_zin_portrait_orcs_volcano_clans_male_1 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_volcano_clans_male_1.png
- zin_belonton_gull (BLN): sprite GFX_zin_portrait_orcs_sea_orcs_male_7 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_sea_orcs_male_7.png
- BOR_zin_ruler (BOR): sprite GFX_zin_portrait_orcs_iron_clans_male_1 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png
- zin_regional_bordon_krugg (BOR): sprite GFX_zin_portrait_orcs_iron_clans_male_2 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png
- zin_regional_dreson_varga (DRE): sprite GFX_zin_portrait_orcs_iron_clans_male_1 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png
- zin_regional_dulundur_ugmar (DUL): sprite GFX_zin_portrait_orcs_iron_clans_male_1 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png
- DAK_zin_ruler (DAK): sprite GFX_zin_portrait_orcs_iron_clans_male_2 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png
- zin_skragdurg_raft (SKR): sprite GFX_zin_portrait_orcs_iron_clans_male_2 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png
- zin_britadon_moot (BRT): sprite GFX_zin_portrait_orcs_iron_clans_male_1 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png
- zin_britadon_ore (BRT): sprite GFX_zin_portrait_orcs_iron_clans_male_2 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png
- zin_zrg_britduth (ZRG): sprite GFX_zin_portrait_orcs_iron_clans_male_1 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_1.png
- zin_zrg_ghorash (ZRG): sprite GFX_zin_portrait_orcs_iron_clans_male_2 built from an older source; newer accepted source art/source/portraits/v5/orcs/orcs_iron_clans_male_2.png

## 6. Characters whose staged sprite differs from the plan now

- zin_ilvane (zin_afrit_council.txt): staged GFX_zin_portrait_men_male_1; plan now GFX_zin_portrait_men_zilin_pilgrims_male_1
- zin_corvel (zin_afrit_council.txt): staged GFX_zin_portrait_men_male_2; plan now GFX_zin_portrait_men_zilin_pilgrims_male_2
- zin_sevrin (zin_afrit_council.txt): staged GFX_zin_portrait_men_male_2; plan now GFX_zin_portrait_men_zilin_pilgrims_male_6
- zin_kessarion (zin_afrit_council.txt): staged GFX_zin_portrait_men_male_1; plan now GFX_zin_portrait_men_zilin_pilgrims_male_3
- zin_ossar (zin_afrit_council.txt): staged GFX_zin_portrait_men_male_2; plan now GFX_zin_portrait_men_zilin_pilgrims_male_4
- zin_goldoroth_bredo (zin_dark.txt): staged GFX_zin_portrait_orcs_male_1; plan now GFX_zin_portrait_orcs_volcano_clans_male_1
- zin_goldoroth_sungor (zin_dark.txt): staged GFX_zin_portrait_orcs_male_2; plan now GFX_zin_portrait_orcs_volcano_clans_male_2
- zin_goldoroth_britag (zin_dark.txt): staged GFX_zin_portrait_orcs_male_1; plan now GFX_zin_portrait_orcs_volcano_clans_male_3
- zin_goldoroth_bord (zin_dark.txt): staged GFX_zin_portrait_orcs_male_2; plan now GFX_zin_portrait_orcs_volcano_clans_male_5
- zin_goldoroth_snikkit (zin_dark.txt): staged GFX_zin_portrait_orcs_male_2; plan now GFX_zin_portrait_goblins_volcano_clans_male_1
- zin_goldoroth_rask (zin_dark.txt): staged GFX_zin_portrait_orcs_male_1; plan now GFX_zin_portrait_orcs_volcano_clans_male_4
- zin_volgan_ember_herald (zin_dominion.txt): staged GFX_zin_portrait_the_dead_male_2; plan now GFX_zin_portrait_spirits_grave_hosts_male_1
- zin_volgan_grave_warden (zin_dominion.txt): staged GFX_zin_portrait_the_dead_female_1; plan now GFX_zin_portrait_the_dead_grave_hosts_male_6
- zin_volgan_ghorvak (zin_dominion.txt): staged GFX_zin_portrait_orcs_male_1; plan now GFX_zin_portrait_ogres_grave_hosts_male_1
- zin_mirolon_maeric (zin_dominion.txt): staged GFX_zin_portrait_men_male_2; plan now GFX_zin_portrait_men_mirolon_wardens_male_7
- zin_mirolon_almon (zin_dominion.txt): staged GFX_zin_portrait_men_male_1; plan now GFX_zin_portrait_men_mirolon_wardens_male_11
- zin_mirolon_hadric (zin_dominion.txt): staged GFX_zin_portrait_men_male_1; plan now GFX_zin_portrait_men_mirolon_wardens_male_1

# Audit of the portraits and flags (21 November 2026)

Status: Phase 1 audit report for the owner's brief of 21 November 2026 (`docs/specs/owner_brief_20261121.md`, sections 10 and 13).
It changes nothing in the mod: no file under `gfx/`, `interface/`, `art/source/`, `tools/` or `common/` was written, nothing was committed, staged or built, and the game was not started.
Its own files are this report, the pictures under `docs/plans/audit_20261121/art_pictures/` (40 JPEG files) and the concept samples under `docs/plans/audit_20261121/art_concepts/`, which are proposals and are not installed.

How the judgements were made:

- **By eye**: every one of the 1,098 portrait files was looked at on 19 contact sheets of at most 60 thumbnails (120 by 162 pixels each), and every one of the 312 flags on six sheets of 60 at twice the game's large size, with the small flag inset; the classes below are mine, sheet by sheet.
- **By measure**: the mean brightness of the top band and the upper side strips of each portrait was used only to cross-check the eye (it flagged 12 disagreements, which were looked at again at full size and settled by eye); flag legibility at the medium and small sizes was measured (charge coverage and luminance contrast at 41 by 26, centre-against-field colour distance at 10 by 7, and pairwise colour distance between all small flags).
- **From data**: characters from `common/characters/*.txt`, sprites from `interface/*.gfx`, realm of each character from `recruit_character` in `history/countries/*.txt`, realm size from state owners in `history/states/*.txt`, heraldry from `tools/content/data/world/heraldry.json` and `heraldry_additions.json`, prompts from `art/source/provenance.jsonl`.
- The scripts and intermediate files are in the session scratch folder `C:\Users\klimp\AppData\Local\Temp\claude\6d30a855a50fb574\1208b0d9-4a75-43c3-8907-74505c20f36a\scratchpad\audit_art\` (`inv.py`, `conv.py`, `classify.py`, `stats.py`, `flags.py`, `tables.py`, `bgclass.json`, `flagclass.json`); they are not part of the mod.
- What I could not verify is marked **unverified**.
  Nothing here was checked in the running game; all portraits and flags were read from the installed DDS and TGA files.

## Summary of the numbers

| Measure | Lead's first pass | This audit |
| --- | --- | --- |
| Portrait files under `gfx/leaders/` | 1,098 | 1,098 (1,093 ZIN files and 5 base-game files) |
| Plain pale ground (all files) | 418 | **632** (590 of them used by a character) |
| Plain dark ground | – | 18 |
| Dark vignette only, no setting | – | 12 |
| Real environment | – | 436 |
| `ruler_` files on a plain ground | 91 of 139 | **129 of 139** |
| Starting rulers of the 311 realms with a ruler on a plain ground | – | 186 (5 more on a dark vignette) |
| Characters shown on a plain ground | – | 1,302 of 2,392 (1,274 pale, 28 dark) |
| Characters with no portrait at all | – | 210 (the army, navy, air and master chiefs of 81 realms, `common/characters/zin_chiefs.txt`) |
| Bespoke ruler portraits with an animal or beast head on a human body | – | 68, plus the owner's Rhino-Head card (ABY) |
| Flags that are one literal object on a field | "most" | **308 of 312**; 115 are nothing but that |
| Flags with a heraldic structure (divisions, ordinaries) | – | 7 (AEN, BLD, DAK, DRE, HRA, KRR, LER) |
| Flags that a measure finds weak at 41 by 26 | – | 61 |
| Flags that are a blob at 10 by 7 | – | 82 |
| Flags on a black or very dark field | – | 150 (78 black, 72 very dark colour), plus 43 on grey |

The lead's crude 418 undercounted: the pale grounds of the 158 additions pool pictures and of most `ruler_` files are a warm beige that a pure-white test misses.

## 1. Portrait inventory

### 1.1 Files by kind

| Kind (folder) | Files | Used | What it is |
| --- | ---: | ---: | --- |
| `gfx/leaders/zin/pools/` | 719 | 703 | Per-culture pools of the 156 roster realms (`portrait_pools.json`), named `<people>_<culture>_<sex>_<n>` |
| `gfx/leaders/zin/additions/ruler_*.dds` | 139 | 138 | Bespoke rulers for 138 of the 156 additions realms (`portrait_additions.json`); `ruler_smp.dds` is unused because SMP's ruler is wired to a pool picture |
| `gfx/leaders/zin/additions/pool_*.dds` | 158 | 158 | Per-kind pools of the additions peoples |
| `gfx/leaders/zin/*.dds` (first generation) | 41 | 13 | The oldest generic set `<people>_<sex>_<n>`; 28 unused |
| `gfx/leaders/zin/lore/` | 18 | 14 | Named figures (Aurevan, Volgan, Lerion, Einar and his variants, Golbran, Kusven, Luisa, Varner, Bastian, the rulers of AEN, GOL and NET, the true Afrit) |
| `gfx/leaders/zin/k107/` | 18 | 18 | Oxur's Red Wake court (K107), one consistent set |
| Base game (`GER/`, `leader_unknown*`, `operative_unknown`) | 5 | 0 | Overridden placeholders; the four `*_unknown` files are ZIN's dark hooded silhouettes, `GER/portrait_GER_oswald_lutz.dds` is a plain canvas texture |

52 files are not used by any character (list in the scratch file `use.json`): the 28 unused first-generation files, 4 unused Einar and Afrit lore variants, 10 pool files (`men_zilin_pilgrims_male_1-4,6`, `men_mirolon_wardens_male_1,7,11`, `goblins_volcano_clans_male_1`, `ogres_grave_hosts_male_1`, `spirits_grave_hosts_male_1`, `the_dead_grave_hosts_male_6`), `ruler_smp.dds` and the 5 base-game files.

### 1.2 Characters

2,392 characters are defined in `common/characters/`; 2,383 are recruited by a realm.
Of the 2,182 with a portrait, every one uses a ZIN file; none uses a base-game picture.
210 characters have no `portraits` block at all: the `zin_cmd_army_*`, `zin_cmd_navy_*`, `zin_cmd_air_*`, `zin_cmd_marshal_*` and `zin_cmd_master_*` chiefs of 81 realms (`common/characters/zin_chiefs.txt`), so the game shows its default silhouette for them (the engine's fallback; **unverified** in the game which file it picks).

Starting rulers of 311 realms (my parser missed the block of Nether's ruler `NET_zin_ruler`, whose picture is the named `lore/NET_zin_ruler.dds` with a fiery setting, so NET is left out of these counts):

| Ruler picture | Realms | On a plain ground |
| --- | ---: | ---: |
| Bespoke `additions/ruler_*` | 138 | 128 |
| A pool picture (also used by other characters or realms) | 166 | 58 (2 more on a dark vignette) |
| A named lore picture (AEN, GAA, GOL, OXU, PUV, WOR, ZOL) | 7 | 0 (3 on a dark vignette) |

So no roster realm except these seven and Nether has a picture made for its ruler: 166 rulers show a pool member, 148 of the roster realms and 18 of the additions (ELL, ELR, GLR, GLT, KVT, LBH, LNW, LVF, NMR, NRV, NTL, RIX, SKB, SKO, SMP, UNS, VDN, ZRG, which have no `ruler_` file in use), and 127 of those 166 ruler pictures are also used by characters of other realms.

### 1.3 Files by people

The "people" is read from the file name (pools) or from the realm's people in `heraldry*.json` (bespoke rulers, prefixed `add:`).

| People (folder kind) | Files | Plain pale | Plain dark | Vignette | Environment |
| --- | ---: | ---: | ---: | ---: | ---: |
| men | 392 | 86 | 0 | 0 | 306 |
| elves | 80 | 67 | 0 | 0 | 13 |
| orcs | 42 | 19 | 7 | 4 | 12 |
| named | 36 | 0 | 0 | 8 | 28 |
| dwarves | 28 | 14 | 0 | 0 | 14 |
| goblins | 28 | 4 | 0 | 0 | 24 |
| demons | 26 | 22 | 0 | 0 | 4 |
| yeti | 24 | 17 | 0 | 0 | 7 |
| giants | 23 | 23 | 0 | 0 | 0 |
| sun_elves | 22 | 16 | 0 | 0 | 6 |
| add:venkir | 18 | 18 | 0 | 0 | 0 |
| trolls | 17 | 10 | 4 | 0 | 3 |
| add:streimai | 16 | 16 | 0 | 0 | 0 |
| add:chalgwyn | 14 | 14 | 0 | 0 | 0 |
| dwarf_goblins | 13 | 13 | 0 | 0 | 0 |
| gnomes | 13 | 13 | 0 | 0 | 0 |
| add:gwyrrith | 11 | 11 | 0 | 0 | 0 |
| add:kuthar | 11 | 11 | 0 | 0 | 0 |
| add:nurioth | 11 | 11 | 0 | 0 | 0 |
| add:iselwen | 10 | 9 | 1 | 0 | 0 |
| add:koldrok | 10 | 10 | 0 | 0 | 0 |
| add:meqqar | 10 | 10 | 0 | 0 | 0 |
| add:selaar | 10 | 10 | 0 | 0 | 0 |
| add:ulazek | 10 | 10 | 0 | 0 | 0 |
| add:ulvkarn | 10 | 10 | 0 | 0 | 0 |
| the_dead | 10 | 10 | 0 | 0 | 0 |
| add:men | 9 | 9 | 0 | 0 | 0 |
| ents | 8 | 8 | 0 | 0 | 0 |
| hobgoblins | 8 | 6 | 0 | 0 | 2 |
| add:baazir | 7 | 7 | 0 | 0 | 0 |
| add:chorwyn | 7 | 7 | 0 | 0 | 0 |
| add:dunorar | 7 | 7 | 0 | 0 | 0 |
| add:esiroth | 7 | 7 | 0 | 0 | 0 |
| add:hoolshiin | 7 | 7 | 0 | 0 | 0 |
| add:rudthel | 7 | 7 | 0 | 0 | 0 |
| add:rundhrem | 7 | 7 | 0 | 0 | 0 |
| add:suunaq | 7 | 7 | 0 | 0 | 0 |
| add:tiruun | 7 | 7 | 0 | 0 | 0 |
| add:tzurkan | 7 | 7 | 0 | 0 | 0 |
| small_folk | 7 | 7 | 0 | 0 | 0 |
| dark_elves | 6 | 0 | 0 | 0 | 6 |
| tree_people | 6 | 6 | 0 | 0 | 0 |
| base game | 5 | 0 | 5 | 0 | 0 |
| add:groonar | 5 | 5 | 0 | 0 | 0 |
| add:kaar | 5 | 5 | 0 | 0 | 0 |
| add:nuurlen | 5 | 5 | 0 | 0 | 0 |
| add:rokas_people | 5 | 4 | 0 | 0 | 1 |
| add:shemaar | 5 | 5 | 0 | 0 | 0 |
| add:taxum | 5 | 5 | 0 | 0 | 0 |
| add:zhavesh | 5 | 5 | 0 | 0 | 0 |
| add:dwarves | 5 | 5 | 0 | 0 | 0 |
| add:goblins | 5 | 0 | 0 | 0 | 5 |
| add:arcanists | 4 | 4 | 0 | 0 | 0 |
| add:lumwen | 4 | 4 | 0 | 0 | 0 |
| add:nyelith | 4 | 4 | 0 | 0 | 0 |
| add:tzorrin | 4 | 4 | 0 | 0 | 0 |
| add:ushkaal | 4 | 4 | 0 | 0 | 0 |
| add:yeti | 3 | 3 | 0 | 0 | 0 |
| ogres | 3 | 3 | 0 | 0 | 0 |
| add:orcs | 2 | 0 | 0 | 0 | 2 |
| add:gnomes | 2 | 2 | 0 | 0 | 0 |
| add:trolls | 2 | 0 | 0 | 0 | 2 |
| add:devils | 1 | 1 | 0 | 0 | 0 |
| add:dwarf_goblins | 1 | 1 | 0 | 0 | 0 |
| add:demons | 1 | 1 | 0 | 0 | 0 |
| mycids | 1 | 1 | 0 | 0 | 0 |
| spirits | 1 | 1 | 0 | 0 | 0 |
| unknown | 1 | 0 | 0 | 0 | 1 |
| zols | 1 | 0 | 1 | 0 | 0 |

### 1.4 Realms whose ruler uses a pooled picture

| Tag | Realm | Ruler character | Picture | Characters sharing the picture | Background |
| --- | --- | --- | --- | ---: | --- |
| ADE | Adel | `ADE_zin_ruler` | `pools/men_chart_islanders_male_1.dds` | 4 | environment |
| ALR | Alerhia | `ALR_zin_ruler` | `pools/men_river_kings_male_1.dds` | 4 | environment |
| ANE | Andos Enda | `ANE_zin_ruler` | `pools/elves_lake_elves_male_4.dds` | 1 | plain_pale |
| ANR | Aenor Forest | `ANR_zin_ruler` | `pools/tree_people_baelim_none_1.dds` | 1 | plain_pale |
| AUT | Austklev | `AUT_zin_ruler` | `pools/men_ice_clans_male_13.dds` | 3 | environment |
| AZA | Azano | `AZA_zin_ruler` | `pools/men_caravan_princes_female_1.dds` | 1 | environment |
| BEN | Benan | `BEN_zin_ruler` | `pools/men_corsair_lords_male_5.dds` | 4 | environment |
| BLD | Buldor | `BLD_zin_ruler` | `pools/men_buldor_companies_male_1.dds` | 1 | environment |
| BLK | Blackton | `BLK_zin_ruler` | `pools/men_dondor_brutes_male_10.dds` | 2 | environment |
| BLN | Belonton | `BLN_zin_ruler` | `pools/orcs_sea_orcs_male_1.dds` | 2 | environment |
| BLO | Bloody Forest | `BLO_zin_ruler` | `pools/men_redbark_tribes_male_1.dds` | 2 | environment |
| BOR | Bordon | `BOR_zin_ruler` | `pools/orcs_iron_clans_male_1.dds` | 5 | plain_pale |
| BRR | Burrikkrit | `BRR_zin_ruler` | `pools/hobgoblins_king_warrens_male_1.dds` | 1 | plain_pale |
| BRT | Britadon | `BRT_zin_ruler` | `pools/orcs_iron_clans_male_9.dds` | 4 | environment |
| BRU | Brundahrim | `BRU_zin_ruler` | `pools/dwarves_west_delvers_male_1.dds` | 4 | environment |
| BUN | Burnikit | `BUN_zin_ruler` | `pools/goblins_goblin_warrens_male_1.dds` | 5 | plain_pale |
| CLD | Coldor | `CLD_zin_ruler` | `pools/men_winter_crown_male_7.dds` | 1 | environment |
| CRG | Corogon | `CRG_zin_ruler` | `pools/men_western_guilds_male_5.dds` | 3 | environment |
| CUR | Cursed Lands | `CUR_zin_ruler` | `pools/men_veiled_folk_female_1.dds` | 1 | environment |
| DAK | The Darks | `DAK_zin_ruler` | `pools/orcs_iron_clans_male_2.dds` | 5 | plain_pale |
| DLB | Delbiz | `DLB_zin_ruler` | `pools/men_river_kings_male_6.dds` | 4 | environment |
| DLN | Dolon | `DLN_zin_ruler` | `pools/demons_netherborn_female_1.dds` | 2 | plain_pale |
| DND | Dondor | `DND_zin_ruler` | `pools/men_dondor_brutes_male_1.dds` | 2 | environment |
| DNL | Dunelaeth | `DNL_zin_ruler` | `pools/elves_kingdom_forest_elves_female_1.dds` | 1 | plain_pale |
| DOB | Dobbum | `DOB_zin_ruler` | `pools/small_folk_hearth_folk_male_1.dds` | 3 | plain_pale |
| DOL | Dolpar | `DOL_zin_ruler` | `pools/men_free_crowns_north_male_7.dds` | 4 | environment |
| DRA | Drak | `DRA_zin_ruler` | `pools/men_caravan_princes_male_9.dds` | 4 | environment |
| DRE | Dreson | `DRE_zin_ruler` | `pools/orcs_iron_clans_male_5.dds` | 5 | plain_pale |
| DRK | Dark Gate | `DRK_zin_ruler` | `pools/orcs_volcano_clans_male_5.dds` | 1 | plain_pale |
| DUL | Dulundur | `DUL_zin_ruler` | `pools/orcs_iron_clans_male_9.dds` | 4 | environment |
| DUN | Dun | `DUN_zin_ruler` | `pools/orcs_wild_holds_male_4.dds` | 4 | vignette |
| EEK | Eekedor | `EEK_zin_ruler` | `pools/men_leren_sea_kings_male_8.dds` | 3 | plain_pale |
| ELD | Eldafaen | `ELD_zin_ruler` | `pools/elves_rift_coast_elves_male_2.dds` | 4 | plain_pale |
| ELL | Eldalaeth | `ELL_zin_ruler` | `elves_male_1.dds` | 4 | plain_pale |
| ELR | Eilaar | `zin_eilaar_ingrith` | `men_female_1.dds` | 1 | plain_pale |
| ELV | Elvana | `ELV_zin_ruler` | `pools/sun_elves_sunhot_western_male_3.dds` | 4 | environment |
| ENH | Enhis Is Rond | `ENH_zin_ruler` | `pools/men_southern_islanders_male_1.dds` | 4 | environment |
| ERC | Erco | `ERC_zin_ruler` | `pools/men_river_kings_male_6.dds` | 4 | environment |
| FEA | Fearno | `FEA_zin_ruler` | `pools/men_ice_clans_male_9.dds` | 3 | environment |
| FNG | Fineger | `FNG_zin_ruler` | `pools/men_chart_islanders_male_12.dds` | 3 | environment |
| FOT | Fotan | `FOT_zin_ruler` | `pools/men_strait_folk_male_1.dds` | 1 | environment |
| FRE | Freshon | `FRE_zin_ruler` | `pools/men_lake_aenoran_male_13.dds` | 3 | environment |
| GHH | Ghaahu | `GHH_zin_ruler` | `pools/yeti_height_yeti_male_6.dds` | 2 | plain_pale |
| GIR | Girdon | `zin_heir_girdon` | `pools/men_girdon_wardens_male_3.dds` | 2 | environment |
| GLI | Glimkit | `GLI_zin_ruler` | `pools/hobgoblins_spring_warrens_male_1.dds` | 1 | plain_pale |
| GLR | Gloam Rings | `GLR_zin_ruler` | `pools/mycids_mycid_rings_none_1.dds` | 2 | plain_pale |
| GLT | Glitritik | `GLT_zin_ruler` | `orcs_male_2.dds` | 3 | plain_pale |
| GNW | Gunwyn | `GNW_zin_ruler` | `pools/men_gunwyn_clans_male_1.dds` | 4 | environment |
| GOF | God Forest | `GOF_zin_ruler` | `pools/elves_god_forest_keepers_none_1.dds` | 1 | plain_pale |
| GOO | Goodin | `GOO_zin_ruler` | `pools/men_goodin_sunfolk_male_1.dds` | 1 | environment |
| GRO | Gromkerm | `GRO_zin_ruler` | `pools/dwarves_west_delvers_male_5.dds` | 4 | environment |
| HAL | Halia | `HAL_zin_ruler` | `pools/men_ember_freeholds_male_1.dds` | 3 | environment |
| HEO | Heodwa Lands | `HEO_zin_ruler` | `pools/men_free_crowns_north_male_4.dds` | 4 | environment |
| HER | Herez | `HER_zin_ruler` | `pools/men_march_folk_male_1.dds` | 3 | environment |
| HIR | Hirolon | `HIR_zin_ruler` | `pools/giants_hill_giants_male_1.dds` | 1 | plain_pale |
| HLD | Holdon | `HLD_zin_ruler` | `pools/men_ice_clans_male_3.dds` | 4 | environment |
| HLN | Halenor | `HLN_zin_ruler` | `pools/men_chart_islanders_male_2.dds` | 4 | environment |
| HNH | Hunhun | `HNH_zin_ruler` | `pools/men_steppe_rider_male_6.dds` | 2 | environment |
| HOO | Hoorunoron | `HOO_zin_ruler` | `pools/giants_cairn_giants_male_1.dds` | 1 | plain_pale |
| HOR | Horidor | `HOR_zin_ruler` | `pools/men_ice_clans_male_1.dds` | 4 | environment |
| HRA | Hrakbrund | `HRA_zin_ruler` | `pools/dwarves_north_delvers_male_1.dds` | 3 | plain_pale |
| HRR | Herrodon | `HRR_zin_ruler` | `pools/elves_hill_kingdom_elves_male_4.dds` | 1 | plain_pale |
| HWN | Howan | `HWN_zin_ruler` | `pools/men_southern_islanders_male_10.dds` | 3 | environment |
| IGA | Igara | `IGA_zin_ruler` | `pools/sun_elves_sunhot_western_male_3.dds` | 4 | environment |
| IHU | Ihuy | `IHU_zin_ruler` | `pools/sun_elves_sunhot_isles_male_1.dds` | 2 | plain_pale |
| KAM | Kamu Lamo | `KAM_zin_ruler` | `pools/goblins_goblin_warrens_male_7.dds` | 5 | environment |
| KEA | Kea | `KEA_zin_ruler` | `pools/small_folk_hearth_folk_male_4.dds` | 2 | plain_pale |
| KER | Keredor-Hellekton | `KER_zin_ruler` | `pools/men_leren_sea_kings_male_7.dds` | 3 | plain_pale |
| KHO | Khorvrath | `KHO_zin_ruler` | `pools/demons_netherborn_male_1.dds` | 3 | plain_pale |
| KIL | Kilinti | `KIL_zin_ruler` | `pools/ents_kilinti_ents_none_1.dds` | 1 | plain_pale |
| KIN | Kingson | `KIN_zin_ruler` | `pools/men_vale_folk_male_1.dds` | 3 | environment |
| KLU | Klungori Guard | `KLU_zin_ruler` | `pools/men_vale_folk_male_6.dds` | 3 | environment |
| KON | Konori | `KON_zin_ruler` | `pools/men_steppe_rider_male_1.dds` | 2 | environment |
| KRA | Kradlon | `KRA_zin_ruler` | `pools/men_western_guilds_male_4.dds` | 3 | environment |
| KRS | Kersian | `KRS_zin_ruler` | `pools/men_lake_road_cities_male_6.dds` | 3 | environment |
| KUN | Kunhrim | `KUN_zin_ruler` | `pools/dwarves_wall_delvers_male_1.dds` | 1 | environment |
| KVI | Kvittumm | `KVI_zin_ruler` | `pools/men_reindeer_clans_male_1.dds` | 1 | environment |
| KVT | Kvitloch | `KVT_zin_ruler` | `men_male_2.dds` | 6 | plain_pale |
| LAB | Lambin | `LAB_zin_ruler` | `pools/men_gunwyn_clans_male_10.dds` | 4 | environment |
| LBH | Lebsahia | `LBH_zin_ruler` | `men_male_2.dds` | 6 | plain_pale |
| LCC | Lccimio | `LCC_zin_ruler` | `pools/elves_rift_coast_elves_male_1.dds` | 4 | plain_pale |
| LEN | The Lens | `LEN_zin_ruler` | `pools/men_chart_islanders_male_7.dds` | 4 | environment |
| LER | Lerendor | `LER_zin_ruler` | `pools/men_leren_sea_kings_male_1.dds` | 3 | environment |
| LIG | The Lands of Light | `LIG_zin_ruler` | `pools/sun_elves_sunhot_light_male_1.dds` | 1 | plain_pale |
| LNW | Luniwelo | `LNW_zin_ruler` | `elves_male_2.dds` | 3 | plain_pale |
| LUV | Luv-zhise | `LUV_zin_ruler` | `pools/men_quay_folk_male_1.dds` | 2 | environment |
| LVF | Living Forest | `LVF_zin_ruler` | `elves_male_2.dds` | 3 | plain_pale |
| MAG | Magical Forest | `MAG_zin_ruler` | `pools/elves_forest_council_elves_male_8.dds` | 2 | plain_pale |
| MIA | Mina | `MIA_zin_ruler` | `pools/men_free_crowns_north_male_8.dds` | 4 | environment |
| MIE | Miaed | `MIE_zin_ruler` | `pools/men_miaed_pass_lords_male_1.dds` | 1 | environment |
| MIR | Mirolon | `MIR_zin_ruler` | `pools/men_mirolon_wardens_female_1.dds` | 1 | environment |
| MLK | Melkgard | `zin_heir_melkgard` | `pools/men_melkgard_warlords_male_5.dds` | 1 | environment |
| MOA | Mora | `MOA_zin_ruler` | `pools/men_lake_road_cities_male_4.dds` | 3 | environment |
| MOO | Molot | `MOO_zin_ruler` | `pools/men_free_crowns_north_male_1.dds` | 4 | environment |
| MOS | Mostok | `MOS_zin_ruler` | `pools/men_caravan_princes_male_3.dds` | 4 | environment |
| MSH | Mushroom Forest | `MSH_zin_ruler` | `pools/mycids_mycid_rings_none_1.dds` | 2 | plain_pale |
| MUS | Mustnom | `MUS_zin_ruler` | `pools/dwarf_goblins_road_warrens_male_1.dds` | 2 | plain_pale |
| NAA | Naamis | `NAA_zin_ruler` | `pools/men_naamis_sea_crown_female_1.dds` | 1 | environment |
| NAN | Nan | `NAN_zin_ruler` | `pools/men_ember_freeholds_male_5.dds` | 3 | environment |
| NAR | Nara | `NAR_zin_ruler` | `pools/men_southern_islanders_male_13.dds` | 3 | environment |
| NEZ | Nezer | `NEZ_zin_ruler` | `pools/demons_netherborn_female_1.dds` | 2 | plain_pale |
| NIV | Nivaros | `NIV_zin_ruler` | `pools/giants_ice_giants_male_1.dds` | 1 | plain_pale |
| NLR | Nolorim | `NLR_zin_ruler` | `pools/elves_pass_wardens_male_1.dds` | 1 | plain_pale |
| NMR | Naelmora | `NMR_zin_ruler` | `elves_male_1.dds` | 4 | plain_pale |
| NND | Nondondor | `NND_zin_ruler` | `pools/men_corsair_lords_male_1.dds` | 4 | environment |
| NOL | Noleksun | `NOL_zin_ruler` | `pools/men_march_folk_male_1.dds` | 3 | environment |
| NRS | Noris | `NRS_zin_ruler` | `pools/men_noris_riders_male_1.dds` | 1 | environment |
| NRV | Nerivaellora | `NRV_zin_ruler` | `elves_male_1.dds` | 4 | plain_pale |
| NTL | Naitalor | `NTL_zin_ruler` | `men_male_2.dds` | 6 | plain_pale |
| OBM | Obmi | `OBM_zin_ruler` | `pools/men_caravan_princes_male_10.dds` | 4 | environment |
| OLE | Olen | `OLE_zin_ruler` | `pools/men_ember_freeholds_male_1.dds` | 3 | environment |
| OLO | Olodor | `OLO_zin_ruler` | `pools/gnomes_holt_gnomes_male_1.dds` | 1 | plain_pale |
| OMR | Omar | `OMR_zin_ruler` | `pools/men_ice_clans_male_16.dds` | 3 | environment |
| ORA | Orato | `ORA_zin_ruler` | `pools/men_orato_fishers_male_1.dds` | 1 | environment |
| ORH | Aenoro | `ORH_zin_ruler` | `pools/men_isle_houses_male_5.dds` | 1 | environment |
| ORW | Orewele | `ORW_zin_ruler` | `pools/dwarf_goblins_road_warrens_male_1.dds` | 2 | plain_pale |
| OST | Ostoroth | `OST_zin_ruler` | `pools/men_lake_road_cities_male_1.dds` | 3 | environment |
| PAZ | Pazoma | `PAZ_zin_ruler` | `pools/men_lake_aenoran_male_10.dds` | 3 | plain_pale |
| PLL | Pollos | `PLL_zin_ruler` | `pools/men_chart_islanders_male_8.dds` | 4 | environment |
| PLO | Plutondo | `PLO_zin_ruler` | `pools/men_river_kings_male_1.dds` | 4 | environment |
| PLT | Poloto | `PLT_zin_ruler` | `pools/men_vindael_seafarers_male_4.dds` | 2 | environment |
| PON | Pornivior | `PON_zin_ruler` | `pools/men_caravan_princes_male_2.dds` | 4 | environment |
| POT | Portogalor | `POT_zin_ruler` | `pools/orcs_sea_orcs_male_1.dds` | 2 | environment |
| PRT | Pertolor | `PRT_zin_ruler` | `pools/men_ice_clans_male_12.dds` | 3 | environment |
| RAE | Raerby | `RAE_zin_ruler` | `pools/men_chart_islanders_male_4.dds` | 4 | environment |
| REN | R'en | `REN_zin_ruler` | `pools/men_leren_sea_kings_male_1.dds` | 3 | environment |
| RHA | Rhachia | `RHA_zin_ruler` | `pools/men_red_lands_tribunes_male_6.dds` | 1 | environment |
| RIX | Rikskrit | `RIX_zin_ruler` | `orcs_male_1.dds` | 3 | plain_pale |
| SAO | Saopon | `SAO_zin_ruler` | `pools/men_western_guilds_male_5.dds` | 3 | environment |
| SDE | Sidea | `SDE_zin_ruler` | `pools/men_southern_islanders_male_5.dds` | 3 | environment |
| SEI | Seite Islands | `SEI_zin_ruler` | `pools/men_chart_islanders_male_4.dds` | 4 | environment |
| SEL | Selen | `SEL_zin_ruler` | `pools/men_selen_ranger_male_1.dds` | 1 | environment |
| SFT | Safeton | `SFT_zin_ruler` | `pools/men_lake_aenoran_male_10.dds` | 3 | plain_pale |
| SKB | Skribik | `SKB_zin_ruler` | `orcs_male_2.dds` | 3 | plain_pale |
| SKO | Skurmoroth | `SKO_zin_ruler` | `orcs_male_1.dds` | 3 | plain_pale |
| SKR | Skragdurg | `SKR_zin_ruler` | `pools/orcs_iron_clans_male_5.dds` | 5 | plain_pale |
| SMP | Sempos | `SMP_zin_ruler` | `pools/men_western_guilds_male_1.dds` | 4 | environment |
| SNT | Santon | `SNT_zin_ruler` | `pools/men_corsair_lords_male_1.dds` | 4 | environment |
| SOY | Soyano | `SOY_zin_ruler` | `pools/sun_elves_sunhot_isles_male_4.dds` | 2 | plain_pale |
| STA | Stabilo | `STA_zin_ruler` | `pools/men_caravan_princes_male_1.dds` | 4 | environment |
| TES | Teste | `TES_zin_ruler` | `pools/men_teste_valley_folk_male_1.dds` | 2 | environment |
| THN | Thenon | `THN_zin_ruler` | `pools/men_gunwyn_clans_male_3.dds` | 3 | environment |
| TIR | Tirlan | `TIR_zin_ruler` | `pools/small_folk_hearth_folk_male_1.dds` | 3 | plain_pale |
| TLV | Tolvael | `SNS_zin_ruler` | `pools/men_free_crowns_north_male_4.dds` | 4 | environment |
| TOL | Tolhon | `TOL_zin_ruler` | `pools/men_free_crowns_north_male_8.dds` | 4 | environment |
| TOR | Tor Luni | `TOR_zin_ruler` | `pools/sun_elves_sunhot_western_male_4.dds` | 4 | environment |
| TRO | Troll Forest | `TRO_zin_ruler` | `pools/trolls_troll_tribes_male_1.dds` | 1 | environment |
| UNS | Nurlaeth | `UNS_zin_ruler` | `elves_male_2.dds` | 3 | plain_pale |
| VDN | Vardorn | `VDN_zin_ruler` | `elves_male_1.dds` | 4 | plain_pale |
| VER | Verde | `VER_zin_ruler` | `pools/men_southern_islanders_male_9.dds` | 3 | environment |
| VES | Veshazel | `VES_zin_ruler` | `pools/demons_veshazel_court_male_1.dds` | 1 | environment |
| VND | Vindael | `VND_zin_ruler` | `pools/men_vindael_seafarers_male_2.dds` | 2 | environment |
| VRN | Varnondor | `VRN_zin_ruler` | `pools/men_gunwyn_clans_male_7.dds` | 4 | environment |
| WAH | Wahatud | `WAH_zin_ruler` | `pools/men_wahatud_oasis_folk_male_5.dds` | 1 | environment |
| WEN | Wennarith | `zin_heir_wennarith` | `pools/men_girdon_wardens_male_2.dds` | 2 | environment |
| WER | Werlendor | `WER_zin_ruler` | `pools/men_gunwyn_clans_male_6.dds` | 3 | environment |
| WIL | Wild Lands | `WIL_zin_ruler` | `pools/orcs_wild_holds_male_4.dds` | 4 | vignette |
| WND | Windy Lands | `WND_zin_ruler` | `pools/men_corsair_lords_male_5.dds` | 4 | environment |
| WOQ | Woqood | `WOQ_zin_ruler` | `pools/men_woqood_sealers_male_5.dds` | 1 | environment |
| WRL | Worlond | `WRL_zin_ruler` | `pools/men_ice_clans_male_17.dds` | 3 | environment |
| XIS | Xison | `XIS_zin_ruler` | `pools/men_ice_clans_male_8.dds` | 3 | environment |
| YAV | Yavieth | `YAV_zin_ruler` | `pools/elves_roost_keepers_male_1.dds` | 1 | plain_pale |
| YEI | Yeti Lands | `YEI_zin_ruler` | `pools/yeti_yeti_clans_male_1.dds` | 1 | environment |
| YEN | Yeni Alang | `YEN_zin_ruler` | `pools/sun_elves_sunhot_western_male_1.dds` | 4 | environment |
| YON | Yongyong | `YON_zin_ruler` | `pools/men_southern_islanders_male_11.dds` | 3 | environment |
| ZRG | Zarghoroth | `ZRG_zin_ruler` | `orcs_male_2.dds` | 3 | plain_pale |

### 1.5 Pictures shared by several characters

Pictures by number of characters using them: 1 characters: 545 pictures, 2 characters: 141 pictures, 3 characters: 132 pictures, 4 characters: 131 pictures, 5 characters: 96 pictures, 6 characters: 1 pictures.

The most shared pictures (5 or more characters):

- `men_male_2.dds`: 6 characters in ELR, KVT, LBH, LER, NTL, PUV
- `additions/pool_koldrok_1.dds`: 5 characters in SHH, TIN, TRR, VST
- `additions/pool_koldrok_2.dds`: 5 characters in SHH, TIN, TRR, VST
- `additions/pool_koldrok_3.dds`: 5 characters in SHH, TIN, TRR, VST
- `additions/pool_kuthar_3.dds`: 5 characters in KNO, NGH, RHV, STO, VRH
- `additions/pool_kuthar_4.dds`: 5 characters in KNO, NGH, RHV, STO, VRH
- `additions/pool_kuthar_5.dds`: 5 characters in KNO, NGH, RHV, STO, VRH
- `additions/pool_kuthar_6.dds`: 5 characters in KNO, NGH, RHV, STO, VRH
- `additions/pool_kuthar_1.dds`: 5 characters in KNO, NGH, RHV, STO, VRH
- `additions/pool_kuthar_2.dds`: 5 characters in KNO, NGH, RHV, STO, VRH
- `additions/pool_tiruun_1.dds`: 5 characters in BUU, ESI, ORN
- `additions/pool_tiruun_2.dds`: 5 characters in BUU, ESI, ORN
- `additions/pool_tiruun_3.dds`: 5 characters in BUU, ESI, ORN
- `additions/pool_rundhrem_2.dds`: 5 characters in DNT, NIM, TUM
- `additions/pool_rundhrem_1.dds`: 5 characters in DNT, NIM, TUM
- `additions/pool_rundhrem_3.dds`: 5 characters in DNT, NIM, TUM
- `additions/pool_selaar_2.dds`: 5 characters in DRN, MIH, SAE, TTH
- `additions/pool_selaar_3.dds`: 5 characters in DRN, MIH, SAE, TTH
- `additions/pool_selaar_1.dds`: 5 characters in DRN, MIH, SAE, TTH
- `additions/pool_ulvkarn_1.dds`: 5 characters in DAE, ULV, ULW, WUL
- `additions/pool_ulvkarn_2.dds`: 5 characters in DAE, ULV, ULW, WUL
- `additions/pool_ulvkarn_3.dds`: 5 characters in DAE, ULV, ULW, WUL
- `additions/pool_chalgwyn_2.dds`: 5 characters in AEL, BLU, HLG, SUL, WEL
- `additions/pool_chalgwyn_4.dds`: 5 characters in AEL, BLU, HLG, SUY, WEL
- `additions/pool_chalgwyn_3.dds`: 5 characters in AEL, HLG, SUL, SUY, WEL
- `additions/pool_chalgwyn_1.dds`: 5 characters in BLU, HLG, SUL, SUY, WEL
- `additions/pool_venkir_2.dds`: 5 characters in KTD, NSH, OTR, VID, VNG
- `additions/pool_venkir_6.dds`: 5 characters in KTD, TRY, VID, VNG, YAS
- `additions/pool_venkir_7.dds`: 5 characters in KTD, NSH, VID, VNG, YAS
- `additions/pool_venkir_8.dds`: 5 characters in KTD, NSH, TRY, VID, VNG
- `additions/pool_venkir_3.dds`: 5 characters in GLL, NSH, TRY, VID, YAS
- `additions/pool_venkir_4.dds`: 5 characters in GLL, KTD, OTR, TRY, VID
- `additions/pool_streimai_2.dds`: 5 characters in RFW, STI, TAM, VAE, VAT
- `additions/pool_streimai_5.dds`: 5 characters in DLO, NIP, RFW, TAM, VAT
- `additions/pool_streimai_6.dds`: 5 characters in DLO, NIP, RFW, STI, VAT
- `additions/pool_streimai_3.dds`: 5 characters in DLO, NIP, TAM, VAE, VAT
- `additions/pool_streimai_4.dds`: 5 characters in DLO, NIP, RFW, TAM, VAT
- `pools/goblins_goblin_warrens_male_1.dds`: 5 characters in BUN, DUS, KAM, LUN, SKB
- `pools/goblins_goblin_warrens_male_5.dds`: 5 characters in BUN, GLT, KRT, LUN, SKB
- `pools/goblins_goblin_warrens_male_6.dds`: 5 characters in BUN, GLT, KRT, LUN, SKB
- `pools/goblins_goblin_warrens_male_2.dds`: 5 characters in BUN, DUS, GLT, KAM, LUN
- `pools/goblins_goblin_warrens_male_3.dds`: 5 characters in BUN, DUS, GLT, KAM, LUN
- `pools/goblins_goblin_warrens_male_4.dds`: 5 characters in BUN, GLT, KAM, KRT, LUN
- `pools/orcs_iron_clans_male_1.dds`: 5 characters in BOR, BRT, DRE, DUL, ZRG
- `pools/orcs_iron_clans_male_2.dds`: 5 characters in BOR, BRT, DAK, SKR, ZRG
- `pools/orcs_iron_clans_male_5.dds`: 5 characters in BOR, DRE, DUL, SKR, ZRG
- `pools/orcs_iron_clans_male_3.dds`: 5 characters in BOR, BRT, DAK, DRE, ZRG
- `pools/orcs_iron_clans_male_4.dds`: 5 characters in BOR, BRT, DAK, DUL, ZRG
- `additions/pool_ulazek_3.dds`: 5 characters in AUO, ETZ, MRW, MSG
- `additions/pool_ulazek_1.dds`: 5 characters in AUO, ETZ, MRW, MSG
- `additions/pool_ulazek_2.dds`: 5 characters in AUO, ETZ, MRW, MSG
- `pools/goblins_goblin_warrens_male_7.dds`: 5 characters in DUS, GLT, KAM, KRT, SKB
- `additions/pool_rudthel_3.dds`: 5 characters in KAU, NLD, NLK
- `additions/pool_rudthel_1.dds`: 5 characters in KAU, NLD, NLK
- `additions/pool_rudthel_2.dds`: 5 characters in KAU, NLD, NLK
- `additions/pool_venkir_1.dds`: 5 characters in GLL, OTR, TRY, VNG, YAS
- `additions/pool_venkir_5.dds`: 5 characters in GLL, KTD, OTR, TRY, VNG
- `additions/pool_meqqar_2.dds`: 5 characters in ILA, ILM, KOA, MLM
- `additions/pool_meqqar_3.dds`: 5 characters in ILA, ILM, KOA, MLM
- `additions/pool_meqqar_1.dds`: 5 characters in ILA, ILM, KOA, MLM
- `additions/pool_suunaq_1.dds`: 5 characters in ATS, RAK, SHN
- `additions/pool_suunaq_2.dds`: 5 characters in ATS, RAK, SHN
- `additions/pool_suunaq_3.dds`: 5 characters in ATS, RAK, SHN
- `additions/pool_nurioth_1.dds`: 5 characters in ASH, HLS, NUA, NUU, RON
- `additions/pool_nurioth_4.dds`: 5 characters in ASH, HLS, NUA, NUU, RON
- `additions/pool_nurioth_5.dds`: 5 characters in ASH, HLS, NUA, NUU, RON
- `additions/pool_nurioth_6.dds`: 5 characters in ASH, HLS, NUA, NUU, RON
- `additions/pool_nurioth_2.dds`: 5 characters in ASH, HLS, NUA, NUU, RON
- `additions/pool_nurioth_3.dds`: 5 characters in ASH, HLS, NUA, NUU, RON
- `additions/pool_dunorar_1.dds`: 5 characters in DNR, HRD, SUK
- `additions/pool_dunorar_2.dds`: 5 characters in DNR, HRD, SUK
- `additions/pool_dunorar_3.dds`: 5 characters in DNR, HRD, SUK
- `additions/pool_baazir_1.dds`: 5 characters in ALN, KHB, SEB
- `additions/pool_baazir_2.dds`: 5 characters in ALN, KHB, SEB
- `additions/pool_baazir_3.dds`: 5 characters in ALN, KHB, SEB
- `additions/pool_esiroth_2.dds`: 5 characters in NOH, RHM, YAI
- `additions/pool_esiroth_1.dds`: 5 characters in NOH, RHM, YAI
- `additions/pool_esiroth_3.dds`: 5 characters in NOH, RHM, YAI
- `additions/pool_hoolshiin_1.dds`: 5 characters in FII, KHR, LBS
- `additions/pool_hoolshiin_2.dds`: 5 characters in FII, KHR, LBS
- `additions/pool_hoolshiin_3.dds`: 5 characters in FII, KHR, LBS
- `additions/pool_gwyrrith_3.dds`: 5 characters in MOH, NUW, PEK, SEU, ZIL
- `additions/pool_gwyrrith_4.dds`: 5 characters in MOH, NUW, PEK, SEU, ZIL
- `additions/pool_gwyrrith_5.dds`: 5 characters in MOH, NUW, PEK, SEU, ZIL
- `additions/pool_gwyrrith_6.dds`: 5 characters in MOH, NUW, PEK, SEU, ZIL
- `additions/pool_gwyrrith_1.dds`: 5 characters in MOH, NUW, PEK, SEU, ZIL
- `additions/pool_gwyrrith_2.dds`: 5 characters in MOH, NUW, PEK, SEU, ZIL
- `additions/pool_streimai_1.dds`: 5 characters in DLO, NIP, RFW, STI, VAE
- `additions/pool_chorwyn_3.dds`: 5 characters in LAI, TRW, VRD
- `additions/pool_chorwyn_1.dds`: 5 characters in LAI, TRW, VRD
- `additions/pool_chorwyn_2.dds`: 5 characters in LAI, TRW, VRD
- `additions/pool_iselwen_3.dds`: 5 characters in ISD, ISM, MDH, STE
- `additions/pool_iselwen_1.dds`: 5 characters in ISD, ISM, MDH, STE
- `additions/pool_iselwen_2.dds`: 5 characters in ISD, ISM, MDH, STE
- `additions/pool_tzurkan_1.dds`: 5 characters in KRR, MUD, YLK
- `additions/pool_tzurkan_2.dds`: 5 characters in KRR, MUD, YLK
- `additions/pool_tzurkan_3.dds`: 5 characters in KRR, MUD, YLK

### 1.6 By realm

Per realm: characters, distinct pictures, characters on a plain ground and characters without a portrait.
In 147 of 312 realms every portrayed character stands on a plain ground.

<details><summary>Table of all realms</summary>

| Tag | Realm | Characters | Distinct pictures | Characters on a plain ground | Characters without a portrait |
| --- | --- | ---: | ---: | ---: | ---: |
| ? | None | 9 | 8 | 4 | 0 |
| ABY | The Abyss | 6 | 5 | 5 | 0 |
| ADE | Adel | 7 | 5 | 0 | 2 |
| AEL | Aelisiel | 7 | 7 | 7 | 0 |
| AEN | Aenor | 17 | 11 | 9 | 6 |
| ALN | Alangsol | 7 | 5 | 7 | 0 |
| ALR | Alerhia | 9 | 7 | 0 | 2 |
| ANE | Andos Enda | 9 | 7 | 7 | 2 |
| ANR | Aenor Forest | 7 | 7 | 6 | 0 |
| ARO | Arcedor | 7 | 7 | 7 | 0 |
| ASH | Ashnuur | 7 | 7 | 7 | 0 |
| ATS | Atssuun | 7 | 5 | 7 | 0 |
| AUO | Austoklevo | 7 | 7 | 7 | 0 |
| AUT | Austklev | 7 | 7 | 0 | 0 |
| AZA | Azano | 7 | 7 | 0 | 0 |
| BAU | Brakurg | 7 | 7 | 5 | 0 |
| BEK | Brekund | 7 | 7 | 7 | 0 |
| BEN | Benan | 7 | 7 | 0 | 0 |
| BLD | Buldor | 7 | 5 | 4 | 2 |
| BLK | Blackton | 9 | 7 | 0 | 2 |
| BLN | Belonton | 7 | 7 | 5 | 0 |
| BLO | Bloody Forest | 9 | 7 | 0 | 2 |
| BLU | Bethu-Lun | 7 | 7 | 7 | 0 |
| BOR | Bordon | 9 | 7 | 5 | 2 |
| BRR | Burrikkrit | 7 | 7 | 3 | 0 |
| BRT | Britadon | 7 | 7 | 2 | 0 |
| BRU | Brundahrim | 7 | 7 | 0 | 0 |
| BRZ | Barzoth | 7 | 4 | 7 | 0 |
| BUD | Burndrik | 7 | 7 | 2 | 0 |
| BUN | Burnikit | 7 | 7 | 3 | 0 |
| BUU | Bruunar | 7 | 5 | 7 | 0 |
| CLD | Coldor | 16 | 10 | 9 | 6 |
| CRG | Corogon | 7 | 5 | 0 | 2 |
| CUR | Cursed Lands | 9 | 7 | 0 | 2 |
| DAE | Darkhere | 7 | 7 | 7 | 0 |
| DAK | The Darks | 7 | 7 | 4 | 0 |
| DLB | Delbiz | 7 | 7 | 3 | 0 |
| DLD | Daldar | 7 | 7 | 7 | 0 |
| DLN | Dolon | 10 | 8 | 6 | 2 |
| DLO | Dlomntod | 7 | 7 | 7 | 0 |
| DND | Dondor | 13 | 11 | 0 | 2 |
| DNL | Dunelaeth | 7 | 7 | 7 | 0 |
| DNR | Dunorum | 7 | 5 | 7 | 0 |
| DNT | Dountumm | 7 | 5 | 7 | 0 |
| DOB | Dobbum | 7 | 7 | 6 | 0 |
| DOL | Dolpar | 7 | 7 | 0 | 0 |
| DRA | Drak | 9 | 7 | 0 | 2 |
| DRE | Dreson | 9 | 7 | 4 | 2 |
| DRK | Dark Gate | 7 | 7 | 6 | 0 |
| DRN | Dransel | 7 | 6 | 7 | 0 |
| DSK | Daskund | 7 | 7 | 1 | 0 |
| DUL | Dulundur | 9 | 7 | 3 | 2 |
| DUN | Dun | 7 | 7 | 2 | 0 |
| DUS | Duskit | 7 | 7 | 3 | 0 |
| DWA | Dwaarqaad | 7 | 4 | 7 | 0 |
| EEK | Eekedor | 9 | 7 | 6 | 2 |
| ELD | Eldafaen | 9 | 7 | 7 | 2 |
| ELL | Eldalaeth | 7 | 7 | 7 | 0 |
| ELR | Eilaar | 6 | 4 | 6 | 0 |
| ELV | Elvana | 9 | 7 | 0 | 2 |
| ENH | Enhis Is Rond | 11 | 9 | 0 | 2 |
| ERC | Erco | 9 | 7 | 3 | 2 |
| ERG | Ergos | 7 | 7 | 7 | 0 |
| ERO | Eronola | 7 | 7 | 7 | 0 |
| ESI | Esiurth | 7 | 5 | 7 | 0 |
| ETZ | Etzurrin | 7 | 6 | 7 | 0 |
| FEA | Fearno | 7 | 5 | 0 | 2 |
| FII | Finingrenros | 7 | 5 | 7 | 0 |
| FIL | Filion | 7 | 4 | 7 | 0 |
| FNG | Fineger | 7 | 7 | 0 | 0 |
| FOT | Fotan | 7 | 7 | 0 | 0 |
| FRE | Freshon | 7 | 7 | 4 | 0 |
| GAA | Gala | 15 | 9 | 8 | 6 |
| GHH | Ghaahu | 7 | 7 | 7 | 0 |
| GHU | Ghurgorak | 7 | 7 | 2 | 0 |
| GIR | Girdon | 7 | 5 | 0 | 2 |
| GLI | Glimkit | 7 | 7 | 1 | 0 |
| GLL | The Gull Kingdom | 7 | 7 | 7 | 0 |
| GLM | Glimzit | 7 | 7 | 0 | 0 |
| GLR | Gloam Rings | 1 | 1 | 1 | 0 |
| GLT | Glitritik | 7 | 7 | 3 | 0 |
| GNW | Gunwyn | 17 | 11 | 0 | 6 |
| GOF | God Forest | 1 | 1 | 1 | 0 |
| GOL | Goldoroth | 10 | 4 | 0 | 6 |
| GOO | Goodin | 9 | 7 | 0 | 2 |
| GRO | Gromkerm | 7 | 7 | 0 | 0 |
| HAL | Halia | 7 | 7 | 0 | 0 |
| HAP | Hapos | 7 | 4 | 7 | 0 |
| HEO | Heodwa Lands | 7 | 7 | 0 | 0 |
| HER | Herez | 9 | 7 | 0 | 2 |
| HII | Hiimarhu | 7 | 7 | 7 | 0 |
| HIR | Hirolon | 9 | 7 | 5 | 2 |
| HLD | Holdon | 7 | 7 | 0 | 0 |
| HLG | Halgloch | 7 | 7 | 7 | 0 |
| HLL | Hullbrum | 7 | 7 | 6 | 0 |
| HLN | Halenor | 7 | 5 | 0 | 2 |
| HLS | Hailasang | 7 | 7 | 7 | 0 |
| HNH | Hunhun | 9 | 7 | 0 | 2 |
| HOO | Hoorunoron | 7 | 7 | 7 | 0 |
| HOR | Horidor | 7 | 5 | 0 | 2 |
| HOT | Horrost | 7 | 7 | 7 | 0 |
| HRA | Hrakbrund | 7 | 7 | 7 | 0 |
| HRD | Hardfich | 7 | 5 | 7 | 0 |
| HRN | Hornan's Kos | 7 | 7 | 1 | 0 |
| HRR | Herrodon | 9 | 7 | 7 | 2 |
| HWN | Howan | 12 | 10 | 0 | 2 |
| IFO | Infous | 7 | 7 | 1 | 0 |
| IGA | Igara | 7 | 7 | 0 | 0 |
| IHU | Ihuy | 7 | 7 | 6 | 0 |
| ILA | Ilathel | 7 | 6 | 7 | 0 |
| ILM | Ilamola | 7 | 6 | 7 | 0 |
| ISD | Isdun | 7 | 6 | 7 | 0 |
| ISM | Isemkei | 7 | 6 | 7 | 0 |
| KAA | Kaaloor | 7 | 4 | 7 | 0 |
| KAM | Kamu Lamo | 7 | 7 | 3 | 0 |
| KAU | Kaurnolk | 7 | 5 | 7 | 0 |
| KEA | Kea | 7 | 7 | 7 | 0 |
| KER | Keredor-Hellekton | 7 | 7 | 7 | 0 |
| KHB | Khaarbaaz | 7 | 5 | 7 | 0 |
| KHO | Khorvrath | 10 | 8 | 6 | 2 |
| KHR | Khrazael | 7 | 5 | 7 | 0 |
| KIL | Kilinti | 9 | 7 | 4 | 2 |
| KIN | Kingson | 10 | 8 | 0 | 2 |
| KLU | Klungori Guard | 7 | 7 | 0 | 0 |
| KNO | Knorskar | 7 | 7 | 7 | 0 |
| KOA | Korasuna | 7 | 7 | 7 | 0 |
| KON | Konori | 9 | 7 | 0 | 2 |
| KRA | Kradlon | 7 | 5 | 0 | 2 |
| KRR | Korrazek | 7 | 5 | 7 | 0 |
| KRS | Kersian | 7 | 7 | 0 | 0 |
| KRT | Krittik | 7 | 7 | 0 | 0 |
| KTD | Kitodolwai | 7 | 7 | 7 | 0 |
| KUN | Kunhrim | 7 | 7 | 0 | 0 |
| KVI | Kvittumm | 9 | 9 | 0 | 0 |
| KVT | Kvitloch | 7 | 7 | 1 | 0 |
| LAB | Lambin | 7 | 5 | 0 | 2 |
| LAI | Laisura | 7 | 5 | 7 | 0 |
| LBH | Lebsahia | 7 | 7 | 1 | 0 |
| LBS | Lebshiin | 7 | 5 | 7 | 0 |
| LCC | Lccimio | 9 | 7 | 7 | 2 |
| LEI | Leimon | 7 | 7 | 4 | 0 |
| LEN | The Lens | 7 | 7 | 0 | 0 |
| LER | Lerendor | 14 | 8 | 7 | 6 |
| LIG | The Lands of Light | 9 | 7 | 5 | 2 |
| LIO | Liotus | 7 | 7 | 2 | 0 |
| LMK | Lomkerm | 7 | 7 | 7 | 0 |
| LNW | Luniwelo | 7 | 7 | 7 | 0 |
| LUN | The Lunts | 7 | 7 | 3 | 0 |
| LUT | Luthuus | 7 | 7 | 4 | 0 |
| LUV | Luv-zhise | 7 | 7 | 0 | 0 |
| LVF | Living Forest | 7 | 7 | 7 | 0 |
| MAG | Magical Forest | 19 | 13 | 11 | 6 |
| MAS | Maruunos | 7 | 4 | 7 | 0 |
| MDH | Modhi Rodirik | 7 | 7 | 7 | 0 |
| MDK | Medek | 7 | 7 | 7 | 0 |
| MGG | Moggrum | 7 | 7 | 6 | 0 |
| MIA | Mina | 9 | 7 | 0 | 2 |
| MIE | Miaed | 9 | 7 | 0 | 2 |
| MIH | Mishaleth | 7 | 6 | 7 | 0 |
| MIR | Mirolon | 15 | 9 | 8 | 6 |
| MLK | Melkgard | 6 | 4 | 0 | 2 |
| MLM | Melmeq | 7 | 6 | 7 | 0 |
| MOA | Mora | 9 | 7 | 0 | 2 |
| MOH | Mohelin | 7 | 7 | 7 | 0 |
| MOO | Molot | 9 | 7 | 0 | 2 |
| MOS | Mostok | 7 | 7 | 0 | 0 |
| MRW | Morwelc | 7 | 6 | 7 | 0 |
| MSG | Mosgul | 7 | 6 | 7 | 0 |
| MSH | Mushroom Forest | 1 | 1 | 1 | 0 |
| MUD | Murth-Doun | 7 | 5 | 7 | 0 |
| MUS | Mustnom | 7 | 7 | 7 | 0 |
| NAA | Naamis | 9 | 7 | 0 | 2 |
| NAN | Nan | 9 | 7 | 0 | 2 |
| NAR | Nara | 9 | 7 | 0 | 2 |
| NET | Nether | 5 | 5 | 5 | 0 |
| NEZ | Nezer | 10 | 8 | 7 | 2 |
| NGH | Naghkrum | 7 | 7 | 7 | 0 |
| NGI | Ngiruwa | 7 | 4 | 7 | 0 |
| NIM | Nimdol | 7 | 5 | 7 | 0 |
| NIP | Nipalawun | 7 | 7 | 7 | 0 |
| NIV | Nivaros | 7 | 5 | 5 | 2 |
| NLD | Noaldel | 7 | 5 | 7 | 0 |
| NLK | Neelkarun | 7 | 5 | 7 | 0 |
| NLR | Nolorim | 9 | 7 | 7 | 2 |
| NMR | Naelmora | 7 | 7 | 7 | 0 |
| NND | Nondondor | 8 | 6 | 0 | 2 |
| NOH | Noloreh | 7 | 5 | 7 | 0 |
| NOL | Noleksun | 9 | 7 | 0 | 2 |
| NOQ | Noquis | 7 | 4 | 7 | 0 |
| NRS | Noris | 17 | 11 | 10 | 6 |
| NRV | Nerivaellora | 7 | 7 | 1 | 0 |
| NSH | Neshil | 7 | 7 | 7 | 0 |
| NTL | Naitalor | 7 | 7 | 1 | 0 |
| NUA | Nurathis | 7 | 7 | 7 | 0 |
| NUH | Nuhihal | 7 | 7 | 7 | 0 |
| NUR | Nurolena | 7 | 4 | 7 | 0 |
| NUU | Nuurkhaar | 7 | 7 | 7 | 0 |
| NUW | Nuwanuwa | 7 | 7 | 7 | 0 |
| OBM | Obmi | 7 | 7 | 0 | 0 |
| OLE | Olen | 9 | 7 | 0 | 2 |
| OLO | Olodor | 7 | 7 | 7 | 0 |
| OMR | Omar | 7 | 7 | 0 | 0 |
| ORA | Orato | 7 | 7 | 0 | 0 |
| ORH | Aenoro | 9 | 7 | 0 | 2 |
| ORN | Oraunos | 7 | 5 | 7 | 0 |
| ORW | Orewele | 7 | 7 | 7 | 0 |
| OST | Ostoroth | 9 | 7 | 0 | 2 |
| OTR | Otkrag | 7 | 7 | 7 | 0 |
| OXU | Oxur | 8 | 8 | 0 | 0 |
| PAZ | Pazoma | 7 | 7 | 6 | 0 |
| PEK | Pellkith | 7 | 7 | 7 | 0 |
| PLH | Poolho | 7 | 7 | 7 | 0 |
| PLL | Pollos | 7 | 5 | 0 | 2 |
| PLO | Plutondo | 9 | 7 | 2 | 2 |
| PLT | Poloto | 7 | 7 | 0 | 0 |
| PON | Pornivior | 7 | 7 | 0 | 0 |
| POT | Portogalor | 7 | 7 | 5 | 0 |
| PRL | Perlona | 7 | 7 | 1 | 0 |
| PRT | Pertolor | 12 | 12 | 0 | 0 |
| PUV | Puvulan | 17 | 11 | 7 | 6 |
| RAE | Raerby | 7 | 5 | 0 | 2 |
| RAK | Rakhool | 7 | 5 | 7 | 0 |
| REN | R'en | 9 | 7 | 6 | 2 |
| RFW | Rifaiwe | 7 | 7 | 7 | 0 |
| RHA | Rhachia | 9 | 7 | 0 | 2 |
| RHM | Rhumarae | 7 | 5 | 7 | 0 |
| RHV | Rhavoth | 7 | 7 | 7 | 0 |
| RIX | Rikskrit | 7 | 7 | 1 | 0 |
| RNB | Ronbo | 7 | 7 | 1 | 0 |
| RON | Rongayaso | 7 | 7 | 7 | 0 |
| SAE | Saenntarv | 7 | 6 | 7 | 0 |
| SAO | Saopon | 7 | 7 | 0 | 0 |
| SDE | Sidea | 7 | 7 | 0 | 0 |
| SEB | Selbaaz | 7 | 5 | 7 | 0 |
| SEI | Seite Islands | 8 | 6 | 0 | 2 |
| SEL | Selen | 11 | 9 | 0 | 2 |
| SEU | Sessur | 7 | 7 | 7 | 0 |
| SFT | Safeton | 7 | 7 | 6 | 0 |
| SHC | Shachihata | 7 | 7 | 7 | 0 |
| SHH | Sheekhadar | 7 | 6 | 7 | 0 |
| SHN | Shindor | 7 | 5 | 7 | 0 |
| SKB | Skribik | 7 | 7 | 2 | 0 |
| SKO | Skurmoroth | 7 | 7 | 3 | 0 |
| SKR | Skragdurg | 7 | 7 | 4 | 0 |
| SKU | Skurmash | 7 | 4 | 7 | 0 |
| SMP | Sempos | 7 | 7 | 6 | 0 |
| SNT | Santon | 7 | 7 | 0 | 0 |
| SOY | Soyano | 9 | 7 | 7 | 2 |
| SRR | Sorrolo | 7 | 7 | 7 | 0 |
| STA | Stabilo | 18 | 12 | 0 | 6 |
| STE | Sterr-Chalwe | 7 | 6 | 7 | 0 |
| STI | Sang Tilu | 7 | 7 | 7 | 0 |
| STO | Sterrotumai | 7 | 7 | 7 | 0 |
| SUK | Sukro | 7 | 5 | 7 | 0 |
| SUL | Sulbael | 7 | 7 | 7 | 0 |
| SUY | Suyotamo | 7 | 7 | 7 | 0 |
| TAM | Tamoyyan | 7 | 7 | 7 | 0 |
| TES | Teste | 7 | 7 | 0 | 0 |
| THN | Thenon | 7 | 7 | 0 | 0 |
| THY | Thylumi | 7 | 4 | 7 | 0 |
| TIN | Tinton | 7 | 7 | 7 | 0 |
| TIR | Tirlan | 7 | 7 | 7 | 0 |
| TLS | Talsel | 7 | 4 | 7 | 0 |
| TLV | Tolvael | 9 | 7 | 0 | 2 |
| TOL | Tolhon | 7 | 7 | 0 | 0 |
| TOR | Tor Luni | 9 | 7 | 0 | 2 |
| TRO | Troll Forest | 9 | 7 | 4 | 2 |
| TRR | Torrum | 7 | 6 | 7 | 0 |
| TRW | Tarwe-Ligh | 7 | 5 | 7 | 0 |
| TRY | Tariyyan | 7 | 7 | 7 | 0 |
| TTH | Tathai | 7 | 7 | 7 | 0 |
| TUM | Tumm-Melk | 7 | 5 | 7 | 0 |
| TUO | Tumo | 7 | 4 | 7 | 0 |
| UKA | Ukhazorr | 7 | 4 | 7 | 0 |
| ULV | Ulvark | 7 | 6 | 7 | 0 |
| ULW | Ulw-Moruk | 7 | 6 | 7 | 0 |
| UNS | Nurlaeth | 7 | 7 | 1 | 0 |
| VAE | Vaemur | 7 | 7 | 7 | 0 |
| VAT | Vatolt | 7 | 7 | 7 | 0 |
| VDN | Vardorn | 7 | 7 | 1 | 0 |
| VER | Verde | 9 | 7 | 0 | 2 |
| VES | Veshazel | 7 | 7 | 1 | 0 |
| VID | Vindklev | 7 | 7 | 7 | 0 |
| VND | Vindael | 7 | 5 | 0 | 2 |
| VNG | Vengaron | 7 | 7 | 7 | 0 |
| VRD | Verdahil | 7 | 5 | 7 | 0 |
| VRH | Vorheul | 7 | 7 | 7 | 0 |
| VRN | Varnondor | 8 | 6 | 0 | 2 |
| VST | Vestmurt | 7 | 6 | 7 | 0 |
| WAH | Wahatud | 7 | 7 | 0 | 0 |
| WEL | Welce-Gwit | 7 | 7 | 7 | 0 |
| WEN | Wennarith | 6 | 6 | 0 | 0 |
| WER | Werlendor | 7 | 7 | 0 | 0 |
| WIL | Wild Lands | 7 | 7 | 2 | 0 |
| WND | Windy Lands | 7 | 7 | 0 | 0 |
| WOQ | Woqood | 7 | 7 | 0 | 0 |
| WOR | Worshipdom | 10 | 4 | 3 | 6 |
| WRL | Worlond | 7 | 7 | 0 | 0 |
| WUL | Wulgruk | 7 | 6 | 7 | 0 |
| XIS | Xison | 7 | 7 | 0 | 0 |
| YAI | Yailanga | 7 | 5 | 7 | 0 |
| YAS | Yasohata | 7 | 7 | 7 | 0 |
| YAV | Yavieth | 7 | 7 | 7 | 0 |
| YEI | Yeti Lands | 7 | 5 | 0 | 2 |
| YEN | Yeni Alang | 9 | 7 | 0 | 2 |
| YLK | Yaalkhoor | 7 | 5 | 7 | 0 |
| YON | Yongyong | 7 | 7 | 0 | 0 |
| ZAA | Zaahduum | 7 | 4 | 7 | 0 |
| ZHA | Zhavokh | 7 | 4 | 7 | 0 |
| ZHN | Zhen | 7 | 4 | 7 | 0 |
| ZIL | Zilmora | 7 | 7 | 7 | 0 |
| ZOL | Umbravel | 1 | 1 | 0 | 0 |
| ZRG | Zarghoroth | 7 | 7 | 4 | 0 |

</details>

## 2. Backgrounds

Classes, by eye on the contact sheets (`art_pictures/portraits_sheet_00.jpg` to `portraits_sheet_18.jpg`, each thumbnail badged P, D, V or E):

- **Plain pale ground (P)**: a flat or softly mottled beige, cream or warm grey ground with no setting.
- **Plain dark ground (D)**: a flat dark or mid-brown ground with no setting.
- **Vignette only (V)**: a dark painted ground with light falling off, no readable place.
- **Real environment (E)**: a place can be read behind the figure (a hall, a quay, a storm coast, a forest, a fire), even if blurred.

| Kind | Plain pale | Plain dark | Vignette | Environment |
| --- | ---: | ---: | ---: | ---: |
| Additions per-kind pools | 157 | 1 | 0 | 0 |
| Additions bespoke rulers | 129 | 0 | 0 | 10 |
| First-generation generic | 40 | 1 | 0 | 0 |
| Named lore and K107 | 0 | 0 | 8 | 28 |
| Per-culture pools | 306 | 11 | 4 | 398 |
| Base game | 0 | 5 | 0 | 0 |
| **All** | **632** | **18** | **12** | **436** |

The ten bespoke rulers with an environment are ABY, BAU, BUD, DUS, GHU, GLM, HLL, KRT, LUN and MGG.
Every one of the 158 additions pool pictures is on a plain ground.
In the per-culture pools the split is by generation, not by people: the K118 and K128 redraws (men of the gritty dark style, goblins, dark elves, the Stayed Houses elves, the gold-crowned dwarves) have settings, the v2 and v5 pool members and all the elves of the forest, hill, lake, pass, rift and roost kindreds do not.

### 2.1 The 30 most important plain ones

Starting rulers on a plain ground, the largest realms first (states owned in `history/states/`; the great realms of the roster, Aenor, Goldoroth, Puvulan, Gala, Worshipdom, Oxur and Umbravel, have named pictures with settings and are not on the list).
Picture: `art_pictures/portraits_top30_plain_rulers.jpg`.

| # | Tag | Realm | States | Picture | Kind |
| ---: | --- | --- | ---: | --- | --- |
| 1 | LIO | Liotus | 35 | `additions/ruler_lio.dds` | ruler_bespoke |
| 2 | NGI | Ngiruwa | 27 | `additions/ruler_ngi.dds` | ruler_bespoke |
| 3 | NUR | Nurolena | 27 | `additions/ruler_nur.dds` | ruler_bespoke |
| 4 | VAT | Vatolt | 27 | `additions/ruler_vat.dds` | ruler_bespoke |
| 5 | WEL | Welce-Gwit | 24 | `additions/ruler_wel.dds` | ruler_bespoke |
| 6 | ANR | Aenor Forest | 21 | `pools/tree_people_baelim_none_1.dds` | pool |
| 7 | ANE | Andos Enda | 18 | `pools/elves_lake_elves_male_4.dds` | pool |
| 8 | TAM | Tamoyyan | 18 | `additions/ruler_tam.dds` | ruler_bespoke |
| 9 | ELR | Eilaar | 17 | `men_female_1.dds` | pool |
| 10 | LVF | Living Forest | 17 | `elves_male_2.dds` | pool |
| 11 | MDH | Modhi Rodirik | 16 | `additions/ruler_mdh.dds` | ruler_bespoke |
| 12 | VID | Vindklev | 15 | `additions/ruler_vid.dds` | ruler_bespoke |
| 13 | KIL | Kilinti | 14 | `pools/ents_kilinti_ents_none_1.dds` | pool |
| 14 | LCC | Lccimio | 14 | `pools/elves_rift_coast_elves_male_1.dds` | pool |
| 15 | LNW | Luniwelo | 13 | `elves_male_2.dds` | pool |
| 16 | ELD | Eldafaen | 12 | `pools/elves_rift_coast_elves_male_2.dds` | pool |
| 17 | VNG | Vengaron | 12 | `additions/ruler_vng.dds` | ruler_bespoke |
| 18 | GLI | Glimkit | 11 | `pools/hobgoblins_spring_warrens_male_1.dds` | pool |
| 19 | LBH | Lebsahia | 11 | `men_male_2.dds` | pool |
| 20 | GHH | Ghaahu | 10 | `pools/yeti_height_yeti_male_6.dds` | pool |
| 21 | HRN | Hornan's Kos | 10 | `additions/ruler_hrn.dds` | ruler_bespoke |
| 22 | KEA | Kea | 10 | `pools/small_folk_hearth_folk_male_4.dds` | pool |
| 23 | MAG | Magical Forest | 10 | `pools/elves_forest_council_elves_male_8.dds` | pool |
| 24 | NOH | Noloreh | 10 | `additions/ruler_noh.dds` | ruler_bespoke |
| 25 | TUM | Tumm-Melk | 10 | `additions/ruler_tum.dds` | ruler_bespoke |
| 26 | DOB | Dobbum | 9 | `pools/small_folk_hearth_folk_male_1.dds` | pool |
| 27 | GLR | Gloam Rings | 9 | `pools/mycids_mycid_rings_none_1.dds` | pool |
| 28 | ISM | Isemkei | 9 | `additions/ruler_ism.dds` | ruler_bespoke |
| 29 | RAK | Rakhool | 9 | `additions/ruler_rak.dds` | ruler_bespoke |
| 30 | SFT | Safeton | 9 | `pools/men_lake_aenoran_male_10.dds` | pool |

Other important plain ones not on the list because their realm is small: the Lands of Light's ruler (`pools/sun_elves_sunhot_light_male_1`, the leading Sunhot realm), Lerendor's pool (`men_leren_sea_kings` 2 to 10), the Aenoran lake pool (`men_lake_aenoran` 1 to 12; 13 to 15 have settings), Coldor's court (`men_winter_crown` 1 to 6, 8 to 11), the Magical Forest's council elves, and the Aurevan picture (`lore/zin_aurevan.dds`, a vignette, the only named figure without a setting).

### 2.2 Full file lists per class

**plain_pale** (632 files):

- `zin/` (40): demons_female_1, demons_female_2, demons_male_1, demons_male_2, elves_female_1, elves_female_2, elves_male_1, elves_male_2, ents_female_1, ents_female_2, ents_male_1, ents_male_2, giants_female_1, giants_female_2, giants_male_1, giants_male_2, men_female_1, men_female_2, men_male_1, men_male_2, orcs_female_1, orcs_female_2, orcs_male_1, orcs_male_2, sun_elves_female_1, sun_elves_female_2, sun_elves_male_1, sun_elves_male_2, the_dead_female_1, the_dead_female_2, the_dead_male_1, the_dead_male_2, trolls_female_1, trolls_female_2, trolls_male_1, trolls_male_2, yeti_female_1, yeti_female_2, yeti_male_1, yeti_male_2
- `zin/additions/` (286): pool_arcanists_1, pool_arcanists_2, pool_arcanists_3, pool_baazir_1, pool_baazir_2, pool_baazir_3, pool_baazir_4, pool_chalgwyn_1, pool_chalgwyn_2, pool_chalgwyn_3, pool_chalgwyn_4, pool_chalgwyn_5, pool_chalgwyn_6, pool_chalgwyn_7, pool_chalgwyn_8, pool_chorwyn_1, pool_chorwyn_2, pool_chorwyn_3, pool_chorwyn_4, pool_dunorar_1, pool_dunorar_2, pool_dunorar_3, pool_dunorar_4, pool_esiroth_1, pool_esiroth_2, pool_esiroth_3, pool_esiroth_4, pool_groonar_1, pool_groonar_2, pool_groonar_3, pool_gwyrrith_1, pool_gwyrrith_2, pool_gwyrrith_3, pool_gwyrrith_4, pool_gwyrrith_5, pool_gwyrrith_6, pool_hoolshiin_1, pool_hoolshiin_2, pool_hoolshiin_3, pool_hoolshiin_4, pool_iselwen_1, pool_iselwen_2, pool_iselwen_4, pool_iselwen_5, pool_iselwen_6, pool_kaar_1, pool_kaar_2, pool_kaar_3, pool_koldrok_1, pool_koldrok_2, pool_koldrok_3, pool_koldrok_4, pool_koldrok_5, pool_koldrok_6, pool_kuthar_1, pool_kuthar_2, pool_kuthar_3, pool_kuthar_4, pool_kuthar_5, pool_kuthar_6, pool_lumwen_1, pool_lumwen_2, pool_lumwen_3, pool_meqqar_1, pool_meqqar_2, pool_meqqar_3, pool_meqqar_4, pool_meqqar_5, pool_meqqar_6, pool_nurioth_1, pool_nurioth_2, pool_nurioth_3, pool_nurioth_4, pool_nurioth_5, pool_nurioth_6, pool_nuurlen_1, pool_nuurlen_2, pool_nuurlen_3, pool_nyelith_1, pool_nyelith_2, pool_nyelith_3, pool_rokas_people_1, pool_rokas_people_2, pool_rokas_people_3, pool_rokas_people_4, pool_rudthel_1, pool_rudthel_2, pool_rudthel_3, pool_rudthel_4, pool_rundhrem_1, pool_rundhrem_2, pool_rundhrem_3, pool_rundhrem_4, pool_selaar_1, pool_selaar_2, pool_selaar_3, pool_selaar_4, pool_selaar_5, pool_selaar_6, pool_shemaar_1, pool_shemaar_2, pool_shemaar_3, pool_streimai_1, pool_streimai_2, pool_streimai_3, pool_streimai_4, pool_streimai_5, pool_streimai_6, pool_streimai_7, pool_streimai_8, pool_streimai_9, pool_suunaq_1, pool_suunaq_2, pool_suunaq_3, pool_suunaq_4, pool_taxum_1, pool_taxum_2, pool_taxum_3, pool_tiruun_1, pool_tiruun_2, pool_tiruun_3, pool_tiruun_4, pool_tzorrin_1, pool_tzorrin_2, pool_tzorrin_3, pool_tzurkan_1, pool_tzurkan_2, pool_tzurkan_3, pool_tzurkan_4, pool_ulazek_1, pool_ulazek_2, pool_ulazek_3, pool_ulazek_4, pool_ulazek_5, pool_ulazek_6, pool_ulvkarn_1, pool_ulvkarn_2, pool_ulvkarn_3, pool_ulvkarn_4, pool_ulvkarn_5, pool_ulvkarn_6, pool_ushkaal_1, pool_ushkaal_2, pool_ushkaal_3, pool_venkir_1, pool_venkir_10, pool_venkir_2, pool_venkir_3, pool_venkir_4, pool_venkir_5, pool_venkir_6, pool_venkir_7, pool_venkir_8, pool_venkir_9, pool_zhavesh_1, pool_zhavesh_2, pool_zhavesh_3, ruler_ael, ruler_aln, ruler_aro, ruler_ash, ruler_ats, ruler_auo, ruler_bek, ruler_blu, ruler_brz, ruler_buu, ruler_dae, ruler_dld, ruler_dlo, ruler_dnr, ruler_dnt, ruler_drn, ruler_dsk, ruler_dwa, ruler_erg, ruler_ero, ruler_esi, ruler_etz, ruler_fii, ruler_fil, ruler_gll, ruler_hap, ruler_hii, ruler_hlg, ruler_hls, ruler_hot, ruler_hrd, ruler_hrn, ruler_ifo, ruler_ila, ruler_ilm, ruler_isd, ruler_ism, ruler_kaa, ruler_kau, ruler_khb, ruler_khr, ruler_kno, ruler_koa, ruler_krr, ruler_ktd, ruler_lai, ruler_lbs, ruler_lei, ruler_lio, ruler_lmk, ruler_lut, ruler_mas, ruler_mdh, ruler_mdk, ruler_mih, ruler_mlm, ruler_moh, ruler_mrw, ruler_msg, ruler_mud, ruler_ngh, ruler_ngi, ruler_nim, ruler_nip, ruler_nld, ruler_nlk, ruler_noh, ruler_noq, ruler_nsh, ruler_nua, ruler_nuh, ruler_nur, ruler_nuu, ruler_nuw, ruler_orn, ruler_otr, ruler_pek, ruler_plh, ruler_prl, ruler_rak, ruler_rfw, ruler_rhm, ruler_rhv, ruler_rnb, ruler_ron, ruler_sae, ruler_seb, ruler_seu, ruler_shc, ruler_shh, ruler_shn, ruler_sku, ruler_smp, ruler_srr, ruler_ste, ruler_sti, ruler_sto, ruler_suk, ruler_sul, ruler_suy, ruler_tam, ruler_thy, ruler_tin, ruler_tls, ruler_trr, ruler_trw, ruler_try, ruler_tth, ruler_tum, ruler_tuo, ruler_uka, ruler_ulv, ruler_ulw, ruler_vae, ruler_vat, ruler_vid, ruler_vng, ruler_vrd, ruler_vrh, ruler_vst, ruler_wel, ruler_wul, ruler_yai, ruler_yas, ruler_ylk, ruler_zaa, ruler_zha, ruler_zhn, ruler_zil
- `zin/pools/` (306): demons_nether_houses_male_1, demons_nether_houses_male_2, demons_nether_houses_male_3, demons_nether_houses_male_4, demons_nether_houses_male_5, demons_netherborn_female_1, demons_netherborn_male_1, demons_netherborn_male_2, demons_netherborn_male_3, demons_netherborn_male_4, demons_netherborn_male_5, demons_netherborn_male_6, demons_sun_rim_march_male_1, demons_sun_rim_march_male_2, demons_sun_rim_march_male_3, demons_sun_rim_march_male_4, demons_sun_rim_march_male_5, demons_sun_rim_march_male_6, dwarf_goblins_road_warrens_add_1, dwarf_goblins_road_warrens_add_2, dwarf_goblins_road_warrens_add_3, dwarf_goblins_road_warrens_add_4, dwarf_goblins_road_warrens_add_5, dwarf_goblins_road_warrens_add_6, dwarf_goblins_road_warrens_male_1, dwarf_goblins_road_warrens_male_2, dwarf_goblins_road_warrens_male_3, dwarf_goblins_road_warrens_male_4, dwarf_goblins_road_warrens_male_5, dwarf_goblins_road_warrens_male_6, dwarf_goblins_road_warrens_male_7, dwarves_ice_clans_male_1, dwarves_north_delvers_male_1, dwarves_north_delvers_male_2, dwarves_north_delvers_male_3, dwarves_north_delvers_male_4, dwarves_north_delvers_male_5, dwarves_north_delvers_male_6, dwarves_north_delvers_male_7, dwarves_wall_delvers_add_1, dwarves_wall_delvers_add_2, dwarves_wall_delvers_add_3, dwarves_wall_delvers_add_4, dwarves_wall_delvers_add_5, dwarves_wall_delvers_add_6, elves_forest_council_elves_male_1, elves_forest_council_elves_male_10, elves_forest_council_elves_male_11, elves_forest_council_elves_male_2, elves_forest_council_elves_male_3, elves_forest_council_elves_male_4, elves_forest_council_elves_male_5, elves_forest_council_elves_male_6, elves_forest_council_elves_male_7, elves_forest_council_elves_male_8, elves_forest_council_elves_male_9, elves_gala_court_male_1, elves_gala_court_male_2, elves_gala_court_male_3, elves_gala_court_male_4, elves_gala_court_male_5, elves_gala_court_male_6, elves_gala_court_male_7, elves_gala_court_male_8, elves_gala_court_male_9, elves_god_forest_keepers_none_1, elves_hill_kingdom_elves_male_1, elves_hill_kingdom_elves_male_2, elves_hill_kingdom_elves_male_3, elves_hill_kingdom_elves_male_4, elves_hill_kingdom_elves_male_5, elves_hill_kingdom_elves_male_6, elves_hill_kingdom_elves_male_7, elves_kingdom_forest_elves_female_1, elves_kingdom_forest_elves_male_1, elves_kingdom_forest_elves_male_2, elves_kingdom_forest_elves_male_3, elves_kingdom_forest_elves_male_4, elves_kingdom_forest_elves_male_5, elves_kingdom_forest_elves_male_6, elves_lake_elves_male_1, elves_lake_elves_male_2, elves_lake_elves_male_3, elves_lake_elves_male_4, elves_lake_elves_male_5, elves_lake_elves_male_6, elves_lake_elves_male_7, elves_pass_wardens_male_1, elves_pass_wardens_male_2, elves_pass_wardens_male_3, elves_pass_wardens_male_4, elves_pass_wardens_male_5, elves_pass_wardens_male_6, elves_pass_wardens_male_7, elves_rift_coast_elves_male_1, elves_rift_coast_elves_male_2, elves_rift_coast_elves_male_3, elves_rift_coast_elves_male_4, elves_rift_coast_elves_male_5, elves_rift_coast_elves_male_6, elves_rift_coast_elves_male_7, elves_roost_keepers_male_1, elves_roost_keepers_male_2, elves_roost_keepers_male_3, elves_roost_keepers_male_4, elves_roost_keepers_male_5, elves_roost_keepers_male_6, elves_roost_keepers_male_7, ents_kilinti_ents_none_1, ents_kilinti_ents_none_2, ents_kilinti_ents_none_3, ents_kilinti_ents_none_4, giants_cairn_giants_male_1, giants_cairn_giants_male_2, giants_cairn_giants_male_3, giants_cairn_giants_male_4, giants_cairn_giants_male_5, giants_cairn_giants_male_6, giants_cairn_giants_male_7, giants_hill_giants_male_1, giants_hill_giants_male_2, giants_hill_giants_male_3, giants_hill_giants_male_4, giants_hill_giants_male_5, giants_ice_giants_male_1, giants_ice_giants_male_2, giants_ice_giants_male_3, giants_ice_giants_male_4, giants_ice_giants_male_5, giants_ice_giants_male_6, giants_ice_giants_male_7, gnomes_holt_gnomes_add_1, gnomes_holt_gnomes_add_2, gnomes_holt_gnomes_add_3, gnomes_holt_gnomes_add_4, gnomes_holt_gnomes_add_5, gnomes_holt_gnomes_add_6, gnomes_holt_gnomes_male_1, gnomes_holt_gnomes_male_2, gnomes_holt_gnomes_male_3, gnomes_holt_gnomes_male_4, gnomes_holt_gnomes_male_5, gnomes_holt_gnomes_male_6, gnomes_holt_gnomes_male_7, goblins_goblin_warrens_male_1, goblins_goblin_warrens_male_2, goblins_goblin_warrens_male_3, goblins_grave_hosts_male_1, hobgoblins_king_warrens_male_1, hobgoblins_king_warrens_male_2, hobgoblins_king_warrens_male_3, hobgoblins_spring_warrens_add_1, hobgoblins_spring_warrens_add_2, hobgoblins_spring_warrens_male_1, men_buldor_companies_male_2, men_buldor_companies_male_3, men_buldor_companies_male_4, men_buldor_companies_male_5, men_buldor_companies_male_6, men_buldor_companies_male_7, men_devil_bound_male_1, men_devil_bound_male_2, men_devil_bound_male_3, men_devil_bound_male_4, men_devil_bound_male_5, men_devil_bound_male_6, men_gektor_household_male_1, men_gektor_household_male_2, men_gektor_household_male_3, men_gektor_household_male_4, men_gektor_household_male_5, men_gektor_household_male_6, men_lake_aenoran_male_1, men_lake_aenoran_male_10, men_lake_aenoran_male_11, men_lake_aenoran_male_12, men_lake_aenoran_male_2, men_lake_aenoran_male_3, men_lake_aenoran_male_4, men_lake_aenoran_male_5, men_lake_aenoran_male_6, men_lake_aenoran_male_7, men_lake_aenoran_male_8, men_lake_aenoran_male_9, men_leren_sea_kings_male_10, men_leren_sea_kings_male_11, men_leren_sea_kings_male_2, men_leren_sea_kings_male_3, men_leren_sea_kings_male_4, men_leren_sea_kings_male_5, men_leren_sea_kings_male_6, men_leren_sea_kings_male_7, men_leren_sea_kings_male_8, men_leren_sea_kings_male_9, men_mirolon_wardens_male_1, men_mirolon_wardens_male_10, men_mirolon_wardens_male_11, men_mirolon_wardens_male_2, men_mirolon_wardens_male_3, men_mirolon_wardens_male_4, men_mirolon_wardens_male_5, men_mirolon_wardens_male_6, men_mirolon_wardens_male_7, men_mirolon_wardens_male_8, men_mirolon_wardens_male_9, men_noris_riders_male_10, men_noris_riders_male_11, men_noris_riders_male_2, men_noris_riders_male_3, men_noris_riders_male_4, men_noris_riders_male_5, men_noris_riders_male_6, men_noris_riders_male_7, men_noris_riders_male_8, men_noris_riders_male_9, men_river_kings_male_10, men_river_kings_male_8, men_river_kings_male_9, men_winter_crown_male_1, men_winter_crown_male_10, men_winter_crown_male_11, men_winter_crown_male_2, men_winter_crown_male_3, men_winter_crown_male_4, men_winter_crown_male_5, men_winter_crown_male_6, men_winter_crown_male_8, men_winter_crown_male_9, men_zilin_pilgrims_male_1, men_zilin_pilgrims_male_2, men_zilin_pilgrims_male_3, men_zilin_pilgrims_male_4, men_zilin_pilgrims_male_5, men_zilin_pilgrims_male_6, men_zilin_pilgrims_male_7, men_zilin_pilgrims_male_8, mycids_mycid_rings_none_1, ogres_grave_hosts_male_1, ogres_iron_clans_male_1, ogres_iron_clans_male_2, orcs_iron_clans_male_1, orcs_iron_clans_male_2, orcs_iron_clans_male_5, orcs_iron_clans_male_6, orcs_iron_clans_male_7, orcs_sea_orcs_male_7, orcs_volcano_clans_male_1, orcs_volcano_clans_male_10, orcs_volcano_clans_male_2, orcs_volcano_clans_male_3, orcs_volcano_clans_male_4, orcs_volcano_clans_male_5, orcs_volcano_clans_male_7, orcs_volcano_clans_male_8, orcs_volcano_clans_male_9, small_folk_hearth_folk_male_1, small_folk_hearth_folk_male_2, small_folk_hearth_folk_male_3, small_folk_hearth_folk_male_4, small_folk_hearth_folk_male_5, small_folk_hearth_folk_male_6, small_folk_hearth_folk_male_7, spirits_grave_hosts_male_1, sun_elves_sunhot_isles_male_1, sun_elves_sunhot_isles_male_2, sun_elves_sunhot_isles_male_3, sun_elves_sunhot_isles_male_4, sun_elves_sunhot_isles_male_5, sun_elves_sunhot_isles_male_6, sun_elves_sunhot_isles_male_7, sun_elves_sunhot_light_male_1, sun_elves_sunhot_light_male_2, sun_elves_sunhot_light_male_3, sun_elves_sunhot_light_male_4, sun_elves_sunhot_light_male_5, the_dead_grave_hosts_male_1, the_dead_grave_hosts_male_2, the_dead_grave_hosts_male_3, the_dead_grave_hosts_male_4, the_dead_grave_hosts_male_5, the_dead_grave_hosts_male_6, tree_people_baelim_none_1, tree_people_baelim_none_2, tree_people_baelim_none_3, tree_people_baelim_none_4, tree_people_baelim_none_5, tree_people_baelim_none_6, trolls_troll_tribes_add_1, trolls_troll_tribes_add_2, trolls_troll_tribes_add_3, trolls_troll_tribes_add_4, trolls_troll_tribes_add_5, trolls_troll_tribes_add_6, yeti_height_yeti_male_1, yeti_height_yeti_male_2, yeti_height_yeti_male_3, yeti_height_yeti_male_4, yeti_height_yeti_male_5, yeti_height_yeti_male_6, yeti_height_yeti_male_7, yeti_yeti_clans_add_1, yeti_yeti_clans_add_2, yeti_yeti_clans_add_3, yeti_yeti_clans_add_4, yeti_yeti_clans_add_5, yeti_yeti_clans_add_6

**plain_dark** (18 files):

- `GER/` (1): portrait_GER_oswald_lutz
- `gfx/leaders/` (4): leader_marshal_unknown, leader_unknown, leader_unknown_female, operative_unknown
- `zin/` (1): zols_dead_emblem
- `zin/additions/` (1): pool_iselwen_3
- `zin/pools/` (11): orcs_sea_orcs_male_3, orcs_sea_orcs_male_4, orcs_sea_orcs_male_5, orcs_sea_orcs_male_6, orcs_veshazel_court_male_2, orcs_wild_holds_male_1, orcs_wild_holds_male_3, trolls_troll_tribes_male_4, trolls_troll_tribes_male_5, trolls_troll_tribes_male_6, trolls_troll_tribes_male_7

**vignette** (12 files):

- `zin/lore/` (8): zin_aurevan, zin_einar, zin_einar_armoured, zin_einar_crowned, zin_einar_maimed, zin_kusven, zin_varner, zin_volgan
- `zin/pools/` (4): orcs_wild_holds_male_4, orcs_wild_holds_male_5, orcs_wild_holds_male_6, orcs_wild_holds_male_7

**environment** (436 files):

- `zin/additions/` (10): ruler_aby, ruler_bau, ruler_bud, ruler_dus, ruler_ghu, ruler_glm, ruler_hll, ruler_krt, ruler_lun, ruler_mgg
- `zin/k107/` (18): OXU_zin_ruler, zin_regional_dolon_mirax, zin_regional_khorvrath_ulvix, zin_regional_nezer_tolmox, zin_regional_oxur_dumarix, zin_regional_oxur_duravix, zin_regional_oxur_gorvax, zin_regional_oxur_halvex, zin_regional_oxur_ilqax, zin_regional_oxur_nolqex, zin_regional_oxur_noravex, zin_regional_oxur_pemox, zin_regional_oxur_qelmix, zin_regional_oxur_ruvex, zin_regional_oxur_tavex, zin_regional_oxur_telmax, zin_volgan_branox, zin_volgan_halqex
- `zin/lore/` (10): AEN_zin_ruler, GOL_zin_ruler, NET_zin_ruler, zin_afrit_true, zin_bastian, zin_einar_companion_1, zin_einar_companion_2, zin_golbran, zin_lorien, zin_luisa
- `zin/pools/` (398): dark_elves_dark_elves_male_1, dark_elves_dark_elves_male_2, dark_elves_dark_elves_male_3, dark_elves_dark_elves_male_4, dark_elves_dark_elves_male_5, dark_elves_dark_elves_male_6, demons_veshazel_court_male_1, demons_veshazel_court_male_2, demons_veshazel_court_male_3, demons_veshazel_court_male_4, dwarves_wall_delvers_male_1, dwarves_wall_delvers_male_2, dwarves_wall_delvers_male_3, dwarves_wall_delvers_male_4, dwarves_wall_delvers_male_5, dwarves_wall_delvers_male_6, dwarves_wall_delvers_male_7, dwarves_west_delvers_male_1, dwarves_west_delvers_male_2, dwarves_west_delvers_male_3, dwarves_west_delvers_male_4, dwarves_west_delvers_male_5, dwarves_west_delvers_male_6, dwarves_west_delvers_male_7, elves_ashgrove_houses_male_1, elves_ashgrove_houses_male_2, elves_ashgrove_houses_male_3, elves_ashgrove_houses_male_4, elves_ashgrove_houses_male_5, elves_ashgrove_houses_male_6, elves_quay_folk_male_1, elves_stayed_houses_male_1, elves_stayed_houses_male_2, elves_stayed_houses_male_3, elves_stayed_houses_male_4, elves_stayed_houses_male_5, elves_stayed_houses_male_6, goblins_crag_warrens_male_1, goblins_crag_warrens_male_2, goblins_crag_warrens_male_3, goblins_crag_warrens_male_4, goblins_crag_warrens_male_5, goblins_crag_warrens_male_6, goblins_goblin_warrens_male_4, goblins_goblin_warrens_male_5, goblins_goblin_warrens_male_6, goblins_goblin_warrens_male_7, goblins_goblin_warrens_male_8, goblins_goblin_warrens_male_9, goblins_iron_clans_male_1, goblins_king_warrens_male_1, goblins_king_warrens_male_2, goblins_king_warrens_male_3, goblins_king_warrens_male_4, goblins_spring_warrens_male_1, goblins_spring_warrens_male_2, goblins_spring_warrens_male_3, goblins_spring_warrens_male_4, goblins_spring_warrens_male_5, goblins_spring_warrens_male_6, goblins_volcano_clans_male_1, hobgoblins_goblin_warrens_male_1, hobgoblins_spring_warrens_male_2, men_baelim_male_1, men_buldor_companies_male_1, men_caravan_princes_female_1, men_caravan_princes_male_1, men_caravan_princes_male_10, men_caravan_princes_male_11, men_caravan_princes_male_12, men_caravan_princes_male_2, men_caravan_princes_male_3, men_caravan_princes_male_4, men_caravan_princes_male_5, men_caravan_princes_male_6, men_caravan_princes_male_7, men_caravan_princes_male_8, men_caravan_princes_male_9, men_chart_islanders_male_1, men_chart_islanders_male_10, men_chart_islanders_male_11, men_chart_islanders_male_12, men_chart_islanders_male_13, men_chart_islanders_male_2, men_chart_islanders_male_3, men_chart_islanders_male_4, men_chart_islanders_male_5, men_chart_islanders_male_6, men_chart_islanders_male_7, men_chart_islanders_male_8, men_chart_islanders_male_9, men_corsair_lords_male_1, men_corsair_lords_male_2, men_corsair_lords_male_3, men_corsair_lords_male_4, men_corsair_lords_male_5, men_corsair_lords_male_6, men_corsair_lords_male_7, men_dondor_brutes_male_1, men_dondor_brutes_male_10, men_dondor_brutes_male_11, men_dondor_brutes_male_2, men_dondor_brutes_male_3, men_dondor_brutes_male_4, men_dondor_brutes_male_5, men_dondor_brutes_male_6, men_dondor_brutes_male_7, men_dondor_brutes_male_8, men_dondor_brutes_male_9, men_ember_freeholds_male_1, men_ember_freeholds_male_2, men_ember_freeholds_male_3, men_ember_freeholds_male_4, men_ember_freeholds_male_5, men_ember_freeholds_male_6, men_ember_freeholds_male_7, men_free_crowns_north_male_1, men_free_crowns_north_male_10, men_free_crowns_north_male_11, men_free_crowns_north_male_2, men_free_crowns_north_male_3, men_free_crowns_north_male_4, men_free_crowns_north_male_5, men_free_crowns_north_male_6, men_free_crowns_north_male_7, men_free_crowns_north_male_8, men_free_crowns_north_male_9, men_girdon_wardens_male_1, men_girdon_wardens_male_2, men_girdon_wardens_male_3, men_girdon_wardens_male_4, men_girdon_wardens_male_5, men_girdon_wardens_male_6, men_girdon_wardens_male_7, men_goodin_sunfolk_male_1, men_goodin_sunfolk_male_2, men_goodin_sunfolk_male_3, men_goodin_sunfolk_male_4, men_goodin_sunfolk_male_5, men_goodin_sunfolk_male_6, men_goodin_sunfolk_male_7, men_gunwyn_clans_male_1, men_gunwyn_clans_male_10, men_gunwyn_clans_male_11, men_gunwyn_clans_male_2, men_gunwyn_clans_male_3, men_gunwyn_clans_male_4, men_gunwyn_clans_male_5, men_gunwyn_clans_male_6, men_gunwyn_clans_male_7, men_gunwyn_clans_male_8, men_gunwyn_clans_male_9, men_hearth_folk_male_1, men_hill_giants_male_1, men_hill_giants_male_2, men_ice_clans_male_1, men_ice_clans_male_10, men_ice_clans_male_11, men_ice_clans_male_12, men_ice_clans_male_13, men_ice_clans_male_14, men_ice_clans_male_15, men_ice_clans_male_16, men_ice_clans_male_17, men_ice_clans_male_18, men_ice_clans_male_19, men_ice_clans_male_2, men_ice_clans_male_3, men_ice_clans_male_4, men_ice_clans_male_5, men_ice_clans_male_6, men_ice_clans_male_7, men_ice_clans_male_8, men_ice_clans_male_9, men_isle_houses_male_1, men_isle_houses_male_2, men_isle_houses_male_3, men_isle_houses_male_4, men_isle_houses_male_5, men_isle_houses_male_6, men_isle_houses_male_7, men_kilinti_ents_male_1, men_kilinti_ents_male_2, men_kilinti_ents_male_3, men_lake_aenoran_male_13, men_lake_aenoran_male_14, men_lake_aenoran_male_15, men_lake_road_cities_male_1, men_lake_road_cities_male_2, men_lake_road_cities_male_3, men_lake_road_cities_male_4, men_lake_road_cities_male_5, men_lake_road_cities_male_6, men_lake_road_cities_male_7, men_leren_sea_kings_male_1, men_march_folk_male_1, men_march_folk_male_2, men_march_folk_male_3, men_march_folk_male_4, men_march_folk_male_5, men_march_folk_male_6, men_march_folk_male_7, men_melkgard_warlords_male_1, men_melkgard_warlords_male_2, men_melkgard_warlords_male_3, men_melkgard_warlords_male_4, men_melkgard_warlords_male_5, men_melkgard_warlords_male_6, men_melkgard_warlords_male_7, men_miaed_pass_lords_male_1, men_miaed_pass_lords_male_2, men_miaed_pass_lords_male_3, men_miaed_pass_lords_male_4, men_miaed_pass_lords_male_5, men_miaed_pass_lords_male_6, men_miaed_pass_lords_male_7, men_mirolon_wardens_female_1, men_naamis_sea_crown_female_1, men_naamis_sea_crown_male_1, men_naamis_sea_crown_male_2, men_naamis_sea_crown_male_3, men_naamis_sea_crown_male_4, men_naamis_sea_crown_male_5, men_naamis_sea_crown_male_6, men_noris_riders_male_1, men_orato_fishers_male_1, men_orato_fishers_male_2, men_orato_fishers_male_3, men_orato_fishers_male_4, men_orato_fishers_male_5, men_orato_fishers_male_6, men_orato_fishers_male_7, men_quay_folk_male_1, men_quay_folk_male_2, men_quay_folk_male_3, men_quay_folk_male_4, men_quay_folk_male_5, men_quay_folk_male_6, men_red_lands_tribunes_male_1, men_red_lands_tribunes_male_2, men_red_lands_tribunes_male_3, men_red_lands_tribunes_male_4, men_red_lands_tribunes_male_5, men_red_lands_tribunes_male_6, men_red_lands_tribunes_male_7, men_red_lands_tribunes_male_8, men_redbark_tribes_male_1, men_redbark_tribes_male_2, men_redbark_tribes_male_3, men_redbark_tribes_male_4, men_redbark_tribes_male_5, men_redbark_tribes_male_6, men_redbark_tribes_male_7, men_reindeer_clans_male_1, men_reindeer_clans_male_2, men_reindeer_clans_male_3, men_reindeer_clans_male_4, men_reindeer_clans_male_5, men_reindeer_clans_male_6, men_reindeer_clans_male_7, men_reindeer_clans_male_8, men_reindeer_clans_male_9, men_river_kings_male_1, men_river_kings_male_2, men_river_kings_male_3, men_river_kings_male_4, men_river_kings_male_5, men_river_kings_male_6, men_river_kings_male_7, men_selen_ranger_male_1, men_selen_ranger_male_2, men_selen_ranger_male_3, men_selen_ranger_male_4, men_selen_ranger_male_5, men_selen_ranger_male_6, men_selen_ranger_male_7, men_selen_ranger_male_8, men_southern_islanders_male_1, men_southern_islanders_male_10, men_southern_islanders_male_11, men_southern_islanders_male_12, men_southern_islanders_male_13, men_southern_islanders_male_14, men_southern_islanders_male_15, men_southern_islanders_male_2, men_southern_islanders_male_3, men_southern_islanders_male_4, men_southern_islanders_male_5, men_southern_islanders_male_6, men_southern_islanders_male_7, men_southern_islanders_male_8, men_southern_islanders_male_9, men_steppe_rider_male_1, men_steppe_rider_male_2, men_steppe_rider_male_3, men_steppe_rider_male_4, men_steppe_rider_male_5, men_steppe_rider_male_6, men_steppe_rider_male_7, men_strait_folk_male_1, men_strait_folk_male_2, men_strait_folk_male_3, men_strait_folk_male_4, men_strait_folk_male_5, men_strait_folk_male_6, men_strait_folk_male_7, men_sunhot_isles_male_1, men_sunhot_light_male_1, men_sunhot_light_male_2, men_sunhot_western_male_1, men_sunhot_western_male_2, men_teste_valley_folk_male_1, men_teste_valley_folk_male_2, men_teste_valley_folk_male_3, men_teste_valley_folk_male_4, men_teste_valley_folk_male_5, men_teste_valley_folk_male_6, men_teste_valley_folk_male_7, men_vale_folk_male_1, men_vale_folk_male_2, men_vale_folk_male_3, men_vale_folk_male_4, men_vale_folk_male_5, men_vale_folk_male_6, men_vale_folk_male_7, men_vale_folk_male_8, men_veiled_folk_female_1, men_veiled_folk_male_1, men_veiled_folk_male_2, men_veiled_folk_male_3, men_veiled_folk_male_4, men_veiled_folk_male_5, men_veiled_folk_male_6, men_veshazel_court_male_1, men_vindael_seafarers_male_1, men_vindael_seafarers_male_2, men_vindael_seafarers_male_3, men_vindael_seafarers_male_4, men_vindael_seafarers_male_5, men_vindael_seafarers_male_6, men_vindael_seafarers_male_7, men_wahatud_oasis_folk_male_1, men_wahatud_oasis_folk_male_2, men_wahatud_oasis_folk_male_3, men_wahatud_oasis_folk_male_4, men_wahatud_oasis_folk_male_5, men_wahatud_oasis_folk_male_6, men_wahatud_oasis_folk_male_7, men_western_guilds_male_1, men_western_guilds_male_2, men_western_guilds_male_3, men_western_guilds_male_4, men_western_guilds_male_5, men_western_guilds_male_6, men_western_guilds_male_7, men_white_loch_folk_male_1, men_white_loch_folk_male_2, men_white_loch_folk_male_3, men_white_loch_folk_male_4, men_white_loch_folk_male_5, men_white_loch_folk_male_6, men_winter_crown_male_7, men_woqood_sealers_male_1, men_woqood_sealers_male_2, men_woqood_sealers_male_3, men_woqood_sealers_male_4, men_woqood_sealers_male_5, men_woqood_sealers_male_6, men_woqood_sealers_male_7, orcs_grave_hosts_male_1, orcs_iron_clans_male_10, orcs_iron_clans_male_3, orcs_iron_clans_male_4, orcs_iron_clans_male_8, orcs_iron_clans_male_9, orcs_netherborn_male_1, orcs_sea_orcs_male_1, orcs_sea_orcs_male_2, orcs_veshazel_court_male_1, orcs_volcano_clans_male_6, orcs_wild_holds_male_2, sun_elves_sunhot_western_male_1, sun_elves_sunhot_western_male_2, sun_elves_sunhot_western_male_3, sun_elves_sunhot_western_male_4, sun_elves_sunhot_western_male_5, sun_elves_sunhot_western_male_6, trolls_troll_tribes_male_1, trolls_troll_tribes_male_2, trolls_troll_tribes_male_3, unknown_western_guilds_male_1, yeti_yeti_clans_male_1, yeti_yeti_clans_male_2, yeti_yeti_clans_male_3, yeti_yeti_clans_male_4, yeti_yeti_clans_male_5, yeti_yeti_clans_male_6, yeti_yeti_clans_male_7

## 3. Portrait quality by eye, per people

### 3.1 Animal heads on human bodies (K106, K213, K220)

Picture: `art_pictures/portraits_animal_head_rulers.jpg`.
None of K106's replacements reached the game: the owl-folk, deer-folk, crab-folk and spider-folk pictures that K106 retired in the data (a499b8a74) are still the installed portraits, and no new being was drawn into `gfx/`.
Every one of these is a beast's head on a man's shoulders in a tunic or a high-collared coat; even the classical myth beings K106 kept (centaurs, satyrs, minotaurs, serpent folk, sphinxes, werewolves) are drawn as a horse, goat, bull, snake, lion or wolf head on a clothed man, which K106 itself forbids ("never an animal head on a man").

| Tag | Realm | People | Ruler file |
| --- | --- | --- | --- |
| ALN | Alangsol | baazir | `additions/ruler_aln.dds` |
| ASH | Ashnuur | nurioth | `additions/ruler_ash.dds` |
| ATS | Atssuun | suunaq | `additions/ruler_ats.dds` |
| DAE | Darkhere | ulvkarn | `additions/ruler_dae.dds` |
| ETZ | Etzurrin | ulazek | `additions/ruler_etz.dds` |
| DLO | Dlomntod | streimai | `additions/ruler_dlo.dds` |
| DNT | Dountumm | rundhrem | `additions/ruler_dnt.dds` |
| DRN | Dransel | selaar | `additions/ruler_drn.dds` |
| DWA | Dwaarqaad | shemaar | `additions/ruler_dwa.dds` |
| GLL | The Gull Kingdom | venkir | `additions/ruler_gll.dds` |
| HLS | Hailasang | nurioth | `additions/ruler_hls.dds` |
| ILA | Ilathel | meqqar | `additions/ruler_ila.dds` |
| ILM | Ilamola | meqqar | `additions/ruler_ilm.dds` |
| ISD | Isdun | iselwen | `additions/ruler_isd.dds` |
| ISM | Isemkei | iselwen | `additions/ruler_ism.dds` |
| KAA | Kaaloor | ushkaal | `additions/ruler_kaa.dds` |
| KHB | Khaarbaaz | baazir | `additions/ruler_khb.dds` |
| KOA | Korasuna | meqqar | `additions/ruler_koa.dds` |
| KRR | Korrazek | tzurkan | `additions/ruler_krr.dds` |
| KTD | Kitodolwai | venkir | `additions/ruler_ktd.dds` |
| LAI | Laisura | chorwyn | `additions/ruler_lai.dds` |
| MDH | Modhi Rodirik | iselwen | `additions/ruler_mdh.dds` |
| MIH | Mishaleth | selaar | `additions/ruler_mih.dds` |
| MLM | Melmeq | meqqar | `additions/ruler_mlm.dds` |
| MOH | Mohelin | gwyrrith | `additions/ruler_moh.dds` |
| MRW | Morwelc | ulazek | `additions/ruler_mrw.dds` |
| MSG | Mosgul | ulazek | `additions/ruler_msg.dds` |
| MUD | Murth-Doun | tzurkan | `additions/ruler_mud.dds` |
| NGI | Ngiruwa | nuurlen | `additions/ruler_ngi.dds` |
| NIM | Nimdol | rundhrem | `additions/ruler_nim.dds` |
| NIP | Nipalawun | streimai | `additions/ruler_nip.dds` |
| NOH | Noloreh | esiroth | `additions/ruler_noh.dds` |
| NSH | Neshil | venkir | `additions/ruler_nsh.dds` |
| NUA | Nurathis | nurioth | `additions/ruler_nua.dds` |
| NUR | Nurolena | nuurlen | `additions/ruler_nur.dds` |
| NUU | Nuurkhaar | nurioth | `additions/ruler_nuu.dds` |
| NUW | Nuwanuwa | gwyrrith | `additions/ruler_nuw.dds` |
| OTR | Otkrag | venkir | `additions/ruler_otr.dds` |
| PEK | Pellkith | gwyrrith | `additions/ruler_pek.dds` |
| RAK | Rakhool | suunaq | `additions/ruler_rak.dds` |
| RFW | Rifaiwe | streimai | `additions/ruler_rfw.dds` |
| RHM | Rhumarae | esiroth | `additions/ruler_rhm.dds` |
| RON | Rongayaso | nurioth | `additions/ruler_ron.dds` |
| SAE | Saenntarv | selaar | `additions/ruler_sae.dds` |
| SEB | Selbaaz | baazir | `additions/ruler_seb.dds` |
| SEU | Sessur | gwyrrith | `additions/ruler_seu.dds` |
| SHN | Shindor | suunaq | `additions/ruler_shn.dds` |
| STE | Sterr-Chalwe | iselwen | `additions/ruler_ste.dds` |
| STI | Sang Tilu | streimai | `additions/ruler_sti.dds` |
| TAM | Tamoyyan | streimai | `additions/ruler_tam.dds` |
| THY | Thylumi | lumwen | `additions/ruler_thy.dds` |
| TRW | Tarwe-Ligh | chorwyn | `additions/ruler_trw.dds` |
| TRY | Tariyyan | venkir | `additions/ruler_try.dds` |
| TTH | Tathai | selaar | `additions/ruler_tth.dds` |
| TUM | Tumm-Melk | rundhrem | `additions/ruler_tum.dds` |
| TUO | Tumo | shemaar | `additions/ruler_tuo.dds` |
| ULV | Ulvark | ulvkarn | `additions/ruler_ulv.dds` |
| ULW | Ulw-Moruk | ulvkarn | `additions/ruler_ulw.dds` |
| VAE | Vaemur | streimai | `additions/ruler_vae.dds` |
| VAT | Vatolt | streimai | `additions/ruler_vat.dds` |
| VID | Vindklev | venkir | `additions/ruler_vid.dds` |
| VNG | Vengaron | venkir | `additions/ruler_vng.dds` |
| VRD | Verdahil | chorwyn | `additions/ruler_vrd.dds` |
| WUL | Wulgruk | ulvkarn | `additions/ruler_wul.dds` |
| YAI | Yailanga | esiroth | `additions/ruler_yai.dds` |
| YAS | Yasohata | venkir | `additions/ruler_yas.dds` |
| YLK | Yaalkhoor | tzurkan | `additions/ruler_ylk.dds` |
| ZIL | Zilmora | gwyrrith | `additions/ruler_zil.dds` |
| ABY | The Abyss | rokas_people | `additions/ruler_aby.dds` |

Pool files with animal or beast heads (101): `pool_baazir_1`, `pool_baazir_2`, `pool_baazir_3`, `pool_baazir_4`, `pool_chorwyn_1`, `pool_chorwyn_2`, `pool_chorwyn_3`, `pool_chorwyn_4`, `pool_esiroth_1`, `pool_esiroth_2`, `pool_esiroth_3`, `pool_esiroth_4`, `pool_gwyrrith_1`, `pool_gwyrrith_2`, `pool_gwyrrith_3`, `pool_gwyrrith_4`, `pool_gwyrrith_5`, `pool_gwyrrith_6`, `pool_iselwen_1`, `pool_iselwen_2`, `pool_iselwen_3`, `pool_iselwen_4`, `pool_iselwen_5`, `pool_iselwen_6`, `pool_lumwen_1`, `pool_lumwen_2`, `pool_lumwen_3`, `pool_meqqar_1`, `pool_meqqar_2`, `pool_meqqar_3`, `pool_meqqar_4`, `pool_meqqar_5`, `pool_meqqar_6`, `pool_nurioth_1`, `pool_nurioth_2`, `pool_nurioth_3`, `pool_nurioth_4`, `pool_nurioth_5`, `pool_nurioth_6`, `pool_nuurlen_1`, `pool_nuurlen_2`, `pool_nuurlen_3`, `pool_rokas_people_1`, `pool_rokas_people_2`, `pool_rokas_people_3`, `pool_rokas_people_4`, `pool_rundhrem_1`, `pool_rundhrem_2`, `pool_rundhrem_3`, `pool_rundhrem_4`, `pool_selaar_1`, `pool_selaar_2`, `pool_selaar_3`, `pool_selaar_4`, `pool_selaar_5`, `pool_selaar_6`, `pool_shemaar_1`, `pool_shemaar_2`, `pool_shemaar_3`, `pool_streimai_1`, `pool_streimai_2`, `pool_streimai_3`, `pool_streimai_4`, `pool_streimai_5`, `pool_streimai_6`, `pool_streimai_7`, `pool_streimai_8`, `pool_streimai_9`, `pool_suunaq_1`, `pool_suunaq_2`, `pool_suunaq_3`, `pool_suunaq_4`, `pool_tzurkan_1`, `pool_tzurkan_2`, `pool_tzurkan_3`, `pool_tzurkan_4`, `pool_ulazek_1`, `pool_ulazek_2`, `pool_ulazek_3`, `pool_ulazek_4`, `pool_ulazek_5`, `pool_ulazek_6`, `pool_ulvkarn_1`, `pool_ulvkarn_2`, `pool_ulvkarn_3`, `pool_ulvkarn_4`, `pool_ulvkarn_5`, `pool_ulvkarn_6`, `pool_ushkaal_1`, `pool_ushkaal_2`, `pool_ushkaal_3`, `pool_venkir_1`, `pool_venkir_10`, `pool_venkir_2`, `pool_venkir_3`, `pool_venkir_4`, `pool_venkir_5`, `pool_venkir_6`, `pool_venkir_7`, `pool_venkir_8`, `pool_venkir_9`.

By people, the realms (from `heraldry_additions.json`): eagle heads (baazir: ALN, KHB, SEB, VID), goat heads (chorwyn: LAI, TRW, VRD), horse heads on bare-chested men (esiroth, the centaurs: NOH, RHM, YAI), snake heads (gwyrrith: MOH, NUW, PEK, SEU, ZIL), owl heads (iselwen: ISD, ISM, MDH, STE), insect heads (lumwen: THY), hermit-crab bodies in pots and shells (meqqar: ILA, ILM, KOA, MLM), axolotl heads (nurioth: ASH, HLS, NUA, NUU, RON), moth heads (nuurlen: NGI, NUR), rhinoceros heads (ABY, the owner's card), mole heads (rundhrem: DNT, NIM, TUM), deer heads (selaar: DRN, MIH, SAE, TTH), lion heads (shemaar: DWA, TUO), fish heads (streimai: DLO, NIP, RFW, STI, TAM, VAE, VAT), scorpion heads (suunaq: ATS, RAK, SHN), bull heads (tzurkan: KRR, MUD, YLK), toad heads (ulazek: ETZ, MRW, MSG), wolf heads (ulvkarn: DAE, ULV, ULW, WUL), spider heads (ushkaal: KAA), bird heads (venkir: GLL, KTD, NSH, OTR, TRY, VNG, YAS).
That is 20 peoples, 68 realms plus ABY, and 101 pool files (AUO, also an ulazek realm, has a human crone as ruler).
K215 allows one fish people in one remote place; the streimai are seven realms.

### 3.2 Elves (K153, K157)

Picture: `art_pictures/portraits_elves_pale.jpg`.

- The first-generation `elves_male_1` and `elves_male_2` are the rulers of seven realms (ELL Eldalaeth, NMR Naelmora, NRV Nerivaellora, VDN Vardorn; LNW Luniwelo, LVF Living Forest, UNS Nurlaeth): a short modern undercut with a slicked-back crop and a man of about 55 with a plain collar, on a plain pale ground; `elves_female_2` (unused) has a present-day short haircut and a model's smile.
  These are exactly what K153 refused ("too modern or emo").
- The pale pools of the forest council, Gala court, hill kingdom, kingdom forest, lake, pass wardens, rift coast and roost keepers (67 files) are one face type: a middle-aged or old present-day man, lined and sun-damaged, with long pointed ears added, in a plain leather jerkin or green travelling cloak; headbands recur (six files), one undercut (`elves_gala_court_male_5`), one slicked-back crop (`elves_lake_elves_male_1`).
  They are too human, too alike, and dressed as foresters or travellers, not as the high, rich, ancient people of K157; the Gala court's white-and-gold robes are the only rich dress.
- The Ashgrove Houses (6 files) are gaunt, dirty and dishevelled in a burnt landscape; that may be meant for a ruined house, but nothing in the data says so (**unverified** intent).
- The Stayed Houses (6 files, K128) are the best elves in the mod: varied hair, rich dress, interiors and a sunset quay; they follow K157.
- The dark elves (6 files) have a setting (a night quay with lanterns) but all six share one gaunt, sallow, black-haired face.

### 3.3 Angels and the people of Sunhot

Picture with every picture shown: `art_pictures/portraits_sunhot_all.jpg` (33 files).

- **There is no angel portrait in the mod.**
  Angels are a rare people of the bestiary (`bestiary.json`, id `angel`, cards 49 and 50, "nearly twice a man") with no realm and no character; the owner's two angel cards are assigned to the Lands of Light's sun elves (`owner_drawings.json`), and the only pictures drawn from them are the unused first-generation `sun_elves_female_1`, `sun_elves_female_2`, `sun_elves_male_1` and `sun_elves_male_2` (gold and white robes, long pale hair, a plain pale ground).
  Those four are the nearest thing to a heavenly look in the mod, and no character uses them.
- The seven Sunhot realms (LIG, ELV, IGA, TOR, YEN, IHU, SOY) use 24 pictures, all male:
  - `sun_elves_sunhot_light_male_1` to `5` (LIG): blond middle-aged human men with ears and a gold collar, a plain pale bust, no light, no setting; LIG's ruler is `_1`.
  - `sun_elves_sunhot_isles_male_1` to `7` (IHU, SOY): the same plain human type in brown leather; one in plate armour.
  - `sun_elves_sunhot_western_male_1` to `6` (ELV, IGA, TOR, YEN): `_1` a gaunt bald man in a dark room; `_2` to `_6` bruised, dirty, tangled-haired men in rough cloth, in a dusty orange haze: dishevelled travellers, exactly what the brief forbids.
  - `men_sunhot_light_male_1` and `_2` (LIG): ragged peasants with a staff; `men_sunhot_western_male_1`, `_2` and `men_sunhot_isles_male_1`: grim, dark, gritty.
- Nothing in any of them reads as heavenly: no radiance, no white and gold, no peace in the faces, no women, no setting of terraces or light.

### 3.4 Modern or wrong look

Picture: `art_pictures/portraits_modern_look.jpg`.
The v5 prompt asks for "a real, imperfect, individual face, not a model face: pitted, sun-damaged skin" and names no period or culture of dress (`art/source/provenance.jsonl`, for example `ruler_lio`), and many results read as present-day photographs of men in costume:

- Photographic present-day faces: the `pool_arcanists` set (3), `ruler_aro`, `ero`, `hrn`, `ifo`, `lei`, `lio`, `lut`, `prl`, `zhn`, the first-generation `men_*` set (4), `men_buldor_companies` 2 to 7, `men_devil_bound` 1 to 6, `men_gektor_household` 1 to 6, `men_lake_aenoran` 1 to 12 (smiling, double-chinned, Aenor's own people), `men_leren_sea_kings` 2 to 10, `men_mirolon_wardens` 1 to 9, `men_river_kings` 8 to 10, `men_winter_crown` 1 to 6 and 8 to 11, `men_zilin_pilgrims` 1 to 8.
- Present-day dress: flat caps, berets and beanies (`pool_nyelith_2`, `pool_rudthel_1`, `pool_taxum_2`, `ruler_nld`, `ruler_mdk`, `men_gektor_household_male_2`, most of `dwarf_goblins_road_warrens`), top hats and fez shapes (`dwarf_goblins_road_warrens` 2, 5, 8, 11), black business suits on demons (`demons_sun_rim_march` 1 to 5) and high-collared modern tunics (`pool_lumwen`, `pool_nurioth`, `pool_streimai`, the first-generation `orcs_male_*` and `yeti_male_*`), wide-brimmed cowboy hats (`men_girdon_wardens` 1 to 7), black face cloths that read as balaclavas (`men_veiled_folk` 1 to 6).
- Earth costumes copied whole: the keffiyeh and agal of `men_noris_riders` 2 to 10, the Mongol fur hats of `men_steppe_rider`, the Polynesian bandanas of `men_southern_islanders`.

### 3.5 Look-alike pools

Picture: `art_pictures/portraits_lookalike_pools.jpg`.

- Gold-crowned dwarves (`dwarves_wall_delvers_male_1` to `7`, `dwarves_west_delvers_male_1` to `7`, 14 files): one red-bearded face under one spiked crown in one gold palette.
- Stone giants (`giants_cairn_giants`, `giants_hill_giants`, `giants_ice_giants`, 19 files): one boulder head, differing in stone tint only.
- Ice clans (`men_ice_clans_male_1` to `19`): one fur-collared, pock-skinned man.
- White yetis (`yeti_height_yeti_male_1` to `7`, `yeti_yeti_clans_add_1` to `6`, 13 files): one white face.
- Chart islanders and corsair lords (20 files): one swarthy dark-haired man; caravan princes (13 files): one dark-bearded man.
- Gnomes (`gnomes_holt_gnomes`, 13 files): one red pointed hat and white beard.
- Elves (section 3.2).

### 3.6 Framing, crop and stray parts

- A neighbour's hand on the shoulder or at the edge, left from cutting 2 by 2 sheets: `ruler_dsk`, `ruler_hot`, `ruler_lmk`, `ruler_rnb`, `dwarves_north_delvers_male_1`, `_3`, `_6`, `dwarves_wall_delvers_add_1`, `_2`, `_6`, `gnomes_holt_gnomes_add_1`, `_2`, `_5`, `gnomes_holt_gnomes_male_1`, `_2`, `_3`, `_6`, `_7`, `goblins_goblin_warrens_male_2`, `_3` (20 files by eye; picture `art_pictures/portraits_stray_hands.jpg`).
- Faces cut by the frame: none found by eye on the contact sheets; the giants and trolls run off the top on purpose (scale), and `ogres_iron_clans_male_1` has a picture frame behind its head.
- Framing differs by generation: the additions are close busts with the eyes at 38 percent, the K118 men are tighter with the head larger, the v2 trolls and giants show a tiny man for scale.

### 3.7 Style breaks

Picture: `art_pictures/portraits_style_breaks.jpg`.
At least five finishes sit side by side in the same windows:

1. the smooth, evenly lit pale bust of v5 and the additions (most files);
2. a near-photographic finish (the arcanists, `men_lake_aenoran`, `men_leren_sea_kings`);
3. the dark, heavy-impasto, gritty K118 finish (caravan princes, chart islanders, ice clans, the Veshazel court demons, the volcano goblins);
4. the cinematic named pictures (Lerion, Einar's companions, Bastian, Luisa) and the red-hooded K107 court;
5. a cartoon: `lore/zin_golbran.dds`, a small blue figure on a golden globe in a children's-book style.

`lore/zin_aurevan.dds` (the Worshipdom's Aurevan) is a bearded man in a white robe with a laurel on a dark plain ground, strongly reminiscent of devotional pictures of Christ; whether that is wanted is the owner's call (**unverified**).

### 3.8 Per people, short verdicts

| People | Main faults (by eye) |
| --- | --- |
| Men (392 files) | Two styles (pale photo bust, gritty dark); look-alike pools; present-day faces and dress; Earth costumes |
| Elves (80) | Too human, too alike, foresters' dress, modern cuts; only the Stayed Houses pass |
| Sun elves and Sunhot men (24 used) | Plain busts or dishevelled; nothing heavenly; no women |
| Orcs (42) | Green-grey men with tusks; three finishes in one pool (pale bust, dark brown, gritty) |
| Goblins, hobgoblins (36) | Gritty K118 goblins are good; hobgoblins in horned helmets are cartoonish |
| Dwarves (28) | Gold-crowned set look-alike; pale set has stray hands |
| Dwarf-goblins (13) | Flat caps and top hats; green-skinned men |
| Gnomes (13) | Identical hats; stray hands |
| Giants (23) | Identical boulder heads |
| Trolls (17) | Two looks (lumpy grey-green men, stone heads); Smash see section 4 |
| Yetis (24) | Identical white yetis on pale; the card-based dark apes have settings |
| Demons (26) | Red-skinned men in suits on pale; the Veshazel set gritty |
| Ents and tree people (14) | Pale ground; consistent |
| The dead (10) | Skeletons on pale; consistent |
| Additions kinds (296) | All on pale; 20 of the kinds are animal heads (section 3.1) |

## 4. King Smash

- Data: realm Troll Forest (TRO); character `TRO_zin_ruler`, "King Smash", in `common/characters/zin_realm_characters.txt` line 4773, built from `tools/content/data/world/characters/dark_lands.json` (line 1556), whose `portrait` block says "an enormous troll with mossy grey-green hide, tiny deep-set eyes and fists like boulders; a few strips of bark and a necklace of caravan bells".
- Picture: `GFX_zin_portrait_trolls_troll_tribes_male_1` = `gfx/leaders/zin/pools/trolls_troll_tribes_male_1.dds`, member 1 of the troll pool (`portrait_pools.json`, key `troll_tribes.trolls.male`, source `art/source/portraits/v2/v2_trolls_001.png`, cell 0).
  It was not drawn as Smash: it is the first cell of a 2 by 2 v2 sheet of four generic trolls ("about 24 years old, a male trolls of the Troll Tribes ... a broken nose and a scar"), generated on 25 October 2026 with the three troll cards (58, 59 and 13, Smash's) given together as references for the whole sheet.
  Picture: `art_pictures/smash_current_portrait.jpg`.
- What it shows (by eye): a huge grey-brown head of cracked stone, round yellow eyes and a snarl, an orange-brown wrap across the chest, an ember-lit dusk sky, and a tiny man with a spear at the bottom for scale.
- How the card differs (by eye, the card is not reproduced here; `owner_drawings.json` card 13, `IMG_20261023_113634`): the card shows a standing troll with olive-green skin, a bald head with small pointed ears or horns, a bare body with only a red-brown loincloth, pale bands on the wrists, and huge fists smashing a stone tower; its text gives him 112 metres of height, his cave at Holos, the trolls who serve and guard him, that the sun slowly turns him to stone so he goes out at night, that at night he seeks out castles and fortresses and smashes them, and his age, 48,500 years.
  The portrait has the wrong colour (grey-brown stone, not green), no wrist bands, no loincloth, a cloth wrap he does not wear, no ears or horns, and nothing of the castle-smashing; the scale figure is the one element that matches the card's sense of size.
  The data description (bark strips, a necklace of caravan bells) also departs from the card, and the bio does not mention his 112 metres or his age.

## 5. Flag inventory

312 flags, each in `gfx/flags/` (82 by 52), `medium/` (41 by 26) and `small/` (10 by 7); every realm has all three.
Contact sheets with tag and realm name: `art_pictures/flags_sheet_00.jpg` to `flags_sheet_05.jpg` (the small flag inset at the bottom right of each label, doubled).

Classes, by eye (a flag can have several):

- (a) a single literal object as the main charge;
- (b) a literal picture of the realm's name;
- (c) a sign taken from an obvious land feature (sea, forest, desert, volcano, the people's own animal);
- (d) a cartoonish or illustrative drawing (shading, perspective, a scene, a creature drawn naturalistically);
- (e) over-detailed or too many colours;
- (f) a design with heraldic structure (field divisions, ordinaries, charges with a tradition).

Counts: (a) 308, (b) 10, (c) 35, (d) 151, (e) 28, (f) 7.
115 flags are only (a): one object, flat, on a plain field.
The earlier K154 audit (`docs/plans/flags_k154/audit.md`) counted 90 fails on a broader land test (any local beast, bird, plant or landform) and 252 of 314 flags as one charge on a plain field; by eye I count fewer land signs (35 obvious ones, because a boar or a ram is not obviously "the land") and more single objects (308, because a narrow coloured hem or a fringe does not make a second element).

- (a) 308: ABY, ADE, AEL, ALN, ALR, ANE, ANR, ARO, ASH, ATS, AUO, AUT, AZA, BAU, BEK, BEN, BLD, BLK, BLN, BLO, BLU, BOR, BRR, BRT, BRU, BRZ, BUD, BUN, BUU, CLD, CRG, CUR, DAE, DLB, DLD, DLN, DLO, DND, DNL, DNR, DNT, DOB, DOL, DRA, DRK, DRN, DSK, DUL, DUN, DUS, DWA, EEK, ELD, ELL, ELR, ELV, ENH, ERC, ERG, ERO, ESI, ETZ, FEA, FII, FIL, FNG, FOT, FRE, GAA, GHH, GHU, GIR, GLI, GLL, GLM, GLR, GLT, GNW, GOF, GOL, GOO, GRO, HAL, HAP, HEO, HER, HII, HIR, HLD, HLG, HLL, HLN, HLS, HNH, HOO, HOR, HOT, HRA, HRD, HRN, HRR, HWN, IFO, IGA, IHU, ILA, ILM, ISD, ISM, KAA, KAM, KAU, KEA, KER, KHB, KHO, KHR, KIL, KIN, KLU, KNO, KOA, KON, KRA, KRS, KRT, KTD, KUN, KVI, KVT, LAB, LAI, LBH, LBS, LCC, LEI, LEN, LER, LIG, LIO, LMK, LNW, LUN, LUT, LUV, LVF, MAG, MAS, MDH, MDK, MGG, MIA, MIE, MIH, MIR, MLK, MLM, MOA, MOH, MOO, MOS, MRW, MSG, MSH, MUD, MUS, NAA, NAN, NAR, NET, NEZ, NGH, NGI, NIM, NIP, NIV, NLD, NLK, NLR, NMR, NND, NOH, NOL, NOQ, NRS, NRV, NSH, NTL, NUA, NUH, NUR, NUU, NUW, OBM, OLE, OLO, OMR, ORA, ORH, ORN, ORW, OST, OTR, OXU, PAZ, PEK, PLH, PLL, PLO, PLT, PON, POT, PRL, PRT, PUV, RAE, RAK, REN, RFW, RHA, RHM, RHV, RIX, RNB, RON, SAE, SAO, SDE, SEB, SEI, SEL, SEU, SFT, SHC, SHH, SHN, SKB, SKO, SKR, SKU, SMP, SNT, SOY, SRR, STA, STE, STI, STO, SUK, SUL, SUY, TAM, TES, THN, THY, TIN, TIR, TLS, TLV, TOL, TOR, TRO, TRR, TRW, TRY, TTH, TUM, TUO, UKA, ULV, ULW, UNS, VAE, VAT, VDN, VER, VES, VID, VND, VNG, VRD, VRH, VRN, VST, WAH, WEL, WEN, WER, WIL, WND, WOQ, WOR, WRL, WUL, XIS, YAI, YAS, YAV, YEI, YEN, YLK, YON, ZAA, ZHA, ZHN, ZIL, ZOL, ZRG
- (b) 10: ALR, BLO, KVT, MDK, MSH, SAO, ULV, WIL, WND, YEI
- (c) 35: AEL, ANE, ATS, BEN, BLU, DLO, DOL, DRN, ELL, ESI, GLR, GOO, HLD, IHU, KIL, KOA, LMK, LVF, MDH, MIH, MIR, MLM, NAA, PEK, PON, RAE, RFW, SAE, SEB, SEI, SOY, TOL, VER, VRH, WRL
- (d) 151: ABY, ALR, ATS, BEK, BEN, BRR, BRT, BUD, CRG, DLB, DLD, DNL, DNR, DNT, DOB, DSK, DUN, ELV, ERC, ERG, FNG, FRE, GAA, GHU, GIR, GLI, GLL, GLM, GLT, GNW, GOF, HEO, HER, HIR, HLD, HLL, HLS, HNH, HOT, HRN, HRR, HWN, IFO, IGA, IHU, ILA, ILM, KAM, KAU, KHO, KIL, KLU, KNO, KOA, KON, KRT, KTD, KVI, LBH, LCC, LEI, LIG, LUT, MAG, MIE, MIH, MIR, MLM, MOH, MSH, MUS, NAA, NAN, NAR, NET, NEZ, NGH, NGI, NIM, NIP, NLK, NLR, NMR, NND, NOL, NOQ, NRS, NRV, NSH, NUA, NUR, OBM, OLE, OMR, ORA, ORN, ORW, OST, PLH, PLL, PON, POT, PRL, PRT, RAE, REN, RFW, RHA, RIX, SEI, SEU, SHH, SHN, SKO, SOY, SRR, STA, STE, STI, SUK, SUL, SUY, TES, THN, TIR, TLV, TOL, TOR, TRO, TRW, TRY, TUO, UKA, ULW, VDN, VER, VES, VID, VND, VNG, VRD, VRN, VST, WAH, WEL, WER, WOR, YAS, YEN, YON, ZAA
- (e) 28: ANR, ARO, DLD, DUL, ELR, ELV, ETZ, GHU, GLM, HLN, KEA, KLU, LAB, LAI, LEI, MAG, NET, NOH, NRV, OTR, PLO, SDE, STE, THN, TRO, VRD, VRN, YEN
- (f) 7: AEN, BLD, DAK, DRE, HRA, KRR, LER

Notes on the classes:

- (b) the name drawn literally: BLO Bloody Forest (a blood drop), KVT Kvitloch (a white sled; "kvit" is white), MSH Mushroom Forest (a mushroom), WND Windy Lands (a kite), WIL Wild Lands (black waves), YEI Yeti Lands (a footprint), ALR, MDK (a top hat), SAO, ULV (a wolf's paw for the wolf people); several more are a picture of the people rather than of the name (antlers for the deer people, a scorpion for the scorpion people).
- (c) the sea gets its fish and seals exactly as K154 describes: RAE and TOL (fish), HLD and SEI (seals), BEN, KOA, ILA, ILM, MLM (crabs, shells, coral), NAA, ANE, SOY (boats over waves), DLO (a hook), LMK (an anchor); volcanoes for IHU and PON, a sun over dunes for SEB, firs for WRL and ESI, a mangrove for VER ("Verde").
- (d) is the commonest fault after (a): shaded objects with highlights (GHU's club, BEK's barrel, ALR's stair), naturalistic animals in motion (BRT's boar, HNH's horse, GLI's hound), and small scenes (IFO, HIR, HOT, DNL, KTD).
- Colour: few flags are garish; the opposite is the commoner fault, since 150 of 312 are on black or a very dark colour and 43 on grey, so the realms blur together on the map and in the lists.
  The colourful ones are the multi-colour charges: ELV, DLD, GLM, MAG, VRD, NOH, VRN, ANR.

### 5.1 Ghurgorath

No realm is called Ghurgorath; the nearest names are **Ghurgorak (GHU)**, an orc realm of the East Lands (`localisation/english/zin_realms_l_english.yml` line 221), and Zarghoroth (ZRG); I take the owner to mean Ghurgorak (**unverified**; ZRG is a dull anvil silhouette on red, also class a).
Picture: `art_pictures/flag_ghurgorak_GHU_large.jpg`.
What is wrong with it, by eye and by measure:

- one object, a knobbed club with a grey stone lashed to its head by two red thongs, drawn diagonally across the field: a literal weapon, nothing of the orcs' culture or history in it;
- shaded like a picture (highlight on the stone, dark side on the shaft), an illustration rather than a sign;
- brown on brown: the shaft is nearly the colour of the rock-brown field, and only a thin orange outline separates them; the measure finds it weak at 41 by 26 and a blob at 10 by 7, where it reads as a faint diagonal smear;
- the heraldry record gives it no meaning: in `heraldry_additions.json` its "meaning" is the device text repeated ("A great knotted wooden club with one grey lucky stone bound to its head by a red thong"), and the "lucky stone" has no story anywhere in the data I searched;
- it shares nothing with the other orc realms (BAU, SKO, ZRG of the same additions kind, or the orcish family of the roster).

### 5.2 Aenor, the Worshipdom and the Lands of Light

Picture: `art_pictures/flags_WOR_LIG_AEN_installed.jpg`.
Aenor's installed flag is the one the owner keeps (K158).
The Worshipdom's installed flag is **not** the banner the owner accepted: `gfx/flags/WOR.tga` shows a brown hand holding a loaf on cream (last changed in 19572248b), while `heraldry.json` describes the Auric of K160 and the accepted banner exists only as the K158 test outputs (`docs/assets/k158_flag_test/source_png/WOR-v1.png`, `WOR-v2.png`, `docs/assets/k158_flag_test2/source_png/WOR-v1.png`).
The Lands of Light still fly their own gold door-and-sun flag, although K158 says they fly the Worshipdom's banner.
Which of the test files the owner accepted is **unverified** from the files alone; `docs/plans/flags_k154/design_rows.md` line 196 records the acceptance.

### 5.3 Full classification

<details><summary>All 312 flags</summary>

| Tag | Realm | Classes | What the picture shows | Field | Medium weak | Small blob |
| --- | --- | --- | --- | --- | --- | --- |
| ABY | The Abyss | a d | clawed three-toed foot, shaded | black |  |  |
| ADE | Adel | a | spear on striped pale field | white/cream |  | yes |
| AEL | Aelisiel | a c | tree-ring wreath around a water roundel | orange/brown |  |  |
| AEN | Aenor | f | gold lamp-crown on blue, chain border (owner keeps, K158) | blue |  |  |
| ALN | Alangsol | a | thin black torch, unreadable | blue | yes | yes |
| ALR | Alerhia | a b d | blue stair with crown on gold | gold/yellow |  |  |
| ANE | Andos Enda | a c | boat on lake teal | teal |  |  |
| ANR | Aenor Forest | a e | bow, arrow and jar on pale field, ornate border | green |  |  |
| ARO | Arcedor | a e | arch with wheat sheaf and gold bar | blue |  |  |
| ASH | Ashnuur | a | black disc ringed with red dots | grey |  |  |
| ATS | Atssuun | a c d | gold scorpion tail on red (scorpion people) | red |  |  |
| AUO | Austoklevo | a | green rope arc on black | black |  | yes |
| AUT | Austklev | a | white swirl on black | black |  |  |
| AZA | Azano | a | two gold bars on dark red | dark red |  |  |
| BAU | Brakurg | a | brazier torch on grey | grey |  | yes |
| BEK | Brekund | a d | barrel on cream above a brown band | white/cream |  |  |
| BEN | Benan | a c d | hermit crab on red over white waves | red | yes |  |
| BLD | Buldor | a f | white pennant on blue, chequy bordure | dark blue |  |  |
| BLK | Blackton | a | throne on black with dots | black |  |  |
| BLN | Belonton | a | open ring on teal | dark teal |  |  |
| BLO | Bloody Forest | a b | blood drop in a frame on red (Bloody Forest) | red |  |  |
| BLU | Bethu-Lun | a c | leaf in a thorn wreath on green | black |  | yes |
| BOR | Bordon | a | horn on red | red | yes |  |
| BRR | Burrikkrit | a d | lantern with crown over battlements | black |  |  |
| BRT | Britadon | a d | running red boar | grey | yes |  |
| BRU | Brundahrim | a | hanging cauldron on gold | orange/brown |  |  |
| BRZ | Barzoth | a | standing stone on black | black |  |  |
| BUD | Burndrik | a d | smoking shrine on red | red |  | yes |
| BUN | Burnikit | a | flame on black | black |  |  |
| BUU | Bruunar | a | pale ice hammer on pale blue | white/cream | yes | yes |
| CLD | Coldor | a | white horn on red | grey |  |  |
| CRG | Corogon | a d | scroll with seal on blue | blue |  |  |
| CUR | Cursed Lands | a | knotted rope on purple | grey | yes | yes |
| DAE | Darkhere | a | grey pelt on green | black |  |  |
| DAK | The Darks | f | per pale black and grey with a spine line | black |  | yes |
| DLB | Delbiz | a d | blue horse head over a green wave | dark green |  |  |
| DLD | Daldar | a d e | door with steps, cup, green and gold | dark green |  |  |
| DLN | Dolon | a | white crystal crown on black | black |  |  |
| DLO | Dlomntod | a c | fish hook on grey | grey | yes | yes |
| DND | Dondor | a | crested helmet on red | red | yes |  |
| DNL | Dunelaeth | a d | hand holding a leaf over a hill | grey |  |  |
| DNR | Dunorum | a d | red bundle with scrolls on grey | grey | yes | yes |
| DNT | Dountumm | a d | claw slashes and claw on red | red | yes | yes |
| DOB | Dobbum | a d | loaf on green | dark green |  |  |
| DOL | Dolpar | a c | crossed oars and shield on grey | grey |  |  |
| DRA | Drak | a | bronze torc on black | black |  | yes |
| DRE | Dreson | f | grey with black dancetty points | grey |  | yes |
| DRK | Dark Gate | a | chain on red with orange bordure | red |  |  |
| DRN | Dransel | a c | antlers on green (deer people) | black |  |  |
| DSK | Daskund | a d | bell under an arch | orange/brown |  |  |
| DUL | Dulundur | a e | row of five flames on black | black |  |  |
| DUN | Dun | a d | ship carrying a banner on cream | orange/brown |  |  |
| DUS | Duskit | a | flaming wheel on purple | dark purple | yes |  |
| DWA | Dwaarqaad | a | paw-print roundel on black | black |  |  |
| EEK | Eekedor | a | blue scimitar on white | white/cream |  |  |
| ELD | Eldafaen | a | two spears on blue | dark blue |  |  |
| ELL | Eldalaeth | a c | reeds on green | black |  |  |
| ELR | Eilaar | a e | crown and sceptre on pale blue, chequy bordure | white/cream |  |  |
| ELV | Elvana | a d e | blue moth with patterned border (moth = Elvana?) | white/cream |  |  |
| ENH | Enhis Is Rond | a | hanging lamp on orange | orange/brown |  |  |
| ERC | Erco | a d | crenellated bridge over a wavy band on brown, ornate bordure | orange/brown | yes |  |
| ERG | Ergos | a d | horned demon skull with flame on red | red | yes |  |
| ERO | Eronola | a | anchor-like hook on brown | orange/brown | yes | yes |
| ESI | Esiurth | a c | white fir tree on grey-blue | grey |  |  |
| ETZ | Etzurrin | a e | bound stake and trefoil on per fess gold and green | dark orange/brown |  |  |
| FEA | Fearno | a | spear on red | red |  | yes |
| FII | Finingrenros | a | tiny lightning bolt on black, unreadable | black | yes | yes |
| FIL | Filion | a | stone well on grey | grey |  |  |
| FNG | Fineger | a d | ram's head on red with fringe | red |  |  |
| FOT | Fotan | a | chain links on red with chain border | red | yes |  |
| FRE | Freshon | a d | reclining ox on blue | dark blue |  |  |
| GAA | Gala | a d | white deer on blue with wave border | dark blue |  |  |
| GHH | Ghaahu | a | spiral on black | black |  |  |
| GHU | Ghurgorak | a d e | spiked studded club on brown (Ghurgorak) | dark orange/brown | yes | yes |
| GIR | Girdon | a d | stepping stones on green | dark green |  |  |
| GLI | Glimkit | a d | running hound with sun rays on green | black |  |  |
| GLL | The Gull Kingdom | a d | winged rock (gull) on grey | grey |  |  |
| GLM | Glimzit | a d e | curled dragon with flame on green | dark green |  |  |
| GLR | Gloam Rings | a c | ring of mushrooms on green | black |  |  |
| GLT | Glitritik | a d | lantern on brown | orange/brown | yes | yes |
| GNW | Gunwyn | a d | raven with sprig on red, wave border | red |  |  |
| GOF | God Forest | a d | winged plume on green | black |  |  |
| GOL | Goldoroth | a | crown on grey, orange dots border | grey |  |  |
| GOO | Goodin | a c | sun-burst rays and sword on yellow-green (sun for Goodin) | black |  | yes |
| GRO | Gromkerm | a | iron hinge on grey | grey |  |  |
| HAL | Halia | a | oar on grey | grey | yes | yes |
| HAP | Hapos | a | stacked stones cairn on green | green |  |  |
| HEO | Heodwa Lands | a d | black horn on cream | white/cream |  |  |
| HER | Herez | a d | key on green with patterned bordure | dark green |  |  |
| HII | Hiimarhu | a | white horns on black with rays | grey |  |  |
| HIR | Hirolon | a d | hand holding a stone over a wave | orange/brown |  |  |
| HLD | Holdon | a c d | seal on blue (sea) | dark blue | yes |  |
| HLG | Halgloch | a | black stone in ripples on white (loch) | white/cream |  |  |
| HLL | Hullbrum | a d | bowl with a bone | black |  | yes |
| HLN | Halenor | a e | brazier on per bend sinister black and gold | black |  |  |
| HLS | Hailasang | a d | orange salamander on blue (salamander people) | dark green |  |  |
| HNH | Hunhun | a d | running red horse on per bend | red |  |  |
| HOO | Hoorunoron | a | stacked stones on green | dark green |  |  |
| HOR | Horidor | a | black pennant on blue | dark blue | yes |  |
| HOT | Horrost | a d | stone archway with rays on cream | white/cream |  |  |
| HRA | Hrakbrund | a f | white stepped mountain triangle on blue | dark blue |  |  |
| HRD | Hardfich | a | black cone on red | red |  |  |
| HRN | Hornan's Kos | a d | raven in a roundel on red, ornate bordure | red |  |  |
| HRR | Herrodon | a d | white owl spread on blue | dark blue |  |  |
| HWN | Howan | a d | pagoda roof on red over waves | red |  |  |
| IFO | Infous | a d | stone and ring knocker on blue rays | blue | yes | yes |
| IGA | Igara | a d | red heron/phoenix on gold | gold/yellow |  |  |
| IHU | Ihuy | a c d | erupting volcano on gold (island) | orange/brown |  |  |
| ILA | Ilathel | a d | grey crab claw on green | black |  |  |
| ILM | Ilamola | a d | snail shell on teal | dark teal |  |  |
| ISD | Isdun | a | black hood or cowl on blue with wave base | black |  | yes |
| ISM | Isemkei | a | quill and inkpot on green | black |  | yes |
| KAA | Kaaloor | a | hanging plumb bob on green | black | yes | yes |
| KAM | Kamu Lamo | a d | black hand on orange ring | black |  |  |
| KAU | Kaurnolk | a d | sealed letter on purple | black |  |  |
| KEA | Kea | a e | carved planks and runes on brown | orange/brown |  |  |
| KER | Keredor-Hellekton | a | crown on blue | dark blue |  |  |
| KHB | Khaarbaaz | a | feather on red | red |  |  |
| KHO | Khorvrath | a d | gold horn on black | black |  |  |
| KHR | Khrazael | a | white crystal pillar on purple | dark purple |  |  |
| KIL | Kilinti | a c d | axe in a stump with roots, per fess gold and green (forest) | orange/brown |  | yes |
| KIN | Kingson | a | gold flame-plume over a gold band on blue | dark blue |  |  |
| KLU | Klungori Guard | a d e | crested helmet on gold with blue chief | gold/yellow |  |  |
| KNO | Knorskar | a d | black dragon-prow on a hill | grey | yes | yes |
| KOA | Korasuna | a c d | spiral shell with rays on teal (crab people, sea) | dark teal |  |  |
| KON | Konori | a d | black horse head on red | red | yes |  |
| KRA | Kradlon | a | white tusk or plank on red | red |  |  |
| KRR | Korrazek | f | white fret maze on brown (fret/greca)  | orange/brown |  |  |
| KRS | Kersian | a | blue amphora on cream | orange/brown |  |  |
| KRT | Krittik | a d | lantern and pickaxe on brown | orange/brown | yes | yes |
| KTD | Kitodolwai | a d | smoking black slag heap on grey | grey |  | yes |
| KUN | Kunhrim | a | gold crown over battlements (Kunhrim) | black |  |  |
| KVI | Kvittumm | a d | two white reindeer on black (reindeer people) | grey |  |  |
| KVT | Kvitloch | a b | white sled on blue (Kvitloch) | blue |  |  |
| LAB | Lambin | a e | carved gold idol over green scrollwork | dark green |  |  |
| LAI | Laisura | a e | pan-pipes over vine scrollwork on green (satyr realm) | black |  |  |
| LBH | Lebsahia | a d | coiled rope and capstan on teal | black |  |  |
| LBS | Lebshiin | a | bread-like roundel on gold | orange/brown | yes |  |
| LCC | Lccimio | a d | blue tree on teal, ornate bordure | dark teal |  | yes |
| LEI | Leimon | a d e | water wheel and crane on blue | blue | yes |  |
| LEN | The Lens | a | gold staff/lens on teal with wave base | teal |  | yes |
| LER | Lerendor | a f | per pale blue and white, two crowns counterchanged | blue | yes |  |
| LIG | The Lands of Light | a d | sun in a gold arch on gold | gold/yellow | yes |  |
| LIO | Liotus | a | tiny stacked stone pillar on green, unreadable | black | yes | yes |
| LMK | Lomkerm | a c | anchor and hammer on dark blue (sea) | black |  | yes |
| LNW | Luniwelo | a | white mound and tower on teal | dark teal |  |  |
| LUN | The Lunts | a | tiny figure on a staff, unreadable | black |  | yes |
| LUT | Luthuus | a d | wine press on gold | orange/brown | yes | yes |
| LUV | Luv-zhise | a | gold arch over a chain on teal | dark teal |  |  |
| LVF | Living Forest | a c | green branch on cream | orange/brown |  |  |
| MAG | Magical Forest | a d e | several small charges (bells, cups, keys) on green, many-part ornate border | dark green |  |  |
| MAS | Maruunos | a | grey stone polyhedron on green with dots | dark green |  |  |
| MDH | Modhi Rodirik | a c | dark tree on purple | dark purple | yes | yes |
| MDK | Medek | a b | black top hat on grey | grey |  |  |
| MGG | Moggrum | a | black split roundel on black | black | yes | yes |
| MIA | Mina | a | pickaxe and gold cross staff on brown | dark orange/brown |  | yes |
| MIE | Miaed | a d | black goat/ibex on gold (pass) | orange/brown |  |  |
| MIH | Mishaleth | a c d | log with sprout on grey | orange/brown |  | yes |
| MIR | Mirolon | a c d | white heron over a wave on blue | dark blue |  |  |
| MLK | Melkgard | a | gold crown on black | black |  |  |
| MLM | Melmeq | a c d | white coral/antler stems on red | red |  |  |
| MOA | Mora | a | white serpent on green | dark green |  |  |
| MOH | Mohelin | a d | pale serpent on green | black |  |  |
| MOO | Molot | a | broken stone and water on black | black |  |  |
| MOS | Mostok | a | dagger on cream | grey |  | yes |
| MRW | Morwelc | a | knot-cord on brown | orange/brown | yes | yes |
| MSG | Mosgul | a | bow-stave or crook on red-brown | dark orange/brown | yes | yes |
| MSH | Mushroom Forest | a b d | mushroom cap on purple (Mushroom Forest) | dark purple |  |  |
| MUD | Murth-Doun | a | black ring on grey | grey |  | yes |
| MUS | Mustnom | a d | gold sack on gold-and-black frame | orange/brown | yes |  |
| NAA | Naamis | a c d | gold ship over waves on blue (sea) | blue |  |  |
| NAN | Nan | a d | black swallow on cream | orange/brown |  |  |
| NAR | Nara | a d | red torch/oar on per fess red and blue with wave line | dark teal |  | yes |
| NET | Nether | a d e | gold pentagram in flame roundel on black | black |  |  |
| NEZ | Nezer | a d | gold canoe/boat on red | red |  |  |
| NGH | Naghkrum | a d | green barrow mound with door on pale green | green |  |  |
| NGI | Ngiruwa | a d | stripped tree with red ribbon on green | black |  |  |
| NIM | Nimdol | a d | black claw-hand on a red roundel | dark orange/brown | yes | yes |
| NIP | Nipalawun | a d | dark arch with lamp on grey | grey |  | yes |
| NIV | Nivaros | a | hammer on blue with mountain base | blue |  | yes |
| NLD | Noaldel | a | wooden shutters/door on black | black |  |  |
| NLK | Neelkarun | a d | half mask with a tear on red | red |  |  |
| NLR | Nolorim | a d | white horn with rays on green | dark green |  |  |
| NMR | Naelmora | a d | grey heron among reeds on green | black |  |  |
| NND | Nondondor | a d | gold crown on black | black |  |  |
| NOH | Noloreh | a e | saddle and horse-tail standard on gold with a canton | orange/brown |  |  |
| NOL | Noleksun | a d | tower plinth in ornate frame on brown | orange/brown |  | yes |
| NOQ | Noquis | a d | open book on grey | grey |  |  |
| NRS | Noris | a d | lance with pennant over a star on blue, ornate bordure | dark blue |  | yes |
| NRV | Nerivaellora | a d e | sea-dragon head on green with ornate frame | dark green |  | yes |
| NSH | Neshil | a d | feather fan with rays on purple | dark purple |  |  |
| NTL | Naitalor | a | grey slab with a nick on green | dark green |  |  |
| NUA | Nurathis | a d | smoking black hill with red gem on grey | grey |  |  |
| NUH | Nuhihal | a | white rainbow arch on pale blue | white/cream |  |  |
| NUR | Nurolena | a d | red leaf and seed on dark | black | yes |  |
| NUU | Nuurkhaar | a | orange wavy chain on black | black |  |  |
| NUW | Nuwanuwa | a | white dome with roots on green | black |  |  |
| OBM | Obmi | a d | black bird head on cream | white/cream |  |  |
| OLE | Olen | a d | teal bird on cream | white/cream |  |  |
| OLO | Olodor | a | gold crown on red with gold fringe | red |  |  |
| OMR | Omar | a d | stag skull with antlers on brown | dark orange/brown |  |  |
| ORA | Orato | a d | white horn on dark blue | dark blue |  |  |
| ORH | Aenoro | a | gold crown over five white roundels on per fess blue (Aenoro) | teal |  |  |
| ORN | Oraunos | a d | black comet on blue | blue | yes |  |
| ORW | Orewele | a d | red flame-stone in a ring on olive | gold/yellow |  |  |
| OST | Ostoroth | a d | lantern on olive | grey |  |  |
| OTR | Otkrag | a e | hand on per pale violet and grey | purple |  |  |
| OXU | Oxur | a | red throne on cream | orange/brown |  |  |
| PAZ | Pazoma | a | sword on cream | white/cream |  | yes |
| PEK | Pellkith | a c | reeds and bird on green | black | yes | yes |
| PLH | Poolho | a d | yak on pale blue | blue |  |  |
| PLL | Pollos | a d | red dreamcatcher-like ornament on gold | orange/brown |  | yes |
| PLO | Plutondo | a e | arrowhead shield on per bend blue line | grey |  |  |
| PLT | Poloto | a | paddle on blue with stars and chain base | blue |  | yes |
| PON | Pornivior | a c d | erupting volcano on orange | orange/brown |  | yes |
| POT | Portogalor | a d | black long-boat hull on cream | white/cream | yes |  |
| PRL | Perlona | a d | tethered sheep on olive | grey |  |  |
| PRT | Pertolor | a d | white ram on orange | orange/brown | yes |  |
| PUV | Puvulan | a | white arch on black | black |  |  |
| RAE | Raerby | a c d | fish on dark blue (sea realm fish) | black |  |  |
| RAK | Rakhool | a | black disc on gold | orange/brown |  |  |
| REN | R'en | a d | cormorant on black | black |  |  |
| RFW | Rifaiwe | a c d | hands holding a wave | black |  |  |
| RHA | Rhachia | a d | red figured censer on cream | white/cream |  |  |
| RHM | Rhumarae | a | white rocks on gold | orange/brown | yes |  |
| RHV | Rhavoth | a | black chandelier/crown-ring on brown | orange/brown |  | yes |
| RIX | Rikskrit | a d | gold mountains with chain on grey | grey |  |  |
| RNB | Ronbo | a | anvil on green | dark green | yes |  |
| RON | Rongayaso | a | smoking dark stone on black | black |  | yes |
| SAE | Saenntarv | a c | white antlers on green (deer people) | black |  |  |
| SAO | Saopon | a b | gold ingot on gold book | black |  |  |
| SDE | Sidea | a e | pestle/drum on per pale red and teal with zigzag base | red | yes |  |
| SEB | Selbaaz | a c | sun over brown dunes on blue (desert) | blue | yes |  |
| SEI | Seite Islands | a c d | seal on teal (sea) | dark teal |  |  |
| SEL | Selen | a | arrows sheaf on green | dark green |  | yes |
| SEU | Sessur | a d | curved horn tusk on brown | orange/brown |  | yes |
| SFT | Safeton | a | blue boat hull on cream | gold/yellow |  |  |
| SHC | Shachihata | a | gold pentagram on black | black |  |  |
| SHH | Sheekhadar | a d | fist on grey | grey |  |  |
| SHN | Shindor | a d | two curled horns around a moon on black | black |  |  |
| SKB | Skribik | a | hand holding a lantern on black | black |  |  |
| SKO | Skurmoroth | a d | bone cleaver on brown | orange/brown |  | yes |
| SKR | Skragdurg | a | axe on green | black |  | yes |
| SKU | Skurmash | a | grey gauntlet on black, unreadable | black |  |  |
| SMP | Sempos | a | plumb bob or spindle on green with gold border | dark green | yes | yes |
| SNT | Santon | a | sword on blue | dark blue |  | yes |
| SOY | Soyano | a c d | boat with sun rays over a toothed base on teal | dark teal |  |  |
| SRR | Sorrolo | a d | scales on grey | grey |  |  |
| STA | Stabilo | a d | reclining bull on red | red |  |  |
| STE | Sterr-Chalwe | a d e | black cowl with a star arc on blue (owl people) | black | yes | yes |
| STI | Sang Tilu | a d | bell in an arch over waves on blue | dark teal |  |  |
| STO | Sterrotumai | a | white headstone on dark mound | black |  |  |
| SUK | Sukro | a d | dagger in a blue pool on grey | grey | yes | yes |
| SUL | Sulbael | a d | wooden scoop with water on brown | dark orange/brown |  | yes |
| SUY | Suyotamo | a d | honeycomb with leaves on grey | grey |  |  |
| TAM | Tamoyyan | a | oar on grey | grey |  | yes |
| TES | Teste | a d | swallow on per fess gold and green | dark green |  | yes |
| THN | Thenon | a d e | spreading gold tree with roots on gold | orange/brown |  |  |
| THY | Thylumi | a | ring of gold beads over a vine on grey | grey | yes | yes |
| TIN | Tinton | a | white hook on grey-green | grey | yes | yes |
| TIR | Tirlan | a d | basket on gold over a green hill | gold/yellow |  | yes |
| TLS | Talsel | a | hourglass on grey | grey | yes | yes |
| TLV | Tolvael | a d | axe in a log on green | black |  |  |
| TOL | Tolhon | a c d | fish on yellow and green stripes (fish) | gold/yellow |  |  |
| TOR | Tor Luni | a d | white gem in red with chequy bordure | red |  |  |
| TRO | Troll Forest | a d e | crouched stone troll on black with chequy base (Troll Forest) | black |  |  |
| TRR | Torrum | a | white arc on blue | blue |  |  |
| TRW | Tarwe-Ligh | a d | gold flame-leaves on red | red |  |  |
| TRY | Tariyyan | a d | bell with sun rays on purple | dark purple |  |  |
| TTH | Tathai | a | dark branch on green | dark green | yes | yes |
| TUM | Tumm-Melk | a | black mound with a white egg on grey | black | yes | yes |
| TUO | Tumo | a d | gold wing over a row of flames on blue | dark blue |  |  |
| UKA | Ukhazorr | a d | grey hand on blue | blue |  |  |
| ULV | Ulvark | a b | black paw print on gold roundel (wolf people) | black |  |  |
| ULW | Ulw-Moruk | a d | dark tree with moon on green | black |  |  |
| UNS | Nurlaeth | a | grey fence/bridge on dark | black |  |  |
| VAE | Vaemur | a | dagger on blue | dark teal |  | yes |
| VAT | Vatolt | a | black plumb bob on green | dark green | yes | yes |
| VDN | Vardorn | a d | sapling from a stump on grey | grey |  |  |
| VER | Verde | a c d | green mangrove tree on teal (Verde = green) | dark teal |  |  |
| VES | Veshazel | a d | red claw slashes on black | black |  |  |
| VID | Vindklev | a d | black post with rays on grey | grey | yes | yes |
| VND | Vindael | a d | white feather on grey with ring border | grey |  |  |
| VNG | Vengaron | a d | egg in a swirl on green | black |  |  |
| VRD | Verdahil | a d e | spilling jug with red leaves on green | black |  |  |
| VRH | Vorheul | a c | rising sun over white sand/hill on black | black |  |  |
| VRN | Varnondor | a d e | lantern in an ornate vine frame on cream | white/cream |  |  |
| VST | Vestmurt | a d | white boar outline on blue | blue |  |  |
| WAH | Wahatud | a d | gold feather on green with fringe | dark green |  |  |
| WEL | Welce-Gwit | a d | blood drop in a wreath on white | grey |  |  |
| WEN | Wennarith | a | gold rope ring on blue | dark blue |  | yes |
| WER | Werlendor | a d | gold torc over a pattern on brown | black |  |  |
| WIL | Wild Lands | a b | black waves on gold (Wild Lands) | orange/brown |  |  |
| WND | Windy Lands | a b | kite on red (Windy Lands) | red |  |  |
| WOQ | Woqood | a | white spear on blue | dark teal |  | yes |
| WOR | Worshipdom | a d | brown hand holding a loaf on cream | white/cream |  |  |
| WRL | Worlond | a c | two black firs on green (forest) | dark green | yes |  |
| WUL | Wulgruk | a | white disc on green | black |  |  |
| XIS | Xison | a | red chain links on white | white/cream |  |  |
| YAI | Yailanga | a | gold bell on green | dark green |  |  |
| YAS | Yasohata | a d | black three-toed foot with rays on purple | purple | yes | yes |
| YAV | Yavieth | a | pale funnel over white peaks on green | dark green |  |  |
| YEI | Yeti Lands | a b | white footprint on blue (Yeti Lands) | blue |  |  |
| YEN | Yeni Alang | a d e | gold wing on blue with ornate bordure | dark blue |  |  |
| YLK | Yaalkhoor | a | cream square with a red dot and cords on brown | dark orange/brown |  |  |
| YON | Yongyong | a d | woven net cone on green | green |  |  |
| ZAA | Zaahduum | a d | crystal on gold heap on brown | orange/brown |  |  |
| ZHA | Zhavokh | a | two black trees with a red heart on grey | grey |  |  |
| ZHN | Zhen | a | red hooded figure on brown | dark orange/brown | yes | yes |
| ZIL | Zilmora | a | gold standard/rake on green | black |  |  |
| ZOL | Umbravel | a | grey concentric spiral with rays on black | black |  |  |
| ZRG | Zarghoroth | a | anvil silhouette on red | dark red | yes |  |

</details>

## 6. Flag families and legibility

### 6.1 Do related realms share a tradition?

Pictures: `art_pictures/flags_fam_0.jpg` (the roster families, the additions men and orcs, the sylvan elves, the goblins) and `art_pictures/flags_fam_1.jpg` (the other additions kinds and the small families).
Groups are the `family` of `heraldry.json` for the roster realms and the people of `heraldry_additions.json` for the additions (there is no shared family field for the additions).

By eye, the answer is no for every large group:

- **ainic men** (32, the Aenoran realms and their neighbours): fields of blue, red, cream, grey, black, green and gold with no common division and no common charge; crowns appear on AEN, GOL, KER, LER and ORH only, each drawn differently; Aenor's chain border appears on no member of the union.
- **boreal men** (35): every field colour, every kind of object (a sled, a ram, a fish, a chain, a crown, a feather); nothing ties them.
- **eastern men** (21) and **yonic men** (6): the same.
- **orcish** (11) and the additions orcs (4): a ring, a horn, a boar, chains, flames, a ship, an axe, a club; no shared colour.
- **sylvan elves** (8) and the additions elves (6): a boat, a hand, two spears, an owl, a tree, small charges, a horn, a funnel; fields of teal, blue, green and dark green.
- **sunhot elves** (7): three on gold, two on blue, one on red, one on teal; no common sign of the sun faith.
- **dwarven** (4) and the additions dwarves (5): a cauldron, a hinge, a stepped triangle, a crown over battlements; a barrel, a bell, an archway, an anchor, an anvil.
- The faith of the Deliverer, Puvulan's subjects, Aenor's seven members and the Worshipdom's vassals have no common mark on their flags either (checked against `subject_of` in `heraldry.json` and the K128 member list).

The only visible ties: a few additions kinds share a field colour (the selaar and ulvkarn realms all on dark green, the venkir mostly on purple and grey, the koldrok on grey-blue), and each culture has a narrow hem pattern along the bottom edge (fringe, dagging, notches) that cannot be seen at the medium size.

- boreal_men (35): ADE (white/cream), AUT (black), BEN (red), BLD (dark blue), CLD (grey), CRG (blue), FEA (red), FNG (red), GIR (dark green), GNW (red), HLD (dark blue), HLN (black), HOR (dark blue), KRA (red), KVI (grey), LAB (dark green), LEN (teal), MLK (black), NND (black), OMR (dark orange/brown), PLL (orange/brown), PLT (blue), PRT (orange/brown), RAE (black), SAO (black), SEI (dark teal), SNT (dark blue), THN (orange/brown), VND (grey), VRN (white/cream), WEN (dark blue), WER (black), WND (red), WRL (dark green), XIS (white/cream)
- ainic_men (32): AEN (blue), BLK (black), DND (red), DOL (grey), EEK (white/cream), FOT (red), FRE (dark blue), GOL (grey), HAL (grey), HEO (white/cream), HER (dark green), HNH (red), KER (dark blue), KIN (dark blue), KLU (gold/yellow), KON (red), LER (blue), MIA (dark orange/brown), MIR (dark blue), MOO (black), NAN (orange/brown), NOL (orange/brown), OLE (white/cream), ORH (teal), PAZ (white/cream), REN (black), SEL (dark green), SFT (gold/yellow), TES (dark green), TLV (black), TOL (gold/yellow), WOR (white/cream)
- isolate (24): ANR (green), DLN (black), DOB (dark green), GHH (black), GOF (black), HIR (orange/brown), HOO (dark green), KEA (orange/brown), KHO (black), KIL (orange/brown), MSH (dark purple), MUS (orange/brown), NET (black), NEZ (red), NIV (blue), OLO (red), ORW (gold/yellow), OXU (orange/brown), PUV (black), TIR (gold/yellow), TRO (black), VES (black), YEI (blue), ZOL (black)
- eastern_men (21): ALR (gold/yellow), AZA (dark red), DLB (dark green), DRA (black), ERC (orange/brown), KRS (orange/brown), LUV (dark teal), MIE (orange/brown), MOA (dark green), MOS (grey), NAA (blue), NRS (dark blue), OBM (white/cream), ORA (dark blue), OST (grey), PLO (grey), PON (orange/brown), RHA (white/cream), STA (red), WAH (dark green), WOQ (dark teal)
- add:men (13): ARO (blue), ELR (white/cream), ERO (orange/brown), HRN (red), IFO (blue), KVT (blue), LBH (black), LEI (blue), LIO (black), LUT (orange/brown), NTL (dark green), PRL (grey), SMP (dark green)
- orcish (11): BLN (dark teal), BOR (red), BRT (grey), DAK (black), DRE (grey), DRK (red), DUL (black), DUN (orange/brown), POT (white/cream), SKR (black), WIL (orange/brown)
- sylvan_elves (8): ANE (teal), DNL (grey), ELD (dark blue), HRR (dark blue), LCC (dark teal), MAG (dark green), NLR (dark green), YAV (dark green)
- add:goblins (8): BUD (red), DUS (dark purple), GLM (dark green), GLT (orange/brown), KRT (orange/brown), LUN (black), RIX (grey), SKB (black)
- add:venkir (8): GLL (grey), KTD (grey), NSH (dark purple), OTR (purple), TRY (dark purple), VID (grey), VNG (black), YAS (purple)
- add:streimai (7): DLO (grey), NIP (grey), RFW (black), STI (dark teal), TAM (grey), VAE (dark teal), VAT (dark green)
- sunhot_elves (7): ELV (white/cream), IGA (gold/yellow), IHU (orange/brown), LIG (gold/yellow), SOY (dark teal), TOR (red), YEN (dark blue)
- add:chalgwyn (6): AEL (orange/brown), BLU (black), HLG (white/cream), SUL (dark orange/brown), SUY (grey), WEL (grey)
- add:elves (6): ELL (black), LNW (dark teal), LVF (orange/brown), NMR (black), NRV (dark green), VDN (grey)
- yonic_men (6): ENH (orange/brown), HWN (red), NAR (dark teal), SDE (red), VER (dark teal), YON (green)
- add:nurioth (5): ASH (grey), HLS (dark green), NUA (grey), NUU (black), RON (black)
- add:dwarves (5): BEK (white/cream), DSK (orange/brown), HOT (white/cream), LMK (black), RNB (dark green)
- add:kuthar (5): KNO (grey), NGH (green), RHV (orange/brown), STO (black), VRH (black)
- add:gwyrrith (5): MOH (black), NUW (black), PEK (black), SEU (orange/brown), ZIL (black)
- add:ulazek (4): AUO (black), ETZ (dark orange/brown), MRW (orange/brown), MSG (dark orange/brown)
- add:orcs (4): BAU (grey), GHU (dark orange/brown), SKO (orange/brown), ZRG (dark red)
- goblin (4): BRR (black), BUN (black), GLI (black), KAM (black)
- dwarven (4): BRU (orange/brown), GRO (grey), HRA (dark blue), KUN (black)
- add:ulvkarn (4): DAE (black), ULV (black), ULW (black), WUL (black)
- add:selaar (4): DRN (black), MIH (orange/brown), SAE (black), TTH (dark green)
- add:meqqar (4): ILA (black), ILM (dark teal), KOA (dark teal), MLM (red)
- add:iselwen (4): ISD (black), ISM (black), MDH (dark purple), STE (black)
- add:koldrok (4): SHH (grey), TIN (grey), TRR (blue), VST (blue)
- add:baazir (3): ALN (blue), KHB (red), SEB (blue)
- add:suunaq (3): ATS (red), RAK (orange/brown), SHN (black)
- add:tiruun (3): BUU (white/cream), ESI (grey), ORN (blue)
- add:dunorar (3): DNR (grey), HRD (red), SUK (grey)
- add:rundhrem (3): DNT (red), NIM (dark orange/brown), TUM (black)
- add:hoolshiin (3): FII (black), KHR (dark purple), LBS (orange/brown)
- add:yeti (3): HII (grey), NUH (white/cream), PLH (blue)
- add:rudthel (3): KAU (black), NLD (black), NLK (red)
- add:tzurkan (3): KRR (orange/brown), MUD (grey), YLK (dark orange/brown)
- add:chorwyn (3): LAI (black), TRW (red), VRD (black)
- add:esiroth (3): NOH (orange/brown), RHM (orange/brown), YAI (dark green)
- orran_men (2): BLO (red), CUR (grey)
- add:kaar (2): BRZ (black), ZAA (orange/brown)
- add:gnomes (2): DLD (dark green), SRR (grey)
- add:shemaar (2): DWA (black), TUO (dark blue)
- add:groonar (2): HAP (green), MAS (dark green)
- add:trolls (2): HLL (black), MGG (black)
- add:nuurlen (2): NGI (black), NUR (black)
- add:taxum (2): NOQ (grey), TLS (grey)
- add:zhavesh (2): SKU (black), ZHA (grey)
- add:rokas_people (1): ABY (black)
- add:devils (1): ERG (red)
- add:nyelith (1): FIL (grey)
- galic_elves (1): GAA (dark blue)
- add:mycids (1): GLR (black)
- sun_patronage (1): GOO (black)
- add:ushkaal (1): KAA (black)
- add:dwarf_goblins (1): MDK (grey)
- add:demons (1): SHC (black)
- add:lumwen (1): THY (grey)
- add:tzorrin (1): UKA (blue)
- add:dark_elves (1): UNS (black)
- add:arcanists (1): ZHN (dark orange/brown)

### 6.2 Legibility at the small sizes

Picture: `art_pictures/flags_small_0.jpg` and `flags_small_1.jpg` (each flag at medium size doubled, with the small flag beside it at four times).

- At 10 by 7 every flag is a colour field with a smudge; that is true of the base game too, so what matters is that the field colour and one strong shape carry.
- By measure, 82 flags have a centre that is barely different from the field at 10 by 7 (a blob), 61 are weak at 41 by 26 (the charge covers less than 7 percent of the field or its contrast with the field is under 1.6 to 1), and 130 pairs of flags are nearly the same at 10 by 7.
- By eye, the worst at the medium size are the thin dark objects on dark fields: ALN (a black stick on blue), FII (a lightning bolt on black), LIO, LUN, KAA, SKU, TIN, ZRG, GHU, HAL, DAK's spine, and the brown-on-brown flags (GHU, SKO, KRT, LUT, MIA).

## 7. What the heraldry says against what the pictures show

A sample of 40, chosen to cover the great realms, the owner's examples and every class.

| Tag | Charge in the data | Meaning in the data | What the picture shows | Meaning from |
| --- | --- | --- | --- | --- |
| AEN | five-point lamp-crown | Aen joined the kingdoms under one crown | gold lamp-crown on blue, chain border | history |
| GOL | black three-pointed crown of the First Men with a pale stone | one king, always | a black crown on grey with an orange dotted border | history; picture matches |
| LER | two crowns joined | the wedding of 4A 411 | two crowns on a field per pale | history; matches |
| KER | double crown of two stacked circlets | two crowns, one realm | a single crown on blue | history; picture shows one crown |
| CLD | aurochs horn bound in bronze | the Ember-Horn, the hearth-law's relic | a plain white horn on red | history; the bronze binding is lost |
| MAG | seven house-signs in a ring | seven equal houses keep the council | small charges scattered on green in a busy border | history; drawn as clutter |
| NET | five-pointed figure in one line in a ring of fire | power at a price | a gold pentagram in flames | faith; reads as an occult cliché |
| PUV | the Gate of Nafeher | the canon guard of Puvulan | a white arch on black | lore; matches but bare |
| WOR | the Auric (K160) | the Deliverer's faith | a hand holding a loaf | faith; **picture not updated** |
| LIG | doorway with the sun in it | canon guard of the Lands of Light | sun in a gold arch on gold | faith; K158 asks for the Worshipdom's banner |
| TRO | crouched standing-stone troll | the King-Stone the kings become | an illustrated crouching troll | lore; drawn as a cartoon figure |
| YEI | yeti footprint | the Ice-Mark | a footprint | the people's name |
| GHU | club with a lucky stone | none (the device repeated) | shaded club, brown on brown | nothing |
| DOB | scored loaf | the Famine Bread carried over the passes | a loaf on green | history |
| KVT | an empty sledge | none (device repeated) | a white sled | the name ("Kvit") |
| MSH | gilled dome | the bale-mark of the mycids | a mushroom | the name |
| WND | diamond kite | the fishing kite of the capes | a kite | the name, history added after |
| WIL | bare pole with three streaming strips | the rag-pole of Zudertu | three black waves on gold | history; the picture does not show a pole |
| BLO | raid-hide with a red drop | the blood-price | a blood drop in a frame | the name |
| RAE | fish cut in two | the banks-court's first fish | a whole fish | the sea; history added after |
| TOL | leaping herring | the Herring Peace | a fish on stripes | the sea; history added after |
| HLD | seal on the ice | the seal-grounds of the Hunting Truce | a seal | the land |
| SEI | seal with raised head | the reef-spirits' messenger | a seal | the land |
| MDK | black top hat with a gold coin | none | a top hat | nothing |
| BEK | powder-keg with three hoops | none | a barrel | nothing |
| ELL | three reeds over still water | none | reeds | the land |
| DRN | two crowns of branching bone (K106) | none | antlers (the pre-K106 flag) | the people; **picture not updated** |
| SAE | a crown of branching bone (K106) | none | antlers (pre-K106) | the people; **picture not updated** |
| ULV | wolf's pawprint in a moon | none | a paw in a gold disc | the people |
| IHU | cone with ash plume | the council's own mountain | an erupting volcano | the land |
| SEB | gold disc over brown peaks | none | sun over dunes | the land (desert) |
| VER | mangrove on stilt-roots | the first tree the clans asked | a mangrove | the land and the name |
| OXU | an empty chair | Elzon's chair kept for no one (K107) | a red throne | history; matches |
| ZOL | broken concentric rings | the open ring of the dead | a grey spiral with rays | faith; matches |
| KUN | dwarf king's circlet | the Sea-Door kept sealed | a crown over battlements | history; matches |
| BRR | lantern with one shutter open | the Lamp Truce of 4A 96 | a lantern under a crown over battlements | history; matches |
| NAA | double-prowed ship | the Returning Ship | a gold ship over waves | history, drawn as the sea |
| HRA | stair from upper right to lower left | the Coming-Down Stair | a white stepped triangle on blue | history; reads as a mountain |
| KRR | square spiral to a gold coin | none | a fret maze | nothing (it is the bull-folk's labyrinth, by implication) |
| DAK | spear grounded point down | the Meat Moot | a field per pale with a thin spine | history; the spear cannot be seen |

Findings:

- In `heraldry.json` (156 roster realms) every design has a written meaning, and many are real history (AEN, LER, KUN, BRR, OXU, DOB); but a large share are land signs with a story written afterwards to justify them (the "Herring Peace", the "Hunting Truce", the "reef-spirits' messenger"), which is what K154 refused.
- In `heraldry_additions.json` (156 additions realms) **no design has a meaning**: the record has `device`, `sign_device` and `blazon` but no `meaning` field, so for half the flags nothing ties the sign to culture or history at all.
- Four sampled flags do not show what their record says (WOR, KER, WIL, DAK), and two show the sign K106 retired (DRN, SAE; also ILA, ISM, KAA and STE, section 8).
- 131 of the 156 roster designs have a plain field, 8 have a second charge, and all 156 are marked provisional.

## 8. The uncommitted portrait and flag files in the tree

All eleven files are shown by `git status` as `MM`: the **working tree equals HEAD** (checked by hash for the flag PNGs, and `git diff HEAD` is empty for all eleven), and the **index holds older versions**, staged.
So nothing new is waiting in the working tree; what is waiting is a staged reversal that would undo two committed pieces of work if anyone committed the index.
Nothing was changed by this audit.

| File | Staged (index) content against HEAD | Looks finished? |
| --- | --- | --- |
| `art/source/flags/additions/realm-flags-add-DRN.png`, `ILA`, `ISM`, `KAA`, `SAE`, `STE` | the index holds the pre-K106 flags (the index hash of DRN equals `54ad33764^`); HEAD and the working tree hold the K106 redraws of 54ad33764 ("flags of Sterr-Chalwe, Dransel, Saenntarv, Ilathel, Kaaloor and Isemkei redrawn for the new signs") | A stale staging; the HEAD files are the finished K106 flags, but they never reached `gfx/flags/` (the installed DRN and SAE still show antlers) |
| `tools/content/data/world/portrait_kinds.json` | the index drops the head-shape axis of several kinds (toad heads of the ulazek, comb antennae of the nuurlen, the ice and basalt giants' heads, the hooded void's hood and staff) | Stale; HEAD is the later, fuller table |
| `tools/content/data/world/portrait_anatomy.json` | 32 changed lines in the index, the same direction (an earlier text) | Stale |
| `tools/content/art/portrait-additions-table.mjs` | 138 lines differ; the index is an earlier version of the table builder | Stale |
| `tools/content/art/portrait-k103-apply.mjs` | the index removes the block that records discarded generations in the provenance | Stale |
| `tools/content/art/portrait-redraw-apply.mjs` | the index removes the wiring of the additions (A) and older-people (C) receipts | Stale |

In short: the diffs are an index left behind by an earlier lane, the reverse of commits 54ad33764, a499b8a74 and the K118 portrait commits (08bb1127d, bfdeda68d, 80e6202fb); the right state is HEAD, and the index should be reset to HEAD by whoever owns it (one line; not done here).

## 9. Concept samples (proposals, not installed)

**Everything in this section is a proposal.**
Nothing here is installed, wired or accepted; the owner has seen none of it.
Seven generations of the fourteen allowed were made, all through `hoi4_imagegen` with provider `chatgpt_login` and model `gpt-6-luna`; no sign-in warning appeared.
The tool stored the raw outputs in its own feature folder `docs/assets/audit_20261121_concepts/source_png/` (its fixed output place; nothing was processed, validated, reviewed or installed) and recorded them in `.hoi4-imagegen/ledger.jsonl`.
The labelled sheets are in `docs/plans/audit_20261121/art_concepts/`, and one JSON line per generation (prompt, references, model, request id, raw output, hash, date) is in `art_concepts/provenance_pending.jsonl`.

Method notes:

- Style anchors were the owner-kept loading pictures (`art/source/loadingscreens/load_1`, `13`, `19`, `20`, `22`, `24`, `41`; K210) for the portraits and Aenor's installed flag for the flag sheets, sent with `style_mode replace`, so no base-game portrait was sent.
- The owner's cards 13 (Smash) and 49 (the angel) were given as subject references from `docs/reference/originals/owner-drawings/`; they are not reproduced in any sheet.
- **Simplification:** no internet references were downloaded for the Sunhot woman and the elf, against K118, because this audit may write only its own folders and the references must be kept in the private ignored folder; the two tests rely on the prompt and the style anchors alone.
- The flag family of the tool takes only a country tag, so the three tradition sheets were drawn as raw `gui_texture` concept pictures, as the imagegen skill allows for design targets.

### 9.1 Three heraldic traditions

Each rule set is short enough to apply to every realm of its group.

**(A) "The Concord's chain": the realms under Aenor's crown** (`art_concepts/concept_tradition_aenor_concord.jpg`).
Rules: the field is divided across, the upper two thirds in the member's own colour and the lower third always Aenor's lake blue; a gold chain runs along the division (Aenor's own chain, the Concord that binds the union); one charge in gold or white in the upper field, always a made thing of the member's founding.
Shown: Aenor (its own lamp-crown, here redrawn only as a placeholder for the installed flag, which stays as it is, K158), Leimon (a mill-wheel), Arcedor (an arch over a sheaf), Infous (a door-ring), Aenoro (an oar under a crown, the "Oar under the Crown" of K128), Keredor (two stacked crowns).
What works: the six read as one family at once, and as six realms; at 41 by 26 the field colour and the chain carry, and the charge still reads.
What the tool got wrong: Leimon's mill-wheel came out as a ship's wheel; the surface is flatter and smoother than Aenor's stitched appliqué, close to the "code simple art" the owner refused in K158; Aenor's crown differs from the installed one.

**(B) "The Fallen Bough": the elven houses of the Magical Lands** (`art_concepts/concept_tradition_elven_bough.jpg`).
Rules (from the Magical Forest's own law that a house speaks only while it holds a fallen bough, `heraldry.json`): one deep field, forest green for the houses of the old council and night blue for those that left it; a silver bough upright down the middle of every banner; the house's own small sign in silver at the bough's head with one jewel colour; silver only, no gold, no beasts.
Shown: the Magical Forest (seven stars and a bordure), Dunelaeth (a hand holding a leaf), Eldafaen (two spear halves), Nolorim (a split horn), Yavieth (a dragon scale), Lccimio (a seed pod with a pearl).
What works: the strongest sense of one people of the three; rich, quiet, clearly elvish.
What the tool got wrong: the charges are embossed metal with shading, not flat cloth; every banner got a silver bordure, not only the council's; with only two field colours the six merge at 10 by 7 (the sheet shows it), so the rule needs a third distinguishing element (a coloured jewel large enough to carry, or a per-house field colour).

**(C) "The Stair and the Door": the dwarf holds** (`art_concepts/concept_tradition_dwarf_stair.jpg`).
Rules (from Hrakbrund's Coming-Down Stair and the holds' gates in `heraldry.json`): a stepped division of three steps climbing from the lower hoist, the lower part always rock grey with a thin gold line on the steps; the upper part the hold's dark metal colour; one made thing in gold or copper.
Shown: Kunhrim (a circlet of tines), Hrakbrund (a hanging lamp), Brundahrim (a fire-pot), Gromkerm (a gate-bolt), Daskund (a bell), Ronbo (an anvil).
What works: the stair is unmistakable and dwarvish, and reads even at 10 by 7; colour and charge tell the holds apart.
What the tool got wrong: flat vector clip-art with no cloth, no stitched edge (the K158 failure); the black fields vanish into the dark ground; the lamp is a present-day "magic lamp" shape and the gate-bolt a modern hardware latch.

### 9.2 Four portrait tests in the cinematic manner

Each sheet shows the raw picture and a crop at the game's 156 by 210.

- **A majestic angel** (`art_concepts/concept_angel_majestic.jpg`, from card 49): white-and-gold wings filling the upper corners, white silk over gold scale, a sun circlet, a terrace above a gold cloud-sea and a white city at dawn.
  Works: majestic, clean, heavenly light; nothing of the traveller.
  Wrong: the face is a lined middle-aged man rather than ageless; his size (nearly twice a man) cannot be read; the crop at 156 by 210 keeps the face and loses most of the wings.
- **A woman of the Sunhot** (`art_concepts/concept_sunhot_light_lady.jpg`): golden-brown skin, pale-gold braided crown with jasmine, a ray-diadem like a halo, white and gold silk, a white colonnade and a white terraced city by the sea at noon.
  Works: the heavenly, peaceful mood the brief asks for, and a woman (the Sunhot pools have none).
  Wrong: the face drifts to a present-day model with contoured make-up and lashes; the ears are very large; the diadem reads as a saint's halo, which may be too Christian an image (the owner's call).
- **A noble elf** (`art_concepts/concept_noble_elf.jpg`): raven-black hair with silver clasps, a crown of silver oak leaves, a midnight-blue silk robe worked with silver leaves, holding the fallen bough of his house, in a lamplit hall of living trees at dusk.
  Works: rich, ancient, ceremonial dress; a proud, cold mood; a setting that belongs to the Magical Forest; no modern cut.
  Wrong: the face is still a lined human man of about fifty (K153's "too human" remains), not the striking, ageless beauty K157 asks for; the hand is an old man's.
- **King Smash from his card** (`art_concepts/concept_smash_card13.jpg`, from card 13): olive-green hide, small horns, bound wrist cuffs, a vast fist crushing a castle tower with tiny torch-lit soldiers, under the moon.
  Works: far closer to the card than the installed portrait (colour, horns, cuffs, the castle-smashing, the scale); a strong cinematic scene.
  Wrong: the face drifted to an ogre or orc with two tusks and a heavy human nose (the card's face is simpler); the red-brown loincloth became a draped cloth at the right edge; only one cuff shows; the brushwork is coarse and mosaic-like (the backend reported low quality for this call).

What the four tests show about the method: with the owner-liked loading pictures as style anchors and an explicit scene, the tool gives settings and cinematic light at once, so the plain backgrounds are a matter of the templates, not of the model; but faces still drift to a present-day human (elf, angel) or to a familiar game creature (Smash), so each people needs a face checklist and, for named figures, a face-only correction pass, as `hoi4-character-art-direction` section 4 already says.

## Systemic causes

1. **The portrait prompt templates ask for an empty ground.**
   `tools/content/art/portrait-additions-jobs.mjs` line 71, `portrait-oldpeople-jobs.mjs` lines 66 and 109 and `portrait-redraw-jobs.mjs` lines 201 and 234 all write "a clear band of plain background above its highest point", and none of them names a setting, a light source with a place, or a time of day; the provenance shows the phrase in 673 generation records.
   With cause 2, that explains the 632 plain grounds: every additions picture and every v5 pool member came from these templates.
2. **The image tool's own portrait family asks for a plain backdrop.**
   The `hoi4_imagegen` `leader_portrait` prompt always adds "Vanilla's leader portrait backdrop: one plain, smooth studio background in pale cream-grey (about RGB 229, 226, 209 at the top) ... with no objects, room, landscape, flag or pattern", and sends base-game human portraits as style anchors unless the caller gives its own (seen in this audit's dry run, plan `plan-c0c4ad3017e0653d`); the pale ground of the portraits is the base game's colour, asked for twice, by the template and by the tool.
3. **No references for the additions.**
   The v5 and additions prompts were sent with `references: []` (for example `ruler_lio`), against K118's "every portrait gets its own internet references".
4. **The face recipe produces present-day men.**
   "A real, imperfect, individual face, not a model face: pitted, sun-damaged skin" plus age and a few features, with no period, culture or dress tradition, gives photographs of today's men; the K118 lanes that used film references produced the gritty dark finish instead, so the mod now has both.
5. **Pools are drawn as variations of one face.**
   `portrait_kinds.json` varies a pool along three short axes (headgear, one garment, one mark), so the face itself is never specified; and the v2 sheets drew four members of a pool in one image, which made them siblings and left a neighbour's hand in the cut.
6. **The kinds table defines peoples by an animal.**
   `portrait_kinds.json` nouns such as "an X-headed" folk, and the anatomy of `portrait_anatomy.json`, describe a beast's head; K106's change reached the data (a499b8a74) but no picture was regenerated, so the game still shows every K106 beast.
7. **Rulers of the roster have no picture of their own.**
   `portrait_pools.json` serves rulers from the pool ("a portrait serves at most ceil(characters / size) + 1 characters, never twice in one realm"), so a ruler can be the same picture as an advisor of a neighbour.
8. **The flag brief forbids heraldry.**
   Every brief in `heraldry_additions.json` says "One bold flat appliqued device ... centred, filling about half the height; the cloth is one undivided single-colour wool with no stripes, bands or divisions"; that is the cause of the 308 single-object flags.
9. **The flag rules forbid families.**
   `heraldry.json` `forbidden.regional_cliches.one_motif_per_region` says "no primary charge more than twice in a region and never twice in a culture", which makes related realms look unrelated by rule; and `charge_classes` lets the main charge be a beast, a bird, a sea creature, a landform or a tree, which feeds the land signs.
10. **The additions heraldry has no meaning field**, so the device is chosen from the people and the name (a sled for Kvitloch, a club for an orc hold) rather than from a history.
11. **Built art lags the data.**
   The K106 flags and the K160 Worshipdom banner exist in sources or data but not in `gfx/`; the build has not been run for them, or was run from a copy without them (**unverified** which).

## What to redo first (ranked)

1. The seven Sunhot realms' portraits (24 pictures and their rulers), drawn heavenly, with women among them; and the first angel pictures if angels are to appear (one line: a new pool from the owner's cards 49 and 50, with settings).
2. King Smash from his card (one picture; card 13 as the only reference).
3. The elves on plain grounds (67 pool files and the seven rulers on `elves_male_1/2`), by K157's rules, as the Stayed Houses were done.
4. The 68 animal-headed bespoke rulers and their 101 pool files, after the owner rules on the K213, K215 and K220 proposals.
5. The 30 plain rulers of the largest realms (section 2.1), then the remaining 98 plain bespoke rulers, with settings.
6. The flag templates (systemic causes 8 to 10), then the flags: Ghurgorak, the name pictures (b), the land signs (c), and the WOR and LIG banners the owner already chose.
7. The look-alike pools (giants, ice clans, gold dwarves, yetis, gnomes) and the 20 stray-hand crops.
8. The present-day faces and dress (section 3.4) in Aenor's own pools first (`men_lake_aenoran`, `men_leren_sea_kings`, `men_winter_crown`).
9. Portraits for the 210 chiefs, if the owner wants chiefs to have faces.
10. Reset the stale index of the eleven files (section 8) and rebuild the K106 flags.

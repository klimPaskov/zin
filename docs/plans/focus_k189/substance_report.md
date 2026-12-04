# Focus reward substance: the report on the applied build (27 November 2026)

Owner answers 273 and 274: every focus does something real, and plain numbers come only as a side bonus. `tools/content/checks/focus_substance.mjs` reads each focus's completion reward in the built files and follows the scripted effects it calls, five calls deep. A focus is substantive when it reaches any one of these:

- **map:** claims, cores, war goals, annexation, subjects, autonomy, state transfer, release or a declared war;
- **diplomacy:** a faction, a guarantee or a pact;
- **identity:** a cosmetic tag, a government, a party name, a new leader, a new focus tree or a moved capital;
- **event:** a fired event;
- **unlock:** an activated mission or decision, a flag that a decision, mission, event, on_action or scripted GUI reads, or the focus itself read by one of them;
- **mechanic:** a variable that a decision, mission, event, on_action or scripted GUI reads.

Everything else is generic: political power, stability, war support, experience, manpower, ideas and spirits, buildings, research bonuses, equipment, opinion, and flags or variables nothing reads.

How to read the counts:

- A focus can count in several columns.
- **Claims, cores and war goals** count the effect lines across the whole tree, not the focuses.
- **Unlock and mechanic are generous.** Any meter that a decision reads counts, and so does any flag that a decision shows, however small. The event column counts every fired event, chain or flavour.

**Strict** leaves out the focuses whose only reach is a meter: the lead's reading of 27 November counts a meter only where it drives real play, and a reviewer judges that tree by tree. For one tree, `--tree zin_<id>` breaks the counts down by route, to the opening focus above each focus: claims, cores, war goals, subjects, identity changes and unlocks per route.

The gate fails the build only for the trees `tools/content/data/focus_substance.json` enforces. None is enforced yet; each reworked tree joins the list when its rework lands. Rerun the report with `node tools/content/checks/focus_substance.mjs --md <file>`.

Trees are listed from the least substantive.

| Tree | Focuses | Substantive | Strict | Map | Diplomacy | Identity | Event | Unlock | Mechanic | Claims | Cores | War goals | Subjects | Generic |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `zin_long_peace_tree` | 6 | 0% | 0% | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 6 |
| `zin_shared_small_folk` | 42 | 10% | 10% | 0 | 1 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 38 |
| `zin_shared_middle_free` | 58 | 14% | 12% | 1 | 2 | 0 | 5 | 0 | 1 | 0 | 0 | 0 | 0 | 50 |
| `zin_regional_nan` | 30 | 17% | 17% | 0 | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_titanos` | 31 | 19% | 19% | 0 | 2 | 0 | 1 | 4 | 1 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_ostoroth` | 40 | 20% | 8% | 0 | 0 | 0 | 2 | 2 | 7 | 0 | 0 | 0 | 0 | 32 |
| `zin_regional_molot` | 33 | 21% | 18% | 0 | 2 | 0 | 4 | 1 | 6 | 0 | 0 | 0 | 0 | 26 |
| `zin_regional_buldor` | 32 | 22% | 19% | 0 | 1 | 0 | 1 | 6 | 4 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_goodin` | 32 | 22% | 13% | 0 | 2 | 0 | 2 | 1 | 4 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_r_en` | 36 | 22% | 17% | 0 | 1 | 0 | 5 | 1 | 5 | 0 | 0 | 0 | 0 | 28 |
| `zin_regional_konori` | 31 | 23% | 16% | 0 | 1 | 0 | 4 | 1 | 3 | 0 | 0 | 0 | 0 | 24 |
| `zin_regional_dolon` | 30 | 23% | 7% | 0 | 0 | 0 | 2 | 0 | 5 | 0 | 0 | 0 | 0 | 23 |
| `zin_regional_windwaith` | 34 | 24% | 18% | 0 | 1 | 0 | 2 | 4 | 3 | 0 | 0 | 0 | 0 | 26 |
| `zin_regional_halenor` | 33 | 24% | 18% | 2 | 2 | 0 | 1 | 3 | 5 | 0 | 0 | 1 | 0 | 25 |
| `zin_regional_noleksun` | 33 | 24% | 21% | 0 | 1 | 0 | 6 | 2 | 3 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_plutondo` | 41 | 24% | 10% | 0 | 0 | 0 | 3 | 2 | 8 | 0 | 0 | 0 | 0 | 31 |
| `zin_regional_avalon` | 40 | 25% | 13% | 0 | 1 | 0 | 3 | 2 | 7 | 0 | 0 | 0 | 0 | 30 |
| `zin_regional_bloody_forest` | 36 | 25% | 25% | 1 | 1 | 0 | 6 | 3 | 1 | 1 | 0 | 0 | 0 | 27 |
| `zin_regional_cursed_lands` | 36 | 25% | 25% | 0 | 1 | 0 | 7 | 4 | 1 | 0 | 0 | 0 | 0 | 27 |
| `zin_regional_mina` | 32 | 25% | 19% | 0 | 1 | 0 | 5 | 1 | 5 | 0 | 0 | 0 | 0 | 24 |
| `zin_shared_north_lands` | 55 | 25% | 15% | 0 | 2 | 0 | 6 | 1 | 9 | 0 | 0 | 0 | 0 | 41 |
| `zin_regional_dreson` | 31 | 26% | 16% | 0 | 0 | 0 | 3 | 2 | 4 | 0 | 0 | 0 | 0 | 23 |
| `zin_regional_hunhun` | 31 | 26% | 16% | 0 | 1 | 0 | 4 | 1 | 5 | 0 | 0 | 0 | 0 | 23 |
| `zin_shared_tritons_islands` | 54 | 26% | 15% | 1 | 2 | 0 | 2 | 6 | 9 | 0 | 0 | 0 | 0 | 40 |
| `zin_regional_burrikkrit` | 50 | 26% | 26% | 1 | 2 | 0 | 10 | 0 | 4 | 1 | 0 | 1 | 0 | 37 |
| `zin_shared_islands_of_the_south` | 46 | 26% | 9% | 0 | 1 | 0 | 3 | 1 | 9 | 0 | 0 | 0 | 0 | 34 |
| `zin_shared_dark_lands` | 57 | 26% | 11% | 0 | 0 | 0 | 3 | 4 | 11 | 0 | 0 | 0 | 0 | 42 |
| `zin_regional_yeti_lands` | 30 | 27% | 23% | 0 | 2 | 0 | 1 | 5 | 2 | 0 | 0 | 0 | 0 | 22 |
| `zin_shared_east_lands` | 70 | 27% | 16% | 1 | 0 | 0 | 5 | 6 | 10 | 1 | 0 | 0 | 0 | 51 |
| `zin_regional_eekedor` | 33 | 27% | 12% | 0 | 0 | 0 | 4 | 0 | 6 | 0 | 0 | 0 | 0 | 24 |
| `zin_shared_concord_dominions` | 66 | 27% | 14% | 0 | 2 | 0 | 7 | 1 | 15 | 0 | 0 | 0 | 0 | 48 |
| `zin_regional_mora` | 40 | 28% | 13% | 0 | 1 | 0 | 3 | 2 | 8 | 0 | 0 | 0 | 0 | 29 |
| `zin_regional_erco` | 47 | 28% | 17% | 3 | 0 | 0 | 6 | 6 | 7 | 9 | 0 | 0 | 0 | 34 |
| `zin_shared_ember_lands` | 47 | 28% | 17% | 0 | 1 | 0 | 7 | 0 | 7 | 0 | 0 | 0 | 0 | 34 |
| `zin_regional_kradlon` | 32 | 28% | 9% | 0 | 1 | 0 | 2 | 1 | 7 | 0 | 0 | 0 | 0 | 23 |
| `zin_regional_olen` | 32 | 28% | 19% | 0 | 1 | 0 | 5 | 0 | 5 | 0 | 0 | 0 | 0 | 23 |
| `zin_regional_varnondor` | 32 | 28% | 6% | 0 | 1 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 23 |
| `zin_shared_cold_lands` | 70 | 29% | 14% | 0 | 2 | 0 | 5 | 4 | 10 | 0 | 0 | 0 | 0 | 50 |
| `zin_regional_gondolin` | 41 | 29% | 10% | 0 | 0 | 0 | 3 | 2 | 10 | 0 | 0 | 0 | 0 | 29 |
| `zin_shared_lands_of_the_sun` | 44 | 30% | 9% | 0 | 2 | 0 | 2 | 1 | 11 | 0 | 0 | 0 | 0 | 31 |
| `zin_regional_fearno` | 37 | 30% | 19% | 0 | 2 | 0 | 3 | 3 | 4 | 0 | 0 | 0 | 0 | 26 |
| `zin_regional_drak` | 40 | 30% | 5% | 0 | 0 | 0 | 1 | 2 | 12 | 0 | 0 | 0 | 0 | 28 |
| `zin_shared_delving_holds` | 70 | 30% | 23% | 0 | 3 | 2 | 9 | 3 | 10 | 0 | 0 | 0 | 0 | 49 |
| `zin_regional_enhis_is_rond` | 33 | 30% | 15% | 0 | 1 | 0 | 4 | 1 | 7 | 0 | 0 | 0 | 0 | 23 |
| `zin_regional_hiloron` | 36 | 31% | 19% | 0 | 1 | 0 | 2 | 5 | 6 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_tolvael` | 36 | 31% | 25% | 0 | 1 | 0 | 8 | 1 | 6 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_miaed` | 42 | 31% | 17% | 0 | 0 | 0 | 4 | 4 | 8 | 0 | 0 | 0 | 0 | 29 |
| `zin_regional_the_end` | 42 | 31% | 19% | 1 | 1 | 0 | 3 | 4 | 5 | 0 | 0 | 0 | 0 | 29 |
| `zin_regional_horidor` | 32 | 31% | 16% | 0 | 1 | 1 | 1 | 3 | 5 | 0 | 0 | 0 | 0 | 22 |
| `zin_regional_kilinti` | 32 | 31% | 19% | 0 | 1 | 0 | 5 | 1 | 6 | 0 | 0 | 0 | 0 | 22 |
| `zin_regional_asgard` | 38 | 32% | 18% | 0 | 1 | 0 | 3 | 4 | 6 | 0 | 0 | 0 | 0 | 26 |
| `zin_regional_the_lands_of_light` | 40 | 33% | 15% | 0 | 3 | 0 | 3 | 2 | 10 | 0 | 0 | 0 | 0 | 27 |
| `zin_regional_dulundur` | 36 | 33% | 19% | 1 | 0 | 0 | 5 | 2 | 6 | 1 | 0 | 1 | 0 | 24 |
| `zin_regional_hengyang` | 33 | 33% | 12% | 0 | 2 | 0 | 2 | 1 | 8 | 0 | 0 | 0 | 0 | 22 |
| `zin_regional_oxur` | 33 | 33% | 18% | 0 | 0 | 0 | 5 | 1 | 7 | 0 | 0 | 0 | 0 | 22 |
| `zin_regional_troll_forest` | 30 | 33% | 23% | 0 | 0 | 0 | 4 | 3 | 5 | 0 | 0 | 0 | 0 | 20 |
| `zin_shared_west_lands` | 65 | 34% | 12% | 0 | 3 | 0 | 3 | 3 | 17 | 0 | 0 | 0 | 0 | 43 |
| `zin_regional_alerhia` | 50 | 34% | 20% | 1 | 1 | 0 | 5 | 6 | 9 | 1 | 0 | 0 | 0 | 33 |
| `zin_regional_pertolor` | 32 | 34% | 19% | 0 | 2 | 0 | 2 | 2 | 5 | 0 | 0 | 0 | 0 | 21 |
| `zin_regional_seite_islands` | 32 | 34% | 22% | 0 | 1 | 0 | 3 | 5 | 6 | 0 | 0 | 0 | 0 | 21 |
| `zin_regional_nether` | 46 | 35% | 33% | 0 | 0 | 0 | 8 | 7 | 9 | 0 | 0 | 0 | 0 | 30 |
| `zin_regional_lccimio` | 40 | 35% | 13% | 1 | 1 | 0 | 3 | 1 | 9 | 0 | 0 | 0 | 0 | 26 |
| `zin_regional_howan` | 34 | 35% | 12% | 0 | 1 | 0 | 3 | 1 | 9 | 0 | 0 | 0 | 0 | 22 |
| `zin_regional_pollos` | 31 | 35% | 19% | 0 | 1 | 0 | 3 | 3 | 8 | 0 | 0 | 0 | 0 | 20 |
| `zin_regional_isengard` | 45 | 36% | 16% | 1 | 2 | 0 | 2 | 4 | 9 | 1 | 0 | 1 | 0 | 29 |
| `zin_regional_andos_enda` | 36 | 36% | 19% | 2 | 1 | 0 | 5 | 2 | 7 | 1 | 0 | 1 | 0 | 23 |
| `zin_regional_selen` | 47 | 36% | 23% | 0 | 1 | 0 | 8 | 6 | 13 | 0 | 0 | 0 | 0 | 30 |
| `zin_regional_herez` | 33 | 36% | 24% | 0 | 2 | 0 | 6 | 1 | 6 | 0 | 0 | 0 | 0 | 21 |
| `zin_regional_lambin` | 33 | 36% | 15% | 0 | 1 | 0 | 4 | 4 | 10 | 0 | 0 | 0 | 0 | 21 |
| `zin_regional_nara` | 35 | 37% | 14% | 0 | 1 | 0 | 4 | 1 | 10 | 0 | 0 | 0 | 0 | 22 |
| `zin_regional_godland` | 32 | 38% | 13% | 0 | 2 | 0 | 2 | 1 | 9 | 0 | 0 | 0 | 0 | 20 |
| `zin_regional_heaven` | 32 | 38% | 13% | 0 | 2 | 0 | 2 | 1 | 9 | 0 | 0 | 0 | 0 | 20 |
| `zin_regional_nezer` | 32 | 38% | 13% | 0 | 0 | 0 | 3 | 1 | 9 | 0 | 0 | 0 | 0 | 20 |
| `zin_regional_corogon` | 34 | 38% | 21% | 0 | 1 | 0 | 5 | 3 | 9 | 0 | 0 | 0 | 0 | 21 |
| `zin_regional_kingson` | 33 | 39% | 21% | 0 | 1 | 0 | 6 | 1 | 9 | 0 | 0 | 0 | 0 | 20 |
| `zin_mirolon` | 83 | 40% | 33% | 1 | 1 | 0 | 25 | 3 | 18 | 0 | 0 | 1 | 0 | 50 |
| `zin_regional_demon` | 30 | 40% | 20% | 0 | 0 | 0 | 3 | 3 | 9 | 0 | 0 | 0 | 0 | 18 |
| `zin_regional_verde` | 32 | 41% | 9% | 0 | 1 | 0 | 2 | 1 | 11 | 0 | 0 | 0 | 0 | 19 |
| `zin_regional_blackton` | 39 | 41% | 23% | 0 | 0 | 1 | 5 | 3 | 9 | 0 | 0 | 0 | 0 | 23 |
| `zin_shared_magical_lands` | 56 | 41% | 14% | 1 | 1 | 0 | 4 | 3 | 16 | 0 | 0 | 0 | 0 | 33 |
| `zin_regional_adel` | 34 | 41% | 29% | 1 | 3 | 0 | 4 | 6 | 8 | 0 | 0 | 0 | 0 | 20 |
| `zin_regional_raerby` | 32 | 44% | 25% | 0 | 1 | 0 | 4 | 4 | 8 | 0 | 0 | 0 | 0 | 18 |
| `zin_regional_nondondor` | 34 | 44% | 29% | 2 | 1 | 0 | 3 | 7 | 7 | 1 | 0 | 1 | 0 | 19 |
| `zin_regional_bordon` | 31 | 45% | 19% | 0 | 0 | 0 | 4 | 2 | 9 | 0 | 0 | 0 | 0 | 17 |
| `zin_regional_elvana` | 33 | 45% | 21% | 0 | 2 | 0 | 5 | 1 | 10 | 0 | 0 | 0 | 0 | 18 |
| `zin_regional_girdon` | 37 | 49% | 32% | 0 | 1 | 0 | 10 | 8 | 14 | 0 | 0 | 0 | 0 | 19 |
| `zin_coldor` | 133 | 50% | 30% | 2 | 7 | 0 | 10 | 24 | 38 | 0 | 0 | 1 | 0 | 67 |
| `zin_regional_dondor` | 49 | 53% | 27% | 1 | 0 | 0 | 10 | 2 | 16 | 1 | 0 | 0 | 0 | 23 |
| `zin_noris` | 112 | 54% | 40% | 15 | 12 | 0 | 34 | 21 | 31 | 24 | 0 | 0 | 0 | 52 |
| `zin_magical_forest` | 121 | 54% | 33% | 3 | 0 | 0 | 29 | 17 | 37 | 0 | 0 | 2 | 0 | 56 |
| `zin_gala` | 82 | 55% | 29% | 0 | 0 | 0 | 17 | 12 | 32 | 0 | 0 | 0 | 0 | 37 |
| `zin_shared_troll_lands` | 56 | 55% | 46% | 0 | 0 | 0 | 7 | 21 | 17 | 0 | 0 | 0 | 0 | 25 |
| `zin_regional_nolorim` | 32 | 56% | 16% | 1 | 1 | 0 | 4 | 0 | 13 | 0 | 0 | 0 | 0 | 14 |
| `zin_zol` | 97 | 57% | 32% | 5 | 0 | 0 | 16 | 17 | 37 | 1 | 0 | 3 | 0 | 42 |
| `zin_shared_gwyrrith` | 45 | 58% | 42% | 1 | 1 | 0 | 6 | 12 | 14 | 5 | 0 | 0 | 0 | 19 |
| `zin_stabilo` | 111 | 59% | 43% | 19 | 0 | 0 | 36 | 28 | 38 | 45 | 0 | 0 | 0 | 46 |
| `zin_volgan` | 114 | 59% | 46% | 8 | 1 | 1 | 34 | 14 | 44 | 3 | 1 | 5 | 3 | 47 |
| `zin_regional_herrodon` | 34 | 59% | 32% | 2 | 3 | 0 | 7 | 3 | 13 | 1 | 0 | 1 | 0 | 14 |
| `zin_lerendor` | 127 | 61% | 51% | 4 | 3 | 0 | 46 | 20 | 45 | 3 | 0 | 3 | 0 | 50 |
| `zin_gunwaith` | 117 | 62% | 32% | 5 | 4 | 0 | 27 | 18 | 56 | 2 | 0 | 3 | 0 | 45 |
| `zin_shared_orc_warbands` | 51 | 65% | 41% | 0 | 1 | 0 | 7 | 15 | 24 | 0 | 0 | 0 | 0 | 18 |
| `zin_shared_zhavesh` | 44 | 66% | 66% | 3 | 1 | 0 | 22 | 11 | 18 | 4 | 0 | 0 | 0 | 15 |
| `zin_aenor` | 130 | 66% | 38% | 2 | 1 | 0 | 38 | 12 | 71 | 1 | 0 | 2 | 0 | 44 |
| `zin_goldoroth` | 116 | 66% | 50% | 8 | 0 | 1 | 40 | 17 | 52 | 3 | 1 | 5 | 0 | 39 |
| `zin_shared_yeti_clans` | 53 | 68% | 51% | 1 | 0 | 0 | 9 | 22 | 23 | 1 | 0 | 0 | 0 | 17 |
| `zin_shared_baazir` | 43 | 70% | 56% | 2 | 1 | 0 | 6 | 21 | 10 | 2 | 2 | 0 | 0 | 13 |
| `zin_shared_streimai` | 45 | 71% | 71% | 0 | 1 | 0 | 25 | 23 | 22 | 0 | 0 | 0 | 0 | 13 |
| `zin_worshipdom` | 116 | 72% | 59% | 5 | 1 | 1 | 51 | 39 | 50 | 2 | 0 | 2 | 41 | 32 |
| `zin_shared_chorwyn` | 42 | 74% | 19% | 0 | 0 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 11 |
| `zin_shared_dunorar` | 42 | 74% | 19% | 0 | 0 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 11 |
| `zin_shared_lumwen` | 42 | 74% | 19% | 0 | 0 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 11 |
| `zin_shared_shemaar` | 42 | 74% | 19% | 0 | 0 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 11 |
| `zin_shared_ulvkarn` | 42 | 74% | 19% | 0 | 0 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 11 |
| `zin_shared_ushkaal` | 42 | 74% | 19% | 0 | 0 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 11 |
| `zin_shared_warrens` | 54 | 76% | 76% | 0 | 2 | 0 | 26 | 40 | 25 | 0 | 0 | 0 | 0 | 13 |
| `zin_shared_esiroth` | 42 | 76% | 21% | 0 | 1 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_kaar` | 42 | 76% | 21% | 0 | 1 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_rudthel` | 42 | 76% | 19% | 0 | 0 | 0 | 3 | 5 | 25 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_rundhrem` | 42 | 76% | 21% | 0 | 1 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_selaar` | 42 | 76% | 26% | 0 | 1 | 0 | 3 | 7 | 25 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_tzorrin` | 42 | 76% | 21% | 0 | 1 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_tzurkan` | 42 | 76% | 21% | 0 | 1 | 0 | 3 | 5 | 24 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_nuurlen` | 47 | 77% | 64% | 0 | 1 | 0 | 15 | 23 | 27 | 0 | 0 | 0 | 0 | 11 |
| `zin_shared_hoolshiin` | 42 | 79% | 67% | 1 | 1 | 0 | 19 | 17 | 23 | 3 | 0 | 0 | 0 | 9 |
| `zin_shared_iselwen` | 43 | 79% | 79% | 2 | 1 | 0 | 28 | 13 | 26 | 6 | 0 | 0 | 0 | 9 |
| `zin_shared_nurioth` | 43 | 79% | 70% | 5 | 0 | 0 | 20 | 15 | 25 | 17 | 4 | 6 | 0 | 9 |
| `zin_shared_ulazek` | 45 | 80% | 80% | 0 | 1 | 0 | 27 | 21 | 24 | 0 | 0 | 0 | 0 | 9 |
| `zin_shared_venkir` | 45 | 80% | 64% | 1 | 1 | 0 | 7 | 27 | 16 | 8 | 0 | 0 | 0 | 9 |
| `zin_shared_nyelith` | 51 | 80% | 43% | 0 | 0 | 0 | 8 | 18 | 34 | 0 | 0 | 0 | 0 | 10 |
| `zin_shared_giant_holds` | 67 | 81% | 69% | 0 | 0 | 0 | 18 | 36 | 23 | 0 | 0 | 0 | 0 | 13 |
| `zin_shared_meqqar` | 43 | 81% | 77% | 3 | 0 | 0 | 8 | 26 | 16 | 2 | 1 | 0 | 0 | 8 |
| `zin_shared_suunaq` | 44 | 82% | 61% | 1 | 0 | 0 | 16 | 17 | 25 | 2 | 0 | 0 | 0 | 8 |
| `zin_shared_kuthar` | 59 | 83% | 83% | 4 | 0 | 0 | 38 | 23 | 37 | 11 | 0 | 5 | 0 | 10 |
| `zin_shared_chalgwyn` | 58 | 90% | 69% | 1 | 1 | 0 | 31 | 13 | 41 | 1 | 0 | 0 | 0 | 6 |
| `zin_shared_taxum` | 55 | 91% | 84% | 5 | 1 | 0 | 28 | 26 | 34 | 6 | 0 | 6 | 0 | 5 |
| `zin_shared_arcanists` | 49 | 92% | 57% | 0 | 3 | 0 | 8 | 19 | 38 | 0 | 0 | 0 | 0 | 4 |
| `zin_shared_lone_powers` | 66 | 95% | 50% | 2 | 0 | 0 | 5 | 30 | 59 | 2 | 0 | 0 | 0 | 3 |

137 trees, 6552 focuses: 3213 substantive (49%), 3339 generic; 134 change the map, 7 change identity; 173 claims, 9 cores, 51 war goals.

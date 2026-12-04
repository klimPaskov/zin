# Round focus badges: census of 4 December 2026 (answer 408)

The owner asked twice why so many focuses still sit in round frames (Drak's and Noris's renders; answer 408) and expects every focus on its own Aenor cut-out badge (K195), in every tree. This census counts, per focus tree, what each focus shows from the source data (`docs/design/focus`, `focus_kinds_b`, `focus_kinds_c`, copies expanded; `tools/content/data/focus_art_cells.json`), not the applied mod of 29 November.
Regenerate with `node docs/plans/assets_bulk/census/round_badges.mjs`.

## Totals

- 7345 focuses in 136 trees; 4977 on their own cut-out badge; 80 trees fully done.
- Round today: 172 on accepted round medallions (Lerendor 127, Oxur 33, a few in other trees) and 2196 on the old round catalog icons.
- Of the catalog ones: 214 drawn and awaiting review, 822 planned in a batch and not drawn, 1160 not planned.
- 268 of the not-planned are copied blocks in 20 regional trees (from shared_east_lands, shared_lands_of_the_sun and shared_islands_of_the_south): every one of their source focuses already has an accepted badge, but the compiler names the copy's own key (`<regional tree>__<key>`), so the copy falls back to the catalog icon. A builder fix (resolve a copied focus's art through its `copied_from` tree) clears all 268 without drawing.

## Per tree (trees with any round icon)

| Tree | Tier | Focuses | Own cut-out badge | Round medallion | Catalog: drawn, awaiting review | Catalog: in a batch | Catalog: not planned | Tree file last changed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| aenor | major | 366 | 111 | 5 | 89 | 161 | 0 | 2026-12-04 |
| mirolon | major | 242 | 55 | 0 | 0 | 0 | 187 | 2026-12-04 |
| coldor | major | 242 | 70 | 0 | 0 | 0 | 172 | 2026-12-04 |
| noris | major | 248 | 81 | 0 | 0 | 167 | 0 | 2026-12-04 |
| lerendor | major | 127 | 0 | 127 | 0 | 0 | 0 | 2026-12-04 |
| regional_ostoroth | regional | 84 | 0 | 0 | 7 | 77 | 0 | 2026-12-04 |
| regional_herez | regional | 87 | 16 | 0 | 0 | 71 | 0 | 2026-12-04 |
| regional_drak | regional | 70 | 1 | 0 | 16 | 50 | 3 | 2026-12-04 |
| regional_mora | regional | 71 | 2 | 0 | 18 | 50 | 1 | 2026-12-04 |
| shared_nuurlen | shared | 47 | 0 | 0 | 0 | 0 | 47 | 2026-11-23 |
| shared_gwyrrith | shared | 45 | 0 | 0 | 0 | 0 | 45 | 2026-11-09 |
| shared_streimai | shared | 45 | 0 | 0 | 0 | 0 | 45 | 2026-11-13 |
| shared_ulazek | shared | 45 | 0 | 0 | 0 | 0 | 45 | 2026-11-27 |
| shared_venkir | shared | 45 | 0 | 0 | 0 | 0 | 45 | 2026-11-27 |
| shared_suunaq | shared | 44 | 0 | 0 | 0 | 0 | 44 | 2026-11-09 |
| shared_zhavesh | shared | 44 | 0 | 0 | 0 | 0 | 44 | 2026-11-23 |
| shared_baazir | shared | 43 | 0 | 0 | 0 | 0 | 43 | 2026-11-23 |
| shared_iselwen | shared | 43 | 0 | 0 | 0 | 0 | 43 | 2026-11-27 |
| shared_meqqar | shared | 43 | 0 | 0 | 0 | 0 | 43 | 2026-11-22 |
| shared_nurioth | shared | 43 | 0 | 0 | 0 | 0 | 43 | 2026-11-09 |
| shared_hoolshiin | shared | 42 | 0 | 0 | 0 | 0 | 42 | 2026-11-09 |
| shared_rudthel | shared | 42 | 0 | 0 | 5 | 37 | 0 | 2026-11-23 |
| shared_selaar | shared | 42 | 0 | 0 | 41 | 1 | 0 | 2026-11-23 |
| shared_shemaar | shared | 42 | 0 | 0 | 0 | 42 | 0 | 2026-11-09 |
| shared_tzorrin | shared | 42 | 0 | 0 | 14 | 28 | 0 | 2026-11-13 |
| shared_tzurkan | shared | 42 | 0 | 0 | 0 | 42 | 0 | 2026-11-23 |
| shared_ulvkarn | shared | 42 | 0 | 0 | 0 | 42 | 0 | 2026-11-09 |
| shared_ushkaal | shared | 42 | 0 | 0 | 0 | 42 | 0 | 2026-11-09 |
| regional_oxur | regional | 33 | 0 | 33 | 0 | 0 | 0 | 2026-11-18 |
| regional_alerhia | regional | 50 | 28 | 0 | 0 | 0 | 22 | 2026-12-04 |
| regional_miaed | regional | 42 | 20 | 0 | 0 | 0 | 22 | 2026-11-27 |
| regional_nara | regional | 35 | 14 | 0 | 0 | 0 | 21 | 2026-11-27 |
| regional_elvana | regional | 33 | 14 | 0 | 0 | 0 | 19 | 2026-11-27 |
| regional_avalon | regional | 40 | 23 | 0 | 0 | 0 | 17 | 2026-11-27 |
| regional_erco | regional | 47 | 30 | 0 | 0 | 0 | 17 | 2026-12-04 |
| regional_gondolin | regional | 41 | 24 | 0 | 0 | 0 | 17 | 2026-11-27 |
| regional_plutondo | regional | 41 | 24 | 0 | 0 | 0 | 17 | 2026-11-27 |
| regional_enhis_is_rond | regional | 33 | 18 | 0 | 0 | 0 | 15 | 2026-11-27 |
| regional_godland | regional | 32 | 17 | 0 | 0 | 0 | 15 | 2026-11-27 |
| regional_heaven | regional | 32 | 17 | 0 | 0 | 0 | 15 | 2026-11-27 |
| regional_hengyang | regional | 33 | 18 | 0 | 0 | 0 | 15 | 2026-11-27 |
| regional_verde | regional | 32 | 17 | 0 | 0 | 0 | 15 | 2026-11-27 |
| regional_goodin | regional | 32 | 18 | 0 | 0 | 0 | 14 | 2026-11-27 |
| regional_the_lands_of_light | regional | 40 | 26 | 0 | 0 | 0 | 14 | 2026-11-27 |
| regional_howan | regional | 34 | 21 | 0 | 0 | 0 | 13 | 2026-11-27 |
| regional_burrikkrit | regional | 50 | 38 | 0 | 0 | 12 | 0 | 2026-11-21 |
| worshipdom | major | 116 | 104 | 1 | 11 | 0 | 0 | 2026-11-27 |
| shared_arcanists | shared | 49 | 38 | 0 | 11 | 0 | 0 | 2026-11-18 |
| gunwaith | major | 117 | 116 | 1 | 0 | 0 | 0 | 2026-11-27 |
| regional_isengard | regional | 45 | 44 | 1 | 0 | 0 | 0 | 2026-11-23 |
| regional_kingson | regional | 33 | 32 | 1 | 0 | 0 | 0 | 2026-11-27 |
| regional_windwaith | regional | 34 | 33 | 1 | 0 | 0 | 0 | 2026-11-22 |
| shared_north_lands | shared | 55 | 54 | 1 | 0 | 0 | 0 | 2026-12-04 |
| shared_west_lands | shared | 65 | 64 | 1 | 0 | 0 | 0 | 2026-12-04 |
| shared_chorwyn | shared | 42 | 41 | 0 | 1 | 0 | 0 | 2026-11-23 |
| shared_esiroth | shared | 42 | 41 | 0 | 1 | 0 | 0 | 2026-11-23 |

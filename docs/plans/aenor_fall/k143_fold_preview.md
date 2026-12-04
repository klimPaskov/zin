# K143 map preview: the renumber, Aenor's fold and the pact peoples (proposed, nothing written)

Prepared by the map lane on 14 November 2026 for the owner's review before any write. Picture: `k143_fold_preview.png` in this folder. Left is today; right is after the fold. Owners come from `history/states` at commit 438b2ae60; on the right, hatching marks a member core inside Aenor.

The write waits for:
- the Agent Tools release with the record fix (#183) and the renumber memory fix (da06aa57);
- the owner's yes on this preview;
- the end of the lead's Linux build window.

## 1. The renumber into the 21 holes

The 21 highest state ids move down into the holes left by the K128 write. Each state keeps its provinces, owner, cores, buildings, victory points, category, manpower, strategic region, supply and railways; only the id changes. After it the ids run 1 to 2620 with no gap. Content that names a moved id follows in the same change (the record writers are rerun). No key site or journey stop is on these states.

| Old id | New id | State | Owner | Provinces |
| --- | --- | --- | --- | --- |
| 2621 | 463 | Wendalithen | FRE | 1 |
| 2622 | 557 | Otekutetume | KIN | 1 |
| 2623 | 595 | Loretaledun | KIN | 2 |
| 2624 | 874 | Nairasetume | KIN | 3 |
| 2625 | 901 | Oraunorunar | HIR | 1 |
| 2626 | 1008 | Hilekarun | AEN | 1 |
| 2627 | 1015 | Nuravenilora | NRV | 3 |
| 2628 | 1152 | Blikdip | SKB | 3 |
| 2629 | 1266 | Albesilefas | FRE | 2 |
| 2630 | 1339 | Barley Marsh | KIN | 3 |
| 2631 | 1363 | Izesirar | PAZ | 1 |
| 2632 | 1364 | Saeliraul | PRL | 3 |
| 2633 | 1365 | Oridwaria | LUV | 3 |
| 2634 | 1393 | Dapplemound | GLR | 1 |
| 2635 | 1395 | Skragbrak | SKO | 1 |
| 2636 | 1415 | Rusesaletume | NOL | 2 |
| 2637 | 1564 | Lezruz | ETZ | 2 |
| 2638 | 1569 | Salorniwen | ELL | 3 |
| 2639 | 1600 | Lichenwold | GLR | 3 |
| 2640 | 1663 | Dapplegrove | MSH | 4 |
| 2641 | 1712 | Daelizar | HER | 4 |

## 2. The five member realms fold into Aenor (ring B, plan section A, tranche T2)

Today all five are chartered dominions of Aenor (`zin_autonomy_chartered_dominion`) in its faction. After the fold:
- each of their states has owner and controller AEN, keeps the member's core and gains an AEN core;
- the tags do not exist at start, but keep their cores for release in play.

| Realm | States | State ids and names | Owner now | Owner after | Cores now | Cores after | Manpower |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Leimon LEI | 6 | 707 Dumorotume, 744 Naizetol, 745 Masehaf, 746 Murlith, 751 Kaurtalkaer, 2579 Kaurparathur | LEI | AEN | LEI | LEI, AEN | 1,235k |
| Arcedor ARO | 8 | 639 Naeshetume, 651 Draneboresel, 652 Otizon, 891 Dumizefas, 892 Tume, 895 Masizepael, 897 Otefasetume, 2581 Albaretume | ARO | AEN | ARO | ARO, AEN | 1,229k |
| Infous IFO | 4 | 655 Saeliren, 656 Saeletume, 857 Albekarun, 875 Tirevenetume | IFO | AEN | IFO | IFO, AEN | 1,135k |
| Eronola ERO | 18 | 900 Dranizemur, 905 Masemuretume, 906 Dranorotume, 907 Tirishetume, 908 Verdetemur, 910 Flintcombe, 934 Izetolimim, 935 Tumakaer, 936 Tumizar, 937 Albenesedun, 938 Dolefas, 939 Dranetume, 940 Naigeretume, 941 Albetaletume, 942 Verdekorard, 948 Verdehavim, 2594 Izirar, 2606 Otelitetume | ERO | AEN | ERO | ERO, AEN | 1,313k |
| Perlona PRL | 5 | 1563 Otbaelot, 1565 Masorotume, 1567 Doletume, 1568 Nimevenepael, 2632 Saeliraul (1364 after the renumber) | PRL | AEN | PRL | PRL, AEN | 829k |

Aenor goes from 87 to 128 states.

**For the owner: Perlona becomes a detached exclave of Aenor.** It lies south of the great lake, cut off from the crown lands by land Aenor does not hold, so Aenor would start with a second, separate piece. The other four touch Aenor's land. The options are to accept the exclave (it is released again at a crack), or to keep Perlona as a dominion while the other four fold.

## 3. The pact peoples become free members of Aenor's faction (K143 question 5)

Kunhrim (KUN, 7 states), Kilinti (KIL, 19), Brekund (BEK, 2), Talsel (TLS, 1) and Sulbael (SUL, 11) are today chartered dominions in the Concord. After the change they are sovereign and stay in the Concord faction as plain members.
- No state, owner or core changes.
- Kilinti keeps its cores on 241, 449, 1011 and 2603, which other realms own.
- The change is in AEN's generated history: the five `set_autonomy` blocks go and the `add_to_faction` lines stay. It also covers the roster's `overlord` rows and `mech_aenor.json` ring C, which loses these five.
- That content belongs to the content builder (`tools/content/modules/diplomacy.mjs` and `countries.mjs`, plus `mech_aenor`). It is not a map write.

## What the write would be, after the owner's yes

1. One `renumber_map_entity` per moved state (the table in 1), on the fixed release, after a one-state preview.
2. One `update_states` call for the 41 ring B states: owner AEN, controller AEN, cores [member, AEN].
3. `hoi4.map_inspect` owner and cores layers before and after.
4. Rerun the population spread and the record writers; run the integrity, contiguity and population tests.

The content builder covers the rest:
- the AEN history (the ten `set_autonomy` blocks and the five members' `add_to_faction` lines);
- the five members' orders of battle merged into AEN's, recording each division's home state;
- the roster's `overlord` rows.

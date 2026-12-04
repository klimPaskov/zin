# Starting manpower against starting armies (playtest fault F12)

The playtest of 28 November found that Lerendor starts with "30" manpower and has none by April (`docs/plans/playtest_20261128/report.md`, F12).
`manpower_audit.py` measures every realm with divisions on the applied map.
It takes the recruitable people at the start (the state manpower of its owned states times its conscription law's share in `common/ideas/00_zin_laws.txt`).
It compares them with its starting divisions' manpower (the templates of `history/units/<TAG>_world.txt` and the sub-unit manpower of `common/units/`), plus a quarter for a year of reinforcement.
A ratio under 1 fails.
The numbers are in `manpower_audit.json`.

## What it shows (applied build 36319a6c2)

- 254 of the 303 realms with divisions fail; the median ratio is 0.18.

| Ratio | Realms |
| --- | ---: |
| under 0.1 | 55 |
| 0.1 to 0.25 | 119 |
| 0.25 to 0.5 | 40 |
| 0.5 to 1 | 40 |
| 1 to 2 | 24 |
| 2 and over | 25 |

- Lerendor:
  - 715,740 people in its 28 states;
  - limited conscription at 2.5%, which gives 17,893 recruitable;
  - 16 divisions of 105,700 men;
  - ratio 0.14.
- Eekedor: 0.16.
- Aenor: 18.4 million people, 220,100 men, ratio 1.67.
- The armies do not follow the population. They run from 500 to 220,000 men, while the people run from 1,000 to 98 million.
  - The great eastern realms are at 5 to 22: Ostoroth 98 million at 19, Stabilo 84 million at 22.
  - Most small realms are under 0.1. Many field 3,000 to 4,000 men from 1,000 to 3,000 people.

## Why Lerendor's population alone is not the fix

The realm totals of `tools/content/data/world/population_targets.json` are the owner's reviewed numbers (K116; answer 133: "each realm keeps its reviewed number").
Roster v2 gives Lerendor 1.5 million.
Even at 1.5 million, limited conscription gives 37,500 recruitable against 105,700 in the field.

## The choices (for the lead)

1. Scale each realm's starting army to its recruitable people (`tools/content/modules/forces.mjs`), so that a realm fields at most a share of what it can recruit and keeps a reserve.
   This fits the owner's populations, and Lerendor would field fewer, smaller hosts.
2. Raise the conscription shares of ZIN's laws, so a medieval levy draws more of its people.
   This changes every realm at once and helps the small realms least.
3. Raise the populations of the realms that the story makes powerful (Lerendor, the northern counterweight to Aenor).
   This needs the owner's word, because the totals are his reviewed numbers.

A roster test that fails every realm under 1 would fail 254 realms today.
It is ready to add once the choice is made: the measure is `manpower_audit.py`'s.

## Dry runs of the four ways (for the owner; nothing changed)

`dry_runs.py` writes `dry_runs.json` and the picture `dry_runs.png`: ten realms' ratio today and under ways 1, 2 and 4, on a log scale where 1 is enough.

| Realm | People | Divisions (men) | Today | 1: armies scaled | 2: share 13.9% | 4: battalion x0.18 |
| --- | ---: | --- | ---: | --- | ---: | ---: |
| Aenor | 18,423,880 | 36 (220,100) | 1.67 | 36 divisions, 1.67 | 9.28 | 9.28 |
| Lerendor | 715,740 | 16 (105,700) | 0.14 | 2 divisions (13,212 men), 1.08 | 0.78 | 0.78 |
| Eekedor | 343,000 | 7 (43,800) | 0.16 | 1 division, 1.10 | 0.89 | 0.89 |
| Coldor | 481,800 | 16 (105,800) | 0.09 | 1 division, 1.46 | 0.50 | 0.50 |
| Noris | 44,370,000 | 14 (86,900) | 10.21 | 14 divisions, 10.21 | 56.7 | 56.7 |
| Gunwyn | 3,445,000 | 8 (53,400) | 1.29 | 8 divisions, 1.29 | 7.17 | 7.17 |
| Ostoroth | 98,341,000 | 18 (102,800) | 19.13 | 18 divisions, 19.13 | 106 | 106 |
| Aenor Forest | 1,500 | 1 (3,000) | 0.01 | 1 division (no fewer), 0.01 | 0.06 | 0.06 |
| Dountumm | 1,200 | 1 (4,000) | 0.01 | 1 division, 0.01 | 0.06 | 0.06 |
| Hapos | 2,600 | 1 (4,000) | 0.01 | 1 division, 0.01 | 0.06 | 0.06 |

1. **Armies scaled to the recruitable people.** Each realm fields only what it can keep up for a year, in whole divisions and never fewer than one.
   Most failing realms of men lose most of their divisions: Lerendor 16 to 2, Coldor 16 to 1.
   The four opening wars, men on each side before and after:

   | War | Before | After |
   | --- | --- | --- |
   | Hearth-Iron (Goldoroth against Dondor) | 110,900 against 143,200 (19 against 23 divisions) | 11,864 against 18,510 (3 against 3) |
   | Grey Ford (Gunwyn against Girdon) | 95,100 against 103,100 (15 against 19) | 65,525 against 25,741 (10 against 5) |
   | Seven Wells (Stabilo against Noris) | 89,000 against 112,200 (15 against 19) | 89,000 against 106,433 (15 against 18) |
   | Runaways (Coldor against Melkgard) | 144,000 against 70,100 (23 against 11) | 16,312 against 10,610 (3 against 2) |

   The Grey Ford turns to Gunwyn's favour, two to one. The northern and dark wars shrink to a few hosts a side.
   The realms of one division with a few thousand people still fail; their people are too few for any division.
2. **A higher conscription share.** The median realm reaches 1 at a share of 13.9% instead of limited conscription's 2.5%.
   149 realms still fail at that share.
   The great eastern realms could then raise between 6.2 million (Noris) and 13.7 million (Ostoroth) men, against the 80,000 to 100,000 each fields today.
3. **More people for the story's powerful realms.** Nine tier-a realms fail. The population each would need, as a multiple of today's:

   | Realm | Times today's people |
   | --- | ---: |
   | Magical Forest | 39 |
   | Umbravel | 12.9 |
   | Coldor | 11 |
   | Goldoroth | 10.2 |
   | Puvulan (Nazerun) | 7.5 |
   | Lerendor | 7.4 (715,740 to 5.3 million) |
   | Gala | 6.6 |
   | Worshipdom | 1.4 |
   | Mirolon | 1.1 |

   These are the owner's reviewed numbers (K116, answer 133).
4. **A smaller battalion.** The division counts and the populations stay; every sub-unit's manpower is scaled by 0.18, so an infantry battalion is about 180 men instead of 1,000.
   149 realms still fail.
   Way 1 for those 149 as well cuts 164 divisions among them.
   The realms of 1,000 to 3,000 people still fail, as noted above: they need more people, or no standing division at the start.

Way 2 and way 4 give the same ratios: both scale everything by the median.
They differ in game: way 2 gives the large realms millions of recruits, while way 4 leaves recruits as they are and makes armies small.

### Way 5: combined (the lead's balanced option)

- The battalion at a world scale of 0.2, so an infantry battalion is 200 men; 0.2 is the round figure near way 4's 0.18.
- The base levy share is raised to 5% (from limited conscription's 2.5%). At 5% and 0.2, the median realm reaches 1.82 before any trim.
- A population floor of 20,000 people: what one division of the median size (with 0.2 battalions) needs, kept up for a year at 5%.
  The 70 realms below it, among them Aenor Forest (1,500), Dountumm (1,200) and Hapos (2,600), keep no standing division at the start and fight with levies.
  Raising those levies by decision or event is a later design.
- Way 1's trim only for what still fails after that: 12 realms lose 35 divisions.
- **Realms still failing: 0.**

| Realm | Divisions (men) under way 5 | Ratio |
| --- | --- | ---: |
| Aenor | 36 (44,020) | 16.7 |
| Lerendor | 16 (21,140) | 1.35 |
| Eekedor | 7 (8,760) | 1.57 |
| Coldor | 14 (18,515), trimmed from 16 | 1.04 |
| Noris | 14 (17,380) | 102 |
| Gunwyn | 8 (10,680) | 12.9 |
| Ostoroth | 18 (20,560) | 191 |
| Aenor Forest, Dountumm, Hapos | no standing division (levies only) | none |

The four opening wars keep their shape. The men shrink with the battalions; the divisions stay nearly whole.

| War | Divisions before | Divisions after | Men after |
| --- | --- | --- | --- |
| Hearth-Iron | 19 against 23 | 18 against 22 | 20,767 against 27,318 |
| Grey Ford | 15 against 19 | 15 against 19 | 19,020 against 20,620 |
| Seven Wells | 15 against 19 | 15 against 19 | 17,800 against 22,440 |
| Runaways | 23 against 11 | 20 against 6 | 25,355 against 7,932 |

Melkgard's side of the Runaways loses the most: 5 of its 11 divisions.
Way 5 is the fifth bar of `dry_runs.png`.

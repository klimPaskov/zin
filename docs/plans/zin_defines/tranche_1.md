# Defines, first tranche: the numbers the player meets first

**Status:** accepted by the owner on 27 November 2026 (answer 229): "otherwise i agree with the changes", except supply grace, which he sent "Back to 3 days". 21 defines go in; supply grace stays at the base game's 72 hours. Written by the defines lane on 24 November 2026.
**Asked by the owner (24 November 2026):** "what did you set as the default commander capacity of divisions? Is it still 24? make it appropriate to our mod. And that goes with any these vanilla numbers."
**Answer:** it was still 24. This tranche makes it 12, and changes 20 other base-game numbers to fit Aoaz.

Source of truth: `tools/content/data/defines.json` (rows with `"tranche": 1`), built by the content builder into `common/defines/zin_defines.lua`.
The defines step has been run on its own and its test passes (`node --test tools/content/defines.test.mjs`); the file reaches the game with the next full build and apply after the owner's look.
No AI define (`NAI`, `NAITheatre`) is in this tranche: those wait for the long-run crash triage and a Linux run check.

## What Aoaz's armies look like (measured, 24 November 2026)

Measured from the mod's own files: `history/units/*` (orders of battle and templates), `common/units/*` (regiment widths and men), `common/characters/zin_realm_characters.txt` with the `recruit_character` lines of `history/countries/*`, and `history/states/*`.

| Measure | Value |
| --- | --- |
| Realms with land | 303, holding 2,598 states and 12,079 provinces |
| Hosts (divisions) per realm | median 2; a quarter field 5 or more; one in ten fields 10 or more |
| Largest armies | Puvaar 40, Aenor 36, Zol 30, then 23 (three realms) |
| Realms with at least 8 hosts | 41; at least 12: 25; at least 30: 3 |
| Host size | median 12 combat width and about 4,900 men (vanilla's 1936 infantry division is about 10,000 men and 18 wide) |
| Regiments per host | median 6 (4 to 8 for the middle half), 0 to 2 support companies |
| Generals per realm | 291 realms have one or two; 150 have a marshal; 81 have an admiral |
| Ships per realm | median 0; the largest navy is 20 ships |
| Elite companies | six kinds: rangers (men and elves), hill companies, sea soldiers, temple wardens, Shachihata's demons |

## The table

| Define | Base game | ZIN | Why |
| --- | --- | --- | --- |
| `NMilitary.CORPS_COMMANDER_DIVISIONS_CAP` | 24 | 12 | A host is about 5,000 men, half a 1936 division. Twelve hosts, about 60,000 men, is the largest field army of the age. Aenor's 36 hosts make three armies; a median realm's two hosts are one small army. |
| `NMilitary.FIELD_MARSHAL_DIVISIONS_CAP` | 24 | 12 | A marshal leading one army directly holds the same twelve hosts as a general. |
| `NMilitary.FIELD_MARSHAL_ARMIES_CAP` | 5 | 3 | A commander of the age directed at most three field armies by courier. The three largest realms field 30 to 40 hosts, three armies of twelve. |
| `NMilitary.DIVISION_SIZE_FOR_XP` | 8 | 6 | The median host has six regiments, so a full host counts six for experience, not eight. |
| `NMilitary.STRATEGIC_SPEED_INFRA_MAX` | 10 | 1.5 | No motor roads: off the High Roads, full infrastructure lets a column march at 6.5 km/h at most (base game 15). |
| `NMilitary.STRATEGIC_SPEED_RAIL_BASE` | 10 | 7 | High Roads carry marching columns, not trains: 7 km/h on the poorest road, still faster than any march off the roads. |
| `NMilitary.STRATEGIC_SPEED_RAIL_MAX` | 25 | 3 | The best High Road still moves men on foot and horse: 10 km/h at most, not the 35 of a train. |
| `NMilitary.PIERCING_THRESHOLDS` | { 1, 0.75, 0.5, 0 } | { 1, 0.75, 0.5, 0.25, 0 } | The warfare spec's five-step piercing table (section Implementation), never written until now. |
| `NMilitary.PIERCING_THRESHOLD_DAMAGE_VALUES` | { 1, 0.8, 0.65, 0.5 } | { 1, 0.8, 0.6, 0.35, 0.1 } | Same spec: arrows on plate still wound a little, but much less than on leather. |
| `NMilitary.ENEMY_AIR_SUPERIORITY_IMPACT` | -0.35 | -0.20 | Same spec: a few dragons in the sky are no 1940 air force. |
| `NMilitary.ENEMY_AIR_SUPERIORITY_SPEED_IMPACT` | -0.30 | -0.15 | Same spec: dragons slow a march less than bombers did. |
| `NMilitary.CASUALTY_COUNT_FOR_HISTORY_ENTRY` | 40,000 | 20,000 | The host's battle honour for losses scales with the host, which is half a 1936 division. |
| `NMilitary.BASE_NIGHT_ATTACK_PENALTY` | -50% | -75% | Close-order hosts need sight and there is no lighting but torches: armies of the age seldom fought by night. |
| `NMilitary.BASE_CAPTURE_EQUIPMENT_RATIO` | 0 | 5% | A won battle of the age took the loser's engines, wagons and banners. |
| `NCountry.SPECIAL_FORCES_CAP_MIN` | 24 | 4 | The median realm fields about twelve companies in all, so a floor of 24 elite companies bound no one. Four is a small realm's elite; large realms still get 5% of their companies. |
| `NCountry.REINFORCEMENT_MANPOWER_DELIVERY_SPEED` | 10 | 5 | Recruits march to the army on foot; no trains carry them. |
| `NCountry.REINFORCEMENT_EQUIPMENT_DELIVERY_SPEED` | 0.3 | 0.15 | Arms and remounts follow by wagon, at half the speed of rail. |
| `NDiplomacy.VOLUNTEERS_DIVISIONS_REQUIRED` | 30 | 8 | Only three realms field 30 hosts, so almost no one could send volunteers. At eight, the 41 strongest realms can, about one in seven. |
| `NNavy.BASE_NAVAL_INVASION_DIVISION_CAP` | 4 | 3 | The age landed 10,000 to 15,000 men at once (Louisbourg 1758, Quebec 1759): three hosts. |
| `NNavy.NAVAL_INVASION_PREPARE_DAYS` | 60 | 90 | Gathering sailing transports, boats and stores took a season, not two months. |
| `NProduction.MIN_POSSIBLE_TRAINING_MANPOWER` | 100,000 | 20,000 | A realm fields two to ten hosts, so 100,000 men in training at once never bound anyone. Any realm may train at least four hosts at once; larger armies train three quarters of their field strength as before. |

## The owner's calls (answer 229)

- **Supply grace** stays at the base game's 72 hours ("Back to 3 days").
- **The map's kilometres** (`NGame.MAP_SCALE_PIXEL_TO_KM`) stay 7.114 ("Keep 7.1 for now") until a later speed-and-range pass.
- **Combat width** is cut to suit hosts ("Cut to suit hosts"). It is not a define, so it goes in with tranche 2 ([tranche_2.md](tranche_2.md)): a plain is 48 wide, which takes four median hosts.

## Risks

- The army caps change how the AI groups its hosts into armies. zin-longrun found that the long run's crash (L8) came from Umbravel's AI templates and does not touch this path. If the lead puts the tranche in the next build, its historical run reports army grouping and fronts. Its first chunk ran without the tranche, so a clean comparison needs the free run or a fresh run.
- `BASE_CAPTURE_EQUIPMENT_RATIO` hands equipment between peoples. Where a people's equipment needs a technology the captor lacks, the base game still lets the captor use the captured stock; the lane will watch for this in the run.

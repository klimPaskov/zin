# Inventory of the base game's defines for Aoaz

**Status:** defines lane, 24 November 2026; updated 27 November 2026. Disposition: tranche 1 was accepted by the owner (answer 229) without supply grace. Tranches 2 and 3 are accepted (answers 241 and 242) and tranche 4 is built ([tranche_2.md](tranche_2.md), [tranche_3.md](tranche_3.md), [tranche_4.md](tranche_4.md)). Of the class (a) proposals below, six are in tranche 2, the Mediterranean list waits for the map lane, and the mastery target was dropped (see tranche 2). The class (b) rows are queued, each for the measurement or decision it names. AI defines are left unchanged; each change needs a resume test on Linux (zin-longrun found that the long-run crash L8 came from Umbravel's AI templates, not a define).

Every define of the installed 1.20.0.0 `common/defines/00_defines.lua` is in [inventory.tsv](inventory.tsv): 3,245 lines, each with its category, key, base value, class, ZIN value (in effect or proposed) and a one-line reason.
`python -B docs/plans/zin_defines/inventory.py` rewrites it from the installed game and `defines.json`, and fails loudly if a pick names a define the game lacks.
`00_graphics.lua` and `01_career_profile.lua` are presentation files and are not part of this inventory; the map-look lane owns ZIN's graphics defines.

| Class | Meaning | Count |
| --- | --- | --- |
| a | Must change for Aoaz: scale, era, army sizes, the 4A 1748 to 1800 span, no modern warfare | 65 (63 in the table through tranche 4, the hands-off tag written by the builder, and the Mediterranean list waiting) |
| b | Worth tuning, after the measurement or owner decision each row names | 9 (five went into tranche 3, one into tranche 4) |
| c | Leave at the base value | 2,165 |
| hold | AI define (`NAI`, `NAITheatre`, the faction AI): any change needs a resume test on Linux through zin-longrun (`defines.test.mjs` refuses an AI row without `linuxRun`) | 1,006 (980 in the AI categories, 26 named for the AI elsewhere) |

## How the classes were set

The measurements are in [tranche_1.md](tranche_1.md) and come from the mod's own orders of battle, templates, characters and states.
Each define was read with its comment in the installed file and, where the comment was unclear, with the offline wiki's Defines page (`hoi4_wiki/defines.md`, `defines_additions.md`).
Explicit picks were made for every define that names a size, a count, a distance, a duration, a population or a 1936 thing.
The rest fall into families with one reason each:
- inert for want of the thing: nuclear weapons, fuel, railway guns, carriers, submarines, radar, rockets and paratroops;
- interface and logging;
- experience curves;
- battle-plan internals;
- intelligence;
- governments in exile;
- market and trade;
- naval and air combat internals, relative to ZIN's own ship and beast stats;
- supply flow.
595 defines carry the general reason "relative balance value: no 1936 scale or era assumption found". They are ratios, factors and caps whose effect scales with Aoaz's own content.
The MCP reference routes (`hoi4.reference_search` and `hoi4.reference_read`) did not load in this session (the server's tool listing failed), so the installed file and the offline wiki pages were read directly.

## Class (a) proposed for tranche 2

| Define | Base game | Proposed | Why |
| --- | --- | --- | --- |
| `NResistance.RESISTANCE_POP_LOW_CUTOFF` | 10,000 | 2,000 | 43% of Aoaz states hold under 10,000 people (4% in the base game), so most of the map counts as empty and resists an occupier less. 2,000 keeps "low" for the quarter of states that are wilderness. |
| `NResistance.RESISTANCE_POP_VERY_LOW_CUTOFF` | 1,000 | 100 | 18.5% of Aoaz states hold under 1,000 (1.3% in the base game). 100 keeps the base game's share of about 4%. |
| `NDoctrines.BASE_MASTERY_GAIN_TARGET_MANPOWER` | 100,000 | 20,000 | Mastery grows with the men contributing up to this target. A median realm fields about 10,000 and Aenor 180,000, so almost every realm would earn doctrine mastery at a fraction of the intended rate. 20,000 is four hosts. |
| `NMilitary.WAR_SCORE_LOSSES_RATIO` | 0.5 | 1.0 | War score per 1,000 casualties. Hosts are half a 1936 division, so battles kill half as many men for the same result. |
| `NDiplomacy.VOLUNTEERS_PER_COUNTRY_ARMY` | 0.05 | 0.1 | Each host of the sender adds this to the volunteer limit. With armies a tenth of 1936 sizes, an eight-host realm could send none. |
| `NDiplomacy.VOLUNTEERS_TRANSFER_SPEED` | 14 days | 30 days | No trains or steamers: a host marches or sails a month to a foreign war. |
| `NSupply.RAILWAY_DISTANCE_FACTOR_FOR_REINFORCEMENT_SPEED` | 0.3 | 0.6 | Reinforcements travel the High Roads on foot and by wagon, not by train: twice the time per road distance. Goes with tranche 1's reinforcement speeds. |
| `NGeography.MEDITERRANEAN_SEA_REGIONS` | { 29, 68, 69, 168, 169, 202 } | the map lane's choice | It names six Earth sea regions, but in Aoaz those ids are land regions (Cold Lands, Vikland, North Lands). It should point at an enclosed Aoaz sea or be emptied. Its engine consumer is unknown (likely the naval AI), so it goes through zin-longrun's Linux run. |
| `NGame.HANDS_OFF_START_TAG` | "HAI" | Verde | Already written by the defines module (not a table row): HAI does not exist in Aoaz. |

## Class (b): worth tuning

| Define | Base game | Lean | What decides it |
| --- | --- | --- | --- |
| `NGame.MAP_SCALE_PIXEL_TO_KM` | 7.114 | keep | The owner. The lore is 3.3 km a pixel (answer 130). Changing it makes every move 2.16 times faster and every range 2.16 times longer, so it goes with a speed and range pass. |
| `NGame.GAME_SPEED_SECONDS` | { 2, 0.5, 0.2, 0.1, 0 } | | The owner's preference: the game runs 52 years, four times the base span. |
| `NMilitary.BASE_FORT_PENALTY` | -15% | -20% | Castles decided campaigns; goes with fort costs and siege stats (beyond_defines.md section 2). |
| `NMilitary.RIVER_CROSSING_PENALTY` | -30% | -40% | A war run: pontoon trains were few and slow. |
| `NMilitary.RIVER_CROSSING_PENALTY_LARGE` | -60% | -75% | Same. |
| `NMilitary.LAND_COMBAT_STR_DAMAGE_MODIFIER` | 0.060 | | A war run: battle tempo. |
| `NMilitary.LAND_COMBAT_ORG_DAMAGE_MODIFIER` | 0.053 | | A war run: morale broke faster than in 1936. |
| `NMilitary.COMBAT_STACKING_START` | 5 | | Terrain combat width (beyond_defines.md section 1). |
| `NMilitary.MAX_DIVISION_SUPPORT_HEIGHT` | 5 | 4 | The warfare spec: hosts carry 0 to 2 support companies. |
| `NNavy.NAVAL_TRANSFER_BASE_SPEED` | 6 | | Naval speeds and the map scale. |
| `NProduction.MAX_CIV_FACTORIES_PER_LINE` | 15 | 10 | The economy spec: only Aenor and a few realms reach 15 workshops per project. |
| `NOperatives.AGENCY_CREATION_FACTORIES` | 5 | 3 | The intelligence lane: the median realm has four workshops. |
| `NSupply.AVAILABLE_MANPOWER_STATE_SUPPLY` | 0.18 | | A war run. Armies foraged, but Aoaz states hold a fiftieth of base-game populations. |
| `NSupply.SUPPLY_HUB_FULL_MOTORIZATION_TRUCK_COST` | 60 | | The supply pass, against the wagon equipment's cost. |
| `NCountry.FEMALE_UNIT_LEADER_BASE_CHANCE` | 0.5 per ideology | | The peoples' spec: a lore question, not a number to guess. |

## Class (c) choices worth noting

- **The designer grid (`MAX_DIVISION_BRIGADE_WIDTH` and `HEIGHT`)** stays 5 by 5. It feeds the AI's 25-position build order, and Aoaz hosts use three columns anyway.
- **`MAJOR_MIN_FACTORIES`** stays 35: the ninth-largest Aoaz realm has 38 workshops.
- **`FOCUS_POINT_DAYS`** stays 7: ZIN's focuses cost 5 or 10 (35 or 70 days), and the trees were sized against that over 52 years.
- **`STATE_VALUE_MANPOWER_FACTOR`** stays. Aoaz populations are far more uneven than the base game's (10 people to 21 million a state), so small states rightly cost little in peace deals and the largest match the base game.
- **`GARRISON_ORDER_ARMY_CAP_FACTOR`** stays 3. A garrison army holds 36 hosts, a realm's whole garrison.

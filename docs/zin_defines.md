# ZIN defines: the base game's numbers made Aoaz's

**Status:** tranche 1 was accepted by the owner (answer 229, 27 November 2026) without supply grace. Tranches 2 (battle frontages and six defines) and 3 (forts, rivers, support companies, building sites) were accepted (answers 241 and 242). Tranche 4 (eyries, wings, spies, contracts) is built. All wait for the next apply. Nothing in this page has been seen in a running game yet: the values are checked by the builder's tests and taken from measurements of the mod's own content.
The design spec is [05_defines_and_rules.md](specs/00_foundation/05_defines_and_rules.md). The lane's working pages are in [plans/zin_defines/](plans/zin_defines/): the tranche table, the full inventory and the numbers outside the defines.

## What it does

The engine reads its constants (defines) from `common/defines/00_defines.lua`, written for 1936 to 1949.
ZIN overrides the ones that assume that world: the calendar, nuclear weapons, tension, and now the size and pace of armies.
Some examples of what changes:
- A general leads at most 12 hosts, not 24, because an Aoaz host is about 5,000 men.
- Armies redeploy along the High Roads at marching speed, not train speed.
- Volunteers, landings and reinforcements follow the age's scale.

## How it works, step by step

1. **The table.** `tools/content/data/defines.json` holds one row per define. Each row records:
   - the category and key;
   - the ZIN value: a number, a string, a list (written as a Lua table) or a calendar symbol such as `$START_DATE`;
   - the base game's value as the installed game holds it;
   - the owning spec, the vanilla-removal stage from which it applies (`fromStage`), and for the defines lane, its tranche;
   - a one-line reason.
2. **The build.** The content builder's defines step (`tools/content/modules/defines.mjs`, `buildDefines`) takes the rows in effect at the current stage. For one key, the row with the highest `fromStage` not above the stage wins. It writes them to `common/defines/zin_defines.lua` as `NDefines.<category>.<key> = <value> -- <reason>`, and adds `NGame.HANDS_OFF_START_TAG` as Verde's tag, resolved by name.
3. **The checks.** The build refuses a row whose category or key the installed game lacks, because the engine would silently ignore it. `tools/content/defines.test.mjs` adds checks that need no full build:
   - every recorded base value still matches the installed file, so a game update that moves a value is noticed;
   - every row has an owner and a one-line reason, and a list define stays a list;
   - no key repeats within one stage;
   - no AI define is added without a recorded Linux run (`linuxRun`);
   - tranche 1 keeps its sizes consistent;
   - the built file writes numbers, strings and Lua tables with no trailing comma.
4. **The inventory.** `docs/plans/zin_defines/inventory.py` classifies all 3,245 base defines and writes `inventory.tsv`:
   - (a) must change for Aoaz;
   - (b) worth tuning;
   - (c) leave;
   - hold: an AI define.

## The values and where they come from

The tranche-1 table with base value, ZIN value and reason is [plans/zin_defines/tranche_1.md](plans/zin_defines/tranche_1.md). The measurements behind it were taken on 24 November 2026:
- Hosts per realm: median 2, 90th percentile 10, largest 40.
- Host size: median 12 wide, about 4,900 men, 6 regiments.
- Leaders: one or two generals per realm.
- Populations: a median state holds about 17,000 people.

Tranche 1 changes these defines:
- `NMilitary`:
  - `CORPS_COMMANDER_DIVISIONS_CAP` 12
  - `FIELD_MARSHAL_DIVISIONS_CAP` 12
  - `FIELD_MARSHAL_ARMIES_CAP` 3
  - `DIVISION_SIZE_FOR_XP` 6
  - the three strategic-redeployment speeds
  - the warfare spec's piercing table and air-superiority impacts
  - `CASUALTY_COUNT_FOR_HISTORY_ENTRY` 20,000
  - `BASE_NIGHT_ATTACK_PENALTY` -0.75
  - `BASE_CAPTURE_EQUIPMENT_RATIO` 0.05
- `NCountry`: `SPECIAL_FORCES_CAP_MIN` 4 and the two reinforcement delivery speeds, halved.
- `NDiplomacy`: `VOLUNTEERS_DIVISIONS_REQUIRED` 8.
- `NNavy`: `BASE_NAVAL_INVASION_DIVISION_CAP` 3 and `NAVAL_INVASION_PREPARE_DAYS` 90.
- `NProduction`: `MIN_POSSIBLE_TRAINING_MANPOWER` 20,000.

## How it interacts with other systems

- **AI.** No AI define (`NAI`, `NAITheatre`, the faction AI) has changed. The long run's crash in the AI theatre update (fault L8, `docs/plans/longrun/faults.md`) came from Umbravel's AI template entries, not from a define: 1.20's four changed AI defines set back to 1.19 crashed the same way. An AI change counts as done only after a resume test on Linux through zin-longrun, recorded in the row's `linuxRun`. The army caps are not AI defines and do not touch that crash path, which picks among template entries, not armies. zin-longrun's next historical run reports army grouping and fronts if the lead includes tranche 1 in its build. The run's first chunk (to 4A 1748.8) ran without the tranche, so a clean comparison needs the free run or a fresh run.
- **High Roads.** The engine's railways are Aoaz's High Roads (owner decision K100): their graphics are replaced and their supply rules kept. The strategic-redeployment defines make movement along them a forced march rather than a train ride.
- **Warfare spec.** The piercing table and the air-superiority impacts were specified there and are now written. Sub-unit and equipment stats remain the warfare spec's.
- **Economy spec.** Its energy, licence and AI construction rows sit in the same table. The training-manpower floor and the reinforcement speeds go with its conscription laws.
- **Calendar and tension.** The start and end dates and the tension rows are the foundation spec's and unchanged.

## Battle frontage

The terrain file's land frontages are cut to suit Aoaz hosts (tranche 2). `tools/content/data/terrain_widths.json` holds each land terrain's front and flank width with its base values, for example plains 48 and 24 against the base 70 and 35. The warfare module's terrain step (`writeTerrain`) passes the installed file through `modules/terrain_widths.mjs`, which rewrites only those 16 numbers. The step refuses the file if a base value moved or a terrain is missing.

## Fort costs

`tools/content/data/building_costs.json` holds the building fields ZIN changes, with their base values: the land fort's `base_cost` and `per_level_extra_cost`, both doubled to 1,000 (tranche 3). The vanilla-removal step passes the installed buildings file through `modules/building_costs.mjs` before it trims the removed special projects. The step refuses the file if a base value moved or a field is missing.

## Icons and interface

The defines add no icon, sprite or localisation key.

## Future plans and suggestions

- **Tranche 2** (class (a), proposed in [inventory.md](plans/zin_defines/inventory.md)):
  - the resistance population cutoffs (2,000 and 100);
  - doctrine mastery's manpower target (20,000);
  - war score per casualty (1.0);
  - the volunteer limit and transfer time;
  - reinforcement time along the High Roads;
  - the base game's Mediterranean sea-region list, which names land regions in Aoaz.
- **Class (b)** waits on a war run or a decision:
  - forts against siege engines;
  - river crossings;
  - battle tempo;
  - foraging supply;
  - the owner's map-scale and game-speed choices.
- **Beyond the defines** ([beyond_defines.md](plans/zin_defines/beyond_defines.md)): terrain combat width scaled to Aoaz hosts is the largest single fix. Fort costs, winter weather, combat tactics and the static modifiers follow.
- A deeper step would let peoples differ through the defines' modifiers rather than the defines themselves. The define sets the age's baseline, and each people's ideas and traits move off it: elves march faster on roads, the dead need no supply grace.

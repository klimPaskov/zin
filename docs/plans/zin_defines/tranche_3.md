# Defines, tranche 3: forts, rivers, support companies and building sites

**Status:** accepted by the owner on 27 November 2026 (answer 242: "Yes"); built and tested on the generator side, waiting for the next apply. Nothing here has been seen in a running game yet.
**Basis:** owner answer 229 (the lane continues through the base game's numbers the same way). The lead asked on 27 November 2026 for direct edits to the economy and warfare steps, with small changes, recorded base values, reasons and tests.

Sources of truth:
- `tools/content/data/defines.json`: the rows with `"tranche": 3`.
- `tools/content/data/building_costs.json`: fort costs, written into `common/buildings/00_buildings.txt` by the vanilla-removal step (`buildTrimmedEngineFiles`) through `tools/content/modules/building_costs.mjs`.

Tests: `node --test tools/content/defines.test.mjs` (10 pass). They check that only the two fort cost lines of the installed buildings file change, that a moved base value fails, that the siege units' fort attack still answers the stronger forts, and that no AI template needs a fifth support slot. `vanilla.test.mjs`, which compares the staged buildings file with the installed one, now expects the fort costs; it runs on a staged build.

## Forts against siege engines

| Number | Base game | ZIN | Why |
| --- | --- | --- | --- |
| `NMilitary.BASE_FORT_PENALTY` | -15% attack a fort level | -20% | Castles and walled towns decided campaigns of the age: each level of walls costs an attacker a fifth of his attack. |
| Land fort `base_cost` | 500 | 1,000 | A land fort is stone walls and towers, not a 1936 field work: each level costs twice the base game. |
| Land fort `per_level_extra_cost` | 500 | 1,000 | Same: deep walls cost twice as much to raise. |

The counter already exists: the warfare spec's siege sub-units carry a large fort attack. It is +40% for catapults, +80% for trebuchets, +100% for bombards, +30% for bombard support companies and +50% for giant hurlers. Base-game engineers carry +10% to +25%.
A host with engines takes a castle that a host without them cannot, so no siege number changes.
Coastal forts keep their base cost.

## Rivers

| Define | Base game | ZIN | Why |
| --- | --- | --- | --- |
| `NMilitary.RIVER_CROSSING_PENALTY` | -30% | -40% | Pontoon trains were few and slow: a river held an army more than in 1936. |
| `NMilitary.RIVER_CROSSING_PENALTY_LARGE` | -60% | -75% | A great river crossed against a defender was a desperate venture without bridges. |

The sappers' river bonuses (warfare spec) offset part of it, as engineers do in the base game.

## Support companies and building sites

| Define | Base game | ZIN | Why |
| --- | --- | --- | --- |
| `NMilitary.MAX_DIVISION_SUPPORT_HEIGHT` | 5 | 4 | Hosts carry at most three support companies (scouts, sappers, engines) in the history and AI templates. Four slots leave room for one more choice, not five. |
| `NProduction.MAX_CIV_FACTORIES_PER_LINE` | 15 | 10 | A building site of the age took the labour of fewer workshops: ten per project. Only Aenor (116 workshops) and a few realms have more than fifteen at all. Aenor can still run eleven projects at once. |

## Not in this tranche

- **Winter weather** lives in each strategic region's weather periods, which the map step writes. The world-build lane is rebuilding the map now; the winter check goes to it with the sea-region question.
- **The Mediterranean list** (`NGeography.MEDITERRANEAN_SEA_REGIONS`) is waiting for the world-build lane's choice of an enclosed Aoaz sea, asked on 27 November 2026.
- **Battle tempo** (`LAND_COMBAT_STR_DAMAGE_MODIFIER`, `LAND_COMBAT_ORG_DAMAGE_MODIFIER`) and **foraging supply** (`AVAILABLE_MANPOWER_STATE_SUPPLY`) wait for a war run's numbers.

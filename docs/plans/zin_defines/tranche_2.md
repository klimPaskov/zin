# Defines, tranche 2: battle frontage and the remaining scale defines

**Status:** accepted by the owner on 27 November 2026 (answer 241: "Yes"); built and tested on the generator side, waiting for the next apply. Nothing here has been seen in a running game yet.
**Basis:** owner answer 229 (27 November 2026): tranche 1 accepted except supply grace; map scale kept at 7.114; combat width "Cut to suit hosts"; the lane continues through the base game's numbers the same way.

Sources of truth:
- `tools/content/data/terrain_widths.json`: the frontages, written into `common/terrain/00_terrain.txt` by the warfare module's terrain step through `tools/content/modules/terrain_widths.mjs`;
- `tools/content/data/defines.json`: the rows with `"tranche": 2`.

Tests: `node --test tools/content/defines.test.mjs`, 8 pass. They check that exactly the 16 land width lines of the installed terrain file change, and that a moved base value fails the build. The warfare module's naval-terrain test still passes.

## Battle frontage (terrain combat width)

Aoaz hosts are a median 12 wide; the middle half are 8 to 16, and the widest 20.
The base game's plain is 70 wide, so about six Aoaz hosts fought side by side, where the base game fits three or four 1936 divisions.
Every land frontage is cut to about 0.69 of the base value, and the flanks stay half the front.
A plain now takes four median hosts, or three of the wider ones.

| Terrain | Base front / flank | ZIN front / flank | Median hosts in front |
| --- | --- | --- | --- |
| Plains | 70 / 35 | 48 / 24 | 4 |
| Desert | 70 / 35 | 48 / 24 | 4 |
| Hills | 70 / 35 | 48 / 24 | 4 |
| Forest | 60 / 30 | 40 / 20 | 3 |
| Jungle | 60 / 30 | 40 / 20 | 3 |
| Mountain | 50 / 25 | 34 / 17 | 3 (2 wide ones) |
| Marsh | 50 / 25 | 34 / 17 | 3 (2 wide ones) |
| Urban | 80 / 40 | 56 / 28 | 4 or 5 |

Two things go with the change:
- A host's width now matters: four 12-wide hosts fill a plain, and a 20-wide host takes nearly half of it.
- `NMilitary.COMBAT_STACKING_START` (5 hosts) stays. Stacking penalties begin just past a full plain, as in the base game.

The scripted border wars that name their own width keep it: Umbravel's clash at 40, and the Cold Lands march.

## Defines

| Define | Base game | ZIN | Why |
| --- | --- | --- | --- |
| `NResistance.RESISTANCE_POP_LOW_CUTOFF` | 10,000 | 2,000 | Low population damps resistance against an occupier. 43% of Aoaz states hold under 10,000 people (4% in the base game), so most of the map counted as near-empty. At 2,000 it marks the quarter of states that are wilderness. |
| `NResistance.RESISTANCE_POP_VERY_LOW_CUTOFF` | 1,000 | 100 | 18.5% of Aoaz states hold under 1,000 (1.3% in the base game). At 100 the same share of nearly empty land remains, about 4%. |
| `NMilitary.WAR_SCORE_LOSSES_RATIO` | 0.5 | 1.0 | War score per 1,000 casualties. Hosts are half a 1936 division, so a battle of the same weight kills half as many men. |
| `NDiplomacy.VOLUNTEERS_PER_COUNTRY_ARMY` | 0.05 | 0.1 | Each host of the sender adds this to its volunteer limit. Aoaz armies are about a tenth of 1936 sizes, so an eight-host realm adds 0.8 instead of 0.4. |
| `NDiplomacy.VOLUNTEERS_TRANSFER_SPEED` | 14 days | 30 days | No trains or steamers: volunteers march or sail a month to a foreign war. |
| `NSupply.RAILWAY_DISTANCE_FACTOR_FOR_REINFORCEMENT_SPEED` | 0.3 | 0.6 | Reinforcements travel the High Roads on foot and by wagon, not by train: twice the time per road distance. Goes with tranche 1's halved delivery speeds. |

## Changed since the tranche-1 proposals

- **Supply grace** is out: it stays at the base game's 72 hours (answer 229).
- **Doctrine mastery's manpower target** (`NDoctrines.BASE_MASTERY_GAIN_TARGET_MANPOWER`) is dropped from the proposals, and the earlier reason was wrong. Below the target, mastery simply grows with the men in the field; the target only adds diminishing returns above it. ZIN's doctrine tracks already set their own multipliers (×0.7 to ×25, warfare spec), so a lower target would only slow the largest realms.
- **The Mediterranean list** (`NGeography.MEDITERRANEAN_SEA_REGIONS`) waits. It still names Earth sea-region ids, which are land regions in Aoaz. Its engine consumer is unknown, and an empty list may be unsafe, so it needs the map lane's choice of an enclosed sea and a Linux run.

## Next

Tranche 3 is planned from `beyond_defines.md`:
- forts against siege engines (a building cost, `BASE_FORT_PENALTY` and the siege units' fort attack);
- the river-crossing penalties;
- the support-company limit (`MAX_DIVISION_SUPPORT_HEIGHT` 4);
- the per-project workshop cap (`MAX_CIV_FACTORIES_PER_LINE` 10);
- winter weather.

The economy and warfare lanes own those files, and the battle-tempo rows need a war run first.

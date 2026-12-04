# Defines, tranche 4: the sweep of economy, diplomacy, intelligence, air and naval defines

**Status:** accepted by the owner on 28 November 2026 (answer 320: "Approve"). Applied with the integration build of d320a1e38 (apply commit 07cd1de1e). Nothing here has been seen in a running game yet. The four rows waiting for the hist-2 run below are in that applied build too, because their commit (98dcb5182) is an ancestor of d320a1e38. Their sign-off still waits for hist-2's evidence.
**Basis:** owner answers 229, 241 and 242 (continue through the base game's numbers the same way). The lead asked on 27 November 2026 for a sweep of the economy, diplomacy, intelligence, air and naval defines.

Source of truth: `tools/content/data/defines.json`, rows with `"tranche": 4`.
Tests: `node --test tools/content/defines.test.mjs` passes 12 of 12. It checks:
- an eyrie level houses whole griffin wings and at least ten dragon flights;
- the median realm can found a house of spies;
- one purchase contract and one building project share the same workshop cap.

The AI guard is now wider: any define named for the AI, in any category, needs a recorded Linux run, not only the `NAI` category.

## How the sweep was done

Every define of those categories that names a count, a size, a duration, a population, workshops, manpower, ships or planes was read with its comment. Its value was set against Aoaz's own content:
- **Workshops:** the median realm has 4 and Aenor 116.
- **Fleets:** the median realm has 0 ships, and the largest navy has 20.
- **Ships:** hull speeds are 12 to 21 and ranges 670 to 2,700, close to the base game's neutral points for naval dominance (20 and 2,000).
- **Air:** griffin wings of 20 and dragon flights of 3 (warfare spec); no realm starts with fliers.

Most of these defines are ratios that scale with Aoaz's own numbers and stay at the base value. The inventory ([inventory.md](inventory.md), [inventory.tsv](inventory.tsv)) gives each one its reason.

## The changes

| Define | Base game | ZIN | Why |
| --- | --- | --- | --- |
| `NOperatives.AGENCY_CREATION_FACTORIES` | 5 | 3 | Founding a house of spies takes the labour of three workshops. The median realm has four, and five was more than it owned. |
| `NMarket.MAX_CIV_FACTORIES_PER_CONTRACT` | 15 | 10 | Paying one purchase contract takes at most ten workshops, the same as one building project (tranche 3). |
| `NBuildings.AIRBASE_CAPACITY_MULT` | 200 | 40 | An eyrie level houses 40 beasts, two griffin wings of 20 or a dozen dragon flights of 3, not 200 aircraft. |
| `NAir.AIR_WING_AVERAGE_SIZE` | 100 | 20 | The engine sizes air volunteers by an average wing. Aoaz wings are 20 griffins or 3 dragons. |
| `NAir.ACE_WING_SIZE` | 100 | 20 | Ace bonuses are set for a wing of this size. A griffin wing gets the normal bonus, and a dragon flight the largest (the engine's cap, twice). |

## In the table, waiting for the hist-2 Linux run (AI behaviour)

These change what the AI does, or reach engine code of unknown use, so they go through a Linux run before they count. The lead routed them into the build that hist-2 starts on (27 November 2026). They are in the table with `linuxRunPending`, which `defines.test.mjs` lists, and each becomes `linuxRun` (chunk, repository head, game build) when zin-longrun reports. zin-longrun asked not to lay them over the run that identifies crash L8. zin-longrun reports any crash or new error lines, which realms found agencies and when, and manpower given between allies at war, at each hist-2 chunk boundary.

| Define | Base game | Proposed | Why |
| --- | --- | --- | --- |
| `NOperatives.AGENCY_AI_BASE_NUM_FACTORIES` | 25 | 12 | The AI founds and upgrades its house of spies from this many workshops. Only 35 of 303 Aoaz realms start with 25; 74 have 12. |
| `NOperatives.AGENCY_AI_PER_UPGRADE_FACTORIES` | 6 | 3 | The workshops the AI wants for each further upgrade, halved with the base. |
| `NResistance.FOREIGN_MANPOWER_MIN_THRESHOLD` | 5,000 | 1,000 | The least manpower the AI gives an ally at once. Most Aoaz realms have a few thousand men to spare in all, so at 5,000 the AI never gives. |
| `NGeography.MEDITERRANEAN_SEA_REGIONS` | { 29, 68, 69, 168, 169, 202 } | { 690, 692 } | The base list names Earth's Mediterranean, and in Aoaz those ids are land regions. The world-build lane chose the Gulf of Minnolomak (Western 690 and Eastern 692, 82% bounded by land) as Aoaz's enclosed inner sea; the Western Gulf of Darkness (754) could be added. Sea region ids stay stable through the map rebuild. The engine consumer is undocumented, so it is held with the AI rows. |

## Left as they are, with the reason

- **Naval dominance and combat.** The neutral range and speed match Aoaz hulls, and the rest are ratios of ship stats.
- **Production lines for armouries and docks** (`MAX_MIL_FACTORIES_PER_LINE` 150, `DEFAULT_MAX_NAV_FACTORIES_PER_LINE` 10). No realm has more than 20 armouries or 8 docks, so the caps never bind.
- **Production efficiency** (start 10%, cap 50%). A workshop learning its trade fits the age as well as a factory line.
- **Lend-lease opinion** (`MAX_REMEMBERED_LEASED_IC` 1,000). The great powers' output matches the base game's. Aoaz has 2,319 workshops and 549 armouries in all, more than the base game's world, so the scale holds.
- **Peace deals, guarantees, embargoes and non-aggression pacts.** These are political-power costs and durations in days, which are the same currencies in Aoaz.
- **The capital's supply** (5 plus 0.3 a workshop and 0.6 an armoury). A median realm's capital gives about 7 supply against about 1 needed by its two hosts, and Aenor's about 47 against about 15.
- **Intelligence estimates** (`NIntel`). They are fractions of known values and carry no scale.

## Noticed in passing, for the lead

323 states start with `air_base = 2` in `history/states`. The warfare spec says no state starts with an eyrie and the state pass removes the vanilla levels. With this tranche those levels hold 80 beasts each. The state pass owns the fix. Sent to the world-build lane, which writes the states, on 27 November 2026. It confirmed the 323 (they come from the map generator's original state files), drops every air_base line in its history/states write, and adds a check that fails if any state starts with one.

## Still waiting

- **The Mediterranean list:** chosen ({ 690, 692 }, above), in the table, waiting for the hist-2 run.
- **Winter weather:** waiting for the world-build lane too.
- **Battle tempo and foraging supply:** waiting for a war run's numbers.

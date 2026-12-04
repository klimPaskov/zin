# Nurioth (Salamander Folk): the Vents and the Warming

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/nurioth.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_nurioth` (heat, cinder cloth, vent-holds) keeps the realm's own heat; this system is the warming of the land beyond it.
**Realms:** 5: Nurathis and Nuurkhaar (East Lands), Ashnuur (South Lands), Hailasang (Lands of the Sun), Rongayaso (Islands of the South).

## The system in a sentence

Where salamanders settle the ground stays **warm**: they kindle **new vents** in hot and broken land no one else can live on, walk the lava paths no army can, and sell cinder-cloth to every realm that fights in fire.

## What the realm manages

- **Warmth** (state value `zin_pp_nurioth_warmth`, 0 to 100) on own and neighbouring volcanic, desert and mountain states: warm land feeds the salamanders and burns the feet of others (attrition for non-salamander divisions above 60).
- **Cinder-cloth** (`zin_pp_nurioth_cloth`, a store shared with the tree's bolts where the tree is loaded).

## How it acts

Category **The Vents** (`zin_pp_nurioth`): **Kindle a Vent** (state target: a neighbouring hot or broken state: warmth +25); **Walk the Lava Path** (at war: divisions in warm states move faster for 30 days); **Settle the Ash** (a wild warm state: `zin_pp_settle_wild`); **The Ground Wakes** (a foreign state at warmth 90: the owner's buildings crack (damaged), and the owner may cede a land too hot to keep, or keep it burning); **Sell Cinder-Cloth** (target: a realm at war: a timed bonus against heat and fire, silver back).

Missions: **The Vent Chokes** (a cold season or a magic chills a vent: 90 days to rekindle or lose its warmth).

**Grows by** vents kindled into hot wastes (settlement and cession), land too hot for others. **Quarrels by** warmth that cracks the neighbours' walls, cloth withheld. **The age:** slow; the Last Crowns raise the price of cloth; Fifth Age (proposed) **the Ash Wastes Peopled**: the burned lands of the great war are warm enough for the salamanders' settling. **AI:** kindles into empty hot land first. **Hooks:** `zin_pp_nurioth_warmth_state`, `zin_pp_nurioth_vent_open`. **Interface:** the warm states. Sigil: a salamander coiled in a vent (asset request). **Features:** state values with attrition, `damage_building`, settlement, sold timed bonuses.

**Numbers (proposed):** kindle +25; attrition above 60 (+5% attrition for others); the ground wakes at 90.

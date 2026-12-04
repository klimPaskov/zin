# Chorwyn (Wild Revellers): the Revel That Spreads

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/chorwyn.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_chorwyn` (the Revel and the Hills) keeps the year in cups; this system is the revel's pull on the villages around.
**Realms:** 3: Verdahil (Middle Lands), Tarwe-Ligh (West Lands), Laisura (Lands of the Sun).

## The system in a sentence

The goat-legged folk dance through the summer and raid through the autumn, and **a village that joins the revel is spared**: the revel's pull draws the neighbours' villages in, until a whole valley would rather dance than pay its lord.

## What the realm manages

- **Revel** (state value `zin_pp_chorwyn_revel`, 0 to 100) on neighbouring states: how far their villages have joined.
- **Fugitives sheltered** (`zin_pp_chorwyn_fled`): those who fled into the woods.

## How it acts

Category **The Revel** (`zin_pp_chorwyn`): in summer **Pipe Across the Hills** (state target: revel +20 in a neighbour state; its owner's stability falls there); in autumn **Ride for the Vintage** (state target: a raid on a state with revel below 30: those who would not dance pay in wine and arms); **Shelter the Fleeing** (whenever a neighbour capitulates or represses: fugitives come: manpower and a character); **The Valley Joins** (revel 90: the state's villages refuse their lord: resistance to full; if the lord's garrison fails the state comes to the revellers, or the lord cedes a land that will not obey).

Missions: **The Lord's Men in the Woods** (a neighbour sends troops to stop the revel: 60 days to hide or fight).

**Grows by** valleys joining (risings and cessions), fugitives' manpower. **Quarrels by** vintage raids, the lord's men. **The age:** seasonal; the Last Crowns send fugitives; Fifth Age (proposed) **the Long Revel**, a free hill-country. **AI:** pipes into the weakest-held neighbour, raids those who refuse. **Hooks:** `zin_pp_chorwyn_revel_state`, `zin_pp_chorwyn_vintage_open`. **Interface:** revel states. Sigil: a pipe and a wine-cup crossed under a goat-hoof (asset request). **Features:** seasonal decisions, spreading state values, risings through resistance, raids.

**Numbers (proposed):** pipe +20; join at 90.

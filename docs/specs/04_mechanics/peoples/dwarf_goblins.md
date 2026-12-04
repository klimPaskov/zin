# Dwarf Goblins: Slag and Salvage

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/dwarf_goblins.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 3: Mustnom in the North Lands near Lerendor, Orewele in the Cold Lands, Medek in the Magical Lands.

## Lore basis

- **Established:** dwarf goblins are a people of their own, neither dwarves nor goblins, in the hills of the North Lands near Lerendor.
- **Proposed:** the salvage, the squatting and every number.

## The system in a sentence

Dwarf goblins live on what others dig and leave: they **squat** in spent mines and abandoned holds, **salvage** the slag and the gear left behind, and trade with dwarves and goblins alike while both curse them.

## What the realm manages

- **Salvage** (`zin_pp_dgob_salvage`, a store): gear and ore pulled from slag.
- **Squats** (state flag `zin_pp_dgob_squat`): mines and holds of others the realm's folk live in.

## How it acts

Category **Slag and Salvage** (`zin_pp_dgob`): **Squat a Spent Mine** (state target: a neighbouring hill or mountain state whose dwarven delving fell, or that a war emptied: the folk move in, a squat; the owner learns and may evict, tolerate for rent, or sell it); **Pick the Slag** (squat states: salvage +20, ore for the realm); **Sell the Salvage** (target: any realm at war: arms for silver); **Claim the Squat** (a squat of five years: a claim and `zin_pp_cede_offer`; refused, the squatters rise: resistance against the owner there); **Pick a Battlefield** (after a battle in a neighbour's state: salvage +30 and captured equipment).

Missions: **Evicted** (an owner moves to evict a squat, 60 days: pay rent, fight a border war over it, or leave).

**Grows by** squats turned to claims and cessions, settling spent wild ranges. **Quarrels by** evictions, rent, the dwarves' ledger (a squat in a dwarven hold is a wrong in the dwarves' ledger). **The age:** squats; the Last Crowns' battlefields are rich picking; Fifth Age (proposed) **the Slag-Towns**: squats of ten years become towns (state cores). **AI:** squats where the owner is weak or at war. **Hooks:** `zin_pp_dgob_squat_open`, `zin_pp_dgob_add_salvage`. **Interface:** squats and salvage. Sigil: a goblin hand holding a dwarf's broken pick (asset request). **Features:** foreign state flags, eviction border wars, captured equipment, resistance, claims.

**Numbers (proposed):** a squat gives +2 resource of the mine's kind; claim after 5 years; salvage 20 a pick, sold 100 arms for 30 political power.

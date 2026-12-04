# Rundhrem (Deep-Moles): the Under-Roads

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/rundhrem.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_rundhrem` (Under the Hill) keeps the galleries; this system is the under-road network and its trade.
**Realms:** 3: Nimdol (North Lands), Dountumm (Cold Lands), Tumm-Melk (West Lands).

## The system in a sentence

The moles dig the **deepest under-roads** in Aoaz, beneath the dwarves' halls and the goblins' warrens, and **sell passage** along them to both; a realm on their road can be reached from below by anyone the moles let through.

## What the realm manages

- **Under-road** (state value `zin_pp_rundhrem_road`, 0 to 100) on own and foreign states: the network's reach.
- **Passage sold** (a tie `zin_pp_rundhrem_passage` on realms that buy it).

## How it acts

Category **The Under-Roads** (`zin_pp_rundhrem`): **Dig a Gallery** (state target: road +20 under any state within two of the network); **Sell Passage** (target: a realm that wants to reach a state on the road: its divisions may move along it (a timed spirit of movement and a supply route), the moles get ore and silver); **Spring a Collapse** (state target on the road: the owner's buildings and forts there are damaged, an enemy army there loses organisation); **Surface** (state target at road 80: a border war from below for the moles' own claim); **Trade Ore** (target: any realm with a light they can bear: ore for silver).

Missions: **Tunnel Wars** (goblin warrens or dwarven delving cross the road: 90 days to share the depth or fight).

**Grows by** surfacing (border wars), wild deep land settled, passage that becomes tribute. **Quarrels by** collapses, tunnel wars with goblins and dwarves. **The age:** digging; the Last Crowns: armies pay for passage; Fifth Age (proposed) **the Deep Way**, a road from range to range. **AI:** digs toward rich neighbours, sells to the highest bidder. **Hooks:** `zin_pp_rundhrem_road_state`, `zin_pp_rundhrem_passage_open`. **Interface:** the road and its buyers. Sigil: a clawed hand in a tunnel (asset request). **Features:** foreign state values, sold movement, `damage_building`, border wars from below, trade.

**Numbers (proposed):** gallery +20; surface at 80; collapse -1 fort level.

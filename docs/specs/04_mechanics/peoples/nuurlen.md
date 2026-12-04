# Nuurlen (Moth-Folk): the Silk Season and the Closed Roads

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/nuurlen.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_nuurlen` (the Loom and Lamp Book: silk and lamps) keeps the silk; this system is the swarms' hold on the forest roads and the silk's trade.
**Realms:** 2: Nurolena (East Lands), Ngiruwa (Islands of the South).

## The system in a sentence

In the **silk season** the moth swarms close the forest roads, and caravans wait or pay; the red silk that does not fade is bought by every court, and a court that wants it more than it can pay gives the moth-folk **new forest** for their moths.

## What the realm manages

- **Silk-forest** (state value `zin_pp_nuurlen_silk`, 0 to 100) on forest states, own and neighbouring: the moths' reach.
- **Silk-buyers** (a tie `zin_pp_nuurlen_buyer`).

## How it acts

Category **The Silk Season** (`zin_pp_nuurlen`): **Close the Forest Roads** (silk season: every realm's divisions and caravans moving through the realm's silk-forest suffer speed and supply maluses unless they paid); **Sell the Red Silk** (target: any court: silver, opinion; buyer +15); **Ask for Moth-Forest** (buyer 60+: the court grants a forest state for the moths: `zin_pp_cede_offer`); **Loose the Swarm** (at war: the wing-dust blinds: enemy organisation and recon down in silk-forest states for 60 days); **Herd Outward** (state target: a neighbouring forest: silk +20).

Missions: **The Lamps Burn the Grove** (from the tree's lamps past 80: 60 days to calm them or a silk-forest burns).

**Grows by** moth-forest granted (cessions), herding outward. **Quarrels by** closed roads, the swarm. **The age:** seasons; the Last Crowns need the forest roads; Fifth Age (proposed) **the Red Silk Road**, a silk trade across a land. **AI:** sells silk widely, closes roads every season. **Hooks:** `zin_pp_nuurlen_silk_state`, `zin_pp_nuurlen_roads_open`. **Interface:** silk-forest and buyers. Sigil: a moth's wing in red silk (asset request). **Features:** seasonal movement denial, trade ties into cession, timed war modifiers.

**Numbers (proposed):** season 90 days; road malus -25% speed; ask at 60.

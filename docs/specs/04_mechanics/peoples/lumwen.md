# Lumwen (the Lantern Hive): Lights in the Rift Fog

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/lumwen.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_lumwen` (the Hive Lamps) keeps the combs; this system is the hive's lights over the rift and what they are worth to others.
**Realms:** 1: Thylumi, at Mushroom Head in the Magical Lands.

## The system in a sentence

The hive **lights the fog** for the ferrymen of the rift, for a price; on **swarm-nights** it lights nobody, and every crossing of the rift depends on whether the hive wants it.

## What the realm manages

- **Lights** (a tie `zin_pp_lumwen_light` on realms that cross the rift with the hive's light).
- **The hive's one mind** (`zin_pp_lumwen_mind`, 0 to 100): the hive deciding as one.

## How it acts

Category **The Lights** (`zin_pp_lumwen`): **Light a Crossing** (target: a realm whose trade or armies cross the rift: safe crossing (naval and supply bonuses over the rift's sea zones), a fee); **Swarm-Night** (once a season: no crossing is lit: every realm's convoys and ships in the rift's fog suffer attrition; the hive's spores spread (the mycids' web +10 in rift states)); **Guide the Ferrymen** (target: a coastal realm on the rift: its ferry lords become the hive's clients (a tie that grows into a tributary)); **Settle the Fog-Isle** (a wild isle of the rift: settle, the hive's lights extended).

Missions: **Lanterns Stolen** (a realm cages hive-folk for its own lights: 60 days to free them or lose a crossing).

**Grows by** fog-isles settled, ferry lords made clients. **Quarrels by** swarm-nights, stolen lanterns. **The age:** quiet; the Last Crowns: navies need the light; Fifth Age (proposed) **the Lit Rift**. **AI:** lights every payer, swarms when unpaid. **Hooks:** `zin_pp_lumwen_light_open`, `zin_pp_lumwen_swarm_open`. **Interface:** the lit crossings. Sigil: a glowing bug in a lantern over fog (asset request). **Features:** naval and supply ties over sea zones, seasonal attrition, client ties, cross-system spores.

**Numbers (proposed):** fee 3 political power a month; swarm-night 15 days a season.

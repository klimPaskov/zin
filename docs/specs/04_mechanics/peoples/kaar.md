# The Kaar: the Last Order and the Hoard

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/kaar.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_kaar` (the Last Order) keeps the order read; this system is what the order does to the land around. What the Kaar are is not known (vault): no text says it.
**Realms:** 2: Barzoth and Zaahduum (East Lands): the hoolkaar of the Noris Desert and the barzkaar of the Kalioth.

## The system in a sentence

The Kaar keep **whatever order they last received**: the realm plays by choosing which order stands (gather, guard, wander, wake), each order changes how the golems deal with the world, and a disturbed Kaar becomes **very angry**.

## What the realm manages

- **The order** (`zin_pp_kaar_order`: one of four, held at least a year).
- **The hoard** (`zin_pp_kaar_hoard`, a store of gold gathered into the caves).
- **Disturbance** (a tie `zin_pp_kaar_disturbed` on realms that trespass, mine or take gold near the caves).

## How it acts

Category **The Order** (`zin_pp_kaar`): **Give the Order** (once a year): **Gather** (the hoard grows from the realm's and neighbours' gold: a monthly drain of silver from neighbours with mines, and the hoard becomes political power and arms); **Guard** (every Kaar state's defence and enemy attrition high, nothing else); **Wander** (the Kaar walk: one wild desert or hill state beside the realm is settled each year, and a neighbour's state with no garrison is walked into: `transfer_state` if unopposed); **Wake** (the sleeping ranks: divisions for a war). Disturbance: any realm that mines a state beside the caves or takes their gold gains disturbance; at 50 the **Anger**: war goals, arrows hardly mark them (a timed spirit of defence and organisation).

Missions: **The Order Contradicted** (a second order arrives in a war: 30 days to choose, or the Kaar stand still).

**Grows by** wandering into empty and unguarded land, the anger's war goals. **Quarrels by** disturbance and anger. **The age:** orders; the Last Crowns: the East's courts dig for gold; Fifth Age (proposed) **the Order No One Gave**, an arc of what the Kaar were. **AI:** keeps Guard unless disturbed, Gather in peace. **Hooks:** `zin_pp_kaar_order_open`, `zin_pp_kaar_disturb_add`. **Interface:** the order, the hoard, the disturbers. Sigil: a sealed scroll on a clay hand (asset request). **Features:** a mode switch with exclusive behaviours, gold drains as ties, unopposed state walks, grievance war goals.

**Numbers (proposed):** order held 365 days; anger at disturbance 50.

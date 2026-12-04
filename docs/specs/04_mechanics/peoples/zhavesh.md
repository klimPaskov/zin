# Zhavesh (Ash Wraiths): Drawn to the Burning

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/zhavesh.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_zhavesh` (the Ash Ledger: hunger) keeps the realm's hunger; this system is the wraiths' drift toward every fire in the world.
**Realms:** 2: Skurmash (Dark Lands), Zhavokh (Ember Lands).

## The system in a sentence

Ash wraiths are bound to the fires that made them and drift with the smoke: wherever **land burns** (a sacked city, a burned field, a factory bombed) they come to feed, they leave **cold ash**, and from the greatest fires **new wraiths** rise.

## What the realm manages

- **Smoke** (state value `zin_pp_zhavesh_smoke`, 0 to 100) on states that burned: set by war damage (a state whose buildings were damaged, fought over, or bombed this month), decaying slowly.
- **Cold ash** (state flag on states the wraiths have fed on: the state's infrastructure and growth stay down for years).

## How it acts

Category **The Smoke** (`zin_pp_zhavesh`): **Drift With the Smoke** (state target: a state at smoke 40+ within reach of the realm's states or one where the realm's divisions are: the wraiths feed: the realm's hunger falls (the tree's), the state becomes cold ash); **Rise from the Great Fire** (a state at smoke 90: new wraiths: a host (a unit of the people's own) in the nearest own state); **Haunt the Ash** (state target: cold ash state beside the realm: the owner's compliance there falls; at the bottom, the wraiths hold it (transfer when the owner has no garrison)); **Light the Fire** (state target: a neighbour state: a raid that burns (buildings damaged, smoke +30)).

Missions: **The Fire Goes Out** (no smoke within reach for a year: 90 days to light one or the realm's hunger rises past the tree's ravening line).

**Grows by** haunted ash (unguarded states taken), wraiths risen from great fires. **Quarrels by** lit fires, haunting. **The age:** few fires in peace; the Last Crowns give the wraiths a feast; Fifth Age (proposed) **the Cold Ash Lands**, the burned fronts as their country. **AI:** drifts toward every war. **Hooks:** `zin_pp_zhavesh_smoke_state`, `zin_pp_zhavesh_rise_open`. **Interface:** smoke and ash states. Sigil: a face of smoke over cold ash (asset request). **Features:** state values fed by war damage (on_actions), units raised from events, compliance, raids that damage buildings.

**Numbers (proposed):** smoke +30 a burning month, -5 a month after; rise at 90.

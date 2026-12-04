# The Small Folk: Hearth and Hedge

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/small_folk.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 3: Dobbum in the West Lands, Tirlan in the Middle Lands, Kea in the Islands of the South. They are their own people, not humans with widened faces (answer 265); their people name and homeland are open in the vault.

## Lore basis

- **Established:** the small folk are the people of the bestiary's former "hobbit" card; "hobbit" and "the Shire" are former labels only, never used.
- **Proposed:** the hearth, the hedge-law, the rising and every number.

## The system in a sentence

The small folk grow by **families, not armies**: their hearths spread quietly into the neighbours' farmland under **hedge-law**, land bought and married into a field at a time, and when they are threatened the whole country takes up hedge-bills in a **Rising** nobody expected.

## What the realm manages

- **Hearth** (`zin_pp_small_hearth`, 0 to 100): the realm's plenty; harvests and peace raise it.
- **Hedged fields** (state value `zin_pp_small_hedge`, 0 to 100) on neighbouring farmland: small folk families settled there.

## How it acts

Category **Hearth and Hedge** (`zin_pp_small`): **Send a Family Over the Hedge** (state target, a neighbouring farmland state: hedge +15, hearth -5); **Buy the Field** (hedge 80+: `zin_pp_cede_offer`, the owner paid in food and silver; a realm of men often agrees, as the field is already the small folk's); **Keep Out of It** (a war nearby: neutrality, no one's access, stability; a timed spirit); **Raise the Rising** (the realm attacked: every adult takes up arms: manpower and defence for a year, then hearth -30).

Missions: **Strangers at the Gate** (a large army camps on the border, 60 days: feed it, hide, or raise the rising).

**Grows by** hedged fields bought (cession for food and silver), settling empty farmland (`zin_pp_settle_wild`). **Quarrels by** fields disputed, hedges cut by a neighbour's lord (a feud answered by a court case: opinion and silver). **The age:** quiet; the Last Crowns bring armies to feed; Fifth Age (proposed) **the Long Peace of the Hedges**: after the great war, the small folk may resettle emptied farmland of the Middle Lands. **AI:** sends families toward the friendliest neighbour, never raises the rising unless attacked. **Hooks:** `zin_pp_small_add_hearth`, `zin_pp_small_hedge_state`, `zin_pp_small_rising_open`. **Interface:** hearth and the hedged fields. Sigil: a hearth under a hedge-arch (asset request). **Features:** quiet state values, purchase cessions, neutrality spirits, a levée as a timed spirit.

**Numbers (proposed):** hedge +15 a family, +1 a month after; purchase at 80; rising +50% recruitable population for 365 days.

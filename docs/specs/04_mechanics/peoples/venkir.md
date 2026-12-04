# Venkir (Cliff Harpies): Roosts and the Storm-Tithe

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/venkir.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_venkir` (the Roost Book: eggs, ties, raids) keeps the roosts' inner count; this system is the harpies' claim on sky, sea and coast.
**Realms:** 8: Otkrag (Middle Lands), Vindklev (Cold Lands), the Gull Kingdom (Dark Lands), Vengaron and Neshil (Magical Lands), Tariyyan and Yasohata (Islands of the South), Kitodolwai (Tritons Islands).

## The system in a sentence

A roost owns its cliff, the sky over it and the sea below as far as the **shriek** carries; coasts within the shriek pay the **storm-tithe** or are raided before every storm; and harpies found **new roosts** across water no navy has to cross.

## What the realm manages

- **Shriek** (state value `zin_pp_venkir_shriek`, 0 to 100) on coastal states within reach of the realm's roosts (own coastal states and those across one sea zone): a state at 50+ is under the shriek, its owner's convoys and coast are open to the harpies.
- **Storm-tithe** (a tie `zin_pp_venkir_tithe` on coastal realms under the shriek).

## How it acts

Category **The Shriek** (`zin_pp_venkir`): **Fly Before the Storm** (state target: a coastal state across the sea: shriek +20); **Demand the Storm-Tithe** (target: a realm with a state under the shriek: pay eggs and iron, a monthly tie, or refuse and be raided); **Fall on the Coast** (state target under the shriek: a raid without war, `zin_pp_raid_state`, ships' stores and coastal forts damaged); **Found a Roost** (state target: a wild or lightly held coastal cliff or mountain state across one sea zone: `zin_pp_settle_wild`, or for an owned state a cession for tithe forgiven or a border war landed from the air); **Storm-Ride** (at war: the realm's divisions may cross one sea zone without transports for 30 days, a timed spirit, second tranche native air-raids).

Missions: **A Roost Under Siege** (an overseas roost attacked: 60 days to hold it).

**Grows by** roosts across the water (overseas settlement without a navy), tithe that becomes tributary status, border wars from the air. **Quarrels by** tithe and refusal, raids before storms. **The age:** tithe and raids; the Last Crowns: navies at war are open prey; Fifth Age (proposed) **the Sky-Roads**: a chain of roosts across a sea gives the harpies a sea-league of their own. **AI:** raids in its R window and before storms (the storm seas data), founds roosts on empty cliffs. **Hooks:** `zin_pp_venkir_shriek_state`, `zin_pp_venkir_roost_open`, `zin_pp_venkir_tithe_open`. **Interface:** roosts, the coasts under the shriek and who pays. Sigil: a talon over a cliff and sea (asset request). **Features:** overseas state values, raids, overseas settlement, airborne border wars, native raids in tranche 2.

**Numbers (proposed):** shriek +20 a flight; tithe 5 political power a month from a payer; roost needs shriek 60.

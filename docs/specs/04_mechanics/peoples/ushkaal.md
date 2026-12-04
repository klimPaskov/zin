# Kaathrel (Ushkaal): the Brood's Web

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/ushkaal.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_ushkaal` (the Brood and the Web) keeps the clutch and the strand; this system is the web's reach over the jungle.
**Realms:** 1: Kaaloor, in the deep jungle of the East Lands.

## The system in a sentence

The brood strings its **roads** through the jungle canopy and **hears every step** below: nothing crosses the deep jungle that the Brood-Mother does not know of, and the brood **suffers no strangers**.

## What the realm manages

- **Strands** (state value `zin_pp_ushkaal_strand`, 0 to 100) on jungle states, own and neighbouring.

## How it acts

Category **The Web** (`zin_pp_ushkaal`): **String a Strand** (state target: a jungle state: strand +20); **Hear Every Step** (strand 50+: the realm sees every army in those states (intel) and its enemies there are found (recon malus for them)); **Suffer No Strangers** (a foreign army or a foreign state's garrison inside strand 80+: it is attacked from above each week (attrition and losses)); **Take the Silent Jungle** (a foreign jungle state at 100 whose garrison has been driven off: the brood holds it); **Milk the Halls** (venom and silk sold: silver).

Missions: **The Web Burned** (a realm burns the canopy: 60 days to restring or lose the state's strands).

**Grows by** silent jungle taken (unguarded transfers), strands outward. **Quarrels by** strangers killed in the web, burned canopy. **The age:** slow; the Last Crowns: armies in the jungle; Fifth Age (proposed) **the Web Across the Jungle**. **AI:** strings toward every jungle neighbour. **Hooks:** `zin_pp_ushkaal_strand_state`. **Interface:** strands. Sigil: a web across a canopy (asset request). **Features:** state values on foreign states, intel, attrition events on foreign units, unguarded transfers.

**Numbers (proposed):** strand +20; strangers attacked at 80 (2% losses a week).

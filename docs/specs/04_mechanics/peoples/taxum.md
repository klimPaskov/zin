# Taxum (the Quiet School): Readers in Every Court

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/taxum.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_taxum` (the House of Scholars: cover, roots, the Book) keeps the school's cover; this system is the readers sent abroad and the graves they keep. Nothing here says what the dead are to Zol.
**Realms:** 2: Talsel (Middle Lands), Noquis (Ember Lands).

## The system in a sentence

The school places **readers** in every court that shelters it, as physicians and archivists; each reader's **book** grows with what the court has forgotten, and the school's **quiet graves** are the neatest in the land, which some realms pay for and others fear.

## What the realm manages

- **Readers** (a tie `zin_pp_taxum_reader` on sheltering courts).
- **Kept graves** (state value `zin_pp_taxum_graves`, 0 to 100) on own and sheltering realms' states.

## How it acts

Category **The Quiet School** (`zin_pp_taxum`): **Send a Reader** (target: a court at peace with the school: a physician-archivist advisor; the court gets research and its ruler's vigour (realm life) held; the school gets a share of its books (research)); **Keep the Graves** (state target: a battlefield state: graves +25: fewer risen there (the dead's spec reads it), the owner's stability up); **Ask for a School** (reader of five years: the court grants the school a state for a library (a cession of a quiet state, or a building there)); **Close the Book** (target: a court that dismisses its reader: the reader takes the court's secrets (intel to the school)).

Missions: **Cover Broken** (from the tree's cover below 5: 90 days to move the school or lose its readers).

**Grows by** libraries granted (cessions), readers who make courts dependent. **Quarrels by** dismissed readers, the school's secrets. **The age:** quiet; the Last Crowns: battlefields to keep; Fifth Age (proposed) **the Archive of the Age**, the school's record of the Fourth Age. **AI:** sends readers to the strongest neighbour. **Hooks:** `zin_pp_taxum_reader_open`, `zin_pp_taxum_graves_state`. **Interface:** readers and graves. Sigil: a closed book bound with black cord (asset request). **Features:** advisor characters abroad, ruler vigour, cession, cross-system reads with the dead.

**Numbers (proposed):** a library after 5 years of a reader; graves +25.

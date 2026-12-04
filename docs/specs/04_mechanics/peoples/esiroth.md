# Esiroth (Horse-Folk): the Grazing and the Hire of Spears

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/esiroth.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_esiroth` (the Herds and the Grass) keeps the herds' year; this system is the pasture-wars and the hire.
**Realms:** 3: Noloreh (Middle Lands), Rhumarae (East Lands), Yailanga (Lands of the Sun). FRAME: one horse-people of one plain (the Centaurs).

## The system in a sentence

The herds move with the grass and their wars with them: the Esiroth **hire their spears** to any prince who grants them **pasture**, and a pasture granted for long enough becomes their own plain.

## What the realm manages

- **Pasture rights** (state flag `zin_pp_esiroth_pasture` on plains states of other realms, with a years count).
- **The Grazing** (the realm's seat moves among its pasture states by season).

## How it acts

Category **Pasture and Spears** (`zin_pp_esiroth`): **Offer Spears for Grass** (target: a realm at war with plains: the herd fights for it (an expeditionary force) and it grants pasture in one plains state); **Ride the Grazing** (the realm's capital moves to its best pasture state for the season: `zin_pp_migrate` without loss); **Claim the Plain** (pasture held five years: `zin_pp_cede_offer`, refused gives a cause); **Summer Campaign** (summer quarter: the realm's cavalry gets speed and attack in plains for 90 days).

Missions: **Pasture Revoked** (a prince ends the rights: 60 days to ride elsewhere or take it by a border war).

**Grows by** pasture rights that become plains ceded, border wars over revoked pasture. **Quarrels by** rights revoked, spears withdrawn mid-war. **The age:** hire and grass; the Last Crowns: every warring prince wants cavalry; Fifth Age (proposed) **the Open Plain**, the great grazing of a whole grassland. **AI:** hires to the nearest prince at war. **Hooks:** `zin_pp_esiroth_pasture_open`, `zin_pp_esiroth_claim_open`. **Interface:** pastures and their years. Sigil: a lead mare's head over grass (asset request). **Features:** expeditionary forces paid in land, seasonal capital moves, cession, seasonal spirits.

**Numbers (proposed):** claim after 5 years of pasture; summer +15% cavalry attack.

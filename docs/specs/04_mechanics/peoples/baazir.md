# Baazir (Roc Riders): the Eyries and the Eyes for Hire

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/baazir.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_baazir` (the Brood: eggs, rocs, perches) keeps the brood; this system is the eyries' reach and the sale of their sight.
**Realms:** 3: Khaarbaaz (East Lands), Selbaaz (South Lands), Alangsol (Lands of the Sun).

## The system in a sentence

The roc riders **sell their eyes**: a realm that hires them sees its enemies' every march; and their **eyries** are founded on any high peak a roc can reach, whoever owns the valley below.

## What the realm manages

- **Eyries** (state flag `zin_pp_baazir_eyrie` on mountain states, own or foreign).
- **Eyes sold** (a tie `zin_pp_baazir_eyes` on client realms).

## How it acts

Category **The Eyries** (`zin_pp_baazir`): **Found an Eyrie** (state target: a mountain state within reach (three states): on a wild state settle; on an owned state the owner is asked to grant the peak (a tie of goodwill) or the eyrie is held by force (a border war over the peak's state)); **Sell the Eyes** (target: a realm at war: intel and recon bonuses on its enemies, silver back); **Sky-Raid** (state target near an eyrie: a raid without war on a supply hub or caravan); **Deny the Sky** (a client's enemy: its recon in the region falls).

Missions: **An Eyrie Robbed** (eggs stolen from an eyrie: 60 days to hunt the thieves).

**Grows by** eyries on foreign peaks (grants and border wars), clients that become tributaries. **Quarrels by** sky-raids, eggs stolen, eyes sold to an enemy. **The age:** quiet; the Last Crowns: every general wants eyes; Fifth Age (proposed) **the High Watch**, eyries over a whole range. **AI:** sells eyes to the side that pays more. **Hooks:** `zin_pp_baazir_eyrie_open`, `zin_pp_baazir_eyes_open`. **Interface:** eyries and clients. Sigil: a roc's eye over a peak (asset request). **Features:** intel and recon modifiers sold, foreign state flags, raids, border wars.

**Numbers (proposed):** eyes: +20% recon and intel for the client for 180 days.

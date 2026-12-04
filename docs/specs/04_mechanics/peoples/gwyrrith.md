# Gwyrrith (Reed-Serpents): Venom and Cure

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/gwyrrith.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_gwyrrith` (the Reed Count: safe paths) keeps the fen's paths; this system is the serpents' trade with the realms around them.
**Realms:** 5: Sessur (North Lands), Pellkith (West Lands), Mohelin and Zilmora (Magical Lands), Nuwanuwa (Islands of the South).

## The system in a sentence

Every Gwyrrith fang holds a venom and its cure, and the fens sell **both**: a court that buys cures comes to **depend** on them, a court that buys venom owes a debt it cannot speak of, and the reed paths let the serpents go where no army can follow.

## What the realm manages

- **Dependence** (a tie `zin_pp_gwyrrith_cure` on realms that buy cures).
- **Venom owed** (a tie `zin_pp_gwyrrith_venom` on realms that bought venom against a rival).
- **Fen reach** (state value `zin_pp_gwyrrith_fen`, 0 to 100) on marsh and coastal-reed states.

## How it acts

Category **The Twofold Fang** (`zin_pp_gwyrrith`): **Sell the Cure** (target: a realm with a sick ruler, a plague, a war's wounded: a timed bonus of health (manpower kept, a ruler's death delayed in realm life), dependence +15); **Sell the Venom** (target: a realm that asks to harm a rival: an operation-like strike on the rival (a general wounded, an advisor dead, a ruler's vigour cut), venom owed +20 on the buyer); **Withhold the Cure** (a dependent realm at 60+: the cure stops: its timed bonuses end and it must pay (tribute) or suffer); **Call in the Venom** (a buyer at 60+: the secret is the serpents' to tell: the buyer cedes a marsh state, or the serpents tell the rival (a cause against the buyer)); **Walk the Reeds** (state target: fen reach +20; marsh states at 80 are settled or ceded).

Missions: **The Cure Fails** (a dependent ruler dies anyway: 60 days to answer the realm's anger).

**Grows by** marsh land ceded for cures or secrets, fens settled, dependents that become tributaries. **Quarrels by** cures withheld, venom revealed. **The age:** trade; the Last Crowns: wounded realms buy cures, warring rivals buy venom; Fifth Age (proposed) **the Physicians of the Fen**, a guild of cure-houses in every court. **AI:** sells cures widely, venom only to realms with a rival. **Hooks:** `zin_pp_gwyrrith_fen_state`, `zin_pp_gwyrrith_cure_open`, `zin_pp_gwyrrith_venom_open`. **Interface:** dependents and debtors. Sigil: a twin-fanged serpent through reeds (asset request). **Features:** ties that turn to tribute and cession, character effects (vigour, wounds), operations in tranche 2, causes revealed.

**Numbers (proposed):** cure +15 dependence; venom +20 owed; withhold or call in at 60.

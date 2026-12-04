# Chalgwyn (Grove-Keepers): the Springs and the Spirit-Debt

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/chalgwyn.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_chalgwyn` (the Spring and Its Keepers: flow and favour) keeps the home spring; this system is the keepers' hold on the springs of the land around them.
**Realms:** 6: Sulbael (Middle Lands), Halgloch (Cold Lands), Welce-Gwit and Bethu-Lun (West Lands), Aelisiel (Magical Lands), Suyotamo (Islands of the South).

## The system in a sentence

Every spring has a small spirit and the keepers speak to all of them: a **spring-debt** binds whoever drinks from a kept spring, a spring whose spirit is taken is a wrong the keepers **never forgive**, and a land whose springs all answer the keepers is theirs in all but name.

## What the realm manages

- **Kept springs** (state value `zin_pp_chalgwyn_kept`, 0 to 100) on own and neighbouring states: springs whose spirits answer the keepers.
- **The unforgiven** (a tie `zin_pp_chalgwyn_wrong` on realms that took or harmed a spirit: Gektor's trappers, a realm that dammed or poisoned a kept spring, a war that fouled one).

## How it acts

Category **The Springs** (`zin_pp_chalgwyn`): **Keep a Spring** (state target: kept +20; the owner of a foreign state sees its water clear, opinion of the keepers rises); **Call the Spring-Debt** (target: a realm whose states hold kept springs 60+: an event: pay a share of harvest (supply, food) or the springs run thin there: the owner's state loses supply and growth); **The Spring Remembers** (state target, kept 100: the spirit asks to be kept by the keepers' realm: `zin_pp_cede_offer`, the owner answering to the spring); **Never Forgiven** (target: a realm in the wrong at 50+: war goals for every grove-keeper realm, and the springs of the wronger's states run dry: supply and attrition); **Speak to the Small Spirits** (once a year: a favour: a harvest, a storm turned, a hidden path: one of three timed boons).

Missions: **A Spirit Taken** (a kept spring's spirit is trapped: 120 days to free it by a decision against the taker, or the spring dies and the wrong is written).

**Grows by** springs that ask to be kept (cession), spring-debts that become tribute, the unforgiven's war goals. **Quarrels by** spring-debts, thinning springs, wrongs never forgiven. **The age:** quiet keeping; the Last Crowns foul springs everywhere; Fifth Age (proposed) **the Healing of the Waters**, the keepers' part in mending the war's land. **AI:** keeps springs of friendly neighbours, calls the debt from rich ones, never forgives. **Hooks:** `zin_pp_chalgwyn_keep_state`, `zin_pp_chalgwyn_wrong_add`, `zin_pp_chalgwyn_debt_open`. **Interface:** the kept springs, the unforgiven. Sigil: a spring rising under a leaf (asset request). **Features:** foreign state values, debt ties, cession, war goals of grievance, timed boons.

**Numbers (proposed):** keep +20; debt at kept 60; thinning: -20% supply in that state.

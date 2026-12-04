# Roka's People: the Ledges and the Hall

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/rokas_people.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The people's name and history are open in the vault: the text calls them only Roka's people.
**Realms:** 1: the Abyss, in the Ember Lands.

## The system in a sentence

Roka's people keep apart on the **ledges** of the Abyss and come together only at **Roka's hall**: the realm grows by claiming ledge after ledge down and up the great stair, and Roka's **summons** gathers them all at once.

## What the realm manages

- **Ledges** (state value `zin_pp_roka_ledges`, 0 to 100) on the Abyss's states and the broken lands at its rim.
- **The summons** (`zin_pp_roka_summons`, 0 to 100): how ready the people are to come to the hall.

## How it acts

Category **Roka's Hall** (`zin_pp_roka`): **Climb a Ledge** (state target: a rim state of the Abyss: ledges +25; a wild rim state is settled at 60, an owned one claimed); **Gather at the Hall** (summons 70+: every division of the realm is at the hall: a timed spirit of attack (horn, fist and heel) and organisation); **Keep Apart** (summons -30, ledges +10 everywhere: the people spread and hold); **Answer the Rim** (state target: a rim state whose owner came down the stair: `start_border_war` with the hall's strength).

Missions: **A Stranger on the Stair** (an army descends into the Abyss: 60 days to throw it off the ledges).

**Grows by** ledges climbed (settlement and claims), the rim's border wars. **Quarrels by** strangers on the stair. **The age:** slow; the Last Crowns: the Ember Lands' powers court Roka; Fifth Age (proposed) left to the zin-lore lane (Roka's history is open). **AI:** keeps apart in peace, gathers at war. **Hooks:** `zin_pp_roka_ledges_state`, `zin_pp_roka_gather_open`. **Interface:** ledges and the summons. Sigil: a horned head over a stair into the deep (asset request). **Features:** state values, a gathering spirit, border wars, settlement.

**Numbers (proposed):** climb +25; gather at 70.

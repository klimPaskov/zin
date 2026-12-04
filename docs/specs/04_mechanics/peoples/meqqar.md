# Sulvaith (Meqqar): the Moulting Grounds

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/meqqar.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_meqqar` (the Shell Rows: moult stage, shells) keeps the moult itself; this system is the need for new grounds and shells beyond the realm.
**Realms:** 4: Ilathel (Magical Lands), Melmeq (East Lands), Ilamola (Lands of the Sun), Korasuna (Islands of the South).

## The system in a sentence

A Sulvaith grows by leaving its shell for a larger one, and each larger generation needs **new moulting grounds** on salt and hot lakes; the week of the **moult** is the people's weakest, so every grounds-war is fought in the knowledge that the moult is coming.

## What the realm manages

- **Grounds** (state flag `zin_pp_meqqar_grounds` on lake, salt and coastal states): the moulting grounds held.
- **Moult due** (`zin_pp_meqqar_due`, 0 to 100): rises each month; at 100 the moult (from the tree where loaded, otherwise a 30-day timed weakness of the system's own).

## How it acts

Category **The Moulting Grounds** (`zin_pp_meqqar`): **Seek a Larger Shore** (state target: a lake, salt or coast state beside the realm: an envoy asks the owner to grant moulting rights: a tie that becomes cession after two moults); **Guard the Grounds** (before the moult: divisions on the grounds dig in, the realm's defence there doubles during the moult); **Sell Salt and Passage** (target: a neighbour on the realm's roads: trade, opinion, silver); **Take the Shore** (state target: a shore refused twice: `start_border_war`, never during the moult).

Missions: **Moult in Danger** (an enemy army stands beside the grounds when the moult is due: 30 days to drive it off, or the moult is lost: the growth bonus is not gained and the realm is weak a season longer).

**Grows by** moulting rights that become cessions, shore border wars, settling wild salt flats. **Quarrels by** refused shores, attacks timed to the moult. **The age:** the moult cycle; the Last Crowns' armies at the lakes; Fifth Age (proposed) **the Great Moult**: a generation's moult that needs a whole lake. **AI:** seeks shores before each moult, never fights during one. **Hooks:** `zin_pp_meqqar_grounds_state`, `zin_pp_meqqar_shore_open`. **Interface:** grounds and the moult. Sigil: a spiral shell on lake water (asset request). **Features:** a vulnerability cycle, rights that turn to cession, timed border-war windows, trade.

**Numbers (proposed):** due +8 a month; rights become cession after two moults; moult 30 days at -30% defence outside the grounds.

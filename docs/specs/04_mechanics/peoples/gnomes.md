# Gnomes: the Hidden Doors and the Workings

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/gnomes.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 3: Olodor, Sorrolo and Daldar in the Middle Lands, under hills. Gnomes look like the owner's gnome drawing and gnome 1 of the look pages (answers 263, 267), never cartoon.

## Lore basis

- **Established:** gnomes live under mountains and hills and never on a sea or great-lake shore (FRAME rule 2).
- **Proposed:** the doors, the workings and every number.

## The system in a sentence

Gnomes keep **hidden doors**: halls under the hills that nobody else can find, which can be opened under a neighbour's hill as easily as their own; and in them they make **workings**, contrivances they sell to the realms above for hill-rights and silver.

## What the realm manages

- **Doors** (state value `zin_pp_gnomes_doors`, 0 to 100) on hill and mountain states, own or a neighbour's: a door-state is hidden (the gnomes' divisions there are hard to find: enemy attack and attrition maluses) and, in a neighbour's state, a hall beneath someone else's land.
- **Workings** (`zin_pp_gnomes_workings`, a store): finished contrivances.

## How it acts

Category **The Hidden Doors** (`zin_pp_gnomes`): **Open a Door** (state target, a hill state beside the realm: doors +25); **Make a Working** (180 days: workings +1; with a choice of kind: a lock for forts, a lift for mines, a lens for scouts); **Sell a Working** (target: any realm at peace with the gnomes: the buyer gets a timed bonus of the working's kind, the gnomes get silver and a **hill-right**, a tie that grows into the buyer ceding a hill state with doors 60+ for the gnomes' upkeep); **Close the Doors** (at war: every door-state of the realm hides its people: enemy supply and attack there fall); **Take the Hall Above** (state target: a neighbour's hill state with doors 100 and a hill-right of 50+: `zin_pp_cede_offer`, the owner bound by its debt).

Missions: **Found Out** (a neighbour finds a door, 90 days: buy its silence with a working or the door is sealed).

**Grows by** doors under the neighbours' hills and the hill-rights that hand them over, settling wild hills (`zin_pp_settle_wild` at doors 50). **Quarrels by** doors found, workings withheld. **The age:** quiet trade; the Last Crowns raise the price of workings; Fifth Age (proposed) **the Workings Fair**: a gnome realm with ten workings sold may hold a fair every five years that the realms around attend (opinion, hill-rights, a guild cosmetic tag). **AI:** opens doors under friendly neighbours, sells to the richest buyer. **Hooks:** `zin_pp_gnomes_doors_state`, `zin_pp_gnomes_make_open`, `zin_pp_gnomes_fair_open`. **Interface:** the doors and the hill-rights. Sigil: a round door in a hillside (asset request). **Features:** hidden state values, timed bonuses sold as ties, cession by debt, special projects for the workings in the second tranche.

**Numbers (proposed):** door +25 (30 political power); a working 180 days, sold for 75 political power and +10 hill-right; cession at hill-right 50.

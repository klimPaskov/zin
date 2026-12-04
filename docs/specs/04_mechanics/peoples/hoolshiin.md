# Glass-Born (Hoolshiin): Where Lightning Strikes

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/hoolshiin.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_hoolshiin` (the Book of the Stroke: charge and the born) keeps the count of strokes; this system is where the glass fields rise.
**Realms:** 3: Khrazael (Ember Lands), Lebshiin and Finingrenros (South Lands).

## The system in a sentence

New glass-born rise where lightning strikes the white sand, so the people's land is wherever the **storms** fall: each strike makes a **glass field** they claim as kin-ground, and they trust only realms that **witnessed** a strike with them.

## What the realm manages

- **Glass fields** (state value `zin_pp_hoolshiin_glass`, 0 to 100) on desert states, own or not: a strike adds to it.
- **Witnesses** (a tie `zin_pp_hoolshiin_witness` on realms that stood with them at a strike).

## How it acts

Category **The Strike** (`zin_pp_hoolshiin`): each month a storm may strike a desert state within three of the realm (a seeded roll, more in the storm season): glass +30 there. **Rise from the Glass** (a state at glass 70+: the born rise: in a wild state, settle; in an owned state, `zin_pp_cede_offer` (the owner gives up worthless glass) or the born rise as a rising (resistance)); **Call a Witness** (target: a realm that borders a struck state: it may come to the strike: witness +25, trade and opinion); **Reflect** (at war: attackers in glass states suffer a timed malus, the glass turns their own fire); **Bank the Rods** (from the tree where loaded: more strikes this season).

Missions: **The Glass Is Broken** (a realm mines or breaks a glass field: 90 days to drive it off or lose the field).

**Grows by** strikes and the risen (settlement, cession, risings), witnessed friends. **Quarrels by** broken glass, unwitnessed strangers (realms that are not witnesses get no trade or access). **The age:** storms; the Last Crowns: the war's fires turn sand to glass on the old fronts; Fifth Age (proposed) **the Glass Desert**, a great field across the South Lands. **AI:** rises wherever glass is 70+. **Hooks:** `zin_pp_hoolshiin_glass_state`, `zin_pp_hoolshiin_rise_open`. **Interface:** the glass fields and the witnesses. Sigil: a lightning stroke on white sand (asset request). **Features:** seeded strike events, foreign state values, settlement and risings, a trust tie gating diplomacy.

**Numbers (proposed):** strike chance 20% a month in the storm season; +30 glass; rise at 70.

# Nyelith (Ghosts of the Lost Lands): the Stillness of the Shore

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/nyelith.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_nyelith` (the Count of the Shore: names, fading, stillness, the Quiet) keeps the archive; this system is the stillness's reach along the shore. Nothing here says what the souls are to Zol beyond the vault's words.
**Realms:** 1: Filion, the Lost Lands under the Herrodon crest in the Magical Lands.

## The system in a sentence

The ghosts are held back by the **stillness** of the black sea: where the stillness reaches they keep the shore, where it ends they fade; the realm grows by stilling more shore, and every **name** it keeps is a soul not lost.

## What the realm manages

- **Stillness** (state value `zin_pp_nyelith_still`, 0 to 100) on coastal states along the black sea: the ghosts exist only where it is 40+.
- **Names** (from the tree's archive).

## How it acts

Category **The Stillness** (`zin_pp_nyelith`): **Still the Water** (state target: a neighbouring coastal state: stillness +20; a living owner's coast there grows quiet: its ports slow, its people uneasy (stability)); **Walk the Strand** (a still state of 80+: the ghosts keep it: in a wild state settled, in an owned state the living may leave (cession) or live beside the dead (compliance falls)); **Call the Drowned** (at war: cold mists in still states: enemy attrition and organisation loss); **Hold a Name** (once a year: a fading name kept: the realm's strength holds).

Missions: **The Storm Breaks the Stillness** (a storm season of the storm seas: 60 days to still the water again).

**Grows by** stilled shore kept (settlement, cessions). **Quarrels by** quiet coasts, mists. **The age:** slow; the Last Crowns bring the drowned of naval battles; Fifth Age (proposed) **the Lost Lands Remembered**, an arc for the zin-lore lane. **AI:** stills its nearest shores. **Hooks:** `zin_pp_nyelith_still_state`, `zin_pp_nyelith_walk_open`. **Interface:** the still shore. Sigil: a pale lamp on a dark shore (asset request). **Features:** existence bound to state values, coastal maluses, cession, the storm seas data.

**Numbers (proposed):** still +20; walk at 80; fading below 40.

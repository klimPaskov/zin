# The Devil of Ergos: the Caldera and the Skull

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/devils.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Devils are their own people, one kind (his card's, answer 262), apart from the twelve demon kinds; the system shares nothing with the demons' burning.
**Realms:** 1: Ergos, the caldera and the Throat below it, in the East Lands.

## Lore basis

- **Established:** devils are corrupted Lesser Spirits cursed by an Old God, a race of their own among the demons, with magic of their own; a devil is bound to its body and can be killed, and returns only through the lava rite with its skull; devils' impressive features (great wings, horns, size) are kept at full strength (answer 262).
- **Proposed:** the thralls, the skull-keepers and every number. Who performs the lava rite is open in the vault: the system leaves it to the devil's own thralls and says no more.

## The system in a sentence

The devil holds its caldera through **thralls** bound by fear; it can be killed, and then its **skull** becomes the most dangerous object in the East until the lava rite brings it back, or someone keeps it from the rite.

## What the realm manages

- **Dread** (`zin_pp_devil_dread`, 0 to 100): fear of the devil in the caldera and around it; feeds the thralls.
- **Thralls** (a tie `zin_pp_devil_thrall` on neighbour realms or own states).
- **The skull** (a global flag and holder when the devil is slain).

## How it acts

Category **The Caldera** (`zin_pp_devil`): **Take a Thrall** (target: a neighbouring realm with dread 60+ on it: a tributary bound by fear, its ruler swears); **Spread Dread** (dread +15, a neighbour's stability falls); **Breathe the Throat** (state target: a state beside the caldera: the Throat's breath +20 there, the devil's own mark; from 60, hosts that are not the devil's scald there); **Wake the Caldera** (at war: a timed eruption spirit: attrition for enemies in the caldera's states).

When the devil dies (the ruler character killed by war or a decision of the living, **Strike at the Devil**): the skull goes to whoever holds the caldera state; the thralls may break. The skull-holder may **Keep the Skull** (a timed bonus of dread over others, the devil cannot return), **Give It to the Thralls** (the lava rite: the devil returns after a year), or **Throw It into the Deep** (gone for an age: the realm of Ergos passes to its thralls).

Missions: **The Rite Waits** (the skull is the thralls': 365 days to keep the caldera, then the devil returns).

**Grows by** thralls (tributaries, then subjects), the burning around the caldera. **Quarrels by** dread, thralls breaking, the hunt for the skull. **The age:** dread; the Last Crowns: the East's courts court the devil; Fifth Age (proposed) **the Skull War**, if the devil has been slain and its skull is held. **AI:** takes thralls when dread is high. **Hooks:** `zin_pp_devil_add_dread`, `zin_pp_devil_skull_open`. **Interface:** dread, thralls, the skull's holder. Sigil: a horned skull over a lava pit (asset request). **Features:** a character whose death changes the realm, a global relic holder, a timed return, subjects by fear, an eruption spirit.

**Numbers (proposed):** thrall at dread 60; rite 365 days.

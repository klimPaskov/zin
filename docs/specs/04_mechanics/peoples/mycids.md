# Mycids: the Rings Under the Soil

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/mycids.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 2: the Mushroom Forest and the Gloam Rings in the Magical Lands. Mycids are monsters, not men with caps (answers 263, 267).

## Lore basis

- **Established:** the mycids of the Mushroom Forest are named in the vault; nothing more of their nature is canon.
- **Proposed:** the rings, the fruiting, the rot and every number.

## The system in a sentence

Mycids are one body under the soil: their **web** runs out beneath the neighbours' land unseen, it feeds on what dies above it, and where it is thick enough it **fruits**: rings of them rise in a night and the land is theirs.

## What the realm manages

- **Web** (state value `zin_pp_mycids_web`, 0 to 100) on own and neighbouring states: grows +2 a month, +5 in a state where a battle was fought (the rot of the dead), +3 in forest and marsh.
- **Spore-mind** (`zin_pp_mycids_mind`, 0 to 100): how far the realm thinks as one; low mind splits the rings (two realms of the people may then quarrel).

## How it acts

Category **The Web** (`zin_pp_mycids`):

- **Send Out Threads** (state target: a neighbour state): web +20.
- **Fruit** (state target: web 80+): a fairy ring rises: the state's owner loses compliance and gets attrition there; if the owner has no divisions in the state, `transfer_state` to the mycids (the ring holds it); otherwise a border war with the web's modifier.
- **Spore the Air** (at war, a state of web 50+): enemy organisation falls there for 60 days.
- **Join the Rings** (target: the other mycid realm, mind 70+ both): one web (`zin_pp_absorb` by consent).

Missions: **The Burning of the Rings** (a neighbour salts or burns a webbed state: web there to 0; 90 days to fruit elsewhere or mind -20).

The living answer: a realm with web 50+ on its land gets **Salt the Soil** (web -40, farms lose a level).

**Grows by** threads and fruiting (seizure of unguarded states, border wars), battlefields feeding the web, union of the rings. **Quarrels by** unseen threads, spore, salted soil. **The age:** quiet growth; the Last Crowns' battlefields feed the web; Fifth Age (proposed) **the Rot of the Old Fronts**: the web may cross any battlefield state of the great war. **AI:** threads toward forests and battlefields, fruits only unguarded states; never against tier A under the historical path. **Hooks:** `zin_pp_mycids_web_state`, `zin_pp_mycids_fruit_open`, `zin_pp_mycids_join_open`. **Interface:** the webbed states and their depth; sigil a ring of caps over a thread-web (asset request). **Features:** hidden state values on foreign states, `transfer_state`, border wars, state modifiers, a living-side answer, union.

**Numbers (proposed):** web +2 a month, +5 on battle states; fruit at 80; spore -20% organisation for 60 days.

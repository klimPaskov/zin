# Groonar (Stone Giants): the Stone Sleep and the Burying

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/groonar.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 2: Maruunos (Dark Lands, the Giant Forest), Hapos (Tritons Islands, the Hapos Mountains).

## The system in a sentence

Stone giants **sleep** whole seasons in the hills and wake to count their cairns; whatever **wakes them angry**, they **bury**, and the land of what they buried is theirs when they lie down again.

## What the realm manages

- **Sleep** (`zin_pp_groonar_sleep`, 0 to 100): +5 a month in peace, -30 when woken by an army in their states or a war. Deep sleep (70+) makes the realm's states very hard to take (enemy attrition, dig-in); awake (below 30), the giants fight with full strength.
- **Anger** (a tie `zin_pp_groonar_anger` on realms that woke them).

## How it acts

Category **Stone and Sleep** (`zin_pp_groonar`): **Lie Down** (sleep +30, nothing moves for a season); **Wake and Count** (sleep -40: the cairns counted, the giants' divisions ready); **Bury the Waker** (target: a realm with anger 50+: war goals, and every battle in the giants' land costs the waker double); **Take the Buried Land** (after a war against a waker: its border states where the battles were fought are claimed and pass to the giants at the peace as cairn-land); **Throw at the Hill** (state target: a neighbour's state: a stone-throw: its forts damaged, anger in reverse: the owner is warned).

Missions: **Woken Angry** (an army enters a sleeping realm's state: 60 days in which the giants' attack doubles).

**Grows by** burying wakers (war goals and claims), cairn-land kept. **Quarrels by** waking and anger, thrown stones. **The age:** long sleeps; the Last Crowns wake them; Fifth Age (proposed) **the Last Waking**, when all stone giants wake together. **AI:** sleeps unless woken. **Hooks:** `zin_pp_groonar_add_sleep`, `zin_pp_groonar_bury_open`. **Interface:** sleep and the wakers. Sigil: a standing stone grey on moss (asset request). **Features:** a sleep-wake cycle with defensive modifiers, grievance ties, war goals, claims at peace, `damage_building`.

**Numbers (proposed):** sleep +5 a month; woken -30; anger 50 for war.

# Ents: the Slow Rousing

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/ents.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 1: Kilinti in the Middle Lands (its forest peoples, men, are a minor people of the realm).

## Lore basis

- **Established:** the ents are the people of Kilinti Forest, ancient tree-folk, slow to rouse and nearly impossible to break; ents and the walking tree people never share a forest.
- **Proposed:** the rousing, the saplings, the axe-wrongs and every number.

## The system in a sentence

The ents are slow: every **axe-wrong** done to their forest and the forests around it is remembered, and when enough are remembered the ents are **roused** and march; in between they plant, and their **saplings** walk the forest's edge outward year by year.

## What the realm manages

- **Rousing** (`zin_pp_ents_rousing`, 0 to 100): +5 for each axe-wrong (a neighbour's state that was forest and lost a forest province's worth of building, a state beside Kilinti fought over, fire, a raid), -1 a month. At 50 the ents are **stirring** (defence and enemy attrition in their forest); at 100 they are **roused**: the March (below).
- **Saplings** (state value `zin_pp_ents_saplings`, 0 to 100) on neighbouring states with no factories: planted, they grow; at 100 the state is forest-walked and asks to join the forest.

## How it acts

Category **The Long Counsel** (`zin_pp_ents`):

- **Plant the Edge** (state target: a neighbouring state with no more than one factory): saplings +20.
- **The Forest Asks** (state target: saplings 100): `zin_pp_cede_offer`: the owner may give a wood-grown state for opinion and a promise of peace; refused, a claim.
- **Hold Long Counsel** (rousing 50+): the ents decide: rousing +30 (the march nears) or -30 (patience: a year of growth).
- **The March of the Trees** (rousing 100): war goals on the realm that did the most axe-wrongs, a timed spirit of strength and slowness, and every state it wins becomes forest-walked; after the march, rousing 0 and a long rest.

Missions:

- **Fire at the Edge** (a forest-walked state burns in a war; 60 days): drive off the burners or lose its saplings.

## How it grows

Saplings that walk outward (cession), the March (war goals), claims on refused woods.

## How it quarrels

Axe-wrongs remembered; the long counsel; the march.

## The age

- **Seeming peace:** planting and counsel.
- **The Last Crowns:** wars around Kilinti raise the rousing fast.
- **Fifth Age (proposed):** **the Re-wooding of the Middle Lands**: saplings may be planted in any emptied state of the broken Middle Lands within two states of the forest.

## AI and the historical path

AI plants every year, holds counsel toward patience unless rousing comes from war, marches only against the worst wronger. On the historical path the march stays within tier C targets.

## Realm trees: hooks

`zin_pp_ents_add_rousing`, `zin_pp_ents_plant_state` (state), `zin_pp_ents_march_open`, `zin_pp_ents_rewooding_open`.

## Interface

The panel: the rousing, the saplings at the edge, the wrongers remembered. Sigil: an old oak's knotted face (asset request).

## HOI4 features

A wrong-counter fed by on_actions (war, state changes), state values on foreign states, cession offers, war goals, timed spirits.

## Numbers (proposed)

Axe-wrong +5; rousing -1 a month; saplings +20 a planting, +2 a month to 100.

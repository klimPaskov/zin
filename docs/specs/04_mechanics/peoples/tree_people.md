# The Walking Tree People (Baelim): Rooting and Walking

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/tree_people.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md).
**Realms:** 1: Aenor Forest in the Middle Lands, the largest forest of the Middle Lands.

## Lore basis

- **Established:** the walking tree people of Aenor Forest are a people separate from the ents; ents and the walking tree people never share a forest; real trees grow from their crowns, conifers with trunks and branches (answer 262).
- **Proposed:** rooting, walking, the grove-moots and every number.

## The system in a sentence

The tree people **root** where they settle and **walk** when they must: a rooted grove holds its land like stone, and a walking grove can move a whole holding of the forest to new ground, so the forest's border is never quite where the map says.

## What the realm manages

- **Roots** (state value `zin_pp_baelim_roots`, 0 to 100) on the forest's states: grow each month in peace; a deep-rooted state (80+) cannot be taken by attack easily (defence, dig-in) and gives the people its supply.
- **Groves walking** (`zin_pp_baelim_walking`, 0 to 3): groves uprooted and on the move.

## How it acts

Category **Root and Walk** (`zin_pp_baelim`):

- **Uproot a Grove** (state target: own state with roots 40+): roots there to 0, a grove walks (a timed unit of the people's own, or walking +1).
- **Walk to New Ground** (a grove walking; state target: a neighbouring forest or wild state): the grove roots there: a wild state is settled (`zin_pp_settle_wild`); an owned forest state of another realm gets roots +30 and the grove's claim, and its owner is asked to let the grove stay (`zin_pp_cede_offer`, or a border war if the owner tries to cut it out).
- **Hold a Grove-Moot** (once a year): roots +10 everywhere, and the moot may elect a new eldest (realm life's elective custom).
- **Close the Forest** (at war): every deep-rooted state becomes a maze of trunks (enemy attrition and movement malus there for 90 days).

Missions:

- **The Axe at the Root** (a deep-rooted state is occupied; 90 days): walk the grove away (keep the people, lose the state's roots) or take it back.

## How it grows

Walking to new ground (settling wild forest, rooting in neighbours' woods and asking to stay), border wars when a grove is threatened.

## How it quarrels

Groves rooted in others' woods, the owner's axe, closed forests. The ents of Kilinti are kin in kind but never share a forest: the two peoples' saplings and roots never enter the same state.

## The age

- **Seeming peace:** roots and walks.
- **The Last Crowns:** Aenor's wars go round the forest or into it; closing the forest is the people's war.
- **Fifth Age (proposed):** **the Walking Forest**: after Aenor's fall, three groves walking together may root a new forest in an emptied state of the old Vale.

## AI and the historical path

AI walks a grove only when a neighbouring wild or forest state is free, closes the forest at once at war. On the historical path no rooting in tier A states.

## Realm trees: hooks

`zin_pp_baelim_roots_state` (state), `zin_pp_baelim_walk_open`, `zin_pp_baelim_close_open`, `zin_pp_baelim_walking_forest_open`.

## Interface

The panel: the rooted states, the groves walking. Sigil: a pine rising from a crowned head (asset request).

## HOI4 features

State values, settling wild land, cession and border wars, timed state modifiers on war, elective succession.

## Numbers (proposed)

Roots +3 a month; deep-rooted at 80: +20% defence, +25% dig-in; closed forest -20% enemy speed for 90 days.

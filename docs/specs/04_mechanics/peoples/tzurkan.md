# Tzurkan (Maze-Folk): the Mazes Across the Ways

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/tzurkan.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_tzurkan` (the Maze and the Horns) keeps the court; this system is the mazes' spread over the ways.
**Realms:** 3: Korrazek (Magical Lands), Murth-Doun (West Lands), Yaalkhoor (East Lands).

## The system in a sentence

The bull-headed folk build **mazes** across every gully and gorge they hold and charge to lead travellers through; a way that is mazed is theirs to open or shut, and **whoever enters unled is theirs**.

## What the realm manages

- **Maze** (state value `zin_pp_tzurkan_maze`, 0 to 100) on own and neighbouring hill, mountain and gorge states: a mazed state gives defence, enemy attrition and movement malus for anyone the Tzurkan have not led.
- **Led** (a tie `zin_pp_tzurkan_led` on realms that pay to be led).

## How it acts

Category **The Mazes** (`zin_pp_tzurkan`): **Raise a Wall** (state target: own or a neighbouring gorge state: maze +20; on a neighbour's land the owner sees walls rising and may tear them down (maze -30, a quarrel)); **Lead Them Through** (target: a realm whose armies or trade need the mazed ways: paid passage, military access for silver); **Shut the Maze** (target: a realm that refused to pay: its divisions in mazed states lose organisation each day); **The Unled Are Ours** (an enemy division in a mazed state at 80+ is surrounded: a chance each week to capture its general or destroy it, an event); **Wall In the Gorge** (a foreign state at maze 100: the owner cannot use it (no supply, no movement) and may cede it).

Missions: **Walls Torn Down** (a neighbour tears down a maze: 60 days to raise it again or answer with a border war).

**Grows by** mazes raised on the neighbours' ways until the ways are theirs (cession), paid passage that becomes tribute. **Quarrels by** walls torn down, mazes shut, the unled taken. **The age:** tolls; the Last Crowns: armies need the gorges; Fifth Age (proposed) **the Great Maze**, every way of a range mazed. **AI:** raises walls on its trade ways, leads every payer. **Hooks:** `zin_pp_tzurkan_maze_state`, `zin_pp_tzurkan_lead_open`. **Interface:** mazed states, payers. Sigil: a horned head at the heart of a maze (asset request). **Features:** state values that deny supply, sold military access, general capture events, cession.

**Numbers (proposed):** wall +20; unled capture 10% a week at 80; ceded at 100.

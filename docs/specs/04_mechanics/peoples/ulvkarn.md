# Ulvkarn (Moon-Cursed Clans): the Bite

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/ulvkarn.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the moon of the weekly magic tick (`global.zin_world_magic_week`: 2 is the full moon). The shared tree `shared_ulvkarn` (the Moon and the Clans) keeps the clans' moons; this system is the curse's spread.
**Realms:** 4: Ulvark and Ulw-Moruk (West Lands), Wulgruk (Dark Lands), Darkhere (Magical Lands).

## The system in a sentence

Whoever is bitten belongs to the clan: at the **full moon** the clans run into the neighbours' land, the **curse** spreads through every village they reach, and the cursed come home to the clan, by flight or by rising.

## What the realm manages

- **Curse** (state value `zin_pp_ulvkarn_curse`, 0 to 100) on own and neighbouring states: the share of the cursed.
- **Pack** (`zin_pp_ulvkarn_pack`, manpower drawn from the cursed).

## How it acts

Category **The Bite** (`zin_pp_ulvkarn`): **Run at the Full Moon** (full-moon week only; state target: a neighbour state: curse +15, a raid's worth of terror (stability of the owner falls)); **Take In the Bitten** (curse 40+ in a foreign state: pack +, manpower drawn from that state's cursed; the owner's recruitment there falls); **The Bitten Come Home** (curse 80+: the state rises for the clan (resistance to full against its owner; if the owner's garrison fails, the state is the clan's)); **Name the Newcomers** (the realm's own states: curse makes recruits: manpower).

The living answer (category visible to realms with curse 30+): **Silver and Wolfsbane** (curse -30 in a state, silver spent), **Hunt the Pack** (`start_border_war` against the clan's nearest state, with the hunters' bonus), **Try the Cure** (a long timed decision: curse -60, uncertain).

Missions: **The Hunters Come** (a realm hunts the pack: 90 days to break the hunt).

**Grows by** the bitten coming home (state risings), the pack's manpower. **Quarrels by** full-moon runs, silver, hunts. **The age:** monthly moons; the Last Crowns: war's chaos hides the runs; Fifth Age (proposed) **the Moon Kingdom**: a clan with three risen states may call the cursed of a whole land. **AI:** runs every full moon at the nearest weak state, the living buy silver at curse 40. **Hooks:** `zin_pp_ulvkarn_curse_state`, `zin_pp_ulvkarn_run_open`, for the living `zin_pp_ulvkarn_hunt_open`. **Interface:** cursed states, the pack. Sigil: a wolf's jaw under a full moon (asset request). **Features:** a moon-timed decision window, spreading state values, risings through resistance, a living-side category, hunts by border war.

**Numbers (proposed):** run +15 curse; rising at 80; silver -30 curse for 30 political power.

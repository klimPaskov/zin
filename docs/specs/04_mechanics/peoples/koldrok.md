# Koldrok (Ice Trolls): Rime and Thaw

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/koldrok.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the Cold Lands season clock (`zin_cold_winter_season`).
**Realms:** 4: Vestmurt, Torrum and Tinton (Cold Lands), Sheekhadar (East Lands). Ice trolls are blue or cyan and live in the cold lands (answer 265).

## The system in a sentence

Ice trolls grow a shell of **rime** in winter and come down for meat and iron; at the **thaw** they shed it and sleep under the glaciers, and whatever they took in winter they must hold through a summer of sleep.

## What the realm manages

- **Rime** (`zin_pp_koldrok_rime`, 0 to 100): +20 a deep-winter month, -25 a thaw month. Rime is the trolls' strength (attack, defence, winter attrition immunity); below 20 the trolls sleep (speed and organisation far down).
- **Winter-taken** (state flag on states taken in winter).

## How it acts

Category **Rime and Thaw** (`zin_pp_koldrok`): in the deep winter: **Come Down for Meat** (state target: a neighbour: a raid without war for manpower and food); **Break the Gate** (rime 60+, state target: a neighbour's state: `start_border_war` with the rime's bonus; the war is cancelled at the thaw if not won); **Take the High Ice** (a wild glacier or tundra state: settle). At the thaw: **Sleep Under the Ice** (the realm's divisions dig into winter-taken states: they hold them sleeping, defence up, attack nil); **Leave a Rime-Guard** (spend rime before the thaw: a garrison that keeps half its strength through the summer).

Missions: **Summer Raiders** (a neighbour attacks a winter-taken state in summer: 90 days to hold it asleep).

**Grows by** winter border wars, the high ice settled, winter-taken land kept through the summer. **Quarrels by** winter raids, summer revenge. **The age:** yearly; the Long Winters of the Cold Lands mechanic lengthen the trolls' season; Fifth Age (proposed) **the Endless Winter**, if the Long Winters return. **AI:** raids every winter, breaks a gate at 60 rime against weak neighbours. **Hooks:** `zin_pp_koldrok_add_rime`, `zin_pp_koldrok_gate_open`. **Interface:** rime, the season, the winter-taken states. Sigil: a glacier split by a blue fist (asset request). **Features:** a seasonal strength cycle, seasonal border wars cancelled at the thaw, raids, settling wild ice.

**Numbers (proposed):** rime +20 / -25 a month by season; gate at 60; asleep below 20 (-50% speed, -30% organisation).

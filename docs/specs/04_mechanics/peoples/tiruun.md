# Tiruun (Frost Giants): the High Road Tolls

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/tiruun.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the High Roads (K100).
**Realms:** 3: Oraunos (Cold Lands), Bruunar and Esiurth (East Lands).

## The system in a sentence

The frost giants keep the **high passes** and charge a **toll** on every road over them, in meat, iron or song; they are slow to anger and slower to forgive, and every unpaid toll is kept in the glacier's **memory**.

## What the realm manages

- **Passes kept** (state flag `zin_pp_tiruun_pass` on mountain-pass states held).
- **Glacier memory** (a tie `zin_pp_tiruun_memory` on realms that did not pay or did harm): grows slowly, never falls on its own.

## How it acts

Category **The High Roads** (`zin_pp_tiruun`): **Keep a Pass** (state target: a neighbouring pass state, wild or weakly held: settle or a cession for the realm's promise to keep the road open); **Charge the Toll** (target: any realm whose trade or armies use a kept pass: pay meat, iron or a song (a timed decision of three prices), or refuse: memory +10 and the pass closed to them); **Close the Pass** (target: a realm in memory 50+: its divisions cannot cross the kept passes, and its trade there stops); **The Glacier Remembers** (memory 100: war goals, and the giants' winter strength on that realm's land).

Missions: **A Road Forced** (an army forces a closed pass: 60 days to throw it back).

**Grows by** passes kept (settlement and cession), the glacier's war goals. **Quarrels by** tolls, closed passes, memory. **The age:** tolls; the Last Crowns: armies over the passes; Fifth Age (proposed) **the Keepers of All Roads**, the frost giants as wardens of the High Roads. **AI:** charges every user, closes on refusal, remembers. **Hooks:** `zin_pp_tiruun_pass_open`, `zin_pp_tiruun_memory_add`. **Interface:** passes and memory by realm. Sigil: a pass between two cairns (asset request). **Features:** tolls as ties, movement denial, slow grievance ties, war goals.

**Numbers (proposed):** toll 5 political power or 100 arms; memory +10 a refusal; war at 100.

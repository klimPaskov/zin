# Streimai (Tide-Dwellers): Wreck-Right and the Pilots' Due

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/streimai.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_streimai` (the Tide Tally) keeps the halls' inner count; this system is the tide-folk's hold on straits and shores.
**Realms:** 7: Vaemur (Middle Lands), Vatolt (Cold Lands), Dlomntod (Magical Lands), Sang Tilu and Rifaiwe (Tritons Islands), Tamoyyan and Nipalawun (Islands of the South).

## The system in a sentence

The tide-folk **pilot** every strait and **claim** every wreck: a realm that sails their waters pays the pilots' due or loses its ships to the rocks, and the shore between the tide-lines is theirs to take, one drowned field at a time.

## What the realm manages

- **Pilotage** (a tie `zin_pp_streimai_due` on realms that use the realm's straits and coasts).
- **Tide-hold** (state value `zin_pp_streimai_tide`, 0 to 100) on coastal states beside the realm's waters.

## How it acts

Category **The Tide-Line** (`zin_pp_streimai`): **Offer Pilots** (target: a naval realm near the realm's waters: it pays the due and its navy gets speed and safety there, or refuses and its ships there suffer attrition, the wreckers' rocks); **Claim the Wreck** (after a naval battle near the realm's waters: the sunk ships' equipment is salvaged, `equipment_capture` of the dead ships' stores); **Raise the Tide** (state target: a coastal neighbour state: tide +20, the owner's coastal infrastructure there falls); **Drown the Shore** (tide 80+: the low shore is flooded: the owner may cede it to the tide-folk, `zin_pp_cede_offer`, or keep a flooded, worthless state); **Settle a Bare Isle** (a wild coastal or island state: `zin_pp_settle_wild`).

Missions: **A Fleet Without Pilots** (a strong navy runs the straits without paying, 90 days: wreck it or let it be).

**Grows by** drowned shores ceded, bare isles settled, payers who become tributaries. **Quarrels by** the due refused, wrecking, raised tides. **The age:** dues and isles; the Last Crowns: navies need pilots; Fifth Age (proposed) **the Tide-League**, a sea-league of the tide halls. **AI:** offers pilots to every naval neighbour, drowns shores only of realms that refused. **Hooks:** `zin_pp_streimai_tide_state`, `zin_pp_streimai_pilots_open`. **Interface:** payers, the tide-held shore. Sigil: a wave breaking on a wreck (asset request). **Features:** naval attrition ties, salvage, coastal state values, cession, settling isles.

**Numbers (proposed):** due 4 political power a month; refusers' ships -10% organisation in the realm's sea zones.

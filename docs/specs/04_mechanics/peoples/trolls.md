# Trolls: the Crossings and the Biggest

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/trolls.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree of the troll lands (`shared_troll_lands`: nights kept, stones, payers) keeps the hold's inner year; this system is how trolls hold land against others.
**Realms:** 3: the Troll Forest in the Dark Lands, Moggrum in the North Lands, Hullbrum in the Cold Lands. The ice trolls (Koldrok) are their own people with their own spec.

## Lore basis

- **Established:** trolls are brutal, hardy, hungry and hard to command; Smash, a troll king, rules his own realm only, not every troll.
- **Proposed:** the crossings, the weighing and every number.

## The system in a sentence

Trolls sit on the **crossings**, the fords, bridges and passes every road needs, and take a toll or a traveller; and a troll realm is ruled by **the biggest**, so a bigger troll from outside can simply walk in and take it.

## What the realm manages

- **Crossings held** (state flag `zin_pp_trolls_crossing` on states with a river crossing, a pass or a strait the troll realm holds or sits on): each gives toll (silver) from every trading neighbour and supply denial to enemies passing.
- **Bulk** (`zin_pp_trolls_bulk`, 0 to 100): the ruler's size and fear; meat, tolls and won fights raise it; a lost fight halves it.

## How it acts

Category **The Crossings** (`zin_pp_trolls`):

- **Squat on a Crossing** (state target: a neighbouring state with a river crossing or pass whose owner has few divisions there): `start_border_war` over that state only; won, the state is the trolls' and a crossing.
- **Take the Toll** (target: a realm whose trade or armies pass a held crossing): an event at the target: pay (silver monthly, a tie), refuse (the crossing closes to them: their divisions moving through suffer attrition, a cause for the trolls).
- **Weigh the Chiefs** (target: a troll realm beside the realm, at peace): the bigger takes the smaller (`zin_pp_absorb` under the free course, `zin_pp_bind_subject` otherwise); the weighing is bulk plus divisions plus a roll.
- **Eat the Toll-Breaker** (a refuser's divisions or caravan caught at a crossing): bulk +15, equipment taken.

Missions:

- **A Bigger One Comes** (a troll realm with more bulk borders the realm; 120 days): grow bigger or bow (subject).

## How it grows

Squatting on crossings (border wars over one state), the weighing (union by size), tolls turned into tributaries.

## How it quarrels

Tolls and closed crossings, border wars over bridges, the weighing.

## The age

- **Seeming peace:** tolls and crossings.
- **The Last Crowns:** every army needs the crossings; the trolls sell passage (military access for silver) or close them.
- **Fifth Age (proposed):** **the Bridge-King**: a troll realm holding five crossings may be called the Bridge-King of its land (a cosmetic tag and a toll on every trade route of the region).

## AI and the historical path

AI squats only on crossings with weak garrisons, tolls every neighbour that trades, weighs only when bigger. Historical path: no squatting on tier A or B states.

## Realm trees: hooks

`zin_pp_trolls_add_bulk`, `zin_pp_trolls_squat_open`, `zin_pp_trolls_toll_open`, `zin_pp_trolls_weigh_open`, `zin_pp_trolls_bridge_king_open`.

## Interface

The panel: the crossings held, who pays, the ruler's bulk. Sigil: a troll's fist on a bridge stone (asset request).

## HOI4 features

`start_border_war`, tolls as ties and timed ideas, military access sold, peaceful union, attrition on refusers, a cosmetic tag.

## Numbers (proposed)

A crossing: 5 political power a month in tolls from each payer; refusers' divisions -10% organisation recovery near the crossing; weighing score bulk + 5 x divisions + roll 0 to 40.

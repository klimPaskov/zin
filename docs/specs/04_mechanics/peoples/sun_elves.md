# Sunhot Elves: Sanctuary and Restraint

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/sun_elves.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the Lands of the Sun mechanic ([../lands_of_the_sun.md](../lands_of_the_sun.md): Lerion's counsel, the Noon Council).
**Realms:** 7: the Lands of Light, Igara, Yeni Alang and Tor Luni in the Lands of the Sun; Elvana, Ihuj and Soyano in the Islands of the South.

## Lore basis

- **Established:** the Sunhot elves are over three metres tall and among the strongest and most peaceful folk of Aoaz; elves are immortal Great Folk.
- **Proposed:** restraint, sanctuary, the wrath and every number.

## The system in a sentence

The strongest folk of Aoaz grow by **not** using their strength: their **restraint** is their standing, the weak come to them for **sanctuary** and stay as protected realms, and if a sanctuary is struck the restraint breaks into a **wrath** that is terrible and short and costs them dearly after.

## What the realm manages

- **Restraint** (`zin_pp_sun_restraint`, 0 to 100, start 80): +1 a month at peace, -5 a month at a war the realm started, unchanged at a war of defence. Restraint gives the realm its standing: opinion of every realm, the Noon Council's weight, and sanctuary's pull. Below 40 the realm is feared, not trusted.
- **Sanctuaries** (a tie `zin_pp_sun_sanctuary` on protected realms).

## How it acts

Category **Sanctuary** (`zin_pp_sun`):

- **Open a Sanctuary** (target: a small realm of any people beside the realm or across one sea, under threat or at war it did not start): an event at the target: accept protection (a guarantee, then after two years a subject of high autonomy, the protected keep their crown and laws) or decline.
- **Shelter the Fleeing** (when a neighbour's war sends refugees: a realm capitulates nearby): manpower and a population of the fallen in the realm's border state; the fallen realm's court in exile may be housed here (realm life G9).
- **Send the Sun-Wardens** (restraint 60+, target: a sanctuary at war): an expeditionary force of the realm's best divisions to the sanctuary, restraint unchanged (defence of a sanctuary is not a breach).
- **Grant the Land** (target: a sanctuary that has stood five years): the sanctuary's own neighbouring wild land is settled in its name by the realm's builders (`zin_pp_settle_wild` for the sanctuary).
- **The Sun's Wrath** (event, not a decision): when a sanctuary or the realm itself is attacked by a realm the Sunhot elves did not provoke, the realm may let its restraint go: restraint to 0, a timed spirit of great attack and breakthrough for a year, war goals on the attacker. After the wrath, **the Long Penance** spirit (no offensive war goals, slow restraint) until restraint is 60 again.

Missions:

- **The Sanctuary Asks** (a protected realm is invaded; 30 days): send the wardens or loosen the bond (the sanctuary may leave).

## How it grows

Sanctuaries (protected subjects that may in time ask to join the realm by their own vote, an annexation by consent), shelter of the fleeing (land and people), land granted to sanctuaries, and the wrath's war goals on an attacker.

## How it quarrels

Rarely, and openly: the protector's word, the wrath and its penance, the Noon Council's counsel ignored.

## The age

- **Seeming peace:** sanctuaries open; no wrath without an attack.
- **The Last Crowns:** refugees from the great war come south; sanctuaries are struck.
- **Fifth Age (proposed):** **the Noon Charter**: a realm with three sanctuaries and restraint 90+ may found a league of sanctuaries (a faction of the protected and the protectors, the Noon Council's shape in the Fifth Age).

## AI and the historical path

AI opens sanctuaries to the weakest neighbours under threat, sends wardens when a sanctuary is losing, lets the wrath go only for an attack on its own land or a sanctuary of five years. Gala and Lerion's beats are the Lands of the Sun mechanic's; this system touches the Sunhot realms only.

## Realm trees: hooks

`zin_pp_sun_add_restraint`, `zin_pp_sun_sanctuary_open`, `zin_pp_sun_wardens_open`, `zin_pp_sun_charter_open`.

## Interface

The panel: restraint with its standing, the sanctuaries, the penance. Sigil: an open hand under a sun (asset request).

## HOI4 features

Guarantees and subjects of high autonomy, expeditionary forces, refugee manpower, realm life's exile courts, a timed wrath spirit and penance, war goals, a faction.

## Numbers (proposed)

Restraint +1 a month in peace, -5 a month in an offensive war; wrath: +30% attack and breakthrough for 365 days; a sanctuary of five years may vote to join.

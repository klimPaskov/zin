# Giants: the Contest of Stones and the Hire of Hands

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/giants.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree of the giant holds (`shared_giant_holds`: cairns raised and halls asleep) keeps the holds' inner count; this system is the giants' dealings with the realms around them.
**Realms:** 3: Hirolon in the Middle Lands, Nivaros in the Cold Lands, Hoorunoron in the Dark Lands.

## Lore basis

- **Established:** the giants of Hirolon hold a sovereign giant kingdom that treats with Aenor; the Titanos ice giants and the Forgotten Giants are named; a single giant is worth a company of men. Giants are rough and primitive, not noble or polished (answer 261).
- **Proposed:** the contest, the hire, the treaty-stones and every number.

## The system in a sentence

Giants are few and settle borders the giants' way, by a **contest** at the boundary stone that the small folk around them have learned to accept; they **hire out** their hands to break walls for others; and every **treaty-stone** they have set stands as a promise both sides fear to break.

## What the realm manages

- **Name** (`zin_pp_giants_name`, 0 to 100, start 50): how far the giants' word and strength are known. Contests won, walls broken and treaties kept raise it; breaking a treaty-stone falls it by half.
- **Treaty-stones** (a tie `zin_pp_giants_stone` on neighbour realms): a stone set between the giants and a realm: neither raises a hand against the other; a broken stone is the giants' war.

## How it acts

Category **The Stones** (`zin_pp_giants`):

- **Call a Contest of Stones** (state target: a border state of a neighbour, not of a realm under a treaty-stone): an event at the owner: meet the contest (a seeded throw, the giants' name against the owner's best general and army size; the winner keeps or takes the state, `transfer_state` by the contest's word), refuse (a cause for the giants and name +5), or pay (silver and the border stays).
- **Hire Out the Hands** (target: a realm at war that asks): a giant company (an expeditionary unit or the warfare spec's siege giants) serves the buyer for a year; name rises with each fort it breaks.
- **Set a Treaty-Stone** (target: a neighbour with opinion 25+): a non-aggression for twenty years and trade; Hirolon's treaties with Aenor are stones from the start.
- **Climb the Empty Heights** (state target: a wild mountain state beside the realm): `zin_pp_settle_wild`, slow (a year) and only with name 40+.
- **Answer the Broken Stone** (a stone was broken): war goals on the breaker for every giant realm, and a timed spirit of rage.

Missions:

- **The Long Sleep Comes** (the giant holds' sleepers past half, or name below 20; 180 days): hold a great contest or win a war, or the realm sleeps (army speed and production down for a year).

## How it grows

Contests of stones at the border, climbing the empty heights, the hire's pay and name, and the broken stone's war.

## How it quarrels

Contests, refusals that give causes, broken stones; never raids.

## The age

- **Seeming peace:** contests between giants and small realms; treaty-stones.
- **The Last Crowns:** every warring power wants the hands; Hirolon's stones with Aenor are tested (the Aenor court's fall may break them).
- **Fifth Age (proposed):** **the Giants' Moot of Stones**: the three giant realms may meet once (if each has name 60+) to set a shared border-stone against all others (a defensive faction of giants).

## AI and the historical path

AI calls contests only against realms it outnumbers in name and divisions, hires out when at peace, sets stones with its strongest neighbours. On the historical path no contest against tier A or B realms.

## Realm trees: hooks

`zin_pp_giants_add_name`, `zin_pp_giants_contest_open`, `zin_pp_giants_hire_open`, `zin_pp_giants_stone_set` (target), `zin_pp_giants_moot_open`.

## Interface

The panel: name, the stones and with whom, the hands abroad. Sigil: a rough standing stone cracked by a hand (asset request).

## HOI4 features

Contest events with seeded rolls and `transfer_state`, expeditionary forces, non-aggression and trade through opinion and the diplomacy spec's pacts, causes of war, a defensive faction, missions.

## Numbers (proposed)

Contest: giants' score name + 10 x giant divisions + roll 0 to 50 against owner's 3 x best general skill + divisions in the state x 5 + roll 0 to 50; treaty-stone 20 years.

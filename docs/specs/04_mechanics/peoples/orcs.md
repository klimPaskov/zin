# Orcs: the Ring and the Hunger

**Status:** proposed, 27 November 2026; built in the generator (tranche 1, `tools/content/modules/peoples/orcs.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the Dark Lands mechanic ([../dark_lands.md](../dark_lands.md): Goldoroth's horde, the Iron Yoke, the free holds and the Free Moot) and the shared tree of the orc warbands (`shared_orc_warbands`, the Moot Fire), and duplicates neither.
**Realms:** 15: Dark Gate, Belonton, Bordon, Dreson, Dulundur, the Darks, Skragdurg, Dun, Britadon, the Wild Lands and Brakurg in the Dark Lands; Ghurgorak and Zarghoroth in the Magical Lands; Skurmoroth in the Middle Lands; Portogalor, the ice orcs of the Cold Lands (cyan-skinned and red-haired, answer 268).

## Lore basis

- **Established:** orcs are many, fierce and quarrelsome and bound to no crown; monster societies are independent and diverse, never one obedient faction; Goldoroth's orc clans are its host (K79).
- **Proposed:** the hunger, the ring, the gathering, the tusk-tribute and every number.

## The system in a sentence

An orc hold is never still: its **hunger** grows in peace and must be fed with raids, tribute or war; its chief holds the hold only while he wins in the **ring**, where whole holds are won and lost; and when hunger and a great chief meet, the holds **gather** into a horde that moves.

## What the realm manages

- **Hunger** (`zin_pp_orcs_hunger`, 0 to 100, start 40): +3 a month in peace, +1 at war, -2 when a raid succeeds, -15 for a won border war, -25 for tribute paid in full. Above 60 the hold fights harder (attack, less war-support loss) but its stability falls; above 85 the **Turning on Itself** mission begins.
- **The chief's standing** (`zin_pp_orcs_standing`, 0 to 100, start 50): won challenges, raids and wars raise it; losses and a hungry hold lower it. It decides the ring.

## How it acts

Category **The Ring** (`zin_pp_orcs`):

- **Raid** (state target: a neighbour's state, not a realm of the same Gathering): `zin_pp_raid_state` for arms and meat (equipment and manpower); hunger -8; the victim may answer with realm life's cause. A raid on a realm that pays tusk-tribute breaks the tribute.
- **Demand Tusk-Tribute** (target: a weaker neighbour of any people): an event at the target: pay (a tie `zin_pp_orcs_tribute`: the payer loses a share of its factories' output, the hold's hunger falls each month the tribute is paid), refuse (a cause for the hold and hunger +10), or buy a year (silver once).
- **Challenge the Chief** (target: an orc realm beside the hold, at peace with it): the ring. The challenger's standing, divisions and the chiefs' generals' skill against the defender's, with a seeded roll; an event shows the fight. The winner takes the loser's hold: under the free course `zin_pp_absorb`, otherwise `zin_pp_bind_subject` (a hold-bound subject). The loser who survives keeps a court in exile (realm life G9). A hold may refuse the ring at the price of standing -20 and hunger +10 for its own chief.
- **Blood-Ring Feud** (target: a neighbouring hold that refused a challenge): `start_border_war` over a border state; the loser pays in standing.
- **Feast the Holds** (spends standing): hunger -20, opinion of every orc realm in the Gathering.
- **Call the Gathering** (standing 80+, hunger 60+, at least two holds bound to the realm): the Great Gathering (below).

Missions:

- **Turning on Itself** (hunger 85+; 90 days): feed the hold (a raid, a war, tribute) below 70, or a rival chief rises (a civil war of the hold where the tag budget allows, otherwise standing -30 and a new ruler).
- **A Challenger at the Ring** (a challenge is issued against the hold by an AI rival; 30 days): accept (the ring), or refuse.

Events (`zin_pp_orcs`): the ring fight (three outcomes), the raid's return, the tribute paid, the tribute refused, the bones of the old chief, the hungry winter, the Gathering called, the Gathering breaks, the horde moves.

## How it grows

1. **The ring** wins holds without war.
2. **Tusk-tribute** turns weak neighbours into payers, and a payer that misses the tribute twice gives a cause.
3. **The Great Gathering** (people-wide, `zin_story_tick_peoples`): the caller founds a faction of the orc holds that join (each hold with hunger 50+ is asked; a bound hold always comes); the Gathering's leader gets the cosmetic tag **the Horde of <chief's name>**-style name (proposed: "the Gathered Holds"), war goals on the strongest non-orc neighbour, and a timed spirit. The Gathering lasts while it wins: a lost war breaks it, every hold back to itself.
4. **The horde moves** (Gathering only, after a won war): `zin_pp_migrate` of the leader's capital to the conquered land; the old seat is left to a bound hold.
5. **Settling wild land:** a hold with hunger 70+ may **Take the Empty Hills** (a wild state beside it).

## How it quarrels

Raids, tribute demanded and refused, the ring, blood-ring feuds, the turning on itself. Goldoroth's orc clans are its host, not its people: Goldoroth is not challenged in the ring, but its Iron Yoke may bind a hold, and a bound hold's hunger is fed by Goldoroth's wars (the Dark Lands mechanic's sway).

## The age

- **Seeming peace:** raids, tribute and the ring; no Gathering before the Last Crowns.
- **The Last Crowns:** the Gathering may be called; Volgan's agents (the Dark Lands mechanic) court a Gathering's leader with a pact.
- **Fifth Age (proposed):** **the Long Gathering**: a Gathering that has lasted five years may swear itself a realm (the formable **the Gathered Holds**, all bound holds annexed); or the holds scatter, and the hunger of the broken Middle Lands draws hordes west (raid targets open across the strait).

## AI and the historical path

AI raids in its R-code window, demands tribute from realms it outnumbers threefold, challenges only when its standing and divisions are higher, calls the Gathering only under the free course or after `zin_war_of_last_crowns`. On the historical path the ring binds (never annexes) and the Gathering waits for the Last Crowns.

## Realm trees: hooks

`zin_pp_orcs_add_hunger`, `zin_pp_orcs_add_standing`, `zin_pp_orcs_ring_open`, `zin_pp_orcs_tribute_open`, `zin_pp_orcs_call_gathering`, `zin_pp_orcs_empty_hills_open`. The Moot Fire of `shared_orc_warbands` feeds the hunger: its feast lowers hunger by the goodwill it gives.

## Interface

The panel: hunger and standing as bars; the holds bound to the realm; the tributaries; the Gathering's members. Sigil: a ring of tusks (asset request).

## HOI4 features

Targeted decisions, raids without war, `start_border_war`, peaceful annexation and subjects, a faction, a cosmetic tag, capital moves, civil war, realm life's exile courts, missions.

## Numbers (proposed)

Hunger +3 a month at peace; raid -8 and 300 arms and 2,000 men for the raider; tribute 5% of the payer's output and -3 hunger a month; the ring: score = standing + 2 x divisions ratio (capped) + 5 x general skill + a roll of 0 to 40, the higher wins; Gathering lasts until a capitulation or a white peace.

## Open questions

1. Do the ice orcs of Portogalor gather with the Dark Lands holds? Proceeds on: they hold their own ring and gather only with orcs they border.

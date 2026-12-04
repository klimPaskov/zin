# Dwarves: Holds and the Delving

**Status:** proposed, 27 November 2026; built in the generator (tranche 1, `tools/content/modules/peoples/dwarves.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the deep past's Stone Road ([../deep_past.md](../deep_past.md), Gromatrak) and K222's powder (the delving holds' event `powder_offered`).
**Realms:** 9: Kunhrim and Brekund in the Middle Lands; Hrakbrund, Lomkerm and Horrost in the North Lands; Brundahrim, Gromkerm, Daskund and Ronbo in the West Lands.

## Lore basis

- **Established:** dwarves are mortal Common Folk who hold the great mountain ranges of the West and North Lands and the range of the Great Wall; they live under mountains and hills, never on a sea or great-lake shore (FRAME rule 2); the dwarves' realm of the deep past was Gromatrak, the Stone Road.
- **Proposed:** the delving, the deep things, the Stone Road remade, the ledger and every number.

## The system in a sentence

A dwarven hold grows **down** before it grows out: each hold-state is **delved** deeper for its metals and room, the deeper levels wake things best left asleep, and the old **Stone Road** between the holds can be dug open again until the holds stand as one under the mountains.

## What the realm manages

- **Delving** (state value `zin_pp_dwarves_depth`, levels 0 to 5) on every mountain or hill state of the realm. Each level is a work of years (a timed decision); it gives a resource (iron, then steel's ores, then the rarer ores the economy spec names), a building slot, and at levels 3 and 5 a roll for a **deep thing**.
- **The Ledger** (`zin_pp_dwarves_ledger`, a tie on other realms): what each realm owes the hold, in trade unpaid or wrongs done (a raid, a tunnel, a broken treaty). A realm in the ledger at 50 owes a **reckoning**.

## How it acts

Category **The Holds** (`zin_pp_dwarves`):

- **Delve Deeper** (state target, own mountain or hill state, 180 days, political power and arms): depth +1 and its yield.
- **Open a Lost Hall** (state target: a wild mountain state beside the hold, or a state of another owner that was a hold of Gromatrak in the deep past): `zin_pp_settle_wild` on a wild state; on an owned state, a claim and `zin_pp_cede_offer` (the owner may sell it for arms and silver).
- **Dig the Stone Road** (target: another dwarven realm; a road segment is a two-year work for each state between them): when the segment is done the two holds are **road-linked** (flag pair): a defensive faction of the road (`zin_pp_dwarves_road` faction, created by the first link), shared supply, and Stone Road reinforcement (the High Road's reinforcement rule, K100, applies on the road).
- **Sell the Powder** (once the hold knows black powder, `zin_gunpowder`, K222; F18): the hold offers the making of powder to a realm without it that borders it, shares its league, is at war, or is in its ledger. The buyer's own event (`zin_pp_dwarves.12`) asks 60 authority and puts 30 on the ledger in the hold's favour; the buyer learns powder (`zin_gunpowder` and `zin_delving_powder_buyer`, a siege research bonus) and may research Black Powder itself. A refusal closes the door for three years. A hold makes at most two sales, one every three years, so powder stays rare. The delving holds tree's own sale (`zin_shared_delving_holds.2`, the focus Sell the Powder) stays as it is: its focuses sell to the realms they name, and this verb is the system's sale to anyone else.
- **Call the Reckoning** (target: a realm in the ledger at 50+): an event at the target: pay (arms, silver, a state the ledger names), or refuse: a cause for the hold, and every road-linked hold may join (the faction's call).
- **Seal the Deep** (state target, after a deep thing): depth -1 and the thing sealed for a generation.

Missions:

- **Something Woke** (a deep thing at level 3 or 5; 120 days): the hold must send a host into the deep (keep divisions in the state, lose manpower each week) or seal it; if it fails, the state loses its depth and a monster host (a hostile unit of the dark, or the state's buildings damaged) comes up.
- **Tunnels from Below** (goblin warrens of 40+ under a hold state): fill them (arms), flood them (depth -1), or **Hunt the Warren** (`start_border_war` against the goblin realm's state the tunnel came from).

## How it grows

Opening lost halls (settling wild ranges and buying or claiming the deep past's holds), the reckoning (a state or a cause), the Stone Road (a faction of holds), and in the Fifth Age the Stone Road Remade.

## How it quarrels

The ledger and its reckonings, tunnels found, goblin and deep-mole diggers, the dwarf goblins who squat in spent mines (their spec), the price of powder.

## The age

- **Seeming peace:** delving, the ledger, the first segments of the road.
- **The Last Crowns:** powder sells; the road's faction defends its members; the reckoning may be called against a realm at war.
- **Fifth Age (proposed):** **the Stone Road Remade**: when every dwarven hold of one range (West, North or the Wall) is road-linked, the eldest hold may proclaim it (formable, cosmetic tag "the Stone Road", the road-linked holds offered union as subjects first and annexed only by their own consent); and the deepest level, 6, opens for a hold of the Road.

## AI and the historical path

AI delves its best state first, digs the road toward its nearest dwarven neighbour, sells powder to its friends, calls a reckoning only at 70+. On the historical path the reckoning never gives a cause against tier A realms.

## Realm trees: hooks

`zin_pp_dwarves_delve_state` (state), `zin_pp_dwarves_ledger_add` (target), `zin_pp_dwarves_lost_hall_open`, `zin_pp_dwarves_road_open`, `zin_pp_dwarves_reckoning_open`, `zin_pp_dwarves_remade_open`.

## Interface

The panel: each hold state with its depth and what lies below; the road's links; the ledger, realm by realm. Sigil: a pick over a stair going down (asset request).

## HOI4 features

Timed decisions, `add_resource`, `add_extra_state_shared_building_slots`, a defensive faction, missions, cession offers, causes of war, `start_border_war`, a formable with a cosmetic tag, the High Road's reinforcement.

## Numbers (proposed)

Delve: 180 days, 50 political power and 200 arms a level; yields per level +4 iron, +2 steel-ore (the economy's resource names), +1 slot at 2 and 4; deep thing 20% at level 3, 40% at level 5; road segment 730 days; reckoning at 50.

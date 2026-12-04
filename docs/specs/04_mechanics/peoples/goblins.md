# Goblins: the Warrens Below

**Status:** proposed, 27 November 2026; built in the generator (tranche 1, `tools/content/modules/peoples/goblins.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree of the warrens (`shared_warrens`, the Lamp of the Warren and its luck) keeps the warren's inner life; this system is the goblins' dealings with the land and the neighbours above them.
**Realms:** 12: Burrikkrit, Krittik, Skribik, Rikskrit and Glitritik in the Magical Lands; Glimkit in the West Lands; Burnikit and Duskit in the Dark Lands; Glimzit in the sheltered valleys of the southern Cold Lands; Burndrik in the East Lands; Kamu Lamo and the Lunts in the Islands of the South.

## Lore basis

- **Established:** goblins are their own people, not orcs; they avoid the deep cold but hold sheltered valleys of the southern Cold Lands; the hobgoblin king of the goblin card rules his own realm only.
- **Proposed:** the warrens under the neighbours, the brood, the undermining and every number.

## The system in a sentence

Goblins dig: their **warrens** run out under their own land and on under the neighbours', and a state that is tunnelled through can be raided from below, undermined and finally risen into; their **brood** grows faster than any warren can hold and spills out as settlers, hirelings and trouble.

## What the realm manages

- **Warren depth** (state value `zin_pp_goblins_warren`, 0 to 100) on the realm's own states and on any neighbouring state its tunnels reach. On its own land it gives supply, shelter (less damage from strategic bombing and raids) and recruitable population; under a neighbour's state it gives the goblins sight there and the means to act.
- **Brood** (`zin_pp_goblins_brood`, 0 to 100, start 50): +4 a month, -20 for every band hired out, every settlement and every rising. Above 75 the warrens are crowded (stability falls); at 100 **the Spill**.

## How it acts

Category **The Warrens Below** (`zin_pp_goblins`):

- **Dig Outward** (state target: a neighbouring state of any owner, or a wild state): warren +20 there; three digs at once at most. An owner with forts or a dwarven, gnomish or deep-mole realm may find the tunnel (an event at the owner: collapse it, flood it, or let it be for a price).
- **Raid from Below** (state target: warren 40+): `zin_pp_raid_state` without war or a border to cross, aimed at the state's stores (equipment) or its factories; the victim learns who it was only with an intel roll.
- **Undermine** (state target: warren 70+): the state's forts and anti-air lose a level and its defenders a timed malus; the next border war there starts with the goblins' modifier doubled.
- **Rise Out of the Ground** (state target: an undermined state): `zin_pp_border_war` from below with the warren's modifier; the defender's dig-in counts for nothing.
- **Hire Out a Band** (target: any realm at war that will pay): brood -20; the buyer gets goblin infantry (a unit template the warfare spec owns, or manpower and light equipment), the goblins get silver (political power and arms).
- **Send Out the Spill** (brood 75+): `zin_pp_settle_wild` on a wild state beside the warrens, or a **seep** into a neighbour's tunnelled state: the state gets goblin dwellers (state flag `zin_pp_goblins_seeped`, more resistance for its owner, local recruitment for the goblins), and after three years a seeped state with warren 80+ may **Ask for Its Own** (a rising that hands it to the goblins if the owner's garrison fails, through resistance).

Missions:

- **The Spill** (brood 100; 60 days): send the brood out by any of the ways above, or the warrens fight among themselves (a civil war where the tag budget allows; otherwise stability -15 and brood 60).
- **Tunnel Found** (a neighbour found and flooded a tunnel; 90 days): dig again elsewhere, pay the blood-price, or answer with a raid.

## How it grows

Digging outward, rising out of the ground (border war), the seep and its rising, settling wild land, and selling bands for silver that buys the next dig.

## How it quarrels

Raids from below, tunnels found and flooded, blood-prices, the spill into a neighbour's land. Dwarves, gnomes and deep-moles meet goblin tunnels under their own holds: the dwarves' delving and the deep-moles' under-roads read `zin_pp_goblins_warren` and each has its answer.

## The age

- **Seeming peace:** dig, raid from below, hire out, spill.
- **The Last Crowns:** every warring realm is a buyer; rising out of the ground is open against any realm at war.
- **Fifth Age (proposed):** **the Under-Kingdom**: a goblin realm whose warrens run under eight states of other realms may claim them all as one under-realm (claims everywhere its warren is 80+, and a cosmetic tag), and the broken Middle Lands' empty cellars and mines draw the brood west.

## AI and the historical path

AI digs toward its richest neighbour, raids from below in its R window, undermines only before a planned border war, hires out whenever the brood is above 60. On the historical path no rising out of the ground against tier A or B realms.

## Realm trees: hooks

`zin_pp_goblins_add_brood`, `zin_pp_goblins_dig_state` (state), `zin_pp_goblins_rise_open`, `zin_pp_goblins_seep_open`, `zin_pp_goblins_hire_open`, `zin_pp_goblins_underkingdom_open`. The warren's luck of `shared_warrens` adds to the raid from below's success.

## Interface

The panel lists the realm's warrens and those under the neighbours with their depth, the seeped states and the brood. Sigil: a lamp in a tunnel mouth (asset request).

## HOI4 features

State-target decisions on foreign states, state dynamic modifiers, raids without war, `damage_building`, `start_border_war`, resistance and compliance, missions, a civil war, mercenary manpower and equipment transfers, intel, a cosmetic tag; native tunnel raids in the second tranche.

## Numbers (proposed)

Dig +20 (cost 25 political power); raid from below 200 arms or a factory damaged; undermine -1 fort level and -15% defence for 90 days; seep: +10% resistance for the owner; a band costs 20 brood and pays 50 political power and 200 arms.

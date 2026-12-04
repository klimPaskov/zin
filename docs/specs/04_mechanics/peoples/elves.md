# Elves: the Song of the Woods

**Status:** proposed, 27 November 2026; built in the generator (tranche 1, `tools/content/modules/peoples/elves.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Sits beside the Magical Lands mechanic ([../elves_wall_and_dragons.md](../elves_wall_and_dragons.md): the Kinship, the Kindred of the Woods, the Elven Refusal, the Wall Accord), which it reads and never duplicates.
**Realms:** 16: the Magical Forest, Herrodon, Andos Enda, Nolorim, Lccimio, Eldafaen, Yavieth, the Living Forest, Vardorn, Eldalaeth, Luniwelo and Naelmora in the Magical Lands; Dunelaeth and Nerivaellora in the Middle Lands; Gala and the God Forest in the Lands of the Sun.

## Lore basis

- **Established:** elves are immortal Great Folk of the forests: few, patient, long-sighted; the Magical Forest's elves are peaceful and democratic; the Gala elves came from Lao under Lerion; elves and men are estranged since Edran's attack and the Elven Refusal stands; elven powers can command dragons; Elzon never conquered the Magical Lands.
- **Proposed:** the song, the joining of houses, the wanderers and every number.

## The system in a sentence

Elves do not conquer land: they **sing** it. The woods they tend wake, the waking spreads into the neighbours' forests, and where a wood remembers the elves it may be asked home; between elven realms the old **kin-memory** lets houses join.

## What the realm manages

- **Song** (state value `zin_pp_elves_song`, 0 to 100) on every forest, jungle and woodland state the realm holds, rising each month in peace (more with a sung grove decision, less at war in that state, nothing in a state the realm does not control). A sung state gives the elves supply, defence and enemy attrition there; at 100 it is **awake**: impassable to an enemy's supply for a season after a battle (a state modifier on the attacker's side).
- **Kin-memory** (`zin_pp_elves_memory`, 0 to 100, start by realm: the Magical Forest 80, Gala 90, the others 50 to 70): how near the realm is to the old bonds of the elven houses. It rises with the Kinship of the Magical Lands mechanic, with wanderers come home, with a Joining; it falls with years of war against elves and with Andos Enda's and Herrodon's rivalry.

## How it acts

Category **The Song of the Woods** (`zin_pp_elves`):

- **Sing the Grove** (state target, own forest state): song +25 there, a year's cooldown per state.
- **The Wood Remembers** (state target: a foreign forest state beside the realm with song 60+): `zin_pp_cede_offer` to its owner. Men's realms weigh the Refusal: the owner may cede for a pact of friendship and opinion, refuse (the elves keep a claim; no cause), or ask a price in silver. An elven owner cedes at once if its memory is 70+.
- **Send a Wanderer** (target: a realm of any people the Refusal allows: not at war with elves, not in the Deliverer's league): a tie `zin_pp_elves_wanderer` on the target for three years; the target gets a named elven advisor (an advisor role of the elves' pool) or a general, and opinion of the elves; when the wanderer comes home the realm gains memory +5 and the intel of the target (`add_intel` if the build has it, otherwise a decryption bonus for a year).
- **Join Houses** (target: an elven realm with memory 70+ and fewer states, both at peace, opinion 50+): an event at the target; if it agrees, `zin_pp_absorb` (one realm of two houses, its cores kept) and both rulers sit in the new council (the smaller ruler as an advisor).
- **Call the Kin** (once the Last Crowns have begun, memory 60+): the elven realms are asked to stand together; those that agree enter a defensive faction led by the caller (where the Kindred of the Woods of the Magical Lands mechanic is already raised, it joins that instead).
- **Wound to the Wood** (event, not a decision): when the owner of a sung foreign state builds there (infrastructure or factories) or the state changes hands by war, the elves are told; a realm with song 90+ there may answer with **the Wood Rises**: `start_border_war` over that state, with the awake wood's modifier on the elves' side.

Missions:

- **The Grove Burns** (an awake state of the realm is occupied; 90 days): take it back, or its song falls to zero and memory -10.
- **A House Asks** (a smaller elven realm asks to join; 60 days): accept and pay its debts, or the asking realm turns to the Kindred instead.

## How it grows

The Wood Remembers (cession of sung forests), Join Houses (union), the Wood Rises (a border war over a wounded wood), settling wild forest (song spreads into a wild forest state; at 60 `zin_pp_settle_wild`), and in the Fifth Age the re-greening (below).

## How it quarrels

Refusals answered with claims, not wars; the wound to the wood; rivalries of houses (Herrodon and Andos Enda: a Joining between them is barred while their feud stands in the Magical Lands mechanic); wanderers sent home in anger.

## The age

- **Seeming peace:** song grows; wanderers go out; no elven realm declares war through this system.
- **The Last Crowns:** Call the Kin opens; sung woods slow the armies that cross them; war against elves lowers memory everywhere.
- **Fifth Age (proposed):** **the Re-greening**: in the devastated Middle Lands, an elven realm may sing a burned or emptied state's forest back (song may grow in any state with no factories and little population beside the realm, not only forest), and a state sung to 100 asks to come home; and **the Ending of the Refusal**, an arc the zin-lore lane may take up: an elven realm with memory 90+ and a men's realm that has never wounded a wood may swear the first open bond since Edran (an event chain, a pact and a shared technology).

## AI and the historical path

AI sings its most threatened forests first, asks for cession only from realms with opinion 0+, joins houses only between non-rival realms, and never raises the Wood under the historical path except in a tier C quarrel. Gala and the Magical Forest keep their story mechanics; their song grows and their joinings are closed until their beats pass (Gala before CP23).

## Realm trees: hooks

`zin_pp_elves_add_memory`, `zin_pp_elves_sing_state` (state), `zin_pp_elves_join_open`, `zin_pp_elves_call_kin_open`, `zin_pp_elves_regreening_open`, `zin_pp_elves_wanderer_open`.

## Interface

The panel lists the realm's sung states with their song, the foreign woods that remember, the wanderers abroad and the realm's memory. Sigil: a leaf over a singing mouth of light (asset request).

## HOI4 features

State dynamic modifiers, targeted state decisions, cession events, advisor and general characters on foreign service, peaceful annexation, a defensive faction, `start_border_war`, intel.

## Numbers (proposed)

Song +2 a month in peace, +25 by Sing the Grove; spread: a sung state of 50+ gives each neighbouring forest state +1 a month; ripe at 60, awake at 100; awake: +15% defence, +10% enemy attrition, +supply for elves; memory -2 a year at war with elves.

## Open questions

1. Which states count as forest: the terrain of the state's provinces (most provinces forest or jungle). Proceeds on that.
2. Does the God Forest have a ruler at all (realm life lists none)? Proceeds on: it sings but never joins.

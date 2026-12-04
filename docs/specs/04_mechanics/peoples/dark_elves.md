# The Nuril (Dark Elves): the Night Weir and the Shadow's Price

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/dark_elves.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the vault's [[The Nuril]] (the fall over three ages, the Night Weir) and the Magical Lands mechanic's Andos Enda.
**Realms:** 1: Nurlaeth, in the darker lands of Andos Enda in the Magical Lands.

## Lore basis

- **Established:** the Nuril are elves corrupted by Zol's shadow; they traded the halls of Lao for his darkness and their souls are barred from Lao; they hold Nurlaeth beside the lake elves who stayed pure, kin and rivals (K124, K128).
- **Proposed:** the weir's shadow, the turning of kin and every number. The text never says what Zol gains.

## The system in a sentence

The Nuril hold the **Night Weir**, where the shadow pools; the shadow gives them strength at a price paid in what is left of their elven nature; and they work on their pure kin of the lake, **turning** one house after another.

## What the realm manages

- **Shadow** (`zin_pp_nuril_shadow`, 0 to 100): drawn from the weir. High shadow gives night combat and stealth (attack, defence, intel); it costs **Remnant** (`zin_pp_nuril_remnant`, 0 to 100, start 40), what remains of the elven memory; at remnant 0 the Nuril are wholly the shadow's (a cosmetic change and the end of every kin-memory with the elves).
- **Turned houses** (a tie `zin_pp_nuril_turning` on elven realms).

## How it acts

Category **The Night Weir** (`zin_pp_nuril`): **Draw from the Weir** (shadow +25, remnant -5); **Whisper to the Lake** (target: an elven realm of the Magical Lands: turning +15, the target's kin-memory -5; at 60 the house's ruler wavers; at 100 the house turns: a subject of Nurlaeth, its people's flag the Nuril's); **Night Raid** (state target: an elven or men's state beside the realm: a raid at the dark of the moon only); **Hold to the Remnant** (remnant +10, shadow -20: the Nuril keep what they are). The elves answer with **Light the Lake** in their song category (turning -25 on themselves).

Missions: **A House Remembers** (a turned house's kin-memory climbs back; 120 days: whisper again or lose it).

**Grows by** turning houses into subjects, night raids, border wars with Andos Enda over the weir's shores. **Quarrels by** whispers, raids, the lake's light. **The age:** whispers; the Last Crowns: the shadow deepens as Zol stirs (shadow drawn costs less); Fifth Age (proposed) **the Weir Overflows or Runs Dry**, as Zol's rising ends or endures. **AI:** whispers to the weakest lake house, keeps remnant above 20 unless at war. **Hooks:** `zin_pp_nuril_add_shadow`, `zin_pp_nuril_turning_open`. **Interface:** shadow and remnant bars, the houses whispered to. Sigil: a black weir under a crescent (asset request). **Features:** a two-value trade-off, ties that make subjects, moon-timed raids, cosmetic change, cross-system answers with the elves.

**Numbers (proposed):** draw +25 shadow, -5 remnant; whisper +15 turning; turn at 100.

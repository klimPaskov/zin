# Orveil (Iselwen): Counsel at Dusk and the Kept Whispers

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/iselwen.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_iselwen` (the Hoard: volumes and counsel owed) keeps the libraries; this system is the Orveil's hold on the courts they counsel.
**Realms:** 4 on the roster: Isdun (North Lands), Sterr-Chalwe (West Lands), Isemkei and Modhi Rodirik (Magical Lands). Answer 252 removes Modhi Rodrik from the map: the system serves the realms that stand.

## The system in a sentence

The Orveil sell **counsel** at dusk to any court that asks, and every answer they give stays inside them as a **whisper**: a court that leans on their counsel is guided by it, and a court whose whispers they hold can be made to pay for silence.

## What the realm manages

- **Counsel** (a tie `zin_pp_orveil_counsel` on courts that buy it, 0 to 100).
- **Whispers** (a tie `zin_pp_orveil_whispers` on the same courts): what the Orveil know of them.

## How it acts

Category **Counsel at Dusk** (`zin_pp_orveil`): **Offer Counsel** (target: a court in trouble (a war, a crisis, an heirless crown): a timed bonus of good counsel (planning, research or a crisis eased in realm life), counsel +15, whispers +10); **Place a Hood at Court** (counsel 50+: an Orveil advisor in the court (an advisor role), the court's foreign policy leans to the Orveil's wish (opinion)); **Speak a Whisper** (whispers 60+: the court pays for silence (silver or a state of hollow-tree forest) or the whisper is told to its rival (a cause against it, stability loss)); **Read the Stars** (once a year: the realm learns of a coming beat (an event naming nothing secret: a hint of war in a land)); **Keep Silent** (refuse a court: whispers there kept, counsel ends).

Missions: **A Court Turns Away** (a guided court dismisses its hood: 60 days to win it back or speak).

**Grows by** guided courts (alliances and puppets of counsel: a court at counsel 90 for five years may ask to be guided as a subject), states paid for silence. **Quarrels by** whispers spoken, hoods dismissed. **The age:** counsel; the Last Crowns: every court wants counsel; Fifth Age (proposed) **the Circle of Dusk**: an Orveil realm guiding three courts may sit them in one council. **AI:** counsels courts in crisis, speaks only to the unfaithful. **Hooks:** `zin_pp_orveil_counsel_add`, `zin_pp_orveil_hood_open`. **Interface:** courts counselled and whispers held. Sigil: an empty hood over one star (asset request). **Features:** foreign advisor characters, intel, blackmail cessions, causes, subjects by counsel, operations in tranche 2.

**Numbers (proposed):** counsel +15 a sitting; hood at 50; speak at 60.

# Suunaq (Scorpion Nomads): Safe Passage by Day, Raids by Night

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/suunaq.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). Reads the caravan roads of the East ([../eastern_kings.md](../eastern_kings.md)). The shared tree `shared_suunaq` (the Toll Ledger: chest, dread, moons) keeps the chest; this system is the nomads' hold on the roads and the oases.
**Realms:** 3: Rakhool (East Lands), Atssuun and Shindor (South Lands).

## The system in a sentence

A caravan that pays the scorpion folk crosses safely, and one that does not is found in the spring: the nomads sell **safe passage** to every realm whose trade crosses the dune seas, **raid by night** those who will not pay, and take the **oases** of anyone too weak to keep them.

## What the realm manages

- **Passage-payers** (a tie `zin_pp_suunaq_passage` on realms with trade or caravan roads through the deserts).
- **Oases held** (state flag on desert states with water).

## How it acts

Category **The Dune Roads** (`zin_pp_suunaq`): **Sell Safe Passage** (target: a realm whose caravan road runs through the desert: a monthly due; its caravans and supply in the desert are safe); **Night Raid** (dark of the moon; state target: a desert state of a non-payer: `zin_pp_raid_state`); **Take the Oasis** (state target: a desert state with water whose owner holds it lightly: border war at night (the attack bonus of the dark)); **Lie Under the Sand** (at war: the realm's divisions in desert are hidden by day (defence and enemy recon down) for 60 days).

Missions: **A Caravan Under Guard** (a non-payer sends an escorted caravan: 60 days to take it or let it pass).

**Grows by** oases taken (border wars), payers that become tributaries, wild desert settled. **Quarrels by** night raids, tolls. **The age:** roads; the Last Crowns: the East's courts at war cannot guard their caravans; Fifth Age (proposed) **the Masters of the Dune Roads**: every desert road of a land under one nomad toll. **AI:** sells passage to every road-user, raids refusers at the dark moon. **Hooks:** `zin_pp_suunaq_passage_open`, `zin_pp_suunaq_oasis_open`. **Interface:** payers and oases. Sigil: a scorpion's tail over a dune (asset request). **Features:** moon-timed raids, toll ties, night border wars, hiding spirits.

**Numbers (proposed):** passage 4 political power a month; oasis border war at night +20% attack.

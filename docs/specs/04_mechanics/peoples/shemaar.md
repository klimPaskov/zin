# Shemaar (Lion-Guardians): the Riddles and the Watches

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/shemaar.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_shemaar` (the Pride at the Door) keeps the seal; this system is the watches over the land and the riddle at every crossing.
**Realms:** 2: Dwaarqaad (East Lands), Tumo (South Lands).

## The system in a sentence

The lion-guardians are **sworn to watches** over sealed tombs and ask a **riddle** of every traveller: whoever answers passes, nothing else does; and every new tomb found in the desert is a new watch they swear to, whoever owns the sand above it.

## What the realm manages

- **Watches** (state flag `zin_pp_shemaar_watch` on states with a sealed site, own or foreign).
- **Answered** (a tie `zin_pp_shemaar_answered` on realms that answered the riddle).

## How it acts

Category **The Watches** (`zin_pp_shemaar`): **Set the Riddle** (target: a realm whose armies or trade would cross the realm's or a watched state: a riddle event (three answers, one right, the others costing): the answerer gets passage (military access and safe trade); a wrong answer closes the way for a year); **Swear a Watch** (state target: a desert or plateau state within two of the realm where a sealed site lies (the sites module's sites or a found tomb event): a watch; on a foreign state the owner keeps it but the guardians hold the site (a state modifier, the owner cannot build there)); **Keep the Seal** (a watched state is attacked: the guardians' wings: a timed defence bonus for any defender of the seal); **Take Wing** (at war: the pride's divisions cross the desert at speed for 30 days).

Missions: **The Seal Is Broken** (a realm breaks into a watched tomb: 90 days to drive it off; the breaker gets a curse).

**Grows by** watches sworn over foreign sites (the site's state is claimed after ten years of watch), passage that makes friends. **Quarrels by** riddles failed, seals broken. **The age:** riddles; the Last Crowns: armies at the tombs; Fifth Age (proposed) **the Opened Tomb**, an arc for the zin-lore lane. **AI:** sets riddles to every crosser, swears watches on nearby sites. **Hooks:** `zin_pp_shemaar_watch_open`, `zin_pp_shemaar_riddle_open`. **Interface:** watches and the answered. Sigil: a winged lion over a sealed door (asset request). **Features:** riddle events with costs, military access, site modifiers on foreign states, curses, long-watch claims.

**Numbers (proposed):** a claim after 10 years of watch; wrong answer closes the way 365 days.

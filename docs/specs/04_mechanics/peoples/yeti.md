# Yeti: the Winter Range

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/yeti.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree of the yeti clans (`shared_yeti_clans`: songs and the hum) keeps the clans' inner life; this system is the yeti's range over the land. Reads the Cold Lands' Long Winters and season clock (`zin_cold_winter_season`).
**Realms:** 5: the Yeti Lands, Ghaahu, Hiimarhu and Poolho in the Cold Lands; Nuhihal in the North Lands. The yeti are monsters, not men in fur (answer 267).

## Lore basis

- **Established:** the yeti are furred folk of the frozen north, at home in the coldest winters; Cold Lands canon names the Yeti Lands.
- **Proposed:** the range, the meat-raids and every number.

## The system in a sentence

The yeti **range** with the winter: each deep winter their range spreads over the neighbours' cold states, where they hunt and raid, and land the winter has given them for enough winters becomes theirs; each thaw the range draws back.

## What the realm manages

- **Range** (state value `zin_pp_yeti_range`, 0 to 100) on cold states (tundra, snow, mountain in the Cold and North Lands) beside the realm: +15 each deep winter month, -10 each thaw month. A state in range 50+ is **winter-held**: the yeti see there, the owner's divisions suffer winter attrition at double, and the yeti may raid it.
- **Winters held** (state counter `zin_pp_yeti_winters`): deep winters a state stayed at 50+.

## How it acts

Category **The Winter Range** (`zin_pp_yeti`):

- **Walk Out with the Snow** (deep winter only; state target: a cold neighbour state): range +25 there.
- **Meat-Raid** (deep winter; state target: winter-held state): `zin_pp_raid_state` for food (manpower and supply) and the owner's herds.
- **Claim the Winter Land** (state target: a state winter-held for three winters): a claim, then `zin_pp_cede_offer` (the owner may give a land it cannot hold in winter) or a border war in the deep winter with the yeti's cold modifier.
- **Settle the White Waste** (state target: a wild cold state in range 50+): `zin_pp_settle_wild`.

Missions:

- **The Thaw Comes Early** (a short winter of the Cold Lands clock; 60 days): hold the range with divisions in the winter-held states or lose half of it.

## How it grows

Winter-held land claimed after three winters (cession or a winter border war), settling white wastes, meat-raids that weaken the owners.

## How it quarrels

Winter raids, claims on land the owner holds only in summer, winter border wars. Coldor's Kept Fire and the clans of the Cold Lands answer the range in their own mechanic.

## The age

- **Seeming peace:** the range grows and falls with the seasons; raids.
- **The Last Crowns:** a Long Winter of the Cold Lands mechanic doubles the range.
- **Fifth Age (proposed):** **the Great Cold Walk**: a winter of the Fifth Age may carry the range far south (a world event the zin-lore lane may write).

## AI and the historical path

AI walks out every winter toward the nearest owned cold state, raids in its R window, claims only after three winters. No claims against tier A under the historical path.

## Realm trees: hooks

`zin_pp_yeti_range_state` (state), `zin_pp_yeti_raid_open`, `zin_pp_yeti_claim_open`, `zin_pp_yeti_great_walk_open`.

## Interface

The panel: the range map list with winters held. Sigil: a great clawed footprint in snow (asset request).

## HOI4 features

Seasonal state modifiers on foreign states, raids, claims, cession, winter `start_border_war`, the Cold Lands season clock.

## Numbers (proposed)

Range +15 a deep-winter month, -10 a thaw month; winter-held at 50; claim after 3 winters; settle at range 50.

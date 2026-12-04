# Tzorrin (Stone-Gaze Mothers): the Garden of Statues

**Status:** proposed, 27 November 2026; built in the generator (tranche 2, `tools/content/modules/peoples/tzorrin.mjs`), not yet applied or run; what the build leaves out is listed in [peoples_systems.md](../../../peoples_systems.md) under Simplifications. Frame: [00_framework.md](00_framework.md). The shared tree `shared_tzorrin` (the Hill of the Mothers) keeps the gaze turned or lowered; this system is the garden's fear and memory over the land around.
**Realms:** 1: Ukhazorr, in the Tinta Hills of the Middle Lands.

## The system in a sentence

The mothers' garden holds everyone who came to see them, and they **keep every name**: the garden's **fear** keeps the Tinta Hills theirs without a host, and the names kept are a memory of the Low Country that other realms come to beg for.

## What the realm manages

- **The garden** (`zin_pp_tzorrin_garden`, a count of the stone).
- **Fear** (state value `zin_pp_tzorrin_fear`, 0 to 100) on states around the hills: enemies there lose organisation and will.
- **Names kept** (a tie `zin_pp_tzorrin_names` on realms whose dead stand in the garden).

## How it acts

Category **The Garden** (`zin_pp_tzorrin`): **Unveil** (at war, once a year: every enemy division in the realm's states is struck: losses and a garden +); **Send a Veiled Envoy** (target: a neighbour: fear +20 in its border states); **Give Back a Name** (target: a realm whose ancestor stands in the garden: it learns its lost lineage: a claim of the Low Country's memory (a core or claim it had forgotten), or an old title; in return it swears the hills' peace (a non-aggression and a tribute)); **The Hills Are Ours** (a neighbouring hill state at fear 100: its owner's garrison will not stay: the state is the mothers' (`transfer_state` if ungarrisoned) or ceded).

Missions: **Mirror-Bearers** (a realm sends warriors with mirrors: 60 days to turn them back or lose the garden's fear).

**Grows by** fear that empties the hills (transfers and cessions), names given back for tribute. **Quarrels by** envoys, unveiling, mirror-bearers. **The age:** slow; the Last Crowns: armies cross the hills; Fifth Age (proposed) **the Memory of the Low Country**, the mothers' names as an arc. **AI:** unveils at every war, gives back names to friendly realms. **Hooks:** `zin_pp_tzorrin_fear_state`, `zin_pp_tzorrin_names_open`. **Interface:** the garden, fear, the names. Sigil: a veiled woman's eyes over stone figures (asset request). **Features:** a once-a-year battle strike, fear state values, claims given as gifts, non-aggression by tribute.

**Numbers (proposed):** envoy +20 fear; unveil: 10% losses to every enemy division in the realm's states.

# K162 tranche plan: building the many crowns

**Superseded in part (16 November 2026):** `k180_tranche_plan.md` replaces this plan where the two differ (the start write's K180 start state, the engine tranche E0, the ladder in C3, T3 to T5 on the ladder, the trees' additions); everything else here stands.

**Status:** plan, 15 November 2026, on the lead's order after accepting `k162_many_crowns_addendum.md` as the working design. It orders the build of the 59 small realms of Aenor's fall into tranches. Each tranche ends with a report to the lead in three parts: what is done (with evidence), what is thin, and what is not started. **Disposition:** queued; the first tranche begins when the map lane's first K162 write is committed.

## The order

| Tranche | What | Owner | Waits for |
| --- | --- | --- | --- |
| M0 | The K162 start on the map | the map lane | the lead's word on the names and tags (section 8 of the addendum) |
| C1 | Tags, country files and courts | this lane | M0 committed |
| C2 | The flag grammar per kind, and the 55 banners | this lane (image turns from the lead) | the owner's or the lead's word on the K158 retest; C1's rows |
| C3 | The ring release in T1 to T5 | this lane | C1 |
| C4 | The seven shared trees, one at a time | this lane | C1; C3 for the fall blocks |
| C5 | Pools, leaders, pictures and the documents | this lane | C1 to C4 |

C1 and C2 ship in the same build. A tag without its flag would need a placeholder, and no placeholder is used without the lead's approval (CLAUDE.md, section 4). If the banners are late, C1 waits in source and is not built.

## M0: the K162 start on the map (the map lane)

Done by the map lane in one `update_states` write, from `k162_fall3_data/k162_design.json`. It contains:
- Aenor's 125 states;
- the folded members' states, with their own cores kept beside Aenor's;
- a core for each new realm on its states;
- the states that move today: Safeton below the lake, Sulbael's two states, Freshon's eight, and 1249 to Hunhun;
- 1530 to WEN;
- Kilinti's K128 cores on 2603, 1011, 241 and 449 gone, with no claims (the lead's ruling).

The seizures (Konori 706 and 890, Kilinti 2593, 888 and 887, Kunhrim 2588, Talsel 1135) stay Aenor's land at the start: they become claims of the takers, and T1's `fall.seizures` moves them at the first crack. The population spread, the record writers and the map lane's integrity, contiguity and population tests run with it.

## C1: tags, country files and courts

**What it builds.** 55 roster rows and the four old crowns made landless at the start, so each comes into the game only when the fall releases it. Each new row carries:
- tag, name and adjective;
- kind and ring;
- seat state, and its house;
- culture and faith:
  - lake Aenoran and the Deliverer for the Lamp sees, seats, towns and guilds of the lake country;
  - a faith of the Twelve for the old temples: Pass Vigil in the east next to Infous and Kingson, Lamp and Furrow in the Grano and Deodolor foothills;
  - the vale folk of Infous where a realm sits on Infous's old land;
- political form by kind: lordship for seats, commune for towns, league for guilds, theocracy for Lamp sees and old temples, march for march holds.

**Files:**
- `tools/content/data/world/roster.json`, as addition rows with source K162 and one new field for a realm that starts without land;
- `tools/content/data/additions_content.json`: seven kind designs, with the text, the political form, the people per state, the army character and the start research;
- `tools/content/data/world/additions_content.json`, written by `tools/migrations/additions_content.mjs`;
- `tools/content/data/world/characters/middle_lands.json`: the courts, by the additions court builder;
- `tools/content/data/world/cultures.json`: the country lists;
- `tools/content/data/world/map_colours.json`: the colours, by the two-pass assignment, so the 59 neighbours are told apart on the map;
- the heraldry additions (C2).

The four old crowns' rows lose their chartered-dominion start.

**The engine part, in `tools/content/modules/countries.mjs`.**
- A landless realm gets a full history file: government, party, ruling house and leader. The capital is its seat state, though it owns no state, as vanilla's Slovakia history does while it has no land [vanilla-confirmed 1.19.4.1].
- Its country tag and colour are written.
- Its order of battle is not loaded at the start. The release (C3) gives it its levy and a militia template of its kind.

**The checks before the commit:**
- the additions, roster, courts, cultures, heraldry and focus-registry tests, one file at a time, with the counts moved (311 + 59 realms);
- the tag audit run again against vanilla, ZIN, the sibling mods and the Workshop mods;
- `hoi4.source_lookup` on the generated history of one landless realm against the vanilla Slovakia file.

## C2: flags

**The grammar.** Seven kind grammars go into a design file, `docs/plans/flags_k154/design_rows_aenor_crowns.md`, under the K154 rules and the manner the K158 retest settles. Every banner has these elements:
- Aenor's gold chain in base, broken: the mark of a realm that left Aenor;
- the kind's charge:
  - seats: the house's mark;
  - free towns: an open gate;
  - guild towns: the guild's tool;
  - Lamp sees: the Houses' bread, never an open flame and never the Auric before the Harvest;
  - old temples: a temple bell, never a god's device;
  - march holds: a captain's sword across a tower;
  - old crowns: their own flags, kept;
- the realm's own difference: a charge from its name where the name is not land, weather or a beast, and its colours.

**The drawing.**
- About 14 requests on gpt-6-luna, four banners to an image at about 760 px wide each.
- They are drawn one kind at a time and shown to the lead at full size beside Aenor's flag before any is installed.
- Each generation goes into `art/source/provenance.jsonl`. The accepted sheets go into `art/source/flags/` with their cells in `tools/content/data/additions-flags-cells.json`.

## C3: the ring release in T1 to T5

**What it builds.** The fall's machinery for 59 realms, inside the hooks the fall already has. There is no new pulse and no every-country loop.

- **T1, `tools/content/data/mech_aenor.json` (the fall block) and `tools/content/lib/mech_aenor_fall.mjs`:**
  - the realm rows with ring, kind and seat;
  - one global array of held seats per ring, built at the start;
  - the per-realm hold on the seat state, starting from the kind;
  - the crack checking the outermost held ring;
  - *Crowns for Calm* as the release of the rings 9 and 8 as crowned subjects;
  - `ring_batch`;
  - the side counts by realm and by states;
  - the four old crowns removed from the chartered dominions.
- **The release effect:**
  - it releases the realm from its cores (`release_puppet`, then free at a later crack);
  - it sends its sons home with `transfer_units_fraction` by its share of Aenor's people;
  - it gives the kind's militia;
  - it sets the realm's lean and its league.
- **The King's restoration by force** may take a small realm back whole (the lead's ruling). Each such war is a crack.
- **The compacts.** A decision category for the four leanings:
  - found, join and leave;
  - guarantees between members (`give_guarantee`);
  - the leader's yearly call to war.
  
  Only the great leagues of the plan become factions, when they form.
- **Being swallowed, buying a seat, marrying:**
  - decisions and one shared event chain for every kind;
  - the AI at most once a year for each larger realm.
- **T3:**
  - the Marcher Captains become the march holds' compact naming a captain-general, replacing `zin_fall_captains_rise`'s civil war;
  - the Pretender becomes Arcedor's call to a Claimant league;
  - the grudge cap of two wars at a time stays.
- **T4, `tools/content/modules/mech_afrit.mjs` and its data:**
  - *Offer the Lamp* works on each small realm;
  - the kneelers are counted by states;
  - at the Harvest the held Lamp sees kneel as one Synod.
- **T5, `tools/content/modules/mech_einar_moot.mjs` and `tools/content/data/mech_oak_oath.json`:**
  - the invitation reaches every free small realm;
  - the two-thirds measure, the three-crown test and *The Crowns Together* count sworn states, not tags;
  - the coronation seats leagues.

**The checks:**
- `hoi4.event_inspect` lint and `hoi4.decision_inspect` on the generated files in a scratch copy;
- `hoi4.script_validate` on the release and crack bodies;
- the AI weights through `hoi4_ai_probability_auditor`, baseline then patch then compare, with the scenarios of the addendum (S1 historical schedule, S5 swallowers, S6 leagues);
- the fall's tests (`mech_court.test.mjs` and the T3 to T5 tests) with the moved counts.

The isolated Linux acceptance run is the lead's.

## C4: the seven shared trees, one at a time

There is one tree per kind: seats, free towns, guild towns, Lamp sees, old temples, march holds and old crowns. Each is designed and built under `hoi4-focus-trees`, one tree at a time, in that order (the seats first, because they are 24 of the 59). Each tree:
- names the realm, its seat and its house in its text;
- carries the plan's *The Gilt Wears Thin* block;
- reaches the compacts, the swallowing, the purchases, the marriages and the five sides through its rewards;
- has AI paths by kind.

Before and after each tree, `hoi4.focus_inspect` and `hoi4.focus_render` run, and `hoi4_focus_tree_auditor` audits it before the next tree begins. The focus weights go through the probability auditor. The icons use the K159 frame families. The old crowns' tree takes Leimon, Arcedor, Infous and Eronola from `shared_concord_dominions`. Arcedor keeps the Pretender block.

## C5: pools, leaders, pictures and documents

- **The portrait pools are thin.** `lake_aenoran.men.male` has 12 portraits and `lake_aenoran.men.female` none. The Lamp sees' keepers and the old temples' wardens have no clergy pictures. 59 rulers with their heirs and advisors would show each portrait five times or more. The pool needs about 12 more men, a set of women, and clergy of both faiths, drawn as the portraits lane's K136 cinematic pictures on an image turn of the lead's.
- **Event pictures:** one release-notice picture per kind, and three pictures for the compacts, a marriage and a seat bought.
- **Documents:**
  - `docs/aenor_fall.md` gains the many crowns;
  - the addendum is promoted into the succession spec's "The Fall" when the build is accepted;
  - the dynamic-effects document gains the release effect.

## Risks the build must watch

- **The AI's load.** 59 more countries in the Middle Lands, most of them two states. They take the lightest AI strategies and carry no per-country monthly script.
- **Map colours** for 59 neighbours: the two-pass assignment's neighbour floor holds only if the palette has room. `map_colours.test.mjs` runs with the new realms.
- **Counts.** Every test that fixes a realm count moves in the same commit as the rows.

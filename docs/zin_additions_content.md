# Content of the roster additions: start setup, armies, research, names and text

Wave W5 of [additions_content_plan.md](plans/owner_review_20261105/additions_content_plan.md), second part (the first part is [zin_creature_behaviour.md](zin_creature_behaviour.md)).
The 139 realms of `roster.json` `additions` have a people, a culture, a tongue, a faith, roots and a sign (W1).
This layer gives each of them what the country package still needs to make a realm of it, so that moving a row from `additions` to `realms` is the whole of the move.
Everything here is proposed design under K84, K94 and K96 and the lead decisions of 8 November 2026, and none of it is applied to the mod.

## What it does

For every addition the builder knows, from data and without a map:

- **the name of the realm in the mouth of its neighbours**: an adjective (Sorrolan, Rhavothian, Ulwian) and a seat name in the realm's own tongue;
- **its government**: a political form, the government note of its culture, the extent of its land, a population from its states and its kind, the shared focus tree that serves its people;
- **its start setup**: stability, war support and research slots, adjusted by its behaviour code;
- **its research**: the start package of its game people (or the grave line for the restless dead), the research extras of its kind, and its land doctrine;
- **its army**: a character that bends the template mix, the garrison share, the experience and the fleet of the people's kit, by kind and behaviour code;
- **its subject state** when it has an overlord;
- **the text of its kind**: a name, a description and the tooltip line of the kind flag.

The state and province names of its land are not written here: the world names step names every state, victory point and region in the language of the owner once the map holds the realm (`modules/world_names.mjs`), and the realm's seat is the capital this layer names.

## How it works, step by step

1. **The design.** `tools/content/data/additions_content.json` holds, per kind of `data/behaviour.json` (and one entry `men` for the realms of men of the drawn regions): the description, the political form, the people per state, the army character (`martial`, `mult`, `sea`, `garrison`, `xp`, `share`) and the start extras and land doctrine.
   `codes` adjusts the start setup and the garrison and experience of a realm by its behaviour code, and `byKey` overrides one realm (form, population, adjective, seat).
   `lib/additions_content.mjs` `checkDesign` refuses an unknown kind, a template group the forces data does not know, an unknown doctrine, a population outside 1,000 to 200,000 per state and a description outside one sentence.
2. **The code.** The realm's behaviour code comes from `lib/behaviour_code.mjs` (the row's `behaviour`, else V for an automatic subject, else its kind's code; X is held to H or V until its story flag).
   A realm of men with no kind and no overlord has no code.
3. **The migration.** `node tools/migrations/additions_content.mjs --apply` writes `tools/content/data/world/additions_content.json`.
   For each row, in key order, it composes the content (`composeContent`), draws the adjective (`adjectiveOf`: the first word of the name, a suffix chosen by its last letter and a seeded draw, never an adjective a realm already has) and draws the seat from the names generator (the language's `site` pattern for a capital, claimed in one registry so no two seats share a name).
   `--check` fails when the file is stale; a test does the same.
   The result is a separate file because `tools/migrations/roster_additions.mjs` rewrites the rows and keeps only W1's fields.
4. **The loader.** `lib/roster.mjs` fills the gaps of every row from the file (`mergeContent`: a field the row has wins) and gives the country table the realm's `kind`, `behaviourCode`, `start` and `army`.
   The 155 realms built today have no entry and are read exactly as before.
5. **The consumers.**
   - `modules/countries.mjs` writes the start setup (`own.slots`, `own.stability`, `own.war`), the flag `zin_barrow_host` of the restless dead, and the autonomy state of the subjects (a plain `vassal` takes `autonomy_puppet`, named Vassal).
   - `modules/technologies.mjs` `startFor` adds the kind's research extras and takes the kind's land doctrine before the people's default.
   - `modules/forces.mjs` `characterOf` lays the realm's army character over its culture's: martial, template weights, fleet size, garrison share and experience shifts, and the share of its people that can be mustered.
   - `modules/names.mjs` claims the seat names of built additions in the names registry before anything else draws a name.
   - `modules/additions_content.mjs` stages the text of the kinds.
6. **The move.** A realm whose flag, portraits and tree exist moves from `additions` to `realms` by moving its row; the country package, the start technologies, the forces and the names then treat it like any other realm.

## The files

| File | Role |
| --- | --- |
| `tools/content/data/additions_content.json` | the design per kind and per behaviour code |
| `tools/content/data/world/additions_content.json` | the result per row, written by the migration |
| `tools/content/lib/additions_content.mjs` | loader, design check, `composeContent`, `mergeContent`, `adjectiveOf` |
| `tools/content/lib/behaviour_code.mjs` | the behaviour code of a row, shared with `modules/behaviour.mjs` |
| `tools/migrations/additions_content.mjs` | writes and checks the result file |
| `tools/content/modules/additions_content.mjs` | the kind text (`zin_additions_l_english.yml`) |
| `tools/content/additions_content.test.mjs` | the tests, including a dry promotion of all 139 rows |

## The start setup

| Value | Default | H | R | T | V | X |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Stability | 0.60 | 0 | 0 | +0.05 | 0 | 0 |
| War support | 0.20 | +0.10 | +0.05 | −0.05 | 0 | +0.05 |
| Garrison share | the kit's | +0.15 | −0.05 | +0.05 | +0.05 | 0 |
| Experience | the kit's | 0 | +0.05 | 0 | 0 | +0.05 |
| Research slots | 3 | 3 | 3 | 3 | 3 | 3 |

A hostile realm is readier to hold its ground, a raider hardier and less garrisoned, a trader steadier and less warlike.
The kind adds its own garrison and experience (Kuthar +0.20 garrison, +0.10 experience; the Nyelith +0.25 garrison).

## Research and doctrine

- **Package.** A realm takes the start package of its game people (`technologies_packages.json` `assign.byPeople`): men, elves, orcs, the kin of trolls, giants, ents, yeti, or the nether.
- **The restless dead.** The Kuthar, the Nyelith and the Zhavesh borrow the kit of the dead.
  No tech group admitted any people of the dead but Volgan (`country:Puvulan`), so these realms had no infantry sub-unit at all.
  The country flag `zin_barrow_host`, set in their history, now admits them to the `dark` and `horsed` groups; the package `grave_host` (grave binding, necromantic orders, scouts, dressed stone) gives them the revenant host, and the sub-unit rows list the flag and the people `the_dead`.
  Umbravel and Volgan keep their own lines.
- **Extras by kind.** Dwarves: Hall Delving and Deep Forges (as the four delving holds have them); gnomes: Refuge Granaries; Taxum: Libraries.
- **Doctrine.** The kit's land doctrine unless the kind sets one: dwarves the Shield Wall; Esiroth and the roc riders (Baazir) Horse and Lance; the harpies, the dune nomads, the goat-legged folk and the wolf-cursed the Warband; the dead, the ash wraiths and the Nyelith the Grave Muster.

## Armies

The forces module plans an order of battle from the people's kit (profile), the realm's states and population, its culture's character and its start technologies.
A realm of one state with under 60,000 people is a village and keeps one garrison division; the kind and the code show in the garrison's template (the kit's), its experience and its fleet.
From two states on:

| Kind | Character |
| --- | --- |
| Esiroth | riders four times as likely, fewer knights and no siege train |
| Venkir, Suunaq (orc kit) | riders three times as likely |
| Dwarves | heavy hosts three times, hill companies twice, siege train one and a half times; almost no riders |
| Rundhrem | hill companies three times, siege one and a half times |
| Streimai | sea soldiers three times and a fleet twice the size |
| Gwyrrith | rangers three times |
| Chorwyn, Ulvkarn | rangers two and a half times, hill companies one and a half times |
| Goblins | wolf-riders twice, siege one and a half times |
| Kuthar, Nyelith, Zhavesh | barrow hosts and watches only (the dead kit's templates `barrow_host`, `barrow_watch`), mostly garrison |
| Giant kinds (Tiruun, Groonar, Dunorar, Hoolshiin, Kaar, Shemaar) | the giants' kit at its own scale: few and large |

`sea` below 1 shrinks the fleet and 0 removes it: only the Streimai, the Gwyrrith and the Meqqar keep a full fleet, and the realms of men keep theirs.
The dead's manpower share is `0.3` of their people (the demography table counts the dead as 0).

## Subjects

The rows with an overlord keep their `subjectType`: `chartered dominion`, `tributary` and `sworn realm` have autonomy states of their own; the nine plain `vassal` rows (Lomkerm, Dountumm, Daskund, Isemkei, Zilmora, Mishaleth, Aelisiel, Rhumarae and Alangsol) take `autonomy_puppet`.
Their behaviour is the V code (joins the overlord's wars only in its own region), set by [zin_creature_behaviour.md](zin_creature_behaviour.md).

## Text

| Key | Text |
| --- | --- |
| `zin_kind_<kind>` | the tooltip line of the kind flag ("Kind of realm: Kuthar") |
| `zin_realm_kind_<kind>` | the kind's name |
| `zin_realm_kind_<kind>_desc` | what the kind is, one sentence |

The name, adjective and definite form of a realm come from the roster row and the content file (`<TAG>`, `<TAG>_ADJ`, `<TAG>_DEF`), written by the country package.
Culture and faith texts are W1's and the cultures module's; the people names of the new peoples are the kind names above.
No icon is needed.

## Interaction with the rest

- **Behaviour (W5, part one).** The code that adjusts the start setup is the one the AI layer sets as a flag; both read `lib/behaviour_code.mjs`.
- **Focus trees (W4).** A row's `focusTree` is the shared tree whose `kinds` name its people (`docs/design/focus*/shared_*.json`); the realms of men take `shared_concord_dominions` (Aenor's dominions), `shared_middle_free` (Hornan's Kos) and `shared_east_lands` (Liotus, Luthuus), provisional until the region trees of men exist.
- **Portraits (W3) and flags (W2).** Not touched. The row's `heraldry` stays empty until W2.
- **Map (M11).** The number of states, the capital state and the ports come from the map when the realm is seated; the population and army follow them. Nothing here names a state.

## Open items

- **Not exercised for a promoted realm:** the cultures module, the peoples module, the characters and the institutions need the row in `realms` (the cultures check reads the roster file); the dry promotion covers the country package, the start technologies and the forces.
- **Regional lore histories** (`data/world/history/<region>.json`: founding, dynasties, events, today, divergence) are not written for the additions; their roots and signs are W1's. The schema refuses entries for realms that are not in the roster, so they move with the rows.
- **Climate of the dead.** The restless dead have the revenant host only: no riders (they wait on Deeper Rites, year 1752), no siege.
- **Names.** Adjectives and seat names are generated and proposed; the owner can set any of them in `byKey` of the design file and re-run the migration.
- **Populations** are proposals per state; the living of the world grow from 65.3 million to 79.0 million when all rows are built, inside the 60 to 120 million range of the demography table.

## Future plans

- **Seat by distance.** When the map seats the additions, name the seat after the largest settlement of its drawn region where the owner's labels give one.
- **Kind units.** Own sub-units for the peoples that borrow a kit (harpy riders, roc riders, antler-folk riders, moth swarms), each with its own technology; until then the kit's units stand for them.
- **Barrow riders.** Raise `deeper_rites` into the start package of the Kuthar who hold a horse-lord's barrow.
- **Ideas by kind.** A national spirit per kind through the cultures module, beside the culture and faith spirits the cultures already give.

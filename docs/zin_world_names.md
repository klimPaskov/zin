# World names

The map tool (HOI4 Agent Tools `create_world`) names what the geography model names and gives every other state, strategic region and victory point a formula name: a compass word, a land name and a numeral ("Southwestern Cold Lands II"), "<state> Town", "<realm> District N", "<realm> Settlement N" or "Region N". The tool owns `localisation/replace/world_l_english.yml` and rewrites it on every map write. A second replace file with the same keys does not override it in game, so the step `tools/content/modules/world_names.mjs` stages the tool's own file with the natural values written in, from a frozen copy of what the tool wrote (`tools/content/data/world/map_tool_names.yml`, refreshed after each map write). The request for a native input is `docs/plans/zin-map/naming_request.md`.

## What it does

1. Reads the map in the mod (`history/states`, `map/strategicregions`, `map/definition.csv`, `map/provinces.bmp`) and the tool's current names.
2. Keeps every name that is not a formula: sites and features of the geography model, and derived feature names such as "Konorar Valley". A formula is a compass word, a numeral, "District", "Settlement", "Region N", a trailing "Town" or a trailing "Coast".
3. Renames a kept name that appears twice, such as a site set on two states: the realm's capital seat first, then the state that bears the name, then the larger point.
4. Names the rest.

| Kind | Name |
| --- | --- |
| Victory point with 25 points | The capital of its realm on the roster, even where the model put a feature name on the point. The state that holds it takes the same name, unless the model's name of the point fits a land (The Cursed Square, South Gate Fortress, Sun Desert), in which case the state keeps that. A bay or sea name (Bay of Safeton) goes to the nearest unnamed sea region. |
| The 60 largest Aenoran towns | Hand-composed names from `tools/content/data/world/hand_names.json` (recipes of Aenoran elements such as "crown city", "grey harbour", "high gate"), given in order to the realms' largest unnamed points by points and then by position. |
| Other victory point | A settlement name in the language of the owner, sized by its points (1 to 2 a hamlet, 8 a city, 12 or more a great city). Never a chart ending, which names a land. |
| State | The generator's state kind in the owner's language, shaped by the state's terrain and coast. Unowned land takes the language of the nearest owned state. |
| Land region | A land name in the language of the realm that holds most of it. A range name where mountains make up 40 per cent or more, a wood name where forest makes up half. |
| Sea region | A form and the single-word name of the nearest coastal state: "Bay of X", "X Sound", "Gulf of X", "X Reach", "Sea of X", "X Deep". |
| Umbravel, the Mushroom Forest, the Abyss | No language. English compounds of a theme list ("Ashmoor", "Raven Crag", "Velvet Dell", "Echoledge"); the Abyss's folk do not speak among themselves, so its places carry the names outsiders give them. |
| Earthly names in the realms of men (K102) | A small share of the states and small towns (3 points or fewer) that the generator would name in a realm of men take a plain English compound instead: Aenor 15 per cent, the other realms of men of the Middle Lands 10, every other realm of men 4. A few memorable cities of men take names chosen by hand. Regions, larger towns, elves, dwarves, orcs, the dead and every other people take none. See below. |
| Overseas holdings (K101) | The holder's port state and its port town take names chosen in `tools/content/data/world/holding_names.json`: element recipes in the holder's tongue (Gerim and Ishhav for Lerendor's pilots' quay, Eil-Chus and Chavn-Ruv for Saopon's counting-house), or plain English for Aenor's crown port in the West (Crownquay, its port Lastwater). See below. |

## Earthly names

Owner decision K102 asks for more earthly place names in Aenor, the Middle Lands and the realms of men, without overdoing it and with every established name kept. The owner refined it the same day: only a small, reasonable amount, and some of them large, memorable cities that matter to the culture of men. `tools/content/data/world/earthly_names.json` holds the shares, the word lists, the heads and the cities.

- Which places. Only a place the generator would otherwise name: a seat, a capital's state, a kept map name, a hand-composed Aenoran town or a model name is never touched. Generated compounds name states and towns of 3 victory points or fewer (`townMaxPoints`), never a strategic region or a larger town. Whether a place is earthly is a seeded draw on its grid position (`zin-world-names:earthly-share:<anchor>`) against the share of its realm, so a map write that renumbers the states keeps the choice. The realm is the state's owner (unowned land takes its nearest realm), and the share comes from its roster row: Aenor itself, people `men` in the Middle Lands, or men elsewhere.
- The native name is drawn even for an earthly place and stays claimed, so the generator consumes its dictionary in the same order and no other place's native name moves; only a sea region named for a renamed coastal state follows it.
- What a generated name is. A first word and a head. A town takes any of seven lists (trees, crafts, waters, stones, colours, beasts, fields): a closed compound ("Rowanford", "Larkmouth" on a coast) or, one time in eight, a trade's possessive ("Tanner's Hollow", "Weaver's Cross"). A state takes the trees, stones, colours, beasts and fields only: a closed land compound ("Heatherdale", "Thatchfell" in hills, "Fernweald" in forest) or an open one ("Clover Vale").
- The memorable cities. `cities` lists names chosen by hand, each with its realm, its kind (pilgrimage town, guild city, fortress, university town, market or harbour city) and the reason the culture remembers it: Firstlight and Oathstone in Aenor, Inkford in Arcedor, Swordbell in Pazoma (the guild-hall bell cast from the lords' swords), Oxwell in Freshon (the spring of the kneeling ox), Greenshrine in Selen, Goblinwatch of the Klungori Guard, Brinemarket in Safeton, Icegate in Coldor, Woolmarket in Buldor and Lanternmouth in Benan. Each takes the largest town of its realm that the generator would name (by points, then by position), after the capitals, the kept names and the hand-composed towns. A city whose realm has none, or whose name the registry or the taken list refuses, is not placed and is listed in the report's `citiesUnplaced`; the test fails on it.
- What no name may be. A name is refused when it doubles a letter at the joint (Wolfford), is longer than 12 letters (14 for an open name), carries a banned or retired substring or an English label word, stands in the `taken` lists or within one letter of an entry there (well-known real towns such as Oxford and Ashford, and the places of other games and books such as Oldtown, Riverrun, Goldshire or Candleford), or is refused by the shared name registry, which holds every canon, drawn, roster and map name and refuses any name within one letter of a reserved one. A generated draw is redrawn up to 200 times before the place keeps its native name.
- Gloss. The name document records the parts ("rowan + ford", "tanner's hollow") with layer `earthly`, and a city's kind and reason with layer `earthly-city`; neither has a language.

## Overseas holdings

The holdings of K101 are listed, for the map in the mod, in `tools/politics/data/realm_holdings.json`, which `tools/politics/realm_contiguity.mjs --record` regenerates after every map write; the step reads it at build time, so no state id is kept in its own data. For each holder in `holding_names.json` it takes the same port that `tools/content/modules/holdings.mjs` builds its naval base and supply hub on, the holding state with the most coastal provinces (then the lowest id) and that state's coastal province with the most victory points (then the lowest id), and names each when the map tool gave it a formula name; the test checks the two against that module's own resolver. A recipe is composed from the holder's language elements by the generator's own rules, as the hand-composed Aenoran towns are, and the recipes are tried in order; a plain name is written as it stands. The Gunwaithic coast (*Waith*) and the Leren shore (*vaith*) are left out of the recipes because they read as the retired -waith names (K27). A holding left unnamed is listed in the report's `holdingsUnnamed`, and the test fails on it. The holdings run before the hand-composed Aenoran towns, so Aenor's crown port keeps its plain name. Their names and meanings are proposed until the owner accepts them.


## Stability

A map write renumbers states, provinces and regions. Each name is drawn from a seed made of the grid position of the place's anchor (the centre of the largest province of a state, the province of a point, the mass centre of a region), not from its id. A write that leaves the land where it is gives the same names.

## Files

- `localisation/replace/world_l_english.yml`: the map tool's names file with the natural names written in, UTF-8 with BOM, no version marker.
- `docs/design/world_names.json`: every changed key with its name, language, layer, gloss and anchor.
- `tools/content/data/world/earthly_names.json`: the earthly shares, word lists, heads, memorable cities and taken places.
- `tools/content/data/world/holding_names.json`: the names of the overseas holdings and their ports.
- `tools/content/world_names.test.mjs`: coverage, uniqueness, font, capitals, determinism, the earthly shares, the cities, the holdings and their exclusions.
- `docs/plans/earthly_names/samples.md`: the owner's sample of up to 50 names per group before and after K102, the cities and the holdings.
- `docs/plans/earthly_names/realm_renames.md`: the proposal of earthly realm names, waiting for the owner.

## Interactions

- Runs after `buildWarfare`, the last other user of the shared name registry, so no earlier module's names move.
- `lib/map_features.mjs` reads state names from the tool's file only for display; the override does not change any id or script.
- No icons, sprites or interface files.

## Open points and future work

- HOI4 Agent Tools 4.8.0 (ZR-22) takes caller names in `create_world`; once it is in use, the names go to the map write and the staged rewrite of the tool's file is no longer needed.
- The earthly layer could take its share per state category or terrain as well as per realm (more earthly names in the Vale's farmland, fewer in the hills); more memorable cities need only rows in `cities`, and the realms of men in the far east and the southern islands could take their own word lists if the owner wants their earthly names to differ from Aenor's.
- Aenoran still names about 860 other places by the generator, so its smaller places share syllables more than the 60 hand-named towns do. `hand_names.json` takes a recipe list for any language, so another language or a longer Aenoran list needs only data.
- Ids renumber when the map is rewritten. Run `node --test tools/content/world_names.test.mjs` after every map write: it fails if a key is left without a name.

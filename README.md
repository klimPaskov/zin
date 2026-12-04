# ZIN

A total-conversion Hearts of Iron IV mod set in **Aoaz**, the world of ZIN.
The campaign opens in 4A 1748 of the Fourth Age, in the reign of the Golden King, while Aoaz still seems at peace; the storyline runs to 4A 1760 and the sandbox to 4A 1800.

ZIN is in active development and is not finished.
The next milestone is the owner's livestreamed playtest, which waits until every part of the game is confirmed playable (see [Known issues](#known-issues)).

## What is in the current build

The last build applied to this repository is `dbb335478` (22 November 2026); a new integration build is being made from the current sources.
The numbers below are counted from the game files of that build.

- **Map.** A 5,120 × 2,560 map of Aoaz with 2,620 states and 844 strategic regions (680 on land, 164 at sea). The Great Wall of Aenor is a natural mountain range between the Middle Lands and the Magical Lands.
- **Realms.** 312 realms (303 of them hold land at the start), plus 75 reserved for realms that can be released or formed in play. Among them are Aenor, the Middle Kingdom, with its crown lands and chartered dominions, Umbravel (Zol's Dead Lands), Volgan's Ember Lands, the elven houses, the dwarf holds and the realms of the Cold, North, Dark, East and South Lands and the isles.
- **Peoples.** Ten peoples (men, elves, Sunhot, giants, ents, yeti, trolls, orcs, the dead and demons), each with its own national spirit, and 124 cultures.
- **Ideologies.** Light, Dominion, Shadow and the Wild replace the base game's four, each with its own stances.
- **Focus trees.** 137 trees with 6,564 focuses, written as data under [docs/design/focus/](docs/design/focus/) and compiled into the game.
- **Events and systems.** 1,673 events. The larger systems include the Golden Court, the fall of Aenor, the watch on Einar, the four wars of the first day, the Waking of Umbravel, the holds of Coldor and the Long Ice, and black powder as a late, rare discovery. Each has its own page in [docs/](docs/).
- **Chronicle.** The Chronicle of Aoaz, an in-game encyclopedia of the world.
- **Interface.** ZIN's own top bar, frames, plaques, fonts and windows replace the base game's look. The work is not finished (see Known issues).
- **Art.** Every picture is generated for ZIN through the owner's image tool: flags, portraits, emblems, focus icons, event pictures and interface art. Each generation is recorded in [art/source/provenance.jsonl](art/source/provenance.jsonl). No assets, text or scripts are taken from other mods.

### Accepted and waiting for the next applies

- **The second roster.** The world bible ([docs/world/](docs/world/)) rebuilt the realm list region by region: 335 realms hold land on the accepted borders (pass 13e, accepted for now by the owner), and 151 more wait behind the map as realms to release or form and as peoples without land. It goes into the game together with the rebuilt map.
- **The rebuilt map.** A new relief (the Wall higher, the south-east a great range), with provinces, states and coasts redrawn along ridges, rivers and shores. A pilot exists; the owner chooses between relief looks V6 and V7.
- **Flags v2.** New arms and four ideology flags for every realm, drawn as battle banners that read from afar; in production, not installed.
- **Ruler portraits.** Portraits of the new realms' rulers, accepted family by family and held for the roster's apply.

## Installing

1. Clone this repository into `Documents/Paradox Interactive/Hearts of Iron IV/mod/zin`.
2. Next to it, create `mod/zin.mod` with the contents of [descriptor.mod](descriptor.mod) plus a `path` line, for example `path="C:/Users/<you>/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin"`.
3. Enable ZIN in the launcher, with no other mods, and start a new campaign.

ZIN is made for Hearts of Iron IV 1.19.

## Known issues

- **The interface is not finished.** Many windows still use the base game's layout in ZIN's materials. Every window is being gone through again, and bad layouts are being redone ([the list of every window](docs/plans/interface_r3/surfaces.md)).
- **Pictures repeat.** Focus icons repeat inside trees, many events share pictures, and many ideas share pictures. A full redraw is under way: each tree its own icons, each event story its own picture, and each visible idea its own picture.
- **Ships.** ZIN's warships are being given the base game's ship models until ZIN's own models exist; until then a hull can show as a box at sea.
- **The first-day wars barely fight** in the first months, and some focus rewards give equipment a realm cannot use yet. Both were found by the long-run tests and are being fixed.
- **Not yet played through.** Whole-game runs to 4A 1800, one on the historical setting and one not, are still to be made before the playtest.
- **Flags and the realm list** in the current build are the first versions; the second roster and flags v2 replace them.
- Some settlement and ruler names are still working names.

## Where things live

| Path | What it holds |
| --- | --- |
| `common/`, `events/`, `history/`, `map/`, `interface/`, `gfx/`, `localisation/` | The game files. Most are written by the content builder; do not edit them by hand. |
| [docs/design/](docs/design/) | The editable sources the builder reads: the realm table [countries.csv](docs/design/countries.csv), the focus trees, the designs of each system. |
| [docs/world/](docs/world/) | The world bible: the frame, the chapters on each land and the second roster. |
| [docs/lore/vault/](docs/lore/vault/) | The owner's lore vault, which is canon. Its Canon Policy separates established facts from proposals. |
| [docs/specs/](docs/specs/) | Specifications, the owner's brief of 21 November 2026 and his answers, and the program record [PROGRAM.md](docs/specs/PROGRAM.md). |
| [docs/plans/](docs/plans/) | Working plans of each lane of work, with their status. |
| [docs/novel/](docs/novel/) | The novel that follows Einar, a separate work in four books. |
| [art/source/](art/source/) | The generated art sources, their provenance and the asset manifest. |
| [tools/](tools/) | The content builder, the world and map scripts, the acceptance and long-run harnesses. |

## Development

- **The content builder** ([tools/README.md](tools/README.md)) turns the design data into the game files deterministically. It builds a staged tree outside the repository, and `tools/content/apply.mts` writes it into the mod in one transaction.
- **[HOI4 Agent Tools](https://github.com/klimPaskov/hoi4-agent-tools)** made the map, the states and the strategic regions, and checks focus trees, events, weighted logic, interface windows and the map.
- **[Agentic HOI4 Modding](https://github.com/klimPaskov/Agentic-HOI4-Modding)** is the kit of skills and agents the coding agents work with; see [CLAUDE.md](CLAUDE.md) or [AGENTS.md](AGENTS.md).
- **Testing** runs on an isolated Linux copy of the game: start-up checks, captures of each window, and long runs of whole games.

## License

No license is granted. All code, art and lore are © Klim Pashkov, all rights reserved. You may download and play the mod; ask before reusing any part of it.

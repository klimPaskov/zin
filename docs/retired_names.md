# Retired names

The owner retired names borrowed from other fiction and real myth, replaced several labels, and overruled a few sentences of the old lore.
This page records what left the player text, what replaced it, which internal identifiers still carry an old name, and the build check that keeps the old names out.

Sources: `docs/specs/owner_brief_20261121.md` (sections 6 and 9), `docs/specs/owner_answers_20261121.md` (answers 13, 15, 17 and 18), the owner's lore of 10 November 2026 (the realm of the gods is Lao), K27 (the -waith names, 24 October 2026), K140 and K141 (Aurevan's creed), K143 (the Golden King dies in 1755).
The mapping of every realm label is `tools/content/data/world/roster.json` (`formerLabels`) and `docs/lore/vault/09 - Development/Names and Retcons.md`.

## The check

`tools/content/checks/retired_names.mjs` runs at the end of the build (`build.mjs`, with the other late gates) and fails it when a retired name stands in built player text: a value of `localisation/english/*.yml` (keys, `[scripted]` references, `£icons£` and `$nested$` keys are not text) or a quoted name or sentence in `common/`, `events/`, `history/` or `interface/` (snake_case identifiers, paths and comments are not text).
`RETIRED` holds each rule with the name or wording that replaces it and its owner source; `ALLOW` holds the few texts that must pass, each with its reason (the music credit of the Afrit super-event quotes the real title of Bach's cantata BWV 147).
The ship and host names of `modules/warfare.mjs` are drawn from the language generator; a drawn name that carries a retired name or the -waith ending is passed over and the next name of the same tongue takes its place.

## 1. Names borrowed from other fiction and replaced labels

Answer 15 ("Keep them all"): the replacements stay and the old names leave the text.

| Old name | Now | Built player text before | After |
| --- | --- | --- | --- |
| Isengard | Melkgard | 82 | 0 |
| Gondolin (Gondollin) | Naamis | 35 | 0 |
| Asgard | Aenoro | 19 | 0 |
| Titanos | Nivaros | 22 | 0 |
| Gunwaith, Gunwaithic | Gunwyn, Gunwynic | (in the -waith row) | 0 |
| Windwaith | Vindael | (in the -waith row) | 0 |
| every other -waith name (75 ship names, host and code names) | the next generated name of the same tongue | 182 (all -waith) | 0 |
| Wonderland | kept: the owner restored it (answers 116, 158, 294); the check no longer retires it | 1 | — |
| Avalon | Rhachia | 3 | 0 |
| Godland | Tor Luni | 7 | 0 |
| Heaven, the realm | Yeni Alang | 13 (both senses) | 0 |
| Heaven, the realm of the gods | Lao | (in the row above) | 0 |
| Hiloron | Hirolon | 8 (one a generated ship name, Hiloronuumo) | 0 |
| Easterling(s) | the peoples of the East Lands, the river peoples, the eastern folk | 2 | 0 |
| Lorien | Lerion | 0 visible (the advisor already read "Guest of Lerion"; the old name stood in a script comment) | 0 |
| the Shire | Tirlan | 0 (only "Keep Order in the Shires", a plain English word, which stays) | 0 |

"Before" counts the hits of the check over the tree applied at commit d1f0ede0a; "after" counts them over a partial scratch build of the text modules (see section 6).
The sentences were changed at their sources: the focus designs under `docs/design/focus/`, the Chronicle entries, the event and mechanic data, the cultures, faiths and demography tables, the game rules and the loading tips.

Mapping conflicts: `tools/content/data/geography/name_table.json` maps Isengard to Minnolomak and Gunwaith to Bulligon (map labels of places, not of the realms); the roster maps the realms to Melkgard and Gunwyn, and the text follows the roster.
The geography tables belong to the map lane and are unchanged.

Identifiers that still carry an old name (not shown to the player):

- Focus trees and their keys: `gunwaith`, `regional_isengard`, `regional_gondolin`, `regional_asgard`, `regional_titanos`, `regional_windwaith`, `regional_avalon`, `regional_godland`, `regional_heaven`, `regional_hiloron`, with their localisation keys (`zin_gunwaith_*`, `zin_regional_isengard_*` and so on), ideas, focus art cells (`tools/content/data/focus_art_cells.json`, `idea_art_cells.json`), AI strategy plans (`zin_gunwaith_historical`, `zin_gunwaith_plausible`) and character ids (`zin_gunwaith_branorn`, `zin_regional_isengard_alddok`).
- The language id `gunwaithic` (and `tritonic`, section 2); the variable `zin_cold_isengard_defiance`; the flag `zin_asgard_harbours_barred`.
- Lerion: the character id `zin_lorien` (its portrait file is `gfx/leaders/zin/lore/zin_lorien.dds`), the scripted effects and triggers `zin_sun_lorien_rides`, `zin_sun_lorien_falls`, `zin_sun_lorien_leads`, the super-event `zin_se_lorien_falls`, the event pictures `beat_lorien_*` and the Chronicle entry key `lorien`, whose tracked plate is `art/source/chronicle/plates/lorien.png` with its provenance line.
  The flags `zin_lorien_dead` and `zin_lorien_rides` are renamed `zin_lerion_dead` and `zin_lerion_rides`, and the advisor token `zin_einar_guest_of_lorien` is `zin_einar_guest_of_lerion`.
- The sample names of `tools/content/data/world/languages.json` (Isengard, Windwaith, Wonderland, Gunwaith, Gondolin, Godland, Asgard, Avalon, Hiloron, Titanos, Heaven): recipes the generator reserves and tests, not shown in the game.
- Map data: the drawing labels (`tools/content/data/labels.json`, `map_tool_names.yml`, `geography/`) and `tools/politics/` (Lerenwaith).
- The design history `docs/design/alternate_history.json` keeps the names in its notes.

A later identifier rename touches, for each tree, the focus design file name and tree id, the compiled focus, idea and localisation files, the focus layout, the art cells and the icon registry (`tools/content/data/ui/icon_registry.json`), the AI strategy plans, the roster's `focusTree`, the tests that name the tree, and the specs; for the Chronicle key it needs the plate renamed with its provenance record (art lane).

## 2. Triton's Islands become Maelwen's Isles

Answer 13: the islands are named for Maelwen, the New God of fair weather and safe waters; every "Triton" and "Tritonic" goes.
The islanders' tongue is Margic (`docs/world/FRAME.md` section 3), and the old label "Triton's Ocean" is the Sea of Maelwen.

| Old text | Now | Built player text before | After |
| --- | --- | --- | --- |
| Triton's Islands (the region, the theatre, the eleven realm subtitles of the Chronicle, cultures, faiths, the company, the leagues) | Maelwen's Isles | 28 (all Triton and Tritonic hits) | 0 |
| Tritonic (the tongue) | Margic | (in the row above) | 0 |
| The Triton Charts (technology) | The Charts of the Isles | (in the row above) | 0 |
| Chart Houses of the Triton's Islands (league) | Chart Houses of Maelwen's Isles | (in the row above) | 0 |
| the Triton islanders, the Triton island lordships | the islanders, the island lordships of Maelwen's Isles | (in the row above) | 0 |

The region's display name is the roster's `regions.tritons_islands`; the theatre name is `REGION_NAMES` in `modules/vanilla_removal.mjs`; the Chronicle's region title is in `modules/chronicle.mjs`.
The league collections read "Lands of Maelwen's Isles": `modules/diplomacy.mjs` drops the article before a name in the possessive.
"Triton's Ocean" stands only as a former map label in the geography tables and reaches no player text.

Identifiers that keep the name: the region key `tritons_islands` (roster, economy, Chronicle, collections `zin_region_tritons_islands`, `ZIN_THEATER_TRITONS_ISLANDS`, `ZIN_COLLECTION_REGION_TRITONS_ISLANDS`), the scan label `Tritons Islands` of the geography tables (read by the technology packages, the forces AI and the country builder), the shared tree `shared_tritons_islands` and its codes (`zin_tritons_set_side`, the Tritons opinion modifiers), the character file `world/characters/tritons_islands.json`, the history file `world/history/tritons_islands.json`, the technology id `zin_tech_triton_charts`, the language id `tritonic` (loc key `zin_lname_tritonic`), the economy spirit `zin_econ_tritons_islands`, and the vault notes "Roots of Triton's Islands" that the Chronicle cites as sources.
The heraldry tables (`heraldry.json`, `heraldry_additions.json`) keep "Triton's Islands" in their `region_name` and prompt text: they are the art lane's generation records, not game text.
A later rename of `tritons_islands` touches the roster's region key and every realm row, the geography scan labels (map lane), the economy and technology package tables, the forces AI, the collections and theatre keys, the shared tree file and its ids, the two data file names, the tests that name them, and the specs.

## 3. The Golden Cause and King Edranel the Golden

Brief section 6: the Lost Cause is the Golden Cause; it began in the war against the Great Necromancer and was not founded by the Golden King.
Answer 17: it was sworn when Parim fell to Elzon; the King made himself its master.
Answer 18: the Golden King's own name is Edranel, the hero-king Edran's name in a form of his own; K143: he dies historically in 4A 1755.

| Old text | Now | Built player text before | After |
| --- | --- | --- | --- |
| the Lost Cause (the league, its faction, decisions, ideas, the court window, the ending, the Chronicle, events and focuses) | the Golden Cause | 111 | 0 |
| the Golden King founded the Lost Cause (in 4A 1741) | the Cause was sworn when Parim fell to Elzon; in 4A 1741 the King made himself its master | every founder sentence (Chronicle 603, 706, 1004, 515, 517, 627; the endings; the Blessing of the League) | 0 |
| No chronicle gives his own (personal) name | His own name is Edranel; King Edranel the Golden | 2 | 0 |
| the ruler "The Golden King" | King Edranel the Golden (`world/characters/middle_lands.json`, given name Edranel) | 1 | 0 |
| The Golden King does not die in 4A 1750 (divergence) | in 4A 1755 | 1 (design text) | 0 |

The founder sentences were rewritten one by one: "its founder" became "its master", "the league the Golden King founded" became the league he took, leads or made his own, and the history event of 4A 1741 is "The King Takes the Golden Cause".
The year 4A 1741 stays as the year the King took the mastership.

Identifiers that keep the old name: the variable and flags `zin_aenor_lost_cause`, `zin_lost_cause_member` and the rest of `zin_*lost_cause*`, the faction `zin_faction_lost_cause`, the decision category `zin_aenor_cat_lost_cause`, the idea `zin_aenor_lost_cause_court`, the trait `zin_trait_lord_of_the_lost_cause`, the Chronicle keys `lost_cause` (1004) and `ending_lost_cause` (627), the ending ids, the focus keys (`answer_the_lost_cause`, `oaths_of_the_lost_cause`) and their art cells, the pictures `lost_cause*`, and the vault note `06 - Politics/The Lost Cause.md` with the sections the Chronicle cites as sources (`Possible Endings.md`, `Kingdoms Factions and Conflicts.md`).
The art subjects in `tools/content/data/sprite_art.json` keep "The Lost Cause" in their prompt text (art lane records).
A later rename touches the court mechanic (`modules/mech_aenor.mjs`, `lib/mech_aenor_*.mjs`), the diplomacy faction, the endings and world tension, the focus designs and art cells, the Chronicle keys and plates, the specs' register (`docs/specs/04_mechanics/00_shared_contract.md`, `00_contract_additions.md`) and the tests that name them.

## 4. Golbran, Aurevan's titles and the realm of the gods

Brief section 9: Golbran is not named where his own part does not justify it.
The rule of cosmology in "The Order of Being" (`zin_chr_103_p3`) stands without him ("A being that does not age can still die"), and the Third Age passages that named "Varner and Golbran" as the makers of the resistance keep Varner alone: The Third Age (401), The Long Occupation (403), The Unconquered Forest (404), The Black Roots (405), The Lantern Chain (406), The War of Unbinding (407), Varner's Unbinding (504) and Elzon (714).
His own page (711) and the last war (the dragon's return, Varner's ward, the battle in the palace, the coronation, Einar's and Afrit's pages) keep him.
Golbran in the built Chronicle text: 32 times before, 19 after.

K140 and K141: Aurevan preaches one god working through him and calls the twelve false.
Only the plainly wrong titles change; the deeper rewrite of his religion belongs to the Chronicle lane.

| Old text | Now | Built player text before | After |
| --- | --- | --- | --- |
| the New God of Deliverance, Protection and Renewal (Chronicle 409, 510, 704; the cultures' faith text) | the Deliverer, the prophet through whom the one god works | 3 (the rule counts the capitalised title) | 0 |
| King of Aenor, First of His Name, and New God of Men (Chronicle 605, 704); King of Men and New God (Afrit's page) | King of Aenor, First of His Name, and the Deliverer, prophet of the one god | (in the row above) | 0 |

The realm of the gods is Lao (owner lore of 10 November 2026): Einar's spirit "reached Lao, the realm of the gods" (`zin_chr_620`), and the Noon Pilgrimage faith names Lao (section 1, commit b0aec675d).

## 5. How this was checked, and what a full build still has to show

The "before" counts come from the check run over the game files applied at commit d1f0ede0a (518 hits over 42,279 localisation values and 24,991 script strings).
The "after" counts come from a partial scratch build outside the repository: the text-bearing modules (lore, cultures, names, diplomacy, technologies, warfare and forces, the mechanics, the world and crown events, the Chronicle, the focus trees and kinds, the regional decisions, the super-events, the economy, the deep past and the additions) were built into memory and their localisation and script text written to a scratch folder, 36,453 localisation values and 22,555 script strings, with no hit.
Not covered by that partial build, because those modules need the staged output of earlier steps: the characters and advisors (`modules/characters.mjs`), the game rules (`modules/rules.mjs`), realm life, the presentation, frontend and interface text, the vanilla bridges and the text sweep.
Their sources were searched directly and carry no retired name in player text; the first full build with the check in place is the proof for them.
The ship, host and code names change wherever a filtered name drew a replacement, and later draws of the shared name registry may shift with them; the full build shows the new lists.

## 6. The vault and the specs

The vault notes that still used the old names as current carry the corrections, each marked with its owner source: `03 - Figures/Golden King.md` (Edranel, the Golden Cause he took rather than founded, his death in 4A 1755), `06 - Politics/The Lost Cause.md` (headed "The Golden Cause"; the file keeps its name so that the vault's links and the Chronicle's sources resolve), `05 - Geography/Middle Lands and Aenor.md` (Aenoro for Asgard, the Golden Cause), `06 - Politics/Great Powers and Relations.md` (Aenoro, Melkgard, Naamis) and `07 - History/Fourth Age Chronology.md` (Maelwen's Isles, Melkgard, Gunwyn, the Golden Cause in 4A 1741, the King's death moved from 4A 1750 to 4A 1755).
Nothing else in those notes was rewritten.
The Chronicle paragraphs that cite these sections now read as stale against them (a warning of the Chronicle check) until the Chronicle lane stamps them again.

The specs under `docs/specs/` still carry the old names in about 1,400 places in 99 files (the world bible, the Cold Lands and Western Crossing mechanics, the focus-tree specs and the rest); they are design records written before the rulings, and some tables are read by tests (the warfare spec's technology table, corrected here for The Charts of the Isles).
They were not rewritten in this pass; this page and the roster are the current mapping.

## 7. The common calendar and the catastrophe at Elzon's death

The common calendar was called "the Reckoning of the Twelve", an agent's name of 24 October 2026; the owner's word *the Reckoning* names the end that Aurevan's creed foretells (brief section 8).
The calendar is now **the Taveron**, a Common name in the Middle Lands' sound (Parimic *tavu*, bread: the farmer's year of the Twelve); the name is the lore lane's choice, not the owner's.
It changed at its sources: `reckonings.json` (the calendar's own name in every language), `roster.json`, `pantheon.json`, the East, Ember, Sun and South histories and characters, `docs/lore/references/calendar.md` and `pantheon.md` (where the calendar's clergy, "the Reckoners", are now the Taveron-keepers) and the tutorial spec.
The rule `reckoning_calendar` keeps the old name out of player text.
Other names with the word stay: they are not the calendar (the dwarf faith "The Deep Reckoning", the Kingson Reckoning of 4A 1690, Stabilo's "The Reckoning of the East", the Reckoning House of the Meqqar lake and the Cord-Reckoning).

The owner ruled that no magical catastrophe accompanied Elzon's death (brief section 8): the Deliverer's faithful believe he saved the world, the First Coming.
The rule `elzon_catastrophe` keeps the superseded sentences ("a catastrophe came with his death", "shielded the people from it") out of player text.

A partial scratch build of the calendar and Chronicle modules (342 staged files, 3,057 localisation values) has no hit of any rule.

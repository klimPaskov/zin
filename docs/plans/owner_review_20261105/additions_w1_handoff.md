# W1 handoff: the peoples and lore of the roster additions

Wave W1 of [additions_content_plan.md](additions_content_plan.md) is the source of everything below; waves W2 to W5 read it. All of it is proposed design under K84, K94 and K96 and the lead decisions of 8 November 2026, and none of it is applied to the mod: the 139 rows stay in `roster.json` `additions` until the lead moves them.

## Where W1 wrote

| What | Where | Written by |
| --- | --- | --- |
| People, kind, culture, second culture, tongue, faith (`{ id, name, pantheon, follows }`) and calendar of every addition | `tools/content/data/world/roster.json` `additions` | `tools/migrations/additions_peoples.mjs --apply` |
| Roots and sign of every addition (K67, `canon: "proposed"`) | the same rows, fields `roots` and `sign` | the same, from `tools/migrations/additions/lore/<region>.json` |
| 37 cultures (36 new peoples and the Shachihata march) and 28 faiths | `tools/content/data/world/cultures.json`, `tools/content/data/cultures_game.json` | the same, from `tools/migrations/additions/peoples.mjs` |
| 20 naming languages | `tools/content/data/world/languages.json` (isolates), `language_ids` 30 to 49 | the same, from `tools/migrations/additions/languages/<id>.json` |
| The kit each new people borrows | `tools/content/lib/roster.mjs` `GAME_PEOPLE` | by hand, equal to `peoples.mjs` `KITS` |
| Vault notes | `docs/lore/vault/04 - Peoples/Peoples of the New Realms (proposed).md`, `docs/lore/vault/07 - History/Roots of the New Realms (proposed).md` | the merger |
| Per-realm list with culture and lore state | [roster_additions.md](roster_additions.md) | `tools/migrations/roster_additions.mjs --plan` |

`roster_additions.mjs --apply` keeps W1's fields of each row (`carryW1`), so the map lane can re-run it. The merger is idempotent: edit the sources in `tools/migrations/additions/` and run it again.

## The decisions W1 took

- **Drawn realms (K96).** Arcedor, Leimon and Eronola (lake_aenoran), Infous (vale_folk), Perlona (march_folk) and Hornan's Kos (redbark_tribes) stay men; Daldar stays gnomes (holt_gnomes) and Ronbo dwarves (west_delvers). Of the seven East and South realms, Liotus and Luthuus stay men (river_kings), because K84 asks for small creature realms and these are the two great lands; Esiurth takes the Tiruun frost giants, Shindor the Suunaq, Hardfich the Dunorar, Tumo the Shemaar and Finingrenros the Hoolshiin. Tinton takes the Koldrok ice trolls and Modhi Rodirik the Iselwen owl-sages. Each of these carries its K94 kind in `kind`, so it takes that kind's shared tree; their `source.peopleDecision` records the change.
- **Tongues.** Twenty living creature peoples speak a language of their own. Koldrok speak Trollish, Tiruun, Groonar and Dunorar the Giants' Speech, the Shachihata Infernal, the Taxum the Rite-Tongue (Talsel's public tongue is Aenoran), the Tzorrin Orran. The Kuthar, Nyelith, Ulvkarn, Rudthel, Zhavesh, Kaar, the devil of Ergos, Gektor's household and the arcanists have no tongue of their own (`no_language_cultures`) and each realm row names the tongue of its land: the dead speak the tongue they spoke alive (Rhavoth Alerhic, after the Kalioth kings; Vorheul Coldic, after the Sunfields). The arcanists' reserved language stays reserved; Roka's people have no tongue (V4) and keep the neutral blend.
- **Faiths.** New peoples keep a faith of their own except where they are a branch of a people that has one (Koldrok the Hunger and the Stone, the giants the Cairn-Faith, the Shachihata the Pact-Rite). The golems, Roka's people, the devil of Ergos, Gektor's household and the arcanists have no faith recorded (`none`), because the vault leaves their nature open.
- **Calendars.** Creature peoples count by the seasons (`season_count`); the bog covens and the stone-gaze mothers keep the Cords (`knot_cords`), the tide-dwellers the Storm Years, the deep-moles the Delving Count, the Shachihata the Count of the Halls; the cursed clans, the blood houses, the Quiet School, Gektor and the arcanists live by the twelve; the dead, the golems, Roka's people and the devil have none.

## For W2 (flags)

- Draw each flag from the row's `sign.device`; `sign.origin` and `sign.meaning` say what it must convey. Every device names its field colour.
- The culture's `palette` (`world/cultures.json`) and `flag.motif` and `alt` (`cultures_game.json`) are the style; the region's small flags must stay apart (`docs/specs/08_art_and_assets/06_heraldry.md` 1.2 and 1.3), so the designers may move colours, never the emblem.
- New rows have no `heraldry` field yet: W2 sets it as the existing realms do.
- Forbidden on every flag: a god's device, a letter or rune, a cross, a real-world flag, a named person. Demonic flags (the Shachihata) may carry a pentagram.
- Art through `hoi4_imagegen` on gpt-6-luna only, with provenance in both copies.

## For W3 (rulers and portraits)

- One portrait pool per new people. The pool size follows the culture's tier (`portrait_pools.per_sex_by_tier`: tier 2 four per sex, tier 3 two per sex); `heraldry_and_look.portrait` is the look line. Use hoi4-character-art-direction: none of these peoples is a reskinned man.
- Until a pool exists, each borrows its kit (`GAME_PEOPLE`): the kits are temporary, not a statement of what the people are.
- Roka's people appear only as "Roka's people" or "the rhinoceros-headed folk of the Abyss" (V4); the golems' portrait line is "emblem only"; Gektor is one unique figure, his household hired folk of every people.
- Names: the row's `language`. For a kind with no tongue of its own it is the land's tongue, so a barrow-king of Vorheul carries a Coldic name. The 20 new languages give given names, houses, epithets and two ruler titles each (`person.titles`).

## For W4 (focus trees)

- The shared tree of each K94 kind (creature_realms.md, Kinds) now also serves the drawn realms whose `kind` is set (Tinton, Modhi Rodirik, Esiurth, Shindor, Hardfich, Tumo, Finingrenros; Ronbo the Dwarf Holds, Daldar Olodor's holt tree). The realms of men (the five Middle Lands dominions, Hornan's Kos, Liotus, Luthuus) take the region's trees.
- Hooks W1 leaves for the trees: each culture's spirit (`cultures_game.json` `spirit`, `spirit_desc`), each faith's festivals (timed flags through `zin_faith_<key>_hold_festival`), the roots and signs (the deeds and relics each realm can restore or lose).
- Two K94 branch names break the banned list and need new names: Meqqar "Salt and Steam" (steam) and Dunorar "Giant Steel" (steel).
- Talsel's school is secretly Elzon's remnant; its roots and culture show only the public face. The reveal belongs to the tree and its events.

## For W5 (history, AI, localisation)

- The country files take the row's culture, second culture, language, faith and calendar; every calendar used exists in `reckonings.json`.
- When the first realm of a new culture moves to `realms`, drop that culture's `unused` note in `cultures_game.json` (the check warns while both exist) and fill the culture's `countries` in `world/cultures.json` as the roster migration does; move the row's `roots` and `sign` into the region's history file with the rest of its history entry.
- Talsel will warn that it speaks Aenoran while its culture speaks the Rite-Tongue; that is the design (its public face).
- The people names of the 36 new people ids need localisation where the game shows a people; the culture and faith texts are already in the data the cultures module localises.
- AI: the behaviour codes stand as in creature_realms.md; the seven drawn realms that changed people take the code of their kind (W5 to set; the rows have `behaviour: null`).

## Notes from the writers

- Proposed dates and names W1 coined: the Ice Winter of 4A 1203 (Lomkerm), 4A 1522 (Ulw-Moruk), the Tithe of Nights (Atssuun), the Quiet Mile and the Egg War (East Lands). Lomkerm is written as a lesser spur hold of the Stone Road, beside the four holds of Gromatrak; Cologon Forest keeps its reading.
- Dlomntod and Medek are written as isles of the Magical Lands (the lead's placement), although the Zol's Mistake dossier gives them to the Mistake.
- Shemaar carries its own place-pattern table (its site names are two words, head first); the other new languages use the default table.
- 26 signs were rewritten so that realms of one people do not share a motif; no device repeats another of the additions or of the existing realms.

## Open for the owner

The readings of Liotus, Luthuus, Esiurth, Hardfich, Finingrenros, Tinton and Perlona are still uncertain; W1 wrote their peoples and lore on the lead's readings and they change with the owner's.

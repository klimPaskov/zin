# The Arcanists are men (owner answer 343): what the world lane did, and what is left for the peoples lane

The lead's ruling, 28 November 2026: Zhen's people become men; the Arcanist guild stays Zhen's culture and its courtiers' identity (rune pins and workshops).

## Done (world lane, roster v2; applies in the joint apply)

- `tools/migrations/roster_v2_overlay.py`: Zhen (ZHN) people `arcanists` to `men`, with `courtFollows`; culture `zhen_arcanists`, heraldry `zhen_arcanists`, language and kind `arcanists` stay.
- `tools/migrations/roster_v2_characters.mjs`: a realm with `courtFollows` moves every courtier of the former people to the new one (Zhen: the ruler, the heir and the six courtiers, 7 people fields).
- The game kit was already men: `tools/content/lib/roster.mjs` maps `arcanists: 'men'`.

## Left for the peoples lane (when it is restored); nothing here was changed

- `docs/specs/04_mechanics/peoples/arcanists.md`, `00_framework.md` and the README: the Arcanists as a people of their own. Under answer 343 they are men of a craft guild: retire the spec or fold its guild systems into Zhen's realm content.
- `tools/content/modules/peoples_systems.mjs` (`BUILT` lists `arcanists`) and `tools/content/modules/focus_kinds_a.mjs` (`KINDS_A` lists `arcanists`): the People's Ways systems and the focus kind built for the people.
- `tools/content/data/world/cultures.json` (the culture `zhen_arcanists` names people `arcanists`), `heraldry_additions.json`, `additions_content.json` (kind `arcanists`), `portrait_additions.json` (four pool entries of people `arcanists`), `portrait_kinds.json` and `portrait_anatomy.json` (an `arcanists` look): move to men with the guild's marks (rune pins, workshop dress), as answer 343 says the look is.
- `tools/content/data/world/population_targets.json`: `design.peoples` shares `arcanists: 0.03` in its region mix, and the realm row ZHN carries people `arcanists`. The row follows at the next `population_targets.mjs --write`, which the lead set for after the re-cut is written; the design share is the peoples lane's to move to men.

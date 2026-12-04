# Own sprites for decisions, decision categories, commander traits, state modifiers and balance-of-power sides

Owner answer 225 passed the new decision, decision-category and commander-trait icons.
The art installs by rewriting the texture of one existing spriteType (`tools/content/modules/sprite_art.mjs`), so every entry whose icon is drawn separately needs a sprite of its own first.
`tools/content/modules/own_sprites.mjs` gives each one, in the content builder, and `docs/plans/assets_bulk/sprite_map.json` lists the result for the assets lead.

## What the step does

It runs in `build.mjs` after the decision seals and idea art and before the sprite art.
It reads the staged tree, rewrites the icon lines, declares the new sprites in `interface/zin_own_sprites.gfx` and stages `art/source/own_sprites_manifest.json`, the plan the map is copied from.
Each new sprite points at the texture its entry shows today, so nothing changes in game until a picture is installed.

| Family | Sprite | Key |
| --- | --- | --- |
| Decision | `GFX_decision_zin_d_<key>` | One sprite per distinct localised name (compared case-insensitively, colour codes and calls removed): the key is the first decision of that name in file order, the same key `icon_batches.mjs` draws it under. |
| Decision category icon | `GFX_decision_category_<id>` | The category id, which already starts with `zin_`. |
| Commander trait | `GFX_trait_<id>` | The trait id: the name the engine looks up for a unit-leader trait. |
| State modifier | `GFX_modifiers_<id>` | The dynamic modifier id (`common/dynamic_modifiers`); the ids already start with `zin_`, so the sprites follow the existing `GFX_modifiers_zin_…` names. |
| Balance-of-power side | `GFX_bop_<id>_side` | The side id (`common/bop`), the base game's form `GFX_bop_<tag>_<name>_side`. |

A sprite that is already one entry's own stays as it is, so accepted seals and installed art stay valid.
Own means: for a decision name, one sprite shared by all decisions of that name, declared once in the interface files and named by no other decision; for a category, a `GFX_decision_category_` sprite declared once and named by no other category.
Decisions of one name that sit on different sprites move onto the group's one sprite and show the texture of the first decision (four names, listed in the map as rows with two entries under `was`).
A category that shows an idea picture gets its own category sprite with that texture, because a category icon is a `GFX_decision_category_` sprite, never an idea picture.
A modifier whose sprite is already its own (declared once in ZIN's interface files, not an idea sprite, named by no other modifier) keeps it; the 41 habitat modifiers that shared one sprite, the idea pictures and the one base-game sprite get their own.
A dynamic modifier with no `icon` line is hidden in the interface (wiki, modifiers: "if the icon is not specified, it will be hidden"): its row has `hidden: true` and `sprite: null`, no sprite is declared and no icon line is added, because that would make it appear.
Showing one is a content decision: add its icon line and a sprite, or ask the content lane.
A trait is declared in ZIN's own file with the base game's texture (`legacy_lazy_load` kept); a trait the base game has no sprite for points at `GFX_trait_unknown`'s texture until its art arrives.

The category picture (`picture = GFX_decision_cat_picture_…`) is a different sprite and family (`decision_category_picture`) and is not touched here.

## The map

`sprite_map.json` has one list per family (`decision`, `decision_category_icon`, `commander_trait`, `state_modifier`, `bop_side`) with one row per sprite:

- `artKey`: the key the art is drawn and installed under (`art/source/sprite_art/<family>/<artKey>.png`).
- `name`: the localised name (decisions only).
- `sprite`: the spriteType the art installs onto, declared once.
- `entries`: every decision, category or trait id that sprite serves; find a batch key here, then install onto `sprite`.
- `texture`: what the sprite shows until its art is installed.
- `new`: declared by this step in `interface/zin_own_sprites.gfx`; otherwise an existing sprite that already was the entry's own.
- `was`: the sprites the entries showed before (new rows only).
- `hidden`: a dynamic modifier with no icon line (see above); its `sprite` and `texture` are null and there is nothing to install onto.

Regenerate it after a build: `node tools/content/modules/own_sprites.mjs map <staged dir>`.
The build warns when the committed map differs from the manifest it just staged.

## Checks

`tools/content/own_sprites.test.mjs` builds small staged trees and checks that no two names, categories or traits share a sprite, every new sprite is declared exactly once, kept sprites are not touched, and the step fails on a decision without a scalar icon, a doubled id or a source sprite nobody declares.
Its last test reads the committed map and checks the same on the real list.

## Future

Conditional decision icons (`icon = { key = … trigger = … }`) are not supported: the step stops on one, so a later use needs its own rule.

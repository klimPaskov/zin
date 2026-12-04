# hoi4-imagegen: the medal family has no frame-strip support (assets lead, 24 November 2026)

For the hoi4-imagegen tools worker. Found while preparing ZIN's own unit medals.

## What the game uses

- `common/unit_medals/00_default.txt`: each medal entry names a strip sprite and one frame of it, `icon = "GFX_medal_icon_rom"` with `frame = 1` to `frame = 5`. The frames of a strip are different medals of one country or ideology (Romania: Military Virtue, the Crown, Faithful Service, the Star, Michael the Brave), not ranks of one medal.
- `interface/medals.gfx`: `GFX_medal_icon_rom` is `gfx/interface/medals/ROM_medal_strip.dds`, `noOfFrames = 5`, 140 x 42 (frame 28 x 42); every strip has a `_large` twin (`ROM_medal_strip_large.dds`, 280 x 84, frame 56 x 84). Strips with 2, 4, 5, 6, 7, 10 and 12 frames exist.
- The single 16 x 28 medal pictures (`GFX_generic_communism_medal_1` and so on) are defined in medals.gfx, and no interface (.gui) or common file references them.

## What the tool does

- `hoi4.image_families` for `medal`: canvas 16 x 28, frames 1, accepted [[16, 28]]. Its evidence line says: "Single-frame 16x28 medal; the 4, 7 and 2-frame medal strips selected by frame = N are not covered."
- So the tool's only medal form is the one the game does not show, and the form the game shows (a frame strip of 28 x 42 frames with a 56 x 84 large twin) has no family, no frame-count planning, no strip assembly, no validation of frame size, and no install of a strip and its large twin together.

## Asked for

A medal-strip family (or a strip mode of `medal`): per-frame canvas 28 x 42 with the 56 x 84 large twin, a frame count, assembly of N approved medal pictures into the strip and its large twin in a given order, the family's checks per frame, and install of both DDS files with a sprite handoff (`spriteType` with `noOfFrames`).

## Meanwhile in ZIN

The twelve approved medals were cut at 16 x 28 by the family. They were re-cut from their large source cuts onto 56 x 84 and 28 x 42 frames and placed in one strip of 12 and its large twin by a local script (resize and placement only): `docs/assets/assets_bulk/medal_strip/` with a manifest. Nothing is installed until the content names the strip.

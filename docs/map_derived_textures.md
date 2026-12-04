# Map textures derived from the map (K130)

Owner decision K130 asks that nothing vanilla stays visible on the map. Before a map style is chosen (`docs/plans/map_style/proposal.md`), three vanilla files that show Earth's geography on Aoaz are replaced by files the content builder derives from ZIN's own map. Code only reads, resizes and converts the map's own data, and no art is invented.

## What is built

| File | Vanilla | ZIN | Module |
| --- | --- | --- | --- |
| `gfx/minimap/minimap.dds` | A picture of Earth, 268 x 97, A8R8G8B8, 1 mip | The land colour map and the first water colour map, mixed by the share of water provinces under each texel and reduced to 268 x 97 (same format) | `tools/content/modules/ui_minimap.mjs` |
| `map/terrain/fow_rgb_waterspec_a.dds` | Earth-shaped, 2816 x 1024 DXT5 with 12 mips, stretched over Aoaz | Half the map's size (2560 x 1280), A8R8G8B8 with the full mip chain (12). RGB is a grey fog tint: on land, a base grey hillshaded from `heightmap.bmp`; on water, a grey that brightens toward the coast. Alpha is the sea sparkle: low near the coast and full on the open sea, with a flat low value on land. Levels are vanilla's, measured on vanilla's own map | `tools/content/modules/map_fow.mjs` |
| `gfx/posteffect_volumes.txt` | 22 values blocks, 3 height volumes and 27 colour-grade boxes at Earth's coordinates (Brazil, Africa, Japan) | The seven base blocks the height volumes need (their keys read from the installed file, so the base look is unchanged), the three height volumes, and 47 boxes on the 16 regions of the geography model. Each region has its own day and night block, which inherits the base block and changes nothing yet | `tools/content/modules/posteffect_volumes.mjs` |

All tuning values live in `tools/content/data/map_derived.json`. The shared readers (BMP, the water mask from `provinces.bmp` with the sea and lake provinces of `definition.csv`, the DDS writer with mips) are in `tools/content/lib/map_raster.mjs`. The build calls the three modules right after the High Roads step. They read the map files of the checkout, so every map write by the map lane carries through at the next build. The modules write no file of the map lane (`map/*.bmp`, the colour maps, state and province data).

## How it interacts

- The map lane owns the inputs: `map/provinces.bmp`, `map/definition.csv`, `map/heightmap.bmp` and the colour maps in `map/terrain/`. The geography model regions (`tools/content/data/geography/import/aoaz.geography.json`) place the colour boxes.
- The minimap widget (`minimap.gui`, the interface lane's) draws the whole world in its 268 x 97 picture, so the picture is the whole map squeezed to that size, as vanilla's is.
- The asset check treats `gfx/minimap/minimap.dds` and the fog map as derived files (rules `minimap_world` and `map_file` in `tools/content/data/assets/families.json`).
- `tools/content/map_derived.test.mjs` checks the formats against the vanilla files, the colour rules on synthetic maps, that every colour box lies inside the map, and that no Earth box is left.

## Graphics defines (item 4): nothing changed, and why

The proposal's only map-size define is `GMT_OFFSET` (the x position where the day-night terminator starts; vanilla 2793 on a 5632-wide map). The same value, and the pole offsets `SOUTH_POLE_OFFSET` and `NORTH_POLE_OFFSET`, are also hard-coded as `static const` in the installed shader include `gfx/FX/standardfuncsgfx.fxh` (lines 323, 330 and 331). The shader computes the night shading from its own constants and the real map size. Changing the define alone would put the engine's value and the shader's out of step. On Aoaz the offset is only a phase of the day-night cycle, and neither value shows Earth's shape. So these move together with the shader-constant patch step of the map style (proposal section 5.1, "patched copies"), not alone. `SUN_LATITUDE = 848` (no comment in the file, not in the shader) is left alone for the same reason: its effect is not documented. Every other define the proposal lists is part of the look (light, colour, borders, fill) and waits for the owner's choice of style.

## Future work

- The chosen style tunes the region blocks of `posteffect_volumes.txt` (look-up tables per region, winter values), orders the overlapping boxes (Middle and Magical Lands), and adds ZIN's own look-up tables in `gfx/world/`.
- The minimap can take the style's palette once the land colour map is repainted (proposal section 5.1). It follows that map by itself.
- The fog map could take the map style's fog grey and a sparkle that follows sea depth once the heightmap has depth (today every sea pixel is 89).
- `GMT_OFFSET` and the pole offsets go with the patched shader include.

## Icons and sprites

None. The minimap keeps the vanilla sprite `GFX_minimap_world` (`interface/unitview.gfx`), which names `gfx/minimap/minimap.dds`.

# High Roads: roads on the map, no railways and no trains

Owner decision K100 (9 November 2026): there are no trains in Aoaz. The engine's railways are the High Roads of the glossary (`rail_way`, `railway_map`). This document describes what the player sees and how the content builder produces it. The inventory of every surface that drew a railway or a train is in [docs/plans/high_roads/plan.md](../plans/high_roads/plan.md).

## What the mechanic does

Nothing about supply changes. A High Road is still built level by level (`rail_way`, levels 1 to 5), still carries supply and strategic redeployment, still breaks when bombarded or captured, and still appears in the supply map mode. What changes is how it looks:

1. **The line.** On the map a High Road is a road: a packed-earth footpath at level 1, a beaten cart track at level 2, a gravelled road at level 3, a cobbled road at level 4 and a paved stone road at level 5. A broken road is rutted and washed out. There are no rails, sleepers, junction plates or stations.
2. **The trains.** No locomotive or wagon runs on a road. The engine still spawns its moving "train" along each connected road; every one of them is an entity on the engine's empty mesh, which draws nothing and plays no sound.
3. **The hubs.** A supply hub (`supply_node`) shows no station building. Its icon, its supply lines and its numbers stay.
4. **The bridges.** The railway bridge models are replaced by the empty entity, so the road runs over a river with no rails on it.
5. **The interface.** The railway and train text icons and the intelligence ledger's train tab show a paved road and covered wagons. The two build cursors are a road with an arrow (lay a road) and a road with a milestone (paint a route).
6. **The supply map.** The railway lines of the supply map mode use road patterns (the luminance of the road tiles) instead of the rail-and-sleeper schematic.

## How it is built

| Step | File | Written by |
| --- | --- | --- |
| The empty-mesh entity, the hidden hub station | `gfx/entities/zin_high_roads.asset` | `modules/high_roads.mjs` (`unseenEntities`) |
| The bridge entities | `common/defines/zin_graphics_defines.lua` (`NDefines_Graphics.NGraphics.RAILWAY_BRIDGE_ENTITY`, `RAILWAY_BRIDGE_LARGE_ENTITY`) | `modules/high_roads.mjs` (`graphicsDefines`); each key is checked against the installed `00_graphics.lua` |
| The train database | `gfx/train_gfx_database/generic.txt`, `NSB_generic.txt` | `modules/warfare.mjs` (`trainDatabase`): one wagon, the unseen entity, and one `default` list per ZIN train archetype (`train_equipment` and its variants), so the engine never logs "couldnt find wagon list" |
| The road textures | `gfx/models/supply/railroad.dds`, `railroad_damaged.dds` | `modules/high_roads.mjs` (`roadTexture`, `ddsMipped`) from `art/source/high_roads/road_intact.png` and `road_damaged.png` |
| The cursors | `gfx/cursors/build_railway_line.cur` and `.png`, `paint_railway.cur` and `.png` | `modules/high_roads.mjs` (`cursorFiles`), from approved K82 pictograms |
| The text icons and the ledger icon | `gfx/texticons/railways_texticon.dds`, `gfx/texticons/train_texticon.dds`, `gfx/interface/intel_ledger/train_icon.dds` | the interface reskin, from approved K82 pictograms (`data/ui/pictograms.json`) |

Data: `tools/content/data/high_roads.json`. Test: `tools/content/high_roads.test.mjs` and the train database test in `warfare.test.mjs`.

### The road texture

The installed texture is 64 wide and 320 tall: five stacked 64 × 64 bands, one per level, the road running along the width and repeating along the line. ZIN's is stacked from ten generated tiles (five intact, five broken), each a road strip on a flat magenta ground that the image prompt asks to repeat seamlessly along its length. The module keys the ground to alpha (colour unmixed from the key), cuts the road rows with every column kept, resizes the strip to 64 pixels wide and centres it in its band; heights come from the picture (about 14, 21, 30, 37 and 45 pixels across for the intact road) and must grow with the level. Nothing is blended: the build measures the seam (last column against the first), the opacity mask across the joint, the transparency around the road and the magenta residue against the limits in `data/high_roads.json` and stops on a tile that fails, which is then regenerated. The result is written as uncompressed A8R8G8B8 with the nine-level mip chain of the installed file. The shader is never shipped.

## Interactions

- **Supply and movement**: untouched. `map/railways.txt` is the map step's.
- **Warfare module**: the train database stays warfare's file; the equipment key `train_equipment` and its wagon-train variants are unchanged.
- **Interface reskin**: the three rewired textures are pictogram rows of `data/ui/reskin.json`; the cursors are written by this module until a general cursor writer takes the other 58 cursors over.
- **Landmarks and other entities**: `gfx/entities/zin_high_roads.asset` holds only the entities named here.

## Icons and sprites

No new sprite names. The reused pictograms are `road_up`, `garrison_high_road` and `supply_wagons` in `art/source/ui/pictograms/`; the sprites `GFX_railways_texticon`, `GFX_train_texticon` and `GFX_intel_ledger_train_icon` are defined by the vanilla `.gfx` files and keep their names.

## Future plans and suggestions

- A stone bridge model (D-29 style static model) to close the short gap the road has at a river crossing.
- A wagon column that walks the road on the map, if the owner wants moving traffic back: a new entity of oxen and carts in the train database in place of the unseen entity.
- Road levels could tint by owner or season through the existing shader parameters without touching the shader.

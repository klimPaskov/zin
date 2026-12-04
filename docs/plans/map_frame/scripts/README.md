# Map frame and edge scripts

Deterministic scripts for the map's edges (`../README.md`, `../no_wrap.md`). None writes the repository's game files; each writes into a scratch folder that a test overlay or map-relief's pipeline takes.

## The mesh writer

- `pdx_mesh.py` reads and writes the game's binary `.mesh` container (magic `@@b@`).
  - Objects are `[` repeated to their depth, then a name and a NUL.
  - Properties are `!`, a one-byte name length, the name, a type (`i` int32, `f` float32, `s` strings, each an int32 length counting the NUL), an int32 count and the data.
  - `read()` returns that token list unchanged and `write()` serializes it back.
  - `flat_mesh()` builds a new one-shape mesh on the object tree of a base game mesh (`hoi4_logo.mesh`: `object`, a shape, `mesh` with `p`, `n`, `ta`, `u0`, `tri`, `aabb` and `material`, then `locator`). It takes new positions, normals, four-component tangents, UVs, triangles, a shader and three texture names.
- `test_pdx_mesh.py` is the writer's test: five base game meshes must come back byte for byte through `read()` and `write()`, and a written flat mesh must read back to the same tokens. `frame_build.py` runs it first and stops if it fails.
- Writing flat meshes by code is geometry, not art: their textures are generated pictures (`art/source/provenance.jsonl`).

## The frame

- `band_slice.py <band.png> [min max]` finds the slice of a generated band picture whose two ends meet in the carved leaf row, so the band repeats with no seam by slicing alone.
- `frame_build.py [out]` builds frame 7's strips, title, textures, entities and placement (`../README.md` §8).
  - `frame_build.py --merge <overlay>` copies them into an acceptance overlay (the `tools/acceptance/overlay-sync.sh` layout) and sets their entries in its `content.json` and `world.json`.
- `frame7_composite.py` lays the band and title into a real far-zoom capture at the game's scale (`../frame7_game_scale.jpg`).

## The east-west wall

- `wall_rules.py TAG` makes the wall impassable: wall states, railways and supply nodes, and a check that fails on a breach.
  - Every file it writes is plain UTF-8 with no BOM, as the tree's own state files are; a BOM crashed a boot on 22 November 2026 (`Unexpected token` on the first word, the BOM read as part of `state`).
  - Every state file must pass `state_files.py`, which holds it to what the tree's 2 620 state files meet, with its source state's provinces.
- `state_files.py` checks a `history/states` file: no BOM, LF, `state = {` first, one parsed block, known keys, id equal to the file name's number, a defined category, a list of provinces.
- `test_wall_rules.py [TAG ...]` runs that check on all the tree's state files (all must pass), on five broken cases (all must be refused) and on every file `wall_rules.py` wrote for each tag.
- `cloud_wall.py TAG` paints the wall of cloud so it is seamless.
- `preview_cloud.py TAG [before]` draws the check pictures.
- `wall_test_steps.py` holds the game test's capture steps for map-relief's boot.
- See `../no_wrap.md` §5–6.

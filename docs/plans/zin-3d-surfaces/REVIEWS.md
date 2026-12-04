# Independent reviews of the ZIN surface models (7 November 2026)

Method: each review was a fresh Sonnet agent with no other context that read only two images (a 2 x 2 sheet of the map-scale, front, and left/right or three-quarter/back frames, and one close-up) and a fixed checklist: A subject reads, B geometry integrity, C texture integrity, D silhouette, E proportions, F polish. Renders: Blender Cycles, back faces culled like the game, 1920 x 1080, sheets built by `tools/zin3d_surfaces/montage.py`. Buildings are judged from the front hemisphere (HOI4's map camera never turns); units, ships and aircraft from all sides. No review returned "none".

## Closest to passing (all three are meshy-6-lite standard topology)

- **Castle of Yeldenne** (lite): no holes or black voids in the four standard frames. Residual (all "probable"): a stepped wedge in the keep roof beside the front gable; a slanted lean-to panel at the right of the keep; chunky, uneven merlons; a dark patch between a wall and a tower at lower left; clustered spikes round the lantern base; soft, smeared texture at close range.
- **Golden Court of Parim** (lite): no holes. Residual: smeared arcade interior and torn-edged inset doors on the pavilions (close range); two pennants are jagged shards; the water patch's edge is crumpled; soft texture on the cypress trees.
- **Galley of Aenor** (lite): no geometry findings. Residual: painterly smear on the sail, a lumpy rail, mast base and deck at close range, a cluttered prow where ram, figurehead and cream stripe merge.

## Not accepted (meshy-t2.5 smart topology, open-sheet geometry)

- **Dragon**: visible torn membrane and a black wedge at the wing root, black slivers along the spine and shoulder, frayed trailing edge; the model is otherwise intact.
- **Ox wagon**: visible white fur-card shards at the oxen's shoulders, torn canvas edge and floating strap slivers, black rear opening, smeared seat texture.
- **Harbour, forge works, Aenor city quarter**: black voids in the quay deck, floor and water slab; torn shed roofs; soft textures (the harbour review is the one recorded here; the other two show the same class in their sheets and were not sent to a reviewer).
- **First castle and first palace generations (t2.5)**: missing front wall panels and holes in the terrace floor; replaced by the lite generations above.

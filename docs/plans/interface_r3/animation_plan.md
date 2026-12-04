# Animation on the interface: what the engine allows, what it costs, a first example

The owner asks for animated portraits for the leaders of the powerful realms, special leader frames, and animated particles on the interface (the lead, 18 November 2026). ZIN has 476 scrolling shine strips and no frame-by-frame animation yet. This is a plan for a later tranche, not a build order. Every animation is real per-frame art (`hoi4-frame-animation`), never one still moved, scaled or faded.

## What the engine allows

- **The sprite form.** `frameAnimatedSpriteType` in any `.gfx`: one horizontal strip of equal frames, `noOfFrames`, `animation_rate_fps`, `looping`, `play_on_show`. Any `iconType` or button that names the sprite plays it, in any window, the map's markers included. The base game has 152 of them (alerts, battle plan, construction, deployment, politics, the state view, research), almost all two-frame glows at 0.5 to 1.5 fps, so long loops are not a base-game pattern and need a test build.
- **Portraits.** A character's portrait names a sprite or a texture. Whether the politics view, the leader's tooltip and the diplomacy view play a `frameAnimatedSpriteType` named as a portrait is not proven in this build. It is the first thing to test: one portrait, one build, those three windows. If a view does not play it, the fallback is an overlay (next point), not a still.
- **Overlays.** ZIN already overrides the politics view (`countrypoliticsview.gui`, the Chancery swap). The leader frame there, or a scripted GUI attached to that window (`parent_window_token = politics_tab`, shown only for the realms that have one), can lay an animated `iconType` over the portrait: drifting motes, a breathing glow, a frame of its own. A frame is a sprite of the frame's size, drawn over the portrait.
- **Where it is not possible.** The engine draws the event picture, the advisor cards' portrait crops and the map's unit counters itself; animation there is unproven and is left out.

## What one example costs

- **Frames.** A smooth slow loop wants 16 to 24 frames at 8 to 12 fps (2 to 3 s a loop). Each frame is its own image request (the first a generation, the rest edits of it, so the subject, camera and palette hold), plus a review of the whole loop, so about 20 to 30 requests, at three at a time.
- **Memory.** A portrait at 156 x 210 with 24 frames is a 3744 x 210 strip: 3.1 MB as uncompressed A8R8G8B8, about 0.8 MB as DXT5. An overlay of motes at 200 x 260 with 24 frames is about 5 MB uncompressed. A dozen realms with both is 50 to 100 MB of textures, which the interface's other art also has to share, so DXT5 for portraits and motes, and A8R8G8B8 only where an edge would band.

## A first example (proposed)

1. **The Golden King's portrait frame with drifting gold motes**: a gilt frame of its own over his portrait in the politics view, and 24 frames of motes rising slowly through it and fading at the top, one loop of 3 s. This tests the overlay, the frame and the cost on one surface the owner sees every session.
2. **The Gathering Dark's lantern flame** in the top bar's corner, 16 frames of a guttering flame at 8 fps, once the owner has chosen the bar's two-layer concept (D, E or F), since the corner piece is drawn for it.
3. Only then an animated portrait proper, after the one-portrait test build shows which views play it.

To decide: the realms that count as powerful (a list from the lead or the lore), and whether animated portraits replace the stills or show only in the politics view.

# The map look, K201: three directions as realistic targets, and how the game would make each

**Status:** concept pictures and this note only, 18 November 2026. Nothing is built before the owner chooses.
**Basis:** K201, the owner's words: the map should look a little like the Tolkien maps, mixed with a realistic style, with a little inspiration from a bright storybook strategy-game map. They replace the Woven World (K136), which he refused in K198; all T1 weave work is stopped.
**The lead's terms:** realistic targets only (what the game's map can show); the same piece of Aoaz as the T0 captures; nothing copied or traced, and no image of another work sent to the image tool, so every manner is described in words.
**Disposition:** **the owner chose C, the bright storybook map** (18 November 2026, about 20:55 UTC, in the map lane's session: "i like the c best"). A and B are kept as pictures only. Direction B is direction B of `docs/plans/map_style/proposal.md` (the Illuminated Chart), reread here and made less ornate.

## The sheets

`docs/assets/map_look_k201/sheets/k201_sheet_d1.png`, `k201_sheet_d2.png` and `k201_sheet_d3.png`: close, middle and far zoom. Each sheet sets the game's own capture from the T0 run (b27, `C:\zr3\b27`, the Woven World trial the owner refused) beside the three directions.
- **How they were made:** `hoi4_imagegen`, `chatgpt_login`, gpt-6-luna at high effort. Each concept's geometry anchor is the capture without its top bar. No sign-in or rate warning.
- **Where they are:** the candidates and their prompts are in `docs/assets/map_look_k201/` (`source_png`, `prompts`); `make_sheets.py` composes the sheets.
- **What they are:** targets, never assets.
- **Their names are the model's own** ("Selenor", "King's Reach"); the game letters the realms' real names.
- **One fault of the tool:** with no style picture of my own, it sent four of the mod's window backgrounds as style anchors and its window-plate wording. The pictures are maps all the same, but the prompt file of each records it.

## What the engine fixes, kept in every concept

- the camera and its tilt;
- province, state and realm borders as lines (the border shader, widths by zoom from `BORDER_WIDTH` and the fade distances);
- the realms' colours laid over the ground in the political mode;
- 3D town models and unit figures;
- realm names lettered along the realms in one map font;
- the sea as a flat plane;
- trees as 3D meshes that fade out between camera distances 250 and 350 (`TREE_FADE_NEAR`, `TREE_FADE_FAR`).

## How the ground is drawn, the one fact every direction rests on

`pdxmap.shader` paints each ground pixel as a terrain tile from the atlas (`map/terrain/atlas0.dds`, 4×4 tiles, repeated every 128 map px, with its normal atlas), then lays the colour map (`map/terrain/colormap_rgb_cityemissivemask_a.dds`, 2560×1280, one texel to 2×2 map px) over it with `GetOverlay` at `COLORMAP_OVERLAY_STRENGTH` (0.9 through the T0 patcher). It lights the result with the heightmap's normals (`world_normal.bmp`).

So the look has two parts:
- the **tiles** set the fine texture you see up close;
- the **colour map** sets everything you see from afar: colour, ink, paper.

Nothing in the shader swaps one painting for another by height. Two things do change with height:
- **The atlas's mip levels:** whether the engine uses authored ones is probe P1, still untested because the profile runs at Medium texture quality.
- **The fades:** trees, province borders, names and weather fade at the defined distances.

## A. Realistic painted land with ink

- **Target:** soft realistic relief and natural colour, with fine pen lines on ridges and coasts and small inked tree marks; names in an old book serif.
- **How the game makes it:**
  - **Tiles:** 16 new atlas tiles painted as real ground seen from above (meadow, field, forest floor, rock, snow, sand…), with low-relief normals. The rule of K198 holds: no rows or ribs.
  - **Colour map:** repainted as natural land colour from the terrain and climate data.
  - **The ink:** baked into the colour map. Ridge lines come from the heightmap's crests (the crest finder of `docs/plans/zin-map/borders_k197/` already finds them); coast lines come from the land mask. Both are drawn as thin dark strokes at overlay strength.
  - **Forest marks:** small inked tree marks in the colour map where `trees.bmp` has forest. At far zoom they stand in for the 3D trees, which fade out there.
  - **Light:** a soft natural sun, with fog and tone through the constant patcher.
  - **Names:** a new map font, from the font work of K130.
- **What it cannot do:**
  - The ink is only as fine as the colour map, 2 map px a stroke: crisp at middle and far zoom, soft at the camera's floor.
  - The names are one font for every realm.
- **First trial, as small as T0:**
  - three tiles (meadow, field, forest floor) in place of the T0 weave;
  - a colour-map window of about 500×300 px round Parim, repainted and inked;
  - one boot, pictures d1, d2 and d3.

## B. A hand-drawn parchment chart that turns into painted land

- **Target:** from afar, a warm parchment chart with mountains drawn in profile, inked woods and hatched coasts under light watercolour realm washes. Close up, the same land painted, with the ink still showing.
- **How the game makes it:**
  - **Far:** the colour map is the chart itself: parchment tone, profile mountains and tree clusters drawn where the terrain has them, hatched coasts, watercolour washes. The 3D trees fade out at far zoom, so the drawn woods take over.
  - **The sea:** a pale wash through `colormap_water_*.dds` and the water constants.
  - **Near:** the atlas tiles are painted, warm, muted ground. Their colour mixes with the parchment colour map, so the chart's tone carries down to the floor.
  - **The change with height** comes from three things:
    - the trees fading in close;
    - the province borders fading in;
    - if P1 says the engine uses authored mips, atlas mips painted from paint (near) to paper (far).
- **What it cannot do:**
  - Profile mountains are drawings in the colour map, so they are still there close up, where they are soft and lie flat under the 3D relief.
  - There are no mountain objects that the camera could swap. Placing mountain drawings as billboards through the tree system is untested and would be a trial of its own.
  - The full switch from chart to painting by height needs P1's answer, or a shader function patch, which only the owner can agree to.
- **First trial:**
  - P1 itself, at High texture quality (its steps are written in `docs/plans/map_style/capture_p1/`);
  - one colour-map window round Aenor drawn as the chart;
  - two atlas tiles with a painted near level and a paper far level.

## C. A bright storybook map with strong shapes

- **Target:** warm sunlight, rich clean colour, chunky lit mountains, rounded tree masses, crisp coasts with a pale turquoise shallow band, bold friendly lettering.
- **How the game makes it:**
  - **Tiles:** atlas tiles with clean, bold shapes and stronger normals.
  - **Colour map:** a brighter, more saturated colour map.
  - **Relief:** the heightmap's relief strengthened through the normal map, and the sun brighter, through the constant patcher.
  - **The shallow band:** painted into `colormap_water_*.dds` along every coast, from the land mask.
  - **Tree masses:** rounder tree models (`gfx/entities` and their textures), placed as `trees.bmp` has them.
  - **Lettering:** a bold map font.
- **What it cannot do:**
  - The landmarks the concepts show (walled cities, towers, passes) can only be the game's own town models: per-state building models, not free objects. Own models go through the 3D pipeline, a large job.
  - The chunky mountains are relief and texture, not sculpted objects.
- **First trial:**
  - three bright tiles;
  - a colour-map window round Parim, brightened;
  - the shallow band along the Parim coast;
  - the sun constant;
  - one boot, d1 to d3.

## Common to all three

- **The borders** take their own textures in T2 of the old plan, whatever is chosen: ink lines for A and B, clean bold lines for C.
- **The night side and the demilitarized outline** (accepted for the short look on 18 November) still apply.
- **What every trial reads:** in the default mode, the political mode and the dyed map modes, where T0 read worst.
- **What every trial needs:** one overlay built the T0 way, with no other change; about 1 GB of disk; one boot.
- **Nothing of the Woven World is kept,** except the constant patcher and the overlay tools.

## Read critically (K202): what the pictures invented, and what to take from them

The owner's word of 18 November: generated pictures are not a source of truth. They invent things and drift in style, so take from them only the manner of drawing; the geography is the game map's.

**What every concept invented, against the capture beside it:**
- **Names:** the model's own.
  - In B: "Aenorim", "Kharazt", "Arvoez", "Nethrin", "Riksar", "Skorrith", "Tarrkrit", "Eldalan", "Hiralon" (Hirolon) and "Selenor" (Selen) are not Aoaz's names, and "Dunelath" misspells Dunelaeth.
  - In C, "King's Reach" stands where Kingson is.
  - Only A kept the names it could read (Selen, Aenor, Kingson, Zarghoroth, Living Forest).
- **Towns:** every concept scatters towns that the capture does not have, in places it does not have them. The game puts its town models by its own state and province data.
- **Coasts and islands:** the middle-zoom pictures redraw the west coast.
  - A and B keep its outline roughly, but add or move islands.
  - **C changes it most:** a chain of small islands and rocky headlands along the whole west and south coast, and the great southern gulf moved and narrowed. None of it is Aoaz.
  - The far-zoom pictures keep the continent's outline best.
- **Rivers and lakes:** the close-zoom pictures follow the capture's river. At middle zoom C draws rivers and a waterfall that the map does not have.
- **Mountains:** the mountains are put where the model liked, not where the heightmap has them. In C a range runs between Aenor and Zarghoroth where the game has the Great Wall's massif further east.
- **Borders:** realm and province borders are redrawn freely, most of all in C. The real borders are the game's (and K197's).
- **Camera:** C tilts the view more than the game does, with perspective. The game's camera is the capture's.

**What the game cannot draw of C, the chosen direction:**
- **Free landmark objects:** the walled cities, towers, the gate cut into a mountain, the waterfall, windmills and banners. Only the game's own town and building models stand on the map, where its data puts them.
- **Sculpted mountains:** the chunky mountains can only be relief and texture on the ground.
- **Woods at every zoom:** tree masses that stay at far zoom. The 3D trees fade out between camera distances 250 and 350, so far away the woods are only colour in the colour map.
- **Lettering:** one map font for every realm. A bold, outlined, friendly letter is possible as that one font; a different hand for each realm is not.

**What C1 takes from C, the manner only:**
- the warm, rich, clean colour (deep greens, golden fields, a clear bright blue sea);
- clean edges;
- rounded tree masses up close;
- bright, clearly lit relief;
- the pale turquoise band along the coasts;
- a bold letter.

**Everything placed** (coasts, islands, rivers, mountains, towns, borders, names) comes from the game map as it is. Each C1 picture is judged against the capture at the same zoom, not against the concept.

The three sheets get these notes as labels on the pictures once the lead's hold is lifted.

## The chosen direction, C: trial C1, planned

C1 is the first trial of direction C. It is built the T0 way: a private test overlay, one boot, nothing in the mod. It waits for the lead's go for its image requests and for a slot.

1. **Three ground tiles**, painted as direction C's close zoom shows them:
   - a smooth rich meadow;
   - clean golden fields;
   - a forest floor under rounded tree masses.

   Each is one `hoi4_imagegen` request on gpt-6-luna, with the d1 concept of C (`docs/assets/map_look_k201/source_png/concept_d1_c_storybook-v1.png`) as the only style anchor. Each is cut to a seamless tile with the T1 cut (repeat by autocorrelation, seam checks), with normals at moderate strength. The tiles are built into all three atlas files, because the Linux profile draws `atlas1.dds` (Medium texture quality). The rule of K198 is checked on the cut tile before anything else: no visible rows, ribs or stripes, measured by the T1 spread check and seen at the 256 level.
2. **A colour-map window** of about 600×400 map px round Parim, painted in C's brighter, cleaner colour.
   - It is one generation, with the window of the present colour map as its geometry anchor, then aligned and blended at its edges. It is not recoloured by code (no code art, K152).
3. **The shallow band:** a pale turquoise band along the Parim coast in `colormap_water_0..2.dds`, painted the same way, with the land mask of the window as its geometry anchor.
4. **Light and relief:** a warmer, brighter sun and a little more relief through the T0 constant patcher. Values are set from the C concepts and recorded in the overlay's manifest.
5. **Kept from T0's results:** night (a), the demilitarized define at madder 0.45, and the T0 probe layout for reading the atlas level.
6. **Reading:**
   - the T0 capture steps (d00 to d3, F2 and F3), plus the political mode and one dyed mode at middle zoom, read beside the C concepts at the same zoom;
   - the first question is whether the ground reads as C's clean bright land with no rows anywhere.

**Size:** five image requests, one overlay of about 1 GB, and one boot of about 6 minutes after d00.

**After C1:**
- if the owner accepts the ground, the remaining tiles follow, then the whole colour map region by region, the water band round every coast, the borders (T2), the map font, and rounder tree models through the 3D pipeline;
- if not, he says what is off, beside the pictures.

# Top bar on the base game's layout (21–22 November 2026)

## The owner's direction

After the 36-concept field (`topbar_field.md`), the owner wrote on 21 November 2026:

> "none of them are good actually. So no center thing. So flag on the left and the gathering dark, settings, etc on the right. So it has to look dynamic, so on the right the design would be fancy and not just rectangle. And the upper tab would split to two, the main buttons on the bottom, and the values and stuff on the top, similar to vanilla. I don't want to completely alienate players with complete new layouts. It should still look familiar."

His earlier rule still holds ("no, unnecessary groups here. don't do that."): the fourteen buttons stand in one even row and the values in one even row.

This field holds 24 variations on that one layout.
They are concept pictures, not builds, and nothing in the mod uses them.

- Sheets: `topbar_base_01.jpg` to `topbar_base_04.jpg`, six variations each, the top 260 px at 1600 wide. Every sheet opens with the base game's own bar as the reference strip.
- Index: `topbar_base_index.jpg`, the base game's bar first, then all 24 small.

## The layout every variation follows

- The realm's flag at the far left, in a housing spanning both tiers.
- The upper tier (about 0–38 px) carries the seven values in one even row, then the five lesser values in one even row.
- The lower tier (about 38–84 px) is shorter. It ends a third to half across the screen and carries the fourteen window buttons in one continuous row.
- There is no central piece.
- The right end is a grand, shaped corner, never a rectangle. It carries the Gathering Dark lantern with its count, the date, the speed control, the age, the three meters and the small square buttons.
- Every button and value sits in a seat shaped for it, and each value has its own label with its sign outside at the left.
- The material is the kit's: carved walnut, gilt bead, acanthus scrolls, woad wells and vellum labels.
- There are no round buttons, globes, gems, crowns, suns or beasts.

The variations differ only in:

- the corner's form;
- the flag housing;
- the end and outline of the two tiers;
- the depth of carving;
- proportion.

## How they were drawn

Each variation was drawn by `hoi4_imagegen` (`hoi4.image_interface`, family `gui_texture`, provider `chatgpt_login`, model `gpt-6-luna`).
It used five references:

- the bare game screen (`docs/assets/interface_r3/field/bare_screen_1600.png`, geometry);
- the base game's own top bar, rendered by `hoi4.gui_render` from vanilla `topbar.gui` at 1600 x 900 and laid over the bare screen (`docs/assets/interface_r3/field/base_bar_1600.png`, geometry; the brief takes its layout only, nothing of its look);
- the kit's window frame (`art/source/ui/kit/kit_frame.png`, style);
- the kit's material sheet (`art/source/ui/kit/kit_plates.png`, style);
- the AEN flag as the engine shows it (`docs/assets/interface_r3/field/flag_aen.png`, subject).

No earlier bar concept was used in any role.
`docs/assets/interface_r3/field/base_bar_strip.png` is the top 120 rows of the base bar render, kept for the sheets.
Every generation, kept or dropped, is in `art/source/provenance.jsonl` under `concept-topbar-base-NN-vV`.
The source PNGs stay untracked under `docs/assets/interface_r3/source_png/`, like the earlier interface_r3 concepts.

## Read before the sheets

- The signs in the seats and beside the values are the model's placeholders; the game draws its own icons there. A star or a crown drawn as a sign (12, 13, 20) is only a placeholder.
- The flag is the AEN flag in every variation.
- Each variation was checked at full size for:
  - fourteen buttons in one row;
  - the values in one row;
  - no centre piece;
  - a shaped corner;
  - no forbidden forms.
- Dropped and redrawn before the sheets:
  - 8, 11 and 18 (first draws: thirteen buttons);
  - 23 and 24 (first draws: blots in the map at the top left).
- Several corners reach lower than the plan's depth; 10, 19 and 3 reach about y 240 at the screen edge.
- A few lower tiers run a little past the middle of the screen (15, 21); the base game's lower tier at 1600 does the same.

## The variations

| # | Name | Corner | Flag housing | Tiers and transition | Carving, proportion | What the engine would make hard |
|---|---|---|---|---|---|---|
| 1 | swept wing corner | A tall wing curling down at the edge, the lantern at its heart. | Square-cornered carved housing. | The lower tier ends in a scroll rolling back up. | Deep, generous scrolls. | The wing is one fixed sprite anchored right; it must clear the outliner below it. |
| 2 | stepped bastion corner | Three stepped blocks descending to the edge, one line each. | Stepped top edge. | Square step with a returning bead. | Crisp mouldings. | Little: the steps are one right-anchored sprite. |
| 3 | lantern alcove corner | The lantern in a carved oval alcove at the edge. | Housing with a short apron. | A long shallow slope. | Rich, heavy acanthus. | The alcove reaches about y 240 at the edge, over the outliner's top. |
| 4 | cascading scroll corner | Acanthus scrolls pouring down the corner. | Plain heavy housing. | A leaf curling under. | Very rich leafwork. | The scroll tails overlap the map; their transparent edges must be clean at every scale. |
| 5 | long tapering corner | The bar thickens toward a deep right end. | Slim housing. | A step under the flag, then square. | Long clean mouldings. | The taper starts mid-screen; at 2560 it must be redrawn or stretched. |
| 6 | hooked corner | The corner hooks down the edge, the lantern at its foot. | Carved corner brackets. | A rounded newel end. | Deep at the corner, quiet elsewhere. | The hook covers the screen's right edge where the outliner opens. |
| 7 | canopy corner | A canopy dipping in two curves, the lantern in a recess. | Two slim pilasters. | An angled cut. | Rich, balanced. | Little: one right-anchored sprite. |
| 8 | twin-lobed corner | Two lobes: time and meters inside, the lantern outside. | Shallow arched top. | Joined to the upper tier by a scroll. | Rich, lobed. | Little. |
| 9 | wide shallow corner | A long shallow end in two lines. | Slightly deeper housing. | A short downward point. | Fine carving. | The 480 px corner crowds the lesser values at 1600. |
| 10 | deep narrow corner | A narrow column at the edge with everything stacked. | Crest moulding. | A scroll turning down. | Deep, heavy. | The column reaches about y 240 over the outliner. |
| 11 | wave-edged corner | One carved wave down to the edge, the lantern in its trough. | Scrolled left side. | A gently waving lower edge. | Rich, rhythmic. | A waved lower edge on the tiers cannot be tiled; it must be drawn per width. |
| 12 | offset block corner | Two offset blocks, the lantern in a square niche. | Deep inner moulding. | A square end over a bracket. | Clean architectural. | Little. |
| 13 | spiral volute corner | One great volute at the edge, the lantern in its eye. | A small volute on its corner. | A small volute. | Bold, sculptural. | Little: the volute is one sprite. |
| 14 | narrowing corner | Scrolls narrowing to a point below. | Flat lintel. | A slanted cut. | Long leaf tails. | The point reaches about y 230. |
| 15 | arcade corner | Three arched bays: time, lantern, age and meters. | Dentil moulding. | A small post. | Architectural. | The arches fix the date and meter widths; long dates must fit. |
| 16 | sweeping arm corner | A long arm sweeping in under the values. | Leaf scrolls at both lower corners. | Ends before the arm. | Flowing. | The arm's length depends on the screen width. |
| 17 | notched corner | A notch parting the inner block from the lantern. | Thick walnut border. | A notch. | Crisp. | Little. |
| 18 | terraced corner | Terraces stepping down to the edge. | Deeper at the left. | A terrace step. | Wide flat faces. | Little. |
| 19 | pendant corner | A pendant dropping at the edge for the lantern. | Cavetto moulding. | A carved drop. | Rich pendant. | The pendant reaches about y 240. |
| 20 | broken pediment corner | A pediment rising over the corner, the lantern in its gap. | Rounded inner corners. | A scroll toward the corner. | Formal, classical. | The pediment needs the top edge, so nothing can sit above it. |
| 21 | slanted corner | The inner side slants down toward the lantern. | Slanted right side. | A parallel slant. | Strong diagonals. | Little. |
| 22 | heavy proportion | A deep, richly scrolled corner. | Large housing. | A massive scroll. | Very deep. | The heavier tiers push the windows' top below y 92. |
| 23 | light proportion | A fine scrolled corner. | Slim housing. | A delicate curl. | Filigree-fine. | Fine filigree may break up at small UI scales. |
| 24 | gable corner | Concave and convex curves dropping to the lantern at its foot. | Concave corners. | A concave curve to a boss. | Rich, balanced. | Little. |

## Next

The lead picks a provisional favourite to build into the game sources for the morning's game look.
The owner keeps the final choice.

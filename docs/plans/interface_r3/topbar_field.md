# Top bar field (21 November 2026)

The owner asked for many top bar designs at once ("propose me more top bar designs. Show me mutlple dozen at once").
This is the field: 36 whole-bar concepts, each drawn over the bare game screen at 1600 x 900.
They are concept pictures, not builds, and nothing in the mod uses them.

- Sheets: `topbar_field_01.jpg` to `topbar_field_06.jpg`, six bars each, the top 220 px at 1600 wide.
- Index: `topbar_field_index.jpg`, all 36 small.
- The element inventory they draw on: `topbar_elements.md`.

## How the field was drawn

Each concept was drawn by `hoi4_imagegen` (`hoi4.image_interface`, family `gui_texture`, provider `chatgpt_login`, model `gpt-6-luna`).
It used four references:

- the bare game screen with its top covered (`docs/assets/interface_r3/field/bare_screen_1600.png`, geometry);
- the kit's window frame (`art/source/ui/kit/kit_frame.png`, style);
- the kit's material sheet (`art/source/ui/kit/kit_plates.png`, style);
- the AEN flag as the engine shows it (`docs/assets/interface_r3/field/flag_aen.png`, subject).

No earlier bar picture was used in any role (K216).
Every generation, kept or dropped, is in `art/source/provenance.jsonl` under `concept-topbar-field-NN-vV`.

Every brief carried the same content and rules (K199–K209):

- the flag as the engine's flat rectangle in a housing;
- seven values, each its own label with its sign outside at the left;
- five lesser values;
- fourteen window buttons;
- date, speed, the lantern and its count, the age and three meters;
- seven small buttons and a few alert tiles.

The rules also required:

- every element in a seat the wood is shaped for;
- a moving outline with two different ends;
- kit ornament only;
- no round buttons, gems, suns, stars, crowns, beasts or symbols;
- windows opening under the bar at y 92.

The owner's rule from this field (concept 1, first draw: "no, unnecessary groups here. don't do that."):

- the fourteen buttons stand in one continuous even row, and the values in one even row;
- they are never boxed into groups, parted by posts or gaps, or stacked into extra rows.

Concepts 6 and 7 stack the buttons because their structure is a panel or column; they are kept so the owner can judge that form, and they are the only ones.

## Read before the sheets

- The signs in the seats and beside the values are the model's placeholders. The game draws its own icons there, and a crown or star drawn as a button sign is only a placeholder.
- The flag is the AEN flag in every concept.
- In 23 the model altered the map at the top left (a pale blot); the bar itself follows the plan.
- Button counts were checked at full size. Concepts 16, 26 and 30 show thirteen seats where the build would have fourteen; the structure holds fourteen without change.
- Dropped and redrawn before the sheets:
  - 1 (first draw: groups);
  - 4 (first draw: 21 buttons);
  - 23 (values boxed into groups);
  - 25 (map above the bar; the two stacked rows of the first plan were replaced by one long line);
  - 28 (the tablets did not hang; the redraw did not hang them either, so 28 is kept as what it shows: a deep lower tier running into the corner);
  - 34 (gems as signs, the rail not slim).

## The field

| # | Name | Structure | Flag | Values | Buttons | Time, lantern, Aoaz | What the engine would make hard |
|---|---|---|---|---|---|---|---|
| 1 | lintel and right tower | One deep lintel along the whole top whose lower edge rises and falls in one long curve; a grand corner at the right. | left housing | one row on the lintel | one row on the lintel | right tower | The curved lower edge is fixed art, so at 1920 and 2560 the curve must stretch or repeat; a centre tile cannot carry a curve. |
| 2 | central time seat | Two tiers; date, speed and lantern in a raised central piece. | left housing | split to both sides of the centre | lower tier, 7 and 7 either side of the centre | centre piece | The centre piece anchors at the centre while the values anchor left and right, so the gaps change width with the resolution. |
| 3 | three-step staircase | Three shallow tiers stepping down from left to right. | left, top step | top step | second step | right corner | Each step's end is at a fixed x from the left; at 2560 the lowest step ends far short of the corner. |
| 4 | left keep | The grand corner at the left around the flag; a slim beam to the right. | left keep | slim beam | under the beam's right half | in the left keep | The date and speed move away from the vanilla right-hand corner, so every speed child is re-anchored. |
| 5 | two pillars | Grand pieces at both ends joined by a slim beam; buttons on a hanging rail in the middle. | left pillar | slim beam | hanging centre rail | right pillar | The centre rail anchors at the centre; at 1600 it nearly meets the corner pieces. |
| 6 | tabs under the flag | The fourteen buttons as a panel of two rows under the flag. | left housing | one beam | panel of 2 x 7 under the flag | right corner | The panel reaches y 175 and covers the map's top left, where the outliner's left neighbours and the alerts sit. |
| 7 | left column | The buttons as a column down the left edge. | left housing | slim top beam | column of 2 per row to about y 420 | right corner | The column covers the left edge of the map where the province tooltips and the state view open. |
| 8 | raised crest of values | The values on a raised central crest; all fourteen buttons in one wing at the left. | left | central crest | left wing | right corner | The crest anchors at the centre and the button wing at the left; at 1600 they crowd each other. |
| 9 | hanging plaques | Each value on its own carved plaque hanging from a slim beam. | left housing | one plaque each | beam row | right corner | Each plaque is its own sprite; the counter text must sit inside a plaque whose x depends on the resolution step. |
| 10 | carved valance | A heavy two-tier entablature with a scalloped carved lower edge. | left recess | upper tier | lower tier | right corner | The scallops are fixed art; stretching the centre tile breaks their rhythm. |
| 11 | split beam with lantern centre | The lantern as a central piece; four values left of it, three right. | left housing | split around the lantern | lower tier at the left | lantern centre, time right | The lantern piece anchors at the centre while the value labels anchor left; the value runs need two layouts. |
| 12 | inverted tiers | Buttons in the top tier, values in the lower tier. | left housing | lower tier | top tier | right corner | The engine's button counters and glows sit at the top edge, where the beam's moulding is. |
| 13 | separate islands | Separate carved pieces on a thin gilt rail. | flag piece | value plaque | button rail | corner piece | The gaps between islands are fixed for one width only; at 2560 the islands drift apart. |
| 14 | V drop to the centre | The lower edge slopes down in a long V to a central date piece. | left housing | on the slopes | lower tier at the left | central date | A sloped edge cannot be stretched; the V must be drawn per resolution step. |
| 15 | right pilaster | The right end as a tall narrow pilaster down the screen edge. | left housing | top beam | one row | stacked in the pilaster | The pilaster covers the right edge where the outliner opens. |
| 16 | flag on a hanging plate | The flag hangs on a plate below the beam's left end. | hanging plate | beam | from the screen's left edge | right corner | The flag's mask and housing sit below y 92, where the windows open. |
| 17 | two lower shelves | A full beam with a lower shelf at each end; open centre. | left housing | beam | left shelf | right shelf and corner | Little: both shelves anchor at their own ends; the open centre stretches cleanly. |
| 18 | unequal steps both ends | Two tiers at the left end and three at the right, stepping down toward the centre. | left | top beam | second tier at the left | right steps | The right end's three steps reach y 150 beside the outliner. |
| 19 | alert tray | A third shallow tray under the buttons for the alerts. | left housing | top tier | second tier | right corner | The alerts are engine-positioned in `alerts.gui`; their tray must follow the alert count. |
| 20 | wave edge | One tier whose lower edge runs as a carved wave; each button in a trough. | left housing | top line | in the troughs | right corner | The troughs must line up with the button spacing at every width; only a repeating tile can hold them. |
| 21 | woad cloth band | A woad band framed in carved mouldings carries the values. | left housing | woad band | walnut seats below | right corner | Little: the band is a stretchable centre tile. |
| 22 | vellum scroll beam | A walnut rod holding a long vellum strip on which the values are written. | left housing | on one vellum strip | rail below | right corner | One long vellum strip, not one label per value; the value texts must be spaced by hand at each width. |
| 23 | central button crest | The fourteen buttons in a central crest under the beam. | left housing | on the beam either side | central crest | right corner | The crest anchors at the centre; at 1600 the four left values crowd its left end. |
| 24 | time at the left | Date and speed beside the flag; the lantern alone in a right corner. | left housing | centre | under the left | left, lantern right | Moving date and speed to the left re-anchors every speed child. |
| 25 | one long line | A deep flag block, then one beam with buttons and values on one level. | left block | one line, after the buttons | one line | right corner | At 1600 the line is full: fourteen buttons and seven values leave little room before the corner. |
| 26 | right-hand rail | Values on the left half; buttons on a lower rail under the right half. | left housing | left half | lower rail, right half | right corner | The rail anchors right and its left end moves with the resolution. |
| 27 | suspended rail | A full-width value beam and, below it, a free-hanging rail of buttons on posts. | left housing | top beam | hanging rail | right corner | The posts and the rail are separate sprites placed per width. |
| 28 | lower tier into the corner | A value beam over a deep lower tier of buttons that runs into the corner; the lesser values on a plate hanging under the corner. | left housing | the beam | lower tier | corner, lesser values hanging below it | The hanging plate under the corner reaches y 200 over the outliner. |
| 29 | projecting value bosses | Each value in a boss that projects below the beam's edge. | left housing | projecting bosses | upper row | right corner | Each boss is its own sprite under its value. |
| 30 | wedge | A bar deepest at the left, tapering toward the right. | left, deepest | on the taper | under the deep end | modest right finial | A taper cannot be stretched; it must be drawn per resolution step. |
| 31 | cascading corner | The right corner as a cascade of three steps. | left housing | top beam | one row | three steps at the right | The cascade reaches y 200, over the outliner's top. |
| 32 | hanging centre cartouche | The date and speed in a cartouche hanging below the beam's centre. | left housing | either side of the centre | small row at the left | centre cartouche, Aoaz right | The speed children move to the centre anchor. |
| 33 | grand entablature, both corners | A heavy two-tier entablature with grand blocks at both ends. | left block | upper tier | lower tier | right block | Little beyond the depth: it reaches y 120 at both corners. |
| 34 | slim rail, rich ends | A slim 34 px rail with the values and rich carved ends; the buttons on a short second rail. | left end | slim rail | second rail at the left | right end | At 1600 the slim rail and its seven values are tight. |
| 35 | offset double beam | Two beams of equal weight, the lower one shifted right. | left housing | upper beam | lower beam | right corner | The lower beam's left end moves with the resolution. |
| 36 | niche gallery | An upper gallery of value niches over a lower row of button seats. | left housing | one niche each | lower row | right corner | Each niche is a fixed width; the value texts must fit 107.59K. |

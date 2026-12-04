# The top bar K218 "stepped": the build (the K218 lane, 21 November 2026)

The owner chose the stepped design on 19 November (K218).
This note records the bar as built for it, behind its own switch, which is off.
Nothing here is accepted: the pictures below are offline renders laid over a real capture, not the game, and the owner accepts the bar only from a real game capture (K218).

The comparison sheet is `docs/plans/interface_r3/topbar_k218_built.jpg` (the concept, the build at 1600 and 1280, close crops of the left end, the button tier, the values and the right corner, the housing under four realms' flags).

## How to switch it on

- For a game run: set `"on": true` in `tools/content/data/ui/topbar_k218.json` and build as usual.
- For a render stage only: `ZIN_TOPBAR_K218=1` in the build's environment.
- x10 and K218 cannot both be on (the build stops).
- With the switch off every K218 branch is skipped and the generator takes the path of today; `ui_topbar.test.mjs`, `aoaz_bar.test.mjs` and `zin_chrome.test.mjs` pass unchanged (a full build was not run by this lane).

## How it was made

1. Two whole-bar concept checks over the bare game screen (capture `8781ec09c/d3` with its bar covered, the realm's own flag laid in), with only the kit's window frame (`art/source/ui/kit/kit_frame.png`) as the style reference and no earlier bar picture in any role (K216): `docs/assets/interface_r3/source_png/topbar_k218_check-v1.png` and `-v2.png`.
   They were read critically (K202): the layout, grouping and proportions of v2 were taken (the housing's acanthus scroll at the outer left, carved posts between the button groups, a scroll ending the tier, the plate hanging on two posts, the cascading corner); what both invented was dropped: their crown flag (the engine draws the realm's flag), their signs (the bar keeps its own), the tier running to the middle of the screen at 40 px seats (it does not fit at 1280, below), and v1's alert tiles on hooks (the engine draws the alerts; their frame is the kit's).
2. Five sheets of real pieces, gpt-6-luna through the ChatGPT sign-in, each with the kit frame as its style anchor (provenance lines in `art/source/provenance.jsonl`, ids `ui-topbar-k218-*`):
   - `art/source/ui/topbar/k218_housing_beam.png`: the flag housing and the slim beam;
   - `k218_tier.png`: the button seat, the lit niche, the post, the tier's end scroll;
   - `k218_corner.png`: the corner with every well empty (its second draw; the first, `topbar_k218_sheet_corner-v1.png`, came out 300 x 196 and is not used);
   - `k218_labels.png`: the pale value label, the hanging plate, five small signs;
   - `k218_candles.png`: five candles unlit and lit, the minus and plus tablets.
3. Every piece was cut by its measured box (`pieces` in the data), checked at true size and at 2x and 3x before use, and laid by `tools/content/modules/ui_topbar_k218.mjs`, which only cuts, resizes, slices, repeats and lays generated pieces over each other.
4. Rendered with `hoi4.gui_render` (the installed hoi4-agent-tools, a scratch mod root outside the repository) at 1280 x 720, 1600 x 900 and 1920 x 1080 with short, middle and longest real values, the windows `topbar` and `zin_aoaz_bar_window` keyed and laid over capture `8781ec09c/d3`, with four realms' flags (AEN, ADE, ABY, ALN).

## What was built, element by element (1600 x 900)

| Element | Where | Built as |
| --- | --- | --- |
| Flag | `player_flag` at 25, 3, masked to 77 x 46 | the realm's flag in the housing's opening (the opening is drawn 1.70:1, so the flag shows about 7 % flatter than its 41:26) |
| Observer's eye | centred on the flag | unchanged sprite |
| Housing | 0 to 124, 0 to 92 | carved walnut with an acanthus scroll at the outer left, the whole bar's depth, taller than the beam |
| Beam | from 108 across the screen, 0 to 46 | one measured repeat (125 px) of the generated beam's ogee moulding, laid across the base game bar's 2346 px |
| Seven watched values | centres 200, 322 (from the left); 604, 726, 848 (from the centre); 1130, 1252 (from the right) | each a pale label cut in nine to its figure's widest real value, the figure in walnut ink (`zin_k218_ink_30`, every colour code dark, the x10 engine fact), the bar's own sign (28 px, lifted in tone) outside at the label's left end overlapping it by 10; the ratio bars inside the label's foot |
| Tier | 104 to 678, 40 to 92 | a post, then the seats in the mod's four groups (realm: League, decisions, intelligence; study and envoys: research, diplomacy, trade; craft: construction, production, deployment, logistics; host: officer corps, army, navy, air), a post between groups, the carved scroll at the end; open map to its right |
| Fourteen window buttons | one per seat, 36 x 45 | frame 1 the bar's own emblem (24 px) in the seat's woad niche; frame 2 the niche lit amber under it (the open window) |
| Counters and alert glows on buttons | at each seat's upper right; glows centred on the seat | the engine's own, placed |
| International market | the engine's sprite on the diplomacy seat | its texture rewritten at the seat's size with the market emblem |
| Hanging plate | right end 308 from the screen's right, 50 to 82, two posts from the beam | the generated plate cut in three; five lesser values (convoys, command power, army, navy, air experience), each 18 px sign over its pale label's left end, figure in `zin_k218_ink_18` |
| Corner | the last 300 px, 186 deep at its volute | the generated corner; `time_control_window` is the corner itself |
| Lantern (Gathering Dark) | the corner's niche, 26, 16, 47 x 81 | the engine's tension button clear over the niche (its click and tooltip kept); the accepted K188 lanterns (ten tiers) at 40 x 60 laid in by the Aoaz window; the figure on the small label under it |
| Date | the corner's woad well, 89, 15, 192 x 23 | `DateText` in the light date face, centred; the pause band behind it while paused; Space still pauses |
| Speed | the corner's shelf | minus tablet, five candles rising (unlit, lit, lit while paused), plus tablet |
| Age and three meters | the corner's four painted labels | the Aoaz window laid onto the corner: the age (the Chronicle's button), the meters with their signs over each label's left end, in walnut ink |
| Small buttons | the corner's seven foot recesses | realm, panel key (when the realm has one), deeds, music, dismissed alerts, help, menu; the five engine buttons drawn new (sign, and the recess lit amber on hover) |
| Music commands | slide out under the corner | unchanged window, placed |
| Alerts | under the tier from x 152, y 95, the row ending 580 px from the screen's right | the engine's alert tiles (the kit's frame); at 1280 the row ends before the tier's scroll and wraps under itself |
| Nukes, army tray background, the engine's own tension icon, glow and figure, the old value backgrounds | parked off screen | as the K156 bar parks them |

## The layout at the three widths

- Nothing overlaps at 1280, 1600 or 1920 (`k218Overlaps`, tested).
- The body stays within 92 px; only the corner hangs deeper (186 at its volute), as K199 and the lead's rule allow.
- The values stand evenly 122 apart at 1280. At 1600 and 1920 they part into three groups (politics; people and industry; supply) with bare beam between, because the engine anchors an element only at the left, the centre or the right of the screen.
- The tier ends at 678 at every width; the plate starts at 694 at 1280 (16 px after the tier), 1014 at 1600 and 1334 at 1920.
- The alert row holds 11 alerts at 1280 before it wraps, 18 at 1600 and 24 at 1920.

## Differences from the concept, with the reason

| Concept | Built | Why |
| --- | --- | --- |
| Seats about 46 px, the tier ending near the middle of the screen | seats 36 x 45 at a 36 px pitch, the tier ending at 678 | at 1280 the plate of five lesser values must fit between the tier and the corner (980); 46 px seats would run into it. The seats keep the concept's tall proportion. |
| Values evenly spaced at every width | evenly at 1280, three groups at 1600 and 1920 | the engine's three anchors (above); the groups follow meaning |
| Housing taller than the bar (to about 118) | the housing is the bar's whole 92 px | no window moves (K174); the housing is still twice the beam's depth |
| Flag in the middle of the housing | flag at the housing's top, the carving below it | the generated housing's opening sits there; the scroll fills the lower part |
| Bare figures on the hanging plate | each lesser value with its own sign and label | every value must show what it counts (K200, K206) |
| Corner with lantern, date, candles, age, mood | also the two other meters, the panel key and the five small buttons in seven recesses | the game has them and the concept left them out |
| A crown flag, the concept's own signs | the engine's flag of the realm played; the bar's own signs and emblems | K201, K202, K210 |
| Alerts not shown | alerts under the tier | the engine draws them; under the tier they hang from the composition instead of floating under the whole bar (audit 2.1 point 3) |

## Judged against the owner's complaints

| Complaint | Where it was said | This build |
| --- | --- | --- |
| One flat bar, not two layers | K199 | beam and a shorter tier, plate and corner on further levels |
| The right side not grand enough | K198, K199 | the corner is the richest and deepest piece, with volutes |
| The flag not majestic | K200 | the flag in a carved housing with an acanthus scroll, taller than the beam |
| Values hard to tell apart | K200 | each figure on its own pale label in dark ink, with bare wood between them |
| Concepts that cannot be built | K201 | every piece is a generated texture laid where the engine draws its element; the flag, figures and dates are the engine's |
| Too stylized, one people's symbols | K202 | carved walnut, gilt bead, acanthus, woad only; the plate's fleur-like bracket finials were left out for this reason |
| Simplified, not majestic | K204 | deep carving at the housing, the tier's posts and scroll, the plate's leaf ends and the corner's volutes |
| Round buttons | K204 | none: square seats, square recesses, square tablets |
| Gems, suns, stars, crowns, beasts | K205 | none in the ornament (a crown appears only in Aenor's own flag) |
| Composition static, both ends alike | K206, K209 | a compact tall housing at the left, a deep cascading corner at the right; the lower edge steps at the posts, curls at the tier's scroll, drops away to open map, hangs again at the plate, drops at the corner |
| The sign inside the value box | K206 | the sign stands outside at the label's left end and overlaps it |
| Values crammed | K207 | 22 to 37 px of bare beam between labels at 1280, more at 1600 |
| Refining a rejected design | K208, K216 | no earlier bar picture was used in any role; the x10 pieces and layout are not used |
| Too rectangular; the background not made for its buttons | K209 | every button has a seat drawn for it, the lesser values sit on the plate's band, the date, candles, age, meters and small buttons sit in wells and recesses of the corner. The beam itself is a straight band, as in the chosen concept. |

## Open points and faults I see

- The bar's own value signs were drawn for the woad cloth of K156. On walnut three of them (political power, stability, war support) read murky, so the module lifts every value sign in tone (gamma 0.75, gain 1.25), the same lift the lead ruled for these signs on x10. Remove `signLift` from the data to ship them untouched.
- The candles are slim (6 px wide at the shelf's 26 px). Lit they show their flames; whether they read at a glance needs the game.
- For a realm whose panel sigil is a key, the panel key and the menu's key stand two recesses apart.
- The beam's ogee moulding repeats every 125 px and does not line up with the tier's groups.

## What only the game can show

- Whether the masked flag fills the housing's opening and how much the flag is flattened.
- The engine's own counters on the buttons, the alert glows and the alert tiles under the tier (the renderer shows placeholders or nothing).
- The ratio bars at their true 45 x 4 inside the labels (the renderer draws a progress bar at its texture's size; they are hidden in these renders).
- That the date's face sits centred in its 23 px well, and the pause band behind it.
- Tooltips: the meter's tooltip on the lantern niche, and whether a tooltip opens over the corner's labels (audit 2.1 point 4).
- Every window opening at y 92 under the tier and the plate; the corner over the outliner at the right.

## Files

- `tools/content/data/ui/topbar_k218.json`: the switch, the sheets and their hashes, the measured pieces, the layout, the faces.
- `tools/content/modules/ui_topbar_k218.mjs`: geometry, overlaps, the overrides of `interface/topbar.gui` and `interface/alerts.gui`, the corner places of the Aoaz items, the textures.
- `tools/content/modules/ui_topbar_k218.test.mjs`: the switch, the layout at the three widths, the override against the base game files.
- Hooks: `modules/ui_topbar.mjs` (drawK218 after the K156 cut), `modules/ui_topbar_layout.mjs` (the whole override), `modules/ui.mjs` (the ink faces; the Aoaz window as the corner).
- The first tranche's layout note, `topbar_k218_layout.md`, is superseded by this note where they differ.

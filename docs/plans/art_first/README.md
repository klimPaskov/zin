# Art first: three pieces the owner has ruled on (21 November 2026)

**Disposition (23 November 2026):** implemented: King Smash, the focus plaque family 07 with the `zin_focus_name` face (de56cfc3a) and the Worshipdom banner are in the sources and the applied builds; the lane is closed.

Three small pieces of art from the owner's answers 33 and 34 and decision K158 (`docs/specs/owner_answers_20261121.md`), made by the art-first lane.
Nothing here has been seen in the game; an offline sheet or composite is not the game.

## 1. King Smash, from the start

**The owner's word:** "smash you should redo completely. his arm looks very small there proportionally." (answer 33)

**What was made.** Three new portraits of Smash, each a different composition, all from scratch: A, the tower-breaker (three-quarter view, one fist bursting a round tower in the foreground); B, over the wall (frontal like the card's standing figure, both fists crushing a fortress's battlements); C, the raised fist (waist-deep behind a castle on a crag, one fist raised beside his head).
The sheet for the owner is `smash_candidates.jpg`: each picture full, then the game's 156 by 210 crop at 1x and 2x, then the checklist.

**References.** The owner's card 13 (`IMG_20261023_113634`) is the only subject reference: three crops of it (the standing figure, the two fists, the fist smashing the tower) were cut into the private ignored folder `docs/reference/originals/smash_card13/` and sent as subject anchors; the card's text was left out of the crops.
The finish comes from two owner-kept loading pictures sent as style anchors, `load_13` (the moonlit ice city) and `load_22` (the watchtower over the burning sky); `load_41` was not sent because it shows a grey stone troll, which the generator would copy.
No earlier Smash picture (the installed pool troll, the audit's concept test) was used in any role, and no base-game portrait was sent.
A one-off style pack `zin_smash_night` replaces the tool's portrait form (whose plain studio backdrop the audit found in every portrait) with a night scene, a readable giant scale and the card's proportions: each forearm thicker than his head, each fist larger than it.
Route: `hoi4_imagegen`, provider `chatgpt_login`, model `gpt-6-luna` at high effort (the backend reported its image tool's quality as "low" for all three, as it did for the audit's test); no sign-in warning.
Raw outputs: `docs/assets/art_first_smash/source_png/` (not committed, tool working folder); three provenance lines in `art/source/provenance.jsonl`, all `accepted: false`.

**How it was checked.** Each picture was read against the card at full size and at 156 by 210, item by item: skin, head, ears or horns, wrists, loincloth, arm proportion, the tower, the scale, and the face (heavy brow, slit eyes, broad flat nose, thin closed mouth, no tusks).
A: everything holds except the horns, which came out as curved bull horns larger than the card's small pointed ones, and a jaw softer than the card's.
B: every item holds; the ear-horns are small and pointed as drawn, both wrist bands are wide and pale, and the face keeps the card's heavy brow and slit eyes. The lane's recommendation.
C: a small lower tusk and a more human nose (both against the card), and no tower is smashed; the scale and the raised fist are the strongest of the three.
The arm the owner criticised is in proportion in all three: the fists are larger than the head.

**The owner's pick (21 November 2026, in this chat):** "Smash B". B is installed in the data (the commit after this note): `art/source/portraits/named/tro_smash.png`, `TRO_zin_ruler` on `GFX_zin_portrait_tro_smash` with the crop shown on the sheet, out of the troll pool, his description and bio corrected to the card; the side branches were deleted.
**What waits for a build.** Nothing is installed. Each candidate has a ready commit on its own side branch, built on this lane's commit with a private index so the shared index was not touched: `refs/heads/art_first/smash-a`, `refs/heads/art_first/smash-b`, `refs/heads/art_first/smash-c`.
Each one adds the picked picture as `art/source/portraits/named/tro_smash.png`, gives `TRO_zin_ruler` his own named portrait (`GFX_zin_portrait_tro_smash`, `gfx/leaders/zin/lore/tro_smash.dds`, the crop box shown on the sheet) in `tools/content/data/world/portrait_pools.json` and takes him out of the troll pool, corrects his portrait description and bio in `tools/content/data/world/characters/dark_lands.json` to the card (olive-green warty hide, bald with two small pointed horn-like ears, slit eyes, broad flat nose, a red-brown loincloth and pale wrist bands only, 112 metres, 48,500 years, castles smashed at night), and records the owner's pick in the provenance.
After his pick the chosen branch's files were laid onto the tip and committed by path (the shared index holds other sessions' work, so no cherry-pick); the build then writes the portrait.
`portrait_pools.base.json` (the older base of `art/portrait_reassign.mjs`) is not changed: it already lacks 27 of the 37 named portraits of the live table.

## 2. The four focus plaques, told apart by light

**The owner's word:** "By light (first picture)" (answer 34): available a lit pale-gold plaque, unavailable dark grey-brown, completed green with a check mark, in progress marked in gilt; on the woad war table, no round buttons (K204, K205).

**What the engine allows.** The focus item (`interface/nationalfocusview.gui`, `national_focus_item`) draws the plaque as the `bg` button at +5, +40 and the name as one text box (`name`, 147 by 34 at +15, +51, font `hoi_16mbs`).
The base game's `interface/nationalfocusview.gfx` gives one texture per state: `GFX_focus_can_start` (`focus_can_start_bg.dds`), `GFX_focus_unavailable`, `GFX_focus_completed` (its texture plus a scrolling shimmer through `focus_completed_mask`), and `GFX_focus_current`, which is the can-start texture itself with `focus_ongoing_texture.dds` added through two masks (`focus_ongoing_mask2`, `mask4`) turning at 20 and 15 seconds; the item also shows `continuous_glow` (`GFX_ongoing_focus_goal`) over the icon of the focus in progress.
The name has no colour of its own per state: the text box sets none, so it takes the font's colour, `0xfff4ecdc` (`interface/zz_zin_textcolors.gfx`), in every state.
So every plaque keeps the middle of its field dark enough for that one pale colour, and the in-progress mark can only be the turning light.

**What was made.** A new sheet `art/source/ui/reskin/ui-focus-states.png` (four cells on black): can start, a gleaming pale-gold rim round a warm amber field; cannot start, unlit dark grey-brown with a dull rim; completed, deep green with a gilt rim and a small gold check in its top right corner; and the light of a focus in progress, eight gilt rays round an empty black middle, so that, turned by the engine through the base game's masks, the rays sweep the plaque's two ends and leave the name in the middle clear.
Route: `hoi4_imagegen`, `gui_texture`, provider `chatgpt_login`, gpt-6-luna; style anchors only the kit's own sheets (`kit_tablet`, `kit_tablet_lit`, `kit_frame`); the concept picture was the target and was not sent.
Five versions: v1 generated, then edits (v2 a lighter green and a hollow light; v3 rejected, its light flooded the plaque; v4 a stronger light; v5 a smaller check moved into the corner, clear of long names, and a wider empty middle). Seven provenance lines in `art/source/provenance.jsonl` (the five versions, the source and its acceptance by this lane on the owner's choice).

**How it was checked.** The builder's own cut and fit (`readSheetCells` and `runFit contain`) were run on the sheet: each plaque comes out 160 by 37 centred in 164 by 50, the light 150 by 140 in 164 by 164.
Measured on those outputs (relative luminance; `focus_states_measure.json`): field middle can start 0.086, cannot start 0.015 (5.6 times darker), completed 0.072 and green; name contrast 6.6:1, 13.7:1 and 7.3:1, and 3.9:1 at the brightest edge of the can-start field; in progress, one frame of the turning light, 6.8:1 in the middle 64 px and down to 1.6:1 where a ray crosses the plaque's ends, so a name wider than about 75 px is crossed by a moving ray at its ends now and then (the base game's white rays cross the whole plaque).
Composite, `focus_states_composed.jpg`: the real capture of the focus tree of run `17fc500b3` (`d3`, the only focus-tree capture there is; it still shows the green cloth and slate plaques), with the cloth keyed out to the kit's woad ground tile, every plaque laid at its `bg` place and every name redrawn in `hoi_16mbs` at its one colour, centred and wrapped as the text box does; states set for the demonstration (The Golden Court and The Oaths of the Lost Cause completed, The Sale of Offices in progress, The King's League and The Frontier Companies can start, the rest cannot); above at 1600 by 900, below at 1280 by 720.
Limits of the composite: it is not the game; the 1280 by 720 panel is the top left of the same capture (the engine draws the tree's pieces at their pixel size, but the top bar would be laid out again); the icon glow of the focus in progress is not drawn; the keying lost a few dotted lines; in progress is one still frame of a moving light.
`node content/modules/ui_reskin.mjs plan` changes exactly five rows of `reskin.json` (the four plaque sprites and `focus_ongoing_texture.dds`), `validate` reports no problems, and the reskin, research and military suites pass (85 of 85, one known to-do); the asset check (`checks/assets.mjs`) has no new error against its baseline.

**The data change.** `data/ui/w4_icons.json` routes `focus_can_start_bg`, `focus_unavailable_bg`, `focus_completed_bg` and (new) `focus_ongoing_texture` to the cells of `ui-focus-states`; `reskin.json` is the planner's output for that; the sheet's map is `data/ui/sheets/ui-focus-states.json` and its measured cells are in `cell_luma.json`; `lib/ui_sheets.mjs` lists the new sheet in place of `ui-focus-walnut` (K205's walnut plaques, retired here because a sheet no row uses fails the reskin suite; its art stays in `art/source/ui/reskin/`); the kit page and `research_ui.json` say so.
`focus_ongoing_texture.dds` is also named by the base game's Australian campaign button, which ZIN does not ship (`U` in the table).

**What waits for the owner.** His look at the composite, then at the game.
**What waits for a build.** Everything here: the lead's next build writes the four textures; nothing under `gfx/` was touched.
A stronger in-progress mark that stands still (a plaque of its own for `GFX_focus_current`) needs a redefinition of that sprite with its own texture and the base game's two animations, which the reskin cannot write (it writes base textures by path, and `GFX_focus_current` shares the can-start texture): a code change in `modules/ui_research.mjs`, left to the interface lane if the owner finds the moving light too weak.

### 2b. Second round (the owner sent the first back)

**The owner's word** (21 November 2026, on `focus_states_composed.jpg`): "the text alignement and the checkmark and the in progress focuses are not perfect yet. Don't you see it yourself?"
He was right; the first round's pieces above are withdrawn and new ones drawn. The picture is `focus_states_composed_v2.jpg`. Nothing of the second round is wired yet: it waits for his look.
The first round's wiring (223ab215b) was taken out of the data again on the lead's word (the routing, the sheet map, the reskin rows, the luminance entry, the kit page and `lib/ui_sheets.mjs` back to their state before it), so a build ships today's walnut plaques until the owner picks.

**The text alignment.** Measured on the real capture of run `17fc500b3`, the engine draws a one-line focus name with its letters at rows 27 to 34 of the 50-px plaque texture (centre about 30.5), because the text box stands at +11 in the texture and centres low.
The first plaques were fitted centred (body at rows 6 to 44, centre 25), so the name sat 5 to 6 px low on the bottom rim; the first composite also drew the names 2 px too high and hid it.
The new plaques have a broad top rail (rows 2 to 13), narrow side rims and an even narrower bottom rim, so the field where the name stands runs from row 13 to row 46 and its middle meets the engine's name rows: 14 px of field above the letters, 12 below. This is how the base game does it: its wing ornament lifts the top of its plaque the same way.
The plaques were drawn from a proportion guide (sent as the geometry reference, never shipped) at 3.48:1 so the builder's fit fills 147 to 157 of the 164 px; the composite now draws every name 2 px lower than plain centring, which puts it on the measured rows exactly.

**The check mark.** Four treatments were drawn and compared at true size and at 3x: a gold check in the middle of a green top rail; a large tone-on-tone check in the field; no mark, the plaque sealed by a green inlay in a gold rail; a gold check at the right end of the rail.
The tone-on-tone check fights the name and vanishes at 1x; the end-of-rail check is again a small corner tick; the inlay reads as done only by colour.
Chosen: the check in the middle of the top rail, in its own seat directly under the focus icon, as tall as the rail, on the deep green that carries the state.

**In progress.** The base game shows a focus in progress as its can-start plaque with a faint white sparkle turning over it (simulated from its own files: `focus_ongoing_texture` turned through `focus_ongoing_mask2` and `mask4`); in a still it barely reads. No capture of it exists here.
The new state uses the same engine parts: the masks become a light shape on the top rail and down the plaque's ends and foot (open at the middle of the foot), and the turning texture an amber light with two pale-gold streaks.
So the can-start plaque's top rail and edges blaze gold all the time and a sheen runs along them as the light turns; a frozen frame already reads as the lit, working state, and the name field is untouched (the name's contrast stays that of can start).
The six-frame strip in the picture shows the loop.

**Measured** on the builder's own cut (field middle; name colour 0xf4ecdc): can start field L 0.050, name 8.9:1; cannot start 0.015, 13.7:1; completed 0.034, 10.7:1; in progress, the field as can start (8.9:1), the plaque as a whole 2.2 times as bright as can start.
**Not verified:** that the engine adds the light through the masks' brightness as simulated (the base game's masks carry the same shape in alpha and brightness, and so do the new ones); the game shows it.
**What waits for the owner.** His look at `focus_states_composed_v2.jpg`; then the sheets are wired in place of the first round's and the lead builds.
The lead did not show round two: the plaques had become plain boxes, the rail ran into the icon, can start had lost its light, and in progress looked like a highlighter bar. Round two is superseded by the field below.

### 2c. A field of plaque families (third round)

**Asked:** at least twelve complete families of the four states, different in idea, each solving the name's rows, a deliberate completed state, an in-progress state that reads frozen, a lit can-start plaque, a seat for the icon, carved richness in the kit's materials and no round forms; composed on the same crop of the real tree at true size, six to a sheet, with a 3x strip under each (the owner, 21 November: "Show me mutlple dozen at once").
**Sheets:** `focus_plaques_field_01.jpg` (families 01 to 06) and `focus_plaques_field_02.jpg` (07 to 10). Ten families passed the 1x check; the sheets carry those ten, not twelve.

**The icon's seat, measured.** The focus icon is the `symbol` button centred at item y 20 (`CENTER`, +5, −44), and the plaque (`bg`, +5, +40) is drawn over it. Over the 478 focus icons ZIN ships, the opaque foot of the icon ends at plaque rows 18 to 24 (median 22) across plaque x 45 to 119 (widest 35 to 128). So every family keeps its top edge low over x 33 to 131 (it may rise only at the ends), and the icon shows down to the plaque's edge instead of being cut by a rail. All families were drawn to one proportion guide (the plaque box, the icon's seat, the name band; never shipped) and cut with the builder's own cutter and fit.

**Drawn and dropped.** Eighteen families were drawn (26 generations, all recorded in `art/source/provenance.jsonl`, not accepted). Dropped at 1x:
- the hanging tablet, the banner, the inlaid band and the held scroll: their hangers or rods made the cut 122 to 136 px wide, too narrow for long names;
- the lit glass: 140 px, and its first version drew an opaque black slab where the icon stands;
- the gilt corners: its completed check sits in a round ring;
- cloisonne and the temple front: their light masks cover the whole field, so in progress would flood the name (the temple front is also 134 px).
Generation stopped after the eighteenth family because the sign-in route reported a server sign-out (token revoked, 17:01 UTC); the art rules stop on any sign-in warning, so no replacements were drawn for the dropped ones.

**The finding the owner has to rule on.** The engine draws every focus name in one pale colour (`hoi_16mbs`, 0xf4ecdc).
Five families (A on the sheets: stepped ends, marquetry, the iron-bound chest, the bound book, the gilt cable) light the plaque at its ends and edges and keep the name band mid-dark: the name reads at 4.2:1 to 12:1 on can start.
Five (B: the cradle, laurel ends, the icon's ledge, the pointed bar, the ribboned plaque) light the whole field gold, which is what "the brightest thing in the tree" asks, and there the pale name falls to 2.0:1 to 3.0:1.
B works only if the focus name gets a font of its own with a baked dark edge (a text-box font change in `nationalfocusview.gui` and a new bitmap font); that is not drawn here.
**In progress**, in every family, is the can-start plaque with the engine's turning light passed through the family's own light mask (ends, edges or the icon's ledge) and an amber light with two streaks, so a still frame shows the lit parts glowing; six frames of the loop are on each row.
**Limits:** offline composites on the capture of run `17fc500b3`, not the game; the masks were sliced with their plaque's own box for alignment, and a production mask has to reach the plaque's full box so the builder places it the same way; masks drawn as closed rings are opaque black inside, so whether the engine reads the mask's alpha or its brightness matters (the simulation multiplies both).
**What waits for the owner.** His pick of a family (and, for a B family, the dark-edged name font). Nothing of this round is wired or committed as art; the data still holds today's walnut plaques.

### 2d. Family 07 wired, with the dark-edged name face

**Picked:** the owner chose family 07, laurel ends (21 November 2026, answer "7").
**Wired (data only, not built):**
- sheet `ui-focus-laurel` (`art/source/ui/reskin/ui-focus-laurel.png`, the unchanged `f06_laurel-v1`) at `focus_can_start_bg`, `focus_unavailable_bg`, `focus_completed_bg`, `focus_ongoing_mask2` and `focus_ongoing_mask4`; sheet `ui-focus-light` (the unchanged `focus_current_light-v1`) at `focus_ongoing_texture`; `ui-focus-walnut` retired from `COURT_SHEETS`; `reskin.json` is the planner's output (seven rows).
- The mask reaches the plaque's full box: a sheet cell may name `box: <key>` and is then cut in that cell's box, one grid step over (`readSheetCells` in `modules/ui_reskin.mjs`), and `alphaFrom: "luma"` turns it white with its brightness as alpha, the way the base game's masks are drawn. The cut mask lies on the laurel sprigs pixel for pixel.
- The focus names take a new face, `zin_focus_name`: `hoi_16mbs`'s metrics and characters (`like`) in Alegreya bold with a new `outline` effect (a 1 px dark edge at 0.9, carried one pixel down with the 0.6 shadow), built by `tools/fonts/build_fonts.py` (the other 48 faces rebuild byte for byte), registered in `data/ui/textcolors.json` in the base colour 0xf4ecdc, and set only on `national_focus_item`'s name (`research_ui.json` `rawIn`).

**Measured** (`focus_laurel_measure.json`; name colour 0xf4ecdc against the name band's field, and against its own dark edge):

| State | Field L | Letter on field, short / long name | Letter on its edge |
|---|---|---|---|
| can start | 0.12 | 5.2:1 / 5.4:1 | 14.8:1 |
| cannot start | 0.06 | 8.0:1 / 8.2:1 | 16.2:1 |
| completed | 0.07 | 7.3:1 / 7.7:1 | 16.3:1 |
| in progress (worst of 12 frames) | 0.16 | 4.2:1 / 4.2:1 | 14.8:1 |

The earlier figure of L 0.317 for can start was the whole plaque's middle; the name band measured here is the darker part between the beads.

**The three round-1 faults, checked at true size:** the name's letters stand at plaque rows 28 to 34 with capitals from 25, within a pixel of the field's centre (rows 22 to 39), on every state; completed has no check mark (gold sprigs with green berries on green); in progress lights only the two sprigs (their brightness goes from 0.51 resting to 0.68 to 0.74 as the streaks pass) and never the name band (the name's contrast moves only between 4.2:1 and 4.4:1 over the loop).

**Limits:** offline composite (`focus_laurel_composed.jpg`), not the game; the 1280 panel is the corner of the same capture; the icon glow is not drawn.
The field between the sprigs holds one line about 104 px wide: of the 6,553 focus names, 70 are wider than the 147 px text box and take two lines, whose lines cross the gilt beads (they stay legible through the dark edge: "The Last Stand of the Middle Kingdom" in the composite), and about 1,300 one-line names wider than 110 px reach over the sprigs' leaves.
Narrowing the text box would wrap about 2,100 names into two lines, so it is left at the base game's width; this is the owner's call.

## 3. The Worshipdom's banner

**The owner's word:** "The flag of worshipdom and kingdom of light looks good now. use the same flag for kingdom of light as for worshipdom, i like worshipdom better" (K158), and "Six equal points in a ring" (K160).

**Which file he accepted.** The records settle it, and it is none of the three K158 files the audit named.
K158 answers the K154 test sheet of 14 November (`docs/assets/k154_flag_test/`, made 20:58 UTC), which held `WOR-v1` (brown star in a ring on cream) and `WOR_kingdom_of_light-v1` (the gold banner); the K158 files (`k158_flag_test`, `k158_flag_test2`) were drawn the next day, after his word, as retests of the drawing standard.
K160 then corrects "the test's three long and three short points": that is exactly `k154_flag_test/WOR-v1` (tips alternating at about 400 and 305 px from the centre), while every point of the K158 drafts already reaches the ring (391 to 426 px).
So the accepted banner is `k154_flag_test/WOR-v1`, and the records (`k155_designs.mjs`, `design_rows.md`: "accepted in its colours and layout; only its star is redrawn") ask for its star to be redrawn; no earlier file could be shipped as it is.
`worshipdom_candidates.jpg` shows the four side by side, the new source, its three game sizes and the flag that ships today.

**What was made.** One `hoi4_imagegen` edit of `k154_flag_test.WOR-v1` (gpt-6-luna, `chatgpt_login`): only the star redrawn, six equal points, one up, every tip on the ring, one solid shape; the cream woven field, the brown, the stitched edges, the ring and the hem kept (`k154_flag_test.WOR-v2`).
Measured on the 1536 by 1024 edit: tips at 409, 413, 390, 412, 426 and 411 px from the centre against the ring's inner edge at 396.
Processed, validated (pass, two near-duplicate warnings that are the earlier drafts of this banner), previewed beside the base game's flags and approved in the flag family (`apr-96521bdce21a018b`); the tracked source `art/source/flags/k68/realm-flags-k68-WOR.png` is its 492 by 312 cut (centre crop to 41:26, Lanczos), as the K126 redraws were made.
The builder's own slicer (`art/slice-flags.mjs sliceSheet`) cuts it cleanly; at 10 by 7 it still reads as a ringed brown star on cream.

**Why the build shipped the loaf.** Not a stale copy and not the data: the source itself.
`data/realm-flags-cells.json` sends WOR to `art/source/flags/k68/realm-flags-k68-WOR.png`, and that file was still the K68 drawing of a hand offering a loaf; the cell said so (`drawn_for` an older design, and a `redraw` note: "ships until the six-pointed Auric is drawn"); `heraldry.json` already described the Auric, so the build test of design hashes passed while the picture lagged.
The cell now drops `drawn_for` and `redraw`; its design hash is unchanged, because the heraldry was already right.

**The Lands of Light are not changed.** The task asked for the same banner on LIG, but the "kingdom of light" of K158 is not LIG.
LIG is the Lands of Light of the Sunhot elves in the Lands of the Sun (`heraldry.json`, culture `sunhot_light`); the Kingdom of Light is the Worshipdom's own later form, the cosmetic tag `zin_kingdom_of_light` that `common/scripted_effects/zin_afrit.txt` sets on WOR when it is proclaimed, and `heraldry.json` `dynamic` gives that tag the same Auric banner (`parent: WOR`; `k155_designs.mjs` says the same).
Giving LIG the Worshipdom's banner would change another realm's flag against the records, so LIG keeps its gold door-and-sun.

**Ideology variants.** None exist for any realm: the build writes one flag per tag (`gfx/flags/<TAG>.tga` and the medium and small copies), and no cosmetic tag has a flag yet (the asset check's FLAG_MISSING warnings, family X11 planned).
So the Kingdom of Light, once proclaimed, has no flag file of its own until that family exists; it will need the same banner under `zin_kingdom_of_light`. That is builder work, not art, and is a follow-up.
Answer 31's per-ideology flags for every realm are a larger piece of work and were not started here.

**What waits for the owner.** His look at the new banner (`worshipdom_candidates.jpg`).
**What waits for a build.** The next build writes `gfx/flags/WOR.tga` and its medium and small copies from the new source.

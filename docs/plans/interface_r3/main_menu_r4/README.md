# The opening screen, round 4 (owner answer 230, 27 November 2026)

The owner's playtest note, relayed by the lead: "the opening screen of zin should also have the mod description and socials, like in chaos redux. Also, the text ZIN is touching the ui. and the ui has weird like texture that it like has some kind of overlay, and not one block."
Lane C (ui-c) owns the screen: `tools/content/modules/ui_frontend.mjs` (`MENU_UPPERLEFT`, `MENU_SINGLE_PLAYER`, `MENU_BOTTOM`, the background list), `modules/ui_plates.mjs` (new), `data/frontend.json` and `modules/frontend.mjs` for the words.

## Faults found in the capture (b2, build `9b5570b0f`, game 1.20; `baseline_capture_f1_b2.png`)

1. The title plate (`zin_menu_title_plate`, 420 x 216): "ZIN" starts 3 px under the plate's top rule, the version line ends 4 px over the bottom one.
2. The frames read as patches: vertical seams at 96 px from each end (visible in `docs/plans/interface_r3/lane_c/` zooms), light and dark rectangles in the dark field, two gilt rules one inside the other.
   Cause, from the source and not a guess: `gfx/interface/zin/kit/frame.dds` is a 1024 x 1024 composite (`ui_kit.mjs`): the corners are the frame sheet reduced to 384 px, the edges are its 192 px runs stretched to 832, and the carved panel sheet `kit_frame_panel.png` is laid over the field with a rule and bevel of its own.
   The engine then draws that as a nine-slice with its edges and field squeezed 3.6 to 6 times into a 420 px window.
   So corners show wood at one scale beside edges at another, the panel's waves break into rectangles, and the rules double.
3. No description of the mod and no links.

## Concepts (the whole screen over the baseline capture, `hoi4_image_interface`, `gui_texture`, gpt-6-luna; never assets)

| | Layout | Result |
|---|---|---|
| A (`main_menu_r4_concept_a-v1.png`) | three separate framed panels in a row: description on vellum, the column, a link stack | Reads well, but three frames of full height; the column stays as tall as now |
| B (`main_menu_r4_concept_b-v1.png`) | the emblem and a short title plate over one wide frame of three columns (description, commands, links) | **Chosen**: it is Chaos Redux's layout (one panel, three columns), fits 720 px with room to spare because the plate drops its version line, and one frame reads as one block |
| C (`main_menu_r4_concept_c-v1.png`) | one taller column: title plate with the description, the commands, a row of link plates | Rejected: about 870 px tall, it does not fit 720 |

Files: `docs/assets/interface_r3/source_png/main_menu_r4_concept_{a,b,c}-v1.png` (the tool's candidates; the ledger records each).
Acceptance basis: the lead's brief of 27 November ("send me the concept and the render side by side") leaves the choice of direction to this lane; B is the direction built.

## Mapping, concept B to native elements

| In the concept | Native element | Notes |
|---|---|---|
| emblem plaque | `zin_menu_emblem_plaque` (kit well), `frontend_game_logo` | unchanged |
| title plate | `zin_menu_title_plate` with the solid plate `GFX_zin_frontend_plate_420x<h>`; `zin_menu_title`, `zin_menu_subtitle` | "ZIN" starts `pad` (14 px) under the top rule, the subtitle ends `pad` over the bottom one; no version line |
| the wide frame | `mainmenu_panel_bottom`, 1024 wide, background the solid plate `GFX_zin_frontend_plate_1024x<h>` | the commands keep their kit tablets and their names |
| left column | `zin_menu_about_heading`, `zin_menu_about_text`, `zin_menu_version` | `ZIN_MENU_ABOUT_HEADING`, `ZIN_MENU_ABOUT_TEXT`, `ZIN_MENU_VERSION` |
| right column | `zin_menu_community_heading`, `zin_menu_<key>_button` + `_icon` + `_label` for GitHub, Discord, YouTube | a link is the button's own `web_link`; tooltip `ZIN_MENU_SOCIAL_<KEY>_TT` |
| Steam Workshop (dimmed in the concept) | no element: `SOCIALS.workshop.url` is null and the place (row 4) is marked in the source and in the generated file | the glyph and the words are already built |
| Single Player's frame | `mainmenu_single_player` on the solid plate `..._420x<h>` | the wide frame hides while it shows, as the base game's bottom panel does |

The concept's description lines, its glyphs and the exact wood differ from the build (the words are ZIN's own, the glyphs are cut from the generated sheet below, the wood is the kit frame's sheet).

## Engine facts used

- `web_link = "<url>"` on a `buttonType` opens the page in the browser: vanilla's own main menu uses it (`interface/frontendmainview.gui`, the links of the social row) and `hoi4_wiki/interface_modding.md` lists it ("URL to open in browser"). Chaos Redux's menu uses the same property.
- A plain `spriteType` drawn at its own size is drawn 1:1: a solid plate is a window's background sprite of exactly the window's size.
- The click goes to the button only when the glyph and the label over it are `alwaystransparent`.

## Solid plates (`modules/ui_plates.mjs`)

A plate is cut from the kit frame's own sheet (`art/source/ui/kit/kit_frame.png`, the cell the kit cuts), reduced once to the kit piece's 384 px, with its four 64 px corners, and each edge and the dark field from the sheet's own run between the corners at that one scale, repeated in a 24 px overlap along the plate; the left half runs on from the left corner and the right half runs into the right corner.
No pixel is scaled again and no second sheet is laid over: one gilt rule, one wood.
The carved panel of the kit's frame is not used for these plates.
The same defect stands in every window that draws `GFX_zin_kit_frame` at a small size; this round fixes the opening screen only and leaves the others to the kit's owner (ui-a), with `ui_plates.mjs` as the method.

## Art

`art/source/ui/frontend/menu_social_glyphs.png` (1536 x 1024, real alpha), candidate v1 of `interface_r3.menu_social_glyphs`, recorded in `art/source/provenance.jsonl` (generation and acceptance); cut by `ui_frontend.mjs` `socialGlyph` into `gfx/interface/zin/frontend/social_<key>.dds` (24 x 24).
The marks are the sites' own well-known silhouettes drawn in ZIN's gilt, used only to say where each button leads.

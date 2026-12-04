# R1: one test sheet of twelve focus icons in the tablet shape (prepared, not drawn)

**Status:** prepared on 15 November 2026, shape filled in from the interface lane's tablet the same day for the Einar lane's image turn, which comes after the interface lane's (`code_art_audit.md`, tranche R1). **One request.** Nothing is drawn until the interface lane hands over the tablet's mask and proportions, and the lead confirms the turn.

## Why these twelve

These are the twelve focus icons used most in the shipped focus trees, so the owner sees the new shape on icons he meets everywhere. The count is how many times each `GFX_focus_zin_<key>` appears in `common/national_focus/`. All twelve are also idea pictures cut from the same catalog cells.

| # | Key | Uses | Today's sheet and cell | Subject (from its original catalog prompt) |
| --- | --- | --- | --- | --- |
| 1 | `fort_wall` | 192 | icons-catalog-05, 10 | a crenellated battlement of a great grey stone wall (grey stone) |
| 2 | `council_table` | 172 | icons-catalog-02, 0 | a round table with seven empty high-backed chairs (gold and deep red) |
| 3 | `olive_branch` | 141 | icons-catalog-13, 5 | an olive branch laid on a sheathed sword (bronze, parchment and red wax) |
| 4 | `envoy` | 141 | icons-catalog-12, 11 | a herald's plain tabard and staff (bronze, parchment and red wax) |
| 5 | `banner_league` | 137 | icons-catalog-13, 2 | many small plain banners on one pole (bronze, parchment and red wax) |
| 6 | `levy_muster` | 121 | icons-catalog-05, 8 | rows of canvas tents and one plain muster banner (iron, bronze and leather brown) |
| 7 | `coin_chest` | 120 | icons-catalog-07, 10 | an open chest full of gold coins (bronze, iron and ember orange) |
| 8 | `handshake_oath` | 118 | icons-catalog-12, 10 | two armoured gauntlets clasped over a sword (bronze, parchment and red wax) |
| 9 | `banner_plain` | 117 | icons-catalog-13, 3 | a single plain banner in the wind (bronze, parchment and red wax) |
| 10 | `eye_watchful` | 107 | icons-catalog-13, 6 | a small painted blue eye on the wooden door of a watchtower, in daylight (bronze, parchment and red wax) |
| 11 | `sword_shield` | 104 | icons-catalog-04, 2 | a straight steel sword and a painted shield (iron, bronze and leather brown) |
| 12 | `scroll_sealed` | 102 | icons-catalog-08, 10 | a rolled scroll with a heavy wax seal (silver, leaf-green and pale light) |

## The shape (from the interface lane, 15 November)

- **Source:** `k152_shape_language_sheet.png` in the notes folder, column 1 (the tablet; the lead's working choice). Candidate `interface_r3.k152_shape_language-v1`.
- **Masks:** `k152_tablet_mask_native.png` (354 x 315) and `k152_tablet_mask_100x88.png` (focus size), white inside on black, cut from the tablet's own alpha.
- **Proportions:**
  - aspect 1.124 (width over height), near a focus icon's 100 x 88;
  - four corners clipped straight at 45 degrees, by 9.6% of the width and 12.1% of the height;
  - no rounding anywhere.
- **At icon size** the frame is a single thin gold rule. The sheet's walnut plate and rope rim are for windows.
- **How the picture fits:** the subject stays clear of the four corner triangles, so the mask cut loses nothing that matters.

## Prompt (ready; one request when the turn is confirmed)

Image 1 is `k152_shape_language_sheet.png`, a shape reference only.

> Image 1 is ONLY a shape reference: copy the outline of its upper-left tablet exactly. That is a slightly wide upright tablet, about 1.12 times as wide as it is tall, with all four corners clipped off straight at 45 degrees (about a tenth of the width and an eighth of the height at each corner), and no rounding anywhere. Copy none of its pictures and none of its walnut or rope border. Painted dark-fantasy strategy-game art in ZIN's consistent style: rich oil-paint texture, dramatic soft lighting, a muted earthy palette with gold accents.
>
> An asset sheet of 12 focus icons for a fantasy grand-strategy game, in a wide 3:2 landscape image, arranged in an exact grid of 4 columns and 3 rows on a solid flat pure black (#000000) background, with wide black gutters between the icons and a black margin at every edge: no glow, no blur, no vignette, no gradient, no texture in the background.
>
> Every icon is the same clipped-corner tablet of identical size, about 80% of its grid cell's height. Each has a single thin worn gold rule as its edge and a deep dark field. The subject is painted inside in rich colour as one bold, simple object or scene that fills the tablet but keeps clear of the four clipped corners. The key light is warm, from the upper left, and the icon must read when shown very small. Nothing extends outside the edge, and no two tablets touch. Never a circle, roundel, medallion, coin or round seal, and no round frame of any kind.
>
> Row 1, left to right: 1. a crenellated battlement of a great grey stone wall (grey stone); 2. a round table with seven empty high-backed chairs (gold and deep red); 3. an olive branch laid on a sheathed sword (bronze, parchment and red wax); 4. a herald's plain tabard and staff (bronze, parchment and red wax).
> Row 2: 5. many small plain banners on one pole (bronze, parchment and red wax); 6. rows of canvas tents and one plain muster banner (iron, bronze and leather brown); 7. an open chest full of gold coins (bronze, iron and ember orange); 8. two armoured gauntlets clasped over a sword (bronze, parchment and red wax).
> Row 3: 9. a single plain banner in the wind (bronze, parchment and red wax); 10. a small painted blue eye on the wooden door of a watchtower, in daylight (bronze, parchment and red wax); 11. a straight steel sword and a painted shield (iron, bronze and leather brown); 12. a rolled scroll with a heavy wax seal (silver, leaf-green and pale light).
>
> No figure shows a face. No text, letters, numbers, runes, readable writing, labels, logos, watermark, signature, initials or maker mark anywhere. An original world: nothing from any existing film, book or game, and nothing that resembles the Lord of the Rings. No symbol of any real-world religion. No modern objects.

## Result (drawn on 15 November 2026, nothing installed)

The test took two requests: the sheet and its one retry, on `gpt-6-luna` with `chatgpt_login`.

- **The pack:** both used the one-asset style pack `.hoi4-imagegen/packs/zin_tablet_sheet/pack.toml`, whose form rules replace the interface family's "flat material, no subject, transparent" rules. Those rules would otherwise fight a sheet of pictures.
- **v1** (`docs/assets/zin_art_debt/source_png/focus_tablet_test_sheet-v1.png`, not chosen):
  - right: the tablet shape, a thin rule and no roundel;
  - wrong: the tablets are 1.25 to 1.30 wide to 1 tall, and the camp and the watchtower stand under a daylight sky.
- **v2** (`-v2.png`, the test sheet): the retry aimed at the proportion and a dark ground.
  - **Proportion:** the tablets are 1.03 to 1.06 wide to 1 tall, about 7% squarer than 1.124.
  - **Ground:** every ground is near-black. The camp is lit by its own fire, and the eye-door is shown close up under a lamp.
  - **Reading size:** every subject reads at 64 px. At 32 px all are recognisable except the olive branch.
  - **Edges:** the wall and the plain banner touch the rule on one side.
- **Review copy:** the comparison sheet sits beside today's round icons at 100x88, 64 and 32 in the lead's notes folder (`r1_tablet_test/`). The cut there is code-only: each tablet is sliced out by the sheet's own black surround and resized. Shipping keeps that cut, so no code-drawn rule or mask edge replaces the generated one.
- **The lead's verdict (15 November):** the test sheet is good and is with the owner. The subjects read at 64 and mostly at 32, the thin rule works, and they are composed for the shape.

## Disposition: superseded by K156 (owner, 15 November)

The owner refused the approach. In his words, icons should not be "in any frames", the simple frames are boring, focus icons need "actual impressive looking frames, like in vanilla", idea icons need no frame, and law icons and the like may keep a simple round frame.

One uniform shape answered "no circles" with another uniform shape, and that was the mistake. The tablet is dropped for icons and nothing of it was installed. v1 and v2 stay in provenance as a record.

The family-by-family plan that replaces it is `docs/plans/zin-art/icon_families.md`.

Two of the lead's review notes on v2 still hold for any bulk sheet:
- **Keep every subject off its edge.** v2's wall and plain banner touch it.
- **Vary the palette by subject.** All twelve of v2 came out red, cream and gold, which over 175 icons would read as one colour; the round set's blues and greens told families apart.

## Route

- **The tool and its settings:** `hoi4_imagegen`, provider `chatgpt_login`, `gpt-6-luna`, one request, feature slug `zin_art_debt`, family: the focus icon family.
- **Processing:** the family's own processing, plus the tablet mask (`k152_tablet_mask_100x88.png` for focus size) in place of `medallion outline alpha`. The mask is a cut, which code may do.
- **Review:** the contact sheet goes in the notes folder as `focus_tablet_test_sheet.png`, beside today's twelve round icons, for the owner's morning look.
- **Shipping, only after the owner chooses the shape:**
  - a new catalog sheet entry (`icons-tablet-01`, its 12 keys) whose cells take precedence over the keys' old catalog cells;
  - a tablet cut in `presentation.mjs`.

  Until then, nothing is installed.

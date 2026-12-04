# Bulk asset redraw: focus icons, idea pictures, event pictures (owner answer 169)

Started 23 November 2026 by the assets lead. Governing answers: 169 (scope) and 170 (the first ten of every family before the rest), in `docs/specs/owner_answers_20261121.md`. Art rulings carried into every brief: one icon hand with Aenor's focus badges as the standard (K195), no circle frames and each family its own form (K152, K156), no code art, names and art from culture and history (answers 152, 154), no vanilla look (K130), images only through `hoi4_imagegen` with the ChatGPT login on gpt-6-luna.

**Status:** manifests written; the first ten of each family drawn, read at full and game size, and sent to the lead for the owner. Nothing is accepted, cut into the mod or installed. No family scales before the owner's yes.

## What the applied mod has today

Measured by `tools/content/assets_bulk/scan.mjs` on the repository's game files (they match the owner's numbers: 471 focus pictures, 1,597 visible events on 189 pictures).

| Family | Content | Pictures today | Worst reuse |
| --- | ---: | ---: | --- |
| Focus | 6,552 focus placements in 137 trees | 471 | `GFX_focus_zin_fort_wall` on 181 focuses; 1,519 repeats inside single trees |
| Ideas | 2,186 visible ideas | 370 | the 152 start spirits share ten `people_*` pictures (77 on `people_men`) |
| Events | 1,597 visible events | 189 | `generic_court` on 273, `generic_wilds` on 181 |

`hoi4.image_audit` adds a cross-family finding: the old catalog emblems are one texture serving ideas, decisions, decision categories, balance-of-power sides, MIO traits and agency upgrades (224 `GFX-FAMILY-REUSE` in these families). The redraw gives ideas their own pictures; the other families keep the emblem until their own lanes (ui-b owns technology, doctrine, commander-trait, medal and MIO icons).

## The rules the manifests apply

- **Focus icons, unique within a tree (answer 174).** Every unique focus tree gets its own icon per focus, regional and shared trees as well as the thirteen major ones; Aenor's accepted badges stay (K195), and Lerendor's and Oxur's roundels are redrawn. A focus that a regional tree copies from a shared tree (the 19 regional trees' `copy` blocks, `lib/focus_model.mjs` `expandCopies`) shows that shared tree's icon. The library holds only the genuinely general focuses, those with the same name and template in two or more trees (`tools/content/data/ui/icon_shares.json`, `general_focus`). The manifest checks that no icon repeats inside any tree.
- **Ideas, visible ones unique.** Start spirits, laws, lasting spirits and visible ideas no script adds yet each get their own picture; laws keep a simple round frame (K156), spirits none. Timed focus rewards share one picture per theme.
- **Events, each story its own.** Every story event gets its own picture; outcomes of one moment (siblings fired by the same event) share a beat. A beat whose picture is already its own keeps it (82 beats). Flavour events (the scheduled lore flavour pool and repeating random events) share one picture per region and theme.
- **Seen first.** Priority 1: start spirits, laws, opening events (within three steps of `on_startup`, or fired by the first two rows of a major tree) and the first two rows of the major trees. Priority 2: the rest of the major realms. Priority 3: regional realms and world stories. Priority 4: shared trees and the late game (endings, the last war, the fall).

## The manifests (regenerate, never hand-edit)

```powershell
node tools/content/assets_bulk/scan.mjs
```

```powershell
node tools/content/assets_bulk/manifest.mjs
```

| File | What it holds | Totals |
| --- | --- | --- |
| `data/focus_inventory.json`, `data/idea_inventory.json`, `data/event_inventory.json` | every focus (per tree, shared focuses resolved), idea (kind, who adds it, start tags) and event (pictures, who fires it, story), with the English name and text | |
| `focus_manifest.json` | `own` (one row per own icon: tree, tier, focus, name, text, priority), `library` (the general groups with their trees and sample names), `assignment` (every focus id to its icon key: own, the shared tree's for a copy, or the general group's), `repeats` (must stay empty) | 5,772 own icons (major 1,280, regional 2,113, shared 2,379), 319 copied focuses on their shared tree's icons, 153 library icons: 494 sheets of 12 |
| `idea_manifest.json` | `unique` (kind, realm tags, people, region, frame, priority) and `themed_sets` for timed rewards | 1,925 own pictures (170 at priority 1) and 116 timed themes: about 171 sheets |
| `event_manifest.json` | `beats` (events, title, text, options, region, priority, `has_own`) and `flavour` sets | 1,358 beats to draw (37 at priority 1) and 63 flavour sets: 356 sheets of 4 |
| `event_scenes.json` | the written scene of each event beat, from its own text and people | 12 written (the first ten) |
| `event_sheets.json` | the event sheets in priority order (`event_sheets.mjs plan`) | 356 |

The focus and idea sheet plans stay in their existing cell maps (`tools/content/data/focus_art_cells.json`, `tools/content/data/idea_art_cells.json`) and subjects files (`focus_art_subjects.json`, `idea_art_subjects.json`); the library and timed-theme sheets join them after the owner's yes.

## Production method (one family's processing each, sheets cut into single files)

Since owner answer 232 (27 November 2026: "please don't bulk generate anything ... Lots of detail and hallucinations can happen from this") every request holds one asset of one family, drawn alone on its canvas. `tools/content/assets_bulk/one_asset.mjs` holds the rule: `batch.mjs request` refuses a sheet of more than one item and the four-picture event method, and every planner (`icon_batches.mjs`, `icon_repairs.mjs`, `focus_repairs.mjs`, `repair_sheets.mjs`) plans one item per sheet. Focus badges and idea subjects go on 1 x 1 sheets with their own single briefs (`focus_art.mjs`, `idea_art.mjs`), icons on `single` batches, and events as `event1`. The multi-item layouts in the table below describe the sheets drawn before the rule, which stay accepted where the owner passed them; `tools/content/one_asset.test.mjs` covers the single briefs and the 1 x 1 cuts.

Every request: `hoi4.image_interface`, family `gui_texture`, kind `background`, canvas 1536 by 1024, provider `chatgpt_login`, model `gpt-6-luna`, feature slug `assets_bulk`, asset named after the sheet, idempotency key `assets-bulk-<sheet>-v<n>`. Raw sheets land in `docs/assets/assets_bulk/source_png/` and stay untracked until accepted.

| Family | Sheet | Brief from | Style pack and anchors | Cut |
| --- | --- | --- | --- | --- |
| Focus | 12 badges, 4 by 3 on magenta | `focus_art.mjs badge-briefs <tree>` (frame family per focus, the people's material, subjects) | `zin_focus_badges`; anchors `art/source/focus/focus-aenor-b02.png`, `focus-aenor-b10.png` | `focus_art.mjs preview <sheet>` (`lib/badge_cut.mjs`, 100 by 88) |
| Ideas | up to 12 free-standing subjects, 4 by 3 on magenta (answer 182; the first ten were square plates on black) | `batch.mjs request` (the `idea_art.mjs` free prompt) | `zin_icon_sheets`; `FREE_REFERENCES` in `idea_art.mjs` | `batch.mjs cut` (65 by 67 along the outline, key-residue gate, source pieces) |
| Events | 4 scenes, 2 by 2 on black | `event_sheets.mjs brief <sheet>` | `zin_event_sheets`; anchors `art/source/events/court_feast.png`, `einar_landfall.png` | `event_sheets.mjs cut <sheet> <raw> <dir>` (420 by 352, never enlarged) |

To cut a raw sheet before acceptance, copy it into a private art root and run the preview with `ZIN_ART=<scratch>/art ZIN_ART_WORKING=1` (the sheet at `<scratch>/art/raw/<family>/<sheet>.png`). Every generation is appended to `art/source/provenance.jsonl` as a not-yet-accepted sheet by `node tools/content/assets_bulk/provenance.mjs --write` (from the imagegen ledger, appending only lines it has not written). Review pages for the owner: `python -B tools/content/assets_bulk/review_sheet.py`.

## The first ten (sent to the lead on 23 November 2026)

| Page | What it shows | Sheet and candidate |
| --- | --- | --- |
| `first_ten/focus_A_lerendor_own.jpg` | a major realm's own icons: Lerendor's first twelve (treasury, tolls, wharves, guilds, timber, fairs, bankers, forges) | `focus-lerendor-b01`, `assets_bulk.focus_lerendor_b01-v1` |
| `first_ten/focus_B_shared_library.jpg` | the library's variant 1 of the twelve most used concepts (the K195 catalog trial of 18 November, drawn by the same route and never shown) | `focus-catalog-b01`, `zin_art_debt.focus_catalog_trial_01-v1` |
| `first_ten/idea_start_spirits.jpg` | eleven start spirits, each from its law's own text (the One Crown's bell and law-book, the Quiet Law's unstrung bow, the Blood-Price's scale of iron and axe, the Lawspeaker's oath-stone) | `idea-other_culture-01`, `assets_bulk.idea_other_culture_01-v1` |
| `first_ten/event_opening.jpg` | twelve opening events of nine major realms: Goldoroth's clans at Cocanoor, Furvior's desert throne, the elven Council of Houses, the Leren sea lords, Gala's Mirror of First Rain, the yeti hunting grounds, Zilin's pilgrims, Mirolon's archives, Postondoroth's merchant houses, Gunwyn's Aenoran gold, the Frost-King's hall, the oasis-keepers | `event-001` to `event-003` |

Faults found in my read and already fixed at the root (answer 151):

- **Frame family from the branch, not the subject.** Lerendor's brief gave the treasury, the bankers, the timber and the forges sea frames (the lead's lesson of 15 November, "coin is not the sea", was written down but never coded). `focus_badges.json` now carries `subjectFamilies` (written by `tools/content/art/focus-badges-data.mjs`), applied per focus by `focusFamilies` on whole words (so "quarrel", "forgets" and "famine" do not match); 58 planned cells changed family; test in `tools/content/focus_badges.test.mjs`.
- **Idea sheets asked for a transparent background.** Without a pack the `gui_texture` request told the model to give real alpha and to avoid "a scene or a single object", against the black-ground sheet; the new pack `zin_idea_sheets` (and `zin_event_sheets`) replace the form with the sheet's own and mark it `fill_canvas`.
- **Event panels lose their edges.** The model paints 3:2 panels, cut to the window's 6:5, so the Oasis-Keepers' rider sits on the edge. The event brief now keeps the subject and every figure that matters in the middle five sixths of the width.
- **Scale not shown.** Gala's elves (three to four metres) show no scale cue in `zin_gala_3`; the brief now requires a being of unusual size beside something of known size. `zin_gala_3` is redrawn with the production run.

Remaining notes on the first ten: on `focus-lerendor-b01` the strongbox appears twice (a subject in cell 1 and the frame of cell 7); the idea plates keep a hairline of the plate's bronze rim at the top edge of a few cuts.

## Every other family (the lead's widening of answer 170, 23 November 2026)

The lead widened the scope to every asset family still on base art or heavy reuse, one assets lane owning them all (ui-b handed over technology, doctrine, traits, medals and MIO; the focus state plaques stay with ui-a). `node tools/content/assets_bulk/families.mjs` counts every family from the game files and the `.gfx` index (`families.json`): uses, distinct textures, slots already on their own picture, slots borrowing the old idea catalog emblems, and slots on base-game art.

| Family | To draw | Why |
| --- | ---: | --- |
| Decisions | 437 of 548 | 169 borrow idea art; one icon on 14 decisions |
| Decision category icons | 90 of 99 | borrowed 65x67 idea art shown at 52x40 |
| Decision category pictures | 14 of 22 | borrowed idea art |
| State and realm modifiers | 86 of 87 | one emblem on 41 |
| Covert operation icons | 48 | all borrowed (icon and map icon) |
| Covert operation phase pictures | 64 | |
| Spy service upgrades, emblems | 21, 15 | all borrowed |
| Rites and great works | 9 | borrowed |
| Great workshops (MIO) | 9 organisations, 90 trait slots on 14 pictures, 12 policies | all borrowed; the MIO window's own icons are base art |
| Balance of power | 2 | borrowed |
| Technology | 285 | round roundels (K156) |
| Doctrine | 63 | round medallions, 2 missing |
| Commander traits | 304 | 75 on base art, 244 with no picture |
| Scholar traits, Council of Captains customs, raids | 9, 27, 6 | |
| Unit counters | 21 | headquarters companies on the base infantry counter |
| Medals | open | ZIN awards none and the base medals still load: the owner decides whether medals exist |

Faction logos (18) are already ZIN's own and are not redrawn. Portraits and flags belong to their own lanes.

The first ten of each of these families are specified in `first_ten_families.json` (the base game's form for each family in ZIN's hand, items from what a player meets first, each subject from the item's own text), briefed and cut by `tools/content/assets_bulk/icon_sheets.mjs` (style packs `zin_icon_sheets` and `zin_picture_sheets`), and laid out one page per family by `first_ten_pages.py` as `first_ten/family_<id>.jpg`.

## The event crop gate (answer 174)

The owner accepted four event pictures per request "but make sure the cropping and everything would always be precise". The gate is part of `event_sheets.mjs`, not a manual step:

- **Layout template.** Every sheet carries `event_layout_1536x1024.png` (four 6:5 grey panels on black, written by `event_sheets.mjs template`) as a geometry anchor, so each panel is painted in the picture's own shape. The first sheets, drawn without it, came back as 3:2 panels; any 6:5 crop of those cut figures (Postondoroth's treasurer, the Oasis-Keepers' rider), so they are redrawn.
- **`cut`** checks the grid (four panels, equal sizes within 3 percent, reading order), trims gutter remnants and fails a border still more than a fifth pure black, fails a panel more than 6 percent off 6:5, crops the rest about the centre, and fails a crop whose trimmed strips or outer columns hold far more detail than their share. It writes the 420 by 352 pictures, a contact sheet with each event's title and scene printed under its panel, and `<sheet>.cut.json` with every measure; it exits 2 on a failure.
- **`review`** records that the contact sheet of these exact raw bytes was read and which panels match their brief (`event_reviews.json`).
- **`gate`** passes only a cut with no failures and a review of the same bytes marking every panel as matching; wiring installs nothing else.

## Root fixes from the first-ten read of the other families

- **Key-colour fringe.** Forms asked for a soft shadow on the magenta key, and the shadow mixed with the key into purple edges (the MIO policies) and a pink halo ("The Dawn Blow"). The layout now forbids any cast shadow, glow, haze or smoke on the key and any plain disc outline, and `icon_sheets.mjs cut` has a key-residue gate that fails a piece with more than 1 percent of key-tinted pixels (magenta, purple, pink, and warm soft edges pulled toward the key).
- **Purple on a magenta sheet.** Two trait ribbons were asked for in purple and violet, which the cut cannot tell from the key; `sheetBrief` refuses a key hue in any subject of a magenta sheet.
- **A cross on a crown.** The Royal Warrants crown came back with a cross finial; the common close now names crowns, finials, hilts and banners, and asks crowns to end in points, leaves or gems.
- **Import refused at the final size.** A counter cut at 76 by 42 is refused by the counter family (another family's size); the cut now also writes each piece at six times the canvas for the family's own processing.
- **Fine fringe on wisps.** Flame tips and feather edges kept a hairline of key colour the shared badge cut does not remove; `icon_sheets.mjs` clears soft edge pixels (alpha under 200) that carry the key's hue before the gate (`keyCleanup`, counted per piece in the cut report), and still fails opaque key-tinted paint.
- **A backdrop asked for on the key.** "The Dawn Blow" asked for a burning arrow "against a pale dawn", and the dawn came back as a pink halo twice; `sheetBrief` refuses a sky, dawn, halo, haze or glow in any subject of a magenta sheet.
- **The red-ribbon false alarm.** The first soft-edge test caught plain red; it now needs blue above green, the mark of a blend with magenta.
- **Event panels widened into the margin.** Event sheet 003 came back three times with its right-hand panels widened into the empty side band; every event brief now states the template's exact pixel geometry as well as sending it, and the fifth drawing passed the gate.
- **Doctrine after its processing.** The doctrine look fills figures black and keeps warm accents, so painted skin, wood and bronze became orange speckle on black blobs; the form now asks for plain cool grey figures, separated, with only the named accent warm.
- **Source pieces for opaque families.** An agency upgrade imported at its final 68 by 68 is only conformed and never cut to its round vignette; the black-ground cut now writes each panel at up to six times the canvas for the family's processing. (The import behaviour is reported to the tools side.)
- **Counter frame.** The tool's counter recipe draws the base game's NATO box as frame 2, while ZIN's counters carry the glyph on a grey plate; the counters are wired through ZIN's existing counter builder, with the tool's glyph as frame 1.

## Answer 179: production approved, three changes

The owner approved every family's first ten ("yes, mostly good") and production runs family by family through the lanes (`LANES.md`, `batches/`), under the ledger hold: draw, gate and read, approve and install only after the coordinator's fix.

- **Raids** looked too alike from afar. Redrawn with three different silhouettes (a tall pitch barrel, a wide pillory yoke, a round burning sack), checked at 32, 16 and 10 pixels (`first_ten/raid_far_view.jpg`). The raid family's own processing recolours every raid on the base game's gold ramp, so colour cannot tell them apart; the shape carries it. A brief rule now forbids thin poles, ropes and lines at 40 pixels and under (the first torch was a hairline).
- **Special projects** wait for the owner to see them in the game: the nine are in ui-a's overlay (`C:/zui/sp_icons`) for the next capture boot; production of that family is held until then.
- **Equipment technologies** take the wide picture. The engine already gives the 92 technologies that unlock equipment the tree's wide 183 by 84 item (ui-b confirmed with `tech_render`); ZIN gave every technology a 64 by 64 picture. The family is split: `technology_wide` (146 by 54, the equipment itself in side view, style pack `zin_tech_wide` for the processing canvas, the tool ignoring an import `canvas`) and the small 64 by 64 for the other 200. A shape gate fails a wide piece narrower than 2.3 to 1 (the base game's minimum), which caught the first mail shirt, plate and horse. The first twelve are in ui-b's overlay (`C:/zui/overlay_tech10`) for an Arms-folder capture; `first_ten/technology_wide_in_item.jpg` is the review composite in the real item background.

## Answer 182: idea pictures stand free, no tile

"The idea icons shouldn't be in a box ... realm spirits shouldn't have a fixed frame. They should look like vanilla idea icons (in the style of our mod)." Every national spirit and idea picture is a free-standing painted subject on transparency, with its own silhouette and no tile, plate, frame or box, at the 65 by 67 slot. Laws, research and production keep their own forms.

- **Method.** `idea_art.mjs` has two methods. `free` (every new and planned sheet) draws the subjects on a flat magenta key with the `zin_icon_sheets` pack, sends `FREE_REFERENCES` (focus badge `focus-aenor-b10` for the hand, three loose-subject base-game idea icons for the form only) and cuts along each subject's outline (`lib/badge_cut.mjs`) with the key cleanup and the key-residue gate (`lib/key_residue.mjs`, shared now with the focus and icon cuts), writing source pieces at six times the slot for the idea family's own processing. `square` (walnut plate, bronze rim) is kept only to cut the 14 sheets already shipped. The batch tool refuses a square sheet and no longer sends the old square sheets as anchors; the lanes' idea subjects are held to the magenta rules (no key hues, no backdrop or glow).
- **Shipped tiles.** The 14 shipped square sheets (Aenor 6, Lerendor 3, Magical Forest 3, Worshipdom 2) each have a planned free redraw `<sheet>-free` in the cell map with the same keys; a square sheet ships until its redraw is accepted. A rerun of `idea_art.mjs plan` drops those redraw entries, so add them back after a replan (the test `idea_art.test.mjs` fails until they are there).
- **First ten in the new form:** `b005`, `idea-other_culture-01`, candidate `assets_bulk.idea_other_culture_01-v2` (review page `docs/assets/assets_bulk/batches/b005/idea-other_culture-01/idea-other_culture-01.review.jpg`). Notes: the Quiet Law's bow reads as strung; the Speakers' Tolls board carries notches.

## Root fixes from the Magical Forest batch (b004, 23 November 2026)

- **Light behind the frame.** The OLD POWERS lintel asked for "a pale silver starburst behind it" and two FAITH niches for silver rays; drawn on magenta, the light spilled past the badge. The three variants now carve a silver ring or a stone shell instead, and `focus_badges.test.mjs` fails any frame variant that names a starburst, rays, a glow, a halo or radiance.
- **Pink dots.** Gaps of key enclosed between leaves or rope stayed opaque magenta (1 to 17 pixels in most badges). `lib/key_residue.mjs` `keyCleanup` now also clears every pixel of the key itself (`keyStrong`; the briefs ban key hues, so it is never paint), and the builder's focus cut (`focus_art.mjs`) runs the same cleanup as the review cut, so the game gets what was reviewed.
- **Short sheets.** A one-item sheet came back as twelve badges on a painted ground. Chunking each tree by twelve leaves 18 planned sheets of one to three items; `batch.mjs request` refuses any sheet under `MIN_SHEET` (4), and those items go on mixed repair sheets. Rebalancing the planner would reshuffle sheets the lanes have drawn, so it waits for a tree with nothing drawn.
- **Misplaced cells.** On b08 the model moved seven subjects into other cells (one twice, one missing). The cut was right; the sheet is redrawn, and a second misplacement is reported, not redrawn again.
- **Reads as an optic.** A horn hung on a post read as a telescope on a tripod; a curled war-horn lying down replaces it.

## Root fixes from the b019, b029, b030 and b035 reviews (23 November 2026)

- **Purple berries in leaf frames.** Andos Enda's elven frames ("living branches and fresh leaves") grew purple berries and flowers on every sheet, 9 to 35 key-tinted pixels a badge, all under the 1 percent share gate. The elves' and sun elves' materials now bar flowers and berries, every focus brief bars purple, violet and pink outright (berry, flower, fletching, cushion), and the focus and idea cuts fail a piece with more than `KEY_SPECKS` (15) visible key-tinted pixels (`keySpecks` in `lib/key_residue.mjs`). The three Andos Enda sheets are redrawn at v2.
- **A fleur-de-lis on the frame.** The COURT throne-back arch "with finials" came back crowned with a fleur-de-lis although the pack bans it; the variant now has plain round knobs and a smooth top with no crest, the pack ban names finials and crests, and the brief closes with "no fleur-de-lis on any frame".
- **Reads as a gun or an optic.** "A tiller with bronze-capped ends, set in a stone socket" came back as a cannon on a block, and brass sounding-weights as brass cones that read as spyglasses (or as bells). The subject lint bars metal-capped shafts and sounding-weights.
- **Real-world emblems.** A ring of carved leaf-tokens on a blue door read as the European flag, and "a knotted cord carried by an old grove-speaker" became a raised fist; the lint bars a ring of small tokens or stars, a fist and a lone hand ("held in one hand"), which is drawn as a plain human hand whatever the people (a whole figure holding something stays allowed; events are exempt from the hand rule).
- **The horned helm.** The WAR crest "a horned iron helm over a fan of crossed arrows" read as a skull at the game's size and drew pink fletching on several sheets (b029, b030, b035); it is now an open-faced helm with a white horsehair plume over a riveted iron shield.
- **More real-world emblems and modern things (b030, b035).** A bundle of sticks bound tight (the fasces), a red cap (the liberty cap), a crown "struck through" (a prohibition sign), a guild mark (a masonic triangle), a diver's cap (a brass diving helmet), a brass horn lying down (a trumpet or a gun) and a hall of columns (a Greek temple front, and on a coin the bank sign) are each barred by the subject lint; the bundle and the horn rules spare events, where a person holds them.
- **Unasked lanterns and cross-posts.** The model hung lanterns on badges that do not name one and hung bells and horns from an upright post with a crossbar; the focus brief closes with "No lamp or lantern unless the badge names one; nothing hangs from an upright post with a crossbar."
- **Event figures (b019).** A glass-globe oil lantern on a toll table and two long-bearded robed old men with staffs (another world's wizards) came back; the event close names horn, tin or candle lanterns and bars a generic robed old man with a staff standing in for a figure and the grey hat, grey robes, grey beard and staff together. Varner is canonically a Lesser Spirit in the form of an old man, so a named figure with an installed portrait (`art/source/portraits/named/zin_<name>.png`) is drawn after it: `event_sheets.mjs figureAnchors` sends the portrait as a subject anchor and names the panels it belongs to. A king drawn as a woman showed that a scene must say who a named figure is (a tall male elf king), not only the name.
- **Living foliage fruits.** Even with "no flowers or berries" in the material, the elves' living branches kept growing purple berries (gala b04 and b07 v2, heaven b01); the elves', sun elves' and Chalgwyn materials now carve their leaves in the wood. The harvest wreath lost its vine for the same reason (grapes on eight badges).
- **A church altar.** The FAITH vaults asked for a carved shell; over a shelf of candles and a water bowl it read as a church altar (Olen). The vaults now carry a plain stone ring. A bare "shell" in a subject is drawn as the scallop and is barred in badges and ideas.
- **The repair list** (`repairs.mjs`) lists each held item once, with its latest hold; an item leaves it when a repair sheet carrying it passes review without holding it again, and an item planned on a repair sheet not yet reviewed stays off it (until 23 November 2026 the list kept repaired focus and event items and the oldest hold, so its counts overstated the work).
- **Focus repair sheets** are planned by `tools/content/assets_bulk/focus_repairs.mjs <subjects.json> <batch> <lane>`: each held badge keeps its original frame family, badges are grouped by people (the material) and split evenly, twelve at most and four at least a sheet.
- **Peoples without a material.** Five peoples of the new realms had no frame material, so their trees' sheets could not be requested (Barrow-Kings, Nyelith, Taxum, Chalgwyn, the Zhen arcanists); each now has one from its entry in the lore vault's proposed peoples.

## Root fixes from the b043 to b060 reviews (23 November 2026)

- **The key's rim.** A thin silhouette, such as wheat ears, rope or a leaf edge, blends the magenta key into opaque outline pixels. `keyCleanup` leaves these because their alpha is at least 200. Smelting Halls kept 14 such pixels and passed the 15-speck gate, yet showed pink dots at the game's size. `keyEdgeCleanup` in `lib/key_residue.mjs` now clears key-tinted pixels that touch the transparent ground, peeling two layers, in every focus and idea cut; paint inside the picture stays for the gate. Over 553 pieces it clears 0.09 per cent of visible pixels. Every cut focus and idea piece was peeled in place, and the 35 sheets that had failed on specks alone were re-cut: 27 now pass, including windwaith-b03, whose pieces carried 100 to 150 specks each. The 8 that still fail carry the key inside the picture.
- **Deep key near the rim.** Magenta with almost no green, such as (176, 2, 145), escapes the bright key test. Inside a dark outline it stayed as pink streaks along banner poles, thorn rings and cloth hems; the reviewers caught it on Coastal Watch, The Silent Castle and Eyes on the Black North. `keyNearRim` clears such pixels within `KEY_RIM` (3) pixels of the ground before the rim peel, so a field painted purple, like Lerendor's admiralty, stays whole. With it, five more speck-only sheets pass. A few pink lines further in (the drum stand of The Marcher Levy, the pole of The Downs Levy) are held for redraw instead.
- **Review by first readers.** Large review queues are read first by three reviewer subagents against a written rubric (writing, real-world emblems, firearms and optics, modern things, key specks, another world's set-pieces, anatomy, broken cuts). The assets lead judges every flag at full size before recording it. On 23 November, 65 sheets gave 16 flags, of which 15 were held.
- **Modern and real-world things.** These came back wrong:
  - a buoy as the red-and-white navigation buoy;
  - a folding chair as a director's chair;
  - a cracked bell on a yoke as the Liberty Bell;
  - guild tokens as logos and a fleur-de-lis;
  - a plate nailed to a gate-post as a gallows.
  The subject lint bars each of these.
- **Badge size only.** These read wrong only as the object of a badge:
  - a brimmed hat came back as a cowboy hat;
  - a hammer cut into a stone's face as a letter T;
  - a beam barring a pass and a catapult as cannons;
  - ox collars as handcuffs.
  The lint bars these in badges and ideas only; events skip them, since a scene shows a hat on a head or a catapult in a siege. A trebuchet stays allowed. Two linked gold rings read as wedding rings, but Stabilo's marriage pact wants exactly that, so rings are judged piece by piece.

## Answer 204: the event style gate and the canon look sheet (23 November 2026)

The owner, on b018: "we have different event art standard i believe what is this? Also, characters are not consistent, aurevan is not an old man." Event drawing is stopped until the lead has seen the gate tell the drift apart.

- **Cause.** The brief's style line and the event pack's look both asked for "rich but muted colour, deep shadow", and the two shipped style anchors are themselves dark (court_feast, brightness 39) and grey (einar_landfall, saturation 0.10); the scenes named no time of day, so most became candle-lit rooms of fur-clad men. Scenes that describe a figure without naming him ("a tall man in a white robe") left the model to invent his look: Aurevan came out old.
- **Style gate** (`tools/content/lib/event_style.mjs`, run in every event cut): each panel's brightness plus twice its colourfulness must be at least 100 and its saturation at least 0.15, and no two panels of a sheet may correlate above 0.6 in composition. The approved first ten (`docs/plans/assets_bulk/event_style/`, the twelve panels of `first_ten/event_opening.jpg`) all pass; `node tools/content/assets_bulk/event_audit.mjs` measures every cut sheet into `event_style_audit.json`. On 23 November: first ten mean 142.8, no panel failing; b007 116.9 (14 of 48 panels failing), b018 120.3 (13), b019 122.7 (13), b025 106.8 (23), b026 119.4 (9); b096 142.5 (none).
- **Brief.** The style line asks for clear natural light true to each scene's time of day and rich varied colour; three first-ten panels (Noris's desert throne, Worshipdom's pilgrims, the Cold Lands envoys) are the style anchors in place of court_feast and einar_landfall. The lint makes every scene name its time of day or light, holds a sheet to one night or candle-lit scene, and caps a scene at 320 characters. The long lists of another world's set-pieces and real-world rites moved from the brief into the pack's negatives; the House of the First Light may worship in white robes on benches (answers 202 and 203).
- **Canon look sheet** (`tools/content/data/event_figures.json`): each named figure's look from the decisions and the vault, and the picture the owner picked for it, sent as the subject anchor (one picture per figure). A figure is found in the scene or in its event's own title and text, scripted names included (`zin_loc_deliverer`), so a scene that describes Aurevan without naming him still carries his look and portrait. A people's look bleeds into a sheet's other panels (b112 event-repair-38 sat an elf of picture 1 among the Aenoran men of picture 4), so the brief names the panels that do not show each people ("No elves in picture 2, 3, 4; their people have round ears.").

## Answer 221: the mod's own style and every people after its portraits (23 November 2026)

Shown `event_style_compare_221.jpg` (row A the shipped event art, row B the approved first ten, row C the refused event-233 to 253, row D accepted portraits), the owner said the mod's style is "row a and b" and that every people looked "too humanized and generic". Event drawing stopped except for a new first ten.

- **Cause.** Answer 204's brief asked for "clear natural light", "rich varied colour" and "most scenes in open daylight", with the three brightest first-ten panels as anchors; the model answered with bright, glossy costume drama in even daylight, and peoples came out as pretty humans with pointed ears or horns.
- **Style gate** (`tools/content/lib/event_style.mjs`), calibrated on rows A and B and checked against C by `tools/content/assets_bulk/event_style_calibrate.mjs` (writes `event_style_221.json`): panel score 55 to 230 and saturation at least 0.07; on each sheet, one panel under brightness 60 (dusk, night, firelight or overcast), a mean score of at most 160 and a mean sheen (near-white pixels) of at most 1.2 %. All 204 row A pictures, row A's four as one sheet and the three first-ten sheets pass; every refused sheet fails two to five rules. Fine-detail energy and brush grain were measured too and do not separate the rows (row C is more detailed, not smoother), so gloss is caught by brightness, evenness and sheen.
- **Brief.** The style line asks for weathered, gritty painting with visible brushwork and light true to each scene, and refuses a glossy costume-drama finish; the anchors mix rows A and B (at least one of each, chosen from the scenes' words). The pack's look follows, and its "dark, muddy" negative gave way to a glossy-render negative.
- **Peoples.** `event_figures.json` gives every people its portrait look and one portrait as the subject anchor: grey, gaunt elves (Ashgrove), red skeletal ram-horned demons, dark elves, sun elves, hobgoblins, mycids, the Baelim, and men by culture (21 cultures with portraits, matched by the names scenes use: "Lake Aenoran men", "Noric riders"). The lint refuses a scene whose figures belong to no people with a portrait, names a people without one (taxum, chalgwyn, nyelith and the rest), or a sheet with no scene in low light.
- **First ten.** b116 (`event-a221-01` to `03`): demons, elves, orcs, dwarves and giants twice each, and Mirolon, Leren, Noric and Winter-Crown men, drawn by the assets lead for the lead and the owner before anything scales.

## Firearms and optics in the shipped art (the lead's order of 23 November 2026)

`shipped_lint.mjs` runs the firearm and optic rules (`subject_rules.mjs`, shared with the batch lint) over what each accepted provenance line's prompt asked to be drawn, item by item, leaving out clauses that forbid a thing; it writes `shipped_firearms_optics.json`. Answer 24 governs: "Nobody has it at the start. Black powder is a late, costly branch of research ... never a common weapon." So start content (start spirits, focus icons of the opening trees, start equipment) carries no powder and no spyglass, while the late powder technologies, equipment and units in the list stay as drawn (the lead's ruling of 23 November 2026). Spectacles and hand lenses are medieval and stay; the lint flags only firearms, spyglasses and telescopes, and a batch of the late powder branch is reviewed by hand rather than held to the firearm rule. Lerendor's "Masters of the Strait Waters" loses its spyglass: its subject is now a crown warship's gilded prow, drawn in `idea-lerendor-01-free`.

## Medals (answer 174)

"Own medals": ZIN gets its own unit medals in its style, named from its peoples, replacing the base game's. Twelve proposed medals are in the first tens (`first_ten_families.json`, family `medal`); the names are proposals for the owner.

## After the owner's yes

1. **Lanes.** Two Haiku production lanes (ids from the lead) take batches of sheets in priority order: focus own sheets tree by tree in `MAJOR_ORDER`, library sheets concept by concept, idea sheets in the cell map's order with start spirits and laws first, event sheets in `event_sheets.json` order. A lane writes the missing subjects or scenes for its batch from the manifest rows (name, text, people, region), generates, cuts, appends provenance and returns the raw sheets and review pages. The assets lead reads every sheet at full size and at game size and sends back each failure with its reason; each fault found gets a brief rule, a lint or a gate here.
2. **Wiring (generators, not hand edits).** Focus: lift the K195 hold (`PLANNED_OPEN` in `focus_art.mjs`) for the major trees, add the library plan and its assignment to the compiler so a library focus names `GFX_focus_zin_lib__<concept>__v<n>` once that variant's sheet is accepted, and retire the per-focus planned sheets of the library trees. Ideas: the timed themes as their own picture keys in `idea_art.mjs`; laws on round-framed sheets. Events: an accepted event sheet becomes `gfx/event_pictures/zin/` DDS and sprites, and the event writers name them by beat key. Accepted sheets go into `art/source/<family>/` with their acceptance lines and into the game with the integration builds; each installed batch is reported to the lead.

## Answered questions

Answer 174 (23 November 2026) settled the three questions sent with the first ten: own icons for every unique focus tree with the library only for genuinely general focuses; four event pictures per request with a precise, gated crop; ZIN's own medals.

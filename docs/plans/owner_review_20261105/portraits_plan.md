# Portraits: regeneration plan (owner review of 5 November 2026)

Status: lead working record for the Portraits lane of `docs/plans/owner_review_20261105/README.md`. No image was generated for this plan: the image route is paused account-wide, so every regeneration below waits for it. Nothing here is accepted as final art.

## 1. What is fixed in code

- Crop (`tools/content/lib/portrait_frame.mjs`, used by `tools/content/modules/art.mjs` for pool cells, legacy generic portraits and named portraits). A figure is found in its painted cell by a foreground mask measured against each row's backdrop. The frame is sized by the head, not the figure, and the window always lies inside the painted source. No pixel is synthesised: there is no padding, edge extension, blur or feathering.
- Vanilla measurement, the installed `gfx/leaders/*/*.dds` (1,017 files). 198 portraits at 156 x 210 were measured by the mask: crown or hair top to the frame top has a median of 0.024 (upper quartile 0.038). A 40-portrait contact sheet with guide lines at 10 %, 38 % and the crown was read by eye: headroom 0.02 to 0.06, eyes 0.36 to 0.42 of the frame height (median about 0.38), crown to chin about 0.55, and the bust fills the frame width. The `cv2` build in this environment has no Haar cascades, so no detector-based eye line was possible; the eye line is a visual reading.
- Frame used (owner rule, 5 November 2026): close framing on the face. The face (cheek to cheek) takes 0.36 of the frame width, estimated from the figure width by 0.40 (an estimate: this environment has no face detector, so the ratio is checked by eye on the contact sheet). The window's top sits 0.07 of the frame height above the crown, so the whole head stays inside, with air above; the eye line lands at about 0.35 to 0.40 on the samples. The sides and the bottom fall where the painted backdrop ends (a non-black quadrant of the 2x2 grid sheet, inset 12 px from the gutters). Where the source cannot hold the frame (crown at the painted edge, face outside 0.30 to 0.42 of the width), the sample is reported `regen` and goes on the list. No pixel is invented: no padding, edge extension, blur or feathering.
- Named full-figure scenes (zin_lorien, zin_bastian, zin_luisa) still show the body: the face-width estimate fails on a full-length figure, so they stay on the redraw list in section 4 and are flagged REGEN.
- Contact sheet: `<scratchpad>/portrait_crop_ab.png` (31 subjects, before on the left, after on the right, REGEN marks the sources that need regeneration). Sample result: 18 of 31 flagged. The flagged crops are the best inside-source frames; they keep the crown inside the source but have less than 0.02 headroom, because the generator painted the crown at or above the cell edge.
- Owner drawings (`tools/content/data/world/owner_drawings.json`, proposals for owner review) and the drawing check (`tools/content/checks/portrait_drawings.mjs`). The check is wired into `tools/content/checks/assets.mjs`. A pool sheet informed by an owner drawing that serves a country other than the drawing's owner is an error `PORTRAIT_DRAWING_REACH`. The 59 such sheets are accepted only through `docs/design/validation/asset_baseline.json`, each with a reason that names this file, so the build stays green while the list stays explicit.
- Anatomy rejection list (`tools/content/data/world/portrait_anatomy.json`). Each non-human people has its features and the human or other reads it must not have. The clause "not a human face with recoloured skin" is required in every generation prompt for a non-human people. The check `PORTRAIT_ANATOMY_CLAUSE` reports the sheets whose prompts lack it: 85 sheets, as warnings (not baselined, so they stay visible until regeneration). Generation is paused, so the list is applied at review: the portrait creator runs `checks/portrait_drawings.mjs` on every new prompt before its generation, and a prompt that fails the clause does not run.

## 2. Owner drawings, proposed owners (for owner review)

Owners are the realm where the drawn figure is canonical. The full ledger with reasons is in `tools/content/data/world/owner_drawings.json`. Each entry is a proposal.

| Drawing family | Drawings (IMG_20261023_ suffix) | Proposed owner |
| --- | --- | --- |
| Orcs, cards 19 and 20 | 113815, 113829 | GOL (Goldoroth) |
| Elves, card 1 | 112750 | MAG (Magical Forest) |
| Sun elves, cards 49 and 50 | 115434, 115459 | LIG (Lands of Light) |
| Goblins, cards 35 and 36 | 114920, 114932 | BRR (Burrikkrit) |
| Hobgoblins, cards 28 and 29 | 114625, 114636 | GLI (Glimkit); BRR already holds the goblin cards |
| Dwarves, cards 43 and 44 | 115127, 115139 | KUN (Kunhrim) |
| Demons, cards 47, 48 and 5 | 115403, 115416, 113042 | NET (Nether) |
| Tree people and ents, cards 39 and 40 | 115024, 115040 | ANR (Aenor Forest); the Coniferon card is the tree-people drawing |
| Ogres, cards 21 and 22 | 114228, 114246 | DAK (The Darks) |
| Small folk, owner approval | 114713_1, 114743 | DOB (Dobbum) |
| Yeti, cards 23, 54 and 55 | 114259, 115711, 115738 | YEI (Yeti Lands) |
| Spirits, cards 56 and 60 | 115826, 120010 | PUV (Puvulan) |
| Gnomes, cards 37 and 38 | 114948, 115007 | OLO (Olodor) |
| Dwarf goblins, cards 41 and 42 | 115056, 115110 | MUS (Mustnom) |
| Trolls, cards 13, 58 and 59 | 113634, 115945, 115955 | TRO (Troll Forest) |

Of the 30 drawings that reach a pool sheet, 23 reach two or more countries by provenance and pool data. The README cites 21; the difference needs the owner's count. Drawings reaching one country already need no change.

## 3. Men

- Men are 364 of 629 pool members on 92 sheets. No owner drawing is cited by any of them, and they share one prompt skeleton.
- The spec names card 27 (IMG_20261023_114512, a human) as the men's owner reference. No provenance record cites it, so it has never been used. The regeneration of the men's sheets uses it, with the owner's approval, and the men's sheets are per-cell varied (age, build, face, scar and head angle per cell, see `hoi4-character-art-direction` section 5).

## 4. Named portraits to redraw

- zin_velkhar: the current look is superseded by K81. Redraw as a faceless cloak of ash-black smoke with cinders, molten-orange eyes and a black-bone wand with a glowing tip.
- zin_bastian: the grey pointed hat, staff and beard read as Tolkien's Gandalf. The owner forbids echoes of other works. Redraw without the grey pointed hat, the staff and the Gandalf silhouette.
- zin_luisa: a hooded archer in the image of the retired Kingdom Rush character. K76 renamed her and K78 forbids resemblance. Redraw without the hood and bow pose.
- Every gpt-6-astra design row. The provenance query `model == "gpt-6-astra"` returns 13 portrait records (legacy per-people sheets and the named set); the owner's count of 63 design-reference generations includes non-portrait design rows. Each such row is replaced with gpt-6-luna (owner rule: luna only).
- Named crops that are full-figure scenes (zin_lorien, zin_bastian, zin_luisa) crop to head and shoulders like the rest once redrawn; their current crops are flagged REGEN on the contact sheet.

## 5. Regeneration list

One row per sheet informed by an owner drawing that serves a country other than the drawing's owner. The owning country is the drawing's proposed owner in section 2. Members are the pool portraits on the sheet; countries served is the number of countries that use the sheet today.

Generation waits for the image route. Each sheet is regenerated per country (or with a per-cell owner drawing assigned by the ledger) and the baseline entry is removed when the new sheet is accepted.

| Sheet (art/source/portraits/) | People | Owner drawing(s) | Owning country | Countries served | Members |
| --- | --- | --- | --- | --- | --- |
| v2/v2_demons_001.png | demons | 115403 115416 113042 | NET | 4 | 4 |
| v2/v2_demons_002.png | demons | 115403 115416 113042 | NET | 4 | 4 |
| v3/v3_demons_001.png | demons | 115403 115416 113042 | NET | 3 | 1 |
| v4/v4_demons_001.png | demons | 115403 115416 113042 | NET | 4 | 4 |
| v4/v4_demons_002.png | demons | 115403 115416 113042 | NET | 1 | 3 |
| v2/v2_dwarves_001.png | dwarves | 115127 115139 | KUN | 2 | 4 |
| v2/v2_dwarves_002.png | dwarves | 115127 115139 | KUN | 3 | 4 |
| v2/v2_dwarves_003.png | dwarves | 115127 115139 | KUN | 2 | 2 |
| v3/v3_dwarves_001.png | dwarves | 115127 115139 | KUN | 2 | 1 |
| v4/v4_dwarves_001.png | dwarves | 115127 115139 | KUN | 1 | 4 |
| v4/v4_dwarves_003.png | dwarves | 115127 115139 | KUN | 2 | 3 |
| v2/v2_elves_001.png | elves | 112750 | MAG | 2 | 4 |
| v2/v2_elves_002.png | elves | 112750 | MAG | 3 | 4 |
| v2/v2_elves_003.png | elves | 112750 | MAG | 2 | 4 |
| v2/v2_elves_004.png | elves | 112750 | MAG | 2 | 4 |
| v2/v2_elves_005.png | elves | 112750 | MAG | 3 | 4 |
| v2/v2_elves_006.png | elves | 112750 | MAG | 3 | 3 |
| v4/v4_elves_003.png | elves | 112750 | MAG | 1 | 4 |
| v4/v4_elves_004.png | elves | 112750 | MAG | 2 | 4 |
| v4/v4_elves_005.png | elves | 112750 | MAG | 2 | 4 |
| v4/v4_elves_006.png | elves | 112750 | MAG | 2 | 4 |
| v4/v4_elves_007.png | elves | 112750 | MAG | 1 | 4 |
| v4/v4_elves_008.png | elves | 112750 | MAG | 1 | 4 |
| v4/v4_elves_009.png | elves | 112750 | MAG | 3 | 4 |
| v4/v4_elves_010.png | elves | 112750 | MAG | 1 | 4 |
| v4/v4_elves_011.png | elves | 112750 | MAG | 1 | 1 |
| v2/v2_ents_001.png | ents | 115024 115040 | ANR | 1 | 1 |
| v4/v4_ents_001.png | ents | 115024 115040 | ANR | 1 | 3 |
| v2/v2_goblins_001.png | goblins | 114920 114932 | BRR | 3 | 4 |
| v2/v2_goblins_002.png | goblins | 114920 114932 | BRR | 2 | 4 |
| v2/v2_goblins_003.png | goblins | 114920 114932 | BRR | 1 | 1 |
| v4/v4_goblins_001.png | goblins | 114920 114932 | BRR | 1 | 4 |
| v4/v4_goblins_002.png | goblins | 114920 114932 | BRR | 2 | 4 |
| v4/v4_goblins_003.png | goblins | 114920 114932 | BRR | 1 | 1 |
| v2/v2_hobgoblins_001.png | hobgoblins | 114625 114636 | GLI | 3 | 3 |
| v4/v4_hobgoblins_001.png | hobgoblins | 114625 114636 | GLI | 2 | 3 |
| v2/v2_ogres_001.png | ogres | 114228 114246 | DAK | 2 | 3 |
| v2/v2_orcs_001.png | orcs | 113815 113829 | GOL | 7 | 4 |
| v2/v2_orcs_002.png | orcs | 113815 113829 | GOL | 6 | 4 |
| v2/v2_orcs_003.png | orcs | 113815 113829 | GOL | 9 | 4 |
| v2/v2_orcs_004.png | orcs | 113815 113829 | GOL | 4 | 4 |
| v2/v2_orcs_005.png | orcs | 113815 113829 | GOL | 2 | 4 |
| v2/v2_orcs_006.png | orcs | 113815 113829 | GOL | 2 | 4 |
| v3/v3_orcs_001.png | orcs | 113815 113829 | GOL | 6 | 1 |
| v4/v4_orcs_001.png | orcs | 113815 113829 | GOL | 1 | 4 |
| v4/v4_orcs_002.png | orcs | 113815 113829 | GOL | 3 | 4 |
| v4/v4_orcs_003.png | orcs | 113815 113829 | GOL | 4 | 4 |
| v4/v4_orcs_004.png | orcs | 113815 113829 | GOL | 2 | 1 |
| v2/v2_small_folk_001.png | small_folk | 114713_1 114743 | DOB | 2 | 3 |
| v3/v3_small_folk_001.png | small_folk | 114713_1 114743 | DOB | 2 | 1 |
| v4/v4_small_folk_001.png | small_folk | 114713_1 114743 | DOB | 2 | 3 |
| v2/v2_sun_elves_001.png | sun_elves | 115434 115459 | LIG | 2 | 4 |
| v2/v2_sun_elves_002.png | sun_elves | 115434 115459 | LIG | 5 | 4 |
| v2/v2_sun_elves_003.png | sun_elves | 115434 115459 | LIG | 4 | 3 |
| v3/v3_sun_elves_001.png | sun_elves | 115434 115459 | LIG | 4 | 1 |
| v4/v4_sun_elves_001.png | sun_elves | 115434 115459 | LIG | 3 | 4 |
| v2/v2_yeti_001.png | yeti | 114259 115711 115738 | YEI | 2 | 4 |
| v4/v4_yeti_001.png | yeti | 114259 115711 115738 | YEI | 1 | 4 |
| v4/v4_yeti_002.png | yeti | 114259 115711 115738 | YEI | 2 | 4 |


Totals: SHEETS 59 MEMBERS 194 PER {"demons":5,"dwarves":6,"elves":15,"ents":2,"goblins":6,"hobgoblins":2,"ogres":1,"orcs":11,"small_folk":3,"sun_elves":5,"yeti":3}

# Portraits: regeneration plan (owner review of 5 November 2026)

Status: lead working record for the Portraits lane of `docs/plans/owner_review_20261105/README.md`. The redraws run from 6 November 2026 through the `hoi4_imagegen` MCP (family `leader_portrait`, provider `chatgpt_login`, model `gpt-6-luna`); sections 4 and 5 record each portrait's state and evidence. Nothing here is owner-accepted art.

## 1. What is fixed in code

- Crop (`tools/content/lib/portrait_frame.mjs`, used by `tools/content/modules/art.mjs` for pool cells, legacy generic portraits and named portraits). A figure is found in its painted cell by a foreground mask measured against each row's backdrop. The frame is sized by the head, not the figure, and the window always lies inside the painted source. No pixel is synthesised: there is no padding, edge extension, blur or feathering.
- Vanilla measurement, the installed `gfx/leaders/*/*.dds` (1,017 files). 198 portraits at 156 x 210 were measured by the mask: crown or hair top to the frame top has a median of 0.024 (upper quartile 0.038). A 40-portrait contact sheet with guide lines at 10 %, 38 % and the crown was read by eye: headroom 0.02 to 0.06, eyes 0.36 to 0.42 of the frame height (median about 0.38), crown to chin about 0.55, and the bust fills the frame width. The `cv2` build in this environment has no Haar cascades, so no detector-based eye line was possible; the eye line is a visual reading.
- Frame used (owner rule, 5 November 2026): close framing on the face. The face (cheek to cheek) takes 0.36 of the frame width, estimated from the figure width by 0.40 (an estimate: this environment has no face detector, so the ratio is checked by eye on the contact sheet). The window's top sits 0.07 of the frame height above the crown, so the whole head stays inside, with air above; the eye line lands at about 0.35 to 0.40 on the samples. The sides and the bottom fall where the painted backdrop ends (a non-black quadrant of the 2x2 grid sheet, inset 12 px from the gutters). Where the source cannot hold the frame (crown at the painted edge, face outside 0.30 to 0.42 of the width), the sample is reported `regen` and goes on the list. No pixel is invented: no padding, edge extension, blur or feathering.
- Named full-figure scenes (zin_lorien, zin_bastian, zin_luisa) showed the body because the face-width estimate fails on a full-length figure; they are redrawn as head-and-shoulders portraits (section 4).
- Contact sheet: `<scratchpad>/portrait_crop_ab.png` (31 subjects, before on the left, after on the right, REGEN marks the sources that need regeneration). Sample result: 18 of 31 flagged. The flagged crops are the best inside-source frames; they keep the crown inside the source but have less than 0.02 headroom, because the generator painted the crown at or above the cell edge.
- Owner drawings (`tools/content/data/world/owner_drawings.json`, proposals for owner review) and the drawing check (`tools/content/checks/portrait_drawings.mjs`). The check is wired into `tools/content/checks/assets.mjs`. A pool sheet informed by an owner drawing that serves a country other than the drawing's owner is an error `PORTRAIT_DRAWING_REACH`. The 59 such sheets are accepted only through `docs/design/validation/asset_baseline.json`, each with a reason that names this file, so the build stays green while the list stays explicit.
- Anatomy rejection list (`tools/content/data/world/portrait_anatomy.json`). Each non-human people has its features and the human or other reads it must not have. The clause "not a human face with recoloured skin" is required in every generation prompt for a non-human people. The check `PORTRAIT_ANATOMY_CLAUSE` reports the sheets whose prompts lack it: 85 sheets, as warnings (not baselined, so they stay visible until regeneration). Generation is paused, so the list is applied at review: the portrait creator runs `checks/portrait_drawings.mjs` on every new prompt before its generation, and a prompt that fails the clause does not run.
- Redraws (from 6 November 2026). Every portrait is redrawn as one close head-and-shoulders picture through the `hoi4_imagegen` MCP (family `leader_portrait`, provider `chatgpt_login`, model `gpt-6-luna`), one request at a time, instead of 2 x 2 sheets, which collapsed into one face (`hoi4-character-art-direction` section 5). The pictures are composed at the 156 x 210 aspect, so `framePortrait` keeps nearly the whole picture and no crop cuts the head. `framePortrait` clamps the window origin at zero: a window as large as the picture could land at -1 and stop the build.
- Redraw tools. `tools/content/art/portrait-redraw-jobs.mjs` writes `portrait_jobs.json`, one brief per pool portrait (629) and per legacy people portrait (40): the people's anatomy and the clause first, then the member's own row of the pool's variety matrix (age, build, face, nose, skin by region, beard, mark, expression, head angle, light, dress), the culture's look with the owner's overrides (small folk farm life, southern and chart islanders without tattoos, Zilin pilgrims never in the image of a real religious figure), the scale cue and the frame, plus vanilla style anchors fixed per region. `hoi4_portrait_creator` workers run tranches of 15 (`portrait_tranches.json`, brief `portrait_worker.md`) and write receipts in `portrait_receipts/`; `tools/content/art/portrait-redraw-apply.mjs` wires them into `data/world/portrait_pools.json` (single picture, cell null) and writes the generation and review lines, with the brief the MCP actually sent, to the build's provenance file (`$ZIN_ART/jobs/provenance.jsonl`, which the build stages over `art/source/provenance.jsonl`) and to the tracked copy. `tools/content/art/portrait-redraw-sheet.mjs` frames each picture as the builder does beside vanilla leader portraits and prints the measured headroom, face share and eye line.
- Legacy people portraits (`GFX_zin_portrait_<people>_<sex>_<n>`, the gpt-6-astra sheets) are redrawn as singles under `art/source/portraits/v5/legacy/`, which `modules/art.mjs` prefers to the old sheet; the asset source rule (`data/assets/families.json`, `portrait_generic`) traces each shipped legacy portrait to its single, and the sheets' baseline rows are retired. The approved yeti picture is tracked as `art/source/portraits/v5/references/yeti_look.png` (the same bytes as its 3D input), so yeti records cite a source inside `art/source/`. The realm portrait database (`portraits/zin_portraits.txt`) lists each realm's own culture pool instead of the four shared people portraits (`modules/portraits.mjs`).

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
- Card 27 is not used in the redraws: it may inform only one country (owner rule of 5 November 2026) and the owner has not chosen which. The men's portraits are varied per member instead, with skin and features by region and style anchors chosen for the region (the shelf's random pick gave Leren men East Asian features in tranche T01). First attempts of men under fifty came out smooth and handsome, so their briefs name plain features outright; marks are ones that read at game size (scars, burns, missing teeth), since moles and ear notches vanish at 156 x 210.

## 4. Named portraits

Redrawn 6 November 2026 as close head-and-shoulders portraits (`art/source/portraits/v5/named/`, briefs in `portrait_named.json`). The frame column is the builder's measurement (headroom, face share, eye line); the vanilla bands are headroom 0.02 to 0.06 and eye line 0.36 to 0.42.

| Portrait | Owner finding | Redraw | Frame |
| --- | --- | --- | --- |
| zin_volgan | superseded by K81 | faceless cloak of ash-black smoke with cinders, molten-orange eyes, black-bone wand with a glowing tip; dark ember backdrop | 0.069, 0.360, 0.384 |
| zin_bastian | grey pointed hat, staff and beard read as Gandalf | lean shaved-headed scholar, high star-chart collar, brass ring instrument; no hat, staff or long beard | 0.047, 0.397, 0.394 |
| zin_luisa | hooded archer in the image of the retired Kingdom Rush character (K76, K78) | weathered ranger with a braid and a quilted gambeson; no hood, no bow pose | 0.027, 0.374, 0.354 |
| zin_aurevan (Afrit) | reads as a real-world religious figure (sweep 2) | ageless clean-shaven man in a black and crimson court collar, ringed hand, a red crack at the temple; no white robe, long hair, beard or halo | 0.025, 0.385, 0.362 |
| zin_lorien | full seated figure | same design as `lorien_v3_b` (sent as the subject reference), framed head and shoulders | 0.052, 0.393, 0.395 |

- Every gpt-6-astra design row. The provenance query `model == "gpt-6-astra"` returns 13 portrait records (legacy per-people sheets and the named set); the owner's count of 63 design-reference generations includes non-portrait design rows. Each such row is replaced with gpt-6-luna (owner rule: luna only). The named rows are replaced above; the legacy per-people sheets are redrawn as singles (section 1).

## 5. Regeneration list

One row per sheet informed by an owner drawing that serves a country other than the drawing's owner. The owning country is the drawing's proposed owner in section 2. Members are the pool portraits on the sheet; countries served is the number of countries that use the sheet today.

Every member is redrawn as its own picture (section 1). An owner drawing is sent as a subject reference only to a pool whose characters all belong to the drawing's owner; every other pool of that people gets the written anatomy only. The drawings are copied into the ignored `docs/reference/originals/owner-drawings/`. A sheet's baseline entry is removed once no pool member reads it any more.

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

State on 9 November 2026: T01 to T22 are accepted and wired in `portrait_pools.json`; the table is wired but the shipped textures follow the next applied build, and no redrawn portrait has been seen in the Linux game yet (the window of 9 November stopped at the stale-source refusal of `zin-live.sh sync` and a build blocked by other lanes' flag errors). Left to do: T23 to T45 of `portrait_tranches.json` (about 340 existing-pool portraits, mostly men; run them as tranches of 15 under `portrait_worker.md`, then wire with `portrait-redraw-apply.mjs`), a batched build, apply and Linux capture of country selection, politics, advisor and commander screens, and the portrait wiring of the additions through `portrait_additions.json` once the courts exist. Every accepted picture is a raw source PNG under `art/source/portraits/v5/`; the build frames and converts it.

Progress by tranche (`portrait_tranches.json`, all 669 jobs ordered: the look-alike great realms first, then the other featured realms, then non-human pools, then the remaining men). Tree crowns ran into the top edge and gained collars in T03; tree briefs since then ask for bark only, with the crown and branch tips inside the frame.

| Tranche | Pools | State | Receipt |
| --- | --- | --- | --- |
| T01 | Lerendor (11), Coldor (4) | 15 of 15 accepted and wired; headroom 0.029 to 0.070, face 0.36 to 0.41, eye line 0.344 to 0.411 | `portrait_receipts/T01.json` |
| T02 | Coldor (7), Noris (8) | 15 of 15 accepted and wired (the session stopped twice; idempotency keys kept every paid result); headroom 0.036 to 0.074, eye line 0.351 to 0.423 | `portrait_receipts/T02.json` |
| T03 | Noris (3), Buldor (7), the Aenor Forest woman, Coniferons 1 to 4 | 15 of 15 accepted and wired; headroom 0.037 to 0.089, face 0.36 to 0.40, eye line 0.359 to 0.431. Three Coniferon generations carried an extra sentence keeping the crown below the top edge; provenance records the brief actually sent (read from the MCP plan) | `portrait_receipts/T03.json` |
| T04 | Coniferons 5 and 6, Magical Forest elves (11), Gala court 1 and 2 | 15 of 15 accepted and wired; headroom 0.027 to 0.065 except elf 6 (0.014) and elf 7 (0.019), both whole-headed; face 0.36 to 0.40, eye line 0.344 to 0.395. Elves came out handsome and drifted toward women on first attempts; elf briefs since then name a plain feature and the sex outright, vary hair more, and give the Gala court golden ageless faces in robes | `portrait_receipts/T04.json` |
| T05 | Gala court 3 to 9, Volgan's grave hosts (goblin, ogre, orc, spirit, the dead 1 to 4) | 15 of 15 accepted and wired; headroom 0.021 to 0.090, face 0.36 to 0.40, eye line 0.355 to 0.439 (the ogre lowest). Goblin and orc first attempts drifted to human faces; goblinoid briefs since then lead with their plain features, goblins carry a scale cue, the ogre's doorway cue is whole, and the headroom is measured from the highest point of hair, crown, helm or plume | `portrait_receipts/T05.json` |
| T06 | the dead 5 and 6, Lake Aenorans (12), the Mirolon woman | 15 of 15 accepted; wired in `portrait_pools.json` (`7784c734`), not yet seen in game; headroom 0.037 to 0.082, face 0.36 to 0.40, eye line 0.35 to 0.43. The dead 6 wears a four-petal rosette brooch and a vestment-like stole, too near a cross under K26: redrawn in T07 (mail coif, green hood with gold grave-cloth, no ornament), and every brief since then forbids crosses, cross-shaped ornaments and church vestments | `portrait_receipts/T06.json` |
| T07 | Mirolon wardens (11), Goldoroth volcano clans (goblin 1, orcs 1, 2 and 10) | 15 of 15 accepted; wired in `portrait_pools.json` (`7784c734`), not yet seen in game; headroom 0.035 to 0.071, face 0.36 to 0.40, eye line 0.36 to 0.42 | `portrait_receipts/T07.json` |
| T08 | Goldoroth volcano-clan orcs 3 to 9, Zilin pilgrims of Worshipdom (8) | 15 of 15 accepted; wired in `portrait_pools.json` (`7784c734`), not yet seen in game; headroom 0.033 to 0.070, face 0.36 to 0.40, eye line 0.355 to 0.407; no pilgrim reads as clergy. The variety rows dressed some pilgrims in armour against the culture's plain robes; cultures with an owner override no longer get a dress row, and every man's brief names a plain feature | `portrait_receipts/T08.json` |
| T09 | cairn giants (7), Burrikkrit goblins (6) and hobgoblin, the God Forest Keeper as a forest spirit | 15 accepted. The first giants read as stone-skinned bearded men (the culture line "moss-bearded") and the first hobgoblin as a man with tusks; those 8 were redrawn from briefs that forbid the beard and lead with the giant's boulder head and the hobgoblin's skull, underbite and snout, with a scale figure on the giant's shoulder. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T09.json` |
| T10 | Dobbum and Tirion small folk (7), Ghaahu yeti (7), hill giant 1 | 15 of 15 accepted (small folk 1 on its second redo, after a backend refusal stopped the first run); headroom 0.034 to 0.142, eye line 0.35 to 0.49. Owner review flags: the small folk still read as small men with pointed ears rather than the broad flat face of the cards, and the yeti's chin fur hangs like a beard; small folk briefs lead with their own face and yeti briefs keep the chin fur short. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T10.json` |
| T11 | hill giants 2 to 5, Hirolon hill elves (7), Olodor gnomes 1 to 4 | 15 of 15 accepted; headroom 0.025 to 0.097, face 0.36 to 0.43, eye line 0.35 to 0.43. Elf 6's long silver hair is flagged as near a film elf; elf briefs since then avoid long silver hair and leaf pins, and gnome caps stay well below the top edge. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T11.json` |
| T12 | Olodor gnomes 5 to 7, the ice-clan dwarf, ice giants (7), the iron-clan goblin woman, iron-clan ogres 1 and 2, orc 1 | 15 of 15 accepted; headroom 0.030 to 0.097, face 0.36 to 0.40, eye line 0.35 to 0.42. First ice giants came out brown or orange plated rock: ice giants are now frost-grey stone in their briefs. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T12.json` |
| T13 | iron-clan orcs 2 to 10, Kilinti walking trees (4), Burrikkrit goblins 1 and 2 | 15 accepted; the two Burrikkrit goblins read as old men with pointed ears and were redrawn from briefs that add a wide mouth of sharp teeth and warty green skin. The generator added grey beards to orcs: orc and ogre briefs now ask for bare hide. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T13.json` |
| T14 | Burrikkrit goblins 3 and 4 and hobgoblins (3), Dunelaeth elves (the woman and 6 men), lake elves 1 to 3 | 15 of 15 accepted; the Burrikkrit pool serves its own realm but the owner's hobgoblin drawings belong to Glimkit, so its hobgoblins carry the written anatomy only. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T14.json` |
| T15 | lake elves 4 to 7, legacy demons, elves and walking trees (11 of 12) | 15 of 15 accepted; headroom 0.019 to 0.151 across T14 and T15 (lake elf 1 redrawn from 0.019), face 0.36 to 0.40, eye line 0.355 to 0.497. Long blond elf hair read as a film elf: elf hair choices are now cropped or bound. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T15.json` |
| T16 | legacy walking tree, giants, men, orcs, sun elves (14 of 15) | 14 accepted; legacy_men_male_1 was held because many court and council characters wear it at once, and was then drawn as a plain, unremarkable official (15 of 15). Headroom 0.033 to 0.068. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T16.json` |
| T17 | legacy sun elves, the dead, trolls, yeti, the mycid | 15 of 15 accepted, legacy_yeti_female_1 after three failed attempts without a female read, drawn with braided fur at the temples; female non-humans now carry a braided hair or fur cue, the dead no clerical hood or stole, trolls their shoulders as the largest mass, mycids no human nose or lips. Headroom 0.039 to 0.123. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T17.json` |
| T18 | Nether Houses demons (5, with the owner's demon drawings: the pool serves Nether only), netherborn demons (7) and orc, North Delver dwarves 1 and 2 | 15 of 15 accepted; headroom 0.04 to 0.16, eye line 0.35 to 0.50. Embroidered robe bands read as church vestments: every brief since then forbids embroidered bands or panels. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T18.json` |
| T19 | North Delver dwarves 3 to 7, pass-warden elves (7), the quay-folk elf woman, rift-coast elves 1 and 2 | 15 of 15 accepted; headroom 0.035 to 0.10, face 0.36 to 0.40, eye line 0.35 to 0.45; long hair with a grey cloak read as a film elf-lord and was redrawn twice. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T19.json` |
| T20 | Existing pools, fifteen portraits (`portrait_tranches.json`) | 15 of 15 accepted. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T20.json` |
| T21 | Existing pools, fifteen portraits | 15 of 15 accepted. wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T21.json` |
| T22 | Existing pools, fifteen portraits | 15 of 15 accepted. The isles and light sun elf sets share one face type (pointed ears, long pale hair). wired in `portrait_pools.json` (`7784c734`), not yet seen in game | `portrait_receipts/T22.json` |

Roster additions (wave W3, `portrait_tranches_additions.json`, 247 jobs: a ruler for each of the 139 additions and three pool portraits for each new people). Pictures sit under `art/source/portraits/v5/additions/<people>/` and are listed in `tools/content/data/world/portrait_additions.json` (written by `tools/content/art/portrait-additions-table.mjs`: sprite, file, look line, sex and age of each picture). `modules/portraits.mjs` merges a ruler picture as the named portrait of `<TAG>_zin_ruler` once its realm is in `realms`, and a pool picture as a shared picture worn by the characters its `characters` list names.

| Tranche | State | Receipt |
| --- | --- | --- |
| A01 to A07 | 114 of 114 accepted | `portrait_receipts/A01.json` to `A07.json` |
| A08 to A10 | 45 of 45 accepted after a redraw of 15 (near-identical siblings of one people, human-looking Taxum and bog witches, a failed chalgwyn spirit); siblings of a people now cycle their leading axes and non-human rulers keep stern expressions | `portrait_receipts/A08.json` to `A10.json` |
| A11, A12 | 30 of 30 accepted; headroom 0.025 to 0.07 | `portrait_receipts/A11.json`, `A12.json` |
| A13 to A17 | 61 of 61 accepted | `portrait_receipts/A13.json` to `A17.json` |
| Look fixes | 26 pictures redrawn (the `look_fix` list of `portrait_tranches_additions.json`: ulvkarn, kaar, gektor, groonar, iselwen, koldrok, nuurlen, rudthel, zhavesh, nyelith_3, ulazek, one yeti and one venkir ruler) after the anatomy and axes of those peoples were rewritten; 31 generations, sex and the ruler age kept | the receipt that holds each id |
| B01 to B04 | 49 extra pool pictures accepted, plus the redraw of the TRW and DSK rulers; 204 wearers in `portrait_pools.json` (`7973aee9`) | `portrait_receipts/B01.json` to `B04.json` |
| B05 | The sixth picture for six peoples (koldrok, meqqar, ulvkarn, iselwen, ulazek, selaar), accepted (`c2f68dc4`) | `portrait_receipts/B05.json` |
| Older-peoples wearers | 155 court characters of the older peoples wear pool pictures (`42226334`); 50 were held for pictures of their own to clear PORTRAIT_DRAWING_REACH (`041cf70d`) | `portrait_pools.json` |
| C01 to C04 | 22 pool pictures accepted (river kings, spring-warren goblins, devil-bound, Gektor household, Sun Rim March demons); held court characters wear them (`bcb007f8`) | `portrait_receipts/C01.json` to `C04.json` |
| C05 | 32 emblem pictures accepted (trolls, yeti, gnomes, dwarves, dwarf goblins, hobgoblins), one picture for several characters, exempt from the drawing-reach check (`bcb007f8`) | `portrait_receipts/C05.json` |

# K103: peoples drawn as themselves

Owner verdict of 9 November 2026 (K103, `docs/specs/INTEGRATION_DECISIONS.md`): the non-human portraits read as humans with another skin. The route stays `hoi4_imagegen` on the ChatGPT plan (gpt-6-luna, K74), in a ZIN portrait style instead of the vanilla human portrait look, for every non-human people.

## 1. Audit

The inventory is `tools/content/art/portrait-k103-inventory.mjs` (pools, emblems, named figures, addition rulers and addition pools: 996 pictures, 609 of them of non-human peoples). Each people was judged on a contact sheet at 1.5 times the 156 x 210 game size. A verdict of redraw means the picture reads as a man with another skin, a man with a hat or ears, or sits in a legacy four-up sheet that crops a vanilla-style human framing.

| People | Pictures | Verdict | Redraw |
| --- | --- | --- | --- |
| orcs | 40 | Green-skinned men with tusks, human ears, braids and human clothes | 40 |
| hobgoblins | 8 | Smaller orcs in helmets | 8 |
| yeti | 23 | The 7 height-clan pictures are apes with a human beard; the 14 clans pictures are legacy four-up sheets; 2 additions are good | 21 |
| trolls | 15 | 7 legacy four-up sheets in a man-like frame; the 6 additions and 2 rulers read as trolls | 7 |
| goblins | 24 | Wrinkled old men with big ears and big noses; human eyes, mouths and skulls | 24 |
| gnomes | 15 | Old men in a red cap with elf ears and a beard | 15 |
| small folk | 7 | Men with pointed ears and a straw hat | 7 |
| elves | 64 | Men with pointed ears and a circlet | 64 |
| sun elves | 18 | Men with pointed ears and a gold collar; 4 are legacy four-up sheets | 18 |
| dwarves | 33 | Bearded men, 8 of them legacy four-up sheets | 33 |
| demons | 23 | Skull-faced, horned and winged: they read as demons; the 4 Veshazel court pictures are legacy four-up sheets | 4 |
| dwarf-goblins and "dwarf" | 14 | Green goblin heads on a bust; not yet judged one by one | 14 (to confirm) |
| ulvkarn | 10 | Wolf head on a man's neck in half the pictures | 5 (to confirm) |
| giants (cairn, hill, ice) | 19 | Stone heads, scale cue, nothing human | 0 |
| the dead | 6 | Skulls | 0 |
| ents, tree people | 10 | Not judged yet: sample two each first | to check |
| creature kinds of K94 (about 270 pictures) | animal heads, glass, spiders, chitin, stone | read as themselves in the spot check of two pictures per kind | 0 to 10 |
| men (387), arcanists, rulers of men | humans | out of scope | 0 |

About 250 pictures are redrawn if every verdict above holds. Of the four-up sheets: they are legacy sources cropped by cell, so a redraw also gives them a single-picture source.

## 2. Why the results humanise

Checked on the stored plans (`.hoi4-imagegen/plans/plan-0e1ec61918b285af.json`, and a dry run of the same brief):

1. Our own requests sent four vanilla HOI4 leader portraits (men in suits and uniforms) as `style_anchor` references. The prompt then tells the model "Match their form, framing, materials and palette" and "the style anchor images were chosen for this image". That is the strongest push: the generator copies the human face, the lighting and the studio backdrop.
2. When no references are given, the tool picks four vanilla portraits itself (tier 2 of the style sources), adds a style paragraph measured on them ("black, white and dark grey, moderate detail") and says "the vanilla form described under Requirements applies only where they do not show one".
3. The family's own text says "Create one Hearts of Iron IV leader portrait", asks for the painterly style of HOI4 portraits, a vanilla studio backdrop in pale cream-grey, period-appropriate clothing and an invented person.
4. The 156 x 210 crop is meant to follow a detected face; our own framing script does not use it, so this is not a cause.

No code change is needed. The MCP has style packs (`.hoi4-imagegen/packs/<name>/pack.toml`): a pack's form rules replace the vanilla form rules, its look line goes into the style and its negatives replace the family's. The pack `zin_peoples` is saved. With it, and with caller references that are ZIN's own non-human pictures (`style_mode` replace, the default), no vanilla portrait reaches the provider. What still comes from the family and cannot be changed by a pack is the first line "Create one Hearts of Iron IV leader portrait". If the samples still drift human, the tools worker could drop that line for a pack that asks for it.

Result on a first orc with the pack and two ZIN anchors (giants and the dead): a real orc skull, brow shelf, flat flared nose, underbite with tusks and a ragged ear, on a dark umber backdrop. The earlier orcs are men.

## 3. ZIN portrait style (pack `zin_peoples`)

Owner decision of 9 November 2026 after round 4: the grounded painted finish of the repaints is ZIN's portrait style for every portrait and creature, including those with no owner drawing (men, elves, dwarves, myth beings, the original beings of K106, named figures). One finish, one light, one backdrop:

- A grounded oil painting with visible brushwork and one sculpted light from the side, muted earthy colour, lifelike rough texture; serious and gritty, never goofy, cartoonish, comic, polished or heroic.
- One backdrop for every portrait: a plain, smooth, softly lit warm taupe-umber, about RGB 180 163 140 at the top and darker (about 120 105 88) toward the lower sides, no objects. It is the backdrop the round 4 repaints came out with (measured at their top corners: 146 to 202 on red, 128 to 180 on green); the vanilla cream studio backdrop and black backdrops are not used.
- Framing: head and shoulders, the whole head and every ear, horn or crest inside the frame, about 7 percent of empty background above it, the head about half the picture height, the eyes at about 38 percent. `portrait-redraw-sheet.mjs` measures headroom, face share and eye line as the builder frames the picture; a picture with `regen: true` or a headroom below 0.02 is reframed before it is shown.
- Pictures with a card or drawing are repaints of that drawing (the method below). Pictures without one are drawn with the pack `zin_peoples` and a round 4 repaint as `style_anchor`, so that the finish matches. Each brief states the people's anatomy first (`portrait_anatomy.json`, `portrait_kinds.json`) and ends with the clause "not a human face with recoloured skin".

The pack is `.hoi4-imagegen/packs/zin_peoples/pack.toml`. A pack applies to `hoi4_image_portrait` only: an edit (`hoi4_image_edit`) takes none, so each edit instruction repeats the finish, the framing and the backdrop lines. The tool's own wrapper says "plain smooth pale cream-grey studio backdrop" in its revised prompt unless the instruction names the backdrop colours, which is why the backdrop colours are written into every instruction.

## 3a. Method for a people with a card (owner decision of 9 November 2026)

Text descriptions, even of the card's features, produced Warcraft orcs, stone golems and goofy goblins (rounds 1 to 3, rejected). The route that the owner approved (round 4): repaint the owner's drawing itself.

1. Crop the drawing (`docs/reference/originals/owner-drawings/`) to a head-and-shoulders window of the portrait aspect with headroom, into `docs/reference/originals/k103_bases/` (private, ignored).
2. `hoi4_image_process` with `import` (family `leader_portrait`, style pack none) and a manual `portrait_crop` of the whole image: face detection fails on drawings. The tool stores a full-size candidate.
3. `hoi4_image_edit` on that candidate: a faithful repaint of the exact figure, adding and removing nothing, face, skull, proportions, features, expression and gear kept, serious and grounded, with the framing and backdrop lines. Variations (other individuals of the same people) are edits of the drawing candidate, not of an earlier repaint, with a changed age, scars, hair and gear.
4. Check by eye beside the drawing, then at 156 x 210 with `portrait-redraw-sheet.mjs`.
5. The card's text is never used as a design instruction.

## 3b. Rules after rounds 2 and 3 (owner, 9 November 2026)

- One reference, one portrait: each owner drawing becomes exactly one portrait, its faithful repaint. Every other portrait of that people is a new individual, never derived from that drawing's face.
- Species form from anchors, individual from words: a new individual is generated with all of that people's accepted repaints (and, for orcs, the card-20 sketch heads) as `subject_anchor`. The anchors set what the creature is; the words set only age, skull proportion within the species, scars, hair, gear, expression, pose and angle. Descriptions in words alone drifted to a human face (round 3: a human nose, human eyes with whites and irises, human lips and skin, a man's skull with tusks, goblins as lean elves).
- Review sheets never carry vanilla portraits; the framing check with vanilla stays internal.
- Fewer and right over many and wrong: only candidates that pass the gate below reach review.

Rejection gate, applied at full size to every candidate (a rejected candidate is regenerated at most twice, then dropped):

| People | Reject if |
| --- | --- |
| Orcs | a nose with a bridge, tip or nostril wings (the drawn nose is a flat dark triangular cavity with two holes); eyes with white sclera and a coloured iris (the drawn eyes are small round yellow eyes with dark pupils in deep sockets); human lips over the teeth (jagged, uneven, cruel teeth show); smooth human skin (the hide is rough, grey-green, mottled, scarred); round human ears (the ears are pointed, with gold rings); a smooth high forehead (a heavy brow ridge over sunken sockets, gaunt cheeks) |
| Goblins | a human nose; human eyes with white sclera and iris; human lips; a child's or an elf's face; smooth human skin (the hide is rough mottled olive); round ears (two short pointed ear points); chubby baby cheeks or saucer eyes. Kept: stocky build, spiky hair, clawed hands, a hard adult face |
| Hobgoblins | a human nose (the nose is thick and flat); human eyes (yellow with dark pupils); human lips (ragged jagged teeth and tusk-like lower teeth show); smooth skin; round ears (small pointed ears with gold rings); a man's face under a helmet |
| Trolls | any ears; any hair or fur; a human nose (two nostril smudges only); human eyes (big round wide-set yellow eyes with dark pupils); human lips (a wide dark slit mouth with two short yellow tusks pushing up from the lower lip); smooth skin (rough charcoal-violet rock-textured hide); a man's face in a stone helmet |

Any two pictures of one people that could be brothers (same skull, hide shade and pose) count as one: the second is rejected.

## 4. Samples and tranches

1. Sample sheet: 2 or 3 pictures for orcs, yeti, trolls, goblins, hobgoblins, gnomes and elves, sent to the lead for the owner. No tranche starts before the owner has seen it.
2. Tranches, most visible peoples first: orcs, yeti, trolls, goblins and hobgoblins, then gnomes, small folk and dwarves, then elves and sun elves, then the few demon, wolf-clan and goblin-kin pictures. Provenance is held until a window, as for the earlier tranches. The interface lane shares the luna quota, so batches are paced.

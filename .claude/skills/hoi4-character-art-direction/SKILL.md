---
name: hoi4-character-art-direction
description: Use whenever Hearts of Iron IV portraits, character art, creature art, event art with figures, unit models, or pools of generated faces are planned, prompted, reviewed, or accepted, so that peoples, species and individuals look distinct instead of generic human reskins.
---

# HOI4 character art direction

This skill is the design and review layer above image generation and model production. It does not replace `hoi4-portrait-production`, `hoi4-feature-assets`, or `hoi4-3d-model-pipeline`; it supplies the anatomy, variety, reference, and acceptance rules they must satisfy. Peoples, realms, canon, ratios, and palettes belong in the project spec, never in this skill.

## 1. Read the project spec first

Before any prompt, read the project's canon and art spec and write down, per people or species: the owner-stated demographic ratios (for example the share of women among rulers, commanders, and advisors), the setting's regional skin tones and features, and any hard per-people prohibitions. Record these in the project spec or the work manifest. If a rule is missing, ask the owner instead of using the generator's default face.

## 2. Anatomy sheet for every non-human people

No prompt for a non-human people may be written before its anatomy sheet exists. The sheet fixes: skull and face structure, jaw and teeth, nose, ears, eyes, skin or surface (bark, hide, scales, stone, rot, fur), body proportions, posture, hands, scale relative to an adult man, and a short list of what must NOT look human. Use `references/variety-matrix.md` for the sheet template.

Build the skull first: name at least eight traits no human has (jaw hinge and length, tooth size against the skull, nasal pits instead of a nose bridge, eye size and set, brow shelf, cranium shape, neck line, ear form), take references from animal skulls, animals and creature sculpture rather than human faces, and keep human expressions (smiles, winks, frowns) and human-framing clothes off the bust unless the culture needs them. A people is never made by widening, lengthening, greening or tusking a human head. Before any picture goes on a page, cover its ears, horns, tusks and colour: if what is left reads as a human face, redraw it. Show the owner a field only after two or three such studies have passed this test.

Typical failures to reject by name:

- orcs and goblins with handsome human faces and green skin
- trolls at human size, or as large muscular men
- tree folk as men with bark makeup
- yeti or beast folk as bearded men
- undead as pale living people
- demons as red-skinned muscular men
- dwarves, small folk, and halfling-like folk as scaled-down humans with identical facial proportions
- any non-human face whose bone structure, eyes, and nose are the human default under a recoloured skin

Prompt rule: state the inhuman features first, then explicitly forbid "a human face with recoloured skin". Short species descriptors alone ("an orc") are not prompts.

Bone first. A sheet that adds tusks, ears or colour to a human head plan still yields a human face: human eye spacing, brow, nose bridge, lips, cheeks, smiles and frowns survive any added feature. Write the skull and body plan before any prompt, with at least eight concrete traits no human has (muzzle length, where the jaw hinges, tooth size and crowding, nasal slits or pits instead of a bridge, eye set and size, cheek and brow bone, cranium shape, how the neck meets the head). Peoples that are often confused differ in skull plan, not only in size and colour. Feed non-human references (animal skulls and bodies, fungi, creature sculpture), never a human face. No human expressions, and no shirt, hat or hood framing a human bust unless the culture needs it. Cover test for every picture: cover the ears, tusks and colour; if what remains reads as a human face, redraw. Show two or three studies per people before drawing a field.

Short and broad peoples (dwarves, gnomes, dwarf goblins, small folk) carry the highest risk of reading as a man, because a thick beard and a helm on a human-proportioned head pass for a bearded man at full size. Their anatomy row therefore states proportions, not only features: head width and how low it sits on the neck, neck length, shoulder width against the head, brow, nose, beard and hands. It also carries a 1x check, the question "would this read as a man at 156x210?", with the failures named. A picture is judged at 156x210 against that question before any full-size review, and a picture that fails is redrawn with the proportions moved to the front of the prompt.

Reference rule: never send vanilla or other human portraits as style anchors for a non-human people, and do not let the tool choose its own: the generator copies the human face, lighting and backdrop of whatever style anchors it gets. Use an image-generation style pack whose form rules replace the human portrait form, and give it non-human style anchors from the project (accepted creature pictures, creature design drawings). Check the dry-run prompt and its reference list for human anchors and for a human-portrait opening line before the first generation.

When the owner has drawn the people, do not describe the drawing in words: repaint it. Crop the drawing to a portrait window, import it as a candidate and run the provider's edit mode on that candidate with an instruction to repaint exactly this figure, add nothing, remove nothing, keep its face, skull, proportions and gear, in the project's painted finish and framing. That repaint is the drawing's only portrait; other individuals follow section 5. Describing a drawing's features in a text prompt lets the generator invent its own creature (a pig snout, a rock golem, a goofy face). Fix one finish, one light and one backdrop for every portrait of the project and name the backdrop colours in every instruction, because a provider's wrapper otherwise picks its own.

## 3. Scale must be visible

A portrait frame has no ruler. Huge beings need composition cues inside the frame: the face filling the frame with tiny people, birds, trees, or buildings for scale; a low vantage point looking up; atmospheric haze; or a held object that reads as building-sized. Small beings need the opposite cue, such as a hand or tool that reads as normal-sized beside them. Reject a large or small being whose size cannot be read without the caption.

## 4. Owner reference art is the primary design

When the owner has drawn a people or figure, that drawing is the primary design reference and is passed to the generator as an image reference. Keep its design features and look; change only finish and quality to the project's painted style. Record which reference file fed which output.

Which creature a drawing shows comes from the drawing's own text and the owner's word, never from resemblance. When the owner says a drawing shows a different creature, move it to that creature's entry and remove it from the wrong one in every record (spec, anatomy data, prompts, jobs), rather than only changing colours on the old entry. Quote the drawing's look lines in every brief, and check each output against them, line by line, before it is shown. Image models pull non-human faces toward apes and toward familiar game creatures (a green-skinned man with tusks), so name those failures in the brief's must-not-look line. The faithful route is to repaint the drawing itself (an image edit with the drawing as the base), not to describe it. Even a repaint smooths the face toward a man (a human nose appears, cruel teeth soften), so write a face checklist from the drawing (nose, teeth, mouth, brow, eyes, ears), require each item in the edit, compare at full size, and restore any drifted feature with a face-only edit.

Internet images may be studied for anatomy and creature design, with their URLs recorded. Only public-domain or suitably licensed images may be passed to a generator as references, unless the owner has explicitly asked for internet references for the project. Then give every portrait its own set of several references, never shared with another portrait, record each URL against the portrait it fed, keep the downloaded images out of version control, and make each portrait a new individual that recreates no named character or single still. Never use another game's or mod's art as a reference or as source material.

Never give one people's or species' picture to another as an anchor, not even for finish or style only: the generator copies its face, and trolls anchored on an accepted orc came out as orcs.

## 5. Variety inside a pool and across a roster

Before generating a pool, write a variety matrix (see `references/variety-matrix.md`) covering age spread from young to elderly, build, face shape, nose, brow, scars and blemishes, missing teeth, hair and beard, expression, gaze, wear, jewellery, lighting, and per-culture dress. No two members of a pool may share more than a stated number of axes (default: three of the individual axes). Faces must not look perfect or model-like: asymmetry, weathering, wrinkles, bad teeth, sunburn, pockmarks, and broken noses where they fit the person.

A multi-portrait sheet tends to collapse into one face: the generator repeats the same age, features, scar, hair and head angle across cells, and drifts toward young faces and toward the other sex. Give every cell its own explicit description (age with its signs such as grey hair, wrinkles or baldness; face shape; nose; build; beard or its absence; a scar or blemish worded differently and placed elsewhere; expression; head angle; lighting) and state the sex with visible cues in every cell. Review the first sheet of each pool before running the rest; if a sheet still shows one face, drop to two portraits per image or one.

A page of look options for a people that has no approved look yet is a field of distinct designs, not one design varied. Before drawing, list each option's skull shape, nose, jaw and teeth, ears, skin, build and posture, and make most options differ from every other in at least four of them; drop the traits the owner refused (for example a pig snout or tusks on a human head) from most of the field rather than varying around them. Before showing the page, look at it as a whole: if the options read as one face with different hair, hats or skin tones, redraw the field.

The same collapse happens across separate requests: one accepted portrait or model sent as the subject anchor of every option pulls every face into it, whatever the briefs say. Anchor at most one option on it, give every other option its own references and a written face-structure line, and judge the field as a whole page at full size.

A style anchor also carries its costume. Pools redrawn culture by culture with one culture's accepted portrait as the anchor come back in that culture's dress (reef pearl-traders in a northern clan's fur cloak and bone toggles). Take each culture's dress, ornaments, objects and backdrop from that culture's own description. Anchor on that culture's own accepted portrait, or on one from a similar climate, and say in the brief that the anchor sets the painting only, not the costume. Compare a new culture's page with the previous culture's: no two cultures may share a costume.

One reference drawing yields one portrait: its faithful repaint. Every other member of the pool is a new individual designed from the people's anatomy and the variety matrix. Never derive it from that drawing's face or use the repaint as its base or face reference; a repaint may anchor only the finish (painting, light, backdrop). Variants spun off one reference all read as the same person.

Demographics follow the setting, not the generator's defaults. Apply the ratios and per-people constraints from step 1, and write each per-people prohibition into every prompt of that people.

Rulers of one culture or realm family (sister clans count as one family) are compared as a pair at 156x210; rulers of different cultures are not failed for a shared item type, which is only a flag for the eye. Two of them on one sheet must differ in face shape, colouring, headwear, metal or material of their regalia, and setting, and a set of rulers of one people must differ in age as well. Each ruler's regalia and held objects are also listed by item type (a key, a chain, a pendant, a weapon, a circlet, a torc, a badge, a mantle clasp), with its pose and framing; two rulers of one culture or realm family fail the sheet if they share any item type, or the same pose or framing, however their colours differ. A near-twin fails the sheet even when each picture passes alone: one bareheaded and one helmed, one in cold light and one in forge light, one grey and one copper-brown, one seated and one standing, both with a key on a chain. A redraw is compared with its refused version at 1x, to see that the change the owner asked for is visible, not with its sibling.

### Rank and regalia for rulers

A portrait of a realm's ruler shows the rank its culture gives such a ruler, in that culture's own regalia: a crown, circlet or helm of rank, fine worked armour or robes, jewels, a badge or chain of office, and the people's own ornament (beard rings for dwarves, feathers and jet for the Nuril, glass for a craft folk).
A clear ruler of a settled people (a king, a hold-lord, a chief with a seat) looks majestic and decorated; ragged or ordinary dress is used only where the culture itself justifies it, and the brief states that reason in one line.
Wild creature realms are exempt and stay undecorated; a spirit with no seat carries only its own mark, and a dead ruler is judged by its own culture.
A brief for a settled ruler with no regalia line, or with plain dress and no stated reason, is refused before generation.

## 6. Named figures keep the approved design

When the owner approved a design reference for a named figure, cut the final portrait from that approved image or generate it with that image as the reference. The face must be the same face. Compare the final and the approved design side by side before acceptance.

When canon changes a detail of a figure whose pictures are already accepted (an object held, a colour, a crown), edit each accepted picture lightly with the original as the base, changing only that detail. Do not regenerate the pictures: fresh generations drift toward a cleaner, more cartoonish look and lose the composition and finish the owner accepted.

### Figures in scenes

Scene pictures (events, reports, loading screens) are where peoples fall back into generic humans. In a crowd the model gives a demon a handsome human face with small horns and an elf a smooth film-star face with pointed ears, and makes men alike, young and costume-drama clean. Send one accepted portrait of each people present as a subject anchor, quote that people's look lines in the brief, and check every figure in each panel against the portrait at full size before the panel passes. A people with no accepted portrait gets one before it appears in scenes. Men are weathered and marked by their own culture, never generic handsome court folk.

## 7. Crop and finish gate

For a non-human subject, draw the whole figure at full resolution and cut the portrait from it; do not generate a head-and-shoulders bust. Portraits of humans may be drawn directly as portraits. A full figure keeps the anatomy honest (a bust prompt drifts toward a human face), and an accepted full-body look becomes portraits by cropping the accepted image itself rather than by redrawing it. Crop from the full-resolution original, never from a review page.

**The measured crop standard.** Every whole-figure portrait follows one rule, so a set reads as one family. A rule that frames the head's outline (top of the horns to the chin, ear to ear) gives a small face to a horned head and a large one to a bare head, so the set looks inconsistent. Work in fractions of the crop's height H; the crop is 26:35 (156x210).

1. Measure four landmarks on the full-resolution figure; never estimate them.
   - The eye line: the mean height of the two pupils.
   - The eye centre: the point midway between the pupils.
   - The chin: the lowest point of the jaw, with any beard excluded.
   - The head top: the highest point that belongs to the head, whether skull, hair, hood, helm, crown, horns or ears.

   Take them from a face detector's landmarks only when an overlay drawn on the figure shows each mark on the right feature. Otherwise read them off a copy of the picture with a labelled grid, and record them for that figure.
2. The eye line sits at 0.33 H below the top edge.
3. The head top sits at 0.05 H below the top edge. Rules 2 and 3 set the scale: H = (eye line − head top) / 0.28, in the picture's pixels.
4. The face (eye line to chin) must come to between 0.16 H and 0.22 H.
   - If tall horns or a crown would make it smaller than 0.16 H, set it to 0.16 H and let the tips run off the top edge.
   - If a low head would make it larger than 0.22 H, set it to 0.22 H and keep the eye line where it is, with more air above.
5. The eye centre sits at 0.50 of the crop's width.
6. At the bottom edge the shoulders or body span at least 0.85 of the crop's width. Narrower means the crop is too far out: check rule 4.
7. If the crop would run past the picture's edge, shift it inward by the least amount and record that the rule was bent for that figure.

Face detectors built for people fail on non-human faces. They take a horn, a hat brim, an ear or a fold for the face, and they miss heads with glowing eyes or no face. So every crop gets the overlay check, and a measured landmark replaces any detection that lands off the feature. The tools are `docs/plans/people_looks/crop.py` (the standard), `crop_sheet.py grid` (gridded copies to read the landmarks off), `crop_sheet.py overlay` (the landmarks and the box drawn on each figure) and `crop_sheet.py crops` (the contact sheet); measured landmarks go in `docs/plans/people_looks/landmarks.json`. Lay all crops of a set out on one contact sheet at 156x210 and 65x67, with a copy that draws the eye line. The eye lines must form one straight row across the sheet.

Review at the real game sizes: leader and commander portraits 156x210, small advisor cards 65x67 (confirm against `hoi4-feature-assets` for other roles). Reject on any of these, however small:

- head or a defining feature (horns, crown, ears, tusks, antlers) cut off unintentionally
- face off the vanilla eye line for that portrait family
- anything important lost at an edge
- text, frame, border, watermark, or a second figure
- the generator's stock expression or lighting repeated across the pool
- a beauty or influencer read (below)

**Beauty shot.** A cinematic portrait of an elf, a fair spirit, an angel or any beautiful people must still read as a person of that world, not as a model with makeup. These cause the beauty read; each one fails the portrait:

- the same golden-hour beauty glow on every face
- retouched, poreless skin
- eyes that look lined and lips that look tinted; contoured cheeks and jaw
- salon hair with sheen, every strand in place
- the chin-up three-quarter model pose with a faint smile at the camera
- a young, symmetric, pretty human face with the species' ears or markings added on top

Remedies, written into the prompt and checked in the output: unmade skin with texture, weather, lines and marks of age and work; gravity and attention over charm, with eyes on something in the world; the people's own bone structure from the anatomy sheet, not a human beauty face; worn, real clothes with use on them; the light of the place where the figure stands; a matte, painterly finish without glamour gloss.

Do not overcorrect into haggard: for ageless or fair peoples, "unmade" means natural skin texture and gravity, not age, gauntness, sallow skin or misery, and a remedy that turns them into tired old humans with the species' ears fails as surely as the beauty shot.

To review, lay the whole set out at game size and ask of each face whether it reads as a beauty or influencer shot, and whether it reads as haggard or aged when the people is ageless. Send every face that does back for regeneration before anyone else sees the set.

## 8. Prompt skeleton

Order matters. Write each prompt in this order and keep one line per block:

1. Inhuman anatomy first: the sheet's features, plus "not a human face with recoloured skin" for non-humans.
2. Individual variety axes from the pool's matrix row: age, build, face shape, nose, brow, scars, teeth, hair, expression, gaze, wear.
3. Culture dress and jewellery, with the per-people prohibitions.
4. Scale cue for very large or small beings.
5. Style and frame: the project's painted style, the target frame, eye line, plain background, and no text, border, or second figure.

For a reference-fed generation, add one line naming the reference and what to keep (design features) and what to change (finish only).

## 9. Review checklist

Fill one row per pool member and one per named figure; a single failed item blocks acceptance.

- Anatomy sheet exists and the face matches it; no human face under a recoloured skin.
- Every owner ruling on the subject is one checklist item (kings with rank and regalia, dwarves at 156x210, distinct from the sibling at 160, no pin or badge on the figure at 161) and each item passes; a redraw keeps every earlier ruling and changes only what the newest one criticises.
- Scale reads inside the frame.
- Owner reference used where one exists; the reference-to-output record is written.
- Matrix row is distinct from every other pool member; the contact sheet at game size shows no two members that look like the same person or the same generator face.
- Short or broad peoples: the anatomy row's proportions and 1x check are satisfied at 156x210, and every same-people pair on the sheet differs in the axes listed in section 5.
- Faces are imperfect and individual; no model-like symmetry across the pool.
- No face of the set, seen together at game size, reads as a beauty or influencer shot (step 7).
- Demographics, skin tones, and per-people prohibitions match the project spec.
- Named figure matches the approved design side by side.
- Rank and regalia: a settled ruler shows its culture's rank and regalia; plain or ragged dress only with a stated culture reason; wild creature realms stay undecorated.
- Crop and finish gate (step 7) passes at 156x210 and, where used, 65x67.
- Provenance recorded: prompt, references, source URLs, licence status, and seed or generation identifier, in the project's provenance file.

Rejection reasons use the names above: human reskin, handsome orc, human-size troll, bark makeup, bearded yeti, living-pale undead, red muscular demon, scaled-down human, no scale cue, reference ignored, same face, too perfect, beauty shot, wrong demographic, wrong face for named figure, cropped feature, text or second figure, plain ruler without a culture reason, bearded man in a helm, near-twin sibling.

## 10. Handoffs

- Portraits: `hoi4_portrait_creator` applies this skill for every fictional or impossible portrait; the parent supplies the project spec rules from step 1.
- Event and feature art with figures: `hoi4_generated_feature_art` applies steps 2 to 8.
- Unit models: apply steps 2 to 4 to the model's source image before Meshy generation, via `hoi4-3d-model-pipeline`.
- Pool review is done on a contact sheet by someone other than the generator of that pool where an audit subagent is available.

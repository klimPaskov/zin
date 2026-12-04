# Portrait template for the Sunhot, the angels and the elven houses

Status: working template of the portrait round of 21 November 2026 (worker 1 for the ZIN lead), for the owner's review together with the candidates in this folder.
It answers the owner's brief of 21 November 2026, section 10 (`docs/specs/owner_brief_20261121.md`), and his answer 33 (`docs/specs/owner_answers_20261121.md`).
It applies K118, K129, K153 and K157 (`docs/specs/INTEGRATION_DECISIONS.md`) and the skill `hoi4-character-art-direction`.

## 1. What was wrong, and what this template changes

The audit of 21 November (`docs/plans/audit_20261121/portraits_flags.md`, systemic causes 1 to 5) found two prompts that asked for an empty ground.
The repository's portrait job templates (`tools/content/art/portrait-additions-jobs.mjs`, `portrait-oldpeople-jobs.mjs`, `portrait-redraw-jobs.mjs`) write "a clear band of plain background", and the image tool's own `leader_portrait` form adds a plain cream studio backdrop and sends base-game human portraits as style anchors.
This round does not use either.
It uses a style pack, `zin_sun_elves_cinematic` (`.hoi4-imagegen/packs/zin_sun_elves_cinematic/pack.toml`), whose form rules replace the tool's portrait form, together with `style_mode replace` and the caller's own anchors, so no base-game portrait and no plain-backdrop sentence reaches the model.
The dry-run prompt (plan `plan-8eb4873e5b46dc7e`) was read before the first paid call: it names a place and a light and contains no backdrop sentence.
The three shared job templates above are left unchanged, because other lanes generate from them; changing them is a separate step for the lead (see section 7).

### The second fault: made-up faces (owner answer 103)

The owner on the 42 candidates of the first round: "okay, but the elves look maybe like too perfect and modern. Like they look like some instagram influencers with makeup, not like actual elves."
Nothing of that round is installed, and the fault is in the method, not in single pictures, so it covers the Sunhot and the angels too.
The causes were in this template and its pack, `zin_sun_elves_cinematic`, which asked for exactly that look:

- the faces were ordered "smooth, unlined, no wrinkles, no lines", with "a faint light under the skin" and "large luminous eyes", which the model reads as retouched skin and make-up;
- the pack ordered dress "rich, clean and well made, never torn, dusty or travel-worn", so every robe looked new and pressed;
- the light was "luminous and serene" with "a rim of light on one side", and the style anchors were golden loading pictures, so every face got golden-hour beauty light;
- the briefs gave many faces "a faint smile" and a three-quarter turn with the chin up, the model's pose;
- nothing asked for real skin, unstyled hair or a plain or severe face, so every face came out young, symmetric and pretty.

The rule from now on, in the pack `zin_elves_unmade` (`.hoi4-imagegen/packs/zin_elves_unmade/pack.toml`) and in every brief: actual elves in the register of the Lord of the Rings films' elves (K118).
They have natural, unmade faces with real skin (pores, fine lines, weather, sun or cold on it), ageless in the bones but old in the eyes, with gravity and stillness instead of charm.
Their bone structure is long and strange, not human-pretty, and some faces are plain or severe.
Hair is natural and unstyled, some of it coarse or tangled; clothes are real fabric with wear and dust.
The light belongs to the place, never a beauty light; the paint is matte oil, never digitally smooth.
No make-up, eyeliner, tinted lips, contouring or groomed brows; no smile with a chin-up pose.
No golden loading pictures are sent as style anchors; only the private K118 subject references go.
Each people stays distinct: the Sunhot sun-worn, the Magical Forest elves silver-haired and wild, the hill elves rough, Nolorim cropped and weathered, the Nuril dark.
Sections 3 and 4 below keep the colouring and dress of each people, but their demands for smooth, unlined skin and clean, unworn cloth are withdrawn.

Before redrawing the 42, a field of eight approaches is drawn on the same three subjects (1 Salin, 23 the First Speaker, 33 Tavion), with the rejected picture beside each as "not this": `field_01_approaches_a_to_d.jpg` and `field_02_approaches_e_to_h.jpg` in this folder.
The approaches are A film still in natural light, B old master on a dark ground, C nineteenth-century realist, D strange elven bones, E weary and weathered, F rough oil sketch, G Northern panel portrait, and H ageless film elf with real skin.
Each brief opens and closes with its approach, because the pack's rules otherwise outweigh a treatment named only once at the end.
The field is narrower than the names: the pack's shared rules pull A, B, C, E, F, G and H close together, and B keeps its place in daylight rather than a dark ground; D, with its non-human bones and very long ears, is the one clearly apart.
The risk on the other side is a face that reads as an old human man with pointed ears; the review checks for that as well as for the beauty shot.
The field swung to the opposite fault: gaunt, sallow, sad, visibly middle-aged faces, old human men with ears added (E most of all, but A, B, C, F and G too).
The elves of the films are not haggard; they are ageless, grave, noble and healthy, with real unmade skin.

### The provisional pick: R, refined H with a light touch of D

The lead chose R while the owner sleeps; the owner still picks in the morning, and the set is redone in his choice if it differs.
It uses the pack `zin_elves_ageless` (`.hoi4-imagegen/packs/zin_elves_ageless/pack.toml`) and the `*_ageless` faces in `faces.json`:

- no visible age: no deep wrinkles, sagging, hollow cheeks or grey sallow skin, and no smoothing either; fine natural skin texture, with sun or weather where the people's life gives it;
- not human through the bones: a long face, high sharp cheekbones, a long straight nose, eyes set a little wider than a human's and older than the face, ears longer than a human's but never spiked like D's, which tips toward goblin;
- gravity and stillness, intelligent eyes on the world, no smile and no misery;
- healthy hair with real texture, neither salon-styled nor straw; clothes and light as in H;
- each people distinct as before; the Sunhot read as lords in a prime without age, not tired men.

The aging words of the unmade briefs (hollow cheeks, gaunt, tired, deep lines) were taken out of `brief_unmade` and `individual_unmade` before the set was drawn.
`field_03_refined_pick.jpg` sets R against both faults: the rejected round and the haggard swing (E).
The 42 wait for the owner's pick of an approach, to spare the shared weekly usage; they are then redrawn in it from `brief_unmade` and `individual_unmade`, Velaeth as a man (K54).
Before that stop, 15 of the Sunhot (numbers 2 to 16) had already been drawn in R; they are unreviewed, recorded in provenance, and kept untracked in `docs/assets/portraits_sun_elves/source_png/u_*.png` for use if the owner picks R.

### Owner answer 110: back to the first round, without its make-up, framed closer

The owner on the field and R: "they now look too old, and also, they are zoomed out a little too much. And when you do zoom, you zoom badly", and "the NOT THIS is honestly better than all the new ones you made".
Answer 103 had criticised only the make-up and the influencer gloss; the field and R changed the whole approach instead, and A to H and R are dropped.
The rule from now on: change only what the owner criticised.

The first round is the base again: its briefs, references, framing, youth, presence, beauty, setting and light.
The pack `zin_sun_elves_natural` (`.hoi4-imagegen/packs/zin_sun_elves_natural/pack.toml`) is the first round's `zin_sun_elves_cinematic` with two changes only: the face is unpainted (bare matte skin with its own texture; no make-up, eyeliner, tinted or glossy lips, contouring or groomed brows), and the light is the place's own, never a glossy beauty light.
In the briefs the same two changes are made and nothing else: "smooth" skin with "a faint light under it" becomes bare matte skin with its own texture, and a sentence forbids the make-up and the beauty light; the faces stay young, and no aging word is added.

Framing is closer through the face crop step, `.tools/portrait_crop/face_crop.py` (its README says how it copies the ComfyUI workflow's crop).
The sheets showed the whole picture squashed to 156x210, which put the face at about a fifth of the height; the image tool's own face crop cut crowns and hair.
`crop_01_old_against_new.jpg` sets both old crops against the new one, and `n110_01_first_round_without_makeup.jpg` shows the three test subjects (1 Salin, 23 the First Speaker, 33 Tavion): the first round, the new picture and the in-game crop of each.
The owner chose to redraw like the new three (answer 124): all 42 are drawn this way, and Salin v2, the First Speaker v1 and Tavion v1 stand.
The briefs are each picture's own first-round plan with the same two face edits as the three, and nothing else: skin described as "smooth" becomes bare, matte skin with its own texture, and the unpainted, no-beauty-light sentence is added; "smooth" for the shape of a face stays, and no aging word is added.
Two exceptions: Velaeth is a man (K54), and card 49 alone keeps the first round's "smooth, young skin", because without it every draw of the gaunt crouching figure read weathered (the lead's ruling).
Every pick is framed by the face crop step: the healer (9) at the step's zoom 0.80, because her braided hair and wreath sit high; Aelion (38) and card 49 (18) by a recorded manual re-frame of the step's box, because his wind-blown hair and her raised wings count as head and push the face off the band.
Card 49's re-frame cuts only the wing tips above the wreath, and its record says so.
Refused draws were redrawn, never forced; the picks, briefs, keys and crops are in `n124_record.json`, and the sheets are `n124_02` to `n124_05`.
The 15 Sunhot drawn earlier in R (`docs/assets/portraits_sun_elves/source_png/u_*.png`, numbers 2 to 16) are superseded and are not used for any pick; their provenance rows stay as a record.

## 2. Every portrait names a place and a light

Each brief has four parts, in this order: who the person is (rank, house, people), their colouring and hair, their dress from the house's own culture, and then **Setting** and **Light**.

- **Setting**: where this person stands in their own country, taken from the world bible (`docs/world/regions/lands_of_the_sun.md`, `magical_lands.md`, `middle_lands.md`): the noon-door of Eldoga, the silk-houses of Googavis, the terraces of Yeni Alang, the standing stones of Tor Luni, the Court-Boat of the Andos Water, the Fire-Hall of Kaeraleth, a pass tower of Nolorim.
- **Light**: a time of day and a source inside that place (noon sun with no shadows in Eldoga, dawn mist on the lake, a hearth on one side and snow light on the other, candles in the Archive, the lantern of a sea tower).
- The place is painted softer than the face and must read around and above the head, so that it survives the crop.

The pack forbids a plain, beige, cream or grey ground, an empty wall or a blank sky alone.

## 3. Face checklists per people

These are sent word for word in every brief of the people (`faces.json` in this folder).

**The Sunhot.** Of no visible age: smooth, unlined, warm golden-brown skin with a faint light under it; long high cheekbones, a long fine nose, wide-set almond eyes with a luminous amber or pale-gold iris, long arched brows, slender pointed ears of moderate length; a serene, untroubled, kind expression, the peace of a people who have never fought among themselves.
Forbidden: a present-day face, make-up, contouring, false lashes, plucked brows, lip gloss, a modern haircut, a lined or middle-aged look, dishevelled hair or travel-worn cloth (the audit's faults in the old pools).
What makes a face Sunhot rather than elven in general: the gold-brown skin with inner light, the gold or amber eyes, the calm of the expression, and dress of white, gold, saffron and silk in a land of sun.

**The elven houses.** The owner, in this chat on 21 November 2026, on the noble-elf concept test: "the magical lands elf on the right is too human imo, he should have more majestic eyebrows, bone structure, more powerful eyes, etc".
So every elf has: majestic long brows sweeping up and outward to the temples; sculpted angular bone structure (high sharp cheekbones, a clean jaw, a long refined nose, a narrow strong chin); large luminous eyes with a clear bright iris and a powerful gaze that holds the viewer; long slender pointed ears; smooth ageless skin, the age only in the eyes; the gravity of an ancient high-born lord or lady, never a fashion model's or film star's face; no modern haircut, fringe, stubble or grooming (K153, K157).
The owner, the same day, relayed by the lead: "and they should have silver hair as well. Elves of magical forest are silver haired."
So every elf of the Magical Forest has silver hair: the Listeners of the council, the Living Forest, Naelmora on the upper Elwen, Kaeraleth and the Ashgrove Houses of the burned northern wood (candidates 23 to 27 and 34); the raven-haired lord of the concept test is wrong for that people.
This overrides the world bible's "dark brown to black hair" for the council elves, which the bible lane should correct.
The other elven peoples keep their own colouring.
Each house keeps the colouring of the world bible's section 3.2 (`magical_lands.md`), so no two houses share a head: the Listeners pale olive with silver hair never cut; Kaeraleth the same with the gold thread across the brow and white and gold dress; Herrodon ruddy with copper to straw braids and bronze rings; Andos Enda very pale with silver-white hair and pale blue eyes; the Nuril with a living pallor, black veins and lightless black eyes; Nolorim bronze-brown with black hair cut at the nape; the Ashgrove Houses with the ash stripe under the eyes; the rift coast golden-brown with dark curling hair; Yavieth sun-dark with bleached hair and scars.

**The angels.** An immortal nearly twice a man's height (cards 49 and 50: three metres beside a man of 1.8): an ageless, unlined, perfectly still face, more sculpted than any elf's, the Sunhot's long pointed ears, eyes of pale gold light; remote, calm and other.
The owner's cards fix the look: long blond hair, a green wreath, a short green tunic or dress, bare arms and feet, wings of grey and dark-grey feathers with gold-tinged coverts.
The card's text says angels are immortal, live in the sky, most of all over Sunhot, are very peaceful, rarely come down to the ground, and that their weapons are their wings and their power; so no angel carries a weapon or wears armour.
Each card yields exactly one portrait, its repaint (K118); the other angels are new individuals from other references.
`Angels.md` in the vault says their faces are never seen clearly; one candidate (number 20) follows that, the others show the face as the accepted angel test did, and the owner chooses.

**No halo.** The audit's woman of the Sunhot wore a ray diadem that read as a saint's halo; every brief of this round forbids a halo, a disc of rays, a cross and church iconography.

## 4. Dress from the house's own culture

Dress is named in each brief from the bible: white and gold silk for the Lands of Light, white moth-silk for Elvana, crane feathers and red cords for Igara, sky-white linen and the still ribbon for Yeni Alang, stone-grey with the gold hem for Tor Luni, ash-grey island cloth and pearls for Hol, white sea-coats with the keel line for Soyano; felt, bark-cloth, seed and amber with no metal for the Listeners, sheepskin and bronze for Herrodon, lake-silk and river-pearl for Andos Enda, mourning wool and lead for the Nuril, mail and goat-hair for Nolorim, black wool with green seedlings for the Ashgrove Houses, saffron coats for Lunigala, black and quay-silver for Eldafaen, shed dragon scale for Yavieth.
The first pack forbade torn, dusty or travel-worn cloth; after answer 103 the cloth is worn and real (section 1).

## 5. Framing that survives the game's 156 by 210 crop

The pack asks for a head-and-shoulders picture with the head in the upper middle, the face about a third of the height, the eyes at about 38 percent from the top, the whole head with ears and crown inside the frame and background above it, and wings, crowns and held objects kept close to the head.
The tool generates at about 1080 by 1456; the game-size picture is cut by the face crop step (`.tools/portrait_crop/face_crop.py`, after answer 110), not by squashing the whole picture or by the image tool's own face crop.
Every candidate on the sheets is shown full and at 156 by 210, cut by the same rule (section 6), and read at that size before it is shown.

## 6. References (K118)

- **Style anchors**: the owner-kept loading pictures (K210), chosen per place: `load_19` and `load_20` (the white terraced city and the colonnade) for the Sunhot, `load_20` and `load_1` for the angels, `load_9` and `load_5` for the Listeners' forest, `load_8` and `load_54` for the hills and passes, `load_24` and `load_12` for lakes and coasts, `load_13` for the Nuril's night, `load_3` and `load_12` for the rift coast, `load_4` for halls and burned woods.
No base-game portrait and no other people's portrait is sent.
- **Internet references**: every portrait has its own set of two or three, never shared with another portrait, in the private, git-ignored folder `docs/reference/originals/k118_refs/sun_elves_r1/<candidate>/`, each with its URL, page, what it shows and its hash in that folder's `refs.json`; the set is claimed in `docs/reference/originals/k118_refs/claimed_sun_elves.txt` so later rounds do not reuse it.
For the elves, one is a still or design from the Lord of the Rings and Hobbit films or the series (from the earlier, unused elf research library), for dress, hair and bearing; the other is a painting, an artefact or a place.
For the Sunhot and the angels, the references are paintings, frescoes, mosaics and photographs of places from Wikimedia Commons (Persian gardens and iwans, Minoan frescoes, Balinese terraces, cranes, standing stones, angels of Burne-Jones, Melozzo da Forlì and Byzantine mosaics).
Every brief says that the references show dress, hair, ornament, light and place only, never the face to copy, and the pack makes every face an invented individual.
- **The owner's cards**: cards 49 and 50 are cropped (figure only, no writing) into the private `docs/reference/originals/angel_cards/` and sent only to their own repaint.

## 7. What a later step should do with this

- Apply the same change to the shared portrait job templates named in section 1 (replace the plain-background sentence with a Setting and a Light per portrait, and generate with a pack of this kind and `style_mode replace`).
The lead decides, because the other portrait lanes use those templates.
- Wiring the women's portraits (the lead's rule of 22 November 2026, after answer 124): K54 makes leaders men, with women about 1 in 100 and canon only.
The women's portraits (numbers 8 to 15 and their like: 27, 29, 31, the angel women and the other female candidates) are drawn as approved, but no generic pool for rulers, generals or advisors uses them.
They serve only characters the roster makes women by canon: the twelve women the owner kept, Khirara, Naamis's harbour-mothers, and the hill elves' queenship.
No new female pool is wired for them.

## 8. Installed and wired (22 November 2026, the lead's go-ahead after f6fe7fb13)

`tools/content/art/portrait-n124-apply.mjs` reads `n124_record.json` and `n124_wiring.json`, copies each accepted picture unchanged into `art/source/portraits/v5/`, and writes `tools/content/data/world/portrait_pools.json`.
With `--provenance` it adds a generation line and an acceptance line under each installed path.
The builder slices each face-crop box (`fit: exact`) to 156x210 and makes the DDS; nothing under `gfx/` is written by hand.
Nothing is built or applied: the lead applies with the next build.

**Wired: 21 rulers as named portraits** (`art/source/portraits/v5/named/<TAG>_zin_ruler_n124.png`): Salin (LIG), Elan (ELV), Ranin (IGA), Wenang (YEN), Tangin (TOR), Lovin (IHU), Yunga (SOY), the First Speaker Aeneth (MAG), Velithil (LVF), Periel (NMR), Lusithil (ELL), King Aeneth (HRR), Speaker Aeneth (ANE), Sornir (UNS), Tavion (NLR), Aenithil (VDN), Fenith (LCC), Heraer (LNW), Archivist Aeneth (ELD), Aelion (YAV) and Siriiel (NRV).
Each leaves its culture pool, or the held entry `k128_new_realms` that owed it a portrait.
Where a pool would then hold more portraits than characters, the member its ruler wore leaves the pool, as for King Smash (bebb4e1b3): `elves_hill_kingdom_elves_male_4`, `elves_lake_elves_male_4`, `elves_pass_wardens_male_1`, `elves_roost_keepers_male_1` and `sun_elves_sunhot_light_male_1`.
Their pictures stay in `art/source`.
**Wired: 1 pool member**: the navigator (17) joins `sunhot_isles.sun_elves.male` as member 8.
The culture documents (`docs/design/world/culture_coverage.json`, `culture_mappings.json`) are rewritten from the cultures module for the new pool sizes; they also take the troll pool's 7 to 6 from bebb4e1b3.

**Held for the joint apply (answer 96): 20, installed in `art/source/portraits/v5/held_n124/` and not wired** (reasons in `n124_wiring.json`):

- Velaeth (40): a man only in roster v2 (K54); `DNL_zin_ruler` is still a woman in the current build. At the joint apply he becomes the named portrait of `DNL_zin_ruler`.
- The Herrodon queen (29): roster v2 gives Herrodon to Queen Maelis, a canon woman. At the joint apply she becomes the named portrait of `HRR_zin_ruler`, and King Aeneth's (28) leaves it.
- The women's portraits 8 to 15, 27, 31, 41 and 42: no canon woman of their peoples exists in either roster (section 7).
- The scholar (16): the Lands of Light pool has four characters once Salin wears his own portrait, so it has no room for a fifth portrait.
- The five angels (18 to 22): no angel character or realm exists in either roster.

At the joint apply the named rulers keep their character ids, but roster v2 renames most of them (Salin is the Radiant Speaker Ilusen, Ranin the Crane-Dancer Lisen, and so on; `roster_v2_overlay.json`).
The pictures stay valid for the renamed rulers, and each `name` field in `portrait_pools.json` follows the new name.

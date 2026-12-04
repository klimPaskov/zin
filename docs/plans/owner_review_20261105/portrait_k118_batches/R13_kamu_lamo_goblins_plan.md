# R13: the two goblin pictures that release Kamu Lamo's hold (prepared, not yet drawn)

Kamu Lamo's seven characters (K79/K86) wait in the held entry `k79_kamu_lamo_goblins` of `tools/content/data/world/portrait_pools.json`. A realm needs one picture per character, and the pool `goblin_warrens.goblins.male` has six pictures and 24 characters. With two more pictures the pool has eight pictures and 31 characters: no realm exceeds eight characters, and a picture serves at most four.

## Pictures

| Asset | Pool member | Reference (live, lead-checked) |
| --- | --- | --- |
| `k118b13_goblins_goblin_warrens_male_7_g` | `GFX_zin_portrait_goblins_goblin_warrens_male_7`, file `gfx/leaders/zin/pools/goblins_goblin_warrens_male_7.dds` | `docs/reference/originals/k118_refs/goblins/goblins_goblin_warrens_male_7/goblins_goblin_warrens_male_7_a.png`: a bald, grim goblin in leather armour, a watermarked stock illustration |
| `k118b13_goblins_goblin_warrens_male_8_g` | `GFX_zin_portrait_goblins_goblin_warrens_male_8`, file `gfx/leaders/zin/pools/goblins_goblin_warrens_male_8.dds` | `.../goblins_goblin_warrens_male_8/goblins_goblin_warrens_male_8_a.png`: a dark-fantasy painting of a shaggy goblin seated with a staff on his back (the series of the six earlier dark-fantasy references) |

## Route

`hoi4_image_portrait`, family `leader_portrait`, `chatgpt_login`, `gpt-6-luna`, `style_pack` `zin_peoples_cinematic` (K129: the people's own place and film-like light instead of the plain taupe backdrop; the pack is `.hoi4-imagegen/packs/zin_peoples_cinematic/pack.toml`), `approve`, one variant, a unique key, `references` = the picture's own file as `subject_anchor` plus the single `style_anchor` `art/source/portraits/v5/named/zin_kusven.png` (finish and light only; its storm ground is a setting, not a plain backdrop; never an anchor with a plain taupe backdrop). One request in flight, `hoi4_image_status` first (the image route was signed out on 13 November).

## Briefs (the five parts, in order)

1. For both: "the same kind of creature as the reference picture: an adult goblin, grim, sickly grey-brown mottled lumpy hide, a narrow sharp creature face, the nose crushed almost flat with two slit nostrils, small close-set amber eyes with dark pupils and no white, thin dark lips over small bad teeth, long pointed ears".
2. Male 7, the individual: "a bald goblin of about 50 from the Kamu Lamo cliffs, a lumpy scarred bald skull with deep wrinkles, a scarred brow, a long thin jaw, one ear point torn, a leather jerkin with a riveted gorget and a mail collar worn on both shoulders, a rope strap, three-quarters right, grim and watchful. Take the reference's face and bearing, not its green skin, its human nose or its watermark."
   Male 8, the individual: "a younger, wiry goblin of about 30 with shaggy matted dark hair falling over the ears, a narrow angular face, hollow cheeks, wide-set long ear points, leather arm wraps and a ragged hide mantle over both shoulders, the end of a plain staff showing behind one shoulder, head turned three-quarters left, wary and sly. A clearly different individual from the reference and from every goblin of the accepted sets: not seated, not monochrome."
3. "Naturalistic and serious; a grounded oil painting in the mod's style, in colour, not a film still, not a photograph; nothing goofy, comic, cartoonish, polished or heroic; crude, asymmetric, weathered; not a child, not an elf, not a man, not green; do not give it a human nose, human eyes with whites and irises, human lips or smooth human skin; no stubble; a male-reading face; no watermark or text."
4. Framing: "A tall head-and-shoulders portrait. The crown of the head (or any hair, hood or helm on it) is only about 3 percent of the picture height below the top edge, but the whole head and both ears are inside the frame; the head from crown to chin fills about 55 percent of the picture height, the eyes at about 38 percent; the shoulders and chest run off the sides and the bottom; no weapon, hand or raised arm crosses the head."
5. "Not a recreation of any named character; a new individual. No text, no border, no second figure."

## Setting and light (K129)

Both briefs add the people's place and one or two motivated light sources, in place of any backdrop colour: male 7: a lamp-lit cliff warren, a carved rock passage behind the figure, soft and dark, lit by an oil lantern at the left that rim-lights the skull and the ear and leaves the face half in shadow, a cold blue glow at the passage mouth far behind. Male 8: a dim warren gallery with hanging roots and a single torch at the right behind the shoulder, a warm rim on the matted hair and the staff end, deep shadow elsewhere. The face stays large, lit and readable at 156 x 210; the setting stays soft and dark. Item 3 of the briefs loses its mention of a backdrop; item 4 keeps the framing.

The first cinematic sheet goes to the lead early (these two goblins, and a third picture from another people), before any whole batch.

## Gate

The goblin gate of R10 (no wide, round or comic face; no elf, man or vampire face; no human nose, eyes or lips; no stubble; no round ears; no bright green; no smooth caricature nose; no game or film-still look; no female-reading face; whole symmetric gear; not a brother of the accepted goblins).

## After the pictures pass

1. Frame them with `tools/content/art/portrait-k118-finalize.mjs` (a batch file `R13_goblins.json`), wire them: add the two members to `goblin_warrens.goblins.male` of `portrait_pools.json` (n 7 and 8, sprite and file as above, `cell: null`, size 8) and move the seven held characters into the pool with `tools/content/art/portrait-move-peoples.mjs` (it checks that no realm exceeds the pictures), dropping the held entry `k79_kamu_lamo_goblins`.
2. Append the provenance lines (generation, review and reference URLs; discarded generations with `accepted: false`) through `portrait-k103-apply.mjs --provenance`, and mirror the pictures and lines into the art working copy.
3. Send the lead the sheet with the references beside each picture before processing.

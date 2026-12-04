# Orc look research (owner answers 233 and 245)

The owner refused the K118-anchored orc field (answer 233: "they still look like wow orcs or just green apes") and the full-body orc page (answer 245: "please do research, don't just use only my reference, they still don't look correct, and please generate in portrait form").
This note records what the research found and how the portrait field uses it.

## Sources

- The owner's orc card and drawing: `docs/reference/originals/owner-drawings/IMG_20261023_113815.jpg` (card 19, the orc warrior) and `IMG_20261023_113829.jpg` (card 20, the ORC card). Private: reference input only, never copied, shown or committed.
- Film stills and make-up photographs of the orcs of the Lord of the Rings and Hobbit films and of The Rings of Power, under `docs/reference/originals/k118_refs/orc_research/` (ignored by git). Each folder's `refs.json` records the source URL, page and description of every file. The folders are `mordor_orcs`, `uruk_hai_isengard`, `gundabad_orcs`, `makeup_and_concept` (Weta Workshop make-up heads and the design-book pages) and `rings_of_power_orcs`. K118 allows internet references for portraits. Each portrait gets its own references, never shared with another portrait, and no single still or named character is recreated.
- Not used as anchors: the K118 orc portraits (tusked, refused in answer 233) and any other game's art.

## What makes the film orcs read as orcs

Card 20 says orcs are like a man and a pig together, 1.6 to 2.1 m tall, short-lived (40 to 65 years), of very many kinds, and some kinds cannot bear the sun. The film orcs match that: they are ruined men, not beasts.

- **Skull and brow.** A man's skull spoiled: a heavy, uneven, often lumpy brow; a low or bulging forehead; bumps, dents and old fractures; one side of the face often lower than the other.
- **Nose.** Flattened, broken or upturned, with open pig-like nostrils, but set in a face. Never a muzzle, a snout or an ape's face.
- **Skin.** The strongest marker. It looks diseased and abused: scarred, pocked, burned, blistered, flaking, stitched, with sores and blotches. It is mottled grey, ash, sallow yellow-grey, corpse-pale, or dark brown-grey and nearly black for the big breeds. Never smooth and never green.
- **Teeth and mouth.** Thin, torn or missing lips; crooked, broken, rotten and gapped teeth of uneven length, sometimes filed or a few long canines, but no big lower tusks.
- **Eyes.** Small and wet or bulging and bloodshot, yellow or pale, red-rimmed, sometimes one milky or lost. They are mismatched, with hate or cunning in them.
- **Ears.** Pointed, often torn, notched or ringed. Some are bat-like and swept back.
- **Hair.** Lank black strands, matted locks or thin wisps over a scabbed scalp. The big breeds wear long black manes.
- **Build.** Man-sized: hunched and gaunt for the small breeds, broad and upright for the Uruk-like ones. Never heroic bulk.
- **Gear.** Crude black iron, salvaged and mismatched plates, rusted mail, leather straps, rags and fur, and helms beaten from scrap.
- **Kinds.** The films set the kinds apart by skin, size and gear. Mordor orcs are small, hunched and varied. Uruk-hai are tall and dark-skinned, with lank black hair and uniform black iron. Gundabad orcs are huge and pale, with bolted-on armour. That is the model for Aoaz: each orc people its own kind inside one family.

## The orc peoples of Aoaz, as kinds

| People | Kind in the film family | Skin and marks | Gear and place |
| --- | --- | --- | --- |
| Iron Clans | Uruk-like soldiers, upright and broad | dark grey-brown to near-black, lank black hair | uniform black iron helms and mail, hold towns and forges |
| Volcano Clans | burnt, ash-painted fighters | seared ash-grey skin, burn scars, ash and red paint | blackened iron, obsidian, cliff-cities over lava |
| Sea Orcs | salt-wrecked raiders | sallow grey, sun-blistered, salt crust, a milky eye | rope, hooks, oiled leather, cliff harbours |
| Wild Holds | scruffy, small, hunched scavengers like the Mordor rank and file | mottled grey-tan, scabbed, wispy hair | fur, bone charms, scrap, burrows |
| Grave Hosts | orcs in the service of the dead | corpse-pale, sunken, flaking skin | rusted mail, grave cloth, pale-green grave-light |
| Netherborn | Nether-forged, the darkest kind | near-black hide with ember-red eyes and cracked burns | iron collar, black spiked iron |
| Veshazel court | a court of orcs | grey ruined face kept under oil and ornament | dark robes, gold rings and chains |

The portrait field (`briefs/orcs_portrait.json`) draws twelve cinematic head-and-shoulders portraits across these kinds, one per request, each with its own film references, and option 1 repaints the owner's orc card as a portrait.

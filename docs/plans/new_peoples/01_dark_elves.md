# The dark elves of Andos Enda (proposal for K124)

**Status: proposed, 13 November 2026.** Nothing here is canon or in the roster until the owner chooses. Established facts are marked with their decision; everything else is a proposal under the [[Canon Policy]].

**Established (K124):** dark elves live in Andos Enda's darker lands. They are elves corrupted by Zol's shadow, who traded the halls of Lao for his darkness, and their souls are barred from Lao. They hold a realm of their own beside the lake elves, who stayed pure.

**Established, and used below:** immortal souls, elves' among them, go to the halls of Lao, where sinned souls face the prisons and the test of an evil Old God (K119); immortal souls are far richer food than mortal ones, and Zol needs such food to keep from fading (K119, Zol page); Zol's ghosts and corrupted beings are heard in dark forests (K107); the lake elves' Water-Court and the Weir Compact go back to the Year of the Broken Weirs, 1A 476, when a loosed race drowned the children of the grove of Ilawen (adopted root, K68).

## 1. Names

All coined names come from the name generator's rules: realm and seat names from `gen.place`, compounds through the language's own junction, every one checked with `checkName` and against the world registry (no reserved or near-duplicate name). The probe is `name_probe.mjs` in this folder.

### Their own name for themselves

| Option | Gloss | Why |
|---|---|---|
| **Nuril** (recommended) | "dark water" (*nur* dark + *il* lake) | Short and quiet; they are still lake-born, and the name says what the lake became for them. |
| **Umbethir** | "the great grave" (*umbeth* grave + *-ir* great place) | They live as the keepers of their own held dead. |
| **Dulath** | "the deep country" (*dul* deep + *-ath* country) | Proud and plain; they call the fens deep, never dark. |
| **Mishil** | "mist-water" (*mish* mist + *il* lake) | The fens where they were sent are always in mist. |

### The name others use

| Option | Speech | Why |
|---|---|---|
| **the Unsent** (recommended) | Common, from the lake elves' own word | The lake elves shelter a stranger for one night and send him on at dawn (adopted root). These are the ones who were never sent on, in life or in death: their souls do not go to Lao. Memorable, and no game uses it. |
| **the Nuru** | Sylvan, the lake court's word | *nuru*, "the dark", the Sylvan epithet. The court will not say more of them than that. |
| **the Weirbound** | Common, sailors and Teste farmers | From their faith (section 4). |
| **the Gloaming Kin** | Common, a polite form | Used by traders who need their custom. |

Rejected on purpose: anything built on *drow*, *dunmer*, *-quendi*, *-edhel* or *Mor-*, and *Kael-* compounds (they echo Warcraft's Kael'thas).

### Realm and seat

| Realm options | Gloss | Seat options | Gloss |
|---|---|---|---|
| **Nurlaeth** (recommended) | "the dark wood" | **Umbethaleth** (recommended) | "the grave hall" |
| Umbethir | "the great grave" | Nurasharneth | "the dark ford" |
| Dulath | "the deep country" | Dulaleth | "the deep hall" |
| Mishil | "mist-water" | Vaellund | "wind haven" |

**A finding to settle with the map lane:** the eastern redraw names a new elven realm in the Living Forest **Umbalaeth**. In Sylvan that reads "grave-wood" (*umbiel* grave, stem *umb-*, + *laeth* forest). It is a strange name for a living forest and a natural one for the dark elves. Either that realm takes another name, or the owner may like the echo (the Living Forest's elves named for the grave-wood beyond them).

## 2. The look

The brief: no grey or blue skin with white hair, nothing of other games' dark elves, and a corruption that is specifically Zol's death-shadow. Zol is death, darkness and nothingness, so the shadow is shown as something of death in a living elf, never as a new skin colour.

Three looks were drawn (male, through `hoi4_imagegen`, gpt-6-luna, `leader_portrait`): `dark_elves_look_sample.png` in this folder, each with its 156x210 game crop and a thumbnail.

| Look | What the shadow does | The sample |
|---|---|---|
| **A. Ink in the blood** | The skin keeps an elf's living pallor, but fine ink-black veins branch under it at the temples, round the eyes and down the throat. The eyes are a matte black that holds no reflection, and the lips are the grey-violet of the dead. | An ancient lord, black hair bound back, mourning coat with a weir-stake clasp. |
| **B. The dusk that clings** | A cool living pallor, but darkness pools wrongly in the hollows (eye sockets, cheeks, temples, throat), bruise-violet to near-black, as if he stood at dusk whatever the light. Pale smoke-grey eyes with a black rim. | A young boat-archer, umber hair, cloak and archer's guard. |
| **C. The effigy** | A death-stillness: a waxen, flawless, cold-ivory face like a carved funeral effigy, no flush of blood, eyelids and the seam of the lips darkened as if painted for burial. Dark eyes that do not reflect light. | A priest-keeper of the held dead, hooded, a chain of lead name-tablets. |
| **D. All three, as stages** | The shadow deepens with Zol's slow growth (section 5). The first fallen show C, those born in the Second Age B, and the late-born of the Fourth Age A. A portrait pool would mix the three by age. | |

Shared by every look (proposed anatomy row for `portrait_anatomy.json`, people `dark_elves`): the elf skull (long pointed ears, long narrow face, fine bones, large eyes), dark hair (black, umber or ash-brown, never white or silver), mourning dress in black, lake-green and ash-brown wool with tarnished silver and lead, no spikes, no harness, no armour-plate fetish. Rejects: grey, blue or purple skin; white or silver hair; red or glowing eyes; a vampire; a corpse; any game's dark elf; a human with pointed ears.

The samples were made without internet references (K118 asks for them for every pool portrait). This is a design sample; the pool, once a look is chosen, follows K118's per-portrait references (elf designs from the films and fantasy art, never another game's dark elves).

## 3. Who they are

**People:** elves, a new people `dark_elves` (or a culture of `elves`, if the owner prefers to keep them one people). Great Folk, immortal like other elves, but their souls do not go to Lao.

**Culture (proposed `cultures.json` and `cultures_game.json` rows, id 120):**

| Field | Proposal |
|---|---|
| id | `night_weir_elves` |
| name | the Unsent (or the chosen exonym) |
| adjective | Unsent |
| people | elves (or `dark_elves`) |
| language | `umbric` (section 6) |
| faith | `night_weir` (new, section 4) |
| tier | 3 |
| magic | `core`: their lives rest on the bargain |
| palette | lake-black `#1e2626`, tarnished silver `#9a9a8c`, bruise violet `#4a3a52` |
| icon | `weir_stakes` |
| spirit | **The Held Souls**: "No soul of the Unsent goes to Lao. Their dead stay behind the Night Weir, and the living fight knowing that death sends them nowhere." |
| modifier (in bounds) | `army_morale_factor` 0.08, `enemy_attrition` 0.08, `recon_factor` 0.08, `monthly_population` -0.08 |
| flag | motif `weir`, alt `boat` |
| building | `fen_weir_hall`: black timber halls on piles over the fen water, behind their own weirs |
| music | `night_strings` (already used once), or a new `drowned_voices` |
| unit_group | `elven`, or a new `dark_elven` for black-lacquered boat-archers |
| government | **the Still Court**: an undying lord, the Weir-Lord, who made the bargain and has never died, with a council of the held houses. In the game an autocratic lordship that never holds an election and seldom changes its leader. |
| kinship | Counted by house, as the lake elves do, but a house keeps the names of its held dead as members and counts them at every council. |

## 4. Faith: the Night Weir

**What they believe about the souls barred from Lao (proposed):** a soul is water, and it runs to Lao to be judged, as every stream runs to the lake. Their forebears knew what waited for a soul with blood on it: the prisons and the test of the evil Old God in Lao. So, before Lao could shut them into its prisons, they shut themselves out. Zol's shadow is the weir they raised: it holds their souls in Aoaz, behind the Night Weir, where no judge can reach them.

What they do not say aloud is the price. A weir takes its toll of the water it holds, and Zol drinks from every soul behind it. Immortal souls are rich food, and the held souls of the Unsent are one of the quiet springs on which an Old God who must not fade has fed for ages. The priests teach that the toll is light and the weir is safe. Their dead grow quieter every century.

- **Rites:** the dead are not burned, buried or given to the water; they are laid in the weir-houses, named at every council and never spoken of in the past tense. A child is shown the Weir in its first year.
- **Their view of Lao:** not heaven but a court that judged them without hearing them. Lerion, the only soul ever sent back from Lao with a body, is to them living proof of what was taken from them, and they hate him for it.
- **Their view of Zol:** not a god they love but a lord they pay. They fear the end of Elzon (consumed whole, gone for good) above everything: they want the weir, not the mouth.
- **Faith row (proposed):** `night_weir`, "the Night Weir", magic attitude core; modifiers in bounds, for example `stability_factor` 0.05 and `war_support_factor` 0.05.

## 5. The fall: when and how

**Option A (recommended): a slow fall over three ages, keeping pace with Zol.**

1. **1A 476, the Year of the Broken Weirs.** The grove of **Dolanael** ("deep river", Sylvan) loosed the race that drowned the children of Ilawen's grove. At the Weir Compact of 1A 480 the groves did not exile them, but sent their boats to the mist-fens under the Great Wall, the darker lands where the sun comes late, and no Water-Court has been held in sight of them since.
2. **The First Age.** Dolanael's elders die in battle and by accident, and each goes to Lao with the drowning on him. The first to fear it, the elder Veshun, is the first who does not go: his soul lingers in the fens, as sinned souls do. In the mist the grove hears voices, the ghosts that are heard in dark forests.
3. **The Second Age, the long grief.** Plague reaches the fens. With his groves dying, the grove's lord takes the voice's offer, in the year the elves call the Unlighting (proposed 2A 1440): the shadow will hold every soul of the grove in Aoaz, for ever, if the grove keeps the Weir. Their dead stop going to Lao from that night. Their faces show the first sign (look C).
4. **The Third Age.** Elzon draws on Zol's magic, and the shadow over the fens thickens. The Unsent do not serve Elzon: they hold their fens against his dead as the other elves of the Magical Lands hold their forests (established: the elves resisted Elzon in the Magical Lands). When Zol consumes Elzon at the end of the age and grows, the shadow deepens again (look B, then A in the late-born).
5. **The Fourth Age, at game start.** Nurlaeth is a closed realm of fens, weirs and black halls. The lake court will not name it, its boats are turned away at dawn, and traders call it the Gloaming. Umbravel watches it.

**Option B: an older fall, before Aen.** When Zol came to the black north, long before Aen, the first elves who met him in the northern fens took his offer at once, and the grove of Dolanael is only the latest to be drawn in. This makes them older and stranger, but cuts the tie to the Weir Compact and to Zol's slow growth.

## 6. Language: Umbric, a dark branch of Sylvan

Umbric is the speech of the Unsent: Sylvan's lake dialect, cut off from the court after 1A 480 and changed in the fens. It is generated by sound laws from the Elder Elvish forms of `languages.json`, as the generator's daughter languages are:

1. `ss > s`
2. `o > u` (the vowels darken)
3. `s > sh before a vowel`
4. `w > v before a vowel`
5. `final -e > -eth`
6. `final vowel lost in words of two or more syllables`

The parser reads every law (no unknown law). Results: *nur* dark, *umbeth* grave, *il* lake, *dul* deep, *kurin* fort, *sharn* ford, *urneth* mountain, *ishel* star, *mish* mist, *laeth* forest, *aleth* hall. Signature: *sh*, final *-eth*, *u* for *o*, consonant endings. Region suffixes *-ath* "country", *-ira* "land", *-durn* "land (chart)"; settlement suffixes *-eth*, *-ir*, *-un*, *-lund*. Male names (generator): Vesh Kaelurin, Rudath Nururin, Veshun Nururin, Nuriel Sharurin, Urir Veshurin. The *Kael-* house stem echoes Warcraft and would be dropped from the final inventory.

After approval the language becomes `tools/migrations/additions/languages/umbric.json` and runs through `languages.mjs fill` and `check` like the W1 languages; nothing is written there now.

## 7. Flag sign (K68 style)

| Option | Sign | Meaning |
|---|---|---|
| **The Night Weir** (recommended) | A row of five weir-stakes holding back still water, tarnished silver on lake-black. | The weir that holds their souls; the weir their grove once broke. Not a relic, an emblem of the faith. |
| The Turned Boat | A lake-boat with a tall curled prow, keel up, silver on bruise violet. | The lake court's Court-Boat, which they may never board, turned over. |
| The Shut Door | A tall elven door, closed, lake-black on tarnished silver. | They shut Lao out before Lao shut them in. |

Never Zol's broken rings: the Unsent pay Zol, they do not fly his sign.

## 8. Hooks

- **Rivalry with the lake elves.** The two share a lake, a speech and a crime. The court sends Unsent boats back at dawn; Nurlaeth holds weirs on the fens' outflow and can lower the Andos Water in a dry year, the old crime turned into a threat. A decision chain about the weirs, the dawn-turning of boats, and a disputed border (who holds the fen edge, who claims it and why) fits K122's historical disputes.
- **Lerion.** The Unsent hate the one soul Lao sent back. An event line can set Nurlaeth against Lerion and the Gala.
- **Umbravel's interest.** To Kusven's Kusger, the Unsent are Zol's held souls: Zol's own spring. Umbravel may claim them, protect them or come to collect. The Unsent fear being consumed whole like Elzon. When Zol's forces march late in the Fourth Age, Nurlaeth must choose: march with the dead and keep the Weir, or stand with the living and risk losing their souls to Lao's judgement.
- **A redemption path (optional).** A dark elf who breaks the Weir for himself goes to Lao to face judgement. A rare event or focus route where a house of the Unsent chooses judgement over the Weir.
- **Teste and Kvitloch.** The men of the north valley trade with the Gloaming at night and do not talk about it.

## 9. On the map

The map lane placed the realm in its border revision 3 (13 November, proposal only, `borders_rev3_rivers_culture_history.md` and `borders_mag_rev3.png` in the shared notes): **Nurlaeth (UNS), 24 provinces** of forest south of the Andos Water under the Great Wall's shadow, at Andos Enda's inner edge and away from Enliras. The Andos Water bounds it on the north and the Wall's ridge on the west, and it holds both banks only of its own fen streams (K122). **The disputed fen edge:** Andos Enda holds five fen provinces on the water that Nurlaeth claims, which is the weir quarrel of section 8 on the map. Tag: NUR is taken by a ZIN realm; UNS is free in vanilla and ZIN (the sibling and Workshop mods are checked when the roster row is written).

# Flags and portraits of the K128 realms: briefs (no generation yet)

**Status: briefs, 13 November 2026.** These are ready for the image turn the lead grants. Nothing is generated. Every image goes through `hoi4_imagegen` on the ChatGPT login (gpt-6-luna), and every generation is recorded in `art/source/provenance.jsonl`.

## Flags (K68 signs, owner-approved in K128)

Each flag is a `flag` family set (82x52, 41x26, 10x7) drawn from its sign in the K68 style: one bold cut-cloth emblem, no lettering and no fine detail that dies at 10x7. The sign is the realm's own; no relic sits on a banner unless it is the realm's direct identity.

| Tag | Realm | Device | Field and colours | Note |
|---|---|---|---|---|
| UNS | Nurlaeth | a row of five weir-stakes holding back still water | tarnished silver `#9a9a8c` on lake-black `#1e2626` | never Zol's broken rings |
| FNV | Faenveniel | an oak with its roots in the waves | silver on sea green | |
| AET | Aellaethadorn | an arrow pointing down across an oak leaf | silver on deep green | the arrow point-down, as Selen's but single |
| NRV | Nerivaellora | a pine leaning hard to one side | green on pale sky | |
| SKO | Skurmoroth | a stone cairn topped with a goat's horns | bone on brown | |
| SNR | Snaritik | a rope cut through above a falling stone | bone white on crag grey `#6a6a62` | |
| SKB | Skribik | a goblin's fist holding a lamp up, no crown | hoard gold on cave black | contrasts Burrikkrit's crowned lamp |
| KVT | Kvitloch | an empty sledge | ice white `#dfe6ea` on loch blue `#3f6a80` | |
| NTL | Naitalor | a squared building-stone with a chisel mark | pale grey on vale green | |
| ZRG | Zarghoroth | an anvil standing in a mountain notch | iron grey on ember red | |
| LVF | Living Forest | a cut bough still putting out leaves | green on silver | |
| VDN | Vardorn | a green seedling growing from a black stump | green and black on ash grey `#7a7670` | |
| LBH | Lebsahia | a mooring-post with a rope coiled round it | quay silver on rift teal | |
| RIX | Rikskrit | a lamp hanging from a rope-way strung between two crags | lichen yellow `#b8a848` on dusk grey | crag-and-rope sign (lead, 13 November 2026): replaces the ledge under a high wall of rock, which tripped the wall-motif rule; distinct from Snaritik's cut rope |
| GLT | Glitritik | a lamp whose flame is a glowing mushroom cap | pale green on river brown | |
| ELL | Eldalaeth | three reeds over still water | silver on lake green | |
| GLR | Gloam Rings | a ring of pale caps glowing on dark ground | pale green on black | |
| LNW | Luniwelo | a white island under a lantern | silver on rift teal | |
| NMR | Naelmora | a heron standing in reeds | silver on marsh green | |
| ORH | Aenoro | the Isle Houses' white steering-oar, upright and blade down, under Aenor's five-point lamp-crown, inside the charter border | foam white `#ece4d0` oar, lamp gold `#d4ad45` crown and border, on sea grey `#4a6f7c` | replaces the seated woman at the oar; the heraldry entry `orohaf` in `build_heraldry.mjs` and `heraldry.json` changes with it, after the flags lane's uncommitted heraldry edits land |

Flag wiring: the cells go into `tools/content/data/realm-flags-cells.json` (tag, name, design, accepted) through the flags lane's finish script, as the K126 flag jobs do.

## Portraits (K129 cinematic, K118 references)

K129 makes new pool portraits **cinematic**: a setting and dramatic light in place of the plain backdrop, as the owner's Lerion pick shows (`art/source/design_refs/lorien_v3_b.png`, closer framing: head, shoulders and hands, the setting behind). K118 gives every portrait its own set of several internet references, never shared with another portrait, and records each URL against the portrait it fed. Men follow the male rule of K126.

| People | Look | Setting for the cinematic frame |
|---|---|---|
| **Nuril (UNS)** | **Look A** (K128): ink-black veins under a living pallor at the temples, round the eyes and down the throat; matte black eyes with no catchlight; grey-violet lips; black hair; mourning wool in black and lake-green, tarnished silver and lead. Never grey or blue skin, white hair, red eyes, spikes or harness. | the fens at dusk, black weir-stakes in still water, a weir-house lamp behind. The accepted sample `docs/assets/new_peoples/source_png/dark_elves_look_a_ink-v1.png` anchors the look for the Nuril only, as finish and feature reference, never as the face of a new individual. |
| Stayed Houses (FNV, AET, NRV) | tall, grave western elves in moss-green travelling cloaks | old forest halls; the Salt Oak shore, the Ulgus, the wind-bent pines |
| Ashgrove (VDN) | elves with soot-dark hands and young leaves braided in the hair | young trees among black stumps |
| Council and rift elves (LVF, ELL, LNW, NMR) | the Magical Lands' elves (anatomy row `elves`) | the moving forest; Lake Lozo's reeds; a lantern tower; stilt-houses in the Elwen marsh |
| White-Loch Folk (KVT) | fur-hooded, windburnt, braided men of the Cold Lands with elven-made bows | the frozen loch under the Wall, fishing holes and a sledge |
| Naitalor (NTL), Lebsahia (LBH) | the Teste farmers' kin in quarry dress; Alerhic quay merchants | stone-yards under the Wall; a quay at the Elwen's mouth |
| Crag Warrens (SNR, RIX) and goblins (SKB, GLT) | K118 and K121 goblins: adult, grim, pale or sickly, lumpy and scarred, never cute or green; Crag Warrens in felt and rope harness | cliff ledges and rope-ways; a warren lit by glow-caps |
| Orcs (SKO, ZRG) | the films' orcs (K118) | high pastures with horned cairns; a forge in a mountain notch |
| Gloam Rings (GLR) | an emblem, not a figure, like the Mushroom Forest | glowing caps in a ring at dusk |

The rulers come from the courts (`tools/content/data/world/characters/*.json`, the 19 K128 records), each with its `portrait.appearance`, `dress` and `colours`, which the briefs follow.

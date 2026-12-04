# Regional dossier: the Nether

**Requirement:** R-19 and R-14 ("the Nether exists below the Ember Lands, as the vault describes it, with the King of Demons' realm, its peoples and its access routes"), with R-23.
**Status:** Draft of 24 October 2026. Everything not marked **established** is **proposed** (decisions L1 to L3).
**Labels:** **E** established (source key in section 14), **P** proposed, **O** open in canon, **hidden** never public before its story flag.
**Owner decisions of 24 October 2026 applied ([OD]):** the demon king has an original name, not "Satan"; his seat is the Nether; his pacts bind the living, and the dead stay Zol's; devils are bound to their bodies and return only by the lava rite; the burning lands beyond the South Lands are off-map reference names and are not the Nether; no exact age of any being is stated.

## 1. Overview

The Nether is the realm of the King of Demons in the south of the Ember Lands ([NE], [AR]). On the map it is a volcanic island ringed by a glowing sea south of Volgan's island; beneath it, and beneath the southern Ember Lands, its halls go down into the heat (P). Demons came out of it through portals in the Second Age to raid Aenor and other lands, and the demon Agon was among them ([NE], [AG]). Its king's relation to Volgan, to Elzon, who is dead, and to Afrit is open; he is not Volgan's servant by any established fact, and demons need not all serve Volgan ([KD], [NE]). In 4A 1748 the Nether keeps its own counsel behind the Sea of Lava. Those who know the old rites can still call on the king and bargain with him; what he gives is real, and he takes his price from the living, never from the dead, who belong to Zol ([OD]).

## 2. Physical character

**Where it is.** The vault places the Nether "in the south of the Ember Lands", a distinct geographic and supernatural setting, not the Void and not the Abyss ([NE]). The owner's requirement says it exists "below the Ember Lands" (R-14). The proposal joins the two readings: the Nether's surface is the volcanic island south of the main island, and its true realm lies beneath that island and beneath the southern Ember Lands, reached from the surface by vents (P; question 1).

| Feature | Model id | Description | Source |
| --- | --- | --- | --- |
| The Nether island | `land_nether_island` | Proposed volcanic island south of the Ember Lands, added by the rebuild because the reference has no land there; ringed by the Sea of Lava | [GM] |
| Seat | `site_nether` (0.600, 0.935) | "South of the Ember Lands: seat of the King of Demons" | [GM] |
| Mount Nether | `volcano_nether_island` | Proposed active cone on the island | [GM] |
| The Nether Maw | `volcano_nether_maw` (0.612, 0.888) | Proposed great vent of the Nether Mountains on the main island; "the Abyss lies at the east end of the ridge" | [GM] |
| The Nether Mountains | `range_nether` | Volcanic ridge along the south-east of the main island, high peak (5) | [GM] |
| Sea of Lava | `sea_lava_sea` | "Drawn off the Nether: the glowing southern sea" | [GM] |
| Drawn labels | "Nether" (island), "Netherbus Island", "Nether Mountains", "The Hell" | | [LBL] Ember Lands |

**The levels of the Nether (P).**

1. **The Burning Shore**: the island's black beaches and cinder plains above the Sea of Lava, where the king's houses keep their outer forts.
2. **The Halls**: caverns of obsidian and slow fire under Mount Nether, the king's court and the houses' seats.
3. **The Roots**: deeper galleries under the southern Ember Lands, where the heat is unbearable to mortals. The vault places Damned Spirits in very deep underground places and leaves open whether they have anything to do with the Ember Lands ([DS]); the proposal leaves the deepest galleries unexplained.

**Climate and hazards.** Unbearable heat inland ([DL]); poisonous air in the halls (P); the Sea of Lava, which no mortal ship crosses unhelped (P); eruptions of Mount Nether and the Nether Maw; demons.

**Distinctions (E).** The Nether, the Abyss and the Void are distinct; any deeper link is undecided ([2R] continuity boundaries; [OQV] spiritual and magical laws). The Abyss lies at the east end of the same ridge but is Roka's, not the king's ([ember_lands.md](ember_lands.md)). The burning lands that the southerners fear beyond the South Lands are off-map reference names and are not the Nether ([OD]).

## 3. Inhabitants

| Being | Kind | Place | Status |
| --- | --- | --- | --- |
| The King of Demons | A demon who rules in the Nether | The Halls | E title and seat ([KD]); name P (below); powers, kind and relations O |
| Demon houses | Demons, corrupted angels in the vault's account ([PA]) | The Halls and the Burning Shore | E demons in the Nether ([NE]); P houses (the vault's proposed "competing demonic houses", [NE]) |
| Agon | A demon active in the Nether in the Second Age | His own house (P) | E ([AG]); his rank and his relation to the king are O |
| Netherborn | Demons; the vault says they serve Volgan | Some in the sworn realms of the Ember Lands, some here | E Netherborn serving Volgan ([PA]); O whether the king commands some or all of them ([NE]) |
| Devils | Corrupted Lesser Spirits who once served an Old God and escaped to Aoaz | Lairs on the Burning Shore | E nature ([OC] §2.6); the card lists the Nether among their homes ([BC] card 46) |
| Thralls | Mortal men, orcs and goblins taken in old raids or given in pacts, and their children | The Burning Shore | P |

**The King of Demons' name.** The owner has decided he has an original name and is not "Satan" ([OD]); the name itself has not been given to this dossier. Proposed: **Kherazel**, Infernal *kher-* (from *kherith* "ember") with the ruler's ending *-azel* ([LANG] `infernal`). The bestiary card "Satan" describes a demon king about 9.8 metres tall who carries a trident, is "very powerful and wise", can be summoned by a ritual and makes pacts ([BC] card 5); the proposal keeps the trident, the wisdom and the pacts, drops the name and the card's age, and moves his seat from the card's "Teitonis or Tritonis" to the Nether by the owner's decision.

**Population (P).** The model does not count the Nether separately; Volgan's country holds it ([ROS] Y8D regions). Proposed: some 6,000 demons of the houses, a handful of devils, and about 30,000 thralls; the Roots are uncounted.

**K116 (owner, 9 November 2026; proposed, awaiting review):** the Nether holds **36,000** living ([population_targets.json](../../../tools/content/data/world/population_targets.json); [demography §11](../../specs/02_lore/07_demography_and_settlement.md)).

## 4. Livelihoods and resources

The Nether lives on what the living give it (P): pact-tribute from mortals who bargain with the king; the labour of thralls in the obsidian galleries; sulphur, obsidian and fire-glass; and, in war, plunder brought back through portals. Its trade with the Ember Lands goes through Nezer's coast across the Sea of Lava on fire-proof galleys that only demons sail (P). Essence (game resource) gathers at the old portal sites (P).

## 5. Institutions and political forms

**The king's court (P).** A monarchy of demonic houses under the King of Demons. Each house keeps a pact-name known only to its members ([WB] Pact-Rite); the houses compete for the king's favour and for the right to open portals. Agon's house is one of the oldest and least obedient (P; the vault's options include a warlord raiding for his own benefit, a general sworn to the king, a rebellious rival, or a broker of bargains, [AG]; this dossier does not choose and gives him only a house).

**The king's pacts (owner decision, [OD]).** The king can be summoned by the old rites and grants real powers in life; the bargain binds the living who make it, in service, obedience or tribute while they live; when they die, they are Zol's, not the king's. The card's version, in which the bargainer serves the king after death, is replaced ([BC] card 5; Zol is the Old God of Death, [ZO]).

**Relations with Volgan (E open; P working).** The vault leaves the king's obligations to Volgan open ([KD], [NE]). The proposal follows the Volgan mechanic: a bargain struck in each reign, never a sworn oath; the king sends Netherborn companies when the price is paid, and never kneels ([VSD] §5). The three demon realms of the Ember Lands are sworn to Volgan, not to the king (E working table, [GP]).

**Afrit (hidden).** Afrit secretly organised demons against Volgan in the First Age, and his demons are listed among the demonic peoples ([A2] §I, [PA]); which of them, if any, came from the Nether is open. Afrit's private realm is not the Nether (E distinct places, [OQV]).

## 6. Beliefs and faiths

| Belief | Held by | Content | Truth versus belief |
| --- | --- | --- | --- |
| The Pact-Rite | Demons | Every lord keeps a pact and a pact-name; oaths are blood and ash ([WB] §4, P) | |
| Mortal fear of "hell" | Men of the south | The demon card says demons live "in hell"; mortals call the Nether hell and believe the wicked suffer there forever | Belief. By the owner's decision the dead are Zol's ([OD]); the Nether holds the living who bargained and their thralls, not the souls of the dead. The burning lands beyond the South Lands, which southerners also call places of endless suffering, are off-map reference names ([OD]). |
| The lava rite | Devils and their servants | A devil's skull thrown into lava brings it back | Established as the devils' only return ([OD]); devils are not demons. |

**Holy and dreaded sites (P).** The Throne of Embers in the Halls; the old portal rings on the Burning Shore; the Burning Gate of Nezer, a broken gate-ring in a hold on the Ember Lands coast, where a Second Age portal was closed ([A2] §IV, P).

## 7. History

| Date | Event | Label |
| --- | --- | --- |
| Before 1A | Demons, corrupted angels in the vault's account, already exist; whether one corruption event made them all is unknown. | E ([PA]); O event |
| Before 1A | The king's court is older than Volgan's conquest of Mirolon. | P (one of the vault's options, [KD]) |
| 1A, before the war | Devils, escaped from the service of an Old God, come to Aoaz; some settle on the Burning Shore. | E nature ([OC] §2.6); P place; O when |
| Late 1A | Volgan's army includes demons and devils; Afrit secretly organises demons and other forces against him. | E ([A1] §4, [A2] §I) |
| 1A | Men of the First Age cannot explore the south: heat and dangerous approaches. | E heat ([DL]); P for the Nether ([NE] proposed texture) |
| 2A | Agon and many other demons are active in the Nether; portals open across Aoaz and demons raid Aenor and other lands, not all at Elzon's bidding. | E ([2R], [NE]) |
| 2A | The Burning Gate of Nezer is closed by a human garrison, an elven company and Dark Lands soldiers. | P ([A2] §IV) |
| 3A | The portals close one by one as Elzon's order and the Nether's houses quarrel. | P |
| about 4A 1650 | As Volgan's strength returns, Nafeher's envoys come to the king; the first bargain of the Fourth Age. | P ([VSD] §5) |
| **4A 1748** | **Start: peace.** The Nether keeps its counsel. | owner |
| 4A 1755 to 1757 | Volgan marches north with demons among his hosts; whether the king's own houses join depends on the bargain. | E demons in Volgan's army ([A4] §IX); P part of the Nether |

**Where history can diverge (L3).** The king can refuse Volgan; a mortal ruler can seek his pact; Agon's house can raid on its own; portals can reopen in the war.

## 8. Neighbours and relations

| Neighbour | Relation |
| --- | --- |
| Puvulan (Volgan's realm) | A bargain, renewed each reign (P) |
| Khorvrath, Dolon, Nezer | Demon kin sworn to another master; trade across the Sea of Lava (P) |
| The Abyss | A neighbour on the same ridge whom the demons do not enter (P) |
| Mortal realms | Bargainers, victims of old raids (E raids; P pacts) |
| Umbravel | The dead are Zol's; the king does not touch them ([OD]) |

## 9. Wildlife and creatures

| Creature | Habitat | Effect | Source |
| --- | --- | --- | --- |
| Devils | The Burning Shore | Huge, few; return only by the lava rite | [BC] card 46; [OD] |
| Cinder-hounds (P) | The Burning Shore | The houses' hunting beasts; they find thralls who run | P |
| Glass-beetles (P) | The Halls | Feed on sulphur; their shells are the Nether's glass | P |

## 10. Settlements

| Place | Why there | Status |
| --- | --- | --- |
| **Zarath-Nazur** (Infernal "dark throne"), the Throne of Embers | The hall under Mount Nether, where the heat is greatest and no mortal army can reach | P |
| The outer forts of the Burning Shore | Where the Sea of Lava can be crossed | P |
| Agon's hold (P name **Vorath-Zarrek**, "red gate") | On the Nether Maw's southern lip, the house closest to the Ember Lands | P |

## 11. Roster proposal (proposed)

| Name | People | Political form | Capital | Extent | Why it exists |
| --- | --- | --- | --- | --- | --- |
| **The Nether** | Demons, with devils and thralls | Monarchy of demonic houses under the King of Demons | Zarath-Nazur | The Nether island; 1 to 2 states, with the Nether Maw state shared as a contested border with Puvulan (the vault's proposed "borderlands claimed by both the king and Volgan's servants", [NE]) | E seat of the King of Demons; R-14 |

| Current row | Change |
| --- | --- |
| Volgan (Y8D), whose regions include "Nether" | The Nether becomes its own country; Puvulan keeps the plateau ([ember_lands.md](ember_lands.md)) |

**Counts:** 0 countries before (the Nether was a region of Volgan's country), 1 after. Elven realms: 0 and 0.

## 12. Gameplay role

**Mechanics (P, adapting [VSD] §5).** The Nether is a country with no claims and no wars of its own at the start. The **Nether pact** with Puvulan stays (bargain or bend), now as diplomacy between two countries. A new decision family, **Call on the King of Demons**, is open to any country with a high Gathering Dark and a ruler of a dark or desperate ideology: the king grants a strong timed spirit (power in life) and takes a price (manpower, political power, or obedience: the bargainer cannot declare war on the Nether's friends while the pact holds); the pact ends when its ruler dies, because the dead are Zol's ([OD]). **Nether Gate** decisions open portals in war, as in [VSD] §5. Agon's house can rise as a rebel demon tag if the king is humbled (P).

**Focus tree (P).** None at present ([FT] has none); a small tree for the Nether: the houses, the pacts, the gates, the bargain with Nafeher, and a choice when Volgan's body breaks.

**Events (P).** "A Summoner at the Rim"; "Agon Raids Alone"; "The Gate of Nezer Smoulders"; "The King Will Not Take the Dead" (a ruler who pacted dies, and his heir is free).

**AI (P).** The Nether never invades the surface; it sells companies to Puvulan; it accepts pacts with any ruler; it defends the island.

## 13. Questions for the owner

1. **Below or south?** The vault places the Nether in the south of the Ember Lands; R-14 says "below". May the Nether be both: its surface the volcanic island to the south, its realm beneath it and the southern Ember Lands?
2. **The king's name.** Do you accept the proposed **Kherazel**, or will you give his name?
3. **Agon.** Should Agon remain a house-lord of the Nether, or take one of the vault's other roles?
4. **The Netherborn.** Does the king command any of the Netherborn, who serve Volgan in the vault?

### Renamed labels (owner decisions applied directly; former label kept)

| Former label | Reason | New name |
| --- | --- | --- |
| Satan (card 5) | a real-world religious name | **Kherazel** (P), Infernal "ember" with *-azel* |
| Teitonis / Tritonis (card 5, the king's seat) | the owner places the seat in the Nether | **Zarath-Nazur** in the Nether |
| Netherbus Island, The Hell (drawn) | repetitive, and "hell" is a real-world word | the Nether island; "the Halls" |

## 14. Sources

| Key | File and heading |
| --- | --- |
| [NE] | `docs/lore/vault/05 - Geography/Nether.md` (all headings) |
| [AR] | `docs/lore/vault/05 - Geography/Aoaz and Its Regions.md` (Newly confirmed places within the Ember Lands) |
| [DL] | `docs/lore/vault/05 - Geography/Volgans Ember Lands.md` (First Age campaign; Second Age additions) |
| [PA] | `docs/lore/vault/04 - Peoples/Peoples of Aoaz.md` (Great Folk: demons) |
| [DS] | `docs/lore/vault/02 - Spirits/Damned Spirits.md` |
| [KD], [AG], [ZO] | `docs/lore/vault/03 - Figures/Ulgoch.md`, `Agon.md`, `Zol.md` |
| [GP] | `docs/lore/vault/06 - Politics/Great Powers and Relations.md` |
| [A1], [A2], [2R], [A4] | `docs/lore/vault/07 - History/The First Age of Aoaz.md` (§4); `The Second Age of Aoaz.md` (§I, §IV); `Second Age Canon Register.md` (Established facts; Continuity boundaries); `The Fourth Age of Aoaz.md` (§IX) |
| [OQV] | `docs/lore/vault/09 - Development/Open Questions.md` (Spiritual and magical laws) |
| [OC] | `docs/zin-handoff/01-CONTEXT-AND-CANON.md` §2.6 |
| [OD] | Owner decisions of 24 October 2026 relayed by the coordinator (the demon king's name and seat; pacts and the dead; devils; the burning south) |
| [GM] | `tools/content/data/geography/aoaz.json` (`land_nether_island`, `site_nether`, `volcano_nether_island`, `volcano_nether_maw`, `range_nether`, `sea_lava_sea`) |
| [WB] | `docs/specs/02_lore/05_world_bible.md` (§3.10 Netherborn; §4 Pact-Rite) |
| [LANG] | `docs/specs/02_lore/06_languages.md` (§3.24 Infernal); `languages.json` (`infernal`) |
| [ROS], [LBL] | `tools/content/data/countries.json` (Y8D); `tools/content/data/labels.json` (Ember Lands) |
| [BC] | `docs/lore/sources/bestiary_cards_part1.md` (card 5), `bestiary_cards_part2.md` (cards 46, 48) |
| [VSD] | `docs/specs/04_mechanics/volgan_southern_dominion.md` (§5) |
| [FT] | `docs/design/focus/` (no Nether tree exists) |

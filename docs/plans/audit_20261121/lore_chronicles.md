# Audit of 21 November 2026: lore and the in-game Chronicles

**Status:** Phase 1 audit report (read-only), written for the lead session under the owner's brief of 21 November 2026 (`docs/specs/owner_brief_20261121.md`, sections 1, 5 to 9 and 15).
It records the state of the vault, the world data and the game text as of branch `zin/integration-r3` (HEAD `0e4ec4a92`).
It proposes nothing beyond one line per finding; proposals and owner questions are the lead's.

## Method and coverage

- **Brief:** sections 1, 3 (seas, Triton's Islands), 5, 6, 7, 8, 9 and 15 read in full.
- **Vault (`docs/lore/vault/`, 135 notes, about 171,000 words):** read in full: `Canon Policy.md`, `07 - History/Ages of Aoaz.md`, `Timeline.md`, `The Third Age of Aoaz.md`, `Third Age Canon Register.md`, `The Last Tithe.md`, `Afrits Ascension.md`, `The Return of Volgan.md`, `Battle of Dardan.md`, `The Journey of Einar.md`, the figure notes of Aen, Einar, Afrit, Aurevan the Deliverer, Afrit the Deliverer, Glernaen, Volgan, Elzon, Varner, Bastian, Zol and the Golden King, `04 - Peoples/Royal Line of Aen.md`, `01 - Cosmology/New Gods.md`, `06 - Politics/The Lost Cause.md` and `Lantern Chain.md`, `09 - Development/Open Questions.md`, and the owner sources of 13 November (whole) and 14 November (sections K139 to K146 and "What it establishes"), and the question rounds of the 10 November source.
  Read by targeted search only (not end to end): `ZIN Lore Master Compendium.md` (51,145 words), `Roots of the New Realms (proposed).md` (12,260), `The Fourth Age of Aoaz.md` (7,414), `The Second Age of Aoaz.md`, `The First Age of Aoaz.md`, `Fourth Age Chronology.md` (sections IV and V read), `Names and Retcons.md`, `Middle Lands and Aenor.md`, `Roots of the West Lands.md` (header and realm list), `Lao.md` (first half).
  Every claim below that rests on a note I did not read whole is marked *(search only)*.
- **Decisions:** `docs/specs/INTEGRATION_DECISIONS.md` searched for K143 and read for K210 to K221.
- **World data:** `tools/content/data/world/pantheon.json`, `reckonings.json`, `history/*.json` (structure, ages, dynasties of Aenor), `heirs.json` (header), `roster.json` and `geography/name_table.json` (former names), `state_assignment.json` and `aenor_fall_realms.json` (Lororotume).
- **Chronicles:** every paragraph of the 189 lore entries in `tools/content/data/chronicle/entries/*.json` read; the built text `localisation/english/zin_chronicle_l_english.yml` checked against it for the remnants and plates.
  Of the 156 "Roots and Signs" realm entries (about 58,000 words) only Aenor (20001) and Selen (20002) were read; the rest were checked by pattern search only.
- **Remnant search:** a pattern list (appendix A) run over every value string in `localisation/english/*.yml` and every quoted string in `events/`, `common/`, `history/` and `interface/`; `tools/content/data/` searched for the main names.
- **Keys:** `zin_chr_<id>_pN` is a key of the built localisation, where one key may hold several paragraphs; a bare number such as `704` is a Chronicle entry id (`zin_chr_704_*`).
- **Not done:** no gameplay check of whether the corrections have "tangible gameplay consequences" (the gameplay audit's field); no reading of the Chronicle's other languages; no image inspection of the plates (only their wiring and files).

## 1. Canon map: the owner's corrections against the vault and the game

"Agrees" means the text states the same as the brief; "silent" means it neither states nor contradicts it; "contradicts" means the text states something the brief rules out.

| # | Correction (brief) | Vault now | Game text now | Verdict |
| --- | --- | --- | --- | --- |
| 1 | Aen came from Aenoro Isle, which had an earlier name | `03 - Figures/Aen.md` lists "Where did Aen appear, and what power caused his magical birth?" as an open question. `Roots of the Middle Lands.md` line 39: "**Aenoro** (formerly Orohaf; established, K122 and K128)... Aenoro, 'Aen's isle', is held directly by Aenor"; nothing says Aen came from it. The isle's former names in the data are Orohaf (realm) and, before that, the borrowed label Asgard (`roster.json`, Y0T). | `zin_chr_701` (Aen): "No chronicle tells where Aen first appeared, or what power brought about his birth"; the same in `zin_chr_203` and `zin_chr_802`; `zin_chr_1201`: "No chronicle tells how Aen was born". `zin_chr_903` presents Aenoro only as the island of the Isle Houses (the Low Country's Water clan). | Vault silent; game contradicts (states the origin is unknown). Which earlier name the brief means (Orohaf?) is not verified. |
| 1b | Aen lived under the gods' guidance; Glernaen granted him extraordinary power and wisdom | `Aen.md`: "born through magic and power **without a direct father**"; `Glernaen.md` never mentions Aen. | `zin_chr_701`, `203`, `802`: "born of magic and power, without a direct father"; `zin_chr_111` (Glernaen) does not mention Aen. | Silent in both. Whether the fatherless magical birth (an earlier owner fact) still stands beside the brief is a question for the owner. |
| 2 | The mothers of Aen's sons are unimportant; he may have had several wives | `Royal Line of Aen.md` "Unsettled: the brothers' mother"; `Open Questions.md` "Who is their mother"; owner source 14 November (K139): "Naming Ein's wife and the three younger sons: this you can do autonomously". | `zin_chr_702`: "Who the mother of his sons was, and how long he reigned, no chronicle tells"; `zin_chr_803` (heir, rev): "Who the brothers' mother was, no chronicle tells". | Not contradicted, but both keep the mother as a standing mystery that the brief calls unimportant. Note that the brief speaks of Aen's sons, K139 of Ein's wife. |
| 3 | Men never had the power of gods; at most comparable to the Great Folk | `The First Age of Aoaz.md` line 18: "There was something godlike in their power, although they were still men and not gods". `Canon Policy.md` line 36: Afrit "effectively attains godlike power". (`Lerion.md` line 17, "has the power of gods in him", is the owner's own 10 November wording about an elf.) | `zin_chr_701_p2`: "Some of them held a power like that of gods without being gods"; `zin_chr_201_p2`: "There was something godlike in their power"; `zin_chr_107_p1`: "some of them held powers like those of gods without being gods"; `zin_chr_802_p1`: "Some of them held powers like those of gods, without being true gods". | Contradicts in both. |
| 4 | Parim was completely destroyed when Volgan came and rebuilt later | `The First Age of Aoaz.md` line 62: the capital was captured; "its precise historical status in the First Age has not been separately fixed"; `Middle Lands and Aenor.md` line 45 and `The Second Age of Aoaz.md` lines 212 and 280: the capital's historical name is not fixed. `history/middle_lands.json`, Aenor event "The Fall of the Capital" (1A 1612, established): the city is taken and the archives lost, not destroyed. | `zin_chr_206_p5`: "The scholars do not agree whether the royal city of that age stood where Parim stands now"; the same doubt in `zin_chr_311`; `zin_chr_916` (Parim) tells no destruction and no rebuilding; `zin_chr_20001_p4` (Aenor roots): the Mantle was "lost... when Volgan took the capital". | Contradicts in both (capture, not destruction; Parim's identity with the old capital left in doubt). No history of a reconstruction exists. |
| 5 | Volgan's return (Elzon resurrected him) strengthened dark forces everywhere: followers active, secret networks, raids, fear among men | `The Return of Volgan.md`: Elzon frees him from the Void; "Volgan's recovered will gives his surviving followers a focus". | `zin_chr_307`: "What returned was presence, not strength"; the networks (`303`, Ash Networks) and demon raids (`305`) are told, but as Elzon's and the Nether's work before or beside the return, not as its consequence; no entry tells a world-wide rise of dark followers or fear after it. | Agent agrees (Elzon). Consequence mostly silent. Gameplay consequences not audited here. |
| 6 | Mirolon is a member of the Oath of Parim, sworn to watch Volgan | `06 - Politics/Great Powers and Relations.md` line 13 lists Aenor's satellites without Mirolon; `The Campaign of 4A 1748.md` line 64: "nobody outside Mirolon watches him". | `history/countries/AEN - Aenor.txt` lines 180 to 197: the Oath (`zin_faction_concord`, "The Oath of Parim") has 18 members by `add_to_faction`, not MIR. `zin_chr_920`, `1008`, `516`: Mirolon "stands in his way" and watches the passes, as a free kingdom, never as a member or sworn watcher. | Contradicts in both. |
| 7 | The north was not desolate before Zol; he made it so, and nobody knows what was there | `Roots of Umbravel.md` line 13 (marked "Established background"): "came to the black north long before Aen and Volgan, and the land was already desolate"; `The First Age of Aoaz.md` lines 40 and 138; `Fourth Age Map of Aoaz.md` line 19: "Umbravel existed as a black wasteland before Aen". | `zin_chr_204_p4`: "Umbravel was already a desolate and nearly unusable waste"; `zin_chr_910_p1`: "the land was already desolate"; `zin_chr_109_p2`: "his northern lands were already desolate". (`zin_chr_910_p3`, the rings of black stones laid by "nobody knows whose hand", fits the brief.) | Contradicts in both. The original compendium snapshot does not contain the word "desolate" for the north *(search only)*. |
| 8 | Dardan was a large, important city in Lororotume; Lororotume is now a wasteland | `Battle of Dardan.md`: a battle that "left a wasteland behind"; "The battlefield's precise position on the map... not yet fixed"; proposed placement "the southern approaches of the Middle Lands". Neither a city of Dardan nor Lororotume appears anywhere in the vault. | `zin_chr_208` and `925`: "No map of this age marks the field, and the scholars do not agree where it lay"; `zin_chr_208` mentions only "the cities and fields around Dardan". State 905 Lororotume (`history/states/905-Western Middle Lands 11.txt`): owned by AEN, `state_category = rural`, `manpower = 118540`; `aenor_fall_realms.json` makes it part of released realm 21 with Tirozufas. | Contradicts in both (no city; Lororotume a populated Aenoran farm state). |
| 9 | The Golden King needs a personal name | `Golden King.md`: "personal name, exact years, relatives... have yet to be established". `history/middle_lands.json` (proposed): he is the ninth king of the House of Hornan (from 4A 1402), with Prince Eronel named heir by the Golden Court. | `AEN_zin_ruler` (`zin_realm_characters_l_english.yml` line 8): "The Golden King"; `zin_chr_706`, `515`, `603`: "No chronicle gives his own name". | Missing in both. |
| 10 | The Lost Cause is renamed the Golden Cause; it began in the Great Necromancer War and was not founded by the Golden King | `The Lost Cause.md` and `Golden King.md`: "The Golden King founds and first leads"; the original snapshot line 138 says the same (so this was the owner's earliest material). `Fourth Age Chronology.md` line 87: founded 4A 1741. No "Great Necromancer War" in the vault. | `zin_chr_1004`: "In 4A 1741 the Golden King founded the Lost Cause"; also `515`, `517`, `603`, `627`, `706`. "Lost Cause" appears in 33 English localisation files (about 125 strings, among them a whole ending, `zin_chr_627`, and the endings file); "Golden Cause" appears nowhere. | Contradicts in both. Which war the brief's "Great Necromancer War" names (Elzon's Second Age wars or the Third Age resistance) is not established anywhere. |
| 11 | Elzon nearly conquered the Magical Lands; ancient elven magic protected many realms; he founded many orc and goblin realms that still exist | `The Third Age of Aoaz.md`: he "cannot conquer the Magical Lands"; his advance "fails against elven resistance and Varner"; `Elzon.md`: alliances with orcs and goblins "without automatically ruling all such peoples". | `zin_chr_404`, `909`, `804`: "never conquered"; `zin_chr_405`: "his advance on them failed against the elves and Varner"; orcs and goblins appear as his garrisons (`401`, `402`), never as realms he founded; the orc realms of the Dark Lands are tied to Goldoroth's dark king (`511`, `814`) or "belong to nobody". No entry mentions ancient elven protective magic. | "Never conquered" agrees; "nearly", the elven wards and Elzon's orc and goblin foundations are missing. |
| 12 | Varner taught magic to followers who passed it on, helping people resist Elzon's curses; connect this to the Lantern Chain | `06 - Politics/Lantern Chain.md` (proposed): couriers, refuges and ward-keepers "organized with help from Varner and Golbran" to share ways of lifting the curse. `Varner.md`: "one practitioner among many traditions". | `zin_chr_406`, `504`: the Lantern Chain spreads "the ways of lifting the curse of the dead" and dissolves into village healers in 4A 4 to 60; no teaching lineage or school of Varner's followers. | Partly agrees (network exists, linked to Varner); the teaching tradition is missing. |
| 13 | The Great Hunt killed or drove out practitioners from Aenor; magic is feared; few practise openly | No "Great Hunt" and no persecution of magic in the vault. | No persecution in the Chronicles; `zin_chr_107`: "Many traditions of magic are practised in Aoaz". The only "Great Hunt" in the game is a Fearno focus (`zin_regional_fearno_the_great_hunt`, "The Great Hunt") about a winter hunt: a name collision. | Missing; name collision. |
| 14 | Aurevan's magic is held pure by his followers; Bastian is despised by many, admired by some | `Bastian.md`: "famous in the Middle Lands"; nothing on how he is regarded. | `zin_chr_710`, `504`, `107`: Bastian is "famous" or "famous throughout the Middle Lands" and nothing more; he appears in 28 English strings. | Missing; "famous" without the contempt the brief describes. |
| 15 | Aurevan never allied with Varner (Varner distrusted him); he intervened selectively with displays and illusions; his followers believe he saved the world from Elzon (the First Coming); no arbitrary magical catastrophe | `The Third Age of Aoaz.md`: "At the end of the age he genuinely helps save people from the catastrophe accompanying Elzon's death"; `The Last Tithe.md`: "Afrit's intervention shields people from the magical catastrophe"; `Afrit.md`: in the First Age he secretly gathered demons, spirits, men and elves against Volgan. No note mentions Varner's distrust; `Varner.md` line 17 has Varner aware of Aurevan's order against Einar (Fourth Age only). | `zin_chr_401_p5`: "a catastrophe came with his death. The Deliverer saved the people from it"; `zin_chr_408_p2`: "A magical catastrophe broke over the land; the Deliverer shielded the people from it"; `zin_chr_409`, `714_p6`, `502_p3`. "First Coming" appears nowhere. | Contradicts in both: the catastrophe is the very device the brief rejects; Varner's distrust and the selective displays are missing. |
| 16 | Aurevan rejects the Twelve; one true god, himself its prophet; predicts the Great Coming and the Reckoning; proposed his own calendar; his followers got one day in the common calendar | Owner source 14 November, K140: "there is only one god, and that god is through aurevan"; K141: "the twelve are false". `New Gods.md` records K141 ("Aurevan's creed calls the twelve false") but in the same note still says the Deliverer was "publicly recognized as a New God". `Aurevan the Deliverer.md`: "worshipped as a New God"; `Afrit.md`: proclaimed himself "King of Men and New God"; `Canon Policy.md`: "publicly worshipped as a New God". The feast instead of a month (24 October) is recorded; its name and date are unwritten. | `zin_chr_704`: "worshipped across Aoaz as a New God... the New God of Deliverance, Protection and Renewal"; `zin_chr_105`, `409`, `510` (the same title), `605` and `704` ("New God of Men"), `616`, `108`. "Great Coming", "First Coming", "one true god": nowhere. "Reckoning" exists only as the common calendar's name, "The Reckoning of the Twelve" (`reckonings.json`, `calendars.twelve.name`, and the bookmark and realm texts): a collision with the brief's eschatological Reckoning. No calendar of Aurevan's own. | Contradicts in the Chronicles and in most vault notes; only the two owner-source sections and one sentence of `New Gods.md` agree. The feast agrees in spirit with the "one day". |
| 17 | The East Lands lie outside Zol's influence | No vault note ties Zol to the East *(search only)*. | No Chronicle entry ties Zol to the East (`zin_chr_911`); `history/east_lands.json` has no mention of Zol. `zin_chr_726` says Kusven "covets all of Aoaz", which is a tale, not influence. | Agrees by silence. |

Further corrections from the brief that touch the Chronicles:

- **Triton's Islands (brief section 3):** the region is still "Triton's Islands" in `zin_chr_901`, `906` and the subtitles of the eleven realm entries 20057 to 20067; the islanders and their tongue are "Tritonic" (`zin_chr_1206_x1_p1`, `1207_x1_p2`, `zin_lname_tritonic`); a technology is "The Triton Charts" (`zin_tech_triton_charts`). No sea god exists: the only sea deity is Maelwen of "fair weather and safe waters" among the twelve (`pantheon.json`).
- **Corogon as the only loyal Aenorian settlement (brief section 5):** `zin_chr_513_p2` lists Corogon among the western realms that "resent its tariffs", and "every western court remembers that Aenor once tried to rule them". `Roots of the West Lands.md` line 36 makes Corogon the keeper of Aenor's sealed letter of claim, which fits loyalty, but no text calls it loyal.
- **Aenor's settlers in the West (section 5):** the Chronicles say the opposite emphasis: "The West Lands had peoples and kingdoms before Aenor's ships came... the West remembers the settler wars as theft" (`zin_chr_905`, `204`); nothing says that large parts of the West descend from Middle Lands settlers, and only the settler towns of the West are mentioned in passing (`zin_chr_905_p4`).

## 2. Contradictions inside the vault and the game

### The four Ages (arithmetic)

- 1A 1675 + 2A 2133 + 3A 1260 (proposed) gives 4A 1 = absolute year 5069 and 4A 1748 = 6816 (`reckonings.json`, `ages`). The sums are right.
- The Eldest Cairn's 7,436 stones in 4A 1748 (`Timeline.md`, `zin_chr_1202`) equal one stone for 620 BA plus 619 BA years plus 6,816: consistent, but only while the Third Age stays 1,260 years, which is a proposal.
- The Second Age (2,133) is the longest of the four only if the Fourth Age stays under 2,133; with the proposed end in 4A 1760 it does.
- The Fourth Age's proposed length (1,760, `Canon Policy.md`, `Ages of Aoaz.md`) and its proposed end in 4A 1760 (`Fourth Age Chronology.md` section V) are consistent with each other.
- The House of Harion "gave Aenor nineteen kings and fourteen centuries of peace, until... 4A 1401" (`history/middle_lands.json`): an average reign of about 74 years for men of the later ages (proposed data).
- `zin_chr_516_p1` and `920_p2`: the court laughed "because Volgan had been quiet for longer than Aenor had had kings". Aenor has had kings since 1A 1 (6,816 years); Volgan has been quiet at most since the Third Age. The sentence is false unless it means the restored kings of 4A 1.
- **The Golden King's death:** `Fourth Age Chronology.md` line 101 puts it in the eleventh month of 4A 1750; the owner (K143, 14 November): "historically yes, he would die in 1755". The chronology was not updated.

### Names and identities

- **Same realm, two names in one Chronicle:** Coldor's rival is "Isengard" in `zin_chr_508_p2` and `1001_p1` but "Melkgard" in `zin_chr_904_p2`; Noris's league partner is "Gondolin" in `zin_chr_508_p1` and `1001_p2` but "Naamis" in `zin_chr_911_p1`; the ice giants are "of Titanos" in `zin_chr_810` and `812` but "of Nivaros" in `zin_chr_904`; the western kingdom is "Gunwaith" in `zin_chr_510`, `513`, `602`, `801` but "Gunwyn" in `zin_chr_905` and `1207`; Aenor's isle realm is "Asgard" in `zin_chr_1002` but "Aenoro" in `zin_chr_903`. The realm names in game are MLK Melkgard, NAA Naamis, NIV Nivaros, GNW Gunwyn, ORH Aenoro (`zin_realms_l_english.yml`); the old forms are former labels (`roster.json`, Names and Retcons row "Borrowed names").
- The map's own place-name table maps the same old names differently from the realm roster: Isengard to "Minnolomak" and Gunwaith to "Bulligon" in `geography/name_table.json`, against Melkgard and Gunwyn in `roster.json`.
- **Volgan's Southern Dominion:** "Khorvrath, Dolon and Nezer" (`zin_chr_913`) against "Demon, Dolon and Nezer" (`zin_chr_1001`, `1008`); no realm called Demon exists, Khorvrath (KHO) does.
- **Umbravel's seat:** Šodolôro, with Furviatlon its harbour (`zin_chr_910`, `109`), against "Zol... whose seat is Furviatlon" (`zin_chr_1001_p3`) and the vault table `Great Powers and Relations.md` line 14.
- **Aenoro's status:** `zin_chr_903_p1` "a land held directly by the crown of Aenor under a Warden of the Isle" against `903_p2` "Aenoro counts among the dominions of the Oath and keeps its own law under the Charters".
- **The Deliverer's title:** "New God of Deliverance, Protection and Renewal" (`704`, `409`, `510`) and "New God of Men" (`605`, `704`) in the Chronicles against the owner's creed of one god working through Aurevan (K140); in the vault `Aurevan the Deliverer.md` still calls the name "proposed... not yet approved" while the owner himself uses "aurevan" in his 14 November words.
- **Aurevan's crown:** the Chronicles have him take "Aenor's crown openly" as "King of Aenor, First of His Name" (`605`, `704`); the owner (K140): "aurevan would not want to restore aenor when uniting the scattered realms. He would create the kingdom of light".
- **The twelve New Gods:** `New Gods.md` records the owner's acceptance of all twelve names and needs (24 October) and in its closing "Undecided" section says "The names of the twelve main New Gods and which need of mortals each answers... are unknown. Do not generate canon names". `Glernaen.md` says the same ("Its name, its place in the year and which need Glernaen answers are not yet decided") although the year begins with his month.
- **Glernaen and Yeldenne:** `Glernaen.md` (K141): "He is still a god and lives with Yeldenne"; owner answer K139: "Where Yeldenne and Glernaen live: One of the isles of myth"; elsewhere Yeldenne is a small town and its castle (Q-50, `zin_chr_926`). Whether Yeldenne is also a being is not stated anywhere I read *(unverified)*.
- **Volgan's fate:** the owner chose "Cast back to the Void" and "He can be called back" (14 November, K139 and K144); `Lao.md`: he "retreats to his power source when his body dies"; `Volgan.md` and the Chronicles (`621`, `626`, `1008`): "Whether his spirit survives is not known". Three statements.
- **The King of Demons:** named Ulgoch by the owner on 10 November (K119); `Canon Policy.md` still says "original name not chosen yet"; the Chronicles keep "no chronicle gives his name" (`717`, `921`, `305`, `808`) even in Afrit's entry, which tells of the King's pact-name and scar (`705`).
- **Devils:** owner, 10 November, round 5: first "Merge into one" (devil stops being a separate kind), then "they are their own race"; `Canon Policy.md` keeps the older wording; the Chronicles follow the last answer (`112`, `808`).
- **Kusven:** `zin_chr_726` says "What Kusven truly is, no chronicle tells", while `622`, `1101` and `1001` call him "a Great Spirit whom Zol made" (the later ones are gated, the first is not; `1001` is unlocked from the start).
- **Varner in the last war:** owner K149: Varner "wouldn't go past the mountains" himself; `zin_chr_618` and `710`: he came "to Aenor on a dragon" and died on the main battlefield of the Middle Lands. Possibly two different moments; not settled *(unverified)*.
- **Einar's road:** `Fourth Age Chronology.md` section V (Einar wakes 1749, West 1750, Islands 1751, Gala 1752, Yeldenne 1753, warns Aenor 1754) predates the owner's K133, K134 and K148 (Magical Lands and Varner, Mirolon, the Dark Lands, Lerendor, Zol's mainland, the dark elves, the East; Luisa met in Selen and travelling with him); the Chronicles (`601` to `609`) follow the older itinerary.
- **Status labels inside one note:** `Roots of the West Lands.md` opens "Adopted (owner, 31 October 2026; decision K68): every proposal in this note is established canon" and two lines later "Status: proposed... Nothing here is adopted". The same pattern may exist in the other roots notes *(not checked)*.
- **`Open Questions.md` is stale:** it still asks which brother is older and how Einar fell asleep (answered K119), asks for Velkhar's spirit and Edvoid (renamed Volgan, K146, and Kusven), uses "Zol's Mistake" for Umbravel, records the Q-01 answer "the gods' names... are still undecided" (answered the same day), and lists Goldoroth's dark king's taker as open (answered "Zol's shadow", K139).
- **Remnants in the vault itself:** `The Campaign of 4A 1748.md` line 32 "Asgard on Aenor Isle"; `Great Powers and Relations.md` line 13 lists "Asgard"; `Fourth Age Chronology.md` uses "Gunwaith" (lines 101 and 4A 1745).
- **Symbol clash:** Naisa, goddess of hope and fortune, bears "a six-rayed star" (`pantheon.json`), and Aurevan's religion's sign, the Auric, is a six-pointed star in a circle (K143).

## 3. Gaps

### Aenor's rulers and dynasties

Named rulers of Aenor in canon or Chronicle across about 6,816 years: **Aen** (1A 1), **Ein** (young First Age), **Ailar**, later Afrit (his brief usurpation), **Edran** (crowned 1A 1614 in the data, died early Second Age), **Harion** (4A 1), **Aurevan** (crowned late 4A, historical path) and **Einar** (4A 1760 proposed): seven names.
Unnamed rulers who are mentioned: the cousin who took the crown after Ailar, the king who died when the capital fell in 1A 1612, the last free king of 2A 2133 ("no chronicle tells the name", `zin_chr_311`), Harion's grandson of the Wall Accord (4A 96), and the Golden King (crowned 4A 1729).
The proposed dynasty list in `history/middle_lands.json` (not shown in any Chronicle entry) is: the Line of Aen (1A 1 to 1614, "four rival branches crowned within a single generation"), the House of Edran (1A 1614 to 2A 377), the House of Korvelan (2A 377 to 2A 2133), the House of Harion (4A 1 to 4A 1401, "nineteen kings") and the House of Hornan (4A 1402 onward; the Golden King is its ninth; heir Prince Eronel).
Empty spans: roughly 1A 50 to 1A 1612 (about sixteen centuries after Ein and the cousin, with no king named), 2A (Edran's death) to 2A 2133 (about two thousand years, one house name), the whole Third Age (no Aenoran crown by definition, and no named governor of Elzon's), and 4A 96 to 4A 1729 (about sixteen centuries with no king named).
`zin_chr_205`: "No chronicle tells the names, reigns and histories of the kings of Aenor between Aen and Edran"; the Chronicle states the gap rather than filling it.

### The old kingdoms inside Aenor

The only pre-Aen polities of the Middle Lands with any text are the Orran houses that came out of the drowned Low Country (`zin_chr_1202`, `20001`, `919`) and "older peoples of men whose names survive only in the Vale's hill-forts" (`zin_chr_20001_p1`).
No kingdom of the War of Men is named, no king who knelt at the Mantling is named, and `zin_chr_202` says "No chronicle tells... which kings stood on each side".
The 23 Middle Lands realms of `history/middle_lands.json` each have roots and dynasties (29 dynasties) *(read for Aenor and Selen only)*, but none is presented as an old kingdom absorbed into Aenor with a surviving identity, which is what the brief (section 5) asks for.

### The West Lands: conquest, settlement and the natives

- Conquest and settlement: one dated event, "The Western Settlements", 1A 640 (`history/middle_lands.json`, established), the settler wars in general terms (`zin_chr_204`, `905`), Kradlon's Unpaid Year 1A 912 and Corogon's sealed letter 1A 940 (`Roots of the West Lands.md`). No account of how far Aenor ruled, how long, or how it lost the West; `zin_chr_204_p5`: "No chronicle tells how far Aenor's early rule in the West Lands truly reached".
- Native peoples: the Gunwyn clans (from the Sunfields over the neck), the Erg clans by sea, the small folk, the dwarf holds, Lambin's pre-Aen field and Thenon's lowland folk (`Roots of the West Lands.md`). Their history between the First Age and the Fourth is the six age summaries of `history/west_lands.json` (46 to 70 words each).
- The brief's premise (much of the West descends from Middle Lands settlers; Aenor at its height held most of the West, the land beyond the Wall and parts of the East) is absent from vault and game.

### Regions outside the Middle Lands

Every region has a vault "Roots of..." note and a `history/<region>.json` with 4 to 7 age summaries of 33 to 119 words each, realm roots and dynasties (counts: Cold Lands 19 realms and 21 dynasties, Dark Lands 17 and 17, East Lands 18 and 21, Ember Lands 10 and 11, Islands of the South 8 and 8, Lands of the Sun 10 and 10, Magical Lands 11 and 11, North Lands 12 and 13, South Lands 2 and 2, Triton's Islands 11 and 11, West Lands 14 and 14, Umbravel 1 and 1).
Thin regions: the **South Lands** (two realms, 10 events, `Roots of the South Lands.md` 384 words), **Umbravel** (one realm, 9 events; nothing of what was there before Zol, which the brief wants unknown), the **Islands of the South** (32 events) and the **Lands of the Sun** (39 events; the Gala's origin in Lao is in the vault but not in the game).
Named figures exist only for the Middle Lands (8), East Lands (5), Ember Lands (4) and three regions with 2 each; the Cold, Dark, North, West and Triton's lands have none.
Half of the realms in the game have no Chronicle page: 156 of the 312 tags of `common/country_tags/01_zin_realms.txt` have a "Roots and Signs" entry, and the other 156 (the new realms, among them Daldar, Leimon, Talsel, Vardorn, Zhavokh and Barzoth) have none.

### The gods, the creation and the sea

- **The twelve New Gods:** names, needs and heraldic signs exist (`pantheon.json`, `zin_chr_105`); none has a myth, a temple tradition, a priesthood or a story. Only Glernaen has a role (Glo). The lesser New Gods have no names or number.
- **Creation myth:** none. The vault has the order of being (He Who Was, Is and Will Be; the Holy Seven; Old and New Gods) and `Lao.md`; `Holy Seven.md` and the Chronicle (`101`, `102`) say how the making happened is not told.
- **Lao** (owner, 10 November, K119: the land of the gods, the halls of immortal souls, the Gala's origin, Lerion's return) is absent from the Chronicles (0 occurrences); `zin_chr_620` calls the realm of the gods "Heaven", and `zin_faith_noon_pilgrimage_desc` says "the divine realm that mortals call Heaven".
- **The sea god behind Triton's Islands:** does not exist. The islanders' faith is "the wayfinders' faith" (`zin_ftext_tide_charts`); the name "Triton" has no in-world explanation.
- **The other seas:** the brief's examples (Sea of Aenor, Sea of Demons, Sea of the Great Leviathan, Heart of the World, Dulundur the Dark Sea) are absent from the Chronicles, which name the Crown Sea, the Pupor Sea, the Sea of Darkness, the Sea of Monsters, the Sea of Gods, the Kusmeel and the Rift Sea. Note that Dulundur is today a Dark Lands realm (DUL, `zin_chr_511`, `1001`), not a sea.

### Other gaps the brief names

- Parim's destruction and reconstruction; Dardan as a city and Lororotume's greatness and ruin.
- The Golden Cause from the Great Necromancer War to the Golden King.
- Elzon's orc and goblin realms and the ancient elven magic of the Magical Lands.
- Varner's teaching tradition, the Great Hunt and the fear of magic in Aenor.
- Aurevan's Third Age career, his religion's doctrines, institutions, divisions, the First Coming, the Great Coming, the Reckoning and his calendar.
- Aenor's fall into many small realms is told in the vault owner source (K138, K143) and in `aenor_fall_realms.json`, but not in the Chronicle.

## 4. The Chronicles as they are in the game

### Structure

- Thirteen categories (`tools/content/data/chronicle/categories.json`), listed in this order: The Order of Being (15 entries, 3,364 words), The Fallen Realms (7, 2,812), The First Age (10, 3,093), The Second Age (12, 3,719), The Third Age (9, 1,712), The Fourth Age (18, 3,344), The End of the Age (30, 5,519), Figures (26, 5,241), Peoples (18, 2,542), Lands and Places (26, 5,913), Roots and Signs (156 realm entries, 58,046), Realms and Orders (11, 2,300), Relics and Wonders (7, 1,463).
- 345 entries and about 99,000 words in `localisation/english/zin_chronicle_l_english.yml`: 189 lore entries (about 41,000 words) and 156 realm entries (about 58,000).
- Entries unlock from the start or by flags (`rev`, `hub`, `heir`, the story flags `F:zin_*`, story stages `S>=n`); many pages grow by conditional parts, so a player in one campaign sees only some of the text.
- Every paragraph in the source carries a status (established, proposed, mixed) and vault citations; the player sees no status, only the voice ("the scholars do not agree", "no chronicle tells").
- The Third Age, the age of 1,260 years and of Aurevan's rise, has the fewest words of any age (1,712).

### Quality problems

- **People and things named before or without introduction:** Hadric ("Hadric hung the crown in the beacon tower", `zin_chr_920_p1`, introduced only in the realm entry 20130); Sirael (`209`, before her entry `721`); Senra (`1206`); the Veiled (`1202`, before `919`); the Klungori Guard (`902`, before `918`); Gektor (`112`, no entry); Smash and the hobgoblin king (`511`, `814`, `815`); Goldoroth's dark king (no name, `511`, `594`); Taryn (only in `721`); the Netherborn and the Shachihata (`808`, `913`); Mp'E, Pertolor and the Watcher in the Hall (`1207`, `926`); Bastian (a name in three entries, `107`, `504`, `710`, never a page).
- **The 77 "no chronicle..." sentences** of the file, among them (Aen's birthplace, his death, his successor, the mother, the kings between Aen and Edran, the last free king, the Golden King's name and more) are exactly the gaps the brief asks to fill.
- **Repetition:** Varner's description ("a wise wizard of the Magical Lands, a Lesser Spirit in the form of an old man... can undo the curse") recurs almost word for word in `504`, `404`, `619`, `710`, `714`; Golbran's "small slate-grey servant of unknown origin" in six entries; Aen's birth, cloak and four hundred years in `701`, `203`, `802`, `201`; "a feast in his honour, not a month" in `704`, `705`, `105`, `409`, `616`, `501`; the Void-is-not-the-Nether-or-the-Abyss caveat in `115`, `305`, `307`, `818`, `921`, `922`, `1008`; the Golden Court's gilded halls in `515`, `916`, `1003`; the Mirolonese envoy laughed at in `516` and `920`; Parim's dates (`916`) repeat `502`, `503` and `506`.
- **Outdated statements (beyond section 1):** the borrowed names (appendix A); "Easterlings" (`zin_chr_204_p3` "sometimes called Easterlings", `206_p2` "Not every Easterling"); the realm entry key `lorien` (entry 708) and the story flags `zin_lorien_dead` used throughout, and the player-facing string "Guest of Lorien" (`common/scripted_effects/zin_einar.txt` line 299); the King of Demons without his name; Volgan's fate left open; "Heaven" for Lao; Einar's older itinerary.
- **Text that does not match the game:** "Demon" as a member of the Southern Dominion (`1001`, `1008`); "Gondolin", "Isengard", "Asgard", "Titanos" and "Gunwaith" where the game has other realm names; Corogon among the resentful western courts; Mirolon outside the Oath that the brief puts it in; Lororotume a farming state where the brief wants a wasteland.
- **The voice:** the entries read as careful reference prose but avoid narrative; long runs of "It is not known whether..." make several short entries (`110`, `807`, `809`, `813`, `818`) almost empty (65 to 125 words).
- **Golbran by name (brief: "do not mention Golbran by name in the passage where his individual significance does not justify it"):** every passage naming him is listed here; the likeliest target is the first.
  - `zin_chr_103_p3` (The Order of Being, unlocked from the start): "Only the Common Folk are mortal. Yet immortal does not mean unkillable. **Golbran does not age, and still he can die**; devils are bound to their bodies and can be slain." He is the example in a cosmological rule.
  - `zin_chr_403_p3` (The Long Occupation): "In the Hidden Preparations (1111 to 1235) the counterspells of **Varner and Golbran** spread, charities grew among the poor, and rival groups made ready to break Elzon's hold."
  - `zin_chr_406_p1` and `p2` (The Lantern Chain): "raised in the Third Age with the help of **Varner and Golbran**"; "Through its couriers the counterspells of **Varner and Golbran** reached far beyond the Magical Lands".
  - `zin_chr_405_p2` (The Black Roots): "**Varner and Golbran** helped undo the links or cut them."
  - `zin_chr_407_p1` (The War of Unbinding): "defenders who stood with **Varner and Golbran** destroyed or unbound the necromantic anchors".
  - `zin_chr_504_p2` (Varner's Unbinding): "the Lantern Chain, the network of couriers, hidden refuges and ward-keepers that **Varner and Golbran** had built in the Third Age".
  - `zin_chr_404_p1` and `p2`, `zin_chr_401_p2` and `p5`, `zin_chr_714_p4`: Golbran beside Varner and the elves resisting Elzon, and "Varner and Golbran outlived the age".
  - Justified by his role: `zin_chr_711` (his own page), `703`, `705`, `618`, `619`, `624`, `626`, `710`.

### Remnants of other settings and real myth

The full list (339 strings with file, key and sentence, and 78 unit-name strings counted) is appendix A.
Summary by name, in player-facing text:

- **Isengard** (Tolkien), 87 strings: the Coldor focus tree and the regional Isengard tree, the Cold Lands mechanic (`zin_cold_l_english.yml`, 20 strings, e.g. `zin_cold_isengard` "Isengard's Answer"), six game rules (`ZIN_RULE_COLD_ISENGARD...`), the leagues, lore events (`zin_lore.8`, `130`, `363`) and the Chronicle (`zin_chr_508`, `1001`).
- **Gondolin** (Tolkien, spelled so; the owner's "Gondollin"), 35 strings: the Noris focus tree (17), the regional Gondolin tree (15), `zin_lore.9.d`, and the Chronicle (`zin_chr_508`, `1001`).
- **Triton / Tritonic** (Greek myth), 30 strings: the region, its eleven realm subtitles, cultures and faiths, a technology, a company member, the leagues, the theatre name `ZIN_THEATER_TRITONS_ISLANDS`.
- **Asgard** (Norse myth), 20 strings: the Isle Houses' culture names ("Isle Houses of Asgard"), the regional Asgard tree, `zin_lore.357`, `zin_lastwar.20.d`, the Chronicle `zin_chr_1002`.
- **Titanos** (Greek), 22 strings: the ice giants' culture names, the regional Titanos tree, `zin_cold.52.d`, the Chronicle `810`, `812`.
- **Heaven** (real religion; the vault's realm is Lao), 13 strings: the regional Heaven tree (Yeni Alang's former label), `zin_chr_620`, `zin_faith_noon_pilgrimage_desc`.
- **Avalon** (Arthurian), 3 strings: `zin_lore.376.d`, the regional Avalon tree, the Stabilo tree.
- **Godland** (a borrowed label listed in Names and Retcons), 7 strings in the regional Godland tree.
- **The "-waith" names** (Tolkien's Sindarin suffix, retired by the owner): Gunwaith (Chronicle, lore, West events, the whole Gunwaith focus tree, 30 strings), Windwaith (the regional Windwaith tree, `zin_lore.362.t` "The Windwaith Regatta"), and 75 ship names plus division and operative names in `common/units/` (Albulanewaith, Herwaith, Lochwaith and the rest).
- **Hiloron** (the giants' retired label, not a borrowing), 7 strings: `zin_cname_hill_giants` "Hill Giants of Hiloron", `zin_aenor_peoples_of_the_concord_desc`, the Hiloron tree.
- **Easterling(s)** (Tolkien), 2 strings in the Chronicle (`204_p3`, `206_p2`).
- **Lorien** (Tolkien), the visible string "Guest of Lorien" (`common/scripted_effects/zin_einar.txt` line 299) and the Chronicle key `lorien` with its flags.
- **Real-world references:** "Jesus" in the super-event music credit `zin_se_afrit_dead` ("Cantata BWV 147: Jesus bleibet meine Freude", Bach); "Hell Forest" in `zin_zhavokh_veluthek_desc`; "Thrall" in five character and decision names (an English word; also a Warcraft name, not counted as a remnant).
- **Searched and not found in player text:** Gondor, Mordor, Rohan, Moria, Minas, Nazgûl, Sauron, Saruman, Gandalf, Rivendell, Olympus, Valhalla, Odin, Thor, Zeus, Poseidon, Azeroth, Tamriel, Skyrim, Faerûn, Waterdeep, Kingdom Rush and its places, and the retired ZIN labels Velkhar, Edvoid, Gorbatik, Eindil and Einendil. Tolkien names in `tools/content/data/` (`languages.json` lines 71 to 75, `bestiary.json` line 1701) are ban lists and notes, not text.
- **Source data:** the old names also stand in 56 data files under `tools/content/data/` (the geography tables, `events_world_einar_1.json`, `events_world_lore_*.json`, `mech_regions_cold.json`, `focus_art_cells.json`, `chronicle/entries/fourth_age.json` and others), so a fix in the localisation alone would be undone by the next build.

## 5. Artwork of the Chronicle pages

Every entry has a plate key (`zin_chr_<id>_plate`); 120 point to a plate of their own under `gfx/interface/zin/chronicle/plates/` (all files present), the rest show their category's plate.

- **Own plate (120 lore entries):** Order of Being 9 of 15, Fallen Realms 6 of 7, First Age 8 of 10, Second Age 9 of 12, Third Age 7 of 9, Fourth Age 13 of 18, End of the Age 21 of 30, Figures 9 of 26, Peoples 11 of 18, Lands 17 of 26, Orders 6 of 11, Relics 4 of 7.
- **Category plate only (69 lore entries):** 1001 The Crowns of Aoaz, 1003 The Golden Court, 1007 The Hidden Council, 1009 The Treaty of the Narrow Strait, 1011 The Red Wake, 101 He Who Was, Is and Will Be, 102 The Holy Seven, 108 Worship and Rank, 110 Those Who Serve Zol, 113 The Natures of Spirits, 115 The Void, 1104 The Ring of Doors, 1105 The Crown of Witnesses, 1106 The Bracelet of the First Seal, 1201 The Realms Before Aen, 205 The Long Weakening, 210 The Hidden Hand at Dardan, 303 The Wars of the Remnants, 306 Prophecies of the Return, 312 The Night of a Thousand Oaths, 403 The Long Occupation, 406 The Lantern Chain, 503 The Charters of Parim, 505 The Wall Accord, 507 The Union of the Leren Crowns, 510 The Blessed Centuries, 517 The Council's Decision, 601 The Man from the Ice, 602 The King Without a House, 604 The Plot Against the King, 608 The Ambush and the Hall of Horos, 609 The Unheeded Warnings, 612 The North Stands Apart, 618 The Return on the Dragon, 626 After the Coronation, 630 How the Age Ended, 702 Ein, 703 The Man from the Ice, 709 Horos, 710 Varner, 711 Golbran, 714 Elzon, 715 Roka, 716 Agon, 717 The King of Demons, 719 Merovan, 720 Sevrin, 721 The Free Banners, 722 Ithren and Maerul, 723 Vareth, 724 Defenders of the Second Age, 725 Arelon, 726 Kusven, 803 The Line of Aen, 807 The God Forest Keepers, 809 The Dwarves, 812 The Yeti, 813 Mycids and Arcanists, 815 Trolls and Ogres, 818 The People of the Abyss, 901 Aoaz, 903 Aenor Isle, 906 Triton's Islands, 912 The South Lands, 914 The Islands of the South, 919 Lands That Refuse the Crown, 922 The Abyss, 923 Furviatlon and Šodolôro, 925 The Field of Dardan.
- Of these, eleven have a plate subject written in the source data but fall back to the category plate in the game: 601, 602, 608, 609, 618, 703, 709, 710, 711, 714, 715 (the figures and the story scenes of Einar, Horos, Varner, Golbran, Elzon and Roka).
- **All 156 realm entries** use the one category plate `GFX_zin_chr_plate_cat_realms`.
- I did not view the pictures, so whether the existing plates fit the brief's "unique, relevant artwork" is not judged here.

## 6. Material for the novel about Einar

### Established (owner)

- Birth and line: son of Ein, son of Aen, House Aenaul; one of Ein's five sons, younger than Ailar; chosen heir because Ein saw Ailar's cruelty (K119, 10 November).
- The fall into the ice: Ailar forged a royal order sending Einar north on a false mission and paid men to ambush him on the ice; struck down and left in a glacier, kept in a death-like sleep by his First-Men blood; everyone believed him dead (K119).
- Appearance: black hair, blue eyes that glow slightly, helmet and light blue armour (K37, K39); extraordinary strength, unwilling to misuse it.
- Waking: in the late Fourth Age in the ice of the Cold Lands, found by local tribes, with no memory and no name; nobody knows his name, himself included, until Lerion shows him (K133). The brief: the novel starts with Einar waking in the ice.
- The road: south with West Lands travellers; peace-making and a brief western kingship; a storm-driven voyage to the Islands of the South; the Lands of the Sun and Lerion, who names him and sends him north with a ship, armour, a sword and a crew of western friends, southern islanders and Gala elves; the crew killed in an ambush set by Afrit; alone through the snow to Yeldenne; Horos dies giving him Glo and the blue sword; Afrit wounded there by Einar (`Einar.md`, `The Journey of Einar.md`).
- After Yeldenne: to the Magical Lands to speak with Varner, later to Mirolon to warn of Volgan; travels most of Aoaz: the Dark Lands (meets the dark lord there), Lerendor, Zol's mainland (not the isles), the dark elves, the Magical Lands, the East Lands; every leg has a reason; the gigantic mountains block the way to the Magical Lands (K133, K134).
- Companions: many, of many kinds (K133). Luisa of Selen joins him in Selen and travels with him in the Magical Lands, the East Lands and the mountains (K148); theirs is "a love that cannot be", because "he is not wholly mortal now" (K139, K144). Bastian knows of his arrival and saves him in an ambush after the mountain passage; that is their first meeting (K148, K149). Varner leads him toward the gates of the Great Wall and, knowing of Aurevan's order to ambush him there, takes him through a secret passage, not going past the mountains himself (K149, K164). In the mountains Einar meets one of the things the dwarves fled, "something older than the gods", and Glo's blinding light lets him and his companions barely escape (K145, K146).
- He is hunted by the Houses, bought lords, pact creatures and the faithful (K139); Afrit's spies find him only after Lerion (K133).
- The war and the end: returns with a dragon, Varner and Golbran; Volgan strikes him down; the New Gods revive him through Glo; he destroys Volgan's body; Kusven breaks the sword and drains him, and is wounded by a shard; Lerion dies forcing Kusven back (his soul returns to Lao); Afrit cuts off his arm and throws him from a cliff; he survives; in the palace with Luisa and Golbran he strips Afrit's artifacts and kills him; Golbran dies saving him; he puts on the Necklace of the Abyss, which keeps him alive (K139), and is crowned King of Aenor, ending the age; he unites the scattered realms of men realm by realm, by the sword where he must and at one great moot at the Moot Tree in Selen (14 November).

### Proposed (agents), not canon

- The western episodes (the Bridge of the Three Oaths, Girdon's Winter Ford, the Gunwaith trial, the King Without a House, `zin_chr_602`); the Mirror of First Rain; the island episodes of the drowned voices and the shrine naming Aen (`zin_chr_606`); the year-by-year dates of `Fourth Age Chronology.md` section V; Luisa's hidden band and the rescue from the ravine; the words exchanged with Horos and with Volgan (`608`, `619`); the gods' meeting in "Heaven" and Glernaen's question (`620`); the 128 Einar story events of `zin_einar_story_l_english.yml` (about 13,000 words: Old Siula's Tale, Master Aldovan's Rolls, The Troll Winter, The Lamp in the Gap, The Still Court, The Rite at Nyelakraniel and more), which are game text built on proposals.

### Blank

- His personality beyond restraint and strength, his voice, his memories of the First Age, his feelings for his father and brothers, what he remembers and when; what he is called before Lerion; which arm he loses; what the gods' gift and the necklace do to him afterwards; the dark lord he meets in the Dark Lands; the reasons for each leg of the road; the companions other than Luisa, Varner, Golbran, Bastian and the lost crew; the order of the journey after Yeldenne.

### The cast around him

Afrit/Aurevan (brother and antagonist), Ein (father, dead), Lerion, Horos, Varner, Golbran, Luisa of Selen, Bastian, Volgan, Kusven (Zol unseen), the Golden King (unnamed), Merovan (proposed), Sevrin (proposed), Mogochk and Ulgoch (Afrit's past), the dragon (unnamed), the tribes who found him (unnamed; the event text names an Old Siula, proposed).

### Narrative already written

- No novel, chapter or narrative draft exists in the repository (`docs/plans/story/` holds eight implementation handoffs of 2,000 to 4,900 words each, about soft-locks, AI, wiring and owner answers, not prose).
- Narrative-like text exists as game text: the 30 "End of the Age" entries and the Einar entries of the Chronicle, the Einar story events, `The Fourth Age of Aoaz.md` (7,414 words, a historical account) and `The Last Battle in the Palace.md`. These are chronicle prose, not scenes.

## 7. Standing open questions to the owner

From `docs/lore/vault/09 - Development/Open Questions.md` (unchecked items only; "answered" marks those settled later or by the brief):

- Which brother is older and why Ein refused Afrit: **answered** (K119).
- How, where and when Einar was put to sleep, and why he lost his memory: **answered** for how (K119); where exactly and the memory loss remain open.
- How the brothers' long lives work across four ages: open.
- Who is their mother, and what became of Ein's and Aen's other children: **partly answered** by the brief (the mothers do not matter; several wives) and K139 (the lead may name Ein's wife and sons).
- Are the Ainu a people, a lineage or a name for the ancient men: open.
- Is the Third Age 1,260 years right: open.
- How long the Fourth Age lasts; is 1,760 right: open.
- Where Dardan, Castle Yeldenne, the palace battle and Einar's western kingdom lie: **Dardan answered** by the brief (a city in Lororotume); Yeldenne placed by Q-50 (Pertolor's land); the others open.
- Where the western fleets cross and which eastern kings join Afrit: open.
- Names and institutions of Elzon's regime, Varner's network and Afrit's council: open (Lantern Chain and Hidden Council are working names); the brief asks to connect Varner's teaching to the Lantern Chain.
- Does Afrit attain a true divine rank: **answered in substance** by K140 and the brief (he claims to be the prophet of one god, not a god).
- What Glo gives Einar and what remains after the sword breaks: open.
- How Zol can manifest and what remains of him: open (why he stays away answered "all three", K139).
- Is Volgan's spirit destroyed: **answered** ("Cast back to the Void", "He can be called back", K139 and K144).
- What the Necklace can do and whether it corrupts Einar: **partly answered** ("It keeps him alive", K139).
- Roka's fate and the name of the rhinoceros-headed people: open.
- Are the Void, Nether, Abyss and Afrit's realm separate: open.
- Approve or replace Aurevan: **answered in use** (the owner writes "aurevan" himself, 14 November, and in the brief).
- Approve or replace Harion, Sevrin and Merovan: open.
- Golbran's origin: **answered** ("Unknown, kept a mystery", K139).
- What becomes of the Golden King's faction, Afrit's followers and the invaders after the coronation: partly ("The lamps go out", "It outlives him", "Zealots fight on", K143).
- What the Fifth Age is: open.
- Does "immortal" mean "does not age" for every order: open.
- How Kusven's feeding on souls relates to Zol's claim on the dead: open.
- Does the Oath keep 26 members without Hirolon: open (the game has 18 `add_to_faction` members; the Chronicle says 26).
- Where Aenor Forest lies, and the new names of the walking tree people, the flower creature and the small folk: **partly answered** (the Baelim, `zin_chr_902`); the flower creature and the small folk's own name open.
- What broke Tarkia's bridge; the Kalioth provinces beyond the Melty Pass; who ordered the Letting-In of the Sea; what lies below the Sea of Monsters; the Grey Breath in the Square: **kept mysteries by owner decision** (K64), not questions.
- The dwarves' first homeland: **answered** ("Under the Great Wall", K139); the Chronicles still say no chronicle tells (`809`, `1205`).
- The name of Goldoroth's dark king: open. Whose magic took him: **answered** ("Zol's shadow", K139); can he be freed: **answered** (yes, by Einar or Glo, K144). The Volcano Clans' place and the dark king's stance toward Volgan: open.

From `docs/zin-handoff/OWNER-QUESTIONS.md`, "Still open" (asked 24 October 2026), Q-31 to Q-61: all thirty carry a working answer "labelled proposed" in the file, not an owner answer; most are map or gameplay questions.
The lore-bearing ones: Q-31 Yeldenne's capital "Simoto" (moot since Q-50 retired the realm), Q-33 whether dwarf councils change ideology, Q-34 Kunhrim's Iron Charter, Q-39 the small folk's names (Bykkwyn, Tirim) in text, Q-45 to Q-49 the King of Demons' bargain with Nafeher, the freed demon realms, who performs the lava rite, the house of Agon and the Nether's stance, Q-51 Lerendor's North as one realm.
The rest (Q-35 to Q-38, Q-40 to Q-44, Q-52 to Q-61) are placement and mechanic questions outside this audit.
None of them is answered by the brief.

## Established / corrected by owner / invented by agents

| Established (owner, standing) | Corrected by the owner (the correction is the canon) | Invented by agents (proposed) |
| --- | --- | --- |
| Four Ages: 1A 1,675 years, 2A 2,133 (longest), 3A at least 1,200, 4A more than 1,000 | Men never had divine power (brief; against "godlike" in vault and game) | 3A = 1,260 and 4A = 1,760 years; all 4A dates except 4A 1748 |
| Aen, First of His Name, born of magic without a father, lived over 400 years, hundreds of sons, House Aenaul; unifier like Bismarck (K123) | Aen came from Aenoro Isle under the gods' guidance, Glernaen granting power (brief) | The Mantling, the Peace of the One Crown, the Roads of Aen, the Charter of the Free Banners |
| Ein, Ailar/Afrit and Einar; Ailar's crimes, cell, coup, Nether, Ulgoch, Mogochk (K119) | The mothers do not matter; several wives (brief) | The dynasties of Edran, Korvelan, Harion and Hornan; Prince Eronel |
| Volgan: Great Spirit, Ember Lands, invades Mirolon, takes the capital, banished at Dardan; appearance (K104, K146) | Parim destroyed by Volgan and rebuilt (brief; against "captured") | The Thirteen Days of Dardan, Ithren and Maerul, Vareth, the Free Banners' captains |
| Edran's Grand Alliance and failed Ember Lands invasion; the Elven Refusal | Dardan a great city of Lororotume, now a wasteland (brief) | The Ash Networks, the Pale Regency, the Black Roots, the War of Unbinding, the Last Tithe |
| Elzon: Great Spirit, Great Necromancer, frees Volgan, borrows Zol's magic, conquers Aenor 2A 2133, dies for ever | Elzon nearly conquered the Magical Lands; elven magic; his orc and goblin realms (brief) | The Lantern Chain as a name and its dissolution; the Houses of the First Light; the Worshipdom's founding date |
| Varner, Lesser Spirit; Golbran, ageless, mystery (K139); both die in the last war | Varner's teaching lineage; the Great Hunt; magic feared in Aenor (brief) | Harion of Selen, Merovan, Sevrin, Arelon and the Second Age captains |
| Zol, sole Old God in Aoaz, Umbravel, Kusven his servant; Zol never takes the field | The north was not desolate before Zol (brief; against "already desolate") | The Count of the Wells and the other local reckonings |
| Twelve New Gods with names and needs; Glernaen mightiest; Glo his might (K141) | Mirolon in the Oath of Parim, sworn to watch Volgan (brief) | The deep-past realm notes' details beyond the owner's K64 dates |
| Afrit's hidden rule, the necklace via a thief, the Golden King murdered | Aurevan: prophet of one god, the twelve false, the Kingdom of Light, not Aenor (K140, brief) | The Golden Court district, the Toll Quarrel, the Treaty of the Narrow Strait, the Truce of the Grey Ford |
| The Golden King: vain, weak, Aurevan's puppet; dies historically in 1755 (K139, K143) | The Golden Cause, older than the Golden King (brief; against "founded by") | The Four Camps of the succession |
| Einar's road and the last war (K133, K134, K148, K149, K164) | No arbitrary catastrophe at Elzon's death; the First Coming as belief (brief) | The western episodes, the Mirror of First Rain, the island episodes, the gods' meeting scene |
| Lao, the halls of souls, the Gala from Lao, Lerion's return (K119) | The Golden King needs a name; Triton's Islands renamed after a sea god of Aoaz's own (brief) | The 128 Einar story events and their named minor characters |
| Borrowed names to be replaced (Names and Retcons, 24 October) | East Lands outside Zol's influence (brief) | The 156 realm roots of the new realms are proposals in `Roots of the New Realms (proposed).md`; the K67 roots were adopted (K68) |

## Appendix A: remnants of other settings and retired labels in player-facing text

Pattern: Gondolin, Isengard, Triton and Tritonic, Asgard, Avalon, Titanos, every "-waith" name, Lorien, Easterling(s), the Shire, Godland, Tol Hithi, Heaven, Hell, Jesus, Christ, Satan, Olympus, Valhalla, Leviathan, Thrall and the Tolkien, Warcraft, Elder Scrolls, D&D, Greek and Norse names listed in section 4, plus the retired ZIN labels Hiloron, Velkhar, Edvoid, Gorbatik, Eindil, Einendil.
Searched in every value of `localisation/english/*.yml` (split into sentences) and every quoted string of `events/`, `common/`, `history/` and `interface/`.
Unit-name strings in `common/units/` are counted at the end, not listed.

| File | Key or line | Name | Sentence |
| --- | --- | --- | --- |
| common/scripted_effects/zin_einar.txt | line 299 | Lorien | Guest of Lorien |
| history/units/ADE_world.txt | line 41 | Selewaith | Selewaith |
| history/units/BLO_world.txt | line 61 | Dolemurewaith | Dolemurewaith |
| history/units/DLB_world.txt | line 119 | Dranulanewaith | Dranulanewaith |
| history/units/FNG_world.txt | line 48 | Selewaith | Selewaith |
| history/units/HRN_world.txt | line 74 | Dolemurewaith | Dolemurewaith |
| history/units/KRA_world.txt | line 60 | Lorulanewaith | Lorulanewaith |
| history/units/KRA_world.txt | line 62 | Dumekragewaith | Dumekragewaith |
| history/units/KVI_world.txt | line 32 | Dranelitewaith | Dranelitewaith |
| history/units/LEN_world.txt | line 39 | Talewaith | Talewaith |
| history/units/LEN_world.txt | line 40 | Tolimewaith | Tolimewaith |
| history/units/LER_world.txt | line 126 | Lanewaith | Lanewaith |
| history/units/OLE_world.txt | line 166 | Gildanewaith | Gildanewaith |
| history/units/OST_world.txt | line 147 | Kragewaith | Kragewaith |
| history/units/PLL_world.txt | line 37 | Tolimewaith | Tolimewaith |
| history/units/RAE_world.txt | line 41 | Karunewaith | Karunewaith |
| history/units/RAE_world.txt | line 43 | Tolimewaith | Tolimewaith |
| history/units/RAE_world.txt | line 48 | Sirewaith | Sirewaith |
| history/units/RAE_world.txt | line 50 | Selewaith | Selewaith |
| history/units/REN_world.txt | line 65 | Nimedaelewaith | Nimedaelewaith |
| history/units/SAO_world.txt | line 94 | Dumekartanewaith | Dumekartanewaith |
| history/units/SEI_world.txt | line 38 | Talewaith | Talewaith |
| history/units/TLV_world.txt | line 77 | Koronewaith | Koronewaith |
| history/units/VND_world.txt | line 38 | Otetumewaith | Otetumewaith |
| history/units/VND_world.txt | line 39 | Tirekragewaith | Tirekragewaith |
| zin_chronicle_l_english.yml | zin_chr_1001_p1 | Isengard | Coldor rules the frozen interior and western ports of the Cold Lands from Fandanar and leads the Kept Fire with Horidor, and Isengard is its rival. |
| zin_chronicle_l_english.yml | zin_chr_1001_p2 | Gondolin | In the East Lands, Noris rules from Furvior and holds the Eighth Well with Gondolin, and Stabilo rules from Postondoroth and holds the Bronze Ox with Drak; each is the other's rival on the southern trade roads. |
| zin_chronicle_l_english.yml | zin_chr_1002_p1 | Asgard | From Parim it rules the plains, forests, mountains and Great Lake of the Middle Lands, and Aenor Isle with Asgard lies off its west coast. |
| zin_chronicle_l_english.yml | zin_chr_1002_p2 | Asgard | Aenor leads the Oath of Parim of twenty-six chartered dominions, among them Selen, Kilinti, Kingson, Konori, Hunhun, Asgard and Herez. |
| zin_chronicle_l_english.yml | zin_chr_1206_x1_p1 | Tritonic | The league's own name was Margorodai, the sea-road in the Tritonic tongue. |
| zin_chronicle_l_english.yml | zin_chr_1207_x1_p2 | Tritonic | When the fields failed its people went three ways: south over the neck, where they became the Gunwyn clans of the West Lands; west by sea to the arcs, where they became the Tritonic islanders; and into the Long Dark, where the clans who stayed became the Co... |
| zin_chronicle_l_english.yml | zin_chr_20057_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20058_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20059_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20060_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20061_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20062_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20063_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20064_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20065_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20066_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_20067_sub | Triton | Triton's Islands · Realm |
| zin_chronicle_l_english.yml | zin_chr_204_p3 | Easterlings | Its traders reached the peoples of the East Lands, sometimes called Easterlings, and roads to more distant peoples. |
| zin_chronicle_l_english.yml | zin_chr_206_p2 | Easterling | Not every Easterling, southerner, Dark Lands people or monster joined him. |
| zin_chronicle_l_english.yml | zin_chr_508_p1 | Gondolin | The East Lands became the richest region of Aoaz and remain the most divided, for Alerhia, Miaed, Erco and Plutondo are great kingdoms in their own right.\n\nNoris rules from Furvior and holds the Eighth Well with Gondolin, and Stabilo rules from Postondoro... |
| zin_chronicle_l_english.yml | zin_chr_508_p2 | Isengard | Isengard refused and has been Coldor's enduring rival ever since. |
| zin_chronicle_l_english.yml | zin_chr_508_p2 | Triton | In 4A 702 the Triton islanders charted the sea that their island arcs enclose and sold their charts to every crown. |
| zin_chronicle_l_english.yml | zin_chr_510_p2 | Gunwaith | The orc clans of the Fire-Mountain acclaimed their first Warking under Goldoroth's dark king, a temple-state of the Deliverer grew in the Zilin Hills, Volgan's strength returned in the south, and the West Lands fell into the Gunwaith–Girdon wars. |
| zin_chronicle_l_english.yml | zin_chr_513_p1 | Gunwaith | In 4A 1702 the Gunwaith–Girdon wars divided the West Lands. |
| zin_chronicle_l_english.yml | zin_chr_513_p1 | Gunwaith | The fighting went on along their border for half a century, and the crowns between the two kingdoms could not stop it alone.\n\nIn 4A 1745 Gunwaith and Girdon signed the Truce of the Grey Ford, and the West Lands were quiet for the first time in a generation. |
| zin_chronicle_l_english.yml | zin_chr_513_short | Gunwaith | The Gunwaith–Girdon Wars |
| zin_chronicle_l_english.yml | zin_chr_513_title | Gunwaith | The Gunwaith–Girdon Wars |
| zin_chronicle_l_english.yml | zin_chr_513_x1_p1 | Gunwaith | Gunwaith and Girdon took up their old quarrel at the ford, and the West Lands were at war with themselves again. |
| zin_chronicle_l_english.yml | zin_chr_602_p1 | Gunwaith | The stranger's road through the West Lands ran by the Bridge of the Three Oaths, Girdon's Winter Ford and the courts of Gunwaith, and at each the tale of him grew. |
| zin_chronicle_l_english.yml | zin_chr_602_p1 | Gunwaith | Western courts heard that he did not ask to stand above the law of the lands he crossed.\n\nEvery western court remembered that Aenor had once tried to rule them, and the old quarrel of the Grey Ford between Gunwaith and Girdon was never far from war. |
| zin_chronicle_l_english.yml | zin_chr_620_p1 | Heaven | Struck down by Volgan, Einar's spirit reached a realm of the gods, which he understood as Heaven. |
| zin_chronicle_l_english.yml | zin_chr_801_p1 | Gunwaith | The earliest of them were stronger, longer-lived and more gifted in magic than the men of later ages.\n\nMany peoples of men live in Aoaz: the peoples of the Middle Kingdom, the Dondor Brutes, the camel warriors of Noris, the clans of Gunwaith, the wardens ... |
| zin_chronicle_l_english.yml | zin_chr_810_p1 | Titanos | It is not one of Aenor's chartered dominions, and it treats with Aenor from outside the Charters.\n\nIn the Cold Lands live the ice giants of Titanos. |
| zin_chronicle_l_english.yml | zin_chr_812_p1 | Titanos | The Cold Lands are the largest landmass of Aoaz and the least known, and they reach west and north beyond the known lands.\n\nLike the tribes, the ice giants of Titanos and the free towns of the coast, the yeti of the Cold Lands live by trade, herding and h... |
| zin_chronicle_l_english.yml | zin_chr_901_p1 | Triton | The regions are the Cold Lands, the West Lands, Triton's Islands, the North Lands, the Dark Lands, the Middle Lands with Aenor Isle off their west coast, the Magical Lands, Umbravel, the East Lands, the South Lands, the Ember Lands, the Islands of the South... |
| zin_chronicle_l_english.yml | zin_chr_906_p1 | Triton | Triton's Islands lie west of the West Lands and arc around the Pupor Sea. |
| zin_chronicle_l_english.yml | zin_chr_906_short | Triton | Triton's Islands |
| zin_chronicle_l_english.yml | zin_chr_906_title | Triton | Triton's Islands |
| zin_cold_l_english.yml | zin_cold.21.d | Isengard | Those who ate from Isengard's remembered Isengard. |
| zin_cold_l_english.yml | zin_cold.30.d | Isengard | It asks Isengard to swear to the Kept Fire as one hall among the halls, keeping its warlord, its forts and its own justice. |
| zin_cold_l_english.yml | zin_cold.31.d | Isengard | Isengard's banners have been seen at the March Forts, and the warlord's riders say aloud what they want: the high pass, the toll, and an end to the Winter Crown's pretensions. |
| zin_cold_l_english.yml | zin_cold.31.t | Isengard | Isengard Rides to the Forts |
| zin_cold_l_english.yml | zin_cold.32.d_coldor | Isengard | Coldor's banners hold the pass, and Isengard's warlord has sent riders to ask what terms the Winter Crown would grant. |
| zin_cold_l_english.yml | zin_cold.32.d_isengard | Isengard | Isengard's banners hold the pass, and the Winter Crown has learned the price of its pride. |
| zin_cold_l_english.yml | zin_cold.52.d | Titanos | Envoys from Fandanar have walked three days up the road of the giants to Titanos, bringing barrels and a long speech. |
| zin_cold_l_english.yml | zin_cold_accord_desc | Isengard | Every steading leans a little toward Fandanar or toward Isengard, and the winters decide how far. |
| zin_cold_l_english.yml | zin_cold_bread_for_isengard | Isengard | Bread for Isengard |
| zin_cold_l_english.yml | zin_cold_bread_for_isengard_desc | Isengard | For ninety days Isengard's calm improves, and its defiance wears down by the day. |
| zin_cold_l_english.yml | zin_cold_bread_for_isengard_desc | Isengard | In a hard winter Fandanar sends grain over the March Forts to the people of Isengard, who are cold and hungry and do not much care whose carts they are. |
| zin_cold_l_english.yml | zin_cold_bread_from_fandanar_desc | Isengard | Nobody in Isengard says thank you; everybody eats. |
| zin_cold_l_english.yml | zin_cold_isengard | Isengard | Isengard's Answer |
| zin_cold_l_english.yml | zin_cold_isengard_desc | Isengard | Every clan that eats at Isengard's table is a clan that will not kneel at Fandanar's. |
| zin_cold_l_english.yml | zin_cold_isengard_desc | Isengard | The warlord of Isengard cannot match the Winter Crown's granaries, so he matches its gifts. |
| zin_cold_l_english.yml | zin_cold_isengard_feeds | Isengard | Isengard Feeds the Steadings |
| zin_cold_l_english.yml | zin_cold_isengard_feeds_desc | Isengard | Isengard cannot feed everyone, but it can feed the steadings that matter. |
| zin_cold_l_english.yml | zin_cold_tt_isengard_feed | Isengard | The target is fed by Isengard this winter: its lean toward Isengard grows by §Y15§!, its calm improves, and the Winter Moot will remember it. |
| zin_cold_l_english.yml | zin_cold_tt_room_to_lean_isengard | Isengard | The target does not yet lean wholly toward Isengard. |
| zin_cold_l_english.yml | zin_cold_winter_gifts_desc | Isengard | Isengard's riders carry furs, mead and a warlord's compliments to a steading. |
| zin_company_l_english.yml | zin_co_hesios_desc | Triton | A chart-keeper of Triton's Islands, who knows the northern lanes. |
| zin_cultures_l_english.yml | zin_cname_hill_giants | Hiloron | Hill Giants of Hiloron |
| zin_cultures_l_english.yml | zin_cname_ice_giants | Titanos | Ice Giants of Titanos |
| zin_cultures_l_english.yml | zin_cname_isle_houses | Asgard | Isle Houses of Asgard |
| zin_cultures_l_english.yml | zin_ctext_chart_islanders | Triton | Wayfinders and chart-houses of Triton's Islands. |
| zin_cultures_l_english.yml | zin_ctext_isle_houses | Asgard | Seafaring houses of Asgard, led by their eldest women. |
| zin_cultures_l_english.yml | zin_culture2_hill_giants | Hiloron | Kin: Hill Giants of Hiloron |
| zin_cultures_l_english.yml | zin_culture2_hill_giants_desc | Hiloron | A lesser share of this realm keeps the ways of Hill Giants of Hiloron. |
| zin_cultures_l_english.yml | zin_culture2_ice_giants | Titanos | Kin: Ice Giants of Titanos |
| zin_cultures_l_english.yml | zin_culture2_ice_giants_desc | Titanos | A lesser share of this realm keeps the ways of Ice Giants of Titanos. |
| zin_cultures_l_english.yml | zin_culture2_isle_houses | Asgard | Kin: Isle Houses of Asgard |
| zin_cultures_l_english.yml | zin_culture2_isle_houses_desc | Asgard | A lesser share of this realm keeps the ways of Isle Houses of Asgard. |
| zin_cultures_l_english.yml | zin_faith_noon_pilgrimage_desc | Heaven | The Lands of the Sun are the nearest place to the divine realm that mortals call Heaven. |
| zin_cultures_l_english.yml | zin_ftext_isle_tide | Asgard | The ancestor-faith of Asgard, kept by the tide-mothers. |
| zin_cultures_l_english.yml | zin_ftext_tide_charts | Triton | The wayfinders' faith of Triton's Islands. |
| zin_cultures_l_english.yml | zin_lname_tritonic | Tritonic | Tritonic |
| zin_decisions_kinds_a_l_english.yml | zin_kind_lone_powers_take_a_thrall | Thrall | Take a Thrall |
| zin_einar_story_l_english.yml | zin_einar.157.d | Gunwaith | Gunwaith's thanes and Girdon's wardens eat at one table at the ford for the first time in fifty years. |
| zin_einar_story_l_english.yml | zin_einar.22.b_tip | Gunwaith | He is held half a year, and Gunwaith is not thanked for it. |
| zin_einar_story_l_english.yml | zin_einar.22.d | Gunwaith | The stranger beat three champions hired by a Gunwaith thane to settle a quarrel with a neighbour. |
| zin_einar_story_l_english.yml | zin_einar.22.t | Gunwaith | Judgment in Gunwaith |
| zin_einar_story_l_english.yml | zin_einar.23.d | Gunwaith | From the Bridge of the Three Oaths to the courts of Gunwaith, people speak of [zin_loc_einar], who makes peace and asks for nothing. |
| zin_einar_story_l_english.yml | zin_einar.30.d | Gunwaith | Gunwaith and Girdon are fighting at the Grey Ford again, and the crowns between them cannot stop it alone. |
| zin_einar_story_l_english.yml | zin_einar.31.d | Gunwaith | A border feud at the Grey Ford threatens the truce that Gunwaith and Girdon signed five years ago. |
| zin_focus_aenor_l_english.yml | zin_aenor_a_golden_peace_desc | Gunwaith | Envoys carry gold to Lerendor and Gunwaith with the offer of a long truce. |
| zin_focus_aenor_l_english.yml | zin_aenor_asgard_isle | Asgard | The Isle of Asgard |
| zin_focus_aenor_l_english.yml | zin_aenor_asgard_isle_desc | Asgard | Off the western coast lies the isle of Asgard, whose houses have sworn to the crown since the first charter. |
| zin_focus_aenor_l_english.yml | zin_aenor_league_of_free_crowns_desc | Gunwaith | Letters go to Mirolon, Lerendor and Gunwaith. |
| zin_focus_aenor_l_english.yml | zin_aenor_peoples_of_the_concord_desc | Hiloron | Kilinti's ents, the giants of Hiloron and the riders of Hunhun are invited to Parim as guests, not subjects. |
| zin_focus_coldor_l_english.yml | zin_coldor_border_forts_of_coldor_desc | Isengard | Coldor raises its own line of stone keeps opposite Isengard's towers. |
| zin_focus_coldor_l_english.yml | zin_coldor_charter_for_isengard | Isengard | A Charter for Isengard |
| zin_focus_coldor_l_english.yml | zin_coldor_charter_for_isengard_desc | Isengard | A charter is drawn that lets Isengard keep its warlord, its forts and its law, and asks only that it sit with the Kept Fire. |
| zin_focus_coldor_l_english.yml | zin_coldor_count_isengards_forts | Isengard | Count Isengard's Forts |
| zin_focus_coldor_l_english.yml | zin_coldor_crown_of_850_desc | Isengard | Isengard remembers the oath too, and remembers refusing it. |
| zin_focus_coldor_l_english.yml | zin_coldor_crown_of_850_tip_1 | Isengard | Isengard remembers it too. |
| zin_focus_coldor_l_english.yml | zin_coldor_envoys_to_isengard | Isengard | Envoys to Isengard |
| zin_focus_coldor_l_english.yml | zin_coldor_envoys_to_isengard_desc | Isengard | The Queen's envoys cross the march under a white flag, with gifts for Isengard's warlord. |
| zin_focus_coldor_l_english.yml | zin_coldor_giants_on_the_passes_desc | Titanos | Giants of Titanos stand watch on the high passes, taller than the watchtowers and unimpressed by raiders. |
| zin_focus_coldor_l_english.yml | zin_coldor_isengard_must_kneel | Isengard | Isengard Must Kneel |
| zin_focus_coldor_l_english.yml | zin_coldor_isengard_must_kneel_desc | Isengard | Isengard's last refusal ends the Queen's patience. |
| zin_focus_coldor_l_english.yml | zin_coldor_isengard_question | Isengard | The Isengard Question |
| zin_focus_coldor_l_english.yml | zin_coldor_isengard_question_desc | Isengard | Isengard refused the oath of 850 and has kept its borders with pride ever since. |
| zin_focus_coldor_l_english.yml | zin_coldor_isengard_swears | Isengard | Isengard Swears |
| zin_focus_coldor_l_english.yml | zin_coldor_isengard_swears_desc | Isengard | Isengard's warlord rides to Fandanar and kneels, stiffly, before the Queen. |
| zin_focus_coldor_l_english.yml | zin_coldor_kin_of_the_north_desc | Isengard | Isengard's hearths are fed from Coldor's stores and its walls mended with Coldor's iron. |
| zin_focus_coldor_l_english.yml | zin_coldor_marriage_across_the_march_desc | Isengard | A match is proposed between the house of Fandanar and the house of Isengard. |
| zin_focus_coldor_l_english.yml | zin_coldor_the_frost_kings_hall_desc | Titanos | Messengers with gifts climb to the hall of the ice giants of Titanos. |
| zin_focus_coldor_l_english.yml | zin_coldor_the_iron_hand_desc | Isengard | The Queen resolves that Isengard will be brought to the Kept Fire by force of arms if it will not come by choice. |
| zin_focus_coldor_l_english.yml | zin_coldor_the_open_hand_desc | Isengard | The Queen resolves to offer Isengard a place at the table, with no condition but peace. |
| zin_focus_coldor_l_english.yml | zin_coldor_the_windwaith_question | Windwaith | The Windwaith Question |
| zin_focus_coldor_l_english.yml | zin_coldor_the_windwaith_question_desc | Windwaith | Windwaith's harbours rival Coldor's on the same coast. |
| zin_focus_coldor_l_english.yml | zin_coldor_walls_of_isengard | Isengard | The Walls of Isengard |
| zin_focus_coldor_l_english.yml | zin_coldor_walls_of_isengard_desc | Isengard | Isengard's keeps stand on high stone, and the Host must take them one by one. |
| zin_focus_coldor_l_english.yml | zin_coldor_walls_of_isengard_spirit | Isengard | The Walls of Isengard |
| zin_focus_coldor_l_english.yml | zin_coldor_walls_of_isengard_spirit_desc | Isengard | The Host breaks itself on Isengard's keeps and grows stronger for it. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith.3.b | Gunwaith | Gunwaith is not for sale. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith.3.d | Gunwaith | A chest of coin has come from Parim, with a letter hoping that Gunwaith will find the court's friendship useful. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith.4.d | Gunwaith | Envoys from Gunwaith have come to the captains of Buldor with a new offer: steady pay, a share in the spoils and the king's protection if the swords go west. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith.4.t | Gunwaith | Contracts from Gunwaith |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith.5.d | Gunwaith | Gunwaith asks the island kingdoms to sell their charts, their steersmen and the use of their yards. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith.7.d | Gunwaith | A letter has arrived from Gunwaith, sealed with the boar and the plaid. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith.7.d | Gunwaith | It proposes a charter between the crown of Aenor and the crown of Gunwaith, as equals, ending the long ledger of conquest and tribute. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_accord_on_the_neck_desc | Gunwaith | A treaty is signed with the lords of Coldor over the neck of rock and ice that joins their lands to Gunwaith's. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_answer_the_lost_cause_desc | Gunwaith | Gunwaith answers by sending its own, and takes the oath of a companion. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_brothers_of_the_ford_desc | Gunwaith | Gunwaith and Girdon clasp hands on the Bridge and call each other brothers, which is more than either expected. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_buldor_contracts_desc | Gunwaith | Gunwaith offers a different contract and a better purse. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_charts_of_the_pupor_ocean_desc | Gunwaith | Gunwaith offers a fair price for their charts, and a better one for their steersmen. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_clan_halls | Gunwaith | The Clan Halls of Gunwaith |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_clan_halls_desc | Gunwaith | Gunwaith is a crown of clans, and the king rules only so far as the halls consent. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_equals_across_the_sea_desc | Gunwaith | The crown of Aenor and the crown of Gunwaith are asked to sign a charter as equals, with neither bowing to the other. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_first_crown_of_the_west_desc | Gunwaith | Gunwaith, the strongest of the western crowns, takes the title of first among its neighbours and proclaims claims on the lands of the smallest. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_ford_commission_desc | Gunwaith | A joint commission of Gunwaith clan-lords and Girdon wardens is proposed, to settle every herd, every boundary stone and every complaint before it becomes a feud. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_harbours_of_gunwaith | Gunwaith | Harbours of Gunwaith |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_horse_fairs_desc | Gunwaith | Twice a year the whole of the West comes to the moorland fairs to buy Gunwaith's horses. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_lancers_of_gunwaith | Gunwaith | Lancers of Gunwaith |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_lawspeakers_rock_desc | Gunwaith | On a grey rock at the centre of Gunwaith the Lawspeaker recites the law at every new moon, from memory, without a book. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_merchant_fleets_desc | Gunwaith | A hundred merchant cogs sail under Gunwaith's plaid, carrying wool, horses and timber to the ports of three coasts. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_merchant_republics_desc | Gunwaith | Gunwaith offers them its horses, its timber and its ear. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_muster_of_the_thanes_desc | Gunwaith | It is the largest host Gunwaith has put together since the First Age. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_no_man_above_the_law_desc | Gunwaith | The Lawspeaker declares it at the Rock for all to hear: no chief, no thane and no king is above the law of Gunwaith, and any traveller who enters the kingdom is bound by it. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_taryns_banner_desc | Gunwaith | Bards sing of Taryn of Gunwaith, who would not draw her sword for the Grand Alliance until its captains named her clan with honour. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_taryns_banner_tip_1 | Gunwaith | Gunwaith's banner flew in the First Age under its own commanders. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_the_neck_road_desc | Gunwaith | North of Gunwaith the land narrows to a neck of rock and ice, and beyond it lie the Cold Lands. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_the_river_mouths_desc | Gunwaith | Girdon's rivers run out to the sea through the mouths that Gunwaith has always wanted. |
| zin_focus_gunwaith_l_english.yml | zin_gunwaith_war_chest_of_the_west_desc | Gunwaith | Whatever the West decides to do, Gunwaith will be able to pay for its share. |
| zin_focus_noris_l_english.yml | zin_noris.14.d | Gondolin | The captains of Gondolin have been asked by Furvior to watch the northern water. |
| zin_focus_noris_l_english.yml | zin_noris.14.t | Gondolin | Gondolin's Watch |
| zin_focus_noris_l_english.yml | zin_noris.23.d | Gondolin | A rider returns from Gondolin with a letter in the harbour kings' own hand. |
| zin_focus_noris_l_english.yml | zin_noris.23.t | Gondolin | Gondolin's Answer |
| zin_focus_noris_l_english.yml | zin_noris.28.d | Gondolin | The captains of Gondolin report that the dead walk the northern shores, and that black hulls have been seen far from any harbour. |
| zin_focus_noris_l_english.yml | zin_noris.28.t | Gondolin | Gondolin's Watch on the Dead |
| zin_focus_noris_l_english.yml | zin_noris.3.c | Gondolin | A princess of Gondolin. |
| zin_focus_noris_l_english.yml | zin_noris.8.d | Gondolin | A rider of the royal house of Furvior has come to the court of Gondolin with gifts and the old words of the Eighth Well. |
| zin_focus_noris_l_english.yml | zin_noris.8.t | Gondolin | Friendship with Gondolin |
| zin_focus_noris_l_english.yml | zin_noris_friendship_with_gondolin | Gondolin | Friendship with Gondolin |
| zin_focus_noris_l_english.yml | zin_noris_friendship_with_gondolin_desc | Gondolin | Furvior sends gifts and a rider of the royal house to the court of Gondolin. |
| zin_focus_noris_l_english.yml | zin_noris_gondolins_watch | Gondolin | Gondolin's Watch on the North |
| zin_focus_noris_l_english.yml | zin_noris_gondolins_watch_desc | Gondolin | The seamen of Gondolin watch the northern water. |
| zin_focus_noris_l_english.yml | zin_noris_harbours_of_gondolin | Gondolin | The Harbours of Gondolin |
| zin_focus_noris_l_english.yml | zin_noris_harbours_of_gondolin_desc | Gondolin | The salt ends its journey at the quays of Gondolin. |
| zin_focus_noris_l_english.yml | zin_noris_noris_treaty_desc | Gondolin | The Eighth Well binds the crown of Furvior to Gondolin in friendship and open roads. |
| zin_focus_noris_l_english.yml | zin_noris_salt_road_desc | Gondolin | The Salt Road runs from the pans of the desert to the harbours of Gondolin, and it made Furvior rich. |
| zin_focus_regional_asgard_l_english.yml | zin_regional_asgard.1.d | Asgard | The four houses of Asgard have assembled in the moot-hall, and each has sent a speaker with a different concern. |
| zin_focus_regional_asgard_l_english.yml | zin_regional_asgard_crown_and_isle_desc | Asgard | Asgard is the Oath's most loyal dominion, and its houses make a point of saying so at every gathering. |
| zin_focus_regional_asgard_l_english.yml | zin_regional_asgard_loyal_isle_desc | Asgard | The Oath Moot has named Asgard the Loyal Isle. |
| zin_focus_regional_asgard_l_english.yml | zin_regional_asgard_the_first_port_desc | Asgard | Asgard was the first port Aenoran ships reached, and its houses have never let anyone forget it. |
| zin_focus_regional_asgard_l_english.yml | zin_regional_asgard_the_loyal_isle_desc | Asgard | The Oath Moot names Asgard the Loyal Isle, and the title is carved over the harbour gate. |
| zin_focus_regional_asgard_l_english.yml | zin_regional_asgard_the_western_lanes_desc | Asgard | Asgard's steersmen know the sea-lanes to the West Lands, mile by mile, and sell the knowledge to anyone who can afford it. |
| zin_focus_regional_asgard_l_english.yml | zin_regional_asgard_warehouses_of_asgard | Asgard | Warehouses of Asgard |
| zin_focus_regional_avalon_l_english.yml | zin_regional_avalon_the_dye_works_desc | Avalon | The cloth of Avalon is sold across the south in every shade of rust. |
| zin_focus_regional_fearno_l_english.yml | zin_regional_fearno_timber_of_fearno_desc | Windwaith | A shipwright in Windwaith will pay well for a Fearno mast. |
| zin_focus_regional_girdon_l_english.yml | zin_regional_girdon.3.d | Gunwaith | She asks for the crown's protection against the long quarrel with Gunwaith, and for the favour of a king who has the gold to be generous.\n\n |
| zin_focus_regional_girdon_l_english.yml | zin_regional_girdon_brothers_across_the_ford_desc | Gunwaith | The Warden-Speaker proposes a brotherhood with Gunwaith, which was her enemy and may be her neighbour in peace. |
| zin_focus_regional_girdon_l_english.yml | zin_regional_girdon_defend_the_ford_desc | Gunwaith | The truce is broken and Gunwaith's war-thanes are across the water. |
| zin_focus_regional_girdon_l_english.yml | zin_regional_girdon_long_feuds_toll_desc | Gunwaith | Half a century of war with Gunwaith left a grave in every village by the river. |
| zin_focus_regional_girdon_l_english.yml | zin_regional_girdon_propose_the_commission_desc | Gunwaith | The assembly sends a proposal to Gunwaith: let three wardens and three thanes walk the river each spring. |
| zin_focus_regional_girdon_l_english.yml | zin_regional_girdon_the_river_league_answered_desc | Gunwaith | Gunwaith has clasped hands, and a league of the two river-realms takes shape. |
| zin_focus_regional_godland_l_english.yml | zin_regional_godland_carry_the_stones_tale_to_gala_desc | Godland | Some tales are too old for anyone in Godland to explain, and the keepers have chosen to send them to Gala. |
| zin_focus_regional_godland_l_english.yml | zin_regional_godland_masons | Godland | Masons of Godland |
| zin_focus_regional_godland_l_english.yml | zin_regional_godland_masons_desc | Godland | Godland's masons cut white stone so true that a wall of it needs no binding. |
| zin_focus_regional_godland_l_english.yml | zin_regional_godland_masons_of_godland | Godland | Masons of Godland |
| zin_focus_regional_godland_l_english.yml | zin_regional_godland_pilgrims_to_the_high_places_desc | Godland | Pilgrims arrive in long lines, from valleys that have never heard of Godland and from towns that have. |
| zin_focus_regional_godland_l_english.yml | zin_regional_godland_the_high_places_desc | Godland | Godland is four high states named on the oldest maps, crowned with standing stones older than any Sunhot record. |
| zin_focus_regional_godland_l_english.yml | zin_regional_godland_white_stone_quarries_desc | Godland | Godland's white stone is cut from the lower slopes in great blocks, and the quarries are never worked at midsummer. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin.2.t | Gondolin | The Royal House of Gondolin |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_a_voice_in_the_treaty_council_desc | Gondolin | Gondolin asks for a seat at the Eighth Well's table and a vote on its roads. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_ask_more_of_furvior_desc | Gondolin | Gondolin asks for a larger share of the salt trade and a subsidy for its yards. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_galleys_of_gondolin | Gondolin | Galleys of Gondolin |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_harbours_of_gondolin | Gondolin | Harbours of Gondolin |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_northern_anchor_of_the_treaty_desc | Gondolin | Gondolin has been Furvior's partner in the Eighth Well for generations, and its quays carry the Eighth Well's salt. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_northern_sea_masters_desc | Gondolin | No ship sails the northern coast without being noted by a Gondolin watcher, and no storm surprises a Gondolin captain. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_sea_charts_of_the_north_desc | Gondolin | A ship without a chart is a lost ship, and Gondolin loses few. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_stand_against_the_tide_desc | Gondolin | The northern shore has seen what comes out of the dark water, and Gondolin has chosen to meet it on the sand. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_the_dead_on_the_shore_desc | Gondolin | Gondolin's fishers and farmers take up their spears and stand on the sand. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_the_royal_house_of_gondolin | Gondolin | The Royal House of Gondolin |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_the_sea_crown_desc | Gondolin | Gondolin's queens have ruled the northern coast from a hall above the salt quays. |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_the_watchers_of_gondolin | Gondolin | The Watchers of Gondolin |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_treaty_levies_of_gondolin | Gondolin | Well Levies of Gondolin |
| zin_focus_regional_gondolin_l_english.yml | zin_regional_gondolin_watchers_of_gondolin | Gondolin | The Watchers of Gondolin |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_heaven_keeps_its_peace | Heaven | Heaven Keeps Its Peace |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_heaven_keeps_its_peace_desc | Heaven | Heaven wants nothing but its stairs, its tables and its view. |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_heaven_welcomes | Heaven | Heaven Welcomes All |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_heaven_welcomes_all | Heaven | Heaven Welcomes All |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_heaven_welcomes_desc | Heaven | Pilgrims of every realm and kind climb the stairs of Heaven for the view and the quiet. |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_heavens_peace | Heaven | Heaven Keeps Its Peace |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_heavens_peace_desc | Heaven | Few have climbed them with anything but pilgrimage in mind, and Heaven has kept its peace. |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_long_sight_desc | Heaven | The watchers of Heaven keep records of the sky for longer than any court has kept its accounts. |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_pilgrims_to_heaven | Heaven | Pilgrims to Heaven |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_pilgrims_to_heaven_desc | Heaven | Pilgrims climb the stairs of Heaven for the view and the quiet, in lines that stretch down the mountain. |
| zin_focus_regional_heaven_l_english.yml | zin_regional_heaven_the_high_terraces_desc | Heaven | Heaven is one high state: terraces above the clouds where the air is still and the sky is close. |
| zin_focus_regional_hiloron_l_english.yml | zin_regional_hiloron_shield_of_giants_desc | Hiloron | Shields of oak from the Hiloron Woods, three times a man's height and bound in iron, are carried in a line by giants side by side. |
| zin_focus_regional_hiloron_l_english.yml | zin_regional_hiloron_stone_trade | Hiloron | Stone from Hiloron |
| zin_focus_regional_horidor_l_english.yml | zin_regional_horidor_watch_on_isengard | Isengard | A Watch on Isengard |
| zin_focus_regional_horidor_l_english.yml | zin_regional_horidor_watch_on_isengard_desc | Isengard | To the south the iron hall of Isengard glowers at Fandanar, and the highland chiefs would rather watch it than fight it. |
| zin_focus_regional_horidor_l_english.yml | zin_regional_horidor_wool_and_hide_desc | Windwaith | Horidor's cloaks are warm enough to be sold as far south as the Windwaith harbours. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard.1.d | Isengard | Envoys of Isengard stand in the great hall of Fandanar with a gift of black iron and a request in the warlord's own words. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard.2.d | Isengard | A rider in black mail reaches the steading at dusk with the warlord's word: no crown will take this hearth while Isengard holds iron. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_granaries_of_the_hall_desc | Isengard | When the hard winters come, no steading that kept faith with Isengard goes hungry. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_heavy_hosts_desc | Isengard | An Isengard host does not hurry, and it does not stop. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_heavy_hosts_drilled_desc | Isengard | Isengard's hosts are slow to start and slower to break. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_iron_against_the_crown_desc | Isengard | Isengard's chiefs name the lands on the march that they mean to take back. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_iron_crown | Isengard | The Iron Crown of Isengard |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_iron_for_the_living_desc | Isengard | A few of the warband chiefs say that Isengard's iron was never meant to rust behind a wall. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_iron_for_the_living_desc | Isengard | If the living of the south are to stand against the dark, they will need blades, and Isengard has blades. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_iron_hills_desc | Isengard | Isengard sits on iron, and iron is its argument in every council. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_meet_them_at_the_forts_desc | Isengard | Isengard fights where it is strongest: behind stone, with the hall's iron at its back. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_never_kneel_desc | Isengard | Isengard bends to iron, he says, and to nothing that was not forged in its own hills. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_never_kneel_oath_desc | Isengard | The warlord has sworn on the black bench that Isengard bends to no crown. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_one_hall_many_forts_desc | Isengard | A warlord's bench has grown into something near a crown, though nobody in Isengard will say so aloud. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_refusal_of_850_desc | Isengard | When the kings of Coldor united the frozen interior, the hall of Isengard said no, and has said it at every midwinter since. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_ride_to_the_forts_desc | Isengard | If a quarrel must be fought, Isengard will choose the ground. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_salt_and_iron_for_the_clans_desc | Isengard | Isengard has plenty of the second and trades for the first, and the clans learn which hall sells fair. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_stone_upon_stone_desc | Isengard | An Isengard that has been wounded once means not to be wounded twice. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_the_free_north_desc | Isengard | Isengard's envoys carry a different word to the northern clans: that the Winter Crown is no crown of theirs, and that the north has room for more than one hall. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_the_iron_hall_desc | Isengard | Ezhan Isenmar sits where the warlords of Isengard have always sat, on a bench of black iron older than the border forts. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_the_north_held_desc | Isengard | Winter itself was on Isengard's side. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_the_old_refusal_desc | Isengard | The kings of Coldor offered Isengard a crown to share and a seat to kneel in, and the hall said no. |
| zin_focus_regional_isengard_l_english.yml | zin_regional_isengard_under_the_accords_banner_desc | Isengard | Isengard has sworn to the Kept Fire, and the warlord stands beneath a banner he once spat upon. |
| zin_focus_regional_lambin_l_english.yml | zin_regional_lambin_a_neutral_hall_desc | Gunwaith | Lambin sells grain to both Gunwaith and Girdon, and its hall has a seat for each. |
| zin_focus_regional_lambin_l_english.yml | zin_regional_lambin_neutral_ground_desc | Gunwaith | Neither Gunwaith nor Girdon can call it hostile, and both send envoys. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_envoys_in_the_snow_desc | Titanos | Coldor's envoys climb to Titanos on hired sledges, in furs so thick they look like walking hills. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_frost_kings_hall_desc | Titanos | Frost-King Huk keeps the great hall of Titanos, where benches are cut from single trunks and the hearth could roast an ox whole. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_giants_on_the_southern_road_desc | Titanos | A band of giants walks south out of Titanos, taller than the pines they pass. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_great_hammers_desc | Titanos | The smiths of Titanos forge hammers the weight of a pony, with hafts of whole ash trunks. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_high_snows_hold_desc | Titanos | The giants of Titanos keep their passes and their peace while the south burns. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_memory_of_the_giants_desc | Titanos | The giants of Titanos keep their own count of years, long and slow, and have no wish to match it to anyone else's. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_moot_of_the_high_snows_desc | Titanos | Once each winter the halls of Titanos send their elders to the Frost-King's table. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_no_crown_above_the_snow_desc | Titanos | The giants of Titanos answer to themselves. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_the_frost_kings_court_desc | Titanos | The hall of Titanos is built of glacier-stone and lit by fires that never go out. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_the_frost_levy_desc | Titanos | The levy of Titanos is smaller than other realms' but each warrior takes up the space of three. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_the_giants_host_desc | Titanos | When the horn is blown from the high hall, the giants of Titanos come down from the glaciers in groups of a dozen. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_the_giants_toll_roads_desc | Titanos | The ice roads between the halls of Titanos carry salt up and iron down, and the giants take a toll from every traveller. |
| zin_focus_regional_titanos_l_english.yml | zin_regional_titanos_the_old_mothers_desc | Titanos | The old mothers of Titanos keep its memory in song and in notched sticks. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith.2.d | Windwaith | The Speaker of Windwaith writes to Fandanar in her own hand. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith.2.t | Windwaith | Windwaith Asks for Terms |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_a_harbour_compact_desc | Windwaith | A compact would open Windwaith's quays to Coldor's hulls and Coldor's roads to Windwaith's cargo. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_convoys_to_the_heir_desc | Windwaith | Windwaith hulls leave the arm in a long line, heavy with grain, timber and iron for the host of the returned heir. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_fish_and_seal_desc | Windwaith | Salt fish and sealskin are the first cargo of every Windwaith ship, and the Council lays down grades and weights so that a barrel from the arm is trusted at every market. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_fish_and_seal_trade_desc | Windwaith | Salt fish, rendered seal fat and sealskin fill the holds of every Windwaith ship that clears harbour. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_harbour_for_strangers_desc | Windwaith | The Council quietly agrees that any honest sailor in need may take shelter and water in Windwaith harbours, no questions asked. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_harbours_free_desc | Windwaith | Any hull may moor in a Windwaith harbour for the same fee, whatever flag it flies. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_hulls_for_the_west_desc | Windwaith | The Ford Council across the water wants ships, and Windwaith has the yards and the timber. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_neutral_sails_desc | Windwaith | The Council declares every Windwaith hull neutral and has the proclamation read in every harbour. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_sails_for_the_living_desc | Windwaith | If the living of the south are to be fed and armed, Windwaith has the hulls to carry the grain and the blades. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_sails_neutral_desc | Windwaith | Windwaith ships carry grain to every harbour that pays and war-goods to none. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_shared_lighthouses_desc | Windwaith | Under the compact, Coldor's lamp-keepers and Windwaith's tend the same beacons, and a ship may follow the light from the first fjord to the last. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_the_carrying_trade_desc | Triton,Windwaith | Windwaith ships carry timber to the West Lands, wool to Triton's Islands and wine back again. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_war_galleys_desc | Windwaith | Windwaith builds ships for pursuit and for defence, and the trade is the same in either case. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_when_the_south_burns_desc | Windwaith | The Council meets by lamplight to decide what Windwaith owes to the war and what it owes to its own coast. |
| zin_focus_regional_windwaith_l_english.yml | zin_regional_windwaith_windward_harbours_desc | Windwaith | The long arm of Windwaith holds a hundred harbours, and the Council names twelve to be made fit for the great hulls. |
| zin_focus_shared_cold_lands_l_english.yml | zin_shared_cold_lands.3.d | Isengard | A rider from [FROM.GetName] stands in the Iron Hall of Isengard and asks that its lord stand behind the steading, should another crown reach for its snows. |
| zin_focus_shared_cold_lands_l_english.yml | zin_shared_cold_lands_envoys_to_the_iron_hall_desc | Isengard | Riders carry gifts to Isengard and bring back iron and silence. |
| zin_focus_shared_cold_lands_l_english.yml | zin_shared_cold_lands_guests_of_the_iron_hall_desc | Isengard | A delegation of [ROOT.GetAdjective] elders rides to Isengard and is feasted for a month. |
| zin_focus_shared_cold_lands_l_english.yml | zin_shared_cold_lands_the_iron_halls_shield_desc | Isengard | Isengard's shield is heavy, and few who take it ever put it down again. |
| zin_focus_shared_cold_lands_l_english.yml | zin_shared_cold_lands_the_two_halls_desc | Isengard | Isengard sends gifts. |
| zin_focus_shared_kuthar_l_english.yml | zin_shared_kuthar_the_sea_kings_road_desc | Triton | The great barrow of the isle is shaped like a keel, and the old folk of the Triton's Islands say the king's ship lies in it with her oars shipped and her chart still unrolled on the thwart. |
| zin_focus_stabilo_l_english.yml | zin_stabilo_oreton_and_the_red_lands_desc | Avalon | Oreton and the Avalon hills trade red clay, copper bowls and dyed wool. |
| zin_focus_worshipdom_l_english.yml | zin_worshipdom_houses_across_the_sea_desc | Gunwaith | The Houses of the West are the first to open their doors to the wounded of the Gunwaith wars. |
| zin_foundation_l_english.yml | ZIN_THEATER_TRITONS_ISLANDS | Triton | Triton's Islands |
| zin_game_rules_l_english.yml | ZIN_RULE_COLD_ISENGARD | Isengard | Isengard and the Kept Fire |
| zin_game_rules_l_english.yml | ZIN_RULE_COLD_ISENGARD_CONQUEST_DESC | Isengard | Coldor brings Isengard to heel by war. |
| zin_game_rules_l_english.yml | ZIN_RULE_COLD_ISENGARD_DESC | Isengard | How Coldor answers Isengard's defiance of the Kept Fire, when no player leads it. |
| zin_game_rules_l_english.yml | ZIN_RULE_COLD_ISENGARD_FREE_DESC | Isengard | Coldor weighs its course by Isengard's defiance. |
| zin_game_rules_l_english.yml | ZIN_RULE_COLD_ISENGARD_HISTORICAL_DESC | Isengard | Coldor raises the March Forts against Isengard, and no full war follows. |
| zin_game_rules_l_english.yml | ZIN_RULE_COLD_ISENGARD_OPEN_HAND_DESC | Isengard | Coldor courts Isengard back into the Kept Fire. |
| zin_lastwar_l_english.yml | zin_lastwar.20.d | Asgard | Their ships lie off the harbour towns of Asgard in the same water where Aenor's first ships once anchored, and the lake fleet, which has never fought in salt water, is being asked to.\n\n\n |
| zin_leagues_l_english.yml | ZIN_COLLECTION_REGION_TRITONS_ISLANDS | Triton | Lands of the Triton's Islands |
| zin_leagues_l_english.yml | zin_cb_broken_truce_desc | Gunwaith | The Truce of the Grey Ford is broken, and the old quarrel between Gunwaith and Girdon lies open again. |
| zin_leagues_l_english.yml | zin_faction_northern_accord_desc | Isengard | One crown over the frozen interior, and a check on Isengard. |
| zin_leagues_l_english.yml | zin_faction_pupor_charter_desc | Triton | The chart houses of the Triton's Islands keep the sea-roads free. |
| zin_leagues_l_english.yml | zin_faction_rule_join_pupor_charter | Triton | Chart Houses of the Triton's Islands |
| zin_lore_l_english.yml | zin_lore.11.d | Gunwaith | After fifty years of war with Girdon, Gunwaith keeps the Truce of the Grey Ford, signed three years ago. |
| zin_lore_l_english.yml | zin_lore.130.b_tip | Isengard | Isengard will not forgive the drums. |
| zin_lore_l_english.yml | zin_lore.130.d | Isengard | The envoy of Isengard sends his compliments on the anniversary every year, in a letter composed to be read aloud and to be hurtful.\n\n |
| zin_lore_l_english.yml | zin_lore.130.d | Isengard | The kings of Coldor brought the frozen interior under one crown on this day, nine hundred years ago, and Isengard refused. |
| zin_lore_l_english.yml | zin_lore.140.d | Gunwaith | Gunwaith's thanes and Girdon's wardens have each been asked to the other's feast, and each has been told by an uncle that it would be unwise to go. |
| zin_lore_l_english.yml | zin_lore.142.d | Gunwaith | A bard sings in the hall of Gunwaith's banner at Dardan, and of Taryn who would not draw a sword until her people had been named on the roll beside Aenor's. |
| zin_lore_l_english.yml | zin_lore.357.d | Asgard | Asgard remembers that its harbour was the first the Aenoran ships reached, long ago. |
| zin_lore_l_english.yml | zin_lore.357.d | Asgard | The children are told that the first sailors were all hungry, and that it was Asgard's grandmothers who fed them.\n |
| zin_lore_l_english.yml | zin_lore.362.t | Windwaith | The Windwaith Regatta |
| zin_lore_l_english.yml | zin_lore.363.d | Isengard | Isengard builds another fort on the march. |
| zin_lore_l_english.yml | zin_lore.363.t | Isengard | Isengard's New Fort |
| zin_lore_l_english.yml | zin_lore.376.d | Avalon | Avalon's revolutionaries celebrate the anniversary of the day they threw out their lords, marching through the streets under red banners, and the neighbouring kings close their borders for a day. |
| zin_lore_l_english.yml | zin_lore.8.d | Isengard | Isengard has stood against it since Coldor's first king was crowned. |
| zin_lore_l_english.yml | zin_lore.8.d | Isengard | The Cold Lands are a world of their own, and the rest of Aoaz is a rumour that comes in with the grain.\nYou mean to bring Isengard to heel and hold the Kept Fire together. |
| zin_lore_l_english.yml | zin_lore.9.d | Gondolin | Noris holds the Salt Road and the desert, and leads the Eighth Well with Gondolin. |
| zin_realm_characters_l_english.yml | STO_zin_ruler_desc | Tritonic | He speaks Tritonic as he spoke it alive and keeps the oath he swore then, and while the oath holds the mound holds him, though beyond the last mound of the field he grows faint and does not follow. |
| zin_realm_characters_l_english.yml | zin_ergos_plavon | Thrall | Plavon of the Thrall Levies |
| zin_realm_characters_l_english.yml | zin_kaurnolk_ambric | Thrall | Ambric the Thrall-Master |
| zin_realm_characters_l_english.yml | zin_regional_demon_bordash | Thrall | Bordash of the Thrall Levies |
| zin_realm_characters_l_english.yml | zin_regional_demon_vorek | Thrall | Vorek the Thrall-Master |
| zin_realm_characters_l_english.yml | zin_zhavokh_veluthek_desc | Hell | The oldest wraith of the Hell Forest, whose ember lies beside Zhurrek's in the brazier at the Gate; the wraiths would follow it if the Death Forest burned out. |
| zin_super_events_l_english.yml | zin_se_afrit_dead | Jesus | Cantata BWV 147: Jesus bleibet meine Freude (Johann Sebastian Bach) |
| zin_technologies_l_english.yml | zin_tech_triton_charts | Triton | The Triton Charts |
| zin_west_l_english.yml | zin_west.20.d | Gunwaith | Gunwaith proposes a commission of both courts to sit at the Grey Ford and settle the small quarrels before they become large ones. |
| zin_west_l_english.yml | zin_west.25.d | Gunwaith | Gunwaith and Girdon are at the ford with their banners, and every court of the West is deciding which side to blame. |

common/units/names_divisions/zin_names_divisions.txt: 3; common/units/names_ships/zin_names_ships.txt: 75

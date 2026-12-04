# K162 addendum: the many crowns of Aenor's fall

**Status:** proposed, 15 November 2026, for the lead. It adds to `plan.md` and changes parts of tranches T1 to T6, which are already in source. Nothing here is canon: the names, kinds, tags and numbers are working labels and values. No tag is created and no file outside this folder changes before the lead accepts it. **Disposition:** accepted as the working design by the lead on 15 November 2026 (the seven kinds, the ring schedule and the release from cores); section 11 records the lead's rulings, and section 8 holds the second draw of the names. The build follows the tranche plan in `k162_tranche_plan.md`.

**The owner's words (K162, 15 November 2026):** "by the end aenor could be reduced to just one state on parim. There should be insane amount of small realms that appear when aenor falls apart, like germany when it wasn't unified."

**The layout** is the map lane's third preview (`k162_fall3.md`, `k162_fall3.png` and `k162_fall3_data/k162_design.json` in the notes folder), which the lead accepted as the working layout:
- Aenor starts with 125 states: its own, plus Leimon, Arcedor, Infous, Eronola and Kilinti's western arm.
- Older neighbours take 7 states when the fall begins: Konori 706 and 890, Kilinti 2593, 888 and 887, Kunhrim 2588, Talsel 1135.
- The rest breaks into **59 realms** (58 of two states, one of one).
- They break free from the outer ring inwards, so Aenor stays one body, and by about 1756 Aenor is **Parim (state 1011) alone**.

## 1. The idea

The fall of Aenor is no longer a dozen named dominions walking out. It is a crown dissolving into dozens of small lordships. There are counts' seats, chartered towns and the Deliverer's temple sees. There are temples of the Twelve that remember older law, and march forts whose captains were never paid.

Each of them is small enough that it cannot stand alone. So the fall's real game is what the small do together:
- leagues;
- marriages;
- purchases;
- swallowing a neighbour, or being swallowed;
- choosing a side between the Crown, Einar, the Worshipdom and, later, the Kingdom of Light.

The owner's model is the patchwork of Germany before its union. The structure is borrowed; the names and the words are not. No realm, kind or office may carry an earthly name or title. The player-facing text never says "bishop", "abbot", "imperial", "count", "knight" or "mediatise", and the kinds below are working labels for this document only.

Aurevan wants exactly this (plan section A, stage III): many small crowns, each easier to bring to the Lamp than one great one. The shattering is his work as much as the King's vanity. That is why the realms nearest Parim are temple sees of the Deliverer: they are the last to go, and they kneel at the Harvest.

## 2. Seven kinds of small realm

59 realms are not made by hand. Each belongs to one **kind**, and the kind supplies most of what a country needs:
- its focus tree (one shared tree per kind, with the realm's own name and seat in its text);
- its flag grammar;
- its leader pool and government;
- its army and its AI.

The realm itself is one data row: name, kind, states, seat, ring, culture and faith, and its house.

The kinds are read from the land in the map lane's data:
- the state category (town or city);
- victory points;
- factories;
- ports and the lake shore;
- the foothills;
- the distance from Parim.

| Kind (working) | Count | Where | Who rules | What it wants | Leans to |
| --- | ---: | --- | --- | --- | --- |
| **Old crowns** | 4 | the seats of the four folded members: Eronola (R05), Arcedor (R14), Leimon (R16), Infous (R18) | the old member houses, back from the fold | their old land back, which is now their neighbours | Arcedor: the Claimant (the Pretender). Leimon and Eronola: the Lamp (historical kneelers). Infous: the Twelve, then the Heir |
| **Seats** | 24 | the farm country of the plain, rings 4 to 8 | lesser houses of the Peace, each with a hall and a roll of tenants | to keep the house; to marry up; to not be eaten | whoever protects them; the Heir if Einar comes near |
| **Free towns** | 4 | the harbour under the Hiloff rim (R02), the inner plain (R49) and the two lake ports by Parim (R54, R58) | a town council of charter-holders | tolls, roads, peace, and no lord over them | Unsworn; they pay the strongest neighbour, then the uniter who keeps the roads open |
| **Guild towns** | 5 | the forge and market towns with factories: R13, R36 (the great town of the plain), R38, R41, R48 | the guild masters' court | the crafts' monopolies and the trade roads | Unsworn; the Lamp buys some with bread and orders; Einar's levies need their arms |
| **Lamp sees** | 8 | the temple towns of the Deliverer around Parim and the lake: R47, R50, R51, R53, R55, R56, R57, R59 | a keeper of the Houses (the Deliverer's priests) | the faith's order, bread, and the Harvest | the Lamp, always; they hold for the Crown until the Harvest, then kneel |
| **Old temples** | 6 | temples of the Twelve on the eastern march and in the Grano and Deodolor foothills: R11, R19, R31, R45, R46, R52 | a temple warden of the Twelve, named by the temple's god | the temples kept open; the gods still answer, if weakly (K141) | the Heir; never the Lamp while their temples stand |
| **March holds** | 8 | the forts of the western rim and under the Konori heights: R01, R03, R04, R06, R07, R09, R28, R33 | a march captain whose pay stopped | pay, land, and a crown for whoever pays them | the Claimant at first (they are the Marcher Captains of T3, now real realms), then the Heir or whoever pays |

The kinds keep to K142: the men of the Middle Lands are the actors. Kilinti's ents do not become one of these realms. Kilinti grows north, and its old arm's states (1133, 1009, 1010 and 1016) fall to three Lamp sees of men (R55 to R57), with almost no people of their own: the arm was the ents' land.

## 3. How the 59 come out: rings, cracks and the ring rule

**The ring rule (map lane, checked at province level):** a realm may break free only once no held realm lies between it and the outer edge of Aenor, that is, from the outermost ring inwards. Within one ring any order works. Every single release in every ring leaves Aenor in one piece. The rule is a trigger, kept in data: each realm row carries its ring.

**What breaks a realm** is the plan's crack. The hold rule of T1 (loyalty + Gilt × hold ratio against the hold line) reads per realm. A held small realm is not yet a country, so its loyalty cannot live on its country. It is kept as a variable on its seat state, and set once at the start from its kind:
- towns and guilds start low;
- march holds start low and fall each month the Gilt is under 50, because their pay stops;
- seats start middling;
- old temples start middling and fall when the Lamp rises;
- Lamp sees start high and stay high while Temple Favour is 50 or more.

State-scope variables are supported [docs]: `set_variable` lists the state scope, effects documentation line 7888.

**At each crack**, every held realm of the outermost held ring checks the hold rule, and those below the line go free.
- Only one notice reaches each player per crack, not one per realm. It names the count and the realms the player borders.
- The cap of T1 (`breaks_per_crack`) stays for the old dominions of ring C (Selen, Kingson, Konori and the others).
- The rings have their own cap, `ring_batch`, high enough that a ring can empty at a great crack.

**The historical schedule** fits the map lane's three panels:

| Stage (plan section A) | Target | Rings that break | Realms free | Aenor holds |
| --- | --- | --- | ---: | ---: |
| I and II | 1748.3 to 1749.9 | none (the seizures by the old neighbours come at the first crack) | 0 | 125, then 118 |
| III, Crowns for Calm | 1750.3 to 1751.6 | 9 and 8: the King grants crowns to the outer realms and keeps them as crowned subjects (Eronola among them) | 11 | 97 |
| IV, The Breaking | 1751.4 to 1752.9 | 7 and 6: the crowned outer ring goes free; Arcedor, Leimon and Infous come back | 31 | 57 |
| V, Every Lord His Own | 1752.8 to 1754.3 | 5 by 1753 (the middle panel: 40 free, Aenor 39 states), then 4 | 46 | 27 |
| VI, The Great Crack | 1755.4.1 | 3 and 2 | 54 | 11 |
| The Harvest and the flight | 1755.5 to 1756.3 | 1: the Lamp sees of Parim's ring kneel at the Harvest, the rest go free | 59 | **Parim alone** |

"Crowns for Calm" becomes what the plan meant it to be once the land is folded: the King releases realms as crowned subjects held by the Gilt (`release_puppet`). A later crack sets them free. `release` and `release_puppet` both act from the states the releaser owns [docs]: lines 5724 to 5731 and 5791 to 5799.

**Without the historical rule** the same rings break on the Gilt and the cracks alone:
- a King who holds by Law slows the outer rings and can keep rings 1 to 4 to the end;
- a King who holds by Iron can take a freed realm back, but each such war is a crack, so the next ring goes faster;
- the Harvest can end the fall early by giving the inner rings to the Kingdom of Light.

## 4. Engine means: 55 countries without 55 hand-made countries

- **Fixed tags, defined but landless at the start.** Each new realm is a real tag with a history file. It owns no state at the start, so it does not exist until it is released. Its history (government, ruling house, leader) is already set when it appears. Vanilla does the same: Slovakia's history sets its politics while state 70 gives it land only in a later date block [vanilla-confirmed 1.19.4.1]. The four old crowns keep their tags (ERO, ARO, LEI, IFO), so only 55 tags are new.
- **Cores at the start.** Each realm has its core on its one or two states from the map lane's start write, beside Aenor's core. The released realm's land therefore comes from the core it already has.
- **Generated, not written.** The realms are addition rows of the roster, kind-bound, like the 158 additions of K94, K96 and K128. `lib/additions_content.mjs` completes them: seat, states, people, culture, tongue, faith, form, tree, roots and sign. The courts come from the additions court builder, and the flags from the additions flag pipeline. One new field marks a realm that starts landless and is released by the fall.
- **No new pulse and no every-country loop.** The ring check runs inside the crack that causes it, over a global array of the held realms' seat states, ring by ring. The array is built once at the start [docs]: `add_to_array`, line 2278. The T1 tick in `zin_aenor.2` stays as it is.
- **Armies.** A released realm takes a share of Aenor's divisions by its people, through T1's `transfer_units_fraction`, and starts with a small militia template of its kind. March holds bring captains' companies, towns bring a watch, and Lamp sees bring the Houses' guards.
- **Dynamic tags.** The Marcher Captains no longer need a civil war (`start_civil_war`): they are the eight march holds, so the fall uses at most one dynamic breakaway from Aenor, the Gilded Remnant.

## 5. What the player of a small realm does

A two-state realm cannot win a war alone, so the kind tree and the decision category *The Scattered Crowns* (T1) give it four ways to grow and one choice of side. Each costs more than political power:
- gold;
- the ruler's heir;
- a state;
- a league's trust;
- the favour of a temple;
- the levy itself.

- **Leagues** (the lead, 15 November 2026: decision compacts, with guarantees between members).
  - **Shape.** A small realm can found or join a compact of its neighbours. There are four leanings: a League of the Towns (free and guild towns), the Captains' Compact (march holds), a Synod of the Lamp (Lamp sees, and any realm that kneels), and a Ring of the Old Temples (old temples, and any realm that keeps the Twelve). Seats and old crowns join any of them.
  - **Mechanics.** A compact is a league flag on each member and a leader variable, kept by decisions: joining gives guarantees between the members (`give_guarantee` each way [docs]), a share of the leader's levy and the league's text. The leader can call the members to a war once a year, and a member that refuses loses the league's guarantees.
  - **Factions only for the great leagues.** Only the three or four great leagues the plan names become factions, and only when they form: the Concord (the Crown), the Free Dominions, the Lost Cause (Einar's), and the Kingdom of Light's sworn realms. A compact joins a great league whole, member by member, when its leader does.
- **Being swallowed.** A larger realm can take a small neighbour under its protection: first as a subject, then into its own land after a set time. Who can do it:
  - Hunhun, Selen, Konori, Herez, an old crown, or a league leader;
  - only with a war won, a marriage already made, or the small realm's own consent (a ruined ruler sells his house for a title).
  - The swallowed ruler keeps a seat at the larger court as an advisor-like character.
  - The AI does this at most once a year for each larger realm, and never to a league member under arms.
- **Buying a seat.** Two neighbours agree a price in gold and stability for one state (`transfer_state`). The guild towns are the buyers, so the plain's market towns can grow into small powers.
- **Marrying.** A ruling house can marry its heir into a neighbour's. When one ruler dies without a closer heir, the two realms are joined: the smaller becomes the larger's subject, then part of it. The house names come from the realm's court data, and the event chain is shared by every kind.
- **Choosing a side.** These are plan section B's five allegiances, unchanged: Crown, Unsworn, Claimant, Lamp, Heir. Before the Harvest the Lamp means the Worshipdom's *Offer the Lamp*; after it, the Kingdom of Light's sworn realms. The kind sets the starting lean (table in section 2); the temples of K141 (plan section B) set the weights. A league sways its members: a member that takes another side than its league leader pays in stability.

## 6. AI

- **The released realms:**
  - join their kind's league when it exists; found it when two of their kind border each other and none exists;
  - choose a side by section 5's weights;
  - press no grudge war of their own, but answer their league's call.
- **The larger realms:**
  - swallow at most one small neighbour a year;
  - the historical observer's swallowers are Hunhun, Selen and Herez;
  - Konori takes march holds by war;
  - Hirolon never does.
- **Aenor:**
  - holds by Gold on the historical path, as T1 has it;
  - holds by Iron against at most one freed realm at a time;
  - never takes back a realm sworn to a league whose leader is at war with it.
- **The Worshipdom:**
  - offers the Lamp to Lamp sees and lake seats first;
  - every kneeling realm counts toward its thresholds by its weight (section 7, T4).
- Every weighted surface here goes to `hoi4_ai_probability_auditor` with these scenarios before a weight is written: baseline, then patch, then `analysis: "compare"`.
  - **S1, historical observer:** the schedule in section 3 within ±90 days; 40 or more free by 1753.6; Aenor at Parim alone by 1756.6.
  - **S5, many swallowers:** no realm larger than 12 states made from small realms by 1758.
  - **S6, leagues:** by 1755 at least three leagues stand and none holds more than half the small realms.
  - **Ordering checks:** kneeling rises with Temple Favour and with the Lamp sees' share; old temples never kneel while their temple is open.

## 7. What must change in T1 to T6, which are already in source

- **T1, the fall on today's map** (`mech_aenor.json` fall block, `lib/mech_aenor_fall.mjs`):
  - The four members (LEI, ARO, IFO, ERO) leave the chartered dominions: they start inside Aenor, and their history drops the autonomy and faction lines.
  - *Crowns for Calm* turns from "grant a crown to a held dominion" into the ring release as crowned subjects. Its historical weights of 50 for Leimon, Infous and Eronola move to the rings 9 and 8.
  - The hold rule gains the per-realm seat-state variable and `ring_batch`.
  - The 59 realm rows with kind, ring and seat join the data.
  - The category text counts the sides by realm and by states.
  - The acceptance of S1 changes: in place of "5 or more free, 4 or more held at 1754.4.3", 46 free and Aenor at 27 states.
- **T2, the map fold:** replaced by the map lane's K162 start write, made after the lead's word on this addendum and the names:
  - the 125-state start, the members' and new realms' cores, and the seizures;
  - the members' orders of battle merged into Aenor's, with each division's home state recorded, so a release returns its sons;
  - T2's acceptance becomes the map lane's checks: no exclave at any stage and no release that cuts Aenor.
- **T3, the many-sided war:**
  - The Marcher Captains are the march holds' compact, not a `start_civil_war` breakaway: `zin_fall_captains_rise` becomes "the Compact names a captain-general and claims Parim".
  - The Pretender is Arcedor's old crown (two states). Its rising becomes the call of a Claimant league, not a lone war on Parim.
  - The five grudge pairs stay for the old dominions. Grudges between small realms are their leagues' wars, under the cap of two at once.
- **T4, the Harvest and the Kingdom of Light** (`mech_afrit.mjs`, T4 handoff):
  - *Offer the Lamp* works on each small realm, so the counts that measure the Lamp change from realms to weight: `global.zin_light_kneelers` and "3 or more kneelers" read the kneelers' states, or their people.
  - At the Harvest, the Lamp sees still held kneel as one Synod and become sworn realms of the Kingdom of Light.
  - The court's kneeling then takes only the rump of rings 1 to 3. The flight releases Aenor as Parim alone under the Captains' Regency.
- **T5, the Oak Oath** (`mech_einar_moot.mjs`, `mech_oak_oath.json`):
  - The invitation reaches every free small realm.
  - Its two-thirds measure, the "fewer than 3 crowns" ending test and *The Crowns Together* (+3% defence and +2% attack per crown, up to 12) must count weight (sworn states or people, or sworn leagues), not tags. Otherwise 59 two-state realms swamp the measure.
  - The coronation (`zin_aenor.402`) seats leagues as well as crowns.
- **T6, the trees:**
  - six shared kind trees, written once each, with the realm's name, seat and house in their text and their branches by kind;
  - the old crowns keep `shared_concord_dominions`;
  - *The Gilt Wears Thin* block of plan section E goes into all seven;
  - Aenor's tree gains Parim-alone endings.
  - Every tree passes `hoi4.focus_inspect`, render and compare before it is accepted.

The tests that fix today's counts (`mech_court.test.mjs`: 22 dominions; the roster and additions counts) move with T1's data change.

## 8. Names

**The second draw (the lead, 15 November 2026).** The first draw used roots that are plain words of our world (*guild*, *verde*, *crag*, *hill*, *bell*, *salt*, *alba*), which is the fault the owner names (K102, his taste in names). Every name is drawn again from roots with no cognate in English, Latin, Spanish, German or Norse. The kept roots are *aur-*, *lum-* and *sael-*, which are the world's own by now. The draw follows three rules:
- at most three syllables;
- no two neighbouring realms start with the same three letters, measured on the realms' real borders (135 borders, from the map's provinces and the states' province lists);
- no two names anywhere share their first four letters.

Every name is composed by the repository's own generator rules (`tools/content/lib/language_generator.mjs`: the tongue's junction rules, the alphabet, banned words, reserved names and near-duplicates in the world registry), with the replacement roots below injected into a copy of the lexicon. The old temples speak Old Ainic, the old faith's tongue; the rest speak Aenoran, the lake speech. Names that echoed our world in sound were redrawn too: *Kerosem* (kerosene) and *Izimar* (Izmir).

**The third draw (the lead, 15 November 2026).** The second draw was clean of our world but flat: nine names ended in *-mar*, five in *-imen*, and several were awkward to say. The names in the table are the third draw, under four more rules:
- no ending on more than five realms;
- each kind has a sound of its own: the march holds hard (Vulekod, Kirekod, Keretol, Kutekod, Otetol, Irezir), the free towns short (Naitev, Nairas, Parefas, Irutev), the guild towns solid (Tumekaer, Dolosem, Maelekaer, Irosem), the Lamp sees soft and bright (Lumesul, Saelize, Aurelum, Lorize, Lumeras, Izesul, Aemelum), the old temples grave and old in Old Ainic (Nolkesir, Dolsul, Dolard), and the seats plain names of a house, often a root with one of the speech's own endings (Darel, Vadan, Baelen, Sulen, Tirard, Geran, Paelor);
- every name is said aloud, and any that needs a second look to pronounce is dropped;
- the eight that already ring are kept: Korepael, Saeldar, Isasul, Lorsulim, Draneras, Aurekaer, Izepael and Kaurobet.

They stay working names until the owner has seen them. The Lamp sees share their soft roots on purpose (*lum-*, *lor-*, *sael-*, *aur-*, *ize-*), so three pairs start alike in their first four letters (Saeldar and Saelize, Aurekaer and Aurelum, Lumesul and Lumeras), none of them neighbours. The lead may want those broken up too.

**The roots of the Aenoran lexicon that are words of our world.** Each has a proposed replacement root for later names. The lexicon (`tools/content/data/world/languages.json`) is not changed by this addendum; the replacements are used only by the names below until the lead or the lore lane takes them into it. Roots already in canon names stay in those names (Parim, Selen, Hunhun, Dunelaeth).

| Meaning | Root | Its cognate in our world | Proposed root |
| --- | --- | --- | --- |
| valley | dael | English dale, German Tal, Norse dalr | imen |
| hill | hil | English hill | pem |
| coast | lit | Latin litus | uvan |
| wall | mur | Latin murus, German Mauer | gom |
| fort | dun | English down and dun; the Celtic -dun of our place names | kod |
| hall | aul | Latin aula | imar |
| red | rus | Latin russus; the Rus of our history | umel |
| white | alb | Latin albus, Spanish alba | aem |
| harbour | haf | German Hafen, Norse hofn | tev |
| town | bur | German Burg, English borough | nirem |
| field | lan | English and German land | umar |
| tower | tur | Latin turris, German Turm | ezir (Old Ainic esir) |
| marsh | mos | English moss, German Moos | ivom |
| wind | ven | Latin ventus, Spanish viento | suvi |
| west | ves | Latin vesper, English west | orun |
| green | verd | Latin viridis, Spanish verde | vim |
| grey | gael | the Gaels of our world | nus |
| bear | bar | German Baer, English bear | mavud |
| horse | hun | the Huns of our history | vad |
| cliff | krag | English crag | obet |
| house | ham | English ham and home, German Heim | lunem |
| silver | sil | English silver, German Silber | nis |
| salt | sal | Latin and Spanish sal | kesu |
| ash | esh | English ash, German Esche | vurn |
| bell | bel | English bell | pim |
| crown | koron | Latin corona | taevar |
| charter | kartan | Latin charta | sedmar |
| toll | tolim | English toll, German Zoll | dagem |
| guild | gildan | English guild, German Gilde | osem |
| river | sire | English sire | ulem |
| dark | dum | Norse and Swedish dum, English dumb | kem |
| island | oro | Spanish oro | edir |
| great | mas | Spanish mas | imor |
| stone | tal | German Tal, Spanish tal | tum |
| south | nes | Norse nes (a headland) | ner |
| east | et | Latin et | ovel |
| blood | rud | English ruddy, Norse raudr | mepir |

**Seats** (the lead's ruling): the realm's town, large town or metropolis state where it has one, else its first state. The seat is marked in the table.

| Realm | Ring | States (seat marked) and category | People | Kind | Working name | Tongue and recipe | Tag |
| --- | ---: | --- | ---: | --- | --- | --- | --- |
| R01 | 9 | 940 (seat) pastoral, 941 rural | 85,810 | March hold | Vulekod | Aenoran: wolf fort | VLK |
| R02 | 9 | 944 (seat) town, 945 rural | 565,440 | Free town | Naitev | Aenoran: new harbour | NTV |
| R03 | 9 | 943 (seat) rural, 2567 pastoral | 273,020 | March hold | Kirekod | Aenoran: eagle fort | KRD |
| R04 | 9 | 942 (seat) rural, 948 pastoral | 50,760 | March hold | Keretol | Aenoran: iron pass | KTL |
| R05 | 8 | 938 rural, 939 (seat) large town | 466,880 | Old crown | Eronola | its old name | ERO |
| R06 | 8 | 935 (seat) rural, 936 pastoral | 36,970 | March hold | Kutekod | Aenoran: grave fort | KTK |
| R07 | 8 | 906 (seat) rural, 2594 pastoral | 112,700 | March hold | Korepael | Aenoran: raven gate | KRP |
| R08 | 8 | 896 (seat) rural, 911 rural | 153,570 | Seat | Daresul | Aenoran: oak spring | DRS |
| R09 | 8 | 2568 (seat) rural | 92,410 | March hold | Kaurobet | Aenoran: black cliff | KRB |
| R10 | 8 | 651 (seat) rural, 652 rural | 377,040 | Seat | Otesel | Aenoran: high forest | OTS |
| R11 | 8 | 655 (seat) rural, 857 rural | 544,860 | Old temple | Isasul | Old Ainic: star spring | ISL |
| R12 | 7 | 907 (seat) rural, 934 rural | 120,490 | Seat | Dolefas | Aenoran: deep ford | DLF |
| R13 | 7 | 893 rural, 894 (seat) large town | 574,710 | Guild town | Tumekaer | Aenoran: stone city | TKR |
| R14 | 7 | 891 (seat) rural, 892 rural | 627,420 | Old crown | Arcedor | its old name | ARO |
| R15 | 7 | 746 (seat) rural, 2581 rural | 208,630 | Seat | Baelen | Aenoran: tree +en | BLE |
| R16 | 7 | 744 (seat) rural, 745 rural | 550,020 | Old crown | Leimon | its old name | LEI |
| R17 | 7 | 748 (seat) rural, 2579 rural | 280,150 | Seat | Draneras | Aenoran: old road | DRR |
| R18 | 7 | 656 (seat) large town, 2570 pastoral | 564,110 | Old crown | Infous | its old name | IFO |
| R19 | 7 | 859 (seat) rural, 860 rural | 423,180 | Old temple | Nolkesir | Old Ainic: moon tower | NLS |
| R20 | 6 | 910 (seat) rural, 937 rural | 154,310 | Seat | Ulanel | Aenoran: sun +el | ULN |
| R21 | 6 | 905 (seat) rural, 908 rural | 138,510 | Seat | Nimefas | Aenoran: low ford | NMF |
| R22 | 6 | 898 (seat) rural, 899 rural | 143,880 | Seat | Vadan | Aenoran: horse +an | VAD |
| R23 | 6 | 895 (seat) rural, 897 rural | 154,020 | Seat | Daris | Aenoran: oak +is | DRI |
| R24 | 6 | 902 (seat) rural, 912 rural | 310,160 | Seat | Sular | Aenoran: spring +ar | SLR |
| R25 | 6 | 751 (seat) rural, 755 rural | 386,310 | Seat | Vurnel | Aenoran: ash +el | VRL |
| R26 | 6 | 753 (seat) rural, 2582 rural | 122,410 | Seat | Sulen | Aenoran: spring +en | SNE |
| R27 | 6 | 707 (seat) rural, 2573 rural | 331,050 | Seat | Suvel | Aenoran: wind +el | SVL |
| R28 | 6 | 712 (seat) rural, 880 rural | 253,650 | March hold | Otetol | Aenoran: high pass | OTT |
| R29 | 6 | 875 (seat) rural, 2591 rural | 99,830 | Seat | Nisor | Aenoran: silver +or | NSR |
| R30 | 6 | 872 (seat) rural, 876 pastoral | 65,880 | Seat | Tirard | Aenoran: small hearth | TRD |
| R31 | 6 | 877 (seat) rural, 878 rural | 218,290 | Old temple | Saeldar | Old Ainic: holy oak | SLD |
| R32 | 5 | 1126 (seat) rural, 1128 rural | 313,990 | Seat | Nerepael | Aenoran: south gate | NRP |
| R33 | 5 | 900 (seat) rural, 2606 pastoral | 146,570 | March hold | Irezir | Aenoran: fire tower | IRZ |
| R34 | 5 | 903 (seat) rural, 904 rural | 244,550 | Seat | Telan | Aenoran: lord +an | TLN |
| R35 | 5 | 757 (seat) rural, 760 rural | 251,740 | Seat | Uleman | Aenoran: river +an | ULM |
| R36 | 5 | 749 rural, 750 (seat) metropolis | 693,430 | Guild town | Aurekaer | Aenoran: gold city | ARK |
| R37 | 5 | 754 (seat) rural, 758 rural | 202,140 | Seat | Geran | Aenoran: warden +an | GAE |
| R38 | 5 | 708 rural, 882 (seat) town | 450,450 | Guild town | Dolosem | Aenoran: deep guild | DLS |
| R39 | 5 | 881 (seat) rural, 885 rural | 263,060 | Seat | Ardan | Aenoran: hearth +an | ARN |
| R40 | 5 | 870 (seat) rural, 883 rural | 302,010 | Seat | Paelor | Aenoran: gate +or | PLR |
| R41 | 4 | 1125 rural, 1129 (seat) large town | 690,240 | Guild town | Maelekaer | Aenoran: sea city | MLR |
| R42 | 4 | 1123 (seat) rural, 1124 rural | 347,620 | Seat | Otedar | Aenoran: high oak | OTD |
| R43 | 4 | 759 (seat) rural, 761 rural | 176,510 | Seat | Tumard | Aenoran: stone hearth | TUD |
| R44 | 4 | 741 (seat) rural, 756 rural | 262,060 | Seat | Kesuras | Aenoran: salt road | KES |
| R45 | 4 | 1008 (seat) pastoral, 1122 pastoral | 27,770 | Old temple | Lorsulim | Old Ainic: bright spring +im | LRS |
| R46 | 4 | 1130 (seat) rural, 1131 rural | 215,200 | Old temple | Dolsul | Old Ainic: deep spring | DLL |
| R47 | 3 | 1127 (seat) rural, 1134 rural | 421,020 | Lamp see | Lumesul | Aenoran: lamp spring | LMS |
| R48 | 3 | 1136 (seat) large town, 1138 rural | 786,480 | Guild town | Irosem | Aenoran: fire guild | IRS |
| R49 | 3 | 1005 rural, 1019 (seat) town | 422,520 | Free town | Nairas | Aenoran: new road | NRA |
| R50 | 3 | 1004 (seat) rural, 1006 rural | 315,320 | Lamp see | Saelize | Aenoran: holy star | SLZ |
| R51 | 3 | 873 (seat) rural, 886 rural | 241,250 | Lamp see | Aurelum | Aenoran: gold lamp | ALM |
| R52 | 2 | 1137 (seat) rural, 2609 pastoral | 165,430 | Old temple | Dolard | Old Ainic: deep hearth | DLR |
| R53 | 2 | 1007 (seat) rural, 1121 pastoral | 269,120 | Lamp see | Lorize | Aenoran: bright star | LRZ |
| R54 | 2 | 1014 (seat) town, 2607 rural | 391,760 | Free town | Parefas | Aenoran: lake ford | PFS |
| R55 | 1 | 241 (seat) pastoral, 1133 rural | 31,520 | Lamp see | Lumeras | Aenoran: lamp road | LMR |
| R56 | 1 | 1009 (seat) rural, 1016 rural | 6,960 | Lamp see | Izesul | Aenoran: star spring | IZS |
| R57 | 1 | 1010 (seat) rural, 2603 rural | 63,260 | Lamp see | Aemelum | Aenoran: white lamp | AMM |
| R58 | 1 | 1013 (seat) town, 2615 pastoral | 304,340 | Free town | Irutev | Aenoran: fire harbour | IRT |
| R59 | 1 | 449 (seat) rural, 1012 pastoral | 170,900 | Lamp see | Izepael | Aenoran: star gate | IZP |

**Tags.** The 55 new tags were checked again for the third draw on 15 November 2026, before any tag exists, against:
- every `common/country_tags` file of vanilla Hearts of Iron IV;
- ZIN (the roster, the K128 realms and the 75 dynamic tags);
- the six sibling mods in the mod folder;
- the 26 installed Workshop mods.

That is 5,531 tag lines. None is taken, none repeats, and none reads as an English word or engine keyword. They are built from each name's letters, consonant-led where possible. The old crowns keep ERO, ARO, LEI and IFO.

## 9. Flags, leaders and art

- **Flags.**
  - Each kind has one grammar under the K154 rules and the owner's K158 manner:
    - drawn at full size, clean and bold like Aenor's crown flag;
    - from culture and history;
    - more than one element.
  - Every new realm carries the mark of having left Aenor: Aenor's own gold chain in base, broken.
  - Each kind adds its charge and the realm its own difference: a charge from its name where the name is not land, weather or a beast (bell, hearth, gate, hall, tower, star, lamp-house, scales), and its colours.
  - **Kind charges (proposed):**
    - seats: the house's mark;
    - free towns: an open gate of the charter;
    - guild towns: the guild's tool;
    - Lamp sees: the Houses' sign of bread, never an open flame (Lumae's device), and the Auric only after the Harvest;
    - old temples: a temple bell, never a god's own device;
    - march holds: a captain's sword laid across a tower.
  - **Drawing.** The 55 banners are drawn about four to an image at about 760 px wide each, never at game size, and shown to the lead at full size beside Aenor's flag before installation. That is about 14 requests on gpt-6-luna, after the K158 retest passes. The old crowns keep their flags.
- **Leaders.**
  - The rulers come from the lake culture's portrait pools (K118, K136); the Lamp sees' keepers and the old temples' wardens use their faith's dress from the same pools.
  - None is named in a vault page, so all are generated, not sourced.
  - The court builder names them from the house recipes of Aenoran.
- **Art beyond flags:**
  - six league and kind emblems (decision-category icons, in the K159 icon families);
  - the six kind trees' focus icons from shared packs, one pack per kind;
  - one event picture per kind for the release notices (a hall emptied, a town gate shut, a temple bell, a march fort with no banner, the guild court, the Lamp house);
  - three pictures for leagues, a marriage and a seat bought.

## 10. Achievements (working labels, 64×64 icons)

- **Two Fields and a Crown:** start the fall's endgame as a seat of two states, lead a league of eight or more realms, and swear it whole at the Oak Oath by 1758.
- **Every Bell Still Rings:** as an old temple, keep all six old temples free of the Lamp until 1760, none swallowed and none kneeling.
- **Parim Alone:** as Aenor, be reduced to Parim, then hold it through the War of the Last Crowns without the Lamp and be crowned by Einar's moot.
- **The Price of a Hall:** as a guild town, buy three seats and marry into a fourth without one war.

## 11. The lead's rulings (15 November 2026)

1. **Names:** the kinds stand. The names are redrawn from roots with no cognate in our world's languages, three syllables at most, neighbours not starting alike (section 8).
2. **Seats:** the town, large town or metropolis state where a realm has one, else its first state (section 8).
3. **Leagues:** decision compacts with guarantees between members. Only the great leagues the plan names become factions, when they form (section 5).
4. **R09** stays a march hold of one state.
5. **Kilinti's K128 cores** on 2603, 1011, 241 and 449 are gone, with no claims: Kilinti grows north only.
6. **The King's restoration by force** may take a small realm back whole.

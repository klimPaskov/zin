# K180: the gradual fall of Aenor, and a start with history in it

**Status:** proposed design note, 15 November 2026, for the lead (piece 2 of `realms_lane_brief.md`). Written with the `hoi4-feature-planning` skill. No code and no image request. Everything below that is history or lore is **proposed** under the [[Canon Policy]] and is not canon until the owner reads it; the names of treaties, houses and offices are working labels. Numbers are tuning anchors, each with the factors that move it. **Disposition:** accepted as the working design by the lead on 16 November 2026, all of it proposed until the owner reads it (section 11 records the rulings). The implementation plan by tranche (piece 3) follows it and replaces `k162_tranche_plan.md` where the two differ.

**The owner's words (K179, K180, 15 November 2026):** the small realms of the fall are releasables at the start; and "aenor's collapse shouldn't be sudden, it should be that it loses its cores gradually, resistance builds up, etc. And not all realms can start with core territory, some territory might start occupied etc. So think of rich history ,etc. Some terriotry might be demilitarized, etc. So come up with rich lore and history yourself autonomously".

**What it builds on:** the owner's words of 14 November (`docs/lore/vault/Sources/Owner lore 2026-11-14 - The fall and uniting of Aenor.md`: Aenor whole at the start and breaking in play; "a lot of aenor has scattered, but still most are puppets held together by illusion, that would break as soon as an opportunity presents itself"; "an intense civil war before einar's arrival"; the Golden King as Aurevan's puppet), K143 (the King dies in 1755 on the historical path), K150 (old neighbours gain land when the falling apart begins; no exclaves), K162 (a very great number of small realms; Aenor may end as Parim alone), K177 to K179; `plan.md` (the Gilt, the cracks, the stages, the five sides); `k162_many_crowns_addendum.md` (the seven kinds, the 59 realms, the ring rule); the map lane's realms data `tools/content/data/world/aenor_fall_realms.json` (state ids and names as of write 2, a5d5b5cea).

## 1. The idea in one paragraph

Aenor does not shatter on a date. It **lapses**, realm by realm, from the outside in. At the start most of the crown's land is still sworn, but the crown's right has already lapsed in the old member realms the King swallowed for debt, some lordships he sold have no roots yet, some march forts have captains he has stopped paying, two border lands sit in a neighbour's hands as pledges, and six states lie under treaties that forbid any host or armoury in them. In play, each held realm climbs a ladder: sworn, named, lapsed, restless, broken. Each step is something the engine already shows the player: a core appears or vanishes, resistance starts and climbs on the occupation map mode, garrisons are needed, and at a crack the outermost restless realms break free. The Golden King can slow the climb (gold, law, iron), but every tool he has spends something Aurevan wants spent. By Einar's landfall in 4A 1754 most of the outer rings are free or crowned puppets held by illusion; the Great Crack of 1755 and the King's death tear the inner rings loose; at the Harvest the Lamp sees kneel and Aenor is Parim alone.

## 2. The history behind the start (proposed)

Dated beats the realm entries refer to. Years are 4A. Beats before 1729 hang on the established chronology (`docs/lore/vault/07 - History/Fourth Age Chronology.md`: the Charters of Parim in 4A 3, the first Oath Moot in 212, the remount quarrel of 1663, the Golden King crowned in 1729, the Golden Court in 1733, the Lost Cause in 1741).

- **4A 240, the Cairn Accord.** After the first Oath Moot, Parim and the giants of Hirolon agree that no forge fire and no host shall stand within sight of the Eldest Cairn. The foothill land under the cairn's sightline has been empty of arms since; the temple of the Twelve there keeps the accord's copy.
- **Fourth Age, the Boundary Oaks (date open).** Where Kilinti's wood met the lake farms, the eldest oaks were marked as a boundary no axe and no armed band may pass. The ents withdrew north long ago; the boundary and its ban stayed with the land.
- **4A 1663 to 1664, the remount quarrel and the Truce of the Remount.** Konori and Hunhun fight at three fairs over the Oath's remount contract; the fighting spills onto crown land at Tirizetume. The Oath Moot makes Tirizetume a field where no host may stand, and Parim, which owes Konori three seasons of remount money, pledges the grazing and halls of Naizim to Konori until the debt is paid. It never is.
- **4A 1702, the Smelters' Pledge.** In the Gunwaith–Girdon wars Parim buys iron from Kunhrim on credit to sell to both sides. When the debt falls due, the crown pledges the mines and smelting halls of Gaeletanon (Owlmead) to Kunhrim. The dwarves hold them still and send the iron east instead (Kunhrim's `iron_withheld`).
- **4A 1729, the King crowned.** He sells offices within the year (established).
- **4A 1733 to 1735, the Golden Court and the Lamp's Peace.** The gilded halls of Parim cost more than the treasury holds. The Houses of the First Light pay for them, and in return the King grants the **Lamp's Peace**: the lake shore and the bluff below Parim become shrine ground where no host may stand and no armoury be built, so that pilgrims may come to the Lake Shrines in peace. The court thinks it a bargain. It means that by 1755 the crown cannot set a soldier on its own capital's shore.
- **4A 1736 to 1740, the Folding.** The four member crowns that lived inside Aenor since Aen's Mantling owe the crown their share of the Golden Court and cannot pay. The King's councillors propose that he "take their crowns under the Mantle": Eronola first (1736, its last king dying with his debts), then Arcedor (1737, Prince Eronel's father signing at the Golden Court), Leimon (1738) and Infous (1740). The old kings become crown-lords at court; their lands are cut into lordships. Their peoples never swore to the crown directly, so the crown's right over their old seats is a bill of sale, not an oath. The **Folding Terms** forbid any fort in Eronola's royal town.
- **4A 1738 to 1745, the Great Sale.** The lordships carved from the folded crowns and from the crown farms are sold: to houses of the Peace who buy a hall and a roll of tenants, to guild courts and town councils who buy charters, and to men with nothing but money who buy a name. The Houses' counsellors steer the Sale (Aurevan wants many small crowns, each easier to bring to the Lamp: `plan.md` stage III). The 24 seats, the 4 free towns and the 5 guild towns of the fall are, mostly, what the Sale made or remade.
- **4A 1744 onward, the Debt Rolls.** The crown stops paying the march forts of the western rim and under the Konori heights. Their captains keep rolls of what they are owed. By 1748 the rolls run to four years.
- **4A 1746.** Aurevan's Council decides that the King is a liability and begins preparing his end (established, with K143's correction: on the historical path he dies in 1755).
- **4A 1748, the third month: the start.** The realm looks whole and at peace. Its land does not.

## 3. The start state, as rules

**Hold types** (each state of Aenor's 125, and the two pledged states, has exactly one):

| Hold (working) | Owner | Aenor core | The realm's core | Resistance at start | States |
| --- | --- | --- | --- | --- | ---: |
| **Sworn** | Aenor | yes | yes (Parim and the five seizure states: Aenor's alone) | none | the rest (82, Parim and the seizure states among them) |
| **Rootless** | Aenor | yes | none; the realm only claims it | none | the 8 march holds' 15 states, the 6 bought seats' 12, and 5 single states of mixed realms (894, 2570, 883, 1136, 2607): 32 |
| **Lapsed** | Aenor | **no** | yes | forced on, low | the old crowns' seats (Eronola 2, Arcedor 2, Leimon 2, Infous 1) and Naitev's 2: 9 |
| **Pledged** | a neighbour | yes | none | forced on against the neighbour, very low | Naizim 706 (Konori), Gaeletanon 2588 (Kunhrim) |
| **Demilitarized** | Aenor | as its realm | as its realm | as its realm | Tirizetume 890, Parim's Lake Shore 241, Parim's Lake Bluff 449, Nairard 1122, Fashaf 2603, Estahil 939 |

- **Claims at the start:** each old crown claims its old lands now held by other realms' cores (Eronola 16 states, Arcedor 5, Leimon 4, Infous 3 and Cloverlea); each rootless realm claims its own states; the takers of the five seizures claim them (Konori Tirizetume 890, Kilinti Otizen 887, Slatewold 888 and Nailitetume 2593, Talsel Naimosetume 1135), as `k162_tranche_plan.md` M0 has it; Kilinti's K128 cores on 2603, 1011, 241 and 449 are gone with no claims (the lead's ruling); Kirekod's Nailitim (2567) is also claimed by Kaurobet; Aenor claims nothing (it owns or holds a core).
- **The seizures of the fall** shrink from seven to five: Konori's Tirizetume (890), Kilinti's Otizen (887), Slatewold (888) and Nailitetume (2593), and Talsel's Naimosetume (1135) still pass at the first crack; Naizim and Gaeletanon start in their pledge-holders' hands. Aenor starts with **123 states**.
- **Demilitarized states** keep their realm's core and hold type underneath: Estahil is also lapsed (Eronola's seat), the two lake states are sworn Lamp-see land, Tirizetume is sworn crown land, Nairard and Fashaf sworn.
- **Resistance and compliance at start:** written per state in the state history (`set_resistance`, `set_compliance`, `start_resistance` are history keys [vanilla-confirmed 1.19.4.1], `history/states/`). Lapsed states start at resistance 8 to 15 by ring (outer higher) and compliance 30 to 45; pledged states at resistance 3 and compliance 60. Every forced resistance names its occupier and occupied realm.

## 4. The 59 realms and the four old crowns at the start

Each entry: kind and ring; its states (id and name as in the map data); its hold at the start; then two or three sentences of history. "Claims" lists the old crowns' claims on it. All histories are **proposed**. Seats are as in the map data (`capitalState`).

### Ring 9: the western rim

- **R01 Vulekod** (march hold, ring 9). 940 Kauratholen, 941 Dumizedun (seat). *Rootless:* Aenor cores both; Vulekod only claims them. *Claimed by Eronola.* The wolf fort was Eronola's western gate until the Folding made it a crown fort; its captain still flies Eronola's colours under the crown's on feast days. The roll of what the crown owes the garrison is nailed to the gate, and every traveller can read the sum.
- **R02 Naitev** (free town, ring 9). 944 Saelozumur, 945 Bullhurst (seat). *Lapsed:* the charter the town bought in the Great Sale (4A 1739) carried the crown's own right with it, by a clerk's error the council has never let anyone correct. The harbour under the Hiloff rim pays its tolls to Parim out of habit and nothing else. Its councillors trade with Ukhazorr across the border and keep that trade's ledgers in a second hall.
- **R03 Kirekod** (march hold, ring 9). 943 Saelulandun (seat), 2567 Nailitim. *Rootless.* The eagle fort watches Selen's forest edge and was raised in the Restoration to keep the Weald's rangers out of the crown's farms. Its captain married a ranger's daughter in 4A 1745, and the fort's watch has looked the other way since. Kaurobet next door says Nailitim is its own.
- **R04 Keretol** (march hold, ring 9). 942 Naizefas (seat), 948 Naivesetume. *Rootless. Claimed by Eronola.* The iron pass faces Aenoro across the strait, and its garrison was the crown's guard on the Warden of the Isle. The Warden pays them now, in fish and promises, which is why Keretol listens when Aenoro speaks.

### Ring 8

- **R05 Eronola** (old crown, ring 8). 938 Tirelitetume, 939 Estahil (seat). *Lapsed, both. Estahil demilitarized (the Folding Terms, 4A 1736). Claims the other 16 states of old Eronola.* The first crown taken under the Mantle, when its last king died owing the Golden Court more than his crown was worth. Its heirs live as crown-lords in Parim and are the King's loudest guests at every feast; their old capital may not build a wall. The Houses fed Estahil through the hungry winter of 1747, and it remembers the bread.
- **R06 Kutekod** (march hold, ring 8). 935 Brownridge (seat), 936 Lanard. *Rootless. Claimed by Eronola.* The grave fort stands over the barrows of the War of Men and is garrisoned by men who believe the dead walk there; the crown has never tested them by leaving it empty. Its captain has not been paid since 1744 and has started taxing the barrow pilgrims instead.
- **R07 Korepael** (march hold, ring 8). 906 Dumevenedor (seat), 2594 Verdizard. *Rootless. Claimed by Eronola.* The raven gate is the road's last fort before Ukhazorr, and the oldest of the march holds. Its captains have kept a raven book of every passing army since the Restoration, and they let the crown read it only for coin.
- **R08 Daresul** (seat, ring 8). 896 Izefasen, 911 Izetalim (seat). *Sworn.* An old house of the Peace that bought nothing in the Sale and lost nothing in it, which makes it rare. Its lady sits on the crown's road council and is the one voice the western seats trust.
- **R09 Kaurobet** (march hold, ring 8, one state). 2568 Verdeshetume (seat). *Rootless; also claims Nailitim (2567, Kirekod's).* The black cliff's fort lost its second state to Kirekod's eagle fort in a dispute of roll-books in 4A 1702 that the crown settled by not answering. Its garrison is the smallest and the hungriest of the eight.
- **R10 Otesel** (seat, ring 8). 651 Orolit, 652 Flintridge (seat). *Sworn. Claimed by Arcedor.* The high forest was Arcedor's hunting land; the Sale gave it to a house that had paid for the Golden Court's gilding. The forest folk still bring Arcedor's old due to Arcedor's crown-lord in Parim, and Otesel's lord pretends not to know.
- **R11 Isasul** (old temple, ring 8). 655 Masetetume, 857 Izedarar (seat). *Sworn. Claimed by Infous.* The star spring is a temple of the Twelve on Infous's old eastern march, and its warden answers to no lord. Konori riders water their herds at the spring by an older right than the crown's, and the temple has never asked them to stop.

### Ring 7

- **R12 Dolefas** (seat, ring 7). 907 Saeletelemur, 934 Dumetumia (seat). *Rootless: a bought seat (4A 1741). Claimed by Eronola.* A wool merchant of Parim bought the deep ford and its hall in the Sale and called his house after it. The tenants call him the factor and pay their dues to Eronola's old steward first.
- **R13 Tumekaer** (guild town, ring 7). 893 Rusizehaf (seat), 894 Gildanizim. *Sworn on Rusizehaf; Gildanizim rootless (the guilds bought it in 4A 1743 and hold no roll there yet).* The stone city's masons built the Golden Court and were paid in land instead of coin. The guild court is the richest body west of the lake and the one most certain it was cheated.
- **R14 Arcedor** (old crown, ring 7). 891 Wrenridge, 892 Sheafhill (seat). *Lapsed, both. Claims Orolit, Flintridge (Otesel), Aspen Downs, Loretehil (Daris) and Parelan (Baelen).* Prince Eronel's father signed the crown away in 4A 1737 at the Golden Court, with the King's arm round his shoulders. Eronel was nineteen and watched; he has not been sober at a feast since, nor drunk at a council. Every lapsed state in the west looks to Sheafhill first.
- **R15 Baelen** (seat, ring 7). 746 Albesuledael, 2581 Parelan (seat). *Sworn. Claimed by Leimon (746) and Arcedor (2581).* A house older than the Folding with land from two folded crowns, and therefore claimed twice. Its lord answers both claims with the same letter.
- **R16 Leimon** (old crown, ring 7). 744 Izekarunar, 745 Dumizim (seat). *Lapsed, both. Claims Verdalith (Suvel), Albesuledael (Baelen), Dranizesul (Vurnel) and Eshizim (Draneras).* Folded in 4A 1738 when the Houses offered to pay its debt if the crown took it; the crown took it. Leimon's crown-lord keeps a lamp lit in the Houses' chapel in Parim, and the lamp is the first thing his tenants mention when anyone asks where Leimon stands.
- **R17 Draneras** (seat, ring 7). 748 Albulanetume (seat), 2579 Eshizim. *Sworn. Claimed by Leimon (2579).* The old road's house keeps the crown's road-stones in repair and charges no toll for it, which the guild towns resent and every carter loves. It borders Selen and has married into Selen twice.
- **R18 Infous** (old crown, ring 7). 656 Naozukaer (seat), 2570 Cloverlea. *Lapsed on Naozukaer; Cloverlea rootless (a crown farm the King sold to Infous's crown-lord in 4A 1742, so that the folded crown should feel it had bought something back). Claims Masetetume, Izedarar (Isasul), Masishetume (Nisor).* The last crown folded (4A 1740) and the only one whose temples are of the Twelve. Its old priests say the gods of the pass answered Infous's prayers until the day the crown was laid under the Mantle, and weakly since.
- **R19 Nolkesir** (old temple, ring 7). 859 Thornfield, 860 Nimehil (seat). *Sworn.* The moon tower on the Konori and Kunhrim borders is a temple of the Twelve that keeps the night watches of three peoples' festivals. Its warden is the only person in the Middle Lands to whom a Konori khan, a Kunhrim smith and a crown officer have all bowed in the same year.

### Ring 6

- **R20 Ulanel** (seat, ring 6). 910 Flintcombe (seat), 937 Saelesiredun. *Sworn. Claimed by Eronola.* The sun house borders Hirolon and Tirlan, and its lords are the giants' oldest friends among men. It sells Tirlan's harvest-share up to the hill country and keeps one share for itself, which both peoples know.
- **R21 Nimefas** (seat, ring 6). 905 Lororotume, 908 Tirozufas (seat). *Rootless: a bought seat (4A 1740). Claimed by Eronola.* The low ford was bought by a court chamberlain who has never seen it. His steward rules in his name and writes to Parim every month asking whether the chamberlain still lives.
- **R22 Vadan** (seat, ring 6). 898 Sorrelcombe, 899 Otevesetume (seat). *Rootless: a bought seat (4A 1739).* A horse-dealer's family bought the hall at Otevesetume with the profit of the remount years. The old tenants keep the house's horses well and its name badly.
- **R23 Daris** (seat, ring 6). 895 Aspen Downs, 897 Loretehil (seat). *Sworn. Claimed by Arcedor.* An old house of Arcedor that sided with the crown at the Folding and was given its own seat for it. Arcedor calls the house the Mantle's dogs; Daris calls Arcedor bankrupt.
- **R24 Sular** (seat, ring 6). 902 Saellithadun, 912 Tirehiletume (seat). *Sworn.* The spring house keeps the healing wells of the plain and lets the Houses run the bath-hospital there. The Houses' physicians are the best in the realm, and the house is grateful in the way that makes it hard to say no.
- **R25 Vurnel** (seat, ring 6). 751 Dranizesul, 755 Nimetalor (seat). *Sworn. Claimed by Leimon (751).* The ash house borders eight realms and has quarrelled with all of them about boundary stones. Its lord keeps the stones' records in a chest he sleeps on.
- **R26 Sulen** (seat, ring 6). 753 Izebaelon (seat), 2582 Ulanakrag. *Rootless: a bought seat (4A 1744).* The newest house of the plain, bought by a soldier of the Golden Guard with his prize money from a triumph that celebrated a war nobody fought. His tenants like him better than the old lord, which worries his neighbours.
- **R27 Suvel** (seat, ring 6). 707 Verdalith, 2573 Avim (seat). *Sworn. Claimed by Leimon (707).* The wind house sits between Selen's forest and Verdahil, and its windmills grind the grain of both. Its lady sends her sons to Selen's rangers and her daughters to the Houses' schools.
- **R28 Otetol** (march hold, ring 6). 712 Verdizan, 880 Izekarun (seat). *Rootless.* The high pass under the Konori heights is held by a captain who has bought horses from Konori for twenty years and knows the khans better than Parim does. His men have started wearing Konori felt in winter.
- **R29 Nisor** (seat, ring 6). 875 Masishetume, 2591 Drakefield (seat). *Rootless: a bought seat (4A 1742). Claimed by Infous (875).* Bought by a Parim moneylender who holds Infous's crown-lord's debts; Infous's old tenants work Masishetume for a man who owns their old king. They have opinions about it.
- **R30 Tirard** (seat, ring 6). 872 Dumulanetume (seat), 876 Ox Marsh. *Rootless: a bought seat (4A 1743).* The small hearth is a farmhouse with a title; its buyer was a tax-farmer who ruined two neighbours to afford it. The marsh folk of Ox Marsh have never paid him anything, and he has not dared to ask in person.
- **R31 Saeldar** (old temple, ring 6). 877 Bulldale, 878 Gaelauretume (seat). *Sworn.* The holy oak stands on the Kilinti and Kunhrim borders, and the ents once spoke under it to men. The temple's wardens still keep a bench for a guest who has not come in three hundred years.

### Ring 5

- **R32 Nerepael** (seat, ring 5). 1126 Sirizim, 1128 Falcon Leas (seat). *Sworn.* The south gate borders Hirolon, and its house holds the crown's charter for the giants' road. Every spring a giant walks the road to Parim and back to see that it is kept, and every spring the house holds its breath.
- **R33 Irezir** (march hold, ring 5). 900 Masemuretume (seat), 2606 Naizepar. *Rootless. Claimed by Eronola.* The fire tower was Eronola's beacon on the inner plain before the Folding and is the one march fort deep inside the realm. Its captain was Eronola's last marshal, and his men have not forgotten whose they were.
- **R34 Telan** (seat, ring 5). 903 Albizepael, 904 Dranemurehaf (seat). *Sworn.* The lord's house is the King's own cousins, rich, idle and loyal for as long as the feasts last. Their steward keeps a list of the house's debts to the Golden Court, and it is longer than the list of its tenants.
- **R35 Uleman** (seat, ring 5). 757 Oror (seat), 760 Nimizetume. *Sworn.* The river house keeps the barges between the plain and the lake. It has never fought a war and owns the boats every army needs.
- **R36 Aurekaer** (guild town, ring 5). 749 Dranetetume, 750 Maselitetume (seat). *Sworn.* The gold city is the great market of the plain, a metropolis of guild halls whose masters bought their charter twice: once from the Restoration's king, once from the Golden King. They do not mean to buy it a third time.
- **R37 Geran** (seat, ring 5). 754 Kauraretume (seat), 758 Talizar. *Sworn.* The warden house holds the crown's grain office for the plain and is honest, which the court finds inconvenient. It is the one seat the Houses' counsellors have tried and failed to buy.
- **R38 Dolosem** (guild town, ring 5). 708 Karunmos, 882 Masozumur (seat). *Sworn.* The deep guild mines and smelts on the Verdahil border. Since Kunhrim took Gaeletanon's iron in pledge, Dolosem's smiths are the crown's last iron, and they price it accordingly.
- **R39 Ardan** (seat, ring 5). 881 Sirelitim (seat), 885 Lorelan. *Sworn.* A house of hearth-keepers that has kept the same fire lit since the Restoration and lends coals to every new house on the plain. The new houses do not always return them.
- **R40 Paelor** (seat, ring 5). 870 Nimevenetume (seat), 883 Oakhurst. *Sworn on Nimevenetume; Oakhurst rootless (the King gave it to the house in 4A 1746 from the old Boundary Oaks land).* The gate house borders Kilinti and Konori and sends the only envoys the ents still receive. Oakhurst is felled land, and the ents have noticed.

### Ring 4

- **R41 Maelekaer** (guild town, ring 4). 1125 Dumishoro (seat), 1129 Naizen. *Sworn.* The sea city's shipwrights build for the lake and the coast and hold the crown's contract for the Lost Cause's never-built fleet. The money was paid; the ships were not built; the guild court has the money.
- **R42 Otedar** (seat, ring 4). 1123 Lorathol (seat), 1124 Gaelebaelor. *Sworn.* The high oak house keeps the crown's falcons and its old hunting rights. It is the King's favourite seat, and its lord is the King's favourite drinking companion.
- **R43 Tumard** (seat, ring 4). 759 Wendador, 761 Lorerudetume (seat). *Sworn.* The stone hearth sits at the plain's centre and is everybody's second cousin; its weddings are where the seats of the plain make their alliances.
- **R44 Kesuras** (seat, ring 4). 741 Kuthathol, 756 Clovermoor (seat). *Sworn.* The salt road's house collects the crown's salt duty and keeps a little more each year. Its accounts are the best kept in the realm, which is how it hides the difference.
- **R45 Lorsulim** (old temple, ring 4). 1008 Dumefasetume, 1122 Nairard (seat). *Sworn. Nairard demilitarized (the Cairn Accord, 4A 240).* The bright spring is a temple of the Twelve under the Eldest Cairn, almost without people, and keeps the Cairn Accord's copy in its sanctuary. Its four borders (Hirolon, Olodor, Sorrolo and Talsel) make its warden the quietest diplomat of the south.
- **R46 Dolsul** (old temple, ring 4). 1130 Edor (seat), 1131 Borekaer. *Sworn.* The deep spring is a temple of the Twelve in the Hirolon foothills whose prayers for strength were answered so fully in the Order's time that its wardens still train with spears. The Houses call it a nest of the old error.

### Ring 3

- **R47 Lumesul** (Lamp see, ring 3). 1127 Dranizetur (seat), 1134 Verdizeham. *Sworn.* The lamp spring is the Houses' first hospital outside Parim, chartered in 4A 11. Its keeper heals the sick of Talsel without asking their faith, and Talsel's sick come.
- **R48 Irosem** (guild town, ring 3). 1136 Dumesirim, 1138 Gaelizefas (seat). *Sworn on Gaelizefas; Dumesirim rootless (the forge district bought in 4A 1744 holds no roll).* The fire guild is the lake's arms-maker, and the largest town of the inner rings after Parim. Its masters supply the Golden Guard and do not ask what for.
- **R49 Nairas** (free town, ring 3). 1005 Ramwood, 1019 Izenolkon (seat). *Sworn.* The new road's town charter was bought in the Restoration and never sold again; its council is proud of it. Ramwood's farmers sell to the town and the town sells to everyone.
- **R50 Saelize** (Lamp see, ring 3). 1004 Tirizesul (seat), 1006 Nainolkepael. *Sworn.* The holy star is a House of the First Light with granaries for half the plain. In the hungry winter of 1747 its bread kept six seats from riot, and the seats have not forgotten whose bread it was.
- **R51 Aurelum** (Lamp see, ring 3). 873 Rusenesetume (seat), 886 Gooseley. *Sworn.* The gold lamp borders Kilinti, and its keepers are the only men the ents let walk the boundary unarmed. The Houses chose the place for that reason.

### Ring 2

- **R52 Dolard** (old temple, ring 2). 1137 Saeleparan (seat), 2609 Thistletor. *Sworn.* The deep hearth is the last temple of the Twelve inside the lake ring, with Lamp sees on two sides. Its warden keeps the temple open every night of the year so that nobody can say it was ever shut.
- **R53 Lorize** (Lamp see, ring 2). 1007 Nailitaul (seat), 1121 Estathol. *Sworn.* The bright star is the Houses' school for physicians and the place where princes are taught their letters. Half the court's councillors learned to read there.
- **R54 Parefas** (free town, ring 2). 1014 Maplehill (seat), 2607 Kaurishetume. *Sworn on Maplehill; Kaurishetume rootless (the lake ford's council bought the far bank in 4A 1745 and has not yet written its people onto the roll).* The lake ford is the busiest crossing of the Great Lake, with Daldar, Olodor and Talsel on the far shores. Its council has a vote in nothing and a hand in everything.

### Ring 1: the lake ring

- **R55 Lumeras** (Lamp see, ring 1). 241 Parim's Lake Shore, 1133 Flintfell (seat). *Sworn. Parim's Lake Shore demilitarized (the Lamp's Peace, 4A 1735).* The lamp road leads pilgrims from Parim's gates along the shore to the Lake Shrines. No soldier of the crown has stood on that shore since the Peace, and the Houses' wardens keep it so.
- **R56 Izesul** (Lamp see, ring 1). 1009 Dumlithaul, 1016 Rusetoletume (seat). *Sworn.* The star spring is the Houses' great granary of the lake, and the place where the court's corn is kept. The King's bread is in the Houses' keeping.
- **R57 Aemelum** (Lamp see, ring 1). 1010 Dolemosetume (seat), 2603 Fashaf. *Sworn. Fashaf demilitarized (the Boundary Oaks).* The white lamp keeps the old wood at the Kilinti boundary, where no axe and no armed band may pass, and almost nobody lives. Its keepers walk the boundary oaks every year and report on them to Parim and, the ents say, to someone else.
- **R58 Irutev** (free town, ring 1). 1013 Gaelizor (seat), 2615 Kestrelhurst. *Sworn.* The fire harbour is the lake port of the Hunhun downs, where the riders sell horses and buy everything else. Its council pays the Houses' poor-tax and the crown's port-tax and pretends they are the same.
- **R59 Izepael** (Lamp see, ring 1). 449 Parim's Lake Bluff, 1012 Bearley (seat). *Sworn. Parim's Lake Bluff demilitarized (the Lamp's Peace, 4A 1735).* The star gate is the bluff above Parim's harbour where the Houses built their great shrine. From its steps you can see the palace, and from the palace you can see the shrine's light every night.

### The two pledged states and the five seizures

- **Naizim (706), pledged to Konori (Truce of the Remount, 4A 1664).** Konori's riders have grazed it for 84 years and call it theirs; Parim calls it a debt. *Konori owns and controls it; Aenor keeps its core.* At the fall Konori makes it its own; Aenor can redeem it in play by paying the old debt, which no King has yet done.
- **Gaeletanon (2588), pledged to Kunhrim (the Smelters' Pledge, 4A 1702).** Kunhrim's smiths work the Owlmead mines and send the iron east. *Kunhrim owns and controls it; Aenor keeps its core.*
- **Tirizetume (890), demilitarized crown land (Truce of the Remount).** Konori claims it; at the first crack Konori takes it without a battle, because the crown may not put a soldier on it.
- **Otizen (887), Slatewold (888), Nailitetume (2593)** pass to Kilinti at the first crack, as in the addendum; **Naimosetume (1135)** to Talsel.

## 5. Lerendor's side (from the court lane's piece 1: a35555af1, 524e6e67e, and `REALMS-to-map.md`)

The court lane's proposed history: the union of the Leren crowns (4A 411) broke in **the Sundering** of 4A 1698, when the Mast Levy drove the North out of the Speakers' Hall and its lords raised the White King, **Eilaar** (ELR), at Eilpeel; the **Peace of the Loron Passes** (4A 1700) left Eilaar free in fact, Lerendor's claim on the North unpressed and Eilaar's claim to the North's seats in the Hall. Lerendor then turned south and took the five small realms round Dolpar by writ, debt and pledge (4A 1719 to 1734). The same hold types fit them, and the start-state data (section 12) carries them as rules per realm, because their state ids change with the map lane's next write:

| Realm | Tag | Seat (today's id) | Hold at the start | Why (proposed, from the court lane's history) |
| --- | --- | --- | --- | --- |
| Eilaar | ELR | Eilpeel (208) | its own land, its own cores; **Lerendor claims** every state of it | the Peace of 4A 1700 recognised the White King in fact, not in title; Lerendor's kings still style themselves kings of both crowns |
| Dolpar | DOL | Dolpar Landing (226) | **lapsed** under Lerendor: Dolpar's core, no Lerendor core, low resistance | the Lake Writ of 4A 1719 pledged the lake towns for a flood debt; the lake-court still sits and hopes to buy the writ back |
| Mustnom | MUS | Krakur (322) | **lapsed** under Lerendor | the road-rights of the southern hills, sold in 4A 1722; Leren reeves keep Krakur's market, the warren bosses keep the warrens |
| Hrakbrund | HRA | Ilmahrim (221) | **lapsed** under Lerendor; **Heodwa claims the High Gate** | the Gate Pledge of 4A 1727: the dwarves call it a trade, the Heodwa council a breach of the Hill Pact |
| Isdun | ISD | Noswemornis (320) | **lapsed** under Lerendor | the Forest Writs of 4A 1734 over the Eagle Forest; the night libraries took the writ as a roof |
| Dransel | DRN | Mooren (216) | **lapsed** under Lerendor | the Forest Writs over the east of the Swy Forest; the wardens keep out of the woods in the rut |
| the Loron passes | (Eilaar or Lerendor, by the map lane's border) | the pass states | **demilitarized** by the Peace of the Loron Passes (4A 1700) | the two sieges of 4A 1698 and 1699 were fought there; the peace left them unfortified on both sides |

The five run on the engine's resistance as Aenor's realms do, with one difference: Lerendor's hold is a writ, not an oath, so their resistance starts low (5) and their compliance high (55), and they break only through their own trees and Lerendor's wars, not through Aenor's cracks.

## 6. The gradual collapse: how it plays

### 6.1 The ladder of a held realm

Every held realm (not yet free) stands on one rung. The rung is read from the engine's own values on the realm's states, so the player sees it on the map without a new window.

| Rung (working) | What it is in the engine | How a realm climbs to it | What it costs Aenor |
| --- | --- | --- | --- |
| **1. Sworn** | Aenor core; resistance off | start | nothing |
| **2. Named** | the realm's own core on its states | rootless realms only: a march hold when its pay is a year in arrears (Gilt below 50 a full year); a bought seat when its house has held five years, or marries old blood, or the old crown that claims it is released; a guild or town's bought land when the next crack comes | a crack in that ring hurts more (a named realm can break; a rootless one cannot) |
| **3. Lapsed** | **Aenor's core removed** (`remove_core_of`) and resistance forced on, occupier Aenor, occupied the realm (`force_enable_resistance` with `occupier` and `occupied`, then `start_resistance` [docs] effects documentation lines 4346, 8084) | at a crack, every named realm of the outermost held ring whose hold fails lapses (section 6.3); the old crowns and Naitev start here | the state's factories and manpower now answer to compliance; garrisons are needed to suppress resistance |
| **4. Restless** | resistance at or above 50 on the realm's seat state | resistance grows toward its target (section 6.2) and spreads from free or restless neighbours (`RESISTANCE_RATIO_DIFF_TO_SPREAD` 0.5 [vanilla-confirmed 1.19.4.1] defines) | the engine's resistance modifiers apply to Aenor's control (garrison damage at 50, movement and supply at 75 [vanilla-confirmed 1.19.4.1] `common/resistance_compliance_modifiers/`) |
| **5. Broken** | released (`release_puppet` while Crowns for Calm holds the realm, `release` otherwise [docs] lines 5724, 5791), with its levy sent home (`transfer_units_fraction`) | at a crack, every restless realm of the outermost held ring breaks, up to `ring_batch` | the state is gone; neighbours' resistance targets rise (section 6.2) |

Rungs only go up on their own. Aenor's player can push a realm down (section 6.4), and every push costs something. The **ring rule** of the addendum is kept: lapsing and breaking happen only in the outermost held ring, so Aenor stays one body and no release makes an exclave; resistance itself may climb anywhere, which shows the player where the next ring's trouble will come from.

**Why this is the owner's "loses its cores gradually, resistance builds up":** Aenor's cores really disappear one ring at a time on the political map; resistance really builds on the occupation map mode; and a realm breaks only after both have happened.

### 6.2 What drives resistance and compliance

The resistance target of a lapsed state is the engine's base (35) plus the engine's own terms (claims, stability, peace, victory points, compliance [vanilla-confirmed 1.19.4.1] `NResistance`) plus these named targets, each added with an `id` so it can be removed when its cause ends (`add_resistance_target` [docs] line 2039):

- **The Gilt:** lower when the Gilt is high, higher when low (the illusion is the crown's best garrison). Anchor: −15 at Gilt 100, 0 at 50, +15 at 0.
- **The kind:** march holds +10 while their pay is in arrears; Lamp sees −15 while Temple Favour is 50 or more; old temples +10 once the Lamp has a kneeler in their ring; free and guild towns +5 for every toll war the crown starts.
- **Freed neighbours:** +4 for each free realm the state borders (contagion), capped at +16.
- **The old crown's call:** +6 on every state an old crown claims, from the day that crown is free.
- **Einar's Regard** after his landfall: +5 in rings he has passed through, +10 where his warning was heeded.
- **The Great Crack (1755.4.1):** +20 on every lapsed state for a year.
- **The Lamp's Peace and the treaty lands:** Aenor cannot garrison a demilitarized state, so resistance there is never suppressed (section 6.5).

Compliance is the crown's side. It grows with the engine's terms (peace, claims) and with the King's chosen way of holding (section 6.4); a lapsed state's compliance feeds its factories and recruits back to Aenor, which is why a King who holds by gold can feel rich while his land rots.

### 6.3 The cracks

The cracks of `plan.md` stay the clock of the fall. A crack now does three things, in order, in the event that causes it (no new pulse):

1. **Seizures** (first crack only): the five seizures pass to their takers.
2. **Lapse:** each named realm of the outermost held ring whose hold fails (the hold rule of T1, now read as compliance minus resistance on its seat state against the hold line, with the Gilt as before) lapses: Aenor's core goes, resistance starts.
3. **Break:** each restless realm of the outermost held ring breaks, up to `ring_batch`.

A realm therefore needs at least two cracks to go from named to broken, and usually three. That is the gradualness: the outer ring of the west lapses in 1749, grows restless through 1750, and breaks at the cracks of 1751; the plain lapses in 1752 and breaks in 1753 and 1754; the lake ring lapses only at the Great Crack.

### 6.4 What Aenor's player can do to hold a region

Each tool pushes a realm down a rung or slows its climb, and each spends something Aurevan wants spent.

- **Gild it** (Hold by Gold): a feast, a triumph or a charter in the realm's ring raises compliance and the Gilt and lowers the resistance target for a year. *Costs:* gold (`zin_aenor_gold`), corruption, Temple Favour rises (the Houses lend the money). Cheapest, and the one that makes the Harvest worse.
- **Re-swear it** (Hold by Law): restore Aenor's core on a lapsed realm. *Requires:* compliance 40 or more on its seat, resistance under 25, and the realm's ring 5 or inner unless the Oath Moot has met. *Costs:* political power and a year of the realm's tribute; the realm's lord comes to court as a hostage councillor (a character that can later desert). The Court camp sulks. Under the vain King (the spirit *A Vain King*) this costs double, as in `plan.md`.
- **Garrison it** (Hold by Iron): Golden Guard garrisons suppress resistance. *Costs:* manpower and equipment, lost to resistance attacks at the engine's rates; every garrison fight in a ring raises the neighbours' resistance targets (+2 each, for a year), and Gathering Dark rises ("every death feeds him").
- **Strike the roll** (Iron, cruel): remove the realm's own core, so it falls back to rootless. *Requires:* a garrison on the seat and resistance under 50. *Costs:* a crack in that ring at once, a grudge in every neighbouring realm (their resistance targets +8), and the realm's people's support for the Lamp rises. It buys years and spends trust.
- **Grant a crown** (Crowns for Calm): release the realm as a crowned subject early, to stop its resistance spreading. *Gains:* the Gilt, as in `plan.md`. *Costs:* the land, and the realm can break free at a later crack.
- **Lift the Lamp's Peace** (once): remilitarize the lake shore and bluff. *Costs:* a crack, Temple Favour falls hard, the Houses' bread stops for a year (stability, and compliance in every Lamp see), and the Harvest's kneeling is no longer automatic for the two shore sees. It is the one decision that lets Aenor defend Parim's own shore in 1755.
- **Redeem a pledge:** pay Konori the remount debt or Kunhrim the iron debt to take back Naizim or Gaeletanon. *Costs:* a great deal of gold and the old neighbour's goodwill; only before the first crack.

**AI (Aenor):** historical: gild by schedule, grant crowns at stage III, never strike a roll, never lift the Lamp's Peace, never redeem a pledge. Otherwise: re-swear rings 4 and 5 when the Lost Cause is 40 or more; garrison only a restless realm of the outermost held ring that borders Parim's ring; lift the Lamp's Peace only after the King's plot is exposed.

### 6.5 Demilitarized land in play

- **The engine:** in a demilitarized state units will not move or deploy, and the buildings marked `disabled_in_dmz` cannot be built or used: in ZIN the Armoury, Depot, High Road, Stone Fort, Sea Fort, Fortress Network, Scorpion Towers, Great Engine, Ritual Ground, Victualling Yard, Admiralty and the Circles [vanilla-confirmed 1.19.4.1] `localisation/english/core_l_english.yml` (`UNITS_DMZ_MOVE_WARNING`, `CONVEYOR_ASSIGN_LOCATION_SELECT_DMZ_AREA`), ZIN's `common/buildings/00_buildings.txt`. A peace can also demilitarize a state for five years (`PEACE_TIMED_EFFECT_LENGTH_DEMILITARIZED_ZONE` 1825 days [vanilla-confirmed 1.19.4.1]).
- **Each treaty can be broken** by its holder with `set_demilitarized_zone = no` [docs] line 6787, and each break has a price: the Truce of the Remount (Konori's war goal on Aenor), the Cairn Accord (Hirolon's giants leave the faction of the Oath), the Boundary Oaks (Kilinti's ents are hostile to whoever breaks it), the Folding Terms (only Eronola itself, once free, can lift them, and it becomes Eronola's first focus), the Lamp's Peace (section 6.4).
- **Why it matters:** the treaty lands are holes in Aenor's defence that history made. Konori takes Tirizetume without a battle; the giants' foothill and the ents' boundary stay empty of arms whoever holds them; and the Lamp's Peace means the Kingdom of Light's first ground in 1755 is Parim's own shore.

### 6.6 What a small realm's player does before it is free

A small realm is a country only once released (K179: releasables); it is playable from its release (the lead, 16 November 2026: no game rule for crowns granted at the start). Before full freedom it can be played as a crowned subject:

- **As a crowned subject.** From stage III the King grants crowns to rings 9 and 8 as subjects held by the Gilt. Their player climbs out by the autonomy ladder and by the kind tree's first branch, *Under the Mantle* (working): keep the roll (cores on its claims), hide the levy (manpower kept from Aenor's calls), write to a side (the five allegiances), and **raise the cry in a held neighbour**: a decision that adds resistance in an Aenor-held realm of its kind next door (`add_resistance` on the neighbour's seat [docs]), costing the subject the Gilt's goodwill, a share of its levy and a risk of Aenor's garrison being sent to it.

Once free, the kind trees and the decision category *The Scattered Crowns* of the addendum take over (leagues, swallowing, buying a seat, marrying, choosing a side).

### 6.7 1755: the Great Crack, the King's death and the ring-by-ring end

- **The Great Crack (4A 1755.4.1, beat B18):** the War of the Last Crowns opens; the Gilt falls 25; every named realm in rings 5 to 2 lapses at once whatever its hold (the ring rule still orders the breaks); every lapsed state gets the +20 target for a year. Rings 3 and 2 break on the next cracks.
- **The King's death (historical 1755, K143):** Aurevan proclaims the Kingdom of Light. On the historical path the Lamp's Peace makes the two shore states the Kingdom's first ground: they pass to the Kingdom of Light at the Harvest without a battle, because no Aenoran soldier may stand on them.
- **The Harvest (1755.5):** the held Lamp sees kneel as one Synod and become sworn realms of the Kingdom of Light; the rest of ring 1 goes free; the flight leaves **Parim alone** (state 1011) under the Captains' Regency (`plan.md`, T4).
- **If the King lives** (another path): the Great Crack still comes, but a King who has re-sworn rings 4 and 5 and garrisoned the lake keeps them; a King who has lifted the Lamp's Peace keeps the shore. That is the "Golden King could still somehow hold on, but that wouldn't lead to strong aenor" of the owner's words: the land held is held by hostages, garrisons and debt.

### 6.8 Einar's landfall (4A 1754.4.3)

On the historical schedule Einar comes to a land where rings 9 to 6 are free or crowned and ring 5 is lapsing, as the owner's words have it ("a lot of aenor has scattered, but still most are puppets held together by illusion"). His Regard raises resistance where his warnings are heeded (section 6.2), so the Heir's cause is something a player can watch spreading on the occupation map; and every realm that breaks after his landfall weighs the Heir higher among the five sides.

## 7. What changes in T1 to T6

These replace the addendum's section 7 where they differ; the rest of section 7 stands.

- **T1, the fall** (`tools/content/data/mech_aenor.json`, `tools/content/lib/mech_aenor_fall.mjs`):
  - the per-realm hold reads the engine's resistance and compliance on the seat state instead of a separate loyalty variable on it (the addendum's state variable goes);
  - the ladder: named (core added), lapsed (Aenor's core removed, resistance forced with `occupier` and `occupied`), restless (resistance 50), broken (release), all inside the crack event;
  - the named resistance targets of section 6.2, each with its id, added and removed by their causes;
  - Aenor's tools of section 6.4 as decisions in Aenor's fall category, with their costs;
  - ZIN's own resistance modifiers for the fall's realms in place of the vanilla core modifier `resistance_90`, whose independence event would break the ring rule (its `enabled` is set false for occupier Aenor, or the fall's states are excluded through `should_initiate_resistance` overrides);
  - three occupation laws for Aenor over its own lapsed realms: *the Gilded Charter* (compliance for gold), *the Lamp's Wardens* (the Houses keep order: resistance target down, Temple Favour up) and *the Golden Guard's Peace* (suppression up, neighbours' targets up); if the game test shows laws do not apply to owned states, the same packages become dynamic modifiers on the states (section 9, G2).
- **T2, the start on the map** (the map lane's write; replaces the addendum's T2 and M0 in these points):
  - the hold type of every state (section 3): realm cores, Aenor cores, claims;
  - start resistance and compliance in the state histories of the lapsed and pledged states;
  - `set_demilitarized_zone = yes` in the histories of the six treaty states;
  - Naizim (706) owned by Konori and Gaeletanon (2588) by Kunhrim, each with Aenor's core; Aenor at 123 states; the seizures reduced to five;
  - the map lane's checks still hold: no exclave at any stage, no release that cuts Aenor.
- **T3, the many-sided war:**
  - the march holds become named when their pay is a year behind; the Captains' Compact is their league once three are free, replacing `zin_fall_captains_rise`;
  - the Pretender is Arcedor, lapsed from the start: its resistance is the first to rise, and its release (stage IV) is the Claimant league's call;
  - grudge wars between small realms stay their leagues' wars, under the cap of two.
- **T4, the Harvest** (`tools/content/modules/mech_afrit.mjs`): *Offer the Lamp* lowers a Lamp see's resistance target (the Houses' calm) and raises its kneeling; at the Harvest the Lamp's Peace states pass to the Kingdom of Light whole; the kneelers count by states.
- **T5, the Oak Oath** (`tools/content/modules/mech_einar_moot.mjs`, `tools/content/data/mech_oak_oath.json`): Einar's Regard target (section 6.2); the moot counts sworn states, as the addendum has it.
- **T6, the trees:** each kind tree gains the *Under the Mantle* branch for its crowned-subject years (section 6.6); Eronola's tree opens with lifting the Folding Terms; Aenor's tree gains the hold tools' focuses (re-swearing at scale, the Golden Guard's garrisons, redeeming the pledges, lifting the Lamp's Peace) and the Parim-alone endings.

## 8. AI scenarios for the probability auditor

Every weighted surface here goes to `hoi4_ai_probability_auditor` before a weight is written (baseline, patch, `analysis: "compare"`), with the addendum's S1, S5 and S6 and these:

- **S7, the creep:** on the historical observer run, by 1750.3 every ring-9 realm is lapsed or broken and no realm inside ring 6 is lapsed; by 1754.4.3 (landfall) rings 9 to 6 are free or crowned and at least half of ring 5 is lapsed; resistance on the occupation map is higher in each ring than in the ring inside it at every quarter.
- **S8, the King who holds:** an Aenor AI on Hold by Law with the Lost Cause at 40 or more keeps rings 1 to 4 sworn or re-sworn to 1756; the AI never strikes a roll; garrisons never exceed a fifth of Aenor's divisions.
- **S9, the treaty lands:** no AI breaks a treaty of section 6.5 on the historical path; Konori takes Tirizetume at the first crack in at least nine runs of ten.

## 9. What the engine must confirm first (game tests in the lead's Linux run)

- **G1.** Resistance forced on a state Aenor owns and controls, with occupied set to a landless releasable tag (no states yet): does `resistance` grow toward its target, and does `release` later hand the state to that tag? [unverified] If not, the ladder keeps the same rungs but reads a ZIN state variable for rung 4, and the occupation map mode is replaced by a ZIN map mode.
- **G2.** Do occupation laws apply to states the occupier owns (not only controls)? [unverified] Fallback: the three laws as dynamic modifiers on the states.
- **G3.** In a demilitarized state of a country at war, may the enemy's units enter while the owner's may not? [unverified] (vanilla's Rhineland is only ever at peace before 1936.3.7).
- **G4.** `add_resistance_target` with `occupied` set to a landless tag applies. [unverified]
- **G5.** The vanilla `should_initiate_resistance` (state not a core of the occupier, `core_countries^num > 0` [vanilla-confirmed 1.19.3]) starts resistance by itself on the two pledged states at the start, so they need no forcing. [unverified]

## 10. Achievements (working labels; 64×64 icons in the K159 families)

- **The Lamp's Shore:** as Aenor, lift the Lamp's Peace before 1755.4 and hold Parim's Lake Shore and Bluff through the Harvest without the Lamp.
- **Not One Roll Struck:** as Aenor, keep at least 40 states to 1758 without ever striking a roll or garrisoning a restless realm.
- **The Remount Paid:** as Aenor, redeem both pledges before the first crack and still be crowned by Einar's moot.
- **Under the Mantle:** as a crowned subject of ring 9, raise the cry in three held neighbours and lead them free as a league before 1752.

## 11. The lead's rulings (16 November 2026)

1. The two pledged states start in the neighbours' hands (the owner asked for occupied land at the start).
2. The Lamp's Peace stays on both lake states; lifting it is one of the crown's tools, with the price of section 6.4.
3. No game rule for crowns granted at the start: a small realm is playable from its release.
4. Six bought seats and eight march holds start rootless, as proposed.
5. Lerendor's side is filled from the court lane's piece 1 (section 5).

## 12. The start state as data

`docs/plans/aenor_fall/k180_start_state.json` carries section 3 and section 5 as data the map lane writes: one row per state of Aenor's land and the two pledged states (owner, controller, cores, claims, demilitarized or not, resistance and compliance at the start, and the forced resistance's occupier and occupied), and one rule per realm for Lerendor's side. How to write it is in its own `howTo` and in `REALMS-to-map.md` in the lead's notes folder. The map lane alone writes the map.

**Evidence read for this note:** K138 to K150, K161, K162 and K177 to K180 in `docs/specs/INTEGRATION_DECISIONS.md`; the owner's lore source page of 14 November; the Canon Policy, the Middle Lands and Aenor page, Roots of the Middle Lands and the Fourth Age Chronology in the vault; `plan.md`, `k162_many_crowns_addendum.md`, `k162_tranche_plan.md`; `aenor_fall_realms.json` and `landless_at_start.json`; `hoi4_wiki/occupation_and_resistance_modding.md` (kit page, 1.19.4.1); the installed effects and triggers documentation for `force_enable_resistance`, `start_resistance`, `add_resistance_target`, `remove_core_of`, `release`, `release_puppet`, `set_demilitarized_zone`, `is_demilitarized_zone`; the installed `common/defines/00_defines.lua` (`NResistance`, the peace defines), `common/resistance_compliance_modifiers/`, `history/states/42-Rhineland.txt` and `85-Danzig.txt`, the construction and core localisation for demilitarized zones; ZIN's `common/buildings/00_buildings.txt` for `disabled_in_dmz`. The map lane's start-state note is not written yet (`MAP-to-lead.md`, 21:40 UTC, says it will be); this note is offered to it as the proposal for Aenor's 125 states.

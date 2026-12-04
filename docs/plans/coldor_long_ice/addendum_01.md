# Coldor and the Long Ice: the north of exile and the river crossings

**Status:** design addendum, 9 November 2026. **Owner decisions:** K113 (the Long Ice) and K115 (Coldor, the north of exile) in [INTEGRATION_DECISIONS.md](../../specs/INTEGRATION_DECISIONS.md). **Disposition:** accepted by the owner on 9 November 2026 (relayed by the lead): all seven answers of section 6 as suggested, recorded there as user decisions. Promoted into [the Cold Lands mechanic spec](../../specs/04_mechanics/cold_lands.md) (sections 10 and 11) and [the Coldor tree spec](../../specs/05_focus_trees/major/coldor.md) (branch K) for Phase 2.

**Owner decisions of 9 November 2026 (user decisions, relayed by the lead).** (1) Coldor's crown runs the holds through an Exile Compact with each southern crown, paid in a bread-price of grain per convict, since about 4A 1200. (2) Every realm of men south of the Long Ice sends its lawbreakers north: the West Lands and the south bank over the bridges, distant realms by sea to Alorio at a higher cost. (3) Labour for a term, life for the gravest crimes, and exile for life. The freed stay in the north, and children born there are free. (4) The names stand: the Given, holds (*dravholt*), the Last Bridge, the Humless, and the First, Deep and Rotten Ice. (5) The crossers are the Humless, runners, outlaw clans and ice trolls, and the allies are the north-bank clans under a Bank Oath. (6) Coldor's tree gains branch K with the three ways, the hidden dark choice and the eight changed focuses. (7) The Given may rise and hold a camp as a realm, rarely, never on the historical path. The mechanics, numbers and every other working label of this file are accepted design within that scope, still tunable. An owner addition of the same day: "the southern realms should then get a share of the iron in coldor, so they claim the iron to them, so the resources go them, among other resources". The sending realms take resource rights to the holds' states in proportion to the condemned they send, iron first, and Coldor's Right of the Fire or Hold Market can end or price that share (spec section 10, "The iron share").

**How to read this addendum.** The owner's words of 9 November 2026 are **established**: the Long Ice is one great river along the old Coldor Channel's line into the central sea, the yetis live north of it, when it freezes yetis, other northern creatures and northern men cross south, the southern realms hold forts along its south bank, many guarded bridges, dams and main roads cross it and are raided only when the ice period begins, some northern men are allied with the south and fight the yetis themselves, lawbreakers of the southern realms of men are sent north of the river into Coldor, and Coldor is the home of slaves and works like the Soviet gulags in Siberia. Everything else here is **proposed**: every name marked *working label*, every number, mechanic, focus and event. Nothing in this file is final player-facing text.

**Canon kept.** Coldor is the great crown of the frozen interior and the western ports, seated at Fandanar, leader of the Kept Fire with Horidor and rival of Melkgard (working table). Its power rests on bread kept in the crown granaries and on the hearth-law that no one who reaches the fire is let starve (proposed in the dossier, kept here and used). Coldor's ruler at the start is King Aldor (country history). The yeti and the ice giants are peoples, never beasts. The Winter Hearth burns its dead, the rule that took its force after the March of Bones (proposed dossier history, used here).

**Tone.** Grim and serious, told through the guards, the condemned, the fire-keepers who argue about them and the fort crews on the south bank. Never comic and never lurid. The camps are Aoaz's own system with its own words, so the text never uses the real vocabulary of the Soviet camps or of Siberian exile and never copies a real event, document or slogan. The cruelty is shown plainly through what it costs the people in it, never as spectacle.

## 1. Where the two banks lie

On today's map the old channel's south shore holds Gunwyn, Worlond, Ulvark and Ulw-Moruk, and its north shore holds Horidor, Holdon and Poloto, with Coldor and Pertolor farther north (state positions read from `map/buildings.txt` against the river's course in `tools/content/geography/drawing_surface.mjs`). M12 moves the Yeti Lands to the north bank. The map lane's M12 decides the exact bank lists, so this design reads them from generated site rows (section 5.2) and never names a fixed state.

The **south bank** is held by realms of men (Gunwyn, Worlond) and by the moon-cursed Ulvkarn of Ulvark, who are men under a curse and keep forts of their own. The **north bank** holds the clan realms of men, the yeti, and beyond them Coldor's holds.

## 2. Coldor, the north of exile

### 2.1 The lore (proposed)

**The Given** (*working label* for the condemned). A man sentenced north is said to be *given to the ice*. He crosses the Long Ice once, under guard, by one bridge that southern courts call **the Last Bridge** (*working label*), and he never crosses back. The sentence is labour for a term, and for the gravest crimes for life. The exile itself is always for life.

**Why Coldor takes them.** The north grows almost no grain, and the crown's authority rests on granaries it fills with bread bought from the south. Since about 4A 1200 (proposed, owner question Q1) the Winter Crown has sworn an **Exile Compact** (*working label*) with each southern crown that wants one: the south sends its condemned north and pays the **bread-price** (*working label*), a fixed weight of grain for every man taken. Coldor feeds the Given, works them and keeps them. A southern court is rid of its thieves, debtors, rebels and murderers, and Fandanar's granaries are full when the Long Dark comes.

**The holds** (*working label* for the camps, with the Coldic proposal *dravholt*, "chain-hold", from *drav* "chain" and *holt* "hold", owner question Q4). Each hold is a stockade of black timber around a mine, a timber-cut or a road-camp, with a tally-house where every man's term is cut into a stick in notches and split in two. The guard keeps one half and the condemned keeps the other. When the notches are full the halves are matched and the man walks out of the gate a settler, never a southerner again.

**Who rules them.** The holds answer to the crown's **Tally-Master** (*working label*), an officer of the court at Fandanar beside the Keeper of the Grain-Rolls. The guards are the **tally-guards** (*working label*), Coldic soldiery under captains of the crown, with many trusties among them: Given who served their term, stayed and took the spear because nothing waited for them anywhere else. The Tally-Master's ledgers hold the count of the living, the dead and the run.

**The hearth-law and its quarrel.** The fire-keepers taught for centuries that whoever reaches the fire is fed. The crown reads the Last Bridge as the road to its fire, so it feeds the Given and claims the right to work them in return. Half the fire-keepers accept this. The other half say a fed slave is still a guest of the hearth and that the crown has broken the first law, and Bran of the Common Hearth (an existing Coldor character) is the natural voice of that dissent. This quarrel is the root of Coldor's politics in this design.

**The convicts' life.** Short rations in the Long Dark, frostbite, rockfall in the shafts, the trees that kill the men who fell them, and the road gangs who sleep in the snow beside the road they build. The Given come from every southern people of men, speak a camp tongue of Coldic with southern words, keep their own names on their tally-sticks, and bury nothing, because the hold burns its dead as the hearth requires.

**Escape across the ice.** Running is death in the Long Light, because the river is open and the bridges are guarded. When the Long Ice freezes the river becomes a road for a few weeks, and the Given run. A runner who reaches the south bank is a fugitive in a realm that sent him north, so most runners cross with the hungry yeti clans and the outlaw bands rather than alone. This is the hidden link between the holds and the crossings in section 3.

**The settled.** A man whose tally is full is free in the north and may never cross south. The settled marry Coldic women and clan women, take steadings the crown grants on the edges of the holds, and their children are born free but northern (owner question Q3). By 4A 1748 a large share of Coldor's people descend from the Given.

### 2.2 The state of the holds (mechanic)

All values live on Coldor and are computed in Coldor's own monthly step, the existing `zin_cold_monthly` that already runs on Coldor. No world-wide pulse is added. Tuning anchors are script constants in `common/script_constants/zin_holds.txt` (*working file name*).

| Value | Meaning | Start (proposed anchor) |
| --- | --- | --- |
| `zin_holds_given` | The Given in the holds, in thousands | 80 |
| `zin_holds_guard` | Tally-guard strength per ten Given, derived each month | about 1.0 |
| `zin_holds_temper` | The Given's anger, 0 to 100 | 35 |
| `zin_holds_dead_year`, `zin_holds_run_year`, `zin_holds_freed_year` | This year's tally of the dead, the run and the freed, in thousands | 0 |
| Hold states, a bounded global array | The states that carry a hold, at most 8 | 3 (a mine-hold, a timber-hold, a road-hold) |
| `zin_holds_labour` (state) | The Given assigned to that hold, in thousands | split of the start count |

**Guard strength** is the sum of three sources, each read over the hold-state array only: tally-guard companies raised by decision, the divisions Coldor keeps in hold states, and the fort level (`bunker`) in hold states. It is divided by the Given count, so more Given need more guards.

**Temper** rises with the year's dead, with a hard or bitter winter, with the absence of southern grain (no bread-price paid this year), with dissenters sent north (section 2.4), with the Iron Tally route and with examples made after a rising. It falls with the Right of the Fire route, with open granaries in a hard winter, with pardons and with the settled getting land. Temper is a dynamic factor of escapes, risings and output.

### 2.3 What the holds give and what they cost

The output is real and the cost is real. Each hold kind has its own state dynamic modifier fed by its labour.

| Hold | Gives | Proposed effect |
| --- | --- | --- |
| Mine-hold | iron | `local_resources_factor` in the state rising with labour to a cap. A decision *Sink a New Shaft* (*working label*) adds permanent `steel` to the state at the price of a share of that hold's Given dying. Coldor's existing focus *The Deep Iron Mines* adds its iron to a mine-hold state when one exists. |
| Timber-hold | ship timber and charcoal | Coldor's `industrial_capacity_dockyard` and building speed rising with timber labour. Each timber sale to the West (`zin_cold_sell_timber`) adds western fleet in proportion to timber labour, so the holds feed the existing Timber for the West line. |
| Road-hold | roads | Each month the road-hold's labour accrues progress on a planned road from Fandanar toward the Long Ice and into the Frozen Lands. At each threshold the next state on the route gains infrastructure. Road-holds have the highest death rate. |
| Every hold | unpaid labour | Coldor's `consumer_goods_factor` falls a little with the Given count, because the Given are fed and never paid. |

The costs move every month:

- **Deaths** are a share of the Given, multiplied by the winter (mild, hard, bitter), by the route (the Iron Tally kills more, the Right of the Fire fewer), and lowered by open granaries. The dead add to the year's tally. At the Winter Moot (`zin_cold.20`, existing) Coldor receives a report event of the year's dead, run and freed with a stability cost that rises with the dead and with the Light party's strength at court.
- **Escapes** are a share of the Given that rises with temper and falls with guard strength, three times higher while the Long Ice is frozen. The run leave Coldor's count and join the **runners** pool that strengthens the next crossings (section 3.4).
- **Releases** are a monthly share of the Given whose tallies are full. They become settlers: Coldor gains manpower and the hold state gains population (`add_manpower` in state scope). Where an exact state-to-state ledger is wanted (a southern state's people moved to a hold state), Phase 2 uses `hoi4-state-ledgers`.
- **Risings** are checked when temper is high and guard strength low (section 2.6).
- **Condemnation.** Light realms' opinion of Coldor falls slowly while the holds stand and faster in a year of many dead. Coldor's Light popularity rises with the year's dead, because the fire-keepers preach against them.

### 2.4 The south: the Sentence North (decision family)

**Who may send.** A realm of men south of the Long Ice that has sworn the Exile Compact with Coldor (owner question Q2). The proposal: the West Lands and the south bank send over the bridges at the base cost, and a realm of men farther away sends by sea to Alorio at a higher cost that includes convoys. The Compact is offered by Coldor's focus *Compact with the South* (section 2.7) or asked for by a southern crown through a decision, and Coldor accepts while it is not at war with the asker.

Decision category *The Sentence North* (*working label*), visible to Compact realms. Costs are dynamic and scaled by the sending realm's size, so a small crown pays and gains less.

| Decision (*working label*) | When | Costs | Gains | For Coldor |
| --- | --- | --- | --- | --- |
| *Empty the Gaols North* | stability below a threshold, or realm-life disorder | manpower scaled to the realm's population, a small war support cost (the families), the bread-price as a timed idea (`consumer_goods_factor` up for half a year, the grain shipped north) | stability, rising with how low it was | Given up, the bread-price spirit (granaries, stability), opinion of the sender up |
| *Clear the Outlaw Roads* | a target state of its own with low compliance, resistance, or a realm-life raider band | army experience, manpower | compliance up and resistance down in that state, the raider band broken | Given up |
| *Send the Dissenters North* | the strongest opposition ideology above a threshold | a stability cost a year later when the families' grief turns (a timed follow-up), opinion of realms of that ideology down | that ideology's popularity down | Given up, temper up, and that ideology's popularity in Coldor up, because the holds learn what the dissenters bring |
| *Buy Back the Condemned* | at war, and the Given of that realm still in the holds | political power and the bread-price repaid to Coldor | manpower back as penal levies, with a timed idea that lowers organisation of new divisions while it lasts | Given down, opinion up |

The hidden connection is deliberate. A crown that empties its gaols buys peace at home and feeds the crossings that come back over its own river, because a full hold with thin guards sends runners south every winter.

### 2.5 Coldor: the holds' own decisions

Decision category *The Holds* (*working label*), Coldor only. Every decision carries at least one cost that is not political power.

| Decision (*working label*) | Costs | Effect |
| --- | --- | --- |
| *Raise a Hold* | Given moved from other holds, building time, a guard need that lowers guard strength until met | a new hold in a chosen candidate state (mine, timber or road), up to the array's cap |
| *Raise Tally-Guard Companies* | manpower and infantry equipment, held for as long as the companies stand | guard strength up |
| *Bounties on the Ice* | political power and grain (a granary draw) | the clan realms that hunt runners gain lean toward Fandanar, escapes fall during the frozen season |
| *Open the Granaries to the Holds* | a hard or bitter winter, a granary draw | deaths and temper fall this winter |
| *The Right of the Fire Early* | Given and their labour | temper falls, settlers and manpower rise |
| *Make an Example* | after a rising or a great escape | temper falls for a season and its floor rises for years, Light realms' opinion falls |
| *Sink a New Shaft* | a share of a mine-hold's Given | permanent steel in that state |

### 2.6 Risings and the rare variant

**Baseline stages.** Unrest in a hold is told through three steps that flow from temper and guard strength: *the holds are quiet*, *the holds stir* (a warning event, output falls), *a hold rises* (an event for Coldor with three answers).

| Answer (*working label*) | Needs | Result |
| --- | --- | --- |
| Break the rising | divisions in that state or manpower and equipment | many dead, temper down for a season and up for years, Light opinion down |
| Treat with the tally-men | political power | temper down, output of that hold down for a year, shorter terms in that hold |
| Let the hold burn | nothing | that hold is lost for a year, its Given scatter as runners |

**Escalation variant, the Free Holds** (*working label*, owner question Q7). Active entry path: when a hold rises while temper is very high, guard strength is very low, and dissenters have been sent north above a threshold, the third answer can become a breakaway. The hold state rises as a dynamic realm of the Given (Wild ideology, a camp-born leader) at war with Coldor. Escapes into it replace the crossing south, the runners pool falls, and southern crowns must decide whether to treat with a realm of their own condemned. It can be crushed, recognised by Coldor (it becomes a free steading of the settled, the route of the Right of the Fire reaches it), or spread to a neighbouring hold. Coldor's AI on the historical path always breaks risings, so the variant never fires there unless a human Coldor lets it.

**The dark choice.** The red necromancers buy the condemned dead (perils part 5, *Buy him* names "the realm's condemned" in the price). A hidden decision *The Price of the Dead* (*working label*) opens only when a red necromancer has reached Coldor through the perils system or Coldor's Shadow popularity is high. It turns the year's dead into gold and a dark servant's favour at the cost of the Winter Hearth's first rule: a great stability loss when it is found out, the fire-keepers in open revolt, and Velkhar's notice. The AI never takes it on the historical path and almost never off it.

### 2.7 Coldor's focus tree

Read first: [coldor.md](../../specs/05_focus_trees/major/coldor.md) and `docs/design/focus/coldor.json` (107 focuses, branches A to J and the deep-past branch, grid 29 by 13). The data still carries the former label Isengard in names and descriptions. Phase 2 corrects the names it touches to Melkgard and leaves a renaming of the rest to its owner.

**New branch K, The Last Bridge** (*working label*), about 20 focuses in its own lane to the right of branch A, placed with `hoi4.focus_rewrite` auto positions and checked with `hoi4.focus_render`. Its shape:

| Step | Focuses (*working labels*) | Rewards |
| --- | --- | --- |
| Root | *The Last Bridge* | the holds' ledger shown, political power, the start spirit's description reveals the holds |
| Office | *The Tally-Master's Office*, *Count the Given* | the Tally-Master advisor, guard strength, the yearly report gains detail |
| Holds | *The Mine-Holds*, *The Timber-Holds*, *The Road of the Given* | opens *Raise a Hold* for each kind, one free hold of that kind |
| Compact | *Compact with the South* | an Exile Compact offer to every eligible southern crown that does not have one, the bread-price raised |
| Guard | *Tally-Guard Companies*, *A Watch on the North Bank* | guard strength, fewer escapes in the frozen season, links to section 3.6 |
| Route choice | three mutually exclusive focuses, below | |
| Capstone | one per route | |

The three ways (mutually exclusive):

| Way (*working label*) | Ideology lean | Path | Capstone |
| --- | --- | --- | --- |
| **The Iron Tally** (historical) | Dominion | *Longer Terms*, *The Deep Shafts* (great iron, great deaths), *Chains for the White Host* (penal levies from the Given into the army, low organisation), *The Tally Unending* | a spirit of high hold output with a raised temper floor and higher deaths |
| **The Right of the Fire** | Light | *Shorter Terms*, *Settlers of the North* (released Given take steadings, manpower and population), *The Given Are Guests* (the fire-keepers' reading wins at court), *Free Men of the North* | the holds become towns of the settled: lower output, much higher manpower, temper falls, the clans' lean rises, the exile stays for life but the slavery ends |
| **The Hold Market** | Dominion, mercantile | *Labour Contracts* (the Given hired out to the clans and ports), *Penal Companies for Hire* (companies lent to a southern crown at war for gold and opinion), *The Bread-Price Doubled* | a spirit of political power and consumer goods from the trade in labour, with southern crowns' opinion split |

Changes to existing focuses (each one in the same build as the branch):

- *The Winter Crown of Fandanar* and the start spirit *Ports Against the Interior*: the descriptions name the holds as the third voice at court. *Ports and Steadings* (`zin_coldor.1`) gains a third option, "the holds pay for the crown" (*working label*), with the holds' output against stability.
- *The Deep Iron Mines*: its iron goes to a mine-hold state when one exists.
- *Timber for the West*: timber labour raises the fleet each sale gives (section 2.3).
- *The Iron Levy*: on the Iron Tally, part of its manpower comes from the Given.
- *The White Road*: built by the road-holds when the Road of the Given is done, faster and with deaths.
- *Envoys to the Hunting Grounds*: the yeti pact lowers the Humless hunger of section 3.3.
- *The Coast Towns*: north-bank clans that swore the Bank Oath (section 3.6) gain lean toward Fandanar.
- *Law of the Long Winter*: its description becomes the law that governs the holds.

**Historical AI route.** *The Last Bridge* and *The Tally-Master's Office* in 4A 1748, the holds and the Compact in 1749 and 1750, *The Iron Tally* in 1751, its path through 1756, never the Free Holds and never the dark choice.

### 2.8 Coldor's people and politics

- **People.** Coldor stays a realm of men with the Winter-Crown culture. A secondary culture, the settled of the holds (*working label*), is added to the roster row as `cultureSecondary`, so portraits, names and later events can show the Given's southern faces among the Coldic ones (`hoi4-character-art-direction` applies to the portrait pools).
- **Court.** Three voices instead of two: the ports (the Harbour-Master), the steadings, and the holds (the Tally-Master). The existing Ports-and-Steadings choice stays, and branch K adds the holds' route beside it.
- **Ideologies.** Dominion is the holds' crown and stays dominant at the start. Light grows with the year's dead and with Bran of the Common Hearth, and its route is the Right of the Fire. Wild is the Given's own anger and the clans', and it rises with risings and with the Free Holds. Shadow enters only through the dark choice.
- **Characters (proposed, recruited by branch K).** The Tally-Master (advisor, a trait that raises guard strength and output at a temper cost) and a camp-born captain of the trusties (corps commander, winter specialist). Their names are left to the owner's taste. Portraits follow `hoi4-portrait-production`.

## 3. The Long Ice crossings

### 3.1 The lore (proposed)

The Long Ice is open in the Long Light and the bridges, dams and main roads that cross it are guarded and rarely raided (owner). When the Long Dark comes the river freezes, west first, where it is narrow, and east last, near the central sea. The first weeks of freezing are **the First Ice** (*working label*): the ice is thin and treacherous, so raiders strike the bridges, dams and road-heads, which is the owner's "only when the ice period begins". Then comes **the Deep Ice**, when the whole river is a road and anything can cross anywhere. The last weeks are **the Rotten Ice**, when crossers are trapped by the breaking river and runners drown.

**Who crosses south.**

- **The Humless** (*working label*): yeti clans who have lost their song. The yeti believe a clan with no hum is lost (dossier, the Hum), and the lost clans are not sung at the Eldest's Fire. In hungry winters they cross south to the herds and granaries of the south bank. They are a people in hunger, never beasts, and the Yeti Lands' own clans call them lost rather than enemy.
- **Runners**: escaped Given from Coldor's holds, who cross with the Humless and the outlaws because a lone runner dies.
- **Outlaw clans**: northern men who ride with the ice for plunder.
- **Creatures**: white wolf packs following the herds, great white bears on the ice, and the Koldrok ice trolls in troll winters (perils part 6). In the gravest winters the Thaw-Breaker (perils part 4) comes down with them.

**Who fights them on the north bank.** Not every northern man crosses. The clan realms of the north bank that are sworn to a southern fort-holder by the **Bank Oath** (*working label*) fight the Humless and the outlaws on their own bank before they reach the river. Horidor's cairn-keepers, who already keep the road over the Neridor Gap, and Holdon's coast spears, whose Hand-Hide truce is with the Eldest's clans and not with the lost ones, are the natural first oath-clans.

**The forts.** The south bank keeps **ice-forts** (*working label*): stone towers and palisades at the bridge-heads and the shallows, with horn-towers between them, manned through the Long Dark.

**The dams.** In a bitter winter a southern crown can open its dams and flood the ice, which breaks the crossing in that stretch and drowns whatever is on it, at the cost of its own bank's roads and fields and the north-bank clans' fury.

### 3.2 The season (mechanic)

The freeze hangs on the existing winter roll. `zin_cold.10` (1 Mistfall, the anchor) already sets `zin_cold_winter`. It also schedules the hidden freeze event of a new namespace `zin_long_ice` (*working*) after a delay set by the winter: long in a mild winter, short in a bitter one. A mild winter freezes only the western sector. The freeze sets the global flag `zin_long_ice_frozen` and the sector flags, opens the First Ice window, and schedules the crossing waves. The Rotten Ice opens a few weeks before 1 Thaw, and `zin_cold.13` (the Thaw) clears every Long Ice flag.

**The open season.** From the Thaw to the freeze the river is crossed only at its many bridges, dams and main roads, which M12 places on the map with their forts. They are guarded and rarely raided (owner). Each crossing state carries a guard value from its fort level, the divisions kept in it and the holder's bridge-guard decision. A raid in the open season is a rare event, with a small chance each season for each crossing state that falls to almost nothing when the guard is kept, and rises only when the guard is stripped (divisions withdrawn to a war, the guard decision lapsed) or when outlaw clans are many. The ordinary seasons are quiet because they are guarded, so guarding has an upkeep the holder feels, and a holder that strips its bridges in a southern war is the one that gets raided.

The river is split into three **sectors** (west, middle, east) by the map lane's site rows. Each sector has a bounded array of south-bank states, north-bank states and crossing states (bridges, dams, road-heads), written by the builder at startup from the generated sites. Every Long Ice loop walks these arrays and nothing else, so the design adds no every-country on_action and no `every_state` (perils D-06, and the builder test of perils part 8 is extended to the Long Ice files).

### 3.3 Crossing strength

Each wave computes a strength for each frozen sector:

| Factor | Raises | Lowers |
| --- | --- | --- |
| Winter | bitter, then hard | mild |
| Humless hunger | a bitter winter, the Yeti Lands' stability low, punitive raids last winter | Coldor's yeti pact, the Yeti Lands taking in lost clans (section 3.7) |
| Runners | the runners pool from Coldor's escapes | Coldor's *A Watch on the North Bank*, *Bounties on the Ice* |
| Outlaw clans | north-bank realms that ride with the ice (section 3.6) | |
| Creatures | a troll winter, the Thaw-Breaker active in the Cold Lands | |
| Oath-clans | | each sworn north-bank clan in that sector, by its army and manpower |

Each sector's defence is the fort level in its south-bank and crossing states, the divisions the fort-holders keep there, and the watch decisions.

### 3.4 Waves and outcomes

Waves come every few weeks while a sector is frozen, more often in the Deep Ice. During the First Ice a wave strikes the crossing states first. Each wave resolves to one outcome for the fort-holder of the struck state.

| Outcome | When | Effect |
| --- | --- | --- |
| Held at the forts | defence well above strength | army experience, a small manpower loss, the oath-clans' opinion of the holder up |
| Held on the north bank | oath-clans strong enough alone | the clan loses manpower and gains army experience, the Bank Oath strengthens |
| Bridge struck | First Ice, defence below strength | infrastructure and supply damage in the crossing state, a bridge closed for the season |
| Breach | Deep Ice, defence below strength | raids in one or two south-bank states: building damage, state manpower lost, compliance and stolen equipment. If the perils core is present, a breach by creatures can seed a common lair (ice trolls, white wolves) in the struck state, which then ticks in that realm's own chain |
| Runners caught | runners in the wave | an event for the holder (below) |

**Player events** (*working labels*, final text by `hoi4-events` and the localisation pass):

- *Horns on the Ice*, a breach: sally out (army experience, manpower risk), hold the walls (the state takes the damage), pay the oath-clans to pursue (political power and infantry equipment).
- *Runners at the Forts*: send them back to Fandanar (Coldor's bounty and opinion, the Compact holds), hang them on the bank (stability up a little, Light opinion down), take them into the fort levies (manpower, Coldor's opinion down, the Compact strained), let them go south (they become a realm-life raider band in that realm).
- *Fires on the North Bank*, to an oath-clan when a wave falls on it: stand alone, or call the fort-holder across the ice (a division in the bank state crosses for the season, opinion both ways).
- *The River Walks* (news), a great crossing in a bitter winter, to the realms of both banks.
- *The Rotten Ice*: the last crossers trapped, a mercy-or-steel choice for the holder.

### 3.5 The south bank: the Long Ice Watch (decision family)

Decision category *The Long Ice Watch* (*working label*), visible to realms that hold a south-bank state. Its costs are mostly men, equipment and their own land.

| Decision (*working label*) | When | Costs | Effect |
| --- | --- | --- | --- |
| *Man the Ice-Forts* | before or during the freeze | manpower and infantry equipment held for the season | defence up in all its bank states |
| *Raise an Ice-Fort* | a target south-bank or crossing state | construction (a `bunker` level), political power | permanent defence, the state's fort name shown |
| *Double the Bridge Watch* | the First Ice | army experience, manpower for the window | bridge strikes fall sharply |
| *Swear the Bank-Riders* | a north-bank realm of men with good opinion and no oath to another holder | political power, infantry equipment, a grain gift as a timed idea | the Bank Oath for a number of winters |
| *Open the Dams* | a hard or bitter winter, the Deep Ice, its own crossing state with a dam, once per winter | infrastructure and state manpower lost on its own bank, the north-bank clan's opinion and oath, the Yeti Lands' opinion | that sector's strength falls to near nothing for the rest of the winter |
| *Carry the War over the Ice* | after a breach | manpower and equipment | next winter's Humless hunger and outlaw strength in that sector fall, the Yeti Lands' truces suffer, an event for the raid's fate |
| *Keep the Bridge Guard* | any season, while it holds crossing states | manpower held for as long as the guard stands, a small monthly political power upkeep | the guard value of its crossing states up, open-season raids almost nil, First Ice bridge strikes lower |
| *Reinforce the Crossings* | a raid or a breach in a crossing state, or a war with a realm across the river | infantry equipment and construction (a `bunker` level in that crossing state) | that crossing's guard and fort up for good |
| *Break the Bridge* | at war with a realm that holds or controls a state on the far side of that crossing, the crossing state its own | that state's infrastructure and supply, trade through it for as long as it is down, the oath-clan's opinion if the clan uses it | the crossing is closed: the enemy's attack across it takes a heavy penalty (a state modifier on the crossing state), crossings in the open season stop there |
| *Break the Dam* | at war as above, a crossing state with a dam | infrastructure and state manpower lost on both banks of that stretch, the far bank's opinion, and the dam's ice-breaking for later winters until it is rebuilt | the stretch floods: enemy armies in the flooded states take attrition and the crossing is closed for the season |
| *Rebuild the Crossing* | a broken bridge or dam, at peace with the far bank | construction time and political power | the crossing and its trade restored |

Breaking a bridge or a dam never starts a war and is open only to a realm already at war, so the existing peace gates stand. The AI breaks a crossing only when it is losing the river line and an enemy army stands on the far bank, and rebuilds at peace.

### 3.6 The northern men

**Oath-clans.** A north-bank realm of men may hold one Bank Oath, sworn to one southern fort-holder or to Coldor (Coldor's *A Watch on the North Bank* lets Coldor swear clans to stop its own runners). The oath gives it the south's pay each winter and puts it first in the line of every wave in its sector. A holder that stops paying, or opens the dams on the oath-clan's bank, breaks the oath.

**Riders with the ice.** A north-bank realm with Dominion or Wild leanings, no oath and a poor opinion of the fort-holder can take the decision *Ride South on the Ice* (*working label*): it joins the next wave in its sector for plunder (equipment and manpower if the wave breaches, heavy losses if it is held). A breach it rode in gives the struck realm an opinion modifier against it and lowers the cost of *Carry the War over the Ice* against its bank. No effect here creates a war goal or declares a war, so the existing peace gates stand.

### 3.7 The Yeti Lands

The Yeti Lands (the Eldest's clans) may take the decision *Sing the Lost Home* (*working label*): the Eldest sings a Humless clan back into the song, so the Yeti Lands gain manpower and lose stability to the hunger, and the Humless hunger in the nearest sector falls. Punitive raids over the ice against the Yeti Lands close their truces with the raider for years. The existing old pacts with Coldor lower Humless hunger.

### 3.8 Links to the perils

The perils pack allows no world-wide pulse (D-06). The crossings respect it: every wave runs in the Cold Lands anchor's own chain, which already exists, and only during the frozen season over the bounded bank arrays. Creatures seed lairs only through a breach, a cause event that part 1 section 4 allows. A troll winter and an active Thaw-Breaker are read from the perils state when it exists. If the perils core is not yet built when Phase 2 starts, the creature factor is left at zero and the breach applies only its own state damage, and the gap is recorded as a dependency, never as a silent fallback. White wolves and great white bears are not yet perils kinds, so they are offered to the perils lane as a suggestion and this design does not add them.

## 4. AI

| Actor | Ordinary behaviour | Never or almost never |
| --- | --- | --- |
| Coldor (historical) | branch K early, the Iron Tally, raises holds to its labour cap, keeps guard strength near 1, opens the granaries in bitter winters while it has the grain, breaks every rising | the Right of the Fire, the Hold Market, the Free Holds, the dark choice |
| Coldor (free) | the way weighted by ideology: the Iron Tally by Dominion, the Right of the Fire by Light popularity and the year's dead, the Hold Market by a southern war to sell into | the dark choice outside high Shadow |
| Southern Compact crowns | *Empty the Gaols North* when stability is low and manpower is above a reserve, *Clear the Outlaw Roads* against raider bands, *Send the Dissenters North* only under Dominion leadership, *Buy Back the Condemned* when manpower is short at war | sentencing while manpower is short |
| Fort-holders | *Keep the Bridge Guard* in every season, *Man the Ice-Forts* every winter in proportion to last winter's strength, *Double the Bridge Watch* in the First Ice, swear bank-riders when an eligible clan exists, open the dams only in bitter winters with a high sector strength, return runners to Fandanar | opening dams in mild winters, carrying the war over the ice without a breach |
| North-bank clans of men | swear the Bank Oath to the highest-opinion holder, ride with the ice only when Wild or Dominion, unsworn and poor | riding with the ice while sworn |
| The Yeti Lands | *Sing the Lost Home* when stability allows | |

**Probability audit cycle (Phase 2).** Every weighted surface (focus weights, decision `ai_will_do`, event `ai_chance`, the wave and escape chances) goes through `hoi4_ai_probability_auditor` with named baselines before and `hoi4.probability_analyze` compare after. Named scenarios: *historical 1751 bitter winter* (Coldor on the Iron Tally, Gunwyn and Worlond sentencing, Horidor sworn), *free run Light Coldor* (high dead, Bran in court), *frozen east sector with the Thaw-Breaker active*, *a south-bank realm at war with low manpower*. Expected orderings: the historical Coldor takes the Iron Tally in every seed, no fort-holder opens dams in a mild winter, sentencing never drops a realm below its manpower reserve.

## 5. Phase 2 handoff

### 5.1 Surfaces and owners

| Surface | Where | Owning skill and route |
| --- | --- | --- |
| The holds and the crossings | a new builder module `tools/content/modules/mech_long_ice.mjs` with data `tools/content/data/mech_long_ice.json` (*working names*), hooking the existing `zin_cold.10`, `.13`, `.20` and `zin_cold_monthly` in `mech_cold.mjs` | `hoi4-events`, `hoi4-decisions-missions`, `hoi4-ideas-modifiers`, `hoi4-scripted-system-architect` for the arrays and helpers |
| Coldor's tree | `docs/design/focus/coldor.json` and its spec | `hoi4-focus-trees` with `hoi4.focus_inspect`, `hoi4.focus_rewrite` (auto positions for branch K), `hoi4.focus_render` before and after, then `hoi4_focus_tree_auditor` |
| Events | namespaces `zin_holds` and `zin_long_ice` (*working*), plus `zin_coldor.1`'s third option | `hoi4-events`, `hoi4.event_inspect` and `hoi4.event_render` |
| Weights | every surface in section 4 | the audit cycle above |
| Population transfers | sentences and releases | `hoi4-state-ledgers` where an exact ledger is wanted |
| Roster | Coldor's `cultureSecondary` | the roster owner, through the content builder |
| Localisation | `zin_long_ice_l_english.yml`, `zin_holds_l_english.yml` and the Coldor focus file | `hoi4_localisation_auditor` after writing |
| Docs | a mechanic doc `docs/long_ice_and_holds.md` with the icon list (CLAUDE.md section 4), dynamic effects in `docs/zin_dynamic_effects.md` if new ones are added | |

### 5.2 Requests to the map lane (M12)

Generated site rows, each with a sector tag (west, middle, east): `zin_is_region_long_ice_south_bank`, `zin_is_region_long_ice_north_bank`, `zin_is_site_long_ice_crossing` (bridges, dams and road-heads, with a dam marker where a dam stands), and candidate hold states in Coldor (`zin_is_site_coldor_hold_mine`, `_timber`, `_road`: the Hendair Hills' iron, a forested state, the road toward the river). Level-1 or level-2 forts at the start in the south-bank crossing states, written by the map step's buildings.

### 5.3 Assets (all through the `hoi4_imagegen` MCP with gpt-6-luna, `hoi4-feature-assets`, provenance in `art/source/provenance.jsonl`)

| Asset | Family | Direction |
| --- | --- | --- |
| The Last Bridge | event picture | a column of the Given crossing a long timber bridge north over the open river at dusk under tally-guards, no faces as caricature |
| A mine-hold in the Long Dark | event picture | a black stockade at a pithead in snow, lamps, a tally-house |
| The tally-house | event picture | tally-sticks hung in rows, the Tally-Master's ledger |
| Horns on the Ice | event picture | an ice-fort's horn-tower on the south bank, shapes crossing the frozen river at dusk, yeti drawn after the yeti cards under `hoi4-character-art-direction` |
| Fires on the North Bank | event picture | northern clansmen with spears holding a ridge against a yeti band |
| The dams opened | event picture | a broken ice-field and black water pouring through a stone dam |
| A hold rises | event picture | a stockade burning in snow |
| Decision category pictures | `decision_category` | *The Sentence North* only, if it stays a simple category |
| Focus and idea icons | catalog keys first | new icons only where no catalog key fits: a split tally-stick, a chained bridge, an ice-fort horn-tower |

### 5.4 Acceptance (Phase 2)

1. The build exits 0 and the builder tests pass, including the extended no-world-pulse test over the new files and the Coldor tree's compiler checks.
2. `hoi4.focus_render` draws Coldor's tree with branch K inside the layout verdict, and the focus auditor reports no route or exclusivity defects.
3. Under the historical rule, Coldor takes the Iron Tally and its holds reach their cap by 4A 1752, the yearly report fires at every Winter Moot, and no hold rises into the Free Holds.
4. In a bitter-winter scenario the Long Ice freezes, the First Ice strikes only crossing states, the waves walk only the bank arrays, and every Long Ice flag is clear after 1 Thaw. In a ten-year run with the bridge guard kept, open-season raids are rare (a handful across all crossings), and a holder that strips its crossings in a war is raided more.
5. A south-bank realm that sentences raises Coldor's Given and loses manpower in proportion to its size, and Coldor's escapes raise the next winter's runners in the matching sectors.
6. Isolated Linux run under the shared WSL lock: one in-game year through a hard winter with no new errors from the new files.

## 6. Open questions for the owner (each with a suggested answer)

1. **Who runs the holds, and since when?** Suggested: Coldor's own crown, by an Exile Compact with each southern crown that sends its condemned and pays a bread-price in grain for each one, since about 4A 1200 under the Winter Crown.
2. **Which realms send their lawbreakers north?** Suggested: every realm of men south of the Long Ice that swears the Compact. The West Lands and the south bank send over the bridges at the base cost, and distant realms of men send by sea to Alorio at a higher cost.
3. **How long is a slave a slave?** Suggested: labour for a term, or for life for the gravest crimes, and exile for life. A man whose term is served is free in the north and may never cross south, and children born in the north are free.
4. **Names.** Suggested: the condemned are *the Given* ("given to the ice"), the camps are *holds* (Coldic *dravholt*, "chain-hold"), the one bridge north is *the Last Bridge*, the yeti clans who cross are *the Humless* (clans who lost their song), and the river's freezing has *the First Ice*, *the Deep Ice* and *the Rotten Ice*.
5. **The northern sides.** Suggested: the crossers are the Humless, runners from Coldor's holds, outlaw clans and, in troll winters, the Koldrok ice trolls. The allies are the north-bank clans of men (Horidor and Holdon first) who swear a Bank Oath to a southern fort-holder and fight on their own bank.
6. **Coldor's tree.** Suggested: one new branch of about 20 focuses with three ways: the Iron Tally (historical), the Right of the Fire (which ends the slavery but keeps the exile) and the Hold Market (which sells the Given's labour). It adds a hidden dark choice to sell the dead to the red necromancers, and changes to eight existing focuses.
7. **Can the Given rise and hold a camp as their own realm?** Suggested: yes, rarely, only when guards are very thin and anger very high, never on the historical path.

# The Stranger's Road: the watch on Einar

**Status:** Proposed design, written 13 November 2026 under owner decision K131. **Acceptance basis:** the owner's request (quoted below) is the only owner canon here. Every design choice in this spec is accepted by the lead under K131 while the owner is away, and each is the owner's to change. **Depends on** [Einar's journey](einar_journey.md) (stages, hosts, the three journey measures), [Afrit's hidden council](afrit_hidden_council.md) (the veil, the Houses of the First Light, the hunt), [Yeldenne and Glo](yeldenne_and_glo.md) (the second bearer) and the endings ([03_gameplay/05_world_tension_and_endings.md](../03_gameplay/05_world_tension_and_endings.md)). **K133 (13 November 2026, late)** refocuses the watch on a map of his travels: see the section K133 below, which overrides the rest where they disagree. **Build plan:** [docs/plans/einar_watch/tranches.md](../../plans/einar_watch/tranches.md). **Design study of the reference system:** [docs/plans/einar_watch/fellowship_study.md](../../plans/einar_watch/fellowship_study.md).

**The owner's words (K131, 13 November 2026):** "also, there should be a mechanic to see the journey of einar. So in the beginning not many countries will have access to einar and his whereabouts, and if they do, they can lose it if they lose contact. So one must have a strong spy network for example and also, realms can intervene in einar expeditions and potentially kill him or capture. It should work similar to the lotr mod fellowship of the ring system. but ours should be more complex and interesting and unique. So plan this through and build it."

## The idea

A man walks out of the ice and crosses half of Aoaz, and almost nobody knows who he is or where he is. The Stranger's Road makes that ignorance the game. Each realm has its own picture of the journey: a rumour, a trail that is days or months old, or the truth. A realm wins its picture through hosts, borders, spies, companions, seers and bought tidings, and loses it again when those threads are cut. What a realm believes is what its window shows, and a belief can be wrong, because others can lay false trails and sell lies.

With enough sight a realm can act. It can aid him, bend his road, or strike at him: wound him, take him, hold him, sell him, turn him or kill him. Einar is the strongest man of the age and does not go quietly, and his friends can come for him. The road that history remembers stays the default. Everything else is an alternate history of Aoaz that the player or a rival can cause.

What makes it ZIN's own, beyond the reference system:

- **Sight is personal.** There is no shared log. Two realms can hold two different truths about the same day.
- **Belief can be false.** A realm acts on the place it believes, and a strike at a ghost wastes the blow and shows the hand.
- **Tidings travel.** News of each leg reaches a realm after a delay that depends on its best thread, so the far-off always act on old news.
- **Tidings are goods.** Realms sell, share and falsify what they know at the Whisper-Fair.
- **Two hunters know more than they should.** The Hidden Council hunts through its Houses, and the Nether has known since the First Age that the heir lives and will sell that name for a price.
- **Capture opens a story.** A prisoner can be held, ransomed, handed to the Deliverer, turned into the captor's own war-king, or killed, and every choice has a second act.
- **The road can end.** If the heir falls, his cause does not vanish: his friends can raise the Banner Without a King, and the killer carries Bloodguilt that may come to light.

## What this spec changes in the journey spec

| Rule in [einar_journey.md](einar_journey.md) | Change | Basis |
| --- | --- | --- |
| "Before stage 9 nothing can kill him" (a proposed rule, with an owner question) | Superseded. He can be wounded, captured or killed from stage 2, by the rules below. On the historical path the AI never tries a lethal strike before stage 9 | K131: "realms can intervene in einar expeditions and potentially kill him or capture" |
| The stage runner advances when the floor and conditions hold | It also needs the road open: he is not a captive and not lost (`zin_watch_road_open`) | this spec |
| `zin_chr_heir_known` (the viewer knows the name) | Also true when the viewer holds the Name (`zin_watch_knows_name`) | this spec |
| The hunt (`zin_einar_start_hunt`, the 90-day discovery roll on the host) | The roll reads the Hidden Council's Clarity where it read a fixed chance | this spec |
| `zin_einar_lost` | Still the one flag for "the heir is out of the story". This spec adds how it is reached, who is guilty, and what follows | this spec |

## K133: the map of his travels (13 November 2026)

**Basis.** The owner's facts in K133 are canon: the mechanic's centre is a small map of where he has travelled; nobody knows his name, himself included, until Lerion shows him; after Yeldenne he goes to the Magical Lands to speak with Varner and later to Mirolon to warn of Volgan; following him takes strong spies; Afrit's spies find him, but only after Lerion; he does notable things wherever he travels; he gathers many companions of many peoples and many supporters. Every rule below that goes beyond those facts is the lead's decision under the owner's "make decisions yourself" (K133, points 1 to 8), not owner canon. Where this section and the rest of the spec disagree, this section holds.

| Rule before K133 | K133 | Status |
| --- | --- | --- |
| The window is a ribbon of twelve waystones (The window, Composition) | The window is built around a **map of Aoaz**: his trail on the real places, his believed position, fog over what the realm does not know, ghost marks where it was lied to. Layout plan: [docs/plans/einar_watch/map_window_layout.md](../../plans/einar_watch/map_window_layout.md) | lead decision 1; the ribbon composition below is superseded |
| A realm can hold the Name from the start (the Nether) and buy it at the Fair before stage 5 | **No one holds the Name before the naming at Gala** (`zin_einar_named`). Before it, sight stops at the Trail, and the texts call him by his deeds: the Man from the Ice, then the bynames his deeds earn (working labels). The Nether still knows from the start that an heir of Aen lives (K119), but not his face, name or road: its flag is `zin_watch_heir_lives`, and the Name comes to it like to anyone else after the naming. The Nether's Price sells, after the naming, the Name together with the Nether's knowledge of the line | owner fact; lead decision 2 |
| Each stop is a leg; the watch shows the leg | **Every stop has one notable deed**: an event the host realm feels, told to watchers as tidings, raising Renown and giving the byname. The tidings list is the list of his deeds as this realm heard them. Deeds wait for the design addendum ([docs/plans/einar_watch/k133_addendum.md](../../plans/einar_watch/k133_addendum.md)) | owner fact; lead decision 3; queued for the addendum |
| Threads give Clarity by kind | **The spy net is how a distant realm follows him.** A realm that neither hosts him nor borders his host, and has no net where he walks (the Net thread, or Plant Listeners without the agency), keeps only the Whisper: the envoy, seer, Fair and tale gains lift it toward the Trail line but not over it. Hearth, Border and Net stay as they are | owner fact; lead decision 4 |
| The Hidden Council watches through its Houses from the start | **The Hidden Council is no watcher before the naming.** After the naming it holds the strongest net: it enters the watch with the Trail, its House thread is as strong as a Net, and the canon hunt (the 90-day roll) and the stage 7 ambush follow from its sight | owner fact; lead decision 5; T5 |
| Stage 8 is the landfall and the courts | **Stage 8 has explicit legs:** the landfall on Selen's coast, the Magical Lands (Varner, who joins him with Golbran), Mirolon (the warning of Volgan), then the courts the journey already has. Stages 5, 8, 9 and 10 get real places on the map | owner fact; lead decision 6 |
| Breadth (Turn His Road, favours, the court companion, the four operations) | **Breadth stops** until the owner has seen the map in game. Built and kept: aid, bend, strike, the captive, the fall, the Whisper-Fair. Queued: Turn His Road with alternate legs, further favours, the named court companion. The four intelligence operations were built (T4b, commit `c75ba2a36`) before K133 reached the lane; their disposition is the lead's | lead decision 7 |
| — | **The Company and the Following.** He gathers named companions of many peoples (the Company) and supporters who pledge to him (the Following, the heart of his host at the Return). Both are shown beside the map. The design is the addendum's; the window keeps a Company row and a Following count | owner fact; lead decision 8; queued for the addendum |

### The stops on the map

The map shows stops, not stages. Each stop has one fixed place, which the builder turns into a position on the map base from the state's provinces (the mean of their pixels in `map/provinces.bmp`) or, at sea, from the sea zone's pixels. A stop whose host can vary keeps its fixed place on the map; the tidings name the realm that actually hosts him.

| Stop | Stage | Place | Source |
| --- | --- | --- | --- |
| The waking | 1 | Einar's Ice (`zin_is_site_einar_ice`) | journey |
| The Bridge of the Three Oaths | 2 | `zin_is_site_three_oaths` | journey (proposed episode) |
| Girdon's Winter Ford | 2 | `zin_is_site_winter_ford` | journey (proposed episode) |
| The trial in Bulligon | 2 | Gunwyn's capital | journey (proposed episode) |
| The war-king | 3 | the Grey Ford (`zin_is_site_grey_ford`, between its two states) | journey |
| The storm | 4 | the sea south of the West (sea zone of the storm) | journey, at sea |
| The wreck | 4 | the wreck island of the Islands of the South | journey |
| Gala | 5 | `zin_is_site_gala` | K133 (owner: the naming) |
| The voyage north | 6 | the lane north (sea) | journey, at sea |
| The landing | 7 | `zin_is_site_yeldenne_landing` | journey |
| Yeldenne | 7 | `zin_is_site_yeldenne` | journey |
| The landfall | 8 | Selen's coast (Selen's capital) | journey (proposed) |
| The Magical Lands | 8 | the Magical Forest's seat (the Keeper's capital) | K133 (owner: Varner) |
| Mirolon | 8 | `zin_is_site_mirolon_seat` | K133 (owner: the warning of Volgan) |
| The Return | 9 | the battlefield before Parim (the first state of `zin_is_site_aenor_court_lands`) | K133 (lead: a fixed place for the map) |
| The cliff | 10 | `zin_is_site_palace_cliff` | journey |
| Parim | 11 and 12 | `zin_is_site_parim` | journey |

## Sight: what a realm knows

### The three layers

| Layer (working label) | The realm knows | Held as | Lost when |
| --- | --- | --- | --- |
| **Whisper** | A stranger of note walks, and roughly in which land | Clarity of 1 or more | Clarity falls to 0 |
| **Trail** | Where he is believed to be, and who walks with him | Clarity at or above the Trail line | Clarity falls below the line |
| **Name** | Who he is: Einar, son of Ein, heir of Aen | the country flag `zin_watch_knows_name` | Never. A truth once known stays known |

The Name is separate from the Trail on purpose. A realm can know exactly who he is and have no idea where he is (the Nether, at the start), or follow him closely for a year believing he is only a western war-king (most of the West).

**Clarity** (`zin_watch_clarity`, country, 0 to 100) is how fresh and sure the realm's picture is. Live threads raise it at each pulse. With no live thread it decays, faster the older the last tidings are. At 0 the realm drops out of the watch and its window closes: this is the owner's "they can lose it if they lose contact".

**The believed place.** Each watcher stores the leg it last had tidings of (`zin_watch_seen_leg`) and the day of those tidings (`zin_watch_seen_day`). The window shows that leg and its age, never the true leg. A watcher on a false trail stores the false leg and does not know it.

### Threads: where knowledge comes from

Each source is a thread. A thread is live or cut, and the pulse recomputes it from cheap checks.

| Thread (working label) | Live when | Strength | Delay of tidings | How it is cut |
| --- | --- | --- | --- | --- |
| **Hearth** | The realm is his host | Highest: Clarity goes to full | None | He leaves |
| **Envoy** | One of the realm's people walks with him (sent by decision, he must accept) | High | 3 days | The companion dies or is sent away; all envoys die in the stage 7 ambush unless the crew is saved |
| **Net** | The realm's spy network in the host realm is above the Net line (`network_strength`, by state where the engine allows) | High, scaled by network strength | 7 days | The network falls; the host roots it out |
| **Border** | The realm borders the host and has sent riders | Medium | 14 days | He moves to a host the realm does not border |
| **House** | Hidden Council only: a House of the First Light stands in the host realm | Medium to high, by the Council's footholds | 10 days | The House is closed or burned |
| **Seer** | A canon source of far-sight: Gala's mirror, the Keeper of the Magical Forest, the Deliverer's artifacts | A glimpse now and then: full truth of the place, at random intervals | None, but rare | Glo: once he bears it, no far-sight finds him |
| **Bought** | The realm bought or was given tidings at the Whisper-Fair | A copy of the seller's picture, once | The seller's own age plus 5 days | It is one delivery, not a stream |

Feasibility: `network_strength` and `network_national_coverage` are country-scope triggers and `network_strength` takes a `state` [docs: `triggers_documentation.md` 6503 to 6532]. They need the intelligence agency DLC. For a player without it, the Net thread comes from the decision *Plant Listeners on the Road* (below), which costs more and yields a weaker thread. `has_dlc` exists in every scope [docs: `triggers_documentation.md` 3738].

**Why Glo blinds the seers (proposed).** From stage 7 Einar carries Glo, a crystal of a New God's power. Far-sight that reaches for him finds only light. This gives the late journey a different texture: after Yeldenne, only people on the ground can follow him.

### Tidings travel

When Einar moves to a new leg, tidings set out. Each watcher with a live thread receives them after its best thread's delay, and only then does its believed place move. A realm far down a chain of thin threads therefore always sees where he was. Tidings that arrive after he has moved again still arrive: the window shows them with their true age.

Renown carries a different kind of news. When `zin_einar_renown` passes each of two lines, a tale spreads through the lands near his road as a news event, using the existing reach rules (`zin_hears_in_<land>`). A realm that hears the tale may ask after him, which is how most realms first enter the watch.

### False trails

A **ghost-trail** (working label) is a false leg seeded on purpose. Its makers are his host, a friend with the Trail, or Einar's own companions.

- A ghost-trail is aimed at one watcher or at all watchers below a Clarity line.
- A watcher with strong threads sees through it: the higher its Clarity and the more threads it has, the likelier the lie is caught. A caught lie tells the watcher who lied.
- A watcher that swallows it believes he is on the ghost leg. Its Clarity display stays as confident as before.
- A strike made from a ghost-trail misses, spends its cost, and rolls for exposure at a penalty.

### The Whisper-Fair

Any watcher with the Trail may trade its picture. The buyer receives a copy of the seller's believed leg and its age. The seller may sell the truth as it knows it, or sell a ghost-trail.

- **Price.** The seller sets one of three asks, each a real cost to the buyer: a debt of favour (an opinion bond and a promise the seller can call in once: a vote, a passage or a loan of soldiers), goods (equipment or convoys through `send_equipment`), or coin of the realm's economy. Political power is not the price.
- **Trust.** Each sale is remembered. A buyer who acts on a sold lie and learns it marks the seller as a false tongue: lasting opinion damage, and the seller's later offers are worth less to the AI.
- **Sharing.** Faction members and a puppet's overlord may share for free.
- **The Council buys.** The Worshipdom is always in the market, through go-betweens that do not show its hand. Selling to it is the stage 4 divergence "selling news to the priests" made general.
- **The Nether's Price.** The Nether has known that the heir lives since the First Age (K119: the pact with Ailar was never fulfilled because Einar lived). It does not know where he is. Any realm that can reach the Nether's court may buy the Name before stage 5, for a pact that costs the realm lastingly and feeds the Gathering Dark. Ulgoch will not sell to the Deliverer at any price: Afrit stole his pact-name and scarred him.

Feasibility: targeted decisions evaluate `target_trigger` once a day for every country in the world [wiki: `decision_modding.md` 127 to 130], so every targeted decision here uses `target_array` over a bounded array (the watchers, the road, the friends), never an open target trigger.

## The window

**The Stranger's Road** panel (working title; for a viewer who holds the Name it reads as the Heir's Road). It opens from a sigil button on the Aoaz bar for any realm in the watch, and it is the realm's own picture, never the truth.

### Composition

**Superseded by K133** (the window is a map; see K133 above and the layout plan). Kept for the regions that carry over: the stranger, tidings, threads and eyes, actions.

One panel in the design system's mechanic-panel family ([07_interface/07_design_system.md](../07_interface/07_design_system.md)), composed for its own painted background: a road map strip across the top, three columns beneath.

| Region | Shows | States |
| --- | --- | --- |
| **The road** (top strip) | Twelve waystones, one per stage, on a painted ribbon of road from the ice to the throne. The believed place carries his marker. Stones the realm has never had tidings of are fogged | Marker steady (fresh tidings), fading (old tidings), ghosted (a caught lie is shown struck through); fog lifts stone by stone |
| **The stranger** (left column) | His portrait as this realm knows him: a hooded silhouette at Whisper, his stage portrait at Trail. His name through the existing name label (the Man from the Ice until the viewer holds the Name). Companions as small tokens, known or shadowed | Silhouette, known face, captive (chains over the frame), lost (the frame empty) |
| **Tidings** (middle column) | The last three tidings as this realm received them, each with its source thread and its age. The Clarity seal. The three journey measures: Renown always, the realm's own Regard always, Delay only at Trail | Seal in five states: dark, faint, clear, bright, certain |
| **Threads and eyes** (right column) | The realm's threads, each live, fraying or cut. "Other eyes": realms this realm has cause to think are watching (those it traded with, those caught striking, his known hosts) | Each thread in three states; eyes list scrolls |
| **Actions** (bottom bar) | Three family buttons, Aid, Bend and Strike, each opening its decision family in the decisions view. A fourth, the Captive, appears for a captor | Enabled, blocked with the reason in the tooltip, hidden |

The window displays and links. Every gameplay action is a decision or an operation with its own costs, tooltips and AI, so control integrity stays with the decisions system (`hoi4-decisions-missions`).

**Where he is on the map.** The family buttons' decisions use `highlight_states` on the believed place, so hovering shows the realm where it thinks he is [wiki: `decision_modding.md` 177 to 220]. A map icon context exists for scripted GUIs (`state_mapicon`) but vanilla never uses it [wiki: `scripted_gui_modding.md`, Context, kit note], so the design does not rely on it.

**Refresh.** The window uses a dirty variable [wiki: `scripted_gui_modding.md` 216 to 222] raised only when this realm's picture changes (tidings arrive, a thread changes state, an action resolves).

**Resolutions.** Composed at 1920×1080, checked at 1600×900 and 2560×1440. The road strip is one fixed-width picture with the stones as separate sprites, so nothing stretches.

**GUI ownership.** The panel is introduced and owned by the journey's event mechanic, so the layout goes to `hoi4_event_ui_worker` under `hoi4-scripted-gui`: identifiers `zin_watch` (scripted GUI), `zin_watch_window` (`interface/zin_watch.gui`), sprites in `interface/zin_watch.gfx`; entry point the Aoaz bar sigil `GFX_zin_bar_sigil_watch`; the states in the table above; MCP inspect, render and correction passes at each layout step and a matched final comparison.

## Intervening

Every action needs sight. Aid and Bend need the Trail. Strike needs the Trail, a fresh one, and a Mark. A realm acts on its believed place.

### Einar's Ward

His protection on the current leg is one number, **Ward** (`global.zin_watch_ward`), rebuilt whenever something that feeds it changes.

| Source | Effect on Ward |
| --- | --- |
| His own strength by stage | A high floor from the first day (the strongest man of the age), rising with each journey trait he earns |
| Companions | Each living companion adds; the stage 6 crew adds most |
| Escorts lent by friends | Each adds, up to a cap |
| The host's shelter | A sheltering host adds; a host that detains or denounces him takes away |
| Renown | The better loved, the more doors hide him |
| Glo (from stage 7) | A very large addition |
| His own army (from stage 9) | Road strikes close. Only knives in the camp remain possible, against the highest Ward of the journey |
| Wounds | A wounded Einar has less |

### Aid

| Action (working label) | Who | What it spends | What it does | Risk and counterplay |
| --- | --- | --- | --- | --- |
| **Shelter him** | Host | Stability strain while he stays; supplies | Ward up; the hunt's roll down; the host's Hearth thread cannot be bought from | A host with a House of the First Light risks the Council learning of it |
| **Lend an escort** | Any friend with the Trail | A general and soldiers locked for the leg; army experience | Ward up; an Oath-mark; a Border-strength thread while the escort rides | The escort can die in a strike; a rival who sees the escort learns the lender's hand |
| **Send ships** | Friend with a fleet, sea legs only | Convoys and fuel | Shortens the sea leg; lowers the storm; Ward up at sea | Ships can be reported at ports of call |
| **Send healers** | Friend, after a wound | Support equipment; a healer of the realm's people | Shortens the wound; an Oath-mark | None |
| **Send guides** | Realm of the land he crosses | Manpower; local knowledge (a realm of that land only) | Delay down on a land leg | None |
| **Gifts for the road** | Friend | Equipment of the realm's best make | Ward up for the leg; Regard up | Marked gifts identify the giver if he is taken |
| **Send a companion** | Friend with the Trail | A named person of the realm (a court member is absent while away) | The Envoy thread; Ward up | The companion can die; all crew die in the canon ambush unless it is weakened |
| **Lay a ghost-trail** | Host, friend, or the companions themselves | An operative's time or command; standing if caught | See False trails | A sharp watcher catches it and learns the liar |

### Bend

| Action | Who | What it spends | What it does | Risk and counterplay |
| --- | --- | --- | --- | --- |
| **Invite him** | Realm on or beside the road, Regard not negative | A feast and gifts (consumer goods strain, equipment); standing | A bid to be his next host on legs that allow a choice; the best bid by Regard and Renown wins | A snubbed rival host resents the winner |
| **Turn his road** | Host, or a neighbour with the Trail | Guides, or closed fords and tolls (a land's roads are the realm's to open or shut) | Chooses between a leg's alternate routes, changing which realms border him | Delay if the turn is hostile; Regard down |
| **Summon him to court** | Great power whose land he crosses | Standing with the West if it is seen as bullying | A short delay; the summoner gains the Trail | The existing Coldor and Melkgard summons, made general |
| **Hold the passes** | Realm on the next leg | Divisions tied down on the border | He cannot enter until the hold ends or he is guided round | Long holds anger his friends |
| **Feed a rival a lie** | Any watcher at the Whisper-Fair | See the Whisper-Fair | A rival acts on a ghost | The false tongue mark |

### Strike

A strike has two steps. **Marking** prepares it. **The blow** resolves it.

**The Mark** (`zin_watch_mark`, country, 0 to 100) is the realm's preparation against him on this leg. It rises while the realm shadows him and falls to 0 when he moves. Shadowing is an operation for realms with operatives and a costlier decision for those without.

| Blow | Needs | Spends | Can end in |
| --- | --- | --- | --- |
| **Ambush on the road** | Fresh Trail; Mark; soldiers able to reach the believed place | Command; a general for the season; the soldiers' readiness | Miss; wound; a companion's death; capture; his death |
| **Knives in the dark** | Fresh Trail; high Mark; operatives | The operatives are at risk of capture or death | Miss; wound; his death |
| **The snatch** | Fresh Trail; high Mark; operatives or picked soldiers; a place to hold him | As above, and a prison | Miss; capture |

**Resolution.** The blow compares the striker's **Reach** (Clarity, Mark, the kind of blow, the striker's means) with his Ward. The result is one roll from a weighted list whose weights are computed from Reach and Ward, so every factor above moves the odds. `random_list` accepts a variable as a weight [docs: `effects_documentation.md` 5413 to 5425].

| Result | What happens |
| --- | --- |
| **A blow at nothing** | The striker was on a ghost-trail or the tidings were too old. Costs are spent. Exposure roll at a penalty |
| **Turned back unseen** | Nothing changes. The Mark is spent |
| **Turned back and seen** | The striker is exposed (below). Ward rises for the rest of the leg |
| **Wounded** | Delay; `zin_einar_wound`; Ward down for the wound's length |
| **A companion falls** | That companion dies. Envoy threads through him are cut |
| **Taken** | He is a captive (below) |
| **Slain** | The heir is lost (below). Only if the game rule allows it |

**Exposure.** An exposed striker is named to his host, to Einar (Regard collapses) and to every watcher with the Trail. Consequences scale with who he is to them: the Golden Cause and his friends gain a claim to answer the striker, Light-aligned realms condemn, and after the naming a strike is a strike at the line of Aen. The Deliverer rewards in secret, which a later reveal can make very expensive for the striker.

**Counterplay.** The host can sweep for shadows (cuts Marks and Net threads, at a cost in manpower and standing with the realms it expels). Friends can lay ghost-trails. Escorts and shelter raise Ward. Einar moving on resets every Mark.

### The captive

A taken Einar is held by one realm (`global.zin_watch_captor`). The road is closed while he is held, and delay grows. The captor gets its own decision family.

| Choice | Needs | What follows |
| --- | --- | --- |
| **Hold him** | A prison | Leverage: each season the captor may ask one thing of one of his friends. His friends learn where he is at their own Clarity |
| **Ransom him** | A friend to pay (Regard of 25 or more) | The payer gives goods, land rights or an oath; he is freed with delay; the payer earns the strongest Oath-mark; the captor is remembered |
| **Hand him to the Deliverer** | The Worshipdom exists | The Deliverer's favour (a real and lasting boon) and its secret. He is held by Afrit: a short window in which a rescue through the palace is possible, then the heir is lost. Afrit's veil holds longer. If the truth later comes out, the realm that sold the heir of Aen bears it |
| **Turn him** | Before the naming only; the captor has treated him with honour | **The Kept War-King** (working label): he has no memory and no cause yet, and he serves the realm that won his trust as its general, with his journey traits. The journey waits. When Gala's seekers reach him with his name, the captor chooses: release him with honour (Regard very high, the strongest First Friends claim) or try to keep him (he leaves by force, and the realm pays for it) |
| **Kill him** | The game rule allows it | Quietly or in the open. See the heir falls |

**He does not sit still.** A mean-time event in the captor's scope has him break his chains. It comes sooner the later the stage (he is stronger), the weaker the prison's garrison, the longer he is held, and the more his friends have prepared. It never fires for a Kept War-King who is content.

**Rescue.** A friend with the Trail on his prison can come for him: an operation for realms with operatives (ZIN already ships a general-rescue operation key to mirror), or a storming for a realm at war with or bordering the captor. Gala always learns where he is when the stage 5 floor passes, through the mirror, and always tries.

### The heir falls

If he is slain, or lost in Afrit's hands, `zin_einar_lost` is set and the story turns:

- **Bloodguilt** (working label). The killer is stored. If the killing was open, or is later exposed (a captured operative, a sold secret, the Deliverer's fall), the killer carries a lasting mark: his friends' claims, the Light's condemnation, and after `zin_afrit_revealed` the knowledge of whose work it did.
- **The Banner Without a King** (working label). Realms with high Regard may take up his cause. The one he trusted most raises the banner and gathers the coalition his Renown would have brought, with the second bearer of Glo as its champion (the existing second-bearer route). It is weaker than his Host and can still win.
- **The Deliverer unopposed.** Afrit's veil holds, the palace has no heir to open it, and the existing Ashen Throne route becomes the likely ending unless the Banner prevails.
- **The Golden Cause** fares as the endings spec already decides for `zin_einar_lost`.

### What the king owes

Aid is remembered as **Oath-marks** (`zin_watch_oath_marks`, country). At the coronation, each realm with marks is offered one boon from a list that grows with its marks and its Regard: a guarantee, a returned right, a share in Aenor's trade, a seat among the First Friends. A realm that both helped and struck gets nothing and is told why.

## What it changes, stage by stage

| Stage | Who can know | What intervention can change |
| --- | --- | --- |
| 1 The Man in the Ice | His host; the Nether (the Name, no place) | Nothing but shelter. Nobody else has heard |
| 2 The Road South | Hosts, their neighbours, traders' realms | Western rivals can take or turn a nameless strong man: the Kept War-King is likeliest here and in stage 3 |
| 3 The War-King | The West, by Renown | A war-king is a political target: belligerents may strike to end his peace. His death here ends the confederation |
| 4 The Storm | Islands of the South; the Council if news is sold | Selling news gives the Council the Trail early |
| 5 Gala | Gala; realms Gala tells | The naming. Friends told by Gala gain the Name. The Council's hunt sharpens |
| 6 The Voyage North | Ports of call; those with envoys aboard | Ships, false trails and reported sails decide how strong the ambush is |
| 7 Yeldenne | The landing's owner; the Council | The canon ambush is a strike resolved by these rules with a floor: on the historical path it kills the crew and never him. Help can save crew |
| 8 The Warnings | Every court he speaks to | He tells his own name: courts that heed gain the Name. Handing him over is a capture by the crown |
| 9 to 11 The Return, the Cliff, the Palace | The world | He leads an army. Only knives remain, against his highest Ward. The cliff and the palace follow their own specs |
| 12 Crowned | The world | What the king owes |

## AI

Each actor reads its stance from existing flags and measures. Weights marked ⚖ are probability-bearing and go through the audit cycle (`hoi4_ai_probability_auditor`, `hoi4.probability_inspect` baselines, compare after the patch).

| Actor | Seeks sight | Aids | Bends | Strikes | Never |
| --- | --- | --- | --- | --- | --- |
| **Hosts on the historical path** | Have it | Shelter ⚖ high | Canon options only | No | Lethal strike |
| **Gala** | Always from stage 4; the mirror | Everything it can from stage 5 | Invites him at stage 5 | No | Sells tidings to the Council |
| **Friends (Regard 25 or more)** | Yes ⚖ by nearness and Renown | Escort, healers, ships ⚖ by means | Invite ⚖ | No | Strike |
| **Western rivals (stage 2 and 3 belligerents)** | Yes while he is in the West | No | Hold the passes, summon ⚖ | Ambush or snatch ⚖ only off the historical path, by how much his peace costs them | Lethal strike on the historical path |
| **The Hidden Council (Worshipdom)** | Always once it has heard: Houses, buyers, artifacts | No | Feeds lies to his friends ⚖ | The canon hunt and ambush; more only off the historical path ⚖ by Clarity | Buys from the Nether |
| **The Nether** | Does not watch | No | No | No | Sells the Name to the Worshipdom |
| **Volgan's realms** | Only from stage 8 | No | No | Knives ⚖ rare, late | — |
| **The crown of Aenor** | From stage 8 | Shelter or hear him ⚖ by the Deliverer's hold on the court | Summon | Hand him over ⚖ by the same | — |
| **Bystanders** | Only if a tale reaches them ⚖ low | Rarely | No | No | — |

Scripted GUI buttons carry no AI: the AI acts through the decisions and operations.

**Named scenarios for the audit.** S1 historical path, every actor (expected: no lethal strike before stage 9, the canon ambush only). S2 free path, a strong western rival at war with the confederation in stage 3 (expected: a snatch attempt is possible, below a stated ceiling). S3 the Council with a House in the host realm and Clarity above the Trail line, stage 6 (expected: the hunt dominates other choices). S4 a friend with a fleet in stage 6 (expected: ships offered). S5 a captor AI before the naming with high Regard (expected: turn or ransom, never kill). S6 a captor AI aligned with the Deliverer after the naming (expected: hand over above kill). S7 the watchers array full (expected: no starvation of human watchers).

## Game rule

`zin_rule_einar_fate` (working label), in the ZIN rule group: **Historical** (the AI never tries a lethal strike or a capture outside canon; a player still may), **Open** (default: the AI may capture off the historical path, and kill only from stage 8), **Merciless** (the AI may kill from stage 2), **Sacred** (nobody can kill him; capture stays possible).

## Engine design

No part of this iterates every country on a timer. The journey already runs a seven-day pulse as a hidden event on his host (or a fallback realm). The watch hangs one call on that pulse and walks only the watchers array.

### Driving

| Moment | Where it runs | What it does |
| --- | --- | --- |
| Journey pulse (every 7 days, existing `zin_einar_pulse`) | The host's scope | `zin_watch_pulse`: for each watcher in `global.zin_watchers`, recompute threads, apply gain or decay, drop the fallen; rebuild Ward if dirty; captive clock |
| Leg change (from `zin_einar_advance_stage`, `zin_einar_set_host`, and leg events) | The new host's scope | `zin_watch_new_leg`: set the true place; reset Marks; rebuild `global.zin_watch_road` (host and its neighbours, through `every_neighbor_country`); send tidings to each watcher as a delayed hidden event; offer the neighbours the riders event |
| Tidings arrive | The watcher's scope (delayed `country_event`) | Move the believed leg, stamp the day, raise the dirty variable |
| Renown lines | News event with the existing reach rules | The option sets `zin_watch_heard_tale` on the reader, which opens *Ask After the Stranger* |
| A realm acts | Its own decision or operation | Costs, resolution, consequences |

`for_each_scope_loop` walks an array of scopes [docs: `effects_documentation.md` 4296]; `add_to_array` and `remove_from_array` maintain it [2278, 6016]; `every_neighbor_country` is bounded by the host's borders [3977]. Loops stop at 1,000 iterations, far above the watchers cap.

### Names

**The place on a leg (T1).** The true place is the capital state of his host, read from the host's scope when he moves (`global.zin_watch_place`; 0 at sea or between hosts), never a state id written in script. The legs table (`tools/content/data/mech_watch.json`) names, for each stage, whether it is a land or sea leg and the key site of the stage where one exists (the key-site triggers of `sites.mjs`), for the map highlights of later tranches.

**Costs (T1).** ZIN has no realm-wide coin: the only treasury is Aenor's (`zin_aenor_gold`, 00_contract_additions.md). The seek decisions therefore cost political power, which the spec forbids only as the Whisper-Fair's price; "coin" at the Fair becomes a timed strain on consumer goods (T3).

**Script constants** (`common/script_constants/zin_watch.txt`, category `zin_watch`): every number: the Trail line, the Net line, thread strengths, thread delays, decay base and age factor, the watchers cap, ghost-trail catch factors, Mark gain and thresholds, Reach and Ward factors, result weights, captive delay per pulse, escape mean time and its modifiers, exposure chances, Oath-mark values, prices. Duration fields that reject constants take them through a variable first.

| Name | Kind | Scope | Meaning |
| --- | --- | --- | --- |
| `zin_watchers` | array of countries | global | Realms in the watch |
| `zin_watch_road` | array of countries | global | Host and its neighbours on this leg (targets of road decisions) |
| `zin_watch_friends` | array of countries | global | Watchers with Regard of 25 or more (targets of ransom and rescue) |
| `zin_watch_leg` | variable | global | The true leg |
| `zin_watch_place` | variable | global | The true place (a state id; 0 at sea) |
| `zin_watch_leg_day` | variable | global | The day he reached this leg |
| `zin_watch_ward` | variable | global | His Ward on this leg |
| `zin_watch_ghost_leg`, `zin_watch_ghost_by` | variables | global | The ghost-trail abroad and its maker |
| `zin_watch_captor`, `zin_watch_killer` | country variables | global | Who holds him; who slew him |
| `zin_watch_clarity` | variable | country | 0 to 100 |
| `zin_watch_seen_leg`, `zin_watch_seen_day` | variables | country | The believed leg and the day of the tidings |
| `zin_watch_mark` | variable | country | Preparation to strike on this leg |
| `zin_watch_oath_marks` | variable | country | Aid remembered |
| `zin_watch_bond` | variable | country (captor) | Trust won from a captive before the naming |
| `zin_watch_ui_tick` | variable | country | The window's dirty variable |
| `zin_watch_knows_name` | country flag | country | Holds the Name |
| `zin_watch_thread_hearth`, `_envoy`, `_net`, `_border`, `_house`, `_seer` | country flags | country | Live threads |
| `zin_watch_heard_tale`, `zin_watch_on_ghost_trail`, `zin_watch_false_tongue`, `zin_watch_exposed` (timed), `zin_watch_struck` | country flags | country | States |
| `zin_watch_captive`, `zin_watch_kept`, `zin_watch_held_by_deliverer`, `zin_watch_bloodguilt_known`, `zin_watch_banner_raised` | global flags | — | The road's states |

**Scripted triggers:** `zin_watch_in_watch`, `zin_watch_has_whisper`, `zin_watch_has_trail`, `zin_watch_trail_is_fresh`, `zin_watch_knows_name_trigger`, `zin_watch_road_open`, `zin_watch_can_strike`, `zin_watch_lethal_allowed`, `zin_watch_is_captor`, `zin_watch_is_friend`. Every check a player can see has a `custom_trigger_tooltip` with the real requirement, and implementation-only flags sit in `hidden_trigger`.

**Scripted effects:** `zin_watch_pulse`, `zin_watch_new_leg`, `zin_watch_join` (adds ROOT to the watchers, respecting the cap), `zin_watch_leave`, `zin_watch_recompute_threads`, `zin_watch_send_tidings`, `zin_watch_receive_tidings`, `zin_watch_lay_ghost_trail`, `zin_watch_sell_tidings`, `zin_watch_rebuild_ward`, `zin_watch_resolve_strike` (argument `zin_arg_kind`), `zin_watch_expose`, `zin_watch_take_captive`, `zin_watch_free`, `zin_watch_slay`, `zin_watch_add_oath_mark`, `zin_watch_pay_what_is_owed`. Arguments follow the journey's convention (temporary variables `zin_arg_<name>`). Before writing any of them, the builder checks `common/scripted_effects/zin_dynamic_effects.txt` for a helper that already does the job (for example `zin_realm_hears_of` for reach), and each new reusable effect is documented in `docs/zin_dynamic_effects.md` in the same change.

**Events** (namespace `zin_watch`): hidden tidings delivery; the riders offer to neighbours; the tale (two news events); ghost-trail caught and swallowed; strike results, one per result, to striker, host and friends as each would learn it; exposure; capture; the captor's seasons; the chains break; ransom offered and answered; the Deliverer asks for a prisoner; the Kept War-King and the seekers; rescue results; the heir falls; Bloodguilt comes to light; the Banner Without a King; what the king owes. Capture, the heir's fall and the Banner are candidates for the super-event treatment under `hoi4-super-events`.

**Decisions:** categories `zin_watch_seek`, `zin_watch_aid`, `zin_watch_bend`, `zin_watch_strike`, `zin_watch_captive`. The join decisions are *Ask After the Stranger*, *Plant Listeners on the Road* and *Send a Companion*; the rest are the tables above.

**Operations** (need the intelligence agency DLC): `operation_zin_shadow_the_stranger` (raises the Mark and gives the Net thread), `operation_zin_knives_in_the_dark`, `operation_zin_snatch`, `operation_zin_free_the_stranger`. Operation definitions take `days`, `operatives`, `network_strength`, `requirements`, `on_start` and `outcome_execute` [wiki: `intelligence_operation_modding.md`, Operation definition]; operative losses reach script through `on_operative_captured` and `on_operative_death` [wiki: `on_actions.md` 686 to 699]. Each has a decision twin for a player without the DLC.

**On actions:** none on a timer. `on_annex` and `on_capitulation` already guard the host; they also free or move a captive and drop the realm from the arrays.

### Feasibility notes

| Reliance | Evidence | If it fails |
| --- | --- | --- |
| Variable weights in `random_list` | [docs] effects documentation 5420 | Bucketed fixed lists chosen by comparing Reach and Ward |
| `network_strength` by state | [docs] triggers documentation 6517 | Whole-country strength |
| Bounded targeted decisions through `target_array` | [docs] decision modding kit notes | Decisions aimed at the host only |
| Dropping the weakest watcher when the array is full (`find_lowest_in_array`) | Checked in T1: [docs] effects documentation 4265 to 4277; it compares the array's own elements, not each watcher's Clarity, so it cannot pick the weakest watcher | **Fallback taken:** a full array refuses new AI watchers and always admits a human (`zin_watch_join`) |
| Soldiers near the believed place for an ambush (`divisions_in_state`) | Checked in T1: [docs] triggers documentation 2648 to 2660, country scope, `state = <id>` and `size`; ZIN pastes a state id into it through `meta_trigger` already (`zin_aenor_court` scripted triggers) | — |
| The Net thread's target (`network_strength` names its target by tag) | [docs] triggers documentation 6517 to 6532 | The host's tag pasted in with `meta_trigger` (`zin_watch_net_live`) |
| A delay held in a variable for the tidings (`country_event` takes numbers) | [docs] effects documentation 2943 to 2963 | `meta_effect` with the variable (`zin_watch_post_tidings`) |
| Per-viewer text for the name | Corrected in T1: `zin_loc_einar` was used by 26 texts but defined nowhere, and `zin_ui_stranger_name` does not exist | The watch defines `zin_loc_einar` (Einar for a viewer who knows the name, else the war-king of the West, else the man from the ice) |
| `state_mapicon` marker | [docs], no vanilla use | Not used; `highlight_states` instead |

## Text and tone

The implementation writes the final text. Direction for each surface:

- **Voice.** Rumour first. Early texts are what a tired rider or a harbour clerk says, and they disagree with each other. Certainty arrives late and plainly.
- **The name.** Never "Einar" for a viewer who does not hold the Name; always through the existing labels. Before the naming, texts may not hint at a throne.
- **Tidings lines.** Each carries its source and its age in the realm's own calendar. A sold lie reads exactly like the truth.
- **Strikes.** No heroics. A captor's texts are practical: what he costs to hold, what he might fetch. A killer's texts are quiet.
- **The Kept War-King.** Warm, and uneasy: a man with no past who is good at war and grateful.
- **Bloodguilt.** Told from the outside, as others come to know it.
- **Humour.** Dry, in the Whisper-Fair only: sellers swear to things they cannot know.
- **Avoid.** Real-world words, spy-thriller jargon, and any line that tells the player a danger is coming.
- **Research gates.** None: no sourced quotes are needed.

## Art

| Asset | Sprite | Size | Folder | Source |
| --- | --- | --- | --- | --- |
| Panel background with the road ribbon | `GFX_zin_watch_bg` | panel size from the layout pass | `gfx/interface/zin/watch/` | generated |
| Twelve waystones, known and fogged | `GFX_zin_watch_stone` (frames) | from the layout pass | same | generated, one sheet |
| His marker: steady, fading, ghosted | `GFX_zin_watch_marker` (3 frames) | same | same | generated |
| Clarity seal, five states | `GFX_zin_watch_seal` (5 frames) | same | same | generated |
| Seven thread icons, three states each | `GFX_zin_watch_thread_<key>` | small icon | same | generated |
| The hooded silhouette | `GFX_zin_watch_stranger_unknown` | portrait frame | same | generated |
| Captive and lost frame overlays | `GFX_zin_watch_frame_chains`, `_empty` | portrait frame | same | generated |
| Family buttons: aid, bend, strike, captive | `GFX_zin_watch_family_<key>` | button | same | generated |
| Aoaz bar sigil | `GFX_zin_bar_sigil_watch` | 28 | bar sigils | generated |
| Decision and category icons | `GFX_decision_zin_watch_<key>`, `GFX_decision_category_zin_watch_<key>` | decision icon | `gfx/interface/zin/decisions/` | catalog art where it fits, new otherwise; each listed in the tranche plan |
| Event pictures: the tale, the ghost-trail, the ambush, the chains, the ransom, the kept war-king, the seekers, the rescue, the heir falls, bloodguilt, the banner, what the king owes | `GFX_zin_evt_watch_<key>` | event picture | event pictures | generated, cinematic, Einar by his stage look (K126) |
| Achievement icons | `GFX_zin_ach_watch_<key>` | 64×64 | achievements | generated |

All pictures go through `hoi4_imagegen` on the owner's plan and are recorded in the provenance log. Sprites are registered before art is requested so names never change.

## Achievements

| Working key | Route | Unlock | Difficulty |
| --- | --- | --- | --- |
| `watch_road_kept` | A non-host friend | Hold the Trail unbroken from stage 2 to the coronation and earn five Oath-marks | Hard: one cut thread ends it |
| `watch_three_ghosts` | A protector | Three strikes by others land on your ghost-trails in one game | Hard |
| `watch_kept_and_released` | A western realm | Turn him, keep him a full year, and release him with honour when the seekers come | Medium, rare |
| `watch_sold_twice` | A trader | On one leg, sell the truth to one buyer and a ghost to another, and stay unmarked | Medium |
| `watch_no_song_for_the_ice` | A dark route | Slay him before he is named and stay unexposed to 4A 1760 | Very hard |
| `watch_the_brothers_gift` | A turncoat | Hand him to the Deliverer, then free him from the palace yourself | Very hard |
| `watch_banner_without_a_king` | His truest friend | After he falls, raise the Banner and bring the Deliverer down | Very hard |
| `watch_the_nethers_price` | A realm that paid | Buy the Name from the Nether, use it to save him, and see him crowned | Hard |

## Acceptance scenarios (the Linux run)

1. **Start.** At the start nobody is in the watch and no window shows; the Nether holds the Name and nothing else.
2. **Entry.** After he wakes, his host has the window; a neighbour that sends riders gains it; a realm across the world does not.
3. **Loss.** Cut a watcher's only thread and advance two seasons: its seal dims, its marker fades, and the window closes.
4. **Lag.** A Border watcher's marker moves 14 days after he does.
5. **Ghost.** Lay a ghost-trail on a weak watcher; its window shows the false stone; its strike lands on nothing and it is exposed.
6. **Fair.** Sell tidings both true and false; the false tongue mark appears when the lie is acted on.
7. **Strike.** With the rule Open, a prepared snatch can take him; the road closes; the captor's family appears.
8. **Captive.** Ransom, hand-over, turning and the chains breaking each run to their end.
9. **Fall.** A slaying sets the lost heir; the Banner can be raised; the second bearer route opens.
10. **Canon.** An observer game on the historical path reaches the coronation with no lethal strike before stage 9.
11. **Cost.** The pulse with a full watchers array shows no measurable slow-down, and no error lines come from the watch.

## Open choices the owner may want to change

1. Whether he can be killed before the naming at all (the rule defaults to Open).
2. The Kept War-King as an alternate path.
3. The Nether selling the Name.
4. Glo blinding far-sight.
5. Handing him to the Deliverer leading to his loss unless rescued.
6. The names in this spec: the Stranger's Road, Whisper, Trail and Name, Clarity, threads, ghost-trails, the Whisper-Fair, the Mark, Ward and Reach, Bloodguilt, the Banner Without a King, Oath-marks.

# The Stranger's Road: the watch on Einar

Owner decision K131. The design is in `docs/specs/04_mechanics/einar_watch.md` and the build plan in `docs/plans/einar_watch/tranches.md`. This document describes what is built, tranche by tranche.

## What it does (T1, sight)

Each realm has its own picture of the man from the ice: how fresh it is (Clarity, 0 to 100), the stage it believes he is at, the place, and the day of its last tidings. Nothing is shared. A realm in the watch keeps its picture alive through threads; with no live thread the picture fades, and at 0 the realm drops out of the watch.

### Step by step

1. **Waking.** When the journey starts and he gets a host, `zin_watch_new_leg` admits the host to the watch with the Hearth thread: full Clarity and no delay. At game start the Nether knows only that an heir of Aen lives (`zin_watch_heir_lives`, on_startup, `common/on_actions/zin_watch.txt`), not his name, face or road (K133).
2. **Moves.** Every move of the heir calls `zin_watch_new_leg` from the journey's own effects (`zin_einar_set_host`, `zin_einar_clear_host`, `zin_einar_advance_stage`). It stamps the true stage and place (the host's capital state; 0 at sea), rebuilds the road array (`global.zin_watch_road`: the host and its neighbours), and sends tidings to each watcher.
3. **Tidings.** Each watcher's threads decide its delay: the host hears at once; an envoy 3 days; a web of agents 7; listeners 10; a House of the First Light 10; riders on the border 14. The tidings set out with the place of the day they left and arrive as a hidden delivery (`zin_watch.1`). Only the newest tidings on their way count. A watcher with no live thread hears nothing.
4. **The pulse.** The journey's seven-day pulse calls `zin_watch_pulse`, which walks only `global.zin_watchers`. Each watcher's threads are recomputed. The strongest live thread raises Clarity; with none it decays by a base amount plus one point per 30 days since the last tidings. The seers (Gala's mirror, the Keeper of the Magical Forest, the Deliverer's artifacts) sometimes glimpse the truth, until he bears Glo. A watcher at 0 leaves, and a human player is told (`zin_watch.6`).
5. **Entering.** A neighbour of his host is offered riders (`zin_watch.2`, once per leg). When his Renown passes 25 and again 60, the tale of him (news `zin_watch.3` and `.4`) reaches the realms of the land that keeps him and their neighbours (the K61 reach rules). Those who hear may take *Ask After the Stranger*, which admits them and sends one delivery three weeks late.
6. **Listeners.** A realm without the intelligence agency DLC can take *Plant Listeners on the Road*. For half a year, listeners near the court that keeps him are a thread while he stays there; they do not follow him.
6b. **The distant keep only the Whisper** (K133). A realm with no one near him (no Hearth, Border riders, web of agents, Listeners, House or envoy) has its Clarity capped at `distant_max` (35), below the Trail line (40), at every pulse. The tale, the seers, asking after him and bought tidings still lift it toward the line, but only a spy net or someone at his side keeps a distant realm on his trail.
6c. **The Hidden Council after the naming** (K133). The Worshipdom cannot enter the watch before the naming (`zin_watch_council_barred` in `zin_watch_join`). At the naming it joins with Clarity `council_clarity` (60, above the Trail line), its House thread opens and fresh tidings reach it. The House is as strong and as fast as a Net (`gain_house` and `delay_house` equal the Net's). The journey reads its sight (`zin_watch_council_sees_him`): the stage 7 ambush is one stronger, and the stage 8 hunt finds his shelter 40 times in 100 instead of 15 or 25 (evidence in `docs/plans/einar_watch/fixtures/probability_baseline.md`).
6d. **The stops of the map** (K133). The map window shows 17 stops (`data.stops`, spec section K133). `zin_watch_set_stop` sets `global.zin_watch_stop` whenever he moves (in `zin_watch_new_leg`) and after the stage 7 ambush. The stop comes from the stage, the host and the journey's flags: within stage 2 the Bridge, the Winter Ford (the ford host) and Bulligon; at sea or on the wreck in stage 4; the landing or Yeldenne in stage 7; and Selen's coast, the Magical Lands (the Magical Forest hosts him) or Mirolon (Mirolon hosts him) in stage 8. Each realm's believed stop (`zin_watch_seen_stop`) travels with its believed leg through every carrier: tidings now, tidings delayed, the Fair, sharing, and the history of the last three tidings. A lie or a ghost-trail names a stage only, so its stop is that stage's first (`zin_watch_stop_of_leg`). The strike still compares leg and place.
6e. **The stage 8 legs** (K133, journey). After the landfall he goes to the Magical Lands 360 days into stage 8 (`forest_after_days`), war or no war: *The Bearer in the Forest* (`zin_einar.86`), then Varner and Golbran (`.87`, `.168`). Sixty days after *The Wizard and the Bearer*, the stage 8 runner sends *The Warning at Miherta* (`zin_einar.171`, new) to Mirolon. If Volgan has already retaken it (`zin_mirolon_fallen`, which the vault puts in 4A 1755), the warning goes to the realm that shelters Mirolon's exile court (realm life G9), with its own text. If there is none, the leg is skipped. On the map, his stop is Mirolon's when Mirolon or the realm keeping its exile court hosts him. If Mirolon hears him out (the historical choice), he becomes Mirolon's guest, Mirolon gains the spirit *Warning Heeded* and his Regard, and the courts' warnings (`.83`) follow as before. The deed this stop earns waits for the K133 addendum.
7. **The Name.** No one holds the Name before the naming at Gala (K133): `zin_watch_grant_name` does nothing until `zin_einar_named` is set. When Gala names him, Gala, the Nether (which then knows whose name it is), his host and every watcher who is his friend (Regard 25 or more) learn the Name (`zin_watch.5` for a human). From stage 8 each host learns it from his own mouth. `[zin_loc_einar]` shows "Einar" to a realm that knows it, "the war-king of the West" once he is one, and "the man from the ice" otherwise. The Chronicle's `zin_chr_heir_known` also opens for a realm that holds the Name.
8. **Debug.** *Read the Road* (debug mode only) writes a realm's picture to the game log.

### Interaction with other systems

- **Einar's journey** (`mech_einar.mjs`, `mech_einar_scripts.mjs`): the pulse and the moves call into the watch, and the stage runner advances only while the road is open (`zin_watch_road_open`: he is not a captive and not lost).
- **News reach** (`zin_hears_in_<land>`): the two tales reach only the lands near his road.
- **Intelligence**: the Net thread reads `network_strength` against the host, with the host's tag pasted in by `meta_trigger`.
- **The Chronicle**: `zin_chr_heir_known` includes the Name.
- **On annexation**, an annexed watcher leaves the watch.

### Names

Constants: `common/script_constants/zin_watch.txt` (category `zin_watch`, from `tools/content/data/mech_watch.json`). Triggers and effects: `common/scripted_triggers/zin_watch.txt`, `common/scripted_effects/zin_watch.txt`. Events: namespace `zin_watch` (1 to 6). Decisions: category `zin_watch_seek`. Scripted localisation: `zin_loc_einar`, `zin_watch_clarity_text`, `zin_watch_seen_leg_text`. These effects are specific to the watch; none is a general dynamic effect for `docs/zin_dynamic_effects.md`.

Engine fields that take only numbers are written from the same data table: the decision costs, the listeners' days, the AI weights, and the network line inside `meta_trigger`. The tidings delay goes through `meta_effect`.

## Aid, bend and the Whisper-Fair (T3)

Code: `tools/content/modules/mech_einar_watch_t3.mjs`. Texts and tuning: `mech_watch.json` (`t3`, `constants`, `literals`).

### Einar's Ward

`zin_watch_rebuild_ward` keeps one number, `global.zin_watch_ward`, his protection on this leg. It adds:
- a base of 40;
- 3 per stage;
- 6 per companion;
- 8 per escort (three at most);
- 10 if his host shelters him;
- renown divided by 5;
- 5 for gifts;
- 10 for ships at sea;
- 30 for Glo;
- 40 for his own army from stage 9.

It takes away 20 for an unhealed wound. Every move (`zin_watch_leg_reset`, called by `zin_watch_new_leg`) ends the per-leg aid and rebuilds it. The strikes of T4 read Ward.

### The acts

Each realm may make one aid or bend act per leg (`zin_watch_acted_this_leg`); shelter, healers, a companion and a false trail have their own limits. Costs are real:

| Decision (category) | Who | Cost | Effect |
| --- | --- | --- | --- |
| Shelter Him (aid) | his host | 25 political power, 2% stability | Ward +10 for the leg; an Oath-mark |
| Lend an Escort (aid) | a friend with the Trail, not the host | 25 command power, 10 army experience | Ward +8 (three escorts at most); a border-strength thread while the escort rides; an Oath-mark |
| Send Ships (aid) | a friend with the Trail, while he is at sea | 10 convoys | 20 days less delay, Ward +10; an Oath-mark |
| Send Healers (aid) | a friend with the Trail, while he is wounded | 20 camp gear | The wound no longer weakens Ward; an Oath-mark |
| Send Guides (aid) | a realm on his road with no grudge | 2,000 manpower | 15 days less delay |
| Gifts for the Road (aid) | a friend with the Trail | 200 arms | Ward +5, Regard +5; the giver is recorded (T4: a captor learns it) |
| Send a Companion (aid) | a friend with the Trail, an unhired advisor at court, fewer than 3 envoys with him, never named a striker | 50 political power, 5 army experience | The Envoy thread (tidings in 3 days); the court member walks with him (Ward +3, *Walks with the Stranger* at home); an Oath-mark |
| Lay a False Trail (aid) | his host or a friend with the Trail, once per leg | 40 political power | See below |
| Invite Him (bend) | a realm on his road with no grudge | 50 arms, a 60-day feast strain on consumer goods | Regard +10, which weighs where the journey chooses a host by Regard |
| Close the Fords (bend) | a realm on his road with the Trail | 25 political power | 30 days more delay, Regard −5 |
| Summon Him to Court (bend) | a great realm on his road | 50 political power | 20 days more delay, Regard −5, the summoner sees him for itself |
| Hold the Passes (bend) | a realm on his road with ten divisions | 50 command power | He cannot move on for 60 days, Regard −10, his friends think less of the holder |

### False trails

`zin_watch_lay_ghost_trail` sets a false leg one stage behind the true one. Each watcher below Clarity 80 that is neither the maker nor his friend rolls to see through it. The chance is 10, plus half its Clarity, plus 10 per live thread. One that sees through it learns who lied (`zin_watch.13`). One that does not believes the false leg, with tidings that look fresh. The next true tidings set it right.

### The Whisper-Fair (category `zin_watch_fair`)

- **Selling.** *Offer Our Tidings* and *Sell a False Trail* target a realm in the watch (never oneself, one's overlord or one's subject): 10 political power, once a month. The seller names the ask in `zin_watch.14`: the buyer's word (an opinion bond, and the seller may later *Call In a Favour* for military access, `zin_watch.12`; refusing costs opinion), 100 arms, or coin (a 180-day consumer-goods strain on the buyer and a small easing for the seller); or it withdraws. The buyer accepts or refuses in `zin_watch.10`. An AI buyer trusts a seller known as a false tongue far less. The copy arrives after 5 days, with the seller's own age. A bought lie is believed. When true tidings arrive, the buyer learns who sold it: the seller is marked `zin_watch_false_tongue`, the buyer's opinion of it falls by 40, and the buyer gets `zin_watch.11`.
- **Sharing.** *Share Our Tidings* is free between faction allies, overlord and subject.
- **The Nether's Price.** Any realm that does not know the name, after the naming at Gala (K133; before it, no one holds the Name to sell), not at war with the Nether, and never the Worshipdom, may pay 100 political power. It learns the Name, takes the lasting idea *The Nether's Price* (−5% stability, −5% political power), and adds 3 to the Gathering Dark.

### Simplifications against the spec

- **Turn His Road** is *Close the Fords*, a hostile delay. The journey data has no alternate routes between which a road could be turned.
- **Calling in a favour** asks for military access only; a vote or a loan of soldiers is not built (queued after T5, `tranches.md`). The seller-set ask is built as the spec has it (lead disposition).
- **A companion** is a political and military cost, not a named court member who leaves the court.
- **The false-tongue mark** is set when true tidings expose a bought lie, not only when the buyer acts on it (T4 adds the strike at a ghost).
- **Invite Him** is a Regard bid. It decides a host only where the journey already picks one by Regard: the stage 8 fallback and a lost host.

## Strike, the captive and the fall (T4)

Code: `tools/content/modules/mech_einar_watch_t4.mjs`. Texts and tuning: `mech_watch.json` (`t4`, `constants`).

### Striking

1. **The Mark.** *Shadow Him* (category `zin_watch_strike`, 25 political power, every 14 days) raises the striker's Mark by 20, to at most 100. Every Mark is spent when he moves on (`zin_watch_marks_reset`).
2. **The blow.** It needs the Trail, fresh tidings (less than 30 days old, `zin_watch_trail_is_fresh`) and a Mark of 40. Knives need 60. The striker cannot be his host.
   - *Ambush on the Road*: 50 command power; before stage 9.
   - *Knives in the Dark*: 75 political power; only where his death is allowed.
   - *The Snatch*: 75 political power and 25 command power; needs a garrison of ten divisions (the prison) and capture to be allowed; before stage 9.
3. **The roll** (`zin_watch_resolve_strike`).
   - A striker whose believed stage or place is not the true one (old tidings, a false trail) lands a **blow at nothing**, with a 60% chance of being named.
   - Otherwise its Reach is half its Clarity, plus its Mark, plus the blow's own bonus, plus half its divisions for an ambush. One roll is drawn from a list weighted by Reach and Ward:
     - **turned back unseen** (Ward);
     - **turned back and seen** (half Ward; named; Ward +2);
     - **wounded** (Reach; the journey's wound, 60 days of delay, Ward −20 until healed);
     - **a companion falls** (half Reach, if he has companions);
     - **taken** (half Reach; never by knives);
     - **slain** (a third of Reach; never by the snatch).
4. **Exposure** (`zin_watch_expose`). His Regard for the striker collapses (−100), and every watcher with the Trail thinks worse of it (−50, `zin_watch.22`).

### The fate rule

`zin_rule_einar_fate`:
- **Open** (default): the AI may take him off the historical path, and kill him only from stage 8 off the historical path or from stage 9.
- **Historical**: the AI never takes or kills him outside the history.
- **Merciless**: the AI may kill him from stage 2.
- **Sacred**: nobody can kill him; capture stays possible.

A player is limited only by Sacred.

### The captive

He is taken (`zin_watch_take_captive`): the road closes (`zin_watch_road_open` is false), the journey lets him go, and his delay grows by 7 days a pulse. The captor's family is category `zin_watch_captive`:
- **Demand a Price of His Friends.** A friend gives 100 arms or refuses, and remembers being bled.
- **Ask a Ransom.** A friend pays 300 arms and 100 political power. He is freed to the payer, the payer earns three Oath-marks, and it remembers the captor.
- **Hand Him to the Deliverer.** Only for a captor that is not the Worshipdom. The captor gets *The Deliverer's Gratitude* (+10% political power, +5% stability) and a secret. Afrit holds him for 90 days, then the heir is lost (the palace rescue window of T5). When the Deliverer is revealed, the seller is known: *Sold the Heir*.
- **Honour the Captive** (before the naming) raises his trust. At 50, **Offer Him a Banner** makes him the captor's field marshal: the Kept War-King, and the road waits. A year later Gala's seekers come (`zin_watch.27`). The captor either lets him go with honour (Regard +50, an Oath-mark) or keeps him: he leaves by force to Gala, Regard −100, and the captor loses 10% stability.
- **End It Quietly** or **End It Openly**, where his death is allowed.
- **He does not sit still.** `zin_watch_escape_check` runs on the captor at each journey pulse (a scheduled check, not an engine mean-time event). It fires `zin_watch.28` with a chance of 19 in 1000 per pulse, about one escape a year at the base. The chance rises 43% from stage 5, 43% with fewer than ten divisions, 25% after half a year held, and 43% with more than two friends watching (odds in `docs/plans/einar_watch/fixtures/probability_baseline.md`). Earlier form, replaced: a mean-time event on the captor, about a year on average. It comes sooner from stage 5 (×0.7), with fewer than ten divisions (×0.7), after half a year held (×0.8), and with more than two friends watching (×0.7). He flees to a friend, or else to Gala. It never fires for a Kept War-King or while the Deliverer holds him.
- **Free the Stranger** is open to a realm with the Trail that is at war with the captor or borders it: 50 command power and 5,000 manpower at risk. The chance is 20 plus half its divisions.

### The fall

`zin_watch_fall` is the watch's one way into `zin_einar_lost`, through the journey's `zin_einar_lose_heir`; the endings and the second bearer of Glo follow as they already do.
- **Bloodguilt.** The killer is stored. An open killing, or one later known, gives the killer *Bloodguilt* (−10% stability, −5% war support). Every watcher that did not strike thinks worse of it (−100), and his friends gain a claim (`topple_government`).
- **The Banner Without a King.** One of his first friends (Regard 50 or more) that never struck at him may raise his banner for 100 political power. It gets the idea of that name and a faction, and invites his friends to join (`zin_watch.33`).

### The journey's stage 7 ambush

`zin_watch_canon_ambush` is hooked into `zin_einar_ambush_resolved`. When the ambush is strong (2 or more) and no ships or escort helped on this road, his companions die and their Envoy threads are cut. He never dies on this path.

### Simplifications and deferrals (T4)

- **The four intelligence operations** are built in T4b (below).
- **A prison** is a garrison of ten divisions, not a named keep.
- **The captor's seasonal leverage** is a gift of arms, not "one thing of one friend" (a vote or a passage).
- **Reach.** Every blow needs the striker to reach the land where he is: it borders his host, hears that land by the K61 reach rules, or has a web of agents or riders there (`zin_watch_in_reach`). There is no soldiers-in-the-state check (`divisions_in_state`); the ambush's weight grows with the striker's divisions.
- **Gala** does not yet rescue on its own when the stage 5 floor passes; that is AI behaviour for T6.
- **Event pictures** draw interim catalog textures (Icons below).

## The operations (T4b)

With the intelligence agency (La Resistance), a realm's agents do on his road what its people do by decision. The operations live in `tools/content/modules/mech_einar_watch_t4b.mjs`, their numbers in `mech_watch.json` (`t4b.ops`; operation fields take plain numbers) and their tuning in the script constants `mark_op`, `reach_op` and `agents_out_days`.

| Operation | Target | Needs | Result |
| --- | --- | --- | --- |
| `operation_zin_shadow_the_stranger` (21 days, network 20, one agent) | the realm that keeps him | in the watch, the Trail | the Mark rises by its usual step plus `mark_op`, and the web sends fresh tidings at once (the Net thread) |
| `operation_zin_knives_in_the_dark` (35 days, network 40, two agents) | the realm that keeps him | fresh Trail, high Mark, reach, his death allowed | the strike roll of the knives, with `reach_op` added to Reach |
| `operation_zin_snatch` (45 days, network 50, three agents) | the realm that keeps him | fresh Trail, Mark, reach, before stage 9, capture allowed, a prison | the strike roll of the snatch, with `reach_op` added to Reach |
| `operation_zin_free_the_stranger` (45 days, network 40, two agents) | his captor | the Trail; not the Kept War-King | he is free and rides with the rescuer, who earns an Oath-mark (event `zin_watch.29`) |

- **A moving target.** Each operation's `requirements` keep its target honest: shadowing, knives and the snatch are cancelled if he leaves the target's land, and the rescue if the target no longer holds him.
- **The phases.** Infiltration and exfiltration are the realm's own (`zin_operation_phases.txt`); the middle phase is the watch's own (`zin_ph_watch_shadow`, `_knives`, `_snatch`, `_free`).
- **Decision twins.** Shadowing and the knives are decisions only for a realm with no agents to send (`zin_watch_no_agents`: no agency, or no operative recruited). The ambush, the snatch by picked soldiers and the storming rescue stay open to every realm, as the spec gives them soldiers' forms.
- **A captured agent talks** (`on_operative_captured`). An agent caught while on one of these operations, or within `agents_out_days` of finishing one, is known to have been on his road. Its realm's Mark is spent, and the realm that caught the agent learns that it watches him. If that realm struck at him, it is named (`zin_watch_expose`), and if it killed him, the Bloodguilt comes to light (`zin_watch_bloodguilt_known`). This is the spec's "captured operative" route to Bloodguilt.
- **The AI** runs the operations through strategy plans (`common/ai_strategy/zin_watch_operations.txt`) that name the target through `var:global.zin_einar_host` or `var:global.zin_watch_captor`, as vanilla's `run_generic_operation` does. They are: shadow him (and build the network there) for a realm that is not his friend; the snatch on the same conditions as the decision, including the capture rule; free him for a friend. No plan sends knives: the AI's weight for the knives is 0, as for the decision twin. The values are flat (`t4b.ai`); weights per actor are T6.
- **Odds.** For the same Clarity, Mark and Ward, the agents' knives turn back 53% rather than 56% and kill 8.5% rather than 8% against a strong Ward (analysis `probability-e246b952ccf9820455260389`, `docs/plans/einar_watch/fixtures/probability_baseline.md`).

## The Company (K133 addendum, C1)

The companions who walk with him (`tools/content/modules/mech_einar_company.mjs`, data `tools/content/data/mech_company.json`; design: `docs/plans/einar_watch/k133_addendum.md` section A, accepted by the lead). Every name is a working label for the owner.

- **The roster.** There are 16 entries: Alorid, Nubix, Oslic, Werorn, Garid, Panyo, Tolmai, Lisiano, Hesios, Hendok, Varner, Golbran, Meskyss, Hadric Thorne, Luisa of Selen and the dragon of the high roosts.
- **States.** Each is in one of four states, kept as global flags `zin_co_<key>_with`, `_parted`, `_fallen` and `_missing`. The arrays `global.zin_company` (with him, in join order) and `global.zin_company_behind` hold their ids.
- **Joining.** Each companion joins through a wrapper (`zin_company_join_<key>`) called from an event option that already fires:
  - Alorid at `.12`, Oslic at `.152`, Werorn at `.21` or `.34`, Garid at `.22`, Panyo at `.159` or `.45`;
  - Lisiano at `.54`, Hesios at `.61` in a realm of Triton's Islands;
  - Varner and Golbran at `.87`, Luisa at `.81`, the dragon with the pact.
  - Hendok is promised at `.72` (a new option, "Send the shepherd after him") and joins only when the map reaches Yeldenne, so the canon walk alone through the snow holds.
  - Nubix, Tolmai, Meskyss and Hadric join through C2's deed events.
- **Partings.** Companions part at their stop (`partsAt`, named by stop key so K134's longer road does not move them), checked whenever he moves:
  - Alorid at the bridge, Nubix at the ford;
  - Oslic and Garid when he takes ship;
  - Tolmai at Gala, Hendok in the Magical Lands.
- **Canon fates.** Varner falls at `.97`, where Golbran goes missing. Golbran returns at the palace stage and falls at `.125`.
- **Ward by part.** A guide guards 3, a blade 6, the wizard 10, and each envoy 3 (`common/script_constants/zin_company.txt`). This replaces the flat 6 per companion; the odds are in `docs/plans/einar_watch/fixtures/probability_baseline.md`.
- **Strikes.** "A companion falls" takes the most recently joined companion a strike may take. Varner is safe before stage 9, Golbran and Luisa before stage 11, and the dragon always. With no such companion, an envoy falls (C3: the court member is retired and the sender takes *Remembered Dead*); with none at all, the blow wounds him.
- **The canon ambush.** The crew's fate follows the journey's result alone (`global.zin_einar_ambush_result`, now decided once in `zin_einar_ambush_resolved` from `ambush_all_fall` and `ambush_two_live`, and read by `.71`):
  - 1: everyone aboard falls, envoys included;
  - 2: Werorn and Panyo live if aboard, otherwise the two earliest companions;
  - 3: everyone lives.
  - Ships or escorts the watch sent now weaken the ambush by one instead of sparing the crew outright (the addendum's conflict 5).
- **Capture and the fall.** When he is taken, the envoys go home. When he falls, every companion parts.
- **Not in C1.**
  - The deeds and bynames (C2), the window's Company plate (C6), realm-sent court members (C3), the Following and the Return (C4, C5), and the AI, art and text passes (C7).
  - The two survivors as the existing characters `zin_einar_companion_1` and `_2` at the Return (C5), and their renaming to Werorn and Panyo (C7).

## Deeds and his names (K133 addendum, C2)

- **The deeds.** Five new events in `zin_einar` 200 to 204 (range 200 to 209), each fired by an option that already fires and felt by the host. All are proposed except where marked:
  - `.200` *The Troll Winter*, at the ice host (the raids are canon);
  - `.201` *The Lamp in the Gap*, at Glimkit on the Neck Road (Nubix joins);
  - `.202` *The Tide Claims the Wreck*, at Nipalawun (Tolmai joins);
  - `.203` *The Grove Unbound*, at the Magical Forest;
  - `.204` *A Ferry in the Reeds*, at Zilmora when it borders his host (Meskyss joins).
- **Deeds on built options.** *The Mending* (spirit `zin_einar_ship_mended`) is on `.61` "Resupply the ship". *The Witness on the Passes* is on `.171`: "Send Hadric north with him" adds Mirolon's proof +15 and passes +10, and Hadric joins. *The Saddling* (owner canon, K136) is on `.88` "Let Sulvar take his saddle": the dragon is Sulvar, named in `.88`, `.169`, `.90`, `.92` and the Return stage, and he arrives at the battle on it.
- **The tidings lines.** Each deed's line for watchers is in `data.deeds` (loc `zin_deed_<key>`), for the window's list of deeds (C6).
- **The ladder of names** (`[zin_loc_einar]`, addendum D), first match wins:
  1. Einar, for a viewer who holds the Name (after the naming);
  2. the Impostor, for a realm that denounced him (`zin_einar_denounced_him` from `.83`, or Aenor's `zin_aenor_einar_denounced`), until stage 9;
  3. Kvitbern, White Bear (the Cold Lands tribes' name for him; owner, K136), for the ice host;
  4. the Man Who Stood in the Water, for the realm that let the name stand at `.154`;
  5. the Sea-Hush, in the Islands of the South and the Lands of the Sun during stages 4 and 5;
  6. the Bearer of the Green Light, from stage 7;
  7. the King Without a House, after the West (canon; it replaces "the war-king of the West");
  8. the Man from the Ice.
- **Conflicts fixed.** Golbran is slate-grey in `.87` and `.90`. `.165` names Master Aldovan, and the Branorn variant of `.155` names Lawspeaker Branorn.
  - Conflict 6: the stage 4 sale of the castaway's tale no longer reaches the Council (`zin_glo.5`), since no one tells it of him before the naming.

## The Following (K133 addendum, C4)

The bands and realms pledged to him (`mech_einar_company.mjs`, data `data.following`; addendum section B, accepted).

- **Bands.** There are eight, at most `band_cap` (8). Each comes only from a deed, and its home is the realm that felt the deed:
  - the Sledge-Riders, at `.10` "Nurse";
  - the Rime-Shell Debt (home Tinton), at `.200`;
  - the Bread-Sharers, at `.153`;
  - the Well-Village, at `.154`;
  - the Grey Ford Captains, at `.156`;
  - the Reef-Fishers, at `.42`;
  - the Watchers of the Passes (the Exiles of the Lake if Mirolon has fallen), at `.171`;
  - the Turned Cloaks, at `.167`.
- **Arrays.** `global.zin_following_bands` and `global.zin_following_homes` are parallel arrays, oldest first.
- **Losses.** These run in `zin_following_pulse`, at the watch's pulse:
  - each `band_delay_step` (180) days of delay not yet counted loses the oldest band;
  - each `band_held_days` (90) held captive loses the newest;
  - a blow seen to succeed (wounded, a companion falls, taken) while he is in a band's home realm breaks that band;
  - "Mourn him" at the cliff (`.111`) loses the newest.
- **On the road.** Each band whose home is on his road this leg adds `band_ward` (2) to Ward and `band_exposure` (10) to a striker's exposure roll.
- **Sworn realms.** *Promise Him Spears* (category `zin_watch_aid`) is open to a friend with the Trail from stage 3 to stage 8 who never struck at him. It costs 25 political power, or 12.5 for a realm that heeded his warning. It swears the realm and keeps `promise_manpower` for the Return.
  - The journey's own oath (`zin_einar_swear_to_heir`) also counts as sworn.
  - A sworn realm whose Regard falls below 25, or that is named striking him, lapses.
- **Not in C4.** The Return itself, where bands become divisions and sworn realms keep or break their promise at `.94`, is C5.

## The Return and the crown (K133 addendum, C5)

- **The muster.** `zin_following_muster` runs in both Host paths, the sworn Host (`zin_einar_raise_host`) and the dynamic Host (`zin_einar_stock_dynamic_host`). Each band of the Following becomes divisions of its own people (its `unit` and `divisions` in data), beside the built "Survivors of the Heir", which it adds to and does not replace. A court in exile musters in the Magical Forest.
- **Promises.** At `.94` a sworn realm sees "Keep our promise." first: it joins the Host's league and sends its promised levy (`promise_manpower`) and arms (`promise_arms`). If it fights its own war instead, it breaks the promise: Regard −50, its Oath-marks are cleared, and the Host holds *Broke the promise of spears* against it.
- **The crown.** `zin_company_pick_survivors` names up to four companions still with him in the crowning (`.130`, through `[zin_company_survivors_line]`). `zin_company_reward` pays each companion's home realm (the realm whose choice brought the companion): Oath-marks +2 if the companion lived, +1 and Regard +15 if it fell, +1 if it parted.
- **C5's leftovers (built 15 November):**
  - Werorn and Panyo (the journey's companion characters, now named so) lead corps of the Host at the Return if they are still with him (`data.returnCommanders`).
  - The Turned Cloaks (band 8) lower *Rally the Palace Rebels* by 25 political power, through a custom cost (`palace_band_discount`).
  - At `.94` the senders of living envoys answer first with "Our envoy rides with him."
  - Alorid and Garid wait for their own portraits (addendum H, the portrait lane) before their character definitions.
- **Not in C5:** Alorid and Garid returning at the head of their bands, which needs their character definitions after their portraits.

## Realm-sent companions (K133 addendum A, C3)

A friend that sends a companion sends a person, not a count.

1. **Who can go.** *Send a Companion* needs a member of the court free to go (`zin_company_free_member`): an advisor the realm has not hired, who is neither its leader nor a unit leader and is not already away. This is the addendum's fallback: hired advisors stay home, so the advisor slots never empty. At most `envoy_cap` (3) envoys walk with him, and a realm named as a striker cannot send one.
2. **Sending.** `zin_company_send` marks the character `zin_co_away`, gives the sender *Walks with the Stranger* (−10% political power gain, −2% stability: the empty chair at court) and recounts the Company, which rebuilds Ward (an envoy guards 3).
3. **Falling.** A strike that takes an envoy, or the canon ambush when everyone aboard falls, runs `zin_company_envoy_fell` in the sender: the court member is retired (vanilla's `PREV = { retire_character = PREV }` pattern from `SOV_scripted_effects.txt`), and *Walks with the Stranger* becomes *Remembered Dead* for `remembered_days` (365): +3% stability and war support.
4. **Coming home.** At a capture, at the fall, at the crown, or by the sender's *Recall Our Envoy* decision (`common/decisions/zin_company_envoys.txt`; the AI does not recall), `zin_company_envoy_home` clears the mark and the spirit.
5. **At the crown.** Each sender whose envoy is still with him gains `oath_envoy_lived` (2) Oath-marks, then the envoys go home. At `.94` the senders of living envoys answer first.

Files: `common/ideas/zin_company.txt` (the two spirits), `common/decisions/zin_company_envoys.txt`, and the effects and trigger in `common/scripted_effects/zin_company.txt` and `common/scripted_triggers/zin_company.txt`, all from `tools/content/modules/mech_einar_company.mjs` and `data/mech_company.json` (`envoys`).

## The stage 8 road (K134, K1)

Stage 8 is a road of legs from the hall at Yeldenne to Dragon Mountain (`tools/content/data/mech_journey_road.json`, `tools/content/modules/mech_einar_road.mjs`; the accepted itinerary `docs/plans/einar_watch/k134_itinerary.md`).
- **The legs.** There are 14:
  - Sonargur, Cowl Strand (the place shown while the Leren ship hosts him), Sonargur again;
  - Notbuton, Cocanoor, the Selen landfall (the built `.80`);
  - round the Organ cape at sea, Enliras, Umbethaleth;
  - the Magical Lands (the built forest, `.86`), Dragon Mountain, Mirolon (the built warning, `.171`), Porrenva, and Dragon Mountain again to wait.
- **Timing.** Each leg's days pass on the journey pulse, scaled by the story pace. The legs to Selen add up to the itinerary's 292 days. A leg whose host is gone or capitulated is skipped, and the next leg takes half its days.
- **Built changes.**
  - Stage 8's floor is 1753.2.20, when he leaves Tannak in the novel's itinerary (it was 1753.6.1 before the novel led), and it begins once the hall is resolved (the 90 days of hall travel are now the road's first legs). The road is 1129 days, 101 longer than before, so that it ends where it did and the Return keeps its date; the 101 days wait at Dragon Mountain until the stage 8 road follows the novel's order.
  - The forest timer and the Mirolon clock are retired, because the road's legs bring him there.
  - Hendok parts at Sonargur. Luisa parts at the Organ cape and rejoins at stage 9.
- **The map.** Stops 18 to 26 are appended (Sonargur, Cowl Strand, Notbuton, Cocanoor, the Organ cape, Enliras, Umbethaleth, Dragon Mountain, Porrenva).
  - Each stop has an `order`, its place in the visit sequence. Every "later on the road" comparison reads `global.zin_watch_stop_order`, and `route` lists the visits for the window.
  - A road leg may name the place shown (`global.zin_einar_road_place`), and sea legs count as at sea.
- **K2, the north** (all proposed, except the dark King of Goldoroth, who is owner canon K79 and K134). The road fires each leg's event to its host on arrival:
  - `.210` *The Speakers' Hall* at Sonargur: the test, with Eskvar of the Grave-Watch joining; "Show him the door" skips the voyage to Cowl Strand; "Hand him to Parim's envoy" also gives the Hidden Council his trail.
  - `.211` *Ash on Cowl Strand*: a wound, the flag `zin_kusven_marked_einar`, and the private `.212` *Light on the Grave-Shore*, which gives Umbravel the Trail.
  - `.213` *The Grave-Watch's Proof*: Leren strait standing −10 (the historical choice) or +5, and band 9, the Grave-Watch.
  - `.214` *Relief at Notbuton*: Dondor swears to him, and the Dark Lands' accord resolve +5.
  - `.215` *The King Whose Name Is Not Spoken* (the King is not human to look at: large, menacing, in a dark knight's armour, owner K136): let him go in spring, the historical choice; sell his road south, which gives Puvulan the Trail; or keep him (+120 delay, Regard −50).
  - `.216` *A Fare Paid Twice*, at Dun: selling the crossing gives the Council his trail; either way the flag `zin_einar_from_cocanoor` is set.
  - `zin_watch_gain_trail` is the watch effect behind every "gains the Trail". Eskvar parts at Notbuton, and `band_cap` is 10.
- **K3, round the Wall** (proposed; the way round the Organ cape is the owner's own example, K134):
  - `.217` *Under the Organ Cape*, to Fotan: run the strait by night (the historical choice), or pay R'en's toll openly, which is a hunt roll on R'en's footholds (40 in 100 with three or more, else 15) that may give the Council his trail.
  - `.218` *One Night on the Water*, at Enliras: sending the boats round the fens skips the Still Court and costs 20 extra days (`global.zin_einar_road_extra_days`, added once to the next leg).
  - `.219` *The Still Court*, at Umbethaleth: let him pass with a weir-watcher (Shaedun joins and parts at the forest's edge; the flag `zin_einar_weir_knowledge`), or hold him for the Kusger (Umbravel gains his trail, Regard −40, delay +30).
  - `.86` has a variant for his arrival from the north by the lake court's road.
- **K137, Gektor's rite at Braghratz** (proposed; the meeting and the tasks are owner canon K137; the addendum is `docs/plans/einar_watch/k137_gektor_stop.md`):
  - **The stop.** Stop 27 `gektor_camp` (order 20) stands at the site `gektor_camp`, Gektor's camp in the hills by Braghratz (state 823, Zarghoroth's capital, in the heart of the Magical Lands) (owner, 22 November 2026, `docs/novel/OWNER_NOTES.md` 422 and 424: he chose Braghratz and Gaelyariel, in the heart of the Magical Lands). It lies between Umbethaleth and Varner's house. The Magical Forest hosts him, with Gektor as its guest and never anyone's lord (K214), and if the Magical Forest is gone the leg is skipped.
  - **Varner's stop.** Stop 13 `magical_lands` stands at the site `lumorniel`, Varner's house in the Gaelyariel heights (state 822, the Living Forest's mountain state nearest the Mushroom Forest), about 330 km due south of the camp (owner, 22 November 2026, `docs/novel/OWNER_NOTES.md` 422 and 424: he chose Braghratz and Gaelyariel, in the heart of the Magical Lands). The road legs run 9 days from Umbethaleth to the camp, 44 from the camp to Lumorniel (the 40 days of tasks and the road south) and 15 from Lumorniel south-west to Dragon Mountain; the last wait at Dragon Mountain is 137 days, so the Return keeps its date.
  - **`.222` *The Rite at Braghratz*** goes to the Magical Forest, with three choices:
    - strike a bargain, tasks for lore (the historical choice), which sends `.223`;
    - put him to work on the rite: he bleeds a spirit, and the Magical Forest gains 50 political power as Gektor's toll;
    - drive him from the circle: the stone cracks, the spirit goes free, and the chain ends.
  - **`.223` *A Stone in the Elves' Woods*** goes to the Magical Forest: let him keep his word (the historical choice), break the stone, or buy it.
  - **`.224` *What Gektor Taught*** goes to the Magical Forest: teach him the binding and the bleeding (the historical choice, which sets `zin_einar_spirit_lore`), or pay him in gems.
  - **At Varner.** `.87` has variants for a bled spirit, a freed spirit and the learned craft, with the Magical Forest's Regard −10 or +10. With the lore, `.168` gives a wards bonus of 0.5 instead of 0.3.
  - **The deed** `gektor_rite` gives watchers the tidings line.
  - **The buyer (K142).** `.225` *The Highest Bidder* (to the Magical Forest, 30 days after `.224`, only if something was bottled): keep it from both (only if he carried the stone back), let him sell to a House (the hunt's knives and pact creatures foil 20 harder), or let him sell to Volgan (holding the pass at Fornia costs a companion).
- **K4, south and east** (proposed; the lands are owner canon K133 and K134, Volgan's reconquest is canon):
  - **The dragon.** The first visit to Dragon Mountain is the keepers' word, with no event. The second visit asks for the dragon (`.88`, moved from `.87`): entrusting it is the historical choice, since `.88` is a checkpoint and its non-committal refusal stays first (C9). The 1757.7.1 forced pact stays as the fallback.
  - **`.220` *The Night at Fornia*** fires once, when Mirolon hosts him and is at war with Volgan (owner question F7). Holding the pass gives proof +15, passes +10 and a wound.
  - **`.221` *Testimony in Two Hands*** at Porrenva, two choices:
    - "Write it": the flag `zin_east_heard_testimony` for 730 days lowers Alerhia's kneel bias by `bias_testimony` in the east's own computation. Band 10, the Stair Companies, pledges, Kersal joins, and Hadric's witness adds Mirolon's proof +5 if he is with him.
    - "Send it to the Deliverer's friends": the Council gains his trail and strikes (knives).
  - **Leaving Alerhia.** He leaves early on Afrit's eastern proclamation (`leaveOnFlag`). Kersal parts at the next move, the Rift.
- **Not built from K4:** the Zilin-coast crossing with its strike roll when Mirolon has fallen before he arrives. `.220` then simply does not fire, and the road goes on to Alerhia.
- **Not in K1.** The new legs' events and deeds (K2 to K4: `.210` to `.221`, Eskvar, Shaedun, Kersal, bands 9 and 10) and the window's dots for the new stops (with the window build).

## The hunters on the road (K138, K139; proposed)

Four kinds hunt him after the naming and before the Return: the Houses' knives, bought lords, pact creatures from the Nether and the Deliverer's faithful (`tools/content/modules/mech_einar_hunt.mjs`, data `mech_hunt.json`, design `docs/plans/einar_watch/k138_hunters.md`).
- **When.** `zin_watch_new_leg` calls `zin_einar_hunt_on_leg` at every move. Once named, with a host, not a captive and past the cooldown, a hunt comes 40 times in 100. The kind is chosen by weight; each kind comes at most twice, and no two hunts fall within 90 days.
- **The answer.** His host answers the first event of the kind (`.230`, `.232`, `.234`, `.236`): guard him (25 political power, foil +30), leave it to his Company, or the kind's own trade (the bait, paying the lord, the hedge-wise, scattering the crowd).
- **The roll.** Foiled (40, the guard, and the Company against this kind), wounded (30) or a companion falls (30, if anyone walks with him). The Company counts as follows: each blade +15 against knives; each guide +15 against bought lords; a wizard +60 and the spirit lore +20 against pact creatures; each band at home on this leg +20 and each envoy +10 against the faithful. The outcome event (`.231`, `.233`, `.235`, `.237`) follows 5 days later. The hunters never take or kill him.

## The road in the novel's order (23 November 2026)

The novel leads Einar's road (the lead's rulings of 22 and 23 November 2026; `docs/novel/journey_maps/README.md`, "Einar's dated itinerary, Books One and Two"). The watch tells it in the novel's order and on its dates wherever the game's fixed floors allow: the Waking (1749.2.1), the War-King (1750.4.1) and the Return (1757.3.1) do not move.

- **Stage 2.** It begins at Gunwyn at war (floor 1749.7.10, `stage2_after` 98, so The Traders' Road South `.12` fires at the snowline fair). Gunwyn's judgment (`.22`) comes first; it sends the Bridge of the Three Oaths (`.20`) 260 days on and Girdon's thawing ford (`.21`) 263 days on, after his winter at the Oath-Ring, and the King Without a House closes the stage at 264 days (`stage2_end_days`). The watch's stage 2 stops follow: Bulligon, the Bridge, the ford.
- **Stage 8 road** (`mech_journey_road.json`, 1129 days, ending where it did): Lorvik (1753.5.8), the Cowl Strand there and back, Kerath's hall at Cocanoor (6.9), Ardun at Notbuton (7.6), out of the Dark Lands by sea (Dun's toll-boat `.216` and Fotan's ferry `.217`, 7.27), Andos Enda's Water-Court at Filion, across the water from Enliras (`.218`, 8.24; the stop stands at Filion, state 288), the Still Court (`.219`, 9.13), Gektor's camp (`.222`, 9.26), Varner at Lumorniel (`.86`, `.87`, `.168`, 10.30, the winter), the Kingson Gate (`.238`, 1754.3.25), the pass and Bastian (`.239`, `.240`, 3.29), the Weald of Selen and Luisa (`.80`, `.81`, 4.17), the Middle Lands warnings by Parim and Herez to Miherta (`.171`, 12.14), Dragon Mountain (1755.3.12) and again for Sulvar (`.88`, 6.6), Alerhia's quay by Lyrion and the Rift (`.221`, about 8.30), and the giants (`.241`), leaving Alerhia on Afrit's eastern proclamation. The watch's stop order and route follow.

**Where the game keeps its own order or place (the novel's order would break a floor, a trigger or the window):**
- The Bridge (`.20`, 1750.3.27) and Girdon's ford (`.21`, 3.30) come a few days before the War-King's fixed floor, where the novel has the Bridge on 1750.4.2 and Arligon on 4.10, after it.
- The Cowl Strand detour (`.211`, `.213`) stays on the historical path: it is the voyage of `.210`'s historical option, Set him the test (AI 70), which also brings Eskvar into the Company. Skipping it by default would change that historical choice (an AI weight, under the probability audit cycle) and drop Eskvar's joining, so it is a branch the other two answers already skip; on the historical path it is shortened to 10 days each way, so it takes the novel's days at Blackton and the Black Road and every later date still lands on the novel's.
- Fotan's and Dun's crossings stand in for Hennek's ship out of Blackton, and Teste has no stop of its own (the window's 30 stops are full).
- Lyrion's Singing Grove (1755.6.29 to 8.14) does not take The Bearer in the Forest, Varner and Golbran and The Wizard and the Bearer (`.86`, `.87`, `.168`): Varner joins the Company at `.87` and parts at the Kingson Gate (K149, `.238`, 1754.3.25), so `.87` must come before the gate; they fire at Lumorniel, where the novel has Varner in 1753 and 1754. Lyrion has no stop of its own (the window is full), and the leg to Alerhia passes it.
- After 1755.8.23 the novel's Books Three to Five are not dated yet: Alerhia, the giants and the wait to the Return keep the game's order, timed so that the road ends where it did.

## The end of the road (K146 to K150)

From Varner's house at Lumorniel he walks west with Varner to the Kingson Gate (`.238`, stop order 21, in the novel's order: before Selen, Mirolon and the dragon); Varner and Golbran part there and rejoin at the Return. In the pass the old thing comes and Glo's light buys the way forward: he comes down on Kingson's side wounded (`.239`, stop order 22, deed `through_the_wall`). Bastian breaks the ambush waiting there and walks on with him (`.240`, their first meeting; the hunt cooldown restarts). The giants of Hirolon test him (`.241`, stop 30, deed `giants_test`): if he passes, they stand first at `.94`. Luisa is in the Company from Selen on. The window's 30 stops are now all used. Design: `docs/plans/einar_watch/k134_itinerary.md`, last section.

## Icons and sprites

All sprites are in `interface/zin_watch.gfx`, registered before their art. Until the lane's image turn they draw interim catalog textures. Every row below is pending art.

| Sprite | Interim texture | Final art |
| --- | --- | --- |
| `GFX_decision_zin_watch_ask_after` | `gfx/interface/ideas/zin/footprints_snow.dds` | decision icon (plan: catalog `footprints_snow` may stay) |
| `GFX_decision_zin_watch_plant_listeners` | `scout_lantern` | new: an ear at a road post |
| `GFX_decision_zin_watch_read_the_road` | `scroll_sealed` | debug only, no art needed |
| `GFX_decision_category_zin_watch_seek` | `eye_watchful` | new category icon (52 x 40) |
| `GFX_decision_cat_picture_zin_watch_seek` | `scout_lantern` | new category picture (114 x 101) |
| `GFX_zin_evt_watch_riders`, `_tale`, `_tale_grows`, `_name`, `_quiet` | existing event pictures (`mirolon_passes`, `hermitage`, `generic_wilds`, `generic_court`, `strait_toll`) | new event pictures, Einar by his stage look (K126) |

| T3 decision icons `GFX_decision_zin_watch_<shelter, lend_escort, send_ships, send_healers, send_guides, gifts, send_companion, lay_ghost, invite, close_fords, summon, hold_passes, offer_tidings, sell_lie, share_tidings, call_favour, nether_price>` | catalog pictures (`data.art.decisions`) | new icons per the plan's decision icon table (the plan's catalog choices may stay) |
| `GFX_decision_category_zin_watch_<aid, bend, fair>` and their pictures | catalog pictures | new category icons and pictures |
| `GFX_zin_evt_watch_fair`, `GFX_zin_evt_watch_ghost` | `generic_court`, `generic_wilds` | new event pictures |
| Ideas `zin_watch_nether_pact`, `_purse_strain`, `_purse_filled`, `_feast_strain` | catalog `hermitage_hills`, `coin_chest`, `feast_table` | new national-spirit pictures |

| T4 decision icons `GFX_decision_zin_watch_<shadow, ambush, knives, snatch, hold_him, ask_ransom, hand_over, honour, turn, kill_quietly, kill_openly, rescue, raise_banner>` | catalog pictures | new icons per the plan's table |
| `GFX_decision_category_zin_watch_<strike, captive>` and pictures | catalog pictures | new |
| `GFX_zin_evt_watch_<ambush, chains, ransom, kept, rescue, fall, banner>` | `generic_war`, `grave_muster`, `golden_court`, `council_chamber`, `generic_wilds`, `hermitage`, `lost_cause_triumph` | new event pictures; capture, the heir's fall and the Banner are super-event candidates |
| Ideas `zin_watch_deliverers_favour`, `_bloodguilt`, `_sold_the_heir`, `_banner_without_a_king` | catalog `house_first_light`, `chain_broken`, `banner_league` | new |

| T4b operation icons `GFX_zin_op_watch_<shadow, knives, snatch, free>` and their `_map` icons | catalog `eye_watchful`, `lone_sword`, `chain_broken`, `pass_fort` | new operation icons (85 x 85) and map icons (48 x 48) |
| T4b phase pictures `GFX_zin_phase_watch_<shadow, knives, snatch, free>` and their `_small` icons | catalog `scout_lantern`, `lone_sword`, `chain_broken`, `pass_fort` | new phase pictures (210 x 176) and small icons (59 x 58) |

| K133 journey event `zin_einar.171` *The Warning at Miherta* | the warnings' beat picture (`beat_impostor_b`, `GFX_zin_evt_beat_impostor_b`) | its own event picture, final name `GFX_zin_evt_beat_mirolon_warning` (the passes of Mirolon, from the addendum's picture list), with the beat registered in `event_beats.json` when the picture is made |

| C4 decision icon `GFX_decision_zin_following_promise_spears` (`interface/zin_company.gfx`) | catalog `spear_levy` | new: a spear laid across an open palm (addendum H) |
| K138 event pictures `.230` to `.237` (beats `beat_knife_board`, `beat_knife_night`, `beat_lords_welcome`, `beat_escort_ford`, `beat_cold_ring`, `beat_out_of_ring`, `beat_faithful_lamps`, `beat_lamps_square`) | none | **installed** (15 November, event beats in `tools/content/data/event_beats.json`, sources `art/source/events/`) |
| K137 and K142 event pictures `.222` to `.225` (beats `beat_gektor_rite`, `beat_stone_in_woods`, `beat_gektor_teaches`, `beat_highest_bidder`); the road `.88` (`beat_dragon_saddled`), `.210`, `.211`, `.214`, `.215` (`beat_dark_king_hall`), `.217`, `.218`, `.220`, `.221` | none | **installed** (15 November). Still interim: `.219` (both takes missed the Nuril look), `.171`, `.200` to `.204`, `.212`, `.213`, `.216` |
| C3 decision icon `GFX_decision_zin_company_recall_envoy` (`interface/zin_company.gfx`) | none | **installed** (sprite art, 15 November): a courtier's travelling cloak and staff by a road-stone, with a letter of recall |
| C3 spirits `zin_company_walks_with_him`, `zin_company_remembered_dead` (`common/ideas/zin_company.txt`, pictures `GFX_idea_zin_company_walks_with_him`, `GFX_idea_zin_company_remembered_dead` in `interface/zin_company.gfx`) | none | **installed** (sprite art, 15 November): an empty council chair with a chain of office; a roadside cairn with a chain of office |

| Map window `GFX_zin_road_bg` (1120x584), `_map_edge` (643x327, the vellum margin of the painted socket with the map's 600x300 opening), `_socket` (48x48), `_seal` (5 frames of 64x64), `_lamp` (3 frames of 24x32), `_silhouette` (132x176), `_family` and `_family_locked` (156x40 action faces); raw art `art/source/ui/road/<name>.png`, cut to `gfx/interface/zin/road/<name>.dds` by the window module | none | **installed**: the round-2 sprites accepted by the lead, and the round-4 map edge and action faces (15 November). The round-4 `map_frame` was dropped: its opening missed the spec, and the map edge's burned rim frames the map |
| Map window `GFX_zin_road_fog` (4 frames of 96x64), `_marker` (3 frames of 32x40), `_mark` (3 frames of 24x24), `_dot` (2 frames of 8x8) | none | **accepted by the lead**: mark-v2 and dot-v4 (round 3), marker-v3 and fog-v4 (round 4), all drawn on a magenta key; processed PNGs in `docs/assets/zin_einar_watch/processed_png/`; installed (e95c0ff33) |

The window's other sprites (the Aoaz bar sigil) come with the window. Earlier note: The window's sprites (`GFX_zin_watch_*`, the Aoaz bar sigil) come with T2.

## Checks

`tools/content/mech_einar_watch.test.mjs`:
- every number is a script constant;
- no timed path reads every country;
- the watchers array is capped for the AI;
- the fade from Trail to leaving takes under 20 pulses;
- tidings travel by thread;
- the journey's hooks are in place;
- every text, event, decision and sprite is defined;
- no watch text names him except the Name's own reveal;
- T4b: every operation, phase, text and sprite is defined; the operations strike as the decisions do and add their preparation; the twins are hidden from realms with agents; the AI plans target whoever keeps or holds him and never send knives; a captured agent names a striker and brings a killer's Bloodguilt to light.

Effect bodies were checked with `hoi4.script_validate` (no unknown command; argument blocks read against the installed documentation), and the chain with `hoi4.event_inspect` compare (only helpers and texts outside the overlay unresolved).

## Future work

T2 the window, T3 aid and bend and the Whisper-Fair, T4 strike and the captive, T5 the Hidden Council's net, T6 the AI audit, T7 art and acceptance (plan). Ideas beyond the spec: tidings that grow less precise with distance (a land instead of a court), and a Chronicle page per realm that keeps its own record of the road.

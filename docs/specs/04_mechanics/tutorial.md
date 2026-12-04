# The Steward's Counsel: ZIN's interactive tutorial

**Status:** Draft, 13 November 2026. **Owner:** the guide lane (not started). **Decision:** K132 in [INTEGRATION_DECISIONS.md](../INTEGRATION_DECISIONS.md). **Plan and research notes:** [docs/plans/tutorial/](../../plans/tutorial/).

**Acceptance basis.** The owner asked for the feature in K132: "our mod should have an interactive tutorial feature as well, that is very interactive and well planned out and gives everything to user that the user needs to know. Plan this out and build it." The owner authorized planning and building it autonomously, so every design choice below is accepted by the lead under K132 and is not owner canon. The owner judges it in the game. Every name of a chapter, window or person in this file is a *proposed* working label, not final localisation.

Evidence tags used below: `[docs]` (installed game documentation or the offline wiki), `[vanilla-confirmed 1.19.4.2]` (read in the installed game's files on 13 November 2026), `[ZIN precedent]` (already done in ZIN's own files), `[unverified]` (to be settled by tranche 0 before anything depends on it).

## Purpose

A new player of ZIN meets two unknowns at once: Hearts of Iron IV's systems, and a world with its own peoples, calendar, perils and story. The base game's tutorial cannot help, because it is built around one real-world country and a fixed set of military steps, and ZIN removed it. The Steward's Counsel replaces it with ZIN's own guide. It teaches by doing: the player rules a real realm in a real campaign, an in-world steward sets one task at a time, the game itself checks that the task is done, and the realm gains something small for it.

The Counsel has four parts that share one window and one set of rules.

- **The First Year** teaches the daily business of any realm: time, focuses, research, building, production, mustering, laws and counsel.
- **Two guided reigns** teach the rest by ruling a realm chosen for it: Kingson for land, defence, diplomacy and powder, and Corogon for ships, trade and lands over the sea.
- **The Ways of Aoaz** teaches ZIN's own systems, each when it first matters to the player's realm.
- **First lessons and margin notes** appear once, at the moment a system first matters or a window is first opened, in any realm and any campaign.

A player who declines all of it loses nothing, and can open the Book of Counsel at any time.

## Lore basis

The guide speaks from inside the world. Every crown of Aoaz keeps someone who has run the realm's business under more than one ruler, and the new ruler leans on him. Kingson is a pass lordship under a Pass-Lord who holds the Pass Charter and the only wheel road through the range (roster, `governmentNote`); its seat is Deolofson in the ringed vale. Corogon is a consulate of merchant houses under a charter of Parim, Aenor's chartered dominion beyond the central sea (K101), with its seat at the consuls' port of Oslodon. Both are realms of men in the Oath of Parim's orbit, so their stewards know ledgers, levies and charters, and do not know the world's secrets.

The knowledge rule of K119 binds the guide's text. The steward does not know what spirits or angels are, does not name the King of Demons, and does not know who the man from the ice is. He reports what a steward would hear: tallies, rumours, what travellers say. Lessons on the story (Einar, the watch on Einar of K131, the isles of myth of K127) open only when the player's realm has itself learned of the thing, and say no more than the realm knows ([knowledge_layers.md](../../lore/references/knowledge_layers.md)).

Proposed, not canon: the steward of Kingson and the factor of Corogon as named members of those courts. If a fitting character already sits in the realm's court data, the guide uses him; otherwise the build adds one man to each court, named through the name generator in the realm's language.

## Design

### 1. The route

The engine offers three things, and the Counsel uses two of them.

**The engine's step tutorial is not used for teaching.** `tutorial/tutorial.txt` holds `tutorial = { window = ... <step> = { textbox = ... state = ... } }` blocks whose steps come from a fixed vocabulary (`use_mil_fac`, `use_civ_fac`, `use_nav_dock`, `has_set_nat_focus`, `is_queue_div`, `is_researching_tech`, `move_camera_to`, `select_all_divs_in`, `command_group`, `frontline`, `offensive_order`, `airbase`, `airwings_assigned`, `airwings_missions`, `default_mapmode`, `command_group_selected`, `commander`, `battleplan_executed`, `unpaused`, `surrender`, `annex`, `troops_in_port`, `troops_in_transit`) `[vanilla-confirmed 1.19.4.2]`. The steps name fixed state and province ids, and the offline wiki records a crash when the file names a state that does not exist (`hoi4_wiki/troubleshooting.md`). The vocabulary is military only, cannot read script state, and cannot teach any ZIN system. The vanilla script is written for Italy (it names Eritrea, state 550, and Ethiopia; `history/units/ITA_1936*.txt` and the Italo-Ethiopian events test `is_tutorial`), and no define or script field names the starting country, so the start is taken to be fixed by the engine `[unverified]`. ZIN ships `tutorial = { }` and hides the main menu's `sp_tutorial_button` (`tools/content/modules/vanilla_removal.mjs`, `ui_frontend.mjs`); that stays, unless tranche 0 shows the button can start a ZIN realm (section 2).

**The engine's hint blocks are used for margin notes.** The same file holds `hint = { window = ... open_on_window = ... open_on_object_shown = ... show_in_window = ... show_objects_in_window = { ... } open_hint = { hint = ... button = ... use_hint_position = yes } has_exp = yes/no }` blocks `[vanilla-confirmed 1.19.4.2]`. A hint opens a small window the first time a named interface window is shown and reveals named glow objects inside that real window. It is data, not hard-coded content, so ZIN writes its own hint windows with its own text and art for each main window. Whether a hint window may be defined in any `.gui` file, which element names the engine expects inside it, and whether a ZIN scripted window can be an `open_on_window` target are `[unverified]`.

**Everything else is ZIN's own guide, built from script.** A scripted GUI holds the card and the book; missions check the tasks; events carry the welcome and the chapter turns; scripted GUI overlays attached to the game's windows point at the real controls. This is the only route that reads the real game state, covers ZIN's systems, survives map rewrites (it uses key sites, never state ids) and works in every realm.

### 2. How a player reaches it

1. **New Game.** The realm picker's entries for Kingson and Corogon say in their description that a guided first reign is offered there (direction for the text: one plain sentence, in the picker's voice).
2. **A game rule.** `zin_guide` (working label "The Steward's Counsel") with three options: *offer* (default: the steward asks on the first day), *lessons only* (no guided tasks, first lessons and margin notes stay), *silent* (nothing appears; the Book stays reachable). `has_game_rule` exists `[docs]`, and ZIN already ships its own rule files (`common/game_rules/zin_*.txt`) `[ZIN precedent]`.
3. **The first day.** On startup every human-played realm gets the welcome event unless the rule is *silent*. The hook is ZIN's existing startup block, which already walks human players once (`common/on_actions/zin_startup.txt`: `every_country = { limit = { is_ai = no } ... }`) `[ZIN precedent]`. This is one pass at game start, not a pulse.
4. **Any time.** A button on the Aoaz bar opens the Book of Counsel. ZIN's bar is a scripted GUI on `parent_window_token = top_bar` `[ZIN precedent]`.
5. **The main menu.** The frontend carries a short line under New Game that tells a newcomer to choose Kingson (static frontend text, written by `ui_frontend.mjs`). Tranche 0 tests whether the hidden Tutorial button can start a ZIN realm in tutorial mode. If it starts the bookmark's default realm or lets the script choose, the button is shown again and starts the Kingson reign, with `is_tutorial = yes` `[docs]` as an extra signal. If it is tied to a vanilla tag, it stays hidden.

The welcome event's options, as directions only: accept the full guidance (in Kingson and Corogon this starts the guided reign after the First Year; elsewhere it starts the First Year alone), ask for counsel only when it matters, or decline. Declining grants a one-time purse (section 6) so that nobody takes the guide for the rewards, and the steward's last word says where the Book is.

### 3. The shape of a task

Every task has the same five beats.

1. **Brief.** One to three short lines on the card, in the steward's voice: what the realm needs and why.
2. **Pointing.** The real control glows: the tab on the top bar, the button inside the open window, the state on the map.
3. **Doing.** The player acts in the real interface. Nothing is simulated.
4. **Check.** The game sees it done (section 5). The seal on the card lights; for a checked task it stamps itself, for an attested task the player presses it.
5. **Return.** A line of feedback, the reward, and the next brief. A chapter's last task ends with an event that carries a picture and turns the page.

One task is active at a time. A chapter may show up to two optional side tasks beside it, never more, so the decision list never holds more than three guide entries (the mission capacity rule of `hoi4-decisions-missions`).

Three kinds of check exist, and the lesson table marks each task with one.

- **State check.** A trigger reads the result directly (a focus is in progress, a technology is being researched, the army has grown).
- **Outcome check.** The engine exposes no trigger for the act itself, so the task checks its effect a little later (arms in the stockpile after a production line runs).
- **Attested.** No trigger exists (a battle plan drawn, a map mode viewed). The player presses the seal. Attested tasks give no material reward, only the next brief, so pressing the seal untruthfully gains nothing.

### 4. The parts

#### 4.1 The First Year (any realm)

Nine tasks that fit every realm of Aoaz. In Kingson and Corogon every task is checked against the realm's own data; elsewhere the tasks marked in the table fall back to attested, because a check without known ids does not exist for them.

#### 4.2 The Keeper of the Pass (Kingson)

Kingson is the land reign because it teaches the most with the least risk. Its land is a ring of mountains with one wheel road (K122 gives it the ring up to the crest), so terrain, forts and supply are visible on one screen and no neighbour can overrun a beginner in the first year. It is a mid-sized realm of men (about 1.2 million people after K116), speaks the Common Speech, has a regional focus tree, sits in the Oath of Parim, holds the Pass Charter that gives it tolls and a grievance with the elves beyond the Wall (`elves_wall_and_dragons`), and is a black-powder realm (K19), so it reaches almost every land system without a special rule of its own. Five chapters: the Ringed Vale (map, terrain, forts), Men under Arms (templates, armies, orders, drill, supply), the Pass Charter (tolls, trade, decisions), the Oath of Parim (diplomacy, stances, Aenor's court and union), Powder and Stone (black powder, production depth). A finale closes the reign after a year held.

#### 4.3 The Guild Fleet (Corogon)

Corogon is the sea reign: a merchant consulate on a peninsula with a port capital, Aenor's chartered dominion across the central sea (K101), with the western crossing and the overseas holdings as its own mechanics. Four chapters: Keels (dockyards and ships), The Fleet at Sea (fleets, sea missions, the sky arm where the realm has one), The Sealed Letter (trade by sea, convoys, the charter of Parim), Beyond the Water (holdings, landings, the western crossing). Corogon's reign is offered on its own and also at the end of Kingson's finale, as the next thing to learn.

#### 4.4 The Ways of Aoaz (any realm)

Twelve lessons on ZIN's own systems. Each is a page in the Book with one small task that uses the real ZIN window, and each unlocks when the system first touches the player's realm, so a lesson never explains something the player cannot yet see. The lessons on Einar, the watch on Einar and the isles of myth open only on the realm's own knowledge.

#### 4.5 First lessons and margin notes

**First lessons** are short pages that offer themselves once, the first time a condition is true for the player's realm (the first war, the first peril, a ruler's death). The card shows a small seal; the player opens it or dismisses it; it never returns after either. **Margin notes** are the engine's hints, restyled: the first time a main window opens, a note beside it names the two or three things that matter there and lights them. The player's own hint setting turns margin notes off, as in the base game.

### 5. Interactivity, exactly

**Checks that read the real game.** Task missions carry the check in `available` and complete themselves when it turns true; the engine evaluates a mission only for the country that holds it, so only the player's realm is ever checked. Confirmed triggers used by the table `[docs]` (installed `triggers_documentation.md`): `focus_progress`, `has_completed_focus`, `is_researching_technology`, `has_tech`, `num_of_civilian_factories_available_for_projects`, `num_of_military_factories`, `num_of_naval_factories`, `num_divisions`, `has_army_size`, `has_navy_size`, `has_deployed_air_force_size`, `has_template`, `has_equipment`, `has_idea`, `has_political_power`, `has_stability`, `has_war_support`, `has_army_experience`, `command_power`, `has_manpower`, `has_war`, `has_defensive_war`, `surrender_progress`, `has_capitulated`, `has_opinion`, `has_non_aggression_pact_with`, `has_military_access_to`, `is_in_faction`, `is_subject`, `num_subjects`, `has_decision`, `has_active_mission`, `has_intelligence_agency`, `num_of_operatives`, `network_strength`, `has_resources_amount`, `has_game_rule`, `has_dlc`, `is_ai`, `is_tutorial`. The builder writes each check from the realm's own data (the focus ids of its tree, the technologies open at its start, its start count of divisions and free works), so the checks follow the data when it changes.

**ZIN's own windows report themselves.** ZIN writes the click effects of its own scripted GUIs, so opening the Chronicle, the Realm panel, a court panel or the watch on Einar calls one small effect that notes the act for the guide when the guide is on. These checks are exact.

**What script cannot see.** No trigger reads the construction queue, the production lines, a drawn battle plan, the open window, the map mode or the game speed, and no effect pauses the game, changes its speed, opens a base-game window or moves the camera (searched in the installed effect and trigger documentation; none found) `[docs]`. Tasks on those acts use an outcome check or are attested, and "show me" lights the control instead of opening the window.

**Highlighting the real controls.** Four means, each for what it can reach.

- *Overlays in the game's windows.* One scripted GUI per window token, each a transparent container of glow frames placed over that window's controls, shown only while the active task names that control. The documentation lists 30 tokens `[docs]` (`common/scripted_guis/_documentation.md` through the offline wiki): `top_bar`, `decision_tab`, `technology_tab`, `trade_tab`, `construction_tab`, `production_tab`, `deployment_tab`, `logistics_tab`, `diplomacy_tab`, `national_focus`, `politics_tab`, `selected_country_view`, `selected_state_view`, the two country-view sub-tokens, the four ledgers and the eleven technology folders. ZIN already attaches to `top_bar` and `politics_tab` `[ZIN precedent]`; the other tokens are `[unverified]` in ZIN. ZIN generates those windows' `.gui` files itself, so the builder places each glow from the same layout data and the two cannot drift apart.
- *The top bar.* The `top_bar` overlay lights the tab the player must open.
- *The map.* A task mission's `highlight_states = { highlight_state_targets = { state = ... } }` outlines the state `[docs]`. The state comes from the key sites data (`tools/content/data/sites.json`, resolved after every map write), never from a typed id.
- *Margin notes.* A hint's `show_objects_in_window` reveals glow objects that ZIN's window files carry for it `[vanilla-confirmed 1.19.4.2]`.

**Branching by what the player does.** A task that is already satisfied when it becomes active completes at once with its own line of feedback (the steward notices the work is done), and gives its reward. Chapters of a guided reign may be taken in any order after the first; the Book lists them and the player picks. A player who goes to war, loses the guided state or runs out of the means for a task is not stuck: each task defines a *blocked* condition with a recovery line (what to free up or wait for), and every task can be skipped from the card. A skipped task gives no reward and can be replayed from the Book.

**Leaving the path.** The guide never forbids anything. If the guided realm is annexed or capitulates, the guide closes with one line and the Book remains. If the player changes realm, the guided reign ends and the First Year and the lessons continue for the new realm.

**Pacing.** The second task of the First Year teaches pausing and speed first, because script can do neither. No task has a deadline. A task mission's timer is long and, when it runs out, the task quietly begins again with a nudge line; whether a mission may re-arm itself from its own `timeout_effect` is `[unverified]`, and the fallback is a hidden one-day event for the player's realm that re-arms it. Chapter turns are events, so they stop the game where the player's message settings pause on events `[unverified]`.

**Saving and loading.** All state lives in country flags and variables of the player's realm, and the windows read that state, so a save made in the middle of a task resumes in the same task with the same glow.

### 6. Rewards

Rewards are small, are things a new ruler needs, and teach by being used: a purse of political power after choosing a focus, one research bonus after filling the research slots, arms after the first production line, army experience after the first muster, a level of roads in the seat after the first building order. The finale of a guided reign grants a spirit for half a year (working label "The Realm in Order") that steadies the realm, and Corogon's finale grants a short-lived spirit for the fleet. Every amount is a script constant in one file. A player who declines the guide on the first day receives a single purse worth about three fifths of the First Year's rewards, so the guide is never the better way to start. Rewards are granted once per campaign and per realm; replaying a lesson from the Book grants nothing.

### 7. Voice

The speaker is the realm's steward, an old servant of the crown who has kept its tally under more than one ruler. He addresses the ruler directly, in few words, practical and a little dry, never grand. He explains a system by what the realm gains or loses, not by its rules. He knows the realm and its neighbours and reports the wider world as hearsay. He never uses a word from our world, never names a key on a keyboard except through the game's own control names, and never says "tutorial", "click" or "player". In Corogon the speaker is the consuls' factor, a counting-house man with a merchant's turn of phrase. In other realms the same role speaks with a title chosen by people through scripted localisation (men: steward; elves: loremaster; dwarves: rune-keeper; orcs and goblins: tally-keeper; others: counsellor; all working labels), and with the same plain register. Humour is light and never mocks the ruler.

Length limits: a card brief is at most three lines of about 46 characters; a feedback line is one line; a blocked line is at most two; a Book page is at most 110 words in two paragraphs; a margin note is at most three bullet lines of about 40 characters; a tooltip is two to four lines. Final wording is written at implementation; this file gives directions only.

### 8. The windows

**The Counsel card** sits at the right edge under the top bar, 380 by 236, out of the way of the game's own panels, which open from the left. It shows the chapter and task title, the brief, the seal, and at most four controls: *show me* (lights the control again), *more* (opens the Book at this page), *skip this*, and *fold*. Folded, it is the seal alone with a count of waiting first lessons. States: folded, brief, ready (seal lit), stamped (feedback shown for three days), blocked (recovery line), offer (a first lesson waits), closed.

**The Book of Counsel** is a centred window, 920 by 600, in the form of an open ledger: the left page lists the parts and chapters with a mark for done, open and locked; the right page holds the chapter plate, the page text, and at most three controls (*begin* or *resume*, *replay*, *close*). The chapter list is a dynamic list over an array of chapter indices.

**Margin notes** are small windows, 320 by 180, placed beside the window they explain, with a title, three lines and a close control. They carry no links out of the game.

**Composition.** Both windows are laid out to their backgrounds: text regions sit inside the drawn page areas with the design system's margins, and nothing floats over ornament. Fonts are named by the design system's roles (heading, reading, label), not by face, so the new typefaces of K130 flow in without a change here. Reference images are made first and the windows are built against them through the scripted GUI workflow with MCP previews. Sizes are checked at 1920 by 1080 and 1600 by 900, at the default interface scale and one step up.

**Art list.** Sprites live under `gfx/interface/zin/guide/` and are registered in `interface/zin_guide.gfx`.

| Sprite | Size | What |
| --- | --- | --- |
| `GFX_zin_guide_card_bg` | 380 x 236 | The card: a tally board with one page pinned to it |
| `GFX_zin_guide_book_bg` | 920 x 600 | The open ledger, two page areas |
| `GFX_zin_guide_seal` | 64 x 64, 3 frames | The steward's seal: idle, lit, stamped |
| `GFX_zin_guide_bar_button` | 36 x 36, 2 frames | The Aoaz bar button: plain, with a lesson waiting |
| `GFX_zin_guide_glow_frame` | cornered tile, 24 px corners | The glow drawn round any control, stretched to its size |
| `GFX_zin_guide_note_bg` | 320 x 180 | A margin note |
| `GFX_zin_guide_mark` | 20 x 20, 3 frames | Chapter marks: done, open, locked |
| `GFX_zin_guide_plate_<chapter>` | 420 x 236, 22 plates | One picture per chapter and per Way of Aoaz |
| `GFX_zin_guide_lesson_<family>` | 420 x 236, 6 plates | Shared pictures for first lessons: war, realm, coin, peril, story, sea |
| `GFX_zin_guide_steward_<people>` | 156 x 210 and 64 x 84, 6 people groups | The speaker, cinematic per K129, through the portrait route |

The glow is a still frame. A pulse is an optional later addition and would be a real frame sheet through `hoi4-frame-animation`, never a scaled still.

### 9. Honours

Five honours, as directions; they follow whatever route ZIN opens for mod achievements (the perils pack's part 8 waits on the same decision, see Open questions). A full first reign in Kingson with no task skipped and the pass never lost. Both reigns finished in separate campaigns. Every Way of Aoaz read in one campaign. The first peril in the realm ended during the guided year without losing a state. A year held in Kingson after declining every reward (the purse refused, tasks done from the Book). Each needs a 64 by 64 icon.

## The lesson table

Check kinds: **S** state check, **O** outcome check, **A** attested, **Z** ZIN window hook. Rewards name the constant family, not an amount.

### The First Year (any realm)

| # | Teaches | Task | Check | Reward |
| --- | --- | --- | --- | --- |
| 1 | The top bar and ZIN's Realm panel | Open the Realm panel and the Book | Z | none |
| 2 | Time: pausing, speed, the date in the Taveron | Let a week pass, then stop the days | S: the task's start flag is older than six days | purse |
| 3 | National focuses | Begin a focus | S in guided realms (`focus_progress` over the tree's open focuses); A elsewhere | purse |
| 4 | Research | Fill the research slots | S in guided realms (`is_researching_technology` over the start technologies); A elsewhere | one research bonus |
| 5 | Building | Set every free works crew to a building | S: `num_of_civilian_factories_available_for_projects` below one | roads in the seat |
| 6 | Production | Give a workshop a line of the people's arms | O in guided realms (`has_equipment` above the start stock after two weeks); A elsewhere | arms |
| 7 | Mustering | Train one new division | S: `num_divisions` above the start count | army experience |
| 8 | Laws and counsel | Change one law or seat one counsellor | S where the realm's laws and counsellors are known ideas (`has_idea`); A elsewhere | stability |
| 9 | The Chronicle | Open the Chronicle and read the newest entry | Z | none |

### The Keeper of the Pass (Kingson)

| Chapter | Teaches | Tasks | Checks | Reward |
| --- | --- | --- | --- | --- |
| The Ringed Vale | Map modes, terrain, the ring and its one road, forts | View the terrain; find the pass (map outline from the key site); raise a fort level at the pass | A; A; S on the pass state's fort level `[unverified]`, else O | building speed for a season |
| Men under Arms | Templates, armies and commanders, orders, drill, supply | Open the designer and read a template; put the levy under a commander; draw a line at the pass; drill until experience is gained; read the supply map | A; A; A; S (`has_army_experience` above the start); A | army experience, arms |
| The Pass Charter | ZIN's pass mechanic, decisions and missions, tolls, trade | Open the pass panel; take one toll decision; bring in one resource the realm lacks | Z; S (`has_decision` or the decision's flag); O (`has_resources_amount`) or A | purse |
| The Oath of Parim | Diplomacy, the four stances, Aenor's court and union, subjects and the Concord | Open Aenor's court panel; read a neighbour's stance; better relations with one neighbour; read the realm's place in the Oath | Z; A; O (`has_opinion` above the start) or A; Z | opinion with Aenor |
| Powder and Stone | Black powder, technology depth, production priority | Research the first powder craft; put a workshop on powder arms | S (`is_researching_technology` or `has_tech`); O (`has_equipment`) | arms, one research bonus |
| A Year Held (finale) | What the realm now is; where to go next | All chapters done or skipped, one year passed | S | the half-year spirit; an honour; the offer of Corogon |

### The Guild Fleet (Corogon)

| Chapter | Teaches | Tasks | Checks | Reward |
| --- | --- | --- | --- | --- |
| Keels | Dockyards, ship lines, the ports | Set a dockyard to a hull; see it launched | A; S (`has_navy_size` above the start) | naval experience |
| The Fleet at Sea | Fleets, admirals, sea missions, regions, the sky arm where the realm has one | Form a fleet under an admiral; give it a mission in the home water | A; A | purse |
| The Sealed Letter | Trade by sea, convoys, the charter of Parim, the overseas holdings panel | Open the holdings panel; bring in a resource by sea | Z; O (`has_resources_amount`) or A | convoys |
| Beyond the Water | Landings, the western crossing, a holding's needs | Open the crossing panel; plan a landing on a friendly shore as drill | Z; A | the fleet spirit; an honour |

### The Ways of Aoaz (any realm, each when it first matters)

| Lesson | Unlocks when | Task | Check |
| --- | --- | --- | --- |
| Peoples and stances (Light, Dominion, Shadow, Wild) | First day | Read the realm's people and stance on the Realm panel | Z |
| The Taveron | First day | Find today's date and the month's god on the bar | Z |
| The Chronicle | First day | Open an entry about the realm's own land | Z |
| Magic by land | The realm's land has a magic of its own, or the first working is seen | Open the magic panel | Z |
| The perils | The first peril stirs in or beside the realm | Open the peril's entry and read its three values | Z |
| The Gathering Dark | The world's tension leaves its first tier | Open the age panel on the bar | Z |
| Great moments | The first super event is shown | Close it and find it again in the Chronicle | Z |
| Institutions | The realm founds or joins its first institution | Open the institution's page | Z |
| The crown's life | The ruler ages, an heir is named or a regency begins | Open the court page | Z |
| Aenor's union and the Concord | The realm is a member, a puppet or a neighbour of the union | Open Aenor's court panel | Z |
| The heir in the ice and the watch | The realm first hears of the stranger (K131) | Open the watch | Z |
| Isles of rumour | The realm hears its first rumour of an isle (K127) | Open the rumour | Z |

### First lessons (once each, any realm)

| Lesson | Appears when | How it is seen |
| --- | --- | --- |
| War comes | The realm declares or receives its first war | `on_declare_war` for the two sides, human only |
| The first field | Twenty days into the first war | card trigger |
| A realm yields | An enemy capitulates | `on_capitulation`, where the player is a winner |
| Low spirits | Stability or war support falls under two fifths | card trigger (`has_stability`, `has_war_support`) |
| Idle works | More than two works crews have nothing to build | card trigger |
| A full purse | Political power passes three hundred | card trigger |
| Lessons unspent | Army experience passes fifty | card trigger |
| Thin ranks | Manpower runs low | card trigger (`has_manpower`) |
| Empty racks | The people's arms run out | card trigger (`has_equipment`) |
| A peril at the door | The first peril enters the realm | ZIN hook in the perils module |
| Plague or curse | The first plague or curse touches the realm | ZIN hook |
| The crown passes | The ruler dies | ZIN hook in realm life |
| A regency | A council rules for an heir | ZIN hook |
| Sworn to another | The realm becomes a subject | card trigger (`is_subject`) |
| Lord of others | The realm gains its first subject | card trigger (`num_subjects`) |
| Under one banner | The realm joins a faction | card trigger (`is_in_faction`) |
| Eyes abroad | The realm founds its agency (with the expansion that has it) | card trigger (`has_intelligence_agency`) |
| Powder | The realm learns its first powder craft | card trigger (`has_tech`) |
| Tidings of the stranger | The realm's knowledge of Einar rises a layer (K131) | ZIN hook |
| A sail from nowhere | An isle of myth reaches out to the realm (K127) | ZIN hook |

### Margin notes (the engine's hints, once per window)

Building, production, mustering, research (the tree and the folders), the focus tree, politics, decisions, diplomacy, trade, logistics and supply, the war overview, the division designer (two notes, with and without experience, as the engine offers `has_exp`), the peace table, sea missions, the agency, the army's spirits. ZIN's own windows explain themselves through the Ways of Aoaz.

## Implementation

### Builder module and data

A new module `tools/content/modules/guide.mjs` with its data `tools/content/data/guide.json` and its tests `tools/content/guide.test.mjs`. The data holds the parts, chapters, tasks, check recipes, rewards, glow targets, lesson conditions and text keys; nothing about the guide is hand-written into the mod. The module reads the roster, the focus and technology data, the start forces and the key sites to write each check from the realm's own facts, and fails the build if a task names a focus, technology, idea, decision, panel or site that does not exist.

### Files the module writes

| File | Holds |
| --- | --- |
| `common/script_constants/zin_guide.txt` | Every number: rewards, the purse, task timers, feedback days, lesson thresholds |
| `common/scripted_triggers/zin_guide_triggers.txt` | `zin_guide_is_on`, `zin_guide_in_reign`, `zin_guide_task_is_ready`, one `zin_guide_check_<task>` and one `zin_guide_blocked_<task>` per task, one `zin_guide_lesson_due_<key>` per card-seen lesson |
| `common/scripted_effects/zin_guide_effects.txt` | `zin_guide_startup`, `zin_guide_begin`, `zin_guide_start_chapter`, `zin_guide_start_task`, `zin_guide_complete_task`, `zin_guide_skip_task`, `zin_guide_show_me`, `zin_guide_clear_glows`, `zin_guide_note` (the ZIN window hook), `zin_guide_offer_lesson`, `zin_guide_close_lesson`, `zin_guide_grant`, `zin_guide_end` |
| `common/decisions/categories/zin_guide_categories.txt` | `zin_guide` category, visible to a human realm while a task is active |
| `common/decisions/zin_guide.txt` | One mission per checked task (`zin_guide_task_<key>`), never selectable, `is_good = yes`, `ai_will_do` zero |
| `events/zin_guide.txt` | Namespace `zin_guide`: 1 the welcome, 2 the re-arm, 10 to 39 chapter turns, 40 the Kingson finale, 41 the Corogon finale, 50 the guide closing |
| `common/on_actions/zin_guide.txt` | `on_declare_war` and `on_capitulation` hooks, human only; the startup call sits in the existing ZIN startup block |
| `common/game_rules/zin_guide.txt` | The `zin_guide` rule |
| `common/scripted_guis/zin_guide.txt` | `zin_guide_card`, `zin_guide_book`, `zin_guide_bar` (the bar button), one `zin_guide_glow_<token>` overlay per window token used |
| `interface/zin_guide.gui`, `interface/zin_guide.gfx` | The windows, the overlays, the hint windows, the sprites |
| `tutorial/tutorial.txt` | `tutorial = { }` as today, followed by ZIN's `hint` blocks |
| `localisation/<language>/zin_guide_l_<language>.yml` | All text, through the text pipeline, with a scripted localisation for the speaker's title by people |

Other modules gain one line each where they own a hook: the Aoaz bar, the Chronicle, the Realm and court panels, the perils module, realm life, the super event window, the watch on Einar and the isles of myth call `zin_guide_note` or `zin_guide_offer_lesson`.

### State

Flags on the player's realm: `zin_guide_on`, `zin_guide_lessons_only`, `zin_guide_declined`, `zin_guide_reign_kingson`, `zin_guide_reign_corogon`, `zin_guide_folded`, `zin_guide_task_blocked`, `zin_guide_task_stamped` (timed, for the feedback days), `zin_guide_done_<task>`, `zin_guide_skipped_<task>`, `zin_guide_seen_<panel>`, `zin_guide_lesson_due_<key>`, `zin_guide_lesson_closed_<key>`, `zin_guide_glow_<target>`, `zin_guide_purse_given`. Variables: `zin_guide_chapter` and `zin_guide_task` (which page the card shows; an index, so a variable and not a flag), `zin_guide_lessons_waiting` (the count on the folded seal). An array `zin_guide_chapters` feeds the Book's list. A task is started through one meta effect that takes the task key, so adding a task is a data row and not new script.

### Engine rules

- No world-wide pulse. The only pass over countries is the existing one at startup, limited to human players. Task checks run as missions of the player's realm. Card conditions run as scripted GUI triggers, which the game evaluates for the viewing player only. Everything else is called from an event or click that already belongs to the player's realm.
- Nothing changes an AI realm. Every effect is scoped to the player's realm; rewards touch only its own values, and the one opinion reward is an opinion the realm holds of a neighbour and of the neighbour toward it through the ordinary opinion modifier.
- Every number is a script constant; durations that a field will not take as a constant go through a variable first, as the project rules say.
- Every check has a tooltip that names the real requirement; working flags sit in `hidden_trigger` with a `custom_trigger_tooltip`.
- Reuse before new: the build first reads `common/scripted_effects/zin_dynamic_effects.txt` and `docs/zin_dynamic_effects.md` and documents any new dynamic effect there.

### The windows' route

The card, the Book, the bar button and the overlays are a mechanic's own windows, not one event's window, so they follow `hoi4-scripted-gui` in the guide lane itself: reference images first, the region-to-element map, `hoi4.gui_inspect` and `hoi4.gui_render` after every meaningful change, and a matched final comparison at both sizes. Events follow `hoi4-events` with `hoi4.event_inspect`; missions follow `hoi4-decisions-missions` and are audited by the decision and mission auditor before the feature is called done.

### Documentation

`docs/tutorial.md` describes the mechanic step by step, lists every sprite with its folder and `.gfx` file, and carries the future plans. The Chronicle gains an entry on the realm's stewards and the loading tips gain three lines that point to the Book.

## AI

The guide exists only for human players. Its missions carry a zero weight and a human-only visibility, its scripted GUIs are closed to the AI, and no AI behaviour reads its state, so there is no weighted logic to audit.

## Acceptance

Build tests: every task names existing ids; every glow target exists in the generated window it points at; every text key has a line within its length limit; the decision list never holds more than three guide entries; no guide effect is reachable from an AI scope; the hint blocks name only windows and objects that exist; a second build is byte-identical.

In the isolated Linux run, as a human in Kingson:

1. The welcome appears on the first day with three choices; each choice leads where it says; *silent* in the rule shows nothing.
2. A full walk through the First Year and all five Kingson chapters: every glow sits on its control at 1920 by 1080 and 1600 by 900, every checked task stamps itself when done, every attested task waits for the seal, every reward arrives once.
3. Doing a later task early: the task completes at once when its turn comes.
4. Skipping a task and a whole chapter; replaying both from the Book without a second reward.
5. Saving in the middle of a task, loading, and finding the same task, glow and timer.
6. Going off the path: declaring a war in chapter one, losing the pass state, emptying the purse. The card shows the blocked line and offers the skip; nothing breaks.
7. Letting a task timer run out: the task begins again with its nudge.
8. Each margin note opens once at its window and lights its objects; with hints off none opens.
9. Three first lessons fire once each (a war, a low-stability moment, a peril) and never again after being closed.
10. As a human in a realm that is neither Kingson nor Corogon: the First Year runs with its attested tasks, and the Ways of Aoaz unlock.
11. In Corogon: the full sea reign.
12. With two human players: each has an own guide state.
13. `error.log` has no line from a guide file.

## Open questions

Each proceeds on the proposal stated; the owner may overrule any of them in game.

1. **The main-menu button.** Proposal: keep it hidden unless tranche 0 shows it can start a ZIN realm; the frontend line under New Game is built either way.
2. **Mod achievements.** ZIN defines none that can fire (`07_interface/06_career_honours.md`). Proposal: the five honours are designed here and built when the route for mod achievements is opened, together with the perils pack's.
3. **The named stewards.** Proposal: one man added to each of the two courts if no fitting character exists, named by the generator.
4. **Rewards at all.** Proposal: small rewards with the decline purse, as designed; a rule option could switch rewards off for players who want none.
5. **A third reign.** Proposal: none now. A reign for a non-human people (for example a goblin warren or an elven grove) is the first extension once the two reigns are accepted.

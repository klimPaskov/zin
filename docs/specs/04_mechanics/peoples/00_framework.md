# The peoples' systems: the shared frame

**Status:** proposed, 27 November 2026 (the peoples' systems lane). Nothing here is owner-approved beyond the four answers quoted below; every name, number, rule and text is a proposal under the Canon Policy.

**Basis (owner):**

- Answer 275: "Yes, every people": every people gets its own gameplay system, shared by its realms, on top of each realm's own tree.
- Answer 273: realms grow in "lots lots and lots of different ways, you must be creative": claims and cores, unions and subjects, each people's own ways, settling wild lands.
- Answer 274: every focus, and so every effect these systems hand to a tree, does something real; plain numbers only as a side bonus.
- Answer 284 (relayed by the lead, `df8380b7e`): "not all wars should be wars, utilize custom mechanics, events, crises, etc. and border wars, etc. Be creative and use every possible hoi4 feature and create your own mechanics extensively and unique things for realms etc for everything to feel very in-depth."
- Answer 272 and FRAME: the Ember Lands hold no ordinary men; peoples fit their land; strange peoples are rare (K213, K215).

## 1. What a people's system is

One system per people of the roster (`tools/content/data/world/roster.json`, field `people`): 53 peoples today, from the 110 realms of men to the one realm of the devil of Ergos. Each realm of a people runs its people's system whatever its focus tree is. The system is the people's own way of living, quarrelling and growing; the realm's tree decides how far and in which direction that realm takes it.

Every system has five parts, and each people's spec names its own:

1. **What the realm manages:** one or two values of its own (a country variable `zin_pp_<people>_<value>`, 0 to 100 unless the spec says otherwise), and where the people lives on the land, a value on states (`zin_pp_<people>_<value>` in state scope).
2. **How it acts:** a decision category of its own (shared by every realm of the people), missions (timed decisions with a timeout), and events in its own namespace `zin_pp_<people>`.
3. **How it grows:** the people's own expansion verbs (section 4), at least three per people, never only declared war.
4. **How it quarrels:** the people's own forms of conflict short of war (section 5): raids, border wars, feuds, challenges, spreading taint, oaths broken, debts called in.
5. **How it changes with the age:** a quiet start, a turn when the War of the Last Crowns begins, and a Fifth Age stage from 1760 to 1800 (section 7).

## 2. The machinery every system shares

### 2.1 The folk flag

On startup every realm gets `zin_folk_<people>` from its roster people (the game people flags `zin_people_<key>` of `peoples.mjs` stay: they name the borrowed kit, not the people). A dynamic tag gets its folk flag from the realm that releases it (`zin_pp_inherit_folk`). The scripted trigger `zin_folk_is_<people>` reads it; nothing else in the systems names a tag.

### 2.2 The pulse

The systems add no every-country `on_monthly`. Realm life already visits every realm once a month in four weekly batches (K34; `zin_realm_run_batch` in `realm_life.mjs`). Its batch calls `zin_pp_pulse` on each realm right after `zin_realm_pulse`, and `zin_pp_pulse` dispatches on the folk flag to `zin_pp_<people>_pulse`. A people-wide layer (the orc Great Gathering, the elven Song of the Woods, the demons' precedence in the Nether) runs once a month in `zin_story_tick_peoples`, a story block of `zin_story_tick` (convention C6), with `every_country` limited by the folk flag.

### 2.3 Values, modifiers and the panel line

- Each value has an add effect `zin_pp_<people>_add_<value>` (argument `zin_arg_value`, clamped, then the refresh).
- Each value drives a dynamic modifier `zin_pp_<people>_<value>` whose strengths are country variables recomputed by the refresh (the pattern of `zin_dark_accord_shield`): the modifier grows with the value and some lines turn negative at its extremes. A modifier is always a side effect; the decisions and events are the system.
- Thresholds fire events once per crossing (flags `zin_pp_<people>_<value>_<tier>`), so a value that falls and rises again tells its story again.
- State values drive a state dynamic modifier of their own on the states that carry them, foreign states included.

### 2.4 The category, the missions and the interface

- One decision category per people, `zin_pp_<people>`, visible to the people's realms (and to their victims where the spec gives victims an answer: the hunters of the moon-cursed, the realms in debt to a blood house).
- The category description is the people's panel in the first tranche: it states the values in plain words with dynamic localisation (`[?zin_pp_orcs_hunger|0]`), the next threshold and what it brings.
- Missions are decisions with `days_mission_timeout` and a timeout effect, used for crises the realm must answer in time (a rival at the ring, a deep thing woken, a moult begun).
- The second tranche gives the peoples one shared scripted GUI frame, **the People's Ways** (`zin_pp_panel`), opened from the category: the people's sigil, its values as bars with their tiers, its state layer as a list of the realm's and the neighbours' states, and its ties (debts, cords, pacts, oaths) as a list of realms. One frame, one layout, each people's art and lines inside it; built under `hoi4-scripted-gui` with the MCP renders. Each people's spec lists what the panel shows for it.

### 2.5 Shared expansion effects

The verbs of section 4 are written once as scripted effects in `common/scripted_effects/zin_pp_common.txt` and called by every system with arguments (decision E1: temporary `zin_arg_<name>` and event targets):

| Effect | What it does |
| --- | --- |
| `zin_pp_settle_wild` | Gives THIS the wild state `event_target:zin_pp_state` (no owner in its history and none now; `zin_state_has_owner = no`) with a core, a settler spirit for a year and the people's settlement event |
| `zin_pp_cede_offer` | Asks the owner of `event_target:zin_pp_state` to cede it to THIS (event `zin_pp_common.10`): yes for a price the people's spec sets (silver, a guarantee, a tie cleared), no with the people's answer to a refusal (usually a claim and a cause) |
| `zin_pp_border_war` | `start_border_war` between THIS's state `event_target:zin_pp_from` and `event_target:zin_pp_state`, `change_state_after_war = yes`, the people's modifier and dig-in factor; on_win, on_lose and on_cancel are the people's own events |
| `zin_pp_raid_state` | A raid without war on `event_target:zin_pp_state`: the raider takes equipment or manpower, the state loses infrastructure or a factory and gets `zin_pp_raided` for half a year; the victim may answer with realm life's cause `zin_realm_cb_raiders` |
| `zin_pp_bind_subject` | Makes `event_target:zin_pp_realm` a subject of THIS of the type the people's spec names, through the subject types of the diplomacy spec |
| `zin_pp_absorb` | Annexes `event_target:zin_pp_realm` peacefully (a union, a merger, a challenge won), keeping its cores as THIS's cores |
| `zin_pp_tie_add` | Adds `zin_arg_value` to the tie of the people on `event_target:zin_pp_realm` (`zin_pp_<people>_tie`, with THIS saved as `zin_pp_<people>_tie_holder`); the tie's thresholds are the people's |
| `zin_pp_claim` | A claim (or a core on a state of the people's own folk) on `event_target:zin_pp_state` |
| `zin_pp_migrate` | Moves THIS's capital to `event_target:zin_pp_state` and, where the people's spec says so, leaves the old seat to a released kin realm or to the wild |

No shared effect opens `owner = { }` on a state that may have none: every one tests `zin_state_has_owner` first (`modules/state_owner.mjs`).

## 3. What the systems never do

- They never fire a story moment, resolve a checkpoint or move a story realm's own mechanic. Story realms (Aenor's court, the Worshipdom, Nazerun (the roster's Puvulan), Umbravel, Mirolon before CP15, Gala before CP23, the heir's host, Yeldenne) run their people's system but its expansion verbs are closed to them where `zin_realm_story_war_side` or the story's own rules own their wars and lands, and their state layers still grow.
- They never put a great power on each side of a war before `zin_war_of_last_crowns` (acceptance 4 of the historical path spec).
- They never state an open lore question as fact (the rank or mortality of a people, what the dead are to Zol, the Deliverer's nature before `zin_afrit_revealed`).
- They never reveal a hidden people to a realm that has not met it: the rare peoples (K213, K215) stay unknown in text until met (`zin_pp_met_<people>`, set by a shared border or an event).

## 4. Ways to grow (the catalogue)

Each people's spec picks its own; most use four to six. None is "declare war and take land" alone.

- **Settling wild land:** wild states beside the realm, by the people's own way (dwarves delve under an empty range, harpies found a roost on a bare cliff, yeti range over a frozen waste).
- **Spreading:** a state value that grows on the people's land and creeps into the neighbours' states (the dead's blight, demon taint, elven song, mycid rings, goblin warrens), until the state is ripe: then a cession, a rising, a border war or a claim.
- **Ties that bind:** debts, cords, pacts, counsel, cures, commissions, pilotage; a realm deep in a people's tie becomes a tributary, a subject or cedes land.
- **Challenge and union:** realms of one people merge by its custom (the orc ring, the rut of the Ossaruun, the dwarven joining of holds, the elven joining of houses).
- **Gathering:** a people-wide host or league forms from many realms (the orc Great Gathering, the demons' summons, the elves' calling of kin).
- **Migration:** a whole realm moves (a horde, a herd, a walking forest) and its old land goes to kin or to the wild.
- **Claims of the past:** the people's lost holds and old fields (the deep past, barrows, the drowned shore) give claims and their own way to take them back.
- **Border wars:** `start_border_war` over one state, at the people's own moments (winter for ice trolls, the rut for the Ossaruun, the full moon for the moon-cursed, a deep thing woken for dwarves).
- **Cession for price or fear:** the owner is asked and may say yes.

## 5. Ways to quarrel short of war (answer 284)

Raids without war; border wars; feuds of blood-price; challenges in the ring; spreading taint and blight that unsettle a neighbour's land (resistance, compliance, attrition); oaths and pacts kept or broken (opinion, causes, spirits); debts and cords called in; tolls closed and roads shut; hostages given and taken; curses (timed ideas on the cursed realm); counsel withheld; seasonal truces. Crises come as missions with a timeout.

## 6. HOI4 features the systems use

| Feature | Where |
| --- | --- |
| Decisions, targeted decisions (`target_trigger`, `targets`, `state_target`), missions (`days_mission_timeout`) | every people |
| Country and state dynamic modifiers driven by variables | every people |
| `start_border_war` with on_win, on_lose, on_cancel events | orcs, goblins, dwarves, men, trolls, Ossaruun, ice trolls, moon-cursed, yeti and others named in their specs |
| `transfer_state`, `add_state_core`, `add_state_claim`, `annex_country`, `release`, `set_capital` (by `zin_pp_migrate`) | every expanding people |
| Subjects (`set_autonomy`, the diplomacy spec's subject types) | men, orcs, demons, blood houses, bog covens, Sunhot elves and others |
| Factions (`create_faction`, `add_to_faction`) | the orc Great Gathering, the dwarven Stone Road, the elven calling of kin |
| Resistance and compliance (`add_resistance`, `add_compliance`) | the dead's blight, demon taint, the moon curse, the revels |
| Opinion modifiers and timed ideas (curses, tolls, oaths) | most peoples |
| Characters (advisor roles, generals, traits) | men's march lords, the Orveil's hoods in foreign courts, the blood houses' masked nobles |
| Cosmetic tags (`set_cosmetic_tag`) | a realm that becomes something else by its people's way: an orc horde, a dwarven Stone Road, a demon's burning march |
| Native raids (`common/raids`, `hoi4-native-raids`) | second tranche: harpies' sky raids and the goblins' tunnel raids, replacing the event raid where the raid interface fits |
| Special projects (the `zin_spells` frame) | gnomes' workings, the arcanists' wards (second tranche) |
| Operations (`common/operations`) | the Orveil, the reed-serpents' venom, the blood houses (second tranche) |
| Scripted GUI | the shared People's Ways panel (second tranche) |

## 7. The age

- **The seeming peace** (start to `zin_war_of_last_crowns`): every form short of declared war; border wars anywhere; the state layers grow; ties are made. Declared wars only where the world activity spec allows them (the remote lands).
- **The Last Crowns** (`zin_war_of_last_crowns` to the ending): the people's war turn. Most systems open one strong verb here (the Gathering marches, the blight runs with the war's dead, the demons' summons).
- **The Fifth Age** (`zin_pp_fifth_age`, set when any ending flag is set or on 1760.3.1 at the story pace): each system's late stage, with its own crisis and its own formable or union where the people's lore can carry one, and its own arcs to 1800. These are proposals for the zin-lore lane's Fifth Age (answer 275: "Lanes propose, I approve"); nothing is forced under HISTORICAL until the owner approves.

## 8. The historical path and the AI

- Under `zin_rule_historical_path` the systems run, their values move and their crises fire, but no verb changes land of a tier A realm or a story realm, and border wars stay between tier C realms. Under the free course everything is open.
- Every decision carries an `ai_will_do` keyed to the value it spends and the realm's behaviour code (`zin_bhv_*` flags of `behaviour.mjs`: an H realm defends, an R realm raids in its window, a T realm trades, a V realm serves its overlord, an X realm grows after its story flag). The weights are audited under `hoi4_ai_probability_auditor` before they are tuned.
- The AI of every people must use its expansion verbs in a long run at a measured rate: the world activity spec's measures (no idle corner, no blob) apply.

## 9. The realm trees

Every system exposes hooks the focus lanes call from trees (answer 274: a focus that calls a hook does something real):

- unlock flags `zin_pp_<people>_<verb>_open` that open a decision of the category;
- add effects for the values (`zin_pp_<people>_add_<value>`);
- the people's big moves as effects (`zin_pp_orcs_call_gathering`, `zin_pp_dwarves_open_stone_road`);
- the people's formable, where it has one, as a decision a focus may unlock early.

Each people's spec lists its hooks. The focus lane (zin-focus) wires them; this lane does not edit the trees.

## 10. Implementation

- Module `tools/content/modules/peoples_systems.mjs`, data `tools/content/data/peoples_systems/<people>.json` (one file per people; the frame in `_frame.json`).
- Files: `common/script_constants/zin_pp.txt`, `common/scripted_triggers/zin_pp.txt`, `common/scripted_effects/zin_pp_common.txt` and `zin_pp_<people>.txt`, `common/dynamic_modifiers/zin_pp.txt`, `common/opinion_modifiers/zin_pp.txt`, `common/ideas/zin_pp.txt`, `common/decisions/categories/zin_pp.txt`, `common/decisions/zin_pp_<people>.txt`, `common/on_actions/zin_pp.txt`, `events/zin_pp_<people>.txt`, `interface/zz_zin_pp.gfx`, `localisation/english/zin_pp_l_english.yml`.
- Two lines outside the module: realm life's batch calls `zin_pp_pulse`, and the crown module's story blocks list `peoples`.
- Art: catalog icons first (`presentation-cells.json`), each people's sigil and its event pictures as asset requests to the asset lead (first ten shown to the owner before scale).

## 11. Acceptance

1. Every roster people has a spec, a data file and a category; the build fails on a people of the roster without one.
2. Every decision and event option of the systems changes something beyond a plain modifier (a value with consequences, a state, a tie, a subject, a war, a unit, a character), checked by the focus substance check run over the systems' effects.
3. No system writes an every-country `on_monthly`; the pulse runs through realm life's batches.
4. In a Linux long run of twenty years every people with three or more realms has used at least two of its expansion verbs, and no realm has grown past the world activity spec's over-mighty line through these systems alone.
5. No text names an open question as fact, and the rare peoples stay unnamed to realms that have not met them.

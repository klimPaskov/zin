# Perils of Aoaz, part 1: the core

**Status:** proposed design for the owner's review, written 9 November 2026 under K107 to K110. Fixed inputs are in [decisions.md](decisions.md). Everything in this pack that is not quoted from the vault, the owner's cards or an owner decision is proposed and is marked so where the canon status matters.

**Parts:** [1 core](perils_of_aoaz_spec_part_1_core.md) · [2 magic by land](perils_of_aoaz_spec_part_2_magic_by_land.md) · [3 minibosses](perils_of_aoaz_spec_part_3_minibosses.md) · [4 the roster of sixty](perils_of_aoaz_spec_part_4_miniboss_roster.md) · [5 the red necromancers, built first](perils_of_aoaz_spec_part_5_red_necromancers.md) · [6 common creatures](perils_of_aoaz_spec_part_6_common_creatures.md) · [7 plagues and curses](perils_of_aoaz_spec_part_7_plagues_and_curses.md) · [8 AI, interface, presentation and achievements](perils_of_aoaz_spec_part_8_ai_ui_achievements.md)

## 1. The promise

Aoaz in 4A 1748 is an age of real peace among the crowns, and it is still a dangerous land to live in. A troll king walks out of his forest at night and smashes a border keep. A red-robed sorcerer buys a disused graveyard from a town council and the graves are found open in spring. Fever comes up the river with the salt barges. A shepherd boy on a road of the Low Country is found turned to stone, and nobody in the valley will say what looked at him. A king breaks an oath sworn at a shrine of the twelve, and the next summer his rivers run foul and the priests say they know why.

The perils give a realm troubles of its own that are not wars, that come from its land and its choices, and that a player learns to read and answer. They give the military a reason to hunt in peacetime, they give heroes and commanders a story of their own, and they give the map places that people remember: the cave the hunters did not come back from, the city that burned its fever quarter, the hill where a dragon fell.

Magic by land is the rule underneath it. A wizard in Parim works with little, slowly and at a high price, because the lands of men west of the Great Wall hold little power for the taking. A wizard who crosses the Kingson Pass into the Magical Lands feels the land answer him, and finds that the creatures and curses of that side are stronger for the same reason.

## 2. Four kinds of peril

| Kind | What it is | Where it lives | How it ends |
| --- | --- | --- | --- |
| **Lair** | A named miniboss or a common creature kind settled in one state, with a menace value that grows and shrinks | One state, marked on the map | Slain, driven off, bound, bargained with, sealed, or left to grow until it wakes |
| **Roaming band** | Creatures or a miniboss's followers moving out of a lair, or arriving from a source, raiding as they go | Moves from state to state through neighbours | Caught by divisions, turned back, or returns to its lair |
| **Affliction** | A plague or disease in a state, with a severity value | One state, spreading to neighbours, along roads and with armies and refugees | Burns out, is cured, contained, or kills until it has nothing left to take |
| **Curse** | An ancient or new curse on a place, a ruling line or a relic, with a depth value | A state, a ruling house, or whoever holds a relic | Lifted by rite, restitution or the death of its bearer, or held for an age |

A state holds at most one lair, one affliction and one curse at once. A realm can carry many perils across its states. Each kind has its own part of this pack: lairs and minibosses in parts 3 to 6, afflictions and curses in part 7.

## 3. Only what is touched moves (D-06)

The owner's ruling is that perils stay local. The whole system obeys four rules that follow from it.

1. **A peril lives in a state.** Every lair, band, affliction and curse is recorded on the state it occupies (a state flag for the kind and state variables for its value). Curses on a ruling line live on the country and curses on a relic live with the relic's holder.
2. **A realm with a peril is touched.** When any of its states holds an active peril (a lair in the active mode of part 3, section 4.0, an affliction, or a curse that is still deepening), the owner gains the country flag `zin_peril_touched` (working name) and adds the state to its own array of peril states. A realm with no peril has no flag, no array and no tick.
3. **A touched realm ticks itself.** The first peril starts a hidden self-scheduling country event for that realm alone, the pattern the world magic tick already uses for its single runner (`tools/content/modules/world_magic.mjs`, `zin_world.30`) [repo pattern]. The realm's tick walks only its own peril-state array, never `every_owned_state`. The tick runs every 30 days while every peril in the realm is quiet and every 15 days while any band roams or any affliction is at Outbreak or worse. When the array empties, the flag clears and the chain is not rescheduled.
4. **New perils come from causes, never from a dice roll over the world.** The causes are listed in section 4. Each one is an event, an existing on_action that fires for a reason (a state changing hands, a capitulation, an annexation), a decision someone took, or the tick of a realm that is already touched spreading to its neighbours.

The realm-life pass of K34 is not used for perils, and no new `on_monthly`, `on_weekly` or `on_daily` hook is added for every country. A realm's own per-tag on_action may start perils where the realm's own mechanic already owns one (Volgan's Dominion pulse, Umbravel's rising, the Nether's pact events), because those are the owning realms' own on_actions that D-06 allows.

**Ownership changes.** When a peril state changes owner, the peril goes with the state. `on_state_control_changed` (ROOT the new controller, FROM the old, FROM.FROM the state id [docs], `hoi4_wiki/on_actions.md` line 508) and `on_annex` move the state between the two realms' arrays, touch the new owner if needed and start its chain. A conquered lair is the conqueror's problem, and that is part of the design: a realm that takes the Troll Forest's edge takes Smash's night walks with it.

**Performance.** At the start of 4A 1748 about 60 miniboss lairs, about 120 common lairs and about 30 standing curses are placed, which touches roughly 120 to 160 realms. Each realm's tick walks one to five states on most months. Afflictions add short-lived entries. The design target is fewer than 1,500 state checks a month across the whole world in an ordinary year and fewer than 4,000 in a plague year, spread over the realms' own chains, with nothing daily. These are targets for the Linux run, not guarantees.

## 4. Where perils come from

| Source | Hook | What it can start | Notes |
| --- | --- | --- | --- |
| **The land at the start** | `on_startup`, seeding from the habitat flags `zin_hab_<id>` of the Peoples of the Realm design and the roster's sites | The 60 miniboss lairs of part 4, the common lairs of part 6, the standing curses of part 7 | Deterministic and seeded by the builder, so two campaigns start alike and the map can be checked |
| **Neighbours** | The touched realm's own tick | A roaming band entering a neighbour state, an affliction spreading, a lair breeding a second lair | The only way perils move without a story cause. Across a border it touches the neighbour and starts its chain |
| **Roads, ports and rivers** | The touched realm's tick | An affliction in a port reaching its lane-partner ports (a builder-written table, part 7) and its coastal neighbours. An affliction on a High Road state reaching the next High Road state | Uses the realm's own state array and `any_neighbor_state` [docs], never a scan of the map |
| **Armies** | `on_state_control_changed`. The tick reading `divisions_in_state` [docs, `documentation/triggers_documentation.md` 2648] | Camp fever where large hosts stand. The flux in a besieged town that falls. Grave-fields where battles were fought | A host of many divisions in one state for a long time is the commonest cause of fever in war |
| **Capitulation and refugees** | `on_capitulation`. The Peoples of the Realm refugee waves | Fever with the refugee wave. A curse on the capital of a realm that fell with a broken oath | Refugee waves already move as discrete events, so the illness rides them |
| **Famine** | The demography and economy events that already name a bad harvest or a hunger year, through one shared effect (working name `zin_peril_seed_famine`) | Rat-fever and the flux in the hungry states. Witches and swamp beasts growing bolder | If no famine event exists in a region, none is invented here. The effect is a hook other modules call |
| **The dark powers** | Volgan's Dominion pulse and musters, Umbravel's rising, the Nether's pact events, the Red Wake's own tick (part 5), Gektor's errands | Grave-rot sown by red necromancers, the grey stillness on the Kusmeel coasts, pact-fever, the hollowing of bled springs | These are the owning realms' own on_actions |
| **Cursed sites** | Decisions and events at the sites themselves | A curse woken by digging a barrow, robbing a tomb, cutting a grove, taking a relic | The site is already a state with a flag, so the realm that owns it is already touched |
| **Transgressions** | The decision or event that commits the act | A divine scourge (part 7) | Harrying a people, desecrating a shrine, breaking an oath sworn before the gods, raising the dead in a land of the twelve |
| **Spells gone wrong** | The Scarred Ground reward of the spells (`docs/specs/03_gameplay/08_institutions.md` §10) | A chance that a scar becomes a curse on its state in strong lands | Ties the spell circles to magic by land (part 2) |
| **The miniboss's own story** | The lair's thresholds and the arrival events | A named one rising from a common lair. A renegade mage arriving at court. A pirate king's fleet | Part 3 |

## 5. The values every peril shares

Each peril has one living value on its state, from 0 to 100, with four tiers. The tier is what the player sees and what the modifiers read. The value is what the tick moves.

| Peril | Value (working name) | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
| --- | --- | --- | --- | --- | --- |
| Lair | `zin_peril_menace` | Stirring (25) | Bold (50) | Roaming (75) | Waking (100) |
| Affliction | `zin_ill_severity` | Rumour (1 to 24) | Outbreak (25) | Pestilence (50) | Ruin (75) |
| Curse | `zin_curse_depth` | Shadow (1 to 24) | Blight (25) | Grip (50) | Doom (75) |

Every value moves by factors, never by a fixed step. The common factors are:

- **The land's channelling** (part 2): magic-born perils grow faster in strong lands and slower in thin ones. Ordinary disease does not care.
- **Hands on the ground**: divisions in the state, wardens and healers in them, and a garrison's size against the peril's strength.
- **Neglect**: a peril the owner has not answered for a long time grows faster.
- **War and hunger**: a realm at war, short of supply, or in famine feeds every peril.
- **Faith and law**: the realm's faith, its healers and shrines, and its law toward the peoples of the state (the Peoples of the Realm laws) change how a community helps or hides a peril.
- **The dark powers**: the world meter `zin_gathering_dark` raises the growth of dark perils, and the Dominion's strength raises the growth of necromantic ones near the Ember Lands.

All tuning lives in `common/script_constants/zin_perils.txt` (working name). No value in the parts of this pack is a hardcoded number in script. The numbers in the tables are the tuning anchors the coding agent starts from.

## 6. What the player sees

- **The map.** Every lair, affliction and curse is a state modifier with its own icon and a tooltip that shows the tier, the visible causes and the next threshold. Lairs and curses that the owner can act on carry targeted state decisions with map icons (`on_map_mode = map_and_decisions_view` [docs], `hoi4_wiki/decision_modding.md` 763 to 822). A neighbour that has been asked for help sees the same icons on the states it was invited into.
- **The Perils of the Realm.** A decision category, visible only to a touched realm, holding the realm-wide answers (quarantine, a call for hunters, a pilgrimage, a reward offered for a head). It carries a scripted window, the **Perils ledger** (part 8), so it takes no category picture.
- **Reports.** Reports come from witnesses: a reeve, a ranger, a ship's master, a temple physician, a widow at the gate. They describe what was seen and lost. They never call themselves warnings and never name the creature's true nature where the bestiary's public text does not allow it.
- **The Chronicle.** Every slain unique miniboss, every great plague and every lifted ancient curse writes an entry into the Chronicle's record of the age through the Chronicle's own data (part 8).

## 7. How perils touch the rest of Aoaz

| System | Link |
| --- | --- |
| **Magic by land** (part 2) | Sets how fast magic-born perils grow, how strong minibosses are, how long curses hold and how well healers' and wardens' crafts work. |
| **Peoples of the Realm** (`docs/plans/peoples_of_the_realm/addendum_01.md`) | Hosted beings are perils when their disposition is Leave Be or Dread and their accord is low. A broken pact brings a curse. A harried community fuels the divine scourge and hides witches. Refugee waves carry fever. Gifts of a folk change cures (the Lore and Ways families). |
| **The spells** (institutions §10) | Lifting the Curse ends curses and scars. The Lantern Ward and Hallowed Ground weaken lairs and dark plagues. Scarred Ground can become a curse in strong lands. |
| **Healers and wardens** | The Field Healers and Wardens battalions, the Valley Wardens, the elves' Wanderer missions (Healers and Loremasters), the Mirror Vigil, sun-craft and temple rites are the cures and the wards. |
| **Volgan and the Red Wake** | Red necromancers are minibosses and the sowers of grave-rot. Plague deaths near the Ember Lands feed the Dominion's grave hosts. |
| **Umbravel and Zol** | The grey stillness on the Kusmeel coasts, the Beasts of Umbravel and the wandering dead are perils that iron cannot end. Only wards hold them back, and potent magic stays the list in the six rules. |
| **Afrit and the Worshipdom** | The Deliverer's healers come where plague is, and his blessings are real: a Deliverer realm can call on them, and the hidden layer of what that buys stays behind `zin_afrit_revealed`. |
| **The faiths** | Every scourge is read through the realm's faith. Shrines, festivals and pilgrimages are cures and penances. |
| **War and the warfare spec** | Slayers' traits, relics carried by commanders, unique divisions, the hunt missions' equipment and manpower costs, camp fever in long sieges. |
| **The Chronicle and loading screens** | Entries for slain minibosses and great plagues, and scenes for the loading-screen session (part 8). |
| **Achievements** | Part 8. |

## 8. The tone

Perils are told with dread and plain detail, never with comedy. The bestiary's rule holds: belief needs a believer, so a report says what the herders say a creature is, and the truth stays with the writers. A plague is told through those who nurse it and those who flee it, without counting the dead in a ledger voice. A divine scourge is told through the priests who name its cause and the ruler who must answer them, and the text never settles whether the gods sent it. Grim irony is allowed where a ruler's choice condemns him: the town council that sold the graveyard, the lord who blamed the fever on the miller's foreign wife. Minor perils with no death in them, a gnome's bad luck or a pedlar robbed by his own customers, may be wry. Nothing is goofy.

# Peoples of the Realm: design addendum 01

Disposition: **accepted by the lead under K93** (5 November 2026; the owner gave full creative freedom), to be promoted to `docs/specs/04_mechanics/peoples_of_the_realm.md` when implementation starts. Lead decisions on the open questions: the hosted-kind split of section 2 stands; Bind is limited to binders (Gektor's realm, the lava rite for devils, cultures whose magic attitude permits it); breakaway countries are playable. Seeding depends on the map rebuild's state ids (map step M7); everything else can be built before.

Every realm rules more than its own folk. The crown answers three questions: what law it keeps toward each people, what it owes or demands of each kind of creature, and what happens when a whole people crosses its border. Three slow values (temper, bond, gift), six laws, six dispositions and a handful of well-timed events; not a population simulation.

## Gaps found in the repository (to fix with the build)

1. State culture data is computed and tested but never written to the game (`zin_state_culture`, `zin_state_culture2`, `zin_state_faith`).
2. The bestiary's habitat state flags `zin_hab_<id>` are not in the game.
3. `zin_people_includes_<key>` checks minority flags only for peoples some realm holds as a minority at start; it must be generated for every people.
4. `docs/specs/.../03_peoples.md` is out of date against the roster (dwarves in reserve although four dwarf realms exist; Goldoroth's shares predate K79).
5. Owned states have no native resistance; the vanilla route is Raj's "foment independence" (`common/decisions/RAJ_GOE.txt`): add another country's core, then `force_enable_resistance` and `start_resistance`.
6. CLAUDE.md names a skill `hoi4-state-ledgers` that is not installed.

## Model

**Two classes of kind**, one registry `tools/content/data/realm_folk.json` with a number per kind:

- **Folk** (counted peoples with a population share): men, elves, Sunhot elves, dwarves, goblins, hobgoblins, orcs, ogres, small folk, gnomes, mycids, dwarf goblins, giants, trolls, yeti, the tree people; and the societies among K90/K91: owl-sages, moth-folk, antler-folk, tide-dwellers, reed-serpent folk, hermit-crab folk, cliff harpies, salamander folk, scorpion nomads, glass-born, plains riders, labyrinth folk, goat-legged wild folk, wolf-cursed clans, bog-witch covens, blood nobles.
- **Beings** (presences, read from the habitat flags): sand golems, krors, mukroms, wurgh packs, devils in lairs, forest trolls and Smash, the wandering dead of the Dead Lands; and from K90/K91: the spider brood, the lantern-bug hive, deep-moles, the many-headed serpent, winged lion-guardians, clay and iron golems, ash wraiths, stone-gaze matriarchs, sea-sirens (coastal states only), one-eyed forge giants, the fey court.

Each kind records its class, gift family, fold rule (`fold`; `accord`, bond capped at 60, for elves, Sunhot elves, giants, ents, the tree people, trolls; `never` for blood nobles, wolf-cursed and every being), default faith, habitat affinity, colour, kin realms, and `never_unit` (krors, sand golems, sea serpents, coralluses, tzikor, mukroms, angels, the wandering dead).

**Hosted split (K92):** hosted only: spider brood, lantern-bug hive, deep-moles, many-headed serpent, lion-guardians, golems, ash wraiths, stone-gaze matriarchs, sea-sirens, blood nobles, wolf-cursed clans, bog-witch covens. Own realm and hosted diaspora: harpies, goat-legged folk, forge giants, owl-sages, moth-folk, antler-folk, tide-dwellers, plains riders. Dragons, angels and the Damned Spirits stay out.

**Per state:** at most two community slots, A and B, each with state variables `zin_folk_kind_*`, `zin_folk_share_*` (percent of the state's living), `zin_folk_temper_*` (grievance 0 to 100), `zin_folk_bond_*` (integration 0 to 100), `zin_folk_faith_*`, `zin_folk_gift_*` (skill retained 0 to 100), and the state flag `zin_folk_hosts`. The owner's folk is the remainder.

**Per realm:** `zin_folk_law^k` per folk kind; per being kind `zin_folk_disp^k` and `zin_folk_accord^k` (-100 to 100); display aggregates `zin_folk_rshare^k`, `zin_folk_rtemper^k`, `zin_folk_rbond^k`; arrays `zin_folk_kinds` (largest first) and `zin_folk_states` (decision targets); flag `zin_folk_hosts`; and the global array `global.zin_folk_states` for the map mode. Look-up in state scope: copy the kind to a temporary variable, then `owner = { zin_folk_law^k }` (confirm with `hoi4.script_validate`).

**Seeding** (politics step, deterministic, seeded):

1. Roster `peoples` shares other than the ruling people are spread over the realm's states by habitat affinity times population (dwarves to mountains, goblins to hills and caves, men to towns and lowlands, elves to forests, mycids to the Mushroom Forest, small folk to farm hills), highest weight first, capped at 85% per state, so communities cluster.
2. The culture layer's `mixed` and `enclave` rules add a slot when the minority culture's people differs from the owner's.
3. Habitat flags from the geography features mark beings (bestiary 3.1, 3.2).
4. About 1 state in 150 gets a hidden community (`zin_folk_hidden`): blood nobles in an old city house, wolf-cursed in a march forest, deep-moles under a mining town, a lantern-bug hive under a capital; only discovery reveals it.
5. Hard rules: nothing on the black islands (`zin_is_site_ocean_of_zol_island`) or the impassable inner Ashen Waste; canon shares stand (Kilinti men 97%, Hirolon men 92%, Sunhot realms about 70% men, Puvulan's living men 45%, orcs 30%, ogres 15%, goblins 10%, Umbravel's living fishers 100% men).

**The pulse:** realm life's existing monthly pass (four weekly batches, allowed by K34) gains one line, `if = { limit = { has_country_flag = zin_folk_hosts } zin_folk_pulse = yes }`. No new daily, weekly or monthly hook. The pulse walks owned flagged states, drifts temper and bond, applies share flow, re-applies tier modifiers only on a tier change, rebuilds the aggregates and arrays, recomputes gifts and minority flags, and lets AI realms review laws every 180 days. Engine hooks: `on_startup` (seeding), `on_annex`, `on_peaceconference_ended` (owner reconciliation; the pulse also compares `zin_folk_owner`), `on_capitulation` (war flight), `on_state_control_changed` (flagged states only: timed `zin_folk_wartorn`).

## Laws (per folk kind, realm-wide; a state charter can exempt one state)

Changing a law costs more the further it moves along the ladder Harrying, Road Out, One Tongue, Quarters, Charter, Hearth, and locks it for 365 days. All numbers are proposals for `common/script_constants/zin_folk.txt`; monthly rates move toward a target.

| Law | Temper / month | Bond / month | Share | Gives | Costs |
| --- | --- | --- | --- | --- | --- |
| Hearth (integration) | -2 | +3 (x1.5 shared faith, x1.5 kin culture) | stable | full gift, full levies | authority -5% per large community; calm -3% under Warlordship or Conquering Host; kin opinion +15 |
| Charter (tolerance and autonomy) | -3 | +1, cap 60 | stable | full gift, contract companies, calm +2% | levies -30%, workshops -10% in their states |
| Quarters (segregation) | +1, below 70 | frozen | stable | 60% of gift; intel to enemies -30% | +2 temper a month without a host in the state; kin opinion -10 |
| One Tongue (forced assimilation) | +3 | +5 | stable | folds fast; faith turns at bond 50 | gift decays 2% a month for good; calm -5%; kin opinion -30 |
| Road Out (expulsion) | +5 for those left | none | -25% a month | slot freed; authority +10 per large community for welcoming stances | levies and workshops lost; refugees; kin opinion -50 |
| Harrying (persecution) | +8 | none | -10% a month | will to war +5% (Dominion, Shadow) | the kin realm gets a war goal; calm -10% under Light; the Gathering Dark +1 a year per large harried community |

## Dispositions (per being kind)

| Disposition | Accord / month | Gives | Costs or risks |
| --- | --- | --- | --- |
| Leave Be (default) | toward 0 | nothing | bestiary encounters at full rate |
| Tribute | +3 | no raids; kind-specific services | a yearly levy (Grain, Gold, Horses); authority |
| Pact | +5; a break drops to -100 | service units (bestiary units only) or state effects (harpy eyries: air detection; spider silk: Folk Wares; lion-guardians: fort defence in their pass state) | a standing price; a broken pact brings a curse |
| Dread | -2 | beings withdraw; habitat penalty halved | a division in the state; some strike back |
| Hunt | none | the habitat flag gone for good, a trophy | Army Valour, equipment, losses; impossible for immortal or untouchable kinds |
| Bind | holds | the being serves | Essence; binders only (Gektor's realm, the lava rite, permitting cultures); bindings can break |

Canon limits: the wandering dead of the Dead Lands allow only Leave Be or Wards (a Dread variant; iron cannot end them); sand golems cannot be hunted; the Nether's pacts are paid in life, never a soul.

## What a people brings

**Gift families** (sum of share band 1, 2 or 3, times the law multiplier: Hearth and Charter 1, Quarters 0.6, One Tongue the decaying gift, others 0, times gift retained) feed one country dynamic modifier `zin_folk_gifts`:

| Family | Kinds | Modifier (cap) |
| --- | --- | --- |
| Forge | dwarves, forge giants, salamander folk | factory efficiency gain +4% per point (+20%) |
| Lore | elves, owl-sages, glass-born | research +3% per point (+15%) |
| Delve | goblins, dwarf goblins, deep-moles | resources +5% per point (+25%) |
| Muster | orcs, ogres, men under non-human rulers | levies +4% per point (+20%) |
| Harvest | small folk, mycids, gnomes | Folk Wares -2% per point (-10%) |
| Ways | yeti, scorpion nomads, reed-serpent folk, plains riders | attrition -4% per point (-20%), supply consumption |
| Watch | harpies, moth-folk, antler-folk | intel to others -8% per point (-40%), operative detection |
| Trade | dwarf goblins, tide-dwellers, hermit-crab folk | trade opinion, Folk Wares |

A community folded under Hearth leaves `zin_folk_heritage_<kind>` and half its gift for good; under One Tongue the heritage is lost.

**Companies:** up to three minority flags `zin_people_minor_<key>` (the existing cap) for the largest eligible kinds (a community of 15% or more under Hearth or Charter, or a pact); lost on expulsion or temper 75. They unlock the people's own units through the people technologies' `allow`. The state decision Muster the Kin Companies moves manpower from the state to the country; temper rises under Charter, not under Hearth.

## Drift and consequences

**Temper** closes a third of the gap to its target each month: a grievance floor plus the law's shift. The floor adds: faith differs +10; culture not kin +10; Great Folk ruled by Common Folk +10; conquered in the last 10 years +15; a hostile kin realm on the border +10; realm calm below 40% +10; surrender above 0.2 +10; timed beast, famine or war-torn flags +5. Sunhot communities are passive: temper never above 49, and no levies to outsiders.

**Tiers** (static state dynamic modifiers `zin_folk_unrest_<tier>_<band>`, three tiers times three share bands, so tooltips show values): Uneasy 25 to 49 (levies -20%, building speed -15%); Defiant 50 to 74 (levies -40%, workshops -20%, supplies -20%, intel to enemies +50%); Risen, timed from the rising event (workshops -50%, levies -75%; the controller's attrition +10%, supplies -40%, speed -15%).

**Rising** at temper 75 or more, `mtth:zin_folk_rising` (base 12 months, 3 at temper 95; x0.5 with a division in the state, x2 for a large share; never where vanilla resistance is active, which `zin_realm.31` owns): grant a charter (temper -30); send the host (a division in or beside the state, Army Valour; temper -20, share -10%); or let it burn (Risen for 180 days, then the revolt path).

**Revolt path:** (1) a bordering kin realm gets a core, `force_enable_resistance` and `start_resistance` (the Raj precedent), a claim and a war goal; (2) a folk community holding 50% or more of two or more connected states breaks away with `start_civil_war` and `states_filter` on `zin_folk_risen`, its people and culture set with `zin_culture_set`, at most 8 breakaways (`global.zin_folk_breakaways`, counted against the 75 run-time tags), playable; (3) otherwise it scatters: share -30%, part of it refugees.

**Folding:** bond 100 clears the slot; for accord kinds, bond 60 is accord and caps temper at 25 for good.

**Refugees** move as discrete waves (Road Out, Harrying, scattering, capitulation, Velkhar's march, Zol's rising): first a bordering kin realm, then the neighbour with the mildest law toward the kind, else lost; state-scope `add_manpower` negative at the source and positive at the destination; the receiver gets Exiles at the Gate, a slot at temper 30 and `zin_folk_exiles`. Quiet road: a community under a mild law with temper 60 or more for 12 months loses 2% a quarter to a milder kin realm.

**War and conquest:** communities stay with a new owner under its default law; the old owner's folk becomes a slot (merging into the same kind or replacing the smallest); the conqueror's own people come home (slot cleared, bond +20). Settle the March moves the realm's own folk into a state (costs levies and calm, shrinks the communities there).

**Faith:** a different faith feeds the floor; pact-rite communities under the Deliverer's faith and any living community under the grave cult clash harder (+5). During a festival (K30) a mixed state can fire Two Altars in One Town.

## Story threads

- **The Deliverer:** a realm that harries or expels while the Worshipdom has 2 or more footholds there gives the hub a chance at a foothold (Lamps in the Windows). Under Hearth or One Tongue in a Deliverer realm, communities convert toward that faith; after `zin_afrit_revealed` they face After the Lamps, and if the Worshipdom is at war with their owner their states turn Defiant unless under Quarters. Pre-reveal text uses the two-face labels; the secret check covers the new localisation.
- **Velkhar's dead:** the living of Puvulan are the Quick; Velkhar's law is the Living Tithe (harried living raise `zin_dominion_strength`); his orc, ogre and goblin communities take a Bond of Ash (a sworn Charter that fills Muster); harried orc and troll communities in realms of men may answer his envoys and go south; with `zin_velkhar_marches` the Flight from the South sends waves north.
- **Zol and the black islands:** Umbravel's living fishers flee to the Kusmeel coast when `zin_zol_rising` is set (The Fishers Will Not Go Back); nothing can be settled or expelled onto the black islands; an expulsion whose only road is that sea fires a one-time event (a boat lands, nobody returns) and closes the route for every realm.
- **The Oath of Parim:** the crown's Writ of the Hearth bans Road Out and Harrying in all 26 chartered dominions (obeying: `zin_concord_loyalty` +5 a year; breaking: -20, A Dominion Breaks the Writ); the Golden Court sells a Golden Exemption (corruption +5, gold); after `zin_einar_crowned` the Writ is free to renew and every community in Aenor gains bond +10.
- **The Elven Refusal:** expelling or harrying elves sets `zin_folk_long_grudge` (every elven realm at -40 opinion for 100 years); the achievement The Grudge Unmade undoes it.

## Interface

A decision category, Peoples of the Realm (no picture), visible with `zin_folk_hosts`, a hosted being or a found hidden community, with a scripted GUI attached (the vanilla pattern). Two tabs: **Folk** (up to three rows: emblem, realm share and states, Temper meter marked at 25, 50, 75, Bond pips with a fold or accord seal, the law plaque; a selected row opens Milder and Harsher buttons with full cost and lock tooltips) and **Beings** (accord bar and disposition grid, only legal moves enabled). State actions are targeted decisions on `zin_folk_states` with `target_root_trigger = { has_country_flag = zin_folk_hosts }`: Muster the Kin Companies, Grant a Charter, Raise the Quarter Walls, Settle the March, Search the Old Galleries, Tribute or Pact, Dread, Hunt or Bind against a being. Costs never rest on authority alone. The state view shows the tier, law and a presence modifier `zin_folk_presence_<kind>`. A state map mode `zin_folk_map_mode` from `global.zin_folk_states` colours states by their largest community and pulses the player's Defiant states (state-type scripted map modes are unverified in vanilla: check in the Linux run). Build by `hoi4-scripted-gui` with a reference image, renders after each tranche and matched final scenarios.

## AI

Scores in `common/mtth/zin_folk.txt` (`zin_folk_law_score_<law>`, `zin_folk_disp_score_<disp>`); the AI changes a law only if the best beats the current by x1.25 after the 365-day lock (hysteresis).

| Stance group | Usual law | Harsher when | Never |
| --- | --- | --- | --- |
| Light (council, kinship, wardens, sanctuary) | Hearth; Charter for accord kinds | Quarters for an orc or goblin community at war with its kin | Road Out, Harrying |
| Dominion (crown, court) | One Tongue for conquered Common Folk; Charter where the gift is high | Quarters at temper 70+ with a free host | Harrying, unless at war with that kind's kin |
| Dominion (warlord, conquering host) | One Tongue or Quarters | Road Out for kinds whose kin is an enemy | |
| Shadow (dread, grave) | Living Tithe; Bond of Ash for monster folk | | |
| Shadow (worship, after the reveal) | Hearth, as the Houses' charity | | |
| Wild (clans, freeholds) | Charter | | |
| Wild (seclusion) | Road Out for outsiders | | |
| Wild (tribes) | Charter for kin-adjacent kinds | Harrying of weaker kinds in raids | |

Milder at temper 75+, calm below 40%, or losing a war (not Shadow); above 40% share no Road Out or One Tongue. Dispositions: Tribute when accord is negative and affordable; Pact when the service fits the war plan; Hunt only at peace with free divisions and never an untouchable kind; Bind only by binders. Audit through `hoi4_ai_probability_auditor` (baseline, sweeps, compare) with scenarios: S1 Aenor at peace with 5% elves (Charter > Hearth > Quarters, Harrying 0); S2 Puvulan before the march (Living Tithe, Bond of Ash for orcs); S3 Coldor after taking an Isengard state (One Tongue); S4 Kilinti with 97% men (Charter, never Road Out); S5 a goblin warren at war with a dwarf-goblin state (Quarters and Harrying within 30 to 70%); S6 a Light council at temper 80 (milder in one review). At 4A 1755 at most 5% of AI realm-kind pairs choose Road Out.

## Events (namespace `zin_folk`; at most one per realm per 60 days and per state per 365 days)

The New Subjects; Exiles at the Gate; The Hill Doors Close; A Rising in the Quarters; Kin Across the River; The Last of the Old Speech; A Wedding Between Peoples; The Forge-Masters' Price; The Elder Will Not Kneel; Lamps in the Windows; After the Lamps; The Quick and the Dead; The Flight from the South; The Fishers Will Not Go Back; The Writ of the Hearth; A Dominion Breaks the Writ; What the Shepherds Found; The Bargain at the Cave Mouth; The Pact Remembers; Two Altars in One Town. Tone K33: severe for expulsion and harrying (official euphemism, self-damning irony, no comedy), wry for small bargains; show through witnesses; never name Afrit before the reveal; keep the bestiary's knowledge layers; no real-world creature names (K91).

## Achievements

Every Hearth Lit; The Grudge Unmade; Quick Among the Dead; Under the Writ; Three Pacts Kept (hidden).

## Implementation

New `tools/content/modules/realm_folk.mjs` and `tools/content/data/realm_folk.json`, writing script constants, scripted triggers and effects, the AI scores, dynamic modifiers (9 unrest tiers, laws by bands, `zin_folk_gifts`, presence), the decision category and decisions, the scripted GUI and its `.gui`, the map mode, on_actions, events, localisation and gfx. Changes: `peoples.mjs` (every folk kind a people key; `zin_people_includes_<key>` for every key), `realm_life.mjs` (the pulse line), the politics step (seeding with the state culture variables and habitat flags), the Aenor, Afrit, Velkhar and Zol modules (the story hooks). Docs: the spec, `03_peoples.md`, `07_demography_and_settlement.md`, the bestiary consumers, `docs/zin_dynamic_effects.md`. Tests in `tools/content/realm_folk.test.mjs` (deterministic seeding summing to roster shares within 1%; at most two slots; nothing on the black islands or the inner waste; no units for `never_unit` kinds; localisation for every law and disposition by kind; secret and banned-word scans; `assertModifiers`; constants defined; at most 6 actions per GUI phase; map mode on `targets`; no `every_state` or `every_country`; the breakaway cap in the tag budget). Linux run: Kilinti's men's slot at start; a console expulsion moves manpower between two states; the map mode renders; a rising and a kin core with resistance follow the Raj path. Assets through `hoi4-imagegen` (luna, shapes of their own family, K82): a GUI reference image, the category icon, 12 law and disposition icons, tier icons, kind emblems, 12 event pictures, map-mode buttons, 5 achievement icons.

## Performance and scope

About 2,700 state flag checks a month spread over four weekly batches, full slot logic on roughly 400 to 700 flagged states; nothing daily; no new whole-world hook; decisions target per-realm arrays; the map mode reads a global array; waves discrete, events rate-limited, breakaways capped at 8; under 10,000 variables; no `while_loop_effect` over states. Left out on purpose: per-province population, births and deaths; more than two communities per state; culture conversion beyond the people axis; a separate religion law; sea creatures acting on fleets; units for `never_unit` kinds; minority focus trees (trees only read `zin_folk_*` triggers); dragons, angels and the Damned Spirits; any spectacle of massacre.

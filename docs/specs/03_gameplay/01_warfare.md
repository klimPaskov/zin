# Aoaz warfare

**Status:** Ready. Reviewed 19 October 2026 against CONVENTIONS "Status"; integrated 19 October 2026. **Priority:** 3. **Phase:** 3. This spec is **stage 2 of the vanilla removal** ([06_vanilla_removal_and_zero_errors.md](../00_foundation/06_vanilla_removal_and_zero_errors.md) §5): §15 names every vanilla folder the stage replaces and how it clears category B14.

## Purpose

ZIN still fights with vanilla rifles, tanks, battleships and aircraft. This spec replaces all of it with the warfare of Aoaz in the Fourth Age: hosts of men, elves, orcs, the dead and the great kin; siege engines and walls; galleys and warships; a small sky of dragons (griffins only under a game rule). It also defines the special units the story needs (Zol's deathless dead, the bearer of Glo, Volgan's own presence, dragons), the Great Wall forts, the technology tree with Fourth Age years, doctrines per people, AI templates, the 3D unit pipeline, and the migration from vanilla.

The combat engine stays HOI4's. Every Aoaz unit is built from HOI4 sub-units, equipment, technologies and doctrines, so the AI, the division designer and the production screen keep working.

## Lore basis

### Established (fixed)

| Fact | Source |
| --- | --- |
| Start: the Golden King reigns, Einar has not appeared, Afrit is unrevealed, Aoaz seems at peace. | Owner, 18 Oct 2026 |
| The Second Age made real progress in warfare and military technology, medicine and farming; the Fourth Age rebuilt on it. | *Second Age Progress and Recovery*, *The Fourth Age of Aoaz* |
| The Golden King built a strong army (and misgoverns the realm). | *Middle Lands and Aenor* |
| Dominions with military identities: Selen's rangers, Kilinti's ents and forest peoples, Hirolon's giants, the riders of Hunhun. | *Middle Lands and Aenor* |
| Peoples of men include Dondor Brutes, Noris camel warriors, Gunwyn clans, Girdon wardens, Buldor companies, Aenor Isle houses, Goodin Sunfolk. Other peoples: elves (Magical Forest, Sunhot, Gala, God Forest Keepers), giants (Hirolon, Titanos ice giants), ents, yeti, orcs, goblins, trolls, ogres, grave hosts, undead, demons (Shachihata, Netherborn, Afrit's demons). Dwarves exist; their homeland is not designated. | *Peoples of Aoaz* |
| Sunhot elves are over three metres tall, among the strongest and most peaceful peoples. | *Peoples of Aoaz* |
| Volgan's realm has the largest dark army: grave hosts, Netherborn demons, orcs, ogres, monster clans, necromantic orders. His authority does not extend to independent Dark Lands factions. | *Volgans Ember Lands*, *Kingdoms Factions and Conflicts* |
| Demons are a minority of Volgan's army but its trusted core, his guard, captains and elite; orcs, goblins, trolls and other dark beings are most of its manpower, and the raised dead are a lesser part. His realms' start armies, recruitable templates and AI templates follow that mix, and so do those of the realms sworn to him. | Owner decision K112, 9 November 2026 (*Volgan*) |
| The Ember Lands are hot, storm-girt and hard to reach by sea. | *Volgans Ember Lands* |
| Zol's dead are sustained by the Old God's own magic. Ordinary weapons may break their shapes but cannot end them. Only potent magic, such as Glo and Horos's sword, destroys them. | *Zol*, *The Fourth Age of Aoaz*, *War of the Last Crowns* |
| The dead of the Ember Lands and the dead of Umbravel have no settled taxonomy or relationship. | *Dead Lands*, *Volgans Ember Lands* |
| Elzon's animated corpses faded and needed continuing magic that was hard to replenish outside the Ember Lands. | *Elzons Order*, *The Third Age of Aoaz* |
| Dragons come chiefly from Dragon Mountain and do not form a country. Elven powers can command them; Afrit can, through corruption. | *Peoples of Aoaz* |
| Einar returns on a dragon; with Glo and Horos's blue sword he destroys Zol's dead; Zol later crushes the sword; a shard still wounds Kusven's coming forth. | *Fourth Age Canon Register*, *Castle Yeldenne and Glo* |
| Volgan's manifested body is destroyed; whether his spirit survives is open. | *Canon Policy* |
| Western fleets cross the much wider central sea and take the capital. | *War of the Last Crowns*, *Middle Lands and Aenor* |
| The Great Wall of Aenor separates the Middle Lands from the Magical Lands. | *Fourth Age Chronology* (geography established) |
| Luisa of Selen is a ranger and archer. | *Luisa of Selen* |

### Proposed elsewhere in the vault (used, still proposals)

The Great Wall's origin in Elzon's Pale March; Mirolon fortifying its passes (c. 4A 1650); black ships among the islands of the Kusmeel (4A 1744); the charts of the isles of the Pupor Ocean (4A 702); the Lantern Chain's wardens; Lerendor's fleets guarding the strait; the Worshipdom holding almost no army.

### Proposed by this spec

Every unit name, equipment name, technology name and year, doctrine, stat, ship and beast design, the piercing rule for the deathless, griffins as an optional beast of war, "grave-host strain", "great being" companies, and all identifiers below. Nobody holds gunpowder weapons at the start (owner decision K222, answer 24, superseding K19): black powder is a late, costly discovery of the last years of the age (section 11.8); until then crossbows and torsion engines are the most advanced missile weapons. Only dragons fly by default (owner short list 13, proposal in use).

### Decisions applied

[INTEGRATION_DECISIONS.md](../INTEGRATION_DECISIONS.md): V2 (Timber feeds hulls, Horses mounted equipment, Essence magical equipment), S4 (Zol's armies are numbered hosts, not named commanders), S6 (dragons use the air layer), N1 (`zin_horos_sword_broken`), R3 (a mechanic's own realm keeps that mechanic's start forces: Zol and Yeldenne start with no divisions), R1 (rules sit in `RULE_GROUP_ZIN`; `zin_rule_skies` defaults to `dragons_only`), E6 (doctrines cost experience), F3 (no sub-unit id equals a tree's focus or spirit id), A9 (unit sounds are synthesised by the builder).

### Open (this spec never closes them)

Who administers Umbravel (Zol's armies are numbered hosts, S4); whether Volgan's spirit survives (Volgan's presence company is removed when his body is destroyed, nothing more); the relationship of Gala and Sunhot elves (separate unit families, no shared lineage text); what Glo bestows after the sword breaks (gameplay keeps a reduced effect, see open questions); the dwarves' homeland (no dwarven units at start); the taxonomy of the dead (Volgan's grave hosts and Zol's deathless are separate unit families with no claimed relation).

### Start constraints

- No great war at start. Every army stands inside its own territory.
- No unit, equipment, technology, doctrine or division name readable before `zin_afrit_revealed` contains "Afrit" or calls the Deliverer a demon. Afrit's bound demons exist only after the reveal.
- Einar's units do not exist at start. The bearer of Glo, Einar's host and Glo's Wave (Yeldenne spec) appear only after `zin_glo_with_einar`.
- Zol's deathless stand only inside the Dead Lands until `zin_zol_rising`. Wards against death cannot be researched before `zin_zol_rising`.
- No dragon is in any stockpile or air wing at start.

## Design

### 1. Principles

1. **One people, one army.** Each of the ten peoples (`men`, `elves`, `sun_elves`, `orcs`, `trolls`, `giants`, `ents`, `yeti`, `demons`, `the_dead`) fields its own battalions. A country recruits from its people's list plus the shared siege and support lists its people may use.
2. **Armour and piercing carry the lore.** Monsters are hard targets; the deathless are almost untouchable to ordinary arms; magic pierces.
3. **Scarcity, not caps.** Rare beings (dragons, Shachihata, great spirits, the bearer of Glo) use equipment that cannot be produced. Scripts grant it. Losing it loses the unit.
4. **No modern remnants.** No tanks, guns, planes, submarines, radar, rockets, nuclear weapons or motorised units remain loadable.
5. **The engine keeps its hooks.** Supply trucks, trains and convoys keep their engine archetype keys, re-themed as pack trains, wagon trains and merchant cogs.

### 2. Vanilla to Aoaz

| Vanilla concept | Aoaz concept | Notes |
| --- | --- | --- |
| Infantry | Foot hosts: levies, line infantry, archers, heavy infantry | Per people |
| Cavalry, motorised, mechanised | Cavalry, horse archers, knights, camel riders, raiders | No motor units |
| Tanks | Knights and heavy foot (men); the great kin (trolls, giants, ents, ogres, yeti, Shachihata) | Armour role |
| Artillery, rocket artillery | Catapults, trebuchets, giant hurlers | Siege |
| Anti-tank | Ballistae | Pierce monsters |
| Anti-air | Scorpions (bolt-throwers) | Only matters if the sky is on |
| Support companies | Scouts, sappers, healers, heralds, quartermasters, provosts, armourers, wardens, necromancers | Camp |
| Special forces | Rangers, hill companies, sea soldiers, temple wardens | Special forces cap |
| Aircraft | Dragon flights (close support) by grant; griffin riders (fighter) only under `zin_rule_skies = beasts` | S6; game rule |
| Destroyers, cruisers | War galleys | Screens |
| Battleships | Warships, great warships | Capitals |
| Submarines | Corsairs and black ships | Hidden raiders |
| Carriers | None | Removed |
| Convoys | Merchant cogs | Key `convoy` kept |
| Trains, railways | Wagon trains, the high roads | Keys kept |
| Supply trucks | Pack trains | Key `motorized_equipment` kept |
| Forts, coastal forts | Stone forts, sea forts | Building keys kept |
| Air bases | Eyries | Building key kept |
| Naval bases | Harbours | Building key kept |
| Radar, rocket sites, reactors | None | Disabled by the economy spec |

### 3. Equipment archetypes

All are proposed. Variants are `<archetype>_0` to `_6`. The late variants of owner decision K51 (25 October 2026), each unlocked by a sandbox technology of section 11, are arms `_6` (Crown-Iron Arms, 1786), bows `_5` (Iron-Bowed Crossbows, 1772), hand-guns `_4` and `_5` (Wheel-Lock and Firelock Hand-Guns, 1772 and 1788), armour `_5` (Proofed Plate, 1788), mounts `_4` (Crown Chargers, 1782), elven arms `_4` (Moon-Silver Arms, 1774), bombards `_5` (Field Culverins, 1780), the five kin gears `_3` (Kin-Lord gear, 1784), griffins `_3` (Barded Griffins, 1774) and pack trains `_3` (Crown Post Trains, 1782); no wagon train variant is added, because `train_equipment_2` is a vanilla key; their stats follow the archetype growth rule like every other variant. `type` is the HOI4 equipment type used by production and the AI.

| Archetype | Name | HOI4 type | Who can produce (`can_be_produced`) | Used by |
| --- | --- | --- | --- | --- |
| `zin_arms_equipment` | Arms (spear, sword, axe, shield) | `infantry` | every people except ents, yeti, the_dead, demons | Foot, cavalry, special forces of men, orcs, giants |
| `zin_bows_equipment` | Bows and crossbows | `infantry` | men, orcs | Archers, horse archers, rangers, goblins |
| `zin_armour_equipment` | Mail and plate | `support` | men, orcs, giants | Heavy infantry, knights, temple wardens |
| `zin_mounts_equipment` | War mounts (horses; camels as a variant line) | `support` | men, elves, orcs, the_dead | Cavalry and riders |
| `zin_elephant_equipment` | War elephants (`_0` War Elephants 1730, `_1` Towered Elephants 1758; owner decision K58) | `support` | the desert cultures (country flags `zin_culture_<culture>` of the way "Peoples of the Sand") | War elephants |
| `zin_elven_arms_equipment` | Elven arms and longbows | `infantry` | elves, sun_elves | All elven battalions |
| `zin_camp_equipment` | Camp gear (tools, tents, horns, healers' kits) | `support` | all | Support companies |
| `zin_ward_equipment` | Wards (lantern-glass, hallowed tokens, wardsong) | `support` | men (after `zin_tech_lantern_wards`), elves (after `zin_tech_wardsong`) | Warden and wardsinger companies |
| `zin_catapult_equipment` | Catapults | `artillery` | men, orcs, the_dead, giants | Catapult battalions and companies |
| `zin_trebuchet_equipment` | Trebuchets | `artillery` | men, the_dead | Trebuchet battalions |
| `zin_ballista_equipment` | Ballistae | `anti_tank` | men, elves, sun_elves, the_dead | Ballista companies |
| `zin_scorpion_equipment` | Scorpions | `anti_air` | men, elves, sun_elves | Scorpion companies |
| `zin_bombard_equipment` | Bombards (black powder, K222) | `artillery` | country flag `zin_gunpowder` | Bombard batteries and companies (11.8) |
| `zin_handgun_equipment` | Hand-guns (black powder, K222) | `infantry` | country flag `zin_gunpowder` | Hand-gunners (11.8) |
| `zin_troll_gear_equipment` | Troll gear (iron-bound clubs, hide plates) | `infantry` | trolls, Volgan (K112) | Troll brutes |
| `zin_giant_gear_equipment` | Giant gear (great weapons, slings) | `infantry` | giants | Giant hosts, hurlers |
| `zin_ent_grove_equipment` | Grove wardings (stone, sap, the moot's care) | `infantry` | ents | Ent groves |
| `zin_yeti_gear_equipment` | Yeti gear (bone and hide) | `infantry` | yeti | Yeti bands |
| `zin_ogre_gear_equipment` | Ogre gear | `infantry` | orcs, the_dead | Ogre brutes |
| `zin_grave_arms_equipment` | Grave arms | `infantry` | Volgan only | Grave hosts, grave riders, necromancers |
| `zin_nether_arms_equipment` | Nether arms | `infantry` | demons, Volgan | Netherborn, bound demons |
| `zin_deathless_equipment` | Deathless bonds | `infantry` | nobody (granted) | Zol's deathless |
| `zin_shachihata_equipment` | Shachihata | `infantry` | nobody (granted) | Shachihata |
| `zin_glo_blade_equipment` | The bearer of Glo | `support` | nobody (granted) | Glo bearer company |
| `zin_glo_blade_equipment_shard` | The bearer of Glo (the broken blade) | `support` | nobody (granted) | Glo bearer company after `zin_horos_sword_broken` (§6.2) |
| `zin_volgan_presence_equipment` | Volgan's presence | `support` | nobody (granted) | Volgan's presence company |
| `zin_great_spirit_equipment` | A great spirit | `support` | nobody (granted) | Great spirit company |
| `motorized_equipment` (kept key) | Pack trains | `motorized` | all | Supply hubs only; no unit needs it |
| `train_equipment` (kept key) | Wagon trains | `train` | all | High roads (railways) |
| `convoy` (kept key) | Merchant cogs | `convoy` | all with a harbour | Trade and transport |
| `zin_hull_galley` | Galley hull | `screen_ship` | all with a dockyard | War galleys |
| `zin_hull_warship` | Warship hull | `capital_ship` | all with a dockyard | Warships |
| `zin_hull_great_warship` | Great warship hull | `capital_ship` | all with a dockyard | Great warships |
| `zin_hull_raider` | Raider hull | `submarine` | all with a dockyard | Corsairs, black ships |
| `zin_griffin_equipment` | Griffins | `fighter` | men (rule `beasts` only) | Griffin riders |
| `zin_dragon_equipment` | Dragons | `cas` | nobody (granted) | Dragon flights |

Every equipment has `fuel_consumption = 0`. Resource costs use the economy spec's resources under their engine keys (V2):

| Equipment | Resources per unit (design targets) |
| --- | --- |
| Arms; troll, giant, yeti and ogre gear | Iron (`steel`) 1 |
| Bows | Timber (`aluminium`) 1 |
| Armour | Iron 2; knights' plate variants `_3`+ add Gold (`chromium`) 1 |
| Mounts | Horses (`rubber`) 1 |
| War elephants | Horses (`rubber`) 2 (the beasts' fodder and handlers) |
| Elven arms | Gold 1 ("rare stuff"), Timber 1 |
| Camp gear | none |
| Wards | Essence (`oil`) 1 |
| Grave arms, nether arms | Iron 1, Essence 1 |
| Catapults, trebuchets | Timber 1, Stone (`tungsten`) 1 |
| Bombards | Iron 2, Stone 1 |
| Hand-guns | Iron 1, Timber 1 |
| Ballistae, scorpions | Timber 1, Iron 1 |
| Pack trains | Horses 1 |
| Wagon trains, merchant cogs | Timber 1 |
| Galley hull | Timber 2 |
| Warship and raider hulls | Timber 2, Iron 1 |
| Great warship hull | Timber 3, Iron 1, Gold 1 (flagship fittings) |
| Griffins | none (manpower and production only) |
| Granted equipment ("nobody") | none |

Grain (`coal`) is never a cost. Equipment with "nobody" has `is_buildable = no` and `can_be_produced = { always = no }`.

**Vanilla slot map.** `infantry_equipment` becomes arms, bows, elven, kin, grave and nether arms; `support_equipment` becomes camp gear and wards; `artillery_equipment` becomes catapults and trebuchets; `anti_tank_equipment` becomes ballistae; `anti_air_equipment` becomes scorpions. Tank chassis, armoured cars, motorised, mechanised, amphibious, rocket, railway guns, helicopters, missiles, nuclear weapons, floating harbours and all airframes except two are removed.

### 4. Land units

Stats are targets for a battalion with the 1748 baseline variant (`_1`), equipment and sub-unit combined. The Role column gives the engine `group` (`infantry`, `mobile`, `armor`, `combat_support`, `support`) and the sub-unit categories without their `category_` prefix. Org = organisation, HP = strength, SA/HA = soft/hard attack, Def, Brk = breakthrough, Arm = armour, Prc = piercing, Spd = km/h, W = combat width, MP = manpower, Days = training. Reference: men line infantry equals vanilla 1936 infantry.

#### 4.1 Men

| Key | Name | Role (HOI4 group, categories) | Needs | Org | HP | SA | HA | Def | Brk | Arm | Prc | Spd | W | MP | Days |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `zin_men_levy` | Levy | infantry; militia, front_line, all_infantry | arms 80 | 40 | 20 | 4 | 0.5 | 16 | 1.5 | 0 | 2 | 4 | 2 | 1000 | 45 |
| `zin_men_infantry` | Line Infantry | infantry; front_line, light_infantry, all_infantry | arms 100 | 60 | 25 | 6 | 1 | 22 | 3 | 0 | 5 | 4 | 2 | 1000 | 90 |
| `zin_men_archers` | Archers | infantry; front_line, all_infantry, zin_archers | bows 100, arms 20 | 50 | 18 | 9 | 0.5 | 14 | 2 | 0 | 4 | 4 | 2 | 800 | 120 |
| `zin_men_heavy_infantry` | Heavy Infantry | infantry; front_line, all_infantry | arms 100, armour 60 | 55 | 28 | 7 | 2 | 28 | 6 | 8 | 8 | 3.5 | 2 | 1000 | 120 |
| `zin_men_handgunners` | Hand-Gunners (black powder, 11.8) | infantry; front_line, all_infantry | hand-guns 100, arms 20 | 45 | 18 | 10 | 1.5 | 13 | 2.5 | 0 | 9 | 4 | 2 | 800 | 120 |
| `zin_men_hill_companies` | Hill Companies | infantry; special_forces, mountaineers | arms 100 | 70 | 25 | 6 | 1 | 24 | 4 | 0 | 5 | 4 | 2 | 1000 | 150 |
| `zin_men_sea_soldiers` | Sea Soldiers | infantry; special_forces, marines | arms 100 | 70 | 25 | 6 | 1 | 22 | 4 | 0 | 5 | 4 | 2 | 1000 | 150 |
| `zin_men_rangers` | Rangers | infantry; special_forces, rangers, zin_archers | bows 60, arms 40 | 70 | 22 | 7 | 1 | 18 | 5 | 0 | 6 | 5 | 2 | 800 | 150 |
| `zin_men_cavalry` | Cavalry | mobile; cavalry, front_line | mounts 100, arms 60 | 70 | 25 | 6 | 1 | 14 | 5 | 0 | 5 | 9 | 2 | 800 | 120 |
| `zin_men_horse_archers` | Horse Archers | mobile; cavalry, zin_archers | mounts 100, bows 80 | 60 | 20 | 9 | 0.5 | 10 | 6 | 0 | 4 | 9 | 2 | 700 | 150 |
| `zin_men_knights` | Knights | armor; tanks, all_armor | mounts 60, armour 60, arms 40 | 50 | 22 | 9 | 4 | 10 | 18 | 12 | 10 | 8 | 2 | 500 | 180 |
| `zin_men_camel_riders` | Camel Riders | mobile; cavalry | mounts (camel line) 100, arms 60 | 70 | 25 | 6 | 1 | 14 | 5 | 0 | 5 | 8 | 2 | 800 | 120 |
| `zin_men_war_elephants` | War Elephants (the desert ways, K58) | armor; tanks, all_armor, front_line | elephants 24, arms 40 | 40 | 30 | 11 | 5 | 8 | 22 | 14 | 8 | 6 | 3 | 400 | 200 |
| `zin_men_temple_wardens` | Valley Wardens | infantry; special_forces | arms 80, armour 20 | 60 | 25 | 6 | 1 | 24 | 3 | 2 | 6 | 4 | 2 | 600 | 120 |

Terrain: rangers +20% attack in forest and hills; hill companies +25% attack and defence in hills and mountains; sea soldiers +40% amphibious attack; camel riders +20% attack in desert, -20% in forest; war elephants +15% attack in desert and +10% on plains, -30% in forest, marsh and mountain, -20% in towns (hardness 0.4; they borrow the infantry model until their own exists, decision P13) and marsh; knights -30% attack in forest, marsh, mountain, urban. Camel riders need `zin_tech_camel_corps` (East Lands and desert realms; Noris camel warriors). Valley wardens are the Worshipdom's only unit; their name never mentions the Deliverer's nature.

#### 4.2 Elves and Sunhot elves

| Key | Name | Role | Needs | Org | HP | SA | HA | Def | Brk | Arm | Prc | Spd | W | MP | Days |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `zin_elves_warden` | Elven Wardens | infantry; front_line, all_infantry | elven arms 100 | 75 | 25 | 8 | 2 | 28 | 5 | 2 | 10 | 5 | 2 | 700 | 160 |
| `zin_elves_archers` | Elven Archers | infantry; front_line, all_infantry, zin_archers | elven arms 100 | 60 | 18 | 11 | 1 | 16 | 3 | 0 | 6 | 5 | 2 | 600 | 160 |
| `zin_elves_riders` | Elven Riders | mobile; cavalry | mounts 80, elven arms 60 | 70 | 24 | 8 | 2 | 16 | 7 | 0 | 6 | 10 | 2 | 600 | 180 |
| `zin_elves_rangers` | Forest Rangers | infantry; special_forces, rangers | elven arms 100 | 75 | 22 | 9 | 1 | 20 | 5 | 0 | 8 | 5.5 | 2 | 600 | 180 |
| `zin_sun_elves_guard` | Sun Guard | infantry; front_line, all_infantry | elven arms 120 | 70 | 40 | 9 | 3 | 30 | 8 | 10 | 12 | 4.5 | 2 | 800 | 180 |
| `zin_sun_elves_bowmen` | Sun Bowmen | infantry; front_line, all_infantry, zin_archers | elven arms 100 | 65 | 30 | 12 | 1 | 18 | 4 | 2 | 6 | 4.5 | 2 | 700 | 180 |

Elven wardens and rangers +20% attack and defence in forest. Sunhot battalions are huge and few: high HP and armour, low recruitable population (people idea). Gala elves use the elven list; no text links Gala and Sunhot lineage.

#### 4.3 Orcs, goblins and ogres

| Key | Name | Role | Needs | Org | HP | SA | HA | Def | Brk | Arm | Prc | Spd | W | MP | Days |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `zin_orcs_warrior` | Orc Warband | infantry; front_line, all_infantry | arms 100 | 45 | 25 | 8 | 1.5 | 16 | 5 | 2 | 5 | 4.5 | 2 | 1000 | 60 |
| `zin_orcs_goblins` | Goblin Skirmishers | infantry; militia, all_infantry | bows 60 | 35 | 15 | 5 | 0.5 | 12 | 3 | 0 | 2 | 5 | 1 | 600 | 30 |
| `zin_orcs_raiders` | Orc Raiders | mobile; cavalry | mounts 100, arms 60 | 45 | 22 | 8 | 1 | 10 | 6 | 0 | 4 | 9 | 2 | 800 | 90 |
| `zin_ogres_brutes` | Ogre Brutes | armor; zin_monsters, all_armor | ogre gear 40 | 40 | 50 | 12 | 6 | 14 | 14 | 15 | 10 | 4 | 3 | 300 | 120 |
| `zin_abyss_folk` | Abyss-folk | armor; zin_monsters, all_armor | ogre gear 40 | 40 | 50 | 12 | 6 | 14 | 14 | 15 | 10 | 4 | 3 | 300 | 120 |

Orc mounts are unnamed until the owner decides (open question 2). Orc warbands +10% attack at night (`land_night_attack` through the people idea). Ogres are available to orc realms and to Volgan.

**The Abyss-folk** (proposed descriptive name; their own name is open in the vault) are Roka's rhinoceros-headed people of the Abyss. Only Volgan fields them, and only through the Volgan mechanic's *Abyss Host* (focus "Lords of the Deep", [Volgan](../04_mechanics/volgan_southern_dominion.md)); they are never in a recruitment list, so `allowed` limits the sub-unit to Volgan and the battalion is created only by that spawn. Their stats are the ogre brutes' until the art and lore give them their own (contract additions: "stats of `zin_ogres_brutes` until drawn"). Their text says nothing about Roka's fate.

#### 4.4 The great kin

| Key | Name | People | Role | Needs | Org | HP | SA | HA | Def | Brk | Arm | Prc | Spd | W | MP | Days |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `zin_trolls_brute` | Troll Brutes | trolls | armor; zin_monsters | troll gear 40 | 40 | 60 | 14 | 8 | 16 | 16 | 22 | 14 | 3.5 | 3 | 250 | 150 |
| `zin_giants_host` | Giant Host | giants | armor; zin_monsters | giant gear 40 | 50 | 70 | 14 | 10 | 24 | 14 | 20 | 18 | 4 | 4 | 200 | 180 |
| `zin_giants_hurlers` | Giant Hurlers | giants | combat_support; artillery, line_artillery, zin_siege | giant gear 30 | 30 | 30 | 30 | 5 | 6 | 2 | 10 | 12 | 4 | 3 | 150 | 180 |
| `zin_ents_grove` | Ent Grove | ents | armor; zin_monsters | grove wardings 40 | 60 | 90 | 10 | 12 | 40 | 8 | 30 | 20 | 2.5 | 4 | 150 | 240 |
| `zin_yeti_band` | Yeti Band | yeti | infantry; front_line, zin_monsters | yeti gear 60 | 55 | 40 | 10 | 3 | 20 | 10 | 6 | 6 | 5 | 3 | 300 | 120 |

Terrain: ents +40% defence and +20% attack in forest, -50% speed elsewhere; yeti +25% attack in snow-bound hills and mountains (terrain blocks) and no winter attrition (people idea); giants +30% attack against forts (`fort` block). Kilinti ("ents and forest peoples") and Hirolon also recruit men levies, archers and rangers. Troll Forest recruits goblin skirmishers beside its brutes (proposed).

#### 4.5 Demons

| Key | Name | Who | Role | Needs | Org | HP | SA | HA | Def | Brk | Arm | Prc | Spd | W | MP | Days |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `zin_demons_netherborn` | Netherborn | Demon, Dolon, Nezer, Volgan | infantry; front_line, all_infantry | nether arms 100 | 60 | 35 | 12 | 4 | 16 | 12 | 10 | 12 | 5 | 2 | 400 | 150 |
| `zin_demons_shachihata` | Shachihata | granted only | armor; zin_monsters, special_forces | Shachihata 1 | 40 | 150 | 30 | 20 | 20 | 30 | 40 | 40 | 4 | 6 | 50 | 365 |
| `zin_demons_bound` | Bound Demons | Afrit's country, only after `zin_afrit_revealed` | infantry; front_line, all_infantry | nether arms 100 | 60 | 35 | 12 | 4 | 16 | 12 | 10 | 12 | 5 | 2 | 300 | 120 |

Netherborn ignore heat attrition and suffer +50% winter attrition (people idea). Bound demons are a separate unit from the Netherborn because the vault does not say all demons share one origin. Their technology, unit and equipment text is hidden until the reveal; the Afrit mechanic grants their technology.

#### 4.6 The dead

| Key | Name | Who | Role | Needs | Org | HP | SA | HA | Def | Brk | Arm | Prc | Spd | W | MP | Days |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `zin_the_dead_revenant` | Grave Host | Volgan | infantry; front_line, all_infantry, zin_dead | grave arms 100 | 80 | 30 | 6 | 1 | 24 | 3 | 4 | 4 | 3.5 | 2 | 200 | 30 |
| `zin_dead_grave_riders` | Grave Riders | Volgan | mobile; cavalry, zin_dead | mounts 80, grave arms 60 | 70 | 28 | 7 | 1 | 14 | 6 | 4 | 5 | 8 | 2 | 200 | 60 |
| `zin_dead_necromancers` | Necromantic Order | Volgan | support; support_battalions | grave arms 10 | 60 | 5 | 2 | 0 | 3 | 1 | 0 | 8 | - | 0 | 50 | 120 |
| `zin_zol_deathless` | The Eshbein | Zol | infantry; front_line, all_infantry, zin_dead | deathless bonds 100 | 30 | 30 | 7 | 2 | 26 | 5 | 80 | 8 | 4 | 2 | 20 | 30 |
| `zin_zol_deathless_crews` | Black Ship Crews | Zol | infantry; marines, zin_dead | deathless bonds 100 | 30 | 25 | 7 | 2 | 22 | 5 | 80 | 8 | 4 | 2 | 20 | 30 |

- **Grave hosts** are cheap in manpower and slow. Necromantic orders add `casualty_trickleback` through the Grave Muster doctrine. **Grave-host strain (proposed):** monthly, Volgan's grave-host battalions standing outside the Ember Lands lose 2% strength (section 6.5). This extends the established fading of Elzon's corpses outside the Ember Lands; it says nothing about how Volgan's dead relate to Zol's.
- **The deathless** have very high armour and low organisation. Ordinary arms break their shapes (they lose organisation and retreat) but barely harm their strength. Zol refills them from his growing power, not from manpower (section 6.1).

#### 4.7 Siege

| Key | Name | Role | Needs | Org | HP | SA | HA | Def | Brk | Arm | Prc | Spd | W | MP | Days |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `zin_siege_catapult` | Catapults | combat_support; artillery, line_artillery, zin_siege | catapults 12 | 20 | 6 | 22 | 2 | 6 | 2 | 0 | 5 | 3.5 | 3 | 500 | 120 |
| `zin_siege_trebuchet` | Trebuchets | combat_support; artillery, line_artillery, zin_siege | trebuchets 8 | 15 | 6 | 36 | 4 | 4 | 2 | 0 | 8 | 2.5 | 4 | 600 | 150 |
| `zin_siege_bombard` | Bombard Battery (black powder, 11.8) | combat_support; artillery, line_artillery, zin_siege | bombards 6 | 15 | 6 | 30 | 6 | 4 | 3 | 0 | 14 | 2.5 | 3 | 500 | 150 |
| `zin_support_bombards` | Bombard Company (black powder, 11.8) | support; artillery, support_artillery, zin_siege | bombards 3 | 0 | 0.6 | 16 | 3 | 3 | 1 | 0 | 14 | 3 | 0 | 300 | 120 |
| `zin_support_catapults` | Catapult Company | support; artillery, support_artillery, zin_siege | catapults 6 | 0 | 0.6 | 12 | 1 | 4 | 1 | 0 | 5 | 3.5 | 0 | 300 | 120 |
| `zin_support_ballistae` | Ballista Company | support; anti_tank, zin_siege | ballistae 6 | 0 | 0.6 | 2 | 12 | 6 | 1 | 0 | 40 | 3.5 | 0 | 300 | 120 |
| `zin_support_scorpions` | Scorpion Company | support; anti_air, zin_siege | scorpions 6 | 0 | 0.6 | 1 | 1 | 4 | 0 | 0 | 5 | 3.5 | 0 | 300 | 120 |

Catapults get `fort = { attack = 0.4 }`, trebuchets `fort = { attack = 0.8 }`, bombard batteries `fort = { attack = 1.0 }`, bombard companies `fort = { attack = 0.3 }` (a bombard company and a catapult company share one support type), giant hurlers `fort = { attack = 0.5 }`. Scorpions have air attack 12. Scorpion companies exist only when the sky rule is not "none".

#### 4.8 Camp (support companies)

| Key | Name | Replaces | Needs | Effect target |
| --- | --- | --- | --- | --- |
| `zin_support_scouts` | Scouts | recon | camp gear 10, mounts 10 | recon 2; +10% forest and hills movement |
| `zin_support_sappers` | Sappers | engineer | camp gear 20 | breakthrough +0.5 multiplier; `fort = { attack = 0.25 }`; `river = { attack = 0.2 }` |
| `zin_support_healers` | Field Healers | field hospital | camp gear 20 | casualty trickleback 0.3; experience loss -30% |
| `zin_support_heralds` | Heralds and Beacons | signal | camp gear 10 | initiative +15% |
| `zin_support_quartermasters` | Quartermasters | logistics | camp gear 20 | supply use -15% |
| `zin_support_provosts` | Provosts | military police | camp gear 10 | suppression +; occupation garrisons |
| `zin_support_armourers` | Armourers | maintenance | camp gear 20 | reliability +; equipment capture |
| `zin_support_wardens` | Wardens | (new) | wards 20 | piercing 30 (`_1`) to 45 (`_3`); soft attack small |
| `zin_elves_wardsingers` | Wardsingers | (new) | wards 20 | piercing 50; org +5 for the division |

Ents, yeti and trolls may use scouts only. Orcs may not use healers or heralds. Volgan replaces healers with necromantic orders.

#### 4.9 Great beings (support companies of one)

| Key | Name | Equipment | Granted by | Effect target |
| --- | --- | --- | --- | --- |
| `zin_glo_bearer` | The Bearer of Glo | `zin_glo_blade_equipment` 1 | Einar's journey, on `zin_glo_with_einar`, to the country Einar serves | Piercing 300, SA 20, HA 20; division piercing then passes the deathless armour |
| `zin_volgan_presence` | Volgan Himself | `zin_volgan_presence_equipment` 1 | Volgan mechanic, on `zin_volgan_marches` | SA 60, HA 30, piercing 200; removed on `zin_volgan_body_destroyed` |
| `zin_great_spirit` | A Great Spirit | `zin_great_spirit_equipment` 1 each | Volgan mechanic (his "great spirits"), up to 3 | SA 15, piercing 60, org +10 |
| ~~`zin_zol_manifestation`~~ | retired | | | Zol never appears in person (Kusven's Host uses A Great Spirit): the company, its equipment and the template "The Presence" are retired (second error pass, 25 October 2026) |

A great being can only exist in a division that also has at least one line battalion. Each has `category_zin_great_beings` so doctrines and scripts can find it.

#### 4.9a Story templates

Mechanics create these division templates with the `division_template` effect when they first need them (never in `history/units`). Their battalions are this spec's sub-units; until stage 2 each owner uses vanilla `infantry` in the same counts, as its spec says.

| Template name | Created by | Composition (regiments; support) | Notes |
| --- | --- | --- | --- |
| "The Host of the Ice" (`zin_einar_host_template`) | `zin_war_grant_glo_bearer` (this spec) | 6 line battalions of the country's people, 2 archers; the bearer company, scouts | §6.2 |
| "White Company" (`zin_cold_white_company`) | [Cold Lands](../04_mechanics/cold_lands.md), `zin_cold_sail_white_companies` | 6 `zin_men_infantry`, 2 `zin_men_archers`, 1 `zin_men_cavalry`; scouts, healers, quartermasters | Coldor's three companies sailing to the living (proposed); they use men's arms, bows and mounts, so the 3,000 arms Coldor pays are `zin_arms_equipment` |
| "Host of the East" | [Afrit](../04_mechanics/afrit_hidden_council.md), `zin_afrit_raise_eastern_host` | 6 `zin_men_infantry`, 2 `zin_men_camel_riders` (`zin_men_cavalry` if the hub lacks `zin_tech_camel_corps`), 2 `zin_men_archers`; scouts, sappers | Raised for the hub after the flight east; the name says nothing of Afrit's nature. The hub gains `zin_tech_camel_corps` with the template |
| "Abyss Host" | Volgan mechanic | 6 `zin_abyss_folk` | See §4.3 |
| "Grave Host" | Volgan mechanic, `zin_volgan_spawn_grave_host` | 8 `zin_the_dead_revenant` | The AI template `zin_ai_volgan_grave_host` is its fuller form for AI recruitment |
| `zin_zol_deathless_host` | Zol mechanic | 10 `zin_zol_deathless` | Raised only at and after the rising |
| "Buldor Company" | [Economy](02_economy.md), Hire the Buldor Companies | 6 `zin_men_infantry`, 2 `zin_men_archers` | Aenor's hired swords, 365 days |
| `zin_west_crossing_host` | [Western Crossing](../04_mechanics/western_crossing.md), `zin_west.1` | as that spec sets, from this spec's men's sub-units | Created on every West Lands country |

Each owner names the template by the exact string in the first column; this spec's builder test checks that every sub-unit named here exists and that the composition is valid for the creating country's people (the Host of the East uses men's sub-units because the hub's people is men).

#### 4.10 Who recruits what

| People | Line battalions | Siege | Camp | Notes |
| --- | --- | --- | --- | --- |
| men | 4.1 | all | all | Camel riders by region; valley wardens Worshipdom only |
| elves | 4.2 elves | ballistae, scorpions, catapults | scouts, sappers, healers, heralds, wardsingers | Dragon flights by pact |
| sun_elves | 4.2 Sunhot | ballistae, scorpions | scouts, healers, heralds | |
| orcs | 4.3 | catapults | scouts, sappers, provosts, armourers | Goldoroth, a realm of men whose orc clans are its host (K79): warriors, goblins, raiders and ogre brutes |
| trolls | troll brutes, goblin skirmishers | none | scouts | |
| giants | 4.4 giants, plus men levy, infantry, archers | hurlers, catapults | all | Hirolon, Titanos |
| ents | ent groves, plus men levy, archers, rangers | none | scouts, healers | Kilinti |
| yeti | yeti bands | none | scouts | |
| demons | Netherborn | catapults | scouts, sappers | Shachihata by grant |
| demons sworn to Volgan (Demon, Dolon, Nezer) | orcs, goblins, Netherborn (K112; these realms hold the warband, blade and bow technologies at the start and may produce blades and bows) | catapults | scouts, sappers | |
| the_dead (Volgan) | orcs, goblins, ogres, trolls, Netherborn, grave hosts, grave riders (K112: the bulk is orcs, goblins, trolls and ogres; demons are the elite and captains; the dead are a lesser part) | catapults, trebuchets, ballistae | scouts, sappers, necromancers, quartermasters | Great beings by grant; Abyss-folk only through the Volgan mechanic's Abyss Host |
| the_dead (Zol) | deathless, black ship crews | none | none | Great being by grant |

### 5. Armour, piercing and the deathless

The vanilla piercing table is replaced (define, section Implementation):

| Our piercing / their armour | Damage dealt |
| --- | --- |
| 1.00 or more | 100% |
| 0.75 | 80% |
| 0.50 | 60% |
| 0.25 | 35% |
| below 0.25 | 10% |

Division piercing is the engine's blend of the best and the average sub-unit piercing (`NMilitary.ARMOR_VS_AVERAGE = 0.4`, unchanged). This gives:

| Attacker | Division piercing (target) | vs troll brutes (22) | vs deathless (80) |
| --- | ---: | --- | --- |
| Men line host, 1748 | 5 to 8 | 35% | 10% |
| Men host with ballista company | 18 to 22 | 80% to 100% | 10% |
| Men host with wardens `_3` and hallowed arms | 28 to 32 | 100% | 35% |
| Elven host with wardsingers | 28 to 34 | 100% | 35% |
| Any host with the bearer of Glo | 120 or more | 100% | 100% |

**Balance invariant (testable).** No mortal or elven technology at any year up to 4A 1790 lifts a division's piercing to half the deathless armour. Only the bearer of Glo, Glo's Wave (the Yeldenne and Glo spec, 6.2) and the softened game rule break this. This keeps the established rule: ordinary arms cannot end Zol's dead; only potent magic can.

### 6. Special units and their rules

#### 6.1 Zol's deathless

- `zin_deathless_equipment` cannot be produced. Each month the Zol mechanic calls `zin_war_feed_deathless`, which adds `zin_mistake_power × 25` bonds to Zol's stockpile (target: 0 at power 0, 2,500 a month at power 100). Zol has no divisions before the rising (Zol spec; R3), so before `zin_zol_rising` the feed stops at the stock the Zol spec's first raising needs (its host cap × 10 battalions × 100 bonds). The Zol spec's raisings take their bonds from this stock; the Zol spec names the same `zin_deathless_equipment` (the two kinds of dead share no equipment; Volgan's `zin_grave_arms_equipment` is never given to Zol).
- The deathless sub-units need almost no manpower (20). Zol's realm is "almost empty of the living".
- Zol's army idea `zin_war_deathless_nature`: `attrition = -0.75`, `winter_attrition_factor = -1`, `heat_attrition_factor = -0.5`, `out_of_supply_factor = -0.8`, `no_supply_grace = 240`, `army_org_regain = 0.25` (they re-form fast).
- Zol's hosts are led by the Zol spec's numbered host commanders, "The First Eshbein", "The Second Eshbein" and so on (the Eshbein, the ash-bones, owner, K114) (`zin_zol_host_1` … `_12`, [02_characters.md](../02_lore/02_characters.md); S4). Zol's general name list holds only these ordinals, so no personal name and no administrator is ever implied.
- Game rule `zin_rule_deathless = softened` adds idea `zin_war_deathless_softened` to Zol: `equipment_bonus = { zin_deathless_equipment = { armor_value = -45 } }`.

#### 6.2 Glo

The [Yeldenne and Glo](../04_mechanics/yeldenne_and_glo.md) spec owns Glo, its power and **Glo's Wave** (decision `zin_glo_wave_decision`, effect `zin_glo_wave`), which unmakes Zol's dead in a state. This spec only provides the bearer's unit.

- On `zin_glo_with_einar`, `zin_war_grant_glo_bearer` gives the country holding `zin_einar` one `zin_glo_blade_equipment`, creates the template "The Host of the Ice" (`zin_einar_host_template`: 6 men infantry or the country's line battalions, 2 archers, the bearer company, scouts) and spawns one division of it led by Einar. Einar's trait is the journey's `zin_einar_bearer_of_glo`; this spec adds no second trait.
- A second bearer (`zin_glo_state` = 4) gets the same company through the same effect, on the Yeldenne spec's call.
- On `zin_horos_sword_broken` (set by the Zol spec's `zin_mistake.21`, N1), `zin_war.6` swaps the bearer's equipment to the "Shard" variant `zin_glo_blade_equipment_shard`: piercing 120 instead of 300 (it still wounds the manifestation, established; how much Glo keeps is open, so this is gameplay only, warfare question 5).
- Warfare defines no shockwave of its own: Glo's Wave (Yeldenne and Glo) is the only one, and the event id `zin_war.3` stays unused.

#### 6.3 Dragons

- Dragons use the air layer (S6). Dragon flights are air wings of `zin_dragon_equipment`, a non-modular air equipment of type `cas` with `is_buildable = no`; a flight is a wing of 3 dragons. The Linux run confirms that a granted wing can be deployed; if 1.19.3 refuses non-modular air equipment, the dragon is instead a one-slot airframe with one fixed module and no designer choices (same key).
- `zin_war_grant_dragons` (country scope, argument `amount`) adds dragons to the stockpile and adds `amount` to `zin_dragon_flights`. Only the magic and world systems spec decides who receives dragons and when: elven realms through pacts with Dragon Mountain, Afrit's country through corruption after the reveal, and the dragon Einar rides in 4A 1757 (one dragon to the country Einar serves).
- Lost dragons are not replaced. A country never holds more dragons than `zin_dragon_flights × 3`.
- With `zin_rule_skies = none`, dragons are not air wings. `zin_war_grant_dragons` then adds the timed idea `zin_war_dragon_ally` (`army_attack_factor = 0.05`, `army_morale_factor = 0.05`) for 180 days per flight.

#### 6.4 Volgan's presence and great spirits

`zin_volgan_presence` appears with `zin_volgan_marches` in a division led by `zin_volgan`. On `zin_volgan_body_destroyed`, `zin_war_remove_volgan_presence` removes the equipment from stockpile and divisions, and the company is deleted. Text says only that his body is broken.

#### 6.5 Grave-host strain

Monthly (`zin_war.20`, hidden), for each state outside the Ember Lands (`NOT = { zin_is_region_ember_lands = yes }`) where Volgan has divisions (`divisions_in_state` with `unit = zin_the_dead_revenant`), `damage_units` deals `str_damage = 0.02` to Volgan's grave-host templates there. Necromantic orders halve it (two template families: with and without necromancers). The Volgan mechanic may lift it with `zin_dominion_strength` above 80.

### 7. Navies

#### 7.1 Ships

| Sub-unit | Name | HOI4 type | Hull | HP | Org | Speed (kn) | Range (km) | Light atk | Heavy atk | Ram (torpedo) | Armour | AA | Visibility | Notes |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `zin_ship_galley` | War Galley | screen_ship | `zin_hull_galley` | 40 | 40 | 22 | 500 | 3 | 0 | 10 | 1 | 1 | 9 | Fast, short-ranged; lookouts give sub detection 6 |
| `zin_ship_warship` | Warship | capital_ship | `zin_hull_warship` | 180 | 35 | 16 | 2500 | 6 | 14 | 0 | 8 | 3 | 18 | Sails; ballista decks |
| `zin_ship_great_warship` | Great Warship | capital_ship | `zin_hull_great_warship` | 320 | 35 | 14 | 3000 | 8 | 24 | 0 | 14 | 4 | 26 | 4A 1758 |
| `zin_ship_raider` | Corsair | submarine | `zin_hull_raider` | 30 | 35 | 18 | 2000 | 0 | 0 | 12 | 0 | 0 | 3 | Hidden raider; convoy raiding |

The ram uses the torpedo stat: big early-round damage at close range. Raiders use submarine stealth for corsairs and Zol's black ships.

#### 7.2 Modules (fixed slots; no free slots)

| Slot | Modules |
| --- | --- |
| `fixed_propulsion` | Oars (galley), Sails, Oars and Sail, Elven Sails (elves; +speed, +range), Black Sails (Zol; no crew needed) |
| `fixed_armament` (1 to 3 by hull) | Ram, Ballista Battery, Catapult Deck, Fire-Pots, Archers' Deck |
| `fixed_protection` | Planking, Bronze Sheathing, Warded Hull (wards; resists boarding by the dead) |
| `fixed_crew` | Boarding Party (marines; naval invasion), Lookouts (detection), Rowers' Benches (galley speed) |

Each hull has default modules and the history creates named variants, so navies work with or without the ship designer. Critical parts reuse fitting vanilla parts (`on_fire`, `rudder_jammed`) re-localised.

#### 7.3 The sea and the story

- **The wide central sea.** Galleys cannot cross it. A western invasion of Aenor needs `zin_tech_deep_water_hulls` (navy range +20%, ocean-going cogs). Acceptance checks that a West Lands naval invasion plan to Aenor's coast is valid after that technology and invalid without it.
- **The Ember Lands storms.** The map and world systems specs put a permanent storm and attrition on Ember Lands sea zones. `zin_tech_storm_rigging` (`naval_attrition = -0.15`) eases it.
- **Lerendor guards the strait** (proposed detail): strong galley and warship fleet at start.
- **Black ships** (proposed 4A 1744 rumour): Zol starts with three corsairs among the islands of the Kusmeel; they stay in Zol's waters until `zin_zol_rising`.

### 8. The skies

Game rule `zin_rule_skies`:

| Option | Effect |
| --- | --- |
| `dragons_only` (default) | Dragon flights only, by grant; the Eyries folder shows dragon lore only; scorpions stay (owner short list 13, proposal in use) |
| `beasts` | Adds griffin riders (fighter) for men (griffins are a proposed creature, not in the vault) |
| `none` | No air units; the Eyries folder and scorpions hidden; dragons become the timed idea of 6.3 |

| Sub-unit | Name | HOI4 type | Wing size | Air atk | Air def | Agility | Speed | Range | Ground atk | Naval strike | Cost |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `zin_air_griffin_riders` | Griffin Riders | fighter | 20 | 18 | 14 | 45 | 150 | 300 | 2 | 0 | 3 IC each |
| `zin_air_dragon_flight` | Dragon Flight | cas | 3 | 60 | 150 | 25 | 220 | 900 | 90 | 30 | granted |

Griffins are a proposed creature and appear only under `beasts`. Air bases are **eyries**; no state starts with one (the state pass removes the vanilla levels), and a country may build them once it holds dragons or, under `beasts`, knows `zin_tech_eyries`. Strategic bombing, naval bombers, transports, scouts, carriers and missiles are removed. Air superiority matters less: `NMilitary.ENEMY_AIR_SUPERIORITY_IMPACT = -0.20`, `ENEMY_AIR_SUPERIORITY_SPEED_IMPACT = -0.15`. Volgan and Zol have no fliers unless a mechanic grants dragons (the magic spec grants them none).

Griffins follow the dragons' rule of 6.3: non-modular air equipment, or a one-slot airframe if the Linux run shows 1.19.3 needs one.

### 9. Fortification and the Great Wall

Building keys stay: `bunker` = stone fort, `coastal_bunker` = sea fort. Forts are placed by the map and politics steps; this table is their target.

| Site | Fort | Source |
| --- | --- | --- |
| The Great Wall of Aenor: every wall-side province on the Aenor side (`zin_is_site_great_wall`) | land 5 | Map spec G5 |
| Kingson's wall gate province | land 6 | Key sites (wall gate) |
| Mirolon's northern passes | land 4 | Key sites (proposed) |
| Melkgard's border with Coldor | land 3 | Start situation ("fortified rival") |
| Parim | land 3, sea 2 | Capital |
| Sonargur and the strait | sea 3 | Key sites |
| Great Lake ports | sea 1 | Key sites |
| Nafeher | land 4 | Volgan's seat (proposed) |

Wall states carry the dynamic modifier `zin_war_great_wall` (state scope): `land_bunker_effectiveness_factor = 0.20`, `local_supply_impact_factor = -0.10`, `enemy_army_speed_factor = -0.10`. It applies to whoever controls the state. The world systems spec owns wall upkeep, garrisons and the wall's story; this spec owns the forts and the modifier. Wall technology: `zin_tech_wall_wardens`, `zin_tech_bastions`, `zin_tech_curtain_walls` (section 11).

### 10. Logistics

- Railways are **the high roads**; trains are **wagon trains** (`train_equipment` key kept); supply trucks are **pack trains** (`motorized_equipment` key kept, variants `_0` to `_2`). No combat unit needs them.
- Supply hubs are **depots**. Their art and names change; their mechanics do not.
- Winter and heat matter more: Cold Lands and Ember Lands attrition comes from the map (terrain, weather) and the people ideas; technologies `zin_tech_winter_quarters` and `zin_tech_water_caravans` reduce it.

### 11. Technology tree

Owner decision K51 (25 October 2026) lengthened and branched the tree; the rules are in [07_industry_and_electronics_techs.md](07_industry_and_electronics_techs.md) §3 and §5. The rows run from **the Third Age** (year values 1 to 99, ordering values that no text shows; the rows are captioned *The Third Age* and *The Late Third Age*) through *The Early Fourth Age* (4A 100 to 1499) to 4A 1800, the end of the sandbox. Techs at or before 1745 are starting knowledge (by package, section 13), so the old rows hold what each people kept: the elves' arms, songs, steeds and hulls, the men's iron arms, bows, horses, engines, galleys, hedge-fighting and hidden refuges, the kin's crafts, Volgan's grave rites and nether pacts. Rows marked lost knowledge (the Old Horse-Lines, the Old Wall-Craft, the Rites of Unbinding, the Healers' Case-Rolls, the Anchor-Stones, the Old Sea-Roads) are Third Age rows no realm starts with, recovered through their Fourth Age needs. The historical campaign runs 1748 to 1760; the sandbox research runs to 1788. `research_cost` 1.5 for starting-era techs, 2.0 for 1746–1760, 2.5 for 1761–1775, 3.0 from 1776, 2.0 for lost knowledge. Every technology that unlocks equipment uses the large equipment tile. The Requires column lists path parents (drawn connectors; "(all)" marks an AND join, otherwise one parent is enough) and then the needs (dependencies, no connector). Folders are proposed; the interface spec draws them.

| Folder key | Name | Ledger |
| --- | --- | --- |
| `zin_arms_folder` | Arms and Armour | army |
| `zin_mounts_folder` | Mounts and Kin | army |
| `zin_engines_folder` | Engines and Walls | army |
| `zin_lore_folder` | Lore and Wards | army |
| `zin_camp_folder` | Camp and Road | army |
| `zin_naval_folder` | Galleys and Warships | navy |
| `zin_skies_folder` | Eyries (hidden when `zin_rule_skies = none`) | air |

The economy spec re-themes `industry_folder` and `electronics_folder`. No ZIN folder has a DLC condition.

New technology categories (`common/technology_tags`): `zin_cat_arms`, `zin_cat_bows`, `zin_cat_armour`, `zin_cat_mounts`, `zin_cat_kin`, `zin_cat_siege`, `zin_cat_walls`, `zin_cat_wards`, `zin_cat_dark_rites`, `zin_cat_camp`, `zin_cat_galleys`, `zin_cat_warships`, `zin_cat_skies`. Focus and idea research bonuses name these. The engine categories `industry` and `construction_tech` stay defined in `zin_technology_tags.txt` for the economy spec's re-themed industry technologies, and tree research bonuses may name them. Doctrines cost army, navy or air experience in 1.19.3, so a tree's doctrine boost compiles to `add_doctrine_cost_reduction` and any other research boost to `add_tech_bonus` (E6; the focus compiler writes both).

`allow_branch` limits people branches; the triggers use `has_country_flag = zin_people_<key>` and, for Volgan, Zol and the Worshipdom, the generator-resolved country.

#### 11.1 Arms and Armour

| Key | Name | Year | Requires | Unlocks / effect | Who |
| --- | --- | ---: | --- | --- | --- |
| `zin_tech_elven_arms` | Elven Arms | 10 | - | elven arms `_0`, `_1`; wardens, archers | elves, sun_elves |
| `zin_tech_hedge_fighting` | Hedge-Fighting | 30 | - | `category_all_infantry` forest attack +0.05, hills attack +0.05 | men |
| `zin_tech_clan_muster` | Clan Muster | 40 | - | `conscription_factor = 0.05`; `zin_men_levy` max_organisation +3 | way:western |
| `zin_tech_warlord_retinues` | Warlord Retinues | 50 | - | `zin_men_heavy_infantry` soft_attack +0.05, max_organisation +3 | way:warlords |
| `zin_tech_hunting_bows` | Hunting Bows | 60 | - | bows `_0`; archers | men, orcs |
| `zin_tech_iron_arms` | Iron Arms | 60 | - | arms `_0`; levy, line infantry | all with arms |
| `zin_tech_warband_iron` | Warband Iron | 60 | - | orc warbands, goblins | orcs, trolls, the_dead (Volgan) |
| `zin_tech_forest_rangers` | Forest Rangers | 70 | elven_arms | elven rangers | elves |
| `zin_tech_sun_guard` | The Sun Guard | 70 | elven_arms | Sun Guard, Sun Bowmen | sun_elves |
| `zin_tech_long_watch` | The Long Watch | 80 | elven_arms | `zin_elves_warden` defense +0.05, forest defence +0.05; `zin_elves_archers` defense +0.05 |  |
| `zin_tech_valley_wardens` | Valley Wardens | 1600 | iron_arms | valley wardens | Worshipdom |
| `zin_tech_mail` | Mail Shirts | 1650 | iron_arms | armour `_0`; heavy infantry | men, orcs, giants |
| `zin_tech_composite_bows` | Composite Bows | 1700 | hunting_bows | bows `_1` |  |
| `zin_tech_forged_steel` | Forged Steel | 1700 | iron_arms | arms `_1` |  |
| `zin_tech_highland_charge` | Highland Charge | 1700 | clan_muster | `zin_men_hill_companies` breakthrough +0.1, hills attack +0.1 |  |
| `zin_tech_shield_wall_drill` | Shield-Wall Drill | 1700 | mail | `category_all_infantry` defence +5% |  |
| `zin_tech_brute_ranks` | Brute Ranks | 1720 | warlord_retinues | `zin_men_heavy_infantry` max_strength +0.1; `zin_men_infantry` max_strength +0.05 |  |
| `zin_tech_hill_companies` | Hill Companies | 1720 | iron_arms | hill companies | men |
| `zin_tech_plate_and_mail` | Plate and Mail | 1720 | mail | armour `_1` |  |
| `zin_tech_sea_soldiers` | Sea Soldiers | 1730 | iron_arms | sea soldiers | men |
| `zin_tech_ranger_craft` | Ranger Craft | 1740 | composite_bows | rangers | men |
| `zin_tech_tempered_steel` | Tempered Steel | 1749 | forged_steel | arms `_2` |  |
| `zin_tech_leaf_steel` | Leaf-Steel | 1750 | elven_arms | elven arms `_2` | elves, sun_elves |
| `zin_tech_war_longbows` | War Longbows | 1750 | composite_bows | bows `_2` |  |
| `zin_tech_blackened_iron` | Blackened Iron | 1752 | warband_iron | orc and goblin attack +10%; XOR `zin_tech_goblin_swarms` | orcs |
| `zin_tech_full_plate` | Full Plate | 1752 | plate_and_mail | armour `_2` |  |
| `zin_tech_goblin_swarms` | Goblin Swarms | 1752 | warband_iron | `zin_orcs_goblins` max_organisation +5, maximum_speed +0.1; XOR `zin_tech_blackened_iron` | orcs |
| `zin_tech_guild_companies` | Guild Companies | 1752 | clan_muster | `production_factory_efficiency_gain_factor = 0.05`; `zin_men_infantry` defense +0.05 |  |
| `zin_tech_pattern_welding` | Pattern-Welded Blades | 1753 | tempered_steel | arms `_3` |  |
| `zin_tech_crossbows` | Crossbows | 1754 | war_longbows | bows `_3` (piercing +3) |  |
| `zin_tech_pike_squares` | Pike Squares | 1755 | shield_wall_drill, tempered_steel | infantry defence +5%, breakthrough +5%; XOR `zin_tech_sword_and_buckler` | men |
| `zin_tech_sword_and_buckler` | Sword-and-Buckler Men | 1755 | shield_wall_drill, tempered_steel | `category_all_infantry` soft_attack +0.05, breakthrough +0.05, forest attack +0.05, urban attack +0.05; XOR `zin_tech_pike_squares` | men |
| `zin_tech_heavy_harness` | Harness of Proof | 1756 | full_plate | `zin_men_heavy_infantry` defense +0.08, max_strength +0.05; `zin_men_knights` defense +0.05; XOR `zin_tech_light_harness` |  |
| `zin_tech_iron_tribute` | Iron Tribute | 1756 | brute_ranks | `local_resources_steel_factor = 0.1`; `army_attack_factor = 0.03` |  |
| `zin_tech_light_harness` | Half-Harness | 1756 | full_plate | `zin_men_heavy_infantry` maximum_speed +0.08, breakthrough +0.05; `zin_men_knights` breakthrough +0.05; XOR `zin_tech_heavy_harness` |  |
| `zin_tech_master_forges` | The Master Forges | 1758 | pattern_welding | arms `_4` |  |
| `zin_tech_tempered_plate` | Tempered Plate | 1759 | heavy_harness, light_harness | armour `_3` |  |
| `zin_tech_kalioth_forge` | The Kalioth Forge | 1762 | - | elder knowledge (K64), recovered when the Kalioth diadem is melted or worn (flag `zin_deep_recovered_kalioth_forge`); `zin_men_knights` breakthrough +0.1, soft attack +0.05; `category_zin_siege` soft attack +0.1 |  |
| `zin_tech_elven_mastery` | Elven Mastery | 1760 | leaf_steel | elven arms `_3` | elves, sun_elves |
| `zin_tech_windlass_crossbows` | Windlass Crossbows | 1762 | crossbows | bows `_4` |  |
| `zin_tech_veteran_sergeants` | Veteran Sergeants | 1763 | pike_squares, sword_and_buckler | infantry org +5 |  |
| `zin_tech_pike_and_shot` | Pike and Shot | 1797 | pike_squares, arquebuses (all) | `zin_men_handgunners` defense +0.1; `zin_men_infantry` soft_attack +0.05 | men+flag:zin_gunpowder |
| `zin_tech_chieftains_iron` | Chieftains' Iron | 1768 | blackened_iron, goblin_swarms | `zin_orcs_warrior` soft_attack +0.05, max_organisation +3 |  |
| `zin_tech_mountain_steel` | Mountain Steel | 1772 | master_forges | arms `_5` |  |
| `zin_tech_steel_bows` | Iron-Bowed Crossbows | 1772 | windlass_crossbows | bows `_5` |  |
| `zin_tech_moonsilver_arms` | Moon-Silver Arms | 1774 | elven_mastery | elven arms `_4` |  |
| `zin_tech_masterwork_plate` | Masterwork Plate | 1775 | tempered_plate | armour `_4` |  |
| `zin_tech_free_companies` | Free Companies | 1778 | veteran_sergeants | `experience_gain_army_factor = 0.05`; `category_all_infantry` max_organisation +3 |  |
| `zin_tech_crown_steel` | Crown Iron | 1786 | mountain_steel | arms `_6` |  |
| `zin_tech_proofed_plate` | Proofed Plate | 1788 | masterwork_plate | armour `_5` |  |

#### 11.2 Mounts and Kin

| Key | Name | Year | Requires | Unlocks / effect | Who |
| --- | --- | ---: | --- | --- | --- |
| `zin_tech_ent_moots` | The Moots | 10 | - | grove wardings `_0`; groves | ents |
| `zin_tech_elven_steeds` | Elven Steeds | 20 | elven_arms | elven riders | elves |
| `zin_tech_giant_kin` | Giant Kin | 20 | - | giant gear `_0`; host, hurlers | giants |
| `zin_tech_great_herds` | The Great Herds | 30 | - | `local_resources_rubber_factor = 0.2`; `zin_men_cavalry` max_organisation +3 | way:steppe |
| `zin_tech_oasis_wells` | Oasis Wells | 40 | - | `heat_attrition_factor = -0.1`; `supply_consumption_factor = -0.03` | way:desert |
| `zin_tech_old_horse_lines` | The Old Horse-Lines | 40 | riding_horses, libraries | lost knowledge (Third Age), recovered through its needs; `zin_men_cavalry` defense +0.05, maximum_speed +0.05; `zin_men_knights` defense +0.05 | men |
| `zin_tech_riding_horses` | Riding Horses | 60 | - | mounts `_0`; cavalry | men, elves, orcs, Volgan |
| `zin_tech_troll_brood` | Troll Brood | 60 | - | troll gear `_0`; brutes | trolls |
| `zin_tech_yeti_hunts` | Yeti Hunts | 60 | - | yeti gear `_0`; bands | yeti |
| `zin_tech_camel_breeding` | Camel Breeding | 1650 | oasis_wells | `zin_men_camel_riders`; `zin_men_camel_riders` desert attack +0.1 |  |
| `zin_tech_camel_corps` | Camel Corps | 1650 | riding_horses | camel line; camel riders | men of the East Lands and desert realms |
| `zin_tech_ogre_pacts` | Ogre Pacts | 1650 | warband_iron | ogre gear `_0`; ogres | orcs, Volgan |
| `zin_tech_raider_mounts` | Raider Mounts | 1650 | warband_iron | orc raiders | orcs |
| `zin_tech_steppe_breeds` | Steppe Breeds | 1700 | great_herds | mounts `_1`; `zin_men_horse_archers` |  |
| `zin_tech_war_horses` | War Horses | 1700 | riding_horses, mail | mounts `_1`; knights | men |
| `zin_tech_horn_bows` | Horn Bows | 1720 | great_herds | `zin_men_horse_archers` soft_attack +0.1, breakthrough +0.05 |  |
| `zin_tech_war_elephants` | War Elephants | 1730 | camel_breeding | elephant `_0`; `zin_men_war_elephants` |  |
| `zin_tech_horse_archery` | Horse Archery | 1740 | war_horses, composite_bows | horse archers | men |
| `zin_tech_salt_roads` | Salt Roads | 1750 | oasis_wells | `trade_opinion_factor = 0.1`; `local_resources_factor = 0.05` |  |
| `zin_tech_great_studs` | Great Studs | 1751 | war_horses | mounts `_2` |  |
| `zin_tech_kin_harness` | Kin Harness | 1752 | - (any kin tech) | all kin gear `_1` | kin peoples, orcs, Volgan |
| `zin_tech_steppe_remounts` | Steppe Remounts | 1752 | steppe_breeds, horn_bows (all) | `attrition = -0.03`; `category_cavalry` max_organisation +5, maximum_speed +0.05 |  |
| `zin_tech_couched_lance` | The Couched Lance | 1755 | great_studs | knights breakthrough +10%; XOR `zin_tech_light_horse` | men |
| `zin_tech_light_horse` | Light Horse | 1755 | great_studs | `category_cavalry` maximum_speed +0.1, recon +1; XOR `zin_tech_couched_lance` | men |
| `zin_tech_towered_elephants` | Towered Elephants | 1758 | war_elephants | elephant `_1` |  |
| `zin_tech_remount_depots` | Remount Depots | 1760 | couched_lance, light_horse | cavalry org +5, reinforce |  |
| `zin_tech_kin_mastery` | Kin Mastery | 1764 | kin_harness | all kin gear `_2` |  |
| `zin_tech_plains_destriers` | Destriers of the Plains | 1768 | remount_depots | mounts `_3` |  |
| `zin_tech_riding_horde` | The Riding Horde | 1770 | steppe_remounts | `cavalry_attack_factor = 0.05`; `army_speed_factor = 0.03` |  |
| `zin_tech_crown_chargers` | Crown Chargers | 1782 | plains_destriers | mounts `_4` |  |
| `zin_tech_kin_lords` | Kin-Lords | 1784 | kin_mastery | troll gear `_3`, giant gear `_3`, ent grove `_3`, yeti gear `_3`, ogre gear `_3` |  |

#### 11.3 Engines and Walls

| Key | Name | Year | Requires | Unlocks / effect | Who |
| --- | --- | ---: | --- | --- | --- |
| `zin_tech_old_wall_craft` | The Old Wall-Craft | 40 | arch_and_vault, universities | lost knowledge (Third Age), recovered through its needs; `land_bunker_effectiveness_factor = 0.05`; `dig_in_speed_factor = 0.1` |  |
| `zin_tech_pass_forts` | Pass-Forts | 40 | - | `land_bunker_effectiveness_factor = 0.05`; `category_all_infantry` mountain defence +0.05 | way:wardens |
| `zin_tech_catapults` | Catapults | 60 | - | catapults `_0`; catapult battalion and company | men, orcs, the_dead, giants, demons |
| `zin_tech_stone_forts` | Stone Forts | 100 | - | (forts buildable; baseline) | all |
| `zin_tech_layered_walls` | Layered Walls | 1700 | stone_forts | `land_bunker_effectiveness_factor = 0.10` |  |
| `zin_tech_torsion_engines` | Torsion Engines | 1700 | catapults | catapults `_1`; ballistae `_0`; ballista company | men, elves, sun_elves, the_dead |
| `zin_tech_warden_signals` | Warden Signals | 1700 | pass_forts | `zin_support_scouts` recon +1 |  |
| `zin_tech_harbour_chains` | Harbour Chains | 1720 | stone_forts | `coastal_bunker_effectiveness_factor = 0.10` |  |
| `zin_tech_wall_wardens` | Wall Wardens | 1749 | layered_walls | `max_dig_in = 2`, `dig_in_speed_factor = 0.10` |  |
| `zin_tech_trebuchets` | Counterweight Trebuchets | 1750 | torsion_engines | trebuchets `_0`; trebuchet battalion | men, the_dead |
| `zin_tech_scorpions` | Scorpions | 1751 | torsion_engines | scorpions `_0`; scorpion company (sky rule on) | men, elves, sun_elves |
| `zin_tech_siege_towers` | Siege Towers and Rams | 1752 | catapults | sappers breakthrough +10% |  |
| `zin_tech_fire_pots` | Fire-Pots | 1753 | torsion_engines | catapult soft attack +10% |  |
| `zin_tech_hold_the_pass` | Hold the Pass | 1754 | warden_signals | `dig_in_speed_factor = 0.1`; `category_all_infantry` mountain defence +0.1, hills defence +0.1 |  |
| `zin_tech_bastions` | Bastions | 1756 | wall_wardens | `land_bunker_effectiveness_factor = 0.15` |  |
| `zin_tech_dike_craft` | Dike-Craft of the Low Country | 1753 | - | elder knowledge (K64), recovered by the dive at the Mothers' Mound or the dike-stones (flag `zin_deep_recovered_dike_craft`); `coastal_bunker_effectiveness_factor = 0.15`; `production_speed_buildings_factor = 0.03` |  |
| `zin_tech_deep_road_shoring` | Deep-Road Shoring | 1759 | - | elder knowledge (K64), recovered when all four Sea-Doors are read (flag `zin_deep_recovered_deep_road_shoring`); `land_bunker_effectiveness_factor = 0.1`; `supply_consumption_factor = -0.05` | dwarves |
| `zin_tech_great_engines` | Great Engines | 1757 | trebuchets | catapults `_2`, trebuchets `_1`, ballistae `_1` |  |
| `zin_tech_curtain_walls` | Curtain Walls | 1762 | bastions, harbour_chains (all) | land and coastal effectiveness +0.10 |  |
| `zin_tech_engine_corps` | Engine Corps | 1763 | great_engines | siege org +5, reliability; XOR `zin_tech_field_engine_trains` |  |
| `zin_tech_field_engine_trains` | Field Engine Trains | 1763 | great_engines | `category_zin_siege` maximum_speed +0.1; `zin_support_catapults` soft_attack +0.05; XOR `zin_tech_engine_corps` |  |
| `zin_tech_master_engines` | Master Engines | 1772 | engine_corps, field_engine_trains | catapults `_3`, trebuchets `_2`, ballistae `_2`, scorpions `_1` |  |
| `zin_tech_star_forts` | Star Forts | 1776 | curtain_walls | `land_bunker_effectiveness_factor = 0.1`; `coastal_bunker_effectiveness_factor = 0.05` |  |

#### 11.4 Lore and Wards

| Key | Name | Year | Requires | Unlocks / effect | Who |
| --- | --- | ---: | --- | --- | --- |
| `zin_tech_wardsong` | Wardsong | 10 | elven_arms | wards (elven line, piercing 50); wardsingers | elves |
| `zin_tech_grave_binding` | Grave Binding | 15 | - | grave arms `_0`, `_1`; grave hosts | Volgan |
| `zin_tech_nether_pacts` | Nether Pacts | 20 | - | nether arms `_0`, `_1`; Netherborn | demons, Volgan |
| `zin_tech_anchor_stones` | The Anchor-Stones | 50 | deeper_rites | lost knowledge (Third Age), recovered through its needs; `zin_the_dead_revenant` max_organisation +5, defense +0.05 | Volgan |
| `zin_tech_field_healers` | Field Healers | 70 | - | camp gear; healers company | living peoples |
| `zin_tech_necromantic_orders` | Necromantic Orders | 70 | grave_binding | necromancers | Volgan |
| `zin_tech_healers_rolls` | The Healers' Case-Rolls | 75 | field_healers, libraries | lost knowledge (Third Age), recovered through its needs; `casualty_trickleback = 0.05` | healers |
| `zin_tech_rites_of_unbinding` | Rites of Unbinding | 90 | lantern_wards, universities | lost knowledge (Third Age), recovered through its needs; `zin_support_wardens` max_organisation +5, defense +0.1 | wardmen |
| `zin_tech_bound_demons` | (hidden name until reveal) | 1700 | - (`zin_afrit_revealed`) | bound demons | Afrit's country; granted by the Afrit mechanic |
| `zin_tech_lantern_wards` | Lantern Wards | 1700 | field_healers | wards `_1`; wardens company (piercing 30) | men, giants |
| `zin_tech_deeper_rites` | Deeper Rites | 1752 | necromantic_orders | grave arms `_2`; grave host org +10 | Volgan |
| `zin_tech_hunt_songs` | Songs of the Hunt | 1752 | wardsong | `zin_elves_archers` soft_attack +0.08; `zin_elves_rangers` soft_attack +0.08; `zin_sun_elves_bowmen` soft_attack +0.08; XOR `zin_tech_old_songs` | elven |
| `zin_tech_old_songs` | The Old Songs | 1752 | wardsong | elven battalions org +5; XOR `zin_tech_hunt_songs` | elves, sun_elves |
| `zin_tech_nether_forges` | Nether Forges | 1753 | nether_pacts | nether arms `_2` | demons, Volgan |
| `zin_tech_grave_riders` | Grave Riders | 1754 | deeper_rites, riding_horses | grave riders | Volgan |
| `zin_tech_hallowed_arms` | Hallowed Arms | 1755 | lantern_wards; `has_global_flag = zin_zol_rising` | wards `_2` (piercing 38); arms piercing +2 via `equipment_bonus` | men, giants |
| `zin_tech_wards_against_death` | Wards Against Death | 1757 | hallowed_arms; `zin_zol_rising` | wards `_3` (piercing 45) | men, giants |
| `zin_tech_ward_schools` | Ward-Schools | 1770 | lantern_wards | `experience_gain_army_factor = 0.03`; `zin_support_wardens` max_organisation +5, reliability +0.05 |  |
| `zin_tech_grave_legions` | Grave Legions | 1776 | deeper_rites | `zin_the_dead_revenant` max_organisation +5, defense +0.05; `zin_dead_grave_riders` breakthrough +0.05 |  |
| `zin_tech_deathless_tide_1` to `_3` | The Deathless Tide | 1600 / 1755 / 1758 | not researchable; granted at `zin_mistake_power` 0, 40, 70 | deathless bonds `_0` to `_2`; crews; black sails | Zol |

Rites and tide techs sit in the folder only for the countries that may have them (`allow_branch`), so no other player sees them.

#### 11.5 Camp and Road

| Key | Name | Year | Requires | Unlocks / effect |
| --- | --- | ---: | --- | --- |
| `zin_tech_bark_and_hide` | Bark and Hide | 30 | - | `category_all_infantry` forest defence +0.1 |
| `zin_tech_hidden_refuges` | Hidden Refuges | 30 | - | `attrition = -0.03`; `supply_consumption_factor = -0.03` |
| `zin_tech_snow_craft` | Snow-Craft | 30 | - | `winter_attrition_factor = -0.1`; `category_all_infantry` snow attack +0.05 |
| `zin_tech_scouts` | Scouts | 60 | - | scouts company |
| `zin_tech_wagon_trains` | Wagon Trains | 700 | - | `train_equipment_0` |
| `zin_tech_sappers` | Sappers | 1650 | scouts | sappers company |
| `zin_tech_reindeer_sledges` | Reindeer Sledges | 1680 | snow_craft | motorized `_1`; `supply_consumption_factor = -0.03` |
| `zin_tech_heralds` | Heralds and Beacons | 1700 | scouts | heralds company |
| `zin_tech_supply_columns` | Supply Columns | 1700 | wagon_trains | `motorized_equipment_0`; `supply_consumption_factor = -0.05` |
| `zin_tech_tree_paths` | Tree-Paths | 1700 | bark_and_hide | `attrition = -0.03`; `category_all_infantry` forest movement +0.15, jungle movement +0.1 |
| `zin_tech_ice_fishing` | Ice-Fishing | 1720 | snow_craft | `energy_gain_factor = 0.05`; `monthly_population = 0.03` |
| `zin_tech_quartermasters` | Quartermasters | 1720 | supply_columns | quartermasters company |
| `zin_tech_provosts` | Provosts | 1730 | sappers | provosts company |
| `zin_tech_armourers` | Armourers | 1740 | sappers | armourers company |
| `zin_tech_high_roads` | The High Roads | 1745 | supply_columns | `train_equipment_1`, `motorized_equipment_1`; `supply_node_range = 0.10` |
| `zin_tech_stair_builders_measure` | The Stair-Builders' Measure | 1754 | - | elder knowledge (K64), recovered with the Gate-Stones or the treaty of passage (flag `zin_deep_recovered_stair_builders_measure`); `river_crossing_factor = 0.1`; `production_speed_buildings_factor = 0.03` |
| `zin_tech_water_caravans` | Water Caravans | 1750 | quartermasters | `heat_attrition_factor = -0.10`; XOR `zin_tech_winter_quarters` |
| `zin_tech_winter_quarters` | Winter Quarters | 1750 | quartermasters | `winter_attrition_factor = -0.10`; XOR `zin_tech_water_caravans` |
| `zin_tech_woodland_ambush` | Woodland Ambush | 1752 | tree_paths | `zin_men_rangers`; `zin_men_rangers` soft_attack +0.1, recon +1 |
| `zin_tech_war_camps` | War Camps | 1753 | quartermasters | `land_reinforce_rate = 0.02` |
| `zin_tech_frost_wardens` | Frost Wardens | 1756 | reindeer_sledges | `max_dig_in = 1`; `category_all_infantry` snow defence +0.1 |
| `zin_tech_field_kitchens` | Field Kitchens | 1758 | war_camps | `attrition = -0.05` |
| `zin_tech_great_depots` | Great Depots | 1764 | field_kitchens, high_roads (all) | `motorized_equipment_2`; `supply_consumption_factor = -0.1` |
| `zin_tech_field_hospitals` | Field Hospitals | 1770 | field_kitchens, field_healers | `land_reinforce_rate = 0.01`; `casualty_trickleback = 0.05` |
| `zin_tech_post_roads` | Post Roads | 1772 | high_roads | `supply_node_range = 0.1`; `supply_consumption_factor = -0.03` |
| `zin_tech_crown_post` | The Crown Post | 1782 | great_depots | motorized `_3`; `supply_consumption_factor = -0.05` |

#### 11.6 Galleys and Warships

| Key | Name | Year | Requires | Unlocks / effect | Who |
| --- | --- | ---: | --- | --- | --- |
| `zin_tech_longships` | Longships | 30 | - | hull raider `_0`; `zin_ship_raider` | way:north_sea |
| `zin_tech_old_sea_roads` | The Old Sea-Roads | 30 | libraries | lost knowledge (Third Age), recovered through its needs; `navy_max_range_factor = 0.1` |  |
| `zin_tech_reef_lore` | Reef-Lore | 40 | - | `naval_detection = 0.05`; `coastal_bunker_effectiveness_factor = 0.05` | way:islands |
| `zin_tech_oared_galleys` | Oared Galleys | 60 | - | galley hull `_0`; oars, ram, archers' deck, planking | all coastal |
| `zin_tech_elven_hulls` | Elven Hulls | 80 | oared_galleys | elven sails | elves (Gala's ships, Lerion's gift) |
| `zin_tech_merchant_cogs` | Merchant Cogs | 120 | - | `convoy_0` | all coastal |
| `zin_tech_triton_charts` | The Charts of the Isles | 702 | merchant_cogs | `navy_max_range_factor = 0.10` |  |
| `zin_tech_harbour_works` | Harbour Works | 1650 | merchant_cogs | naval base repair +; lookouts |  |
| `zin_tech_sailing_warships` | Sailing Warships | 1680 | merchant_cogs | warship hull `_0`; sails, oars and sail |  |
| `zin_tech_outrigger_galleys` | Outrigger Galleys | 1700 | reef_lore | hull galley `_1` |  |
| `zin_tech_shield_rails` | Shield-Rail Crews | 1720 | longships | `naval_invasion_capacity = 10`; `zin_men_sea_soldiers` amphibious attack +0.1 |  |
| `zin_tech_corsair_craft` | Corsair Craft | 1730 | war_galleys | raider hull `_0` |  |
| `zin_tech_war_galleys` | War Galleys | 1730 | oared_galleys | galley hull `_1`; ballista battery, rowers' benches |  |
| `zin_tech_high_castled_warships` | High-Castled Warships | 1745 | sailing_warships | warship hull `_1`; catapult deck |  |
| `zin_tech_boarding_parties` | Boarding Parties | 1749 | war_galleys | boarding party; `naval_invasion_capacity = 10` |  |
| `zin_tech_island_marines` | Surf Warriors | 1750 | reef_lore | `naval_invasion_prep_speed = 0.1`; `zin_men_sea_soldiers` amphibious attack +0.15 |  |
| `zin_tech_deep_water_hulls` | Deep-Water Hulls | 1752 | high_castled_warships | `navy_max_range_factor = 0.20` (the game supports one convoy type: the Merchant Cog `convoy_1` of Merchant Cogs is the only cog, and no ocean cog exists; lead decision of the second error pass, 25 October 2026) |  |
| `zin_tech_bronze_rams` | Bronze Rams | 1753 | boarding_parties | `naval_damage_factor = 0.05`; `zin_ship_galley` naval_speed +0.05; XOR `zin_tech_fire_ships` |  |
| `zin_tech_fire_ships` | Fireships | 1753 | boarding_parties | fire-pots; XOR `zin_tech_bronze_rams` |  |
| `zin_tech_bronze_sheathing` | Bronze Sheathing | 1755 | deep_water_hulls | bronze sheathing |  |
| `zin_tech_sea_king_raids` | Sea-King Raids | 1755 | shield_rails | `convoy_raiding_efficiency_factor = 0.1`; `naval_speed_factor = 0.05` |  |
| `zin_tech_warded_hulls` | Warded Hulls | 1757 | lantern_wards; `zin_zol_rising` | warded hull | men |
| `zin_tech_great_warships` | Great Warships | 1758 | deep_water_hulls | great warship hull `_0` |  |
| `zin_tech_storm_rigging` | Storm Rigging | 1760 | deep_water_hulls | `naval_attrition = -0.15` |  |
| `zin_tech_sunfields_hull_craft` | Sunfields Hull-Craft | 1761 | - | elder knowledge (K64), recovered with Three Names, One Land (flag `zin_deep_recovered_sunfields_hull_craft`); `naval_attrition = -0.1`; `industrial_capacity_dockyard = 0.03` |  |
| `zin_tech_master_shipwrights` | Master Shipwrights | 1765 | great_warships, bronze_sheathing | all hulls next variant |  |
| `zin_tech_star_paths` | Star-Paths | 1765 | outrigger_galleys | `navy_max_range_factor = 0.15`; `zin_ship_galley` naval_speed +0.05 |  |
| `zin_tech_corsair_havens` | Corsair Havens | 1766 | corsair_craft | `convoy_raiding_efficiency_factor = 0.1`; `zin_ship_raider` naval_speed +0.05 |  |
| `zin_tech_galley_squadrons` | Galley Squadrons | 1770 | fire_ships, bronze_rams | `screening_efficiency = 0.1`; `positioning = 0.05` |  |
| `zin_tech_ships_of_the_line` | Ships of the Line | 1778 | master_shipwrights | `naval_damage_factor = 0.05`; `naval_defense_factor = 0.05` |  |
| `zin_tech_open_sea_charts` | Open-Sea Charts | 1788 | storm_rigging | `navy_max_range_factor = 0.1`; `naval_attrition = -0.05` |  |

#### 11.7 Eyries (air; rule-dependent)

| Key | Name | Year | Requires | Unlocks | Who |
| --- | --- | ---: | --- | --- | --- |
| `zin_tech_dragon_lore` | Dragon Lore | 10 | - | dragon flight sub-unit (dragons only by grant) | elves; any country granted dragons gets it with the grant |
| `zin_tech_eyries` | Eyries | 1700 | - | griffins `_0`; griffin riders | men; only under rule `beasts` |
| `zin_tech_griffin_harness` | Griffin Harness | 1752 | eyries | griffins `_1` |  |
| `zin_tech_dragon_kinship` | Dragon Kinship | 1755 | dragon_lore | dragons `air_attack` +10% via `equipment_bonus` | elves |
| `zin_tech_far_eyries` | Far-Flying Eyries | 1758 | griffin_harness | `air_range_factor = 0.15`; `zin_air_griffin_riders` air_agility +0.1; XOR `zin_tech_sky_lances` |  |
| `zin_tech_sky_lances` | Sky Lances | 1758 | griffin_harness | griffins `_2`; XOR `zin_tech_far_eyries` |  |
| `zin_tech_barded_griffins` | Barded Griffins | 1774 | sky_lances, far_eyries | griffin `_3` |  |

#### 11.8 Black powder (owner decision K222)

Implemented in `modules/warfare.mjs` and `modules/technologies.mjs` from `data/warfare_equipment.json`, `warfare_units.json` and `technologies_warfare.json`; the mechanic document is `docs/black_powder.md`. The ruling is the owner's (answer 24 of 21 November 2026, K222, superseding K19): nobody has guns at the start, and black powder is a late, costly branch of research, a turning point at the end of a long game and never a common weapon. The gate below is the lead's design (21 November 2026), proposed.

**Start.** No realm starts with the flag `zin_gunpowder`, a powder technology, a powder sub-unit, powder equipment or a powder template. The roster has no `gunpowder` field and the start packages no powder list. The start templates' first option with hand-gunners or bombards is never usable at the start, so the builder takes the next option of the same realm's kind (two archer battalions in the Line Host, trebuchets or catapults in the Siege Park and the Siege Band), and every army keeps its size. The build check `checks/start_powder.mjs` fails the build if a country history sets the flag or grants a powder technology, or if a starting template, stockpile or production line holds powder.

**The discovery.** Black Powder is the gate. Only the four dwarf holds (Kunhrim, Hrakbrund, Brundahrim, Gromkerm) and the two great crowns of the East (Noris, Stabilo) see it (group `powder_finders`), and a realm of men that already holds the flag. It cannot be begun before 4A 1776 (`allow = { date > 1776.1.1 }`), it needs the Great Engines (a hard dependency), and it costs 6 (the late cost rule gives 3). On research it sets `zin_gunpowder` and redraws the tree, which opens the rest of the line. Every other powder technology is visible only under the flag (group `powder`, `men+flag:zin_gunpowder`) and costs 4. The years sit in the last five rows of the tree, added for this line (4A 1785 to 1788, 1789 to 1791, 1792 to 1794, 1795 to 1797, 1798 to 1800), so researching a step before its year carries the engine's ahead-of-time penalty as well.

**Spread.** A finder that has researched Black Powder may take the delving holds' focus The Powder Secret (now available only with the technology) and then sell the secret: the event `powder_offered` (*Pay their price*) sets the flag on the buyer, so the buyer may research Black Powder itself, with a siege research bonus. It grants no equipment. Neither archetype can be licensed or lent (institutions licence table).

The equipment rows are in section 3 and the sub-unit rows in sections 4.1 and 4.7. Stats and costs per piece are unchanged (baseline `_1`): bombards SA 30, HA 6, Def 4, Brk 3, piercing 14, reliability 0.7, 7 IC, Iron 2 and Stone 1; hand-guns SA 11, HA 1.5, Def 10, Brk 2.5, piercing 9, reliability 0.8, 0.6 IC, Iron 1 and Timber 1. The variant years follow their technologies.

| Key | Name | Year | Path parent | Unlocks | Who |
| --- | --- | ---: | --- | --- | --- |
| `zin_tech_black_powder` | Black Powder | 1776 | great_engines; a hard dependency and no path parent (Engines and Walls column 10) | bombards `_0`; Bombard Battery | `powder_finders` |
| `zin_tech_hand_guns` | Hand-Guns | 1780 | black_powder; needs Black Powder) | hand-guns `_0`; Hand-Gunners | `zin_gunpowder` |
| `zin_tech_cast_bombards` | Cast Bombards | 1786 | black_powder | bombards `_1`; Bombard Company |  |
| `zin_tech_matchlocks` | Matchlocks | 1787 | hand_guns | hand-guns `_1` |  |
| `zin_tech_corned_powder` | Corned Powder | 1790 | cast_bombards | bombards `_2` |  |
| `zin_tech_long_matchlocks` | Long Matchlocks | 1790 | matchlocks | hand-guns `_2` |  |
| `zin_tech_culverins` | Culverins | 1793 | corned_powder | bombards `_3` |  |
| `zin_tech_arquebuses` | Arquebuses | 1793 | long_matchlocks | hand-guns `_3` |  |
| `zin_tech_great_bombards` | Great Bombards | 1796 | culverins | bombards `_4` |  |
| `zin_tech_wheel_locks` | Wheel-Locks | 1796 | arquebuses | handgun `_4` |  |
| `zin_tech_field_culverins` | Field Culverins | 1799 | great_bombards | bombard `_5` |  |
| `zin_tech_firelocks` | Firelocks | 1799 | wheel_locks | handgun `_5` |  |

**Balance.** A bombard still costs more than a trebuchet (7 IC against 6) and pierces more (14 against 8); a hand-gun matches a crossbow's soft attack with more piercing and less defence. Because the line opens only in its last quarter-century, a realm that finds powder holds a real edge over engines and crossbows for the few years left, which is the turning point the owner asks for. Tested in `warfare.test.mjs`.

**AI.** The AI weights are unchanged (line base 25): the date gate, the finders-only visibility and the doubled cost keep the AI from reaching powder early, so no weight was patched and no audit-patch-compare cycle was needed. The men's infantry role keeps the target `powder_host` and the siege roles `bombard_park` and `bombard_band`, enabled only by the powder technologies; the strategy `zin_default_production_powder` (flag `zin_gunpowder`) weights hand-guns 35 and bombards 20 once a realm has the flag.

**Text.** Powder text names bombards, hand-guns and black powder plainly (voice spec 2.5); the banned-word allowance `al_black_powder` covers the keys of the hand-gun archetype, the Hand-Gunners and the four hand-gun technologies. Older lore text in the character, culture, history and heraldry data still speaks of powder-masters and powder trades at the start; it belongs to the world-bible lane and is listed in `docs/black_powder.md`.

### 12. Doctrines

ZIN uses the doctrine system of grand doctrines, tracks and subdoctrines. All vanilla land, sea and air doctrines are replaced. ZIN defines no special-forces folder: the engine draws a tab for every folder, even one no realm may use, and the replaced special-forces subdoctrine path stays empty. Each grand doctrine has `available` and `visible` on the people (and country, for Volgan and Zol).

#### 12.1 Land tracks

| Track | Name | Mastery from |
| --- | --- | --- |
| `zin_track_foot` | Foot | `category_all_infantry` |
| `zin_track_siege` | Siege | `category_artillery`, `category_line_artillery`, `category_support_battalions` |
| `zin_track_mounted` | Mounted and Kin | `category_cavalry`, `category_all_armor`, `category_zin_monsters` |
| `zin_track_command` | Command | all front-line categories |

#### 12.2 Land grand doctrines

| Key | Name | People | Activation effects (targets) | Milestones (foot / siege / mounted / command) |
| --- | --- | --- | --- | --- |
| `zin_gd_shield_wall` | The Shield Wall | men | `army_defence_factor = 0.10`, `max_dig_in = 2` | infantry defence +5% / `army_artillery_attack_factor = 0.05` / cavalry org +5 / `planning_speed = 0.10` |
| `zin_gd_horse_and_lance` | Horse and Lance | men | `army_speed_factor = 0.05`, `cavalry_attack_factor = 0.10` | `org_loss_when_moving = -0.10` / support catapults +5% / knights breakthrough +10% / `breakthrough_factor = 0.05` |
| `zin_gd_great_muster` | The Great Muster | men, orcs | `conscription_factor = 0.15`, `land_reinforce_rate = 0.02` | levy and warband org +5 / siege reliability / `cavalry_defence_factor = 0.05` / `combat_width_factor = -0.05` |
| `zin_gd_old_ways` | The Old Ways | elves | `terrain_penalty_reduction = 0.15`, `experience_gain_army_factor = 0.10` | archers soft attack +10% / ballistae +5% / riders speed +10% / `initiative_factor = 0.10` |
| `zin_gd_sun_guard` | The Sun Guard | sun_elves | `army_defence_factor = 0.15`, `army_org_factor = 0.05` | guard HP +10% / scorpions +10% / riders org +5 / `max_planning = 0.10` |
| `zin_gd_warband` | Blood and Warband | orcs, trolls | `army_attack_factor = 0.10`, `land_night_attack = 0.10` | warband attack +10% / catapults +5% / ogres and trolls breakthrough +10% / `org_loss_at_low_org_factor = -0.10` |
| `zin_gd_strength_of_the_wild` | Strength of the Wild | giants, ents, yeti | `army_defence_factor = 0.10`, `attrition = -0.10` | kin defence +10% / hurlers +10% / kin attack +10% / `dig_in_speed_factor = 0.20` |
| `zin_gd_nether_fury` | Nether Fury | demons | `army_attack_factor = 0.10`, `army_morale_factor = 0.10` | Netherborn attack +10% / catapults +5% / Shachihata HP +10% / `breakthrough_factor = 0.10` |
| `zin_gd_grave_muster` | The Grave Muster | Volgan | `army_org_factor = 0.10`, `casualty_trickleback = 0.10` | grave host defence +10% / trebuchets +10% / grave riders speed +10% / `org_damage_multiplier = 0.05` |
| `zin_gd_deathless_tide` | The Deathless Tide | Zol | `army_org_regain = 0.15`, `attrition = -0.20` | deathless defence +10% / none / none / `planning_speed = 0.15` |

XP cost 100, as vanilla. Unit-specific bonuses are written as sub-unit or category blocks in the doctrine, not as country modifiers.

#### 12.3 Land subdoctrines

| Track | Subdoctrines (key: theme) |
| --- | --- |
| Foot | `zin_sub_shield_and_spear` (defence, dig-in); `zin_sub_archer_screens` (archer soft attack, `category_zin_archers`); `zin_sub_levy_drill` (militia org, training time); `zin_sub_skirmish_lines` (speed, recon); `zin_sub_warband_rush` (attack, org loss; orcs, trolls); `zin_sub_forest_ways` (forest attack; elves); `zin_sub_grave_ranks` (grave host org; Volgan) |
| Siege | `zin_sub_siege_trains` (fort attack); `zin_sub_field_engines` (support catapults); `zin_sub_bolt_walls` (ballistae, scorpions); `zin_sub_sappers_craft` (river and fort crossing) |
| Mounted and Kin | `zin_sub_heavy_charge` (knights); `zin_sub_raiding_riders` (speed, supply); `zin_sub_horse_archery` (horse archers); `zin_sub_kin_handling` (monster org and attack) |
| Command | `zin_sub_war_councils` (planning); `zin_sub_hold_the_line` (defence when outnumbered: `dont_lose_dig_in_on_attack`, `recon_factor_while_entrenched`); `zin_sub_long_marches` (attrition, speed); `zin_sub_ambush_and_raid` (night, terrain); `zin_sub_dread` (dark peoples only: `org_damage_multiplier`) |

Each subdoctrine has three rewards. Subdoctrines restricted to a people use `available`.

#### 12.4 Naval and air doctrines

| Folder | Grand doctrines | Tracks |
| --- | --- | --- |
| naval | `zin_gd_command_of_the_sea` (warship battle lines: `naval_damage_factor = 0.10`, `positioning = 0.05`); `zin_gd_oar_and_ram` (galleys and coasts: `screening_efficiency = 0.10`, `naval_speed_factor = 0.05`, `naval_invasion_prep_speed = 0.10`); `zin_gd_corsair_fleets` (raiders: `convoy_raiding_efficiency_factor = 0.15`, `naval_retreat_chance = 0.10`) | `zin_track_galleys` (screen_ship), `zin_track_warships` (capital_ship), `zin_track_raiders` (submarine), `zin_track_sea_lanes` (convoy) |
| air (rule not `none`; the griffin doctrine only under `beasts`) | `zin_gd_wings_of_the_mountain` (dragon pacts; elves: `air_attack_factor = 0.10`, `air_cas_efficiency = 0.10`); `zin_gd_griffin_eyries` (men: `air_agility_factor = 0.10`, `air_range_factor = 0.10`) | `zin_track_griffins` (fighter), `zin_track_dragons` (cas) |

Zol uses `zin_gd_corsair_fleets` only.

### 13. Starting forces and knowledge, 1 Thaw 4A 1748

All forces are at home and at peace. Most armies have little experience: Aoaz has known peace for seventeen centuries.

#### 13.1 Great powers and lore realms

| Country | Divisions | Main templates | Start XP | Navy | Notes |
| --- | ---: | --- | ---: | --- | --- |
| Aenor | 36 | Royal hosts, knights, siege trains; 6 wall garrisons | 0.05 (wall 0.2) | 8 galleys, 4 warships | "Built a strong army" (E) |
| Lerendor | 16 | Northern hosts, sea soldiers | 0.1 | 12 galleys, 8 warships | Fleets guard the strait (P) |
| Coldor | 16 | Northern hosts, cavalry | 0.1 | 6 galleys, 3 warships | |
| Melkgard | 10 | Heavy hosts | 0.2 | 2 galleys | Forts on Coldor border |
| Noris | 14 | Camel riders, hosts | 0.1 | 4 galleys | Camel warriors (E) |
| Stabilo | 12 | Hosts, cavalry | 0.1 | 4 galleys | |
| Gunwyn, Girdon | 8 each | Clan hosts, wardens | 0.3 | 4 galleys each | Fifty years of war ended 4A 1745 (P) |
| Goldoroth | 14 | The King's host in the realm's proportions (K79; 78% men): 7 line hosts, a siege park and 2 levy garrisons of men; 2 warbands, 1 brute host of hired ogres and 1 raider band of the orc clans | 0.3 | 2 galleys | Armed peace with Dondor |
| Dondor | 10 | Brute hosts | 0.3 | 3 galleys | |
| Mirolon | 10 | Hill and line hosts on the passes | 0.3 | 3 galleys | Watches the passes |
| Volgan | 40 | 16 ember warhosts (6 orc warbands, 2 goblins, a Netherborn captain), 8 monster clans (2 trolls, 2 ogres, 3 orcs, 2 goblins), 6 grave hosts, 4 dominion vanguards, 2 ember guards (6 Netherborn), 2 siege parks, 2 ember watches (K112) | 0.4 | 4 galleys | Low intel for others; all inside the Ember Lands. Line battalions: 134 orcs, 52 goblins, 30 ogres, 16 trolls, 44 Netherborn, 52 grave hosts |
| Demon, Dolon, Nezer | 4 each | 2 sworn warbands (5 orcs, 2 goblins, a Netherborn captain), 1 pact guard (4 Netherborn, 2 orcs), 1 goblin watch (K112) | 0.3 | none | |
| Zol | 0 | None at start: the Zol spec raises hosts (template `zin_zol_deathless_host`, 10 deathless battalions) at the rising | — | 3 corsairs (black ships, P) in Zol's waters | The realm is almost empty of the living; nothing stands near another realm's border |
| Magical Forest | 12 | Warden hosts, riders | 0.1 | none | No dragons deployed |
| Gala Elves | 4 | Warden hosts | 0.2 | 3 galleys (elven sails) | |
| Worshipdom | 1 | Valley wardens | 0.05 | none | "Almost no army" (P) |
| Yeldenne | 0 | - | - | - | The castle's guard is the Yeldenne mechanic, not an army; the politics step stops writing the one division it writes today (R3) |
| Selen | 3 | 2 ranger divisions, 1 host | 0.3 | none | Selen's rangers (E) |
| Kingson | 4 | Wall wardens | 0.2 | none | Wall gate |
| Hirolon | 3 | Giant hosts with men | 0.05 | none | |
| Kilinti | 3 | Ent groves with forest archers | 0.05 | none | |
| Hunhun | 4 | Riders | 0.1 | none | Riders of Hunhun (E) |

#### 13.2 Every other country

`divisions = clamp(1 + round(states × 0.6), 1, 18)`; tier B × 1.25 (rounded). Templates come from the people and region (section AI). Coastal countries get `ceil(coastal states / 2)` galleys. Equipment stockpile: 1.2 × need (Volgan 1.5). One military factory line producing the people's main arms at 50% efficiency.

#### 13.3 Technology packages

Every package also knows the Third Age rows of its people (their year values fall under every cap); lost knowledge and exclusive technologies are never in a package. The four dwarf holds add Hall-Delving and Deep Forges (owner decision K51).

| Package | Who | Knows |
| --- | --- | --- |
| Oath | Aenor, Middle Lands men, Aenoro | every tech up to 1745 in arms, mounts (men), engines and walls, camp, naval; lantern wards and field healers |
| Great crowns | Lerendor, Coldor, Melkgard, Noris, Stabilo, Gunwyn, Girdon, Dondor, Mirolon, Goldoroth (a realm of men since K79, with the clans' warband iron, raider mounts, forge-pits and ogre pacts on top), tier B men | as Oath, without lantern wards |
| Island and sea | Maelwen's Isles, Vindael | Great crowns naval set; arms up to 1700 |
| Common men | tier C men | up to 1700 |
| Tribal | Cold Lands tribes, Islands of the South, small island lordships | up to 1650; oared galleys |
| Elves | elven realms | elven arms (to `_1`), forest rangers, elven steeds, wardsong, elven hulls, dragon lore, torsion engines, camp up to 1700 |
| Sunhot | sun_elves | elven arms, Sun Guard, torsion engines, camp up to 1700 |
| Orcs | orc realms | warband iron, raider mounts, catapults, forged steel |
| Kin | trolls, giants, ents, yeti | their kin tech, scouts; giants also mail and catapults |
| Dominion | Volgan | grave binding, necromantic orders, nether pacts, ogre pacts, warband iron, forged steel, plate and mail, torsion engines, riding horses, camp up to 1720 |
| Nether | Demon, Dolon, Nezer | nether pacts, catapults, scouts, sappers |
| Mistake | Zol | deathless tide 1, oared galleys, corsair craft |

Starting grand doctrines (`set_grand_doctrine` in country history, written by the politics step from this spec's package export, §15.7): Shield Wall for Aenor, the Oath, Lerendor, Dondor, Mirolon and Melkgard; Horse and Lance for Hunhun, Noris, Stabilo and Coldor; Great Muster for other men and orcs that are not Goldoroth; Blood and Warband for Goldoroth and Troll Forest; Old Ways, Sun Guard, Strength of the Wild, Nether Fury, Grave Muster and Deathless Tide by people. Naval: Command of the Sea for Lerendor and Aenor; Corsair Fleets for Triton's Islands and Zol; Oar and Ram for everyone else with a navy.

### 14. 3D unit pipeline

#### 14.1 Pilot units

Five Meshy models are in the game since commit `ca01fa3` (`tools/content/modules/units3d.mjs`, files in `gfx/models/units/zin/<asset id>/`). Today each serves its people as the entity `zin_<people>_gfx_infantry_entity`, which the engine shows for the vanilla infantry sprite. Peoples without a model borrow the nearest one (Sunhot elves the elf warden; giants, yeti and ents the troll; demons the revenant).

| Asset id | Sub-units it serves from stage 2 | State |
| --- | --- | --- |
| `zin_men_infantry` | men levy, line infantry, heavy infantry, sea soldiers, hill companies, valley wardens (until their own models) | In game |
| `zin_elves_warden` | all elven and Sunhot foot | In game |
| `zin_orcs_warrior` | orc warbands, goblins (scaled 0.75), Netherborn (until their own model) | In game |
| `zin_the_dead_revenant` | grave hosts (Volgan only) | In game |
| `zin_trolls_brute` | troll brutes, ogres, giant hosts, ent groves, yeti bands (until their own models) | In game |

From stage 2 every ZIN sub-unit has its own sprite (its asset id or the asset it borrows), so `units3d.mjs` also writes the generic `<asset id>_entity` for each model and keeps the people entities until the vanilla infantry sprite is gone. Zol's deathless get their own model later; they never reuse the revenant, because the vault does not tie the two kinds of dead together. Until their model exists, the deathless and the other sub-units without a model show their generated counter only, and the builder records each such fallback in the 3D report (acceptance 14).

#### 14.2 Route (the kit's `hoi4-3d-model-pipeline`)

1. One clean, weapon-free `meshy_input.png` per asset (done for the pilots). No turnaround sheets go to Meshy.
2. Meshy 7 geometry; one supported rig attempt and one action attempt per missing role for bipeds; Blender recovery after that. Non-bipeds (ents, giants if their anatomy fails the rig, dragons, griffins) go straight to Blender.
3. Weapons are separate attachment entities, as vanilla rifles are. Each weapon (spear, sword, shield, axe, bow, club) gets its own approved weapon-only image and Meshy 7 geometry task, by analogy with the kit's firearm route (needs owner approval of the new references, open question 8).
4. Calibrate against the installed vanilla infantry mesh and entity (`generic_western_european_rifle_infantry_mesh`, `infantry_entity`, scale 0.8). Apply entity scale once. Size targets: men, elves, orcs, revenants = vanilla infantry height; trolls 1.6×; Sunhot elves 1.5×; giants 2.2×; ents 2.5×.
5. PDX material audit; `.mesh` and `.anim` export through the locked `io_pdx_mesh`; byte-level reimport proof.
6. Actions for every land unit: `idle`, `move`, `attack`, `defend`, `retreat`, `death`. `training` and `support_attack` reuse `idle` and `attack` until made.
7. Bespoke counters (large and map) matched to the vanilla green counter palette, made by the icon worker from generated art.
8. Sound: selection, movement, attack and death roles from licensed external sources with provenance, as the kit requires, once the owner approves (open question 9); until then the engine's generic sound events by name. No generated audio.
9. Never launch the Windows game. Live evidence comes from the Linux run.

#### 14.3 Naming

| Item | Pattern | Example |
| --- | --- | --- |
| Sub-unit sprite | the asset id | `sprite = zin_men_infantry` |
| Generic entity | `<asset id>_entity` | `zin_men_infantry_entity` |
| Culture entity | `<gfx culture>_<asset id>_entity` | `zin_north_gfx_zin_men_infantry_entity` |
| Mesh | `<asset id>_mesh` | `zin_men_infantry_mesh` |
| Animations | `<asset id>_<action>` | `zin_men_infantry_attack` |
| Weapon entity | `zin_weapon_<name>_entity` | `zin_weapon_spear_entity` |
| Model files | `gfx/models/units/zin/<asset id>/` | |
| Counters | `GFX_unit_<sprite>_icon_medium`, `_medium_white`, `_small` | `GFX_unit_zin_men_infantry_icon_medium` |
| Equipment art | `GFX_<equipment>_medium`, archetype `GFX_archetype_<archetype>_medium` | |

The division's model is its highest-`priority` battalion. Priorities: great kin 700, knights 650, line foot 600, archers 590, cavalry 599, siege 500.

#### 14.4 Graphical cultures

`common/graphicalculturetype.txt` (overridden today) keeps the vanilla list and adds one culture per people: `zin_men_gfx`, `zin_elves_gfx`, `zin_sun_elves_gfx`, `zin_giants_gfx`, `zin_ents_gfx`, `zin_yeti_gfx`, `zin_trolls_gfx`, `zin_orcs_gfx`, `zin_the_dead_gfx`, `zin_demons_gfx`. The politics step assigns each country its people's culture. Each has a `_2d` twin for portraits.

Regional cultures for men (proposed, phase 7): `zin_middle_gfx`, `zin_north_gfx`, `zin_west_gfx`, `zin_east_gfx` and `zin_south_gfx`, for regional dress on men's models. They are added only when their models exist; until then men use `zin_men_gfx`.

### 15. Migration from vanilla: stage 2 of the vanilla removal

This section is **stage 2** of [06_vanilla_removal_and_zero_errors.md](../00_foundation/06_vanilla_removal_and_zero_errors.md) (§5): one build, one Linux run, one commit. It replaces or overrides every row of that spec's §3.3 and the other stage-2 items of §5, so that no generic vanilla military, technology, faction, intelligence, occupation or economy file stays loaded. The equipment, technology, unit, AI template and doctrine folders land together, because each names the others; the other owners' folders land in the same build, because their vanilla files name vanilla equipment and tags.

#### 15.1 What is in the game before stage 2 (commit `ca01fa3`)

- Stage 1 is applied: 34 `replace_path` lines; only the 305 ZIN tags and D01–D75 exist; 349 single-country vanilla files are silenced by comment-only ZIN files (`tools/content/data/vanilla/silenced.json`, `vanilla_silence.mjs`).
- Generic vanilla technologies, equipment, sub-units, doctrines, AI templates, faction goals and rules, naval AI goals, organisations, occupation laws, leader traits and scorers still load. They name vanilla tags: **category B14**, 638 lines in the applied build on 19 October 2026 (exempt up to 650 in stage 1).
- `gfx/entities/zin_vanilla_model_gaps.asset` bridges B11 with clones of three vanilla vehicle entities ("bridge: remove in stage 2").
- `history/units/<TAG>_world.txt` (politics step) holds vanilla infantry templates; country histories `set_technology` vanilla infantry, train, support and recon technologies.
- `NDefines.NTechnology.BASE_YEAR_AHEAD_PENALTY_FACTOR` is set to 0 by the calendar spec until this stage.

#### 15.2 Folders and files of stage 2

Each row is one disposition of `tools/content/data/vanilla/dispositions.json`; this stage moves `currentStage` to 2 and updates each row's `zin` list to the files named here. "Module" is the content-builder module that writes the ZIN files. Every replaced folder ships at least one ZIN file with at least one valid definition (vanilla removal rule 3).

**Warfare (this spec, `tools/content/modules/warfare.mjs` unless noted):**

| Vanilla path | Action | ZIN content |
| --- | --- | --- |
| `common/units` | replace | `zin_men.txt`, `zin_elves.txt`, `zin_sun_elves.txt`, `zin_orcs.txt`, `zin_kin.txt`, `zin_demons.txt`, `zin_dead.txt`, `zin_siege.txt`, `zin_camp.txt`, `zin_great_beings.txt`, `zin_ships.txt`, `zin_air.txt`: every sub-unit of §4, §7 and §8. Every equipment has a sub-unit that uses it (an equipment without one crashes the AI) |
| `common/units/equipment` | replace | `zin_equipment_land.txt`, `zin_equipment_naval.txt`, `zin_equipment_air.txt`, `zin_equipment_granted.txt`: the archetypes of §3 with variants `_0`–`_5`, and the kept keys `convoy`, `train_equipment` and `motorized_equipment` defined in ZIN files |
| `common/units/equipment/modules` | replace | `zin_ship_modules.txt` (§7.2) |
| `common/units/equipment/upgrades` | replace | `zin_upgrades.txt`: hull upgrades (range, reliability, armour) for the ship designer |
| `common/units/names` | replace | `zin_names.txt`: variant name lists per people |
| `common/units/names_divisions` | replace | `zin_names_divisions.txt`: host names per people and region ("First Host of Parim"); Zol's list holds only the ordinal hosts |
| `common/units/names_ships` | replace | `zin_names_ships.txt`: ship names per region |
| `common/units/names_railway_guns` | replace | `zin_names_railway_guns.txt`: one generic list with no entries used (no railway guns exist) |
| `common/units/critical_parts` | keep | Engine parts, re-localised |
| `common/units/unit_modifiers/unit_modifiers.txt` | override | The installed sub-unit modifier list without the entries of vanilla sub-units (52 "Invalid sub unit/category in modifier" lines), generated at build time (rule 5) by `vanilla_removal.mjs`; the two category entries stay |
| `common/unit_tags` | replace | `zin_unit_tags.txt`: the engine's category keys (an identifier list generated from the installed file, rule 5) plus `category_zin_archers`, `_dead`, `_great_beings`, `_monsters`, `_siege` |
| `common/equipment_groups` | replace | `zin_equipment_groups.txt`: one group per workshop of the economy spec (arms and kin gear, bows, armour, mounts, elven arms, engines, wards, hulls, grave and nether arms) |
| `common/technologies`, `common/technology_tags` | replace | `zin_arms.txt`, `zin_mounts.txt`, `zin_engines.txt`, `zin_lore.txt`, `zin_camp.txt`, `zin_naval.txt`, `zin_skies.txt`; `zin_technology_tags.txt` with the folders and categories of §11. The economy spec's re-themed `industry_folder` and `electronics_folder` technologies live in `zin_industry.txt` (written by `economy.mjs`) |
| `common/doctrines/folders`, `/grand_doctrines`, `/tracks`, `/subdoctrines/land`, `/sea`, `/air`, `/special_forces` | replace | `zin_doctrines.txt` in each: §12; the special forces subfolder holds the one hidden subdoctrine |
| `common/abilities` | replace | `zin_abilities.txt`: the engine's generic commander abilities re-themed (for example "Rally the Host", "Forced March"), no tag condition |
| `common/combat_tactics.txt` | override | Same file name: the installed file without its three `JAP` and `SOV` tactics, generated at build time (rule 5), names re-localised |
| `common/raids`, `common/raids/categories` | replace | `zin_raids.txt`: land infiltration raids re-themed as night raids; `zin_raid_categories.txt`: one category. No air, nuclear or paratrooper raid |
| `common/ai_templates`, `common/ai_equipment`, `common/ai_navy/fleet`, `/goals`, `/taskforce` | replace | `zin_ai_templates.txt` (AI section), `zin_ai_equipment.txt` (one design per hull and people), `zin_fleet.txt`, `zin_goals.txt`, `zin_taskforce.txt` |
| `common/unit_leader/00_traits.txt`, `ETH_traits.txt`, `JAP_traits.txt`, `NSB_traits.txt`, `SWE_traits.txt` | override | `00_traits.txt` holds the ZIN commander traits: the generic trait keys the characters spec uses (`ranger`, `ambusher`, `winter_specialist`, `desert_fox`, `cavalry_leader`, `hill_fighter`, `trait_mountaineer`, `organizer`, `inspirational_leader`, `old_guard`, `career_officer`, `trickster`, `defensive_doctrine`, `offensive_doctrine`, `harsh_leader`, `trait_reckless`, `unyielding_defender`, `naval_invader`, `blue_water_expert`, `green_water_expert`, `bold`) written with ZIN names and ZIN values, plus the other generic terrain and skill-gain keys the engine awards, with no tank, air or submarine trait and no specialist advisor trait. The four tag files are comment-only. The eight `00_*_skills.txt` and `SIA_traits.txt` stay (never `replace_path`: it crashes at `map/rocketsites.txt`) |
| `common/scientist_traits` | replace | `zin_scholar_traits.txt`: scholars and artificers |
| `common/synchronized_dynamic_tokens` | replace | `zin_tokens.txt`: ZIN equipment and unit tokens |
| `common/script_enums.txt` | override | Generated from the installed file plus every ZIN archetype in `script_enum_equipment_bonus_type` (rule 5) |
| `gfx/interface/equipmentdesigner/graphic_db` | replace | `zin_graphic_db.txt`: ZIN hulls and dragons. Fixes B11; `gfx/entities/zin_vanilla_model_gaps.asset` is deleted in the same build |
| `gfx/train_gfx_database/generic.txt`, `NSB_generic.txt` | override | `generic.txt`: the installed wagon data and one `default` entry per ZIN train archetype (`train_equipment`), so every wagon-train variant finds a wagon list on the map; drawn like the installed `train_equipment_1` until ZIN has wagon models. `NSB_generic.txt` (trains for seven vanilla tags) is comment-only |
| `history/units` | (replaced already) | `<TAG>_world.txt` OOBs and templates from `start_forces.json` (§13), now written by `warfare.mjs`; the politics step stops writing them |
| `gfx/entities/zin_units.asset`, `gfx/models/units/zin/` | add | `units3d.mjs` (§14) |

**Other owners, same build:**

| Vanilla path | Action | Owner and module |
| --- | --- | --- |
| `common/country_leader` | replace | [Characters](../02_lore/02_characters.md), `characters.mjs`: `00_zin_leader_traits.txt` |
| `portraits/00_portraits.txt` | override | Characters, `portraits.mjs` |
| `common/resources/00_resources.txt`, `common/buildings/01_landmark_buildings.txt` | override | [Economy](02_economy.md), `economy.mjs` |
| `common/military_industrial_organization/organizations`, `/policies`, `/ai_bonus_weights` | replace | Economy, `economy.mjs` (Aoaz workshops) |
| `common/special_projects/projects`, `/project_tags`, `/prototype_rewards`, `/specialization` | replace | Economy, `economy.mjs` (the interim great work) |
| `common/autonomous_states`; `common/factions/goals`, `/icons`, `/member_upgrades`, `/member_upgrades/member_groups`, `/rules`, `/rules/groups`, `/templates`, `/upgrades`, `/upgrades/groups` | replace | [Diplomacy](03_diplomacy_and_factions.md), `diplomacy.mjs` |
| `common/intelligence_agencies`, `common/operations`, `common/operation_phases`, `common/timed_activities`, `common/technology_sharing`, `common/units/codenames_operatives`, `common/peace_conference/ai_peace`, `/categories`, `/cost_modifiers` | replace | Diplomacy, `diplomacy.mjs` (the coup activity needs this spec's arms) |
| `common/intelligence_agency_upgrades/intelligence_agency_upgrades.txt`, `common/occupation_laws/occupation_laws.txt`, `common/resistance_compliance_modifiers/resistance_modifiers.txt`, the four `common/scorers/country` files, `common/modifiers/AAT_`, `BBA_`, `MUN_power_balance_modifiers.txt` | override | Diplomacy, `diplomacy.mjs` |
| `common/bop` | replace | The mechanic specs; until one ships a balance, `vanilla_removal.mjs` writes `zin_bop.txt` with one balance gated to no country (`zin_interim_bop`) |
| The DLC song lists that name vanilla tags (`music/*_songs.txt` of the installed DLC, found by check C3 with tag checking switched on) | override (interim) | [Music and sound](../08_art_and_assets/04_music_and_sound.md) owns `music` from stage 4; until then `vanilla_silence.mjs` lists these files under `extra` in `silenced.json`, so they load as comment-only files. `commonwealth_songs.txt` and `got_songs.txt` are listed since stage 1, because they scope to vanilla tags and name vanilla special projects |
| Country histories (`set_technology`, `set_grand_doctrine`, `create_faction_from_template`, `set_autonomy`) | change | Politics step: ZIN technologies and doctrines from this spec's package export (§15.7), ZIN faction templates and autonomy states (diplomacy spec). A politics test fails a history that names a vanilla technology, doctrine, template or autonomy state |

**Rows of §3.3 outside stage 2.** `common/ai_focuses` and `common/ai_faction_theaters` were replaced in stage 1 (historical path spec, `vanilla_removal.mjs`); `common/operation_tokens` and `common/units/critical_parts` are kept (generic engine data, re-localised), and `common/units/unit_modifiers` keeps its file as a trimmed override. Every other row of §3.3 is in the two tables above.

**Bridges and stubs.** Every bridge marked "remove in stage 2" (`zz_zin_bridge_*` files, `00_zin_engine_hooks.txt` and `00_zin_engine.txt` entries) is deleted in this build; check C4 fails if one remains. Check C3 then reports zero references from loaded files to undefined names.

**Descriptor.** The stage adds the `replace_path` lines of the vanilla removal spec's final descriptor for every folder above marked "replace" (58 lines; 92 in all with stage 1's 34; the three music lines follow in stage 4), written by `vanilla_removal.mjs` from the dispositions data and copied into `mod/zin.mod` by the sync step.

#### 15.3 How stage 2 clears category B14

| B14 source in the stage-1 log | Removed by |
| --- | --- |
| Generic technologies (tag conditions in `allow`, `ai_will_do`) | `common/technologies` replaced |
| Faction goals, rules, templates and manifests | `common/factions/*` replaced (diplomacy) |
| Generic naval AI goals | `common/ai_navy/goals` replaced |
| Generic organisations ("does not match any MIO in database", tag scopes) | MIO folders replaced (economy) |
| Occupation laws | `occupation_laws.txt` overridden (diplomacy) |
| Leader traits (country and unit leaders, including the specialist advisor traits named by `00_traits.txt`) | `common/country_leader` replaced (characters), the five unit-leader files overridden (this spec) |
| Scorers | the four scorer files overridden (diplomacy) |
| Operative code names | `common/units/codenames_operatives` replaced (diplomacy) |
| Song lists naming vanilla tags | silenced until stage 4 (music) |

After stage 2 the error budget is **≤ 13 lines, all B12** (vanilla removal §6): no B11 and no B14 line remains.

#### 15.4 Keep, re-theme only

`common/terrain`, `common/aces`, `common/medals`, the building keys `bunker`, `coastal_bunker`, `naval_base`, `air_base`, `anti_air_building` (names and art from the economy spec), the kept equipment keys, critical parts and unit modifiers. `gfx/entities` stays (buildings need it); no ZIN sprite points to a vanilla unit entity. `common/ribbons/00_ribbons.txt` and `common/unit_medals/00_default.txt` are overridden in stage 3 by this spec (ZIN entries with no vanilla tag).

#### 15.5 People ideas

The ideas in `common/ideas/zin_peoples.txt` (peoples module) give some peoples `army_attack_factor` and `army_defence_factor` (seven lines today). Unit stats now carry that strength. In the same build the peoples module removes those combat modifiers and keeps recruitment, attrition and acclimatisation. People modifiers that stay: yeti `winter_attrition_factor = -0.5`; Netherborn realms (people `demons`) `heat_attrition_factor = -1`, `winter_attrition_factor = 0.5`; orcs `land_night_attack = 0.10`; ents `army_speed_factor = -0.1`; Sunhot elves `recruitable_population_factor = -0.5` (few and huge).

#### 15.6 Order of work inside the stage

1. Data: `tools/content/data/warfare/*.json` (units, equipment, technologies, doctrines, templates, start forces, naval, air).
2. `warfare.mjs` and the other owners' stage-2 files; the dispositions rows; the `replace_path` lines; script enums; the defines (the ahead-of-time penalty restored).
3. The politics step's history changes (§15.7) and `history/units` from `warfare.mjs`.
4. AI templates, strategies, naval designs.
5. Localisation and generated icons; then counters; the 3D sprite entities (§14).
6. Special units and their scripted effects, called by the owning mechanics as they land.
7. Checks C1–C7, the B14 clearance check (§15.3), and the Linux run (L1 start cases, R1–R3, L8 of [01_acceptance.md](../09_validation/01_acceptance.md)) before the commit. If the stage crashes, it is bisected by folder (vanilla removal §5).

#### 15.7 Start packages for the politics step

`warfare.mjs` exports `tools/content/data/warfare/start_packages.json` (country name → technology keys known at start from §13.3, starting land and naval grand doctrines). The politics step reads it and writes `set_technology` and `set_grand_doctrine` in each country history. A builder test checks that every country of the roster has a package and that every key in it is defined.

## Implementation

### Generator data

All warfare content is generated by `tools/content/modules/warfare.mjs` from `tools/content/data/warfare/`: `units.json`, `equipment.json`, `technologies.json`, `doctrines.json`, `templates.json` (AI and history), `start_forces.json`, `naval.json`, `air.json`, `traits.json` (commander and scholar traits), and the export `start_packages.json`. The 3D files are written by `tools/content/modules/units3d.mjs`. The builder writes through the shared atomic rewrite engine. Never hand-edit generated files.

### Game files

| File | Content |
| --- | --- |
| §15.2 tables | Sub-units, equipment, modules, upgrades, names, unit tags, equipment groups, technologies, doctrines, abilities, tactics, raids, AI, traits, tokens, script enums, graphic database, OOBs |
| `common/scripted_effects/zin_war.txt`, `common/scripted_triggers/zin_war.txt` | Shared logic (below) |
| `common/dynamic_modifiers/zin_war.txt`, `common/ideas/zin_war.txt` | `zin_war_great_wall`; `zin_war_deathless_nature`, `zin_war_deathless_softened`, `zin_war_dragon_ally` |
| `events/zin_war.txt` | Namespace `zin_war` |
| `common/on_actions/zin_war.txt` | Startup (rule ideas, start checks) and monthly hooks |
| `common/game_rules/zin_war_rules.txt` | `zin_rule_skies`, `zin_rule_deathless` (group `RULE_GROUP_ZIN`) |
| `common/defines/zin_defines.lua` (warfare block) | Defines below |
| `interface/zin_units.gfx`, `zin_equipment.gfx`, `zin_technologies.gfx`, `zin_doctrines.gfx` | Sprites from generated art |
| `sound/zin_units.asset` | Unit sound events (open question 9; A9) |
| `localisation/english/zin_war_l_english.yml` | All text |

### Scripted triggers

| Trigger | Scope | Meaning |
| --- | --- | --- |
| `zin_is_site_great_wall` | state | The state is a Great Wall state (generated from the map's wall list) |
| `zin_is_region_ember_lands` | state | The state lies in the Ember Lands region (one of the generated `zin_is_region_<key>` triggers) |
| `zin_war_has_deathless_in_state` | state | Zol has divisions with `zin_zol_deathless` in this state |

### Scripted effects

| Effect | Scope | What it does |
| --- | --- | --- |
| `zin_war_feed_deathless` | Zol | Adds `zin_mistake_power × 25` deathless bonds (capped before `zin_zol_rising`) |
| `zin_war_grant_glo_bearer` | country | Adds the bearer equipment, the Host of the Ice template and its division led by Einar |
| `zin_war_grant_dragons` | country | Argument `amount` (temp variable `zin_arg_amount`, flights): adds dragons (3 per flight, `zin_dragon_equipment_0`), raises `zin_dragon_flights` up to 10, grants Dragon Lore and the first air doctrine; or the timed idea `zin_war_dragon_ally` (180 days per flight) when the sky rule is none; fires `zin_war.2`. Implemented in `modules/warfare.mjs` (data `warfare_dragons.json`, constants `zin_warfare`) |
| `zin_war_grant_volgan_presence` | Volgan | Adds the presence equipment and attaches it to Volgan's division |
| `zin_war_remove_volgan_presence` | Volgan | Removes it everywhere |
| `zin_war_grant_great_spirit` | Volgan | Adds one great spirit (max 3) |
| `zin_war_grant_shachihata` | country | Adds one Shachihata (demons, Volgan) |
| `zin_war_build_great_wall` | global | Sets fort levels on wall states and adds `zin_war_great_wall` (used by the builder check and by world systems repairs) |

### Variables and flags

| Name | Kind | Scope | Meaning |
| --- | --- | --- | --- |
| `zin_dragon_flights` | variable 0–10 | country | Dragon flights the country may hold under its pact |
| `zin_war_dragon_pact` | country flag | country | The country has a dragon pact (set by world systems) |

### Events (`zin_war`)

| Event | Purpose |
| --- | --- |
| `zin_war.1` | Hidden, `on_startup`: apply rule ideas (skies, deathless); with `zin_rule_debug_checks` on, assert the start constraints (no Zol unit anywhere, no granted equipment) |
| `zin_war.2` | "Dragons Answer the Call": shown to the receiver of `zin_war_grant_dragons` |
| `zin_war.4` | "Shapes That Will Not Stay Broken": first war against Zol after `zin_zol_rising`; explains that ordinary arms cannot end the deathless |
| `zin_war.5` | "Wards Against Death": `zin_zol_rising` opens the ward techs to men |
| `zin_war.6` | "The Blade Is Broken": on `zin_horos_sword_broken`, swaps the bearer to the shard variant |
| `zin_war.7` | Hidden: on `zin_volgan_body_destroyed`, removes Volgan's presence |
| `zin_war.20` | Hidden monthly: grave-host strain; deathless feed (when the Zol mechanic delegates it) |

`zin_war.3` is unused (§6.2).

### Game rules

| Rule | Options |
| --- | --- |
| `zin_rule_skies` | `dragons_only` (default, R1), `beasts`, `none` |
| `zin_rule_deathless` | `canon` (default), `softened` |

### Defines (warfare block of `zin_defines.lua`)

| Define | Value |
| --- | --- |
| `NDefines.NMilitary.PIERCING_THRESHOLDS` | `{ 1.00, 0.75, 0.50, 0.25, 0.00 }` |
| `NDefines.NMilitary.PIERCING_THRESHOLD_DAMAGE_VALUES` | `{ 1.00, 0.80, 0.60, 0.35, 0.10 }` |
| `NDefines.NMilitary.ENEMY_AIR_SUPERIORITY_IMPACT` | `-0.20` |
| `NDefines.NMilitary.ENEMY_AIR_SUPERIORITY_SPEED_IMPACT` | `-0.15` |
| `NDefines.NTechnology.BASE_YEAR_AHEAD_PENALTY_FACTOR` | `2` (restored from 0; see the start and calendar spec) |

All five exist in the installed `common/defines/00_defines.lua` (checked 19 October 2026).

### Localisation

Short, plain names as in the tables. Descriptions one or two sentences. Bound demons, their tech and equipment use keys whose text is filled only after `zin_afrit_revealed` (scripted localisation shows "Unknown" before). No Afrit, Einendil, Kusven or the retired borrowed names (K78) (names spec checks T1, T2).

## AI

### Templates (`common/ai_templates`)

| Template | People | Role | Target (regiments; support) |
| --- | --- | --- | --- |
| `zin_ai_men_line_host` | men | infantry | 6 line infantry, 2 archers; scouts, sappers |
| `zin_ai_men_levy_garrison` | men | garrison | 4 levy |
| `zin_ai_men_heavy_host` | men | infantry (attack) | 4 heavy infantry, 2 archers, 1 catapult; sappers, catapult company, healers |
| `zin_ai_men_riders` | men | cavalry | 4 cavalry, 2 horse archers; scouts |
| `zin_ai_men_knights` | men | armor | 2 knights, 2 cavalry, 2 heavy infantry; ballista company |
| `zin_ai_men_siege_train` | men | artillery | 2 trebuchets, 2 catapults, 2 line infantry; sappers |
| `zin_ai_men_sea_soldiers` | men | marines | 6 sea soldiers |
| `zin_ai_men_rangers` | men | special forces | 4 rangers; scouts |
| `zin_ai_men_warded_host` | men | infantry (after `zin_zol_rising`) | 6 heavy infantry, 2 archers; wardens, sappers |
| `zin_ai_elves_host` | elves | infantry | 4 wardens, 3 archers; wardsingers, scouts |
| `zin_ai_elves_riders` | elves | cavalry | 4 riders, 2 archers |
| `zin_ai_sun_guard` | sun_elves | infantry | 4 guard, 2 bowmen; scorpions |
| `zin_ai_orcs_warband` | orcs | infantry | 7 warriors, 2 goblins; scouts |
| `zin_ai_orcs_brute_host` | orcs | armor | 2 ogres, 5 warriors |
| `zin_ai_trolls_host` | trolls | armor | 3 brutes, 2 goblins |
| `zin_ai_giants_host` | giants | armor | 3 giant hosts, 1 hurlers |
| `zin_ai_ents_grove` | ents | armor | 3 groves, 2 archers (men) |
| `zin_ai_yeti_bands` | yeti | infantry | 4 bands |
| `zin_ai_nether_host` | demons | infantry | 5 Netherborn; sappers |
| `zin_ai_puvulan_warhost` | Volgan | infantry | 6 orc warbands, 2 goblins, 1 Netherborn; scouts, sappers (K112) |
| `zin_ai_puvulan_monster_clan` | Volgan | armor | 2 trolls, 2 ogres, 3 orc warbands, 2 goblins; scouts (K112) |
| `zin_ai_puvulan_ember_watch` | Volgan | garrison | 2 goblins, 2 grave hosts |
| `zin_ai_dominion_sworn_warband` | Demon, Dolon, Nezer | infantry | 5 orc warbands, 2 goblins, 1 Netherborn; sappers, scouts (K112) |
| `zin_ai_dominion_sworn_pact_guard` | Demon, Dolon, Nezer | armor | 4 Netherborn, 2 orc warbands; sappers |
| `zin_ai_goldoroth_host_line_host` | Goldoroth | infantry (upgrade 2) | 6 line infantry, 2 archers; scouts, sappers (K79: the King's men are the bulk) |
| `zin_ai_goldoroth_host_warband` | Goldoroth | infantry (upgrade 1) | 7 orc warriors, 2 goblins; scouts (the clans' warbands) |
| `zin_ai_goldoroth_host_levy_garrison` | Goldoroth | garrison | 4 levy |
| `zin_ai_goldoroth_host_raiders` | Goldoroth | mobile | 4 orc raiders, 2 warriors; scouts |
| `zin_ai_goldoroth_host_brute_host` | Goldoroth | armor | 2 ogres, 5 orc warriors; scouts |
| `zin_ai_goldoroth_host_siege_train` | Goldoroth | artillery | 2 catapults, 4 line infantry; catapult company, sappers (then the bombard park) |

The AI recruits no new Grave Hosts and no new Dominion Vanguards (K112): the raised dead come from the Dominion's grave musters, and the demons it builds are the captain of each warhost and the sworn realms' pact guards.
| `zin_ai_zol_deathless` | Zol | infantry | 10 deathless (the Zol spec's template `zin_zol_deathless_host`) |
| `zin_ai_zol_crews` | Zol | marines | 6 black ship crews |

Countries next to Troll Forest, the Dark Lands or the Ember Lands add a ballista company to their line host.

### Strategy

- **Peace first.** Until a contract story flag or 1 Thaw 4A 1749, the AI builds only to its starting army plus 10% (`ai_strategy = { type = ai_wanted_divisions_factor value = -50 }` in `common/ai_strategy/zin_war.txt`, enabled before 1 Thaw 4A 1749 and while no contract story flag is set). No AI declares war (the start spec's `zin_start_peace`).
- **Role ratios** by people: men 55% infantry, 15% cavalry, 10% armor (knights), 10% artillery, 10% garrison; elves 60/25/0/15 (archers inside infantry); orcs 70/15/10/5; Goldoroth (its own profile `goldoroth_host`, K79) 60% infantry, 10% each of raiders, brute hosts, siege and garrison; Volgan 50/10/25/15; Zol 100% deathless.
- **Production.** Arms first, then bows or armour, then mounts and engines. Zol never orders deathless bonds (cannot). Elves never order dragons.
- **Zol** keeps all divisions inside the Dead Lands until `zin_zol_rising` (historical path spec). **Volgan** keeps them inside the Ember Lands until `zin_volgan_marches`.
- **Glo's Wave** is the Yeldenne spec's decision; its AI uses it whenever available and Zol's divisions in the target state total at least 4.
- **Dragons.** Elven AI uses dragon flights only on close support in states it owns or borders, unless at war.
- **Doctrines.** `ai_will_do` per grand doctrine: 10 for the people's starting doctrine, 1 for the others, 0 for unavailable ones.
- **Navy.** Galleys patrol and escort; warships form the strike force; corsairs raid convoys. A West Lands AI builds deep-water hulls and cogs only after the Western Crossing mechanic prepares the crossing. `ai_equipment` gives one default design per hull and people.
- **Air.** Under `beasts`, men with eyries keep griffins at 10% of their military production when at war, 0% in peace. Dragons are never produced.

## Acceptance

1. **No vanilla left.** The staged mod defines no vanilla sub-unit, equipment, technology or doctrine key except the kept `convoy`, `train_equipment` and `motorized_equipment`, and no file of §15.2 marked "replace" or "override" loads its vanilla content (vanilla removal checks C1 and C2). The Linux run's `error.log` has no "unknown equipment", "unknown technology" or "unknown sub unit" line.
2. **Stage 2 budget.** After the stage-2 build, the Linux run's `error.log` has at most 13 lines, all in B12; no line matches the B11 or B14 patterns of `tools/content/data/vanilla/baseline_errors.json` (check C6). C3 reports no reference to an undefined name, and C4 finds no bridge marked "remove in stage 2".
3. **Everyone can fight.** A builder test over all 305 countries: each can recruit at least one line template from its people, research at least one technology in every folder it sees, and, if coastal, build one ship; every country has a start package.
4. **Start constraints.** On 1 Thaw 4A 1748: no country at war; no division outside its owner's territory; Zol has no division; no `zin_glo_blade_equipment`, `zin_dragon_equipment`, `zin_volgan_presence_equipment` or `zin_shachihata_equipment` anywhere; the bound-demon tech and unit are invisible to every country (`zin_war.1` with `zin_rule_debug_checks` on, Linux run).
5. **Secret.** Names spec check T2 finds no "Afrit" or Deliverer-as-demon text in any warfare localisation reachable before `zin_afrit_revealed`.
6. **Deathless invariant.** An offline calculator in the builder tests computes division piercing for the best template of every people at tech years 1748, 1755, 1760, 1775 and 1790: every ratio against the deathless armour stays below 0.5; with the bearer of Glo it is at least 1.0.
7. **Deathless in play.** A scenario test (HOI4 Agent Tools scenario tester, then the Linux run): an Aenor host of 10 divisions against 8 deathless divisions for 60 days leaves the deathless with at least 85% strength; one Glo's Wave (Yeldenne spec, later wave) removes at least 50% of the strength in its state.
8. **Research years.** Every tech's `start_year` is between 1500 and 1790; no starting tech shows an ahead-of-time penalty; a 1750 tech researched in 1748 shows one (Linux run).
9. **Doctrines.** Each people sees at least one land grand doctrine; only Zol sees the Deathless Tide; only Volgan sees the Grave Muster (builder test on `visible` and `available`).
10. **Navy and the sea.** A West Lands naval invasion plan to Aenor's coast is invalid without `zin_tech_deep_water_hulls` and valid with it (Linux run).
11. **Skies rule.** With `dragons_only` (default), no griffin unit or tech is visible and a granted dragon wing can be deployed; with `none`, no air sub-unit, air tech or scorpion is visible; with `beasts`, Aenor can build griffins (Linux run, one start per option).
12. **Great Wall.** Every `zin_is_site_great_wall` state has forts at level 5 or more on the Aenor side and the `zin_war_great_wall` modifier (builder test on the staged states and the startup effect).
13. **365-day Linux run.** The AI recruits ZIN templates, produces ZIN equipment and researches ZIN techs; no new error line.
14. **Validation tools.** HOI4 Agent Tools script validation and tech inspection pass; the tech renderer produces a review image of every folder; every sub-unit sprite has an entity or a recorded fallback.
15. **3D pilots.** Each pilot keeps the kit's evidence list (calibration, actions, reimport proof, counters).
16. **Script enums.** Every ZIN archetype named in an `equipment_bonus` is listed in `script_enum_equipment_bonus_type` (builder test).
17. **Resources.** Every equipment cost uses only the six non-Grain resources, and Timber, Horses and Essence each have a consumer (V2; economy acceptance 8).
18. **Crash tests.** The Aenor start (R1) and the eight L1 start cases do not crash with the stage-2 build (vanilla removal rule 8).
19. **Story templates and ids.** Every template of §4.9a is valid (its sub-units exist; its people may use them); `zin_abyss_folk` is recruitable by no country and is created only by the Volgan mechanic's spawn; no sub-unit id of this spec equals a focus or spirit id of any tree (decision F3; the build fails on a collision); `zin_rule_skies` sits in `RULE_GROUP_ZIN` with `dragons_only` as its default (builder test).

## Open questions

All proceed on the labelled proposal; the owner's answers go to [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) (warfare questions and owner short list 13).

1. **The sky.** Dragons only, griffins under a rule, or no air at all? **Proposal, in use:** dragons only by default; griffins under `beasts`.
2. **Orc mounts.** What, if anything, do orc raiders ride? **Proposal, in use:** unnamed "mounts" (the raider line uses the generic mounts equipment).
3. **Dragons and the dark.** May Volgan receive dragons in the Fourth Age? **Proposal, in use:** no route (magic spec).
4. **Gunpowder.** **Owner decision K222 (answer 24, 21 November 2026), superseding K19 (24 October 2026):** nobody has guns at the start; black powder is a late, rare discovery (section 11.8). The text that follows records the K19 implementation, which the K222 change replaced. **Implemented (second error pass, 25 October 2026; design proposed, section 11.8):** bombards and hand-guns, their sub-units and nine technologies, open only to realms with the country flag `zin_gunpowder` (set in the history of the roster's black-powder realms, and given by the delving holds' `powder_offered` event to a realm that buys their powder). Open: whether other routes spread powder (owner question).
5. **Glo after the sword.** **Proposal, in use:** a reduced bearer (piercing 120) after `zin_horos_sword_broken`, as gameplay only.
6. **Two kinds of dead.** **Proposal, in use:** Volgan's grave hosts and Zol's deathless are separate unit families with separate models and equipment, and no stated relation.
7. **Dwarves.** **Proposal, in use:** no dwarven units until the lore places them (owner short list 12).
8. **Weapon references.** **Proposal, in use:** models stay weapon-free until the owner approves separate weapon-only reference images.
9. **Unit sound.** **Proposal, in use:** ZIN units use the engine's generic sound events by name (no audio file is copied or shipped) until the builder's synthesised unit sounds are accepted (A9: sound is synthesised in code from ZIN-written recipes; no samples, library or AI audio; [music and sound](../08_art_and_assets/04_music_and_sound.md)).
10. **Sunhot elves at war.** **Proposal, in use:** their AI defends and joins defensive wars only (AI strategy `avoid_starting_wars` 200 for every Sunhot realm).
11. **Grave-host strain.** **Proposal, in use:** kept (§6.5).
12. **Great spirits as units.** **Proposal, in use:** up to three rare support companies.
13. **Yeldenne's army.** **Proposal, in use:** no divisions; Horos and the castle's protections are the Yeldenne mechanic.
14. **Black ships at start.** Zol starts with three corsairs in its own waters (proposed from the 4A 1744 fishermen's tales), though the Zol spec gives Zol no starting divisions. **Proposal, in use:** the three corsairs.

Settled: Zol's commanders are numbered hosts (S4); dragons use the air layer (S6); Zol and Yeldenne start with no divisions (R3), Zol with its three corsairs only.

## Dependencies

- [Start and calendar](../00_foundation/01_start_and_calendar.md): start date; this spec restores the ahead-of-time penalty.
- [Vanilla removal](../00_foundation/06_vanilla_removal_and_zero_errors.md): this spec is its stage 2; dispositions, checks C1–C7 and the error budget.
- Peoples and politics (00_foundation): people flags and ideas; combat modifiers moved out (15.5); the politics step's history changes (15.7).
- [Map accuracy](../01_map/01_map_accuracy.md), [key sites](../01_map/02_key_sites.md): wall states, fort levels, Ember Lands storms, Mirolon's passes, Dragon Mountain.
- [Start situation](../02_lore/01_start_situation.md): peaceful start, the secret, the Worshipdom's tiny army, the start peace strategy.
- [Characters](../02_lore/02_characters.md): commanders and their traits; country-leader traits (stage 2).
- [Economy](02_economy.md): resources, buildings (eyries, harbours, forts), the industry and electronics folders, workshops, special projects.
- [Diplomacy](03_diplomacy_and_factions.md): factions, autonomy, intelligence, occupation, peace and scorer replacements in the same build.
- [Magic and world systems](04_magic_and_world_systems.md): dragons, the Great Wall's life, the deathless rules, Ember Lands storms.
- [Historical path and AI](06_historical_path_and_ai.md): war timing, peace-first AI.
- [Shared contract](../04_mechanics/00_shared_contract.md) and the mechanics specs: Zol (`zin_mistake_power`, hosts, manifestation), Volgan (`zin_dominion_strength`, presence), Afrit (bound demons, corrupted dragons), Einar's journey (bearer of Glo, the dragon, `zin_einar_bearer_of_glo`), [Yeldenne and Glo](../04_mechanics/yeldenne_and_glo.md) (Glo's Wave), Western Crossing.
- [Focus tree format](../05_focus_trees/00_format_and_compiler.md): research bonuses use the new tech categories; equipment effects use ZIN archetypes.
- 07_interface: technology folder and doctrine GUIs. 08_art_and_assets: icons, counters, 3D pipeline, music (the song lists). 09_validation: Linux run and offline checks.

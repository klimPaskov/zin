# The peoples' systems

**Status:** 53 peoples built in the generator on 27 November 2026, 44 since nine were retired on 4 December 2026 (see Retired peoples) (`tools/content/modules/peoples_systems.mjs`, `tools/content/modules/peoples/<people>.mjs`; 258 decisions and missions, 116 events); not yet applied to the mod or seen in a game run. Every name, number and text is proposed under the Canon Policy. **Design:** [the frame](specs/04_mechanics/peoples/00_framework.md) and one spec per roster people ([index](specs/04_mechanics/peoples/README.md)). **Basis:** owner answers 273, 274, 275 and 284.

## What it does

Every realm of Aoaz runs the system of its people on top of its own focus tree. A system is the people's dealings with land and neighbours: values the realm manages, a decision category with missions, its own events, and its own ways to grow and to quarrel short of war (claims, cessions, subjects, ties, border wars, raids, spreading state values, settling wild land). The creature-kind shared trees (`shared_<kind>`) keep each kind's inner economy; the systems read them and never duplicate them.

Tranche 1 holds the seven largest systems (men, elves, orcs, goblins, dwarves, demons, the dead: 171 realms) in the most depth; tranche 2 holds the other 46 peoples, each with its own verbs on the same frame (one module per people, named after its roster key). Every realm of the roster runs a system.

## The switch

The systems are off in every build unless the build runs with `ZIN_PEOPLES=1` (lead, 28 November 2026): they wait for the probability audit of their AI weights and for the owner's review. Off, `build.mjs` stages none of the module's files, realm life's weekly batch carries no `zin_pp_pulse` line at all, and the story tick has no `peoples` block. Turning them on is one environment variable; removing the switch is the three `peoplesOn` lines in `build.mjs`.

## Retired peoples

Nine peoples leave the panel and the systems and get no look: the Ulazek, Meqqar, Tzurkan, Rundhrem, Groonar, Zhavesh and Lumwen (owner answer 338, whose roster v2 removed their realms or made them men), the Orveil (module `iselwen`) and the Kaar (answer 346). The Ulvkarn, named in answer 338 too, stay by answer 347 as the werewolves of their one small realm (answers 361 and 382), and the Arcanists of Zhen stay as men of a craft guild (answer 343). `RETIRED` in `peoples_systems.mjs` lists the nine; their modules stay on disk, nothing builds them, and a test holds that no category, decision, event, panel mark or Fifth Age stage of theirs is staged. Their Fifth Age stages, panel marks and the Great Maze cosmetic name went with them (the maze flags stay drawn and unused). The Kaar golems become the works of the Tholmis golem-makers, whose system waits for a Tholmis people in the roster. The roster still maps realms to the nine (the world lane's mapping): those realms keep their folk flag and play as their game people with no system of their own.

## How it works, step by step

1. **Start** (`common/on_actions/zin_pp.txt`): every realm gets `zin_folk_<people>` from its roster people (the game people flags `zin_people_<key>` stay as the borrowed kit). Every state gets its land kind (`zin_pp_land_forest`, `_hills`, `_mountain`, `_desert`, `_marsh`, `_plains`) from the majority terrain of its provinces in `map/definition.csv`, because the game has no state terrain trigger; a map change regenerates the flags. Each built people's values get their start, their dynamic modifier and their tiers.
2. **Pulse** (`zin_pp_pulse`, `common/scripted_effects/zin_pp_common.txt`): realm life's weekly batch (`zin_realm_run_batch`, K34) calls it right after `zin_realm_pulse`, so every realm is visited once a month and nothing adds an every-country `on_monthly`. The pulse saves the realm as `event_target:zin_pp_self`, scans its foreign and wild neighbour states into the arrays `zin_pp_nbr` and `zin_pp_wild` (the targets of the state decisions), runs the people's own pulse, then the tied side of every tie the realm carries for another people (tribute paid, homage paid, a wanderer's years).
3. **People-wide layer** (`zin_story_tick_peoples`, a story block of `zin_story_tick`): sets `zin_pp_fifth_age` once an ending flag is set or on 1760.3.1, and runs each people's world layer (today the demons' choice of who holds Ulgoch's favour).
4. **Values** (`zin_pp_<key>_<value>`, 0 to 100): each has an add effect (`zin_pp_<key>_add_<value>`, argument `zin_arg_value`), a refresh that recomputes the variables its dynamic modifier reads, and tiers that set flags and fire events or missions when crossed.
5. **State values** (`zin_pp_<key>_<value>` in state scope): an add effect for any state, own or foreign, a state dynamic modifier while the value is above zero, and flags at the thresholds (`zin_pp_<key>_<value>_<n>`) that the decisions and the spreads read.
6. **Ties** (`zin_pp_<key>_<tie>` with the holder `zin_pp_<key>_<tie>_by` on the tied realm): homage, tribute, the ledger, pacts, a wanderer.
7. **Common verbs**: `zin_pp_raid` (a raid without war, with the victim's answer `zin_pp_common.1` and realm life's Punish the Raiders), `zin_pp_cede_ask` (a cession ask, `zin_pp_common.10` to `.12`, the owner's AI chance passed as `zin_arg_chance`), `zin_pp_settle` (a wild state settled with a core), and per people `zin_pp_<key>_border_war` (`start_border_war` over one state, the people's own win, loss and cancel events; the defender gets `zin_pp_common.30` to `.32`).
8. **Limits**: `zin_pp_fair_target` keeps the verbs off story realms whose wars their stories own (`zin_realm_story_war_side`), off tier A and B realms on the historical path, and off the great powers before `zin_war_of_last_crowns`.

## The seven systems in tranche 1

| People | Values and ties | Decisions and missions | Ways to grow | Ways to quarrel |
| --- | --- | --- | --- | --- |
| Men | fealty; the brand (the Branded); homage; lordships (state flag) | Grant a Lordship, Call the Banners, Hold a Great Court or Call the Clan Moot, Pay the Lords, Charter a Settlement, Swear Homage, Demand Homage, Take Under the Crown's Protection, Send a March Lord or Declare a Blood-Feud, Press a Claim of Blood, The Ride, Letters of Marque, Found a Sea-League, Hire Out the Companies, Take the Brand Deeper; mission The Lords' Revolt | march lords' border wars, homage to protectorate, claims of blood, settlements, the sea-league | homage demanded and refused, raids of riders and sea houses, revolts |
| Elves | kin-memory; song (state); a wanderer | Sing the Grove, The Wood Remembers, The Wood Rises, Send a Wanderer, Join Houses, Call the Kin; mission The Grove Burns | sung woods asked home, wild forest sung full and settled, joined houses, a wood refused twice rising | refusals remembered, the war's toll on memory |
| Orcs | hunger; the chief's standing; tusk-tribute | Raid, Demand the Tusk-Tribute, Challenge the Chief, Blood-Ring Feud, Feast the Holds, Take the Empty Hills, Call the Great Gathering; mission The Hold Turns on Itself | the ring (annexed whole on the free course, bound otherwise), tribute, the Gathering's league, empty hills | raids, tribute refused, refused rings and their feuds, a hungry hold's civil war |
| Goblins | the brood; warrens (state) | Dig Outward, Raid from Below, Undermine, Rise Out of the Ground, Hire Out a Band, Send the Spill to Empty Land, Seep Into Their Cellars, The Cellars Ask for the Land; mission The Spill | rising out of the ground, seepers who ask for the land, settled spill | tunnels found by the deep folk, raids from below |
| Dwarves | depth (state, five levels); the ledger | Delve Deeper, Send a Host Into the Deep, Seal the Deep, Open a Lost Hall, Dig the Stone Road, Sell on the Ledger, Call the Reckoning; for debtors Settle the Account; mission Something Woke Below | lost halls, the Stone Road's league, states paid in reckoning | raids and tunnels written into the ledger, reckonings refused |
| Demons | precedence; the burning (state); pacts | Kindle the Border, Offer a Pact, Call the Burned Land, Take the Burned Land, Bid for Precedence, The Summons; mission A Rival Lord | burned land given up or taken, thralls at the third pact, the Summons | kindled borders, rival lords |
| The dead | the risen; the grey blight (state) | Breathe on the Land, Raise the Field, Take the Silent Land, March Into the Silence, Send the Grey Herald; for the living Burn the Grey Fields, Hold the Vigil, Call for the Lights | silent land given up or taken, the herald's demand | grey seasons, the living's burnings, vigils and lights |

## Tranche 2 in brief

Each module's header names its system; the spec of each people holds the full design. Shared verbs by kind:

- **Spreading state values** (each with its own state modifier and threshold flags): harpies' shriek (over coasts of the same land, across water), tide, kept springs, barrow-land, reed paths, warmth, herd range, the moon-curse, mazes, under-roads, glass, smoke, moth-forest, saplings, roots, fear, ledges, stillness, the brood's web, the mycid web, hidden doors, hedged fields, revel. Each has its people's way to grow it and its own cession ask at the top threshold; several feed on war (smoke, mycid web, barrows) or the season (yeti range, rut, silk season, summer, the moon).
- **Ties on other realms**: storm-tithe, pilots' due, spring-debt and the unforgiven, oaths of the barrows, cures and venom, coven cords, counsel and whispers, debts and masks, tolls (trolls, frost giants), passage (scorpions, moles), commissions and pledges, witnesses, sanctuaries, treaty-stones, wards, lights and ferry clients, thralls, hill-rights, the Nuril's whispers. Ties pay monthly in the tied realm's pulse and turn into tributaries, protectorates, sworn realms or cessions at their thresholds.
- **Seasons and moons**: the frame keeps `global.zin_pp_month` (the game has no month variable); the Ossaruun rut, the moth-folk's silk season, the horse-folk's summer and the revellers' summer and autumn read it; the moon-cursed run and the scorpions and Nuril raid by the weekly magic tick's moon; yeti and ice trolls follow the Cold Lands' deep winter.
- **Modes and cycles**: the Kaar's four orders, the stone giants' sleep, the Sulvaith moult, ice-troll rime, the ents' rousing, the Nuril's shadow and remnant, the Sunhot restraint, wrath and penance.
- **Answers of the living**: categories for realms that carry another people's mark: debts to the dwarves, the dead's grey (burn, vigil, lights), the moon-curse (silver, the hunt), the mycid rings (salting), the blood houses (repay, unmask), and the elves' lighting of the lake against the Nuril.

## The Fifth Age stages

Every system has a late stage (`tools/content/modules/peoples/fifth.mjs`, one function per people, added to the system by `loadPeople`). Its decisions are hidden until `zin_pp_fifth_age` is set and are proposals for the zin-lore lane's Fifth Age (answer 275): nothing forces them, and their AI weights are leans.

Eight names are cosmetic tags with their own flags (`tools/content/modules/peoples/cosmetic.mjs`, flags by the flags v3 pipeline, dd590d6e6): the Free Towns (men, the Charter of Free Towns), the Branded (men, the brand at seventy; dropped when the brand is burned out), the Gathered Holds (orcs), the Under-Kingdom (goblins), the Stone Road (dwarves), the Bridge-Kingdom (trolls), the Moon Kingdom (the bitten) and the Open Plain (the horse-lords). Each sets `ZIN_PP_<NAME>` by `set_cosmetic_tag` and keeps the flag `zin_pp_<people>_<id>_named` beside it.

The frame adds three shared pieces: the old fronts (`zin_pp_war_field`, set in the pulse on every owned state held by an enemy, read through `zin_pp_old_front`), the league invitation (`zin_pp_league_invite`, event `zin_pp_common.40`) and the oath of a sworn realm (`zin_pp_subject_offer`, event `zin_pp_common.41`), both answered by the invited realm with an AI chance passed as `zin_arg_chance`. Counts of tied realms and of states use `collection_size` over an anonymous collection, worded by a custom trigger tooltip.

| People | Stage | Verbs |
| --- | --- | --- |
| Men | the Crown's Inheritance; the Charter of Free Towns | claim and ask for an old front of a men's realm in the Middle Lands; at fealty 90 a council of free towns (spirit) |
| Elves | the Re-greening; the Ending of the Refusal | song spreads into burned or empty Middle Lands without factories; at memory 90 a bond offered to a men's realm that never fought elves (event 90: pact and counsellor) |
| Orcs | the Long Gathering | while the Gathering holds, standing 80 and two tributary holds: every tributary hold annexed; old fronts beside the holds feed the hunger |
| Goblins | the Under-Kingdom | eight foreign states with warrens 80+: claims on all of them; old fronts feed the brood |
| Dwarves | the Stone Road Remade | the Road's leader with every hold of its land on the Road: a spirit, and each hold is offered the sworn oath |
| Demons | the Rim Burns; the Court of Pacts | burning carried into the South Lands' deserts at 40 a time; the Nether at precedence 80 founds a league of its pact-holders |
| The dead | the Grey Tide; the Long Healing | blight along every old front; the living with potent magic heal their land by 20 a year |
| Sun elves | the Noon Charter | restraint 90 and three sanctuaries: a league of the protected |
| Giants | the Moot of Stones | once in the world, every giant realm at name 60: a league of giants |
| Trolls | the Bridge-King | five toll-payers: a spirit and a toll on every neighbour of the land |
| Yeti | the Great Cold Walk | in a deep winter, every five years: range 30 into every neighbouring state |
| Harpies | the Sky-Roads | four coastal roosts and two tithe-payers: a league of harpies and payers |
| Tide halls | the Tide-League | three due-payers: a league |
| Well-keepers | the Healing of the Waters | an old front healed: the war mark goes, roads mend, the springs are kept |
| Barrow-kings | the Old Realm Restored | three oath-sworn crowns: the king crowned (spirit), each crown offered the sworn oath |
| Fen-healers | the Physicians of the Fen | three cure-takers: a guild spirit, every taker cured for five years |
| Salamanders | the Ash Wastes Peopled | warmth along the old fronts, settled or asked at 80 |
| Deer-folk | the Great Herd | crown 90: every lesser herd offered the sworn oath |
| Ice trolls | the Endless Winter | in a deep winter at rime 80: a year's spirit and a cause on every neighbour |
| Moon-cursed | the Moon Kingdom | three own states cursed 80+: claims wherever the curse runs at 40 |
| Blood houses | the Night Court | three masked crowns: a league |
| Horse-lords | the Open Plain | six plains: a spirit and claims on the grazed plains beside |
| Revellers | the Long Revel | four foreign valleys revelling 80+: calm and claims on them |
| Frost giants | the Keepers of All Roads | three toll-payers: a spirit, higher tolls and goodwill |
| Glass-born | the Glass Desert | glass along old fronts and deserts |
| Dune nomads | the Masters of the Dune Roads | three passage-payers: a spirit, every desert realm of the land pays passage |
| Giant smiths | the Great Commission | a whole faction armed at once, every member in debt |
| Griffin-folk | the High Watch | four eyries: a spirit and eyries on every high land beside |
| The reading school | the Archive of the Age | two reader courts: a spirit, readers kept five years more |
| Moth-herders | the Red Silk Road | three buyers: a spirit, silk grows at home |
| Tomb-sphinxes | the Opened Tomb | event 90: speak the answer (wings, less calm) or seal it again (calm, authority, goodwill) |
| Ents | the Re-wooding of the Middle Lands | saplings in empty Middle Lands without factories |
| Tree-folk | the Walking Forest | roots in the old Vale while the groves walk |
| Veiled mothers | the Memory of the Low Country | event 90: give the names back (less fear, goodwill) or keep them (fear beside us) |
| Roka's people | the Envoy of the Abyss (proposal F10) | an envoy to Aenor's court asks for the necklace (event 90: promised back, or a cause) |
| Warders | the Warded League | three warded realms: a league |
| The drowned | the Lost Lands Remembered | event 90: the drowned walk (stillness on the coasts beside) or lie (calm) |
| The devil of Ergos | the Skull War | for whoever holds Ergos once the devil is gone: give the skull to the lava (thralls freed) or keep it (spirit, causes) |
| Web-spinners | the Web Across the Jungle | strands through forest and marsh |
| The Nuril | the Weir Overflows or Runs Dry | shadow 80: every elven house of the land turned; shadow below 20: the remnant grows |
| Mycids | the Rot of the Old Fronts | the web along every old front |
| Gnomes | the Workings Fair | every five years at peace: authority, workings, goodwill and hill-rights |
| Dwarf-goblins | the Slag-Towns | squats of ten years become cores |
| Small folk | the Long Peace of the Hedges | hedges in the empty farmland of the Middle Lands |

## Interactions

- **Realm life:** the pulse rides its batches; raids set its `zin_realm_raided_recently` and `zin_realm_last_raider`, so the victim can Punish the Raiders; a turning orc hold, a spilling warren, a clan moot and a lords' revolt split the realm through `zin_realm_contest_crown` within its S12 tag budget; claims of blood read `zin_realm_match`.
- **The Waking:** Umbravel's blight waits for `zin_waking_1`; Umbravel's Raise the Field adds to `zin_waking_hoard`.
- **The diplomacy spec:** bound holds are `zin_autonomy_tributary_hold`, thralls `zin_autonomy_sworn_realm`, protected crowns `zin_autonomy_protectorate`; the systems' grievance is the dynamic modifier `zin_pp_cause` (the form of realm life's raiders' cause).
- **The Aenor court:** Aenor and its Oath dominions take no part in homage.
- **The Magical Lands mechanic:** Herrodon and Andos Enda never join houses while their feud stands.
- **World magic:** Call for the Lights needs `zin_has_potent_magic`.
- **Across peoples:** a goblin tunnel found by a dwarven hold and a raid on a hold go into the dwarves' ledger (`zin_pp_on_raided`, the tunnel event).

## Hooks for the realm trees

Every value's add effect, every state value's add effect and every tie's add effect is a hook (`out.hooks` of the module lists them per people), with the missions `zin_pp_orcs_turning` and `zin_pp_men_revolt`. Each people's spec names its hooks; the focus lane wires them.

## Icons and pictures

Every picture is a catalog icon of `tools/content/data/presentation-cells.json` until the art pass; the sprites are `GFX_decision_zin_pp_<icon>`, `GFX_decision_category_zin_pp_<people>`, `GFX_modifiers_<modifier>` and `GFX_idea_<idea>` in `interface/zz_zin_pp.gfx`. When the art pass draws a people's own sigil, it replaces `gfx/interface/ideas/zin/<icon>.dds` through a new catalog key and the module's icon names under the same sprite names. Wanted, one per people: the category sigil (named in each spec's Interface section), and the people's event pictures (the events use the generic catalog scenes today: `generic_wilds`, `generic_war`, `generic_court`, `beat_cold_ring`, `beat_out_of_ring`, `grave_muster`, `ember_lands_storm`, `gala_court`, `concord_council`, `beat_lords_welcome`, `beat_traders_road`).

## Validation

- `node --test tools/content/peoples_systems.test.mjs`: every roster people has a spec, every realm its folk flag; no every-country on_action; every built people has its category, decisions, events and dispatched pulse; every decision has an AI weight and an effect beyond a plain modifier.
- `node tools/content/modules/peoples_systems.mjs check [outDir]`: builds the module alone and runs its checks (installed-documentation commands, banned words, Windows-1252, event structure and pictures, modifier names, balanced braces).
- The HOI4 MCP `hoi4.script_validate` (country scope, event targets bound) found no command or scope errors on the generated effects; it leaves native argument blocks unchecked, so the full build and a Linux run remain the proof.
- The build's late gates run over the module's own staged files (engine forms, unowned states, event guards, decision tooltips, retired names, the text scan): no finding. The full content build of 27 November 2026, 23:21, stopped before the module, in `art.mjs` (portrait slicing: `extract_area: bad extract area`), so the module has not yet been through a whole build.

## Simplifications and open items

- Men: lords are state flags, not named characters (the spec's lord generals); claims of blood do not wait five years of the match; the Branded's thrall goes to a neighbouring demon realm only.
- Elves: the wound to the wood is the second refusal, not building in a sung wood; wanderers are a timed spirit, not an elven advisor of a pool; the Refusal's "never wounded a wood" is read as never at war with elves in the Fifth Age.
- Orcs: the Gathered Holds have no horde migration, only the old fronts' pull on the hunger; Goldoroth's Iron Yoke is read (a yoked hold is fed by its overlord's wars and is not challenged or made to pay tribute by other holds) and so is the Moot Fire (goodwill at the fire, `zin_shared_orc_warbands_loyalty`, starves or feeds the hunger by its distance from fifty).
- Goblins: raids in peace use the event raid; at war a band of two goblin battalions has the native raid Undermine the Fort (`zin_raid_goblin_undermine` in `common/raids/zin_pp_raids.txt`, category `zin_night_raids`: the fort in the target province is damaged, the brood fed, the warren under it grown), whose map icons are catalog art until the art pass.
- Dwarves: lost halls are wild highland states, and once a sealed door of Gromatrak has been opened (`zin_deep_door_ever_opened`) a hold may ask back its cored highland from a realm that is not dwarven (Ask Back an Old Hall, likelier from a realm in its ledger); the Stone Road gives a league, not High Road reinforcement; powder is sold by the verb Sell the Powder (the hold's own event to the buyer, two sales a hold), not stolen: the theft of the secret (F18) is an operation for a later pass; the Stone Road Remade does not open a sixth depth.
- Demons: the pact's gift is manpower and a spirit or authority and calm, not a dead rival.
- The dead: the risen grow from blighted states and neighbours at war, not from counted casualties; Raise the Field gives levies and a spirit, and a realm that knows the grave binding (`zin_tech_grave_binding`: Nazerun and Oxur) also raises the risen host: the template "The Risen of the Field" (two columns of four revenants, `zin_the_dead_revenant`, names `ZIN_HOSTS_GRAVE_HOSTS`) is made before the first spawn, two hosts rise at the capital per use, at most eight per war (`zin_pp_dead_hosts_raised`, cleared in peace; constants `dead_host_*`). Umbravel fields Zol's deathless, whose hosts its own mechanic counts, and raises levies only.
- Tranche 2, against its specs: harpies found roosts by cession only (a border war needs a land border), have no storm-ride, and have no native raid (no harpy sub-unit exists for a raid's unit requirement; the warfare lane's units come first); tide-dwellers' wreck-right is a decision while a realm of their land is at war, not counted wrecks; the Kaar's "unled taken" and the maze-folk's capture of generals are not built; the Sunhot wardens are a defensive spirit on the sanctuary, not an expeditionary force; the giant contest compares host sizes and the giants' name, not generals' skill; troll crossings are the passes and causeways of hill, mountain and marsh states (no river data per state); the glass-born's strikes are a monthly roll near the realm, not the storm seas data; Roka's history stays open lore (the Fifth Age stage is proposal F10 only); the Kaar's, the sphinxes', the veiled mothers' and the drowned's stages are one choice event each, an arc for the zin-lore lane to write.
- All: AI weights are first proposals and have not had the probability audit. A cosmetic name's flag is one file, `gfx/flags/<tag>.tga`: the engine prefers a realm's own `TAG_<ideology>.tga` to it, so a realm whose government has its own flag keeps that flag under the new name until the four `<tag>_<ideology>.tga` copies exist (35 men's realms have government flags today).

## Future plans

Next: the People's Ways panel; native raids for harpies and goblins; operations for the reed-serpents; the zin-lore lane's arcs for the stages that are one event today; the four government copies of each cosmetic flag; the probability audit of every weight; a Linux long run that counts each people's verbs (framework acceptance 4).

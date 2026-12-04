# Perils of Aoaz, part 7: plagues, diseases and curses

**Owner decisions:** K110 and D-07. Occasional afflictions strike realms and states: plagues made by dark powers, ordinary outbreaks of disease in cities, rare plagues sent as divine punishment in the manner of the old scriptures, and ancient curses on places, lines and relics. Each has causes that make sense in the world, spread and containment, cures and costs, and ties to the faiths, healers and dark powers. D-06 keeps every one of them local: an affliction starts from a cause and spreads through neighbours, roads, armies and refugees.

## 1. Afflictions: the shared model

### 1.1 Severity and its tiers

An affliction lives on one state with a severity from 0 to 100 (part 1, section 5). Its tier sets its state modifier, which every affliction kind shares, and its kind adds its own clause (section 2 onwards).

| Tier | Severity | State effects (tuning anchors, deliberately heavy) | Realm effects |
| --- | --- | --- | --- |
| Rumour | 1 to 24 | none beyond reports and the chance to grow | none |
| Outbreak | 25 to 49 | local manpower recovery -30%, building speed -20%, local supplies -10% | stability -1% for each Outbreak state, up to -5% |
| Pestilence | 50 to 74 | local manpower recovery -60%, building speed -40%, local supplies -25%, army attrition in the state +15%, state resources -15% | stability -2% and war support -2% for each Pestilence state, up to -10% each |
| Ruin | 75 to 100 | as Pestilence, and local supplies -40%, army attrition +30%, state resources -30%, and the state's manpower falls every tick | stability -3% for each Ruin state, up to -15%, and a refugee wave from the state each season |

**Elves are immune (D-11).** No affliction of this part sickens an elf or is carried by one. An affliction can stand in an elven realm's state only through that state's other peoples, so a state wholly of elves never takes one, and a spread check skips it.

**Deaths.** From Outbreak upward, each tick removes a share of the state's manpower by the severity and the state's people (state-scope `add_manpower` negative, the Peoples of the Realm design's method). The realm records its dead (working name `zin_plague_dead`) for the Chronicle, the achievements and the red necromancers' harvest (part 5).

### 1.2 What moves severity

Severity moves each tick of the realm's chain by factors, never by a fixed step.

| Raises it | Lowers it |
| --- | --- |
| the kind's own driver (section 2 onwards) | time: every kind burns out, faster in small states and slower in great cities |
| a large town or city in the state | physicians, Field Healers in divisions stationed there, a healing order |
| many divisions standing in the state, sieges, the state changing hands | quarantine of the state |
| famine, low supply, a refugee wave arriving | the right cure for the kind (section 7) |
| a people of the state that the kind takes harder (section 1.4) | a people that resists it |
| the dark powers' meter `zin_gathering_dark` for dark plagues | wards and the land's grain for dark plagues |
| neglect: no answer taken for a long time | the realm's faith keeping a festival or pilgrimage against it |

### 1.3 How afflictions spread

Spread is checked each tick of the realm's chain from every affliction state at Outbreak or worse, against its neighbours (`any_neighbor_state` [docs]) and the realm's own named routes. Nothing scans the map.

| Route | Kinds that use it | Chance shaped by |
| --- | --- | --- |
| a neighbouring state | every kind | the tier, the neighbour's towns, the border's quarantine |
| the High Road (the engine's railways, K100) to the next High Road state | city outbreaks | the road's level, quarantine of the road |
| the port's sea lanes: a builder-written table flags the great ports and gives each a short array of lane-partner port states, regenerated with the map | the Harbour Sweat, the Spotted Death, grave-rot by ship (Ithrax) | the port's size, the lane's trade, port closure |
| an army marching out of the state | the flux, camp fever | the number of divisions, whether Field Healers march with them |
| a refugee wave (Peoples of the Realm) | camp fever, the Spotted Death | the wave's size |
| graves and lairs | grave-rot, the Black Bloom | red necromancer lairs, grave grain |
| the Kusmeel coasts only | the grey stillness | Umbravel's rising, landings on the black islands |

A spread across a border touches the neighbour realm and starts its chain (part 1). A spread across the Great Wall uses the barrier rule of part 2, section 3: magic-born afflictions (every dark plague and every divine scourge) cross only at the passes, and ordinary diseases follow roads and seas like any traveller.

### 1.4 Peoples

Each people takes each kind at its own rate. The state's peoples come from the Peoples of the Realm data (the owner's folk and up to two community slots), so the factor is a blend read from the state, never from the map.

| People | Takes harder | Resists | Note |
| --- | --- | --- | --- |
| Goblins | every city outbreak (sickly, short-lived, close foul air, card) | the lung-rot of their warm galleries | card |
| Men | the Spotted Death, the Harbour Sweat | | the measure |
| Elves | nothing | every disease, ordinary fevers and dark plagues alike (D-11): they neither sicken nor carry | an elven state still suffers what an outbreak does to the realm's roads and trade, and its non-elven communities sicken at their own rate |
| Dwarves | the lung-rot | fen-ague, the Harbour Sweat | |
| Orcs and ogres | grave-rot near the Ember Lands | the flux, camp fever | |
| Small folk and gnomes | city outbreaks, if one reaches them | | small folk lands are guarded and excluded from beast raids while their guards stand (bestiary). Fever is not a beast and does reach them |
| Trolls, giants, yeti | the Murrain of their herds | city outbreaks | |
| The dead, the Kaar, krors | nothing | everything | |

### 1.5 Aftermath and respite

When an affliction ends in a state, the state takes a timed respite for that kind (longer after the Spotted Death), and spread checks skip it, so two neighbouring states cannot hand a fever back and forth between two realms' chains. If it ended at Pestilence or Ruin, the state takes *The Emptied Town* (working label) for some years: building speed and resources lower, manpower recovery higher as the countryside refills the town, and folk temper higher where a minority was blamed. The Chronicle entry of a great plague fires at this point. The pattern takes its inspiration from the labour scarcity after the great plagues of history and from survivors spared a second sickness.

## 2. Outbreaks of disease

Ordinary disease needs no magic and obeys no land. Each kind's name is a working label for the names pipeline.

| Kind (working label) | Cause that starts it | Where it takes hold | Its own clause | Its cure |
| --- | --- | --- | --- | --- |
| **The flux** | a besieged town that falls, a host of many divisions in one state for months, famine | towns, camps | army attrition doubled in the state | clean water and physicians. Field Healers |
| **Camp fever** | long wars, prisoners, refugee camps, a capitulation | armies, the roads they march | divisions marching out of the state carry it | Field Healers, quarantine of the camp, burning the bedding (equipment) |
| **The Harbour Sweat** | a great port in a year of heavy trade or of a fleet's return from far seas | ports | spreads to the realm's other ports and to trading partners' ports by sea | port closure, physicians |
| **Fen-ague** | fen-midges in wet summers (bestiary) | fen and marsh states | chronic: rarely kills, cuts manpower and building speed for years | draining (which wakes swamp beasts, part 6), the covens' bark, physicians |
| **Granary fever** | granary rats in a hungry year (bestiary), a stored city under siege | towns with stores | stores and supply fall | burning the stores (supply), cats and ratters (a cheap decision), physicians |
| **The lung-rot** | deep mining in a state of high resources | mining states | state resources -20% while it lasts | rotating the miners (manpower), dwarf deep-craft |
| **The Spotted Death** | a great city with a port, in war or famine, and no other Spotted Death in the world | great cities, then everywhere | the great one: spreads by every route and reaches Ruin in great cities | nothing cures it quickly. Physicians, quarantine and fire slow it, and it burns out after years |

**The Spotted Death is rare by its causes**, not by a timer. Only one stands in the world at a time (a global flag), and it needs a great port city, war or famine, and an outbreak of another kind in the same state reaching Pestilence. In a quiet age it may never come. In a long war it will.

## 3. Plagues made by dark powers

Each is magic-born: it obeys the land's channelling and grain (part 2) and crosses the Wall only at the passes.

| Kind (working label) | Whose | How it begins | What it does beyond the tiers | How it ends |
| --- | --- | --- | --- | --- |
| **Grave-rot** | the Red Wake and Volgan | a red necromancer lair at Roaming (part 5), *Send a Robe Abroad*, Ithrax's ship | the dead of the state rise as a grave band for the nearest red necromancer lair or for Volgan's Musters. A Volgan realm adjacent gains Dominion strength from its dead. Weak in Thin land, strong in grave grain | burning the dead (Burn the Grave-Field), wards, sun-craft, elven song. Physicians slow it and cannot end it |
| **The grey stillness** (hidden before `zin_war.4`, when its text is only the witnesses' account of a sickness on the shore) | Zol, through his servants and his land | Umbravel's rising, a realm's landing on a black island or Šodolôrō (the land itself kills, K89), the Whisperer at Roaming | the living stop eating and walk to the shore. Manpower falls fast. Nothing a physician does helps | wards hold it from spreading. Only potent magic (the six rules) ends it in a state. The Deliverer's healers ease the fear and do not end it. It fades if the coast is abandoned |
| **Pact-fever** | the Nether | a pact made with a demon in the realm (the King of Demons' heralds, *Bargain with the Nether*) whose price comes due | the bargainer's kin and city burn with fever first. The court's advisors may fall sick | paying the pact's price in life (service, tribute, the bargain kept to the letter, the bestiary's reading), or breaking the pact, which ends the fever and lays a curse (section 5) |
| **The Hollowing** | spirit-bleeding (Gektor's circle and its imitators) | a spring-spirit bled in the state (the Hollow Ground scar) | slow sickness of a whole valley, springs failing, crops thin. The state's channelling falls (part 2, section 6) | freeing the spirit (fetch its stone from Gektor), Lifting the Curse, spring-keeping rites |
| **The Black Bloom** | Elzon's old Black Roots, no living master | an uncut Black Roots anchor stirring: a red necromancer working at it (Harrovex), a curse at Grip in the state, the Root-Speaker at Roaming | a creeping rot in crops and soil, grave grain spreading to neighbours, the state's lairs stronger | cutting the anchor (a rite and an army in the state), Lifting the Curse in the state and its neighbours |

## 4. Divine scourges

**What they are.** Rarely, a realm that has done a great wrong is struck by a scourge of the kind the old scriptures tell. Its priests say they know why. The text never settles whether the gods sent it (the sixth rule of magic: the unknown stays unknown, and the gods are never depicted as human, Canon Policy). The world believes it, which is what the mechanics answer to.

### 4.1 Guilt

Each realm carries a hidden guilt (working name `zin_scourge_guilt`), raised by transgressions and lowered slowly by time, penance and good acts.

| Transgression | Guilt |
| --- | --- |
| Harrying a people (the Peoples of the Realm law), more for a people of the realm's own faith | large |
| Expelling a people onto a deadly road (Road Out where the only road is lethal) | large |
| Burning or plundering a shrine, temple or holy grove (Burn the Lair on a holy site, plundering a holy state in war) | large |
| Breaking an oath sworn before the gods: the Writ of the Hearth broken in Aenor's dominions, a sworn pact broken, a treaty of the realm's faith betrayed | medium to large |
| Sheltering a red necromancer, raising the dead, or holding a Red Wake grave-field in a realm whose faith forbids it | medium |
| A pact with the Nether in a realm of the twelve | medium |
| Plundering a tomb or barrow for gold | small, and a curse besides (section 5) |

**How guilt works without a tick (D-06).** A transgression calls one scripted effect (working name `zin_scourge_add_guilt`) from the decision or event that commits it. The effect stores the guilt and the date. Decay is computed whenever guilt is read, from the days since the last change times a constant, so nothing ticks. When an addition carries guilt over the threshold, the effect schedules one hidden country event after a delay shaped by the faith. That event rolls the scourge against the guilt read at that moment, sets the ten-year lock if a scourge falls, and ends. A realm that commits no further wrong never fires it again.

### 4.2 The scourges

| Scourge (working label) | What the realm suffers | Effect direction (heavy) |
| --- | --- | --- |
| **The River Turned** | the realm's great river runs foul and red, fish die, the towns thirst | river states' supply and manpower recovery fall sharply, a city outbreak follows at a high chance |
| **The Darkened Fields** | locust swarms (the dune locusts of the South, the ash-moths of Goldoroth, the fen-midges of the West, by land) eat the harvest | Folk Wares and supply fall realm-wide, famine follows, which feeds every other peril |
| **The Burning Hail** | hail and fire from a clear sky over the capital and its towns | buildings in the capital region damaged, stability falls |
| **The Murrain** | the herds and horses die | cavalry and pack equipment lost, the realm's horses and cattle trade fails, herding peoples' temper rises |
| **The Sores of the Proud** | the ruler and court fall sick | the ruler takes a severe sickness trait, advisors may be unavailable, the heir's health is at risk (the realm-life heirs) |
| **Three Days of Night** | darkness at noon over the realm for three days | stability crashes for a season, the army's organisation falls, every lair in the realm grows a tier |
| **The Barren Year** | no children are born in the realm for a year | manpower growth halted for a year, and the next generation's levies remembered as thin |

**Rarity.** A scourge can strike a realm only when its guilt is high, at most once in ten years, and its chance is shaped by the guilt and by its faith (below). Across Aoaz in an ordinary age one or two scourges fall in a decade. In an age of harrying and broken oaths, more.

### 4.3 Read by the realm's faith

Any realm can be struck (D-15), each reads the scourge through its own gods, and the game never settles whether a god sent it.


Every scourge is read through the realm's faith (roster faiths). A realm of the faiths of the New Gods (the Faith of the Deliverer and the other faiths that follow the twelve) hears its priests name the wrong as an offence to the New Gods. A realm of the Winter Hearth, the Cairn-Faith, the Deep Reckoning, the Kindred Song or any other faith hears its own priests or keepers read the sign in their own way, and the scourge's text uses that faith's register. A realm whose faith is unwritten (`none`) hears it as ill luck and blame, and its answers are fewer. Realms of the grave cult and the Pact-Rite of the Nether take no scourge from the twelve for raising the dead or for pacts, because their faith is the thing the twelve's faith forbids. Their guilt is raised only by what their own faith condemns, such as breaking the Wake or a pact.

### 4.4 Answers

| Answer | Cost | Result |
| --- | --- | --- |
| **Repent** | undo the wrong: revoke the harsh law, return the land or the people, rebuild the shrine, keep the oath. And a ruler's penance (stability now, political power, gold to the temples) | the scourge ends within a season and guilt falls far |
| **Defy** | the priests turn against the crown: stability and war support fall for years, the faith's opinion of the ruler falls | the scourge runs its full course |
| **Blame** | name a scapegoat: a minority people's community, a coven, a foreign envoy, a disgraced minister | the scourge runs on and often grows, the scapegoat's community's temper rises sharply, and the guilt rises with it. The text treats this with grim irony that condemns the ruler who chose it. |
| **Call on the Deliverer** | only in a realm with the Worshipdom's footholds (the Afrit design) | the Houses of the First Light pray, and the scourge lifts at once: his blessings are real (E). The Worshipdom's footholds in the realm rise by one. Before `zin_afrit_revealed` the text is gratitude. After it, the same answer remains and reads differently. |

## 5. Ancient curses

### 5.1 The four kinds

| Kind | Lies on | Depth effects (Shadow, Blight, Grip, Doom) | Ends |
| --- | --- | --- | --- |
| **A curse of the place** | a state | Shadow: rumours and folk temper. Blight: crops and resources -20%, building speed -20%, supply -10%. Grip: manpower recovery -40%, army attrition +15%, channelling -10, every lair in the state stronger. Doom: resources -60%, building speed -60%, manpower recovery -80%, the state nearly empty of the living. | restitution of the wrong, Lifting the Curse, the hedge-wise's long rites. Some only held for an age |
| **A curse of the line** | a ruling house (a country flag and depth) | Shadow: whispers at court. Blight: the heir's health at risk, ruler sickness traits. Grip: succession crises far likelier (realm-life G3). Doom: the line ends, and a crisis of succession follows at once. | restitution, the line's end, a marriage into a house that carries the cure (a story event) |
| **A curse of the relic** | whoever holds a cursed relic (part 3, section 6.4) | as the relic says: a curse on the bearer commander, on the holding realm's line, or calling the relic's old owners | returning the relic to its place, destroying it (losing its power), Lifting the Curse with the relic in the circle's state |
| **A curse of the people** | a community of a people (the wolf-cursed Ulvkarn's *The Curse Spreads*, the stone-gaze) | the curse spreads to neighbouring communities at Grip and above | the people's own route (*Lift the Curse* of the Ulvkarn tree), restitution, a healer who has lifted the kind before |

### 5.2 Curses at the start (proposed)

About thirty curses stand on 1 January of 4A 1748, each from a wrong the lore already holds, and none on an established house without the owner's leave.

| Curse | Kind | Depth | Status |
| --- | --- | --- | --- |
| The scar of the Black Roots in the Cursed Lands (the Veiled) | place | Blight | P (magic reference) |
| The field of Volgan's binding at Dardan, unnamed on the map | place | Doom, held for an age | E battle and binding, P curse |
| The barrows of the Kuthar (Knorskar, Naghkrum, Rhavoth, Sterrotumai, Vorheul) | place, one per barrow realm's border state | Shadow | P |
| The sealed tomb of the Shemaar | place and relic (the King beneath the Riddle's crown) | Grip | P |
| The statue gardens of the Tzorrin | place | Shadow | P |
| The rim of the Abyss, where nobody prays (bestiary) | place | Grip, held for an age | P |
| The old Third Age garrison towns where Elzon's necromancers left hidden cells | place, a few states of Aenor and its neighbours | Shadow | P |
| Halgloch's thin springs | place (the Hollowing) | Blight | P |
| The devils' lairs of the Demonic Mountains and the Goldoroth peaks (bestiary: dead ground) | place | Grip | P |
| The wolf-curse of the Ulvkarn | people, in their host realms | Blight | P |
| The houses of the Rudthel blood nobles | line, on their own houses | Grip | P |
| Line curses written in the realm roots documents (`docs/specs/02_lore/realm_roots/`), where a broken oath or old wrong already stands | line | as written | from those documents only |

### 5.3 How new curses fall

| Cause | Curse |
| --- | --- |
| A broken pact with a being (Peoples of the Realm) | a curse of the place on the pact's state |
| Plundering a tomb or barrow (a decision for gold or a relic) | a curse of the place and often of the relic |
| Scarred Ground in a Strong or Wellspring state (part 2, section 5.5) | a curse of the place at one chance in four |
| A witch lair at Bold or above (part 6) | curses of the place, of herds and fields, or on a lord's line |
| A slain witch or spirit's last word | a curse of the line on the realm whose commander killed it, at a chance by its tier |
| Breaking a Nether pact (section 3) | a curse of the line |
| The Whisperer of the Furviatlon Woods at Roaming | curses of the place drifting into the dark forests of the north |
| A cursed relic taken | its curse |
| The Unrobed's overdraw (part 5) | a curse of the place at Doom |

### 5.4 Depth and the land

Curse depth grows and fades by factors: the wrong unredressed raises it, time and penance lower it, and the land's channelling multiplies both its growth and the strength of rites against it (part 2, section 5.7): Wellspring 1.5, Strong 1.25, Common 1.0, Thin 0.75, Barren 0.5. Restitution and the hedge-wise's patient rites do not depend on the land. So a curse in the Magical Lands is deep and also yields to a strong rite, and a curse in Aenor is shallow and stubborn, and Aenor's answer is to put right the wrong.

### 5.5 Lifting

| Way | Who | Costs | Works |
| --- | --- | --- | --- |
| **Restitution** | the realm that owns the wrong, or its heir | as the wrong: return the relic, rebuild the barrow, keep the oath, free the spirit, pay the coven | always, and fully |
| **Lifting the Curse** (the spell) | realms with `zin_tech_universities` and a Deep Circle | the spell's time and backlash | lowers the depth of every curse in the circle's state and its neighbours by half, ends Shadow and Blight, clears scars and the Marked trait |
| **Wardens' rites** | realms with Wardens or Valley Wardens | a Wardens company in the state, essence | holds the curse at its depth while they stay |
| **The hedge-wise and the cord-mothers** | any realm whose folk include them (Tzaliar of the Cursed Lands is the magic reference's proposed cord-mother) | slow, cheap, years | lowers depth steadily in any land, which makes it the Thin realms' best answer |
| **Elven song** | an elven realm, or an elven Wanderer mission sent by one | the Wanderers' cost | strong in song grain, weak against grave grain |
| **The bearer's end** | | | a line curse ends when the line ends, a relic curse when the relic is destroyed |

Some curses are held for an age: the Dardan field, the Abyss rim, the black islands. They can be held at their depth, never lifted, in the Fourth Age.

## 6. Decisions that answer afflictions and curses

In the Perils of the Realm category (realm-wide) and as targeted decisions on the affected states. Every one has a cost beyond political power.

| Decision (working label) | Scope | Costs and requirements | Effect |
| --- | --- | --- | --- |
| **Close the Roads** | state | High Road throughput and trade through the state, Folk Wares, the state's temper. A division to hold the cordon | spread from the state cut to a quarter |
| **Close the Ports** | the realm's ports | trade, convoys idle, the merchant peoples' temper | sea spread stopped |
| **Burn the Fever Quarter** | state | buildings destroyed, manpower lost, stability. Harsher for Light realms, and a minority quarter's burning raises guilt | severity falls by 40 at once |
| **Send for Physicians** | state | gold, civilian factory time, Field Healers in the state's garrison count double | severity falls each tick |
| **Call the Healers** | state | the healer tradition's own price: the elves' Wanderer mission (elves spec), a sun-craft sanctuary's pilgrims, the cord-mothers' time, a coven's bargain, the Deliverer's healers (footholds) | the kind's cure (sections 2 and 3) |
| **Muster the Grave-Diggers** | state | manpower and camp equipment | the dead buried or burned, the red necromancers' harvest halved |
| **Keep the Festival** | realm | the faith's own festival (K30), stability, gold | severity growth slowed in every state, and a scourge's guilt lowered |
| **The Ruler's Penance** | realm, during a scourge | as section 4.4 | the Repent answer |
| **Plunder the Barrow** | state with a barrow or tomb | an army in the state. A curse and guilt | gold, perhaps a relic |
| **Restore the Barrow** | state with a curse of the place from a barrow | gold, construction, the plundered relic returned | the curse lifted |

## 7. Cures by tradition (summary)

| Tradition | Cures | Weak against |
| --- | --- | --- |
| Physicians and Field Healers | every outbreak of section 2 | dark plagues and scourges |
| Quarantine and fire | every kind's spread | nothing ends by it except granary fever and the fever quarter |
| Hedge-craft, the cord-mothers | fen-ague, curses of the place, the Hollowing | the Spotted Death, grave-rot at Ruin |
| The covens (witches) | fen-ague, granary fever, the flux, at a price | |
| Song-craft of the Kindred, elven Wanderers | grave-rot, the Black Bloom, curses in song grain | everything in grave grain |
| Sun-craft | grave-rot, the flux, fevers of the Noon Road | |
| Temple rites of the twelve | scourges (penance), the stillness's fear (not its spread) | grave-rot |
| Wardens and the Lantern Ward | the grey stillness's spread, grave-rot's spread, curses held | the outbreaks of section 2 |
| The Deliverer's healers | every outbreak, every dark plague except the grey stillness, and scourges, in a realm with footholds, each call raising the Worshipdom's footholds there by one (`zin_footholds`, the Afrit design) | the grey stillness, which they only ease (stability). Design note: the healing is real (E), and its meaning stays behind `zin_afrit_revealed` |

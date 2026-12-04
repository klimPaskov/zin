# Perils of Aoaz, part 2: magic by land

**Owner decision:** K108 and D-08 ([decisions.md](decisions.md)). Magic is strong in the Magical Lands and weak in Aenor and some realms of men, the Great Wall of Aenor is the barrier, and men and wizards can still work magic on the weak side with fewer means. This answers the open question M2 and question 5 of `docs/lore/references/magic_and_wizards.md`: the magic of Aoaz differs by place.

## 1. What is established and what this part adds

**Established.** Elzon was replenished by the Ember Lands and ran down in Aenor because its magic did not replenish him (vault, `The Necromancy of Elzon.md`, `Third Age Canon Register.md`). The Ember Lands sustain necromancy as Aenor's lands do not. The Necklace of the Abyss amplifies Afrit most of all in the prepared magical centre of Aenor. Horos is strongest in his castle. The elves of the Magical Lands were never conquered. The earliest men were more receptive to magic than later men. The Great Wall is a natural range, fortified in places, crossed by armies at three places only (K89). Magic is strong beyond the Wall and weak in the lands of men (K108).

**Proposed here.** A channelling value for every state, the five bands, the grain of each land, the barrier rules of the Wall, the means by which men make up for a thin land, every number, and every in-world explanation of why the Wall divides the two worlds.

The magic reference's working principles stay the frame. M1 (three purses: the worker's strength, a vessel, the place) becomes the formula below. M2 (place matters) is the land value. M5 (overdrawing is the gravest danger) is the price a weak-land worker pays in a strong land. M7 (men make up for the lost gift with knowledge and numbers) is the means score. M8 (magic shows in war as endurance) keeps every effect on organisation, defence, recovery, attrition, supply and detection rather than slaughter. The six rules of magic stand: nothing here is potent magic.

## 2. The channelling of a land

Every state carries a channelling value from 0 to 100 (working name `zin_chan`), set by the builder from the map at build time and written into the start data, so nothing scans the map in play. The value changes only through named causes (section 6).

### 2.1 Bands

| Band (working label) | Value | What it feels like in the world |
| --- | --- | --- |
| **Wellspring** | 80 to 100 | The land answers. A hedge-wise can do here what a magister of Selen could not do at home, and the beasts and curses of the place are older and stronger than anywhere else. |
| **Strong** | 60 to 79 | Workings come easily and hold well. Spirits are close. |
| **Common** | 40 to 59 | Most of Aoaz. A trained worker works, a careless one fails, and a curse lasts as long as its wrong is remembered. |
| **Thin** | 20 to 39 | The lands of men. Workings are slow, small and costly, and a sorcerer needs stones, essence, books and many hands to do what one worker does beyond the Wall. |
| **Barren** | 0 to 19 | Nothing answers. Ground bled dry, ground under Zol's stillness, the inner waste. |

### 2.2 The map of channelling (proposed values)

The builder sets each state's value from its land in the table below, then applies the Wall's gradient (section 3) and the site overrides (section 2.4). The values are tuning anchors.

| Land | Value | Band | Grain | Why |
| --- | ---: | --- | --- | --- |
| Magic Mountains, Herrodon Mountains, Dragon Mountain and its spurs | 90 | Wellspring | song, spirit | The heart of the Magical Lands, where dragons roost and Golbran's home lies on the card |
| The Magical Forest, the Living Forest and the Fallen Forest | 85 | Wellspring | song, spirit | The elves' own living magic, which the Black Roots could not complete (P) |
| The Lustras Hills | 85 | Wellspring | deep | The krors do not die of age, and nothing else lives there |
| The rest of the Magical Lands east of the Wall, the Mushroom Forest included | 70 | Strong | spirit (spore in the Mushroom Forest) | The Magical Lands as a whole |
| The Ember Lands, the Gate of Nafeher and the grey plateau | 70 | Strong | grave | They sustain necromancy (E) |
| The Nether and the Abyss | 75 | Strong | fire | Seat of the King of Demons, Roka's castle |
| The Kherith Isles, the Demonic Mountains, the Goldoroth peaks, Mount Ergo and Mount Argul | 65 | Strong | fire | The devils' lairs and the lava rite |
| The Lands of the Sun and the Noon Road | 60 | Strong | sun | Sun-craft is the Sunhot elves' own (P) |
| The Dark Lands, the East Lands, the South Lands, the Cold Lands, the West Lands | 45 | Common | by site (spirit in the West's spring valleys, deep in the dwarf holds, fire at the volcanoes) | The ordinary land of Aoaz |
| The Islands of the South and the Tritons Islands | 45 | Common | tide | Tide rites and bargains with sea spirits (P) |
| The Middle Lands west of the Wall, the realms of men of the North Lands (section 4) | 20 to 35 by the gradient | Thin | none, or grave where old battle and burial lie | The world of men (K108) |
| The Vale and the Great Lake around Parim | 20 | Thin | none | Where Elzon ran down (E) |
| The Dead Lands, the black islands and Šodolôrō | 0 for the living, 90 for Zol's own | Barren for the living | stillness | Zol's presence since before Aen (E). Living craft fails here, and what is sustained here is Zol's |
| The inner Ashen Waste | 5 | Barren | stillness | Impassable and dead (K89) |

### 2.3 Grain

A land favours some crafts over others. The grain is a state flag (working names `zin_chan_grain_<grain>`).

| Grain | Crafts that work with it | Crafts that work against it |
| --- | --- | --- |
| song | the Kindred's song-craft, wardsong, spirit-craft | necromancy, pact-craft, spirit-bleeding |
| spirit | spirit-craft, hedge-craft, spring-keeping, spirit-bleeding (it has something to steal) | necromancy |
| grave | necromancy, barrow rites | song-craft, sun-craft, healing |
| fire | Fire-Speakers, the lava rite, pact-craft, essence-craft of the forges | tide rites, spring-keeping, temple rites of the twelve |
| sun | sun-craft, healing | necromancy, the grey stillness |
| tide | tide rites, weather-craft and wayfinding | fire rites |
| deep | essence-craft, the Wellspring Rite, delving | weather-craft |
| stillness | Zol's own dead only | every living craft |

A craft working with the grain of its land draws as if the land were one band stronger, up to Wellspring. A craft working against the grain draws as if it were one band weaker. Stillness takes every living craft to Barren.

### 2.4 Prepared and wounded places

A land can be prepared over centuries (M2) and wounded in a day. These sites override the table.

| Site | Override | Who sees it | Canon status |
| --- | --- | --- | --- |
| Parim's prepared centre | Counts as Wellspring for the Graces of the Deliverer only. To every other worker it is Thin. | The anomaly is visible to everyone: in the thinnest land of Aoaz the Houses of the First Light heal the sick, and scholars of Selen cannot say how. Its meaning stays behind `zin_afrit_revealed`. | E that the centre is prepared and that the necklace is strongest there. The rule is P |
| Castle Yeldenne at Mp'E | Strong for Horos. Any foreign worker inside the castle's state draws one band weaker. | Visible | E that Horos is strongest there. Glernaen's protections are P |
| The Gate of Nafeher | Wellspring, grave grain | Visible | P |
| Elzon's empty tower at Nazerun (Oxur) | Strong, grave grain, which the Red Wake keeps | Visible | P, after the K107 design |
| The field of Volgan's binding at Dardan | Strong, grave and stillness both: whatever is worked there is worked over millions of dead | The place stays unnamed on the map (O) | E battle and binding, P rule |
| The Cursed Lands (the Veiled) and the Black Roots anchors | Grave grain over a Thin value | Visible | P |
| The Quiet Fields | Thin, no grain: the curse is lifted, the earth remembers | Visible | P |
| The Zilin Hills of the Worshipdom | Strong for the Graces of the Deliverer only | Hidden meaning, like Parim | P |
| Living forests west of the Wall (the Aenor Forest of the Baelim, the ents' Kilinti, elven groves of the Middle Lands) | One band above the gradient, spirit grain | Visible | P |
| Olodor and the gnome holts | Common, deep grain (the gold-crowned's luck) | Visible | P |

## 3. The Great Wall as the barrier

The Wall is the natural range between the Middle Lands and the Magical Lands (E), fortified in places by the watch-posts of the Accord of the Passes (P), impassable to armies except at the Kingson Pass, the South Pass and the Organ Coast Road (K89).

**The gradient.** The Wall's east face is Strong (70). The Wall states themselves are Common (50). Westward from the Wall the value falls by about 5 for every state of distance, from 35 at the west foot to 20 in the Vale of Aenor, never below 20 in the lands of men and never above 35 west of the Wall except at the prepared and living places. The builder computes the distance once from state adjacency, so the gradient follows the real map and moves when the map moves.

**What the barrier does.**

1. **Magic-born perils cross only at the passes.** A curse of magical origin, a dark plague that is a working, a spirit, and a miniboss whose power is magic spread between the two sides of the Wall only through the three pass states and the Wall states beside them. Ordinary disease, beasts, outlaws and pirates are bound by roads and seas like any traveller. A realm that holds and garrisons a pass (two divisions or more in the pass state, or the Wall Watch's repairs active) closes it to magic-born perils for as long as it holds.
2. **Crossing west weakens.** A worker, unit or miniboss whose power comes from a strong land and who passes west of the Wall works with the land it now stands on. The grave hosts of the Ember Lands already fade far from home (E), and the same fading takes the Magical Lands' wardsingers and spirits in Aenor.
3. **Crossing east strengthens, at a price.** A man of the Thin lands who works beyond the Wall finds the land answering him and draws more than he is used to. That is the overdraw of M5: faster workings and stronger wards, with twice the backlash.
4. **Dragons do not cross the Wall (D-17).** The dragons of Dragon Mountain keep to the magic side of the range. They are rare in Aenor and the lands of men, where most people have only heard of them and some have seen one far off over the peaks. Every dragon peril, the rogue dragon included, stays east of the Wall, and no dragon lair is ever seeded or moved west of it. A dragon flight granted to a realm through the dragon pool of the world magic spec is a matter for that spec, not for this pack.
5. **The Wall is not a wall.** The range does not stop a man with a pack from crossing by a goat path, and smugglers of essence and dragon-scale use the closed Lunhrim Notch. The barrier is the high stone itself, and it bars power as much as it bars armies only at the passes, where the old power of the east runs out through the gaps as water runs through a sluice. That is one in-world reading.

**Why the Wall divides two worlds (proposed beliefs, none established).** Each believer gives a reason, and none of them is the truth the game confirms.

| Believer | What they say |
| --- | --- |
| The elves of the Magical Lands | The lands of men were always thin, and men came west because they could live where the land does not answer. |
| The magisters of Selen | The First Men spent the power of the west, and what is left is the little that grew back. |
| The priests of the Deliverer | The gods gave men faith instead of power, so that men would need them. |
| The dwarves of the Wall range | The stone drinks it. Ask the stone why. |
| The hedge-wise of the Middle Lands | It was never gone. It is quiet, and quiet things are listened for. |

## 4. The realms that count as weak

The owner named Aenor and "some other realms of men". The proposal below counts the lands of men that lie west of the Wall and are ruled by men.

| Group | Realms (roster tags) | Band | Status |
| --- | --- | --- | --- |
| Aenor and the Middle Lands realms of men | AEN, SEL, KON, HNH, KLU, HER, NOL, SFT, FRE, PAZ, ORH, FOT, HRN, ARO, LEI, IFO, ERO, PRL, CUR (grave grain), BLO (living-forest pocket) | Thin | AEN by K108, the rest proposed |
| Kingson | KIN | Thin at its western states, Common in the pass state | P |
| Hirolon, the giants' ring | Hirolon's states | Thin, deep grain in the ring's mountains | P |
| The realms of men of the North Lands | LER, EEK, REN, MOO, KER, TLV, TOL, HEO, MIA, DOL | Thin at 30 to 35, milder than Aenor | D-10 (owner) |
| The other realms of men (Cold, West and East Lands by D-10, and the South Lands and the islands) | as their land | Common | D-10 for the Cold, West and East Lands, P for the rest |

Non-human realms west of the Wall (the dwarves, gnomes, goblins, elves and ents of the Middle Lands) take their land's value, so a dwarf hold in the Thin Middle Lands works its essence-craft in deep grain at Common strength, and an elven grove of the Middle Lands is a living-forest pocket one band above its neighbours.

## 5. What a realm can draw on

### 5.1 The formula (M1 made playable)

A realm's channelling is what its workers can draw on: the land of its capital, blended with the land of its spell circles, raised by its means. Working name `zin_chan_realm`.

- **Land:** the capital state's value, averaged with each spell circle's state value at equal weight.
- **Means** (working name `zin_chan_means`, 0 to 30): the realm's universities and ward-schools (technologies `zin_tech_universities`, Ward-Schools), its licensed wardens (Aenor's Lantern Roll, if opened), a guild of the craft (the Wardsmiths, the Smiths' Guild), a named wizard advisor, a stock of essence above a threshold (the economy's Essence), and vessels: Gektor's bleeding stones and the relics of slain minibosses that are vessels (part 3).
- **The cap of means:** means can lift a realm by at most one band. A Thin realm can work as Common with full means and never as Strong. Only the land gives Strong and Wellspring. This is the owner's rule that men can still do magic in thin lands with fewer means.

The builder writes each realm's starting band into its history. The band is recomputed only when one of its causes fires: the capital moves, a circle is built or lost, or a means changes (a technology, an advisor, a relic, the Lantern Roll). Nothing ticks for it.

### 5.2 Effects on magic units

The magic sub-units are the Wardsingers, Elven Wardens, Valley Wardens, Wardens (support), the Necromantic Order (the red necromancers, part 5), the Grave Host and Grave Riders, the Netherborn and Bound Host, and A Great Spirit. The Field Healers are surgeons and herb-wives and do not draw on the land.

One country dynamic modifier per band applies sub-unit modifiers to those battalions only, using the per-sub-unit modifier family the game documents (`modifier_army_sub_unit_<type>_attack_factor` and its defence and organisation siblings [docs], `documentation/modifiers_documentation.md` 3505 to 3614). Whether the family exists for ZIN's own sub-unit ids is [unverified] and must be confirmed against the generated modifier list before the design relies on it. The fallback, if it does not, is the sub-unit category modifiers on a ZIN magic category, which must then be added to the units' categories.

| Realm band | Magic battalions | Why it matters |
| --- | --- | --- |
| Wellspring | defence +20%, organisation +15%, attack +10% | An elven host at home holds where no other host could |
| Strong | defence +10%, organisation +10% | |
| Common | none | |
| Thin | defence -15%, organisation -15%, and the battalions cost 25% more to train | Aenor's wardens are real and few, and a Thin realm feels it |
| Barren | defence -30%, organisation -30% | |

**Campaigning across bands.** A realm whose magic battalions fight in states two bands below its own band takes the timed spirit *Far From the Wellsprings* (working label): magic battalions organisation -20%, and grave battalions lose strength in the field as Elzon's dead did (E), a monthly attrition the Necromantic Order halves (part 5). A Thin realm whose magic battalions fight in Strong or Wellspring states takes *The Land Answers* (working label): magic battalions defence +15%, and every spell its circles work in those states rolls backlash at twice the weight. A front counter on the realm (working name) is raised by `on_state_control_changed` when the realm gains control of a state two bands below its own and lowered when it loses one, with an early exit for states with no band offset. Both spirits read that counter, so nothing scans the realm's states.

### 5.3 Effects on wizards and scholars

- **Scholars at the circles.** Spell speed follows the realm band through a country modifier on `special_project_speed_factor` (the modifier the scholar traits already use): Wellspring +25%, Strong +10%, Thin -20%, Barren -40%.
- **The backlash of each iteration** reads the circle's own state, because the prototype reward weights can read `var:facility_state` [docs], `hoi4_wiki/special_project_modding.md` 235 to 266 and 380 to 386. Bad weights are multiplied by the circle's land: Wellspring 0.8 for a realm native to that band and 2.0 for a realm two bands below it (the overdraw), Strong 0.9 or 1.5, Common 1.0, Thin 1.25, Barren 1.6. Good weights rise by the same steps in the other direction for natives.
- **Named wizard advisors** (Bastian, Ederine Kordalis and the fourteen practitioners of 4A 1748) keep their traits. A wizard serving a Thin realm adds the realm's largest means step (a named wizard is the best means a Thin realm can have), and a wizard of the Magical Lands serving west of the Wall loses his advisor trait's magic clause while he serves there, which the trait's tooltip explains as the land not answering.

### 5.4 Effects on technologies

The ward, grave and essence-craft lines (`zin_cat_wards`, the grave line, essence-craft) research faster in strong realms and slower in thin ones: Wellspring +20%, Strong +10%, Thin -15%, Barren -30%. A research-speed modifier for a single technology category is [unverified] in the documentation. If none exists, the fallback is a yearly one-use `add_tech_bonus` in the realm's craft category for Strong and Wellspring realms from the channelling chain, and the Thin penalty is dropped rather than faked, which the implementation report must state.

### 5.5 Effects on spells

The spells of the institutions spec are rites worked in circles. Their place now matters twice: the realm band sets the speed, and the circle's own land sets the backlash. A realm that builds its Deep Circle in its one Strong state works faster and more safely than at its capital. In Thin lands, spells can buy their missing means: a decision *Essence for the Circle* (working label) spends essence and civilian factory time to add project progress, the slow, costly, many-handed way of M7.

Scarred Ground in a Strong or Wellspring state can deepen into a curse of its state (part 7) at one chance in four. In Thin states it stays a scar.

**Hallowed Ground** raises its state's channelling by 10 over a year, up to 20 above the land's start value and never above the next band. It is the one way a realm of men prepares its own land, and it takes centuries in the lore and a decade of campaigns in play.

### 5.6 Effects on minibosses

A miniboss whose power is magic (spirits, red necromancers, renegade mages, witches, the Kaar, cursed knights whose curse is their strength, the devils) is as strong as the land under its lair: its menace grows at the land's rate (Wellspring 1.5, Strong 1.25, Common 1.0, Thin 0.6, Barren 0.3 for the living), and its unique division's strength follows the same factor. A beast whose power is its body (Smash, wurghs, coralluses, sea serpents, the Beasts of Umbravel, outlaws, pirate kings) does not care where it stands. A red necromancer who carries his art into Aenor is a lesser threat there than at Nafeher, and a red necromancer who has found an old grave-field in the Cursed Lands has found his own small Ember Lands. Part 3 gives each family's rule.

### 5.7 Effects on curses and cures

Curses deepen faster and hold longer in strong lands and are weaker in thin ones (part 7). The magical cures (song, spring-keeping, sun-craft, the Wanderers, wards against the grey stillness) work at the band of the land where they are worked. Physicians, quarantine, fire and the Field Healers do not depend on the land. So a Thin realm fights a plague with physicians, walls and patience, and a Strong realm fights it with song, and each side envies the other.

## 6. How a land's channelling changes in play

| Cause | Change | Lasts |
| --- | --- | --- |
| Hallowed Ground worked in the state | +10 a year, cap as in 5.5 | Permanent |
| A spring-spirit bled by spirit-bleeding (Hollow Ground scar) | -20 | Until Lifting the Curse is worked there |
| A Blighted Wellspring | -25 | Until Lifting the Curse |
| A curse at Grip or Doom on the state | -10 | While the curse holds |
| A slain Wellspring miniboss (a great kror, a rogue dragon, a spirit) | -5, the land is quieter | Permanent |
| The Black Roots stirring (part 7) | grave grain added | While the Black Bloom holds |
| Zol's rising reaching a state (the Zol mechanic's own flag) | stillness grain added | While Umbravel's dead hold it |
| A Red Wake grave-field consecrated (part 5) | grave grain added | Until the field is burned |

## 7. Presentation

- The state tooltip shows the land's band and grain in one line. The realm's band shows in the Perils ledger (part 8) and in the tooltip of the channelling spirit.
- A **map mode** colouring states by band would show the Wall as the line it is. State-type scripted map modes are [unverified] in vanilla, as the Peoples of the Realm design notes. If the Linux run confirms them, the map mode reads the build-time values, never a runtime scan.
- Text direction: channelling is felt, not measured. Reports speak of what a worker found: the stones that would not warm, the ward that took three nights instead of one, the hedge-wise who came back from beyond the Wall unable to stop her hands shaking. No player text uses a number for channelling. The band names above are working labels for the coding agent and need final names from the names pipeline.

## 8. AI

- AI realms build their spell circles in their strongest owned state when the difference is a band or more.
- A Thin AI realm spends on means (universities, the Lantern Roll, essence) only when it fields magic battalions or runs a spell.
- AI realms of the Magical Lands avoid long campaigns with magic-heavy armies two bands below home unless the Elven Refusal is lifted or their own land is attacked from there.
- Volgan's AI keeps grave hosts on Ember Lands soil unless a Necromantic Order company marches with them.
- The AI's weights are audited in part 8.

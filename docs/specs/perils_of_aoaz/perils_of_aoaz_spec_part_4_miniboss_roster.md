# Perils of Aoaz, part 4: the roster of sixty

**Owner decision:** D-04, about sixty named minibosses, four to six per region. The thirteen regions are the roster's (`tools/content/data/world/roster.json`): the Middle Lands, North Lands, Cold Lands, West Lands, Dark Lands, Ember Lands, East Lands, South Lands, Islands of the South, Tritons Islands, Lands of the Sun, Magical Lands and the Dead Lands.

## How to read the roster

- **Names** are proposed unless marked E. Smash, Roka and Gektor are established names (the owner's cards and the vault). Every other name is the lead's proposal, to go through the names pipeline and the owner's taste (cool, mysterious, memorable, never an echo of another game). Where a name is the people's name for the being rather than its own, it says so.
- **Card** gives the owner's card numbers for carded creatures, which the art follows (K105). Cards 54 and 55 are the Beasts of Umbravel.
- **Tier** I to V (part 3, section 2). **Basis** M is magic (the land's channelling matters), B is body.
- **Meets** are the encounter modes of part 3, section 4: L lair, R roaming raids, C arrival at court, W wakes as a host of its own (part 3, section 4.4). Any miniboss whose Ends include bind, hire, pardon, ally or letters of marque can also join a realm with a unique division or fleet (part 3, section 4.4, recruited minibosses), and every miniboss without W rampages at Waking instead.
- **Ends** are the ways part 3, section 6 allows: slay, drive, bind (by the stances of part 3, table 6.1), seal, bargain, burn, restitution.
- **Relic** kinds: realm (a national spirit), borne (a commander's trait), vessel (means for magic by land), cursed (one of the three with a curse, part 7).
- **Returns** is U for a unique that stays dead, C for a common kind whose name pool refills through common lairs, A for a spirit that returns unless its anchor (named) is cut.
- **Lair** names the land. The map session places each lair in a state of that land, and the builder records the state id. A lair in a realm ruled by the miniboss is marked *realm-lord*: its lair is its own seat, its perils are its raids and its court, and its unique division rises when an army enters its land.
- Every entry is proposed design except where its status column says E.

## The Middle Lands (6)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_thorn_mother | **the Old White** (the Selen rangers' name) | carded, an elder tzikor, cards 2 and 3 | II, B | a sunny clearing of the Aenor Forest's edge in the Selen Weald | L, R | slay, burn | realm: Redbark venom for the realm's rangers and archers | U |
| mb_ghellar | **Ghellar** (the reed-wardens' name) | carded, a great corallus, cards 64 and 65 | III, B | the Saeton reeds on the Great Lake's south-east shore | L, R | slay, drive, bargain (the corallus-wardens' toll) | borne: a war-cloak of corallus hide | U |
| mb_rustmane | **Rustmane** | carded, a wurgh pack-mother, cards 15 and 16 | I, B | the herd roads of the southern Vale | L, R | slay, drive, bind (orc and goblin realms break her pups) | trophy only | C |
| mb_harrovex | **Harrovex** | dark servant, a red necromancer (man), part 5 | III, M | a Black Roots anchor in the Cursed Lands (the Veiled) | L, R, C, U | slay, seal, bind (Shadow), W | vessel: his bone rod | C |
| mb_calvaine | **Merrod Calvaine** | fallen mortal, an outlaw warlord, a disgraced Aenoran captain | II, B | a ruined toll-keep in the Kingson gorge | L, R, C | slay, bind (pardon or hire) | borne: the captain's sash of the old Guard | C |
| mb_thale | **Corvanne Thale**, called the Unlicensed | fallen mortal, a renegade mage, a magister of Selen who took books from the Lantern Roll | II, M | a hidden study in Selen's hill country | L, C | slay, bind (pardon, hire), seal | vessel: the stolen books | C |

- **The Old White** flowers out of season where men died in the wood, the rangers say, and their woodcutters will not cut there. She walks into the cleared land in dry summers. Fire ends her and burns the clearing's timber with her.
- **Ghellar** has outlived several generations of the wardens who watch for her. She takes ferrymen and cattle, and the Saeton towns have paid her wardens for longer than they have paid their lords.
- **Rustmane** leads a pack that eats whole herds. The herders of the Vale say she has tasted a man, and the truth is that she eats anything.
- **Harrovex** is the Red Wake's man in the Cursed Lands: he has found an anchor of the Black Roots that the War of Unbinding missed, and in its grave grain he raises more than any red necromancer should west of the Wall. Part 5.
- **Merrod Calvaine** held the gorge for the crown until the crown forgot to pay him. Now he takes the toll himself and calls it back pay.
- **Corvanne Thale** was the best ward-scholar of her year and was refused a licence. She took the books she was refused. She will offer her craft to any realm of men that shelters her, and Aenor's wardens want her back.

## The North Lands (4)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_ninth_mound | **the Knight of the Ninth Mound** | fallen mortal, a cursed knight sworn to a barrow-king of Knorskar | III, M | the moor roads below the barrows of Knorskar | L, R, C | lift the curse (Light), take him as he is, seal | cursed borne: the barrow-oath ring | U |
| mb_hollowback | **Old Hollowback** | carded, a forest troll, cards 58 and 59 | II, B | the shaded fells of the Heodwa Lands | L, R | slay, drive, bargain (meat) | trophy: troll silver | C |
| mb_saltcourt | **Ottrem Saltcourt** | fallen mortal, a pirate king of the Leren water | III, B | a hidden cove on the Leren water's northern shore | L, R, C | slay (naval hunt), bind (letters of marque) | realm: his charts of the strait | C |
| mb_grey_ride | **Hask of the Grey Ride** | common kind, a wolf-cursed warleader of the Ulvkarn | II, M | the forests of Lerendor's interior | L, R, C | slay, lift the curse, shelter (Light), hire | trophy | C |

- **The Knight of the Ninth Mound** swore to defend a barrow-king's mound and died defending it, and the oath did not let him go. He rides the moor road at night and asks travellers whether the king still sleeps. A Light realm can lift the oath and gain the most loyal commander in the north.
- **Old Hollowback** is called that by the shepherds for the stone hump on his back where the sun caught him once.
- **Ottrem Saltcourt** sells protection to the strait's merchants and robs those who do not buy it. Lerendor's fleet has hunted him for years.
- **Hask of the Grey Ride** was a shepherd's son. The Ulvkarn's moon-bond took him, and the event *The Shepherd's Son* of the Peoples of the Realm design is his first appearance.

## The Cold Lands (4)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_thaw_breaker | **the Thaw-Breaker** | common kind, a king of the Koldrok ice trolls | III, B | the Fandan Ice | L, R, U | slay (deep winter hunts fail), bargain (the meat-toll), W | realm: the Long Dark's strength | C |
| mb_under_ice | **the Under-Ice** | great beast, the greatest of the glaciers' ice-borers | IV, B | a glacier of the Coldor Mountains | L, R | slay, drive | realm: the borer's tusk-plates | U |
| mb_kaldrun | **Kaldrun of the High Road** | fallen mortal, a frost giant of the Tiruun outlawed by his own holds | III, B | the herd road over the Coldor passes | L, R, C, U | slay, bind (hire), bargain (the toll), W | borne: his thrown stone | U |
| mb_drowned_voice | **the Drowned Voice of Halgloch** | dark servant of no master, an angered spring-spirit of the Chalgwyn, bled by Gektor's circle | II, M | the spring valley of Halgloch | L, C | restitution (free its stone from Gektor), seal, bind (Gektor's circle) | none | A: its stone in Gektor's collection at Sempos |

- **The Thaw-Breaker** comes down when the ice is hard and goes back when it softens, and every Cold Lands realm knows whether a winter is a troll winter.
- **The Under-Ice** breaks up through a glacier's road under a caravan. Nobody has seen its whole body.
- **Kaldrun** was cast out of the giant holds for taking more than the tolls allow, and he still takes them on the one road the herds must use.
- **The Drowned Voice** is what was left of Halgloch's spring when Gektor's hirelings took its spirit into a stone. Halgloch's springs have run thin since, and the voice is heard at night asking for itself back. It connects the Cold Lands to Gektor's West (*Gektor's Errand*): a realm that fetches the stone from Sempos and frees it ends the peril and angers Gektor.

## The West Lands (5)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_gektor | **Gektor** (E) | carded figure, the sorcerer-chief, cards 56 and 57 | IV, M | *realm-lord*: Sempos | C, U | war on Sempos only. Bargain (errands), W | vessel: the bleeding stones | U |
| mb_cordwife | **Grenna Cordwife** | common kind, a witch of the Ulazek covens | II, M | the fens of the Kulolo fords | L, C | slay, shelter (a healer), hire, burn | vessel: her cord-reckoning | C |
| mb_kulolo_drowner | **the Kulolo Drowner** | great beast, the oldest ford-pike of the western fords | II, B | the Kulolo fords | L, R | slay (harpoon crews), drive | trophy | U |
| mb_cadrith_moel | **Cadrith Moel**, called the Hill-Baron | fallen mortal, an outlaw warlord of the Ronbo basin | III, B | a hillfort above the Ronbo basin | L, R, C, U | slay, bind (pardon, hire, ally), W | realm: the hillfort's muster roll | C |
| mb_clay_sentinel | **the Clay Sentinel of Werlendor** | common kind, a masterless clay golem (luumkaar) of the Kaar | III, M | a ruined guild-hall of an order that made it and died out | L, R | slay, bind (binders), seal | vessel: its heart-clay | C |

- **Gektor** is established: a sorcerer-chief who traps and bleeds lesser spirits, friendly and very sure of himself, with a dreadful memory, and his claim to kill Great Spirits is a boast. He is met through *Gektor's Errand* and the Bleeding Stone. Every bled spirit of this roster (the Drowned Voice, the spring-spirits of part 6) can lead to him.
- **Grenna Cordwife** keeps the cord-reckoning of the fen folk and knows cures that the physicians of Gunwyn do not. Her price is always something the realm did not expect to pay.
- **The Kulolo Drowner** is a ford-pike so old that it takes horses at the crossing.
- **Cadrith Moel** offers his sword to whoever rules the basin, and the basin has changed rulers often.
- **The Clay Sentinel** was made to keep a guild-hall and keeps it still, against everyone, because the order that gave it its last order is gone. A binder can give it a new one.

## The Dark Lands (5)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_smash | **Smash** (E) | carded figure, king of the forest trolls of the Troll Forest, cards 13 and 14 | V, B | *realm-lord*: the cave of Holos in the Troll Forest | R, U | slay (only by a great host and a long campaign in the forest), bargain (Bordon's meat), W | realm: his iron cuffs | U |
| mb_drokhar | **Drokhar the Unbranded** | fallen mortal, an orc raid-chief cast out by the Warking | II, B | the moors under the Goldoroth Mountains | L, R, C | slay, bind (hire, ally) | borne: his unbranded shield | C |
| mb_morruzh | **Morruzh** | carded, a devil of the Goldoroth peaks, cards 45 and 46 | IV, M | the Goldoroth peaks | L, R | slay (it returns only by the lava rite with its skull), bind (the lava rite's keepers) | realm or cursed: its skull, which must be kept from the lava | U, or by the lava rite |
| mb_smoke_goldoroth | **the Smoke over Goldoroth** | common kind, an ash wraith of the Zhavesh | II, M | the ash-falls of Goldoroth's iron hills | L, R | seal, slay (wards), bargain | trophy | C |
| mb_ghorrax | **Ghorrax** | dark servant, a red necromancer (orc), Volgan's envoy at the Warking's court | III, M | the Warking's court (as a guest) and a grave-field on the Dark Lands moors | C, L, U | part 5, W | vessel: his bone rod | C |

- **Smash** is established as the card gives him: the height of a hill, iron cuffs on his wrists, slowly turned to stone by sunlight, so he keeps to his cave by day and walks at night to smash castles and villages. His night raids reach Bordon and every realm on the forest's edge. When an army enters his forest, he wakes (the bestiary's proposed story grant), and his realm's unique division is the Night Walk of Holos. The forest's sun-weakness is his one weakness: hunts in high summer fight him at his worst.
- **Drokhar** refused the Warking's brand and took his band onto the moors. He raids for whoever pays and for himself when nobody does.
- **Morruzh** is a devil, bound to its body and killable, and it returns only through the lava rite with its skull. A realm that slays it must decide what to do with the skull: keep it from the lava (a cursed relic of great power), destroy it (the devil is gone for good), or sell it to a lava-rite keeper (who will bring it back).
- **The Smoke over Goldoroth** is the ash-wraith that the iron hills' miners blame for every lost gallery.
- **Ghorrax** speaks for Volgan among the orcs. Part 5.

## The Ember Lands (6)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_roka | **Roka** (E) | carded figure, king of the Abyss, cards 8 and 10 | V, B | *realm-lord*: his castle in the Abyss | C, U | slay (only in the Abyss, by a great host), bargain, W | realm: his stone hammer | U |
| mb_many_mouths | **the Many Mouths of Mohelin** (the reed-serpent folk's name) | great beast, the eldest of the Hiravorn, the many-headed serpents, hosted in Mohelin's fens | IV, B | the fens of Mohelin | L, R | slay (every head must fall, a long hunt), bargain (the reed-serpent folk's offerings) | realm: its scales | U |
| mb_ozhrath | **Ozhrath** | carded, a devil of the Kherith Isles in the Sea of Lava, cards 45 and 46 | IV, M | the Kherith Isles | L, R | slay (the skull, as Morruzh), bind (lava-rite keepers) | as Morruzh | U, or by the lava rite |
| mb_ember_herald | **the Ash-Tongued** (the Mirolon watch's name) | carded, a demon raider of the Nether, cards 47 and 48 | III, M | the Burning Shore of the Nether | L, R, C | slay, bargain (a pact, priced in life) | cursed borne: its fire-gauntlet | C |
| mb_smoulder | **the Smoulder** | dark servant, a lesser spirit in the red robe, part 5 | III, M | the grave-fields on Halia's border with Puvulan | L, R, U | banish (returns), cut its anchor, W | none | A: its binding-name in the ring at Nafeher |
| mb_unrobed | **the Unrobed** | dark servant turned heretic, a greater sorcerer of green magic, part 5 | IV, M | a hidden tomb under the Nezer hills | L, C, U | slay. The Red Wake hunts him too | vessel: his green-lit lantern | U |

- **Roka** is established: very strong, rhinoceros-headed, in black plate under a deep-blue cape, with a stone hammer that crackles with blue light and sends a shock through the ground. He wore the Necklace of the Abyss until Afrit's thief took it. Nothing in the vault binds the Abyss to Volgan, so the Abyss folk come to anyone only by a story event (a bargain or a wrong done to the Abyss). His perils are his people's raids from the rim and his court's bargains. What the theft cost him stays open (V5).
- **The Many Mouths** sleeps in the fens of Mohelin, where the reed-serpent folk leave it offerings, and wakes when the offerings stop.
- **Ozhrath** is the eldest devil of the Kherith Isles and many of the devils serve Volgan (card). It raids the coasts of the Sea of Lava when the Dominion's musters call.
- **The Ash-Tongued** is a demon that steps from one place to another without crossing between (card). It offers pacts at the Mirolon watch-posts, and Mirolon's watch knows the price.
- **The Smoulder** and **the Unrobed** are part 5.

## The East Lands (5)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_oldest_barzoth | **the Oldest of Barzoth** | great beast, the eldest masterless iron golem (barzkaar) of the Kaar | IV, M | a sealed foundry below Barzoth | L, U | slay, bind (binders), seal, W | vessel: its iron heart | U |
| mb_daghmur | **Daghmur of the Rift Road** | carded, an ogre chief of the Reeto Heights, cards 21 and 22 | II, B | a cave above the Rift Road | L, R, C | slay, bind (hire), bargain | trophy | C |
| mb_esseryn | **Esseryn the Unbonded** | dragon, a rogue dragon that left the roosts' bond | IV, M | the eastern downs | L, R | slay, drive, returned to the roosts (an elven realm only) | realm: dragon-scale (never a dragon flight) | U |
| mb_haddun | **Haddun Qessar**, called the Well-Taker | fallen mortal, a caravan-master turned raider of the Sand Road | III, B | a seized oasis of the Seven Wells | L, R, C, U | slay, bind (hire), bargain, W | realm: the Seven Wells' water-rights | C |
| mb_argul_watcher | **the Watcher on Argul** | carded, a devil of Mount Argul above Pornivior, cards 45 and 46 | IV, M | Mount Argul | L, R | slay (the skull), bind (lava-rite keepers) | as Morruzh | U, or by the lava rite |

- **The Oldest of Barzoth** still keeps the order it was given before Barzoth's makers died, and nobody living knows what the order was.
- **Daghmur** is fat, half-blind and cleverer than the caravan-masters who hire him, and the Reeto ogres are hired by the caravan realms of the East (the bestiary's *Hire Reeto Ogres*).
- **Esseryn** takes cattle on the eastern downs, on the magic side of the Wall, which no dragon crosses (D-17), and the roost-keepers of Yavieth say it never forgets a name. It serves no one (D-12). An elven realm that returns it to the roosts raises its roost bond. Any other realm that slays it angers every elven realm for a generation. Dragons form no country, and Esseryn never becomes anyone's dragon flight.
- **Haddun Qessar** took one well of the Seven Wells and now charges every caravan that crosses.
- **The Watcher on Argul** watches the road to Pornivior, and Pornivior's men leave the mountain alone.

## The South Lands (4)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_old_mountain | **the Old Mountain of the Sands** (the caravan-masters' name) | carded, a great sand golem (hoolkaar), cards 7 and 11 | IV, M | a golem cave of the Noris Desert's northern edge | L, R | bargain (gold at the cave mouth), seal. It cannot be hunted | none, because it cannot be slain | U |
| mb_ruzhaq | **Ruzhaq of the Night Marches** | common kind, a raid-lord of the Suunaq scorpion nomads | II, B | the dune roads | L, R, C | slay, bind (hire), bargain (caravan tribute) | trophy | C |
| mb_sun_herald | **the Herald of the Noon Fire** | dark servant, a pact-herald of the King of Demons | III, M | a demon household at the Sun Desert's edge | C, L | slay, bargain (a pact) | cursed borne | C |
| mb_riddle_king | **the King beneath the Riddle** | fallen mortal, a cursed king sealed in a tomb that the Shemaar guard | III, M | the sealed tomb in Shemaar's land | L, C | lift the curse, seal, slay | cursed realm: his crown | U |

- **The Old Mountain** is peaceful until disturbed and then very angry. The decision *Mine the Southern Sands* (bestiary) reads the southern gold as golem gold, so every realm that mines it raises this golem's menace.
- **Ruzhaq** raids the caravans at night and sells them safe passage by day.
- **The Herald of the Noon Fire** carries the King of Demons' offers into the south. His pacts bind the living, and the souls of the dead remain Zol's (E).
- **The King beneath the Riddle** asks every robber who opens his tomb the riddle the winged guardians keep, and none of them has answered it.

## The Islands of the South (4)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_marrenga | **Tavu Marrenga**, called the Reef Queen | fallen mortal, a pirate queen of the southern reefs | III, B | a reef anchorage among the Howan pearl beds | L, R, C | slay (naval hunt), bind (letters of marque) | realm: the pearl charts | C |
| mb_old_breaker | **Old Breaker** | great beast, the eldest boat-breaker whale of the south | III, B | the waters off Enhis Is Rond (coastal state) | L, R | slay (harpoon fleets), drive | realm: its ivory | U |
| mb_kea_singer | **the Singer of Kea Sound** | common kind, a singing sea-siren of the Halgairi | II, M | the rocks of Kea Sound (coastal state) | L, R | slay, seal, bargain | trophy | C |
| mb_ithrax | **Ithrax of the Black Sail** | dark servant, a red necromancer (goblin) on a plague ship, part 5 | III, M | a ship's anchorage that changes each year | R, C, U | part 5 | vessel | C |

- **Tavu Marrenga** takes pearl-ships and ransoms their divers. Her fleet is the only one the southern pearl-realms fear more than storms.
- **Old Breaker** is the great toothed whale the bestiary calls the boat-breaker, so old its back is grown over like a reef.
- **The Singer of Kea Sound** calls fishers onto the rocks. Kea's small folk have kept their boats home for a generation.
- **Ithrax** sails a ship that carries grave-rot from port to port. Part 5.

## The Tritons Islands (4)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_orsan_dell | **Orsan Dell**, called the King of Nine Keels | fallen mortal, a pirate king of the Tritons sailors | III, B | a fortified skerry of the Seite Islands | L, R, C, U | slay (naval hunt), bind (letters of marque) | realm: his nine keels' charter | C |
| mb_green_coil | **the Green Coil** | carded, the elder sea serpent, cards 6 and 12 | IV, B | the deep middle of the central sea (coastal state on its shore) | R, L | slay (ballistae, a great fleet), drive | realm or borne: serpent-scale | U |
| mb_skerry_witch | **the Salt-Witch of the Skerries** | common kind, a witch of the Ulazek covens | II, M | the skerries of Austoklevo | L, C | slay, shelter, hire, burn | vessel | C |
| mb_drowned_knight | **the Drowned Knight of Sterrotumai** | fallen mortal, a cursed knight of the Kuthar barrows | III, M | the tidal barrows of Sterrotumai | L, R | lift the curse, seal | cursed borne: his tide-green blade | U |

- **Orsan Dell** keeps nine ships and a charter written by a king who no longer exists. Several realms have honoured it when it suited them.
- **The Green Coil** is green with leaf-like scales and a row of orange spikes down its back (card), so hard of scale that no ordinary sword goes through, faster than any ship. Ships keep to the coast where it swims, and ballistae are the one weapon that answers it (bestiary).
- **The Salt-Witch** sells winds to the skerry fishers and curses to their rivals.
- **The Drowned Knight** rides out of the barrows at the lowest tides. Barrow-kings never march beyond their barrows (K94), and the knight never goes beyond the tide-line.

## The Lands of the Sun (4)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_kindler | **the Kindler** | common kind, a salamander-folk fire-lord of the Nurioth, of *the Spreading Fire* | III, M | the Flaming Forests' edge | L, R, U | slay, bind (hire), bargain, W | borne: cinder cloth | C |
| mb_sky_mother | **the Sky-Mother of the Eyries** | great beast, a great roc that will not be ridden | IV, B | a high eyrie of the Baazir | L, R | slay, drive, bargain (egg-tribute) | realm: her feathers for the roc riders | U |
| mb_aurethen | **Aurethen the Unshaded** | fallen mortal, a Sunhot sun-mage who turned the warmth that heals to fire | III, M | a ruined sanctuary on the Noon Road | L, C | slay, seal, pardon (Light, if he is brought back to healing) | vessel: his sun-glass | U |
| mb_old_one_hol | **the Old One of Hol** | great beast, the eldest fire-lizard of Hol's Great Volcano | II, B | the warm slopes of Hol | L, R | slay, drive | realm: fire-proof cloth from its skins | U |

- **The Kindler** is the fire of the salamander folk's *Spreading Fire* branch made into one being: where it walks, forest burns.
- **The Sky-Mother** takes cattle and riders alike and has never been broken to the saddle.
- **Aurethen** was a healer of the Noon Road. The text never says why the warmth turned. A Light realm that brings him back to healing gains a healer of rare power.
- **The Old One of Hol** is a basking lizard grown to the size of a house. The isle folk weave its shed skins into a cloth that does not catch fire.

## The Magical Lands (5)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_black_kror | **the Black Kror** | carded, the greatest of the krors of the Lustras Hills, card 30 (card 23 is probably a second kror drawing, which the transcription does not confirm, so the art follows card 30) | IV, M | the Lustras Hills | L, R | slay (it cannot be bound), drive | vessel: its heart-stone | U |
| mb_galleries_brood | **the Brood of the Cursed Mountains** | carded, a mukrom brood-mother and her swarm, cards 52 and 53 | II, B | the galleries of the Cursed Mountains above Burrikkrit | L, R | slay (*Clear the Galleries*), burn | trophy | C |
| mb_root_speaker | **the Root-Speaker** | dark servant, a lesser spirit that kept faith with Elzon, anchored to a Black Roots anchor never cut | III, M | the Fallen Forest | L, C | banish (returns), cut its anchor | none | A: the uncut anchor in the Fallen Forest |
| mb_grey_mother | **the Grey Mother of the Fallen Wood** | common kind, a mist-wolf pack-mother | II, M | the Fallen Forest's edges | L, R | slay, drive | trophy | C |
| mb_ilvarra | **Ilvarra, who would not come home** | fallen mortal, an elven loremaster who took the Dragon-Speech for herself | III, M | a ruined roost on the high Magic Mountains | L, C | bring her home (an elven realm), seal, slay | vessel: her roost-songs | U |

- **The Black Kror** hurls stones at anything that moves and does not die of age (card). Nobody settles the Lustras Hills, and an army that marches through them is stoned (bestiary).
- **The Brood** raids the galleries and holts at night. Sunlight dries a mukrom up, so the hunt is fought underground.
- **The Root-Speaker** is the one thing of Elzon that the elves' living magic did not drive out. It sits on an anchor of the Black Roots in the Fallen Forest, against the forest's song grain, which is why it is weaker than it should be in a Wellspring land.
- **The Grey Mother** is not a wolf of the common kind (bestiary), and her pack comes with the mist.
- **Ilvarra** sang the dragons for herself and not for the roost-keepers. The elven realms want her home, and her return raises the roost bond.

## The Dead Lands (4)

| Id | Name | Family, kind, card | Tier, basis | Lair | Meets | Ends | Relic | Returns |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mb_night_walker | **the Night-Walker of the Kusmeel shore** | carded, the greatest of the Beasts of Umbravel, cards 54 and 55 | V, B | the black mainland's shore facing the Kusmeel | R, L | slay (only by a great host), drive | realm: its pelt | U |
| mb_lingerer | **the Lingerer** | a dark spirit of Zol, mostly still, lingering at the edge of Šodolôrō | V, M | Šodolôrō | L | seal. Only potent magic ends it | none | U, never slain by iron |
| mb_whisperer | **the Whisperer of the Furviatlon Woods** | a corrupted being of Zol heard in the dark forests of Umbravel's coast | IV, M | the dark forests of the Furviatlon coast | L, R (curses only) | seal. Only potent magic ends it | none | U, never slain by iron |
| mb_drowned_count | **the Drowned Count** | the dead, a lord of Umbravel's living fishers who walked into the stillness and leads the wandering dead | IV, M | the grey shore below Umbravel's fishing towns | L, R | wards hold him. Only potent magic ends him | none | U, never slain by iron |

- **The Night-Walker** is a Beast as the cards draw them: huge, round-shouldered, long black fur, small red eyes, jagged teeth and arms that hang to the ground, seen only at night. Late in the age the Beasts come to the Kusmeel shores (a gated event of the Zol design), and the Night-Walker leads them.
- **Hidden until Zol rises.** Other realms learn of the deathless dead only after `zin_zol_rising` (`zin_war.4`, in the magic and world systems spec's list of what stays hidden at start). So the Lingerer, the Whisperer and the Drowned Count are seeded hidden and dormant: a state flag only, no modifier and no decisions. They appear on `zin_zol_rising` or when a disturbance of their entry wakes them, and until `zin_war.4` has fired their text describes only what witnesses saw, never that iron cannot end them. The Night-Walker is a body-basis beast from the cards and can be seen from the start.
- **The Lingerer**, **the Whisperer** and **the Drowned Count** follow the owner's ruling that only very dark powers serve Zol, that they are mostly inactive and linger in the shadows, and that Zol's ghosts and corrupted beings can sometimes be heard in dark forests. They wake only when the living disturb them: a landing on Šodolôrō or a black island (where the land itself kills, K89), a realm cutting timber in the Furviatlon woods, a fleet anchoring off the grey shore, or Umbravel's rising. The Whisperer's raids are curses that drift south on the wind into the dark forests of the north (part 7). None of them can be slain by iron (E), wards only hold them (E for Zol's dead), and only the sources of potent magic in the six rules end them.

## Region check

| Region | Count | Families present |
| --- | ---: | --- |
| Middle Lands | 6 | carded 3, dark servant 1, fallen mortal 2 |
| North Lands | 4 | carded 1, fallen mortal 2, common kind 1 |
| Cold Lands | 4 | common kind 1, great beast 1, fallen mortal 1, spirit 1 |
| West Lands | 5 | carded figure 1, common kind 2, great beast 1, fallen mortal 1 |
| Dark Lands | 5 | carded 2, fallen mortal 1, common kind 1, dark servant 1 |
| Ember Lands | 6 | carded 3, great beast 1, dark servant 2 |
| East Lands | 5 | great beast 1, carded 2, dragon 1, fallen mortal 1 |
| South Lands | 4 | carded 1, common kind 1, dark servant 1, fallen mortal 1 |
| Islands of the South | 4 | fallen mortal 1, great beast 1, common kind 1, dark servant 1 |
| Tritons Islands | 4 | fallen mortal 2, carded 1, common kind 1 |
| Lands of the Sun | 4 | common kind 1, great beast 2, fallen mortal 1 |
| Magical Lands | 5 | carded 2, dark servant 1, common kind 1, fallen mortal 1 |
| Dead Lands | 4 | carded 1, Zol's beings 3 |
| **Total** | **60** | |

The carded creatures not given a named miniboss here (the King of Demons, Horos, Golbran, Elzon, Kusven, the angels, the Baelim, men and the peoples of the cards) are figures, peoples or story beings and stay out of the perils, apart from the King of Demons' heralds and Gektor's errands.

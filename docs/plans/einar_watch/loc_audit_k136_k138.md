# Localisation audit of the K136 to K138 texts (Einar's journey and the watch on Einar)

Scope: events `zin_einar` .87, .88, .90, .92, .94, .168, .169, .215, .222 to .224 and .230 to .237, the envoy texts of `mech_company.json`, and four watch texts of `mech_watch.json`.
Sources edited: `tools/content/data/events_world_einar_3.json`, `tools/content/data/mech_company.json`, `tools/content/data/mech_watch.json`.
Generated localisation was not touched, and no effect, id, flag, AI weight or option order changed.
The rule applied to tips: effects on regard, renown and delay write no engine line, so the tip says them in the journey's own words ("thinks the better of us", "his name grows"), and engine lines (political power, stability, tech bonus) are not repeated as numbers.

## Fixes

Each line is the event or key, then what changed and why.

### Vagueness and unclear reference

- .87 `bled`: "then the bearer knows what Varner is made of, and what men like Gektor do with it" became "Varner is a spirit himself, and he knows what men like Gektor do to his kind", because the original left both referents open.
- .87 `lore`: "Gektor teaches well, he says, and only half of it" became "Gektor teaches well, he says, but only half of what there is to know".
- .94 description: "give up its own" became "give up its own rule", and "Those who have armies stranded" became "Crowns with armies stranded".
- .94 option "Stand together." tip: "We will fight under his fire, and not under his crown" became "We join his league and fight beside his host, but we do not kneel to his crown", because "under his fire" reads as gunfire.
- .215 description: "stands a head above every man" became "towers over every man at the fire, huge and silent in black iron from crown to heel", and "has never once lifted his visor" became "no one has seen behind his visor", so the dark King reads as large and menacing and not as a tall man.
- .215 description: "Volgan's envoys have seen him too" became "Volgan's envoys at the same fire have seen the First Man too", because "him" could be the King.
- .223 description: "He says he promised the stone to Gektor" became "He says Gektor sent him for it", which matches the bargain of .222.
- .223 tips: "the sorcerer" became "Gektor", for name consistency.
- .224 `ransomed`: "he has been paid twice for one stone" had no clear payer and became "the elves bought the stone from the stranger, and kept it ... the stranger is still owed for the errand".
- .230 description: "said nothing, as he was told to in such cases" had no one giving the order and became "has told only us".
- .236 description: "the false heir" became "the man they call a false heir", so the narration does not take the cult's side.
- .88 description: "has been watching him since he came up the mountain" became "has watched the bearer since he climbed the mountain" (the pronoun followed the elders).
- .169 description: "a friend who has not yet decided to leave" became "a friend who is still saying goodbye".
- .94 option "Our envoy rides with him." tip: "We ride where our envoy rides" became "we ride where our envoy rode", so "he" cannot be read as Einar.

### Tips that misstated or omitted effects

- .230 "Let him be the bait.": "if he lives, we take the knife alive" became "if the knife is foiled, we take it alive and his name grows". The hunters never kill him, and the live capture and the Renown +10 depend on the foiled result.
- .215 "Keep him.": "He will not stay kept for long" became "He is kept in the King's hall, and his road is delayed by months". The effect is a delay of 120 days and Regard -50, not an escape.
- .215 "Sell his road south.": the tip said only what Volgan's envoys learn and now adds that they pay and that he thinks less of us (political power +50, Regard -20).
- .215 "Let the First Man go in spring.": adds "his name travels with him" (Renown +5).
- .232 "Pay the lord to look away.": "we can outbid them for a month" invented a duration. The effect is a one-time foil bonus, and the tip now says his riders are much less likely to turn on the stranger.
- .233 "Strip the lord of his escort right.": "ride with no riders of his own" was garbled, and Regard +5 was missing. It now says the lord may no longer escort travellers on our roads and that the stranger thinks better of us.
- .233 "Let it pass.": adds the Regard -5 consequence.
- .234 "Send for the hedge-wise.": adds that they know how to unbind what waits in the ring (the foil bonus).
- .235 "Burn the ring.": "the stranger's ring" read as if the ring were his, and Renown +5 was missing. Now "the stranger's name goes with the telling".
- .235 "Salt it and leave.": adds that leaving at once shortens his road (delay -5).
- .236 "Scatter the crowd with soldiers.": adds that few can reach him through the empty square (the foil bonus).
- .237 "Feed the crowd that stayed." and "Close the gates.": add the Regard +10 and Regard -5 consequences.
- .231 "Keep it quiet.": "its houses" collided with "the Houses" and became "its halls", and Regard +5 is now stated.
- .222 all three tips: the Magical Forest and Einar Regard changes are now stated (the elves think less of him after the bled stone, he thinks less of us and the elves think better of him after the drive-out). The bargain tip also says that the first task leads into the elves' woods.
- .223 "Let him keep his word." and "Break the stone.": the Magical Forest's Regard change is stated. "Break the stone." now says Gektor will hear that the elves broke his stone, because the elves break it, not the stranger. "Buy the stone from him.": "the stranger's debt to the sorcerer in silver" described a payment that does not happen and became "We buy the stone from him in silver".
- .224 "Pay him in gems and send him on.": adds Regard +10.
- .92 tips: "Selen takes ... its claims" became "We take the name of the Host of Einar and claim Aenor's lost lands. Einar leads our armies." and "We keep our own name and claim no new land. Einar leads our armies." Both options make Einar a field marshal, and only the first adds claims and the cosmetic name.
- .94 "We fight our own war.": had no tip. It now says that we stay out of his league and that a sworn promise of spears is broken.
- .168 "Let them talk.": "quicken our study of wards" became "speeds up our next ward research", because the effect is a one-use tech bonus.

### Bloat and clunky phrasing

- .88 description: "not as a servant, but as an ally who chooses to fly with him" became "as an ally and not a servant", with the choice stated once.
- .90 `quiet`: "There was no battle to win, only a crown in the wrong hands and a kingdom that has not yet decided to notice" became "no army met him. The crown sits in the wrong hands, and the kingdom has not yet decided to notice."
- .92 description: "an oath is not a thing that can be taken back, and that the square has heard it said" became "an oath cannot be taken back, and that the square heard it sworn".
- .168 variant 2: "The word is not translated" removed (narrator note), so it matches the first variant.
- .222 description: "a binding, a grove-spirit coaxed into a stone" became "coaxing a grove-spirit into a stone".
- .222 bargain tip: "promises to pay in what the stranger asks for" became "promises to teach him what spirits are and how they are held".
- .223 description: a colon sentence was split into two.

### Cross-surface mismatch

- .92 description: "Selen swore" is wrong when `zin_einar_pick_host_candidate` picks another sworn country, so it became "We swore" (the tips already say "we").
- .231 variants: "lay in the yard" suggested a corpse while the option "Hang the knife at the gate" and the bait tip need a living captive. It became "sat bound in the yard", and the wounded and fallen variants now say the servant "was caught on the stairs" so the same option reads true after every result.
- mech_watch deed `gektor_rite`: "walked into a sorcerer's circle ... and stayed to learn" became "walked through a sorcerer's wards ... and asked what was being done there". The third option of .222 drives him out, so he does not always stay.

### Envoy texts (`mech_company.json`, `mech_watch.json`)

- `zin_company_tt_recall`: now names the idea that ends ("Walks with the Stranger ends"), because the removal of that idea is the real effect.
- `zin_company_tt_free_member`: "We have a member of the court free to go" became "A member of our court is free to go".
- `zin_watch_tt_companion`: "the court feels the empty chair" and the ambiguous "he comes home" became "our political power gain and stability suffer", which are the idea's two modifiers, and it now states that a fallen envoy is lost for good.
- `zin_watch_tt_never_named`: "named as a hand that struck at him" became "No attack on him has been traced to us".

## Not fixed

- `zin_company_tt_envoy_room` ("Fewer than three envoys walk with him.") and `zin_watch_tt_escorts_cap` hardcode "three", while the cap is `constant:zin_company.envoy_cap`. A dynamic number needs a scripted localisation the builder does not yet emit, so I left the wording and record it as a tuning risk.
- `.215` calls Einar "the First Man", and the dark King is also one of the First Men. The owner's term is kept. The sentences now keep the two apart, but a rename to the stranger's name or a bare "the stranger" is the owner's call.
- Option names were left alone, except "Stand beside him, remain ourselves." (a comma splice, now "Stand beside him and remain ourselves."). `docs/plans/einar_watch/k138_hunters.md`, `docs/einar_watch.md` and the specs that quote the old name were not edited. "Let Sulvar take his saddle." reads slightly as theft but is clear in context, and "Strip the lord of his escort right." is a noun stack. Renaming either needs the spec quotes updated.
- The deed `dragon_saddled` ("The stranger flew down from Dragon Mountain on a dragon's back.") is true only after the pact. I found no consumer of `deeds.list` in the builders, so I could not check that it is posted only on the pact option. If it is posted on the stop, a refused pact gives a false tiding.
- Quotation marks: none of the scoped texts contains inner quotes. The sourced quotations preserved: none in scope.
- Lore checks passed by reading: no text names Aurevan, Afrit or a patron of the hunters (only the Houses and the Deliverer's cult), no text says the Deliverer is anyone else, Zol has no form, Gektor and Gwilid are not joined, the dragon is "it", and the names Sulvar, Gektor, Nyelakraniel, Nerinyeliana, Sempos, the Houses and the Deliverer's faithful are spelled the same everywhere.

## Test

`node --test --test-concurrency=2 tools/content/events_world.test.mjs`: 43 of 43 tests pass, including the banned-word, naming, secret and open-question checks and the option-length and title-case checks.
The localisation `.yml` files are generated, so they still hold the old text until the next content build.
No other test was run, and no content build was run.

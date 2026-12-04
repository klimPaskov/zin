# K134 itinerary: Einar's road across Aoaz (proposal)

<!-- Disposition: accepted by the lead on 14 November 2026 as the working itinerary for build, within the owner's K134 authorization ("just make sense of everything ... work autonomously"). It is not canon: the order, reasons, ways, deeds and names stay proposals until the owner accepts them, and nothing of it is written into the lore vault as established. -->

## Lead's acceptance and adjustments (14 November 2026)

- **Working answers to section F**, used for the build until the owner answers: F1 Goldoroth's King; F2 the North Lands and the Dark Lands, then the Middle Lands, then round the Wall; F3 the King lets him go in spring; F4 by sea round the Organ cape; F5 a dark elf walks with him to the forest's edge; F6 Alerhia; F7 he is in Mirolon when Volgan comes; F8 a Leren whaler. Each is data or one event option, so the owner's different answer changes a row, not the machinery.
- **Build order:** K1 (the road and the stops as data) first, because C2's deeds and the map need the road; then K2 to K4 as written, each after the K133 tranche it leans on; K5 last. The owner's doubt about breadth still holds: nothing beyond this plan and the K133 addendum is added to the watch.
- **Hostile lands stay dangerous:** the costs in sections B and C (the wound on Cowl Strand, the winter in Cocanoor, the sold crossing, the Kusger's notice, Mirolon's fall) are part of the design and are not softened in the build.
- **Dates:** the build lane checks every date in section A against `Fourth Age Chronology.md` and the journey's built floors before changing a floor, and reports any that disagree.
- **The vault** gets the proposed route only after the owner has seen it.

**Status:** this is a plan-only proposal from the improvement-loop planner, written on 14 November 2026 for `docs/plans/einar_watch/k134_itinerary.md` under owner decision K134 (`docs/specs/INTEGRATION_DECISIONS.md` l.312). The owner's facts are canon: he is in the Dark Lands and meets its dark lord, in Lerendor, on Zol's mainland (not the islands), meets the dark elves, goes to the Magical Lands and visits the East Lands, and every leg has a reason (`docs/lore/vault/Sources/Owner lore 2026-11-13 - Einar on the road.md` l.29–31, l.40–41). Everything else here is a proposal: the order of the legs, the reasons, the ways, the deeds and every new name (all names are working labels).

**Prior plans:** `k133_addendum.md` was accepted for build on 14 November 2026. C1 is built (`74d764c53`); C2 to C7 are still to build. This itinerary does not reopen that design. It adds stops, deeds, three companions and two bands in the addendum's own terms, and it should be scheduled with C2, because C2's deeds need the road. `alternate_legs_proposal.md` stays queued by K133 (7). This plan reuses its geography only.

**Evidence used:**
- **Vault:** `07 - History/The Fourth Age of Aoaz.md` IV–XVI (lines given below), `Fourth Age Chronology.md` l.47, 56–57, 76, 84, 98–109, `03 - Figures/Einar.md` l.15, l.23, `07 - History/The Journey of Einar.md` l.13–15, `Dead Lands.md` l.11–15, `Kusven.md` l.9–18, `Zol.md` l.19, `Varner.md` l.9–11, `04 - Peoples/The Nuril.md`, `07 - History/Roots of the Magical Lands.md` (Andos Enda, Yavieth, Kvitloch), `07 - History/Roots of the Dark Lands.md` l.9, 19–21, 33, 111, and `05 - Geography/Aoaz and Its Regions.md` l.15–28.
- **Data:** the realm histories `tools/content/data/world/history/{dark_lands,north_lands,ember_lands,east_lands,middle_lands}.json` (Goldoroth, Lerendor, R'en, Fotan, Selen, Mirolon, Alerhia), the roster, `written_map.json` (capital pixels on the 5120 × 2560 map), `sites_resolved.json`, and the geography model `tools/content/data/geography/import/aoaz.geography.json` (ranges, passes, straits, seas).
- **Specs:** the journey and watch specs, `eastern_kings.md` l.64 and l.177, `volgan_southern_dominion.md` sections 7–9, `dark_lands.md` section 7, and `lerendor_narrow_strait.md`.
- **State positions:** taken from the locators in `map/buildings.txt`, and state names from `localisation/replace/world_l_english.yml`.
- **MCP, read-only:**
  - `hoi4.map_inspect` lookup of states 2472, 134, 316, 500, 1806, 2519, 695 and 699 (revision `d3d16d3c`, lookup only, no validation).
  - `hoi4.event_inspect` trace downstream from `zin_einar.80` (revision `3398435d`). It came back `EVENT_INSPECTED_PARTIAL`, truncated at 80 nodes with helpers not expanded. It reaches `.81`–`.83`, `.164`–`.167`, `zin_aenor.160`, the `zin_afrit.41`–`.45` chain and the helper `zin_einar_to_the_forest`, the move that this plan reroutes.
  - `hoi4.gui_inspect` of `zin_road_window` (revision `2f8826c0`). The window is applied now. Its stop dots are fixed instances `zin_road_dot_<stop>_<n>`, with 20 non-blocking findings, including overlapping dots 2/9 and 15/16. New stops therefore need new instances and a render.
  - No probability baseline was taken: every weighted option below is new and goes to `hoi4_ai_probability_auditor` (E6).

**Verdict:** this is a bounded route expansion, not a new mechanic. Every new stop uses machinery that is already built or accepted: hosts, `zin_watch_new_leg`, stops, deeds, tidings, the Company, the Following and the strike and hunt rolls. After this, the next loop pass on the watch should be a closure handoff.

## A. The itinerary

The map is 5120 × 2560 px. Travel time is taken as about 25 px a day by sea and 12 px a day on foot. "Hist" marks the historical option. Rows 1–7 and 24–26 are canon or already built; rows 8–23 are new.

| # | Leg (from → to) | Way, and why not the obvious shorter one | When (4A) | Why he goes | Meets; deed | Gains; cost | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Einar's Ice (state 2485, Kvittumm) | — | 1749, early | He wakes without memory or name | The reindeer clans; *The Troll Winter* (K133 C) | Alorid; band 1 | canon IV l.59–61; built |
| 2 | Ice → Bulligon (Gunwyn) | On foot with traders by the Neck Road: the one land way off the neck (`pass_neck_road`) | 1749 autumn – 1750 | Western travellers take him south; the tales of the First Men point across the sea (IV l.67) | The bridge, the ford, the trial (`.20`–`.22`) | Bands 3, 4 | canon IV l.61; episodes proposed IV l.63; built |
| 3 | The Grey Ford (states 424/427) | — | 1750 | The truce breaks; a confederation makes him its war-king | *The war-king's peace* | Band 5; the byname "the King Without a House" | canon IV l.65 |
| 4 | Confederation coast → the Islands of the South (Howan) | A ship bound for Aenor, driven south by storms | 1751 | To reach the old kingdom across the sea | The reef, the shrine, the lordship refused | Band 6 | canon IV l.67; host built |
| 5 | The isles → Gala (Sodoli, state 2267) | Island boat | 1752 | The islanders' saying (IV l.69) | Lerion; the Mirror; **the naming** | His name, a ship, armour, a sword, a crew; Afrit's spies can now find him (K133) | canon V l.73–83 |
| 6 | Gala → the Gulf of Minnolomak (state 695) | Lerion's ship by the outer lane past Triton's Islands | 1753, months 1–5 | Lerion sends him to Horos for Glo (V l.81) | Ports of call; *The Mending* | — | canon V l.83; lane proposed |
| 7 | Landing → the Ormolak Pass → Castle of Yeldenne (state 2519) | On foot; the pass is the one way into the valley (`pass_isengar`) | 1753, months 5–6 | Glo | The ambush (every crewman dies); Horos; Afrit wounded | Glo, the blue sword, the truth that the god-king is his brother | canon VI–VII |
| 8 | Yeldenne → the gulf shore | Back over the Ormolak Pass with Hendok; 25 days | 1753, months 6–7 | His ship is gone (VI l.91). In summer, Leren whalers work the gulf (proposed) | Hendok, a Pertolor shepherd | Hendok parts on the shore | proposed |
| 9 | Gulf → Sonargur (Lerendor, state 316) | Leren whaler by the Frozen Sea, the Siroler Seas, the Londolo and the Bay of Sonargur; 50 days. Not the Neck Road: it leads back west, away from Aenor and from any ship. Not Parim: a lone stranger who accuses the god-king is only an impostor | 1753, month 9 | Lerendor is Aen's oldest partner, sworn to Aenor's defence since 4A 512 (chronology l.56–57). It has the largest fleet (K101) and lies outside Afrit's rule | The High Crown and the Speakers' Hall; *The Old Tongue*: he answers the Hall in the daughter of Ainic (Leren roots, `north_lands.json`) | The Leren names for the dead; the Crown's test | land: owner K134; the rest proposed |
| 10 | Sonargur → Cowl Strand (state 2476, Umbravel's mainland) → Sonargur | Leren grave-watch ship up the Rim Sea, the last run before the ice; 60 days | 1753, months 10–11 | The test: "bring proof that the dead walk". Lerion sent him for Glo against "the old force gathering in the Dead Lands" (V l.81) | No one living; *Ash on Cowl Strand*: dead that iron cannot end are ended by the blue sword and Glo | Proof and a count of the muster; cost: a wound, Leren dead, and Kusven marks him | land: owner K134; the rest proposed |
| 11 | Sonargur → Notbuton (Dondor, state 379) | Over the Northern Dark Strait (25–35 px); 10 days. The Crown will not land him on Aenor's shore under its own sails, because of the toll grudge and R'en's forts | 1753, month 12 | Dondor is Aen's garrison that swore to hold the plain "as if relief were coming" (Roots of the Dark Lands l.33, canon by K68). He owes Aen's men the truth | Dondor's court; *Relief at Notbuton*: offered the Garrison Helm, he gives it back and asks Dondor to hold the strait shore | Dondor swears to him | proposed |
| 12 | Notbuton → Cocanoor (Goldoroth, state 500) | Over the Dark Channel at the King's summons; 10 days, then held 60 | 1754, months 1–3 | The King summons the First Man and says a refusal ends the armed peace with Dondor. He goes to spare Dondor, and to see what dark magic made of a First Man, as it made his brother | **The dark King** (K79); *The Refused Gift* | He learns what the King is (Ailar's mirror) and sees Volgan's envoys at court; cost: a winter held and his road sold south | the lord: owner K134 with K79; the rest proposed |
| 13 | Cocanoor → Dobudo (Dun) → a cove on Selen's shore | The Path of Dark (`pass_path_of_dark`), then the toll-king's boat by night over the Gaelmael; 25 days. Not the Southern Dark Strait: it lands on the west cape among Aenor's own states, while Selen's Quiet Law shelters every stranger (Selen roots) | 1754, month 4 | Dun's toll-king "sold each side of Volgan's war the other's crossing" (Roots of the Dark Lands l.111). His is the one ferry that asks no questions | *A Fare Paid Twice* | Cost: Dun sells the crossing to the Hidden Council | proposed |
| 14 | Selen and the courts | built | 1754, months 4–10 | To warn the Middle Lands before the invasion (VIII l.127–131) | Luisa; *the Impostor*; the frontier companies listen | Luisa; band 8; Afrit's heralds add "the Dark King's man" | canon VIII; built `.80`–`.85`, `.164`–`.167` |
| 15 | Deoreh (Fotan) → the Narrow Strait under Farnardur → round the Organ cape → the Herrodon coast → the Bay of Enliras | Fotan's ferry boat by night; 30 days. The Wall runs from the Organ cape to the south coast with four gates (`range_great_wall`). The Kingson Pass and the South Pass belong to the crown's puppets; the Lunhrim Notch is snowbound by month 10; the Organ Coast Road is the Redbark's cliff path | 1754, months 10–11 | Hunted and unheard, he goes to Varner, who undid the curse on the dead (Varner.md l.9) and whose word the Middle Lands still honour; this is the owner's own example | Fotan's Ostvar ferry-folk, of Leren and Aenoran blood; danger at R'en's forts | Luisa goes on with him (owner K148; she is in the Company from Selen on) | way: owner K134 example; the rest proposed |
| 16 | Enliras (Andos Enda) | — | 1754, month 11 | The lake court shelters a stranger for one night and sends him on at dawn (Roots ML, Andos Enda) | The Water-Court | The road south | proposed |
| 17 | Enliras → Umbethaleth (Nurlaeth) | The fen road south of the Andos Water, the one winter road under the Wall; 20 days | 1754, month 12 | The Nuril claim the fen edge and stop him. They hate Lerion and fear being consumed by Zol's mouth (The Nuril, Faith) | The Weir-Lord's Still Court; *The Weir Refused* | Where Zol's host means to come ashore; a weir-watcher; cost: the Kusger may hear | land: owner K134; the rest proposed |
| 18 | Umbethaleth → Lyrion (the Magical Forest) | South under the Wall by Naitalor and the Living Forest; 30 days | 1755, month 1 | Varner | Varner and Golbran (`.87`, `.168`); *The Grove Unbound* (K133) | The weir-watcher parts at the forest edge | owner K133; built |
| 19 | Lyrion → Thoriveniel (Dragon Mountain, state 1417) | South through the Forest; 15 days | 1755, months 2–3 | It lies on the road, and only the keepers' word lets any realm of the Kindred ask a dragon for help (Roots ML, Yavieth) | The Keeper; first ask (`.88`); no dragon comes | The keepers' word | proposed |
| 20 | → Ennaton (Nolorim) → Nolorim East Pass → Miherta (Mirolon, state 1806) | By Nolorim's heights above the Lake of Mirolon (`pass_nolorim_east`); 20 days. Not the Zilin road: the Zilin Hills are the Worshipdom's, Afrit's hidden seat | 1755, month 3, on the eve of the war | To warn of Volgan (owner K133) | Hadric; *The Witness on the Passes* (K133); *The Night at Fornia*: he holds a pass for one night while the lake-folk take to the boats | He sees Volgan's host (K112); band 7; cost: Mirolon falls (IX l.141), a wound, scouts lost | owner K133; the rest proposed |
| 21 | Miherta → Porrenva (Alerhia) | The lake-folk's boats east over Naam-Maqr and the Reeto Sea to the Exiles' Quay; 30 days. West and south are Volgan's; north are the Zilin Hills | 1755, months 6–7 | Alerhia carries the eastern coalition's heaviest weight and faces the rift (`eastern_kings.md` l.64, l.177). It once refused Volgan's black tribute and gave Aenor's exiles a quay (`east_lands.json`) | The scribe-council; *Testimony in Two Hands* | Band 10; cost: the Deliverer's friends strike, and Varner spends strength | land: owner K134; the rest proposed |
| 22 | Porrenva → the Rift Narrows → Dragon Mountain | An Alerhian ship to the Mushroom Forest coast, then west; 40 days | 1756, months 3–5 | Afrit comes east and is proclaimed King of the East (IX l.145) | — | He never shares a land with Afrit | proposed |
| 23 | Dragon Mountain | — | 1756, month 5 – 1757, month 3 | The dragon, a free ally (X l.153, a proposed explanation), flies only when the dead come (IX l.139) | `.169` the dragon chooses; Varner teaches him the measure of Glo | The pact | proposed; built `.169` |
| 24 | → the battlefield before Parim (state 241) | On the dragon, over the Wall | 1757 | — | The sword in the earth | — | canon X |
| 25 | The cliff (state 449) | — | 1758 | — | Afrit casts him down | — | canon XIV |
| 26 | Parim (state 1011) | — | 1759–1760 | — | The palace; the crown | — | canon XV–XVI |

**Time budget:**

| Leg | Arrival | Days |
| --- | --- | --- |
| Yeldenne (start) | 1753.6.15 | — |
| Selen (`.80`) | 1754.4.3 | 292 |
| Deoreh | 1754.10.20 | 200 |
| Lyrion | 1755.1.18 | 90 |
| Miherta | 1755.3.25 | 66 |
| Porrenva | 1755.7.25 | 120, about 90 of them at war |
| Rift crossing | 1756.3 | 220 |
| Dragon Mountain | 1756.5 | 40 |
| The Return | 1757.3.1 | about 300 |

The legs add up to about 1,330 of the 1,355 days. The wait at Dragon Mountain absorbs the rest, and any delay.

## B. Placement of the new lands

**The owner's example: from Yeldenne to the Magical Lands.** The Great Wall is one massif from the Organ cape on the Narrow Strait to the south coast, with four gates (`range_great_wall`, `range_organ_mountains`, `range_giant`; K2 l.183; a hard border, `docs/generation/assumptions.md` l.42). The ways measured on the map:

| Way | Route | Length, time | Danger |
| --- | --- | --- | --- |
| North by sea round the Organ cape (chosen) | Londolo → Sonargur → Narrow Strait → Organ cape → along the Herrodon coast → Bay of Enliras | about 2,500 px, about 100 days, summer and autumn only | Ice; R'en's forts. Šodolôro (state 134, at 3544,767) sits at the mouth of Isemkei Bay, so the course must hug the Herrodon coast |
| North through the Kusmeel | Londolo → between the North Lands and the Dead Lands' west end → the black island belt (y 491–914) → Isemkei Bay | about 2,400 px, about 95 days | Through Zol's islands and past Kusven's own isle: forbidden in spirit by K134 |
| South by sea | Neck Road → central sea → Nesmael → Sea of Mernon → Naam-Maqr → the Zilin coast | about 4,000 px, about 170 days | Volgan's waters and the Zavrekir storm belt, landing in the Worshipdom's hills |
| South by land | Central sea → the Middle Lands → the South Pass (Herez) or Nolorim's West Pass | about 3,500 px, about 170 days | Across Aenor's heartland where the Impostor is hunted, through gates held by the crown's puppets |

So yes, the south exists. But it is longer and runs through Afrit's and Volgan's hands, while the northern way runs through friends, and its one danger, the dead, is the one he carries a weapon against. He does use the south, outward, because Mirolon lies at its end (row 20).

**The Dark Lands and its lord.** There are four candidates:
- **Goldoroth's King (recommended).** The owner's own words in K79: "the dark lands has its own dark lord as well ... king of goldoroth. He is also one of the first men" (l.259).
- **The pact-lord of Veshazel.** A demon lordship of a few hundred, sworn to no one (`dark_lands.json`).
- **The Fire-Mountain Warking.** A war-leader under the King (Roots of the Dark Lands l.21, proposed).
- **Smash.** He rules only his own forest (Roots of the Dark Lands l.13).

The Dark Lands lie between the North Lands and the Middle Lands across narrow straits (Aoaz and Its Regions l.19). That makes them the natural step from Lerendor to Selen. Before Gala, a visit would break canon's road.

He leaves alive (proposed) because Glo turns the kind of power that took the King (V l.81: Glo resists spirit magic), and because the King, who has outlasted every king ("one king, always"), would rather watch a son of Ein break Ailar than kneel to the south. The King's name, the source of the magic and his tie to Volgan stay unsaid (K79, open).

If this leg were cut, the owner's meeting would be lost, Dondor's 1,400-year wait would go unanswered, Volgan's courting of the Dark Lands would not be seen first-hand, and the "Dark King's man" slander would have no root.

**Lerendor.** Lerendor is the High Crown of Lerendor and Lerendor's North. Its seat is Sonargur, at the mouth of the Leren River on the Narrow Strait. It has the largest fleet (K101) and has been Aenor's treaty partner since 4A 512 (chronology l.57). Its grievance is the 1716 toll (l.76), and it leaves the treaty in 1755 (IX l.139).

He goes there for three reasons: a ship, a crown that can carry a warning outside Afrit's reach, and a people who named the Dead Lands' things (Kusven, Kusmeel, Kusger and Eshbein are Leren words: Kusven.md l.9, Zol.md l.19). On the historical path his proof is carried to Parim and laughed at, which deepens the withdrawal, while the grave-watch captains swear to him. That is the root of the "northern companies" at the Return (X l.157).

If this leg were cut, "northern rulers withdrawing" would stay hearsay and the Dead Lands leg would have no ship and no motive.

**Zol's mainland.** The landing is Cowl Strand (state 2476), on the south-west shore of the Dead Lands mainland (x 3262–4726, y 2–487), the shore nearest the Leren water. It is not Furviatlon (state 2472, about 480 px east, Umbravel's harbour and muster point, K114), and not Šodolôro or any black island (K134).

It falls after Lerendor because only the Leren sail there, and before the warnings, so that he speaks as a witness. Lerion's words (V l.81) and the Mirror's "death moving from the north" (V l.77) give his own reason.

If it were cut, the warning of "death stirring in the Dead Lands" (VIII l.129) would be a report, and Kusven's later enmity (XIII) would have no seed.

**The dark elves.** The Nuril live in the fens south of the Andos Water under the Wall, seat Umbethaleth (The Nuril l.9). They fall on the only winter road from the northern landing at Enliras to Lyrion, so meeting them is forced by the land, not chosen for show.

The Weir-Lord's interest is canon-shaped: the Nuril fear Elzon's fate, being consumed whole, above everything, and the shadow deepens as Zol grows (The Nuril, Faith). He offers to hold Einar's soul behind the Night Weir, and Einar refuses. They let him go because the man who can end Zol's dead is the one man who might keep Zol from waking hungry. Their price is that what the Still Court sees, the Kusger may learn.

If this leg were cut, the dark elves would be only a map colour, and the Return's strike on Zol's front would lack its intelligence.

**The Magical Lands (Varner).** Varner's place, Lyrion, is owner canon (K133) and built. The new part is the way in: by sea round the Wall's north end, then through Andos Enda and the fens. If it were cut, Varner, Golbran and the dragon would be lost: canon, not optional.

**Mirolon.** Mirolon comes after Varner, as the owner said "later" (K133). He reaches it by Nolorim's heights, on the eve of Volgan's reconquest in 1755 (chronology l.104). Mirolon, like Lerendor, speaks a daughter of Ainic (Mirolon roots). He cannot save it on the historical path. If this leg were cut, an owner fact would be lost.

**The East Lands.** He goes to Alerhia because the land forces it: fallen Mirolon's only open way is east by sea. He also has his own reason: Alerhia carries the most weight in the coalition that is invading the Magical Lands (`eastern_kings.md` l.177). He testifies to the scribe-council so that eastern sons stop dying for the Deliverer's friends (IX l.143–147), and he leaves when Afrit comes east. If this leg were cut, the eastern troops who join him at the Return (X l.157) would have no history, and an owner fact would be lost.

## C. The reasons as one story

1. Before the naming he looks for who he is. The ice, the West's tales of the First Men, the storm and the islanders' saying lead him to Gala (canon).
2. The naming gives him a name and a duty, and makes him visible: from now on Afrit's spies can find him (K133), and every later leg is chosen by a hunted man.
3. Yeldenne gives him Glo and a truth no one will believe: the god-king is his brother. He has no ship and no witness, and a stranger who accuses a god in Parim is only an impostor.
4. So he goes first to Aen's old partners, beyond Afrit's reach. Lerendor sets him a test: prove that the dead walk. He proves it on Zol's shore, and Kusven feels the light.
5. The Crown still will not carry him to Aenor's coast. He goes to Aen's forgotten garrison at Dondor, and the dark King summons him. He goes into the King's hall to spare Dondor and refuses what the King offers. He leaves in spring, but his road has been sold south.
6. He comes ashore on Selen's coast out of the Dark Lands, and that is the stain Afrit's heralds use. Most of the court denounces him (canon); Luisa believes.
7. Hunted, with the Wall's gates closed to the Impostor, he goes round the Wall by sea. In the fens, the Nuril, who fear Zol's mouth, tell him where the dead will land. He reaches Varner.
8. With Varner he goes south. He asks the dragon-keepers on the way and reaches Mirolon, the one realm that already believes, as Volgan comes. He cannot save it.
9. The boats that carry the lake-folk out go east. He goes with them to the court at the heart of the eastern coalition and leaves it before his brother arrives.
10. He goes back over the Rift to Dragon Mountain, where the dragon chooses him, and on its wings to the battlefield. The hostile lands cost him a wound on Cowl Strand, a winter in Cocanoor, a betrayal at Dun, the Kusger's notice, and Mirolon itself.

## D. Consistency checks

**D1. Canon constraints the itinerary keeps:**
- No name before Lerion; Afrit's spies only after (K133 l.311; Einar.md l.23). Every new leg comes after Gala.
- Every companion on the voyage to Yeldenne dies, and he goes on alone (Einar.md l.15; VI l.91). New companions join only after the hall.
- After Yeldenne he goes to Varner, and to Mirolon later (K133; Journey of Einar l.13).
- He reaches the Middle Lands and warns them before the invasion, is denounced, and is sheltered by Luisa (VIII l.127–131), in 1754 (chronology l.103). His five dangers stay "reports" in canon's words (VIII l.129); he has now seen three of them.
- Volgan retakes Mirolon in 1755 (IX l.141; chronology l.104). The Leren withdraw at the war (IX l.139). The eastern coalition invades, and Afrit becomes King of the East (IX l.143–145).
- He returns on a dragon from Magical Lands allies, with Varner and Golbran (X l.153). Varner dies and Golbran lives on to the palace (unchanged).
- He sets foot on no island of Zol (K134) and never meets Kusven, Zol or Volgan before the war, or Afrit before the cliff.
- Goldoroth's King stays nameless; the source of the dark magic and his tie to Volgan stay open (K79).
- The Wall is crossed round its north end by sea, by dragon, and once on foot through the Kingson Pass at the end of the road (K150). Dragon Mountain and Nolorim lie on the Magical side. Mirolon is reached by Nolorim's East Pass, not over the Wall (K2; assumptions l.42).

**D2. Built things that must move or stretch (the smallest change):**
1. **Stage 8 floor and the hall gap.** The floor moves from `1754.1.1` to `1753.6.1` (condition: the hall resolved and `.73` fired). The 90 `hall_travel_days` are replaced by a data road of legs. `.80` fires when the road reaches the Selen landfall, at about 1754.4.
2. **Story pace.** The road's leg days must scale with `zin_story_pace`, using the three sets the builder writes, or pace 0.75 overruns the stage 9 floor.
3. **`forest_after_days`.** It goes from 360 to 200. `zin_einar_to_the_forest` sets the road legs (rows 15–18) instead of a direct move, and `.86` gets a text variant: he comes out of the north by the lake court's road, not with Selen's rangers.
4. **The dragon events.** `.88` becomes the first ask on the road south. `.169` fires on the second visit and sets the pact. `.87` fires on arrival at Lyrion.
5. **Landfall and slander text.** `.80` gets a variant "a Dun toll-boat out of the Gaelmael". `.82` gets the line "the Dark King's man" when `zin_einar_from_cocanoor` is set.
6. **Name grant.** `zin_watch_grant_name` already covers every stage 8 host, so Lerendor, Dondor, Goldoroth, Andos Enda, Nurlaeth and Alerhia hold the Name with no rule change.
7. **K133 addendum changes:**
   - Hendok parts at the gulf shore (row 8), not at the Magical Lands host.
   - Luisa walks with him from Selen on, through the mountains, the Magical Lands and the East (owner K148; this replaces the working answer that she parted at Deoreh).
   - Hadric's "each later Heed of `.83`" never fires, because `.83` comes before Mirolon. His witness moves to Alerhia's testimony (E3).
   - Its labels 8a, 8b and 8c become this road's order.
8. **Bands.** `band_cap` goes from 8 to 10, for two canon-anchored bands (X l.157).
9. **Watch places.**
   - `zin_watch_new_leg` gains an explicit place, so Cowl Strand can be the place while the host is the Lerendor ship.
   - `zin_watch_at_sea` becomes true on legs flagged as sea legs, not only in stages 4 and 6.
   - The window draws the trail by a visit sequence, because Sonargur and Dragon Mountain are visited twice.
10. **Hunt roll.** The 90-day hunt roll stays. It reads the host's footholds, which makes the north quieter and the East deadlier. The build lane must report the Hidden Council's footholds per new host at start.
11. **Stale doc.** `docs/specs/04_mechanics/dark_lands.md` l.7 still calls Goldoroth "the orc kingdom", which is stale against K79 (a documentation-curator fix).

## E. For the game

**E1. Stages.** No new stage is added. Stage 8, "The Warnings", becomes a data road from the hall to Dragon Mountain:
- `mech_journey_einar.json` gains `road8`. Each leg has a stop key, a host rule, its days, its deed event, a sea flag, and a skip rule: if the host is gone or at war with him, the leg is skipped at half its days.
- `zin_einar_road_runner` steps `global.zin_einar_road_leg` on the journey's own pulse (`zin_einar.2`, every 7 days) and calls `zin_einar_set_host`, which calls `zin_watch_new_leg`.
- Stage 9 still needs `zin_war_of_last_crowns` and the pact, on the 1757.3.1 floor.
- Nothing iterates over every country. Each deed fires to its host; two private events go to one named realm each.

**E2. New map stops (ids 18–26 appended, with an `order` field for the visit sequence):**

| Id | Key | Place | Host | Tidings line (working) |
| --- | --- | --- | --- | --- |
| 18 | sonargur | state 316 (`zin_is_site_sonargur`) | LER | "A stranger answered the Speakers' Hall in the old tongue." |
| 19 | cowl_strand | state 2476 (new key site) | the LER ship; place set explicitly | "The grave-watch says dead that do not die died on Cowl Strand." |
| 20 | notbuton | state 379 (`zin_is_site_notbuton`) | DND | "Dondor offered a stranger its captain's helm, and he gave it back." |
| 21 | cocanoor | state 500 (`zin_is_site_cocanoor`) | GOL | "A First Man went into the King's hall and walked out in spring." |
| 22 | organ_cape | sea: Rim Sea by the Organ cape | at sea | "A Deoreh boat rounded the Organ cape in the last open week." |
| 23 | enliras | `capital_of: andosEnda` | ANE | "The lake court sheltered a bearer of green light for one night." |
| 24 | umbethaleth | `capital_of: nurlaeth` (the seat state still to be resolved; the roster gives no capital) | UNS | "The Still Court let the light pass." |
| 25 | dragon_mountain | state 1417 (`zin_is_site_dragon_mountain`) | YAV | "The keepers gave a stranger their word." |
| 26 | porrenva | `capital_of: alerhia`; else the `road_rift` court with the lowest `zin_east_kneel_bias` | ALR | "The scribes of the stair wrote a stranger's words in two hands." |

At the window's scale the closest pairs are Notbuton and Cocanoor (about 19 px apart) and Enliras and Umbethaleth (about 23 px). Render them before accepting.

**E3. Events** (namespace `zin_einar`, ids 210–221 after the builder confirms they are free; 172–199 and 200–206 are reserved). Each new event carries a deed, Renown +5, and on the historical path its first option at 100/0.

| Id | Title (working) | To | Options (historical first) | Effects and hooks |
| --- | --- | --- | --- | --- |
| 210 | The Speakers' Hall | LER on arrival | Set him the test / Show him the door (row 10 skipped) / Hand him to Parim's envoy | The road legs; Hidden Council Trail on the third option |
| 211 | Ash on Cowl Strand | LER, 25 days later | Bring the witnesses home / Burn the strand and sail | `zin_einar_wound`; global flag `zin_kusven_marked_einar`; private **212** *Light on the Grave-Shore* to ZOL (Umbravel gains the Trail) |
| 213 | The Grave-Watch's Proof | LER on return | Carry the proof to Parim under the treaty / Keep it in Sonargur | `zin_leren_add_strait_standing` −10 (hist) or +5 on the honour route; band 9; the companion Eskvar |
| 214 | Relief at Notbuton | DND | Offer him the Garrison Helm / Shut the gates | Dondor sworn; `zin_dark_accord_resolve` +5 |
| 215 | The King Whose Name Is Not Spoken | GOL | Let the First Man go in spring / Sell his road south / Keep him | `zin_goldoroth_no_masters` gains weight (owner question 3); Volgan's realms gain the Trail; Keep him: +120 delay, Regard −50, then he escapes |
| 216 | A Fare Paid Twice | DUN | Carry him and sell the crossing / Carry him and keep silent | Hidden Council Trail; `zin_einar_from_cocanoor` |
| 217 | Under the Organ Cape | FOT | Run the strait by night / Pay R'en's toll openly | A hunt roll on R'en's footholds |
| 218 | One Night on the Water | ANE | Shelter him and send him on at dawn / Send the boats round the fens (row 17 skipped, +20 days) | — |
| 219 | The Still Court | UNS | Let him pass with a weir-watcher / Hold him for the Kusger | `zin_einar_weir_knowledge` (`.91` text and a Ward bonus at the Return); ZOL gains the Trail on the second option |
| 220 | The Night at Fornia | MIR, if at war with Volgan while he is there | Hold the pass one night / Fall back to the lake | Proof +15 and passes +10 through the K133 helpers; wound |
| 221 | Testimony in Two Hands | ALR | Write it and keep the river companies home / Send it to the Deliverer's friends | `zin_east_kneel_bias` −; band 10; Hadric's witness bonus; the built strike roll; leaves on Afrit's eastern proclamation or after 240 days |

If Mirolon has already fallen when he arrives, `.171`'s exile variant fires, `.220` does not, and Alerhian traders carry him from the Zilin coast, with a strike roll on the Council's footholds.

**E4. Company and Following** (K133 terms; all names are working labels):
- **Eskvar of the Grave-Watch.** A Leren captain. He joins at `.210`, parts at Notbuton, and returns at the Return leading **band 9, the Grave-Watch** (1 division; the "northern companies" of X l.157).
- **Shaedun.** A Nuril weir-watcher. He joins at `.219` and parts at the Living Forest's edge (owner question 5).
- **Kersal of the Stair.** An Alerhian scribe. He joins at `.221`, is the first victim of the eastern strike, and otherwise parts at the Rift.
- **Band 10, the Stair Companies.** Alerhian river companies, 2 divisions (the "eastern troops" of X l.157).
- **Dondor** becomes a sworn realm, with *Promise Him Spears* at no cost.
- **Portraits** (K129 cinematic, `hoi4_portrait_creator`): Eskvar, Shaedun (look A, K128; there is no Nuril pool yet, so this waits for the pool rather than taking a fallback) and Kersal. The King of Goldoroth uses his country-package portrait.
- **Pictures** (`hoi4_imagegen`, luna): Ash on Cowl Strand, The King's Hall, A Fare Paid Twice, Under the Organ Cape, The Still Court, Testimony in Two Hands.
- **Localisation:** about 140 keys.

**E5. Tranches** (each ends with the build and tests passing; there are two acceptance scenarios per tranche):
1. **K1 The road and the stops** (`mech_journey_einar.json`, `mech_einar_scripts.mjs`, `mech_einar_watch.mjs`, `mech_watch.json`, new key sites through `write_sites.mjs`, window dot instances).
   - Historical observer run: arrivals within ±30 days of section A, and stage 9 within 120 days of its floor.
   - Goldoroth annexed beforehand: Cocanoor is skipped, Notbuton leads to Dun, nothing stalls, and the Cocanoor pin is absent.
2. **K2 The north** (210–216, Eskvar, band 9, Dondor sworn, hooks).
   - Historical run: Umbravel holds the Trail after Cowl Strand, and Leren standing stays inside the Lerendor spec's 1755 target of −75 to −55.
   - Goldoroth sells his road: Volgan's realms gain the Trail, the strike roll wounds but never kills, and the road resumes.
3. **K3 Round the Wall** (217–219, `.86`/`.87` variants, Shaedun).
   - Historical run: from `.80` to Lyrion his place never lies in `zin_is_site_great_wall`.
   - Andos Enda sends the boats round the fens: Umbethaleth is skipped and he arrives 20 days later.
4. **K4 South and East** (`.88`/`.169` retimed, `.171`, 220, 221, band 10, Hadric rewired).
   - Historical run: Mirolon falls while he is there, and he leaves Alerhia before Afrit's proclamation without ever sharing a state with Afrit.
   - Mirolon already fallen on arrival: the exile variant, no `.220`, and the Zilin crossing.
5. **K5 Art, text, audits, docs.**
   - Map window render: all 26 stops, with no new overlaps among stops 18–26.
   - Event lint: no new dangling or unresolved calls against the `3398435d` baseline.

**E6. AI and MCP.** Every new option is weighted, so the audit, patch and compare cycle applies through `hoi4_ai_probability_auditor`. Each scenario must declare `actor`, the game rule and `global.zin_path_divergence`:
- **S14** the historical path: the itinerary order holds.
- **S15** Goldoroth with `zin_goldoroth_southern_bargain`: the weight of "Sell his road south".
- **S16** Nurlaeth under the dynamic rule: "Hold him" stays below a stated ceiling.
- **S17** Alerhia's testimony choice against its kneel bias.

The required MCP routes:
- `hoi4.event_inspect` lint and trace on `zin_einar` before and after each tranche.
- `hoi4.gui_inspect` and `hoi4.gui_render` on `zin_road_window` for K1 and K5.
- `hoi4.map_inspect` lookups for the new key-site states.

## F. Open questions for the owner

1. **Which dark lord does he meet?** (a) Goldoroth's King (recommended: the owner's own K79 words); (b) the pact-lord of Veshazel; (c) the Fire-Mountain Warking.
2. **What order follows Yeldenne?** (a) North Lands and Dark Lands, then the Middle Lands, then round the Wall to the Magical Lands (recommended: keeps canon VIII and the built `.80`); (b) straight round the Wall from Yeldenne, with the Middle Lands last in early 1755; (c) the Middle Lands first, with the Dark Lands after the denunciation.
3. **How does Cocanoor end?** (a) The King lets him go in spring and Goldoroth refuses the south (recommended); (b) the King sells his road south and he escapes; (c) the King lets him go with a debt owed in a later age.
4. **Which way round the Wall from Selen?** (a) By sea round the Organ cape with Fotan's ferry-folk (recommended); (b) the Organ Coast Road through the Redbark's land; (c) Selen's rangers by the Lunhrim Notch, as built.
5. **May a dark elf walk with him?** (a) Yes, to the forest's edge (recommended); (b) no, they only let him pass; (c) one stays with him to the Return.
6. **Which eastern court does he visit?** (a) Alerhia (recommended); (b) Delbiz's horse-lords; (c) whichever court leans least to the Deliverer in each game.
7. **Is he in Mirolon when Volgan comes?** (a) Yes: he holds a pass for a night and leaves with the boats east (recommended); (b) he warns and leaves before the war.
8. **What carries him out of the Cold Lands?** (a) A Leren whaler (recommended); (b) Vatolt tide-folk boats; (c) one of Afrit's abandoned reserve ships.

## G. What was cut, and why

- **The South Lands desert:** no reason to go, and no time.
- **Šodolôro, the black islands and Furviatlon:** forbidden by the owner, and the muster port would be suicide.
- **The Nether, the Abyss and the Ember Lands interior:** no reason to go, and canon is silent.
- **A return through the West** (`s8_west_road`): too long, and canon has him speak of the West from reports.
- **Veshazel, the Troll Forest and Hoorunoron:** the Dark Lands stay at three stops.
- **A thirteenth stage, new bynames per land, and Turn His Road:** the last stays queued under K133 (7).
- **Noris and Stabilo:** too far south-east for the time budget.
- **Any meeting with Afrit, Kusven or Volgan outside canon.**
- **Naming the dark King, or a debt to him:** both are left to the owner (question 3).

## Promotion and handoff

The plan stays in `docs/plans/einar_watch/` until the owner answers F1–F4. After that:
- Fold section A rows 8–23 and E1 into `einar_journey.md` (stage 8: the road), and E2 into `einar_watch.md` (stops).
- Fold E4 into the K133 addendum's tables, which are destined for the watch spec.
- Add proposed rows for 1753–1756 to the vault's `Fourth Age Chronology.md` and the proposed route to `The Journey of Einar.md`.
- Record the tranches K1–K5 in `tranches.md`, after C1 and alongside C2.

No repository file was written. This document is the plan; the parent saves it.

## The end of the road: K146 to K150 (owner, 14 November 2026; built 15 November)

- **Through the Wall (K146, K149, K150, canon).** After the pact at Dragon Mountain he walks west through the Magical Forest to the Kingson Gate (state 1018), and Varner walks with him. Varner goes no farther than the gate; Golbran stays with him. In the pass one of the things older than the gods that the dwarves fled comes for them. It is never named or explained in any text. Glo's blinding light drives it back and buys the way forward, and he, Luisa and the fellowship come down on Kingson's side, shaken and hurt. He does not yet wear the Necklace. So the Wall is crossed round its north end by sea, by dragon, and once on foot through the Kingson Pass, at this cost.
- **Bastian (K148, K149, canon).** The ambush waiting at the foot of the pass is broken by Bastian, the famous wizard of the Middle Lands, who knew of the stranger's coming: their first meeting. He walks on with him (proposed).
- **The giants of Hirolon (K146).** They knew Aen. They test him (proposed: 7 in 10 that he answers as Aen answered), and if he passes they are the first great people to stand with him (they stand first at `.94`).
- **The keepers of Dragon Mountain (K146)** are a lost branch of Aen's blood; dragons all think, and few bother to speak. Taming is by blood or gift (K142).
- **Varner at the Return.** The vault and `.90` bring Varner and Golbran to the battle on Sulvar's back; the build keeps that: they part at the gate and rejoin at the Return.
- **Legs and dates.** Dragon Mountain's last wait shrinks from 240 days to 130; the gate (40), the pass (20) and Hirolon (50) take the rest, so the whole road keeps its 1,028 days and the Return its date. Stops 28 to 30 (the window's capacity of 30 is now reached).

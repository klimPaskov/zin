# East and West: depth of their own (plan, proposed)

**Status:** proposed on 14 November 2026 for `docs/plans/east_west_depth/plan.md`, in answer to K151 (`docs/specs/INTEGRATION_DECISIONS.md` line 329). Nothing here is canon until the owner answers section E. Every order, mechanic, name and number is proposed, and every label is working. **Disposition:** queued for the owner's answers. No earlier addendum exists for this feature. **Files written by the planner:** none.

## Verdict and what is reused

Expansion is needed, and it should stay narrow.

- **What exists.** Each continent has one built mechanic. The East has the caravan roads, the rivalry, the lean, the coalition and the kneeling (`docs/specs/04_mechanics/eastern_kings.md`; `zin_east_rivalry` appears in 7 game files). The West has the grudge, the truce, unity, the fleet and the Crossing (`western_crossing.md`; `zin_west_grudge` appears in 4 files).
- **The gap.** Both mechanics are written against the Middle Lands. Every western value is measured against Aenor. In the East, everything beyond the roads waits for the Deliverer: the same *Temples of the Deliverer* and *Question of the East* blocks open `zin_regional_alerhia` and `zin_regional_erco`. The realm-roots hooks that would give each continent its own memory are proposed but unbuilt: `zin_kalioth_memory` and the Ronbo Watch appear in 0 game files.
- **The answer.** Each continent gets four orders and three mechanics. Each order is the human face of one mechanic or one built system. Each mechanic gathers several unbuilt realm-roots hooks into one regional loop rather than adding new ones.
- **Reused:**
  - the runners `zin_east_monthly` and `zin_west_monthly`;
  - from realm life (`realm_life.md` lines 17, 38, 51–54, 62–65): the per-country pulse, contested crowns (G3), terms of peace (G6) and raids (G8);
  - `zin_diplo_grant_cb`;
  - Erco's built diadem focuses;
  - the built *Hire the Buldor Companies* decision (`03_gameplay/02_economy.md` line 253);
  - the itinerary's Alerhian stop (`docs/plans/einar_watch/k134_itinerary.md` lines 194, 212, 219–220).
- **Not added:**
  - no world pulse and no loop over every country;
  - no scripted GUI;
  - no new tags;
  - no answer to any kept mystery (the bridge, the Hot Lake, the provinces beyond the Melty Pass);
  - no link between the East's deep and the old thing under the Great Wall (K145);
  - no second mercenary system;
  - no new faith;
  - no dragons placed;
  - no text that treats spirits as a kind of being men know (K119, K141).

  The river crowns' flood test stays in Alerhia's own tree (`docs/specs/02_lore/realm_roots/east_lands.md` lines 60 and 67). Gektor's sales stay with the Einar lane's Gektor stop (K137).

## Evidence

- **Canon:**
  - Canon Policy.
  - Roots of the East Lands, lines 15, 21 and 25–42.
  - Roots of the West Lands, lines 21 and 25–38.
  - Tarkia, lines 24 and 40–53.
  - Rhabtarkia, lines 9 and 40–66.
  - The Orders, lines 11–19; none of them is duplicated here.
  - K138–K151, lines 316–329.
  - The owner's words in `Sources/Owner lore 2026-11-14 - The fall and uniting of Aenor.md`, lines 144–180.
- **Design:**
  - The specs `eastern_kings.md`, `western_crossing.md`, `overseas_holdings.md`, `realm_life.md` and `00_shared_contract.md`.
  - Both realm-roots specs and both regional dossiers.
  - `08_institutions.md` line 463, where workshops already include an "order" kind.
  - `docs/plans/aenor_fall/plan.md`, including the answer to question 4 at line 458.
  - `STATUS.md` line 57: the form of mercenaries and eight further mechanics are with the owner and unanswered. This plan does not re-ask them.
  - `lands_of_the_sun.md` was not read; nothing here depends on it.
- **Data.** I queried `roster.json` by region: the East Lands have 37 realms, the South Lands 13 and the West Lands 26. Every tag below is from the roster.
- **MCP (read-only, revision f15206cad7c86e24):**
  - `hoi4.focus_inspect` on four trees:
    - `zin_noris`: 112 focuses, verdict pass, one long connector.
    - `zin_gunwaith`: 117 focuses, verdict pass, 45 non-blocking diagnostics (missing search filters).
    - `zin_shared_east_lands`: 70 focuses, verdict pass, 4 long connectors. Its raw metrics report 10 crossings and 14 node intersections that the scorecard does not fail, so render it before adding a branch.
    - `zin_shared_west_lands`: 65 focuses, verdict pass. `zin_shared_west_lands_a_house_of_healing` is isolated.
  - `hoi4.map_inspect` lookups for "Porrenva" and "Toples" on map revision 91f1c87adf9d0f3b: two matches each. I did not read the artifacts. This plan fixes no state ids.
  - `hoi4.reference_search`: `white_peace` (effects documentation line 8588) and `diplomatic_relation` (line 3564).
  - **Not run:** focus renders, `event_inspect`, `decision_inspect` and `probability_inspect`. Nothing here is built yet. Section D lists every weighted surface for `hoi4_ai_probability_auditor`.

## A. The East Lands

K142 makes the East "old empires and river kingdoms, ancient, crowded and rich", for whom Aenor's wars are a far quarrel until Aurevan comes. The East's own world rests on its two memories, the Bridge Kingdom and the Kalioth Crown (Roots East line 21), and on a deep that nobody explains.

### A1. Orders

| Order (working names) | Serves | Members aspire to | Rests on | In play |
| --- | --- | --- | --- | --- |
| **The Hands of the Stair** / the Reed-Sworn / the Keepers of the Empty Line | Alerhia's river crown and the River Temples | To be the hand chosen to write out the empty line of the old title, which no scribe has written since the Breaking | Roots East line 27; Tarkia lines 24, 46; realm roots east lines 59, 69 | Alerhia raises the Stair Companies (itinerary band 10) and a Chief of the Stair advisor. It lends scribes to other courts (A2a). Its scribes die to the hunt: Kersal of the Stair is a Hand |
| **The Gourd-Bearers** / the Well-Sworn / the Lance and Gourd | The Well-Oath: the wells, not any king | To be given a well to keep, which carries their name while it holds water | Roots East line 25; realm roots east lines 19–32; dossier line 109 | Noris raises camel lancers to guard wells and caravans (`zin_east_add_road_influence`, `zin_east_dig_wells_in`). While strong, they may refuse to fill the gourd for an aggressive war |
| **The White Cord** / the Tied Blades / the Weighers' Peace | The market peace of Cereosa and the honest scale | To carry a tied blade all their lives and go to the grave with the cord unbroken | Roots East lines 26, 37, 38; realm roots east lines 239, 247 | Mostok raises a warden garrison for Cereosa. The wardens stand guard over each weighed peace (A2b) and fall with it if it breaks |
| **The Upright Crown** / the Seventh Point / the Pretender's Oath (secret) | The old Kalioth line | To see the diadem raised point-upward on a living king and to be made lord of one of its seven forts | Rhabtarkia lines 44–46; realm roots east lines 132–134 (`erco_kalioth_claim`) | Grows in Erco's mine-halls and raises a pretender when strong. It is broken if the diadem is walled up again or melted |

I considered and did not propose two more: a fire-tithe order (the tithe is already in `zin_shared_lone_powers`) and Drak's smiths (already a workshop).

### A2. Mechanics

**A2a. The Kalioth Thread** (working labels: The Kalioth Thread / What the Old Crown Took / The Unpaid Tally)

- **Rests on.** Eight realms remember the Kalioth from underneath (Roots East line 21). Realm roots east line 13 proposes a shared flag for that memory. K64 adopted the diadem's three fates and made wearing it rare and risky (Rhabtarkia lines 9 and 46).
- **State:**
  - the flag `zin_kalioth_remembers` on Noris, Stabilo, Drak, Plutondo, Mostok, Azano, Obmi and Pornivior;
  - `global.zin_kalioth_count`, from 0 to 8;
  - the hidden variable `zin_order_upright_crown` on Erco, from 0 to 100.
- **Player.** Each of the eight courts gets one decision in the category *The Old Crown*. It costs political power and runs a 120-day mission, which is shorter with a Hand of the Stair lent by Alerhia. The mission ends in that court's own discovery, as realm roots east sketches: the locked lids, the lead ox, the collar forges, the glass shares, the toll-rolls, the king's half of the tally, the fever-post and the Kalioth terms. Each discovery grants a small spirit and the flag.
- **Fates.** Erco's three focuses read the count:
  - **Walled up again or melted:** every remembering court gains opinion of Erco. Walling it up also opens the Mine-Lords' Kingdom (realm roots east line 136).
  - **Worn:** Erco gains claims on Plutondo, Miaed and Pornivior. Every remembering court gains a cause against Erco through `zin_diplo_grant_cb`. Volgan's offer follows (A4).
- **AI.** Courts take the decision at peace when they have spare political power. On the historical path Erco walls the diadem up. Off it, *Wear* weighs down with the count and up with the order's strength. If the order passes its threshold and Erco refuses, a pretender rises through realm life's contested-crown rule, within `global.zin_realm_contested_crowns`.
- **Ends.** The Thread ends when the diadem's fate is set. A worn diadem ends at the wearer's capitulation, when the victor walls it up again, or after it holds its three claims for two years, which gives the adopted Rhabtarkia identity.
- **Hook.** One monthly check of the order inside `zin_east_monthly`.

**A2b. The Weighed Peace** (working labels: The Weighed Peace / Peace by the Measure / The Cord and the Scale)

- **Rests on:** Mostok's tied blades and Cereosa's neutral hall (Roots East line 37), Stabilo's Measure (line 26) and Azano's tallies (line 38).
- **State:** `global.zin_east_cord`, the East's trust in the weighers, from 0 to 100 and starting at 60, plus a payment idea `zin_east_weighed_payment`.
- **Player.** An eastern court that has been at war with another eastern court for 180 days may *Carry the Quarrel to Cereosa*.
  - **If the foe accepts:** the war ends in `white_peace`. The weighers find for whoever holds more of the other's land. That side keeps one claimed state it holds, or the loser pays silver for two years.
  - **If the foe refuses:** it loses trade and opinion with every court.
  - **If the peace is broken within five years:** the cord drops by 25, the wronged side gains a cause, and every court thinks less of the breaker.
- **AI.** A court proposes after a year of stalemate or when it is losing. It accepts when losing or when it leans to the proposer, and it refuses when it is near victory. For eastern pairs, this replaces realm life's *Terms Offered*, so no pair is offered both.
- **Ends.** The mechanic does not end. Cereosa refuses to weigh while a court of the Kingdom of Light holds it, or while the cord is under 20.

**A2c. The Low Song** (working labels: The Low Song / The Breath Below / The Year of Steam)

- **Rests on:**
  - Tarkia line 42: something breathes under the Hot Lake, which is disputed;
  - Roots East lines 15 and 34: Mora sings low so as not to wake the lake;
  - realm roots east lines 98, 152 and 185: Drak's Furnace, Plutondo's vents and Mora's quiet-lake law;
  - dossier line 144: eastern powder comes from the Furnace's sulphur.
- **State:** `global.zin_east_breath`, from 0 to 100 and starting at 20. Text never names its source.
- **Player.** Three actions raise the breath:
  - Drak may *Dig the Furnace Deeper* for sulphur and powder.
  - Plutondo may *Plough the Vents* for grain.
  - Mora may break the quiet-lake law to build a lake fleet.

  Mora and the Lake Road cities may *Sing the Litany Low* to lower it.
- **Effects.** Above 40, 60 and 80, a timed waking becomes possible: a Year of Steam, a Vent Year, the Furnace Waking or the Rhachia Fires. Each waking damages buildings, leaves a windfall, lowers the breath by 30 and cannot repeat within five years.
- **AI.** Drak digs when at war and the breath is under 60. Mora sings when the breath is over 40.
- **Story link.** The Lamplighters bring bread to the stricken towns, which adds a foothold.

### A3. Beings, wonders and places

| What | Tag | Rests on | Use |
| --- | --- | --- | --- |
| The iron Kaar, golems that keep a last order at the Barzoth ruin | BRZ | `creature_realms.md` line 53 | Guard the walled hall (F5) |
| Roc riders of the Ernois Mountains | KHB | same file, line 36 | The East's own sky; no dragons |
| The devil of the Ergos Throat, and the fire-tithe | ERG, PON | Roots East line 40; dossier line 175 | The Kalioth terms discovery |
| Steam-eels and the crab-folk of the Hot Lake reeds | MOA, MLM | Roots East line 34; same file, line 32 | The windfall after a Year of Steam |
| Furtonlin's horse-fair among Qadurum's fallen pillars | DLB | Tarkia lines 40, 53 | A second weighing ground |
| Alerhia's first stair; the Seven Wells | ALR, NRS | Tarkia line 51; dossier line 119 | Seats of two orders. The stair is a candidate for a 3D landmark later |
| The glacier road, held by Bruunar's frost giants | BUU | Rhabtarkia lines 40, 52 | Kept silent: nothing crosses it |
| Salamander folk; one-eyed forge giants | NUA, DNR | same file, lines 37, 47 | Their land is struck first by a waking |

### A4. Ties to the story

| Beat | The East's own answer |
| --- | --- |
| 1748 to 1756, Aenor falls | The East hears only minor reports (K61) and plays its roads, the Thread, weighings and the Low Song |
| Einar's fellowship in the East (K148; itinerary row 22) | The Hands write his testimony (`.221`). A strong order weighs that testimony against the kneel bias |
| The courts kneel to the Kingdom of Light (K143) | New inputs to `zin_east_kneel_bias`: strong Gourd-Bearers lower it; strong Hands lower it in the River Temple courts; the Cord closes Cereosa to the Kingdom; the Upright Crown raises it for Erco, seeking a vassal diadem |
| Volgan wants revenge for Dardan (K142), where the Kalioth host died with his | If the diadem is worn, the Staff-Bearers offer a new Black Tribute: arms and sorcerers in exchange for manpower, making the wearer Volgan's eastern client |
| Aurevan dies | *The Great Weighing* at Cereosa replaces realm life's instant eastern peace |

## B. The West Lands

The West "shares one grievance and differs in everything else" (Roots West line 21). Its own world is oath-law at the stones, swords for hire, and the small folk's vale.

### B1. Orders

| Order (working names) | Serves | Members aspire to | Rests on | In play |
| --- | --- | --- | --- | --- |
| **The Stone-Tongues** / the Ring-Speakers / the Keepers of the Word | The oath-law of the standing stones, not any king | To have a stone raised over them at death, on which the clans may swear | Dossier lines 91, 106; Roots West line 26 | No division. Gunwyn and Girdon train speakers who witness oaths (B2a) and name the oathless |
| **The Breadsworn** / the Ronbo Watch / the Hedge-Wardens | The small folk of Dolw-Grewn | To be given a loaf stamped with a household's thumb, which makes them kin of that house | Roster entry for Dobbum (from the owner's card 32); dossier lines 98, 136; Roots West line 30 | Thenon and Kradlon raise the Watch's spears on the passes and lose them to the Crossing's levies (B2c) |
| **The Shroud Banners** / the Shroud-Sworn / the Keepers of the Rolls | The dead of the plague-rolls and the contract-book, not the bidder | To carry a fallen banner out of a lost field, so that its company is not struck from the book | Roots West line 34; realm roots west lines 169–171; dossier lines 94, 109 | Buldor attaches banner-chaplains to its companies; they enforce contracts (B2b) |
| **The Lantern-Wardens** / the Headland Kin / the Unsurprised | The barrow-dead of the capes | To lie in the barrow under their own lantern, which their kin never let go dark | Roots West line 37; realm roots west lines 212–214 | No division. Varnondor sends wardens to other capes to give early warning of corsairs, the drowned dead and fleets (K144) |

They differ from the nine chosen orders. The Grey Company sells to anyone, while the Shroud Banners hold companies to their word. The Oak-Sworn want their names cut into Einar's oak, while the Stone-Tongues want stones raised for the dead of the oath.

### B2. Mechanics

**B2a. The Oath-Stones** (working labels: The Oath-Stones / Word on the Stone / Stone-Sworn)

- **Rests on:** the Standing Stones, the Stone of the Grey Ford and the Oath-Ring (dossier line 106); the Lawspeaker's memory (line 91); and Girdon's missing stone (realm roots west line 55).
- **State:**
  - `zin_west_word` on every West Lands court, from 0 to 100. The proposed start is 60; Lambin starts at 80, Buldor at 70 and Gunwyn at 50.
  - Oath records as targeted flags, `zin_west_sworn_@PREV`.
- **Player.** *Swear at the Stone* targets a court at peace with us and costs political power. A Stone-Tongue must be present. The partner chooses the oath:
  - **Peace:** a non-aggression pact through `diplomatic_relation`.
  - **Spears:** guarantees both ways.
  - **Passage:** military access.
  - **Blood-Price:** ends a feud with a payment.

  Breaking an oath, by war on a sworn partner or by ignoring a Spears call, costs 40 Word. The wronged court gains `zin_cb_broken_oath`, and every western court gains an "Oathless" opinion of the breaker.
- **Word inside the built systems:**
  - The Truce of the Grey Ford counts as a stone-oath, so `zin_west_break_truce` costs the breaker 30 Word.
  - The war-king's peace gives both sides 20 Word.
  - A delegate's unity at the Ford Council is weighted by its court's Word.
  - A court that pledged at the Call to Cross and sails home loses Word.
  - A court below 30 cannot swear, and the Shroud Banners refuse its coin.
- **AI.** A court swears with a weaker neighbour when threatened and with partners in its grudge. It breaks an oath only for a war it already wants badly.
- **Hooks:** the West's existing `on_declare_war` handling and `zin_west_monthly`.

**B2b. The Company Muster** (working labels: The Company Muster / Banners for Hire / The Seamed Book)

- **Rests on:**
  - the economy spec's West: "horses, freeholds and mercenary companies" (`02_economy.md` line 111);
  - Buldor's contract-book law (dossier line 94);
  - the built *Hire the Buldor Companies* decision;
  - Buldor's tree branches *The Highest Bidder* and *Stranded Companies*;
  - K148.
- **Gate.** This is the West's home market for the mercenary mechanic. It is built only after the owner chooses how mercenaries work, and it follows that answer. The design below assumes the lead's recommendation of bidding contracts.
- **State:** `zin_west_free_companies` on Buldor, from 0 to 12 and starting at 6, plus a contract idea on each hirer that carries the term and price.
- **Player:**
  - A hirer uses *Send to the Muster at Toples* to bid political power and arms for one to three companies for a year.
  - A rival may outbid within 30 days, and the first bidder then raises or yields.
  - Buldor sells to the higher bid unless that bidder's Word is under 30.
  - An unpaid company leaves its hirer and raids it, using `zin_realm.70`.
  - A court that breaks a contract is struck from the Seamed Book for three years.
- **Rivals and buyers.** The Grey Company takes any coin, including the Kingdom of Light's, and turns bandit sooner. Stabilo's *Hire the Sellswords* makes the East a buyer too.

**B2c. The Watch on the Vale** (working labels: The Watch on the Vale / Bread and Spears / The Hedge Holds)

- **Rests on:** the dossier's proposed value (line 283) and the owner's card: evil cannot enter the vale because guards keep it.
- **State:** `zin_vale_watch` on Dobbum, from 0 to 100 and starting at 70.
- **Changes:**
  - +1 a month while paid in grain and leaf;
  - −15 for each Crossing pledge by Thenon or Kradlon;
  - −0.5 a month for each Ronbo Oath member at war;
  - −10 for each raid into a neighbour;
  - +20 when the Ronbo Compact is sworn at a stone.
- **Effects:**
  - **60 or more:** *The Hedge Holds* (enemy attack and attrition penalties), and raiders pass the vale by.
  - **Under 30:** *Strangers on the Passes*.
  - **0:** *The Hedge Is Broken*. The small folk must choose, for the first time, whether to leave: to the hills, through Brundahrim's gate, or to their kin at the Long Table.
- **AI and hook.** Thenon and Kradlon pay unless at war. The check runs in realm life's pulse, for Dobbum only.

### B3. Beings, wonders and places

| What | Tag | Rests on | Use |
| --- | --- | --- | --- |
| The Oath-Ring of Bulligon; the Stone of the Grey Ford | GNW, GIR | Dossier line 106 | Seats of the Stone-Tongues. The Oath-Ring is a candidate for a 3D landmark later |
| Arligon's stepping-stones and the black missing stone | GIR | Roots West line 26 | Relaid by a Blood-Price oath |
| The Road-Fire and the sealed Sea-Door | BRU | Roots West line 31 | Brundahrim's gate in B2c |
| Gromkerm's fist-knocker and its Wall of Grudges | GRO | Roots West line 32; realm roots west line 141 | The dwarves' own book of oaths |
| Dolw-Grewn and its small folk | DOB | Dossier lines 205–209 | B2c |
| Gektor's house at Sempos and his bottles | SMP | K142; Canon Policy line 72 | Owned by the Einar lane (F4) |
| The groves warded against trappers | WEL, BLU | `creature_realms.md` lines 16, 75 | Gektor's natural foes |
| The wolf-cursed clans of the West Wood | ULW | same file, line 49 | Neighbours of the proposed skin-changers (E7) |

### B4. Ties to the story

| Beat | The West's own answer |
| --- | --- |
| Einar as war-king (built) | The Stone-Tongues witness his terms, his peace restores Word, and the King Without a House is remembered in stone |
| The Crossing (built) | Pledges become stone-oaths, the Muster sells to both sides, and the Watch thins |
| The Knights of the Auric aspire to bring the star to a land that has never seen it (The Orders line 13) | The West, where the Deliverer's faith is weak and suspect (dossier line 111), is that land. Their landings meet the Stone-Tongues and the Temple Wardens |
| The seas (K144) | The Lantern-Wardens see the drowned dead and the corsairs first |
| Stranded armies (built) | The Shroud Banners carry the stranded banners home |

## C. What to build first

**East: the Kalioth Thread and the Weighed Peace.** These are the "old empires" and the "crowded and rich" halves of K142. The Thread gives eight courts a shared past and gives Erco a dangerous choice that is already adopted and built as focuses. The Weighed Peace gives every eastern war an eastern ending. Neither needs a map change. The Low Song comes third, because its disasters should land only after the AI can make peace.

**West: the Oath-Stones, then the Company Muster.** The Oath-Stones make the truce, the council and the pledges answer to western law, and they depend on nothing new. The Muster is the West's strongest identity and something the owner asked for (K148), but it waits on his answer about mercenaries. If that answer has not come by the time the Oath-Stones land, the Watch on the Vale goes second.

## D. Tranches and acceptance

| Tranche | Builds | Acceptance |
| --- | --- | --- |
| **T0, docs** | Answers recorded as a K row; F1–F3 fixed by the documentation curator; one shared orders-in-play contract (strength, seat, patron, raise decision, unit template, aspiration event, characters) written together with the plan for the nine, so all seventeen orders share one machine | The K row exists; no player-facing spec text says Gondolin, Avalon or Gunwaith |
| **T1, the Thread and the Upright Crown** | `tools/content/data/mechanics/east_depth.json`; `mech_east_depth.mjs`, run after `mech_eastern_kings.mjs` | `focus_inspect` and render of `zin_regional_erco` and `zin_shared_east_lands` before and after, with no revise verdict; `event_inspect` traces from each discovery; `decision_inspect` scenarios; probability baseline then compare; a build test that each flag is set once; the compiler's secrecy check passes |
| **T2, the Weighed Peace and the White Cord** | A decision in `zin_east_courts`; realm life's G6 skips eastern pairs | `decision_inspect` shows it only in East-against-East wars; a test that no pair is offered both; probability compare on `zin_realm.40` and `.41` |
| **T3, the Oath-Stones and the Stone-Tongues** | `mech_west_depth.mjs`, run after `mech_western_crossing.mjs` | `decision_inspect` scenarios; a test that a truce break costs Word once; probability compare on `zin_west.30` and `.31` |
| **T4, the Muster and the Shroud Banners**, or **the Watch and the Breadsworn** | B2b or B2c | The outbid chain traced; a test that an unpaid company leaves and raids; probability baselines |
| **T5, the rest** | The Low Song, the remaining orders, icons and event pictures through `hoi4_imagegen`; landmarks only when 3D work reopens | Assets validated, installed and recorded; a one-year Linux run with no new errors from these files |

Every tranche ships English localisation in UTF-8 with BOM, a page under `docs/` with its icon list, and its constants in `common/script_constants/`.

**Weighted surfaces for `hoi4_ai_probability_auditor`.** No number in this plan is final.

| Surface | Named scenarios |
| --- | --- |
| *The Old Crown* decisions | `kalioth_peace_rich`, `kalioth_at_war`, `kalioth_poor` |
| Erco's diadem focuses | `erco_historical`, `erco_free_count2`, `erco_free_count7`, `erco_order_strong` |
| Upright Crown rising | `order_60_erco_walls`, `order_90_erco_walls` |
| Volgan's offer | `wearer_threatened`, `wearer_safe` |
| Weighing, proposal and answer | `stalemate_one_year`, `proposer_losing`, `answerer_winning`, `lean_aligned` |
| Low Song actions and wakings | `drak_war_breath30`, `drak_peace_breath70`, `mora_breath50`, `breath45`, `breath85` |
| Oaths: swearing, answering, breaking | `threatened_neighbour`, `grudge_pair`, `oathless_partner`, `sworn_partner_weak` |
| Muster bids and sales | `two_bidders`, `oathless_bidder`, `kingdom_bidder`, `hirer_bankrupt` |
| Watch upkeep | `thenon_peace`, `thenon_pledged` |
| Existing weights changed (audit, patch, compare) | `zin_realm.40` and `.41` for eastern pairs, `zin_west.31`, Erco's focuses, the inputs to `zin_east_kneel_bias` |

## E. Open questions for the owner

1. **The East's sworn orders.** The proposed orders are:
   - the Hands of the Stair: river-temple scribes who hope to write the empty line of the old title;
   - the Gourd-Bearers: desert riders sworn to the wells, not to any king;
   - the White Cord: wardens of the market peace at Cereosa, whose blades stay tied;
   - the Upright Crown: a secret order sworn to the old Kalioth line.

   Which should exist? A) All four (recommended). B) All but the Upright Crown. C) Only the first two.
2. **The West's sworn orders.** The proposed orders are:
   - the Stone-Tongues: speakers of the oath-law of the standing stones;
   - the Breadsworn: men who guard the small folk's vale and are paid in bread;
   - the Shroud Banners: they hold the hired companies to their word;
   - the Lantern-Wardens: cape families who watch the sea for their dead.

   Which should exist? A) All four (recommended). B) All but the Lantern-Wardens. C) Only the first three.
3. **Names.** A) Use the first working name of each order and mechanic now, with the alternatives shown later (recommended). B) Show every option now.
4. **What the East builds first.** A) The Kalioth Thread (eight courts remember the old empire and Erco decides the diadem) and the Weighed Peace (eastern wars end with a weighing at Cereosa) (recommended). B) The Thread and the Low Song (the deep under the East wakes when it is dug). C) The Weighed Peace and the Low Song.
5. **What the West builds first.** A) The Oath-Stones (oaths sworn at standing stones bind, and breaking one shames a court), then the Company Muster at Toples once mercenaries are settled (recommended). B) The Oath-Stones and the Watch on the Vale (the small folk's guards thin when the men sail). C) The Muster and the Watch.
6. **Volgan in the East.** The Kalioth host died with Volgan's at Dardan. A) Whoever wears the diadem is offered a new Black Tribute (recommended). B) No: the East stays Aurevan's stage.
7. **Skin-changers.** A) A few clans of the West Wood who take the boar's and the stag's shape, hired as scouts and feared (recommended). B) Not in the West. C) Decide later.
8. **Gektor and Gwilid.** A) Two people: Gwilid, the forgetful wizard of Corogon's ports, and Gektor, the trapper of Sempos (recommended). B) One person, named Gektor. C) One person, named Gwilid.
9. **The diadem's hall.** The realm of Barzoth, iron golems keeping a last order, sits on the ruin where the diadem is walled up. A) Erco's shafts reach the hall from below, and the golems guard it (recommended). B) Erco must take Barzoth's land first.

## F. Conflicts found in canon or data

1. **Old names in the specs.** `eastern_kings.md` still writes Gondolin and Avalon (lines 30, 66, 68, 155 and 163), where the roster has Naamis (NAA) and Rhachia (RHA). The ids `zin_noris_friendship_with_gondolin`, `regional_gondolin` and `regional_avalon` keep the old names. `western_crossing.md` writes Gunwaith where the roster has Gunwyn. The East count of 35 countries in the eastern spec predates the creature realms added under K94 and K96.
2. **The Dominion of the East.** `eastern_kings.md` §6 makes kneeling courts subjects of "the Dominion of the East". K143, answering question 4 of the Aenor plan, makes it one Kingdom of Light.
3. **A flag for an event no longer in canon.** `00_shared_contract.md` still lists `zin_aurevan_crowned` (4A 1750), and `western_crossing.md` line 92 adds grudge on it. K143 removed that crowning from canon.
4. **Gektor and Gwilid.** Canon Policy line 72, K137 and K142 make Gektor a trapper with his realm at Sempos (SMP, people `gektor`). The West dossier (lines 225–227) and the roster's Corogon row say the card name Gektor was replaced by Gwilid, a forgetful wizard.
5. **The diadem's hall.** Rhabtarkia line 44 walls the diadem up in Barzoth's hall under Erco. The roster gives the Barzoth ruin to its own realm (BRZ). Erco's *The Wall Nobody Strikes* checks only `zin_deep_halls_opened`.
6. **Status headers.** Both Roots pages place the K68 adoption line inside their front-matter block and still say `status: proposed`, although K68 adopted them as established.
7. **Owl-folk.** K106 replaced the owl-folk, but Sterr-Chalwe (STE) still carries the people `iselwen` in the roster.
8. **Isolated focus.** `zin_shared_west_lands_a_house_of_healing` (line 659) is isolated (MCP finding).

**Promotion.** If the owner accepts this plan:
- Fold section A2 into `eastern_kings.md` or a new `east_lands_depth.md`.
- Fold section B2 into `western_crossing.md` or a new `west_lands_depth.md`.
- Fold the orders into the shared orders contract.
- Add the orders to the vault only after the owner adopts them.

Until then this plan stays in `docs/plans/east_west_depth/`, queued for the owner's answers. No earlier plan for this feature is unresolved. The related open items are the Aenor plan's unbuilt tranches, the unanswered list of eight mechanics, and the orders-in-play plan, which is not yet written.

## Lead's notes (14 November 2026)

**Source.** Written by `hoi4_improvement_loop_planner` on the lead's brief after K151 and saved by the lead unchanged above this section.

**Disposition.** Queued for the owner's answers to section E. Nothing in it is canon and nothing is built before he answers.

**Bearing of decisions the planner could not see.** Velkhar is Volgan (K146), as the plan already writes. Luisa and the fellowship travel in the East with Einar (K148). The mercenary mechanic's form is still with the owner, so the Company Muster (B2b) stays gated as the plan says.

**Conflicts found, and who clears them.** F1 (Gondolin, Avalon and Gunwaith still written in two specs and three identifiers), F2 (the Dominion of the East against K143's one Kingdom of Light), F3 (`zin_aurevan_crowned` after the 1750 crowning left the canon) and F6 (the Roots pages' status headers) go to the documentation curator with tranche T0. F4 (Gektor and Gwilid) and F5 (the diadem's hall and Barzoth) are questions 8 and 9 for the owner. F7 (Sterr-Chalwe's people after K106) goes to the peoples lane. F8 (the isolated focus) goes to the focus pass.

**The orders-in-play contract** named in T0 is not written yet; it covers the nine orders of K147 and whichever of these eight the owner adopts.

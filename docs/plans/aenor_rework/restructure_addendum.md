# Aenor: the restructure to answers 315 to 317 (addendum to plan.md)

**Status:** approved by the lead on 28 November 2026, with the rulings recorded in section 10: the Fourth Age alone passes 300; the Fifth Age is a band; Aenor takes 78 columns; this lane builds it. Originally a proposal for the lead's approval. The focus lane wrote it on 28 November 2026. The size target is answer 323's: Aenor 300 or more. Building waits for the approval (the lead's instruction). It restructures the tree that the owner approved at 139 focuses (answer 309; it lands first, as approved) to the owner's size: 300 or more, with many plays and paths (answers 315, 317, 323), restructured and not added on top (answer 316). Its method follows the lead's resize rules (`docs/plans/tier_b/RESIZE.md` section 4). Every new element is *proposed*. The lore basis, the owner's calls, the flags other systems read, the deep past and the decisions already designed are kept (`plan.md` sections 2, 9, 11, 15).

## 1. The size and the shape

| Part | Focuses | Share |
| --- | ---: | ---: |
| The trunk (every play passes through it) | 9 | 2% |
| Fourteen Fourth Age routes and the war band (section 3) | 292 | 81% |
| The Fifth Age band (section 5) | 60 | 17% |
| **Total** | **361** | |

The Fourth Age alone holds 301: the trunk and the routes.

**As built (28 November 2026, the focus lane):** 366 focuses: the trunk 8, the fourteen routes and the war band 298, the Fifth Age band 60. The Fourth Age alone holds 306. The canvas is 78 columns by 29 rows: the Fourth Age on rows 0 to 21, the band on rows 23 to 28. The as-built table per route is in the Aenor spec (`docs/specs/05_focus_trees/major/aenor.md`, Layout) and the build in `build_notes.md`.

- **The Fifth Age joins the tree as a band**, behind `allow_branch` on `zin_pp_fifth_age` and on each outcome's flag, as RESIZE.md 4.8 asks. It replaces the separate `aenor_fifth` tree of plan section 14, which was not built, and `load_focus_tree` goes with it. One tree reads as one designed whole (answer 316), and the completed Fourth Age stays visible.
- **The lead decides:** if the majors are to keep their Fifth Age trees as separate files, as Coldor's and Mirolon's plans do, the band becomes `aenor_fifth`. The Fourth Age tree then holds 281 focuses, and the 300 is met only by both trees together. The routes can grow by about 20 to bring the Fourth Age alone past 300.
- **The Fourth Age keeps all 139 approved focuses.** Their keys and rewards stay, so every reader holds. They move to the routes below, and their number in each route shows below.
- **About 142 new Fourth Age focuses.** With the band's 60, that is about 202 new focuses in all.

## 2. The trunk and its order

The trunk is the first-day situation that every play must face. It has nine focuses in three tiers, so the routes branch from a known state, not from a single root.

| Tier | Focus | What it does | Source |
| --- | --- | --- | --- |
| 1 | *The Golden Court* | the root; the Crown's Hand opened | kept (`golden_court`) |
| 2 | *The Rolls of Debt* | event: the Folding, the Great Sale, the pledges and the treaty lands shown; the fall's ladder named | new |
| 2 | *The Oath Summoned* | the Oath of Parim's yearly summons: who answers and who does not (loyalty read) | new |
| 2 | *The Temples' Due* | Temple Favour's first demand; opens the Temples route | new |
| 3 | *The Gold Way*, *The Law Way*, *The Iron Way* | each opens its route and pushes the Hand by one large step. Not exclusive, because the Hand is a balance (plan 5.1); each route's own turn carries its exclusive choice | the A block's heads, split into three |
| 3 | *The Crown's Old Rights* | opens the expansion routes | kept (`the_crowns_old_rights`) |

## 3. The routes

Fourteen routes, each with a premise, a turn, a middle and a payoff. Each of RESIZE's rules is applied:
- every growth way has its own line (4.4);
- every mechanic has an opening, changers and a transformation (4.5);
- every rivalry has a start and an end (4.6).

"Kept" counts the approved focuses that move into the route.

| # | Route | Premise | Turn (exclusive, changes later shape) | Middle | Payoff | Focuses | Kept | New |
| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: |
| R1 | **Hold by Gold** | the vain King's way | *Sale of Offices* or *Audit* (kept) | the Houses' credit line: borrow, the reckoning, the bought loyalty of a held realm (purchase line, rule 4.4) | the realm held by the Gilt; the King's Jubilee or the Court reformed | 18 | 6 | 12 |
| R2 | **The Regency of Gold** | the crown without a king | *The Regency's Candidate* (Eronel) or *A Crown Kept for No King* (kept) | the Gilded Crown's offices; crowns bought back one by one; Arcedor by succession (the union line). New: the Regency Council's seats sold or sworn (an advisor law); the Ledger's heirs pressed (a claim on a broken crown through its heir); the Houses' crown loan (gold now, Temple Favour later); the boy-king's court (a leader); the Regency's peace with the Lamp or its defiance (an event that sets the viceroy's road shut or open) | the Gilded Crown (cosmetic), a new king or a regency by law | 19 | 7 | 12 |
| R3 | **Hold by Law: the Charters** | the Charters of Parim kept honestly | *Golden Charters* or *Charters Renewed* (kept) | lapsed seats re-sworn, seat by seat (one focus each for the four folded crowns' seats, rule 4.5 on the fall); the voluntary vassalage line *The Charters Offered* to each free member | the Oath of Parim's faction rules and goals rewritten | 20 | 8 | 12 |
| R4 | **The Oath of Equals** | after the King, consent | *A Speaker for the Oath* or *The Crown in Council* (new government branch) | no held realm breaks at a crack; the Mantling by consent; the Oath's peoples (the ents, the giants, the riders) each sworn by their own form | the Free Crowns of Aenor (cosmetic), the Speaker's government | 16 | 7 | 9 |
| R5 | **Hold by Iron: the Army and the Strait** | the march captains and the Golden Guard | *Commissions for Sale* or *by Merit* (kept) | the march garrisons (resistance and compliance); the strait: Fotan by homage (homage line), the pilots' quay by border war, Lerendor's standing | the strait held | 20 | 10 | 10 |
| R6 | **The Captains** | the throne abandoned to the march | *The Captains' Rule* or *Open the Temple Vaults* (kept) | the Marcher Captains' rising (provoked or cancelled); broken realms restored by war, one line each (subjects by war, rule 4.4). New: the captains' compact (the march states' compliance law); the free companies' muster (mercenary divisions); the rolls of the march (the seats re-sworn by the sword); the Wall's captains called south (Kingson's garrison turned to the crown); the captains' council at Parim (a government by the generals) | the Captains' Regency lifts the Lamp's Peace | 19 | 4 | 15 |
| R7 | **The Pledges and the Treaty Lands** | the debts and the treaties of the golden years | for each pledge, *Pay* or *Press* (kept); for the treaty lands, *Keep the Treaties* or *Break Them* (new) | Naizim and Gaeletanon by purchase or by border war; each of the six treaty lands its own focus, broken at its own price (plan 5.3); Owlmead | the treaty lands open or kept as the Oath's peace | 18 | 6 | 12 |
| R8 | **The Wall and the Far Shore** | Aenor's frontier and its kin | *The Kin-Oath Renewed* or *The Claims of Discovery* (kept) | the Wall Gates and Kingson's watch; the Lororotume waste settled (settlement line); Velmeron chartered (chartered release line); the western kin crowns or the western coast | the far shore bound or claimed; Kingson guarded | 20 | 6 | 14 |
| R9 | **The Golden Cause** | the league sworn when Parim fell | *The Cause Answers the Court* or *the Frontier* (kept event, now a focus pair) | rangers, the Dusk Ride (raid), the Watch (agency), the wards against Zol's dead, the King's Health intrigue | the faction renamed; the Cause given to the Heir | 18 | 10 | 8 |
| R10 | **The South** | Mirolon's warnings and Herez's tolls | *Heed Mirolon* or *Laugh at the Lamps* (new) | the South Pass; Mirolon guaranteed; the exile court; Herez's toll answered; the Bloody Forest's edge watched (the Night Watch). New: the beacon-silver paid again (the Long Fire's Parim tower kept lit); Herez's heron watch shared (intelligence on Nazerun's musters); the Southern Marches Pact joined (a defensive pact with the free south); the forest's edge settled (wild land, the men's settlement); Halia's tolls challenged (a trade fight short of war) | Mirolon restored (the Ember Hunt), or the south let go | 19 | 5 | 14 |
| R11 | **The Temples and the Gilded Viceroy** | the temples' help is the trap | *One Faith, One Realm* or *The King's Own Counsel* (kept) | the Houses' relief, the levy by the rolls, Merovan's seals; on the client road the viceroy's line: the Knights of the Auric, the Quiet Hand | the Lamp's sword, or the hidden men and *Break the Lamp* (independence war) | 20 | 12 | 8 |
| R12 | **The King Endures** | the plot exposed and the Council's War won | *Arrest the Keeper of Seals* or *Seize the Houses' Ledgers* (kept) | the temples of the Twelve reopened in the lake ring; the war on the temple-state (player only); the King sobered. New: the King's new council (advisors replaced); the Houses' debts repudiated or honoured (gold and the Houses' footholds); the treaty lands' Lamp's Peace undone by law; the King's progress through the crowns (each old crown's loyalty and Mantle-right); the King's heir named (the succession fixed before the Fifth Age) | *The King and the Stranger* | 17 | 6 | 11 |
| R13 | **The Heir and the Mantle** | whoever unites men wins (K138) | the seven laws are a web, not a ladder; each crown has a three-focus line: approach, the act, the oath | the Oak-Sworn, the Skyblood, Parim retaken, the seven crowns, each by its own law (plan 5.2) | *Proclaim the Second Mantling* (formable), then the Mantled realm's four focuses (cores, the Charter of Equals, the crowns' councils, the Mantle worn) | 34 | 21 | 13 |
| R14 | **Parim Alone: the Crown Ring** (new) | the historical path breaks Aenor | *Hold the Lake Ring* or *The Court in Exile* (new) | the playable rump: the lake ring chartered back, the old crowns courted, the western holders bought out or driven off | Aenor remade from the ring, joining the Mantle at its act | 16 | 0 | 16 |
| — | **Beset and the Crown of Aen** (the war band, rule 4.7) | the War of the Last Crowns on five fronts | the fronts ordered by the player; each front its own line (two or three focuses, a mission with real ends) | the five fronts | the coronation | 18 | 12 | 6 |
| — | **The Lake and the Roads** (the economy, folded into the routes it serves) | the realm's wealth, which holds it together | none | Safeton's toll or its west bank (R7); the mint, roads and granaries (R1); the two workshops (R5 and R8); the universities (R4) | as the routes | (in the routes) | 9 | 0 |

The route rows sum to 292; with the trunk's 9 the Fourth Age holds 301 (the lead's ruling: the Fourth Age alone passes 300). The "Kept" column is an estimate (120 of the 139). The Lake and the Roads' nine and the A block's remaining heads also sit inside the routes. The exact by-key table of what moves where is part of the build, as plan section 18 was.

**The real alternatives** (RESIZE.md 4.3): seven turns change what comes after, not only the reward:
- Pay or Press;
- the Kin-Oath or Discovery;
- the Cause's master;
- One Faith or the King's Own Counsel;
- the Regency's two roads;
- the Captains or the Vaults;
- Hold the Lake Ring or the Court in Exile.

Five routes are never historical: the Captains, the war of the treaty lands, the Claims of Discovery, Break the Lamp, and the Court in Exile.

## 4. What moves where (the restructure, answer 316)

- **The A block (11) is split.**
  - Its three heads become the trunk's three ways.
  - Its Gold line goes to R1 and its Law line to R3.
  - *The Ledger of Heirs* moves to R2, beside the succession union.
- **The economy block B (9) is dissolved into the routes it serves.** As one block of buildings it read as a side street.
- **The Old Rights X (12) becomes two routes.** R7 holds the debts and the treaties; R8 holds the frontier and the far shore. Each gets the lines that were missing: the six treaty lands one by one, the settlement of the waste, Velmeron's charter.
- **The Golden Cause D (15) splits** at its natural fork: the Cause itself (R9) and the South (R10).
- **The Mantle (11) and the Heir (10) merge into R13.** They are one story, uniting men. Each crown gets a full line, not one focus.
- **The Abandoned Throne L (4) grows** into the Captains (R6).
- **The Fifth Age's Crown Ring comes forward** into the Fourth Age as R14 (Parim Alone). The historical path breaks Aenor in the Fourth Age, so the rump needs its play there, not only after 1760.
- **The trunk is new.** Today's tree has one root and the routes hang from blocks.

## 5. The Fifth Age band (60, behind `allow_branch`)

| Band | Focuses | Gated by | Carries (plan section 10, the approved F beats) |
| --- | ---: | --- | --- |
| The Mending (all outcomes) | 14 | `zin_pp_fifth_age` | the Counting of the Dead, the burned towns, the homeless roads, Dardan white again, the Red Oaks, the powder secret (after 1776), the Crown's Inheritance, the successor crowns settled |
| I. The King's Peace | 12 | Einar crowned | the Peace of Orsevel (answer 307's names), the temples' question, the Ember Hunt, the embassy to Gala, the Dark King freed, the plateau resettled, Under One Oak |
| II. The Long Mending | 10 | the King endures, the Regency, Equals or the Captains | the debts of the golden years, the childless crown's heir, the merchant houses' reckoning, the lake ring returned, the other crown, the Gilded Peace |
| III. The Crown Ring | 8 | Parim alone or in exile | the war of the ring and Aenor remade, continuing R14 |
| IV. Under Another's Star | 10 | a Sworn Realm of the Lamp, or Volgan's client | the lamp gutters, the Black Oath broken, the Faithful Realm or the Lamp Broken, a crown of its own |
| The late age (1780 to 1800) | 6 | `zin_pp_fifth_age` and the date | the Reckoning foretold, the count of the dead, the heir's question, the Second Charter of Parim |

## 6. The plays (answer 315: "many different plays and paths")

Ten plays, each a full run from the trunk to a payoff that changes the map, the government or the name:
1. **The Gilded King:** Gold and the Regency, close to the historical path.
2. **The Law King:** the Charters and the Oath of Equals.
3. **The Iron Captain:** the Army, the Strait and the Captains' Regency.
4. **The Heir's Crown:** the Cause, the Heir and the King's Peace.
5. **The Mantler:** the seven crowns won by their laws, then the Second Mantling.
6. **The Viceroy:** the Lamp's sword, or the viceroy who breaks the Lamp.
7. **The King Who Endured:** the plot exposed, the King sobered, the Long Mending.
8. **The Outward Crown:** the treaty lands, the Wall and the far shore.
9. **The Southern Shield:** the Cause and the South, with Mirolon restored.
10. **The Crown Ring:** Parim alone, rebuilt into Aenor.

Each play crosses at least three routes, so routes meet. For example, the Mantler needs R3's re-sworn seats for the folded crowns and R7's redeemed Gaeletanon for Torenor.

## 7. Layout

- **Rows 0 to 2** hold the trunk, centred.
- **Rows 3 to 18** hold the fourteen routes in columns, ordered so that routes which meet sit side by side:

  | Columns | Routes |
  | --- | --- |
  | 0 to 9 | Gold and the Regency |
  | 10 to 19 | Law and Equals |
  | 20 to 29 | Iron and the Captains |
  | 30 to 41 | the Pledges and the Wall |
  | 42 to 49 | the Cause and the South |
  | 50 to 57 | the Temples, the Viceroy and the King Endures |
  | 58 to 71 | the Heir and the Mantle |
  | 72 to 77 | the Crown Ring |

- **Rows 20 to 23** hold the war band, under the routes it gathers.
- **Rows 25 to 31** hold the Fifth Age band.
- The canvas comes to about 78 columns by 32 rows.
- **The lead decides:** the K189 42-column cap cannot hold 332 focuses at a readable fill. The proposal lifts the cap for Aenor alone, as vanilla's widest trees do (about 60 columns). The other way keeps 42 columns and runs about 50 rows deep. The focus tools then lay it out as for Coldor: inspect, render and compare.

## 8. What else changes with it

- **Decisions:** about 30 new, under the same rules (plan section 15): R7's treaty actions, R8's waste and charter actions, R10's southern answers, R14's ring actions, and the Mantle's three-step crowns.
- **Pending rows** grow with roster v2: Merandor, Avenora and Torenor's realms, Velmeron, Dardan, the western holders. The pending tables hold them as today.
- **Readers:**
  - the flags of plan section 9 keep their setters;
  - the achievements that read focus ids are rewired again where a key moves route (the keys stay, so most need nothing);
  - the build notes list each one.
- **AI:** the historical weights of plan section 12 carry over by key; the new routes get the auditor's scenarios S1 to S8 and four new ones (the rump, the treaty war, the far shore and the South).

## 9. To the lead

1. Approve the restructure, or say which route to change.
2. Choose where the Fifth Age goes: inside the tree as a band (recommended, RESIZE.md 4.8), or a separate `aenor_fifth`.
3. Choose the layout: 78 columns for Aenor alone (recommended), or the 42-column cap at about 50 rows.
4. Builder lanes:
   - At the pace of Coldor's build (one lane, about a working day for 91 focuses with its mechanics), Aenor's about 200 new focuses are about two lane-days.
   - The twelve other majors at 200 or more need about 110 to 150 new focuses each: about 1.5 lane-days each, or about 18 lane-days in all.
   - To reach them within the week's pacing (answer 321), the focus lane asks for **three more builder lanes** on Opus at effort high, one tree each at a time, with this lane reviewing and writing the addenda. Mirolon's and Coldor's addenda follow this one.

## 10. The lead's rulings (28 November 2026)

1. **Size.** The Fifth Age is a band inside the tree, as proposed. The owner's "300 at least" counts the Fourth Age, so the Fourth Age alone passes 300. Twenty real focuses are added where the plays were thinnest: five each in the Regency (R2), the Captains (R6), the South (R10) and the King Endures (R12), each with a real effect (section 3). The tree is 361 in all.
2. **Layout.** 78 columns for Aenor alone. Renders shown to the owner must look like the game (answer 319). The offline renderer cannot yet draw focus states or the window (feature request hoi4-agent-tools#326), so the owner sees a game capture after the build.
3. **The band's gate.** `zin_pp_fifth_age` is set only by the peoples' module, which ships off by default (`ZIN_PEOPLES=1`). So the band opens on the first of these, the rule that module uses itself, and can never stay shut:
   - `zin_pp_fifth_age`;
   - any ending flag of the story events (`zin_ending_lost_cause`, `zin_ending_children_of_volgan`, `zin_ending_ashen_throne`);
   - from 1 March 1760.

   The build adds the band's refresh (`mark_focus_tree_layout_dirty`) at those moments, so the band appears when its gate opens.
4. **Lanes.** No more builder lanes now (answer 321, the week's pace). This lane builds Aenor, then writes the Mirolon and Coldor addenda for approval. The lead puts the majors' timeline and the cost of more builders to the owner.

# Safeton: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane from the seed `docs/plans/realm_tree_seeds/middle_lands.md` (Safeton, earned) and the realm file `docs/world/realms/middle_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Einar before `zin_einar_named`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; K68 (the barge-folk at the lake's mouth; Aen paid Avenora's war debts to the ship-houses); K151 and answer 252 (Sulbael's grove spirits in Safeton Wood); K163; K180 (the fall's Debt Rolls and pledges, lead-accepted working design); the Fifth Age proposal (the crowns' rebuilding; the toll war with Avenora).

**Base material:** the realm file (Safeton, Zelona and Tazon, Sulbael, Avenora, Freshon, Pazoma); the conflict `middle_safen_tolls`; Aenor's approved plan (the fall, the Debt Rolls, the Bride Law's Avenora, *Buy a Crown Back*); the approved Volgan plan (his host up the coast); the peoples' spec `men.md` (the sea variant).

**MCP baseline:** Safeton has no tree of its own. It runs the shared tree `zin_shared_concord_dominions` (66 focuses: the dominion's charter 13%, the Golden King's death 0%, the dark comes 29%; about 14% by focus count). This plan gives it its own tree (tag SFT); the shared tree stays for the dominions that keep it.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Safeton is the ship-houses at the lake's mouth: 15 states, seat Safeton, about 1.8 million, free and in the Oath. Harbour-Master Ronric Safarel is chosen among the houses; every ship-house keeps a vote and a chain-key.

- It sets the toll on the Safen, the lake's one road to the sea, and every lake realm's trade pays it.
- Avenora claims the Safen's west bank; Zelona's vine towns play the two against each other; Sulbael's grove spirits keep the springs of Safeton Wood, which feed its wells.
- It profits from every war that needs grain moved.
- History: in the War of the Last Crowns it sells to all sides until Volgan's host comes up the coast; in the Fifth Age the Safen's tolls are the price of the crowns' trade, and Safeton is the realm most likely to buy lands of the broken union for their debts.

**The first real choice:** whom to sell to in the war: everyone (the toll's neutrality), the heir, or the Lamp.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The barge-folk kept the lake's mouth by bargain; Aen paid Avenora's war debts to the ship-houses | chapter canon (K68) |
| The toll-chains across the Safen; the ship-houses' votes and chain-keys | chapter canon |
| Avenora's west-bank claim; Zelona between them; Sulbael in Safeton Wood | chapter canon; K151; answer 252 |
| The fall's debts and pledges | K180 (lead-accepted working design) |
| The Chain Silver, the toll levels, bought lands, the Lake League, every focus and number | **proposed** |

## 3. Safeton's own mechanics

### 3.1 The Toll-Chains (unique, proposed)

- **Four levels:** open (no toll), the old toll, the high toll, the chains closed. The level is set by decision (*Set the Safen's Toll*, 25 PP, 180-day cooldown).
- **What each level does:** every lake realm (the realms on the Great Lake's shores) takes a dynamic modifier by the level (consumer goods and trade efficiency from +5% at open to −10% at the high toll). Safeton's Chain Silver income rises with the level.
- **The chains closed:** no ship enters or leaves the lake without Safeton's leave (naval access through the Safen's sea zones denied; a closed strait); Safeton's income stops and every lake realm's opinion falls by 30.
- **Toll war:** a realm whose trade is hurt for a year by the high toll or the closed chains may answer by embargo (an event) or by a border war on the Safen's west bank (Avenora's old claim).

### 3.2 The Chain Silver (unique, proposed)

- **The treasury** (`zin_safeton_silver`, 0 to 2,000, start 300): the tolls' yield, added monthly by the level.
- **What it buys:** a ship-house back (3.3), a fall realm's debt (3.4), a vote at a rival's court (an opinion and an influence push), mercenaries in war (the Klungori Guard, Grant's trolls' road, the world's free companies), and the Lake League's charter.

### 3.3 The Ship-House Votes (unique, proposed)

- **Nine ship-houses**, each with a chain-key and a lean (the sea, the lake, the grain). The Harbour-Master is chosen by five keys.
- **A house bought:** a rival (Avenora, the Kingdom's Houses of the First Light, a great crown) may buy a ship-house (an event): a bought house is a plot, and at the next choosing it votes for the rival's man. *Buy Back the House* (200 silver) ends it.
- **Three houses bought** by one rival make the next Harbour-Master that rival's creature (a government change toward the rival; an event chain to undo).

### 3.4 Bought Lands (unique, proposed)

- **Buy the Debt** (decision, a fall realm whose crown is in debt: a lapsed seat, a pledge, a broken realm of the fall): for Chain Silver scaled by the state's size, one state transfers to Safeton (`transfer_state` by the debtor's event), with its people's consent shown as a compliance bonus.
- **Limits:** one purchase a year; never a state of a realm at war with Safeton; never a core of a realm whose crown refuses (the refusal is an opinion loss for both).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Toll-Chains (block C) | The Safen as purse and weapon | — | The toll levels; the chains closed; the toll war won or settled |
| R2 The Ship-Houses (block H) | The houses and their keys | Buy back or open the votes | The houses held; the Harbour-Master's own |
| R3 The Lake League (block L) | The lake's free towns in one league | — | Tazon, Zelona and the free towns; the Lake League formable |
| R4 Bought Lands (block B) | The broken union's states bought | — | States bought for their debts; Zelona as a client |
| R5 Sell to Whom (block W) | The war's trade | Sell to all, to the heir, or to the Lamp | The war's gold; Volgan's host up the coast |
| R6 The Crowns' Toll (block F, Fifth Age) | The rebuilding paid through the Safen | The League or the toll war with Avenora | The Lake League's charter; Avenora's claim settled |

## 5. Every way Safeton grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Purchase | fall realms' states (lapsed seats, pledges, broken crowns) | *Buy the Debt* |
| A client | Zelona (the vine towns, 4 states) by a toll charter | *The Vine Charter* |
| The Lake League by treaty | Tazon (2 states), Zelona and the lake's free towns | block L |
| A border war | the Safen's west bank, when Avenora presses its claim | *The West Bank Held* |
| A grove's bargain | Sulbael (the springs of Safeton Wood) as a protected realm | *The Bargain of the Springs* |
| Formable | the Lake League (a merchant league of the Great Lake) | *The Lake League* |

## 6. Conflicts short of war

`middle_safen_tolls` (the toll-chains, bought votes, marriage schemes with Avenora); a ship-house bought; embargoes; the chains closed; Sulbael's springs turned bitter if the wood is harmed.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Fall of Aenor | the fall realms' debts (*Buy the Debt*); the Bride Law's Avenora and its west-bank claim; *Buy a Crown Back* (Aenor) competing with Safeton's purchases |
| The Kingdom of Light and the Houses | the Houses may buy a ship-house; selling to the Lamp |
| Volgan's march up the coast | the war route's end |
| The Western Crossing | the West's lift and grain through the Safen |
| Pazoma and Freshon | the lake's guild city and springs as League members |
| Peoples: men, Courts and Fealty (sea variant) | `zin_pp_men_marque_open` (the ship-houses' letters of marque in a toll war); `zin_pp_men_add_fealty` (the houses' fealty). **Request to the peoples' lane:** Safeton's Great Court is the ship-house votes (3.3). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The crowns' toll:** the rebuilding's grain and stone pay the Safen; Safeton's silver doubles, and the crowns' opinion falls with every year of the high toll.
- **The Lake League** chartered by the League of the Crowns, or a toll war with Avenora over the west bank.
- **The bought lands** kept or given back for a treaty.
- **Instead:** a Safeton taken in the war (Volgan's coast) is a lake port of whoever holds it, and its houses rebuild in exile at Tazon.

## 9. AI

- **Historical:** the old toll; the houses held; the Vine Charter; sell to all in the war; the high toll in the war's grain years; Volgan's host met on the coast; the crowns' toll in the Fifth Age.
- **Never under HISTORICAL:** sell to the Lamp; the chains closed before CP 11; the west bank taken by war.
- **Factors:** the Chain Silver; the houses' leans and any bought house; the lake realms' opinions; Volgan's march.
- **Scenarios:** S1 historical start; S2 a house bought; S3 the war's trade (CP 11); S4 the coast (CP 15); S5 free play, the Lake League; S6 Fifth Age, the toll war.

## 10. The tree, focus by focus

### C. The Toll-Chains

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_toll_chains | The Toll-Chains | — | 35 | Opens *The Toll-Chains* (3.1) and *The Chain Silver* (3.2). | mechanic |
| the_chain_keys | The Chain-Keys | the_toll_chains | 35 | *Close the Chains* unlocked (3.1). | unlock |
| the_grain_ships | The Grain Ships | the_toll_chains | 35 | The grain trade's toll: in any war on the lake's shores the silver's income doubles. | mechanic |
| the_sea_trade | The Sea Trade | the_grain_ships | 35 | Trade treaties with the West's ports and Lerendor's strait: the lake's sea trade carried by Safeton's ships (silver +, and Lerendor's dues on Safeton's ships halved by treaty). | diplomacy |
| the_toll_court | The Toll Court | the_chain_keys | 35 | A toll court at the Safen: a lake realm's embargo against Safeton costs it twice as much opinion with the others. | diplomacy |
| the_west_bank_held | The West Bank Held | the_toll_court | 35 | Forts on the Safen's west bank; Avenora's claim answered by a border war if pressed. | map |
| the_toll_war | The Toll War | the_west_bank_held; available: a lake realm's embargo | 35 | A toll war's terms: the embargo broken by a treaty (the toll at its old level for ten years and the realm's opinion restored) or by the marque. | diplomacy |

### H. The Ship-Houses

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ship_houses | The Ship-Houses | — | 35 | Opens *The Ship-House Votes* (3.3). | mechanic |
| the_harbour_masters_choosing | The Harbour-Master's Choosing | the_ship_houses | 35 | The choosing's event (five keys); a rival's man may stand. | event |
| the_safen_yards | The Safen Yards | the_harbour_masters_choosing | 35 | Unlocks the MIO *The Safen Yards* (barges, cogs and convoys). | unlock |
| buy_back_the_houses | Buy Back the Houses | the_ship_houses; excl open_the_votes | 35 | *Buy Back the House* at half silver. | unlock |
| open_the_votes | Open the Votes | the_ship_houses; excl buy_back_the_houses | 35 | The houses' votes cast in the open: no house can be bought in secret (a buying is seen, and the buyer's opinion falls with every house). | mechanic |
| the_houses_agree | The Houses Agree | buy_back_the_houses \| open_the_votes | 70 | The Harbour-Master's own: no bought house for ten years; the houses' fealty +10. | identity |

### L. The Lake League

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lake_towns | The Lake Towns | — | 35 | Envoys to Tazon, Zelona, Pazoma and Freshon: trade treaties and opinion +15. | diplomacy |
| the_vine_charter | The Vine Charter | the_lake_towns | 35 | Zelona's vines toll-free for its homage: Zelona a client (a subject by event); Avenora's opinion −20. | map |
| the_fen_trade | The Fen Trade | the_lake_towns | 35 | Tazon's salt-and-egg trade with the witch-queen's court protected (Tazon's opinion +25; the Houses' opinion −10). | diplomacy |
| the_bargain_of_the_springs | The Bargain of the Springs | the_lake_towns | 35 | Sulbael's springs: the old bargain renewed (Sulbael protected; Safeton's wells sweet: stability +3%), or broken (the wood's timber for ships, the wells bitter). | diplomacy |
| the_league_charter | The League Charter | the_vine_charter and the_fen_trade | 70 | A league of the lake's free towns (a faction led by Safeton). | diplomacy |
| the_lake_league | The Lake League | the_league_charter; available: three members | 70 | Unlocks the formable *The Lake League*. | identity, unlock |

### B. Bought Lands

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_debt_rolls | The Debt Rolls | the_toll_chains; available: Aenor's fall begun | 35 | Unlocks *Buy the Debt* (3.4). | unlock |
| buyers_of_seats | Buyers of Seats | the_debt_rolls | 35 | A lapsed seat's debt bought at once (one state); the Debt Rolls' cost −25%. | map |
| votes_abroad | Votes Abroad | buyers_of_seats | 35 | Unlocks *Buy a Voice at Court* (silver for a rival's opinion and its court's lean: a council vote, a war vote or a marriage swung). | unlock |
| the_pledges_bought | The Pledges Bought | buyers_of_seats | 35 | A pledged border land's pledge bought from its holder (Naizim's from Konori, or Gaeletanon's from Dovhrim): Safeton becomes the pledge's creditor (it may sell it back or claim it). | map, diplomacy |
| bought_not_won | Bought, Not Won | the_pledges_bought | 70 | Every bought state cored after five years held; no bought state can be taken by a border war. | map |

### W. Sell to Whom

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_war_trade | The War Trade | — (available: `zin_war_of_last_crowns`) | 14 | Opens the dividing choice. | event |
| sell_to_all | Sell to All | the_war_trade; excl sell_to_the_heir, sell_to_the_lamp | 35 | Historical. Neutral trade: every side's convoys pay; no side's war goal on Safeton for a year unless it closes the chains. | diplomacy |
| companies_for_silver | Companies for Silver | the_war_trade | 35 | Unlocks *Hire a Free Company* (silver for the Klungori Guard's or another free company's divisions for a year). | unlock |
| sell_to_the_heir | Sell to the Heir | the_war_trade; excl the other two | 35 | The heir's host fed through the Safen: Regard +15; the Lamp's realms embargoed. | diplomacy |
| sell_to_the_lamp | Sell to the Lamp | the_war_trade; excl the other two | 35 | The Kingdom of Light's grain: silver ×2 for the war; the heir's Regard −25. | diplomacy |
| volgan_on_the_coast | The Host on the Coast | sell_to_all \| sell_to_the_heir \| sell_to_the_lamp; available: Volgan's host on the coast | 35 | The chains closed against the host (naval access denied; the coast's forts); the houses' ships armed (marque). | mechanic |
| exile_at_tazon | The Houses at Tazon | volgan_on_the_coast; available: Safeton's capital occupied | 35 | The houses' court in exile at Tazon: the silver kept; the chain-keys kept; the return's claim. | identity |

### F. The Crowns' Toll (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_crowns_toll | The Crowns' Toll | — | 35 | The rebuilding's trade through the Safen: silver ×2; the toll level's opinion effects ×2. | mechanic |
| the_league_chartered | The League Chartered | the_crowns_toll; excl the_west_bank_war | 70 | The League of the Crowns charters the Lake League (a seat in the League; a guarantee of the Safen). | diplomacy |
| the_west_bank_war | The West Bank War | the_crowns_toll; excl the_league_chartered | 35 | Avenora's claim fought out: a border war over the west bank; won, Avenora's claim ends. | map |
| lands_given_back | Lands Given Back | the_crowns_toll | 35 | Bought states sold back to their crowns for treaties (each a defensive pact and silver), or kept. | diplomacy, map |

**Total:** 7 (C) + 6 (H) + 6 (L) + 5 (B) + 7 (W) + 4 (F) = **35** focuses. Its silver and toll mechanics carry most of its play; the focuses open and sharpen them.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Set the Safen's Toll* | the_toll_chains | — | 25 PP | 3.1 | 180 d | historical: the old toll; high in war |
| *Close the Chains* | the_chain_keys | — | 50 PP | 3.1 | 365 d | at war with a lake realm |
| *Buy Back the House* | the_ship_houses | a house bought | 200 silver | 3.3 | — | always |
| *Buy a Voice at Court* | votes_abroad | a rival court | 100 silver | its opinion +20 and one vote swung | 180 d | when a vote is close |
| *Hire a Free Company* | companies_for_silver | at war | 150 silver | a free company's divisions for a year | 365 d | at war |
| *Buy the Debt* | the_debt_rolls | a debtor fall realm's state beside Safeton or on the lake | silver by size | 3.4 | 365 d | when silver ≥ 800 |

**Missions:** *All Ships Pay* (the tolls held through the whole great war without the capital taken: the Lake League's formable easier).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| C | 7 | 100% | 0 | 0 | the west bank border war | 0 | 0 | 2 |
| H | 6 | 100% | 0 | 0 | 0 | 0 | 1 | 1 + 1 MIO |
| L | 6 | 100% | 0 | 0 | 0 | Zelona | 1 formable | 0 |
| B | 5 | 100% | a pledge | bought states | 0 | 0 | 0 | 2 |
| W | 7 | 100% | 0 | 0 | 0 | 0 | 1 | 1 |
| F | 4 | 100% | 0 | 0 | the west bank war | 0 | 0 | 0 |

## 13. Layout intent

C at columns 0 to 5 with B under the toll-chains (rows 3 to 6), H at 7 to 10, L at 12 to 17, W at 19 to 23; F in its own band under H and L. About 24 columns by 8 rows; the K189 method.

## 14. Cut, merged and kept

Safeton leaves the shared dominions tree; none of its focuses carry over (the shared tree stays for the realms that keep it).

## 15. Achievement hooks

*All Ships Pay*: hold the Safen's tolls through the whole great war without being taken (very hard). *Bought, Not Won*: gain three states by purchase (hard). *The Lake League*: form it (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Set the Safen's Toll, Close the Chains, Buy Back the House, Buy the Debt. Event pictures: The Toll-Chains; The Harbour-Master's Choosing; A House Bought; The War Trade; The Lake League.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/safeton.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

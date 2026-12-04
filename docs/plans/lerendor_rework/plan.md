# Lerendor: the focus-tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (built after Volgan); its lore stays proposed. Written 28 November 2026 by the lore lane, to the brief `docs/plans/major_rework/brief.md` with Aenor's plan as the pattern and the approved Mirolon, Coldor, Noris, Magical Forest, Gala, Zol, Stabilo and Volgan plans as the next examples. It is plan-only: no gameplay file, spec or tree was edited. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No text names Afrit before `zin_afrit_revealed`; no text names Einar before `zin_einar_named` (he comes to Lorvik as "the stranger").

**Rules applied:** owner answers 273 to 275, 281 and 282, 284, 286 and 287, as in Aenor's plan; answer 46 (Lorvik and Sonargur); answer 243 (the crown of 1A 840); answer 269 (Lerendor's 26 states); the Canon Policy ruling of 27 November (the wedding of 4A 411 joined two crowns and founded nothing); K68, K134, K178 (the Sundering and the writs).

**Base material:** the realm file `docs/world/realms/north_lands.md` (Lerendor, Raggar, Floodskar, Lomkerm, Eilaar, R'en, Molot, Heodwa, Nordwind, Silkarun, Mush, Tolvael, Moggrum and the small crowns); the conflict map `docs/world/conflicts.md` §6 (`north_sceptres`, `north_masts`, `north_raggar`, `north_toll`, `north_ren`, `north_lakewrit`, `north_highgate`, `north_vulsel`, `north_silver`, `north_whale`, `north_molot`, `north_lampcrown`, `north_eronel`); the mechanic `docs/specs/04_mechanics/lerendor_narrow_strait.md` (strait standing, the toll quarrel and dues, the Sounding Whale, the three routes, the call to war, the withdrawal, closing the strait, the Dark Lands, Zol's dead); the current spec `docs/specs/05_focus_trees/major/lerendor.md`; the layout pass `docs/plans/focus_layout/lerendor_k189.md`; the Fifth Age proposal (F01, F03, F15, F19).

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_lerendor`, strict substance by route: the Strait Treasury 40%, the Fleets 21%, the Two Crowns (with the three routes) 63%, the Leren Compact 73%, Across the Dark Straits 64%, the Long Watch 33%: about 54% by focus count. The tree has 127 focuses on 33 columns; 3 claims, 3 war goals, no subjects made. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**One correction to the current tree.** Its branch *The Two Crowns* and the mechanic's §3 play Lerendor and Lerendor's North as one union under one throne. Under roster v2 and K178 the Sundering of 4A 1697 to 1700 left the North (Eilaar, the White King) free in fact; Lorvik keeps only the title of both crowns and an unpressed claim. The rework replaces that branch with the Speakers' Hall (section 5.2) and the Two Sceptres (the claim on the North, section 6 R5).

---

## 1. What the tree is for

### The player's problem on 1 Thaw 4A 1748

Lerendor is the crown of the Leren of the Strait: 26 states, seat Lorvik at the Leren mouth with the old toll-fort Sonargur on its cape, about 1.5 million with the writ lands. King Ferlin III of House Sonarvik leads the Sounding Whale with Eekedor and is overlord of Raggar, Floodskar, Lomkerm and, in the Dark Lands, Kerhav; it holds Dolpar, Mustnom and Hrakbrund by writ.

- **It guards the strait but does not hold it.** R'en holds the narrowest point and lives on serving two masters.
- **It is bound to Aenor and resents it.** The Treaty of the Narrow Strait of 4A 512 binds the North to defend Aenor in war; in 4A 1716 its envoys were laughed out of Parim over the strait dues, and the quarrel was never settled.
- **It lost the snow country.** The Sundering left Eilaar free in fact; Lorvik won in the lake what it lost in the snow: the writs over Dolpar, Mustnom's road, Hrakbrund's High Gate and the forests. Each writ land remembers.
- **The Speakers' Hall approves every tax.** The strait captains, the writ-holders and the Loyal North of Raggar pull three ways; the king cannot raise a levy the Hall refuses.
- **History.** It reopens the toll quarrel in 1749; in 1751 the Question of the Strait is answered with the North Stands Apart; it leaves the treaty within weeks of the War of the Last Crowns (CP 12); when the dead reach the northern shore it guards its coasts, closes the strait to belligerents and leaves Eilaar's capes to Eilaar; after CP 19 free companies sail to the stranger's host, the crown does not.

### The big choices

1. **How the Hall leans:** to the captains (dues and fleets) or the writ-holders (the lake and the hills), with the Loyal North as the weight (section 5.2).
2. **What to do with each writ:** press it into rule, renew it for coin, or sell it back (section 5.1).
3. **How to answer Parim:** keep the treaty toll, raise the full dues, or close the strait.
4. **How far the Sounding Whale reaches:** the small crowns drawn into the Compact, protected, and in the end a league with a court.
5. **The Question of the Strait:** honour the treaty, stand apart (historical), or seize the strait.
6. **After the war (Fifth Age):** the Peace of Orsevel, the Writ Years, the Northern Crowns and the Sceptre War, and the Kusmeel Watch.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Lerendor is the northern counterweight to Aenor, leader of the Sounding Whale with Eekedor; the North Lands were Aenor's allies, never its subjects | established (Great Powers; First Age) |
| The North withdraws from Aenor's alliance in the last war (CP 12) | established |
| Lorvik and Sonargur; the crown of 1A 840; 26 states | established (answers 46, 243, 269) |
| The Sundering, the writs and the Peace of the Loron Passes | established (K178); details chapter canon |
| The Ship-Bond, the sounding whale, the Strait Litany | K68; chapter |
| King Ferlin III of House Sonarvik; the Speakers' Hall | chapter canon (proposed) |
| The stranger comes to Lorvik on his road | established (K134); the hearing proposed |
| The writs as a ledger, the Speakers' Hall as a balance, the Reading of the Lost, every focus, decision and number below | **proposed** |

## 3. Rules for the whole tree

- **Strict substance**, as in Aenor's plan §3.
- **Peace at the start.** No war before the mechanic's peace gates; the supremacy route's wars wait for the treaty to be broken.
- **No union with the North by the throne.** Lorvik's claim on Eilaar is unpressed at the start and pressed only by the Two Sceptres' three ways.
- **The secret.** As above.

## 4. The meters and how each drives play

| Meter | Drives |
| --- | --- |
| **Strait standing** (`zin_leren_strait_standing`, exists) | The routes' gates; Aenor's call; the small crowns' trust; the toll war. |
| **The strait dues** (exists) | Income; Aenor's opinion; the toll quarrel's crises. |
| **The writs** (new, section 5.1: a debt and a will per writ) | Cores and unrest in the writ lands; the writ lands' risings; the Lake Crown. |
| **The Speakers' Hall** (new balance of power, section 5.2) | The Hall's levies and taxes; which tools are cheap; the two walk-outs. |
| **The Compact** (the Sounding Whale's members) | The league's reach; the protection offers; the Sounding Whale League formable. |

## 5. Lerendor's own mechanics

### 5.1 The Writs (Lerendor's unique mechanic, proposed)

**Premise:** having lost the snow country, Lorvik won in the lake by debt and charter, not the sword (K178).

Each writ is a ledger with a **debt** (what the writ land owes) and a **will** (how hard it means to be free): the Lake Writ over Dolpar (4A 1719), the road-rights of Mustnom (1722), the pledge of Hrakbrund's High Gate (1727), and the Forest Writs over the Eagle Forest and the Koursel (1734).

- **Press the Writ:** the writ land's states become Lerendor's cores over time (a core after five years of pressing), with unrest and the writ land's rising chain; the debt is called in.
- **Renew the Writ:** coin now (political power and the strait's income); the debt kept; the will +5.
- **Sell It Back:** the land released as a friendly realm (a treaty and opinion), a lump of coin, and the Hall's anger (the writ-holders' side −0.15).
- **The writ lands answer:** each may buy itself free (Dolpar's lake-court), plot (Mustnom's road-folk), or rise (the High Gate with Heodwa behind it); Heodwa calls the Gate pledge a breach of the Hill Pact and may demand it.

**Display:** the decision category with a value table (each writ's debt and will). It needs no scripted GUI.

### 5.2 The Speakers' Hall (balance of power, proposed) [docs; vanilla precedent `common/bop/SWI.txt`]

- **Sides:** the Strait Captains on the left (−1: the dues, the fleets, the strait) and the Writ-Holders on the right (+1: the lake, the hills, the writs turned into rule). The Loyal North (Raggar's Heskdal lords in the North's seats) is the weight that tips it: each Loyal North decision moves the balance toward the side that promises the snow country back.
- **Start:** −0.15 (the captains lead; the toll quarrel is open).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The Captains' Hall | the dues and the fleets at half cost; the writs' presses +50%; **crisis:** *The Writ-Holders Walk Out*: the lake lords leave the Hall as the snow lords did in 1698 (no tax may pass for 90 days) |
| −0.60 to −0.20 | The Strait's Hall | the dues and the fleets cheaper |
| −0.20 to +0.20 | The Hall Agreed | every tool at its normal cost; the Hall's levy granted |
| +0.20 to +0.60 | The Writ Hall | the writs' presses cheaper |
| ≥ +0.60 | The Lake Lords' Hall | the presses at half cost; **crisis:** *The Captains Walk Out*: the strait captains refuse the dues for a season (income lost) |

**Pushes:** each dues or fleet decision −0.05; each writ press +0.05; the Loyal North's decisions ±0.10.

### 5.3 The Reading of the Lost (proposed)

At the darkest night the Singing Quay reads the year's dead. A year with many Leren dead in a war the Hall did not choose lowers war support and stability; a year of dead in the realm's own defence raises them. The event is yearly; the tree's choices (whether the Hall approved a war) set which.

## 6. Route families

### R1. The Strait and the Dues (blocks S, F)

**Premise:** the wealth of the strait and the navy that keeps it. **Exclusive choices:** keep the treaty toll or the full dues; the Strait Watch or Beyond the Strait. **Payoff:** income, standing, R'en's narrowest point watched, the strait closable.

### R2. The Speakers' Hall (block H)

**Premise:** the king cannot tax without the Hall. **Payoff:** the balance; the Loyal North; the Reading of the Lost.

### R3. The Writs (block W)

**Premise:** the lake won by debt. **Payoff:** each writ pressed, renewed or sold back; Heodwa's demand answered; the Lake Crown (identity) if every writ is rule.

### R4. The Sounding Whale (block C)

**Premise:** hegemony by diplomacy over the small crowns. **Payoff:** the Compact; protection; Molot brought over; the whale feud with Nordwind; the Sounding Whale League (formable, Fifth Age).

### R5. The Two Sceptres (block T, replaces the Two Crowns)

**Premise:** the unpressed claim on the North. **Exclusive choices:** press it by marriage, by the Loyal Heskdal pretender, or by the Hall's vote; or leave it. **Payoff:** the mast price fixed; Raggar's march kept; the Leren Crowns (formable) or the White King named a king.

### R6. Across the Dark Straits (block D)

**Premise:** the Dark Lands coast. **Exclusive choices:** Dondor's Hearth-Iron or a bargain with Goldoroth. **Payoff:** Blackton's free towns befriended; Kerhav held; a protectorate on the Dark Shore.

### R7. The Long Watch (block L)

**Premise:** Zol's dead from the north. **Payoff:** the watch-fires; the coasts held at CP 16; refugees sheltered; the Kusmeel Watch later.

### R8. The Question of the Strait (block Q)

**Premise:** honour, stand apart, or seize. **Payoff:** Aenor's coast guarded and the treaty renewed; the strait closed and the North held (historical); or Sovereign of the Narrow Sea with R'en's strait states.

### R9. The Fifth Age tree (`lerendor_fifth`)

The Peace of Orsevel, the Writ Years, the Northern Crowns, the Second Gathering (section 10).

## 7. Every way Lerendor grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Cores by pressing a writ | Dolpar's lake towns (Siraham), Mustnom's road and Krakur's market, Hrakbrund's High Gate, the Eagle Forest and the Koursel | *Press the Writ* |
| A writ sold back | the writ land released as a friendly realm | *Sell It Back* |
| Subjects (exist) and their march | Raggar, Floodskar, Lomkerm; Kerhav in the Dark Lands | blocks H, D |
| Protection | small crowns of the Compact | *The Crown's Protection* (exists) |
| A protectorate on the Dark Shore | Blackton's free towns and the coast holds | *The Dark Shore Protectorate* |
| War goals (supremacy route) | R'en's strait states; the far shore | *Seize the Narrows* |
| Claims by the sceptre | Eilaar (pressed by the Hall's vote), Raggar's march | *The Two Sceptres* |
| Union by marriage | a Sonarvik and a Heskdal heir (the Second Wedding) | *The Second Wedding* |
| Formables | the Leren Crowns; Sovereign of the Narrow Sea; the Sounding Whale League; the Lake Crown | sections 13 and 14 |

## 8. Conflicts short of war (answer 284)

- **The toll fight with Parim** (`north_toll`); the strait closed to belligerents.
- **The mast price with Eilaar**; the Vulsel felled and the trolls' night raids (`north_masts`, `north_vulsel`).
- **The standoff on the Loron passes** and the White King's title (`north_sceptres`, `north_lampcrown`).
- **Marriage schemes** with the Heskdal; the Eronel card (`north_eronel`).
- **The writs:** buybacks, the lake-court's plots, the High Gate demanded (`north_lakewrit`, `north_highgate`).
- **The whale feud** with Nordwind (`north_whale`); **the silver weighing** with Silkarun and Mush (`north_silver`).
- **Molot**, the Treaty's last friend on the island (`north_molot`).

## 9. Hooks into existing mechanics

| Mechanic | The tree drives it by |
| --- | --- |
| The Narrow Strait (`lerendor_narrow_strait.md`) | strait standing, the dues, the Sounding Whale, the three routes, the call, the withdrawal, closing the strait, the Dark Lands and Zol's dead as today; §3's union of two crowns replaced by the Speakers' Hall and the Two Sceptres |
| Aenor's plan | the toll quarrel; Fotan's homage and the pilots' quay (Aenor's Old Rights); Aenor's strait standing pushes |
| Zol (Umbravel) plan | the capes and the strait as the dead's roads (CP 16); the Kusmeel Watch and the Isle-Taking (Fifth Age) |
| The stranger's journey | his hearing at Lorvik (K134); the free companies after CP 19 |
| World activity | the rivalries of §8; CP 12, 16, 19; F01, F03, F15, F19 |

### Flags other systems read

The old tree set these flags, and other systems read them; the build keeps each, set by the focus named.
Most flags exist under two names, `zin_leren_*` and `zin_lerendor_*`, set together by the same old focus (both are listed in one row).
The `zin_leren_tree_*` triggers in `common/scripted_triggers/zin_leren.txt` accept either name, so the `zin_lerendor_*` name is only an alias there, while the events, the mechanic spec and the route checks read the `zin_leren_*` name.
The build sets the `zin_leren_*` name only and removes the alias branch from each of those triggers.
"Adds the flag" means the focus's reward gains one `set_country_flag` line and nothing else changes in the plan.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_leren_compact_open` (alias `zin_lerendor_compact_open`) | `the_leren_compact` (The Sounding Whale) | the Compact decision category (it shows only once the flag is set) and the narrow-strait spec |
| `zin_leren_envoys` (alias `zin_lerendor_envoys`) | `envoys_to_the_small_crowns` (Envoys to the Small Crowns); the old *Envoys to the North* is merged into it | the Send Envoys decision to a Compact target; the spec's list of tree flags |
| `zin_leren_open_compact` (alias `zin_lerendor_open_compact`) | `envoys_to_the_small_crowns` (adds the flag; the focus already lowers the invitations' lean to 40, so it carries *Open the Compact*) | the Invite to the Compact decision |
| `zin_leren_tariff` (alias `zin_lerendor_tariff`) | `the_silver_weighed` (The Silver Weighed; adds the flag, since the mint treaty is the Compact's trade charter) | the Trade Charter decision (lean +15, a year's trade idea) |
| `zin_leren_marriages` (alias `zin_lerendor_marriages`) | `molot_brought_over` (Molot Brought Over; adds the flag, since the first marriage pact is with Molot's house) | the Marriage Pact decision; the old AI plan `zin_lerendor_historical` lists the old focus id `zin_lerendor_marriages_across_the_north`, which the build replaces with `molot_brought_over` |
| `zin_leren_one_banner` (alias `zin_lerendor_one_banner`) | `the_crowns_protection` (The Crown's Protection; adds the flag, since it is the focus that already moves protection offers to standing 50) | the Offer Protection decision (the other way to open it is the supremacy route) |
| `zin_leren_dark_shore` (alias `zin_lerendor_dark_shore`) | `across_the_dark_straits` (Across the Dark Straits) | the Compact's target rule (Dark Lands coast realms become Compact targets), Blackton's protection event, and the spec |
| `zin_leren_dark_protection` (alias `zin_lerendor_dark_protection`) | `the_dark_shore_protectorate` (The Dark Shore Protectorate; the old key had no `the_`) | the Offer Protection decision for a Dark Lands target |
| `zin_leren_full_dues` (alias `zin_lerendor_full_dues`) | `full_strait_dues` (Full Strait Dues) | the toll-raising decision (toll level 3) and the toll-level scripted effect |
| `zin_leren_iron_toll` (alias `zin_lerendor_iron_toll`) | `mastery_of_the_strait` (Mastery of the Strait; adds the flag and the toll level 3 the old *The Iron Toll* set, since the plan cuts that focus and this is the route's first step) | the toll-raising decision (toll level 4) and the toll-level scripted effect |
| `zin_leren_seas_closed` (alias `zin_lerendor_seas_closed`) | `close_the_strait` (Close the Strait; adds the flag, since this focus is what opens the closing decision) | the Close the Strait decision (open with this flag or with `the_strait_watch` done) |
| `zin_leren_route_honour` | `honour_the_treaty` (Honour the Treaty) | the standing drift, the war and call events, the route text in the Powers panel, and the decisions that refuse an honouring crown |
| `zin_leren_route_break` | `north_stands_apart` (The North Stands Apart; the old key was `stand_apart`) | the standing drift, the war events, the Powers panel, and the closing-the-strait decision |
| `zin_leren_route_supremacy` | `mastery_of_the_strait` (Mastery of the Strait; the old key was `master_of_the_strait`) | the standing drift, the achievement for the supremacy route, the Compact's protection and closing decisions, the shared North Lands trigger, and the Powers panel |
| `zin_leren_companies_with_einar` | `free_companies_sail` (Free Companies Sail, the break route); on the honour route `the_crown_or_the_realm` (adds the flag once `zin_einar_returned` is set, replacing the old *Northern Companies*) | the stranger-journey achievement trigger and the achievement *Steel for the Heir*, which also checks the old focus `zin_lerendor_the_old_alliance_restored`; that focus is not kept, so the build repoints the check to `the_crown_or_the_realm` |
| `zin_leren_heard_fishermen` | `fishers_tales` (The Fishers' Tales, set when the tales are heard; replaces *Hear the Fishermen*) | tree event `zin_leren.50` *Black Ships Among the Islands* (its MTTH needs the flag) |
| `zin_leren_seeks_wards` | `fishers_tales` (set when the tales are heard; the plan merges *Seek the Old Wards* into the scholars' steps of this focus) | the narrow-strait spec only (it leaves the warding magic to the magic spec); no script reads it yet |
| `zin_leren_heard_whispers` | no focus (dropped) | the narrow-strait spec only: no script reads it; the focus *Whispers in the Dark Holds* and its tree event `zin_lerendor.10` are cut, and the build removes the flag from the spec's table of tree flags |

## 10. The Fifth Age continuation (proposed; the owner approves it in batches, answer 275)

**How it loads:** the routes' last focus ends the Fourth Age tree; at the age turn a hidden event loads `lerendor_fifth` (`load_focus_tree`, `keep_completed = no`). Under HISTORICAL no Fifth Age checkpoint is forced until the owner approves it.

- **The Peace of Orsevel** (1760 to 1761): Lerendor signs as a sovereign crown; Aenor's renunciation of the strait's far shore ends the quarrel of 1716 in Lorvik's favour; in the same hall the White King signs as a king, and Lorvik's envoys walk out.
- **The Writ Years** (1761 to 1772): Lorvik presses or sells back each writ; Dolpar's lake-court tries to buy itself free, Heodwa demands the High Gate, and the Forest Writs are fought over by trolls and herders.
- **The Eronel card:** if Prince Eronel loses the Heir's Quarrel he may come to Lorvik as a pretender (F03, instead route), a card Lorvik keeps and does not play.
- **The Northern Crowns** (F15, 1772 to 1785): Lorvik bids for the crown of the whole North; the Sceptre War flares on the Loron road and at sea for twelve years without a decisive battle; the Judgement of Vaagvik (4A 1784) ends it on the historical path: Lorvik keeps the title of both crowns in the festival only, names the White King a king, keeps Raggar's march, and the mast price is fixed by the court for a generation.
- **The Second Gathering** (1790s): the Hall's captains pay for the Kusmeel Watch; Lorvik and Eilpeel are on speaking terms for the first time in a century; Lerendor goes to the Rebinding of 1799.
- **Other endings:** under Master of the Strait (ending 6) the Strait Dues are the age's centre, and Aenor pays.

## 11. Hooks into the peoples' systems

Lerendor's people is men: **Courts and Fealty** (`men.md`), the crowns core (the sea kings of Lerendor), with the Speakers' Hall in place of the Great Court.

| Hook | Used by |
| --- | --- |
| `zin_pp_men_add_fealty` | the Hall agreed (+5); a walk-out (−10) |
| `zin_pp_men_homage_open` | the Sounding Whale's small crowns: homage is the Compact's protection |
| `zin_pp_men_grant_lordship` (state) | *Press the Writ*: a pressed writ state becomes a lordship of a writ-holder |
| `zin_pp_men_marque_open` (the sea houses' Letters of Marque) | *Beyond the Strait* (privateers against belligerents when the strait is closed) |

**Request to the peoples' lane:** the men's Swear Homage between crowns of the North should read the Sounding Whale's Compact, so the two do not run side by side.

## 12. AI

**Route weights by campaign state** (in words; the auditor sets the numbers):

- **Historical:** the Strait Treasury, the Fleets, the Hall, the Writs (renewed, not pressed), the Compact, the toll quarrel reopened (1749), the Two Sceptres left unpressed, the Dark Straits (the Hearth-Iron), the Long Watch, then the Question with *The North Stands Apart* (1751), the withdrawal at CP 12, the strait closed, the coasts held at CP 16, refugees sheltered, the free companies after CP 19.
- **Never under HISTORICAL:** the supremacy route, pressing a writ by force, the Hall's vote on the sceptre, the Second Wedding.
- **The Hall:** kept between −0.6 and +0.6; dues when income is short; presses only off the historical path.
- **Fifth Age:** the Settlement signed; the writs renewed or sold back by the land's will; the Sceptre War to the Judgement of Vaagvik.

**Named scenarios:** S1 historical start (the Treasury, the Fleets and the Hall first; no war); S2 the toll quarrel (1749: dues raised); S3 free, the writs (the Writ Hall, a writ pressed); S4 the Question (1751: the North Stands Apart); S5 the call (CP 11: the withdrawal); S6 the dead at the coast (CP 16: the strait closed, the coasts held); S7 Fifth Age, the Writ Years; S8 Fifth Age, the Sceptre War.

## 13. The Fourth Age tree, focus by focus

Columns as in Aenor's plan §13. (new) marks a new key.

### S. The Strait and the Dues

| Key | Name | Prereq / excl | Days | Real reward (substance first; side last) | Cat |
| --- | --- | --- | ---: | --- | --- |
| strait_treasury | The Strait Treasury | — | 35 | Opens the dues decisions (exists). | unlock |
| the_toll_quarrel | The Toll Quarrel (new; merges the treasury's guild steps) | strait_treasury | 35 | The quarrel of 1716 reopened: event at Aenor (the dues raised, Aenor's opinion −; or the treaty toll kept). | diplomacy |
| keep_the_treaty_toll | Keep the Treaty Toll | the_toll_quarrel; excl full_strait_dues | 35 | Standing with Aenor +; the honour route weighs ×2. | identity |
| full_strait_dues | Full Strait Dues | the_toll_quarrel; excl keep_the_treaty_toll | 35 | Income +; Aenor's opinion −20; the supremacy route weighs ×2. | identity |
| the_narrows_watched | The Narrows Watched (new) | keep_the_treaty_toll \| full_strait_dues | 35 | R'en's narrowest point watched: event at R'en (it serves Lorvik first, or Parim). | diplomacy |
| close_the_strait | Close the Strait (exists in the mechanic; opened here) | the_narrows_watched | 35 | Unlocks *Close the Strait* (to belligerents). | unlock |

### F. The Fleets

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| fleets_of_the_strait | Fleets of the Strait | — | 35 | Unlocks the MIO *The Sonarvik Yards* (cogs and broad traders). | unlock |
| the_strait_watch | The Strait Watch | fleets_of_the_strait; excl beyond_the_strait | 35 | Close-water doctrine: `zin_leren_holds_strait` easier; the strait's closing costs less. | mechanic |
| beyond_the_strait | Beyond the Strait | fleets_of_the_strait; excl the_strait_watch | 35 | Open-sea doctrine: Letters of Marque against belligerents when the strait is closed (`zin_pp_men_marque_open`). | unlock |
| the_sounding_pilots | The Sounding Pilots (new) | the_strait_watch \| beyond_the_strait | 35 | Only Leren pilots lead a fleet through the shoaled strait without loss; a foreign fleet needs a pilot or pays attrition. | mechanic |

### H. The Speakers' Hall (replaces the Two Crowns' court steps)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| two_crowns | The Speakers' Hall (renamed) | — | 35 | Opens the balance of power *The Speakers' Hall* (−0.15). | mechanic |
| the_three_voices | The Three Voices (new) | two_crowns | 35 | Event chain (2 events): the captains, the writ-holders and the Loyal North speak; an advisor of the side heard first. | identity, event |
| the_loyal_north | The Loyal North (new) | the_three_voices | 35 | Unlocks *Promise the Snow Country* (the Heskdal lords' weight: the balance ±0.10 toward the side that promises; Raggar's loyalty +). | unlock |
| the_hall_grants | The Hall Grants the Levy (new) | the_three_voices | 35 | The Hall's levy (manpower and taxes) when the balance is in the agreed range. | mechanic |
| reading_of_the_lost | The Reading of the Lost (new) | two_crowns | 35 | The yearly Reading (section 5.3). | event, mechanic |

### W. The Writs (new)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_writs | The Writs (new) | two_crowns | 35 | Opens the writs' ledger (section 5.1). | mechanic, unlock |
| the_lake_writ | The Lake Writ (new) | the_writs | 35 | Dolpar's lake-court answered: its buy-out refused or accepted. | diplomacy, map |
| the_high_gate | The High Gate (new) | the_writs | 35 | Heodwa's demand answered: the Gate kept (Heodwa's grudge) or returned (the Hill Pact honoured; Heodwa's lean +). | diplomacy, map |
| the_forest_writs | The Forest Writs (new) | the_writs | 35 | The Eagle Forest and the Koursel: the trolls' and herders' quarrel judged; the writ pressed or sold. | map |
| the_lake_crown | The Lake Crown (new) | the_lake_writ, the_high_gate, the_forest_writs; available: every writ pressed | 70 | Identity: *The Lake Crown* (every writ land a core); every writ land's grudge wakes. | identity, map |

### C. The Sounding Whale

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_leren_compact | The Sounding Whale | — | 35 | Opens the Compact (exists). | unlock |
| envoys_to_the_small_crowns | Envoys to the Small Crowns | the_leren_compact | 35 | Invitations at lean 40 instead of 50. | diplomacy |
| molot_brought_over | Molot Brought Over (new) | envoys_to_the_small_crowns | 35 | Molot, the Treaty's last friend on the island: a writ offered (a subject) or Parim's envoys outbid. | map, diplomacy |
| the_whale_feud | The Whale Feud (new) | the_leren_compact | 35 | Nordwind's whalers and the Litany's law: grounds shared by treaty, or oil tolls. | diplomacy |
| the_silver_weighed | The Silver Weighed (new) | the_leren_compact | 35 | Silkarun's free silver and Mush's weighing: a mint treaty, or a writ threatened. | diplomacy |
| the_crowns_protection | The Crown's Protection | envoys_to_the_small_crowns \| molot_brought_over | 70 | Protection offers (exists) at standing 50 instead of 60. | map |
| vaagviks_court | Vaagvik's Court (new) | the_crowns_protection | 70 | The Compact's Arbitration Court at Vaagvik: every Compact quarrel judged there (no war between members); the Sounding Whale League's way opens (Fifth Age). | diplomacy, identity |

### T. The Two Sceptres (new)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_two_sceptres | The Two Sceptres (new) | the_loyal_north | 35 | Opens the claim's three ways; the mast price's yearly quarrel shown. | unlock |
| the_mast_price | The Mast Price (new) | the_two_sceptres | 35 | A mast treaty with Eilaar (the price fixed for ten years) or Tolvael's masts and the Vulsel felled (the trolls' night raids). | diplomacy |
| the_second_wedding | The Second Wedding (new) | the_two_sceptres; excl the_heskdal_pretender, the_halls_vote | 70 | A match between a Sonarvik and a Heskdal heir (realm life): the Leren Crowns' union by marriage. | diplomacy, identity |
| the_heskdal_pretender | The Loyal Heskdal Pretender (new) | the_two_sceptres; excl the_second_wedding, the_halls_vote | 70 | A Heskdal of Raggar set up as the North's rightful king: Raggar's march a cause; standing with the small crowns −10. | map |
| the_halls_vote | The Hall's Vote (new) | the_two_sceptres; excl the_second_wedding, the_heskdal_pretender | 70 | The claim pressed by the Hall: claims on Eilaar's crown lands; the North's seats offered back; standing −15. | map |
| the_leren_crowns | The Leren Crowns (new) | the_second_wedding \| the_heskdal_pretender \| the_halls_vote; available: Eilpeel held or the union made | 105 | Unlocks the formable *Crown the Leren Crowns* (one Leren kingdom over the island). | identity, unlock |

### D. Across the Dark Straits

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| across_the_dark_straits | Across the Dark Straits | — | 35 | The Sea of Darkness charted (exists). | mechanic |
| hearth_iron | Dondor's Hearth-Iron | across_the_dark_straits; excl bargain_with_goldoroth | 35 | A trade treaty with Dondor (iron for ships). Historical. | diplomacy |
| bargain_with_goldoroth | A Bargain With Goldoroth | across_the_dark_straits; excl hearth_iron | 35 | A treaty with the Taken King's realm (its answer by its own tree). | diplomacy |
| blacktons_free_towns | Blackton's Free Towns | hearth_iron \| bargain_with_goldoroth | 35 | Opinion and a trade treaty with Blackton's burgher houses. | diplomacy |
| the_dark_shore_protectorate | The Dark Shore Protectorate (new) | blacktons_free_towns | 70 | Protection offered to Blackton and the coast holds (subjects); Kerhav's hold made the protectorate's seat. | map |

### L. The Long Watch

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_long_watch | The Long Watch | — | 35 | Unlocks *Light a Watch-Fire* (a coastal state's warning: the dead cannot surprise it). | unlock |
| fishers_tales | The Fishers' Tales (merges listen to fishermen, the scholars' steps) | the_long_watch | 35 | Event: the fishers' tales of black hulls heard (the Hall's war support for the watch) or laughed at. | event |
| hold_the_coasts | Hold the Coasts | fishers_tales; available: `zin_zol_rising` | 35 | The coasts' defence spirit; the dead's landings pay attrition. | mechanic |
| shelter_the_refugees | Shelter the Refugees | hold_the_coasts | 35 | Refugees from the capes taken in (manpower; the Reading of the Lost lighter). | mechanic |
| leave_the_capes | Leave Eilaar's Capes to Eilaar (new) | hold_the_coasts; excl send_to_the_capes | 35 | Historical: Lorvik does not send to Eilaar (Eilaar's opinion −; the claim's ways harder). | diplomacy |
| send_to_the_capes | Send to the Capes (new) | hold_the_coasts; excl leave_the_capes | 35 | Leren ships to Eilaar's capes: Eilaar's opinion +40; the Second Wedding easier. | diplomacy |

### Q. The Question of the Strait

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_question_of_the_strait | The Question of the Strait | the_hall_grants \| the_crowns_protection \| the_narrows_watched | 35 | Opens the three routes. | unlock |
| honour_the_treaty | Honour the Treaty | the_question_of_the_strait; excl the other two | 35 | Route: the oaths of 512 renewed. | identity |
| guard_aenors_coast | Guard Aenor's Coast | honour_the_treaty | 35 | Military access and a guarantee of Aenor's northern coast. | diplomacy |
| answer_the_call | Answer the Call | guard_aenors_coast; available: CP 11 | 35 | Lerendor joins Aenor's war. | diplomacy |
| the_crown_or_the_realm | The Crown or the Realm | answer_the_call; available: CP 05 | 35 | After the Golden King's death: faithful to the crown of Parim, whoever wears it, or to the realm (the treaty kept with the realm's successors). | identity |
| north_stands_apart | The North Stands Apart | the_question_of_the_strait; excl the other two | 35 | Route (historical): grievances counted. | identity |
| withdraw_from_the_treaty | Withdraw From the Treaty | north_stands_apart; available: CP 11 | 14 | The treaty left (CP 12). | diplomacy |
| a_strait_closed | A Strait Closed | withdraw_from_the_treaty | 35 | *Close the Strait* at no cost for the war. | mechanic |
| free_companies_sail | Free Companies Sail | a_strait_closed; available: CP 19 | 35 | Free companies of Leren sail to the stranger's host; the crown does not. | diplomacy |
| mastery_of_the_strait | Mastery of the Strait | the_question_of_the_strait; excl the other two | 35 | Route: the treaty torn up. | identity |
| seize_the_narrows | Seize the Narrows | mastery_of_the_strait | 35 | War goals on R'en's strait states. | map |
| the_far_shore | The Far Shore | seize_the_narrows | 70 | Claims on the strait's far shore (Aenor's northern coast states at the narrows). | map |
| sovereign_of_the_narrow_sea | Sovereign of the Narrow Sea | the_far_shore; available: both shores of the narrowest point held | 70 | Identity: *Sovereign of the Narrow Sea*; the Strait Dues as the age's centre (ending 6). | identity |

**Total:** 6 (S) + 4 (F) + 5 (H) + 5 (W) + 7 (C) + 6 (T) + 5 (D) + 6 (L) + 13 (Q) = **57** focuses against 127.

**Why this size:** the cuts are the treasury's and the fleets' buildings and experience (most of the 21% route), the Two Crowns' meter steps, and the routes' duplicates. The tree gains the Writs and the Speakers' Hall (its own mechanics), the Two Sceptres in place of a union that roster v2 does not have, and nine named neighbours in play.

## 14. The Fifth Age tree (`lerendor_fifth`), focus by focus (proposed)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_peace_of_orsevel | The Peace of Orsevel | — | 35 | Lerendor signs as a sovereign crown; Aenor's renunciation of the far shore (event); the White King signs and Lorvik's envoys walk out (or stay, and the title is settled sooner). | diplomacy |
| the_writ_years | The Writ Years | the_peace_of_orsevel | 35 | Opens the category *The Writ Years* (each writ pressed or sold back by the land's will). | unlock |
| dolpar_buys_free | Dolpar Buys Itself Free | the_writ_years | 35 | Dolpar's lake-court's offer: accepted (released, coin) or refused (the plot chain). | map |
| the_eronel_card | The Eronel Card | the_peace_of_orsevel; available: Eronel lost the Heir's Quarrel | 35 | The pretender sheltered at Lorvik, kept and not played (a lever on Parim). | diplomacy |
| the_northern_crowns | The Northern Crowns | the_peace_of_orsevel; available: 4A 1772 | 35 | Lorvik's bid for the crown of the whole North (F15): the Sceptre War's border wars on the Loron road and at sea. | map |
| the_judgement_of_vaagvik | The Judgement of Vaagvik | the_northern_crowns; available: 4A 1784 | 35 | The historical end: the title of both crowns in the festival only, the White King named a king, Raggar's march kept, the mast price fixed for a generation. | diplomacy, identity |
| the_sounding_whale_league | The Sounding Whale League | the_judgement_of_vaagvik \| vaagviks_court | 105 | Unlocks the formable *The Sounding Whale League* (the Compact as a league of crowns with Vaagvik's court as its bench). | identity, unlock |
| the_kusmeel_watch | The Kusmeel Watch | the_peace_of_orsevel | 35 | The Hall's captains pay for the Kusmeel Watch: the Isle-Taking (Zol's plan) open to Lerendor. | map, unlock |
| the_great_moot | To the Great Moot | the_kusmeel_watch; available: 4A 1799 | 35 | Lorvik and Eilpeel on speaking terms; Lerendor at the Great Moot. | diplomacy |
| the_strait_dues_age | The Strait Dues | — (conditional: ending 6) | 35 | The Strait Dues as the age's centre: Aenor pays. | identity |

10 focuses.

## 15. Decisions and missions (built with the tree)

| Decision (id) | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| `zin_leren_press_writ` Press the Writ | the_writs | a writ land | 50 PP | the writ pressed: a core after five years; unrest; the rising chain; balance +0.05 | 365 d per writ | off the historical path |
| `zin_leren_renew_writ` Renew the Writ | the_writs | a writ land | 25 PP | income +; the will +5 | 365 d per writ | historical |
| `zin_leren_sell_writ` Sell It Back | the_writs | a writ land | none | the land released as a friendly realm; a lump of coin; balance −0.15 | — | when the will ≥ 80 |
| `zin_leren_promise_snow` Promise the Snow Country | the_loyal_north | — | 25 PP | the balance ±0.10 toward the promised side; Raggar's loyalty +10 | 180 d | to restore the agreed range |
| `zin_leren_watch_fire` Light a Watch-Fire | the_long_watch | a coastal state | 25 PP | the dead cannot surprise it | 90 d per state | after the fishers' tales |
| `zin_leren_dark_shore` Offer the Dark Shore Protection | the_dark_shore_protectorate | Blackton or a coast hold | 50 PP | event: protection accepted (a subject) or refused | 365 d per target | off the historical path |

**Missions:** *The Mast Treaty Kept* (the mast price for ten years: Eilaar's opinion +); *The Writ's Five Years* (a pressed writ held without a rising: the core).

**Fifth Age categories:** *The Writ Years* (press, sell, answer a buy-out); *The Sceptre War* (border wars on the Loron road; the Judgement asked); *The League* (the Sounding Whale League's charter).

## 16. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals and border wars | Subjects made | Identity changes | Decisions and unlocks |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| R1 the Strait and the Fleets (S, F) | 10 | 100% | 0 | 0 | 0 | 0 | 2 (toll or dues; watch or beyond) | 3 (1 MIO) |
| R2 the Speakers' Hall (H) | 5 | 100% | 0 | 0 | 0 | 0 | 1 | 1 + the balance |
| R3 the Writs (W) | 5 | 100% | 0 | up to the five writ lands | 0 | released writ lands (friendly) | 1 (the Lake Crown) | 3 + 1 mission |
| R4 the Sounding Whale (C) | 7 | 100% | 0 | 0 | 0 | n (protection; Molot) | 1 (Vaagvik's court) | 0 + the existing set |
| R5 the Two Sceptres (T) | 6 | 100% | Eilaar's crown lands | 0 | 0 | 0 | 2 (the union's way; the Leren Crowns) | 1 mission |
| R6 the Dark Straits (D) | 5 | 100% | 0 | 0 | 0 | n (the protectorate) | 0 | 1 |
| R7 the Long Watch (L) | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| R8 the Question (Q) | 13 | 100% | the far shore | 0 | n (R'en's strait states) | 0 | 4 (the three routes; Sovereign) | 0 |
| Fifth Age | 10 | 100% | 0 | 0 | n (the Sceptre War) | 0 | 3 (the Judgement; the League; the Dues) | 3 categories |

## 17. Layout intent (K189 method, 42-column cap)

| Block | Columns | Rows |
| --- | --- | --- |
| S The Strait | 0 to 5 | 0 to 4 |
| F The Fleets | 7 to 10 | 0 to 3 |
| H The Speakers' Hall | 12 to 17 | 0 to 3 |
| W The Writs | 12 to 17 | 5 to 7 |
| T The Two Sceptres | 19 to 25 | 2 to 5 (under the Loyal North) |
| C The Sounding Whale | 27 to 33 | 0 to 4 |
| D The Dark Straits | 35 to 39 | 0 to 4 |
| L The Long Watch | 35 to 40 | 6 to 9 |
| Q The Question | 0 to 26 | 8 to 13 (the root centred under the three gates; the routes side by side) |

- **Width:** 41 columns. **Depth:** 14 rows. The Fifth Age tree: the Settlement at the top centre; the Writ Years on one side; the Northern Crowns and the League on the other.

The builder uses `hoi4.focus_rewrite`, then `hoi4.focus_inspect` and `hoi4.focus_render` until the verdict is pass.

## 18. Cut, merged and kept

| Old focus | Fate | Why |
| --- | --- | --- |
| the treasury's wharves, guilds and forges | cut; the income stays in the dues | buildings only |
| the fleets' experience and doctrine steps | merged into the two doctrines and the MIO | experience only |
| the Two Crowns' union steps (the Crown and the North as one court) | replaced by the Speakers' Hall and the Two Sceptres | roster v2 and K178: the North is free in fact |
| the Compact's meter-only steps | merged into the Sounding Whale's steps | meter only |
| the Long Watch's peace steps (keeps, muster rolls, the scholars' books) | merged into the watch-fires and the tales | spirits and buildings |
| the routes' duplicates | merged into the kept steps | duplicates |

## 19. Achievement hooks (owner answer 287; real deeds only)

| Name idea | Deed | Condition | Difficulty |
| --- | --- | --- | --- |
| The Lake Crown | Turn every writ into rule without a rising | the identity; no rising event | very hard |
| Every Writ Sold | Sell back every writ and keep the writ lands as friends | five releases; their opinions | hard |
| The Second Wedding | Unite the Leren Crowns by marriage | the formable by the wedding | very hard |
| Sovereign of the Narrow Sea | Hold both shores of the strait's narrowest point | the identity | very hard |
| The Judgement Kept | Reach 1800 with the Judgement of Vaagvik unbroken | no Sceptre War after 1784 | hard |
| Every Name Read | Reach 1760 with every Reading of the Lost a year of the realm's own defence | no war the Hall did not choose | hard |

## 20. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Does the union of two crowns under one throne (today's tree and mechanic §3) give way to the Sundering's North free in fact?** **Lead decision (recommended):** yes, roster v2 and K178 already say so; the tree keeps only the title of both crowns and the unpressed claim, and a union comes only by the Two Sceptres' three ways.
2. **On the historical course, does Lorvik send ships to Eilaar's capes when the dead strike?** **Lead decision (recommended):** no, as the realm file proposes: it leaves the capes to Eilaar; a player may send them.

## 21. Asset needs (listed, not produced)

- **Focus badges:** paused (answer 287). New badges for about 30 new Fourth Age focuses and 10 Fifth Age focuses. Motifs: a writ's seal on a lake; the High Gate; two sceptres crossed; a sounding whale; Vaagvik's bench; the Singing Quay at night; a mast on a scale; a strait chained.
- **Decision icons:** about 8; category icons for *The Writs*, *The Writ Years* and *The Sceptre War*.
- **Balance of power:** the Captains and Writ-Holders side icons and the five range icons.
- **MIO emblem:** *The Sonarvik Yards*.
- **Event pictures:** The Three Voices, The Lake Writ, The High Gate, The Mast Price, The Second Wedding, The Reading of the Lost, The Fishers' Tales, The Oath-Oak (Lorvik's walk-out), The Judgement of Vaagvik.
- **Portraits** (men drawn directly, answer 285): the Loyal Heskdal pretender; the writ-holders' and captains' speakers.

## 22. Feasibility and the build notes that matter

- [docs]: `set_power_balance`, `add_core_on_state` after a timed press, `release`, `create_wargoal`, protection (`puppet` by event), `set_cosmetic_tag`, `load_focus_tree`, MIOs.
- **Gate change:** as in Aenor's plan §22; add `lerendor` and `lerendor_fifth` to `data/focus_substance.json`.
- **Coordination:** the Narrow Strait mechanic: §3's union replaced; the writs' ledger; the Hall's balance. Eilaar's tree: the mast price, the Two Sceptres' answers, the Judgement of Vaagvik. Aenor's plan: the toll quarrel and the pilots' quay.
- **MCP routes required:** focus inspect, render and rewrite; `hoi4_ai_probability_auditor` with the scenarios of section 12; `hoi4.system_inspect` for the balance of power and the MIO.

## 23. Promotion and prior plans

- **Prior plans:** the layout pass `docs/plans/focus_layout/lerendor_k189.md` is implemented; this plan replaces its blocks.
- **On the lead's approval (answer 286):** fold sections 1 to 13 and 15 to 19 into a rewrite of `docs/specs/05_focus_trees/major/lerendor.md`; sections 5.1 to 5.3 join `docs/specs/04_mechanics/lerendor_narrow_strait.md`, replacing §3; section 14 becomes `docs/specs/05_focus_trees/major/lerendor_fifth.md`, marked proposed until the owner approves the Fifth Age batch (answer 275); section 11's request goes to the peoples' lane.
- **Disposition:** approved by the lead (28 November 2026); queued for the focus lane after Volgan. Promotion to the specs above follows the build.

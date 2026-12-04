# The Nether: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (the Nether) and the realm file `docs/world/realms/ember_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Afrit before `zin_afrit_revealed`: until CP 17 the world knows him as Aurevan, and only the Nether's own private texts call him by the old name.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 237 and 253 (the Nether, the whole Nether isle); the owner's notes on Ulgoch (older than the angels; his pacts bind the living; the souls of the dead remain Zol's); the owner's ruling of 10 November 2026 and K119 (Ailar, the later Afrit, was the King's slave scribe, found the pact-name, spoke it, scarred his face and escaped; the King knows Afrit holds the name); K138 (the King's seal and the Auric's likeness to it); K143 and the mutual silence (`docs/aenor_fall.md` T4c: the pact debt, *A Price from the Deep*, *Speak the Name*); the approved Volgan plan (Ulgoch's Seal, the Recall of 4A 1764) and Worshipdom plan (*The Name Held in the Deep*); the peoples' spec `demons.md`.

**Base material:** the realm file (the Nether, Khrazael, the Death Islands, the Netherrous Island, the demon houses, Taloro, Neelkarun in the North); the conflicts `ember_recall_of_houses`, `dark_stolen_name`, `ember_skull_rite`; the current tree `common/national_focus/zin_regional_nether.txt`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_nether`: 46 focuses in seven routes (the throne of embers 11%, the old rites 29%, the portal rings 57%, envoys of Nafeher 43%, the burning shore 13%, the houses take the field 0%, silence in Nafeher 80%): about 35% by focus count. `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite.

**Corrections to the current tree.** Its throne and shore steps are spirits; its "envoys of Nafeher" route has the Nether serve Volgan's court, where the lore makes the King a hand on Volgan's league through the seal. The pact-name, the mutual silence with Afrit and the pacts' price are thin; the rework builds on them.

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** The Nether is the court of the houses under Mount Nether: seat Dumorr, the court of the Halls, 3 states, free. Ulgoch, King of Demons, is older than the angels. His pacts bind the living; the souls of the dead remain Zol's. His seal is on every house's oath to Nafeher, so his hand is on Volgan's league. A mortal holds his true name: Ailar, his slave scribe, now the Deliverer, Aurevan, Afrit.

- While Afrit holds the name the King cannot act against him; the Nether holds Afrit's name in turn (the mutual silence).
- History: it waits through the Fourth Age's end; with Afrit dead (CP 25) the name is no longer in a mortal mouth, and Ulgoch moves: the Recall of the Houses (4A 1764) and envoys to the living with pacts to offer.

**The first real choice:** at the pacts' offer, serve Nafeher's war (the houses' oaths honoured) or let the oaths lie until the Recall.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Ulgoch older than the angels; pacts bind the living; the dead are Zol's | owner |
| Ailar's escape with the pact-name; the King knows Afrit holds it | owner (10 November 2026, K119) |
| The seal on every pact; the Auric's likeness | owner (K138) |
| The mutual silence and its debt | K143; built (T4c) |
| The Recall of 4A 1764 | Volgan plan; proposed (F08) |
| Pacts as a count that tips into subjection, the Skull-Court, the Court Returned, every focus and number | **proposed** |

## 3. The Nether's own mechanics

### 3.1 Pacts (the demons' system, the King's form, proposed)

- **Offer a Pact** (decision, a realm of the living at opinion −25 or more): a gift now (manpower, a general, research, a war's turn), and a price the King names later (`zin_pp_demons_pact`).
- **The price called** (decision *Name the Price*): the realm pays (a state, a ruler's term, a war on the King's enemy, a soul's part: the men's *Branded* fealty) or refuses (a cause and a curse).
- **Too many pacts:** a realm with three pacts unpaid belongs to the King in all but name: a hidden subject (an autonomy tie shown only to the two realms).

### 3.2 The Pact-Name (unique, proposed)

- **While Afrit lives** (`zin_afrit_dead` false), the King cannot act against him: no pact, war goal or operation against the Worshipdom or its Kingdom. The mutual silence's debt (`global.zin_afrit_pact_debt`) is the Nether's price for every pact creature the Houses send against the stranger: *A Price from the Deep* (`zin_afrit.65`) is the Nether's to ask.
- **Speak the Name:** if the hub speaks the King's name (*Speak the Name of the Nether's Lord*), the Nether answers (`zin_afrit.66`): the veil falls to 0, and the King's court may then act against the hub.
- **After Afrit's death:** the name's fate is an open chain (*Where the Name Went*): it died with him, or it is written somewhere (the Rolls of the Hostel, a Lamp see's archive, the Quiet School's records), and a realm that finds it holds a lever over the King.

### 3.3 The Skull-Court (unique, proposed)

Khrazael (the Nether's subject) and the Death Islands' devils: a slain devil returns only through the lava rite with its skull (the Skull Rite). The Nether may *Ransom the Skulls* from realms that keep them (a pact or a price), and *Call the Devils* (a devil company from the Death Islands for one war, at a price in souls).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Pacts (block P) | Gifts now, prices later | — | Hidden subjects; the prices paid |
| R2 The Seal and the War (block S) | Ulgoch's hand on Volgan's league | Serve Nafeher's war, or let the oaths lie | The houses' oaths honoured; or the Recall prepared |
| R3 The Name (block N) | The pact-name in a mortal mouth | — | The mutual silence; the name found after Afrit |
| R4 The Skull-Court (block K) | Khrazael and the Death Islands | — | The skulls ransomed; the devils called |
| R5 The Portals (block G) | The court's old raids | — | Portals on far coasts, a settlement of the court |
| R6 The Court Returned (block F, Fifth Age) | The Recall and the envoys | A dread, or a power to bargain with | The Court Returned |

## 5. Every way the Nether grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Hidden subjects | realms with three pacts unpaid | 3.1 |
| Vassalage by recall | the demon houses recalled from Nafeher (Nezer, and any house that heeds) | *The Recall* |
| A held subject | Khrazael (exists) and the Death Islands' devils | block K |
| Settlement of the court | portals on far coasts (a wild coastal state anywhere the court reaches, never a conquest) | *Open a Portal* |
| Formable | the Court Returned (the houses all under the Halls again) | *The Court Returned* |

## 6. Conflicts short of war

`ember_recall_of_houses` (pacts and bought houses); `dark_stolen_name` (the lord who carried his pact-name out); `ember_skull_rite` (the skulls); pacts, prices, portals (intrigue and faith crises); Neelkarun's old pact (the North's blood house) and Taloro's (the gorgon's).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Volgan's plan | Ulgoch's Seal; the Recall; the King's Due |
| The Worshipdom's plan and T4c | the mutual silence; *A Price from the Deep*; *Speak the Name*; *The Name Held in the Deep* |
| The Houses' and Nezer's trees | the Recall's pull; the galley arm |
| R'en's plan | *The Pact Comes Due* (Neelkarun's demon lord sends for what he is owed) |
| The demons' system (`demons.md`) | `zin_pp_demons_pact_open` (the King's pacts); `zin_pp_demons_summons_open` (the devils called); `zin_pp_demons_add_precedence` (the houses before the King). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Recall** (4A 1764, F08): Ulgoch calls the houses home; each house chooses.
- **The Envoys to the Living:** with the name no longer in a mortal mouth, the King's envoys bring pacts to every court (the age's great temptation): a realm that takes a pact is marked for the price.
- **Where the Name Went:** the open chain.
- **The court's road:** a dread (the pacts' prices called hard; the houses under the Halls) or a power to bargain with (envoys at courts, pacts as treaties).

## 9. AI

- **Historical:** the seal kept; the houses' oaths honoured in the march; pacts offered only to the desperate; the mutual silence kept (the price asked, the name never spoken by the Nether); the Recall in 1764; envoys in the 1760s.
- **Never under HISTORICAL:** a pact or war against the Worshipdom while Afrit lives (the name forbids it).
- **Factors:** the pact counts; the pact debt; Nazerun's strength; Afrit's life.
- **Scenarios:** S1 historical start; S2 the march (the seal); S3 a price asked of the hub; S4 CP 25 (the name freed); S5 Fifth Age, the Recall and the envoys.

## 10. The tree, focus by focus

### P. The Pacts

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_throne_of_embers | The King's Pacts (renamed) | — | 35 | Opens *Offer a Pact* and *Name the Price* (3.1). | mechanic, unlock |
| the_seal_in_fire | The Seal in Fire | the_throne_of_embers | 35 | The seal drawn in one line in a ring of fire: a pact's gift doubled for a realm at war. | mechanic |
| hidden_subjects | Hidden Subjects | the_seal_in_fire | 35 | A realm with three pacts unpaid becomes a hidden subject (3.1). | map |
| the_price_called | The Price Called | hidden_subjects | 35 | *Name the Price*'s hard prices opened (a state; a ruler's term). | map |

### S. The Seal and the War

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| envoys_of_nafeher | The Seal on Nafeher's League (renamed) | — | 35 | Ulgoch's Seal read: the King's Due from Nazerun (a yearly due, the Volgan plan's) and the houses' oaths shown. | diplomacy |
| serve_nafehers_war | Serve Nafeher's War | envoys_of_nafeher; excl let_the_oaths_lie | 35 | Historical. The houses' oaths honoured in the march: the King's Due doubled; Nazerun's opinion +30. | diplomacy |
| let_the_oaths_lie | Let the Oaths Lie | envoys_of_nafeher; excl serve_nafehers_war | 35 | The oaths lie: the Recall's pull on every house +; Nazerun's opinion −30. | diplomacy |
| the_kings_due | The King's Due | serve_nafehers_war \| let_the_oaths_lie | 35 | The Due's price named: a state of Dumoro's rim, a host, or a bound soul of Nafeher's court. | map, diplomacy |

### N. The Name

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| silence_in_nafeher | The Mutual Silence (renamed) | — | 35 | Opens the Pact-Name (3.2): the debt's ledger; *A Price from the Deep* the Nether's to ask. | mechanic |
| the_scribes_scar | The Scribe's Scar | silence_in_nafeher | 35 | The court remembers the slave scribe: the price's demand each 180 days doubled while the debt is 4 or more. | mechanic |
| the_name_spoken_answered | The Name Spoken, Answered | silence_in_nafeher; available: the hub spoke the name | 35 | The Nether speaks (`zin_afrit.66`): the King may act against the hub (war goals and pacts against its Kingdom opened). | map |
| where_the_name_went | Where the Name Went | silence_in_nafeher; available: `zin_afrit_dead` | 35 | The open chain (3.2): the name's fate sought. | event |

### K. The Skull-Court

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_old_rites | The Skull Rite (renamed) | — | 35 | Opens *Ransom the Skulls* (3.3). | unlock |
| the_death_islands | The Death Islands | the_old_rites | 35 | Opens *Call the Devils* (3.3). | unlock |
| khrazaels_court | Khrazael's Court | the_death_islands | 35 | Khrazael's Strike-Lord's court made the Nether's hand in the south-west: Khrazael's autonomy −; its skull-ransoms the Nether's. | map |

### G. The Portals

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_portal_rings | The Portal Rings | the_throne_of_embers | 35 | Unlocks *Open a Portal* (a wild coastal state anywhere the court reaches: a settlement of the court; raids from it). | unlock, map |
| the_burning_shore | The Burning Shore | the_portal_rings | 35 | The demons' burning (`zin_pp_demons_burning`) spreads from a portal to its neighbours (the burning's state modifier). | mechanic |
| the_netherrous_island | The Netherrous Island | the_portal_rings | 35 | The isle of exile: a salt-oath breaker of the houses exiled there (an oath-breaker's realm loses its ruler to the isle). | identity |

### F. The Court Returned (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_houses_take_the_field | The Recall (renamed) | — | 35 | The Recall of 4A 1764: every house asked; the houses that heed become the Nether's subjects. | map |
| envoys_to_the_living | Envoys to the Living | the_houses_take_the_field | 35 | Envoys at every court with pacts to offer (the pacts' reach doubled). | diplomacy |
| a_dread | A Dread | envoys_to_the_living; excl a_power_to_bargain | 35 | The prices called hard: every unpaid pact's price named at once. | map |
| a_power_to_bargain | A Power to Bargain With | envoys_to_the_living; excl a_dread | 35 | Pacts as treaties: a pact may be renegotiated (a price lowered for a service); envoys accepted at courts. | diplomacy |
| the_court_returned | The Court Returned | the_houses_take_the_field; available: every house under the Halls | 105 | Unlocks the formable *The Court Returned*. | identity, unlock |

**Total:** 4 (P) + 4 (S) + 4 (N) + 3 (K) + 3 (G) + 5 (F) = **23** focuses against 46. The Nether's play is its pacts, its name and its recall; the plan proposes 23 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Offer a Pact* | the_throne_of_embers | a living realm at opinion −25 or more | none | 3.1 | 180 d per realm | the desperate |
| *Name the Price* | the_throne_of_embers | a pact's price due | none | 3.1 | — | when the debt is ripe |
| *A Price from the Deep* | silence_in_nafeher | the pact debt 2 or more | none | `zin_afrit.65` | 180 d | always |
| *Ransom the Skulls* | the_old_rites | a realm holds devils' skulls | a pact | the skulls back | 365 d | always |
| *Call the Devils* | the_death_islands | at war | a price in souls | a devil company | once per war | rarely |
| *Open a Portal* | the_portal_rings | a wild coastal state the court reaches | 50 PP | a portal (settlement) | 365 d | in the Fifth Age |

**Missions:** *Paid in Full* (a pact's price paid at the King's term).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| P | 4 | 100% | price states | 0 | 0 | hidden subjects | 0 | 2 |
| S | 4 | 100% | a rim state | 0 | 0 | 0 | 0 | 0 |
| N | 4 | 100% | 0 | 0 | the hub (once spoken) | 0 | 0 | 1 |
| K | 3 | 100% | 0 | 0 | 0 | Khrazael | 0 | 2 |
| G | 3 | 100% | 0 | portals | 0 | 0 | 1 | 1 |
| F | 5 | 100% | price states | 0 | 0 | the recalled houses | 1 formable | 0 |

## 13. Layout intent

P at columns 0 to 3, S at 5 to 8, N at 10 to 13, K at 15 to 17, G at 19 to 21; F in its own band under P and S. About 22 columns by 7 rows; the K189 method.

## 14. Cut, merged and kept

Cut: the throne of embers' and the burning shore's spirits, the houses take the field's experience, the envoys of Nafeher's service steps. Kept by key: `the_throne_of_embers`, `the_old_rites`, `the_portal_rings`, `envoys_of_nafeher`, `the_burning_shore`, `the_houses_take_the_field`, `silence_in_nafeher` (renamed where their meaning changed).

## 15. Achievement hooks

*Every House Home*: recall all five houses under the Halls (very hard). *Paid in Full*: have a realm pay its pact's price at your term (hard). *A Name Found*: as a realm that learns where the pact-name lies, bring the chain to its end (hard; any realm).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Where did the pact-name go when Afrit died?** **Lead decision (recommended):** left open as the chain's outcomes (with him; in the Rolls of the Hostel; in a Lamp see's archive; in the Quiet School's records), never stated, as the Canon Policy keeps the King's obligations unstated.

## 17. Asset needs

Focus badges paused. Decision icons: Offer a Pact, Name the Price, A Price from the Deep, Ransom the Skulls, Call the Devils, Open a Portal. Event pictures: The King's Seal; The Mutual Silence; The Skull Rite; The Recall; Envoys to the Living.

## 18. Promotion

On the lead's approval the plan becomes the Nether's section of `docs/specs/05_focus_trees/regional/ember_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

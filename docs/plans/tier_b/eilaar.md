# Eilaar: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/north_lands.md` (Eilaar, earned) and the realm file `docs/world/realms/north_lands.md`, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*. No public text names Afrit before `zin_afrit_revealed`; to the North he is Aurevan.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; K178 (the North as a realm of its own after the Sundering of 4A 1697 to 1700); answer 268 (the north passes to its own realms); K68; K143 (the Kingdom of Light proclaimed in 4A 1755); the approved Lerendor plan (the Speakers' Hall and the Loyal North, the Two Sceptres, the Mast Price, Vaagvik's Court, the Northern Crowns and the Judgement of Vaagvik, the lead's decision that historically Lorvik sends no ships to Eilaar's capes); the Fifth Age beats F01 and F15; the approved Zol plan (CP 16, the capes struck first).

**Base material:** the realm file (Eilaar, Kelvarn, Neelskar, Nuhihal, Horrost, Raggar, Tolvael, Tolhon); the conflicts `north_sceptres`, `north_masts`, `north_vulsel`, `north_lampcrown`; the shared tree `zin_shared_north_lands` (Eilaar is ELR there); the peoples' spec `men.md`.

**MCP baseline:** Eilaar has no tree of its own; it runs the shared North tree (55 focuses: the crown of the north 13%, the north at war 29%; about 15%). This plan gives it its own tree (tag ELR).

---

## 1. What the tree is for

**The problem on 1 Thaw 4A 1748.** Eilaar is the snow-country Leren: seat Eilpeel, the White Gate, below the Loron highland, 16 states as target, about 420,000, free in fact and not in title. King Arnulf II, the White King of House Heskdal, rules with the Shield-Moot of the snow lords, who raised the first of his line on a shield in 4A 1698 when the Warden refused the Mast Levy.

- Lorvik keeps the title of both crowns and an unpressed claim; the Speakers' Hall keeps the North's empty seats.
- Its masts are the island's naval lever, and the price is quarrelled over every spring.
- The Loron passes close four months a year, which is its defence and its isolation.
- From the north capes black shapes show on the sea's edge on clear days.
- History: after the Kingdom of Light is proclaimed, Aurevan's court offers the recognition Lorvik refuses, at the price of the Houses' temples in Eilpeel, and the Shield-Moot splits. Zol's dead strike the capes first (CP 16); in the Winter of the Dead Lorvik offers ships at the price of the knee, and the White King refuses and holds his capes alone. In the Fifth Age he signs the Peace of Orsevel as a king; Lorvik's answer is the Sceptre War, and the Judgement of Vaagvik (4A 1784) names him king at last.

**The first real choice:** take Aurevan's recognition with his temples (a crown now and a faith crisis inside), or wait for an honest one.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The North free in fact since the Sundering; House Heskdal, Wardens of the North | owner (K178); chapter canon |
| The Mast Levy refused, the shield-raising, the Winter of Closed Passes, the Peace of the Loron Passes | chapter canon (the Sundering) |
| The black shapes off the capes; the fishers' silence | K68 |
| The capes struck first by Zol's dead | Zol plan (CP 16) |
| The Shield-Moot as a balance, the Closed Passes as a mechanic, the Capes Watch, Aurevan's offer, the Judgement's naming, every focus and number | **proposed** |

## 3. Eilaar's own mechanics

### 3.1 The Shield-Moot (balance of power, proposed) [vanilla precedent `common/bop/`]

- **Sides:** the White King on the left (−1: the crown's own will, the Heskdal) and the Snow Lords on the right (+1: the lords who raised the shield and could raise another).
- **Start:** 0 (the second generation of White Kings, neither feared nor doubted).

| Range | Name (working) | Play |
| --- | --- | --- |
| ≤ −0.60 | The King's Shield | the crown's decisions half cost; the lords' levies refuse a winter war; **crisis:** *The Shield Turned*, the snow lords raise a lord on the shield (a civil-war split where the tag budget allows, otherwise a new ruler) |
| −0.60 to −0.20 | The White Gate's Will | the crown's decisions cheaper |
| −0.20 to +0.20 | The Shield Held | every tool at its normal cost; the lords' levies at full strength |
| +0.20 to +0.60 | The Lords' Moot | the moot's decisions cheaper; a war needs the moot's assent (an event) |
| ≥ +0.60 | The Moot-Crown | the king answers to the moot: a constitutional crown; **crisis:** *The Heir Passed Over*, at the next succession the moot may raise a lord instead of the heir |

**Pushes:** each mast embargo the lords approve −0.05 (the crown's strength); each concession to Lorvik +0.10; the Capes Watch held unaided −0.10; Aurevan's offer taken +0.20 (the lords split).

### 3.2 The Shield-Raising (unique, proposed)

At each succession the Shield-Moot raises the king (an event): the heir is raised, or an heir the lords doubt is passed over for a lord of the moot. Lorvik may buy lords for the Loyal Heskdal pretender (the Lerendor plan's *The Loyal Heskdal Pretender*); each bought lord moves the bar toward the lords and makes the pretender's raising possible.

### 3.3 The Closed Passes (unique, proposed)

From the first snow to the thaw (four months, by the calendar's months) the Loron passes are closed: no army crosses the pass states between Eilaar and Lerendor. Eilaar's own ski levies cross the frozen fells (a winter movement bonus in its states). Horrost's filled gate is the only way through in winter (Horrost's *The Filled Gate*).

### 3.4 The Mast Price (shared with Lerendor and Tolvael, proposed)

Each spring the price is fixed (an event with Lorvik): a fair price (trade and opinion), a high price (Eilaar's income; Lorvik's opinion −10), or the masts withheld (an embargo: Lorvik's navy builds slower; Lorvik turns to Tolvael's tar men and the Vulsel's great trees, which wakes Moggrum's trolls).

### 3.5 The Capes Watch (unique, proposed)

After CP 16 every cape and isle of the north is a front against the dead. Beacons on the capes (a decision per cape state) let the dead's landings be met; holding every cape unaided through the Winter of the Dead moves the Shield-Moot to the king (−0.20) and costs manpower beyond the realm's means (a monthly manpower drain while the capes are held without allies).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 Named a King (block N) | Recognition by a foreign crown | Aurevan's crown with his temples, or wait for an honest naming | The Kingdom of the White Gate; or the Lamp's White King |
| R2 The Shield-Moot (block S) | The snow lords raise or unseat kings | The king's will or the moot's crown | The Shield-Moot's ends; a moot-crown |
| R3 The Northern Crown (block H) | The North's seats and the island | The seats by diplomacy, or the Hall by the shield | The North in the Hall; the Leren Crowns by the White King's road |
| R4 The Masts (block M) | The island's naval lever | — | The mast price; the embargo; the Vulsel quarrel |
| R5 The Capes Held (block C) | Zol's dead at the capes | Hold alone, or take Lorvik's ships at the price of the knee | The capes held; the Kusmeel Watch |
| R6 The Snow Country (block W) | Kelvarn, Neelskar, Raggar | — | The White Crown of the North |
| R7 The Judgement (block F, Fifth Age) | The Settlement, the Sceptre War and Vaagvik | — | Named a king at last; the Kusmeel Watch |

## 5. Every way Eilaar grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Claims | Raggar's march (Lerendor's subject) | *Raggar's Oath-Breakers* |
| Tithe-paying subjects | Kelvarn (the fells) and Neelskar (the skerries), the mast-tithe made law | *The Mast-Tithe Made Law* |
| Seats by diplomacy | the North's seats in Lerendor's Speakers' Hall (an influence on Lerendor's balance) | *The North's Seats* |
| Settlement | steadings in the land the dead empty on the capes and the fells | *Steadings on the Capes* |
| Union | Lerendor, by marriage (the Second Wedding from Eilaar's side) or by war (the Sceptre War) | blocks H, F |
| Formables | the Kingdom of the White Gate (named a king); the White Crown of the North (Kelvarn, Neelskar and the capes); the Leren Crowns by the White King's road; the Lamp's White King | sections 10 |


**Kelvarn and Neelskar stay realms (answer 268; the lead, 28 November 2026).** The owner took the north from Eilaar so that more realms stand there. Eilaar's growth over Kelvarn and Neelskar is therefore always as subjects that keep their own realms, their rulers and their laws: Neelskar pays the mast-tithe and Kelvarn does homage for a seat on the Shield-Moot. On the historical path neither is ever annexed, and *The White Crown of the North* is formed over them as subjects, not by taking their states. Annexation is only a late player route with a real price: a decision open after the White Crown, at war score or with the subject's own loyalty broken, costing the Shield-Moot's fealty (`zin_pp_men_add_fealty` −15), stability and the north's opinion of Eilaar, and never taken by the AI.

## 6. Conflicts short of war

`north_sceptres` (the standoff on the passes, the title, the Hall's seats); `north_masts` (the mast price, the embargo); `north_vulsel` (Lorvik's fellers and Moggrum's answer); `north_lampcrown` (Aurevan's offer, the Houses' temples in Eilpeel); Raggar's oath-breakers (intrigue); Kelvarn's mirror knee; marriage offers from the Sonarvik.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Lerendor's plan | the Speakers' Hall's Loyal North and the North's seats; the Two Sceptres (the Second Wedding, the Loyal Heskdal pretender, the Hall's vote); the Mast Price; *Leave the Capes* or *Send to the Capes*; the Northern Crowns and the Judgement of Vaagvik |
| The Kingdom of Light and the Lamp | Aurevan's offer; the Houses' temples; after CP 17, disown the Lamp or become an Unlit realm (F04) |
| Zol (CP 16) | the capes first; the Winter of the Dead |
| Horrost and Nuatax | the Filled Gate and the Open Road through the Loron in winter |
| Moggrum | the Vulsel's great trees when the masts are withheld |
| Peoples: men, Courts and Fealty | `zin_pp_men_add_fealty` (the snow lords' fealty tied to the Shield-Moot); `zin_pp_men_homage_open` (Kelvarn and Neelskar); realm life's elective crown (the shield-raising). **Request to the peoples' lane:** Eilaar's Great Court is the Shield-Moot (3.1), and its succession is the shield-raising (3.2). |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Peace of Orsevel** (F01): the White King signs as a king; Lorvik's envoys walk out.
- **The Northern Crowns** (F15, 1772 to 1785): the Sceptre War on the Loron road and at sea, without a decisive battle.
- **The Judgement of Vaagvik** (4A 1784): Eilaar named a king; Raggar's march stays Lorvik's; the mast price fixed for a generation.
- **The Kusmeel Watch:** the capes' beacons become the Watch's northern line; Neelskar's open rings against Knorskar's closing.
- **Instead:** the Lamp's White King after CP 17 must disown the Lamp or keep the Unlit; or the White King wins the whole island (the Leren Crowns by his road).

## 9. AI

- **Historical:** the Shield Held; the mast price quarrelled yearly, withheld once; Aurevan's offer refused (wait for an honest naming); the capes held alone in the Winter of the Dead; the Settlement signed as a king; the Sceptre War; the Judgement.
- **Never under HISTORICAL:** take Aurevan's crown; take Lorvik's ships at the price of the knee; press the Hall by the shield.
- **Factors:** the Shield-Moot's bar; the mast price; the Lamp's footholds in Eilpeel; the dead at the capes; Lerendor's balance.
- **Scenarios:** S1 historical start; S2 the Kingdom proclaimed (Aurevan's offer); S3 CP 16 (the capes); S4 the Winter of the Dead (Lorvik's ships); S5 Fifth Age, the Sceptre War; S6 free play, the Leren Crowns by the White King's road.

## 10. The tree, focus by focus

### S. The Shield-Moot

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_white_gate | The White Gate | — | 35 | Opens the balance of power *The Shield-Moot* (3.1). | mechanic |
| the_shield_raising | The Shield-Raising | the_white_gate | 35 | Opens *The Shield-Raising* (3.2) at every succession. | mechanic |
| the_snow_lords | The Snow Lords | the_white_gate | 35 | Event chain (2 events): the lords' grievances (the Mast Levy's memory, the passes, the capes); a lord's seat on the king's council. | event, identity |
| the_kings_will | The King's Will | the_snow_lords; excl the_moots_crown | 70 | The bar −0.15; *Summon the Ski Levies* (the lords' levies in any season, at the moot's cost). | identity, unlock |
| the_moots_crown | The Moot's Crown | the_snow_lords; excl the_kings_will | 70 | The bar +0.15; a written custom of the shield (the moot's assent to war; the heir's raising certain while the custom is kept). | identity |
| the_closed_passes | The Closed Passes | the_white_gate | 35 | Opens *The Closed Passes* (3.3). | mechanic |
| buy_back_the_lords | Buy Back the Lords | the_shield_raising | 35 | *Buy Back a Lord* (a lord Lorvik bought returns; the pretender's support −1). | unlock |

### N. Named a King

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_crowns_oath_at_parim | A Crown's Oath at Parim | the_white_gate | 35 | Eilaar declares itself bound by the Treaty of the Narrow Strait as the union's northern crown: a Parim that accepts its oath names it a crown (Aenor's opinion +20; Lorvik's −20). | diplomacy |
| aurevans_offer | Aurevan's Offer | a_crowns_oath_at_parim; available: `zin_kingdom_of_light` | 14 | Opens the dividing choice. | event |
| the_lamps_crown | The Lamp's Crown | aurevans_offer; excl an_honest_naming | 35 | Identity *The Lamp's White King*: named a king by the Kingdom of Light; the Houses' temples in Eilpeel (the Lamp's footholds +2); the bar +0.20 (the lords split). | identity |
| an_honest_naming | Wait for an Honest Naming | aurevans_offer; excl the_lamps_crown | 35 | Historical. The offer refused: the Lamp's opinion −30; the lords' fealty +10. | identity |
| disown_the_lamp | Disown the Lamp | the_lamps_crown; available: `zin_afrit_revealed` | 35 | The Lamp disowned after the reveal: the temples turned back; the title kept only if a second crown names it (else the Lamp's crown lapses). | identity |
| the_white_gate_crowned | The Kingdom of the White Gate | an_honest_naming \| disown_the_lamp; available: named a king by a crown of men that is not the Lamp | 70 | Unlocks the identity *The Kingdom of the White Gate*. | identity |

### H. The Northern Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_norths_seats | The North's Seats | the_snow_lords | 35 | The North's empty seats in Lerendor's Speakers' Hall claimed by envoy: Lerendor's balance moves 0.05 toward the side that offers the North a seat (the Loyal North's weight answered from the North). | diplomacy |
| raggars_oath_breakers | Raggar's Oath-Breakers | the_norths_seats | 35 | Claims on Raggar's march; Raggar's Heskdal lords courted (intrigue: Raggar's loyalty to Lorvik −10). | map |
| a_heskdal_bride | A Heskdal Bride | the_norths_seats; excl the_hall_by_the_shield | 70 | The Second Wedding from Eilaar's side: a union offer when either king dies (the Leren Crowns by marriage). | diplomacy, identity |
| the_hall_by_the_shield | The Hall by the Shield | raggars_oath_breakers; excl a_heskdal_bride; available: after CP 18 | 70 | A war goal on Lerendor for the North's seats and Raggar's march. | map |
| the_white_kings_road | The White King's Road | a_heskdal_bride \| the_hall_by_the_shield; available: Lorvik's capital held or the union made | 105 | Unlocks the formable *The Leren Crowns* by the White King's road. | identity, unlock |

### M. The Masts

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_mast_price | The Mast Price | — | 35 | Opens *The Mast Price* (3.4) each spring. | mechanic |
| not_one_mast | Not One Mast | the_mast_price | 35 | *Withhold the Masts* at half cost; while withheld, Lorvik's dockyards build 20% slower. | unlock |
| tolvaels_woodshed | Tolvael's Woodshed | not_one_mast | 35 | Tolvael's sales to Lorvik answered: a mast pact with Tolvael (both withhold, the price doubles) or a quarrel (Tolvael's opinion −20). | diplomacy |
| the_vulsel_quarrel | The Vulsel Quarrel | not_one_mast | 35 | Lorvik's fellers at the Vulsel's edge: Moggrum's trolls told (their night raids on the fellers double). | diplomacy |

### C. The Capes Held

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_capes_watch | The Capes Watch | — | 35 | Opens *The Capes Watch* (3.5): *Light a Cape Beacon*. | mechanic, unlock |
| the_fishers_silence | The Fishers' Silence | the_capes_watch | 35 | The fishers' sightings heard (the dead's landings seen 30 days early once they rise). | mechanic |
| the_winter_of_the_dead | The Winter of the Dead | the_fishers_silence; available: `zin_zol_rising` | 14 | Opens the capes' choice. | event |
| hold_the_capes_alone | Hold the Capes Alone | the_winter_of_the_dead; excl the_price_of_the_knee | 35 | Historical. The capes held alone: the bar −0.20; the Capes Watch's manpower drain. | identity |
| the_price_of_the_knee | The Price of the Knee | the_winter_of_the_dead; excl hold_the_capes_alone | 35 | Lorvik's ships taken: the capes' defence +; Lerendor's claim on Eilaar's crown pressed one step (the knee); the bar +0.20. | diplomacy |
| steadings_on_the_capes | Steadings on the Capes | hold_the_capes_alone \| the_price_of_the_knee | 35 | Unlocks *Settle a Steading* on cape and fell states the dead emptied (`zin_pp_men_settle_open`). | map |

### W. The Snow Country

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_mast_tithe | The Mast-Tithe Made Law | the_mast_price | 35 | Neelskar's mast-tithe made law: Neelskar a tithe-paying subject by event (its law its own). | map |
| the_mirror_knee | The Mirror Knee | the_mast_tithe | 35 | Kelvarn's demand answered in Eilaar's own coin: a seat on the Shield-Moot for Kelvarn's herd-lords (Kelvarn a tithe-paying subject), or refused (Kelvarn's opinion −20). | map, diplomacy |
| the_white_crown | The White Crown of the North | the_mirror_knee; available: Kelvarn and Neelskar subjects, the capes held | 105 | Unlocks the formable *The White Crown of the North*. | identity, unlock |

### F. The Judgement (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| signed_as_a_king | Signed as a King | — | 35 | The Peace of Orsevel signed as a king (F01): the Settlement's signers' guarantee of Eilaar. | diplomacy |
| the_sceptre_war | The Sceptre War | signed_as_a_king; available: 4A 1772 | 35 | The Northern Crowns (F15): border wars on the Loron road and at sea; Horrost's deep road asked. | map |
| the_judgement_of_vaagvik | The Judgement of Vaagvik | the_sceptre_war; available: 4A 1784 | 35 | Historical. Named a king at last (*The Kingdom of the White Gate* if not yet); the mast price fixed for a generation; Raggar's march stays Lorvik's. | identity, diplomacy |
| the_kusmeel_watch | The Kusmeel Watch | signed_as_a_king | 35 | The capes' beacons as the Watch's northern line: the Watch's members' access; Neelskar's rings or Knorskar's closing chosen for the capes. | diplomacy |

**Total:** 7 (S) + 6 (N) + 5 (H) + 4 (M) + 6 (C) + 3 (W) + 4 (F) = **35** focuses against the shared tree's 55. Eilaar's play is a crown that wants a name, a moot that made it, a price and a front; the tree spends its focuses on those.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Withhold the Masts* | not_one_mast | spring | 25 PP | 3.4 | 365 d | when Lorvik's offer is low |
| *Buy Back a Lord* | buy_back_the_lords | a bought lord | 50 PP | 3.2 | 180 d | always |
| *Summon the Ski Levies* | the_kings_will | at war | 25 PP | the lords' levies in any season | 180 d | in winter wars |
| *Light a Cape Beacon* | the_capes_watch | a cape state | 25 PP | the dead's landings met there | 90 d per state | after CP 16 |
| *Settle a Steading* | steadings_on_the_capes | an emptied cape or fell state | 50 PP | the settlement mechanic | — | one at a time |

**Missions:** *Not One Mast* (hold the embargo until Lorvik yields a fair price: Lerendor's opinion −, the price fixed high for five years); *The Capes Through Winter* (no cape state lost to the dead in the Winter of the Dead: the bar −0.20).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| S | 7 | 100% | 0 | 0 | 0 | 0 | 2 | 2 + the balance |
| N | 6 | 100% | 0 | 0 | 0 | 0 | 4 | 0 |
| H | 5 | 100% | Raggar's march | 0 | Lerendor (the Hall) | Lerendor (union) | 2 | 0 |
| M | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 + 1 mission |
| C | 6 | 100% | 0 | settled steadings | 0 | 0 | 1 | 2 + 1 mission |
| W | 3 | 100% | 0 | 0 | 0 | Kelvarn, Neelskar | 1 formable | 0 |
| F | 4 | 100% | 0 | 0 | the Sceptre War | 0 | 1 | 0 |

## 13. Layout intent

S at columns 0 to 6, N at 8 to 12, H at 14 to 18, M at 20 to 22, C at 24 to 28, W at 30 to 31; F in its own band under S and N. About 32 columns by 9 rows; the K189 method.

## 14. Cut, merged and kept

Eilaar leaves the shared North tree; none of its focuses carry over (the shared tree stays for the realms that keep it).

## 15. Achievement hooks

*Raised on the Shield*: be named a king by a crown of men that is not the Lamp (hard). *Not One Mast*: hold the embargo until Lorvik yields (hard). *The Capes Held*: lose no cape state to the dead in the great war (very hard). *The White Crown*: form the White Crown of the North (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

The lead took every recommendation as a lead decision, which goes to the owner for his review; each stays proposed until he answers.

1. **Does Eilaar's oath to the Treaty of the Narrow Strait make Parim name it a crown?** **Lead decision (recommended):** a Parim that accepts the oath gives it the standing of a crown in the Oath (Aenor's opinion and the Oath's seat), but not the title Lorvik withholds; only a crown's formal naming (the Settlement, or the Judgement) makes the Kingdom of the White Gate.

## 17. Asset needs

Focus badges paused. Decision icons: Withhold the Masts, Buy Back a Lord, Summon the Ski Levies, Light a Cape Beacon, Settle a Steading. Balance of power: the White King's and the Snow Lords' icons and the five range icons. Event pictures: The Shield-Raising; Aurevan's Offer; The Mast Price; The Winter of the Dead; The Judgement of Vaagvik.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/regional/eilaar.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

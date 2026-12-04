# Wonderland: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Wonderland, earned: proposed for tier B) and the realm file `docs/world/realms/cold_lands.md` §6, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**The name may change.** Wonderland is the owner's restored label (answers 116 and 158), and the realm's name is on the owner's question list (the lead, 28 November 2026). The plan is written so that a rename touches only two places: the tree id (`zin_wonderland`) and the realm's own name in the roster and its localisation. No focus key, idea, decision, flag or localisation key carries the name, and every player-facing line names the realm through `[ROOT.GetName]` or the scope's `GetName`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 116 and 158 (the name Wonderland, restored from Austklev); answer 8 (Erdae); K68 (the whale-oath sworn over the white spear-whale's tusk); answer 247 (Saenntarv's people are men); the Tiruun people spec (`tiruun.md`, Oraunos's glacier memory); the peoples' spec `men.md` (the sea and clans variants).

**Base material:** the realm file (Wonderland, Saenntarv, Oraunos, Portogalor, Nimm, Vatolt); the conflicts `cold_lands_whale_coast`, `cold_lands_ice_road`; the current tree: Wonderland (`AUT`, Austklev in the roster) loads the shared Cold Lands tree (`zin_shared_cold_lands`).

**MCP baseline:** Wonderland's current focuses are the shared Cold Lands tree's generic clan steps. `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_cold_lands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Wonderland on 1 Thaw 4A 1748** is the ice clans of the east coast, whalers and timber-men: 11 states (15 as the roster's target), about 130,000, free and neutral, seat Vaestia. Jarl Stenvar of the Vaestair leads them. A storm-driven crew once followed a white spear-whale to the harbour below the cliffs and swore the whale-oath over its tusk; the oath binds every crew to share the catch with the widows of the last season. They whale the Siroler Seas and hold the coast forest that they took from Saenntarv. Oraunos's frost giants toll their high road, and Portogalor's ice orcs raid them over the winter ice.

- History: Wonderland watches the runaways' war and sells timber. In the Fifth Age Erdae's whalers, far from home, reach the Siroler grounds, and Wonderland meets the first travellers of the great continent on the ice.

**The first real choice:** how to hold the coast forest against Saenntarv's claim: timber rights, a marriage or force.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The name Wonderland | owner (answers 116, 158; on the owner's question list) |
| The whale-oath over the white spear-whale's tusk | owner (K68) |
| Erdae and its whalers | owner (answer 8) |
| Saenntarv's men; Oraunos's frost giants and their toll | owner (answer 247); chapter canon |
| The Whale-Oath and Strangers on the Ice as mechanics, the Whale Coast, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Whale-Oath (proposed)

Each Long Light's whaling season gives a yearly gain (consumer goods relief and political power, by the coast's ports) shared among the coast. While the oath is kept, the widows' share costs a part of the gain, and stability holds. Keeping a catch (*Keep the Catch*, a decision for a hard year) doubles that year's gain but breaks the oath: a crisis with every crew (stability −10%, the crews' opinion of the jarl's house down, a mission to make it right within a season). Ten seasons kept open *The Oath Unbroken*.

### 3.2 Strangers on the Ice (Fifth Age, proposed)

An Erdae chain of first contact, from 1775 (F16): sighted sails, a crew on the ice, an exchange of words without a shared tongue. Each step is answered with a gift, a trade or a quarrel. At its end Wonderland is Erdae's door on the Siroler grounds (trade, a technology share) or its rival there.

### 3.3 The Glacier's Memory (Oraunos's, used here)

Oraunos keeps every unpaid toll as a debt that grows with the years (`tiruun.md`). Wonderland can pay it down (*Pay the Glacier's Memory*, political power by the debt) to open the high road, refuse it (the road closed, a giant's grudge), or ask the giants to forget, which they never do.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Oath Kept (block O) | Every crew shares the catch | — | The whale-oath; a realm of equals |
| R2 The Whale Coast (block C) | Saenntarv's forest and Oraunos's road | Timber rights, a marriage or force | The Whale Coast formable |
| R3 Timber for the Crowns (block T) | The coast forest's timber | — | Coldor's and the West's markets; the ice road closed |
| R4 Erdae's Door (block F, Fifth Age) | Erdae's whalers on the Siroler grounds | — | Strangers on the Ice; Erdae's door |

## 5. Every way the whale coast grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Timber rights | Saenntarv's forest by a treaty its tideline moot judges (access and timber; Saenntarv stays a realm) | *Timber Rights at the Tideline* |
| Marriage | Saenntarv by a marriage into the shore-elder's line (a personal union, then the moot's consent) | *A Marriage at the Tideline* |
| Force | Saenntarv's states taken (war goal; the moot's grudge for a generation) | *Take the Forest* |
| Paying the memory | Oraunos's high road opened by paying the glacier's memory (access; the road's states by the giants' leave) | *Pay the Glacier's Memory* |
| A fleet | Portogalor's ice road closed (`cold_lands_ice_road`; no raids over the winter ice while the fleet holds) | *Close the Ice Road* |
| Sea partners | Nimm and Vatolt (trade pacts; shared whaling grounds) | *Partners on the Grey Sea* |
| Formable | the Whale Coast (Wonderland with Saenntarv's forest and Oraunos's road) | *The Whale Coast* |

## 6. Conflicts short of war

`cold_lands_whale_coast` (Saenntarv's timber, the tideline moot's judgements); `cold_lands_ice_road` (Portogalor's raids over the winter ice); the giants' toll on the high road; whaling-ground quarrels with Nimm and Vatolt.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The peoples' spec (`men.md`) | `zin_pp_men_variant_sea` (the whalers); `zin_pp_men_marque_open` (the fleet that closes the ice road); `zin_pp_men_homage_open` (Saenntarv by marriage) |
| The Tiruun (`tiruun.md`) | *Pay the Glacier's Memory* pays Oraunos's debt |
| The Cold Lands winter (`cold_lands.md` §3) | `zin_cold_winter_stores` (the whale-oil stores) |
| The Fifth Age seeds (F16, Erdae's Ships) | *Strangers on the Ice* from 1775 |

### Flags other systems read

Wonderland leaves the shared Cold Lands tree (its `original_tag = AUT` entry is removed there); three flags that tree sets are read elsewhere, and the new tree answers each for Wonderland.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_cold_winter_stores` | `oil_for_the_long_dark` (Oil for the Long Dark) | the Cold Lands winter (`common/decisions/zin_cold.txt`; `cold_lands.md` §3): the whale-oil stores carry the coast through the Long Dark, so the winter falls on it by half |
| `zin_einar_safe_harbour` | no focus | the Einar journey's ports of call (stage 6): the east coast lies off the journey's sea road; Wonderland sets nothing for it |
| `zin_lost_cause_member` | no focus | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): Wonderland watches the war and sells timber to both sides |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Erdae's Ships (F16, from 1775):** the whalers and traders of Erdae reach the Siroler grounds (3.2).
- **The oath tested by strangers' gold:** an Erdae offer to buy a season's catch outright tests the whale-oath (the widows' share or the strangers' gold).

## 9. AI

- **Historical:** the oath kept; the forest held by timber rights; timber sold to Coldor and the West; the ice road closed when the fleet allows; in the Fifth Age Erdae's door, the oath kept.
- **Factors:** the whaling season's gain; Saenntarv's opinion; the raids over the ice.
- **Scenarios:** S1 historical start; S2 a hard year (*Keep the Catch*); S3 each of the three forest choices; S4 a Long Dark with Portogalor's raids, with and without the fleet; S5 Fifth Age, Strangers on the Ice.

## 10. The tree, focus by focus

### O. The Oath Kept

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_whale_oath | The Whale-Oath | — | 35 | Opens *The Whale-Oath* (3.1); `zin_pp_men_variant_sea`. | mechanic |
| the_widows_share | The Widows' Share | the_whale_oath | 35 | The widows' share made the coast's law: stability +5%; the oath's crisis halved. | politics |
| oil_for_the_long_dark | Oil for the Long Dark | the_whale_oath | 35 | Flag `zin_cold_winter_stores`; the whale-oil stores. | economy |
| a_realm_of_equals | A Realm of Equals | the_widows_share | 70 | The crews' moot beside the jarl: an advisor slot; political power +10%. | politics |

### C. The Whale Coast

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_coast_forest | The Coast Forest | the_whale_oath | 14 | Opens the dividing choice. | event |
| timber_rights_at_the_tideline | Timber Rights at the Tideline | the_coast_forest; excl a_marriage_at_the_tideline, take_the_forest | 35 | Historical. The tideline moot's treaty: the forest's timber and access; Saenntarv's opinion +20. | diplomacy |
| a_marriage_at_the_tideline | A Marriage at the Tideline | the_coast_forest; excl timber_rights_at_the_tideline, take_the_forest | 35 | A marriage into the shore-elder's line: `zin_pp_men_homage_open` on Saenntarv; a personal union at the moot's consent. | diplomacy |
| take_the_forest | Take the Forest | the_coast_forest; excl timber_rights_at_the_tideline, a_marriage_at_the_tideline | 35 | A war goal on Saenntarv; the moot's grudge (opinion −50 for 20 years). | military |
| pay_the_glaciers_memory | Pay the Glacier's Memory | the_coast_forest | 35 | Opens *Pay the Glacier's Memory* (3.3): Oraunos's high road. | diplomacy, unlock |
| the_whale_coast | The Whale Coast | pay_the_glaciers_memory; Saenntarv's forest held by any of the three | 105 | Unlocks the formable *The Whale Coast* (Wonderland with Saenntarv's forest and Oraunos's road). | identity |

### T. Timber for the Crowns

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| timber_for_the_crowns | Timber for the Crowns | the_whale_oath | 35 | Timber sold to Coldor and the West: a trade deal each (income; Coldor's and the West's opinion +10). | economy |
| close_the_ice_road | Close the Ice Road | timber_for_the_crowns | 70 | `zin_pp_men_marque_open`; a winter squadron: Portogalor's raids over the ice stopped while it holds the coast. | military |
| partners_on_the_grey_sea | Partners on the Grey Sea | timber_for_the_crowns | 35 | Trade pacts with Nimm and Vatolt; the whaling grounds shared. | diplomacy |

### F. Erdae's Door (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| sails_off_the_siroler_grounds | Sails off the Siroler Grounds | date 1775 | 14 | Opens *Strangers on the Ice* (3.2). | event |
| erdaes_door | Erdae's Door | sails_off_the_siroler_grounds; the chain ended in trade | 70 | The Cold Lands' harbour for Erdae's whalers: a trade deal and a naval technology share. | diplomacy |

**Total:** 4 (O) + 6 (C) + 3 (T) + 2 (F) = **15** focuses. A new tree; the shared tree's generic steps go. The plan proposes 15 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Keep the Catch* | the_whale_oath | a hard year | none | 3.1 (the oath broken) | 365 d | never on the historical path |
| *Pay the Glacier's Memory* | pay_the_glaciers_memory | Oraunos exists | PP by the debt | 3.3 | — | once |
| *Make It Right with the Crews* (mission) | the oath broken | 180 days | — | stability back, or the jarl's house falls | — | always |

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| O | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| C | 6 | 100% | 0 | by the formable | Saenntarv (force only) | Saenntarv (marriage) | 1 formable | 1 |
| T | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

O at columns 0 to 3, C at 4 to 9, T at 10 to 12; F in its own band. About 13 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Wonderland leaves `zin_shared_cold_lands`; nothing of the shared tree is kept for it. The tag stays `AUT`; the rename point is the tree id and the realm's name (the status note).

## 15. Achievement hooks

*The Oath Unbroken*: keep the whale-oath through ten seasons (medium). *Strangers on the Ice*: reach an Erdae trade by a chain of deeds (hard). *The Coast Forest*: form the Whale Coast with Saenntarv's willing moot (timber rights or a marriage, never force) (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new; the realm's name is already on the owner's question list.

## 17. Asset needs

Focus badges paused. Decision icon: Keep the Catch. Event pictures: The Whale-Oath over the Tusk; The Tideline Moot; Sails off the Siroler Grounds.

## 18. Promotion

On the lead's approval the plan becomes Wonderland's section of `docs/specs/05_focus_trees/regional/cold_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

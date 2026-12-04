# Mirolon's March: a shared tree with branches (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/ember_lands.md` (Mirolon's march, shared tree `shared_ember_lands`) and the realm file `docs/world/realms/ember_lands.md` §3, in the form of `docs/plans/major_rework/brief.md`. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 240 and 246 (the owner's labels kept as realms: Mirodor, Bennen, Mencnon; Luminor small and in Halia's north; Gelon on the big island's north-east); answers 247 and 252 (Mohelin's reed-serpents, small, on the swamp's edge; Krittik's goblins and Vengaron's men return); answer 272 (Mirolon's side keeps ordinary men); the approved Mirolon plan (the Long Fire and its Belief, the Watch, Mohelin's bargain for the swamp government, Mirolon Comes Home, the hung crown, the Lake-March); the peoples' specs `men.md`, `gwyrrith.md` (the reed-serpents) and `goblins.md`.

**Base material:** the realm file (Luminor, Mirodor, Bennen and Mencnon, Mohelin, Krittik, Gelon, Vengaron); the conflicts `ember_hung_crown`, `ember_watch_levies`, `ember_the_watch`; the shared Ember tree `zin_shared_ember_lands` (47 focuses, about 17%).

**MCP baseline:** the shared Ember tree's routes are 19% and lower. This plan replaces it for Mirolon's march with a trunk and one branch per realm (`allow_branch` on `original_tag`). Halia, Fornoro, Gialven and Olen have their own trees.

---

## 1. What the tree is for

**Mirolon's march on 1 Thaw 4A 1748** is the small realms round the wardens' realm: Luminor's beacon coast (Mirolon's vassal), Mirodor's crown-lords, Bennen's harbour and Mencnon's isle-lordship, Gelon's green coast that never swore the Watch, Vengaron's cliff-fishers, Mohelin's reed-serpents on the Great Swamp's edge, and Krittik's goblins under the passes.

- Mirolon's Watch asks each of them for a part: a beacon, a levy, a road, a refuge.
- History: all are swept by Volgan's march in 1755; Mirolon goes into the swamp under Mohelin's old bargain; in the Fifth Age Mirolon comes home, and the hung crown's question splits the march.

**The trunk's first real choice:** answer the Watch (a part in the Long Fire and the levies), or keep apart (trade with every side).

## 2. Lore basis

| Element | Status |
| --- | --- |
| Each realm's people and roots | chapter canon; answers 240, 246, 247, 252 |
| The Watch, the Long Fire, Mohelin's old bargain, the hung crown | Mirolon plan (lead-approved); K68 |
| Each branch's mechanic, every focus and number | **proposed** |

## 3. The shared mechanics

### 3.1 The Watch's Part (the trunk, proposed)

Each march realm has a part in the Watch (a value 0 to 100): its beacons lit, its levies sent, its roads opened. Mirolon's *Call the Watch* asks for it; a realm that answers gains Mirolon's protection and the Long Fire's relay; one that refuses keeps its trade with every side and loses Mirolon's trust.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Trunk (block P) | The Watch's call | Answer or keep apart | The Watch's protection; or trade with all |
| R2 Luminor (block L) | Two Lamps | — | The Fire's relay; Luminor Free |
| R3 Mirodor (block M) | The claim on the hung crown | — | The crown dispute |
| R4 Bennen and Mencnon (block B) | The untaxed harbour and the charts of the Sea of Deaths | — | Smugglers' trade; the Salt League; the safe course |
| R5 Gelon (block G) | Bread for All | — | Gelon's trade; the Lake-March's bargain |
| R6 Vengaron (block V) | The cliff-fishers | — | Pilots of the south coast |
| R7 Mohelin (block O) | The old bargain | — | The swamp government hidden; the price named |
| R8 Krittik (block K) | Warren luck | Open the passes, or not | A charter, or the pass-lords' hunt |

## 5. Every way the march grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| Freedom | Luminor Free (if Mirolon stops its beacon-silver) | branch L |
| A crown | Mirolon's hung crown claimed by Mirodor (a crown dispute) | branch M |
| A league | the Salt League (Bennen, with Halia and Mirodor) | branch B |
| A bargain | Gelon's terms with the Lake-March | branch G |
| A price | Mohelin's price for the swamp, named and paid | branch O |
| A charter | Krittik's warrens chartered after the war (the faithful) | branch K |

## 6. Conflicts short of war

`ember_hung_crown` (Mirodor's claim: marriage, pretender, plot); `ember_watch_levies` (Gelon and the Watch's levies); `ember_the_watch` (pay quarrels); Bennen's smugglers; the pass-lords' hunt for Krittik.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| Mirolon's plan | the Long Fire's Belief (Luminor's relay); the Watch; Mohelin's bargain; the hung crown; the Lake-March |
| Volgan's plan | the march of 1755 (Krittik's offer; the sweep) |
| Halia's tree | the Salt League |
| Peoples | `men.md` (fealty, homage); `gwyrrith.md` (Mohelin's people); `goblins.md` (Krittik's warrens). |

## 8. The Fifth Age (proposed; the trunk's branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Mirolon Comes Home** (F05): the march's parts paid back or forgotten.
- **The hung crown:** Mirodor contests it if Mirolon takes it down.
- **The Lake-March:** Mirolon, Luminor and Gelon under one crown, or Gelon's bargain.
- **Mohelin's price** paid or forgotten; **Krittik's charter** or hunt.

## 9. AI

- **Historical:** Luminor, Mencnon and Vengaron answer the Watch; Gelon keeps apart and trades; Mirodor presses its claim by letters; Mohelin hides the swamp government; Krittik's warrens split (some open the passes, some do not); the Fifth Age as the Mirolon plan has it.
- **Factors:** the Watch's part; the Long Fire's Belief; the march of 1755.
- **Scenarios:** S1 historical start; S2 the Watch called; S3 the march (CP 15); S4 Fifth Age, Mirolon home.

## 10. The tree, focus by focus

### P. The Trunk (every march realm)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_freehold | The Watch's Call (renamed) | — | 35 | Opens *The Watch's Part* (3.1). | mechanic |
| answer_the_watch | Answer the Watch | the_freehold; excl keep_apart | 35 | Mirolon's protection (a guarantee); the part +30. | diplomacy |
| keep_apart | Keep Apart | the_freehold; excl answer_the_watch | 35 | Trade with every side (income); Mirolon's opinion −20. | identity |
| the_freehold_at_war | The Sweep of 1755 (renamed) | the_freehold; available: `zin_volgan_marches` | 35 | The march swept: the realm's people to the swamp or the hills (manpower kept; the capital's loss eased). | mechanic |
| the_storm_lifts | Mirolon Comes Home (renamed) | the_freehold; allow_branch: `zin_pp_fifth_age` | 35 | The part paid back (Mirolon's gold for those who answered) or forgotten; the Lake-March's offer heard. | diplomacy |

### L. Luminor (allow_branch: Luminor)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| two_lamps | Two Lamps | the_freehold | 35 | Luminor's towers relay any warning instantly to Mirolon and Nolorim (the Long Fire's Belief +5 at each relay). | mechanic |
| the_beacon_silver | The Beacon-Silver | two_lamps | 35 | Mirolon's pay for the towers asked: paid (the vassalage kept) or not (autonomy +). | diplomacy |
| luminor_free | Luminor Free | the_beacon_silver; available: the silver unpaid two years | 70 | Unlocks the identity *Luminor Free* (independence). | identity |

### M. Mirodor (allow_branch: Mirodor)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| mirodors_claim | Mirodor's Claim | the_freehold | 35 | The crown-lords' claim on the hung crown written: a claim that wakes if the crown comes down. | map |
| letters_to_the_lake | Letters to the Lake | mirodors_claim | 35 | Mirolon's pass-lords courted: their opinion of Mirodor +; a pretender's court ready. | diplomacy |
| the_crown_contested | The Crown Contested | letters_to_the_lake; allow_branch: `zin_pp_fifth_age`; available: the crown taken down | 35 | The dispute: a marriage, a pretender, or a war goal on the Lake-Kingdom of Miherta. | map |

### B. Bennen and Mencnon (allow_branch: Bennen, Mencnon)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| bennens_harbour | Bennen's Harbour | the_freehold | 35 | The untaxed port: smugglers' trade (income; Halia's opinion −); the Salt League's offer answered. | diplomacy |
| mencnons_charts | Mencnon's Charts | the_freehold | 35 | The only safe course along the Sea of Deaths: *Sell the Course* (a fleet's passage for a price). | unlock |
| the_isle_lordships_sailors | The Isle-Lordship's Sailors | mencnons_charts | 35 | Mencnon's sailors lent to the Hunt or the Watch (a naval company). | diplomacy |

### G. Gelon (allow_branch: Gelon)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| bread_for_all | Bread for All | the_freehold | 35 | Gelon trades with anyone: trade with Nazerun gives wealth and loses Mirolon's trust. | mechanic |
| the_green_moot | The Green Moot | bread_for_all | 35 | The Moot's vote on the Watch's levies (`ember_watch_levies`): refused (a standoff with Mirolon) or granted for a price. | diplomacy |
| gelons_bargain | Gelon's Bargain | the_green_moot; allow_branch: `zin_pp_fifth_age` | 35 | The Lake-March's offer: joined on terms (a privileged vassal) or refused. | map |

### V. Vengaron (allow_branch: Vengaron)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| cliff_fishers | Cliff-Fishers | the_freehold | 35 | Pilots of the island's south coast: a pilots' treaty with Fornoro or Gialven (access; trade). | diplomacy |
| the_coast_lords_cliffs | The Coast-Lord's Cliffs | cliff_fishers | 35 | The cliffs' defence: landings on Vengaron's coast at a heavy penalty. | mechanic |

### O. Mohelin (allow_branch: Mohelin)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_old_bargain | The Old Bargain | the_freehold | 35 | Mohelin can hide a government in the swamp (Mirolon in the Swamp) at a price named later. | mechanic |
| the_price_named | The Price Named | the_old_bargain; allow_branch: `zin_pp_fifth_age` | 35 | The price for the swamp asked of Mirolon: paid (a treaty and the swamp's edge given to Mohelin) or forgotten (a feud). | map, diplomacy |
| the_shed_skin | The Shed Skin | the_old_bargain | 35 | The faith of renewal: after a lost war, Mohelin's stability returns at once. | identity |

### K. Krittik (allow_branch: Krittik)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| warren_luck | Warren Luck | the_freehold | 35 | *Dig Under a Pass* (a pass opened to an army). | unlock |
| volgans_offer | Volgan's Offer | warren_luck; available: `zin_volgan_marches`; excl the_passes_kept | 35 | The passes opened for Volgan: his gold; the pass-lords' hunt after the war. | diplomacy |
| the_passes_kept | The Passes Kept | warren_luck; excl volgans_offer | 35 | The passes kept shut: a charter from the pass-lords after the war (the warrens protected). | diplomacy, map |

**Total:** 5 (P) + 3 (L) + 3 (M) + 3 (B) + 3 (G) + 2 (V) + 3 (O) + 3 (K) = **25** focuses. A realm plays the trunk (5) and its branch (2 or 3): 7 or 8 focuses each, every one real.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Sell the Course* | mencnons_charts | a fleet bound along the Sea of Deaths | none | the passage for a price | 90 d | always |
| *Dig Under a Pass* | warren_luck | an army asks | none | a pass opened | 180 d | by the warren's choice |

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| P | 5 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| L | 3 | 100% | 0 | 0 | 0 | 0 | 1 | 0 |
| M | 3 | 100% | the hung crown | 0 | Miherta (contested) | 0 | 0 | 0 |
| B | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| G | 3 | 100% | 0 | 0 | 0 | Gelon (Lake-March) | 0 | 0 |
| V | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| O | 3 | 100% | the swamp's edge | 0 | 0 | 0 | 1 | 0 |
| K | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |

## 13. Layout intent

The trunk at columns 0 to 3; the branches beside it, each hidden to the others (L 5, M 7, B 9 to 10, G 12, V 14, O 16, K 18 to 19). About 20 columns by 5 rows; the K189 method, rendered once per member.

## 14. Cut, merged and kept

The shared Ember tree's freehold trunk keys are kept and renamed (`the_freehold`, `the_freehold_at_war`, `the_storm_lifts`); its night cults, warden's way and warlord's rule (single focuses for no realm in particular) are cut.

## 15. Achievement hooks

*The Crown Contested*: as Mirodor, win the hung crown from the Lake-Kingdom (very hard). *The Price Paid*: as Mohelin, have Mirolon pay the swamp's price (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Sell the Course, Dig Under a Pass. Event pictures: The Watch's Call; Two Lamps; The Old Bargain; The Crown Contested.

## 18. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/shared/mirolons_march.md` and a short mechanic spec; the Fifth Age focuses stay proposed until the owner approves their batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

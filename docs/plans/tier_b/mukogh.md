# Mukogh: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 14, Goldoroth's neighbours; for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane. It is built from the seed `docs/plans/realm_tree_seeds/dark_lands.md` (Mukogh, earned: proposed for tier B; the tier table's The Darks) and the realm file `docs/world/realms/dark_lands.md` §3 (Mukogh, Ghulmogh), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286 and 287;
- answer 278 (the planning lanes' names over his labels stay: The Darks is Mukogh; The Darks remains a place-name of the black forest band);
- K68 (the forest orcs say they came home from Dardan to full hills; the ogres say they walked from the sunrise long before Aen; in the hard winter of 4A 1222 Grimduth walked into the ogres' caves with meat on a spear turned point-down, and the moot of both peoples was made);
- the looks: orcs after answer 283 (never green men or boar faces, answers 254, 257, 263); ogres after the three passed studies and never orc-like (answers 263, 281);
- answer 281 (regional wars may end in vassalage, union, tribute, conquest or land as the lore justifies); answer 24 (no gunpowder at the start);
- the Dark Lands mechanic spec (Goldoroth's levies and sway, the Free Moot) and the orcs' system `docs/specs/04_mechanics/peoples/orcs.md` (the Darks is one of its fifteen realms). Ogres have no people's system of their own; the Grounded Spear carries them here.

**Base material:** the realm file (Mukogh, Ghulmogh, Skragdurg, Blackton, Naghesh, the giants of the Giant Forest); the conflict `dark_meat_moot` (Mukogh's court balance); Mukogh (`DAK`, still named "The Darks" in its tag text) has no tree of its own today and loads the shared Dark Lands tree (`zin_shared_dark_lands`).

**MCP baseline:** Mukogh's current focuses are the shared Dark Lands tree's generic hold steps (57 focuses for ten realms, no Mukogh branch). `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_dark_lands` are to be taken by the builder before the new tree is written (the HOI4 MCP's tools did not load in this session).

---

## 1. What the tree is for

**Mukogh on 1 Thaw 4A 1748** is orc holds and ogre caves in one moot, in the black forest band of The Darks: 4 states and about 110,000, of them 3,000 ogres, seat Mukogh. Chief Zugmok, Speaker of the Meat Moot and chief of the first forest hold, leads it. The orcs and the ogres eat together in the moot-cave, and the spear Grimduth carried in 4A 1222 stands point-down at the door. Free and neutral, it feeds both peoples through the war's hard winters while Goldoroth's levy-takers come for its sons.

- History: Mukogh keeps out of the War of the Hearth-Iron and feeds its two peoples through the hard winters. An old orc of the moot laughs at the man going to the King's door. In the Fifth Age the Meat Moot offers Ghulmogh the spear again, and the Gut-King's answer decides whether The Darks are one moot.

**The first real choice:** offer Ghulmogh the spear again, or take its caves by force (`dark_meat_moot`).

## 2. Lore basis

| Element | Status |
| --- | --- |
| The name Mukogh (The Darks a place-name) | owner (answer 278) |
| The forest orcs from Dardan; the ogres from the sunrise; Grimduth's spear in 4A 1222 | owner (K68) |
| The ogres' look, never orc-like | owner (answers 263, 281) |
| Ghulmogh, the ogres who did not walk in, and their Gut-King | realm file (chapter) |
| The Grounded Spear, Meat in Winter and the moot balance as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Grounded Spear (proposed)

The spear point-down at the moot-cave's door is the pact of both peoples. A unity counter, `zin_mukogh_spear_unity` (0 to 100, start 50), rises with every hard winter met together and every feast, and falls with every meat quarrel. Above 60 the moot's divisions fight together with a bonus (attack and organisation); below 30 the ogres keep to their caves (manpower from the ogre caves halved). A hard winter survived together gives a year of unity (the counter cannot fall for 365 days).

### 3.2 Meat in Winter (proposed)

Each winter has a chance of being hard (higher in the war years, when Goldoroth's levies take the hunters). A hard winter fires the famine chain: the moot shares the meat (the counter +10, stability −5%), the orcs keep their own (the counter −20, the ogres' opinion of the Speaker falls), or the moot raids for meat (a raid on a neighbour through the orcs' system, `zin_pp_raid_state`, hunger fed). *The Winter Stores* (a decision) lays meat by in good years, which makes the next hard winter mild.

### 3.3 The Meat Moot (proposed; the court balance of `dark_meat_moot`)

The moot weighs the orc holds against the ogre caves. The Speaker leans one way or the other with each choice of the tree: the orc side wants raids, the hire and the levies refused; the ogre side wants meat, peace and Ghulmogh brought in. At either end the other people walks out (an event: the balance restored by a feast, or the moot broken and the counter at 0).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Meat Moot (block M) | Two peoples fed through the winters | — | Meat in Winter; the moot balance |
| R2 The Grounded Spear (block G) | Ghulmogh into the moot | Offer the spear, or take the caves | The Grounded Spear formable |
| R3 The Forest Crown (block C) | A chief of the first hold as king of both | — | A crown, and the ogres' price for it |
| R4 The Hired Moot (block H) | The moot's spears sold, the King's levies refused | — | Pay from both sides; sway resisted |
| R5 The Forest's Edges (block E) | Timber, markets and the empty hills | — | New land and trade |
| R6 The Spear Again (block F, Fifth Age) | The spear offered after the rebuilding | — | One moot of The Darks, or two rival hires |

## 5. Every way the moot grows

| Way | Where | Focus or decision |
| --- | --- | --- |
| The spear | Ghulmogh's caves by the moot's oath (union by consent) | *Offer the Spear* |
| Force | Ghulmogh's states by war goal | *Take the Caves* |
| Settlement | the Giant Forest's edge (a wild state, `zin_pp_orcs_empty_hills_open`) | *The Giant Forest's Edge* |
| Trade | Skragdurg's timber; Blackton's coast as the moot's market | *Timber and Meat*, *The Road to the Coast* |
| People | Naghesh's outcasts as hold-folk (manpower) | *Hold-Folk from the Wild* |
| Formable | the Grounded Spear (Mukogh with Ghulmogh in one moot) | *The Grounded Spear* |

## 6. Conflicts short of war

`dark_meat_moot` (the spear offered and refused; meat raids in hard winters); Goldoroth's levy-takers (the levies refused or paid, the King's sway); the ogres' walk-out (the moot's balance). Meat refused, a cave closed and a levy turned back are its quarrels before war.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The orcs' system (`orcs.md`) | `zin_pp_orcs_add_hunger` (meat raids feed it, shared winters lower it), `zin_pp_orcs_add_standing` (the Speaker's feasts), `zin_pp_orcs_empty_hills_open` (the Giant Forest's edge); the ring is replaced by the moot: Mukogh's chief is not challenged in the pit while the spear stands |
| The Dark Lands mechanic | Goldoroth's sway and levies (*The Levies Refused*); the Free Moot (Mukogh may join) |
| The Goldoroth plan | the King's levies in the war years; after the freeing the taken men go home, Mukogh's among them |
| Ghulmogh's branch in the shared free holds' tree (planned) | *The Gut-King's Hire* and *The Winter Feast* answer *Offer the Spear* and *The Hired Moot* |

### Flags other systems read

Mukogh leaves the shared Dark Lands tree (its `original_tag = DAK` entry is removed there). That tree sets three flags; two are read elsewhere, and the new tree `zin_mukogh` answers each for Mukogh.

| Flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_dark_took_southern_gifts` | no focus | the scripted trigger `zin_dark_took_southern_gifts` (`common/scripted_triggers/zin_dark.txt`), Volgan's pact weights (×1.5): the moot takes meat and coin for its hire, not the south's gifts; the flavour event `zin_lore.161` may still set it |
| `zin_dark_oath_sworn` | no focus | `events/zin_goldoroth.txt` (events 8 and 19): Mukogh swears no league oath |
| `zin_dark_gifts_returned` | no focus | no reader today |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Spear Again:** after the rebuilding the Meat Moot offers Ghulmogh the spear again; the Gut-King's answer decides whether The Darks are one moot.
- **The South Hires Ogres:** the rebuilding south hires ogres, and the moot's hire competes with the Gut-King's.

## 9. AI

- **Historical:**
  - the moot-cave, the winter stores and the spear at the start; neutral through the war;
  - the King's levies refused, the hire sold to both sides in small companies;
  - the spear offered to Ghulmogh and refused in the Fourth Age;
  - in the Fifth Age the spear offered again.
- **Factors:** the unity counter; hard winters; the moot balance; Goldoroth's sway; Ghulmogh's opinion.
- **Scenarios:**
  - S1 historical start (neutral, unity 50);
  - S2 a hard winter in the war years (all three answers);
  - S3 the dividing choice, both sides;
  - S4 the moot broken (unity 0, the ogres walk out);
  - S5 Fifth Age, the spear again.

## 10. The tree, focus by focus

### M. The Meat Moot

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_moot_cave | The Moot-Cave | — | 35 | Opens the moot balance (3.3) and *The Grounded Spear*'s counter (3.1). | politics, mechanic |
| meat_in_winter | Meat in Winter | the_moot_cave | 35 | Opens *Meat in Winter* (3.2) and the decision *The Winter Stores*. | mechanic |
| the_spear_at_the_door | The Spear at the Door | the_moot_cave | 35 | Grimduth's spear honoured: the counter's battle bonus (above 60) opens; the Speaker is not challenged in the pit while it stands. | military, identity |

### G. The Grounded Spear

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| offer_the_spear | Offer the Spear | the_spear_at_the_door; excl take_the_caves | 35 | Historical. The spear carried to Mukdurg (event to Ghulmogh): accept (union by consent, after a year of unity above 60) or refuse (`dark_meat_moot` stays a cold standoff; the counter +5 for the offer). | diplomacy |
| take_the_caves | Take the Caves | the_spear_at_the_door; excl offer_the_spear | 35 | War goals on Ghulmogh; the counter −20; Ghulmogh's hired ogres go to Mukogh's enemies. | map |
| the_grounded_spear | The Grounded Spear | offer_the_spear or take_the_caves; Ghulmogh's states held | 105 | Unlocks the formable *The Grounded Spear* (one moot of The Darks; the counter cannot fall below 40). | identity |

### C. The Forest Crown

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_first_hold | The First Hold | the_moot_cave | 35 | The chief of the first forest hold above the other holds: opens *Call the Holds* (the lesser holds' warbands raised at once for a year); the moot balance one step to the orc side. | politics |
| the_forest_crown | The Forest Crown | the_first_hold; unity above 60 | 70 | The Speaker crowned king of both peoples (an identity change; stability +10%); the ogres' price: a seat at the crown's table, or they walk out. | identity |

### H. The Hired Moot

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hired_moot | The Hired Moot | the_moot_cave | 35 | Opens *Sell the Moot's Spears*: companies to any side at war for meat and coin (volunteers; pay in political power and arms). | diplomacy, economy |
| the_levies_refused | The Levies Refused | the_hired_moot | 35 | Goldoroth's levy-takers turned back at the forest: Mukogh's sway under Cocanoor −15; the hunters stay home (hard winters less likely). | diplomacy |

### E. The Forest's Edges

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| timber_and_meat | Timber and Meat | the_moot_cave | 35 | Skragdurg's timber traded for the moot's meat: a civilian factory at Mukogh; Skragdurg's opinion +15. | economy |
| the_road_to_the_coast | The Road to the Coast | timber_and_meat | 35 | Blackton's coast as the moot's market: a trade pact with Blackton; infrastructure on the forest road. | economy |
| the_giant_forest_edge | The Giant Forest's Edge | timber_and_meat | 35 | The wild edge settled (`zin_pp_orcs_empty_hills_open`); the giants' opinion of Mukogh −10 unless the moot asks first (an event). | map |
| hold_folk_from_the_wild | Hold-Folk from the Wild | the_giant_forest_edge | 35 | Naghesh's outcasts taken in as hold-folk: manpower; Naghesh's opinion +20. | economy |

### F. The Spear Again (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_spear_offered_again | The Spear Offered Again | date 1761; Ghulmogh not in the moot | 35 | Historical. The Gut-King's answer (event): the caves walk in (the formable's way opens without war) or the hire becomes a rivalry (the moot's companies sell at a lower price than his). | diplomacy |
| the_south_hires_ogres | The South Hires Ogres | the_spear_offered_again or the_grounded_spear | 35 | The rebuilding south's hire: *Sell the Moot's Spears* reaches the Middle Lands; pay doubled. | economy |

**Total:** 3 (M) + 3 (G) + 2 (C) + 2 (H) + 4 (E) + 2 (F) = **16** focuses. New tree; the shared tree's generic hold steps are not carried over. The plan proposes 16 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *The Winter Stores* | meat_in_winter | not a hard winter; at peace | 25 PP | the next hard winter mild (3.2) | 365 d | each autumn |
| *Sell the Moot's Spears* | the_hired_moot | a realm at war, not against Mukogh's friends | none (the hirer pays) | a company as volunteers; the moot balance one step to the orc side | 180 d | small companies to both sides |
| *Feast the Moot* | the_moot_cave | the balance at either end | 50 PP | the balance restored; the counter +10 | 365 d | when a walk-out threatens |
| *Call the Holds* | the_first_hold | at war or a hard winter's raid under way | 75 PP | two warband divisions raised for 365 days; the counter −5 | 730 d | at war |

**Missions:** *Through the Hard Winter* (a hard winter met with the counter above 40); *Meat for Both* (three hard winters shared).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| M | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| G | 3 | 100% | 0 | Ghulmogh (formable) | Ghulmogh (force) | 0 | 1 formable | 0 |
| C | 2 | 100% | 0 | 0 | 0 | 0 | 1 identity | 1 |
| H | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| E | 4 | 100% | 0 | the forest's edge (settled) | 0 | 0 | 0 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

M at columns 0 to 2, G at 3 to 5, C at 6 to 7, H at 8 to 9, E at 10 to 13; F in its own band. About 14 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Mukogh leaves `zin_shared_dark_lands`; nothing of the shared tree is kept for it. The tree id is `zin_mukogh`. The character ids stay. The tag's text (`DAK`, "The Darks") follows answer 278 to Mukogh; that is the roster's change, listed for the lead.

## 15. Achievement hooks

*Meat for Both*: feed orcs and ogres through three hard winters (hard). *The Spear Grounded*: form the Grounded Spear without war (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. Names: no new proper names; every name is the realm file's.

## 17. Asset needs

Focus badges paused. Decision icon: The Winter Stores. Event pictures: The Moot-Cave (orcs and ogres at one fire); The Spear Offered.

## 18. Promotion

On the lead's approval the plan becomes Mukogh's section of `docs/specs/05_focus_trees/regional/dark_lands.md` (and the tier table moves Mukogh to tier B), and its mechanics go to a short mechanic spec beside the Dark Lands spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 14); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

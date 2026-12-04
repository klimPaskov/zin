# Zhagrask (Portogalor): the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Portogalor, earned: proposed for tier B) and the realm file `docs/world/realms/cold_lands.md` §7, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**The name.** Answer 278 ("Keep the new names") keeps the lanes' names, so the realm is **Zhagrask** in every player-facing line (the lead, 28 November 2026). Portogalor is the owner's drawn label (answer 268) and the realm file's heading, so the plans and specs may cite it; the tag stays `POT`. The tree id is `zin_zhagrask`.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; answers 268 and 283 (the ice orcs: cyan-hided and red-maned, heavy-hided, plainly not human, never boar-faced or green men; stockier than the southern orcs); K68 and K86 (the raiders broken on the north coast in 3A 410 turned their hulls keel-up as halls so that nobody could sail back); answer 278; the peoples' spec `orcs.md` (the Ring and the Hunger), which owns the orcs' system, and its first open question, answered on its recommendation (the ice orcs hold their own ring and gather only with orcs they border); the first wars (`zin_first_wars`), which own the March Forts war and its peace.

**Base material:** the realm file (Portogalor, Melkgard, Grindok, Wonderland, Nimm, Vatolt); the conflicts `cold_lands_keel_halls`, `cold_lands_ice_road`; the current tree: Zhagrask (`POT`) loads the shared Cold Lands tree (`zin_shared_cold_lands`).

**MCP baseline:** Zhagrask's current focuses are the shared Cold Lands tree's generic clan steps. `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_cold_lands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Zhagrask on 1 Thaw 4A 1748** is the ice orcs of the north coast's keel-halls: 6 states, about 14,000, seat Kulgogh. Keel-Chief Sungduth of the Krumak keel-chiefs leads them; the founder was Dreskug Krumak. They are free and not at war on the first day, and Melkgard pays them for raids. The raiders broken on the coast in 3A 410 turned their hulls keel-up as halls so that nobody could sail back, and their heirs raid over the ice and never by sea. They seal the Frozen Sea in the Long Light and raid over the ice in the Long Dark. Fandanar's fire-keepers say the raiders fled the country of the dead.

- History: Zhagrask's raids for Melkgard's pay are events until it joins the runaways' war by an event, when Melkgard pays a second time or the sea-ice comes early. In the Fifth Age the Giving Ice's open winters break the ice road, and the keel-halls face the choice their founders refused: turn a hull keel-down and sail, or starve on the shore.

**The first real choice:** when the ice road breaks, starve on the shore or turn the hull.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The ice orcs: cyan hide, red manes, heavy-hided, never boar-faced | owner (answers 268, 283) |
| The keel-up halls; the raiders broken in 3A 410 | owner (K68, K86) |
| The name Zhagrask in player text | owner (answer 278) |
| Melkgard's silver; the runaways' war joined by event | chapter canon |
| The fire-keepers' tale of the country of the dead | owner belief (K68), unconfirmed |
| Keel-Up Halls as a mechanic, the Keel-Down Fleet, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 Keel-Up Halls (proposed)

While the halls stand keel-up, Zhagrask builds no ships and has no navy. Its raids go only over the sea-ice, in the Long Dark (the Cold Lands winter season), against any coast the ice reaches: Grindok, Nimm's harbour, Lochvait's north shore, Wonderland. A raid over the ice is the orcs' *Raid* (`orcs.md`) with the ice as its only road: the target must lie across frozen sea from a Zhagrask state, and a closed ice road (Wonderland's *Close the Ice Road*) bars it. Turning a hall keel-down (3.3) ends the mechanic for good.

### 3.2 Melkgard's Silver (proposed; the first wars own the war)

Melkgard pays Zhagrask for raids on Coldor's coast and the March Forts' shores (an event each Long Dark: take the silver and raid, or refuse). Paid twice, or with the sea-ice early, Zhagrask joins the runaways' war by the first wars' event, and the first wars' peace (`zin_first_wars`) ends it.

### 3.3 The Keel-Down (one-way, proposed)

A decision that turns the first hull keel-down: the halls' oath broken, the realm's identity changed to the Keel-Down Fleet, a dockyard and a navy opened. It is one-way, and the oldest keel-chiefs refuse it (stability −15%, a chief's challenge in the ring). In the Fifth Age the broken ice road forces the choice (block F).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 Keel-Up Halls (block K) | Raids over the sea-ice for Melkgard's silver | — | The ice raids; Silver Twice |
| R2 The Ring Gathered (block R) | The orcs' ring with the orcs it borders | — | The ring and the hunger |
| R3 Tusk and Tribute (block T) | Peace sold to the whalers | — | Tusk-tribute from Wonderland, Nimm and Vatolt |
| R4 The Keel-Down Fleet (block F, Fifth Age) | The ice road breaks | Starve on the shore or turn the hull | The Keel-Down Fleet formable |

## 5. Every way the keel-halls grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| By raid | Grindok's coast (claims from raids that burn its beacons) | *Grindok's Beacons* |
| By ice | Nimmhavn and Lochvait's north shore, reached over the winter ice (claims in hard winters) | *The Far Ice* |
| Tribute | the whalers (Wonderland, Nimm, Vatolt) by tusk-tribute (`zin_pp_orcs_tribute_open`) | *Tusk and Tribute* |
| The ring | the orcs it borders, by the ring's challenge (`zin_pp_orcs_ring_open`) | *The Ring of the Ice* |
| The sea | the sea itself after the keel-down (a navy; naval raids) | *The Keel-Down Fleet* |
| Formable | the Keel-Down Fleet (Zhagrask that sails again) | *The Keel-Down Fleet* |

## 6. Conflicts short of war

`cold_lands_keel_halls` (raids bought and sold, beacons burned); `cold_lands_ice_road` (the raids over the ice, Wonderland's fleet); tusk-tribute; Melkgard's silver.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The orcs' system (`orcs.md`) | `zin_pp_orcs_add_hunger`; `zin_pp_orcs_add_standing`; `zin_pp_orcs_ring_open` (the ring of the ice, bordering orcs only); `zin_pp_orcs_tribute_open` (Tusk and Tribute) |
| The first wars (`zin_first_wars`) | Melkgard's Silver joins the runaways' war only by the first wars' event; their peace stays theirs |
| The Cold Lands winter (`cold_lands.md` §3) | the Long Dark season opens the ice raids; `zin_cold_winter_stores` (the Long Light's seals) |
| Wonderland's tree (`wonderland.md`) | *Close the Ice Road* bars the ice raids on its coast |

### Flags other systems read

Zhagrask leaves the shared Cold Lands tree (its `original_tag = POT` entry is removed there); three flags that tree sets are read elsewhere, and the new tree answers each.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_cold_winter_stores` | `seals_of_the_long_light` (Seals of the Long Light) | the Cold Lands winter (`common/decisions/zin_cold.txt`; `cold_lands.md` §3): the Long Light's seal-meat carries the halls through the Long Dark, so the winter falls on them by half |
| `zin_einar_safe_harbour` | no focus | the Einar journey's ports of call (stage 6): the keel-halls are no harbour, and no ship puts in there |
| `zin_lost_cause_member` | no focus | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): the ice orcs raid for silver and serve no crown's cause |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The ice road breaks (1770s and 1780s):** the Giving Ice's open winters end the raids over the ice, and the hunger rises each winter without them.
- **The choice the founders refused:** starve on the shore (the halls kept, hunger rising, the realm dwindling) or turn the hull (3.3).

## 9. AI

- **Historical:** the ice raids for Melkgard's silver; the runaways' war joined by event; tusk-tribute taken from the weakest whalers; in the Fifth Age the hull turned in the hungriest winter.
- **Factors:** the hunger; the ice road open or closed; Melkgard's payments.
- **Scenarios:** S1 historical start (not at war on the first day); S2 a Long Dark with and without Wonderland's fleet; S3 Melkgard pays twice; S4 a ring challenge with a bordering orc realm; S5 Fifth Age, the ice road broken.

## 10. The tree, focus by focus

### K. Keel-Up Halls

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| keel_up_halls | Keel-Up Halls | — | 35 | Opens *Keel-Up Halls* (3.1): the ice raids in the Long Dark. | mechanic |
| seals_of_the_long_light | Seals of the Long Light | keel_up_halls | 35 | Flag `zin_cold_winter_stores`; the hunger −10. | economy |
| melkgards_silver | Melkgard's Silver | keel_up_halls | 35 | Opens *Melkgard's Silver* (3.2); political power per raid paid. | diplomacy |
| grindoks_beacons | Grindok's Beacons | melkgards_silver | 35 | Claims on Grindok's coast states whose beacons a raid has burned. | map |
| the_far_ice | The Far Ice | keel_up_halls | 35 | Claims on Nimmhavn and Lochvait's north shore in hard winters. | map |

### R. The Ring Gathered

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ring_of_the_ice | The Ring of the Ice | keel_up_halls | 35 | `zin_pp_orcs_ring_open`: the ring with the orcs Zhagrask borders, and only those. | mechanic |
| the_krumak_keel_chiefs | The Krumak Keel-Chiefs | the_ring_of_the_ice | 35 | `zin_pp_orcs_add_standing` (+15); the keel-chiefs' council an advisor slot. | politics |

### T. Tusk and Tribute

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| tusk_and_tribute | Tusk and Tribute | melkgards_silver | 35 | `zin_pp_orcs_tribute_open`: tusk-tribute from Wonderland, Nimm and Vatolt for peace over the ice. | diplomacy |
| peace_sold_dear | Peace Sold Dear | tusk_and_tribute | 35 | Each whaler that pays: the hunger falls by a month's tribute; raids on it barred while it pays. | economy |

### F. The Keel-Down Fleet (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ice_road_breaks | The Ice Road Breaks | — | 14 | The open winters shown; opens the dividing choice. | event |
| starve_on_the_shore | Starve on the Shore | the_ice_road_breaks; excl turn_the_hull | 35 | The halls kept: `zin_pp_orcs_add_standing` (+10); the hunger +5 each winter; manpower falls. | politics |
| turn_the_hull | Turn the Hull | the_ice_road_breaks; excl starve_on_the_shore | 35 | Historical. Opens *The Keel-Down* (3.3). | mechanic |
| the_keel_down_fleet | The Keel-Down Fleet | turn_the_hull; the first hull turned | 105 | Unlocks the formable *The Keel-Down Fleet* (raiders by sea); a dockyard and naval raids. | identity |

**Total:** 5 (K) + 2 (R) + 2 (T) + 4 (F) = **13** focuses. A new tree; the shared tree's generic steps go. The plan proposes 13 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Raid over the Ice* | keel_up_halls | the Long Dark; a frozen-sea neighbour; the ice road open | the orcs' raid cost | the orcs' *Raid* by the ice | as `orcs.md` | when hungry |
| *Turn the First Hull* | turn_the_hull | not yet turned | 75 PP | 3.3 (one-way) | — | in the Fifth Age's hungriest winter |

**Missions:** *The Ice Crossed* (raid three shores in one Long Dark).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| K | 5 | 100% | Grindok's coast; Nimmhavn, Lochvait's shore | 0 | 0 | 0 | 0 | 1 |
| R | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| T | 2 | 100% | 0 | 0 | 0 | tribute ties | 0 | 0 |
| F | 4 | 100% | 0 | 0 | 0 | 0 | 1 formable | 1 |

## 13. Layout intent

K at columns 0 to 4, R at 5 to 6, T at 7 to 8; F in its own band. About 9 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Zhagrask leaves `zin_shared_cold_lands`; nothing of the shared tree is kept for it. The first wars' events and peace for `POT` stay as they are.

## 15. Achievement hooks

*The Ice Crossed*: raid three shores in one Long Dark (medium). *Keel Down*: turn the first hull and sail (medium). *Silver Twice*: be paid by Melkgard twice and join the runaways' war by its own deed (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icons: Raid over the Ice, Turn the First Hull. Event pictures: The Keel-Up Halls of Kulgogh; Raiders on the Winter Ice; The First Hull Turned (ice orcs as answer 283 sets them: heavy-hided, cyan, red-maned, plainly not human).

## 18. Promotion

On the lead's approval the plan becomes Zhagrask's section of `docs/specs/05_focus_trees/regional/cold_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

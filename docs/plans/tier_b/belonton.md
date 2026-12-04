# Belonton: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 14, Goldoroth's neighbours; for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane. It is built from the seed `docs/plans/realm_tree_seeds/dark_lands.md` (Belonton, earned: proposed for tier B) and the realm file `docs/world/realms/dark_lands.md` §2 (Belonton), in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286 and 287;
- answer 26 (the War of the Hearth-Iron burns on the first day; Belonton is in Dondor's league);
- K68 (the sea orcs were rowers chained to the benches of Volgan's clients' galleys; stranded after Dardan, they broke their shackles, took the isles and the coast with the masters' ships, and swore never to row for a master again; the Salt Tithe; the Sea-Chief chosen by voyages won; the quay of melted shackles);
- the orc look of answer 283 (dark grey, heavy-hided, small yellow eyes, a jutting lower tusk; never green men or boar faces, answers 254, 257, 263) and answer 281 (no orc study passed yet: orcs stay recognisably orcs);
- K139 and CP 16 (Zol's dead come "through islands and straits"); K142 (Volgan's envoys court the Hearth-Iron); answer 24 (no gunpowder at the start);
- the approved Goldoroth plan: *Gold for Belonton* (`zin_goldoroth.8`: Belonton's separate peace, or a war goal on it);
- the Dark Lands mechanic spec (the Dark Straits, Accord resolve) and the orcs' system `docs/specs/04_mechanics/peoples/orcs.md` (Belonton is one of its fifteen realms).

**Base material:** the realm file (Belonton, Dondor, Goldoroth, Doldes, Skurmash, Gord, Naghesh, section 7's Bold and the Lestern Isles); the conflicts `dark_salt_tithe`, `dark_hearth_iron`, `dark_dark_shore`; Belonton (`BLN`) has no tree of its own today and loads the shared Dark Lands tree (`zin_shared_dark_lands`).

**MCP baseline:** Belonton's current focuses are the shared Dark Lands tree's generic hold steps (57 focuses for ten realms, no Belonton branch). `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_dark_lands` are to be taken by the builder before the new tree is written (the HOI4 MCP's tools did not load in this session).

---

## 1. What the tree is for

**Belonton on 1 Thaw 4A 1748** is the sea orcs of the borderland coast and the Belonton Islands, with the Bold Border under the Dark Gate: 5 states and about 150,000, seat Ghrimbrak. Sea-Chief Rukhag of the Ghashak leads it, chosen by voyages won. Their grandfathers rowed chained in Volgan's clients' galleys; stranded after Dardan, they broke the shackles, took the isles and the coast with the masters' own ships, and swore never to row for a master again. Ghrimbrak's quay is built of the melted shackles. Every catch and cargo pays the Salt Tithe. Belonton is in Dondor's league and at war with Goldoroth on the first day, because both were left behind by masters.

- History: Belonton's galleys raid Goldoroth's coast and carry Dondor's spears. When Zol's dead come through the straits, its captains are the first to see the dead hulls. In the Fifth Age its galleys sail with the Ember Hunt as free crews for pay, never as rowers, and its Sea-Chiefs grow rich on the strait while the Middle Lands rebuild.

**The first real choice:** sail the war for Dondor as a league-brother, or take the King's gold (*Gold for Belonton*, a separate peace that leaves the league) and tithe every ship, sailing for none.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The War of the Hearth-Iron; Belonton in Dondor's league | owner (answer 26) |
| The broken shackles; the oath never to row for a master; the Salt Tithe; voyages won; the quay of shackles | owner (K68) |
| The dead through islands and straits | owner (vault Fourth Age; CP 16) |
| *Gold for Belonton* | the Goldoroth plan (approved) |
| Never Row for a Master, the Salt Tithe and Voyages Won as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 Never Row for a Master (proposed)

Belonton can never be made a subject. A peace that would make it one, or any effect that binds it, fires a rising instead: the realm is released at once with its fleet, and every orc realm's opinion of the would-be master falls by 25. The builder finds the engine hook in the on_actions documentation (a subject-made or puppet on_action); where none fits, a daily check on Belonton's own on_action (`on_daily_BLN`) releases it. Its fleet is never lent: no decision or event of this tree hands its ships to another realm, and free crews for pay (block F) sail as Belonton's own ships under Belonton's flag.

### 3.2 The Salt Tithe (proposed)

A toll on ships through the Southern Dark Strait, kept by the Sea-Chief's galleys from Ghrimbrak and the Lestern Isles. It gives political power and arms each month by the number of coastal realms at peace with Belonton on the strait. The Dark Gate's toll on the road south takes from the same traffic (`dark_salt_tithe`). While both run, each costs the other a share, and *Raid the Gate's Landing* turns the Gate's share into Belonton's for a season. The tithe falls by half while Belonton is at war with a strait realm.

### 3.3 Voyages Won (proposed)

The Sea-Chief is chosen by voyages won. A counter, `zin_belonton_voyages`, rises with each naval mission completed (a convoy raid, a strait patrol, a ferry of Dondor's spears). Each three voyages give the chief standing in the orcs' system (`zin_pp_orcs_add_standing`), so Belonton's ring is fought at sea, not in the pit. When a captain's voyages pass the chief's (an event every year the counter has not risen), the quay-moot may raise him: a new ruler, standing reset.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Shackle Quay (block Q) | The quay, the oath and the quay-moot | — | Never Row for a Master; Voyages Won |
| R2 The League-Brother (block L) | The war for Dondor | Sail for the league, or tithe every ship | The Bold Border; the Free Banners if Dondor is gone |
| R3 The Salt Tithe (block T) | The strait as Belonton's | — | The tithe at full rate; the Gate's landing |
| R4 The Lestern Isles (block I) | The offshore holds and the coast friends | — | A sister realm; free rowers |
| R5 Dead Hulls in the Strait (block D, CP 16) | The dead come by sea | — | The strait closed to them |
| R6 Free Crews (block F, Fifth Age) | Galleys for pay, never rowers | — | The Ember Hunt's crews; the rich strait |

## 5. Every way the sea orcs grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| War, by claim | Bold, the border strip under the Dark Gate, against Goldoroth (league route) or against Doldes (tithe route) | *Claim the Bold Border*, *Raid the Gate's Landing* |
| Raid | Goldoroth's coastal states (`zin_pp_raid_state`, the orcs' raids) | *Galleys on the King's Coast* |
| Release | the Lestern Isles as a free sister realm, never a subject | *The Lestern Isles* |
| Friendship | Skurmash's and Gord's coves (trade, refugees, opinion) | *Friends of the Coves* |
| People | Naghesh's outcasts as free rowers (manpower) | *Free Rowers* |
| Formable | the Free Banners of the Dark (if Dondor is gone) | *The Free Banners of the Dark* |

## 6. Conflicts short of war

`dark_salt_tithe` (the tithe against the Gate's toll; galleys on the Gate's landing); `dark_hearth_iron` (coast raids on Goldoroth; captains bought by Cocanoor's gold); `dark_dark_shore` (the dead's hulls on the coast; the coast emptied). Captains bought, convoys turned back, and the tithe refused are the forms its quarrels take before war.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Dondor plan (batch 14) | `beacons_answered` and `oath_renewed` (Dondor's events to Belonton); *Call the Hearth-Iron*; the strait watched together |
| The Goldoroth plan | *Gold for Belonton* (`zin_goldoroth.8`), answered by block L's choice |
| The orcs' system (`orcs.md`) | `zin_pp_orcs_add_standing` (voyages), `zin_pp_orcs_add_hunger` (raids feed it), `zin_pp_orcs_ring_open` replaced by Voyages Won (3.3) |
| The Dark Lands mechanic | Accord resolve; the Dark Straits; the dead on the shore |
| The Fifth Age | the Ember Hunt (F09, 4A 1764 to 1776) |

### Flags other systems read

Belonton leaves the shared Dark Lands tree (its `original_tag = BLN` entry is removed there). That tree sets three flags; two are read elsewhere, and the new tree `zin_belonton` answers each for Belonton.

| Flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_dark_oath_sworn` | `the_league_oath` (The League Oath); Dondor's event `oath_renewed` sets it too | `events/zin_goldoroth.txt` (events 8 and 19): a sworn hold's AI takes Cocanoor's offers half as often, so *Gold for Belonton* is refused more often by a sworn Belonton |
| `zin_dark_took_southern_gifts` | no focus | the scripted trigger `zin_dark_took_southern_gifts` (`common/scripted_triggers/zin_dark.txt`), Volgan's pact weights (×1.5): Belonton swore never to row for a master and takes no gifts from the south; the flavour event `zin_lore.161` may still set it |
| `zin_dark_gifts_returned` | no focus | no reader today (Dulundur's tree sets it too); Belonton never took Cocanoor's gifts |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Free Crews (F09, 1764 to 1776):** the galleys sail with the Ember Hunt as free crews for pay, never as rowers.
- **The Rich Strait:** while the Middle Lands rebuild, the tithe grows with the traffic, and the Sea-Chiefs grow rich.

## 9. AI

- **Historical:**
  - the quay, the oath and the tithe at the start; the league oath kept and *Gold for Belonton* refused;
  - galleys on the King's coast and Dondor's spears ferried; the Lestern Isles kept as holds;
  - the dead's hulls watched on `zin_zol_rising`;
  - in the Fifth Age, free crews for the Ember Hunt.
- **Factors:** the voyages; the war with Goldoroth; the Gate's toll; `zin_dark_oath_sworn`; Dondor's survival.
- **Scenarios:**
  - S1 historical start (at war, in the league);
  - S2 *Gold for Belonton* accepted (separate peace, the tithe route);
  - S3 a peace that would make Belonton a subject (the rising);
  - S4 Dondor gone (the Free Banners);
  - S5 Fifth Age, free crews.

## 10. The tree, focus by focus

### Q. The Shackle Quay

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_shackle_quay | The Quay of Melted Shackles | — | 35 | Ghrimbrak's quay: a naval base and a dockyard at Ghrimbrak; opens *Voyages Won* (3.3) and its naval missions. | economy, mechanic |
| never_row_for_a_master | Never Row for a Master | the_shackle_quay | 35 | The oath made law: *Never Row for a Master* (3.1). | mechanic, identity |
| the_quay_moot | The Quay-Moot | never_row_for_a_master | 35 | The captains seated by their voyages: the chief's standing from voyages (`zin_pp_orcs_add_standing`); a captain may stand against the chief at the quay-moot. | politics |

### L. The League-Brother

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| sail_for_the_league | Sail for the League | the_shackle_quay; excl tithe_every_ship | 14 | Historical. Belonton stays in Dondor's war; *Gold for Belonton* refused when it comes. | diplomacy |
| the_league_oath | The League Oath | sail_for_the_league | 35 | Flag `zin_dark_oath_sworn`; Dondor's opinion +20; Belonton's ports open to the league's navies. | diplomacy |
| galleys_on_the_kings_coast | Galleys on the King's Coast | sail_for_the_league | 35 | Opens raids on Goldoroth's coastal states (`zin_pp_raid_state`; each raid a voyage; hunger fed). | military |
| claim_the_bold_border | Claim the Bold Border | the_league_oath; at war with Goldoroth | 35 | Claims on Bold's states. | map |
| the_free_banners_of_the_dark | The Free Banners of the Dark | the_league_oath; Dondor does not exist, or is a subject of another; at war with Volgan's side or Zol | 70 | The Dark Lands company as a faction name, led from Ghrimbrak. | identity |

### T. The Salt Tithe

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| tithe_every_ship | Tithe Every Ship | the_shackle_quay; excl sail_for_the_league | 14 | Belonton's separate peace by *Gold for Belonton*; it leaves the league; the tithe at full rate on every ship, Dondor's included. | diplomacy |
| the_salt_tithe | The Salt Tithe | sail_for_the_league or tithe_every_ship | 35 | Opens *The Salt Tithe* (3.2) on the Southern Dark Strait. | mechanic, economy |
| raid_the_gates_landing | Raid the Gate's Landing | the_salt_tithe | 35 | Opens *Raid the Gate's Landing* (3.2); the tithe route also claims Bold against Doldes. | map |

### I. The Lestern Isles

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lestern_isles | The Lestern Isles | the_quay_moot | 70 | Release the offshore holds as a free sister realm (never a subject: 3.1 binds it too), allied to Belonton; or keep them as holds (a naval base and the tithe's second station). | diplomacy |
| friends_of_the_coves | Friends of the Coves | the_shackle_quay | 35 | Skurmash's and Gord's coves: trade (civilian factory at Ghrimbrak), Gord's refugees welcome (manpower), opinion +15 both ways. | diplomacy |
| free_rowers | Free Rowers | friends_of_the_coves | 35 | Naghesh's outcasts take the benches as free men: manpower, and Naghesh's opinion +20. | economy |

### D. Dead Hulls in the Strait (CP 16)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| dead_hulls_in_the_strait | Dead Hulls in the Strait | — ; `zin_zol_rising` | 14 | The first to see them: an event to Dondor, Blackton, Goldoroth and Lerendor (coastal forts on their sea states if they heed it; their opinion of Belonton +10); coastal forts at Ghrimbrak. | event, military |
| no_bench_for_the_dead | No Bench for the Dead | dead_hulls_in_the_strait | 35 | The strait closed to the dead: a naval mission whose success makes Zol's landings on the Dark Shore cost double; three voyages. | military |

### F. Free Crews (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| free_crews_for_pay | Free Crews for Pay | date 1764 | 35 | Historical. Opens *Sail for Pay*: a squadron sails beside a paying realm's war under Belonton's flag (pay in political power and arms each month; each campaign a voyage). | diplomacy |
| the_rich_strait | The Rich Strait | free_crews_for_pay | 70 | The tithe grows with the rebuilding's traffic (doubled while the Middle Lands rebuild); two civilian factories at Ghrimbrak. | economy |

**Total:** 3 (Q) + 5 (L) + 3 (T) + 3 (I) + 2 (D) + 2 (F) = **18** focuses. New tree; the shared tree's generic hold steps are not carried over. The plan proposes 18 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Raid the Gate's Landing* | raid_the_gates_landing | the Gate's toll running; not at peace with a treaty to Doldes | 25 PP | the Gate's share of the tithe to Belonton for 180 days; Doldes' opinion −20 | 365 d | when the tithe falls below half |
| *Sail for Pay* | free_crews_for_pay | a paying realm at war, not against a strait friend | none | 3.1's rule kept: the ships stay Belonton's | 365 d | historical, with the Ember Hunt |

**Missions:** the naval missions of *Voyages Won* (a convoy raid on Goldoroth, a strait patrol, Dondor's spears ferried); *The Bench Refused* (a master asks for the fleet: refuse within 30 days).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| Q | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| L | 5 | 100% | Bold | 0 | 0 | 0 | 1 faction name | 0 |
| T | 3 | 100% | Bold (against Doldes) | 0 | 0 | 0 | 0 | 1 |
| I | 3 | 100% | 0 | 0 | 0 | 0 (a free sister realm) | 0 | 0 |
| D | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |

## 13. Layout intent

Q at columns 0 to 2, L at 3 to 7, T at 8 to 10, I at 11 to 13; D in the war band; F in its own band. About 14 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Belonton leaves `zin_shared_dark_lands`; nothing of the shared tree is kept for it. The tree id is `zin_belonton`. The character ids stay.

## 15. Achievement hooks

*Voyages Won*: win three naval missions as Sea-Chief (medium). *The Tithe Taken*: keep the Salt Tithe for a year without losing a ship (medium). *No Chain Left*: be asked to lend the fleet to a master and refuse (hard; the mission *The Bench Refused*).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. Names: no new proper names; every name is the realm file's.

## 17. Asset needs

Focus badges paused. Decision icon: Raid the Gate's Landing. Event pictures: The Quay of Melted Shackles; Dead Hulls in the Strait.

## 18. Promotion

On the lead's approval the plan becomes Belonton's section of `docs/specs/05_focus_trees/regional/dark_lands.md` (and the tier table moves Belonton to tier B), and its mechanics go to a short mechanic spec beside the Dark Lands spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 14); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

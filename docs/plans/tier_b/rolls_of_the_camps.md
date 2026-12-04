# The Rolls of the Camps: a shared tree for Elzon's garrison realms (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/magical_lands.md` ("Elzon's garrison realms, which earn trees and which share") and the realm file `docs/world/realms/magical_lands.md` §6, in the form of `docs/plans/major_rework/brief.md` and the Pine Crowns' shared tree (`docs/plans/tier_b/pine_crowns.md`). It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- the owner's brief §7 (Elzon founded many orc and goblin realms that still exist) and the Canon Policy (he gave up the conquest after 3A 910 and died consumed in 3A 1260);
- answers 260 and 262 (the goblins' and hobgoblins' passed looks) and 283 (the orcs');
- answer 268 (Perloja and Geelon are realms on the owner's map; "Gerelon and Geelon are two realms");
- K128 (Rikskrit's ledge-lamps, the eastern forts since 4A 1263; Glitritik's glow-caps);
- the peoples' specs `goblins.md` and `orcs.md`, which own those peoples' systems;
- the shared warrens tree's warren luck (`docs/specs/05_focus_trees/shared/shared_warrens.md`), reused by name for the goblin branches.

**Distinct branches (the lead, 28 November 2026).** No two branches share a reward: Rikskrit's lamps are its luck, Glitritik's glow-caps its tunnels' reach, and every other branch pays in its own coin.

**The tree.** One shared tree `zin_shared_rolls_of_the_camps`, with a trunk every garrison realm takes (the Roll) and a branch per realm behind `allow_branch` on `original_tag`. The three garrison realms large enough for their own trees (Zarghoroth, Brogmar, Burrikkrit) read this tree's Roll as their own mechanic. Ten realms take it:
- **Rikskrit** (`RIX`), **Skribik** (`SKB`) and **Glitritik** (`GLT`): goblins, from the shared warrens tree;
- **Glimrik** (`GLK`) and **Zikkrit** (`ZIK`): goblins, new realms of roster v2;
- **Ghrimdurg** (`GHR`) and **Skurmdurg** (`SKD`): orcs, new realms of roster v2;
- **Ghurgorak** (`GHU`): orcs, from the shared orc warbands tree;
- **Perloja** (goblins) and **Geelon** (orcs): realms of the owner's map (answer 268) with no roster v2 row yet.

**Roster gap (for the lead).** Perloja and Geelon have no row or tag in `docs/world/roster/roster_v2.json`. The realm file gives them one state each: Perloja cut from Skribik and Burrikkrit under Dragon Mountain's south flank, and Geelon cut from Brogmar at the Mushroom Forest's spore-edge. Their branches wait for zin-world to add the rows, as it did for Mp'E. The rest of the tree does not depend on them.

**MCP baseline:** a new tree. The realms' current focuses are generic trunks of the shared warrens, orc warbands and Magical Lands trees. `hoi4.focus_inspect` and `hoi4.focus_render` on those trees are to be taken by the builder before this tree is written.

---

## 1. What the tree is for

Elzon nearly conquered the Magical Lands by force. After 3A 910 he gave up the conquest and left his hosts where they stood, as siege-camps round the warded lands. In 3A 1260 he died, consumed, and his camps found themselves realms with nobody to report to. They share the Camp Speech, Orcish as the Order's camps spoke it. A realm's chief is still a *gera*, a camp council a *tithe*, and a soldier swears "on the roll", the Order's muster-roll, which some still read aloud. Every banner keeps a black canton, the corner of the Order's camp-standard none of them ever cut off.

The tree is about one question asked in thirteen camps: read the roll, or burn it. Reading keeps the Order's legitimacy and the hope of the Eastern March. Burning makes a realm its own, the first step of every orc or goblin realm the crowns may one day charter.

## 2. Lore basis

| Element | Status |
| --- | --- |
| Elzon's garrison realms; his leaving and death | owner (brief §7; Canon Policy) |
| The Camp Speech; the gera, the tithe; swearing on the roll; the black canton | chapter canon |
| The ledge-lamps, the eastern forts, the glow-caps | owner (K128) |
| Perloja and Geelon as realms | owner (answer 268) |
| The Roll as a mechanic, the Calling of the Roll, every branch hook and number | **proposed** (realm file) |

## 3. The shared mechanic: the Roll (proposed)

### 3.1 The roll's legitimacy

Each garrison realm keeps its own muster-roll from the Order's day, and its rulers rule by reading it. The roll's size is the realm's legitimacy (`zin_roll_legitimacy`, 0 to 100, start 50). Each Deepwinter the gera reads it (*Read the Roll*, an event):
- a full reading: legitimacy +10, war support +5% for the year;
- a short reading (after losses, a lost war or a split tithe): legitimacy −10, and neighbours see the realm as weak.
Below 20 the tithe may unseat the gera (a succession event).

### 3.2 A roll read by another

A gera who reads another realm's roll in his own muster-yard (by conquest, vassalage or sworn oath, *Swear on Another's Roll*) makes that realm his subject. Its legitimacy then counts toward his. Two other realms' rolls read in one yard let the reader raise the Order's Eastern March (a formable, held by Zarghoroth's tree and open to any reader).

### 3.3 The roll burned

*Burn the Roll* is one-way. The Order's claim ends, legitimacy is replaced by stability (+10%), and the realm stands as its own, open to a charter from a crown at opinion 25 or more (trade and recognition). A burned roll can never be read again, and its realm can no longer join the Eastern March.

### 3.4 The Calling of the Roll (Fifth Age, 4A 1778 to 1790)

One gera calls the rolls (Zarghoroth by default, or the gera with the highest legitimacy). Every garrison realm with an unburned roll gets the event:
- answer: its roll read in the caller's yard;
- refuse: its legitimacy −15, and a cause for the caller;
- burn: 3.3 at once.

## 4. The trunk

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_roll_read | The Roll Read | — | 35 | Opens *The Roll* (3.1) and *Read the Roll*. | mechanic |
| the_black_canton | The Black Canton | the_roll_read | 35 | The Order's corner kept on the banner: legitimacy +5; the garrison realms' opinion of each other +10. | identity |
| the_gera_and_the_tithe | The Gera and the Tithe | the_roll_read | 35 | The camp council seated: an advisor slot; the tithe's vote shields the gera from one unseating. | politics |
| swear_on_another_roll | Swear on Another's Roll | the_black_canton | 35 | Opens *Swear on Another's Roll* (3.2), both ways: to read a weaker realm's roll, or to have one's own read by a stronger gera. | diplomacy, unlock |
| burn_the_roll | Burn the Roll | the_gera_and_the_tithe | 35 | Opens *Burn the Roll* (3.3). | identity, unlock |
| the_calling_answered | The Calling Answered | the_roll_read; allow_branch: `zin_pp_fifth_age` | 35 | The Calling of the Roll (3.4) shown; legitimacy +10 if the realm answers. | mechanic |

## 5. The branches

Each branch is behind `allow_branch` on its realm's `original_tag`, carrying that realm's hook from the realm file.

### Rikskrit (`RIX`): the Ledge-Lamps and the eastern forts

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_ledge_lamps | The Ledge-Lamps | the_roll_read | 35 | The warren is lucky while its lamps burn (the warren luck, `zin_shared_warrens_add_luck` +15); dark lamps (a raid, a wind, a dragon) bring a morale crisis; the rope-ways let its raiders cross crags (raid range). | mechanic |
| forts_on_the_gates_road | Forts on the Gates Road | the_ledge_lamps | 35 | The eastern forts' toll on the road (income); Kingson can buy, besiege or bribe them (an event at Kingson). | economy |
| the_plateaus_tolls | The Plateau's Tolls | forts_on_the_gates_road | 35 | Up the slope with Zarghoroth in 4A 1756 for the plateau's tolls (joins its war; a share of the spoils). | military |

### Skribik (`SKB`): the Hollow-Moot

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_hollow_moot | The Hollow-Moot | the_roll_read | 35 | Ruled by moot, with no king: each Burrikkrit claim pressed raises the moot's defiance; a moot that votes for the crown ends the realm as Burrikkrit's subject. | mechanic |
| a_charter_asked | A Charter Asked | the_hollow_moot; burn_the_roll | 35 | The warren most likely to burn its roll asks a charter: a crown's charter at opinion 15 (not 25). | diplomacy |

### Perloja: the Scale-Gleaners (waits for its roster row)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| scale_gleaners | Scale-Gleaners | the_roll_read | 35 | Shed scale sold to every side's smiths (an armour bonus for the buyer; income); taking scale from a living dragon brings fire on the warren (an event). | economy |

### Glitritik (`GLT`): Sappers Under the Wards

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| sappers_under_the_wards | Sappers Under the Wards | the_roll_read | 35 | Opens *Undermine the Wards* (a sabotage on an elven state: forts and the Sung Ground's protection lowered for a season; `zin_pp_goblins_dig_state`). The elves can flood or collapse the tunnels (the Magical Forest's *Flood the Tunnels*). | mechanic |
| glow_cap_lamps | Glow-Cap Lamps | sappers_under_the_wards | 35 | The glow-cap trade with the mycids lights the deep tunnels: the warren's depth under one bordering elven state +20 (`zin_pp_goblins_dig_state`), so the sappers reach further; if the trade fails the tunnels go dark (the sabotage closed and morale −10% until it resumes). | economy |

### Glimrik (`GLK`): Mukrom Traps and the Under-Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| mukrom_traps | Mukrom Traps | the_roll_read | 35 | Opens *Loose the Swarm* (a trapped mukrom swarm loosed in an enemy's stores: supply cost). | mechanic |
| under_roads_sold | Under-Roads Sold | mukrom_traps | 35 | Passage under the crest for a price (`zin_pp_goblins_hire_open`; access sold to an army). | economy |

### Zikkrit (`ZIK`): the Pass Tunnel

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_pass_tunnel | The Pass Tunnel | the_roll_read | 35 | The tunnel to the South Pass: raids on caravans (income, Herez's opinion −10); at CP 15 Volgan's envoys may buy it to let an army out behind Herez (an event: sell or refuse). | mechanic |

### Ghrimdurg (`GHR`): the Chain-Rank

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_chain_rank | The Chain-Rank | the_roll_read | 35 | Rank by chains held: its chiefs rise by captives taken (the orcs' raid gains standing, `zin_pp_orcs_add_standing`), which drives its raids. | mechanic |
| break_the_chains | Break the Chains | the_chain_rank; burn_the_roll | 70 | The one-way reform: the raids end and the old order with them; Herrodon's and the Lantern Chain's opinion +30; refugees return. | politics |

### Skurmdurg (`SKD`): the Root-Guard and the charcoal

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| charcoal_east | Charcoal East | the_roll_read | 35 | Its kilns are the north's only fuel trade: a trade deal with Vardorn (if it buys, `vardorn.md` 3.2) and the east. | economy |
| the_root_guard | The Root-Guard | charcoal_east | 35 | It still knows the Black Roots' anchors. In the Second Gathering (F19) it chooses to serve them again or warn the elves (a turning event for the whole north). | mechanic |
| wood_wardens | Wood-Wardens | charcoal_east; Vardorn's charter offered | 35 | Accept Vardorn's charter (`vardorn.md`, *Charter the Wood-Wardens*): the kilns kept, planting for Vardorn, the raids ended. | diplomacy |

### Geelon: Moss Masks (waits for its roster row)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| moss_masks | Moss Masks | the_roll_read | 35 | No spore attrition: the one orc realm that can fight at the Mushroom Forest's edge; its warriors hired out (`zin_pp_orcs` raid hire). | mechanic |
| the_lost_brood | The Lost Brood | moss_masks | 35 | Brogmar's claim to take it back answered: a guarantee from the Mushroom Forest's rings, or a return to Brogmar's roll. | diplomacy |

### Ghurgorak (`GHU`): Galley Prizes and the Black Heights

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| galley_prizes | Galley Prizes | the_roll_read | 35 | Opens *Raid for Prizes* (sea raids on the Mushroom Seas and the Rift Sea); peace-money from the quay-towns (Lebsahia, Vaenrana) keeps them off. | mechanic |
| the_ransom_peace | The Ransom Peace | galley_prizes | 35 | Lengoli's ransoms return its captured captains: a standing peace for ransom (income; no raids on the payers). | diplomacy |
| the_black_heights_free | The Black Heights Free | the_ransom_peace; burn_the_roll | 105 | The roll burned and the shore treated with as a sea realm: unlocks the identity *The Black Heights Free*. | identity |

**Totals:** trunk 6. Branches: Rikskrit 3, Skribik 2, Perloja 1, Glitritik 2, Glimrik 2, Zikkrit 1, Ghrimdurg 2, Skurmdurg 3, Geelon 2, Ghurgorak 3, for 21 in all. **27 focuses**, of which each realm sees the trunk and its own branch (7 to 9). The plan proposes this size (answer 273).

## 6. Conflicts short of war

`magical_calling_of_roll` (the Calling answered or refused); the Gates road's tolls; Burrikkrit's crown claim on Skribik and Perloja; tunnels and floods with the elves; the glow-cap trade; mukrom traps; caravan raids on the South Pass; slave-raids answered by bounties; raids with Vardorn and smoke over Lunifaen; corsair raids, peace-money and ransom.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The goblins' system (`goblins.md`) | `zin_pp_goblins_add_brood`, `zin_pp_goblins_dig_state` (Glitritik), `zin_pp_goblins_hire_open` (Glimrik), `zin_pp_goblins_seep_open` |
| The warren luck (`shared_warrens.md`) | `zin_shared_warrens_add_luck` reused by name for Rikskrit's lamps; the variable `zin_warrens_luck` |
| The orcs' system (`orcs.md`) | `zin_pp_orcs_add_hunger`, `zin_pp_orcs_add_standing` (Ghrimdurg), `zin_pp_orcs_ring_open` |
| Zarghoroth's tree (`zarghoroth.md`) | the Roll's Eastern March and the Calling (Zarghoroth the likeliest caller) |
| Vardorn's tree (`vardorn.md`) | the charcoal, the charter and the Root-Guard |
| The Magical Forest plan | *Flood the Tunnels* against Glitritik; the forts of the Gates road |

### Flags other systems read

The tree's realms leave three shared trees, whose flags stay with the realms that keep them.
- **The shared warrens tree** (Rikskrit, Skribik and Glitritik had only its trunk, no branch). Its flags are read by its own decision category (`common/decisions/zin_kinds_a.txt`) and its ideas: `zin_shared_warrens_bands_open`, `zin_shared_warrens_baths_kept`, `zin_shared_warrens_baths_sold`, `zin_shared_warrens_coldor_oil`, `zin_shared_warrens_dark_roads`, `zin_shared_warrens_fair_road`, `zin_shared_warrens_galley_raids`, `zin_shared_warrens_guesthouse`, `zin_shared_warrens_jars_selling`, `zin_shared_warrens_lake_salt`, `zin_shared_warrens_lamp_reckoned`, `zin_shared_warrens_map_prices`, `zin_shared_warrens_maps_sold`, `zin_shared_warrens_maze_closed`, `zin_shared_warrens_maze_deep`, `zin_shared_warrens_night_raids`, `zin_shared_warrens_odds_counted`, `zin_shared_warrens_omens_blame`, `zin_shared_warrens_omens_open`, `zin_shared_warrens_pass_watchers`, `zin_shared_warrens_path_toll`, `zin_shared_warrens_raids_open`, `zin_shared_warrens_reader_seated`, `zin_shared_warrens_riders_home`, `zin_shared_warrens_saddles_open`, `zin_shared_warrens_sealed_jars`, `zin_shared_warrens_spring_fair`, `zin_shared_warrens_springs_open`, `zin_shared_warrens_tunnel_maps_open`.
- **The shared orc warbands tree** (Ghurgorak had its own branch there). Its branch flags `zin_shared_orc_warbands_luck_stones` and `zin_shared_orc_warbands_rift_tolls` are read by the warbands' decisions.
- **The shared Magical Lands tree** (where roster v2 puts Glimrik, Zikkrit, Ghrimdurg and Skurmdurg). Its trunk flag `zin_elves_wanderers_extra` is the elves'.

| Flags | Set by | Read by |
| --- | --- | --- |
| the shared warrens tree's flags (above) | no focus | its own decision category and ideas, for the goblin realms that keep that tree; Rikskrit carries the warren luck through `zin_shared_warrens_add_luck`, and none of the three goblin realms that leave loses a decision another realm needs |
| `zin_shared_orc_warbands_luck_stones`, `zin_shared_orc_warbands_rift_tolls` | no focus (dropped for Ghurgorak) | the warbands' *Raid the Slopes* and *Take Coin on the Road*: Ghurgorak's galley prizes (*Raid for Prizes*, *The Ransom Peace*) replace its road coin and slope raids |
| `zin_elves_wanderers_extra` | no focus | the elves' wanderer decisions: the garrison realms are not elves |

## 8. The Fifth Age (proposed)

- **The Calling of the Roll (4A 1778 to 1790):** 3.4, through *The Calling Answered*.
- **The Second Gathering (F19):** Skurmdurg's Root-Guard decides whether the dead anchors' places are told to the elves.
- **The charters:** with Kingson retaken and the elves softening, the burned rolls' realms (Skribik first) ask for charters.

## 9. AI

- **Historical:**
  - every roll read through the Fourth Age;
  - Rikskrit and Skribik up the plateau with Zarghoroth in 1756;
  - Zikkrit sells the tunnel to Volgan's envoys at CP 15;
  - Skurmdurg sells charcoal to Vardorn;
  - in the Fifth Age Skribik burns its roll and asks a charter, the others answer Zarghoroth's Calling, and Ghrimdurg breaks its chains only under pressure.
- **Factors:** legitimacy; hunger or brood; the caller's strength.
- **Scenarios:**
  - S1 historical start;
  - S2 a short reading (a lost war);
  - S3 a roll sworn to another gera;
  - S4 a roll burned and a charter sought;
  - S5 Fifth Age, the Calling.

## 10. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Read the Roll* | the_roll_read | Deepwinter | none | 3.1 | yearly | always |
| *Swear on Another's Roll* | swear_on_another_roll | a garrison realm neighbour | 25 PP | 3.2 | 365 d | to the strongest gera when weak |
| *Burn the Roll* | burn_the_roll | the roll unburned | 50 PP | 3.3 (one-way) | — | Skribik in the Fifth Age |
| the branches' decisions (*Undermine the Wards*, *Loose the Swarm*, *Raid for Prizes*) | their branches | as each | 25 PP | as each | 180 d | as each |

## 11. Layout intent

The trunk at columns 0 to 3. Each branch in its own column pair beside the trunk, only one visible per realm. About 6 columns by 5 rows as any one realm sees it; the K189 method.

## 12. Cut, merged and kept

New tree. The ten realms leave `zin_shared_warrens` (RIX, SKB, GLT), `zin_shared_orc_warbands` (GHU, its branch dropped) and `zin_shared_magical_lands` (GLK, ZIK, GHR, SKD, as roster v2 assigns them); their `original_tag` entries are removed there.

## 13. Achievement hooks

*The Last Roll*: burn the roll and win a charter (hard). *Lamps on Every Crag*: keep Rikskrit's lamps burning through a dragon's year (medium). *Chains Broken*: break Ghrimdurg's chains and keep its realm (hard).

## 14. Open questions for the owner (lead decisions, 28 November 2026)

The lead took the recommendation as a lead decision and asked zin-world for the two rows.

1. **Perloja and Geelon (for the lead).** They need roster v2 rows and tags. **Lead decision (recommended):** zin-world adds them from the realm file (answer 268), as it did for Mp'E: Perloja's one state under Dragon Mountain's south flank, cut from Skribik and Burrikkrit; Geelon's one state at the spore-edge, cut from Brogmar.

## 15. Asset needs

Focus badges paused. Decision icons: Read the Roll, Burn the Roll. Event pictures: The Roll Read in the Muster-Yard; The Roll Burned; The Black Canton (goblins as answers 260 and 262, orcs as answer 283).

## 16. Promotion

On the lead's approval the plan becomes `docs/specs/05_focus_trees/shared/shared_rolls_of_the_camps.md` and the Roll's mechanic spec. The Fifth Age parts stay proposed until the owner approves their batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

# Zarghoroth: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/magical_lands.md` (Zarghoroth, earned: proposed for tier B) and the realm file `docs/world/realms/magical_lands.md` §6, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:**
- owner answers 273 to 275, 284, 286 and 287;
- answer 283 (orcs: heavy-hided, dark grey, small yellow eyes, wide mouths with jutting lower tusks, plainly not men);
- K128 (the Iron Clans came over the Wall Gates road in the Long Assault and dug in on the foothills); K214 (Gektor's trappers camp in the hills round Braghratz, a little north of Varner's house);
- the owner's brief §7 (Elzon founded many orc and goblin realms that still exist) and the Canon Policy for his death;
- the Roll, the garrison realms' shared system, defined in `rolls_of_the_camps.md` §3 (this batch);
- the orcs' people spec `orcs.md` (the Ring and the Hunger), which owns the orcs' system;
- the approved Magical Forest plan (Naelmora's silver kept from Zarghoroth) and the Middle Lands' Kingson tree (the plateau).

**Base material:** the realm file (Zarghoroth, Kingson, Rikskrit, Skribik, Naelmora, Kvitloch, Brogmar, Ghrimdurg, Gektor); the conflicts `magical_plateau`, `magical_mountain_silver`, `magical_white_loch_downs`, `magical_bled_springs`, `magical_calling_of_roll`, `magical_terms_of_hearthgate`; today Zarghoroth (`ZRG`) loads the shared orc warbands tree (`zin_shared_orc_warbands`) with no branch of its own.

**MCP baseline:** Zarghoroth's current focuses are the shared orc warbands tree's generic trunk. `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_orc_warbands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Zarghoroth on 1 Thaw 4A 1748** is the Iron Clans of Braghratz: orcs, 8 states in the Wall's eastern foothills and the hills of the land's heart, about 160,000, free. Gera Krumdak of the Iron Clans' roll leads them. In the Long Assault the Iron Clans came over the Wall Gates road. The elves let the vanguard through the eastern forts and shut them behind it, and it dug in on the foothills, where it still is. Braghratz is an iron hold on a foothill river, with forges and a muster-yard where the Order's roll has been read aloud for fifteen centuries. Gektor the sorcerer's trappers camp in the hills round it.

- History: in the winter of 4A 1756 Zarghoroth takes Kingson's plateau with two warrens behind it. In the Fifth Age the Reopened Wall drives it back down the slope or leaves it a realm Aenor must treat with (F11's other road); then come the Terms of Hearthgate. In the 1780s it is the likeliest gera to call the roll.

**The first real choice:** Gektor's leave: sell the sorcerer a camp in the hills (coin, bled stones for the shamans, the Lantern Chain's enmity), or drive him out (the Chain's favour and his enmity).

## 2. Lore basis

| Element | Status |
| --- | --- |
| Elzon's garrison realms; the Camp Speech; the black canton | owner (brief §7); chapter canon |
| The Iron Clans over the Wall Gates road | owner (K128) |
| Gektor's camp in the hills round Braghratz | owner (K214; owner notes) |
| The orcs' look | owner (answer 283) |
| The winter of 4A 1756 on the plateau | chapter canon |
| The Muster-Yard, Gektor's Neighbour, the Roll as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Muster-Yard (proposed; the Roll is shared)

Each Deepwinter the roll is read aloud in Braghratz's muster-yard (an event). The reading's length is the realm's legitimacy under the Roll (`rolls_of_the_camps.md` §3.1):
- a full reading (every clan present): war support +10% for the year and the Roll's legitimacy up;
- a short reading (clans absent after losses or a lost war): the realm shown weak (neighbours' AI weights to attack it rise).
The yard is also where other realms' rolls are read if the Order's Eastern March is raised (3.3).

### 3.2 Gektor's Neighbour (proposed)

The sorcerer's camp lies in the hills round Braghratz.
- **Sell him leave:** a yearly payment in coin and bled stones for the shamans (a research bonus to the shamans' craft). The Lantern Chain's opinion of Zarghoroth falls, and `magical_bled_springs` grows.
- **Drive him out:** the Lantern Chain's favour (opinion +20). Gektor's enmity: his trappers raid the hills (an event chain).

### 3.3 The Calling and the Burning (the Roll's two ends, proposed)

- **The Order's Eastern March:** a gera who reads two other realms' rolls in his own muster-yard, by conquest, vassalage or sworn oath, may raise Elzon's old province of the occupied east (a formable).
- **The Burnt Roll:** burning the roll ends the Order's claim on the realm, and the realm stands as its own. It is the first step of every orc or goblin realm the crowns may one day charter.

The two exclude each other.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Muster-Yard (block M) | The roll read in Braghratz | Gektor's leave sold, or Gektor driven out | The Roll's legitimacy |
| R2 The Plateau Taken (block K) | The winter of 4A 1756 | — | Zarghoroth of the Plateau |
| R3 The Calling of the Roll (block R) | Three rolls in one muster-yard | the Eastern March or the Burnt Roll | The Order's Eastern March |
| R4 The Burnt Roll (block B) | A realm of its own | the Eastern March or the Burnt Roll | The chartered iron realm |
| R5 The Silver Roads (block S) | Naelmora's upper Elwen forges | — | An iron realm that holds silver |
| R6 The Reopened Wall (block F, Fifth Age) | F11, the Terms of Hearthgate, the Calling of 1778 | — | The plateau kept by treaty |

## 5. Every way the Iron Clans grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| War or terms | Kingson's plateau (war goal in the winter of 4A 1756; or terms) | *The Winter of 1756* |
| Oath on the roll | Rikskrit and Skribik (their rolls read in Braghratz: subjects) | *Oath on the Roll* |
| Treaty or the downs | Kvitloch's lost state (a treaty, or a claim on the White Loch downs) | *The White Loch Downs* |
| Raids, then a forge | Naelmora's silver (raids on the upper Elwen, then a forge state) | blocks S |
| Roll-readers | Brogmar and Ghrimdurg (their rolls read: subjects or allies) | *Rolls of the South and North* |
| Settlement | the iron clans settled on the eastern slope (`zin_pp_settle_wild`) | *Clans on the Eastern Slope* |
| Formable | Zarghoroth of the Plateau; the Order's Eastern March; the chartered iron realm | sections 10 |

## 6. Conflicts short of war

`magical_plateau` (raids on the plateau road); `magical_mountain_silver` (the silver roads); `magical_white_loch_downs`; `magical_bled_springs` (Gektor's leave); `magical_calling_of_roll`; `magical_terms_of_hearthgate`.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Roll (`rolls_of_the_camps.md` §3) | the Muster-Yard's readings; *Oath on the Roll*; the Calling and the Burning |
| The orcs' system (`orcs.md`) | `zin_pp_orcs_add_hunger`, `zin_pp_orcs_add_standing`, `zin_pp_orcs_ring_open` (the ring with the orcs it borders), `zin_pp_orcs_tribute_open` |
| Kingson's tree | the plateau's war and terms; the Reopened Wall (F11) |
| The Magical Forest plan | Naelmora's silver kept from Zarghoroth is the Forest's answer to block S |
| The Lantern Chain | Gektor's leave |

### Flags other systems read

Zarghoroth leaves the shared orc warbands tree (its `original_tag = ZRG` entry is removed there). That tree sets twelve flags that its own decision category reads (`common/decisions/zin_kinds_a.txt`, the warbands' decisions):

- the warbands' moot: `zin_shared_orc_warbands_moot_open`, `zin_shared_orc_warbands_moot_hall`, `zin_shared_orc_warbands_moot_votes`;
- the raids: `zin_shared_orc_warbands_raid_open`, `zin_shared_orc_warbands_far_targets`;
- hiring out: `zin_shared_orc_warbands_hire_open`, `zin_shared_orc_warbands_coin_taken`, `zin_shared_orc_warbands_no_coin`;
- the pits and the ogre-friends: `zin_shared_orc_warbands_pits_open`, `zin_shared_orc_warbands_gulmogh`;
- Ghurgorak's branch only: `zin_shared_orc_warbands_luck_stones`, `zin_shared_orc_warbands_rift_tolls`.

They stay with the realms that keep that tree. Zarghoroth sets none of them.

| Flags | Set by | Read by |
| --- | --- | --- |
| the warbands' moot, raid, hire and pit flags (above) | no focus | the warbands' decision category: Zarghoroth leaves it, and its raids, ring and tribute go through the orcs' own system (`orcs.md`) and the Roll instead, so no warbands decision is lost to a realm that still needs it |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Reopened Wall (F11):** the plateau lost (driven back down the slope) or kept (a realm Aenor must treat with).
- **The Terms of Hearthgate:** a treaty with the crowns that keeps the plateau.
- **The Calling of the Roll (4A 1778 to 1790):** Zarghoroth, the likeliest gera, calls the rolls; every garrison realm answers, refuses or burns its own.

## 9. AI

- **Historical:**
  - the roll read in full;
  - Gektor's leave sold;
  - the plateau taken in the winter of 1756 with Rikskrit and Skribik;
  - the silver raided;
  - in the Fifth Age the plateau kept by the Terms, then the rolls called in the 1780s.
- **Factors:** the Roll's legitimacy; the hunger; Kingson's strength; the Reopened Wall.
- **Scenarios:**
  - S1 historical start;
  - S2 Gektor's leave, both ways;
  - S3 the winter of 1756;
  - S4 three rolls in one yard (the Eastern March);
  - S5 Fifth Age, the Reopened Wall with and without the Terms.

## 10. The tree, focus by focus

### M. The Muster-Yard

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_muster_yard | The Muster-Yard | — | 35 | Opens *The Muster-Yard* (3.1); the Roll's legitimacy +5. | mechanic |
| forges_of_braghratz | The Forges of Braghratz | the_muster_yard | 35 | The Iron Clans' forges: two military factories; an infantry equipment bonus. | economy |
| gektors_camp | Gektor's Camp | the_muster_yard | 14 | Opens the dividing choice. | event |
| sell_gektor_leave | Sell Gektor Leave | gektors_camp; excl drive_gektor_out | 35 | Historical. Opens *Gektor's Neighbour* (3.2) on the selling side. | economy |
| drive_gektor_out | Drive Gektor Out | gektors_camp; excl sell_gektor_leave | 35 | The Lantern Chain's favour; Gektor's enmity (3.2). | diplomacy |

### K. The Plateau Taken

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_plateau_road | The Plateau Road | the_muster_yard | 35 | Raids on the plateau road (the orcs' raid against Kingson's states). | military |
| the_winter_of_1756 | The Winter of 1756 | the_plateau_road; date 1756 | 70 | A war goal on Kingson's plateau; Rikskrit and Skribik called behind it. | military, map |
| zarghoroth_of_the_plateau | Zarghoroth of the Plateau | the_winter_of_1756; the plateau held | 105 | Unlocks the formable *Zarghoroth of the Plateau* (the first orc realm the crowns must treat with). | identity |

### R. The Calling of the Roll

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| oath_on_the_roll | Oath on the Roll | the_muster_yard | 35 | Rikskrit's and Skribik's rolls read in Braghratz by sworn oath (subjects, if they agree). | diplomacy |
| rolls_of_the_south_and_north | Rolls of the South and North | oath_on_the_roll | 35 | Brogmar's and Ghrimdurg's rolls sought (alliance, or vassalage after a war). | diplomacy |
| the_eastern_march | The Order's Eastern March | rolls_of_the_south_and_north; excl burn_the_roll; two rolls read in Braghratz | 105 | Unlocks the formable *The Order's Eastern March*. | identity |

### B. The Burnt Roll

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| burn_the_roll | Burn the Roll | the_muster_yard; excl the_eastern_march | 35 | The Order's claim ended: the realm its own; the Roll's legitimacy replaced by stability +10%. | identity |
| a_charter_from_the_crowns | A Charter from the Crowns | burn_the_roll | 105 | Unlocks the chartered iron realm (a charter from a crown at opinion 25+: trade and recognition). | identity, diplomacy |

### S. The Silver Roads

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| raids_on_the_elwen | Raids on the Upper Elwen | forges_of_braghratz | 35 | Raids on Naelmora's silver (the orcs' raid; silver as a resource). | military |
| a_forge_on_the_elwen | A Forge on the Elwen | raids_on_the_elwen | 70 | A claim on one of Naelmora's silver states, for a forge. | map |
| the_white_loch_downs | The White Loch Downs | forges_of_braghratz | 35 | Kvitloch's lost state: a treaty offer, or a claim on the downs. | map, diplomacy |
| clans_on_the_eastern_slope | Clans on the Eastern Slope | the_white_loch_downs | 70 | The iron clans settle the eastern slope (`zin_pp_settle_wild` on a wild state). | map |

### F. The Reopened Wall (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_reopened_wall | The Reopened Wall | — | 14 | F11: the plateau lost or kept, shown. | event |
| the_terms_of_hearthgate | The Terms of Hearthgate | the_reopened_wall; the plateau held | 70 | A treaty with the crowns: the plateau kept; Aenor's successor's opinion +20. | diplomacy |
| the_calling_of_the_roll | The Calling of the Roll | the_reopened_wall; date 1778 | 70 | Zarghoroth calls the rolls: every garrison realm answers (the Roll's Calling, `rolls_of_the_camps.md` §8). | mechanic |

**Total:** 5 (M) + 3 (K) + 3 (R) + 2 (B) + 4 (S) + 3 (F) = **20** focuses. A new tree; the warbands' generic trunk goes. The plan proposes 20 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Read the Roll* (the Deepwinter reading) | the_muster_yard | Deepwinter | none | 3.1 | yearly | always |
| *Gektor's Payment* | sell_gektor_leave | — | none | 3.2 (the yearly coin and stones) | 365 d | always on the selling side |

**Missions:** *Three Rolls in One Yard* (have three realms' rolls read in Braghratz).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| M | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| K | 3 | 100% | 0 | 0 | Kingson's plateau | 0 | 1 formable | 0 |
| R | 3 | 100% | 0 | 0 | 0 | Rikskrit, Skribik | 1 formable | 0 |
| B | 2 | 100% | 0 | 0 | 0 | 0 | 1 identity | 0 |
| S | 4 | 100% | a silver state; the downs | 0 | 0 | 0 | 0 | 0 |
| F | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

M at columns 0 to 4, K at 5 to 7, R at 8 to 10, B at 11 to 12, S at 13 to 16; F in its own band. About 17 columns by 4 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Zarghoroth leaves `zin_shared_orc_warbands`; nothing of that tree is kept for it. The tag stays `ZRG`.

## 15. Achievement hooks

*Three Rolls in One Yard*: have three realms' rolls read in Braghratz (hard). *A Realm the Crowns Treat With*: hold the plateau through the Reopened Wall by treaty (hard). *The Last Roll*: burn the roll and win a charter (hard).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new.

## 17. Asset needs

Focus badges paused. Decision icon: Read the Roll. Event pictures: The Roll Read in Braghratz; Gektor's Camp in the Hills; The Winter on the Plateau (orcs as answer 283 sets them).

## 18. Promotion

On the lead's approval the plan becomes Zarghoroth's section of `docs/specs/05_focus_trees/regional/magical_lands.md`, and its mechanics go to a short mechanic spec beside the Roll's. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

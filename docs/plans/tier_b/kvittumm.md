# Kvittumm: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (for the builder lanes); its lore stays proposed. Written 28 November 2026 by the lore lane, from the seed `docs/plans/realm_tree_seeds/cold_lands.md` (Kvittumm, earned: proposed for tier B) and the realm file `docs/world/realms/cold_lands.md` §7, in the form of `docs/plans/major_rework/brief.md` sized for tier B. It is plan-only. By owner answer 286 the lead approves design plans against the owner's answers. Every new lore element is marked *proposed*.

**Rules applied:** owner answers 273 to 275, 284, 286 and 287; K119 and K133 (the household at the south edge, the man cut out of the glacier); answers 30, 57 and 94 (the name Yorn); answers 99 and 100 (Kaerila); answer 168 (the white dead are not Zol's); K64 (the ice gives back the Sunfields' halls); K68 (the moot oath of 2A 1312); the world-activity rule that Kvittumm is never in a declared regional war before CP 02, and the story limit that no text shows Einar before CP 02 (`docs/specs/03_gameplay/10_world_activity.md`); the Einar journey spec, which owns every stage event (`einar_journey.md`; `cold_lands.md` §5: the ice host's lean); the deep past spec (`deep_past.md` §3.6, the ice-walks); the peoples' spec `men.md` (the clans variant). K54: the court's invented characters are men.

**Base material:** the realm file (Kvittumm, Essenus, Etoses, Gaadon, Goerlon, Titanos); the conflict `cold_lands_herd_toll`; Kvittumm (`KVI`) has no tree of its own today and loads the shared Cold Lands tree (`zin_shared_cold_lands`).

**MCP baseline:** Kvittumm's current focuses are the shared Cold Lands tree's generic clan steps (70 focuses for eleven realms, no Kvittumm branch). `hoi4.focus_inspect` and `hoi4.focus_render` on `zin_shared_cold_lands` are to be taken by the builder before the new tree is written.

---

## 1. What the tree is for

**Kvittumm on 1 Thaw 4A 1748** is the reindeer clans of the far north-west ice: 8 states with Einar's Ice, about 14,000, free and neutral, seat Kaerila, the clans' winter moot-town. Moot-Chief Haldar of the Grinson clan leads them, chosen at the winter moot where every household's voice counts once. The forebears followed the herds into the ice country and learned from the reindeer how to live there; the moot of 2A 1312 made the clans one voice before the giants. They live in turf-roofed houses half sunk in the ground, one room round a hearth, the cow in the byre beyond a wall. In mild summers the ice gives back bronze ship-prows and timber halls, and the white dead come toward fires.

- History: at the end of a Long Light a herding household of the south edge finds a man inside the glacier, cuts him out, takes him into its family and names him Yorn; western travellers later take him south (CP 02). In the Fifth Age, when men in the south begin to call Einar a god (the Restored, 1766 to 1772), the household and the moot say plainly that he ate at their hearth and herded their cows.

**The first real choice:** the Winter Moot at Kaerila decides whether the herd speaks to the giants with one voice, or each clan bargains alone.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The household at the south edge; the man in the glacier; the name Yorn | owner (K119, K133; answers 30, 57, 94) |
| Kaerila the winter moot-town | owner (answers 99, 100) |
| The moot oath of 2A 1312 | owner (K68) |
| The ice gives back the Sunfields' finds; the white dead come toward fires | owner (K64; answer 168) |
| Never in a declared regional war before CP 02 | owner (world-activity spec) |
| Yorn's Hearth, the Winter Moot as a mechanic, the Moot of the Herds, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Winter Moot of Kaerila (proposed)

Each Deepwinter the clans meet at Kaerila (an event): they settle the herd roads and the giants' toll. One voice (the moot's word holds: the toll paid through Essenus at the agreed price, stability +5% for the year) or each clan alone (cheaper tolls for the strong clans, a toll quarrel with Titanos likely, stability −5%). The moot's choice of the year sets the herd's voice (0 to 3): each one-voice moot adds 1, each split one takes 1. At 3 the Moot of the Herds can be called.

### 3.2 The Household at the South Edge (proposed; the journey owns the events)

The tree adds nothing to the journey's own stage events (events 10 to 12); before CP 02 its text calls him only the man from the ice (D4) and never shows Einar. After the journey's *Nurse the stranger*, the household's hearth becomes a state modifier on the south-edge state (stability, a small manpower). After CP 26 a once-only event lets the household send word to the crowned king, and a reply comes back (the household's opinion of the crown, the realm's opinion of Aenor's successor).

### 3.3 What the Ice Gives Back (proposed; the deep past owns the finds)

Kvittumm's herders guide the ice-walks: the deep past's *Guides to the Old Halls* (`zin_deep_guides_ready`) and the *Ask the Reindeer Clans for Guides* answers (`zin_deep.254`/`.255`) stay as they are. The tree adds missions that recover a find without lighting a fire: a find recovered this way never draws the white dead (the walk's losses outcome blocked), at the price of a longer walk.

### 3.4 Yorn's Hearth (Fifth Age, proposed)

During the Restored (F12, 1766 to 1772), the household and the moot speak against the divinity: a decision *The Herders' Word* sends it south. Each realm that hears it (by opinion and distance) gains a counterweight to the Restored's faith (the herders' word as an opinion and a stability loss for the Restored's preachers there).

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| R1 The Winter Moot (block M) | Kaerila's moot and its voice | One voice or each clan alone | The herd's voice; the Moot of the Herds |
| R2 The Ice Gives Back (block I) | The glacier's finds as the clans' wealth and secret | — | Fireless walks; the finds kept or sold |
| R3 The Household (block H) | The south edge's hearth | — | The hearth; word to the crowned king |
| R4 Alone Under the Ice (block A) | Neither crown | — | Strangers turned away; the herd raids |
| R5 Yorn's Hearth (block F, Fifth Age) | The herders' word against the divinity | — | The Herders' Word; the moot in the Giving Ice |

## 5. Every way the herders grow

| Way | Where | Focus or decision |
| --- | --- | --- |
| By moot union | Essenus, Etoses and Gaadon (the herd realms join under Kaerila at the herd's voice 3) | *The Moot of the Herds* |
| By the herd roads | the roads' pasture states under the moot (claims, settled by the moot, not by war) | *The Herd Roads Kept* |
| The shore | the Seteno shore at Etoses (a harbour for the herd peoples) | *The Seteno Shore* |
| Settlement | the wild ice after the Giving Ice (`zin_pp_men_settle_open`) | *Herds on the Freed Ice* |
| Formable | the Moot of the Herds (Kvittumm, Essenus, Etoses, Gaadon) | *The Moot of the Herds* |

## 6. Conflicts short of war

`cold_lands_herd_toll` (never a declared regional war before CP 02); strangers turned away; herd raids; Vestmurt's and Tinton's ice trolls in the Long Dark (the troll lands' raids, `zin_shared_troll_lands_raided_in_the_dark`).

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The Einar journey (`einar_journey.md`; `cold_lands.md` §5) | the ice host's lean stays the journey's; the tree's block H opens on `zin_einar_awake` through `available` (as Coldor's branch, decision E4) and never shows Einar before CP 02 |
| The deep past (`deep_past.md` §3.6) | *Guides to the Old Halls* and *Send an Ice-Walk* unchanged; the fireless walk added |
| Titanos's toll (`titanos.md` 3.1) | the Winter Moot sets how the toll is paid |
| The peoples' spec (`men.md`, clans variant) | `zin_pp_men_add_fealty` (the moot's oath); `zin_pp_men_settle_open` (Herds on the Freed Ice) |
| The Long Ice (`zin_long_ice.txt`) | the Holds' Compact's share for Kvittumm (`zin_holds_sent_k`) unchanged |
| Realm life | the heir `zin_heir_kvittumm` unchanged |

### Flags other systems read

Kvittumm leaves the shared Cold Lands tree (its `original_tag = KVI` entry is removed there); three flags that tree sets are read elsewhere, and the new tree `zin_kvittumm` answers each for Kvittumm.

| Flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_cold_winter_stores` | `byre_and_hearth` | the Cold Lands winter (`common/decisions/zin_cold.txt`; `cold_lands.md` §3): the turf houses keep the herd through the Long Dark, so the winter falls on Kvittumm by half |
| `zin_einar_safe_harbour` | no focus | the journey's ports of call (stage 6): Kvittumm is no port of call; the household's own hearth is block H |
| `zin_lost_cause_member` | no focus | the Golden Cause's readers (Aenor's court, the Afrit decisions, the faction rules): the herders take neither crown's side |

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **Yorn's Hearth** (3.4) beside the Restored (F12, 1766 to 1772).
- **The Moot of the Herds in the Giving Ice:** the mild years free the wild ice and loosen the white dead; the herd realms come to Kaerila for a moot against both.

## 9. AI

- **Historical:** one voice at the moot; the toll paid through Essenus; the ice-walks guided; the household's hearth; neither crown; in the Fifth Age the Herders' Word spoken.
- **Factors:** the herd's voice; the white dead's walk; the toll's price.
- **Scenarios:** S1 historical start (no war declared before CP 02; Einar never shown before it); S2 a Deepwinter moot (one voice and split); S3 an ice-walk with and without the fireless missions; S4 after CP 26, the word to the king; S5 Fifth Age, the Restored.

## 10. The tree, focus by focus

### M. The Winter Moot

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_winter_moot_of_kaerila | The Winter Moot of Kaerila | — | 35 | Opens *The Winter Moot* (3.1); `zin_pp_men_add_fealty` (the moot oath renewed). | mechanic |
| one_voice_before_the_giants | One Voice Before the Giants | the_winter_moot_of_kaerila; excl each_clan_alone | 35 | Historical. The herd's voice +1; the toll's price through Essenus fixed for three years. | diplomacy |
| each_clan_alone | Each Clan Alone | the_winter_moot_of_kaerila; excl one_voice_before_the_giants | 35 | The strong clans' tolls halved; a toll quarrel with Titanos opened. | diplomacy |
| byre_and_hearth | Byre and Hearth | the_winter_moot_of_kaerila | 35 | Flag `zin_cold_winter_stores`; the turf houses' building slot. | economy |
| the_herd_roads_kept | The Herd Roads Kept | one_voice_before_the_giants or each_clan_alone | 35 | Claims on the herd roads' pasture states, settled by the moot. | map |
| the_moot_of_the_herds | The Moot of the Herds | the_herd_roads_kept; the herd's voice 3 | 105 | Unlocks the formable *The Moot of the Herds* (Essenus, Etoses and Gaadon join under Kaerila). | identity, map |

### I. The Ice Gives Back

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| what_the_ice_gives_back | What the Ice Gives Back | — | 35 | The herders' finding-songs: the ice category's research +10%; the deep past's *Guides to the Old Halls* cheaper. | research |
| walk_without_fire | Walk Without Fire | what_the_ice_gives_back | 35 | Opens the fireless-walk missions (3.3). | mechanic, unlock |
| the_clans_secret | The Clans' Secret | walk_without_fire | 35 | Finds kept by the clans, not sold: a find's research share for Kvittumm and none for the buyer; Goerlon's opinion −10. | research |

### H. The Household (available: `zin_einar_awake`; the text names him only as the man from the ice (D4), and Einar's name is never shown before CP 02)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_household_at_the_south_edge | The Household at the South Edge | the_winter_moot_of_kaerila | 35 | After the journey's *Nurse the stranger*: the hearth's state modifier on the south-edge state. | mechanic |
| word_to_the_crowned_king | Word to the Crowned King | the_household_at_the_south_edge; CP 26 resolved | 35 | The once-only word south and the reply (3.2). | diplomacy |

### A. Alone Under the Ice

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| strangers_turned_away | Strangers Turned Away | the_winter_moot_of_kaerila | 35 | Outsiders' ice-walks in Kvittumm's states need the moot's leave (a treaty or the walk's losses doubled). | mechanic |
| herd_raids | Herd Raids | strangers_turned_away; CP 02 resolved | 35 | Raids on a toll-refuser's herds (the raids system; never a declared war). | military |

### F. Yorn's Hearth (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| he_ate_at_our_hearth | He Ate at Our Hearth | — | 35 | Opens *The Herders' Word* (3.4) when the Restored begins. | mechanic, unlock |
| herds_on_the_freed_ice | Herds on the Freed Ice | — | 70 | The Giving Ice's freed states settled by the herds (`zin_pp_men_settle_open`; cores on two). | map |

**Total:** 6 (M) + 3 (I) + 2 (H) + 2 (A) + 2 (F) = **15** focuses (a new tree; the shared tree's generic steps go). The plan proposes 15 (answer 273).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *The Herders' Word* | he_ate_at_our_hearth | the Restored under way | 50 PP | 3.4 | 365 d | always |
| the deep past's decisions | as `deep_past.md` | | | | | |

**Missions:** *Without Fire* (recover a find without lighting a fire; 120 days; fails with the walk's losses). *Under the Same Roof* is the achievement below.

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| M | 6 | 100% | the herd roads | the moot union | 0 | 0 | 1 formable | 0 |
| I | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| H | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| A | 2 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| F | 2 | 100% | 0 | 2 freed states | 0 | 0 | 0 | 1 |

## 13. Layout intent

M at columns 0 to 4, I at 5 to 6, H at 7, A at 8 to 9; F in its own band. About 10 columns by 5 rows; the K189 method.

## 14. Cut, merged and kept

New tree. Kvittumm leaves `zin_shared_cold_lands`; nothing of the shared tree is kept for it. The ice host's hooks stay with the journey and Coldor's tree.

## 15. Achievement hooks

*Under the Same Roof* (after CP 02 has fired, so the realm has met him): take a stranger in through a winter and bring him south alive (hard). *One Voice at the Moot*: unite the four herd realms under Kaerila (hard). *What the Ice Gave*: recover three finds without waking the white dead (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. Essenus, Etoses and Gaadon have no tags yet; the roster pass that adds them gives the formable its members.

## 17. Asset needs

Focus badges paused. Decision icon: The Herders' Word. Event pictures: The Winter Moot at Kaerila; A Walk Without Fire; He Ate at Our Hearth (no picture shows the man before CP 02).

## 18. Promotion

On the lead's approval the plan becomes Kvittumm's section of `docs/specs/05_focus_trees/regional/cold_lands.md` and a short mechanic spec; the Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026); queued for the builder lanes the lead opens. Promotion to the specs above follows the build.

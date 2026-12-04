# Mora: the tier B tree rework (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 15, Stabilo's neighbours; for the builder lanes), with the lead's rule that the Fourth Age alone meets the size target; at the sizes of answers 315 to 317 and restructured as one whole under answer 316 (method: `docs/plans/tier_b/RESIZE.md`); its lore stays proposed. It is built from the seed `docs/plans/realm_tree_seeds/east_lands.md` (Mora) and the realm file `docs/world/realms/east_lands.md` §2 (Mora), in the form of `docs/plans/major_rework/brief.md`. It is plan-only. Every new lore element is marked *proposed*.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286, 287 and 315 to 317 (a middle realm with three mechanics of its own: 66 to 80 focuses, restructured, every focus real);
- K68 (the lake-folk stayed when the lake turned hot in the Breaking, lived on the steam-eels, and sing low so as not to wake the lake);
- K64 and K68 (the Year of Steam of 4A 1655, when the lake boiled at its south shore; Mora bought its freedom from Ostoroth with three harvests the next year);
- answer 26 (the War of the Seven Wells on the first day; Mora is outside it); answers 281 and 282;
- answer 299 (Melmeq's reed shore is men, not shell-folk);
- answer 297 (F07 the Lamp's Heirs approved); the approved Stabilo and Noris plans (the Lake Road's charter, the King's Debt) and the eastern kings spec (the kneeling at CP 17).

**Base material:** the realm file (Mora, Ostoroth, Melmeq, Esiorath, Saelia, Aiseth, Kersian, Hesilek of the Hesmar, Drak, Plutondo); the conflicts `east_breath_below` and the fear of Ostoroth; the current tree `common/national_focus/zin_regional_mora.txt` (tag `MOA`) and its section in `docs/specs/05_focus_trees/regional/east_lands.md`.

**MCP baseline:** `node tools/content/checks/focus_substance.mjs --tree zin_regional_mora`: 40 focuses in one route opening on *The Lake Republic*, 13% strict (29 generic). `hoi4.focus_inspect` and `hoi4.focus_render` are to be taken by the builder before the rewrite (the HOI4 MCP's tools did not load in this session).

---

## 1. What the tree is for

**Mora on 1 Thaw 4A 1748** is the lake-folk of the Hot Lake's south shore: men, singers, eel-fishers and reed-builders, 10 states and about 6 million, seat Gonnois. The Steam-Elder Ilvathis of the singers' house of Gonnois leads it. They stayed when the lake turned hot in the Breaking and lived on the steam-eels, and they sing low so as not to wake the lake; their quiet-lake law forbids loud work on the water. In 4A 1655 the lake boiled at the south shore for a season; Mora sang low for a year and bought its freedom from Ostoroth with three harvests the next. It is free and outside the war, and it fears Ostoroth.

- History: it keeps the Low Song through the wells war, and at CP 17 it kneels to the King of the East for fear of Ostoroth; after his death it carries the King's Debt. In the Fifth Age it is the first to know when the lake wakes, and the realm chooses to sing or to flee.

**The tree's three great choices:** keep the quiet-lake law or build the lake fleet it forbids; at CP 17, kneel for safety or refuse and face Ostoroth alone; in the Fifth Age, sing for the whole lake or leave the shore.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The steam-eels and the low song | owner (K68) |
| The Year of Steam of 4A 1655; freedom bought with three harvests | owner (K64, K68) |
| The kneeling at CP 17; the King's Debt | the eastern kings spec; realm file |
| The East's breath (a hidden measure the Low Song lowers) | proposed (`docs/plans/east_west_depth/plan.md` A2c, queued for the owner) |
| The Low Song, the Quiet-Lake Law, the Singers' House and the Lake's Due as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Low Song (proposed; Mora's part of the East's breath)

The East's breath, `global.zin_east_breath` (0 to 100, start 20, proposed in the east-west depth plan), rises with Drak's furnace, Plutondo's vent-ploughing, Ostoroth's Second Cut and any war fleet on the lake. Mora's singers lower it: *Sing the Litany Low* (political power; breath −10) and, at 60 or more, *The Long Song* (a year of song: breath −25, Mora's industry slowed for the year). Mora alone reads the breath exactly (its value shows in Mora's decisions; other realms see only "the lake is restless"). At 80 a Year of Steam may scald the shore (buildings lost in the lake states, a windfall of salt and eels after). Block L's focuses deepen the song: a choir in every lake town, a song that reaches the far shore, a warning that neighbours believe.

### 3.2 The Quiet-Lake Law (proposed)

No war fleet on the lake while the law holds: naval bases on Mora's lake states give fishing and trade only. Breaking it (block W) allows a war fleet and naval bases, raises the breath by 15 and costs the singers' house its seat for a generation.

### 3.3 The Singers' House (proposed)

The Steam-Elder is chosen by the singers' houses for the depth of his song. A song-standing counter, `zin_mora_song` (start 60), rises with every litany sung and every Year of Steam survived without a state lost, and falls when the law is broken or Mora kneels. Above 70 Mora's warnings of the lake are believed by its neighbours (their opinion of Mora +10 when it warns them); below 30 the singers' houses choose a new Elder (a leader change). Block H's choice decides how the Elder is chosen.

### 3.4 The Lake's Due (proposed; Fifth Age)

If Mora sings for the whole lake (block F), every lake realm is asked each year to pay for the song (*The Lake's Due*); a refuser's lake states take the next Year of Steam's damage double, a payer's half.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| O The Opening (block O) | The singers, the song and the shore | — | The realm's mechanics opened |
| L The Low Song (block L) | Keep the breath down for the whole lake | — | The lake's keeper |
| H The Singers' House (block H) | How the Elder is chosen | the deepest song, or the shore's vote | A sacred Elder, or a lake republic |
| O2 The Shadow of Ostoroth (block S) | Freedom bought, kept by friends | a protector from Kethria or from Noris | A guarantee; Hesilek off the grass |
| K Kneel or Stand (block K, CP 17) | The King of the East | kneel and carry, or refuse | The King's Debt carried, or Ostoroth faced alone |
| R The Singers' Shore (block R) | Melmeq's reeds and Esiorath's marks under one song-law | — | The Singers' Shore |
| T The Lake Road (block T) | The eels, the salt and the Lake Road's traffic | — | A trading shore |
| W The Lake Fleet (block W) | The war fleet the law forbids | keep the law, or break it | The lake's power |
| Q The Eel Guilds (block Q) | The fishers' guilds and the warm catch | — | The song paid for by the catch |
| P The Reed Houses (block P) | The reed-builders' villages and channels | — | A shore no army can hold |
| N The Neighbours of the Song (block N) | Kersian, Drak and Plutondo bound by treaty | — | The Lake Moot |
| B The Song in the Great War (block B, war only) | The shore at war | — | A truce on the water, or the steam unleashed |
| X The Lake's Memory (block X) | The oldest song | — | Mora's word at the heirship tribunal |
| F The Breath Below (block F, Fifth Age) | The lake wakes | sing or flee | The keeper of the lake, or a realm moved inland |

## 5. Every way the singers grow

| Way | Where | Line |
| --- | --- | --- |
| Oath and protection | Melmeq's reed shore, guarded in the crabs' moult year (a subject by oath) | R: *The Moult Guarded* to *The Reed Oath* |
| Purchase | Esiorath's marks bought (a state or a subject) | R: *Esiorath's Marks* |
| Friendship | Saelia's and Aiseth's coasts as friends of the lake | S: *Friends on the Rim* |
| Payment | Hesilek's riders paid to leave its grass | S: *Hesilek Paid* |
| Song | the lake realms pay for the Low Song (the Lake's Due) | F: *The Lake-Keepers* |
| Trade | the Lake Road's traffic through Mora (the charter's toll share) | T: *The Lake Road's Share* |
| Formable | the Singers' Shore | R: *The Singers' Shore* |

## 6. Conflicts short of war

`east_breath_below` (a Year of Steam; the litany sung or refused; digging protested before the Lake Road's cities); the fear of Ostoroth (envoys, a guarantee sought, three harvests remembered, Ostoroth's offer to buy back the freedom); the King's Debt after the King's death; Hesilek's riders on its grass; the furnace and the vent-ploughs protested to Drak and Plutondo.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The East's breath (A2c, proposed) | the Low Song; the Quiet-Lake Law; the Year of Steam |
| The eastern kings mechanic | the Lake Road (`zin_east_road_lake` runs through Mora); the lean; the kneeling at CP 17; the King's Debt (`zin_east_kings_debt`) |
| The Ostoroth plan (batch 15) | the Court of Three's omens; *Three Harvests Repaid*; the Second Cut raises the breath; *The Song Paid For* |
| The Drak plan (batch 15) | the furnace raises the breath; *The Furnace Protested* |
| The Hesmar plan (batch 15) | Hesilek's riders on Mora's grass |

### Flags other systems read

The old tree sets three flags that are read outside it; the tree id becomes `zin_mora` and each flag keeps its key.

| Flag | Set by | Read by |
| --- | --- | --- |
| `zin_east_pledged` | `faith_in_the_deliverers_friends` (Faith in the Deliverer's Friends), the kneeling at CP 17 (historical) | `common/scripted_effects/zin_east.txt` (the kneeling and the King's Debt), `common/scripted_triggers/zin_afrit.txt`, Noris's and Stabilo's trees |
| `zin_east_route_resist` | `our_court_kneels_to_no_god` (Our Court Kneels to No God), the refusal | `common/scripted_effects/zin_east.txt` |
| `zin_east_court_audit` | `ledgers_of_the_temples` (The Temples' Ledgers) | `events/zin_east.txt` |

**Focus ids read elsewhere.** `common/achievements/zin_achievements.txt` (`zin_ach_the_richest_lake`) reads `zin_regional_mora_the_richest_lake_in_the_east` and `zin_regional_mora_keep_our_own_counsel`; the rework reads `zin_mora_the_singers_shore` and `zin_mora_the_lake_keepers`, and the achievements' redesign (answer 287) renames it *The Song Holds*. `common/bookmarks/world.txt` lists three old focuses for Mora's start card; it lists `zin_mora_the_singers_house`, `zin_mora_the_low_song` and `zin_mora_three_harvests_remembered`.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Breath Below:** Mora knows first when the lake wakes and chooses to sing (the keeper of the lake) or flee (the shore emptied, the seat moved inland).
- **The Lamp's Heirs (F07, approved):** after the King's death Mora carries his debt, and Ostoroth's buying of pieces reaches its shore.

## 9. AI

- **Historical:**
  - the opening in 1748; the litany sung whenever the breath passes 50; the law kept;
  - the Elder chosen by the deepest song; a guarantee asked of Kethria;
  - the kneeling at CP 17; the King's Debt carried with a song;
  - in the Fifth Age, sing for the lake.
- **Never on the historical course:** the lake fleet; the shore's vote; the shore left.
- **Factors:** the breath; the song-standing; Ostoroth's opinion and the Court of Three's balance; the King's lean.
- **Scenarios:**
  - S1 historical start (breath 20);
  - S2 Drak's furnace and the Second Cut together (breath above 60);
  - S3 CP 17, both sides;
  - S4 the law broken (the lake fleet);
  - S5 Fifth Age, a Year of Steam, sing against flee.

## 10. The tree, focus by focus

### O. The Opening

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_singers_house | The Singers' House | — | 35 | Opens the song-standing (3.3). | politics |
| the_low_song | The Low Song | the_singers_house | 35 | Opens *The Low Song* (3.1): *Sing the Litany Low* and *The Long Song*; Mora reads the breath. | mechanic |
| the_quiet_lake_law | The Quiet-Lake Law | the_low_song | 35 | The law written down (3.2): fishing naval bases at Gonnois (trade and food, no war fleet). | identity |
| the_steam_eels | The Steam-Eels | the_singers_house | 35 | The smoking-houses of the south shore: a Year of Steam's famine averted (no population loss in the lake states). | economy |
| the_year_of_steam_remembered | The Year of Steam Remembered | the_low_song | 35 | The chronicle of 4A 1655 kept: the first Year of Steam each game warned a season early. | mechanic |

### L. The Low Song

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| a_choir_in_every_town | A Choir in Every Town | the_low_song | 35 | Choirs in every lake town: *Sing the Litany Low* lowers the breath by 15, not 10. | mechanic |
| the_song_to_the_far_shore | The Song to the Far Shore | a_choir_in_every_town | 35 | The litany sung from boats across the lake: the breath raised by Ostoroth's digging rises half as fast. | mechanic |
| the_singers_warning | The Singers' Warning | the_song_to_the_far_shore | 35 | Opens *Warn the Lake*: a warning to every lake realm before a waking (believed above song-standing 70: their opinion +10, their buildings spared a level). | diplomacy |
| the_furnace_protested | The Furnace Protested | the_singers_warning | 35 | A protest to Drak and Plutondo before the Lake Road's cities: their digging decisions cost them political power while Mora's song-standing is above 60. | diplomacy |
| the_long_song_kept | The Long Song Kept | the_furnace_protested | 70 | *The Long Song* costs no industry; it can be sung every two years. | mechanic |
| the_quiet_lake_kept | The Quiet Lake Kept | the_quiet_lake_law; excl the_lake_fleet | 35 | Historical. The law sworn again: song-standing +10; a civilian factory at Gonnois from the eel trade. | identity |
| the_song_holds | The Song Holds | the_long_song_kept | 70 | The song at its height: the breath cannot pass 80 while song-standing is above 70 (no Year of Steam from the Hot Lake). | mechanic |

### H. The Singers' House

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_deepest_song | The Deepest Song | the_singers_house; excl the_shores_vote | 35 | Historical. The Elder chosen for the depth of his song: song-standing +15; the Elder's death is a contest of song (an event), never a pretender's rising. | politics |
| the_shores_vote | The Shore's Vote | the_singers_house; excl the_deepest_song | 35 | The Elder chosen by the shore's houses and boat-holders: political power gain; the lake republic's identity; song-standing −10. | politics |
| the_elders_robe | The Elder's Robe | the_deepest_song | 35 | The Steam-Elder's office made sacred: stability +5%; no foreign envoy may stand in the singers' house (spies there fail). | identity |
| the_lake_republic | The Lake Republic | the_shores_vote | 70 | The identity *The Lake Republic*: a council of the shore's houses; trade law and opinion with every merchant realm +10. | identity |
| ledgers_of_the_temples | The Temples' Ledgers | hesilek_paid | 35 | Flag `zin_east_court_audit`; the Faith's houses audited: political power; the lean toward refusal. | politics |

### S. The Shadow of Ostoroth

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| three_harvests_remembered | Three Harvests Remembered | the_singers_house | 35 | The record of 4A 1656 kept at Gonnois: Ostoroth's claim on Mora answered (its claims on Mora cost it twice the political power). | diplomacy |
| a_shield_from_porrenva | A Shield from Porrenva | three_harvests_remembered; excl a_shield_from_ushqaar | 35 | Historical. A guarantee asked of Kethria (event): Kethria guarantees Mora; Ostoroth's opinion −10. | diplomacy |
| a_shield_from_ushqaar | A Shield from Ushqaar | three_harvests_remembered; excl a_shield_from_porrenva | 35 | A guarantee asked of Noris (event): Noris guarantees Mora; the Lake Road's charter leans to Noris. | diplomacy |
| hesilek_paid | Hesilek Paid | three_harvests_remembered | 35 | Hesilek's riders paid to leave Mora's grass: their raids end; Ostoroth's opinion −10 (its paid clan bought twice). | diplomacy |
| friends_on_the_rim | Friends on the Rim | three_harvests_remembered | 35 | Saelia and Aiseth as friends of the lake: trade pacts; a defensive pact offered against Ostoroth. | diplomacy |
| the_freedom_unsold | The Freedom Unsold | friends_on_the_rim | 35 | Ostoroth's offer to buy back the freedom refused for good (event, when *Three Harvests Repaid* is offered): song-standing +10; Ostoroth's rivalry with Mora a cold standoff. | diplomacy |

### K. Kneel or Stand (CP 17)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| faith_in_the_deliverers_friends | Faith in the Deliverer's Friends | the_singers_house; available: `zin_afrit_king_of_east`; excl our_court_kneels_to_no_god | 14 | Historical. Flag `zin_east_pledged`; Mora kneels for fear of Ostoroth (a subject of the Kingdom of Light; song-standing −15). | diplomacy |
| the_kings_shield | The King's Shield | faith_in_the_deliverers_friends | 35 | The kneeling's price: Ostoroth may not declare war on Mora while the King lives; temple loans at half cost. | diplomacy |
| our_court_kneels_to_no_god | Our Court Kneels to No God | the_singers_house; available: `zin_afrit_king_of_east`; excl faith_in_the_deliverers_friends | 14 | Flag `zin_east_route_resist`; Mora alone against Ostoroth (Ostoroth's claim on Mora opens unless a guarantee stands). | diplomacy |
| the_song_alone | The Song Alone | our_court_kneels_to_no_god | 35 | Refusal sung as a vow: song-standing +20; forts on the shore road to Nethisar. | military |
| carry_the_kings_debt | Carry the King's Debt | the_kings_shield; available: `zin_afrit_dead` | 35 | The debt carried with a song: the King's Debt shortened by half for Mora; song-standing +10. | economy |

### R. The Singers' Shore

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_moult_guarded | The Moult Guarded | the_low_song | 35 | Mora's boats guard Melmeq's reed shore in the crabs' moult year (an event): Melmeq's opinion +30. | diplomacy |
| the_reed_oath | The Reed Oath | the_moult_guarded | 35 | Melmeq a subject by oath. | diplomacy |
| esiorath_marks | Esiorath's Marks | the_reed_oath | 35 | Esiorath's marks bought (a state by purchase, or Esiorath a subject). | map |
| one_song_law | One Song-Law | esiorath_marks | 35 | The quiet-lake law sworn on the whole south shore: the bound realms' lake states lower the breath with Mora's litany. | mechanic |
| the_singers_shore | The Singers' Shore | one_song_law; Melmeq bound | 105 | Unlocks the formable *The Singers' Shore* (one song-law on the south shore). | identity |

### T. The Lake Road

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lake_roads_share | The Lake Road's Share | the_steam_eels | 35 | Mora's share of the Lake Road's traffic (`zin_east_road_lake`): income by the road's holder; the road's holder's opinion +10. | economy |
| eel_for_the_caravans | Eel for the Caravans | the_lake_roads_share | 35 | Smoked eel sold to the caravans: the road's caravans' supply; a trade good of the Lake Road. | economy |
| salt_by_the_reeds | Salt by the Reeds | eel_for_the_caravans | 35 | A salt pact with Aiseth's guilds: Mora's consumer goods −5%; Aiseth's opinion +15. | economy |
| the_reed_builders | The Reed-Builders | the_lake_roads_share | 35 | Reed-built quays and floating houses: infrastructure on the lake states that a Year of Steam cannot destroy. | economy |

### W. The Lake Fleet

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_lake_fleet | The Lake Fleet | the_quiet_lake_law; excl the_quiet_lake_kept | 70 | The law broken (3.2): a dockyard and naval bases at Gonnois; the breath +15; song-standing −30; the singers' house loses its seat for a generation (a war-elder rules). Never taken by the historical AI. | military |
| the_war_elder | The War-Elder | the_lake_fleet | 35 | A war-elder in the singers' place: army and navy experience; the lean and the King's offers decided by the war-elder (a policy choice event). | politics |
| masters_of_the_lake | Masters of the Lake | the_war_elder | 70 | The lake's power: naval dominance on the Hot Lake (Ostoroth's and Melmeq's boats pay Mora's toll); a claim on Ostoroth's south-shore states. | map |
| steam_shallow_galleys | Steam-Shallow Galleys | the_war_elder | 35 | Galleys built low for the steam shallows, where no keel can go: naval attack and speed in the Hot Lake's sea zones; Melmeq's flat-boat channels open to Mora's fleet. | military |

### Q. The Eel Fishers' Guilds

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_eel_guilds | The Eel Guilds | the_steam_eels | 35 | The fishers' guilds chartered: a guild council beside the singers; the eel catch counted (a monthly trade income by the lake's warmth). | economy |
| the_warm_catch | The Warm Catch | the_eel_guilds | 35 | Fishing grounds by the lake's breath: a warmer lake (breath 40 to 70) gives more eel, a cold year less; an income tied to the song's balance. | mechanic |
| the_eel_famine_stores | The Eel-Famine Stores | the_warm_catch | 35 | Smoked stores for a Year of Steam: the realm's population cannot fall in one. | economy |
| the_guilds_and_the_song | The Guilds and the Song | the_eel_famine_stores | 35 | The guilds pay for the litany: *Sing the Litany Low* costs no political power while the guild council stands. | mechanic |

### P. The Reed Houses (Mora's own people)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_reed_houses | The Reed Houses | the_singers_house | 35 | The reed-builders' houses as a third voice in the shore (a court seat): a policy event in each war (build, hide or fight). | politics |
| the_floating_villages | The Floating Villages | the_reed_houses | 35 | Villages on reed rafts: a lake state's population moves onto the water when an army takes it (occupation resistance +). | military |
| the_reed_maze | The Reed Maze | the_floating_villages | 35 | The south shore's reed channels kept secret: an enemy in Mora's lake states suffers attrition and moves slowly. | military |
| the_reed_paths_shared | The Reed Paths Shared | the_reed_maze | 35 | The reed paths shown to a friend (Melmeq or a guarantor): its armies move freely on Mora's shore; its opinion +20. | diplomacy |

### N. The Neighbours of the Song

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| kersians_jar | Kersian's Jar | friends_on_the_rim | 35 | The Aenoran exiles of Kersian welcomed at Gonnois: their Vale water and their manners; Kersian's opinion +25; research toward the wards category. | diplomacy |
| the_drak_letter | The Letter to Castronuro | the_furnace_protested | 35 | A letter to Drak's forge-houses: the furnace's digging limited by a treaty (Drak's *Dig the Furnace Deeper* costs it Mora's friendship). | diplomacy |
| plutondos_vents | Plutondo's Vents | the_drak_letter | 35 | The same treaty asked of Plutondo's vent-ploughs (event): accepted, the breath falls each year by 3. | diplomacy |
| the_lake_moot | The Lake Moot | the_drak_letter | 70 | A moot of the lake realms at Gonnois once a decade (event): the breath's treaty renewed or broken; Mora's song-standing +10 each moot held. | diplomacy |

### B. The Song in the Great War (war only)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_shore_militia | The Shore Militia | — ; available: at war | 21 | The boat-holders armed: two divisions of shore militia; war support +5%. | military |
| the_singers_at_war | The Singers at War | the_shore_militia | 35 | The litany sung for the dead: no stability lost to war casualties while song-standing is above 50. | mechanic |
| boats_for_the_wounded | Boats for the Wounded | the_singers_at_war | 35 | The reed boats carry the wounded: manpower losses lower in Mora's lake states. | military |
| a_truce_on_the_water | A Truce on the Water | boats_for_the_wounded | 35 | Opens *Truce on the Water*: a war on the lake paused for a season (both sides' fleets in port), once a war. | diplomacy |
| the_steam_unleashed | The Steam Unleashed | a_truce_on_the_water; breath 60 | 35 | The song stopped on purpose: the breath rises 20 at once, and the next Year of Steam falls on the enemy's occupied lake states. Never taken by the historical AI. | mechanic |

### X. The Lake's Memory

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_memory_of_the_breaking | The Memory of the Breaking | the_year_of_steam_remembered | 35 | The singers' oldest song, of the lake turning hot: research toward the deep past (Mora's elders know the Eastern Stair's drowned roads); Kethria's opinion +10. | identity |
| the_drowned_road_sung | The Drowned Road Sung | the_memory_of_the_breaking | 70 | The song names the drowned road under the lake: a claim on nothing, but Mora's word counts at any tribunal of the Bridge Kingdom's heirship (Ostoroth's and Kethria's Empty Line). | diplomacy |

### F. The Breath Below (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_breath_below | The Breath Below | date 1762 | 14 | Opens the choice; Mora's warning sent (or kept) to every lake realm. | event |
| the_lake_keepers | The Lake-Keepers | the_breath_below; excl the_shore_left | 70 | Historical. Mora sings for the whole lake: *The Lake's Due* (3.4). | diplomacy |
| the_due_paid | The Due Paid | the_lake_keepers | 35 | The lake realms that pay become friends of the song: their opinion of Mora +20; their envoys at Gonnois. | diplomacy |
| the_keepers_seat | The Keepers' Seat | the_due_paid | 70 | Mora's seat at every lake court's council (a voice in the lake realms' wars: Mora may call a truce on the lake once a decade). | diplomacy |
| the_shore_left | The Shore Left | the_breath_below; excl the_lake_keepers | 35 | The singers flee inland: the capital moves off the shore; no Year of Steam can touch Mora; the lake states' population moves inland. | map |
| a_new_gonnois | A New Gonnois | the_shore_left | 70 | The new seat built in the hills: a civilian factory and forts; the old shore left to the reeds. | economy |
| the_kings_debt_ended | The King's Debt Ended | date 1765; carry_the_kings_debt | 35 | The debt sung out: stability +5%; the Lamp's Heirs' courts' opinion +10. | economy |
| the_pieces_refused | The Pieces Refused | date 1760 | 35 | Historical. Ostoroth's buying of the broken Dominion reaches Mora's shore (F07): Mora's states cannot be bought by *Buy a Piece*; Ostoroth's opinion −10. | diplomacy |
| the_second_cut_answered | The Second Cut Answered | the_breath_below; available: Ostoroth has dug the Second Cut | 35 | The cut's digging protested at the Lake Moot: Ostoroth pays the song or the breath rises double from the cut. | diplomacy |
| the_song_taught | The Song Taught | the_breath_below; after the_lake_keepers or the_shore_left | 70 | The litany taught to Melmeq's and Esiorath's singers: their lake states lower the breath with Mora's, whether Mora stays on the shore or not. | mechanic |
| the_waking_outlived | The Waking Outlived | the_song_taught | 70 | A Year of Steam outlived in the Fifth Age with the song unbroken: song-standing +30; the identity spirit *The Singers Who Kept the Lake*. | identity |

**Total:** 5 (O) + 7 (L) + 5 (H) + 6 (S) + 5 (K) + 5 (R) + 4 (T) + 4 (W) + 4 (Q) + 4 (P) + 4 (N) + 5 (B) + 2 (X) + 11 (F) = **71** focuses: 60 of the Fourth Age (the target, answers 317 and 323, met by the Fourth Age alone) and 11 of the Fifth (15%), with the Lake Moot of block N meeting through it.

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Sing the Litany Low* | the_low_song | breath above 20 | 25 PP (none with the guilds) | breath −10 (−15 with the choirs); song-standing +5 | 180 d | breath above 40 |
| *The Long Song* | the_low_song | breath 60 or more | 75 PP | breath −25; industry −10% for a year (none when kept) | 730 d | breath above 70 |
| *Warn the Lake* | the_singers_warning | a waking near | 25 PP | 3.3's believed warning | 365 d | always |
| *Truce on the Water* | a_truce_on_the_water | at war on the lake | 50 PP | a season's truce on the lake | once a war | when losing |
| *The Lake's Due* | the_lake_keepers | a lake realm | none | 3.4's tribute of the lake | 365 d | yearly |

**Missions:** *A Quiet Year* (keep the breath below 40 for a decade of other realms' digging); *The Song Holds* (survive a Year of Steam with no state lost).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| O | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 2 |
| L | 7 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |
| H | 5 | 100% | 0 | 0 | 0 | 0 | 2 identities | 0 |
| S | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| K | 5 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| R | 5 | 100% | 0 | 0 | 0 | Melmeq, Esiorath | 1 formable | 0 |
| T | 4 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| W | 4 | 100% | Ostoroth's south shore | 0 | 0 | 0 | 0 | 0 |
| F | 11 | 100% | 0 | 0 | 0 | 0 | 1 identity spirit | 1 |
| Q, P, N, B, X | 19 | 100% | 0 | 0 | 0 | 0 | 0 | 1 |

## 13. Layout intent

Answer 407 layout with the lead's notes of 4 December 2026: exclusive pairs stand side by side; every parent is centred; a head that used to hang from the opening asks for it with `available: focus_done`.
Roots on two aligned rows: the two contests for the singers' house, the Reed Houses, the Singers' House, the Steam Eels and Three Harvests Remembered on the top row; the Shore Militia and the Breath Below in one centred lower band. The answers to the Deliverer hang from the Singers' House; the temple ledgers from the Riders Paid.
41 columns by 12 rows (a plaque is 2 wide); the longest link is 5 columns; no link drops more than 1 row(s).

## 14. Cut, merged and kept

- **Kept by key:** `faith_in_the_deliverers_friends`, `our_court_kneels_to_no_god`, `ledgers_of_the_temples` (their flags).
- **From the plan's first version (18 focuses):** every focus kept; the song, the house, Ostoroth's shadow, the shore and the Fifth Age each given full lines; the guilds, the reed houses, the neighbours' treaty, the war band and the lake's memory added.
- **Cut:** the lake republic's speakers' hall and every generic step of the old tree (the republic's identity survives as *The Lake Republic*, one side of block H's choice).
- **The tree id** becomes `zin_mora`. The character ids stay.

## 15. Achievement hooks

*A Quiet Year*: keep the breath low through a decade of other realms' digging (hard). *The Song Holds*: survive a Year of Steam with no state lost (medium; the rewired `zin_ach_the_richest_lake`). *The Lake Moot*: hold three lake moots at Gonnois (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. The East's breath is the east-west depth plan's proposal (A2c), queued for the owner's answers to its section E; without it Mora's tree keeps its song-standing, its law, its houses and its diplomacy, and the breath decisions stay hidden. Names: no new proper names.

## 17. Asset needs

Focus badges paused. Decision icons: Sing the Litany Low, Warn the Lake. Event pictures: The Singers on the South Shore; A Year of Steam; The Lake Moot.

## 18. Promotion

On the lead's approval the plan becomes Mora's section of `docs/specs/05_focus_trees/regional/east_lands.md`, and the Low Song goes to the breath's mechanic spec when the owner approves A2c. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 15); queued for the builder lanes the lead opens.

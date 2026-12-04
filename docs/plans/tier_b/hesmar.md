# The Hesmar: the tier B tree (plan)

**Status:** approved by the lead on 28 November 2026 under answer 286 (batch 15, Stabilo's neighbours; for the builder lanes), with the lead's rule that the Fourth Age alone meets the size target; at the sizes of answers 315 to 317 and designed as one whole under answer 316 (method: `docs/plans/tier_b/RESIZE.md`); its lore stays proposed. It is built from the seed `docs/plans/realm_tree_seeds/east_lands.md` (the Hesmar, earned: proposed for tier B) and the realm file `docs/world/realms/east_lands.md` §5 (the Hesmar and the clans), in the form of `docs/plans/major_rework/brief.md`. It is plan-only. Every new lore element is marked *proposed*.

**Build requirement.** The Hesmar are a roster v2 realm (tag `HSM`, `tools/content/data/world/roster_v2_overlay.json`) that today's game does not carry yet; its court is in `tools/content/data/world/roster_v2_courts/east_lands.json`. The tree is built when roster v2 is applied (the joint apply), as Mp'E's was.

**Rules applied (the owner's lore calls):**
- owner answers 273 to 275, 284, 286, 287 and 315 to 317 (a large realm: 81 to 100 focuses, every focus real);
- answer 22 (the look: Scythian gold and burial mounds, a Magyar riding confederacy and a horse-cult of their own, mixed and copied from none);
- answer 26 (the War of the Seven Wells on the first day; the Hesmar sell horses to both sides and raid both, outside it);
- answer 281 (a horde that wins takes tribute, not land, where the lore justifies it; regional wars end in many ways); answer 282 (wars have no common length);
- FRAME §5 and answer 299 (the centaurs are one people of one plain, the Rhumarae; their treaty with the Hesmar);
- K64 (the Kalioth's glacier road and its lost provinces stay a mystery);
- answer 297 (F07 the Lamp's Heirs approved); the approved Noris, Stabilo and Ostoroth plans (the Caravan War's remounts, Hesilek's gold, the Second Cut).

**Base material:** the realm file (the Hesmar, Tolmaruk, Hesilek, Duroruk, Semerek, Ojk, Ekaver, Ekiamora, the Rhumarae, Tralvea, the Bloodsap Wood, Bruunar, Ostoroth, Mora); the conflicts `east_councils_curse`, `east_zek_of_the_lamp`, `east_second_cut`, `east_red_woods`; the Hesmar have no tree today (a new realm).

**MCP baseline:** none (a new realm and a new tree). `hoi4.focus_render` is to be taken by the builder on the new tree.

---

## 1. What the tree is for

**The Hesmar on 1 Thaw 4A 1748** are seven horse clans of another tongue, Hesmic, in no family of Aoaz: 22 states of the Great Plain and about 8 million, seat Ilsarek, the white camp, a camp of felt the size of a city that moves twice a year between two sites. The Zek Tolumar of the clan of Uzanuk leads them, elected by the clan council for the length of a war and unmade when it ends. They came down the Melty Pass about 2A 300 and took an emptied plain from nobody; they do not say what drove them over the glacier. They made a treaty with the centaurs of the high meadow that both still keep, they believe all horses descend from the Rhumar, and they bury their zeks under the mounds of Duroruk, where no clan may fight. Two clans have left the council: Hesilek took the Saraun's gold in 4A 1690, and Tolmaruk refused to unmake its chief in 4A 1711.

- History: horses to both sides of the wells war, raids on both, a zek elected for a war that is not theirs. Young war-lords ride with the coalition of CP 14 for plunder. In 1756 a war-lord unmakes his own clans' council and kneels to the King of the East, and the clans split between the zek of the Lamp and the council; after CP 25 the zek of the Lamp is unmade, killed or becomes a khan. In the Fifth Age the Second Cut brings the war of the plough against Ostoroth's canal.

**The tree's three great choices:** whether a zek may refuse his unmaking (the council held, or the Zekate); at CP 17, the split, the council held whole, or the whole plain riding with the Lamp; and in the Fifth Age, the plough fought to a tribute or accepted for grain.

## 2. Lore basis

| Element | Status |
| --- | --- |
| The look; the horse-cult; the mounds | owner (answer 22) |
| The centaurs as one people of one plain | owner (FRAME §5; answer 299) |
| A horde that wins takes tribute, not land | owner (answer 281) |
| The Kalioth's glacier road and its mystery | owner (K64) |
| The coming over the Melty Pass; the treaty; the two clans that left; the zek elected for a war | realm file (chapter) |
| The kneeling war-lord and the split at CP 17 | realm file (the eastern kings spec §4.6, proposed for the split) |
| The Unmaking, the Two Camps, the Council of Clans, Horses for Both Sides and the Unmade's Camp as mechanics, every focus and number | **proposed** |

## 3. The tree's own mechanics

### 3.1 The Unmaking (proposed)

The zek holds power for a war. When a war the Hesmar fight ends, the council unmakes him: a change of leader (a new zek chosen from the clans' chiefs when the next war begins; an elder of the council rules between wars) and the war spirits removed. The unmade zek rides to Ojk with his household (3.5). A zek may refuse to be unmade (*Refuse the Unmaking*, while the war's end is near): the Zekate road opens and the council's curse begins (`east_councils_curse` widens; a civil war of the clans if the council's balance is above its centre).

### 3.2 The Two Camps (proposed)

Ilsarek moves between its two sites each spring and autumn: a scheduled event of the Hesmar's own (Thaw and Harvest) moves the capital between the two camp states. An enemy army that takes the empty camp's state gains no capital-capture effects and finds the camp's stores gone (attrition in that state for its occupier). The Zekate's *The Capital That Does Not Move* ends the Two Camps.

### 3.3 The Council of Clans (proposed; a balance of power)

The council at one end, the zek at the other. Raids, plunder and the Faith's gold push toward the zek; the mounds' oath, the elders and a war unmade push toward the council. Near the zek's end: attack, raids and war support, and the Faith's lean; near the council's end: stability and the clans' unity. At the zek's end the Zekate can be founded; at the council's end the zek cannot refuse his unmaking.

### 3.4 Horses for Both Sides (proposed)

In every eastern war the Hesmar may sell remounts to both sides (*Horses for Both Sides*: political power and the buyers' cavalry stocks); a buyer who pays late is raided (a raid decision on its border states through realm life's raids).

### 3.5 The Unmade's Camp (proposed)

Ojk, the camp of the unmade on the plain's heart, grows with each zek the council unmakes. At its height it is a pretender's host for the Zekate, or (block H) a host the council takes back into the clans.

## 4. Route families

| Route | Premise | Exclusive choices | Payoff |
| --- | --- | --- | --- |
| O The Opening (block O) | The council, the unmaking, the camps and the mounds | — | The realm's mechanics opened |
| C The Council Held (block C) | Every zek unmade; the clans free | — | The Free Clans |
| Z The Zekate (block Z) | A zek who refuses | — | A khanate with a capital that does not move |
| N The Nine Clans Reunited (block N) | Tolmaruk and Hesilek back | — | The Nine Clans Reunited; the Great Council |
| H The Horse Road (block H) | The plain as the East's horse-fair | — | Tribute and trade, not land |
| G The Plain and the Forest (block G) | The red woods' edge | fires, or a treaty | The forest's edge held, or its silk traded |
| M The Melty Pass (block M) | Where the Hesmar came from | — | The glacier road; a mystery kept |
| P The Plough Feared (block P) | Ostoroth's surveyors and the canal frontier | — | The grass kept unploughed |
| R The Riders' Ranks (block R) | From the first horse to the zek's banner | — | A mound guard; the banner by turns |
| S The Camps' Life (block S) | The felt city's crafts and roads | — | Gold, felt and the wintering grounds |
| T The Treaty-Days (block T) | The Stone-speech and the centaurs' treaty | — | A defensive pact with the Rhumarae |
| L The Zek of the Lamp (block L, CP 14 and 17) | The King of the East | the split, the council held, or the Lamp | The split healed, or the plain kneeling |
| W The Horde (block W, war only) | The clans at war | — | Tribute, not land |
| F The War of the Plough (block F, Fifth Age) | The Second Cut | the plough fought, or accepted | A tribute from Nethisar, or settled clans |

## 5. Every way the clans grow

| Way | Where | Line |
| --- | --- | --- |
| Oath | Tolmaruk and Hesilek back in the council by oath at Duroruk (annexed by consent) | N: *The Oath at Duroruk* |
| Gold | Hesilek bought back from the Saraun's pay | N: *Hesilek Bought Back* |
| Marriage | Tolmaruk's curse lifted by a marriage of the chiefs' houses | N: *The Curse Lifted* |
| Hosting | Ojk's unmade taken back into the clans (annexed by consent) | H: *The Unmade Return* |
| Grazing | Semerek's grass shared by treaty (a subject clan) | H: *Semerek's Grass* |
| Treaty | Ekaver's herd-town and the Rhumarae's treaty kept | H: *The Rhumar Treaty* |
| Tribute | Ekiamora's Bronze Gate on the Gold Road; Ostoroth's canal frontier after the war of the plough | H: *The Bronze Gate*; F: *Tribute of Nethisar* |
| Trade | the far coast's horse market (Erdae's ships) | F: *The Far Coast's Horse Market* |
| Formable and identity | the Nine Clans Reunited; the Zekate; the Free Clans; the Settled Clans | sections 10 |

## 6. Conflicts short of war

`east_councils_curse` (horse raids, cold standoff with the clans that left); `east_zek_of_the_lamp` (the split at CP 17: the council against the zek who knelt); `east_second_cut` (surveyors chased off, canal-works burned, one great ride); `east_red_woods` (grass fires on the forest edge against the moth-folk and Tralvea); bride-raids and grazing feuds between clans; the late payers raided.

## 7. Hooks

| Mechanic | The tree drives it by |
| --- | --- |
| The eastern kings mechanic | the lean; the kneeling at CP 17; the coalition of CP 14 (the young war-lords ride for plunder) |
| The Ostoroth plan (batch 15) | Hesilek's gold; the canal frontier; the Second Cut; *Hire a Zek* (a clan's riders hired) |
| The Mora plan (batch 15) | Hesilek's riders paid off Mora's grass |
| The Stabilo and Noris plans | remounts for both in the wells war and the Caravan War; Tolmaruk's caravan escorts; the Bronze Gate on the Gold Road |
| Realm life | raids on late payers; the Unmaking's leader changes |
| The Fifth Age | the Second Cut (1770s); the Lamp's Heirs (F07); Erdae's Ships (F16): a far-coast horse market |

### Flags other systems read

The Hesmar have no tree today, so no old flag is lost. Two flags of the eastern kings mechanic are set by the new tree `zin_hesmar`, because their readers apply to every eastern court:

| Flag | New tree sets it on | Readers and what they need |
| --- | --- | --- |
| `zin_east_pledged` | `ride_with_the_lamp` (the whole plain kneels); and on the breakaway zek's realm in *The Zek of the Lamp* | `common/scripted_effects/zin_east.txt` (the kneeling and the King's Debt), `common/scripted_triggers/zin_afrit.txt` (the King's subjects) |
| `zin_east_route_resist` | `hold_with_the_council` and `the_zek_of_the_lamp` (the council's side refuses) | `common/scripted_effects/zin_east.txt` (the refusers' vindication) |

The third eastern flag, `zin_east_court_audit` (the temples' audit), is a court's act with no temples to audit on the plain; the tree sets none.

## 8. The Fifth Age (proposed; a branch behind `allow_branch` on `zin_pp_fifth_age`)

- **The Lamp's Heirs (F07, approved):** the clans ride on the broken Dominion's edges for plunder and remounts' price.
- **The Second Cut (the 1770s):** Ostoroth's canal into the grass and the Hesmar's war of the plough: a long war of raids and burned canal-works, and one great ride on Nethisar; a horde that wins takes tribute, not land.
- **Erdae's Ships (F16):** the far coast buys Hesmar horses, and the clans fight over the Cedar Stair's foot.

## 9. AI

- **Historical:**
  - the opening in 1748; horses for both sides; the council held; the young war-lords ride with the coalition of CP 14;
  - the split at CP 17 (*The Zek of the Lamp*); after CP 25 the zek of the Lamp unmade and the split healed;
  - the Rhumar treaty kept; the surveyors chased; the grass fires on the forest edge;
  - in the Fifth Age the war of the plough against the Second Cut, and the great ride.
- **Never on the historical course:** the Zekate; the whole plain riding with the Lamp; the plough accepted.
- **Factors:** the council's balance; the war's end; the Faith's gold; Ostoroth's canals; the clans that left; Ojk's strength.
- **Scenarios:**
  - S1 historical start (a zek elected, the wells war beside it);
  - S2 a zek refuses his unmaking (the Zekate, the curse);
  - S3 CP 17, all three ways;
  - S4 the Two Camps against an invader;
  - S5 Fifth Age, the Second Cut fought and accepted; the great ride.

## 10. The tree, focus by focus

### O. The Opening

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_council_of_clans | The Council of Clans | — | 35 | Opens the balance of power (3.3). | politics |
| the_unmaking | The Unmaking | the_council_of_clans | 35 | Opens *The Unmaking* (3.1) and the Unmade's Camp (3.5). | mechanic |
| the_two_camps | The Two Camps | the_council_of_clans | 35 | Opens *The Two Camps* (3.2). | mechanic |
| the_mounds_of_duroruk | The Mounds of Duroruk | the_unmaking | 35 | The mounds' oath renewed: the balance toward the council; Duroruk a sanctuary (a non-aggression with every clan realm while the oath holds); opens *Swear at the Mounds*. | identity |
| the_horse_cult | The Horse-Cult | the_council_of_clans | 35 | The horses from the Rhumar: the identity spirit *Children of the Mar* (cavalry organisation and speed). | identity |
| the_hesmic_tongue | The Hesmic Tongue | the_horse_cult | 35 | The tongue of no family kept: the clans' speech closed to spies (enemy intelligence on the Hesmar halved); the *mare*-word's pride (opinion +5 with every horse people). | identity |

### C. The Council Held

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_elders_word | The Elders' Word | the_mounds_of_duroruk | 35 | The elders' seats in the council: the balance two steps to the council; the zek's war declarations need the council's vote (an event). | politics |
| the_council_judges_raids | The Council Judges the Raids | the_elders_word | 35 | Raids licensed by the council: a raid on a realm at peace with the council costs the raider clan standing; the late payers' raids remain. | politics |
| unmade_with_honour | Unmade with Honour | the_elders_word | 35 | The unmaking made a rite: an unmade zek gets a mound-gift and keeps his household's horses; Ojk grows half as fast. | identity |
| the_young_lords_tamed | The Young Lords Tamed | the_council_judges_raids | 35 | The Faith's friends among the young war-lords given war-bands of their own under the council: the Faith's gold cannot move the balance. | politics |
| the_council_of_seven | The Council of Seven | unmade_with_honour | 70 | The seven clans' chiefs as one council with a speaker: stability +5%; a council decision can call every clan's riders once a decade. | politics |
| the_free_clans | The Free Clans | the_council_of_seven | 105 | The identity *The Free Clans*: the zek's office for a war only, sworn at Duroruk forever; the Zekate road closed. | identity |

### Z. The Zekate

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_zek_refuses | The Zek Refuses | the_unmaking; the balance at the zek's half | 35 | The zek keeps his office past the war: the council's curse begins; the Zekate road opens. Never taken by the historical AI. | politics |
| the_faiths_gold | The Faith's Gold | the_zek_refuses | 35 | The young war-lords' friends pay the zek: income; the balance two steps to the zek; the lean toward the King. | economy |
| the_khans_guard | The Khan's Guard | the_zek_refuses | 35 | A guard sworn to the zek, not to a clan: two divisions of guard riders; the unmade cannot ride to Ojk while the guard stands. | military |
| the_capital_that_does_not_move | The Capital That Does Not Move | the_khans_guard | 70 | The Two Camps end: a fixed seat at Ilsarek's richer site with forts and a civilian factory. | economy |
| a_court_of_felt_and_stone | A Court of Felt and Stone | the_capital_that_does_not_move | 35 | A stone hall raised inside the felt camp: political power gain; the clans' chiefs summoned to court (their opinion −10). | politics |
| the_zekate | The Zekate | a_court_of_felt_and_stone | 105 | Unlocks the identity *The Zekate* (a hereditary khanate); the council's curse: a civil war of the clans if the council's balance is still above a third. | identity |
| the_curse_defied | The Curse Defied | the_zekate; the clans' war won | 35 | The council's curse broken by victory: the clans that fought for the council bound as subjects; Duroruk's mound-keepers' opinion −50. | map |
| the_khanate_law | The Khanate Law | the_curse_defied | 35 | A written law of succession: stability +10%; the zek's heir named in his lifetime. | politics |

### N. The Nine Clans Reunited

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_oath_at_duroruk | The Oath at Duroruk | the_mounds_of_duroruk | 35 | Tolmaruk and Hesilek invited to swear at the mounds (an event to each: swear and be annexed by consent, or refuse). | diplomacy |
| hesilek_bought_back | Hesilek Bought Back | the_oath_at_duroruk | 35 | The Saraun's gold outbid: Hesilek's tie to Ostoroth broken (Ostoroth's opinion −30); Hesilek's oath more likely. | diplomacy |
| the_curse_lifted | The Curse Lifted | the_oath_at_duroruk | 35 | A marriage of the chiefs' houses with Tolmaruk: the curse of 4A 1711 lifted; Tolmaruk's oath more likely. | diplomacy |
| tolmaruks_escorts | Tolmaruk's Escorts | the_curse_lifted | 35 | Tolmaruk's caravan escorts for the league kept as a clan's right after its return: income from the Gold Road; Stabilo's opinion +10. | economy |
| bride_raids_ended | Bride-Raids Ended | the_oath_at_duroruk | 35 | The bride-raids between clans replaced by a bride-fair at Ilsarek: the clans' feuds end; stability +5%. | politics |
| the_ninth_mound | The Ninth Mound | hesilek_bought_back or the_curse_lifted | 35 | The two clans' dead brought to Duroruk: the mound-keepers' blessing; the returning clans' opinion +30. | identity |
| the_nine_clans_reunited | The Nine Clans Reunited | the_ninth_mound; Tolmaruk and Hesilek back | 105 | Unlocks the formable *The Nine Clans Reunited*. | identity |
| the_great_council | The Great Council | the_nine_clans_reunited | 70 | Nine chiefs in council: the balance's council end widened; a zek elected by nine cannot be refused his unmaking by any guard. | politics |

### H. The Horse Road

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| horses_for_both_sides | Horses for Both Sides | the_two_camps | 35 | Opens *Horses for Both Sides* (3.4) and the late payer's raid. | economy, diplomacy |
| the_remount_fair | The Remount Fair | horses_for_both_sides | 35 | A fair at Ilsarek's spring camp: horses sold for bronze; income each spring; cavalry stock for the clans. | economy |
| the_rhumar_treaty | The Rhumar Treaty | the_horse_cult | 35 | The centaurs' treaty kept: non-aggression with the Rhumarae; the treaty-day each generation. | diplomacy |
| ekavers_herd_town | Ekaver's Herd-Town | the_rhumar_treaty | 35 | Ekaver's herd-town a subject by treaty; its families' Stone-speech words kept for the treaty. | diplomacy |
| the_bronze_gate | The Bronze Gate | horses_for_both_sides | 35 | Ekiamora's Bronze Gate on the Gold Road tolled: a tribute from the caravans (political power each month); Stabilo's opinion −10. | economy |
| semereks_grass | Semerek's Grass | the_rhumar_treaty | 35 | Semerek's grazing shared by treaty: Semerek a subject clan (its once-a-zek refusal kept). | map |
| the_unmade_return | The Unmade Return | the_council_judges_raids | 35 | Ojk's unmade taken back into the clans by the council: manpower; Ojk annexed by consent; its pretender's host gone. | map |
| studs_of_the_plain | Studs of the Plain | the_remount_fair | 35 | The stud lines sold to foreign courts: their cavalry's quality; Hesmar opinion +10 with each buyer. | economy |

### G. The Plain and the Forest

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_forest_edge | The Forest's Edge | the_two_camps | 35 | The red woods' edge watched: opens the choice. | event |
| the_grass_fires | The Grass Fires | the_forest_edge; excl the_red_woods_treaty | 35 | Historical. Fires on the forest's edge each dry season (`east_red_woods`): the plain's grass grows into the woods' edge (a claim on one edge state); Tralvea's and the Bloodsap Wood's opinion −30. | map |
| the_red_woods_treaty | The Red Woods Treaty | the_forest_edge; excl the_grass_fires | 35 | A treaty with Tralvea and the Bloodsap Wood: no fires, the red silk and lacquer sold through Ilsarek; their opinion +25; income. | diplomacy |
| lacquer_for_horses | Lacquer for Horses | the_red_woods_treaty | 35 | Tralvea's lacquer traded for horses: lacquered saddles and lances (cavalry attack +5%). | economy |

### M. The Melty Pass

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_melty_pass_watched | The Melty Pass Watched | the_hesmic_tongue | 35 | A watch at the pass the clans came down: forts at the pass; the plain's back covered. | military |
| what_drove_us_over | What Drove Us Over | the_melty_pass_watched | 35 | The clans' silence about the glacier broken by the mound-keepers' oldest song (an event whose end stays open): research toward the deep past; the clans' unity +. | identity |
| the_glacier_road_asked | The Glacier Road Asked | what_drove_us_over | 35 | Bruunar's road-keepers asked to open the Kalioth's glacier road (event): refused, the mystery kept (K64), Bruunar's opinion +15; a trade of horses for ice-cloaks agreed. | diplomacy |

### P. The Plough Feared

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_surveyors_chased | The Surveyors Chased | the_council_of_clans | 35 | Ostoroth's surveyors chased off the grass: Ostoroth's canal decisions on the frontier cost it double while the Hesmar are at peace with it. | diplomacy |
| hesilek_watched | Hesilek Watched | the_surveyors_chased | 35 | The paid clan watched: Ostoroth's movements on the canal frontier known (intelligence on Ostoroth). | military |
| the_grass_unploughed | The Grass Unploughed | hesilek_watched | 35 | The law of the grass sworn at the council: no plough on the plain; a realm that ploughs a Hesmar state gives the clans a cause (a war goal on that state). | identity |
| moras_grass | Mora's Grass | the_surveyors_chased | 35 | Mora's offer to pay Hesilek off its grass answered (event): the Hesmar take the price for the council, or refuse and keep the clan's riders there. | diplomacy |

### L. The Zek of the Lamp (CP 14 and 17)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| ride_for_plunder | Ride for Plunder | the_council_of_clans; available: `zin_eastern_invasion` | 14 | Historical. The young war-lords ride with the coalition of CP 14: plunder (political power and equipment); the balance one step to the zek. | military |
| the_zek_of_the_lamp | The Zek of the Lamp | the_council_of_clans; available: `zin_afrit_king_of_east`; excl hold_with_the_council, ride_with_the_lamp | 14 | Historical. A war-lord kneels and the clans split (`start_civil_war`: the breakaway zek's side kneels and carries `zin_east_pledged`; the council keeps Ilsarek and sets `zin_east_route_resist`). | military |
| hold_with_the_council | Hold with the Council | the_council_of_clans; available: `zin_afrit_king_of_east`; excl the_zek_of_the_lamp, ride_with_the_lamp | 14 | The war-lord unmade before he can kneel: flag `zin_east_route_resist`; the balance to the council's end. | politics |
| ride_with_the_lamp | Ride with the Lamp | the_council_of_clans; available: `zin_afrit_king_of_east`; excl the_zek_of_the_lamp, hold_with_the_council | 14 | The whole plain kneels: flag `zin_east_pledged`; the council unmade; a subject of the Kingdom of Light; the balance to the zek's end. Never taken by the historical AI. | diplomacy |
| the_lamps_zek_unmade | The Lamp's Zek Unmade | the_zek_of_the_lamp; available: `zin_afrit_dead` | 35 | Historical. After CP 25 the zek of the Lamp unmade (or killed, or a khan: an event); his riders ride to Ojk. | politics |
| the_split_healed | The Split Healed | the_lamps_zek_unmade | 70 | The breakaway clans sworn back at Duroruk: the breakaway realm annexed by consent; the council's balance restored. | map |

### W. The Horde (war only)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_horde_rides | The Horde Rides | — ; available: at war | 21 | Every clan's riders called: war support +10%; cavalry divisions raised from the herds. | military |
| the_empty_camp | The Empty Camp | the_horde_rides | 35 | The Two Camps used in war: an enemy that takes the empty camp's state is ambushed (a battle event; the occupier's attrition doubled). | military |
| the_horse_archers | The Horse-Archers | the_horde_rides | 35 | The clans' archers on horseback: cavalry attack and speed; the horde's raids reach twice as deep. | military |
| tribute_not_land | Tribute, Not Land | the_horse_archers | 35 | Opens *Take Tribute*: a won war ends with a tribute of grain and gold for ten years instead of states (answer 281). | diplomacy |
| raid_the_basin | Raid the Basin | the_horse_archers; at war with Noris or Ostoroth | 35 | Raids on the basin's wells or the canal frontier (realm life's raids, deeper; plunder doubled). | military |

### R. The Riders' Ranks

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_first_horse | The First Horse | the_horse_cult | 35 | Every boy given a horse at seven: manpower from the herds; cavalry recruitment faster. | military |
| the_war_band | The War-Band | the_first_horse | 35 | War-bands sworn to a chief, not to the zek: cavalry organisation; a raid can be made by one clan without the council. | military |
| the_mound_riders | The Mound-Riders | the_war_band | 35 | Riders who guard Duroruk's mounds: an elite guard division; the sanctuary cannot be taken by surprise. | military |
| the_zeks_banner | The Zek's Banner | the_mound_riders | 35 | The zek's banner carried by the clans in turn: a zek's war gets every clan's riders by turn (a war-support bonus each year of war). | military |

### S. The Camps' Life

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_felt_city | The Felt City | the_two_camps | 35 | Ilsarek's crafts: felt, leather and gold-work sold at each camp (income each spring and autumn). | economy |
| the_gold_of_the_mounds | The Gold of the Mounds | the_felt_city | 35 | The goldsmiths of the mounds: a gold trade with the league (Stabilo's opinion +10; income). | economy |
| the_camp_roads | The Camp Roads | the_felt_city | 35 | The roads between the two camps kept: infrastructure on the camp states; the move costs no supply. | economy |
| the_wintering_grounds | The Wintering Grounds | the_camp_roads | 35 | Winter grazing for the herds in the south camp: no attrition for the clans' armies in winter on the plain. | military |

### T. The Treaty-Days

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_stone_speech | The Stone-Speech | ekavers_herd_town | 35 | The few hundred words of the centaurs' Stone-speech taught at Ilsarek: the treaty-day cannot fail by misunderstanding; the Rhumarae's opinion +20. | diplomacy |
| the_treaty_day | The Treaty-Day | the_stone_speech | 35 | The treaty renewed: the Rhumarae's riders ride beside the clans in a war of defence (a defensive pact). | diplomacy |
| the_knights_answered | The Knights Answered | the_treaty_day; available: `zin_afrit_king_of_east` | 35 | When the King's knights call the centaurs beasts (1756), the treaty-stones' keepers hidden at Ekaver: the Rhumarae's opinion +30; the King's opinion −20. | diplomacy |

### F. The War of the Plough (Fifth Age; allow_branch: `zin_pp_fifth_age`)

| Key | Name | Prereq / excl | Days | Real reward | Cat |
| --- | --- | --- | ---: | --- | --- |
| the_dominions_edges | The Dominion's Edges | date 1760 | 35 | Historical. The clans ride on the broken Dominion's edges (F07): plunder and remounts' price; the courts that pay the clans to stay away, a tribute. | military |
| the_plough_comes | The Plough Comes | available: Ostoroth has dug the Second Cut | 14 | The canal reaches the grass: opens the choice. | event |
| the_war_of_the_plough | The War of the Plough | the_plough_comes; excl the_plough_accepted | 35 | Historical. Opens raids on the canal frontier states and *Burn the Canal-Works*. | military |
| the_canal_works_burned | The Canal-Works Burned | the_war_of_the_plough | 35 | The cut's works burned season after season: Ostoroth's canal decisions on the frontier fail one time in three. | military |
| the_great_ride | The Great Ride | the_canal_works_burned | 70 | One great ride on Nethisar: a war goal of tribute on Ostoroth (answer 281: tribute, not land). | map |
| tribute_of_nethisar | Tribute of Nethisar | the_great_ride; the ride won | 70 | Nethisar pays the plain's tribute: grain and gold for a generation; the clans' unity +. | diplomacy |
| the_plough_accepted | The Plough Accepted | the_plough_comes; excl the_war_of_the_plough | 35 | The cut accepted for grain: Ostoroth pays the clans in grain for the grass it takes; the frontier clans take up farms. Never taken by the historical AI. | diplomacy |
| the_settled_clans | The Settled Clans | the_plough_accepted | 70 | The identity *The Settled Clans*: farmland on the canal frontier; the Two Camps end; the horde rides only from the north-west grass. | identity |
| the_far_coast_horse_market | The Far Coast's Horse Market | horses_for_both_sides; `zin_fa_erdae_fleet` | 35 | Hesmar horses sold to Erdae's ships at the Cedar Stair's foot: trade income. | economy |
| the_stairs_foot | The Stair's Foot | the_far_coast_horse_market | 35 | The clans' feud over the Cedar Stair's foot settled by lot at the council (an event): the market shared; the losing clan's opinion −20. | politics |
| the_long_peace_of_the_grass | The Long Peace of the Grass | tribute_of_nethisar or the_settled_clans | 70 | The plain at peace with the lake: a treaty with Ostoroth for a generation; stability +10%. | diplomacy |
| the_mounds_kept_to_the_end | The Mounds Kept to the End | the_mounds_of_duroruk; date 1790 | 35 | The mounds' oath kept to the age's end: every clan realm's opinion +15; the Hesmar's word heard at Duroruk by every horse people. | identity |
| a_zek_for_the_dark | A Zek for the Dark | date 1792 | 35 | When the dark gathers again (F19, proposed), the council elects a zek for a war against it: every clan's riders called without the Unmaking's limit for that war. | military |

**Total:** 6 (O) + 6 (C) + 8 (Z) + 8 (N) + 8 (H) + 4 (G) + 3 (M) + 4 (P) + 4 (R) + 4 (S) + 3 (T) + 6 (L) + 5 (W) + 13 (F) = **82** focuses: 69 of the Fourth Age (the target, answers 317 and 323, met by the Fourth Age alone) and 13 of the Fifth (16%).

## 11. Decisions and missions

| Decision | Unlocked by | Conditions | Cost | Effect | Cooldown | AI |
| --- | --- | --- | --- | --- | --- | --- |
| *Refuse the Unmaking* | the_unmaking | a war ending; the balance at the zek's half | 50 PP | 3.1's refusal | — | Zekate road only |
| *Swear at the Mounds* | the_mounds_of_duroruk | at peace with every clan | 25 PP | the balance toward the council; a clan's opinion +15 | 365 d | in peace |
| *Horses for Both Sides* | horses_for_both_sides | two eastern realms at war | none | 3.4 | 365 d | historical |
| *Take Tribute* | tribute_not_land | a war won | none | a ten-year tribute in place of states | per war | historical |
| *Burn the Canal-Works* | the_war_of_the_plough | a canal state on the frontier | 25 PP | the state's canal buildings destroyed; Ostoroth's opinion −20 | 180 d | at war with the Second Cut |

**Missions:** *The Empty Camp* (an invader takes the empty camp's state: throw it back within 90 days); *Unmade and Unbowed* (surrender the zek's office after a war, with the balance at the zek's half).

## 12. Counts per route

| Route | Focuses | Strict share | Claims | Cores | War goals | Subjects | Identity | Decisions |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| O | 6 | 100% | 0 | 0 | 0 | 0 | 2 identity spirits | 1 |
| C | 6 | 100% | 0 | 0 | 0 | 0 | 1 identity | 0 |
| Z | 8 | 100% | 0 | 0 | 0 | the council's clans (war) | 1 identity | 1 |
| N | 8 | 100% | 0 | 0 | 0 | 0 (annexed by consent) | 1 formable | 0 |
| H | 8 | 100% | 0 | 0 | 0 | Ekaver, Semerek | 0 | 1 |
| G | 4 | 100% | a forest edge state | 0 | 0 | 0 | 0 | 0 |
| M | 3 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| P | 4 | 100% | 0 | 0 | a ploughed state | 0 | 0 | 0 |
| L | 6 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |
| W | 5 | 100% | 0 | 0 | tribute | 0 | 0 | 1 |
| F | 13 | 100% | 0 | 0 | tribute on Ostoroth | 0 | 1 identity | 1 |
| R, S, T | 11 | 100% | 0 | 0 | 0 | 0 | 0 | 0 |

## 13. Layout intent

The opening at the top centre; C and Z on either side of the council, N beside C, H, T and G on the right, M, P and S below the opening, R under the horse-cult, L at the right edge; W in the war band; F across the foot. About 32 columns by 10 rows; the K189 method.

## 14. Cut, merged and kept

New tree for a new realm (roster v2's `HSM`); nothing is cut. From the plan's first version (21 focuses) every focus is kept, and the council, the Zekate, the nine clans, the horse road, the forest's edge, the Melty Pass, the plough, the riders, the camps and the treaty-days are given full lines. The court is roster v2's.

## 15. Achievement hooks

*The Burned Cut*: destroy a canal-work in the Second Cut with the clans still united (hard). *The Skull Oath*: swear the Nine Clans at Duroruk (hard). *Unmade and Unbowed*: surrender the zek's office after a war (medium). *The Empty Camp*: let an enemy take the empty camp and destroy it there (medium).

## 16. Open questions for the owner (lead decisions, 28 November 2026)

None new. Names: no new proper names; every name is the realm file's.

## 17. Asset needs

Focus badges paused. Decision icon: Horses for Both Sides. Event pictures: Ilsarek on the Move; The Mounds of Duroruk; The Unmaking; The Great Ride.

## 18. Promotion

On the lead's approval the plan becomes the Hesmar's section of `docs/specs/05_focus_trees/regional/east_lands.md` (and the tier table adds the Hesmar to tier B), and its mechanics go to a short mechanic spec beside the eastern kings spec. The Fifth Age branch stays proposed until the owner approves its batch. **Disposition:** approved by the lead (28 November 2026, batch 15); queued for the builder lanes the lead opens.

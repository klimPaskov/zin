# Ostoroth: build notes (tier B batch 15)

Plan: [ostoroth.md](ostoroth.md). Built on 4 December 2026 by the tier B lane. Data: `docs/design/focus/regional_ostoroth.json` (compiled by `tools/content/modules/focus_compiler.mjs`) and the group `regional_ostoroth` of `tools/content/data/decisions_regional.json`. The mechanics are the plan's proposals; the Saraun, the canals, the Sale of the Shore of 4A 1206, the Empty Line and the lantern are the world bible's, and nothing here is owner lore beyond K64 and K68.

## What it does, step by step

1. *The Yearly Showing* sets the people's belief in the Saraun (`zin_ostoroth_divinity`) and opens the showing: each year the Saraun stands in the lake, the omen is read, and belief rises or falls. Above 70 belief war no longer stops the showing; if the dynasty loses Nethisar or the people's belief, the lantern may be set on the lake again (a new house, event 25).
2. *The Court of Three* opens the balance of power `zin_regional_ostoroth_court` between the Lantern House and the scribes, with the lake-readers in the middle; one of the three may be made to lead.
3. The scribes of Luin-eth open the canal rolls: dig, repair or let silt (state decisions on the Ithar plain), the locks of Chaelis bought back, the deed of the silting year argued before an eastern court, and the Canal Saraunate restored (cosmetic tag and spirit).
4. Grain for both sides, or the lantern's name for one: the eastern war becomes a trade or a holy war.
5. The Empty Line: a mission in Alerhia, a marriage into Porria, the third claimant, the mouth of the Ithar, and Tarkia restored (cosmetic tag and spirit); the lake-readers' branch searches for the proof of 3A 515 and ends the Elder Line by poison or by welcome.
6. The East's temple question, the hostage school, the temple gold and the Sale of the Shore's debts each set the same East flags the mechanics read.
7. The war branch (*The House Marches*) appears only in war.
8. The Fifth Age band (behind `zin_regional_ostoroth_fifth_open`, refreshed monthly): the pieces bought back, the dry decade and the Second Cut or the quiet lake crown, the breath of the lake, and a guest at Orsevel.

## Interactions

`zin_afrit_add_footholds`, `zin_afrit_add_veil`, `zin_east_add_lean`, `global.zin_east_road_lake` and the flags `zin_east_pledged`, `zin_east_route_resist`, `zin_east_court_audit`; Mora's `zin_mora_breath` (a Year of Steam at the showing above 79); the global flag `zin_regional_ostoroth_second_cut`, which fills Mora's `hooks.second_cut`; the realms Alerhia (Kethria after roster v2), Delbiz (Fosoco), Mora, Noris, Stabilo, Woqood, Selen, Aenor, Lerendor and Eilaar; the achievement The Locks Come Home (`zin_ach_masters_of_the_heights`, picture kept, tier hard).

## Deviations from the plan

- The tree keeps the id `regional_ostoroth` (the plan says `zin_ostoroth`); the shared East copies are dropped and the native focuses set the same East flags.
- The texts say "the Saraun" and "the Saraunate" and name no ruler: the live roster still has King Ernoian Ostorides, and roster v2 is held.
- Texts use the live names Alerhia and Delbiz. Chaelis, Saelia, Aiseth, Ithmar, Hesilek and Grova are named as places; effects that need them as realms wait in `tier_b_east_places.json`.
- *The Lake Road's Charter* takes the road from its holder and gives Ostoroth its own spirit: the eastern kings mechanic knows only Noris and Stabilo as holders, so it cannot record Ostoroth. A third holder is a follow-up for the mechanics lane.
- The East's breath has no global: the tree reads Mora's `zin_mora_breath`.
- No field marshal for *The Saraun Among the Spears*: no character art exists.
- *Clean Hands* gives opinion and a trade spirit; claims of the wells war are not barred for ten years (the engine has no such lock).
- *Son of the Lake* moves the court's lean 15 away from the King once and *The Temples Under Seal* 10 with a ten-year licence flag; neither locks the lean.
- *The Lake-Readers' Lantern* wears down the Elder Line's claim; there is no Hushed Cape dread to lower.
- A lost tribunal of the heirs costs stability; the line is not closed for a generation.
- *The Quiet Centuries* is a spirit and a monthly reward in peace; it does not bar Ostoroth from joining wars.
- *The Cedar Stair* opens by date (1775) because the proposed `zin_fa_erdae_fleet` flag does not exist.
- *Out of the Coalition* changes Alerhia's opinion, not Saelia's and Fosoco's.
- *Buy the Garrison* targets a neighbour's fort in a realm below 45% stability, not one with unpaid arrears.
- *A Guest at Orsevel* warms Selen, Aenor, Lerendor and Eilaar: the Withybound has no membership system, and Valdaren and Dolmahrim are not on the map.
- The cosmetic Saraunate, Tarkia and Lantern Realm have no flag art, so each flies Ostoroth's own flag.
- "Steam" is allowed in Ostoroth's own texts (`al_lake_steam` in `banned_words.json`): the lake's steam is canon.

Counts: 84 focuses (69 Fourth Age, 15 Fifth Age), 24 spirits, 29 events, 25 decisions and missions, one balance of power.

## Icons

Every focus, spirit and decision uses a catalog key or an existing sprite, so nothing is missing in the build. Per-focus badges are wanted in the Aenor cut-out style (K195). Frame families by branch for `data/focus_badges.json`, men's metals:

| Branch head | Family | Branch |
| --- | --- | --- |
| `the_yearly_showing` | faith | the showing and the Saraun |
| `the_court_of_three` | court | the court of three |
| `the_scribes_of_luin_eth` | lore | the rolls, the grain and the canals |
| `the_hostage_school` | court | Ithmar's heir |
| `the_lake_readers_lantern` | faith | the lantern, the line and Tarkia |
| `hesilek_bound` | war | the frontier |
| `our_court_kneels_to_no_god` | faith | the temple question |
| `the_house_marches` | war | the House at war |
| `the_pieces_bought` | craft | the Fifth Age: pieces |
| `the_dry_decade` | craft | the Fifth Age: the cut and the crown |
| `the_breath_below` | old | the Fifth Age: the lake |
| `a_guest_at_orsevel` | court | the Fifth Age: the West |

Per-focus picture keys are `regional_ostoroth__<key>` (sprite `GFX_focus_zin_regional_ostoroth__<key>`); subjects for each:

| Key | Name | Subject from the description |
| --- | --- | --- |
| `the_yearly_showing` | The Yearly Showing | At every Thaw the Saraun stands in the Hot Lake to the waist before a hundred thousand people, and the lake-readers read the white that rises round him |
| `the_court_of_three` | The Court of Three | The Lantern House holds the spears, the scribes of Luin-eth hold the rolls and the lake-readers hold the omens |
| `the_scribes_of_luin_eth` | The Scribes of Luin-eth | The college that keeps the canal rolls also keeps the realm's offices, and its masters say a king who cannot read them rules only what he can see |
| `the_lake_readers_lantern` | The Lake-Readers' Lantern | The readers keep an old lantern that did not come from the lake |
| `the_lanterns_choice` | The Lantern's Choice | Long ago the readers set a lantern on the water and made king whomever it drifted to |
| `estaron_remembered` | Estaron Remembered | The march of Estaron was taken without a blow by paying its garrison what their own king owed them |
| `a_hundred_thousand_watch` | A Hundred Thousand Watch | The pilgrims of the showing come by barge and on foot |
| `the_steam_hides_his_face` | The Steam Hides His Face | When the white rises, no one on the shore can say which man stands in the water |
| `the_god_kings_rite` | The God-Kings' Rite | The oldest rite of the god-kings is still performed in a hill-fort of exiles |
| `son_of_the_lake` | Son of the Lake | He is not the lake's priest but its child |
| `the_boiling_rite` | The Boiling Rite | A king who stands in the water in a year when it boils must either be burned or be believed |
| `the_lakes_own_son` | The Lake's Own Son | The barges carry the word to every quay of the realm: the lake has no other son, and it will not let this one sink |
| `the_lantern_house` | The Lantern House | The Saraun's own spears are raised to a standing house, with their own barracks on the reed islands and their own lantern at the gate |
| `the_scribes_ascendant` | The Scribes Ascendant | No office is given to a man who cannot read the rolls of the office |
| `the_readers_voice` | The Readers' Voice | The readers are given a stool in the council |
| `the_house_leads` | The House Leads | For a generation the spears will be first in the court, and the rolls will wait on them |
| `the_scribes_lead` | The Scribes Lead | For a generation the rolls will be first in the court |
| `the_readers_lead` | The Readers Lead | For a generation the omens will be first in the court |
| `the_generals_saraun` | The Saraun Among the Spears | The Saraun goes out with the host and sleeps among the tents |
| `the_scribal_state` | The Scribal State | Every office of the realm is now an examination at Luin-eth |
| `the_steam_oracle` | The Steam Oracle | The readers say they can see a season ahead in the white over the water |
| `grain_for_both_sides` | Grain for Both Sides | The wells burn in the west, and both sides of the quarrel are hungry |
| `the_granary_barges` | The Granary Barges | A new fleet of flat barges carries grain down the Lake Road by contract, and Mora's eel-sellers hitch rides on the empty ones coming home |
| `clean_hands` | Clean Hands | Neither side of the quarrel can say that Ostoroth cheated it |
| `the_lanterns_name` | The Lantern's Name | A crown that lends its lantern's name to one side makes that side's war holy |
| `the_lake_road_charter` | The Lake Road's Charter | The charter of the Lake Road has passed between two great crowns for a generation |
| `a_fort_facing_the_rise` | A Fort Facing the Rise | The old fort on the northern rise was lost for want of water, not of spears |
| `grain_for_the_king` | Grain for the King | The court will not kneel to the new King of the East |
| `the_canal_rolls` | The Canal Rolls | The rolls of the Ithar plain list every ditch that was ever dug and every one that silted |
| `the_great_cut_kept` | The Great Cut Kept | Theodar the Digger joined the Ithar to the lake |
| `the_lock_keepers_ledger` | The Lock-Keepers' Ledger | The lock-keepers west of the lake owe money to half the realm |
| `the_locks_of_chaelis` | The Locks of Chaelis | The locks of Chaelis come back into the rolls |
| `the_deed_of_1206` | The Deed of the Silting Year | A deed of the year the plain silted names Saelia as ours |
| `the_weighers_ruling` | The Weighers' Ruling | The weighers of the East will say whose the shore is |
| `rift_wine_tithe` | The Rift Wine Tithe | Wine goes down to the elves past the Narrows' toll |
| `the_hostage_school` | The Hostage School | Ithmar's heir is taught his letters at Luin-eth, as his grandfather was |
| `the_heir_kept` | The Heir Kept | The heir is raised a scribe among scribes, and when he goes home he will rule as he was taught |
| `the_heir_sent_home` | The Heir Sent Home | The heir is ransomed home with presents and his tutors' blessing |
| `the_salt_tax` | The Salt Tax | Aiseth's guilds sell salt without a scribe at the scales |
| `the_provosts_freedom` | The Provost's Freedom | Aiseth's Provost is confirmed in the way his guilds chose him |
| `three_harvests_repaid` | Three Harvests Repaid | Mora paid three harvests of grain for its freedom |
| `the_canal_saraunate` | The Canal Saraunate | The locks, the shore, the salt, the cedar rafts and the singers' lake: most of what the Second Age held is on the rolls again |
| `the_empty_line` | The Empty Line | The old Bridge Kingdom's line of heirs ends in an empty place, and two realms claim it |
| `scribes_to_porrenva` | Scribes to Porrenva | A mission of scribes is sent to the archives of Alerhia to copy whatever mentions the Eastern Stair |
| `a_marriage_into_porria` | A Marriage into Porria | A match is offered to the house of Porria |
| `liotus_courted` | Liotus Courted | There is a third claimant, small and poor, whom nobody has bothered to please |
| `the_ithar_mouth` | The Ithar's Mouth | The river reaches the sea through the Narrows, and its mouth belongs to the ferry-lords |
| `fosoco_by_marriage` | Fosoco by Marriage | The ferry-lords of Delbiz are offered a daughter of the lake and the right to keep their ferries as long as the Ithar flows |
| `fosoco_by_force` | Fosoco by Force | Ferries can be taken by boats full of spearmen as well as by marriage |
| `the_bridge_kingdoms_title` | The Bridge Kingdom's Title | The heralds proclaim the title of the Eastern Stair at every quay |
| `tarkia_restored` | Tarkia Restored | From Nethisar to the Narrows the old title is written out whole, with no empty place left in it |
| `the_letter_at_the_crowning` | The Letter at the Crowning | At every crowning a sealed letter arrives from the exiled Elder Line, claiming the lake |
| `the_steered_lantern` | The Steered Lantern | The Elder Line says that the first lantern was pushed by a hand under the water |
| `poison_for_ammethar` | Poison for Ammethar | A cup is sent to the hill-fort where the exiled Eldest keeps his court |
| `the_elder_line_reconciled` | The Elder Line Reconciled | The exiles are brought home with honours, given houses on the reed islands, and asked to teach their rite |
| `hesilek_bound` | Hesilek Bound | The Hesmar clan that takes our pay is asked to swear for it |
| `the_canal_frontier` | The Canal Frontier | Where the ditches end and the grass begins, a line of small forts is built |
| `hire_a_zek` | Hire a Zek | A zek of the grass will ride for whoever pays him, for one war |
| `out_of_the_coalition` | Out of the Coalition | The courts of the East gather ships to cross the Rift |
| `our_court_kneels_to_no_god` | Our Court Kneels to No God | A king in the East asks the lake's son to kneel to another god |
| `faith_in_the_deliverers_friends` | Faith in the Deliverer's Friends | The Saraun kneels |
| `count_the_temple_gold` | Count the Temple Gold | The Deliverer's houses lend at half the price of anyone else |
| `the_temples_licensed` | The Temples Under Seal | No temple may lend without a scribe's seal, and no seal is given to a loan that binds the crown |
| `vindicated` | Vindicated | The King of the East is dead, and the courts that knelt to him look about for friends who did not |
| `the_house_marches` | The House Marches | War has come to the lake |
| `the_ithar_fleet` | The Ithar Fleet | Every barge on the river is a transport and every ferry a gunwale |
| `the_lids_avenged` | The Lids Avenged | The old War of the Lids is remembered in the House's songs, and the northern rise is named in the muster |
| `the_great_cut_defended` | The Great Cut Defended | The lock-gates can be opened as well as shut |
| `peace_by_grain` | Peace by Grain | There is no war a hungry enemy will not end for bread |
| `the_pieces_bought` | The Pieces Bought | A broken crown sells what it cannot hold |
| `the_dominions_debris` | The Dominion's Debris | The courts that knelt to the dead King are the poorest of all, and the most eager to sell |
| `the_empty_line_contested` | The Empty Line Contested | A tribunal is named to hear both heirs of the Bridge Kingdom |
| `the_dry_decade` | The Dry Decade | The lake falls by a man's height and the plain cracks |
| `the_second_cut` | The Second Cut | The scribes propose a new canal into the grass, longer than the Great Cut |
| `the_plough_defended` | The Plough Defended | The canal-guard takes up its posts along the new cut, and the surveyors sleep with spears by their beds |
| `tribute_of_the_plain` | Tribute of the Plain | The war of the plough ends the way wars of the grass end, with somebody paying somebody to go away |
| `the_granary_plain` | The Granary Plain | The new fields along the cut yield twice what the clerks dared to write down |
| `the_lake_crown` | The Lake Crown | Let the rim fall away |
| `the_quiet_centuries` | The Quiet Centuries | No war on the lake's rim is any business of ours |
| `the_breath_below` | The Breath Below | Something stirs under the water that the singers of Mora have been hushing for an age |
| `the_song_paid_for` | The Song Paid For | If Mora's singers hold the water quiet, then the water is worth paying them for |
| `the_cedar_stair` | The Cedar Stair | Past the cedar valleys of Grova a stair goes down to the far sea, where strange ships come in with the spring |
| `the_far_coast_quays` | The Far Coast's Quays | A quay is built at the foot of the stair, and a scribe is sent to sit at it with his scales |
| `a_guest_at_orsevel` | A Guest at Orsevel | The West binds itself again at Orsevel |

Decision and category sprites in use (defined in the mod's existing `.gfx` files): `GFX_idea_zin_banner_league`, `GFX_idea_zin_book_lore`, `GFX_idea_zin_camel_rider`, `GFX_idea_zin_canal_lock`, `GFX_idea_zin_censer`, `GFX_idea_zin_coin_chest`, `GFX_idea_zin_council_table`, `GFX_idea_zin_feast_table`, `GFX_idea_zin_granary`, `GFX_idea_zin_heir_rolls`, `GFX_idea_zin_hymn_choir`, `GFX_idea_zin_lantern_chain`, `GFX_idea_zin_market_stalls`, `GFX_idea_zin_miracle_light`, `GFX_idea_zin_olive_branch`, `GFX_idea_zin_quarry_stone`, `GFX_idea_zin_ring_doors`, `GFX_idea_zin_scout_lantern`, `GFX_idea_zin_scroll_sealed`, `GFX_idea_zin_sword_shield`, `GFX_idea_zin_toll_house`, `GFX_idea_zin_two_crowns`, `GFX_idea_zin_university_hall`.

## Future work and ideas

- A third road holder in `zin_east`, so Ostoroth's charter is recorded by the mechanic.
- Fill Chaelis, Saelia, Aiseth, Ithmar, Hesilek and Grova in the pending table when roster v2 adds them.
- A Saraun character and a House field marshal once their portraits exist.
- Flag art for the Canal Saraunate, Tarkia and the Lantern Realm.

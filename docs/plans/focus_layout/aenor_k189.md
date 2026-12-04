# Aenor's focus tree: the layout pass and the icon audit (K189, 18 November 2026)

**Disposition (23 November 2026):** implemented: Aenor's layout (533955ba3) and the K189 method, written into the `hoi4-focus-trees` skill as its placement steps (ccf5fda08); the other notes in this folder record the trees laid out the same way.

The owner on the render: "the layout and connections look messy, and some icons are off". The lead's aims: every route a compact block under its root; the crisis and succession parts as clear blocks under what unlocks them; no connector longer than three rows through empty space; short cross-links; fans centred; the canvas no wider than before.

## Layout (commit 533955ba3)

The positions live in `docs/design/focus/aenor.json` and in the spec table `docs/specs/05_focus_trees/major/aenor.md`, which `focus_major_a.test.mjs` checks against each other. The scratch script that wrote them is in this session's scratch folder (`C:/zr3/court_ck/aenor_layout.mjs`). Prerequisites, exclusions, rewards, AI and text are unchanged.

| Block | Columns | Rows | Content |
| --- | --- | --- | --- |
| The Golden Court | 0 to 9 | 0 to 10 | sale or audit, the four court lines, the Crown's Purse; the jubilee or the reform side by side under it; the two court succession camps (Poison in the Cup, the Regency of Gold) under it as two fans |
| The Oaths of the Lost Cause | 8 to 17 | 0 to 5 | the League, the Frontier and the Scholars; the Shield of the Oath; the Lost Cause Reborn under both its parents |
| Aenor Beset | 11 to 19 | 7 to 12 | the War of the Last Crowns. It has no prerequisite (the world's war flags open it), so it is a block of its own, set under the short Lost Cause route |
| The Great Lake Ports | 19 to 23 | 0 to 6 | three lanes (roads, the fleet, the charters) meeting in a Kingdom of Plenty |
| The Oath of Parim | 25 to 31 | 0 to 9 | the moot and its exclusive charters, the envoys; the Dominions' camp (the Oath of Equals) under the Peoples of the Oath |
| The Temples of the Deliverer | 32 to 38 | 0 to 10 | One Faith straight under the Seals it needs, its exclusive partner beside it; the Faithful's call for the heir under the Feast between them |
| The Royal Army | 40 to 46 | 0 to 8 | the exclusive commissions, the Wall; the Captains' camp (the Abandoned Throne) under the King's Host |

**Inspect.** Before: verdict review, score 94, 42 by 14 columns and rows, a connector of 5 rows, 7 crossings, a fan 2.5 columns off its parent, 4 pairs of merged bars. After: verdict **pass**, score **100**, 47 by 13, no long connector, the tallest connector 3 rows, every fan centred within a column.

**Not met in the first pass: the width** (met in the second pass, below). The canvas is 47 columns, not 42. Six routes side by side need 7, 9, 5, 7, 5 and 7 columns at the 2-column spacing the tool requires, which is 40 columns of plaques and 45 with the gaps between them. The old tree fitted 42 only by letting the lower half float as islands. The only narrower layouts move a whole route off the top row, where its root would float mid-canvas.

**Links I would question (not changed).**
- `selen_accord` takes `charters_renewed` or `royal_envoys`; `peoples_of_the_concord` takes `selen_accord` or `concord_levies`. Each crosses between the moot's and the envoys' lanes. This is intended, but it is the busiest corner of the Oath block.
- `shield_of_the_concord` needs one of the League's pair and one of `black_ships` / `southern_warnings`, which makes four dotted links into one focus.
- `aenor_beset` has no prerequisite, so no layout can tie it to a parent. A Focus Navigation shortcut to it would help.

## Second pass: 41 columns (the lead, 18 November 2026)

The lead asked for the tree again by the method the later trees settled on, at 42 columns or fewer, without bringing back islands or long verticals.

- **What moved.** The Great Lake Ports (the Wealth of the Realm) is the one start route that ends in no other route and is short enough to stand under another. It moved under the Oaths of the Lost Cause, to columns 11 to 15 and rows 7 to 13. Aenor Beset, which stood there, moved under the Royal Army, to columns 32 to 40 and rows 10 to 15: the army's route ends on row 8, and the crisis it fights follows it. The Oath of Parim, the Temples and the Royal Army closed up by six columns. No block changed inside.
- **Size.** 41 by 16 against 47 by 13. The game-style render is 4131 by 2204 px against 4707 by 1814 px: about 2.6 screens wide at 1600 by 900 against 2.9, and three rows deeper.
- **Inspect.** Verdict pass, score 100, before and after. The inspector's notes are the same eight before and after, all inside blocks this pass did not touch: four lines it reads as passing a plaque (the Crown's Purse to its two succession camps past the Jubilee and the Reform, the Royal Envoys to the Accord with Selen past the Isle of Asgard, the King's Host to the Abandoned Throne past Restore by Force), three crossings that the prerequisites force, and one detour.
- **Why not narrower.** The five top-band blocks need 41 columns: the Court and the Lost Cause already share two columns, and every other block has one free column beside it.
- **What stops fewer rows.** The ports are seven rows deep and can only start on row 7, under the Lost Cause, the one route that ends by row 5. Aenor Beset is six rows deep and starts on row 10, under the Royal Army.

## Third pass: the lines the inspector reads as passing a plaque (the lead, 18 November 2026)

The lead asked for the four lines to be taken on block by block, and for a block to stay as it is if the cure reads worse than the line.

- **The Crown's Purse and its two camps: cured.** Poison in the Cup and the Regency of Gold came up one row, beside the exclusive Golden Jubilee and Reform the Court, so the Purse's four children stand on one row under one bar. The camps' own focuses came up a row with them, and the Court is one row shorter (rows 0 to 9).
- **The King's Host and the Abandoned Throne: cured.** Restore the Charters by Force stands straight under the King's Host. The Host's line to the Abandoned Throne now drops two columns clear of Restore on one side and of Mobilise the Realm on the other.
- **The Royal Envoys and the Accord with Selen: left as it is.** The Envoys' line to the Accord drops between the Charters of Parim Renewed and the Isle of Asgard, one column from each. It does not cross either plaque: at the game's spacing it clears each label by about 17 px. Giving it a clear column on both sides needs two more columns in the Oath's block, which would make the tree 43 columns wide, over the 42 the lead set. The other cures put a leaf under a focus that is not its parent.
- **Inspect.** Verdict pass, score 100, 41 by 16. The two notes on the Purse are gone. The inspector still notes the King's Host line, because its check and the game draw a line that spans two rows differently: the game runs the bar just below the parent and drops down the child's column (seen in the lead's capture of this tree, where the Purse's bar wraps round the Jubilee and the Reform), while the inspector's check follows the parent's column down. The renderer draws it as the game does. This is reported to the tools worker.

## Icon audit

Frame forms are read from the icons: **gold** (gilded round, wreath or spiked), **shield** (heraldic), **plaque** (gilded square, arch or scroll), **stone** (a grey stone disc). Count: gold 68, shield 26, plaque 30, stone 6. Reading: yes 107, weak 21, no 2.

**The frames follow no rule.** Every route mixes gold, shield and plaque. Political focuses use all three, and so does the army. The six grey stone discs are the plain outliers: no other focus uses them, and they look like a different game:
- 61, Pacify the Bloody Forest;
- 73, The King's Host;
- 79, The Oath of Equals;
- 112, The Wall Holds;
- 122, A Common Cause;
- 126, The Last Stand of the Middle Kingdom.

A rule would be one frame form for every focus icon of the tree, or one per route. Which is a decision for the lead and the owner.

**Off and weak icons:**
- **No:** 26, Dismiss the Flatterers (a wheel and a door); 35, The Golden Charters (a mill wheel).
- **Weak:** see the table. Twins: 34 and 33 (ships), 120 and 78 (drum and spears), 102 and 17 (keys), 117 and 80 (antlers), 72 and 71 (lamp).

| # | Key | Title | Filter | Frame | Reads | Note |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `the_golden_court` | The Golden Court | political | gold | yes |  |
| 2 | `oaths_of_the_lost_cause` | The Oaths of the Lost Cause | political | plaque | yes |  |
| 3 | `great_lake_ports` | The Great Lake Ports | industry | plaque | yes |  |
| 4 | `middle_kingdom_concord` | The Oath of Parim | political | gold | yes |  |
| 5 | `temples_of_the_deliverer` | The Temples of the Deliverer | stability | plaque | yes |  |
| 6 | `royal_army` | The Royal Army of Aenor | army | shield | yes |  |
| 7 | `sale_of_offices` | The Sale of Offices | political | gold | yes |  |
| 8 | `audit_treasury` | Audit the Royal Treasury | political | gold | yes |  |
| 9 | `kings_league` | The King's League | political | gold | yes |  |
| 10 | `frontier_companies` | The Frontier Companies | political | gold | weak | a lantern and an axe; nothing of a company |
| 11 | `scholars_of_the_cause` | The Scholars of the Cause | political | gold | yes |  |
| 12 | `roads_of_parim` | The Roads of Parim | industry | gold | weak | a stone tower, no road |
| 13 | `lake_shipwrights` | Lake Shipwrights | industry | gold | yes |  |
| 14 | `market_charters` | Market Charters | industry | gold | weak | a red cloth bolt; no charter or market |
| 15 | `convene_the_concord` | Convene the Oath Moot | political | plaque | yes |  |
| 16 | `royal_envoys` | Royal Envoys to the Dominions | political | shield | yes |  |
| 17 | `merovans_seals` | The Keeper's Seals | stability | plaque | yes |  |
| 18 | `temple_schools` | The Temple Schools | stability | gold | yes |  |
| 19 | `houses_of_the_first_light` | The Houses of the First Light | stability | gold | yes | shared general_ file |
| 20 | `commissions_for_sale` | Commissions for Sale | army | gold | yes |  |
| 21 | `commissions_by_merit` | Commissions by Merit | army | shield | weak | a scroll on a shield, close to Commissions for Sale |
| 22 | `great_wall` | The Great Wall of Aenor | army | shield | yes |  |
| 23 | `gilded_halls` | Gild the Halls of Parim | political | gold | yes |  |
| 24 | `merchant_princes` | The Merchant Princes | political | gold | weak | a sealed scroll; nothing of merchants |
| 25 | `honest_ledgers` | Honest Ledgers | political | gold | yes |  |
| 26 | `dismiss_flatterers` | Dismiss the Flatterers | political | gold | no | a wheel and a door: does not read as dismissing anyone |
| 27 | `triumph_of_the_league` | A Triumph for the League | political | shield | yes |  |
| 28 | `honorary_crowns` | Honorary Crowns | political | gold | yes |  |
| 29 | `rangers_of_selen` | The Rangers of Selen | political | gold | yes | shared general_ file |
| 30 | `watchers_on_the_wall` | Watchers on the Wall | political | plaque | yes |  |
| 31 | `old_genealogies` | The Old Genealogies | political | plaque | yes |  |
| 32 | `canal_works` | The Canal Works | industry | gold | yes |  |
| 33 | `lake_fleet` | The Lake Fleet | industry | plaque | yes |  |
| 34 | `sea_trade` | Trade Across the Sea | industry | plaque | weak | a ship in a frame, a twin of The Lake Fleet |
| 35 | `golden_charters` | The Golden Charters | political | shield | no | a water wheel: reads as a mill, not charters |
| 36 | `charters_renewed` | The Charters of Parim Renewed | political | gold | yes |  |
| 37 | `asgard_isle` | The Isle of Asgard | political | shield | yes |  |
| 38 | `wall_charter` | The Wall Charter | political | plaque | yes |  |
| 39 | `blessed_crown` | The Blessed Crown | stability | gold | weak | a lamp in a sun; no crown |
| 40 | `birth_rolls` | The Birth Rolls | stability | plaque | yes |  |
| 41 | `royal_almoners` | The Royal Almoners | stability | gold | yes |  |
| 42 | `drill_fields` | The Drill Fields | army | shield | yes |  |
| 43 | `golden_guard` | The Golden Guard | army | gold | yes |  |
| 44 | `wall_garrisons` | Garrisons of the Wall | army | shield | yes |  |
| 45 | `coastal_watch` | Watch on the Coasts | army | shield | weak | a horn and a helmet; no coast |
| 46 | `royal_triumph` | A Royal Triumph | political | gold | yes |  |
| 47 | `golden_tribute` | The Golden Tribute | political | plaque | yes |  |
| 48 | `royal_mint` | The Royal Mint | political | gold | weak | scales; a mint is coins and dies |
| 49 | `court_of_accounts` | The Court of Accounts | political | gold | yes |  |
| 50 | `black_ships` | The Black Ships | political | plaque | yes |  |
| 51 | `southern_warnings` | Heed the Southern Warnings | political | gold | yes |  |
| 52 | `the_kings_tasters` | The King's Tasters | political | plaque | yes |  |
| 53 | `royal_foundries` | The Royal Foundries | industry | gold | yes |  |
| 54 | `guild_halls` | The Guild Halls | industry | gold | yes |  |
| 55 | `eastern_caravans` | The Eastern Caravans | industry | gold | yes |  |
| 56 | `concord_levies` | The Oath Levies | political | gold | yes |  |
| 57 | `selen_accord` | An Accord with Selen | political | plaque | yes |  |
| 58 | `kingson_gate` | The Gate of Kingson | political | shield | yes |  |
| 59 | `feast_of_the_deliverer` | The Feast of the Deliverer | stability | gold | yes |  |
| 60 | `new_doctrine` | A New Doctrine of War | army | gold | yes |  |
| 61 | `pacify_bloody_forest` | Pacify the Bloody Forest | annexation | stone | weak | grey stone disc of thorns; the frame of no family |
| 62 | `strait_fortresses` | Fortresses on the Strait | army | shield | yes |  |
| 63 | `crown_purse` | The Crown's Purse | political | gold | yes |  |
| 64 | `shield_of_the_concord` | The Shield of the Oath | political | gold | yes |  |
| 65 | `the_hidden_hand` | The Hidden Hand | political | plaque | yes |  |
| 66 | `proof_of_blood` | Proof of Blood | political | gold | weak | a quill; nothing of blood or lineage |
| 67 | `arsenals_of_parim` | The Arsenals of Parim | industry | gold | yes |  |
| 68 | `universities` | The Universities of Parim and Selen | industry | gold | yes |  |
| 69 | `tribute_roads` | The Tribute Roads | political | gold | yes |  |
| 70 | `peoples_of_the_concord` | The Peoples of the Oath | political | plaque | yes |  |
| 71 | `one_faith_one_realm` | One Faith, One Realm | stability | gold | yes |  |
| 72 | `kings_own_counsel` | The King's Own Counsel | stability | plaque | weak | an arch with a lamp, close to One Faith |
| 73 | `kings_host` | The King's Host | army | stone | yes | grey stone disc with a horse banner; the frame of no family |
| 74 | `golden_jubilee` | The Golden Jubilee | political | plaque | yes |  |
| 75 | `reform_the_court` | Reform the Court | political | gold | yes |  |
| 76 | `lost_cause_reborn` | The Lost Cause Reborn | political | shield | yes |  |
| 77 | `kingdom_of_plenty` | A Kingdom of Plenty | industry | gold | yes |  |
| 78 | `common_army` | The Common Army of the Oath | political | shield | yes |  |
| 79 | `concord_of_equals` | The Oath of Equals | political | stone | yes | grey stone disc with a round table; the frame of no family |
| 80 | `king_without_a_house` | Call the Heir | army | gold | weak | a tent in antlers; no heir |
| 81 | `restore_by_force` | Restore the Charters by Force | political | gold | yes |  |
| 82 | `mobilise_the_realm` | Mobilise the Realm | manpower | gold | yes |  |
| 83 | `poison_in_the_cup` | Poison in the Cup | political | plaque | yes |  |
| 84 | `regency_of_gold` | The Regency of Gold | political | gold | yes |  |
| 85 | `kingdoms_armouries` | The Kingdom's Armouries | industry | gold | yes |  |
| 86 | `concord_reborn` | The Oath Reborn | political | gold | yes |  |
| 87 | `speakers_council` | The Speakers' Council | political | plaque | yes |  |
| 88 | `letters_to_the_free` | Letters to the Free Dominions | political | gold | yes |  |
| 89 | `son_of_ein` | The Hailed King's Claim | army | gold | yes |  |
| 90 | `men_of_selen` | The Men of Selen | army | shield | yes | shared general_ file |
| 91 | `abandoned_throne` | The Abandoned Throne | political | gold | yes |  |
| 92 | `arrest_the_chancellor` | Arrest the Keeper of Seals | political | gold | yes |  |
| 93 | `seize_the_ledgers` | Seize the Houses' Ledgers | political | plaque | yes |  |
| 94 | `buy_the_captains` | Buy the Captains | political | gold | yes |  |
| 95 | `ledger_of_heirs` | The Ledger of Heirs | political | plaque | yes |  |
| 96 | `aenor_beset` | Aenor Beset | army | shield | yes |  |
| 97 | `common_defence` | A Common Defence | political | shield | yes |  |
| 98 | `equal_tolls` | Equal Tolls | political | shield | weak | a locked chest; tolls are a gate or scales |
| 99 | `call_the_free_peoples` | Call the Free Peoples | army | shield | yes |  |
| 100 | `light_of_glo` | The Light of Glo | army | plaque | yes | a mossy stone circle: its own form, but reads |
| 101 | `no_crown_by_force` | No Crown Taken by Force | army | gold | weak | a book with a crown; nothing of refusing force |
| 102 | `the_captains_rule` | The Captains' Rule | political | plaque | weak | keys on a cushion, close to The Keeper's Seals |
| 103 | `open_temple_vaults` | Open the Temple Vaults | political | plaque | yes |  |
| 104 | `the_kings_war` | The King's War | political | shield | yes |  |
| 105 | `the_loyal_clergy` | The Loyal Clergy | political | plaque | yes |  |
| 106 | `a_golden_peace` | A Golden Peace | political | shield | weak | a horn and a chest; nothing of peace |
| 107 | `crush_the_pretenders` | Crush the Pretenders | political | shield | yes |  |
| 108 | `gold_for_the_dominions` | Gold for the Dominions | political | gold | yes |  |
| 109 | `hold_the_western_shore` | Hold the Western Shore | army | gold | yes |  |
| 110 | `the_strait_betrayed` | The Strait Betrayed | army | shield | yes |  |
| 111 | `against_the_deathless` | Against the Deathless Dead | army | gold | yes |  |
| 112 | `the_wall_holds` | The Wall Holds | army | stone | yes | grey stone disc of a shield wall; the frame of no family; shared general_ file |
| 113 | `the_southern_front` | The Southern Front | army | shield | yes |  |
| 114 | `league_of_free_crowns` | The Open Oath | political | gold | yes |  |
| 115 | `the_last_alliance` | The Last Alliance of Men | army | gold | yes |  |
| 116 | `dragon_banner` | The Dragon Banner | army | gold | yes |  |
| 117 | `send_for_the_stranger` | Send for the Stranger | political | gold | weak | a lantern in antlers; nothing of the stranger, close to Call the Heir |
| 118 | `golden_king_reborn` | The Golden King Reborn | political | plaque | yes |  |
| 119 | `treasury_of_war` | The Treasury of War | political | gold | weak | a forge with a sword; a treasury is gold |
| 120 | `levy_of_the_lake` | The Levy of the Lake | army | gold | weak | a drum with spears, a twin of The Common Army of the Oath |
| 121 | `fortress_parim` | Fortress Parim | army | gold | yes |  |
| 122 | `a_common_cause` | A Common Cause | army | stone | yes | grey stone disc of a signpost; the frame of no family |
| 123 | `the_concord_stands` | The Oath Stands | political | shield | yes |  |
| 124 | `retake_parim` | Retake Parim | annexation | shield | yes |  |
| 125 | `crown_kept_for_no_king` | A Crown Kept for No King | political | gold | weak | a helmet and a cloth; no crown kept |
| 126 | `last_stand` | The Last Stand of the Middle Kingdom | army | stone | yes | grey stone disc of a walled city; the frame of no family |
| 127 | `treaties_not_conquest` | Treaties, Not Conquest | political | gold | yes |  |
| 128 | `the_people_choose` | The People Choose Their King | army | plaque | yes |  |
| 129 | `a_kingdom_of_ruins` | A Kingdom of Ruins | political | gold | yes |  |
| 130 | `the_fourth_age_ends` | The Fourth Age Ends | political | plaque | yes |  |

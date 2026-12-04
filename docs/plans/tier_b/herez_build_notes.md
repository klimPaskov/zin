# Herez: build notes

The design, every focus and the deviations from it are in [herez.md](herez.md) (sections 10 to 14). The tree is `docs/design/focus/regional_herez.json` and its decisions are the `regional_herez` group of `tools/content/data/decisions_regional.json`. Built on 4 December 2026; not yet applied or built in full.

## Icons

Every focus, spirit and decision uses a catalog key or an existing sprite, so nothing is missing in the build. Per-focus badges are wanted in the Aenor cut-out style (K195). Frame families by branch for `data/focus_badges.json`, men's metals:

| Branch head | Family | Branch |
| --- | --- | --- |
| `the_southern_marches` | court | the key and the march |
| `march_wardens` | war | the pass |
| `friends_across_the_border` | court | Mirolon and the Long Fire |
| `the_midwinter_walk` | old | the barrow-king and the walk |
| `the_gate_church` | faith | the gate-church oath |
| `the_marcher_lords` | court | the march grows |
| `the_key_is_ours` | war | the key taken for ourselves |
| `the_storm_breaks` | war | the march at war |
| `the_gate_of_the_hunt` | old | the Fifth Age: the hunt |

Per-focus picture keys are `regional_herez__<key>` (sprite `GFX_focus_zin_regional_herez__<key>`); subjects for each:

| Key | Name | Subject from the description |
| --- | --- | --- |
| `the_southern_marches` | The Iron Key | Edran gave Herez an iron key to the South Pass, and every Marcher-Lord since has sworn on it in the gate-church at Arvez |
| `march_wardens` | The Pass Guard | Every second son of the march goes up to the Pass Guard |
| `the_gate_church` | The Gate-Church Oath | The lord kneels on the cold stone before the key and swears that no enemy of the march shall pass while he lives |
| `every_second_son` | Every Second Son | The muster rolls are written house by house, and the second sons are counted before they can walk |
| `the_lords_hall` | The Hall of Hezar | The house of Hezar keeps open hall at Arvez through the winter |
| `the_key_in_the_door` | The Key in the Door | The great lock of the gate-towers is greased for the first time in a generation |
| `the_eastern_forts` | The Eastern Forts | On the downs stand stone forts that the eastern raiders built when they held the march, and every grandfather told his grandsons never to sleep in them |
| `close_the_pass_early` | Close the Pass Early | Believe the beacons before they are proven and bar the road now |
| `trust_the_oath` | Trust the Oath | The road stays open and the carts roll to Parim |
| `the_closed_gate` | The Gate Stays Shut | A shut gate needs walls on both sides of it, or it is only a door in a field |
| `the_goat_tracks` | The Goat-Tracks | Goods go round the shut gate on men's backs, by paths that only the shepherds know |
| `the_keys_toll` | The Key's Toll | The key opens the road, and it can also set a price on it |
| `a_key_kept_cold` | A Key Kept Cold | Whatever Parim writes, the key stays in the gate-church and the road stays shut |
| `the_wagon_road` | The Wagon Road to Parim | The pass road is paved where the carts break their wheels and widened where two carts meet |
| `the_wall_across_the_pass` | The Wall Across the Pass | Between the two gate-towers a curtain wall is raised, higher than any siege ladder the south has built |
| `the_toll_charter` | The Toll Charter | Parim's clerks put the toll in writing, with its rates, its exemptions and the share that goes to the Oath's purse |
| `southern_shield_of_the_concord` | The Southern Shield of the Oath | Herez is named, in the Oath Moot's roll, the Southern Shield of the Oath |
| `friends_across_the_border` | Friends Across the Border | Mirolon's envoys pass through Herez on the way to Parim and back, laughed at at every stop but the marcher lords' |
| `hear_the_mirolonese` | Hear the Mirolonese | The marcher lords sit through Mirolon's long warnings without once checking the hour |
| `the_grey_hills_beacon` | The Beacon on the Grey Hills | A pyre of pitch and old timber is built on the highest of the Grey Hills, with a watch that sleeps in turns |
| `relay_to_parim` | Send the Fire North | A fire seen at Arvez shall be seen at Parim, whatever the court there thinks of fires |
| `hold_the_fire` | Hold the Fire Here | Herez will wake itself and let Parim sleep |
| `shelter_for_mirolon` | Shelter for Mirolon | The marcher lords open their halls to Mirolon's exiled court, should it ever need them |
| `a_pass_for_the_heron` | A Pass for the Watch | The Heron Watch may march through the Grey Hills with their pikes uncased |
| `a_league_of_the_south` | A League of the South | Herez, Mirolon and the garrisons of the pass bind themselves against whatever comes up the southern road |
| `the_fires_proven` | The Fires Were True | The dust on the road is a host, as the towers said |
| `the_midwinter_walk` | The Midwinter Walk | Each midwinter the barrow-king walks the border of the march with his guard behind him, and looks at Arvez as though it were still his |
| `bread_and_salt` | Bread and Salt | A loaf and a bowl of salt are set on the boundary stone, as the shepherds of the hills have always done |
| `bar_the_road` | Bar the Road | Iron stakes go into the boundary road, and the Pass Guard stands behind them with torches |
| `the_priests_go` | A Priest Goes to the Walk | Each midwinter one priest of the Twelve walks out to meet the dead with a lamp and nothing else |
| `the_midwinter_court` | The Midwinter Court | The march sits in open court on the longest night, with the bread on the table and the shepherds' elders beside the lords |
| `the_barrow_roads` | Watch the Barrow Roads | The roads the dead use are mapped and watched, and a fort is raised where two of them cross |
| `the_priests_notes` | The Priests' Notes | What the priests saw at the walk is copied into one book, in their own words and in order |
| `what_binds_the_king` | What Binds the King | A dead king does not walk for nothing |
| `the_old_rolls` | The Rolls of the Kalioth | The Kalioth fought him and could not end him, but they wrote down why |
| `a_treaty_with_the_dead` | A Treaty with the Dead | With his name known, the king can be spoken to as a king |
| `the_walk_against_our_enemy` | The Walk Against Our Enemy | The king owes the march nothing, but he can be made to owe it one walk |
| `the_king_lies_down` | Lay the King Down | The name is spoken at the barrow's mouth, and the oath that held him is broken stone by stone |
| `the_midwinter_fire` | The Midwinter Fire | The longest night is kept at Arvez with fires on every tower, and for once nobody watches the boundary road |
| `the_marcher_lords` | The Marcher Lords | The marcher lords hold their castles by ancient right and their opinions by habit |
| `the_lords_council` | The Company's Roll | The Klungori Guard keeps its roll at the foot of the pass, unpaid since the crown forgot it |
| `the_pay_chest` | The Pay Chest | The march sends a chest of coin down to the Guard with the arrears counted to the last month |
| `the_guard_sworn` | The Guard Sworn to the Key | The captains are asked to swear on the iron key, as the Marcher-Lord does |
| `the_second_wall` | The Second Wall of the Pass | The Guard's forts at the western foot and the march's towers above are tied by one signal and one rota |
| `watching_the_warrens` | Watch the Warrens | The goblin warrens under the range open and close with the seasons |
| `warrens_under_the_range` | Warrens Under Our Own Hills | Some of the mouths open under the march's own land |
| `the_wage` | The Wage of Skurmoroth | The orc bands of the southern pastures say the land was an old wage never paid out |
| `the_wage_charter` | The Chartered Herd | The pastures are written down as theirs, by charter, in return for their oath and their peace |
| `the_pastures_claim` | The Pastures Are Ours | No orc holds a wage over land the march has grazed |
| `the_nine_valleys` | The Nine Valleys | Doravel's Moot of the Nine Valleys is offered the march's protection against the dead and the living |
| `the_march_charter` | The March of the Key | The Grey Hills, the pass and the Guard's land can be written down as one march with one key |
| `the_grey_hills_ours` | The Grey Hills Are Ours | Whoever holds the Grey Hills holds the road |
| `the_crowns_armoury` | Arms from Parim | The first carts of bloom iron come up the pass road under the seal of the Oath, with Parim's smiths walking beside them |
| `the_march_before_the_moot` | The March Before the Moot | The lord of Herez stands before the moot and says what the march sees from its towers |
| `the_key_sworn_anew` | The Key Sworn Anew | The lord lays both hands on the iron key at the gate-church door and swears again before smiths and lords |
| `a_crown_garrison` | A Crown Garrison | Crown companies march up to stand on the walls beside the Pass Guard |
| `the_wardens_stay_marcher` | Our Own Wardens | A warden born under the pass keeps his own tower with his own spear |
| `the_southern_door_holds` | The Southern Door Holds | The pass walled in stone from the church door to the last cairn |
| `the_key_is_ours` | The Key Is Ours | Herez was given the key, not lent it |
| `the_black_toll` | The Toll on Every Army | Any army may cross, for a price paid in advance |
| `a_parley_with_the_south` | A Parley with the South | Riders go down the southern road with a white pennon to ask what the south would pay for a quiet pass |
| `neither_side` | Neither Side of the Pass | The march will not sell the road and will not give it away |
| `the_open_gate` | The Gate Opened South | The lord has given the south its road in return for the march's peace |
| `walls_on_every_side` | Walls on Every Side | If the march trusts no one, it must be able to stand against anyone |
| `before_the_key` | The Lord Before the Key | The priests call the lord to the gate-church to answer for the oath |
| `the_free_march` | The Free March of the Key | Herez calls itself free, with its own key on its own banner and no seat in anyone's Moot |
| `the_storm_breaks` | The Storm Breaks | The dust on the horizon is a host, and it is marching north |
| `call_the_concord` | Call the Oath | Riders go to every realm of the Oath with the same message: the south is moving and the march cannot hold alone |
| `hold_every_ford` | Hold Every Ford | Every river crossing is trenched, staked and manned |
| `the_key_carried_away` | The Key Carried Away | The key goes north in a saddle-bag with the Marcher-Lord riding beside it |
| `no_ford_without_a_fort` | No Ford Without a Fort | Stone follows the stakes |
| `the_last_muster` | The Last Muster at Arvez | Old men and second sons stand in the same rank for one night |
| `the_court_in_exile` | The Court in Exile | The march's court sits in a northern guest-hall, with the key on a table and a roll of its own men fighting elsewhere |
| `the_hills_resist` | The Hills Resist | The enemy holds the towers, but not the hills |
| `ask_the_barrow_king` | Ask the Barrow-King | A priest goes to the barrow with the march's last bread and asks the dead king to look at who is walking his hills |
| `march_with_the_heir` | March with the Heir | The Heir has returned, and the marcher lords ride to meet him |
| `the_marches_restored` | The Key Returns | The key comes back to the gate-church on the same saddle it left on |
| `the_pass_rebuilt` | The Pass Rebuilt | The towers are raised again higher than before, with the Oath's gold and the march's own backs |
| `the_gate_of_the_hunt` | The Gate of the Hunt | The Ember Hunt goes south by the road the march kept |
| `the_hunts_road` | The Hunt's Road | The wagon road to the south is widened for engines and the bridges rebuilt for their weight |
| `the_hunt_passes` | Let the Hunt Pass | Every banner of the Hunt has the march's leave to cross, and every banner is asked its business at the gate |
| `armourers_of_the_hunt` | The Armourers of Arvez | The smiths of Arvez mend the Hunt's mail and fit its horses, and for once they are paid in advance |
| `beacons_for_the_hunt` | Beacons for the Hunt | The Grey Hills beacon is relit to carry the Hunt's word back north, so that nobody in Parim can say they did not hear |
| `the_southern_forts` | The Southern Forts | Beyond the pass stand forts the south built to shut the march out |
| `the_forts_held` | Hold the Southern Forts | A fort taken is only half a fort until someone sleeps in it |
| `the_key_at_the_head` | The Key at the Hunt's Head | The iron key is carried at the front of the Hunt's column, wrapped in the march's colours, and left at the gate of whatever is hunted |
| `the_rhavoth_question` | The Rhavoth Question | A crusading crown wants the barrow-king gone before the Hunt sets out, and says so in the Moot |
| `keep_the_bargain` | Keep the Old Bargain | The march tells the crown that the bread and salt are older than its crusade |
| `break_the_bargain` | Break the Bargain | The march rides to the barrow with the crown's banner beside its own |
| `bind_the_king` | Bind Him by His Name | What was learned at the walk is spoken over the barrow, and the king is bound to his hill and to no march after it |
| `the_fire_that_stays` | The Fire That Stays | Whatever was settled with the king, the march keeps a fire burning at the boundary stone through midwinter |
| `the_unpaid_company` | The Unpaid Company | With no crown left to pay them, the captains of the Guard offer their roll to whoever will honour it |
| `company_of_the_key` | The Company of the Key | The Guard's veterans take the iron key as their badge, and the Hunt learns which company is not to be asked its price |

## Future work and ideas

- Doravel's rows (The Nine Valleys, its two events and the Doravel effects) fill in when the realm is on the map.
- The Volgan march does not yet read `zin_herez_pass_closed`; its owner can delay the march while the pass is shut.
- The achievements for the barrow-king and the March of the Key are queued with the achievements owner.

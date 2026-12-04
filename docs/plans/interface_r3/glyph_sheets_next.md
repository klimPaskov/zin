# The next glyph sheets: the pictures still in the base hand on the army card, the theatre cards and the fleet card

The lead's order (18 November 2026): batch the fleet card's marks with the redeploy button, the dagger, the swords, the priority arrows and the air squares, and show the sheet on plates before cutting. The base pictures at 2x are in `C:\zr3\k194\pending_glyphs_base.png` (scratch `C:\zr3\rv\pending_sheet.mjs`).

There are 42 glyphs in all, more than one sheet holds at the size the kit cuts (the earlier sheets are 4 x 2, 4 x 3 and 5 x 3). Each sheet is one gpt-6-luna request, in the hand of `kit_toolbar_glyphs`, `kit_army_card_glyphs` and `kit_marks_glyphs`: gilt glyphs, free on transparency, with no rings or discs (K152, K156). After the lead's word on the list, each sheet is shown laid on its plates before any cut.

## Sheet A: the land and the theatres (4 x 3, twelve glyphs; settled by the lead's rule, 18 November 2026)

The rule: an object of Aoaz's world and age (no machine-age tools; the wings are griffins and other flying beasts), one bold shape that reads at 1x, no two glyphs on one bar alike, and a cold test beside each. The cold test asks what a player who has never seen the glyph reads at its drawn size (about 20 px) on its plate. Where the first proposal failed it, the object was changed before drawing.

| Cell | Base sprite, frame | Meaning | Glyph | Cold test at 1x |
|---|---|---|---|---|
| 1 | `GFX_redeployment_type_icon` 1 | redeploy by road | a squat roadside milestone carved with a bold arrow | a stone with an arrow reads as a way and a direction. Without the arrow it read as a gravestone, so the arrow is part of the shape |
| 2 | `GFX_redeployment_type_icon` 2 | redeploy by the strategic roads | the same milestone with a spoked wagon wheel leaning on it | the wheel adds a large round form beside the stone, readable as "with the carts". The two are the two states of one toggle, so they share the stone |
| 3 | `GFX_attacker_damage_icon` | the commander's preferred tactic | a dagger, point down | an upright blade with a crossguard reads as a dagger. On the army card the stat sword points up and is longer, so they differ by direction and length |
| 4 | `GFX_theatre_battle_indicator` 1 | battles where we attack | a broad spearhead pointing right | a horizontal leaf blade reads as going at the enemy. The land card's other mark is a shield, so the two do not repeat |
| 5 | `GFX_theatre_battle_indicator` 2 | battles where we defend | a tall plain kite shield | a pointed-bottom shield reads as holding. The army card's defence stat is a round shield, a different outline |
| 6 | `GFX_div_priority_strip` 1 | reinforcement low | a curved war horn, bell turned down | the flared bell is the largest part of the shape, so its direction reads at 20 px. Arrows in a quiver, the first proposal, were thin lines that ran together |
| 7 | `GFX_div_priority_strip` 2 | reinforcement normal | the same horn, level | as above |
| 8 | `GFX_div_priority_strip` 3 | reinforcement high | the same horn, bell raised | as above |
| 9 | `GFX_deploy_priority` 1 | air priority none | an iron brazier on three legs, cold, no flame | a bowl on legs reads as a fire not lit. A pennant at three heights, the first proposal, was too thin to read |
| 10 | `GFX_deploy_priority` 2 | air priority low | the brazier with one small tongue of flame | the count of flame tongues, not their size, tells the step |
| 11 | `GFX_deploy_priority` 3 | air priority medium | the brazier with two tongues | as above |
| 12 | `GFX_deploy_priority` 4 | air priority high | the brazier with three tall tongues | as above |

Sheet A is cut (kit.md, Glyph sheet A). The braziers are not wired: the deployment priority marks stay the economy lane's jewels (the lead, 18 November 2026: one sign for one meaning).

## Sheet B: the fleets' orders (4 x 4, sixteen glyphs; settled by the lead's rule)

The fleet toolbar and the task force row carry the engagement rule and the repair priority side by side, so no object repeats between them. The first proposals were a sword drawn by thirds, nails counted on a mallet, a galley with a broken oar, and a harbour chain. They failed at 1x (thin differences), or repeated the port marks on the same card's foot.

| Cell | Base sprite, frame | Meaning | Glyph | Cold test at 1x |
|---|---|---|---|---|
| 1 | `GFX_NV_btn_aggressiveness_small` 1 | avoid battle | a sword sheathed in its scabbard | a closed blade reads as "not drawn"; the scabbard's broad end makes it unlike the dagger and the spearhead |
| 2 | 2 | strike only weaker foes | a single arrow, point up | one thin fast shape: picking off, not closing |
| 3 | 3 | meet an equal foe | two crossed swords | crossed blades read as battle joined |
| 4 | 4 | fight any foe | a two-headed battle axe | the widest blade on the bar; reads as heavy, unafraid |
| 5 | 5 | all-out | a mailed fist, clenched | a fist is the boldest silhouette of the six; it reads as no restraint |
| 6 | 6 | break off and withdraw | a lowered banner on a short pole | a drooping cloth reads as yielding the field |
| 7 | `GFX_NV_btn_repair_priority` 1 | no repair | a carpenter's mallet with a bar across it | the bar across reads as "not". The mallet's block head is unlike every blade on the bar |
| 8 | 2 | repair low | the mallet over one plank | the count of thick planks, not their size, tells the step: the brazier's rule |
| 9 | 3 | repair medium | the mallet over two stacked planks | as above |
| 10 | 4 | repair high | the mallet over three stacked planks | as above |
| 11 | `GFX_NV_btn_toggle_split_for_repair` 1 | damaged ships stay with the force | two chain links, joined | two rings locked together read as "together" |
| 12 | 2 | damaged ships sail home alone | the two links parted | the same links apart: the toggle's two states share the shape |
| 13 | `GFX_naval_automation_base` 1 | we choose the home port | a quill | the quill reads as "we write the order". The card's foot also shows the port mark (cells of sheet C), which is not a quill |
| 14 | 2 | the admiralty chooses | a folded letter tied with a ribbon and sealed with wax (the lead: not an envelope, a later age's object) | a folded sheet with a round seal reads as orders from above |
| 15 | `GFX_NV_btn_underway_replenishment` 1 | supplied at sea | a stout barrel | a barrel is provisions at any size |
| 16 | 2 | not supplied at sea | the barrel with a bar across it | the same "not" bar as the mallet's, on a different object |

Sheet B is cut (kit.md, Glyph sheet B).

## Sheet C: the fleets' marks (5 x 3, fifteen glyphs; settled by the lead's rule)

Where a sign already means something in the game, C takes it: upgrading is the anvil of Raise & Muster's Upgrades. The first proposals were a mallet for repairing (the repair toggles' mallet is on the same row), a tiller and two signal pennants (thin lines at 1x), and three galleys on a slate (busy). They were changed.

| Cell | Base sprite, frame | Meaning | Glyph | Cold test at 1x |
|---|---|---|---|---|
| 1 | `GFX_NV_all_activities` | repairing | a shipwright's adze | a curved blade across a short handle: a woodworker's tool, unlike the mallet on the same row |
| 2 | | training | a coxswain's drum with its two sticks | the rowers' beat: a squat drum is one bold shape |
| 3 | | upgrading | an anvil | the game's sign for upgrades (Raise & Muster) |
| 4 | | charting | a sea chart half unrolled, a wavy course and a small star on its sheet | a flat open map between two rolls reads as charting. The first draw, a tied roll seen end-on, read as a cannon barrel and was thrown away |
| 5 | `GFX_naval_dominance_support_strip` 1 | holds the sea | a beacon tower, unlit | a squat tower reads as a watch held |
| 6 | 2 | strengthens it | the tower with its fire lit | the flame on top is the difference |
| 7 | `GFX_deploy_port_fleet_icons` 1 | the home port we chose | a mooring bollard with a coil of rope | a stout post with rope reads as a berth |
| 8 | 2 | the admiralty's choice | a harbour lighthouse | a tall tower with a light; unlike the squat beacon by its height and lantern |
| 9 | `GFX_NV_icon_pride` | the fleet's pride | a carved beast's-head figurehead | a single bold head in profile |
| 10 | `GFX_NV_icon_reserve_fleet` | held in reserve | a sail furled on its yard | a bound bundle on a spar: the ship is not sailing |
| 11 | `GFX_NV_btn_composition_editor` | the order of ships | three small galleys stacked in a column | three repeated hulls read as ships in order |
| 12 | `GFX_trait_maneuvering` | the admiral's manoeuvre | a square sail full of wind | a bellied sail is the boldest shape for moving |
| 13 | `GFX_trait_coordination` | the admiral's coordination | a ship's bell | the watch bell that keeps a fleet in time; one bold shape |
| 14 | (new) | the task forces' count | one small galley | the same hull as cell 11, alone |
| 15 | spare | | a small anchor | unused |

Sheet C is cut (kit.md, Glyph sheet C). The activity strip's real frames (none, repair, refit twice, merging) replaced the guesses of the table above: the drum and the chart are spares, as are the adze, the lighthouse and the furled sail.

## Sheet E: the map-mode column (6 x 4, twenty-four glyphs; the list approved by the lead, 18 November 2026)

Sheet E is cut (kit.md, The map-mode column). By the lead's rulings on the plates, three cells changed object: Obedience is a key (cell 7's ox yoke read as spectacles at 12 px), Diplomacy is a dove (cell 9's forearms read as a chevron), Raids is a wolf's head (cell 15's grappling hook read as an anchor at every size). The small glyph is 16 x 14.

The column at the screen's lower right (`MapmodesInterface_Ingame`, `interface/mapmodes_interface.gui`) is on the screen all game. Its frames are named here from the base file, the base textures and step 29 of the capture (`C:\zr3\b21\d29.png`, the all-map-modes window open).

**What each frame is.** The all-map-modes list draws one frame of the small strip beside each name. Matched against the strip the mod ships (`C:\zr3\rv\mapmode_match.py`), the rows States, Supply, Resistance, Obedience, Resource, Diplomacy, Leagues, Players, Roads and the next draw frames 4 to 13 in order, each a clear match. So a frame's number is the map mode's place in the engine's order. The last three rows before the scripted mode stand behind another picture in that capture. Their frames (14 to 16) are named from the base game's own pictures and hotkeys, not seen.
- **Large buttons** (`mapmode_buttons_deselected_big.dds` and `_selected_big.dds`, four frames of 34 x 31): 0 the land map (Default, F1), 1 Strategic Sky (F3), 2 Strategic Sea (F2), 3 Agents. The column shows them in the order land, sea, sky, Agents.
- **Small strip** (`mapmode_buttons_deselected_small.dds` and `_selected_small.dds`, eighteen frames of 20 x 18): 0 to 2 are question marks in the base game (the three large modes, never drawn small), 3 Agents, 4 States, 5 Supply (F4), 6 Resistance (F6), 7 Obedience (F7), 8 Resource (F8), 9 Diplomacy, 10 Leagues (F10), 11 Players, 12 Roads, 13 Population, 14 Alignment, 15 Terrain (F5), 16 Raids (F9), 17 empty.
- **The six switches** under the modes (22 x 22, two frames each: on, off): own hosts only (`player_counters_toggle`), host colour by realm or allegiance (`button_counters_color_mode`), League campaign plans (`button_allied_plans`), day and night (`day_night_toggle`), fog of war (`button_fog`), Beacon Towers (`button_radar`).
- **The rest:** the search button (`open_find_view_button`, 39 x 39, which the capture shows as an empty dark plate), the chevron that opens the full list (`mapmodes_all`, two frames), the socket behind each large button, the two grounds, and the scripted mode's own pair (`footholds_deselected.dds`, `footholds_selected.dds`: Houses of the First Light).
- The kit's first sheet for the strip (`kit_mapmode_glyphs.png`, on hold since 16 November) copied the base game's pictures frame by frame, so several stood for the wrong mode in ZIN: hills at Diplomacy's frame, a figure with a wolf at Roads'. Sheet E is drawn by meaning.

**Taken from sheets already cut, by slicing:** Supply is sheet B's barrel (supplied at sea: one sign for provisions), Beacon Towers is sheet C's lit beacon tower, Terrain is the first sheet's hills, and the list's chevron is the kit's own arrow piece.

| Cell | Frame | Meaning | Glyph | Cold test at 1x |
|---|---|---|---|---|
| 1 | big 0 | the land map | a great helm, front on | the barrel helm is the hosts' sign and the largest plain shape of the four |
| 2 | big 2 | Strategic Sea | a galley under one square sail | hull and sail read as the sea at any size; the fleets' own hull |
| 3 | big 1 | Strategic Sky | a griffin's two spread wings | wings are griffins; the widest shape of the four |
| 4 | big 3, small 3 | Agents | a hooded head, the hood empty | the hood is already the agents' sign in the tray |
| 5 | small 4 | States | three parcels of land fitted together with gaps between | three shapes parted by lines read as land divided; a banner, the base picture, would repeat the host-colour switch |
| 6 | small 6 | Resistance | a torch: a short handle under one flame | a handle under a flame reads as a brand carried, unlike the brazier's bowl on legs |
| 7 | small 7 | Obedience | an ox yoke | one bowed bar with two loops; the age's own word for a people brought under |
| 8 | small 8 | Resource | a pickaxe, head up | the T of a pick is one bold shape and means the mine |
| 9 | small 9 | Diplomacy | two forearms clasping hands | two bars meeting in a knot read as accord |
| 10 | small 10 | Leagues | three rings interlocked | the League's sign in the focus art (`alliance_rings`); the fleet bar's two chain links stand on another bar |
| 11 | small 11 | Players | two carved gaming pieces side by side | the figure pictograms were sent back; a carved piece is an object of the age that means the one who plays |
| 12 | small 12 | Roads | a stone bridge of one arch | one heavy arch reads as works on the way; the milestone is redeploying by road |
| 13 | small 13 | Population | three gabled roofs in a cluster | roofs read as where people live, without figures |
| 14 | small 14 | Alignment | a gonfalon: a hanging banner on a crossbar with three tails | a banner hung square reads as the cause followed; it differs from the pennon by hanging down |
| 15 | small 16 | Raids | a grappling hook with its ring | three prongs on a shank: the raider's tool, unlike every blade on the bars |
| 16 | switch | day and night | a sun and a crescent moon | as the base picture; of every age |
| 17 | switch | own hosts only | one carved gaming piece | the Players' piece alone |
| 18 | switch | host colour | a pennon on a lance | a small flag on a shaft reads as whose colours the hosts wear |
| 19 | switch | League campaign plans | an unrolled plan with one bold arrow | a sheet with an arrow reads as a plan of march |
| 20 | switch | fog of war | a bank of cloud | a rounded cloud reads as what hides the land; the eye is left free |
| 21 | search | find a place | a reading glass over a small banner | a lens on a handle reads as looking for; the lead: a lens in a handle is of Aoaz's age |
| 22 | scripted | Houses of the First Light | a gabled house with a half sun rising behind its roof | roof and rays read as the House at dawn |
| 23 | spare | States, second choice | a boundary stone with a notch | kept if the parcels blur at 1x |
| 24 | spare | | a small anchor | unused (the lantern, the first second choice for search, already means the Gathering Dark) |

**States of a button, with no pixel repainted:** a large mode is the glyph on the kit plate, resting and chosen; a small mode is the glyph bare on the slot's woad, and on the chosen slot with its gilt rim; a switch is the glyph on the small plate, chosen when on and resting when off.

**The lead's rulings (18 November 2026): the list is approved.** Search takes the reading glass: a lens in a handle is of Aoaz's age, and a lantern already means the Gathering Dark, so cell 24 is a plain spare. The beacon tower on the column is the Beacon Towers switch, the thing itself; the fleet card's lit beacon for a held sea stays (kit.md, Glyph sheet C: one sign with two uses). The Houses of the First Light pair moves into the kit, and `modules/ui.mjs` stops drawing it. The sheet is drawn after the twenty-sixth build's capture has synced and shown at the column's real size and at 3x before cutting; the buttons are small, so the 1x strip decides.

**Still not seen:** frames 14 to 16. The twenty-fifth build's step 29 (`docs/plans/zin-lead/captures/2cece63b4/d29.png`) has the same picture over those three rows as the twenty-first's.

## For the next sheet: the battle windows' marks (listed, not drawn)

The naval battle window's two rows of stat marks are painted pictures in the base hand (the lead, 18 November 2026: list them for the next sheet, with the same signs as the fleet card where the meaning is the same; until then they stay):
- the admirals' four skills beside each seat (`GFX_trait_attack`, `GFX_trait_defense`, `GFX_trait_maneuvering`, `GFX_trait_coordination`): the fleet card already draws manoeuvre as the square sail and coordination as the ship's bell (sheet C), so these take those two signs, and attack and defence take the army card's;
- each side's six fleet figures (`GFX_navalcombat_stats`, six frames: depth charges, anti-air, torpedoes, heavy guns, light guns, positioning): six new signs, none of a machine age;
- the carrier penalty mark (`GFX_navalcombat_carrier_penalty`), which has nothing to say in Aoaz if the engine never shows it without carriers;
- the naval HQ marks under the lower seats of the naval battle report, with the fleet card's HQ mark (one sign for one meaning);
- from the economy lane's air panel: the mission glyphs (`mission_types.dds`), the empty standing-area mark, the new-wing and quick-raise buttons, the reinforce box and the empty ace seat.
- the land battle's bombardment mark on the map (`mapicon_land_combat_bombardment_overlay.dds`, three falling shells over the battle's shield, 38 x 37): the rule pass drew it with a chrome cell as three dark silhouettes; stones from an engine, one sign for the bombardment.

## Not on these sheets

- The naval HQ mark (`GFX_buildings_strip`, a frame of the buildings strip) is the building family's.
- The air base on the cards (`GFX_mapicon_air_base`) is the map's air-base marker.
- The mission marks (`GFX_NV_all_missions`, ten frames) can take the fleets' mission glyphs already drawn for the map's counters (`onmap_mission_unit_counter_types.dds`, kit_landsea and the redrawn convoy raiding and reserve glyphs) as kit engine entries, with no new art.
- The two leader windows' centering boxes, the fleet's colour mark and the select tablets need no glyph.

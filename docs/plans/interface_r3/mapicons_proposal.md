# The map's markers (`interface/mapicons.gui`): what each window is, and a proposal

The lead's order (18 November 2026): the most-seen file left on `surfaces.md`, 57 top-level windows, all on the map all game; a list of what each one is and a proposal before any building; the unit counters wait on the owner's choice of their look, so they are proposed but the others are built first.

Sources: the base file (`interface/mapicons.gui`, 1.19.5.0), what each sprite draws today as ZIN ships it (`data/ui/reskin.json`; contact sheet at 3x `C:\zr3\k194\mapicons_now_3x.png`, scratch `C:\zr3\rv\mapicons_sheet.py` and `C:\zr3\rv\mapicons_survey.mjs`), and the captures in `docs/plans/zin-lead/captures/`.

## What the markers draw today

The sheet shows three hands on the map at once:
- **Pictures in the accepted pictogram hand** (K82 sheets, reviewed; `data/ui/pictograms.json`): the crossed spears of a land battle, the two galleys of a sea battle, the griffin eyrie, the lighthouse harbour, the siege tower, the naval HQ, the strait, the beacon, the victory-point ladder (K184), the League theatre banner, the raid marks, the crow's-nest patrol. These read as one set. They stay.
- **Grounds turned by the rule pass:** the supply marker's grey slabs, the decision marker's three round woad discs, its cost pill, the air mission's brown blob, the mission efficiency pill, the mine bar, the intel cartouche, the railway's round and cross shapes, the supply hub's round and hexagonal buttons, the ping ring. The rule pass gave them the kit's cloth but kept the base game's outlines, so several are round (K152, K156: no round frames) and none has the kit's rim.
- **Two sets in a third hand:** the air base's zoomed-out marks (`mapicon_air_base_large`: tan stencilled shapes) and the naval base's (`mapicon_naval_base`: dark blue anchors). They are neither the pictogram hand nor the kit's gilt.

## The 57 windows

| # | Window | What it is | Today | Proposal |
|---|---|---|---|---|
| 1 | `mapicons_container` | the parent of every marker | container, draws nothing | nothing to do |
| 2 | `unit_counter_zoomed_in_offset` | an offset for counters when zoomed in | position only | nothing to do |
| 3 | `unit_counter` | a host's counter on the map (76 x 24) | the reskin's green slab, the base's gold selection ring | **counters: wait for the owner** (below) |
| 4 | `active_ability_item` | a mark over a counter for an active ability | pictogram | stays |
| 5 | `unit_counter_navy` | a fleet's counter (66 x 33) | the reskin's charcoal slab | **counters** |
| 6 | `unit_counter_railway_gun` | a siege train's counter | as `unit_counter` | **counters** |
| 7 | `air_wing_counter` | a wing's counter at its eyrie | as `unit_counter` | **counters** |
| 8 | `unit_mapicon` | the grid that stacks counters | container | nothing to do |
| 9 | `victory_point_mapicon` | a town's marker and name | the K184 ladder | stays (accepted) |
| 10 | `capital_mapicon` | the capital's marker and name | the K184 ladder | stays |
| 11 | `resource_mapicon_item` | one resource and its amount (resource map mode) | the resource pictures | stays; check the figure's face |
| 12 | `resource_mapicon` | a state's resource row | container | nothing to do |
| 13 | `state_modifier_mapicon` | the grid of a state's map marks | container | nothing to do |
| 14 | `construction_info_mapicon` | a building under way (Works' map mode) | turned by rule: a flat woad slab with the base layout | **B**: the kit plate with rim; the progress the kit bar |
| 15 | `air_base_mapicon` | an eyrie: its mark, its wings' count | the griffin pictures; zoomed out the tan stencils | the griffin stays; **D**: the zoomed-out set redrawn |
| 16 | `rocket_site_mapicon` | a siege works | pictogram | stays |
| 17 | `gun_emplacement_mapicon` | a great engine's place | pictogram | stays |
| 18 | `special_facility_mapicon` | a special works | pictogram | stays |
| 19 | `naval_headquarter_mapicon` | a fleet's harbour seat | pictogram | stays |
| 20 | `naval_base_mapicon` | a harbour: its mark, its ships' count | the lighthouse pictures; zoomed out the blue anchors | the lighthouse stays; **D**: the anchors redrawn |
| 21 | `naval_combat_results_mapicon` | the mark left by a sea battle | pictogram | stays |
| 22 | `naval_combat_mapicon` | a sea battle on the map: mark, progress, the two sides' frames | the galleys; the frames and bars by rule | **C**: the frames as kit plates, the bar the kit bar (as the battle windows) |
| 23 | `land_combat_mapicon` | a land battle: mark, direction, progress | the crossed spears in a shield frame | **C**: the progress figure on the kit's quiet well; the mark stays |
| 24 | `scripted_map_icon_container` | scripted marks' parent | container | nothing to do |
| 25 | `air_mission_mapicon` | a sky region's missions | by rule | **B**: the kit plate |
| 26 | `air_mission_mapicon_entry` | one mission in a sky region | the brown blob under the mission glyph | **B**: the kit's small picture plate (the air panel's mission plates, a6aef306d) |
| 27 | `naval_mission_mapicon_entry` | one fleet mission in a sea region | the crow's nest; the efficiency pill | **B**: the pill the kit's quiet well |
| 28 | `strategic_location_mapicon` | a strategic place at sea | the fleet's pride mark (kit) | stays |
| 29 | `naval_mission_mapicon` | a sea region's missions, mines and battles | by rule | **B**: the kit plate; the mine bars the kit bar |
| 30 | `naval_mission_ships` | the list of fleets in a region | turned by rule | stays (turned) |
| 31 | `naval_mission_ships_entry` | one fleet in that list | the woad strip | **B**: the kit row with hairline |
| 32 | `naval_mines_map_icon` | the mines laid in a region | the woad pill and two bars | **B**: the quiet well, the kit bar |
| 33 | `supply_mapicon` | supply at a state: support, capacity, add a hub | grey slabs, a green cross | **B**: the kit plate; the add button a small plate with the kit's plus |
| 34 | `peace_cost_mapicon` | a state's cost at the peace table | text only | check the face |
| 35 | `adjacency_rule_mapicon` | a strait or canal crossing | pictogram | stays |
| 36 | `radar_mapicon` | a beacon tower's reach | pictogram | stays |
| 37 | `ping_mapicon` | a ping from a player or ally | a pale ring, a flag in a frame | **ruling**: the ring is a ripple, not a frame; keep it round, or make it a square bracket |
| 38 | `decision_mapicon_container` | the grid of decision marks | container | nothing to do |
| 39 | `GFX_mapicon_tiny_unit_counter` | a convoy or tiny counter | a charcoal strip | **counters** |
| 40 | `decision_mapicon_item` | a decision on the map: its sign, progress, cost | three round woad discs; the cost pill | **B, first**: the kit's picture plate (square, rimmed) under the decision's sign; the cost on the quiet well; the progress the kit bar |
| 41 | `resistance_compliance_map_icon` | resistance and obedience at a state | text and grid | check the face |
| 42 | `resistance_compliance_map_icon_modifier_entry` | one modifier there | the mission plate (kit) | stays (turned) |
| 43 | `intel_map_mode_map_icon` | intelligence marks' parent | container | nothing to do |
| 44 | `counterintelligence_map_icon_entry` | a realm's counter-intelligence | pictogram ground | **E**: the quiet well |
| 45 | `intel_map_icon_more` | "more" on an intel mark | pictogram | stays |
| 46 | `operation_map_icon_entry` | an operation under way | pictures, a round progress pie, the cartouche | **E**: the cartouche the kit plate; the pie stays (the engine draws it round by meaning) |
| 47 | `operative_map_icon_entry` | an agent at work | pictures, the cartouche | **E**: as 46 |
| 48 | `cryptology_map_icon` | code-breaking against a realm | flag, pie, cartouche | **E**: as 46 |
| 49 | `intel_ledger_naval_mission_entry` | the ledger's sea missions | the crow's nest | stays |
| 50 | `intel_ledger_air_mission_entry` | the ledger's sky missions | the brown blob | **B**: as 26 |
| 51 | `intel_ledger_map_icon` | the ledger's mark on a realm | turned by rule (the kit's mini ground) | stays (turned) |
| 52 | `supply_node_map_icon` | a supply hub: kind, motorised, under way | round and hexagonal buttons | **B**: one square kit plate, the states as the plate's frames |
| 53 | `railway_map_icon` | a road works (railway) | round dots and a cross | **B**: the small plate; the cross as the kit's "not" bar |
| 54 | `peace_mapicon` | a state at the peace table | turned by rule (the kit's mini ground) | stays (turned) |
| 55 | `peace_resource_item` | a resource at the peace table | the resource pictures | stays |
| 56 | `raid_map_icon` | a raid's target | pictogram frames | stays |
| 57 | `faction_ping_map_icon` | a League theatre ping | the theatre banner | stays |

## The unit counters (3, 5, 6, 7, 39): proposed, not built

The kit's look for the counters (9fc21acd8, `unit_counters_proposal.png` in the lead's notes folder) is out of the build and waits for the owner's choice of its plate and tints (allegiance colours). Nothing is built for them until he chooses. When he has, the five counters take one form: the kit's plate at the counter's size, the allegiance tint as the plate's field, the selected ring as the 2 px gilt line, the organisation and strength bars as the kit bar.

## Proposed order (everything but the counters)

1. **B: the map plates.** The decision marker first (40: on the map from the first day, and its three discs are the plainest breach of K152), then the supply marker (33, F4), the air and sea mission markers (25, 26, 27, 29, 31, 32, 50), the supply hub and road works (52, 53), the construction marker (14). One form throughout: the kit's small picture plate where a sign stands, the quiet well where a figure stands, the kit bar for progress.
2. **C: the battles' map marks** (22, 23), in the battle windows' language.
3. **E: the intelligence marks** (44, 46, 47, 48): the cartouche as the kit plate; the progress pie stays round, since a pie is a measure, not a frame.
4. **D: the third hand** (15, 20 zoomed out): a redraw of the air base's and the naval base's zoomed-out sets. This is art, not layout: either the kit's gilt glyphs (the eyrie and the quay of the fleet card's next sheet, one sign for one meaning) or the pictogram hand; the lead's ruling.
5. The ping ring (37): the lead's ruling.

The markers are drawn at the base positions; a marker's size can only change where the engine does not place its children by code, which each step checks before it changes a size.

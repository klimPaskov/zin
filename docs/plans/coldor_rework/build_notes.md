# Coldor's rework: build notes

The build of the approved plan (`plan.md`, the lead's approval under owner answer 286 on 28 November 2026). Built by the focus lane in the rework worktree. It is not on the shared branch until the lead clears the reworks.

## What is built

- **The Fourth Age tree** (`docs/design/focus/coldor.json`): 91 focuses for the earlier 133, in the plan's blocks W, A, M, K, H, P, C, E, F, X and D (D, the deep past branch, kept as adopted). The block sources are in the lane's scratch area (`C:/zr3/k189b/coldor_build/blocks`). 65 earlier focuses are cut or merged as plan section 18 lists. The keys that carried a retired name are renamed: `melkgard_question`, `charter_for_melkgard`, `melkgard_must_kneel`, `walls_of_melkgard` and `the_vindael_question`. Hall of Many Lords keeps the key `the_naepu_question`.
- **Layout:** the full design is 35 columns by 14 rows. Today's form (the pending rows out, `pending_at`) is 81 focuses in 29 columns by 14 rows. The focus inspector reads both as *pass*.
- **Mechanics** (`tools/content/modules/coldor_rework.mjs`, `lib/coldor_rework_mech.mjs`, `lib/coldor_rework_decisions.mjs`, tuning in `data/coldor_rework.json`):
  - The Frost-Hall is a balance of power built by the shared `lib/rework_bop.mjs`, which Mirolon's and later reworks can use. The holds' temper moves each month by its range. Two crises fire on entering an end range: the Tally-Master resigns, or the keepers walk out.
  - The Relighting runs a 60-day window each Thaw. The Cold Lands' Thaw event `zin_cold.13` calls `zin_coldor_relighting_thaw`. A taken ember makes the next invitation or protection half price (the `_coal` decision variants in `mech_cold.mjs`). A withheld ember caps the clan's lean at 40 for twenty years. The ember tallies of the last three Thaws are kept for the Sun Crown.
  - The decisions and missions of plan section 15 are built, and so is Melkgard's iron tally from Terms at the Thaw (paid each Thaw for five years).
  - Two workshops are added to `data/institutions_craft.json`: the Forges of Fandanar and the Shipwrights of Alorio.
- **Cold Lands mechanic:**
  - The March Forts move the fort states (`change_state_after_war = yes`, the lead's ruling).
  - A manned line raises Melkgard's border-war gate to defiance 90.
  - The Frozen Crown lowers the protection's reach threshold to 25.
  - The High Crown lets clans be invited at lean 40.
  - Coldor's border-war win sets `zin_coldor_march_won`, for the mission Hold the Fort Line.
- **Substance:** the reward gate reads the compiled tree at 96% substantive (91% strict) by focus count, against about 30% before. The three it still calls generic are real in a full build: Iron and Furs and the Shipwrights of Alorio open workshops that `institutions_craft.json` reads, and Wardens of the Far Ice sets the flag that the journey's wardens option reads (`events_world_einar_1.json`). The scratch check does not lay those modules over the live mod. Coldor joins the gate's enforced list (`data/focus_substance.json`) after a full build reads it whole, as Mirolon does.

## Pending rows (`tools/content/data/coldor_places.json`)

Ten focuses wait on a realm, place or system that does not exist yet. Each compiles in when its entry is filled.
- Carry the Fandan: the plain's three states.
- Grindok's Beacon Line and The Keel-Halls: Grindok.
- The Hall's Own Fire: Hendair.
- The Unchained Steadings: Udrav.
- The Split Tally: Holomar.
- The Herd-Road Toll: Essenus, plus the giants' contest hook.
- The Troll's Bargain: Olsuaon.
- The Western Dam: Veheland.
- Greefe's Pilots: Greefe.

The table has a `hooks` section for the peoples' systems not yet built: `raid_state`, `settle_wild`, `giants`, `trolls`, `orcs`, `yeti` and `fealty`. A row that needs one waits like a pending realm (`hook:<key>` in `lib/focus_model.mjs`). The decisions that need a pending realm are written once its tag is filled: Man Grindok's Beacons, Hire Greefe's Pilots, Find the Unchained Steadings, Pay the Troll-Watch and Pay the Tusk-Tribute. Raid the Keel-Halls waits on its hook in the same way.

## Deviations from the plan (each to the lead)

1. **Internal names keep "isengard"** (answer 15 renames the tree's keys). Variables, flags and site triggers such as `zin_cold_isengard_defiance` and `zin_is_site_isengard_march` are read by about fifty files of several lanes and are never shown. The player text says Melkgard and Vindael.
2. **"Ember" for "coal" in player text.** "Coal" is on the banned modern-industry list, so the player reads the crown's ember. Identifiers keep `coal`. In the same way "coasting" replaces "carriers", which is banned too.
3. **Cosmetic identities wait for their flags** (the lead's ruling for Aenor's titles). The High Crown's title and flag variant, Coldor's March and One Banner of the Ice need flag art from the flags lane. Meanwhile:
   - the High Crown sets `zin_coldor_high_crown`, which lowers the invitation lean to 40;
   - Melkgard kneels as a sworn realm (`zin_autonomy_sworn_realm`, the least freedom of any);
   - One Banner of the Ice renames the Kept Fire with `set_faction_name`.
4. **The Hearth-Council seats an advisor** (`activate_advisor`): Coldor recruits its court at the start, so "recruited" means seated. The granary men's option gives every clan lean +3; it does not cut the bread decisions' cost by 25%.
5. **The Oath at the Neridor Gap** uses no `set_faction_rule`, because the Kept Fire's faction and rule ids are not settled. A league of equals gives Horidor lean +15 and a non-aggression pact. The crown's league gives war support +5% and Horidor lean −5. Horidor's states are not counted at 1.5 in the reach.
6. **Ride Through the Vale** is a 60-day spirit on the whole army (attrition −50%, speed +10%), not one limited to Pertolor's states.
7. **Call the Steadings** raises one division for Coldor from each member's manpower (lean 60 or more). The division stays; it is not a 180-day loan.
8. **Buy a Lord:** at the seventh lord the whole Hall of Many Lords takes the crown's protection. No tags exist for the two steadings the plan splits off.
9. **The Relighting:**
   - a clan that relights from its own fire is marked free for the year, but Melkgard's gifts to it do not cost less;
   - the fealty from taken embers waits on the men's system (`hook:fealty`).
10. **The High Crown needs the Relighting as a condition**, not as a drawn prerequisite. The second line ran through the Law of the Long Winter.
11. **The Keel-Halls hang from the Old Peoples alone.** The plan's alternative link from the Beacon Line crossed the whole tree.
12. **The Last Bridge also raises a road-hold.** In the live holds nothing reads `zin_holds_open`, so the flag alone would do nothing.
13. **Several flags in plan section 9 have no reader in the live mechanics:** `zin_holds_penal_levies`, `zin_cold_guides_north` and `zin_cold_route_apart`. The tree still sets them, and each focus now does something of its own:
    - *Chains for the White Host* opens the new decision Penal Levies;
    - *Guides of the Snow* opens Pertolor's roads to Coldor;
    - *The Cold Lands Stand Apart* has Coldor guarantee every member of its league in the Cold Lands.
14. **Hire the Giants' Hands** is a 90-day spirit (fortification damage +50%, collateral chance +25%). The plan's "fort levels in one state count half" has no engine command.
15. **Sledge Roads** opens the decision Lay a Sledge Road, which gives a state infrastructure +1 and local supplies +20%. No state modifier halves winter attrition.
16. **The North Remembers** fires the event The Peace of Orsevel, signed under the Oath-Oak (owner answer 307; sign: guarantees for Horidor and Pertolor; or stand outside). The Fifth Age tree it is meant to load is not built yet.
17. **Readers moved with the cut focuses:**
    - the achievement Fire and Charter asks for The Open Hand and Melkgard sworn;
    - The Green Heart Sleeps asks for The Empty Hall, which absorbs a_watch_on_mpe;
    - the journey's wardens option (`events_world_einar_1.json`) reads `zin_coldor_far_wardens`, set by Wardens of the Far Ice.

## The restructure to 242 (restructure_addendum.md, approved 28 November 2026)

- **Size.** 242 focuses: the trunk 8, the thirteen routes and the deep past 194, the Fifth Age band 40. The Fourth Age alone holds 202 (the lead's rule: at least 200). All 91 built focuses keep their keys and rewards, except where the restructure moved them (below); 151 are new. Events run to n 109. 35 focuses wait on pending realms and places, so the game compiles 207 today.
- **The trunk.** *The Winter Crown*, then *The War of the Runaways*, *The Frost-Hall Convened* (new) and *The Last Bridge*, then the Kept Fire, the Melkgard Question, the Relighting and the Old Peoples. Every route hangs from it.
- **What moved.** *The Oath at the Neridor Gap* (`crown_of_850`) moves into the Kept Fire, and its event's two answers become the focus pair *A League of Equals* and *The Crown's League* (the event `neridor_oath` goes). *The Law of the Long Winter* and *Winter Stores* head the new Long Winters route. *The High Crown of the North* now waits on the three voices' lines and no longer on the winter law. The ports, the forges and the far ice hang from the trunk instead of standing as roots.
- **The Relighting's turn.** *The Crown's Ember* or *The Free Fires*: under the first a taken ember adds `crown_ember_lean` (4) to the clan's lean, toward the crown's protection; under the second the clan and the crown become friends (`zin_coldor_opinion_friendship` both ways). The taken-ember answer in `lib/coldor_rework_mech.mjs` reads the two flags. Disposition: implemented.
- **The band's gate.** The band's roots carry `allow_branch` on `zin_coldor_fifth_age_open`, repeated in `available` (rule E4): open with `zin_pp_fifth_age`, a non-historical ending, or after 1760.3.1. The Hungry Compact adds the south's war (`zin_war_of_last_crowns`); the dark endings add `zin_coldor_dark_ending`. The monthly tick calls `zin_coldor_band_refresh`, which marks the layout dirty once as each gate opens. The far ships' band (III) waits on Greefe (`realm:greefe`).
- **Layout.** See the Layout section below (answer 407).
- **Substance.** 100% substantive and 54% strict over the 207 compiled focuses: every focus moves a meter a decision reads, fires an event, unlocks something or changes the map. The focuses that read generic at first gained a hook (`blocks2/T6`: lean, the Frost-Hall, temper, defiance or reach).
- **Words.** Player text says ember, never coal; steersmen, never pilots; a warrant, never a licence.
- **The restructure's decisions (fifteen, `lib/coldor_rework_decisions.mjs`, tuning in `data/coldor_rework.json` "restructure").** Each opens with its focus (`zin_coldor_open_<id>`):
  - the Relighting: *Call the Great Thaw* (every clan's ember in one Thaw; lean and reach), *Sit the Moot of Embers* (open only with three embers taken in the last three Thaws; the clans that took one lean nearer), *Keep the Ember Road* (a state's road kept open for the ember-bearers);
  - the Unchained: *Send the Tally-Guards Hunting* (under Hunt the Unchained: guard, Given brought back, temper up) and *Send a Fire-Keeper to the Unchained* (under Treat with the Unchained: temper down, the Frost-Hall toward the Guest Fire); *Holomar's Buy-Out* (Given released for coin);
  - the Long Winters, a category of its own: *Open the Crown's Granaries* and *Bread for an Oath* (a targeted clan) in a hard winter, *Ration the Winter* (the steadings' way), *Stock the Winter Stores* between winters;
  - the Hall of Many Lords' three steps: *Feast the Lords of the Hall*, *Swear the Lords to the Fire* (with the invitation's count of lords bought), *The Hall Votes* (all seven bought: the Hall takes the crown's protection);
  - the march: *Patrol the March* (the Iron Hand's forts: defiance down, war support) and *Gifts to Vindklev* (the Open Hand's wedding: defiance down).
  These carry the addendum's R11 widening of the feeding decisions as well. Disposition: implemented.

## Layout

The tree is laid out to the standard of answer 407 (route logic first, compact symmetric blocks, no line longer than about 2 rows), the same method as Noris (`docs/plans/noris_rework/build_notes.md`).

### The route logic first

Each route keeps the line of its own story. A second prerequisite group that reached across into another route became an `available` condition (`has_completed_focus`, an OR group as an `or`), so every focus still needs exactly what it needed before; nothing was cut. The one group with a pending member, the Old Pacts Kept's, stays a prerequisite: its line is short, and moving it would move the pending Keel-Halls' block.

- *High Crown of the North* follows the Three Voices Heard; Favour the Ports or Favour the Steadings is a condition, beside the Relighting it already asked for.
- *The Split Tally* follows the Holds' Neighbours; the Compact with the South is a condition.
- *Melkgard's Silver Exposed* follows Portogalor's Raiders; the Count of the Runaways is a condition.
- *Kin of the North* follows the Gauntlet's Law Written In; the Runaways Forgiven, the March Opened or the Sky-Iron Bought is a condition.
- *The Crown's Protection Offered* follows the Frozen Crown; A League of Equals or the Crown's League is a condition.
- *The Fandan Mouth Under the Crown* follows the Coasting Trade or the Western Dam Taken; Poloto's Charter or Vindael's Compact is a condition.
- *The Steadings Endure* follows the Steading Granaries; the Hard Winter Eased or Winter Stores is a condition.
- *The North Remembers* drops the Cold Peace and Under the Heir's Banner from its group: each follows another member of the group, so the group asks the same.
- *The Old Pacts Kept* keeps its second group (the Massif Quiet or the Keel-Halls bought or raided): the Keel-Halls are pending.

### The blocks

`tools/focus_layout/blocks.mjs` lays the tree out from the recipe `layout.json` (beside these notes). The lead's sideways rule (4 Dec: solid bars at most about 8 columns, dotted joins only between neighbours) puts the route heads on one top row as roots that ask for their opener in `available`: the Winter Crown first with the Last Bridge under it, then the Holds' Neighbours, the Western Ports, the War of the Runaways, the Melkgard Question, the Northern Accord, the Frost-Hall Convened, the Old Peoples of the Ice and the Long Winters. A join whose ways lay far apart hangs under the focus every way to it passes through and asks for its ways in `available` (the Winter Charter under the Melkgard Question, the North Remembers under the World beyond the Ice, the Great Thaw under the Relighting, the Winter Is the Crown's under the Long Winters, the Masters of the Chain Trade under What Are the Holds For?); a second AND group that would pull a block sideways asks by `available` instead (What Are the Holds For? hangs under the Compact with the South and asks for the Three Holds, so its block stands under the Winter Crown and not down-left of it; Open the Kept Fire hangs under the Envoys to the Steadings and asks for Kinship with Horidor); the Three Voices Heard keeps its three ways, set side by side under the Hearth-Council. Each route is one block under its parent, siblings two columns apart, each join centred between the branches it joins, and a parent's heaviest branch stands in the middle of its row (the Compact with the South under the Last Bridge, the March Forts Manned under the Melkgard Question). Embers from the Hearth Kept, the Clans Relight Freely and Holomar's Charter stand one row lower, so no line into the Embers Counted or A Free People of the North runs three rows. The seven chapters that open on conditions (the World beyond the Ice, the Moot-Tree Settlement, the Hungry Compact, the Giving Ice, the Dark Compact, Close the Last Bridge, Erdae's Ships) stand in one packed band at row 12, below the Hearth-Council's spine and centred under the tree; the Dark Compact and Close the Last Bridge, one exclusive pair opened by the same ending, stand side by side in the middle of the band. The pending rows stand at the ends of their parents' rows (the Beacon Line, Carry the Fandan, the Keel-Halls, the Trolls' Bargain, the Western Dam, the Unchained Steadings, the Split Tally, Erdae's Ships), so today's form has no holes; when roster v2 compiles them the layout runs again.

The third pass (owner answer 410, 4 Dec: too many separate branches, the focuses should be more connected) hangs the routes from five trunks instead of fifteen free-standing blocks. The Winter Crown carries the holds: the Holds' Neighbours hang under the Three Holds, and the Western Ports on the Last Bridge's canopy beside Iron and Furs. The War of the Runaways carries the Melkgard Question and the Kept Fire. The Frost-Hall Convened carries the Hearth-Council, the Relighting, the Long Winters and the Old Peoples of the Ice along one canopy; the Old Peoples' pending rows stand at the canopy's outer end. In the lower band the World beyond the Ice carries the Hungry Compact, and the Moot Tree Settlement carries the Fifth Age's other chapters (the Dark Compact and Close the Last Bridge side by side, the Giving Ice, Erdae's Ships). A chapter that hangs from a trunk keeps its own conditions in `available`. Root blocks: 15 before, 5 after; widest solid bar 33 columns (the Frost-Hall canopy, its children spread along it); longest bare run on any bar 12 columns; dotted 6; longest line 2 rows; every parent within 0.5 columns of its own children; canvas 116 x 19. Today's form reads *pass*; the full design adds one advisory (S8, the Moot Tree over a pending row). The tables below are from the second pass.

The numbers, measured by the same script as Noris's table (vanilla positions resolved):

| Tree | Canvas | Longest line | Directly under the parent | Balance (mean and worst offset of a parent from its children's centre, columns) |
| --- | --- | --- | --- | --- |
| Germany | 148 x 20 | 8 rows, 22 columns | 78% | 1.08, 11 |
| Soviet Union | 127 x 18 | 4 rows, 33 columns | 82% | 0.99, 12.5 |
| Coldor, before | 54 x 29 | 9 rows, 24 columns | 73% | 1.4, 7.5 |
| Coldor, first block layout (207) | 143 x 20 | 2 rows, 48 columns | 84% | 0.70, 4 |
| Coldor, today's form (207) | 139 x 20 | 2 rows, 6 columns | 96% | 0.32, 2 |
| Coldor, full design (242) | 139 x 20 | 2 rows, 16 columns | 96% | 0.34, 2 |

- No line runs more than 2 rows. The widest horizontal spans of today's form: solid 11 columns (the Last Bridge over its three branches), then 10 (the Frost-Hall, the Melkgard Question, the Old Peoples, the World beyond the Ice), dotted 6. Counting only a parent's own children (not the joins it shares), no parent stands more than 1 column off their centre, and no block's body is centred more than 1 column away from its root; before the sideways pass the Winter Crown's bar ran 95 columns and the Frost-Hall's 54. The full design's widest come from pending rows at row ends (16 columns) and are laid out again when roster v2 compiles them.
- `hoi4.focus_render` on today's form: verdict *pass*, every metric in range. The full design reads *pass* as well; the layout runs again when the pending rows compile. The render (game view) is checked at full size and in close-ups.

## Not done yet

- The Fifth Age's decision categories (plan section 15.8). The band's 40 focuses are built inside the tree (below); they stay proposed until the owner approves the Fifth Age batch (answer 275).
- The AI probability audit of the scenarios S1 to S8 (`hoi4_ai_probability_auditor`). The tree carries the plan's stated weights in words: the historical route, never for the war goals under HISTORICAL, and so on.
- Promotion of the spec (plan section 23):
  - the focus tables of `docs/specs/05_focus_trees/major/coldor.md` are regenerated from the design, but its other sections (spirits, events, AI) still describe the earlier tree;
  - sections 5.1 and 5.2 are not yet folded into `docs/specs/04_mechanics/cold_lands.md`.
- The lists for the assets lead: the new badges, decision icons, event pictures and flags of plan section 21. Every new event takes a generic picture meanwhile, and the new focuses take catalogue icons. Badges stay paused under answer 287.

# Mirolon's rework: build notes of the Fourth Age tree (focus lane, 28 November 2026)

The tree of `plan.md` section 13 is built in `docs/design/focus/mirolon.json`; its mechanics, decisions, missions and helpers in `tools/content/modules/mirolon_rework.mjs` with `lib/mirolon_rework_mech.mjs` and `lib/mirolon_rework_decisions.mjs`, tuned in `tools/content/data/mirolon_rework.json`. This note records where the build departs from the plan, what waits on another owner, and why. Each item has one disposition.

## What is built

- **The tree:** 84 focuses in twelve blocks (plan section 13), 29 events, 14 spirits. 49 focuses of the earlier tree are rewritten, 30 are new, 29 are cut or merged as the plan's section 13 says. The spec's tables (`docs/specs/05_focus_trees/major/mirolon.md`, Layout) are written from the design file.
- **The Long Fire** (plan 5.1): five towers on global variables `zin_fire_tower_1` to `_5`, Belief (`zin_mirolon_belief`, capped by the Count of Lamps), the lighting chain with the reached realms, the half-year test, the Storm's true resolution, relighting a tower, the Unbidden crisis.
- **The Warden's Council** (plan 5.2): the balance of power `zin_warden_council` (`common/bop/zin_warden_council.txt`), the lake towns on the left and the pass-lords on the right, five ranges, pushes from tools, focuses and events, and the Quiet Hall crisis.
- **The Watch-Year** (plan 5.4): three levels as laws in the Council's category, shortened and doubled.
- **Decisions:** 32 in four new categories (the Long Fire, the Council, the March, the Hidden Mirolon) and additions to the Dominion's watch category: five missions (Ready the Storm, Hold Every Stone, Fill the Granaries, Repay the Houses, Guard the Salt), the border war *Hunt the Warrens*, two Herons' operations (*Pierce the Veil*, *Count the Musters*), and the workshop *The Lake Forges of Miherta*.
- **Hooks into Volgan** (plan section 9): `zin_dominion.5` reads Belief, proof and the published lamps and gains the beacon-silver option; the Hold the Passes threshold falls with the Passes Shut and the Last Stand; the exile goes first to Mohelin under the Old Bargain; the Salt Graves halve grave musters in Mirolon's cores; the evacuation halves the strength Volgan gains from Mirolon's fall; Volgan takes the warrens unless Krittik is chartered.
- **The reward gate** reads 99% of the tree as compiled today as real (95% strict). The gate follows the scripted effects that decisions, events and on_actions call (five deep), so the flags Volgan's monthly and war effects read count (the passes, the exile, the salt graves, the bent crown, the Watch that never sleeps). The one focus still marked generic in the lane's scratch reading, Lake and Coast, opens the Lake Forges workshop, whose `visible` the built mod's workshop file reads. Mirolon joins the gate's enforced list once a full build reads it whole.

## Pending rows (the lead's ruling of 27 November 2026)

Rows that need a realm or place not on today's roster or map carry `needs` and are left out of the compiled game by `lib/focus_model.mjs` `dropPending`, reading `tools/content/data/mirolon_places.json`. Gialven is filled (NAN, renamed by roster v2). On 28 November, 9 of the 84 focuses wait: the Outer Watch Sworn and Valimon's Wall (Fornoro, Valimon), the Watch's Levies, Gelon's Granaries and Bread for the Watch (Gelon), the Crown-Lords (Mirodor), Mencnon's Charts (Mencnon), the Beacon-Silver (Luminor) and Fire on the Horn (the Horn). Five events wait with them. The decisions and operations of those rows (the beacon-silver mission, the granaries' seizure, *Turn a Knight* against Gornlur and the raid *Put Out the Wreckers' Lights* on the Horn) are written when their entries fill. Disposition: queued on roster v2 and the world lane.

## Departures from plan section 13

- **The March of the Watch is a root.** The plan opens it from the Wardens' Hall or the Watch on the Passes. The build makes it a start focus, so the March block stands in its own columns without a line across the Long Fire's. Disposition: implemented; for the lead to accept.
- **The Petrel Routes hang from the March.** The plan puts them under the Outer Watch Sworn, which is pending (Fornoro), so the Petrel Routes and Gialven's fleet would wait for a realm they do not need. Disposition: implemented; the parent can return to the Outer Watch once Fornoro compiles.
- **The Steward's split (owner question 2).** The plan joins the Steward's release of Mirolon with F05 (the swamp and the southern lake towns go free, Miherta and the passes stay with Nazerun). The build leaves `zin_dominion.19` as it is: the split changes Volgan's ending and waits on the owner's answer. Disposition: queued on owner question 2.
- **Volgan's other road.** *The Iron Gate* sets `zin_volgan_seeks_another_road` on Volgan; nothing in Volgan's AI reads it yet. Disposition: flag only, queued for the AI pass on Volgan.
- **The Mending.** Rebuild the Gates, Bury the Dead of Two Ages, Carry the War South, A Watch for the Ages and The Free South belong to the Fifth Age tree (plan section 10). They stay at the foot of this tree until `mirolon_fifth` is built, so that *Mirolon Rises Again* still leads somewhere; Bury the Dead ends Nafeher's plots in Mirolon's states and raises the core states' obedience, A Watch for the Ages raises the Oath's Belief to at least 60, and The Free South guarantees every free neighbour. Disposition: kept, moved with the Fifth Age tree.
- **The Assembly pays in Calm.** Under the Assembly of Wardens a lighting of the Long Fire costs Calm and pulls the Council toward the centre instead of costing Authority, as the plan's table for the Assembly says (section 13, block A); the cost is written in `zin_mirolon_light_fire_cost_tt`.
- **Words of the build.** Player text says Authority, Calm and obedience, the Hall and the court, never political power, stability, compliance or government (the banned-words list). Disposition: implemented.
- **The workshop count.** `docs/specs/03_gameplay/08_institutions.md` counts ten workshops with the Lake Forges; `institutions.test.mjs` asserts it.

## Layout

The tree was redone to the standard of answer 407 (route logic first, compact symmetric blocks, no line longer than about 2 rows), the same method as Noris (`docs/plans/noris_rework/build_notes.md`).

### The route logic first

Each route keeps the line of its own story. A second prerequisite group that reached across into another route became an `available` condition (`has_completed_focus`, an OR group as an `or`), so every focus still needs exactly what it needed before; nothing was cut.

- *The High Warden's Seal* and *The Assembly of Wardens* follow the Watch-Year; the pass-lords' seats and the lake towns' charter are conditions.
- *The Hall Agreed* follows the Seal or the Assembly; the March Lords Seated or the Lake Towns Heard is a condition. *The Successor Sworn* follows the Hall Agreed; the Candidates Named is a condition.
- *The Passes Held* follows Burn the Bridges; Hold Every Stone is a condition.
- *The Hidden Mirolon* and *Hope from the North* are chapters of their own, opened by any of their old ways (Hold Every Stone, the Court Abroad or the Reed Hall; the Passes Held, the Hidden Mirolon or the Rising Ready).
- *The Rising Ready* follows the Hidden Muster; the Dead Not Raised or the Shaded Lamps is a condition.
- *The Ledger of Warnings* follows the Herons; the Signs at the Grave-Fields is a condition. *The Fire Believed* follows the Count Made True; the Watch Never Sleeps or Herez's Tower Relit is a condition.
- *The Outer Watch Sworn* follows the Outer Lamps Lit; the March Bound to the Hall or the March's Own Law is a condition. Luminor's Beacon-Silver left the group: it follows one of those two, so the condition asks the same.
- *The North Will Come* follows the North Listens; the Oath Renewed at Parim or the South Answers the Watch is a condition.
- *The Watch Paid For* follows the Beacon-Silver Struck or the Houses Repaid; the Lake Forges Lit or the Lake Fleets is a condition.
- *A Watch for the New Age* follows the Watch Remembered; the Beacon-Silver Question or the Salt Coast is a condition.
- *The Lake-March* follows the Lake-Kingdom or the Crown Stays Hung; Mirodor's Crown Dispute or Mohelin's Price Paid is a condition.
- *The Second Unbending* drops the Bent Crown: the Unbending Prepared and the Bent Lords Counted both follow it.
- *The Grain and the Crown Settled* keeps both groups: the Hung Crown Settled is a pending row, and an `available` condition cannot name a pending focus (`dropPending` prunes only prerequisites), so the line stays; it runs one row.

### The blocks

The third pass (owner answer 410, 4 Dec: too many separate branches, the focuses should be more connected) hangs the routes from five trunks instead of twenty free-standing blocks. The Wardens' Hall carries the council along one canopy: the March of the Watch (which asks for the Memory in `available`), the Memory of the First Conquest, the Council, the Seats, the Watch Year (which asks for the Seats or the Charter), the Charter, and the Old Bargain (which asks for the March). No bare run on the canopy is longer than 12 columns. The Watch on the Passes carries Stone on the Passes and the Long Fire, with the Count of Lamps under the Long Fire and Voices to the North under the Count. The Storm Comes carries the war, and the Hidden Mirolon, Hope from the North and Evacuate the Lake Towns hang under it with their ways in `available` (every way to them passes through the Storm). The Watch after the Storm carries the Fifth Age chapters (the Road to Miherta, the Ember Hunt, the Unbroken Watch, the Long Night with the Fire Kept under it, the Tithe-Rolls Question); only it hides its branch with `allow_branch` on the age's gate, and the chapters keep that gate and their own conditions in `available`. Envoys from Nafeher stands alone, opened by the Bent Crown's condition. The band stands at row 9, a clear row below the Old Bargain's deepest focus. Root blocks: 20 before, 5 after; widest solid bar 34 columns (the Wardens' Hall, its children spread along it), then 28 (the Watch after the Storm); longest bare run on any bar 12 columns; dotted 10; longest line 2 rows; every parent within 0.5 columns of its own children; canvas 90 x 18. Today's form reads *pass*; the full design reads *review* (H4, S9) around pending rows.


`tools/focus_layout/blocks.mjs` lays the tree out from the recipe `layout.json` (beside these notes). The lead's sideways rule (4 Dec: solid bars at most about 8 columns, dotted joins only between neighbours) puts the route heads on one top row as roots that ask for their opener in `available`, so no bar crosses the canvas: the Wardens' Hall first (its three small chapters, the Candidates of the Hall, the Seats for the Pass-Lords and the Charter of the Lake Towns, stay under it), then the Memory of the First Conquest, the March of the Watch, the Old Bargain, Stone on the Passes, the Watch on the Passes, the Long Fire, the Count of Lamps and Voices to the North. The Passes Proven asks for the Gate-Wardens or the Pass Companies in `available` and hangs on its two near ways (the Ash Stair Gates or the Sunken Roads). The ten chapters that open on conditions stand in one packed band from row 8, centred under the tree; the Fire Kept Mirolon's Own, opened by the same ending as the Long Night, stands beside it (`under`). The pending rows stand at the ends of their parents' rows, so today's form has no holes; when roster v2 compiles them the layout runs again.

The numbers, measured by the same script as Noris's table (vanilla positions resolved):

| Tree | Canvas | Longest line | Directly under the parent | Balance (mean and worst offset of a parent from its children's centre, columns) |
| --- | --- | --- | --- | --- |
| Germany | 148 x 20 | 8 rows, 22 columns | 78% | 1.08, 11 |
| Soviet Union | 127 x 18 | 4 rows, 33 columns | 82% | 0.99, 12.5 |
| Aenor | 78 x 29 | 10 rows, 65 columns | 77% | 2.23, 32.5 |
| Mirolon, before | 54 x 29 | 9 rows, 38 columns | 73% | 1.64, 18.5 |
| Mirolon, first block layout (222) | 124 x 20 | 2 rows, 56 columns | 87% | 0.35, 2 |
| Mirolon, today's form (222) | 109 x 17 | 2 rows, 6 columns | 95% | 0.5, 2 |
| Mirolon, full design (242) | 109 x 17 | 2 rows, 14 columns | 95% | 0.4, 2 |

- No line runs more than 2 rows; before, 41 did. The widest horizontal spans of today's form: solid 9 columns (the Herons), dotted 6; before the sideways pass the Wardens' Hall's bar ran 112 columns. The full design's widest are the March of the Watch's bar (18 columns, three pending children at its row end) and one dotted join of two pending rows (14); they are laid out again when roster v2 compiles them.
- `hoi4.focus_render` on today's form: verdict *pass*, every metric in range. The full design reads *review* (H4: a pending row's line passes a plaque), to be laid out again with roster v2. The render (game view) is checked at full size and in close-ups.

## The restructure to 242 (restructure_addendum.md, approved 28 November 2026)

- **Size.** 242 focuses: the trunk 7, the thirteen routes 195, the Fifth Age band 40. The Fourth Age alone holds 202 (the lead's rule: at least 200, the routes grown first where the plays were thinnest: the Old Price 18, the Bent Crown 17, Mirolon Rises Again 12). All 84 built focuses keep their keys and rewards; 158 are new. Events take 40 to 46 and 50 to 52. 20 focuses wait on pending realms and places, so the game compiles 222 today.
- **The trunk.** *The Wardens' Hall*, then *The Watch on the Passes*, *The Memory of the First Conquest* and *The Count of Lamps* (moved up), then *Stone on the Passes*, *The March of the Watch* and *Voices to the North*. *Lake and Coast* hangs from the Count of Lamps. *The Storm Comes* and *Envoys from Nafeher* stay roots behind their own conditions.
- **The turns.** Light It Early or Keep the Fire Dark; Pierce the Veil or Count the Musters; the Watch-Year kept, shortened or doubled (each sets the law's level); One Realm, One Watch or the Free March; Mirodor's homage or a match; Ask the Price or Never Again, then the price paid or withheld; Refuse the Envoys or the Bent Crown's line; in the band, the Lake-Kingdom or the crown left hung, and the watch kept on or laid down.
- **The band's gate.** The band's roots carry `allow_branch` on `zin_mirolon_fifth_age_open` alone, repeated in `available` (rule E4): open with `zin_pp_fifth_age`, a non-historical ending, or after 1760.3.1. Each outcome block's own condition stands in `available`: the swamp exile for Mirolon Comes Home, Volgan's body destroyed for the Ember Hunt, the passes shut for the Unbroken Watch, a dark ending for the Long Night, the Bent Crown for the tithe-rolls. The monthly tick calls `zin_mirolon_band_refresh`, which marks the layout dirty once the month the age opens.
- **War goals.** Only the Ember Hunt's: Gornlur, Oxur's tower and the siege of Nafeher, after Volgan's body is destroyed and never for the historical AI. The tree test lists them.
- **Layout.** 54 columns by 29 rows (the lead's ruling: about 50). The Hidden Mirolon keeps Hold Every Stone as its parent (88821fcb6). The verdict is review in both forms: 22 stems through plaques, 14 crossings, 31 shared bars, and Lake and Coast 8 rows under the Count of Lamps. The inspector's one design flag is the three answers to the storm meeting again at Hope from the North, which is the plan's design.
- **Substance.** 100% substantive and 37% strict over the 222 compiled focuses: every focus moves Belief, the Council or a tower, fires an event, unlocks something or changes the map. The focuses that read generic at first gained a hook (`blocks2/T6`).
- **The restructure's decisions (fourteen, `lib/mirolon_rework_decisions.mjs`, tuning in `data/mirolon_rework.json` "restructure").** Each opens with its focus (`zin_mirolon_open_<id>`) or its route's flag:
  - the Long Fire: *Pay the Tower-Keepers* (the towers by their keepers, Belief), *Drill the Lighting* (Belief), *Keep the Hill Towers Full* (Miherta's and Parim's towers full);
  - the march: *Renew the Free March's Compact* and *Sit the Council of the March* under the Free March, *Muster the March Levies* under One Realm, One Watch;
  - the Old Price, a category of its own: *Send Gifts into the Swamp*, *Pay the Serpents' Tithe* (while the bargain stands), *Walk the Reed Paths*, *Watch the Swamp's Edge* (under Never Again);
  - the Bent Crown, a category of its own while the crown is bent: *Hide a Name from the Tithe-Roll*, *Pay the Grave-Tithe in Full*, *Count the Bent Lords*, *Send a Heron to Nafeher*.
  Disposition: implemented.
- **The Long Fire's turn (R1).** Under *Light It Early* a lighting costs less political power and a false lamp costs 30 Belief; under *Keep the Fire Dark* the Fire may be lit only once the scouts' proof stands at 40, and a false lamp costs 8. The lighting decision and the false lamp's effect read the two flags. Disposition: implemented.
- **The free-march autonomy (R5).** The Free March keeps Luminor and Gialven as allies, not lordships: its compact guarantees both and opens the roads both ways (military access each way), against One Realm, One Watch, which swears them into the Hall as subjects. No custom autonomy level is added; the two ways are the two routes. Disposition: implemented.
- **How each meter drives play** (strict 37% means most focuses reach a meter; each meter here decides something in play):
  - *Belief* (`zin_mirolon_belief`): at 60 or more (`zin_mirolon_believed`) every realm the Fire reaches is two to three times as likely to send men or a guarantee when a lamp is lit, and to answer Mirolon's ledger; the Wall of Realms lets Aenor answer at lower Belief.
  - *The scouts' proof* (`zin_mirolon_proof`, frozen as `zin_mirolon_fire_proof` at a lighting): at 60 a false lamp costs half the Belief; under Keep the Fire Dark the Fire cannot be lit below 40; the Watch-Year can be doubled only on proof.
  - *The towers* (`global.zin_fire_tower_1` to `_5`): the Fire runs only along lit towers, so a dark tower stops the call short of Nolorim, Herez or Parim; relighting, the beacon-silver and the keepers decide how far a lamp reaches.
  - *The passes* (`zin_mirolon_passes`): the mission Ready Before the Storm is won only with the passes at its mark before the storm's date, and the Passes Are Shut lowers the mark at which the passes hold.
  - *The Warden's Council* (the balance of power): its range sets the lighting's price (half in the Unbending Hall, double in the Quiet Hall), the Quiet Hall's crisis opens the Bent Crown, and each range carries its own national modifiers.
  - *The Watch-Year* (the law's level): kept, shortened or doubled, each a national idea that trades reconnaissance, conscription and building speed, and the shortened year costs Belief.

## Waiting on other owners

- **Roster v2** for the seven empty realms and the world lane for the four places (above).
- **The Fifth Age tree** `mirolon_fifth` (plan section 10) and its load at the age turn.
- **The succession hook** in realm life (the Hall chooses the successor under the Assembly; `zin_mirolon_name_candidates` names them, the realm-life lane picks the heir).

## Assets (listed, not produced)

- The Warden's Council's two side pictures use catalog art (`harbour_lake`, `pass_fort`); plates of their own are the assets lead's call.
- New focuses use catalog icons and the event catalog's ungated pictures.
- The Lake Forges workshop uses the `foundry_fire` art and a sign of its own name (`lake_forge_yard`).

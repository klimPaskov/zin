# K180 tranche plan: building the gradual fall

**Status:** plan, 16 November 2026, piece 3 of `realms_lane_brief.md`, on the lead's acceptance of `k180_gradual_fall.md` as the working design (all of it proposed until the owner reads it). It **replaces `k162_tranche_plan.md` where the two differ** and keeps it everywhere else (section "What stands from the K162 plan"). **Disposition:** queued: no tranche starts before the interface and the map are through (K177), and the engine tranche E0 gates the fall's engine work. Each tranche ends with a report to the lead in three parts: done with evidence, thin, not started.

## The order

| Tranche | What | Owner | Waits for |
| --- | --- | --- | --- |
| **E0** | The five engine tests G1 to G5 (`k180_engine_tests.md` and the overlay files in the lead's notes folder) | the lead's Linux run | a gap with no window captures |
| **M0** | The start write: the K162 layout and the K180 start state (`k180_start_state.json`) | the map lane | the lead's word on the names and tags (K162 addendum section 8); E0's G5 for the pledged states' forcing |
| **C1** | Tags, country files and courts of the 55 new realms; Lerendor's five made landless | this lane, with the court lane for Lerendor | M0 committed |
| **C2** | Flags (unchanged from the K162 plan) | this lane, image turns from the lead | the K158 retest; C1's rows |
| **C3** | The ladder: the gradual fall in T1, the hold tools, the treaty lands and the pledges | this lane | C1; E0 (it chooses each fallback) |
| **C4** | T3 to T5 on the ladder | this lane | C3 |
| **C5** | The seven kind trees, then Aenor's and Eronola's additions | this lane | C1; C3 for the fall blocks |
| **C6** | Pools, leaders, pictures, documents | this lane | C1 to C5 |

C1 and C2 still ship in the same build (no tag without its flag).

## E0: the engine first

The five checks of `k180_gradual_fall.md` section 9 run as one overlay in the lead's Linux run. Their results go beside G1 to G5 in the note with their evidence tags, and they choose C3's form:

| Result | C3 builds |
| --- | --- |
| G1 passes | the ladder on the engine's resistance and compliance, read on the occupation map mode |
| G1 fails | the same rungs on a ZIN state variable for rung 4, and a ZIN map mode of the hold in its place |
| G2 passes | Aenor's three holding laws as occupation laws |
| G2 fails | the three as dynamic modifiers on the states |
| G4 passes | the named resistance targets with ids |
| G4 fails | the named targets as state modifiers with `resistance_target` |
| G5 passes | the pledged states need no forcing at the start |
| G5 fails | the pledged states are forced on at the start, as the lapsed ones are |
| G3 | whether Konori's seizure of Tirizetume needs the Truce lifted first (a design choice put to the lead with the result) |

## M0: the start write (the map lane)

In the same write that lays the K162 layout (the K162 plan's M0), from `k180_start_state.json`:
- owner and controller per row: Naizim (706) to Konori and Gaeletanon (2588) to Kunhrim; Aenor starts with 123 states;
- `add_core_of` and `add_claim_by` per row: no Aenor core on the nine lapsed states, no realm core on the 32 rootless ones (the realm claims them), the old crowns' claims on their old lands, the takers' claims on the five seizures;
- `set_demilitarized_zone = yes` on the six treaty states;
- `set_resistance`, `set_compliance` and `start_resistance` on the lapsed and pledged rows;
- Lerendor's side from the file's `lerendor` rules once the map lane's write of Eilaar and Lerendor gives the five small realms and the Loron passes their ids;
- the map lane's checks: no exclave at any stage, no release that cuts Aenor, every sworn and lapsed realm releasable from its cores.

The K162 plan's M0 changes in one point: the seizures that stay Aenor's land at the start are five, not seven.

## C1: tags, country files and courts

As the K162 plan's C1, with these changes:
- **The rootless realms** (the eight march holds and six bought seats) are landless tags with no core at the start: their history file, court and ruling house are written as for every new realm, and their roster rows mark them `rootless` so the fall's data knows they must be named before they can break.
- **Lerendor's five** (DOL, MUS, HRA, ISD, DRN) become landless with their `releaseState` and the `why` texts of `REALMS-to-map.md`, in the same commit as the map lane's write that gives their states to Lerendor (the roster test refuses a landless realm that still holds land). Eilaar (ELR) is the court lane's and is already in the roster (524e6e67e).
- **The old crowns** lose their chartered-dominion start as before.
- **Built (lore lane, 27 November 2026), not applied:** `tools/migrations/aenor_fall_c1.mjs` writes the 64 fall realms' rows after `roster_v2.mjs` in the joint apply (d6a8cce40), from `tools/content/data/world/aenor_fall_c1.json`; their tags are in `docs/plans/roster_v2_build/new_tags_draft.json` (c446376ed); their courts are `tools/content/data/world/aenor_fall_courts.json` (02ecb9b8d).
- **The fall realms' courts (the lead's decision under answer 286, 27 November 2026, for the owner to see):** a fall realm has its ruler, its heir, one advisor and one commander, because a realm of one or two states keeps no more offices; Merandor and Avenora, the revived old crowns, have the standard court of three advisors and two commanders.

## C3: the ladder

**Files:** `tools/content/data/mech_aenor.json` (the fall block), `tools/content/lib/mech_aenor_fall.mjs`, `tools/content/data/diplomacy*.json` and `tools/content/modules/diplomacy.mjs` for the resistance modifiers, `common/occupation_laws` through the module that writes ZIN's laws today (`zin_occupation_light_hand`, `zin_occupation_iron_hand` and the rest), Aenor's fall decision category.

1. **The realm rows** (the K162 plan's C3) with ring, kind, seat and the start hold from `k180_start_state.json`.
2. **The rungs** inside the crack event, in order: seizures (first crack only), lapse (outermost held ring: Aenor's core removed, resistance forced with occupier and occupied), break (outermost held ring: every restless realm, up to `ring_batch`). Naming (rootless to named) runs where its cause happens: the Gilt below 50 for a year (march holds), five years held or a marriage or the claiming old crown's release (bought seats), the next crack (the five single bought states).
3. **The hold rule** reads compliance minus resistance on the seat state against the hold line, with the Gilt as before; the K162 addendum's per-seat loyalty variable is not built.
4. **The named resistance targets** of the note's section 6.2, each with its own id, added and removed by their causes (the Gilt band, the kind, freed neighbours, the old crown's call, Einar's Regard, the Great Crack's year).
5. **The engine's 90 percent uprising** (`resistance_90`, a core resistance modifier whose `on_enable` frees the occupied country's cores) would break the ring rule: its `enabled` block in ZIN's resistance modifiers (written by `modules/diplomacy.mjs`) excludes Aenor as occupier while the fall runs; the fall's own break step replaces it there.
6. **Aenor's holding laws:** *the Gilded Charter* (compliance for gold), *the Lamp's Wardens* (the Houses keep order: resistance target down, Temple Favour up) and *the Golden Guard's Peace* (suppression up, neighbours' targets up), as occupation laws or, if G2 fails, dynamic modifiers; with ZIN's existing laws reused where one already says the same.
7. **The hold tools** as decisions in Aenor's fall category, each with the costs of the note's section 6.4: gild, re-swear, garrison, strike the roll, grant a crown (*Crowns for Calm*), lift the Lamp's Peace (once, with its full price: a crack, Temple Favour's fall, a year without the Houses' bread, the shore sees no longer kneeling by themselves), redeem a pledge (before the first crack only). Every cost line follows `hoi4-decisions-missions` (at most four spendable costs, a complete cost tooltip, the blocked state readable).
8. **The treaty lands:** each treaty's break as a decision of its holder with its price (Konori's war goal, Hirolon leaving the Oath's faction, Kilinti's hostility, the Folding Terms lifted only by a free Eronola as its first focus).
9. **The release effect** of the K162 plan (`release_puppet` under *Crowns for Calm*, else `release`; the levy home by `transfer_units_fraction`; the kind's militia; the realm's lean and league).

**Source for steps 7 and 8 (the lead, 27 November 2026):** Aenor's tree rework (`docs/plans/aenor_rework/plan.md`, approved under answer 286) is the source for the hold tools and the treaty lands. Build them from its section 15.1 (the hold tools as decisions, with their unlocking focuses, costs, cooldowns and AI) and section 5.3 (each treaty's price). Its section 5.1, the Crown's Hand (a balance of power of Gold, Law and Iron), replaces the fall's way flags `zin_fall_way_gold`, `_law` and `_iron` with the range triggers `zin_crown_hand_gold`, `_law` and `_iron`. The focus lane builds the Hand, the Mantle, the institutions and Aenor's tree; read the hand's triggers from there.

**Checks:** `hoi4.event_inspect` and `hoi4.decision_inspect` on the generated files in a scratch copy; `hoi4.script_validate` on the crack, lapse, break, naming and release bodies; the AI weights through `hoi4_ai_probability_auditor`, baseline, patch, then `analysis: "compare"`, with S1, S5 and S6 of the K162 addendum and S7, S8 and S9 of the K180 note; the fall's tests with their counts moved (`mech_court.test.mjs` and the T3 to T5 tests). The isolated Linux acceptance run is the lead's; its acceptance reads the occupation map mode at 1750.3, 1752.3 and 1754.4.3 against S7 (outer rings redder than inner ones, every quarter).

## C4: T3 to T5 on the ladder

- **T3:** the march holds named when their pay is a year behind; the Captains' Compact once three are free (replacing `zin_fall_captains_rise`); the Pretender as Arcedor, lapsed from the start, whose release at stage IV is the Claimant league's call.
- **T4** (`tools/content/modules/mech_afrit.mjs`): *Offer the Lamp* lowers a Lamp see's resistance target and raises its kneeling; at the Harvest the Lamp's Peace states pass to the Kingdom of Light whole, unless the King has lifted the Peace; kneelers counted by states.
- **T5** (`tools/content/modules/mech_einar_moot.mjs`, `tools/content/data/mech_oak_oath.json`): Einar's Regard target; the moot counts sworn states.

## C5: the trees

The K162 plan's C4, with these additions:
- every kind tree opens with *Under the Mantle*, the branch of its crowned-subject years (keep the roll, hide the levy, write to a side, raise the cry in a held neighbour);
- Eronola's tree opens by lifting the Folding Terms;
- Aenor's tree gains the hold tools at scale (re-swearing a ring, the Golden Guard's garrisons, redeeming the pledges, lifting the Lamp's Peace) and the Parim-alone endings;
- the achievements of the note's section 10 with the K162 addendum's.

Every tree passes `hoi4.focus_inspect`, render and compare and the `hoi4_focus_tree_auditor` before the next begins, as the K162 plan has it.

## C6: pools, pictures, documents

As the K162 plan's C5, plus one event picture for the lapse notice (a crown-lord's empty chair at the Golden Court) and one for the treaty lands (the Lake Shrines' shore with no soldier on it); `docs/aenor_fall.md` gains the ladder; the K180 note is promoted into the succession spec's fall section when the build is accepted.

## What stands from the K162 plan

C2 (flags) entire; C1's files and checks; C3's compacts, swallowing, buying and marrying; C4's tree order and checks; C5's portrait needs; the risks (AI load, map colours, counts). Where this plan and the K162 plan differ, this plan holds; `k162_tranche_plan.md` gains a line pointing here.

## Risks this plan adds

- **The engine tests may fail.** Each has a fallback in E0's table, and none of the fallbacks changes the design the player sees, only how it is kept.
- **Resistance on 125 states.** The engine already runs resistance on occupied land in every war; the fall adds it on at most about 40 lapsed states at a time (rings in flight). No per-state monthly script is added.
- **Demilitarized land next to Parim** blocks Aenor's own units from two heartland states for the whole game unless the King lifts the Lamp's Peace. The lead chose to keep it; the AI for Aenor must route around it, which the Linux run checks on its first war near the lake.

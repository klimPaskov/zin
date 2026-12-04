# The Stranger's Road: build plan

**Spec:** [docs/specs/04_mechanics/einar_watch.md](../../specs/04_mechanics/einar_watch.md). **Basis:** owner decision K131 (13 November 2026); design choices accepted by the lead under K131. **Disposition:** queued for a build lane; each tranche below is implemented with evidence or reported blocked.

The content builder writes everything. Nothing is written by hand into the mod. Each tranche ends with the mod building and its tests passing, so work can stop after any tranche.

## Where it plugs into what exists

| Existing piece | Change |
| --- | --- |
| `tools/content/modules/mech_einar_scripts.mjs`, effect `zin_einar_pulse` | Calls `zin_watch_pulse` once per pulse |
| Same module, `zin_einar_check_advance` | Requires `zin_watch_road_open` |
| Same module, `zin_einar_set_host`, `zin_einar_clear_host`, `zin_einar_advance_stage` | Call `zin_watch_new_leg` |
| Same module, `zin_einar_start_hunt` (starts the hunt) and the 90-day discovery roll, which is in `zin_einar_stage8_runner`, not in `zin_einar_start_hunt` (checked in T1) | The roll reads the Hidden Council's Clarity (T5) |
| The stage 7 ambush events | Resolved through `zin_watch_resolve_strike` with the canon floor (crew can die, he cannot, on the historical path) |
| The Chronicle trigger `zin_chr_heir_known` | Also true with `zin_watch_knows_name` |
| `tools/content/data/news_reach.json` | Rows for the two tale news events |
| The knowledge-layers data file (X18 text check) | `zin_watch_knows_name` as a gate for the name, so no watch text leaks it |
| `ui_panels.mjs` and the Aoaz bar | A sigil button for the panel, visible to realms in the watch |
| The journey's `on_annex` and `on_capitulation` guards | Also free or move a captive and drop the realm from the arrays |
| `docs/specs/04_mechanics/einar_journey.md` | The "nothing can kill him before stage 9" rule marked superseded by this spec |

New files: module `tools/content/modules/mech_einar_watch.mjs` (exporting `buildEinarWatch(staged, data)`), data `tools/content/data/mech_watch.json` (legs, threads, constants, decisions, operations, events, text), test `tools/content/mech_einar_watch.test.mjs`. Outputs: `common/script_constants/zin_watch.txt`, `common/scripted_effects/zin_watch.txt`, `common/scripted_triggers/zin_watch.txt`, `common/decisions/zin_watch.txt` and its categories file, `common/operations/zin_watch_operations.txt`, `common/game_rules/zin_watch.txt`, `events/zin_watch.txt`, `common/scripted_guis/zin_watch.txt`, `interface/zin_watch.gui`, `interface/zin_watch.gfx`, `localisation/english/zin_watch_l_english.yml` and the other language folders as the builder does for every module.

## Progress

| Tranche | State | Commit | Notes |
| --- | --- | --- | --- |
| T1 Sight | Built, tests pass; not yet seen in game | see `docs/einar_watch.md` | Integration points checked against the code: the pulse runs on the host (or the fallback realm of `zin_einar_arm_pulse`); the hooks are `zin_einar_pulse`, `zin_einar_set_host`, `zin_einar_clear_host`, `zin_einar_advance_stage` and `zin_einar_check_advance`; `zin_loc_einar` was undefined and is now defined by the watch; the hunt roll lives in `zin_einar_stage8_runner`. Engine points settled in the spec's feasibility table |

| T2 The window | Mock-up generated (notes folder `einar_watch_mockup.png`), waiting for the lead's acceptance before the UI worker builds it | — | — |
| T3 Aid, bend and the Whisper-Fair | Built, tests pass; not yet seen in game | see `docs/einar_watch.md` | Simplifications listed in `docs/einar_watch.md` (T3) |

| T4 Strike, the captive and the fall | Built, tests pass; not yet seen in game | see `docs/einar_watch.md` | Deferrals and simplifications listed in `docs/einar_watch.md` (T4) |
| T4b The operations | Built, tests pass; not yet seen in game. Four operations, their phases, AI plans, the captured-agent hook and Bloodguilt | see `docs/einar_watch.md` (The operations) | The twins are hidden from realms with agents; operation and phase art pending (T7) |

## K133: the refocus (13 November 2026, late)

The owner refocused the watch (K133, `docs/specs/INTEGRATION_DECISIONS.md`); the lead decided the build (`docs/specs/04_mechanics/einar_watch.md`, section K133). In order:

| Item | State |
| --- | --- |
| The T2 ribbon window | **Stopped.** The builder was stopped mid-layout; nothing of it was committed. Its unfinished module and source pictures were moved out of the tree (lane scratchpad) |
| The map window | **Layout plan written:** [map_window_layout.md](map_window_layout.md). Next: one new mock-up when the lead passes the image turn, then the sprites, then the build under `hoi4-scripted-gui` |
| The naming gate | **Built** (13 November): no Name before `zin_einar_named`; the Nether's start flag is `zin_watch_heir_lives` and it learns the name at the naming; the Nether's Price sells the Name only after the naming; the Fair opens to outsiders only after it. The deeds' bynames wait for the addendum |
| The spy tuning | **Built** (13 November): without Hearth, Border, Net, Listeners, House or envoy, Clarity is capped at `distant_max` (35), below the Trail line. The envoy counts as near (one of the realm's people rides with him), a reading of the lead's rule for the lead to confirm |
| The Hidden Council after the naming | **Built** (13 November): barred from the watch before the naming; at the naming it joins with Clarity 60 and an open House as strong as a Net; the stage 7 ambush is one stronger and the stage 8 hunt roll is 40 in 100 while it has his trail (compare partial, read by branch: `fixtures/probability_baseline.md`). The rest of T5 (the Council as a buyer, the Deliverer asking a captor, the palace rescue window) stays as specified |
| The stage 8 legs | **Built** (14 November): the Magical Lands follow the landfall after 360 days (`forest_after_days`), war or no war; the new journey event `zin_einar.171` *The Warning at Miherta* brings him to Mirolon 60 days after `.168`; the map's 17 stops (`data.stops`) are set as he moves (`global.zin_watch_stop`) and each realm's believed stop travels with its tidings (`zin_watch_seen_stop`). The deeds of these stops wait for the addendum |
| Deeds, bynames, the Company, the Following | The addendum is accepted (a41488322). **C1, the Company core: built** (15 November): the roster, the four states, joins on the built events, partings by stop key, Ward by part, the strike's victim choice, and the crew's fate from the journey's ambush result (now decided once in `zin_einar_ambush_resolved`). **C2, deeds and names: built** (15 November): the deed events `.200` to `.204`, the Mending on `.61`, the witness on the passes on `.171`, the byname ladder, and the conflicts 1 to 4 and 6. **C4, the Following: built** (15 November): the eight bands from deeds, their losses (delay, captivity, a blow in their land, the cliff), Ward and exposure on the road, *Promise Him Spears* and the lapse of sworn realms. **C5, the Return and the crown: built** (15 November): the bands muster in both Host paths, sworn realms keep or break their promise at `.94`, and the crown names up to four survivors and pays their home realms in Oath-marks. **C3, realm-sent companions: built** (15 November): a friend sends an unhired advisor (the addendum's fallback), at most three envoys, *Walks with the Stranger* at home; a fallen envoy is retired and remembered (*Remembered Dead*), a living one comes home at a capture, the fall, the crown (+2 Oath-marks) or by *Recall Our Envoy*. C5's leftovers are built (see the K134 row). Next: C6 when the window lands, then C7 |
| K134 K1 The road and the stops | **Built** (15 November): stage 8 as a data road of 14 legs (floor 1753.6.1, story pace, skips), stops 18 to 26 with a visit order and the route, places and sea legs; the forest timer and the Mirolon clock retired. **K2 (the north): built** (15 November): events `.210` to `.216`, Eskvar, band 9, Dondor sworn, the Cowl Strand skip. The new weighted options go to the probability auditor with S14 and S15 when the heavy-job slot allows. **K3 (round the Wall): built** (15 November): `.217` to `.219`, Shaedun, the fen skip with its extra days, the forest's arrival from the north. **K4 (south and east): built** (15 November): the dragon asked on the second visit (`.88`, C9 kept), `.220` the night at Fornia, `.221` the testimony (the east's kneel bias hook, band 10, Kersal, Hadric's witness), leaving Alerhia on the proclamation. Left: the Zilin-coast crossing when Mirolon has already fallen. **C5's leftovers built** (15 November): Werorn and Panyo as Host commanders, band 8's palace discount, the envoys' option at `.94`; Alorid and Garid wait for portraits. **C3 built** (15 November). **K136 texts** (15 November): Kvitbern in the byname ladder, Sulvar in `.88`, `.169`, `.90`, `.92` and the Return, the saddling deed, the dark King of `.215` not human. **K137 Gektor: built, proposed** (15 November): stop 27 Nyelakraniel, `.222` to `.224`, the Varner variants and `.168`'s lore bonus (`k137_gektor_stop.md`). Next: C6 and the window worker, the probability baselines S8 to S18, then C7 and K5 |
| Turn His Road and alternate legs | **Queued.** The researcher had finished before K133 arrived; its proposal stays as written (`alternate_legs_proposal.md`) |
| Further favours, the named court companion | **Queued** |
| The four intelligence operations (T4b) | Built and committed (`c75ba2a36`) before K133 reached the lane; the lead's disposition decides whether they stay or are unhooked |

## Dispositions of the T3 simplifications (lead, 13 November 2026)

| Simplification | Disposition |
| --- | --- |
| Turn His Road built as Close the Fords | **Restore.** Close the Fords stays as its own act. Alternate legs are proposed in `docs/plans/einar_watch/` with the vault passage for each, the lead checks them against canon, then Turn His Road chooses among them. After T4, before the window is called done |
| The buyer chooses the Fair's price | **Build the spec:** the seller sets the ask (word, arms or coin) when it offers, and the buyer accepts or refuses. Done with T4 |
| A favour calls in military access only | **Queued** until after T5: more favour kinds (a vote, a passage, a loan of soldiers) need the systems those favours touch |
| A companion is a cost, not a person | **Queued for T6:** a named member of the realm's court sent with him and missed at home |
| The false-tongue mark at exposure | **Accepted as built.** Its timing completes in T4 (a strike at a ghost also exposes the lie) |
| Invite Him as a Regard bid | **Accepted as built.** It matches the spec's "legs that allow a choice" |

## Dispositions of the T4 simplifications (lead, 13 November 2026)

| Simplification | Disposition |
| --- | --- |
| The ambush had no soldiers-near-place check | **Restored as a reach rule** (built 13 November): a realm strikes only where it can reach. It borders the realm that keeps him, hears that land by the K61 reach rules, or has a web of agents or riders there (`zin_watch_in_reach`, on every blow). No world iteration: the striker is checked against the host's land only |
| A prison is a ten-division garrison | **Queued** with its reason: ZIN has no prison building or state feature to read; a named keep needs one |
| Seasonal leverage is arms only | **Queued** with the favours after T5 |
| Gala's own rescue | **Queued for T6**, the AI |
| The escape as an engine mean-time event | **Changed** (built 13 November): a scheduled check on the captor at the journey pulse (`zin_watch_escape_check`), never evaluated for every country |
| Probability evidence | `hoi4.probability_inspect` on the strike's `random_list` under three named scenarios; the escape's per-pulse and cumulative odds from the same constants. Kept fixture: `fixtures/probability_baseline.md` with the frozen snapshot and its hash |
| The four intelligence operations | **Built in T4b** (13 November) |

**AI (all tranches).** Every decision and event option carries a flat base weight from `mech_watch.json` (`literals.ai`, `t4.literals.ai`) plus the riders offer's friend and tale modifiers. The weights by actor and stance in the spec's AI table are T6. T6 starts with `hoi4.probability_inspect` baselines once the decisions are in the applied tree, using the named scenarios S1 to S7 and the lead's three (a friend near his road, a rival, an unaware realm). The scenario fixture is kept in this folder, and every change after that goes through the audit, patch and compare cycle.

## Tranches

### T1. Sight

**Goal:** realms enter the watch, hold Clarity through threads, receive delayed tidings, and drop out when contact is lost. No window yet: a debug decision prints a realm's picture.

- The legs table (each stage's legs, places from the key sites, land or sea).
- The arrays, the pulse hook, `zin_watch_join` and `zin_watch_leave` with the cap, thread recomputation, gain and decay, tidings delivery, the riders offer to neighbours, the two tale news events, *Ask After the Stranger*, *Plant Listeners on the Road*.
- The Name flag and its sources (Gala's telling, his own word in stage 8).
- Script constants for every number.
- **Checks:** unit tests for the generated script (every number is a constant; no `every_country` on a timer; arrays bounded); `hoi4.script_validate` on the effect and trigger bodies under their scopes; `hoi4.event_inspect` on the event chain; a scenario test that a thread cut leads to leaving the watch. Verify `find_lowest_in_array` in the installed documentation, or take the fallback in the spec.

### T2. The window

**Goal:** the panel shows a realm its own picture.

- Handoff to `hoi4_event_ui_worker`: scripted GUI `zin_watch`, window `zin_watch_window` in `interface/zin_watch.gui`, sprites in `interface/zin_watch.gfx`, entry from the Aoaz bar sigil; regions and states from the spec's composition table; resolutions 1920×1080, 1600×900 and 2560×1440.
- The reference: a mock-up generated first and accepted by the lead, then native elements mapped to it; `hoi4.gui_inspect` and `hoi4.gui_render` before editing and after every layout, asset, text or state change; a matched final comparison for each state.
- Placeholder sprites only as registered names until the art turn; the tranche is reported as art-pending until the final art is in.
- **Checks:** every state rendered (whisper, trail fresh and old, ghost caught, captive, lost, name held); no element outside its background; the dirty variable is the only refresh.

### T3. Aid, bend and the Whisper-Fair

**Goal:** friends and bystanders can act.

- The aid and bend decision families with their costs, the escort and envoy mechanics, Ward, Oath-marks, ghost-trails, the Whisper-Fair (sell, share, lie, the false tongue mark), the Nether's Price.
- Every targeted decision uses `target_array`.
- **Checks:** `hoi4.decision_inspect`; each cost shows a full tooltip and a blocked reason; an exploit pass (no free repeatable gain, no stacking of escorts beyond the cap, no selling to oneself through a puppet).

### T4. Strike, the captive and the fall

**Goal:** the owner's "kill him or capture".

- The Mark, the three blows, `zin_watch_resolve_strike`, exposure, the captive family (hold, ransom, hand over, turn, kill), the chains breaking (a mean-time event, designed with `hoi4-mtth`), rescue, the heir's fall, Bloodguilt, the Banner Without a King with the second bearer, the game rule `zin_rule_einar_fate`.
- The four operations and their decision twins for players without the intelligence agency DLC.
- The journey spec's superseded rule updated in the same change.
- **Checks:** every result reachable in a seeded test; the historical path never yields a lethal strike before stage 9; `zin_einar_lost` set by exactly one effect; the endings tests still pass; verify the soldiers-near-the-place trigger or take the fallback.

### T5. The Hidden Council's net

**Goal:** the Council hunts by the same rules as everyone, with its own threads.

- The House thread from the Council's footholds, the Council as a buyer at the Whisper-Fair, the discovery roll reading its Clarity, the Deliverer asking a captor for the prisoner, the palace rescue window.
- **Checks:** the Worshipdom's secrecy rules hold (no text names Afrit before the reveal); the Afrit spec's tests pass.

### T6. AI and the probability audit

**Goal:** the AI behaves as the spec's table says.

- Weights for every decision and operation by actor and stance.
- The audit cycle: `hoi4_ai_probability_auditor` sets baselines for scenarios S1 to S7 with `hoi4.probability_inspect`; immutable pre-edit copies and hashes; the patch; `hoi4.probability_analyze` with `analysis: "compare"` on the same scenarios; a sweep on the strike thresholds.
- **Checks:** the expected orderings and ceilings in the spec hold; unresolved inputs are reported, not guessed.

### T7. Art, achievements, the record and acceptance

**Goal:** finished and seen in the game.

- All art from the spec's table through `hoi4_imagegen` in the lane's image turn, mirrored into the art working copy, with provenance.
- Achievements with their 64×64 icons.
- The Chronicle entry and loading tips that mention the road without spoiling the name.
- The mechanic document `docs/einar_watch.md` (what it does, step by step, how it meets other systems, the icon list and wiring, future ideas) and any new reusable effects in `docs/zin_dynamic_effects.md`.
- Audits: `hoi4_decision_mission_auditor`, `hoi4_localisation_auditor`, `hoi4_feature_completion_auditor`.
- The Linux acceptance scenarios 1 to 11 of the spec, with captures viewed beside the mock-up.

## Decision icons

Reuse from the journey's catalog where the picture already says it; everything else is new art in T7.

| Decision | Icon |
| --- | --- |
| Ask After the Stranger | catalog `footprints_snow` |
| Plant Listeners on the Road | new: an ear at a road post |
| Send a Companion | catalog `handshake_oath` |
| Shelter Him | new: a lamp behind a shutter |
| Lend an Escort | catalog `banner_plain` |
| Send Ships | new: a prow in fog |
| Send Healers | new: a bound hand |
| Send Guides | new: a staff and a pass |
| Gifts for the Road | new: a wrapped blade |
| Lay a Ghost-Trail | new: two sets of footprints parting |
| Invite Him | new: an open hall door |
| Turn His Road | new: a forked road |
| Summon Him to Court | catalog `scroll_sealed` |
| Hold the Passes | new: crossed spears at a gap |
| Sell Tidings, Buy Tidings | new: a whisper behind a hand; a purse and an ear |
| The Nether's Price | new: a coal in an open palm |
| Shadow Him | catalog `eye_watchful` |
| Ambush on the Road | new: a bent bow in brush |
| Knives in the Dark | catalog `lone_sword` |
| The Snatch | new: a sack and a rope |
| Hold Him | new: a barred window |
| Ransom Him | new: a scale with a ring |
| Hand Him to the Deliverer | new: a lamp over bound hands |
| Honour the Captive | new: a cup set before a chained man |
| Free the Stranger | catalog `chain_broken` |
| Raise the Banner Without a King | new: a banner over an empty saddle |

## Open points for the build lane

- Bind the costs named in the spec to ZIN's actual economy keys (coin, consumer strain, the Light's condemnation) from the shared contract before T3.
- The legs table needs the map as it stands after the border rewrite (K128) and the key-sites resolver; rerun `node tools/content/write_sites.mjs` after any map write.
- The two `[unverified]` engine points in the spec's feasibility table are checked in T1 and T4 before they are relied on.
- Bind "the Nether" of the spec to the roster realm that Ulgoch rules, and "the Worshipdom" to the realm Afrit rules, through the journey data's country names.

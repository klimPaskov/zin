# The ZIN program: goal, road and state

**Status:** in progress. This file was brought up to date on 23 November 2026 from the owner's brief of 21 November 2026 (`docs/specs/owner_brief_20261121.md`), his answers up to 176 (`docs/specs/owner_answers_20261121.md`; a newer answer wins), the lead's status (`docs/plans/zin-lead/STATUS.md`), the git history and counts of the repository's files.
The brief and the answers govern the program; the handoff package of 24 October (`docs/zin-handoff/`) and its A-checks are kept below as an earlier record and are superseded where the brief or an answer says otherwise.

This file is the program record: the goal, the road to the owner's playtest and where each lane stands.
The lead's working notes, with the running sessions and their latest reports, are in `docs/plans/zin-lead/STATUS.md`.

## The goal

ZIN is a complete, playable Hearts of Iron IV 1.19 total overhaul set in **Aoaz**.
From the main menu to the end screen, nothing the player sees, hears or reads is vanilla or real-world.
The campaign opens in 4A 1748 of the Fourth Age: the Golden King reigns, Einar has not appeared, Afrit is hidden, and Aoaz seems at peace.
The established storyline runs to 4A 1760; the sandbox continues to 4A 1800.

The brief of 21 November widened the work into an active worldbuilding overhaul: a believable world with its own peoples, cultures, realms, histories, names and languages; a map whose terrain, climate and borders follow the land; flags, portraits and an interface of ZIN's own; meaningful events; the in-game Chronicle; and a separate novel that follows Einar.

## The road to the owner's playtest

The owner will livestream his first playtest of ZIN (answer 145).
Before that, everything must be confirmed playable: an internal playtest with captures and the live tools, obvious faults fixed, and two whole-game runs, one on the historical setting (who wins and what happens) and one not, to compare.
The trailers are made only once the game is final and tested (answer 167).
Until then the work is the interface and the assets, in bulk, because they take the longest (answer 167).

| Step | What it needs | State on 23 November 2026 |
| --- | --- | --- |
| 1. Interface | A full pass over every window: obvious faults fixed, bad layouts re-laid, redesigns where needed (answer 170); the list is `docs/plans/interface_r3/surfaces.md` | Lanes ui-a and ui-b at work. Answer 173: the "Other realms" label (f32ef9d40) and the centred event buttons (f965f9526) are done in the sources; the state view C2 with full detail and the Golden Court B2 are to build; "realm, not country" across all player text is to sweep |
| 2. Assets in bulk | Each unique focus tree its own icons, each event story its own pictures (four per request, exact crops), each visible idea its own picture, ZIN's own medals (answers 169, 174); the first ten of every family shown to the owner, then the rest on his approval (answer 170) | The assets lead and two Haiku lanes: manifests written, first ten of focus, idea and event pictures drawn (e4fceef2b) and waiting for the owner; nothing installed |
| 3. Flags v2 | Arms and four ideology flags for every realm, drawn as battle banners that read from afar, with strong contrast (answers 152, 163, 171) | Worker 7: the contrast round is drawn and gated (36728ded1); the set waits for the owner before it is installed |
| 4. Ruler portraits | Every new realm's ruler, majestic where the realm has a clear ruler (answers 153 to 162) | Accepted family by family; held for the joint apply with the second roster |
| 5. The second roster and the rebuilt map | The relief, then provinces, states and coasts along ridges, rivers and shores, then the realms of roster v2 on the accepted borders (answers 93, 154, 158) | Ownership pass 13e accepted for now (answer 158); Kingson in its pocket beyond the Wall as an independent Oath ally (answer 154); relief looks V6 and V7 drawn, V6d's game look still to shoot, the owner picks one; the map write waits for Agent Tools 4.20.0 (`docs/plans/map_rebuild/pilot.md`); the joint apply is planned in `docs/plans/roster_v2_build/plan.md`. The Chronicle's second edition ships with it |
| 6. Integration build | A build of the current sources, its apply plan read by the lead, then applied and committed | The last apply is dbb335478 (22 November); zin-build is making the next build to its apply plan |
| 7. Whole-game runs | Historical and non-historical, 4A 1748 to 4A 1800, on the next build (`docs/plans/longrun/`) | zin-longrun: the harness holds (t2-hist); runs go in resumable ten-year chunks (211937c32); faults L1, L2, L4 and L5 fixed in the sources; L6 (the first-day wars barely fight) and L7 (focus equipment gifts without the technology) open |
| 8. Internal playtest | Captures and the live tools over the opening hours of several realms; obvious faults fixed | After steps 1 to 7 |
| 9. Trailers | A cinematic launch trailer and a tutorial trailer showing the agentic tools, with ZIN as what they built (answers 145, 165, 166) | On hold until the game is final and tested (answer 167); the plan is in `docs/plans/trailers/` |
| 10. The livestreamed playtest | The owner's | After step 9 |

On 22 November, before answers 167 to 176 widened the interface and asset work, the lead estimated the game ready for the stream around 10 to 14 December 2026; that estimate is not re-measured here.

Beside the road:

- **3D models.** No batch production until the 3D workflow is ready (answer 151). Two ZIN hulls, Aenor's High-Castled Warship and the Oared Galley, are made as work on the 3D route; the other hulls use the base game's ship models until ZIN's own exist (answer 176).
- **The novel.** A separate work in four books (answer 175): Books One and Two are written; Book Three (the East, Parim, the Moot and the gathering before the Waste) is being written in `docs/novel/book_three/`; Book Four is the Waste, the bluff and the crown.

## Lanes (23 November 2026)

| Lane | Session | Work |
| --- | --- | --- |
| Lead | `local_53707d90-8eb6-4aac-b5e6-f2e34a50ecb8` | Coordinates the lanes, asks the owner, reads every apply plan |
| ui-a | `local_dcf41604-f46c-47e9-9bb6-f0e2cb63943f` | Focus tree, text size and contrast, window order, map chrome |
| ui-b | `local_672791f4-7281-41dd-87e1-42f654265c0f` | Windows: the state view, the event window, the Golden Court, icon families (`docs/plans/ui_lane_b/README.md`) |
| assets-lead, assets-h1, assets-h2 | `local_87bd5843-bd6b-42d6-b517-dfbdfd4688a0`, `local_5fb983ec-e902-4f0d-a618-59fac184a01b`, `local_e1af9fa4-cfc1-4d09-8c29-744ecaf79753` | The bulk redraw of focus icons, idea and event pictures (`docs/plans/assets_bulk/README.md`) |
| worker-7 | `local_b3ef057e-2282-4a3b-905b-1c786d57276d` | Flags v2 (`docs/plans/flags_v2/README.md`) |
| worker-6 | `local_6a5b467e-774f-4d9f-8d50-f03c43ad9f55` | Standby worker; takes tasks by the lead's message |
| map-relief | `local_39aee509-e572-41e8-9d45-3293c317de3a` | The relief looks V6 and V7 (`docs/plans/map_relief/prototype.md`) |
| zin-build | `local_101669ef-37a4-4a9a-9527-0915162816d8` | The next integration build, to its apply plan |
| zin-longrun | `local_6c14df63-bcb6-4592-85de-e34922c8fa40` | The whole-game runs and their faults (`docs/plans/longrun/`) |
| novel-bible | `local_020b6770-a2ca-4bd5-b5be-5de27c28e857` | The novel (`docs/novel/`) |

Every build, game start and map write takes the machine's heavy-job slot first (`hoi4-factory/scripts/heavy-slot.sh`).

## What the game holds (counted 23 November 2026)

From the game files of the applied build dbb335478:

| | Count |
| --- | ---: |
| States | 2,620 |
| Strategic regions | 844 (680 land, 164 sea) |
| Realms | 312, of which 303 hold land at the start |
| Reserved tags for released and formed realms | 75 |
| Peoples (national spirits) | 10 |
| Cultures | 124 |
| Ideologies | 4: Light, Dominion, Shadow, the Wild |
| Focus trees | 137, with 6,564 focuses |
| Events | 1,673 |

From the accepted sources not yet in the game: roster v2 (`docs/world/roster/roster_v2.json`) holds 337 realms on the map and 151 behind it; the accepted ownership (`tools/content/data/world/ownership_v2.json`, pass 13e) gives 2,432 of the 2,620 states to 335 realms and leaves 188 wild.

## Open owner decisions (23 November 2026)

- The relief look: V6 or V7.
- The flag set after the contrast round (answer 171).
- The first ten of each asset family (answer 170).
- The first-day war of the Runaways, which cannot be fought by land on the accepted borders (4d3612d1f, `docs/plans/longrun/l6/README.md`).
- His finer notes on pass 13e (answer 158: "Ill nitpick later").

## Resume packet

1. Read this file, then the brief and the answers, then `docs/plans/zin-lead/STATUS.md`.
2. Repositories: the mod `C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin` (work branch `zin/integration-r3`, merged to `master` when checks pass); the tool `C:/Users/klimp/Documents/Projects/hoi4-agent-tools`.
3. Build: `cd tools && node content/build.mjs`; tests: `npm test`; apply: `node --import tsx content/apply.mts plan|apply`, always reading the plan's written and deleted lists first.
4. Verification: the isolated Linux harness `tools/acceptance/` at any time under the slot; HOI4 Live Tools on the Windows game only between 00:00 and 08:00 local time.

---

## Earlier record: the handoff checks of 24 October 2026 (superseded)

The record below was the program file from 24 October to 5 November 2026, kept unchanged for history.
Its A-checks predate the owner's brief of 21 November and his answers 1 to 176; where they disagree, the brief and the answers win.
Its states are not current: for example the roster has grown from 156 realms to the second roster above, and the Erdae and Aoaz exchange, the drawn-map import and many other rows have long been done.

**Status:** In progress. Goal set 18 October 2026, rewritten 19 October 2026, and re-based on 24 October 2026 on the handoff package `docs/zin-handoff/` (requirements R-xx in `02-TOTAL-OVERHAUL-SPEC.md`, acceptance checks A-xx in `04-EXECUTION-AND-ACCEPTANCE.md`).

This file is the single progress record. The criteria are the A-checks of the handoff package; this file does not keep a second checklist. Anyone resuming after a context reset reads this file first, then the resume packet at the end.

### The goal

ZIN is a complete, playable Hearts of Iron IV 1.19.3 total overhaul set on **Aoaz** (the main setting, formerly called Erdae), delivered as one finished assignment. From the main menu to the end screen, nothing the player sees, hears or reads is vanilla or real-world. The campaign opens in 4A 1748 of the Fourth Age: the Golden King reigns, Einar has not appeared, Afrit is hidden, and Aoaz seems at peace. The established storyline runs to 4A 1760; the sandbox continues to 4A 1800. Planning, a demo, a first map import, a new main menu or a partly converted game do not count (R-00).

### Completion criteria

A criterion is **met** only when its check has run on the current build and passed, with the evidence recorded below. "Linux run" means the isolated Linux game under the shared WSL lock `/tmp/hoi4_wsl.lock`, with the clock unpaused (`tools/acceptance/`); the Windows game is never launched, automated or captured. The definition of done is 04, section 7.

| Check | Requirement | State | Evidence (date) |
| --- | --- | --- | --- |
| A-01 | R-01 Erdae and Aoaz exchanged | migration applied; check added; game files regenerate at the next apply | `81bc85a`, `tools/migrations/aoaz_name_exchange.applied.json`, `docs/lore/names_traceability.md`, text-scan rules `bw_setting_names_*` (24 Oct) |
| A-02 | R-02 Great Wall a natural range | sources corrected (K2, P4 and P13 void); vault and map pending | `INTEGRATION_DECISIONS.md` K2 (24 Oct) |
| A-03 | R-03 Zol's servant in the war | waits for owner question Q-03 | |
| A-04 | R-04 contradiction register | retcon rows written for every correction; Kusven, Kusmeel and the Ember Lands migrated in the documents (builder data after integration) | vault `Names and Retcons.md`; `docs/lore/names_traceability.md`; `1e14c95` (24 Oct) |
| A-10 | R-10 drawn map imported through MCP | MCP worker designing the import (ZR-2) | |
| A-11 | R-11, R-18 terrain, relief, rivers, edge | not started | |
| A-12 | R-12, R-15 borders and regions | not started | |
| A-13 | R-13 coherent sea names | not started | |
| A-14 | R-14 the Nether below the Ember Lands | dossier in progress | |
| A-16 | R-16, R-17 settlements, resources | not started | |
| A-19 | R-19 regional dossiers | written for all 13 regions, Hirolon and the Nether; consumers (map, roster, content, art) still to be checked against them | `docs/lore/regions/` (`16c9743`, 24 Oct) |
| A-20 | R-20, R-21, R-26 peoples, cultures, forms | roster data: 156 realms with people shares, cultures, faiths, calendars and political forms; 5 new languages and 30 cultures; not yet merged into the builder | `tools/content/data/world/roster.json`, `languages_new.json`, `cultures_new.json` (`a6b193a`) |
| A-22 | R-22 Hirolon | sovereign giant kingdom (K13) with Tirlan as protectorate; dossier and history written; map pending | `docs/lore/regions/hirolon.md`, history `middle_lands.json` |
| A-24 | R-24, R-25 fewer elves, varied Middle Lands | roster: elven realms 65 to 17; dwarf holds, goblin realms, gnomes, small folk, Baelim; not yet in game | `docs/design/roster.md` |
| A-27 | R-27 real tags below 439 | tags derived for the new roster (156 plus 75 dynamic = 231, check clean); migration of Y-tag references pending | `tools/content/lib/tags.mjs` (`6af039b`), `roster.json` |
| A-28 | R-28 country and faction names | not started | |
| A-29 | R-29 population | not started | |
| A-30 | R-30 to R-32 twelve gods, calendar, faith | pantheon accepted by the owner (K28); calendar module not yet rebuilt | `docs/lore/references/pantheon.md`, `calendar.md`, `tools/content/data/world/pantheon.json` |
| A-33 | R-33 knowledge layers | register of 84 hidden facts and the X18 check specification; check not yet built | `docs/lore/references/knowledge_layers.md` |
| A-34 | R-34, R-35 wizards and magic | 15 traditions, Bastian (K17), practitioners documented; in-game presence pending | `docs/lore/references/magic_and_wizards.md` |
| A-40 | R-23, R-40, R-41 bestiary, devils, ecology | all 67 photos transcribed and checked; owner answers applied; bestiary expansion and ecology in play pending | `docs/lore/sources/bestiary_cards.md` |
| A-45 | R-45 regional histories | 13 region files, all 156 realms, every file passes `validateHistory`; content consumers pending | `tools/content/data/world/history/` (`ac51526`) |
| A-46 | R-46 alternate history | design and soft-lock audit (37 findings, 9 critical) written; owner answers K34; implementation pending | `docs/design/alternate_history.md` (`cf35546`) |
| A-47 | R-47, R-48 continuing lore, references | in progress | |
| A-50 | R-50, R-51 naming | generator built (19 Oct); revision pending | |
| A-52 | R-52 clean text | text scan built (19 Oct) | |
| A-60 | R-60, R-67, R-68 ruleset, rules, inherited systems | stage 2 built (19 Oct), unverified in game | |
| A-61 | R-61 focus trees | 95 trees written (19 Oct); integration round 3 running | |
| A-62 | R-62 mechanics | slices written; integration round 3 running | |
| A-63 | R-63, R-64 story, events, decisions | crown and world events written; integration round 3 running | |
| A-65 | R-65 characters and portraits | not started | |
| A-66 | R-66 AI | forces and templates built (19 Oct) | |
| A-80 | R-80, R-81 interface coverage | reskin infrastructure; 204 textures pending (19 Oct) | |
| A-82 | R-82, R-83 states, resolutions, tooltips | not started | |
| A-90 | R-90 owner's branding | not started | |
| A-91 | R-91 gfx standard | `lib/gfx_standard.mjs` written (19 Oct), not wired | |
| A-92 | R-92 flags | heraldic grammars for 53 cultures and 18 peoples, forbidden motifs, dynamic-tag rules; designs to regenerate for the new roster; no images yet | `docs/specs/08_art_and_assets/06_heraldry.md` (`a17392a`) |
| A-93 | R-93, R-94 unique art, units and 3D | manifest and checks built; Meshy not connected (24 Oct) | |
| A-96 | R-96 music and sound | waits for Q-08 | |
| A-98 | R-98, R-99 zero errors, sweep, observer runs, save and load, performance | not started | |

#### Owner review rules (19 October 2026) and their checks

| Rule | Checked by |
| --- | --- |
| F1 no bureaucratic names | A-28, A-52 |
| F2 real three-letter tags, total below 439 | A-27 |
| F3 no country named after its leader | A-28 |
| F4 flags with culture and purpose | A-92 |
| F5 coherent geography, the Nether below the Ember Lands | A-11, A-13, A-14 |
| F6 no debug or placeholder text, no separators in names | A-52 |
| F7 lore quotes carry worldbuilding | A-52 |
| F8 gfx standard (transparent emblems) | A-91 |

#### Where the 19 October criteria went

M1 to M9 are A-10 to A-16 and A-27; W1 to W5 are A-19, A-20, A-29, A-45, A-50; T1 is A-30 (the calendar is rebuilt on the twelve gods); T2 to T5 are A-52, A-60, A-80; S1 to S5 are A-60 and A-62; U1 to U3 are A-80 and A-82; C1 to C5 are A-61, A-63, A-65; A1 to A4 are A-91, A-93, A-96; AI1 and AI2 are A-66 and A-46; V1 to V6 and P1 to P4 are A-98 and the tranche discipline of 04, section 3.

### Scope decisions

- **All of it is in** (R-00). Nothing is deferred to a later pass; a blocker is reported with evidence (04, section 6) and never counted as done.
- **Order is by dependency** (04, section 1): name migrations before new text; the geography and the drawn-map import before states, the roster and the politics step; systems and content revised on the new roster; presentation; proof.
- **Owner questions** Q-01 to Q-10 (`docs/zin-handoff/01-CONTEXT-AND-CANON.md` section 7, sent 24 October 2026 as `docs/zin-handoff/OWNER-QUESTIONS.md`) block only the work they name.
- **Out of scope:** written languages beyond English (the other nine copy English), multiplayer balance, Steam Workshop publishing.

### Progress log

| Date | Tranche | What happened | Evidence |
| --- | --- | --- | --- |
| 24 Oct 2026 | T0 | State reconciled (`docs/zin-handoff/STATE-DELTA.md`); the 19 October work preserved in nine commits on `zin/integration-r3`; the dedicated MCP worker started (separate session, `claude-opus-5-5`); owner questions sent; Erdae and Aoaz exchanged; corrections K1 to K8 recorded | `f8e3ba4` to `81bc85a` |

### Resume packet

1. Read this file, then `docs/zin-handoff/README.md` and the package it lists, then `INTEGRATION_DECISIONS.md` and `CONVENTIONS.md`.
2. Repositories: the mod `C:/Users/klimp/OneDrive/Documents/Paradox Interactive/Hearts of Iron IV/mod/zin` (public; work branch `zin/integration-r3` until the build is green, then `master`); the tool `C:/Users/klimp/Documents/Projects/hoi4-agent-tools` (owned by the MCP worker; request record `docs/plans/zin-requests.md` there).
3. Build: `cd tools && node content/build.mjs`; tests: `npm test`; apply: `node --import tsx content/apply.mts plan|apply`.
4. Verification: the Linux harness `tools/acceptance/` under `/tmp/hoi4_wsl.lock`. Never launch the Windows game.
5. The lead's working notes and the state of running agents are in `docs/plans/zin-lead/STATUS.md`.

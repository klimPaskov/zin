# K133 addendum: the Company, the Following and the deeds of the road

<!-- Disposition: accepted by the lead for build on 14 November 2026 within the owner's K133 authorization ("make decisions yourself"), with the adjustments in the next section. Proposed lore in it stays proposed until the owner accepts it. -->

## Lead's acceptance and adjustments (14 November 2026)

The lead accepts this addendum as the design for the Company, the Following, the deeds and the bynames. It is not owner canon: every new name, every deed marked proposed and every proposed people in the Company stays a working label or a proposal until the owner accepts it.

- **Build order:** C1 (the Company core, with the journey's ambush result as the only rule), C2 (deeds and the byname ladder), then the Company and Following plates of the map window (C6), then C4 and C5 (the Following and the Return), then C3 (court members sent by realms) and C7. Nothing beyond this list is added to the watch afterwards without the owner.
- **The herd name:** the owner picked Kvitbern, White Bear (K136, 14 November); Lyktar is superseded.
- **Conflicts 1 to 4** (Golbran called purple in events `.87` and `.90`, the two name mismatches in `.165` and `.155`, "the war-king of the West") are fixed with C2. Conflicts 5, 6 and 8 are part of C1 and of the build lane's K133 gates.
- **For the owner:** the herd name; the dragon's name or none; whether ice trolls and reed-serpents may stand with him; whether parted companions return at the Return; the companions' and bands' working names.

**Status:** this is a proposal written by the improvement-loop planner on 13 November 2026 for `docs/plans/einar_watch/k133_addendum.md`. **Basis:** the owner's words of K133, which are canon where they state facts (`docs/lore/vault/Sources/Owner lore 2026-11-13 - Einar on the road.md`, lines 13 to 33), and the lead's decisions (1) to (8) in row K133 of `docs/specs/INTEGRATION_DECISIONS.md`. Nothing below is accepted until the lead records it. Every new name is a working label for the owner.

**Prior plans:** `alternate_legs_proposal.md` is queued by K133 (7) and `fellowship_study.md` is a study, so no unresolved addendum covers this scope. Only the build lane's map window, naming gate, spy tuning, Hidden Council gate and stage 8 legs are taken as given. The stage 8 legs are referred to here as **8a** (the Magical Lands, Varner), **8b** (Mirolon) and **8c** (Selen and the courts). The lane's own identifiers replace these labels.

**Verdict:** this is a bounded expansion and it should not open new breadth. The Company and the Following are two data tables plus a handful of effects hung on events that already fire, and they feed the existing measures: Ward, Delay, Renown, Regard, Envoy threads, the stage 7 ambush, the Host of the Heir and Oath-marks. After this addendum, the next pass on the watch should be a closure handoff, not more mechanics.

## Evidence used

- **Canon (vault):**
  - `07 - History/The Fourth Age of Aoaz.md`, sections IV to XI: lines 59 to 69 (no name, the tribes, the villagers' deeds, the bynames, the islands), 77 (the Mirror), 83 (the crew), 87 to 91 (the informants and the ambush), 127 to 131 (the warnings and who believed), 153 to 157 (the return and the coalition) and 175 (the gods remember "the common people Einar had protected on his travels").
  - `03 - Figures/Einar.md` lines 15 to 23 and 30.
  - `07 - History/The Journey of Einar.md` lines 9 to 15.
  - `Varner.md` lines 9 to 11, `Golbran.md` lines 9 and 23, `Luisa of Selen.md` lines 9 to 13, `Lerion.md` line 25.
  - `Fourth Age Chronology.md` lines 98 to 109.
  - `Roots of the Cold Lands.md` lines 22, 25 and 35.
  - `Peoples of the New Realms (proposed).md` (ice trolls, Gwyrrith, Streimai: proposed peoples) and `Roots of the New Realms (proposed).md` line 113 (Zilmora).
- **Built systems:**
  - Journey spec: `docs/specs/04_mechanics/einar_journey.md`, stages 1 to 12.
  - Watch spec, feature doc and tranches: `docs/specs/04_mechanics/einar_watch.md`, `docs/einar_watch.md`, `docs/plans/einar_watch/tranches.md`.
  - Data: `tools/content/data/mech_journey_einar.json`, `mech_watch.json` and `events_world_einar_1.json` to `_3.json`.
  - Modules: `tools/content/modules/mech_einar_scripts.mjs` (lines 85 to 206 and 453 to 509), `mech_einar_watch_t3.mjs` / `_t4.mjs` / `_gui.mjs`.
  - Mirolon's proof and passes: `volgan_southern_dominion.md` section 8.
  - Name sources: `tools/content/data/world/languages.json` and `world/portrait_pools.json`.
- **MCP (read-only):**
  - `hoi4.event_inspect` trace from `zin_einar.54` (revision `884cb11b`) reaches only `.161`. The crew is not modelled as people.
  - `hoi4.event_inspect` lint of namespace `zin_einar` finds 36 `EVENT_OPTION_DANGLING` warnings in `events/zin_einar.txt`, among them `.12`, `.35`, `.45`, `.61`, `.71`, `.72`, `.82`, `.83` and `.84`. Several of these become deed hooks below.
  - `hoi4.probability_inspect` on `zin_einar.83` (analysis `f1fb6166`) came back partial. Missing inputs: `actor`, `scope.has_game_rule` and `global.zin_path_divergence`. Every scenario in F must declare them.
  - `hoi4.gui_inspect` of `zin_road_window` returns `GUI_WINDOW_NOT_FOUND` because the window is not applied. The window section is therefore a layout brief, and its MCP baseline is blocked until the build lane applies the map window.

## A. The Company

**Rule.** A companion is a roster entry in data, not a character, unless it needs a role. It joins through an effect call in an event option that already fires, or in one of the few new deed events in C. At any time it is in one of four states: *with him*, *parted* (gone home, alive), *fallen* or *missing* (believed dead). Parting is what keeps the Company readable. Many walk with him for a stretch, and only canon figures walk to the end. Every companion adds to Ward by its part, not the flat 6 per companion of `ward_companion` (T3).

| # | Name (working) | People, land | Status | Joins | Part and play | Leaves |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Alorid** (variants: **Humha** for a yeti ice host, **Nuumo** for a giant one) | Reindeer-clan hunter of Kvittumm, granddaughter of Old Siula (`.150`) | Group canon (IV l.61); the person is proposed | Stage 1, `.12` "Give him furs" after `.10` "Nurse" | Snow-guide: delay −`guides_delay` once; Ward +3 | Parts when the traders take him (`.152`), as in canon "entrusted him to western travelers"; returns at stage 9 at the head of band 1 |
| 2 | **Nubix** | Goblin lamp-keeper of Glimkit (spring warrens) | Proposed | Stage 2, new `.201` to Glimkit (Neck Road route, Glimkit exists) | Lamp-bearer: delay −15 in the Neridor Gap; Ward +3 | Parts at the Gap's south end |
| 3 | **Oslic** | Caravan master of the guild towns (western guilds) | Group canon (IV l.61 "western travelers"); proposed person | Stage 2, `.152` | Quartermaster: `.40` "Let him find passage" costs no delay while he lives; Ward +3 | Parts at the departure port (`.40`) |
| 4 | **Werorn** (= `zin_einar_companion_1`, portrait exists) | Girdon warden | Group canon (V l.83 "western friends"); proposed person | `.21` "Hold the ford open", else `.34` "Release him with honour" | Blade: Ward +6 | Sails in Lerion's crew. On the historical path he dies in the ambush; at ambush result 2 he survives as `zin_einar_companion_1` |
| 5 | **Garid** | Gunwyn champion he beat before the trial | The deed is canon-proposed (IV l.63 "a noble's hired champions"); proposed person | `.22` "Try him fairly" or "Pardon him" | Blade and the war-king's standard-bearer: Ward +6 | Parts at `.34` keeping the War-King's Banner; returns at stage 9 leading band 5 |
| 6 | **Panyo** (= `zin_einar_companion_2`, portrait exists) | Island navigator (southern islanders) | Group canon (V l.83); proposed person | `.159` "Lend him the guide", else `.45` | Pilot: the built −20 days to Gala; Ward +3 | Lerion's crew; dies in the ambush on the historical path; survives at result 2 |
| 7 | **Tolmai** | Tide-dweller pilot (Streimai) of Nipalawun or Tamoyyan | Proposed | New `.202` "The Tide Claims the Wreck" → "Pilot the castaways" | Pilot: −10 days to Gala; Ward +3 | Parts at Gala (`.50`): the tide-folk keep to deep southern water. This keeps canon's "all the companions on his voyage there died" (Einar.md l.15) |
| 8 | **Lisiano** | Gala elf wardsinger | Group canon (V l.83); proposed person | `.54` "Equip him generously" | Carries the built `zin_einar_elven_crew` term (ambush −1); Ward +3 | Dies in the ambush on the historical path |
| 9 | **Hesios** | Chart-keeper of Triton's Islands (chart islanders) | Proposed | Second port `.61` "Resupply the ship" at a Triton's realm | Chart-keeper: voyage −10 days; Ward +3; no ambush term, so the historical strength stays at 4 or more | Dies in the ambush on the historical path |
| 10 | **Hendok** | Shepherd of the Black-Faced Ram, Pertolor | Proposed; the custom is canon (Roots of the Cold Lands l.25 "Nobody of the vale walks on") | `.72`, a new option: "Let him walk on with the stranger" | Guide out of the snow: hall travel −15 days; Ward +3 | Parts at the 8a host. He joins after the hall, so the canon walk "alone across miles of snowbound country" (VI l.91) holds |
| 11 | **Varner** | Lesser Spirit wizard | Canon (Varner.md l.11, K133) | 8a | Wizard: Ward +10; the 8a deed | Dies at `.97` (canon) |
| 12 | **Golbran** | Small slate-grey being of unknown kind | Canon | 8a, with Varner | Ward +3; required at `.123` | *Missing* at `.97` (believed dead, X l.169); back at stage 11; dies at `.125` (canon) |
| 13 | **Meskyss** | Reed-serpent ferry-healer of Zilmora (Gwyrrith) | Proposed | New `.205` when Zilmora borders the 8a or 8b host: "Ferry him for a kept skin" | Healer: a wound stops weakening Ward (the T3 healers state); the reed paths lay one free false trail on 8b (`zin_watch_lay_ghost_trail`) | Stays unless a strike falls on him |
| 14 | **Hadric Thorne** (existing `zin_mirolon_hadric`) | Mirolon's Scout-Master | Existing proposed character | 8b deed option "Send Hadric north with him" | Witness: each later "Heed" of `.83` adds Mirolon proof +2 (`zin_mirolon_add_proof`) | Realm-sent rules (below) |
| 15 | **Luisa of Selen** | Selen ranger | Canon in the palace (l.9 to 11); her earlier role is proposed (l.13) | 8c, `.81` "Shelter him in secret" | Ranger: the 90-day hunt roll in `zin_einar_stage8_runner` −5; Ward +6 | Lives (canon to the palace) |
| 16 | **The dragon of the high roosts** | Dragon | Canon (X l.153); the pact is a proposed explanation | `.88` / `.169` | Token only: it carries the built Return | Lives; left unnamed (owner question) |

A full run can reach 12 to 16 companions from at least ten peoples: Boreal men, goblins, western men, southern islanders, tide-dwellers, Gala elves, chart islanders, a Lesser Spirit, Golbran's kind, reed-serpents, Mirolonese, Selen men and a dragon. Seven entries depend on the map or on a host's choice, and the first companion's people follows the ice host's people (`.10` already has yeti and giant variants), so no two runs are alike.

**Realm-sent companions** replace the queued "companion as a cost":
- *Who can send:* the reworked `zin_watch_send_companion` stays open to a friend with the Trail who is not his host and not exposed. At most 3 are aboard at once (the existing `zin_watch_envoy_aboard` and `global.zin_watch_envoys`).
- *Whom:* the effect picks a court member through `random_character` (an advisor role, not the leader, no unit-leader role, not flagged). It sets `zin_co_away` on him and stores him on the sender as `zin_co_sent`; character effects accept `var:` (installed `effects_documentation.md` line 2126).
- *Missed at home:* the sender takes the spirit *Walks with the Stranger* (−10% political power gain, −2% stability) while he is away. The characters builder gates every generated advisor role with `available = { NOT = { has_character_flag = zin_co_away } }`.
- *What he gives:* the Envoy thread (built) and Ward +3.
- *If he falls:* `retire_character`, and the spirit becomes *Remembered Dead* (timed: +3% stability, +3% war support).
- *When he comes home:* alive at the coronation or when recalled.
- *AI example:* Hadric is the example for Mirolon, and the AI sends from the realms in F.

**How companions are lost:**
1. **Strikes.** The built "a companion falls" result takes the most recently joined non-canon companion (envoys included). Varner before stage 9, Golbran and Luisa before stage 11, and the dragon never fall to a strike; with no eligible victim the result becomes "wounded".
2. **The canon ambush.** The Company follows the journey's `global.zin_einar_ambush_result`, which is the single source of truth. At 4 or more strength (historical) everyone aboard dies, envoys included. At result 2, Werorn and Panyo live if aboard; otherwise the two earliest living crew members live. At result 3 everyone lives.
3. **Capture.** The captor holds him, and envoys go home (parted).
4. **The fall.** Every companion is *parted*, and the Banner Without a King's raiser receives the living ones' tokens.

**How a player saves them:** only through the built levers that weaken the ambush: guides inland `.70`, Gala's generous outfit, resupplying rather than reporting ports, Pertolor's coast watch and beacon, and ships or escorts.

**At the Return:**
- Living Werorn and Panyo become corps commanders of the Host (existing characters).
- Alorid and Garid come back with their bands if the bands held. They need new character definitions.
- The senders of living envoys get the coalition invitation `.94` with "Our envoy rides with him" first.

**At the coronation** (`zin_company_reward` in `zin_einar_after_coronation`):
- The home or sending realm of a companion who lived gains +2 Oath-marks.
- One who fell for him: +1 Oath-mark and Regard +15.
- One who parted: +1.
- `.130` names up to four survivors through a scripted-localisation ladder.
- Achievement `watch_the_long_company`: crowned with five companions alive who joined before Gala (off the historical path).

## B. The Following

**Counted** as two numbers shown side by side: **banners** (bands of people, `global.zin_following_bands`, at most `band_cap` 8) and **sworn realms** (`global.zin_following_realms`). They are listed as banner tokens and realm names. Bands come only from deeds:

| Band (working) | People | From | Home realm | At the Return |
| --- | --- | --- | --- | --- |
| 1 Sledge-Riders of the Moot | Reindeer clans | `.10` "Nurse" and Alorid parted | Ice host | 1 division of riders (`zin_men_rangers`) under Alorid ("northern companies", X l.157) |
| 2 The Rime-Shell Debt | Ice trolls of Tinton | `.200` "Let them go" | Tinton | 1 division (`zin_trolls_brute`) |
| 3 The Bread-Sharers | Western lordships | `.153` "Remember the stranger" | The other lordship | 1 division (`zin_men_levy`) |
| 4 The Well-Village | Girdon's refugees | `.154` "Let the name stand" | Girdon | 1 division (`zin_men_infantry`) |
| 5 The Grey Ford Captains | Confederation men | `.156` "Send our captains" | Confederation leader | 2 divisions under Garid ("stranded western soldiers", X l.157) |
| 6 The Reef-Fishers | Islanders | `.42` | Reef island | 1 division (`zin_men_sea_soldiers`) |
| 7 The Watchers of the Passes | Mirolonese | 8b deed | Mirolon or its exile court | 1 division (`zin_men_rangers`) |
| 8 The Turned Cloaks | Lost Cause frontier companies | `.167` "Let them listen" | The Aenor realm | 2 divisions ("frontier troops ... the Lost Cause", VIII l.131) |

**Sworn realms.** A new decision, *Promise Him Spears* (category `zin_watch_aid`), is open to a friend with the Trail from stage 3 to stage 8 that never struck at him. It costs 25 political power now, or half that for a realm with `zin_einar_heeded`. It sets `zin_following_sworn` and stores the promised levy. The built `zin_einar_swear_to_heir` remains the stronger oath (the Host candidate) and counts as sworn.

**What raises and lowers it:**
- *Raises:* deeds, which give the bands; aid, by enabling a promise; heeded warnings, which halve the cost and give band 8.
- *Lowers:* a pulse effect (`zin_following_pulse`) handles the losses:
  - **Delay:** each `band_delay_step` (180) days of `global.zin_einar_delay` beyond what has been counted loses the oldest band ("the tokens grow old").
  - **Capture:** every `band_held_days` (90) held loses the newest band.
  - **A strike seen to succeed:** wounded, companion falls or taken in the land of a band breaks that band.
  - **Regard:** a sworn realm whose Regard drops below 25, or that is exposed striking, lapses.
  - **The cliff:** at stage 10 "Mourn him" loses one band.

**During the journey:**
- Each band whose home realm is in `global.zin_watch_road` adds Ward +`band_ward` 2 ("doors open").
- Each such band adds +`band_exposure` 10 to a striker's exposure roll on that leg.
- Nothing else happens.

**At the Return (stage 9), connected and not duplicated:**
- *Bands become divisions.* `zin_following_muster` runs inside `zin_einar_raise_host` (Selen) and `zin_einar_create_dynamic_host`, mirroring the built `create_unit` in a state scope at `zin_einar_muster_state`, so each band becomes real divisions of its people. These are added to the built renown ÷ 10 "Survivors of the Heir" and do not replace them.
- *Sworn realms keep or break the promise.* In `.94` a sworn realm gets "Keep our promise" first: `zin_einar_join_coalition` plus `zin_einar_aid_host` with the promised levy and its people's equipment code. Refusing breaks the promise: Regard −50, its Oath-marks are cleared, and the opinion modifier *Promise Broken* applies.
- *The palace.* Band 8 lowers *Rally the Palace Rebels* by 25 political power.
- This is canon's "center of the last united defense" (Einar.md l.17) made concrete.

## C. Deeds

| Stop | Deed (status) | Host's choice | Effect on the host | Tidings | Renown | Following | Byname |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 Kvittumm | *The Troll Winter* (proposed `.200`): ice trolls of Tinton come for the herds; he turns them back bare-handed and frees the captives unharmed (IV l.61) | "Let them go" (hist) / "Take their iron" (+arms, Tinton Regard −10) | Idea `zin_einar_troll_winter` (+3% stability, 365 days) | "A man out of the ice turned a troll raid with his hands" | +5 | Bands 1, 2 | The herd name (D) |
| 2 Neck Road, bridge, ford, Bulligon | The three promises (canon-proposed IV l.63, built `.20`–`.22`) and *The Lamp in the Gap* (proposed `.201`: he digs the lamp-keepers out of a snow-slide) | Built; Glimkit "Lend the lamp-keeper" (hist) / "Close the warren doors" | Built; Glimkit `zin_einar_lamp_in_the_gap` (+3% stability, 180 days) | Built `.23` | Built; +2 | Bands 3, 4 | "the Man Who Stood in the Water" (Girdon; built `.154`) |
| 3 Grey Ford | The war-king's peace (canon IV l.65; built) | Built | Built `zin_einar_war_kings_peace` | Built `.35` | Built +15 | Band 5 | "the King Without a House" (canon) |
| 4 The isles | The reef and the shrine (canon-proposed IV l.67; built), refusing the lordship (`.44`); *The Tide Claims the Wreck* (proposed `.202`) | Built; Streimai "Pilot the castaways" (hist) / "The wreck is ours" (+arms, Regard −5) | Built `zin_einar_the_sea_went_silent` | "The sea went silent where he walked" | Built +10 | Band 6 | "the Sea-Hush" (proposed, from IV l.67) |
| 5 Gala | He looks into the Mirror without demanding certainty (V l.77; built `.52`) | Built | Built `zin_sun_spend_clarity` 30 | None (the naming is not news) | Built +5 | Gala swears (AI) | The Name, for holders |
| 6 Ports | *The Mending* (proposed): the crew mends the port's boats, added to the built "Resupply the ship" | Built | Timed idea `zin_einar_ship_mended` (+10% dockyard output, 180 days) | Built `.61` text | Built +2 | — | — |
| 7 Landing and hall | Alone through the snow, the wound to Afrit, Glo (canon VI–VII) | Built `.72` plus "Let him walk on" | Built | Built `.72`, `.73` | Built +10 | — | "the Bearer of the Green Light" (from built `.80`, `.86`, `.90`) |
| 8a Magical Lands | *The Grove Unbound* (proposed): with Varner, who can undo the curse on Elzon's dead (Varner.md l.9), he wakes a grove killed by that old necromancy | "Open the grove to him" (hist) / "The Refusal holds" | `zin_einar_grove_unbound` (+5% stability, 365 days) and the built `.168` wards bonus | "A dead grove in the elves' woods has leafed in winter" | Built +5 (`.87`) | The Magical Forest may swear | — |
| 8b Mirolon | *The Witness on the Passes* (proposed): Mirolon has warned the world for years and been laughed at (chronology 4A 1736). He is the first who comes to believe it, walks the passes with its scouts and tells what the Mirror showed of Volgan (V l.77) | "Send Hadric north with him" (hist) / "Keep the scout-master at the passes" (passes +5) | `zin_mirolon_add_proof` +15, `zin_mirolon_add_passes` +10 (built helpers) | "The stranger with the green light walked Mirolon's passes" | +5 | Band 7 | "the witness from the north" (Mirolon's texts) |
| 8c Courts | The warnings (canon VIII l.127–131; built `.80`–`.85`, `.164`–`.167`) | Built | Built | Built | Built | Band 8; heeders promise at half cost | "the Impostor" (canon VIII l.127) for denouncers |
| 9 Battlefield | The sword in the earth (canon X l.155; built `.91`) | Built | Built | Built `.90` | Built +10 | The muster (B) | — |
| 10 Cliff | He survives; Luisa searches (built `.111`) | Built | Built | Built `.112` | — | "Mourn him" loses a band | — |
| 11 Palace | The death of a false god (canon; built `.120`–`.126`) | Built | Built | — | — | Band 8 discount | — |
| 12 Parim | "For them, not for myself" (built `.130`) | Built | Built | Built | — | Oath-marks (A) | — |

The Mirolon leg must run while Mirolon stands, since Volgan retakes it in 4A 1755 (chronology l.104). If `zin_mirolon_fallen` is set, the 8b deed goes to Mirolon's exile court with a variant text, and band 7 is called "the Exiles of the Lake". Every new event uses ids from 200 upward in namespace `zin_einar`, after the builder checks they are free.

## D. His name before the naming

**Rule.** Until `zin_einar_named` (Gala) no text, tooltip or window gives his name, and he does not know it (owner, K133). After the naming, "Einar" shows only to a viewer who holds the Name (the build lane's gate). Everyone else keeps the public byname. `zin_loc_einar` becomes a ladder read from `global.zin_einar_byname` (set by deeds) and the viewer:

1. *the Man from the Ice*: canon (IV l.65); everyone in stages 1 and 2; the built character name.
2. *The herd name*: only the ice host's own people, in their own tongue.
3. *the Man Who Stood in the Water*: Girdon and the ford village (built `.154`).
4. *the King Without a House*: canon (IV l.65); the public byname from stage 3. It replaces the built "the war-king of the West".
5. *the Sea-Hush*: proposed; viewers in the Islands of the South and the Lands of the Sun during stages 4 and 5.
6. *the Bearer of the Green Light*: proposed; the public byname from stage 7 for viewers without the Name.
7. *the Impostor*: canon (VIII l.127); the Aenor crown and every realm that took "Denounce", until stage 9.

**Herd-name candidates** for the owner (Kvittumm's Coldic, herd dialect; `languages.json` element forms; none is used anywhere in the repository):

- **Lyktar**, "the Lamp": for the faint light of his eyes (K37). Recommended as the working default.
- **Kvitbern**, "White Bear": he came out of the rime as a bear comes out of its den.
- **Saennkold**, "Old Ice": the one the old ice gave back (Siula's tale, `.150`).
- **Joklom**, "Glacier-Home": he whose home was the glacier.
- **Sterrkold**, "Star-in-the-Ice": the hunters first saw his eyes shine under the ice.

## E. The window

The map stays the centre (build lane). Beside the stranger's card, two plates are added. Nothing here is drawn by code.

- **The Company.** Row one, "With him": up to 8 tokens of 32 px. Row two, "The road behind": up to 8 tokens of 24 px with a ring frame for fallen, parted or missing.
  - Each token is one frame of `GFX_zin_road_company_face`: frame 1 is shadowed, frames 2 to 17 are the roster, frames 18 to 27 are people faces for envoys.
  - It is drawn by a `dynamic_lists` entry over `global.zin_company` / `global.zin_company_behind`. Frames take variables or array elements (`hoi4_wiki/scripted_gui_modding.md` lines 461 and 520, the precedents `MTG_naval_treaties_ui` and `SOV_paranoia`).
  - A list over a *numeric* array has no vanilla precedent, so the fallback is 19 fixed instances toggled by triggers.
- **The Following.** Two figures (banners, sworn realms), up to 6 banner tokens of 28 px (`GFX_zin_road_banner`, one frame per band plus "unknown") and "and N more".
- **Deed pins on the map.** At each stop the viewer has tidings of, a pin carries that deed's tidings line and byname as its tooltip.

| Viewer | Company | Following |
| --- | --- | --- |
| Whisper | No tokens; one line: "He walks alone, they say" or "Others walk with him, they say", from its own last tidings (`zin_co_seen_count`) | A line only once Renown passes the first tale line |
| Trail | Tokens. A face shows for companions in its own `zin_co_known` (filled when tidings arrive) and for its own envoy; others are shadows. Falls and partings appear only once tidings of that leg arrive | Banners it had tidings of, or its own; counts banded as "a few", "many" or "a host"; the exact figure only for a sworn realm |
| Name | As at the Trail | Sworn realms see one another by name |

Always hidden: true fates on legs without tidings, other realms' promises (unless shared), and the Ward and Mark numbers. The layout goes to `hoi4_event_ui_worker` under `hoi4-scripted-gui`, with `hoi4.gui_inspect` and `hoi4.gui_render` before and after each step.

## F. The AI

This uses the spec's actor table. ⚖ marks a probability-bearing weight. Under the historical rule, every new deed option is 100/0, with the generous option historical.

| Actor | Sends companions | Swears (Promise Him Spears) | Keeps the promise at `.94` | Strikes at companions |
| --- | --- | --- | --- | --- |
| Hosts on the historical path | Through the deed options | — | — | No |
| Gala | Lisiano by "Equip generously" | Always (⚖ fixed high) | Yes | No |
| Friends (Regard 25+) | ⚖ by nearness to the road, a free court member and Renown; Hirolon and Kingson on the historical path | ⚖ by Regard and nearness to Volgan or Zol; the historical heeders (Selen, Mirolon, Kingson, Hirolon, the Magical Forest) | ⚖ keep far above break | No |
| Mirolon | Hadric (historical) | ⚖ while proof is 50 or more | Yes if it stands | No |
| Zilmora, Streimai, Glimkit, Pertolor | The deed choice ⚖ by Regard; Zilmora's "sell the reed path" to Volgan's realms ⚖ by its ties to Volgan | No | — | No |
| Western rivals, the Hidden Council (after the naming only, K133), Volgan's realms | Never | Never | — | Only through the built strike roll; no targeted strike |

Audit scenarios go to `hoi4_ai_probability_auditor` and must declare `actor`, the game rule and `global.zin_path_divergence`:
- **S8** historical path, every actor: all canon companions join; the crew dies at the ambush; Varner, Golbran and Luisa never fall to a strike.
- **S9** a friend with a free court member beside the road: sends at or above a stated floor.
- **S10** a sworn realm at the Return: keeping dominates.
- **S11** Mirolon at 8b with proof 30: Hadric is sent.
- **S12** the Hidden Council after the naming with three envoys aboard: the ambush outcome ordering is unchanged from the T4 baseline.
- **S13** the Ward by part replacing the flat Ward: compared against the T4 fixture `fixtures/probability_baseline.md`.

## G. State plan

| Name | Kind | Scope | Meaning |
| --- | --- | --- | --- |
| `zin_company` / `zin_company_behind` | Arrays of roster ids | global | With him (join order) / parted, fallen or missing |
| `zin_co_<key>_with`, `_parted`, `_fallen`, `_missing` | Flags | global | One state per roster companion |
| `zin_watch_companions` | Variable (built) | global | The count with him (roster plus envoys), kept by the effects below |
| `zin_watch_envoys`, `zin_watch_envoy_aboard` | Built | global / country | Senders aboard |
| `zin_co_sent` | Character variable | country (sender) | The court member sent |
| `zin_co_away`, `zin_co_fell` | Character flags | character | Away / died with him |
| `zin_co_known`, `zin_co_seen_count` | Array, variable | country (watcher) | Companions it knows by face / the count at its last tidings |
| `zin_following_bands` + `zin_following_homes` | Parallel arrays (ids, countries) | global | Bands and their home realms |
| `zin_band_<key>`, `zin_band_<key>_lost` | Flags | global | Band pledged / lost |
| `zin_following_realms`, `zin_following_sworn`, `zin_following_promise` | Array, flag, variable | global / country | Sworn realms and the levy promised |
| `zin_following_delay_counted`, `zin_following_held_days` | Variables | global | Delay already counted against the bands; days held |
| `zin_einar_byname` | Variable | global | Index into the public byname ladder |

- **Effects** (`common/scripted_effects/zin_company.txt`): `zin_company_join`, `zin_company_part`, `zin_company_fall`, `zin_company_crew_fate`, `zin_company_reward`, `zin_company_send`, `zin_following_add_band`, `zin_following_lose_band`, `zin_following_pulse`, `zin_following_muster`, `zin_einar_set_byname`. Arguments use temporary `zin_arg_co`, `zin_arg_band` and `zin_arg_value`.
- **Triggers:** `zin_company_has_<part>`, `zin_company_canon_safe`, `zin_following_on_road`.
- **Constants** (`common/script_constants/zin_company.txt`, category `zin_company`): `ward_guide` 3, `ward_blade` 6, `ward_wizard` 10, `envoy_cap` 3, `band_cap` 8, `band_ward` 2, `band_exposure` 10, `band_delay_step` 180, `band_held_days` 90, `promise_cost` 25, `promise_manpower` 2000, `promise_arms` 200, `promise_broken_regard` −50, `oath_lived` 2, `oath_fell` 1, `oath_parted` 1, `fell_regard` 15, `luisa_hunt` 5, `hadric_proof` 2, `palace_band_discount` 25. Durations that reject constants go through a variable.
- **Driving** (no world pulse; every loop walks an array of 32 or fewer):
  - Deeds fire from event options that already fire.
  - `zin_watch_pulse` calls `zin_following_pulse`.
  - `zin_watch_new_leg` checks partings (data `partsAt`) and rebuilds Ward from parts and bands.
  - `zin_watch_receive_tidings` copies the present Company into the viewer's `zin_co_known`.
  - `zin_watch_lose_companion` calls `zin_company_fall`.
  - `.71` / `zin_watch_canon_ambush` call `zin_company_crew_fate`.
  - `zin_einar_raise_host` and `zin_einar_create_dynamic_host` call `zin_following_muster`; `zin_einar_after_coronation` calls `zin_company_reward`.
  - The built `on_annex` / `on_capitulation` guards drop senders and sworn realms from the arrays.
- **To verify in the installed documentation:**
  - A character stored in a variable and its name in localisation (`effects_documentation.md` l.2126 covers effects only).
  - An advisor `available` gate on a hired advisor (fallback: send only unhired members).
  - Dynamic lists over a numeric array (fallback: fixed instances).

## H. Art and text

- **Portraits** (`hoi4_portrait_creator`, K129 cinematic, `hoi4-character-art-direction`):
  - New: Alorid and Garid (both become Host commanders), Tolmai and Meskyss (no tide-dweller or Gwyrrith pool exists yet). Tolmai and Meskyss may wait for the K128 new-peoples pools; they are not a fallback.
  - Renamed only: Werorn and Panyo (`zin_einar_companion_1` / `_2`).
  - Existing: Varner, Golbran, Luisa, Hadric.
  - From pools: Oslic (`western_guilds.men.male`), Nubix (`spring_warrens.goblins`), Lisiano (`gala_court.elves.female`), Hesios (`chart_islanders.men.male`), Hendok (`ice_clans.men.male`), Humha (`height_yeti` / `yeti_clans`), Nuumo (`ice_giants.giants.female`).
- **Interface art** (`hoi4_icon_artist`):
  - `GFX_zin_road_company_face` sheet of 27 frames, sliced from the portraits (code only slices).
  - `GFX_zin_road_company_ring` (4 frames).
  - `GFX_zin_road_banner` (9 frames).
  - The dragon token.
  - The deed pin (2 frames).
  - The decision icon for *Promise Him Spears* (a spear laid across an open palm).
- **Ideas:** `zin_einar_troll_winter`, `_lamp_in_the_gap`, `_ship_mended`, `_grove_unbound`, `zin_company_walks_with_him`, `zin_company_remembered_dead`; and the opinion modifier `zin_following_promise_broken`.
- **Event pictures:** the troll winter, the lamp in the gap, the tide and the wreck, the grove, the passes of Mirolon, the banners gather.
- **Localisation:** about 260 English keys. That is 16 companions × 5 (name, tooltip, join, fall, part), 8 bands × 3, about 7 new events × 6, 14 tidings lines, 7 bynames plus the herd name, about 25 window strings, 2 decisions with tooltips, and 7 ideas.

## I. Tranches and acceptance

Each tranche ends with the build and its tests passing. The probability-bearing patches follow the audit, patch and compare cycle.

1. **C1 The Company core.**
   - Files: new `tools/content/data/mech_company.json`, `tools/content/modules/mech_einar_company.mjs` and `mech_einar_company.test.mjs`; outputs in `common/script_constants|scripted_effects|scripted_triggers/zin_company.txt` and `localisation/english/zin_company_l_english.yml`; edits to `mech_einar_watch_t3.mjs` (Ward by part), `_t4.mjs` (victim choice, crew fate) and `events_world_einar_1..3.json` (join calls).
   - Accept: an observer run on the historical path to stage 8 shows joins and partings in the table's order, everyone aboard dead at the ambush, and Hendok joining after the hall. A seeded strike never takes Varner, Golbran or Luisa. Ambush result 2 spares Werorn and Panyo as the existing characters.
2. **C2 Deeds and names.**
   - Files: new events `zin_einar.200`–`.206`; deed effects on the built options; the `zin_loc_einar` ladder.
   - Accept: each stop fires its deed to its host. A Girdon viewer reads "the Man Who Stood in the Water" and a denouncer reads "the Impostor". `hoi4.event_inspect` lint shows fewer dangling options and no new unresolved calls.
3. **C3 Realm-sent companions.**
   - Files: the T3 decision rework, `zin_company_send`, the advisor gate in the characters builder.
   - Accept: a friend sends someone and takes the spirit. An envoy who dies in the ambush leaves *Remembered Dead*. A living envoy gives +2 Oath-marks at the crown.
4. **C4 The Following.**
   - Files: bands, *Promise Him Spears*, the Ward and exposure hooks, `zin_following_pulse`.
   - Accept: 180 days of extra delay loses the oldest band. Ninety days held loses the newest. An exposed sworn realm lapses.
5. **C5 The Return and the crown.**
   - Files: `zin_following_muster` in both Host paths; `.94` options; `zin_company_reward`.
   - Accept: with five bands the dynamic Host gets renown ÷ 10 plus the bands' divisions. A breaking realm takes Regard −50. `.130` names the survivors.
6. **C6 The window** (event UI worker, after the build lane applies the map window).
   - Accept: rendered states for Whisper, Trail with known and shadowed faces, a fallen token, and a sworn viewer.
7. **C7 AI, art, text.**
   - S8 to S13 compared; portraits and sprites; localisation, decision and completion audits; promotion into the spec.

## J. What was cut, and conflicts found

**Cut:**
- A targeted "strike at a companion" decision (the roll is enough).
- Companion skills, loyalty, morale, quests and gear.
- A separate Following window.
- A band for every deed.
- Band upkeep.
- Companions from the Turn His Road alternates (queued by K133 (7)).
- A dragon name (the owner's call).
- A Hidden Council "turn a companion" act.

**Conflicts:**
1. Built `.87` and `.90` call Golbran "a small purple companion", but K126 and `Golbran.md` l.23 make him slate-grey.
2. Built `.165` names "Master Ilsabet Vothrim" but recruits `zin_aldovan` ("Master Aldovan Vothrim", `world/characters/middle_lands.json`).
3. Built `.155` says "Lawspeaker Ilurda" in the variant gated on `zin_gunwaith_branorn` ("Lawspeaker Branorn").
4. The built `zin_loc_einar` says "the war-king of the West", while canon's byname is "the King Without a House" (IV l.65).
5. `zin_watch_canon_ambush` kills envoys at strength 2 or more but spares everyone whenever ships or an escort helped, even on the historical path. The journey spares two at results 2–3 and none at 4 or more, and canon kills every companion (Einar.md l.15). C1 makes `zin_einar_ambush_result` the only rule.
6. Built stage 4 lets an island sell news to the Deliverer's priests (`zin_glo.5`, hunters `.46`) and the T1 startup gives the Nether the Name. K133 says Afrit's spies find him only after Lerion and nobody knows the name before Gala. The build lane's gates must retire both.
7. K133 (7) queues "a named court companion" and the four intelligence operations, but this brief designs the first and commit `c75ba2a36` built the second. `tranches.md` needs both dispositions recorded, and a T4b row.
8. The journey has Varner join only when the war starts (`.86` → `.87`). K133 puts the Magical Lands first in stage 8, and the Mirolon leg must precede Volgan's 4A 1755 reconquest.

## Promotion and owner questions

If the lead accepts this addendum, fold A, B, D and G into `docs/specs/04_mechanics/einar_watch.md` as "The Company and the Following". Fold the deed rows into the stage tables of `einar_journey.md`, and record dispositions for C1 to C7 in `tranches.md`. Until then it stays in `docs/plans/einar_watch/`.

For the owner:
- the herd name;
- the dragon's name, or whether it stays nameless;
- whether ice trolls and reed-serpents may stand in his Company;
- whether parted companions should return at the Return.

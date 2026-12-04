# Whole-game long runs (owner answer 145)

The owner, 22 November 2026: "Everything has to be confirmed playable before i will start my playtest. And that on historical setting, everything plays out as it is supposed to. So let the game run for the entirety and see who wins and what happens, etc on historical. And do one on non historical as well to compare."

The harness is `tools/longrun/` (see its README). Each run's report is a folder here: `<label>/report.md` with decade maps under `<label>/maps/`; the two full runs are compared in `compare/compare.md`; every fault found goes into `faults.md` with its cause in source and its owning area. Saves, captures and logs stay in `C:\zlongrun\<label>\`.

## Status

| Run | Setting | Build | State |
| --- | --- | --- | --- |
| `t2-hist` | historical, to 1748.6.1, monthly saves | dbb335478 | harness test done 22 November: the harness holds (`t2-hist/findings.md`, `t2-hist/report.md`) |
| `hist-1` | historical, 1748.3.1 to 1748.8.1 | e525e9fef on HOI4 1.20.0.0 (Pertolor's passage, the powder gate) | ended: chunk 1 crashed at about 1748.8.16 (fault L8); kept as the record of chunk 1 and of L8 (`hist-1/report.md`, `hist-1/path.md`); the triage resumes ran as `hist-1-tri` |
| full historical (`hist-2`) | historical, 1748.3.1 to 1800.1.1 | the first applied build carrying the L8 fix (9ab85a655) and the L9 peace rules (e47ac3c38) | prepared 28 November, waits for that apply: `sh tools/longrun/chain.sh hist-2 1 1748.3.2`, a first chunk to 1748.3.2 for the day-1 state, then one-year chunks back to back (one game year from a fresh start peaked at 5.65 GB of the 6 GB ceiling in `l8f`), each ending by a 150-minute deadline from its take, the report and path table written at every boundary; new applies come in at boundaries, since each chunk and each apply hold the ZIN slot |
| full non-historical | non-historical, same span | the same build and game build as `hist-2` | waits for the lead's word |

hist-2 checks at every chunk, besides the report and `path.md`:

- The day-1 chunk (to 1748.3.2), for the start-state lane (7bf4d30a9): the four first-day wars exist with their sides before any tick; Pertolor gives Coldor and Horidor access and joins no side; no declaration popup or war news in the captures; no `ZIN first wars: <key> is not at war on the first day` line in game.log.
- The opening battles start (casualties in the first monthly save).
- For the defines lane, if its held rows ride in the build (they name the commit): intelligence agencies founded by mid-size realms (NOperatives.AGENCY_AI_*), manpower given between allies at war (NResistance.FOREIGN_MANPOWER_MIN_THRESHOLD), and naval-AI or sea-region error lines (NGeography.MEDITERRANEAN_SEA_REGIONS = 690, 692); report each chunk's repository head and game build to that lane for its `linuxRun` fields.
- Any crash at once to the lead; stuck AI, beats that never fire or fire wrong, to the lead with the chunk's table.

### Planned: the peoples' systems run (`peoples-1`)

Queued after L8 and `hist-2` (the lead, 28 November).

**The build:** the peoples' systems are built only with `ZIN_PEOPLES=1` in the build's environment (counters in 91051c57a). The run uses a staged build with the switch, laid over the applied tree. An A/B pair on one seed, with and without the switch, measures the cost in in-game days per real minute.

**The overlay.** It is staged from the same commit as the applied tree, so that it differs only by the switch. With the switch on, the build adds the peoples module's own files, all named `zin_pp*`:

- decisions and their category;
- scripted effects and triggers;
- dynamic modifiers, ideas and opinion modifiers;
- on_actions, script constants and raids;
- events, `interface/zz_zin_pp.gfx` and the English localisation.

It also changes two shared files by one line each:

- `common/scripted_effects/zin_realm_life.txt`: `zin_pp_pulse = yes` after `zin_realm_pulse = yes`;
- `common/scripted_effects/zin_story.txt`: `zin_story_tick_peoples` in `zin_story_tick`.

Before the run, a diff of the overlay against the applied tree must show nothing else.

**What the peoples lane reads.** At each yearly save, these global variables, counted when an AI realm takes a peoples' decision, before its effect:

- **Uses:**
  - `zin_pp_use_<decision>`;
  - `zin_pp_use_<people>`;
  - `zin_pp_use_fifth`, the Fifth Age verbs.
- **Aggressive verbs:**
  - by target tier: `zin_pp_agg_tier_a`, `_tier_b` and `_tier_c`. `tier_a` must stay 0.
  - by host strength: `zin_pp_agg_weaker`, `_even` and `_stronger`. Stronger should be well above weaker: the weights are ×2 against ×0.2.
  - while at war: `zin_pp_agg_at_war`, expected near 0.

**Also reported:** the date of the global flag `zin_pp_fifth_age`. A people whose use count stays 0 over the run is a finding: its AI never acts.

**Findings go to:** the peoples lane (local_04af527d) and the lead.

Game build: HOI4 1.20.0.0 changed AI defaults that ZIN's defines leave alone (`docs/plans/interface_r3/07_game_update_1_20_0_0.md`), so runs on 1.19 and 1.20 are not like for like in AI front behaviour. Both full runs must use one game build, and each chunk records it; on 23 November the WSL copy's `launcher-settings.json` already read 1.20.0.0.

Faults found so far: `faults.md`.

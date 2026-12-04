# Aenor's fall, tranche T1: handoff

**Disposition:** implemented in source with evidence, 14 November 2026, on the lead's request (sections A, B as far as T1 needs, H). It is not yet built into the mod or run: the lead builds and owns the Linux acceptance run. Labels and numbers are working values (K138, K139). The mechanic doc is `docs/aenor_fall.md`.

## What was built

| Part | Where |
| --- | --- |
| The 8 missing dominion rows (BEK, TLS, SUL, ARO, LEI, IFO, ERO, PRL; no charter-seat, Old Charter) and the `fall` data block | `tools/content/data/mech_aenor.json` |
| The fall library: constants, triggers, paced dates, effects, the tick, the crack, release, allegiances, ideas, category, 7 decisions, 9 events | `tools/content/lib/mech_aenor_fall.mjs` (new) |
| Wiring: the tick in `zin_aenor_monthly_pulse` (`zin_aenor.2`), the start in `zin_aenor.1`, the levy crack in `zin_aenor.103`, `events/zin_fall.txt`, `common/script_constants/zin_aenor_fall.txt` | `tools/content/modules/mech_aenor.mjs` |
| Tests: 22 dominions, 6 categories, `custom_cost_text` as a known key, script constants left out of the command scan | `tools/content/mech_court.test.mjs`, `tools/content/roster.test.mjs` |

## Deviations from the plan, and why

1. **Crowns for Calm grants a crown to a held dominion; it releases nothing.** Today's map already has the five ring B lands as chartered dominions (no fold before T2). The decision gives the realm a crown (+15 loyalty, Gilt +10, flag `zin_fall_crowned`). T2 turns it into `release_puppet` once the lands are folded.
2. **On the historical path a scheduled realm leaves at its own quarrel (target date).** The plan has the latest date force the break. The probability check shows that Hold by Gold keeps the Gilt near 90; at that level the hold rule keeps every realm, so breaks would land six months late, outside the ±90 days of acceptance S1. The latest date stays as a backstop.
3. **Cracks in T1 are the levy refused, the six scheduled quarrels and the War of the Last Crowns.** Crown not defending a member (grudge wars), Aenor losing a war or a state (no hook exists today), the Lamp rising, Einar's warning heeded and the Return wait for T3 to T5.
4. **The Pretender, the Marcher Captains, Leimon's pledge to the Lamp** (stage V) are T3 and T4; stage V is reached as a stage marker only.
5. **The fall's beats in `docs/design/alternate_history.json` are not written.** A beat must belong to a checkpoint, and each checkpoint needs rules in `tools/content/modules/historical_path.mjs` (the test "Every checkpoint has rules whose ways are divergences of its own beats"). That is a change to the path module's 26 checkpoints, best done with the lead's say on the checkpoint's weight and its rules. Proposed: CP27 "The Gilt wears thin" with three beats (II the eight towns 1749.9.1/1750.3.1; IV the Breaking 1751.4.1/1752.9.1; V Every Lord His Own 1752.8.1/1754.3.1), rules reading the global flags `zin_fall_<key>` the module sets.
6. **Realms of men** are those whose roster people is men. Kunhrim and Brekund (dwarves), Talsel (taxum), Sulbael (chalgwyn) and Kilinti (ents) do not take part (plan: other peoples act through the category later); Aenoro is the crown's own isle (K120).
7. **No `ai_hint_pp_cost`** on the three decisions with a variable cost (25 or 50 PP while the King is vain): the skill omits a fixed hint on a variable fee unless a dynamic form is verified.

## MCP evidence

- **Before** (applied mod): `hoi4.decision_inspect` inventory of `zin_aenor_cat_concord`: 8 decisions, complete. `hoi4.event_inspect` lint of `events/zin_aenor_mechanic.txt`: 7 design warnings `EVENT_OPTION_DANGLING` (one-option report events), 0 errors.
- **After** (generated files laid over a scratch copy of the mod's script folders, own stdio client):
  - `hoi4.decision_inspect` inventory of `zin_fall_cat_crowns`: the 7 decisions, 0 unresolved definitions. Inspect of *A Feast at Parim*: with 10 political power, unavailable; with 100, unresolved only on `has_idea` and `zin_fall_side` facts.
  - `hoi4.event_inspect` lint of `events/zin_fall.txt`: 0 blocking; design warnings `EVENT_OPTION_DANGLING` on the one-option report events (as in the mechanic's own); the keep-the-Oath option of `zin_fall.10` was given an effect (+10 loyalty) after the first lint.
  - `hoi4.script_validate` (country scope) of the crack's loop shape: syntax, command kinds and scopes pass; native argument blocks unchecked by design.
  - `hoi4.probability_inspect` (`decision_ai_will_do`, after file), willingness scores:

| Scenario | Feast | Triumph | Ledgers | Guard | Return |
| --- | ---: | ---: | ---: | ---: | ---: |
| Historical, Gilt 50 | 30 | 12 | 0 | 0 | 0 |
| Historical, Gilt 80 | 10 | 4 | 0 | 0 | 0 |
| Historical, Gilt 95 | 0 | 0 | 0 | 0 | 0 |
| Not historical, Lost Cause 45, Temple Favour 30 | 30 | 4 | 5 | 2 | 2 |

  The crown and renew decisions stay unresolved there (target scope FROM and the member's loyalty are not modelled); their weights read from source are 50 for Leimon, Infous, Perlona and Eronola, 0 for every other realm under HISTORICAL; renew 9 at loyalty below 30, else 3.
  - `hoi4.probability_analyze` compare (before/after): `PROBABILITY_SURFACE_EMPTY`, because the before file has none of the new decisions; the baseline is "absent".
- **`hoi4_ai_probability_auditor`** was run with the frozen before and after copies. It could not bind files outside the live workspace (snapshot paths must be workspace-relative) and reported the weights read from source only. Its findings were acted on: the triumph had no Gilt ceiling (now ×0 above 90), and a high Gilt held every realm (deviation 2 above). It also noted that the full build's `decision_art` pass, not this change, turns decision icons into `GFX_decision_zin_*`, and that the 8 new rows widen the targets of the existing charter decisions (intended: they are dominions).

## Acceptance (plan section I, T1) and what the Linux run should check

- S1 historical observer at 1754.4.3: Noleksun, Konori, Hunhun, Selen, the Klungori Guard and Pazoma free (6), at least 4 held (Leimon, Infous, Perlona and Eronola crowned; Kingson, Herez, Freshon, Safeton, Arcedor, Corogon held), no break before 1749.3.1. The King now dies in 1755 on the historical path (K143), so the Thirty Days no longer fall inside the fall's schedule.
- Hold by Gold keeps the Gilt at 60 or more in 1752: the feast nets about +4 a month at its cooldown against the monthly −1 (+0.5 with Temple Favour above 60); not verified in play.
- Allegiances survive save and reload: variables, flags and ideas only.
- Watch in the log: `zin_fall` events firing on their dates; `zin_fall_gilt` on AEN; `global.zin_fall_count_1/_2`.

## Art T1 would use (T7; nothing generated)

Five allegiance icons (Crown, Unsworn, Claimant, Lamp, Heir), a category picture for The Scattered Crowns, event pictures for *Empty Seats at Parim*, *A Crown from Parim* and *The Gilt Cracks*. Today everything uses catalog keys (`docs/aenor_fall.md`, Icons).

## K143 (14 November 2026)

- **Done:** the death clock lands in 1755 on the historical path (`mech_aenor.json` `start.clockBase` 2617, `dates.deathFloor` 1755.4.1, `deathFloorDelayed` 1757.1.1); the design twin's beats B02 and B07 to B10 are re-dated around it (1755.4.15 to 1756.7.1) and `data/path_checkpoints.json` regenerated; the succession spec's dates follow.
- **Done (K143, K150, the lead's answers):** Kunhrim, Kilinti, Brekund, Talsel, Sulbael and Perlona are free members of Aenor's faction: `tools/migrations/k143_pact_peoples.mjs` clears their roster overlord, subject type and the additions' "V AEN" behaviour, lists them as `alsoMembers` of the Oath's league (so the history still adds them to the faction, without an autonomy state) and drops their dominion rows; the charter-seats belong to Aenor's subjects only (`oathSeats`, 22, the lead's working rule); their Afrit start footholds stay as in their Oath years (Perlona 2, the others 1). Sulbael's row is held loosely: the owner may drop it as a realm where he expects Safeton. Ring B is not folded (the owner refused the first preview): Leimon, Arcedor, Infous and Eronola stay dominions on today's map, and Perlona is no crown of the fall.
- **The seizures (K150):** `fall.seizures` (empty) and `zin_fall_seize` at the first crack; see `docs/aenor_fall.md`.
- **Later tranches:** the moot at the Moot Tree in Selen (T5); the Auric as the Kingdom of Light's sign (T4, T7).

## Open for the lead

- The CP27 checkpoint and its beats (deviation 5): the proposal, accepted by the lead as the base, is `docs/plans/aenor_fall/cp27_beats_proposal.md`.
- `python -B .tools/check.py quick` runs on the built mod files; it was not run, because no build was made in this lane.

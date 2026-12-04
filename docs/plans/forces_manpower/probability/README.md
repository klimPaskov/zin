# Forces step 5: the AI probability cycle

The audit-patch-compare cycle of CLAUDE.md for the AI weights of the graded levy, a host beyond its means, the hired companies, and step 4's oath, contingent and order (plan section 3.9). The auditor (`hoi4_ai_probability_auditor`, read-only) sets the scenarios and reads the weights through the HOI4 MCP probability tools; the forces lane patches the generator. Disposition: implemented with evidence (the compare below); the open points stay listed at the end.

## Files

- `fixture_zin_ai_baseline.json`: the named scenarios (sha256 5d355ee92c4b7bced29623e52c6af48be1291289403757e438b854660841326e). The baseline audit's 13 scenarios and two added before the patch: `loyalty_30_lapsed` and `loyalty_60_lapsed_war`, so that the renewal of a lapsed contract shows.
- `before/`: read-only copies of the applied decision files of 4 December 2026 (applied build 6eb06749b), taken before the patch. `zin_host_decisions.txt` sha256 f0abe39d713c78d6ab2bd3c1b55e55cb84f1895b020c64917cb5acaf11d5bc33; `zin_levy_decisions.txt` sha256 15e434623ee782997d0f98acb43b34c3ce8c6528c40af68707caad7e90f2dee0.
- `after/zin_host_decisions.txt`: the module's output after the patch (sha256 f85744a07fbed3756f31bfba0521b4d56e904cd041cd4e4b5f148620c12f9923). Its decision icon names differ from the applied file, because a later build stage renames them; the weights are the only other difference.
- `step4/`: the staged decisions and events of step 4 (`modules/forces_spirits.mjs`), not yet applied: decisions sha256 9f24c2393aafdc36bd2220b0522cea87968fad32981569ce71a7a1ff4224cb75, events sha256 67de74b7ae561e5627247a2dc3693ed7ad44f35a9c1c24e015134eeb8d2d7bb2.

The probability tools read only the workspace, so these copies live under `docs/`, which the game never loads.

## Baseline (4 December 2026)

Analysis `probability-4e94df9cbf4719c622e378a7` (decisions, 13 scenarios, partial: the neighbour and capital scopes were undeclared) and `probability-40701af3c709500adf7ecbb5` (the levy with declared neighbour and capital facts, complete). The sweeps are `probability-c6506875f48e5d7022a59b67` (arrears), `probability-43c9aa762bedc6c4ac88b370` (surrender progress) and `probability-a7e32134d93634c25a7b65d2` (loyalty). The rules set was checked on 1.19.5.0 against the installed 1.20.1.0. All weights are scores, not click chances.

| Plan 3.9 intent | Baseline | Action |
|---|---|---|
| 1. Levy calls high at war, nil at peace | Unthreatened peace 0; at war 100, 40 and 100 with the seat lost. A threatened realm at peace scores 25 for the first call. | Kept: "threatened" (a neighbour holds a war goal or a neighbour at war borders the realm) is the danger the Landlibell answers, and the step 2 spec (7.2) gives it "a little". Recorded here as a reading of the intent. |
| 2. Send the Levy Home high at peace | 50, cut to 5 while threatened, unavailable at war | Holds. |
| 3. Pay the Host follows the arrears and the political power in hand | A step: 0, then a flat 40 from four months; no political power term | Patched: +20 above 3, 5 and 11 months; halved under 100 political power (twice the cost). |
| 4. Disband the Host only above 12 months and at peace | +30 at any arrears at peace; +40 above 11 months, at war too | Patched: one term, 60, at peace and above 11 months. |
| 5. Renew at war and below 50 loyalty | 60, doubled at war; no loyalty term | Patched: base 10, +50 at war, +40 below 50 loyalty. Renewal stays available only once the contract has lapsed (`zin_hire_months < 1`, spec 7.3), as built. |
| 6. Every choice option weighs its AI | All 13 choice options carry `ai_chance` | Holds in source. The event adapter resolves only `zin_host.1` (50, 30, 20). `zin_host.2`, `.3`, `.11` and `zin_levy.1` stay unresolved by the tool. |

At twelve months of arrears at peace the baseline ranked disband (70) over renew (60) and pay (40).

## Compare (4 December 2026)

`hoi4.probability_analyze` compare of `before/` and `after/` on the fixture: analysis `probability-3e8f1417a75527cf951f0e24` (partial: the fixture binds no political power, so the patched pay stayed unresolved there). The per-file inspects are `probability-58493e484dec839de2363cd6` (before) and `probability-8086e90d19ad7deac71491d1` (after). Pay was then read alone with `has_political_power` bound: `probability-6960e33f47fa0ff81e9c99b0`, complete.

| Decision | Before | After | Intent |
|---|---|---|---|
| Pay the Host | 0 below four months, then a flat 40 | 20 at four months, 40 at six, 60 at twelve; 30 at twelve with 40 political power | Holds |
| Disband the Host to Its Means | 30 at peace at any arrears; 70 at peace and 40 at war from twelve months | 0 below twelve months and at war; 60 at peace from twelve months | Holds |
| Renew the Contracts (lapsed) | 60 at peace, 120 at war | 10 at peace with loyalty 60, 50 below 50 loyalty, 60 at war, 100 at war below 50 | Holds |

At peace with twelve or more months of arrears the order is now pay 60 (30 when political power is short), disband 60, renew 50: the AI pays the host or cuts it about equally, where the baseline cut it first. Settle the Veterans was never eligible in the fixture because the scenarios give the realm no divisions (its `available` wants more than three); a scenario artefact, not a fault. Sell the Company stays unresolved without a declared neighbour at war.

## Step 4 baseline (staged, 4 December 2026)

Decisions `probability-1bbffa0f63ddde0e4a78a780` (actor FRE) and `probability-a6288a370c0e65f14ed4e724` (actor KHO as an overlord), event `probability-6a7dca71d4d1f5ee072bc37c`; all complete.

| Candidate | Peace | Offensive war | Defending, surrender 0.1 | Defending, surrender 0.3 | Intent |
|---|---|---|---|---|---|
| Break the Oath | 0 | 0 | 0 | 50 | Holds: only in a defensive war being lost |
| Summon the Contingent | 0 | 40 | 40 | 80 | Holds for an overlord; per-target eligibility (the subject's flag) is not evaluated by the tool |
| The order's refusal, pay / march | 60 / 40 | 60 / 40 | 60 / 40 | 60 / 40 | As declared; the options do not read the war or the political power in hand |

## Open

- The event adapter resolves only `zin_host.1` of the event options; `zin_host.2`, `.3`, `.11` and `zin_levy.1` carry their weights in source but no tool reading.
- The levy's threatened-at-peace first call (25) is kept as a reading of intent 1 (above).
- The weighting rules of the tool were checked on 1.19.5.0; the game is 1.20.1.0.
- A Linux long run shows what the AI does with these weights over years; the scores here are not click chances.

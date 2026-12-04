# L8 probability baseline (read-only, pre-patch)

Auditor: hoi4-ai-probability-auditor (read-only). Date 2026-11-24. No source edited, nothing committed.

## MCP route status

- The hoi4_agent_tools MCP server is connected, but its tool listing failed in this session ("listing their tools failed"). Two ToolSearch calls (exact names, then the keyword "hoi4 probability") returned no hoi4.probability_inspect, probability_analyze or probability_compare schemas. The keyword search returned only hoi4_imagegen tools.
- Route gap: hoi4.probability_inspect and hoi4.probability_analyze (sweep, compare, simulate, sequence, render) were not callable. No MCP artifact URIs, revisions, scenario hashes or rendered evidence exist.
- Consequence: every number here is a hand computation from source, labelled "source-derived, MCP unavailable". The conclusions are exact over the declared pool, because the role-level factors are constants with no conditions, but they are not MCP-validated. The parent must rerun the compare through MCP after the patch before claiming validation.

## Pre-edit hash verification

Checked against `C:\zlongrun\l8-preedit\SHA256SUMS`. All three match the saved bytes.

- tools/content/data/forces_ai.json: 5e32c0e98744794169420283069a5802d2497405cf541afff02d334988fcac95
- tools/content/modules/forces.mjs: 4b80be72633237856aad2c84fe003a95df6f542d86e6e55328cc67dd47f3513b
- common/ai_templates/zin_ai_templates.txt: 5cd25986983a8bf2c8bc0340549995587255e690766f50da297abad35a49fc10

Pre-edit "before" paths for the compare: `C:\zlongrun\l8-preedit\src\common\ai_templates\zin_ai_templates.txt`, plus the two tools/content copies.

## Audited surface

- Source: `common/ai_templates/zin_ai_templates.txt`, 51 top-level role-level entries. Each has a name, a `role`, an `available_for` or `blocked_for` list, and a role-level `upgrade_prio.factor`.
- Generator: `tools/content/modules/forces.mjs` line 595 writes `factor = ${e.upgradeZero ? 0 : 1}`. The data flag is in `tools/content/data/forces_ai.json` lines 89 to 91.
- Model: per country, one weighted pick over its applicable role-level entries, with the role-level factor as weight. The role-level block has no `modifier`, `if` or `enable` (grep count 0 at one-tab depth). So the weights are constant per country, and tier and technology conditions do not change them. Target-level `enable` (tech, flag, tier) affects target choice inside a role, not the role weight, and is outside the crash path.
- Each entry is written with `available_for` (non-men) or `blocked_for` (men, which covers dynamic tags). The seven men entries share one identical blocked list.

## Scenario fixture

Written to `docs/plans/longrun/l8/scenarios.json`. It names six scenarios: S1, S2, S3, S4, S5a, S5b. Tier C is taken from `zin_ai_is_tier_c` (neither tier A nor tier B). Dynamic tags are men and tier C by the file header, so D01 stands in for a men tier C realm.

## Baseline results (source-derived)

| Scenario | Tag | Applicable entries (factor) | Total weight | Pick probability per role | Crash |
|---|---|---|---|---|---|
| S1 Umbravel, tier A | ZOL | umbravel_infantry 0, umbravel_garrison 0, umbravel_marines 0 | 0 | undefined (weighted pick returns -1) | YES |
| S2 dynamic men, tier C | D01 | men infantry, garrison, mobile, armor, siege_role, marines, rangers_role, each 1 | 7 | 1/7 each (0.142857) | no |
| S3 men, tier A | AEN | same 7 men entries, each 1 | 7 | 1/7 each | no |
| S4 elf realm | ELD | elves infantry, garrison, mobile, siege_role, rangers_role, each 1 | 5 | 0.2 each | no |
| S5a Goldoroth, no black powder | GOL | goldoroth_host infantry, garrison, mobile, armor, siege_role, each 1 | 5 | 0.2 each | no |
| S5b Goldoroth, with black powder | GOL | identical to S5a | 5 | 0.2 each | no |

S5a and S5b match because the role-level block has no technology condition. If a black-powder gate exists, it lives in target `enable`, so it cannot change this role-weight baseline. The target-level effect was not evaluated.

## Zero-total sweep (all tags)

The sweep covered 387 tags from `common/country_tags/01_zin_realms.txt` and `common/country_tags/zz_zin_dynamic_countries.txt`.

- Zero total role weight: ZOL only, unconditionally. Every other applicable entry has factor 1, and no condition exists that could remove them.
- Tier C and missing technology cannot produce a zero total, because they have no effect on role weights. So under any reachable condition the answer is still ZOL only.
- Entry-count histogram per tag: 2 entries for 25 tags, 3 for 19, 4 for 19, 5 for 74, 7 for 250. A tag with 2 entries still totals at least 2, so none of them is a zero candidate.
- Conditions evaluated: none were needed for role weights. Tier membership and tech gating were not evaluated for target-level selection, which is outside this audit.

## Predicted effect of the planned patch (not applied)

Planned: `zin_ai_umbravel_infantry` factor 0.01. Garrison and marines stay at 0. No other entry changes.

- ZOL: total goes from 0 to 0.01. Infantry probability goes from undefined to 1.0. Garrison and marines stay at probability 0 under the role-level roll.
- All other 386 tags: total and per-role probabilities unchanged, because no other entry is edited. Expected diff is zero for S2, S3, S4, S5a and S5b.
- The 0.01 magnitude only affects ZOL's own normalisation, since each country's pick is independent. The absolute value does not matter across countries.

## Findings

1. The crash condition is confirmed for ZOL only: total role weight 0, so the engine's weighted pick has no positive entry. This matches the fault L8 description.
2. Starvation (pre-existing, not a crash): the ZOL garrison and marines entries have probability 0 under the role roll, so `zin_ai_umbravel_watch` and `zin_ai_umbravel_crews` are never selected by the role pick. The planned patch leaves this unchanged. The parent should decide whether those entries need a positive weight, then rerun the compare. No balance target is chosen here.
3. Engine representability: the 0.01 factor assumes the engine accepts a fractional `upgrade_prio` factor and does not truncate it to 0. The source does not verify this. Check the wiki AI modding page and the vanilla AI template documentation, or rely on the MCP compare after the patch.
4. Generator check: the builder should reject any realm whose role-level factors sum to 0. That guard (the planned builder check) is not yet present in `forces.mjs`.

## Recommended fixes (for the owner, not applied)

- `tools/content/data/forces_ai.json` line 89: give the Umbravel infantry entry a positive role-level weight (0.01 planned) instead of `upgradeZero: true`.
- `tools/content/modules/forces.mjs` line 595: keep the factor writer, and add a builder assertion that each people's role-level factor sum is greater than 0.
- Lines 90 and 91: leave `upgradeZero: true`, so garrison and marines stay at 0.

## Compare procedure after the patch

Run hoi4.probability_compare (or the compare analysis) with `before.path` = `C:\zlongrun\l8-preedit\src\common\ai_templates\zin_ai_templates.txt`, and `after.path` = the patched generated file, using the identical scenario set in `docs/plans/longrun/l8/scenarios.json`. The route was unavailable in this session, so this has not run. Expected result: S1 total goes from 0 to 0.01 with infantry at 1.0; S2 through S5b show no diff.

## Skipped analyses and remaining uncertainty

- All MCP probability routes were skipped (route gap above). No simulate, sweep, sequence or render.
- Target-level `enable` chains (tech, flags, tier) were not evaluated. Only role-level weights were in scope.
- Engine handling of fractional `upgrade_prio` factors and of a zero-sum pool is not verified by wiki or vanilla docs in this pass.
- The S4 elf tier was not checked. Tier does not change role weights, so the result does not depend on it.

## Files written

- `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\plans\longrun\l8\probability_baseline.md` (this report)
- `C:\Users\klimp\OneDrive\Documents\Paradox Interactive\Hearts of Iron IV\mod\zin\docs\plans\longrun\l8\scenarios.json`
- Scratch parsing scripts (outside the repo): `C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\58236097-c6af-458b-ae18-a400a3b360f6\scratchpad\l8_sweep.mjs`, `l8_tags.mjs`, `l8_scen.mjs`

# L8 compare: Umbravel role-level AI template weights (read-only)

Auditor: hoi4_ai_probability_auditor, compare step. No repository file was edited, no source was patched, and no balance target was chosen.

## 1. MCP route status

- mcp__hoi4_agent_tools__hoi4_probability_inspect (hoi4.probability_inspect): NOT CALLABLE. ToolSearch with select: and keyword queries found no matching deferred tool, on two attempts this session.
- mcp__hoi4_agent_tools__hoi4_probability_analyze with analysis compare: NOT CALLABLE for the same reason. sweep, simulate, sequence and render were not reached.
- Harness report: the hoi4_agent_tools server is connected, but listing its tools failed. meshy and blender_hoi4 also failed to connect. This is a server-side tool-listing failure, not proof that the route is absent.
- Consequence: no MCP artifact URI, revision, scenario hash, comparison id or rendered evidence exists for this compare. The numbers below are hand evaluation of source. The L8 crash-path claim rests on the game run (l8f, 1748.3.1 to 1749.3.7, no crash; gdb breakpoint after the role pick saw no negative pick), not on this audit.
- Unresolved: that the engine's role pick with a single positive weight is deterministic. The hand table assumes the pick is weighted over role-level factors of applicable entries only, as the baseline did.

## 2. File identity checks

- Before file C:/zlongrun/l8-preedit/src/common/ai_templates/zin_ai_templates.txt has SHA-256 5cd25986983a8bf2c8bc0340549995587255e690766f50da297abad35a49fc10. This matches SHA256SUMS and the repository file common/ai_templates/zin_ai_templates.txt in the working tree.
- After file C:/zlongrun/ov-l8-zol2/files/common/ai_templates/zin_ai_templates.txt has SHA-256 5eed7f2c33b3abeb69dee0be78dc3c806fa76ba5619538b014b028577f67b1e9 (recorded in C:/zlongrun/l8-audit/after.sha256).
- Complete text diff, before to after:
  - 132a133: one comment line added above zin_ai_umbravel_infantry's role-level block. It names the engine role pick, the -1 crash and the 0.01 observation.
  - 139c140: factor = 0 becomes factor = 1 in zin_ai_umbravel_infantry's role-level upgrade_prio.
  - Nothing else differs. Garrison (factor = 0, before line 160) and marines (factor = 0, before line 182) are unchanged.
- Consequence: only the infantry role-level weight of ZOL changes. The after file matches the baseline's world plus the intended patch.

## 3. Source facts verified in the before file

- zin_ai_umbravel_infantry, zin_ai_umbravel_garrison and zin_ai_umbravel_marines have available_for = { ZOL } and role-level upgrade_prio factor = 0 before the patch.
- ZOL is in the zin_ai_men_* blocked_for lists (line 800 for men_infantry; the same tag list appears in each men role). So ZOL receives no men-entry weight. Umbravel's only role-level entries are the three umbravel entries.
- Role-level entries carry no modifier, if or enable at role depth. Nested target factors (for example goldoroth_host_line_host factor 2) are target-level and do not enter the role sum.

## 4. Hand evaluation, before and after, S1 to S5b

Pick probability is the role's factor over the sum of applicable role-level factors. Assumes the pick is weighted over role-level factors only.

| Scenario | Tag | Country | Before sum | Before picks | After sum | After picks | Can return -1 (before / after) |
|---|---|---|---|---|---|---|---|
| S1 | ZOL | Umbravel | 0 | none, sum 0: infantry 0, garrison 0, marines 0 | 1 | infantry 1.0, garrison 0, marines 0 | yes / no |
| S2 | D01 | Dynamic civil-war tag, men tier C | 7 | 1/7 each of seven men roles | 7 | unchanged, 1/7 each | no / no |
| S3 | AEN | Aenor, men tier A | 7 | 1/7 each | 7 | unchanged, 1/7 each | no / no |
| S4 | ELD | Elf realm | 5 | 1/5 each of infantry, garrison, mobile, siege_role, rangers_role | 5 | unchanged, 1/5 each | no / no |
| S5a | GOL | Goldoroth without black powder | 5 | 1/5 each of infantry, garrison, mobile, armor, siege_role | 5 | unchanged, 1/5 each | no / no |
| S5b | GOL | Goldoroth with black powder | 5 | 1/5 each; black powder adds no role condition | 5 | unchanged, 1/5 each | no / no |

Notes:
- Only S1 changes. The diff shows no other entry edited.
- S2 and S3 both use the seven men roles: men_infantry, garrison, mobile, armor, siege_role, marines and rangers_role.
- The S2 to S5b totals and probabilities match the baseline's listed applicable entries. The S2 and S3 men-tier membership is taken from the baseline and was not re-verified here.

## 5. Dominance and starvation

- Dominance: after the patch, Umbravel's role pick is deterministic. It always selects infantry, the only role whose target is zin_ai_umbravel_deathless (zin_zol_deathless = 10 regiments, target factor 1). This is the designed single-target behaviour. The auditor does not judge it as a balance target.
- Starvation: garrison (zin_ai_umbravel_watch) and marines (zin_ai_umbravel_crews) are never picked for upgrades. This was already true before the patch, because their role factors were 0. The patch does not change them. Whether the owner wants those routes reachable is a design question for the parent.
- Repetition: one role and one target means the same upgrade target every time. Not measured; no MCP simulation was run.

## 6. Findings and recommended follow-up

- Crash path: after the patch, ZOL's role sum is positive, so the sum-0 branch is unreachable for ZOL through weights. Every other country's sum is unchanged and positive.
- Builder guard (commit 9ab85a655) refuses people whose entries all weigh 0. Its code was not read in this audit.
- Recommended: once hoi4_agent_tools lists its tools, rerun hoi4.probability_inspect and hoi4.probability_analyze compare on S1 to S5b, with before.path = C:/zlongrun/l8-preedit/src/common/ai_templates/zin_ai_templates.txt and after.path = the applied file, to replace this hand evaluation with MCP evidence. Until then the L8 balance claim is not validated by MCP.

## 7. Blockers and uncertainty

- MCP probability route unavailable (section 1). Every number here is hand computation.
- Engine role-pick semantics (weighted over role entries, deterministic for one positive weight) come from the baseline and the L8 fault note, not from an MCP call.
- Not checked: the builder guard's code path, the target enable gates, and the S2 and S3 men-tier membership beyond the baseline.

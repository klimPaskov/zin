# Tool fault: `hoi4.map_rewrite` refuses a whole-map write over a baseline with many diagnostics (REWRITE_STRUCTURE_LIMIT)

**For:** the Agent Tools lane, through the coordinator.
**From:** worker 6 (ZIN map rebuild pilot), 22 November 2026.
**Tool:** hoi4-agent-tools 4.18.0 (`%APPDATA%\npm\node_modules\hoi4-agent-tools`), stdio server, `hoi4.map_rewrite` with `preview: false`.

## What happens

A map write on a scratch mod root is refused after about 260 s of validation with:

```json
{"artifactCount":0,"blockers":[{"code":"REWRITE_STRUCTURE_LIMIT","message":"Rewrite exceeds the supported file, operation, validation, or evidence limits"}],"code":"REWRITE_STRUCTURE_LIMIT","status":"error","workspaceId":"mod_zinpilot_fd7152b10652"}
```

Nothing is written.
The call has 98 operations (1 `record_world_outputs`, 6 `move_region_provinces`, 91 `update_province_definition`), well under the 1,000-operation limit.

## Why

The dry-run validation (`map-validation.json` artifact of the refused call) reports 3,957 diagnostics: 3,912 carry `attributionStatus: "pre-existing-baseline"`, and 45 are new (`MAP_UNIT_POSITION_INVALID`, which the call's later `regenerate_map_positions` would fix).
`core/transactions.js` (about line 338) refuses a transaction when `diagnostics.length > TRANSACTION_MAX_DIAGNOSTICS`, and `core/transaction-limits.js` sets that limit to 100.
The count includes pre-existing baseline findings, so on a root whose baseline already holds more than 100 findings no write can pass, however small.

The baseline of the refused call, by code:

| Code | Severity | Count |
| --- | --- | --- |
| `MAP_VALIDATION_OPERATION_UNOWNED` (wrapping baseline findings with no originating operation) | blocker | 1,955 |
| `MAP_UNIT_POSITION_INVALID` | error | 1,027 baseline, 45 new |
| `MAP_BUILDING_POSITION_INVALID` | error | 903 |
| `MAP_COASTAL_MISMATCH`, `MAP_PORT_SEA_NOT_ADJACENT`, `MAP_PORT_LOCATOR_MISSING`, `MAP_PORT_NOT_COASTAL` | error | 24 |
| `MAP_DIAGNOSTICS_TRUNCATED` (limit 2,000; 4,164 omitted, among them 1,539 `MAP_STATE_LOCALISATION_MISSING` and 1,393 `MAP_PROVINCE_THIN_CORRIDOR_REVIEW`) | blocker | 1 |

The position findings are baseline because the scratch root already holds the new `provinces.bmp` before the call; the localisation findings because a scratch root carries no localisation (the route ZIN uses to stay under the heap, issue #260).

## How to reproduce

1. On Windows, with Python 3.9+ (numpy, scipy, scikit-image, Pillow) and Node, from `docs/plans/map_rebuild/scripts/`:

   ```sh
   export PILOT_HEIGHTMAP=heightmap_candidate_E4.bmp PILOT_FIELDS=relief_fields_E4.npz PILOT_RUN=relief_run_E4.json PILOT_RIVERS=rivers_E4.bmp PILOT_OVERLAY=overlay_E4
   sh run_loop.sh            # the pilot build (about 2 min; reads C:\zmap\relief)
   python -B pilot_files.py  # builds C:\zpilot\mods\zinpilot and C:\zpilot\calls\pilot_1..3.json, C:\zpilot\config.json
   ```

2. Inside the heavy slot (`hoi4-factory/scripts/heavy-slot.sh take`), run the first call against the scratch config only:

   ```sh
   node pilot_mcp.mjs C:/zpilot/config.json C:/zpilot/calls/pilot_1.json
   ```

3. The call returns the refusal above after about 260 s and about 3.5 GB; the validation artifact is under `C:\zpilot\workspaces\mod_zinpilot_fd7152b10652\artifacts\` (`map-validation.json`, `diagnosticCount` 3,957).

The relief inputs (`C:\zmap\relief`) are the map-relief lane's scratch files; any scratch root built from ZIN's map with a changed `provinces.bmp` and no localisation shows the same baseline.

## What we ask

Either of:

1. **The diagnostic limit counts only new diagnostics.** Baseline findings (`pre-existing-baseline`) stay in the artifact and its counts but do not count toward `TRANSACTION_MAX_DIAGNOSTICS`, so a write is refused only for what it adds.
2. **An accepted-baseline argument.** For example `acceptBaseline: true` (or a baseline artifact id) on `hoi4.map_rewrite`. With it, the caller accepts the recorded baseline findings, they are summarised by code in the result instead of listed, and only new findings count toward the limit and the blockers.

Until then, the pilot's real write cannot go through the tool.
For one Linux game look the lead allowed a test-only overlay with stand-ins (`scripts/pilot_overlay_standin.py`, `C:\zpilot\overlay\README.md`); it never reaches the mod, and the real write goes through the tool once this is fixed.

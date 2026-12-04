# h6 queue: zin_hq division counters (4 December 2026)

Lane h6 stopped after the first ten on the assets lead's ruling and the ZIN lead's session limit. Nothing here is accepted or installed.

Status at this update: the route is on HOLD (`docs/plans/assets_bulk/HOLD.json`, http 429 at 2026-12-04T12:28:18Z; one request at a time until 18:28:18Z). No image request has been sent since the hold. The request bodies below are prepared, not sent.

## Done (processed, validated, previewed)

See `docs/assets/zin_hq_counters/gfx_handoff.md` for the file table. First-ten page: `docs/assets/zin_hq_counters/contact_sheets/zin_hq_counters_first_ten-v1.png`.

## Held by the owner (five of the first ten read as modern)

The owner held these five. Each has a redraw request prepared in `docs/plans/assets_bulk/counters_requests/`, not yet sent. The earlier processed files stay on record as superseded by the redraw once it is accepted.

1. harbour_liaison: `zin_hq_harbour_liaison-v2.json` (clinker-built cog with a square sail; no motor, no lantern pole).
2. scout_master: `zin_hq_scout_master-v2.json` (longbow with a quiver; no rifle, binoculars or spyglass).
3. sapper_master: `zin_hq_sapper_master-v2.json` (pick and mattock over a wicker gabion; no modern helmet or wrench).
4. master_armourer: `zin_hq_master_armourer-v2.json` (smith's hammer and tongs over an anvil; no gun barrel or wrench).
5. horn_master: `zin_hq_horn_master-v4.json` (one war-horn with a bell clearly wider than its tip).

## Prepared, not drawn: new requests

6. household_kin_ents: `zin_hq_household_kin_ents-v1.json`
7. household_kin_yeti: `zin_hq_household_kin_yeti-v1.json`
8. fake_intel_unit: `zin_hq_fake_intel_unit-v1.json` (straw-stuffed dummy soldier on a stake; a period decoy).

Send order and tool: `docs/plans/assets_bulk/counters_requests/ORDER.txt` and `TOOL.txt` (hoi4.image_unit, one request per call, approve true, provider chatgpt_login, model gpt-6-luna).

## Not drawn (queue for a later lane)

These have no request body yet. Source candidates exist under `docs/assets/zin_hq_counters/source_png/` for several of them, but none is processed or accepted.

1. ranger_captain
2. household_foot
3. household_grave
4. household_nether
5. household_riders
6. household_knights
7. household_kin_trolls
8. household_kin_giants

Draw one at a time with a HOLD.json check before each paid call, one candidate per request.

## Not started

- The Mukrom option 1 install (picks, event_figures, anatomy, acceptance lines).
- The peoples-and-beings first visual round (12 concepts).

## Open decisions for the lead and owner

- Horn master: plus (support) symbol; the redrawn horn reads close to a blade at native size, so the v4 brief asks for a bell clearly wider than the tip.
- Scout master: slash symbol kept; confirm for the HQ scout.
- NATO symbols for household_kin_ents, household_kin_yeti and fake_intel_unit are not yet set.
- Near-duplicate warnings: accepted per the ruling for master armourer; the others are warnings only.
- Wiring: `common/units/zin_hq.txt` and `interface/zin_units.gfx` wait for the owner's pass.

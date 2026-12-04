# zin_hq division counters: GFX handoff

Status: proposal for the owner's pass. Nothing is accepted, installed or wired. `common/units/zin_hq.txt` and `interface/zin_units.gfx` are not changed by this lane.

## Family and size

- Family `counter_large`, 152x42 strip of two frames (76x42 glyph, then the NATO box with the symbol).
- Glyph colour is the vanilla green from the tool; the box is drawn by the tool.
- Final files: `gfx/interface/counters/divisions_large/zin_hq_counters/unit_zin_hq_<asset>.dds`, one per asset (planned paths from the tool's plan).

## The first ten (processed PNG, symbol)

| asset | processed file | symbol | status |
|---|---|---|---|
| banner | `processed_png/zin_hq_banner-v1-p1.png` | cross | validated, previewed |
| sapper_master | `processed_png/zin_hq_sapper_master-v1-p1.png` | bridge | validated, previewed |
| scout_master | `processed_png/zin_hq_scout_master-v1-p1.png` | slash | validated, previewed |
| provost_marshal | `processed_png/zin_hq_provost_marshal-v2-p1.png` | cross | redrawn (one iron key on a ring) |
| master_armourer | `processed_png/zin_hq_master_armourer-v1-p1.png` | cross | validated, previewed |
| healers_tent | `processed_png/zin_hq_healers_tent-v2-p1.png` | plus (support) | redrawn (satchel with a sprig, no figures) |
| quartermaster_general | `processed_png/zin_hq_quartermaster_general-v1-p1.png` | plus | validated, previewed |
| horn_master | `processed_png/zin_hq_horn_master-v2-p1.png` | plus (support) | redrawn (one curved war-horn); reads as a horn, but the shape is close to a blade at native size |
| harbour_liaison | `processed_png/zin_hq_harbour_liaison-v1-p1.png` | plus | validated, previewed |
| eyrie_liaison | `processed_png/zin_hq_eyrie_liaison-v1-p2.png` | slash (recon) | validated, previewed |

Superseded files kept for the record: `zin_hq_provost_marshal-v1-p1.png`, `zin_hq_horn_master-v1-p1.png`, `zin_hq_healers_tent-v1-p1.png` (cross, wrong symbol), `zin_hq_healers_tent-v1-p2.png` (replaced by v2), `zin_hq_eyrie_liaison-v1-p1.png` (cross, replaced by p2).

First-ten page (native and 3x): `contact_sheets/zin_hq_counters_first_ten-v1.png`.

## Suggested GFX entries (for the lead to wire)

Naming follows the existing ZIN unit counters in `interface/zin_units.gfx` (for example `GFX_unit_zin_support_scouts_icon_medium` with `noOfFrames = 2`). Proposed sprite names, not yet written:

```
spriteType = {
	name = "GFX_unit_zin_hq_<asset>_icon_medium"
	texturefile = "gfx/interface/counters/divisions_large/zin_hq_counters/unit_zin_hq_<asset>.dds"
	noOfFrames = 2
}
```

The units in `common/units/zin_hq.txt` currently use `sprite = infantry` (for example `zin_hq_horn_master`) or `sprite = cavalry`. These will need changing to the new sprite names once the owner has passed the set, which the lead owns.

## Not drawn

ranger_captain, household_foot, household_grave, household_nether, household_riders, household_knights, household_kin_trolls, household_kin_giants, household_kin_ents, household_kin_yeti and fake_intel_unit. See `docs/plans/assets_bulk/h6_counters_queue.md`.

## Limits

- Validation is deterministic only (size, alpha, frames, material, glyph shape, DDS); readability and style are judged by the owner's pass on the native and 3x page.
- Style match is advisory (RMS z around 0.4 to 0.5 against the mod's counter shelf, threshold 8.46).
- Near-duplicate warnings remain on several pairs (banner against eyrie and master armourer, healers against quartermaster and harbour). They are warnings, not failures.
- Generation runs on the ChatGPT login (gpt-6-luna); usage is not reported by the plan, so cost is recorded as unknown.

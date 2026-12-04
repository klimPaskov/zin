# Flags v2, South Lands / Lands of the Sun / Islands of the South: the redraws after worker 7's first read

Worker 7's first read (answer 147 review) asked for the changes below. The designs live in `tools/content/data/world/heraldry_v2.json` `realms[TAG].ideology` (merged by worker 7 in `5e9a27ba3`; the lane's edits of this round are in the working copy and wait for worker 7's commit, because that file also carries other workers' uncommitted hunks).

## Changes made to the designs

- Dominion, one sign per realm (answer 136): Wahatud a gold-corded black pale at the fly (the Moot-Father's dam); Ombarat a narrow gold bend in place of the crown (the drowned king's dam); Shindor a gold toll-bar across the road; Tumo a black canton with one gold lozenge; Goodin a gold sword on the band (the captain's blade); Tor Luni a gold band of cut blocks and a gold block; Sidea a gold drumstick over the drum; Verde a gold felling-axe. Tamoyyan (the steering-oar) and Gala (the antler crown) are unchanged.
- Re-posed charges (answer 147): Tor Luni's Wild is a grey hand-cut slab, bound with gold cord, on the pale, in place of the doubled stone; Gala's Wild is a silver roundel set apart on the blue fess, the Mirror's pool, with no hind.
- Shadows: Wahatud has no charge (a grey buried river and an open sunken grave-square; no skull, so no clash with Dovhrim's); Ombarat a skull sunk in the grey flood; Tumo a dull red fess, the glow of the last well, edged black; Goodin a grey grave-mound with the guests' oath buried in it; Tor Luni a black grave-pit in the bone-grey pale; Sidea a black drumstick on a grey chevron; Verde a grey broken staff on a grave-curve.
- Sidea's Light: the white ring is now a narrow white band across the top third.
- Shindor's arms say "a bound hand-wrap at the hand-hold" (the accepted start flag drawn as passed).
- Ombarat's Light drops "no crown" (its drawing had none; the cell is not redrawn).
- Each check (`lintDesign`, `lintCulture`, `lintSameCharge`, `lintDistinct`) is clean for the lane.

## The sheets (raw candidates, `docs/assets/flags_v2_prod/source_png/`)

| Sheet | Cells | Disposition |
| --- | --- | --- |
| 705 | Wahatud (Dominion, Shadow), Tumo (Dominion, Shadow) | for the second read; the Ombarat row superseded by 709 |
| 706 | Goodin (Dominion, Shadow) | for the second read; the Verde row superseded by 709 and 714 |
| 709 | Ombarat (Dominion, Shadow), Verde (Shadow) | for the second read |
| 710 | Gala (Wild) | for the second read; the Shindor row superseded by 712 |
| 711 | Tor Luni (Wild, Dominion, Shadow), Sidea (Light, Dominion, Shadow) | for the second read; supersedes 707 (the 3D-shaded charges) |
| 712 | Shindor (Dominion) | for the second read; the Verde row superseded by 714 |
| 714 | Verde (Dominion) | for the second read; supersedes 713 (engraved axe) |
| 707, 708, 713 | | superseded (see above) |

Each sheet is opaque on the grey ground, drawn through `run_sheets.mjs` with the `flags_v2_clean` pack and the grey ground as the only anchor; the sheets carry the finish rules of answers 141 to 143 and the extra clarifications of their brief (the staff is not a flagpole, the Verde lattice is a vertical strip at the hoist, the noon curve is a thin line).

## Faults still visible (for worker 7's judgement)

- Ombarat's Dominion bend crosses the river-blue fess; it reads as a diagonal rather than a dam.
- Shindor's Dominion staff is a thin white line on the seam; it reads, but only just.
- Tor Luni's Wild slab and the Dominion blocks keep a light bevel on their edges; the Sidea drum keeps a cylinder outline. Both were the flat finish's limit with the model.

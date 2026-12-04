# Flags v2: South Lands, Lands of the Sun and Islands of the South, the first ten realms

Status: sheets drawn for worker 7's first read and then the lead; the owner judges the first ten before anything more is drawn. Nothing is installed, nothing is cut, and `heraldry_v2.json` is not changed.

## Realms and sheets

| Sheet | Realms | File (raw candidate) | Disposition |
| --- | --- | --- | --- |
| 700 | Wahatud (WAH), Ombarat (LUT) | `docs/assets/flags_v2_prod/source_png/prod_700-v1.png` | for the first read |
| 701 | Shindor (SHN), Tumo (TUO) | `prod_701-v2.png` | for the first read; `prod_701-v1.png` superseded (crossguard on the staff) |
| 702 | Gala (GAA), Goodin (GOO) | `prod_702-v2.png` | for the first read; `prod_702-v1.png` superseded (hill-shaped noon curve, red spears) |
| 703 | Tor Luni (TOR), Sidea (SDE) | `prod_703-v3.png` | for the first read; `prod_703-v1.png` and `prod_703-v2.png` superseded (curve, RGBA ground) |
| 704 | Tamoyyan (TAM), Verde (VER) | `prod_704-v1.png` | for the first read |

Each sheet is two realms in two rows of four: Wild, Light, Dominion, Shadow. The designs are in `designs_first10_v2.json` (answer 147 applied); `designs_first10.json` is the first round and is superseded.
Each sheet came from `family_briefs.mjs` run against a scratch copy of `heraldry_v2.json` that holds the lane's designs, and was drawn by `run_sheets.mjs` (style pack `flags_v2_clean`, the grey ground `production/neutral_ground_1600x640.png` as the only anchor). Sheet numbers 700 to 704 are this lane's; the README's ranges for worker 7 (225), Haiku B (400) and Haiku C (600) do not cover them.
The first attempt (`docs/assets/flags_v2/source_png/flags_v2_south_sun_isles_0N-v1.png`) went out with four mod window backgrounds as anchors and before answer 147; it is superseded.

## Rules applied

- The start flag is the realm's accepted arms, drawn exactly as `heraldry_v2.json` states them; all ten start governments match `history/countries` (`ruling_party`: Wahatud, Ombarat, Shindor, Sidea, Tamoyyan, Verde and Goodin neutrality; Tumo, Gala and Tor Luni democratic). None of the ten is a subject or a crown land, so none starts under Dominion.
- Answer 147: no variant re-poses or re-colours the arms' own charge. Each Light and Dominion variant keeps the arms and adds one sign (a ring, a chief, a band), or is a genuine new charge from what the realm becomes (Gala's antler-crown, Tamoyyan's steering-oar, Tumo's ring of the last well, Verde's broken staff).
- Shadow: each composition is the realm's own dark sign (the dune's grave-stone and skull, the drowned kings' bones, the harbour's skeletal hand, the dead hind's antlers, the quarriers' bones, the drums' bones, the asker's broken staff); no Shadow is a skull added to the arms' charge.
- No birds, no land or household charges, no foreign objects (`lintCulture`), the flat finish (answers 141 to 143).
- `lintDesign`, `lintCulture` and `lintDistinct` pass on the lane's designs, against the whole realm list in the scratch copy.

## Faults the first read should judge

- Gala and Goodin's noon curve was first drawn as a hill and as an arc across the field; the second drawing has the curve as a thin line along the foot. The brief now says so; check it on the sheet.
- Shindor's staff: the accepted arms' "cross-strap" was drawn as a crossguard (a sword) in the first drawing; the brief now says a bound wrap, no crossguard. The arms text in `heraldry_v2.json` still says "cross-strap" and should be reworded if the owner accepts the staff.
- Sidea's Light: the white ring above the drum came out as a roundel with a black centre.
- Wahatud's Shadow: the grey pale at the fly reads as a border strip rather than a grave-stone; check at full size.
- Tor Luni's chisel halves are rendered as grey pieces; the Light (accepted) arms should be read against the roster's description.

## Not drawn here (for the lead)

- Igara (crane): the arms' crane is a bird as a main charge; the rule forbids it, so the arms need a new design first.
- Yeni Alang: the three still lines read as a menu icon (`docs/plans/flags_v2/README.md`, sheet 80); the arms need a redraw first.
- Elvana: its heraldry family is the Sun, but the roster's land is the Islands of the South (answer 133: the island realms join the Islands); its family and kin change with it. Not drawn until the lead rules.
- Miaed and Dwaarqaad: the roster's land is the East (answer 133: "Miaed going to the East"); their heraldry family is the South. Not drawn until the family is settled.
- Howan: the doorway in the chief may be a household charge; not drawn until the lead rules on it.
- Hol and Soyano (Sunhot, Eastern Isle) have no records in `heraldry_v2.json` yet.
- `history/countries/LUT - Luthuus.txt` still carries the former name of Ombarat (heraldry and the chapter say Ombarat); the game-side rename is the lead's.
- `flags_v2.mjs` does not yet have `lintSameCharge`; when it lands, run it on `designs_first10_v2.json`.
- The image ledger reported `chain_ok: false` at entry 3763 ("entry content does not match its hash") at the start of this work; the tool's owner should look at it before the install route is used.
- The lane's designs are in `designs_first10_v2.json`, not in `heraldry_v2.json` (worker 7's file, with uncommitted edits); worker 7 should merge them or allow the lane to do so after its edits are committed.

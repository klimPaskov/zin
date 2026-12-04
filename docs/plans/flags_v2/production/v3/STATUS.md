# Flags v3: status (worker 7)

Updated on the evening of 28 November 2026, when worker 7 paused (the lead's word; the session is archived and restored when the assets lead calls for the flags).
Report to the lead, local_2a7f7ac2-e94d-4f17-817e-903439928bd9 ("ZIN lead (fresh, 28 Nov)").
The image ledger keeps every paid output: a rerun with the same idempotency key (`flags_v3-<asset>-<version>`) returns the stored flag without paying again.

## Done

- All nine region groups (997 flag jobs) and the 16 cosmetic flags were drawn, reviewed at 82x52, 41x26 and 10x7, and redrawn or edited until they passed.
- Every reviewed realm is installed and committed: 270 realms (every government) and the 16 cosmetic flags, 1001 flags.
  Commits: 4dafeffd7, dd590d6e6, then e8a7019f2, 87715aae8, 968c099de, a3fa51ebd, 5029f9737, 7d9268f75, f2800c22b and e07d8fff5.
  The lists of what each commit installed (asset and artifact) are in `resume/installed/`.
- 6637e27e8: the variants (TAG_<ideology>, ZIN_PP_*, zin_cosmetic_*) are on the bound list (tools/content/data/assets/bound.json) and each shipped file has a line in art/source/flags_v3_manifest.json, its source under art/source/flags_v3/ and a generation and a review line in provenance.
- f0b348d09: the builder (tools/content/modules/art.mjs stageRealmFlags) stages an installed start flag as installed instead of rebuilding it from the old sheets.
- b4e847a71: the pipeline scripts (runner, job builder, flat-field edit, install selector).
- The asset check reports no new finding on any flag file (only the baseline FLAG_MISSING and UNIQ_NEAR_DUPLICATE warnings).
- Withdrawn: e43df302c's byte copies of the nine ZIN_PP_* flags under each government (e8a7019f2); owner answer 31 asks a distinct flag per government.

## 29 November 2026

- KTD, KAU and TIN redrawn and installed (76f55529d): every realm is in. On the assets lead's later review KTD Dominion, KTD Shadow and KAU Shadow were redrawn and reinstalled (3dffcf050, 33cc462c1, 20af07688). From now on nothing installs before the assets lead's pass.
- The 64 cosmetic government flags: designs in families_g11_cosmetic_governments.json (the 16 Shadow cells rewritten on the assets lead's word: the realm's own sign bent by the dark power, which appears only as a small mark; level bars and chains, never crossed). The first eight (Gathered Holds and Golden Court, pages/g11_first8.jpg) passed the assets lead and are with the owner as the first ten. Do not draw the other 56 until the owner answers. Drawn under ZPP_<short>_<ideology> (logs g11_w7_0, g11_w7r2_0, edit11 to edit13); none installed.
- Image requests: slot A, one at a time; check docs/plans/assets_bulk/HOLD.json before each.

## Resume on 5 December 2026

The owner set essentials only until 5 December (answer 354); this session was archived then.
1. Ask the assets lead (local_87bd5843) whether the owner has answered on the first eight cosmetic government flags (pages/g11_first8.jpg). Install nothing and draw nothing before that answer.
2. Then draw the other 56 government flags of the 16 cosmetic names from `families_g11_cosmetic_governments.json` (jobs/g11_cosmetic_governments.json, version v1; the first eight are drawn on v1/v2 with edits), one request at a time in the assets lead's slot, checking docs/plans/assets_bulk/HOLD.json before each. Page each batch with `flagsv3_redraws.py`, fix glow or black fields with `flagedit.mjs`, and send pages to the assets lead.
3. Install only after the assets lead's pass: `flaginstall.mjs`, rename `ZPP_<short>_<ideology>.tga` to `<cosmetic id>_<ideology>.tga` in gfx/flags, medium and small, then `flagsv3_prov.py`, `flagsv3_manifest.py` (with every list in resume/installed plus the new one) and a temp-index commit of my paths only; run gatecheck.mjs. Tell the peoples lane (local_d72af625) and the Aenor focus lane when the government flags are in.

## Where to resume (older notes)

Image requests run inside the assets lead's budget (three at once) and only when it says the route is open.
Check `hoi4.image_status` first, and check with zin-build that no freeze is on before any install or commit to gfx/flags, art/source, provenance or .hoi4-imagegen.

1. **KTD (Kitodolwai), KAU and TIN.** These three realms are not installed; their other flags passed.
   - KTD Dominion was refused twice by the provider's safety filter; redesign it in `families_g9_add_islands_sun_tritons.json` (no hooked crown, no figure) and draw on v6.
   - KTD Light (v5), KTD Shadow (v5), KAU Shadow (v5, `logs/g8_w7r4_0.jsonl`) and TIN Shadow (v6, `logs/g5_w7r6_0.jsonl`) are drawn and not yet reviewed: build a sheet with `flagsv3_redraws.py` over their logs, look at it, and edit (`flagedit.mjs`) or redraw what fails.
   - Then install the three realms like any part (below).
2. **Government flags of the 16 cosmetic names (64 drawings).** For each of the nine ZIN_PP_* names (peoples' names, `families_g10_peoples_names.json`) and the seven zin_cosmetic_aenor_* names, design four government flags as a new family file (g11), each a recognisable government variant of its cosmetic banner and distinct from the other three (answer 31). Draw them under stand-in assets (`ZPP_<name>_<ideology>`; the flag family takes only tag-shaped names), review, install, rename to `<cosmetic id>_<ideology>.tga`, and give them manifest lines. Never copy bytes (`--gov-copies` in flagsv3_manifest.py is not to be used). The peoples lane (local_d72af625) and the Aenor focus lane wire them; tell both when committed.

### How a part installs and commits

`resume/` holds the scripts used for the parts; they name the old scratchpad path in `S=`; point that at a working folder before use.
1. `startpart.sh <n>`: picks the next realms from `rest.json`, clears their old flags with `flagclear.py` (kept start arms from `rest_keep.txt`) and runs `flaginstall.mjs` in six processes. Review and install of one flag takes about three minutes; six processes give about two flags a minute.
2. `commitpart.sh <part dir> <every earlier installed list, comma>`: `finalize.py` (complete realms only; others back to HEAD), `flagsv3_prov.py` (draw and install lines), `flagsv3_manifest.py` (variant sources, manifest, generation and review lines), then `commitflags.py` with NARROW=1 (gfx/flags, the flags_v3 records, the variant sources and manifest, and only flags_v3 provenance lines over HEAD, through a temporary index).
3. `gatecheck.mjs <repo root>`: the asset check on the working tree, flag findings only.
A new install list needs the earlier lists in `resume/installed/` passed to flagsv3_manifest.py, or it drops their manifest lines.

## Lessons recorded in the pipeline

- Words like "deep", "night" and "dark" in a field colour drew near-black fields with glow; briefs ask for flat colours as named and restate the field, and designs use "clear" or "bright".
- Transparent reference PNGs reach the model as black; `flatten_refs.py` sends white-backed copies.
- The north library's stone photographs drew blurred fields; north jobs take their manner from drawn banners. The Hospitaller emblem (white cross on black) is not sent to Shadow cells.
- Fields that keep coming back glowing are fixed with one flat-field edit rather than more redraws.
- Lettered scrolls, harpies with spread wings (they read as birds), hooked rays and rising-sun rays get redesigned before a redraw.
- A rerun after a stop processes a candidate again (-p2); provenance records the installed processing under its artifact id.
- Realm names in commit messages come from the region files, never from memory.

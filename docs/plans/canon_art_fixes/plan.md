# Canon-art fixes of the world pictures, Chronicle plates and icons (plan and status)

**Disposition (23 November 2026):** closed: its rounds were made on 13 and 14 November 2026 and nothing is in flight (section on the lane's state below); any picture still wrong is carried by the bulk asset redraw (`docs/plans/assets_bulk/README.md`).

Lane of 13 November 2026, started by the lead from the canon-art audit `docs/plans/canon_art_audit/findings.md`: section 4.4 (menu and loading screens), section 7.1 and 7.2 (icons and Chronicle plates) and the world parts of section 8.
Story and super-event pictures belong to the canon-story-art lane; flags and portraits to their own lanes.

## Owner rules that bind this lane

- The Great Wall of Aenor is a natural mountain range, never a built wall (K2).
- Giants are primeval, stone-like and moss-grown, more than 10 m tall, with the scale shown (K54, K57).
- No crosses, cross-like seals or crown posts (K53, K26).
- No rails, trains or ore carts on rails (K100).
- Real-world church objects and buildings are replaced by Aoaz's own sacred objects and buildings (K126).
- Sunhot elves may be sun-golden, a warm tan, never dark (K126).
- Goldoroth is a realm of men under its dark king (K79); the orc Volcano Clans live on in Dark Gate and Brakurg.
- Aurevan's public face is radiant white and gold wherever a world picture shows him (K126).
- Golbran is slate-grey (K126).

## Route

Every picture is drawn through the `hoi4_imagegen` MCP on chatgpt_login gpt-6-luna, after its prompt passes `tools/content/checks/canon_prompts.mjs`.
Loading screens, the menu backdrop and Chronicle plates use the `super_event` family with the mod's canvas (1448x1086, and 864x324 for plates), the route the K105 lane recorded, because the MCP has no loading-screen or plate family.
Catalog medallions use the `focus` family (one medallion on flat black, chroma-keyed) and ship through the single-icon override of `modules/presentation.mjs` (`tools/content/data/icon_overrides.json`, key to source); the men's people emblem ships through the same file's `emblems` entry in `modules/art.mjs`.
The sea-seal achievement uses the `achievement` family, as the I12 lane did.
`stage_sources.py` copies each reviewed artifact named in `fixes.json` to its tracked source under `art/source/` and appends its provenance lines (generation, review, the superseded bytes rejected, discarded draws recorded).
`review_sheet.py` makes the lead's review sheet of a batch (superseded, new, canon reference).

The builder on this machine reads raw art and provenance from the art working copy (`ZIN_ART`, `.tmp/zin-art`) before `art/source`. The lead's rule (13 November 2026): commit each accepted source to `art/source`, then mirror the same bytes to its raw path in the working copy and append the same provenance lines to its `jobs/provenance.jsonl` (append only), so a default build ships the new picture. Batch 1 is mirrored; a default-build acceptance check passed for all six.

## Root-cause fix

`tools/content/checks/canon_prompts.mjs` with `tools/content/data/canon_prompt_rules.json` flags prompt words the canon forbids and ignores negated mentions; `--provenance` audits every recorded prompt (`prompt_audit.txt`: 81 of 3,775 ids on 13 November 2026).
The lead decided (13 November 2026) that the check stays ZIN's own: it is described in the art pipeline spec (`docs/specs/08_art_and_assets/01_art_pipeline.md`, section 3, "Canon prompt check", with the K rows each rule enforces) and never in the generic kit skills. Its test joins the `tools/package.json` test list once the engine lane has committed its edit to that line (the lead says when).
The prompt sources themselves were corrected where they asked for the wrong thing: the Chronicle subjects of `great_wall` (a stone wall) and `war_of_unbinding` (an anchor-stone that drew a cross), the relics category plate, the worshipdom plate subject and Golbran's reworded subject (purple to slate-grey).

## Batches

| Batch | Pictures | Status |
| --- | --- | --- |
| 1. Menu and loading screens | `zin_menu_wall`, `load_6`, `load_8`, `load_11` (added: K126 "the hermitages", the old screen was a chapel with a bell tower), `load_19`, `load_21` | committed 256326068 |
| 2. Chronicle plates | `great_wall`, `golden_king` (design C), `worshipdom`, `varners_unbinding`, `stirring_of_zol`, `goldoroth_rises`, `war_of_unbinding` (added: a giant cross-shaped anchor stone), `cat_relics` (a cross-shaped hollow), `golbran` (owner plate, slate-grey) | briefs ready (`briefs/plate_*.txt`); generation blocked since 18:46Z: the ChatGPT login was revoked by the server |
| 3. Icons | catalog `mine_cart`, `censer`, `hymn_choir`, `confessional`, `reliquary`, `temple_parim`, `hermitage_hills` (added: chapel with bell tower), `gala_sun`, `generic`; people emblem `men`; achievement `zin_ach_sea_is_the_seal` with its grey and not-eligible states | briefs ready (`icon_briefs.json`); override wiring done; generation blocked |

## Looked at and left

- Chronicle plates `open_gates` (a sword device on red banners, not a cross), `angels_demons` (figures too small to judge), `edran`, `aen`, `dead_of_mistake`: no canon break visible at plate size.
- Cathedral-like interiors in the plates `concord_council`, `cat_realms`, `king_of_east`, `king_of_men` and `long_mourning` (pointed arches, an altar under banners): council halls, not church objects as such; listed for the owner's eye rather than redrawn.
- `load_14`'s yetis are pale ash-white, as canon wants; `load_51` shows Aurevan in white and gold.
- The bookmark picture is a gilded hall with pointed arches: left as it is.

## Disposition

In progress, paused by the lead on 13 November 2026 (memory pressure; image lanes take turns, this lane is fourth in the image queue, after the flags). No build or generation until the lead says it is this lane's turn.

## Resume note

- Done: batch 1 (256326068); groundwork for plates and icons (05d064072); the goldoroth_rises brief carries the Taken Crown banner of the roster lane (K79 handoff `k79-k86-peoples-handoff.md`: a black three-pointed crown with a pale stone at its brow, ash-grey field, fire-red hem; men as captains, a few serving orcs small in the rear).
- In flight: nothing. No generation job is open; the interrupted load_11 job was reconciled and its key retired.
- Next, when it is this lane's turn: draw the nine plates from `briefs/plate_*.txt` (canvas 864x324, `super_event`, accepted plates as style anchors; `golden_king_c.png` and `golbran_v6_b.png` as subject anchors), add a `plates` batch to `fixes.json`, stage with `stage_sources.py --batch plates`, send the review sheet (`review_sheet.py plates`), test with an empty `ZIN_ART`, commit; then the icons from `icon_briefs.json` (`focus` family on flat black with a `chroma_key` pre-step, the raw medallion as the tracked source under `art/source/icons/canon/<key>.png`, entries in `tools/content/data/icon_overrides.json`; the men's emblem under `emblems`; the achievement triplet through the `achievement` family into `art/source/achievement/imagegen/`).
- The image route allows one request at a time for six hours after a sign-in following the revocation: draw one picture per call, never in parallel.

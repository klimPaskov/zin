# Roster v2 joint apply list (zin-world-3, 4 December 2026)

For the lead and zin-build. Nothing is applied by the world lane; zin-build runs these in one change, then builds.

**HELD on 4 December (the lead):** steps 1 to 4 are not applied tonight. After the chain there are 519 realm tags (517 and answer 398's two) plus about 75 dynamic; `tools/content/build.mjs:121` fails every build at `TAG_LIMIT` 439 (`lib/tags.mjs`, the engine's crash of October), and the tag-ceiling proof has never run. Tonight's build takes only the committed portrait half below, which changes no character's portrait on today's tree.

Next session, in order:
1. The tag-ceiling proof: rebuild the overlay (`python -B docs/plans/world_build/scripts/tag_proof_overlay.py OUT 373`, 760 tag indices), then one Linux run with `tools/acceptance/drive.sh` and `DRIVE_OVERLAY`, in one heavy slot, with the lead's word before anything goes under `tools/acceptance/work/` (`ZIN_MEM_HIGH=4500M`).
2. If it passes: raise `TAG_LIMIT` in `tools/content/lib/tags.mjs` to what the proof showed, with its evidence in the comment.
3. Steps 1 to 3 below, re-dry-run first (`roster_v2_characters.mjs --chain`, the migration tests).
4. Step 4 waits for the new map, which the owner sees in pictures first (answer 286).

## Already committed (no apply step needed)

- 8090bc02b: the portrait step's precedence (tools/content/modules/portraits.mjs). A court's installed `portraitSource` now outranks a `portrait_additions.json` ruler or a `portrait_pools.json` named picture for the same id. Before it, 109 new persons after the chain kept somebody else's face (KHR, MSG, NGH, NLD, SKU, WUL their old peoples' faces; ELL, NMR, TOR, YEN, YAV their former rulers' n124 faces). A person whose source is not yet installed wears his people's generic portrait (answer 237). Only `owner-approved-design` pictures stay (Aurevan). Additions emblem wearers no court holds after the chain are dropped, and an emblem nobody wears is not shipped. So the six additions entries need no drop or repoint. Proof: on today's tree no character's portrait changes; after the chain (in memory) all sixteen owed non-human rulers wear `art/source/portraits/v5/roster_v2/ruler_<tag>.png`.
- 74ae75326 and 5b6ec7f53: the owner's answers 390 and 391 (below).
- 44fab5bef: the rejected Aenor's fall portraits (211 plus Parim's 51) are deleted from the tree (the assets lead: the redraw has not passed). After the apply, those 262 characters wear their people's generic portrait. h1 writes passed redraws back to the same paths later.

## Apply, in this order

| Step | Command | Dry run at HEAD (4 Dec) | Writes |
| --- | --- | --- | --- |
| 1 | `node tools/migrations/roster_v2.mjs --apply` | 312 to 455 realms (5 removed, 40 renamed, 148 added, with answer 398's two), 0 problems | `tools/content/data/world/roster.json`, `landless_at_start.json` |
| 2 | `node tools/migrations/aenor_fall_c1.mjs --apply` | 64 fall realms added, 73 landless entries | the same two files |
| 3 | `node tools/migrations/roster_v2_characters.mjs --apply` (dry: `--chain`) | 519 courts for 519 realms (with answer 398's two), 60 new rulers, 69 people replaced, 85 portraitSource edits, 1 figure added (Corlen), 0 problems | `tools/content/data/world/characters/*.json` |
| 4 | `aenor_places.json` fills and site rows | round 13 passed (6f28e82aa, pictures in `pictures/r13_*`); waits for the owner's word on the pictures (answer 286) and a round with answer 398's two realms | `tools/content/data/aenor_places.json`, `sites.json` |

Tests: `node --test tools/migrations/roster_v2*.test.mjs tools/migrations/aenor_fall*.test.mjs tools/content/cultures.test.mjs` pass 60/60 at HEAD; `node --test tools/content/portrait_sources.test.mjs` 7/7.

## Answer 398, in scope under the freeze

Seyrun (SYU, Cold Lands, one valley of the Vindael arm's inner ice, state 281) and the Unrelieved (UNR, West Lands, the Iron Watch, Chalwe-Isen, state 1059, entered only by a decision): chapters, realm files, roster v2, rulings by id and by point, overlay, targets, tags, chronicle ids, courts and T3 titles, in one commit (see `RESUME.md`). They ride steps 1 and 3 with the rest; nothing extra to run. They add two static tags to the ceiling count, and the next re-cut round places them by point.

## The owner's decisions (answers 390 to 392), done

1. **Answer 390, Corlen gets his own id:** 74ae75326. T3 keeps the Worshipdom's ruler Aurevan (`zin_aurevan`, his owner-designed face, the Afrit link) and adds Abbot Corlen as a court figure, `zin_worshipdom_corlen`, whose portraitSource is `art/source/portraits/v5/roster_v2/pool/zin_worshipdom_corlen.png` (a new pending item for the assets lead). The chain now gives 60 new rulers, 85 portraitSource edits, 1 figure added.
2. **Answer 391, hold the photoreal men rulers:** 5b6ec7f53 deletes the 171 k285 men's ruler pictures from `art/source/portraits/v5/roster_v2/` (170 would have been wired by the apply). Those rulers wear their people's generic portrait until a painted redraw passes and is written back to the same path. The sixteen non-human rulers stay.
3. **Answer 392, generic until drawn:** already so by 8090bc02b; nothing to apply.

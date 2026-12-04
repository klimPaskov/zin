# World build: the joint apply list, prepared (28 November 2026, resumed world lane)

Nothing here is applied. The lead says when; zin-build owns the build and apply after it.

## Order and state at HEAD 0b40c687e

| Step | Command | Dry run now | Writes |
| --- | --- | --- | --- |
| 1 | `node tools/migrations/roster_v2.mjs --apply` | 312 before, 5 removed, 41 renamed, 146 added, 453 after; 0 problems | `tools/content/data/world/roster.json`, `landless_at_start.json` |
| 2 | `node tools/migrations/aenor_fall_c1.mjs --apply` | 64 fall realms added, 73 landless entries | the same two files |
| 3 | `node tools/migrations/roster_v2_characters.mjs --apply` (dry: `--chain`) | 517 courts for 517 realms; 210 added, 61 new rulers, 61 people replaced | `tools/content/data/world/characters/*.json` |
| 4 | `tools/content/data/aenor_places.json` fills | see below | that file |

Tests: the 33 migration tests (`roster_v2*`, `aenor_fall*`) pass except one, "T3: the returners whose people the owner's rules replaced take the courts of the people they have now". It fails on melmeq and the eight other answer-299 men's realms until zin-lore writes their courts (asked 28 Nov, about 11:35). The Bloodsap Wood's court is asked at the same time; its ruler is generated meanwhile.

## Step 4: aenor_places.json

Realms (tags from `docs/plans/roster_v2_build/new_tags_draft.json`): merandor MEA (key merandor_behind), avenora AVE (avenora_behind), velmeron VLM (velmeron_behind), wardon WRD, irukir IUK. torenor IFO, dovhrim KUN and nazerun PUV are already filled. kingdom_of_light takes WOR, the Worshipdom (settled 27 November; zin-focus's Aenor rework commit 986f7145b).

Places: none of the 22 places is a row of `tools/content/data/sites.json` yet. Each needs a site row whose state is resolved on the final re-cut's states, from the lore lane's points (`k180_c1_place_points.json` here; round 5's resolution is in `place_points_round5.json`). Seven places have no point yet (calaron, seat_avenora, seat_aenoro, paleron, pilots_quay, safeton_west_bank, kingson_plateau). The hold points (`docs/plans/world_build/hold_points.json`) keep Calaron and Suvaira with Aenor in the re-cut, and today's `zin_is_site_kingson` may serve Kingson's plateau.
So step 4 waits for a passing re-cut round: resolve the 15 pointed places on its states, propose points for the seven, and write the site rows and fills in one change.

## Tag ceiling

601 static tags after the chain (453 roster realms, 64 fall realms, and 84 label realms still to enter) plus 75 to 85 dynamic tags makes 676 to 686, against today's `TAG_LIMIT` 439 and the 760 indices of the proof. The overlay is built at `C:\Users\klimp\AppData\Local\Temp\claude\76ef99b422e6b5ef\6111ab48-e651-4608-aa68-af17a372338e\scratchpad\tag-proof` (312 live, 373 test and 75 dynamic tags, 760 tag indices; XU0 to XU2 hold one state each, and XU2 is the default). The Linux run (`tools/acceptance/drive.sh` with `DRIVE_OVERLAY`) needs one heavy slot after the freeze, and the lead's word before anything is copied under `tools/acceptance/work/`.

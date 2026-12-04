# Roster v2: writing the ownership into the map

The ownership table (`tools/content/data/world/ownership_v2.json`) reaches the map's state histories through one `hoi4.map_rewrite` call with an `update_states` operation, run on a scratch modRoot outside the tree under the machine's heavy-job slot.
The lead's go of 22 November 2026 covers the write; the written files enter the tree only together with the roster migration and tranche T3, when the new realms' art is ready (owner answer 96).

## Steps

1. Arguments: `node tools/migrations/roster_v2_ownership_write.mjs ARGS.json` lists every state whose owner, controller, cores or claims change (owner and controller from the table, wild states unowned, cores of the owner and of the eight realms released in play, no claims).
2. Scratch root: copy `map/`, `history/`, `common/`, `descriptor.mod` and `.hoi4-agent-world.json` to `C:/zrv2own/mods/zin`, without localisation (the map model would parse all of it; the map skill's scratch route), and replace its `common/country_tags/01_zin_realms.txt` with the tags of the migrated roster (`node tools/migrations/roster_v2.mjs --out DIR`), because `update_states` refuses a tag that no active tag file declares.
3. Client: a small MCP client starts the installed server (`hoi4-agent-tools/dist/bin/stdio.js` of the current runtime) on a config whose only modRoot is the scratch folder, and calls `hoi4.map_rewrite` with `preview: true`, then without it, each with a `requestKey`.
4. Slot: `sh /c/Users/klimp/Documents/Projects/hoi4-factory/scripts/heavy-slot.sh take "ZIN roster ownership write, worker 4"` before the first call and `release` with the same text after the last.
5. Result: the changed state files and the refreshed `.hoi4-agent-world.json` leave the scratch root as a patch against the tree (`docs/plans/roster_v2_build/ownership_write.patch`), which the apply step lays in with `git -c core.autocrlf=false apply -p1` together with the roster migration; the patch is checked to apply cleanly on the commit it names.

## The write of 22 November 2026

- Slot taken 22:28 and released 22:30 (`ZIN roster ownership write, worker 4`); preview `MAP_PREVIEW_READY` in 34 s, write `MAP_CHANGES_APPLIED` in 68 s, no blocker, HOI4 Agent Tools runtime 4.18.0.
- Warnings: `MAP_STATE_OWNER_MISSING` (the wild states, by design), `MAP_STATE_LOCALISATION_MISSING` (the scratch root carries no localisation, by the route), one `MAP_PROVINCE_THIN_CORRIDOR_REVIEW`.
- Checked afterwards: all 2,620 written states hold exactly their holder of `ownership_v2.json` as owner and controller with its core, no claims remain, the 36 other cores are those of the eight realms released in play, and the arguments built from the written copy are empty.
- The patch (2,303 files: 2,302 state files and the map record) applies cleanly at commit 1a43caddd; if a later commit touches `history/states`, rebuild the patch by the same steps.

## The write of pass 12, 22 November 2026

- The table of pass 12 (the shape stage folded into `ownership_v2.json`) replaces the write above; the night rule held it until the Live Tools night check reported `NIGHT-CHECK-DONE` (01:04) and the slot was free.
- Slot taken 02:27 and released 02:28 (`ZIN roster ownership write, worker 4`); preview `MAP_PREVIEW_READY` in 32 s, write `MAP_CHANGES_APPLIED` in 70 s, no blocker, HOI4 Agent Tools runtime 4.18.0, the same warnings as above.
- Checked afterwards: all 2,620 written states hold their holder of `ownership_v2.json` as owner and controller with its core (2,360 owned, 260 wild and unowned), no claims remain, the 36 other cores are those of the eight realms released in play, and the arguments built from the written copy are empty.
- The patch (2,263 files: 2,262 state files and the map record) applies cleanly at commit d88a61d6a.

## What the owner will see

Every realm of roster v2 on its states, the wild land unowned (260 states, as today's 22 unowned states are), and no claims at the start except those the chapters' histories add.
Unowned states are a known risk: an effect that touches a state without an owner can crash the game (`hoi4-map-states`, "a state with no owner"), so the build's checks must keep every script that iterates states away from them before the apply.

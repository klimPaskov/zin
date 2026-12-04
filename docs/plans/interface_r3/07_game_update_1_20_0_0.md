# The game update to 1.20.0.0 (23 November 2026)

The installed Windows game updated to 1.20.0.0 ("Operation Postern v1.20.0.0.8873 (0c4f)", "To the Bitter End", buildid 26733403), and the owner chose to target it (answer 207). The lead moved the declared version to `1.20.*` (df5ca069a). A build would have stopped at the text scan (X1: the inventories were for 1.19.5.0), so the next integration build was held until the base-game inventories were regenerated. The steps to follow after any update are in `tools/README.md`, "After a game update". Both game folders were read only.

## How it was compared

- **Old copy.** The WSL copy the Linux runs use (`/home/klim/games/hoi4`, 1.19.4.1). Per `06_game_update_1_19_5_0.md`, 1.19.4.1 and 1.19.5.0 have the same interface, script, defines, fonts and documentation, so it stands in for 1.19.5.0 there.
- **What was compared.** Content hashes for every text file under `common`, `history`, `events`, `interface`, `localisation`, `documentation`, `gfx/fonts`, `map`, `dlc` and `integrated_dlc`; names and sizes for every other file. The script is `C:/zlog/v120_diff.mjs`; it is a scratch tool, not kept in the repository.
- **The interface.** Also compared through the inventory: old against regenerated, sprite by sprite.

## What changed

- **No new DLC folder.** 375 files were added and 388 changed in game content.
- **Content folders: all covered.** Every added or changed file under `common`, `events` and `history` lies in a folder that `descriptor.mod` replaces, except the ones below. The 1.20 additions (`events/TTBE_Romania.txt`, a Romanian focus tree, ideas, decisions, on_actions, dynamic and opinion modifiers, a scripted GUI, AI plans, units) are suppressed and never load.
- **Loaded, because their folders are kept:**
  - `common/defines/00_defines.lua`: the AI defaults changed. MAX_DEPLOYED_ARMY_HQS 5 to 4; WANTED_UNITS_DANGEROUS_NEIGHBOR_FACTOR 1.15 to 1.10; AIFC_FRESHNESS_BASE_VALUE 45 to 55; AI_THEATRE_DISTRIBUTION_SAME_THEATRE_SCORE_MODIFIER 0.25 to 1.0; a new AI_CONVOY_COUNT_CACHE_REBUILD_INTERVAL_HOURS; two spymaster traits added to an operative trait list. ZIN's defines (`zin_defines.lua`) set none of these, so 1.20's AI defaults apply to ZIN's AI.
  - `common/modifiers/00_static_modifiers.txt`: a Romanian static modifier. Inert: nothing in ZIN applies it.
  - `common/countries/cosmetic.txt`: Romanian cosmetic tags. Inert.
  - `common/unit_medals/00_default.txt`: a Romanian medal whose `available` calls `should_have_romanian_medals_trigger`. ZIN does not define it. The file is kept until stage 3 (`dispositions.json`), so `vanilla_bridges.mjs` writes an `always = no` bridge for it at the next build, as for the other medal triggers.
  - `interface/ROM_diplomacy.gui`: a new window opened only by Romania's scripted GUI, which ZIN's `common/scripted_guis` replacement suppresses. It reuses core sprites (`GFX_icon_button_32x32`, `GFX_alerts_category`, the small flag frames). Inert.
- **Masked by ZIN's copies:**
  - `common/game_rules/00_game_rules.txt`: Romanian rule options.
  - `common/achievements.txt` and `common/buildings/01_landmark_buildings.txt`.
  - `interface/credits.txt`.
  - The four map files.
  - `interface/frontendmainview.gui`: the one interface change that matters. The main menu's DLC ownership panel (`mainmenu_dlc_ownership`) grows from 684 to 734 px in height, for one more DLC row. ZIN's copy keeps 684, so the owned-DLC list may lose its last row. No element was added, renamed or removed.
- **Interface inventory.** 31,611 to 31,981 sprites (+370), 24,265 to 24,523 textures, 675 to 676 files.
  - Added: 371 sprites, all vanilla content (217 focus icons, 77 event pictures, 40 ideas, faction logos, medals, landmarks, portraits, 15 achievements) and the new DLC's main-menu banner and medal.
  - Removed: 1, a Romanian idea picture.
  - Changed: 38. The engine's fallback texture behind `GFX_default`, `GFX_default_fallback_texture`, `GFX_dog` and `GFX_nullobject` was redrawn (it reads `mid` instead of `dark`). The rest are reference lists that now include `ROM_diplomacy.gui`.
  - In `reskin.json` every added row is `U` (vanilla content) or `H` (hidden), and no `R`, `E` or `O` row was added or changed. So no window ZIN reskins changed, apart from the main menu panel above.
- **Engine vocabulary.** No effect, trigger or modifier was removed or renamed.
  - New triggers: `any_war_participation`, `equipment_cost`, `has_volunteers`, `is_deployed`, `is_fighting_in_strategic_region`.
  - New effect: `store_ref`.
  - New dynamic variables: `province_deployed`, `state_deployed`.
  - `num_of_free_slots` (or its relative) gains `include_constructions`.
- **`division_has_battalion_in_template`.** In 1.20 it checks every battalion (patch notes; the documentation text did not change). ZIN uses it once, in `zin_inst_war_camp_deployed` (`tools/content/lib/inst_war.mjs`; `zin_hq_banner` is a support company). No script calls that trigger (only `institutions.test.mjs` checks it exists), so nothing was balanced around the old miss.
- **Localisation.** 71 files added (the `ttbe_*` files and their language copies), 232 changed. With the new keys, the text sweep's families hold 39,437 installed keys (39,346 before), and no gated family shows banned installed text.

## What was regenerated

| File | How | Change |
|---|---|---|
| `tools/content/data/ui/vanilla_inventory.json` | `node tools/content/modules/ui_inventory.mjs` | 1.20.0.0; the sprite changes above |
| `tools/content/data/ui/reskin.json` | `node content/modules/ui_reskin.mjs plan` | 1.20.0.0; 371 `U`/`H` rows added, one removed. The committed table was first checked to equal `planReskin` of the old inventory, so the diff is the update's. |
| `tools/content/data/ui/sheets/*.json` | not taken | `plan` also rewrote `icons-resources.json` and `icons-topbar.json`, undoing 7a270ab12's hand-cut maps. That has nothing to do with the update, so both were restored from HEAD. |
| `tools/content/data/text/families.json` | by hand | `game` 1.20.0.0; the new localisation needed no new row |
| `text_sweep.test.mjs`, `ui_reskin.test.mjs` | the version pins | 1.20.0.0, and the swept key count 39,437 |

## The suites against 1.20

Every suite except `build.test.mjs` and `vanilla.test.mjs` was run on e4bd6700b with the regenerated files. 2,532 passed and 35 failed. Only the text sweep's key count was the update's (pinned above). The rest:
- need a staged build in the default folder: calendar, high roads, landmarks3d;
- were stale or another lane's: capture commands, surfaces.md, the presentation picture count 161 against 160, the diplomacy window's list at 720;
- were already on record: roster, sites, realm seeds, the heraldry tool, the geography determinism test, the Eilaar portrait plan.

## Who acts

- **ui-c (first-seen screens).** The main menu's `mainmenu_dlc_ownership` panel is 734 px tall in 1.20; ZIN's `frontendmainview.gui` keeps 684.
- **ui-a (systemic).** No reskinned window changed beyond that. `ROM_diplomacy.gui` is loaded but inert. The engine's fallback texture (`GFX_default` and its three twins) changed if ZIN's reskin relies on its look.
- **zin-longrun.** 1.20's AI defaults (fewer deployed HQs, theatre distribution, front freshness) apply to ZIN; long runs before and after the update are not like for like.
- **The coordinator's port worker.** Brings the WSL copy to 1.20.0.0; until then a Linux capture does not prove 1.20.
- **Not in this repository.** `.tools/wiki/wiki_status.py`, which CLAUDE.md names, is absent.

## The patch to 1.20.1.0 (27 November 2026)

Steam updated the Windows game to 1.20.1.0 ("Operation Postern v1.20.1.0.0fd1 (724a)") at 17:45, and the integration build of d03a7c07b stopped at the text scan (X1). The WSL copy moves to 1.20.1.0 with it (the coordinator's port worker).

- **What changed.** 84 files, found by their modification time from the update. 62 are localisation. The rest are mostly Romanian content: focuses, ideas, decisions, events, on_actions, characters, the dynamic modifiers and the history file. All of it is in folders ZIN replaces, so none of it loads.
- **The kept files.** In `common/modifiers/00_static_modifiers.txt` only Romanian modifiers changed; nothing in ZIN applies them. ZIN's own copy masks `common/achievements.txt`.
- **No documentation file changed**, so the engine vocabulary is as in 1.20.0.
- **Interface.** Two Romanian idea sprites were added (`U` rows in `reskin.json`), and one Romanian focus picture was redrawn. No window or sprite ZIN reskins changed.
- **Regenerated.** `vanilla_inventory.json` (31,983 sprites) and `reskin.json` by their generators. The two hand-cut sheet maps the plan would overwrite were kept from HEAD. `families.json` names 1.20.1.0. The version pins follow, and the text sweep's swept families hold 39,440 keys (three new installed keys), with no banned installed text in a gated family.
- **Suites.** 479 of 481 game-reading tests passed before the key-count pin. The one failure was that pin, now moved.

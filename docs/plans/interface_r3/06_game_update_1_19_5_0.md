# The game update to 1.19.5.0 (17 November 2026)

The installed Windows game updated to 1.19.5.0 ("Operation Postern v1.19.5.0.7c6c (c184)"); the twentieth build stopped at the text scan (X1: the inventory was for 1.19.4.2). The WSL copy the Linux runs use stays at 1.19.4.1. This note records what the update changed where ZIN stands on the base game, what was regenerated, and what the checks found. Both game folders were read only.

## What changed between 1.19.4.1 (WSL) and 1.19.5.0 (Windows)

Compared file by file (content hashes for `interface`, `localisation`, `common/defines`, `gfx/fonts` and `documentation`; file lists and sizes for the whole game, and content hashes for every text file under `common`, `history`, `events`, `interface` and `localisation`):

- **Interface: nothing.** All 294 files of `interface/` (every `.gui` and `.gfx`) are byte for byte the same. So no element name, position or key changed in any file ZIN overrides or copies: the 40 files of `lib/ui_plan.mjs` OVERRIDE_FILES (check 8's list), the copied tray windows (`leadergroups.gui`, `navyleaderview.gui`, `operativeleader.gui`), the frontend files (`frontendmainview.gui`, `frontendgamesetupview.gui`), `eventwindow.gui`, `settings.gui`, `ingamemenu.gui`, `popupwindow.gui` and `topbar.gui`.
- **Script and data: nothing.** No text file under `common`, `history` or `events` differs, and `common/defines` is unchanged.
- **Fonts and documentation: nothing.**
- **Localisation: one new file per language, `expansion_pass_3_music_l_english.yml` and its nine fellows**, three music titles (over_there, semper_fidelis, yankee_doodle) for the music player. The text scan's family table already sends `.+_music` files to the music and sound spec (otherFiles), so they need no row. No localisation key was removed or changed.
- **Textures: eleven idea pictures are absent from 1.19.5.0** (`gfx/interface/ideas/anti_soviet_pact.dds`, `brittish_stoicism.dds`, `air_war_plans_division_focus.dds`, `call_to_war_rule_major_only.dds`, `fourth_international.dds`, `call_to_war_rule_faction_leader_only.dds`, `FRA_matignon_agreements.dds`, `great_depression.dds`, `generic_disjointed_gov.dds`, `air_support_focus.dds`, `generic_victors_of_ww1.dds`), and 19 DLC leader portraits (Ethiopia of By Blood Alone, two of No Step Back). The interface inventory of 1.19.4.2 already lacked them (the regenerated inventory differs only in its version line), so they are files the WSL copy keeps from an older install, not a change of 1.19.5.0. ZIN draws none of them.
- **The KOM flags changed size** (nine `.tga`). ZIN has no KOM.
- The rest are platform files (the Windows `.exe` and `.dll` against the Linux binaries, the Steam workshop folder in WSL).

## What was regenerated

| File | Generator | Change |
|---|---|---|
| `tools/content/data/ui/vanilla_inventory.json` | `node tools/content/modules/ui_inventory.mjs` | the version line only (1.19.4.2 to 1.19.5.0); 31,611 sprites, 24,265 textures, 675 files, as before |
| `tools/content/data/ui/reskin.json` | `planReskin(loadInventory())` | the version line only |
| `tools/content/data/text/families.json` | hand-kept table, its `game` field | 1.19.4.2 to 1.19.5.0; the new music files fall to the existing music row |
| `tools/content/text_sweep.test.mjs`, `tools/content/ui_reskin.test.mjs` | the tests that pin the version | 1.19.5.0 |

Not regenerated, and why: `data/vanilla/country_tags.json` and `dispositions.json`, `data/banned_words.json` and `data/glossary.json` name 1.19.4.1 in their notes, but no check compares those versions and no generator in the repository writes them; the update changed nothing they were read from (no file under `common`, `history`, `gfx/flags` other than KOM, or the localisation keys), so they stand as they are.

## What the checks found

- **Text scan** (`checks/text_scan.mjs` on a scratch copy of the applied mod's `localisation`, `interface`, `common`, `events` and `history`, as the full mod folder holds a 6 GB file the scan cannot read): X1 is gone. The same tree scanned against the WSL 1.19.4.1 and against 1.19.5.0 gives the same 810 findings, none only in one: the update adds no text finding. The scratch scan's `ok` is false on X11 findings of ZIN's own values (empty values in the chronicle and road files of the other languages, 423 in vanilla_en), which do not depend on the game version; the build's own scan on its staged tree is the judge of those.
- **Interface check 1** (inventory freshness, deep): passes, no changed file or sprite.
- **Interface check 8** (every vanilla element name kept, the closed list): passes on the 36 override files of the applied tree; the other four of the list (`frontendcreditview.gui`, `armytraittreewindow.gui`, `navytraittreewindow.gui`, `career_profile/playthrough_overview_window.gui`) are not written yet, and their base files did not change.
- **The suites that read the installed game** (ui_reskin, frontend, ui_dialogs, ui_kit, ui_military, court_windows, economy_windows, ui_topbar, aoaz_bar, ui_fonts, gui_lint, capture_commands, text_sweep): pass, after the two version pins. `vanilla.test.mjs` needs a staged build and was not run.

## For the court and economy lanes

Nothing of theirs is affected: every `.gui` and `.gfx` they override or copy is unchanged in 1.19.5.0, check 8 passes on their files, and court_windows and economy_windows pass against the new game. They need do nothing for the update.

## For the Linux runs

The WSL copy is still 1.19.4.1. As the interface, script and fonts are identical, the captures stay valid for what ZIN draws; only the three new music titles are absent there.

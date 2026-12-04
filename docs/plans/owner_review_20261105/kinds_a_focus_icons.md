# Focus plate handoff for the art lane: kinds group A (wave W4a)

Written 9 November 2026 by the kinds-A focus worker. The eleven shared trees of `docs/design/stage2/focus_kinds_a.md` hold 619 focuses. No art was generated here and no sprite or catalogue key was added.

## What the art lane gets

- **Sprite names.** A focus of tree `<tree id>` with key `<key>` has the plate key `<tree id>__<key>` (`tools/content/modules/focus_art.mjs`, `focusIconKey`) and the sprite `GFX_focus_zin_<tree id>__<key>`, file `gfx/interface/goals/zin/focus/<tree id>__<key>.dds`, 100 by 88. The names are stable: the keys are the focus keys of the tree files.
- **Fallback.** Until a sheet is accepted every focus keeps the catalogue icon its tree names (keys of `tools/content/data/presentation-cells.json`, `icons`, all accepted art), so the build is whole today.
- **Subjects.** One file per tree, `tools/content/data/focus_art_subjects_kinds_a/<kind>.json` (kind = tree id without `shared_`; `kindsASubjects()` in `tools/content/modules/focus_kinds_a.mjs` merges them and the build checks one subject per focus), in the format of `tools/content/data/focus_art_subjects.json` plus a `tree` field: `{ "tree", "subjects": [ { "key", "focus", "subject" } ] }`, one entry per focus in file order, no subject repeated within a tree. Each subject is one painted object in the Chronicle plate style (ink on vellum in a slate ring; design system section 4.5), with no figure of a forbidden person.
- **Palettes.** The subject lines vary their materials by branch; the palette per tree follows the region of its kind (K94), and branches within a tree should differ (hot and dark for night branches, cold for ice, and so on) as `hoi4-focus-trees` section 15 asks.

## Trees and sheets

Twelve plates make a sheet (4 by 3); `node tools/content/modules/focus_art.mjs plan` rewrites `focus_art_cells.json` and `jobs <tree> <jobs.json>` writes the generation jobs (hoi4_imagegen, gpt-6-luna, K74).

| Tree | Focuses (plates) | Sheets | Subjects |
| --- | ---: | ---: | --- |
| `shared_kuthar` | 59 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_kuthar.json` |
| `shared_nyelith` | 51 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_nyelith.json` |
| `shared_taxum` | 55 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_taxum.json` |
| `shared_chalgwyn` | 58 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_chalgwyn.json` |
| `shared_troll_lands` | 56 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_troll_lands.json` |
| `shared_yeti_clans` | 53 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_yeti_clans.json` |
| `shared_giant_holds` | 67 | 6 | `tools/content/data/focus_art_subjects_kinds_a/shared_giant_holds.json` |
| `shared_warrens` | 54 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_warrens.json` |
| `shared_orc_warbands` | 51 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_orc_warbands.json` |
| `shared_lone_powers` | 66 | 6 | `tools/content/data/focus_art_subjects_kinds_a/shared_lone_powers.json` |
| `shared_arcanists` | 49 | 5 | `tools/content/data/focus_art_subjects_kinds_a/shared_arcanists.json` |
| Total | 619 | 57 | |

The three reused trees (`shared_delving_holds`, `shared_middle_free`, `shared_north_lands`) gained realms but no focus, so they need no plates.

## Notes

- The plan step (`focus_art.mjs plan`) reads `docs/design/focus/*.json`, so the sheets of these trees appear once the trees are committed; it keeps the status of sheets already accepted.
- The sprite files are not shipped until a sheet is accepted; a plate nothing names is not shipped either.

# Focus plate handoff for the art lane: kinds group C (wave W4c)

Written 9 November 2026 by the kinds-C focus worker. The thirteen shared trees of [kinds_c.md](../../specs/05_focus_trees/shared/kinds_c.md) hold 546 focuses. No art was generated here and no sprite or catalogue key was added; the format is the one of group A ([kinds_a_focus_icons.md](kinds_a_focus_icons.md)).

## What the art lane gets

- **Sprite names.** A focus of tree `<tree id>` with key `<key>` has the plate key `<tree id>__<key>` (`tools/content/modules/focus_art.mjs`, `focusIconKey`) and the sprite `GFX_focus_zin_<tree id>__<key>`, file `gfx/interface/goals/zin/focus/<tree id>__<key>.dds`, 100 by 88. The names are stable: the focus keys and tree ids will not change without a note to this folder.
- **Fallback.** Until a sheet is accepted every focus keeps the catalogue icon its tree names (keys of `tools/content/data/presentation-cells.json`, `icons`, all accepted art), so the build is whole today. The catalogue icons are reused many times across the thirteen trees; none of the secret-hint keys (`necklace_deep`, `throne_ashen`, `mask_veiled`, `crown_witnesses`, `zol_sigil`) is used.
- **Subjects.** One file per tree, `kinds_c_focus_icons/<tree id>.json`, in the format of `tools/content/data/focus_art_subjects.json` plus a `tree` field: `{ "tree", "subjects": [ { "key", "focus", "subject" } ] }`, one entry per focus in file order, no subject repeated within a tree (the test `focus_kinds_c.test.mjs` checks the order, the keys and the repeats). Each subject is one painted object on a dark enamel ground, with no figure of a forbidden person and no lettering.
- **Palettes.** A tree keeps one family of colours for its kind (the region and nature of the people, as K94 describes it), and the four route families of a tree should differ in lighting and material, as `hoi4-focus-trees` section 15 asks:

| Tree | Family of the kind | Four routes, in tree order |
| --- | --- | --- |
| `shared_selaar` | birch white, bracken red, snow grey | moot stone and candle; rut ember and frost; thaw green; crown bone and iron |
| `shared_ushkaal` | jungle green, silk white | brood amber and damp; road silver; venom dark green; web pale and wide |
| `shared_rundhrem` | copper, soot, lamp amber | tunnel timber; ore brass; sap dust; day-walk white and dusk orange |
| `shared_lumwen` | amber, teal and pale green glow | comb honey; spore blue-grey; lantern gold; swarm white-gold on night blue |
| `shared_tzurkan` | sandstone, bronze | wall stone; horn bronze; toll lamp; gate grey |
| `shared_esiroth` | ochre, dry grass | kin cord; speed dust; hire fire; grazing green |
| `shared_dunorar` | ember red, soot black | eye amber; iron white; commission brown; lava red |
| `shared_chorwyn` | vine green, wine | revel fire; raid dusk; pipe reed; grove oak |
| `shared_ulvkarn` | moon silver, slate | lodge timber; bite red; silver steel; cure herb green |
| `shared_rudthel` | black, candle, crimson | court gold on black; thrall grey; mask ivory; house vault dark |
| `shared_tzorrin` | grey stone, pale gauze | gaze pale; garden gravel; veil grey; hearth warm |
| `shared_kaar` | iron, sand | order gold on iron; hoard gold; waking cave; free word pale |
| `shared_shemaar` | gold, desert sand | seal gold; riddle slate; wing blue; door warm cedar |

## Trees and sheets

Twelve plates make a sheet (4 by 3); `node tools/content/modules/focus_art.mjs plan` rewrites `focus_art_cells.json` once the trees are in the build, and `jobs <tree> <jobs.json>` writes the generation jobs (hoi4_imagegen, gpt-6-luna, K74).

| Tree | Focuses (plates) | Sheets | Subjects |
| --- | ---: | ---: | --- |
| `shared_selaar` | 42 | 4 | `kinds_c_focus_icons/shared_selaar.json` |
| `shared_ushkaal` | 42 | 4 | `kinds_c_focus_icons/shared_ushkaal.json` |
| `shared_rundhrem` | 42 | 4 | `kinds_c_focus_icons/shared_rundhrem.json` |
| `shared_lumwen` | 42 | 4 | `kinds_c_focus_icons/shared_lumwen.json` |
| `shared_tzurkan` | 42 | 4 | `kinds_c_focus_icons/shared_tzurkan.json` |
| `shared_esiroth` | 42 | 4 | `kinds_c_focus_icons/shared_esiroth.json` |
| `shared_dunorar` | 42 | 4 | `kinds_c_focus_icons/shared_dunorar.json` |
| `shared_chorwyn` | 42 | 4 | `kinds_c_focus_icons/shared_chorwyn.json` |
| `shared_ulvkarn` | 42 | 4 | `kinds_c_focus_icons/shared_ulvkarn.json` |
| `shared_rudthel` | 42 | 4 | `kinds_c_focus_icons/shared_rudthel.json` |
| `shared_tzorrin` | 42 | 4 | `kinds_c_focus_icons/shared_tzorrin.json` |
| `shared_kaar` | 42 | 4 | `kinds_c_focus_icons/shared_kaar.json` |
| `shared_shemaar` | 42 | 4 | `kinds_c_focus_icons/shared_shemaar.json` |
| Total | 546 | 52 | |

42 plates fill three and a half sheets, so the fourth sheet of each tree carries six free cells that the art lane may leave empty or fill as it sees fit.

## Decisions and spirits

The decisions use the idea sprite of a catalogue key (`GFX_idea_zin_<key>`) as every other decision of the mod does; the nine spirits of each tree take the catalogue icon of the focus that adds them. Neither needs new art, and neither is listed in the subject files.

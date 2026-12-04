# Stage 2 integration note: the shared focus trees of the creature kinds, set C (wave W4c)

**Status:** Proposed. Written on 9 November 2026 for decision K94 (`docs/plans/owner_review_20261105/creature_realms.md`, section Kinds) and the content plan of 8 November (wave W4). The per-tree as-built spec is [kinds_c.md](../../specs/05_focus_trees/shared/kinds_c.md). Every focus, spirit, event, name and number is proposed lore and design, written as the old folk say it, and nothing in it is canon until the owner adopts it.

## 1. What this slice is

Thirteen trees for thirteen kinds: Selaar, Ushkaal, Rundhrem, Lumwen, Tzurkan, Esiroth, Dunorar, Chorwyn, Ulvkarn, Rudthel, Tzorrin, the Kaar and Shemaar (546 focuses, 117 spirits, 39 events, 53 decisions). The hosted kinds (Halgairi, Hiravorn, Thyliel, krors) have no tree. Groups A (Kuthar to Arcanists) and B (Gwyrrith to Hoolshiin) are written by sibling workers.

## 2. The call to add to `build.mjs`

```js
import { buildFocusKindsC } from './modules/focus_kinds_c.mjs';
// after buildDecisionsRegional and before the idea and decision art passes
const focusKindsC = await buildFocusKindsC(staged);
// and `focusKindsC` in the final console.log summary
```

The module takes no arguments. It reads the thirteen trees of `docs/design/focus_kinds_c/`, compiles them with `analyseTrees` and `compileTree` of the focus compiler against the roster and its additions, then writes the decisions of `tools/content/data/decisions_kinds_c/`. It throws one error that lists every problem (schema, references, text, icons, decisions) and writes nothing else. `tools/package.json` runs `content/focus_kinds_c.test.mjs` with the other focus tests.

## 3. Files

| File | Content |
| --- | --- |
| `docs/design/focus_kinds_c/shared_<kind>.json` | The trees: tier `shared`, `"countries": []`, `"kinds": ["<kind>"]`. Source of truth |
| `tools/content/data/decisions_kinds_c/<kind>.json` | One group per tree: a decision category and the decisions its flags open (ids `zin_kind_<kind>_<name>`), with the localisation of the cooldown tooltips |
| `tools/content/data/focus_registry_kinds_c.json` | The 53 decision ids and their cooldown flags, for the collision and reference checks of other trees |
| `tools/content/modules/focus_kinds_c.mjs` | The module |
| `tools/content/focus_kinds_c.test.mjs` | The tests |
| `docs/plans/owner_review_20261105/kinds_c_focus_icons/<tree id>.json`, `kinds_c_focus_icons.md` | The icon handoff for the art lane |
| `common/national_focus/zin_shared_<kind>.txt`, `common/ideas/zin_focus_shared_<kind>.txt`, `events/zin_shared_<kind>.txt`, `common/opinion_modifiers/zin_shared_<kind>.txt` and `common/ai_strategy/zin_shared_<kind>.txt` (where a tree has them), `common/scripted_effects/zin_shared_<kind>.txt` (the generated opinion helper), `localisation/english/zin_focus_shared_<kind>_l_english.yml` | Compiled by the module |
| `common/decisions/categories/zin_kinds_c.txt`, `common/decisions/zin_kinds_c.txt`, `localisation/english/zin_decisions_kinds_c_l_english.yml` | The decisions of the thirteen trees |
| `localisation/english/zin_focus_kinds_c_gates_l_english.yml` | The texts of the standing-gate tooltips the module wraps around every `check_variable` of a focus |

## 4. When a realm moves to `realms`

Nothing here changes: a tree names a kind, and the compiler serves every roster realm and addition whose people is the kind (commit 41b7e44c). Once every realm of a kind has moved, `git mv docs/design/focus_kinds_c/shared_<kind>.json docs/design/focus/`; the module then skips the file and the compiler's own build compiles it. Hardfich (Dunorar) and Tumo (Shemaar) joined their trees when W1 changed their people, without an edit.

## 5. Checks and evidence

- `node --test tools/content/focus_kinds_c.test.mjs`: counts, realms of each kind, the skeleton, spirit slots (three per tree), reachability of every value gate from the focuses alone, the flags the decisions read, banned words, creature names (K91), the icon handoff and the module's output (twice, byte for byte).
- `hoi4.focus_inspect` on every compiled tree: layout verdict `pass`, score 100, no diagnostic; rendered and looked at (four coloured route families, two ambitions, one convergence, two endings, no crossing, no overlap).
- `hoi4.script_validate` over every decision fragment and focus reward: all commands supported; native argument blocks are reported unresolved by the validator (prose documentation) and were read against `effects_documentation.md` instead.
- `tools/content/checks/text_scan.mjs` over the compiled output: no finding on any key of the lane.
- A full private build with this wiring (`build.mjs` copy, staged outside the repository and deleted) passes the asset checks (icon caps, prerequisite icons, per-tree icon caps), the text scan, the UI and engine-form checks.
- The audit by `hoi4-focus-tree-auditor` and what it changed are in the last section of [kinds_c.md](../../specs/05_focus_trees/shared/kinds_c.md); what is left is in [docs/plans/kinds_c/improvement_plan.md](../../plans/kinds_c/improvement_plan.md).

## 6. For the other lanes

- **Art (W2 to W3 art lanes):** the handoff note lists a plate subject for each focus; no sprite or catalogue key was added.
- **Politics and history (W5):** the AI plans of the behaviour codes write the `ai_strategy` part; the trees carry only per-focus weights (`at_war`, `is_subject`, flags). Rhumarae's tree reads `is_subject`; the endings name Orohaf, Lerendor, Coldor, Adel, Mina, Gunwyn, Noris, Cursed Lands, Erco, Drak, Miaed, Herez, R'en, Blackton, Konori, Girdon, Dondor, Gala, Hunhun and Magical Forest as the neighbours with whom a free ending improves relations (all are roster realms).
- **Interface:** the standing value of each kind is shown by focus tooltips, the decision category description and the spirit texts; there is no scripted GUI.
- **Decisions of the hosts (K92):** the hosted decisions of Esiroth, Dunorar, Ulvkarn, Rudthel and the Kaar (Hire the Steppe-Bands, Commission a Giant's Forge, Hunt the Cursed, Take the Pale Guest's Loan, Commission Clay Wardens and the rest) are the hosts' side and are not written here; the flags and variables of these trees are the hooks they may read (`zin_<kind>_<value>`).

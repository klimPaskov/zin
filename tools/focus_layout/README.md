# Focus layout tools

These scripts lay out ZIN's focus trees and write the positions into the tree data (`docs/design/focus/*.json`). The content builder then compiles the trees as usual. The record of the layout pass of 6 November 2026 is [docs/plans/owner_review_20261105/focus_layout.md](../../docs/plans/owner_review_20261105/focus_layout.md).

## Why they exist

The owner found the focus trees cramped and messy (owner review of 5 November 2026). The `hoi4.focus_rewrite` route of hoi4-agent-tools 4.8.0 fails on every ZIN tree with an internal schema error (`Unexpected ZodError ... path data`) in both `compact` and `engine` mode, and leaves a `.focus-plan.json` sidecar and a rewritten compiled file behind. The compiled files belong to the builder in any case, so the positions have to land in the source JSON. These scripts do that, scored by the same quality report that `hoi4.focus_inspect` returns: `layout.mjs` imports the report from the installed package (`HOI4_AGENT_TOOLS_DIST`, default the `runtime-v480` install).

## How the layout works

- Rows: a focus without a prerequisite keeps its authored row, because low-row heads are late branches by design (the war and crisis heads of the regional trees). The root of a module a tree copies keeps its authored row too (`trees.mjs`, `pinnedFocuses`). Every other focus keeps its authored row up to three rows under its nearest parent (`SLACK`).
- Columns: each focus hangs under its nearest parent; the children of a focus are packed left to right two columns apart (vanilla's spacing) and the parent is centred over them; the root subtrees are packed side by side. Mutually exclusive focuses sort together, so they sit side by side on one row.
- Search: from that start, local moves (tuck a root subtree into free space under the others, hang a focus under another of its parents, move a focus down a row, swap two siblings) are kept when they improve the score. The score compares, in order: plaque overlaps and other hard defects, pinned focuses off their row, the verdict, exclusive pairs not side by side, the number of metrics at revise and at review, connector crossings, stems through plaques, fan-outs off their parent, width plus depth, merged connector bars and sideways jogs.

## Commands

From the repository root, with the compiled trees of the build to lay out in `common/national_focus`:

```bash
node tools/focus_layout/run.mjs common/national_focus <candidate dir> 3000 4
```

```bash
node tools/focus_layout/apply.mjs common/national_focus <candidate dir>[,<candidate dir>...]
```

```bash
node tools/focus_layout/sync.mjs
```

`run.mjs` takes optional `zin_<tree id>` arguments to run only those trees; `SLACK=1` or `SLACK=2` gives other candidates. `apply.mjs` picks the best candidate of each tree across the listed folders, applies any hand corrections a candidate lists under `"moves"`, and writes `x` and `y` of the tree's own focuses and `root_at` and `positions` of each copied module. `sync.mjs` writes the positions into the spec tables of `docs/specs/05_focus_trees/` and the grid constants of the focus tests; `--check` only reports. Build and apply the content afterwards, then run `hoi4.focus_inspect` on every tree.

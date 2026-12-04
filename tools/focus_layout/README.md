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

## Reworked trees: the block layout

A reworked major's design file (`docs/design/focus/<realm>.json`) is laid out by hand-made blocks, not by the search (the owner rejected an inspector-passed search layout as random and full of long lines, answer 407). `blocks.mjs` gives every route one compact block under its own parent, centres each parent over its direct children, sets siblings on one row two columns apart, centres a join between the branches it joins and keeps every stem clear of other plaques; rows come from the prerequisites. The choices that make it look designed sit in a recipe beside the realm's build notes: the order of each parent's blocks, the chapters side by side or stacked, a shelf of chapters spread evenly under the main tree, a focus set lower to split a long line, and the extra chapters put into free space. Fix the route logic first (a cross-route line becomes an `available` condition, an exclusion or a decision), then lay out, render at full size and look. A pending focus may stand in an `available` condition only as a member of an `or`: `dropPending` prunes it there as it does from a prerequisite group (an `or` left with one member becomes that member), but a bare condition on a pending focus would never be met. A join is placed between its live members (a pending member holds no place in today's form), and a parent's first live member is its primary parent. Pending children go at the ends of their parents' rows, so today's form has no holes. A recipe `kids` list that names every child of a parent, joins included, fixes the whole order of that row. Keep bars short (the lead's rule): a solid bar at most about 8 columns, a dotted join only between neighbours. A chapter opened by another chapter's focus is a root that asks for it in `available` and stands on the top row, or in one packed band row (`shelves` with `pack: true`), never at an odd height; exclusive heads stand side by side under their parent (`tight`), and with `joinsCentred` each join goes centred between its live members after the parent's direct blocks. The focus renderer draws the exclusive marks but not the exclusive line; a review render adds the line in the render stage only, between each pair's marks. Keep the logic while shortening: a join whose ways stand far apart hangs under the focus every way to it passes through and asks for its ways in `available` (tier B's method); a second AND group whose line runs wide becomes an `available` condition; a focus with no such common step becomes a root seated beside its opener with the recipe's `under` hint (no line drawn); an exclusive pair opened by one condition stands side by side in a band as one entry `a+b`. The run prints the widest solid and dotted bars; report them with the numbers.

```bash
node tools/focus_layout/blocks.mjs docs/design/focus/<realm>.json docs/plans/<realm>_rework/layout.json --write
```

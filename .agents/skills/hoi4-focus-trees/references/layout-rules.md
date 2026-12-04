# Focus tree layout rules

This reference belongs to the `hoi4-focus-trees` skill and holds complete sections moved out of `SKILL.md` to keep it within the single-read ceiling. Every rule here is as binding as the rules in `SKILL.md`.

## 12. Layout rules

The tree must be readable in game. Layout quality is a completion requirement.

The layout must be compact, symmetrical, and honest about the route structure. Comparable sibling branches should mirror each other around their parent or use evenly balanced spacing. Route families should remain centered around the opening group or main trunk. Symmetry means balanced geometry and matching visual rhythm. It does not require identical focus counts, decorative filler, or empty nodes.

A focus tree must not fake non-linearity. A mechanically linear sequence should use a clean direct sequence. Do not offset focuses horizontally and reconnect them with long or awkward lines to make one chain appear branched. Visual splits, merges, and side lanes must represent real choices, route locks, convergence points, or mechanical interactions.

Every prerequisite connection must use the shortest clean practical path. Position the parent and child close enough that the connector remains direct and easy to follow. Before accepting a long line, a detour, a crossing, or a line through unrelated branch space, move the focuses or simplify the visible prerequisite structure. A distant connector is acceptable only when it represents a real convergence that cannot be placed closer without damaging the rest of the tree.

Do not build unnecessary ladders, staircase shapes, repeated zigzags, or decorative offsets. A complex-looking layout does not create depth. Route depth must come from real choices, mechanics, consequences, and branch interaction.

Focus boxes must never overlap. Connector lines must not overlap each other, intersect each other, pass through a focus box, or cross an unrelated branch. Hidden focuses and continuous focuses must also be included in the overlap review.

Use the MCP focus tools to find layout deformities before rewriting. `hoi4.focus_inspect` and `hoi4.focus_render` report overlapping focus boxes, excessive gaps, cramped spacing, connector crossings, path lines that run through focuses or stretch too far, dangling connectors, bad prerequisite presentation, unbalanced branches, off-center layouts, and related diagnostics. Review the artifacts, then call `hoi4.focus_rewrite` with `layoutMode: "compact"` for cleanup or a complete route plan for creation. Review the rewritten artifacts and source diff. MCP supplies shared parsing, layout, rendering, and writes. This skill owns design, prerequisites, localisation, AI, icons, balance, and completion.

Reward-only changes that deliberately preserve layout use inspect, render, and comparison evidence; they do not need an automatic layout rewrite. An invalid or empty identity-preserving rewrite request is a precise schema failure, not authority to invoke compact or automatic layout outside the requested scope. Inspect the actual schema and correct the request only within accepted scope. If the required identity-preserving operation is unavailable, report that blocker and stop writes. Capture an immutable before snapshot, preserve accepted non-layout edits, and roll back only proven tool-generated drift through normal `apply_patch`, recording rejected and restored evidence. Compare focus IDs, count, coordinates, and prerequisites, and distinguish `HEAD` from the dirty index before accepting the result.

Repeat inspect, render, rewrite, and render until the first-glance branch review passes. One clean render is not completion evidence.

- `relative_position_id` must name a focus defined earlier, and a loop logs "Circular reference detected for relative position." [vanilla-confirmed 1.19.4.1]
- `initial_show_position` is set at tree level in 29 of 67 vanilla focus trees. [vanilla-confirmed 1.19.4.1]
- 1.19.4.1 adds a mini-map panel to the tree view: `mini_map` in `interface/nationalfocusview.gui`, in the lower right, toggled with `ctrl+m`, sized by `NInterface.FOCUS_MINIMAP_SCALE` and `FOCUS_MINIMAP_MIN_SIZE`. It belongs to the window, not to the tree canvas. [vanilla-confirmed 1.19.4.1]

### Placing focuses step by step

Lay out a tree by these steps, in order, and check each step before going on. The steps are mechanical on purpose: follow them as written, and stop to ask the owner only where a step says so.

1. **Read lines the way the game draws them.** A parent's horizontal bar runs just below the parent's row, and the line drops down the child's own column. Check every connector by that routing. A renderer's schematic or an inspector note that traces a line another way is not the game's picture: when they disagree, trust a capture of the game.
2. **Expand copies first.** When a tree takes blocks from a shared template (copy entries, scripted inserts, `relative_position_id` chains), expand them into real coordinates before checking anything. A check that reads the tree without the copied focuses reports a clean tree that is not clean.
3. **Cut the tree into blocks.** A block is one root and everything that hangs only from it. Keep each block compact under its root. Put every ungated opening block on the top row, side by side.
4. **Space the plaques.** A plaque is about 1.6 columns wide. Keep plaques on one row at least two columns apart. No line runs through a plaque or within one column of one. A fan stands centred under its parent, at most one column off.
5. **Keep lines short.** No vertical runs longer than three rows, and no bar wider than eight columns. When one does, move the block, not the line. Two parents' bars on the same level must not overlap or end one column apart. No focus stands straight under a focus that is not its parent, because the line would look like it belongs to it.
6. **Comb a root with many children.** When one root has about eight or more children, put the short works on row 1 and the deep or wide works on row 3, each in a lane at least three columns wide between neighbours that end by row 3. Each row-3 work is then reached by a three-row drop with clear columns on both sides, and its fan opens under neighbours that have ended. A row-3 work must not stand beside a row-1 block that still joins on rows 3 to 4, because their bars would end one column apart.
7. **Give a focus with parents in several blocks a lane of its own.** Place it in its own column and put each parent's bar on a level of its own: parents beside the lane end early, and a far parent's dotted bar passes under a block that has ended.
8. **Place conditional blocks.** A parentless block that waits on a condition (`available` or `allow_branch` on its root) stands exactly one empty row under the deepest focus above it, measured in its own columns plus one on either side. Centre it under the whole tree when it concerns the whole country, or under the block it belongs to by its matter. Never park it at an edge with the width beside it empty, and never hang it two or more empty rows low.
9. **Let capstones break the three-row rule.** A capstone that joins several routes may be reached by long dotted drops, as long as each runs in a clear column and passes no plaque. Do not widen the tree to shorten them. If the capstone leaves a large empty quarter, try once to move a late or conditional block into it; if that does not fit cleanly, leave the quarter empty.
10. **Respect the width cap.** Agree a maximum width with the owner (for example a fixed number of columns for shared trees). A tree may grow up to the cap when that leaves it clean. A tree that would need more goes to the owner on paper, with its old and new size, before anything is drawn. Never cram a tree under the cap at the cost of lines near plaques.
11. **Read the inspector, then look.** Run `hoi4.focus_inspect` and `hoi4.focus_render` after every changed tree, and read each point that is not "ok". Connector crossings are always real, because a checker that only measures distances cannot see two lines crossing. One exception reads as one bar in game: where two parents on one row both lead to the same children (a two-by-two mesh of exclusive or OR choices), the inspector counts every pair of their links as a crossing. Check each counted crossing by the game's routing: a bar crossing another link's stub or drop is real, unless the bar's own parent also drops into that column. Before keeping a move that clears one crossing, re-run the inspector, since it can create another one elsewhere. The inspector's compact rewrite answers "nothing to improve" on a pass verdict and does not count lines one column from a plaque, so clear those by hand. A row-centre point means a row's fans drift; fix it unless a lifted block causes it on purpose. A fill or empty-area verdict alone does not fail a tree whose depth its prerequisites force. Then look at the picture at normal zoom.
12. **Update what pins the old layout, in the same change.** Tests or specs that hold exact grid sizes, copy roots, rows of late blocks, or position tables move with the tree, and the commit says which. Send a batch of trees as one contact sheet, with each tree's old and new size.

Required layout checks:

- every supported major branch family is recognizable at normal zoom, with a visible root, meaningful fork, and payoff or convergence
- every focus has accurate search-filter tags and every spatially separate major branch family has a correct Focus Navigation shortcut
- any focus inlay window has a reserved footprint, correct visibility, readable state, and no obstruction of tree controls
- prerequisite parents are above children
- no duplicate coordinates
- no focus boxes overlap, including hidden and continuous focuses
- no connector lines overlap or intersect
- no connector runs through a focus box or an unrelated branch
- every prerequisite uses the shortest clean practical connector path
- read by the game's routing (bar below the parent, drop down the child's column): no line through or within one column of a plaque, plaques at least two columns apart on a row, no vertical over three rows except capstone joins, no bar over eight columns, no two bars on one level overlapping or ending one column apart
- every ungated opening block stands on the top row, and every conditional parentless block stands one empty row under the deepest focus above it
- the tree stays within the agreed width cap, or its width went to the owner on paper first
- no long connector remains when repositioning the parent, child, or branch can shorten it
- no unnecessary crossing lines
- no unnecessary ladder, staircase, zigzag, or decorative detour pattern
- no mechanically linear chain is offset to fake a non-linear branch
- comparable sibling branches use mirrored or evenly balanced horizontal spacing
- branch rows use a consistent vertical rhythm
- horizontal and vertical gaps are balanced and readable
- visible connectors agree with the scripted prerequisite structure
- route families remain balanced, symmetrical, and centered
- mutually exclusive branches are spaced comfortably and presented as a clear split
- branches are visually distinct without relying on awkward geometry
- continuous focuses are placed somewhere convenient without distorting the main tree
- hidden branches do not clutter ordinary routes
- large branches are not stacked in one vertical column
- the tree does not look like one long checklist
- branch endings are visually and mechanically clear
- side branches feed back into the main route, a mechanic, a decision family, or a real capstone
- the layout does not create random dangling focus chains with weak terminal rewards

If an `available = { has_completed_focus = ... }` condition gates a focus, decide whether it should also be a visible prerequisite. Do not add a visible prerequisite if it creates a crossing line, long detour, or asymmetric distortion. Move the branch, shorten the connection, or redesign the gate.

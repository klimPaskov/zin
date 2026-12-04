# Major realms rework: resume packet

## Next command (owner answer 410: connect the four trees, one per step)

```
node C:/Users/klimp/AppData/Local/Temp/claude/s/695347421159/scratchpad/opt.mjs aenor 12   # if the scratchpad is gone: reorder the kids of the bars blocks.mjs lists under 'longest bare run'
```

The lead's rule since 4 Dec 23:00: on any bar the bare run between neighbouring children, or between the parent's drop and its nearest child, stays at about 12 columns or less (`blocks.mjs` prints 'longest bare run'). Queue: Aenor (the Gold Way and the Rolls of Debt, 14 each). Noris passed after its one fix (b252d562f); Mirolon fixed (458e01a9a); Coldor fixed. A wide child block at a bar's end leaves half its width bare: lift its biggest sub-block to hang from the parent beside it, its opener kept in `available`, or seat a narrow block in the gap.

```
node tools/focus_layout/roots.mjs docs/design/focus/aenor.json   # Aenor's lower bands: 19 root blocks left (ba57f7764)
```

All four trees have been through the answer-410 pass: Noris e39811d6a, Mirolon c789df0eb, Coldor 596c3469d, Aenor ba57f7764 (top row only). What remains is Aenor's lower bands: hang its event-opened chapters and the Fifth Age's five from the trunks their stories belong to, once the lead or the owner says which. The method:
- `roots.mjs` lists each root block, its size, its columns and the focus that opens it.
- Group the route heads by story under 3 to 5 trunks with `node tools/focus_layout/connect.mjs docs/design/focus/<realm>.json child=parent ...`. It sets the line and drops the parent from `available`; other conditions stay. A trunk whose kids would make a bar much over about 20 columns keeps its opener in `available` and stands as its own root.
- Put the trunk roots in the recipe's `roots`, the band roots in `shelves`, and the kid orders in `kids`, with pending rows at the row ends.
- Lay out with `node tools/focus_layout/blocks.mjs docs/design/focus/<realm>.json docs/plans/<realm>_rework/layout.json --write`.
- Check with `node tools/focus_layout/offs.mjs docs/design/focus/<realm>.json`: the worst parent offset must be at most 1.5.
- Sync with `node tools/focus_layout/sync.mjs`, then restore `docs/specs/05_focus_trees/regional/` from HEAD.
- Run the realm's tests (`tools/content/<realm>_rework.test.mjs` and the `focus_major_*` test that names it), then commit with `git -c core.autocrlf=false commit --only`.
- Update `STATE-FOR-OWNER.md` (beside this file). Do not push.


The focus lane reworks the ten major realms whose trees are not yet reworked, one at a time and at full depth (owner answer 401), with Aenor, Coldor and Mirolon as the standard. A major holds 180 to 250 focuses in the Fourth Age alone (at least 200 asked), and the Fifth Age is an in-tree band behind `allow_branch`.

Order: Noris, Worshipdom, Volgan, Gunwyn, Goldoroth, Lerendor, Stabilo, Zol, Gala, Magical Forest.

## Per-realm deliverables

Route plan, decisions and missions in the builder, period-voice localisation, AI weights through the probability auditor (audit, patch, compare), icon and event-picture needs to the assets lead (Aenor's cut-out style only), full-size render checks with the inspector's verdict at *pass* on both the full design and today's form (the lead's rule, D-144), the render's plaques showing their names (scratch font stand-ins), a focus-tree auditor pass, a commit, and the hash handed to the build lane. Before the commit the later build steps are dry-run on a scratch copy (decision conditions, tooltips, flag setters, focus refs, event guards and options, retired names, engine forms, news reach, banned words and year-like numbers).

## State

| Realm | State | Commit | Notes |
| --- | --- | --- | --- |
| Noris | built, audited, block layout redone to the sideways rule (widest bar 10 columns), compiles alone, waiting on the lead's look | d9a101ac8, layout 2fa0f35d3, band 489a35de8, compile 193a47210, short bars cf9c4b63c and 3d9266616 | `docs/plans/noris_rework/build_notes.md` (route stories, cut lines, numbers); asset needs sent to the assets lead on 4 Dec; the build lane applies it |
| Worshipdom | not started | | plan in `docs/plans/worshipdom_rework/plan.md` |
| Volgan | not started | | |
| Gunwyn | not started | | |
| Goldoroth | not started | | |
| Lerendor | not started | | |
| Stabilo | not started | | |
| Zol | not started | | |
| Gala | not started | | |
| Magical Forest | not started | | |

The trees reworked before answer 407 are laid out again to its standard (the lead's ask 3 of answer 408): Mirolon 1ff4d69e4, Coldor 6664ff117, Aenor and the join rule 489a35de8 (numbers in each realm's build notes; renders in the shared notes folder). Lerendor is not reworked, so it waits for its own turn. The sideways rule is applied to all four (4 Dec): Noris 3d9266616, Mirolon 123491301, Coldor f0889f222, Aenor 0f2cb909d; renders in the notes folder under `major_renders_r2`. Noris and Mirolon pass the lead's eye check. The staircase fix (every parent within about 1.5 columns of its own children, each block's body under its root): Aenor 64e19789e, Coldor b7c17bb3e, renders under `major_renders_r4`, waiting on the lead's look. Worshipdom waits for the owner's word (answer 409).

## How the lane works

- The design file `docs/design/focus/<realm>.json` is the source of truth once assembled; the realm's rework module (`tools/content/modules/<realm>_rework.mjs` and `lib/<realm>_rework_*.mjs`) stages mechanics, decisions and events, with tuning in `tools/content/data/<realm>_rework.json`.
- The session's MCP server sees only the real mod folder, so the lane builds a scratch mod root from the applied build with the realm's new files laid over it and calls the HOI4 tools through its own stdio client on that root.
- Layout (answer 407: the owner rejected an inspector-passed search layout as random and full of long lines): fix the route logic first, with a short story per route and every cross-route line turned into an `available` condition, an exclusion or a decision; then lay the tree out in blocks with `tools/focus_layout/blocks.mjs` and a recipe `docs/plans/<realm>_rework/layout.json`; look at the render at full size and zoomed out, and report the lead's numbers (longest line, share directly under the parent, balance) beside Germany, the Soviet Union and Aenor. Wide and shallow is right: vanilla's best trees are.
- The sideways rule (the lead's, 4 Dec): solid bars at most about 8 columns, dotted joins only between neighbours; a chapter opened by another chapter's focus is a root on the top row that asks for it in `available`, or stands in one packed, centred band row; exclusive heads stand side by side under their parent; no single-focus chapters, and every plaque has a badge (the catalog's until the new one lands). `blocks.mjs` prints the widest solid and dotted bars of today's form; report them with the numbers. Logic-keeping moves: a far join hangs under the focus every way to it passes through and asks for its ways in `available`; a wide second AND group goes to `available`; a focus with no common step is a root seated by `under`; an exclusive pair opened by one condition is one band entry `a+b`. `tight` moves the heads only, so it jogs their chains: use it where the heads' subtrees are single chains.
- The focus renderer draws exclusive marks but not the line; review renders add it in the render stage only and say so in the caption, beside "icons pending" and "the backdrop is being redrawn (answer 408)".
- A realm's module names go into a registry slice `tools/content/data/focus_registry_<realm>_rework.json` so the focus compiler takes the tree alone (`new Staged()`); every condition the tree reads needs a sentence in `data/focus_conditions.json`.
- Band gates read the story endings and `date > 1760.3.1`, never `zin_pp_fifth_age` (nothing sets it).
- Shared data files (`achievements.json`, `focus_conditions.json`, `decision_conditions.json`, `institutions_craft.json`) carry other lanes' hunks; commit only the realm's hunks and keep each file's line endings.
- The lead shows each tree to the owner: send the lead the full render and two close-ups (in the shared notes folder) once the verdict passes, labelled "icons pending" until the assets lane draws the set.

## Next

Worshipdom: read `docs/plans/worshipdom_rework/plan.md`, write the restructure addendum to the 200-focus Fourth Age standard, then build as Noris was built.

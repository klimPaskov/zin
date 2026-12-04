# Brief for planning a major realm's focus-tree rework (27 November 2026)

This is the brief for a planning lane: one major per lane, plans only. The lead approves each plan against the owner's answers (answer 286), and the focus lane then builds it; the owner reviews the results. Aenor's plan (`docs/plans/aenor_rework/plan.md`) is the pattern; read it before you start.

## Why

The owner's questions round of 27 November (rows 273 to 287 of `docs/specs/owner_answers_20261121.md`; read all of them) found the focus trees mostly filler. Political power, flags, ideas, stability, buildings, research bonuses and experience make up most rewards. Across 6552 focuses there are 173 claims, 9 cores and 51 war goals, and almost no subjects, annexations, formables or identity changes. His rules:

- **Every focus does something real.** It changes the map, changes diplomacy, unlocks a decision, mission or mechanic, changes identity or government, or opens a story event chain. Plain numbers are only a side bonus on a focus that already does something real. `node tools/content/checks/focus_substance.mjs --tree zin_<id>` shows today's tree by route; the build enforces the rule on every reworked tree.
- **Size is never a goal.** Every focus and branch must be justified by content and lore, and fewer, richer focuses beat filler.
- **Realms expand in many creative ways:** claims and cores, unions and subjects, settling wild land, each people's own ways, and more.
- **Not every conflict is a war.** Use border wars, crises, succession struggles, raids, covert operations, occupation and resistance. Use every HOI4 feature that fits, and give the realm mechanics of its own.
- **The game runs to 1800.** A designed Fifth Age runs from 1760 to 1800. Lanes propose its story, marked proposed, and the owner approves. No realm sits idle.
- **Every people gets a shared system** on top of the realm trees. The peoples' systems lane (`local_04af527d-cc73-46ee-9a98-5d4fc26bf8fe`) owns those systems. Hook into its specs; do not design them.

## Read first

1. `CLAUDE.md`. Then the skills `hoi4-feature-planning` (sections 3 to 3.15, 5, 7, 11; references `focus-tree-path-design.md`, `country-packages-and-formables.md`), `hoi4-focus-trees` (sections 3 to 7.2, 8 with the reward-substance rule, 10, 11, 14; references `rewards-and-ideas.md`, `route-design.md`, `layout-rules.md`) and `hoi4-decisions-missions`.
2. The lore canon in `docs/lore/vault/`. Read the Canon Policy first, then every file that names the realm, its rulers, its people and its neighbours. Mark everything new as "proposed". The hidden figure is named Einar.
3. The current tree: `docs/design/focus/<id>.json`, `docs/specs/05_focus_trees/major/<id>.md` and `docs/plans/focus_layout/<id>_k189.md`.
4. The realm's mechanics in `docs/specs/04_mechanics/`, the helpers in `common/scripted_effects/` and the decisions in `common/decisions/` that name the realm.
5. The world: `docs/world/roster/roster_v2.json` (tag, subjects, allies, neighbours), `docs/world/regions/`, and `docs/specs/INTEGRATION_DECISIONS.md`. Grep the owner answers for the realm, its people and its neighbours.
6. Installed-game documentation (`documentation/` and the `_documentation` files under `common/`) for every engine feature you rely on: balance of power, special projects, MIOs, operations, raids, scripted GUIs, dynamic modifiers. Use vanilla precedents for structure, and cite the one you mirror.

## What the plan must contain

- **The premise:** the realm's problem in 1748, its first real choices, and its route families. For every route: its lore premise, its exclusive choices, and its payoff on the map, in identity or in government.
- **Expansion in several different ways,** each rooted in real neighbours and named places. Name realms and regions, never state ids, since the map import renumbers states. Cover claims, cores, war goals, subjects and unions, settlement, reclaimed land, and at least one formable or identity change with its decision and conditions.
- **Conflict beyond war:** border wars, crises, raids, operations, occupation and resistance, wherever the lore fits.
- **HOI4 features per route.** For each route, name the features it uses (decisions, missions, scripted GUI, dynamic modifiers, balance of power, special projects, MIOs, operations, raids, border wars, occupation, characters and advisors, factions, subjects, cosmetic tags). Give the realm at least one mechanic that is its own.
- **Decisions and missions in full:** name, category, cost, conditions, effect, what unlocks it, and AI use. They are built in the same change as the tree.
- **The Fifth Age continuation (1760 to 1800), marked proposed:** what happens to the realm after each Fourth Age outcome, and the branch or follow-on tree that carries it to 1800 with real rewards.
- **The people system hooks** the tree needs.
- **AI:** route weights by campaign state, in words with the factors to read. A later probability audit sets the numbers.
- **A focus-by-focus table:** key (keep existing keys where a focus survives), name, prerequisites and exclusions, days, the real reward first and any side bonus second, and the substance category (map, diplomacy, identity, event, unlock, mechanic). Every row has a real reward. Say why the tree has the size it has.
- **A per-route count table:** focuses, strict-substantive share, claims, cores, war goals, subjects, identity changes and unlocked decisions per route. Most focuses must be substantive by the strict reading. A meter counts only when it drives real play, so say how each meter does.
- **Layout intent:** the blocks and their rough columns, within the realm's width rule, so the builder can lay it out by the K189 method.
- **Cut, merged, kept:** which existing focuses go, which merge and which stay, and why.
- **Open questions for the owner,** only where the canon leaves the choice open, each with a recommended answer. Keep them few.
- **Achievement hooks** (owner answer 287): which of the tree's real deeds should become achievements once the achievements are redesigned after the rework. For each, give a name idea, the deed, the condition it would read and a rough difficulty. Every one needs an act of the player's own.
- **Asset needs:** focus icons, decision icons and event pictures, listed only. Focus badges are paused until the reworked trees exist (answer 287).

## Format and hand-over

- Write `docs/plans/<id>_rework/plan.md`. Plain, direct English with short sentences; never hard-wrap a sentence. No implementation plumbing and no generic safeguards.
- Commit only that file, through `hoi4-shared-git-commit` with `git -c core.autocrlf=false`.
- Send the lead (`local_53707d90-8eb6-4aac-b5e6-f2e34a50ecb8`) the path and a short summary: routes, per-route counts, the unique mechanic, the Fifth Age outline and the open questions.
- Do not edit the tree, its spec, decisions or any gameplay file. The focus lane builds after the lead has seen the plan.

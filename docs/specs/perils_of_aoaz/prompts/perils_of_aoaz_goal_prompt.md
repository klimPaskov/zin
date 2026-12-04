Implement the perils of Aoaz and magic by land in ZIN exactly as specified in `docs/specs/perils_of_aoaz/`. Keep iterating until the goal is accomplished to its fullest extent, and do not claim completion until the implemented files satisfy the spec.

Read first: `CLAUDE.md`, `docs/specs/perils_of_aoaz/decisions.md` (the owner's answers D-01 to D-08), the eight spec parts, and the prompts in `docs/specs/perils_of_aoaz/prompts/`: coding, decision and mission, asset, text and audio research, achievement.

Skills: hoi4-events, hoi4-decisions-missions, hoi4-scripted-gui, hoi4-ideas-modifiers, hoi4-characters-leaders, hoi4-units-divisions, hoi4-map-states, hoi4-diplomacy-war, hoi4-mtth, hoi4-feature-assets, hoi4-imagegen, hoi4-character-art-direction, hoi4-text-audio-research, hoi4-super-events, hoi4-subagents, hoi4-shared-git-commit.

Non-negotiables:
1. No world-wide pulse (D-06). Only touched realms tick, each on its own self-scheduling chain over its own peril states. No new every-country on_monthly, on_weekly or on_daily, no every_state or random_state. A builder test fails if one appears.
2. Magic by land: every state has a channelling value, band and grain. Aenor and the realms of men west of the Wall are Thin and the Magical Lands strong. The Wall bars magic-born perils except at the three passes. Means lift a realm one band at most. Every effect of part 2 exists.
3. Sixty named minibosses, four to six per region, with map lairs, targeted decisions, the hunt mission, raids, arrivals at court, wakings as unique divisions under their own commander within the shared tag budget, four kinds of relic, slayers' traits and the land healed. Unique ones stay dead. Common kinds rise again only through common lairs.
4. The red necromancers (part 5) are built first with the minimal core of its section 8, and every later part extends that core.
5. Common creatures share one decision set with the Peoples of the Realm's hosted beings.
6. Seven outbreaks, five dark plagues, seven scourges with guilt, faith readings and four answers, and four kinds of curse with start curses and every way of lifting, spreading only by neighbours, roads, ports, armies, refugees and named sources.
7. Canon: the vault's Canon Policy, K103 to K107, the owner's cards (cards 54 and 55 are the Beasts of Umbravel), the six rules of magic, the knowledge layers. No real-world creature names and no comedy.
8. Every decision costs more than political power, dynamically and through script constants. Effects are strong, never micro modifiers.
9. Every AI weight goes through hoi4_ai_probability_auditor with scenarios P1 to P12 (baseline, sweep, compare on immutable before-and-after copies).
10. MCP evidence for event, probability, GUI and map surfaces before and after edits. A missing route is a recorded blocker. Every [unverified] item is confirmed, or the spec's fallback is used and reported.

Make every asset through the hoi4_imagegen MCP on gpt-6-luna with provenance, portraits through hoi4_portrait_creator, the achievement icons and the Perils ledger art. Research quotes, titles, registers and any audio through the text and audio workflow before writing them, because unresearched text is a blocker. Document the mechanic, its icons and every new dynamic effect. Verify only in the isolated Linux run under the shared WSL lock.

Near completion, spawn hoi4_improvement_loop_planner with a self-contained brief and resolve its addendum or record its closure. Finish with a concrete completion report: files, systems, balance and probability evidence, Linux results, assets made and pending, docs, and every simplification, omission and blocker, or a plain statement that there are none.

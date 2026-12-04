# Coding prompt: the perils of Aoaz and magic by land

You are implementing the feature specified in `docs/specs/perils_of_aoaz/`: the eight spec parts, `decisions.md` (the owner's fixed answers) and the prompts beside this one. Read `CLAUDE.md` first and follow it. Everything in the spec that is not established canon is proposed design accepted for implementation by the lead, and stays marked proposed in docs and data. Player-facing text is written by you from the spec's directions. The spec gives no final copy.

## What to build

1. **The perils core** (part 1): the lair, affliction and curse records on states. The touched realm, its array and its self-scheduling chain. The hand-over on `on_state_control_changed` and `on_annex`. The sources of section 4 as hooks other modules call. All tuning in `common/script_constants/zin_perils.txt`. Build it through the ZIN content builder (a new module under `tools/content/modules/` with data under `tools/content/data/`) and apply it through the shared atomic rewrite engine. Track the content in `.zin-content.json`.
2. **Magic by land** (part 2): the channelling value, bands and grains of every state written by the builder from the map (distance from the Wall computed from adjacency), the prepared and wounded places, the realm channelling with means and its cap, and every effect: magic battalions, scholars and spell backlash by circle state, wizard advisors, technologies, minibosses, curses and cures, and the Wall's barrier rules at the three passes. Extend `world_magic.mjs` and the institutions' spells rather than duplicating them.
3. **Minibosses** (parts 3 and 4): the miniboss table of sixty, seeded lairs, the targeted decisions, the hunt mission with its visible factors and outcome event, roaming raids, arrivals at court, wakings through the Peoples of the Realm breakaway route with the shared tag budget, recruited minibosses with characters and unique divisions, relics of four kinds, slayers' traits, the land healed, and respawn only through common lairs, fallen-mortal causes and spirit anchors.
4. **The red necromancers** (part 5), which their session builds first with the minimal core of part 5, section 8. If that build exists when you start, extend it.
5. **Common creatures** (part 6), sharing one decision set with the Peoples of the Realm's hosted beings, and the new swamp beast kind once the owner names it.
6. **Plagues and curses** (part 7): afflictions with severity, tiers, deaths, peoples' rates and every spread route. The seven outbreaks, the five dark plagues, the seven scourges with guilt and faith readings and their four answers, the four kinds of curse with the start curses and every cause and way of lifting.
7. **AI, interface, presentation, Chronicle, loading screens, achievements** (part 8).

## How

- Use `hoi4-events` for every event and the namespace registration, `hoi4-decisions-missions` (see `perils_of_aoaz_decision_mission_prompt.md`), `hoi4-scripted-gui` for the Perils ledger, `hoi4-ideas-modifiers` for spirits and dynamic modifiers, `hoi4-characters-leaders` for minibosses as characters and traits, `hoi4-units-divisions` for unique divisions, `hoi4-map-states` for state data, `hoi4-diplomacy-war` for the breakaways, `hoi4-mtth` and `hoi4_ai_probability_auditor` for every weight (scenarios P1 to P12 of part 8), and `hoi4-super-events` for the two super-events (D-16).
- MCP evidence is mandatory where the server supports the surface: event inspect and render before and after, probability inspect, sweep and compare with immutable before-and-after copies, GUI inspect and render after every tranche with a matched final comparison, map inspect before state data changes. Record any unavailable route as a blocker.
- Confirm every `[unverified]` item of the spec before relying on it: the per-sub-unit modifier family for ZIN's sub-units, a research-speed modifier for one technology category, native raids against one's own states, assigning a named commander to a spawned division, state-type scripted map modes. Use the spec's stated fallback where one is unavailable, and report it.
- D-06 is absolute: no new every-country `on_monthly`, `on_weekly` or `on_daily`, no `every_state` or `random_state`, no step that iterates every state. A builder test must fail if one appears.
- Keep the six rules of magic: nothing here is potent magic. Nothing explains the Fading or feeding Zol. Zol's beings end only by potent magic.
- Respect the knowledge layers: never name Afrit or explain the Deliverer's healing before `zin_afrit_revealed`.
- Localisation in UTF-8 with BOM, keys without `:0`, written as if the feature always existed, from the spec's tone directions (part 1 section 8, part 3 section 8, part 6 section 5) and the research of `perils_of_aoaz_text_audio_research_prompt.md`. Unresearched quotes, titles and cultural references are blockers, never placeholders.
- Assets through `perils_of_aoaz_asset_prompt.md`. Achievements through `perils_of_aoaz_achievement_prompt.md`.
- Document the mechanic in `docs/` (purpose, step by step, interactions, future plans, icons with their sprite names and `.gfx` files) and every new dynamic effect in `docs/zin_dynamic_effects.md`.
- Verify in the isolated Linux run under the shared WSL game lock only (part 8, section 6). Never launch the Windows game.

## Completion

Keep iterating until every part is implemented to its fullest extent. No fallback, simplification or temporary version without the owner's approval through the lead. Before claiming near completion, spawn `hoi4_improvement_loop_planner` with a self-contained brief and resolve its addendum or record its closure. The completion report lists files, systems, balance and probability evidence, Linux run results, assets made and pending, docs updated, and every simplification or blocker. Do not claim completion until the implemented files satisfy the spec.

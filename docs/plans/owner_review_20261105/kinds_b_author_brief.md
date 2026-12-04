# Brief for the author of one kind tree (wave W4b)

You write the focus tree, the decisions and the art subjects of ONE kind of the set-B creature kinds for the ZIN mod (a Hearts of Iron IV total conversion set in the world of Aoaz). Read this whole brief first. The project rules are in `CLAUDE.md` at the repository root and bind you.

## Read first (in this order)

1. `docs/specs/05_focus_trees/shared/kinds_b.md`: the design contract of all twelve trees and the concept sheet of your kind (people, realms, mechanic, the four families and forks). Your tree must meet every item under "What every tree holds".
2. `.claude/skills/hoi4-focus-trees/SKILL.md` and its `references/` (`rewards-and-ideas.md`, `layout-rules.md`, `route-design.md`, `completion-rules.md`): the quality standard. Judge your own work by it: no fairy-dust values, no filler chains, real forks, real payoffs, a lean opening.
3. `docs/design/focus/README.md`: the JSON schema of a tree (fields, effects, conditions, blocks). The schema is strict. The condition `{ "kind": "<kind>" }` is also accepted.
4. For the file format only, look at `docs/design/focus/shared_delving_holds.json` (events, spirits, scripted effects, AI strategies). Do not copy its quality: many of its rewards are small flat numbers that the standard rejects.
5. The vault is canon: `docs/lore/vault/Canon Policy.md`, `docs/lore/vault/04 - Peoples/Peoples of Aoaz.md`. Your kind's lore is proposed (`docs/plans/owner_review_20261105/creature_realms.md`, `roster_additions.md`): write it as proposed, never as established history. The rest of the vault is background; do not contradict it.

## Files you write (and only these)

- `docs/design/focus_kinds_b/shared_<kind>.json`: the tree (`"id": "shared_<kind>"`, `"tier": "shared"`, `"countries": []`, `"kinds": ["<kind>"]`, `"summary"`). Create the folder if it does not exist.
- `tools/content/data/decisions_kinds_b/<kind>.json`: one decision group (format below).
- `tools/content/data/focus_art_subjects_kinds_b/<kind>.json`: `{ "format": 1, "tree": "shared_<kind>", "subjects": [ { "key": "shared_<kind>__<focus key>", "focus": "<focus key>", "subject": "<one sentence describing the picture of the focus: what is drawn, concrete objects, no text, no names of other works>" } ] }`, one subject for every focus, each different, matching the focus's meaning (a plate is 100 x 88 pixels, an engraved medallion, so name one clear object or scene).
- In the kind's section of `docs/specs/05_focus_trees/shared/kinds_b.md`: append a "Route coverage" table (columns: Required route | Implemented focuses | Status | Notes) and a list of the spirit forms, forks, flags and decision ids. Edit only your kind's section.

Never edit any other file: not the compiler, schema, roster, build files or another kind's files. Other workers share this checkout; never revert, stage or commit anything. Do not commit. Do not touch `docs/reference/originals/` or `docs/lore/vault/Maps/`. Do not run the game, the build, `apply`, or image generation. Use your scratch directory for any temporary file (given in your task message); delete what you made there when you finish.

## How to check your work

```
node tools/content/modules/focus_kinds_b.mjs check <kind>
```

It validates the tree against the compiler's schema and all F-checks (references, icons, tier range, mutual exclusions, collisions, text), your decisions (ids, icons, balanced script) and your art subjects, then scans every text of the tree and decisions for banned words (errors and reviews both). It prints focus, spirit, event and AI counts and `clean` when there is nothing to fix. Fix every problem it names; do not work around a check. You may write the JSON in several steps (a file per lane in your scratch directory merged by a short Node script is fine); the tracked file is the merged JSON, and every focus, text and effect in it is yours, individually designed. Do not generate focuses from a template loop.

If a check cannot be satisfied because of a compiler limit (not because of your content), do not edit the compiler: report the exact problem in your final report.

## Format notes beyond the README

**Keys.** Focus, spirit and event keys are lowercase snake_case, never start with `zin_`; the compiler adds `zin_shared_<kind>_`. Tree-declared scripted effects and triggers need the full id `zin_shared_<kind>_<name>`. Variables: `zin_<kind>_<name>` (for example `zin_gwyrrith_reed_count`); flags: `zin_<kind>_<name>`; global flags the same. Decision ids and tooltip keys: `zin_kind_<kind>_<name>`.

**Icons.** A focus `icon` is a key of the icon catalog (`tools/content/data/presentation-cells.json`, `icons`): crown_gold crown_iron crown_broken crown_aen crown_hailed throne_gold empty_throne palace_parim feast_table ledger_coins seal_royal sceptre council_table regency_seals heir_rolls charter_old charter_golden charter_shield charter_free charter_wall sun_veiled temple_parim hermitage_hills house_first_light courier_pilgrim censer hymn_choir alms_bread miracle_light birth_rolls confessional seal_chancellor reliquary crown_radiant mask_veiled eastern_throne throne_ashen palace_wards sword_shield spear_levy bow_archers knight_lance horse_cavalry camel_rider ranger_cloak elven_bow sunhot_spear orc_axe goblin_raiders troll_club giant_hammer ent_branch yeti_claw demon_horn siege_trebuchet war_drums levy_muster war_council_map fort_wall pass_fort galley_oars warship_sail great_warship corsair_raider harbour_lake shipwright_yard strait_chain toll_house lighthouse sea_charts anchor_rope fishing_boats storm_sea lake_town forge_anvil foundry_fire mine_cart quarry_stone roads_paved canal_lock market_stalls guild_hall coin_chest granary farm_sowing caravan herds timber_mill workshop_tools university_hall ward_circle rune_stone crystal_green staff_arcane scroll_sealed book_lore mirror_rain necklace_deep ring_doors crown_witnesses bracelet_seal new_gods_light lantern_chain healer_herbs potent_blade storm_veil glyph_fading wizard_tower forest_ancient tree_silver elven_council gala_sun sun_flowers dragon_mountain dragon_wing griffin_rider white_deer river_ford mountain_pass snow_peak ice_field mushroom_grove wild_hunt kilinti_grove grave_host grave_field dead_crown silent_throne black_compact nether_gate abyss_stair banner_black bones_risen zol_sigil black_isles black_hulls dead_ranks_far order_great order_lesser order_divine ashen_waste ember_desert handshake_oath envoy scroll_treaty seal_wax banner_league banner_plain alliance_rings olive_branch eye_watchful beacon two_crowns tribute_chest concord_circle chain_broken grey_ford bridge_oaths scout_lantern warden_crown compass_rose map_unrolled ship_voyage footprints_snow ice_cavern castle_ice frozen_gate traders_road banner_laid_down shipwreck island_shrine lone_sword cliff_edge exile_court generic. These are stand-ins: the real per-focus plate comes from your art subject. Pick the nearest key; icons within a lane should differ. A decision or category `icon` is `GFX_idea_zin_<catalog key>`.

**Event pictures** are keys of the event catalog. Use only ungated standard-crop pictures: `generic_court`, `generic_war`, `generic_peace`, `generic_sea`, `generic_wilds`, `court_feast`, `golden_court`, `concord_council`, `southern_warning`, `black_ships_tale`, `strait_toll`, `leren_envoys`, `ember_lands_storm`, `grave_muster`, `mirolon_passes`, `black_isles_lights`, `hermitage`, `houses`, `gala_court`. Never use `cliff`, `cold_shore`, `storm_wreck`, `council_chamber`, `traders_road_south`, `man_in_ice`, `war_king` or any other picture the catalog gates behind a story flag: it would show a spoiler and the compiler warns. Do not use `news` events.

**Coordinates.** `x`, `y` are integers; a focus box is 2 columns wide. Plan on a symmetric grid: the root at the middle of the top row; lane centres 6 columns apart (four lanes at x = 2, 8, 14, 20 with the root at x = 11; three lanes at x = 3, 9, 15 with the root at x = 9); a lane is at most 5 columns wide; children on the next row or two below their parent; focuses on one row at least 2 columns apart; a fork's two options mirrored around the lane centre; no focus above its prerequisite. Comparable lanes mirror each other. The layout will be checked with the MCP layout tools and repaired by the lead, but a clean first grid saves the repair: no crossing connectors, no long lines, no staircase. A visible prerequisite across lanes is allowed at most three times, each between neighbouring lanes, one row apart.

**Prerequisites.** `"prerequisite": [["a","b"]]` is OR; two groups `[["a"],["b"]]` is AND. `mutually_exclusive` goes on both focuses or one (the compiler makes it symmetric).

**Durations.** `days` is a multiple of 7: 35 for a fork or early choice, 70 for a normal programme, 105 or 140 for a capstone. Do not split one reward over two short focuses.

**Rewards.** Round values only (multiples of 5; `stability` and `war_support` in steps of 0.05; `political_power` 25, 50, 75, 100). Prefer rewards that change play: `building` (game ids such as `industrial_complex` (civilian workshops), `arms_factory` (military workshops), `infrastructure`, `dockyard`, `naval_base`, `anti_air_building`, `bunker`, `coastal_bunker`, with `where` `capital`, `random_owned`, `random_coastal` or `region:<key>`), `research` (a technology category with a bonus and uses), `equipment`, `claims_on`, `cores_on`, `wargoal`, `opinion`, `guarantee`, `puppet`, `faction`, `flag` and `variable` (the mechanic), `event`, `swap_spirit`, `timed_spirit`. A `tooltip` effect shows a line of text in the reward tooltip: use it to describe the mechanic changes (a variable change shows no name otherwise). Reward text and tooltips say what the player sees, not hidden outcomes. Use `{ "raw": "..." }` rarely, for one engine effect the schema does not cover (for example `add_ideas` timed, `add_war_support`, or an `activate_targeted_decision`).

**Tooltips.** A focus `available` condition or a reward line the engine cannot name readably needs a text: put `custom_trigger_tooltip` / `custom_effect_tooltip` (the `tooltip` effect does the latter) with keys `zin_kind_<kind>_tip_<name>` and write the text in the decision group's `loc` map. Wrap bookkeeping effects in `hidden_effect`. The `opinion` effect is two-way; do not rely on a one-way modifier. Do not name a realm's neighbours unless you are sure they exist on the map: prefer relations to the kind's great-realm neighbours by roster name only when stable.

**Mechanic.** Declare one scripted effect that changes the mechanic and clamps it (an `if` inside `raw` is fine), and scripted triggers for its thresholds. Call the effect from focuses with `{ "call": "zin_shared_<kind>_<name>", "args": { ... } }`; the declared `args` names are `number`. Show the value: the decision category's `desc` may use `[?zin_<kind>_<variable>|0]`. Start the variable in the root focus (`variable set`). Thresholds unlock focuses (`available`) and decisions. The mechanic must also have a cost or risk and a way down.

**Spirits.** A spirit has `name`, `desc` and a `modifier` (the engine's modifier names; the build checks them against the game). Staged spirit: one key per form, swapped with `swap_spirit`. Never more than three active at once; say in the coverage table the maximum per route. Spirit modifiers: multiples of 5 percent (for example `0.1`, `0.15`). A spirit with no focus that adds it needs an `icon`.

**Events.** `events` is a record keyed by name; each has `title`, `desc`, `picture` and `options` (2 to 3, the first is the non-committal default if the event times out). Each option names a different cost and gain through `effects`. Fire events from focus `effects` (`{ "event": "key" }` or `{ "event": { "key": "...", "days": 30 } }`) and from other events. `[ROOT.GetName]` and `[FROM.GetName]` work in text.

**AI.** `ai`: `{ "base": n, "modifiers": [ { "factor": n | "add": n, "if": [conditions] } ] }`. Weights are multiples of 5; reflect the behaviour code (H never leaves home and avoids wars, R raids, T courts the nearest great realm, V follows its overlord, X stays home until a story flag). The realms of one kind can differ: use `{ "country": "<Realm name>" }` (a roster realm or an addition of the kind; the names are in the concept sheet). Never make a branch the AI cannot use (missing state, absent faction). `ai_strategies` entries (`country` a realm name or `all`, `type`, `target` a country name, `value`) set the kind's stances, for example `antagonize` the rival of the kind; keep it to 3 to 6 entries.

**Conditions and gates.** The README lists the conditions. `after`/`before` take a story date (`1750.1.1`...); the game starts at 1750.1.1. A route that waits for a story event must also have a timed or player-triggered way in (a decision, or a date), so no branch is stranded.

**Text.** Titles are short and memorable; descriptions are one to three sentences (the schema allows 2000 characters), in the voice of the people (dry, concrete, no modern words). Windows-1252 characters only; no double quotes inside text; use `\n` sparingly. Avoid every banned word the check reports, including the review-level ones. British spelling. Do not name Afrit or the Hidden Council.

**Decisions** (`tools/content/data/decisions_kinds_b/<kind>.json`):

```json
{
  "tree": "shared_<kind>",
  "category": { "id": "zin_kind_<kind>_<name>", "icon": "GFX_idea_zin_<catalog key>", "priority": 5, "name": "...", "desc": "... shows [?zin_<kind>_<var>|0]", "visible": ["has_country_flag = zin_<kind>_decisions_open"] },
  "loc": { "zin_kind_<kind>_<name>_tip_a": "text of a custom tooltip" },
  "decisions": [
    {
      "id": "zin_kind_<kind>_<name>", "icon": "GFX_idea_zin_<catalog key>", "name": "...", "desc": "...", "cost": 25,
      "visible": ["has_country_flag = ..."],
      "available": ["check_variable = { zin_<kind>_<var> > 10 }", "custom_trigger_tooltip = { tooltip = zin_kind_<kind>_<tip> NOT = { has_country_flag = zin_<kind>_recent } }"],
      "complete_effect": ["add_to_variable = { zin_<kind>_<var> = 5 }", "custom_effect_tooltip = zin_kind_<kind>_<tip_a>", "set_country_flag = { flag = zin_<kind>_recent days = 90 }"],
      "days_remove": 35,
      "ai_will_do": ["base = 0", "modifier = { add = 20 ... }"]
    }
  ]
}
```

Fragments are Clausewitz script, tab-indented by the module. `cost` is political power (multiples of 25). Four to six decisions, staged: an early set opened by a first flag and stronger or cheaper ones opened by later focuses (use `visible` on the flags). Every decision has a real effect (the mechanic, a claim, a building, a unit, an event), a real limit (a cost, a cooldown, a cap) and AI logic. Decisions must read what the focuses set and the focuses must set what decisions read: list the flags in your coverage table.

## What the audit will check

The lead runs the layout tools on your tree and a focus-tree audit afterwards. Expect these questions: Does the opening start small, with the first real choice early? Do the four families each have a payoff? Are the forks real (both options playable, neither dominant)? Is every reward concrete, in round numbers? Does the spirit chain have a lifecycle and at most three active? Do decisions and focuses interlock? Does the AI follow the behaviour code and never face a stranded route? Is any text a banned word, a modern word, an echo of another work, or presented as established canon? Is any value a magic number that should be a variable? Does anything read like another kind's tree with names swapped? Your tree must read and play differently from the other eleven.

## Report

End with a report of at most 300 words: file paths, focus/spirit/event/decision counts, the forks, the mechanic with its thresholds, the maximum simultaneous spirits per route, anything you could not satisfy and why, and any icon you wish existed.

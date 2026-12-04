# K107: Oxur's focus tree (`regional_oxur`), handoff

Written 9 November 2026 by the focus-tree worker. Disposition: **implemented with evidence** in the design data and the spec; the whole tree is **proposed** until the owner accepts K107's design (the owner's established lines are listed in the spec section's lore basis).

## Files

- `docs/design/focus/regional_oxur.json` (new): the tree, 33 focuses.
- `docs/specs/05_focus_trees/regional/ember_lands.md`: section "Oxur" (branches, focus lists, key focuses, spirits, events, flags, AI) and a row in the summary table.
- `tools/content/focus_regional_a.test.mjs`: `regional_oxur: ['Oxur', 33, 9, 3, 16, 8]` in TREES; totals 17 to 18 trees and 579 to 612 focuses; `realm()` accepts a realm that is new in the roster (Oxur has no old row); Oxur added to the no-wargoal, no-footholds, war-root and Ember Lands text checks (not to the oath checks); a new test "Oxur: outside the oath ...".
- `tools/content/data/focus_registry_regional_a.json`: not touched (the compiler resolved every name).

## The tree

- **Focuses:** 33 in six branches, grid x 0–16, y 0–8.
- **A. The Grave-Fields** (6): the Lending, mending the fallen, the Grave Host, the watch on the hills, counted at the Musters.
- **B. Sworn to the Gate** (4): the oath to the Gate, red robes for Nafeher, the leave of the crowns of Nezer, robes for the sworn courts (Khorvrath, Dolon, Nezer).
- **C. The Robing and the Three Lights** (8): the Robing, robes for every people, the ring of names, the Red Art, the Refusal, then a late (after 4A 1752), costly *The Few Who Go Further* and an exclusive choice of the green or the purple light.
- **D. The Wake** (7): the empty seat, the formula, the Keeper, then the heresy (*Search Out the Whisperers*) answered by an exclusive *Unrobe the Heretics* or *Give Them to the Gate*. Both answers unrobe the heretics, and the payoff is *He Will Not Rise*. No focus, option or text raises Elzon.
- **E. The Wake Goes to War** (4): the head needs `at_war`; *March with the Gate* needs `zin_velkhar_marches`.
- **F. When the Dead Still Stand** (4): the head needs `zin_velkhar_body_destroyed`; then *Keep the Host Standing* (the history's divergence `oxur_holds_the_host`; Velkhar's subject only) or *Return to the Empty Seat*.
- **Spirits (9):** `wake_kept`, `wake_divided`, `unbroken_wake`, `red_art_spirit`, `green_art`, `purple_art`, `lending_spirit` (cancelled when Oxur leaves Puvulan or after the body breaks), `robes_lent` (timed 365 days on Puvulan and the three sworn courts), `host_kept`. At most three stand on Oxur at once.
- **Events (3):** `the_first_wake` (2 options), `circle_at_the_chair` (1), `the_dead_still_stand` (1, picture `velkhar_broken`, reachable only behind its gate flag; the compiler reported no gate warning).
- **Opinion modifiers (2):** `leave_of_the_crowns` (Nezer, 20), `robes_at_court` (15).
- **AI:** a base weight on every focus; `zin_rules_is_historical` factors on the historical route; war and aftermath heads 300; AI strategies `befriend` Puvulan 50 and Nezer 25.
- **New scripted effects or triggers:** none. The tree calls the existing `zin_velkhar_add_dominion_strength` and `zin_velkhar_add_veil` on Puvulan, and never `zin_velkhar_add_oath`, `zin_dominion_oath` or `zin_dominion_is_member` (Oxur is not in `realms.members`; the Velkhar mechanic is unchanged).
- **No conquest:** no wargoal, claim, core, annexation or declaration of war, and no Afrit footholds; no text names Afrit, the Hidden Council or the King of Demons.

## Flags for later systems (coordinator's addition, perils spec part 5, sections 5 and 8)

| Flag | Set by (completion reward) |
| --- | --- |
| `zin_oxur_robing_opened` | `the_robing` (visibility of `zin_red_wake_hold_a_robing`, which the tree does not reference) |
| `zin_oxur_robes_abroad` | `robes_for_the_sworn_courts` |
| `zin_oxur_grave_fields` | `the_grave_fields` |
| `zin_oxur_heresy_hunt` | `search_out_the_whisperers` |
| `zin_oxur_green_purple` | `the_few_who_go_further` |

No player-visible requirement reads them, so they need no localisation key. Following the owner's correction, the tree neither grants nor researches `zin_dead_necromancers`, does not rely on `necromantic_orders`, and names red necromancers as a few individuals (three to Nafeher, one to each sworn court, a handful of novices a year); *Robes for Every People* gives no manpower. The test asserts the five flags and the absence of the battalion and the technology.

## Evidence

- `node --test content/focus_regional_a.test.mjs` (from `tools/`): 53 of 53 pass (52 of 52 before the change).
- `node --test content/focus.test.mjs`: 66 of 66 pass, the same as before the change.
- Compiler analysis of the tree alone, with the registry: no problems, no warnings, 0 raw blocks.
- **MCP** (`hoi4_agent_tools` 4.14.0, runtime `runtime-v4140`): the connected server reads only the checkout's compiled files, so the tree was compiled into a scratch mod root (compiled Oxur files, localisation, the catalog's focus GFX and DDS files, and a read-only copy of `common/scripted_effects/zin_dominion.txt` for the Velkhar helpers). The installed server was then run over stdio with a scratch config (route recorded in the project memory `hoi4-tools-scratch-workspace`).
  - `hoi4.focus_inspect`, first run: 7 blocking diagnostics, all `FOCUS_GAMEPLAY_REFERENCE_MISSING` for `zin_velkhar_add_dominion_strength` and `zin_velkhar_add_veil`, because the scratch root lacked the Dominion effects file. With the file present: structure clean, no diagnostics, **layout verdict pass, score 100**, every scorecard metric ok (no crossings, no plaque overlaps, no connectors through plaques, symmetric sibling cohorts).
  - `hoi4.focus_render`: the rendered tree was viewed. The lanes were even except for a wide gap before the Wake lane, so the Wake branch moved one column left; re-inspect still gives pass, score 100, no diagnostics. The final render with icons and titles was viewed: six readable lanes, the exclusive pairs marked, no overlaps. Render files were in the session scratchpad and are not tracked.
  - Not run: `hoi4.focus_rewrite` (the authored positions passed, so no repair was needed); `hoi4.probability_inspect` and an AI-probability audit of the weights (the weights are a new tree's baseline, copied in shape from the Nezer, Demon and Dolon trees; no audit-patch-compare cycle applies to a first write, but none was run).
- **Full build:** see the last section.

## Simplifications, omissions and open risks

- **No advisor recruitment.** The court (Duravix, Noravex, Telmax, Gorvax) is recruited at the start by the characters module, and this worker may not edit the characters file, so the Robing branch names them in text instead of recruiting new red necromancers. The perils build's *Hold a Robing* (flag `zin_oxur_robing_opened`) is the real recruitment route.
- **Thin rewards.** *Robes for Every People*, *The Ring of Names* and *The Refusal* pay political power and stability only; they carry the rites and gate the late magic route, and the decision families of the perils build are meant to give them depth.
- **No decisions.** The tree sets flags for the Red Wake mechanic and the perils build but unlocks no decision of its own (a later module owns them).
- **The heresy is entered by choice.** The crisis opens only when the player takes *Search Out the Whisperers*, which trades the Wake Kept for the Wake Divided until it is answered; the stronger payoff spirit is behind it. A heresy that breaks out on its own (an event or MTTH) is not built.
- **`for_country` on Puvulan without an existence check**, as in the precedents; the three sworn courts are wrapped in `exists`.
- **Story-date gate.** *The Few Who Go Further* uses `after 1752.1.1`, which the compiler paces with `zin_story_pace`.
- **Event option** `stability 0.03` follows the precedents' value and is not a multiple of 5.
- **Not checked in game.** No Linux live run was made.

## Full build

`node content/build.mjs <scratch>` (from `tools/`, outside the repository) stopped before the focus compiler ran, in `buildWarfare`. `equipment_art.mjs` threw "equipment art is marked complete but 2 sprite(s) still use the frame: zin_red_robe_equipment, zin_red_robe_equipment_0", which comes from another session's in-progress Red Robe equipment. That failure is outside this tree, so validation rests on the compiler's own tests and analysis above. The build wrote no staged tree, and the scratch folders were deleted. Re-run the full build once the Red Robe art is installed, to confirm the tree's ids against every other module's (F3) in one pass.

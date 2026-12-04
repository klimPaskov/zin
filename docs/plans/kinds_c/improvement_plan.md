# Improvement plan for the kind trees of set C

**Disposition (23 November 2026):** queued: none of these items is decided; the focus-tree depth work waits behind the interface and the assets on the road to the owner's playtest (owner answer 167).

Written on 9 November 2026 by the kinds-C focus worker, from the audit of the thirteen trees (the findings that were fixed are listed in [kinds_c.md](../../specs/05_focus_trees/shared/kinds_c.md); this file holds what was not). Nothing here is decided: each item needs the owner or the lead to pick it up. The items are ordered by what they would give the player.

## 1. Per-kind and per-realm topology (the audit's template finding)

All thirteen trees sit on one 42-position grid and every fork re-merges at the next row. A better tree gives each kind its own shape: the Tzurkan a real maze (two branches that cross), the Esiroth three parallel lanes with a shared market, the Rundhrem a trunk that runs underground and surfaces at the ambitions, the Kaar a ladder of orders. What to do: for each kind, decide the shape in a plan of its own, keep the four route families of K94 and the two exclusive ambitions, let at least one fork stay open to the end (no re-merge) and give each realm of a kind with different behaviour (a vassal, a raider, a trader of one kind) an `allow_branch` variant on `{ "kind": ... }` and `{ "country": ... }`. Effort: a rewrite of each tree; the decisions, spirits and events can stay.

## 2. The standing value as a resource

The value rises and never falls, so a gate measures how long the route is. Two designs:

- **Band and spend.** A scripted effect per tree clamps the value to 0 to 100 and a decision spends 10 of it, once the value is above 60, for a large effect (a calm and authority surge, a state-wide building, a clutch of levies). Gates then bind because spending delays them.
- **Decay.** `on_daily_<TAG>` actions (never a world-wide `on_daily`) lower the value slowly while it is above a floor, so the player must keep the route alive. Needs the final realm tags.

## 3. Hooks nobody reads

Ending flags (`zin_shared_<kind>_ending_*`, 26) and some route flags are set and read nowhere. Candidates: an achievement per ending (the skill asks for achievement hooks), an ending decision that unlocks a last unit or building route, a timed spirit after each ending, an AI modifier in the behaviour plans of wave W5.

## 4. Claims for the hostile kinds

K94 lets an H realm fight for its claimed states. When the map lane seats the realms (M11), each H realm can get `claims_on` of its nearest neighbour in the ambition focuses and a `wargoal` decision under the Shed-Crown, Spreading Web, High Walls and similar branches. Until then the trees promise no territory.

## 5. Lanes that own the rest

- **Hosted decisions and units (K92):** Hire the Steppe-Bands, Commission a Giant's Forge, Hunt the Cursed, Close the Night Gates, Commission Clay Wardens, the Moon-Bound Warband, the Esiroth Outriders and the rest of the hosted table of creature_realms.md. They read the flags and variables of these trees.
- **Habitat (`zin_hab_*`):** the home bonus and the attrition outside the habitat, owned by the units and map lanes.
- **AI plans (W5):** the AI plans of the behaviour codes H, R, T, V and X; the `ai_strategies` of the trees are the three that Selaar, Rundhrem and Lumwen carry and nothing else.
- **Probability audit:** `hoi4.probability_inspect` reads every tree on 1.19.4.1; the scenario sets (at war or not, subject or free, flags set) remain to be declared and compared before and after any weight change.

## 6. Owner judgement

- The motifs: silver and the full moon (Ulvkarn), riddles and a lion (Shemaar), one eye (Dunorar), maze and horns (Tzurkan), goat legs, pipes and wine (Chorwyn), stone gaze (Tzorrin), blood and masks (Rudthel), eight eyes (Ushkaal). Each is the kind K94 asks for.
- The realm list: the plan of 5 November lists two Dunorar realms and one Shemaar realm; W1 gave Hardfich to the Dunorar and Tumo to the Shemaar, and the trees serve them without content of their own.
- The name of each focus, spirit and event is proposed and should be read against the owner's taste (cool, mysterious, memorable).

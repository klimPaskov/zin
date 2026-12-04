# Achievement prompt: the perils of Aoaz

For the coding agent and the asset agent. The fourteen achievements, their conditions, disqualifiers, difficulty and icon directions are in [part 8, section 5](../perils_of_aoaz_spec_part_8_ai_ui_achievements.md#5-achievements). That table is the source.

## What to do

1. Inspect ZIN's existing achievements (their file, their localisation, their icon `.gfx` and the achievement art module `tools/content/modules/achievement_art.mjs`) and follow that pattern.
2. Implement every achievement of the table with its unlock and disqualifier conditions. Most cannot be checked from a final state, so add the tracking each one names: flags set at the moment (a hunt in summer, a fever quarter burned, Blame taken, a vessel relic held), counters (unique minibosses ended, regions, scourges repented, Wakes kept), and start dates for the spans (the pass held ten years, the grey shore held five).
3. Write titles and descriptions from the directions, after the text research of the text and audio prompt where a reference is wanted. No placeholder text.
4. Order of priority if staged: zin_ach_night_walk_ends, zin_ach_cut_the_names, zin_ach_thin_land_wizard, zin_ach_hunter_of_the_age, zin_ach_pass_sealed, then the rest.
5. Hand the fourteen 64 by 64 icons to `hoi4-feature-assets` (asset prompt, family 9). Register the sprite names first.
6. Document the tracking flags and counters in the feature's docs file.

## What makes each one hard

Every achievement needs several conditions at once and a disqualifier that closes the easy path: no ally's hunt counts for you, no peace that hands the Gate back, no vessel from beyond the Wall for the thin-land wizard, no burned quarter for the city that did not burn, no potent magic for the grey shore. Two are hidden (zin_ach_none_to_blame, zin_ach_letters_of_marque). Do not soften any condition.

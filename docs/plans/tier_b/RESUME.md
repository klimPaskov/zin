# Tier B build: resume note

Kept exact after every commit by the tier B lane (started 4 December 2026).

## Done

| Realm | Plan | Build notes | State |
| --- | --- | --- | --- |
| Drak | [drak.md](drak.md) | [drak_build_notes.md](drak_build_notes.md) | built in b05cd01b7: 70 designed, 67 compiled; hash sent to the build lane, icon brief to the assets lead; not yet applied or built in full |
| Mora | [mora.md](mora.md) | [mora_build_notes.md](mora_build_notes.md) | built in 12513da62: 71 designed, 70 compiled (71 compiled since the Ostoroth commit filled `hooks.second_cut`); hash sent to the build lane, icon brief to the assets lead; not yet applied or built in full (the standalone achievement test names the new focuses only after the apply) |
| Ostoroth | [ostoroth.md](ostoroth.md) | [ostoroth_build_notes.md](ostoroth_build_notes.md) | built in b58a3ecd6: 84 designed and compiled (69 Fourth Age, 15 Fifth), 25 decisions and a balance of power; deviations in the notes; hash sent to the build lane, icon brief to the assets lead; not yet applied or built in full |
| Herez | [herez.md](herez.md) | [herez_build_notes.md](herez_build_notes.md) | built on 4 December 2026, reworked the same day to the lead's five layout points: 93 designed, 92 compiled (one waits for Doravel), 21 decisions; render and numbers sent to the lead; not to the build lane until the lead has seen it; not yet applied or built in full |

Drak and Ostoroth broke the K189 row rule (`focus_regional_rows.test.mjs`) until the Herez commit moved their detached blocks; their positions only changed.

Answer 407 re-lay (4 December): all four trees above were laid out again in wings (b3bfa5ecf), with no focus id added, removed or renamed. The lead did not accept that standard on Herez: Herez was re-laid on shared rows with one three-way border question and six new Gate-Church focuses; Drak, Ostoroth and Mora were then re-laid the same way (shared rows, no mid-height roots, exclusive pairs side by side, the build lane's icon faults and the Ostoroth tribunal picture fixed; some prerequisites changed, no focus id added, removed or renamed). The lead passed Herez (b881aa1bb), then Drak, Ostoroth and Mora (6e161ee96), on 4 December, and told the lane to hand all four to the build lane for the next build (not the apply running that night). Handed over, with 5cd55ac00 on top: the two Herez name fixes and a further layout pass on Drak, Ostoroth and Mora that the lead had not yet seen at the handover.

**Stopped on the lead's word (4 December, weekly usage at 90%):** start no new realm, Konori included, until the lead sends word; the owner decides the pace. Renders and numbers went to the lead; do not hand the commit to the build lane before the lead has seen them. The same layout rules apply to every later batch: one block per route under its own head, parents centred, no link over two rows or about three plaques wide.

## Next

The lead approved on 4 December 2026 resized plans that follow [RESIZE.md](RESIZE.md) and answer 274 and change no lore: the Middle Lands group of its section 6 comes first. Done: Herez. Left: Aenoro, Arcedor, Corduma, Hirolon, Hunhun, Kilinti, Konori, Noleksun, Safeton, Selen, the Bloody Forest. Send the lead each batch's renders once the layout verdict passes and the plaques read. Every plan left in that group is still at its old size (23 to 38 focuses), so each is resized before it is built. Next: Konori (35 states, so 81 to 100 Fourth Age focuses plus the Fifth Age band; `common/achievements` reads `zin_regional_konori_a_crown_of_grass_and_iron`); not started.

The Hesmar ([hesmar.md](hesmar.md)) waits for the roster v2 apply (HSM is not in the live roster).

## How a resized tree is built

1. Write `docs/design/focus/regional_<realm>.json` (keep the `regional_` id), the realm's group in `tools/content/data/decisions_regional.json` (cooldowns, missions, `on_actions` and `loc` are supported), condition sentences in `focus_conditions.json`, and outside flags and refreshed checks in `focus_registry_regional_b.json` (or the realm's slice).
2. Rows that need a missing realm or a proposed system carry `needs` and a `pending` table in `tools/content/data/`.
3. Give the tree `resized: true` in the `EXPECT` row of its regional test, and update that test's old per-realm assertions.
4. Run the regional test, `focus_regional_d.test.mjs` (every decisions group and its counts), `focus_regional_rows.test.mjs`, `achievements.test.mjs`, `decision_conditions.test.mjs`, the all-trees compile and the decision-sentence gate on a HEAD export, then the substance check over the whole mod (every focus opens, fires or changes something, answer 274), duplicate keys and year numbers, then `hoi4.focus_inspect` and `hoi4.focus_render` on a scratch copy.
5. Commit only these files; brief icons to the assets lead and give the build lane the commit hash.

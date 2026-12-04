# The fall in the alternate-history design twin: checkpoint CP27 (proposal)

**Status:** accepted by the lead and applied on 14 November 2026: `docs/design/alternate_history.json` (and its `.md` twin), `tools/content/modules/historical_path.mjs` (`rules`, with the roster tags of Noleksun and Hunhun) and `tools/content/data/path_checkpoints.json` (27 checkpoints, total weight 97). The twin's own divergence kinds replace the labels below: never (B46.D1, B47.D1), different (B46.D2, B47.D2), actor_absent (B46.D3), late (B48.D1), early (B48.D2), opposite (B48.D3), actor_annexed (B48.D4); the magnitudes are as proposed. The rules for B46.D1 and B48.D3 wait for their quarrel's paced latest date (`zin_fall_date_<key>_latest`) so that a diverged answer never comes before the quarrel. Applying it adds one checkpoint (26 to 27), three beats (45 to 48) and nine divergences, regenerates `tools/content/data/path_checkpoints.json` (`node tools/content/modules/historical_path.mjs --write`) and needs the roster tags of Noleksun, Hunhun and Selen in `rules(T)`. The flags the rules read are set by the fall today (`docs/aenor_fall.md`). Dates are standard pace; the twin scales them by `zin_story_pace`.

## Checkpoint CP27 "The Gilt wears thin"

**Checkpoint entry** (`docs/design/alternate_history.json` `checkpoints`): `{ "cp": "CP27", "weight": 4, "beats": ["B46", "B47", "B48"] }`. Weight 4 is the weight of CP13 and CP16, the size of a regional turn. The fall is the frame of the Middle Lands, so it weighs more than the 3 of a single court event, but less than the 5 of the War or the Return. Counts change to `beats` 48 and `divergences` +9.

**Beats** (act "III. The gilded years"; owner "Aenor's fall (docs/aenor_fall.md)"; canon "K138, K139, K143; schedule proposed"):

| Beat | Name | Historical (what the module does) | Flags | Target | Latest |
| --- | --- | --- | --- | --- | --- |
| B46 | The Hollow Oath: the eight towns leave | `zin_fall.2` *Empty Seats at Parim*; Noleksun leaves at its quarrel (`zin_fall_release_member`), the Free Dominions form | `zin_fall_eight_towns` | 1749.9.1 | 1750.3.1 |
| B47 | Crowns for Calm | The King crowns Leimon, Infous, Perlona and Eronola (`zin_fall_crown_for_calm`, flag `zin_fall_crowned`); in T2, released as crowns | `zin_fall_crowned` (country) | 1750.3.1 | 1751.6.1 |
| B48 | The Breaking | `zin_fall.3` to `.7`: Konori, Hunhun, Selen, the Klungori Guard and Pazoma leave at their quarrels | `zin_fall_konori_titles` … `zin_fall_pazoma_presses` | 1751.4.1 | 1752.9.1 |

**Divergences** (magnitudes from the twin's table):

| Id | Kind | Who | What | Magnitude | Consequence | Successor |
| --- | --- | --- | --- | ---: | --- | --- |
| B46.D1 | never_or_opposite | the crown, or a human Noleksun | Noleksun keeps the Oath (Gilt held high off the historical path, or the human keeps it in `zin_fall.10`) | 1 | The Free Dominions wait for the next break | The next scheduled quarrel or the levy crack frees the first realm |
| B46.D2 | different | any held realm | A second realm leaves at the same crack (the weakest neighbour) | 0.25 | The fall starts faster | None needed |
| B47.D1 | other_way | the King | No crowns (the King reforms by Law, or dies before stage III) | 0.5 | The four lands stay plain dominions and break by the hold rule | The Breaking still runs |
| B47.D2 | different | the King | Crowns go to other realms | 0.25 | Other realms are held longer | None needed |
| B48.D1 | other_way | the crown | Fewer than 3 of the five leave by 1752.9 (Hold by Gold or Law holds them) | 0.5 | A strong Gilt keeps the Oath through the Breaking; the Great Crack (`zin_fall.11`) tests them all in 1755 | `zin_fall.11` |
| B48.D2 | shifted | the crown | More than five leave (the Gilt below 40) | 0.25 | The Oath is gone before the War | None needed |
| B48.D3 | different | a human Selen | Selen keeps the Oath at the Roll Quarrel | 0.5 | Einar's road to Selen meets a crown realm | The watch reads Selen's allegiance (T5) |
| B48.D4 | actor_annexed | anyone | A scheduled realm no longer exists or is not held when its quarrel comes | 0.75 | Its quarrel never fires | The other quarrels run |
| B46.D3 | skipped | anyone | Aenor does not exist or holds none of the realms | 0.5 | No fall | CP27 skipped |

**Rules** for `tools/content/modules/historical_path.mjs` `rules(T)` (new key; `T.aenor`, `T.noleksun`, … from the roster):

```js
CP27: { name: 'The Gilt wears thin', preds: [], due: 'B48.D1', rules: [
  { s: 3, way: 'B46.D3', when: [`NOT = { country_exists = ${T.aenor} }`] },
  { s: 1, when: [g('zin_fall_eight_towns'), `${T.noleksun} = { has_country_flag = zin_fall_broke }`,
                 `${T.hunhun} = { has_country_flag = zin_fall_broke }`, `${T.selen} = { has_country_flag = zin_fall_broke }`] },
  { s: 2, way: 'B46.D1', when: [g('zin_fall_eight_towns'), `${T.noleksun} = { NOT = { has_country_flag = zin_fall_broke } }`] },
  { s: 2, way: 'B48.D3', when: [g('zin_fall_roll_quarrel'), `${T.selen} = { NOT = { has_country_flag = zin_fall_broke } }`] } ] },
```

The `due` way (B48.D1) is recorded when the latest date passes unresolved. The module already sets every flag the rules read; `zin_fall_broke` would also need a global count (`global.zin_fall_count_2` exists) if a rule should read "three or more".

# Interface round 3: brief for the vanilla wording rewrite (13 November 2026)

Owner decision K130 (13 November 2026): "total overhaul ... I still see vanilla features". The builder's text scan (`docs/design/validation/text_scan_report.json`) found about 1,580 interface strings a player can still see that are vanilla text with modern or real-world words (planes, artillery, industry, command power, democracy, divisions, tanks, 1936 ...) or ZIN rows that fail a check. Each family's gate (`tools/content/data/text/families.json`) stays `off` until the family is clean; this rewrite makes each family clean so the lead can open its gate.

## How text is written

- Text is data. A family's text lives in `tools/content/data/text/<family>.json` and its parts `<family>.<part>.json`; the builder (`tools/content/modules/text_sweep.mjs`) merges the parts and writes `localisation/replace/zin_<family>_l_<language>.yml`. Never edit built `.yml` files.
- A part file is `{ "family": "<family>", "note": "<what it covers>", "lit": { "<KEY>": "<text>" } }`, two-space indent, UTF-8 without BOM, LF line endings, keys in alphabetical order. A key may be written by one part only.
- Game concepts take glossary slots so every window says the same word: `{id}`, `{id:p}` (plural), `{id:lc}` (lower case), `{id:lcp}`. The ids and their ZIN words are in `tools/content/data/glossary.json` (each entry's `engine.words` lists the vanilla words it replaces: political power is `{political_power}` "Authority", manpower `{manpower}` "Levies", division `{division}`, faction `{faction}`). Look a vanilla word up there before inventing a term; invent only where the glossary has nothing, in Aoaz's terms (an age of crowns, hosts, fleets of galleys, riders on winged beasts, workshops and guilds, no gunpowder armies, no engines, no real-world countries, ideologies, years or brands).
- Keep every placeholder of the row's `keep`: each `$VARIABLE$` (with its format suffix such as `|Y`), each `[Scope.Call]`, the colour codes (§Y ... §!, balanced) and icon codes (£name) exactly; add none. The sweep refuses a row that loses or adds one.
- Do not copy the vanilla sentence: a value overlapping the installed text by 85% or more fails (X4). Say the same thing in fresh words.
- Voice: direct, concise, readable, British spelling (Theatre, armour), sentence case for sentences and title case for short labels as the existing ZIN rows do, the current state of the world and the player's choice, never implementation history ("now", "new", "reworked"). Labels must fit the vanilla space: keep a label about as long as the vanilla one.
- Banned words are in `tools/content/data/banned_words.json` and `tools/content/data/text/banned_extra.json`; both error and review severities must be gone.

## Tools

From the repository's `tools/` folder:

- `node content/checks/text_worklist.mjs list <family> --out <file.json>`: every key to write, with the installed text (to understand it only), the placeholders to keep, the banned words and the current ZIN value.
- `node content/checks/text_worklist.mjs check <family>`: renders the family as the builder does and reports unwritten keys and banned words left. A family is done when it reports no unwritten key and no banned word.
- `node --test --test-concurrency=2 content/text_sweep.test.mjs`: the sweep's tests.

Never run `git stash`, `git checkout -- <path>`, `git restore`, `git reset` or `git clean` in the shared checkout: they take every lane's uncommitted work with them. To compare with the committed text, read `git show HEAD:<path>` into a scratch file or use `git diff HEAD -- <path>`. No builds, no image generation, no commits and no change to `families.json`: the session that owns the round commits and asks the lead to open the gates.

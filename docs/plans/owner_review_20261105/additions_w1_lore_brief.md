# W1 brief: the roots and signs of the roster additions

Brief for the writers of wave W1 ([additions_content_plan.md](additions_content_plan.md)). Each writer takes whole regions and writes one file per region.

## What to write

For every row of `tools/content/data/world/roster.json` `additions` whose `region` is yours, one entry in `tools/migrations/additions/lore/<region>.json`, keyed by the row's `key`:

```json
{
 "rhavoth": {
  "roots": { "story": "...", "canon": "proposed" },
  "sign": { "device": "...", "origin": "...", "meaning": "...", "canon": "proposed" }
 }
}
```

- **roots.story**: the ancient history that built the realm's culture (owner decision K67): who its people are, where they came from as far as the canon allows, the deed, relic or custom that shaped them, and why the realm is what it is in 4A 1748. At least 500 characters; aim at 700 to 1,100. One paragraph.
- **sign.device**: one bold emblem in few flat colours on a named field colour, made so a weaver could sew it on a war-banner. One sentence. W2 draws the flag from this field alone.
- **sign.origin**: the deed, relic or custom the sign comes out of, told as a short story. At least 250 characters; aim at 300 to 550.
- **sign.meaning**: what the sign promises or threatens, and how others read it. One to three sentences.
- Both `canon` fields are `"proposed"`: this is new lore under the vault's Canon Policy, never presented as established.

Model the tone and density on the existing entries: read three or four `roots` and `sign` blocks of your region in `tools/content/data/world/history/<region>.json` (the Klungori Guard in `middle_lands.json` is a good model) and the table "Signs at a glance" in `docs/specs/02_lore/realm_roots/<region>.md`.

Write the file region by region and save after every few realms, so a crash costs little. Run `node tools/migrations/additions/lore_check.mjs <region>` from the repository root until it prints OK; it checks lengths, labels, Windows-1252, banned words, ages and repeated devices.

## Who the realms are

- Each row gives `name`, `people`, `kind`, `region`, `subRegion` (its place), `behaviour` (H isolated and hostile, R raider, T trader or guide, V vassal of the named `overlord`, X grows through the story) and `weight.targetStates`.
- The people of each row and its culture and faith are in `tools/migrations/additions/peoples.mjs`: `CULTURES` (the culture's name, look, government, kinship, spirit and text) and `FAITHS` (belief, clergy, festivals). `ROWS` overrides a few rows: seven drawn realms change people (Tinton becomes Koldrok ice trolls, Modhi Rodirik Iselwen owl-sages, Esiurth Tiruun frost giants, Shindor Suunaq scorpion nomads, Hardfich Dunorar forge giants, Tumo Shemaar lion-guardians, Finingrenros Hoolshiin glass-born), and the older peoples' rows take an existing culture (gnomes, dwarves, trolls, yeti, goblins, orcs, dwarf goblins, men). The roots must agree with the culture and faith written there: the same customs, the same clergy, the same festivals.
- The kinds, their focus-tree branches and their AI behaviour are in `docs/plans/owner_review_20261105/creature_realms.md` (section Kinds and the lead decisions K94). The branch names are hints for the stories the trees will tell (for example the Kuthar's "Barrow Court", "Oath of the Mound", "Old Crown Claims", "Rest or Rise").
- The drawn realms of K96 (Arcedor, Leimon, Infous, Eronola, Perlona, Hornan's Kos, Daldar, Ronbo, Liotus, Luthuus and the seven above) are lands the owner drew and named; their basis is in `docs/plans/owner_review_20261105/roster_additions.md`.

## Canon you must follow

Read before writing: `docs/lore/vault/Canon Policy.md`, `docs/lore/vault/04 - Peoples/Peoples of Aoaz.md`, the vault note `docs/lore/vault/07 - History/Roots of <Your Region>.md` (adopted canon, decision K68), the dossier `docs/lore/regions/<region>.md`, and the creature entries of `docs/lore/references/bestiary.md` your realms touch. The fallen realms of the deep past are `docs/specs/02_lore/10_fallen_realms.md` and the vault notes Gromatrak, Heulufaenn, Margorodai, Muzerar and Rhabtarkia in `docs/lore/vault/07 - History/`.

- Never contradict the vault. Where it leaves something open, leave it open: do not answer an open question by implication either.
- Open questions to keep open (not exhaustive): what the arcanists are (a people, an order or something else) and their origin; the name, rank and history of Roka's people, and what became of Roka after the theft of the Necklace of the Abyss; whether golems are made beings, bound spirits or a people; who performs a devil's lava rite and where; why the ghosts of the Lost Lands are held back from Zol; what became of the Kalioth provinces beyond the Melty Pass; where Dardan was, and whether Daldar is related to it; how Aen was born; what "Ainu" means; where the dwarves first came from; what lies below the Sea of Monsters; what the Baelim listen to; the formal rank of any creature people.
- No age of any being, ever (no "three hundred years old", no life spans). Durations of ages and dated events are allowed; dates are written like `1A 1612`, `3A 1260`, `4A 1748`; anything older than the numbered years is "long before Aen".
- Twelve New Gods exist, unnamed; never name a god or give a god's device. Zol is the only Old God in Aoaz. Devils are corrupted Lesser Spirits who served an Old God and escaped to Aoaz; they are bound to their bodies; a slain devil returns only through the lava rite with its skull. Demons are corrupted angels. Dragons form no country. The dead of the barrow-kings are sustained only inside their barrow-lands. The dead speak the tongue they spoke alive.
- The K94 lead decisions bind: the stone-gaze mothers (Tzorrin) are daughters of the Low Country's Moot of Mothers; the Volcano Clans (Brakurg) are sworn to Goldoroth; the Zhen Hills are the north foot of the Lozo Heights; the Shachihata belt is a demon march on the Line of Sun; ghosts are souls held back from Zol by the stillness, and why is a mystery; the krors are no realm.
- Secrets stay secret in this text, which players will read: no Afrit, Einar, Hidden Council, birth rolls or hearth-names. Talsel's school is secretly Elzon's remnant: its roots tell the public face (crown scholars and physicians whose oldest books are older than their charter) and only hint.

## Names and signs

- Use the names that exist: the realm, its place, the region's places in the dossier. Coin as few new names as you can; a new name must sound cool, mysterious and memorable, must not echo any game, book, film or myth, and must pass the banned list (`tools/content/data/banned_words.json`, checked by lore_check). Never use Tolkien words or real-world names.
- A sign carries no god's device, no letter or rune, no cross, no real-world flag and no named person. Demonic signs may use a pentagram, never a cross. Each sign must differ from every other sign of its region, existing or new, in its emblem, not only in colour.
- Write plain prose with straight quotes, no em dashes, British spelling, Windows-1252 characters only. No implementation words (no "focus", "tag", "state", "proposed" inside the stories).

## When you finish

Report the regions and the count of realms written, every place where you had to choose between readings, and any canon question you met. Do not edit any other file.

# Asset prompt: the perils of Aoaz and magic by land

Use `hoi4-feature-assets` with `hoi4-imagegen`, `hoi4-character-art-direction` and, for any animation, `hoi4-frame-animation`. Route every portrait to `hoi4_portrait_creator`, counters to `hoi4_icon_artist`, and non-icon pictures to `hoi4_generated_feature_art`.

## Fixed rules

- Every picture is made through the `hoi4_imagegen` MCP on the owner's ChatGPT sign-in (provider `chatgpt_login`, model gpt-6-luna). Never gpt-6-astra and never a paid API provider (K74).
- Record every generation in `art/source/provenance.jsonl`, with the prompt, the references, the seed or job id and the exact invocation.
- Icons take shapes of their own family, never a round medallion (K82).
- Peoples and creatures are drawn as themselves, with their own anatomy, never as men with another skin (K103). Red necromancers are their people withered by the art. Spirit necromancers are a standing oxblood robe with an ember smoulder in the hood and hands of smoke, never purple, crowned or green-eyed (K107 design).
- Volgan, if he appears, follows K104: a cloak of purple smoke, only darkness and glowing green eyes in the hood, green energy coiling around the cloak, a crown on top of his head, a wizard's staff of black bone with one red gem.
- Carded creatures are drawn from the owner's cards (K105). The card transcriptions are `docs/lore/sources/bestiary_cards_part1.md` and `part2.md`. The owner's drawings in `docs/reference/originals/` are the only allowed image reference input, and they are never copied into any output or committed elsewhere. Cards 54 and 55 are the Beasts of Umbravel. Card 23 is only probably a kror, so the Black Kror follows card 30.
- No real-world creature names in file names that reach players, no echo of other games, no comic tone.
- Register every sprite name in its `.gfx` before generation so names never change. Report anything not produced as pending with its final file name.

## Asset families

### 1. Map and state icons

| Family | Count | Direction |
| --- | --- | --- |
| Lair icons by family | 6 family emblems (carded creature, dark servant, fallen mortal, dragon and great beast, common beast, Zol's beings) with 4 tier marks each, or 24 composed icons, plus mode marks for dormant, sealed, bargained and kept | a small emblem readable at state-modifier size: a claw-and-cave for beasts, a red hood for dark servants, a broken sword for fallen mortals, a wing for dragons, a grey hand for Zol's beings |
| Affliction icons | 12 kinds (7 outbreaks, 5 dark plagues) and 4 tier marks | plain, grim symbols: a fouled well, a closed door with a mark, a grey shore, a red-sealed grave |
| Scourge icons | 7 | the scourge's sign: a red river, a darkened field, burning hail, a fallen ox, a sore-marked hand, a black sun, an empty cradle |
| Curse icons | 4 kinds and 4 depths | place, line, relic, people |
| Channelling band icons | 5 bands and 9 grains | a vein of light in stone, from bright to dark. Grains as small glyphs |

### 2. Decisions and categories

The Perils of the Realm category icon, and one decision icon each for: Scout the Lair, The Hunt, Pay the Price, Bind or Recruit, Seal the Lair, Burn the Lair, Burn the Grave-Field, Call for Hunters, Post a Bounty, Close the Roads, Close the Ports, Burn the Fever Quarter, Send for Physicians, Call the Healers, Muster the Grave-Diggers, Keep the Festival, The Ruler's Penance, Plunder the Barrow, Restore the Barrow, Essence for the Circle, Hold a Robing, Send a Robe Abroad, Cut the Names, Pass the Relic, Give the Relic. About 26 icons. The category carries the Perils ledger, so it takes no category picture.

### 3. Ideas and spirits

- Relic spirits: one for each relic of the realm kind in part 4 (about 25), each showing the relic itself (Smash's iron cuffs, Roka's stone hammer, dragon-scale, the Seven Wells' water-rights as a sealed jar, the pearl charts).
- Channelling spirits: the five bands, *Far From the Wellsprings*, *The Land Answers*.
- *The Land Healed*, *The Emptied Town*, the six trophy spirits (part 3, section 6.4), the seven scourges as realm spirits, the curse of the line at each depth (4), quarantine and festival spirits.

### 4. Unit-leader traits

Seven slayers' traits (Troll-bane, Wyrm-slayer, Grave-warden, Witch-finder, Kingbreaker, Pirate-hunter, Stone-breaker), four red necromancer traits (Robed in Red, Green Fire, Purple Smoke, The Robe Stands Empty, Wake-Keeper), about fifteen borne relics, and the unique traits of every recruitable miniboss (about 25).

### 5. Portraits (through `hoi4_portrait_creator`)

Every miniboss that can become a character: the fallen mortals (Merrod Calvaine, Corvanne Thale, the Knight of the Ninth Mound, Ottrem Saltcourt, Kaldrun, Cadrith Moel, Drokhar, Haddun Qessar, the King beneath the Riddle, Tavu Marrenga, Orsan Dell, the Drowned Knight, Aurethen, Ilvarra), the red necromancers (Harrovex, Ghorrax, the Smoulder, the Unrobed, Ithrax, and a pool of eight more of several peoples and two spirits for new robes), the common-kind named ones that wake (Hask, Grenna Cordwife, the Salt-Witch, the Thaw-Breaker, Ruzhaq, the Kindler), and the realm-lords if they lack portraits (Smash, Roka, Gektor from their cards 13 and 14, 8 and 10, 56 and 57). All fictional: native ImageGen, ZIN's portrait style (K103), anatomy by people.

### 5b. The hosts that wake

Each miniboss of the W set (part 4) needs a cosmetic identity for its breakaway host: a name, a flag in the three sizes, its commander portrait (family 5) and a unique division template name. Nine breakaways (Harrovex, Ghorrax, the Smoulder, Cadrith Moel, Haddun Qessar, Kaldrun, the Thaw-Breaker, the Kindler, the Oldest of Barzoth). The three realm-lords keep their realms' flags. All flags are fictional and generated.

### 6. Event and news pictures

Report and news pictures for: a lair found, a hunt in the field, a slaying, a waking, a troll's night raid, a red necromancer's grave-field, the Graveyard Is Sold, the Wake at Nazerun, Cut the Names, the Unrobed's overdraw, a city in outbreak, a quarantine cordon, a fever quarter burning, physicians and healers, the grey stillness on the Kusmeel shore, pact-fever, the Hollowing, the Black Bloom, each of the seven scourges, a curse falling on a house, a cursed barrow opened, a relic carried home, a dragon returned to the roosts, a pirate fleet. About 34 pictures. Creature scenes follow the cards.

### 7. Super-events

The Spotted Death and Cut the Names (D-16), under `hoi4-super-events`: one image each, with the art research of `hoi4_super_event_art_researcher`.

### 8. The Perils ledger

A reference image first (`hoi4-scripted-gui`), then the window background, tab buttons, a menace meter, a severity meter and a depth meter (static frames, with an `anim_scroll` strip only if a seamless strip is wanted, K97), and about 30 row emblems for families and kinds.

### 9. Achievements

Fourteen 64 by 64 icons with the directions of part 8, section 5. Grey and locked variants follow if the achievement system needs them.

## Handoff

A manifest per family with sprite names, `.gfx` file, texture path, size, source mode (generated), provenance line and review result. No runtime reference into `docs/assets/`.

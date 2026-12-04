# The four wars of the first day

The design and the owner's ruling are in `docs/specs/02_lore/01_start_situation.md`, section "The four wars of the first day" (owner answer 26 of 21 November 2026).
This page says how the wars are made in the mod, how they tie into the other systems, the icons they use and what could come next.

## What it does

On the first day four small wars burn: the War of the Hearth-Iron in the Dark Lands, the War of the Grey Ford in the West, the War of the Seven Wells in the East and the War of the Runaways in the Cold Lands.
Each has its sides from the world bible, a war goal, an opening event for every realm in it, a news event for the world, a way to end in a peace on terms, and a peace news event.

## How it works, step by step

1. **The start.** The wars are already running when the game loads, as vanilla's 1939 start has Japan already at war with China (`history/countries/JAP - Japan.txt`, a `declare_war_on` inside the `1939.1.1` block, and `MAN - Manchukou.txt`, which joins by `add_to_war`). No declaration is made or shown on the first day (owner answer 230).
   1. **In the history files.** Each attacker's file, `history/countries/<TAG> - *.txt`, carries a `1748.3.1 = { ... }` block, written by `buildFirstWars` and placed by `modules/countries.mjs`. In this order it:
      1. for the eastern war, takes Naamis out of Noris's Eighth Well;
      2. for a claims war, gives the attacker claims on the defender's states along their border, or on the defender's capital if they share none;
      3. has the attacker declare war (`declare_war_on`), and every other realm of each side join with `add_to_war`, guarded so that a realm already pulled in by its faction or overlord is not added twice.
      Everything of a war sits in its attacker's own file, so the order in which the history files load does not matter.
   2. **On `on_startup`.** `zin_first_wars_start` runs once (flag `zin_first_wars_begun`) and calls `zin_first_wars_open_<key>` for each war. An opening runs only while its war exists (otherwise it writes a line to the log saying the war did not start) and:
      1. for a war with a `passage` in `first_wars.json`, has the neutral realm between the sides give the named belligerents military access, joining no side: in the Runaways Pertolor lets Coldor and Horidor through its vale, because Melkgard and its march share no land border with Coldor's side (owner answer 189; `docs/plans/longrun/l6/README.md`), and the war's news says so;
      2. applies the war's opinion modifiers both ways and its spirits;
      3. for the Grey Ford, sets the Western Crossing's flags `zin_west_truce_broken` and `zin_west_grey_ford_war`, so the crossing treats the feud as open and never starts its own border war;
      4. sets `zin_first_war_<key>`, starts the attacker's month count, sends the opening event to every belligerent and the news from the attacker. These events tell of a war already burning; none of them declares it.
2. **The month.** Each attacker's own monthly hook (`on_monthly_<TAG>`) runs `zin_first_wars_month_<tag>`: when the war has ended by other means it runs the end; otherwise it counts a month and, once the war is past its shortest span and both sides are weary or it has run its longest, offers the defender its terms (events 11 to 14). A refusal rests the offer for 180 days.
3. **The end.** `zin_first_wars_end_<key>` makes a white peace between every pair of the two sides still at war, removes the war's spirits, clears the war's flag (and the crossing's war flag for the Grey Ford) and sends the peace news (events 21 to 24). It runs once.

## Goldoroth's dark king and the freeing hook

The King of Goldoroth starts evil and conquest-hungry (owner ruling of 21 November): his war goal is all of Dondor (`annex_everything`), and `common/ai_strategy/zin_first_wars.txt` sets him to conquer Dondor, Belonton and Blackton.
**Hook for the Einar story:** call `zin_goldoroth_free_the_king = yes` (any scope, runs once) from the event in which Einar frees the King with Glo.
It sets `zin_goldoroth_freed`, ends the War of the Hearth-Iron if it still runs, turns Goldoroth to the Light, sets `zin_einar_aligned` on it, gives The King Freed (+30) both ways with the Hearth-Iron in place of Border Raids, and swaps its AI to befriending and protecting Dondor; the Dark Lands stance stops with the flag.
The calling event, its text and any joining of Einar's coalition belong to the Einar story work.

## AI

Every belligerent has a strategy that lasts only while its war burns: attackers press their front (aggressive or balanced `front_control`) and conquer and antagonize the defender, defenders hold carefully, and Melkgard holds its forts most carefully of all. Peace over time is the terms of the attacker's month; their baselines are in `docs/plans/the_waking/probability_baselines.md`.

## How it ties into existing systems

- **The Western Crossing** (`modules/mech_crossing.mjs`): the war-king's peace, `zin_west_end_ford_war`, calls `zin_first_wars_end_grey_ford`, so Einar's peace of 4A 1750 ends the real war. The crossing's own truce countdown can no longer break the truce, because it is broken from the start.
- **The Dark Lands** (`modules/mech_dark.mjs`): the border clash between Goldoroth and Dondor does not start while they are at war in the open.
- **The Cold Lands** (`modules/mech_cold.mjs`): the march war of Coldor and Melkgard already waits while the two are at war; the cold rivalry is applied by `zin_cold_startup`.
- **The East** (`modules/mech_east.mjs`): the caravan rivalry modifier, defined long ago and never applied, is applied both ways; the Caravan War gate of the eastern kings is unchanged.
- **The Waking** (`docs/the_waking.md`): these wars are the first dead of the count that unbinds Umbravel; a capitulation in them adds a sack to it.
- **The forces module**: the armies are its named starting armies; nothing moves them.

## Files

| File | What |
| --- | --- |
| `tools/content/data/first_wars.json` | sides, war goals, spans, spirits, opinions, text |
| `tools/content/modules/first_wars.mjs` | the builder, run by `build.mjs` after the Western Crossing |
| `common/script_constants/zin_first_wars.txt` | the spans in months and the refusal rest |
| `common/scripted_effects/zin_first_wars.txt` | opening, month and end of each war |
| `history/countries/<attacker>.txt` | the `1748.3.1` block that begins each war |
| `common/on_actions/zin_first_wars.txt` | `on_startup` and the four attackers' monthly hooks |
| `common/ideas/zin_first_wars.txt`, `common/opinion_modifiers/zin_first_wars.txt` | the spirits and Border Raids |
| `events/zin_first_wars.txt`, `localisation/english/zin_first_wars_l_english.yml` | the sixteen events and their text |
| `tools/content/first_wars.test.mjs` | the tests |

## Icons

No new sprite: the spirits use existing idea pictures (`picture = zin_<name>` reads `GFX_idea_zin_<name>`), and the events use existing event and news pictures.

| Use | Sprite |
| --- | --- |
| Buldor's Companies | `GFX_idea_zin_banner_league` |
| Silver from Corogon | `GFX_idea_zin_coin_chest` |
| The Contract-Book | `GFX_idea_zin_ledger_coins` |
| Sworn into the Gauntlet | `GFX_idea_zin_fort_wall` |
| Openings | `GFX_zin_evt_generic_war`, `GFX_zin_evt_beat_grey_ford` |
| Terms | `GFX_zin_evt_generic_peace`, `GFX_zin_evt_grey_ford_truce` |
| News | `GFX_zin_news_generic_war`, `GFX_zin_news_generic_peace` |

Own art wanted later at the same names: a picture for each war's opening (the beacon hills of Dondor, the Saab-Biir with its broken lid, the black forts on the Ormolak).

## Future plans and suggestions

- Raids and battles inside each war as small events: a well poisoned or lidded on the Saab-Biir (a cruel deed that should call `zin_waking_add_dead`), a beacon chain lit in Dondor, a runaway hold rising behind Coldor's lines.
- Finer AI per war on top of the built strategies (front control, conquer and antagonize for every belligerent while its war burns, in `common/ai_strategy/zin_first_wars.txt`): state-targeted fronts once the geography can name the beacon hills, the wells and the black forts.
- Peace terms that are not white: the wells opened by treaty with a state changing hands, Melkgard paying a tally of iron for each runaway kept.
- Place the armies on their borders at the start once the forces geography can name a front.
- Let Glo or Einar end the War of the Hearth-Iron by freeing the King, as `dark_lands.md` section 9 foresees.

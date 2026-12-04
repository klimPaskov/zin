# W1 brief: the naming languages of the new peoples

Brief for the language writers of wave W1 ([additions_content_plan.md](additions_content_plan.md)). Twenty living creature peoples of the roster additions get a naming language of their own; the other new kinds speak an existing tongue or the tongue of their land (see [additions_w1_status.md](additions_w1_status.md)).

## What to write

One file per language, `tools/migrations/additions/languages/<id>.json`, where `<id>` is the people id (`gwyrrith`, `venkir` and so on). The format is that of one entry of `tools/content/data/world/languages.json` `languages`. Read these entries there as models before writing: `yetic`, `trollish`, `goblin` (small isolates), `orcish` and `dwarvish` (clan houses, titles), and the `generator` block (length limits, `tag_table`, `default_patterns`, `pattern_slots`). The generator is `tools/content/lib/language_generator.mjs`; its rules are what the checks enforce.

Fields, in this order:

- `id`; `name` (the English name players see, such as "Harpy Speech"); `endonym` (the speakers' own word, in the language); `family`: `"isolate"`; `parent`: null; `status`: `"living"`.
- `summary`: two or three sentences on how the speech sounds and one custom of naming. Player-facing: no implementation words, no "proposed".
- `speakers`: the names of the people's realms (see below).
- `script`: `{ "name", "feel", "status": "P" }`; many of these peoples write nothing, which is fine to say.
- `sound`: `consonants`, `vowels`, `diphthongs`, `syllable`, `codas`, `stress`, `orthography`, `rules` (3 to 5 plain rules, such as "no p, no b"), `signature` (4 to 6 features the generator can test: a letter group such as `"uu"`, an ending such as `"ends in -kir -ra"`, `"initial gw"`, `"long vowels"`, `"hyphen compounds"`; see `signaturePredicates` in the generator). At least 55% of generated place names must carry a signature feature, so choose features the elements and suffixes really carry.
- `morphology`: `order` (`mod-head` or `head-mod`), `join` (`closed`, `hyphen` or `space`), `junction` and `junction_person` (`vv`: `keep`, `elide-left` or `glide:<letter>`; `cc`: `keep` or `link-if:<vowel>`; `maxC`), `bound_stem_strip`: null, `notes`.
- `sound_laws`: null.
- `elements`: at least 45 words. The first 27 keys must be exactly, in this order: river, mountain, lake, valley, forest, ford, hill, coast, island, bridge, wall, fort, hall, high, low, old, new, red, white, dark, bright, holy, king, queen, stone, iron, gold. Then at least 18 words of the people's own life (for harpies: cliff, storm, egg, talon, wing, roost, shriek, sea, wreck...). Each element is `{ "form", "bound", "tags", "origin": "native" }`; `bound` is the form inside a compound (often the same). Tags come from the generator's `tag_table` and slot letters: `f` feature, `w` water head, `l` land head, `h` settlement head, `q` quality, `a` animal, `m` material, `n` direction, `r` rank, `s` sacred. Give at least four `h`, four `l`, three `w`, eight `q`, two `r` and three `m` elements, and some `a` and `n`.
- `suffixes`: lists for `settlement` (4 or 5), `region` (2 or 3), `river`, `sea`, `mountain` (1 to 3 each), each `{ "form", "weight", "gloss" }`.
- `suffix_kind_for`: copy it from `yetic`.
- `person`: `male` (`stems`: 12 to 16, `endings`: 6 to 8), `female` (`stems`: 10 to 12, `endings`: 5 to 6), `house` (`style`: `none`, `clan` or another style the models use, with `stems` and `suffixes`), `patronymic` (`forms`, `rule`), `epithets` (8 pairs of `[form, gloss]`), `titles` (`ruler_m`, `ruler_f` and one or two offices, in English as the people's own titles are rendered, such as "Roost-Mother"), `notes`.
- `established_names`: one `{ "name": <realm name>, "kind": "country", "fit": "adopted-as-drawn" }` for every realm of the people.
- Leave out `samples`, `measured_capacity` and `place_patterns`: `fill` writes the first two, and the merge gives every new language the default pattern table.

Then run, from the repository root:

```
node tools/migrations/additions/languages.mjs fill <id> [<id> ...]
node tools/migrations/additions/languages.mjs check <id> [<id> ...]
```

and fix the language until `check` prints OK for your ids. `check` runs the rules of `tools/content/names.test.mjs` with every spec file merged in: 40+ samples that rebuild from their recipes and break no rule, the 250-place and 250-person reference run with no duplicate and the 55% signature share, six names of every place kind, 200 world-unique places and 40 persons, every person kind and both ruler titles. If a problem names another writer's language, leave it to them. Save your file often.

## Rules every name must pass

- Letters a to z only, with `'` or `-` between letter groups; places 4 to 18 letters, given names 3 to 12, a full name at most 26; never the same letter three times in a row; at most four consonants in a row (y counts as a vowel).
- No banned substring inside any word the generator can build: rush, klinti, sunhot, kusven, zol, volgan, volgan, afrit, hell, dead, death, devil, demon, god, sex, ass, tit, cum, dick, cock, kill, rape, slut, piss, shit, fuck, nazi. Watch the joins: `tit` and `ass` appear easily when stems meet endings.
- Leak markers belong to other tongues: tz (Orran), zg (Orcish), mh (Yeti Speech), azel and vath (Infernal), q (Noric and the Rite-Tongue), x (the Rite-Tongue and the goblin cant), iel and ien (Galic), wyn (Gunwaithic), vik (Leren), gard (Coldic), eya (Galic). A language that really uses one of them becomes its owner too, so use one only where it is the heart of the sound you are designing (the brief below says where).
- The owner's taste: names must sound cool, mysterious and memorable, never silly, and must not echo any game, book, film, myth or real place. No Tolkien words. Every new language must sound clearly unlike the 29 existing ones and unlike the other new ones; the sketches below keep the twenty apart.

## The twenty languages

Each sketch gives the people, its realms (the `speakers` and `established_names`), and the sound to build. The people's culture is in `tools/migrations/additions/peoples.mjs` (`CULTURES`, `FAITHS`); the kinds are in `creature_realms.md`. The kind's own name (Gwyrrith, Venkir and so on) is the people's name for itself where the sketch says endonym; otherwise it is the name men gave them, and the endonym is yours to make.

| id | people | realms | sound |
| --- | --- | --- | --- |
| gwyrrith | reed-serpent folk | Sessur, Pellkith, Mohelin, Zilmora, Nuwanuwa | a hissing tongue: s, ss, th, rr, gw, y; vowels i, y, e; endings -ith, -yss, -ess; endonym Gwyrrith |
| streimai | tide-dwellers | Vaemur, Vatolt, Dlomntod, Sang Tilu, Tamoyyan, Nipalawun, Rifaiwe | a surf tongue: str, m, l, n, w; diphthongs ei, ai, oi; long open endings -ai, -ei, -mai; endonym Streimai |
| meqqar | lake hermit-crab folk | Ilathel, Melmeq, Ilamola, Korasuna | a clicking tongue: q, qq, k, kk, t, r; vowels a, e, o; doubled consonants; endings -ar, -eq, -qqa (uses q); endonym Meqqar |
| ulazek | bog witches' covens | Etzurrin, Morwelc, Mosgul, Austoklevo | a low, secret coven cant: z, zh, k, l, v, u; vowels u, a, e; closed syllables; endings -ek, -az, -ul, -zha; endonym Ulazek |
| lumwen | lantern-bug hive | Thylumi | a soft humming tongue of repeated syllables: l, m, n, w, y; vowels u, i, e; reduplication (lumlu, wiwen); endings -mi, -lu, -wen; endonym Lumwen |
| venkir | cliff harpies | Otkrag, Vindklev, The Gull Kingdom, Vengaron, Neshil, Tariyyan, Yasohata, Kitodolwai | a shrieking tongue: v, k, kk, r, rr, sh; vowels i, a, e; high front vowels, sharp stops; endings -kir, -ri, -vek, -kka; endonym Venkir |
| iselwen | owl-sages | Isdun, Sterr-Chalwe, Isemkei, Modhi Rodirik | a soft night tongue of hoots: h, w, l, s, n, f; vowels o, u, e, i; oo, hu; endings -wen, -hul, -oor, -is; endonym Iselwen |
| nuurlen | moth-folk | Nurolena, Ngiruwa | a whispering tongue: n, r, l, v, f, s; long uu and ee; no hard stops; endings -len, -uur, -ree, -vae; endonym Nuurlen |
| baazir | roc riders | Khaarbaaz, Selbaaz, Alangsol | a wind-and-mountain tongue: b, z, zz, r, kh, d; long aa, ii; endings -baaz, -ir, -aaz, -zir (not Noric: no q, no sh); the great bird is the raabaaz; endonym Baazir |
| shemaar | winged lion-guardians | Dwaarqaad, Tumo | a grave, slow riddle-tongue: sh, m, d, dw, r, q; long aa, ee; endings -aar, -qaad, -em, -esh (uses q); endonym Shemaar |
| suunaq | scorpion dune nomads | Rakhool, Atssuun, Shindor | a dry, rasping tongue: s, ss, kh, q, n, l, t; long uu, aa; endings -aq, -uun, -khool, -ssu (uses q); endonym Suunaq |
| hoolshiin | glass-born | Khrazael, Lebshiin, Finingrenros | a ringing tongue: sh, l, n, kr, z; long ii, oo; endings -shiin, -ool, -iil, -ra; endonym Hoolshiin |
| nurioth | salamander folk | Nurathis, Nuurkhaar, Ashnuur, Hailasang, Rongayaso | a crackling fire tongue: n, r, th, s, sh, k; vowels i, o, u; io; endings -ioth, -ush, -ira, -enth (not Infernal: no azel, no vath, no z) ; endonym Nurioth |
| tzurkan | bull-headed labyrinth folk | Korrazek, Murth-Doun, Yaalkhoor | a heavy bellowing tongue: tz, rk, k, g, m, r; vowels u, a, o; closed heavy syllables; endings -kan, -urk, -tzur, -gom (uses tz); endonym Tzurkan |
| ushkaal | spider brood | Kaaloor | a clicking, many-voiced tongue: sh, k, kk, l, ch; long aa; endings -kaal, -ush, -shka, -ech; endonym Ushkaal |
| chalgwyn | grove-keepers | Sulbael, Halgloch, Welce-Gwit, Bethu-Lun, Aelisiel, Suyotamo | the wild speech of the groves: breathy and liquid, f, l, s, w, h, ch; vowels a, e, o, ae; soft endings -ael, -lo, -fen, -sha (no wyn, no iel); the realm names are men's names for them, the endonym is yours |
| chorwyn | goat-legged wild folk | Verdahil, Tarwe-Ligh, Laisura | a piping, quick tongue: ch, p, t, l, r, y; vowels i, o, a; light syllables, hyphen compounds; endings -ipi, -oro, -chi, -lat; the endonym is yours |
| selaar | antler-folk | Dransel, Saenntarv, Mishaleth, Tathai | a deep bellowing forest tongue: s, l, r, rr, d, v; long aa, oo; endings -aar, -seld, -orr, -dra; endonym Selaar |
| rundhrem | deep-moles | Nimdol, Dountumm, Tumm-Melk | a muffled under-earth tongue: nd, dh, rm, mb, r, u, e; no sibilants; endings -drem, -und, -hru, -emb; endonym Rundhrem |
| esiroth | horse-bodied plains riders | Noloreh, Rhumarae, Yailanga | a galloping tongue in triple beats: e, i, o, s, r, h, th; soft h; endings -roth, -esi, -iha, -ore; endonym Esiroth |

## When you finish

Report each language: its endonym, ten sample names, its measured capacity, its signature share from `check`, and anything you could not satisfy. Do not edit any file but your own language files.

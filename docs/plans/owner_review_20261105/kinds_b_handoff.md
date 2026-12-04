# Wave W4b handoff: shared focus trees of twelve creature kinds

Twelve shared focus trees, one per kind of K94 (Gwyrrith, Streimai, Ulazek, Meqqar, Venkir, Iselwen, Nuurlen, Baazir, Nurioth, Suunaq, Zhavesh, Hoolshiin): 529 focuses, 116 spirit forms, 72 events, 72 decisions, 64 AI strategies. The design contract, concept sheets and each kind's route coverage table are in [kinds_b.md](../../specs/05_focus_trees/shared/kinds_b.md); the contract the authors worked under is [kinds_b_author_brief.md](kinds_b_author_brief.md).

## Files

| What | Where |
| --- | --- |
| Trees | `docs/design/focus_kinds_b/shared_<kind>.json` (tier shared, `kinds: [<kind>]`, `countries: []`) |
| Decisions (one category and 6 decisions per kind) | `tools/content/data/decisions_kinds_b/<kind>.json` |
| Art subjects, one per focus | `tools/content/data/focus_art_subjects_kinds_b/<kind>.json` |
| Module | `tools/content/modules/focus_kinds_b.mjs` (`buildFocusKindsB`, wired in `build.mjs` right after `buildFocusTrees`; CLI `node tools/content/modules/focus_kinds_b.mjs check [kind ...]`) |
| Tests | `tools/content/focus_kinds_b.test.mjs` |

| Kind | Focuses | Realms served today (roster additions and realms) | Forks |
| --- | --- | --- | --- |
| Gwyrrith | 45 | Sessur, Pellkith, Mohelin, Zilmora, Nuwanuwa | cure houses or fang stores; Moot of Mothers or Ferry-Reeve |
| Streimai | 45 | Vaemur, Vatolt, Dlomntod, Sang Tilu, Tamoyyan, Nipalawun, Rifaiwe | open or sealed hall; lawful salvage or dark lanterns; open or shut sluice |
| Ulazek | 45 | Etzurrin, Morwelc, Mosgul, Austoklevo | one mother or every mother; healing or cutting hand; feed or starve the bog |
| Meqqar | 43 | Ilathel, Melmeq, Ilamola, Korasuna | shell rows or shallow walk; toll law or free water; squat or rent the houses |
| Venkir | 45 | Otkrag, Vindklev, The Gull Kingdom, Vengaron, Neshil, Tariyyan, Yasohata, Kitodolwai | mothers' moot or right of the wing; hold or foster eggs; sea wings or cliff guard |
| Iselwen | 43 | Isdun, Sterr-Chalwe, Isemkei, Modhi Rodirik | dusk hour or closed door; chained or scattered copies; honest or kind tables |
| Nuurlen | 47 | Nurolena, Ngiruwa | fair cloth or war silk; bright dance or dusk ward; cloud or hive |
| Baazir | 43 | Khaarbaaz, Selbaaz, Alangsol | lance or bow wing; eye for hire or unsold; eggs owed or the eyries' moot |
| Nurioth | 43 | Nurathis, Nuurkhaar, Ashnuur, Hailasang, Rongayaso | hearth-keepers or ember-walkers; sell to all or cloth for the folk; long hearth or open fire |
| Suunaq | 44 | Rakhool, Atssuun, Shindor | lie under the wells or walk the dust trail; clean sting or long venom; sell the passage or rob the road |
| Zhavesh | 44 | Skurmash, Zhavokh | drink the old burn or bank the embers; offer at the cold hearth or loose the smoke; kneel to the master fire or break the binding |
| Hoolshiin | 42 | Khrazael, Lebshiin, Finingrenros | bank strokes or raise the born; ringing court or open field; wait for storms or call them |

Each tree has one mechanic (a country variable behind a clamped scripted effect, with thresholds and a way down), one staged spirit chain with at most three spirits active at once on any route, six events that move the mechanic, and a decision category that grows with the route.

## How the trees load

A tree names `kinds`, the roster people id, so it serves every realm of that people, whether the realm is still in `roster.json` `additions` or already in `realms`. When W1 gives another realm one of these peoples (Shindor, Finingrenros and Modhi Rodirik already do), the tree picks it up on the next build. The seam is the one committed in 41b7e44c (`kinds`, `{ "kind": ... }`); nothing in the compiler was edited for this wave.

When every realm of a kind has moved to `realms`, `git mv` its tree to `docs/design/focus/` and drop it from the folder; the decisions and subjects data stay.

## Icon handoff for the art lane

Every focus has a one-sentence picture subject in `tools/content/data/focus_art_subjects_kinds_b/<kind>.json` (key `shared_<kind>__<focus key>`, the format of `focus_art_subjects.json`): 529 subjects for 529 plates, 100 x 88 engraved medallions, no text. Until a plate is accepted the focus shows a catalogue stand-in (`icon` key). The authors wished for these catalogue icons, which would improve the stand-ins: lightning and a bell, a mirror ward, a spindle or loom, a cocoon, a moth swarm, a lantern with a veil, a nest or eyrie ledge, a roc, an egg and a feather, a perch, a shed skin, a vent-hold, a moulting salamander, a cinder bolt, a tally post, a reef lamp, a deep gate, a burrow-mouth, a well with a thorn stake, a scorpion-tail seal, a bowl of embers, a broken chain with a flame, a hooded smoke figure, a knotted cord, a bog heron, a bog pool, an owl or night-library plate, a seal and ribbon. Decisions use `GFX_idea_zin_<catalogue key>` icons.

## Left for the lead

- **AI weights of the realm splits** (closed with the audit-patch-compare cycle of CLAUDE.md, 9 November 2026): Iselwen's Modhi Rodirik weight on `chained_originals` is right (the realm closes the door, so no change); Zhavesh `the_unbound_host` for Skurmash (H) went from 2 to 0.5 (Z1 score 60 to 15, Zhavokh unchanged at 30); Nurioth's Rongayaso (H) is held at 0 on `the_second_vent_hold` and `the_ember_raid` only while `zin_behaviour_x_awake` is unset, so once the realm is awake it reaches the Belt Council and the Long Hearth (second vent-hold 0 to 60, ember raid 0 to 55; the Nurathis and Ashnuur controls unchanged). Baseline and compare ids: probability-0bde57c9..., probability-fde883f4... and probability-4183b158..., probability-3c8bc065....
- **X kinds wake through the behaviour layer.** `the_vents_answer` and the decision Rouse the Belt call `zin_shared_nurioth_wake_halls`, which runs `zin_behaviour_x_awaken` for every hall of the kind (W5, docs/zin_creature_behaviour.md).
- **Layout.** Eleven trees pass or sit at `review` on one advisory metric (sideways jogs of the outer lane heads under the first row, mixed-row cohorts, fill ratio of the three-family trees); Ulazek's jog cannot be removed without nine-column bus connectors. No tree is `revise` or `blocked`.
- **Shared sketch of the compiler:** event options cannot carry a trigger, so Streimai's `pilots_ask` lend options can lend once more while a guide is abroad.
- **Hosted kinds.** Ulazek covens also live as guests in other realms; this tree serves only the realms of the kind, and the hosted decisions of creature_realms.md are a separate piece.
- **Lore** is proposed; neighbour realms named in claims and strategies are roster names chosen by region and need a look once the map seats the additions.
- **In-game checks** nothing here has run in the game: the swap_spirit chain of Nurioth after `the_skin_splits`, the timed events of Zhavesh and Nuurlen, and `days_remove` cooldowns of the decisions.

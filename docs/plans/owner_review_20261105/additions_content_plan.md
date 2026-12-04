# Content for the roster additions (K94, K96)

The 139 realms added on 8 November 2026 (cb2573ce: K94's 122 creature realms and 17 realms of the drawn regions) sit in `roster.json` `additions`. A realm moves to `realms` only when its whole package exists, because the builder makes a full country package for every realm. The per-realm list is [roster_additions.md](roster_additions.md); this plan says who makes what, in which order.

## Lead decisions (8 November 2026)

- **Peoples follow K84, not the current holder.** Aenor's chartered dominions in the Middle Lands (Arcedor, Leimon, Infous, Eronola, Perlona) stay men, as do the Bloody Forest clans of Hornan's Kos; Daldar stays gnomes. Tinton (Cold Lands) and Modhi Rodirik (Magical Lands) take a people of their land that is neither men nor elves. Of the seven East and South realms (Esiurth, Liotus, Shindor, Hardfich, Tumo, Luthuus, Finingrenros), at most two stay men; the rest take K94 kinds or other peoples whose habitat matches their drawn land.
- **Liotus (32 states) and Luthuus (18) keep the size of their drawn regions** (K96), but both readings are uncertain, so the owner confirms them before their content is made.
- **Names** follow the owner's taste (cool, mysterious, memorable, no echo of other works) and the banned-words list. A drawn name stays as the owner wrote it.

## Waves

| Wave | Work | Who | Reads | Writes |
| --- | --- | --- | --- | --- |
| W1 | Peoples and lore: a people id for every new realm (the decisions above), and for each new people its game people (`GAME_PEOPLE`), culture, language for names, faith and calendar; each realm's `roots` and `sign` in the K67 format | session `zin-additions-peoples` | creature_realms.md, roster_additions.md, the vault, `cultures_game.json` | roster `additions` rows, culture and people data, realm lore, the vault's proposed notes |
| W2 | Flags: heraldry from each `sign`, then the flag family through `hoi4_imagegen` (gpt-6-luna), provenance in both copies | a worker after W1 | W1's signs | heraldry data, flag art |
| W3 | Rulers and portraits: a ruler and characters per realm; a portrait pool per new people, made with hoi4-character-art-direction | the portraits lane after its T06 to T21 wiring | W1's peoples | characters, portrait pools |
| W4 | Focus trees: one shared tree per K94 kind (creature_realms.md, Kinds) and the region trees for the realms of men and elves, with hoi4-focus-trees, MCP renders and the focus-tree audit | focus workers after W1 | W1's peoples and lore | focus data |
| W5 | History, AI, localisation: start setup, order of battle by kind and behaviour, an AI strategy plan per behaviour code (H, R, T, V, X) audited by the AI probability auditor, all text | a worker after W1 | W1, M11's state counts | history, AI and localisation data |
| Move | A realm whose W1 to W5 are done moves from `additions` to `realms`; the lead builds, applies and checks it in a Linux window | lead | everything | roster, manifests |

W5 status (9 November 2026): the AI behaviour layer ([zin_creature_behaviour.md](../../zin_creature_behaviour.md)) and the content of the additions ([zin_additions_content.md](../../zin_additions_content.md): names, adjectives, seats, start setup, research, armies, kind text) are written and tested through a dry promotion of all 139 rows. A row still moves by the lead, once flags, portraits and trees exist.

M11 (the map lane) seats every addition on its drawn region in parallel; the state counts it finds feed W5.

## For the owner

The readings only the owner can give: the six partly read labels (`... Island` and `Tsh` in the West Lands; `D...kth`, `... island`, `B...ntōo` and `L...` in Zol's Mistake), and confirmation of the uncertain readings that now make realms: Lands of Liotus, Luthuus, Esiurth, Hardfich, Finingrenros, Tinton and Perlona.

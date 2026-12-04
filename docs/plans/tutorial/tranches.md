# The Steward's Counsel: tranche plan

**Status:** queued for the guide lane, 13 November 2026. **Spec:** [docs/specs/04_mechanics/tutorial.md](../../specs/04_mechanics/tutorial.md) (K132). **Disposition:** queued; each tranche is promoted into the spec's status line when it lands.

Every tranche leaves the mod working and the suite green. The content builder writes every game file; nothing is hand-written into the mod. Machine rules of 13 November apply: one heavy job at a time through the lead's slot, tests with `node --test --test-concurrency=2`, image generation only in the lane's image turn, accepted art mirrored into the art working copy.

## Tranche 0: what the engine really does (one Linux run, no player-facing content)

A throwaway private build answers the spec's `[unverified]` tags. Each answer is written back into the spec with its evidence tag before tranche 1 depends on it.

| Question | Test | If no |
| --- | --- | --- |
| What does the main menu's Tutorial button start? | Show the button in a private build with a one-window `tutorial` block; press it | Keep it hidden; the frontend line stays the entry |
| Can a hint window live in a ZIN `.gui` file, and which element names does the engine need inside it? | One `hint` block for the construction window with a ZIN window | Restyle the vanilla hint window by sprite only |
| Can a hint name a ZIN scripted window in `open_on_window`? | One hint on the Chronicle | ZIN windows keep the script hook only |
| Do overlays attach to every window token the guide uses? | One glow per token, shown by a flag | Fall back to the top-bar glow and the map outline for that window |
| Does a mission complete by itself when `available` turns true, and may it re-arm from its own `timeout_effect`? | Two test missions with a short timer | Re-arm through the hidden one-day event |
| Do chapter events pause the game under default message settings? | Fire one | The chapter turn says to pause, in the steward's voice |
| Which acts have a trigger after all (queue, line, commander, fort level, opinion)? | Search the installed documentation and try the candidates | The task stays outcome-checked or attested |

## Tranche 1: the frame and the First Year

- `guide.mjs`, `guide.json`, `guide.test.mjs`; constants, triggers, effects, the rule, the welcome event, the startup call.
- The card and the Book with text-only pages and the stand-in seal; the bar button.
- The nine First Year tasks, checked in Kingson and Corogon, attested elsewhere as the table says.
- Rewards and the decline purse.
- Localisation in English; the other languages through the text pipeline.
- Acceptance scenarios 1, 3, 4, 5, 7, 10, 12 and 13 of the spec.

## Tranche 2: the Keeper of the Pass

- The five Kingson chapters and the finale, with checks written from Kingson's focus tree, start technologies, start forces and key sites.
- The glow overlays for the tokens the chapters use, placed from ZIN's own window layout data; map outlines from the key sites.
- The steward of Kingson in the court data if no fitting man exists.
- Acceptance scenarios 2 and 6.

## Tranche 3: margin notes and the Ways of Aoaz

- The `hint` blocks and their windows for the sixteen windows of the table, as tranche 0 allows.
- The twelve Ways of Aoaz with their hooks in the Aoaz bar, the Chronicle, the Realm and court panels, magic, the perils module, the age panel, the super event window, institutions and realm life.
- The lessons on Einar, the watch and the isles are wired to the knowledge hooks of K131 and K127 when those lanes land; until then they stay locked, not stubbed.
- Acceptance scenario 8.

## Tranche 4: first lessons

- The twenty first lessons: the two on-action hooks, the card triggers, the ZIN hooks.
- The folded seal's count and the offer state.
- Acceptance scenario 9.

## Tranche 5: the Guild Fleet

- The four Corogon chapters and the finale, with the holdings and crossing hooks.
- The factor of Corogon in the court data if no fitting man exists.
- Acceptance scenario 11.

## Tranche 6: art, honours, documents

- Reference images, then the final card, Book, seal, glow frame, marks, note, 22 chapter plates, 6 lesson plates and the 6 speaker portraits (cinematic, K129, through the portrait route), all through `hoi4_imagegen` in the lane's image turn.
- The five honours, when the mod-achievement route is open.
- `docs/tutorial.md`, the Chronicle entry, three loading tips.
- The decision and mission auditor, the localisation auditor and the feature completion auditor before the feature is called done.
- The full walk of scenario 2 again on the final art, at both sizes.

## Who builds what

One lane owns the module, the data, the windows and the text. Other lanes add only their one-line hooks (`zin_guide_note`, `zin_guide_offer_lesson`) in their own modules, at the guide lane's request. The lead runs the Linux scenarios.

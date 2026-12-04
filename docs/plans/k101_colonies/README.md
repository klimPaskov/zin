# K101 colonies: content side

**Disposition (23 November 2026):** implemented in the builds (the holdings, Corogon as Aenor's chartered dominion, 43572098a after answer 133); Corogon starts under Dominion (owner answer 164), and the second roster carries the holdings on.

Owner decision K101 (9 November 2026, [INTEGRATION_DECISIONS.md](../../specs/INTEGRATION_DECISIONS.md)): Aenor holds a crown port on the West Lands shore and Corogon as its chartered dominion; Lerendor, the western merchant leagues (Saopon, Corogon), the Tritons Islands sailors (Benan, Fineger, Santon) and the Streimai tide-folk (Vatolt, Tamoyyan) hold overseas ports or settlements. The map session writes the holdings on M12 as recorded K99 exclaves; this plan covers the roster, lore, trees, mechanics and text.

Everything this plan adds is proposed lore under the vault's Canon Policy until the owner accepts it. That Corogon is Aenor's dominion and who holds colonies are the owner's decisions; the dates, terms and roots below are proposals.

## Phase 1: Corogon becomes Aenor's chartered dominion

Disposition: implemented with evidence (this change set).

| Surface | Change | Files |
| --- | --- | --- |
| Roster | `CRG` gets `overlord: aenor`, `subjectType: chartered dominion` | `tools/content/data/world/roster.json` |
| Aenor mechanic | Corogon joins the Concord dominions: loyalty 40 (Restless), Old Charter, 0 seats (the twenty-six charter-seats of the Middle Lands stay twenty-six); the Oath category text names it | `tools/content/data/mech_aenor.json`, `tools/content/modules/mech_aenor.mjs` |
| Diplomacy | No code change: the roster rule makes Corogon a subject with `zin_autonomy_chartered_dominion` and a member of the Oath of Parim at the start, like every chartered dominion | `docs/specs/03_gameplay/03_diplomacy_and_factions.md` |
| Western Crossing | New trigger `zin_west_bound_to_parim`; the Call to Cross skips a court still bound to Parim, which keeps its grudge and its weight in the resolve | `tools/content/modules/mech_crossing.mjs`, `docs/specs/04_mechanics/western_crossing.md` |
| Corogon's tree | Branch D becomes *The Sealed Letter*: *Keep the Seal* (loyalty, Parim's Foothold opinion from the West, the Second Duty petition) or *The Quays Remember* then *Break with Parim* (the letter goes home unread, `zin_aenor_secede_dominion`, the crossing purse); *Oslodon Holds for Parim* for a sealed Corogon when the West sails; 32 to 34 focuses | `docs/design/focus/regional_corogon.json`, `docs/specs/05_focus_trees/regional/west_lands.md`, `tools/content/data/focus_art_cells.json` (planned sheets only) |
| Oath shared tree | Note that Corogon is a dominion with its own tree and is not served there | `docs/specs/05_focus_trees/shared/shared_concord_dominions.md` |
| Heraldry | The charter border is waived for Corogon (the unbroken seal is its sign of the bond), so its design hash and flag cell stay valid; the form check honours the waiver | `tools/content/heraldry/k68_designs.mjs`, `tools/content/heraldry/build_heraldry.mjs`, `tools/content/data/world/heraldry.json`, `docs/specs/08_art_and_assets/06_heraldry.md` |
| Lore | The Charter of the Two Keys (4A 1702, proposed): after the corsair ransom of 4A 1701 the consuls take a charter from Parim; the letter stays sealed | `tools/content/data/world/history/west_lands.json`, `docs/lore/regions/west_lands.md`, `docs/specs/02_lore/realm_roots/west_lands.md`, `docs/specs/04_mechanics/aenor_court_and_succession.md` |
| Tests | Dominion counts 13 to 14 (seats stay 26); Corogon's tree 34 focuses | `tools/content/roster.test.mjs`, `tools/content/mech_court.test.mjs`, `tools/content/diplomacy.test.mjs`, `tools/content/focus_regional_d.test.mjs` |

MCP evidence (scratch workspace through a private stdio client on runtime-v4140, the compiled tree before and after): `hoi4.focus_inspect` layout verdict pass after moving *Relief from the South Sea* to (12,3) (the first placement overlapped *Break with Parim*); `hoi4.focus_render` reviewed; `hoi4.event_inspect` lint of `zin_regional_corogon` has no blocking finding (two intentional do-nothing options of events 3 and 4). The reference and icon diagnostics in the scratch workspace are helpers and textures that live outside the copied files. The asset check of the build caught a third use of `harbour_lake` in the tree (cap 2) and the same icon on *Home Ports* and its prerequisite; *Oslodon Holds for Parim* uses `strait_chain` (the boom across the bay).

AI audit (`hoi4_ai_probability_auditor`, read-only, `hoi4.probability_inspect` and `hoi4.probability_analyze` on the compiled before and after trees through the stdio route; the scores are per-focus, since the analyser does not model the exclusion): on the historical path *Keep the Seal* scores 300 against 0 for *The Quays Remember*, so the AI never reaches *Break with Parim* there; off it the fork is 30 against 15 (2:1 to the seal). *Break with Parim* is eligible (50) only after the quays, once the Golden King is dead or Corogon is Defiant, or for a Corogon that is no longer a subject. *Oslodon Holds for Parim* is eligible on every path while Corogon is sealed and the West has sailed, which is the intent. The numeric before/after compare is unresolved because the candidate focuses were renamed (the old ones leave the pool). A human player can still take the quays and break on the historical path; only the AI is held to the seal. Event `zin_regional_corogon.2` (50 against 50, 70 under Aurevan) was read from source only.

Open owner questions (put to the lead, not answered here):

1. Corogon's charter: is 4A 1702, a year after the corsair ransom, the right time and reason, or is the charter older?
2. History: on the historical path Corogon keeps the seal and does not cross with the West (the earlier proposal had it pledge a host). Accept?
3. Banner: Corogon keeps its sealed-letter flag without the gold charter border (waived). Or should it carry the border like the other dominions, which needs a new flag?
4. Corogon is a member of the Oath of Parim faction, like every chartered dominion. Or should the dominion beyond the sea stand outside the faction?
5. Breaking with Parim sends the letter home unread, which keeps the vault's open question about opening it. Is that the owner's wish?

Follow-ups noticed and not done here:

- Girdon's *The Southern Councils* sends *A Pact of Councils* to Corogon, and signing makes the two guarantee each other. A Corogon that kept the seal may still sign (AI 50). Gating the pact on Corogon being free, or weighting it down after *Keep the Seal*, is a Girdon tree change with its own AI audit.
- The generated regions of the heraldry spec (`--write`) were not rewritten: the heraldry build reports coverage findings for the 139 roster additions without designs, which belong to the heraldry lane. `heraldry.json` was patched for Corogon's record only.

## Phase 2: the holdings

Disposition: implemented with evidence, and promoted to the spec [overseas_holdings.md](../../specs/04_mechanics/overseas_holdings.md), which holds the roots, sea-roads, claimants and touchpoints of the nine holders. The map lane's M12 record (commit 94587967) is `tools/politics/data/realm_holdings.json`.

- Module `tools/content/modules/holdings.mjs` with data `tools/content/data/holdings.json` and tests `tools/content/holdings.test.mjs`: the port of each holder gets a naval base 2 and a supply hub 1 at the start, the realm it was taken from gets a claim (seven claims; Fineger and Vatolt hold their own shore land), and `zin_holding_reinforce` is called from one focus of each holder's tree behind `zin_has_overseas_holding`.
- Names: requested from the naming lane (Earthly names, K102), which owns `world_names.mjs`; `holdings.json` gives each state and port a meaning hint. Named by that lane in 3cbb3d32 (`tools/content/data/world/holding_names.json`).
- The map record names the giver of each state (`from`, commit 7372c15d), and the build checks each claimant in `holdings.json` against it.
- K122 (natural borders) will rewrite the map and renumber the states; the map lane reruns `realm_contiguity.mjs --record` after each write, and the build fails on a stale record rather than writing wrong ids.

Owner questions of phase 2 are in the spec (the coasts, a claimant for Fineger's and Vatolt's shore, whether the claims exist from the start).

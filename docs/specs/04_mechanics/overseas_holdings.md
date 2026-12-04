# Overseas holdings (K101)

**Status:** Implemented, proposed in every detail below the owner's decision. **Owner decision:** K101 (9 November 2026, [../INTEGRATION_DECISIONS.md](../INTEGRATION_DECISIONS.md)). **Built by** `tools/content/modules/holdings.mjs` from `tools/content/data/holdings.json` and the map lane's record `tools/politics/data/realm_holdings.json`. **Tests:** `tools/content/holdings.test.mjs`.

## Purpose

The owner decided that some realms hold land overseas: "there should be colonies of countries, aenor somewhere, like the puppet state of aenor in west lands", then named the holders: Aenor (a crown port in the West, and Corogon as its chartered dominion), Lerendor, the western merchant leagues (Saopon and Corogon), the Tritons Islands sailors (Benan, Fineger, Santon) and the Streimai tide-folk (Vatolt, Tamoyyan). The map lane placed one coastal state for each on M12 (Fineger and Vatolt count the Cold Lands shore land they already held). This spec gives each holding a reason to be there, a port that supplies it, a neighbour who wants it back and one place in its owner's tree that builds it up.

Corogon's own change, a chartered dominion of Aenor, is in [../05_focus_trees/regional/west_lands.md](../05_focus_trees/regional/west_lands.md) and [aenor_court_and_succession.md](aenor_court_and_succession.md).

## Lore basis

- **Established (vault):** in the First Age, Aenoran colonies, trade stations and claims in the West Lands caused repeated wars, and direct rule depended on ships, ports and local allies (*The First Age of Aoaz*, *Middle Lands and Aenor*); the colonies frayed from about 1A 800 (world bible); the Sea-Roads league of the chart-islanders leased harbours on the coasts of the West Lands and the Cold Lands, and after the Grey Breath the corsairs took the league's emptied harbours (*Margorodai, the Sea-Roads*, K64); the Leren captains led Aenor's hulls through the strait behind a sounding whale (*Roots of the North Lands*); the tide-dwellers claim every wreck and pilot every strait, and the Ngiruwa spinners make red silk that does not fade (*Roots of the New Realms*, proposed in the vault).
- **Owner decision:** who holds a colony (K101).
- **Proposed by the map lane:** which coast each holding stands on.
- **Proposed here:** every root, claimant, sea-road, number and touchpoint below.

## How it works

1. **The record.** `realm_holdings.json` lists, per holder, the holding states of the map in the mod. State ids renumber with every map write, so the map lane rewrites it after each write (`realm_contiguity.mjs --record`). The build fails if a recorded state is missing or no longer owned by its holder, or if a holder of the record has no row in `holdings.json`.
2. **The port.** One state per holder is its port: the holding state with the most coastal provinces, then the lowest id. Its port province is the coastal province with the most victory points, then the lowest id (read from `history/states` and `map/definition.csv`).
3. **The start** (`on_startup`, once, in one country because on_startup has no scope): `zin_holdings_start` gives each port, while its holder owns it, a naval base (`port.navalBase`, 2) and a supply hub (`port.supplyNode`, 1) in the port province, and gives the claimant a claim on the port state (`add_claim_by`).
4. **The triggers.** `zin_is_overseas_holding` (state scope) is true in every recorded holding state; `zin_has_overseas_holding` (country scope) is true for a country that owns one.
5. **The touchpoint.** `zin_holding_reinforce` (country scope, hidden) gives every owned holding state a road level (`reinforce.infrastructure`, 1) and every holding province that has a naval base another level (`reinforce.navalBase`, 1). Each holder's tree calls it from one focus, behind `zin_has_overseas_holding`, with its own tooltip text. Nothing walks every state or every country.

All numbers are in `holdings.json` (one tuning place); the builder writes them into the scripts.

## The holdings

| Holder | Holding | Coast (map lane) | Claimant | Sea-road | Root (proposed) | Touchpoint |
| --- | --- | --- | --- | --- | --- | --- |
| Aenor | the crown port in the West | east end of the Varnondor crescent, facing the central sea | Wennarith | the crossing of the central sea from Aenor Isle | The last First Age trade station: the crown kept the one quay its fleet could always reach, whose harbour-reeves swore to the crown | *Trade Across the Sea* (`aenor`) |
| Lerendor | the pilots' quay | the Middle Lands shore of the strait | Fotan | the Narrow Strait | Kept since the Ship-Bond, where the sounding whales are watched | *Fleets of the Strait* (`lerendor`) |
| Saopon | the guild counting-house | the Great Isle, Islands of the South | Verde | spice and dye from the Kulolo mouth to the isles | A walled yard and quay of the Kulolo guilds under their own factor | *The Harbour of [ROOT]* (`shared_west_lands`) |
| Corogon | the consuls' counting-house | below the Light Forests, Islands of the South | Ngiruwa | Corogon's southern trade in spice, silk and sugar | The consuls buy the Ngiruwa spinners' red silk that does not fade | *Southern Trade* (`regional_corogon`) |
| Benan | the corsair haven | the West Lands coast facing the arcs | Tumm-Melk | the corsair road between the arcs and the western coast | A Sea-Roads harbour the corsairs took after the Grey Breath, under the Ransom Tide | *The Sea Watch* (`shared_tritons_islands`) |
| Fineger | the pilots' stations (8 states) | the Cold Lands shore | none | the old road from the Cold Lands ports to the isles | The league's leased harbours, kept by the chart-islanders after 2A 904 | *The Sea Watch* (`shared_tritons_islands`) |
| Santon | the wintering harbour | the Sun coast | Soyano | the corsairs' long run south | Where the captains winter and sell their prizes, paying Soyano's harbour-lords | *The Sea Watch* (`shared_tritons_islands`) |
| Vatolt | the tide halls (22 states) | the Cold Lands shore across from Lochvait | none | the straits of the Cold Lands coast | Halls half under the sea; the shore folk pay for the pilotage | *The Harbour Chain* (`shared_streimai`) |
| Tamoyyan | the tide hall | the Sun coast | Elvana | the reef passages into the Sun harbours | The reef pilots' hall where the reef meets the land | *The Harbour Chain* (`shared_streimai`) |

The claimants are recorded by tag in `holdings.json` (tags are stable across map writes), and the map record names the realm each state was taken from (`from`, null for land the holder always had); the build fails when the two disagree for a port.

## Names

The holding states and ports are named by the naming lane (`tools/content/modules/world_names.mjs`). The generator already names a state in the language of its owner, so each holding speaks its holder's speech. `holdings.json` carries a meaning hint for each state and port (Aenor's in plain English of the K102 kind) for the naming lane to turn into names that pass its registry checks.

## Interactions

- **Supply.** The port's naval base and supply hub make the holding supplied from the sea by its owner.
- **Diplomacy.** A claim gives the claimant a war goal on the holding through the normal claim rules; no event or decision presses it yet.
- **The Western Crossing.** Aenor's crown port sits on the western shore the West's grievance is about; it is the obvious target of a western landing in a later pass.
- **Corogon.** Corogon is Aenor's dominion and also holds its own counting-house in the south.

## Icons

None. The touchpoints add effects to existing focuses and their icons stay.

## Owner questions

1. Are the coasts the map lane chose right for each holder (they are proposed)?
2. Fineger and Vatolt hold their Cold Lands shore land with no claimant. Should a Cold Lands realm claim them?
3. Should the giver's claim exist from the start, or only after an event such as a quarrel over the port?

## Future plans

- A claim-pressing event for each claimant (a demand, a raid on the port, a purchase offer), weighted by the claimant's strength against the holder's fleet.
- The holdings as Aenor's targets in the Western Crossing: a western landing at the crown port, or the crown port as Aenor's staging harbour for the relief.
- A decision family for each holder: send settlers, fortify the port, sell the holding back.
- A holding lost in war could trigger a news event in the holder's capital.

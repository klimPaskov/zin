# Is the Great Wall impassable? (map lane, 14 November 2026)

**Disposition (23 November 2026):** superseded by the owner's answers 116, 117, 133 and 154 (the Wall a natural range, Kingson in its pocket beyond it) and by the relief and map rebuild plans (`docs/plans/map_relief/prototype.md`, `docs/plans/map_rebuild/plan.md`).

Picture: `great_wall_passable.png`.
- Left: the Wall today, impassable borders in red and open borders in green.
- Right: the proposal.

Data and scripts are in `great_wall_data/`. Everything was read from the map in the mod at HEAD; nothing is written.

## Short answer

Yes. Today the Great Wall is closed along almost its whole length: closed even at the Kingson Gate, the Lunhrim Notch and the South Pass. A land army can cross only at the north end, at the Organ Coast Road.

## What closes it

- **Impassable adjacencies, and nothing else.**
  - There are 109 impassable lines in `map/adjacencies.csv`, and 69 of them sit on the Wall's crest.
  - Measured on the province map, 72 province pairs cross the crest line (the path of `range_great_wall` in the geography): 69 are impassable and 3 are open.
  - The closed line runs unbroken from just south of the Organ Coast Road (about y 1126) to the southern sea (about y 1830).
- **No impassable states.** No state on or by the crest has an impassable category.
- **Not terrain.** The provinces on the crest are mostly `plains` in `definition.csv` (92 of 144 sides). The mountains are only in the heightmap.
- **The proof:**
  - A land search over the whole map (sea crossings included, impassable lines excluded) finds no path from Kingson or Parim into the Magical Lands except over the Organ coast.
  - With those few links removed, there is no path at all.

## Where it can be crossed today

Only at the **Organ Coast Road**: Hornan's Kos (HRN) state 411 "Organ Wall Fortress" against Modhi Rodirik (MDH) state 414 "Solwelorwe". There are three open province links:

| West province (state, realm) | East province (state, realm) | Shared border |
| --- | --- | --- |
| 4766 (411 Organ Wall Fortress, HRN) | 4822 (414 Solwelorwe, MDH) | 35 px |
| 4766 (411, HRN) | 4704 (414, MDH) | 17 px |
| 4655 (411, HRN) | 4704 (414, MDH) | 9 px |

Who holds the closed line, from north to south:
- **West side:** Hornan's Kos, Kaurnolk, Konori, Dunelaeth, Kingson, Skribik, Yavieth, Perlona, the Cursed Lands and Herez.
- **East side:** Modhi Rodirik, the Living Forest, Rikskrit, Burrikkrit, Darkhere, Korrazek, Nolorim and Rhavoth.

## How many gates the lore and the specs name

- **Geography model** (`docs/specs/01_map/05_geography_model.md`, the line under the places table; `aoaz.geography.json` passes): the Wall is "one continuous massif ... no gaps except the four named gates", with `barrier: impassable`. The four gates are:
  - **the Kingson Pass** (Kingson Gate, 0.676, 0.575): "the one pass through the Great Wall for the caravans", which Kingson keeps;
  - **the Organ Coast Road** (0.640, 0.430): a narrow coastal road under the Organ cape, held by the Bloody Forest side;
  - **the Lunhrim Notch** (0.663, 0.500): "closed to wheels, open to rangers and dragons";
  - **the South Pass** (South Gate, 0.653, 0.690), at the Herez road.
  - Each has a level-5 fort on its Aenor side.
- **World bible** (`docs/specs/02_lore/05_world_bible.md`): the Wall Road is "the one gate in the Wall" (the Kingson Gate). The Road of Lamps runs from Parim through the Kingson Gate.
- **The Wall spec** (`docs/specs/04_mechanics/elves_wall_and_dragons.md` section 5): "Kingson keeps the gate". Section 5.5 speaks of "the Wall Gates" in the plural (open or bar them in wartime). Section 7 gives Nolorim's high passes, which are on the Magical Lands' eastern approach, not on the Wall.
- **The fallen-realms lore** places the South Pass with Herez and Noleksun.

So the specs name four gates. The Kingson Gate is the only caravan gate, and the Lunhrim Notch is for rangers and dragons only.

Today on the map, the Kingson Pass, the Lunhrim Notch and the South Pass are all closed by impassable lines. Only the Organ Coast Road is open, and it has three links rather than one.

## Proposal (preview only; no write)

Close the whole crest except the four named gates, each one clear crossing. That is right panel of the picture.

| Gate | The one open link | Change |
| --- | --- | --- |
| Organ Coast Road | 4766 (411, HRN) to 4822 (414, MDH), 35 px | close 4766 to 4704 and 4655 to 4704 |
| Lunhrim Notch | 6657 (420 Ornumbawen, Dunelaeth) to 6499 (533 Eldalisilond, Living Forest), 16 px | open this one |
| Kingson Pass | 8878 (2624 Nairasetume, Kingson) to 8269 (1018 The Kingson Gate East Forts, Rikskrit), 15 px | open this one |
| South Pass | 11282 (1570 Morluma, Cursed Lands) to 11287 (827 The South Gate, Korrazek), 5 px | open this one |

For the owner:
- **The Lunhrim Notch:** the lore says it is closed to wheels and open only to rangers and dragons. It can open as a normal crossing, or stay closed for armies so that only the Kingson, Organ and South gates carry armies.
- **The South Pass:** the border is very short (2 to 6 px for every pair there). A short border is still a full crossing in the engine.

The write, once approved, would be one adjacency change (via the map tool's adjacency route, or `map/adjacencies.csv` regenerated by it). It would also update the K99/K122 contiguity rule, so that realms may border each other across the four gates.

One state on these crossings is renumbered by the pending state renumber: 2624 Nairasetume becomes 874. The proposal would name it after the renumber.

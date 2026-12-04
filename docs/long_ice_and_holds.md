# The holds of Coldor and the Long Ice crossings

Owner decisions K113 (the Long Ice) and K115 (Coldor, the north of exile), 9 November 2026. The design is [the addendum](plans/coldor_long_ice/addendum_01.md), accepted by the owner, and the rules are sections 10 and 11 of [the Cold Lands mechanic spec](specs/04_mechanics/cold_lands.md). The code is `tools/content/modules/mech_long_ice.mjs`, its data `tools/content/data/mech_long_ice.json` and its tests `tools/content/mech_long_ice.test.mjs`. Coldor's branch K of the focus tree is in `docs/design/focus/coldor.json` and [the Coldor tree spec](specs/05_focus_trees/major/coldor.md).

## What it does

Lawbreakers of the southern realms of men are sent north over the Last Bridge into Coldor, where the Given work the mine-, timber- and road-holds under the tally-guards until their tally is full or they die. The south gains calm and loses men, and Coldor gains labour, iron, ship timber, roads and the bread-price, and pays for it in deaths, anger, escapes and risings. When the Long Ice freezes the Humless, the runners from the holds, outlaw clans and ice trolls cross south. The south bank keeps its forts and the bridge guard, the north-bank clans may swear the Bank Oath and fight on their own bank, and the Yeti Lands may sing the lost clans home.

## How it works, step by step

1. **Startup** (`zin_holds.1` on Coldor): the bank, sector, crossing and dam flags and arrays the builder resolved from the river's course are written, the first season check is queued for the day after 1 Mistfall, Coldor's holds are raised (one of each kind), the bread-price is laid on Coldor and every realm of men south of the river gets the Exile Compact.
2. **Each month** the runner (Coldor, or the largest Cold Lands country, on the Cold Lands tags' own `on_monthly_<TAG>`) fires lost season events late and moves the holds: deaths, escapes (into the runners pool while frozen), releases into settlers, Coldor's own inflow, temper, the road, and the stir and rising checks.
3. **The season**: a day after 1 Mistfall the freeze, the Rotten Ice and the Thaw are queued and the Humless' hunger is set. The freeze closes one to three sectors and opens the First Ice. Waves strike crossings in the First Ice and any south-bank state after. The Rotten Ice ends the waves, and the Thaw clears everything, reads Coldor's tally, sends the holders' summaries, counts down the oaths and rolls the rare open-season raids.
4. **The iron share**: at the start and at every Thaw, each hold without a holder gives its resource rights to the Compact realm with the largest unclaimed share (one hold for every six thousand condemned sent): mine-holds first, iron only, then the others. The Right of the Fire can end the share and the Hold Market can price it.
5. **Decisions**: Coldor's holds (category `zin_holds`), the south's Sentence North (`zin_sentence_north`), the south bank's Long Ice Watch (`zin_long_ice_watch`) and the north bank's (`zin_long_ice_north`).

## How it touches other systems

- **The Cold Lands mechanic** (`mech_cold.mjs`): reads `global.zin_cold_winter`, the winter season flag, `zin_cold_yeti_pact`, `zin_cold_historical`, and calls `zin_cold_add_lean` and `zin_cold_add_lean_all`. Nothing in `mech_cold.mjs` was changed: the module has its own runner and season clock.
- **Coldor's tree** sets the flags the module reads (`zin_holds_open`, the three hold kinds, the three ways, `zin_holds_north_watch`, `zin_holds_labour_trade`, `zin_holds_dark_trade`, `zin_holds_free_men` and the rest) and calls `zin_holds_add_given`, `zin_holds_add_guard`, `zin_holds_add_temper`, `zin_holds_raise_free`, `zin_holds_offer_compacts`, `zin_holds_release` and `zin_long_ice_lean_oath_clans`. Its focuses read the state flag `zin_holds_mine` on mine-hold states.
- **The map**: the bank states are derived from the Long Ice's course on the map in the mod. The data file's `overrides` take the key-sites rows the map lane writes in M12 (requested: banks by sector, crossings with dam markers, Coldor's hold candidates, start forts at the crossings).
- **The perils** (no world-wide pulse, D-06): the waves run in the runner's own chain and walk only the bank arrays. A troll winter is a bitter winter until the perils core sets its own flag, and a breach seeds no lair until that core exists.

## Icons and pictures

Every icon and picture is a catalog stand-in until its own art is drawn. They live in the shared catalogs, so no `.gfx` row is new.

| Use | Sprite in code | Wanted art (via the `hoi4_imagegen` MCP, gpt-6-luna) |
| --- | --- | --- |
| Category The Holds, the holds' modifier | `GFX_idea_zin_chain_broken` | a split tally-stick on a chain |
| Category The Sentence North | `GFX_idea_zin_exile_court` | a column crossing a bridge northward |
| Category The Long Ice Watch | `GFX_idea_zin_fort_wall` | an ice-fort horn-tower |
| Category The North Bank | `GFX_idea_zin_footprints_snow` | yeti tracks on river ice |
| Decisions | `mine_cart`, `timber_mill`, `roads_paved`, `spear_levy`, `coin_chest`, `granary`, `grave_field`, `fort_wall`, `pass_fort`, `bridge_oaths`, `beacon`, `handshake_oath`, `river_ford`, `sword_shield`, `scroll_sealed`, `levy_muster`, `yeti_claw` (all `GFX_idea_zin_<key>`) | catalog keys fit |
| Ideas | `granary`, `alms_bread`, `exile_court`, `levy_muster`, `grave_field`, `bridge_oaths` | catalog keys fit |
| Events | `GFX_zin_evt_generic_court`, `_generic_wilds`, `_generic_war`, `_generic_peace`, `_cold_shore`; news `GFX_zin_news_generic_war` | the Last Bridge, a mine-hold in the Long Dark, the tally-house, Horns on the Ice, Fires on the North Bank, the dams opened, a hold rises (addendum section 5.3) |
| The Free Holds flag | `gfx/flags/zin_cosmetic_free_holds.tga` (and `_small`, `_medium`) | a flag of the Given; needed, with a colour row in `common/countries/cosmetic.txt`, before `free_holds_ready` is set |

## Future plans and suggestions

- Replace the derived banks with the M12 key-sites rows and put real `dam` buildings on the dam crossings, so `building_count_trigger` reads them.
- Seed perils lairs (ice trolls, white wolves) from creature breaches once the perils core exists, and read its troll-winter flag.
- The Tally-Master and the trusty captain as characters, once the owner names them and the portrait lane draws them.
- A state-to-state ledger (`hoi4-state-ledgers`) for the sentenced, so the population a southern state loses arrives in a named hold.
- Escaped Given who reach the south could form fugitive communities in the south-bank states, and a crown could shelter them against the Compact.

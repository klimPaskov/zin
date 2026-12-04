# The red necromancers and the Red Wake (K107)

Owner decision K107 (9 November 2026, `docs/specs/INTEGRATION_DECISIONS.md`): red necromancers are sorcerers of any people in the red robe, some of them Lesser Spirits, who follow Volgan and Elzon. They appear in four places: the necromancer battalion, advisors and commanders in Volgan's realms, the events, Chronicle and loading screens, and a small order with a realm of its own, the Red Wake of Oxur. The owner chose the names (the Red Wake, Oxur), the seat (Elzon's empty tower at Nazerun in the Nezer hills), that none serve Zol, and that red is the weakest and most used magic. Everything else is proposed (design: `docs/plans/k107_red_necromancers/design.md`; canon page: `docs/lore/vault/06 - Politics/The Red Wake.md`).

## What it does, step by step

1. **The battalion.** Red necromancers are mostly named, powerful individuals, not rank-and-file (owner, K109). The support sub-unit `zin_dead_necromancers`, named Red Necromancers (`tools/content/data/warfare_units.json`), is therefore a rare granted company (`unlock: "grant"`): each company needs one Red Robe (`zin_red_robe_equipment`, `warfare_equipment.json`, in the Granted Gear group), which cannot be produced, traded or lent (`forces_ai.json` never, `institutions.json` no and notLendable). A realm holds one robe per named red necromancer serving it, so it fields one company per necromancer: the robes are given at the start and by Hold a Robing (`modules/mech_red_wake.mjs`). The AI templates and the start templates no longer carry the company. The technology Necromantic Orders (`necromantic_orders`) no longer unlocks it; it strengthens the Grave Host instead (+5 organisation). The perils build adds the recruited-miniboss route later (perils part 5, §4.4). Its stats are unchanged.
2. **The order's realm.** Oxur (tag `OXU`, roster key `red_order`) is a roster realm like Nezer (`tools/content/data/world/roster.json`): people `the_dead`, culture `grave_hosts`, faith `grave_cult`, language `grave_rite`, calendar `numbered_musters`, form `order`, a subject of Puvulan of type "sworn realm", one state, focus tree `regional_oxur`. Its regional history (roots, sign, dynasties, events, divergences) and its capital town are in `tools/content/data/world/history/ember_lands.json`; its Chronicle realm id is 20156 (`tools/content/data/chronicle/realm_ids.json`).
3. **Not an oath member.** Oxur is not in the Volgan mechanic's oath list (`realms.members` in `mech_powers_volgan.json`), so the Dominion's oath, strength and AI terms are unchanged. As a sworn subject it still follows Puvulan into its wars.
4. **Characters.** Oxur's court (ruler Vaelux, Master of the Wake, a Lesser Spirit; heir Ilqax, an orc; advisors Duravix, Noravex and Telmax; commanders Gorvax and Qelmix) and one red necromancer each in the courts of Puvulan (Halqex, a spirit advisor; Branox, a corps commander), Khorvrath (Ulvix), Dolon (Mirax) and Nezer (Tolmox) are in `tools/content/data/world/characters/ember_lands.json`. Traits added to `character_traits.json`: the base advisor trait `zin_adv_red_necromancer` (land reinforce rate +2%, army morale +3%), carried by every red necromancer advisor with one office on top (perils part 5, §4.3): `zin_adv_master_of_the_lending` (army chief: land reinforce rate +5%, army training time -15%), `zin_adv_reader_of_names` (political: compliance growth in occupied states +15%, resistance growth -15%), `zin_adv_keeper_of_the_grave_forges` (theorist: research speed +5%, army organisation +3%) and `zin_adv_speaker_at_the_gate` (high command: army organisation +5%, army morale +5%); and the leader trait `zin_trait_master_of_the_wake` (stability +5%, army organisation +3%). The commander traits (`zin_trait_robed_in_red`, `zin_trait_green_fire`, `zin_trait_purple_smoke`, `zin_trait_robe_stands_empty`, `zin_trait_wake_keeper`) are defined by `modules/mech_red_wake.mjs`. Oxur's court also holds a Robing pool of six characters (Ruvex, Nolqex, Dumarix, Tavex, Pemox, Halvex), defined but recruited only by Hold a Robing, in that order. No red necromancer serves in the Dead Lands.
5. **Text.** The Dominion events Out of the Storms, The March North and The Body Breaks (`events_mech_dominion.json`) show the red necromancers in the host; the Volgan tip (`LOADING_TIP_185`) names them; the Chronicle has the entry The Red Wake (id 1011, `entries/orders.json`) and a paragraph in Elzon's entry (`entries/figures.json`).
6. **Heraldry.** The Empty Seat, an ember red throne on bone with the Dominion's grave-black base: the K68 row and charge `empty_high_seat` in `tools/content/heraldry/k68_designs.mjs`, the design row in `build_heraldry.mjs`, the record in `heraldry.json` (design hash `982c4a836dbf2853`), and the flag cell in `realm-flags-cells.json`. heraldry.json is written by running the generator over the non-addition realms (the additions take their banners from `heraldry_additions.json`).
7. **Unit art.** A unit may now be drawn on more than one sheet of a kind: the last accepted sheet in `unit_art_cells.json` wins (`tools/content/modules/unit_art.mjs`). The red necromancers' new sheets `unit-large-k107` and `unit-mapl-k107` follow the old sheets, which keep their layout for the other units.

## Interactions

- The Volgan mechanic and the Dominion events (the battalion keeps the Grave Host standing; the order follows Puvulan into war).
- The forces planner and technology packages: Oxur is a realm of the dead, so it gets the grave host package. Its start army is its own (owner K112 leaves the raised dead the main part only here, where raising them is the order's whole art): two divisions of the Grave Host of the Wake (`wake_grave_host` in `forces_templates.json`: 4 Grave Host battalions and 2 goblin battalions, the thralls of the Nezer hills; 4 Grave Host battalions without goblins), no demons and no ogres. Its start package adds Warband Iron and Hunting Bows (`technologies_packages.json` extras), it may produce bows, and its recruit line is the Grave Host and the goblins (`warfare_units.json`).
- The map: Oxur holds two states of the Nezer hills taken from Nezer in the M12 write (2022 Oxur, its seat at `site_oxur`, and 2154); Nezer keeps Gelroze.

## Icons and art

| Asset | File | Sprite or consumer | Status |
| --- | --- | --- | --- |
| Large unit icon | `art/source/units/unit-large-k107.png` → `gfx/interface/counters/divisions_large/zin/zin_dead_necromancers.dds` | `GFX_unit_zin_dead_necromancers_icon_medium` (interface/zin_units.gfx, written by `modules/unit_art.mjs`) | generated, accepted (pending provenance) |
| Map counter and text icon | `art/source/units/unit-mapl-k107.png` → `gfx/interface/counters/divisions_small/zin/zin_dead_necromancers.dds` | `GFX_unit_zin_dead_necromancers_icon_medium_white`, `GFX_unit_zin_dead_necromancers_icon_small` | generated, accepted (pending provenance) |
| The Red Robe, archetype | `art/source/equipment/equipment-a-k107.png` → `gfx/interface/archetypes/zin/zin_red_robe_equipment.dds` | `GFX_archetype_zin_red_robe_equipment_medium` (`modules/equipment_art.mjs`) | in production |
| The Red Robe, variant | `art/source/equipment/equipment-t-k107.png` → `gfx/interface/equipment/zin/zin_red_robe_equipment_0.dds` | `GFX_zin_red_robe_equipment_0_medium` | in production |
| Oxur's flag | `art/source/flags/k68/realm-flags-k68-OXU.png` → `gfx/flags/OXU.tga`, `medium/OXU.tga`, `small/OXU.tga` | `modules/art.mjs` `stageRealmFlags` | generated, accepted (pending provenance) |
| Portraits of the 13 characters | through the portraits lane | `portrait_pools.json` / `portrait_additions.json` | requested |
| Oxur's focus plates | `focus_art_cells.json`, sheets `focus-regional_oxur-NN` | per-focus sprites from `modules/focus_art.mjs` | pending; the catalogue icons show until accepted |
| The battalion's 3D model | none | the grave host asset (`warfare_models.json`) | waits while 3D is paused |

Provenance waits in `docs/plans/k107_red_necromancers/provenance_pending.jsonl` until it is appended to `art/source/provenance.jsonl`.

## Future plans and suggestions

- A yearly Wake event for Oxur (round the empty chair), with a picture, and a rare heresy event that tests the order.
- Let the Red Wake lend a red necromancer advisor to a sworn realm by decision, at the cost of the order's own court.
- Green and purple magic as rare, costly upgrades for a few red necromancers (an advisor trait tier), keeping red the common art.
- The battalion's own 3D model (a robed, hooded figure with a bone staff) when 3D resumes.

## The Red Wake mechanic

Built by `tools/content/modules/mech_red_wake.mjs` from `tools/content/data/mech_red_wake.json` (perils of Aoaz part 5, sections 4.2, 4.4, 5.1, 5.2 and 9; the red necromancers' lane of section 8). It runs before `buildCharacters` in `tools/content/build.mjs`, because the courts carry its commander traits. Realms are resolved by roster name (Oxur, Puvulan, Khorvrath, Dolon, Nezer). Test: `tools/content/mech_red_wake.test.mjs`. The lair core, the minibosses, Send a Robe Abroad, grave-fields and grave-rot belong to the first perils build and are not here.

### Staged files

| File | Content |
| --- | --- |
| `common/unit_leader/zin_red_wake_traits.txt` | the five commander traits |
| `common/ideas/zin_red_wake.txt` | the Wake's two timed spirits |
| `common/scripted_triggers/zin_red_wake.txt` | `zin_red_wake_cannot_keep_wake`, `zin_red_wake_has_novices`, `zin_red_wake_short_of_captains` |
| `common/scripted_effects/zin_red_wake.txt` | `zin_red_wake_start`, `zin_red_wake_refresh_room`, `zin_red_wake_robe_next` |
| `common/script_constants/zin_red_wake.txt` | `zin_red_wake.first_wake_days` 275, `wake_year_days` 365, `pool_size` 6, `start_captains` 2, `hosts_per_captain` 6 |
| `events/zin_red_wake.txt` | namespace `zin_red_wake`: event 1 (the Wake), events 2 and 3 (Puvulan's reports) |
| `common/decisions/categories/zin_red_wake.txt`, `common/decisions/zin_red_wake.txt` | the category The Red Wake and `zin_red_wake_hold_a_robing` |
| `common/on_actions/zin_red_wake.txt` | `on_startup` only: the robes and Oxur's first Wake |
| `interface/zz_zin_red_wake.gfx`, `localisation/english/zin_red_wake_l_english.yml` | sprites and text |

### Commander traits

All five are land personality traits with a `modifier` block of documented army modifiers. The values are strong on purpose, because red necromancers are minibosses (K109), and they stack: Gorvax (Robed in Red, Green Fire, Wake-Keeper) leads with +65% morale and +45% organisation.

| Trait | Carried by | Modifiers | Approximation |
| --- | --- | --- | --- |
| Robed in Red (`zin_trait_robed_in_red`) | every red necromancer commander | morale +20%, organisation +10%, casualty trickleback +15%, attrition −15% | trickleback stands in for faster strength recovery; attrition stands in for the halved fading far from the Ember Lands (part 2's fading is not built yet) |
| Green Fire (`zin_trait_green_fire`) | greater sorcerers (Gorvax) | attack skill +1, morale +30%, organisation +20%, casualty trickleback +30%, attack +20%, defence +15% | "the slain rise into his divisions" is the large trickleback; no leader modifier adds the enemy's dead |
| Purple Smoke (`zin_trait_purple_smoke`) | greater sorcerers (no one at the start) | defence skill +1, morale +30%, organisation +20%, casualty trickleback +30%, attack +15%, defence +20% | Green Fire mirrored, so neither art outranks the other |
| The Robe Stands Empty (`zin_trait_robe_stands_empty`) | spirit necromancers (Qelmix, Pemox) | defence skill +1, morale +35%, organisation +25%, defence +10%, wounded chance −100% | "cannot be killed, only banished": never wounded (banishment belongs to the perils build); "does not break": very high organisation and morale |
| Wake-Keeper (`zin_trait_wake_keeper`) | Oxur's own commanders | organisation +15%, morale +15% | a trait cannot follow the calendar, so the bonus holds all year; the Wake's spirit adds the seasonal strength |

The traits apply to the whole host a commander leads, not to grave battalions alone: land `sub_unit_modifiers` have no vanilla precedent, so they were not used. The realms that field these commanders field mostly grave hosts.

### The robes

The Red Necromancers company (`zin_dead_necromancers`) needs one Red Robe (`zin_red_robe_equipment_0`). At the start, `on_startup` gives each realm one robe per red necromancer serving it: Puvulan 2 (Halqex, Branox), Khorvrath 1 (Ulvix), Dolon 1 (Mirax), Nezer 1 (Tolmox) and Oxur 6 (Vaelux, Duravix, Noravex, Telmax, Gorvax, Qelmix). The module counts the courts again and stops the build if a count differs: it counts the ruler with Master of the Wake, the advisors with `zin_adv_red_necromancer` and the commanders with Robed in Red, but not heirs or Robing-pool characters. Each Robing adds one robe.

### The Wake (`zin_red_wake.1`)

The Wake is Oxur's yearly event, with the picture `GFX_zin_evt_grave_muster`. `on_startup` gives Oxur its first Wake after `first_wake_days` (275 days, which is 1 Naisa of the first year), and each Wake schedules the next one `wake_year_days` later from its own immediate block, only while Oxur exists; when Oxur is gone the chain stops. The season is proposed: Elzon's death closed the Third Age and 4A 1 followed it, so the Wake is kept at the turn of the year, in Naisa.

- **The Wake kept in full** (Oxur at peace, or at war with all its states still in its own hands): the timed spirit The Wake at Nazerun (`zin_red_wake_kept_in_full`, 365 days: organisation +10%, morale +15%, attrition −10%) for Oxur and for Puvulan, and Puvulan's report Word from Nazerun (`zin_red_wake.2`).
- **A lesser rite** (`zin_red_wake_cannot_keep_wake`: Oxur at war and an enemy holding one of its states): the timed spirit A Lesser Rite (`zin_red_wake_lesser_rite`, 365 days: organisation +5%, morale +5%) for Oxur alone, and Puvulan's report A Thin Wake (`zin_red_wake.3`).

### Hold a Robing (`zin_red_wake_hold_a_robing`)

The decision sits in the category The Red Wake (`zin_red_wake`, Oxur only; icon `empty_throne`, picture `grave_field`; decision icon `grave_host`). It is visible once Oxur's focus The Robing sets `zin_oxur_robing_opened`; the flag is only in `visible`, which the player does not see as a requirement. It is available while a novice of the pool waits (`zin_red_wake_has_novices`, behind the tooltip "A novice of the tower is still waiting to be robed") and while Oxur has more than 999 manpower (`has_manpower`). It costs 75 political power and 1,000 manpower. It has no cooldown, because the pool of six limits it.

Its effect (`zin_red_wake_robe_next`) adds one robe and brings in the next pool character, in order, with a tooltip naming them: Ruvex of the Grave-Fields (commander), Nolqex of the Ring (advisor), Dumarix Ash-Tusk (commander), Tavex the Lender (advisor), Pemox the Unburied (commander) and Halvex at the Gate (advisor). The call is `recruit_character`, which the late-characters pass (`modules/late_characters.mjs`) turns into the vanilla move-and-role pattern: the character waits without a role in Oxur's history and receives the commander role, or the advisor role that makes them hireable, when robed. The variables are `zin_red_wake_robings` (Robings held), `zin_red_wake_captains` (robed commanders) and `zin_red_wake_host_room` (captains × `hosts_per_captain`).

### AI

Oxur's AI keeps every Wake, because only one option is ever open. It holds a Robing at a modest weight (base 5) only when its hosts are short of captains (`num_divisions` above `zin_red_wake_host_room`), when it keeps 50 political power over the cost, and when it keeps 2,000 manpower over the cost. These weights have not been through the probability audit of part 8 yet.

### Pictures and icons

All are existing catalogue keys, so no new art is needed: the event picture `grave_muster`, the spirits `grave_host` and `grave_field`, the category icon `empty_throne` and picture `grave_field`, and the decision icon `grave_host` (`GFX_decision_zin_red_wake_grave_host`, in `interface/zz_zin_red_wake.gfx`). The five traits have no trait icons of their own yet.

### Future plans

- The perils build: Send a Robe Abroad, grave-fields that feed Robings, the recruited-miniboss route, and the withdrawal of the right to field the company when a realm's last red necromancer leaves.
- A Wake that cannot be kept shakes loyalty abroad (section 5.1: red necromancers abroad can be bought at half price for a year) once the minibosses exist. Further additions are the Wake as a rumour for the realms bordering the Nezer hills, and the Refusal condemning a heretic (The Name Cut from the Ring).
- Robing costs in essence and in the novice's people (section 5.2), Robings for a Dominion realm that asks for one, and green or purple Robings once `zin_oxur_green_purple` is set.
- Trait icons for the five traits through `hoi4_icon_artist`, and a probability audit of the Robing weight.
